---
id: "agent-observability"
type: "category"
name: "Agent observability"
layer: "core"
vendors: 10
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

- Arize AI: Agent observability and evaluation: traces of what an agent did, span, trace and session evals, and prompt testing before release. Phoenix is the open-source edition; Arize AX is the managed platform. Built on OpenInference and OpenTelemetry.
- Braintrust: Observability and evals for AI agents: inspects every prompt, response and tool call in production, searches app logs, scores outputs with LLMs, code or humans, and turns trace patterns into evals that test a fix before release.
- HoneyHive: Agent observability and evaluation: replays each run step by step (tool calls, prompts and decisions), follows long-running and multi-agent trajectories, scores live traffic and alerts by email or webhook when a score breaks a threshold.
- Weights & Biases: AI developer platform. W&B Weave gives observability for production agents (sessions, turns, tools and sub-agents traced as first-class objects), monitoring signals with Slack and webhook alerts, an evaluation framework and Weave Guardrails scorers. Owned by CoreWeave since 5 May 2025.
- Fiddler AI: Describes itself as a control plane for enterprise AI agents: monitoring and evals, inline guardrails on the agent's request and response path (PII, PHI and secrets redaction), an inventory of connected agents and a record of each enforcement decision. CrowdStrike announced its intent to acquire Fiddler on 3 Nov 2026.

## Vendors (adjacent)

- Origin
- Asymptote Labs
- Mint Security
- Certiv
- Harba (harba.ai)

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
