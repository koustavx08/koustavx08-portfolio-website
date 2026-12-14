/** Parses a "YYYY-MM" (or "Present") label into a Date usable for sorting. */
export function parseDateLabel(label: string): Date {
  if (label === "Present") return new Date(8640000000000000)
  const [year, month] = label.split("-").map(Number)
  return new Date(year, (month || 1) - 1, 1)
}

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
]

function formatMonthYear(label: string): string {
  const [year, month] = label.split("-").map(Number)
  if (!month) return String(year)
  return `${MONTHS[month - 1]} ${year}`
}

/** Formats a { start, end } sortable date range into a display string like "Jun 2026 – Present". */
export function formatDateRange(start: string, end: string): string {
  const endLabel = end === "Present" ? "Present" : formatMonthYear(end)
  return `${formatMonthYear(start)} – ${endLabel}`
}

/** Inclusive length of a "YYYY-MM" range, e.g. "1 yr 3 mos". */
export function formatDuration(start: string, end: string): string {
  const s = parseDateLabel(start)
  const e = end === "Present" ? new Date() : parseDateLabel(end)
  const months = Math.max(1, (e.getFullYear() - s.getFullYear()) * 12 + e.getMonth() - s.getMonth() + 1)
  const y = Math.floor(months / 12)
  const m = months % 12
  const yr = y ? `${y} yr${y > 1 ? "s" : ""}` : ""
  const mo = m ? `${m} mo${m > 1 ? "s" : ""}` : ""
  return [yr, mo].filter(Boolean).join(" ")
}
