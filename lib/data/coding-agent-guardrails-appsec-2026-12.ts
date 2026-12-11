import type { Claim, Product, Source } from "../schema";

// Coding-agent guardrails from developer-security (AppSec) vendors, 2026-12-09. Research candidates only.
// Semgrep, Endor Labs and Aikido already have vendor records in ecosystem.ts. This file adds two products
// (Semgrep Guardian, Aikido MCP) and first-party sources and claims for them, plus claims for two existing
// products: endor-coding-agent-governance (agentic-endpoint-directory-batch-2026-12.ts) and
// aikido-device-protection (developer-endpoint.ts). Each cited page was loaded on 2026-12-09.
// These sit in ai-coding-assistant-security. They are not established as substitutes for endpoint-wide agent
// runtime products; sharing a category does not make them direct competitors.
// See docs/market-research/coding-agent-guardrails-appsec-vendors-2026-12.md.

const CHECKED = "2026-12-09";

const src = (
  id: string,
  publisher: string,
  title: string,
  url: string,
  sourceType: Source["sourceType"],
  excerpt: string,
): Source => ({
  id,
  title: `${publisher} — ${title}`,
  url,
  canonicalUrl: url,
  publisher,
  sourceType,
  publishedAt: null,
  retrievedAt: CHECKED,
  volatility: "fast",
  excerpt,
});

export const codingAgentGuardrailProducts: Product[] = [
  {
    id: "semgrep-guardian",
    slug: "semgrep-guardian",
    vendorId: "semgrep",
    name: "Semgrep Guardian",
    positioning:
      "Runs Semgrep Code, Supply Chain and Secrets scans on files a coding agent writes, on the developer's machine, and returns findings to the agent to fix. Bundles hooks (which fire after the agent writes or edits a file), the Semgrep MCP server and Skills in one plugin. Policy areas: malicious or typosquatted packages, OWASP-style code issues, secrets, and custom Semgrep rules. Findings report to the Semgrep AppSec Platform.",
    primaryCategoryIds: ["ai-coding-assistant-security"],
    adjacentCategoryIds: ["sast", "secrets-detection", "software-supply-chain"],
    deployment: ["hybrid"],
    identityScopes: ["not_an_identity_control"],
    availability: "unknown",
    availabilityNote:
      "Pricing and a 30-day free trial are published (2026-12-09); GA or beta status is not stated. Hooks scan after a file is written, so this is a check on generated code, not a pre-execution decision on shell commands. The hosted plugin path covers Claude Code, Codex and GitHub Copilot; other agents use a local Semgrep CLI.",
    officialUrl: "https://semgrep.dev/guardian/appsec",
    useCaseIds: [],
  },
  {
    id: "aikido-mcp",
    slug: "aikido-mcp",
    vendorId: "aikido",
    name: "Aikido MCP",
    positioning:
      "An MCP server that connects a coding agent to Aikido's scanning engine. The agent scans code it writes or changes for vulnerabilities, hardcoded secrets and IaC misconfigurations, checks dependencies, and gets findings with remediation steps to fix and rescan before commit. Also lists, explains and triages existing Aikido issues.",
    primaryCategoryIds: ["ai-coding-assistant-security"],
    adjacentCategoryIds: ["sast", "secrets-detection", "sca"],
    deployment: ["hybrid"],
    identityScopes: ["not_an_identity_control"],
    availability: "unknown",
    availabilityNote:
      "Free start with no card required per the vendor page (2026-12-09); plan limits and GA status are not stated. The vendor page says read-only access but also lists triage actions that change issue state, and admins set workspace permissions for MCP actions. Docs do not say it blocks commits; PR gating is the documented final check.",
    officialUrl: "https://www.aikido.dev/aikido-mcp",
    useCaseIds: [],
  },
];

export const codingAgentGuardrailSources: Source[] = [
  src("src-cag-semgrep-guardian-page", "Semgrep", "Semgrep Guardian for AppSec teams", "https://semgrep.dev/guardian/appsec", "vendor_marketing",
    "Enforces Semgrep policies in Claude Code: hooks fire when the agent writes a file, MCP server and hooks ship as one plugin, four policy areas (supply chain, code security, secrets, custom rules), rollout through the agent console or MDM. Guardian is $10 per seat per month after a 30-day free trial; Guardian plus Semgrep Code is $40; Enterprise is custom. GA status not stated."),
  src("src-cag-semgrep-guardian-docs", "Semgrep", "Semgrep Guardian documentation", "https://docs.semgrep.dev/guardian.md", "official_docs",
    "Bundles the Semgrep MCP server, hooks and Skills; scans every file an agent generates with Semgrep Code, Supply Chain and Secrets at authoring time and returns findings to the agent. Recommended path is the hosted plugin for Claude Code, Codex or GitHub Copilot with OAuth; other agents use a local CLI. Hooks trigger after the agent writes or edits a file."),
  src("src-cag-aikido-mcp-page", "Aikido Security", "Aikido MCP for your AI coding agent", "https://www.aikido.dev/aikido-mcp", "vendor_marketing",
    "Scans agent-written code for vulnerabilities, secrets and IaC misconfigurations and returns remediation steps; checks dependencies; deep review of changes at 1 credit per call; triage actions. Lists Claude, Cursor, Codex CLI, Gemini CLI, GitHub Copilot, JetBrains AI, Mistral Vibe, OpenCode and Devin. Says start free with no card required."),
  src("src-cag-aikido-mcp-docs", "Aikido Security", "AI Coding Assistants (MCP)", "https://help.aikido.dev/ai-and-dev-tools/aikido-mcp.md", "official_docs",
    "The Aikido MCP plugin scans AI-generated code for vulnerabilities and hardcoded secrets as soon as it is created. Setup guides for nine AI platforms and six IDEs; manual install through the @aikidosec/mcp npm package. Plan requirements and commit blocking are not stated."),
  src("src-cag-aikido-device-page", "Aikido Security", "Device protection for developer workstations", "https://aikido.dev/protect/endpoint-protection", "vendor_marketing",
    "Shows which AI tools run on each workstation and lets admins block, approve or set policy per tool and team; blocks known malware packages and malicious IDE or browser extensions before install. FAQ says macOS, Windows and Linux; deployed through MDM (Jamf, Fleet or Iru)."),
  src("src-cag-endor-ai-code-security", "Endor Labs", "AI Code Security", "https://www.endorlabs.com/solutions/ai-code-security", "vendor_marketing",
    "Inventories coding agents, models, MCP servers and skills; enforces policy at the hook layer with allow, deny or modify; 29 default policies plus custom regex rules; central audit trail. Hooks attach natively to Claude Code and Cursor. AURI developer tools are labeled free, installed as one MCP server or Skills plugin; no heavy endpoint agent."),
];

