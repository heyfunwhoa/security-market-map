import type { Claim, Product, Source, Vendor } from "../schema";

// AI agent security profiles filling catalog gaps, 2026-12-07. Research candidates only.
// New vendors: Tego AI, Ovalix, Raven. New products under existing vendors: Rubrik (ecosystem.ts)
// and Silverfort (market.ts); those vendor records are left unchanged.
// Already profiled elsewhere and not duplicated here: Zenity, Straiker, NeuralTrust, Island, Koi,
// CrowdStrike Falcon Guardian, Backslash, Knostic, Harmonic, SentinelOne (Prompt Security).
// Third-party directories group these with other agentic AI security tools. A shared label does not
// make them direct competitors. See docs/market-research/ai-agent-security-gap-profiles-2026-12.md.

const CHECKED = "2026-12-07";

type V = Omit<Vendor, "verificationStatus" | "formerNames" | "identityScopes"> & {
  identityScopes?: Vendor["identityScopes"];
};
const vendor = (v: V): Vendor => ({
  formerNames: [],
  identityScopes: ["agent"],
  verificationStatus: "research_candidate",
  ...v,
});

export const agentGapVendors: Vendor[] = [
  vendor({
    id: "tego-ai",
    slug: "tego-ai",
    name: "Tego AI",
    website: "https://tego.ai/",
    positioning:
      "Israeli company founded July 2025 that calls its product a runtime layer for governing AI agents: it maps sanctioned and shadow agents, builds a purpose profile for each one, and limits each agent's access to the task at hand, blocking a step that drifts before it runs.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["agent-identity", "ai-governance"],
    openQuestions: [
      "Founding date, founders and a Sept 2025 seed come from startup directories, not a Tego page. Seed amount not stated.",
      "Deployment model (endpoint, gateway, API connectors) is not stated on tego.ai.",
      "AWS Marketplace listing names Bedrock, Claude, Copilot, ChatGPT, Cursor and MCP; tego.ai itself shows only Copilot Studio.",
    ],
  }),
  vendor({
    id: "ovalix",
    slug: "ovalix",
    name: "Ovalix",
    website: "https://www.ovalix.ai/",
    positioning:
      "AI security and governance company covering public GenAI tools, homegrown AI apps, coding agents and autonomous agents. Its autonomous-AI product says it maps agent decisions, enforces guardrails and blocks invalid or malicious actions.",
    primaryCategoryIds: ["ai-governance"],
    adjacentCategoryIds: ["agentic-runtime", "ai-data-security", "mcp-security", "ai-coding-assistant-security"],
    identityScopes: ["human", "agent"],
    openQuestions: [
      "Israel headquarters and 2023 founding come from a directory (CybersecTools), not an Ovalix page.",
      "Funding and investors not found.",
      "The endpoint inventory of AI apps, coding agents, MCP servers and skills comes from a third-party profile (NHIMG); Ovalix's own page does not state deployment.",
    ],
  }),
  vendor({
    id: "raven-io",
    slug: "raven-io",
    name: "Raven",
    website: "https://www.raven.io/",
    positioning:
      "Palo Alto company founded 2023 that protects cloud-native applications at runtime, blocking exploits from how code actually executes in production. A Runtime AI-Agents module finds agents running inside production applications, monitors their behavior and can block unsafe actions.",
    primaryCategoryIds: ["app-runtime"],
    adjacentCategoryIds: ["agentic-runtime", "sca", "cnapp"],
    openQuestions: [
      "Website raven.io taken from coverage that names the company RAVEN.IO; site not read in this batch.",
      "eBPF sensor deployment comes from a third-party profile (NHIMG), not a Raven page.",
      "AI agent coverage is for agents inside the customer's production applications, not employee endpoints.",
    ],
  }),
];

type P = Omit<Product, "useCaseIds" | "identityScopes"> &
  Partial<Pick<Product, "useCaseIds" | "identityScopes">>;
const product = (p: P): Product => ({
  useCaseIds: ["uc-agent"],
  identityScopes: ["agent"],
  ...p,
});

