---
id: "ai-coding-assistant-security"
type: "category"
name: "AI coding assistant security"
layer: "core"
vendors: 21
---

# AI coding assistant security

Controls for coding agents such as Cursor, Claude Code, Copilot and Codex: what they may run on a developer's machine, which skills and MCP servers they load, and what reaches the repository. Scoped to software development; general agent runtime control is a separate category. Proposed 2026-12-04; taxonomy review pending.

**Buyer question:** What can our coding agents run, install and commit, and who approved it?

**Usual owner:** AppSec or DevSecOps, with platform or developer productivity.

**Budget source:** AppSec or the AI coding tool rollout. Hypothesis; verify with the buyer.

## Owning seats

- AppSec lead (`appsec`)
- AI security (`ai-security`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

- BlueFlag Security: BlueFlag positions its platform as a system of record for developer risk across human developers, non-human identities, AI coding agents, tools and pipelines. It discovers agents, maps their access and behavior, labels AI-authored changes, and supports guided or automated remediation.
- Qodo: AI code review platform that checks pull requests and IDE changes for bugs, missing tests and violations of team and security rules.
- Corridor: Code security for AI coding agents: guardrails that steer agents toward secure code and checks before changes ship.

## Vendors (adjacent)

- Snyk
- Semgrep
- Cycode
- Chainguard
- Endor Labs
- Arnica
- Aikido Security
- Legit Security
- Socket
- Backslash Security
- Knostic
- Arcjet
- Sondera
- Ovalix
- Autonomous Security
- Agentic Fabriq
- Unbound
- Metano

## What buyers do instead

- Managed settings in the coding agent itself. Good enough when: One coding agent, rolled out with central settings. Breaks when: Several coding agents, or developers can change the settings. — hypothesis
- Rely on repository checks: review, secret scanning and CI. Good enough when: The main worry is what reaches the repository. Breaks when: The agent does damage on the laptop before anything is committed. — hypothesis

## Objections

_None recorded._

## Triggers

- A company-wide coding agent rollout
- A secret or destructive command from an agent
- Untrusted skills or MCP servers in developer setups

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
