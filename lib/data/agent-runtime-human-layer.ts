import type { Claim, Product, Source, Vendor } from "../schema";

// Peers around Bay (agent runtime enforcement) and GhostEye (human-layer attack simulation), 2026-11-23.
// Research candidates only. Mostly funding-announcement coverage plus a few first-party pages.
// Sharing a category with Bay or GhostEye does not make a vendor a direct competitor.
// See docs/market-research/bay-ghosteye-profiles-2026-11.md ("Others in the space").

const CHECKED = "2026-11-23";

type V = Omit<Vendor, "verificationStatus" | "formerNames" | "identityScopes"> & { identityScopes?: Vendor["identityScopes"] };
const vendor = (v: V): Vendor => ({ formerNames: [], identityScopes: ["not_an_identity_control"], verificationStatus: "research_candidate", ...v });

export const runtimeHumanVendors: Vendor[] = [
  // Agent runtime
  vendor({
    id: "manifold-security",
    slug: "manifold-security",
    name: "Manifold",
    website: "https://www.manifold.security/",
    positioning: "AI detection and response (AIDR) for agents on enterprise endpoints, especially coding agents. Founded 2025 in California by the team behind Laiyer AI, which Protect AI acquired.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["endpoint-security", "software-supply-chain"],
    identityScopes: ["agent"],
    openQuestions: ["Detect-and-respond versus block-before-run: which actions can it stop inline?", "Manifest (agent supply chain mapping, Apr 2026) scope not checked."],
  }),
  vendor({
    id: "capsule-security",
    slug: "capsule-security",
    name: "Capsule Security",
    website: "https://www.capsulesecurity.io/",
    positioning: "Tel Aviv startup with a runtime trust layer that checks each agent tool call and data access as it happens; publishes ClawGuard, an open-source pre-invocation checkpoint for OpenClaw.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["mcp-security"],
    identityScopes: ["agent"],
    openQuestions: ["HQ is Tel Aviv per most coverage; one aggregator lists Boston.", "Coverage names Copilot Studio, ServiceNow and Agentforce support; full platform list not checked."],
  }),
  vendor({
    id: "air-security",
    slug: "air-security",
    name: "AIR Security",
    website: "https://www.air.security/",
    positioning: "New York startup building an inline firewall between agents and the skills, plugins and MCP servers they pull in; screens what enters an agent's context and blocks untrusted tools at runtime.",
    primaryCategoryIds: ["mcp-security"],
    adjacentCategoryIds: ["agentic-runtime"],
    identityScopes: ["agent"],
    openQuestions: ["Founded Feb 2026; customer count (20+) is vendor-reported."],
  }),
  vendor({
    id: "kontext-security",
    slug: "kontext-security",
    name: "Kontext Security",
    website: "https://kontext.security/",
    positioning: "Munich startup whose runtime platform sits between agents and the tools they use, judging each action by agent identity, task, target and request, with an observe-first then enforce rollout.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["agent-identity"],
    identityScopes: ["agent"],
    openQuestions: ["Legal entity per one aggregator: Cobrowser Technology GmbH; the site footer names none.", "Reported as $4M or EUR 3.5M depending on the outlet."],
  }),
  // Human layer
  vendor({
    id: "adaptive-security",
    slug: "adaptive-security",
    name: "Adaptive Security",
    website: "https://www.adaptivesecurity.com/",
    positioning: "New York company (launched 2023) running deepfake persona simulations over voice, SMS and email, triage of reported messages and per-person risk scoring. Backed by a16z and the OpenAI Startup Fund.",
    primaryCategoryIds: ["security-awareness"],
    adjacentCategoryIds: ["email-security"],
    openQuestions: ["The 100+ customer figure dates from Apr 2025.", "Not the same company as Adaptive Shield (SSPM), which is a separate record."],
  }),
  vendor({
    id: "jericho-security",
    slug: "jericho-security",
    name: "Jericho Security",
    website: "https://www.jerichosecurity.com/",
    positioning: "New York company using agentic AI to run personalized phishing, SMS, voice and video simulations, with generated training and a phishing triage center. Holds a $1.8M AFWERX contract.",
    primaryCategoryIds: ["security-awareness"],
    adjacentCategoryIds: ["email-security"],
    openQuestions: ["Coverage conflicts on whether deepfake voice/video is for simulation only or also detection.", "No commercial customers named."],
  }),
  vendor({
    id: "hoxhunt",
    slug: "hoxhunt",
    name: "Hoxhunt",
    website: "https://hoxhunt.com/",
    positioning: "Established human risk management platform (conceived 2016, 200+ employees): adaptive, gamified phishing training, behavior risk analytics and automated handling of user-reported threats.",
    primaryCategoryIds: ["security-awareness"],
    adjacentCategoryIds: ["email-security"],
    openQuestions: ["Deepfake simulation coverage comes from Hoxhunt's own comparison blog; scope by edition not checked."],
  }),
  // Agent runtime, batch 2
  vendor({ id: "asymptote-labs", slug: "asymptote-labs", name: "Asymptote Labs", website: "https://asymptotelabs.ai/", positioning: "New York startup (2025) behind Beacon, an MIT-licensed endpoint telemetry layer that records what coding and other agents do, plus a paid platform that can block risky agent actions.", primaryCategoryIds: ["agentic-runtime"], adjacentCategoryIds: ["endpoint-security", "agent-observability"], identityScopes: ["agent"], openQuestions: ["Website domain from a tools directory, not a first-party page.", "No customers named; paid platform scope not checked."] }),
  vendor({ id: "rein-security", slug: "rein-security", name: "Rein Security", website: "https://www.reinsec.io/", positioning: "New York and Tel Aviv company (2024) that began in application runtime security and extended a patented sidecar to where AI agents execute actions, plus agent supply chain security.", primaryCategoryIds: ["agentic-runtime"], adjacentCategoryIds: ["app-runtime"], identityScopes: ["agent"], openQuestions: ["Lemonade and Dun & Bradstreet are vendor-named customers.", "Sidecar deployment model and supported runtimes not checked."] }),
  vendor({ id: "geordie-ai", slug: "geordie-ai", name: "Geordie AI", website: "https://www.geordie.ai/", positioning: "London security and governance platform for AI agents across cloud, code and endpoint, with Beam, a runtime remediation suite that shapes and constrains agent behavior.", primaryCategoryIds: ["agentic-runtime"], adjacentCategoryIds: ["ai-governance"], identityScopes: ["agent"], openQuestions: [ "Total raised is $36.5M per SecurityWeek and $43M per one aggregator."] }),
  vendor({ id: "arcjet", slug: "arcjet", name: "Arcjet", website: "https://arcjet.com/", positioning: "Developer security company whose SDKs run security checks inside application and agent code; added agent runtime security (observe, enforce, audit) in Sep 2026 and a coding-agent runtime offering.", primaryCategoryIds: ["agentic-runtime"], adjacentCategoryIds: ["app-runtime", "ai-coding-assistant-security", "endpoint-control"], identityScopes: ["agent"], openQuestions: ["Which clients and versions enforce the required policy during an outage?", "Headquarters is reported as San Francisco and Austin in different outlets."] }),
  vendor({ id: "eve-security", slug: "eve-security", name: "Eve Security", website: "https://eve.security/", positioning: "Runtime security layer that turns security policy into deterministic enforcement for AI agents, with discovery and remediation across Databricks, Copilot Studio, AgentCore, Bedrock and Glean.", primaryCategoryIds: ["agentic-runtime"], adjacentCategoryIds: ["ai-governance"], identityScopes: ["agent"], openQuestions: ["HQ not confirmed on the company site."] }),
  vendor({ id: "codeintegrity", slug: "codeintegrity", name: "CodeIntegrity", website: "https://www.codeintegrity.ai/", positioning: "San Francisco startup building a deterministic runtime control layer between AI agents and the enterprise systems they touch. Known for a research compromise of Notion's AI features.", primaryCategoryIds: ["agentic-runtime"], adjacentCategoryIds: ["ai-application-security"], identityScopes: ["agent"], openQuestions: [ "Round reported as $4.8M (GeekWire headline) and $5M (body and other outlets)."] }),
  // Human layer, batch 2
  vendor({ id: "doppel", slug: "doppel", name: "Doppel", website: "https://www.doppel.com/", positioning: "Social engineering defense platform (Doppel Vision) for brand and executive protection, plus Doppel Simulation: multi-channel AI phishing, vishing and deepfake simulations built from real detected threats.", primaryCategoryIds: ["digital-risk-protection"], adjacentCategoryIds: ["security-awareness"], openQuestions: ["Simulation channels expanded after launch (voice added later); confirm current list.", "Brand protection side is not profiled here."] }),
  vendor({ id: "brightside-ai", slug: "brightside-ai", name: "Brightside AI", website: "https://www.brside.com/", positioning: "Swiss security awareness platform with OSINT-personalized phishing, live AI vishing calls with voice cloning, and consent-based deepfake video simulations.", primaryCategoryIds: ["security-awareness"], adjacentCategoryIds: [], openQuestions: ["Funding and size not found.", "Swiss HQ comes from a directory listing."] }),
  vendor({ id: "breacher-ai", slug: "breacher-ai", name: "Breacher.ai", website: "https://breacher.ai/", positioning: "Orlando company running red-team style deepfake social engineering: agentic voice, live deepfake video and help-desk verification tests, sold self-serve and as managed engagements.", primaryCategoryIds: ["security-awareness"], adjacentCategoryIds: ["pentest-program"], openQuestions: ["Sources are mostly the company's own press releases.", "Funding and customers not found."] }),
];

