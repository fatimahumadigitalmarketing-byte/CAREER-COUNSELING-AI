/**
 * Cross-browser 16kHz Mono PCM WAV Microphone Recorder with real-time volume metering.
 * Avoids MediaRecorder MIME fragmentation and Web Speech API hardware lock contention.
 */

export interface WavRecorderHandle {
  stop: () => Promise<{ blob: Blob; mimeType: string; hadAudioEnergy: boolean }>;
  cancel: () => void;
}

function encodeMonoWav(samples: Float32Array, sourceSampleRate: number, targetRate = 16000): Blob {
  // Downsample linearly to 16kHz mono for fast upload & crisp Gemini transcription
  let resampled: Float32Array;
  if (sourceSampleRate === targetRate || sourceSampleRate <= 0) {
    resampled = samples;
  } else {
    const ratio = sourceSampleRate / targetRate;
    const newLength = Math.max(1, Math.round(samples.length / ratio));
    resampled = new Float32Array(newLength);
    for (let i = 0; i < newLength; i++) {
      const pos = i * ratio;
      const idx = Math.floor(pos);
      const frac = pos - idx;
      const s0 = samples[idx] ?? 0;
      const s1 = samples[Math.min(idx + 1, samples.length - 1)] ?? s0;
      resampled[i] = s0 + (s1 - s0) * frac;
    }
  }

  const buffer = new ArrayBuffer(44 + resampled.length * 2);
  const view = new DataView(buffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, "RIFF");
  view.setUint32(4, 36 + resampled.length * 2, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, 1, true); // Mono
  view.setUint32(24, targetRate, true);
  view.setUint32(28, targetRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, resampled.length * 2, true);

  let offset = 44;
  for (let i = 0; i < resampled.length; i++) {
    const clamped = Math.max(-1, Math.min(1, resampled[i]));
    view.setInt16(offset, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
    offset += 2;
  }

  return new Blob([buffer], { type: "audio/wav" });
}

export async function startWavRecording(options: {
  onVolume?: (level: number) => void;
}): Promise<WavRecorderHandle> {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    throw new Error("MIC_UNSUPPORTED");
  }

  const stream = await navigator.mediaDevices.getUserMedia({
    audio: {
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true,
    },
  });

  const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
  if (!AudioCtx) {
    stream.getTracks().forEach((t) => t.stop());
    throw new Error("AUDIOCONTEXT_UNSUPPORTED");
  }

  const audioCtx = new AudioCtx();
  if (audioCtx.state === "suspended") {
    try {
      await audioCtx.resume();
    } catch {}
  }

  const source = audioCtx.createMediaStreamSource(stream);
  const analyser = audioCtx.createAnalyser();
  analyser.fftSize = 256;
  analyser.smoothingTimeConstant = 0.7;

  const processor = audioCtx.createScriptProcessor(4096, 1, 1);
  const silentGain = audioCtx.createGain();
  silentGain.gain.value = 0;

  const pcmChunks: Float32Array[] = [];
  let maxPeak = 0;

  processor.onaudioprocess = (e) => {
    const input = e.inputBuffer.getChannelData(0);
    const copy = new Float32Array(input.length);
    for (let i = 0; i < input.length; i++) {
      const v = input[i];
      copy[i] = v;
      const abs = v < 0 ? -v : v;
      if (abs > maxPeak) maxPeak = abs;
    }
    pcmChunks.push(copy);
  };

  source.connect(analyser);
  source.connect(processor);
  processor.connect(silentGain);
  silentGain.connect(audioCtx.destination);

  // Real-time volume metering loop
  let rafId = 0;
  let stopped = false;
  const freqData = new Uint8Array(analyser.frequencyBinCount);

  const updateMeter = () => {
    if (stopped) return;
    analyser.getByteTimeDomainData(freqData);
    let sumSq = 0;
    for (let i = 0; i < freqData.length; i++) {
      const norm = (freqData[i] - 128) / 128;
      sumSq += norm * norm;
    }
    const rms = Math.sqrt(sumSq / freqData.length);
    const level = Math.min(100, Math.round(rms * 380));
    options.onVolume?.(level);
    rafId = requestAnimationFrame(updateMeter);
  };
  rafId = requestAnimationFrame(updateMeter);

  const cleanup = async () => {
    stopped = true;
    if (rafId) cancelAnimationFrame(rafId);
    options.onVolume?.(0);
    try {
      processor.disconnect();
      analyser.disconnect();
      source.disconnect();
      silentGain.disconnect();
    } catch {}
    try {
      stream.getTracks().forEach((t) => t.stop());
    } catch {}
    try {
      if (audioCtx.state !== "closed") {
        await audioCtx.close();
      }
    } catch {}
  };

  return {
    stop: async () => {
      const sampleRate = audioCtx.sampleRate || 44100;
      await cleanup();

      let totalLen = 0;
      for (const c of pcmChunks) totalLen += c.length;

      const merged = new Float32Array(totalLen);
      let offset = 0;
      for (const c of pcmChunks) {
        merged.set(c, offset);
        offset += c.length;
      }

      const wavBlob = encodeMonoWav(merged, sampleRate, 16000);
      return {
        blob: wavBlob,
        mimeType: "audio/wav",
        hadAudioEnergy: totalLen > 1200 && maxPeak > 0.002,
      };
    },
    cancel: () => {
      cleanup().catch(() => {});
    },
  };
}
