import type { CatalogEvent, Claim, Product, Source, Vendor } from "../schema";

// Full profiles for Bay (agent action enforcement) and GhostEye (human-layer social engineering testing), 2026-11-23.
// Research candidates only. Both companies are young; most facts come from launch coverage or aggregators.
// Where sources disagree, the claim notes say so. See docs/market-research/bay-ghosteye-profiles-2026-11.md.

const CHECKED = "2026-11-23";
// Monthly source recheck of the Bay sources (src-bay-*); claims citing them carry this lastCheckedAt.
const BAY_RECHECKED = "2026-12-01";
// Bay's own product pages, read in full on this date for the use-case deep dive
// (docs/market-research/bay-use-cases-2026-12.md). Claims citing them override lastCheckedAt.
const BAY_SITE_CHECKED = "2026-12-08";
const BAY_FUNDING_CHECKED = "2026-12-10";

export const bayGhosteyeVendors: Vendor[] = [
  {
    id: "bay-security",
    slug: "bay-security",
    name: "Bay",
    formerNames: [],
    website: "https://www.bay.io/",
    positioning:
      "Bay AI Inc., Tel Aviv. Checks each action an AI agent tries to take before it runs, on laptops, cloud workloads and SaaS, under one policy set. Founded early 2026 by Unit 8200 veterans. At its 10 Nov 2026 launch, Bay disclosed $50M in total funding across a $13M seed and a $37M Series A.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["endpoint-security", "mcp-security", "ai-governance"],
    identityScopes: ["agent"],
    verificationStatus: "research_candidate",
    openQuestions: [
      "Founding date differs by source: January 2026 versus about nine months before the 10 Nov 2026 launch.",
      "Bay publishes platform and runtime pages, and its AWS Marketplace listing (checked 2026-12-08) names Windows, macOS and Linux. Which agent versions, operating systems and hook events support each action, and what does the buyer license?",
      "The <1% false-positive and millisecond-verdict figures are vendor claims, not tested.",
      "bay.security now redirects to bay.io; confirm the canonical domain before quoting.",
    ],
  },
  {
    id: "ghosteye",
    slug: "ghosteye",
    name: "GhostEye",
    formerNames: [],
    website: "https://ghosteye.ai/",
    positioning:
      "New York YC Summer 2025 startup combining human-layer social engineering simulation with scoped breach and attack simulation, security control validation and remediation retesting.",
    primaryCategoryIds: ["security-awareness", "breach-simulation"],
    adjacentCategoryIds: ["pentest-program"],
    identityScopes: ["not_an_identity_control"],
    verificationStatus: "research_candidate",
    openQuestions: [
      "Very early: YC lists a team of 6 as of 2026-11-25. Aggregators disagree on funding (unfunded per Tracxn, about $500K per PitchBook and others) and HQ (New York per YC, San Francisco per one aggregator).",
      "Vendor site names customers; paid status, ACV and deployment scope remain unverified.",
      "First-party platform describes scoped help-desk and identity validation; breadth of integrations and automation remains unverified.",
      "Can the buyer's legal and HR process approve voice and SMS impersonation of staff and outsourced help desks?",
    ],
  },
];

export const bayGhosteyeProducts: Product[] = [
  {
    id: "bay-platform",
    slug: "bay-platform",
    vendorId: "bay-security",
    name: "Bay platform",
    positioning:
      "Wave scans each machine to inventory agents, extensions and local models. Bay Enforcer receives each proposed agent action through a native hook and uses session context to allow, ask, deny or steer supported actions. Lighthouse drafts per-team policy from 30 days of agent activity and replays it against that history.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["endpoint-control", "endpoint-security", "mcp-security"],
    deployment: ["saas"],
    identityScopes: ["agent"],
    availability: "generally_available",
    availabilityNote:
      "Purchasable at launch (10 Nov 2026) and listed on AWS Marketplace. Installs through the customer's existing MDM or EDR. As of 2026-12-08 the AWS Marketplace listing shows 12-month contract list prices per 100 endpoints, 100 cloud workloads or 100 browser licenses; negotiated pricing may differ.",
    officialUrl: "https://www.bay.io/platform",
    useCaseIds: ["uc-agentic-endpoint"],
  },
  {
    id: "ghosteye-platform",
    slug: "ghosteye-platform",
    vendorId: "ghosteye",
    name: "GhostEye",
    positioning:
      "Authorized human-layer simulations across messaging, voice and identity workflows, with scoped access checks, control and SOC visibility assessment, remediation and retesting.",
    primaryCategoryIds: ["security-awareness", "breach-simulation"],
    adjacentCategoryIds: ["pentest-program"],
    deployment: ["saas"],
    identityScopes: ["not_an_identity_control"],
    availability: "unknown",
    availabilityNote: "First-party platform describes a scoped introductory campaign; pricing and GA status remain unconfirmed.",
    officialUrl: "https://ghosteye.ai/platform/",
    useCaseIds: [],
  },
];

