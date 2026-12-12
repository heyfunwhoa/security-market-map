import type { CatalogEvent, Claim, Source } from "../schema";

// First-party verification pass, 2026-12-07. Checks priority vendors from the Dec 2026 batches against the
// vendor's own site, docs and press releases (including wire-service releases and acquirer releases), and
// records what each first-party source says. Corrections are applied to the original records in
// agentic-endpoint-directory-batch-2026-12.ts, ai-agent-security-gap-profiles-2026-12.ts and
// appsec-ai-endpoint-gap-batch-2026-12.ts. Directory claims are left in place; the first-party claims here are the
// stronger evidence. See docs/market-research/vendor-verification-2026-12.md.

const CHECKED = "2026-12-07";

type S = Omit<Source, "canonicalUrl" | "retrievedAt" | "volatility" | "publisher"> &
  Partial<Pick<Source, "volatility">> & { publisher: string };
const src = (x: S): Source => ({ volatility: x.publishedAt ? "stable" : "fast", ...x, canonicalUrl: x.url, retrievedAt: CHECKED });
const vm = (id: string, publisher: string, title: string, url: string, excerpt: string): Source =>
  src({ id, publisher, title: `${publisher} — ${title}`, url, sourceType: "vendor_marketing", publishedAt: null, excerpt });
const docs = (id: string, publisher: string, title: string, url: string, excerpt: string): Source =>
  src({ id, publisher, title: `${publisher} — ${title}`, url, sourceType: "official_docs", publishedAt: null, excerpt });
const pr = (id: string, publisher: string, title: string, url: string, publishedAt: string | null, excerpt: string): Source =>
  src({ id, publisher, title: `${publisher} — ${title}`, url, sourceType: "press_release", publishedAt, excerpt });

