import type { CatalogEvent, Claim, Product, Source, Vendor } from "../schema";

// SACR identity-access names that had no catalog record, 2026-12-08: P0 Security, Linx Security,
// ObserveID, Permiso Security (now Okta) and Reco. Research candidates only.
// Each homepage was loaded in full on the check date; Okta's own release is the source for the Permiso deal.
// Vendor-published claims only. Customer metrics and analyst mentions on these pages are not adopted.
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
      "Just-in-time privileged access vendor now leading with runtime access control for AI agents. The homepage describes discovering identities, agents and risky access paths, authorizing each agent action against the user or machine behind it, granting just-in-time privilege or requiring human approval, and tracing the full action chain for audit.",
    primaryCategoryIds: ["pam", "agent-identity"],
    adjacentCategoryIds: ["iga", "agentic-runtime", "nhi"],
    identityScopes: ["human", "nhi", "agent"],
    verificationStatus: "research_candidate",
    openQuestions: [
      "Which agent platforms and target systems can P0 enforce on today, and through what control point (SDK, API, proxy)?",
      "Is the human and machine JIT product still sold separately, or only as part of the runtime access platform?",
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
      "AI-native identity governance and security platform. One context graph covers humans, NHIs and AI agents; the homepage lists modern IGA, identity security posture management, just-in-time access, lifecycle management, and non-human and agentic identity governance, and says it can run alongside an existing IGA product.",
    primaryCategoryIds: ["iga", "nhi"],
    adjacentCategoryIds: ["itdr", "pam", "agent-identity"],
    identityScopes: ["human", "nhi", "agent"],
    verificationStatus: "research_candidate",
    openQuestions: [
      "Which systems does Linx provision into and remediate in directly, versus raising a ticket?",
      "The homepage says it enforces agentic access control at runtime. Through what control point?",
      "Is Linx bought to replace legacy IGA or deployed alongside it in practice?",
    ],
  },
  {
    id: "observeid",
    slug: "observeid",
    name: "ObserveID",
    formerNames: [],
    website: "https://observeid.com/",
    positioning:
      "Converged identity security platform. The homepage describes identity visibility, governance, lifecycle management, privileged access and threat protection in one AI-native platform for human, machine and AI identities, with on-premises or cloud deployment and a white-glove services model.",
    primaryCategoryIds: ["iga"],
    adjacentCategoryIds: ["pam", "itdr", "ciem", "workforce-identity"],
    identityScopes: ["human", "nhi", "agent"],
    verificationStatus: "research_candidate",
    openQuestions: [
      "Which of IAM, IGA, PAM and CIEM are native modules and which depend on integrations?",
      "The homepage lists both 500+ and 250+ integrations. Which figure applies to which connector type?",
      "What governance does it apply to machine and AI identities beyond listing them?",
    ],
  },
  {
    id: "permiso",
    slug: "permiso",
    name: "Permiso Security",
    formerNames: [],
    website: "https://permiso.io/",
    positioning:
      "Identity threat detection and response vendor, now part of Okta. The Permiso homepage describes a Universal Identity Graph linking human, non-human and AI identities to their credentials and runtime actions across cloud, SaaS and on-premises, sold as Discover (inventory), Protect (posture) and Defend (detection). Okta announced the acquisition on 30 Jul 2026 and closed it on 26 Aug 2026.",
    primaryCategoryIds: ["itdr"],
    adjacentCategoryIds: ["nhi", "agent-identity", "agentic-runtime"],
    identityScopes: ["human", "nhi", "agent"],
    verificationStatus: "research_candidate",
    openQuestions: [
      "Okta says it is unifying ITDR and identity posture into a single security offering. Can a new buyer still purchase Permiso standalone, and under what name?",
      "The permiso.io homepage does not yet mention Okta. When does the brand move?",
      "Is the account an Okta Workforce customer? That likely decides how Permiso capabilities are bought.",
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
      "SaaS security vendor now leading with AI agent security. The homepage describes an identity-aware agent runtime that evaluates prompts, tool calls and actions inline using the Reco Graph, a live map of agents, apps and connections across the SaaS estate, and actions to scope permissions, revoke stale access and give each agent an owner and lifecycle.",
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
      "Where does the inline agent runtime sit (API, browser, proxy, platform hook), and which of the 22 agent platforms can it block on?",
      "Is the buyer the SaaS security owner or a separate AI security budget?",
    ],
  },
];

