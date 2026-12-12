import type { Claim, Product, Source, Vendor } from "../schema";

// Agentic endpoint security, directory batch, 2026-12-07. Research candidates only.
// Sourced mainly from CybersecTools product pages and Mandos company pages, plus news where found.
// New vendors: Airlock Digital, Autonomous Security (formerly MCPTotal), Canyon Road, PointGuard AI,
// MagicMirror Security, Anomity, Certiv, Agen.co, Agentic Fabriq, Akto, Unbound, and Daylight (an AI-run MDR
// service, not an endpoint agent product). New products under existing vendors: Endor Labs, OX Security.
// Ent already has vendor and product records in agentic-endpoint.ts; this file only adds sources and claims for it.
// CybersecTools pages are directory summaries, recorded as sourceType "review" and needs_review. Their terms
// allow use with a visible source link and forbid model training; excerpts here are short paraphrases.
// Sharing a directory category does not make these direct competitors.
// See docs/market-research/agentic-endpoint-directory-batch-2026-12.md.

const CHECKED = "2026-12-07";

type V = Omit<Vendor, "verificationStatus" | "formerNames" | "identityScopes"> & {
  identityScopes?: Vendor["identityScopes"];
  formerNames?: Vendor["formerNames"];
};
const vendor = (v: V): Vendor => ({
  formerNames: [],
  identityScopes: ["agent"],
  verificationStatus: "research_candidate",
  ...v,
});

const CST_NOTE = "Profile sourced from a CybersecTools directory page; not checked against the vendor's own site.";

