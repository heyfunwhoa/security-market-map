import type { PersonaProfileInput, StakeholderInput } from "../schema";
import { absent, dedicated, external, shared, sizes } from "./size-helpers";

/**
 * Non-security seats that shape security purchases. They own no product category, so they stay out of
 * the landscape buyer filter, but they appear in profiles, edges, and size coverage.
 * Everything here is a hypothesis unless a profile or edge cites sources.
 */

const REVIEWED = "2026-11-07";
const base = { lastReviewedAt: REVIEWED } as const;

export const stakeholders: StakeholderInput[] = [
  {
    id: "ceo-founder",
    name: "CEO / founder",
    title: "Runs the company; at small companies often the real security buyer",
    roleInSecurityDeals:
      "Sponsor and approver at small companies; executive backstop for the CISO elsewhere.",
    questions: [
      "What does this unblock — a customer, a raise, an audit?",
      "Who will own this after we buy it?",
    ],
    aliases: ["CEO", "Founder", "Co-founder", "Chief Executive Officer"],
  },
  {
    id: "cio",
    name: "CIO / VP of IT",
    title: "Owns IT strategy, budget, and often the CISO's reporting line",
    roleInSecurityDeals:
      "Budget holder or approver when security sits under IT; owns the corporate estate the control runs on.",
    questions: [
      "Does this land on IT's budget or security's?",
      "What does IT have to run or support after go-live?",
    ],
    aliases: [
      "CIO",
      "Chief Information Officer",
      "VP IT",
      "VP of IT",
      "VP Information Technology",
      "Head of IT",
      "MIS Director",
      "IS Director",
      "Information Systems Director",
      "Director of Information Systems",
      "Chief Digital and Information Officer",
      "CDIO",
    ],
  },
  {
    id: "it-operations",
    name: "IT operations / systems administrator",
    title:
      "Runs endpoints, identity directory, SaaS admin, backups, and patching",
    roleInSecurityDeals:
      "Operator and frequent blocker; at small companies the de facto security team.",
    questions: [
      "Who deploys and maintains the agent or integration?",
      "What breaks if this goes wrong?",
    ],
    aliases: [
      "IT ops",
      "Sysadmin",
      "IT manager",
      "Help desk lead",
      "Corporate engineering",
      "Systems administrator",
      "Network administrator",
      "LAN administrator",
      "Infrastructure manager",
      "Service desk manager",
    ],
  },
  {
    id: "cfo",
    name: "CFO / finance",
    title: "Approves spend, multi-year terms, and budget timing",
    roleInSecurityDeals:
      "Final spend approval above thresholds; shapes timing, term length, and payment structure.",
    questions: [
      "Is this budgeted this fiscal year?",
      "What is the cost of not doing it?",
    ],
    aliases: ["CFO", "Chief Financial Officer", "VP Finance", "FP&A"],
  },
  {
    id: "procurement",
    name: "Procurement / vendor management",
    title: "Runs sourcing, vendor onboarding, and commercial negotiation",
    roleInSecurityDeals:
      "Gatekeeper for vendor onboarding and paper; routes the vendor security review.",
    questions: [
      "Is the vendor already onboarded or on a framework agreement?",
      "Which reviews must clear before signature?",
    ],
    aliases: [
      "Procurement",
      "Sourcing",
      "Vendor management",
      "Purchasing",
      "Strategic sourcing",
    ],
  },
  {
    id: "legal-counsel",
    name: "Legal / general counsel",
    title:
      "Owns contract terms, data processing terms, and incident disclosure judgment",
    roleInSecurityDeals:
      "Approver on MSA, DPA, liability, and data terms; partner on incident materiality and notification.",
    questions: [
      "Which terms are non-negotiable for us?",
      "Does this vendor process personal or regulated data?",
    ],
    aliases: [
      "General Counsel",
      "GC",
      "Legal",
      "Corporate counsel",
      "Commercial counsel",
    ],
  },
  {
    id: "board-audit-committee",
    name: "Board / audit or risk committee",
    title: "Oversees cyber risk and holds management accountable",
    roleInSecurityDeals:
      "Rarely in the deal; their questions create the triggers and the reporting the CISO must answer.",
    questions: [
      "What did the board ask for last quarter?",
      "Which risk would embarrass us in front of the board?",
    ],
    aliases: [
      "Board",
      "Audit committee",
      "Risk committee",
      "Board of directors",
    ],
  },
  {
    id: "head-of-product",
    name: "Head of Product / Chief Product Officer",
    title: "Owns the roadmap, customer experience and what ships",
    roleInSecurityDeals:
      "Sponsor for security that customers see (sign-in, trust centers, AI features); competes with security for roadmap capacity.",
    questions: [
      "Does this change sign-up, sign-in or anything a customer sees?",
      "Which customer or deal is asking for it?",
      "What would we take off the roadmap to ship it?",
    ],
    aliases: [
      "Head of Product",
      "VP Product",
      "VP of Product",
      "Chief Product Officer",
      "Director of Product",
      "Group Product Manager",
    ],
  },
  {
    id: "internal-audit",
    name: "Internal audit / Chief Audit Executive",
    title: "Gives the board independent assurance that controls work",
    roleInSecurityDeals:
      "Not a buyer. Audit findings create deadlines and evidence asks that security must answer; can veto a control that won't produce audit evidence.",
    questions: [
      "Is there an open audit finding this would close?",
      "What evidence will audit accept that the control works?",
      "When is the next cyber audit, and who owns the response?",
    ],
    aliases: ["Internal Audit", "Chief Audit Executive", "Head of Internal Audit", "IT Audit Director", "IT Auditor"],
  },
  {
    id: "enterprise-risk",
    name: "Enterprise risk / Chief Risk Officer",
    title: "Owns the risk register and risk appetite across the business",
    roleInSecurityDeals:
      "Frames cyber as a business risk for the board; can sponsor spend tied to a top-ranked risk or block one that doesn't map to it.",
    questions: [
      "Where does cyber sit on the risk register, and who owns it?",
      "How is cyber risk reported to the board: dollars, ratings or heat map?",
      "Does cyber insurance renewal drive any of this?",
    ],
    aliases: ["Chief Risk Officer", "Head of Enterprise Risk", "ERM Director", "Risk Management Director", "VP Risk"],
  },
  {
    id: "revenue-leader",
    name: "Sales / revenue leader",
    title: "Owns bookings; feels it when security reviews stall deals",
    roleInSecurityDeals:
      "Sponsor for anything that speeds customer security reviews or unblocks enterprise deals; rarely holds the security budget.",
    questions: [
      "How many deals stalled on a security questionnaire or review last quarter?",
      "Who answers security questionnaires today, and how long does it take?",
      "Which enterprise asks keep coming up: SSO, SOC 2, pen test, data residency?",
    ],
    aliases: ["Chief Revenue Officer", "VP Sales", "Head of Sales", "SVP Sales", "Sales Engineering Leader"],
  },
  {
    id: "help-desk-support",
    name: "Help desk / support lead",
    title: "Runs the IT service desk or customer support queue that handles resets and account recovery",
    roleInSecurityDeals:
      "Operator and gatekeeper for identity verification, password and MFA resets and account recovery; a new step that slows tickets gets pushback.",
    questions: [
      "How does the desk verify someone before resetting a password or MFA?",
      "What share of tickets are resets or account recovery?",
      "Has the desk been targeted by a caller pretending to be an employee or customer?",
    ],
    aliases: ["Service Desk Manager", "Help Desk Manager", "IT Support Lead", "Head of Customer Support", "Director of Customer Support", "Support Operations Manager"],
  },
  {
    id: "chief-data-officer",
    name: "Chief Data Officer / data and analytics leader",
    title: "Owns data platforms, data governance and how data feeds AI",
    roleInSecurityDeals:
      "Co-owns data access and classification with security; sponsor or blocker for anything that touches the warehouse, lakehouse or AI training data.",
    questions: [
      "Who decides who can see which data: data team, security or both?",
      "Is there a data catalog or classification already?",
      "Which data is approved for AI use, and who approved it?",
    ],
    aliases: ["Chief Data Officer", "Chief Data and Analytics Officer", "Head of Data", "VP Data", "Head of Data Platform", "Data Governance Lead"],
  },
  {
    id: "hr-people",
    name: "HR / people operations",
    title: "Owns the employee lifecycle and people-risk cases",
    roleInSecurityDeals:
      "Source of joiner/mover/leaver truth for identity; partner on insider risk and awareness.",
    questions: [
      "Is the HR system the source of truth for access changes?",
      "Who handles a people-risk case?",
    ],
    aliases: ["HR", "People ops", "People team", "HRIS owner"],
  },
];