export const agentGapProducts: Product[] = [
  product({
    id: "tego-platform",
    slug: "tego-platform",
    vendorId: "tego-ai",
    name: "Tego Agent Access Control platform",
    positioning:
      "Discover (Sprawl Map of sanctioned and shadow agents with tools, permissions and risk posture), Understand (a Purpose Profile per agent compared with what it actually does) and Control (Scope Enforcement that limits access to the current task and blocks drifting steps before they run).",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["agent-identity", "ai-governance"],
    deployment: ["unknown"],
    availability: "generally_available",
    availabilityNote:
      "Sold on AWS Marketplace under contract units as of 2026-12-07; a unit is not defined there. Deployment not stated.",
    officialUrl: "https://tego.ai/",
  }),
  product({
    id: "ovalix-ai-agents",
    slug: "ovalix-ai-agents",
    vendorId: "ovalix",
    name: "Ovalix autonomous AI agents security",
    positioning:
      "Maps autonomous agent decisions, enforces guardrails against excessive agency, prevents data leakage, and blocks prompt injection and invalid or malicious actions. Separate Ovalix pages cover coding agents, homegrown AI apps and public AI apps.",
    primaryCategoryIds: ["ai-governance"],
    adjacentCategoryIds: ["agentic-runtime", "ai-data-security"],
    identityScopes: ["human", "agent"],
    useCaseIds: ["uc-agent", "uc-agentic-endpoint"],
    deployment: ["unknown"],
    availability: "generally_available",
    availabilityNote:
      "Product page live 2026-12-07; whether blocking happens before an action runs, and which agent platforms are covered, are not stated.",
    officialUrl: "https://www.ovalix.ai/product/autonomous-ai",
  }),
  product({
    id: "raven-runtime-ai-agents",
    slug: "raven-runtime-ai-agents",
    vendorId: "raven-io",
    name: "Raven Runtime AI-Agents",
    positioning:
      "Module of Raven's runtime application security platform that discovers AI agents running in production applications, monitors them for risky behavior, can block unsafe actions, and traces each agent to its owner, code changes and authors.",
    primaryCategoryIds: ["app-runtime"],
    adjacentCategoryIds: ["agentic-runtime"],
    deployment: ["saas"],
    availability: "generally_available",
    availabilityNote:
      "Described at launch from stealth, Mar 2026. Deployment recorded as SaaS with an in-environment sensor per a third-party profile; not confirmed on a Raven page.",
    officialUrl: "https://www.securityweek.com/raven-emerges-from-stealth-with-20-million-in-funding/",
  }),
  product({
    id: "rubrik-agent-cloud",
    slug: "rubrik-agent-cloud",
    vendorId: "rubrik",
    name: "Rubrik Agent Cloud",
    positioning:
      "Agent operations platform: discovers agents built on platforms such as OpenAI, Copilot Studio and Bedrock, governs their behavior in real time, and undoes harmful changes to data and configuration with Agent Rewind, which uses Rubrik's backups. A June 2026 Claude Code and Cowork edition adds codebase snapshots and agent configuration backup.",
    primaryCategoryIds: ["ai-governance"],
    adjacentCategoryIds: ["agentic-runtime", "cyber-recovery"],
    deployment: ["saas"],
    availability: "unknown",
    availabilityNote:
      "Launched 22 Oct 2025; Agent Rewind announced Aug 2025. The Jun 2026 Claude Code release does not say which features are generally available.",
    officialUrl: "https://www.rubrik.com/products/rubrik-agent-cloud",
  }),
  product({
    id: "silverfort-ai-agent-security",
    slug: "silverfort-ai-agent-security",
    vendorId: "silverfort",
    name: "Silverfort AI Agent Security",
    positioning:
      "Treats AI agents as identities: ties each agent to a responsible human, discovers and classifies agents from behavior, and sits inline between the agent and MCP servers (and, since Jun 2026, Copilot Studio tool calls) to allow or deny each request before it reaches the resource.",
    primaryCategoryIds: ["agent-identity"],
    adjacentCategoryIds: ["mcp-security", "itdr", "agentic-runtime"],
    identityScopes: ["human", "agent"],
    deployment: ["unknown"],
    availability: "unknown",
    availabilityNote:
      "Introduced Jun 2025 with a design-partner invitation to Silverfort customers. Copilot Studio integration announced 8 Jun 2026 and reported as early access.",
    officialUrl: "https://www.silverfort.com/ai-agents-security-signup/",
  }),
];

