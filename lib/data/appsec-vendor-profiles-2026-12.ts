import type { CatalogEvent, Claim, Product, Source } from "../schema";

// Company and product profiles for Semgrep, Endor Labs and Aikido, 2026-12-09. Research candidates only.
// Builds on coding-agent-guardrails-appsec-2026-12.ts (their coding-agent products). Vendor records stay in
// ecosystem.ts; their positioning, open questions and facts there now cite the sources below.
// Existing secrets products (semgrep-secrets, endor-secrets, aikido-secrets in secrets-sweep.ts) are reused, not duplicated.
// Funding and company facts are vendor-published or news-reported. Every cited page was loaded on 2026-12-09.
// The Opengrep fork links the three companies; it's recorded as an event and claims, not as a vendor.
// No relationships are added: sharing AppSec categories doesn't make these vendors direct substitutes.
// See docs/market-research/appsec-vendor-profiles-2026-12.md.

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

export const appsecProfileSources: Source[] = [
  // Semgrep
  src("src-avp-semgrep-about", "Semgrep", "About", "https://semgrep.dev/about/", "vendor_marketing", null,
    "Mission is to make it expensive to exploit software. Names the $100M Series D led by Menlo Ventures with LSVP, Sequoia, Redpoint, Felicis and Harpoon. Lists Guardian, Code, Supply Chain, Secrets, Agentic Workflows and the Pro Engine; 40+ languages, 3,000+ community rules, weekly releases."),
  src("src-avp-semgrep-series-d", "Semgrep", "Announcing Semgrep's Series D", "https://semgrep.dev/blog/2025/series-d-announcement", "vendor_marketing", "2025-02-05",
    "Series D led by Menlo Ventures with existing investors Felicis, Harpoon, Lightspeed, Redpoint and Sequoia. Garrett Souza joins as VP of Sales; Mark McLaughlin, former Palo Alto Networks CEO, joins as board observer and angel. References the open-core Community Edition."),
  src("src-avp-semgrep-securityweek-series-d", "SecurityWeek", "Semgrep raises $100M for AI-powered code security platform", "https://www.securityweek.com/semgrep-raises-100m-for-ai-powered-code-security-platform/", "news", "2025-02-05",
    "San Francisco application security startup with open-source roots raises a $100M Series D led by Menlo Ventures, bringing total funding to $204M. Names Isaac Evans as CEO."),
  src("src-avp-semgrep-ce-update", "Semgrep", "Important updates to Semgrep OSS", "https://semgrep.dev/blog/2024/important-updates-to-semgrep-oss", "vendor_marketing", "2024-12-13",
    "Luke O'Malley's post renames Semgrep OSS to Semgrep Community Edition. Semgrep-maintained rules move to the Semgrep Rules License v1.0 for internal, non-competing, non-SaaS use only; the engine stays LGPL 2.1; CE stays free with 2,800+ rules and no login. Some JSON and SARIF fields move to the logged-in commercial engine."),
  src("src-avp-semgrep-multimodal-release", "Semgrep", "Semgrep launches Multimodal", "https://www.businesswire.com/news/home/20260319711078/en/Semgrep-Launches-Multimodal-Combining-AI-Reasoning-With-Rule-Based-Analysis-for-Detection-Triage-and-Remediation", "press_release", "2026-03-19",
    "San Francisco release: Semgrep Multimodal combines AI reasoning with rule-based analysis for detection, triage and remediation, built on Semgrep Workflows. Available to try now; Custom Workflows in private beta. Names Isaac Evans as CEO and co-founder and Snowflake, Figma, Lyft and Dropbox as customers."),
  src("src-avp-semgrep-techcrunch-series-c", "TechCrunch", "Semgrep (formerly r2c) lands $53M investment to grow code security platform", "https://techcrunch.com/2023/04/18/semgrep-formerly-r2c-lands-53m-investment-to-grow-code-security-platform/", "news", "2023-04-18",
    "Describes Semgrep as formerly r2c, a San Francisco startup; $53M Series C led by Lightspeed Venture Partners with Felicis, Redpoint and Sequoia."),
  // Endor Labs
  src("src-avp-endor-series-b-blog", "Endor Labs", "Why we raised a $93M Series B (in this market)", "https://www.endorlabs.com/learn/why-we-raised-a-93m-series-b-in-this-market", "vendor_marketing", null,
    "Varun Badhwar's post: $93M Series B led by DFJ Growth with Salesforce Ventures, preempted and oversubscribed. Says ARR grew 30x in 18 months with 166% net revenue retention. Funds go to engineering, global go-to-market and AI-native workflows."),
  src("src-avp-endor-techcrunch-series-b", "TechCrunch", "Endor Labs, which builds tools to scan AI-generated code for vulnerabilities, lands $93M", "https://techcrunch.com/2025/04/23/endor-labs-which-builds-tools-to-scan-ai-generated-code-for-vulnerabilities-lands-93m/", "news", "2025-04-23",
    "$93M Series B led by DFJ Growth with Salesforce Ventures, Lightspeed, Coatue, Dell Technologies Capital, Section 32 and Citi Ventures; $163M raised in total. Co-founders Varun Badhwar (CEO) and Dimitri Stiliadis; 133 employees in Palo Alto and Bangalore."),
  src("src-avp-endor-autonomous-plane", "Endor Labs", "Endor Labs acquires Autonomous Plane", "https://www.prnewswire.com/news-releases/endor-labs-acquires-autonomous-plane-expanding-ai-native-application-security-with-full-stack-reachability-from-code-to-container-302684888.html", "press_release", "2026-02-11",
    "Palo Alto release: Endor Labs acquires Autonomous Plane, founded by DockerSlim creator Kyle Quest, who joins Endor. Full-stack reachability for container images is available to customers immediately. Boilerplate: helps teams find, prioritize and fix vulnerabilities across source code, open-source dependencies and container images."),
  src("src-avp-endor-auri-blog", "Endor Labs", "Introducing AURI: security intelligence for AI coding agents and developers", "https://endorlabs.com/learn/introducing-auri-security-intelligence-for-ai-coding-agents-and-developers", "vendor_marketing", null,
    "AURI is the security intelligence layer for AI coding agents, built on a code context graph. The Skills plugin, MCP server and CLI are free for everyone. Names Cursor, Claude Code, Codex and OpenHands. Says AURI can block malware and tracks malware campaigns across npm, PyPI and Maven. Full platform for enterprise teams by demo."),
  // Aikido
  src("src-avp-aikido-series-c", "Aikido Security", "We just raised our $370M Series C", "https://aikido.dev/blog/funding-series-c", "vendor_marketing", "2026-12-03",
    "$370M Series C at a $4B valuation, led by PSG, ten months after the Series B; names ADIA, Ontario Teachers', Macquarie Capital Venture Capital, Headline and existing backers. Over 400 people, growing to 700+ next year. Acquired Root and unnamed AI pentesting firms; launched Noon. Offices in Ghent (registered address), Chicago and London."),
  src("src-avp-aikido-series-b", "Aikido Security", "We just raised our $60M Series B", "https://www.aikido.dev/blog/aikido-funding-series-b", "vendor_marketing", "2026-01-14",
    "$60M Series B at a $1B valuation led by Tom Stafford at DST Global, with PSG Equity, Singular and Notion Capital. 100,000+ teams; revenue up 5x in a year; 180 people. Names Deel, SoundCloud, Niantic and Revolut as customers."),
  src("src-avp-aikido-futurum", "Futurum Group", "Aikido raises $370M to build a platform from the developer up", "https://futurumgroup.com/insights/aikido-raises-370m-to-build-a-platform-from-the-developer-up/", "analyst", null,
    "Founded in 2022 in Ghent; platform spans code, cloud, runtime and offensive testing. Launched Aikido Endpoint and Noon in 2026; six acquisitions since 2025 including Root, Cyberly and Outkept. Company reports 200,000+ teams and 5x revenue growth since the Series B. Analyst notes hyperscalers now ship agents that fix code."),
  src("src-avp-aikido-noon", "Aikido Security", "Aikido launches Noon: workforce security for every employee", "https://www.aikido.dev/blog/noon-workforce-security", "vendor_marketing", "2026-10-20",
    "Noon covers email security, AI governance, device protection, and training with simulations. AI governance discovers models, MCPs and AI tools in use, keeps sensitive data out of prompts and enforces safe-use policies by team. Built with the Cyberly and Outkept teams; Cyberly acquired in September."),
  src("src-avp-aikido-opengrep", "Aikido Security", "Launching Opengrep: why we forked Semgrep", "https://aikido.dev/blog/launching-opengrep-why-we-forked-semgrep", "vendor_marketing", "2025-01-24",
    "Aikido says it initiated Opengrep, a fork of Semgrep Community Edition, with ten competitors after Semgrep's December 2024 rules license change. Names leaders from Arnica, Amplify, Endor Labs, Jit, Kodem, Legit, Mobb and Orca Security."),
];

