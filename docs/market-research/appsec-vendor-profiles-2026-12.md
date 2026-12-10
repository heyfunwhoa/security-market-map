# Vendor profiles: Semgrep, Endor Labs, Aikido

**Status:** research candidate. Human review is pending. **Observed:** 2026-12-09. **Next review:** 2027-03-09, or sooner after a funding round, acquisition or licensing change.

Data: [appsec-vendor-profiles-2026-12.ts](../../lib/data/appsec-vendor-profiles-2026-12.ts). Vendor records stay in `ecosystem.ts`. The coding-agent products are in [coding-agent-guardrails-appsec-2026-12.ts](../../lib/data/coding-agent-guardrails-appsec-2026-12.ts), with their own [research note](coding-agent-guardrails-appsec-vendors-2026-12.md).

## Zoom out: the buyer problem

Developer-first AppSec platforms sell code scanning (SAST), dependency scanning (SCA), secrets detection and, increasingly, cloud and runtime checks to AppSec teams and engineering leaders. Two shifts are reshaping the market in 2026. First, AI coding agents write more of the code, so scanning is moving into the agent loop. Second, free and open-source entry points (an open engine, a free MCP server or plugin) compete with paid platforms for developers' attention. This framing holds without any vendor names. See [SAST](https://security-market-map.vercel.app/categories/sast), [SCA](https://security-market-map.vercel.app/categories/sca) and [AI coding assistant security](https://security-market-map.vercel.app/categories/ai-coding-assistant-security).

## Zoom in: the three companies

| | Semgrep | Endor Labs | Aikido Security |
| --- | --- | --- | --- |
| Base | San Francisco; formerly r2c (news) | Offices in Palo Alto and Bangalore (news, Apr 2025); HQ not stated | Ghent, Belgium (registered address); Chicago and London offices |
| Latest funding | $100M Series D, Feb 2025, Menlo Ventures; $204M total (news) | $93M Series B, Apr 2025, DFJ Growth; $163M total (news) | $370M Series C at $4B, Dec 2026, PSG (vendor) |
| Leadership on record | Isaac Evans, CEO and co-founder | Varun Badhwar, CEO and co-founder; Dimitri Stiliadis, co-founder | Madeline Lawrence, co-founder and CGO |
| Core platform | Semgrep Code with Multimodal; Supply Chain; Secrets | Code, dependencies and containers with reachability | Code, cloud, runtime and offensive testing |
| Coding-agent entry point | Guardian, $10/seat/month after a trial | AURI Skills, MCP and CLI, free | Aikido MCP, free start |
| Open-source position | Community Edition engine (LGPL 2.1); rules under a restrictive license since Dec 2024 | Opengrep backer | Initiated Opengrep |
| Newer lines | — | Coding-agent governance (hooks) | Device Protection; Noon workforce security (Oct 2026) |

New product records: `semgrep-code`, `semgrep-community-edition`, `endor-labs-platform`, `aikido-platform`, `aikido-noon`. Existing secrets, workstation and coding-agent records are reused.

Events: Semgrep's Community Edition rename (13 Dec 2024), the Opengrep launch (Aikido post, 24 Jan 2025), Endor's acquisition of Autonomous Plane (11 Feb 2026), Semgrep Multimodal (19 Mar 2026), Aikido's Noon launch (20 Oct 2026) and Aikido's acquisition of Root (date not stated). Both acquisitions are added to the deals list.

## Published pricing (list, checked 2026-12-09)

| Vendor | Free entry | Paid list price | Unit |
| --- | --- | --- | --- |
| Semgrep | Code and Supply Chain for up to 10 contributors and 10 private repos | Teams: Code $30, Supply Chain $30, Secrets $15 per contributor a month; Guardian $10 per seat; Enterprise custom | Contributor = commit to a scanned private repo in the past 90 days |
| Endor Labs | AURI Developer tier: local scans, no account, no UI or policies | Not published; Code, Open Source, Coding Agent Governance, Package Firewall, Patches and SBOM Hub sold by quote | Contributor with a commit in the last 90 days |
| Aikido | Developer: 2 users, 10 repos | Basic $300 a month incl. 10 users; Pro $600 a month; Enterprise custom (FedRAMP Moderate); pentests typically $4,000 each | Flat monthly fee by user tier |

The Aikido Advanced tier's price wasn't clear on the page and isn't recorded. Private offers can differ from list.

New in this pass: product `semgrep-supply-chain` (reachability, malicious dependency detection, upgrade guidance); pricing claims for Semgrep Code, Secrets and Supply Chain, the Endor platform and AURI free tier, the Aikido platform and Device Protection; Aikido Safe Chain details from its README (local proxy, package managers, 48-hour minimum package age).

## The Opengrep link (editorial)

In Dec 2024 Semgrep kept its engine under LGPL 2.1 but moved the rules it maintains to a license that bars competing products and SaaS. In Jan 2025 Aikido, Endor Labs and other AppSec vendors forked the engine as Opengrep. Both sides are recorded as they describe it. This matters to a buyer in one case: a vendor in the evaluation that embeds a Semgrep or Opengrep engine. Ask which engine and which rules it uses.

## Uncertainty and Unknowns

- Total funding figures for Semgrep and Endor come from news reports. Their own posts don't state totals.
- Aikido's founding year and module scope come from an analyst note (Futurum), not Aikido's own pages.
- Endor's headquarters isn't stated in any source loaded. Press releases carry a Palo Alto dateline, which isn't recorded as HQ.
- Endor's AURI post shows only an update date (12 Oct 2026). No launch event is recorded.
- Noon's AI governance enforces policies by team. Whether it blocks tools isn't stated.
- Customer names are vendor-published, and contract scope is unknown.

## Review record

- Changed IDs: vendors `semgrep`, `endor-labs`, `aikido` (positioning, open questions, facts, adjacent categories; `formerNames: ["r2c"]` for Semgrep); 6 products; 20 sources `src-avp-*`; 29 claims `claim-avp-*`; 6 events `evt-avp-*`; 2 deals in `lib/deals.ts`.
- Source types: vendor posts and releases, news (SecurityWeek, TechCrunch) and one analyst note. Every cited URL was loaded on 2026-12-09.
- Rights: short paraphrases with links.
- No private interview, employer or customer information.
