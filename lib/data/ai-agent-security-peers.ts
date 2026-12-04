import type { CatalogEvent, Claim, Product, Source } from "../schema";

// Bay's AI-native peers and the EDR "wait for our vendor" alternative, 2026-12-01. Research candidates only.
// Adds product records for Noma and WitnessAI (vendors already exist in ecosystem.ts and ai-agent-security-market.ts)
// and capability claims so both appear in the agentic endpoint comparison next to Bay, CrowdStrike, Palo Alto (Koi),
// SentinelOne (Prompt Security) and Microsoft Defender for Endpoint, which were recorded in agentic-endpoint.ts.
// Also records Microsoft's 17 Nov 2026 general availability of Defender runtime protection for local AI agents on Windows.
// Sharing a category does not make these direct competitors. A blank cell means no sourced claim, not "no".
// See docs/market-research/ai-agent-security-peers-2026-12.md.

const CHECKED = "2026-12-01";

type P = Omit<Product, "useCaseIds" | "identityScopes"> & { identityScopes?: Product["identityScopes"] };
const product = (p: P): Product => ({ useCaseIds: ["uc-agentic-endpoint"], identityScopes: ["agent"], ...p });

export const aiAgentPeerProducts: Product[] = [
  product({
    id: "noma-platform",
    slug: "noma-platform",
    vendorId: "noma",
    name: "Noma agent security and governance platform",
    positioning:
      "Agent security platform that discovers agents, MCP servers and skills on employee machines through the customer's existing EDR or MDM, and applies access and runtime policy through agent hooks, AI and MCP gateways, an agent SDK or direct APIs depending on how each agent runs.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["ai-application-security", "ai-governance", "mcp-security"],
    deployment: ["unknown"],
    availability: "unknown",
    availabilityNote: "Endpoint agents page lists no GA date or supported platforms; Noma also says Agent Boundaries for endpoints is planned. Ask which control point a pilot uses for each named agent.",
    officialUrl: "https://noma.security/platform/endpoint-agents",
  }),
  product({
    id: "witnessai-platform",
    slug: "witnessai-platform",
    vendorId: "witnessai",
    name: "WitnessAI Agentic Security and Agentic Control",
    positioning:
      "Extends WitnessAI's employee AI governance to agents: discovers agents across IDEs, apps, frameworks and custom cloud agents, maps the MCP servers and tools they reach, scores MCP tools before approval and applies real-time network enforcement under one policy and audit log for people and agents.",
    primaryCategoryIds: ["ai-governance"],
    adjacentCategoryIds: ["agentic-runtime", "mcp-security", "ai-data-security"],
    deployment: ["unknown"],
    availability: "generally_available",
    availabilityNote: "Agentic Security available January 2026; Agentic Control announced as available to all customers on 17 Jun 2026. Deployment model (network, endpoint or gateway) is not specified in the announcement.",
    officialUrl: "https://witness.ai/resources/witnessai-introduces-agentic-control-to-secure-and-govern-ai-agents-and-mcp-servers/",
  }),
];

const src = (x: Omit<Source, "canonicalUrl" | "retrievedAt">): Source => ({ ...x, canonicalUrl: x.url, retrievedAt: CHECKED });

