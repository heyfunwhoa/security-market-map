/**
 * Selected items from GitGuardian's public roadmap, read on the date below.
 *
 * These are vendor-stated plans, not shipped capabilities, so they are not claims.
 * Titles are GitGuardian's item names; summaries and buyer notes are our own words.
 * Only items that change a buyer question on the GitGuardian profile are kept.
 *
 * Owner routing follows data/market-feeds/README.md: Stack Atlas keeps the company
 * summary, packaging and identity inventory; detector and scanning-source changes
 * belong to Secret Scanning Atlas.
 */

export const roadmapStatuses = ["Ongoing", "Next", "Under consideration", "Released"] as const;
export type RoadmapStatus = (typeof roadmapStatuses)[number];

export type RoadmapItem = {
  id: string;
  /** GitGuardian's own item name. */
  title: string;
  status: RoadmapStatus;
  /** Target quarter as shown on the roadmap, or null when it shows none. */
  target: string | null;
  /** Quarter that places the item on the timeline ("2026-Q4"); the first quarter for a range. Null when undated. */
  quarter: `${number}-Q${1 | 2 | 3 | 4}` | null;
  /** Product area as shown on the roadmap, or null when it shows none. */
  area: string | null;
  summary: string;
  buyerNote: string;
  owner: "stack-atlas" | "secret-scanning-atlas";
  /** Profile claim this item may change once it ships. */
  relatedClaimId?: string;
};

