import type { Distinction, GlossaryTerm, Scenario } from "../schema";

import { appsecTerms } from "./appsec-terms";

export const glossary: GlossaryTerm[] = [
  ...appsecTerms,
  {
    id: "identity",
    term: "Identity",
    definition:
      "The record of a person, workload, or agent that can be granted access. It is not the password, key, or token.",
    categoryId: "workforce-identity",
    relatedTermIds: ["secret", "entitlement"],
  },
  {
    id: "secret",
    term: "Secret",
    definition:
      "Credential material: a password, API key, token, or private key. A secret can be stolen without anyone understanding which identity it belonged to.",
    categoryId: "secrets-detection",
    relatedTermIds: ["identity", "nhi"],
  },
  {
    id: "entitlement",
    term: "Entitlement",
    definition:
      "What an identity is allowed to do on a resource. Effective access can be wider than the role name suggests.",
    categoryId: "ciem",
    relatedTermIds: ["identity", "jit"],
  },
  {
    id: "nhi",
    term: "Non-human identity",
    definition:
      "A service account, service principal, CI job, app, container, API, or bot. It needs an owner and a lifecycle. A key is only one way it authenticates.",
    categoryId: "nhi",
    relatedTermIds: ["secret", "workload-identity"],
  },
  {
    id: "workload-identity",
    term: "Workload identity",
    definition:
      "An identity assigned to software so it can authenticate to other services. In Entra, Microsoft describes workload identities as applications, service principals, and managed identities.",
    categoryId: "nhi",
    relatedTermIds: ["nhi", "federation"],
  },
  {
    id: "federation",
    term: "Workload identity federation",
    definition:
      "The workload proves who it is with a short-lived assertion from a platform it already runs on, instead of storing a long-lived secret for that hop.",
    categoryId: "wim",
    relatedTermIds: ["workload-identity", "dynamic-secret", "wim"],
  },
  {
    id: "wim",
    term: "Workload identity management (WIM)",
    definition:
      "Issuing, attesting, and authorizing identities for running software so it can reach other services without a stored secret. Workload identity and access management (WIAM) is related market language for the identity and access-policy job. NHI governance decides who owns the identity.",
    categoryId: "wim",
    relatedTermIds: [
      "workload-identity",
      "federation",
      "workload-attestation",
      "nhi",
    ],
  },
  {
    id: "workload-attestation",
    term: "Workload attestation",
    definition:
      "Checking runtime facts about a workload, such as the node, cloud instance metadata, or Kubernetes service account, before issuing it an identity. The workload proves what it is, not what it was told.",
    categoryId: "wim",
    relatedTermIds: ["wim", "federation"],
  },
  {
    id: "epp",
    term: "Endpoint protection platform (EPP)",
    definition:
      "A suite that protects laptops and servers by enforcing security policies on the device. It can check an installer as it arrives, block it from running or quarantine it. The prevention verdict records what the control decided. Modern suites can also include EDR.",
    categoryId: "endpoint-security",
    relatedTermIds: ["edr", "ecp"],
  },
  {
    id: "edr",
    term: "Endpoint detection and response (EDR)",
    definition:
      "A security capability that records and analyzes device activity, including which programs ran, which files changed and where the device connected. An analyst uses that history to investigate an alert and can isolate a host if authorized. Event retention and access to original files are separate evaluation questions.",
    categoryId: "endpoint-security",
    relatedTermIds: ["epp", "xdr", "itdr"],
  },
  {
    id: "ecp",
    term: "Endpoint control and prevention (ECP)",
    definition:
      "Software Analyst Cyber Research (SACR) uses ECP for controls that observe and govern what people and software agents can do inside browsers, developer tools and AI assistants on a device. A buyer might ask whether a coding assistant can be stopped before it sends source code to an unapproved service.",
    categoryId: "endpoint-control",
    relatedTermIds: ["edr", "ai-edr", "ecpp"],
  },
  {
    id: "ai-edr",
    term: "Agent runtime visibility (AI-EDR)",
    definition:
      "SACR uses this label for monitoring an artificial intelligence agent while it works. Investigators trace which tools the agent called, what data it accessed and in what order. It applies the idea of endpoint detection and response to an agent’s actions.",
    categoryId: "endpoint-control",
    relatedTermIds: ["ecp", "edr", "aisoc"],
  },
  {
    id: "ecpp",
    term: "Endpoint control and prevention platform (ECPP)",
    definition:
      "SACR uses ECPP for a platform that combines several endpoint controls, such as observing agent activity and enforcing a policy inside an application. Ask the provider to demonstrate which controls work together.",
    categoryId: "endpoint-control",
    relatedTermIds: ["ecp", "ai-edr", "epp"],
  },
  {
    id: "ndr",
    term: "Network detection and response (NDR)",
    definition:
      "A security capability that analyzes network traffic to detect suspicious connections and help a team investigate or contain them. If an installer ran, which destinations did the laptop contact and did other devices reach them too?",
    categoryId: "ndr",
    relatedTermIds: ["edr", "xdr"],
  },
  {
    id: "cdr",
    term: "Cloud detection and response (CDR)",
    definition:
      "A security capability that detects and helps teams respond to suspicious activity in running cloud environments, such as unexpected access by a workload. An investigator can ask whether a workload used an API or accessed data after the suspicious activity on a laptop.",
    categoryId: "cloud-detection",
    relatedTermIds: ["edr", "itdr", "xdr"],
  },
  {
    id: "xdr",
    term: "Extended detection and response (XDR)",
    definition:
      "A platform capability that connects signals from endpoints, identity and other security tools so analysts can investigate and respond to a single incident. Ask whether the analyst can follow one event from email to a laptop to a sign-in, and which integrations provide the evidence.",
    categoryId: "xdr",
    relatedTermIds: ["edr", "itdr", "cdr", "ndr"],
  },
  {
    id: "sdpp",
    term: "Security data pipeline platform (SDPP)",
    definition:
      "A platform that collects security events, puts them in a consistent format, filters them and sends them to tools that store or analyze them. If an analyst cannot find an event, which fields and records reached the destination?",
    categoryId: "security-data-pipelines",
    relatedTermIds: ["siem", "xdr"],
  },
  {
    id: "siem",
    term: "Security information and event management (SIEM)",
    definition:
      "A system that collects and searches logs from multiple sources and connects related events to detect suspicious activity. An analyst can look up what a device and account did during the same time window.",
    categoryId: "siem",
    relatedTermIds: ["sdpp", "xdr", "soar"],
  },
  {
    id: "soar",
    term: "Security orchestration, automation and response (SOAR)",
    definition:
      "Software that coordinates security tools and automates the steps in a response plan, often called a playbook. A playbook might open a case, request approval and tell the endpoint tool to isolate a device.",
    categoryId: "soar",
    relatedTermIds: ["siem", "edr", "mdr"],
  },
  {
    id: "aisoc",
    term: "AI-driven security operations center (AISOC)",
    definition:
      "A security operations center that uses artificial intelligence to triage alerts and help analysts investigate and respond to incidents. Ask which triage or investigation steps the system can perform, what evidence it presents and who authorizes containment.",
    categoryId: "ai-soc-investigation",
    relatedTermIds: ["soar", "mdr", "ai-edr"],
  },
  {
    id: "mdr",
    term: "Managed detection and response (MDR)",
    definition:
      "A service in which an external team monitors for threats, investigates alerts and takes the response actions agreed with the customer. If an alert arrives overnight, who investigates, calls the customer and has permission to isolate the laptop?",
    categoryId: "mdr",
    relatedTermIds: ["edr", "xdr", "soar"],
  },
  {
    id: "ispm",
    term: "Identity security posture management (ISPM)",
    definition:
      "Continuous assessment of identity systems for misconfiguration, missing MFA, dormant or orphaned accounts, and hidden admin paths. It finds weaknesses before abuse. In this map it is the posture half of the ITDR category; detection is the other half.",
    categoryId: "itdr",
    relatedTermIds: ["identity", "entitlement"],
  },
  {
    id: "dynamic-secret",
    term: "Dynamic secret",
    definition:
      "A credential that is created when something reads it and is revoked when the lease ends. It is not a static password sitting in a key-value store.",
    categoryId: "secrets-management",
    relatedTermIds: ["secret", "vault"],
  },
  {
    id: "vault",
    term: "Vault",
    definition:
      "A secrets manager that stores or mints credentials. It answers where the secret lives. It does not, by itself, decide the business entitlement or run an access review.",
    categoryId: "secrets-management",
    relatedTermIds: ["dynamic-secret", "secret"],
  },
  {
    id: "revoke",
    term: "Revoke",
    definition:
      "Invalidate a credential so it no longer authenticates. Revoking ends the exposure right away and does not create a replacement, so anything still using the credential breaks.",
    categoryId: "secrets-detection",
    relatedTermIds: ["secret", "rotate", "remediation"],
  },
  {
    id: "rotate",
    term: "Rotate",
    definition:
      "Replace a credential with a new one, move everything that used the old one over, then revoke the old one. It is revoking without the outage. Teams also rotate on a schedule when nothing has leaked.",
    categoryId: "secrets-management",
    relatedTermIds: ["secret", "revoke", "remediation"],
  },
  {
    id: "remediation",
    term: "Remediation (secrets)",
    definition:
      "The set of actions that close an exposure: revoke or rotate, remove the credential from code and history, check logs for use, fix why it leaked and close the ticket. A tool that supports remediation may do these steps or may only open a ticket and show instructions.",
    categoryId: "secrets-detection",
    relatedTermIds: ["revoke", "rotate", "short-lived-access"],
  },
  {
    id: "short-lived-access",
    term: "Short-lived access",
    definition:
      "A credential issued when a workload asks for it and expired automatically, so there is no standing secret to leak. It can come from native federation, dynamic secrets or a broker. It is an optional step after remediation, only for systems that support it, and something upstream may still hold a long-lived credential.",
    categoryId: "wim",
    relatedTermIds: ["dynamic-secret", "federation", "remediation"],
  },
  {
    id: "standing",
    term: "Standing privilege",
    definition:
      "Access that remains in place whether or not anyone is using it. Zero standing privilege means the grant exists only for the task.",
    categoryId: "pam",
    relatedTermIds: ["jit", "entitlement"],
  },
  {
    id: "jit",
    term: "Just-in-time access",
    definition:
      "Privilege created for a limited time, often after approval or MFA, then removed. Activation of an Entra role and checkout of a server password are both called JIT and are not the same control.",
    categoryId: "pam",
    relatedTermIds: ["standing", "session"],
  },
  {
    id: "session",
    term: "Privileged session",
    definition:
      "The period of elevated use itself. Session control means brokering, isolating, or recording that use, which is more than storing the password.",
    categoryId: "pam",
    relatedTermIds: ["jit", "secret"],
  },
  {
    id: "jml",
    term: "Joiner, mover, leaver",
    definition:
      "The lifecycle events that should create, change, and remove access. A mover is where excess access usually accumulates.",
    categoryId: "iga",
    relatedTermIds: ["certification", "sod"],
  },
  {
    id: "certification",
    term: "Access certification",
    definition:
      "A recurring human or policy decision that existing access is still justified. A graph of effective access is not a certification unless someone completes a review.",
    categoryId: "iga",
    relatedTermIds: ["jml", "entitlement"],
  },
  {
    id: "sod",
    term: "Separation of duties",
    definition:
      "A rule that one identity should not hold two conflicting permissions, such as creating a vendor and paying that vendor.",
    categoryId: "iga",
    relatedTermIds: ["certification", "entitlement"],
  },
  {
    id: "csie",
    term: "CSIE",
    definition:
      "Cloud Security Intent Enforcement. Turn approved security requirements into cloud guardrails, check the likely impact before applying them, and manage drift and exceptions over time. The term comes from SACR's emerging cloud security framework.",
    categoryId: "csie",
    relatedTermIds: ["ciem"],
  },
  {
    id: "ciem",
    term: "CIEM",
    definition:
      "Cloud infrastructure entitlement management: analysis of what cloud identities can do. Buyers often meet it inside a CNAPP, which is a different budget from IGA.",
    categoryId: "ciem",
    relatedTermIds: ["entitlement", "nhi"],
  },
  {
    id: "itdr",
    term: "Identity threat detection and response (ITDR)",
    definition:
      "A security capability that detects and helps teams respond to misuse of accounts, credentials or active sessions. Did someone use the developer’s account from a new location after the installer ran? Identity teams can use that evidence to revoke access.",
    categoryId: "itdr",
    relatedTermIds: ["identity", "standing"],
  },
  {
    id: "ciam",
    term: "CIAM",
    definition:
      "Customer or developer authentication for a product. The buyer is usually product engineering, not the IGA program.",
    categoryId: "ciam",
    relatedTermIds: ["identity"],
  },
  {
    id: "mcp",
    term: "MCP and tool access",
    definition:
      "A way agents call tools. Governing it means deciding which agent may call which tool, for how long, on whose authority. A request channel and gateway enforcement are different designs.",
    categoryId: "agent-identity",
    relatedTermIds: ["agent", "jit"],
  },
  {
    id: "agent",
    term: "Agent identity",
    definition:
      "An identity for software that takes actions with some autonomy. It needs a human sponsor and a decision at request time. It is not only a service account with a static key.",
    categoryId: "agent-identity",
    relatedTermIds: ["nhi", "mcp"],
  },
  {
    "id": "secretless-authentication",
    "term": "Secretless authentication",
    "definition": "Authentication without a persistent shared secret at a specified access hop. The workload may still receive a temporary credential, and a broker may retain an upstream secret.",
    "categoryId": "wim",
    "relatedTermIds": [
      "secret",
      "wim",
      "federation"
    ]
  },
  {
    "id": "standing-credential",
    "term": "Standing credential",
    "definition": "Credential material that remains available or valid between uses. Reducing its lifetime and copies differs from removing a persistent privilege grant.",
    "categoryId": "secrets-management",
    "relatedTermIds": [
      "secret",
      "standing",
      "dynamic-secret"
    ]
  },
  {
    "id": "credential-lease",
    "term": "Credential lease and time to live (TTL)",
    "definition": "A time-bounded credential or authorization grant. Verify target-side expiry, renewal, revocation and whether already-open sessions survive.",
    "categoryId": "secrets-management",
    "relatedTermIds": [
      "dynamic-secret",
      "jit",
      "standing-credential"
    ]
  },
  {
    "id": "credential-rotation",
    "term": "Credential rotation",
    "definition": "Replacing credential material at the issuing system and moving consumers to the replacement. Updating a vault copy alone does not prove the old value is invalid.",
    "categoryId": "secrets-management",
    "relatedTermIds": [
      "credential-revocation",
      "vault"
    ]
  },
  {
    "id": "credential-revocation",
    "term": "Credential revocation",
    "definition": "Invalidating a credential or grant at its issuer or enforcing resource. Disabling future issuance and waiting for expiry are not necessarily immediate revocation.",
    "categoryId": "secrets-management",
    "relatedTermIds": [
      "credential-rotation",
      "credential-lease"
    ]
  },
  {
    "id": "provider-verification",
    "term": "Active provider verification",
    "definition": "Checking with the credential's issuer whether a detected credential is accepted. An unsupported or failed verification attempt does not establish invalidity.",
    "categoryId": "secrets-detection",
    "relatedTermIds": [
      "secret",
      "credential-revocation",
      "runtime-credential-observability"
    ]
  },
  {
    "id": "runtime-credential-observability",
    "term": "Runtime credential observability",
    "definition": "Evidence that a workload loads or uses credential material in an observed runtime. Non-observation is not proof that a credential is invalid or unused everywhere.",
    "categoryId": "nhi",
    "relatedTermIds": [
      "nhi",
      "provider-verification",
      "identity-lineage"
    ]
  },
  {
    "id": "identity-lineage",
    "term": "Identity lineage",
    "definition": "Relationships among an identity, its accountable owner, credentials, permissions, workloads and target resources. Distinguish observed and inferred edges.",
    "categoryId": "nhi",
    "relatedTermIds": [
      "identity",
      "entitlement",
      "runtime-credential-observability"
    ]
  },
  {
    "id": "credential-broker",
    "term": "Credential broker",
    "definition": "A service that obtains credentials on behalf of an authorized workload or agent and delivers or injects them for access. Examine upstream credentials and bypass paths.",
    "categoryId": "wim",
    "relatedTermIds": [
      "dynamic-secret",
      "federation",
      "wim"
    ]
  },
  {
    "id": "zsp",
    "term": "Zero standing privilege (ZSP)",
    "definition": "An objective of minimizing permanently granted privileges by granting only justified access for the required duration. A short-lived token alone does not prove persistent permissions are absent.",
    "categoryId": "pam",
    "relatedTermIds": [
      "standing",
      "jit",
      "entitlement"
    ]
  },
  {
    "id": "spiffe",
    "term": "Secure Production Identity Framework for Everyone (SPIFFE)",
    "definition": "Open specifications for securely identifying workloads and issuing short-lived verifiable identity documents across environments.",
    "categoryId": "wim",
    "relatedTermIds": [
      "svid",
      "workload-attestation",
      "federation"
    ],
    "sourceId": "src-wim-spiffe-overview"
  },
  {
    "id": "svid",
    "term": "SPIFFE Verifiable Identity Document (SVID)",
    "definition": "Cryptographically verifiable identity material representing a workload's SPIFFE identity, such as an X.509 or JWT SVID.",
    "categoryId": "wim",
    "relatedTermIds": [
      "spiffe",
      "workload-identity",
      "workload-attestation"
    ],
    "sourceId": "src-wim-spiffe-overview"
  },
  {
    "id": "aidp",
    "term": "Agent identity provider (AIdP)",
    "definition": "Emerging vendor market language for registering and authenticating agents, issuing identities or tokens, and governing resource access. It is not a standardized product category.",
    "categoryId": "agent-identity",
    "relatedTermIds": [
      "agent",
      "obo",
      "token-exchange"
    ]
  },
  {
    "id": "obo",
    "term": "On-behalf-of access (OBO)",
    "definition": "A service or agent acts for an authenticated user under authorized delegation. The resource must enforce the resulting identity and scope; verify whether the actor remains distinguishable.",
    "categoryId": "agent-identity",
    "relatedTermIds": [
      "agent",
      "token-exchange",
      "a2a-delegation"
    ],
    "sourceId": "src-rfc8693-token-exchange"
  },
  {
    "id": "a2a-delegation",
    "term": "Agent-to-agent delegation",
    "definition": "One agent delegates an operation to another. Preserve authorization and accountability across the handoff; do not infer implementation of a particular A2A protocol.",
    "categoryId": "agent-identity",
    "relatedTermIds": [
      "agent",
      "obo",
      "token-exchange"
    ]
  },
  {
    "id": "token-exchange",
    "term": "OAuth token exchange",
    "definition": "A standardized flow for requesting a security token using existing token evidence, with support for delegation and impersonation. Resource, audience and scope constrain what is requested.",
    "categoryId": "agent-identity",
    "relatedTermIds": [
      "obo",
      "federation",
      "credential-lease"
    ],
    "sourceId": "src-rfc8693-token-exchange"
  },
  {
    "id": "pdp",
    "term": "Policy decision point (PDP)",
    "definition": "The component that evaluates policy and returns an authorization decision; the enforcement point must actually apply that decision.",
    "categoryId": "identity-orchestration",
    "relatedTermIds": [
      "pep",
      "entitlement"
    ]
  },
  {
    "id": "pep",
    "term": "Policy enforcement point (PEP)",
    "definition": "The component that enforces the authorization decision at the relevant resource or request path. Direct routes outside that point require separate controls.",
    "categoryId": "identity-orchestration",
    "relatedTermIds": [
      "pdp",
      "mcp",
      "agent"
    ]
  },
];

