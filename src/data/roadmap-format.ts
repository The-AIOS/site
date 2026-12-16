/* Date formatting for the roadmap story, kept apart from roadmap.ts so the client component
 * can use it without pulling roadmap.public.json (the whole roadmap, ~280 KB) into the bundle. */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "17 Nov", or "21 May 2026" with the year. From an ISO day; no reader time zone involved. */
export function day(iso: string, year = false): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]}${year ? ` ${y}` : ""}`;
}