export const aiAgentPeerSources: Source[] = [
  src({
    id: "src-peer-noma-endpoint",
    title: "Noma — Endpoint agents",
    url: "https://noma.security/platform/endpoint-agents",
    publisher: "Noma Security",
    sourceType: "vendor_marketing",
    publishedAt: null,
    volatility: "fast",
    excerpt:
      "Discovers agents, MCP servers and skills through existing EDR or MDM; names Claude Cowork, Claude Code and Codex; inspects each action with session, data access, identity and behavior context; enforcement through supported hooks, gateways and APIs (AI Gateway, MCP Gateway, Agent Hooks, Agent SDK, Direct APIs).",
  }),
  src({
    id: "src-peer-noma-series-b",
    title: "SecurityWeek — Noma Security raises $100 million for AI security platform",
    url: "https://www.securityweek.com/noma-security-raises-100-million-for-ai-security-platform/",
    publisher: "SecurityWeek",
    sourceType: "news",
    publishedAt: "2025-07-31",
    volatility: "stable",
    excerpt: "Israeli company Noma Security raised a $100M Series B for a platform covering AI security posture management, application security, governance and compliance, and AI agent security.",
  }),
  src({
    id: "src-peer-noma-access-control",
    title: "DRJ (Noma release) — Noma launches Agentic Access Control to govern AI agents and MCP servers",
    url: "https://drj.com/industry_news/noma-launches-agentic-access-control-to-govern-ai-agents-and-mcp-servers-across-the-enterprise/",
    publisher: "Noma Security via Disaster Recovery Journal",
    sourceType: "press_release",
    publishedAt: "2026-06-02",
    volatility: "moderate",
    excerpt: "Noma Agent Access Control helps security teams discover, govern and enforce access policies for AI agents and MCP servers.",
  }),
  src({
    id: "src-peer-witnessai-agentic-control",
    title: "WitnessAI — WitnessAI introduces Agentic Control to secure and govern AI agents and MCP servers",
    url: "https://witness.ai/resources/witnessai-introduces-agentic-control-to-secure-and-govern-ai-agents-and-mcp-servers/",
    publisher: "WitnessAI",
    sourceType: "press_release",
    publishedAt: "2026-06-17",
    volatility: "moderate",
    excerpt:
      "Discovers agents across IDEs, apps, frameworks and custom cloud agents and maps their MCP servers, tools and downstream systems; MCP Catalog scores tools against OWASP and CVE risk classes; org-wide allow lists; real-time network enforcement; available to all customers.",
  }),
  src({
    id: "src-peer-witnessai-agentic-security",
    title: "WitnessAI blog — Introducing WitnessAI Agentic Security",
    url: "https://witness.ai/blog/introducing-witnessai-agentic-security-extending-the-confidence-layer-to-ai-agents/",
    publisher: "WitnessAI",
    sourceType: "vendor_marketing",
    publishedAt: "2026-01-13",
    volatility: "moderate",
    excerpt: "Continuous observability of MCP tool calls, exposed APIs and configuration; one policy framework for employees and agents captured in a single audit log; available January 2026.",
  }),
  src({
    id: "src-peer-witnessai-bis",
    title: "BankInfoSecurity — WitnessAI secures $58M to grow global AI security reach",
    url: "https://www.bankinfosecurity.com/witnessai-secures-58m-to-grow-global-ai-security-reach-a-30510",
    publisher: "Information Security Media Group",
    sourceType: "news",
    publishedAt: null,
    volatility: "moderate",
    excerpt:
      "In enterprise deals WitnessAI most often faces Zscaler for employee compliance, Palo Alto Networks via Protect AI for chatbot security and Google Model Garden in some agentic cases; 2026 focus includes detecting unregistered agents on the network.",
  }),
  src({
    id: "src-peer-ms-ignite-2026",
    title: "Microsoft Tech Community — Defender news (Ignite 2026 announcements)",
    url: "https://techcommunity.microsoft.com/tag/defender%20news",
    publisher: "Microsoft",
    sourceType: "vendor_marketing",
    publishedAt: "2026-11-17",
    volatility: "fast",
    excerpt: "Building on local AI agent discovery, runtime protection for local agents is now generally available* on Windows. (Asterisk qualifier not expanded in the excerpt.)",
  }),
  src({
    id: "src-peer-ms-ignite-sbbit",
    title: "ビジネス+IT — Microsoft Defender local AI agent runtime protection GA for Windows",
    url: "https://www.sbbit.jp/article/cont1/188593",
    publisher: "SB Creative (Business+IT)",
    sourceType: "news",
    publishedAt: "2026-11-17",
    volatility: "moderate",
    excerpt: "Microsoft announced on 17 Nov at Ignite 2026 that Defender's runtime protection for AI agents running on PCs is generally available for Windows.",
  }),
];

const s = Object.fromEntries(aiAgentPeerSources.map((x) => [x.id, x])) as Record<string, Source>;

function claim(
  id: string, statement: string, subjectType: Claim["subjectType"], subjectId: string, source: Source, notes: string,
  confidence: Claim["confidence"] = "medium", capabilityId: string | null = null, polarity: Claim["polarity"] = "asserts",
): Claim {
  return {
    id, statement, subjectType, subjectId, capabilityId, polarity,
    sourceId: source.id, sourceUrl: source.url, sourceType: source.sourceType, publishedAt: source.publishedAt,
    observedAt: CHECKED, effectiveFrom: null, effectiveTo: null, confidence,
    verificationStatus: source.sourceType === "news" || source.sourceType === "review" ? "needs_review" : "vendor_published",
    lastCheckedAt: CHECKED, conflictsWith: [], notes,
  };
}

