import type { Category, Claim, DomainInput, Product, Source, Vendor } from "../schema";

/**
 * Second domain outside the cybersecurity family: AI models and inference (added 2026-12-10).
 *
 * Vendor-agnostic first: the domain and category definitions name no vendor and must stay useful if
 * every vendor is removed. Vendor evidence is layered on top from first-party pages only, as
 * vendor-published claims. Each category links to the security categories that sit around model
 * traffic (AI gateway, AI data security, agent identity, agentic runtime), which is how this domain
 * relates to the rest of the map. Nothing here is a ranking or a comparison.
 */

const CHECKED = "2026-12-10";

export const aiModelsDomainSeeds: Omit<DomainInput, "categoryIds">[] = [
  {
    id: "ai-models",
    slug: "ai-models",
    name: "AI models and inference",
    family: "ai-models-inference",
    charter:
      "Where the models come from and where they run: model providers that sell access through an API, cloud platforms that host many providers' models, and platforms that serve open or custom models. Security teams meet this domain through its data handling (retention, training use, residency) and through the controls placed around model traffic. Added as a pilot; capability cells stay Unknown until a first-party page is cited.",
    typicalOwner: "AI platform or ML engineering team, with procurement, security and legal reviewing data handling",
    budget:
      "Engineering, AI platform or product budgets, usually usage-based (per token or per GPU hour). Security reviews the vendor but rarely owns the spend. Verify with the buyer.",
    depth: "mapped",
    neighborIds: ["ai", "appsec", "cloud", "data"],
  },
];

const SECURITY_NEIGHBORS = ["ai-gateway", "ai-data-security", "agent-identity", "agentic-runtime"];

export const aiModelsCategories: Category[] = [
  {
    id: "foundation-model-apis",
    slug: "foundation-model-apis",
    name: "Foundation model APIs",
    group: "ai-models",
    layer: "core",
    domainIds: ["ai-models"],
    definition:
      "A provider trains its own large models and sells access to them, usually through an API and often through its own chat and agent products as well. Open-weight releases, where the weights can be downloaded and run elsewhere, belong here too and should be marked as such. Distinct from cloud model platforms, which host several providers' models, and from inference platforms, which run models they did not train.",
    buyerQuestion: "Which models do our teams call, under what terms, and what happens to the data we send them?",
    buyerOwner: "AI platform or engineering leadership; security, privacy and legal review the data terms.",
    triggers: ["A team wants to ship a feature built on a model API", "Spend on several model providers with no owner", "Security questionnaire for a model provider"],
    budgetSource: "Engineering or product, priced per token or per seat. Verify with the buyer.",
    outcomes: ["A known list of approved model providers", "Data retention and training terms on record for each"],
    adjacentCategoryIds: ["cloud-model-platforms", "inference-platforms", ...SECURITY_NEIGHBORS],
    exampleWorkflow:
      "Before a team ships a support assistant, security reviews the provider's commercial data terms: whether inputs train models, how long they are kept, and whether zero retention is available. The approved provider is then reached through the company's AI gateway.",
  },
  {
    id: "cloud-model-platforms",
    slug: "cloud-model-platforms",
    name: "Cloud model platforms",
    group: "ai-models",
    layer: "core",
    domainIds: ["ai-models"],
    definition:
      "A cloud provider's managed service that offers models from several providers inside the customer's cloud account, under the cloud's identity, network, logging and billing controls. Many companies reach foundation models this way instead of contracting with each model provider.",
    buyerQuestion: "Can we use the models we need inside the cloud account, identity and logging we already govern?",
    buyerOwner: "Cloud platform or AI platform team; cloud security sets the guardrails.",
    triggers: ["Existing cloud commitment to spend down", "Requirement to keep model traffic in a region or private network", "Need for one bill across model providers"],
    budgetSource: "Cloud or platform budget, often drawn from an existing cloud commitment. Verify with the buyer.",
    outcomes: ["Model access under existing cloud identity and logging", "One contract path for several model providers"],
    adjacentCategoryIds: ["foundation-model-apis", "inference-platforms", ...SECURITY_NEIGHBORS],
    exampleWorkflow:
      "An engineering team enables two providers' models in its cloud account. Access is granted through the cloud's IAM roles, calls stay on a private endpoint, and usage appears in the cloud's audit log and bill.",
  },
  {
    id: "inference-platforms",
    slug: "inference-platforms",
    name: "Inference platforms",
    group: "ai-models",
    layer: "core",
    domainIds: ["ai-models"],
    definition:
      "Services that run models the platform did not train, mostly open-weight or customer-tuned models, behind an API or on dedicated capacity, competing on speed, cost and model choice. Some build their own inference chips; others run on rented GPUs. Distinct from foundation model APIs, which sell a provider's own models.",
    buyerQuestion: "Where do we run open or fine-tuned models, at what latency and cost, and who can see the data?",
    buyerOwner: "ML engineering or AI platform team.",
    triggers: ["Moving a workload to an open-weight model for cost or control", "Latency requirement a hosted API can't meet", "Serving a fine-tuned model"],
    budgetSource: "Engineering, priced per token, per GPU hour or for reserved capacity. Verify with the buyer.",
    outcomes: ["Production serving for open or custom models", "Known cost and latency per workload"],
    adjacentCategoryIds: ["foundation-model-apis", "cloud-model-platforms", ...SECURITY_NEIGHBORS],
    exampleWorkflow:
      "A team fine-tunes an open-weight model on support tickets and deploys it on an inference platform's dedicated endpoint. Security asks where the weights and request logs are stored and who at the platform can reach them.",
  },
];

