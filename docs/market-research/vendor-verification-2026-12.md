# Vendor verification pass (Dec 2026)

Checked 2026-12-07 against first-party sources only: vendor sites, docs, blogs, vendor press releases (including wire-service copies) and acquirer releases. Directories, review sites and third-party news were not used as evidence. Data: `lib/data/vendor-verification-2026-12.ts`.

## Scope

25 priority vendors from the Dec 2026 batches: the agentic endpoint group (Airlock Digital, Autonomous Security, Canyon Road, PointGuard AI, MagicMirror, Anomity, Certiv, Agen.co, Agentic Fabriq, Akto, Unbound, Endor Labs, OX Security), the AI agent gap profiles (Tego AI, Ovalix, Raven, Rubrik, Silverfort) and Halcyon, ThreatLocker, Zimperium and Oligo.

## Corrections applied to the original records

| Vendor | Was | Now (first-party) |
|---|---|---|
| Unbound | API-key routing, monitoring only | Unbound AASB: coding-agent hooks and managed settings pushed by MDM; checks every command, file write and MCP call before it runs. Moved to `agentic-runtime`. |
| Canyon Road Beacon | Generally available | Early access |
| Agentic Fabriq Coding Agents | Generally available | Early access; local MCP broker |
| Airlock Digital | "Agentic AI Usage Control" | "Agentic Control", available with v7.1 for Codex and Claude; Adelaide HQ |
| AgenShield | Device agent, no OS limits | GA on macOS 14+ (Apple silicon); Windows not at parity; Linux in development |
| Rubrik Agent Cloud | Availability unknown | GA since 18 Feb 2026; can block risky writes before execution; updated Agent Rewind in early access |
| OX VibeSec | Enforcement point not stated | Local daemon plus native coding-agent hooks; MDM deployable |
| Oligo Security | HQ New York; $60M Series C | Vendor states Tel Aviv. Vendor's latest release is a $50M Series B (Jan 2025, total $80M); the $60M Series C is news-only and kept as such |
| Halcyon | $184M equity | $100M Series C (Nov 2024, $1B valuation), $190M total per vendor |
| Zimperium | Acquired by Liberty | About $525M, announced Mar 2022; SoftBank remains a minority investor |

Also filled from first-party sources: HQ and founding year for Autonomous Security, PointGuard AI, MagicMirror, Agen.co; Certiv's $4.2M pre-seed; backers for Tego and Ovalix; deployment for Tego and Akto; product names for MagicMirror, Certiv and Unbound; Silverfort's Google Cloud and Bedrock AgentCore integrations and the Fabrix acquisition date.

## Caveats vendors state themselves

MagicMirror and Certiv fail open if their local service is unavailable. Endor Labs calls its hooks a guardrail, not a hardened security boundary. Anomity's endpoint sensor only discovers; blocking happens at agent hooks. Autonomous Security policies start in monitor mode.

## Still open

Funding for most smaller vendors is not stated first-party. Rubrik's Claude Code features still lack a GA statement. Oligo's Series C needs a vendor source.
