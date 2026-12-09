import type { CatalogEvent, Claim, Product, Source, Vendor } from "../schema";

// Fills three categories that had no products, checked 2026-12-09. Research candidates only.
// - Agent observability: Arize, Braintrust, HoneyHive, Weights & Biases (Weave) and Fiddler, the LLMOps names SACR
//   lists. Fiddler is subject to CrowdStrike's announced acquisition (deal crowdstrike-fiddler); W&B is owned by CoreWeave.
// - IAST: Contrast Assess and Black Duck Seeker, under vendors already in the catalog.
// - Shadow AI discovery: Nudge Security.
// Vendor-published claims only. Customer quotes, usage counts, analyst mentions and benchmark figures are not adopted.
// No relationships are added. See docs/market-research/observability-iast-shadow-ai-batch-2026-12.md.

const CHECKED = "2026-12-09";
const DOC =
  "See docs/market-research/observability-iast-shadow-ai-batch-2026-12.md.";
const NOT_ID: Vendor["identityScopes"] = ["not_an_identity_control"];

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

export const obsIastShadowVendors: Vendor[] = [
  vendor({
    id: "arize",
    slug: "arize",
    name: "Arize AI",
    website: "https://arize.com/",
    positioning:
      "Agent observability and evaluation: traces of what an agent did, span, trace and session evals, and prompt testing before release. Phoenix is the open-source edition; Arize AX is the managed platform. Built on OpenInference and OpenTelemetry.",
    primaryCategoryIds: ["agent-observability"],
    adjacentCategoryIds: ["ai-governance"],
    identityScopes: NOT_ID,
    openQuestions: [
      "Does Arize feed traces to security tools (SIEM) or only to engineering workflows?",
    ],
  }),
  vendor({
    id: "braintrust",
    slug: "braintrust",
    name: "Braintrust",
    website: "https://www.braintrust.dev/",
    positioning:
      "Observability and evals for AI agents: inspects every prompt, response and tool call in production, searches app logs, scores outputs with LLMs, code or humans, and turns trace patterns into evals that test a fix before release.",
    primaryCategoryIds: ["agent-observability"],
    adjacentCategoryIds: [],
    identityScopes: NOT_ID,
    openQuestions: ["Is there a self-hosted option?"],
  }),
  vendor({
    id: "honeyhive",
    slug: "honeyhive",
    name: "HoneyHive",
    website: "https://www.honeyhive.ai/",
    positioning:
      "Agent observability and evaluation: replays each run step by step (tool calls, prompts and decisions), follows long-running and multi-agent trajectories, scores live traffic and alerts by email or webhook when a score breaks a threshold.",
    primaryCategoryIds: ["agent-observability"],
    adjacentCategoryIds: [],
    identityScopes: NOT_ID,
    openQuestions: ["Deployment options and pricing were not checked."],
  }),
  vendor({
    id: "weights-biases",
    slug: "weights-biases",
    name: "Weights & Biases",
    website: "https://wandb.ai/",
    positioning:
      "AI developer platform. W&B Weave gives observability for production agents (sessions, turns, tools and sub-agents traced as first-class objects), monitoring signals with Slack and webhook alerts, an evaluation framework and Weave Guardrails scorers. Owned by CoreWeave since 5 May 2025.",
    primaryCategoryIds: ["agent-observability"],
    adjacentCategoryIds: ["ai-application-security"],
    identityScopes: NOT_ID,
    openQuestions: [
      "How is Weave sold relative to W&B Models and CoreWeave's cloud?",
    ],
    facts: [
      {
        label: "Ownership",
        value: "CoreWeave; acquisition completed 5 May 2025",
        sourceId: "src-obs-coreweave-wandb",
      },
    ],
  }),
  vendor({
    id: "fiddler",
    slug: "fiddler",
    name: "Fiddler AI",
    website: "https://www.fiddler.ai/",
    positioning:
      "Describes itself as a control plane for enterprise AI agents: monitoring and evals, inline guardrails on the agent's request and response path (PII, PHI and secrets redaction), an inventory of connected agents and a record of each enforcement decision. CrowdStrike announced its intent to acquire Fiddler on 3 Nov 2026.",
    primaryCategoryIds: ["agent-observability"],
    adjacentCategoryIds: [
      "ai-governance",
      "ai-application-security",
      "ai-data-security",
    ],
    identityScopes: NOT_ID,
    openQuestions: [
      "Has the CrowdStrike acquisition closed? The catalog records intent only.",
      "Will Fiddler stay sold standalone or only as CrowdStrike Falcon Observe?",
    ],
  }),
  vendor({
    id: "nudge-security",
    slug: "nudge-security",
    name: "Nudge Security",
    website: "https://www.nudgesecurity.com/",
    positioning:
      "Workforce security for AI, SaaS and identity: a historical inventory of the AI and SaaS apps, accounts, identities and connections employees use, plus AI governance guardrails, SaaS posture management, third-party risk and SaaS spend.",
    primaryCategoryIds: ["shadow-ai-discovery"],
    adjacentCategoryIds: ["sspm", "ai-governance", "third-party-risk"],
    identityScopes: ["human", "nhi"],
    openQuestions: [
      "How does discovery work (email, browser extension, IdP), and what does it miss?",
    ],
  }),
];

