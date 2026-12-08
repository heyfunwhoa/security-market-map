# AI agent security gap profiles (Dec 2026)

Checked 2026-12-07. Research candidates only. Data: `lib/data/ai-agent-security-gap-profiles-2026-12.ts`.

## Why this batch

Third-party directories (CybersecTools, Beri, AI Market Watch) list these vendors under agentic AI security, but the catalog had no record of them. This batch adds standalone profiles. It does not add competitor relationships: a shared directory label is not evidence that two products compete in a given buyer scenario.

Already profiled elsewhere and not duplicated: Zenity, Straiker, NeuralTrust, Island, Koi (Palo Alto Networks), CrowdStrike Falcon Guardian, Backslash, Knostic, Harmonic, SentinelOne (Prompt Security).

## Placement (zoom out to zoom in)

Domain: AI and agent security. The products below sit at different control points, which is the main thing a buyer should check before comparing them.

| Product | Record | Primary category | Where it controls agents | Before or after the action |
|---|---|---|---|---|
| Tego Agent Access Control | new vendor `tego-ai` | agentic-runtime | Scope of access per task; enforcement point not stated | Before (vendor claim) |
| Ovalix autonomous AI agents | new vendor `ovalix` | ai-governance | Not stated by vendor; third-party profile describes an endpoint inventory | Unknown |
| Raven Runtime AI-Agents | new vendor `raven-io` | app-runtime | Inside production applications (eBPF sensor per third party) | Can block (news) |
| Rubrik Agent Cloud | product under existing `rubrik` | ai-governance | Agent platforms (OpenAI, Copilot Studio, Bedrock, Claude Code) plus backups | Mostly after: rollback via Agent Rewind |
| Silverfort AI Agent Security | product under existing `silverfort` | agent-identity | Inline between agent and MCP server; Copilot Studio tool calls | Before (vendor claim) |

## Profiles

**Tego AI.** Israeli company founded July 2025 (directory). Calls itself an Agent Access Control platform: Discover (Sprawl Map of sanctioned and shadow agents), Understand (Purpose Profile per agent) and Control (Scope Enforcement that blocks a drifting step before it runs). Sold on AWS Marketplace. Unknown: deployment model, seed amount, supported platforms beyond the marketplace list.

**Ovalix.** Israel, founded 2023 (directory). Covers public GenAI tools, homegrown AI apps, coding agents and autonomous agents. Says it enforces guardrails and blocks invalid or malicious agent actions, and monitors coding agents such as Copilot and Cursor. Unknown: deployment, whether blocking is pre-execution, funding.

**Raven.** Palo Alto, founded 2023; $20M seed and post-seed led by Norwest and Elron Ventures (Mar 2026), with SentinelOne participating. Core product is runtime application security (exploit prevention, runtime SCA, a pre-production gatekeeper). The AI-agents module covers agents running inside production applications, not employee endpoints.

**Rubrik Agent Cloud.** Launched Oct 2025. Discovers agents on OpenAI, Copilot Studio and Bedrock, governs them, and uses Agent Rewind (from the Predibase acquisition, Aug 2025) to undo harmful changes from backups. A June 2026 Claude Code and Cowork edition adds codebase snapshots and agent configuration backup; GA status of those features is not stated.

**Silverfort AI Agent Security.** Introduced June 2025 as an identity-first approach: each agent is tied to a human owner and Silverfort sits inline on MCP calls to allow or deny them. Copilot Studio integration announced June 2026 (early access per coverage). Silverfort acquired Fabrix Security in April 2026 and announced a SentinelOne alliance the same month.

## Open questions

- Confirm deployment models for Tego and Ovalix from first-party docs or a demo.
- Confirm raven.io as Raven's site and read its Runtime AI-Agents page.
- Check which Rubrik Agent Cloud features are GA.
- Fabrix acquisition is noted from coverage only; not added as a catalog event.

## Navigation

No UI or navigation change. New records appear in the existing category pages listed above and in vendor detail pages; users move back out through the category and domain views.
