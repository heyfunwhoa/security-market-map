---
id: "ai-data-security"
type: "category"
name: "AI data security"
layer: "core"
vendors: 18
---

# AI data security

Sensitive data entering a prompt, retrieved by an agent, or leaving through a tool. This is data context for an AI workflow. It is not the same control as DSPM for data stores, and it is not agent identity.

**Buyer question:** Which sensitive data can this workflow see, and where can that data go?

**Usual owner:** Data security, with the team that runs the AI feature.

**Budget source:** Data security or AI security.

## Owning seats

- AI security (`ai-security`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

- Harmonic Security: AI data protection company: an endpoint agent reads AI tool interactions on employee devices and coaches users away from sharing sensitive data, and an MCP gateway controls what agents can share and do through tool calls. Deploys through Intune, Jamf or Kandji.
- Opsin: Based in San Jose, United States, founded 2024. Finds and governs data oversharing and exposure risk from enterprise AI assistants and agents.

## Vendors (adjacent)

- Anzenna
- Nightfall
- Metomic
- Cyera
- Teleskope
- Concentric AI
- Sentra
- Bold Security
- WitnessAI
- Ciphero
- Ovalix
- MagicMirror Security
- Agen.co
- Akto
- Aurascape
- Aona AI

## What buyers do instead

- Extend DLP to AI tools. Good enough when: Main concern is users pasting data into chat tools. Breaks when: Training data, retrieval pipelines, and model outputs need protection too. — hypothesis
- An AI use policy and approved tools list. Good enough when: Few AI tools in use. Breaks when: Shadow AI use grows faster than the policy is enforced. — hypothesis

## Objections

_None recorded._

## Triggers

- A copilot connected to customer data
- An agent asked to export a table

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
