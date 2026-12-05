import type { Claim, Source, Vendor } from "../schema";

// AI agent security startups not yet in the catalog, 2026-12-03. Research candidates only.
// Adds vendor records for Onyx Security, Tenet Security, Ultra Security, Helmet Security, Trent AI, Ciphero and NewCore.
// AIR, Bay, Capsule, Asymptote, Geordie, Runlayer, Cyata, Ent, Straiker, Zenity, Noma, WitnessAI and Astrix were already recorded.
// Sources are funding-announcement coverage. Sharing a category does not make these direct competitors.
// See docs/market-research/ai-agent-security-startups-2026-12.md.

const CHECKED = "2026-12-03";

type V = Omit<Vendor, "verificationStatus" | "formerNames" | "identityScopes"> & { identityScopes?: Vendor["identityScopes"] };
const vendor = (v: V): Vendor => ({ formerNames: [], identityScopes: ["agent"], verificationStatus: "research_candidate", ...v });

export const agentStartupVendors: Vendor[] = [
  vendor({
    id: "onyx-security",
    slug: "onyx-security",
    name: "Onyx Security",
    website: "https://www.businesswire.com/news/home/20260729713522/en/",
    positioning:
      "New York and Tel Aviv company (2024) selling a \"secure AI control plane\": discovery of AI agents in the enterprise and unified control for security, governance and infrastructure teams.",
    primaryCategoryIds: ["ai-governance"],
    adjacentCategoryIds: ["agentic-runtime"],
    openQuestions: [
      "Company website not confirmed; the website field points to the Series B press release.",
      "Agent and session counts (1.1M agents, 66M sessions) and the $640M valuation come from coverage, not checked against a first-party page.",
      "Control points (endpoint, gateway, SaaS API) not checked.",
    ],
  }),
  vendor({
    id: "tenet-security",
    slug: "tenet-security",
    name: "Tenet Security",
    website: "https://www.securityweek.com/tenet-security-emerges-from-stealth-with-6-million-seed-funding/amp/",
    positioning:
      "Company founded in Tel Aviv and now US-based that uses a lightweight runtime sensor watching operating system behavior, network and API calls and agent reasoning to predict and block dangerous agent actions before they run.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["endpoint-security"],
    openQuestions: ["Company website and US city not confirmed.", "Announcement date not shown on the article page.", "Which agents and operating systems the sensor supports not checked."],
  }),
  vendor({
    id: "ultra-security",
    slug: "ultra-security",
    name: "Ultra Security",
    website: "https://fintech.global/2026/10/22/ultra-security-raises-10m-as-ai-agents-outrun-defences/",
    positioning:
      "Platform that sits between AI agents and the MCP servers and connectors they use to enforce real-time policy, govern access, log agent activity and detect anomalies. Founding team from Vanta and Secureframe.",
    primaryCategoryIds: ["mcp-security"],
    adjacentCategoryIds: ["agentic-runtime", "ai-governance"],
    openQuestions: ["Company website and headquarters not confirmed.", "No lead investor named in coverage.", "AARM conformance claim is vendor-stated; the standard was not checked."],
  }),
  vendor({
    id: "helmet-security",
    slug: "helmet-security",
    name: "Helmet Security",
    website: "https://www.securityweek.com/helmet-security-emerges-from-stealth-mode-with-9-million-in-funding/amp/",
    positioning:
      "Washington, D.C. company that finds, monitors and controls connections between AI agents and software or data, centered on MCP servers, and can block noncompliant connections.",
    primaryCategoryIds: ["mcp-security"],
    adjacentCategoryIds: ["ai-governance"],
    openQuestions: ["Company website not confirmed.", "Announcement date not shown on the article page.", "Lead investor not stated."],
  }),
  vendor({
    id: "trent-ai",
    slug: "trent-ai",
    name: "Trent AI",
    website: "https://www.securityweek.com/trent-ai-emerges-from-stealth-with-13-million-in-funding/amp/",
    positioning:
      "London company (2025) founded by former AWS engineering leaders. Collaborating agents scan an agent's code, dependencies, infrastructure and runtime behavior, then patch vulnerabilities, change configurations and validate fixes across the agent lifecycle.",
    primaryCategoryIds: ["ai-application-security"],
    adjacentCategoryIds: ["agentic-runtime"],
    openQuestions: ["Company website not confirmed.", "Announcement date not shown on the article page.", "Runtime coverage depth versus build-time scanning not checked."],
  }),
  vendor({
    id: "ciphero",
    slug: "ciphero",
    name: "Ciphero",
    website: "https://www.securityweek.com/ai-security-firm-ciphero-emerges-from-stealth-with-2-5-million-in-funding/amp/",
    positioning:
      "New York company from the Fakespot founders that monitors and validates AI interactions by people and autonomous agents across the enterprise to prevent data loss and attacks, including unsanctioned AI use.",
    primaryCategoryIds: ["ai-governance"],
    adjacentCategoryIds: ["ai-data-security"],
    identityScopes: ["human", "agent"],
    openQuestions: ["Company website not confirmed.", "Announcement date not shown on the article page.", "Pre-seed stage; availability not stated."],
  }),
  vendor({
    id: "newcore",
    slug: "newcore",
    name: "NewCore",
    website: "https://techcrunch.com/2026/06/15/ai-agents-are-becoming-employees-newcore-emerges-with-66m-to-give-them-identities/",
    positioning:
      "Tel Aviv and San Francisco identity platform built to authenticate, govern and control humans, machines and AI agents under one architecture, rather than extending a human-workforce directory.",
    primaryCategoryIds: ["agent-identity"],
    adjacentCategoryIds: ["workforce-identity", "nhi"],
    identityScopes: ["human", "nhi", "agent"],
    openQuestions: [
      "Company website not confirmed; the website field points to launch coverage.",
      "Round reported as a $66M seed (TechCrunch, SecurityWeek) and as a $16M seed plus $50M Series A (Globes, citing sources).",
      "Positions against Okta and Microsoft Entra per coverage; that is the company's framing, not a parity claim.",
    ],
  }),
];

