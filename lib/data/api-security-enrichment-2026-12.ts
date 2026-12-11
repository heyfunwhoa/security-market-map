import type { CatalogEvent, Claim, Product, Source } from "../schema";

// Enrichment for four API-security-row vendors that had no sourced claims (owner request, 2026-12-10):
// Noname Security, Traceable, Cequence and ClearVector. Vendor records stay in ecosystem.ts.
// ClearVector's sources describe identity-driven cloud detection and response, so its vendor record
// moves from api-security to cloud-detection (adjacent itdr) in the same change.
// Akamai–Noname (2024) is recorded as a claim, not a deal: the deals timeline currently starts in 2025.
// Every source below was loaded on CHECKED. No competitor or parity edges.

const CHECKED = "2026-12-10";

const page = (id: string, title: string, url: string, publisher: string, sourceType: Source["sourceType"], publishedAt: string | null, excerpt: string, volatility: Source["volatility"] = "moderate"): Source => ({
  id, title, url, canonicalUrl: url, publisher, sourceType, publishedAt, retrievedAt: CHECKED, volatility, excerpt,
});

export const apiSecuritySources: Source[] = [
  page("src-akamai-noname-close", "Akamai Completes Acquisition of API Security Company Noname", "https://www.ir.akamai.com/node/31061", "Akamai", "press_release", "2024-06-25",
    "Akamai completed its acquisition of API security company Noname Security; the agreement was announced on May 7 for about $450 million. Expected to extend protection across all API traffic locations.", "stable"),
  page("src-harness-traceable-announce", "Exciting News: We've Merged Harness and Traceable To Create A New Leader In Secure Software Delivery", "https://www.harness.io/blog/harness-traceable", "Harness", "vendor_marketing", "2025-02-10",
    "Jyoti Bansal announces that Harness and Traceable, both from his BIG Labs studio, are merging under the name Harness; Traceable co-founder and CTO Sanjay Nagaraj becomes GM of Harness's application security business.", "stable"),
  page("src-harness-traceable-close", "Harness and Traceable Complete Merger, Creating World's Most Advanced AI-Native DevSecOps Platform", "https://www.harness.io/press-and-news/harness-and-traceable-complete-merger-creating-worlds-most-advanced-ai-native-devsecops-platform", "Harness", "press_release", "2025-03-04",
    "Harness completed its merger with Traceable, the API security platform, effective 4 Mar 2025. Terms not stated.", "stable"),
  page("src-cequence-platform-9", "Cequence Platform 9.0 Puts an AI Security Expert in Every Team's Hands", "https://www.cequence.ai/news/cequence-platform-9-0-puts-an-ai-security-expert-in-every-teams-hands/", "Cequence Security", "press_release", "2026-06-30",
    "General availability of Platform 9.0: built-in AI Assistant, an open MCP server for agents and automation, 250+ risk rules mapped to 25 compliance frameworks, and a rebuilt API security engine. Cites more than 10 billion daily API interactions and 4 billion user accounts protected. Santa Clara, Calif."),
  page("src-cequence-ai-gateway-registries", "Cequence Brings Agentic Zero Trust Across MCP, API and LLM", "https://www.globenewswire.com/news-release/2026/07/30/3336112/0/en/cequence-brings-agentic-zero-trust-across-mcp-api-and-llm-so-every-business-team-can-deploy-agents-without-losing-control.html", "Cequence Security (GlobeNewswire)", "press_release", "2026-07-30",
    "Four AI Gateway capabilities: AI Discovery (agents, LLM providers and MCP servers found from SIEM logs), API Registry (agents call approved APIs without holding the credential), LLM Registry (brokered provider keys, DLP, per-team limits) and Skill Registry. Immediately available to customers."),
  page("src-clearvector-series-a", "ClearVector Raises $13M Series A to Accelerate Identity-Driven Cybersecurity Platform", "https://www.silicon.co.uk/press-release/clearvector-raises-13m-series-a-to-accelerate-identity-driven-cybersecurity-platform", "ClearVector (press release via Silicon UK)", "press_release", "2025-05-13",
    "$13M Series A led by Scale Venture Partners with Okta Ventures, Inner Loop Capital and Menlo Ventures; $16M total. Identity-driven platform attributing activity to human, machine, third-party and AI identities across cloud control planes, workloads (VMs, containers, Kubernetes) and SaaS such as GitHub. Founded 2020 by John Laliberte.", "stable"),
];

