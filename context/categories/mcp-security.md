---
id: "mcp-security"
type: "category"
name: "MCP and tool security"
layer: "core"
vendors: 76
---

# MCP and tool security

Discovery and control of Model Context Protocol servers and the tools an agent can call. A gateway can enforce on traffic it sees and does not see why the agent acted. Direct access can see more of the behavior and does not by itself enforce the policy. Neither pattern is a sourced product capability here.

**Buyer question:** Which tool servers exist, and can an unapproved tool answer the agent?

**Usual owner:** AI platform or AppSec, with identity if the tool uses a credential.

**Budget source:** AI security or the agent-identity budget.

## Owning seats

- AI security (`ai-security`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

- Lasso Security: Lasso markets AI security including MCP server discovery, tool-call monitoring and an open-source MCP gateway.
- Operant AI: Operant AI markets runtime protection for AI agents, including an MCP Gateway for discovery and policy over agent-to-MCP traffic.
- AIR Security: New York company founded Feb 2026 by Unit 8200 veterans Yair Saban (CEO) and Niv Hoffman (CTO); former Disney and Costco CISO Ryan Knisley is Chief Strategy Officer. Inline firewall that vets skills, plugins, sub-agents and MCP servers before and after install and blocks what enters an agent's context. $50M across two seed rounds (Sep 2026); about 40 employees.
- Panguard AI: Panguard AI publishes PanGuard, an open-source tool that scans the skills AI agents install and guards the tool calls they make, built on its open Agent Threat Rules (ATR) format.
- Runlayer: Runlayer markets an MCP security platform: a gateway that controls which apps agents reach, threat detection on MCP requests, observability and permissions tied to the identity provider.
- Ultra Security: Platform that sits between AI agents and the MCP servers and connectors they use to enforce real-time policy, govern access, log agent activity and detect anomalies. Founding team from Vanta and Secureframe.
- Helmet Security: Washington, D.C. company that finds, monitors and controls connections between AI agents and software or data, centered on MCP servers, and can block noncompliant connections.
- Qubra: Qubra describes an enterprise real-time security proxy that governs agent interactions and tool calls, with identity-aware controls, MCP Security Gateway, approvals and zero-retention deployment.
- DeepintShield: DeepintShield is a commercial managed, hybrid or self-hosted AI-security platform applying policy at input, retrieval, action, MCP and output stages, with Allow/Deny/Require-approval decisions for agent tool calls.
- KAiZAI: KAiZAI provides a dedicated managed MCP server that authenticates agents through an identity provider, scopes access down to individual tools/functions, routes service calls, and logs prompts and tool calls to enterprise SIEMs.
- Impart: Impart provides inline, programmable runtime protection that enforces deterministic controls for LLM, MCP, agent, API, and bot traffic, blocking tool poisoning, command execution, privilege escalation, goal hijacking, and tool misuse.
- BlueRock: BlueRock scans agents, skills, tools, and MCP servers, then provides runtime visibility, real-time guardrails, isolated execution, and policy controls to stop unsafe agent actions before they occur.
- Gopher Security: Gopher discovers MCP servers and agents, assigns identity and policy to every tool call, checks prompt/tool/data/action dimensions, and allows, redacts or blocks with replayable audit records.
- AgentBouncer: AgentBouncer embeds MCP access controls that verify OAuth scopes or agent signatures, enforce per-tool policies, rate limits and replay protection, and provides paid Pro, Business and Enterprise plans.
- Whiteswan: Whiteswan's Agentic Gateway assigns cryptographic identity to agents and evaluates every MCP and A2A tool call in-line against policy before execution, allowing, denying or elevating scoped access.
- Pomerium: Identity-aware proxy that evaluates identity, context and policy on every request to private apps and services, now extended to AI agents: per-user permissions in shared ('multiplayer') agent sessions, blocking unauthorized tool calls and logging access decisions.
- Obot: Open-source enterprise AI control plane and MCP gateway: one endpoint and OAuth setup across hosted MCP servers, SSO/OIDC and role-scoped access, policies on what agents can call, full logs of tool calls and LLM requests, and discovery of shadow agents, MCPs and skills. Cloud or self-hosted.
- mcp.run: Turbo MCP: a self-hosted, standards-compliant MCP gateway and management platform with an admin-approved MCP server registry, OIDC integration, audited activity logs, DLP features and a kill switch that cuts agent access without blocking human access.
- Lunar.dev: Enterprise MCP gateway and AI control plane: agent inventory, lineage from user to agent to model to MCP server to tool, an admin-vetted MCP catalog, a risk-evaluation sandbox, and intent-aware, time-bound access controls enforced at the gateway.

## Vendors (adjacent)

- Snyk
- Bay
- Backslash Security
- Knostic
- Bloom Security
- Pluto Security
- NeuralTrust
- Harmonic Security
- Capsule Security
- Zenity
- Pillar Security
- Straiker
- Dash Security
- Sun Security
- Formal
- Ovalix
- Autonomous Security
- Canyon Road
- PointGuard AI
- MagicMirror Security
- Anomity
- Certiv
- Agen.co
- Akto
- Unbound
- Evoke Security
- Metano
- Radware
- Saf3AI
- Permit.io
- NetFoundry
- TrueFoundry
- Solo.io
- Barndoor AI
- Arcade.dev
- Airia
- Highflame
- Ferentin
- Waxell
- HARBA
- Prismor
- HikmaAI
- Cortexa Labs
- Identra
- WhiteFin
- RuntimeAI
- Denovo Security
- Track Security
- Wingback Security
- Agent Sentinel
- Delphi Security
- Harden
- Shrike Security
- aizome
- Kong
- TrojAI
- WhiteMatter

## What buyers do instead

- An approved list of MCP servers and tools. Good enough when: A few developers trying MCP. Breaks when: MCP spreads across teams and tools call internal systems. — hypothesis
- Treat MCP like any other developer tool. Good enough when: Experiments only, with no production access. Breaks when: MCP servers get credentials to real systems. — hypothesis

## Objections

- "It's too early to buy for AI agents." — hypothesis

## Triggers

- Developers adding MCP servers
- A tool returning instructions the agent obeys
- Teams start deploying AI agents or MCP servers with access to internal systems.

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
