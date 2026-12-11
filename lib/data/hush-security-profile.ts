import type { CatalogEvent, Claim, Product, Source, Vendor } from "../schema";

// Hush Security as a catalog record: one vendor, one platform product, sources, claims and dated events.
// Promotes the candidate research in docs/market-research/hush-security-profile.md (checked 2026-12-03)
// and adds a 2026-12-08 refresh of the homepage and four releases the profile did not yet cite,
// plus a 2026-12-09 read of the docs on deployments, discovery integrations and access connectors.
// Vendor-published claims only; nothing here is independently tested. Customer results stay vendor-reported.
// No relationships are added: shared NHI and agent-identity labels do not make another vendor a direct competitor.

const REFRESHED = "2026-12-08";
const PROFILE_CHECK = "2026-12-03";
const CONNECTIONS_CHECK = "2026-12-09";
const DOC = "See docs/market-research/hush-security-profile.md.";

export const hushVendors: Vendor[] = [
  {
    id: "hush-security",
    slug: "hush-security",
    name: "Hush Security",
    formerNames: [],
    website: "https://www.hush.security/",
    positioning:
      'Identity platform for AI agents and non-human identities. The homepage leads with "IAM for AI agents" and groups the product into three layers: securing agents (discovery, an Agent Identity Provider and an access gateway), securing NHIs (runtime inventory, owners and lifecycle) and secretless access (verified workload identity and just-in-time credentials). The September 2025 launch led with replacing vault-managed static secrets; agent identity became the headline in 2026.',
    primaryCategoryIds: ["nhi", "agent-identity"],
    adjacentCategoryIds: [
      "wim",
      "secrets-management",
      "secrets-detection",
      "agentic-runtime",
    ],
    identityScopes: ["nhi", "agent"],
    verificationStatus: "research_candidate",
    openQuestions: [
      "Agent identity is the current headline. Is it also the paid entry point, or do deals still start from NHI discovery or secretless access?",
      "Which agent platforms and gateways can enforce an approval or deny on a tool call today, beyond Hush's own gateway?",
      "For the dynamic database and SaaS connectors, how long do issued credentials last, and how fast does revocation take effect? Hush's pages say only that it revokes them when access is no longer required.",
      "The Series A release names Akamai as a strategic investor but no lead. Who led the round?",
    ],
    facts: [
      {
        label: "Funding",
        value:
          "$30M Series A, Jul 2026 (Akamai strategic, Battery Ventures, YL Ventures); $41M total",
        sourceId: "src-hush-series-a",
      },
    ],
  },
];

export const hushProducts: Product[] = [
  {
    id: "hush-security-platform",
    slug: "hush-security-platform",
    vendorId: "hush-security",
    name: "Hush Security platform",
    positioning:
      "One platform sold in three layers. For agents: discovery across endpoints, SaaS, cloud and clusters, an Agent Identity Provider that registers each agent with an owner and delegated access alongside the workforce IdP, and an access gateway with approvals, a kill switch and audit. For NHIs: runtime evidence of which credentials are actually used, owners and posture. For workloads: SPIFFE-based identity and just-in-time credentials that replace static secrets, including for databases, APIs, MCP tools and non-OAuth apps.",
    primaryCategoryIds: ["nhi", "agent-identity"],
    adjacentCategoryIds: ["wim", "secrets-management", "agentic-runtime"],
    deployment: ["saas", "hybrid"],
    identityScopes: ["nhi", "agent"],
    availability: "generally_available",
    availabilityNote:
      "Unified Access Management Platform GA announced 24 Feb 2026; Agent Identity Provider GA announced 30 Nov 2026. Discovery uses API integrations plus a Kubernetes or eBPF sensor; September 2026 release notes add a Kubernetes on-premises gateway option and list MDM endpoint discovery as beta. A Free Forever plan is published; its caps are stated in different units on different pages (apps, identities, policies, protected agents). The AWS Marketplace Starter Pack has a published annual package price; the enterprise licensing formula and included capacity remain undisclosed.",
    officialUrl: "https://www.hush.security/",
    useCaseIds: ["uc-nhi", "uc-agent", "uc-wim"],
  },
];

type SourceSeed = {
  id: string;
  title: string;
  url: string;
  sourceType: Source["sourceType"];
  publishedAt: string | null;
  retrievedAt: string;
  excerpt: string;
};

