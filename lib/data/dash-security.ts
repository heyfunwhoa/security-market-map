import type { Claim, CustomerStory, Product, Source, Vendor } from "../schema";

const checked = "2026-12-05";
const placement = {
  primaryCategoryIds: ["agentic-runtime"],
  adjacentCategoryIds: ["mcp-security", "ai-governance"],
};

export const dashVendor: Vendor = {
  id: "dash-security",
  slug: "dash-security",
  name: "Dash Security",
  website: "https://dash.security/",
  formerNames: [],
  positioning: "Dash helps security teams see which AI agents and tools employees use, investigate what happened in a session and set rules for actions the agents can take.",
  ...placement,
  identityScopes: ["agent"],
  verificationStatus: "research_candidate",
  openQuestions: [
    "For each agent in scope, which actions can Dash block, which can it only observe, and which integration enables each mode?",
    "Which client, plugin or permissions does the deployment require on each platform?",
    "What funding amount has the company disclosed, and which customers have publicly identified themselves?",
  ],
};

export const dashProduct: Product = {
  id: "dash-agent-security-platform",
  slug: "dash-agent-security-platform",
  vendorId: dashVendor.id,
  name: "Dash Agent Security Platform",
  positioning: "Security teams can trace an AI agent’s tool calls back to the user’s request, inspect the MCP servers and skills it can use, and apply policy to supported actions.",
  ...placement,
  identityScopes: ["agent"],
  useCaseIds: ["uc-agentic-endpoint"],
  deployment: ["unknown"],
  availability: "unknown",
  availabilityNote: "Dash describes deployment through existing MDM or EDR. The hosting options, edition requirements and availability of each integration need confirmation.",
  officialUrl: "https://dash.security/platform",
};

function source(record: Omit<Source, "canonicalUrl" | "retrievedAt">): Source {
  return { ...record, canonicalUrl: record.url, retrievedAt: checked };
}

const platform = source({
  id: "src-dash-platform", title: "Dash agentic AI security platform", publisher: "Dash Security",
  url: dashProduct.officialUrl, sourceType: "vendor_marketing", publishedAt: null, volatility: "fast",
  excerpt: "Full AI Visibility and AI Governance describe inventory and scoped policies. Deploy describes MDM and EDR distribution. What customers say includes an anonymous account of the footprint visible through Dash.",
});
const faq = source({
  id: "src-dash-faq", title: "AI agent security FAQ", publisher: "Dash Security",
  url: "https://dash.security/faq", sourceType: "vendor_marketing", publishedAt: null, volatility: "fast",
  excerpt: "How it works explains how Dash compares a session with the user’s request. Deployment and performance describes a lightweight client, multiple deployment models and enrichment for CrowdStrike Falcon.",
});
const supplyChain = source({
  id: "src-dash-agent-supply-chain", title: "MCP server, skills and plugin security", publisher: "Dash Security",
  url: "https://dash.security/use-cases/secure-agent-supply-chain", sourceType: "vendor_marketing", publishedAt: null, volatility: "fast",
  excerpt: "How Dash secures the supply chain lists component discovery, assessment of reachable resources and policies scoped to identity, tool and data sensitivity.",
});
const chatgpt = source({
  id: "src-dash-chatgpt-dots", title: "Dash launches runtime protection for ChatGPT Dots", publisher: "Dash Security",
  url: "https://dash.security/blog/dash-launches-runtime-protection-for-chatgpt-dots", sourceType: "vendor_marketing", publishedAt: "2026-12-01", volatility: "fast",
  excerpt: "The launch post and FAQs explain administrator setup, the decision before a supported action runs, and the limits of the events exposed by the integration.",
});
const company = source({
  id: "src-dash-company", title: "Dash Security leadership and backers", publisher: "Dash Security",
  url: "https://dash.security/about-us", sourceType: "vendor_marketing", publishedAt: null, volatility: "moderate",
  excerpt: "Leadership identifies the three co-founders and their roles. The investor section displays Wing Venture Capital.",
});
const accelerator = source({
  id: "src-aws-2026-cybersecurity-accelerator", title: "2026 Cybersecurity Startup Accelerator cohort", publisher: "AWS Press Center",
  url: "https://press.aboutamazon.com/aws/2026/1/crowdstrike-aws-and-nvidia-select-35-startups-for-the-2026-cybersecurity-startup-accelerator",
  sourceType: "press_release", publishedAt: "2026-01-05", volatility: "stable",
  excerpt: "The organizers list Dash Security among the companies selected for the 2026 AWS, CrowdStrike and NVIDIA accelerator.",
});
const investor = source({
  id: "src-dash-yl-backing", title: "Ofer Schreiber on backing Dash Security’s founders", publisher: "Ofer Schreiber, YL Ventures",
  url: "https://www.linkedin.com/posts/oferschr_always-a-pleasure-catching-up-with-amol-mathur-activity-7473058190411231233-icG7",
  sourceType: "vendor_marketing", publishedAt: null, volatility: "moderate",
  excerpt: "Schreiber describes the Dash founders as a team the firm backs. The post gives no investment amount or lead-investor designation.",
});