const src = (x: Omit<Source, "canonicalUrl" | "retrievedAt">): Source => ({
  ...x,
  canonicalUrl: x.url,
  retrievedAt: CHECKED,
});

export const agentGapSources: Source[] = [
  src({
    id: "src-gp-tego-site",
    title: "Tego AI — homepage",
    url: "https://tego.ai/",
    publisher: "Tego AI",
    sourceType: "vendor_marketing",
    publishedAt: null,
    volatility: "fast",
    excerpt:
      "Describes a runtime layer with Discover (Sprawl Map), Understand (Purpose Profile) and Control (Scope Enforcement); says it blocks the step that drifts before it executes, with a Copilot Studio demo.",
  }),
  src({
    id: "src-gp-tego-aws",
    title: "AWS Marketplace — Tego Agentic AI Security Platform",
    url: "https://aws.amazon.com/marketplace/pp/prodview-d3fsxn2wqu2mq",
    publisher: "Tego AI via AWS Marketplace",
    sourceType: "vendor_marketing",
    publishedAt: null,
    volatility: "fast",
    excerpt:
      "Calls Tego the Agent Access Control platform, a runtime control plane enforcing one policy across Bedrock, Claude, Copilot, ChatGPT, Cursor and MCP; sold as committed platform units.",
  }),
  src({
    id: "src-gp-tego-snc",
    title: "Startup Nation Central — Tego AI",
    url: "https://finder.startupnationcentral.org/company_page/tego-ai",
    publisher: "Startup Nation Central",
    sourceType: "review",
    publishedAt: null,
    volatility: "moderate",
    excerpt: "Directory lists Tego AI as founded July 2025 by Dan Benger, Itay Rozenman and Tal Melamed, with a seed round.",
  }),
  src({
    id: "src-gp-ovalix-agents",
    title: "Ovalix — Secure autonomous AI agents",
    url: "https://www.ovalix.ai/product/autonomous-ai",
    publisher: "Ovalix",
    sourceType: "vendor_marketing",
    publishedAt: null,
    volatility: "fast",
    excerpt:
      "Product page says Ovalix maps agent decisions, enforces guardrails against excessive agency in real time, prevents data leakage and blocks prompt injection and invalid or malicious actions. No deployment model or named agent platforms.",
  }),
  src({
    id: "src-gp-ovalix-coding",
    title: "Ovalix — Secure AI coding agents",
    url: "https://www.ovalix.ai/product/coding-agents",
    publisher: "Ovalix",
    sourceType: "vendor_marketing",
    publishedAt: null,
    volatility: "fast",
    excerpt: "FAQ says Ovalix monitors coding agents such as GitHub Copilot and Cursor to detect risky interactions and policy violations in real time.",
  }),
  src({
    id: "src-gp-ovalix-nhimg",
    title: "NHIMG — Understanding Ovalix",
    url: "https://nhimg.org/understanding-ovalix",
    publisher: "Non-Human Identity Management Group",
    sourceType: "review",
    publishedAt: null,
    volatility: "moderate",
    excerpt:
      "Third-party profile says Ovalix builds an inventory on employee devices of AI apps, coding agents, MCP servers and agent skills, and tracks their activity over time.",
  }),
  src({
    id: "src-gp-ovalix-cst",
    title: "CybersecTools — Ovalix company page",
    url: "https://cybersectools.com/companies/ovalix",
    publisher: "CybersecTools",
    sourceType: "review",
    publishedAt: null,
    volatility: "moderate",
    excerpt: "Directory lists Ovalix as headquartered in Israel, founded 2023, with AI Agents and Public AI Apps Security products.",
  }),
  src({
    id: "src-gp-raven-securityweek",
    title: "SecurityWeek — Raven emerges from stealth with $20 million in funding",
    url: "https://www.securityweek.com/raven-emerges-from-stealth-with-20-million-in-funding/",
    publisher: "SecurityWeek",
    sourceType: "news",
    publishedAt: "2026-03-19",
    volatility: "stable",
    excerpt:
      "$20M combined seed (led by Norwest) and post-seed (led by Elron Ventures), with SentinelOne among participants; Palo Alto-based, founded 2023; finds AI agents in production, monitors risky behavior, can block unsafe actions and shows owners, code changes and authors.",
  }),
  src({
    id: "src-gp-raven-nhimg",
    title: "NHIMG — Understanding Raven",
    url: "https://nhimg.org/understanding-raven",
    publisher: "Non-Human Identity Management Group",
    sourceType: "review",
    publishedAt: null,
    volatility: "moderate",
    excerpt:
      "Third-party profile lists an eBPF-based sensor inside the customer environment with no code changes, and a Runtime AI-Agents module for agent discovery, monitoring and policy control alongside Runtime SCA and Runtime Gatekeeper.",
  }),
  src({
    id: "src-gp-rubrik-rac-launch",
    title: "Rubrik — New Rubrik Agent Cloud accelerates trusted enterprise AI agent deployments",
    url: "https://www.rubrik.com/company/newsroom/press-releases/25/new-rubrik-agent-cloud-accelerates-trusted-enterprise-ai-agent-deployments",
    publisher: "Rubrik",
    sourceType: "press_release",
    publishedAt: "2025-10-22",
    volatility: "stable",
    excerpt:
      "Launches Rubrik Agent Cloud to monitor, govern and remediate agents; discovers agents built on OpenAI, Microsoft Copilot Studio and Amazon Bedrock; Agent Rewind (announced Aug 2025) rolls back destructive actions.",
  }),
  src({
    id: "src-gp-rubrik-rewind",
    title: "Business Wire — Rubrik unveils Agent Rewind for when AI agents go awry",
    url: "https://www.businesswire.com/news/home/20250812418116/en",
    publisher: "Rubrik via Business Wire",
    sourceType: "press_release",
    publishedAt: "2025-08-12",
    volatility: "stable",
    excerpt: "Agent Rewind launches after the close of Rubrik's Predibase acquisition, making agent actions auditable and reversible using immutable snapshots.",
  }),
  src({
    id: "src-gp-rubrik-claude",
    title: "Rubrik — Rubrik launches Rubrik Agent Cloud for Anthropic's Claude Code",
    url: "https://www.rubrik.com/company/newsroom/press-releases/26/rubrik-launches-rubrik-agent-cloud-for-anthropics-claude-code",
    publisher: "Rubrik",
    sourceType: "press_release",
    publishedAt: "2026-06-09",
    volatility: "stable",
    excerpt:
      "Edition for Claude Code and Cowork adds a Semantic AI Governance Engine, agent inventory, Agent Rewind, immutable GitHub and Azure DevOps snapshots and backup of agent configuration; the release does not state GA status.",
  }),
  src({
    id: "src-gp-silverfort-mssp",
    title: "MSSP Alert — Silverfort targets identity risks with new AI Agent Security for MCP",
    url: "https://www.msspalert.com/news/silverfort-targets-identity-risks-with-new-ai-agent-security-for-mcp",
    publisher: "MSSP Alert",
    sourceType: "news",
    publishedAt: null,
    volatility: "stable",
    excerpt:
      "CTO Yaron Kassner describes attaching each agent to a human and sitting inline between the agent and the MCP server so every call is analyzed, logged and granted or denied.",
  }),
  src({
    id: "src-gp-silverfort-copilot",
    title: "Silverfort — Integrates AI agent identity control for Microsoft Copilot Studio",
    url: "https://www.silverfort.com/?p=16756",
    publisher: "Silverfort",
    sourceType: "press_release",
    publishedAt: "2026-06-08",
    volatility: "stable",
    excerpt:
      "Silverfort evaluates each Copilot Studio agent tool or function request in real time and returns a decision before the action executes.",
  }),
  src({
    id: "src-gp-silverfort-s1",
    title: "SentinelOne — Silverfort and SentinelOne form strategic alliance to secure identities in the AI era",
    url: "https://www.sentinelone.com/nl/press/silverfort-and-sentinelone-form-strategic-alliance-to-secure-identities-in-the-ai-era/",
    publisher: "SentinelOne",
    sourceType: "press_release",
    publishedAt: "2026-04-21",
    volatility: "stable",
    excerpt: "Partnership to secure human, AI agent and non-human identities by joining Silverfort runtime identity enforcement with SentinelOne Singularity.",
  }),
];