const seeds: SourceSeed[] = [
  {
    id: "src-hush-home",
    title: "Hush Security homepage",
    url: "https://www.hush.security/",
    sourceType: "vendor_marketing",
    publishedAt: null,
    retrievedAt: REFRESHED,
    excerpt:
      "Leads with IAM for AI agents and the NHIs they run on. Three layers: secure every agent (discovery, Agent Identity Provider, agentic access gateway), secure every NHI (runtime visibility, ownership and lifecycle, posture), go secretless (SPIFFE-based workload identity, JIT credentials, legacy apps).",
  },
  {
    id: "src-hush-about",
    title: "About Hush Security",
    url: "https://www.hush.security/about/",
    sourceType: "vendor_marketing",
    publishedAt: null,
    retrievedAt: PROFILE_CHECK,
    excerpt:
      "Founders listed as Micha Rave (CEO), Chen Nisnkorn (CCO), Shmulik Ladkani (CTO) and Alon Horowitz (VP R&D).",
  },
  {
    id: "src-hush-seed",
    title:
      "Hush Security Emerges from Stealth with Secretless Machine Access Platform, Ending the Need for Vaults",
    url: "https://www.hush.security/news/hush-security-emerges-from-stealth-with-secretless-machine-access-platform-ending-the-need-for-vaults/",
    sourceType: "press_release",
    publishedAt: "2025-09-10",
    retrievedAt: PROFILE_CHECK,
    excerpt:
      "Stealth launch with $11M from Battery Ventures and YL Ventures, positioned on replacing vault-managed static machine credentials with policy-based access.",
  },
  {
    id: "src-hush-cert-intel",
    title:
      "Hush Security Launches Runtime Certificate Intelligence with Post-Quantum Readiness Detection",
    url: "https://www.hush.security/news/hush-security-launches-runtime-certificate-intelligence-with-post-quantum-readiness-detection/",
    sourceType: "press_release",
    publishedAt: "2025-10-10",
    retrievedAt: REFRESHED,
    excerpt:
      "Adds runtime certificate intelligence to the Secretless Access Management Platform: detects certificate usage at runtime, validates encryption posture and flags certificates that are not post-quantum ready.",
  },
  {
    id: "src-hush-uam-ga",
    title:
      "Hush Security Launches the First Unified Access Management Platform for Agentic AI and Non-Human Identities",
    url: "https://www.hush.security/news/hush-security-launches-the-first-unified-access-management-platform-for-agentic-ai-and-non-human-identities/",
    sourceType: "press_release",
    publishedAt: "2026-02-24",
    retrievedAt: REFRESHED,
    excerpt:
      "GA of the Unified Access Management Platform: runtime visibility and discovery plus centralized access that provisions scoped JIT credentials from verified workload identity. Introduces Effective Identity Access for merged agent and user permissions.",
  },
  {
    id: "src-hush-series-a",
    title:
      "Hush Security Raises $30M to Close the AI Agent Governance Gap, with Akamai Joining as Strategic Investor",
    url: "https://www.hush.security/news/hush-security-raises-30m-to-close-the-ai-agent-governance-gap-with-akamai-joining-as-strategic-investor/",
    sourceType: "press_release",
    publishedAt: "2026-07-28",
    retrievedAt: REFRESHED,
    excerpt:
      "$30M Series A with Akamai joining Battery Ventures and YL Ventures; $41M total. Kyndryl has deployed Hush internally and begun reselling it. Funds go to US engineering and sales, enterprise IAM and agentic integrations, and partnerships.",
  },
  {
    id: "src-hush-mcp-research",
    title:
      "New Research Finds 1 in 8 Credentials in Public MCP Config Files Are Hardcoded Secrets",
    url: "https://www.hush.security/news/new-research-finds-1-in-8-credentials-in-public-mcp-config-files-are-hardcoded-secrets-and-most-scanning-cant-see-them/",
    sourceType: "press_release",
    publishedAt: "2026-09-17",
    retrievedAt: REFRESHED,
    excerpt:
      "Vendor analysis of about 82,000 public MCP configuration files: 12% of credential slots hardcode a secret and 55% of those have no vendor-recognizable token shape.",
  },
  {
    id: "src-hush-sep-2026-release-notes",
    title: "Hush release notes, September 2026",
    url: "https://docs.hush.security/knowledgebase/docs/release-notes/2026/09-2026",
    sourceType: "official_docs",
    publishedAt: null,
    retrievedAt: PROFILE_CHECK,
    excerpt:
      "Agent discovery from AWS AgentCore, Bedrock and Vertex AI; MDM endpoint discovery in beta; Active Directory and Auth0 discovery; Kubernetes on-premises gateway option and Terraform resources for gateway policy.",
  },
  {
    id: "src-hush-aidp",
    title:
      "Hush Security Introduces Agent Identity Provider (AIdP) to Secure the Agentic Workforce Without Standing Secrets",
    url: "https://www.hush.security/news/hush-security-introduces-agent-identity-provider-aidp-to-secure-the-agentic-workforce-without-standing-secrets/",
    sourceType: "press_release",
    publishedAt: "2026-11-30",
    retrievedAt: REFRESHED,
    excerpt:
      "GA of Hush AIdP: agent registration and lifecycle, scoped just-in-time access, delegated workflows across hops, and enforcement and audit on calls to MCP servers, APIs and enterprise resources.",
  },
  {
    id: "src-hush-wag-blog",
    title: "Building on WAG: From Agent Identity to Enterprise Control",
    url: "https://www.hush.security/blog/building-on-wag-from-agent-identity-to-enterprise-control/",
    sourceType: "vendor_marketing",
    publishedAt: "2026-12-10",
    retrievedAt: "2026-12-10",
    excerpt:
      "Hush CTO blog: Hush is adding WAG support, both accepting WAG credentials as one more way to prove an agent's identity and issuing them for agents customers run themselves. Positions Hush AIdP and the Hush Identity Gateway as the layer for acting on behalf of a person, delegation chains, per-call policy and one audit trail.",
  },
  {
    id: "src-hush-agents-page",
    title: "Hush for AI Agents",
    url: "https://www.hush.security/hush-for-ai-agents/",
    sourceType: "vendor_marketing",
    publishedAt: null,
    retrievedAt: PROFILE_CHECK,
    excerpt:
      "Register each agent and owner, apply per-tool approval or denial, delegated access and an audit record of actor, user, resource and decision. Hush offers its own gateway and says customers can bring an existing gateway.",
  },
  {
    id: "src-hush-nhi-page",
    title: "Hush for Non-Human Identities",
    url: "https://www.hush.security/hush-for-non-human-identities/",
    sourceType: "vendor_marketing",
    publishedAt: null,
    retrievedAt: PROFILE_CHECK,
    excerpt:
      "Find the workloads using a credential, the services they reach and observed versus granted permissions. Lifecycle assigns a person or team and supports reassignment or revocation when an owner leaves.",
  },
  {
    id: "src-hush-secretless-page",
    title: "Hush Secretless Access",
    url: "https://www.hush.security/hush-secretless-access/",
    sourceType: "vendor_marketing",
    publishedAt: null,
    retrievedAt: PROFILE_CHECK,
    excerpt:
      "Map a static credential's dependencies, generate policy from usage, apply it through infrastructure as code and issue short-lived access to a verified workload; the app can keep reading the same environment variable.",
  },
  {
    id: "src-hush-gemini-docs",
    title: "Gemini AI connector — Hush documentation",
    url: "https://docs.hush.security/knowledgebase/docs/access/connectors/gemini-ai-connector",
    sourceType: "official_docs",
    publishedAt: null,
    retrievedAt: PROFILE_CHECK,
    excerpt:
      "Connector issues a short-lived Gemini API key on demand and expires it; Hush authenticates upstream with workload federation or a service account key.",
  },
  {
    id: "src-hush-docs-connections",
    title: "Connections overview — Hush documentation",
    url: "https://docs.hush.security/knowledgebase/docs/connections/data-sources-overview",
    sourceType: "official_docs",
    publishedAt: null,
    retrievedAt: CONNECTIONS_CHECK,
    excerpt:
      "Two mechanisms: deployments installed in customer infrastructure (eBPF Runtime Sensor; Access Controller issuing JIT credentials in Kubernetes) and agentless integrations that connect by API to cloud providers, code repositories, secret managers, registries and SaaS to scan for NHIs. The docs navigation lists 26 integrations.",
  },
  {
    id: "src-hush-docs-runtime-discovery",
    title: "Runtime Discovery deployment — Hush documentation",
    url: "https://docs.hush.security/knowledgebase/docs/connections/deployments/runtime-discovery-deployment",
    sourceType: "official_docs",
    publishedAt: null,
    retrievedAt: CONNECTIONS_CHECK,
    excerpt:
      "Runtime Sensor uses eBPF to detect credentials in live traffic. Deploys as a Kubernetes DaemonSet via Helm (hostNetwork, hostPID, privileged), ECS/Fargate via Terraform, a Lambda layer (Python 3.10-3.13 or JavaScript) or a systemd service on Linux (kernel 5.10+). First insights up to 60 minutes; Lambda up to 24 hours.",
  },
  {
    id: "src-hush-docs-access-deploy",
    title: "Access Management deployment — Hush documentation",
    url: "https://docs.hush.security/knowledgebase/docs/connections/deployments/access-management-deployment",
    sourceType: "official_docs",
    publishedAt: null,
    retrievedAt: CONNECTIONS_CHECK,
    excerpt:
      "Access Controller delivers short-lived credentials at runtime. Kubernetes only. Issued credentials are stored in a backend chosen at install (Kubernetes Secret, AWS Secrets Manager, AWS SSM Parameter Store or GCP Secret Manager); changing it requires redeploying.",
  },
  {
    id: "src-hush-docs-gateway-deploy",
    title: "Agentic Gateway deployment — Hush documentation",
    url: "https://docs.hush.security/knowledgebase/docs/connections/deployments/agentic-gateway-deployment",
    sourceType: "official_docs",
    publishedAt: null,
    retrievedAt: CONNECTIONS_CHECK,
    excerpt:
      "Gateway runs Hosted by Hush in a chosen region or On-Prem on Kubernetes 1.29+ with the customer's hostname and TLS. Each deployment gets its own MCP endpoint; hosting model is fixed at creation; Hush-hosted catalog apps are hosted-only; an identity provider is required.",
  },
  {
    id: "src-hush-docs-access-bridge",
    title:
      "On-Premise Connectivity with the Access Bridge — Hush documentation",
    url: "https://docs.hush.security/knowledgebase/docs/connections/deployments/on-premise-connectivity",
    sourceType: "official_docs",
    publishedAt: null,
    retrievedAt: CONNECTIONS_CHECK,
    excerpt:
      "Outbound WebSocket tunnel over TCP 443 lets Hush scan self-hosted instances with no inbound access, no eBPF and no elevated privileges. Runs on Kubernetes or a Linux VM. Used by the GitLab, Sonatype Nexus, JFrog Artifactory, Infisical, Akeyless and Active Directory integrations.",
  },
  {
    id: "src-hush-docs-mdm",
    title: "Deploy Hush Agent Endpoint Discovery via MDM — Hush documentation",
    url: "https://docs.hush.security/knowledgebase/docs/connections/deployments/endpoint-discovery-mdm-runtime-deployment",
    sourceType: "official_docs",
    publishedAt: null,
    retrievedAt: CONNECTIONS_CHECK,
    excerpt:
      "Stateless script run at least weekly by the MDM reports device ID, serial number and OS metadata, then exits. Documented for Jamf Pro, Iru (formerly Kandji), Microsoft Intune and Workspace ONE; one deployment per OS.",
  },
  {
    id: "src-hush-docs-github",
    title: "GitHub Integration — Hush documentation",
    url: "https://docs.hush.security/knowledgebase/docs/connections/integrations/github-integration",
    sourceType: "official_docs",
    publishedAt: null,
    retrievedAt: CONNECTIONS_CHECK,
    excerpt:
      "Read-only GitHub App detects secrets in source code, configuration, workflow files and commit history, reads Actions secret metadata without values, and scans on push, pull_request and workflow_run webhooks.",
  },
  {
    id: "src-hush-docs-access-overview",
    title: "Access overview — Hush documentation",
    url: "https://docs.hush.security/knowledgebase/docs/access/access-overview",
    sourceType: "official_docs",
    publishedAt: null,
    retrievedAt: CONNECTIONS_CHECK,
    excerpt:
      "Universal Access Management replaces long-lived credentials with policy-based JIT access for workloads; human access is not enforced today. Access entities are static credential providers, dynamic credential providers, privileges and policies. The docs navigation lists 26 connectors.",
  },
  {
    id: "src-hush-docs-postgres",
    title: "PostgreSQL Connector — Hush documentation",
    url: "https://docs.hush.security/knowledgebase/docs/access/connectors/postgresql-connector",
    sourceType: "official_docs",
    publishedAt: null,
    retrievedAt: CONNECTIONS_CHECK,
    excerpt:
      "Hush uses a privileged database user to create and remove database users on demand, scoped by a privilege and matched to the workload by attestation criteria; credentials are delivered as an environment variable or volume mount.",
  },
  {
    id: "src-hush-docs-remediation-wiki",
    title: "Remediation Wiki — Hush documentation",
    url: "https://docs.hush.security/knowledgebase/docs/remediation-wiki/remediation-wiki-overview",
    sourceType: "official_docs",
    publishedAt: null,
    retrievedAt: "2026-12-09",
    excerpt:
      "Each article maps to an issue type Hush detects and gives step-by-step remediation guidance. The SendGrid article has the user create a new key, update configuration, deploy, revoke the exposed key in SendGrid and scrub Git history.",
  },
  {
    id: "src-hush-docs-access-connector-pages",
    title: "Access connector pages (all 26) — Hush documentation",
    url: "https://docs.hush.security/knowledgebase/docs/access/access-overview",
    sourceType: "official_docs",
    publishedAt: null,
    retrievedAt: CONNECTIONS_CHECK,
    excerpt:
      "All 26 pages under /docs/access/connectors/, reached from the Access section of the docs navigation and linked per row in the research profile. Each page states the credential Hush needs to configure the connector, what it issues to workloads and how access is revoked.",
  },
  {
    id: "src-hush-docs-aws-access-key",
    title: "AWS Access Key Connector — Hush documentation",
    url: "https://docs.hush.security/knowledgebase/docs/access/connectors/aws-access-key-connector",
    sourceType: "official_docs",
    publishedAt: null,
    retrievedAt: CONNECTIONS_CHECK,
    excerpt:
      "Hush creates an IAM user in the customer's AWS account and generates an access key for it on demand; the credentials are long-lived and are deleted when access is no longer needed.",
  },
  {
    id: "src-hush-docs-aws-federation",
    title: "AWS Federation Connector — Hush documentation",
    url: "https://docs.hush.security/knowledgebase/docs/access/connectors/aws-federation-connector",
    sourceType: "official_docs",
    publishedAt: null,
    retrievedAt: CONNECTIONS_CHECK,
    excerpt:
      "Hush signs a short-lived token with a private key belonging to the deployment and mounts it into the workload; tokens are typically refreshed every hour and the AWS credentials are valid for 12 hours.",
  },
  {
    id: "src-hush-docs-openai-connector",
    title: "OpenAI Connector — Hush documentation",
    url: "https://docs.hush.security/knowledgebase/docs/access/connectors/openai-connector",
    sourceType: "official_docs",
    publishedAt: null,
    retrievedAt: CONNECTIONS_CHECK,
    excerpt:
      "Hush uses an Admin Key, created with all permissions, to create and manage project-scoped service accounts and API keys on demand, and revokes them when access is no longer required.",
  },
  {
    id: "src-hush-swimlane",
    title: "How Swimlane Went From Hunting Credentials to Eliminating Them",
    url: "https://www.hush.security/case-studies/how-swimlane-went-from-hunting-credentials-to-eliminating-them/",
    sourceType: "customer_story",
    publishedAt: null,
    retrievedAt: PROFILE_CHECK,
    excerpt:
      "Swimlane used an eBPF sensor and API integrations for runtime evidence, then deployed policy-based access in production. The Agent Gateway was under evaluation.",
  },
  {
    id: "src-hush-writer",
    title:
      "Provable by Default: How WRITER Closed the Book on Its Move to Infisical",
    url: "https://www.hush.security/case-studies/provable-by-default-how-writer-closed-the-book-on-its-move-to-infisical/",
    sourceType: "customer_story",
    publishedAt: null,
    retrievedAt: PROFILE_CHECK,
    excerpt:
      "WRITER connected nine platforms and a Kubernetes sensor to verify workloads had stopped using legacy AWS and GCP credentials after standardizing on Infisical.",
  },
  {
    id: "src-hush-trust",
    title: "Hush Security Trust Center",
    url: "https://trust.hush.security/",
    sourceType: "vendor_marketing",
    publishedAt: null,
    retrievedAt: PROFILE_CHECK,
    excerpt: "Vendor-reported SOC 2 Type II, ISO/IEC 27001 and ISO/IEC 42001.",
  },
];

