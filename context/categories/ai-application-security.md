---
id: "ai-application-security"
type: "category"
name: "AI application security"
layer: "core"
vendors: 30
---

# AI application security

Controls aimed at models and AI features, including prompt injection and model abuse. Securing the model remains a different job from deciding which tools an agent may call.

**Buyer question:** Is the issue the model, the application around it, or the identity the agent uses?

**Usual owner:** Product security or AppSec.

**Budget source:** AppSec or a new AI-security line. Do not take it from the IGA budget by default.

## Owning seats

- AI security (`ai-security`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

- Lakera: AI application security specialist. Check Point completed its acquisition of Lakera on 22 Oct 2025 (see the Check Point–Lakera deal). No model-protection claim is filled.
- HiddenLayer: AI security vendor named for model detection and protection. Its Model Scanner product is sourced separately under model security.
- Robust Intelligence: AI security vendor on the same shortlist. Ownership was not re-checked. Do not treat it as agent identity.
- Noma Security: Named in SACR's runtime note for agent visibility beyond an MCP gateway. AI application security and runtime enforcement are not separated by a sourced claim here.
- Pillar Security: Pillar Security markets one platform to discover, test, secure and govern AI agents, with an inventory of agents, models, MCP servers and skills.
- Trent AI: London company (2025) founded by former AWS engineering leaders. Collaborating agents scan an agent's code, dependencies, infrastructure and runtime behavior, then patch vulnerabilities, change configurations and validate fixes across the agent lifecycle.
- Alice: Platform for testing, protecting and governing generative AI and agentic applications, with trust and safety roots.
- DeepKeep: Security across the AI lifecycle: model scanning, red teaming, an AI firewall and controls for AI applications and agents.
- CalypsoAI: AI inference security (runtime guardrails, red teaming at scale and data security for generative and agentic AI). Acquired by F5 (announced 11 Sep 2025, closed 29 Sep 2025) and relaunched as F5 AI Guardrails and F5 AI Red Team.
- Pangea: AI security platform with AI Detection and Response and AI guardrails, deployed through gateways, browser plugins and application code. Acquired by CrowdStrike (announced 16 Sep 2025, closed 26 Sep 2025) as the basis for CrowdStrike's AIDR.
- Guardrails AI: Creator of the open-source Guardrails framework and Guardrails Hub validators for checking LLM inputs and outputs, and of the Snowglobe agent simulation environment. Acquired by Harvey (announced 9 Sep 2026); the team joined Harvey's product and engineering organization.
- Enkrypt AI: Agentic AI security and compliance platform: continuous, use-case-specific red teaming, guardrails that turn AI policy into runtime protection, and monitoring for new threats across text and multimodal AI.
- TrojAI: Security platform for agentic AI with build-time red teaming and runtime protection against prompt injection, data leakage, toxic content and tool abuse, including rogue MCP servers. Acquired by A10 Networks on 15 Jun 2026; the site now reads 'TrojAI by A10 Networks'.

## Vendors (adjacent)

- Lasso Security
- Holistic AI
- Backslash Security
- CodeIntegrity
- Straiker
- Vijil
- Depthfirst
- AIM Intelligence
- Gray Swan
- Mindgard
- Oligo Security
- HydroX AI
- TestSavant
- Giskard
- Virtue AI
- Weights & Biases
- Fiddler AI

## What buyers do instead

- Manual red teaming and prompt reviews before launch. Good enough when: A few AI features with low exposure. Breaks when: Many AI features ship continuously and prompts change weekly. — hypothesis
- Model provider safety filters. Good enough when: Low-risk use cases with no sensitive data. Breaks when: Prompt injection, data leakage, or tool misuse matters for the business. — hypothesis

## Objections

_None recorded._

## Triggers

- A customer-facing model
- An internal copilot with tools

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
