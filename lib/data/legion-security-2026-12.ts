import type { CatalogEvent, Claim, Product, Source, Vendor } from "../schema";

// Legion Security: new AI SOC vendor profile (owner request, 2026-12-10).
// Placement: ai-soc-investigation, beside Intezer; adjacent DLP, insider risk, threat intelligence and SOAR.
// Product claims are vendor-published from Legion's own site and releases, loaded 2026-12-10.
// Funding is from news coverage (Calcalist); Legion's news page links that article and publishes no release of its own.
// No competitor or parity edges.

const CHECKED = "2026-12-10";

const page = (id: string, title: string, url: string, publisher: string, sourceType: Source["sourceType"], publishedAt: string | null, excerpt: string, volatility: Source["volatility"] = "fast"): Source => ({
  id, title, url, canonicalUrl: url, publisher, sourceType, publishedAt, retrievedAt: CHECKED, volatility, excerpt,
});

export const legionSources: Source[] = [
  page("src-legion-home", "Legion Security | The Agentic Security Workforce", "https://www.legionsecurity.ai/", "Legion Security", "vendor_marketing", null,
    "AI security agents across the SOC and beyond; solutions for AI SOC, DLP & Insider Risk, Exposure Management and Threat Intelligence; Lore knowledge layer; cites 98.9% agreement with senior analyst decisions."),
  page("src-legion-about", "About Legion Security", "https://www.legionsecurity.ai/about", "Legion Security", "vendor_marketing", null,
    "Founders Ely Abramovitch (CEO), Michael Gladishev (VP R&D) and Eyal Fisher (CTO); investor logos for Picture Capital, Accel and Coatue. No founding year or HQ on the page."),
  page("src-legion-workforce-ga", "Legion Security Launches the Agentic Security Workforce", "https://www.legionsecurity.ai/press-releases/legion-security-launches-the-agentic-security-workforce", "Legion Security", "press_release", "2026-12-08",
    "New York, 8 Dec 2026: coordinated AI agents for security processes across the organization; pre-built agents across SOC, DLP, identity and threat intelligence; agents learn from the enterprise's lore; generally available.", "moderate"),
  page("src-legion-dragonclaw", "Legion Security Launches DragonClaw: Agent Orchestration with Context for Your SOC", "https://www.legionsecurity.ai/press-releases/legion-security-launches-dragonclaw-agent-orchestration-with-context-for-your-soc", "Legion Security", "press_release", "2026-07-30",
    "Agent orchestration layer that interprets intent and orchestrates agents, with guardrails requiring explicit permission before execution; available to existing customers. Boilerplate: Tel Aviv; backed by Coatue, Accel and Picture.", "moderate"),
  page("src-legion-gcp-marketplace", "Legion Security Now Available on Google Cloud Marketplace", "https://www.legionsecurity.ai/press-releases/legion-security-now-available-on-google-cloud-marketplace", "Legion Security", "press_release", "2026-06-18",
    "Purchasable through Google Cloud Marketplace; agentic alert triage, investigation and response; deployment on Google Cloud with regional data residency options; Gemini models.", "moderate"),
  page("src-legion-calcalist-series-a", "Legion raises $30M Series A to train AI on how security teams actually work", "https://www.calcalistech.com/ctechnews/article/bkqidkwdeg", "Calcalist (CTech)", "news", "2025-07-30",
    "$30M Series A led by Coatue with Accel and Picture Capital; $38M total including an $8M seed; founded 2024; 25 staff across Israel and New York; then described as a browser-extension AI SOC companion.", "stable"),
];

export const legionVendors: Vendor[] = [
  {
    id: "legion-security",
    slug: "legion-security",
    name: "Legion Security",
    formerNames: [],
    website: "https://www.legionsecurity.ai/",
    positioning:
      "Agentic Security Workforce: AI agents for SOC investigation and other security processes that Legion says learn how the organization actually works (its Lore layer). DragonClaw orchestrates agents with explicit-permission guardrails.",
    primaryCategoryIds: ["ai-soc-investigation"],
    adjacentCategoryIds: ["soar", "dlp", "insider-risk", "threat-intelligence"],
    identityScopes: ["not_an_identity_control"],
    verificationStatus: "research_candidate",
    openQuestions: [
      "Which alert sources and tools do the agents read and write to, with what permissions, and which actions run without analyst approval?",
      "How is the product delivered today? July 2025 coverage described a browser extension; the 2026 site and releases do not mention one.",
      "What do the DLP, identity and threat intelligence agents actually do beyond SOC triage?",
      "How is the 98.9% analyst-agreement figure measured, and on what alert population?",
    ],
    facts: [
      { label: "Headquarters", value: "Tel Aviv, Israel (launch release dated New York)", sourceId: "src-legion-dragonclaw" },
      { label: "Founded", value: "2024", sourceId: "src-legion-calcalist-series-a" },
      { label: "Funding", value: "$30M Series A, Jul 2025, led by Coatue with Accel and Picture Capital; $38M total", sourceId: "src-legion-calcalist-series-a" },
    ],
  },
];

