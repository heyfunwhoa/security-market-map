import type { GuidanceLink } from "./practice-references";

type CategoryGroup = { title: string; question: string; categoryIds: string[] };
type RelatedMarket = { domainId: string; reason: string; categoryIds: string[] };

export type BuyerExample = {
  id: string;
  title: string;
  question: string;
  task: string;
  owner: string;
  evidence: string;
  guidance: GuidanceLink[];
  useCaseId?: string;
  categoryId?: string;
};

export type DomainBuyerGuide = {
  overviewGuidance: GuidanceLink[];
  startingExample?: BuyerExample;
  examples?: BuyerExample[];
  question: string;
  groups: CategoryGroup[];
  useCaseIds: string[];
  related: RelatedMarket[];
  evaluation?: { categoryId: string; question: string };
};

// These groups organize existing catalog links for readers. Product and evidence placement
// continues to come from the catalog, including primary and adjacent category relationships.
export const domainBuyerGuides: Partial<Record<string, DomainBuyerGuide>> = {
  appsec: {
    question: "Where can risk enter the software we build, ship and run?",
    overviewGuidance: [{ id: "samm" }, { id: "ssdf" }],
    startingExample: {
      id: "coverage-ownership", title: "Understand your coverage",
      question: "Which production applications and APIs have an owner, a repository and the security checks they need?",
      task: "Reconcile deployed services with engineering ownership and the checks running against each release.",
      owner: "AppSec and platform engineering, with each service owner confirming their entries.",
      evidence: "A dated inventory shows the scope, missing owners and missing checks. Every gap has a named follow-up.",
      guidance: [{ id: "api-protection" }],
    },
    examples: [
      {
        id: "customer-isolation", title: "Verify customer isolation",
        question: "Can one customer read another customer's invoice?",
        task: "Verify that the billing application enforces access to each invoice and isolates customer accounts.",
        owner: "Billing engineering owns the fix. AppSec helps define the checks.",
        evidence: "Tests for the release show the authorized customer can read the invoice and a user from another tenant is denied.",
        guidance: [{ id: "asvs", section: "authorization" }, { id: "api-top-10", section: "access" }],
      },
      {
        id: "release-decision", title: "Decide whether to release",
        question: "Which findings block this release, and who can accept the remaining risk?",
        task: "Review open findings against release criteria. Record who approved any exception and when it expires.",
        owner: "The release owner makes the decision with AppSec and the designated risk approver.",
        evidence: "The release record identifies the build, test results, blocking findings and any time-limited exception.",
        guidance: [{ id: "ssdf", section: "checks" }, { id: "pci-dss", section: "change" }],
        useCaseId: "uc-product-release",
      },
      {
        id: "verify-remediation", title: "Verify the fix and prevent recurrence",
        question: "After a production report, which versions were affected and what will catch the same defect next time?",
        task: "Trace the report to affected versions, verify the deployed fix and address its cause. Product Security handles external reports.",
        owner: "The service team delivers the fix. AppSec verifies it and Product Security coordinates disclosure when needed.",
        evidence: "The case records affected versions, deployment and retest results, plus a regression check or a change to prevent recurrence.",
        guidance: [{ id: "ssdf", section: "recurrence" }],
        useCaseId: "uc-finding-route", categoryId: "vulnerability-disclosure",
      },
    ],
    groups: [
      { title: "Design securely", question: "Could someone approve their own refund? Decide which business rules and permissions the feature must enforce.", categoryIds: ["threat-modeling"] },
      { title: "Find flaws and exposed secrets", question: "What can we find by reading the code, exercising a running application, or looking for exposed credentials?", categoryIds: ["sast", "dast", "iast", "secrets-detection"] },
      { title: "Secure dependencies and builds", question: "What did we import, and can we trace the release back to a trusted build?", categoryIds: ["sca", "software-supply-chain"] },
      { title: "Protect applications and APIs", question: "Which endpoints exist, and where can we detect or block abuse: at the edge or inside the application?", categoryIds: ["api-security", "waf-waap", "app-runtime"] },
      { title: "Prioritize and fix findings", question: "Which findings should block a release, who owns the fix, and how will we verify it in production?", categoryIds: ["aspm"] },
    ],
    useCaseIds: ["uc-detect", "uc-finding-route", "uc-product-release"],
    related: [
      { domainId: "identity", reason: "Follow the access decision from the application to the policy or identity system.", categoryIds: ["identity-orchestration"] },
      { domainId: "ai", reason: "Explore the model interactions and tool calls an AI-enabled application introduces.", categoryIds: ["ai-application-security", "mcp-security"] },
    ],
    evaluation: { categoryId: "runtime-validated-application-security", question: "What evidence shows this finding matters in a running application?" },
  },
  identity: {
    question: "Who or what can access a system, who approved that access, and when should it end?",
    overviewGuidance: [{ id: "authentication" }],
    groups: [
      { title: "Authenticate people and authorize requests", question: "Who is signing in, and which actions can they take in the application?", categoryIds: ["workforce-identity", "ciam", "identity-orchestration"] },
      { title: "Govern access and privilege", question: "Which permissions are justified, who reviews them, and when should elevated access expire?", categoryIds: ["iga", "pam", "ciem"] },
      { title: "Manage workload identities and credentials", question: "Which services have credentials, where are they exposed, and can we retire or replace them?", categoryIds: ["nhi", "wim", "secrets-management", "secrets-detection"] },
      { title: "Detect identity threats", question: "How would we recognize a compromised identity or an impersonated account recovery request?", categoryIds: ["itdr", "seid"] },
      { title: "Authorize agents at runtime", question: "Whose authority does an agent use, and where can we enforce the decision?", categoryIds: ["agent-identity", "agentic-runtime"] },
    ],
    useCaseIds: ["uc-jml", "uc-jit", "uc-nhi"],
    related: [
      { domainId: "data", reason: "Follow an access grant to the sensitive data it exposes.", categoryIds: ["data-access-governance"] },
      { domainId: "secops", reason: "Follow deception signals and related identity findings into investigation.", categoryIds: ["deception"] },
      { domainId: "corporate", reason: "Explore access risks in the broader employee and SaaS estate.", categoryIds: ["sspm"] },
    ],
    evaluation: { categoryId: "adjacent-security", question: "Which team owns this finding when identity, cloud, application and data controls overlap?" },
  },
};


export function examplesForGuide(guide: DomainBuyerGuide) {
  return [...(guide.startingExample ? [guide.startingExample] : []), ...(guide.examples ?? [])];
}
