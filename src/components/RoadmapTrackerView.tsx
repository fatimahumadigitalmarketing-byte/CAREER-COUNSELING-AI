import React, { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Circle,
  Compass,
  MessageSquare,
  RotateCcw,
  Plus,
  Loader2,
  Briefcase,
  Award,
  Clock,
  BookOpen,
  Trash2,
  Filter,
  Volume2,
  Square,
  FileDown,
} from "lucide-react";
import { FieldRoadmap } from "../data/roadmapsData";
import {
  FloatingMilestoneCheerPopup,
  RoadmapBuddyCard,
} from "./RoadmapCartoonBuddy";

interface RoadmapTrackerViewProps {
  lang: "en" | "ur";
  roadmaps: FieldRoadmap[];
  selectedRoadmapId: string;
  onSelectRoadmap: (id: string) => void;
  completedMilestones: Record<string, boolean>;
  onToggleMilestone: (milestoneId: string) => void;
  onResetRoadmapProgress: (roadmap: FieldRoadmap) => void;
  onAddCustomRoadmap: (roadmap: FieldRoadmap) => void;
  onDeleteCustomRoadmap: (roadmapId: string) => void;
  onAskCounselorStep: (fieldTitle: string, milestoneTitle: string) => void;
  onExportPdf?: () => void;
  studentContextSummary: string;
  speakText: (text: string, id: string | number, customLang?: "en" | "ur") => void;
  isSpeaking: boolean;
  speakingId: string | number | null;
  autoVoiceFeedback?: boolean;
  recommendedReasons?: Record<string, string>;
}

