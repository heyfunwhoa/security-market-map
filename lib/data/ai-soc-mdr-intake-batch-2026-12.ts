import type { Claim, Product, Source, Vendor } from "../schema";

// AI SOC, MDR and exposure management intake batch, 2026-12-10 (KRU-412). Research candidates only.
// New vendors: Dux (exposure management), TENEX.AI (agentic MDR service), Arambh Labs (AI SOC for MSSPs)
// and Qevlar AI (AI SOC). Reconciled against main and open PRs first: Daylight, Swimlane and Prophet
// already exist and are not touched here. PR #383 lists Dux as an unresolved SACR placement; this file
// resolves that identity as vendor `dux`.
// Every source is a vendor-published page read in a browser on 2026-12-10. Claims are what the vendor
// says, not tested behavior. Outcome figures are vendor-reported for unnamed or single customers and
// must not be generalized. Sharing a category does not make these direct competitors.
// See docs/market-research/ai-soc-mdr-intake-batch-2026-12.md.

const CHECKED = "2026-12-10";

type V = Omit<Vendor, "verificationStatus" | "formerNames" | "identityScopes"> &
  Partial<Pick<Vendor, "formerNames" | "identityScopes">>;
const vendor = (v: V): Vendor => ({
  formerNames: [],
  identityScopes: ["not_an_identity_control"],
  verificationStatus: "research_candidate",
  ...v,
});

type P = Omit<Product, "useCaseIds" | "identityScopes"> &
  Partial<Pick<Product, "useCaseIds" | "identityScopes">>;
const product = (p: P): Product => ({
  useCaseIds: [],
  identityScopes: ["not_an_identity_control"],
  ...p,
});

export const aiSocMdrVendors: Vendor[] = [
  vendor({
    id: "dux",
    slug: "dux",
    name: "Dux",
    website: "https://dux.io/",
    positioning:
      "Dux markets agentic exposure management: AI agents analyze whether vulnerabilities are exploitable given the customer's assets and existing controls, suggest lightweight mitigations such as a missing control or configuration change, and route remediation to owners.",
    primaryCategoryIds: ["it-vulnerability-management"],
    adjacentCategoryIds: ["ctem"],
    openQuestions: [
      "Checked against the vendor's home page only, 2026-12-10. Headquarters, founding year, funding, integrations and deployment are not stated there.",
      "The vendor says customers deploy the suggested mitigations themselves; whether Dux can execute any change is not stated.",
      "Listed in SACR's exposure assessment and prioritization group (PR #383); that is an analyst placement, not a capability check.",
      "Placed in it-vulnerability-management with CTEM as adjacent: CTEM is a program category here and holds no product cells.",
    ],
  }),
  vendor({
    id: "tenex-ai",
    slug: "tenex-ai",
    name: "TENEX.AI",
    website: "https://tenex.ai/",
    positioning:
      "TENEX.AI sells managed detection and response run by AI agents with named human analysts, delivered inside the customer's own Google Cloud SecOps or Microsoft Sentinel. It also sells SIEM engineering and a co-managed tier where the customer keeps the case queue.",
    primaryCategoryIds: ["mdr"],
    adjacentCategoryIds: ["ai-soc-investigation", "siem"],
    openQuestions: [
      "Checked against the vendor's Agentic MDR page only, 2026-12-10. Headquarters, funding and pricing are not stated there.",
      "Service levels are described as contractual but their terms are not published.",
      "The name is matched on the tenex.ai domain; other companies use the name Tenex.",
    ],
  }),
  vendor({
    id: "arambh-labs",
    slug: "arambh-labs",
    name: "Arambh Labs",
    website: "https://arambhlabs.com/",
    positioning:
      "Arambh Labs builds Armor OS, an agentic AI platform for security operations covering investigation, hunting, detection and remediation, sold to enterprises and to managed security providers who run it across many client environments.",
    primaryCategoryIds: ["ai-soc-investigation"],
    adjacentCategoryIds: [],
    openQuestions: [
      "Checked against the vendor's MSSP solution page only, 2026-12-10. Headquarters, funding and pricing are not stated there.",
      "The vendor's own pilot plan says per-customer isolation and privileges are still to be verified in each deployment.",
    ],
  }),
  vendor({
    id: "qevlar-ai",
    slug: "qevlar-ai",
    name: "Qevlar AI",
    website: "https://www.qevlar.com/",
    positioning:
      "Qevlar AI sells an agentic AI SOC platform that investigates security alerts with customer-specific business context. It reports adoption by managed security providers, including I-TRACING, as well as enterprises.",
    primaryCategoryIds: ["ai-soc-investigation"],
    adjacentCategoryIds: [],
    openQuestions: [
      "Checked against one vendor press release, 2026-12-10. Headquarters, funding, deployment and pricing are not recorded yet.",
      "The I-TRACING outcome is vendor-published for one provider's initial deployment; no baseline method is given.",
    ],
  }),
];

