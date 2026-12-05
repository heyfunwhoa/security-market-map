/**
 * Vendor release-feed watcher: turns official vendor RSS/Atom feeds into review candidates.
 *
 * Kept per item: title, date and link only. Not kept: the item's description or body
 * (the vendor's prose; rights unknown). Nothing here publishes a claim or a vendor event:
 * a person reviews each candidate and, for the notable ones, writes an event in
 * lib/data/market.ts with a registered source and a summary in their own words.
 */

export type MarketFeed = {
  /** Stable id, also the candidates file name. */
  id: string;
  /** Vendor id in the composed catalog (lib/catalog.ts). */
  vendorId: string;
  label: string;
  url: string;
  format: "rss" | "atom";
  /** Why this feed is watched and why at this cadence. */
  note: string;
};

export type FeedItem = {
  title: string;
  /** YYYY-MM-DD */
  date: string;
  url: string;
};

export type CandidateStatus = "new" | "promoted" | "dismissed";

export type FeedCandidate = FeedItem & {
  /** YYYY-MM-DD the watcher first saw it. */
  firstSeen: string;
  /** Set by the reviewer: "promoted" once an event is written, "dismissed" if not notable. */
  status: CandidateStatus;
};

export type FeedCandidatesFile = {
  feedId: string;
  vendorId: string;
  feedUrl: string;
  /** Last time the feed was read successfully. */
  checkedAt: string;
  /** Items dated before this are never added (set on the first run to the lookback cutoff). */
  since?: string;
  /** Newest first. */
  candidates: FeedCandidate[];
};

/** On the first run, only items this recent become candidates, so the backlog isn't dumped into review. */
export const FIRST_RUN_LOOKBACK_DAYS = 30;

function decode(text: string): string {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec: string) => String.fromCodePoint(Number.parseInt(dec, 10)))
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");
}

const clean = (value: string) => decode(value).replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();

function tag(block: string, name: string): string | null {
  const match = new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, "i").exec(block);
  return match ? match[1] : null;
}

function isoDate(value: string | null): string | null {
  if (!value) return null;
  const parsed = new Date(clean(value));
  return Number.isNaN(parsed.getTime()) ? null : parsed.toISOString().slice(0, 10);
}

/**
 * Parse an RSS 2.0 or Atom feed into title/date/link items, newest first.
 * Throws if the document has no items, so a layout change fails loudly instead of
 * reporting "nothing new".
 */
export type ParsedFeed = {
  items: FeedItem[];
  /** Items skipped because they lacked a title, an https link or a date. */
  skipped: string[];
};

/**
 * Like parseFeed, but keeps going past a malformed item and reports it in `skipped`.
 * Still throws when the document has no items, or when every item is malformed,
 * so a layout change fails loudly instead of reporting "nothing new".
 */
export function parseFeedDetailed(xml: string, format: MarketFeed["format"]): ParsedFeed {
  const blockTag = format === "rss" ? "item" : "entry";
  const blocks = [...xml.matchAll(new RegExp(`<${blockTag}(?:\\s[^>]*)?>([\\s\\S]*?)</${blockTag}>`, "gi"))].map(
    (m) => m[1],
  );
  if (blocks.length === 0) throw new Error(`No <${blockTag}> elements found; the feed format may have changed.`);

  const items: FeedItem[] = [];
  const skipped: string[] = [];
  for (const block of blocks) {
    const title = clean(tag(block, "title") ?? "");
    let url: string | null;
    let date: string | null;
    if (format === "rss") {
      url = clean(tag(block, "link") ?? tag(block, "guid") ?? "") || null;
      date = isoDate(tag(block, "pubDate"));
    } else {
      const link =
        /<link\b[^>]*rel=["']alternate["'][^>]*>/i.exec(block)?.[0] ?? /<link\b[^>]*href=[^>]*>/i.exec(block)?.[0];
      url = link ? decode(/href=["']([^"']+)["']/i.exec(link)?.[1] ?? "") || null : null;
      date = isoDate(tag(block, "updated") ?? tag(block, "published"));
    }
    if (!title || !url || !date) {
      skipped.push(`missing a title, link or date: ${title || "(untitled)"}`);
      continue;
    }
    if (!/^https:\/\//.test(url)) {
      skipped.push(`link is not https: ${url}`);
      continue;
    }
    items.push({ title, date, url });
  }
  if (items.length === 0) throw new Error(`Every feed item is malformed; first: ${skipped[0]}`);
  return { items: items.sort((a, b) => b.date.localeCompare(a.date)), skipped };
}

/** Parse an RSS 2.0 or Atom feed into title/date/link items, newest first, skipping malformed items. */
export function parseFeed(xml: string, format: MarketFeed["format"]): FeedItem[] {
  return parseFeedDetailed(xml, format).items;
}

function daysBefore(today: string, days: number): string {
  const d = new Date(`${today}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - days);
  return d.toISOString().slice(0, 10);
}

/**
 * Add fetched items the stored file hasn't seen (by URL). Reviewer statuses are kept.
 * Returns the merged file and the items added this run.
 */
export function mergeCandidates(
  feed: MarketFeed,
  stored: FeedCandidatesFile | null,
  fetched: FeedItem[],
  today: string,
): { file: FeedCandidatesFile; added: FeedCandidate[] } {
  const known = new Set((stored?.candidates ?? []).map((c) => c.url));
  // Never backfill: the first run keeps the last FIRST_RUN_LOOKBACK_DAYS, and later runs keep the same
  // starting point, so a feed that still lists older items doesn't re-add them as new.
  const oldestStored = stored?.candidates.reduce<string | null>((min, c) => (min === null || c.date < min ? c.date : min), null) ?? null;
  const since = stored?.since ?? (stored ? (oldestStored ?? today) : daysBefore(today, FIRST_RUN_LOOKBACK_DAYS));
  const added: FeedCandidate[] = [];
  for (const item of fetched) {
    if (item.date < since || known.has(item.url)) continue;
    known.add(item.url);
    added.push({ ...item, firstSeen: today, status: "new" });
  }
  const candidates = [...added, ...(stored?.candidates ?? [])].sort(
    (a, b) => b.date.localeCompare(a.date) || a.url.localeCompare(b.url),
  );
  return {
    file: { feedId: feed.id, vendorId: feed.vendorId, feedUrl: feed.url, checkedAt: today, since, candidates },
    added,
  };
}
