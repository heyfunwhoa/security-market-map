import type { CatalogEvent, Claim, Product, Source, Vendor } from "../schema";

// Remaining SACR names with no catalog record, checked 2026-12-09. Research candidates only.
// Four groups: identity and agent access; MCP and agent gateways; AI runtime security; exposure and validation.
// Seven targets were acquired. Ownership comes from the acquirer's own release or SEC filing, never from coverage:
// SGNL (CrowdStrike), Pangea (CrowdStrike), CalypsoAI (F5), TrojAI (A10 Networks), Virtue AI (Fortinet),
// Guardrails AI (Harvey) and runZero (Dragos). Anysource is Runlayer's former name and is recorded on the
// existing `runlayer` vendor, not added. Invariant Labs is already recorded under Snyk.
// Vendor-published claims only. Customer metrics, testimonials, analyst badges and survey statistics are not adopted.
// Sharing a SACR group does not make two vendors direct competitors. No relationships are added.
// See docs/market-research/sacr-remaining-batch-2026-12.md.

const CHECKED = "2026-12-09";
const DOC = "See docs/market-research/sacr-remaining-batch-2026-12.md.";

type VendorSeed = Omit<Vendor, "formerNames" | "verificationStatus"> & {
  formerNames?: string[];
};
const vendor = (v: VendorSeed): Vendor => ({
  formerNames: [],
  verificationStatus: "research_candidate",
  ...v,
});

type ProductSeed = Omit<
  Product,
  "deployment" | "availability" | "useCaseIds"
> & {
  deployment?: Product["deployment"];
  availability?: Product["availability"];
  useCaseIds?: string[];
};
const product = (p: ProductSeed): Product => ({
  deployment: ["saas"],
  availability: "generally_available",
  useCaseIds: [],
  ...p,
});

const NOT_ID: Vendor["identityScopes"] = ["not_an_identity_control"];