export const aiAgentPeerClaims: Claim[] = [
  // Noma
  claim("claim-peer-noma-series-b", "Noma Security raised a $100M Series B for a platform spanning AI security posture, application security, governance and compliance, and AI agent security.", "vendor", "noma", s["src-peer-noma-series-b"], "News coverage, Jul 2025."),
  claim("claim-peer-noma-access-control", "Noma launched Agent Access Control to discover, govern and enforce access policies for AI agents and MCP servers.", "vendor", "noma", s["src-peer-noma-access-control"], "Company release republished by DRJ, 2 Jun 2026."),
  claim("claim-peer-noma-enforce-points", "Noma says endpoint enforcement runs through supported agent hooks, an AI gateway, an MCP gateway, an agent SDK or direct APIs, and that the integration depends on how each agent operates.", "product", "noma-platform", s["src-peer-noma-endpoint"], "Vendor page; no supported-agent or hook-event matrix published."),
  claim("claim-peer-cap-noma-inventory", "Noma says it discovers agents, MCP servers and skills on employee machines through the customer's existing EDR or MDM, with no additional endpoint agent.", "product", "noma-platform", s["src-peer-noma-endpoint"], "Vendor page.", "medium", "cap-agent-asset-inventory"),
  claim("claim-peer-cap-noma-session", "Noma says it stops risky behavior at runtime by inspecting each action with session, data access, identity and behavior context.", "product", "noma-platform", s["src-peer-noma-endpoint"], "Vendor page; does not state that actions are decided before they execute.", "medium", "cap-agent-session-context"),
  // WitnessAI
  claim("claim-peer-witnessai-control", "WitnessAI announced Agentic Control, which scores MCP tools against OWASP and CVE risk classes before approval, keeps org-wide allow lists of MCP servers and tools, and applies real-time network enforcement.", "product", "witnessai-platform", s["src-peer-witnessai-agentic-control"], "Company release, 17 Jun 2026; enforcement point and pre-execution blocking not described."),
  claim("claim-peer-witnessai-competition", "BankInfoSecurity reports that WitnessAI most often meets Zscaler for employee compliance, Palo Alto Networks (Protect AI) for chatbot security and Google Model Garden in some agentic deals.", "vendor", "witnessai", s["src-peer-witnessai-bis"], "News report quoting the company; competitor list is WitnessAI's own view."),
  claim("claim-peer-cap-witnessai-inventory", "WitnessAI says Agentic Control discovers agents across IDEs, apps, frameworks and custom cloud agents and maps the MCP servers, tools and downstream systems each reaches.", "product", "witnessai-platform", s["src-peer-witnessai-agentic-control"], "Company release.", "medium", "cap-agent-asset-inventory"),
  claim("claim-peer-cap-witnessai-audit", "WitnessAI says security teams can apply one policy framework to employees and agents and capture both in a single audit log.", "product", "witnessai-platform", s["src-peer-witnessai-agentic-security"], "Vendor blog, Jan 2026; retention and export not stated.", "medium", "cap-agent-action-audit"),
  // Microsoft Defender for Endpoint (product record lives in workstation-investigation.ts)
  claim("claim-peer-msde-runtime-ga", "Microsoft says Defender runtime protection for local AI agents became generally available on Windows at Ignite on 17 Nov 2026, building on local AI agent discovery.", "product", "microsoft-defender-for-endpoint", s["src-peer-ms-ignite-2026"], "Microsoft marks GA with an asterisk that the excerpt does not expand; Learn pages checked 25 Nov still said Preview. macOS runtime status and licensing not confirmed.", "medium"),
  claim("claim-peer-msde-runtime-ga-news", "Business+IT reports that Microsoft made Defender's runtime protection for AI agents on PCs generally available for Windows on 17 Nov 2026.", "product", "microsoft-defender-for-endpoint", s["src-peer-ms-ignite-sbbit"], "Japanese news coverage of Ignite 2026."),
];

export const aiAgentPeerEvents: CatalogEvent[] = [
  {
    id: "evt-peer-msde-runtime-ga",
    vendorId: "microsoft",
    date: "2026-11-17",
    kind: "availability_note",
    title: "Defender runtime protection for local AI agents generally available on Windows",
    summary: "Announced at Ignite 2026. Earlier records (claim-ae-msde-runtime, claim-ae-cap-msde-hook) describe the capability as Preview; GA applies to Windows, and Microsoft's asterisk qualifier is not yet expanded.",
    sourceId: "src-peer-ms-ignite-2026",
  },
  {
    id: "evt-peer-witnessai-agentic-control",
    vendorId: "witnessai",
    date: "2026-06-17",
    kind: "launch",
    title: "WitnessAI Agentic Control for agents, tools and MCP servers",
    summary: "Adds MCP tool risk scoring, allow lists and real-time network enforcement to WitnessAI's agent coverage; announced as available to all customers.",
    sourceId: "src-peer-witnessai-agentic-control",
  },
  {
    id: "evt-peer-noma-access-control",
    vendorId: "noma",
    date: "2026-06-02",
    kind: "launch",
    title: "Noma Agent Access Control",
    summary: "Discovery, governance and access policy for AI agents and MCP servers.",
    sourceId: "src-peer-noma-access-control",
  },
];
