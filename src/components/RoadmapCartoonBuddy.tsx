import React, { useState } from "react";
import { Sparkles, Volume2, Square, X, Heart } from "lucide-react";

interface RoadmapCartoonBuddyProps {
  lang: "en" | "ur";
  percent: number;
  completedCount: number;
  totalCount: number;
  celebrationKey: number;
  celebratingMilestone: string | null;
  celebrationQuote: string | null;
  onTriggerPepTalk?: () => void;
  speakText?: (text: string, id: string | number, customLang?: "en" | "ur") => void;
  isSpeaking?: boolean;
  speakingId?: string | number | null;
}

export const CartoonOwlMascotSvg: React.FC<{
  celebrating: boolean;
  allDone: boolean;
  size?: number;
  uid?: string;
}> = ({ celebrating, allDone, size = 168, uid = "main" }) => {
  const activeCheer = celebrating || allDone;
  const g = (name: string) => `${name}-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={celebrating ? "animate-mascot-celebrate" : "animate-mascot-float"}
      style={{
        filter: "drop-shadow(0 14px 18px rgba(12, 63, 41, 0.22))",
      }}
      aria-hidden="true"
    >
      <defs>
        {/* 3D Clay Body Sphere Shading */}
        <radialGradient id={g("body3d")} cx="38%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="48%" stopColor="#15803D" />
          <stop offset="88%" stopColor="#0C3F29" />
          <stop offset="100%" stopColor="#062819" />
        </radialGradient>

        {/* 3D Plush Cream Belly */}
        <radialGradient id={g("belly3d")} cx="45%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#ECFDF5" />
          <stop offset="100%" stopColor="#A7F3D0" />
        </radialGradient>

        {/* 3D Wing Shading */}
        <linearGradient id={g("wing3d")} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22C55E" />
          <stop offset="55%" stopColor="#12593A" />
          <stop offset="100%" stopColor="#072E1D" />
        </linearGradient>

        {/* 3D Glossy Eye Patch */}
        <radialGradient id={g("eyePatch3d")} cx="40%" cy="35%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="78%" stopColor="#F0FDF4" />
          <stop offset="100%" stopColor="#BBF7D0" />
        </radialGradient>

        {/* 3D Golden Beak & Stars */}
        <linearGradient id={g("gold3d")} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="45%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>

        {/* 3D Scholar Cap Top */}
        <linearGradient id={g("cap3d")} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#1E5F41" />
          <stop offset="50%" stopColor="#0C3F29" />
          <stop offset="100%" stopColor="#041F13" />
        </linearGradient>

        {/* Soft Rosy Cheek Bloom */}
        <radialGradient id={g("cheek3d")} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FB7185" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FB7185" stopOpacity="0" />
        </radialGradient>

        {/* Rim Specular Highlight */}
        <linearGradient id={g("rimGloss")} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Celebratory 3D Sparkles, Stars & Heart */}
      {activeCheer && (
        <g key={celebrating ? "burst" : "done"} className="animate-sparkle-burst">
          <path
            d="M22 40 L26 30 L30 40 L40 44 L30 48 L26 58 L22 48 L12 44 Z"
            fill={`url(#${g("gold3d")})`}
          />
          <path
            d="M134 30 L137 22 L140 30 L148 33 L140 36 L137 44 L134 36 L126 33 Z"
            fill={`url(#${g("gold3d")})`}
          />
          <path
            d="M134 72 C134 67, 141 67, 141 72 C141 67, 148 67, 148 72 C148 78, 141 82, 141 85 C141 82, 134 78, 134 72 Z"
            fill="#FB7185"
          />
          <circle cx="34" cy="24" r="4" fill="#34D399" />
          <circle cx="122" cy="54" r="3.5" fill="#FDE047" />
          <circle cx="18" cy="74" r="3" fill="#6EE7B7" />
        </g>
      )}

      {/* 3D Floor Shadow */}
      <ellipse cx="80" cy="147" rx="40" ry="7" fill="#062819" fillOpacity="0.2" />

      {/* Cute 3D Feet */}
      <g>
        <ellipse cx="64" cy="138" rx="9" ry="5" fill={`url(#${g("gold3d")})`} />
        <ellipse cx="96" cy="138" rx="9" ry="5" fill={`url(#${g("gold3d")})`} />
      </g>

      {/* Left 3D Wing */}
      <path
        d={
          activeCheer
            ? "M40 88 C22 72, 14 78, 22 96 C28 110, 40 112, 46 104 Z"
            : "M42 86 C25 90, 22 118, 38 124 C45 127, 51 118, 50 104 Z"
        }
        fill={`url(#${g("wing3d")})`}
        stroke="#062819"
        strokeWidth="2.2"
      />

      {/* Right Waving 3D Wing */}
      <g className={activeCheer ? "animate-mascot-wave" : ""}>
        <path
          d={
            activeCheer
              ? "M116 90 C132 64, 148 68, 142 90 C137 107, 122 110, 113 102 Z"
              : "M118 86 C135 90, 138 118, 122 124 C115 127, 109 118, 110 104 Z"
          }
          fill={`url(#${g("wing3d")})`}
          stroke="#062819"
          strokeWidth="2.2"
        />
      </g>

      {/* Main 3D Chubby Owl Body */}
      <ellipse
        cx="80"
        cy="96"
        rx="42"
        ry="44"
        fill={`url(#${g("body3d")})`}
        stroke="#062819"
        strokeWidth="2.4"
      />

      {/* Top Forehead Specular Gloss */}
      <ellipse cx="70" cy="64" rx="22" ry="11" fill={`url(#${g("rimGloss")})`} />

      {/* Cute 3D Tuft Ears */}
      <path
        d="M44 58 C38 45, 48 42, 56 52 Z"
        fill="#15803D"
        stroke="#062819"
        strokeWidth="2"
      />
      <path
        d="M116 58 C122 45, 112 42, 104 52 Z"
        fill="#15803D"
        stroke="#062819"
        strokeWidth="2"
      />

      {/* 3D Plush Cream Belly */}
      <ellipse
        cx="80"
        cy="107"
        rx="28"
        ry="29"
        fill={`url(#${g("belly3d")})`}
        stroke="#A7F3D0"
        strokeWidth="1.5"
      />
      <path
        d="M66 102 Q72 108 78 102 M82 102 Q88 108 94 102 M72 114 Q80 121 88 114"
        stroke="#6EE7B7"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />

      {/* 3D Glossy Face Eye Patches */}
      <circle
        cx="62"
        cy="74"
        r="19"
        fill={`url(#${g("eyePatch3d")})`}
        stroke="#0C3F29"
        strokeWidth="2.2"
      />
      <circle
        cx="98"
        cy="74"
        r="19"
        fill={`url(#${g("eyePatch3d")})`}
        stroke="#0C3F29"
        strokeWidth="2.2"
      />

      {/* Cute Round Gold-Rimmed Scholar Glasses */}
      <circle
        cx="62"
        cy="74"
        r="19.5"
        stroke="#EAB308"
        strokeWidth="2.2"
        fill="none"
      />
      <circle
        cx="98"
        cy="74"
        r="19.5"
        stroke="#EAB308"
        strokeWidth="2.2"
        fill="none"
      />
      <path d="M81 74 Q80 71 79 74" stroke="#EAB308" strokeWidth="2.6" strokeLinecap="round" />

      {/* Expressive 3D Eyes */}
      {activeCheer ? (
        <g>
          <path
            d="M53 75 Q62 63 71 75"
            stroke="#062819"
            strokeWidth="3.8"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M89 75 Q98 63 107 75"
            stroke="#062819"
            strokeWidth="3.8"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      ) : (
        <g className="animate-mascot-blink">
          {/* Left 3D Iris */}
          <circle cx="63" cy="74" r="9.5" fill="#062819" />
          <circle cx="63" cy="75" r="7" fill="#0C3F29" />
          <circle cx="66.5" cy="70" r="3.4" fill="#FFFFFF" />
          <circle cx="59.5" cy="78" r="1.6" fill="#FFFFFF" fillOpacity="0.85" />
          {/* Right 3D Iris */}
          <circle cx="97" cy="74" r="9.5" fill="#062819" />
          <circle cx="97" cy="75" r="7" fill="#0C3F29" />
          <circle cx="100.5" cy="70" r="3.4" fill="#FFFFFF" />
          <circle cx="93.5" cy="78" r="1.6" fill="#FFFFFF" fillOpacity="0.85" />
        </g>
      )}

      {/* Glowing Rosy 3D Cheeks */}
      <ellipse cx="45" cy="86" rx="8.5" ry="5.5" fill={`url(#${g("cheek3d")})`} />
      <ellipse cx="115" cy="86" rx="8.5" ry="5.5" fill={`url(#${g("cheek3d")})`} />

      {/* 3D Beak & Happy Smile */}
      {activeCheer ? (
        <g>
          <path
            d="M72 82 Q80 96 88 82 Q80 78 72 82 Z"
            fill={`url(#${g("gold3d")})`}
            stroke="#B45309"
            strokeWidth="1.6"
          />
          <path d="M75 85 Q80 91 85 85" fill="#FB7185" />
        </g>
      ) : (
        <path
          d="M73 81 Q80 90 87 81 Q80 77 73 81 Z"
          fill={`url(#${g("gold3d")})`}
          stroke="#B45309"
          strokeWidth="1.5"
        />
      )}

      {/* 3D Graduation Mortarboard Cap */}
      <g>
        <path
          d="M56 45 L104 45 L100 54 C90 57, 70 57, 60 54 Z"
          fill="#0C3F29"
          stroke="#062819"
          strokeWidth="1.8"
        />
        <path
          d="M80 24 L124 39 L80 53 L36 39 Z"
          fill={`url(#${g("cap3d")})`}
          stroke="#062819"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Cap Top Highlight */}
        <path
          d="M80 26 L116 38 L80 44 L44 38 Z"
          fill="#FFFFFF"
          fillOpacity="0.14"
        />
        {/* Cap Button & Golden Tassel */}
        <circle cx="80" cy="39" r="3" fill={`url(#${g("gold3d")})`} />
        <path d="M80 39 Q104 43 114 55" stroke="#FACC15" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        <path d="M111 55 L117 55 L119 65 L109 65 Z" fill={`url(#${g("gold3d")})`} />
      </g>

      {/* Champion Gold Medal on Belly when 100% */}
      {allDone && (
        <g>
          <path
            d="M80 94 L83.5 101 L91 102 L85.5 107.2 L87 114.5 L80 110.8 L73 114.5 L74.5 107.2 L69 102 L76.5 101 Z"
            fill={`url(#${g("gold3d")})`}
            stroke="#B45309"
            strokeWidth="1.3"
          />
        </g>
      )}
    </svg>
  );
};

