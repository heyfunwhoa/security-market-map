/**
 * Education-first buyer decision journeys.
 *
 * A journey walks one buyer question from problem to decision before any vendor appears. It reuses
 * existing catalog records by ID (use cases, categories, seats, frameworks, practice references and
 * ledger sources); it does not create a parallel taxonomy, framework list or source registry.
 *
 * Boundaries:
 * - Vendor-agnostic. No vendor or product names, rankings or recommendations
 *   (lib/buyer-journey.test.ts checks this against the catalog's vendor and product names).
 * - Frameworks name duties, not products. Applicability is always conditional on the reader's scope
 *   and is never a compliance determination. NIST CSF 2.0 links are editorial, as in the registry.
 * - Sources are standards bodies and open projects already in the ledger. `supports` states what the
 *   source is cited for; everything else is the map's editorial interpretation.
 * - Incidents are reached only through the category page's reviewed incident list. Journeys do not
 *   consume incident-patterns-v1 or change research-evidence-v1.
 * - No lead capture. The worksheet runs in the browser and nothing entered is sent or stored.
 */

export type JourneySourceRef = { sourceId: string; supports: string };
export type JourneyLink = { label: string; href: string };

export type JourneyStepId =
  | "problem" | "risk" | "frameworks" | "controls" | "architecture" | "roles"
  | "approaches" | "lifecycle" | "criteria" | "worksheet" | "decision";

export type JourneyStep = {
  id: JourneyStepId;
  title: string;
  /** One sentence, always visible. The rest of the step sits behind disclosure. */
  answer: string;
  detail: string[];
  sources: JourneySourceRef[];
  unknowns: string[];
  links?: JourneyLink[];
};

export type FrameworkApplicability = {
  frameworkId: string;
  /** When the reader should check this framework. Always conditional. */
  appliesIf: string;
  /** What the framework asks for that touches machine credentials, paraphrased. */
  relevance: string;
  csfCategoryIds: string[];
  caution: string;
  /**
   * Whether the requirement-level wording in `relevance` (section or control numbers) has been checked
   * against the publisher's current text. Shown on the page; false keeps the claim visibly open.
   */
  requirementTextVerified: boolean;
};

export type ControlObjective = { id: string; objective: string; proof: string; csfCategoryIds: string[] };

export type ArchitectureNode = { id: string; system: string; holds: string; seatIds: string[] };

export type RoleAssignment = { seatId: string; responsibility: string; decides: string };

export type Approach = {
  id: string;
  label: string;
  /** Existing categories that describe this approach. Empty for process-only approaches. */
  categoryIds: string[];
  useCaseId?: string;
  answers: string;
  doesNotAnswer: string;
  considerWhen: string;
};

export type LifecycleStage = {
  id: "detect" | "verify" | "revoke" | "rotate" | "recover" | "confirm";
  label: string;
  question: string;
  seatIds: string[];
  proof: string;
  stopsTooEarlyWhen: string;
};

export type CriterionKind = "process" | "capability";

export type Criterion = {
  id: string;
  stageId: LifecycleStage["id"];
  question: string;
  evidence: string;
  /** Process gaps can usually be closed with ownership and runbooks; capability gaps may need tooling. */
  kind: CriterionKind;
  /** Categories to study if this capability is missing. Empty for process criteria. */
  categoryIds: string[];
};

export type DecisionId = "improve-process" | "research-further" | "evaluate-category" | "no-purchase";

export type DecisionOption = { id: DecisionId; label: string; fitsWhen: string; record: string; next: string };

export type BuyerJourney = {
  id: string;
  /** The parent use case; the journey is served at /use-cases/<slug>/decide. */
  useCaseId: string;
  categoryId: string;
  title: string;
  question: string;
  audience: string;
  scenario: string;
  status: string;
  editorialDate: string;
  reviewTrigger: string;
  worksheetPath: string;
  steps: JourneyStep[];
  frameworks: FrameworkApplicability[];
  controls: ControlObjective[];
  architecture: ArchitectureNode[];
  roles: RoleAssignment[];
  approaches: Approach[];
  lifecycle: LifecycleStage[];
  criteria: Criterion[];
  decisions: DecisionOption[];
};

