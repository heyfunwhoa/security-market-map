# Proposed AI-adjacent categories (2026-12-04)

Status: proposed. Taxonomy review is pending. Owner: Security Market Map maintainer.

## Why

AI agent security research kept placing vendors into categories that only partly fit. Red teaming sat inside AI application security, gateways were split between MCP security and AI governance, and coding-agent controls were folded into agentic runtime. These six categories name those jobs so vendors can be placed without stretching an existing definition.

| Category | Job | Boundary with existing categories |
| --- | --- | --- |
| `ai-red-teaming` | Attack AI systems and agents to find weaknesses | Testing, not runtime blocking (`agentic-runtime`); tests the AI system, not infrastructure (`pentest-program`) |
| `ai-gateway` | Inline proxy for model traffic | Model calls; MCP tool traffic stays in `mcp-security` |
| `agent-observability` | Record what agents did | Explains after the fact; deciding before an action is `agentic-runtime` |
| `ai-coding-assistant-security` | Control coding agents and what they commit | Scoped to software development; general agents stay in `agentic-runtime` |
| `shadow-ai-discovery` | Find AI tools and accounts in use | Discovery and steering; SaaS configuration stays in `sspm` |
| `autonomous-pentesting` | AI agents that run penetration tests | Testing infrastructure with AI, not testing AI (`ai-red-teaming`); human-led tests stay in `pentest-program` |

Each definition is vendor-neutral and holds up with all vendor names removed.

## What changed

- Six category records in `lib/data/ecosystem.ts`, each with a buyer question, owner, triggers, outcomes, neighbors and an access-flow walkthrough.
- Owning seats in `orphanCategoryOwners`. Ownership, budget and triggers are hypotheses.
- Two "what buyers do instead" alternatives per category, all hypotheses.
- The AppSec buyer guide's AI pointer now includes `ai-gateway` and `ai-coding-assistant-security`.
- Vendor placement: the new categories are added as **adjacent** categories on existing vendors whose recorded positioning describes that job. No primary category, product, claim or capability changed.

| Category | Vendors (adjacent) | Basis |
| --- | --- | --- |
| `ai-red-teaming` | Straiker, NeuralTrust | Positioning names adversarial testing (Ascend AI, TrustTest) |
| `ai-gateway` | NeuralTrust | Positioning names an AI gateway (TrustGate) |
| `agent-observability` | Origin, Asymptote Labs | Session reconstruction; Beacon action records |
| `ai-coding-assistant-security` | Knostic, Backslash | Kirin in coding agents; started in AI coding security |
| `shadow-ai-discovery` | Glow, Ciphero | Safe AI Adoption; shadow AI governance |
| `autonomous-pentesting` | Horizon3.ai, Strix, Tenzai | Already described as autonomous pentesting vendors |

## Open questions for taxonomy review

- Should `ai-gateway` absorb `mcp-security`, or stay separate because tool calls and model calls have different owners?
- Is `ai-coding-assistant-security` a category or a buyer scenario of `agentic-runtime`?
- Does `autonomous-pentesting` belong as its own category or as a delivery model within `pentest-program`?
- Analyst taxonomies were not checked for these labels. Treat any analyst name as a reference lens, not a definition.
