type DataControl = {
  id: string;
  name: string;
  practice: string;
  evidence: string;
  owner: string;
  references: { sourceId: string; scope: string }[];
};

const controls = "src-nist-sp800-53-r5";
const gdpr = "src-eu-gdpr-2016-679";

export const industryDataControls: DataControl[] = [
  {
    id: "inventory", name: "Inventory and classify data",
    practice: "Identify the data, owner, purpose, sensitivity, systems, recipients and where it flows.",
    evidence: "A dated inventory and data-flow map covering production stores, backups, logs and external services.",
    owner: "Data owner and privacy team",
    references: [
      { sourceId: "src-nist-privacy-framework", scope: "NIST Privacy Framework inventory and mapping guidance." },
      { sourceId: gdpr, scope: "Article 30 for records of processing where applicable, including the relevant role and exceptions." },
    ],
  },
  {
    id: "access", name: "Enforce least privilege and tenant isolation",
    practice: "Review access by role, tenant, workload and purpose. Include privileged and emergency access.",
    evidence: "Approved permissions, access reviews and allowed and denied test results across representative data paths.",
    owner: "Application and identity owners",
    references: [
      { sourceId: controls, scope: "AC-6 for least privilege." },
      { sourceId: "src-reg-hipaa-164312", scope: "HIPAA technical safeguards for access control and person or entity authentication when in scope." },
    ],
  },
  {
    id: "encryption", name: "Protect data in transit and at rest",
    practice: "Check transmission and storage protections, key access and ownership across services, replicas and backups.",
    evidence: "Configuration results, key access policies and evidence of key lifecycle procedures.",
    owner: "Platform security",
    references: [
      { sourceId: controls, scope: "SC-8 for transmission confidentiality and integrity, SC-12 for key establishment and management, and SC-28 for protection at rest." },
      { sourceId: gdpr, scope: "Article 32 for risk-appropriate security measures when applicable." },
    ],
  },
  {
    id: "retention", name: "Limit collection, retention and reuse",
    practice: "Set collection and retention rules by purpose and data class. Verify deletion across replicas and AI retrieval stores, and track holds and exceptions.",
    evidence: "Approved retention schedule, deletion or expiry results, and records of holds and exceptions.",
    owner: "Data owner and privacy team",
    references: [
      { sourceId: controls, scope: "SI-12 for information management and retention." },
      { sourceId: gdpr, scope: "Article 5 on purpose limitation, minimisation and storage limitation, and Article 17 for erasure where applicable." },
    ],
  },
  {
    id: "audit", name: "Log access and protect the audit trail",
    practice: "Capture sensitive reads, exports and privilege changes. Limit sensitive payloads in logs and protect the records from unauthorized changes.",
    evidence: "Event samples, access policy for audit records and an investigation exercise showing how an event can be traced.",
    owner: "Security operations and platform engineering",
    references: [
      { sourceId: controls, scope: "AU-2 for event logging and AU-9 for protecting audit information." },
      { sourceId: "src-reg-hipaa-164312", scope: "HIPAA audit controls when in scope." },
    ],
  },
  {
    id: "recovery", name: "Test backup and recovery",
    practice: "Restore representative data and check tenant boundaries, completeness and access controls before returning it to service.",
    evidence: "Dated restore exercise, measured recovery times, validation results and follow-up actions.",
    owner: "Service reliability and data owners",
    references: [
      { sourceId: controls, scope: "CP-9 for system backup and CP-10 for recovery and reconstitution." },
      { sourceId: gdpr, scope: "Article 32 includes restoration capability and regular evaluation among measures to consider where appropriate." },
    ],
  },
  {
    id: "providers", name: "Govern external data processing",
    practice: "Identify who can process data, where it goes, what they may retain or reuse and which controls each party operates.",
    evidence: "An approved service boundary, processor or provider inventory, contract terms and a documented review of changes.",
    owner: "Vendor risk, privacy and system owner",
    references: [
      { sourceId: controls, scope: "SA-9 for external system services." },
      { sourceId: gdpr, scope: "Article 28 for processors and Chapter V for international transfers where applicable." },
    ],
  },
  {
    id: "ai-lineage", name: "Track AI data provenance and permitted use",
    practice: "Record the origin, version and approved use of datasets and other AI inputs. Trace changes into retrieval, training or evaluation outputs.",
    evidence: "A dataset register, source and permission history, transformation records and review of changes to the approved use.",
    owner: "Data steward and AI system owner",
    references: [
      { sourceId: "src-nist-genai-profile", scope: "Voluntary generative AI guidance on data privacy, governance and content provenance." },
      { sourceId: "src-eu-ai-act-2024-1689", scope: "Screen Article 10 data and data governance requirements when the AI system, role and use are in scope." },
    ],
  },
  {
    id: "ai-exposure", name: "Verify data boundaries in AI features",
    practice: "Use synthetic records to check that retrieval and output honor current permissions. Review prompt and response handling, retention and external transfers.",
    evidence: "Permission-aware evaluation results, model-provider settings and tested revocation or deletion behavior.",
    owner: "AI engineering, AppSec and privacy",
    references: [
      { sourceId: "src-nist-ai-rmf", scope: "Voluntary context, measurement and risk management guidance." },
      { sourceId: "src-nist-genai-profile", scope: "Voluntary guidance on privacy and pre-deployment testing for generative AI." },
    ],
  },
];

export const industryDataPriorities: Record<string, string[]> = {
  healthcare: ["access", "audit", "providers"],
  "financial-services": ["inventory", "recovery", "providers"],
  "retail-payments": ["inventory", "retention", "encryption"],
  "public-sector": ["providers", "access", "audit"],
  manufacturing: ["inventory", "recovery", "ai-lineage"],
  saas: ["access", "retention", "ai-exposure"],
};