const src = (x: Omit<Source, "canonicalUrl" | "retrievedAt">): Source => ({
  ...x,
  canonicalUrl: x.url,
  retrievedAt: CHECKED,
});

export const aiModelsSources: Source[] = [
  src({
    id: "src-anthropic-commercial-training",
    title: "Anthropic Privacy Center — Is my data used for model training? (commercial)",
    url: "https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training",
    publisher: "Anthropic",
    sourceType: "official_docs",
    publishedAt: "2026-08-18",
    volatility: "moderate",
    excerpt:
      "By default, Anthropic will not use inputs or outputs from its commercial products (e.g. Claude for Work, Anthropic API, Claude Gov) to train its models, unless the customer reports feedback or otherwise chooses to allow it.",
  }),
  src({
    id: "src-anthropic-commercial-retention",
    title: "Anthropic Privacy Center — How long do you store my organization's data?",
    url: "https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data",
    publisher: "Anthropic",
    sourceType: "official_docs",
    publishedAt: "2026-07-01",
    volatility: "moderate",
    excerpt:
      "For Anthropic API users, inputs and outputs are deleted on the backend within 30 days of receipt or generation, except for services with longer retention under the customer's control (e.g. Files API), a zero data retention agreement, Usage Policy enforcement, or legal requirements.",
  }),
  src({
    id: "src-openai-enterprise-privacy",
    title: "OpenAI — Enterprise privacy at OpenAI",
    url: "https://openai.com/enterprise-privacy/",
    publisher: "OpenAI",
    sourceType: "official_docs",
    publishedAt: null,
    volatility: "moderate",
    excerpt:
      "By default, OpenAI does not use business data from ChatGPT Business, Enterprise, Edu and the API Platform for training unless the customer opts in. The API Platform has been audited for SOC 2 Type 2. Except for certain endpoints, OpenAI may retain API inputs and outputs for up to 30 days to provide the services and identify abuse.",
  }),
  src({
    id: "src-aws-bedrock-data-protection",
    title: "Amazon Bedrock User Guide — Data protection",
    url: "https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html",
    publisher: "Amazon Web Services",
    sourceType: "official_docs",
    publishedAt: null,
    volatility: "moderate",
    excerpt:
      "Amazon Bedrock runs each model provider's software in a per-Region Model Deployment Account that the model provider can't access, so model providers don't have access to Amazon Bedrock logs or to customer prompts and completions.",
  }),
  src({
    id: "src-together-privacy",
    title: "Together AI — Privacy Policy (updated 17 Dec 2025)",
    url: "https://www.together.ai/privacy",
    publisher: "Together AI",
    sourceType: "official_docs",
    publishedAt: "2025-12-17",
    volatility: "moderate",
    excerpt:
      "Together AI says it does not use data collected from customers to train its models without explicit opt-in, and that customers can set the platform so it does not retain training data, prompts or model responses for any purpose.",
  }),
];

