export const industrySecurityPath = "/standards/industries";
export const industrySecurityDomains = ["appsec", "cloud", "ai", "data"];

type Industry = {
  id: string;
  name: string;
  scenario: string;
  references: { sourceId: string; scope: string }[];
  app: string;
  cloud: string;
  ai: string;
  evidence: string;
};

export const industrySecurity: Industry[] = [
  {
    id: "healthcare", name: "Healthcare and health technology",
    scenario: "A provider portal lets staff review patient records and uses a model to draft visit summaries.",
    references: [{ sourceId: "src-reg-hipaa-164312", scope: "Screen for HIPAA covered-entity or business-associate status and identify systems handling electronic protected health information. Section 164.312 addresses technical safeguards." }],
    app: "Verify record-level permissions for staff, patients and delegates, including downloads and exports.",
    cloud: "Trace patient data through storage, backups and access logs. Review cloud service scope and third-party handling.",
    ai: "Trace where patient data goes during model calls. Verify access boundaries, retention settings and clinician review before a summary enters the record.",
    evidence: "Role-based test results, a data-flow diagram, access logs and a documented review of draft summaries.",
  },
  {
    id: "financial-services", name: "Financial services",
    scenario: "A financial institution runs a customer portal and uses a model to summarize case files for staff.",
    references: [
      { sourceId: "src-reg-dora-rts-2024-1774", scope: "For the EU, confirm whether the entity and service are in scope under DORA and which ICT risk-management rules apply." },
      { sourceId: "src-reg-nydfs-part500", scope: "For New York, check covered-entity status, exemptions and the applicable requirements of Part 500." },
    ],
    app: "Verify customer and staff permissions and require the appropriate approval for sensitive actions.",
    cloud: "Map critical service dependencies, test restoration and record how the institution would recover if a provider were unavailable.",
    ai: "Document whether the model summarizes cases or influences a decision. If the use expands into creditworthiness or another regulated decision, reassess intended purpose, jurisdiction and applicable AI requirements before deployment.",
    evidence: "Access and approval test results, an ICT dependency inventory, restoration evidence and the approved model use case.",
  },
  {
    id: "retail-payments", name: "Retail and payments",
    scenario: "An online store uses hosted payment components and offers an AI assistant for order questions.",
    references: [{ sourceId: "src-pci-payment-page-guidance", scope: "Confirm how the payment page is implemented and which systems and PCI DSS requirements are in assessment scope. Review script management and tamper detection where applicable." }],
    app: "Verify invoice access and reconcile the scripts on sampled checkout pages against their approved inventory.",
    cloud: "Trace payment-related data and inspect whether logs, storage and supporting services expand the assessment boundary.",
    ai: "Verify the assistant retrieves only the current customer’s order. Define approved data sources and route payment changes through the existing authorized workflow.",
    evidence: "Checkout access tests, an approved script inventory, change-alert evidence and assistant access evaluations.",
  },
  {
    id: "public-sector", name: "Public sector and federal suppliers",
    scenario: "An agency considers a cloud-hosted case portal with a staff-facing AI search feature.",
    references: [{ sourceId: "src-fedramp", scope: "For U.S. federal cloud use, confirm whether FedRAMP applies to the specific service and deployment, and check the agency’s authorization and procurement requirements." }],
    app: "Verify case permissions by office and role. Review how data is exported and who can access it.",
    cloud: "Confirm the service and deployment boundary covers the proposed components and dependencies. Identify who owns inherited and customer-managed controls.",
    ai: "Check with the agency before introducing model providers, retrieval stores or connectors that change the approved boundary. Verify that staff search respects existing case permissions.",
    evidence: "The service boundary, control ownership record, procurement or authorization decision and access evaluation.",
  },
  {
    id: "manufacturing", name: "Manufacturing and connected products",
    scenario: "A connected-device manufacturer ships signed updates and offers an AI support assistant for field technicians.",
    references: [{ sourceId: "src-eu-cra-2024-2847", scope: "For the EU, determine whether the product with digital elements is in scope, the organization’s economic-operator role, and the applicable dates and requirements." }],
    app: "Verify device and customer access rules and document how security defects enter the release process.",
    cloud: "Confirm update infrastructure verifies the expected artifact and restricts release permissions. Record the deployed version and recovery path.",
    ai: "Keep the assistant’s access scoped to approved documentation. Require a technician to review any recommendation before acting on equipment.",
    evidence: "Release provenance, update verification, affected-version and remediation records, and technician review results.",
  },
  {
    id: "saas", name: "B2B SaaS",
    scenario: "A multi-tenant SaaS vendor adds AI search over customer workspaces.",
    references: [
      { sourceId: "src-aicpa-tsc", scope: "If a SOC 2 engagement applies, use its selected criteria, service boundary and period when deciding what evidence is relevant." },
      { sourceId: "src-iso-27001-2022", scope: "If ISO/IEC 27001 applies, check the information security management system scope and the organization’s Statement of Applicability." },
    ],
    app: "Verify tenant isolation on search, exports and administrative APIs.",
    cloud: "Trace per-tenant data through storage, backup, deletion and restore. Review workload identities and access to the retrieval store.",
    ai: "Test that retrieval and model output respect the current user’s permissions and that changed or deleted documents are handled as intended.",
    evidence: "Tenant isolation tests, restore and deletion records, and permission-aware retrieval evaluations.",
  },
];

export const industryAiReferences = [
  { sourceId: "src-nist-ai-rmf", scope: "Voluntary guidance for documenting and managing AI risks in context." },
  { sourceId: "src-nist-genai-profile", scope: "Companion guidance for generative AI risks and proposed risk management actions." },
  { sourceId: "src-eu-ai-act-2024-1689", scope: "An EU regulation. Screen the actual use, jurisdiction, provider or deployer role, classification and applicable dates." },
];
