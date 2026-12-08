import type { ComplianceFramework, FrameworkSeatRole } from "./data/compliance-frameworks";

export const FRAMEWORK_KIND_ORDER: ComplianceFramework["kind"][] = [
  "law-regulation",
  "government-program",
  "certifiable-standard",
  "attestation",
  "voluntary-framework",
  "practice-framework",
];

export const FRAMEWORK_KIND_LABEL: Record<ComplianceFramework["kind"], string> = {
  "law-regulation": "Laws and regulations",
  "government-program": "Government programs",
  "certifiable-standard": "Certifiable standards",
  attestation: "Attestations",
  "voluntary-framework": "Voluntary frameworks",
  "practice-framework": "Practice frameworks",
};

export const OBLIGATION_LABEL: Record<ComplianceFramework["obligation"], string> = {
  "mandatory-if-in-scope": "Mandatory if in scope",
  contractual: "Contractual or customer-driven",
  voluntary: "Voluntary",
};

export const SEAT_ROLE_LABEL: Record<FrameworkSeatRole, string> = {
  accountable: "Accountable",
  responsible: "Runs it",
  consulted: "Consulted",
  evidence: "Provides evidence",
};
