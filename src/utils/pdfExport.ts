import { jsPDF } from "jspdf";
import { sanitizeHumanText } from "./textSanitizer";
import { FieldRoadmap } from "../data/roadmapsData";

export interface PdfPathwayItem {
  title: string;
  fieldCategory: string;
  matchScore: number;
  whyItFits: string;
  connectionToPriorBackground?: string;
  entryRoles?: string[];
  realisticOutlook?: string;
  firstActionStep?: string;
}

export interface PdfCourseItem {
  courseTitle: string;
  provider: string;
  duration: string;
  level: string;
  buildsOn?: string;
  outcome?: string;
}

export interface PdfExportPayload {
  generatedAt: string;
  studentProfile: {
    stage: string;
    stream: string;
    currentEducation: string;
    ongoingWork: string;
    city: string;
    strongSubjects: string[];
    avoidSubjects: string[];
    hobbies: string[];
    existingCertificates: string[];
    portfolioLinks: {
      githubUrl?: string;
      linkedinUrl?: string;
      portfolioWebsiteUrl?: string;
    };
  };
  documents: Array<{
    name: string;
    type: string;
    detectedTitle: string;
    issuer: string;
    year: string;
    gradeOrMarks?: string;
    skills: string[];
    previousCourses?: string[];
    detectedHighlights: string;
  }>;
  aiPathways: PdfPathwayItem[];
  aiCourses: PdfCourseItem[];
  assessmentReport: {
    topChoiceName?: string;
    topChoiceSector?: string;
    topChoiceInstitute?: string;
    topChoiceDuration?: string;
    strongFits: Array<{
      name: string;
      sector: string;
      durationMonths?: number;
      institute: string;
      financialModel: string;
      skills: string[];
      opportunities: string[];
      reason: string;
    }>;
    notRightNow: Array<{
      name: string;
      reason: string;
      unlockText: string;
    }>;
    familySummary?: string;
  } | null;
  chatHighlights: Array<{
    question: string;
    counselorReply: string;
  }>;
  roadmaps: FieldRoadmap[];
  completedMilestones: Record<string, boolean>;
  activeRoadmapId?: string;
}

/**
 * Strips non-ASCII characters (like emojis or Urdu script glyphs that standard Helvetica in jsPDF cannot encode cleanly)
 * while preserving clean readable ASCII English text and removing all long dashes.
 */
