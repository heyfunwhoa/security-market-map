import type { Source } from "../schema";

// Source IDs join to the existing research ledger. Editions and section labels live here
// so a domain and a use case can cite the same publication independently.
function officialSource(id: string, title: string, url: string, publisher: string, excerpt: string, sourceType: Source["sourceType"] = "standard"): Source {
  return {
    id, title, url, canonicalUrl: url, publisher, excerpt, sourceType,
    retrievedAt: "2026-11-29", publishedAt: null, volatility: "moderate",
  };
}

export const sammSource = officialSource("src-owasp-samm-model", "OWASP SAMM", "https://owaspsamm.org/model/", "OWASP",
  "The maturity model organizes software security practices into five business functions.");

export const practiceSources = [
  sammSource,
  officialSource("src-nist-sp800-53-r5", "NIST SP 800-53 Revision 5 Security and Privacy Controls",
    "https://doi.org/10.6028/NIST.SP.800-53r5", "NIST",
    "A catalog of security and privacy controls for information systems and organizations."),
  officialSource("src-nist-privacy-framework", "NIST Privacy Framework",
    "https://www.nist.gov/privacy-framework", "NIST",
    "A voluntary framework for identifying and managing privacy risk."),
  officialSource("src-eu-gdpr-2016-679", "General Data Protection Regulation (EU) 2016/679",
    "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32016R0679", "European Union",
    "Official text of the EU regulation on personal data processing."),
  officialSource("src-fedramp", "FedRAMP program",
    "https://www.fedramp.gov/", "FedRAMP",
    "The official federal cloud security authorization program site.", "official_docs"),
  officialSource("src-nist-ai-rmf", "NIST AI Risk Management Framework",
    "https://www.nist.gov/itl/ai-risk-management-framework", "NIST",
    "A voluntary framework to incorporate trustworthiness into AI design, development, use and evaluation."),
  officialSource("src-nist-genai-profile", "NIST AI 600-1 Generative AI Profile",
    "https://doi.org/10.6028/NIST.AI.600-1", "NIST",
    "A companion to the AI Risk Management Framework for generative AI."),
  officialSource("src-aicpa-tsc", "AICPA Trust Services Criteria",
    "https://www.aicpa-cima.com/resources/download/2017-trust-services-criteria-with-revised-points-of-focus-2022", "AICPA",
    "Describes the criteria used to evaluate controls in relevant attestation engagements."),
  officialSource("src-iso-27001-2022", "ISO/IEC 27001:2022",
    "https://www.iso.org/standard/27001", "ISO",
    "Describes requirements for an information security management system."),
  officialSource("src-owasp-wstg", "OWASP Web Security Testing Guide",
    "https://owasp.org/projects/web-security-testing-guide", "OWASP",
    "Provides a testing framework and coverage areas for web applications and services.", "official_docs"),
  officialSource("src-owasp-iast", "OWASP Interactive Application Security Testing",
    "https://github.com/OWASP/www-project-devsecops-verification-standard/blob/main/document/TEST-003-Interactive-Application-Security-Testing-IAST.md", "OWASP",
    "Describes observing instrumented code while tests exercise the running application."),
  officialSource("src-owasp-dependency-check", "OWASP Dependency-Check",
    "https://owasp.org/projects/dependency-check", "OWASP",
    "Describes how its SCA tool detects dependencies associated with publicly disclosed vulnerabilities.", "official_docs"),
  officialSource("src-cisa-sbom-faq", "CISA Software Bill of Materials FAQ",
    "https://www.cisa.gov/sites/default/files/2024-07/SBOM%20FAQ%202024.pdf", "CISA",
    "Explains what an SBOM inventories and how it supports vulnerability management.", "official_docs"),
  officialSource("src-cisa-vex", "CISA Minimum Requirements for Vulnerability Exploitability eXchange",
    "https://www.cisa.gov/sites/default/files/2023-04/minimum-requirements-for-vex-508c.pdf", "CISA",
    "Defines VEX product, vulnerability and status fields, including justification for a not-affected status.", "official_docs"),
  officialSource("src-mdn-csp", "MDN Content Security Policy",
    "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP", "MDN",
    "Describes browser controls for loading resources and executing scripts.", "official_docs"),
  officialSource("src-mdn-sri", "MDN Subresource Integrity",
    "https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Subresource_Integrity", "MDN",
    "Describes browser verification of a fetched resource against an expected hash.", "official_docs"),
  officialSource("src-samm-security-testing-baseline", "OWASP SAMM, Scalable Baseline",
    "https://owaspsamm.org/model/verification/security-testing/stream-a/", "OWASP",
    "The practice covers static analysis of code and dynamic testing of running software."),
  officialSource("src-samm-education-guidance", "OWASP SAMM, Education and Guidance",
    "https://owaspsamm.org/model/governance/education-and-guidance/", "OWASP",
    "The practice covers developer education and the role of security champions."),
  officialSource("src-owasp-api-top-10-2023", "OWASP Top 10 API Security Risks, 2023",
    "https://api-security.owasp.org/editions/2023/en/0x11-t10/", "OWASP",
    "The API risk list covers authorization, abuse of business flows and management of API inventories."),
  officialSource("src-owasp-api6-2023", "OWASP API6, Unrestricted Access to Sensitive Business Flows",
    "https://api-security.owasp.org/editions/2023/en/0xa6-unrestricted-access-to-sensitive-business-flows/", "OWASP",
    "Automated use of a sensitive business function can cause harm even when the individual actions are allowed."),
  officialSource("src-owasp-api9-2023", "OWASP API9, Improper Inventory Management",
    "https://api-security.owasp.org/editions/2023/en/0xa9-improper-inventory-management/", "OWASP",
    "An API inventory should account for hosts, versions and endpoints throughout their lifecycle."),
  officialSource("src-openssf-malicious-packages", "OpenSSF Malicious Packages",
    "https://openssf.org/projects/malicious-packages/", "OpenSSF",
    "The project publishes reports identifying malicious packages in open source repositories.", "official_docs"),
  officialSource("src-slsa-verifying-artifacts-1-2", "SLSA Build, Verifying artifacts",
    "https://slsa.dev/spec/v1.2/verifying-artifacts", "SLSA",
    "Artifact verification checks provenance against the artifact and the consumer's expected build properties."),
  officialSource("src-pci-payment-page-guidance", "PCI SSC guidance on payment page security and e-skimming",
    "https://blog.pcisecuritystandards.org/new-information-supplement-payment-page-security-and-preventing-e-skimming", "PCI Security Standards Council",
    "The Council explains how requirements 6.4.3 and 11.6.1 apply to payment page script management and detection of unauthorized changes.", "official_docs"),
  officialSource("src-owasp-masvs-storage", "OWASP MASVS, Storage",
    "https://mas.owasp.org/MASVS/05-MASVS-STORAGE/", "OWASP",
    "The storage controls address secure storage and unintended leakage of sensitive data on mobile devices."),
  officialSource("src-owasp-secrets-cheat-sheet", "OWASP Secrets Management Cheat Sheet",
    "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html", "OWASP",
    "The guidance covers creation, rotation, revocation and expiry across the secret lifecycle."),
  officialSource("src-nist-ssdf-1-1", "NIST SP 800-218, Secure Software Development Framework v1.1",
    "https://csrc.nist.gov/pubs/sp/800/218/final", "NIST",
    "Practices include setting criteria for security checks and addressing the causes of recurring vulnerabilities."),
  officialSource("src-owasp-asvs5-v8", "OWASP ASVS 5.0.0, Chapter V8 Authorization",
    "https://github.com/OWASP/ASVS/blob/v5.0.0/5.0/en/0x17-V8-Authorization.md", "OWASP",
    "Chapter V8 covers access to individual records and isolation between tenants."),
  officialSource("src-owasp-api1-2023", "OWASP API Security Top 10, API1:2023",
    "https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization/", "OWASP",
    "This risk entry explains failures to check whether a caller may access a particular object."),
  officialSource("src-pci-dss-4-0-1", "PCI DSS v4.0.1, Requirements and Testing Procedures",
    "https://www.pcisecuritystandards.org/document_library/?class=pcidss&doc=pci_dss", "PCI Security Standards Council",
    "Requirement 6 covers secure systems and software. Section 6.5.1 addresses changes to production systems in assessment scope."),
  { ...officialSource("src-nist-sp800-61r3", "NIST SP 800-61 Rev. 3, Incident Response Recommendations and Considerations for Cybersecurity Risk Management",
    "https://csrc.nist.gov/pubs/sp/800/61/r3/final", "NIST",
    "A CSF 2.0 Community Profile for preparing for incidents and improving detection, response and recovery. Published April 2025; supersedes Rev. 2 (2012)."),
    publishedAt: "2025-04-03", retrievedAt: "2026-12-12" },
];

