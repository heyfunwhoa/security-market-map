import type { CatalogEvent, Claim, Product, Source, Vendor } from "../schema";

// SACR identity-access names that had no catalog record, 2026-12-08: P0 Security, Linx Security,
// ObserveID, Permiso Security (now Okta) and Reco. Research candidates only.
// Each vendor is split into the product lines it names on its own site. Packaging is not public for
// most of them, so a product record here means "named product or module", not a confirmed SKU.
// Every cited page was loaded in full on the check date; Okta's own release is the source for the Permiso deal.
// Vendor-published claims only. Customer metrics, testimonials and analyst mentions are not adopted.
// Sharing a SACR group does not make these direct competitors. No relationships are added.
// Naming trap: Permiso's research group is called "P0 Labs"; it is unrelated to P0 Security.
// See docs/market-research/sacr-identity-gap-batch-2026-12.md.

const CHECKED = "2026-12-08";
const DOC = "See docs/market-research/sacr-identity-gap-batch-2026-12.md.";

export const sacrIdentityGapVendors: Vendor[] = [
  {
    id: "p0-security",
    slug: "p0-security",
    name: "P0 Security",
    formerNames: [],
    website: "https://p0.dev/",
    positioning:
      "Just-in-time privileged access vendor now leading with runtime access control for AI agents. The Runtime Access platform names Access Management, Privilege Governance, Policy Studio and Inventory modules and applies one authorization model to users, machines and agents: discover identities and access paths, authorize each action at runtime with JIT privilege, deny or review, and log the full action chain.",
    primaryCategoryIds: ["pam", "agent-identity"],
    adjacentCategoryIds: ["iga", "agentic-runtime", "nhi"],
    identityScopes: ["human", "nhi", "agent"],
    verificationStatus: "research_candidate",
    openQuestions: [
      "Are Access Management and Privilege Governance sold separately, or only inside the Runtime Access platform?",
      "Which agent platforms and target systems can P0 enforce on today, and through what control point?",
      "Not to be confused with P0 Labs, Permiso's research group.",
    ],
  },
  {
    id: "linx-security",
    slug: "linx-security",
    name: "Linx Security",
    formerNames: [],
    website: "https://www.linx.security/",
    positioning:
      "AI-native identity governance and security platform built on one Identity Graph for humans, NHIs and AI agents. Its solution pages name five lines: Modern IGA, Identity Security Posture Management, Just-in-Time Access, Identity Lifecycle Management, and Agentic Identity Governance (agent inventory, Shadow AI Detection, Autopilot drift monitoring and the Linx MCP Gateway). It says it can run alongside an existing IGA product.",
    primaryCategoryIds: ["iga", "nhi"],
    adjacentCategoryIds: ["itdr", "pam", "agent-identity"],
    identityScopes: ["human", "nhi", "agent"],
    verificationStatus: "research_candidate",
    openQuestions: [
      "Are the five solution lines priced separately or as one platform?",
      "Which systems does Linx provision into and remediate in directly? The posture page says risk is removed, not ticketed.",
      "Which third-party MCP gateways can enforce Linx policy?",
    ],
  },
  {
    id: "observeid",
    slug: "observeid",
    name: "ObserveID",
    formerNames: [],
    website: "https://observeid.com/",
    positioning:
      "Converged identity security platform. The platform page names IAM, IGA, PAM and Identity Visibility and Intelligence (IVIP) modules on one cloud-native, microservices architecture with 250+ prebuilt connectors, plus a separate NHI Governance page, an AI identity assistant (OBI), Enterprise and Standard Mid-Market editions and an all-in-one pricing model.",
    primaryCategoryIds: ["iga"],
    adjacentCategoryIds: ["pam", "itdr", "ciem", "workforce-identity", "nhi"],
    identityScopes: ["human", "nhi", "agent"],
    verificationStatus: "research_candidate",
    openQuestions: [
      "Which of IAM, IGA, PAM and IVIP are native modules and which depend on integrations?",
      "The homepage lists both 500+ and 250+ integrations; the platform page says 250+ prebuilt connectors. Which applies?",
      "What governance does it apply to machine and AI identities beyond discovery and classification?",
    ],
  },
  {
    id: "permiso",
    slug: "permiso",
    name: "Permiso Security",
    formerNames: [],
    website: "https://permiso.io/",
    positioning:
      'Identity threat detection and response vendor, now part of Okta and branded "Permiso by Okta" on its product pages. The Universal Identity Graph links human, non-human and AI identities to their credentials and runtime actions. Named lines: Discover (free identity inventory), Protect (posture), Defend (ITDR), a Risk Score Engine, AI Security (agent discovery, runtime attribution and kill switches) and SandyClaw (sandbox for agent skills). Okta announced the acquisition on 30 Jul 2026 and closed it on 26 Aug 2026.',
    primaryCategoryIds: ["itdr"],
    adjacentCategoryIds: ["nhi", "agent-identity", "agentic-runtime"],
    identityScopes: ["human", "nhi", "agent"],
    verificationStatus: "research_candidate",
    openQuestions: [
      "Okta says it is unifying ITDR and identity posture into a single security offering. Can a new buyer still buy Permiso standalone, and under what SKU?",
      "Is the account an Okta Workforce customer? That likely decides how Permiso capabilities are bought.",
      "Is SandyClaw sold separately from the platform?",
    ],
    facts: [
      {
        label: "Ownership",
        value: "Okta; acquisition announced 30 Jul 2026, closed 26 Aug 2026",
        sourceId: "src-sacr-gap-okta-permiso",
      },
    ],
  },
  {
    id: "reco",
    slug: "reco",
    name: "Reco",
    formerNames: [],
    website: "https://www.reco.ai/",
    positioning:
      "SaaS security vendor now leading with AI agent security. Built on the Reco Graph, Reco Library (security integrations) and Reco Factory (integrations built in hours). Agent lines: Agent Runtime, Agent Governance and Agent Security. SaaS lines on the platform page: Application Discovery, Identity and Access Governance, Data Exposure Management and Identity Threat Detection and Response.",
    primaryCategoryIds: ["sspm", "agentic-runtime"],
    adjacentCategoryIds: [
      "agent-identity",
      "shadow-ai-discovery",
      "nhi",
      "itdr",
    ],
    identityScopes: ["human", "nhi", "agent"],
    verificationStatus: "research_candidate",
    openQuestions: [
      "Where does the inline Agent Runtime sit (API, browser, proxy, platform hook), and which agent platforms can it block on?",
      "Are the agent lines sold separately from the SaaS security lines, and to the same buyer?",
    ],
  },
];