export const apiSecurityProducts: Product[] = [
  {
    id: "cequence-unified-api-protection", slug: "cequence-unified-api-protection", vendorId: "cequence", name: "Cequence Platform (API security and bot defense)",
    positioning: "API discovery, risk assessment and protection, with Cequence's bot defense. Platform 9.0 (June 2026) adds an AI assistant and an MCP server.",
    primaryCategoryIds: ["api-security"], adjacentCategoryIds: ["waf-waap"], deployment: ["unknown"], identityScopes: ["not_an_identity_control"],
    availability: "generally_available", availabilityNote: "Platform 9.0 GA on 30 Jun 2026. SaaS versus on-premises options were not confirmed from the release.",
    officialUrl: "https://www.cequence.ai/", useCaseIds: [],
  },
  {
    id: "cequence-ai-gateway", slug: "cequence-ai-gateway", vendorId: "cequence", name: "Cequence AI Gateway",
    positioning: "Governs how AI agents use MCP tools, LLMs and APIs: discovery of agents and MCP servers, credential brokering through API and LLM registries, and agent personas, per Cequence.",
    primaryCategoryIds: ["mcp-security"], adjacentCategoryIds: ["api-security"], deployment: ["unknown"], identityScopes: ["agent"],
    availability: "generally_available", availabilityNote: "The July 2026 registry capabilities were immediately available to customers per the release.",
    officialUrl: "https://www.cequence.ai/", useCaseIds: ["uc-agent"],
  },
  {
    id: "clearvector-platform", slug: "clearvector-platform", vendorId: "clearvector", name: "ClearVector identity-driven detection and response",
    positioning: "Detects, investigates and stops threats by attributing activity to human, machine, third-party and AI identities across cloud control planes, workloads and SaaS such as GitHub, per ClearVector.",
    primaryCategoryIds: ["cloud-detection"], adjacentCategoryIds: ["itdr"], deployment: ["saas"], identityScopes: ["human", "nhi", "agent"],
    availability: "generally_available", availabilityNote: "Sold as a SaaS contract (including via AWS Marketplace). Supported clouds and SaaS sources not listed in the cited release.",
    officialUrl: "https://www.clearvector.com/", useCaseIds: ["uc-itdr", "uc-detect"],
  },
];

const claimBase = {
  capabilityId: null,
  polarity: "asserts" as const,
  observedAt: CHECKED,
  effectiveTo: null,
  lastCheckedAt: CHECKED,
  conflictsWith: [] as string[],
};

const fromSource = (sourceId: string) => {
  const source = apiSecuritySources.find((s) => s.id === sourceId);
  if (!source) throw new Error(`Unknown source ${sourceId}`);
  return { sourceId, sourceUrl: source.url, sourceType: source.sourceType, publishedAt: source.publishedAt };
};

