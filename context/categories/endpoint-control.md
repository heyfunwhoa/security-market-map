---
id: "endpoint-control"
type: "category"
name: "Endpoint control and prevention"
layer: "core"
vendors: 30
---

# Endpoint control and prevention

Controls aimed at what a device is doing above the file and the process: developer tools, SaaS, AI tools, and local agents. Endpoint detection remains the process and file record. This map does not treat the broader layer as a replacement for that record.

**Buyer question:** What is happening above the operating system, and can the device stop it?

**Usual owner:** Endpoint security, often with the team adopting coding agents.

**Budget source:** Endpoint. A specialist here is not an XDR suite unless the quote says so.

## Owning seats

- IT / corporate security (`it-security`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

- Cyberhaven: Cyberhaven describes endpoint DLP that combines content inspection with data lineage. Its AI Security offering tracks coding-agent tool calls and data access and can apply policy when agents handle sensitive files.
- Neo Security: Named by SACR as an endpoint-control specialist. Boston-based, Israeli-founded "agentic software control" company that emerged from stealth on 20 Jul 2026 with $100M (a16z, Bessemer): a full endpoint agent inventories AI agents and AI-enabled apps, scores risk, attributes actions and enforces policy on the device. Product detail in agentic-endpoint.ts.
- Bloom Security: Tel Aviv company that came out of stealth in July 2026 with a $20M seed. Inventories AI agents, MCP servers, browser extensions, IDE plugins and code packages on employee devices and sets guardrails on what agents may access, execute and transmit.
- Glow: Palo Alto company with most staff in Israel, founded 2025, that says it controls how AI agents and people do work: inventory of endpoint software and AI tools, hooks that decide coding-agent actions before they run, AI tool governance and software allowlisting. Launched July 2026 with a $180M Series A.
- Airlock Digital: Adelaide, Australia application allowlisting vendor that extends its deny-by-default endpoint control to AI agents. Its Agentic Control capability uses the existing Airlock Enforcement Agent to evaluate an agent's proposed commands before they run and returns the policy decision to the agent (Agentic Steering).
- HARBA: HARBA offers a commercial AI-security-posture platform that discovers AI assets and MCP servers and enforces signed runtime policies on AI/MCP traffic, including blocking unsafe tool calls, redaction and agent containment.
- Identra: Identra says it inventories AI across browser, endpoint, identity, SaaS and cloud, records agent runs, and enforces policy at the tool call for coding agents, MCP servers, skills and plugins.
- ThreatLocker: Zero trust endpoint platform built on application allowlisting, with storage, network, privilege and detection modules.

## Vendors (adjacent)

- Palo Alto Networks
- Cyata
- Aikido Security
- Socket
- Code42
- Backslash Security
- Knostic
- Pluto Security
- Arcjet
- Sun Security
- Autonomous Security
- Canyon Road
- PointGuard AI
- Anomity
- Certiv
- Agen.co
- Evoke Security
- Metano
- Waxell
- HikmaAI
- Remedio
- 1stProtect.ai

## What buyers do instead

- Group policy and MDM restrictions. Good enough when: Standard devices and a small set of approved apps. Breaks when: Developers, admin rights, and new tools make static rules break or get bypassed. — hypothesis
- Detect with EDR instead of preventing. Good enough when: The team prefers alerting over blocking. Breaks when: Prevention is required for unapproved software, AI tools, or ransomware. — hypothesis

## Objections

- "My team will end up supporting this." — hypothesis

## Triggers

- Coding agents on laptops
- Browser and SaaS actions EDR does not see
- Teams start deploying AI agents or MCP servers with access to internal systems.

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
