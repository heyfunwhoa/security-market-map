/**
 * Incident lenses: saved views of the one incident feed, written only in catalog terms.
 *
 * Every lens is a set of catalog category IDs and/or domain IDs from lib/catalog.ts, never free text.
 * An incident appears in a lens when it has a reviewed category link (incident-category-links.json)
 * to one of the lens's categories, or to any category in one of its domains. A new topic is added
 * as a catalog category first, through review, and only then used here.
 * See docs/security-intelligence/incident-lenses.md.
 */
export type IncidentLens = {
  id: string;
  /** Plain label for the lens. Its membership comes only from the IDs below. */
  label: string;
  description: string;
  categoryIds: string[];
  domainIds: string[];
};

export const incidentLenses: IncidentLens[] = [
  {
    id: "secrets",
    label: "Secrets",
    description: "Incidents tied to finding, storing or rotating secrets.",
    categoryIds: ["secrets-detection", "secrets-management"],
    domainIds: [],
  },
  {
    id: "nhi",
    label: "Non-human identity",
    description:
      "Incidents tied to workloads, service accounts and AI agents acting as identities.",
    categoryIds: ["nhi", "wim", "agent-identity"],
    domainIds: [],
  },
  {
    id: "identity",
    label: "Identity",
    description: "Incidents tied to any identity security category.",
    categoryIds: [],
    domainIds: ["identity"],
  },
  {
    id: "ai",
    label: "AI security",
    description: "Incidents tied to any AI security category.",
    categoryIds: [],
    domainIds: ["ai"],
  },
  {
    id: "supply-chain",
    label: "Supply chain",
    description:
      "Incidents that came in through a vendor, package, installer or provider.",
    categoryIds: ["software-supply-chain", "sca", "third-party-risk"],
    domainIds: [],
  },
  {
    id: "email",
    label: "Email and people",
    description: "Incidents tied to email security and security awareness.",
    categoryIds: ["email-security", "security-awareness"],
    domainIds: [],
  },
  {
    id: "runtime",
    label: "Application runtime",
    description: "Incidents tied to live applications and APIs in production.",
    categoryIds: [
      "app-runtime",
      "runtime-validated-application-security",
      "waf-waap",
    ],
    domainIds: [],
  },
  {
    id: "malware",
    label: "Malware and threat intel",
    description: "Incidents tied to file analysis and threat intelligence.",
    categoryIds: ["malware-analysis", "threat-intelligence"],
    domainIds: [],
  },
  {
    id: "cloud",
    label: "Cloud",
    description: "Incidents tied to any cloud security category.",
    categoryIds: [],
    domainIds: ["cloud"],
  },
];