const src = (x: Omit<Source, "canonicalUrl" | "retrievedAt">): Source => ({ ...x, canonicalUrl: x.url, retrievedAt: CHECKED });

export const agentStartupSources: Source[] = [
  src({ id: "src-as-onyx-bw", title: "Business Wire — Onyx Security raises $113M Series B to control advanced AI", url: "https://www.businesswire.com/news/home/20260729713522/en/", publisher: "Onyx Security via Business Wire", sourceType: "press_release", publishedAt: "2026-07-29", volatility: "stable", excerpt: "$113M Series B led by Bessemer Venture Partners with Cyberstarts, TCV, Conviction, FirstMark, Vintage and others; describes a secure AI control plane giving security, governance and infrastructure teams unified control over AI agents." }),
  src({ id: "src-as-onyx-securityweek", title: "SecurityWeek — Onyx Security raises $113 million to control AI agents in the enterprise", url: "https://www.securityweek.com/onyx-security-raises-113-million-to-control-ai-agents-in-the-enterprise/", publisher: "SecurityWeek", sourceType: "news", publishedAt: "2026-07-30", volatility: "moderate", excerpt: "Series B brings Onyx's total raised to $153M; funds go to training proprietary models and go-to-market. Onyx launched in Mar 2026 with $40M." }),
  src({ id: "src-as-tenet-securityweek", title: "SecurityWeek — Tenet Security emerges from stealth with $6 million seed funding", url: "https://www.securityweek.com/tenet-security-emerges-from-stealth-with-6-million-seed-funding/amp/", publisher: "SecurityWeek", sourceType: "news", publishedAt: null, volatility: "moderate", excerpt: "$6M seed led by The Westly Group; founders Barak Sternberg (CEO) and Nevo Poran (CTO); runtime sensor monitors OS behavior, network and API calls and agent reasoning, predicting the next action to stop harmful ones before execution." }),
  src({ id: "src-as-ultra-fintech", title: "FinTech Global — Ultra Security raises $10m as AI agents outrun defences", url: "https://fintech.global/2026/10/22/ultra-security-raises-10m-as-ai-agents-outrun-defences/", publisher: "FinTech Global", sourceType: "news", publishedAt: "2026-10-22", volatility: "moderate", excerpt: "$10M seed from Ludlow Ventures, Hidden Capital, Entree Capital, Detroit Venture Partners and others; founded 2025 by Chase Lee (formerly Trustpage, acquired by Vanta); sits between agents and MCP servers and connectors to enforce policy, govern access, log activity and detect anomalies." }),
  src({ id: "src-as-helmet-securityweek", title: "SecurityWeek — Helmet Security emerges from stealth mode with $9 million in funding", url: "https://www.securityweek.com/helmet-security-emerges-from-stealth-mode-with-9-million-in-funding/amp/", publisher: "SecurityWeek", sourceType: "news", publishedAt: null, volatility: "moderate", excerpt: "$9M from SYN Ventures and WhiteRabbit Ventures; Washington, D.C.; co-founded by Fred Kneip (CyberGRX founder) and Kaushik Shanadi; finds, monitors and controls agent connections to software and data, focused on MCP servers." }),
  src({ id: "src-as-trent-securityweek", title: "SecurityWeek — Trent AI emerges from stealth with $13 million in funding", url: "https://www.securityweek.com/trent-ai-emerges-from-stealth-with-13-million-in-funding/amp/", publisher: "SecurityWeek", sourceType: "news", publishedAt: null, volatility: "moderate", excerpt: "$13M seed led by LocalGlobe and Cambridge Innovation Capital; London; founded 2025 by former AWS engineering leaders, CEO Eno Thereska; agents scan code, dependencies, infrastructure and runtime behavior, then patch and validate fixes." }),
  src({ id: "src-as-ciphero-securityweek", title: "SecurityWeek — AI security firm Ciphero emerges from stealth with $2.5 million in funding", url: "https://www.securityweek.com/ai-security-firm-ciphero-emerges-from-stealth-with-2-5-million-in-funding/amp/", publisher: "SecurityWeek", sourceType: "news", publishedAt: null, volatility: "moderate", excerpt: "$2.5M pre-seed co-led by Sovereign's Capital and Chingona Ventures; New York; founders previously built Fakespot; captures, verifies and governs AI interactions by people and agents, including shadow AI." }),
  src({ id: "src-as-newcore-techcrunch", title: "TechCrunch — As AI agents become employees, NewCore emerges with $66M to give them identities", url: "https://techcrunch.com/2026/06/15/ai-agents-are-becoming-employees-newcore-emerges-with-66m-to-give-them-identities/", publisher: "TechCrunch", sourceType: "news", publishedAt: "2026-06-15", volatility: "moderate", excerpt: "$66M seed led by Cyberstarts with Index Ventures and Evolution Equity Partners at a $300M post-money valuation; aims to authenticate, govern and control AI agents at scale; CEO Zohar Alon contrasts it with Okta and Entra extending human-era platforms." }),
  src({ id: "src-as-newcore-globes", title: "Globes — Israeli workforce identity co NewCore raises $66m", url: "https://en.globes.co.il/en/article-1001545972", publisher: "Globes", sourceType: "news", publishedAt: "2026-06-15", volatility: "moderate", excerpt: "Reports the $66M as a $16M seed plus a $50M Series A at a $300M valuation, citing sources familiar with the matter." }),
];

