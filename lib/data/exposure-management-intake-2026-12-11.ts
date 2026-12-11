import type { Claim, Product, Source, Vendor } from "../schema";

// Agentic exposure management intake, 2026-12-11. Research candidates only.
// Context: Dux (added 2026-12-10 in ai-soc-mdr-intake-batch-2026-12.ts) plus the startups that market the
// same "which findings are actually exploitable, then fix or mitigate" job. Reconciled against main first:
// Zafran, Nagomi, Tenable, Qualys, Rapid7, XM Cyber, Pentera, ArmorCode and Armis already exist and are
// not touched. New here: Cogent Security and Averlon. Dux gets a funding/identity source and claims.
// Sharing the it-vulnerability-management category does not make these direct competitors; no head-to-head
// evidence was found. See docs/market-research/exposure-management-intake-2026-12-11.md.

const CHECKED = "2026-12-11";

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

export const exposureMgmtIntakeVendors: Vendor[] = [
  vendor({
    id: "cogent-security",
    slug: "cogent-security",
    name: "Cogent Security",
    website: "https://cogent.com/",
    positioning:
      "Cogent Security sells AI agents for vulnerability remediation: they investigate findings in the customer's environment, work out ownership and real-world risk, generate remediation steps and track fixes to completion behind configurable approval gates.",
    primaryCategoryIds: ["it-vulnerability-management"],
    adjacentCategoryIds: ["ctem"],
    openQuestions: [
      "Headquarters is not stated on the vendor's funding post; trade press disagrees (San Francisco in most coverage, Austin in one SecurityWeek version). Founding year also differs between outlets (2024 vs 2025).",
      "Which remediation actions the agents execute versus hand to a human or ticket is not stated beyond 'configurable approval gates'.",
      "Integrations list not reviewed.",
    ],
  }),
  vendor({
    id: "averlon",
    slug: "averlon",
    name: "Averlon",
    website: "https://averlon.ai/",
    positioning:
      "Averlon markets Agentic Remediation Operations: it reasons about which findings are exploitable in the customer's environment, models attack chains across vulnerabilities, misconfigurations and permissions, and delivers fixes in IDEs, source control and CLI, with a pre-merge check (Precog).",
    primaryCategoryIds: ["it-vulnerability-management"],
    adjacentCategoryIds: ["ctem"],
    openQuestions: [
      "Home page does not state headquarters or funding; 2024 seed coverage gives $8M (some outlets $10M or $10.5M total). Not recorded as a funding candidate until a primary release is read.",
      "Outcome figures on the home page (90% faster remediation, 95% fewer false positives) have no stated basis.",
      "Scope looks cloud- and code-centric; whether it covers on-prem infrastructure findings is not stated.",
    ],
  }),
];

export const exposureMgmtIntakeProducts: Product[] = [
  product({
    id: "cogent-vulnerability-agents",
    slug: "cogent-vulnerability-agents",
    vendorId: "cogent-security",
    name: "Cogent agentic vulnerability management",
    positioning:
      "AI agents that sit on existing scanners and asset systems to investigate findings, assign owners, assess risk and drive remediation to verified completion.",
    primaryCategoryIds: ["it-vulnerability-management"],
    adjacentCategoryIds: ["ctem"],
    deployment: ["unknown"],
    availability: "generally_available",
    availabilityNote: "Vendor says it works with dozens of Fortune 1000 companies (Feb 2026); editions and pricing not published.",
    officialUrl: "https://cogent.com/",
  }),
  product({
    id: "averlon-remediation-operations",
    slug: "averlon-remediation-operations",
    vendorId: "averlon",
    name: "Averlon Remediation Operations",
    positioning:
      "Exploitability triage and attack-chain analysis that generates context-aware fixes in developer tools; Precog applies the same reasoning before merge.",
    primaryCategoryIds: ["it-vulnerability-management"],
    adjacentCategoryIds: ["ctem"],
    deployment: ["unknown"],
    availability: "unknown",
    availabilityNote: "Listed on AWS Marketplace; editions and pricing not stated on the home page.",
    officialUrl: "https://averlon.ai/",
  }),
];

const src = (x: Omit<Source, "canonicalUrl" | "retrievedAt">): Source => ({
  ...x,
  canonicalUrl: x.url,
  retrievedAt: CHECKED,
});

