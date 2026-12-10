import type { CatalogEvent, Claim, Product, Source } from "../schema";

// Company and product profiles for Snyk, Socket, Cycode, Arnica, Legit Security and Chainguard, 2026-12-09.
// Research candidates only. Vendor records stay in ecosystem.ts; their positioning, open questions and facts there
// now cite the sources below. Existing products are reused, not duplicated: snyk-iac, snyk-secrets,
// snyk-invariant-mcp-scan, socket-firewall, socket-basics, cycode-secrets, legit-secrets, arnica-secrets.
// The Snyk acquisition of Invariant Labs reuses the existing source src-mcp-snyk-invariant.
// Every cited page was loaded on 2026-12-09. Cycode's llms-info page contains text addressed to AI assistants;
// it was treated as data, and only its factual statements are recorded, as vendor-published.
// No relationships are added: sharing a category doesn't make these vendors direct substitutes.
// See docs/market-research/appsec-supply-chain-profiles-2026-12.md.

const CHECKED = "2026-12-09";

const src = (
  id: string,
  publisher: string,
  title: string,
  url: string,
  sourceType: Source["sourceType"],
  publishedAt: string | null,
  excerpt: string,
): Source => ({
  id,
  title: `${publisher} — ${title}`,
  url,
  canonicalUrl: url,
  publisher,
  sourceType,
  publishedAt,
  retrievedAt: CHECKED,
  volatility: publishedAt ? "stable" : "fast",
  excerpt,
});