const s = Object.fromEntries(aiModelsSources.map((x) => [x.id, x])) as Record<string, Source>;

/** OpenAI is new. Anthropic's vendor record lives in anthropic-2026-12.ts (one vendor ID). */
export const aiModelsVendors: Vendor[] = [
  {
    id: "openai",
    slug: "openai",
    name: "OpenAI",
    formerNames: [],
    website: "https://openai.com/",
    positioning:
      "Model provider selling access to its own models through the OpenAI API Platform and through ChatGPT business plans. Listed in the AI models domain; its data handling terms are what security teams review.",
    primaryCategoryIds: ["foundation-model-apis"],
    adjacentCategoryIds: ["agentic-runtime", "agent-identity"],
    identityScopes: [],
    verificationStatus: "research_candidate",
    openQuestions: [
      "Only the enterprise privacy page was read. Certifications beyond SOC 2 Type 2, data residency options and zero data retention eligibility not recorded.",
      "OpenAI co-authored the WAG draft (see claim-ietf-wag); its own platform support for WAG not checked.",
    ],
    facts: [],
  },
  {
    id: "together-ai",
    slug: "together-ai",
    name: "Together AI",
    formerNames: [],
    website: "https://www.together.ai/",
    positioning:
      "Inference platform that hosts, fine-tunes and trains open and custom models behind an API. Listed in the AI models domain; its data handling terms are what security teams review.",
    primaryCategoryIds: ["inference-platforms"],
    adjacentCategoryIds: [],
    identityScopes: [],
    verificationStatus: "research_candidate",
    openQuestions: [
      "Only the privacy policy was read. Certifications, data residency, dedicated-endpoint isolation and default retention settings not recorded.",
    ],
    facts: [],
  },
];

export const aiModelsProducts: Product[] = [
  {
    id: "claude-api",
    slug: "claude-api",
    vendorId: "anthropic",
    name: "Claude API (Anthropic API)",
    positioning: "API access to Anthropic's Claude models for building applications and agents.",
    primaryCategoryIds: ["foundation-model-apis"],
    adjacentCategoryIds: [],
    identityScopes: [],
    deployment: ["saas"],
    availability: "generally_available",
    availabilityNote: "Commercial API covered by Anthropic's commercial terms and privacy articles. Cloud-marketplace routes (e.g. through cloud model platforms) not recorded here.",
    officialUrl: "https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data",
    useCaseIds: [],
  },
  {
    id: "openai-api-platform",
    slug: "openai-api-platform",
    vendorId: "openai",
    name: "OpenAI API Platform",
    positioning: "API access to OpenAI's models for building applications and agents.",
    primaryCategoryIds: ["foundation-model-apis"],
    adjacentCategoryIds: [],
    identityScopes: [],
    deployment: ["saas"],
    availability: "generally_available",
    availabilityNote: "Commercial API described on OpenAI's enterprise privacy page. Cloud-marketplace routes not recorded here.",
    officialUrl: "https://openai.com/enterprise-privacy/",
    useCaseIds: [],
  },
  {
    id: "amazon-bedrock",
    slug: "amazon-bedrock",
    vendorId: "amazon-web-services",
    name: "Amazon Bedrock",
    positioning: "AWS's managed service for using several providers' foundation models inside an AWS account.",
    primaryCategoryIds: ["cloud-model-platforms"],
    adjacentCategoryIds: [],
    identityScopes: [],
    deployment: ["cloud_native"],
    availability: "generally_available",
    availabilityNote: "Generally available AWS service; Region and model availability vary and are not recorded here.",
    officialUrl: "https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html",
    useCaseIds: [],
  },
  {
    id: "together-ai-platform",
    slug: "together-ai-platform",
    vendorId: "together-ai",
    name: "Together AI platform",
    positioning: "APIs and web interfaces to host, use, fine-tune and train large AI models, per Together AI's privacy policy.",
    primaryCategoryIds: ["inference-platforms"],
    adjacentCategoryIds: [],
    identityScopes: [],
    deployment: ["saas"],
    availability: "generally_available",
    availabilityNote: "Described as available services in the privacy policy. Dedicated and self-hosted options not checked.",
    officialUrl: "https://www.together.ai/",
    useCaseIds: [],
  },
];