export const appsecProfileProducts: Product[] = [
  {
    id: "semgrep-code",
    slug: "semgrep-code",
    vendorId: "semgrep",
    name: "Semgrep Code with Multimodal",
    positioning:
      "Commercial static analysis on the Semgrep Pro engine, with Semgrep Multimodal pairing program analysis with LLM reasoning for detection, triage and remediation guidance. Custom Workflows let teams script their own AppSec automation.",
    primaryCategoryIds: ["sast"],
    adjacentCategoryIds: ["aspm", "ai-coding-assistant-security"],
    deployment: ["saas"],
    identityScopes: ["not_an_identity_control"],
    availability: "generally_available",
    availabilityNote: "Multimodal is available to try per the 19 Mar 2026 release; Custom Workflows are in private beta. Detection-rate figures are vendor benchmarks.",
    officialUrl: "https://semgrep.dev/products/semgrep-code",
    useCaseIds: [],
  },
  {
    id: "semgrep-community-edition",
    slug: "semgrep-community-edition",
    vendorId: "semgrep",
    name: "Semgrep Community Edition",
    positioning:
      "The free Semgrep engine (formerly Semgrep OSS), licensed LGPL 2.1, with 2,800+ rules and no login. Semgrep-maintained rules have been under the Semgrep Rules License v1.0 since Dec 2024, which bars use in competing products or SaaS.",
    primaryCategoryIds: ["sast"],
    adjacentCategoryIds: [],
    deployment: ["open_source"],
    identityScopes: ["not_an_identity_control"],
    availability: "generally_available",
    availabilityNote: "Engine license LGPL 2.1; rules license restricts vendor use. Opengrep is a separate LGPL 2.1 fork maintained by other vendors.",
    officialUrl: "https://semgrep.dev/blog/2024/important-updates-to-semgrep-oss",
    useCaseIds: [],
  },
  {
    id: "endor-labs-platform",
    slug: "endor-labs-platform",
    vendorId: "endor-labs",
    name: "Endor Labs AppSec platform",
    positioning:
      "Finds, prioritizes and fixes vulnerabilities across source code, open-source dependencies and container images, using reachability analysis to separate exploitable findings from noise. Container reachability came from the Feb 2026 Autonomous Plane acquisition.",
    primaryCategoryIds: ["sca"],
    adjacentCategoryIds: ["sast", "container-security", "software-supply-chain"],
    deployment: ["saas"],
    identityScopes: ["not_an_identity_control"],
    availability: "generally_available",
    availabilityNote: "Container reachability is available to customers per the 11 Feb 2026 release. Secrets scanning is a separate record (endor-secrets); coding-agent governance is endor-coding-agent-governance.",
    officialUrl: "https://www.endorlabs.com/",
    useCaseIds: [],
  },
  {
    id: "aikido-platform",
    slug: "aikido-platform",
    vendorId: "aikido",
    name: "Aikido Security platform",
    positioning:
      "Developer-first security platform spanning code, cloud, runtime and offensive testing (agentic pentests), sold as one product with autofix. Developer workstation protection, the coding-agent MCP server, Safe Chain and secrets detection are recorded as separate products.",
    primaryCategoryIds: ["sast", "sca"],
    adjacentCategoryIds: ["cspm", "container-security", "dast", "pentest-program"],
    deployment: ["saas"],
    identityScopes: ["not_an_identity_control"],
    availability: "generally_available",
    availabilityNote: "Module scope comes from an analyst summary of the Dec 2026 round; check which modules a team has licensed.",
    officialUrl: "https://www.aikido.dev/",
    useCaseIds: [],
  },
  {
    id: "aikido-noon",
    slug: "aikido-noon",
    vendorId: "aikido",
    name: "Noon (by Aikido)",
    positioning:
      "Workforce security business launched Oct 2026: email security, AI governance (discovers models, MCPs and AI tools in use, keeps sensitive data out of prompts, enforces safe-use policies by team), device protection, and training with attack simulations.",
    primaryCategoryIds: ["security-awareness"],
    adjacentCategoryIds: ["email-security", "ai-governance", "endpoint-control"],
    deployment: ["saas"],
    identityScopes: ["human"],
    availability: "limited",
    availabilityNote: "The launch post links to noon.security for early access. Whether AI governance blocks tools, or only applies policy, isn't stated.",
    officialUrl: "https://www.aikido.dev/blog/noon-workforce-security",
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
  conflictsWith: [],
  notes,
});

