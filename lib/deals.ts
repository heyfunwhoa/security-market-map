import { catalog, sourceById, vendorById } from "./catalog";
import type { CatalogEvent } from "./schema";
import type { DealType, IntegrationStatus } from "./deal-candidates";
import type { SearchHit } from "./search";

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
  /** For a target without its own vendor record: the product record it now lives in, used to place it on the map. */
  targetProductId?: string;
  /** The event that announced the agreement or intent. Omitted only when the map holds just the close. */
  announcedEventId?: string;
  /** The event that records the close. Present only once a close has been announced. */
  closedEventId?: string;
  /** The announcement says it was acquired, but no close date or completion statement is on record. */
  closeNotStated?: boolean;
  /** Short expected-close timing, only as stated in the cited announcement. */
  expectedClose?: string;
  /** Deal value exactly as a cited source states it. Omitted when no cited source states one. */
  value?: { amount: string; detail: string; sourceId: string };
  /** Whole company, carve-out, acqui-hire, take-private or merger. Omitted until a reviewer sets it from the sources. */
  dealType?: DealType;
  /** After a close: whether the acquired product still stands alone, was renamed, folded in or retired. */
  integration?: IntegrationStatus;
};

const DEAL_SEEDS: DealSeed[] = [
  {
    id: "f5-zenity", acquirer: "F5", acquirerVendorId: "f5", target: "Zenity", targetVendorId: "zenity",
    announcedEventId: "evt-peer-f5-zenity-agreement", expectedClose: "F5 fiscal Q2 2027",
    value: { amount: "Approximately $700 million", detail: "Purchase consideration subject to customary adjustments, plus employee retention equity", sourceId: "src-peer-zenity-agreement" },
  },
  {
    id: "proofpoint-varonis", acquirer: "Proofpoint", acquirerVendorId: "proofpoint", target: "Varonis", targetVendorId: "varonis",
    announcedEventId: "evt-deal-proofpoint-varonis-agree", expectedClose: "First half of 2027", dealType: "take_private",
    value: { amount: "About $6.3B", detail: "All cash; $49.75 per Varonis share", sourceId: "src-deal-proofpoint-varonis-8k" },
  },
  {
    id: "securonix-opentext-smbc", acquirer: "Securonix", acquirerVendorId: "securonix", target: "OpenText SMB and consumer security business",
    announcedEventId: "evt-deal-securonix-opentext-smbc-agree", expectedClose: "OpenText fiscal 2027", dealType: "carve_out",
    value: { amount: "US$800M", detail: "Before adjustments; US$400M cash plus a roughly US$400M promissory note", sourceId: "src-deal-opentext-smbc-8k" },
  },
  { id: "crowdstrike-zscaler", acquirer: "CrowdStrike", acquirerVendorId: "crowdstrike", target: "Zscaler", targetVendorId: "zscaler", announcedEventId: "evt-zscaler-crowdstrike-agree", expectedClose: "2H of CrowdStrike FY2028", value: { amount: "About $43.9B", detail: "All-stock enterprise value; 1.135 CrowdStrike shares per Zscaler share", sourceId: "src-crowdstrike-zscaler-agree" } },
  { id: "panw-applied-compute", acquirer: "Palo Alto Networks", acquirerVendorId: "palo-alto-networks", target: "Applied Compute", announcedEventId: "evt-panw-applied-compute-agree", expectedClose: "Palo Alto Networks fiscal Q3 2027", value: { amount: "$4.5B", detail: "All stock, subject to adjustments", sourceId: "src-panw-applied-compute" } },
  { id: "ibm-authmind", acquirer: "IBM", acquirerVendorId: "ibm", target: "AuthMind", targetVendorId: "authmind", announcedEventId: "evt-hashicorp-authmind", closeNotStated: true },
  { id: "coreweave-wandb", acquirer: "CoreWeave", target: "Weights & Biases", targetVendorId: "weights-biases", closedEventId: "evt-coreweave-wandb-close" },
  { id: "crowdstrike-fiddler", acquirer: "CrowdStrike", acquirerVendorId: "crowdstrike", target: "Fiddler", targetVendorId: "fiddler", announcedEventId: "evt-crowdstrike-fiddler-intent" },
  { id: "workday-c1", acquirer: "Workday", target: "C1", targetVendorId: "c1", announcedEventId: "evt-c1-workday-agree", expectedClose: "By 31 Jan 2027" },
  { id: "cyera-oasis", acquirer: "Cyera", acquirerVendorId: "cyera", target: "Oasis", targetVendorId: "oasis", announcedEventId: "evt-cyera-oasis", closedEventId: "evt-oasis-cyera", value: { amount: "$1B", detail: "Value stated by Cyera at close", sourceId: "src-cyera-oasis-close" } },
  { id: "cisco-astrix", acquirer: "Cisco", acquirerVendorId: "cisco", target: "Astrix", targetVendorId: "astrix", announcedEventId: "evt-astrix-cisco-intent", closedEventId: "evt-astrix-cisco-close" },
  { id: "crowdstrike-sgnl", acquirer: "CrowdStrike", acquirerVendorId: "crowdstrike", target: "SGNL", targetVendorId: "sgnl", announcedEventId: "evt-crowdstrike-sgnl-agree", closedEventId: "evt-crowdstrike-sgnl-close", value: { amount: "$627.9M", detail: "Cash consideration net of cash acquired, per CrowdStrike's 10-Q; replacement equity awards separate", sourceId: "src-rem-sgnl-sec" } },
  { id: "crowdstrike-pangea", acquirer: "CrowdStrike", acquirerVendorId: "crowdstrike", target: "Pangea", targetVendorId: "pangea", announcedEventId: "evt-crowdstrike-pangea-agree", closedEventId: "evt-crowdstrike-pangea-close", value: { amount: "$212.1M", detail: "Cash consideration net of cash acquired, per CrowdStrike's 10-Q; replacement awards separate", sourceId: "src-rem-pangea-sec" } },
  { id: "f5-calypsoai", acquirer: "F5", acquirerVendorId: "f5", target: "CalypsoAI", targetVendorId: "calypsoai", announcedEventId: "evt-f5-calypsoai-agree", closedEventId: "evt-f5-calypsoai-close", value: { amount: "$180M", detail: "Purchase consideration financed primarily with cash, per F5's announcement", sourceId: "src-rem-f5-calypso-agree" } },
  { id: "a10-trojai", acquirer: "A10 Networks", target: "TrojAI", targetVendorId: "trojai", closedEventId: "evt-a10-trojai-close", value: { amount: "$34.1M cash + $5.0M stock", detail: "Per A10's 10-Q for the quarter ended 30 Sep 2026", sourceId: "src-rem-a10-10q" } },
  { id: "fortinet-virtue-ai", acquirer: "Fortinet", acquirerVendorId: "fortinet", target: "Virtue AI", targetVendorId: "virtue-ai", closedEventId: "evt-fortinet-virtue-close" },
  { id: "harvey-guardrails-ai", acquirer: "Harvey", target: "Guardrails AI", targetVendorId: "guardrails-ai", closedEventId: "evt-harvey-guardrails-close" },
  { id: "dragos-runzero", acquirer: "Dragos", acquirerVendorId: "dragos", target: "runZero", targetVendorId: "runzero", closedEventId: "evt-dragos-runzero-close" },
  { id: "infotech-zluri", acquirer: "Infotech", target: "Zluri", targetVendorId: "zluri", closedEventId: "evt-infotech-zluri-close" },
  { id: "zscaler-red-canary", acquirer: "Zscaler", acquirerVendorId: "zscaler", target: "Red Canary", targetVendorId: "red-canary", closedEventId: "evt-zscaler-red-canary-close" },
  { id: "sophos-secureworks", acquirer: "Sophos", acquirerVendorId: "sophos", target: "Secureworks", targetVendorId: "secureworks", closedEventId: "evt-sophos-secureworks-close", value: { amount: "About $859M", detail: "All cash, $8.50 per share, per the completion release filed with the SEC", sourceId: "src-secureworks-sophos-8k" } },
  { id: "vectra-netography", acquirer: "Vectra AI", acquirerVendorId: "vectra", target: "Netography", targetProductId: "vectra", closedEventId: "evt-vectra-netography" },
  { id: "delinea-strongdm", acquirer: "Delinea", acquirerVendorId: "delinea", target: "StrongDM", targetVendorId: "strongdm", announcedEventId: "evt-delinea-strongdm-agree", closedEventId: "evt-delinea-acquires-strongdm", expectedClose: "Q1 2026" },
  { id: "okta-permiso", acquirer: "Okta", acquirerVendorId: "okta", target: "Permiso", targetVendorId: "permiso", announcedEventId: "evt-okta-permiso-intent", closedEventId: "evt-okta-permiso-close" },
  { id: "sailpoint-entro", acquirer: "SailPoint", acquirerVendorId: "sailpoint", target: "Entro", targetVendorId: "entro", announcedEventId: "evt-entro-intent", closedEventId: "evt-entro-close" },
  // Torq announced Jit as already acquired, so the one event is the close. Price undisclosed.
  { id: "torq-jit", acquirer: "Torq", acquirerVendorId: "torq", target: "Jit", targetVendorId: "jit", closedEventId: "evt-vf-torq-jit" },
  { id: "silverfort-fabrix", acquirer: "Silverfort", acquirerVendorId: "silverfort", target: "Fabrix Security", announcedEventId: "evt-vf-silverfort-fabrix", closeNotStated: true },
  { id: "google-wiz", acquirer: "Google", acquirerVendorId: "google", target: "Wiz", targetVendorId: "wiz", announcedEventId: "evt-google-wiz-agree", closedEventId: "evt-google-wiz-close", value: { amount: "$32B, all cash", detail: "Subject to closing adjustments, per Google's announcement", sourceId: "src-google-wiz-agree" } },
  { id: "sentinelone-observo", acquirer: "SentinelOne", acquirerVendorId: "sentinelone", target: "Observo AI", targetVendorId: "observo-ai", announcedEventId: "evt-sentinelone-observo-agree", closedEventId: "evt-sentinelone-observo-close", value: { amount: "$130.2M cash + Class A stock", detail: "Per SentinelOne's 10-Q", sourceId: "src-sentinelone-10q-observo" } },
  { id: "akamai-layerx", acquirer: "Akamai", acquirerVendorId: "akamai", target: "LayerX", targetVendorId: "layerx", announcedEventId: "evt-akamai-layerx-agree", closedEventId: "evt-akamai-layerx-close", value: { amount: "About $205M", detail: "Agreement value stated in Akamai's completion release", sourceId: "src-akamai-layerx-close" } },
  { id: "panw-koi", acquirer: "Palo Alto Networks", acquirerVendorId: "palo-alto-networks", target: "Koi", announcedEventId: "evt-ae-koi-intent", closedEventId: "evt-ae-koi-close" },
  { id: "chkp-lakera", acquirer: "Check Point", target: "Lakera", targetVendorId: "lakera", announcedEventId: "evt-ae-chkp-lakera-agree", closedEventId: "evt-ae-chkp-lakera-close", value: { amount: "About $190M", detail: "Net cash consideration, per Check Point's Q4 2025 results", sourceId: "src-ae-chkp-q4-2025" } },
  { id: "chkp-cyata", acquirer: "Check Point", target: "Cyata", targetVendorId: "cyata", announcedEventId: "evt-ae-chkp-cyata", closeNotStated: true },
  { id: "crowdstrike-dreadnode", acquirer: "CrowdStrike", acquirerVendorId: "crowdstrike", target: "Dreadnode", announcedEventId: "evt-ae-crwd-dreadnode", closeNotStated: true },
  { id: "s1-prompt-security", acquirer: "SentinelOne", acquirerVendorId: "sentinelone", target: "Prompt Security", targetProductId: "sentinelone-prompt-security", announcedEventId: "evt-s1-prompt-agree", closeNotStated: true },
  { id: "panw-protect-ai", acquirer: "Palo Alto Networks", acquirerVendorId: "palo-alto-networks", target: "Protect AI", targetProductId: "protect-ai-guardian", announcedEventId: "evt-panw-protect-ai-agree", closedEventId: "evt-panw-protect-ai-close" },
  { id: "menlo-votiro", acquirer: "Menlo Security", acquirerVendorId: "menlo-security", target: "Votiro", targetProductId: "votiro-cdr", announcedEventId: "evt-menlo-votiro", closeNotStated: true },
  { id: "panw-cyberark", acquirer: "Palo Alto Networks", acquirerVendorId: "palo-alto-networks", target: "CyberArk", announcedEventId: "evt-panw-agree", closedEventId: "evt-panw-close", value: { amount: "Per-share terms only", detail: "$45.00 cash plus 2.2005 Palo Alto Networks shares per CyberArk share; no total stated", sourceId: "src-panw-agree" } },
  { id: "twilio-stytch", acquirer: "Twilio", target: "Stytch", targetVendorId: "stytch", closedEventId: "event-ciam-stytch-acquisition" },
  // Endor Labs announced Autonomous Plane as already acquired, so the one event is the close. Price undisclosed.
  { id: "endor-autonomous-plane", acquirer: "Endor Labs", acquirerVendorId: "endor-labs", target: "Autonomous Plane", targetProductId: "endor-labs-platform", closedEventId: "evt-avp-endor-autonomous-plane" },
  { id: "aikido-root", acquirer: "Aikido Security", acquirerVendorId: "aikido", target: "Root", announcedEventId: "evt-avp-aikido-root", closeNotStated: true },
  // Snyk and Socket announced these as already acquired, so the one event is the close. Prices undisclosed.
  { id: "snyk-invariant-labs", acquirer: "Snyk", acquirerVendorId: "snyk", target: "Invariant Labs", targetProductId: "snyk-invariant-mcp-scan", closedEventId: "evt-scp-snyk-invariant" },
  { id: "socket-secure-annex", acquirer: "Socket", acquirerVendorId: "socket", target: "Secure Annex", targetProductId: "socket-platform", closedEventId: "evt-scp-socket-secure-annex" },
  { id: "ibm-hashicorp", acquirer: "IBM", acquirerVendorId: "ibm", target: "HashiCorp", targetVendorId: "hashicorp", closedEventId: "evt-ibm-hashicorp", value: { amount: "$6.4B", detail: "Enterprise value; $35 per share in cash", sourceId: "src-ibm-hashicorp" } },
  { id: "accenture-dragos", acquirer: "Accenture", target: "Dragos (majority stake)", targetVendorId: "dragos", announcedEventId: "evt-accenture-dragos-agree", closedEventId: "evt-accenture-dragos-close", value: { amount: "About $4.175B combined", detail: "Combined enterprise value for the Dragos majority stake plus all of runZero and NetRise, subject to adjustments", sourceId: "src-accenture-dragos-agree" } },
  { id: "mitsubishi-nozomi", acquirer: "Mitsubishi Electric", target: "Nozomi Networks", targetVendorId: "nozomi", announcedEventId: "evt-mitsubishi-nozomi-agree", closedEventId: "evt-mitsubishi-nozomi-close" },
  { id: "servicenow-armis", acquirer: "ServiceNow", acquirerVendorId: "servicenow", target: "Armis", targetVendorId: "armis", announcedEventId: "evt-servicenow-armis-agree", closedEventId: "evt-servicenow-armis-close", value: { amount: "About $7.75B", detail: "All cash, funded with cash on hand and debt, per the completion release", sourceId: "src-servicenow-armis-close" } },
  { id: "commvault-satori", acquirer: "Commvault", acquirerVendorId: "commvault", target: "Satori Cyber", targetVendorId: "satori", announcedEventId: "evt-commvault-satori-intent", closedEventId: "evt-commvault-satori-close", value: { amount: "About $28.3M", detail: "Preliminary cash purchase price for 100% of shares, per Commvault's 10-Q for the quarter ended 31 Dec 2025", sourceId: "src-commvault-10q-q3fy26" } },
  { id: "harness-traceable", acquirer: "Harness", target: "Traceable", targetVendorId: "traceable", announcedEventId: "evt-harness-traceable-announce", closedEventId: "evt-harness-traceable-close" },
];

