/**
 * Source-based product profiles: each step of a product page lists the recorded claims that back it.
 * A step pulls claims by capability (capabilityIds) and by explicit claim ID (claimIds) for claims
 * recorded without a capability. Step summaries, checks and boundaries are editorial guidance for a
 * pilot; they are not claims. Where one fact is recorded twice (without and with a capability),
 * a step lists only the capability-tagged claim; both stay under All sources. Anything not backed by a recorded claim renders as "No recorded source".
 */
import { catalog } from "./catalog";
import { evidenceCell } from "./compare";
import type { Claim } from "./schema";

export type ProfileStep = {
  title: string;
  summary: string;
  capabilityIds: string[];
  claimIds: string[];
  check: string;
  boundary: string;
};

export const productProfileSteps: Record<string, ProfileStep[]> = {
  "bay-platform": [
    {
      title: "Discover",
      summary:
        "A short-lived collector pushed through MDM or EDR inventories agents, MCP servers, extensions, packages, skills and local models, then exits.",
      capabilityIds: ["cap-agent-asset-inventory"],
      claimIds: [
        "claim-bay-wave",
        "claim-ae-bay-agentless",
        "claim-ae-sacr-bay-deploy",
        "claim-bay-micron-rollout",
      ],
      check:
        "Confirm OS coverage, the MDM or EDR used for rollout, scan cadence and how fast a newly installed agent appears.",
      boundary:
        "A point-in-time inventory is not continuous monitoring, and discovery alone does not block anything.",
    },
    {
      title: "Set policy",
      summary:
        "Lighthouse drafts per-team policy from observed agent activity and lets teams replay it.",
      capabilityIds: ["cap-agent-policy-learning"],
      claimIds: [],
      check:
        "Replay a draft policy against real history and review what it would have blocked before turning it on.",
      boundary:
        "A learned baseline can approve risky behavior that was already normal. Sources disagree on whether a baselining period is needed.",
    },
    {
      title: "Decide",
      summary:
        "When an agent proposes an action, the AI tool hands it to Bay Enforcer through a native hook, which returns a decision using the whole session. Bay also describes steering an agent toward an approved way to finish.",
      capabilityIds: [
        "cap-agent-preexec-control",
        "cap-agent-session-context",
        "cap-agent-unhooked-coverage",
      ],
      claimIds: ["claim-bay-architecture", "claim-ae-bay-govinfosec"],
      check:
        "Run a harmless synthetic action, such as a test command against a dummy bucket, and confirm the verdict arrives before it runs.",
      boundary:
        "Only tools that expose hooks, and only the events they expose, can be decided before execution. Collector-only deployments detect but do not prevent.",
    },
    {
      title: "Record",
      summary:
        "The action, session context, policy and verdict feed the inventory and entity graph for investigation.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: [],
      check:
        "Confirm event fields, retention, export to the SIEM and who owns follow-up on an Ask or Deny.",
      boundary:
        "An audit trail of agent actions is not proof that every risky action was intercepted.",
    },
  ],
  "island-agentic-endpoint-posture": [
    {
      title: "Discover",
      summary:
        "Island Desktop, or an agentless rollout through the MDM or EDR already on the device, inventories MCP servers, skills, hooks, AI clients, local models, packages and extensions.",
      capabilityIds: ["cap-agent-asset-inventory"],
      claimIds: ["claim-ae-island-deploy"],
      check:
        "Confirm which path the pilot uses (Island Desktop or agentless), supported operating systems, and how fast a newly installed MCP server or skill appears.",
      boundary:
        "An inventory shows what is installed; it does not show what an agent did with it.",
    },
    {
      title: "Score",
      summary:
        "Island scores each asset in its cloud for impact and likelihood, using code analysis, publisher trust, known CVEs, secrets in configs and hidden characters.",
      capabilityIds: [],
      claimIds: ["claim-ae-island-scoring"],
      check:
        "Seed a test device with a known-risky MCP server or extension and confirm the score and findings it gets.",
      boundary:
        "Scores are Island's own analysis. A high score is a prioritization signal, not proof of compromise.",
    },
    {
      title: "Enforce",
      summary:
        "Policy blocks assets above a risk threshold, allow-lists sanctioned AI clients, removes or updates risky components and locks unsafe settings.",
      capabilityIds: ["cap-agent-preexec-control"],
      claimIds: ["claim-ae-island-enforce", "claim-ae-island-realtime"],
      check:
        "Trigger each policy action on a test device, in each deployment mode, and time how long it takes to apply.",
      boundary:
        "These controls act on assets and settings. Island places control of individual agent actions in a separate product, AI Runtime Protection, and does not say which controls work agentless.",
    },
    {
      title: "Record",
      summary:
        "Any session or action history would sit here; Island's post does not describe one.",
      capabilityIds: ["cap-agent-session-context", "cap-agent-action-audit"],
      claimIds: [],
      check:
        "Ask what is logged when policy fires, where it is exported and how long it is kept.",
      boundary:
        "No recorded source describes agent session or action logging for this product.",
    },
  ],
  "palo-alto-koi": [
    {
      title: "Discover",
      summary:
        "An endpoint component, rolled out through Palo Alto's deployment portal or as a script through MDM or EDR, inventories agents, packages, extensions, IDE plugins, MCP servers and models.",
      capabilityIds: ["cap-agent-asset-inventory"],
      claimIds: ["claim-ae-koi-deploy", "claim-ae-koi-mdm-script", "claim-ae-sacr-koi-deploy", "claim-peer-cortex-packaging"],
      check:
        "Ask which pieces the pilot needs (endpoint package, registry proxy, SASE routing) and confirm macOS, Windows and Linux coverage on real devices.",
      boundary:
        "Sources describe deployment three ways: an endpoint portal, an MDM-pushed script and, per SACR, a network gateway with no new agent. Treat the pilot design as unconfirmed.",
    },
    {
      title: "Govern installs",
      summary:
        "Guardrails stop unverified packages and browser add-ons before they run, and remediation removes flagged plugins, npm packages and connectors.",
      capabilityIds: [],
      claimIds: ["claim-ae-koi-remediate", "claim-ae-koi-cogentrix", "claim-ae-koi-wwt"],
      check:
        "Install a benign test package and extension that policy should block, then confirm removal and that the registry proxy stops reinstall.",
      boundary:
        "Install governance controls what lands on the device; it does not by itself control what an agent does with approved tools.",
    },
    {
      title: "Decide",
      summary:
        "Runtime policies block, or pause for user approval, shell, file, MCP tool, skill and network actions before they run, for Cursor, Claude Code and Antigravity.",
      capabilityIds: ["cap-agent-preexec-control", "cap-agent-unhooked-coverage"],
      claimIds: [],
      check:
        "Run a harmless synthetic action in each named agent and confirm Block and Ask both fire before it runs; repeat in an agent outside the list.",
      boundary:
        "The original runtime-policy source names these three agents. Check the current agent and event support for the pilot edition.",
    },
    {
      title: "Trace",
      summary:
        "Activity is grouped into developer-agent sessions with the user, models and extensions involved, and a timeline of shell, file and blocked actions.",
      capabilityIds: ["cap-agent-session-context", "cap-agent-action-audit"],
      claimIds: [],
      check:
        "Open a session from the pilot and confirm the fields, retention and export path to the SIEM.",
      boundary:
        "Palo Alto does not mention prompts in session timelines or describe a formal audit trail.",
    },
  ],
  "crowdstrike-falcon-guardian": [
    {
      title: "Discover",
      summary:
        "The existing Falcon sensor inventories known and shadow AI agents, running or dormant, on Windows and macOS.",
      capabilityIds: ["cap-agent-asset-inventory"],
      claimIds: ["claim-ae-guardian-nov-status", "claim-peer-guardian-platform"],
      check:
        "Confirm the sensor version and licence needed, and how quickly a newly installed agent appears in the inventory.",
      boundary:
        "Ask about the specific feature and OS. CrowdStrike lists network inspection as GA on Windows and early access on Mac in its November update.",
    },
    {
      title: "Decide",
      summary:
        "Agent Access Controls allow or block whole agents. For Claude Code, OpenAI Codex, GitHub Copilot, OpenCode and Cursor, agent hooks block harmful actions before they run.",
      capabilityIds: ["cap-agent-preexec-control", "cap-agent-unhooked-coverage"],
      claimIds: ["claim-ae-guardian-access", "claim-ae-guardian-siliconangle"],
      check:
        "Block an unapproved test agent, then run a harmless risky action inside each supported agent and confirm it stops before it runs.",
      boundary:
        "The November launch lists supported hooks. Check which events each hook intercepts and which requests pass through the gateway.",
    },
    {
      title: "Trace",
      summary:
        "Runtime visibility links an agent's prompt, identity, tool calls and skill use to downstream endpoint activity.",
      capabilityIds: ["cap-agent-session-context"],
      claimIds: [],
      check:
        "Run a scripted agent task and confirm the execution chain shows the prompt, tool call and resulting process or file change.",
      boundary:
        "Visibility after the fact is not prevention.",
    },
    {
      title: "Record",
      summary:
        "Agent data flows into Falcon Next-Gen SIEM with retention built in, and detections reconstruct the execution chain.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: ["claim-ae-guardian-siem"],
      check:
        "Confirm which fields reach the SIEM, the retention period and the licence it needs.",
      boundary:
        "No field list or retention period is stated.",
    },
  ],
  "backslash-agentic-endpoint": [
    {
      title: "Discover",
      summary:
        "A short script pushed through existing MDM runs, reports and exits, listing agents, models, MCP servers, skills, hooks, rules files, plugins and connectors; the Agentic Fabric Graph maps them.",
      capabilityIds: ["cap-agent-asset-inventory"],
      claimIds: ["claim-ae-backslash-graph"],
      check:
        "Confirm how often the script runs through MDM, supported operating systems, and how fast a new agent or MCP server shows up.",
      boundary:
        "A script that has exited gives a point-in-time view, not live monitoring.",
    },
    {
      title: "Decide",
      summary:
        "Backslash's on-host component blocks risky agent actions inline before they run, using allow-lists, deny-lists and per-team policy.",
      capabilityIds: ["cap-agent-preexec-control", "cap-agent-unhooked-coverage"],
      claimIds: ["claim-ae-backslash-model", "claim-ae-backslash-onhost"],
      check:
        "Run the pilot with and without the on-host component and confirm which mode blocks a harmless synthetic action before it runs.",
      boundary:
        "Blocking needs the on-host component; the agentless script alone cannot block anything, by Backslash's own description.",
    },
    {
      title: "Record",
      summary:
        "Any session or action history would sit here; the recorded sources do not describe one for the endpoint product.",
      capabilityIds: ["cap-agent-session-context", "cap-agent-action-audit"],
      claimIds: [],
      check:
        "Ask what is logged when policy fires, where it is exported and how long it is kept.",
      boundary:
        "Backslash mentions compliance audit evidence, which is not the same as a record of each agent action.",
    },
  ],
  "knostic-kirin": [
    {
      title: "Vet installs",
      summary:
        "AgentMesh rates skills, VS Code extensions and MCP servers Dangerous, Risky or Clean, and Kirin blocks Dangerous items before install.",
      capabilityIds: [],
      claimIds: ["claim-ae-knostic-agentmesh"],
      check:
        "Install a known-bad test skill or extension and confirm the verdict and the block.",
      boundary:
        "Install vetting controls what lands, not what an agent later does with approved tools.",
    },
    {
      title: "Decide",
      summary:
        "Kirin runs inside supported agents and checks every tool call against policy before it runs.",
      capabilityIds: ["cap-agent-preexec-control", "cap-agent-unhooked-coverage"],
      claimIds: ["claim-ae-knostic-agents", "claim-ae-knostic-deploy"],
      check:
        "Run a harmless risky command in each supported agent and confirm it is stopped before it runs; repeat in an agent not on the list.",
      boundary:
        "Coverage is limited to listed agents. How Kirin is installed comes only from a third-party profile.",
    },
    {
      title: "Discover and record",
      summary:
        "Blocked actions, drift and vulnerabilities roll up into one dashboard and the SIEM.",
      capabilityIds: ["cap-agent-asset-inventory", "cap-agent-session-context", "cap-agent-action-audit"],
      claimIds: [],
      check:
        "Confirm which fields reach the SIEM, how long they are kept, and whether the inventory finds agents Kirin is not installed in.",
      boundary:
        "Knostic's page shows an Inventory screen but does not explain how discovery works.",
    },
  ],
  "geordie-platform": [
    {
      title: "Map agent access",
      summary: "Correlate a deployed agent with its tools, permissions and connected systems.",
      capabilityIds: [],
      claimIds: ["claim-peer-geordie-inventory", "claim-peer-geordie-owkin"],
      check: "Compare a known desktop assistant and a hosted agent with their inventory records.",
      boundary: "Inventory completeness depends on the sources connected.",
    },
    {
      title: "Guide or request confirmation",
      summary: "Beam can guide an assistant toward an approved connector or hold an action for a human decision.",
      capabilityIds: [],
      claimIds: ["claim-peer-geordie-beam"],
      check: "Use two test connectors to the same fictional CRM. Record the selected connector and whether the permitted task completes.",
      boundary: "Confirm which interventions the runtime makes mandatory.",
    },
  ],
  "neo-platform": [
    {
      title: "Map access and decide locally",
      summary: "Neo demonstrates a coding agent with reachable connectors and a repository push subject to approval or denial.",
      capabilityIds: [],
      claimIds: ["claim-peer-neo-node"],
      check: "Permit a benign read and require approval for an update to a test repository. Collect the local decision record.",
      boundary: "The walkthrough identifies the supported device path. Confirm agent and OS versions.",
    },
    {
      title: "Follow work into SaaS or cloud",
      summary: "Neo lists personal and corporate AI accounts, Cursor Cloud, GitHub Actions and Bedrock as coverage areas.",
      capabilityIds: [],
      claimIds: ["claim-peer-neo-surfaces"],
      check: "Repeat the policy goal using a personal account and a hosted workflow with dummy data.",
      boundary: "A listed integration does not specify its enforcement depth.",
    },
  ],
  "noma-platform": [
    {
      title: "Discover through device management",
      summary: "Noma describes discovering endpoint agents and MCP servers through existing EDR or MDM.",
      capabilityIds: [],
      claimIds: ["claim-peer-cap-noma-inventory"],
      check: "Compare discovered agents and connectors with a known pilot inventory.",
      boundary: "Finding an agent establishes visibility. Validate enforcement separately.",
    },
    {
      title: "Follow the policy across runtimes",
      summary: "Noma evaluates identity, session and data context and can alert, mask, block or request a human decision.",
      capabilityIds: [],
      claimIds: ["claim-peer-noma-runtime"],
      check: "Run an allowed read and an approval-required change using a test record locally and in a supported hosted session.",
      boundary: "Document the integration required for each decision and any handoff in ownership.",
    },
  ],
  "sentinelone-prompt-security": [
    {
      title: "Protect employee AI use",
      summary: "SentinelOne describes detecting sensitive information in employee prompts and applying redaction or block policies.",
      capabilityIds: [],
      claimIds: ["claim-agent-prompt-security"],
      check: "Use synthetic sensitive text to check the supported corporate and personal AI tools in scope.",
      boundary: "Supported clients and rollout requirements vary by deployment.",
    },
    {
      title: "Evaluate a hosted action",
      summary: "Prompt Security returns a result to AWS Policy in AgentCore for selected actions.",
      capabilityIds: [],
      claimIds: ["claim-peer-prompt-agentcore"],
      check: "Send two dummy records through a configured AgentCore workflow. Verify the permitted record proceeds and the restricted one is denied.",
      boundary: "The AWS decision has a defined scope. Test employee-device enforcement separately.",
    },
  ],
  "zenity-platform": [
    {
      title: "Discover",
      summary:
        "Zenity discovers coding and personal agents on developer laptops and desktops, with the MCP servers and tools they reach, as part of a wider agent security platform.",
      capabilityIds: ["cap-agent-asset-inventory"],
      claimIds: ["claim-ae-zenity-agents", "claim-agent-zenity-platform"],
      check:
        "Confirm how endpoint discovery reaches the device, given Zenity says no endpoint sensor is needed, and which operating systems are covered.",
      boundary:
        "The endpoint is one surface of a platform that also covers SaaS and cloud agents.",
    },
    {
      title: "Decide",
      summary:
        "Native agent hooks and the Zenity MCP gateway block or modify a dangerous tool call before it runs, using the prompt, tool calls, commands and memory to infer intent.",
      capabilityIds: ["cap-agent-preexec-control", "cap-agent-session-context", "cap-agent-unhooked-coverage"],
      claimIds: ["claim-ae-zenity-hooks", "claim-ae-zenity-gateway", "claim-peer-zenity-copilot"],
      check:
        "Trigger a harmless risky tool call in each listed agent, once through a hook and once through the MCP gateway, and confirm both stop it before it runs.",
      boundary:
        "Ask which integration handles the selected action. Zenity describes limited prevention for supported Copilot Studio agents and telemetry for Microsoft Copilot Cowork.",
    },
    {
      title: "Record",
      summary:
        "Zenity lists audit trails among its governance features.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: [],
      check:
        "Ask for the audit event fields, retention and SIEM export.",
      boundary:
        "Audit trails are named but not described.",
    },
  ],
  "gitguardian-developer-endpoint": [
    {
      title: "Scan the workstation",
      summary:
        "Scheduled ggshield scans look for secrets in local files on enrolled developer machines.",
      capabilityIds: ["cap-dev-local-secret-scan"],
      claimIds: [],
      check:
        "Confirm which paths and agent artifacts are scanned, how scans are scheduled through MDM, and that full secret values stay local.",
      boundary: "A scheduled scan is not continuous process monitoring.",
    },
    {
      title: "Hook AI tools",
      summary:
        "Supported AI coding assistants call GitGuardian hooks so secrets can be caught in prompts or tool calls.",
      capabilityIds: ["cap-dev-ai-tool-hook", "cap-dev-ai-usage-inventory"],
      claimIds: [],
      check:
        "List the assistants and versions covered, and whether the decision happens before or after the tool runs.",
      boundary:
        "Hook support varies by assistant and action timing; a post-tool decision can come after an irreversible side effect.",
    },
    {
      title: "Alert on decoys",
      summary:
        "Honeytokens placed on the workstation alert when a harvester tries to use them.",
      capabilityIds: ["cap-dev-honeytoken"],
      claimIds: [],
      check:
        "Place a decoy in a test workstation and confirm who receives the alert and how fast.",
      boundary:
        "A decoy alert shows a credential was harvested and tried; it is not host malware detection.",
    },
  ],
  "aikido-device-protection": [
    {
      title: "Intercept installs",
      summary:
        "A local component watches traffic to supported package registries and applies install policy before the package lands.",
      capabilityIds: ["cap-dev-package-install-policy"],
      claimIds: [],
      check:
        "Confirm the package manager, network route, mirror, operating system and device enrollment; test with a benign synthetic block.",
      boundary:
        "An unsupported registry, offline cache, container or WSL path must not be assumed covered, and a post-install alert is not a pre-install block.",
    },
    {
      title: "Scan local files",
      summary: "Device Protection scans local files for hardcoded secrets.",
      capabilityIds: ["cap-dev-local-secret-scan"],
      claimIds: [],
      check:
        "Confirm which file types and paths are scanned and whether full values stay on the device.",
      boundary:
        "A local scan finds secrets in the files it reads; it does not rotate or revoke them.",
    },
    {
      title: "Report inventory",
      summary:
        "Device events, package inventory and optional AI usage inventory give investigation context.",
      capabilityIds: ["cap-workstation-packages", "cap-dev-ai-usage-inventory"],
      claimIds: [],
      check:
        "Confirm event timestamps, allowed and blocked decisions, metadata minimization and who responds.",
      boundary:
        "AI usage inventory does not establish prompt or MCP tool-call prevention.",
    },
  ],
  kingfisher: [
    {
      title: "Detect",
      summary: "Match candidate secrets in authorized targets.",
      capabilityIds: ["cap-secret-discovery"],
      claimIds: [],
      check: "Inspect source, pinned rule ID, location and redacted finding.",
      boundary:
        "A match is a candidate, not proof that the credential is active.",
    },
    {
      title: "Validate",
      summary: "Optionally ask a supported issuer whether a credential works.",
      capabilityIds: [],
      claimIds: ["claim-secrets-sweep-kingfisher"],
      check:
        "Confirm provider support, test authorization, outcomes and network side effects.",
      boundary:
        "Timeouts and unsupported credential types are inconclusive, not invalid.",
    },
    {
      title: "Map",
      summary: "Investigate available identity and permission context.",
      capabilityIds: [],
      claimIds: [],
      check:
        "Confirm mapped provider, read-only scope and least-privilege permissions.",
      boundary:
        "Provider-specific mapping is not universal blast-radius coverage.",
    },
    {
      title: "Triage",
      summary: "Prioritize evidence and assign an owner.",
      capabilityIds: [],
      claimIds: [],
      check:
        "Confirm output format, fingerprint, redaction and reviewer handoff.",
      boundary:
        "Importing other scanner results is not native detector support.",
    },
    {
      title: "Revoke",
      summary: "Contain an exposed credential with explicit approval.",
      capabilityIds: [],
      claimIds: [],
      check:
        "Confirm supported provider, authority, impact assessment and rollback.",
      boundary:
        "No live revocation in this research workflow; it can disrupt applications.",
    },
  ],
};

export type ResolvedStep = ProfileStep & {
  claims: Claim[];
  /** Capability names in this step with no current claim. */
  unknown: string[];
};

/** Resolve each step to its recorded claims and the capabilities still Unknown. */
export function resolveProfileSteps(
  productId: string,
  asOf: string,
): ResolvedStep[] {
  const steps = productProfileSteps[productId] ?? [];
  const productClaims = catalog.claims.filter(
    (claim) =>
      claim.subjectType === "product" &&
      claim.subjectId === productId &&
      claim.verificationStatus !== "superseded",
  );
  return steps.map((step) => {
    const claims = productClaims.filter(
      (claim) =>
        (claim.capabilityId &&
          step.capabilityIds.includes(claim.capabilityId)) ||
        step.claimIds.includes(claim.id),
    );
    const unknown = step.capabilityIds
      .filter(
        (id) =>
          evidenceCell(catalog.claims, productId, id, asOf, catalog.sources)
            .status === "unknown",
      )
      .map(
        (id) =>
          catalog.capabilities.find((capability) => capability.id === id)
            ?.name ?? id,
      );
    return { ...step, claims, unknown };
  });
}

export function hasProfileSteps(slug: string): boolean {
  return slug in productProfileSteps;
}