const s = Object.fromEntries(appsecProfileSources.map((x) => [x.id, x]));
const V = "vendor" as const;
const P = "product" as const;

export const appsecProfileClaims: Claim[] = [
  // Semgrep
  claim("claim-avp-semgrep-series-d", V, "semgrep",
    "SecurityWeek reports Semgrep raised a $100M Series D led by Menlo Ventures in Feb 2025, bringing total funding to $204M.",
    s["src-avp-semgrep-securityweek-series-d"], "high", "Semgrep's own post confirms the round and lead; it doesn't state the total."),
  claim("claim-avp-semgrep-former-name", V, "semgrep",
    "TechCrunch describes Semgrep as formerly r2c, and reports a $53M Series C led by Lightspeed Venture Partners in Apr 2023.",
    s["src-avp-semgrep-techcrunch-series-c"], "high", "News. The rename date isn't stated."),
  claim("claim-avp-semgrep-leadership", V, "semgrep",
    "Semgrep's Mar 2026 release names Isaac Evans as CEO and co-founder.",
    s["src-avp-semgrep-multimodal-release"], "high", "Press release."),
  claim("claim-avp-semgrep-customers", V, "semgrep",
    "Semgrep names Snowflake, Figma, Lyft and Dropbox as customers.",
    s["src-avp-semgrep-multimodal-release"], "medium", "Release boilerplate; contract scope unknown."),
  claim("claim-avp-semgrep-rules-license", P, "semgrep-community-edition",
    "Semgrep says Semgrep-maintained rules moved to the Semgrep Rules License v1.0 in Dec 2024, limiting them to internal, non-competing, non-SaaS use, while the engine stays LGPL 2.1.",
    s["src-avp-semgrep-ce-update"], "high", "Vendors had until 31 Jan 2025 to phase out use. CE stays free with 2,800+ rules and no login."),
  claim("claim-avp-semgrep-multimodal", P, "semgrep-code",
    "Semgrep says Multimodal pairs the Semgrep Pro engine's program analysis with LLM reasoning for detection, triage and remediation.",
    s["src-avp-semgrep-multimodal-release"], "medium", "The release cites up to 8x more true positives and 50% less noise than foundation models alone; vendor benchmark, not reproduced."),
  // Endor Labs
  claim("claim-avp-endor-series-b", V, "endor-labs",
    "TechCrunch reports Endor Labs raised a $93M Series B led by DFJ Growth in Apr 2025, bringing total funding to $163M.",
    s["src-avp-endor-techcrunch-series-b"], "high", "Endor's own post confirms the amount, lead and Salesforce Ventures; it doesn't state a total."),
  claim("claim-avp-endor-founders", V, "endor-labs",
    "TechCrunch names Varun Badhwar (CEO) and Dimitri Stiliadis as Endor Labs' co-founders and reports offices in Palo Alto and Bangalore.",
    s["src-avp-endor-techcrunch-series-b"], "high", "News; headcount of 133 was as of Apr 2025."),
  claim("claim-avp-endor-growth", V, "endor-labs",
    "Endor Labs says ARR grew 30x in the 18 months before its Series B, with 166% net revenue retention.",
    s["src-avp-endor-series-b-blog"], "medium", "Vendor-reported; no absolute revenue given."),
  claim("claim-avp-endor-container-reachability", P, "endor-labs-platform",
    "Endor Labs says full-stack reachability for container images, from its Autonomous Plane acquisition, is available to customers now.",
    s["src-avp-endor-autonomous-plane"], "high", "Press release, 11 Feb 2026."),
  claim("claim-avp-endor-auri-free", P, "endor-coding-agent-governance",
    "Endor Labs says AURI's Skills plugin, MCP server and CLI are free for everyone, and that AURI can block malware in npm, PyPI and Maven.",
    s["src-avp-endor-auri-blog"], "medium", "Full AURI platform for enterprises is by demo; free-tier limits aren't described."),
  // Aikido
  claim("claim-avp-aikido-series-c", V, "aikido",
    "Aikido says it raised a $370M Series C at a $4B valuation, led by PSG, on 3 Dec 2026.",
    s["src-avp-aikido-series-c"], "high", "Vendor post. News reports put total funding above $450M; Aikido's post doesn't state a total."),
  claim("claim-avp-aikido-series-b", V, "aikido",
    "Aikido says it raised a $60M Series B at a $1B valuation led by DST Global in Jan 2026, with 100,000+ teams on the platform.",
    s["src-avp-aikido-series-b"], "high", "Vendor post. The Dec 2026 analyst note cites 200,000+ teams as reported by the company."),
  claim("claim-avp-aikido-headcount", V, "aikido",
    "Aikido says it has more than 400 people and plans to grow to 700+ next year.",
    s["src-avp-aikido-series-c"], "high", "Vendor post, 3 Dec 2026."),
  claim("claim-avp-aikido-founded", V, "aikido",
    "Futurum reports Aikido was founded in 2022 in Ghent, Belgium, and has made six acquisitions since 2025, including Root, Cyberly and Outkept.",
    s["src-avp-aikido-futurum"], "medium", "Analyst note; Aikido's own post names Root and unnamed AI pentesting firms."),
  claim("claim-avp-aikido-scope", P, "aikido-platform",
    "Futurum describes Aikido's platform as spanning code, cloud, runtime and offensive testing.",
    s["src-avp-aikido-futurum"], "medium", "Analyst summary; module licensing varies."),
  claim("claim-avp-aikido-noon-ai-gov", P, "aikido-noon",
    "Aikido says Noon discovers the models, MCPs and AI tools a team uses, keeps sensitive data out of prompts and enforces safe-use policies by team.",
    s["src-avp-aikido-noon"], "medium", "Launch post; whether tools are blocked isn't stated."),
  claim("claim-avp-aikido-opengrep", V, "aikido",
    "Aikido says it initiated Opengrep, a fork of Semgrep Community Edition, with ten competitors after Semgrep's Dec 2024 rules license change.",
    s["src-avp-aikido-opengrep"], "high", "Vendor post. Semgrep's position: the engine license didn't change, only the rules license (claim-avp-semgrep-rules-license)."),
  claim("claim-avp-endor-opengrep", V, "endor-labs",
    "Aikido's Opengrep launch post names Endor Labs CEO Varun Badhwar among the coalition behind the fork.",
    s["src-avp-aikido-opengrep"], "medium", "Sourced to Aikido's post; Endor's own announcement wasn't checked."),
];

