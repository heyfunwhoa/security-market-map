import type { AppSecTermId } from "./appsec-terms";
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
  technology?: { termId: AppSecTermId; sample: string; question: string }[];
  useCaseId?: string;
  tools?: { categoryId: string; reason: string }[];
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
            technology: [
              { termId: "bola", sample: "A staging test records that a signed-in customer can view their own invoice and is denied access to a synthetic invoice owned by a different customer.", question: "Which other operations, such as downloads and exports, enforce the same invoice-level rule?" },
            ],
          },
          {
            id: "secure-defaults", title: "Give developers secure defaults",
            question: "Does a new service start with the settings the team agreed are safe?",
            task: "Build those settings into the service template and give developers a check they can run before release.",
            owner: "Platform engineering maintains the template. AppSec and service owners agree on the baseline.",
            evidence: "A service created from the template passes the baseline checks. The team can identify older services that still need the change.",
            guidance: [{ id: "ssdf", section: "defaults" }, { id: "samm" }],
          },
          {
            id: "security-champions", title: "Use security champions to prevent repeat findings",
            question: "When several teams make the same mistake, how do they learn the safer pattern?",
            task: "Use a recurring finding to write a short coding example. Have a security champion try it with another team and bring feedback to the developer who maintains the shared template.",
            owner: "AppSec develops the guidance with a champion. Engineering owns the shared code and its adoption.",
            evidence: "For teams adopting the pattern, compare repeat findings of that class per 100 reviewed changes before and after adoption. Record any change in scanning coverage alongside the result.",
            guidance: [{ id: "samm", section: "education" }],
          },
        ],
      },
      {
        workflowId: "workflow-test", title: "How do we find weaknesses in our code or a running app?",
        question: "Review source code, test a running application and route exposed credentials to an owner.",
        categoryIds: ["sast", "dast", "iast", "secrets-detection", "mobile-app-security"],
        examples: [
          {
            id: "compare-sast-dast", title: "Choose between SAST and DAST for a release",
            question: "Can we catch detailed error messages in a pull request, and what does a customer actually see in staging?",
            task: "For a change to checkout error handling, inspect the source and observe the same build in staging with synthetic order data. Agree on the customer-facing message in advance.",
            owner: "The checkout team fixes the code. AppSec helps interpret the results and records which routes the staging check covered.",
            evidence: "A static finding points to the code that returns internal details. A dynamic test record shows the customer-facing response from that build after the fix. Keep the commit, build and tested route together.",
            guidance: [{ id: "samm", section: "securityTesting" }],
            tools: [
              { categoryId: "sast", reason: "Inspect the changed code and give the developer a file and line to review." },
              { categoryId: "dast", reason: "Check the behavior of a running test deployment and record the response the customer receives." },
            ],
            technology: [
              { termId: "sast", sample: "A pull-request finding points to the checkout error handler and the code that returns internal details.", question: "Which checkout code and languages did the scan cover?" },
              { termId: "dast", sample: "A staging test records the customer-facing response from the deployed checkout build.", question: "Which authenticated routes and error conditions did the test reach?" },
              { termId: "iast", sample: "An instrumented staging run records which checkout handler and branch the test exercised.", question: "Which code paths were exercised, and does the instrumentation support this runtime?" },
            ],
          },
          {
            id: "close-exposure", title: "Close an exposed credential",
            question: "A live key appeared in a repository. How does the owner prove the exposure is closed?",
            task: "Replace the credential with its service owner, revoke the exposed value at the issuer and review its activity during the exposure window.",
            owner: "AppSec coordinates the finding. The credential owner handles replacement and revocation.",
            evidence: "The issuer records revocation, the workload uses the replacement, and the case records the exposure window and review.",
            guidance: [{ id: "secrets-lifecycle", section: "revocation" }], useCaseId: "uc-detect",
            tools: [{ categoryId: "secrets-detection", reason: "Find where the credential appeared. Ask which sources are covered and whether the tool verifies credential status." }],
          },
          {
            id: "review-business-rule", title: "Review a sensitive business rule",
            question: "Can the person who requests a refund also approve it?",
            task: "Have the product owner define the approval rule. Use a manual review and role-based tests to check the application enforces it.",
            owner: "Product engineering owns the rule. AppSec or a testing partner independently reviews the outcome.",
            evidence: "The review records the expected roles, allowed and denied outcomes, and a test that protects the rule in future releases.",
            guidance: [{ id: "samm", section: "requirementsTesting" }],
            tools: [{ categoryId: "pentest-program", reason: "Scope a manual review of the approval rule and the roles involved." }],
          },
          {
            id: "mobile-data", title: "Check mobile apps for unintended data exposure",
            question: "Does the iOS or Android app leave customer information in logs or device backups?",
            task: "Define what the mobile client may retain and check a release build against those rules using representative test data.",
            owner: "Mobile engineering owns client behavior. AppSec verifies the release on the supported platforms.",
            evidence: "A release-specific review records the platforms tested, what was stored, and whether logs or backups contained sensitive test data.",
            guidance: [{ id: "masvs", section: "storage" }],
            tools: [{ categoryId: "mobile-app-security", reason: "Scan the release build for data left in logs, storage and backups." }],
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
            tools: [{ categoryId: "sca", reason: "Match the affected package and version to release component records." }],
            technology: [
              { termId: "sca", sample: "A dependency report matches a library version to a published vulnerability advisory.", question: "Which dependency sources did the scanner cover, including transitive dependencies?" },
              { termId: "sbom", sample: "A component inventory for the deployed release lists that library and version. The release record ties the inventory to the deployed artifact.", question: "How do you verify that the inventory describes the artifact actually running?" },
              { termId: "vex", sample: "A supplier statement for the same product version and advisory gives an affected status and any applicable supporting justification. The buyer checks the statement's author, scope and date.", question: "What supports the stated status, and does it apply to our version and deployment?" },
            ],
          },
          {
            id: "malicious-package", title: "Review a dependency reported as a malicious package",
            question: "A package we want to add has been reported as malicious. Should we let this version into the build?",
            task: "Match the package ecosystem, name and version to the published report. Ask the dependency owner to record the decision and choose a replacement if necessary.",
            owner: "The service owner owns the dependency choice. Platform engineering enforces the package policy.",
            evidence: "A dependency review links the package version to the report and records its disposition. Test results show whether the approved policy blocked it. An empty report lookup leaves the package's safety unknown.",
            guidance: [{ id: "openssf-packages" }],
            tools: [{ categoryId: "software-supply-chain", reason: "Ask for evidence of package screening before admission and how a review decision is enforced." }],
          },
          {
            id: "verify-release-artifact", title: "Verify build provenance before promoting an artifact",
            question: "Did production receive the exact artifact our approved build produced?",
            task: "Compare the artifact digest with authenticated build provenance. Check the builder and source revision against the release policy before promotion.",
            owner: "Release engineering operates verification. The service owner approves the release.",
            evidence: "The release record ties the deployed digest to the expected builder and source revision. A controlled mismatch produces a recorded rejection.",
            guidance: [{ id: "slsa-build" }],
            tools: [{ categoryId: "software-supply-chain", reason: "Ask where provenance is produced, how it is authenticated and what happens if verification fails." }],
          },
          {
            id: "infrastructure-and-image", title: "Review the infrastructure plan and container image",
            question: "What infrastructure will this release create, and which image will run on it?",
            task: "Review the proposed infrastructure configuration and the image being promoted. Connect both results to the release before approving deployment.",
            owner: "Platform engineering owns the infrastructure change. The service team owns the image and its dependencies.",
            evidence: "The approval links a reviewed infrastructure plan and a scan of the exact image digest to the same release, with owners for outstanding findings.",
            guidance: [{ id: "ssdf", section: "checks" }],
            tools: [
              { categoryId: "iac-security", reason: "Review configuration changes in the infrastructure-as-code plan before deployment." },
              { categoryId: "container-security", reason: "Assess the container image selected for release. Ask how the scan follows that digest into deployment." },
            ],
          },
        ],
      },
      {
        workflowId: "workflow-protect", title: "How do we protect the app once it’s live?",
        question: "Decide where a control belongs and watch what it does to real traffic.",
        categoryIds: ["api-security", "waf-waap", "app-runtime", "client-side-web-security", "fraud-ato", "ddos-protection"],
        examples: [
          {
            id: "api-traffic", title: "Protect an API without disrupting customers",
            question: "Can a team limit excessive traffic while legitimate callers complete their work?",
            task: "Choose limits for a business endpoint and check their effect on representative customer traffic.",
            owner: "The API owner sets the expected behavior with AppSec and the team operating the gateway.",
            evidence: "A review shows which requests were limited, the impact on legitimate traffic and who can adjust or roll back the policy.",
            guidance: [{ id: "api-protection", section: "limits" }],
          },
          {
            id: "retire-forgotten-api", title: "Find and retire a forgotten API version",
            question: "Our inventory marks the old API as retired. Is it still serving customers?",
            task: "Compare gateway or service traffic with the API catalog. Flag undocumented shadow APIs and check retired versions for remaining traffic. Ask the owner to identify remaining clients, migrate them and retire the old route.",
            owner: "The API owner coordinates the migration with client teams. Platform engineering confirms retirement.",
            evidence: "An observed endpoint is linked to its owner, version and last-seen traffic. After migration, a dated check confirms retirement and continued availability of the supported version.",
            guidance: [{ id: "api-top-10", section: "inventory" }],
            tools: [{ categoryId: "api-security", reason: "Compare observed endpoints and versions with the published API inventory." }],
          },
          {
            id: "reservation-abuse", title: "Protect reservations from automated abuse",
            question: "Can legitimate customers still reserve inventory when automated accounts make large numbers of valid reservations?",
            task: "Define fair reservation and expiry rules with the product owner. In a representative test, compare suspicious holds with successful bookings by ordinary customers.",
            owner: "The product owner defines acceptable use. AppSec and the edge team tune the controls and monitor customer impact.",
            evidence: "A trial of the bot controls records which holds were refused or expired, how many legitimate bookings completed and who can adjust the rule if customers are affected.",
            guidance: [{ id: "api-top-10", section: "businessFlows" }],
            tools: [
              { categoryId: "api-security", reason: "Connect API activity to the business action and the inventory being reserved." },
              { categoryId: "waf-waap", reason: "Evaluate available bot controls at the edge and measure their effect on legitimate customers." },
            ],
          },
          {
            id: "checkout-scripts", title: "Monitor third-party scripts on checkout",
            question: "Which scripts run in the customer's browser on our payment page, who approved them, and who notices an unexpected change?",
            task: "Reconcile the observed scripts with their owners and justifications. Review integrity controls and the alert for a controlled change to the payment page or its security-impacting headers.",
            owner: "E-commerce engineering owns checkout. AppSec reviews changes with the payments team, which confirms assessment scope.",
            evidence: "For a sampled payment page, request a dated script inventory, approvals, integrity evidence and a reviewed change alert. Confirm which pages, headers and scripts the monitoring covers.",
            guidance: [{ id: "pci-dss", section: "scripts" }, { id: "pci-dss", section: "tampering" }],
            tools: [{ categoryId: "client-side-web-security", reason: "Evaluate what the product observes in the customer's browser, how it detects changes and what evidence it retains." }],
            technology: [
              { termId: "csp", sample: "In a staging checkout, browser policy evidence shows whether an unapproved script source was blocked or only reported.", question: "Which pages enforce the policy, and who reviews violations or approves exceptions?" },
              { termId: "sri", sample: "A controlled staging change alters the contents of a script with a pinned hash. The browser test records that the changed file was rejected.", question: "Which external scripts can be pinned, and who reviews hash updates when a dependency changes?" },
            ],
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
            useCaseId: "uc-finding-route",
            tools: [{ categoryId: "vulnerability-disclosure", reason: "Receive the external report and coordinate updates with the reporter." }],
          },
        ],
      },
    ],
    useCaseIds: ["uc-detect", "uc-finding-route", "uc-product-release"],
    related: [
      { domainId: "identity", reason: "Follow the access decision from the application to the policy or identity system.", categoryIds: ["identity-orchestration"] },
      { domainId: "ai", reason: "Explore the model interactions and tool calls an AI-enabled application introduces.", categoryIds: ["ai-application-security", "mcp-security", "ai-gateway", "ai-coding-assistant-security"] },
    ],
    evaluation: { categoryId: "runtime-validated-application-security", question: "What evidence shows this finding matters in a running application?" },
  },
  identity: {
    question: "Who or what can access a system, who approved that access, and when should it end?",
    overviewGuidance: [{ id: "authentication" }],
    groups: [
      { workflowId: "workflow-authenticate", title: "Authenticate people and authorize requests", question: "Who is signing in, and which actions can they take in the application?", categoryIds: ["workforce-identity", "ciam", "identity-orchestration"] },
      { workflowId: "workflow-govern-access", title: "Govern access and privilege", question: "Which permissions are justified, who reviews them, and when should elevated access expire?", categoryIds: ["iga", "pam", "ciem"] },
      { workflowId: "workflow-workload-credentials", title: "Manage workload identities and credentials", question: "Which services have credentials, where are they exposed, and can we retire or replace them?", categoryIds: ["nhi", "wim", "secrets-management", "secrets-detection", "certificate-lifecycle"] },
      { workflowId: "workflow-detect-threats", title: "Detect identity threats", question: "How would we recognize a compromised identity or an impersonated account recovery request?", categoryIds: ["itdr", "seid", "fraud-ato"] },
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
  secops: {
    question: "What is happening in our environment right now, and can we contain it in time?",
    overviewGuidance: [{ id: "incident-response" }],
    groups: [
      { workflowId: "workflow-collect-telemetry", title: "Collect and keep the telemetry", question: "Do we have the security data we need, in one place, at a cost we can keep paying?", categoryIds: ["security-data-pipelines", "siem", "asset-intelligence"] },
      { workflowId: "workflow-see-attackers", title: "See an attacker wherever they are", question: "Would we notice an attacker on a laptop, the network, a cloud account or a real identity, and what would we miss?", categoryIds: ["endpoint-security", "endpoint-control", "xdr", "ndr", "cloud-detection", "acsp", "itdr", "deception"] },
      { workflowId: "workflow-build-detections", title: "Build and test detections", question: "Do our detections fire on the right activity, and do our controls actually see the techniques we worry about?", categoryIds: ["detection-engineering", "breach-simulation", "threat-intelligence"] },
      { workflowId: "workflow-investigate-respond", title: "Investigate, respond and recover", question: "Who investigates an alert, which steps are safe to automate, who may contain a host or account, and how do we run if production is gone?", categoryIds: ["soar", "ai-soc-investigation", "mdr", "malware-analysis", "dfir-collection", "cdr-file-sanitization", "err"] },
      { workflowId: "workflow-watch-actors", title: "Watch people and agents acting out of bounds", question: "Which person or AI agent is doing something it should not, and can we see or stop it while it is happening?", categoryIds: ["insider-risk", "agentic-runtime", "agent-observability"] },
    ],
    useCaseIds: ["uc-itdr", "uc-alert-investigation", "uc-retrospective-threat-hunting", "uc-file-incident-scoping", "uc-agentic-endpoint"],
    related: [
      { domainId: "identity", reason: "Follow an identity alert back to the access that made it possible.", categoryIds: ["itdr"] },
      { domainId: "cloud", reason: "Trace a cloud detection to the posture finding behind it.", categoryIds: ["cloud-detection"] },
      { domainId: "corporate", reason: "See the endpoint and network controls that produce most SOC alerts.", categoryIds: ["endpoint-security", "ndr"] },
      { domainId: "offensive", reason: "Test whether the SOC sees the techniques that matter.", categoryIds: ["breach-simulation"] },
    ],
  },
};


export function examplesForGuide(guide: DomainBuyerGuide) {
  return [...(guide.startingExample ? [guide.startingExample] : []), ...guide.groups.flatMap((group) => group.examples ?? [])];
}
