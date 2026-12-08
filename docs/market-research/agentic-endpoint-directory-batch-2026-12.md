# Agentic endpoint security: directory batch (Dec 2026)

Checked 2026-12-07. Research candidates only. Data: `lib/data/agentic-endpoint-directory-batch-2026-12.ts`.

## Method

I scanned all 182 products in the [CybersecTools agentic AI security category](https://cybersectools.com/categories/agentic-ai-security) and the Bay alternatives page, and kept products that run on or control employee and developer endpoints and were not already in the catalog. Company facts for Ent come from [Mandos](https://mandos.io/data/companies/ent-ai). Daylight was added on request and is not an endpoint product.

CybersecTools pages are directory summaries. They are recorded as `review` sources and every claim from them is `needs_review`. Some listings are vendor-claimed or vendor-supplied (MagicMirror, Anomity, Akto); those are marked. CybersecTools terms allow use with a visible source link and forbid model training, so excerpts here are short paraphrases with links.

## Placement

Domain: AI and agent security. The useful split for a buyer is the control point.

| Control point | Products added |
|---|---|
| On-device sensor or agent that can block | Airlock Digital, Autonomous Security, Canyon Road Beacon, PointGuard AI, MagicMirror, Certiv, AgenShield |
| Agent hooks (Claude Code PreToolUse and similar) | Anomity, Endor Labs Coding Agent Governance |
| Credential broker for coding agents | Agentic Fabriq |
| Model API key routing plus MDM-run discovery | Unbound |
| Multi-surface policy (browser, desktop, IDE, CLI) | Akto Atlas, OX VibeSec (enforcement point not stated) |
| Managed detection and response with AI coverage | Daylight |

Hook-based enforcement only covers agents that expose hooks; broker and API-key approaches only cover traffic routed through them. These are different layers, not like-for-like alternatives.

## Records

New vendors: Airlock Digital, Autonomous Security (formerly MCPTotal), Canyon Road, PointGuard AI, MagicMirror Security, Anomity, Certiv, Agen.co, Agentic Fabriq, Akto, Unbound, Daylight.
New products under existing vendors: Endor Labs, OX Security.
Ent: existing record kept; added Mandos facts (San Francisco, founded 2025, $100M seed Jun 2026, about 147 employees, first in Endpoint Security on Mandos Q3 2026 Pacesetters).

## Open questions

- Most of these are directory-only. Read each vendor's own product page before promoting claims.
- Daylight headquarters conflict: New York (Series B coverage) vs Tel Aviv (Sacra).
- Funding and HQ unknown for most of the smaller vendors; Mandos holds it behind a paid plan.
- Not added from the category: MCP gateways, identity control planes and red-team tools that don't touch the endpoint; free scanners (HOL Guard, skill scanners); Oryo and Mint Security (cloud and API based).

## Navigation

No UI or navigation change. Records surface in existing category pages (agentic-runtime, endpoint-control, ai-governance, agent-identity, mdr) and vendor detail pages.