export const verificationSources: Source[] = [
  // 2026-12-09: Torq's acquisition of Jit (flagged by Kristen; confirmed against Torq's post and news coverage).
  { ...vm("src-vf-torq-jit-blog", "Torq", "Torq acquires Jit: the grounding layer the AI SOC has been missing", "https://torq.io/blog/torq-acquires-jit/",
    "Torq CTO post says Torq has acquired Jit, an agentic security platform built on a Security Context Graph, and that the context graph becomes a foundation of the Torq AI SOC Platform without a separate product line. Jit co-founder and CTO David Melamed joins Torq as Head of Emerging Technologies. Says nothing about Jit's AppSec scanning product."), publishedAt: "2026-05-18", volatility: "stable", retrievedAt: "2026-12-09" },
  { ...src({ id: "src-vf-torq-jit-siliconangle", publisher: "SiliconANGLE", title: "SiliconANGLE — Torq acquires AI security startup Jit to add context graphs to its SOC platform", url: "https://siliconangle.com/2026/05/19/torq-acquires-ai-security-startup-jit-add-context-graphs-soc-platform/", sourceType: "news", publishedAt: "2026-05-19",
    excerpt: "Torq announced it acquired Jit.io for an undisclosed price. Founded in 2021, Jit bundled SAST, SCA, IaC, secrets, container scanning and SBOM generation for developers, then reoriented around an AI Context Graph that Torq plans to fold into its AI SOC Platform. Cites PitchBook for $46.7M raised." }), retrievedAt: "2026-12-09" },
  vm("src-vf-airlock-agentic", "Airlock Digital", "Agentic AI usage control", "https://www.airlockdigital.com/agentic-ai-usage-control",
    "Agentic Control uses the Airlock Enforcement Agent to evaluate an AI agent's proposed commands before execution and steer the agent with the policy decision."),
  pr("src-vf-airlock-launch", "Airlock Digital", "Airlock Digital launches Agentic Control", "https://www.airlockdigital.com/press-releases/airlock-digital-launches-agentic-control", null,
    "Launch release; available to customers with v7.1 for Codex and Claude; previewed at Black Hat USA 2026."),
  vm("src-vf-a16y-about", "Autonomous Security", "About", "https://a16y.ai/about", "New York company that began as MCPTotal in early 2025."),
  vm("src-vf-a16y-rename", "Autonomous Security", "From MCPTotal to Autonomous Security", "https://a16y.ai/blog/from-mcptotal-to-autonomous-security-a-name-for-the-ai-era",
    "Blog post explaining the rename from MCPTotal to Autonomous Security."),
  vm("src-vf-a16y-platform", "Autonomous Security", "Platform", "https://a16y.ai/platform",
    "Native endpoint agent for macOS, Windows and Linux; blocks dangerous commands before they run where agents expose hooks; MCP gateway, browser extension and SaaS connectors."),
  vm("src-vf-canyon-beacon", "Canyon Road", "Beacon", "https://www.canyonroad.ai/products/beacon/",
    "Endpoint agent for macOS and Windows with allow, prompt, block or redirect per AI app; marked early access."),
  vm("src-vf-pointguard-aes", "PointGuard AI", "Agentic Endpoint Security", "https://www.pointguardai.com/agentic-endpoint-security",
    "Endpoint client deployed through Intune, Jamf or Kandji; evaluates proposed commands, API requests and file changes before execution."),
  vm("src-vf-pointguard-about", "PointGuard AI", "About us", "https://www.pointguardai.com/about-us", "San Jose, California; founded 2022."),
  docs("src-vf-magicmirror-arch", "MagicMirror Security", "Our architecture", "https://www.magicmirrorsecurity.com/our-architecture",
    "On-device service (Marv) with hooks, API proxy and MCP proxy; actions classified and policy-checked before they execute; hooks fail open if the daemon is unreachable."),
  vm("src-vf-magicmirror-about", "MagicMirror Security", "About us", "https://www.magicmirrorsecurity.com/about-us", "Irvine, California; founded 2024."),
  docs("src-vf-anomity-docs", "Anomity", "Documentation", "https://anomity.ai/docs/",
    "Unprivileged endpoint sensor for discovery, managed Chrome/Edge sensor, and a runtime hook handler that allows or denies agent tool calls before they run."),
  vm("src-vf-certiv-preexec", "Certiv", "Pre-execution policy enforcement", "https://certiv.ai/pre-execution-policy-enforcement/",
    "Stops risky agent actions before they execute; Scout endpoint agent deployed through Iru, Jamf Pro or Intune; fails open by default."),
  pr("src-vf-certiv-launch", "Certiv via PR Newswire", "Certiv emerges from stealth", "https://www.prnewswire.com/news-releases/certiv-emerges-from-stealth-to-launch-the-first-runtime-assurance-layer-for-ai-agents-302713956.html", "2026-03-16",
    "$4.2M pre-seed from Aviso Ventures, Founders Co-op, Fortson and others; Seattle."),
  docs("src-vf-agen-docs", "Agen.co", "How it works", "https://docs.agen.co/how-it-works",
    "AgenShield runs on each Mac, installed by command or MDM; a policy tree decides every tool call before it runs; GA on macOS 14+, Windows not yet at parity."),
  vm("src-vf-agen-company", "Agen.co", "Company", "https://agen.co/company", "Tel Aviv with US presence; founded 2019."),
  vm("src-vf-fabriq-coding", "Agentic Fabriq", "Coding agents", "https://www.agenticfabriq.com/product/coding-agents",
    "Local MCP broker for Claude Code, Cursor and Codex; server-side credentials; deny before execution."),
  vm("src-vf-fabriq-early", "Agentic Fabriq", "Early access", "https://www.agenticfabriq.com/early-access", "Product offered through early access."),
  docs("src-vf-akto-atlas", "Akto", "Atlas guardrails", "https://ai-security-docs.akto.io/akto-atlas-agentic-ai-security-for-employee-endpoints/atlas-guardrails",
    "Endpoint Shield, browser extensions, CLI and IDE hooks and a desktop proxy apply policy locally, including inline allow or deny before inference."),
  vm("src-vf-unbound-product", "Unbound", "Product", "https://getunbound.ai/product",
    "Hooks Mode and Gateway Mode; every command, file write and MCP call checked before it runs; configured through MDM for Jamf, Intune or Kandji."),
  pr("src-vf-unbound-rsac", "Unbound", "RSAC 2026 AASB announcement", "https://getunbound.ai/news/rsac-2026-aasb-announcement", null, "Announces Unbound AASB for AI coding agents."),
  docs("src-vf-endor-docs", "Endor Labs", "Agent governance docs", "https://docs.endorlabs.com/agent-governance",
    "Native hooks govern shell commands, file access and MCP tool calls with Block, Alert or Ask Permission; described as a guardrail, not a sandbox or hardened boundary."),
  docs("src-vf-ox-vibesec-docs", "OX Security", "VibeSec docs", "https://docs.ox.security/vibesec/vibesec",
    "Local VibeSec daemon with native coding-agent hooks; per-device or MDM deployment; optional forward proxy."),
  vm("src-vf-tego-platform", "Tego AI", "Platform", "https://www.tego.ai/platform",
    "Cloud control plane; API-token connections for cloud agents and a lightweight script for local agents; drifting steps blocked before they execute."),
  vm("src-vf-tego-company", "Tego AI", "Company", "https://www.tego.ai/company", "Names Unusual Ventures, Geek Ventures, Crescendo Ventures and J-Ventures as backers."),
  vm("src-vf-ovalix-about", "Ovalix", "About", "https://www.ovalix.ai/about", "Names S Capital VC as a backer; no deployment model stated."),
  vm("src-vf-raven-agents", "Raven", "Runtime AI-Agents", "https://raven.io/runtime-ai-agents",
    "Runtime instrumentation in production apps with no code changes or agent SDK; blocks unsafe agent actions in real time. raven.io is the company site."),
  vm("src-vf-rubrik-rac-blog", "Rubrik", "Introducing Rubrik Agent Cloud", "https://www.rubrik.com/blog/company/26/2/introducing-rubrik-agent-cloud-control-your-agents-with-ai",
    "Agent Cloud generally available, announced 18 Feb 2026; risky writes blocked before they execute."),
  vm("src-vf-rubrik-rewind-ea", "Rubrik", "Agent Rewind update", "https://www.rubrik.com/blog/company/26/11/agent-rewind-undo-agent-action-keep-everyones-work",
    "Updated Agent Rewind in early access from 28 Oct 2026 for Salesforce, Microsoft 365 and Google Workspace."),
  vm("src-vf-silverfort-platform", "Silverfort", "AI Agent Security", "https://www.silverfort.com/platform/ai-agent-security/",
    "MCP gateway that redirected tool calls pass first, plus native inline integrations with Copilot Studio, Google Cloud Agent Gateway and Amazon Bedrock AgentCore Gateway."),
  pr("src-vf-silverfort-fabrix", "Silverfort", "Silverfort acquires Fabrix Security", "https://www.silverfort.com/press-news/silverfort-acquires-fabrix-security/", "2026-04-28",
    "Acquisition of Fabrix Security; most joint capabilities expected in the second half of 2026."),
  pr("src-vf-halcyon-seriesc", "Halcyon", "Halcyon closes $100M Series C", "https://www.halcyon.ai/press/halcyon-closes-100m-series-c-funding-round-at-1-billion-valuation-to-protect-society-from-ransomware-disruption", "2024-11-25",
    "$100M Series C led by Evolution Equity Partners at a $1B valuation; total funding $190M; Austin, Texas."),
  pr("src-vf-threatlocker-seriesf", "ThreatLocker", "ThreatLocker secures $190M Series F", "https://www.threatlocker.com/press-release/threatlocker-secures-190-million-in-series-f-funding-to-drive-product-innovation-and-global-expansion", "2026-07-29",
    "$190M Series F led by Elephant with Koch Disruptive Technologies and D. E. Shaw Ventures; Orlando, Florida."),
  pr("src-vf-zimperium-liberty", "Zimperium", "Zimperium acquired by Liberty Strategic Capital", "https://zimperium.com/resources/press-releases/zimperium-acquired-by-liberty-strategic-capital", "2022-03-29",
    "Liberty Strategic Capital acquires a controlling interest for about $525M; SoftBank Corp. remains a minority investor."),
  pr("src-vf-oligo-seriesb", "Oligo Security via Business Wire", "Oligo raises $50M Series B", "https://www.businesswire.com/news/home/20250129117162/en/Oligo-Security-Raises-50M-Series-B-to-Redefine-Security-for-Modern-Applications", "2025-01-29",
    "$50M Series B led by Greenfield Partners, total $80M."),
  vm("src-vf-oligo-blocking", "Oligo Security", "Runtime exploit blocking", "https://www.oligo.security/blog/runtime-exploit-blocking",
    "eBPF sensor blocks exploits in the kernel before attackers can execute them; applies to AI applications and agents."),
];