export const obsIastShadowProducts: Product[] = [
  product({
    id: "arize-ax-phoenix",
    slug: "arize-ax-phoenix",
    vendorId: "arize",
    name: "Arize AX and Phoenix",
    positioning:
      "Phoenix: open-source tracing and evals, run locally or self-hosted. Arize AX: managed platform with its own datastore, online evals and improvement workflows.",
    primaryCategoryIds: ["agent-observability"],
    adjacentCategoryIds: [],
    identityScopes: NOT_ID,
    deployment: ["saas", "open_source", "self_hosted"],
    availabilityNote: "Pricing not checked.",
    officialUrl: "https://arize.com/",
  }),
  product({
    id: "braintrust-platform",
    slug: "braintrust-platform",
    vendorId: "braintrust",
    name: "Braintrust",
    positioning:
      "Trace and log observability, evals and automatic pattern discovery across agent traces.",
    primaryCategoryIds: ["agent-observability"],
    adjacentCategoryIds: [],
    identityScopes: NOT_ID,
    availabilityNote: "Pricing and deployment options not checked.",
    officialUrl: "https://www.braintrust.dev/",
  }),
  product({
    id: "honeyhive-platform",
    slug: "honeyhive-platform",
    vendorId: "honeyhive",
    name: "HoneyHive",
    positioning:
      "Trace replay, long-running trajectory debugging, production scoring with threshold alerts, and experiments built from real traces.",
    primaryCategoryIds: ["agent-observability"],
    adjacentCategoryIds: [],
    identityScopes: NOT_ID,
    availabilityNote: "Pricing and deployment options not checked.",
    officialUrl: "https://www.honeyhive.ai/",
  }),
  product({
    id: "wandb-weave",
    slug: "wandb-weave",
    vendorId: "weights-biases",
    name: "W&B Weave",
    positioning:
      "Agent-native tracing, behavior monitoring signals, an evaluation API, Playground and Weave Guardrails safety and quality scorers.",
    primaryCategoryIds: ["agent-observability"],
    adjacentCategoryIds: ["ai-application-security"],
    identityScopes: NOT_ID,
    availabilityNote: "Pricing not checked.",
    officialUrl: "https://wandb.ai/site/weave/",
  }),
  product({
    id: "fiddler-platform",
    slug: "fiddler-platform",
    vendorId: "fiddler",
    name: "Fiddler AI Control Plane",
    positioning:
      "Monitoring and evals, inline guardrails at the agent's request and response path, agent inventory and an audit record of enforcement decisions; guardrails run on Fiddler's own Centor models in the customer environment.",
    primaryCategoryIds: ["agent-observability"],
    adjacentCategoryIds: ["ai-application-security", "ai-governance"],
    identityScopes: NOT_ID,
    deployment: ["saas", "self_hosted"],
    availabilityNote:
      "SaaS, VPC and AWS GovCloud per the homepage. CrowdStrike plans to sell it as Falcon Observe; packaging after close not confirmed.",
    officialUrl: "https://www.fiddler.ai/",
  }),
  product({
    id: "contrast-assess",
    slug: "contrast-assess",
    vendorId: "contrast-security",
    name: "Contrast Assess (IAST)",
    positioning:
      "Instruments the running application with sensors that follow code execution and data flow, pinpointing vulnerable lines of code during development and test.",
    primaryCategoryIds: ["iast"],
    adjacentCategoryIds: ["sca"],
    identityScopes: NOT_ID,
    deployment: ["saas", "self_hosted"],
    availabilityNote: "Deployment options and pricing not checked.",
    officialUrl: "https://www.contrastsecurity.com/contrast-assess",
  }),
  product({
    id: "black-duck-seeker",
    slug: "black-duck-seeker",
    vendorId: "black-duck",
    name: "Seeker (IAST)",
    positioning:
      "IAST for web applications that monitors app interactions during normal testing, retests findings to confirm they are exploitable (active verification), tracks sensitive data and discovers APIs.",
    primaryCategoryIds: ["iast"],
    adjacentCategoryIds: ["api-security", "sca"],
    identityScopes: NOT_ID,
    deployment: ["self_hosted"],
    availabilityNote:
      "Integrates Black Duck Binary Analysis. Deployment options and pricing not checked.",
    officialUrl:
      "https://www.blackduck.com/interactive-application-security-testing.html",
  }),
  product({
    id: "nudge-platform",
    slug: "nudge-platform",
    vendorId: "nudge-security",
    name: "Nudge Security platform",
    positioning:
      "Shadow AI and SaaS discovery with a historical inventory from day one, AI governance guardrails, SSPM, third-party risk and SaaS spend management.",
    primaryCategoryIds: ["shadow-ai-discovery"],
    adjacentCategoryIds: ["sspm", "ai-governance", "third-party-risk"],
    identityScopes: ["human", "nhi"],
    availabilityNote: "Pricing not checked.",
    officialUrl: "https://www.nudgesecurity.com/",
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
    id: "src-obs-arize-home",
    title: "Agent Observability, Evaluation & Improvement Platform | Arize AI",
    url: "https://arize.com/",
    publisher: "Arize AI",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Observe, evaluate and learn; Phoenix is open source and self-hostable, Arize AX is the managed platform; built on OpenInference and OpenTelemetry.",
  },
  {
    id: "src-obs-braintrust-home",
    title: "Braintrust - The observability agent",
    url: "https://www.braintrust.dev/",
    publisher: "Braintrust",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Inspect prompts, responses and tool calls in real time; score with LLMs, code or humans; automatic pattern discovery across traces.",
  },
  {
    id: "src-obs-honeyhive-home",
    title: "HoneyHive - Agent Observability & Evaluation Platform",
    url: "https://www.honeyhive.ai/",
    publisher: "HoneyHive",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Replay any run step by step; debug long-running agents; score live traffic; alert by email or webhook when a threshold breaks.",
  },
  {
    id: "src-obs-wandb-weave",
    title: "W&B Weave: Observability for production agents",
    url: "https://wandb.ai/site/weave/",
    publisher: "Weights & Biases",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Sessions, turns, steps, tools and sub-agents traced as first-class concepts; signals with Slack and webhook alerts; evaluation API; Weave Guardrails scorers.",
  },
  {
    id: "src-obs-coreweave-wandb",
    title: "CoreWeave Completes Acquisition of Weights & Biases",
    url: "https://investors.coreweave.com/news/news-details/2025/CoreWeave-Completes-Acquisition-of-Weights--Biases/default.aspx",
    publisher: "CoreWeave",
    sourceType: "press_release",
    publishedAt: "2025-05-05",
    excerpt:
      "CoreWeave announced that it has completed its acquisition of Weights & Biases.",
  },
  {
    id: "src-obs-fiddler-home",
    title: "Fiddler AI: The Control Plane for Enterprise AI Agents",
    url: "https://www.fiddler.ai/",
    publisher: "Fiddler AI",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Monitoring and evals, inline enforcement at the agent's request and response path, agent inventory and recorded enforcement decisions; SaaS, VPC and AWS GovCloud.",
  },
  {
    id: "src-obs-contrast-assess",
    title: "Contrast Assess | Application Code Security | Contrast",
    url: "https://www.contrastsecurity.com/contrast-assess",
    publisher: "Contrast Security",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Contrast Assess (IAST) uses an agent that instruments the running application with sensors monitoring code execution, data flow and configuration.",
  },
  {
    id: "src-obs-blackduck-seeker",
    title: "Seeker Interactive Web-Based Application Security | Black Duck",
    url: "https://www.blackduck.com/interactive-application-security-testing.html",
    publisher: "Black Duck",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Seeker IAST with active verification that retests findings, sensitive-data tracking and API discovery; integrates Black Duck Binary Analysis.",
  },
  {
    id: "src-obs-nudge-home",
    title: "SaaS & AI Security Platform | Nudge Security",
    url: "https://www.nudgesecurity.com/",
    publisher: "Nudge Security",
    sourceType: "vendor_marketing",
    publishedAt: null,
    excerpt:
      "Shadow AI and SaaS discovery with a historical inventory of apps, accounts, identities and connections; AI governance; SSPM; third-party risk; SaaS spend.",
  },
];

export const obsIastShadowSources: Source[] = seeds.map((seed) => ({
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
  confidence: Claim["confidence"],
  statement: string,
  notes: string,
];

const claimSeeds: ClaimSeed[] = [
  [
    "claim-obs-arize",
    "arize-ax-phoenix",
    "src-obs-arize-home",
    "medium",
    "Arize's homepage says Phoenix is an open-source platform for tracing AI applications and running evaluations that can run locally or be self-hosted, and that Arize AX is the managed platform built on the same OpenInference and OpenTelemetry standards.",
    "Span and download counts on the page are not adopted.",
  ],
  [
    "claim-obs-braintrust",
    "braintrust-platform",
    "src-obs-braintrust-home",
    "medium",
    "Braintrust's homepage says it lets teams inspect every agent trace and tool call in production, score outputs with LLMs, code or humans, and surface patterns in traces automatically.",
    "Query-speed comparisons on the page are not adopted.",
  ],
  [
    "claim-obs-honeyhive",
    "honeyhive-platform",
    "src-obs-honeyhive-home",
    "medium",
    "HoneyHive's homepage says it replays any agent run step by step, including every tool call, prompt and decision, and alerts by email or webhook when a score breaks a threshold.",
    "The dashboards on the page are illustrations.",
  ],
  [
    "claim-obs-weave",
    "wandb-weave",
    "src-obs-wandb-weave",
    "medium",
    "The W&B Weave page says Weave traces sessions, turns, steps, tools and sub-agents as first-class concepts and routes alerts through Slack notifications and webhooks.",
    "Weave Guardrails scorers are named on the same page.",
  ],
  [
    "claim-obs-wandb-owner",
    "vendor:weights-biases",
    "src-obs-coreweave-wandb",
    "high",
    "CoreWeave's 5 May 2025 release says it has completed its acquisition of Weights & Biases.",
    "Acquirer's release; price not stated in it.",
  ],
  [
    "claim-obs-fiddler",
    "fiddler-platform",
    "src-obs-fiddler-home",
    "medium",
    "Fiddler's homepage says its guardrails detect and redact PII, PHI and secrets on the agent's request and response path, and that it keeps an inventory of connected agents with each enforcement decision recorded.",
    "Precision, latency and cost-reduction figures on the page are vendor claims and are not adopted.",
  ],
  [
    "claim-obs-contrast-assess",
    "contrast-assess",
    "src-obs-contrast-assess",
    "medium",
    "Contrast's Assess page says Contrast Assess uses an agent that instruments the running application with sensors that monitor code execution, data flow and configuration as the code runs.",
    "Survey statistics on the page are not adopted.",
  ],
  [
    "claim-obs-seeker",
    "black-duck-seeker",
    "src-obs-blackduck-seeker",
    "medium",
    "Black Duck's Seeker page describes IAST for web applications with active verification that automatically retests identified vulnerabilities to confirm whether they can be exploited, plus sensitive-data tracking and API discovery.",
    "'Near-zero false positives' is a vendor claim and is not adopted.",
  ],
  [
    "claim-obs-nudge",
    "nudge-platform",
    "src-obs-nudge-home",
    "medium",
    "Nudge Security's homepage lists shadow AI and SaaS discovery with a historical inventory of apps, accounts, identities and connections, alongside AI governance, SaaS security posture management, third-party risk and SaaS spend management.",
    "Adoption percentages and customer quotes on the page are not adopted.",
  ],
];

const sourceById = Object.fromEntries(
  obsIastShadowSources.map((s) => [s.id, s]),
);

export const obsIastShadowClaims: Claim[] = claimSeeds.map(
  ([id, subject, sourceId, confidence, statement, notes]) => {
    const isVendor = subject.startsWith("vendor:");
    const source = sourceById[sourceId];
    return {
      id,
      statement,
      subjectType: isVendor ? "vendor" : "product",
      subjectId: isVendor ? subject.slice("vendor:".length) : subject,
      capabilityId: null,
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

export const obsIastShadowEvents: CatalogEvent[] = [
  {
    id: "evt-coreweave-wandb-close",
    vendorId: "weights-biases",
    date: "2025-05-05",
    kind: "acquisition",
    title: "CoreWeave completes the Weights & Biases acquisition",
    summary:
      "Completion announced by CoreWeave; price not stated in the release.",
    sourceId: "src-obs-coreweave-wandb",
  },
];