export const endpointDirVendors: Vendor[] = [
  vendor({
    id: "airlock-digital",
    slug: "airlock-digital",
    name: "Airlock Digital",
    website: "https://www.airlockdigital.com/",
    positioning:
      "Adelaide, Australia application allowlisting vendor that extends its deny-by-default endpoint control to AI agents. Its Agentic Control capability uses the existing Airlock Enforcement Agent to evaluate an agent's proposed commands before they run and returns the policy decision to the agent (Agentic Steering).",
    primaryCategoryIds: ["endpoint-control"],
    adjacentCategoryIds: ["agentic-runtime", "ai-governance"],
    openQuestions: ["Checked against the vendor's own pages 2026-12-07; see vendor-verification-2026-12.ts.", "Founding year and funding not stated on the vendor site."],
  }),
  vendor({
    id: "autonomous-security",
    slug: "autonomous-security",
    name: "Autonomous Security",
    formerNames: ["MCPTotal"],
    website: "https://a16y.ai/",
    positioning:
      "New York company founded in 2025 as MCPTotal and renamed Autonomous Security. Native endpoint agent for macOS, Windows and Linux (one-command or MDM install) inventories AI agents, skills, plugins and MCP servers and blocks dangerous commands before they run where the agent exposes hooks; also a browser extension, MCP gateway with sandboxed hosted MCP servers and a token vault, and AI SaaS compliance-API connectors.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["endpoint-control", "mcp-security", "ai-coding-assistant-security", "secrets-management"],
    openQuestions: ["Checked against the vendor's own pages 2026-12-07; see vendor-verification-2026-12.ts.", "Funding not stated on the vendor site.", "New policies start off or in monitor mode; blocking begins when a policy is set to enforce."],
    facts: [{"label": "Headquarters", "value": "New York, United States", "sourceId": "src-vf-a16y-about"}, {"label": "Founded", "value": "2025 (as MCPTotal)", "sourceId": "src-vf-a16y-about"}],
  }),
  vendor({
    id: "canyon-road",
    slug: "canyon-road",
    name: "Canyon Road",
    website: "https://www.canyonroad.ai/",
    positioning:
      "Execution-layer security for AI tools. Its Beacon endpoint agent for macOS and Windows attributes network, shell and file actions to the AI tool that caused them and can block or ask for approval; AgentSH covers unattended agents and Watchtower is the control plane.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["endpoint-control", "mcp-security"],
    openQuestions: ["Checked against the vendor's own pages 2026-12-07; see vendor-verification-2026-12.ts.", "Headquarters, founding year and funding not stated on the vendor site."],
  }),
  vendor({
    id: "pointguard-ai",
    slug: "pointguard-ai",
    name: "PointGuard AI",
    website: "https://www.pointguardai.com/",
    positioning:
      "San Jose, California AI security vendor founded in 2022. Its Agentic Endpoint Security product finds coding agents, AI browsers, computer-use agents, desktop AI apps, local models and MCP servers on employee devices (macOS, Windows, Linux) and evaluates proposed commands, API requests and file changes before they execute. Deployed through Intune, Jamf, Kandji or a browser plugin.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["endpoint-control", "mcp-security", "ai-governance"],
    openQuestions: ["Checked against the vendor's own pages 2026-12-07; see vendor-verification-2026-12.ts.", "Funding not stated on the vendor site."],
    facts: [{"label": "Headquarters", "value": "San Jose, California, United States", "sourceId": "src-vf-pointguard-about"}, {"label": "Founded", "value": "2022", "sourceId": "src-vf-pointguard-about"}],
  }),
  vendor({
    id: "magicmirror-security",
    slug: "magicmirror-security",
    name: "MagicMirror Security",
    website: "https://www.magicmirrorsecurity.com/",
    positioning:
      "Irvine, California company founded in 2024. MagicMirror for Agents is a single on-device service (Marv) with hooks, an API proxy, an MCP proxy and a browser extension that classify and policy-check AI actions locally before they execute, with redaction of sensitive data.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["ai-data-security", "mcp-security", "dlp"],
    identityScopes: ["human", "agent"],
    openQuestions: ["Checked against the vendor's own pages 2026-12-07; see vendor-verification-2026-12.ts.", "Funding not stated.", "Vendor says synchronous coding-agent hooks fail open if the daemon is unreachable; clipboard movement is detected, not prevented; cloud-hosted agents are out of scope."],
    facts: [{"label": "Headquarters", "value": "Irvine, California, United States", "sourceId": "src-vf-magicmirror-about"}, {"label": "Founded", "value": "2024", "sourceId": "src-vf-magicmirror-about"}],
  }),
  vendor({
    id: "anomity",
    slug: "anomity",
    name: "Anomity",
    website: "https://anomity.ai/",
    positioning:
      "Discovers AI usage across managed endpoints, browsers and cloud tenants, and enforces policy on agent tool calls through agent hook interfaces (for example Claude Code PreToolUse), allowing or denying each call before it runs.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["endpoint-control", "mcp-security", "enterprise-browser", "ai-governance"],
    identityScopes: ["human", "agent"],
    openQuestions: ["Checked against the vendor's own pages 2026-12-07; see vendor-verification-2026-12.ts.", "The endpoint sensor discovers and reports only; blocking happens at the agent hook handler, so it covers agents that expose hooks.", "Headquarters, founding year and funding not stated on the vendor site."],
  }),
  vendor({
    id: "certiv",
    slug: "certiv",
    name: "Certiv",
    website: "https://certiv.ai/",
    positioning:
      "Seattle company that came out of stealth in March 2026 with a $4.2M pre-seed. Certiv Scout, a lightweight endpoint agent deployed through MDM or directly, discovers agents and watches whole sessions; the Policy Engine stops risky actions before they execute based on intent.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["endpoint-control", "mcp-security", "agent-observability"],
    openQuestions: ["Checked against the vendor's own pages 2026-12-07; see vendor-verification-2026-12.ts.", "Vendor says Scout fails open by default and needs one reboot, with no kernel extensions."],
    facts: [{"label": "Headquarters", "value": "Seattle, United States", "sourceId": "src-vf-certiv-launch"}, {"label": "Funding", "value": "$4.2M pre-seed, Mar 2026", "sourceId": "src-vf-certiv-launch"}],
  }),
  vendor({
    id: "daylight-security",
    slug: "daylight-security",
    name: "Daylight",
    website: "https://daylight.ai/",
    positioning:
      "AI-run managed detection and response: AI agents tailored to each customer handle routine monitoring, triage and investigation, with security engineers overseeing decisions. Extends MDR coverage to AI systems such as agents, MCP servers and LLM activity rather than selling a separate agent-control product.",
    primaryCategoryIds: ["mdr"],
    adjacentCategoryIds: ["agentic-runtime", "siem"],
    identityScopes: ["human", "agent"],
    openQuestions: [
      "Headquarters conflict: New York in Series B coverage; Tel Aviv in Sacra.",
      "Total funding reported as $120M after the $80M Series B; earlier rounds were a $7M seed and a $33M Series A.",
      "Not an endpoint agent product. Customers connect their existing EDR (CrowdStrike, SentinelOne) per Sacra.",
    ],
    facts: [{"label": "Funding", "value": "$80M Series B led by Goldman Sachs Alternatives, Nov 2026; $120M total", "sourceId": "src-ed-daylight-series-b"}, {"label": "Headquarters", "value": "New York per Series B coverage; Tel Aviv per Sacra", "sourceId": "src-ed-daylight-series-b"}],
  }),
  vendor({
    id: "agen-co",
    slug: "agen-co",
    name: "Agen.co",
    website: "https://agen.co/",
    positioning:
      "Tel Aviv company with a US presence, founded 2019. Agen.co's gateway discovers, brokers and audits agents; AgenShield is an on-device agent that decides every agent tool call before it runs, under the same policy plane.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["agent-identity", "endpoint-control", "ai-data-security", "mcp-security"],
    identityScopes: ["human", "agent"],
    openQuestions: ["Checked against the vendor's own pages 2026-12-07; see vendor-verification-2026-12.ts.", "Funding not stated on the vendor site."],
    facts: [{"label": "Headquarters", "value": "Tel Aviv, Israel (with US presence)", "sourceId": "src-vf-agen-company"}, {"label": "Founded", "value": "2019", "sourceId": "src-vf-agen-company"}],
  }),
  vendor({
    id: "agentic-fabriq",
    slug: "agentic-fabriq",
    name: "Agentic Fabriq",
    website: "https://www.agenticfabriq.com/",
    positioning:
      "Brokered access control for AI agents. For coding agents on developer machines, it ties each session to a named developer through OAuth, keeps provider credentials in a vault and injects them server-side, and logs every call.",
    primaryCategoryIds: ["agent-identity"],
    adjacentCategoryIds: ["agentic-runtime", "secrets-management", "ai-coding-assistant-security"],
    identityScopes: ["human", "agent"],
    openQuestions: [CST_NOTE, "Control is at the broker, not an on-device sensor; agents that use local credentials outside the broker are not covered per the listing's framing."],
  }),
  vendor({
    id: "akto",
    slug: "akto",
    name: "Akto",
    website: "https://www.akto.io/",
    positioning:
      "API and AI security vendor. Its Atlas product discovers the AI tools employees use and enforces policy in browsers, desktop AI apps, IDEs and CLIs, including blocking unapproved MCP servers and sensitive data in prompts.",
    primaryCategoryIds: ["ai-governance"],
    adjacentCategoryIds: ["agentic-runtime", "mcp-security", "api-security", "ai-data-security"],
    identityScopes: ["human", "agent"],
    openQuestions: ["Checked against the vendor's own pages 2026-12-07; see vendor-verification-2026-12.ts. Founded 2022 per vendor.", "Funding and headquarters not stated on the pages read."],
  }),
  vendor({
    id: "unbound-ai",
    slug: "unbound-ai",
    name: "Unbound",
    website: "https://getunbound.ai/",
    positioning:
      "San Francisco company. Unbound AASB governs AI coding agents through the agents' own hooks and managed settings, pushed with a short MDM configuration (Jamf, Intune, Kandji): every command, file write and MCP call is checked before it runs. A gateway mode is also offered; model requests go straight to the provider.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["ai-coding-assistant-security", "ai-governance", "mcp-security"],
    identityScopes: ["human", "agent"],
    openQuestions: ["Checked against the vendor's own pages 2026-12-07; see vendor-verification-2026-12.ts.", "Earlier directory description (OpenAI-compatible API key routing, monitoring only) is outdated; vendor now leads with hooks-based enforcement.", "Funding not stated on the pages read."],
  }),
];