export const distinctions: Distinction[] = [
  {
    id: "four-layers",
    title: "Secret, NHI, entitlement, privileged session",
    lede: "These four words get used as if they were one product. In a call, separate them before you name a vendor.",
    rows: [
      {
        label: "Secret",
        body: "The credential material. An API key in a commit is a secret even if nobody can name the account it opens.",
      },
      {
        label: "NHI",
        body: "The non-human identity that uses a secret or a federated assertion. It needs an owner, a purpose, and a way to be turned off.",
      },
      {
        label: "Entitlement",
        body: "What that identity is allowed to do. A narrow role name can still reach production through another role.",
      },
      {
        label: "Privileged session",
        body: "A period of elevated use. Custody of a password, activation of a cloud role, and a recorded server session are three different controls.",
      },
    ],
  },
  {
    id: "three-tools",
    title: "Detection, vaulting, and NHI governance",
    lede: "A cybersecurity analyst who already knows secrets detection can place the other two layers without pretending they are the same deal.",
    rows: [
      {
        label: "Secrets detection",
        body: "Finds credentials in the wrong place and may check whether they are still valid. It does not mint the replacement or decide who owns the account.",
      },
      {
        label: "Secrets manager",
        body: "Stores or issues credentials, including short-lived ones. The workload still needs an identity that is allowed to ask. A vault competes with other vaults. It complements an IGA or NHI program when the question is issuance.",
      },
      {
        label: "NHI governance",
        body: "Inventory, owner, purpose, permissions, and decommissioning of the machine identity. One company can sell more than one layer. Read the claim for the layer you are in.",
      },
    ],
  },
  {
    id: "revoke-rotate-remediate",
    title: "Revoke, rotate, remediate, replace",
    lede: "These get used as if they mean the same thing. They do not. In a call, ask which one the tool actually does.",
    rows: [
      {
        label: "Revoke",
        body: "Make the credential stop working. The exposure ends right away, and anything still using it breaks.",
      },
      {
        label: "Rotate",
        body: "Issue a new credential, move every user of the old one over, then revoke the old one. It is revoking without the outage. Teams also rotate on a schedule when nothing leaked.",
      },
      {
        label: "Remediate",
        body: "The whole fix after a leak: revoke or rotate, remove it from code and history, check logs for use, fix why it leaked and close the ticket. Some tools do these steps. Many only guide a person through them.",
      },
      {
        label: "Replace (optional)",
        body: "Stop holding a standing secret for that workload. It gets short-lived access when it asks, through native federation, dynamic secrets or a broker. This only works for systems that support it, and something upstream may still hold a long-lived credential.",
      },
    ],
  },
  {
    id: "identity-posture-detection-entitlement",
    title: "Identity posture and detection, CIEM, and IGA",
    lede: "Four identity jobs that get sold under one word: risk. This map groups posture (ISPM) and detection (ITDR) in one category because the same vendors sell both, but they still answer different questions. Ask which one the buyer is asking before you name a vendor.",
    rows: [
      {
        label: "Posture (ISPM, in the ITDR category)",
        body: "Where is the identity estate weak right now? Misconfigured IdPs and directories, accounts without MFA, dormant or orphaned accounts, and shadow admins. It finds and ranks the gap before anyone uses it.",
      },
      {
        label: "Detection (ITDR)",
        body: "Is someone abusing a real identity right now? Token theft, directory attacks, and privilege abuse in progress. It detects and contains. A posture finding is not an alert.",
      },
      {
        label: "CIEM",
        body: "What can this identity actually do in cloud? Effective permissions across accounts and roles, including indirect paths. ISPM may report an overprivileged account. CIEM explains the cloud path.",
      },
      {
        label: "IGA",
        body: "Should this person or identity have this access, and who approved it? Requests, certifications, and removal through a governed process. ISPM hands a finding to an owner. IGA is how access is formally granted and taken away.",
      },
    ],
  },
  {
    id: "workload-identity-layers",
    title: "WIM, NHI governance, and the vault",
    lede: "All three show up when a service needs to call another service. They answer different questions, and an account may need all three.",
    rows: [
      {
        label: "WIM",
        body: "How does the workload prove what it is at runtime and get a short-lived credential for the next hop, without a stored secret? Attestation, issued workload identities, and federation.",
      },
      {
        label: "NHI governance",
        body: "Which machine identities exist, who owns them, and which should be gone? WIM changes how a workload authenticates. NHI governance decides whether it should exist at all.",
      },
      {
        label: "Secrets manager",
        body: "Where does a credential live when the target cannot federate? A vault stores or issues secrets. WIM tries to remove the stored secret, and the vault still holds what cannot be removed.",
      },
    ],
  },
  {
    id: "agent-posture-vs-enforcement",
    title: "Posture and enforcement for AI agents",
    lede: "Two clocks run at once. Posture work finds what is exposed and moves through scan, finding, ticket and fix over hours or days. An agent's action completes in seconds, so only a control in the action's path can stop it. SACR frames this as control moving to the endpoint and browser; treat that as one analyst's lens. Ask which clock the buyer is trying to fix.",
    rows: [
      {
        label: "Posture",
        body: "What is exposed, and to whom? Inventory, cloud and data posture, and findings ranked for a fix. It feeds the controls with context. It does not stop an action already in progress.",
      },
      {
        label: "Enforcement",
        body: "What is this action allowed to do right now? A decision at the tool call, MCP server, browser, API or upload, then allow, redact or block. It needs posture data to know what matters.",
      },
      {
        label: "What to ask a vendor",
        body: "How many unsafe actions did the control stop, and which flows were redacted, in a pilot like ours? Alerts raised are not the same evidence. Which of those controls ship today, and which are roadmap or demo only?",
      },
    ],
  },
];