const s = Object.fromEntries(agentStartupSources.map((x) => [x.id, x])) as Record<string, Source>;

function claim(id: string, statement: string, subjectId: string, source: Source, notes: string, confidence: Claim["confidence"] = "medium"): Claim {
  return {
    id, statement, subjectType: "vendor", subjectId, capabilityId: null, polarity: "asserts",
    sourceId: source.id, sourceUrl: source.url, sourceType: source.sourceType, publishedAt: source.publishedAt,
    observedAt: CHECKED, effectiveFrom: null, effectiveTo: null, confidence,
    verificationStatus: source.sourceType === "news" || source.sourceType === "review" ? "needs_review" : "vendor_published",
    lastCheckedAt: CHECKED, conflictsWith: [], notes,
  };
}

export const agentStartupClaims: Claim[] = [
  claim("claim-as-onyx-series-b", "Onyx Security announced a $113M Series B led by Bessemer Venture Partners on 29 Jul 2026.", "onyx-security", s["src-as-onyx-bw"], "Company press release.", "high"),
  claim("claim-as-onyx-total", "Onyx Security's total funding reached $153M with the Series B, four months after launching in Mar 2026 with $40M.", "onyx-security", s["src-as-onyx-securityweek"], "News coverage."),
  claim("claim-as-onyx-control-plane", "Onyx describes its platform as a secure AI control plane giving security, governance and infrastructure teams unified control over AI agents.", "onyx-security", s["src-as-onyx-bw"], "Vendor positioning."),
  claim("claim-as-tenet-seed", "Tenet Security emerged from stealth with a $6M seed led by The Westly Group.", "tenet-security", s["src-as-tenet-securityweek"], "Article date not shown; recorded as null."),
  claim("claim-as-tenet-sensor", "Tenet uses a runtime sensor that watches OS behavior, network and API calls and agent reasoning to stop harmful agent actions before they execute.", "tenet-security", s["src-as-tenet-securityweek"], "Vendor description reported in news; patent-pending per coverage."),
  claim("claim-as-ultra-seed", "Ultra Security emerged from stealth in Oct 2026 with $10M in seed funding.", "ultra-security", s["src-as-ultra-fintech"], "News coverage; investors include Ludlow Ventures and Hidden Capital."),
  claim("claim-as-ultra-mcp", "Ultra Security sits between AI agents and the MCP servers and connectors they use, enforcing policy, governing access, logging activity and detecting anomalies.", "ultra-security", s["src-as-ultra-fintech"], "Vendor description reported in news."),
  claim("claim-as-helmet-funding", "Helmet Security emerged from stealth with $9M from SYN Ventures and WhiteRabbit Ventures.", "helmet-security", s["src-as-helmet-securityweek"], "Article date not shown; recorded as null."),
  claim("claim-as-helmet-mcp", "Helmet Security finds, monitors and controls connections between AI agents and software or data, focused on MCP servers, and can block noncompliant connections.", "helmet-security", s["src-as-helmet-securityweek"], "Vendor description reported in news."),
  claim("claim-as-trent-seed", "Trent AI emerged from stealth with a $13M seed led by LocalGlobe and Cambridge Innovation Capital.", "trent-ai", s["src-as-trent-securityweek"], "Article date not shown; recorded as null."),
  claim("claim-as-trent-lifecycle", "Trent AI uses collaborating agents to scan an AI agent's code, dependencies, infrastructure and runtime behavior, then patch vulnerabilities, change configurations and validate fixes.", "trent-ai", s["src-as-trent-securityweek"], "Vendor description reported in news."),
  claim("claim-as-ciphero-preseed", "Ciphero raised $2.5M in pre-seed funding co-led by Sovereign's Capital and Chingona Ventures.", "ciphero", s["src-as-ciphero-securityweek"], "Article date not shown; recorded as null."),
  claim("claim-as-ciphero-scope", "Ciphero monitors and validates AI interactions by both people and autonomous agents to prevent data loss and attacks, including shadow AI use.", "ciphero", s["src-as-ciphero-securityweek"], "Vendor description reported in news."),
  claim("claim-as-newcore-seed", "NewCore emerged from stealth on 15 Jun 2026 with $66M led by Cyberstarts, with Index Ventures and Evolution Equity Partners, at a $300M post-money valuation.", "newcore", s["src-as-newcore-techcrunch"], "Round structure disputed; see claim-as-newcore-structure.", "medium"),
  claim("claim-as-newcore-structure", "Globes reports NewCore's $66M as a $16M seed plus a $50M Series A, citing sources familiar with the matter.", "newcore", s["src-as-newcore-globes"], "Conflicts with the single-seed framing in TechCrunch and SecurityWeek.", "low"),
];