export type DealParty = { name: string; href?: string; vendorId?: string };
export type DealCategory = { id: string; name: string; href: string };
export type DealValue = { amount: string; detail: string; sourceUrl: string; sourceTitle: string };
export type DealStep = { label: string; date: string | null; summary: string; sourceUrl?: string; sourceTitle?: string };

export type Deal = {
  id: string;
  status: DealStatus;
  acquirer: DealParty;
  target: DealParty;
  announced?: DealStep;
  closed?: DealStep;
  /** Value as a cited source states it, with that source's link. */
  value?: DealValue;
  /** Whole days from announcement to close, for closed deals with both dates on record. */
  daysToClose: number | null;
  /** Short expected-close timing from the announcement; open deals only. */
  expectedClose?: string;
  /** Where the target sits on the map: its primary categories, when it has a vendor record. */
  targetCategories: DealCategory[];
  /** Latest dated step, used for ordering. */
  sortDate: string;
  dealType?: DealType;
  /** Closed deals only. */
  integration?: IntegrationStatus;
};

/** One sentence per status, for the on-page legend. */
export const DEAL_STATUS_MEANINGS: Record<DealStatus, string> = {
  pending: "A deal was announced and no close has been announced. Treat the target as an independent vendor.",
  close_not_stated: "The buyer says it acquired the company but gives no close date or completion statement.",
  closed: "A separate announcement says the deal is complete.",
};

