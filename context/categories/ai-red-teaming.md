---
id: "ai-red-teaming"
type: "category"
name: "AI red teaming and agent testing"
layer: "core"
vendors: 12
---

# AI red teaming and agent testing

Attacking a model, AI application or agent before and after release to find prompt injection, tool misuse, data leakage and unsafe actions. Testing finds weaknesses; it does not block anything at runtime. Proposed 2026-12-04; taxonomy review pending.

**Buyer question:** What can an attacker make this agent or AI feature do, and did the last fix hold?

**Usual owner:** Product security or AI security, with the team that ships the agent.

**Budget source:** AppSec testing or AI security. Hypothesis; verify with the buyer.

## Owning seats

- AI security (`ai-security`)
- Product security lead (`product-security`)
- Security validation / offensive (`offensive-security`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

- AIM Intelligence: Based in Seoul, South Korea, founded 2024. AI red teaming, guardrails and safety evaluation for AI systems, including computer-using agents.
- Gray Swan: Based in Pittsburgh, United States, founded 2023. Vulnerability assessment, automated testing and protection for AI models and deployments.
- Repello AI: Based in San Francisco, United States, founded 2023. AI asset inventory, red teaming and runtime guardrails for production AI systems and employee workstations.
- Mindgard: Based in London, United Kingdom, founded 2022. Automated AI red teaming, discovery and threat response for AI agents, models and applications.
- HydroX AI: Based in Palo Alto, United States, founded 2023. AI security platform for red teaming, evaluation and protection of AI models and apps.
- TestSavant: Based in Dover, Delaware, United States, founded 2024. AI security assurance: red teaming, guardrails and compliance checks for AI applications.
- Giskard: Based in Paris, France, founded 2021. Continuous red teaming and testing of LLM apps and agents for prompt injection, data leakage and bias before production.

## Vendors (adjacent)

- NeuralTrust
- Straiker
- Alice
- DeepKeep
- Protect AI

## What buyers do instead

- Security engineers test agents by hand before release. Good enough when: One or two agents with few tools. Breaks when: Agents and tools change every release and nobody re-tests. — hypothesis
- Add AI scope to the annual penetration test. Good enough when: A compliance report is the main goal. Breaks when: Testers lack AI attack depth, or the agent changes between tests. — hypothesis

## Objections

_None recorded._

## Triggers

- An agent about to ship to customers
- A new tool or MCP server connected to an agent
- A prompt-injection report

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
