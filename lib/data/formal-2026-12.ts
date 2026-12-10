import type { Claim, Product, Source, Vendor } from "../schema";

// Formal (formal.ai, formerly joinformal.com), added 2026-12-08. Research candidate only.
// Sources: Formal's homepage and its Series A announcement post, both loaded in full on 2026-12-08.
// Placement: privileged access (Connector) first, with agent egress, LLM/MCP gateway and shadow AI
// discovery (Endpoint) as adjacent. Formal says it replaces PAM, SASE, VPN and LLM/MCP gateways;
// that is vendor framing, not a parity claim against any named product.
// See docs/market-research/formal-2026-12.md.

const CHECKED = "2026-12-08";

const src = (x: Omit<Source, "canonicalUrl" | "retrievedAt">): Source => ({
  ...x,
  canonicalUrl: x.url,
  retrievedAt: CHECKED,
});

export const formalSources: Source[] = [
  src({
    id: "src-formal-home",
    title: "Formal — Network security for the agentic era",
    url: "https://www.formal.ai/",
    publisher: "Formal",
    sourceType: "vendor_marketing",
    publishedAt: null,
    volatility: "fast",
    excerpt:
      "Formal Endpoint is a forward proxy on laptops, VMs and Kubernetes; Formal Connector is a reverse proxy in the customer VPC in front of databases, Kubernetes, SSH hosts and APIs. Covers PAM, LLM and MCP gateway, credential injection proxy and secure web gateway.",
  }),
  src({
    id: "src-formal-series-a",
    title: "Formal — Least privilege for a world of agents",
    url: "https://www.formal.ai/blog/least-privilege-for-a-world-of-agents/",
    publisher: "Formal",
    sourceType: "press_release",
    publishedAt: "2026-12-08",
    volatility: "stable",
    excerpt:
      "$35M Series A led by a16z with Thrive Capital, Y Combinator and Definition Capital. Founder and CEO Mokhtar Bacha. Describes Endpoint and Connector controlling traffic from layer 3 to layer 7, with credential injection at the proxy.",
  }),
];

const s = Object.fromEntries(formalSources.map((x) => [x.id, x])) as Record<
  string,
  Source
>;

export const formalVendors: Vendor[] = [
  {
    id: "formal",
    slug: "formal",
    name: "Formal",
    formerNames: [],
    website: "https://www.formal.ai/",
    positioning:
      "Network-layer least-privilege access for people and AI agents. A reverse proxy in the customer VPC brokers access to databases, SSH, Kubernetes and internal APIs; a forward proxy on laptops, VMs and pods inspects outbound agent traffic. Policies are written in Rego and managed as code.",
    primaryCategoryIds: ["pam"],
    adjacentCategoryIds: [
      "ai-gateway",
      "mcp-security",
      "agentic-runtime",
      "shadow-ai-discovery",
      "database-security",
    ],
    identityScopes: ["human", "nhi", "agent"],
    verificationStatus: "research_candidate",
    openQuestions: [
      "Company moved from joinformal.com to formal.ai; date of the domain change not found.",
      "Headquarters not stated on a first-party page; site metadata points to San Francisco.",
      "Customer usage figures differ between the homepage (535K+ sessions a week for Cursor) and the Series A post (about 600,000); not recorded as claims.",
      "Pricing, deployment model of the control plane and supported protocol list not checked.",
    ],
    facts: [
      {
        label: "Funding",
        value: "$35M Series A led by a16z (Dec 2026)",
        sourceId: "src-formal-series-a",
      },
    ],
  },
];

