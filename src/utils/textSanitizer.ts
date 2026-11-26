/**
 * Removes em-dashes and en-dashes so every piece of displayed, spoken, or exported text
 * reads cleanly and naturally like human writing.
 */
export function sanitizeHumanText(text: string): string {
  if (!text || typeof text !== "string") return "";
  return text
    .replace(/([0-9])\s*[—–]\s*([0-9])/g, "$1 to $2")
    .replace(/\s*[—–]\s*/g, ", ")
    .replace(/[—–]/g, ", ")
    .replace(/\s+--\s+/g, ", ")
    .replace(/--/g, ", ")
    .replace(/,\s*,+/g, ",")
    .replace(/,\s*\./g, ".")
    .trim();
}