type ProductSeed = Omit<Product, "identityScopes"> & {
  identityScopes?: Product["identityScopes"];
};
const product = (p: ProductSeed): Product => ({
  identityScopes: ["human", "nhi", "agent"],
  ...p,
});

export const sacrIdentityGapProducts: Product[] = [
  // P0 Security
  product({
    id: "p0-runtime-access",
    slug: "p0-runtime-access",
    vendorId: "p0-security",
    name: "P0 Runtime Access platform",
    positioning:
      "Authorization control plane for users, machines and AI agents. For agents it keeps the originator-to-agent relationship so policy covers the full action chain; it evaluates each action at runtime (allow, review or block), grants task-scoped JIT privilege and logs originator, agent, identity, action, resource, decision and outcome. Includes Policy Studio and Inventory.",
    primaryCategoryIds: ["agent-identity", "pam"],
    adjacentCategoryIds: ["agentic-runtime"],
    deployment: ["saas"],
    availability: "generally_available",
    availabilityNote:
      "Platform page names Access Management, Privilege Governance, Policy Studio, Inventory and Integrations. Integrations are listed for agentic platforms, cloud, code, datastores and servers. Pricing not published.",
    officialUrl: "https://p0.dev/technology/runtime-access-platform/",
    useCaseIds: ["uc-agent", "uc-jit"],
  }),
  product({
    id: "p0-access-management",
    slug: "p0-access-management",
    vendorId: "p0-security",
    name: "P0 Access Management",
    positioning:
      "Automated request, approval, provisioning and removal of scoped just-in-time privilege through the workflows users already use (Slack, CLI), with SSH and RDP access and on-call or breakglass use cases. Positioned to extend existing PAM investments to cloud, SaaS and hybrid environments.",
    primaryCategoryIds: ["pam"],
    adjacentCategoryIds: ["iga"],
    deployment: ["saas"],
    identityScopes: ["human", "nhi"],
    availability: "generally_available",
    availabilityNote:
      "Module of the Runtime Access platform; separate packaging not confirmed.",
    officialUrl: "https://p0.dev/technology/runtime-access-platform/",
    useCaseIds: ["uc-jit"],
  }),
  product({
    id: "p0-privilege-governance",
    slug: "p0-privilege-governance",
    vendorId: "p0-security",
    name: "P0 Privilege Governance",
    positioning:
      "Zero Standing Privilege model: continuous evaluation of entitlements against least privilege with risk-ranked remediation, conversion of standing access policies into just-in-time runtime policies, and short-lived grants across human, machine and AI agent identities. Also covers audit readiness and NHI lifecycle management use cases.",
    primaryCategoryIds: ["pam", "iga"],
    adjacentCategoryIds: ["ciem", "nhi"],
    deployment: ["saas"],
    availability: "generally_available",
    availabilityNote:
      "Module of the Runtime Access platform; separate packaging not confirmed.",
    officialUrl:
      "https://p0.dev/outcomes/use-cases/privilege-governance/zero-standing-privilege/",
    useCaseIds: ["uc-jit", "uc-ispm"],
  }),
  // Linx Security
  product({
    id: "linx-iga",
    slug: "linx-iga",
    vendorId: "linx-security",
    name: "Linx Modern IGA",
    positioning:
      "Identity governance on the Linx Identity Graph: AI-tailored RBAC, ABAC and JIT models, risk-centric certifications with AI recommendations and one-click remediation, automated least-privilege enforcement, and the same reviews applied to service accounts, bots and AI agents. Pitched as live in weeks without heavy professional services.",
    primaryCategoryIds: ["iga"],
    adjacentCategoryIds: ["nhi", "agent-identity"],
    deployment: ["saas"],
    availability: "generally_available",
    availabilityNote:
      "One of five solution lines on the Linx platform; packaging and pricing not published.",
    officialUrl:
      "https://www.linx.security/solutions/modern-identity-governance-and-administration",
    useCaseIds: ["uc-jml"],
  }),
  product({
    id: "linx-ispm",
    slug: "linx-ispm",
    vendorId: "linx-security",
    name: "Linx Identity Security Posture Management",
    positioning:
      "Continuous identity posture across cloud, SaaS, on-premises and home-grown systems: dormant and orphan accounts, excessive privilege, weak authentication, exposed credentials and other identity attack vectors, prioritized by identity context with automated remediation workflows.",
    primaryCategoryIds: ["itdr"],
    adjacentCategoryIds: ["iga", "ciem"],
    deployment: ["saas"],
    availability: "generally_available",
    availabilityNote:
      "One of five solution lines on the Linx platform; packaging and pricing not published.",
    officialUrl:
      "https://www.linx.security/solutions/identity-security-posture-management",
    useCaseIds: ["uc-ispm"],
  }),
  product({
    id: "linx-jit",
    slug: "linx-jit",
    vendorId: "linx-security",
    name: "Linx Just-in-Time Access",
    positioning:
      "Self-service, entitlement-level access requests through Slack, Teams, MCP or a web portal, with risk-evaluated routing and time-bound grants that provision on request and revoke on expiry. AI agents can request access through MCP.",
    primaryCategoryIds: ["pam"],
    adjacentCategoryIds: ["iga", "agent-identity"],
    deployment: ["saas"],
    availability: "generally_available",
    availabilityNote:
      "One of five solution lines on the Linx platform; packaging and pricing not published.",
    officialUrl: "https://www.linx.security/solutions/just-in-time-access",
    useCaseIds: ["uc-jit"],
  }),
  product({
    id: "linx-lifecycle",
    slug: "linx-lifecycle",
    vendorId: "linx-security",
    name: "Linx Identity Lifecycle Management",
    positioning:
      "Joiner, mover and leaver automation: workflows built from a plain-language description, entitlement adjustment on role change, and offboarding that revokes access across connected systems, deactivates credentials and reassigns ownership of the leaver's agents and service accounts.",
    primaryCategoryIds: ["iga"],
    adjacentCategoryIds: ["nhi"],
    deployment: ["saas"],
    availability: "generally_available",
    availabilityNote:
      "One of five solution lines on the Linx platform; packaging and pricing not published.",
    officialUrl:
      "https://www.linx.security/solutions/identity-lifecycle-management",
    useCaseIds: ["uc-jml"],
  }),
  product({
    id: "linx-agentic-governance",
    slug: "linx-agentic-governance",
    vendorId: "linx-security",
    name: "Linx Agentic Identity Governance",
    positioning:
      "AI agent inventory mapped to owners, users, access, model and tools; Shadow AI Detection on endpoints, CI/CD, SaaS and cloud platforms; Linx Autopilot monitoring for permission drift; and runtime policy on agent tool calls through the Linx MCP Gateway or a gateway the customer already runs.",
    primaryCategoryIds: ["agent-identity", "nhi"],
    adjacentCategoryIds: [
      "shadow-ai-discovery",
      "mcp-security",
      "agentic-runtime",
    ],
    deployment: ["saas"],
    availability: "generally_available",
    availabilityNote:
      "One of five solution lines on the Linx platform; packaging and pricing not published. Supported third-party gateways not listed.",
    officialUrl:
      "https://www.linx.security/solutions/agentic-identity-governance",
    useCaseIds: ["uc-agent", "uc-nhi"],
  }),
  // ObserveID
  product({
    id: "observeid-platform",
    slug: "observeid-platform",
    vendorId: "observeid",
    name: "ObserveID converged identity platform",
    positioning:
      "One platform with IAM, IGA, PAM and IVIP modules: automatic discovery of identities, roles and entitlements through 250+ prebuilt connectors, low-code policy and role setup, AI-assisted access reviews and role mining, and audit-ready compliance reports. Includes the OBI AI identity assistant.",
    primaryCategoryIds: ["iga"],
    adjacentCategoryIds: ["pam", "itdr", "ciem", "workforce-identity"],
    deployment: ["saas", "self_hosted"],
    availability: "generally_available",
    availabilityNote:
      "Homepage says on-premises or cloud. Site lists Enterprise Hub and Standard Mid-Market editions, an all-in-one pricing model with unlimited workflows, and a 5-5-5 offer (5 apps in 5 weeks for $5K) as a promotion. Full price list not published.",
    officialUrl: "https://observeid.com/platform/",
    useCaseIds: ["uc-jml", "uc-ispm"],
  }),
  product({
    id: "observeid-nhi-governance",
    slug: "observeid-nhi-governance",
    vendorId: "observeid",
    name: "ObserveID NHI Governance",
    positioning:
      "Discovery, classification and governance of non-human identities, from service accounts and API keys to agentic AI workloads, with NHI lifecycle control.",
    primaryCategoryIds: ["nhi"],
    adjacentCategoryIds: ["iga", "agent-identity"],
    deployment: ["saas", "self_hosted"],
    identityScopes: ["nhi", "agent"],
    availability: "generally_available",
    availabilityNote:
      "Wording taken from the NHI page's own description; the body did not render for extraction. Whether it is a separate module or part of the platform price is not stated.",
    officialUrl: "https://observeid.com/nhi/",
    useCaseIds: ["uc-nhi"],
  }),
  // Permiso (Okta)
  product({
    id: "permiso-platform",
    slug: "permiso-platform",
    vendorId: "permiso",
    name: "Permiso Protect and Defend",
    positioning:
      "Posture and detection on the Universal Identity Graph. Protect: inventory and exposure risk, threat-driven exposure analysis from 1,500+ P0 Labs detection signals, identity attack paths, MFA gaps, key and password age, excess privileges and zombie accounts. Defend: ITDR for account takeover, data theft and insider risk across IdPs, IaaS, PaaS and SaaS (for example AWS, Azure, GCP, GitHub, Slack, Salesforce, Snowflake), with watchlists.",
    primaryCategoryIds: ["itdr"],
    adjacentCategoryIds: ["nhi", "ciem"],
    deployment: ["saas"],
    availability: "limited",
    availabilityNote:
      'Okta closed the acquisition on 26 Aug 2026 and says it is unifying ITDR and identity posture into a single security offering. Product pages now carry a "joined Okta" banner and the "Permiso by Okta" brand. Standalone purchase for a new buyer not confirmed.',
    officialUrl:
      "https://permiso.io/identity-threat-detection-and-response-solution",
    useCaseIds: ["uc-itdr", "uc-ispm"],
  }),
  product({
    id: "permiso-discover",
    slug: "permiso-discover",
    vendorId: "permiso",
    name: "Permiso Discover",
    positioning:
      "Free identity inventory and visibility tool for human, non-human and AI identities, positioned as the entry point to the full platform.",
    primaryCategoryIds: ["itdr"],
    adjacentCategoryIds: ["nhi"],
    deployment: ["saas"],
    availability: "generally_available",
    availabilityNote:
      "Page offers sign-up with no sales pitch and an instant platform tour; the page's own description calls it a free tool. Limits not published. Status after the Okta integration not confirmed.",
    officialUrl: "https://permiso.io/discover",
    useCaseIds: ["uc-ispm", "uc-nhi"],
  }),
  product({
    id: "permiso-ai-security",
    slug: "permiso-ai-security",
    vendorId: "permiso",
    name: "Permiso AI Security",
    positioning:
      "Agent discovery in Lambda functions, containers, VMs, code repositories and model endpoints, tying each agent to the identity that deployed it; runtime attribution of every run, tool call, MCP invocation and downstream request to a human, non-human or AI identity; P0 Labs detections for LLM-jacking, prompt injection and malicious skills; and enforcement including kill switches.",
    primaryCategoryIds: ["agentic-runtime", "itdr"],
    adjacentCategoryIds: ["agent-identity", "shadow-ai-discovery"],
    deployment: ["saas"],
    identityScopes: ["agent", "nhi", "human"],
    availability: "generally_available",
    availabilityNote:
      "Packaging relative to Protect and Defend not stated. Status after the Okta integration not confirmed.",
    officialUrl: "https://permiso.io/ai-security",
    useCaseIds: ["uc-agent", "uc-itdr"],
  }),
  product({
    id: "permiso-sandyclaw",
    slug: "permiso-sandyclaw",
    vendorId: "permiso",
    name: "SandyClaw",
    positioning:
      "Sandbox that runs each AI agent skill in a controlled environment before it reaches production, recording every action, tool call and downstream request to catch malicious or risky skills.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["software-supply-chain", "ai-application-security"],
    deployment: ["saas"],
    identityScopes: ["agent"],
    availability: "generally_available",
    availabilityNote:
      "Has its own site (sandyclaw.permiso.io), which was not checked. Okta's acquisition release names it as a capability Okta customers will get.",
    officialUrl: "https://permiso.io/ai-security",
    useCaseIds: ["uc-agent"],
  }),
  // Reco
  product({
    id: "reco-agent-security",
    slug: "reco-agent-security",
    vendorId: "reco",
    name: "Reco agent security (Runtime, Governance, Security)",
    positioning:
      "Agent Runtime evaluates prompts, tool calls and actions inline against Reco Graph identity context, with policies, prompt defense and tool-call controls. Agent Governance maps every agent, app and connection across the third-party ecosystem. Agent Security scopes permissions, revokes stale access and gives each agent an owner and lifecycle.",
    primaryCategoryIds: ["agentic-runtime", "agent-identity"],
    adjacentCategoryIds: ["shadow-ai-discovery", "sspm"],
    deployment: ["saas"],
    availability: "generally_available",
    availabilityNote:
      "Homepage lists 22 agent platforms, 290+ app integrations and 48 hours to full deployment (vendor figures) and offers a free two-day Agent360 assessment. Pricing not published.",
    officialUrl: "https://www.reco.ai/platform",
    useCaseIds: ["uc-agent"],
  }),
  product({
    id: "reco-saas-security",
    slug: "reco-saas-security",
    vendorId: "reco",
    name: "Reco SaaS security",
    positioning:
      "SaaS security lines named on the platform page: Application Discovery (shadow SaaS and unsanctioned apps), Identity and Access Governance, Data Exposure Management and Identity Threat Detection and Response, on the same Reco Graph, Library and Factory integrations.",
    primaryCategoryIds: ["sspm"],
    adjacentCategoryIds: ["itdr", "data-access-governance", "iga"],
    deployment: ["saas"],
    availability: "generally_available",
    availabilityNote:
      "Modules named in the platform page navigation; individual module pages were not checked. Pricing not published.",
    officialUrl: "https://www.reco.ai/platform",
    useCaseIds: ["uc-ispm", "uc-itdr"],
  }),
];