type P = Omit<Product, "useCaseIds" | "identityScopes"> & Partial<Pick<Product, "useCaseIds" | "identityScopes">>;
const product = (p: P): Product => ({ useCaseIds: [], identityScopes: ["not_an_identity_control"], ...p });

export const runtimeHumanProducts: Product[] = [
  product({ id: "manifold-aidr", slug: "manifold-aidr", vendorId: "manifold-security", name: "Manifold AIDR", positioning: "Real-time map of agents on endpoints with the tools they call, systems they reach and actions they take; quarantine, remediate or terminate rogue agents.", primaryCategoryIds: ["agentic-runtime"], adjacentCategoryIds: ["endpoint-security"], deployment: ["unknown"], identityScopes: ["agent"], availability: "generally_available", availabilityNote: "Seed-stage product; availability stage not stated in coverage.", officialUrl: "https://www.manifold.security/" }),
  product({ id: "capsule-runtime", slug: "capsule-runtime", vendorId: "capsule-security", name: "Capsule runtime platform and ClawGuard", positioning: "Evaluates every tool invocation and data access inside the agent's execution path; maps agent use through EDR and identity-provider integrations. ClawGuard is the open-source enforcer.", primaryCategoryIds: ["agentic-runtime"], adjacentCategoryIds: ["mcp-security"], deployment: ["saas", "open_source"], identityScopes: ["agent"], availability: "generally_available", availabilityNote: "Launched from stealth 15 Apr 2026.", officialUrl: "https://helpnetsecurity.com/2026/04/15/capsule-security-platform/" }),
  product({ id: "air-agent-firewall", slug: "air-agent-firewall", vendorId: "air-security", name: "AIR inline agent firewall", positioning: "Discovers agents across endpoints, cloud and SaaS, re-checks their components over time, blocks untrusted tools and injected instructions, and offers a marketplace of pre-cleared add-ons.", primaryCategoryIds: ["mcp-security"], adjacentCategoryIds: ["agentic-runtime"], deployment: ["unknown"], identityScopes: ["agent"], availability: "generally_available", availabilityNote: "Live at the 1 Sep 2026 launch per coverage.", officialUrl: "https://siliconangle.com/2026/09/01/air-security-launches-with-50m-to-build-a-firewall-for-ai-agents/" }),
  product({ id: "kontext-runtime", slug: "kontext-runtime", vendorId: "kontext-security", name: "Kontext runtime enforcement", positioning: "Policy decision per agent action using identity, task, resource and requested action; observe mode first, then enforce mode to deny unauthorized actions; keeps a decision record.", primaryCategoryIds: ["agentic-runtime"], adjacentCategoryIds: ["agent-identity"], deployment: ["unknown"], identityScopes: ["agent"], availability: "unknown", availabilityNote: "Seed-stage launch 24 Sep 2026; availability not stated.", officialUrl: "https://www.securityweek.com/kontext-security-emerges-with-4-million-for-ai-agent-runtime-controls/amp/" }),
  product({ id: "adaptive-platform", slug: "adaptive-platform", vendorId: "adaptive-security", name: "Adaptive Security platform", positioning: "Deepfake persona simulations across voice, SMS and email, real-time triage that scores reported messages, and AI risk scoring that updates with each interaction.", primaryCategoryIds: ["security-awareness"], adjacentCategoryIds: ["email-security"], deployment: ["saas"], availability: "generally_available", availabilityNote: "Commercial since 2023.", officialUrl: "https://www.adaptivesecurity.com/blog/43-million-funding-announcement" }),
  product({ id: "jericho-platform", slug: "jericho-platform", vendorId: "jericho-security", name: "Jericho Security platform", positioning: "AI-generated email, SMS, voice and video simulations personalized by role and past responses, generated micro-training, and a phishing triage center.", primaryCategoryIds: ["security-awareness"], adjacentCategoryIds: ["email-security"], deployment: ["saas"], availability: "generally_available", availabilityNote: "Self-serve sign-up with a seven-day trial for SMBs per 2025 coverage; freemium tier also reported.", officialUrl: "https://www.carahsoft.com/jericho-security/solutions" }),
  product({ id: "hoxhunt-hrm", slug: "hoxhunt-hrm", vendorId: "hoxhunt", name: "Hoxhunt Human Risk Management Platform", positioning: "Adaptive phishing training, behavior risk console and automated remediation of user-reported threats in one platform.", primaryCategoryIds: ["security-awareness"], adjacentCategoryIds: ["email-security"], deployment: ["saas"], availability: "generally_available", availabilityNote: "Platform launched as HRM in Feb 2023.", officialUrl: "https://web.archive.org/web/20260206225000/https://hoxhunt.com/ai-info-page" }),
  product({ id: "asymptote-beacon", slug: "asymptote-beacon", vendorId: "asymptote-labs", name: "Beacon and Asymptote platform", positioning: "Beacon hooks into 23+ agent harnesses (Claude Code, Codex, Cursor and others) and writes a normalized record of agent actions; the paid platform adds detection and blocking.", primaryCategoryIds: ["agentic-runtime"], adjacentCategoryIds: ["endpoint-security"], deployment: ["open_source", "saas"], identityScopes: ["agent"], availability: "generally_available", availabilityNote: "Beacon released May 2026 under MIT; macOS install via Homebrew.", officialUrl: "https://helpnetsecurity.com/2026/06/22/agent-beacon-open-source-telemetry-layer-ai-agents/" }),
  product({ id: "rein-runtime", slug: "rein-runtime", vendorId: "rein-security", name: "Rein runtime platform", positioning: "Patented sidecar that runs where agents execute, giving visibility into the code an agent runs and resources it touches, real-time guardrails, and agent supply chain security without a gateway or proxy.", primaryCategoryIds: ["agentic-runtime"], adjacentCategoryIds: ["app-runtime"], deployment: ["unknown"], identityScopes: ["agent"], availability: "generally_available", availabilityNote: "Application runtime product launched Jan 2026; agent coverage announced with the Oct 2026 Series A.", officialUrl: "https://securityweek.com/rein-security-raises-25-million-to-guard-ai-agents-at-runtime" }),
  product({ id: "geordie-platform", slug: "geordie-platform", vendorId: "geordie-ai", name: "Geordie platform and Beam", useCaseIds: ["uc-agentic-endpoint"], positioning: "Independent view of agent access and behavior across agent types, with Beam for runtime remediation using context engineering.", primaryCategoryIds: ["agentic-runtime"], adjacentCategoryIds: ["ai-governance"], deployment: ["saas"], identityScopes: ["agent"], availability: "generally_available", availabilityNote: "Beam introduced earlier in 2026 per coverage.", officialUrl: "https://geordie.work/product/" }),
  product({
    id: "arcjet-agent-runtime", slug: "arcjet-agent-runtime", vendorId: "arcjet",
    name: "Arcjet agent runtime security",
    positioning: "Arcjet Guards check actions inside applications. In supported coding assistants, a hook can deny a credential-file read before the tool runs.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["app-runtime", "ai-coding-assistant-security", "endpoint-control"],
    deployment: ["saas"], identityScopes: ["agent"], availability: "generally_available",
    availabilityNote: "The agent runtime launched in September 2026. Hook coverage and timeout behavior depend on the coding client.",
    officialUrl: "https://docs.arcjet.com/coding-agents/",
    useCaseIds: ["uc-agentic-endpoint", "uc-developer-endpoint", "uc-sensitive-data"],
  }),
  product({ id: "eve-runtime", slug: "eve-runtime", vendorId: "eve-security", name: "Eve runtime security layer", positioning: "Observability, governance and deterministic enforcement for agents, with discovery, enforcement and automated remediation on Databricks, Copilot Studio, AgentCore, Bedrock and Glean.", primaryCategoryIds: ["agentic-runtime"], adjacentCategoryIds: ["ai-governance"], deployment: ["unknown"], identityScopes: ["agent"], availability: "generally_available", availabilityNote: "Platform coverage per Sep 2026 funding report.", officialUrl: "https://siliconangle.com/2026/09/15/846026/" }),
  product({ id: "codeintegrity-runtime", slug: "codeintegrity-runtime", vendorId: "codeintegrity", name: "CodeIntegrity runtime control layer", positioning: "Deterministic control layer between agents and enterprise systems with tool and data governance and execution evidence.", primaryCategoryIds: ["agentic-runtime"], adjacentCategoryIds: ["ai-application-security"], deployment: ["unknown"], identityScopes: ["agent"], availability: "unknown", availabilityNote: "Seed-stage; enterprise deployments mentioned but availability not stated.", officialUrl: "https://www.geekwire.com/2026/codeintegrity-raises-4-8m-to-put-permanent-guardrails-on-unpredictable-ai-agents/" }),
  product({ id: "doppel-simulation", slug: "doppel-simulation", vendorId: "doppel", name: "Doppel Simulation", positioning: "Threat-informed simulations across email, SMS, messaging apps, voice and meeting apps, deepfake-enabled training, and one-click conversion of real detected phishing into campaigns.", primaryCategoryIds: ["security-awareness"], adjacentCategoryIds: ["digital-risk-protection"], deployment: ["saas"], availability: "generally_available", availabilityNote: "Launched 20 Aug 2025; voice simulations added weeks later.", officialUrl: "https://www.doppel.com/product/simulation" }),
  product({ id: "brightside-platform", slug: "brightside-platform", vendorId: "brightside-ai", name: "Brightside AI platform", positioning: "Interactive awareness courses plus AI phishing, live vishing calls and deepfake video simulations; hybrid email-plus-voice campaigns; digital footprint monitoring for leaders.", primaryCategoryIds: ["security-awareness"], adjacentCategoryIds: [], deployment: ["saas"], availability: "generally_available", availabilityNote: "Vishing is also sold as an add-on alongside other awareness tools.", officialUrl: "https://www.brside.com/security-awareness-training" }),
  product({ id: "breacher-oses", slug: "breacher-oses", vendorId: "breacher-ai", name: "Breacher.ai OSES AI Vishing Simulator and red team engagements", positioning: "Agentic deepfake voice simulations with a risk score, live deepfake video in meeting apps, and managed mini red team tests of help-desk verification.", primaryCategoryIds: ["security-awareness"], adjacentCategoryIds: ["pentest-program"], deployment: ["saas"], availability: "generally_available", availabilityNote: "Self-serve simulator listed from $199 a month (Oct 2026 release); managed engagements priced separately.", officialUrl: "https://breacher.ai/" }),
];

