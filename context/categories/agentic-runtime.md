---
id: "agentic-runtime"
type: "category"
name: "Agentic runtime enforcement"
layer: "core"
vendors: 123
---

# Agentic runtime enforcement

A check on a live agent action before it completes. Directory, governance, privileged access, and non-human inventory remain necessary and do not decide whether that action should continue. This map does not score the control.

**Buyer question:** Can anything stop or narrow an agent action while it is still running?

**Usual owner:** Identity security, with the team that owns the agent.

**Budget source:** Identity or a new agent-security line. Not the EDR renewal by default.

## Owning seats

- Identity security lead (`identity-security`)
- AI platform owner (`ai-owner`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

- C1: Formerly ConductorOne. Public pages describe an identity governance platform for human, non-human, and agent identities, including requests, reviews, and just-in-time grants. Treat detailed breadth as vendor-published until a design review. Workday signed a definitive agreement to acquire C1 on 12 Oct 2026 (announced 13 Oct 2026), expected to close by 31 Jan 2027; until a close is announced, treat C1 as an independent vendor.
- Opal Security: Access governance company. Opal Zero, announced 17 Sep 2026, is described as just-in-time governance for AI agents, with a decision per request and enforcement in an existing MCP gateway. The core Opal platform's human JIT depth is not separately sourced in this seed.
- Entro Security: SailPoint said on 29 Jun 2026 that it completed the Entro acquisition and that Entro's solutions are available to SailPoint customers as standalone offerings while native integration continues. entro.security presents SailPoint Entro: discovery, a human owner, lifecycle language, a Slack DLP description, and NHIDR. The product page does not restate the close date. Customer quotations and credential counts are not adopted.
- Astrix Security: NHI and agent-security vendor. The homepage describes an inventory of AI agents, MCP servers, and non-human identities, and says Astrix is now part of Cisco. Cisco's 29 Jun 2026 update says the acquisition is complete. New standalone licenses ended 30 Jun 2026. Owner assignment and decommissioning are not on the homepage. Cisco's capability list is not a checked product cell. As of 4 Dec 2026, astrix.security redirects to Cisco Identity Intelligence; capability claims reflect the 26 Oct 2026 homepage.
- Oasis Security: NHI security vendor. The about page describes discovery, owners, and lifecycle. Cyera's 3 Sep 2026 release says the acquisition is complete and that Oasis will operate as Cyera Identity. A combined enforcement workflow is not verified.
- Aembit: Aembit's non-human identity page describes policy-based, secretless, just-in-time access between workloads and resources. Its Credential Providers docs, checked 7 Dec 2026, name AWS, Azure and GCP workload identity federation and describe injecting a credential into the request after attestation. The blended identity docs also describe evaluating user and agent attributes together and downstream gateway policies. Inventory and decommissioning are not established by these sources.
- Corsha: Named in SACR's 2024 NHI guide beside Aembit for machine authentication. Its v1.26.0 docs, checked 7 Dec 2026, describe one-time MFA credentials for API calls and halting, rotating or terminating a machine from the Console.
- Apono: Cloud access and agent-runtime vendor in SACR's March 2026 runtime note. Intent-based access is their framing. It is not checked.
- Cyata: Agent-security vendor. Check Point's 12 Feb 2026 blog says it is acquiring Cyata, which it describes as discovering, understanding and governing autonomous AI agents. As of 7 Dec 2026, cyata.ai redirects to Check Point's AI security page. A close date and a Cyata-branded product were not found on a primary page.
- Keycard: Agent identity and access platform. Its docs describe policy evaluated at credential issuance and separate enforcement through a coding CLI, MCP Gateway or server SDK. Only the documented gateway path checks each individual tool call by default.
- Noma Security: Named in SACR's runtime note for agent visibility beyond an MCP gateway. AI application security and runtime enforcement are not separated by a sourced claim here.
- Bay: Bay AI Inc., Tel Aviv. Checks each action an AI agent tries to take before it runs, on laptops, cloud workloads and SaaS, under one policy set. Founded early 2026 by Unit 8200 veterans. At its 10 Nov 2026 launch, Bay disclosed $50M in total funding across a $13M seed and a $37M Series A.
- Backslash Security: Tel Aviv company founded 2022 that began in AI coding security and now calls itself an agentic AI endpoint security company: agentless discovery through MDM, an optional endpoint sensor for inline enforcement, and the Agentic Fabric Graph map of agents, MCP servers, models, skills and hooks.
- Knostic: Herndon, Virginia company securing coding assistants and cowork agents on the endpoint. Kirin runs inside the agent and checks each action against policy before it runs; AgentMesh scans skills, MCP servers and extensions and blocks dangerous ones before install.
- Pluto Security: Israeli company that came out of stealth in October 2026 with $42M. Watches the AI tools employees use, their skills, extensions and MCP servers, and the apps and agents employees build, with real-time enforcement; connects to EDR and device management to deploy its sensors.
- Origin: Formerly Prelude Security, renamed in July 2026 as an endpoint AI observability company. A single endpoint sensor discovers AI agents and reconstructs each agent session from endpoint evidence, for monitoring and investigation rather than per-agent integrations.
- Manifold: California AIDR startup (2025), CEO Neal Swaelens. Maps agents on endpoints, especially coding agents and tools like Claude Cowork and OpenClaw, with their tools, MCP servers, databases and actions, flags anomalies and can quarantine or terminate agents. $8M seed led by Costanoa (Mar 2026).
- Capsule Security: Tel Aviv startup, CEO Naor Paz. Runtime trust layer that checks each agent tool call and data access inside the execution path, with no proxy, gateway or SDK; coverage reports name Copilot Studio, ServiceNow and Agentforce. Publishes open-source ClawGuard. $7M seed (Apr 2026); advisers include Chris Krebs.
- Kontext Security: Munich company (Cobrowser Technology GmbH per one aggregator) founded by Jens Ernstberger (CEO, doctorate in cryptography) and Michel Osswald. Task-aware runtime authorization between agents and tools: each action is judged by agent identity, assigned task, resource and request, observe-first then enforce, with short-lived credentials brokered so secrets stay out of agent environments. $4M led by 42CAP (Sep 2026).
- Asymptote Labs: New York startup (2025) founded by Justin D'Souza (CEO) and Shukan Shah (CTO), backed through South Park Commons. Beacon (MIT, Go, May 2026) records agent activity from 23+ harnesses including Claude Code, Codex and Cursor into one OpenTelemetry-based schema; a paid platform adds detection and blocking. $5.5M seed led by Tower Research Ventures (Oct 2026).
- Rein Security: New York and Tel Aviv company (2024), CEO Matan Bar-Efrat. Launched in Jan 2026 with $8M for application runtime security (API security, SCA reachability), then extended its patented sidecar to where AI agents execute, plus agent supply chain security. $25M Series A co-led by Glilot and Sienna (Oct 2026), $35M total. Names Lemonade and Dun & Bradstreet.
- Geordie AI: London company (2025) founded by Henry Comfort (CEO), Benji Weber (CTO, ex-Snyk) and Hanah-Marie Darley (Chief AI Officer). Independent security and governance view of agents across cloud, code and endpoint, plus Beam runtime remediation. $6.5M seed, then a $30M Series A led by Balderton with Crosspoint, General Catalyst and Ten Eleven (May 2026); Owkin is a named customer.
- Arcjet: San Francisco developer security company founded 2023 by David Mytton (previously Server Density and Console.dev). SDKs run bot detection, rate limits, prompt-injection checks and data redaction in code; Guards (May 2026) and agent runtime security (Sep 2026) extend that into agent tool handlers and workflows. $3.6M seed led by a16z (Sep 2024) and $8.3M Series A led by Plural (Oct 2025), about $12M total.
- Eve Security: Austin company founded 2025 by Nadav Cornberg (CEO), Sharon Eilon (CRO) and Amit Eliav (CTO). Runtime layer that turns security policy into deterministic enforcement for agents on Databricks, Copilot Studio, AgentCore, Bedrock and Glean. $3M seed (LiveOak, Tau, Sep 2025) extended by $4.5M led by Run Ventures (Sep 2026) to $7.5M.
- CodeIntegrity: Founded May 2024 near Seattle by Steven Jung (CEO) and Abi Raghuram (CTO, ex-Truveta); now San Francisco. Deterministic runtime control layer that limits which systems and data an agent can reach. The Economist cited its sub-four-hour compromise of Notion's AI features. $5M seed led by Syn Ventures, $5.25M total; piloting with regulated companies.
- Sondera: Policy enforcement for AI agents using a Cedar-based harness and coding-agent hooks. Documented decisions occur around agent execution rather than relying on model instructions alone.
- Zenity: Zenity markets an AI agent security and governance platform: agent inventory, posture management, runtime boundaries and detection across SaaS, cloud and endpoint agents.
- Straiker: Straiker markets agent security in three products: Discover AI (inventory and posture), Ascend AI (adversarial testing) and Defend AI (runtime protection).
- Dash Security: Dash helps security teams see which AI agents and tools employees use, investigate what happened in a session and set rules for actions the agents can take.
- Tenet Security: Company founded in Tel Aviv and now US-based that uses a lightweight runtime sensor watching operating system behavior, network and API calls and agent reasoning to predict and block dangerous agent actions before they run.
- Sun Security: AI agent security platform covering workstations, browsers, cloud and SaaS. Its site says it learns each agent's purpose from its instructions, tools and usage, then checks every tool call, connection and resource request against that purpose before it runs.
- Mint Security: Tel Aviv AI agent security company (founded 2025) that discovers, monitors and controls agents across endpoints, SaaS and cloud. Coverage names coding and assistant agents, MCP servers and skills. Launched from stealth with $35M in seed and Series A funding.
- Tego AI: Israeli company founded July 2025 that calls its product a runtime layer for governing AI agents: it maps sanctioned and shadow agents, builds a purpose profile for each one, and limits each agent's access to the task at hand, blocking a step that drifts before it runs.
- Autonomous Security: New York company founded in 2025 as MCPTotal and renamed Autonomous Security. Native endpoint agent for macOS, Windows and Linux (one-command or MDM install) inventories AI agents, skills, plugins and MCP servers and blocks dangerous commands before they run where the agent exposes hooks; also a browser extension, MCP gateway with sandboxed hosted MCP servers and a token vault, and AI SaaS compliance-API connectors.
- Canyon Road: Execution-layer security for AI tools. Its Beacon endpoint agent for macOS and Windows attributes network, shell and file actions to the AI tool that caused them and can block or ask for approval; AgentSH covers unattended agents and Watchtower is the control plane.
- PointGuard AI: San Jose, California AI security vendor founded in 2022. Its Agentic Endpoint Security product finds coding agents, AI browsers, computer-use agents, desktop AI apps, local models and MCP servers on employee devices (macOS, Windows, Linux) and evaluates proposed commands, API requests and file changes before they execute. Deployed through Intune, Jamf, Kandji or a browser plugin.
- MagicMirror Security: Irvine, California company founded in 2024. MagicMirror for Agents is a single on-device service (Marv) with hooks, an API proxy, an MCP proxy and a browser extension that classify and policy-check AI actions locally before they execute, with redaction of sensitive data.
- Anomity: Discovers AI usage across managed endpoints, browsers and cloud tenants, and enforces policy on agent tool calls through agent hook interfaces (for example Claude Code PreToolUse), allowing or denying each call before it runs.
- Certiv: Seattle company that came out of stealth in March 2026 with a $4.2M pre-seed. Certiv Scout, a lightweight endpoint agent deployed through MDM or directly, discovers agents and watches whole sessions; the Policy Engine stops risky actions before they execute based on intent.
- Agen.co: Tel Aviv company with a US presence, founded 2019. Agen.co's gateway discovers, brokers and audits agents; AgenShield is an on-device agent that decides every agent tool call before it runs, under the same policy plane.
- Unbound: San Francisco company. Unbound AASB governs AI coding agents through the agents' own hooks and managed settings, pushed with a short MDM configuration (Jamf, Intune, Kandji): every command, file write and MCP call is checked before it runs. A gateway mode is also offered; model requests go straight to the provider.
- Evoke Security: Evoke positions itself as an Agent Detection & Response (AIDR) platform for the agentic workforce. It inventories agents, MCPs, skills and tools, monitors prompts and actions, and enforces controls across local, production and SaaS environments.
- Metano: Metano presents a unified runtime security and governance layer for agents across endpoints, cloud, coding environments and SaaS. Its platform discovers agents and their components, analyzes behavior with the Hive context graph, and applies centralized guardrails.
- Vijil: Vijil describes a trust infrastructure spanning agent development through operations. Dome provides runtime protection inside an agent process or through a trusted gateway, checking inputs, model calls, tool calls and outputs against policy.
- Marquor: Marquor provides independent authorization and signed proof for AI-agent actions. Its SDK reads agent metadata, evaluates each action against configured limits, and can allow, hold, or stop actions before they run.
- Highflame: Highflame positions its platform as security infrastructure for enterprise AI agents, combining agent discovery, verifiable identity, inline authorization, runtime controls, and signed audit evidence. Its site says actions can be allowed, redacted, held, or blocked based on policy and live signals.
- Ferentin: Ferentin provides a workforce AI-security control plane that authenticates and authorizes requests, governs LLM and MCP-server/tool access, and records every interaction before execution.
- Waxell: Waxell is a commercial control plane that evaluates model, tool and network actions before they run and can allow, hold for human approval, redact or block them, including through its MCP Gateway and endpoint product.
- Prismor: Prismor is a commercial agent/tool policy control plane that intercepts tool calls, evaluates signed per-user/team/org policies at runtime, and allows, blocks or logs actions across coding agents and MCP servers.
- HikmaAI: HikmaAI says its gateway sits between AI systems and the things they touch, inspecting and enforcing calls in real time, while HikmaEdge extends protection to AI and coding agents on employee workstations.
- Cortexa Labs: Paladin is Cortexa’s self-hosted deterministic control plane inline between agents and model APIs, tools, and MCP servers, deciding allow, deny, redact, or escalate before a call executes.
- WhiteFin: WhiteFin describes an authority layer that intercepts agent actions, RAG queries and tool calls, validates function calls against schemas at runtime, blocks destructive actions, and provides tamper-evident audit evidence.
- RuntimeAI: RuntimeAI offers an enterprise control plane with inline policy enforcement for agent and MCP interactions, behavioral baselines, DLP, compliance evidence, and sub-100ms per-agent or fleet kill switches.
- Denovo Security: Denovo says its deterministic gate intercepts agent requests, inspects prompts, tool arguments, retrieved context and destinations, and returns allow, redact, limit, hold-for-approval or block before execution while recording evidence.
- Track Security: Track discovers AI agents and enforces allow, human-review, or block decisions on each action, with tamper-evident records and hosted or self-hosted deployment across coding agents, SaaS agents, LLM gateways, and MCP tools.
- Wingback Security: Wingback discovers agents, models, and MCP servers and checks every call inline, enforcing identity, policy, content, and allowlist controls to block unauthorized tool calls, data leaks, and agent drift while retaining audit evidence.
- Agent Sentinel: Agent Sentinel authorizes every MCP and tool call before execution, injects credentials only after approval, applies cost and policy limits, and records each decision in a signed tamper-evident ledger.
- Delphi Security: Delphi says every model call, tool call and agent message is judged before execution, with policy, data protection and evidence across agentic workflows and MCP.
- Harden: Harden sits between agents and reachable systems and allows, redacts or blocks every command, data transfer or tool call before execution, with centralized enterprise policy and audit options.
- Shrike Security: Shrike declares an agent scope and enforces allow, warn, human approval or block server-side on every action, including MCP tool calls and commands, with decision records.
- BotAris: Governs what AI agents may decide: evaluates agent actions against an authority model (allow, constrain, escalate, deny) and keeps a ledger of decisions.
- Reco: SaaS security vendor now leading with AI agent security. Built on the Reco Graph, Reco Library (security integrations) and Reco Factory (integrations built in hours). Agent lines: Agent Runtime, Agent Governance and Agent Security. SaaS lines on the platform page: Application Discovery, Identity and Access Governance, Data Exposure Management and Identity Threat Detection and Response.
- aizome: Identity-first governance platform for enterprise AI agents: discovers agents, MCP servers and skills through existing IdP, MDM, EDR and CASB tools; gives each agent a scoped identity inherited from its user; and authorizes every action at runtime through its LLM and MCP gateways, with intent checks and token and cost limits.
- Virtue AI: AI runtime protection and automated validation for autonomous AI systems: agentic red teaming, agent governance and visibility, continuous validation and multimodal guardrails. Acquired by Fortinet on 17 Aug 2026; virtueai.com now serves Fortinet's FortiAIGate page.
- WhiteMatter: Agent governance across the lifecycle (formerly QuilrAI): finds every agent, tests it before it runs, decides each action at the moment it acts through a paired Guardian Agent, and tracks cost and value. One policy is enforced at the browser, endpoint, LLM and MCP gateways, SaaS, cloud and CI/CD.

## Vendors (adjacent)

- Descope
- Akeyless
- Cyera
- Natoma
- SlashID
- TrustFour
- Neo Security
- Legit Security
- Lasso Security
- Operant AI
- Bloom Security
- Ent
- NeuralTrust
- Harmonic Security
- Glow
- AIR Security
- Panguard AI
- Pillar Security
- WitnessAI
- Onyx Security
- Ultra Security
- Trent AI
- Cato Networks
- Formal
- Anthropic
- OpenAI
- Ovalix
- Raven
- Airlock Digital
- Daylight
- Agentic Fabriq
- Akto
- BlueFlag Security
- Radware
- Saf3AI
- Barndoor AI
- Arcade.dev
- Airia
- Rig Security
- Qubra
- HARBA
- DeepintShield
- KAiZAI
- Identra
- Impart
- BlueRock
- Gopher Security
- AgentBouncer
- Whiteswan
- Corridor
- Opsin
- DeepKeep
- Repello AI
- 1stProtect.ai
- Nestria AI
- Hush Security
- P0 Security
- Permiso Security

## What buyers do instead

- Agent permissions set by hand in each tool. Good enough when: A few internal agents with narrow scopes. Breaks when: Agents act for many users and need per-request decisions and logging. — hypothesis
- Allow agents and review logs afterward. Good enough when: Pilots with no sensitive data. Breaks when: An agent takes a harmful action that nobody could have stopped in time. — hypothesis

## Objections

_None recorded._

## Triggers

- Agents in production
- MCP servers nobody inventoried

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