type P = Omit<Product, "useCaseIds" | "identityScopes"> &
  Partial<Pick<Product, "useCaseIds" | "identityScopes">>;
const product = (p: P): Product => ({
  useCaseIds: ["uc-agentic-endpoint"],
  identityScopes: ["agent"],
  ...p,
});

export const endpointDirProducts: Product[] = [
  product({
    id: "airlock-agentic-ai-usage-control",
    slug: "airlock-agentic-ai-usage-control",
    vendorId: "airlock-digital",
    name: "Airlock Digital Agentic Control",
    positioning:
      "Uses the Airlock Enforcement Agent on Windows, macOS and Linux endpoints to discover AI agents and evaluate each proposed command against central policy before execution; Agentic Steering sends the decision (and an approved alternative where configured) back to the agent. Vendor names Codex and Claude as supported.",
    primaryCategoryIds: ["endpoint-control"],
    adjacentCategoryIds: ["agentic-runtime", "ai-governance"],
    deployment: ["hybrid"],
    availability: "generally_available",
    availabilityNote: "Available to Airlock Digital customers with v7.1 for Codex and Claude, per the vendor; previewed at Black Hat USA 2026 as Agentic AI Control & Governance.",
    officialUrl: "https://www.airlockdigital.com/agentic-ai-usage-control",
  }),
  product({
    id: "autonomous-security-platform",
    slug: "autonomous-security-platform",
    vendorId: "autonomous-security",
    name: "Autonomous Security platform",
    positioning:
      "Endpoint agent (macOS, Windows, Linux) plus browser extension, MCP gateway and SaaS connectors. Discovers agents, skills, plugins and MCP servers; blocks dangerous commands before they run on agents that expose hooks; runs hosted MCP servers in isolated sandboxes with a token vault. Vendor names Cursor, Claude Code, Codex, ChatGPT Desktop and Gemini CLI among 60+ agents.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["endpoint-control", "mcp-security"],
    deployment: ["hybrid"],
    availability: "generally_available",
    availabilityNote: "Vendor does not state GA or beta; free trial and pricing pages are live.",
    officialUrl: "https://a16y.ai/",
  }),
  product({
    id: "canyon-road-beacon",
    slug: "canyon-road-beacon",
    vendorId: "canyon-road",
    name: "Canyon Road Beacon",
    positioning:
      "Endpoint agent for macOS and Windows that attributes every network connection, command and file operation to the AI tool behind it, enforces per-app destination rules, asks a human to approve risky actions, and can block and quarantine on anomalies. Supports Claude Desktop, ChatGPT Desktop, Cursor and Claude Code.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["endpoint-control", "mcp-security"],
    deployment: ["hybrid"],
    availability: "limited",
    availabilityNote: "Early access per the vendor's Beacon page, 2026-12-07. Free, Team and Enterprise tiers are described in the directory listing.",
    officialUrl: "https://www.canyonroad.ai/products/beacon/",
  }),
  product({
    id: "pointguard-agentic-endpoint",
    slug: "pointguard-agentic-endpoint",
    vendorId: "pointguard-ai",
    name: "PointGuard AI Agentic Endpoint Security",
    positioning:
      "Inventories AI on employee endpoints (coding agents, AI browsers, desktop AI apps, local models, MCP servers) and their permissions, then applies central policy with optional on-device enforcement. Rolled out through Intune, Jamf or Kandji.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["endpoint-control", "mcp-security"],
    deployment: ["hybrid"],
    availability: "generally_available",
    availabilityNote: "Directory listing, Dec 2026.",
    officialUrl: "https://www.pointguardai.com/agentic-endpoint-security",
  }),
  product({
    id: "magicmirror-marv",
    slug: "magicmirror-marv",
    vendorId: "magicmirror-security",
    name: "MagicMirror for Agents (Marv)",
    positioning:
      "Endpoint agent with browser extension, hooks, API proxy and MCP proxy adapters, plus file and clipboard monitors. Scans AI interactions before they reach the model, intercepts tool calls and tool results, blocks prompt injection, and redacts or tokenizes sensitive data; SaaS control plane for policy.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["ai-data-security", "mcp-security"],
    identityScopes: ["human", "agent"],
    deployment: ["hybrid"],
    availability: "generally_available",
    availabilityNote: "Vendor pages live 2026-12-07; GA status not stated. Observe-only mode available.",
    officialUrl: "https://www.magicmirrorsecurity.com/our-architecture",
  }),
  product({
    id: "anomity-platform",
    slug: "anomity-platform",
    vendorId: "anomity",
    name: "Anomity platform",
    positioning:
      "Endpoint, browser and cloud collectors discover twelve AI surfaces (agents, MCP servers, IDE extensions, skills, plugins, hooks, CLIs, local LLMs, AI sites and OAuth-connected AI apps). Enforcement runs as a hook handler that allows or denies each tool call before it runs.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["endpoint-control", "mcp-security", "enterprise-browser"],
    identityScopes: ["human", "agent"],
    deployment: ["hybrid"],
    availability: "generally_available",
    availabilityNote: "Vendor-claimed directory listing, Dec 2026. Enforcement depends on agents that expose a hook interface.",
    officialUrl: "https://anomity.ai/",
  }),
  product({
    id: "certiv-platform",
    slug: "certiv-platform",
    vendorId: "certiv",
    name: "Certiv AI Agent Assurance (Scout)",
    positioning:
      "Lightweight endpoint agent with no proxy or network changes: discovers agents, tools, MCP servers, models and spend; watches full sessions; scores risk against baselines; and enforces intent-based policies that block risky actions before they run. Detections mapped to the OWASP Top 10 for Agentic Applications.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["endpoint-control", "mcp-security"],
    deployment: ["hybrid"],
    availability: "generally_available",
    availabilityNote: "Launched from stealth Mar 2026 per the vendor's press release; GA status not stated.",
    officialUrl: "https://certiv.ai/product/",
  }),
  product({
    id: "daylight-mdr",
    slug: "daylight-mdr",
    vendorId: "daylight-security",
    name: "Daylight agentic MDR (Aura)",
    positioning:
      "Managed detection and response run by customer-tailored AI agents with security engineer oversight, delivered through the Aura platform. AI security coverage investigates agent, MCP server and LLM activity alongside identity, endpoint, cloud and SaaS data.",
    primaryCategoryIds: ["mdr"],
    adjacentCategoryIds: ["agentic-runtime"],
    identityScopes: ["human", "agent"],
    useCaseIds: ["uc-agent"],
    deployment: ["saas"],
    availability: "generally_available",
    availabilityNote: "Managed service. AI security coverage is part of MDR, not a separate product, per Daylight.",
    officialUrl: "https://daylight.ai/mdr/ai-security",
  }),
  product({
    id: "agen-shield",
    slug: "agen-shield",
    vendorId: "agen-co",
    name: "Agen Shield (AgenShield and BrowserShield)",
    positioning:
      "AgenShield is an endpoint agent for Macs, installed by command or MDM profile with no gateway or proxy, that evaluates every agent tool call against policy before it runs (monitor, audit and enforce modes). Vendor names Claude Code, Cursor, Codex CLI, Gemini CLI, GitHub Copilot, Windsurf, Aider and Claude Desktop. BrowserShield (early access) blocks sensitive pastes into AI tools.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["endpoint-control", "ai-data-security", "enterprise-browser"],
    identityScopes: ["human", "agent"],
    deployment: ["hybrid"],
    availability: "generally_available",
    availabilityNote: "GA on macOS 14+ with Apple silicon per vendor docs. Windows enforcement not yet at parity; Linux in development; BrowserShield early access.",
    officialUrl: "https://agen.co/shield",
  }),
  product({
    id: "agentic-fabriq-coding-agents",
    slug: "agentic-fabriq-coding-agents",
    vendorId: "agentic-fabriq",
    name: "Agentic Fabriq Coding Agents",
    positioning:
      "A local MCP broker on developer machines: admins enable specific coding agents (Claude Code, Cursor, Codex), developers sign in through the broker, provider credentials stay server-side, and calls can be denied before execution. Disabling an agent blocks new sessions; revoking a developer session closes open ones.",
    primaryCategoryIds: ["agent-identity"],
    adjacentCategoryIds: ["agentic-runtime", "secrets-management"],
    identityScopes: ["human", "agent"],
    deployment: ["saas"],
    availability: "limited",
    availabilityNote: "Early access per the vendor's site, 2026-12-07.",
    officialUrl: "https://www.agenticfabriq.com/product/coding-agents",
  }),
  product({
    id: "akto-atlas",
    slug: "akto-atlas",
    vendorId: "akto",
    name: "Akto Atlas (employee AI usage security)",
    positioning:
      "An AI Endpoint Shield agent (MDM, standalone or EDR-based install), browser extensions, per-tool CLI and IDE hooks and a system proxy for desktop apps let Atlas discover employee AI use and apply policy locally, including allowing or denying prompts and MCP connections inline before they run. Vendor lists many tools, including Claude Code, Cursor, Copilot, Codex CLI, Gemini CLI and ChatGPT desktop.",
    primaryCategoryIds: ["ai-governance"],
    adjacentCategoryIds: ["agentic-runtime", "mcp-security", "ai-data-security"],
    identityScopes: ["human", "agent"],
    deployment: ["hybrid"],
    availability: "generally_available",
    availabilityNote: "Vendor docs live 2026-12-07; overall GA status not stated. Endpoint Shield installer is obtained from Akto support.",
    officialUrl: "https://www.akto.io/akto-for-employees",
  }),
  product({
    id: "endor-coding-agent-governance",
    slug: "endor-coding-agent-governance",
    vendorId: "endor-labs",
    name: "Endor Labs Coding Agent Governance",
    positioning:
      "AI-SPM inventory of coding agents, models, MCP servers, skills and hooks; AI-DR that uses native agent hooks to allow, block or audit actions before they run (destructive shell commands, risky MCP calls, secret access); a Package Firewall on workstations and CI runners; and AURI code scanning inside MCP-compatible agents.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["ai-coding-assistant-security", "software-supply-chain", "mcp-security"],
    deployment: ["saas"],
    availability: "generally_available",
    availabilityNote: "Vendor pages and docs live 2026-12-07. Vendor states hooks are a guardrail around agent behavior, not a sandbox, firewall or hardened security boundary; no separate endpoint agent is required.",
    officialUrl: "https://www.endorlabs.com/use-case/coding-agent-governance",
  }),
  product({
    id: "ox-vibesec",
    slug: "ox-vibesec",
    vendorId: "ox-security",
    name: "OX VibeSec",
    positioning:
      "AI usage security in the OX platform: classifies prompts and serves security guidance to the coding agent, stops secrets in prompts, builds an AI bill of materials, controls which tools and MCPs agents may use, blocks malicious packages before install, and allows, flags or blocks each agent action.",
    primaryCategoryIds: ["ai-coding-assistant-security"],
    adjacentCategoryIds: ["agentic-runtime", "software-supply-chain", "mcp-security"],
    deployment: ["saas"],
    availability: "generally_available",
    availabilityNote: "A local VibeSec daemon with native coding-agent hooks (for example Cursor Hooks) runs the guardrails; install per device or org-wide through MDM. A forward proxy is optional for outbound traffic.",
    officialUrl: "https://www.ox.security/vibesec/",
  }),
  product({
    id: "unbound-governance-layer",
    slug: "unbound-governance-layer",
    vendorId: "unbound-ai",
    name: "Unbound AASB",
    positioning:
      "Hooks Mode uses coding agents' native hooks and managed settings, distributed by MDM, to check every command, file write and MCP call before it runs, with audit-to-enforce rollout; Gateway Mode is an alternative. Vendor names Claude Code, Cursor, Codex, GitHub Copilot, Gemini CLI, Windsurf and Cline.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["ai-coding-assistant-security", "ai-governance"],
    identityScopes: ["human", "agent"],
    deployment: ["saas"],
    availability: "generally_available",
    availabilityNote: "Available now per the vendor; announced at RSAC 2026.",
    officialUrl: "https://getunbound.ai/product",
  }),
];