export const hushSources: Source[] = seeds.map((seed) => ({
  id: seed.id,
  title: seed.title,
  url: seed.url,
  canonicalUrl: seed.url,
  publisher: "Hush Security",
  sourceType: seed.sourceType,
  publishedAt: seed.publishedAt,
  retrievedAt: seed.retrievedAt,
  volatility: seed.sourceType === "press_release" ? "stable" : "fast",
  excerpt: seed.excerpt,
}));

type ClaimSeed = {
  id: string;
  subjectType: "vendor" | "product";
  sourceId: string;
  capabilityId: string | null;
  statement: string;
  confidence: Claim["confidence"];
  checkedAt: string;
  notes: string;
};

const claimSeeds: ClaimSeed[] = [
  // Company
  {
    id: "claim-hush-seed",
    subjectType: "vendor",
    sourceId: "src-hush-seed",
    capabilityId: null,
    statement:
      "Hush Security's 10 Sep 2025 release announced its exit from stealth with $11M from Battery Ventures and YL Ventures, positioned as secretless machine access that ends the need for vaults.",
    confidence: "high",
    checkedAt: PROFILE_CHECK,
    notes: "Dated release; establishes the seed round and the launch message.",
  },
  {
    id: "claim-hush-series-a",
    subjectType: "vendor",
    sourceId: "src-hush-series-a",
    capabilityId: null,
    statement:
      "Hush Security's 28 Jul 2026 release announced a $30M Series A with Akamai Technologies joining as a strategic investor alongside existing investors Battery Ventures and YL Ventures, bringing total capital raised to $41M.",
    confidence: "high",
    checkedAt: REFRESHED,
    notes:
      "The release does not name a lead; some coverage calls Akamai the lead, so the lead stays Unknown. Valuation not disclosed. The release moved from /resources/ to /news/; the news index lists it as 24 Jul while the dateline reads 28 Jul.",
  },
  {
    id: "claim-hush-kyndryl",
    subjectType: "vendor",
    sourceId: "src-hush-series-a",
    capabilityId: null,
    statement:
      "The Series A release says Kyndryl has deployed Hush internally and has begun reselling it to its own enterprise clients.",
    confidence: "medium",
    checkedAt: REFRESHED,
    notes:
      "Vendor-reported partner signal with a Kyndryl quote. Resale volume and terms are Unknown.",
  },
  {
    id: "claim-hush-founders",
    subjectType: "vendor",
    sourceId: "src-hush-about",
    capabilityId: null,
    statement:
      "Hush's About page lists its founders as Micha Rave (CEO), Chen Nisnkorn (CCO), Shmulik Ladkani (CTO) and Alon Horowitz (VP R&D); company releases trace the team to Meta Networks, acquired by Proofpoint in 2019.",
    confidence: "high",
    checkedAt: PROFILE_CHECK,
    notes: "Company page and boilerplate.",
  },
  {
    id: "claim-hush-mcp-research",
    subjectType: "vendor",
    sourceId: "src-hush-mcp-research",
    capabilityId: null,
    statement:
      "Hush's 17 Sep 2026 release reports its analysis of about 82,000 public MCP configuration files: 12% of credential slots hardcode a secret, and 55% of those hardcoded secrets have no vendor-recognizable token shape that pattern-based scanners rely on.",
    confidence: "medium",
    checkedAt: REFRESHED,
    notes:
      "Vendor research supporting its own thesis, not an incident. Methodology is on a separate report page that was not checked. The news index dates it 16 Sep; the dateline reads 17 Sep.",
  },
  // Platform
  {
    id: "claim-hush-three-layers",
    subjectType: "product",
    sourceId: "src-hush-home",
    capabilityId: null,
    statement:
      "Hush's homepage describes one agentic identity platform in three layers: secure every agent, secure every NHI, and go secretless, with separate messages for CISOs, IAM teams and platform and DevOps teams.",
    confidence: "medium",
    checkedAt: REFRESHED,
    notes:
      "Message hierarchy as of the check date. The homepage dashboards are illustrations with sample data.",
  },
  {
    id: "claim-hush-uam-ga",
    subjectType: "product",
    sourceId: "src-hush-uam-ga",
    capabilityId: null,
    statement:
      "Hush's 24 Feb 2026 release announced GA of its Unified Access Management Platform, combining a runtime detection engine that correlates static identity data with runtime telemetry and a management layer that provisions scoped, just-in-time credentials from verified workload identity. It also introduced Effective Identity Access, which calculates the merged permissions of an agent and the user it acts for.",
    confidence: "medium",
    checkedAt: REFRESHED,
    notes:
      "Press release. The 'first' claim is vendor framing and is not adopted. The news index dates it 22 Feb; the dateline reads 24 Feb.",
  },
  {
    id: "claim-hush-aidp-ga",
    subjectType: "product",
    sourceId: "src-hush-aidp",
    capabilityId: null,
    statement:
      "Hush announced general availability of its Agent Identity Provider (AIdP), covering agent registration, scoped just-in-time access, delegated workflows across hops, and enforcement on calls to MCP servers, APIs and enterprise resources.",
    confidence: "medium",
    checkedAt: PROFILE_CHECK,
    notes:
      "Release wording checked in full on 2026-12-03; reloaded 2026-12-08. The news index lists 30 Nov 2026 and the dateline reads 1/12/2026. Supported agent and resource combinations are not listed.",
  },
  {
    id: "claim-hush-wag-planned",
    subjectType: "product",
    sourceId: "src-hush-wag-blog",
    capabilityId: null,
    statement:
      "Hush says it is adding support for the Workload Authorization Grant (WAG), both accepting WAG credentials alongside the workload identities it already supports and issuing them for agents customers run outside an agent platform.",
    confidence: "low",
    checkedAt: "2026-12-10",
    notes:
      "Planned, not shipped: the blog says \"is adding\". Vendor blog read 2026-12-10. WAG itself is an individual IETF draft (see claim-ietf-wag); the blog's line that it is up for working group adoption isn't reflected on datatracker, which shows no stream.",
  },
  {
    id: "claim-hush-agent-inventory",
    subjectType: "product",
    sourceId: "src-hush-home",
    capabilityId: "cap-agent-inventory",
    statement:
      "Hush's homepage says the product finds every agent on endpoints, SaaS, cloud and clusters, including shadow agents, and gives each one its own identity and an accountable owner.",
    confidence: "medium",
    checkedAt: REFRESHED,
    notes:
      "September 2026 release notes name AWS AgentCore, Bedrock and Vertex AI as agent sources and list MDM endpoint discovery as beta. Present endpoint coverage and owner attribution method not checked.",
  },
  {
    id: "claim-hush-agent-decision",
    subjectType: "product",
    sourceId: "src-hush-agents-page",
    capabilityId: "cap-agent-decision",
    statement:
      "Hush's AI agents page describes applying policy when an agent calls a tool, with per-tool approval or denial, delegated access and an audit record linking the actor, user, resource and decision.",
    confidence: "medium",
    checkedAt: PROFILE_CHECK,
    notes:
      "Product page. Enforcement covers only traffic routed through a gateway; whether direct paths remain open is a pilot question.",
  },
  {
    id: "claim-hush-existing-gateway",
    subjectType: "product",
    sourceId: "src-hush-agents-page",
    capabilityId: "cap-mcp-enforce",
    statement:
      "Hush's AI agents page offers its own gateway and says customers can bring an existing gateway.",
    confidence: "low",
    checkedAt: PROFILE_CHECK,
    notes:
      "The page does not name which third-party gateways are supported or whether they can enforce a deny. Treat as a stated option until a named integration is documented.",
  },
  {
    id: "claim-hush-nhi-inventory",
    subjectType: "product",
    sourceId: "src-hush-home",
    capabilityId: "cap-nhi-inventory",
    statement:
      "Hush's homepage says the product shows every service account, key and secret actually in use, framing runtime visibility as knowing what is used, not just what was granted.",
    confidence: "medium",
    checkedAt: REFRESHED,
    notes:
      "Discovery combines API integrations with a sensor (eBPF or Kubernetes in published cases). Workloads without a sensor have no runtime evidence; missing observations do not prove inactivity.",
  },
  {
    id: "claim-hush-nhi-ownership",
    subjectType: "product",
    sourceId: "src-hush-home",
    capabilityId: "cap-nhi-ownership",
    statement:
      "Hush's homepage says every non-human identity gets an owner, a purpose and an end date.",
    confidence: "medium",
    checkedAt: REFRESHED,
    notes:
      "How an owner is attributed (directory, code, ticketing or manual) is not stated on the homepage.",
  },
  {
    id: "claim-hush-nhi-lifecycle",
    subjectType: "product",
    sourceId: "src-hush-nhi-page",
    capabilityId: "cap-nhi-lifecycle",
    statement:
      "Hush's NHI page describes a lifecycle workflow that assigns a person or team and supports reassignment or revocation when an owner leaves.",
    confidence: "low",
    checkedAt: PROFILE_CHECK,
    notes:
      "Revocation is described; which systems Hush can retire an identity in, rather than ticket it, is not listed.",
  },
  {
    id: "claim-hush-attestation",
    subjectType: "product",
    sourceId: "src-hush-home",
    capabilityId: "cap-wim-attestation",
    statement:
      "Hush's homepage describes verified workload identity as SPIFFE-based identity proven at runtime instead of stored in config.",
    confidence: "medium",
    checkedAt: REFRESHED,
    notes:
      "The homepage does not say which attestation properties are used. The AIdP release mentions AWS IAM roles, Kubernetes service accounts, SPIFFE IDs and Entra Agent IDs as existing runtime identity for hosted agents.",
  },
  {
    id: "claim-hush-access-policy",
    subjectType: "product",
    sourceId: "src-hush-secretless-page",
    capabilityId: "cap-wim-access-policy",
    statement:
      "Hush's Secretless Access page describes generating an access policy from observed usage, applying it through infrastructure as code and issuing short-lived access to a verified workload.",
    confidence: "medium",
    checkedAt: PROFILE_CHECK,
    notes: "Per-target coverage and decision timing are connector-specific.",
  },
  {
    id: "claim-hush-credential-brokering",
    subjectType: "product",
    sourceId: "src-hush-gemini-docs",
    capabilityId: "cap-wim-credential-brokering",
    statement:
      "Hush's Gemini connector documentation describes issuing a short-lived Gemini API key on demand and expiring it, with Hush authenticating upstream through workload federation or a service account key.",
    confidence: "medium",
    checkedAt: PROFILE_CHECK,
    notes:
      "One connector example. If a service account key is chosen upstream, a long-lived credential still exists at that hop. The homepage also names databases, APIs, MCP tools and non-OAuth apps as JIT targets.",
  },
  {
    id: "claim-hush-cert-intel",
    subjectType: "product",
    sourceId: "src-hush-cert-intel",
    capabilityId: null,
    statement:
      "Hush's 10 Oct 2025 release added runtime certificate intelligence: detecting certificate usage at runtime, validating encryption posture and identifying certificates that are not post-quantum ready.",
    confidence: "medium",
    checkedAt: REFRESHED,
    notes:
      "Detection and posture, not certificate issuance, so the PKI capability cell stays empty. Not mentioned on the current homepage.",
  },
  {
    id: "claim-hush-vault-coexist",
    subjectType: "product",
    sourceId: "src-hush-writer",
    capabilityId: null,
    statement:
      "Hush's WRITER case describes connecting nine platforms and a Kubernetes sensor to verify that workloads had stopped relying on legacy AWS and GCP credentials after WRITER standardized on Infisical.",
    confidence: "medium",
    checkedAt: PROFILE_CHECK,
    notes:
      "Customer story; shows Hush running alongside a vault during a migration. Identity counts in the case are vendor-reported and not adopted.",
  },
  {
    id: "claim-hush-swimlane",
    subjectType: "product",
    sourceId: "src-hush-swimlane",
    capabilityId: null,
    statement:
      "Hush's Swimlane case describes an eBPF sensor and API integrations for runtime evidence, followed by policy-based access in production, with the Agent Gateway under evaluation.",
    confidence: "medium",
    checkedAt: PROFILE_CHECK,
    notes:
      "Customer story. Triage-time improvements are vendor-reported and not adopted.",
  },
  // Connections: deployments, discovery integrations, access connectors
  {
    id: "claim-hush-connections-model",
    subjectType: "product",
    sourceId: "src-hush-docs-connections",
    capabilityId: null,
    statement:
      "Hush's documentation splits connections into deployments installed in the customer's infrastructure (a runtime sensor and an access controller) and agentless API integrations used to discover NHIs. It lists 26 integrations: AWS (plus a CloudFormation StackSet option), Azure, GCP, GitHub, GitHub Enterprise, GitLab (cloud, on-premises and merge request scanning), Bitbucket, Azure DevOps, JFrog Artifactory, Sonatype Nexus, HashiCorp Vault, Akeyless, 1Password, Infisical, Azure Key Vault runtime, Active Directory, Anthropic, Confluence, Jira, Linear, ServiceNow, Slack and Microsoft Teams.",
    confidence: "medium",
    checkedAt: CONNECTIONS_CHECK,
    notes:
      "List read from the docs navigation; individual integration pages were not opened except GitHub. What each integration reads (secret values, metadata, identities or ticketing only) is per integration. Auth0, named as a discovery source in the September 2026 release notes, has no integration page in the current navigation.",
  },
  {
    id: "claim-hush-github-secret-scanning",
    subjectType: "product",
    sourceId: "src-hush-docs-github",
    capabilityId: null,
    statement:
      "Hush's GitHub integration documentation describes a read-only GitHub App that detects secrets in source code, configuration files, workflow files and commit history, reads GitHub Actions secret metadata without values, and scans on push and pull request webhooks.",
    confidence: "medium",
    checkedAt: CONNECTIONS_CHECK,
    notes:
      "Shows that discovery integrations can include content secret scanning, not only identity inventory. Detector coverage and accuracy are Unknown.",
  },
  {
    id: "claim-hush-runtime-sensor",
    subjectType: "product",
    sourceId: "src-hush-docs-runtime-discovery",
    capabilityId: "cap-nhi-inventory",
    statement:
      "Hush's Runtime Discovery documentation describes an eBPF sensor that detects credentials in live network traffic, deployed as a privileged Kubernetes DaemonSet via Helm, on ECS or Fargate via Terraform, as a Lambda layer for Python 3.10-3.13 or JavaScript, or as a systemd service on Linux with kernel 5.10 or later.",
    confidence: "medium",
    checkedAt: CONNECTIONS_CHECK,
    notes:
      "Kubernetes requires hostNetwork, hostPID and privileged. First insights can take up to 60 minutes, or up to 24 hours on Lambda.",
  },
  {
    id: "claim-hush-access-controller",
    subjectType: "product",
    sourceId: "src-hush-docs-access-deploy",
    capabilityId: "cap-wim-credential-brokering",
    statement:
      "Hush's Access Management deployment documentation says the Access Controller, which delivers short-lived credentials to workloads at runtime, runs on Kubernetes only and stores issued credentials in a backend chosen at install: Kubernetes Secret, AWS Secrets Manager, AWS SSM Parameter Store or GCP Secret Manager.",
    confidence: "medium",
    checkedAt: CONNECTIONS_CHECK,
    notes:
      "The backend cannot be changed without redeploying. Short-lived credentials still sit in a secret store for their lifetime.",
  },
  {
    id: "claim-hush-gateway-hosting",
    subjectType: "product",
    sourceId: "src-hush-docs-gateway-deploy",
    capabilityId: null,
    statement:
      "Hush's Agentic Gateway deployment documentation offers two hosting models, Hosted by Hush in a chosen region or On-Prem on Kubernetes 1.29 or later, with a unique MCP endpoint per deployment and an identity provider required.",
    confidence: "medium",
    checkedAt: CONNECTIONS_CHECK,
    notes:
      "Hosting model and hosted region are fixed at creation. Hush-hosted catalog applications work only on the hosted model.",
  },
  {
    id: "claim-hush-access-bridge",
    subjectType: "product",
    sourceId: "src-hush-docs-access-bridge",
    capabilityId: null,
    statement:
      "Hush's Access Bridge documentation describes an outbound tunnel over TCP 443, run on Kubernetes or a Linux VM, that lets Hush scan self-hosted GitLab, Sonatype Nexus, JFrog Artifactory, Infisical, Akeyless and Active Directory without inbound access.",
    confidence: "medium",
    checkedAt: CONNECTIONS_CHECK,
    notes:
      "No eBPF or elevated privileges. HTTPS targets must present a publicly trusted certificate; internal CAs fall back to HTTP inside the network.",
  },
  {
    id: "claim-hush-mdm-discovery",
    subjectType: "product",
    sourceId: "src-hush-docs-mdm",
    capabilityId: null,
    statement:
      "Hush's MDM endpoint discovery documentation describes a stateless script, run at least weekly through Jamf Pro, Iru, Microsoft Intune or Workspace ONE, that reports device ID, serial number and OS metadata to Hush.",
    confidence: "medium",
    checkedAt: CONNECTIONS_CHECK,
    notes:
      "The page describes device identity signals; it does not say the script reads credentials on the device. Listed as beta in the September 2026 release notes.",
  },
  {
    id: "claim-hush-access-connectors",
    subjectType: "product",
    sourceId: "src-hush-docs-access-overview",
    capabilityId: null,
    statement:
      "Hush's access documentation lists 26 connectors for just-in-time workload credentials: AWS Access Key, AWS Federation, Azure Application, Azure Federation, GCP Service Account, GCP Federation, Bedrock, OpenAI, Gemini, Grok, PostgreSQL, MySQL, MariaDB, MongoDB, MongoDB Atlas, Redis, Elasticsearch, Snowflake, RabbitMQ, GitHub, GitLab, Salesforce, Datadog, Twilio, SendGrid and Apigee.",
    confidence: "medium",
    checkedAt: CONNECTIONS_CHECK,
    notes:
      "List read from the docs navigation; only the Gemini and PostgreSQL pages were read. The access model also includes static credential providers, so not every path is secretless. Human access is not enforced today.",
  },
  {
    id: "claim-hush-postgres-connector",
    subjectType: "product",
    sourceId: "src-hush-docs-postgres",
    capabilityId: null,
    statement:
      "Hush's PostgreSQL connector documentation describes Hush using a privileged database user to create and remove database users on demand, scoped by a privilege and matched to the workload by attestation criteria, with credentials delivered as an environment variable or volume mount.",
    confidence: "medium",
    checkedAt: CONNECTIONS_CHECK,
    notes:
      "A long-lived privileged credential stays with Hush upstream. Credential lifetime and revocation timing are not stated on the page.",
  },
  {
    id: "claim-hush-remediation-wiki",
    subjectType: "product",
    sourceId: "src-hush-docs-remediation-wiki",
    capabilityId: "cap-secret-remediation",
    statement:
      "Hush's Remediation Wiki maps articles to the issue types Hush detects and gives step-by-step remediation guidance; the SendGrid example has the user create a new key, update configuration, deploy, revoke the exposed key in SendGrid and remove it from Git history.",
    confidence: "medium",
    checkedAt: "2026-12-09",
    notes:
      "Remediation method: guides. Read the overview and the SendGrid article only. Separately, Hush's access connectors can replace some credentials with just-in-time access; that is the optional replace step, not remediation.",
  },
  {
    id: "claim-hush-upstream-credentials",
    subjectType: "product",
    sourceId: "src-hush-docs-access-connector-pages",
    capabilityId: null,
    statement:
      "Across Hush's 26 access connector pages, three connectors (AWS, Azure and GCP federation) hold no long-lived upstream secret, five can use federation, IRSA or a managed identity or else a stored key, and 18 require a long-lived administrative credential stored with Hush, such as a database root user or a SaaS admin API key.",
    confidence: "medium",
    checkedAt: CONNECTIONS_CHECK,
    notes:
      "Editorial count from the 26 pages, linked per row in the research profile. Lifetimes for the dynamic database and SaaS credentials are not stated; the pages say Hush revokes them when access is no longer required.",
  },
  {
    id: "claim-hush-aws-access-key-long-lived",
    subjectType: "product",
    sourceId: "src-hush-docs-aws-access-key",
    capabilityId: null,
    statement:
      "Hush's AWS Access Key connector documentation says Hush creates an IAM user and access key on demand, that the issued credentials are long-lived, and that Hush deletes them when access is no longer needed.",
    confidence: "medium",
    checkedAt: CONNECTIONS_CHECK,
    notes:
      "One of two connectors that issue long-lived credentials; the GCP Service Account connector issues JSON keys rotated weekly. Hush also needs AWS credentials allowed to manage IAM users.",
  },
  {
    id: "claim-hush-aws-federation",
    subjectType: "product",
    sourceId: "src-hush-docs-aws-federation",
    capabilityId: "cap-workload-federation",
    statement:
      "Hush's AWS Federation connector documentation says Hush signs a short-lived token with a deployment private key and mounts it into the workload, which exchanges it with AWS for credentials valid for 12 hours, with the token typically refreshed every hour.",
    confidence: "medium",
    checkedAt: CONNECTIONS_CHECK,
    notes:
      "No long-lived upstream secret is stored with Hush for this hop. Azure and GCP federation connectors follow the same pattern.",
  },
  {
    id: "claim-hush-openai-admin-key",
    subjectType: "product",
    sourceId: "src-hush-docs-openai-connector",
    capabilityId: null,
    statement:
      "Hush's OpenAI connector documentation requires an Admin Key created with all permissions, which Hush uses to create project-scoped service accounts and API keys on demand and to revoke them when access is no longer required.",
    confidence: "medium",
    checkedAt: CONNECTIONS_CHECK,
    notes:
      "Example of the 18 connectors that keep a long-lived administrative credential with Hush. Issued key lifetime is not stated.",
  },
  {
    id: "claim-hush-trust",
    subjectType: "vendor",
    sourceId: "src-hush-trust",
    capabilityId: null,
    statement:
      "Hush's Trust Center reports SOC 2 Type II, ISO/IEC 27001 and ISO/IEC 42001.",
    confidence: "medium",
    checkedAt: PROFILE_CHECK,
    notes:
      "Vendor-reported; request the reports and service scope in diligence.",
  },
];

