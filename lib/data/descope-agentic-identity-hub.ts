import type { Claim, Product, Source } from "../schema";

// Descope Agentic Identity Hub as its own product record (vendor `descope`).
// The existing `descope` product stays the CIAM platform. Pages checked 2026-12-05.
// Vendor-published claims only; nothing here is independently tested.
// See docs/market-research/descope-profile.md.

const CHECKED = "2026-12-05";

export const descopeAihProducts: Product[] = [
  {
    id: "descope-agentic-identity-hub",
    slug: "descope-agentic-identity-hub",
    vendorId: "descope",
    name: "Descope Agentic Identity Hub",
    positioning:
      "Authorization server and policy layer for AI agents and MCP servers. Covers customers' agents reaching APIs and MCP servers a company builds, and employees' agents reaching internal and third-party tools, with short-lived scoped tokens, a credential vault for downstream services, approval-based agent onboarding and an early-access agent gateway.",
    primaryCategoryIds: ["agent-identity"],
    adjacentCategoryIds: ["ciam", "nhi", "agentic-runtime"],
    deployment: ["saas"],
    identityScopes: ["agent", "nhi"],
    availability: "generally_available",
    availabilityNote:
      "Hub is sold within the Descope platform. The Descope Agent Gateway is early access and needs enabling by Descope Support (docs checked 2026-12-05). Plan limits for agent features not checked.",
    officialUrl: "https://www.descope.com/use-cases/ai",
    useCaseIds: ["uc-agent"],
  },
];

type SourceSeed = {
  id: string;
  title: string;
  url: string;
  sourceType: Source["sourceType"];
  publishedAt: string | null;
  excerpt: string;
};
const seeds: SourceSeed[] = [
  {
    id: "src-descope-aih-launch",
    title: "Descope Announces Agentic Identity Hub",
    url: "https://www.descope.com/press-release/agentic-identity-hub",
    sourceType: "press_release",
    publishedAt: "2025-04-22",
    excerpt:
      "Launch of the Agentic Identity Hub for authentication and authorization of AI agents, systems and workflows.",
  },
  {
    id: "src-descope-aih-2",
    title: "Descope Unveils Agentic Identity Hub 2.0",
    url: "https://www.descope.com/press-release/agentic-identity-hub-2.0",
    sourceType: "press_release",
    publishedAt: "2026-01-26",
    excerpt:
      "AI agents as first-class identities alongside human users, OAuth 2.1 and tool-level scopes for internal and external MCP servers, and policy-based governance of agent access.",
  },
  {
    id: "src-descope-aih-2-5",
    title: "Descope Unveils Agentic Identity Hub 2.5",
    url: "https://www.descope.com/press-release/agentic-identity-hub-2.5",
    sourceType: "press_release",
    publishedAt: "2026-06-09",
    excerpt:
      "Access policies for agents reaching MCP servers and APIs, autonomous (non-delegated) agents, human-in-the-loop step-up via CIBA, standalone MCP auth alongside existing user auth, and a Descope MCP server for managing projects.",
  },
  {
    id: "src-descope-aih-docs",
    title: "Agentic Identity Hub — Descope documentation",
    url: "https://docs.descope.com/agentic-identity-hub",
    sourceType: "official_docs",
    publishedAt: null,
    excerpt:
      "Control plane for agent identity covering external and internal agents; components are Agentic Identity, Clients (pre-registration, DCR, CIMD, cloud workload JWT bearer), MCP Servers, Resources, Connections (credential vault), Gateways (early access) and Policies; token exchange per RFC 8693.",
  },
  {
    id: "src-descope-aih-gateways",
    title: "Agent Gateways with Descope — documentation",
    url: "https://docs.descope.com/agentic-identity-hub/core-components/gateways",
    sourceType: "official_docs",
    publishedAt: null,
    excerpt:
      "Descope Agent Gateway is in early access and requires activation by Descope Support; agents use one gateway URL with routes to downstream MCP servers and APIs.",
  },
];

export const descopeAihSources: Source[] = seeds.map((seed) => ({
  id: seed.id,
  title: seed.title,
  url: seed.url,
  canonicalUrl: seed.url,
  publisher: "Descope",
  sourceType: seed.sourceType,
  publishedAt: seed.publishedAt,
  retrievedAt: CHECKED,
  volatility: "fast",
  excerpt: seed.excerpt,
}));

