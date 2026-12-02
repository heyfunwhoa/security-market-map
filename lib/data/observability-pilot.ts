import type { Category, Claim, DomainInput, Product, Source } from "../schema";

/**
 * KRU-398 pilot: the first domain outside the cybersecurity family.
 *
 * Order follows the vendor-agnostic rule in AGENTS.md: the domain and category definitions below
 * name no vendor and must stay useful if every vendor is removed. Datadog evidence is layered on
 * top, from official documentation only, as vendor-published claims. Deployment, edition and
 * availability stay Unknown until a page states them. Nothing here is a ranking or a comparison.
 */

const OBSERVED = "2026-12-02";

export const observabilityDomainSeeds: Omit<DomainInput, "categoryIds">[] = [
  {
    id: "observability",
    slug: "observability",
    name: "Observability and reliability",
    family: "observability-reliability",
    charter:
      "How teams see what running software is doing and restore service when it fails: traces, logs, metrics and the incident process that uses them. This is the first domain outside the security family, added as a pilot. Categories are mapped; vendor capability cells stay Unknown until an official page is cited.",
    typicalOwner: "Platform engineering, site reliability engineering (SRE) or a dedicated observability team",
    budget:
      "Engineering or platform operations, often usage-based and separate from security budgets. Security teams may share the same telemetry. Verify ownership with the buyer.",
    depth: "mapped",
    neighborIds: ["secops", "platform", "cloud", "appsec"],
  },
];

export const observabilityCategories: Category[] = [
  {
    id: "apm-distributed-tracing",
    slug: "apm-distributed-tracing",
    name: "Application performance monitoring and distributed tracing",
    group: "observability",
    layer: "core",
    domainIds: ["observability"],
    definition:
      "Instrument running services to measure latency, errors and throughput, and follow a single request across services with distributed traces. Distinct from log search, which stores event records, and from application security testing, which looks for vulnerabilities rather than performance faults.",
    buyerQuestion: "When a user-facing request is slow or failing, can we see which service and which call caused it?",
    buyerOwner: "Platform engineering, SRE or the owning application team.",
    triggers: ["Customer-facing latency or error incident", "Move to microservices", "Monitoring tool consolidation or renewal"],
    budgetSource: "Engineering or platform operations; often priced by host, service or data volume. Verify with the buyer.",
    outcomes: ["Faster diagnosis of slow or failing requests", "Service-level visibility across a distributed system"],
    adjacentCategoryIds: ["log-management", "reliability-incident-management"],
    exampleWorkflow:
      "An alert fires on checkout latency. An engineer opens the slowest traces, sees most time spent in one downstream call, and pivots to that service's logs from the same trace.",
  },
  {
    id: "log-management",
    slug: "log-management",
    name: "Log management and analytics",
    group: "observability",
    layer: "core",
    domainIds: ["observability"],
    definition:
      "Collect, process, store, search and archive log events from hosts, containers, cloud services and applications for troubleshooting and audit. A security information and event management (SIEM) product may read the same logs for threat detection, but detection content and security investigation are separate jobs.",
    buyerQuestion: "Can we keep and search the logs we need to troubleshoot and audit, at a cost we can control?",
    buyerOwner: "Platform engineering or SRE; security teams are frequent secondary users.",
    triggers: ["Log volume or cost spike", "Retention or audit requirement", "Monitoring or SIEM migration"],
    budgetSource: "Engineering or platform operations; sometimes shared with security when one pipeline feeds both. Verify with the buyer.",
    outcomes: ["Searchable logs during an incident", "Controlled retention and ingestion cost"],
    adjacentCategoryIds: ["apm-distributed-tracing", "siem", "security-data-pipelines"],
    exampleWorkflow:
      "Container and cloud logs are collected, parsed and enriched. Recent logs stay searchable for troubleshooting; older logs move to a cheaper archive that can be rehydrated for an audit.",
  },
  {
    id: "reliability-incident-management",
    slug: "reliability-incident-management",
    name: "Reliability incident management",
    group: "observability",
    layer: "core",
    domainIds: ["observability"],
    definition:
      "Declare, coordinate, communicate and review service disruptions: who is responding, what changed, current status and the post-incident review. Focused on service availability. Security incident response and SOAR address threats and evidence handling, though one organization may use a shared process.",
    buyerQuestion: "When a service breaks, does everyone know who is leading, what is happening and what we learned afterward?",
    buyerOwner: "SRE or engineering leadership; on-call teams operate it.",
    triggers: ["Major outage", "Growing on-call rotation", "Post-incident review gaps"],
    budgetSource: "Engineering or SRE operations; often priced per responder seat. Verify with the buyer.",
    outcomes: ["Shorter time to coordinated response", "Consistent post-incident reviews"],
    adjacentCategoryIds: ["apm-distributed-tracing", "log-management"],
    exampleWorkflow:
      "A monitor alert opens an incident, assigns a commander, posts status updates to stakeholders, and links the traces and logs used. After recovery the team writes a review with follow-up actions.",
  },
];