const S = {
  ians: "src-persona-ians-ciso-2026",
  ponemon: "src-persona-ponemon-influence-2026",
  hitch: "src-seg-hitch-2025-summary",
  sec: "src-seg-sec-cyber-rule",
  nydfs: "src-seg-nydfs-500",
  dora: "src-seg-dora-article-5",
  nis2: "src-seg-nis2-article-20",
} as const;

export const stakeholderProfiles: PersonaProfileInput[] = [
  {
    ...base,
    personaId: "ceo-founder",
    primaryDomainId: null,
    cluster: "business",
    orgPlacement: "executive",
    buyingRoles: ["economic-buyer", "executive-sponsor", "approver"],
    function: "executive",
    job: "Run the company; decide when security becomes a funded function.",
    pains: [
      {
        pain: "A single breach now averages millions in cost, more in the U.S.",
        evidence: "sourced",
        sourceIds: ["src-pain-ibm-breach-2025"],
      },
      {
        pain: "Deals stall on customer security reviews",
        evidence: "hypothesis",
        relatedCategoryIds: ["customer-trust"],
        relatedUseCaseIds: ["uc-customer-trust"],
      },
      {
        pain: "Hard to judge how much security is enough",
        evidence: "hypothesis",
      },
    ],
    triggers: [
      "Enterprise customer security review",
      "Fundraise diligence",
      "First compliance audit",
      "Incident",
    ],
    edges: [
      {
        toPersonaId: "ciso",
        type: "sponsors",
        carries: "Mandate and budget for a security function",
        qualify: "Does the security lead have a direct line to you?",
        evidence: "sourced",
        sourceIds: [S.hitch],
      },
    ],
    dealStages: ["business-case", "close"],
    publicSignals: ["Funding round", "Enterprise customer wins announced"],
    bySize: sizes(
      dedicated("Often the actual buyer"),
      dedicated(),
      dedicated("Rarely in the deal"),
    ),
    evidence: "hypothesis",
  },
  {
    ...base,
    personaId: "cio",
    primaryDomainId: "corporate",
    cluster: "business",
    orgPlacement: "it",
    buyingRoles: ["economic-buyer", "budget-owner-possible", "approver"],
    function: "it",
    job: "Own IT strategy and spend; frequently the CISO's manager.",
    pains: [
      {
        pain: "Too many security vendors and tools to run and pay for",
        evidence: "sourced",
        sourceIds: ["src-pain-ibm-panw-platform-2025"],
      },
      {
        pain: "Operationalizing AI now outranks cybersecurity on the CIO priority list",
        evidence: "sourced",
        sourceIds: ["src-persona-evanta-cio-2026"],
      },
      {
        pain: "AI programs must show ROI, and few have met business goals yet",
        evidence: "sourced",
        sourceIds: ["src-persona-foundry-cio-2026"],
      },
      { pain: "Security and IT budgets compete", evidence: "hypothesis" },
      { pain: "Every new tool adds support load", evidence: "hypothesis" },
    ],
    edges: [
      {
        toPersonaId: "it-operations",
        type: "sponsors",
        carries: "IT priorities and headcount",
        evidence: "hypothesis",
      },
      {
        toPersonaId: "it-security",
        type: "sponsors",
        carries: "Corporate estate budget",
        evidence: "hypothesis",
      },
    ],
    dealStages: ["business-case", "close"],
    publicSignals: [
      "New CIO announced",
      "IT modernization or transformation program",
    ],
    bySize: sizes(absent(["cto", "it-operations"]), dedicated(), dedicated()),
    evidence: "sourced",
    sourceIds: [S.ians, "src-persona-bls-ooh-cism", "src-persona-onet-11-3021"],
  },
  {
    ...base,
    personaId: "it-operations",
    primaryDomainId: "corporate",
    cluster: "business",
    orgPlacement: "it",
    buyingRoles: ["operator", "blocker", "influencer"],
    function: "it",
    job: "Keep endpoints, directory, SaaS, backups, and patches running.",
    pains: [
      {
        pain: "Edge device patches take weeks, and many never fully land",
        evidence: "sourced",
        sourceIds: ["src-pain-dbir-2025-edge"],
        relatedCategoryIds: ["it-vulnerability-management"],
      },
      {
        pain: "Every security tool adds agents and tickets",
        evidence: "hypothesis",
      },
      {
        pain: "Too few people for patching and access requests",
        evidence: "hypothesis",
        relatedCategoryIds: ["iga", "it-vulnerability-management"],
        relatedUseCaseIds: ["uc-jml"],
      },
    ],
    edges: [
      {
        toPersonaId: "iga-owner",
        type: "co-owns",
        carries: "Directory and account lifecycle",
        evidence: "hypothesis",
      },
      {
        toPersonaId: "cyber-recovery",
        type: "co-owns",
        carries: "Backups and restores",
        evidence: "hypothesis",
      },
    ],
    dealStages: ["technical-evaluation", "implementation"],
    publicSignals: [
      "IT operations postings",
      "Office expansion or acquisition",
    ],
    bySize: sizes(
      dedicated("Often the de facto security team"),
      dedicated(),
      dedicated(),
    ),
    evidence: "sourced",
    sourceIds: ["src-persona-onet-15-1244"],
  },
  {
    ...base,
    personaId: "cfo",
    primaryDomainId: null,
    cluster: "business",
    orgPlacement: "finance-procurement",
    buyingRoles: ["approver", "economic-buyer"],
    function: "finance-procurement",
    job: "Approve spend and terms; decide budget timing.",
    pains: [
      {
        pain: "Security spend rising without clear ROI",
        evidence: "practitioner_published",
        sourceIds: ["src-seg-hitch-2025-summary"],
      },
      {
        pain: "Security budgets are mostly flat; under half grew in 2026",
        evidence: "sourced",
        sourceIds: ["src-pain-ians-budget-2026"],
      },
      {
        pain: "Budget pressure on security teams has leveled off but not reversed",
        evidence: "sourced",
        sourceIds: ["src-persona-isc2-workforce-2025"],
      },
    ],
    triggers: [
      "Fiscal year planning",
      "Spend above approval thresholds",
      "Cyber insurance renewal",
    ],
    edges: [
      {
        toPersonaId: "ciso",
        type: "approves-purchase",
        carries: "Spend approval, term length, timing",
        qualify: "What is the approval threshold and who signs above it?",
        evidence: "hypothesis",
      },
      {
        toPersonaId: "procurement",
        type: "sponsors",
        carries: "Commercial policy",
        evidence: "hypothesis",
      },
    ],
    dealStages: ["business-case", "close"],
    publicSignals: ["Fiscal year-end timing", "Cost reduction announcements"],
    bySize: sizes(shared(["ceo-founder"]), dedicated(), dedicated()),
    evidence: "hypothesis",
  },
  {
    ...base,
    personaId: "procurement",
    primaryDomainId: null,
    cluster: "business",
    orgPlacement: "finance-procurement",
    buyingRoles: ["approver", "blocker"],
    function: "finance-procurement",
    job: "Run sourcing, onboard vendors, and negotiate paper.",
    pains: [
      {
        pain: "Vendor security reviews delay purchases",
        evidence: "practitioner_published",
        sourceIds: ["src-pain-whistic-vendor-2025"],
        relatedCategoryIds: ["third-party-risk"],
        relatedUseCaseIds: ["uc-customer-trust"],
      },
      { pain: "Overlapping vendors and renewals", evidence: "hypothesis" },
    ],
    messageToTest:
      "Make the vendor review easy to pass: security pack, DPA, and a clear consolidation story up front.",
    successMeasures: [
      "Cycle time from request to signature",
      "Spend consolidated across overlapping vendors",
      "Renewals negotiated before auto-renew",
    ],
    objections: [
      "Overlaps with a tool we already pay for",
      "Security review isn't complete",
      "Multi-year terms required for discount",
    ],
    edges: [
      {
        toPersonaId: "grc-owner",
        type: "depends-on",
        carries: "Vendor security review result",
        qualify: "Which reviews must clear before signature?",
        evidence: "hypothesis",
      },
      {
        toPersonaId: "legal-counsel",
        type: "co-owns",
        carries: "MSA, DPA, order form",
        evidence: "hypothesis",
      },
    ],
    dealStages: ["procurement-legal", "close", "renewal-expansion"],
    publicSignals: ["Supplier portal or vendor onboarding requirements"],
    bySize: sizes(absent(["cfo", "ceo-founder"]), shared(["cfo"]), dedicated()),
    evidence: "practitioner_published",
    sourceIds: [S.ponemon],
  },
  {
    ...base,
    personaId: "legal-counsel",
    primaryDomainId: null,
    cluster: "business",
    orgPlacement: "legal-privacy",
    buyingRoles: ["approver", "blocker"],
    function: "legal-privacy",
    job: "Approve contract and data terms; judge incident disclosure obligations.",
    pains: [
      {
        pain: "Short incident disclosure windows for public companies",
        evidence: "sourced",
        sourceIds: ["src-seg-sec-cyber-rule"],
      },
      {
        pain: "Data processing terms vary by vendor and region",
        evidence: "hypothesis",
        relatedCategoryIds: ["privacy-governance", "third-party-risk"],
      },
    ],
    edges: [
      {
        toPersonaId: "privacy",
        type: "co-owns",
        carries: "Data processing terms",
        evidence: "hypothesis",
      },
      {
        toPersonaId: "incident-response",
        type: "co-owns",
        carries: "Materiality and notification decisions",
        qualify: "Who decides whether an incident is material?",
        evidence: "hypothesis",
      },
    ],
    dealStages: ["procurement-legal"],
    publicSignals: ["Regulatory action or litigation"],
    bySize: sizes(external("Outside counsel"), dedicated(), dedicated()),
    evidence: "hypothesis",
  },
  {
    ...base,
    personaId: "board-audit-committee",
    primaryDomainId: null,
    cluster: "business",
    orgPlacement: "executive",
    buyingRoles: ["approver"],
    function: "executive",
    job: "Oversee cyber risk; hold management accountable.",
    pains: [
      {
        pain: "Personal accountability for cyber oversight in regulated sectors",
        evidence: "sourced",
        sourceIds: ["src-seg-nis2-article-20", "src-seg-dora-article-5"],
      },
      {
        pain: "Cyber oversight is formally assigned to a named board committee and disclosed",
        evidence: "sourced",
        sourceIds: ["src-persona-rsm-item1c-2026", S.sec],
      },
      {
        pain: "Hard to judge security posture from management reports",
        evidence: "hypothesis",
        relatedCategoryIds: ["grc-controls", "security-ratings"],
      },
    ],
    triggers: [
      "Peer breach in the news",
      "Regulatory exam",
      "Annual risk disclosure",
    ],
    edges: [
      {
        toPersonaId: "ciso",
        type: "oversees",
        carries: "Cyber risk reporting and accountability",
        qualify: "What did the board ask for last quarter?",
        evidence: "sourced",
        sourceIds: [S.sec, S.nydfs],
      },
    ],
    dealStages: ["prospecting"],
    publicSignals: [
      "10-K cybersecurity disclosure (public companies)",
      "New director with cyber background",
    ],
    bySize: sizes(
      shared(["ceo-founder"], "Investor board, light cyber oversight"),
      dedicated(),
      dedicated(),
    ),
    evidence: "sourced",
    sourceIds: [S.sec, S.nydfs, S.dora, S.nis2],
  },
  {
    ...base,
    personaId: "hr-people",
    primaryDomainId: null,
    cluster: "business",
    orgPlacement: "people",
    buyingRoles: ["influencer", "approver"],
    function: "people",
    job: "Own the employee lifecycle and people-risk cases.",
    pains: [
      {
        pain: "Offboarding has no clear owner, so former staff keep access",
        evidence: "sourced",
        sourceIds: ["src-pain-sagiss-offboarding-2026"],
        relatedCategoryIds: ["iga"],
      },
      { pain: "Access changes lag HR events", evidence: "hypothesis", relatedCategoryIds: ["iga"], relatedUseCaseIds: ["uc-jml"] },
      {
        pain: "People-risk cases need fairness and privacy",
        evidence: "hypothesis",
      },
    ],
    edges: [
      {
        toPersonaId: "iga-owner",
        type: "feeds",
        carries: "Joiner/mover/leaver events",
        evidence: "hypothesis",
      },
      {
        toPersonaId: "insider-risk",
        type: "co-owns",
        carries: "People-risk cases",
        evidence: "hypothesis",
      },
    ],
    dealStages: ["implementation"],
    publicSignals: ["HRIS migration", "Layoffs or rapid hiring"],
    bySize: sizes(shared(["ceo-founder"]), dedicated(), dedicated()),
    evidence: "hypothesis",
  },
  {
    ...base,
    personaId: "head-of-product",
    primaryDomainId: null,
    cluster: "business",
    orgPlacement: "executive",
    buyingRoles: ["executive-sponsor", "budget-owner-possible", "influencer", "blocker"],
    function: "executive",
    job: "Decide what ships and how customers experience it; sponsors security that customers can see and resists security that costs conversion.",
    pains: [
      {
        pain: "Sign-in friction costs conversion; passkeys succeed more often and sign in faster than traditional MFA",
        evidence: "sourced",
        sourceIds: ["src-pain-fido-passkey-index-2026"],
        relatedCategoryIds: ["ciam"],
      },
      {
        pain: "Data security concerns hold product teams back from getting more out of AI",
        evidence: "sourced",
        sourceIds: ["src-pain-atlassian-state-of-product-2026"],
        relatedCategoryIds: ["ai-governance", "ai-application-security"],
      },
      {
        pain: "Enterprise deals stall when security requirements surface late",
        evidence: "sourced",
        sourceIds: ["src-pain-vanta-security-sales-2025"],
        relatedCategoryIds: ["customer-trust"],
        relatedUseCaseIds: ["uc-customer-trust"],
      },
      {
        pain: "Enterprise customers ask for SSO, SCIM and audit logs before they will buy",
        evidence: "hypothesis",
        relatedCategoryIds: ["ciam"],
      },
      {
        pain: "Shipping AI agents that act for users without a clear way to scope or revoke their access",
        evidence: "hypothesis",
        relatedCategoryIds: ["agent-identity", "ciam"],
        relatedUseCaseIds: ["uc-agent"],
      },
    ],
    triggers: [
      "Moving upmarket: first enterprise customer asks for SSO, SCIM or audit logs",
      "Account takeover or fraud spike hits customers",
      "Launching AI features or agents that act for users",
      "Rebuilding sign-up or sign-in, or replacing homegrown auth",
      "A deal lost or delayed on a security review",
    ],
    messageToTest:
      "Show the conversion or deal-velocity gain first; the security improvement is the reason it holds up.",
    successMeasures: [
      "Sign-up and sign-in conversion",
      "Enterprise deals won that required SSO or security features",
      "Roadmap time spent on identity and security plumbing",
      "Customer-reported account takeover",
    ],
    objections: [
      "It will add friction to sign-up",
      "Not on this quarter's roadmap",
      "Engineering can build what we need",
    ],
    disconfirmation: [
      "Product doesn't own the customer sign-in experience; engineering or growth does",
      "Purchase is a back-office control customers never see",
    ],
    doNotAssume: [
      "That product leaders hold security budget",
      "That a Head of Product cares about the control itself rather than its effect on conversion and deals",
    ],
    boundary:
      "In the deal when security changes what customers see or what enterprise buyers require; usually absent for internal controls.",
    edges: [
      {
        toPersonaId: "cto",
        type: "collides",
        carries: "Roadmap capacity: features versus security and platform work",
        qualify: "Who trades a feature for a security fix when both need the same team?",
        evidence: "hypothesis",
      },
      {
        toPersonaId: "ciso",
        type: "depends-on",
        carries: "Security answers that unblock enterprise deals",
        evidence: "hypothesis",
      },
      {
        toPersonaId: "ceo-founder",
        type: "escalates-to",
        carries: "Roadmap trade-offs tied to revenue",
        evidence: "hypothesis",
      },
    ],
    dealStages: ["discovery", "business-case"],
    publicSignals: [
      "Enterprise plan launch or SSO added to pricing page",
      "AI feature or agent launch",
      "New CPO or Head of Product announced",
      "Sign-in or passkey rollout announced",
    ],
    bySize: sizes(
      shared(["ceo-founder", "cto"], "Founder or CTO often owns product"),
      dedicated(),
      dedicated("Several product leaders; the one who owns sign-in or the AI feature matters"),
    ),
    evidence: "hypothesis",
    sourceIds: ["src-pain-fido-passkey-index-2026", "src-pain-atlassian-state-of-product-2026", "src-pain-vanta-security-sales-2025"],
    lastReviewedAt: "2026-12-06",
  },
  {
    ...base,
    personaId: "internal-audit",
    primaryDomainId: null,
    cluster: "business",
    orgPlacement: "executive",
    buyingRoles: ["influencer", "blocker"],
    function: "executive",
    job: "Test whether controls work and report independently to the audit committee.",
    pains: [
      {
        pain: "Cybersecurity is the top risk and the top audit priority, ahead of AI",
        evidence: "sourced",
        sourceIds: ["src-pain-iia-risk-in-focus-2026-27"],
        relatedCategoryIds: ["grc-controls"],
      },
      {
        pain: "Security teams can't produce clean evidence that a control ran all year",
        evidence: "hypothesis",
        relatedCategoryIds: ["grc-controls"],
      },
      {
        pain: "Too few auditors with cloud, identity or AI depth",
        evidence: "hypothesis",
      },
    ],
    triggers: [
      "Audit finding on access reviews, privileged access or MFA coverage",
      "New audit committee ask on AI or cyber",
      "Regulatory exam scheduled",
    ],
    messageToTest: "Lead with the evidence the control produces, not the control itself.",
    successMeasures: ["Open findings closed on time", "Repeat findings", "Audit coverage of top risks"],
    objections: ["We can't rely on a vendor's report as audit evidence"],
    disconfirmation: [
      "The company has no internal audit function; external auditors or the CFO cover it",
      "No open finding touches the problem",
    ],
    doNotAssume: [
      "That audit buys anything; it must stay independent of what it tests",
      "That an audit finding means budget exists to fix it",
    ],
    boundary: "Shapes deadlines and evidence requirements; stays out of vendor selection.",
    edges: [
      {
        toPersonaId: "board-audit-committee",
        type: "reports-to",
        carries: "Independent findings on control effectiveness",
        evidence: "hypothesis",
      },
      {
        toPersonaId: "grc-owner",
        type: "depends-on",
        carries: "Control evidence and remediation status",
        qualify: "Who owns the response to the last cyber audit finding?",
        evidence: "hypothesis",
      },
      {
        toPersonaId: "ciso",
        type: "oversees",
        carries: "Findings with remediation deadlines",
        evidence: "hypothesis",
      },
    ],
    dealStages: ["discovery", "business-case", "security-review"],
    publicSignals: [
      "Material weakness or control deficiency disclosed in filings",
      "Internal audit job postings that ask for IT or cyber audit skills",
    ],
    bySize: sizes(
      absent(["cfo"], "External auditors only"),
      shared(["cfo", "grc-owner"], "Small team or outsourced; IT audit often co-sourced"),
      dedicated("Chief Audit Executive reporting to the audit committee; IT audit team"),
    ),
    evidence: "hypothesis",
    sourceIds: ["src-pain-iia-risk-in-focus-2026-27"],
    lastReviewedAt: "2026-12-06",
  },
  {
    ...base,
    personaId: "enterprise-risk",
    primaryDomainId: null,
    cluster: "business",
    orgPlacement: "executive",
    buyingRoles: ["influencer", "executive-sponsor", "approver"],
    function: "executive",
    job: "Set risk appetite, keep the risk register current and report top risks to the board.",
    pains: [
      {
        pain: "Cyber incidents are the top business risk for the fifth year running; AI is now second",
        evidence: "sourced",
        sourceIds: ["src-pain-allianz-risk-barometer-2026"],
      },
      {
        pain: "Cyber risk is hard to express in dollars next to other business risks",
        evidence: "hypothesis",
        relatedCategoryIds: ["grc-controls"],
      },
      {
        pain: "Third parties and AI tools add risk the register doesn't capture yet",
        evidence: "hypothesis",
        relatedCategoryIds: ["third-party-risk", "ai-governance"],
      },
    ],
    triggers: [
      "Annual risk appetite or register review",
      "Cyber insurance renewal or coverage change",
      "Board asks for cyber or AI risk quantified",
      "Incident at a peer or supplier",
    ],
    messageToTest: "Tie the purchase to a named risk on their register and show how it moves the rating.",
    successMeasures: ["Residual risk rating for cyber", "Insurance terms", "Risk reporting the board accepts"],
    objections: ["Risk is already within appetite", "Security owns that budget, not risk"],
    disconfirmation: [
      "No ERM function; the CFO or CISO owns risk reporting",
      "Cyber sits wholly with the CISO and never reaches the risk register",
    ],
    doNotAssume: [
      "That CRO means Chief Risk Officer; it often means Chief Revenue Officer",
      "That risk owns any security budget",
    ],
    boundary: "Most present in financial services and other regulated firms; often absent below enterprise.",
    edges: [
      {
        toPersonaId: "board-audit-committee",
        type: "reports-to",
        carries: "Top risks and appetite",
        evidence: "hypothesis",
      },
      {
        toPersonaId: "ciso",
        type: "co-owns",
        carries: "Cyber's place on the risk register",
        qualify: "Who presents cyber risk to the board: risk or security?",
        evidence: "hypothesis",
      },
      {
        toPersonaId: "cfo",
        type: "feeds",
        carries: "Risk ratings used in insurance and budget decisions",
        evidence: "hypothesis",
      },
    ],
    dealStages: ["business-case", "procurement-legal"],
    publicSignals: [
      "Risk factor language on cyber or AI changes in annual filings",
      "New Chief Risk Officer hired",
    ],
    bySize: sizes(
      absent(["ceo-founder", "cfo"]),
      shared(["cfo", "grc-owner"], "Risk folded into finance or compliance"),
      dedicated("Common in banks and insurers; optional elsewhere"),
    ),
    evidence: "hypothesis",
    sourceIds: ["src-pain-allianz-risk-barometer-2026"],
    lastReviewedAt: "2026-12-06",
  },
  {
    ...base,
    personaId: "revenue-leader",
    primaryDomainId: null,
    cluster: "business",
    orgPlacement: "executive",
    buyingRoles: ["executive-sponsor", "influencer"],
    function: "executive",
    job: "Hit the bookings number; remove anything that slows enterprise deals.",
    pains: [
      {
        pain: "Deals are lost or delayed when security and sales aren't aligned on what customers need",
        evidence: "sourced",
        sourceIds: ["src-pain-vanta-security-sales-2025"],
        relatedCategoryIds: ["customer-trust"],
        relatedUseCaseIds: ["uc-customer-trust"],
      },
      {
        pain: "Sales engineers spend hours on security questionnaires instead of selling",
        evidence: "hypothesis",
        relatedCategoryIds: ["customer-trust"],
      },
      {
        pain: "Enterprise buyers ask for SSO, audit logs or certifications the product doesn't have yet",
        evidence: "hypothesis",
        relatedCategoryIds: ["ciam"],
      },
    ],
    triggers: [
      "Moving upmarket or into a regulated industry",
      "A large deal lost or pushed on a security review",
      "Questionnaire backlog in the sales engineering queue",
    ],
    messageToTest: "Count the deals and days lost to security reviews, then show what shortens them.",
    successMeasures: ["Sales cycle length", "Deals lost to security", "Questionnaire turnaround time"],
    objections: ["Security reviews are a cost of doing business", "That's the security team's problem"],
    disconfirmation: [
      "Customers rarely ask for security reviews (SMB or consumer sales)",
      "Security reviews aren't among the top reasons deals slip",
    ],
    doNotAssume: [
      "That the revenue leader holds or moves security budget",
      "That CRO means revenue; confirm the title",
    ],
    boundary: "Sponsor for customer-facing trust and identity features; absent from internal controls.",
    edges: [
      {
        toPersonaId: "grc-owner",
        type: "depends-on",
        carries: "Questionnaire answers, certifications and trust center content",
        qualify: "Who answers the security questionnaire, and how long does it take?",
        evidence: "hypothesis",
      },
      {
        toPersonaId: "head-of-product",
        type: "feeds",
        carries: "Enterprise feature asks from lost or stalled deals",
        evidence: "hypothesis",
      },
      {
        toPersonaId: "ceo-founder",
        type: "escalates-to",
        carries: "Deals blocked on security",
        evidence: "hypothesis",
      },
    ],
    dealStages: ["discovery", "business-case"],
    publicSignals: [
      "Enterprise or public-sector sales hires",
      "Trust center launched or SOC 2 announced",
      "Moving upmarket in messaging or pricing",
    ],
    bySize: sizes(
      shared(["ceo-founder"], "Founder-led sales"),
      dedicated(),
      dedicated("Several regional leaders; sales engineering often feels the pain first"),
    ),
    evidence: "hypothesis",
    sourceIds: ["src-pain-vanta-security-sales-2025"],
    lastReviewedAt: "2026-12-06",
  },
  {
    ...base,
    personaId: "help-desk-support",
    primaryDomainId: null,
    cluster: "business",
    orgPlacement: "varies",
    buyingRoles: ["operator", "user", "blocker"],
    function: "it",
    job: "Resolve tickets fast, including password, MFA and account recovery requests from employees or customers.",
    pains: [
      {
        pain: "Attackers call the help desk posing as employees to get passwords or MFA reset",
        evidence: "sourced",
        sourceIds: ["src-pain-cisa-aa23-320a-help-desk"],
        relatedCategoryIds: ["workforce-identity", "itdr"],
      },
      {
        pain: "Identity checks slow resets and push up handle time",
        evidence: "hypothesis",
        relatedCategoryIds: ["workforce-identity"],
      },
      {
        pain: "Customer account recovery is a path for account takeover",
        evidence: "hypothesis",
        relatedCategoryIds: ["ciam"],
      },
    ],
    triggers: [
      "A help desk social engineering incident at the company or a peer",
      "Help desk outsourced or brought back in house",
      "Passkey or MFA rollout that changes reset flows",
    ],
    messageToTest: "Show a reset flow that's harder to fake and no slower for the agent.",
    successMeasures: ["Reset handle time", "Resets per month", "Account takeover through support"],
    objections: ["It adds steps to every call", "The outsourced desk won't follow a new process"],
    disconfirmation: [
      "Resets are fully self-service and agents can't reset MFA",
      "The desk is outsourced and the provider owns the process",
    ],
    doNotAssume: [
      "That the help desk can buy anything; the CIO, IT ops or support leader usually does",
      "That IT service desk and customer support are the same team",
    ],
    boundary: "Covers both the internal IT service desk and the customer support team; confirm which one in each deal.",
    edges: [
      {
        toPersonaId: "it-operations",
        type: "reports-to",
        carries: "Ticket volume and reset process (IT service desk)",
        evidence: "hypothesis",
      },
      {
        toPersonaId: "identity-security",
        type: "depends-on",
        carries: "Verification and reset policy",
        qualify: "Who wrote the rule for how the desk verifies a caller?",
        evidence: "hypothesis",
      },
      {
        toPersonaId: "head-of-product",
        type: "feeds",
        carries: "Customer account recovery problems (customer support)",
        evidence: "hypothesis",
      },
    ],
    dealStages: ["technical-evaluation", "implementation"],
    publicSignals: ["Help desk outsourcing announced", "Service desk or support operations job postings"],
    bySize: sizes(
      shared(["it-operations"], "IT generalist or an MSP handles resets"),
      dedicated("Often outsourced"),
      dedicated("Tiered internal desk plus outsourced after-hours coverage"),
    ),
    evidence: "hypothesis",
    sourceIds: ["src-pain-cisa-aa23-320a-help-desk"],
    lastReviewedAt: "2026-12-06",
  },
  {
    ...base,
    personaId: "chief-data-officer",
    primaryDomainId: null,
    cluster: "business",
    orgPlacement: "varies",
    buyingRoles: ["influencer", "budget-owner-possible", "blocker"],
    function: "executive",
    job: "Make data usable and governed for analytics and AI.",
    pains: [
      {
        pain: "Can't say with confidence which sensitive data is in the warehouse or who can reach it",
        evidence: "hypothesis",
        relatedCategoryIds: ["dspm", "data-access-governance"],
      },
      {
        pain: "Data and AI governance is now data leaders' top priority as AI use grows",
        evidence: "sourced",
        sourceIds: ["src-pain-evanta-cdao-priorities-2026"],
        relatedCategoryIds: ["ai-governance", "ai-data-security"],
      },
      {
        pain: "Pressure to feed data into AI faster than governance can approve it",
        evidence: "hypothesis",
        relatedCategoryIds: ["ai-governance", "ai-data-security"],
      },
      {
        pain: "Security controls that slow queries or pipelines get bypassed",
        evidence: "hypothesis",
      },
    ],
    triggers: [
      "New data platform or lakehouse migration",
      "AI program that needs internal data",
      "Privacy or data residency requirement",
    ],
    messageToTest: "Show that governing access makes more data safe to use, not less.",
    successMeasures: ["Data approved for AI and analytics", "Time to grant data access", "Share of data classified"],
    objections: ["Our catalog already handles access", "It will slow the pipelines"],
    disconfirmation: [
      "No data leader; the data platform sits under engineering",
      "Security alone owns data access decisions",
    ],
    doNotAssume: [
      "That CDO means Chief Data Officer; it can mean Chief Digital Officer",
      "That the data team treats security as its job",
    ],
    boundary: "In the deal when the product touches data platforms, classification or AI training data.",
    edges: [
      {
        toPersonaId: "data-security",
        type: "co-owns",
        carries: "Data classification and access policy",
        qualify: "Who decides who can see which data: data team, security or both?",
        evidence: "hypothesis",
      },
      {
        toPersonaId: "privacy",
        type: "depends-on",
        carries: "Rules on personal data use",
        evidence: "hypothesis",
      },
      {
        toPersonaId: "ai-owner",
        type: "feeds",
        carries: "Data approved for AI use",
        evidence: "hypothesis",
      },
    ],
    dealStages: ["discovery", "technical-evaluation"],
    publicSignals: ["Chief Data Officer hired", "Data platform or lakehouse migration announced"],
    bySize: sizes(
      absent(["cto"]),
      shared(["cto", "data-security"], "Head of data platform under engineering"),
      dedicated(),
    ),
    evidence: "hypothesis",
    sourceIds: ["src-pain-evanta-cdao-priorities-2026"],
    lastReviewedAt: "2026-12-06",
  },
];