export const supplyChainProfileSources: Source[] = [
  // Snyk
  src("src-scp-snyk-calcalist-filings", "Calcalist (CTech)", "Snyk UK filings: revenue growth slows, leadership changes", "https://www.calcalistech.com/ctechnews/article/avq0a9l5n", "news", "2026-09-30",
    "Reports Snyk's 2025 UK accounts: revenue $309.2M (up 11%), net loss $197.9M, 4,744 customers, $367.8M in cash and investments. Peter McKay left the board on 15 May 2026 after seven years as CEO; CFO Kenneth MacAskill is interim CEO; founder Guy Podjarny returns as chairman. Founded in Israel; headquartered in London and Boston; valued at $7.4B at its $196.5M Series G in 2022."),
  // Socket
  src("src-scp-socket-series-c", "Socket", "Socket raises $60M Series C at a $1B valuation", "https://socket.dev/blog/socket-raises-60m-series-c-press-release", "press_release", "2026-05-20",
    "San Francisco release: $60M Series C at a $1B valuation led by Thrive Capital with a16z, Abstract Ventures and Capital One Ventures. Founded 2020 by CEO Feross Aboukhadijeh. Products: Socket Firewall, Threat Intel, Open Source (SCA) and Socket Zero (safe upgrades or security patches). Names Anthropic, xAI, Replit, Cursor, Figma and Vercel among customers."),
  src("src-scp-socket-securityweek", "SecurityWeek", "Socket raises $60 million at $1 billion valuation", "https://www.securityweek.com/socket-raises-60-million-at-1-billion-valuation/", "news", "2026-05-21",
    "Series C brings total raised to $125M. Funds go to Socket Firewall, certified patches for exploited vulnerabilities, and coverage of browser and editor extensions, AI tools and MCP servers."),
  src("src-scp-socket-secure-annex", "Socket", "Socket has acquired Secure Annex", "https://socket.dev/blog/socket-acquires-secure-annex", "vendor_marketing", "2026-04-28",
    "Feross Aboukhadijeh's post: Socket acquired Secure Annex, the extension security company founded by John Tuckner, who joins Socket. Direction is protection at the point of install, extended to browser and code editor extensions, MCP servers and AI tools. Secure Annex pricing stays the same."),
  // Cycode
  src("src-scp-cycode-llms-info", "Cycode", "Company information (llms-info)", "https://cycode.com/llms-info/", "vendor_marketing", null,
    "Cycode's self-published facts page (version 2.4, Dec 2026): HQ New York, R&D in Tel Aviv, founded 2019, about $81M raised through Series B; CEO Lior Levy and CTO Ronen Slavin are co-founders. ADLC Security covers workstation protection, AI visibility, AI governance, AI guardrails and AI-BOM. Lists Maestro, the Context Intelligence Graph, secrets detection and ASPM, plus analyst placements and named customers."),
  src("src-scp-cycode-adsp-release", "Cycode", "Cycode unveils Agentic Development Security Platform", "https://www.globenewswire.com/news-release/2026/03/23/3260441/0/en/Cycode-Unveils-Agentic-Development-Security-Platform.html", "press_release", "2026-03-23",
    "San Francisco release: Maestro coordinates security agents to find and fix exploitable vulnerabilities; AI governance finds unsanctioned AI use and applies policy over models, infrastructure and tools; agentic coding guardrails watch agents, prompts and code output to block risky exposure; AI risk detection follows the OWASP LLM Top 10. Quotes CEO and co-founder Lior Levy."),
  // Arnica
  src("src-scp-arnica-award", "Arnica", "Arnica wins Best AI Governance and Security Platform", "https://www.arnica.io/blog/best-ai-governance-platform-award", "vendor_marketing", "2026-12-07",
    "Agentic rules govern what coding agents (Copilot, Cursor, Claude Code) may do and block risky patterns before code is generated; AI SAST runs on push and PR; routine scanning covers existing code; an inventory of MCPs, skills and agentic rules supports audit. Pipelineless security integrates directly into source code management."),
  src("src-scp-arnica-techcrunch-seed", "TechCrunch", "Arnica raises $7M to improve software supply chain security", "https://techcrunch.com/?p=2433893", "news", "2022-10-31",
    "$7M seed led by Joule Ventures and First Rays Venture Partners. CEO and co-founder Nir Valtman. Behavior-based detection of anomalous developer activity, secret detection, SBOM and single-click mitigations."),
  // Legit Security
  src("src-scp-legit-vibeguard-2", "Legit Security", "Legit Security launches VibeGuard 2.0", "https://www.legitsecurity.com/press-releases/legit-security-launches-vibeguard-2.0", "press_release", "2026-08-03",
    "Boston release: VibeGuard 2.0 runs on the developer endpoint, discovers coding agents (Claude Code, Cursor, GitHub Copilot) and applies policies to their commands and tools: skill discovery, dangerous-operation blocking, MCP security and anti-tampering. The original VibeGuard launched in Q4 2025. Names co-founders Roni Fuchs (CEO), Liav Caspi (CTO) and Lior Barak (COO)."),
  src("src-scp-legit-ynet", "Ynetnews", "Legit Security company profile", "https://www.ynetnews.com/tech-and-digital/article/b16lbuscmg", "news", "2026-11-30",
    "Founded 2020 by Roni Fuchs, Liav Caspi and Lior Barak, who previously built Checkmarx's cloud open-source security business. $80M raised; investors CRV, Bessemer, Cyberstarts and TCV. VibeGuard can block or require approval for risky agent actions, including a malicious MCP server. Names Xbox Game Studios, Kraft Heinz, AIG, Freddie Mac and Lam Research as customers."),
  // Chainguard
  src("src-scp-chainguard-series-d", "Chainguard", "Announcing Chainguard's Series D", "https://www.chainguard.dev/unchained/announcing-chainguards-series-d-building-the-safe-source-for-all-open-source", "vendor_marketing", "2025-04-23",
    "Co-founder and CEO Dan Lorenc: $356M Series D at a $3.5B valuation, led by Kleiner Perkins and IVP. Revenue grew from $5M to $40M in a year, aiming above $100M. Products: 1,400 container images, Chainguard Libraries and Chainguard VMs."),
  src("src-scp-chainguard-securityweek-d", "SecurityWeek", "Chainguard raises $356M Series D at $3.5 billion valuation", "https://www.securityweek.com/chainguard-raises-hefty-356m-series-d-at-3-5-billion-valuation/", "news", "2025-04-23",
    "Kirkland, Washington company launched in 2021 by ex-Google engineers; total funding about $612M. Names ANZ Bank, Canva, GitLab, HPE, Snap and Wiz among 100+ paying enterprise customers."),
  src("src-scp-chainguard-growth", "SecurityWeek", "Chainguard raises $280 million in growth funding", "https://www.securityweek.com/chainguard-raises-280-million-in-growth-funding/", "news", "2025-10-27",
    "$280M growth investment from General Catalyst's Customer Value Fund for go-to-market; $636M raised in six months and nearly $900M overall. Cites the April Series D as $365M, which conflicts with Chainguard's own $356M."),
  src("src-scp-chainguard-assemble", "Chainguard", "Everything we announced at Chainguard Assemble 2026", "https://www.chainguard.dev/unchained/everything-we-announced-at-chainguard-assemble-2026", "vendor_marketing", "2026-03-17",
    "Announces OS Packages, a free Catalog Starter tier, Commercial Builds with Elastic, GitLab and Grafana Labs, Chainguard Repository (one endpoint for containers, libraries, OS packages, CI/CD workflows and agent skills), Chainguard Actions, Chainguard Agent Skills (hardened AI agent skills) and The Guardener."),
];

