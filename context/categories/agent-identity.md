---
id: "agent-identity"
type: "category"
name: "AI agent identity and runtime authorization"
layer: "core"
vendors: 52
---

# AI agent identity and runtime authorization

Inventory and registration of agents, autonomous identity, delegated authorization (on behalf of a user), agent-to-agent delegation, resource token issuance, MCP gateways and request-time policy. Agent identity providers (AIdP) are an emerging vendor framing. Identity issuance and enforcement of a tool action are separate controls.

**Buyer question:** Which agent is this, who authorized it, and what may it do on this call?

**Usual owner:** Identity plus the AI platform owner. Security often gets pulled in after a pilot.

**Budget source:** Unsettled. It may come from IGA, NHI, or an AI platform budget. Ask before you assume.

## Owning seats

- Identity security lead (`identity-security`)
- AI security (`ai-security`)
- AI platform owner (`ai-owner`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

- C1: Formerly ConductorOne. Public pages describe an identity governance platform for human, non-human, and agent identities, including requests, reviews, and just-in-time grants. Treat detailed breadth as vendor-published until a design review. Workday signed a definitive agreement to acquire C1 on 12 Oct 2026 (announced 13 Oct 2026), expected to close by 31 Jan 2027; until a close is announced, treat C1 as an independent vendor.
- Opal Security: Access governance company. Opal Zero, announced 17 Sep 2026, is described as just-in-time governance for AI agents, with a decision per request and enforcement in an existing MCP gateway. The core Opal platform's human JIT depth is not separately sourced in this seed.
- Astrix Security: NHI and agent-security vendor. The homepage describes an inventory of AI agents, MCP servers, and non-human identities, and says Astrix is now part of Cisco. Cisco's 29 Jun 2026 update says the acquisition is complete. New standalone licenses ended 30 Jun 2026. Owner assignment and decommissioning are not on the homepage. Cisco's capability list is not a checked product cell. As of 4 Dec 2026, astrix.security redirects to Cisco Identity Intelligence; capability claims reflect the 26 Oct 2026 homepage.
- Keycard: Agent identity and access platform. Its docs describe policy evaluated at credential issuance and separate enforcement through a coding CLI, MCP Gateway or server SDK. Only the documented gateway path checks each individual tool call by default.
- NewCore: Tel Aviv and San Francisco identity platform built to authenticate, govern and control humans, machines and AI agents under one architecture, rather than extending a human-workforce directory.
- JumpCloud: Cloud identity, access and device management vendor. Agentic IAM (launched April 2026, extended September 2026) discovers agents, registers them as identities with a required human owner, and governs their access alongside employees and devices.
- Agentic Fabriq: Brokered access control for AI agents. For coding agents on developer machines, it ties each session to a named developer through OAuth, keeps provider credentials in a vault and injects them server-side, and logs every call.
- Permit.io: Permit MCP Gateway gives each AI agent an identity delegated from a person and evaluates every MCP tool call against policy outside the model. It provides trust levels, consent, and an audit log for agent actions.
- Arcade.dev: Arcade positions itself as an actions runtime and authorization layer that lets agents use enterprise tools on behalf of authenticated users. It centralizes authentication, authorization, policy enforcement, tool execution, and governance for production agents.
- Hush Security: Identity platform for AI agents and non-human identities. The homepage leads with "IAM for AI agents" and groups the product into three layers: securing agents (discovery, an Agent Identity Provider and an access gateway), securing NHIs (runtime inventory, owners and lifecycle) and secretless access (verified workload identity and just-in-time credentials). The September 2025 launch led with replacing vault-managed static secrets; agent identity became the headline in 2026.
- P0 Security: Just-in-time privileged access vendor now leading with runtime access control for AI agents. The Runtime Access platform names Access Management, Privilege Governance, Policy Studio and Inventory modules and applies one authorization model to users, machines and agents: discover identities and access paths, authorize each action at runtime with JIT privilege, deny or review, and log the full action chain.
- SGNL: Continuous Identity: a runtime access enforcement layer between identity providers and the SaaS and hyperscaler resources that people, NHIs and AI agents reach, granting, denying or revoking access as risk changes. Acquired by CrowdStrike (announced 8 Jan 2026, closed 20 Feb 2026); sgnl.ai now serves CrowdStrike Falcon Next-Gen Identity Security.
- aizome: Identity-first governance platform for enterprise AI agents: discovers agents, MCP servers and skills through existing IdP, MDM, EDR and CASB tools; gives each agent a scoped identity inherited from its user; and authorizes every action at runtime through its LLM and MCP gateways, with intent checks and token and cost limits.
- Ory: API-first, open-source-rooted identity and access management for customers, business customers and AI agents: Customer Identity (CIAM), B2B Identity, and AI Agent Identity, deployable as open source, a supported enterprise build (OEL) or the managed Ory Network.

## Vendors (adjacent)

- Omada
- Microsoft
- Palo Alto Networks
- Descope
- Akeyless
- Entro Security
- Oasis Security
- Aembit
- Lakera
- Robust Intelligence
- Noma Security
- Strata Identity
- Cerbos
- Kontext Security
- Runlayer
- Defakto
- Riptides
- AuthMind
- Anthropic
- OpenAI
- Tego AI
- Agen.co
- Marquor
- Highflame
- Rig Security
- BotAris
- Linx Security
- Permiso Security
- Reco
- Oak
- Unosecur
- Xage Security
- Pomerium
- Obot
- Lunar.dev
- WhiteMatter
- Logto
- Strivacity

## What buyers do instead

- Treat agents as ordinary service accounts. Good enough when: A few internal agents with fixed, narrow permissions. Breaks when: Agents act on behalf of users, chain tools, or need per-request decisions. — hypothesis

## Objections

- "It's too early to buy for AI agents." — hypothesis

## Triggers

- MCP servers in the enterprise
- Agent pilots with standing tokens
- Board question on AI access
- Teams start deploying AI agents or MCP servers with access to internal systems.

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