export const aiSocMdrProducts: Product[] = [
  product({
    id: "dux-agentic-exposure-management",
    slug: "dux-agentic-exposure-management",
    vendorId: "dux",
    name: "Dux Agentic Exposure Management",
    positioning:
      "Exploitability analysis across vulnerabilities, assets and controls; suggested lightweight mitigations the customer deploys; and remediation routing with automatic asset tagging and ownership.",
    primaryCategoryIds: ["it-vulnerability-management"],
    adjacentCategoryIds: ["ctem"],
    deployment: ["unknown"],
    availability: "unknown",
    availabilityNote: "Home page offers a contact form only; editions and availability not stated.",
    officialUrl: "https://dux.io/",
  }),
  product({
    id: "tenex-agentic-mdr",
    slug: "tenex-agentic-mdr",
    vendorId: "tenex-ai",
    name: "TENEX.AI Agentic MDR",
    positioning:
      "Managed service in which AI agents triage and investigate in-scope alerts and TENEX.AI analysts own consequential decisions, run on the customer's existing SIEM with 24x7 support and an incident response retainer. Lower tiers keep cases with the customer.",
    primaryCategoryIds: ["mdr"],
    adjacentCategoryIds: ["ai-soc-investigation"],
    useCaseIds: ["uc-alert-investigation"],
    deployment: ["unknown"],
    availability: "unknown",
    availabilityNote: "Managed service delivered in the customer's Google Cloud SecOps or Microsoft Sentinel tenant, per the vendor. A 7-day trial is offered; general availability is not stated.",
    officialUrl: "https://tenex.ai/agentic-secops/agentic-mdr",
  }),
  product({
    id: "arambh-armor-os",
    slug: "arambh-armor-os",
    vendorId: "arambh-labs",
    name: "Armor OS",
    positioning:
      "Agentic SOC platform: AI agents investigate alerts and attach structured evidence and rationale for analyst approval. For managed providers it is multi-tenant, with per-client procedures, integrations and configuration.",
    primaryCategoryIds: ["ai-soc-investigation"],
    adjacentCategoryIds: [],
    useCaseIds: ["uc-alert-investigation"],
    deployment: ["unknown"],
    availability: "unknown",
    availabilityNote: "Vendor offers demos and MSSP pilots; editions and deployment model not stated.",
    officialUrl: "https://arambhlabs.com/solutions/mssps",
  }),
  product({
    id: "qevlar-ai-soc",
    slug: "qevlar-ai-soc",
    vendorId: "qevlar-ai",
    name: "Qevlar AI SOC Platform",
    positioning:
      "Agentic AI SOC platform that runs end-to-end investigations of security alerts using each customer's business context and security stack.",
    primaryCategoryIds: ["ai-soc-investigation"],
    adjacentCategoryIds: [],
    useCaseIds: ["uc-alert-investigation"],
    deployment: ["unknown"],
    availability: "generally_available",
    availabilityNote: "In production use at I-TRACING per a Jan 2026 vendor press release; deployment model not stated.",
    officialUrl: "https://www.qevlar.com/",
  }),
];

const src = (x: Omit<Source, "canonicalUrl" | "retrievedAt">): Source => ({
  ...x,
  canonicalUrl: x.url,
  retrievedAt: CHECKED,
});

export const aiSocMdrSources: Source[] = [
  src({
    id: "src-asm-dux-home",
    title: "Dux — Agentic Exposure Management",
    url: "https://dux.io/",
    publisher: "Dux",
    sourceType: "vendor_marketing",
    publishedAt: null,
    volatility: "moderate",
    excerpt:
      "Describes three stages: exploitability analysis across vulnerabilities, assets and controls; lightweight mitigations customers deploy themselves; and remediation acceleration through data correlation and automatic asset tagging.",
  }),
  src({
    id: "src-asm-tenex-agentic-mdr",
    title: "TENEX.AI — Agentic MDR",
    url: "https://tenex.ai/agentic-secops/agentic-mdr",
    publisher: "TENEX.AI",
    sourceType: "vendor_marketing",
    publishedAt: null,
    volatility: "moderate",
    excerpt:
      "Three tiers: Optimize (customer works cases), Agentic Overwatch (co-managed) and Agentic MDR (TENEX.AI works cases with SLA, 24x7 support and IR retainer). Runs natively in Google Cloud SecOps and Microsoft Sentinel; named analyst owns consequential calls.",
  }),
  src({
    id: "src-asm-arambh-mssp",
    title: "Arambh Labs — Armor OS for MSSPs and MDR teams",
    url: "https://arambhlabs.com/solutions/mssps",
    publisher: "Arambh Labs",
    sourceType: "vendor_marketing",
    publishedAt: null,
    volatility: "moderate",
    excerpt:
      "Multi-tenant per-client SOPs and configuration; proposed eight-week MSSP pilot starting read-only or approval-gated; published case reports 5.3-minute mean investigation time (from 45–60), 20+ client environments, 12% of alerts to analysts.",
  }),
  src({
    id: "src-asm-qevlar-itracing",
    title: "Qevlar AI — I-TRACING partners with Qevlar AI to scale managed security services in Europe",
    url: "https://www.qevlar.com/post/i-tracing-partners-with-qevlar-ai-to-scale-managed-security-services-in-europe",
    publisher: "Qevlar AI",
    sourceType: "press_release",
    publishedAt: "2026-01-30",
    volatility: "stable",
    excerpt:
      "I-TRACING will deploy Qevlar across all its SOCs serving 600+ customers and resell it; initial deployment cut average investigation time almost tenfold, to 4 minutes. Updated 2026-04-13.",
  }),
];