const claim = (
  id: string,
  subjectId: string,
  capabilityId: string | null,
  statement: string,
  source: Source,
  confidence: Claim["confidence"],
  notes: string,
): Claim => ({
  id,
  statement,
  subjectType: "product",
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
  verificationStatus: "vendor_published",
  lastCheckedAt: CHECKED,
  conflictsWith: [],
  notes,
});

const s = Object.fromEntries(codingAgentGuardrailSources.map((x) => [x.id, x]));

export const codingAgentGuardrailClaims: Claim[] = [
  claim("claim-cag-semgrep-post-write-scan", "semgrep-guardian", "cap-dev-ai-tool-hook",
    "Semgrep says Guardian's hooks scan each file a coding agent writes or edits with Semgrep Code, Supply Chain and Secrets, and return findings to the agent to fix.",
    s["src-cag-semgrep-guardian-docs"], "high",
    "Post-write scan of generated files, not a pre-execution decision on shell commands or MCP calls. The marketing page says violations are blocked; how a block works is not described."),
  claim("claim-cag-semgrep-agents", "semgrep-guardian", null,
    "Semgrep's docs name Claude Code, Codex and GitHub Copilot for the hosted Guardian plugin; other agents run Semgrep through a local CLI.",
    s["src-cag-semgrep-guardian-docs"], "high",
    "The AppSec marketing page names only Claude Code."),
  claim("claim-cag-semgrep-policy-areas", "semgrep-guardian", null,
    "Semgrep lists four Guardian policy areas: malicious or typosquatted packages, OWASP-style issues in generated code, secrets, and custom Semgrep rules.",
    s["src-cag-semgrep-guardian-page"], "medium",
    "Vendor marketing. Package blocking in agent-suggested dependencies is a stated policy, not tested here."),
  claim("claim-cag-semgrep-pricing", "semgrep-guardian", null,
    "Semgrep lists Guardian at $10 per seat per month after a 30-day free trial, Guardian plus Semgrep Code at $40, and custom Enterprise pricing.",
    s["src-cag-semgrep-guardian-page"], "high",
    "List price on 2026-12-09. No permanent free tier is described for Guardian; the open-source Semgrep engine is separate."),
  claim("claim-cag-aikido-mcp-scan", "aikido-mcp", null,
    "Aikido says its MCP server scans code an agent writes or changes for vulnerabilities, hardcoded secrets and IaC misconfigurations, and returns remediation steps for the agent to apply and rescan.",
    s["src-cag-aikido-mcp-page"], "medium",
    "The agent calls the scan as a tool; the docs do not describe hooks or commit blocking. PR gating is the documented final check."),
  claim("claim-cag-aikido-mcp-agents", "aikido-mcp", null,
    "Aikido's docs list setup for Claude Code, Cursor, Codex CLI, Gemini CLI, JetBrains AI, GitHub Copilot, Mistral Vibe, OpenCode and Devin.",
    s["src-cag-aikido-mcp-docs"], "high",
    "Coverage of a listed agent means an MCP setup guide exists, not tested behavior."),
  claim("claim-cag-aikido-mcp-free", "aikido-mcp", null,
    "Aikido says teams can start with Aikido MCP for free with no card required; deep reviews cost one credit per call.",
    s["src-cag-aikido-mcp-page"], "medium",
    "Free plan limits are not stated on the page."),
  claim("claim-cag-aikido-device-ai-policy", "aikido-device-protection", "cap-dev-ai-usage-inventory",
    "Aikido says Device Protection shows which AI tools run on each workstation and lets admins block, approve or set policy per tool and team.",
    s["src-cag-aikido-device-page"], "medium",
    "Marketing page. Adds a stated per-tool block or approve control to claim-aikido-ai-inventory-20261030, which recorded telemetry only from the docs. It is a decision per AI tool, not per agent action; tool-call prevention is still not shown."),
  claim("claim-cag-endor-free-auri", "endor-coding-agent-governance", null,
    "Endor Labs labels its AURI developer tools as free and says they install as a single MCP server or Skills plugin.",
    s["src-cag-endor-ai-code-security"], "medium",
    "What the free tier includes is not described. Coding agent governance itself may need a paid plan; pricing not checked."),
  claim("claim-cag-endor-hook-agents", "endor-coding-agent-governance", "cap-agent-preexec-control",
    "Endor Labs says governance hooks attach natively to Claude Code and Cursor and return allow, deny or modify before a tool call runs, with 29 default policies and custom regex rules.",
    s["src-cag-endor-ai-code-security"], "medium",
    "Narrows claim-vf-endor-hooks to the two agents the page names for hooks; more are promised as agents expose hook interfaces."),
];