export const gitguardianRoadmap = {
  sourceId: "src-gitguardian-roadmap",
  checkedAt: "2026-12-03",
  /** Item counts by section on the page when checked. */
  totals: { ongoing: 17, next: 25, underConsideration: 64, released: 20 },
  items: [
    {
      id: "nhi-public-api",
      title: "Secrets & NHI Public API",
      status: "Ongoing",
      target: "Q4 2026",
      quarter: "2026-Q4",
      area: "NHI Governance",
      summary: "API access to the secrets, identities, policies and incidents in NHI Governance.",
      buyerNote: "Matters if the buyer wants to feed inventory into a CMDB, SIEM or their own reporting.",
      owner: "stack-atlas",
      relatedClaimId: "claim-gg-profile-identity",
    },
    {
      id: "nhi-incidents-workflow",
      title: "NHI incidents Workflow",
      status: "Ongoing",
      target: "Q4 2026",
      quarter: "2026-Q4",
      area: "NHI Governance",
      summary: "Turns policy breaches into incidents that can be tracked with next steps.",
      buyerNote: "Builds on today's policy-to-incident option. Ask what changes for assignment and closure.",
      owner: "stack-atlas",
      relatedClaimId: "claim-gg-profile-policies",
    },
    {
      id: "honeytoken-new-types",
      title: "New Token Types",
      status: "Ongoing",
      target: "Q4 2026",
      quarter: "2026-Q4",
      area: "Honeytoken",
      summary: "Decoys beyond AWS keys: fake endpoints, database credentials and SaaS API keys.",
      buyerNote: "Ask which decoy types are available today before planning coverage outside AWS.",
      owner: "stack-atlas",
      relatedClaimId: "claim-gg-honeytoken-20261030",
    },
    {
      id: "honeytoken-cicd",
      title: "CI/CD Honeytoken dissemination",
      status: "Ongoing",
      target: "Q1 2027",
      quarter: "2027-Q1",
      area: "Honeytoken",
      summary: "Short-lived decoys placed in CI/CD runners to catch credential theft in the supply chain.",
      buyerNote: "Relevant to buyers worried about compromised build dependencies. Not available yet.",
      owner: "stack-atlas",
      relatedClaimId: "claim-gg-honeytoken-20261030",
    },
    {
      id: "ggshield-auth-at-scale",
      title: "ggshield Authentication at Scale",
      status: "Ongoing",
      target: "Q4 2026",
      quarter: "2026-Q4",
      area: "Developer Tools",
      summary: "Gives each machine its own revocable ggshield credential through an enrollment step.",
      buyerNote: "Affects how a large workstation rollout handles credentials for the scanner itself.",
      owner: "stack-atlas",
      relatedClaimId: "claim-gg-profile-device",
    },
    {
      id: "revocation-ux",
      title: "Improve Secret Revocation UX",
      status: "Ongoing",
      target: "Q1 2027",
      quarter: "2027-Q1",
      area: null,
      summary: "Makes revocation clearer and more reliable in the UI, in bulk and through the API.",
      buyerNote: "Bulk and API revocation would extend today's single-incident Revoke action.",
      owner: "stack-atlas",
      relatedClaimId: "claim-gitguardian-incident-revocation",
    },
    {
      id: "incident-sla",
      title: "Incident SLA & Escalation",
      status: "Ongoing",
      target: "Q1 2027",
      quarter: "2027-Q1",
      area: "Internal Monitoring",
      summary: "Configurable SLA timers that escalate stalled incidents through tiers.",
      buyerNote: "Ask how stalled incidents are escalated today if remediation SLAs are a requirement.",
      owner: "stack-atlas",
    },
    {
      id: "docker-hub-attribution",
      title: "Intelligent attribution beyond your perimeter (Docker Hub)",
      status: "Next",
      target: "Q4 2026",
      quarter: "2026-Q4",
      area: "Public Monitoring",
      summary: "Attributes leaks in public Docker Hub images to a company without a matching rule.",
      buyerNote: "Would widen how public image leaks are connected to the buyer. Compare with how attribution works today.",
      owner: "stack-atlas",
      relatedClaimId: "claim-public-gitguardian-attribution",
    },
    {
      id: "docker-hub-presence",
      title: "Presence check for Docker Hub occurrences",
      status: "Next",
      target: "Q4 2026",
      quarter: "2026-Q4",
      area: "Public Monitoring",
      summary: "Checks whether a leaked secret in a Docker Hub image is still exposed.",
      buyerNote: "Helps a responder confirm containment for a public image, separate from revoking the secret.",
      owner: "stack-atlas",
      relatedClaimId: "claim-public-gitguardian-sources",
    },
    {
      id: "public-alerting",
      title: "Jira, Splunk, PagerDuty and Discord alerting for public monitoring",
      status: "Next",
      target: "Q4 2026 to Q2 2027",
      quarter: "2026-Q4",
      area: "Public Monitoring",
      summary: "Extends ticketing and alerting for public events, with incident filters. Four separate roadmap items.",
      buyerNote: "Ask which of these routes exist today for public incidents, not only internal ones.",
      owner: "stack-atlas",
    },
    {
      id: "honeytoken-multicloud",
      title: "Multi-Cloud Token Support (GCP, Azure)",
      status: "Next",
      target: "Q1 2027",
      quarter: "2027-Q1",
      area: "Honeytoken",
      summary: "Adds GCP service account keys and Azure AD client secrets as decoys.",
      buyerNote: "Relevant for buyers whose main cloud isn't AWS.",
      owner: "stack-atlas",
      relatedClaimId: "claim-gg-honeytoken-20261030",
    },
    {
      id: "source-api",
      title: "Source API & Automation",
      status: "Next",
      target: "Q1 2027",
      quarter: "2027-Q1",
      area: "Internal Monitoring",
      summary: "An API to create and manage scanning sources, with auto-discovery and bulk onboarding.",
      buyerNote: "Matters for large estates that would otherwise connect sources by hand.",
      owner: "stack-atlas",
    },
    {
      id: "validity-request-response",
      title: "Expose Secret Validity Request/Response",
      status: "Next",
      target: "Q4 2026",
      quarter: "2026-Q4",
      area: "Internal Monitoring",
      summary: "Shows the checker and analyzer logic behind a validity result.",
      buyerNote: "Detector and validity behavior is tracked in Secret Scanning Atlas.",
      owner: "secret-scanning-atlas",
    },
    {
      id: "new-scan-sources",
      title: "Sonatype Nexus, S3 across regions and other new scan sources",
      status: "Next",
      target: "Q1 2027 or no date",
      quarter: "2027-Q1",
      area: "Internal Monitoring",
      summary: "Planned scanning of Nexus packages and images and of S3 buckets in other regions.",
      buyerNote: "Scanning-source coverage is compared in Secret Scanning Atlas.",
      owner: "secret-scanning-atlas",
      relatedClaimId: "claim-gg-profile-s3",
    },
    {
      id: "credential-governance",
      title: "Credential Governance: vault, rotate, purge at scale",
      status: "Under consideration",
      target: null,
      quarter: null,
      area: "NHI Governance",
      summary: "Routing, rotating and purging exposed credentials at scale.",
      buyerNote: "Not committed. Today's profile covers inventory and single-incident revocation.",
      owner: "stack-atlas",
    },
    {
      id: "agentic-routing",
      title: "Incident routing: phase 2 (agentic)",
      status: "Under consideration",
      target: null,
      quarter: null,
      area: "Internal Monitoring",
      summary: "Uses version control and CMDB signals to find and assign the remediation owner.",
      buyerNote: "Not committed. Ask how ownership is assigned today.",
      owner: "stack-atlas",
    },
    {
      id: "ai-coding-hooks",
      title: "AI coding assistant integration (Cursor, Claude hooks)",
      status: "Released",
      target: "Q4 2026",
      quarter: "2026-Q4",
      area: "NHI Governance",
      summary: "Hooks that keep secrets out of AI-assisted coding.",
      buyerNote: "Listed as released. The profile already cites the AI hooks guide.",
      owner: "stack-atlas",
      relatedClaimId: "claim-gg-profile-ai",
    },
    {
      id: "docker-hub-continuous",
      title: "Continuous Docker Hub monitoring",
      status: "Released",
      target: "Q4 2026",
      quarter: "2026-Q4",
      area: "Public Monitoring",
      summary: "Daily scans of public Docker Hub images for new exposures.",
      buyerNote: "Listed as released. Confirm the date in the SaaS changelog before adding a timeline event.",
      owner: "stack-atlas",
      relatedClaimId: "claim-public-gitguardian-sources",
    },
    {
      id: "github-commit-attribution",
      title: "Intelligent attribution (new GitHub commits)",
      status: "Released",
      target: "Q4 2026",
      quarter: "2026-Q4",
      area: "Public Monitoring",
      summary: "Attributes public leaks in new commits without a matching rule.",
      buyerNote: "Listed as released. Check whether the attribution claim needs updating.",
      owner: "stack-atlas",
      relatedClaimId: "claim-public-gitguardian-attribution",
    },
    {
      id: "wiz-one-way",
      title: "Wiz ASPM integration (one-way)",
      status: "Released",
      target: "Q4 2026",
      quarter: "2026-Q4",
      area: "Platform",
      summary: "Pushes daily secret findings from version control sources to Wiz. A two-way version is under consideration.",
      buyerNote: "Listed as released. Relevant where Wiz is the buyer's system of record.",
      owner: "stack-atlas",
    },
  ] satisfies RoadmapItem[],
};