type SourceSeed = {
  id: string;
  title: string;
  url: string;
  publisher: string;
  sourceType: Source["sourceType"];
  publishedAt: string | null;
  retrievedAt?: string;
  excerpt: string;
};

const seeds: SourceSeed[] = [
  // P0
  {
    id: "src-sacr-gap-p0-home",
    title: "Runtime Access Control for AI Agents - P0 Security",
    url: "https://p0.dev/",
    publisher: "P0 Security",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Runtime access control for AI: discover identities, agents and risky access paths; authorize each action by who is behind it; grant JIT privilege, deny or require human approval; trace the full action chain.",
  },
  {
    id: "src-sacr-gap-p0-platform",
    title: "Runtime Access platform - P0 Security",
    url: "https://p0.dev/technology/runtime-access-platform/",
    publisher: "P0 Security",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "One authorization control plane for people, machines and agents; modules Access Management, Privilege Governance, Policy Studio, Inventory and Integrations; JIT through Slack or CLI; extends existing PAM; full action-chain audit.",
  },
  {
    id: "src-sacr-gap-p0-zsp",
    title: "Zero Standing Privilege - P0 Security",
    url: "https://p0.dev/outcomes/use-cases/privilege-governance/zero-standing-privilege/",
    publisher: "P0 Security",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Privilege governance module: posture assessment against least privilege, risk-ranked remediation, conversion of standing policies into JIT runtime policies, short-lived grants for human, machine and AI identities.",
  },
  // Linx
  {
    id: "src-sacr-gap-linx-home",
    title: "AI-Native Identity Security Platform | Linx",
    url: "https://www.linx.security/",
    publisher: "Linx Security",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "One context graph for humans, NHIs and AI agents. Modern IGA, ISPM, just-in-time access, identity lifecycle management, and non-human and agentic identity governance; deploy alone or alongside existing IGA.",
  },
  {
    id: "src-sacr-gap-linx-iga",
    title: "Modern Identity Governance Solutions (IGA) | Linx",
    url: "https://www.linx.security/solutions/modern-identity-governance-and-administration",
    publisher: "Linx Security",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Identity Graph with AI-tailored RBAC, ABAC and JIT; risk-centric certifications with one-click in-platform remediation; reviews extended to service accounts, bots and AI agents; IGA and ISPM in one platform.",
  },
  {
    id: "src-sacr-gap-linx-ispm",
    title: "Identity Security Posture Management Tools | Linx",
    url: "https://www.linx.security/solutions/identity-security-posture-management",
    publisher: "Linx Security",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Detects dormant accounts, excessive privileges, weak authentication, orphan accounts and exposed credentials across cloud, SaaS, on-prem and home-grown systems; automated remediation: risk removed, not ticketed.",
  },
  {
    id: "src-sacr-gap-linx-jit",
    title: "Just-in-Time (JIT) Access Solution | Linx",
    url: "https://www.linx.security/solutions/just-in-time-access",
    publisher: "Linx Security",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Requests via Slack, Teams, MCP or a web portal, routed to the right review; entitlement-level access; time-bound grants that provision on request and revoke on expiry; AI agents can request through MCP.",
  },
  {
    id: "src-sacr-gap-linx-ilm",
    title: "Identity Lifecycle Management Solution | Linx",
    url: "https://www.linx.security/solutions/identity-lifecycle-management",
    publisher: "Linx Security",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Joiner, mover and leaver workflows; entitlement changes on role moves; offboarding revokes access across connected systems and reassigns ownership of the leaver's agents and service accounts.",
  },
  {
    id: "src-sacr-gap-linx-agentic",
    title: "Agentic AI Identity Security & Governance | Linx",
    url: "https://www.linx.security/solutions/agentic-identity-governance",
    publisher: "Linx Security",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Agent inventory mapped to owners, users and access; Shadow AI Detection on endpoints, CI/CD, SaaS and cloud; Linx Autopilot drift monitoring; runtime policy on tool calls via the Linx MCP Gateway or an existing gateway.",
  },
  // ObserveID
  {
    id: "src-sacr-gap-observeid-home",
    title: "ObserveID - AI-Enabled Converged Identity Security Platform",
    url: "https://observeid.com/",
    publisher: "ObserveID",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Converged identity platform: visibility, intelligence, governance, lifecycle management, privileged access and threat protection for human, machine and AI identities; AI-assisted access reviews and role mining; on-premises or cloud.",
  },
  {
    id: "src-sacr-gap-observeid-platform",
    title: "ObserveID Platform | Unified IAM, PAM, IGA, ITDR & CIEM Security",
    url: "https://observeid.com/platform/",
    publisher: "ObserveID",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Core modules IAM, IGA, PAM and IVIP; cloud-native microservices; 250+ prebuilt connectors; automatic discovery of identities, roles and entitlements; low-code policy setup; OBI AI identity assistant; Enterprise and Mid-Market editions.",
  },
  {
    id: "src-sacr-gap-observeid-nhi",
    title:
      "Non-Human Identity (NHI) Security: Types, Risks, and Best Practices - ObserveID",
    url: "https://www.observeid.com/non-human-identity",
    publisher: "ObserveID",
    sourceType: "vendor_marketing",
    publishedAt: "2026-07-24",
    excerpt:
      "Closing product section: continuous NHI discovery across cloud IAM, directories, SaaS and OAuth grants, Kubernetes, secrets stores and pipelines; each credential correlated to its identity and a named human owner; usage-based permission analysis; behavioral baselines for NHIs and AI agents.",
  },
  // Permiso
  {
    id: "src-sacr-gap-permiso-home",
    title:
      "Permiso — Detect and protect against human and non-human identity threats in real-time",
    url: "https://permiso.io/",
    publisher: "Permiso Security",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Universal Identity Graph links human, non-human and AI identities to credentials and runtime actions; Permiso Discover, Protect and Defend; ITDR for account takeover, credential compromise and insider threat.",
  },
  {
    id: "src-sacr-gap-permiso-discover",
    title:
      "Permiso Discover - Identity Inventory, Classification and Visibility",
    url: "https://permiso.io/discover",
    publisher: "Permiso Security",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Identity inventory and visibility tool for human, non-human and AI identities, offered with sign-up and an instant platform tour; page carries a banner that Permiso has joined Okta and the Permiso by Okta brand.",
  },
  {
    id: "src-sacr-gap-permiso-protect",
    title:
      "Human and Non-Human Identity Inventory, Risk Posture and Governance | Permiso",
    url: "https://permiso.io/identity-inventory-and-posture-solution",
    publisher: "Permiso Security",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Inventory and exposure risk; 1,500+ P0 Labs detection signals for threat-informed posture; identity attack paths; MFA gaps, password and key age; excess privileges; removal of zombie accounts including vendors.",
  },
  {
    id: "src-sacr-gap-permiso-defend",
    title:
      "Identity Threat Detection and Response (ITDR) for Human and Non-Human Identities | Permiso",
    url: "https://permiso.io/identity-threat-detection-and-response-solution",
    publisher: "Permiso Security",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Permiso markets ITDR for human and non-human identities, detecting account takeover, data theft and insider risk (with watchlists) across identity providers, IaaS, PaaS and SaaS environments such as AWS, Azure, GCP, GitHub, Slack, Salesforce and Snowflake.",
    retrievedAt: "2026-12-12",
  },
  {
    id: "src-sacr-gap-permiso-ai",
    title: "Secure Every AI Agent, Skill, and Action | Permiso",
    url: "https://permiso.io/ai-security",
    publisher: "Permiso Security",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Agent discovery in Lambda, containers, VMs, repos and model endpoints; runtime attribution of runs, tool calls and MCP invocations to identities; P0 Labs detections; SandyClaw skill sandbox; kill switches.",
  },
  {
    id: "src-sacr-gap-okta-permiso",
    title: "Okta acquires Permiso Security",
    url: "https://www.okta.com/newsroom/press-releases/okta-signs-definitive-agreement-to-acquire-permiso-security/",
    publisher: "Okta",
    sourceType: "press_release",
    publishedAt: "2026-07-30",
    excerpt:
      "Okta signed a definitive agreement to acquire Permiso Security on 30 Jul 2026; an update dated 26 Aug 2026 says the acquisition closed. Okta plans to unify identity threat detection and posture management into one offering.",
  },
  // Reco
  {
    id: "src-sacr-gap-reco-home",
    title: "AI Agent Security Platform | Reco",
    url: "https://www.reco.ai/",
    publisher: "Reco",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Identity-aware agent runtime using the Reco Graph to evaluate prompts, tool calls and actions inline; a live map of agents, apps and connections; scope permissions, revoke stale access and give each agent an owner and lifecycle.",
  },
  {
    id: "src-sacr-gap-reco-platform",
    title: "Reco Platform: Secure Every App, Identity, and AI Agent",
    url: "https://www.reco.ai/platform",
    publisher: "Reco",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Reco Graph, Library and Factory; Agent Runtime, Agent Security and Agent Governance; SaaS lines Application Discovery, Identity and Access Governance, Data Exposure Management and ITDR; MCP support; SOC 2, ISO 27001.",
  },
];