const src = (x: Omit<Source, "canonicalUrl" | "retrievedAt">): Source => ({ ...x, canonicalUrl: x.url, retrievedAt: CHECKED });

export const runtimeHumanSources: Source[] = [
  src({ id: "src-rh-manifold-securityweek", title: "SecurityWeek — Manifold raises $8 million for AI detection and response", url: "https://www.securityweek.com/manifold-raises-8-million-for-ai-detection-and-response/", publisher: "SecurityWeek", sourceType: "news", publishedAt: "2026-03-18", volatility: "moderate", excerpt: "Manifold, founded 2025 in California, raised an $8M seed led by Costanoa with Cherry Ventures and Rain Capital; it maps agents' tools, systems and actions and can quarantine or terminate rogue agents." }),
  src({ id: "src-rh-capsule-hns", title: "Help Net Security — Capsule Security debuts with $7 million funding", url: "https://helpnetsecurity.com/2026/04/15/capsule-security-platform/", publisher: "Help Net Security", sourceType: "news", publishedAt: "2026-04-15", volatility: "moderate", excerpt: "Capsule launches with a $7M seed led by Lama Partners and Forgepoint Capital International, plus ClawGuard, an open-source enforcer adding a checkpoint before agents run tool calls." }),
  src({ id: "src-rh-air-siliconangle", title: "SiliconANGLE — AIR Security launches with $50M to build a firewall for AI agents", url: "https://siliconangle.com/2026/09/01/air-security-launches-with-50m-to-build-a-firewall-for-ai-agents/", publisher: "SiliconANGLE", sourceType: "news", publishedAt: "2026-09-01", volatility: "moderate", excerpt: "AIR Security launches with $50M across a Sequoia-led $10M round and a Greenoaks-led $40M round, to screen skills, plugins and MCP servers entering agents' context and block untrusted ones at runtime." }),
  src({ id: "src-rh-kontext-securityweek", title: "SecurityWeek — Kontext Security emerges with $4 million for AI agent runtime controls", url: "https://www.securityweek.com/kontext-security-emerges-with-4-million-for-ai-agent-runtime-controls/amp/", publisher: "SecurityWeek", sourceType: "news", publishedAt: null, volatility: "moderate", excerpt: "Munich-based Kontext raised $4M led by 42CAP with a16z CSX and HTGF; its platform sits between agents and tools and evaluates actions in real time, starting in observe mode before enforcing." }),
  src({ id: "src-rh-kontext-htgf", title: "HTGF — Kontext raises $4M to stop AI agents from going rogue at work", url: "https://www.htgf.de/en/kontext-raises-4m-to-stop-ai-agents-from-going-rogue-at-work/", publisher: "High-Tech Gruenderfonds (investor)", sourceType: "press_release", publishedAt: "2026-09-24", volatility: "stable", excerpt: "Investor-published announcement of Kontext's $4M round led by 42CAP with a16z CSX and HTGF, to grow engineering and its runtime enforcement platform." }),
  src({ id: "src-rh-adaptive-blog", title: "Adaptive Security — We've raised $43M from a16z and the OpenAI Startup Fund", url: "https://www.adaptivesecurity.com/blog/43-million-funding-announcement", publisher: "Adaptive Security", sourceType: "press_release", publishedAt: "2025-04-02", volatility: "stable", excerpt: "Company post on its $43M round led by a16z and the OpenAI Startup Fund, describing deepfake persona simulations over voice, SMS and email, reported-message triage and AI risk scoring." }),
  src({ id: "src-rh-adaptive-extension", title: "SiliconANGLE — AI phishing simulation startup Adaptive Security gets OpenAI funding boost", url: "https://siliconangle.com/2025/09/09/ai-phishing-simulation-startup-adaptive-security-gets-openai-funding-boost/", publisher: "SiliconANGLE", sourceType: "news", publishedAt: "2025-09-09", volatility: "stable", excerpt: "Adaptive adds a further OpenAI Startup Fund investment, bringing total raised to $55M." }),
  src({ id: "src-rh-jericho-venturebeat", title: "VentureBeat — Jericho Security raises $15M to stop deepfake fraud", url: "https://venturebeat.com/ai/is-that-really-your-boss-calling-jericho-security-raises-15m-to-stop-deepfake-fraud-thats-cost-businesses-200m-in-2025-alone", publisher: "VentureBeat", sourceType: "news", publishedAt: "2025-04-24", volatility: "stable", excerpt: "New York-based Jericho raises a $15M Series A led by Era Fund; agentic simulations span email, text, voice and video; it holds a $1.8M AFWERX contract." }),
  src({ id: "src-rh-jericho-carahsoft", title: "Carahsoft — Jericho Security product overview", url: "https://www.carahsoft.com/jericho-security/solutions", publisher: "Carahsoft (reseller)", sourceType: "vendor_marketing", publishedAt: null, volatility: "moderate", excerpt: "Reseller overview lists AI-generated email, SMS and voice simulations, generated job-specific training, and an AI-driven phishing triage center." }),
  src({ id: "src-rh-hoxhunt-info", title: "Hoxhunt — company information page (archived copy; original page removed)", url: "https://web.archive.org/web/20260206225000/https://hoxhunt.com/ai-info-page", publisher: "Hoxhunt", sourceType: "vendor_marketing", publishedAt: null, volatility: "moderate", excerpt: "Hoxhunt describes a human risk management platform combining awareness training, behavioral risk analytics and automated threat remediation, with 200+ employees." }),
  src({ id: "src-rh-asymptote-tnw", title: "The Next Web — Asymptote Labs raises $5.5M to track and control what AI agents do", url: "https://thenextweb.com/news/asymptote-labs-5-5m-seed-ai-agent-security", publisher: "The Next Web", sourceType: "news", publishedAt: "2026-10-20", volatility: "moderate", excerpt: "New York startup raises a $5.5M seed led by Tower Research Ventures; makes Beacon, a free open-source agent activity recorder, and sells a paid platform that can block risky agent actions." }),
  src({ id: "src-rh-asymptote-beacon", title: "Help Net Security — Agent Beacon: open-source telemetry layer for AI agents", url: "https://helpnetsecurity.com/2026/06/22/agent-beacon-open-source-telemetry-layer-ai-agents/", publisher: "Help Net Security", sourceType: "news", publishedAt: "2026-06-22", volatility: "moderate", excerpt: "Beacon configures telemetry for agent runtimes and writes a normalized record of what each agent does across local, CI and cloud-agent surfaces." }),
  src({ id: "src-rh-rein-securityweek", title: "SecurityWeek — Rein Security raises $25 million to guard AI agents at runtime", url: "https://securityweek.com/rein-security-raises-25-million-to-guard-ai-agents-at-runtime", publisher: "SecurityWeek", sourceType: "news", publishedAt: "2026-10-08", volatility: "moderate", excerpt: "Rein, founded 2024 in Tel Aviv and New York, raises a $25M Series A (total $35M); its platform operates where agents execute actions with visibility, guardrails, governance and agent supply chain security." }),
  src({ id: "src-rh-rein-pr", title: "PR Newswire via KuCoin News — Rein Security completes $25M Series A", url: "https://www.kucoin.com/news/flash/rein-security-completes-25m-series-a-funding-to-secure-enterprise-ai-agents", publisher: "Rein Security (press release, syndicated)", sourceType: "press_release", publishedAt: "2026-10-08", volatility: "stable", excerpt: "Release says the platform uses patented sidecar technology where agents execute, and names Lemonade and Dun & Bradstreet as protected deployments." }),
  src({ id: "src-rh-geordie-balderton", title: "Balderton — Geordie raises $30M to help enterprises securely adopt agentic AI at scale", url: "https://www.balderton.com/news/geordie-raises-30m-to-help-enterprises-securely-adopt-agentic-ai-at-scale/", publisher: "Balderton (lead investor)", sourceType: "press_release", publishedAt: "2026-05-28", volatility: "stable", excerpt: "Geordie AI closes a $30M Series A led by Balderton for its security and governance platform for AI agents, including Beam, a runtime remediation suite using context engineering." }),
  src({ id: "src-rh-arcjet-hns", title: "Help Net Security — Arcjet brings security controls and audit trails to AI agents", url: "https://www.helpnetsecurity.com/2026/09/18/arcjet-agent-runtime-security/", publisher: "Help Net Security", sourceType: "news", publishedAt: "2026-09-18", volatility: "moderate", excerpt: "Arcjet launches agent runtime security built on observe, enforce and audit: an inventory of agents and runs, policy on actions, and an audit trail." }),
  src({ id: "src-rh-arcjet-guards", title: "Arcjet blog — Introducing Arcjet Guards: security inside the agent loop", url: "https://arcjet.com/blog/introducing-arcjet-guards-security-inside-the-agent-loop", publisher: "Arcjet", sourceType: "vendor_marketing", publishedAt: null, volatility: "fast", excerpt: "Arcjet Guards runs security rules inside agent tool handlers, queue consumers and workflow steps, where proxies and WAFs cannot see." }),
  src({ id: "src-rh-eve-siliconangle", title: "SiliconANGLE — Eve Security bags $4.5M in funding to stop malicious AI agents at runtime", url: "https://siliconangle.com/2026/09/15/846026/", publisher: "SiliconANGLE", sourceType: "news", publishedAt: "2026-09-15", volatility: "moderate", excerpt: "Eve raises $4.5M led by Run Ventures, extending its seed to $7.5M; its runtime layer adds discovery, enforcement and remediation across Databricks, Copilot Studio, AgentCore, Bedrock and Glean." }),
  src({ id: "src-rh-codeintegrity-geekwire", title: "GeekWire — CodeIntegrity raises funding to put permanent guardrails on unpredictable AI agents", url: "https://www.geekwire.com/2026/codeintegrity-raises-4-8m-to-put-permanent-guardrails-on-unpredictable-ai-agents/", publisher: "GeekWire", sourceType: "news", publishedAt: null, volatility: "moderate", excerpt: "CodeIntegrity, led by CEO Steven Jung and CTO Abi Raghuram, announces a seed round led by Syn Ventures to build runtime guardrails for agentic AI applications." }),
  src({ id: "src-rh-doppel-simulation", title: "Doppel — Simulation product page", url: "https://www.doppel.com/product/simulation", publisher: "Doppel", sourceType: "vendor_marketing", publishedAt: null, volatility: "fast", excerpt: "Product page describes threat-informed campaigns across email, voice calls, meeting apps and messaging, deepfake-enabled training, and turning real detected phishing into simulations." }),
  src({ id: "src-rh-doppel-launch", title: "Help Net Security — Doppel Simulation combats social engineering attacks", url: "https://www.helpnetsecurity.com/2025/08/21/doppel-simulation-combats-social-engineering-attacks/", publisher: "Help Net Security", sourceType: "news", publishedAt: "2025-08-21", volatility: "stable", excerpt: "Doppel launches Simulation as an expansion of its Doppel Vision platform, using autonomous AI phishing agents for security awareness training and social engineering pentesting." }),
  src({ id: "src-rh-brightside-sat", title: "Brightside AI — Security awareness training", url: "https://www.brside.com/security-awareness-training", publisher: "Brightside AI", sourceType: "vendor_marketing", publishedAt: null, volatility: "fast", excerpt: "Product page lists multi-channel coverage across email, deepfakes and vishing, a curriculum up to AI-generated threats, and modular digital footprint monitoring." }),
  src({ id: "src-rh-breacher-oses", title: "24-7 Press Release — Breacher.ai launches OSES AI Vishing Simulator", url: "https://www.financialcontent.com/article/247pressrelease-2026-10-28-press-release-oses-ai-vishing-simulator-launch", publisher: "Breacher.ai (press release)", sourceType: "press_release", publishedAt: "2026-10-28", volatility: "moderate", excerpt: "Breacher.ai launches a self-serve agentic deepfake voice simulator from $199 a month, alongside managed delivery and its OSES risk score." }),
  src({ id: "src-rh-breacher-video", title: "24-7 Press Release — Breacher.ai adds live deepfake video avatars", url: "https://www.24-7pressrelease.com/press-release/532496/breacherai-adds-live-deepfake-video-avatars-to-its-ai-social-engineering-simulation-platform", publisher: "Breacher.ai (press release)", sourceType: "press_release", publishedAt: "2026-03-07", volatility: "stable", excerpt: "Breacher.ai adds live deepfake video conferencing as a simulation channel in its AI social engineering simulation platform." }),
];

