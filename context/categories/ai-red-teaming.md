---
id: "ai-red-teaming"
type: "category"
name: "AI red teaming and agent testing"
layer: "core"
vendors: 19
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

- AIM Intelligence: AI red teaming, guardrails and safety evaluation for AI systems, including computer-using agents.
- Gray Swan: Vulnerability assessment, automated testing and protection for AI models and deployments.
- Repello AI: AI asset inventory, red teaming and runtime guardrails for production AI systems and employee workstations.
- Mindgard: Automated AI red teaming, discovery and threat response for AI agents, models and applications.
- HydroX AI: AI security platform for red teaming, evaluation and protection of AI models and apps.
- TestSavant: AI security assurance: red teaming, guardrails and compliance checks for AI applications.
- Giskard: Continuous red teaming and testing of LLM apps and agents for prompt injection, data leakage and bias before production.
- CalypsoAI: AI inference security (runtime guardrails, red teaming at scale and data security for generative and agentic AI). Acquired by F5 (announced 11 Sep 2025, closed 29 Sep 2025) and relaunched as F5 AI Guardrails and F5 AI Red Team.
- Enkrypt AI: Agentic AI security and compliance platform: continuous, use-case-specific red teaming, guardrails that turn AI policy into runtime protection, and monitoring for new threats across text and multimodal AI.
- TrojAI: Security platform for agentic AI with build-time red teaming and runtime protection against prompt injection, data leakage, toxic content and tool abuse, including rogue MCP servers. Acquired by A10 Networks on 15 Jun 2026; the site now reads 'TrojAI by A10 Networks'.
- Virtue AI: AI runtime protection and automated validation for autonomous AI systems: agentic red teaming, agent governance and visibility, continuous validation and multimodal guardrails. Acquired by Fortinet on 17 Aug 2026; virtueai.com now serves Fortinet's FortiAIGate page.
- ZioSec: AI agent offensive security: ZioSec Offense continuously attacks the agents a company runs across prompts, tools, memory and trust boundaries; Voidhawk watches app and API attack traffic out of band and can push scoped rules into Cloudflare, Fastly or AWS edge controls; plus pentesting, consulting and agentic incident response services.

## Vendors (adjacent)

- NeuralTrust
- Straiker
- Vijil
- Saf3AI
- Alice
- DeepKeep
- Guardrails AI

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
