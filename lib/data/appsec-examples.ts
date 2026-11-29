export const appsecExamplesPath = "/domains/appsec/examples";

export const appsecExampleWorkflows = {
  design: "Design securely",
  test: "Find weaknesses",
  release: "Trust a release",
  protect: "Protect the live app",
  fix: "Prioritize and fix",
};

type Scenario = readonly [id: string, decision: string, evidence: string, limitation: string, context?: { sourceId?: string; categoryId?: string }];
type Topic = {
  label: string;
  workflow: keyof typeof appsecExampleWorkflows;
  sourceId: string;
  categoryId?: string;
  scenarios: readonly Scenario[];
};

export const appsecExampleTopics: Record<string, Topic> = {
  sast: {
    label: "SAST · Static application security testing", workflow: "test", sourceId: "src-samm-security-testing-baseline", categoryId: "sast",
    scenarios: [
      ["sast-pull-request", "Can the team catch a risky code change before merge?", "A finding tied to the pull request, file, line and rule.", "Confirm that the changed path was analyzed and that the result is reproducible."],
      ["sast-baseline", "What should we do with findings in an existing repository?", "A dated baseline by repository and severity, with owners for first remediation.", "Check which projects were scanned successfully before comparing counts."],
      ["sast-language-coverage", "Does the scanner cover our languages and generated code?", "A coverage report listing scanned files, exclusions and unsupported languages.", "Confirm exclusions explicitly with the repository owner."],
      ["sast-false-positive", "Is this static finding actionable?", "A reviewed code path and a recorded decision explaining the disposition.", "Check whether the reasoning still holds after the code or rule changes."],
      ["sast-retest", "Did the fix clear the finding while the rule still ran?", "Before-and-after results tied to commits with the same rule enabled.", "Check whether a path, rule or file was excluded in the second scan."],
    ],
  },
  dast: {
    label: "DAST · Dynamic application security testing", workflow: "test", sourceId: "src-samm-security-testing-baseline", categoryId: "dast",
    scenarios: [
      ["dast-authentication", "What does the test cover before and after sign-in?", "Two reports with the test roles and the routes reached in each run.", "Check whether test sessions expired or failed during execution."],
      ["dast-checkout", "Did the running-app test finish the checkout journey?", "A trace of synthetic checkout steps and the build tested.", "Review skipped steps and the paths represented by the test data."],
      ["dast-api-coverage", "Which deployed API routes did the test reach?", "A route coverage report reconciled to the approved API inventory.", "Identify routes absent from the inventory or unsupported by the scanner."],
      ["dast-error-handling", "What error message does a customer see in staging?", "An observed response from a controlled checkout failure on the target build.", "Check which error conditions and routes remain untested."],
      ["dast-retest", "Does the deployed fix change the observed response?", "A before-and-after test record tied to the respective deployed builds.", "Confirm the test reached the same route and exercised the same condition."],
    ],
  },
  iast: {
    label: "IAST · Interactive application security testing", workflow: "test", sourceId: "src-owasp-iast", categoryId: "iast",
    scenarios: [
      ["iast-route", "What code ran during this checkout test?", "An instrumented trace linking the staging test to the handler it exercised.", "Check whether the agent observed all services involved in the request."],
      ["iast-untested-path", "Which branches were missed by the test suite?", "A comparison of observed paths and expected paths for the same run.", "Treat unobserved paths as untested coverage."],
      ["iast-runtime-support", "Can we instrument this runtime and framework?", "A supported-version record and evidence that the agent reported on the pilot build.", "Check support for the exact versions and deployment model."],
      ["iast-retest", "Did the same test exercise the fixed code?", "Two instrumented runs with the relevant path and deployed revision.", "Confirm both traces cover the same test condition."],
    ],
  },
  sca: {
    label: "SCA · Software composition analysis", workflow: "release", sourceId: "src-owasp-dependency-check", categoryId: "sca",
    scenarios: [
      ["sca-direct", "Which declared dependency matches this advisory?", "A finding with package ecosystem, version, advisory and manifest.", "Verify that the matching package and version are the ones resolved at build time."],
      ["sca-transitive", "Which dependency brought this vulnerable package into the build?", "A resolved dependency path leading to the affected package.", "Review dependency paths for each build target or configuration."],
      ["sca-image", "Does the source scan match what shipped in the image?", "The source report and image inventory reconciled against the release record.", "Investigate components present in only one inventory."],
      ["sca-impact", "Does the advisory match apply to our deployed release?", "An advisory match paired with a version-specific impact assessment.", "Record what remains unknown about configuration and reachability."],
      ["sca-rebuild", "Did the rebuilt artifact pick up the expected dependency version?", "A fresh scan tied to the rebuilt artifact digest.", "Verify the rebuilt artifact was promoted to the intended environment."],
    ],
  },
  sbom: {
    label: "SBOM · Software bill of materials", workflow: "release", sourceId: "src-cisa-sbom-faq", categoryId: "sca",
    scenarios: [
      ["sbom-inventory", "What components did this release contain?", "A versioned inventory for the exact release, with component identifiers and relationships.", "Check which dependency and build layers the generator included."],
      ["sbom-digest", "Does the inventory describe the artifact in production?", "A release record linking the inventory and the deployed artifact digest.", "Verify the digest against what the deployment platform reports."],
      ["sbom-diff", "Which components changed between releases?", "A diff of component identifiers and versions from comparable inventories.", "Check for changes in generator configuration or inventory scope."],
      ["sbom-supplier", "Can we rely on the supplier's inventory for this version?", "A supplier inventory with its date, scope and product version.", "Confirm how missing components and proprietary dependencies are documented."],
      ["sbom-fleet", "Which deployed releases contain this component version?", "Inventory matches reconciled to deployments and their owners.", "Report releases whose inventories are missing or stale."],
    ],
  },
  vex: {
    label: "VEX · Vulnerability Exploitability eXchange", workflow: "fix", sourceId: "src-cisa-vex", categoryId: "sca",
    scenarios: [
      ["vex-affected", "What should we do when the release is marked affected?", "A statement tied to the product version and advisory plus a remediation ticket.", "Check whether the affected version is still deployed."],
      ["vex-not-affected", "Does the not-affected justification apply here?", "The statement and justification reviewed against the deployed version and configuration.", "Reassess the justification when deployment conditions change."],
      ["vex-investigation", "Who follows up on a status of under investigation?", "An open case with the stated status, owner and next review date.", "Track the release as unresolved pending a newer assessment."],
      ["vex-fixed", "Does the fixed statement cover the deployed version?", "A fixed statement and deployment record referencing the same release.", "Check older deployments and rollback versions separately."],
      ["vex-conflict", "Which assessment should we use when statements disagree?", "A comparison of authors, timestamps, product versions and justifications.", "Keep the disposition open when the conflict cannot be resolved."],
    ],
  },
  csp: {
    label: "CSP · Content Security Policy", workflow: "protect", sourceId: "src-mdn-csp", categoryId: "client-side-web-security",
    scenarios: [
      ["csp-report-only", "What would the candidate policy flag in checkout?", "Report-only observations for representative checkout traffic.", "Confirm which routes emitted reports and whether the reporting endpoint received them."],
      ["csp-enforcement", "Can we enforce the policy without breaking checkout?", "A staging record of approved customer journeys and blocked unapproved sources.", "Verify enforcement separately on each route in scope."],
      ["csp-new-script", "What needs to change to approve a new checkout script?", "The owner, expected script source, approved policy change and staging test.", "Check the scope added by the policy change and its impact on other pages."],
      ["csp-route-coverage", "Which pages actually enforce the policy?", "A route inventory with the observed enforced and report-only headers.", "Check redirects, alternate storefronts and routes rendered differently."],
      ["csp-exception", "Who owns a temporary policy exception?", "An exception record with an owner, rationale, expiry and validation plan.", "Recheck that the policy was tightened once the exception expired."],
    ],
  },
  sri: {
    label: "SRI · Subresource Integrity", workflow: "protect", sourceId: "src-mdn-sri", categoryId: "client-side-web-security",
    scenarios: [
      ["sri-pin", "Which external checkout resource can we pin?", "A release record identifying the approved file and its expected hash.", "Confirm the resource is stable and cross-origin delivery supports the check."],
      ["sri-reject", "Does the browser reject a changed file in staging?", "A controlled test showing acceptance of the approved file and rejection of changed content.", "Confirm the test used a browser and route in scope."],
      ["sri-update", "How will we update the pin after an approved release?", "A review linking the new file, updated hash and tested checkout build.", "Review both the resource and hash change before promotion."],
      ["sri-dynamic", "How should we handle a third-party script that changes independently?", "A decision record for the affected script and the monitoring or delivery arrangement chosen.", "Validate how the team notices unscheduled changes and responds."],
    ],
  },
  bola: {
    label: "BOLA · Broken Object Level Authorization", workflow: "design", sourceId: "src-owasp-api1-2023", categoryId: "api-security",
    scenarios: [
      ["bola-tenant", "Can a customer see only invoices their tenant owns?", "A synthetic access matrix covering an allowed invoice and a denied invoice.", "Verify the check applies across other routes that return invoices."],
      ["bola-export", "Do downloads and exports enforce invoice access?", "An authorized test record for direct view, download and export with synthetic invoices.", "Review asynchronous export processing and who can retrieve the output."],
      ["bola-writes", "Who can update or delete a record?", "A role and ownership matrix with recorded decisions for each supported operation.", "Check that denied cases leave the synthetic record unchanged."],
      ["bola-sharing", "How does a shared record behave for different roles?", "Expected and observed decisions for owner, invited user and unrelated user.", "Confirm the expected behavior after sharing is revoked."],
      ["bola-role-change", "Did a role or ownership change invalidate prior access?", "Regression results before and after a synthetic permission change.", "Check any session or authorization caching behavior in the scenario."],
    ],
  },
  design: {
    label: "Secure design and developer guidance", workflow: "design", sourceId: "src-owasp-samm-model", categoryId: "threat-modeling",
    scenarios: [
      ["design-data-flow", "What changes when checkout sends data to a new provider?", "A reviewed data-flow diagram, trust boundaries, owners and agreed controls.", "Update the review when data types or integrations change."],
      ["design-session", "What should happen to a session after sign-out or expiry?", "An agreed session policy and test results for the expected transitions.", "Review separately for browser, mobile and federated sessions.", { sourceId: "src-owasp-wstg" }],
      ["design-isolation", "Where must customer isolation be enforced?", "An ownership model and checks for cross-tenant reads and writes with synthetic records.", "Check background jobs, data exports and supporting services."],
      ["design-defaults", "Does a new service inherit the secure baseline?", "A service generated from the current template and a record of required checks.", "Track older services that still require adoption."],
      ["design-champions", "Can engineering teams prevent a recurring finding?", "One reusable coding pattern and a tracked recurrence rate for adopting teams.", "Record changes in test coverage when comparing recurrence.", { sourceId: "src-samm-education-guidance" }],
    ],
  },
  secrets: {
    label: "Secrets detection and response", workflow: "test", sourceId: "src-owasp-secrets-cheat-sheet", categoryId: "secrets-detection",
    scenarios: [
      ["test-secret", "Who owns this exposed credential and how do we close the case?", "A redacted finding, issuer-confirmed revocation and evidence the workload uses its replacement.", "Record sources scanned and review the known exposure window."],
    ],
  },
  behavior: {
    label: "Web, mobile and business-logic testing", workflow: "test", sourceId: "src-owasp-wstg", categoryId: "pentest-program",
    scenarios: [
      ["test-business-logic", "Can someone request and approve the same refund?", "A role-based approval matrix and recorded results from an authorized review.", "Check overrides and exceptions with the product owner."],
      ["test-fuzzing", "How does a parser handle unexpected input?", "A bounded test report with coverage, findings and a reproducible regression result for the fix.", "Record target version, time budget and input coverage."],
      ["test-regression", "Will future builds catch a repeat of the fixed issue?", "A regression check tied to the original finding and a build result.", "Review which contexts the check represents."],
      ["test-injection", "Does user input remain data when the application queries a backend?", "A review of parameterized query handling and defensive tests in staging.", "Review all code paths that build the relevant queries."],
      ["test-xss", "Does the application safely render user-supplied text?", "Results from checking output encoding for the relevant rendering contexts.", "Distinguish the template and browser contexts covered by the checks."],
      ["test-session", "Can customers resume only valid sessions?", "A staging result for sign-out, expiry and privilege transitions.", "Review session behavior across devices and every sign-in method in scope."],
    ],
  },
  mobile: {
    label: "Mobile application security", workflow: "test", sourceId: "src-owasp-masvs-storage",
    scenarios: [
      ["test-mobile", "Does the mobile client leave customer data in logs or backups?", "A version-specific review of storage, logs and backup behavior with synthetic data.", "Record platforms, device versions and builds covered."],
    ],
  },
  supply: {
    label: "Build and software supply chain", workflow: "release", sourceId: "src-nist-ssdf-1-1", categoryId: "software-supply-chain",
    scenarios: [
      ["release-malicious-package", "Should a reported malicious package be admitted to the build?", "A policy decision linked to the exact package and published report.", "An empty report lookup leaves the package's safety unknown.", { sourceId: "src-openssf-malicious-packages" }],
      ["release-pipeline-access", "Which pipeline identities can publish production artifacts?", "A review of permission scopes, credential lifetimes and credential owners.", "Check runners and third-party workflows that can exercise the permissions."],
      ["release-iac", "Do the proposed infrastructure changes match the approved baseline?", "A reviewed infrastructure-as-code plan and exceptions linked to the release.", "Compare the proposed plan with effective configuration after deployment.", { categoryId: "iac-security" }],
      ["release-container", "Did the deployed container image receive the required review?", "A scan and approval tied to the exact promoted digest.", "Confirm which image layers and components the scan covered.", { categoryId: "container-security" }],
    ],
  },
  provenance: {
    label: "Artifact signing and build provenance", workflow: "release", sourceId: "src-slsa-verifying-artifacts-1-2", categoryId: "software-supply-chain",
    scenarios: [
      ["release-signature", "Does the release gate verify the artifact signature?", "Verification tying the digest to a trusted signing identity, including a controlled rejection.", "Review the trust policy and how key or identity changes are handled."],
      ["release-provenance", "Did the approved build produce this exact artifact?", "Verified provenance matching the deployed digest, expected source and builder.", "Review which build expectations are enforced at promotion."],
    ],
  },
  runtime: {
    label: "Runtime application, API and edge protection", workflow: "protect", sourceId: "src-nist-sp800-228-upd1",
    scenarios: [
      ["protect-edge", "Which requests does the WAF or WAAP inspect before they reach the app?", "An architecture diagram, in-scope routes and representative policy decisions.", "Identify bypass routes and origins outside the protected edge.", { categoryId: "waf-waap" }],
      ["protect-api-discovery", "Which undocumented or retired API routes still receive traffic?", "Observed routes and versions reconciled to the inventory and ownership records.", "Review telemetry gaps and verify retirement after migration.", { sourceId: "src-owasp-api9-2023", categoryId: "api-security" }],
      ["protect-bots", "Do bot controls protect inventory without hurting legitimate bookings?", "A controlled trial reporting suspicious holds and successful customer bookings.", "Review false positives and who can adjust the policy.", { sourceId: "src-owasp-api6-2023", categoryId: "waf-waap" }],
      ["protect-browser", "Which scripts does the customer browser load on checkout?", "A dated script inventory, approval records and a reviewed change alert.", "Verify page coverage and whether the system observes or blocks changes.", { sourceId: "src-pci-payment-page-guidance", categoryId: "client-side-web-security" }],
      ["protect-runtime", "What can the runtime control see or prevent inside a service?", "An authorized test identifying the service, observation point and recorded action.", "Separate detection from enforcement and document coverage gaps.", { sourceId: "src-owasp-samm-model", categoryId: "app-runtime" }],
    ],
  },
  remediation: {
    label: "Findings, ownership and remediation", workflow: "fix", sourceId: "src-nist-ssdf-1-1", categoryId: "aspm",
    scenarios: [
      ["fix-aspm", "How does AppSec posture management connect findings to owners?", "A traced issue from ingestion through service ownership and a remediation ticket.", "Record which tools and services lack usable data."],
      ["fix-deduplication", "Are two findings the same issue or related findings with different owners?", "The original observations and an auditable merge or split decision.", "Check that deduplication preserves affected assets and test context."],
      ["fix-reachability", "Does this code path matter in an affected release?", "A release and component match with code or runtime evidence and its scope.", "Treat untested configurations and pathways as unknown."],
      ["fix-ownership", "Who owns the fix when the app and shared library have different owners?", "A named accountable owner, collaborators and a due date.", "Check that accountability follows the issue through handoffs."],
      ["fix-exception", "Who can accept a release exception and for how long?", "A release decision with risk, compensating controls, approver and expiry.", "Review expiry and closure against the actual release."],
      ["fix-verification", "Did the fix reach production and pass the right retest?", "A deployed revision, matching retest result and a regression check.", "Check older supported releases and rollback versions."],
      ["fix-disclosure", "How will the team handle a valid external report?", "A case owner, affected-version assessment, reporter updates and closure record.", "Follow the applicable disclosure timeline and scope.", { categoryId: "vulnerability-disclosure" }],
    ],
  },
};

export const appsecLibraryExamples = Object.entries(appsecExampleTopics).flatMap(([topicId, topic]) =>
  topic.scenarios.map(([id, decision, evidence, limitation, context]) => ({
    id, decision, evidence, limitation, topicId,
    sourceId: context?.sourceId ?? topic.sourceId,
    categoryId: context?.categoryId ?? topic.categoryId,
  })),
);