type PracticeReference = {
  name: string;
  edition: string;
  kind: "Maturity model" | "Practice guide" | "Verification standard" | "Risk awareness" | "Compliance standard" | "Public dataset";
  scope: string;
  sourceId: string;
  sections: Record<string, string>;
};

export const practiceReferences = {
  samm: {
    name: sammSource.title, edition: "2.0", kind: "Maturity model", sourceId: sammSource.id,
    scope: "Assess how teams govern, design, build, verify and operate secure software.",
    sections: {
      requirementsTesting: "Verification · Requirements-driven testing",
      securityTesting: "Verification · Scalable security testing",
      education: "Governance · Education and guidance",
    },
  },
  "openssf-packages": {
    name: "OpenSSF Malicious Packages", edition: "Continuously updated", kind: "Public dataset", sourceId: "src-openssf-malicious-packages",
    scope: "Look up published reports about a package and version when reviewing a dependency.", sections: {},
  },
  "slsa-build": {
    name: "SLSA Build verification", edition: "1.2", kind: "Practice guide", sourceId: "src-slsa-verifying-artifacts-1-2",
    scope: "Verify that an artifact came from the expected build process before accepting it for a release.", sections: {},
  },
  ssdf: {
    name: "NIST Secure Software Development Framework", edition: "SP 800-218 v1.1", kind: "Practice guide", sourceId: "src-nist-ssdf-1-1",
    scope: "Select secure development practices and assess evidence across the software lifecycle.",
    sections: {
      defaults: "PW.9.1 · Secure default settings", components: "PS.3.2 · Release component provenance",
      checks: "PO.4 · Criteria for security checks", recurrence: "RV.3 · Address root causes",
    },
  },
  "api-protection": {
    name: "NIST API protection guidelines", edition: "SP 800-228, update 1", kind: "Practice guide", sourceId: "src-nist-sp800-228-upd1",
    scope: "Inventory and protect APIs in cloud-native systems.",
    sections: { limits: "REC-API-16 · Rate limiting" },
  },
  asvs: {
    name: "OWASP Application Security Verification Standard", edition: "5.0.0", kind: "Verification standard", sourceId: "src-owasp-asvs5-v8",
    scope: "Verify authorization behavior in web applications and services.",
    sections: { authorization: "8.2.2 and 8.4.1 · Record access and tenant isolation" },
  },
  "api-top-10": {
    name: "OWASP API Security Top 10", edition: "2023", kind: "Risk awareness", sourceId: "src-owasp-api-top-10-2023",
    scope: "Review API authorization, abuse of business functions and inventory of deployed API versions.",
    sections: { access: "API1:2023 · Broken object level authorization", businessFlows: "API6:2023 · Sensitive business flows", inventory: "API9:2023 · Improper inventory management" },
  },
  "pci-dss": {
    name: "PCI DSS", edition: "4.0.1", kind: "Compliance standard", sourceId: "src-pci-dss-4-0-1",
    scope: "Confirm the payment integration and assessment scope with the payments team before mapping the applicable requirements.",
    sections: { change: "6.5.1 · Production change control", scripts: "6.4.3 · Authorization, integrity and inventory of payment page scripts", tampering: "11.6.1 · Detection of payment page and HTTP header changes" },
  },
  masvs: {
    name: "OWASP Mobile Application Security Verification Standard", edition: "2.1.0", kind: "Verification standard", sourceId: "src-owasp-masvs-storage",
    scope: "Verify how mobile applications store sensitive data on a device and prevent it from leaking.",
    sections: { storage: "MASVS-STORAGE-1 and 2 · Sensitive data on devices" },
  },
  "secrets-lifecycle": {
    name: "OWASP Secrets Management Cheat Sheet", edition: "Living guide", kind: "Practice guide", sourceId: "src-owasp-secrets-cheat-sheet",
    scope: "Manage credentials throughout their lifecycle and respond when a secret is exposed.",
    sections: { revocation: "2.7.3 · Revocation" },
  },
  "incident-response": {
    name: "NIST Incident Response Recommendations", edition: "SP 800-61 Rev. 3", kind: "Practice guide", sourceId: "src-nist-sp800-61r3",
    scope: "Fold incident preparation, detection, response and recovery into cybersecurity risk management, organized by the CSF 2.0 functions.", sections: {},
  },
  authentication: {
    name: "NIST Digital Identity Guidelines", edition: "SP 800-63B-4", kind: "Practice guide", sourceId: "src-nist-sp800-63b-4",
    scope: "Select authentication assurance levels and assess how authenticators are managed.", sections: {},
  },
} satisfies Record<string, PracticeReference>;