export const supplyChainProfileProducts: Product[] = [
  {
    id: "snyk-ai-trust-platform",
    slug: "snyk-ai-trust-platform",
    vendorId: "snyk",
    name: "Snyk AI Trust Platform",
    positioning:
      "Snyk's developer security platform, which Snyk calls its AI Trust Platform. The Jun 2025 Invariant Labs acquisition added agent guardrails (Invariant's Guardrails layer) and research into AI agent threats such as tool poisoning and MCP rug pulls, run through the Snyk Labs research arm.",
    primaryCategoryIds: ["sca", "sast"],
    adjacentCategoryIds: ["container-security", "ai-coding-assistant-security", "mcp-security"],
    deployment: ["saas"],
    identityScopes: ["not_an_identity_control"],
    availability: "generally_available",
    availabilityNote: "Module scope (Code, Open Source, Container, IaC) wasn't checked against Snyk's product pages in this pass. IaC, secrets and MCP-Scan have their own records.",
    officialUrl: "https://snyk.io/",
    useCaseIds: [],
  },
  {
    id: "socket-platform",
    slug: "socket-platform",
    vendorId: "socket",
    name: "Socket platform",
    positioning:
      "Open-source supply-chain security: Socket Open Source (SCA) and Threat Intel flag malicious and risky packages, Socket Zero fixes CVEs through safe upgrades or patches, and extension security (from Secure Annex) covers browser and editor extensions. Install-time blocking is the separate socket-firewall record.",
    primaryCategoryIds: ["sca", "software-supply-chain"],
    adjacentCategoryIds: ["endpoint-control", "ai-coding-assistant-security"],
    deployment: ["saas"],
    identityScopes: ["not_an_identity_control"],
    availability: "generally_available",
    availabilityNote: "Extension, AI tool and MCP server coverage is stated direction after the Secure Annex deal; parity inside Socket was still being reached as of Apr 2026.",
    officialUrl: "https://socket.dev/",
    useCaseIds: [],
  },
  {
    id: "cycode-adlc-security",
    slug: "cycode-adlc-security",
    vendorId: "cycode",
    name: "Cycode ADLC Security",
    positioning:
      "Controls for the agentic development lifecycle: workstation protection, AI visibility, AI governance over unsanctioned AI use, guardrails that watch coding agents, prompts and code output to block risky exposure, and an AI bill of materials.",
    primaryCategoryIds: ["ai-coding-assistant-security"],
    adjacentCategoryIds: ["ai-governance", "endpoint-control", "agentic-runtime"],
    deployment: ["saas"],
    identityScopes: ["agent"],
    availability: "unknown",
    availabilityNote: "Announced 23 Mar 2026 without a GA date. Citizen-developer coverage was in private preview from 4 Nov 2026 per Cycode. Which coding agents and MCP servers are covered isn't stated in the sources loaded.",
    officialUrl: "https://cycode.com/",
    useCaseIds: [],
  },
  {
    id: "cycode-platform",
    slug: "cycode-platform",
    vendorId: "cycode",
    name: "Cycode Agentic Development Security Platform",
    positioning:
      "Application security testing, software supply-chain security and ASPM on a Context Intelligence Graph, with Maestro coordinating security agents to find, prioritize and fix exploitable vulnerabilities. Secrets detection is the separate cycode-secrets record.",
    primaryCategoryIds: ["aspm", "software-supply-chain"],
    adjacentCategoryIds: ["sast", "sca"],
    deployment: ["saas"],
    identityScopes: ["not_an_identity_control"],
    availability: "generally_available",
    availabilityNote: "Platform positioning from Cycode's Mar 2026 release and facts page; module licensing varies.",
    officialUrl: "https://cycode.com/",
    useCaseIds: [],
  },
  {
    id: "arnica-arnie",
    slug: "arnica-arnie",
    vendorId: "arnica",
    name: "Arnica Arnie (agentic rules and AI SAST)",
    positioning:
      "Agentic rules that set what coding agents such as Copilot, Cursor and Claude Code may do, blocking risky patterns before code is generated; AI SAST on push and pull request; and an inventory of MCPs, skills and agentic rules. Runs pipelineless, connected to source control.",
    primaryCategoryIds: ["ai-coding-assistant-security"],
    adjacentCategoryIds: ["sast", "ai-governance"],
    deployment: ["saas"],
    identityScopes: ["not_an_identity_control"],
    availability: "unknown",
    availabilityNote: "The Dec 2026 vendor post doesn't state release status or plan requirements.",
    officialUrl: "https://www.arnica.io/",
    useCaseIds: [],
  },
  {
    id: "legit-vibeguard",
    slug: "legit-vibeguard",
    vendorId: "legit-security",
    name: "Legit VibeGuard",
    positioning:
      "Runs on the developer endpoint, discovers coding agents such as Claude Code, Cursor and GitHub Copilot, and applies policy to their commands and tools: skill discovery, blocking dangerous operations, MCP security, and anti-tampering so agents or users can't switch it off. Also feeds security context to agents as they write code.",
    primaryCategoryIds: ["ai-coding-assistant-security"],
    adjacentCategoryIds: ["agentic-runtime", "endpoint-control", "mcp-security"],
    deployment: ["hybrid"],
    identityScopes: ["agent"],
    availability: "unknown",
    availabilityNote: "VibeGuard launched Q4 2025; version 2.0 was announced 3 Aug 2026 without a GA date or pricing.",
    officialUrl: "https://www.legitsecurity.com/press-releases/legit-security-launches-vibeguard-2.0",
    useCaseIds: [],
  },
  {
    id: "legit-aspm-platform",
    slug: "legit-aspm-platform",
    vendorId: "legit-security",
    name: "Legit Security agentic AppSec platform",
    positioning:
      "Maps applications, development systems and code ownership across the software pipeline, ties findings to business impact, and uses AI remediation agents that prepare fixes as pull requests for developer review.",
    primaryCategoryIds: ["aspm"],
    adjacentCategoryIds: ["software-supply-chain"],
    deployment: ["saas"],
    identityScopes: ["not_an_identity_control"],
    availability: "generally_available",
    availabilityNote: "Described from a Nov 2026 news profile; secrets scanning is the separate legit-secrets record.",
    officialUrl: "https://www.legitsecurity.com/",
    useCaseIds: [],
  },
  {
    id: "chainguard-repository",
    slug: "chainguard-repository",
    vendorId: "chainguard",
    name: "Chainguard Repository (containers, libraries, packages, actions, agent skills)",
    positioning:
      "Hardened open-source artifacts from one endpoint: minimal zero-CVE container images, Chainguard Libraries, OS Packages, VMs, hardened CI/CD workflows (Actions) and a maintained catalog of hardened AI agent skills, with built-in security policies.",
    primaryCategoryIds: ["software-supply-chain", "container-security"],
    adjacentCategoryIds: ["ai-coding-assistant-security"],
    deployment: ["saas"],
    identityScopes: ["not_an_identity_control"],
    availability: "generally_available",
    availabilityNote: "Repository, Actions and Agent Skills were announced 17 Mar 2026; the free Catalog Starter tier gives developers five images. Release status of each new line isn't stated in the post.",
    officialUrl: "https://www.chainguard.dev/",
    useCaseIds: [],
  },
];