function claim(
  id: string,
  statement: string,
  subjectType: "vendor" | "product",
  subjectId: string,
  capabilityId: string | null,
  source: Source,
  notes: string,
  confidence: Claim["confidence"] = "medium",
): Claim {
  return {
    id,
    statement,
    subjectType,
    subjectId,
    capabilityId,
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

export const formalClaims: Claim[] = [
  claim(
    "claim-formal-series-a",
    "Formal announced a $35M Series A led by a16z, with Thrive Capital, Y Combinator and Definition Capital, on 8 Dec 2026.",
    "vendor",
    "formal",
    null,
    s["src-formal-series-a"],
    "Company announcement.",
    "high",
  ),
  claim(
    "claim-formal-two-proxies",
    "Formal describes two proxies: Endpoint, a forward proxy on laptops, VMs and pods, and Connector, a reverse proxy in customer infrastructure.",
    "vendor",
    "formal",
    null,
    s["src-formal-series-a"],
    "Vendor architecture description.",
  ),
  claim(
    "claim-formal-replace-framing",
    "Formal positions Endpoint and Connector as replacing LLM and MCP gateways, PAM, SASE, VPNs and routers with one proxy stack.",
    "vendor",
    "formal",
    null,
    s["src-formal-home"],
    "Vendor framing only. Not evidence of feature parity with any PAM, SASE or gateway product.",
    "low",
  ),
];

export const formalProducts: Product[] = [
  {
    id: "formal-connector",
    slug: "formal-connector",
    vendorId: "formal",
    name: "Formal Connector",
    positioning:
      "Reverse proxy in the customer VPC in front of databases, Kubernetes, SSH hosts and internal APIs. People and agents connect with their own identity and native clients; queries are masked, blocked or allowed inline and sessions are recorded.",
    primaryCategoryIds: ["pam"],
    adjacentCategoryIds: ["database-security", "data-access-governance"],
    identityScopes: ["human", "nhi", "agent"],
    deployment: ["self_hosted"],
    availability: "generally_available",
    availabilityNote:
      "Described as a shipping product on the homepage, with named customers. Runs in AWS, Google Cloud, Azure or on-prem per the homepage diagram.",
    officialUrl: "https://www.formal.ai/",
    useCaseIds: [],
  },
  {
    id: "formal-endpoint",
    slug: "formal-endpoint",
    vendorId: "formal",
    name: "Formal Endpoint",
    positioning:
      "Forward proxy on laptops (macOS, Linux, Windows), VMs and Kubernetes pods that terminates TLS to inspect outbound traffic from people and agents, injects credentials so agents never hold them, and finds unapproved agent harnesses, MCP servers and skills.",
    primaryCategoryIds: ["agentic-runtime"],
    adjacentCategoryIds: ["ai-gateway", "mcp-security", "shadow-ai-discovery"],
    identityScopes: ["human", "agent"],
    deployment: ["self_hosted"],
    availability: "generally_available",
    availabilityNote:
      "Described as a shipping product on the homepage; the Series A post says Notion uses it on employee laptops and in the cloud.",
    officialUrl: "https://www.formal.ai/",
    useCaseIds: ["uc-agentic-endpoint"],
  },
];

export const formalProductClaims: Claim[] = [
  claim(
    "claim-formalp-connector-jit",
    "Formal's homepage says Connector gives just-in-time access to databases, SSH and Kubernetes, with short-lived credentials and no standing privileges.",
    "product",
    "formal-connector",
    "cap-jit-human",
    s["src-formal-home"],
    "Vendor marketing. Approval workflows defined in YAML and Terraform; Slack approval shown as an example.",
  ),
  claim(
    "claim-formalp-connector-session",
    "Formal's homepage says Connector records every session and masks, blocks or allows each query inline.",
    "product",
    "formal-connector",
    "cap-session-control",
    s["src-formal-home"],
    "Vendor marketing; protocol coverage beyond Postgres, Snowflake, SSH and Kubernetes examples not checked.",
  ),
  claim(
    "claim-formalp-endpoint-inventory",
    "Formal's homepage says Endpoint finds unapproved agent harnesses, MCP servers and skills on laptops so they can be approved or blocked.",
    "product",
    "formal-endpoint",
    "cap-agent-asset-inventory",
    s["src-formal-home"],
    "Vendor marketing.",
  ),
  claim(
    "claim-formalp-endpoint-block",
    "Formal's homepage says Endpoint tags each request as human or agent and can block agent requests that drift from the task, such as a force push.",
    "product",
    "formal-endpoint",
    "cap-agent-preexec-control",
    s["src-formal-home"],
    "Decision is made on the network request at the proxy, not through agent hook events. How task intent is determined not described.",
    "low",
  ),
  claim(
    "claim-formalp-credential-injection",
    "Formal says it holds API keys, tokens and database passwords at the proxy and injects them into authorized requests, so agents never receive the underlying secrets.",
    "product",
    "formal-endpoint",
    null,
    s["src-formal-series-a"],
    "Vendor description; applies to both proxies per the homepage. Not mapped to credential custody, which covers vault storage and rotation.",
  ),
];