export const bayGhosteyeSources: Source[] = [
  {
    id: "src-bay-funding-announcement",
    title: "Bay announces $50M in total funding at launch",
    url: "https://www.bay.io/blog/bay-emerges-from-stealth-with-50m-after-fortune-100-companies-used-its-platform-to-triple-autonomous-ai-agent-use-2",
    canonicalUrl: "https://www.bay.io/blog/bay-emerges-from-stealth-with-50m-after-fortune-100-companies-used-its-platform-to-triple-autonomous-ai-agent-use-2",
    publisher: "Bay",
    sourceType: "press_release",
    publishedAt: "2026-11-10",
    retrievedAt: BAY_FUNDING_CHECKED,
    volatility: "stable",
    excerpt: "Bay disclosed its earlier $13M seed alongside its $37M Series A. The announcement identifies the lead investors for each round and the Series A participants.",
  },
  {
    id: "src-bay-siliconangle-launch",
    title: "SiliconANGLE — AI security startup Bay launches with $50M to vet agent actions before they run",
    url: "https://siliconangle.com/2026/11/10/ai-security-startup-bay-launches-with-50m-to-vet-agent-actions-before-they-run/",
    canonicalUrl: "https://siliconangle.com/2026/11/10/ai-security-startup-bay-launches-with-50m-to-vet-agent-actions-before-they-run/",
    publisher: "SiliconANGLE",
    sourceType: "news",
    publishedAt: "2026-11-10",
    retrievedAt: CHECKED,
    volatility: "moderate",
    excerpt:
      "Launch coverage: founders from Unit 8200, Noname and Preempt/CrowdStrike; $37M Series A led by Battery plus a $13M seed; Wave, Bay Enforcer and Lighthouse components; customers Micron, Wix, ClickUp and Peloton.",
  },
  {
    id: "src-bay-ynet",
    title: "Ynetnews — Bay emerges from stealth with $50 million",
    url: "https://ynetnews.com/business/article/hy100j0g0ml",
    canonicalUrl: "https://ynetnews.com/business/article/hy100j0g0ml",
    publisher: "Ynetnews",
    sourceType: "news",
    publishedAt: "2026-11-10",
    retrievedAt: CHECKED,
    volatility: "moderate",
    excerpt:
      "Coverage puts the team at about 35 people, mostly in Israel, names angels including Wiz's Assaf Rappaport and Cisco's Jeetu Patel, and says the platform allows, blocks or routes each agent action for approval.",
  },
  {
    id: "src-bay-ismg",
    title: "GovInfoSecurity — Bay Security raises $50M to stop rogue AI agent actions",
    url: "https://www.govinfosecurity.com/bay-security-raises-50m-to-stop-rogue-ai-agent-actions-a-33343",
    canonicalUrl: "https://www.govinfosecurity.com/bay-security-raises-50m-to-stop-rogue-ai-agent-actions-a-33343",
    publisher: "Information Security Media Group",
    sourceType: "news",
    publishedAt: null,
    retrievedAt: CHECKED,
    volatility: "moderate",
    excerpt:
      "Coverage describes agentless, stateful enforcement that inspects prompts, tool calls, skills and session context, an entity graph linking agents, users, MCP servers and SaaS, and a Micron rollout to 150,000 endpoints.",
  },
  {
    id: "src-bay-aws-marketplace",
    title: "AWS Marketplace — Bay AI agent security platform listing",
    url: "https://aws.amazon.com/marketplace/pp/prodview-2sqtxuxrvfows",
    canonicalUrl: "https://aws.amazon.com/marketplace/pp/prodview-2sqtxuxrvfows",
    publisher: "Bay (via AWS Marketplace)",
    sourceType: "vendor_marketing",
    publishedAt: null,
    retrievedAt: CHECKED,
    volatility: "fast",
    excerpt:
      "Vendor listing says Lighthouse builds session-aware, per-team policy with no baselining period and Bay Enforcer weighs the full session to return Allow, Ask or Deny on the device in under 4 ms.",
  },
  ...(
    [
      ["src-bay-site-platform", "Bay — Platform", "https://www.bay.io/platform", "Platform page with a narrated demo: a Claude Code install signed in with a personal Gmail account and connected to Salesforce, Atlassian and Sentry; Lighthouse builds policy from answers to 7 risk-appetite questions; policies scope by IdP group, device or runtime; 30 days of agent history replayed before enforcement; a metadata-only mode keeps prompts on the device."],
      ["src-bay-site-investigation", "Bay — AI agent investigations", "https://www.bay.io/ai-agent-investigation", "Records every prompt, response, tool call and skill use; attributes each action to the person or the agent acting for them and records the agent's permission mode; sends events to the SIEM in OCSF format."],
      ["src-bay-site-posture", "Bay — AI security posture management", "https://www.bay.io/ai-security-posture", "Flags bypass-permissions mode, disabled sandboxes and unrestricted tool access; connects toxic combinations such as an agent that can read secrets and reach the internet; finds credentials agents and MCP servers can read; keeps managed AI tool settings in line."],
      ["src-bay-site-browser", "Bay — Browser", "https://www.bay.io/platform/browser", "Surfaces AI chatbots, extensions and embedded SaaS agents in the browser, tells corporate from personal AI accounts (including in personal Chrome profiles), keeps personal data, secrets and source code out of prompts, and ties each prompt to an identity."],
      ["src-bay-site-cloud", "Bay — Cloud workspaces", "https://www.bay.io/platform/cloud-workspaces", "Finds agents in virtual machines, Kubernetes, Coder workspaces and hosted sessions such as Claude Code on the web and Cowork tasks; shows reachable credentials; steers long-running agents; most teams start in simulation mode."],
    ] as const
  ).map(([id, title, url, excerpt]): Source => ({
    id,
    title,
    url,
    canonicalUrl: url,
    publisher: "Bay",
    sourceType: "vendor_marketing",
    publishedAt: null,
    retrievedAt: BAY_SITE_CHECKED,
    volatility: "fast",
    excerpt,
  })),
  {
    id: "src-bay-ynet-ceo-profile",
    title: "Ynetnews — 'In two years, we'll lead': the 31-year-old Israeli CEO taking on AI agent security",
    url: "https://www.ynetnews.com/business/article/bjthc8pamg",
    canonicalUrl: "https://www.ynetnews.com/business/article/bjthc8pamg",
    publisher: "Ynetnews",
    sourceType: "news",
    publishedAt: null,
    retrievedAt: BAY_SITE_CHECKED,
    volatility: "stable",
    excerpt:
      "CEO profile: Zacharia says Bay reached $3 million in annualized sales less than six months after founding; Bay serves dozens of organizations in finance, insurance, technology, manufacturing and media, including Wix, ClickUp, Micron and Peloton.",
  },
  {
    id: "src-bay-securityweek-launch",
    title: "SecurityWeek — Bay Raises $50 Million to Control What Enterprise AI Agents Can Do",
    url: "https://www.securityweek.com/bay-raises-50-million-to-control-what-enterprise-ai-agents-can-do/",
    canonicalUrl: "https://www.securityweek.com/bay-raises-50-million-to-control-what-enterprise-ai-agents-can-do/",
    publisher: "SecurityWeek",
    sourceType: "news",
    publishedAt: "2026-11-11",
    retrievedAt: BAY_SITE_CHECKED,
    volatility: "stable",
    excerpt:
      "Launch coverage quoting the CEO: retrospective analysis of 30 days of historical logs lets customers see what Bay would have done and complete a proof of value in less than 14 days. Gives February 2026 as the founding month.",
  },
  {
    id: "src-ghosteye-yc",
    title: "Y Combinator — GhostEye company page",
    url: "https://www.ycombinator.com/companies/ghosteye",
    canonicalUrl: "https://www.ycombinator.com/companies/ghosteye",
    publisher: "Y Combinator",
    sourceType: "vendor_marketing",
    publishedAt: null,
    retrievedAt: "2026-11-25",
    volatility: "moderate",
    excerpt:
      "Current YC page positions GhostEye as always-on red teaming; founded 2025, Summer 2025 batch, team of 6, New York; lists Mohammad Eshan as active founder.",
  },
  {
    id: "src-ghosteye-platform",
    title: "GhostEye — Platform",
    url: "https://ghosteye.ai/platform/",
    canonicalUrl: "https://ghosteye.ai/platform/",
    publisher: "GhostEye",
    sourceType: "vendor_marketing",
    publishedAt: null,
    retrievedAt: "2026-11-25",
    volatility: "fast",
    excerpt: "Scoped help-desk recovery, identity access checks and SOC evidence review with agreed stopping conditions.",
  },
  {
    id: "src-ghosteye-home",
    title: "GhostEye — Home",
    url: "https://ghosteye.ai/",
    canonicalUrl: "https://ghosteye.ai/",
    publisher: "GhostEye",
    sourceType: "vendor_marketing",
    publishedAt: null,
    retrievedAt: "2026-11-25",
    volatility: "fast",
    excerpt: "Combines social engineering and BAS; names customer organizations and describes remediation retesting.",
  },
  {
    id: "src-ghosteye-yc-job",
    title: "Y Combinator — GhostEye job listing (Founding Engineer, Applied AI; archived copy, listing removed)",
    url: "https://web.archive.org/web/20260210031357/https://www.ycombinator.com/companies/ghosteye/jobs/PWYdVgI-founding-engineer-applied-ai",
    canonicalUrl: "https://web.archive.org/web/20260210031357/https://www.ycombinator.com/companies/ghosteye/jobs/PWYdVgI-founding-engineer-applied-ai",
    publisher: "Y Combinator",
    sourceType: "vendor_marketing",
    publishedAt: null,
    retrievedAt: CHECKED,
    volatility: "fast",
    excerpt: "GhostEye describes itself as security awareness that simulates real attacks; the role owns OSINT and voice agents that deliver social engineering campaigns.",
  },
  {
    id: "src-ghosteye-secureworld",
    title: "SecureWorld — Speaker profile, Mohammad Eshan",
    url: "https://events.secureworld.io/speakers/mohammad-eshan/",
    canonicalUrl: "https://events.secureworld.io/speakers/mohammad-eshan/",
    publisher: "SecureWorld",
    sourceType: "vendor_marketing",
    publishedAt: null,
    retrievedAt: CHECKED,
    volatility: "moderate",
    excerpt: "Speaker bio says GhostEye uses AI and OSINT to simulate social engineering attacks across voice, email and SMS to find human weaknesses that scanners miss.",
  },
  {
    id: "src-ghosteye-cybersectools",
    title: "CyberSecTools — Ghosteye tool listing",
    url: "https://cybersectools.com/tools/ghosteye",
    canonicalUrl: "https://cybersectools.com/tools/ghosteye",
    publisher: "CyberSecTools",
    sourceType: "review",
    publishedAt: null,
    retrievedAt: CHECKED,
    volatility: "moderate",
    excerpt: "Directory listing says the platform targets employees and outsourced help desks, with AI voice agents attempting password resets and MFA bypass in help-desk tests.",
  },
  {
    id: "src-ghosteye-pitchbook",
    title: "PitchBook — GhostEye company profile",
    url: "https://pitchbook.com/profiles/company/862655-77",
    canonicalUrl: "https://pitchbook.com/profiles/company/862655-77",
    publisher: "PitchBook",
    sourceType: "review",
    publishedAt: null,
    retrievedAt: CHECKED,
    volatility: "moderate",
    excerpt: "Profile lists about $500K raised from investors including Y Combinator, and describes OSINT-driven multi-vector simulated campaigns across email, text and voice that adapt to responses.",
  },
];