const sourceById = Object.fromEntries(hushSources.map((s) => [s.id, s]));

export const hushClaims: Claim[] = claimSeeds.map((seed) => ({
  id: seed.id,
  statement: seed.statement,
  subjectType: seed.subjectType,
  subjectId:
    seed.subjectType === "vendor" ? "hush-security" : "hush-security-platform",
  capabilityId: seed.capabilityId,
  polarity: "asserts",
  sourceId: seed.sourceId,
  sourceUrl: sourceById[seed.sourceId].url,
  sourceType: sourceById[seed.sourceId].sourceType,
  publishedAt: sourceById[seed.sourceId].publishedAt,
  observedAt: seed.checkedAt,
  effectiveFrom: null,
  effectiveTo: null,
  confidence: seed.confidence,
  verificationStatus: "vendor_published",
  lastCheckedAt: seed.checkedAt,
  conflictsWith: [],
  notes: `${seed.notes} ${DOC}`,
}));

export const hushEvents: CatalogEvent[] = [
  {
    id: "evt-hush-stealth-launch",
    vendorId: "hush-security",
    date: "2025-09-10",
    kind: "launch",
    title: "Hush exits stealth with an $11M seed",
    summary:
      "Launched on replacing vault-managed static machine credentials with policy-based access. Battery Ventures and YL Ventures.",
    sourceId: "src-hush-seed",
  },
  {
    id: "evt-hush-uam-ga",
    vendorId: "hush-security",
    date: "2026-02-24",
    kind: "launch",
    title: "Unified Access Management Platform GA",
    summary:
      "Runtime discovery plus JIT access from verified workload identity, extended to AI agents with Effective Identity Access.",
    sourceId: "src-hush-uam-ga",
  },
  {
    id: "evt-hush-aidp-ga",
    vendorId: "hush-security",
    date: "2026-11-30",
    kind: "launch",
    title: "Agent Identity Provider GA",
    summary:
      "Agent registration, delegated JIT access across hops, and enforcement and audit on calls to MCP servers and APIs.",
    sourceId: "src-hush-aidp",
  },
];