const s = Object.fromEntries(aiSocMdrSources.map((x) => [x.id, x])) as Record<string, Source>;

function claim(
  id: string,
  statement: string,
  subjectId: string,
  source: Source,
  notes: string,
  subjectType: Claim["subjectType"] = "product",
  polarity: Claim["polarity"] = "asserts",
): Claim {
  return {
    id,
    statement,
    subjectType,
    subjectId,
    capabilityId: null,
    polarity,
    sourceId: source.id,
    sourceUrl: source.url,
    sourceType: source.sourceType,
    publishedAt: source.publishedAt,
    observedAt: CHECKED,
    effectiveFrom: null,
    effectiveTo: null,
    confidence: "low",
    verificationStatus: "vendor_published",
    lastCheckedAt: CHECKED,
    conflictsWith: [],
    notes,
  };
}

const VENDOR_NOTE = "Vendor-published; not independently tested.";
const OUTCOME_NOTE = "Vendor-reported outcome for one customer; no baseline method published. Do not generalize.";

export const aiSocMdrClaims: Claim[] = [
  claim("claim-asm-dux-exploitability", "Dux says its AI agents map how each vulnerability, asset and control connect to separate reachable exposures from exploitable ones.", "dux-agentic-exposure-management", s["src-asm-dux-home"], VENDOR_NOTE),
  claim("claim-asm-dux-mitigation", "Dux says it identifies lightweight mitigations, such as deploying a missing control or a configuration change, that customers can deploy themselves with their existing stack.", "dux-agentic-exposure-management", s["src-asm-dux-home"], `${VENDOR_NOTE} Suggests mitigations; does not say Dux executes them.`, "product", "limits"),
  claim("claim-asm-dux-remediation", "Dux says it ties data sources together and auto-tags assets to identify who should remediate and what.", "dux-agentic-exposure-management", s["src-asm-dux-home"], VENDOR_NOTE),
  claim("claim-asm-tenex-tiers", "TENEX.AI offers three tiers: Optimize, where the customer works cases; Agentic Overwatch, where cases are worked jointly; and Agentic MDR, where TENEX.AI works cases under contractual service levels.", "tenex-agentic-mdr", s["src-asm-tenex-agentic-mdr"], `${VENDOR_NOTE} Service-level terms not published.`),
  claim("claim-asm-tenex-siem", "TENEX.AI says it runs natively inside the customer's Google Cloud SecOps or Microsoft Sentinel, with no migration, and connects to other SIEMs by API.", "tenex-agentic-mdr", s["src-asm-tenex-agentic-mdr"], VENDOR_NOTE),
  claim("claim-asm-tenex-analyst", "TENEX.AI says AI agents investigate in-scope alerts and a named TENEX.AI analyst owns every consequential decision, with 24x7 support and an incident response retainer in the MDR tier.", "tenex-agentic-mdr", s["src-asm-tenex-agentic-mdr"], VENDOR_NOTE),
  claim("claim-asm-arambh-multitenant", "Arambh Labs says Armor OS is multi-tenant, with procedures, work plans, integrations and configuration set per client and cross-tenant visibility for SOC leads.", "arambh-armor-os", s["src-asm-arambh-mssp"], VENDOR_NOTE),
  claim("claim-asm-arambh-pilot", "Arambh Labs proposes that MSSP pilots start read-only or approval-gated on two client environments, with per-customer isolation and privileges still to be verified.", "arambh-armor-os", s["src-asm-arambh-mssp"], `${VENDOR_NOTE} Proposed program, not a completed deployment.`, "product", "limits"),
  claim("claim-asm-arambh-case", "Arambh Labs reports one MSSP deployment reached a 5.3-minute mean investigation time, down from 45–60 minutes, across 20+ client environments, with 12% of alerts left for analyst judgment.", "arambh-armor-os", s["src-asm-arambh-mssp"], OUTCOME_NOTE),
  claim("claim-asm-qevlar-itracing", "Qevlar AI announced that I-TRACING will deploy its platform across all I-TRACING SOCs serving more than 600 customers and will resell it.", "qevlar-ai", s["src-asm-qevlar-itracing"], `${VENDOR_NOTE} Partnership announcement; enablement of a provider, not displacement.`, "vendor"),
  claim("claim-asm-qevlar-outcome", "Qevlar AI reports that I-TRACING's initial deployment cut average investigation time almost tenfold, to 4 minutes.", "qevlar-ai-soc", s["src-asm-qevlar-itracing"], OUTCOME_NOTE),
];