function claim(
  id: string,
  statement: string,
  subjectType: Claim["subjectType"],
  subjectId: string,
  source: Source,
  notes: string,
  opts: { confidence?: Claim["confidence"] } = {},
): Claim {
  return {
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
    observedAt: source.retrievedAt,
    effectiveFrom: null,
    effectiveTo: null,
    confidence: opts.confidence ?? "medium",
    verificationStatus: source.sourceType === "news" || source.sourceType === "review" ? "needs_review" : "vendor_published",
    lastCheckedAt: source.id.startsWith("src-bay-") ? BAY_RECHECKED : source.retrievedAt,
    conflictsWith: [],
    notes,
  };
}

const s = Object.fromEntries(bayGhosteyeSources.map((x) => [x.id, x])) as Record<string, Source>;

export const bayGhosteyeClaims: Claim[] = [
  // Bay — company
  claim(
    "claim-bay-founders",
    "Bay was founded by Yuval Zacharia (CEO, Unit 8200 and Hunters), Aner Morag (CPO, first employee at Noname Security) and Boris Danilovich (R&D, Preempt and CrowdStrike).",
    "vendor",
    "bay-security",
    s["src-bay-siliconangle-launch"],
    "Founder backgrounds as reported at launch; Ynet gives matching backgrounds.",
  ),
  {
    ...claim(
      "claim-bay-funding-split",
      "On 10 Nov 2026, Bay disclosed $50M in total funding. YL Ventures and Striker Venture Partners co-led its $13M seed. Battery Ventures led its $37M Series A, with participation from Micron Ventures, M12 and Assaf Rappaport.",
      "vendor",
      "bay-security",
      s["src-bay-funding-announcement"],
      "The announcement disclosed the earlier seed without giving its closing date.",
      { confidence: "high" },
    ),
    lastCheckedAt: BAY_FUNDING_CHECKED,
  },
  {
    ...claim(
      "claim-bay-funding-ismg",
      "GovInfoSecurity described the $50M as a Series A following an earlier seed round.",
      "vendor",
      "bay-security",
      s["src-bay-ismg"],
      "Bay's announcement identifies $50M as the cumulative total. See claim-bay-funding-split for the round amounts and investors.",
    ),
    verificationStatus: "superseded",
    lastCheckedAt: BAY_FUNDING_CHECKED,
  },
  claim(
    "claim-bay-team-angels",
    "Bay has about 35 employees, mostly in Israel, and angel investors including Wiz CEO Assaf Rappaport and Cisco CPO Jeetu Patel.",
    "vendor",
    "bay-security",
    s["src-bay-ynet"],
    "Headcount from one news report.",
  ),
  claim(
    "claim-bay-customers",
    "Bay names Micron, Wix, ClickUp and Peloton as customers.",
    "vendor",
    "bay-security",
    s["src-bay-siliconangle-launch"],
    "Vendor-named customers reported at launch. Micron Ventures is also an investor.",
  ),
  // Bay — product
  claim(
    "claim-bay-wave",
    "Bay's Wave scanner inventories the agents, extensions and local models on each machine and leaves nothing running afterward.",
    "product",
    "bay-platform",
    s["src-bay-siliconangle-launch"],
    "From launch coverage.",
  ),
  claim(
    "claim-bay-enforcer",
    "Bay Enforcer receives each proposed agent action through a native hook and returns Allow, Ask or Deny on the device in under 4 ms, weighing the full session.",
    "product",
    "bay-platform",
    s["src-bay-aws-marketplace"],
    "Vendor listing. The latency figure is a vendor claim.",
  ),
  claim(
    "claim-bay-lighthouse",
    "Bay's Lighthouse drafts a separate policy for each team from 30 days of agent activity and lets teams test it against that period; Bay says false positives are under 1%.",
    "product",
    "bay-platform",
    s["src-bay-siliconangle-launch"],
    "False-positive rate is a vendor claim.",
  ),
  claim(
    "claim-bay-architecture",
    "Bay describes agentless, stateful enforcement that inspects prompts, responses, skills, tool calls and session context, and maps agents, users, MCP servers and SaaS apps in an entity graph.",
    "product",
    "bay-platform",
    s["src-bay-ismg"],
    "Coverage also mentions token-consumption controls by user and team.",
  ),
  {
    ...claim(
      "claim-bay-micron-rollout",
      "Bay says it was deployed across 150,000 Micron endpoints in under five minutes through existing MDM or EDR tooling.",
      "product",
      "bay-platform",
      s["src-bay-ismg"],
      "Vendor-reported customer outcome; not independently confirmed.",
    ),
    verificationStatus: "superseded",
    notes:
      "Superseded 2026-12-01: GovInfoSecurity gives the Micron figure but does not say the rollout used MDM or EDR tooling. See claim-bay-micron-rollout-2026-12.",
  },
  {
    ...claim(
      "claim-bay-micron-rollout-2026-12",
      "Bay says it was deployed across 150,000 Micron endpoints in less than five minutes.",
      "product",
      "bay-platform",
      s["src-bay-ismg"],
      "Vendor-reported customer outcome quoted in launch coverage; not independently confirmed. The rollout method for Micron is not stated in this source.",
    ),
    observedAt: BAY_RECHECKED,
  },
  // Bay — use cases from its own product pages, read 2026-12-08
  ...(
    [
      [
        "claim-bay-site-audit",
        "Bay says it records every prompt, response, tool call and skill use in an agent session, attributes each action to the person or to the agent acting for them along with the agent's permission mode, and sends events to the SIEM in OCSF format.",
        "src-bay-site-investigation",
        "cap-agent-action-audit",
        "Vendor product page. Retention, event fields and which agents are covered are not stated.",
      ],
      [
        "claim-bay-site-policy",
        "Bay's platform page says Lighthouse builds a policy from an organization's own agent activity and answers to 7 risk-appetite questions, scopes policy by IdP group, device or runtime, and replays 30 days of agent history before enforcement.",
        "src-bay-site-platform",
        "cap-agent-policy-learning",
        "Vendor product page. Replaying existing history may explain how the AWS listing's 'no baselining period' and launch coverage's '30 days of activity' both hold; ask Bay to confirm.",
      ],
      [
        "claim-bay-site-posture",
        "Bay says it flags bypass-permissions mode, disabled sandboxes, unrestricted tool access and credentials that agents or MCP servers can read, and connects settings that are risky only in combination, such as an agent that can read secrets and also reach the internet.",
        "src-bay-site-posture",
        null,
        "Vendor product page. The AWS listing cites 200+ detection rules and the page metadata 160+ posture alerts; the counts are unexplained.",
      ],
      [
        "claim-bay-site-browser",
        "Bay says it surfaces AI chatbots, extensions and embedded SaaS agents in the browser, tells corporate from personal AI accounts, and applies allow, warn, steer or block decisions to prompts so personal data, secrets and source code stay out.",
        "src-bay-site-browser",
        null,
        "Vendor product page. The page does not describe the browser mechanism, so this is not recorded as coverage for AI tools without hooks.",
      ],
      [
        "claim-bay-site-cloud",
        "Bay says it finds agents in virtual machines, Kubernetes, Coder workspaces and hosted sessions such as Claude Code on the web, shows which credentials each can reach, and steers long-running agents back within policy instead of stopping the task.",
        "src-bay-site-cloud",
        null,
        "Vendor product page. How Bay is installed in each cloud environment is not described.",
      ],
    ] as const
  ).map(([id, statement, sourceId, capabilityId, notes]): Claim => ({
    ...claim(id, statement, "product", "bay-platform", s[sourceId], notes),
    capabilityId,
    lastCheckedAt: BAY_SITE_CHECKED,
  })),
  {
    ...claim(
      "claim-bay-arr-ynet",
      "Bay's CEO told Ynetnews that Bay reached $3 million in annualized sales less than six months after it was founded.",
      "vendor",
      "bay-security",
      s["src-bay-ynet-ceo-profile"],
      "CEO statement in a news profile; not audited. Date of the measurement is not given.",
    ),
    lastCheckedAt: BAY_SITE_CHECKED,
  },
  {
    ...claim(
      "claim-bay-pov-14-days",
      "Bay's CEO told SecurityWeek that analysing 30 days of historical logs lets customers see what Bay would have done and complete a proof of value in less than 14 days.",
      "product",
      "bay-platform",
      s["src-bay-securityweek-launch"],
      "CEO statement in launch coverage; pilot length not independently confirmed. SecurityWeek gives February 2026 as the founding month, which differs from other sources.",
    ),
    lastCheckedAt: BAY_SITE_CHECKED,
  },
  // GhostEye — company
  claim(
    "claim-ghosteye-yc",
    "GhostEye was founded in 2025, is in Y Combinator's Summer 2025 batch, lists a team of 6 and is based in New York.",
    "vendor",
    "ghosteye",
    s["src-ghosteye-yc"],
    "YC company page. One aggregator lists San Francisco.",
    { confidence: "high" },
  ),
  claim(
    "claim-ghosteye-founders",
    "GhostEye's founders are Mohammad Eshan, a former BlackRock red team lead who worked in offensive operations at MITRE, and Charles Antoine Malenfant, a former senior AI engineer at BlackRock.",
    "vendor",
    "ghosteye",
    s["src-ghosteye-yc"],
    "Historical 2026-11-23 profile; current YC page lists only Mohammad Eshan as active founder. Charles Antoine Malenfant current status unconfirmed.",
    { confidence: "high" },
  ),
  claim(
    "claim-ghosteye-funding",
    "PitchBook lists GhostEye as having raised about $500K from investors including Y Combinator.",
    "vendor",
    "ghosteye",
    s["src-ghosteye-pitchbook"],
    "Tracxn lists the company as unfunded. Treat funding as unconfirmed.",
  ),
  // GhostEye — product
  claim("claim-ghosteye-validation", "GhostEye describes scoped identity access validation and SOC evidence review after human-layer simulations.", "product", "ghosteye-platform", s["src-ghosteye-platform"], "Vendor-reported; not independently tested."),
  claim("claim-ghosteye-retest", "GhostEye describes remediation review and repeat testing.", "product", "ghosteye-platform", s["src-ghosteye-home"], "Vendor-reported."),
  claim("claim-ghosteye-customers", "GhostEye displays Eight Sleep, Everest Global Insurance, Day One Agency, Fella Health, Precision Medicine Group and Kontigo as customer organizations.", "vendor", "ghosteye", s["src-ghosteye-home"], "Vendor-displayed logos; paid status and contract sizes unknown."),
  claim(
    "claim-ghosteye-product",
    "GhostEye uses OSINT and voice agents to run personalized social engineering campaigns against a company's own staff.",
    "product",
    "ghosteye-platform",
    s["src-ghosteye-yc-job"],
    "Company's own job listing.",
  ),
  claim(
    "claim-ghosteye-channels",
    "GhostEye simulates social engineering attacks across voice, email and SMS.",
    "product",
    "ghosteye-platform",
    s["src-ghosteye-secureworld"],
    "Founder's conference speaker bio.",
  ),
  claim(
    "claim-ghosteye-helpdesk",
    "GhostEye also tests outsourced help desks, with AI voice agents attempting password resets and MFA bypass.",
    "product",
    "ghosteye-platform",
    s["src-ghosteye-cybersectools"],
    "Directory listing, not a first-party page.",
  ),
];

export const bayGhosteyeEvents: CatalogEvent[] = [
  {
    id: "evt-bay-launch",
    vendorId: "bay-security",
    date: "2026-11-10",
    kind: "launch",
    title: "Bay launches from stealth with $50M raised across seed and Series A",
    summary: "Bay came out of stealth with the Wave, Bay Enforcer and Lighthouse components and named customers including Micron and Wix. The platform was available to buy at launch.",
    sourceId: "src-bay-siliconangle-launch",
  },
];