const s = Object.fromEntries(agentGapSources.map((x) => [x.id, x])) as Record<string, Source>;

function claim(
  id: string,
  statement: string,
  subjectId: string,
  source: Source,
  notes: string,
  confidence: Claim["confidence"] = "medium",
  subjectType: Claim["subjectType"] = "vendor",
  capabilityId: string | null = null,
): Claim {
  return {
    id,
    statement,
    subjectType,
    subjectId,
    capabilityId,
    polarity: "asserts",
    sourceId: source.id,
    sourceUrl: source.url,
    sourceType: source.sourceType,
    publishedAt: source.publishedAt,
    observedAt: CHECKED,
    effectiveFrom: null,
    effectiveTo: null,
    confidence,
    verificationStatus:
      source.sourceType === "news" || source.sourceType === "review" ? "needs_review" : "vendor_published",
    lastCheckedAt: CHECKED,
    conflictsWith: [],
    notes,
  };
}

const productClaim = (
  id: string,
  statement: string,
  subjectId: string,
  capabilityId: string | null,
  source: Source,
  notes: string,
): Claim => claim(id, statement, subjectId, source, notes, "low", "product", capabilityId);

export const agentGapClaims: Claim[] = [
  claim(
    "claim-gp-tego-founded",
    "Startup Nation Central lists Tego AI as founded in July 2025 by Dan Benger, Itay Rozenman and Tal Melamed.",
    "tego-ai",
    s["src-gp-tego-snc"],
    "Directory entry; seed amount not stated.",
  ),
  claim(
    "claim-gp-tego-platforms",
    "Tego's AWS Marketplace listing says it enforces one policy across agents on Amazon Bedrock, Claude, Copilot, ChatGPT, Cursor and MCP.",
    "tego-ai",
    s["src-gp-tego-aws"],
    "Vendor listing; tego.ai shows only Copilot Studio.",
  ),
  claim(
    "claim-gp-ovalix-hq",
    "CybersecTools lists Ovalix as headquartered in Israel and founded in 2023.",
    "ovalix",
    s["src-gp-ovalix-cst"],
    "Directory entry.",
    "low",
  ),
  claim(
    "claim-gp-raven-funding",
    "Raven emerged from stealth in Mar 2026 with $20M in seed and post-seed funding led by Norwest and Elron Ventures.",
    "raven-io",
    s["src-gp-raven-securityweek"],
    "News coverage; SentinelOne is listed among participants.",
    "high",
  ),
  claim(
    "claim-gp-silverfort-s1-alliance",
    "Silverfort and SentinelOne announced a strategic partnership on 21 Apr 2026 to secure human, AI agent and non-human identities.",
    "silverfort",
    s["src-gp-silverfort-s1"],
    "Press release on SentinelOne's site.",
    "high",
  ),
  claim(
    "claim-gp-rubrik-rewind-predibase",
    "Rubrik launched Agent Rewind in Aug 2025 after closing its acquisition of Predibase.",
    "rubrik",
    s["src-gp-rubrik-rewind"],
    "Company press release.",
    "high",
  ),
];