const src = (x: Omit<Source, "canonicalUrl" | "retrievedAt">): Source => ({
  ...x,
  canonicalUrl: x.url,
  retrievedAt: CHECKED,
});

const cst = (id: string, title: string, url: string, excerpt: string): Source =>
  src({ id, title: `CybersecTools — ${title}`, url, publisher: "CybersecTools", sourceType: "review", publishedAt: null, volatility: "moderate", excerpt });

export const endpointDirSources: Source[] = [
  cst("src-ed-cst-shortlist", "Best agentic AI security solutions for business", "https://cybersectools.com/shortlists/best-agentic-ai-security-solutions",
    "Dec 2026 shortlist of eight picks; frames the buying decision as where to put the control: identity, runtime or the endpoint."),
  cst("src-ed-cst-airlock", "Airlock Digital Agentic AI Usage Control", "https://cybersectools.com/tools/airlock-digital-agentic-ai-control-and-governance",
    "Endpoint extension of Airlock application control; discovers agents, checks agent commands against deny-by-default policy, session and command visibility; hybrid deployment."),
  cst("src-ed-cst-autonomous", "Autonomous Security", "https://cybersectools.com/tools/autonomous-security",
    "Formerly MCPTotal; endpoint discovery and runtime blocking for coding agents, MCP traffic interception, sandboxed MCP cloud and token vault; Windows, Mac and Linux."),
  cst("src-ed-cst-canyon", "Canyon Road Beacon", "https://cybersectools.com/tools/canyon-road-beacon",
    "macOS and Windows endpoint agent attributing network, shell and file actions to AI tools, with per-app network rules, human approval prompts and blocking; Free, Team and Enterprise tiers."),
  cst("src-ed-cst-pointguard", "PointGuard AI Agentic Endpoint Security", "https://cybersectools.com/tools/pointguard-ai-agentic-endpoint-security",
    "Finds coding agents, AI browsers, desktop AI apps, local models and MCP servers on endpoints; rolled out through Intune, Jamf or Kandji; optional on-device enforcement."),
  cst("src-ed-cst-magicmirror", "MagicMirror On-the-edge Architecture", "https://cybersectools.com/tools/magicmirror-on-the-edge-architecture",
    "Vendor-claimed listing describing the Marv endpoint agent, browser extension and hook, API and MCP proxies that intercept AI traffic and tool results."),
  cst("src-ed-cst-anomity", "Anomity", "https://cybersectools.com/tools/anomity",
    "Vendor-claimed listing: endpoint, browser and cloud collectors; allow or deny each tool call through agent hooks such as Claude Code PreToolUse."),
  cst("src-ed-cst-certiv", "Certiv", "https://cybersectools.com/tools/certiv",
    "Lightweight endpoint agent with no proxy; session monitoring, baseline risk scoring and intent-based blocking before execution; OWASP agentic mapping."),
  cst("src-ed-cst-category", "Agentic AI security category", "https://cybersectools.com/categories/agentic-ai-security",
    "Category listing of 182 products (165 commercial) as of Dec 2026, scanned for products that run on or control employee and developer endpoints."),
  cst("src-ed-cst-agen-shield", "Agen Shield", "https://cybersectools.com/tools/agen-shield",
    "On-device AgenShield deployed through MDM blocks dangerous agent actions before they run; BrowserShield (early access) blocks sensitive pastes into AI tools; shared policy with the Agen.co gateway."),
  cst("src-ed-cst-fabriq", "Agentic Fabriq Coding Agents", "https://cybersectools.com/tools/agentic-fabriq-coding-agents",
    "Brokered access for coding agents on developer machines: OAuth per developer, vaulted credentials injected server-side, org-wide disable and per-call audit."),
  cst("src-ed-cst-akto", "Akto Employee AI usage security", "https://cybersectools.com/tools/akto-secure-ai-usage",
    "Vendor-supplied listing: Atlas discovers employee AI tools and enforces policy across browsers, desktop apps, IDEs and CLIs, including allowing only approved MCP servers."),
  cst("src-ed-cst-endor", "Endor Labs Coding Agent Governance", "https://cybersectools.com/tools/endor-labs-coding-agent-governance",
    "AI-SPM inventory, hook-based AI-DR that allows, blocks or audits agent actions before they run, Package Firewall for workstations and CI, and AURI scanning in agents."),
  cst("src-ed-cst-ox", "OX VibeSec", "https://cybersectools.com/tools/ox-vibesec",
    "Prompt-level guidance and secret stopping, AI bill of materials, tool and MCP permissions, malicious package blocking, and allow, flag or block on each agent action."),
  cst("src-ed-cst-unbound", "Unbound Governance Layer", "https://cybersectools.com/tools/unbound-governance-layer",
    "Governance for coding agents through OpenAI-compatible keys, MDM-orchestrated discovery, monitoring of terminal and MCP actions; pricing from $20 per user per month."),
  src({
    id: "src-ed-geekwire-certiv",
    title: "GeekWire — CodeIntegrity raises $4.8M to put permanent guardrails on unpredictable AI agents",
    url: "https://www.geekwire.com/2026/codeintegrity-raises-4-8m-to-put-permanent-guardrails-on-unpredictable-ai-agents/",
    publisher: "GeekWire",
    sourceType: "news",
    publishedAt: null,
    volatility: "stable",
    excerpt: "Mentions Seattle-based Certiv as an agentic AI security startup that emerged from stealth in March.",
  }),
  src({
    id: "src-ed-mandos-ent",
    title: "Mandos — Ent AI company profile",
    url: "https://mandos.io/data/companies/ent-ai",
    publisher: "Mandos",
    sourceType: "review",
    publishedAt: null,
    volatility: "fast",
    excerpt:
      "Lists Ent AI as San Francisco-based, founded 2025 by Lou Manousos and Brandon Dixon, $100M seed in Jun 2026 with Decibel and Sequoia among seven investors, about 147 employees as of Sep 2026.",
  }),
  src({
    id: "src-ed-mandos-pacesetters",
    title: "Mandos — homepage, Pacesetters Q3 2026",
    url: "https://mandos.io/",
    publisher: "Mandos",
    sourceType: "review",
    publishedAt: null,
    volatility: "fast",
    excerpt: "Q3 2026 Pacesetters momentum ranking lists Ent AI first in Endpoint Security with a score of 83.",
  }),
  src({
    id: "src-ed-ent-july-launch",
    title: "Business Wire — Ent extends intent-aware prevention across AI, data and applications",
    url: "https://www.businesswire.com/news/home/20260730421763/en/Ent-Extends-Intent-Aware-Prevention-Across-AI-Data-and-Applications",
    publisher: "Ent via Business Wire",
    sourceType: "press_release",
    publishedAt: "2026-07-30",
    volatility: "stable",
    excerpt: "July 2026 feature launch, linked from Mandos; release text not read in this batch.",
  }),
  src({
    id: "src-ed-daylight-ai-security",
    title: "Daylight — AI threat detection and security services",
    url: "https://daylight.ai/mdr/ai-security",
    publisher: "Daylight",
    sourceType: "vendor_marketing",
    publishedAt: null,
    volatility: "fast",
    excerpt: "Says Daylight extends MDR coverage to AI systems, investigating agent, MCP server and LLM activity, with no separate product.",
  }),
  src({
    id: "src-ed-daylight-series-b",
    title: "SecurityBrief — Daylight raises USD $80 million to scale AI security",
    url: "https://securitybrief.com.au/story/daylight-raises-usd-80-million-to-scale-ai-security",
    publisher: "SecurityBrief Australia",
    sourceType: "news",
    publishedAt: "2026-11-12",
    volatility: "stable",
    excerpt: "$80M Series B led by Goldman Sachs Alternatives brings total funding to $120M; describes Daylight as New York-based.",
  }),
  src({
    id: "src-ed-daylight-siliconangle",
    title: "SiliconANGLE — Daylight raises $80M",
    url: "https://siliconangle.com/2026/11/10/ai-driven-managed-security-startup-daylight-raises-80m-on-40-fold-revenue-growth/",
    publisher: "SiliconANGLE",
    sourceType: "news",
    publishedAt: null,
    volatility: "stable",
    excerpt: "Reports more than 40-fold revenue growth over the past year and coverage of internally deployed AI systems, such as prompt injection and risky MCP integrations, within the same investigation as identity, endpoint and cloud activity.",
  }),
  src({
    id: "src-ed-daylight-series-a",
    title: "SiliconANGLE — Daylight Security raises $33M to expand AI-driven managed detection and response",
    url: "https://siliconangle.com/2025/11/04/daylight-security-raises-33m-expand-ai-driven-managed-detection-response/",
    publisher: "SiliconANGLE",
    sourceType: "news",
    publishedAt: "2025-11-04",
    volatility: "stable",
    excerpt: "$33M Series A; AI agents handle monitoring, triage, investigation and initial remediation, with human analysts for higher-level decisions.",
  }),
  src({
    id: "src-ed-daylight-sacra",
    title: "Sacra — Daylight",
    url: "https://sacra.com/c/daylight/",
    publisher: "Sacra",
    sourceType: "analyst",
    publishedAt: null,
    volatility: "moderate",
    excerpt: "Lists Tel Aviv headquarters, a Craft Ventures-led Series A in Nov 2025, and integration with customer EDR such as CrowdStrike or SentinelOne.",
  }),
];

