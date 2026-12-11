import type { Claim, Product, Vendor } from "../schema";
import { agentIdentityStandardsSources } from "./agent-identity-standards-2026-12";

// Anthropic, added 2026-12-10 as a model provider (AI models domain) and agent platform, not a security vendor. Research candidate only.
// One source: Anthropic's 8 Dec 2026 WAG announcement, read in full on 2026-12-10. The source record
// lives with the agent identity standards because it also backs the WAG category claim.
// Placement: agentic runtime (agent platform) first, agent identity adjacent, because the platform
// issues Workload Authorization Grants for the agents it hosts.

const CHECKED = "2026-12-10";
const source = agentIdentityStandardsSources.find((x) => x.id === "src-anthropic-wag-2026-12-08")!;

export const anthropicVendors: Vendor[] = [
  {
    id: "anthropic",
    slug: "anthropic",
    name: "Anthropic",
    formerNames: [],
    website: "https://www.anthropic.com/",
    positioning:
      "Model provider selling access to its Claude models through the Anthropic API, and running agent platforms (Claude Managed Agents and Claude Tag) that issue identities for the agents they host. Listed in the AI models domain and as an agent platform, not as a security vendor.",
    primaryCategoryIds: ["foundation-model-apis"],
    adjacentCategoryIds: ["agentic-runtime", "agent-identity"],
    identityScopes: ["agent"],
    verificationStatus: "research_candidate",
    openQuestions: [
      "Only the WAG announcement was read. Platform security controls beyond WAG, pricing and deployment options not checked.",
      "Third-party WAG support (Datadog, PostHog, Defakto, Okta) is stated by Anthropic; not confirmed in those vendors' own docs.",
    ],
    facts: [],
  },
];

export const anthropicProducts: Product[] = [
  {
    id: "claude-managed-agents",
    slug: "claude-managed-agents",
    vendorId: "anthropic",
    name: "Claude Managed Agents",
    positioning:
      "Anthropic's platform for running long-running agents. Issues each agent a short-lived Workload Authorization Grant from a credential vault, so agents reach MCP servers without stored API keys.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["agent-identity"],
    identityScopes: ["agent"],
    deployment: ["saas", "self_hosted"],
    availability: "limited",
    availabilityNote:
      "WAG support is a private beta in Claude Managed Agents for hosted and self-hosted deployments, per the 8 Dec 2026 announcement. General availability of the platform itself not checked.",
    officialUrl: "https://claude.com/resources/articles/workload-authorization-grant",
    useCaseIds: [],
  },
];

function claim(
  id: string,
  statement: string,
  subjectType: "vendor" | "product",
  subjectId: string,
  notes: string,
  confidence: Claim["confidence"] = "medium",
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
    observedAt: CHECKED,
    effectiveFrom: null,
    effectiveTo: null,
    confidence,
    verificationStatus: "vendor_published",
    lastCheckedAt: CHECKED,
    conflictsWith: [],
    notes,
  };
}

export const anthropicClaims: Claim[] = [
  claim(
    "claim-anthropic-wag-coauthor",
    "Anthropic says it co-authored the Workload Authorization Grant (WAG), proposed as an IETF draft with engineers from Defakto, Okta, OpenAI and Ping Identity.",
    "vendor",
    "anthropic",
    "Company announcement, 8 Dec 2026. The draft is an individual Internet-Draft, not a working group document (see claim-ietf-wag).",
    "high",
  ),
  claim(
    "claim-anthropic-cma-wag-vault",
    "Anthropic says Claude Managed Agents issues WAGs from a credential vault, so long-running agents can reach MCP servers without stored API keys; WAG is a private beta there.",
    "product",
    "claude-managed-agents",
    "Vendor announcement. Claude Tag support is a public beta per the same post; Claude Tag isn't listed as a product here.",
  ),
  claim(
    "claim-anthropic-cvs-wag",
    "Anthropic says CVS Health uses WAG to connect agents built on Claude Managed Agents to its internal MCP servers and has added the setup to its reference architecture.",
    "product",
    "claude-managed-agents",
    "Customer reference in a vendor announcement; not confirmed by CVS Health.",
    "low",
  ),
];
