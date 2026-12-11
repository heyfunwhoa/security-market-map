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
  "onyx-platform": [
    {
      title: "Discover",
      summary: "Onyx positions discovery of AI agents across the enterprise.",
      capabilityIds: ["cap-agent-asset-inventory"],
      claimIds: [],
      check: "Ask how agents are found and which environments are covered.",
      boundary: "Positioning only; no recorded claim backs discovery.",
    },
    {
      title: "Control",
      summary:
        "Onyx describes a secure AI control plane giving security, governance and infrastructure teams unified control over AI agents.",
      capabilityIds: ["cap-agent-preexec-control"],
      claimIds: ["claim-asp-onyx-control"],
      check:
        "Ask where control is enforced (endpoint, gateway or SaaS API) and test one off-policy action.",
      boundary: "The control points are not described.",
    },
    {
      title: "Record",
      summary: "No recorded source describes logging or audit.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: [],
      check: "Confirm event fields, retention and SIEM export.",
      boundary: "Unknown.",
    },
  ],
  "tenet-runtime": [
    {
      title: "Sense",
      summary:
        "A lightweight runtime sensor watches OS behavior, network and API calls and the agent's reasoning together.",
      capabilityIds: ["cap-agent-session-context"],
      claimIds: [],
      check:
        "Confirm supported operating systems and agents, and the sensor's resource cost.",
      boundary:
        "From launch news; how the sensor reads agent reasoning is not described.",
    },
    {
      title: "Predict and block",
      summary:
        "Tenet predicts an agent's next action and stops harmful ones before they execute.",
      capabilityIds: ["cap-agent-preexec-control"],
      claimIds: [],
      check:
        "Run a harmless risky action through a test agent and confirm it is stopped before it runs.",
      boundary:
        "Vendor description in news; no product documentation recorded.",
    },
    {
      title: "Record",
      summary: "No recorded source describes logging or audit.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: [],
      check: "Confirm event fields, retention and SIEM export.",
      boundary: "Unknown.",
    },
  ],
  "ultra-platform": [
    {
      title: "Sit in the path",
      summary:
        "Ultra sits between agents and the MCP servers and connectors they use, enforcing policy and governing access.",
      capabilityIds: ["cap-agent-preexec-control"],
      claimIds: [],
      check:
        "Route a test agent through Ultra and confirm an off-policy MCP call is blocked before it reaches the server.",
      boundary:
        "Covers MCP and connector traffic, not actions an agent takes directly on a device.",
    },
    {
      title: "Log and detect",
      summary: "Ultra logs agent activity and detects anomalies.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: [],
      check: "Confirm logged fields, retention and export.",
      boundary: "From launch news; fields not described.",
    },
  ],
  "helmet-platform": [
    {
      title: "Discover",
      summary:
        "Helmet finds and monitors connections between AI agents and software or data, focused on MCP servers.",
      capabilityIds: ["cap-agent-asset-inventory"],
      claimIds: [],
      check:
        "Confirm how connections are discovered and how fast a new MCP server appears.",
      boundary: "From launch news.",
    },
    {
      title: "Block",
      summary: "Helmet can block noncompliant agent connections.",
      capabilityIds: ["cap-agent-preexec-control"],
      claimIds: ["claim-asp-helmet-block"],
      check:
        "Add a noncompliant test MCP server and confirm the connection is blocked.",
      boundary:
        "Blocks connections; deciding on individual actions is not described.",
    },
    {
      title: "Record",
      summary: "No recorded source describes logging or audit.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: [],
      check: "Confirm event fields, retention and SIEM export.",
      boundary: "Unknown.",
    },
  ],
  "trent-platform": [
    {
      title: "Scan",
      summary:
        "Trent AI's agents scan an AI agent's code, dependencies, infrastructure and runtime behavior.",
      capabilityIds: [],
      claimIds: ["claim-asp-trent-scan"],
      check:
        "Point it at a test agent with a known vulnerable dependency and confirm the finding.",
      boundary: "From launch news.",
    },
    {
      title: "Fix",
      summary:
        "Trent AI patches vulnerabilities, changes configurations and validates the fixes.",
      capabilityIds: [],
      claimIds: ["claim-asp-trent-fix"],
      check:
        "Review a proposed fix and confirm it needs human approval before it is applied.",
      boundary:
        "Automated changes need a review and rollback path; neither is described.",
    },
    {
      title: "Runtime control",
      summary:
        "No recorded source describes blocking agent actions at runtime.",
      capabilityIds: ["cap-agent-preexec-control"],
      claimIds: [],
      check: "Ask whether any runtime enforcement exists.",
      boundary:
        "Positioned as finding and fixing flaws in agents, not as runtime control.",
    },
  ],
  "ciphero-platform": [
    {
      title: "Capture",
      summary:
        "Ciphero captures AI interactions by people and agents, including unsanctioned AI use.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: ["claim-asp-ciphero-govern"],
      check:
        "Confirm how interactions are captured (browser, endpoint or network) and what is stored.",
      boundary: "Capture method not described.",
    },
    {
      title: "Verify and govern",
      summary:
        "Ciphero verifies and governs those interactions to prevent data loss and attacks.",
      capabilityIds: ["cap-agent-preexec-control"],
      claimIds: ["claim-asp-ciphero-govern"],
      check:
        "Try to send test-sensitive data to an AI tool and confirm whether it is blocked, warned or logged.",
      boundary: "Enforcement point not described; pre-seed stage.",
    },
  ],
  "newcore-identity": [
    {
      title: "Register",
      summary:
        "NewCore aims to give AI agents identities alongside human and machine identities.",
      capabilityIds: ["cap-agent-inventory"],
      claimIds: [],
      check: "Ask how agents are registered and assigned an owner.",
      boundary: "From launch coverage; registration method not described.",
    },
    {
      title: "Authenticate and govern",
      summary:
        "NewCore aims to authenticate, govern and control agents at scale under one architecture.",
      capabilityIds: ["cap-agent-decision"],
      claimIds: ["claim-asp-newcore-identity"],
      check:
        "Confirm how an agent proves its identity and how access decisions are made per request.",
      boundary: "Launch positioning; no product documentation recorded.",
    },
  ],
  "bay-platform": [
    {
      title: "Discover",
      summary:
        "A short-lived collector pushed through MDM or EDR inventories agents, MCP servers, extensions, packages, skills and local models, then exits. Bay also describes flagging risky agent settings, finding AI use in the browser and finding agents in cloud workspaces.",
      capabilityIds: ["cap-agent-asset-inventory"],
      claimIds: [
        "claim-bay-wave",
        "claim-ae-bay-agentless",
        "claim-ae-sacr-bay-deploy",
        "claim-bay-micron-rollout-2026-12",
        "claim-bay-site-posture",
        "claim-bay-site-browser",
        "claim-bay-site-cloud",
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
        "Bay describes recording each session's prompts, responses, tool calls and skill use, separating human actions from agent actions, and sending events to the SIEM in OCSF format.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: [],
      check:
        "Confirm event fields, retention, whether metadata-only mode drops prompts from the record, and who owns follow-up on an Ask or Deny.",
      boundary:
        "An audit trail of agent actions is not proof that every risky action was intercepted.",
    },
  ],
  "ent-platform": [
    {
      title: "Discover",
      summary:
        "A lightweight user-space agent and browser extension watch what people and AI agents do on the device. Ent names AI tools it sees, including Codex, Claude Code, Claude Cowork, GitHub Copilot and Cursor.",
      capabilityIds: ["cap-agent-asset-inventory"],
      claimIds: ["claim-ent-deploy", "claim-ent-ai-tools"],
      check:
        "Ask whether it inventories MCP servers, skills and plugins or only the AI tools and their activity.",
      boundary:
        "No recorded source says Ent inventories MCP servers, skills or plugins.",
    },
    {
      title: "Read intent",
      summary:
        "Small AI models on the device interpret the intent behind user and agent behavior before a risky action is finalized.",
      capabilityIds: ["cap-agent-session-context"],
      claimIds: ["claim-ae-ent-intent", "claim-ent-models"],
      check:
        "Run the same harmless action twice with different context, such as an approved upload and an off-policy one, and compare the verdicts.",
      boundary:
        "Ent describes its models (EntSense for behavior sequences, EntLM for content) and publishes its own benchmarks; none are independently tested.",
    },
    {
      title: "Intervene",
      summary:
        "Ent steps in before risky actions complete, across insider risk, DLP, AI governance and threat prevention.",
      capabilityIds: ["cap-agent-preexec-control"],
      claimIds: ["claim-ae-ent-intent", "claim-ae-ent-uses", "claim-ent-interventions"],
      check:
        "Trigger a risky test action from a person and from an AI agent, and confirm each is stopped before it completes.",
      boundary:
        "Responses range from a warning to a block. No recorded source says which agent actions, such as MCP tool calls, it can stop mid-action.",
    },
    {
      title: "Record",
      summary:
        "Ent lists investigation among its uses. Deployment is SaaS or self-hosted in the customer's own cloud.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: ["claim-ae-ent-uses", "claim-ent-microsoft"],
      check:
        "Confirm what each event records, where it is stored in the self-hosted option and how it reaches Sentinel or another SIEM.",
      boundary:
        "No recorded source describes the audit trail's contents or retention.",
    },
  ],
  "glow-platform": [
    {
      title: "Inventory",
      summary:
        "A Collector scheduled through MDM scans each endpoint for installed software, AI tools, extensions, packages and MCP servers, and leaves nothing running between scans.",
      capabilityIds: ["cap-agent-asset-inventory"],
      claimIds: ["claim-ae-glow-inventory-2026-12", "claim-ae-glow-deploy-2026-12"],
      check:
        "Install an MCP server and a skill on a test device and see how long it takes to appear at your chosen scan schedule.",
      boundary:
        "A scheduled scan is periodic. Live discovery between scans needs the hooks, the browser extension or the optional Glow Agent.",
    },
    {
      title: "Decide",
      summary:
        "Hooks in Claude Code, Cursor and Codex evaluate each agent action before it executes; rules are decided on the device and hold offline.",
      capabilityIds: ["cap-agent-preexec-control"],
      claimIds: ["claim-ae-glow-hooks-2026-12"],
      check:
        "Run a destructive shell command and an MCP write call through a hooked agent and time the verdict.",
      boundary:
        "Hooks cover agents that expose them. Glow publishes no latency figure, and coverage for agents without hooks is not described.",
    },
    {
      title: "Control",
      summary:
        "Allow, block, steer the agent to an approved alternative or ask a person to approve. Separately, policy decides which AI tools, MCP servers, skills and software may install or run.",
      capabilityIds: ["cap-agent-preexec-control"],
      claimIds: ["claim-ae-glow-hooks-2026-12", "claim-ae-glow-modules-2026-12", "claim-ae-glow-reasoning"],
      check:
        "Ask which controls need the optional Glow Agent and which work with only the Collector, hooks and browser extension.",
      boundary:
        "Glow's AWS listing calls the product agentless; its platform FAQ says install and run control uses the optional Glow Agent.",
    },
    {
      title: "Record",
      summary:
        "Every prompt, response and tool call is recorded with secrets masked and tied to a named user, and alerts go to a SIEM or SOAR with the session attached. A separate Anthropic integration reads Claude Enterprise usage through an API key.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: ["claim-ae-glow-audit-2026-12", "claim-ae-glow-anthropic"],
      check:
        "Confirm transcript retention, who can open transcripts, and the webhook payload your SIEM receives.",
      boundary:
        "Retention is not published. The Anthropic integration is read-only and describes no blocking.",
    },
    {
      title: "Tune",
      summary:
        "Glowy turns a plain-English request into a scoped rule and backtests it on past sessions; every rule starts in audit mode.",
      capabilityIds: ["cap-agent-policy-learning"],
      claimIds: ["claim-ae-glow-rules-2026-12"],
      check:
        "Write one rule in plain English, review the backtest, then measure false positives before leaving audit mode.",
      boundary:
        "Vendor description only; no customer data on how long rules stay in audit mode.",
    },
  ],
  "bold-endpoint": [
    {
      title: "Classify",
      summary:
        "AI on the endpoint works out what the data is and the intent behind each action.",
      capabilityIds: ["cap-agent-session-context"],
      claimIds: ["claim-ae-bold-dlp"],
      check:
        "Seed test files of known sensitivity and confirm how each is classified.",
      boundary: "The intent model is described on the vendor homepage only.",
    },
    {
      title: "Stop",
      summary:
        "Sensitive data is stopped before it leaves the device, including into AI tools.",
      capabilityIds: ["cap-agent-preexec-control"],
      claimIds: ["claim-ae-bold-dlp"],
      check:
        "Paste test-sensitive data into an AI tool and have an agent try to upload it, then confirm both are stopped.",
      boundary:
        "Bold stops data leaving. No recorded source describes stopping other agent actions, such as running commands.",
    },
    {
      title: "Discover",
      summary: "No recorded source describes an AI agent or tool inventory.",
      capabilityIds: ["cap-agent-asset-inventory"],
      claimIds: [],
      check: "Ask whether Bold lists AI tools and agents on each device.",
      boundary: "Unknown.",
    },
    {
      title: "Record",
      summary: "No recorded source describes logging or audit.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: [],
      check: "Confirm event fields, retention and SIEM export.",
      boundary: "Unknown.",
    },
  ],
  "harmonic-platform": [
    {
      title: "Watch AI use",
      summary:
        "A browser extension and endpoint agent show which AI tools people use, with what data and for which business task.",
      capabilityIds: ["cap-agent-asset-inventory"],
      claimIds: ["claim-ae-harmonic-endpoint-2026-12", "claim-ae-harmonic-tiers-2026-12"],
      check:
        "Compare its tool list with your SaaS and endpoint inventories after a week.",
      boundary:
        "Discovery of MCP clients and servers is only in the Command tier.",
    },
    {
      title: "Coach",
      summary:
        "Small language models classify prompts and warn, nudge or block in under 200 milliseconds.",
      capabilityIds: [],
      claimIds: ["claim-ae-harmonic-tiers-2026-12", "claim-ae-harmonic-endpoint-2026-12"],
      check:
        "Paste test customer data in a browser tool and a desktop app and compare what happens.",
      boundary:
        "Inline controls on desktop apps are limited to supported Windows apps.",
    },
    {
      title: "Govern tool calls",
      summary:
        "A local MCP gateway sets read, write and execute permissions for agents and blocks destructive or unauthorized tool calls.",
      capabilityIds: ["cap-agent-preexec-control"],
      claimIds: ["claim-ae-harmonic-tiers-2026-12"],
      check:
        "Route a test agent through the gateway and try a write it should not have.",
      boundary:
        "Covers MCP tool calls only; shell commands and file edits outside MCP are not described.",
    },
    {
      title: "Record",
      summary:
        "Alerts go to a SIEM or SOAR by webhook from Guide upward; a full prompt audit log is an add-on.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: ["claim-ae-harmonic-audit-2026-12"],
      check:
        "Confirm whether the audit log add-on is in your quote.",
      boundary:
        "Hosted in the EU by default, with US options; retention not stated.",
    },
  ],
  "bloom-platform": [
    {
      title: "Inventory",
      summary:
        "Live inventory of software, extensions, AI tools, MCP servers and packages on each endpoint, with who built them and what they can access.",
      capabilityIds: ["cap-agent-asset-inventory"],
      claimIds: ["claim-ae-bloom-inventory-2026-12"],
      check:
        "Install an unapproved extension and an MCP server and time how long each takes to appear.",
      boundary:
        "Bloom does not describe its endpoint component.",
    },
    {
      title: "Assess",
      summary:
        "Risk comes from marketplace intelligence, static analysis and behavioral sandboxing, weighed against the user's role and access.",
      capabilityIds: [],
      claimIds: ["claim-ae-bloom-guardrails", "claim-ae-bloom-prevention-2026-12"],
      check:
        "Ask for the risk reasoning on one tool used by two different roles.",
      boundary:
        "Context scoring is vendor-described only.",
    },
    {
      title: "Prevent",
      summary:
        "Blocks risky packages and skills before install across npm, the Chrome Web Store and Open VSX, and scales over-permissioned MCP servers back to safe defaults.",
      capabilityIds: ["cap-agent-preexec-control"],
      claimIds: ["claim-ae-bloom-prevention-2026-12", "claim-ae-bloom-guardrails"],
      check:
        "Install a known-malicious test package and a risky extension.",
      boundary:
        "Per-action blocking of a running agent's tool calls is not described.",
    },
    {
      title: "Remediate",
      summary:
        "Removes risky tools and revokes permissions with a preview of who is affected, and messages affected employees.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: ["claim-ae-bloom-aws-2026-12"],
      check:
        "Run a removal on a pilot group and confirm the preview matched.",
      boundary:
        "Audit trail and retention are not described.",
    },
  ],
  "neo-platform": [
    {
      title: "Discover",
      summary:
        "Neo positions itself as discovering AI agents, AI-enabled apps, skills, plug-ins and extensions on the endpoint.",
      capabilityIds: ["cap-agent-asset-inventory"],
      claimIds: ["claim-peer-neo-surfaces"],
      check: "Ask for the list of agent types and components it detects.",
      boundary: "Positioning only; no recorded claim backs the inventory yet.",
    },
    {
      title: "Analyze",
      summary:
        "A full endpoint agent analyzes AI sessions on the device instead of sending prompts or activity to cloud services.",
      capabilityIds: ["cap-agent-session-context"],
      claimIds: ["claim-ae-neo-agent"],
      check:
        "Confirm what leaves the device, if anything, and the agent's CPU and memory cost.",
      boundary: "From the CEO's comments in launch coverage.",
    },
    {
      title: "Enforce",
      summary:
        "Neo positions itself as scoring risk, attributing actions and enforcing policy before risky activity runs.",
      capabilityIds: ["cap-agent-preexec-control"],
      claimIds: ["claim-peer-neo-node"],
      check:
        "Run a harmless risky action through a test agent and confirm it is stopped before it runs.",
      boundary:
        "No recorded source establishes per-action enforcement. General availability is not stated.",
    },
    {
      title: "Record",
      summary: "Attribution of actions to agents is part of Neo's positioning.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: [],
      check: "Confirm what is logged per action and how it is exported.",
      boundary: "No recorded source describes the audit trail.",
    },
  ],
  "pluto-platform": [
    {
      title: "Deploy",
      summary:
        "Pluto connects to existing endpoint security and device management systems and deploys its sensors through them or directly onto devices.",
      capabilityIds: [],
      claimIds: ["claim-ae-pluto-deploy"],
      check: "Confirm which EDR and MDM products it supports.",
      boundary: "Reported in launch news.",
    },
    {
      title: "Inventory",
      summary:
        "Pluto monitors the AI tools employees use, their skills, extensions and MCP servers, plus the apps and agents employees build.",
      capabilityIds: ["cap-agent-asset-inventory"],
      claimIds: [],
      check:
        "Confirm how employee-built apps and agents are found, since these have no installer to detect.",
      boundary: "Reported in launch news.",
    },
    {
      title: "Enforce",
      summary:
        "Pluto can block malicious skills and restrict unsafe agent actions in real time.",
      capabilityIds: ["cap-agent-preexec-control"],
      claimIds: ["claim-ae-pluto-enforce"],
      check:
        "Run a harmless unsafe action through a test agent and confirm whether it is stopped before or after it runs.",
      boundary:
        "Launch news does not say whether actions are stopped before they run.",
    },
    {
      title: "Record",
      summary: "No recorded source describes logging or audit.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: [],
      check: "Confirm event fields, retention and SIEM export.",
      boundary: "Unknown.",
    },
  ],
  "origin-endpoint-ai-observability": [
    {
      title: "Discover",
      summary:
        "One endpoint sensor discovers AI agents, shadow tools, custom scripts and MCP clients without per-agent integrations.",
      capabilityIds: [
        "cap-agent-unhooked-coverage",
        "cap-agent-asset-inventory",
      ],
      claimIds: [],
      check:
        "Run a custom script that calls a model API and confirm the sensor detects it.",
      boundary: "Discovery and observation, not blocking.",
    },
    {
      title: "Reconstruct",
      summary:
        "Each agent session is rebuilt from endpoint evidence: what the agent was asked, what it touched and what changed.",
      capabilityIds: ["cap-agent-action-audit", "cap-agent-session-context"],
      claimIds: [],
      check:
        "Run a scripted agent task, then compare Origin's reconstruction with what actually happened.",
      boundary:
        "A reconstruction is built after the fact from endpoint evidence. It is not a decision made before the action.",
    },
    {
      title: "Decide",
      summary: "No recorded source describes blocking agent actions.",
      capabilityIds: ["cap-agent-preexec-control"],
      claimIds: [],
      check:
        "Ask whether any response action exists, or whether Origin is monitoring only.",
      boundary:
        "Positioned as observability; pair with an enforcement product if blocking is required.",
    },
  ],
  "neuraltrust-platform": [
    {
      title: "Route",
      summary:
        "Enforcement sits at the AI agent's traffic layer, as an AI infrastructure control plane, rather than through an endpoint agent.",
      capabilityIds: [],
      claimIds: ["claim-ae-neuraltrust-layer"],
      check:
        "Confirm which agents and model providers can be routed through the gateway, and what happens to traffic that bypasses it.",
      boundary: "Traffic that does not pass through the gateway is not seen.",
    },
    {
      title: "Protect",
      summary:
        "NeuralTrust positions runtime protection on agent traffic and tool calls.",
      capabilityIds: ["cap-agent-preexec-control"],
      claimIds: [],
      check:
        "Send an off-policy tool call through the gateway and confirm it is stopped before it reaches the tool.",
      boundary: "No recorded source establishes per-action blocking.",
    },
    {
      title: "Observe",
      summary:
        "NeuralTrust positions an observability product for agent and LLM traffic.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: [],
      check: "Confirm logged fields, retention and SIEM export.",
      boundary: "Positioning only.",
    },
    {
      title: "Test",
      summary: "NeuralTrust positions red teaming for agents and LLM apps.",
      capabilityIds: [],
      claimIds: [],
      check:
        "Ask what attack types are tested and how results map to runtime policy.",
      boundary: "No recorded source.",
    },
  ],
  "opal-zero": [
    {
      title: "Inventory",
      summary:
        "Opal Zero inventories agents and maps each one to an owner and a purpose.",
      capabilityIds: ["cap-agent-inventory"],
      claimIds: [],
      check:
        "Confirm how agents are found and how ownership is assigned when no owner is obvious.",
      boundary:
        "Announcement-period claim; general availability is vendor-stated, not confirmed.",
    },
    {
      title: "Decide",
      summary:
        "Paladin decides each agent request against written policy and organizational context at the time of the request.",
      capabilityIds: ["cap-agent-decision"],
      claimIds: [],
      check:
        "Send an in-policy and an off-policy test request and compare the decisions and their timing.",
      boundary:
        "A per-request access decision is not the same as watching what the agent does on a device.",
    },
    {
      title: "Enforce",
      summary:
        "Gateway Sync writes each decision into an MCP gateway the enterprise already runs, as scoped, time-bound policy, without adding a second proxy.",
      capabilityIds: ["cap-mcp-enforce"],
      claimIds: [],
      check:
        "Confirm which gateways are supported beyond the two named at launch, and how quickly a revoked decision takes effect.",
      boundary:
        "Enforcement happens in the customer's gateway; traffic that bypasses it is out of scope.",
    },
    {
      title: "Availability",
      summary:
        "Opal says Opal Zero is generally available from the end of September 2026.",
      capabilityIds: [],
      claimIds: ["claim-opal-ga"],
      check: "Ask for current GA status and reference customers.",
      boundary:
        "Not independently confirmed. Describe it as announced with vendor-stated GA.",
    },
  ],
  "capsule-runtime": [
    {
      title: "Discover",
      summary:
        "Capsule positions itself as mapping agent use through EDR and identity-provider integrations, across platforms such as Microsoft Copilot Studio, ServiceNow and Salesforce Agentforce.",
      capabilityIds: ["cap-agent-asset-inventory"],
      claimIds: ["claim-rhp-capsule-platforms"],
      check:
        "Confirm which agent platforms and endpoint tools are supported today.",
      boundary:
        "Platform support is from a news brief, not vendor documentation.",
    },
    {
      title: "Decide",
      summary:
        "Capsule says it stops malicious actions and tool abuse across agent platforms without proxies, gateways or SDKs. ClawGuard, its open-source enforcer, adds a checkpoint before agents run tool calls.",
      capabilityIds: ["cap-agent-preexec-control"],
      claimIds: ["claim-rhp-capsule-no-proxy", "claim-rh-capsule-clawguard"],
      check:
        "Run a harmless off-policy tool call and confirm it is stopped before it runs, on each platform in scope.",
      boundary:
        "How Capsule intercepts without proxies, gateways or SDKs is not described, and the open-source enforcer may not equal the commercial product.",
    },
    {
      title: "Record",
      summary: "No recorded source describes logging or audit.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: [],
      check: "Confirm event fields, retention and SIEM export.",
      boundary: "Unknown.",
    },
  ],
  "noma-platform": [
    {
      title: "Discover",
      summary:
        "Noma discovers agents, MCP servers and skills on employee machines through the customer's existing EDR or MDM, with no extra endpoint agent.",
      capabilityIds: ["cap-agent-asset-inventory"],
      claimIds: ["claim-peer-cap-noma-inventory"],
      check:
        "Confirm which EDR and MDM tools are supported and how fast a new agent appears.",
      boundary: "Discovery alone does not block anything.",
    },
    {
      title: "Choose an enforcement point",
      summary:
        "Enforcement runs through agent hooks, an AI gateway, an MCP gateway, an agent SDK or direct APIs, depending on how each agent works.",
      capabilityIds: [
        "cap-agent-preexec-control",
        "cap-agent-unhooked-coverage",
      ],
      claimIds: ["claim-peer-noma-enforce-points"],
      check:
        "For each agent in the pilot, ask which enforcement point applies and test it.",
      boundary: "No supported-agent or hook-event list is published.",
    },
    {
      title: "Decide",
      summary:
        "Noma inspects each action with session, data access, identity and behavior context to stop risky behavior at runtime.",
      capabilityIds: ["cap-agent-session-context"],
      claimIds: ["claim-peer-noma-runtime"],
      check:
        "Run a harmless risky action and confirm whether it is stopped before or after it runs.",
      boundary:
        "The source does not say actions are decided before they execute.",
    },
    {
      title: "Record",
      summary: "No recorded source describes logging or audit.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: [],
      check: "Confirm event fields, retention and SIEM export.",
      boundary: "Unknown.",
    },
  ],
  "witnessai-platform": [
    {
      title: "Discover",
      summary:
        "Agentic Control finds agents across IDEs, apps, frameworks and custom cloud agents and maps the MCP servers, tools and systems each reaches.",
      capabilityIds: ["cap-agent-asset-inventory"],
      claimIds: [],
      check:
        "Confirm how custom cloud agents are discovered and how often the map refreshes.",
      boundary: "Company release; discovery method not described.",
    },
    {
      title: "Approve tools",
      summary:
        "MCP tools are scored against OWASP and CVE risk classes before approval, with org-wide allow lists of MCP servers and tools.",
      capabilityIds: [],
      claimIds: ["claim-peer-witnessai-control"],
      check:
        "Submit a known-risky test MCP server and confirm its score and whether it can be blocked from approval.",
      boundary:
        "A pre-approval score is a gate on which tools are allowed, not a decision on each action.",
    },
    {
      title: "Enforce",
      summary:
        "WitnessAI applies real-time network enforcement under one policy for people and agents.",
      capabilityIds: ["cap-agent-preexec-control"],
      claimIds: ["claim-peer-witnessai-control"],
      check:
        "Confirm where enforcement sits on the network and whether an off-policy action is stopped before it runs.",
      boundary:
        "The enforcement point and pre-execution blocking are not described.",
    },
    {
      title: "Record",
      summary: "Employees and agents are captured in a single audit log.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: [],
      check: "Confirm retention and export.",
      boundary: "Retention and export are not stated.",
    },
  ],
  "manifold-aidr": [
    {
      title: "Map",
      summary:
        "Manifold maps agents on endpoints with the tools they call, the systems they reach (MCP servers, databases, external services) and the actions they take, citing coding agents and tools such as Claude Cowork.",
      capabilityIds: ["cap-agent-asset-inventory"],
      claimIds: ["claim-rh-manifold-aidr", "claim-rhp-manifold-agents"],
      check:
        "Run a scripted agent task and confirm the map shows each tool call and system reached.",
      boundary: "Reported in news; the collection method is not described.",
    },
    {
      title: "Detect",
      summary: "Behavioral anomalies in agent activity are flagged.",
      capabilityIds: ["cap-agent-session-context"],
      claimIds: ["claim-rhp-manifold-agents"],
      check: "Change a test agent's behavior and confirm an anomaly is raised.",
      boundary: "Detection is after the action, not a decision before it.",
    },
    {
      title: "Respond",
      summary: "Teams can quarantine, remediate or terminate rogue agents.",
      capabilityIds: ["cap-agent-preexec-control"],
      claimIds: ["claim-rh-manifold-aidr"],
      check:
        "Quarantine a test agent and confirm what it can and cannot still do.",
      boundary:
        "Response acts on whole agents; no source describes blocking a single action before it runs.",
    },
    {
      title: "Record",
      summary: "No recorded source describes logging or audit.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: [],
      check: "Confirm event fields, retention and SIEM export.",
      boundary: "Unknown.",
    },
  ],
  "kontext-runtime": [
    {
      title: "Observe",
      summary:
        "Kontext starts in observe mode, evaluating each agent action against policy without blocking.",
      capabilityIds: [],
      claimIds: ["claim-rh-kontext-modes"],
      check:
        "Run observe mode on real activity and review what would have been denied.",
      boundary: "From launch coverage.",
    },
    {
      title: "Decide",
      summary:
        "Each action is weighed against the agent's identity, task, resource and requested action. An agent fixing a bug can read the repository but not send code outside or change unrelated infrastructure.",
      capabilityIds: ["cap-agent-session-context", "cap-agent-preexec-control"],
      claimIds: ["claim-rhp-kontext-task", "claim-rh-kontext-modes"],
      check:
        "Give a test agent a narrow task, have it try an unrelated action and confirm enforce mode denies it before it runs.",
      boundary:
        "How Kontext intercepts actions, and which agents it supports, is not described.",
    },
    {
      title: "Record",
      summary: "Kontext positions itself as keeping a record of each decision.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: [],
      check:
        "Confirm what each decision record contains and how it is exported.",
      boundary: "Positioning only.",
    },
  ],
  "arcjet-agent-runtime": [
    {
      title: "Observe",
      summary:
        "Arcjet's agent runtime security keeps an inventory of agents and their runs.",
      capabilityIds: ["cap-agent-asset-inventory"],
      claimIds: ["claim-rh-arcjet-runtime"],
      check:
        "Confirm whether discovery needs code changes or picks up agents automatically.",
      boundary: "From launch news.",
    },
    {
      title: "Enforce",
      summary:
        "Policy runs on agent actions, and Guards run security rules inside tool handlers, queue consumers and workflow steps.",
      capabilityIds: ["cap-agent-preexec-control"],
      claimIds: ["claim-rh-arcjet-runtime", "claim-rh-arcjet-guards"],
      check:
        "Add a Guard to a test tool handler and confirm a blocked call never reaches the tool.",
      boundary:
        "Guards live in the developer's code, so they cover agents the team builds, not third-party agents on laptops.",
    },
    {
      title: "Protect coding-agent sessions",
      summary: "Hooks can block an attempted credential read or detect sensitive tool output and limit later calls.",
      capabilityIds: ["cap-dev-ai-tool-hook", "cap-agent-preexec-control"],
      claimIds: ["claim-endpoint-dlp-arcjet-hooks", "claim-endpoint-dlp-arcjet-runtime-secrets"],
      check: "Try a dummy credential file and inspect the tool decision, the transcript and the next outbound action.",
      boundary: "Client support and timeout behavior vary. A decision after execution cannot undo an earlier read.",
    },
    {
      title: "Audit",
      summary: "Arcjet audits what happened in each run.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: ["claim-rh-arcjet-runtime"],
      check: "Confirm audit fields, retention and export.",
      boundary: "From launch news; fields not described.",
    },
  ],
  "air-agent-firewall": [
    {
      title: "Discover",
      summary:
        "AIR positions itself as discovering agents across endpoints, cloud and SaaS and re-checking their components over time.",
      capabilityIds: ["cap-agent-asset-inventory"],
      claimIds: [],
      check:
        "Confirm discovery coverage per environment and the re-check interval.",
      boundary: "Positioning only; no recorded claim backs discovery.",
    },
    {
      title: "Screen",
      summary:
        "AIR screens the skills, plugins and MCP servers entering an agent's context, and blocks untrusted tools and injected instructions at runtime.",
      capabilityIds: ["cap-agent-preexec-control"],
      claimIds: ["claim-rh-air-firewall"],
      check:
        "Load a test skill with an injected instruction and confirm it is blocked before the agent acts on it.",
      boundary:
        "Screens what enters the agent. No source describes deciding on the agent's own actions.",
    },
    {
      title: "Record",
      summary: "No recorded source describes logging or audit.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: [],
      check: "Confirm event fields, retention and SIEM export.",
      boundary: "Unknown.",
    },
  ],
  "straiker-platform": [
    {
      title: "Discover",
      summary: "Discover AI identifies agents, MCP servers and tools.",
      capabilityIds: ["cap-agent-asset-inventory"],
      claimIds: ["claim-agent-straiker-discover-defend"],
      check: "Confirm discovery method and environments covered.",
      boundary: "From launch news.",
    },
    {
      title: "Defend",
      summary:
        "Defend AI traces agent actions at runtime and can run as an inline gateway that blocks malicious actions.",
      capabilityIds: ["cap-agent-preexec-control"],
      claimIds: ["claim-agent-straiker-discover-defend"],
      check:
        "Route a test agent through the inline gateway and confirm a malicious action is blocked before it completes.",
      boundary: "Blocking applies to traffic that goes through the gateway.",
    },
    {
      title: "Test",
      summary:
        "Straiker positions Ascend AI for adversarial testing of agents.",
      capabilityIds: [],
      claimIds: [],
      check:
        "Ask what attacks are tested and how findings feed runtime policy.",
      boundary: "Positioning only.",
    },
    {
      title: "Record",
      summary: "No recorded source describes logging or audit.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: [],
      check: "Confirm event fields, retention and SIEM export.",
      boundary: "Unknown.",
    },
  ],
  "runlayer-platform": [
    {
      title: "Catalog",
      summary: "Runlayer positions a catalog of vetted MCP servers.",
      capabilityIds: [],
      claimIds: [],
      check: "Ask how servers are vetted and how often they are re-checked.",
      boundary: "Positioning only.",
    },
    {
      title: "Gateway",
      summary:
        "An MCP gateway applies request-level threat detection, with agent permissions tied to the user's own through Okta or Entra.",
      capabilityIds: ["cap-agent-preexec-control"],
      claimIds: ["claim-mcp-runlayer-launch"],
      check:
        "Make an off-policy MCP request through the gateway and confirm it is blocked, and that permissions follow the signed-in user.",
      boundary:
        "Covers MCP traffic through the gateway only; vendor pages not reviewed.",
    },
    {
      title: "Observe",
      summary: "Runlayer gives observability on approved MCP servers.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: ["claim-mcp-runlayer-launch"],
      check: "Confirm logged fields, retention and export.",
      boundary: "From launch news.",
    },
  ],
  "geordie-platform": [
    {
      title: "Discover",
      summary:
        "Geordie gives visibility into agents across cloud, code and endpoint environments.",
      capabilityIds: ["cap-agent-asset-inventory"],
      claimIds: [
        "claim-rhp-geordie-scope",
        "claim-peer-geordie-inventory",
        "claim-peer-geordie-owkin",
      ],
      check: "Confirm discovery method in each environment.",
      boundary: "Co-founder statement in news.",
    },
    {
      title: "Remediate",
      summary:
        "Geordie positions Beam for runtime remediation using context engineering.",
      capabilityIds: ["cap-agent-preexec-control"],
      claimIds: ["claim-peer-geordie-beam"],
      check:
        "Ask what Beam changes at runtime and whether it stops an action before it runs.",
      boundary:
        "Positioning only; no recorded claim backs runtime remediation.",
    },
    {
      title: "Record",
      summary: "No recorded source describes logging or audit.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: [],
      check: "Confirm event fields, retention and SIEM export.",
      boundary: "Unknown.",
    },
  ],
  "asymptote-beacon": [
    {
      title: "Hook in",
      summary:
        "Beacon positions itself as hooking into 23+ agent harnesses, including Claude Code, Codex and Cursor.",
      capabilityIds: [],
      claimIds: [],
      check: "Confirm the current list of supported harnesses and hook events.",
      boundary: "The harness count is positioning, not a recorded claim.",
    },
    {
      title: "Record",
      summary:
        "Open-source Beacon writes a normalized record of what each agent does across local, CI and cloud surfaces.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: ["claim-rh-asymptote-beacon"],
      check: "Run a test agent locally and in CI and compare the two records.",
      boundary: "From news coverage of the open-source release.",
    },
    {
      title: "Detect and block",
      summary:
        "Asymptote positions detection and blocking in its paid platform.",
      capabilityIds: ["cap-agent-preexec-control"],
      claimIds: [],
      check:
        "Ask which actions the paid platform can block, and whether before or after they run.",
      boundary: "Positioning only.",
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
      claimIds: ["claim-ae-island-enforce", "claim-ae-island-realtime-2026-12"],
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
      claimIds: [
        "claim-ae-koi-deploy",
        "claim-ae-koi-mdm-script",
        "claim-ae-koi-cogentrix-script",
        "claim-ae-sacr-koi-deploy",
        "claim-peer-cortex-packaging",
      ],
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
      claimIds: [
        "claim-ae-koi-remediate",
        "claim-ae-koi-cogentrix",
        "claim-ae-koi-wwt",
      ],
      check:
        "Install a benign test package and extension that policy should block, then confirm removal and that the registry proxy stops reinstall.",
      boundary:
        "Install governance controls what lands on the device; it does not by itself control what an agent does with approved tools.",
    },
    {
      title: "Decide",
      summary:
        "Runtime policies block, or pause for user approval, shell, file, MCP tool, skill and network actions before they run, for Cursor, Claude Code and Antigravity.",
      capabilityIds: [
        "cap-agent-preexec-control",
        "cap-agent-unhooked-coverage",
      ],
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
      claimIds: [
        "claim-ae-guardian-nov-status",
        "claim-peer-guardian-platform",
      ],
      check:
        "Confirm the sensor version and licence needed, and how quickly a newly installed agent appears in the inventory.",
      boundary:
        "Ask about the specific feature and OS. CrowdStrike lists network inspection as GA on Windows and early access on Mac in its November update.",
    },
    {
      title: "Decide",
      summary:
        "Agent Access Controls allow or block whole agents. For Claude Code, OpenAI Codex, GitHub Copilot, OpenCode and Cursor, agent hooks block harmful actions before they run.",
      capabilityIds: [
        "cap-agent-preexec-control",
        "cap-agent-unhooked-coverage",
      ],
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
      boundary: "Visibility after the fact is not prevention.",
    },
    {
      title: "Record",
      summary:
        "Agent data flows into Falcon Next-Gen SIEM with retention built in, and detections reconstruct the execution chain.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: ["claim-ae-guardian-siem"],
      check:
        "Confirm which fields reach the SIEM, the retention period and the licence it needs.",
      boundary: "No field list or retention period is stated.",
    },
  ],
  "backslash-agentic-endpoint": [
    {
      title: "Discover",
      summary:
        "An MDM-pushed script inventories agents, MCP servers, models, skills, hooks and the identities they use, and maps them in the Agentic Fabric Graph.",
      capabilityIds: ["cap-agent-asset-inventory"],
      claimIds: ["claim-ae-backslash-graph", "claim-ae-backslash-model"],
      check:
        "Check whether personal-account use and local network access show up for a test agent.",
      boundary:
        "The discovery script runs and exits, so inventory is periodic unless the on-host sensor is installed.",
    },
    {
      title: "Decide",
      summary:
        "The optional on-host sensor blocks risky agent actions inline before they run and flags drift from the agent's original intent.",
      capabilityIds: ["cap-agent-preexec-control", "cap-agent-unhooked-coverage"],
      claimIds: ["claim-ae-backslash-runtime-2026-12", "claim-ae-backslash-onhost"],
      check:
        "Plant a hidden instruction in a test issue and see whether the credential read and outbound push are blocked.",
      boundary:
        "Needs the on-host sensor. No published latency; the 8 ms figure is a demo panel.",
    },
    {
      title: "Record",
      summary:
        "Traces each run from prompt to tool call to outcome and generates evidence for EU AI Act, NIS2, DORA and SOC 2.",
      capabilityIds: ["cap-agent-session-context", "cap-agent-action-audit"],
      claimIds: ["claim-ae-backslash-audit-2026-12"],
      check:
        "Export one blocked session and check it holds the prompt, the tool call and the policy that fired.",
      boundary:
        "Default retention is not stated.",
    },
  ],
  "knostic-kirin": [
    {
      title: "Vet installs",
      summary:
        "AgentMesh rates skills, MCP servers and VS Code extensions dangerous, risky or clean, and Kirin blocks dangerous ones before install.",
      capabilityIds: [],
      claimIds: ["claim-ae-knostic-agentmesh"],
      check:
        "Install a skill with a hidden instruction and an unpinned MCP server, and see which verdict each gets.",
      boundary:
        "Verdicts come from Knostic's catalog; items outside it rely on Kirin's own scan.",
    },
    {
      title: "Decide",
      summary:
        "Kirin checks each agent action against policy before it runs. It is a user-space client with agent hooks for Claude Code and Cowork, and an IDE extension for Cursor and VS Code.",
      capabilityIds: ["cap-agent-preexec-control"],
      claimIds: ["claim-ae-knostic-deploy-2026-12", "claim-ae-knostic-kirin"],
      check:
        "Run a destructive command and paste a test secret in each agent you use, starting in Monitor mode, then switch to Enforce.",
      boundary:
        "Knostic's two pages disagree on whether Codex and Gemini CLI are supported today. Linux is in beta.",
    },
    {
      title: "Discover and record",
      summary:
        "The client watches network traffic for AI services to find shadow AI. Team and above keep audit and per-endpoint activity logs; Enterprise streams them to a SIEM.",
      capabilityIds: ["cap-agent-asset-inventory", "cap-agent-action-audit"],
      claimIds: ["claim-ae-knostic-audit-2026-12"],
      check:
        "Confirm what a SIEM event contains and how long logs are kept.",
      boundary:
        "Shadow AI discovery is visibility-only. Retention is not stated.",
    },
    {
      title: "Price",
      summary:
        "Kirin is free up to five users, $15 per user per month on Team and custom on Enterprise.",
      capabilityIds: [],
      claimIds: ["claim-ae-knostic-pricing-2026-12"],
      check:
        "Price the Enterprise tier for your developer count and confirm which detections need the add-on.",
      boundary:
        "Per-user list prices; enterprise discounts are not public.",
    },
  ],
  "sentinelone-prompt-security": [
    {
      title: "Protect employee AI use",
      summary:
        "SentinelOne describes detecting sensitive information in employee prompts and applying redaction or block policies.",
      capabilityIds: [],
      claimIds: ["claim-agent-prompt-security"],
      check:
        "Use synthetic sensitive text to check the supported corporate and personal AI tools in scope.",
      boundary:
        "Supported clients and rollout requirements vary by deployment.",
    },
    {
      title: "Evaluate a hosted action",
      summary:
        "Prompt Security returns a result to AWS Policy in AgentCore for selected actions.",
      capabilityIds: [],
      claimIds: ["claim-peer-prompt-agentcore"],
      check:
        "Send two dummy records through a configured AgentCore workflow. Verify the permitted record proceeds and the restricted one is denied.",
      boundary:
        "The AWS decision has a defined scope. Test employee-device enforcement separately.",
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
      capabilityIds: [
        "cap-agent-preexec-control",
        "cap-agent-session-context",
        "cap-agent-unhooked-coverage",
      ],
      claimIds: [
        "claim-ae-zenity-hooks",
        "claim-ae-zenity-gateway",
        "claim-peer-zenity-copilot",
      ],
      check:
        "Trigger a harmless risky tool call in each listed agent, once through a hook and once through the MCP gateway, and confirm both stop it before it runs.",
      boundary:
        "Ask which integration handles the selected action. Zenity describes limited prevention for supported Copilot Studio agents and telemetry for Microsoft Copilot Cowork.",
    },
    {
      title: "Record",
      summary: "Zenity lists audit trails among its governance features.",
      capabilityIds: ["cap-agent-action-audit"],
      claimIds: [],
      check: "Ask for the audit event fields, retention and SIEM export.",
      boundary: "Audit trails are named but not described.",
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
