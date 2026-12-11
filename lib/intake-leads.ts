/**
 * Weekly deal and funding intake: turns data feeds into unreviewed leads.
 *
 * A lead is a pointer, not a claim: a title, link, date and a few structured fields from the
 * feed. Nothing here is checked against a primary source, and no article text is copied.
 * A reviewer opens each lead's sources and, when it holds up, writes a candidate in
 * data/deals/candidates or data/funding/candidates (see their READMEs).
 */

export type LeadKind = "deal" | "funding";
export type LeadSource = "fireround" | "benzinga" | "news";
export type LeadStatus = "new" | "checked" | "dismissed";

export type Lead = {
  /** Stable dedupe key: the feed's own id, or the normalized URL for news. */
  key: string;
  kind: LeadKind;
  source: LeadSource;
  title: string;
  url: string;
  /** YYYY-MM-DD the feed dates it, or null. */
  date: string | null;
  /** YYYY-MM-DD the intake first saw it. */
  firstSeen: string;
  /** Set by the reviewer: checked once a candidate is written, dismissed if not relevant. */
  status: LeadStatus;
  /** Machine hints for the reviewer, e.g. a funding row whose wording says it was a sale. */
  flags: string[];
  /** Fields as the feed gives them. Unverified. */
  feed: Record<string, string | number | string[] | null>;
};

export type LeadsFile = {
  /** Last run that read at least one source. */
  checkedAt: string;
  /** Newest first by firstSeen, then date. */
  leads: Lead[];
};

/** Drops tracking parameters, fragments and trailing slashes so the same article dedupes. */
export function normalizeUrl(raw: string): string {
  const url = new URL(raw);
  url.hash = "";
  for (const key of [...url.searchParams.keys()]) {
    if (/^(utm_|fbclid|gclid|mc_|ref$|src$|\.tsrc$|fr$)/i.test(key)) url.searchParams.delete(key);
  }
  url.hostname = url.hostname.replace(/^www\./, "");
  const path = url.pathname.replace(/\/+$/, "");
  return `${url.protocol}//${url.hostname}${path}${url.search}`;
}

/** Adds unseen leads, keeps reviewer statuses on existing ones, and never re-adds a dismissed lead. */
export function mergeLeads(stored: LeadsFile | null, incoming: Omit<Lead, "firstSeen" | "status">[], today: string) {
  const existing = stored?.leads ?? [];
  const seen = new Set(existing.map((lead) => lead.key));
  const added: Lead[] = [];
  for (const lead of incoming) {
    if (seen.has(lead.key)) continue;
    seen.add(lead.key);
    added.push({ ...lead, firstSeen: today, status: "new" });
  }
  const leads = [...added, ...existing].sort(
    (a, b) => b.firstSeen.localeCompare(a.firstSeen) || (b.date ?? "").localeCompare(a.date ?? ""),
  );
  return { file: { checkedAt: today, leads } satisfies LeadsFile, added };
}

const SALE_WORDING = /\b(to be acquired|agreement to be acquired|has been acquired|acquired by|acquisition of)\b/i;

/** Funding feeds sometimes list a sale as a "growth investment"; flag it so the reviewer routes it to deals. */
export function fundingFlags(evidence: string | null | undefined, verified: boolean | null | undefined): string[] {
  const flags: string[] = [];
  if (evidence && SALE_WORDING.test(evidence)) flags.push("Feed wording says this is a sale, not a round: check and route to deals.");
  if (verified === false) flags.push("Feed marks this row unverified: check leads, amount and date against the company's release.");
  return flags;
}

const SECURITY_WORDS = /\b(security|cyber|cybersecurity|threat|identity|zero trust|siem|soc|firewall|endpoint|vulnerab|phishing|fraud|privacy)\b/i;

/**
 * Keeps an M&A record when either side is a vendor on the map, or its names or notes use
 * security vocabulary. Benzinga has no sector filter, so this is a deliberately loose net.
 */
export function isSecurityDeal(
  record: { acquirer_name?: string; target_name?: string; notes?: string },
  vendorNames: string[],
): boolean {
  const text = [record.acquirer_name, record.target_name, record.notes].filter(Boolean).join(" | ");
  if (SECURITY_WORDS.test(text)) return true;
  const lower = text.toLowerCase();
  return vendorNames.some((name) => name.length > 3 && new RegExp(`\\b${escapeRegExp(name.toLowerCase())}\\b`).test(lower));
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** YYYY-MM-DD for `days` before `today` (UTC). */
export function daysBefore(today: string, days: number): string {
  return new Date(Date.parse(`${today}T00:00:00Z`) - days * 86_400_000).toISOString().slice(0, 10);
}