export const RoadmapBuddyCard: React.FC<RoadmapCartoonBuddyProps> = ({
  lang,
  percent,
  completedCount,
  totalCount,
  celebrationKey,
  celebratingMilestone,
  celebrationQuote,
  onTriggerPepTalk,
  speakText,
  isSpeaking,
  speakingId,
}) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const isCelebrating = Boolean(celebratingMilestone);
  const allDone = totalCount > 0 && percent === 100;

  const defaultMessage =
    lang === "ur"
      ? allDone
        ? "شاندار! آپ نے اس شعبے کے تمام مراحل مکمل کر لیے ہیں۔ اب پورٹ فولیو اور اپلائی کرنے کا وقت ہے۔"
        : completedCount === 0
        ? "آج صرف ایک چھوٹا سا مرحلہ مکمل کر کے ٹک کریں! ہر چھوٹا قدم آپ کو آگے لے جاتا ہے۔"
        : percent >= 50
        ? `زبردست رفتار! آپ ${percent}% سفر طے کر چکے ہیں۔ بس اسی تسلسل سے آگے بڑھیں۔`
        : `بہت خوب! آپ نے ${completedCount} مراحل مکمل کر لیے ہیں۔ اگلا ایک قدم اور آزمائیں۔`
      : allDone
      ? "Incredible finish! You checked off every milestone in this field. You are ready to showcase your portfolio and apply!"
      : completedCount === 0
      ? "Pick just one small milestone below and tick it off. Every great career begins with one honest step today!"
      : percent >= 50
      ? `Strong momentum! You are already ${percent}% through this roadmap. Keep stacking one small win at a time!`
      : `Nice start! ${completedCount} of ${totalCount} milestones done. One more checkbox moves you closer to mastery!`;

  const activeText = isCelebrating && celebrationQuote ? celebrationQuote : defaultMessage;
  const voiceTargetId = "roadmap-mascot-cheer";
  const isMascotSpeaking = Boolean(isSpeaking && speakingId === voiceTargetId);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Math.round(-y * 16),
      ry: Math.round(x * 18),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`rounded-2xl border-2 p-5 md:p-6 flex flex-col md:flex-row items-center gap-6 transition-all duration-300 ${
        isCelebrating
          ? "bg-gradient-to-br from-emerald-50 via-white to-amber-50 border-emerald-500 shadow-lg"
          : "bg-gradient-to-br from-emerald-50/70 via-white to-emerald-50/30 border-emerald-200 shadow-sm"
      }`}
    >
      {/* Interactive Big 3D Mascot Stage */}
      <button
        type="button"
        onClick={() => {
          if (onTriggerPepTalk) onTriggerPepTalk();
          if (speakText) speakText(activeText, voiceTargetId, lang);
        }}
        title={lang === "ur" ? "حوصلہ افزائی سننے کے لیے کلک کریں" : "Tap Hooty for a 3D cheer & voice pep talk!"}
        className="relative shrink-0 w-44 h-44 md:w-48 md:h-48 rounded-2xl bg-gradient-to-b from-emerald-100/80 via-white to-amber-50/70 border border-emerald-200/80 flex items-center justify-center cursor-pointer group focus:outline-none focus:ring-2 focus:ring-emerald-600"
        style={{
          perspective: "700px",
          boxShadow: "inset 0 2px 10px rgba(255,255,255,0.9), 0 10px 24px -10px rgba(12,63,41,0.22)",
        }}
      >
        <div
          className="transition-transform duration-200 ease-out group-hover:scale-105"
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transformStyle: "preserve-3d",
          }}
        >
          <CartoonOwlMascotSvg
            key={celebrationKey}
            celebrating={isCelebrating}
            allDone={allDone}
            size={168}
            uid="card-3d"
          />
        </div>
        <span className="absolute bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-emerald-900/90 text-[10px] font-bold text-yellow-300 whitespace-nowrap shadow-xs">
          {lang === "ur" ? "ٹیپ کریں اور سنیں" : "Tap me for cheer"}
        </span>
      </button>

      {/* Speech & Encouragement Area */}
      <div className="flex-1 text-center md:text-left space-y-3">
        <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-emerald-800">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>
            {isCelebrating
              ? lang === "ur"
                ? "شاباش! نیا سنگِ میل مکمل"
                : "Milestone Unlocked! Your 3D Mentor Cheers"
              : lang === "ur"
              ? "آپ کا 3D موٹیویشن دوست"
              : "Your 3D Study & Career Buddy"}
          </span>
        </div>

        <div className="bg-white/95 border border-emerald-200 rounded-xl p-4 shadow-2xs space-y-1.5">
          <p className="text-base md:text-lg font-extrabold text-gray-900 leading-snug">
            {activeText}
          </p>

          {isCelebrating && celebratingMilestone && (
            <p className="text-xs text-emerald-800 font-bold flex items-center justify-center md:justify-start gap-1.5 pt-1">
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
              <span>
                {lang === "ur" ? "مکمل کیا:" : "Just completed:"} {celebratingMilestone}
              </span>
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
          {speakText && (
            <button
              type="button"
              onClick={() => speakText(activeText, voiceTargetId, lang)}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold border inline-flex items-center gap-1.5 cursor-pointer transition-all ${
                isMascotSpeaking
                  ? "bg-emerald-900 text-white border-emerald-950 shadow-sm"
                  : "bg-white text-emerald-950 border-emerald-300 hover:bg-emerald-50"
              }`}
            >
              {isMascotSpeaking ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current text-yellow-300" />
                  <span>{lang === "ur" ? "آواز بند کریں" : "Stop Mascot Voice"}</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-emerald-700" />
                  <span>{lang === "ur" ? "حوصلہ افزائی آواز میں سنیں" : "Hear Voice Motivation"}</span>
                </>
              )}
            </button>
          )}

          {onTriggerPepTalk && (
            <button
              type="button"
              onClick={onTriggerPepTalk}
              className="btn-yellow-action px-3.5 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-transform active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{lang === "ur" ? "نیا حوصلہ افزا پیغام" : "New Pep Talk"}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export const FloatingMilestoneCheerPopup: React.FC<{
  lang: "en" | "ur";
  celebrationKey: number;
  milestoneTitle: string;
  quote: string;
  percent: number;
  onClose: () => void;
}> = ({ lang, celebrationKey, milestoneTitle, quote, percent, onClose }) => {
  return (
    <div
      key={celebrationKey}
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 max-w-md w-[calc(100vw-2rem)] rounded-2xl border-2 border-emerald-700 bg-gradient-to-br from-white via-emerald-50/40 to-amber-50/40 shadow-2xl p-4 flex items-center gap-4 animate-soft-pop"
    >
      <div className="shrink-0">
        <CartoonOwlMascotSvg
          celebrating={true}
          allDone={percent === 100}
          size={102}
          uid="floating-3d"
        />
      </div>

      <div className="flex-1 min-w-0 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            {lang === "ur" ? `شاباش! (${percent}% مکمل)` : `Way to go! (${percent}% done)`}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close celebration"
            className="text-gray-400 hover:text-gray-700 p-0.5 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-sm font-extrabold text-gray-900 leading-snug">{quote}</p>
        <p className="text-xs text-emerald-800 font-semibold truncate" title={milestoneTitle}>
          {milestoneTitle}
        </p>
      </div>
    </div>
  );
};

export const MotivationMascotBanner: React.FC<{
  lang: "en" | "ur";
  studentStage?: string;
  hasProfile: boolean;
  speakText: (text: string, id: string | number, customLang?: "en" | "ur") => void;
  isSpeaking: boolean;
  speakingId: string | number | null;
  onOpenRoadmaps: () => void;
}> = ({
  lang,
  studentStage,
  hasProfile,
  speakText,
  isSpeaking,
  speakingId,
  onOpenRoadmaps,
}) => {
  const [cheerIdx, setCheerIdx] = useState(0);
  const enLines = [
    "Assalam o Alaikum! Take one clear step today, whether that is asking a question, checking a roadmap step, or reviewing your CV.",
    "You do not need to figure out your whole ten-year life tonight. Focus on your next smart move and keep moving forward!",
    "Real skills and consistent small progress beat guesswork every single time. Let us build your path together!"
  ];
  const urLines = [
    "السلام علیکم! آج بس ایک واضح قدم اٹھائیں، چاہے سوال پوچھیں، روڈ میپ دیکھیں یا اپنی سی وی چیک کریں۔",
    "آپ کو آج ہی پوری زندگی کا فیصلہ نہیں کرنا۔ بس اگلا بہترین قدم چنیں اور اعتماد سے آگے بڑھیں!",
    "حقیقی مہارت اور روزانہ کی تھوڑی سی محنت ہر مشکل آسان کر دیتی ہے۔ آئیے مل کر آپ کا راستہ بناتے ہیں!"
  ];
  const pool = lang === "ur" ? urLines : enLines;
  const line = pool[cheerIdx % pool.length];
  const bannerVoiceId = "home-motivation-mascot";
  const activeSpeak = Boolean(isSpeaking && speakingId === bannerVoiceId);

  const handlePepTalk = () => {
    const nextIdx = (cheerIdx + 1) % pool.length;
    setCheerIdx(nextIdx);
    speakText(pool[nextIdx], bannerVoiceId, lang);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 pt-6">
      <div className="rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 via-white to-amber-50/70 p-4 md:p-5 shadow-xs flex flex-col sm:flex-row items-center gap-4 animate-fade-slide-up">
        <button
          type="button"
          onClick={handlePepTalk}
          className="shrink-0 cursor-pointer hover:scale-105 transition-transform focus:outline-none"
          title={lang === "ur" ? "حوصلہ افزائی سننے کے لیے کلک کریں" : "Tap mascot for voice motivation"}
        >
          <CartoonOwlMascotSvg
            celebrating={activeSpeak}
            allDone={hasProfile}
            size={104}
            uid="home-3d"
          />
        </button>

        <div className="flex-1 text-center sm:text-left space-y-1.5">
          <div className="text-[11px] font-black uppercase tracking-wider text-emerald-800 flex items-center justify-center sm:justify-start gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>
              {lang === "ur"
                ? "کیریئرلی موٹیویشن میسکوٹ و صوتی رہنما"
                : `Careerly 3D Motivation Mascot${studentStage ? ` (${studentStage})` : ""}`}
            </span>
          </div>
          <p className="text-sm font-bold text-gray-900 leading-relaxed">{line}</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => speakText(line, bannerVoiceId, lang)}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold border inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              activeSpeak
                ? "bg-emerald-900 text-white border-emerald-950"
                : "bg-white text-emerald-950 border-emerald-300 hover:bg-emerald-50"
            }`}
          >
            {activeSpeak ? (
              <>
                <Square className="w-3.5 h-3.5 fill-current text-yellow-300" />
                <span>{lang === "ur" ? "آواز بند" : "Stop Voice"}</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-emerald-700" />
                <span>{lang === "ur" ? "آواز میں سنیں" : "Hear Pep Talk"}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenRoadmaps}
            className="btn-yellow-action px-3.5 py-2 rounded-lg text-xs font-bold cursor-pointer"
          >
            {lang === "ur" ? "3D روڈ میپ دیکھیں" : "Open 3D Roadmaps"}
          </button>
        </div>
      </div>
    </div>
  );
};