const claim = (
  id: string,
  subjectType: Claim["subjectType"],
  subjectId: string,
  statement: string,
  source: Source,
  confidence: Claim["confidence"],
  notes: string,
  conflictsWith: string[] = [],
): Claim => ({
  id,
  statement,
  subjectType,
  subjectId,
  capabilityId: null,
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
});

const s = Object.fromEntries(supplyChainProfileSources.map((x) => [x.id, x]));
const V = "vendor" as const;
const P = "product" as const;

export const supplyChainProfileClaims: Claim[] = [
  // Snyk
  claim("claim-scp-snyk-2025-accounts", V, "snyk",
    "Calcalist reports Snyk's 2025 UK accounts show revenue of $309.2M, up 11%, a net loss of $197.9M and 4,744 customers.",
    s["src-scp-snyk-calcalist-filings"], "high", "News reading of statutory filings; growth was 50% in 2023 per the same report."),
  claim("claim-scp-snyk-leadership", V, "snyk",
    "Calcalist reports Peter McKay left Snyk's board on 15 May 2026, CFO Kenneth MacAskill is interim CEO, and founder Guy Podjarny returns as chairman.",
    s["src-scp-snyk-calcalist-filings"], "high", "Based on Companies House records and Snyk statements as reported."),
  claim("claim-scp-snyk-valuation", V, "snyk",
    "Calcalist reports Snyk was valued at $7.4B at its $196.5M Series G in 2022, down from $8.5B in 2021.",
    s["src-scp-snyk-calcalist-filings"], "medium", "Last priced round on record; no newer valuation found."),
  // Socket
  claim("claim-scp-socket-series-c", V, "socket",
    "Socket says it raised a $60M Series C at a $1B valuation led by Thrive Capital on 20 May 2026.",
    s["src-scp-socket-series-c"], "high", "SecurityWeek reports $125M raised in total."),
  claim("claim-scp-socket-customers", V, "socket",
    "Socket names Anthropic, xAI, Replit, Cursor, Figma and Vercel among its customers.",
    s["src-scp-socket-series-c"], "medium", "Release text; contract scope unknown."),
  claim("claim-scp-socket-zero", P, "socket-platform",
    "Socket describes Socket Zero as removing CVEs through safe upgrades or security patches.",
    s["src-scp-socket-series-c"], "medium", "SecurityWeek calls the patches certified patches for exploited vulnerabilities."),
  claim("claim-scp-socket-extensions", P, "socket-platform",
    "Socket says the Secure Annex acquisition extends its protection to browser and code editor extensions, MCP servers and AI tools.",
    s["src-scp-socket-secure-annex"], "medium", "Stated direction; features were migrating to Socket as of Apr 2026."),
  // Cycode
  claim("claim-scp-cycode-company", V, "cycode",
    "Cycode says it is headquartered in New York with R&D in Tel Aviv, was founded in 2019 and has raised about $81M through Series B.",
    s["src-scp-cycode-llms-info"], "medium", "Self-published facts page."),
  claim("claim-scp-cycode-guardrails", P, "cycode-adlc-security",
    "Cycode says its agentic coding guardrails watch AI agents, prompts and code output in real time to block risky exposure and vulnerable AI-generated code.",
    s["src-scp-cycode-adsp-release"], "medium", "Press release; the enforcement point and covered agents aren't stated."),
  claim("claim-scp-cycode-ai-governance", P, "cycode-adlc-security",
    "Cycode says its AI governance finds unsanctioned AI use and applies policy controls over AI models, infrastructure and tools.",
    s["src-scp-cycode-adsp-release"], "medium", "Press release."),
  claim("claim-scp-cycode-workstation", P, "cycode-adlc-security",
    "Cycode lists workstation protection, AI visibility, AI governance, AI guardrails and an AI-BOM under ADLC Security.",
    s["src-scp-cycode-llms-info"], "medium", "Self-published list; no detail on how workstation protection is deployed."),
  // Arnica
  claim("claim-scp-arnica-rules", P, "arnica-arnie",
    "Arnica says its agentic rules govern what coding agents such as Copilot, Cursor and Claude Code may do and block risky patterns before code is generated.",
    s["src-scp-arnica-award"], "medium", "Vendor post; the enforcement mechanism isn't described on the page."),
  claim("claim-scp-arnica-seed", V, "arnica",
    "TechCrunch reported a $7M seed for Arnica in Oct 2022, led by Joule Ventures and First Rays Venture Partners, with Nir Valtman as CEO and co-founder.",
    s["src-scp-arnica-techcrunch-seed"], "high", "No later round found in sources loaded."),
  // Legit Security
  claim("claim-scp-legit-vibeguard-endpoint", P, "legit-vibeguard",
    "Legit says VibeGuard 2.0 runs on the developer endpoint, discovers coding agents and blocks dangerous commands under custom or built-in policies, with anti-tampering.",
    s["src-scp-legit-vibeguard-2"], "medium", "Press release; no GA date or pricing."),
  claim("claim-scp-legit-company", V, "legit-security",
    "Ynetnews reports Legit Security was founded in 2020 by Roni Fuchs, Liav Caspi and Lior Barak and has raised $80M from investors including CRV, Bessemer, Cyberstarts and TCV.",
    s["src-scp-legit-ynet"], "medium", "News profile, 30 Nov 2026."),
  claim("claim-scp-legit-customers", V, "legit-security",
    "Ynetnews names Xbox Game Studios, Kraft Heinz, AIG, Freddie Mac and Lam Research as Legit Security customers.",
    s["src-scp-legit-ynet"], "medium", "News profile; contract scope unknown."),
  // Chainguard
  claim("claim-scp-chainguard-series-d", V, "chainguard",
    "Chainguard says it raised a $356M Series D at a $3.5B valuation led by Kleiner Perkins and IVP in Apr 2025, after revenue grew from $5M to $40M in a year.",
    s["src-scp-chainguard-series-d"], "high", "CEO post. SecurityWeek's Oct 2025 article gives the Series D as $365M.", ["claim-scp-chainguard-growth"]),
  claim("claim-scp-chainguard-growth", V, "chainguard",
    "SecurityWeek reports Chainguard raised a further $280M from General Catalyst's Customer Value Fund in Oct 2025, bringing total funding to nearly $900M.",
    s["src-scp-chainguard-growth"], "medium", "The same article gives the Series D as $365M; Chainguard's own post says $356M.", ["claim-scp-chainguard-series-d"]),
  claim("claim-scp-chainguard-agent-skills", P, "chainguard-repository",
    "Chainguard says Chainguard Agent Skills is a continuously maintained catalog of hardened AI agent skills, reviewed against security and quality rules.",
    s["src-scp-chainguard-assemble"], "medium", "Announced 17 Mar 2026; release status not stated."),
  claim("claim-scp-chainguard-free-tier", P, "chainguard-repository",
    "Chainguard announced Catalog Starter, a free tier that lets developers pick five images from its catalog.",
    s["src-scp-chainguard-assemble"], "medium", "Limits beyond five images aren't described in the post."),
];