export const sacrRemainingVendors: Vendor[] = [
  // 1. Identity and agent access
  vendor({
    id: "sgnl",
    slug: "sgnl",
    name: "SGNL",
    website: "https://sgnl.ai/",
    positioning:
      "Continuous Identity: a runtime access enforcement layer between identity providers and the SaaS and hyperscaler resources that people, NHIs and AI agents reach, granting, denying or revoking access as risk changes. Acquired by CrowdStrike (announced 8 Jan 2026, closed 20 Feb 2026); sgnl.ai now serves CrowdStrike Falcon Next-Gen Identity Security.",
    primaryCategoryIds: ["pam", "agent-identity"],
    adjacentCategoryIds: ["iga", "itdr"],
    identityScopes: ["human", "nhi", "agent"],
    openQuestions: [
      "sgnl.ai serves CrowdStrike's Falcon Next-Gen Identity Security page and no standalone SGNL product page was found (checked 2026-12-09). Which SaaS and hyperscaler targets the CrowdStrike version enforces on is still open.",
      "Which SaaS and hyperscaler targets does the CrowdStrike version enforce on today?",
    ],
    facts: [
      {
        label: "Ownership",
        value: "CrowdStrike; announced 8 Jan 2026, closed 20 Feb 2026",
        sourceId: "src-rem-sgnl-sec",
      },
    ],
  }),
  vendor({
    id: "oak",
    slug: "oak",
    name: "Oak",
    website: "https://www.oak.id/",
    positioning:
      "AI-native identity platform ('identity operating system') that governs human, machine and AI agent identities from one live graph: an Identity Intelligence Layer for inventory, context and remediation, risk-driven access certifications, and agent governance that ties every agent to an accountable human. Offers Oak White Gloves identity services.",
    primaryCategoryIds: ["iga"],
    adjacentCategoryIds: ["nhi", "agent-identity", "itdr"],
    identityScopes: ["human", "nhi", "agent"],
    openQuestions: [
      "Does Oak replace an existing IGA product or run beside it?",
      "Which systems does Oak remediate in directly?",
    ],
  }),
  vendor({
    id: "unosecur",
    slug: "unosecur",
    name: "Unosecur",
    website: "https://www.unosecur.com/",
    positioning:
      "Unified Identity Fabric for humans, NHIs and AI agents across multi-cloud, SaaS, IdPs and on-premises: inventory and access-path graph, activity monitoring with MITRE ATT&CK-aligned insights, least-privilege enforcement with access reviews and compliance mapping, and an MCP Gateway for MCP-connected agents.",
    primaryCategoryIds: ["itdr", "nhi"],
    adjacentCategoryIds: ["ciem", "agent-identity", "iga"],
    identityScopes: ["human", "nhi", "agent"],
    openQuestions: [
      "What does the Unosecur MCP Gateway enforce, and on which agents?",
      "Is remediation automatic or human-approved by default?",
    ],
  }),
  vendor({
    id: "aizome",
    slug: "aizome",
    name: "aizome",
    website: "https://www.aizome.ai/",
    positioning:
      "Identity-first governance platform for enterprise AI agents: discovers agents, MCP servers and skills through existing IdP, MDM, EDR and CASB tools; gives each agent a scoped identity inherited from its user; and authorizes every action at runtime through its LLM and MCP gateways, with intent checks and token and cost limits.",
    primaryCategoryIds: ["agent-identity", "agentic-runtime"],
    adjacentCategoryIds: ["mcp-security", "ai-gateway", "shadow-ai-discovery"],
    identityScopes: ["agent", "human"],
    openQuestions: [
      "Does enforcement require routing agents through aizome's gateways?",
      "Funding and company location were not checked.",
    ],
  }),
  vendor({
    id: "xage",
    slug: "xage",
    name: "Xage Security",
    website: "https://xage.com/",
    positioning:
      "Zero-trust identity platform (the Xage Fabric) applying identity-based access to users, machines, applications, workloads and AI agents across IT, OT, cloud and AI environments, with a focus on high-stakes and critical-infrastructure settings. Positions itself as a newer privileged access management vendor.",
    primaryCategoryIds: ["pam"],
    adjacentCategoryIds: ["ot-security", "microsegmentation", "agent-identity"],
    identityScopes: ["human", "nhi", "agent"],
    openQuestions: ["Which AI agent controls ship today versus roadmap?"],
  }),
  vendor({
    id: "ory",
    slug: "ory",
    name: "Ory",
    website: "https://www.ory.sh/",
    positioning:
      "API-first, open-source-rooted identity and access management for customers, business customers and AI agents: Customer Identity (CIAM), B2B Identity, and AI Agent Identity, deployable as open source, a supported enterprise build (OEL) or the managed Ory Network.",
    primaryCategoryIds: ["ciam", "agent-identity"],
    adjacentCategoryIds: ["workforce-identity", "nhi"],
    identityScopes: ["human", "agent", "nhi"],
    openQuestions: [
      "What is in Ory Agent Security beyond agent authentication and authorization?",
    ],
  }),
  // 2. MCP and agent gateways
  vendor({
    id: "pomerium",
    slug: "pomerium",
    name: "Pomerium",
    website: "https://www.pomerium.com/",
    positioning:
      "Identity-aware proxy that evaluates identity, context and policy on every request to private apps and services, now extended to AI agents: per-user permissions in shared ('multiplayer') agent sessions, blocking unauthorized tool calls and logging access decisions.",
    primaryCategoryIds: ["mcp-security", "network-edge"],
    adjacentCategoryIds: ["agent-identity", "workforce-identity"],
    identityScopes: ["human", "agent"],
    openQuestions: [
      "Which agent frameworks and MCP clients does Pomerium front today?",
    ],
  }),
  vendor({
    id: "kong",
    slug: "kong",
    name: "Kong",
    website: "https://konghq.com/",
    positioning:
      "API gateway vendor whose Kong AI Gateway governs LLM, MCP and agent-to-agent (A2A) traffic in one gateway: LLM access, data-leak and token controls, MCP server generation and auth, and centralized authentication, telemetry and audit for A2A calls.",
    primaryCategoryIds: ["ai-gateway"],
    adjacentCategoryIds: ["mcp-security", "api-security"],
    identityScopes: ["agent", "nhi"],
    openQuestions: [
      "Is the AI Gateway licensed separately from Kong's API gateway?",
    ],
  }),
  vendor({
    id: "obot",
    slug: "obot",
    name: "Obot",
    website: "https://obot.ai/",
    positioning:
      "Open-source enterprise AI control plane and MCP gateway: one endpoint and OAuth setup across hosted MCP servers, SSO/OIDC and role-scoped access, policies on what agents can call, full logs of tool calls and LLM requests, and discovery of shadow agents, MCPs and skills. Cloud or self-hosted.",
    primaryCategoryIds: ["mcp-security", "ai-gateway"],
    adjacentCategoryIds: ["agent-identity", "shadow-ai-discovery"],
    identityScopes: ["human", "agent"],
    openQuestions: [
      "Which features are in the open-source edition versus Obot Cloud or enterprise?",
    ],
  }),
  vendor({
    id: "mcp-run",
    slug: "mcp-run",
    name: "mcp.run",
    website: "https://www.mcp.run/",
    positioning:
      "Turbo MCP: a self-hosted, standards-compliant MCP gateway and management platform with an admin-approved MCP server registry, OIDC integration, audited activity logs, DLP features and a kill switch that cuts agent access without blocking human access.",
    primaryCategoryIds: ["mcp-security"],
    adjacentCategoryIds: ["ai-gateway"],
    identityScopes: ["agent", "human"],
    openQuestions: [
      "The operating company is not named on the homepage; confirm the legal entity before contracting.",
    ],
  }),
  vendor({
    id: "lunar-dev",
    slug: "lunar-dev",
    name: "Lunar.dev",
    website: "https://www.lunar.dev/",
    positioning:
      "Enterprise MCP gateway and AI control plane: agent inventory, lineage from user to agent to model to MCP server to tool, an admin-vetted MCP catalog, a risk-evaluation sandbox, and intent-aware, time-bound access controls enforced at the gateway.",
    primaryCategoryIds: ["mcp-security", "ai-gateway"],
    adjacentCategoryIds: ["agent-identity"],
    identityScopes: ["agent", "human"],
    openQuestions: [
      "How is a user's verified identity bound to agent actions?",
    ],
  }),
  // 3. AI runtime security
  vendor({
    id: "calypsoai",
    slug: "calypsoai",
    name: "CalypsoAI",
    website: "https://calypsoai.com/",
    positioning:
      "AI inference security (runtime guardrails, red teaming at scale and data security for generative and agentic AI). Acquired by F5 (announced 11 Sep 2025, closed 29 Sep 2025) and relaunched as F5 AI Guardrails and F5 AI Red Team.",
    primaryCategoryIds: ["ai-application-security", "ai-red-teaming"],
    adjacentCategoryIds: ["ai-gateway"],
    identityScopes: NOT_ID,
    openQuestions: [
      "calypsoai.com did not load on the check date; buy through F5.",
    ],
    facts: [
      {
        label: "Ownership",
        value: "F5; announced 11 Sep 2025, closed 29 Sep 2025",
        sourceId: "src-rem-f5-calypso-close",
      },
    ],
  }),
  vendor({
    id: "pangea",
    slug: "pangea",
    name: "Pangea",
    website: "https://pangea.cloud/",
    positioning:
      "AI security platform with AI Detection and Response and AI guardrails, deployed through gateways, browser plugins and application code. Acquired by CrowdStrike (announced 16 Sep 2025, closed 26 Sep 2025) as the basis for CrowdStrike's AIDR.",
    primaryCategoryIds: ["ai-application-security"],
    adjacentCategoryIds: [
      "ai-gateway",
      "ai-data-security",
      "shadow-ai-discovery",
    ],
    identityScopes: NOT_ID,
    openQuestions: [
      "CrowdStrike now calls its flagship AIDR product Falcon Guardian; that page does not name Pangea, so which Pangea features carried over is not stated.",
    ],
    facts: [
      {
        label: "Ownership",
        value: "CrowdStrike; announced 16 Sep 2025, closed 26 Sep 2025",
        sourceId: "src-rem-pangea-sec",
      },
    ],
  }),
  vendor({
    id: "guardrails-ai",
    slug: "guardrails-ai",
    name: "Guardrails AI",
    website: "https://www.guardrailsai.com/",
    positioning:
      "Creator of the open-source Guardrails framework and Guardrails Hub validators for checking LLM inputs and outputs, and of the Snowglobe agent simulation environment. Acquired by Harvey (announced 9 Sep 2026); the team joined Harvey's product and engineering organization.",
    primaryCategoryIds: ["ai-application-security"],
    adjacentCategoryIds: ["ai-red-teaming"],
    identityScopes: NOT_ID,
    openQuestions: [
      "Will the open-source framework and Hub stay maintained under Harvey?",
    ],
    facts: [
      {
        label: "Ownership",
        value: "Harvey; acquisition announced 9 Sep 2026",
        sourceId: "src-rem-harvey-guardrails",
      },
    ],
  }),
  vendor({
    id: "enkrypt-ai",
    slug: "enkrypt-ai",
    name: "Enkrypt AI",
    website: "https://www.enkryptai.com/",
    positioning:
      "Agentic AI security and compliance platform: continuous, use-case-specific red teaming, guardrails that turn AI policy into runtime protection, and monitoring for new threats across text and multimodal AI.",
    primaryCategoryIds: ["ai-red-teaming", "ai-application-security"],
    adjacentCategoryIds: ["ai-governance"],
    identityScopes: NOT_ID,
    openQuestions: [
      "Is Enkrypt sold direct or mainly embedded through partners such as CASB vendors?",
    ],
  }),
  vendor({
    id: "trojai",
    slug: "trojai",
    name: "TrojAI",
    website: "https://troj.ai/",
    positioning:
      "Security platform for agentic AI with build-time red teaming and runtime protection against prompt injection, data leakage, toxic content and tool abuse, including rogue MCP servers. Acquired by A10 Networks on 15 Jun 2026; the site now reads 'TrojAI by A10 Networks'.",
    primaryCategoryIds: ["ai-application-security", "ai-red-teaming"],
    adjacentCategoryIds: ["mcp-security"],
    identityScopes: NOT_ID,
    openQuestions: [
      "troj.ai still sells TrojAI under its own name as 'TrojAI by A10 Networks'. How it is packaged with A10's hardware AI firewall is not stated.",
    ],
    facts: [
      {
        label: "Ownership",
        value: "A10 Networks; acquired 15 Jun 2026",
        sourceId: "src-rem-a10-trojai",
      },
    ],
  }),
  vendor({
    id: "virtue-ai",
    slug: "virtue-ai",
    name: "Virtue AI",
    website: "https://www.virtueai.com/",
    positioning:
      "AI runtime protection and automated validation for autonomous AI systems: agentic red teaming, agent governance and visibility, continuous validation and multimodal guardrails. Acquired by Fortinet on 17 Aug 2026; virtueai.com now serves Fortinet's FortiAIGate page.",
    primaryCategoryIds: ["ai-red-teaming", "agentic-runtime"],
    adjacentCategoryIds: ["ai-application-security", "ai-gateway"],
    identityScopes: NOT_ID,
    openQuestions: [
      "Which Virtue AI capabilities ship inside FortiAIGate today?",
    ],
    facts: [
      {
        label: "Ownership",
        value: "Fortinet; acquired 17 Aug 2026, terms not disclosed",
        sourceId: "src-rem-fortinet-virtue",
      },
    ],
  }),
  vendor({
    id: "whitematter",
    slug: "whitematter",
    name: "WhiteMatter",
    formerNames: ["QuilrAI"],
    website: "https://whitematter.io/",
    positioning:
      "Agent governance across the lifecycle (formerly QuilrAI): finds every agent, tests it before it runs, decides each action at the moment it acts through a paired Guardian Agent, and tracks cost and value. One policy is enforced at the browser, endpoint, LLM and MCP gateways, SaaS, cloud and CI/CD.",
    primaryCategoryIds: ["agentic-runtime", "ai-governance"],
    adjacentCategoryIds: [
      "agent-identity",
      "mcp-security",
      "shadow-ai-discovery",
    ],
    identityScopes: ["agent", "human"],
    openQuestions: [
      "Which surfaces need the endpoint agent or browser extension versus a gateway?",
    ],
  }),
  vendor({
    id: "ziosec",
    slug: "ziosec",
    name: "ZioSec",
    website: "https://www.ziosec.com/",
    positioning:
      "AI agent offensive security: ZioSec Offense continuously attacks the agents a company runs across prompts, tools, memory and trust boundaries; Voidhawk watches app and API attack traffic out of band and can push scoped rules into Cloudflare, Fastly or AWS edge controls; plus pentesting, consulting and agentic incident response services.",
    primaryCategoryIds: ["ai-red-teaming"],
    adjacentCategoryIds: ["waf-waap", "pentest-program"],
    identityScopes: NOT_ID,
    openQuestions: ["Is Voidhawk sold independently of AI agent testing?"],
  }),
  // 4. Exposure and validation
  vendor({
    id: "zafran",
    slug: "zafran",
    name: "Zafran",
    website: "https://www.zafran.io/",
    positioning:
      "Exposure management built on an Exposure Graph that aggregates findings from 100+ sources, adds runtime, reachability, threat and business context, reads the live configuration of existing controls to find compensating coverage, and drives mitigation and remediation workflows.",
    primaryCategoryIds: ["it-vulnerability-management"],
    adjacentCategoryIds: ["ctem"],
    identityScopes: NOT_ID,
    openQuestions: [
      "Which controls can Zafran change directly (for example WAF rules) versus ticket?",
    ],
  }),
  vendor({
    id: "nagomi",
    slug: "nagomi",
    name: "Nagomi Security",
    website: "https://nagomisecurity.com/",
    positioning:
      "AI exposure management ('Agentic Exposure Operations') with AI agents that find and close critical exposure paths, including alternatives to patching and checks on whether existing security tools cover a gap.",
    primaryCategoryIds: ["it-vulnerability-management"],
    adjacentCategoryIds: ["ctem"],
    identityScopes: NOT_ID,
    openQuestions: [
      "How does Nagomi verify that a fix or compensating control holds?",
    ],
  }),
  vendor({
    id: "seemplicity",
    slug: "seemplicity",
    name: "Seemplicity",
    website: "https://seemplicity.io/",
    positioning:
      "AI Exposure Response (AER): validates whether an exposure is real, removes the imminent threat and drives remediation, sitting downstream of exposure management to handle prioritization, ownership and fixes.",
    primaryCategoryIds: ["it-vulnerability-management"],
    adjacentCategoryIds: ["ctem"],
    identityScopes: NOT_ID,
    openQuestions: [
      "What actions does Seemplicity take autonomously versus route to owners?",
    ],
  }),
  vendor({
    id: "panaseer",
    slug: "panaseer",
    name: "Panaseer",
    website: "https://panaseer.com/",
    positioning:
      "Continuous Controls Monitoring: discovers control gaps across cyber control domains, assigns them to control owners, maps evidence to frameworks for audit and compliance, and reports cyber risk to boards and regulators.",
    primaryCategoryIds: ["grc-controls"],
    adjacentCategoryIds: [
      "security-asset-management",
      "cyber-risk-quantification",
    ],
    identityScopes: NOT_ID,
    openQuestions: [
      "Which data sources are needed before control metrics are reliable?",
    ],
  }),
  vendor({
    id: "cymulate",
    slug: "cymulate",
    name: "Cymulate",
    website: "https://cymulate.com/",
    positioning:
      "AI-powered exposure validation: continuous threat and attack simulation against MITRE ATT&CK, security control optimization that pushes updates across the stack, and detection engineering in which Vero AI maps SIEM rules to attack scenarios and creates and tunes detections.",
    primaryCategoryIds: ["breach-simulation"],
    adjacentCategoryIds: ["ctem", "detection-engineering"],
    identityScopes: NOT_ID,
    openQuestions: [
      "Which control updates are pushed automatically versus proposed?",
    ],
  }),
  vendor({
    id: "picus",
    slug: "picus",
    name: "Picus Security",
    website: "https://www.picussecurity.com/",
    positioning:
      "Autonomous exposure validation in three products: Breach and Attack Simulation (BAS), Autonomous Pentesting (APV) against reachable assets, and Exposure Validation (EXV) that proves exploitability without running an exploit.",
    primaryCategoryIds: ["breach-simulation"],
    adjacentCategoryIds: ["autonomous-pentesting", "ctem"],
    identityScopes: NOT_ID,
    openQuestions: ["Are BAS, APV and EXV licensed separately?"],
  }),
  vendor({
    id: "safebreach",
    slug: "safebreach",
    name: "SafeBreach",
    website: "https://www.safebreach.com/",
    positioning:
      "AI CTEM platform combining continuous exposure discovery, adversarial validation of security controls and AI attack surfaces, and AI-driven remediation, run by three SafeBreach Helm AI agents, with a 'Hacker's Playbook' attack library.",
    primaryCategoryIds: ["breach-simulation"],
    adjacentCategoryIds: ["ctem"],
    identityScopes: NOT_ID,
    openQuestions: ["What does validation of 'AI attack surfaces' cover?"],
  }),
  vendor({
    id: "safe-security",
    slug: "safe-security",
    name: "SAFE Security",
    website: "https://safe.security/",
    positioning:
      "Autonomous cyber risk management with SafeX, a workforce of 100+ AI agents: a CTEM AI Co-Worker that ties exposures to business context, validates exploitability and drives remediation, and a TPRM AI Co-Worker for vendor intake, signal correlation and risk prioritization.",
    primaryCategoryIds: ["cyber-risk-quantification", "third-party-risk"],
    adjacentCategoryIds: ["ctem"],
    identityScopes: NOT_ID,
    openQuestions: [
      "Is SAFE still sold on risk quantification, or now led by TPRM and CTEM?",
    ],
  }),
  vendor({
    id: "runzero",
    slug: "runzero",
    name: "runZero",
    website: "https://www.runzero.com/",
    positioning:
      "Agentless asset discovery and exposure management across IT, OT, IoT, cloud and mobile: asset inventory, exposures, attack paths and segmentation validation without agents, authentication or appliances. Acquired by Dragos on 21 Sep 2026 alongside NetRise.",
    primaryCategoryIds: ["security-asset-management"],
    adjacentCategoryIds: ["ctem", "ot-security", "asset-intelligence"],
    identityScopes: NOT_ID,
    openQuestions: [
      "runZero is still sold on its own (pricing page checked 2026-12-09). How it will appear inside the Dragos Platform is not stated.",
    ],
    facts: [
      {
        label: "Ownership",
        value: "Dragos; acquired 21 Sep 2026",
        sourceId: "src-rem-dragos-runzero",
      },
    ],
  }),
];