export const DEAL_STATUS_LABELS: Record<DealStatus, string> = {
  pending: "Announced, not closed",
  close_not_stated: "Close not stated",
  closed: "Closed",
};

const eventIndex = new Map(catalog.events.map((event) => [event.id, event]));

function party(name: string, vendorId?: string): DealParty {
  const vendor = vendorId ? vendorById(vendorId) : undefined;
  return vendor ? { name, href: `/vendors/${vendor.slug}`, vendorId: vendor.id } : { name };
}

/** The target's own primary categories, falling back to its products' when the vendor record lists none on the map. */
function categoriesFor(vendorId?: string, productId?: string): DealCategory[] {
  const vendor = vendorId ? vendorById(vendorId) : undefined;
  const product = productId ? catalog.products.find((item) => item.id === productId) : undefined;
  if (productId && !product) throw new Error(`Deal target product ${productId} is not in the catalog`);
  if (!vendor && !product) return [];
  const productCategoryIds = vendor
    ? catalog.products.filter((item) => item.vendorId === vendor.id).flatMap((item) => item.primaryCategoryIds)
    : (product?.primaryCategoryIds ?? []);
  const ids = [...new Set([...(vendor?.primaryCategoryIds ?? []), ...productCategoryIds])];
  return ids.flatMap((id) => {
    const category = catalog.categories.find((item) => item.id === id);
    return category ? [{ id: category.id, name: category.name, href: `/categories/${category.slug}` }] : [];
  }).slice(0, 3);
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

function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);
}