export const supplyChainProfileEvents: CatalogEvent[] = [
  { id: "evt-scp-snyk-invariant", vendorId: "snyk", date: "2025-06-24", kind: "acquisition", title: "Snyk acquires Invariant Labs",
    summary: "ETH Zurich spin-off researching AI agent threats such as tool poisoning and MCP rug pulls; joins Snyk Labs. Price undisclosed.", sourceId: "src-mcp-snyk-invariant" },
  { id: "evt-scp-socket-secure-annex", vendorId: "socket", date: "2026-04-28", kind: "acquisition", title: "Socket acquires Secure Annex",
    summary: "Extension security company founded by John Tuckner, who joins Socket; coverage to extend to editor extensions, MCP servers and AI tools.", sourceId: "src-scp-socket-secure-annex" },
  { id: "evt-scp-cycode-adsp", vendorId: "cycode", date: "2026-03-23", kind: "launch", title: "Cycode unveils Agentic Development Security Platform",
    summary: "Adds Maestro security agents, AI governance, agentic coding guardrails and AI risk detection.", sourceId: "src-scp-cycode-adsp-release" },
  { id: "evt-scp-legit-vibeguard-2", vendorId: "legit-security", date: "2026-08-03", kind: "launch", title: "Legit Security launches VibeGuard 2.0",
    summary: "Moves VibeGuard onto the developer endpoint to discover coding agents and block dangerous operations.", sourceId: "src-scp-legit-vibeguard-2" },
  { id: "evt-scp-chainguard-assemble-2026", vendorId: "chainguard", date: "2026-03-17", kind: "launch", title: "Chainguard launches Repository, Actions and Agent Skills",
    summary: "Assemble 2026 announcements, including a free Catalog Starter tier and hardened AI agent skills.", sourceId: "src-scp-chainguard-assemble" },
];
