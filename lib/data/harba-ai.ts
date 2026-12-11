import type { Claim, Product, Source, Vendor } from "../schema";

const checkedAt = "2026-12-10";

export const harbaAiVendor: Vendor = {
  id: "harba-ai",
  slug: "harba-ai",
  name: "Harba (harba.ai)",
  formerNames: [],
  website: "https://harba.ai/",
  positioning: "Harba configures and operates AI workflows across business systems such as CRM and ERP. Its governance controls apply inside a customer's Harba workspace.",
  primaryCategoryIds: ["ai-governance"],
  adjacentCategoryIds: ["agent-observability"],
  identityScopes: ["agent"],
  verificationStatus: "research_candidate",
  openQuestions: [
    "How long can customers retain or export Pipeline run history?",
    "Which deployment and hosting options are available for a specific implementation?",
  ],
};

export const harbaPipelines: Product = {
  id: "harba-ai-pipelines",
  slug: "harba-ai-pipelines",
  vendorId: harbaAiVendor.id,
  name: "Harba Pipelines",
  positioning: "An operations team can pause a configured business workflow for approval before an action such as a CRM update. The team can inspect the steps, outputs and errors for that run.",
  primaryCategoryIds: ["ai-governance"],
  adjacentCategoryIds: ["agent-observability"],
  deployment: ["unknown"],
  identityScopes: ["agent"],
  availability: "unknown",
  availabilityNote: "Harba offers implementation scoping and configuration. Its public pages do not specify a release stage or a standard hosting arrangement.",
  officialUrl: harbaAiVendor.website,
  useCaseIds: [],
};

const platform: Source = {
  id: "src-harba-ai-platform",
  title: "Harba managed digital workforce platform",
  url: harbaAiVendor.website,
  canonicalUrl: harbaAiVendor.website,
  publisher: "Harba",
  sourceType: "vendor_marketing",
  publishedAt: null,
  retrievedAt: checkedAt,
  volatility: "fast",
  excerpt: "Harba describes configuring Pipelines for repeatable work across customer systems and gives a customer-onboarding example.",
};

const technical: Source = {
  id: "src-harba-ai-technical",
  title: "Harba technical platform overview",
  url: "https://harba.ai/technical",
  canonicalUrl: "https://harba.ai/technical",
  publisher: "Harba",
  sourceType: "official_docs",
  publishedAt: null,
  retrievedAt: checkedAt,
  volatility: "fast",
  excerpt: "The execution and observability sections describe configured approval steps and the run details customers can inspect.",
};

export const harbaAiSources = [platform, technical];

function pipelineClaim(id: string, statement: string, source: Source, notes: string): Claim {
  return {
    id,
    statement,
    subjectType: "product",
    subjectId: harbaPipelines.id,
    capabilityId: null,
    polarity: "asserts",
    sourceId: source.id,
    sourceUrl: source.url,
    sourceType: source.sourceType,
    publishedAt: source.publishedAt,
    observedAt: checkedAt,
    lastCheckedAt: checkedAt,
    effectiveFrom: null,
    effectiveTo: null,
    confidence: "medium",
    verificationStatus: "vendor_published",
    conflictsWith: [],
    notes,
  };
}

export const harbaAiClaims = [
  pipelineClaim("claim-harba-ai-pipeline-approvals",
    "Harba says a Pipeline can require human review before it takes the next configured action in a connected business system.",
    platform, "The Pipelines section illustrates review before a CRM update. Coverage is scoped to work configured in Harba."),
  pipelineClaim("claim-harba-ai-pipeline-history",
    "Harba says customers can inspect a Pipeline run's step activity, outputs, usage and failures.",
    technical, "See Reliability and observability. Harba distinguishes customer-visible Pipeline history from additional support logs."),
];