function pdfSafeText(input: string | undefined | null): string {
  if (!input) return "";
  return sanitizeHumanText(input)
    .replace(/[*#_`>]/g, "")
    .replace(/[^\x20-\x7E\n]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function exportResultCardPdf(payload: PdfExportPayload): void {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "pt",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 44;
  const contentWidth = pageWidth - marginX * 2;
  let y = 0;

  const GREEN_DARK: [number, number, number] = [12, 63, 41];
  const GREEN_MID: [number, number, number] = [18, 89, 58];
  const GREEN_SOFT: [number, number, number] = [232, 244, 238];
  const YELLOW: [number, number, number] = [235, 218, 21];
  const INK_DARK: [number, number, number] = [24, 34, 28];
  const INK_MUTED: [number, number, number] = [90, 102, 95];
  const BORDER: [number, number, number] = [212, 222, 217];

  const ensureSpace = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - 54) {
      doc.addPage();
      y = 48;
    }
  };

  const drawSectionHeader = (title: string) => {
    ensureSpace(34);
    y += 8;
    doc.setFillColor(...GREEN_SOFT);
    doc.roundedRect(marginX, y, contentWidth, 24, 4, 4, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(...GREEN_DARK);
    doc.text(pdfSafeText(title).toUpperCase(), marginX + 10, y + 16);
    y += 34;
  };

  const drawWrappedParagraph = (
    text: string,
    opts?: { fontSize?: number; bold?: boolean; color?: [number, number, number]; indent?: number; lineHeight?: number }
  ) => {
    const safe = pdfSafeText(text);
    if (!safe) return;
    const fontSize = opts?.fontSize ?? 9.5;
    const lineHeight = opts?.lineHeight ?? fontSize * 1.42;
    const indent = opts?.indent ?? 0;

    doc.setFont("helvetica", opts?.bold ? "bold" : "normal");
    doc.setFontSize(fontSize);
    doc.setTextColor(...(opts?.color ?? INK_DARK));

    const lines = doc.splitTextToSize(safe, contentWidth - indent);
    for (const line of lines) {
      ensureSpace(lineHeight + 4);
      doc.text(line, marginX + indent, y);
      y += lineHeight;
    }
  };

  // =========================================================================
  // COVER HEADER BAR
  // =========================================================================
  doc.setFillColor(...GREEN_DARK);
  doc.rect(0, 0, pageWidth, 88, "F");

  doc.setFillColor(...YELLOW);
  doc.rect(0, 88, pageWidth, 4, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(255, 255, 255);
  doc.text("CAREERLY AI", marginX, 38);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(215, 238, 226);
  doc.text("Personal Career Evaluation, Course Pathway & Roadmap Result Card", marginX, 58);

  doc.setFontSize(9);
  doc.setTextColor(235, 218, 21);
  doc.text(`Generated: ${pdfSafeText(payload.generatedAt)}`, marginX, 75);

  y = 112;

  // =========================================================================
  // 1. STUDENT PROFILE & INTERESTS SUMMARY
  // =========================================================================
  drawSectionHeader("1. Student Profile, Background & Interests");

  const p = payload.studentProfile;
  const profileRows: Array<[string, string]> = [
    ["Education Stage", p.stage || "Not specified"],
    ["Academic Stream", p.stream || "Not specified"],
    ["Current Degree / Study", p.currentEducation || "Not specified"],
    ["Work / Internship", p.ongoingWork || "Not specified"],
    ["City", p.city || "Pakistan"],
    [
      "Strong Subjects",
      p.strongSubjects.length ? p.strongSubjects.join(", ") : "None selected",
    ],
    [
      "Interests & Hobbies",
      p.hobbies.length ? p.hobbies.join(", ") : "None selected",
    ],
    [
      "Previous Certificates / Courses",
      p.existingCertificates.length
        ? p.existingCertificates.join(", ")
        : "Listed in uploaded credentials below",
    ],
  ];

  const linkItems = [
    p.portfolioLinks.linkedinUrl ? `LinkedIn: ${p.portfolioLinks.linkedinUrl}` : "",
    p.portfolioLinks.githubUrl ? `GitHub: ${p.portfolioLinks.githubUrl}` : "",
    p.portfolioLinks.portfolioWebsiteUrl ? `Website: ${p.portfolioLinks.portfolioWebsiteUrl}` : "",
  ].filter(Boolean);
  if (linkItems.length > 0) {
    profileRows.push(["Online Portfolio Links", linkItems.join(" | ")]);
  }

  for (const [label, value] of profileRows) {
    ensureSpace(18);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(...GREEN_MID);
    doc.text(`${label}:`, marginX, y);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(...INK_DARK);
    const valLines = doc.splitTextToSize(pdfSafeText(value), contentWidth - 155);
    doc.text(valLines, marginX + 155, y);
    y += Math.max(15, valLines.length * 13);
  }

  // =========================================================================
  // 2. UPLOADED DOCUMENTS, CV & PRIOR CREDENTIALS
  // =========================================================================
  drawSectionHeader(`2. Uploaded Documents & Credentials (${payload.documents.length})`);

  if (payload.documents.length === 0) {
    drawWrappedParagraph("No documents were uploaded during this session.", {
      color: INK_MUTED,
    });
    y += 4;
  } else {
    for (const d of payload.documents) {
      ensureSpace(64);
      doc.setDrawColor(...BORDER);
      doc.setLineWidth(0.75);
      const startY = y;
      y += 12;

      drawWrappedParagraph(
        `${d.detectedTitle} (${d.type.toUpperCase()})`,
        { fontSize: 10, bold: true, color: GREEN_DARK, indent: 8 }
      );
      drawWrappedParagraph(
        `File: ${d.name} | Issuer: ${d.issuer || "Not specified"}${d.year ? ` (${d.year})` : ""}${d.gradeOrMarks ? ` | Result: ${d.gradeOrMarks}` : ""}`,
        { fontSize: 8.8, color: INK_MUTED, indent: 8 }
      );
      if (d.previousCourses && d.previousCourses.length > 0) {
        drawWrappedParagraph(
          `Previous Courses / Certifications: ${d.previousCourses.join(", ")}`,
          { fontSize: 9, indent: 8 }
        );
      }
      if (d.skills && d.skills.length > 0) {
        drawWrappedParagraph(`Extracted Skills: ${d.skills.join(", ")}`, {
          fontSize: 9,
          indent: 8,
        });
      }
      if (d.detectedHighlights) {
        drawWrappedParagraph(`Summary: ${d.detectedHighlights}`, {
          fontSize: 9,
          color: INK_MUTED,
          indent: 8,
        });
      }

      y += 6;
      doc.roundedRect(marginX, startY, contentWidth, y - startY, 4, 4, "S");
      y += 8;
    }
  }

  // =========================================================================
  // 3. RECOMMENDED GENERAL CAREER PATHWAYS & COURSES
  // =========================================================================
  if (payload.aiPathways.length > 0 || payload.aiCourses.length > 0) {
    drawSectionHeader("3. Recommended Career Pathways & Upskilling Courses");

    if (payload.aiPathways.length > 0) {
      drawWrappedParagraph("Recommended Career Pathways (Matched to Your Interests & Prior Credentials):", {
        fontSize: 10,
        bold: true,
        color: GREEN_MID,
      });
      y += 4;

      payload.aiPathways.forEach((pw, idx) => {
        ensureSpace(58);
        drawWrappedParagraph(
          `${idx + 1}. ${pw.title} (${pw.fieldCategory} | Match: ${pw.matchScore}%)`,
          { fontSize: 10, bold: true, color: GREEN_DARK }
        );
        drawWrappedParagraph(`Why it fits: ${pw.whyItFits}`, { fontSize: 9, indent: 12 });
        if (pw.connectionToPriorBackground) {
          drawWrappedParagraph(`Builds on your background: ${pw.connectionToPriorBackground}`, {
            fontSize: 9,
            indent: 12,
            color: INK_MUTED,
          });
        }
        if (pw.entryRoles && pw.entryRoles.length > 0) {
          drawWrappedParagraph(`Target Roles: ${pw.entryRoles.join(", ")}`, {
            fontSize: 9,
            indent: 12,
          });
        }
        if (pw.firstActionStep) {
          drawWrappedParagraph(`Immediate Next Step: ${pw.firstActionStep}`, {
            fontSize: 9,
            indent: 12,
            color: GREEN_MID,
          });
        }
        y += 6;
      });
    }

    if (payload.aiCourses.length > 0) {
      y += 4;
      drawWrappedParagraph("Recommended Next Courses & Certifications:", {
        fontSize: 10,
        bold: true,
        color: GREEN_MID,
      });
      y += 4;

      payload.aiCourses.forEach((c, idx) => {
        ensureSpace(44);
        drawWrappedParagraph(
          `${idx + 1}. ${c.courseTitle} (${c.provider} | ${c.duration} | ${c.level})`,
          { fontSize: 9.5, bold: true, color: INK_DARK }
        );
        if (c.buildsOn) {
          drawWrappedParagraph(`How it builds on your profile: ${c.buildsOn}`, {
            fontSize: 8.8,
            indent: 12,
            color: INK_MUTED,
          });
        }
        if (c.outcome) {
          drawWrappedParagraph(`Expected Outcome: ${c.outcome}`, {
            fontSize: 8.8,
            indent: 12,
          });
        }
        y += 5;
      });
    }
  }

  // =========================================================================
  // 4. ASSESSMENT PROGRAM MATCHES & AREAS TO HOLD OFF ON
  // =========================================================================
  if (payload.assessmentReport && payload.assessmentReport.strongFits.length > 0) {
    drawSectionHeader("4. Assessment Program Matches & Advisory Notes");

    payload.assessmentReport.strongFits.slice(0, 3).forEach((item, idx) => {
      ensureSpace(58);
      drawWrappedParagraph(
        `${idx + 1}. ${item.name} (${item.sector}${item.durationMonths ? `, ${item.durationMonths} Months` : ""})`,
        { fontSize: 10, bold: true, color: GREEN_DARK }
      );
      drawWrappedParagraph(`Institute: ${item.institute} | Model: ${item.financialModel}`, {
        fontSize: 8.8,
        indent: 12,
        color: INK_MUTED,
      });
      if (item.skills.length > 0) {
        drawWrappedParagraph(`Core Skills: ${item.skills.slice(0, 5).join(", ")}`, {
          fontSize: 9,
          indent: 12,
        });
      }
      if (item.opportunities.length > 0) {
        drawWrappedParagraph(`Realistic Roles: ${item.opportunities.slice(0, 3).join(", ")}`, {
          fontSize: 9,
          indent: 12,
        });
      }
      y += 6;
    });

    if (payload.assessmentReport.notRightNow.length > 0) {
      y += 4;
      drawWrappedParagraph("Tracks to Hold Off On Right Now:", {
        fontSize: 9.5,
        bold: true,
        color: [153, 27, 27],
      });
      payload.assessmentReport.notRightNow.forEach((n) => {
        ensureSpace(34);
        drawWrappedParagraph(`- ${n.name}: ${n.reason} (How to unlock: ${n.unlockText})`, {
          fontSize: 8.8,
          indent: 10,
          color: INK_DARK,
        });
      });
    }
  }

  // =========================================================================
  // 5. FIELD ROADMAP PROGRESS CHECKLIST
  // =========================================================================
  const roadmapsToInclude = payload.roadmaps.filter((rm) => {
    const hasProgress = rm.phases.some((ph) =>
      ph.milestones.some((m) => payload.completedMilestones[m.id])
    );
    return hasProgress || rm.id === payload.activeRoadmapId;
  });

  const finalRoadmaps =
    roadmapsToInclude.length > 0 ? roadmapsToInclude.slice(0, 2) : payload.roadmaps.slice(0, 1);

  if (finalRoadmaps.length > 0) {
    drawSectionHeader("5. Field Roadmap & Milestone Progress");

    for (const rm of finalRoadmaps) {
      const allM = rm.phases.flatMap((ph) => ph.milestones);
      const doneCount = allM.filter((m) => payload.completedMilestones[m.id]).length;
      const pct = allM.length > 0 ? Math.round((doneCount / allM.length) * 100) : 0;

      ensureSpace(44);
      drawWrappedParagraph(
        `${rm.title} (${doneCount}/${allM.length} Milestones Completed, ${pct}%)`,
        { fontSize: 10.5, bold: true, color: GREEN_DARK }
      );
      drawWrappedParagraph(
        `Timeline: ${rm.estimatedDuration} | Market Range: ${rm.entrySalaryRange}`,
        { fontSize: 8.8, color: INK_MUTED }
      );
      y += 4;

      for (const ph of rm.phases) {
        ensureSpace(28);
        drawWrappedParagraph(`Phase ${ph.phaseNumber}: ${ph.title} (${ph.duration})`, {
          fontSize: 9.5,
          bold: true,
          color: GREEN_MID,
          indent: 8,
        });
        for (const m of ph.milestones) {
          const mark = payload.completedMilestones[m.id] ? "[DONE]" : "[TODO]";
          drawWrappedParagraph(`${mark} ${m.title}: ${m.detail}`, {
            fontSize: 8.6,
            indent: 16,
            color: payload.completedMilestones[m.id] ? GREEN_MID : INK_DARK,
          });
        }
        y += 4;
      }
      y += 6;
    }
  }

  // =========================================================================
  // 6. PERSONAL COUNSELOR SESSION TAKEAWAYS
  // =========================================================================
  if (payload.chatHighlights.length > 0) {
    drawSectionHeader("6. Personal Counselor Dialogue Takeaways");

    payload.chatHighlights.slice(-4).forEach((item, idx) => {
      ensureSpace(48);
      drawWrappedParagraph(`Q${idx + 1}: ${item.question}`, {
        fontSize: 9.5,
        bold: true,
        color: GREEN_DARK,
      });
      const conciseReply =
        item.counselorReply.length > 520
          ? `${item.counselorReply.slice(0, 520)}...`
          : item.counselorReply;
      drawWrappedParagraph(`Mentor Guidance: ${conciseReply}`, {
        fontSize: 8.8,
        indent: 10,
        color: INK_DARK,
      });
      y += 6;
    });
  }

  // =========================================================================
  // 7. SUMMARY FOR PARENTS & ADVISORY NOTICE
  // =========================================================================
  if (payload.assessmentReport?.familySummary) {
    drawSectionHeader("7. Balanced Summary for Parents & Family");
    drawWrappedParagraph(payload.assessmentReport.familySummary, {
      fontSize: 9.2,
      color: INK_DARK,
    });
    y += 6;
  }

  ensureSpace(44);
  doc.setDrawColor(...BORDER);
  doc.setFillColor(248, 250, 249);
  doc.roundedRect(marginX, y, contentWidth, 38, 4, 4, "FD");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(...GREEN_DARK);
  doc.text("Honest Advisory Notice:", marginX + 10, y + 14);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.2);
  doc.setTextColor(...INK_MUTED);
  const disclaimer =
    "Career counseling is advisory. Admissions, fee waivers, stipends, and hiring depend on individual effort, merit, and institutional rules. Always confirm dates directly with official portals.";
  const discLines = doc.splitTextToSize(disclaimer, contentWidth - 20);
  doc.text(discLines, marginX + 10, y + 25);

  // Page numbers across every page
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...INK_MUTED);
    doc.text(
      `Careerly AI | Personal Career Result Card | Page ${i} of ${pageCount}`,
      marginX,
      pageHeight - 20
    );
  }

  const fileDate = new Date().toISOString().slice(0, 10);
  doc.save(`Careerly-Result-Card-${fileDate}.pdf`);
}