export const legionProducts: Product[] = [
  {
    id: "legion-agentic-security-workforce",
    slug: "legion-agentic-security-workforce",
    vendorId: "legion-security",
    name: "Legion Agentic Security Workforce",
    positioning:
      "Pre-built AI agents across the SOC, DLP, identity and threat intelligence that learn from the enterprise's processes and undocumented knowledge, per Legion. Includes the Lore knowledge layer and the DragonClaw orchestration layer.",
    primaryCategoryIds: ["ai-soc-investigation"],
    adjacentCategoryIds: ["soar", "dlp", "insider-risk", "threat-intelligence"],
    deployment: ["unknown"],
    identityScopes: ["not_an_identity_control"],
    availability: "generally_available",
    availabilityNote:
      "Generally available per the 8 Dec 2026 release. Sold through Google Cloud Marketplace and deployed on Google Cloud with regional data residency options; SaaS versus customer-hosted is not stated.",
    officialUrl: "https://www.legionsecurity.ai/",
    useCaseIds: ["uc-alert-investigation"],
  },
];

const claimBase = {
  capabilityId: null,
  polarity: "asserts" as const,
  observedAt: CHECKED,
  effectiveTo: null,
  lastCheckedAt: CHECKED,
  conflictsWith: [] as string[],
};

const fromSource = (sourceId: string) => {
  const source = legionSources.find((s) => s.id === sourceId);
  if (!source) throw new Error(`Unknown source ${sourceId}`);
  return { sourceId, sourceUrl: source.url, sourceType: source.sourceType, publishedAt: source.publishedAt };
};

const P = "legion-agentic-security-workforce";

export const legionClaims: Claim[] = [
  {
    ...claimBase, ...fromSource("src-legion-workforce-ga"),
    id: "claim-legion-workforce-ga", subjectType: "product", subjectId: P,
    statement: "Legion made its Agentic Security Workforce generally available on 8 Dec 2026: a coordinated set of AI agents for security processes, with pre-built agents across the SOC, DLP, identity and threat intelligence.",
    effectiveFrom: "2026-12-08", verificationStatus: "vendor_published", confidence: "medium",
    notes: "Launch release. It says the agents run in production at several Fortune 100 enterprises; none is named.",
  },
  {
    ...claimBase, ...fromSource("src-legion-workforce-ga"),
    id: "claim-legion-lore-learning", subjectType: "product", subjectId: P,
    statement: "Legion says every agent learns from the enterprise's lore, meaning its processes, systems and undocumented knowledge, and that what one agent learns improves the others.",
    effectiveFrom: null, verificationStatus: "vendor_published", confidence: "medium",
    notes: "How that knowledge is captured, reviewed or corrected is not described.",
  },
  {
    ...claimBase, ...fromSource("src-legion-dragonclaw"),
    id: "claim-legion-dragonclaw", subjectType: "product", subjectId: P,
    statement: "Legion launched DragonClaw on 30 Jul 2026, an orchestration layer that interprets intent, decides which agents a job needs and requires explicit permission before anything is executed. It was available to existing customers at launch.",
    effectiveFrom: "2026-07-30", verificationStatus: "vendor_published", confidence: "medium",
    notes: "Whether the permission guardrails are configurable per action type was not checked; the release calls them configurable.",
  },
  {
    ...claimBase, ...fromSource("src-legion-gcp-marketplace"),
    id: "claim-legion-gcp-marketplace", subjectType: "product", subjectId: P,
    statement: "Legion became available on Google Cloud Marketplace on 18 Jun 2026, listing agentic alert triage, investigation and response, deployment on Google Cloud with regional data residency options, and Gemini models for its agent workflows.",
    effectiveFrom: "2026-06-18", verificationStatus: "vendor_published", confidence: "medium",
    notes: "The release does not say whether Legion runs the deployment as SaaS or in the customer's Google Cloud project.",
  },
  {
    ...claimBase, ...fromSource("src-legion-home"),
    id: "claim-legion-analyst-agreement", subjectType: "product", subjectId: P,
    statement: "Legion's homepage cites 98.9% agreement with senior analyst decisions.",
    effectiveFrom: null, verificationStatus: "vendor_published", confidence: "low",
    notes: "Vendor-stated figure; method, period and alert population are not shown.",
  },
  {
    ...claimBase, ...fromSource("src-legion-calcalist-series-a"),
    id: "claim-legion-series-a", subjectType: "vendor", subjectId: "legion-security",
    statement: "Calcalist reported on 30 Jul 2025 that Legion raised a $30M Series A led by Coatue with Accel and Picture Capital, bringing total funding to $38M including an $8M seed.",
    effectiveFrom: "2025-07-30", verificationStatus: "needs_review", confidence: "medium",
    notes: "News report, linked from Legion's own news page. At the time the product was described as a browser-extension AI SOC companion that learns analysts' investigation steps.",
  },
];

export const legionEvents: CatalogEvent[] = [
  { id: "evt-legion-workforce-ga", vendorId: "legion-security", date: "2026-12-08", kind: "launch",
    title: "Legion makes the Agentic Security Workforce generally available", summary: "Pre-built agents across the SOC, DLP, identity and threat intelligence.", sourceId: "src-legion-workforce-ga" },
  { id: "evt-legion-dragonclaw", vendorId: "legion-security", date: "2026-07-30", kind: "launch",
    title: "Legion launches DragonClaw agent orchestration", summary: "Orchestrates agents by intent, with explicit-permission guardrails. Existing customers only at launch.", sourceId: "src-legion-dragonclaw" },
];
