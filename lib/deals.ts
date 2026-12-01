import { catalog, sourceById, vendorById } from "./catalog";
import type { CatalogEvent } from "./schema";

/**
 * Mergers and acquisitions across the map, built only from existing `acquisition` events.
 *
 * Each deal points at the event that announced it and, once it has closed, the separate event
 * that records the close. Nothing here is a new source or claim: dates, wording and links all
 * come from the events. Reports of talks or rumours are not deals and are never listed.
 */
export type DealStatus = "pending" | "closed" | "close_not_stated";

type DealSeed = {
  id: string;
  acquirer: string;
  acquirerVendorId?: string;
  target: string;
  targetVendorId?: string;
  /** The event that announced the agreement or intent. Omitted only when the map holds just the close. */
  announcedEventId?: string;
  /** The event that records the close. Present only once a close has been announced. */
  closedEventId?: string;
  /** The announcement says it was acquired, but no close date or completion statement is on record. */
  closeNotStated?: boolean;
};

const DEAL_SEEDS: DealSeed[] = [
  { id: "crowdstrike-zscaler", acquirer: "CrowdStrike", acquirerVendorId: "crowdstrike", target: "Zscaler", targetVendorId: "zscaler", announcedEventId: "evt-zscaler-crowdstrike-agree" },
  { id: "panw-applied-compute", acquirer: "Palo Alto Networks", acquirerVendorId: "palo-alto-networks", target: "Applied Compute", announcedEventId: "evt-panw-applied-compute-agree" },
  { id: "ibm-authmind", acquirer: "IBM", acquirerVendorId: "ibm", target: "AuthMind", targetVendorId: "authmind", announcedEventId: "evt-hashicorp-authmind", closeNotStated: true },
  { id: "crowdstrike-fiddler", acquirer: "CrowdStrike", acquirerVendorId: "crowdstrike", target: "Fiddler", announcedEventId: "evt-crowdstrike-fiddler-intent" },
  { id: "workday-c1", acquirer: "Workday", target: "C1", targetVendorId: "c1", announcedEventId: "evt-c1-workday-agree" },
  { id: "cyera-oasis", acquirer: "Cyera", acquirerVendorId: "cyera", target: "Oasis", targetVendorId: "oasis", announcedEventId: "evt-cyera-oasis", closedEventId: "evt-oasis-cyera" },
  { id: "cisco-astrix", acquirer: "Cisco", acquirerVendorId: "cisco", target: "Astrix", targetVendorId: "astrix", announcedEventId: "evt-astrix-cisco-intent", closedEventId: "evt-astrix-cisco-close" },
  { id: "sailpoint-entro", acquirer: "SailPoint", acquirerVendorId: "sailpoint", target: "Entro", targetVendorId: "entro", announcedEventId: "evt-entro-intent", closedEventId: "evt-entro-close" },
  { id: "panw-koi", acquirer: "Palo Alto Networks", acquirerVendorId: "palo-alto-networks", target: "Koi", announcedEventId: "evt-ae-koi-intent", closedEventId: "evt-ae-koi-close" },
  { id: "panw-cyberark", acquirer: "Palo Alto Networks", acquirerVendorId: "palo-alto-networks", target: "CyberArk", announcedEventId: "evt-panw-agree", closedEventId: "evt-panw-close" },
  { id: "twilio-stytch", acquirer: "Twilio", target: "Stytch", targetVendorId: "stytch", closedEventId: "event-ciam-stytch-acquisition" },
  { id: "ibm-hashicorp", acquirer: "IBM", acquirerVendorId: "ibm", target: "HashiCorp", targetVendorId: "hashicorp", closedEventId: "evt-ibm-hashicorp" },
];

export type DealParty = { name: string; href?: string };
export type DealStep = { label: string; date: string | null; summary: string; sourceUrl?: string; sourceTitle?: string };

export type Deal = {
  id: string;
  status: DealStatus;
  acquirer: DealParty;
  target: DealParty;
  announced?: DealStep;
  closed?: DealStep;
  /** Latest dated step, used for ordering. */
  sortDate: string;
};

export const DEAL_STATUS_LABELS: Record<DealStatus, string> = {
  pending: "Announced, not closed",
  close_not_stated: "Close not stated",
  closed: "Closed",
};

const eventIndex = new Map(catalog.events.map((event) => [event.id, event]));

function party(name: string, vendorId?: string): DealParty {
  const vendor = vendorId ? vendorById(vendorId) : undefined;
  return vendor ? { name, href: `/vendors/${vendor.slug}` } : { name };
}

function step(label: string, event: CatalogEvent): DealStep {
  const source = sourceById(event.sourceId);
  return { label, date: event.date, summary: event.summary, sourceUrl: source?.url, sourceTitle: source?.title };
}

function lookup(id: string): CatalogEvent {
  const event = eventIndex.get(id);
  if (!event) throw new Error(`Deal references missing event ${id}`);
  return event;
}

export function buildDeals(seeds: DealSeed[] = DEAL_SEEDS): Deal[] {
  return seeds
    .map((seed) => {
      const announced = seed.announcedEventId ? step("Announced", lookup(seed.announcedEventId)) : undefined;
      const closed = seed.closedEventId ? step("Closed", lookup(seed.closedEventId)) : undefined;
      const status: DealStatus = closed ? "closed" : seed.closeNotStated ? "close_not_stated" : "pending";
      return {
        id: seed.id,
        status,
        acquirer: party(seed.acquirer, seed.acquirerVendorId),
        target: party(seed.target, seed.targetVendorId),
        announced,
        closed,
        sortDate: closed?.date ?? announced?.date ?? "",
      };
    })
    .sort((a, b) => b.sortDate.localeCompare(a.sortDate));
}

export const deals = buildDeals();
export const openDeals = deals.filter((deal) => deal.status !== "closed");
export const closedDeals = deals.filter((deal) => deal.status === "closed");
export { DEAL_SEEDS };