export type ReferenceId = keyof typeof practiceReferences;
// Each optional section link points to an existing source ledger record.
export const practiceSectionSources: { [Id in ReferenceId]?: Partial<Record<keyof (typeof practiceReferences)[Id]["sections"], string>> } = {
  samm: { securityTesting: "src-samm-security-testing-baseline", education: "src-samm-education-guidance" },
  "api-top-10": { access: "src-owasp-api1-2023", businessFlows: "src-owasp-api6-2023", inventory: "src-owasp-api9-2023" },
  "pci-dss": { scripts: "src-pci-payment-page-guidance", tampering: "src-pci-payment-page-guidance" },
};

export function sourceForPracticeSection(id: ReferenceId, key: string) {
  const sections: Record<string, string | undefined> | undefined = practiceSectionSources[id];
  return sections?.[key];
}

export type GuidanceLink = {
  [Id in ReferenceId]: { id: Id; section?: keyof (typeof practiceReferences)[Id]["sections"] }
}[ReferenceId];

export function resolveGuidance(link: GuidanceLink) {
  const reference: PracticeReference = practiceReferences[link.id];
  const section = link.section && reference.sections[link.section];
  const anchor = link.section ? `${link.id}-${link.section}` : link.id;
  return { reference, label: section ? `${reference.name} · ${section}` : reference.name, href: `/standards#${anchor}` };
}
