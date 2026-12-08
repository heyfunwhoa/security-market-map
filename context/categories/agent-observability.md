---
id: "agent-observability"
type: "category"
name: "Agent observability"
layer: "core"
vendors: 3
---

# Agent observability

A record of what agents were asked, what they did and what changed, for investigation, debugging and audit. Observability explains after the fact; it does not decide whether an action runs. That is agentic runtime enforcement. Proposed 2026-12-04; taxonomy review pending.

**Buyer question:** When an agent did something unexpected, can we reconstruct exactly what happened?

**Usual owner:** Security operations for investigation, platform engineering for debugging.

**Budget source:** SecOps tooling, observability or AI platform. Hypothesis; verify with the buyer.

## Owning seats

- AI platform owner (`ai-owner`)
- SOC manager (`soc-lead`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

_None recorded._

## Vendors (adjacent)

- Origin
- Asymptote Labs
- Certiv

## What buyers do instead

- Send agent tool logs to the SIEM and query them. Good enough when: Agents already write structured logs. Breaks when: Logs miss the prompt and context, so nobody can tell why the agent acted. — hypothesis
- Use existing tracing for agent runs. Good enough when: The agents are services the team built and already traces. Breaks when: Agents run on laptops or in vendor tools the tracing can't reach. — hypothesis

## Objections

_None recorded._

## Triggers

- An agent changed something nobody can explain
- Audit asks what agents did
- Agents moving from pilot to production

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
