export const checkoutReleasePath = "/domains/appsec/checkout-release";

export const checkoutSteps = [
  { title: "Define who can see an invoice", workflow: "Design securely", owner: "Billing engineering and AppSec", example: "bola-tenant",
    decision: "Agree on the invoice access rule before checkout goes into development.",
    handoff: "Give the test team an authorization matrix with synthetic invoices and expected allowed and denied outcomes." },
  { title: "Check the source and the running app", workflow: "Find weaknesses", owner: "Checkout engineering and AppSec", example: "dast-checkout",
    decision: "Review the pull request and exercise signed-in checkout on the matching staging build.",
    handoff: "Give release engineering the commit, staging build, tests run, observed output and any uncovered routes." },
  { title: "Review the dependencies", workflow: "Trust a release", owner: "Service owner and platform engineering", example: "sbom-digest",
    decision: "Resolve the dependency advisory against the release inventory. Review any VEX assessment for this version.",
    handoff: "Attach the inventory, advisory disposition and reviewed artifact digest to the release record." },
  { title: "Verify what production receives", workflow: "Trust a release", owner: "Release engineering", example: "release-provenance",
    decision: "Verify provenance for the exact artifact and check the builder and source revision against policy.",
    handoff: "Record the deployed digest and the verification decision so operations can identify the release." },
  { title: "Watch the browser side of checkout", workflow: "Protect the live app", owner: "Checkout engineering and AppSec", example: "protect-browser",
    decision: "Compare scripts observed on the sampled checkout page with the approved inventory and run an authorized staging change test.",
    handoff: "Give the operations owner the page scope, alert evidence, escalation route and any excluded payment flows." },
  { title: "Verify the fix and close the issue", workflow: "Prioritize and fix", owner: "Service owner and AppSec", example: "fix-verification",
    decision: "Link the finding to the fixed release and repeat the relevant check on the deployed build.",
    handoff: "Keep the before-and-after evidence, regression test and any outstanding exceptions with the issue." },
];

export const checkoutComparisons = [
  {
    title: "Testing code and running applications", sourceIds: ["src-samm-security-testing-baseline", "src-owasp-iast"],
    rows: [
      ["SAST", "Source or code artifacts before execution", "Finding tied to a file, rule and revision", "Behavior of the deployed build"],
      ["DAST", "Requests and responses at a running app", "Observed result for an exercised route and build", "Paths and roles the test failed to reach"],
      ["IAST", "Instrumented code while tests run", "Trace linking a test to an observed code path", "Unexercised paths or unsupported runtimes"],
    ],
  },
  {
    title: "Understanding dependency risk", sourceIds: ["src-owasp-dependency-check", "src-cisa-sbom-faq", "src-cisa-vex"],
    rows: [
      ["SCA", "Dependency records or artifacts", "Component and advisory match", "Release-specific impact and scope"],
      ["SBOM", "Component inventory for a named release", "Components, versions and relationships", "Whether it matches the deployed artifact"],
      ["VEX", "An author's assessment for a product and advisory", "Affected, not affected, fixed or under investigation status", "Whether the assessment applies to the buyer’s deployment"],
    ],
  },
  {
    title: "Protecting a live checkout", sourceIds: ["src-nist-sp800-228-upd1", "src-pci-payment-page-guidance"],
    rows: [
      ["WAF", "Traffic reaching the protected application edge", "Policy decisions and request logs", "Paths outside that edge and changes inside the browser"],
      ["API security", "API endpoints and behavior within the selected control’s scope", "Inventory, traffic findings or policy evidence", "Routes outside discovery or enforcement coverage"],
      ["Browser-side security", "Scripts and resources on monitored pages", "Observed inventory and change evidence", "Unmonitored pages, alert routing and response"],
    ],
  },
];

export const checkoutCoverage = [
  { asset: "Checkout repository", stage: "Pull request", status: "Sample evidence available", decision: "One repository has static results. Verify messages from generated code separately.", example: "sast-language-coverage" },
  { asset: "Checkout API", stage: "Staging", status: "Partial", decision: "Signed-in purchase was exercised. Invoice exports and other roles still need coverage.", example: "dast-authentication" },
  { asset: "Container and dependencies", stage: "Build", status: "Sample evidence available", decision: "The release inventory and scan identify one image digest. Check other deployment targets separately.", example: "release-container" },
  { asset: "Production artifact", stage: "Promotion", status: "Sample evidence available", decision: "The promoted digest and builder are recorded. Recheck the rollback artifact.", example: "release-provenance" },
  { asset: "Customer browser", stage: "Production", status: "Partial", decision: "The storefront page is monitored. Alternate storefronts and embedded payment flows need confirmation.", example: "protect-browser" },
  { asset: "Mobile checkout client", stage: "Release test", status: "Gap", decision: "The sample release has no mobile storage or backup test record.", example: "test-mobile" },
  { asset: "Remediation ticket", stage: "After deployment", status: "Unknown", decision: "The fix is recorded. The team still needs retest evidence for the deployed revision.", example: "fix-verification" },
];

export const checkoutPilotOffers = [
  { productId: "cloudflare-client-side-security", claimId: "claim-browser-script-cloudflare", prerequisite: "Confirm the plan and how monitoring is enabled on the selected checkout pages." },
  { productId: "akamai-client-side-protection-compliance", claimId: "claim-browser-script-akamai", prerequisite: "Confirm the contract and how the selected checkout pages are instrumented." },
];

export const checkoutPilotCriteria = [
  { check: "Browser script inventory", evidence: "Capture the same staging page in both pilots. Reconcile observed scripts, page URLs and timestamps to the approved inventory." },
  { check: "Controlled change and alert delivery", evidence: "Make an approved staging script change. Record what each tool detected, alert latency, routing and what the owner could inspect." },
  { check: "Scope and access to evidence", evidence: "List included and excluded routes, any embedded payment flow, evidence export, retention and who can review it." },
];
