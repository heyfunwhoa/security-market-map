import type { Claim } from "./schema";
import type { Deal } from "./deals";
import type { FeedIncident } from "./incident-feed";

/**
 * One dated feed for the home page: reviewed incidents, deals and recently checked claims, newest first.
 * Each kind is capped before merging so a day with many checked claims can't push incidents and deals off.
 */
export type WhatsNewKind = "incident" | "deal" | "claim";

export type WhatsNewItem = {
  key: string;
  kind: WhatsNewKind;
  /** ISO date (YYYY-MM-DD or longer) used for ordering and display. */
  date: string;
  incident?: FeedIncident;
  deal?: Deal;
  claim?: Claim;
};

export const WHATS_NEW_KIND_LABEL: Record<WhatsNewKind, string> = {
  incident: "Incident",
  deal: "Deal",
  claim: "Claim checked",
};

export function whatsNew(
  input: { incidents: readonly FeedIncident[]; deals: readonly Deal[]; claims: readonly Claim[] },
  { perKind = 3, limit = 9 }: { perKind?: number; limit?: number } = {},
): WhatsNewItem[] {
  const newest = <T,>(items: T[], date: (item: T) => string, id: (item: T) => string) =>
    items.filter((item) => date(item)).sort((a, b) => date(b).localeCompare(date(a)) || id(a).localeCompare(id(b))).slice(0, perKind);

  const incidents = newest([...input.incidents], (item) => item.incident.disclosedOn, (item) => item.slug).map<WhatsNewItem>((incident) => ({
    key: `incident-${incident.slug}`, kind: "incident", date: incident.incident.disclosedOn, incident,
  }));
  const deals = newest([...input.deals], (deal) => deal.sortDate, (deal) => deal.id).map<WhatsNewItem>((deal) => ({
    key: `deal-${deal.id}`, kind: "deal", date: deal.sortDate, deal,
  }));
  const claims = newest(
    input.claims.filter((claim) => claim.verificationStatus !== "superseded"),
    (claim) => claim.lastCheckedAt,
    (claim) => claim.id,
  ).map<WhatsNewItem>((claim) => ({ key: `claim-${claim.id}`, kind: "claim", date: claim.lastCheckedAt, claim }));

  const kindOrder: Record<WhatsNewKind, number> = { incident: 0, deal: 1, claim: 2 };
  return [...incidents, ...deals, ...claims]
    .sort((a, b) => b.date.slice(0, 10).localeCompare(a.date.slice(0, 10)) || kindOrder[a.kind] - kindOrder[b.kind] || a.key.localeCompare(b.key))
    .slice(0, limit);
}