export const scenarios: Scenario[] = [
  {
    id: "credential-lifecycle",
    title: "The lifecycle of a credential",
    summary:
      "Every machine credential moves through the same stages whether or not it ever leaks: create and distribute, inventory, assign an owner, rotate, expire, then revoke and retire. The stages follow the OWASP Secrets Management Cheat Sheet, with inventory from CIS Controls Safeguard 5.5 and ownership and decommissioning from the OWASP Non-Human Identities Top 10. If a credential leaks at any stage, switch to the exposed-secret walkthrough.",
    steps: [
      {
        id: "create",
        title: "Create and distribute",
        narrative:
          "The credential is generated with enough randomness, scoped to the least privilege it needs and delivered over a safe channel, usually from a vault or the platform rather than a config file.",
        categoryId: "pam",
        capabilityId: "cap-credential-custody",
        handoff:
          "A credential nobody can find later cannot be rotated or retired. It needs to be in an inventory.",
      },
      {
        id: "inventory",
        title: "Inventory",
        narrative:
          "Each credential is tied to the identity that uses it and where it lives. The inventory records at least an owner, a review date and a purpose, and a review at least quarterly shows which ones are still in use.",
        categoryId: "nhi",
        capabilityId: "cap-nhi-inventory",
        handoff:
          "An inventory entry with no owner is still a risk. Someone has to answer for it.",
      },
      {
        id: "owner",
        title: "Assign an owner",
        narrative:
          "Every non-human identity has a named owner and a reason to exist. When the owner leaves, ownership moves to someone else, and periodic recertification confirms it is still needed.",
        categoryId: "nhi",
        capabilityId: "cap-nhi-ownership",
        handoff:
          "The owner decides how often the credential rotates and when it should be retired.",
      },
      {
        id: "rotate",
        title: "Rotate",
        narrative:
          "The credential is replaced on a schedule or on demand: a new one is issued, its users move over and the old one is revoked. Automating this for machine credentials is what keeps it from being skipped.",
        categoryId: "secrets-management",
        capabilityId: "cap-secret-rotation",
        handoff:
          "The shorter a credential lives, the less rotation matters. Where the target supports it, let it expire.",
      },
      {
        id: "expire",
        title: "Expire",
        narrative:
          "Where supported, the credential carries a time limit or lease and stops working on its own. Short-lived access is the far end of this: issued on request and gone in minutes or hours.",
        categoryId: "secrets-management",
        capabilityId: "cap-dynamic-secrets",
        handoff:
          "A time limit in the vault does not always end access at the target. Check that the target enforces it too.",
      },
      {
        id: "retire",
        title: "Revoke and retire",
        narrative:
          "When the workload is decommissioned or the credential is no longer needed, it is revoked and the identity is retired, not just left unused.",
        categoryId: "nhi",
        capabilityId: "cap-nhi-lifecycle",
        handoff:
          "If the credential leaked at any point, the exposed-secret walkthrough covers find, verify, assign an owner and remediate.",
      },
    ],
  },
  {
    id: "exposed-secret",
    title: "The lifecycle of an exposed secret",
    summary:
      "This is the incident path, separate from the everyday credential lifecycle. Every exposed credential moves through the same steps: find, verify, assign an owner and remediate. Replacing it with short-lived access is an optional step after that, and only for systems that support it. Each step lists the products with sourced claims for it, so the steps stay neutral and the differences come from evidence.",
    steps: [
      {
        id: "find",
        title: "Find the credential",
        narrative:
          "A scanner finds credential material where it should not be: code, history, tickets, chat, images or build logs. Coverage depends on which sources the tool connects to and which credential types it recognizes.",
        categoryId: "secrets-detection",
        capabilityId: "cap-secret-discovery",
        handoff:
          "A match is not proof of risk. Someone has to check whether the credential still works.",
      },
      {
        id: "verify",
        title: "Check whether it still works",
        narrative:
          "Validity checking asks the issuer whether the credential authenticates. A live credential is urgent. A dead one may only need cleanup.",
        categoryId: "secrets-detection",
        capabilityId: "cap-secret-verification",
        handoff:
          "A live credential needs an owner before anyone can safely change it.",
      },
      {
        id: "owner",
        title: "Assign an owner",
        narrative:
          "The credential belongs to an identity: a service account, CI job or app registration. Someone has to own it and know what depends on it, or revoking it can break production.",
        categoryId: "nhi",
        capabilityId: "cap-nhi-ownership",
        handoff:
          "The owner decides how to remediate: revoke now, or rotate so nothing breaks.",
      },
      {
        id: "remediate",
        title: "Remediate: guide, revoke or rotate",
        narrative:
          "Remediation closes the exposure: revoke or rotate the credential, remove it from code and history, check logs for use and fix why it leaked. Tools differ in method. Some guide a person through the fix, some revoke the credential, and some rotate it end to end.",
        categoryId: "secrets-detection",
        capabilityId: "cap-secret-remediation",
        handoff:
          "Remediation is required. Replacing the credential with short-lived access is optional and only works where the target supports it.",
      },
      {
        id: "replace-federation",
        title: "Optional: replace with native federation",
        narrative:
          "Where the platform supports it, the workload proves its identity and gets a short-lived token, such as a cloud role or workload identity, with no stored secret for that hop.",
        categoryId: "wim",
        capabilityId: "cap-workload-federation",
        handoff:
          "Federation only reaches targets that accept it. Many SaaS APIs and databases still need a credential.",
      },
      {
        id: "replace-dynamic",
        title: "Optional: replace with dynamic secrets",
        narrative:
          "A secrets manager creates a credential when the workload asks and revokes it when the lease ends. It still holds a long-lived administrative credential for the target to do that.",
        categoryId: "secrets-management",
        capabilityId: "cap-dynamic-secrets",
        handoff:
          "Ask what long-lived credential the manager holds upstream and who can read it.",
      },
      {
        id: "replace-broker",
        title: "Optional: replace through a credential broker",
        narrative:
          "Where a target only accepts a key or password, a broker issues or injects a scoped credential at call time so the workload never stores it. Coverage is a list of supported targets, not every system.",
        categoryId: "wim",
        capabilityId: "cap-wim-credential-brokering",
        handoff:
          "Check which targets are supported, where the broker runs and what credential it keeps upstream. Anything not covered goes back to remediation.",
      },
    ],
  },
  {
    id: "live-key",
    title: "A live key, then an agent",
    summary:
      "A developer commits a working API key. Follow the handoff from detection to the machine identity, the vault, governance, and an agent tool call. Each step names the layer that can actually do the work.",
    steps: [
      {
        id: "commit",
        title: "A developer commits a live API key",
        narrative:
          "The key is credential material in source control. A secrets scanner can block the push or open a finding. Validity checking, when the product does it, says whether the key still works. That is the end of what detection owes you.",
        categoryId: "secrets-detection",
        capabilityId: "cap-secret-discovery",
        handoff:
          "Someone still has to revoke the key. The scanner does not remove the cloud role and does not know the owner unless a later system does.",
      },
      {
        id: "principal",
        title: "The service account is the identity",
        narrative:
          "The key belonged to a principal: a service account, a CI job, or an app registration. Ownership, purpose, and whether the identity should still exist are NHI questions. Finding the string in git did not answer them.",
        categoryId: "nhi",
        capabilityId: "cap-nhi-ownership",
        handoff:
          "If the workload can use federation, the long-lived key may be unnecessary. That is a workload-identity control, not a scanner feature.",
      },
      {
        id: "vault",
        title: "A vault issues a short-lived credential",
        narrative:
          "Instead of storing the next static key, a secrets manager can mint a credential when the workload asks and revoke it at the TTL. The vault policy decides who may read that path. It does not decide the business entitlement in every downstream app.",
        categoryId: "secrets-management",
        capabilityId: "cap-dynamic-secrets",
        handoff:
          "IGA or the cloud team still decides which identity should be allowed to ask. Issuance and certification are different meetings.",
      },
      {
        id: "review",
        title: "Governance finds access that is too broad",
        narrative:
          "A review or an entitlement graph asks whether the access is still justified. A certification campaign and a cloud effective-access graph answer related questions and do not replace each other.",
        categoryId: "iga",
        capabilityId: "cap-certification",
        handoff:
          "If the excessive path is only visible in cloud role chaining, the CNAPP owner may be the one who can see it. The IGA owner may be the one who can make a person attest to it.",
      },
      {
        id: "agent",
        title: "An agent requests a tool call",
        narrative:
          "An agent is not finished when it has an inventory row. Someone has to decide this call: which agent, whose authority, how long, and which gateway enforces it. Vendors describe different mechanisms. Unknown means this seed has no source, not that the product cannot do it.",
        categoryId: "agent-identity",
        capabilityId: "cap-agent-decision",
        handoff:
          "Ask whether enforcement is in the gateway they already run, or a new control plane that provisions access after the request. Those are different architectures.",
      },
    ],
  },
  {
    id: "standing-admin",
    title: "A standing administrator",
    summary:
      "A person holds privilege all the time. Separate role activation, credential custody, and a later governance review. Microsoft PIM evidence in this atlas is about Entra and Azure resources, not every server in the estate.",
    steps: [
      {
        id: "standing",
        title: "The admin role is always on",
        narrative:
          "Standing privilege is the access that remains when nobody is using it. The first question is which system holds it: an Entra role, a SaaS admin, or a server account with a shared password.",
        categoryId: "pam",
        capabilityId: "cap-jit-human",
        handoff:
          "If you cannot name the system, you cannot pick PIM versus a session broker versus an IGA request flow.",
      },
      {
        id: "activate",
        title: "Elevation is requested",
        narrative:
          "Just-in-time means the person receives the privilege for a window. Approval, MFA, and a justification may be required. A product that stores the password is not automatically the product that activates the role.",
        categoryId: "pam",
        capabilityId: "cap-access-request",
        handoff:
          "Write down the window and the approver. Break-glass that never expires is standing privilege with extra steps.",
      },
      {
        id: "session",
        title: "The session itself may be a separate control",
        narrative:
          "Some buyers need a brokered or recorded session. This seed does not treat session recording as proven just because a vendor is known for PAM. If the cell says Unknown, ask.",
        categoryId: "pam",
        capabilityId: "cap-session-control",
        handoff:
          "Credential custody, role activation, and session recording can be three line items.",
      },
      {
        id: "attest",
        title: "Later, someone reviews whether the role should exist",
        narrative:
          "JIT limits a window. Certification asks whether the person should be eligible at all. Both can be true. A detection alert is a third conversation: something abused the access that governance left in place.",
        categoryId: "iga",
        capabilityId: "cap-certification",
        handoff:
          "ITDR may disable the account today. IGA removes the standing eligibility so the next incident is smaller.",
      },
    ],
  },
];