function dealValue(seed: DealSeed): DealValue | undefined {
  if (!seed.value) return undefined;
  const source = sourceById(seed.value.sourceId);
  if (!source) throw new Error(`Deal ${seed.id} cites missing source ${seed.value.sourceId}`);
  return { amount: seed.value.amount, detail: seed.value.detail, sourceUrl: source.url, sourceTitle: source.title };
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
        expectedClose: closed ? undefined : seed.expectedClose,
        value: dealValue(seed),
        daysToClose: announced?.date && closed?.date ? daysBetween(announced.date, closed.date) : null,
        targetCategories: categoriesFor(seed.targetVendorId, seed.targetProductId),
        sortDate: closed?.date ?? announced?.date ?? "",
        dealType: seed.dealType,
        integration: closed ? seed.integration : undefined,
      };
    })
    .sort((a, b) => b.sortDate.localeCompare(a.sortDate));
}

/** Visual tone for each status. The label is always shown too, so colour is never the only signal. */
export const DEAL_STATUS_TONES: Record<DealStatus, string> = {
  pending: "border-amber-800/25 bg-amber-50 text-amber-950 dark:border-amber-400/30 dark:bg-amber-950 dark:text-amber-100",
  close_not_stated: "border-dashed border-stone-500 bg-transparent text-stone-700 dark:border-stone-400 dark:text-stone-200",
  closed: "border-stone-300 bg-transparent text-stone-700 dark:border-stone-600 dark:text-stone-200",
};

