---
id: "ai-gateway"
type: "category"
name: "AI gateway and LLM firewall"
layer: "core"
vendors: 16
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

- TrueFoundry: TrueFoundry presents MCP Gateway as a centralized enterprise control plane for discovering, authenticating, governing, and observing MCP servers. It consolidates tool access behind one gateway and supports registry management, OAuth, RBAC, audit trails, and pre/post-tool guardrails.
- Solo.io: Solo.io positions agentgateway as an AI-native, open-source gateway for securing, observing, and governing LLM, MCP, and agent traffic. It provides MCP/A2A federation, tool-level policy, sandboxing of elicited URLs, OpenAPI-to-MCP conversion, and audit trails.
- Barndoor AI: Barndoor positions itself as an enterprise AI gateway and control plane for governing models, MCP servers, agents, and workflows. It applies identity, policy, data-protection, cost, routing, and audit controls to AI activity.
- Kong: API gateway vendor whose Kong AI Gateway governs LLM, MCP and agent-to-agent (A2A) traffic in one gateway: LLM access, data-leak and token controls, MCP server generation and auth, and centralized authentication, telemetry and audit for A2A calls.
- Obot: Open-source enterprise AI control plane and MCP gateway: one endpoint and OAuth setup across hosted MCP servers, SSO/OIDC and role-scoped access, policies on what agents can call, full logs of tool calls and LLM requests, and discovery of shadow agents, MCPs and skills. Cloud or self-hosted.
- Lunar.dev: Enterprise MCP gateway and AI control plane: agent inventory, lineage from user to agent to model to MCP server to tool, an admin-vetted MCP catalog, a risk-evaluation sandbox, and intent-aware, time-bound access controls enforced at the gateway.

## Vendors (adjacent)

- NeuralTrust
- Cato Networks
- Formal
- NetFoundry
- Airia
- aizome
- mcp.run
- CalypsoAI
- Pangea
- Virtue AI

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