export const sacrRemainingProducts: Product[] = [
  product({
    id: "sgnl-continuous-identity",
    slug: "sgnl-continuous-identity",
    vendorId: "sgnl",
    name: "SGNL Continuous Identity (now CrowdStrike)",
    positioning:
      "Runtime access enforcement between IdPs and SaaS and hyperscaler resources; CrowdStrike's page describes Continuous Identity with JIT privileged access, continuous authorization and an Agentic Identity Provider.",
    primaryCategoryIds: ["pam", "agent-identity"],
    adjacentCategoryIds: ["itdr"],
    identityScopes: ["human", "nhi", "agent"],
    availability: "legacy_name",
    availabilityNote:
      "sgnl.ai now serves CrowdStrike Falcon Next-Gen Identity Security; buy through CrowdStrike.",
    officialUrl: "https://sgnl.ai/",
    useCaseIds: ["uc-jit", "uc-agent"],
  }),
  product({
    id: "oak-platform",
    slug: "oak-platform",
    vendorId: "oak",
    name: "Oak identity platform",
    positioning:
      "Identity Intelligence Layer (inventory, classification, context, agentic identity posture management and remediation), risk-driven access certifications, and AI agent governance tying each agent to a human owner.",
    primaryCategoryIds: ["iga"],
    adjacentCategoryIds: ["nhi", "agent-identity", "itdr"],
    identityScopes: ["human", "nhi", "agent"],
    availabilityNote:
      "Homepage offers free Oak White Gloves services (up to 500 hours) and all connectors included for qualified Fortune 500 organizations. Pricing not published.",
    officialUrl: "https://www.oak.id/",
    useCaseIds: ["uc-agent", "uc-nhi", "uc-ispm"],
  }),
  product({
    id: "unosecur-platform",
    slug: "unosecur-platform",
    vendorId: "unosecur",
    name: "Unosecur Unified Identity Fabric",
    positioning:
      "Discover, monitor, audit and respond across humans, NHIs and AI agents, with an access-path graph, MITRE ATT&CK-aligned insights, automated or human-approved least-privilege remediation, and an MCP Gateway.",
    primaryCategoryIds: ["itdr", "nhi"],
    adjacentCategoryIds: ["ciem", "agent-identity"],
    identityScopes: ["human", "nhi", "agent"],
    availabilityNote:
      "Homepage describes agentless scanning in a customer quote; pricing not published.",
    officialUrl: "https://www.unosecur.com/",
    useCaseIds: ["uc-itdr", "uc-nhi", "uc-ispm"],
  }),
  product({
    id: "aizome-platform",
    slug: "aizome-platform",
    vendorId: "aizome",
    name: "aizome platform (Discover, Govern, Contain)",
    positioning:
      "Agent discovery through existing security tools, hybrid identity that scopes each agent to the overlap of its user's permissions and its task, per-action authorization in an LLM Gateway and an MCP Gateway with brokered credentials, intent checks and token limits.",
    primaryCategoryIds: ["agent-identity", "agentic-runtime"],
    adjacentCategoryIds: ["mcp-security", "ai-gateway"],
    identityScopes: ["agent", "human"],
    availabilityNote:
      "Setup per system through an API key per the how-it-works page. Pricing not published.",
    officialUrl: "https://www.aizome.ai/how-it-works",
    useCaseIds: ["uc-agent"],
  }),
  product({
    id: "xage-fabric",
    slug: "xage-fabric",
    vendorId: "xage",
    name: "Xage Fabric",
    positioning:
      "Identity-based zero trust for users, machines, applications, workloads and AI agents across IT, OT, cloud and data center, covering privileged access, contractor and vendor access, and internal AI use.",
    primaryCategoryIds: ["pam"],
    adjacentCategoryIds: ["ot-security", "microsegmentation", "agent-identity"],
    identityScopes: ["human", "nhi", "agent"],
    deployment: ["hybrid"],
    availabilityNote:
      "Deployment model and pricing not detailed on the homepage.",
    officialUrl: "https://xage.com/",
    useCaseIds: ["uc-jit"],
  }),
  product({
    id: "ory-ciam",
    slug: "ory-ciam",
    vendorId: "ory",
    name: "Ory Customer and B2B Identity",
    positioning:
      "Customer identity (login and signup) and B2B identity with SSO, SAML, SCIM and granular permissions for business customers.",
    primaryCategoryIds: ["ciam"],
    adjacentCategoryIds: ["workforce-identity"],
    identityScopes: ["human"],
    deployment: ["open_source", "self_hosted", "saas"],
    availabilityNote:
      "Open source, Ory Enterprise License (OEL) builds for on-prem or air-gapped use, or the managed Ory Network.",
    officialUrl: "https://www.ory.sh/",
    useCaseIds: ["uc-ciam"],
  }),
  product({
    id: "ory-agent-iam",
    slug: "ory-agent-iam",
    vendorId: "ory",
    name: "Ory AI Agent Identity (Agent IAM)",
    positioning:
      "Machine-scale identity and access management for AI agents, autonomous workflows and machine-to-machine systems, with authentication, audit and authorization controls.",
    primaryCategoryIds: ["agent-identity"],
    adjacentCategoryIds: ["nhi"],
    identityScopes: ["agent", "nhi"],
    deployment: ["open_source", "self_hosted", "saas"],
    availabilityNote:
      "Same deployment options as other Ory components. Agent Security lifecycle capabilities beyond IAM were not checked.",
    officialUrl: "https://www.ory.sh/",
    useCaseIds: ["uc-agent"],
  }),
  product({
    id: "pomerium-proxy",
    slug: "pomerium-proxy",
    vendorId: "pomerium",
    name: "Pomerium identity-aware proxy and agentic access",
    positioning:
      "Authenticate with the existing IdP, authorize identity, context and policy on every request, and log access decisions for apps, services and AI agent actions.",
    primaryCategoryIds: ["mcp-security", "network-edge"],
    adjacentCategoryIds: ["agent-identity"],
    identityScopes: ["human", "agent"],
    deployment: ["open_source", "self_hosted", "saas"],
    availabilityNote:
      "Deployment options and editions were not checked on the homepage beyond the proxy model.",
    officialUrl: "https://www.pomerium.com/",
    useCaseIds: ["uc-agent"],
  }),
  product({
    id: "kong-ai-gateway",
    slug: "kong-ai-gateway",
    vendorId: "kong",
    name: "Kong AI Gateway",
    positioning:
      "One gateway for LLM, MCP and A2A traffic: PII sanitization, semantic prompt guards, caching and routing; MCP server generation and auth; A2A authentication, telemetry and audit.",
    primaryCategoryIds: ["ai-gateway"],
    adjacentCategoryIds: ["mcp-security", "api-security"],
    identityScopes: ["agent", "nhi"],
    deployment: ["saas", "self_hosted"],
    availabilityNote:
      "Product page; licensing relative to Kong's API platform not checked.",
    officialUrl: "https://konghq.com/products/kong-ai-gateway",
    useCaseIds: ["uc-agent"],
  }),
  product({
    id: "obot-control-plane",
    slug: "obot-control-plane",
    vendorId: "obot",
    name: "Obot AI Control Plane and MCP Gateway",
    positioning:
      "MCP hosting and gateway with IdP sign-in, RBAC on MCP servers and skills, policy on agent actions, tool-call and LLM logs, and Obot Sentry endpoint scanning for shadow MCPs.",
    primaryCategoryIds: ["mcp-security", "ai-gateway"],
    adjacentCategoryIds: ["shadow-ai-discovery"],
    identityScopes: ["human", "agent"],
    deployment: ["open_source", "self_hosted", "saas"],
    availabilityNote:
      "Fully open source and self-hostable; Obot Cloud offers a 7-day free trial.",
    officialUrl: "https://obot.ai/",
    useCaseIds: ["uc-agent"],
  }),
  product({
    id: "turbo-mcp",
    slug: "turbo-mcp",
    vendorId: "mcp-run",
    name: "Turbo MCP",
    positioning:
      "Self-hosted MCP gateway shipped as a single container: approved server registry with RBAC, OAuth and dynamic client registration, audited logs, DLP and an agent kill switch.",
    primaryCategoryIds: ["mcp-security"],
    adjacentCategoryIds: ["ai-gateway"],
    identityScopes: ["agent", "human"],
    deployment: ["self_hosted"],
    availabilityNote:
      "Runs on Kubernetes, PaaS or VMs per the homepage. Pricing not published.",
    officialUrl: "https://www.mcp.run/",
    useCaseIds: ["uc-agent"],
  }),
  product({
    id: "lunar-mcp-gateway",
    slug: "lunar-mcp-gateway",
    vendorId: "lunar-dev",
    name: "Lunar MCP Gateway",
    positioning:
      "Agent-native gateway with agent inventory, identity-aligned attribution, real-time audit trails, an enterprise MCP catalog, a risk evaluation sandbox and dynamic, time-bound access controls.",
    primaryCategoryIds: ["mcp-security", "ai-gateway"],
    adjacentCategoryIds: ["agent-identity"],
    identityScopes: ["agent", "human"],
    availabilityNote: "Deployment model and pricing not checked.",
    officialUrl: "https://www.lunar.dev/",
    useCaseIds: ["uc-agent"],
  }),
  product({
    id: "f5-ai-guardrails",
    slug: "f5-ai-guardrails",
    vendorId: "f5",
    name: "F5 AI Guardrails and AI Red Team (from CalypsoAI)",
    positioning:
      "Model-agnostic runtime security for AI models and agents and red teaming, introduced by F5 when it completed the CalypsoAI acquisition.",
    primaryCategoryIds: ["ai-application-security", "ai-red-teaming"],
    adjacentCategoryIds: ["ai-gateway"],
    identityScopes: NOT_ID,
    deployment: ["saas", "hybrid"],
    availabilityNote:
      "Named in F5's 29 Sep 2025 blog; current packaging inside the F5 Application Delivery and Security Platform not checked.",
    officialUrl: "https://www.f5.com/company/blog/what-are-ai-guardrails",
  }),
  product({
    id: "pangea-ai-security",
    slug: "pangea-ai-security",
    vendorId: "pangea",
    name: "Pangea AI Security Platform (AIDR and guardrails)",
    positioning:
      "AI Detection and Response plus AI guardrails covering workforce AI use and in-app AI, deployed via gateways, browser plugins or a few lines of code.",
    primaryCategoryIds: ["ai-application-security"],
    adjacentCategoryIds: ["ai-gateway", "shadow-ai-discovery"],
    identityScopes: NOT_ID,
    availability: "limited",
    availabilityNote:
      "pangea.cloud still describes the platform under CrowdStrike branding. CrowdStrike's current AIDR product is Falcon Guardian, whose page does not name Pangea.",
    officialUrl: "https://pangea.cloud/",
  }),
  product({
    id: "guardrails-oss",
    slug: "guardrails-oss",
    vendorId: "guardrails-ai",
    name: "Guardrails framework and Hub",
    positioning:
      "Open-source framework and Hub of validators (for example PII, jailbreak, toxic language and prompt-injection checks) that wrap LLM inputs and outputs.",
    primaryCategoryIds: ["ai-application-security"],
    adjacentCategoryIds: [],
    identityScopes: NOT_ID,
    deployment: ["open_source"],
    availability: "limited",
    availabilityNote:
      "Company acquired by Harvey on 9 Sep 2026. guardrailsai.com did not load on the check date; the Hub page did. Commercial availability not confirmed.",
    officialUrl: "https://guardrailsai.com/hub",
  }),
  product({
    id: "enkrypt-platform",
    slug: "enkrypt-platform",
    vendorId: "enkrypt-ai",
    name: "Enkrypt AI platform",
    positioning:
      "Continuous red teaming, policy-driven guardrails and monitoring for AI and agents, with compliance evidence.",
    primaryCategoryIds: ["ai-red-teaming", "ai-application-security"],
    adjacentCategoryIds: ["ai-governance"],
    identityScopes: NOT_ID,
    availabilityNote: "Pricing not published.",
    officialUrl: "https://www.enkryptai.com/",
  }),
  product({
    id: "trojai-platform",
    slug: "trojai-platform",
    vendorId: "trojai",
    name: "TrojAI (by A10 Networks)",
    positioning:
      "Build-time red teaming and runtime protection for models, applications and agents: prompt injection, data leakage, toxic content and tool abuse including rogue MCP servers.",
    primaryCategoryIds: ["ai-application-security", "ai-red-teaming"],
    adjacentCategoryIds: ["mcp-security"],
    identityScopes: NOT_ID,
    deployment: ["saas", "self_hosted", "hybrid"],
    availabilityNote:
      "A10 says it will integrate TrojAI into its security portfolio across on-premises, cloud and hybrid deployments.",
    officialUrl: "https://troj.ai/",
  }),
  product({
    id: "fortinet-fortiaigate",
    slug: "fortinet-fortiaigate",
    vendorId: "fortinet",
    name: "FortiAIGate (incl. Virtue AI)",
    positioning:
      "Self-hosted AI security and governance gateway: input and output guardrails on prompts, responses and MCP tool calls across text, images, audio, video and code; DLP; usage policies; and per-owner AI spend budgets.",
    primaryCategoryIds: ["ai-gateway", "ai-application-security"],
    adjacentCategoryIds: ["mcp-security", "ai-red-teaming"],
    identityScopes: NOT_ID,
    deployment: ["self_hosted"],
    availabilityNote:
      "virtueai.com serves this page. Fortinet says Virtue AI complements FortiAIGate; which Virtue AI features ship inside it is not stated.",
    officialUrl: "https://www.virtueai.com/",
  }),
  product({
    id: "whitematter-platform",
    slug: "whitematter-platform",
    vendorId: "whitematter",
    name: "WhiteMatter platform",
    positioning:
      "Govern and deploy, secure and observe, operationalize and optimize: agent inventory, pre-run testing, a Guardian Agent per agent that enforces policy before actions execute, identity carried down the delegation chain, and cost tracking.",
    primaryCategoryIds: ["agentic-runtime", "ai-governance"],
    adjacentCategoryIds: ["agent-identity", "mcp-security"],
    identityScopes: ["agent", "human"],
    availabilityNote:
      "Enforcement through a browser extension, endpoint agent, LLM and MCP gateways and runtime hooks. Pricing not published.",
    officialUrl: "https://whitematter.io/",
    useCaseIds: ["uc-agent"],
  }),
  product({
    id: "ziosec-offense",
    slug: "ziosec-offense",
    vendorId: "ziosec",
    name: "ZioSec Offense",
    positioning:
      "Continuous attack testing of AI agents across prompts, tools, memory and trust boundaries, delivered as a platform and API.",
    primaryCategoryIds: ["ai-red-teaming"],
    adjacentCategoryIds: ["pentest-program"],
    identityScopes: NOT_ID,
    availabilityNote: "Pricing not published.",
    officialUrl: "https://www.ziosec.com/",
  }),
  product({
    id: "ziosec-voidhawk",
    slug: "ziosec-voidhawk",
    vendorId: "ziosec",
    name: "Voidhawk",
    positioning:
      "Out-of-band attack visibility for apps and APIs fed from a CDN worker, grouping traffic into actors and intent, with optional scoped rule pushes into Cloudflare, Fastly or AWS edge controls.",
    primaryCategoryIds: ["waf-waap"],
    adjacentCategoryIds: ["api-security"],
    identityScopes: NOT_ID,
    availabilityNote: "Pricing not published.",
    officialUrl: "https://www.ziosec.com/",
  }),
  product({
    id: "zafran-platform",
    slug: "zafran-platform",
    vendorId: "zafran",
    name: "Zafran Exposure Graph",
    positioning:
      "Aggregates, normalizes and deduplicates findings from Zafran Discover and 100+ integrations, adds context and compensating-control coverage, and drives tickets and mitigations such as WAF rules.",
    primaryCategoryIds: ["it-vulnerability-management"],
    adjacentCategoryIds: ["ctem"],
    identityScopes: NOT_ID,
    availabilityNote: "Pricing not published.",
    officialUrl: "https://www.zafran.io/",
  }),
  product({
    id: "nagomi-platform",
    slug: "nagomi-platform",
    vendorId: "nagomi",
    name: "Nagomi Agentic Exposure Operations",
    positioning:
      "AI exposure eliminators that prioritize and close exposure paths, verify fixes and show where existing tool coverage is missing.",
    primaryCategoryIds: ["it-vulnerability-management"],
    adjacentCategoryIds: ["ctem"],
    identityScopes: NOT_ID,
    availabilityNote: "Pricing not published.",
    officialUrl: "https://nagomisecurity.com/",
  }),
  product({
    id: "seemplicity-aer",
    slug: "seemplicity-aer",
    vendorId: "seemplicity",
    name: "Seemplicity AI Exposure Response (AER)",
    positioning:
      "Validates exploitability, removes imminent threats and remediates autonomously downstream of exposure management.",
    primaryCategoryIds: ["it-vulnerability-management"],
    adjacentCategoryIds: ["ctem"],
    identityScopes: NOT_ID,
    availabilityNote: "Pricing not published.",
    officialUrl: "https://seemplicity.io/",
  }),
  product({
    id: "panaseer-ccm",
    slug: "panaseer-ccm",
    vendorId: "panaseer",
    name: "Panaseer Continuous Controls Monitoring",
    positioning:
      "Control-gap discovery across cyber control domains, owner accountability, framework-mapped evidence and board-level reporting.",
    primaryCategoryIds: ["grc-controls"],
    adjacentCategoryIds: ["security-asset-management"],
    identityScopes: NOT_ID,
    availabilityNote: "Pricing not published.",
    officialUrl: "https://panaseer.com/",
  }),
  product({
    id: "cymulate-platform",
    slug: "cymulate-platform",
    vendorId: "cymulate",
    name: "Cymulate exposure validation",
    positioning:
      "Threat validation, security controls optimization and detection engineering with Vero AI.",
    primaryCategoryIds: ["breach-simulation"],
    adjacentCategoryIds: ["ctem", "detection-engineering"],
    identityScopes: NOT_ID,
    availabilityNote: "Pricing not published.",
    officialUrl: "https://cymulate.com/",
  }),
  product({
    id: "picus-bas",
    slug: "picus-bas",
    vendorId: "picus",
    name: "Picus BAS",
    positioning:
      "Breach and attack simulation that tests what EDR, SIEM, firewall and WAF block and detect, ships fixes and re-validates.",
    primaryCategoryIds: ["breach-simulation"],
    adjacentCategoryIds: ["detection-engineering"],
    identityScopes: NOT_ID,
    availabilityNote: "One of three Picus products; pricing not published.",
    officialUrl: "https://www.picussecurity.com/",
  }),
  product({
    id: "picus-apv",
    slug: "picus-apv",
    vendorId: "picus",
    name: "Picus APV (Autonomous Pentesting)",
    positioning:
      "Executes real exploit chains against reachable assets in production to show what an attacker can reach.",
    primaryCategoryIds: ["autonomous-pentesting"],
    adjacentCategoryIds: ["ctem"],
    identityScopes: NOT_ID,
    availabilityNote: "One of three Picus products; pricing not published.",
    officialUrl: "https://www.picussecurity.com/",
  }),
  product({
    id: "picus-exv",
    slug: "picus-exv",
    vendorId: "picus",
    name: "Picus EXV (Exposure Validation)",
    positioning: "Proves exploitability without firing an exploit.",
    primaryCategoryIds: ["it-vulnerability-management"],
    adjacentCategoryIds: ["ctem", "breach-simulation"],
    identityScopes: NOT_ID,
    availabilityNote: "One of three Picus products; pricing not published.",
    officialUrl: "https://www.picussecurity.com/",
  }),
  product({
    id: "safebreach-platform",
    slug: "safebreach-platform",
    vendorId: "safebreach",
    name: "SafeBreach AI CTEM platform",
    positioning:
      "Exposure discovery, adversarial validation and AI-driven remediation run by SafeBreach Helm's three AI agents.",
    primaryCategoryIds: ["breach-simulation"],
    adjacentCategoryIds: ["ctem"],
    identityScopes: NOT_ID,
    availabilityNote: "Pricing not published.",
    officialUrl: "https://www.safebreach.com/",
  }),
  product({
    id: "safe-ctem",
    slug: "safe-ctem",
    vendorId: "safe-security",
    name: "SAFE CTEM AI Co-Worker",
    positioning:
      "Connects exposures to business context, validates exploitability and drives remediation to closure, powered by SafeX agents.",
    primaryCategoryIds: ["cyber-risk-quantification"],
    adjacentCategoryIds: ["ctem"],
    identityScopes: NOT_ID,
    availabilityNote: "Pricing not published.",
    officialUrl: "https://safe.security/",
  }),
  product({
    id: "safe-tprm",
    slug: "safe-tprm",
    vendorId: "safe-security",
    name: "SAFE TPRM AI Co-Worker",
    positioning:
      "Automates vendor intake, correlates vendor signals with contracts and evidence, prioritizes risk and coordinates action across the vendor lifecycle.",
    primaryCategoryIds: ["third-party-risk"],
    adjacentCategoryIds: [],
    identityScopes: NOT_ID,
    availabilityNote: "Pricing not published.",
    officialUrl: "https://safe.security/",
  }),
  product({
    id: "runzero-platform",
    slug: "runzero-platform",
    vendorId: "runzero",
    name: "runZero (a Dragos company)",
    positioning:
      "Agentless discovery of every asset, exposure and attack path across IT, OT, IoT, cloud and mobile, with segmentation validation.",
    primaryCategoryIds: ["security-asset-management"],
    adjacentCategoryIds: ["ctem", "ot-security"],
    identityScopes: NOT_ID,
    deployment: ["saas", "self_hosted"],
    availabilityNote:
      "Still sold standalone: Community Edition free up to 100 assets; runZero Platform from $5,000 (pricing page, checked 2026-12-09). Dragos says it will integrate runZero into the Dragos Platform.",
    officialUrl: "https://www.runzero.com/",
  }),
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
    id: "src-rem-sgnl-home",
    title: "CrowdStrike Falcon Next-Gen Identity Security (served at sgnl.ai)",
    url: "https://sgnl.ai/",
    publisher: "CrowdStrike",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "sgnl.ai serves CrowdStrike's Next-Gen Identity Security page: Continuous Identity, JIT privileged access and continuous authorization, and an Agentic Identity Provider.",
  },
  {
    id: "src-rem-sgnl-cs",
    title:
      "CrowdStrike to Acquire SGNL to Transform Identity Security for the AI Era",
    url: "https://www.crowdstrike.com/en-us/press-releases/crowdstrike-to-acquire-sgnl-to-transform-identity-security-for-ai-era/",
    publisher: "CrowdStrike",
    sourceType: "press_release",
    publishedAt: "2026-01-08",
    excerpt:
      "Definitive agreement to acquire SGNL, described as the runtime access enforcement layer between identity providers and SaaS and hyperscaler resources.",
  },
  {
    id: "src-rem-sgnl-sec",
    title:
      "CrowdStrike Form 10-Q, Acquisitions note (period ended 30 Apr 2026)",
    url: "https://www.sec.gov/Archives/edgar/data/1535527/000153552726000025/R18.htm",
    publisher: "CrowdStrike (SEC filing)",
    sourceType: "official_docs",
    publishedAt: null,
    excerpt:
      "On 20 Feb 2026 CrowdStrike acquired 100% of SGNL.AI, Inc.; total consideration included $627.9 million in cash, net of cash acquired.",
  },
  {
    id: "src-rem-oak-home",
    title: "The AI-Native Identity Operating System | Oak",
    url: "https://www.oak.id/",
    publisher: "Oak",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "One AI-born platform governing human, machine and AI agent identities from a single live graph; Oak White Gloves services.",
  },
  {
    id: "src-rem-oak-agents",
    title: "AI Agent Identity Governance | Oak",
    url: "https://www.oak.id/ai-agent-governance",
    publisher: "Oak",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Discovers SaaS, homegrown, shadow and custom agents, ties each to an accountable human, scores agent risk and runs continuous access review campaigns.",
  },
  {
    id: "src-rem-unosecur-home",
    title: "Unosecur | AI-Powered Identity Security for Every Identity",
    url: "https://www.unosecur.com/",
    publisher: "Unosecur",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Unified Identity Fabric: discover, monitor, audit and respond for humans, NHIs and AI agents; MITRE ATT&CK-aligned insights; Unosecur MCP Gateway.",
  },
  {
    id: "src-rem-aizome-how",
    title: "How aizome Works: Identity and Intent",
    url: "https://www.aizome.ai/how-it-works",
    publisher: "aizome",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Discovery through IdP, MDM, EDR and CASB; per-action authorization in LLM and MCP gateways; credentials brokered at execution; intent checks.",
  },
  {
    id: "src-rem-aizome-home",
    title: "Enterprise AI Agent Security, Made Accountable | aizome",
    url: "https://www.aizome.ai/",
    publisher: "aizome",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Discover, Govern, Contain: every agent gets an identity, a boundary and an owner; token and cost governance; inherits identity from Okta, Entra or SailPoint.",
  },
  {
    id: "src-rem-xage-home",
    title: "Xage Security | The Zero Trust Identity Platform",
    url: "https://xage.com/",
    publisher: "Xage Security",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "The Xage Fabric applies zero trust to users, machines, applications, workloads and AI agents across IT, OT, SaaS, cloud and AI environments.",
  },
  {
    id: "src-rem-ory-home",
    title: "Ory Agent Security and IAM",
    url: "https://www.ory.sh/",
    publisher: "Ory",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Customer Identity, B2B Identity and AI Agent Identity; open-source, OEL and Ory Network deployments.",
  },
  {
    id: "src-rem-pomerium-home",
    title: "Pomerium | Agentic security and zero trust access",
    url: "https://www.pomerium.com/",
    publisher: "Pomerium",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Identity-aware proxy evaluating identity, context and policy on every request; agent actions enforced for context and intent outside the model; per-user permissions in shared agent sessions.",
  },
  {
    id: "src-rem-kong-ai",
    title: "Kong AI Gateway",
    url: "https://konghq.com/products/kong-ai-gateway",
    publisher: "Kong",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Govern LLM, MCP and A2A traffic with one gateway; PII sanitization, semantic prompt guards, MCP auth, A2A authentication and audit.",
  },
  {
    id: "src-rem-obot-home",
    title: "Obot | Enterprise AI Control Plane & MCP Gateway",
    url: "https://obot.ai/",
    publisher: "Obot",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Control, audit and discover agents; host MCP servers behind one endpoint with SSO/OIDC and RBAC; fully open source and self-hostable; Obot Sentry scanning.",
  },
  {
    id: "src-rem-mcprun-home",
    title: "Connect your apps to AI on your terms | mcp.run",
    url: "https://www.mcp.run/",
    publisher: "mcp.run",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Turbo MCP: self-hosted MCP gateway with approved server registry, RBAC, OAuth and DCR, audited logs, DLP features and a kill switch for agent access.",
  },
  {
    id: "src-rem-lunar-home",
    title: "Lunar.dev | Enterprise MCP Gateway & AI Control Plane",
    url: "https://www.lunar.dev/",
    publisher: "Lunar.dev",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Agent inventory, identity-aligned attribution, real-time audit trails, enterprise MCP catalog, risk evaluation sandbox and time-bound access controls.",
  },
  {
    id: "src-rem-runlayer-anysource",
    title: "anysource.com (serves Runlayer)",
    url: "https://www.anysource.com/",
    publisher: "Runlayer",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "anysource.com serves Runlayer's homepage, 'The control layer for AI'.",
  },
  {
    id: "src-rem-f5-calypso-agree",
    title:
      "F5 to acquire CalypsoAI to bring advanced AI guardrails to large enterprises",
    url: "https://www.f5.com/company/news/press-releases/f5-to-acquire-calypsoai-to-bring-advanced-ai-guardrails-to-large-enterprises",
    publisher: "F5",
    sourceType: "press_release",
    publishedAt: "2025-09-11",
    excerpt:
      "Intent to acquire CalypsoAI for $180 million in purchase consideration financed primarily with cash; capabilities to be integrated into F5 ADSP.",
  },
  {
    id: "src-rem-f5-calypso-close",
    title:
      "F5 completes acquisition of CalypsoAI, introduces F5 AI Guardrails and F5 AI Red Team",
    url: "https://www.f5.com/company/blog/what-are-ai-guardrails",
    publisher: "F5",
    sourceType: "press_release",
    publishedAt: "2025-09-29",
    excerpt:
      "F5 completed its acquisition of CalypsoAI and introduced F5 AI Guardrails, runtime security for AI models and agents.",
  },
  {
    id: "src-rem-pangea-home",
    title: "Pangea | Security Guardrails for AI Applications",
    url: "https://pangea.cloud/",
    publisher: "Pangea",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "AI Security Platform with AI Detection and Response and AI guardrails; deploys via gateways, browser plugins and application code.",
  },
  {
    id: "src-rem-pangea-cs",
    title:
      "CrowdStrike to Acquire Pangea to Secure Every Layer of Enterprise AI",
    url: "https://www.crowdstrike.com/en-us/press-releases/crowdstrike-to-acquire-pangea-to-secure-every-layer-of-enterprise-ai/",
    publisher: "CrowdStrike",
    sourceType: "press_release",
    publishedAt: "2025-09-16",
    excerpt:
      "Definitive agreement to acquire Pangea to deliver AI Detection and Response (AIDR) on the Falcon platform.",
  },
  {
    id: "src-rem-pangea-sec",
    title:
      "CrowdStrike Form 10-Q, Acquisitions note (period ended 31 Jul 2026)",
    url: "https://www.sec.gov/Archives/edgar/data/1535527/000153552726000031/R19.htm",
    publisher: "CrowdStrike (SEC filing)",
    sourceType: "official_docs",
    publishedAt: null,
    excerpt:
      "On 26 Sep 2025 CrowdStrike acquired 100% of Pangea Cyber Corporation; total consideration included $212.1 million in cash, net of cash acquired.",
  },
  {
    id: "src-rem-guardrails-hub",
    title: "Guardrails Hub | Guardrails AI",
    url: "https://guardrailsai.com/hub",
    publisher: "Guardrails AI",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Catalog of guardrail validators for LLM inputs and outputs, including PII, jailbreak, toxic language and prompt-injection checks.",
  },
  {
    id: "src-rem-harvey-guardrails",
    title: "Guardrails AI Joins Harvey",
    url: "https://www.harvey.ai/blog/guardrails-ai-joins-harvey",
    publisher: "Harvey",
    sourceType: "press_release",
    publishedAt: "2026-09-09",
    excerpt:
      "Harvey announced its acquisition of Guardrails AI; the co-founders and team join Harvey's product and engineering organization.",
  },
  {
    id: "src-rem-enkrypt-home",
    title: "Enkrypt AI | AI Security Platform",
    url: "https://www.enkryptai.com/",
    publisher: "Enkrypt AI",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Agentic security and compliance: continuous red teaming, policy-driven guardrails and monitoring across modalities.",
  },
  {
    id: "src-rem-trojai-home",
    title: "TrojAI by A10 Networks | The Security Platform for Agentic AI",
    url: "https://troj.ai/",
    publisher: "TrojAI (A10 Networks)",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Visibility and enforcement for AI agents beyond the prompt layer; stops prompt injection, data leakage, toxic content and tool abuse including rogue MCP servers.",
  },
  {
    id: "src-rem-a10-trojai",
    title: "A10 Networks Acquires TrojAI Inc., Expanding AI Roadmap",
    url: "https://www.a10networks.com/news/press-releases/a10-networks-acquires-trojai-inc-expanding-ai-roadmap/",
    publisher: "A10 Networks",
    sourceType: "press_release",
    publishedAt: "2026-06-15",
    excerpt:
      "A10 Networks announced it has acquired TrojAI, which delivers build-time red teaming and runtime threat protection for AI.",
  },
  {
    id: "src-rem-virtue-fortiaigate",
    title:
      "FortiAIGate: AI Security and Governance Gateway (served at virtueai.com)",
    url: "https://www.virtueai.com/",
    publisher: "Fortinet",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "virtueai.com serves Fortinet's FortiAIGate page: self-hosted AI gateway with guardrails on prompts, outputs and MCP tool calls, DLP and spend budgets.",
  },
  {
    id: "src-rem-fortinet-virtue",
    title:
      "Fortinet Advances Continuous AI Protection with the Acquisition of Virtue AI",
    url: "https://www.fortinet.com/corporate/about-us/newsroom/press-releases/2026/fortinet-advances-continuous-ai-protection-with-the-acquisition-of-virtue-ai",
    publisher: "Fortinet",
    sourceType: "press_release",
    publishedAt: "2026-08-17",
    excerpt:
      "Fortinet announced it has acquired Virtue AI; red teaming, agent governance, continuous validation and guardrails complement FortiAIGate. Terms not disclosed.",
  },
  {
    id: "src-rem-whitematter-home",
    title: "WhiteMatter — Governance Across the Entire Agent Lifecycle",
    url: "https://whitematter.io/",
    publisher: "WhiteMatter",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Governs agents across endpoint, CI/CD, business apps and cloud AI platforms; Guardian Agent decides each action; QuilrAI is now WhiteMatter.",
  },
  {
    id: "src-rem-ziosec-home",
    title: "ZioSec — AI security starts with the attacker",
    url: "https://www.ziosec.com/",
    publisher: "ZioSec",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Voidhawk app and API attack visibility, ZioSec Offense agent testing, and AI security services.",
  },
  {
    id: "src-rem-zafran-home",
    title: "Zafran | Prevent exploitation at the speed of AI attacks",
    url: "https://www.zafran.io/",
    publisher: "Zafran",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Exposure Graph connecting findings to assets, network paths, runtime status, threat activity and the live configuration of existing controls.",
  },
  {
    id: "src-rem-nagomi-home",
    title: "Agentic Exposure Operations Platform | Nagomi Security",
    url: "https://nagomisecurity.com/platform",
    publisher: "Nagomi Security",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Four steps: always-on discovery, contextual investigation, targeted neutralization (one-click fixes the user authorizes: hardening configs, deploying controls or patching) and validated closure checked from the sensor.",
  },
  {
    id: "src-rem-seemplicity-home",
    title: "Autonomous Exposure Remediation | Seemplicity",
    url: "https://seemplicity.io/",
    publisher: "Seemplicity",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "AI Exposure Response validates that an exposure is real, eliminates the imminent threat and remediates autonomously.",
  },
  {
    id: "src-rem-panaseer-home",
    title: "Continuous Controls Monitoring | Panaseer",
    url: "https://panaseer.com/",
    publisher: "Panaseer",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Continuous Controls Monitoring: control-gap discovery, owner accountability, framework-mapped compliance evidence and business-level cyber reporting.",
  },
  {
    id: "src-rem-cymulate-home",
    title: "Cymulate | AI-Powered Exposure Validation",
    url: "https://cymulate.com/",
    publisher: "Cymulate",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Threat validation, security controls optimization and detection engineering with Vero AI.",
  },
  {
    id: "src-rem-picus-home",
    title: "Picus Autonomous Exposure Validation Platform",
    url: "https://www.picussecurity.com/",
    publisher: "Picus Security",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Three products: Picus BAS, Picus APV (autonomous pentesting) and Picus EXV (exposure validation).",
  },
  {
    id: "src-rem-safebreach-home",
    title: "SafeBreach | The AI CTEM Platform for the Enterprise",
    url: "https://www.safebreach.com/",
    publisher: "SafeBreach",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Continuous exposure discovery, adversarial validation and AI-driven remediation powered by SafeBreach Helm's three AI agents.",
  },
  {
    id: "src-rem-safe-home",
    title: "Autonomous Cyber Risk Management | SAFE",
    url: "https://safe.security/",
    publisher: "SAFE Security",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "SafeX workforce of 100+ agents; CTEM AI Co-Worker and TPRM AI Co-Worker.",
  },
  {
    id: "src-rem-runzero-home",
    title: "runZero: Exposure Management for the AI-attack era",
    url: "https://www.runzero.com/",
    publisher: "runZero",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Agentless asset, exposure and attack-path visibility across IT, OT, IoT, cloud and mobile; runZero is now a Dragos company.",
  },
  {
    id: "src-rem-a10-10q",
    title:
      "A10 Networks Form 10-Q, quarter ended 30 Sep 2026, Note 5 Acquisitions",
    url: "https://www.sec.gov/Archives/edgar/data/1580808/000162828026071687/aten-20260930.htm",
    publisher: "A10 Networks (SEC filing)",
    sourceType: "official_docs",
    publishedAt: "2026-11-06",
    excerpt:
      "On 15 Jun 2026 A10 completed the acquisition of TrojAI for $34.1 million in cash and $5.0 million in stock (the June-quarter 10-Q had stated a cash figure $0.6 million higher).",
  },
  {
    id: "src-rem-cs-falcon-guardian",
    title: "Falcon Guardian: AIDR & AI Agent Security | CrowdStrike",
    url: "https://www.crowdstrike.com/en-us/platform/falcon-aidr-ai-detection-and-response/",
    publisher: "CrowdStrike",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "FAQ: Falcon Guardian is CrowdStrike's flagship AIDR solution. The page covers agent discovery, governance, an AI gateway and an AI kill switch; it does not name Pangea.",
  },
  {
    id: "src-rem-runzero-pricing",
    title: "runZero Pricing",
    url: "https://www.runzero.com/pricing/",
    publisher: "runZero",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Community Edition free for up to 100 assets; runZero Platform starts at $5,000.",
  },
  {
    id: "src-rem-dragos-runzero",
    title:
      "Dragos Acquires NetRise and runZero to Expand its xOT Cybersecurity Platform",
    url: "https://www.dragos.com/resources/press-release/dragos-acquires-netrise-and-runzero",
    publisher: "Dragos",
    sourceType: "press_release",
    publishedAt: "2026-09-21",
    excerpt:
      "Dragos announced it has officially acquired NetRise and runZero following the close of Accenture's majority investment in Dragos.",
  },
];

