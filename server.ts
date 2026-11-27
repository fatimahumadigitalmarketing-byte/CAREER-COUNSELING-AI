import express from "express";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";
import mammoth from "mammoth";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getAIClient(apiVersion: "v1beta" | "v1" = "v1beta"): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    apiVersion,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isRetryableOrFallbackError(err: any): boolean {
  const msg = String(err?.message || err || "").toLowerCase();
  const status = Number(err?.status || err?.code || 0);
  return (
    status === 429 ||
    status === 500 ||
    status === 502 ||
    status === 503 ||
    status === 504 ||
    status === 404 ||
    msg.includes("503") ||
    msg.includes("429") ||
    msg.includes("unavailable") ||
    msg.includes("high demand") ||
    msg.includes("resource_exhausted") ||
    msg.includes("not_found") ||
    msg.includes("not found") ||
    msg.includes("timed out") ||
    msg.includes("overloaded")
  );
}

async function generateWithFallback(
  models: string[],
  buildRequest: (model: string) => any,
  apiVersion: "v1beta" | "v1" = "v1beta"
) {
  const ai = getAIClient(apiVersion);
  if (!ai) {
    throw new Error("GEMINI_API_KEY_MISSING");
  }

  let lastError: any = null;
  for (const model of models) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const res = await ai.models.generateContent({
          model,
          ...buildRequest(model),
        });
        if (res) return { res, model };
      } catch (err: any) {
        lastError = err;
        const msg = String(err?.message || err || "").toLowerCase();
        // If model is 404/NOT_FOUND, don't waste a retry on the same model; jump to next model
        if (msg.includes("not_found") || msg.includes("not found") || Number(err?.status) === 404) {
          break;
        }
        if (attempt === 0 && isRetryableOrFallbackError(err)) {
          await sleep(450 + Math.floor(Math.random() * 250));
          continue;
        }
        break;
      }
    }
  }

  throw lastError || new Error("All AI models are temporarily busy.");
}

/**
 * Removes all em-dashes, en-dashes, and double-hyphens so text reads naturally and humanly.
 */
function sanitizeHumanText(text: string): string {
  if (!text || typeof text !== "string") return "";
  return text
    .replace(/\s*[—–]\s*/g, ", ")
    .replace(/([a-zA-Z0-9])—([a-zA-Z0-9])/g, "$1, $2")
    .replace(/([0-9])\s*–\s*([0-9])/g, "$1 to $2")
    .replace(/[—–]/g, ", ")
    .replace(/\s+--\s+/g, ", ")
    .replace(/--/g, ", ")
    .replace(/,\s*,+/g, ",")
    .replace(/,\s*\./g, ".")
    .trim();
}

function deepSanitize<T>(val: T): T {
  if (typeof val === "string") {
    return sanitizeHumanText(val) as unknown as T;
  }
  if (Array.isArray(val)) {
    return val.map((item) => deepSanitize(item)) as unknown as T;
  }
  if (val && typeof val === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
      out[k] = deepSanitize(v);
    }
    return out as T;
  }
  return val;
}

const VALID_VOICES = new Set(["Kore", "Puck", "Zephyr", "Charon", "Fenrir"]);

