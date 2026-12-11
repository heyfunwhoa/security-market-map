/**
 * Internet Archive (Wayback Machine) links for cited sources. Pure helpers with no imports, so the
 * weekly job can load this file with Node's type stripping.
 *
 * The site links to the archive's copy nearest to the date we retrieved the source. Nothing is stored:
 * the Wayback Machine resolves the date to its closest saved copy, which can be before or after that
 * date, so the link is labelled as the nearest copy, not as exactly what we saw.
 */

/** "2026-12-09" → "20261209". */
export function waybackStamp(isoDate: string): string {
  return isoDate.slice(0, 10).replace(/-/g, "");
}

/** Link to the archive's saved copy of `url` nearest to `isoDate`. */
export function archivedCopyUrl(url: string, isoDate: string): string {
  return `https://web.archive.org/web/${waybackStamp(isoDate)}/${url}`;
}

/** Wayback availability API: is there any saved copy, and which one is nearest to the date? */
export function availabilityApiUrl(url: string, isoDate: string): string {
  return `https://archive.org/wayback/available?url=${encodeURIComponent(url)}&timestamp=${waybackStamp(isoDate)}`;
}

/** Wayback "Save Page Now" request for an anonymous capture. */
export function savePageNowUrl(url: string): string {
  return `https://web.archive.org/save/${url}`;
}

export type Availability = { archived: boolean; snapshotUrl?: string; timestamp?: string };

/** Reads the availability API's JSON: {"archived_snapshots":{"closest":{"available":true,"url":…,"timestamp":…}}}. */
export function parseAvailability(body: unknown): Availability {
  const closest = (body as { archived_snapshots?: { closest?: { available?: boolean; url?: string; timestamp?: string } } })?.archived_snapshots?.closest;
  if (!closest?.available || !closest.url) return { archived: false };
  return { archived: true, snapshotUrl: closest.url, timestamp: closest.timestamp };
}

/** Days between a Wayback timestamp ("20261209153000") and an ISO date. */
export function daysApart(waybackTimestamp: string, isoDate: string): number {
  const stamp = `${waybackTimestamp.slice(0, 4)}-${waybackTimestamp.slice(4, 6)}-${waybackTimestamp.slice(6, 8)}`;
  return Math.abs(Date.parse(stamp) - Date.parse(isoDate.slice(0, 10))) / 86_400_000;
}

/**
 * A source needs a new capture when the archive has no copy at all, or its nearest copy is more than
 * `maxDays` from the date we retrieved the source, so it may not show what we cited.
 */
export function needsCapture(availability: Availability, retrievedAt: string, maxDays = 365): boolean {
  if (!availability.archived || !availability.timestamp) return true;
  return daysApart(availability.timestamp, retrievedAt) > maxDays;
}
