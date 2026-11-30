import type { GuidanceLink } from "./practice-references";

export const appsecSsdlcPath = "/domains/appsec/secure-development";

type Control = {
  exampleId: string;
  problem: string;
  practice: string;
  owner: string;
  evidence: string;
  guidance: GuidanceLink[];
  paymentRequirements?: GuidanceLink[];
};

export const appsecSsdlcStages: { id: string; title: string; controls: Control[] }[] = [
  {
    id: "design", title: "Design securely",
    controls: [{
      exampleId: "bola-tenant", problem: "A customer can see another tenant's invoice.",
      practice: "Define which roles can read, change or export each invoice and turn that rule into acceptance criteria.",
      owner: "Product engineering and AppSec",
      evidence: "An approved access matrix and release-specific tests for allowed and denied actions.",
      guidance: [{ id: "asvs", section: "authorization" }, { id: "api-top-10", section: "access" }],
    }],
  },
  {
    id: "test", title: "Find weaknesses",
    controls: [
      {
        exampleId: "dast-checkout", problem: "A scanner report gives no evidence that signed-in checkout was tested.",
        practice: "Exercise approved customer journeys against the staging build and record routes and roles reached.",
        owner: "AppSec and test engineering",
        evidence: "Build ID, authorized test cases, observed outcomes and coverage gaps.",
        guidance: [{ id: "ssdf", section: "checks" }, { id: "samm", section: "securityTesting" }],
      },
      {
        exampleId: "test-mobile", problem: "The mobile app may leave sensitive data in logs or backups.",
        practice: "Review supported mobile builds with synthetic data and record storage and backup behavior.",
        owner: "Mobile engineering",
        evidence: "Build and OS versions, storage checks, findings and retest results.",
        guidance: [{ id: "masvs", section: "storage" }],
      },
    ],
  },
  {
    id: "release", title: "Trust a release",
    controls: [
      {
        exampleId: "sbom-digest", problem: "The dependency inventory may describe a different build from the one deployed.",
        practice: "Link the release inventory and reviewed advisory dispositions to the promoted artifact digest.",
        owner: "Release and platform engineering",
        evidence: "Versioned component inventory, deployment record and relevant vulnerability assessment.",
        guidance: [{ id: "ssdf", section: "components" }],
      },
      {
        exampleId: "release-provenance", problem: "Production could receive an artifact from an unexpected source or builder.",
        practice: "Verify provenance for the exact artifact against the release policy before promotion.",
        owner: "Release engineering",
        evidence: "Artifact digest, trusted builder and source, verification result and release authorization.",
        guidance: [{ id: "slsa-build" }],
        paymentRequirements: [{ id: "pci-dss", section: "change" }],
      },
    ],
  },
  {
    id: "protect", title: "Protect the live app",
    controls: [
      {
        exampleId: "protect-browser", problem: "An unexpected script runs in the customer’s browser at checkout.",
        practice: "Inventory checkout scripts and verify that integrity controls and change detection cover the selected pages.",
        owner: "Checkout engineering and AppSec",
        evidence: "Approved inventory, page scope, integrity evidence and a reviewed staging change alert.",
        guidance: [],
        paymentRequirements: [{ id: "pci-dss", section: "scripts" }, { id: "pci-dss", section: "tampering" }],
      },
      {
        exampleId: "protect-api-discovery", problem: "A supposedly retired API still receives requests.",
        practice: "Reconcile observed endpoints and versions with the approved inventory and verify retirement after migration.",
        owner: "API owner and platform engineering",
        evidence: "Dated endpoint inventory, ownership, last-seen traffic and retirement verification.",
        guidance: [{ id: "api-protection" }, { id: "api-top-10", section: "inventory" }],
      },
    ],
  },
  {
    id: "fix", title: "Prioritize and fix",
    controls: [
      {
        exampleId: "test-secret", problem: "A credential leaked into a repository.",
        practice: "Confirm revocation with the issuer and verify the workload uses its replacement.",
        owner: "Credential owner and AppSec",
        evidence: "Redacted finding, revocation time, replacement verification and exposure review.",
        guidance: [{ id: "secrets-lifecycle", section: "revocation" }],
      },
      {
        exampleId: "fix-verification", problem: "A finding was closed before the deployed fix was checked.",
        practice: "Repeat the relevant test on the deployed revision and add a regression check for the root cause.",
        owner: "Service owner and AppSec",
        evidence: "Deployed revision, matching retest, regression result and outstanding exceptions.",
        guidance: [{ id: "ssdf", section: "recurrence" }],
      },
    ],
  },
];

export const appsecApplicability = [
  { label: "SOC 2", edition: "2017 Trust Services Criteria, revised points of focus 2022", sourceId: "src-aicpa-tsc", scope: "When the service is in the scope of a SOC 2 engagement, confirm the selected criteria, system boundary and audit period before mapping a release record." },
  { label: "ISO/IEC 27001", edition: "2022", sourceId: "src-iso-27001-2022", scope: "When this development process is in scope, start with the organization’s information security management system and Statement of Applicability." },
  { label: "EU Cyber Resilience Act", edition: "Regulation (EU) 2024/2847", sourceId: "src-eu-cra-2024-2847", scope: "When a product with digital elements may be in scope, confirm the product, role, applicable dates and vulnerability-handling obligations before mapping evidence." },
];