const s = Object.fromEntries(endpointDirSources.map((x) => [x.id, x])) as Record<string, Source>;

function claim(
  id: string,
  statement: string,
  subjectId: string,
  source: Source,
  notes: string,
  confidence: Claim["confidence"] = "low",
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
      source.sourceType === "analyst"
        ? "analyst_published"
        : source.sourceType === "news" || source.sourceType === "review"
          ? "needs_review"
          : "vendor_published",
    lastCheckedAt: CHECKED,
    conflictsWith: [],
    notes,
  };
}

const pc = (id: string, statement: string, subjectId: string, capabilityId: string | null, source: Source, notes: string) =>
  claim(id, statement, subjectId, source, notes, "low", "product", capabilityId);

export const endpointDirClaims: Claim[] = [
  claim("claim-ed-ent-funding", "Mandos lists Ent AI's $100M seed in Jun 2026, with Decibel and Sequoia among seven investors on record.", "ent", s["src-ed-mandos-ent"], "Directory data; matches the $100M seed already recorded for Ent.", "medium"),
  claim("claim-ed-ent-hq", "Mandos lists Ent AI as headquartered in San Francisco and founded in 2025 by Lou Manousos and Brandon Dixon.", "ent", s["src-ed-mandos-ent"], "Directory data."),
  claim("claim-ed-ent-headcount", "Mandos estimates Ent AI at about 147 employees as of Sep 2026.", "ent", s["src-ed-mandos-ent"], "Estimate; volatile."),
  claim("claim-ed-ent-pacesetter", "Mandos ranks Ent AI first in Endpoint Security in its Q3 2026 Pacesetters momentum ranking, with a score of 83.", "ent", s["src-ed-mandos-pacesetters"], "Momentum score blends hiring, funding, traffic and sentiment; not a product evaluation."),
  claim("claim-ed-ent-july", "Ent announced an extension of intent-aware prevention across AI, data and applications on 30 Jul 2026.", "ent", s["src-ed-ent-july-launch"], "Press release title only; contents not read.", "medium"),
  claim("claim-ed-autonomous-rename", "CybersecTools lists Autonomous Security as previously known as MCPTotal.", "autonomous-security", s["src-ed-cst-autonomous"], "Directory statement."),
  claim("claim-ed-certiv-seattle", "GeekWire describes Certiv as a Seattle startup that emerged from stealth in March 2026.", "certiv", s["src-ed-geekwire-certiv"], "Passing mention in coverage of another company."),
  claim("claim-ed-daylight-series-b", "Daylight raised an $80M Series B led by Goldman Sachs Alternatives, bringing total funding to $120M.", "daylight-security", s["src-ed-daylight-series-b"], "News, 12 Nov 2026.", "high"),
  claim("claim-ed-daylight-series-a", "Daylight raised a $33M Series A in Nov 2025.", "daylight-security", s["src-ed-daylight-series-a"], "News.", "high"),
  claim("claim-ed-daylight-hq-ny", "Series B coverage describes Daylight as New York-based.", "daylight-security", s["src-ed-daylight-series-b"], "Conflicts with Sacra (Tel Aviv).", "medium"),
  claim("claim-ed-daylight-hq-ta", "Sacra lists Daylight's headquarters as Tel Aviv.", "daylight-security", s["src-ed-daylight-sacra"], "Conflicts with Series B coverage (New York)."),
];