export const dashSources = [platform, faq, supplyChain, chatgpt, company, accelerator, investor];

function claim(subject: Vendor | Product, evidence: Source, record: Pick<Claim, "id" | "statement" | "notes"> & Partial<Pick<Claim, "capabilityId" | "verificationStatus">>): Claim {
  return {
    subjectType: "vendorId" in subject ? "product" : "vendor", subjectId: subject.id,
    capabilityId: null, polarity: "asserts", verificationStatus: "vendor_published", confidence: "medium",
    sourceId: evidence.id, sourceType: evidence.sourceType, sourceUrl: evidence.url, publishedAt: evidence.publishedAt,
    observedAt: checked, lastCheckedAt: checked, effectiveFrom: null, effectiveTo: null, conflictsWith: [],
    ...record,
  };
}

export const dashClaims: Claim[] = [
  claim(dashProduct, platform, {
    id: "claim-dash-inventory", capabilityId: "cap-agent-asset-inventory",
    statement: "Dash says it identifies AI agents, MCP servers and skills in use and distinguishes approved platforms from shadow AI.",
    notes: "Full AI Visibility. Inventory completeness depends on the connected environments.",
  }),
  claim(dashProduct, faq, {
    id: "claim-dash-session-context", capabilityId: "cap-agent-session-context",
    statement: "Dash says it compares a user's request with later tool calls and outcomes to detect when an agent departs from the task.",
    notes: "How it works. Detection accuracy and coverage by agent require evaluation.",
  }),
  claim(dashProduct, supplyChain, {
    id: "claim-dash-mcp-policy",
    statement: "Dash says it identifies which agents use a given MCP server or skill, assesses what the component can reach and lets teams restrict its use by identity, tool and data sensitivity.",
    notes: "How Dash secures the supply chain. Confirm the policy actions available for each integration.",
  }),
  claim(dashProduct, platform, {
    id: "claim-dash-governance",
    statement: "Dash says administrators can scope AI policies by user and platform and choose whether to notify the user or block a supported action or session.",
    notes: "AI Governance. The available responses depend on the platform.",
  }),
  claim(dashProduct, chatgpt, {
    id: "claim-dash-chatgpt-preexec", capabilityId: "cap-agent-preexec-control",
    statement: "Dash says ChatGPT can ask it for a policy decision before a supported Dot or Codex Cloud action runs. A denial stops that action.",
    notes: "ChatGPT integration only. An administrator must enable the Dash plugin for the team and configure the policy. Other agents require their own coverage evidence.",
  }),
  claim(dashProduct, platform, {
    id: "claim-dash-distribution",
    statement: "Dash describes an agentless deployment through existing MDM or EDR tooling, including CrowdStrike Falcon.",
    notes: "Deploy. This identifies a distribution path. The FAQ separately describes the client used in some configurations.",
  }),
  claim(dashProduct, faq, {
    id: "claim-dash-client",
    statement: "Dash describes a lightweight client with deployment options that vary by use case.",
    notes: "Deployment and performance. Confirm which components run locally and which platform plugins enable enforcement.",
  }),
  claim(dashVendor, company, {
    id: "claim-dash-founders",
    statement: "Dash names Maor Hod as CEO, Ziv Eli as CTO and Amol Mathur as CPO. All three are co-founders. Mathur previously led Prisma Cloud at Palo Alto Networks.",
    notes: "Leadership. Titles reflect the company page at the time of inspection.",
  }),
  claim(dashVendor, company, {
    id: "claim-dash-wing",
    statement: "Dash lists Wing Venture Capital as a backer.",
    notes: "Investor section. The company page gives no round size.",
  }),
  claim(dashVendor, investor, {
    id: "claim-dash-yl",
    statement: "YL Ventures’ Ofer Schreiber publicly identified Dash’s founders as a team the firm backs.",
    notes: "Investor-authored statement. The amount and terms remain unknown.", verificationStatus: "needs_review",
  }),
  claim(dashVendor, accelerator, {
    id: "claim-dash-accelerator",
    statement: "The program organizers named Dash Security to the 2026 AWS, CrowdStrike and NVIDIA Cybersecurity Startup Accelerator.",
    notes: "2026 cohort list. Selection establishes participation only.", verificationStatus: "needs_review",
  }),
];

export const dashCustomerStory: CustomerStory = {
  id: "story-dash-ai-footprint",
  vendorId: dashVendor.id,
  title: "AI visibility at an unnamed U.S. technology company",
  summary: "A customer quoted by Dash describes visibility across about 1,000 users and 12 AI platforms through Dash’s MCP server. The testimonial gives the scope of visibility. The customer’s identity, paid seats and extent of blocking remain unknown.",
  sourceId: platform.id,
  proofType: "vendor_published",
};
