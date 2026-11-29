import type { CatalogEvent, Claim, Source } from "./schema";

export type TimelineEntry = {
  date: string;
  kind: "event" | "published" | "checked";
  /** Short heading, such as "Acquisition" or "Source published". */
  label: string;
  text: string;
  href?: string;
};

const EVENT_LABELS: Record<string, string> = {
  acquisition: "Acquisition",
  rename: "Rename",
  launch: "Launch",
};

/**
 * One dated list of what changed for a company: corporate events, sources published, and
 * the days its claims were checked again. Superseded claims are left out. Newest first.
 */
export function vendorTimeline(events: CatalogEvent[], claims: Claim[], sources: Source[]): TimelineEntry[] {
  const current = claims.filter((claim) => claim.verificationStatus !== "superseded");
  const entries: TimelineEntry[] = [];

  for (const event of events) {
    if (!event.date) continue;
    entries.push({
      date: event.date,
      kind: "event",
      label: EVENT_LABELS[event.kind] ?? "Company event",
      text: event.title,
      href: sources.find((source) => source.id === event.sourceId)?.url,
    });
  }

  // A claim that cites the same source on the same day as a company event says the same
  // thing; keep the event line only.
  const eventKeys = new Set(entries.map((entry) => `${entry.date} ${entry.href}`));
  for (const claim of current) {
    if (!claim.publishedAt || eventKeys.has(`${claim.publishedAt} ${claim.sourceUrl}`)) continue;
    entries.push({ date: claim.publishedAt, kind: "published", label: "Source published", text: claim.statement, href: claim.sourceUrl });
  }

  const checks = new Map<string, number>();
  for (const claim of current) checks.set(claim.lastCheckedAt, (checks.get(claim.lastCheckedAt) ?? 0) + 1);
  for (const [date, count] of checks) {
    entries.push({ date, kind: "checked", label: "Checked", text: `${count} ${count === 1 ? "claim" : "claims"} checked against ${count === 1 ? "its source" : "their sources"}.` });
  }

  const rank = { event: 0, published: 1, checked: 2 } as const;
  return entries.sort((a, b) => b.date.localeCompare(a.date) || rank[a.kind] - rank[b.kind]);
}