export const RoadmapTrackerView: React.FC<RoadmapTrackerViewProps> = ({
  lang,
  roadmaps,
  selectedRoadmapId,
  onSelectRoadmap,
  completedMilestones,
  onToggleMilestone,
  onResetRoadmapProgress,
  onAddCustomRoadmap,
  onDeleteCustomRoadmap,
  onAskCounselorStep,
  onExportPdf,
  studentContextSummary,
  speakText,
  isSpeaking,
  speakingId,
  autoVoiceFeedback = true,
  recommendedReasons = {},
}) => {
  const [customFieldInput, setCustomFieldInput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);
  const [stepFilter, setStepFilter] = useState<"all" | "remaining" | "completed">("all");

  const [celebrationKey, setCelebrationKey] = useState(0);
  const [celebratingMilestone, setCelebratingMilestone] = useState<string | null>(null);
  const [celebrationQuote, setCelebrationQuote] = useState<string | null>(null);
  const [showFloatingCheer, setShowFloatingCheer] = useState(false);
  const cheerTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastQuoteIdxRef = useRef<number>(-1);

  useEffect(() => {
    return () => {
      if (cheerTimerRef.current) clearTimeout(cheerTimerRef.current);
    };
  }, []);

  const EN_CHEERS = [
    "Awesome job! Small daily steps like this build real confidence.",
    "One more milestone down! You are genuinely moving ahead of the crowd.",
    "Keep that momentum going! Employers and clients notice consistent learners.",
    "Great focus! Every ticked step turns a big goal into real progress.",
    "Proud of that effort! Take a breath, then tackle the next step when ready.",
    "Consistency beats intensity. You just proved you can follow through!"
  ];

  const UR_CHEERS = [
    "شاباش! روزانہ کے چھوٹے قدم ہی بڑی کامیابی کی بنیاد بنتے ہیں۔",
    "بہت خوب! آپ نے ایک اور اہم مرحلہ مکمل کر لیا ہے۔",
    "زبردست لگن! یہی مستقل مزاجی آپ کو دوسروں سے آگے رکھے گی۔",
    "شاندار پیشرفت! ہر ٹک آپ کو آپ کے ہدف کے مزید قریب لا رہا ہے۔",
    "بہترین کوشش! اسی جذبے کے ساتھ اگلے مرحلے کی طرف بڑھیں۔"
  ];

  const activeRoadmap =
    roadmaps.find((r) => r.id === selectedRoadmapId) || roadmaps[0];

  const getRoadmapStats = (rm: FieldRoadmap) => {
    const allMilestones = rm.phases.flatMap((p) => p.milestones);
    const total = allMilestones.length;
    const completed = allMilestones.filter((m) => completedMilestones[m.id]).length;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, percent };
  };

  const activeStats = activeRoadmap
    ? getRoadmapStats(activeRoadmap)
    : { total: 0, completed: 0, percent: 0 };

  const handleMilestoneToggleWithCheer = (milestoneId: string, milestoneTitle: string) => {
    const wasChecked = Boolean(completedMilestones[milestoneId]);
    onToggleMilestone(milestoneId);

    if (!wasChecked) {
      const nextCompleted = activeStats.completed + 1;
      const nextPercent =
        activeStats.total > 0 ? Math.round((nextCompleted / activeStats.total) * 100) : 100;

      const pool = lang === "ur" ? UR_CHEERS : EN_CHEERS;
      let idx = Math.floor(Math.random() * pool.length);
      if (idx === lastQuoteIdxRef.current && pool.length > 1) {
        idx = (idx + 1) % pool.length;
      }
      lastQuoteIdxRef.current = idx;

      const quote =
        nextPercent === 100
          ? lang === "ur"
            ? "مبارک ہو! آپ نے اس پورے شعبے کا روڈ میپ 100 فیصد مکمل کر لیا!"
            : "Champion effort! You just completed 100% of this entire career roadmap!"
          : pool[idx];

      setCelebrationKey((k) => k + 1);
      setCelebratingMilestone(milestoneTitle);
      setCelebrationQuote(quote);
      setShowFloatingCheer(true);

      if (autoVoiceFeedback) {
        speakText(quote, "roadmap-mascot-cheer", lang);
      }

      if (cheerTimerRef.current) clearTimeout(cheerTimerRef.current);
      cheerTimerRef.current = setTimeout(() => {
        setShowFloatingCheer(false);
        setCelebratingMilestone(null);
      }, 3800);
    }
  };

  const handleManualPepTalk = () => {
    const pool = lang === "ur" ? UR_CHEERS : EN_CHEERS;
    let idx = Math.floor(Math.random() * pool.length);
    if (idx === lastQuoteIdxRef.current && pool.length > 1) {
      idx = (idx + 1) % pool.length;
    }
    lastQuoteIdxRef.current = idx;
    const quote = pool[idx];

    setCelebrationKey((k) => k + 1);
    setCelebratingMilestone(activeRoadmap ? activeRoadmap.title : "Daily Boost");
    setCelebrationQuote(quote);
    if (autoVoiceFeedback) {
      speakText(quote, "roadmap-mascot-cheer", lang);
    }
    if (cheerTimerRef.current) clearTimeout(cheerTimerRef.current);
    cheerTimerRef.current = setTimeout(() => {
      setCelebratingMilestone(null);
    }, 3600);
  };

  const handleGenerateCustomRoadmap = async (e: React.FormEvent) => {
    e.preventDefault();
    const field = customFieldInput.trim();
    if (!field || isGenerating) return;

    setIsGenerating(true);
    setGenError(null);
    try {
      const res = await fetch("/api/roadmap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fieldName: field,
          studentContext: studentContextSummary,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success || !json.roadmap) {
        throw new Error(json.error || "Could not generate roadmap right now.");
      }
      onAddCustomRoadmap(json.roadmap);
      onSelectRoadmap(json.roadmap.id);
      setCustomFieldInput("");
    } catch (err: any) {
      setGenError(err?.message || "Failed to generate custom roadmap. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 md:py-10 space-y-8 animate-fade-slide-up">
      {/* Header Section */}
      <div
        className="rounded-2xl p-6 md:p-8 text-white shadow-lg border border-emerald-800/50"
        style={{ background: "linear-gradient(135deg, #0C3F29 0%, #12593A 100%)" }}
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-wider text-yellow-300 flex items-center gap-1.5">
              <Compass className="w-4 h-4" />
              <span>
                {lang === "ur"
                  ? "مکمل کیریئر روڈ میپ اور پیش رفت ٹریکر"
                  : "Complete Career Field Roadmaps & Progress Tracker"}
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-white leading-tight">
              {lang === "ur"
                ? "ہر شعبے کے لیے مرحلہ وار روڈ میپ اور اپنی پیش رفت محفوظ کریں"
                : "Step-by-Step Roadmaps for Every Career Field"}
            </h1>
            <p className="text-sm text-emerald-100 leading-relaxed">
              {lang === "ur"
                ? "اپنا پسندیدہ شعبہ منتخب کریں یا کسی بھی نئے شعبے کا ذاتی روڈ میپ بنائیں۔ ہر مکمل ہونے والے مرحلے پر ٹک کریں اور اپنی پیش رفت پی ڈی ایف رپورٹ کارڈ میں شامل کریں۔"
                : "Pick any career track below or generate a complete 4-phase roadmap for a custom field. Check off milestones as you learn, track your completion rate, and include your progress in your PDF Result Card."}
            </p>
          </div>

          {/* Custom AI Roadmap Generator Form */}
          <form
            onSubmit={handleGenerateCustomRoadmap}
            className="w-full lg:w-[400px] bg-white/10 border border-white/20 rounded-xl p-3.5 space-y-2.5"
          >
            <label className="text-xs font-bold text-yellow-300 block">
              {lang === "ur"
                ? "کسی بھی دوسرے شعبے کا نیا روڈ میپ بنائیں:"
                : "Need another field? Generate a custom roadmap:"}
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={customFieldInput}
                onChange={(e) => setCustomFieldInput(e.target.value)}
                placeholder={
                  lang === "ur"
                    ? "مثلاً Cybersecurity, Law, Architecture..."
                    : "e.g. Cybersecurity, Law, Robotics, Psychology..."
                }
                className="flex-1 px-3 py-2 rounded-lg bg-white text-gray-900 text-xs font-medium placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <button
                type="submit"
                disabled={isGenerating || !customFieldInput.trim()}
                className="btn-yellow-action px-3.5 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50 shrink-0"
              >
                {isGenerating ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Plus className="w-3.5 h-3.5" />
                )}
                <span>{isGenerating ? "Building..." : "Build"}</span>
              </button>
            </div>
            {genError && (
              <p className="text-[11px] text-amber-200 font-medium">{genError}</p>
            )}
          </form>
        </div>
      </div>

      {/* Field Selector Grid with Live Progress Bars */}
      <div className="space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-gray-700">
            {lang === "ur"
              ? `دستیاب شعبوں کے روڈ میپس (${roadmaps.length})`
              : `Choose a Career Field (${roadmaps.length} Roadmaps)`}
          </h2>
          {onExportPdf && (
            <button
              type="button"
              onClick={onExportPdf}
              className="px-3.5 py-1.5 rounded-lg bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <FileDown className="w-3.5 h-3.5 text-yellow-300" />
              <span>{lang === "ur" ? "رپورٹ کارڈ پی ڈی ایف" : "Export Progress in PDF Result Card"}</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {roadmaps.map((rm) => {
            const stats = getRoadmapStats(rm);
            const isSelected = activeRoadmap?.id === rm.id;
            const matchReason = recommendedReasons[rm.id];
            return (
              <div
                key={rm.id}
                onClick={() => onSelectRoadmap(rm.id)}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between gap-3 ${
                  isSelected
                    ? "border-emerald-800 bg-emerald-50/70 shadow-sm"
                    : matchReason
                    ? "border-amber-300 bg-amber-50/25 hover:border-emerald-500 shadow-2xs"
                    : "border-gray-200 bg-white hover:border-emerald-400 hover:shadow-xs"
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                        {rm.category} {rm.isCustom ? "(Custom)" : ""}
                      </span>
                      {matchReason && (
                        <span className="text-[10px] font-extrabold text-amber-800">
                          Recommended: {matchReason}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span
                        className={`text-xs font-extrabold ${
                          stats.percent === 100
                            ? "text-emerald-700"
                            : stats.percent > 0
                            ? "text-emerald-900"
                            : "text-gray-500"
                        }`}
                      >
                        {stats.percent}%
                      </span>
                      {rm.isCustom && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteCustomRoadmap(rm.id);
                          }}
                          className="p-1 text-gray-400 hover:text-red-600 rounded cursor-pointer"
                          title="Delete custom roadmap"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                  <h3 className="font-extrabold text-sm text-gray-900 leading-snug">
                    {rm.title}
                  </h3>
                  <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                    {rm.summary}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="w-full h-2 rounded-full bg-gray-200 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${stats.percent}%`,
                        backgroundColor: stats.percent === 100 ? "#059669" : "#12593A",
                      }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-gray-500 font-medium">
                    <span>
                      {stats.completed} of {stats.total} milestones done
                    </span>
                    <span>{rm.estimatedDuration}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Active Roadmap Full Details & Interactive Phases */}
      {activeRoadmap && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          {/* Active Roadmap Overview Banner */}
          <div className="p-6 md:p-8 border-b border-gray-200 bg-gray-50/70 space-y-5">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 block">
                  {activeRoadmap.category}
                </span>
                <h2 className="text-xl md:text-2xl font-black text-gray-900">
                  {activeRoadmap.title}
                </h2>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {activeRoadmap.summary}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0 flex-wrap">
                <button
                  type="button"
                  onClick={() =>
                    speakText(
                      `${activeRoadmap.title}. Estimated timeline: ${activeRoadmap.estimatedDuration}. You have completed ${activeStats.completed} out of ${activeStats.total} milestones, which is ${activeStats.percent} percent. Target roles include ${activeRoadmap.targetRoles.join(", ")}.`,
                      `roadmap-${activeRoadmap.id}`
                    )
                  }
                  className={`px-3 py-2 rounded-lg text-xs font-bold border inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                    isSpeaking && speakingId === `roadmap-${activeRoadmap.id}`
                      ? "bg-emerald-800 text-white border-emerald-900"
                      : "bg-white text-emerald-950 border-gray-300 hover:bg-emerald-50"
                  }`}
                >
                  {isSpeaking && speakingId === `roadmap-${activeRoadmap.id}` ? (
                    <>
                      <Square className="w-3.5 h-3.5 fill-current text-yellow-300" />
                      <span>Stop Voice</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Listen Overview</span>
                    </>
                  )}
                </button>

                {activeStats.completed > 0 && (
                  <button
                    type="button"
                    onClick={() => onResetRoadmapProgress(activeRoadmap)}
                    className="px-3 py-2 rounded-lg text-xs font-semibold border border-gray-300 bg-white text-gray-700 hover:bg-gray-100 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Progress</span>
                  </button>
                )}
              </div>
            </div>

            {/* Key Facts Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
              <div className="p-4 rounded-xl bg-white border border-gray-200 space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Timeline & Market Entry</span>
                </div>
                <div className="text-sm font-extrabold text-gray-900">
                  {activeRoadmap.estimatedDuration}
                </div>
                <div className="text-xs text-emerald-800 font-semibold">
                  {activeRoadmap.entrySalaryRange}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white border border-gray-200 space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500 flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Target Entry Roles</span>
                </div>
                <div className="text-xs text-gray-800 font-semibold leading-relaxed">
                  {activeRoadmap.targetRoles.join(" / ")}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white border border-gray-200 space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Recommended Certifications</span>
                </div>
                <ul className="text-xs text-gray-700 space-y-0.5 list-disc list-inside">
                  {activeRoadmap.recommendedCertifications.slice(0, 3).map((cert, cIdx) => (
                    <li key={cIdx} className="truncate" title={cert}>
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Overall Progress Bar + Filter */}
            <div className="p-4 rounded-xl bg-white border border-emerald-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-extrabold text-emerald-950">
                    Overall Roadmap Completion: {activeStats.percent}%
                  </span>
                  <span className="text-xs text-gray-500 ml-2">
                    ({activeStats.completed} of {activeStats.total} steps completed)
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-xs">
                  <Filter className="w-3.5 h-3.5 text-gray-400 mr-1" />
                  {(["all", "remaining", "completed"] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setStepFilter(f)}
                      className={`px-2.5 py-1 rounded-md font-bold capitalize cursor-pointer transition-colors ${
                        stepFilter === f
                          ? "bg-emerald-900 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <div className="w-full h-3 rounded-full bg-gray-100 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500 ease-out"
                  style={{
                    width: `${activeStats.percent}%`,
                    backgroundColor: activeStats.percent === 100 ? "#059669" : "#12593A",
                  }}
                />
              </div>
            </div>

            {/* Motivational 3D Cartoon Scholar Buddy */}
            <RoadmapBuddyCard
              lang={lang}
              percent={activeStats.percent}
              completedCount={activeStats.completed}
              totalCount={activeStats.total}
              celebrationKey={celebrationKey}
              celebratingMilestone={celebratingMilestone}
              celebrationQuote={celebrationQuote}
              onTriggerPepTalk={handleManualPepTalk}
              speakText={speakText}
              isSpeaking={isSpeaking}
              speakingId={speakingId}
            />
          </div>

          {/* Interactive 4-Phase Checklist */}
          <div className="p-6 md:p-8 space-y-6">
            {activeRoadmap.phases.map((phase) => {
              const pTotal = phase.milestones.length;
              const pDone = phase.milestones.filter((m) => completedMilestones[m.id]).length;
              const pPercent = pTotal > 0 ? Math.round((pDone / pTotal) * 100) : 0;

              const visibleMilestones = phase.milestones.filter((m) => {
                if (stepFilter === "completed") return Boolean(completedMilestones[m.id]);
                if (stepFilter === "remaining") return !completedMilestones[m.id];
                return true;
              });

              if (visibleMilestones.length === 0) return null;

              return (
                <div
                  key={phase.id}
                  className="rounded-xl border border-gray-200 overflow-hidden bg-white"
                >
                  {/* Phase Header */}
                  <div className="px-5 py-4 bg-gray-50 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-black uppercase tracking-wider text-emerald-900">
                          Phase {phase.phaseNumber}
                        </span>
                        <span className="text-xs text-gray-400">|</span>
                        <span className="text-xs font-semibold text-gray-600">
                          {phase.duration}
                        </span>
                      </div>
                      <h3 className="text-base font-extrabold text-gray-900">
                        {phase.title}
                      </h3>
                      <p className="text-xs text-gray-600">{phase.goal}</p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="text-right">
                        <div className="text-xs font-extrabold text-emerald-900">
                          {pDone}/{pTotal} Done
                        </div>
                        <div className="w-24 h-2 rounded-full bg-gray-200 overflow-hidden mt-1">
                          <div
                            className="h-full bg-emerald-700 rounded-full transition-all"
                            style={{ width: `${pPercent}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Milestones List */}
                  <div className="divide-y divide-gray-100">
                    {visibleMilestones.map((m) => {
                      const isChecked = Boolean(completedMilestones[m.id]);
                      return (
                        <div
                          key={m.id}
                          className={`p-4 md:px-5 flex items-start justify-between gap-4 transition-colors ${
                            isChecked ? "bg-emerald-50/40" : "hover:bg-gray-50/70"
                          }`}
                        >
                          <div
                            onClick={() => handleMilestoneToggleWithCheer(m.id, m.title)}
                            className="flex items-start gap-3.5 cursor-pointer flex-1 group"
                          >
                            <button
                              type="button"
                              aria-label={isChecked ? "Mark incomplete" : "Mark complete"}
                              className="mt-0.5 shrink-0 cursor-pointer transition-transform duration-150 group-hover:scale-110 active:scale-95"
                            >
                              {isChecked ? (
                                <CheckCircle2 className="w-5 h-5 text-emerald-700 animate-soft-pop" />
                              ) : (
                                <Circle className="w-5 h-5 text-gray-300 group-hover:text-emerald-600" />
                              )}
                            </button>

                            <div className="space-y-1">
                              <div
                                className={`text-sm font-bold ${
                                  isChecked
                                    ? "line-through text-gray-500"
                                    : "text-gray-900"
                                }`}
                              >
                                {m.title}
                              </div>
                              <p className="text-xs text-gray-600 leading-relaxed">
                                {m.detail}
                              </p>
                              <div className="text-[11px] font-semibold text-emerald-800 flex items-center gap-1.5 pt-0.5">
                                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                                <span>Recommended Resource: {m.resourceHint}</span>
                              </div>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => onAskCounselorStep(activeRoadmap.title, m.title)}
                            className="px-2.5 py-1.5 rounded-lg border border-gray-200 hover:border-emerald-500 bg-white text-xs font-bold text-emerald-900 hover:bg-emerald-50 inline-flex items-center gap-1 cursor-pointer shrink-0"
                            title="Ask your personal counselor for guidance on this step"
                          >
                            <MessageSquare className="w-3.5 h-3.5 text-emerald-700" />
                            <span className="hidden sm:inline">Ask Mentor</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Floating Milestone Celebration Cartoon Popup */}
      {showFloatingCheer && celebratingMilestone && celebrationQuote && (
        <FloatingMilestoneCheerPopup
          lang={lang}
          celebrationKey={celebrationKey}
          milestoneTitle={celebratingMilestone}
          quote={celebrationQuote}
          percent={activeStats.percent}
          onClose={() => setShowFloatingCheer(false)}
        />
      )}
    </div>
  );
};