export const endpointDirProductClaims: Claim[] = [
  pc("claim-edp-airlock-preexec", "CybersecTools reports that Airlock evaluates AI agent commands against deny-by-default policy in real time, stopping unapproved actions before they run.", "airlock-agentic-ai-usage-control", "cap-agent-preexec-control", s["src-ed-cst-airlock"], CST_NOTE),
  pc("claim-edp-airlock-discovery", "CybersecTools reports that Airlock automatically discovers agentic AI applications and agents running across endpoints.", "airlock-agentic-ai-usage-control", "cap-agent-inventory", s["src-ed-cst-airlock"], CST_NOTE),
  pc("claim-edp-autonomous-block", "CybersecTools reports that Autonomous Security auto-blocks rogue MCP servers and malicious skills and intercepts MCP traffic on Windows, Mac and Linux endpoints.", "autonomous-security-platform", "cap-agent-preexec-control", s["src-ed-cst-autonomous"], CST_NOTE),
  pc("claim-edp-autonomous-inventory", "CybersecTools reports that Autonomous Security inventories installed agents, skills, plugins and MCP servers and flags exposed configs and hardcoded secrets.", "autonomous-security-platform", "cap-agent-asset-inventory", s["src-ed-cst-autonomous"], CST_NOTE),
  pc("claim-edp-canyon-attribution", "CybersecTools reports that Beacon attributes network connections, commands and file operations to the AI tool that triggered them, without modifying the AI apps.", "canyon-road-beacon", "cap-agent-session-context", s["src-ed-cst-canyon"], CST_NOTE),
  pc("claim-edp-canyon-approval", "CybersecTools reports that Beacon prompts a user or admin to approve risky AI tool actions and can block offending actions.", "canyon-road-beacon", "cap-agent-preexec-control", s["src-ed-cst-canyon"], CST_NOTE),
  pc("claim-edp-pointguard-mdm", "CybersecTools reports that PointGuard rolls out lightweight endpoint components through Intune, Jamf or Kandji, with optional on-device enforcement.", "pointguard-agentic-endpoint", null, s["src-ed-cst-pointguard"], CST_NOTE),
  pc("claim-edp-pointguard-inventory", "CybersecTools reports that PointGuard inventories coding agents, AI browsers, desktop AI apps, local models and MCP servers and the permissions each holds.", "pointguard-agentic-endpoint", "cap-agent-asset-inventory", s["src-ed-cst-pointguard"], CST_NOTE),
  pc("claim-edp-magicmirror-intercept", "CybersecTools reports that MagicMirror intercepts tool calls and tool results before they reach the model and blocks prompt injection.", "magicmirror-marv", "cap-agent-preexec-control", s["src-ed-cst-magicmirror"], CST_NOTE + " Vendor-claimed listing."),
  pc("claim-edp-anomity-hooks", "CybersecTools reports that Anomity evaluates each agent tool call through hook interfaces such as Claude Code PreToolUse and returns allow or deny before it runs.", "anomity-platform", "cap-agent-preexec-control", s["src-ed-cst-anomity"], CST_NOTE + " Only for agents that expose hooks."),
  pc("claim-edp-anomity-surfaces", "CybersecTools reports that Anomity discovers twelve AI surfaces across endpoints, browsers and cloud tenants.", "anomity-platform", "cap-agent-asset-inventory", s["src-ed-cst-anomity"], CST_NOTE),
  pc("claim-edp-certiv-intent", "CybersecTools reports that Certiv enforces intent-based policies that block risky agent actions before execution.", "certiv-platform", "cap-agent-preexec-control", s["src-ed-cst-certiv"], CST_NOTE),
  pc("claim-edp-certiv-session", "CybersecTools reports that Certiv monitors whole agent sessions and scores them against behavioral baselines.", "certiv-platform", "cap-agent-session-context", s["src-ed-cst-certiv"], CST_NOTE),
  pc("claim-edp-agen-preexec", "CybersecTools reports that AgenShield intercepts and blocks dangerous AI agent actions on the device before they execute, deployed through existing MDM.", "agen-shield", "cap-agent-preexec-control", s["src-ed-cst-agen-shield"], CST_NOTE),
  pc("claim-edp-fabriq-broker", "CybersecTools reports that Agentic Fabriq routes coding agent calls through a broker that injects vaulted credentials and ties each session to a named developer.", "agentic-fabriq-coding-agents", "cap-agent-decision", s["src-ed-cst-fabriq"], CST_NOTE),
  pc("claim-edp-akto-mcp", "Akto's directory listing says Atlas can allow only approved MCP servers and block sensitive data in prompts across browsers, desktop apps, IDEs and CLIs.", "akto-atlas", "cap-agent-preexec-control", s["src-ed-cst-akto"], "Vendor-supplied directory listing."),
  pc("claim-edp-endor-hooks", "CybersecTools reports that Endor Labs uses native agent hooks to allow, block or audit coding agent actions before they execute.", "endor-coding-agent-governance", "cap-agent-preexec-control", s["src-ed-cst-endor"], CST_NOTE),
  pc("claim-edp-endor-firewall", "CybersecTools reports that Endor Labs' Package Firewall evaluates package installs from agents or developers on workstations and CI runners and blocks malicious packages.", "endor-coding-agent-governance", null, s["src-ed-cst-endor"], CST_NOTE),
  pc("claim-edp-ox-guardrail", "CybersecTools reports that OX VibeSec evaluates each agent action and allows, flags or blocks it, and blocks malicious packages before install.", "ox-vibesec", "cap-agent-decision", s["src-ed-cst-ox"], CST_NOTE + " Enforcement point not stated."),
  pc("claim-edp-unbound-monitor", "CybersecTools reports that Unbound monitors terminal commands and MCP actions by coding agents and restricts use to sanctioned tools and MCP servers.", "unbound-governance-layer", "cap-agent-action-audit", s["src-ed-cst-unbound"], CST_NOTE),
  pc("claim-edp-daylight-ai-coverage", "Daylight says its MDR extends to AI systems, investigating agent, MCP server and LLM activity without a separate product.", "daylight-mdr", null, s["src-ed-daylight-ai-security"], "Vendor page; detection and investigation, not pre-execution control."),
];