/** Datadog products for the pilot. The vendor record itself lives in secrets-sweep.ts (one vendor ID). */
export const observabilityProducts: Product[] = [
  {
    id: "datadog-apm",
    slug: "datadog-apm",
    vendorId: "datadog",
    name: "Datadog APM",
    positioning: "Application performance monitoring with distributed tracing, per Datadog documentation.",
    primaryCategoryIds: ["apm-distributed-tracing"],
    adjacentCategoryIds: [],
    deployment: ["unknown"],
    identityScopes: [],
    availability: "unknown",
    availabilityNote: "The cited documentation describes the feature. Edition, region and packaging are not stated there and remain Unknown.",
    officialUrl: "https://docs.datadoghq.com/tracing/",
    useCaseIds: [],
  },
  {
    id: "datadog-log-management",
    slug: "datadog-log-management",
    vendorId: "datadog",
    name: "Datadog Log Management",
    positioning: "Log collection, processing, search and archiving, per Datadog documentation.",
    primaryCategoryIds: ["log-management"],
    adjacentCategoryIds: [],
    deployment: ["unknown"],
    identityScopes: [],
    availability: "unknown",
    availabilityNote: "The cited documentation describes the feature. Edition, region and packaging are not stated there and remain Unknown.",
    officialUrl: "https://docs.datadoghq.com/logs/",
    useCaseIds: [],
  },
  {
    id: "datadog-incident-management",
    slug: "datadog-incident-management",
    vendorId: "datadog",
    name: "Datadog Incident Management",
    positioning: "Incident declaration, coordination and analysis, per Datadog documentation.",
    primaryCategoryIds: ["reliability-incident-management"],
    adjacentCategoryIds: [],
    deployment: ["unknown"],
    identityScopes: [],
    availability: "unknown",
    availabilityNote: "The cited documentation describes the feature and says it is a seat-based SKU. Edition and region are not stated and remain Unknown.",
    officialUrl: "https://docs.datadoghq.com/service_management/incident_management/",
    useCaseIds: [],
  },
];

export const observabilitySources: Source[] = [
  {
    id: "src-datadog-apm-docs",
    title: "APM",
    url: "https://docs.datadoghq.com/tracing/",
    canonicalUrl: "https://docs.datadoghq.com/tracing/",
    publisher: "Datadog",
    sourceType: "official_docs",
    publishedAt: null,
    retrievedAt: OBSERVED,
    volatility: "moderate",
    excerpt:
      "Datadog Application Performance Monitoring (APM) provides deep visibility into your applications, enabling you to identify performance bottlenecks, troubleshoot issues, and optimize your services. With distributed tracing, out-of-the-box dashboards, and seamless correlation with other telemetry data, Datadog APM helps ensure the best possible performance and user experience for your applications.",
  },
  {
    id: "src-datadog-log-management-docs",
    title: "Log Management",
    url: "https://docs.datadoghq.com/logs/",
    canonicalUrl: "https://docs.datadoghq.com/logs/",
    publisher: "Datadog",
    sourceType: "official_docs",
    publishedAt: null,
    retrievedAt: OBSERVED,
    volatility: "moderate",
    excerpt:
      "Datadog Log Management, also referred to as Datadog logs or logging, removes these limitations by decoupling log ingestion from indexing. This enables you to cost-effectively collect, process, archive, explore, and monitor all of your logs without limitations, also known as Logging without Limits*.",
  },
  {
    id: "src-datadog-incident-management-docs",
    title: "Incident Management",
    url: "https://docs.datadoghq.com/service_management/incident_management/",
    canonicalUrl: "https://docs.datadoghq.com/service_management/incident_management/",
    publisher: "Datadog",
    sourceType: "official_docs",
    publishedAt: null,
    retrievedAt: OBSERVED,
    volatility: "moderate",
    excerpt:
      "Datadog Incident Management helps your team members identify, mitigate, and analyze disruptions and threats to your organization's services. […] Incidents live in Datadog alongside your metrics, traces, and logs. Your teams can declare incidents from monitor alerts, security signals, events, cases, and more.",
  },
];

function vendorDocClaim(input: { id: string; statement: string; subjectId: string; source: Source; notes: string }): Claim {
  return {
    id: input.id,
    statement: input.statement,
    subjectType: "product",
    subjectId: input.subjectId,
    capabilityId: null,
    polarity: "asserts",
    sourceId: input.source.id,
    sourceUrl: input.source.url,
    sourceType: input.source.sourceType,
    publishedAt: input.source.publishedAt,
    observedAt: OBSERVED,
    effectiveFrom: null,
    effectiveTo: null,
    confidence: "medium",
    verificationStatus: "vendor_published",
    lastCheckedAt: OBSERVED,
    conflictsWith: [],
    notes: input.notes,
  };
}

export const observabilityClaims: Claim[] = [
  vendorDocClaim({
    id: "claim-datadog-apm-distributed-tracing",
    subjectId: "datadog-apm",
    source: observabilitySources[0],
    statement:
      "Datadog documents that APM provides distributed tracing and correlates traces with other telemetry such as logs and metrics.",
    notes:
      "Vendor documentation, not an independent test. \"Deep visibility\" and performance outcomes are not adopted. Deployment, edition and availability remain Unknown.",
  }),
  vendorDocClaim({
    id: "claim-datadog-logs-ingest-index-decoupled",
    subjectId: "datadog-log-management",
    source: observabilitySources[1],
    statement:
      "Datadog documents that Log Management decouples log ingestion from indexing, so logs can be collected, processed and archived without indexing every event.",
    notes:
      "Vendor documentation. The cost-effectiveness wording is not adopted. The same page says this ingestion also feeds Datadog Cloud SIEM; that is recorded here as context only and is not a SIEM capability claim.",
  }),
  vendorDocClaim({
    id: "claim-datadog-incidents-declare-from-signals",
    subjectId: "datadog-incident-management",
    source: observabilitySources[2],
    statement:
      "Datadog documents that teams can declare incidents from monitor alerts, security signals, events and cases, and work them alongside metrics, traces and logs.",
    notes:
      "Vendor documentation. The page also states Incident Management is a seat-based SKU; no price is recorded. Mentioning security signals does not make this a security incident response product in this map.",
  }),
];

/** Seat that owns each pilot category. Platform engineering already lists SRE as an alias. */
export const observabilityCategoryOwners: Record<string, string[]> = {
  "apm-distributed-tracing": ["platform"],
  "log-management": ["platform"],
  "reliability-incident-management": ["platform"],
};
