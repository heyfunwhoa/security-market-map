---
id: "ai-gateway"
type: "category"
name: "AI gateway and LLM firewall"
layer: "core"
vendors: 1
---

# AI gateway and LLM firewall

An inline proxy for traffic between applications or agents and models, inspecting prompts and responses and applying routing, rate, cost and content policy. It sees only traffic routed through it. MCP tool traffic is covered by MCP and tool security. Proposed 2026-12-04; taxonomy review pending.

**Buyer question:** Can every model call go through one point we control, and what does that point inspect?

**Usual owner:** AI platform team, with AppSec or AI security setting content policy.

**Budget source:** AI platform or AI security. Hypothesis; verify with the buyer.

## Owning seats

- DevOps / platform engineering (`platform`)
- AI security (`ai-security`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

_None recorded._

## Vendors (adjacent)

- NeuralTrust

## What buyers do instead

- Use the model provider's own content filters and usage controls. Good enough when: One provider and one team. Breaks when: Several providers, or policy has to be the same across all of them. — hypothesis
- An internal proxy in front of model APIs. Good enough when: A platform team already runs an API gateway it can extend. Breaks when: Content inspection and policy upkeep outgrow what the team can maintain. — hypothesis

## Objections

_None recorded._

## Triggers

- Several teams calling different model providers
- Sensitive data showing up in prompts
- Model spend with no owner

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