/** Whole days from the announcement to `asOf` for a deal that has not closed; null when either date is missing. */
export function daysOpen(deal: Pick<Deal, "status" | "announced">, asOf: string): number | null {
  if (deal.status === "closed" || !deal.announced?.date) return null;
  const days = Math.floor((Date.parse(asOf) - Date.parse(deal.announced.date)) / 86_400_000);
  return Number.isFinite(days) && days >= 0 ? days : null;
}

/** Deals where the vendor is the buyer or the target, newest first. */
export function dealsForVendor(vendorId: string): Deal[] {
  return deals.filter((deal) => deal.acquirer.vendorId === vendorId || deal.target.vendorId === vendorId);
}

export const deals = buildDeals();
export const openDeals = deals.filter((deal) => deal.status !== "closed");
export const closedDeals = deals.filter((deal) => deal.status === "closed");
export { DEAL_SEEDS };

/** Site-search entries, one per deal, pointing at its card on /deals. */
export function dealSearchHits(domainsForCategories?: (ids: string[]) => string[]): SearchHit[] {
  return deals.map((deal) => ({
    href: `/deals#deal-${deal.id}`,
    kind: "Deal",
    title: `${deal.acquirer.name} → ${deal.target.name} (${DEAL_STATUS_LABELS[deal.status].toLowerCase()})`,
    text: `${deal.acquirer.name} ${deal.target.name} acquisition acquires acquired merger M&A ${deal.targetCategories.map((category) => category.name).join(" ")}`,
    domainIds: domainsForCategories?.(deal.targetCategories.map((category) => category.id)),
  }));
}