function claim(id: string, statement: string, subjectId: string, source: Source, notes: string, confidence: Claim["confidence"] = "medium"): Claim {
  return {
    id,
    statement,
    subjectType: "product",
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

export const aiModelsClaims: Claim[] = [
  claim(
    "claim-claude-api-no-training",
    "Anthropic says it does not use inputs or outputs from its commercial products, including the Anthropic API, to train its models by default.",
    "claude-api",
    s["src-anthropic-commercial-training"],
    "Vendor privacy article dated 18 Aug 2026, read 2026-12-10. Exception: feedback the customer chooses to submit.",
  ),
  claim(
    "claim-claude-api-retention",
    "Anthropic says Anthropic API inputs and outputs are deleted within 30 days, unless a customer-controlled feature, a zero data retention agreement, Usage Policy enforcement or law requires otherwise.",
    "claude-api",
    s["src-anthropic-commercial-retention"],
    "Vendor privacy article dated 1 Jul 2026, read 2026-12-10. Flagged Usage Policy violations can be kept up to 2 years.",
  ),
  claim(
    "claim-openai-api-no-training",
    "OpenAI says business data from the API Platform is not used to train its models by default, unless the customer opts in.",
    "openai-api-platform",
    s["src-openai-enterprise-privacy"],
    "Vendor page, read 2026-12-10. Applies to API data after 1 Mar 2023 per the page.",
  ),
  claim(
    "claim-openai-api-retention",
    "OpenAI says it may retain API inputs and outputs for up to 30 days to provide the services and identify abuse, except for certain endpoints and features listed in its platform docs.",
    "openai-api-platform",
    s["src-openai-enterprise-privacy"],
    "Vendor page, read 2026-12-10. The endpoint exceptions were not read.",
  ),
  claim(
    "claim-openai-api-soc2",
    "OpenAI says its API Platform has been audited for SOC 2 Type 2.",
    "openai-api-platform",
    s["src-openai-enterprise-privacy"],
    "Vendor statement; the report itself was not seen.",
  ),
  claim(
    "claim-bedrock-provider-isolation",
    "AWS says Amazon Bedrock runs each model provider's software in deployment accounts the provider can't access, so model providers don't see Amazon Bedrock logs or customer prompts and completions.",
    "amazon-bedrock",
    s["src-aws-bedrock-data-protection"],
    "AWS documentation, read 2026-12-10. Says nothing about AWS's own retention; not checked.",
  ),
  claim(
    "claim-together-no-training",
    "Together AI says it does not use customer data to train its models without explicit opt-in, and that customers can set the platform not to retain prompts, responses or training data.",
    "together-ai-platform",
    s["src-together-privacy"],
    "Privacy policy updated 17 Dec 2025, read 2026-12-10. Default retention setting not stated on the page.",
  ),
];

/** Seat that owns each category in this domain. */
export const aiModelsCategoryOwners: Record<string, string[]> = {
  "foundation-model-apis": ["ai-owner"],
  "cloud-model-platforms": ["ai-owner", "platform"],
  "inference-platforms": ["ai-owner", "platform"],
};