const s = Object.fromEntries(verificationSources.map((x) => [x.id, x])) as Record<string, Source>;

function claim(
  id: string,
  subjectType: Claim["subjectType"],
  subjectId: string,
  capabilityId: string | null,
  statement: string,
  source: Source,
  confidence: Claim["confidence"],
  notes: string,
  conflictsWith: string[] = [],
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
    verificationStatus: "vendor_published",
    lastCheckedAt: CHECKED,
    conflictsWith,
    notes,
  };
}

const PRE = "cap-agent-preexec-control";
const V = "vendor";
const P = "product";

export const verificationClaims: Claim[] = [
  claim("claim-vf-torq-jit", V, "jit", null, "Torq acquired Jit in May 2026 for an undisclosed price and is folding Jit's AI Context Graph into its AI SOC Platform.", s["src-vf-torq-jit-siliconangle"], "high", "News coverage of the announcement; Torq's own post (src-vf-torq-jit-blog) confirms. Neither says whether Jit's AppSec product continues."),
  claim("claim-vf-torq-context-graph", P, "torq-platform", null, "Torq says Jit's Security Context Graph becomes a foundation of the Torq AI SOC Platform, feeding its triage, investigation and response agents, without a separate product line.", s["src-vf-torq-jit-blog"], "medium", "Acquirer's blog post; describes direction, not shipped features."),
  claim("claim-vf-torq-jit-cto", V, "jit", null, "Torq says Jit co-founder and CTO David Melamed joined Torq as Head of Emerging Technologies through the acquisition.", s["src-vf-torq-jit-blog"], "high", "Acquirer's blog post."),
  claim("claim-vf-airlock-preexec", P, "airlock-agentic-ai-usage-control", PRE, "Airlock Digital says Agentic Control evaluates an AI agent's proposed commands before execution.", s["src-vf-airlock-agentic"], "high", "Vendor product page."),
  claim("claim-vf-airlock-ga", P, "airlock-agentic-ai-usage-control", null, "Airlock Digital says Agentic Control is available to customers with v7.1 for Codex and Claude.", s["src-vf-airlock-launch"], "high", "Vendor release."),
  claim("claim-vf-a16y-company", V, "autonomous-security", null, "Autonomous Security says it is based in New York and began as MCPTotal in early 2025.", s["src-vf-a16y-about"], "high", "Vendor about page."),
  claim("claim-vf-a16y-preexec", P, "autonomous-security-platform", PRE, "Autonomous Security says its endpoint agent blocks dangerous commands before they run on agents that expose hooks.", s["src-vf-a16y-platform"], "medium", "Policies start in off or monitor mode."),
  claim("claim-vf-canyon-ea", P, "canyon-road-beacon", null, "Canyon Road lists Beacon as early access, with allow, prompt, block or redirect decisions per AI app on macOS and Windows.", s["src-vf-canyon-beacon"], "high", "Corrects earlier GA status."),
  claim("claim-vf-pointguard-preexec", P, "pointguard-agentic-endpoint", PRE, "PointGuard AI says it evaluates proposed commands, API requests and file changes before execution on employee endpoints.", s["src-vf-pointguard-aes"], "medium", "Vendor page."),
  claim("claim-vf-pointguard-company", V, "pointguard-ai", null, "PointGuard AI says it is based in San Jose, California and was founded in 2022.", s["src-vf-pointguard-about"], "high", "Vendor about page."),
  claim("claim-vf-magicmirror-preexec", P, "magicmirror-marv", PRE, "MagicMirror says each AI action is classified and policy-evaluated on the device before it executes; coding-agent hooks fail open if the daemon is unreachable.", s["src-vf-magicmirror-arch"], "high", "Vendor architecture page states the fail-open behavior."),
  claim("claim-vf-magicmirror-company", V, "magicmirror-security", null, "MagicMirror Security says it is based in Irvine, California and was founded in 2024.", s["src-vf-magicmirror-about"], "high", "Vendor about page."),
  claim("claim-vf-anomity-hooks", P, "anomity-platform", PRE, "Anomity's docs say its hook handler returns allow or deny before an agent tool call runs, while its endpoint sensor only discovers and reports.", s["src-vf-anomity-docs"], "high", "Vendor docs."),
  claim("claim-vf-certiv-preexec", P, "certiv-platform", PRE, "Certiv says it stops risky agent actions before they execute; its Scout endpoint agent fails open by default.", s["src-vf-certiv-preexec"], "high", "Vendor page."),
  claim("claim-vf-certiv-funding", V, "certiv", null, "Certiv announced a $4.2M pre-seed from Aviso Ventures, Founders Co-op, Fortson and others on 16 Mar 2026.", s["src-vf-certiv-launch"], "high", "Vendor release via PR Newswire."),
  claim("claim-vf-agen-preexec", P, "agen-shield", PRE, "Agen.co says a policy tree decides every agent tool call before it runs on Macs running AgenShield.", s["src-vf-agen-docs"], "high", "GA on macOS 14+ with Apple silicon; Windows not yet at parity."),
  claim("claim-vf-agen-company", V, "agen-co", null, "Agen.co says it is based in Tel Aviv with a US presence and was founded in 2019.", s["src-vf-agen-company"], "high", "Vendor company page."),
  claim("claim-vf-fabriq-ea", P, "agentic-fabriq-coding-agents", null, "Agentic Fabriq offers Coding Agents through early access, with a local MCP broker and server-side credentials.", s["src-vf-fabriq-early"], "high", "Corrects earlier GA status."),
  claim("claim-vf-akto-inline", P, "akto-atlas", PRE, "Akto's docs say Atlas applies policy locally on endpoints, including allowing or denying prompts inline before inference runs.", s["src-vf-akto-atlas"], "medium", "Vendor docs; coverage varies by tool and surface."),
  claim("claim-vf-unbound-hooks", P, "unbound-governance-layer", PRE, "Unbound says every command, file write and MCP call by a coding agent is checked before it runs, using the agents' hooks and managed settings pushed by MDM.", s["src-vf-unbound-product"], "high", "Supersedes the directory description of API-key routing and monitoring only (claim-edp-unbound-monitor is incomplete, not contradicted)."),
  claim("claim-vf-endor-hooks", P, "endor-coding-agent-governance", PRE, "Endor Labs says native agent hooks can block risky shell, file and MCP actions before they execute, and describes this as a guardrail rather than a hardened security boundary.", s["src-vf-endor-docs"], "high", "Vendor docs."),
  claim("claim-vf-ox-daemon", P, "ox-vibesec", PRE, "OX Security's docs say VibeSec runs through a local daemon and native coding-agent hooks, deployable per device or through MDM.", s["src-vf-ox-vibesec-docs"], "high", "Answers the earlier open question on the enforcement point."),
  claim("claim-vf-tego-deploy", P, "tego-platform", null, "Tego says cloud agents connect by API token and local agents through a lightweight script to its cloud control plane.", s["src-vf-tego-platform"], "high", "Vendor platform page."),
  claim("claim-vf-tego-backers", V, "tego-ai", null, "Tego names Unusual Ventures, Geek Ventures, Crescendo Ventures and J-Ventures as backers.", s["src-vf-tego-company"], "high", "No amounts stated."),
  claim("claim-vf-ovalix-backer", V, "ovalix", null, "Ovalix names S Capital VC as a backer.", s["src-vf-ovalix-about"], "high", "No amount stated."),
  claim("claim-vf-raven-agents", P, "raven-runtime-ai-agents", PRE, "Raven says its runtime instrumentation can block unsafe agent actions in production apps in real time, with no code changes or agent SDK.", s["src-vf-raven-agents"], "medium", "Confirms raven.io as the company site."),
  claim("claim-vf-rubrik-ga", P, "rubrik-agent-cloud", PRE, "Rubrik says Agent Cloud is generally available as of 18 Feb 2026 and can block risky writes before they execute.", s["src-vf-rubrik-rac-blog"], "high", "Corrects earlier unknown availability."),
  claim("claim-vf-rubrik-rewind-ea", P, "rubrik-agent-cloud", null, "Rubrik put an updated Agent Rewind into early access on 28 Oct 2026 for Salesforce, Microsoft 365 and Google Workspace.", s["src-vf-rubrik-rewind-ea"], "high", "Rewind is remediation after the action, not prevention."),
  claim("claim-vf-silverfort-gateway", P, "silverfort-ai-agent-security", PRE, "Silverfort says redirected MCP tool calls pass its gateway first and that native integrations with Copilot Studio, Google Cloud Agent Gateway and Bedrock AgentCore Gateway block unauthorized access before execution.", s["src-vf-silverfort-platform"], "high", "Copilot Studio integration is early access."),
  claim("claim-vf-silverfort-fabrix", V, "silverfort", null, "Silverfort announced its acquisition of Fabrix Security on 28 Apr 2026.", s["src-vf-silverfort-fabrix"], "high", "Vendor release."),
  claim("claim-vf-halcyon-seriesc", V, "halcyon", null, "Halcyon closed a $100M Series C led by Evolution Equity Partners at a $1B valuation, bringing total funding to $190M.", s["src-vf-halcyon-seriesc"], "high", "Vendor release, 25 Nov 2024. Mandos lists $184M equity plus debt."),
  claim("claim-vf-threatlocker-seriesf", V, "threatlocker", null, "ThreatLocker announced a $190M Series F led by Elephant on 29 Jul 2026.", s["src-vf-threatlocker-seriesf"], "high", "Vendor release."),
  claim("claim-vf-zimperium-liberty", V, "zimperium", null, "Liberty Strategic Capital acquired a controlling interest in Zimperium for about $525M, announced 29 Mar 2022; SoftBank Corp. remains a minority investor.", s["src-vf-zimperium-liberty"], "high", "Vendor release."),
  claim("claim-vf-oligo-seriesb", V, "oligo-security", null, "Oligo announced a $50M Series B led by Greenfield Partners on 29 Jan 2025, bringing total funding to $80M.", s["src-vf-oligo-seriesb"], "high", "Vendor release. A $60M Series C in Aug 2026 is reported by news but not found on the vendor's site."),
  claim("claim-vf-oligo-blocking", P, "oligo-runtime-platform", PRE, "Oligo says its eBPF sensor blocks exploits in the kernel before attackers can execute them, including in AI applications and agents.", s["src-vf-oligo-blocking"], "medium", "Vendor blog."),
];