const statusOrder: Record<RoadmapStatus, number> = { Released: 0, Ongoing: 1, Next: 2, "Under consideration": 3 };

export type RoadmapLane = {
  key: string;
  label: string;
  state: "past" | "current" | "future" | "undated";
  items: RoadmapItem[];
};

/** Quarter label like "2026-Q4" for an ISO date. */
export function quarterOf(isoDate: string): string {
  const [year, month] = isoDate.split("-").map(Number);
  return `${year}-Q${Math.ceil(month / 3)}`;
}

/** Groups items into quarter lanes in time order, with undated items last. */
export function roadmapLanes(items: RoadmapItem[], asOf: string): RoadmapLane[] {
  const now = quarterOf(asOf);
  const quarters = [...new Set(items.map((i) => i.quarter).filter((q): q is NonNullable<typeof q> => q !== null))].sort();
  const sortItems = (list: RoadmapItem[]) => [...list].sort((a, b) => statusOrder[a.status] - statusOrder[b.status]);
  const lanes: RoadmapLane[] = quarters.map((q) => {
    const [year, part] = q.split("-");
    return {
      key: q,
      label: `${part} ${year}`,
      state: q < now ? "past" : q === now ? "current" : "future",
      items: sortItems(items.filter((i) => i.quarter === q)),
    };
  });
  const undated = items.filter((i) => i.quarter === null);
  if (undated.length) lanes.push({ key: "undated", label: "No date", state: "undated", items: sortItems(undated) });
  return lanes;
}