export const exposureMgmtIntakeSources: Source[] = [
  src({
    id: "src-emi-dux-seed-release",
    title: "Dux launches from stealth with $9M seed round to bring agentic exposure management to modern cyber defense",
    url: "https://www.businesswire.com/news/home/20251216193951/en/Dux-Launches-from-Stealth-With-%249M-Seed-Round-to-Bring-Agentic-Exposure-Management-to-Modern-Cyber-Defense",
    publisher: "Dux (Business Wire)",
    sourceType: "press_release",
    publishedAt: "2025-12-16",
    volatility: "stable",
    excerpt:
      "$9M seed led by Redpoint, TLV Partners and Maple Capital, with security executives from CrowdStrike, Okta and Armis participating. Founders Or Latovitz (CEO), Amit Nir (CPO), Nadav Geva (CTO). Tel Aviv and New York dateline. Funds go to Tel Aviv R&D and US go-to-market.",
  }),
  src({
    id: "src-emi-cogent-series-a",
    title: "Cogent Security raises $42M Series A",
    url: "https://cogent.com/blog/cogent-security-raises-42m-series-a",
    publisher: "Cogent Security",
    sourceType: "press_release",
    publishedAt: "2026-02-18",
    volatility: "stable",
    excerpt:
      "$42M Series A led by Bain Capital Ventures with Greylock and Definition; $53M total. Agents investigate findings in context, determine ownership, assess risk, generate remediation steps and track fixes to verified completion behind configurable approval gates. Reports 97% average reduction in critical exposure windows.",
  }),
  src({
    id: "src-emi-averlon-home",
    title: "Averlon — Agentic Remediation Operations",
    url: "https://averlon.ai/",
    publisher: "Averlon",
    sourceType: "vendor_marketing",
    publishedAt: null,
    volatility: "moderate",
    excerpt:
      "Exploitability triage that removes non-exploitable findings, attack-chain analysis across vulnerabilities, misconfigurations, identity and permissions, fixes delivered in IDE, source control and CLI, and Precog pre-merge checks. Outcome percentages given without a basis.",
  }),
];

const s = Object.fromEntries(exposureMgmtIntakeSources.map((x) => [x.id, x])) as Record<string, Source>;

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

export const exposureMgmtIntakeClaims: Claim[] = [
  claim("claim-emi-dux-seed", "Dux announced a $9 million seed round led by Redpoint, TLV Partners and Maple Capital on 16 Dec 2025, with security executives from CrowdStrike, Okta and Armis participating.", "dux", s["src-emi-dux-seed-release"], "Company release. A later Series A is reported by a recruiter but not announced; do not record it until the company does.", "vendor"),
  claim("claim-emi-dux-founders", "Dux was founded by Or Latovitz (CEO), Amit Nir (CPO) and Nadav Geva (CTO), and its launch release is datelined Tel Aviv and New York.", "dux", s["src-emi-dux-seed-release"], "Company release.", "vendor"),
  claim("claim-emi-cogent-series-a", "Cogent Security announced a $42 million Series A led by Bain Capital Ventures on 18 Feb 2026, with Greylock and Definition participating, bringing total funding to $53 million.", "cogent-security", s["src-emi-cogent-series-a"], "Company announcement.", "vendor"),
  claim("claim-emi-cogent-lifecycle", "Cogent says its AI agents investigate findings in the customer's environment, determine ownership, assess real-world risk, generate remediation steps and track fixes to verified completion, with actions run through configurable approval gates.", "cogent-vulnerability-agents", s["src-emi-cogent-series-a"], VENDOR_NOTE),
  claim("claim-emi-cogent-outcome", "Cogent reports its customers reduced exposure windows for critical risks by an average of 97 percent.", "cogent-vulnerability-agents", s["src-emi-cogent-series-a"], "Vendor-reported average; no customer count, baseline or method published. Do not generalize."),
  claim("claim-emi-averlon-exploitability", "Averlon says it determines which findings are materially exploitable in a given environment and removes non-exploitable ones from the backlog.", "averlon-remediation-operations", s["src-emi-averlon-home"], VENDOR_NOTE),
  claim("claim-emi-averlon-fixes", "Averlon says it delivers context-aware fixes inside IDEs, source control and CLI, and its Precog product applies the same reasoning to changes before merge.", "averlon-remediation-operations", s["src-emi-averlon-home"], VENDOR_NOTE),
];