export type TimelineRow = {
  deal: Deal;
  /** Left edge of the bar, as a percentage of the axis. Null when only the close is on record. */
  startPct: number | null;
  /** Right edge: the close for closed deals, the data date for deals still open. */
  endPct: number;
  /** True when the bar runs to the data date because no close is on record. */
  ongoing: boolean;
};

export type TimelineLayout = {
  years: { year: number; startPct: number; widthPct: number }[];
  asOfPct: number;
  rows: TimelineRow[];
};

/** Lay deals on a calendar-year axis from the earliest year on record to the data date's year. */
export function timelineLayout(items: Deal[], asOf: string): TimelineLayout {
  const dates = items.flatMap((deal) => [deal.announced?.date, deal.closed?.date]).filter((date): date is string => Boolean(date));
  const firstYear = Math.min(...dates.map((date) => Number(date.slice(0, 4))), Number(asOf.slice(0, 4)));
  const lastYear = Math.max(...dates.map((date) => Number(date.slice(0, 4))), Number(asOf.slice(0, 4)));
  const start = Date.UTC(firstYear, 0, 1);
  const end = Date.UTC(lastYear + 1, 0, 1);
  const pct = (iso: string) => Math.min(100, Math.max(0, ((Date.parse(`${iso}T00:00:00Z`) - start) / (end - start)) * 100));
  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, index) => {
    const year = firstYear + index;
    const from = (Date.UTC(year, 0, 1) - start) / (end - start);
    const to = (Date.UTC(year + 1, 0, 1) - start) / (end - start);
    return { year, startPct: from * 100, widthPct: (to - from) * 100 };
  });
  const rows = items
    .map((deal) => {
      const ongoing = deal.status !== "closed";
      const endDate = deal.closed?.date ?? asOf;
      return {
        deal,
        startPct: deal.announced?.date ? pct(deal.announced.date) : null,
        endPct: pct(endDate),
        ongoing,
        sortKey: deal.announced?.date ?? deal.closed?.date ?? "",
      };
    })
    .sort((a, b) => a.sortKey.localeCompare(b.sortKey))
    .map((row) => ({ deal: row.deal, startPct: row.startPct, endPct: row.endPct, ongoing: row.ongoing }));
  return { years, asOfPct: pct(asOf), rows };
}

/** Median whole days from announcement to close across closed deals with both dates; null when there are none. */
export function medianDaysToClose(items: Deal[]): { days: number; count: number } | null {
  const values = items.flatMap((deal) => (deal.daysToClose === null ? [] : [deal.daysToClose])).sort((a, b) => a - b);
  if (!values.length) return null;
  const middle = Math.floor(values.length / 2);
  const days = values.length % 2 ? values[middle] : Math.round((values[middle - 1] + values[middle]) / 2);
  return { days, count: values.length };
}
