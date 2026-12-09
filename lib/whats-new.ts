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

/** Vendors an item is about, for the one-item-per-vendor rule. Category claims and incidents have none. */
export function itemVendorIds(item: WhatsNewItem, productVendor: (productId: string) => string | undefined): string[] {
  if (item.claim?.subjectType === "vendor") return [item.claim.subjectId];
  if (item.claim?.subjectType === "product") {
    const vendorId = productVendor(item.claim.subjectId);
    return vendorId ? [vendorId] : [];
  }
  if (item.deal) return [item.deal.acquirer.vendorId, item.deal.target.vendorId].filter((id): id is string => Boolean(id));
  return [];
}

export function whatsNew(
  input: { incidents: readonly FeedIncident[]; deals: readonly Deal[]; claims: readonly Claim[] },
  {
    perKind = 3,
    limit = 9,
    productVendor = () => undefined,
  }: { perKind?: number; limit?: number; productVendor?: (productId: string) => string | undefined } = {},
): WhatsNewItem[] {
  const byDate = <T,>(items: T[], date: (item: T) => string, id: (item: T) => string) =>
    items.filter((item) => date(item)).sort((a, b) => date(b).localeCompare(date(a)) || id(a).localeCompare(id(b)));

  const candidates: WhatsNewItem[] = [
    ...byDate([...input.incidents], (item) => item.incident.disclosedOn, (item) => item.slug).map<WhatsNewItem>((incident) => ({
      key: `incident-${incident.slug}`, kind: "incident", date: incident.incident.disclosedOn, incident,
    })),
    ...byDate([...input.deals], (deal) => deal.sortDate, (deal) => deal.id).map<WhatsNewItem>((deal) => ({
      key: `deal-${deal.id}`, kind: "deal", date: deal.sortDate, deal,
    })),
    ...byDate(
      input.claims.filter((claim) => claim.verificationStatus !== "superseded"),
      (claim) => claim.lastCheckedAt,
      (claim) => claim.id,
    ).map<WhatsNewItem>((claim) => ({ key: `claim-${claim.id}`, kind: "claim", date: claim.lastCheckedAt, claim })),
  ];

  const kindOrder: Record<WhatsNewKind, number> = { incident: 0, deal: 1, claim: 2 };
  candidates.sort((a, b) => b.date.slice(0, 10).localeCompare(a.date.slice(0, 10)) || kindOrder[a.kind] - kindOrder[b.kind] || a.key.localeCompare(b.key));

  // Walk newest first: keep at most perKind of each kind and one item per vendor.
  const perKindCount: Record<WhatsNewKind, number> = { incident: 0, deal: 0, claim: 0 };
  const seenVendors = new Set<string>();
  const result: WhatsNewItem[] = [];
  for (const item of candidates) {
    if (result.length >= limit) break;
    if (perKindCount[item.kind] >= perKind) continue;
    const vendors = itemVendorIds(item, productVendor);
    if (vendors.some((id) => seenVendors.has(id))) continue;
    vendors.forEach((id) => seenVendors.add(id));
    perKindCount[item.kind] += 1;
    result.push(item);
  }
  return result;
}
