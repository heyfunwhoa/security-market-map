import type { GuidanceLink } from "./practice-references";

type CategoryGroup = { workflowId?: string; title: string; question: string; categoryIds: string[]; examples?: BuyerExample[] };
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
      id: "coverage-ownership", title: "Which apps and APIs do we own?",
      question: "For each production app or API, can we name its owner, find its repository, and see which security checks ran?",
      task: "Reconcile deployed services with engineering ownership and the checks running against each release.",
      owner: "AppSec and platform engineering, with each service owner confirming their entries.",
      evidence: "A dated inventory shows the scope, missing owners and missing checks. Every gap has a named follow-up.",
      guidance: [{ id: "api-protection" }],
    },
    groups: [
      {
        workflowId: "workflow-design", title: "How do we design this feature safely?",
        question: "Build access rules and safe defaults into the feature before it ships.",
        categoryIds: ["threat-modeling"],
        examples: [
          {
            id: "customer-isolation", title: "Verify customer isolation",
            question: "Can one customer read another customer's invoice?",
            task: "Verify that the billing application enforces access to each invoice and isolates customer accounts.",
            owner: "Billing engineering owns the fix. AppSec helps define the checks.",
            evidence: "Tests for this release show that the customer can read their own invoice and that another customer is denied access to it.",
            guidance: [{ id: "asvs", section: "authorization" }, { id: "api-top-10", section: "access" }],
          },
          {
            id: "secure-defaults", title: "Give developers secure defaults",
            question: "Does a new service start with the settings the team agreed are safe?",
            task: "Build those settings into the service template and give developers a check they can run before release.",
            owner: "Platform engineering maintains the template. AppSec and service owners agree on the baseline.",
            evidence: "A service created from the template passes the baseline checks. The team can identify older services that still need the change.",
            guidance: [{ id: "ssdf", section: "defaults" }, { id: "samm" }],
          },
        ],
      },
      {
        workflowId: "workflow-test", title: "How do we find weaknesses in our code or a running app?",
        question: "Review source code, test a running application and route exposed credentials to an owner.",
        categoryIds: ["sast", "dast", "iast", "secrets-detection"],
        examples: [
          {
            id: "close-exposure", title: "Close an exposed credential",
            question: "A live key appeared in a repository. How does the owner prove the exposure is closed?",
            task: "Replace the credential with its service owner, revoke the exposed value at the issuer and review its activity during the exposure window.",
            owner: "AppSec coordinates the finding. The credential owner handles replacement and revocation.",
            evidence: "The issuer records revocation, the workload uses the replacement, and the case records the exposure window and review.",
            guidance: [{ id: "secrets-lifecycle", section: "revocation" }], useCaseId: "uc-detect",
          },
          {
            id: "review-business-rule", title: "Review a sensitive business rule",
            question: "Can the person who requests a refund also approve it?",
            task: "Have the product owner define the approval rule. Use a manual review and role-based tests to check the application enforces it.",
            owner: "Product engineering owns the rule. AppSec or a testing partner independently reviews the outcome.",
            evidence: "The review records the expected roles, allowed and denied outcomes, and a test that protects the rule in future releases.",
            guidance: [{ id: "samm", section: "requirementsTesting" }], categoryId: "pentest-program",
          },
          {
            id: "mobile-data", title: "Check mobile apps for unintended data exposure",
            question: "Does the iOS or Android app leave customer information in logs or device backups?",
            task: "Define what the mobile client may retain and check a release build against those rules using representative test data.",
            owner: "Mobile engineering owns client behavior. AppSec verifies the release on the supported platforms.",
            evidence: "A release-specific review records the platforms tested, what was stored, and whether logs or backups contained sensitive test data.",
            guidance: [{ id: "masvs", section: "storage" }],
          },
        ],
      },
      {
        workflowId: "workflow-build", title: "Can we trust what goes into this release?",
        question: "Connect what went into a release with what actually reached production.",
        categoryIds: ["sca", "software-supply-chain"],
        examples: [
          {
            id: "trace-component", title: "Trace a vulnerable dependency to production",
            question: "Which deployed releases contain the affected package version, and who needs to rebuild?",
            task: "Match the dependency advisory to a release-specific software bill of materials (SBOM), then connect each artifact to its deployment.",
            owner: "Build engineering maintains release records. Each service owner decides and tracks remediation.",
            evidence: "A sample release links the package and version to the artifact, running service and owner. Unmatched deployments are visible.",
            guidance: [{ id: "ssdf", section: "components" }],
          },
        ],
      },
      {
        workflowId: "workflow-protect", title: "How do we protect the app once it’s live?",
        question: "Decide where a control belongs and watch what it does to real traffic.",
        categoryIds: ["api-security", "waf-waap", "app-runtime"],
        examples: [
          {
            id: "api-traffic", title: "Protect an API without disrupting customers",
            question: "Can a team limit excessive traffic while legitimate callers complete their work?",
            task: "Choose limits for a business endpoint and check their effect on representative customer traffic.",
            owner: "The API owner sets the expected behavior with AppSec and the team operating the gateway.",
            evidence: "A review shows which requests were limited, the impact on legitimate traffic and who can adjust or roll back the policy.",
            guidance: [{ id: "api-protection", section: "limits" }],
          },
        ],
      },
      {
        workflowId: "workflow-remediate", title: "What should we fix first, and how do we know it’s fixed?",
        question: "Decide what should block a release, verify the fix and prevent a repeat.",
        categoryIds: ["aspm"],
        examples: [
          {
            id: "release-decision", title: "Decide whether to release",
            question: "Which findings block this release, and who can accept the remaining risk?",
            task: "Review the affected service, reachability and business impact against release criteria. Record who approved any exception and when it expires.",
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
      },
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
      { workflowId: "workflow-authenticate", title: "Authenticate people and authorize requests", question: "Who is signing in, and which actions can they take in the application?", categoryIds: ["workforce-identity", "ciam", "identity-orchestration"] },
      { workflowId: "workflow-govern-access", title: "Govern access and privilege", question: "Which permissions are justified, who reviews them, and when should elevated access expire?", categoryIds: ["iga", "pam", "ciem"] },
      { workflowId: "workflow-workload-credentials", title: "Manage workload identities and credentials", question: "Which services have credentials, where are they exposed, and can we retire or replace them?", categoryIds: ["nhi", "wim", "secrets-management", "secrets-detection"] },
      { workflowId: "workflow-detect-threats", title: "Detect identity threats", question: "How would we recognize a compromised identity or an impersonated account recovery request?", categoryIds: ["itdr", "seid"] },
      { workflowId: "workflow-authorize-agents", title: "Authorize agents at runtime", question: "Whose authority does an agent use, and where can we enforce the decision?", categoryIds: ["agent-identity", "agentic-runtime"] },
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
  return [...(guide.startingExample ? [guide.startingExample] : []), ...guide.groups.flatMap((group) => group.examples ?? [])];
}