export const sacrRemainingSources: Source[] = seeds.map((seed) => ({
  id: seed.id,
  title: seed.title,
  url: seed.url,
  canonicalUrl: seed.url,
  publisher: seed.publisher,
  sourceType: seed.sourceType,
  publishedAt: seed.publishedAt,
  retrievedAt: CHECKED,
  volatility: seed.sourceType === "vendor_marketing" ? "fast" : "stable",
  excerpt: seed.excerpt,
}));

type ClaimSeed = [
  id: string,
  subject: string,
  sourceId: string,
  capabilityId: string | null,
  confidence: Claim["confidence"],
  statement: string,
  notes: string,
];
const V = (id: string) => `vendor:${id}`;

const claimSeeds: ClaimSeed[] = [
  // Ownership
  [
    "claim-rem-sgnl-agree",
    V("sgnl"),
    "src-rem-sgnl-cs",
    null,
    "high",
    "CrowdStrike's 8 Jan 2026 release says it signed a definitive agreement to acquire SGNL and describes SGNL as the runtime access enforcement layer between identity providers and the SaaS and hyperscaler resources that people, NHIs and AI agents access.",
    "Acquirer's release.",
  ],
  [
    "claim-rem-sgnl-close",
    V("sgnl"),
    "src-rem-sgnl-sec",
    null,
    "high",
    "CrowdStrike's 10-Q says it acquired 100% of SGNL.AI, Inc. on 20 Feb 2026, with total consideration including $627.9 million in cash, net of cash acquired.",
    "SEC filing; replacement equity awards are separate.",
  ],
  [
    "claim-rem-pangea-agree",
    V("pangea"),
    "src-rem-pangea-cs",
    null,
    "high",
    "CrowdStrike's 16 Sep 2025 release says it signed a definitive agreement to acquire Pangea to deliver AI Detection and Response (AIDR) on the Falcon platform.",
    "Acquirer's release.",
  ],
  [
    "claim-rem-pangea-close",
    V("pangea"),
    "src-rem-pangea-sec",
    null,
    "high",
    "CrowdStrike's 10-Q says it acquired 100% of Pangea Cyber Corporation on 26 Sep 2025, with total consideration including $212.1 million in cash, net of cash acquired.",
    "SEC filing.",
  ],
  [
    "claim-rem-calypso-agree",
    V("calypsoai"),
    "src-rem-f5-calypso-agree",
    null,
    "high",
    "F5's 11 Sep 2025 release announced its intent to acquire CalypsoAI for $180 million in purchase consideration financed primarily with cash.",
    "Acquirer's release.",
  ],
  [
    "claim-rem-calypso-close",
    V("calypsoai"),
    "src-rem-f5-calypso-close",
    null,
    "high",
    "F5's 29 Sep 2025 post says F5 completed its acquisition of CalypsoAI and introduced F5 AI Guardrails and F5 AI Red Team.",
    "Acquirer's post.",
  ],
  [
    "claim-rem-trojai-close",
    V("trojai"),
    "src-rem-a10-trojai",
    null,
    "high",
    "A10 Networks' 15 Jun 2026 release says it has acquired TrojAI, which provides build-time red teaming and runtime threat protection for AI models, applications and agents.",
    "Acquirer's release. A 10-Q states a price; it was not loaded in full, so no price is adopted.",
  ],
  [
    "claim-rem-virtue-close",
    V("virtue-ai"),
    "src-rem-fortinet-virtue",
    null,
    "high",
    "Fortinet's 17 Aug 2026 release says it has acquired Virtue AI and that financial terms were not disclosed.",
    "Acquirer's release.",
  ],
  [
    "claim-rem-guardrails-close",
    V("guardrails-ai"),
    "src-rem-harvey-guardrails",
    null,
    "high",
    "Harvey's 9 Sep 2026 post announced its acquisition of Guardrails AI and said the co-founders and team will join Harvey's product and engineering organization.",
    "Acquirer's post. Harvey is a legal AI company, not a security vendor.",
  ],
  [
    "claim-rem-runzero-close",
    V("runzero"),
    "src-rem-dragos-runzero",
    null,
    "high",
    "Dragos's 21 Sep 2026 release says it has officially acquired NetRise and runZero, following the close of Accenture's majority investment in Dragos.",
    "Acquirer's release.",
  ],
  [
    "claim-rem-anysource",
    V("runlayer"),
    "src-rem-runlayer-anysource",
    null,
    "medium",
    "anysource.com serves Runlayer's homepage, consistent with Anysource being Runlayer's former name.",
    "Court filings and company profiles refer to 'Anysource, Inc. d/b/a Runlayer'; those were seen in search results only.",
  ],
  // Identity and agent access
  [
    "claim-rem-sgnl-jit",
    "sgnl-continuous-identity",
    "src-rem-sgnl-home",
    "cap-jit-human",
    "medium",
    "The page served at sgnl.ai says CrowdStrike replaces standing access with just-in-time privileged access and continuous authorization across SaaS, cloud infrastructure, endpoints and enterprise resources.",
    "CrowdStrike marketing on the former SGNL domain.",
  ],
  [
    "claim-rem-oak-agent-owner",
    "oak-platform",
    "src-rem-oak-agents",
    "cap-agent-inventory",
    "medium",
    "Oak's agent governance page says it discovers SaaS, homegrown, shadow and custom agents and ties each one to an accountable human in one graph.",
    "Discovery method per agent type not described.",
  ],
  [
    "claim-rem-oak-uar",
    "oak-platform",
    "src-rem-oak-agents",
    "cap-certification",
    "medium",
    "Oak's agent governance page says Oak scores each agent's risk and runs continuous, contextualized access review campaigns from it.",
    "Whether reviews revoke access directly is not stated.",
  ],
  [
    "claim-rem-unosecur-graph",
    "unosecur-platform",
    "src-rem-unosecur-home",
    "cap-ispm-correlation",
    "medium",
    "Unosecur's homepage says it builds an inventory of humans, non-humans and AI agents and maps every access path through graph-powered visualizations.",
    "Connector coverage not checked.",
  ],
  [
    "claim-rem-unosecur-mcp",
    "unosecur-platform",
    "src-rem-unosecur-home",
    null,
    "low",
    "Unosecur's homepage says it supports MCP-connected AI agents natively through the Unosecur MCP Gateway.",
    "What the gateway enforces is not described.",
  ],
  [
    "claim-rem-aizome-decision",
    "aizome-platform",
    "src-rem-aizome-how",
    "cap-agent-decision",
    "medium",
    "aizome's how-it-works page says authorization is evaluated per action at execution in its LLM Gateway, scoped to what both the user and the agent are allowed to do, and that actions outside an intent-based Execution Matrix are blocked before execution.",
    "Requires routing agents through aizome's gateways.",
  ],
  [
    "claim-rem-aizome-owner",
    "aizome-platform",
    "src-rem-aizome-home",
    "cap-agent-inventory",
    "medium",
    "aizome's homepage says every AI agent, MCP and skill is mapped within hours and every agent gets an identity, a boundary and an owner.",
    "Counts shown on the homepage are illustrative.",
  ],
  [
    "claim-rem-xage-fabric",
    "xage-fabric",
    "src-rem-xage-home",
    null,
    "medium",
    "Xage's homepage says the Xage Fabric applies zero trust to users, machines, applications, workloads and AI agents across the organization.",
    "Analyst recognition on the page is not adopted.",
  ],
  [
    "claim-rem-ory-lines",
    "ory-agent-iam",
    "src-rem-ory-home",
    null,
    "medium",
    "Ory's homepage lists Customer Identity (CIAM), B2B Identity and AI Agent Identity, and open-source, OEL and Ory Network deployment options.",
    "Usage counts on the page are vendor figures and are not adopted.",
  ],
  // Gateways
  [
    "claim-rem-pomerium-decision",
    "pomerium-proxy",
    "src-rem-pomerium-home",
    "cap-agent-decision",
    "medium",
    "Pomerium's homepage says it evaluates identity, context and policy on every request and enforces agent actions for correct context and intent outside the model, keeping each user's permissions separate in shared agent sessions.",
    "Supported agent frameworks not listed on the homepage.",
  ],
  [
    "claim-rem-kong-ai",
    "kong-ai-gateway",
    "src-rem-kong-ai",
    null,
    "medium",
    "Kong's AI Gateway page says one gateway governs LLM, MCP and agent-to-agent traffic, with MCP auth for server access control and centralized authentication and audit for A2A calls.",
    "Analyst recognition on the page is not adopted.",
  ],
  [
    "claim-rem-obot",
    "obot-control-plane",
    "src-rem-obot-home",
    null,
    "medium",
    "Obot's homepage says it sets policies on what agents can do, logs every tool call and LLM request, discovers shadow agents, MCPs and skills, and is fully open source and self-hostable.",
    "Edition boundaries not checked.",
  ],
  [
    "claim-rem-turbomcp",
    "turbo-mcp",
    "src-rem-mcprun-home",
    null,
    "medium",
    "mcp.run's homepage describes Turbo MCP as a self-hosted MCP gateway with an admin-approved server registry, audited logs, DLP features and a kill switch that removes agent access without blocking human access.",
    "Operating company not named on the page.",
  ],
  [
    "claim-rem-lunar",
    "lunar-mcp-gateway",
    "src-rem-lunar-home",
    null,
    "medium",
    "Lunar.dev's homepage describes agent inventory, mapping every action to a verified user identity, an admin-vetted MCP catalog and intent-aware, time-bound access controls enforced at the gateway.",
    "Agent owner assignment is not described, so the agent inventory cell stays empty.",
  ],
  // AI runtime
  [
    "claim-rem-pangea-platform",
    "pangea-ai-security",
    "src-rem-pangea-home",
    null,
    "medium",
    "Pangea's homepage says its AI Security Platform offers AI Detection and Response and AI guardrails and deploys via gateways, browser plugins and application code.",
    "OWASP coverage figure on the page is a vendor claim.",
  ],
  [
    "claim-rem-guardrails-hub",
    "guardrails-oss",
    "src-rem-guardrails-hub",
    null,
    "medium",
    "The Guardrails Hub lists validators such as Detect PII, Detect Jailbreak, toxic language and prompt-injection checks for LLM inputs and outputs.",
    "Open-source catalog page.",
  ],
  [
    "claim-rem-enkrypt",
    "enkrypt-platform",
    "src-rem-enkrypt-home",
    null,
    "medium",
    "Enkrypt AI's homepage describes continuous, use-case-specific red teaming, translating AI policy into runtime protection, and monitoring for new threats.",
    "Time-to-certify and protection percentages on the page are not adopted.",
  ],
  [
    "claim-rem-trojai",
    "trojai-platform",
    "src-rem-trojai-home",
    null,
    "medium",
    "TrojAI's homepage says it stops prompt injection, data leakage, toxic content and tool abuse, including rogue MCP servers, unauthorized access and tool tampering.",
    "Site now branded 'TrojAI by A10 Networks'.",
  ],
  [
    "claim-rem-fortiaigate",
    "fortinet-fortiaigate",
    "src-rem-virtue-fortiaigate",
    null,
    "medium",
    "The FortiAIGate page served at virtueai.com says input and output guardrails inspect prompts, responses and MCP tool calls for prompt injection, jailbreaks and data leaks, and that budgets cap AI spend per owner.",
    "Which Virtue AI features ship inside FortiAIGate is not stated.",
  ],
  [
    "claim-rem-whitematter",
    "whitematter-platform",
    "src-rem-whitematter-home",
    "cap-agent-decision",
    "medium",
    "WhiteMatter's homepage says a Guardian Agent paired with every agent enforces runtime policy before an action executes, and that one policy engine decides at the browser, endpoint, LLM and MCP gateways and agent runtime.",
    "Surface coverage depends on which components are deployed.",
  ],
  [
    "claim-rem-ziosec",
    "ziosec-offense",
    "src-rem-ziosec-home",
    null,
    "medium",
    "ZioSec's homepage says ZioSec Offense attacks the agents a company runs to find exploitable behavior across prompts, tools, memory and trust boundaries.",
    "Services and Voidhawk are separate offerings on the same page.",
  ],
  // Exposure and validation
  [
    "claim-rem-zafran",
    "zafran-platform",
    "src-rem-zafran-home",
    null,
    "medium",
    "Zafran's homepage says its Exposure Graph connects each finding to its asset, network path, runtime status and threat activity and reads the live configuration of existing controls to see what protects the asset.",
    "Customer quote not adopted.",
  ],
  [
    "claim-rem-nagomi",
    "nagomi-platform",
    "src-rem-nagomi-home",
    null,
    "medium",
    "Nagomi's platform page describes agents that continuously discover and investigate exposure paths, propose fixes that the user authorizes in one click (hardening configs, deploying controls or patching), and verify from the sensor that each fix holds.",
    "Rechecked 2026-12-09 on the platform page; the earlier claim used the thinner homepage. Customer quotes not adopted.",
  ],
  [
    "claim-rem-seemplicity",
    "seemplicity-aer",
    "src-rem-seemplicity-home",
    null,
    "medium",
    "Seemplicity's homepage says AI Exposure Response validates that an exposure is real, eliminates the imminent threat and remediates autonomously.",
    "Customer percentages and savings figures not adopted.",
  ],
  [
    "claim-rem-panaseer",
    "panaseer-ccm",
    "src-rem-panaseer-home",
    null,
    "medium",
    "Panaseer's homepage describes Continuous Controls Monitoring that discovers hidden control gaps, distributes accountability to control owners and produces evidence-based, framework-mapped compliance reports.",
    "Metrics listed on the page are vendor figures.",
  ],
  [
    "claim-rem-cymulate",
    "cymulate-platform",
    "src-rem-cymulate-home",
    null,
    "medium",
    "Cymulate's homepage describes continuous threat and attack simulation against MITRE ATT&CK, orchestrated security control updates, and Vero AI mapping SIEM rules to attack scenarios to validate and create detections.",
    "Analyst badge not adopted.",
  ],
  [
    "claim-rem-picus",
    "picus-bas",
    "src-rem-picus-home",
    null,
    "medium",
    "Picus's homepage lists three products: Picus BAS, Picus APV for autonomous pentesting against reachable assets, and Picus EXV, which proves exploitability without firing an exploit.",
    "CVE statistics on the page are not adopted.",
  ],
  [
    "claim-rem-safebreach",
    "safebreach-platform",
    "src-rem-safebreach-home",
    null,
    "medium",
    "SafeBreach's homepage describes an AI CTEM platform combining continuous exposure discovery, adversarial validation and AI-driven remediation, powered by SafeBreach Helm's three AI agents.",
    "Attack-execution counts are vendor figures.",
  ],
  [
    "claim-rem-safe",
    "safe-tprm",
    "src-rem-safe-home",
    null,
    "medium",
    "SAFE's homepage describes SafeX agents powering a CTEM AI Co-Worker and a TPRM AI Co-Worker that automates intake, correlates vendor signals with contracts and evidence, and prioritizes risk.",
    "Analyst placement on the page is not adopted.",
  ],
  [
    "claim-rem-runzero",
    "runzero-platform",
    "src-rem-runzero-home",
    null,
    "medium",
    "runZero's homepage describes discovering every asset, exposure and attack path across IT, OT, IoT, cloud and mobile with no agents, authentication or appliances, and says runZero is now a Dragos company.",
    "Packaging inside the Dragos Platform not confirmed.",
  ],
  [
    "claim-rem-trojai-price",
    V("trojai"),
    "src-rem-a10-10q",
    null,
    "high",
    "A10 Networks' 10-Q for the quarter ended 30 Sep 2026 says it completed the acquisition of TrojAI on 15 Jun 2026 for $34.1 million in cash and $5.0 million in stock.",
    "SEC filing. The June-quarter 10-Q stated $34.7 million in cash; the later filing is used.",
  ],
  [
    "claim-rem-pangea-guardian",
    V("pangea"),
    "src-rem-cs-falcon-guardian",
    null,
    "medium",
    "CrowdStrike's AIDR page calls Falcon Guardian its flagship AIDR solution, covering agent discovery, governance policy, an AI gateway and an AI kill switch.",
    "The page does not name Pangea. The link to Pangea comes from CrowdStrike's acquisition release, which said Pangea would deliver AIDR.",
  ],
  [
    "claim-rem-runzero-pricing",
    "runzero-platform",
    "src-rem-runzero-pricing",
    null,
    "high",
    "runZero's pricing page offers a free Community Edition for up to 100 assets and a runZero Platform license starting at $5,000.",
    "Shows runZero is still sold standalone after the Dragos acquisition.",
  ],
];