function claim(id: string, statement: string, subjectType: Claim["subjectType"], subjectId: string, source: Source, notes: string, confidence: Claim["confidence"] = "medium"): Claim {
  return {
    id, statement, subjectType, subjectId, capabilityId: null, polarity: "asserts",
    sourceId: source.id, sourceUrl: source.url, sourceType: source.sourceType, publishedAt: source.publishedAt,
    observedAt: CHECKED, effectiveFrom: null, effectiveTo: null, confidence,
    verificationStatus: source.sourceType === "news" || source.sourceType === "review" ? "needs_review" : "vendor_published",
    lastCheckedAt: CHECKED, conflictsWith: [], notes,
  };
}

const s = Object.fromEntries(runtimeHumanSources.map((x) => [x.id, x])) as Record<string, Source>;

export const runtimeHumanClaims: Claim[] = [
  claim("claim-rh-manifold-seed", "Manifold raised an $8M seed led by Costanoa Ventures in Mar 2026.", "vendor", "manifold-security", s["src-rh-manifold-securityweek"], "Funding announcement coverage."),
  claim("claim-rh-manifold-aidr", "Manifold maps agents on endpoints with the tools they call, systems they access and actions they take, and lets teams quarantine, remediate or terminate rogue agents.", "product", "manifold-aidr", s["src-rh-manifold-securityweek"], "Vendor description reported in news."),
  claim("claim-rh-capsule-seed", "Capsule Security launched from stealth in Apr 2026 with a $7M seed led by Lama Partners and Forgepoint Capital International.", "vendor", "capsule-security", s["src-rh-capsule-hns"], "Funding announcement coverage."),
  claim("claim-rh-capsule-clawguard", "Capsule publishes ClawGuard, an open-source enforcer that adds a checkpoint before agents execute tool calls.", "product", "capsule-runtime", s["src-rh-capsule-hns"], "From launch coverage."),
  claim("claim-rh-air-launch", "AIR Security launched in Sep 2026 with $50M: a $10M round led by Sequoia and a $40M round led by Greenoaks.", "vendor", "air-security", s["src-rh-air-siliconangle"], "Founders are Unit 8200 alumni; about 40 employees per coverage."),
  claim("claim-rh-air-firewall", "AIR Security screens the skills, plugins and MCP servers entering an agent's context and blocks untrusted tools and injected instructions at runtime.", "product", "air-agent-firewall", s["src-rh-air-siliconangle"], "From launch coverage."),
  claim("claim-rh-kontext-seed", "Kontext Security, based in Munich, announced $4M led by 42CAP with a16z CSX and HTGF on 24 Sep 2026.", "vendor", "kontext-security", s["src-rh-kontext-htgf"], "Investor-published release.", "high"),
  claim("claim-rh-kontext-modes", "Kontext evaluates each agent action against policy in real time, running first in observe mode and then in enforce mode to deny unauthorized actions.", "product", "kontext-runtime", s["src-rh-kontext-securityweek"], "From launch coverage."),
  claim("claim-rh-adaptive-funding", "Adaptive Security raised $43M led by a16z and the OpenAI Startup Fund in Apr 2025, OpenAI's first cybersecurity investment.", "vendor", "adaptive-security", s["src-rh-adaptive-blog"], "Company announcement.", "high"),
  claim("claim-rh-adaptive-extension", "A further OpenAI Startup Fund investment in Sep 2025 brought Adaptive Security's total raised to $55M.", "vendor", "adaptive-security", s["src-rh-adaptive-extension"], "News coverage; the added amount was not disclosed."),
  claim("claim-rh-adaptive-product", "Adaptive combines deepfake persona simulations across voice, SMS and email with triage of reported messages and per-person AI risk scoring.", "product", "adaptive-platform", s["src-rh-adaptive-blog"], "Publisher-reported."),
  claim("claim-rh-jericho-funding", "Jericho Security raised a $15M Series A led by Era Fund in Apr 2025 and holds a $1.8M AFWERX contract.", "vendor", "jericho-security", s["src-rh-jericho-venturebeat"], "News coverage."),
  claim("claim-rh-jericho-product", "Jericho's platform generates email, SMS and voice simulations, job-specific micro-training and an AI phishing triage center.", "product", "jericho-platform", s["src-rh-jericho-carahsoft"], "Reseller-published overview."),
  claim("claim-rh-hoxhunt-hrm", "Hoxhunt describes a human risk management platform that combines awareness training, behavioral risk analytics and automated threat remediation.", "product", "hoxhunt-hrm", s["src-rh-hoxhunt-info"], "Publisher-reported."),
  claim("claim-rh-asymptote-seed", "Asymptote Labs raised a $5.5M seed led by Tower Research Ventures in Oct 2026.", "vendor", "asymptote-labs", s["src-rh-asymptote-tnw"], "Funding coverage; Lytical, 1984 Ventures and South Park Commons also participated."),
  claim("claim-rh-asymptote-beacon", "Asymptote's open-source Beacon writes a normalized record of what each agent does across local, CI and cloud surfaces.", "product", "asymptote-beacon", s["src-rh-asymptote-beacon"], "News coverage of the open-source release."),
  claim("claim-rh-rein-series-a", "Rein Security raised a $25M Series A in Oct 2026, bringing total funding to $35M.", "vendor", "rein-security", s["src-rh-rein-securityweek"], "Co-led by Glilot Capital and Sienna Venture Capital per other coverage."),
  claim("claim-rh-rein-sidecar", "Rein's platform uses patented sidecar technology at the point where agents execute actions; the company names Lemonade and Dun & Bradstreet as deployments.", "product", "rein-runtime", s["src-rh-rein-pr"], "Company press release, syndicated."),
  claim("claim-rh-geordie-series-a", "Geordie AI closed a $30M Series A led by Balderton in May 2026; its platform includes Beam, a runtime remediation suite.", "vendor", "geordie-ai", s["src-rh-geordie-balderton"], "Lead investor's announcement.", "high"),
  claim("claim-rh-arcjet-runtime", "Arcjet's agent runtime security, launched Sep 2026, covers observing agents and runs, enforcing policy on actions, and auditing what happened.", "product", "arcjet-agent-runtime", s["src-rh-arcjet-hns"], "News coverage of the launch."),
  claim("claim-rh-arcjet-guards", "Arcjet Guards runs security rules inside agent tool handlers, queue consumers and workflow steps.", "product", "arcjet-agent-runtime", s["src-rh-arcjet-guards"], "Publisher-reported."),
  claim("claim-rh-eve-funding", "Eve Security raised $4.5M led by Run Ventures in Sep 2026, extending its seed to $7.5M.", "vendor", "eve-security", s["src-rh-eve-siliconangle"], "Funding coverage."),
  claim("claim-rh-eve-platforms", "Eve added discovery, enforcement and automated remediation across Databricks, Microsoft Copilot Studio, Amazon AgentCore, Amazon Bedrock and Glean.", "product", "eve-runtime", s["src-rh-eve-siliconangle"], "From funding coverage."),
  claim("claim-rh-codeintegrity-seed", "CodeIntegrity announced a seed round led by Syn Ventures to build runtime guardrails for agentic AI.", "vendor", "codeintegrity", s["src-rh-codeintegrity-geekwire"], "Amount reported as $4.8M and $5M."),
  claim("claim-rh-doppel-launch", "Doppel launched Simulation in Aug 2025 as an expansion of its Doppel Vision platform, using autonomous AI phishing agents.", "product", "doppel-simulation", s["src-rh-doppel-launch"], "News coverage of the launch."),
  claim("claim-rh-doppel-channels", "Doppel Simulation covers email, voice calls, meeting apps and messaging, and can turn real phishing detected by Doppel into simulations.", "product", "doppel-simulation", s["src-rh-doppel-simulation"], "Publisher-reported."),
  claim("claim-rh-brightside-channels", "Brightside AI covers email phishing, deepfake and vishing simulations alongside awareness courses.", "product", "brightside-platform", s["src-rh-brightside-sat"], "Publisher-reported."),
  claim("claim-rh-breacher-oses", "Breacher.ai launched a self-serve AI vishing simulator in Oct 2026 starting at $199 a month.", "product", "breacher-oses", s["src-rh-breacher-oses"], "Company press release; list price."),
  claim("claim-rh-breacher-video", "Breacher.ai added live deepfake video conferencing as a simulation channel in Mar 2026.", "product", "breacher-oses", s["src-rh-breacher-video"], "Company press release."),
];
