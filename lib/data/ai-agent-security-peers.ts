import type { CatalogEvent, Claim, Product, Source } from "../schema";

// Bay's AI-native peers and the EDR "wait for our vendor" alternative, 2026-12-01. Research candidates only.
// Adds product records for Noma and WitnessAI (vendors already exist in ecosystem.ts and ai-agent-security-market.ts)
// and capability claims so both appear in the agentic endpoint comparison next to Bay, CrowdStrike, Palo Alto (Koi),
// SentinelOne (Prompt Security) and Microsoft Defender for Endpoint, which were recorded in agentic-endpoint.ts.
// Also records Microsoft's 17 Nov 2026 general availability of Defender runtime protection for local AI agents on Windows.
// Sharing a category does not make these direct competitors. A blank cell means no sourced claim, not "no".
// See docs/market-research/ai-agent-security-peers-2026-12.md.

const CHECKED = "2026-12-01";
const PROFILE_REVIEW = "2026-12-03";

type P = Omit<Product, "useCaseIds" | "identityScopes"> & { identityScopes?: Product["identityScopes"] };
const product = (p: P): Product => ({ useCaseIds: ["uc-agentic-endpoint"], identityScopes: ["agent"], ...p });

export const aiAgentPeerProducts: Product[] = [
  product({
    id: "sentinelone-singularity-adr", slug: "sentinelone-singularity-adr", vendorId: "sentinelone",
    name: "Singularity Agentic Detection and Response (ADR)",
    positioning: "Connects an agent's tools and permissions with runtime events in SentinelOne Storyline for investigation and response.",
    primaryCategoryIds: ["agentic-runtime"], adjacentCategoryIds: ["endpoint-security", "xdr"],
    deployment: ["unknown"], availability: "limited",
    availabilityNote: "Introduced in early access on October 21, 2026. Confirm production entitlement independently of Prompt Security and AWS AgentCore guardrails.",
    officialUrl: "https://www.sentinelone.com/press/sentinelone-launches-singularity-agentic-detection-and-response-to-stop-rogue-and-malicious-ai-agents-at-machine-speed/",
  }),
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

const src = (x: Omit<Source, "canonicalUrl" | "retrievedAt">, retrievedAt = CHECKED): Source => ({ ...x, canonicalUrl: x.url, retrievedAt });

export const aiAgentPeerSources: Source[] = [
  src({
    id: "src-peer-geordie-owkin", publisher: "Geordie AI", title: "Owkin agent security proof of concept",
    url: "https://www.geordie.ai/case-studies/how-owkin-discovered-327-more-ai-agents-than-expected-with-geordie-ai/",
    sourceType: "customer_story", publishedAt: null, volatility: "moderate",
    excerpt: "Owkin describes discovering agents missing from its inventory during a proof of concept across cloud, endpoints and code.",
  }, PROFILE_REVIEW),
  src({
    id: "src-peer-noma-kantar", publisher: "Noma Security", title: "Kantar's AI security rollout",
    url: "https://noma.security/blog/kantar-secures-the-explosion-of-ai-agents-with-noma",
    sourceType: "customer_story", publishedAt: "2026-06-21", volatility: "moderate",
    excerpt: "Kantar describes starting with a scoped evaluation and making continuous AI application security testing a release requirement.",
  }, PROFILE_REVIEW),
  src({
    id: "src-peer-bay-steer", title: "Runtime enforcement", publisher: "Bay",
    url: "https://www.bay.io/agent-runtime-enforcement",
    sourceType: "vendor_marketing", publishedAt: null, volatility: "fast",
    excerpt: "Bay describes simulating policies on session history and allowing, requesting approval for, denying or steering a proposed action. A long-running agent can receive guidance to complete a task within policy.",
  }, PROFILE_REVIEW),
  src({
    id: "src-peer-geordie-inventory", title: "Agent security and operations platform", publisher: "Geordie AI",
    url: "https://geordie.work/product/",
    sourceType: "vendor_marketing", publishedAt: null, volatility: "fast",
    excerpt: "Geordie describes inventorying agents and their connected tools, permissions and system access across code, endpoints, browsers and cloud environments.",
  }, PROFILE_REVIEW),
  src({
    id: "src-peer-geordie-beam", title: "Controls for assistants and desktop agents", publisher: "Geordie AI",
    url: "https://geordie.work/solutions/ai-assistants/",
    sourceType: "vendor_marketing", publishedAt: null, volatility: "fast",
    excerpt: "Geordie describes Beam using the assistant’s configuration and context to redirect a task to an approved connector or wait for a person to confirm an action.",
  }, PROFILE_REVIEW),
  src({
    id: "src-peer-neo-node", title: "How Neo works", publisher: "Neo Security",
    url: "https://www.neo.ai/how-it-works",
    sourceType: "vendor_marketing", publishedAt: null, volatility: "fast",
    excerpt: "Neo demonstrates Node mapping what a coding agent can reach, narrowing an MCP connector to read-only, and requiring approval for or blocking a repository push on the device.",
  }, PROFILE_REVIEW),
  src({
    id: "src-peer-neo-surfaces", title: "Endpoint, SaaS and cloud coverage", publisher: "Neo Security",
    url: "https://www.neo.ai/",
    sourceType: "vendor_marketing", publishedAt: null, volatility: "fast",
    excerpt: "Neo describes personal and corporate account policies and names Cursor Cloud, GitHub Actions and Amazon Bedrock among its hosted environments.",
  }, PROFILE_REVIEW),
  src({
    id: "src-peer-noma-runtime", title: "Agent control plane", publisher: "Noma Security",
    url: "https://noma.security/solutions/agent-control-plane",
    sourceType: "vendor_marketing", publishedAt: null, volatility: "fast",
    excerpt: "Noma describes evaluating the session, acting identity and accessible data before choosing to alert, block, mask data or request a human decision through a supported integration.",
  }, PROFILE_REVIEW),
  src({
    id: "src-peer-zenity-copilot", title: "Microsoft ecosystem coverage by agent", publisher: "Zenity",
    url: "https://zenity.io/press-release/zenity-expands-ai-agent-security-coverage-across-the-microsoft-ecosystem",
    sourceType: "press_release", publishedAt: "2026-11-17", volatility: "moderate",
    excerpt: "Zenity describes inline prevention for the GitHub Copilot coding agent in GitHub Enterprise, limited inline prevention for supported Copilot Studio agents, and telemetry and findings for Microsoft Copilot Cowork.",
  }, PROFILE_REVIEW),
  src({
    id: "src-peer-guardian-platform", title: "Availability of Guardian and its AI controls", publisher: "CrowdStrike",
    url: "https://ir.crowdstrike.com/news-releases/news-release-details/crowdstrike-delivers-ai-security-and-safety-enterprise/",
    sourceType: "press_release", publishedAt: "2026-11-03", volatility: "moderate",
    excerpt: "CrowdStrike reports Guardian has been generally available since September 2026 and includes its generally available AI Gateway. Its November update places endpoint network inspection at general availability for Windows and early access for Mac.",
  }, PROFILE_REVIEW),
  src({
    id: "src-peer-cortex-packaging", title: "Cortex Agentic Endpoint Security technical brief", publisher: "Palo Alto Networks",
    url: "https://www.paloaltonetworks.com/resources/techbriefs/cortex-agentic-endpoint-security",
    sourceType: "vendor_marketing", publishedAt: null, volatility: "fast",
    excerpt: "Palo Alto Networks describes Cortex AES as a standalone endpoint offering and an integrated module within Cortex XDR and Prisma AIRS.",
  }, PROFILE_REVIEW),
  src({
    id: "src-peer-prompt-agentcore", title: "Prompt Security guardrails for Amazon Bedrock AgentCore", publisher: "SentinelOne",
    url: "https://www.sentinelone.com/press/sentinelone-brings-ai-security-guardrails-to-agents-on-amazon-bedrock-agentcore/",
    sourceType: "press_release", publishedAt: "2026-12-01", volatility: "moderate",
    excerpt: "SentinelOne says Prompt Security supplies detection results through third-party guardrails in Amazon Bedrock AgentCore. AWS Policy in AgentCore makes the allow or deny decision for selected actions.",
  }, PROFILE_REVIEW),
  src({
    id: "src-peer-adr-launch", title: "Singularity Agentic Detection and Response launch", publisher: "SentinelOne",
    url: "https://www.sentinelone.com/press/sentinelone-launches-singularity-agentic-detection-and-response-to-stop-rogue-and-malicious-ai-agents-at-machine-speed/",
    sourceType: "press_release", publishedAt: "2026-10-21", volatility: "moderate",
    excerpt: "SentinelOne introduced Singularity ADR in early access with an inventory of agents and MCP servers, execution policies and Storyline attribution from a user request through a tool to an endpoint action.",
  }, PROFILE_REVIEW),
  src({
    id: "src-peer-zenity-agreement", title: "Agreement to acquire Zenity", publisher: "F5",
    url: "https://www.f5.com/company/news/press-releases/f5-to-acquire-ai-agent-security-leader-zenity",
    sourceType: "press_release", publishedAt: "2026-12-03", volatility: "moderate",
    excerpt: "F5 announced an agreement to acquire Zenity for approximately $700 million, subject to regulatory approvals and closing conditions. F5 expected closing in its second fiscal quarter of 2027.",
  }, PROFILE_REVIEW),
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
    observedAt: source.retrievedAt, effectiveFrom: null, effectiveTo: null, confidence,
    verificationStatus: source.sourceType === "news" || source.sourceType === "review" ? "needs_review" : "vendor_published",
    lastCheckedAt: source.retrievedAt, conflictsWith: [], notes,
  };
}

