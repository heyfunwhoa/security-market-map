---
id: "ai-application-security"
type: "category"
name: "AI application security"
layer: "core"
vendors: 22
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

- Lakera: AI application security specialist. Corporate ownership was not re-checked. No model-protection claim is filled.
- HiddenLayer: AI security vendor named for model detection and protection. Its Model Scanner product is sourced separately under model security.
- Robust Intelligence: AI security vendor on the same shortlist. Ownership was not re-checked. Do not treat it as agent identity.
- Noma Security: Named in SACR's runtime note for agent visibility beyond an MCP gateway. AI application security and runtime enforcement are not separated by a sourced claim here.
- Pillar Security: Pillar Security markets one platform to discover, test, secure and govern AI agents, with an inventory of agents, models, MCP servers and skills.
- Trent AI: London company (2025) founded by former AWS engineering leaders. Collaborating agents scan an agent's code, dependencies, infrastructure and runtime behavior, then patch vulnerabilities, change configurations and validate fixes across the agent lifecycle.
- Alice: Based in Binyamina, Israel, founded 2018. Platform for testing, protecting and governing generative AI and agentic applications, with trust and safety roots.
- DeepKeep: Based in Tel Aviv, Israel, founded 2021. Security across the AI lifecycle: model scanning, red teaming, an AI firewall and controls for AI applications and agents.

## Vendors (adjacent)

- Lasso Security
- Holistic AI
- Backslash Security
- CodeIntegrity
- Straiker
- Depthfirst
- AIM Intelligence
- Gray Swan
- Mindgard
- Protect AI
- Oligo Security
- HydroX AI
- TestSavant
- Giskard

## What buyers do instead

- Manual red teaming and prompt reviews before launch. Good enough when: A few AI features with low exposure. Breaks when: Many AI features ship continuously and prompts change weekly. — hypothesis
- Model provider safety filters. Good enough when: Low-risk use cases with no sensitive data. Breaks when: Prompt injection, data leakage, or tool misuse matters for the business. — hypothesis

## Objections

_None recorded._

## Triggers

- A customer-facing model
- An internal copilot with tools

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
