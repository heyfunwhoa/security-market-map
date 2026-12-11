# Coding-agent guardrails from AppSec vendors: Semgrep, Endor Labs, Aikido

**Status:** research candidate. Human review is pending. **Observed:** 2026-12-09. **Next review:** 2027-01-09, or sooner after a pricing or product change from any of the three.

Data: [coding-agent-guardrails-appsec-2026-12.ts](../../lib/data/coding-agent-guardrails-appsec-2026-12.ts). Everything below is vendor-published. Nothing was tested hands-on.

## Zoom out: the buyer problem

Coding agents write code, add dependencies and run commands on developer machines. Two different questions follow, and they're often confused:

1. **Is the code and the packages the agent produces safe?** This is a check on output, close to SAST, SCA and secrets scanning, moved into the agent loop.
2. **Should this agent action run at all?** This is a decision before a shell command, file read or MCP call executes. It belongs in [agentic runtime](https://security-market-map.vercel.app/categories/agentic-runtime) and the [agentic endpoint use case](https://security-market-map.vercel.app/use-cases/agentic-endpoint-control).

Both fall under [AI coding assistant security](https://security-market-map.vercel.app/categories/ai-coding-assistant-security). The category definition stays vendor-neutral and isn't changed here.

## Zoom in: what each vendor adds

| Vendor | Product (ID) | What it does | Question it answers | Free or paid at entry | Catalog change |
| --- | --- | --- | --- | --- | --- |
| Semgrep | Semgrep Guardian (`semgrep-guardian`, new) | Hooks scan each file an agent writes or edits with Semgrep Code, Supply Chain and Secrets; findings go back to the agent and to the AppSec Platform | 1 (output). Hooks fire after the write, so this isn't a pre-execution decision | $10 per seat per month after a 30-day trial | New product, 4 claims |
| Aikido | Aikido MCP (`aikido-mcp`, new) | MCP server the agent calls to scan code, secrets, IaC and dependencies, then fix and rescan | 1 (output). Agent-invoked; no hooks or commit blocking described | Free start, no card | New product, 3 claims |
| Aikido | Device Protection (`aikido-device-protection`, existing) | Workstation agent through MDM: AI tool inventory with block, approve or policy per tool and team; package and extension blocking | Per-tool policy, not per-action | Free start offered; pricing not checked | 1 claim added; macOS, Windows and Linux support and MDM rollout recorded in the source excerpt |
| Endor Labs | Coding Agent Governance (`endor-coding-agent-governance`, existing) | Hooks in Claude Code and Cursor return allow, deny or modify before a tool call runs; inventory and audit trail. AURI developer tools labeled free | 2 (before an action) plus 1 through AURI | AURI labeled free; governance pricing not checked | 2 claims added |

Vendor records for all three already existed in `ecosystem.ts`. Each now lists `ai-coding-assistant-security` as an adjacent category. No new vendor, category, capability or navigation.

## Uncertainty and Unknowns

- GA or beta status isn't stated for Semgrep Guardian or Aikido MCP, so availability is `unknown`.
- Semgrep's marketing page says Guardian blocks violations. The docs describe a post-write scan that returns findings. How a block works isn't described.
- Aikido's MCP page says "read-only access" but lists triage actions that change issue state. Recorded as stated, unreconciled.
- Aikido's marketing page adds a per-tool block or approve control. The earlier docs-based claim (`claim-aikido-ai-inventory-20261030`) recorded telemetry only. The two aren't in conflict: a per-tool decision isn't tool-call prevention.
- Free-tier limits aren't published for Aikido MCP or Endor AURI.

## Overlap and complements (editorial)

These are developer-security products that reach coding agents through hooks, MCP and plugins. Endpoint-wide agent products (for example `bay-platform`) cover every agent on a device, the browser and personal AI accounts through MDM or EDR. In a coding-agent rollout the two can overlap on hooks and MCP controls. They differ on scope and on who owns the deployment. Neither is established here as a direct substitute for the other.

Market signal: all three offer a free or low-cost developer entry point (a trial, free start, or free tier). This fits a bottom-up, developer-first motion and is worth tracking as the category matures. Signal only, not a forecast.

## Zoom back out

- Category: [AI coding assistant security](https://security-market-map.vercel.app/categories/ai-coding-assistant-security) · [agentic runtime](https://security-market-map.vercel.app/categories/agentic-runtime)
- Related notes: [agentic endpoint directory batch](agentic-endpoint-directory-batch-2026-12.md) · [vendor verification](vendor-verification-2026-12.md) · [developer endpoint: GitGuardian and Aikido](developer-endpoint-gitguardian-aikido-2026-10-29.md)

## Review record

- Topic / buyer decision: how developer-security vendors control coding agents, and where that sits next to endpoint-wide agent control.
- Owner: repository maintainer. Reviewer: pending.
- Changed IDs: products `semgrep-guardian`, `aikido-mcp`; claims `claim-cag-*` (10); sources `src-cag-*` (6); vendor adjacent categories for `semgrep`, `endor-labs`, `aikido`.
- Source type / evidence status: vendor marketing and official docs, vendor-published. Every cited URL was loaded on 2026-12-09. Published dates are Unknown (null).
- Rights: short paraphrases with links. No copied page text beyond product names and figures.
- Duplicate search: no existing records or source URLs for Semgrep Guardian, Aikido MCP or the six cited pages.
- No private interview, employer or customer information.