type ClaimSeed = {
  id: string;
  sourceId: string;
  statement: string;
  confidence: Claim["confidence"];
  notes: string;
};
const claimSeeds: ClaimSeed[] = [
  {
    id: "claim-descope-aih-scope",
    sourceId: "src-descope-aih-docs",
    statement:
      "Descope's documentation says the Agentic Identity Hub covers both external agents (customers' agents calling APIs a company builds) and internal agents (employees' agents calling company and third-party tools), on the same project, policy engine, credential vault and audit log.",
    confidence: "medium",
    notes:
      "Official docs describe scope, not deployed coverage at any customer.",
  },
  {
    id: "claim-descope-aih-token-loop",
    sourceId: "src-descope-aih-docs",
    statement:
      "Descope's documentation says that for each tool use it identifies the agent (registered client, AWS or GCP workload OIDC token, or DCR/CIMD registration), applies policy to requested or consented scopes, issues tokens resources validate against project keys, and exchanges tokens for narrower or third-party credentials under RFC 8693.",
    confidence: "medium",
    notes:
      "Policy is evaluated at token issuance and exchange. Enforcement on individual tool calls after issuance needs a gateway or resource-side checks and separate evidence.",
  },
  {
    id: "claim-descope-aih-credential-vault",
    sourceId: "src-descope-aih-docs",
    statement:
      "Descope's documentation describes Connections as a vault for OAuth tokens and API keys that agents' tools need downstream, with the recommended pattern keeping those credentials off the agent.",
    confidence: "medium",
    notes:
      "Relevant to secrets exposure: credentials sit in Descope instead of the agent. Whether teams follow the recommended pattern is implementation-dependent.",
  },
  {
    id: "claim-descope-aih-2-5",
    sourceId: "src-descope-aih-2-5",
    statement:
      "Descope's 9 Jun 2026 release says Agentic Identity Hub 2.5 added access policies for agents, autonomous agents without a delegating user, human-in-the-loop step-up through CIBA, MCP auth that works alongside an existing user authentication system, and a Descope MCP server for managing projects.",
    confidence: "medium",
    notes:
      "Press release. Named customers and transaction volumes are vendor claims and are not recorded.",
  },
  {
    id: "claim-descope-aih-2",
    sourceId: "src-descope-aih-2",
    statement:
      "Descope's 26 Jan 2026 release says Agentic Identity Hub 2.0 treats AI agents as first-class identities alongside human users, adds OAuth 2.1 and tool-level scopes for MCP servers, and adds policy-based governance of agent access.",
    confidence: "medium",
    notes: "Press release.",
  },
  {
    id: "claim-descope-aih-launch",
    sourceId: "src-descope-aih-launch",
    statement:
      "Descope announced the Agentic Identity Hub on 22 Apr 2025 as authentication and authorization for AI agents, systems and workflows.",
    confidence: "high",
    notes: "Dated press release; establishes the launch date only.",
  },
  {
    id: "claim-descope-agent-gateway-ea",
    sourceId: "src-descope-aih-gateways",
    statement:
      "Descope's documentation says its Agent Gateway is in early access and must be enabled by Descope Support; agents connect to one gateway URL with routes to downstream MCP servers and APIs.",
    confidence: "medium",
    notes:
      "Availability status as of the check date. Separate from third-party MCP gateway integrations announced in Agentic Identity Hub 3.0.",
  },
];

const sourceById = Object.fromEntries(descopeAihSources.map((s) => [s.id, s]));

export const descopeAihClaims: Claim[] = claimSeeds.map((seed) => ({
  id: seed.id,
  statement: seed.statement,
  subjectType: "product",
  subjectId: "descope-agentic-identity-hub",
  capabilityId: null,
  polarity: "asserts",
  sourceId: seed.sourceId,
  sourceUrl: sourceById[seed.sourceId].url,
  sourceType: sourceById[seed.sourceId].sourceType,
  publishedAt: sourceById[seed.sourceId].publishedAt,
  observedAt: CHECKED,
  effectiveFrom: null,
  effectiveTo: null,
  confidence: seed.confidence,
  verificationStatus: "vendor_published",
  lastCheckedAt: CHECKED,
  conflictsWith: [],
  notes: `${seed.notes} See docs/market-research/descope-profile.md.`,
}));