export const apiSecurityClaims: Claim[] = [
  {
    ...claimBase, ...fromSource("src-akamai-noname-close"),
    id: "claim-noname-akamai-close", subjectType: "vendor", subjectId: "noname",
    statement: "Akamai completed its acquisition of Noname Security on 25 Jun 2024, after announcing the agreement on 7 May 2024 at about $450 million.",
    effectiveFrom: "2024-06-25", verificationStatus: "vendor_published", confidence: "high",
    notes: "Recorded as a claim rather than a deal because the deals timeline starts in 2025. How Noname is branded inside Akamai today was not checked.",
  },
  {
    ...claimBase, ...fromSource("src-harness-traceable-close"),
    id: "claim-traceable-harness-close", subjectType: "vendor", subjectId: "traceable",
    statement: "Harness completed its merger with Traceable, effective 4 Mar 2025. The merger was announced on 10 Feb 2025, and the combined company uses the Harness name.",
    effectiveFrom: "2025-03-04", verificationStatus: "vendor_published", confidence: "high",
    notes: "Terms not disclosed. The Harness naming and the GM role for Traceable's co-founder come from the 10 Feb 2025 Harness blog announcement.",
  },
  {
    ...claimBase, ...fromSource("src-cequence-platform-9"),
    id: "claim-cequence-platform-9", subjectType: "product", subjectId: "cequence-unified-api-protection",
    statement: "Cequence made Platform 9.0 generally available on 30 Jun 2026, adding a built-in AI assistant, an open MCP server for agents and automation, and 250+ risk rules mapped to 25 compliance frameworks.",
    effectiveFrom: "2026-06-30", verificationStatus: "vendor_published", confidence: "medium",
    notes: "The release also cites more than 10 billion daily API interactions and 4 billion user accounts protected; vendor-reported.",
  },
  {
    ...claimBase, ...fromSource("src-cequence-ai-gateway-registries"),
    id: "claim-cequence-ai-gateway-registries", subjectType: "product", subjectId: "cequence-ai-gateway",
    statement: "Cequence added AI Discovery, API Registry, LLM Registry and Skill Registry to AI Gateway on 30 Jul 2026, so agents can call approved APIs and LLMs without holding the underlying credentials.",
    effectiveFrom: "2026-07-30", verificationStatus: "vendor_published", confidence: "medium",
    notes: "AI Discovery draws on existing SIEM logs. The LLM Registry includes DLP and per-team usage and spend limits, per the release.",
  },
  {
    ...claimBase, ...fromSource("src-clearvector-series-a"),
    id: "claim-clearvector-series-a", subjectType: "vendor", subjectId: "clearvector",
    statement: "ClearVector raised a $13M Series A on 13 May 2025, led by Scale Venture Partners with Okta Ventures, Inner Loop Capital and Menlo Ventures, bringing total funding to $16M.",
    effectiveFrom: "2025-05-13", verificationStatus: "vendor_published", confidence: "high",
    notes: "Company press release, read via Silicon UK's republication.",
  },
  {
    ...claimBase, ...fromSource("src-clearvector-series-a"),
    id: "claim-clearvector-identity-attribution", subjectType: "product", subjectId: "clearvector-platform",
    statement: "ClearVector says its platform attributes activity to human, machine, third-party and AI identities across cloud control planes, cloud workloads (VMs, containers, Kubernetes) and SaaS applications such as GitHub, to detect, investigate and stop threats.",
    effectiveFrom: null, verificationStatus: "vendor_published", confidence: "medium",
    notes: "Basis for moving ClearVector from api-security to cloud-detection. Response actions were not described in detail.",
  },
];

export const apiSecurityEvents: CatalogEvent[] = [
  { id: "evt-harness-traceable-announce", vendorId: "traceable", date: "2025-02-10", kind: "acquisition",
    title: "Harness and Traceable announce a merger", summary: "Both come from Jyoti Bansal's BIG Labs; the combined company takes the Harness name.", sourceId: "src-harness-traceable-announce" },
  { id: "evt-harness-traceable-close", vendorId: "traceable", date: "2025-03-04", kind: "acquisition",
    title: "Harness completes its merger with Traceable", summary: "Effective 4 Mar 2025. Terms not disclosed.", sourceId: "src-harness-traceable-close" },
  { id: "evt-cequence-platform-9", vendorId: "cequence", date: "2026-06-30", kind: "launch",
    title: "Cequence Platform 9.0 is generally available", summary: "AI assistant, open MCP server and compliance-mapped risk rules.", sourceId: "src-cequence-platform-9" },
  { id: "evt-cequence-ai-gateway-registries", vendorId: "cequence", date: "2026-07-30", kind: "launch",
    title: "Cequence adds registries to AI Gateway", summary: "AI Discovery plus API, LLM and Skill registries for agent access.", sourceId: "src-cequence-ai-gateway-registries" },
];