export const agentGapProductClaims: Claim[] = [
  productClaim(
    "claim-gpp-tego-preexec",
    "Tego says Scope Enforcement limits an agent's access to its current task and blocks a step that drifts from its purpose before it executes.",
    "tego-platform",
    "cap-agent-preexec-control",
    s["src-gp-tego-site"],
    "Vendor homepage; enforcement point not stated.",
  ),
  productClaim(
    "claim-gpp-tego-inventory",
    "Tego's Sprawl Map lists sanctioned and shadow agents with type, configuration, tools, permissions, users and risk posture.",
    "tego-platform",
    "cap-agent-inventory",
    s["src-gp-tego-site"],
    "Vendor homepage.",
  ),
  productClaim(
    "claim-gpp-ovalix-block",
    "Ovalix says it enforces guardrails on autonomous agents and blocks invalid and malicious actions.",
    "ovalix-ai-agents",
    "cap-agent-decision",
    s["src-gp-ovalix-agents"],
    "Vendor page does not say whether blocking happens before the action runs.",
  ),
  productClaim(
    "claim-gpp-ovalix-coding",
    "Ovalix says it monitors coding agents such as GitHub Copilot and Cursor for risky interactions and policy violations in real time.",
    "ovalix-ai-agents",
    null,
    s["src-gp-ovalix-coding"],
    "Vendor FAQ; monitoring, not stated as blocking.",
  ),
  productClaim(
    "claim-gpp-ovalix-endpoint-inventory",
    "NHIMG reports that Ovalix inventories AI apps, coding agents, MCP servers and agent skills on employee devices and tracks their activity.",
    "ovalix-ai-agents",
    "cap-agent-asset-inventory",
    s["src-gp-ovalix-nhimg"],
    "Third-party profile.",
  ),
  productClaim(
    "claim-gpp-raven-agents",
    "SecurityWeek reports that Raven finds AI agents running in production, monitors them for risky behavior, can block unsafe actions and shows each agent's owners, code changes and authors.",
    "raven-runtime-ai-agents",
    "cap-agent-inventory",
    s["src-gp-raven-securityweek"],
    "Vendor description in news; production application agents, not endpoint agents.",
  ),
  productClaim(
    "claim-gpp-raven-ebpf",
    "NHIMG reports that Raven deploys an eBPF-based sensor inside the customer environment without code changes.",
    "raven-runtime-ai-agents",
    null,
    s["src-gp-raven-nhimg"],
    "Third-party profile.",
  ),
  productClaim(
    "claim-gpp-rubrik-discovery",
    "Rubrik says Agent Cloud discovers agents built on platforms such as OpenAI, Microsoft Copilot Studio and Amazon Bedrock.",
    "rubrik-agent-cloud",
    "cap-agent-inventory",
    s["src-gp-rubrik-rac-launch"],
    "Company press release, Oct 2025.",
  ),
  productClaim(
    "claim-gpp-rubrik-rewind",
    "Rubrik says Agent Rewind reverses unintended agent changes to data and configuration using immutable snapshots.",
    "rubrik-agent-cloud",
    "cap-agent-action-audit",
    s["src-gp-rubrik-rewind"],
    "Recovery after the action, not prevention before it.",
  ),
  productClaim(
    "claim-gpp-rubrik-claude",
    "Rubrik's Claude Code and Cowork edition adds immutable GitHub and Azure DevOps snapshots and backup of agent configuration such as prompts, tool permissions, skills and CLAUDE.md.",
    "rubrik-agent-cloud",
    null,
    s["src-gp-rubrik-claude"],
    "Company press release, Jun 2026; GA status not stated.",
  ),
  productClaim(
    "claim-gpp-silverfort-mcp-inline",
    "Silverfort says AI Agent Security sits inline between the agent and the MCP server and grants or denies each call.",
    "silverfort-ai-agent-security",
    "cap-agent-preexec-control",
    s["src-gp-silverfort-mssp"],
    "CTO quote in news; applies to MCP traffic.",
  ),
  productClaim(
    "claim-gpp-silverfort-copilot",
    "Silverfort says it evaluates each Copilot Studio agent tool or function request and returns a decision before the action executes.",
    "silverfort-ai-agent-security",
    "cap-agent-preexec-control",
    s["src-gp-silverfort-copilot"],
    "Company press release, Jun 2026; early access per coverage.",
  ),
];