export const sacrIdentityGapProducts: Product[] = [
  {
    id: "p0-runtime-access",
    slug: "p0-runtime-access",
    vendorId: "p0-security",
    name: "P0 Runtime Access",
    positioning:
      "Runtime access control for AI agents, users and machines: discovery of identities and access paths, per-action authorization with just-in-time privilege, deny or human approval, and an action-chain audit trail.",
    primaryCategoryIds: ["pam", "agent-identity"],
    adjacentCategoryIds: ["agentic-runtime"],
    deployment: ["saas"],
    identityScopes: ["human", "nhi", "agent"],
    availability: "generally_available",
    availabilityNote:
      "Homepage offers demos and a product page; plan structure and pricing not published. SaaS assumed from the product pages; self-hosted options not checked. SDKs and APIs are offered for custom applications.",
    officialUrl: "https://p0.dev/",
    useCaseIds: ["uc-jit", "uc-agent"],
  },
  {
    id: "linx-platform",
    slug: "linx-platform",
    vendorId: "linx-security",
    name: "Linx identity security platform",
    positioning:
      "Context graph for human, non-human and agent identities with IGA workflows (requests, approvals, provisioning, access reviews), posture findings, just-in-time access, lifecycle automation and NHI and agent governance.",
    primaryCategoryIds: ["iga", "nhi"],
    adjacentCategoryIds: ["itdr", "pam", "agent-identity"],
    deployment: ["saas"],
    identityScopes: ["human", "nhi", "agent"],
    availability: "generally_available",
    availabilityNote:
      "SaaS assumed; deployment model not stated on the homepage. Pricing not published.",
    officialUrl: "https://www.linx.security/",
    useCaseIds: ["uc-jml", "uc-jit", "uc-nhi", "uc-ispm"],
  },
  {
    id: "observeid-platform",
    slug: "observeid-platform",
    vendorId: "observeid",
    name: "ObserveID converged identity platform",
    positioning:
      "One platform spanning identity lifecycle, governance and access reviews, privileged access, visibility and threat detection, with AI-assisted access reviews and role mining.",
    primaryCategoryIds: ["iga"],
    adjacentCategoryIds: ["pam", "itdr", "ciem"],
    deployment: ["saas", "self_hosted"],
    identityScopes: ["human", "nhi", "agent"],
    availability: "generally_available",
    availabilityNote:
      "Homepage says on-premises or cloud, with legacy systems or standalone. Pricing not published.",
    officialUrl: "https://observeid.com/",
    useCaseIds: ["uc-jml", "uc-ispm"],
  },
  {
    id: "permiso-platform",
    slug: "permiso-platform",
    vendorId: "permiso",
    name: "Permiso Identity Security Platform",
    positioning:
      "Universal Identity Graph across IdPs, IaaS, SaaS, CI/CD and on-premises, sold as Discover (identity inventory including NHIs and AI agents), Protect (posture: stale access, toxic combinations) and Defend (identity threat detection and response), with AI agent runtime attribution.",
    primaryCategoryIds: ["itdr"],
    adjacentCategoryIds: ["nhi", "agent-identity", "agentic-runtime"],
    deployment: ["saas"],
    identityScopes: ["human", "nhi", "agent"],
    availability: "limited",
    availabilityNote:
      "Okta closed the acquisition on 26 Aug 2026 and says it is unifying identity threat detection and posture management into a single security offering. The permiso.io site still markets the platform. Standalone purchase for a new buyer not confirmed.",
    officialUrl: "https://permiso.io/",
    useCaseIds: ["uc-itdr", "uc-ispm", "uc-nhi"],
  },
  {
    id: "reco-platform",
    slug: "reco-platform",
    vendorId: "reco",
    name: "Reco platform",
    positioning:
      "SaaS and AI agent security built on the Reco Graph: Agent Runtime (inline evaluation of prompts, tool calls and actions), Agent Governance (live map of agents, apps and connections) and Agent Security (scoping permissions, revoking stale access, owners and lifecycle).",
    primaryCategoryIds: ["sspm", "agentic-runtime"],
    adjacentCategoryIds: ["agent-identity", "shadow-ai-discovery"],
    deployment: ["saas"],
    identityScopes: ["human", "nhi", "agent"],
    availability: "generally_available",
    availabilityNote:
      "Homepage lists 22 agent platforms, 290+ app integrations and 48 hours to full deployment (vendor figures). Offers a free Agent360 assessment. Pricing not published.",
    officialUrl: "https://www.reco.ai/",
    useCaseIds: ["uc-agent", "uc-ispm"],
  },
];

