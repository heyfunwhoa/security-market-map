import type { Source } from "../schema";

// Source IDs join to the existing research ledger. Editions and section labels live here
// so a domain and a use case can cite the same publication independently.
function officialSource(id: string, title: string, url: string, publisher: string, excerpt: string): Source {
  return {
    id, title, url, canonicalUrl: url, publisher, excerpt, sourceType: "standard",
    retrievedAt: "2026-11-29", publishedAt: null, volatility: "moderate",
  };
}

export const sammSource = officialSource("src-owasp-samm-model", "OWASP SAMM", "https://owaspsamm.org/model/", "OWASP",
  "The maturity model organizes software security practices into five business functions.");

export const practiceSources = [
  sammSource,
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
];

type PracticeReference = {
  name: string;
  edition: string;
  kind: "Maturity model" | "Practice guide" | "Verification standard" | "Risk awareness" | "Compliance standard";
  scope: string;
  sourceId: string;
  sections: Record<string, string>;
};

export const practiceReferences = {
  samm: {
    name: sammSource.title, edition: "2.0", kind: "Maturity model", sourceId: sammSource.id,
    scope: "Assess how teams govern, design, build, verify and operate secure software.",
    sections: { requirementsTesting: "Verification · Requirements-driven testing" },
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
    name: "OWASP API Security Top 10", edition: "2023", kind: "Risk awareness", sourceId: "src-owasp-api1-2023",
    scope: "Recognize broken access control when an API serves individual records.",
    sections: { access: "API1:2023 · Broken object level authorization" },
  },
  "pci-dss": {
    name: "PCI DSS", edition: "4.0.1", kind: "Compliance standard", sourceId: "src-pci-dss-4-0-1",
    scope: "Applies to production changes when the system is within the organization's PCI DSS assessment scope.",
    sections: { change: "6.5.1 · Production change control" },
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
  authentication: {
    name: "NIST Digital Identity Guidelines", edition: "SP 800-63B-4", kind: "Practice guide", sourceId: "src-nist-sp800-63b-4",
    scope: "Select authentication assurance levels and assess how authenticators are managed.", sections: {},
  },
} satisfies Record<string, PracticeReference>;

export type ReferenceId = keyof typeof practiceReferences;
export type GuidanceLink = {
  [Id in ReferenceId]: { id: Id; section?: keyof (typeof practiceReferences)[Id]["sections"] }
}[ReferenceId];

export function resolveGuidance(link: GuidanceLink) {
  const reference: PracticeReference = practiceReferences[link.id];
  const section = link.section && reference.sections[link.section];
  const anchor = link.section ? `${link.id}-${link.section}` : link.id;
  return { reference, label: section ? `${reference.name} · ${section}` : reference.name, href: `/standards#${anchor}` };
}