export const sacrIdentityGapSources: Source[] = seeds.map((seed) => ({
  id: seed.id,
  title: seed.title,
  url: seed.url,
  canonicalUrl: seed.url,
  publisher: seed.publisher,
  sourceType: seed.sourceType,
  publishedAt: seed.publishedAt,
  retrievedAt: seed.retrievedAt ?? CHECKED,
  volatility: seed.sourceType === "press_release" ? "stable" : "fast",
  excerpt: seed.excerpt,
}));

type ClaimSeed = {
  id: string;
  subjectType: "vendor" | "product";
  subjectId: string;
  sourceId: string;
  capabilityId: string | null;
  statement: string;
  confidence: Claim["confidence"];
  notes: string;
};

const claimSeeds: ClaimSeed[] = [
  // P0 Runtime Access
  {
    id: "claim-p0-agent-decision",
    subjectType: "product",
    subjectId: "p0-runtime-access",
    sourceId: "src-sacr-gap-p0-platform",
    capabilityId: "cap-agent-decision",
    statement:
      "P0's platform page says it evaluates each requested agent action using the originator, the agent, the task, the action and the resource, and can allow, review or block sensitive actions at runtime.",
    confidence: "medium",
    notes:
      "Control point (SDK, API, proxy) per target is not described on the page.",
  },
  {
    id: "claim-p0-agent-inventory",
    subjectType: "product",
    subjectId: "p0-runtime-access",
    sourceId: "src-sacr-gap-p0-platform",
    capabilityId: "cap-agent-inventory",
    statement:
      "P0's platform page says it finds all AI agents, including shadow agents, the identities they use, the tools and systems they can reach and the privileges available to them.",
    confidence: "low",
    notes:
      "The page does not say each agent is assigned a human owner or sponsor, which this cell also expects.",
  },
  {
    id: "claim-p0-audit-chain",
    subjectType: "product",
    subjectId: "p0-runtime-access",
    sourceId: "src-sacr-gap-p0-platform",
    capabilityId: null,
    statement:
      "P0's platform page says the audit trail connects the person or system that initiated a task, any agents involved, the identity used, the action, the target resource, the policy decision and the outcome.",
    confidence: "medium",
    notes: "Audit retention and export are not described.",
  },
  // P0 Access Management
  {
    id: "claim-p0-jit",
    subjectType: "product",
    subjectId: "p0-access-management",
    sourceId: "src-sacr-gap-p0-platform",
    capabilityId: "cap-jit-human",
    statement:
      "P0's platform page describes delivering scoped just-in-time privilege through the workflows users already know, reducing standing access and static credentials, and extending existing PAM investments to cloud, SaaS and hybrid environments.",
    confidence: "medium",
    notes:
      "A customer quote on the page mentions Slack and CLI; the quote's metrics are not adopted. Target systems are on the integrations pages, which were not checked.",
  },
  {
    id: "claim-p0-access-request",
    subjectType: "product",
    subjectId: "p0-access-management",
    sourceId: "src-sacr-gap-p0-platform",
    capabilityId: "cap-access-request",
    statement:
      "P0's platform page says the product automates how access is requested, approved, provisioned and removed, and removes privilege when the work is done.",
    confidence: "medium",
    notes:
      "Same section as the JIT claim; recorded on the request cell as well.",
  },
  // P0 Privilege Governance
  {
    id: "claim-p0-zsp",
    subjectType: "product",
    subjectId: "p0-privilege-governance",
    sourceId: "src-sacr-gap-p0-zsp",
    capabilityId: "cap-entitlement-visibility",
    statement:
      "P0's Zero Standing Privilege page says the privilege governance module continuously evaluates entitlements against least-privilege standards and surfaces risk-ranked remediation recommendations for over-privileged identities.",
    confidence: "medium",
    notes:
      "Indirect cloud permission paths are not explicitly described, so confidence stays medium.",
  },
  {
    id: "claim-p0-policy-conversion",
    subjectType: "product",
    subjectId: "p0-privilege-governance",
    sourceId: "src-sacr-gap-p0-zsp",
    capabilityId: null,
    statement:
      "P0's Zero Standing Privilege page says P0 converts standing access policies into just-in-time runtime policies without manual rebuilding, replacing persistent access with short-lived grants for human, machine and AI agent identities.",
    confidence: "medium",
    notes: "Breach statistics on the page are not adopted.",
  },
  // Linx IGA
  {
    id: "claim-linx-access-reviews",
    subjectType: "product",
    subjectId: "linx-iga",
    sourceId: "src-sacr-gap-linx-iga",
    capabilityId: "cap-certification",
    statement:
      "Linx's IGA page describes certifications with deep context, AI-powered recommendations, built-in automation and one-click in-platform remediation.",
    confidence: "medium",
    notes:
      "Which target systems support in-platform remediation is not listed.",
  },
  {
    id: "claim-linx-graph",
    subjectType: "product",
    subjectId: "linx-iga",
    sourceId: "src-sacr-gap-linx-iga",
    capabilityId: "cap-ispm-correlation",
    statement:
      "Linx's IGA page says every identity, entitlement and access relationship is mapped and modeled automatically to its Identity Graph, with RBAC, ABAC and JIT tailored to the environment with AI.",
    confidence: "medium",
    notes: "Connector list not checked.",
  },
  {
    id: "claim-linx-nhi-reviews",
    subjectType: "product",
    subjectId: "linx-iga",
    sourceId: "src-sacr-gap-linx-iga",
    capabilityId: null,
    statement:
      "Linx's IGA page says it discovers, classifies and continuously monitors service accounts, bots and AI agents alongside human accounts, applying the same access reviews and least-privilege enforcement.",
    confidence: "medium",
    notes:
      "The FAQ also says deployment does not need a lengthy professional-services engagement (vendor claim).",
  },
  // Linx ISPM
  {
    id: "claim-linx-posture",
    subjectType: "product",
    subjectId: "linx-ispm",
    sourceId: "src-sacr-gap-linx-ispm",
    capabilityId: "cap-ispm-hygiene",
    statement:
      "Linx's ISPM page says it detects dormant accounts, excessive privileges, weak authentication, orphan accounts, exposed credentials and hidden identity attack vectors, and automatically remediates identity risks with identity-centric workflows.",
    confidence: "medium",
    notes:
      "The page's phrase is 'risk removed, not ticketed'. Customer quote on the page is not adopted.",
  },
  {
    id: "claim-linx-mfa",
    subjectType: "product",
    subjectId: "linx-ispm",
    sourceId: "src-sacr-gap-linx-home",
    capabilityId: "cap-ispm-mfa-coverage",
    statement:
      "Linx's homepage says its posture management surfaces dormant accounts, admin sprawl, SSO bypass and missing MFA.",
    confidence: "medium",
    notes: "Homepage summary of the ISPM line.",
  },
  // Linx JIT
  {
    id: "claim-linx-jit",
    subjectType: "product",
    subjectId: "linx-jit",
    sourceId: "src-sacr-gap-linx-jit",
    capabilityId: "cap-jit-human",
    statement:
      "Linx's JIT page says it replaces persistent elevated access with time-bound, policy-driven entitlements that provision on request and revoke automatically on expiry.",
    confidence: "medium",
    notes: "Target systems for JIT grants are not listed.",
  },
  {
    id: "claim-linx-access-request",
    subjectType: "product",
    subjectId: "linx-jit",
    sourceId: "src-sacr-gap-linx-jit",
    capabilityId: "cap-access-request",
    statement:
      "Linx's JIT page says users can request access through Slack, Teams, MCP or a web portal, each request is routed to the right review, and AI agents can also request access through MCP.",
    confidence: "medium",
    notes:
      "Agent requests through MCP are a vendor statement; supported agents not listed.",
  },
  // Linx Lifecycle
  {
    id: "claim-linx-jml",
    subjectType: "product",
    subjectId: "linx-lifecycle",
    sourceId: "src-sacr-gap-linx-ilm",
    capabilityId: "cap-jml",
    statement:
      "Linx's lifecycle page says it adjusts entitlements automatically when someone changes roles and, on departure, revokes access across every connected system, deactivates credentials and reassigns ownership of the agents and service accounts the leaver owned.",
    confidence: "medium",
    notes: "Customer quote with an application count is not adopted.",
  },
  // Linx Agentic
  {
    id: "claim-linx-agent-inventory",
    subjectType: "product",
    subjectId: "linx-agentic-governance",
    sourceId: "src-sacr-gap-linx-agentic",
    capabilityId: "cap-agent-inventory",
    statement:
      "Linx's agentic governance page says it discovers AI agents across the environment and maps them to owners, users and access, and that Shadow AI Detection finds agents on endpoints, in CI/CD pipelines, in SaaS apps and on cloud platforms and ties each to an owner.",
    confidence: "medium",
    notes: "Discovery method per surface not described.",
  },
  {
    id: "claim-linx-mcp-gateway",
    subjectType: "product",
    subjectId: "linx-agentic-governance",
    sourceId: "src-sacr-gap-linx-agentic",
    capabilityId: "cap-mcp-enforce",
    statement:
      "Linx's agentic governance page says it enforces context-driven policies over AI agent tool calls at runtime through the Linx MCP Gateway or the gateway a customer already runs.",
    confidence: "low",
    notes:
      "Supported third-party gateways are not named; treat as a stated option until an integration is documented.",
  },
  {
    id: "claim-linx-nhi-owner",
    subjectType: "product",
    subjectId: "linx-agentic-governance",
    sourceId: "src-sacr-gap-linx-home",
    capabilityId: "cap-nhi-ownership",
    statement:
      "Linx's homepage says it discovers and governs service accounts, API keys, bots and AI agents in one graph, tying every non-human identity to an owner, purpose and full audit trail.",
    confidence: "medium",
    notes:
      "Owner attribution method not stated. The homepage labels this line Non-Human and Agentic Identity Governance.",
  },
  // ObserveID
  {
    id: "claim-observeid-modules",
    subjectType: "product",
    subjectId: "observeid-platform",
    sourceId: "src-sacr-gap-observeid-platform",
    capabilityId: null,
    statement:
      "ObserveID's platform page names IAM, IGA, PAM and IVIP as core modules and describes 250+ prebuilt connectors, automatic detection of identities, roles and entitlements, low-code policy and role setup, and audit-ready compliance reports.",
    confidence: "medium",
    notes:
      "Module depth not checked. The homepage elsewhere says 500+ integrations.",
  },
  {
    id: "claim-observeid-converged",
    subjectType: "product",
    subjectId: "observeid-platform",
    sourceId: "src-sacr-gap-observeid-home",
    capabilityId: null,
    statement:
      "ObserveID's homepage says the platform unifies identity visibility, intelligence, governance, lifecycle management, privileged access and threat protection for human, machine and AI identities, deployable on-premises or in the cloud.",
    confidence: "medium",
    notes:
      "Gartner mentions and customer percentages on the homepage are not adopted.",
  },
  {
    id: "claim-observeid-uar",
    subjectType: "product",
    subjectId: "observeid-platform",
    sourceId: "src-sacr-gap-observeid-home",
    capabilityId: "cap-certification",
    statement:
      "ObserveID's homepage describes automated access reviews and says the product is AI-assisted for user access reviews and role mining.",
    confidence: "medium",
    notes: "Whether a review revokes access directly is not stated.",
  },
  {
    id: "claim-observeid-nhi",
    subjectType: "product",
    subjectId: "observeid-nhi-governance",
    sourceId: "src-sacr-gap-observeid-nhi",
    capabilityId: "cap-nhi-inventory",
    statement:
      "ObserveID's NHI guide says its platform runs continuous discovery across cloud IAM, directories, SaaS integrations and OAuth grants, Kubernetes, secrets stores and pipelines, and correlates each credential, key and token to the identity that uses it and to a named human owner.",
    confidence: "medium",
    notes:
      "Rechecked 2026-12-09 against the full page body (the earlier claim used only the page's meta description). The same section describes usage-based permission analysis and behavioral baselines for NHIs and AI agents. The page is a guide with a product section, not a product data sheet.",
  },
  // Permiso
  {
    id: "claim-permiso-okta-close",
    subjectType: "vendor",
    subjectId: "permiso",
    sourceId: "src-sacr-gap-okta-permiso",
    capabilityId: null,
    statement:
      "Okta's release says it signed a definitive agreement to acquire Permiso Security on 30 Jul 2026, and an update dated 26 Aug 2026 says Okta closed the acquisition.",
    confidence: "high",
    notes:
      "Acquirer's own release. Price not disclosed by Okta; a press report of about $200M is not adopted. Okta says it is unifying ITDR and identity posture management into one offering and names SandyClaw among the capabilities customers will get.",
  },
  {
    id: "claim-permiso-okta-brand",
    subjectType: "vendor",
    subjectId: "permiso",
    sourceId: "src-sacr-gap-permiso-discover",
    capabilityId: null,
    statement:
      'Permiso\'s product pages carry a banner saying Permiso Security has officially joined Okta and use a "Permiso by Okta" logo.',
    confidence: "high",
    notes:
      "Observed on the Discover, Protect, Defend and AI Security pages on the check date.",
  },
  {
    id: "claim-permiso-itdr",
    subjectType: "product",
    subjectId: "permiso-platform",
    sourceId: "src-sacr-gap-permiso-defend",
    capabilityId: "cap-itdr",
    statement:
      "Permiso's ITDR page says it detects account takeover, credential compromise and insider threat by stitching user activity across identity providers, IaaS, PaaS and SaaS, with access and behavioral anomaly detection for environments such as AWS, Azure, GCP, GitHub, Slack and Salesforce.",
    confidence: "medium",
    notes:
      "Okta's release says the platform uses more than 2,500 research-driven signals across 70+ identity partners; the Protect page says 1,500+. Both are vendor figures.",
  },
  {
    id: "claim-permiso-graph",
    subjectType: "product",
    subjectId: "permiso-platform",
    sourceId: "src-sacr-gap-permiso-home",
    capabilityId: "cap-ispm-correlation",
    statement:
      "Permiso's homepage says its Universal Identity Graph connects every identity to the credentials it owns, the machines it creates, the agents it runs and the actions it takes, keeping the chain across authentication boundaries.",
    confidence: "medium",
    notes: "Shared by all Permiso lines; recorded on the platform product.",
  },
  {
    id: "claim-permiso-posture",
    subjectType: "product",
    subjectId: "permiso-platform",
    sourceId: "src-sacr-gap-permiso-protect",
    capabilityId: "cap-ispm-hygiene",
    statement:
      "Permiso's posture page describes reducing excess privileges, removing zombie accounts and identities (including vendors), and visualizing identity attack paths.",
    confidence: "medium",
    notes: "Whether removal is automated or recommended is not stated.",
  },
  {
    id: "claim-permiso-mfa",
    subjectType: "product",
    subjectId: "permiso-platform",
    sourceId: "src-sacr-gap-permiso-protect",
    capabilityId: "cap-ispm-mfa-coverage",
    statement:
      "Permiso's posture page says it shows where MFA isn't being used, monitors the age and rotation of passwords and access keys, and gives insight into the devices identities use.",
    confidence: "medium",
    notes: "Supported identity providers not listed on the page.",
  },
  {
    id: "claim-permiso-nhi",
    subjectType: "product",
    subjectId: "permiso-platform",
    sourceId: "src-sacr-gap-permiso-home",
    capabilityId: "cap-nhi-inventory",
    statement:
      "Permiso's homepage says it inventories every non-human identity, flags overprivileged and stale access, and monitors for compromise.",
    confidence: "medium",
    notes:
      "Owner assignment and decommissioning are not described, so those cells stay empty.",
  },
  {
    id: "claim-permiso-discover",
    subjectType: "product",
    subjectId: "permiso-discover",
    sourceId: "src-sacr-gap-permiso-discover",
    capabilityId: null,
    statement:
      "Permiso's Discover page describes Discover as an identity inventory and visibility tool for human, non-human and AI identities, offered through sign-up with an instant tour of the full platform.",
    confidence: "medium",
    notes:
      "The page's own description calls it a free tool. Usage limits are not published.",
  },
  {
    id: "claim-permiso-agent-discovery",
    subjectType: "product",
    subjectId: "permiso-ai-security",
    sourceId: "src-sacr-gap-permiso-ai",
    capabilityId: "cap-agent-inventory",
    statement:
      "Permiso's AI security page says it finds agents in Lambda functions, containers, VMs, code repositories and behind model endpoints, and ties every discovered agent to the identity that deployed it and the code that defines it.",
    confidence: "medium",
    notes:
      "Ties agents to a deploying identity; a named business owner or sponsor is not described.",
  },
  {
    id: "claim-permiso-agent-attribution",
    subjectType: "product",
    subjectId: "permiso-ai-security",
    sourceId: "src-sacr-gap-permiso-ai",
    capabilityId: null,
    statement:
      "Permiso's AI security page says it ties every agent run, event and tool call, including MCP invocations and downstream API requests, to a specific human, non-human or AI identity in real time, and offers enforcement including kill switches.",
    confidence: "medium",
    notes:
      "This is detection and response, not a pre-request authorization decision, so the per-request decision cell stays empty. A named Autodesk quote is not adopted as a metric.",
  },
  {
    id: "claim-permiso-sandyclaw",
    subjectType: "product",
    subjectId: "permiso-sandyclaw",
    sourceId: "src-sacr-gap-permiso-ai",
    capabilityId: null,
    statement:
      "Permiso's AI security page says SandyClaw runs every agent skill in a controlled sandbox before it touches the environment, recording every action, tool call and downstream request.",
    confidence: "medium",
    notes: "The SandyClaw site itself was not checked.",
  },
  // Reco
  {
    id: "claim-reco-agent-runtime",
    subjectType: "product",
    subjectId: "reco-agent-security",
    sourceId: "src-sacr-gap-reco-home",
    capabilityId: "cap-agent-decision",
    statement:
      "Reco's homepage says Agent Runtime evaluates every prompt, tool call and action against identity context from the Reco Graph and intercepts risky agent behavior in real time, including prompt injections, data leaks and rogue tool calls.",
    confidence: "medium",
    notes:
      "Where the runtime sits and which agent platforms support blocking were not checked.",
  },
  {
    id: "claim-reco-agent-owner",
    subjectType: "product",
    subjectId: "reco-agent-security",
    sourceId: "src-sacr-gap-reco-home",
    capabilityId: "cap-agent-inventory",
    statement:
      "Reco's homepage describes a live map of every agent, app and connection across the third-party ecosystem and actions to scope permissions, revoke stale access and give every agent an owner and a lifecycle.",
    confidence: "medium",
    notes:
      "Coverage centers on agents inside SaaS apps (for example Copilot, Agentforce, Slack assistants); custom-built agents not checked.",
  },
  {
    id: "claim-reco-graph",
    subjectType: "product",
    subjectId: "reco-saas-security",
    sourceId: "src-sacr-gap-reco-platform",
    capabilityId: "cap-ispm-correlation",
    statement:
      "Reco's platform page describes the Reco Graph as a continuously updated knowledge graph showing who is acting (human users, service accounts and AI agents), what each identity can access, the actions behind them and how apps connect.",
    confidence: "medium",
    notes: "Shared by the agent and SaaS lines; recorded on the SaaS product.",
  },
  {
    id: "claim-reco-saas-lines",
    subjectType: "product",
    subjectId: "reco-saas-security",
    sourceId: "src-sacr-gap-reco-platform",
    capabilityId: null,
    statement:
      "Reco's platform page lists Application Discovery, Identity and Access Governance, Data Exposure Management and Identity Threat Detection and Response alongside its agent products, and describes Reco Factory as building new SaaS and agent integrations in hours.",
    confidence: "low",
    notes:
      "Module pages were not checked, so no capability cells are filled from names alone.",
  },
];