const ATLAS = "https://secrets.kristenaing.com";

export const exposedMachineCredentials: BuyerJourney = {
  id: "exposed-machine-credentials",
  useCaseId: "uc-detect",
  categoryId: "secrets-detection",
  title: "Exposed machine credentials: a buyer decision guide",
  question: "We already scan our repositories. What else do we need to understand about exposed machine credentials?",
  audience: "Security, platform, identity and GRC leads deciding whether their current process is enough before talking to any vendor.",
  scenario:
    "Fictional scenario: a deployment credential appears in a CI/CD job log. The development team sees the scanner finding. The identity administrator controls the issuer, and the platform team runs the workload that uses the credential. Nobody yet knows whether the credential still works, what it can access, whether other copies exist, or whether the workload would pick up a replacement. Never use a live credential to practice this.",
  status: "Draft for review. The steps are the map’s editorial interpretation of the cited sources. On 2026-12-12 the cited NIST, OWASP and SPIFFE sources were re-opened and checked. The PCI DSS, SOC 2 and ISO/IEC 27001 texts were not: they are licensed or could not be reached. Technical, UX and owner review are pending.",
  editorialDate: "2026-12-11",
  reviewTrigger: "Review by June 11, 2027, or sooner if a cited source publishes a new version.",
  worksheetPath: "/worksheets/exposed-machine-credentials.csv",
  steps: [
    {
      id: "problem",
      title: "The problem and its technical context",
      answer: "A scanner tells you a credential was exposed. It does not tell you whether the credential still works, who can turn it off, or what breaks when they do.",
      detail: [
        "Machine credentials (API keys, tokens, service-account passwords, deploy keys, certificates) let software authenticate to other software. They appear in code, commit history, CI/CD logs, container images, tickets, chat and documentation.",
        "Repository scanning covers one of those places. A complete response also has to establish validity, ownership, the issuer that can revoke it, the workloads that depend on it, and evidence that both the exposure and the service are back under control.",
        "Detection, issuance, storage and workload health usually belong to different teams and different systems. The gap a scanner leaves is often a handoff between teams rather than a missing feature.",
      ],
      sources: [
        { sourceId: "src-owasp-secrets-cheat-sheet", supports: "Secrets have a lifecycle (creation, distribution, rotation, revocation, expiration) that extends beyond finding an exposed value." },
        { sourceId: "src-owasp-nhi", supports: "Secret leakage is one of several machine-identity risks, alongside improper offboarding, overprivilege and long-lived secrets." },
      ],
      unknowns: [
        "Which of your locations are scanned today, and how far back in history.",
        "How many of your machine credentials have a recorded owner.",
      ],
      links: [{ label: "Secrets detection use case", href: "/use-cases/secrets-detection" }],
    },
    {
      id: "risk",
      title: "Business risk and impact",
      answer: "The risk is the access the credential grants for as long as it stays valid, plus the outage you cause if you revoke it without a plan.",
      detail: [
        "Impact depends on what the credential can reach (data, infrastructure, payment or customer systems), how long it was exposed, and whether anyone used it. A credential with broad permissions that never expires is the worst case.",
        "Response itself carries risk. Revoking a credential that a production job depends on can cause an outage, so teams delay. Delay extends the window in which an exposed credential still works.",
        "Unclear ownership multiplies both risks. If nobody can name the issuer administrator or the workload owner, the finding waits in a queue while the credential remains valid.",
      ],
      sources: [
        { sourceId: "src-owasp-nhi-2025", supports: "OWASP lists ten machine-identity risks for 2025, numbered NHI1 to NHI10, including secret leakage and long-lived secrets." },
        { sourceId: "src-nist-sp800-61r3", supports: "Incident response is part of cybersecurity risk management: preparing for incidents and improving detection, response and recovery." },
      ],
      unknowns: [
        "Whether an exposed credential was used. That depends on what your logs cover for the exposure window.",
        "Your cost of downtime for the affected workload. This guide makes no estimate.",
      ],
      links: [{ label: "Reviewed public incidents involving exposed credentials", href: "/categories/secrets-detection#category-incidents" }],
    },
    {
      id: "frameworks",
      title: "Compliance frameworks and when they apply",
      answer: "Several frameworks ask you to manage credentials and respond to incidents, but none requires a particular product, and whether one applies depends on your scope.",
      detail: [
        "Use this step to decide which control owner to involve. It is not a compliance determination. Confirm scope and the exact requirement text with your GRC owner or assessor.",
        "Framework-to-NIST CSF 2.0 links come from the map’s framework registry. They are editorial and coarse, not an official NIST mapping.",
      ],
      sources: [
        { sourceId: "src-fw-nist-csf-2", supports: "NIST CSF 2.0 defines the Core Functions and Categories used as the shared control vocabulary here." },
        { sourceId: "src-owasp-nhi-2025", supports: "The OWASP NHI Top 10 (2025) is a list of ten risks for machine identities." },
        { sourceId: "src-pci-dss-summary-v321-v40", supports: "PCI DSS v4.0 added 8.6.1–8.6.3 for system and application accounts and 7.2.5–7.2.5.1 for their access privileges, as best practices until 31 March 2025." },
        { sourceId: "src-pci-dss-4-0-1-announcement", supports: "v4.0.1 added or deleted no requirements and kept the 31 March 2025 effective date." },
        { sourceId: "src-aicpa-tsc-2017-rev-2022", supports: "The AICPA Trust Services Criteria are control criteria for evaluating and reporting on controls over security, availability, processing integrity, confidentiality or privacy." },
        { sourceId: "src-aicpa-tsc-2027-exposure-drafts", supports: "The Trust Services Criteria are used in SOC 2 examinations. Revised 2027 criteria were proposed for public comment in November 2026." },
        { sourceId: "src-fw-iso-27001-2022", supports: "ISO/IEC 27001:2022 (edition 3, with Amendment 1:2024) sets requirements for an information security management system." },
      ],
      unknowns: [
        "Which frameworks are in scope for your organization. This guide cannot determine that.",
        "PCI DSS 8.6 was checked on 2026-12-12 against PCI SSC’s summary of changes. The licensed standard text was not read.",
        "The SOC 2 criteria text and the ISO/IEC 27001 control text were not checked. Both are behind the publisher’s account or terms of use.",
      ],
      links: [{ label: "Compliance framework registry", href: "/standards/frameworks" }],
    },
    {
      id: "controls",
      title: "Security control objectives",
      answer: "Five control objectives matter: know the credential, limit what it can do, find exposure, contain it at the issuer, and restore the service with proof.",
      detail: [
        "Write objectives as outcomes you can prove, not as products you own. Each one below names the evidence that would show it is met.",
        "The CSF 2.0 Categories next to each objective show where it usually sits in a control library. They are editorial links.",
      ],
      sources: [
        { sourceId: "src-fw-nist-csf-2", supports: "CSF 2.0 Categories such as PR.AA (identity management, authentication and access control), DE.CM (continuous monitoring), RS.MI (incident mitigation) and RC.RP (incident recovery plan execution)." },
        { sourceId: "src-owasp-secrets-cheat-sheet", supports: "Lifecycle practices including rotation and revocation of secrets." },
      ],
      unknowns: ["Whether your current control library already states these objectives, and who owns each one."],
    },
    {
      id: "architecture",
      title: "Architecture and technical workflow",
      answer: "Follow the credential through five systems: where it is issued, where it is stored, where it is used, where it leaked, and where its use is logged.",
      detail: [
        "The issuer (a cloud IAM service, SaaS admin console, database or certificate authority) is usually the only place that can make an exposed credential stop working. Deleting the leaked copy does not. Some credentials, such as signed tokens, cannot be revoked one by one and stay valid until they expire or their signing key is rotated.",
        "A secrets manager may store and deliver the credential, and some can rotate it for supported targets. A new version in the vault does not prove the issuer retired the old one.",
        "Workloads that consume the credential must pick up the replacement. Batch jobs, scheduled tasks and other environments are easy to miss.",
        "Where a workload can use short-lived, federated identity instead of a stored secret, there is no long-lived value to leak. This is a design change, not an incident step.",
      ],
      sources: [
        { sourceId: "src-owasp-secrets-cheat-sheet", supports: "Guidance on storing, delivering, rotating and revoking secrets. A time limit set in a secrets manager expires only the vault’s lease unless the target service enforces it or the manager revokes the credential." },
        { sourceId: "src-wim-spiffe-overview", supports: "SPIFFE defines short-lived cryptographic identity documents (SVIDs) that workloads can use to authenticate instead of a password or API key." },
      ],
      unknowns: [
        "Whether you have an inventory that links each credential to its issuer and its consumers.",
        "Which of your workloads could move to federated identity, and at what migration cost.",
      ],
      links: [{ label: "Secretless workload access use case", href: "/use-cases/secretless-workload-access" }],
    },
    {
      id: "roles",
      title: "Responsible teams and personas",
      answer: "Several teams each own one part of the response: AppSec owns the finding, the issuer administrator owns revocation, the workload owner owns recovery, and the SOC owns the usage review.",
      detail: [
        "The person who finds or leaked the credential usually has no authority to revoke it. Name owners before an incident, not during one.",
        "Budget for the gap may sit with AppSec, identity, platform or a machine-identity program. Ask; it is often undecided.",
      ],
      sources: [
        { sourceId: "src-nist-sp800-61r3", supports: "Incident response depends on many internal and external parties, not only the incident response team. Roles differ between organizations and between incidents." },
      ],
      unknowns: [
        "The role split above is the map’s editorial model, not a quotation from the source. Your organization may divide these duties differently.",
        "Who in your organization is accountable for machine identities that have no recorded owner.",
      ],
    },
    {
      id: "approaches",
      title: "Existing tools, product categories and alternatives",
      answer: "Start with what you have. Each category below answers a different question, and none of them alone closes an exposure.",
      detail: [
        "Categories overlap and a single product may span several. Do not assume coverage or feature parity from a category label. Check documented capabilities and Unknowns on the category pages.",
        "Product lists on the linked pages are unranked candidates. Visiting them does not register interest with anyone.",
      ],
      sources: [
        { sourceId: "src-owasp-nhi-2025", supports: "OWASP's machine-identity risks include secret leakage, overprivileged identities, long-lived secrets and improper offboarding." },
      ],
      unknowns: ["Whether a tool you already own has an unused capability that covers a gap. Check with its administrator."],
    },
    {
      id: "lifecycle",
      title: "Detection, revocation, rotation, recovery and verification",
      answer: "Revocation and recovery are two separate proofs: the old credential no longer authenticates, and the workload runs normally on the replacement.",
      detail: [
        "Stop when both proofs exist and the usage review is recorded with its coverage limits. Closing the scanner alert is not the end.",
        "An emergency may justify revoking first and accepting an outage. Otherwise, a planned overlap lets consumers move to the replacement before the old credential is retired. Agree who ends the overlap and when.",
        "Keep the credential value out of tickets, chat and evidence. Record a stable identifier instead.",
      ],
      sources: [
        { sourceId: "src-owasp-secrets-cheat-sheet", supports: "Rotation and revocation are distinct lifecycle activities." },
        { sourceId: "src-nist-sp800-61r3", supports: "Detect, Respond and Recover are the incident response itself. Lessons learned from every activity feed continuous improvement." },
      ],
      unknowns: [
        "Whether your issuers record revocation in a way you can export as evidence.",
        "Whether your logs cover the whole exposure window.",
      ],
      links: [
        { label: "Rotation and revocation reference (Secret Scanning Atlas)", href: `${ATLAS}/rotation` },
        { label: "How scanners verify credentials (Secret Scanning Atlas)", href: `${ATLAS}/verification` },
      ],
    },
    {
      id: "criteria",
      title: "Evaluation criteria and supporting evidence",
      answer: "Judge your current process and any alternative against the same criteria, and ask for evidence you can inspect rather than claims.",
      detail: [
        "Process criteria can usually be met with ownership, runbooks and practice. Capability criteria may need tooling. The worksheet keeps them apart so a process gap is not mistaken for a buying need.",
        "Test with a synthetic exposure and an inert identifier. Agree the success criteria before running it, and run the current process first.",
      ],
      sources: [
        { sourceId: "src-owasp-secrets-cheat-sheet", supports: "Practices for detecting, rotating and revoking secrets that the criteria are drawn from." },
      ],
      unknowns: ["Your target times. This guide gives no benchmarks; set your own and record why."],
    },
    {
      id: "worksheet",
      title: "Buyer evaluation worksheet",
      answer: "Rate each criterion for your current process, note your evidence, and download the result. Nothing you enter leaves this browser.",
      detail: [
        "The worksheet is not saved. Download it before closing the page.",
        "A blank CSV with the same criteria is available for spreadsheets or workshops.",
      ],
      sources: [],
      unknowns: [],
    },
    {
      id: "decision",
      title: "Make a decision",
      answer: "There are four legitimate outcomes, and two of them involve buying nothing.",
      detail: [
        "The worksheet can suggest a starting point from your answers. You decide; the suggestion is a prompt, not a recommendation.",
        "Record the decision, its owner and what would make you revisit it. A no-purchase decision with a named risk owner is a complete outcome.",
      ],
      sources: [],
      unknowns: [],
    },
  ],
  frameworks: [
    {
      frameworkId: "nist-csf-2",
      appliesIf: "Your organization uses CSF 2.0 as its control vocabulary or reports to leadership against it. It is voluntary.",
      relevance: "PR.AA-01 says identities and credentials for authorized users, services and hardware are managed. DE.CM, RS.MI and RC.RP cover continuous monitoring, incident mitigation and incident recovery plan execution.",
      csfCategoryIds: ["PR.AA", "DE.CM", "RS.MI", "RC.RP"],
      caution: "Outcome-based, not a checklist. Using it does not certify anything.",
      requirementTextVerified: true,
    },
    {
      frameworkId: "owasp-nhi-top-10",
      appliesIf: "You want a machine-identity risk list to structure your review. It is voluntary guidance.",
      relevance: "Names secret leakage, improper offboarding, overprivileged machine identities and long-lived secrets among ten machine-identity risks.",
      csfCategoryIds: ["PR.AA", "ID.AM"],
      caution: "A risk awareness list, not a control standard or audit criterion.",
      requirementTextVerified: true,
    },
    {
      frameworkId: "pci-dss",
      appliesIf: "The credential can reach systems that store, process or transmit payment card data, or affect their security.",
      relevance: "Requirement 8.6 covers system and application accounts: 8.6.1 and 8.6.2 manage those usable for interactive login and forbid hard-coding their passwords in files or scripts, and 8.6.3 protects passwords for any of them. Requirements 7.2.5 and 7.2.5.1 cover their access privileges. These have been in effect since 31 March 2025.",
      csfCategoryIds: ["PR.AA", "PR.DS"],
      caution: "Checked against PCI SSC’s summary of changes, not the licensed standard text. Confirm your assessment scope and the exact wording with your assessor.",
      requirementTextVerified: false,
    },
    {
      frameworkId: "soc-2",
      appliesIf: "You provide a service whose customers rely on a SOC 2 report, and the credential reaches in-scope systems.",
      relevance: "A SOC 2 report evaluates the controls you describe against the AICPA Trust Services Criteria for security and any other categories in scope. Whether those controls cover machine credentials depends on your system description.",
      csfCategoryIds: ["PR.AA", "RS.MA"],
      caution: "An attestation on your described controls. It does not prescribe tools. The criteria text was not checked for this guide, and the AICPA proposed revised 2027 criteria in November 2026. Ask your auditor which version applies.",
      requirementTextVerified: false,
    },
    {
      frameworkId: "iso-27001",
      appliesIf: "You maintain or are pursuing an ISO/IEC 27001 certified ISMS that covers the affected systems.",
      relevance: "The standard sets requirements for an information security management system, including a risk management process. Controls for machine credentials are chosen through that process and recorded in your Statement of Applicability.",
      csfCategoryIds: ["PR.AA", "GV.PO"],
      caution: "The standard is copyrighted, and its control text was not checked for this guide. The current edition is 2022, with Amendment 1 (2024). Check the licensed text with your ISMS owner.",
      requirementTextVerified: false,
    },
    {
      frameworkId: "nist-800-53",
      appliesIf: "You operate federal systems or a program built on SP 800-53 baselines, such as FedRAMP.",
      relevance: "IA-5 (Authenticator Management) covers authenticators issued to services and devices, and procedures for compromised and revoked authenticators. AC-2 (Account Management) lists service accounts among account types. Incident response controls also apply.",
      csfCategoryIds: ["PR.AA", "RS.MA"],
      caution: "Checked against Rev. 5.2.0. Applicable controls depend on your baseline and tailoring.",
      requirementTextVerified: true,
    },
  ],
  controls: [
    { id: "know", objective: "Every machine credential has a known issuer, owner, purpose and consumers.", proof: "An inventory record links the credential’s stable identifier to its issuer, accountable owner and dependent workloads.", csfCategoryIds: ["ID.AM", "PR.AA"] },
    { id: "limit", objective: "Each credential grants only the access its workload needs, for no longer than needed.", proof: "Current permissions and lifetime are recorded and reviewed; long-lived credentials have a documented reason.", csfCategoryIds: ["PR.AA"] },
    { id: "find", objective: "Exposure is detected in the places credentials actually appear, and routed to an owner.", proof: "A list of monitored locations, and a test finding that reached a named owner.", csfCategoryIds: ["DE.CM", "DE.AE"] },
    { id: "contain", objective: "An exposed credential is invalidated at its issuer by someone with authority to do so.", proof: "An issuer-side record shows the old credential can no longer authenticate.", csfCategoryIds: ["RS.MI", "RS.MA"] },
    { id: "restore", objective: "Dependent workloads run normally on a replacement, and use during exposure is reviewed.", proof: "Workload health on the replacement, plus a usage review that states its log coverage and gaps.", csfCategoryIds: ["RC.RP", "RS.AN"] },
  ],
  architecture: [
    { id: "issuer", system: "Issuer", holds: "Creates the credential and is the only place that can invalidate it: a cloud IAM service, SaaS admin console, database or certificate authority.", seatIds: ["identity-security", "cloud-sec"] },
    { id: "store", system: "Storage and delivery", holds: "Secrets manager, CI/CD variables or configuration that hands the credential to workloads.", seatIds: ["platform-security", "platform"] },
    { id: "consumers", system: "Consuming workloads", holds: "Services, pipelines and scheduled jobs that authenticate with the credential and must switch to a replacement.", seatIds: ["platform", "engineering-manager"] },
    { id: "exposure", system: "Exposure location", holds: "Where the value leaked: repository, commit history, CI/CD log, image, ticket or chat.", seatIds: ["appsec", "developer"] },
    { id: "logs", system: "Activity logs", holds: "Issuer and target-system logs that show whether and how the credential was used during the exposure window.", seatIds: ["soc-lead", "incident-response"] },
  ],
  roles: [
    { seatId: "appsec", responsibility: "Triages the finding, attributes it to a service and opens the case.", decides: "Whether the finding is real and who it routes to." },
    { seatId: "identity-security", responsibility: "Administers the issuer and invalidates the credential.", decides: "How and when the credential is revoked or expired." },
    { seatId: "platform-security", responsibility: "Runs storage and delivery, and moves consumers to a replacement.", decides: "Whether a planned overlap is safe and how the replacement is delivered." },
    { seatId: "soc-lead", responsibility: "Reviews usage during the exposure window and escalates suspected misuse.", decides: "Whether the event becomes an incident investigation." },
    { seatId: "grc-owner", responsibility: "Maps the response to control objectives and keeps evidence for assessors.", decides: "Which frameworks are in scope and what evidence is retained." },
    { seatId: "ciso", responsibility: "Accepts residual risk and funds any gap that needs investment.", decides: "Whether to improve process, evaluate a category or accept the risk." },
  ],
  approaches: [
    { id: "process", label: "Improve the current process", categoryIds: [], answers: "Who owns each credential, who can revoke it, and what the runbook says to do.", doesNotAnswer: "Where unscanned copies exist, or whether a credential is still valid.", considerWhen: "Findings are detected but stall at ownership or authority to revoke." },
    { id: "detection", label: "Secrets detection and remediation", categoryIds: ["secrets-detection"], useCaseId: "uc-detect", answers: "Where credentials are exposed and, for some credential types, whether they are still valid.", doesNotAnswer: "Whether the issuer has invalidated the credential, or whether the workload recovered.", considerWhen: "Important locations such as CI/CD logs, tickets or chat are not monitored." },
    { id: "vaulting", label: "Secrets management and short-lived credentials", categoryIds: ["secrets-management"], useCaseId: "uc-vault", answers: "How credentials are stored, delivered and, for supported targets, rotated.", doesNotAnswer: "Where copies leaked outside the vault.", considerWhen: "Rotation breaks workloads, or credentials live in code and configuration." },
    { id: "nhi", label: "Machine identity governance", categoryIds: ["nhi"], useCaseId: "uc-nhi", answers: "Which machine identities exist, who owns them, and when they should be retired.", doesNotAnswer: "Real-time exposure detection, unless documented separately.", considerWhen: "Many credentials have no owner, or nobody can say what a credential is for." },
    { id: "federation", label: "Secretless workload access", categoryIds: ["wim"], useCaseId: "uc-wim", answers: "How a workload can authenticate with short-lived, federated identity instead of a stored secret.", doesNotAnswer: "What to do about credentials that are already exposed.", considerWhen: "The same long-lived credentials keep leaking, and the platforms involved support federation." },
    { id: "investigation", label: "Security monitoring and investigation", categoryIds: ["siem"], answers: "Whether the credential was used during the exposure window, within log coverage.", doesNotAnswer: "How to revoke or replace the credential.", considerWhen: "You cannot currently review issuer or target-system logs for a given credential." },
  ],
  lifecycle: [
    { id: "detect", label: "Detect", question: "Where did the credential appear, and since when?", seatIds: ["appsec"], proof: "Exposure location, first-seen time and a stable identifier. Never the value itself.", stopsTooEarlyWhen: "The leaked copy is deleted and the alert closed while the credential still works." },
    { id: "verify", label: "Verify", question: "Is the credential still valid, and what can it access?", seatIds: ["appsec", "identity-security"], proof: "Validity status from the issuer or a safe check, plus its permissions.", stopsTooEarlyWhen: "Validity is assumed from a pattern match, or tested in a way that itself uses the credential." },
    { id: "revoke", label: "Revoke", question: "Who has authority to invalidate it, and has it been invalidated?", seatIds: ["identity-security"], proof: "An issuer-side record that the old credential can no longer authenticate.", stopsTooEarlyWhen: "A new version is stored in the vault but the issuer still accepts the old credential." },
    { id: "rotate", label: "Rotate", question: "Does every consumer have a replacement credential?", seatIds: ["platform-security", "platform"], proof: "The replacement is issued with the intended permissions and delivered to every consumer.", stopsTooEarlyWhen: "The main service is updated but a batch job or another environment still holds the old value." },
    { id: "recover", label: "Recover", question: "Is each dependent workload healthy on the replacement?", seatIds: ["platform", "engineering-manager"], proof: "Normal operation of every consumer after cutover, including scheduled jobs.", stopsTooEarlyWhen: "The first health check passes before scheduled jobs have run." },
    { id: "confirm", label: "Confirm closure", question: "Was the credential used during exposure, and what remains unknown?", seatIds: ["soc-lead", "incident-response"], proof: "A usage review that states the window, the log coverage and any gaps, plus a closed case record.", stopsTooEarlyWhen: "Missing logs are treated as evidence that nothing happened." },
  ],
  criteria: [
    { id: "coverage", stageId: "detect", question: "Do we monitor every place our machine credentials actually appear, not only repositories?", evidence: "A list of monitored locations (repos and history, CI/CD logs, images, tickets, chat) with the date of the last successful scan.", kind: "capability", categoryIds: ["secrets-detection"] },
    { id: "routing", stageId: "detect", question: "Does a finding reach a named owner within the time we agreed?", evidence: "A synthetic finding’s path from alert to an accountable person, with timestamps.", kind: "process", categoryIds: [] },
    { id: "validity", stageId: "verify", question: "Can we tell whether a found credential is still valid, without unsafe use?", evidence: "How validity is checked for your most common credential types, and which types cannot be checked.", kind: "capability", categoryIds: ["secrets-detection"] },
    { id: "authority", stageId: "revoke", question: "Is it documented who can revoke each credential at its issuer, including out of hours?", evidence: "An ownership record per issuer with a named administrator and an emergency path.", kind: "process", categoryIds: [] },
    { id: "revocation-proof", stageId: "revoke", question: "Can we produce issuer-side evidence that the old credential no longer authenticates?", evidence: "An exportable issuer record or audit event for a test revocation.", kind: "process", categoryIds: [] },
    { id: "dependencies", stageId: "rotate", question: "Can we list every workload that uses a given credential before we change it?", evidence: "A dependency record or inventory query for one credential, checked against reality.", kind: "capability", categoryIds: ["nhi", "secrets-management"] },
    { id: "delivery", stageId: "rotate", question: "Can a replacement reach every consumer without a code change or outage?", evidence: "A test rotation in a non-production environment with consumer pickup times.", kind: "capability", categoryIds: ["secrets-management"] },
    { id: "recovery-proof", stageId: "recover", question: "Do we confirm each dependent workload, including scheduled jobs, runs on the replacement?", evidence: "Health evidence for every consumer after cutover, recorded in the case.", kind: "process", categoryIds: [] },
    { id: "usage-review", stageId: "confirm", question: "Can we review how the credential was used during the exposure window?", evidence: "Which issuer and target logs exist, how long they are retained, and one completed review.", kind: "capability", categoryIds: ["siem"] },
    { id: "case-record", stageId: "confirm", question: "Does the case record hold the evidence and the remaining unknowns, without the credential value?", evidence: "A closed sample case with revocation proof, recovery proof, usage review and stated gaps.", kind: "process", categoryIds: [] },
    { id: "prevention", stageId: "confirm", question: "Do we decide whether this credential needs to exist as a long-lived secret at all?", evidence: "A recorded decision for the affected workload: keep with a shorter lifetime, move to federation, or retire.", kind: "capability", categoryIds: ["wim", "nhi"] },
  ],
  decisions: [
    { id: "improve-process", label: "Improve the existing process", fitsWhen: "Gaps are about ownership, authority, runbooks or evidence, and your current tools can support the fix.", record: "The process changes, their owners and a date to rerun the synthetic exercise.", next: "Assign owners, update the runbook and rerun the exercise." },
    { id: "research-further", label: "Research further", fitsWhen: "Too many criteria are unknown to judge. Finding out is the next step.", record: "Each unknown, who will find out, and by when.", next: "Resolve the unknowns, then return to this worksheet." },
    { id: "evaluate-category", label: "Evaluate a product category", fitsWhen: "A capability gap remains after process fixes, and it maps to a category below.", record: "The specific capability gap, the category, and the criteria an evaluation must meet.", next: "Study the category page and run your own evaluation on your criteria. Talking to vendors is optional and on your terms." },
    { id: "no-purchase", label: "No purchase", fitsWhen: "The current process meets your criteria, or the remaining risk is accepted.", record: "Who accepted any residual risk, and what would make you revisit the decision.", next: "Keep the evidence and set a review date." },
  ],
};

export const buyerJourneys: BuyerJourney[] = [exposedMachineCredentials];

export function journeyForUseCase(useCaseId: string): BuyerJourney | undefined {
  return buyerJourneys.find((journey) => journey.useCaseId === useCaseId);
}