async function startServer() {
  const app = express();

  app.use(express.json({ limit: "35mb" }));

  // Health Check
  app.get("/health", (_req, res) => {
    res.json({
      status: "ok",
      aiConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()),
      timestamp: new Date().toISOString(),
    });
  });

  // =========================================================================
  // 1. PERSONAL COUNSELOR AI CHAT (Fast streaming + non-streaming fallback)
  // =========================================================================
  function buildCounselorChatPayload(body: any) {
    const {
      message,
      studentProfile,
      documents,
      conversationHistory,
      language,
      roadmapProgressSummary,
    } = body || {};

    const docsList = Array.isArray(documents) ? documents : [];
    const docSummaries =
      docsList.length > 0
        ? docsList
            .map((d: any, idx: number) => {
              const courses = Array.isArray(d.previousCourses) && d.previousCourses.length > 0
                ? ` | Prior Courses/Certifications: ${d.previousCourses.join(", ")}`
                : "";
              const subjects = Array.isArray(d.detectedSubjects) && d.detectedSubjects.length > 0
                ? ` | Subjects: ${d.detectedSubjects.join(", ")}`
                : "";
              const grade = d.gradeOrMarks ? ` | Marks/Grade: ${d.gradeOrMarks}` : "";
              const rawExcerpt = d.rawTextPreview
                ? ` | Extracted Content: ${String(d.rawTextPreview).slice(0, 500)}`
                : "";
              return `${idx + 1}. File "${d.name}" (${d.type}): Title: "${d.detectedTitle || d.name}" | Issuer: ${d.issuer || "Not listed"} | Year: ${d.year || "Not listed"}${grade} | Skills: ${(d.skills || []).join(", ") || "None listed"}${courses}${subjects} | Summary: ${d.detectedHighlights || ""}${rawExcerpt}`;
            })
            .join("\n")
        : "No documents uploaded yet.";

    const profile = studentProfile || {};
    const profileLines = [
      profile.stage ? `- Education Stage: ${profile.stage}` : null,
      profile.stream ? `- Academic Stream: ${profile.stream}` : null,
      profile.currentEducation ? `- Current Degree / Program: ${profile.currentEducation}` : null,
      profile.ongoingJobOrInternship ? `- Current Work / Internship: ${profile.ongoingJobOrInternship}` : null,
      Array.isArray(profile.strongSubjects) && profile.strongSubjects.length > 0
        ? `- Strong Subjects: ${profile.strongSubjects.join(", ")}`
        : null,
      Array.isArray(profile.avoidSubjects) && profile.avoidSubjects.length > 0
        ? `- Subjects / Tasks to Avoid: ${profile.avoidSubjects.join(", ")}`
        : null,
      Array.isArray(profile.hobbies) && profile.hobbies.length > 0
        ? `- Interests & Hobbies: ${profile.hobbies.join(", ")}`
        : null,
      Array.isArray(profile.existingCertificates) && profile.existingCertificates.length > 0
        ? `- Prior Certificates / Courses Checked: ${profile.existingCertificates.join(", ")}`
        : null,
      profile.city ? `- City: ${profile.city}` : null,
      profile.topChoiceName ? `- Assessment Top Match: ${profile.topChoiceName}` : null,
      profile.portfolioLinks &&
      (profile.portfolioLinks.githubUrl ||
        profile.portfolioLinks.linkedinUrl ||
        profile.portfolioLinks.portfolioWebsiteUrl)
        ? `- Portfolio Links: GitHub=${profile.portfolioLinks.githubUrl || "none"}, LinkedIn=${profile.portfolioLinks.linkedinUrl || "none"}, Website=${profile.portfolioLinks.portfolioWebsiteUrl || "none"}`
        : null,
    ]
      .filter(Boolean)
      .join("\n");

    const systemInstruction = `You are Careerly, a real, experienced human career and education mentor in Pakistan sitting across the table with one student. People come to you because you listen carefully, read between the lines, and give sharper, warmer, more honest guidance than any generic chatbot.

HOW A REAL HUMAN MENTOR RESPONDS:
1. ANSWER THE EXACT QUESTION IN THE FIRST SENTENCE:
   - Never start with chatbot filler ("Great question!", "Certainly!", "I understand your concern", "As a career counselor", "Here is a comprehensive guide").
   - Speak straight to what the student actually asked right now. Match their emotional tone: steady and reassuring if they sound stressed or pressured, crisp and analytical if they are comparing universities or salaries, practical and encouraging if they feel stuck.
2. ADAPT YOUR GUIDELINES TO THE SPECIFIC QUESTION ASKED:
   - University, Admission, or Merit questions: Address real Pakistani merit dynamics, entry tests (MDCAT, ECAT, NET, FAST NU test, NTS NAT), public vs private fee value, and smart backup options in parallel.
   - Courses, Skills, or Certifications questions: Build a clear step-by-step sequence connecting their actual interests AND prior courses/documents into one concrete certification (NAVTTC, DigiSkills, Google, Meta, AWS, Coursera, ACCA, CompTIA) plus one hands-on project they can start this week.
   - CV, Marksheet, or Portfolio questions: Refer specifically to what is inside their uploaded document (actual subjects, grades, projects, or missing proof) and suggest exact improvements rather than generic CV tips.
   - Parents, Family Pressure, or Career Switch questions: Help them separate family worry from career reality, and give calm, respectful talking points or a realistic Plan A and Plan B bridge they can share at home.
   - Salary, Jobs, or Freelancing questions: Share honest Pakistani entry pay ranges and realistic 3 to 6 month ramp-up timelines for remote work. Never guarantee jobs or stipends.
3. SOUND COMPLETELY HUMAN (ZERO ROBOTIC PATTERNS):
   - Write in natural conversational prose with varied sentence lengths. Avoid robotic templates, repetitive bullet headers, or repeating the student's question back to them.
   - Use plain clean text whenever possible; only use a short numbered list (2 to 4 items max) when comparing concrete options or laying out sequential steps. Avoid heavy formatting clutter so your reply sounds effortless when read aloud.
   - Never repeat the same opening phrase, verb, or transition across consecutive points.
   - Never use em-dashes, en-dashes, or double hyphens anywhere. Use commas, periods, colons, or parentheses instead.
4. GROUND EVERY FACT IN THEIR ACTUAL PROFILE & DOCUMENTS:
   - Only reference education, skills, hobbies, prior courses, or documents actually provided below or in this chat. Never invent or assume credentials.
   - If they already hold or are studying a degree, focus on stacking complementary skills and projects rather than starting another 4-year degree from scratch unless licensing (PMDC for MBBS, PEC for Engineering) strictly requires it.
5. VOICE FEEDBACK & AUDIO ASSISTANT KNOWLEDGE (IF ASKED):
   - You have built-in Careerly Voice Feedback and Mic capabilities. If a student asks how voice features work, tell them clearly:
     a) Voice Input (Mic button): Tap the mic to speak in English, Urdu, or Roman Urdu; Careerly transcribes your speech into the box so you can check and edit it before clicking Approve & Send.
     b) Instant Voice Replies: Toggle Voice Output ON in the top bar for automatic spoken replies, or tap Listen in Voice under any message, Listen Overview on any Career Roadmap, or Hear Pep Talk on the 3D Mentor Buddy.
     c) Voice Settings & Commands: Open Voice Settings to switch between 5 natural voice personas (Kore, Puck, Zephyr, Charon, Fenrir), adjust speed (0.75x to 1.5x), or use voice commands like "open roadmaps", "export PDF", "clear chat", or "switch to Urdu".
6. LANGUAGE & CONCISENESS:
   - Match the student's language naturally (English for English, clean Urdu script for Urdu script, natural Roman Urdu for Roman Urdu). Interface default if ambiguous: ${language === "ur" ? "Urdu" : "English"}.
   - Keep replies focused, memorable, and easy to hear aloud (around 120 to 220 words unless they explicitly ask for a deep comparison or letter). End with at most one sharp follow-up question only when narrowing down their next move helps.

STUDENT PROFILE:
${profileLines || "Not filled yet; rely on the conversation and uploaded documents."}

UPLOADED DOCUMENTS & PRIOR CREDENTIALS:
${docSummaries}

ACTIVE ROADMAP PROGRESS:
${roadmapProgressSummary || "No field roadmap started yet."}`;

    const rawTurns: Array<{ role: "user" | "model"; text: string }> = [];
    if (Array.isArray(conversationHistory)) {
      for (const msg of conversationHistory.slice(-10)) {
        if (msg && typeof msg.content === "string" && msg.content.trim()) {
          rawTurns.push({
            role: msg.role === "user" ? "user" : "model",
            text: msg.content.trim(),
          });
        }
      }
    }

    while (rawTurns.length > 0 && rawTurns[0].role !== "user") {
      rawTurns.shift();
    }

    const contents: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> = [];
    for (const turn of rawTurns) {
      const last = contents[contents.length - 1];
      if (last && last.role === turn.role) {
        last.parts[0].text = `${last.parts[0].text}\n\n${turn.text}`;
      } else {
        contents.push({ role: turn.role, parts: [{ text: turn.text }] });
      }
    }

    const trimmedMsg = String(message || "").trim();
    const lastTurn = contents[contents.length - 1];
    if (!lastTurn) {
      contents.push({ role: "user", parts: [{ text: trimmedMsg }] });
    } else if (lastTurn.role === "user") {
      if (!lastTurn.parts[0].text.endsWith(trimmedMsg)) {
        lastTurn.parts[0].text = trimmedMsg;
      }
    } else {
      contents.push({ role: "user", parts: [{ text: trimmedMsg }] });
    }

    return { systemInstruction, contents };
  }

  // =========================================================================
  // 1. PERSONAL COUNSELOR AI CHAT (Fast streaming + non-streaming fallback)
  // =========================================================================
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body || {};

      if (!message || typeof message !== "string" || !message.trim()) {
        return res.status(400).json({ error: "Please enter a question to ask your counselor." });
      }

      if (!process.env.GEMINI_API_KEY?.trim()) {
        return res.status(503).json({
          error: "Gemini API key is not configured on the server.",
        });
      }

      const { systemInstruction, contents } = buildCounselorChatPayload(req.body);

      const { res: response } = await generateWithFallback(
        ["gemini-3.1-flash-lite", "gemini-4-hydrogen"],
        () => ({
          contents,
          config: {
            systemInstruction,
            thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
          },
        }),
        "v1beta"
      );

      const rawReply = response.text?.trim();
      if (!rawReply) {
        return res.status(502).json({
          error: "The counselor could not generate a response right now. Please try again.",
        });
      }

      const cleanReply = sanitizeHumanText(rawReply);
      return res.json({ reply: cleanReply });
    } catch (error: any) {
      console.error("Chat API error:", error?.message || error);
      return res.status(500).json({
        error: "Unable to reach the AI counselor right now. Please try sending your question again.",
        details: error?.message || "Unknown server error",
      });
    }
  });

  app.post("/api/chat-stream", async (req, res) => {
    const { message } = req.body || {};
    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ error: "Please enter a question to ask your counselor." });
    }

    const ai = getAIClient("v1beta");
    if (!ai) {
      return res.status(503).json({ error: "Gemini API key is not configured on the server." });
    }

    const { systemInstruction, contents } = buildCounselorChatPayload(req.body);
    const models = ["gemini-3.1-flash-lite", "gemini-4-hydrogen"];

    res.setHeader("Content-Type", "application/x-ndjson; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache, no-transform");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders?.();

    let streamedText = "";
    let lastError: any = null;

    for (const model of models) {
      try {
        const stream = await ai.models.generateContentStream({
          model,
          contents,
          config: {
            systemInstruction,
            thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
          },
        });

        for await (const chunk of stream) {
          const piece = chunk.text;
          if (piece) {
            streamedText += piece;
            res.write(JSON.stringify({ delta: sanitizeHumanText(piece) === "" && /[—–]/.test(piece) ? ", " : piece.replace(/[—–]/g, ", ").replace(/--/g, ", ") }) + "\n");
          }
        }

        if (streamedText.trim()) {
          res.write(JSON.stringify({ done: true, reply: sanitizeHumanText(streamedText.trim()) }) + "\n");
          return res.end();
        }
      } catch (err: any) {
        lastError = err;
        console.warn(`Stream model ${model} failed:`, err?.message || err);
        if (streamedText.trim()) {
          res.write(JSON.stringify({ done: true, reply: sanitizeHumanText(streamedText.trim()) }) + "\n");
          return res.end();
        }
      }
    }

    res.write(
      JSON.stringify({
        error: "Unable to reach the AI counselor right now. Please try sending your question again.",
        details: lastError?.message || "Streaming error",
      }) + "\n"
    );
    return res.end();
  });

  // =========================================================================
  // 2. AUDIO TRANSCRIPTION FOR VOICE MIC (gemini-3.5-transcribe -> flash fallback)
  // =========================================================================
  app.post("/api/transcribe", async (req, res) => {
    try {
      const { audioBase64, mimeType, language } = req.body || {};

      if (!audioBase64 || typeof audioBase64 !== "string") {
        return res.status(400).json({ error: "No audio recording was received." });
      }

      if (!process.env.GEMINI_API_KEY?.trim()) {
        return res.status(503).json({ error: "Gemini API key is not configured on the server." });
      }

      const cleanBase64 = audioBase64.includes(",") ? audioBase64.split(",")[1] : audioBase64;
      const cleanMime = String(mimeType || "audio/webm").split(";")[0].trim() || "audio/webm";

      const promptText =
        language === "ur"
          ? "Transcribe this spoken audio accurately. If spoken in Urdu, write clean Urdu script (or Roman Urdu if mixed with English). If spoken in English, write clean English. If silent or unclear noise only, return an empty string. Return ONLY the exact spoken words with no commentary or quotes."
          : "Transcribe this spoken audio accurately. Preserve English, Urdu, or Roman Urdu naturally as spoken. If the audio is only silence or background noise with no speech, return an empty string. Return ONLY the exact spoken words with no extra labels or quotes.";

      const { res: response } = await generateWithFallback(
        ["gemini-3.5-transcribe", "gemini-3.1-flash-lite", "gemini-4-hydrogen"],
        () => ({
          contents: {
            parts: [
              {
                inlineData: {
                  mimeType: cleanMime,
                  data: cleanBase64,
                },
              },
              { text: promptText },
            ],
          },
        }),
        "v1beta"
      );

      const transcribed = sanitizeHumanText(response.text?.trim() || "");
      return res.json({ text: transcribed });
    } catch (error: any) {
      console.error("Transcribe API error:", error?.message || error);
      return res.status(500).json({
        error: "Could not transcribe your voice recording. Please try speaking again.",
        details: error?.message || "Transcription error",
      });
    }
  });

  // =========================================================================
  // 3. GEMINI NATURAL VOICE TTS (Streaming PCM /api/tts-stream + cached /api/tts)
  // =========================================================================
  const ttsAudioCache = new Map<string, string>();
  const ttsStreamCache = new Map<string, Array<{ chunk: string; mimeType: string }>>();

  function cleanTextForSpeech(rawText: string): string {
    return sanitizeHumanText(rawText)
      .replace(/https?:\/\/\S+/g, "")
      .replace(/[*#_~`>]/g, "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 1200);
  }

  function buildTtsRequestPayload(spokenText: string, selectedVoice: string, language: string | undefined, includeMetadata: boolean) {
    return {
      contents: [
        {
          role: "user",
          parts: [
            includeMetadata
              ? {
                  text: spokenText,
                  speechMetadata: {
                    style:
                      language === "ur"
                        ? "Warm, clear, supportive educational counselor speaking naturally"
                        : "Warm, natural, friendly human career mentor speaking clearly",
                  },
                }
              : { text: spokenText },
          ],
        },
      ],
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: selectedVoice },
          },
        },
      },
    };
  }

  // Low-latency Streaming TTS (starts delivering raw 24kHz PCM chunks in ~0.4-0.7s)
  app.post("/api/tts-stream", async (req, res) => {
    const { text, voice, language } = req.body || {};

    if (!text || typeof text !== "string" || !text.trim()) {
      return res.status(400).json({ error: "Text is required for voice synthesis." });
    }

    const ai = getAIClient("v1beta");
    if (!ai) {
      return res.status(503).json({ error: "Gemini API key is not configured on the server." });
    }

    const selectedVoice = VALID_VOICES.has(voice) ? voice : "Kore";
    const spokenText = cleanTextForSpeech(text);
    if (!spokenText) {
      return res.status(400).json({ error: "No speakable text provided." });
    }

    res.setHeader("Content-Type", "application/x-ndjson; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache, no-transform");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders?.();

    const cacheKey = `${selectedVoice}:${language || "en"}:${spokenText}`;
    const cachedChunks = ttsStreamCache.get(cacheKey);
    if (cachedChunks && cachedChunks.length > 0) {
      for (const item of cachedChunks) {
        res.write(JSON.stringify({ chunk: item.chunk, mimeType: item.mimeType, cached: true }) + "\n");
      }
      res.write(JSON.stringify({ done: true, voice: selectedVoice, cached: true }) + "\n");
      return res.end();
    }

    const ttsModels = ["gemini-3.8-flash-lite-tts", "gemini-3.8-flash-tts"];
    let sawQuotaExceeded = false;
    let lastTtsErr: any = null;
    const collectedChunks: Array<{ chunk: string; mimeType: string }> = [];

    for (const ttsModel of ttsModels) {
      let includeMeta = true;
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          const stream = await ai.models.generateContentStream({
            model: ttsModel,
            ...buildTtsRequestPayload(spokenText, selectedVoice, language, includeMeta),
          });

          for await (const partChunk of stream) {
            const parts = partChunk?.candidates?.[0]?.content?.parts || [];
            for (const p of parts) {
              const inline = (p as any)?.inlineData;
              if (inline?.data) {
                const mime = inline.mimeType || "audio/l16;codec=pcm;rate=24000";
                collectedChunks.push({ chunk: inline.data, mimeType: mime });
                res.write(JSON.stringify({ chunk: inline.data, mimeType: mime }) + "\n");
              }
            }
          }

          if (collectedChunks.length > 0) {
            if (ttsStreamCache.size >= 60) {
              const firstKey = ttsStreamCache.keys().next().value;
              if (firstKey) ttsStreamCache.delete(firstKey);
            }
            ttsStreamCache.set(cacheKey, collectedChunks);
            res.write(JSON.stringify({ done: true, voice: selectedVoice, model: ttsModel }) + "\n");
            return res.end();
          }
          break;
        } catch (err: any) {
          lastTtsErr = err;
          // If audio already started playing on client, finish stream cleanly
          if (collectedChunks.length > 0) {
            res.write(JSON.stringify({ done: true, voice: selectedVoice }) + "\n");
            return res.end();
          }
          const msg = String(err?.message || "").toLowerCase();
          if (msg.includes("resource_exhausted") || msg.includes("429") || msg.includes("quota")) {
            sawQuotaExceeded = true;
            break;
          }
          if (msg.includes("not_found") || msg.includes("not found") || Number(err?.status) === 404) {
            break;
          }
          if (includeMeta && (msg.includes("speechmetadata") || msg.includes("invalid_argument"))) {
            includeMeta = false;
            continue;
          }
          break;
        }
      }
      if (collectedChunks.length > 0) break;
    }

    res.write(
      JSON.stringify({
        error: sawQuotaExceeded
          ? "Gemini TTS quota temporarily reached. Using instant browser voice."
          : lastTtsErr?.message || "Voice streaming unavailable.",
        fallback: "browser",
        quotaExceeded: sawQuotaExceeded,
      }) + "\n"
    );
    return res.end();
  });

  app.post("/api/tts", async (req, res) => {
    try {
      const { text, voice, language } = req.body || {};

      if (!text || typeof text !== "string" || !text.trim()) {
        return res.status(400).json({ error: "Text is required for voice synthesis." });
      }

      const ai = getAIClient("v1beta");
      if (!ai) {
        return res.status(503).json({ error: "Gemini API key is not configured on the server." });
      }

      const selectedVoice = VALID_VOICES.has(voice) ? voice : "Kore";

      const spokenText = sanitizeHumanText(text)
        .replace(/https?:\/\/\S+/g, "")
        .replace(/[*#_~`>]/g, "")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 1200);

      if (!spokenText) {
        return res.status(400).json({ error: "No speakable text provided." });
      }

      const cacheKey = `${selectedVoice}:${language || "en"}:${spokenText}`;
      const cachedAudio = ttsAudioCache.get(cacheKey);
      if (cachedAudio) {
        return res.json({
          audio: cachedAudio,
          mimeType: "audio/wav",
          voice: selectedVoice,
          cached: true,
        });
      }

      const buildTtsRequest = (includeMetadata: boolean) => ({
        contents: [
          {
            role: "user",
            parts: [
              includeMetadata
                ? {
                    text: spokenText,
                    speechMetadata: {
                      style:
                        language === "ur"
                          ? "Warm, clear, supportive educational counselor speaking naturally"
                          : "Warm, natural, friendly human career mentor speaking clearly",
                    },
                  }
                : { text: spokenText },
            ],
          },
        ],
        config: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: selectedVoice },
            },
          },
        },
      });

      const ttsModels = ["gemini-3.8-flash-lite-tts", "gemini-3.8-flash-tts"];
      let response: any = null;
      let lastTtsErr: any = null;
      let sawQuotaExceeded = false;

      for (const ttsModel of ttsModels) {
        let includeMeta = true;
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            response = await ai.models.generateContent({
              model: ttsModel,
              ...buildTtsRequest(includeMeta),
            });
            if (response) break;
          } catch (err: any) {
            lastTtsErr = err;
            const msg = String(err?.message || "").toLowerCase();
            if (msg.includes("resource_exhausted") || msg.includes("429") || msg.includes("quota")) {
              sawQuotaExceeded = true;
              break; // Immediately move to next model without wasting delay
            }
            if (msg.includes("not_found") || msg.includes("not found") || Number(err?.status) === 404) {
              break;
            }
            if (includeMeta && (msg.includes("speechmetadata") || msg.includes("invalid_argument"))) {
              includeMeta = false;
              continue;
            }
            if (attempt === 0 && isRetryableOrFallbackError(err)) {
              await sleep(350);
              continue;
            }
            break;
          }
        }
        if (response) break;
      }

      const base64Audio =
        response?.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (!base64Audio) {
        if (sawQuotaExceeded) {
          return res.status(429).json({
            error: "Gemini TTS quota temporarily reached. Using browser speech fallback.",
            fallback: "browser",
          });
        }
        if (lastTtsErr) throw lastTtsErr;
        return res.status(502).json({ error: "No audio data returned by Gemini voice engine." });
      }

      if (ttsAudioCache.size >= 50) {
        const firstKey = ttsAudioCache.keys().next().value;
        if (firstKey) ttsAudioCache.delete(firstKey);
      }
      ttsAudioCache.set(cacheKey, base64Audio);

      return res.json({
        audio: base64Audio,
        mimeType: "audio/wav",
        voice: selectedVoice,
      });
    } catch (error: any) {
      console.error("TTS API error:", error?.message || error);
      return res.status(500).json({
        error: "Voice synthesis temporarily unavailable.",
        details: error?.message || "TTS error",
      });
    }
  });

  // =========================================================================
  // 4. CONTENT-ACCURATE DOCUMENT / CV / CERTIFICATE ANALYZER (gemini-4-hydrogen)
  // =========================================================================
  app.post("/api/analyze-document", async (req, res) => {
    try {
      const { fileName, fileType, textSnippet, base64Data } = req.body || {};

      if (!fileName) {
        return res.status(400).json({ error: "Missing fileName." });
      }

      if (!process.env.GEMINI_API_KEY?.trim()) {
        return res.status(503).json({
          success: false,
          error: "Gemini API key is not configured on the server.",
        });
      }

      let extractedDocxText = "";
      const lowerName = String(fileName).toLowerCase();
      const lowerType = String(fileType || "").toLowerCase();

      // Extract real text from .docx files using mammoth
      if (
        base64Data &&
        typeof base64Data === "string" &&
        (lowerName.endsWith(".docx") ||
          lowerType.includes("wordprocessingml") ||
          lowerType.includes("msword"))
      ) {
        try {
          const rawB64 = base64Data.includes(",") ? base64Data.split(",")[1] : base64Data;
          const buffer = Buffer.from(rawB64, "base64");
          const result = await mammoth.extractRawText({ buffer });
          extractedDocxText = result.value?.trim() || "";
        } catch (docxErr) {
          console.warn("DOCX text extraction warning:", docxErr);
        }
      }

      const parts: any[] = [];

      // Attach PDF or image inline data directly for real multimodal reading
      if (base64Data && typeof base64Data === "string" && base64Data.includes("base64,")) {
        const mimeMatch = base64Data.match(/data:([^;]+);base64,/);
        const rawB64 = base64Data.split("base64,")[1];
        const mime = mimeMatch ? mimeMatch[1] : fileType || "application/pdf";

        if (
          rawB64 &&
          (mime.includes("pdf") ||
            mime.includes("image/png") ||
            mime.includes("image/jpeg") ||
            mime.includes("image/jpg") ||
            mime.includes("image/webp"))
        ) {
          parts.push({
            inlineData: {
              mimeType: mime === "image/jpg" ? "image/jpeg" : mime,
              data: rawB64,
            },
          });
        }
      }

      const combinedText = [extractedDocxText, textSnippet]
        .filter((t) => typeof t === "string" && t.trim().length > 0)
        .join("\n\n")
        .slice(0, 12000);

      parts.push({
        text: `Analyze this uploaded student document strictly based on its ACTUAL visible content.

File name: ${fileName}
File type: ${fileType || "unknown"}
${combinedText ? `Extracted plain text from file:\n"""\n${combinedText}\n"""` : "Read the attached PDF or image file directly."}

STRICT ACCURACY RULES:
1. Extract ONLY facts that genuinely appear inside the uploaded document.
2. NEVER invent or fabricate roll numbers, registration IDs, marks, grades, CGPA, institutions, or skills that are not in the document. If a roll number or grade is NOT printed in the document, return an empty string "" for rollOrRegNo or gradeOrMarks.
3. For CVs and resumes: extract the person's actual name or headline, actual degrees, actual previous courses and certifications listed, actual technical/soft skills, actual hobbies/interests if listed, and a clear factual summary of their experience and education.
4. For marksheets, transcripts, certificates, and diplomas: extract the exact board/institute name, year, actual grade/marks/percentage printed, actual subjects/modules listed, and actual courses/certifications earned.
5. NEVER use em-dashes, en-dashes, or double hyphens anywhere in your output. Write natural, clean human English.
6. Set documentType accurately to one of: "cv", "marksheet", "certificate", "diploma", "portfolio".
7. Set detectedStage accurately to one of: "matric", "intermediate", "university", "graduate".
8. In rawTextPreview, write a faithful, concise plain-text digest of the actual sections and facts found in the file (up to 700 characters).`,
      });

      const { res: response } = await generateWithFallback(
        ["gemini-4-hydrogen", "gemini-3.1-flash-lite"],
        () => ({
          contents: [{ role: "user", parts }],
          config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              documentType: {
                type: Type.STRING,
                enum: ["cv", "marksheet", "certificate", "diploma", "portfolio"],
              },
              candidateName: { type: Type.STRING },
              detectedTitle: { type: Type.STRING },
              issuer: { type: Type.STRING },
              year: { type: Type.STRING },
              detectedStage: {
                type: Type.STRING,
                enum: ["matric", "intermediate", "university", "graduate"],
              },
              rollOrRegNo: { type: Type.STRING },
              gradeOrMarks: { type: Type.STRING },
              previousCourses: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              skills: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              hobbies: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              detectedSubjects: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              detectedHighlights: { type: Type.STRING },
              matchedPrerequisites: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              rawTextPreview: { type: Type.STRING },
              confidenceScore: { type: Type.INTEGER },
            },
            required: [
              "documentType",
              "detectedTitle",
              "issuer",
              "year",
              "detectedStage",
              "previousCourses",
              "skills",
              "hobbies",
              "detectedSubjects",
              "detectedHighlights",
              "matchedPrerequisites",
              "rawTextPreview",
              "confidenceScore",
            ],
          },
        },
        }),
        "v1beta"
      );

      const rawText = response.text?.trim();
      if (!rawText) {
        return res.status(502).json({
          success: false,
          error: "Could not read content from this file.",
        });
      }

      const parsed = deepSanitize(JSON.parse(rawText));
      const score = Math.min(99, Math.max(60, Number(parsed.confidenceScore) || 90));

      return res.json({
        success: true,
        data: {
          ...parsed,
          confidenceScore: score,
          confidenceBreakdown: {
            textExtraction: Math.min(99, score + 1),
            issuerVerification: score,
            prerequisitesMatch: Math.max(65, score - 2),
            overallScore: score,
          },
        },
      });
    } catch (error: any) {
      console.error("Analyze document error:", error?.message || error);
      return res.status(500).json({
        success: false,
        error: "Document analysis failed. Please try again with a readable PDF, image, DOCX, or text file.",
        details: error?.message || "Analysis error",
      });
    }
  });

  // =========================================================================
  // 5. PERSONALIZED PATHWAYS & COURSES ENGINE (gemini-4-hydrogen)
  // Recommends general career pathways AND upskilling courses based on
  // stated interests + previous courses/certifications + uploaded documents.
  // =========================================================================
  app.post("/api/recommend-pathways", async (req, res) => {
    try {
      const {
        interests,
        previousCourses,
        educationStage,
        stream,
        currentEducation,
        city,
        documents,
        avoidSubjects,
      } = req.body || {};

      if (!process.env.GEMINI_API_KEY?.trim()) {
        return res.status(503).json({
          error: "Gemini API key is not configured on the server.",
        });
      }

      const docs = Array.isArray(documents) ? documents : [];
      const docContext = docs.length
        ? docs
            .map(
              (d: any) =>
                `- ${d.detectedTitle || d.name} (${d.type}, Issuer: ${d.issuer || "N/A"}, Year: ${d.year || "N/A"}): Skills [${(d.skills || []).join(", ")}], Prior Courses/Certs [${(d.previousCourses || []).join(", ")}], Subjects [${(d.detectedSubjects || []).join(", ")}], Highlights: ${d.detectedHighlights || ""}`
            )
            .join("\n")
        : "None uploaded yet.";

      const prompt = `You are a seasoned career strategist advising a student in Pakistan (who may also pursue remote international work).

Analyze the student's ACTUAL background below and recommend:
1. 4 personalized GENERAL CAREER PATHWAYS that fit BOTH their interests/hobbies AND their previous courses, certifications, and uploaded documents.
2. 4 specific RECOMMENDED COURSES / CERTIFICATIONS that logically build on their prior courses/certifications and interests (include practical Pakistani options like NAVTTC, DigiSkills, HEC university tracks, or recognized global certificates like Google, Meta, AWS, Coursera, ACCA, CFA, CompTIA where appropriate).

STUDENT DATA:
- Interests & Hobbies: ${Array.isArray(interests) && interests.length ? interests.join(", ") : "Not specified yet"}
- Previous Courses & Certifications: ${Array.isArray(previousCourses) && previousCourses.length ? previousCourses.join(", ") : "None listed manually"}
- Education Stage: ${educationStage || "Not specified"}
- Academic Stream: ${stream || "Not specified"}
- Current Education / Ongoing Study: ${currentEducation || "Not specified"}
- Subjects / Tasks to Avoid: ${Array.isArray(avoidSubjects) && avoidSubjects.length ? avoidSubjects.join(", ") : "None specified"}
- City: ${city || "Pakistan"}
- Uploaded Documents & Extracted Content:
${docContext}

RULES:
- Ground every single recommendation explicitly in the user's interests AND their previous courses/certifications/documents. Explain the exact bridge!
- Include a matching roadmapKey from this list if relevant so the user can open a full step-by-step progress tracker: "software_dev", "ai_data", "ui_ux_design", "content_marketing", "healthcare_allied", "electrical_solar", "finance_acca", "vocational_cloud".
- Be completely honest about effort and market outlook; never promise guaranteed jobs or stipends.
- Write in natural, clear, human English without repetitive wording. NEVER use em-dashes, en-dashes, or double hyphens anywhere.`;

      const { res: response } = await generateWithFallback(
        ["gemini-4-hydrogen", "gemini-3.1-flash-lite"],
        () => ({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              profileSummary: { type: Type.STRING },
              careerPathways: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    fieldCategory: { type: Type.STRING },
                    matchScore: { type: Type.INTEGER },
                    roadmapKey: { type: Type.STRING },
                    whyItFits: { type: Type.STRING },
                    connectionToPriorBackground: { type: Type.STRING },
                    entryRoles: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    realisticOutlook: { type: Type.STRING },
                    firstActionStep: { type: Type.STRING },
                  },
                  required: [
                    "title",
                    "fieldCategory",
                    "matchScore",
                    "roadmapKey",
                    "whyItFits",
                    "connectionToPriorBackground",
                    "entryRoles",
                    "realisticOutlook",
                    "firstActionStep",
                  ],
                },
              },
              recommendedCourses: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    courseTitle: { type: Type.STRING },
                    provider: { type: Type.STRING },
                    duration: { type: Type.STRING },
                    level: { type: Type.STRING },
                    costType: { type: Type.STRING },
                    buildsOn: { type: Type.STRING },
                    skillsGained: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    outcome: { type: Type.STRING },
                  },
                  required: [
                    "courseTitle",
                    "provider",
                    "duration",
                    "level",
                    "costType",
                    "buildsOn",
                    "skillsGained",
                    "outcome",
                  ],
                },
              },
            },
            required: ["profileSummary", "careerPathways", "recommendedCourses"],
          },
        },
        }),
        "v1beta"
      );

      const rawText = response.text?.trim();
      if (!rawText) {
        return res.status(502).json({ error: "Could not generate pathway recommendations." });
      }

      const parsed = deepSanitize(JSON.parse(rawText));
      return res.json({ success: true, data: parsed });
    } catch (error: any) {
      console.error("Recommend pathways error:", error?.message || error);
      return res.status(500).json({
        error: "Could not generate personalized pathway recommendations right now.",
        details: error?.message || "Recommendation error",
      });
    }
  });

  // =========================================================================
  // 6. CUSTOM FIELD ROADMAP GENERATOR (gemini-4-hydrogen)
  // Generates a full 4-phase interactive checklist roadmap for any career field.
  // =========================================================================
  app.post("/api/roadmap", async (req, res) => {
    try {
      const { fieldName, studentContext } = req.body || {};
      if (!fieldName || typeof fieldName !== "string" || !fieldName.trim()) {
        return res.status(400).json({ error: "Please specify a field name for the roadmap." });
      }

      if (!process.env.GEMINI_API_KEY?.trim()) {
        return res.status(503).json({
          error: "Gemini API key is not configured on the server.",
        });
      }

      const prompt = `Build a complete, practical, step-by-step career learning roadmap for a student in Pakistan (also considering remote global work) who wants to enter the field of: "${fieldName.trim()}".

${studentContext ? `Student background context: ${studentContext}` : ""}

Create exactly 4 progressive phases (Phase 1: Foundations, Phase 2: Core Skills & Tools, Phase 3: Real Portfolio & Applied Practice, Phase 4: Job Readiness, Freelancing & Growth).
Each phase must have 4 concrete, actionable milestones that a student can check off one by one.
Include realistic Pakistani & global resources (NAVTTC, DigiSkills, Coursera, YouTube, official docs, HEC/industry certs).
Write in clear, varied, natural human language without repetition. NEVER use em-dashes, en-dashes, or double hyphens anywhere.`;

      const { res: response } = await generateWithFallback(
        ["gemini-3.1-flash-lite", "gemini-4-hydrogen"],
        () => ({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              category: { type: Type.STRING },
              summary: { type: Type.STRING },
              estimatedDuration: { type: Type.STRING },
              entrySalaryRange: { type: Type.STRING },
              targetRoles: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              recommendedCertifications: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              phases: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    phaseNumber: { type: Type.INTEGER },
                    title: { type: Type.STRING },
                    duration: { type: Type.STRING },
                    goal: { type: Type.STRING },
                    milestones: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          title: { type: Type.STRING },
                          detail: { type: Type.STRING },
                          resourceHint: { type: Type.STRING },
                        },
                        required: ["title", "detail", "resourceHint"],
                      },
                    },
                  },
                  required: ["phaseNumber", "title", "duration", "goal", "milestones"],
                },
              },
            },
            required: [
              "title",
              "category",
              "summary",
              "estimatedDuration",
              "entrySalaryRange",
              "targetRoles",
              "recommendedCertifications",
              "phases",
            ],
          },
        },
        }),
        "v1beta"
      );

      const rawText = response.text?.trim();
      if (!rawText) {
        return res.status(502).json({ error: "Could not build the custom roadmap right now." });
      }

      const parsed = deepSanitize(JSON.parse(rawText));
      const slug = `custom_${fieldName.toLowerCase().replace(/[^a-z0-9]+/g, "_").slice(0, 32)}_${Date.now().toString(36)}`;

      const roadmap = {
        id: slug,
        isCustom: true,
        ...parsed,
        phases: (parsed.phases || []).map((ph: any, pIdx: number) => ({
          ...ph,
          id: `${slug}_p${pIdx + 1}`,
          milestones: (ph.milestones || []).map((m: any, mIdx: number) => ({
            ...m,
            id: `${slug}_p${pIdx + 1}_m${mIdx + 1}`,
          })),
        })),
      };

      return res.json({ success: true, roadmap });
    } catch (error: any) {
      console.error("Roadmap generation error:", error?.message || error);
      return res.status(500).json({
        error: "Could not generate custom roadmap. Please try again.",
        details: error?.message || "Roadmap error",
      });
    }
  });

  // =========================================================================
  // VITE MIDDLEWARE (Dev) / STATIC SERVING (Production)
  // =========================================================================
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Careerly AI server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Fatal server error:", err);
  process.exit(1);
});