type SourceSeed = {
  id: string;
  title: string;
  url: string;
  publisher: string;
  sourceType: Source["sourceType"];
  publishedAt: string | null;
  excerpt: string;
};

const seeds: SourceSeed[] = [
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
    id: "src-sacr-gap-okta-permiso",
    title: "Okta acquires Permiso Security",
    url: "https://www.okta.com/newsroom/press-releases/okta-signs-definitive-agreement-to-acquire-permiso-security/",
    publisher: "Okta",
    sourceType: "press_release",
    publishedAt: "2026-07-30",
    excerpt:
      "Okta signed a definitive agreement to acquire Permiso Security on 30 Jul 2026; an update dated 26 Aug 2026 says the acquisition closed. Okta plans to unify identity threat detection and posture management into one offering.",
  },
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
];

export const sacrIdentityGapSources: Source[] = seeds.map((seed) => ({
  id: seed.id,
  title: seed.title,
  url: seed.url,
  canonicalUrl: seed.url,
  publisher: seed.publisher,
  sourceType: seed.sourceType,
  publishedAt: seed.publishedAt,
  retrievedAt: CHECKED,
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
  // P0 Security
  {
    id: "claim-p0-agent-decision",
    subjectType: "product",
    subjectId: "p0-runtime-access",
    sourceId: "src-sacr-gap-p0-home",
    capabilityId: "cap-agent-decision",
    statement:
      "P0's homepage says the product authorizes agent actions based on who is behind the request, what the agent is trying to do and the permissions required, and can grant just-in-time privilege, deny unauthorized actions or require human approval.",
    confidence: "medium",
    notes:
      "Control point (SDK, API, proxy) and supported agent platforms are not listed on the homepage.",
  },
  {
    id: "claim-p0-jit",
    subjectType: "product",
    subjectId: "p0-runtime-access",
    sourceId: "src-sacr-gap-p0-home",
    capabilityId: "cap-jit-human",
    statement:
      "P0's homepage says the company has spent years helping organizations eliminate standing privilege and give people and machines access only when they need it, and is bringing the same approach to AI agents.",
    confidence: "medium",
    notes:
      "Supported target systems for human JIT are on the integrations page, which was not checked.",
  },
  {
    id: "claim-p0-audit-chain",
    subjectType: "product",
    subjectId: "p0-runtime-access",
    sourceId: "src-sacr-gap-p0-home",
    capabilityId: null,
    statement:
      "P0's homepage says the product traces every step in the action chain, including who initiated it, which policies were applied and why each action was allowed or denied.",
    confidence: "medium",
    notes: "Audit retention and export are not described on the homepage.",
  },
  // Linx
  {
    id: "claim-linx-graph",
    subjectType: "product",
    subjectId: "linx-platform",
    sourceId: "src-sacr-gap-linx-home",
    capabilityId: "cap-ispm-correlation",
    statement:
      "Linx's homepage says the product connects every human, non-human and AI agent identity, with its owner, permissions and relationships, in one Context Graph.",
    confidence: "medium",
    notes: "Connector list not checked.",
  },
  {
    id: "claim-linx-access-reviews",
    subjectType: "product",
    subjectId: "linx-platform",
    sourceId: "src-sacr-gap-linx-home",
    capabilityId: "cap-certification",
    statement:
      "Linx's homepage describes orchestrating access requests, approvals and provisioning across SaaS, cloud and on-premises, with AI-guided decisions and automated user access reviews.",
    confidence: "medium",
    notes:
      "Whether a review removes access directly or raises a ticket is not stated.",
  },
  {
    id: "claim-linx-posture",
    subjectType: "product",
    subjectId: "linx-platform",
    sourceId: "src-sacr-gap-linx-home",
    capabilityId: "cap-ispm-hygiene",
    statement:
      "Linx's homepage says its posture management surfaces dormant accounts, admin sprawl, SSO bypass and missing MFA, with remediation that does not rely on other teams.",
    confidence: "medium",
    notes: "Also supports an MFA-coverage cell; recorded once here.",
  },
  {
    id: "claim-linx-jit",
    subjectType: "product",
    subjectId: "linx-platform",
    sourceId: "src-sacr-gap-linx-home",
    capabilityId: "cap-jit-human",
    statement:
      "Linx's homepage describes replacing standing privileges with time-bound, right-sized access, with AI evaluating each request for risk and recommending approve or deny.",
    confidence: "medium",
    notes: "Target systems for JIT grants not listed on the homepage.",
  },
  {
    id: "claim-linx-jml",
    subjectType: "product",
    subjectId: "linx-platform",
    sourceId: "src-sacr-gap-linx-home",
    capabilityId: "cap-jml",
    statement:
      "Linx's homepage describes automating joiner, mover and leaver flows and enforcing least privilege through role- and attribute-based access.",
    confidence: "medium",
    notes: "Provisioning connectors not checked.",
  },
  {
    id: "claim-linx-nhi-owner",
    subjectType: "product",
    subjectId: "linx-platform",
    sourceId: "src-sacr-gap-linx-home",
    capabilityId: "cap-nhi-ownership",
    statement:
      "Linx's homepage says it discovers and governs service accounts, API keys, bots and AI agents in one graph, tying every non-human identity to an owner, purpose and audit trail.",
    confidence: "medium",
    notes: "Owner attribution method not stated.",
  },
  // ObserveID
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
      "Breadth claim; module depth not checked. The homepage cites Gartner mentions and customer percentages; those are not adopted.",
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
      "Acquirer's own release. Price not disclosed by Okta; a press report of about $200M is not adopted. Okta says it is unifying ITDR and identity posture management into one offering.",
  },
  {
    id: "claim-permiso-itdr",
    subjectType: "product",
    subjectId: "permiso-platform",
    sourceId: "src-sacr-gap-permiso-home",
    capabilityId: "cap-itdr",
    statement:
      "Permiso's homepage describes identity threat detection and response for human and non-human identities to detect account takeover, credential compromise and insider threat.",
    confidence: "medium",
    notes:
      "Okta's release says the platform uses more than 2,500 research-driven signals across 70+ identity partners (vendor figure).",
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
    notes:
      "Runtime attribution for AI agents launched in 2026 per linked coverage; not separately checked.",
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
    id: "claim-permiso-posture",
    subjectType: "product",
    subjectId: "permiso-platform",
    sourceId: "src-sacr-gap-permiso-home",
    capabilityId: "cap-ispm-hygiene",
    statement:
      "Permiso's homepage says Permiso Protect surfaces high-risk identities, stale access and toxic combinations across human, vendor, AI and non-human accounts.",
    confidence: "medium",
    notes: "Posture module; remediation actions not described.",
  },
  // Reco
  {
    id: "claim-reco-agent-runtime",
    subjectType: "product",
    subjectId: "reco-platform",
    sourceId: "src-sacr-gap-reco-home",
    capabilityId: "cap-agent-decision",
    statement:
      "Reco's homepage says Agent Runtime evaluates every prompt, tool call and action against identity context from the Reco Graph and intercepts risky agent behavior in real time, including prompt injections, data leaks and rogue tool calls.",
    confidence: "medium",
    notes:
      "Where the runtime sits and which of the 22 listed agent platforms support blocking were not checked.",
  },
  {
    id: "claim-reco-agent-owner",
    subjectType: "product",
    subjectId: "reco-platform",
    sourceId: "src-sacr-gap-reco-home",
    capabilityId: "cap-agent-inventory",
    statement:
      "Reco's homepage describes a live map of every agent, app and connection across the third-party ecosystem and actions to scope permissions, revoke stale access and give every agent an owner and a lifecycle.",
    confidence: "medium",
    notes:
      "Coverage centers on agents inside SaaS apps (for example Copilot, Agentforce, Slack assistants); custom-built agents not checked.",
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
      "Okta's update to its release says the deal closed. The permiso.io site still markets the platform under the Permiso name.",
    sourceId: "src-sacr-gap-okta-permiso",
  },
];