export const appsecProfileEvents: CatalogEvent[] = [
  { id: "evt-avp-semgrep-ce-rename", vendorId: "semgrep", date: "2024-12-13", kind: "rename", title: "Semgrep OSS becomes Semgrep Community Edition",
    summary: "Semgrep-maintained rules move to the Semgrep Rules License v1.0 (no competing or SaaS use); the engine stays LGPL 2.1.", sourceId: "src-avp-semgrep-ce-update" },
  { id: "evt-avp-aikido-opengrep", vendorId: "aikido", date: "2025-01-24", kind: "launch", title: "Aikido and other AppSec vendors launch Opengrep",
    summary: "A fork of Semgrep Community Edition backed by Aikido, Endor Labs and others after Semgrep's rules license change. Date is Aikido's post.", sourceId: "src-avp-aikido-opengrep" },
  { id: "evt-avp-endor-autonomous-plane", vendorId: "endor-labs", date: "2026-02-11", kind: "acquisition", title: "Endor Labs acquires Autonomous Plane",
    summary: "Adds container-image reachability; founder Kyle Quest (DockerSlim) joins Endor Labs.", sourceId: "src-avp-endor-autonomous-plane" },
  { id: "evt-avp-semgrep-multimodal", vendorId: "semgrep", date: "2026-03-19", kind: "launch", title: "Semgrep launches Multimodal",
    summary: "AI reasoning plus rule-based analysis for detection, triage and remediation; Custom Workflows in private beta.", sourceId: "src-avp-semgrep-multimodal-release" },
  { id: "evt-avp-aikido-noon", vendorId: "aikido", date: "2026-10-20", kind: "launch", title: "Aikido launches Noon for workforce security",
    summary: "Email security, AI governance, device protection and training, built with the Cyberly and Outkept teams.", sourceId: "src-avp-aikido-noon" },
  { id: "evt-avp-aikido-root", vendorId: "aikido", date: null, kind: "acquisition", title: "Aikido acquires Root",
    summary: "Hardened container image company; CTO John Amaral and team join. Named in the Dec 2026 Series C post; acquisition date not stated there.", sourceId: "src-avp-aikido-series-c" },
];