export const aiAgentPeerClaims: Claim[] = [
  claim("claim-peer-geordie-owkin", "In a Geordie case study, Owkin describes discovering previously untracked agents during its proof of concept.",
    "product", "geordie-platform", s["src-peer-geordie-owkin"], "Vendor-hosted customer account of discovery. The reported exposure estimate is modeled risk."),
  claim("claim-peer-noma-kantar", "Noma reports that Kantar introduced continuous AI application testing as a release gate after a scoped evaluation.",
    "vendor", "noma", s["src-peer-noma-kantar"], "Customer evidence for application testing. It does not establish runtime blocking for endpoint agents."),
  claim(
    "claim-peer-bay-steer", "Bay describes simulating policies on session history and allowing, requesting approval for, denying or steering a proposed action. A long-running agent can receive guidance to complete a task within policy.",
    "product", "bay-platform", s["src-peer-bay-steer"],
    "Which actions can be steered depends on the runtime. Verify the final task outcome and decision record.", "medium", "cap-agent-preexec-control",
  ),
  claim(
    "claim-peer-geordie-inventory", "Geordie describes inventorying agents and their connected tools, permissions and system access across code, endpoints, browsers and cloud environments.",
    "product", "geordie-platform", s["src-peer-geordie-inventory"],
    "Discovery scope depends on connected sources and installed sensors.", "medium", "cap-agent-asset-inventory",
  ),
  claim(
    "claim-peer-geordie-beam", "Geordie describes Beam using the assistant’s configuration and context to redirect a task to an approved connector or wait for a person to confirm an action.",
    "product", "geordie-platform", s["src-peer-geordie-beam"],
    "Distinguish guidance from a mandatory control in each supported runtime.",
  ),
  claim(
    "claim-peer-neo-node", "Neo demonstrates Node mapping what a coding agent can reach, narrowing an MCP connector to read-only, and requiring approval for or blocking a repository push on the device.",
    "product", "neo-platform", s["src-peer-neo-node"],
    "The walkthrough illustrates a supported agent and action. Coverage for a different runtime needs its own evaluation.", "medium", "cap-agent-preexec-control",
  ),
  claim(
    "claim-peer-neo-surfaces", "Neo describes personal and corporate account policies and names Cursor Cloud, GitHub Actions and Amazon Bedrock among its hosted environments.",
    "product", "neo-platform", s["src-peer-neo-surfaces"],
    "The page names environments without a per-action support matrix.",
  ),
  claim(
    "claim-peer-noma-runtime", "Noma describes evaluating the session, acting identity and accessible data before choosing to alert, block, mask data or request a human decision through a supported integration.",
    "product", "noma-platform", s["src-peer-noma-runtime"],
    "Confirm the exact hook, gateway or API when a local session continues in a hosted runtime.", "medium", "cap-agent-session-context",
  ),
  claim(
    "claim-peer-zenity-copilot", "Zenity describes inline prevention for the GitHub Copilot coding agent in GitHub Enterprise, limited inline prevention for supported Copilot Studio agents, and telemetry and findings for Microsoft Copilot Cowork.",
    "product", "zenity-platform", s["src-peer-zenity-copilot"],
    "These products have distinct integration paths. Evidence for one does not establish prevention on the others.",
  ),
  claim(
    "claim-peer-guardian-platform", "CrowdStrike reports Guardian has been generally available since September 2026 and includes its generally available AI Gateway. Its November update places endpoint network inspection at general availability for Windows and early access for Mac.",
    "product", "crowdstrike-falcon-guardian", s["src-peer-guardian-platform"],
    "Guardian's gateway kill switch and broader cloud expansion have different coverage and release status.",
  ),
  claim(
    "claim-peer-cortex-packaging", "Palo Alto Networks describes Cortex AES as a standalone endpoint offering and an integrated module within Cortex XDR and Prisma AIRS.",
    "product", "palo-alto-koi", s["src-peer-cortex-packaging"],
    "Confirm what the buyer has licensed and deployed before comparing with a separate platform.",
  ),
  claim(
    "claim-peer-prompt-agentcore", "SentinelOne says Prompt Security supplies detection results through third-party guardrails in Amazon Bedrock AgentCore. AWS Policy in AgentCore makes the allow or deny decision for selected actions.",
    "product", "sentinelone-prompt-security", s["src-peer-prompt-agentcore"],
    "The decision is scoped to configured AgentCore actions. This source does not establish equivalent interception on an employee device.",
  ),
  claim(
    "claim-peer-adr-launch", "SentinelOne introduced Singularity ADR in early access with an inventory of agents and MCP servers, execution policies and Storyline attribution from a user request through a tool to an endpoint action.",
    "product", "sentinelone-singularity-adr", s["src-peer-adr-launch"],
    "ADR is a separate offering from Prompt Security. Confirm current production access and eligible operating systems.", "medium", "cap-agent-asset-inventory",
  ),
  claim(
    "claim-peer-zenity-agreement", "F5 announced an agreement to acquire Zenity for approximately $700 million, subject to regulatory approvals and closing conditions. F5 expected closing in its second fiscal quarter of 2027.",
    "vendor", "zenity", s["src-peer-zenity-agreement"],
    "An agreement does not establish closing, shared licensing or delivery of a combined platform.",
  ),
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
    id: "evt-peer-f5-zenity-agreement", vendorId: "zenity", kind: "acquisition", date: "2026-12-03",
    title: "F5 signs agreement to acquire Zenity",
    summary: "F5 announced an approximately $700 million agreement, subject to approvals and customary closing conditions. Expected close is F5 fiscal Q2 2027.",
    sourceId: "src-peer-zenity-agreement",
  },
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