export const verificationEvents: CatalogEvent[] = [
  { id: "evt-vf-torq-jit", vendorId: "jit", date: "2026-05-19", kind: "acquisition", title: "Torq acquires Jit", summary: "Announced as completed; price undisclosed. Torq is folding Jit's AI Context Graph into its AI SOC Platform. What happens to Jit's AppSec bundle is not stated.", sourceId: "src-vf-torq-jit-siliconangle" },
  { id: "evt-vf-zimperium-liberty", vendorId: "zimperium", date: "2022-03-29", kind: "acquisition", title: "Liberty Strategic Capital acquires Zimperium", summary: "Controlling interest acquired for about $525M; SoftBank Corp. stays a minority investor.", sourceId: "src-vf-zimperium-liberty" },
  { id: "evt-vf-silverfort-fabrix", vendorId: "silverfort", date: "2026-04-28", kind: "acquisition", title: "Silverfort acquires Fabrix Security", summary: "Fabrix's AI decisioning engine to be combined with Silverfort runtime access protection; most joint capabilities expected in the second half of 2026.", sourceId: "src-vf-silverfort-fabrix" },
  { id: "evt-vf-a16y-rename", vendorId: "autonomous-security", date: null, kind: "rename", title: "MCPTotal renames to Autonomous Security", summary: "The company that began as MCPTotal in early 2025 now operates as Autonomous Security.", sourceId: "src-vf-a16y-rename" },
  { id: "evt-vf-certiv-launch", vendorId: "certiv", date: "2026-03-16", kind: "launch", title: "Certiv comes out of stealth", summary: "Launch with a $4.2M pre-seed and a runtime assurance layer for AI agents.", sourceId: "src-vf-certiv-launch" },
  { id: "evt-vf-rubrik-rac-ga", vendorId: "rubrik", date: "2026-02-18", kind: "availability_note", title: "Rubrik Agent Cloud generally available", summary: "Agent Cloud's monitoring and governance pillars announced as generally available.", sourceId: "src-vf-rubrik-rac-blog" },
  { id: "evt-vf-rubrik-rewind-ea", vendorId: "rubrik", date: "2026-10-28", kind: "availability_note", title: "Updated Agent Rewind enters early access", summary: "Early access for Salesforce, Microsoft 365 and Google Workspace.", sourceId: "src-vf-rubrik-rewind-ea" },
  { id: "evt-vf-airlock-agentic", vendorId: "airlock-digital", date: null, kind: "launch", title: "Airlock Digital launches Agentic Control", summary: "Available with v7.1 for Codex and Claude after a Black Hat USA 2026 preview.", sourceId: "src-vf-airlock-launch" },
];