const sourceById = Object.fromEntries(
  sacrRemainingSources.map((s) => [s.id, s]),
);

export const sacrRemainingClaims: Claim[] = claimSeeds.map(
  ([id, subject, sourceId, capabilityId, confidence, statement, notes]) => {
    const isVendor = subject.startsWith("vendor:");
    const source = sourceById[sourceId];
    return {
      id,
      statement,
      subjectType: isVendor ? "vendor" : "product",
      subjectId: isVendor ? subject.slice("vendor:".length) : subject,
      capabilityId,
      polarity: "asserts",
      sourceId,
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
      notes: `${notes} ${DOC}`,
    };
  },
);

const acq = (
  id: string,
  vendorId: string,
  date: string,
  title: string,
  summary: string,
  sourceId: string,
): CatalogEvent => ({
  id,
  vendorId,
  date,
  kind: "acquisition",
  title,
  summary,
  sourceId,
});

export const sacrRemainingEvents: CatalogEvent[] = [
  acq(
    "evt-crowdstrike-sgnl-agree",
    "sgnl",
    "2026-01-08",
    "CrowdStrike agrees to acquire SGNL",
    "Definitive agreement; SGNL becomes Continuous Identity in Falcon Next-Gen Identity Security.",
    "src-rem-sgnl-cs",
  ),
  acq(
    "evt-crowdstrike-sgnl-close",
    "sgnl",
    "2026-02-20",
    "CrowdStrike completes the SGNL acquisition",
    "10-Q: 100% of SGNL.AI, Inc. acquired; $627.9M in cash, net of cash acquired.",
    "src-rem-sgnl-sec",
  ),
  acq(
    "evt-crowdstrike-pangea-agree",
    "pangea",
    "2025-09-16",
    "CrowdStrike agrees to acquire Pangea",
    "Definitive agreement to deliver AI Detection and Response (AIDR).",
    "src-rem-pangea-cs",
  ),
  acq(
    "evt-crowdstrike-pangea-close",
    "pangea",
    "2025-09-26",
    "CrowdStrike completes the Pangea acquisition",
    "10-Q: 100% of Pangea Cyber Corporation acquired; $212.1M in cash, net of cash acquired.",
    "src-rem-pangea-sec",
  ),
  acq(
    "evt-f5-calypsoai-agree",
    "calypsoai",
    "2025-09-11",
    "F5 announces intent to acquire CalypsoAI",
    "$180M purchase consideration, financed primarily with cash.",
    "src-rem-f5-calypso-agree",
  ),
  acq(
    "evt-f5-calypsoai-close",
    "calypsoai",
    "2025-09-29",
    "F5 completes the CalypsoAI acquisition",
    "F5 introduces F5 AI Guardrails and F5 AI Red Team.",
    "src-rem-f5-calypso-close",
  ),
  acq(
    "evt-a10-trojai-close",
    "trojai",
    "2026-06-15",
    "A10 Networks acquires TrojAI",
    "Announced as completed; A10 plans to integrate TrojAI into its security portfolio.",
    "src-rem-a10-trojai",
  ),
  acq(
    "evt-fortinet-virtue-close",
    "virtue-ai",
    "2026-08-17",
    "Fortinet acquires Virtue AI",
    "Announced as completed; complements FortiAIGate. Terms not disclosed.",
    "src-rem-fortinet-virtue",
  ),
  acq(
    "evt-harvey-guardrails-close",
    "guardrails-ai",
    "2026-09-09",
    "Harvey acquires Guardrails AI",
    "Team joins Harvey's product and engineering organization.",
    "src-rem-harvey-guardrails",
  ),
  acq(
    "evt-dragos-runzero-close",
    "runzero",
    "2026-09-21",
    "Dragos acquires runZero",
    "Acquired alongside NetRise after Accenture's majority investment in Dragos closed.",
    "src-rem-dragos-runzero",
  ),
];