export const sacrIdentityGapClaims: Claim[] = claimSeeds.map((seed) => {
  const source = sacrIdentityGapSources.find((s) => s.id === seed.sourceId)!;
  return {
    id: seed.id,
    statement: seed.statement,
    subjectType: seed.subjectType,
    subjectId: seed.subjectId,
    capabilityId: seed.capabilityId,
    polarity: "asserts",
    sourceId: seed.sourceId,
    sourceUrl: source.url,
    sourceType: source.sourceType,
    publishedAt: source.publishedAt,
    observedAt: CHECKED,
    effectiveFrom: null,
    effectiveTo: null,
    confidence: seed.confidence,
    verificationStatus: "vendor_published",
    lastCheckedAt: CHECKED,
    conflictsWith: [],
    notes: `${seed.notes} ${DOC}`,
  };
});

export const sacrIdentityGapEvents: CatalogEvent[] = [
  {
    id: "evt-okta-permiso-intent",
    vendorId: "permiso",
    date: "2026-07-30",
    kind: "acquisition",
    title: "Okta agrees to acquire Permiso",
    summary:
      "Okta signed a definitive agreement and plans to unify ITDR and identity posture management into one offering.",
    sourceId: "src-sacr-gap-okta-permiso",
  },
  {
    id: "evt-okta-permiso-close",
    vendorId: "permiso",
    date: "2026-08-26",
    kind: "acquisition",
    title: "Okta closes the Permiso acquisition",
    summary:
      "Okta's update to its release says the deal closed. Permiso's product pages now use the \"Permiso by Okta\" brand.",
    sourceId: "src-sacr-gap-okta-permiso",
  },
];
