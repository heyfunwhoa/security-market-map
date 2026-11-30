import { registerProductEvidence } from "./public-monitoring";

export const industryProductEvidence = registerProductEvidence({
  prefix: "industry-data",
  checked: "2026-11-29",
  entries: [
    {
      key: "bigid-discovery", productId: "bigid", publisher: "BigID",
      title: "BigID Discovery and Classification",
      url: "https://bigid.com/solutions/discovery-classification/",
      type: "vendor_marketing", section: "Discovery and classification",
      statement: "BigID describes discovering data and classifying it across connected sources.",
      caveat: "The product page describes capability. Inventory coverage and classification accuracy for the buyer’s sources need a pilot.",
    },
    {
      key: "immuta-row-policies", productId: "immuta", publisher: "Immuta",
      title: "Immuta 2026.1 documentation · Row-level policies",
      url: "https://documentation.immuta.com/2026.1/governance/author-policies-for-data-access-control/authoring-policies-in-secure/data-policies/reference-guides/row-redaction-explained",
      type: "official_docs", section: "Row-level policies",
      statement: "Immuta documents row-level policies that compare data values with user metadata at query time.",
      caveat: "The documentation covers query-time policy behavior. Verify the supported integration and the query and export paths in scope.",
    },
  ],
});

type Pilot = {
  categoryId: string;
  check: string;
  claimIds?: string[];
};

export const industryProductPilots: Record<string, Pilot> = {
  inventory: {
    categoryId: "dspm", claimIds: ["claim-industry-data-bigid-discovery"],
    check: "Seed known synthetic records in approved stores. Ask for the discovered locations, labels and skipped sources, then reconcile them to the expected inventory.",
  },
  access: {
    categoryId: "data-access-governance", claimIds: ["claim-industry-data-immuta-row-policies"],
    check: "Run the same approved query as two test users in the target warehouse. Record allowed and denied rows, then check export paths and record whether the warehouse policy reaches them.",
  },
  encryption: {
    categoryId: "data-encryption",
    check: "Ask for configuration evidence for the actual service, replica and backup. Verify key ownership, permitted principals and coverage for each location.",
  },
  retention: {
    categoryId: "privacy-governance",
    check: "Use a synthetic record with a known expiry and a separate record under hold. Request lifecycle evidence for primary storage, replicas and supported retrieval indexes.",
  },
  audit: {
    categoryId: "siem",
    check: "Generate approved read, export and permission-change events in staging. Check which appear, their timestamps and actor fields, and who can modify the retained records.",
  },
  recovery: {
    categoryId: "cyber-recovery", claimIds: ["claim-veeam-restore"],
    check: "Restore a representative synthetic dataset in isolation. Record the recovery point, elapsed time, integrity checks and access checks before returning it to service.",
  },
  providers: {
    categoryId: "third-party-risk",
    check: "Ask for the data-processing boundary, current subprocessors, retention and reuse terms, and a documented way to review changes.",
  },
  "ai-lineage": {
    categoryId: "ai-data-security",
    check: "Trace a versioned synthetic dataset from source to an AI evaluation. Ask for the source, transformations, rights decision and any steps the system could not record.",
  },
  "ai-exposure": {
    categoryId: "ai-application-security",
    check: "Use two synthetic tenants to evaluate retrieval and output on the same deployed build. Record user entitlements, retrieved records, permission changes and any untested connectors.",
  },
};
