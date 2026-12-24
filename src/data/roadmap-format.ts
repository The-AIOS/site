/* Date formatting for the roadmap story, kept apart from roadmap.ts so the client component
 * can use it without pulling roadmap.public.json (the whole roadmap, ~280 KB) into the bundle. */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "December 2026", from an ISO month or day. */
export function month(iso: string): string {
  const [y, m] = iso.split("-").map(Number);
  return `${LONG[m - 1]} ${y}`;
}

/** "17 Nov", or "21 May 2026" with the year. From an ISO day; no reader time zone involved. */
export function day(iso: string, year = false): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]}${year ? ` ${y}` : ""}`;
}
