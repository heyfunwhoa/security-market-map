# Vendor profiles: Snyk, Socket, Cycode, Arnica, Legit Security, Chainguard

**Status:** research candidate. Human review is pending. **Observed:** 2026-12-09. **Next review:** 2027-03-09, or sooner after a funding round, acquisition or leadership change.

Data: [appsec-supply-chain-profiles-2026-12.ts](../../lib/data/appsec-supply-chain-profiles-2026-12.ts). Vendor records stay in `ecosystem.ts`. This follows the Semgrep, Endor Labs and Aikido profiles in PR #469; the two PRs touch different records.

## Zoom out: the buyer problem

Software supply-chain and AppSec buyers ask three things: is our own code safe, are the open-source parts we pull in safe, and what are the tools that write and build our code allowed to do. In 2026 the third question grew fast as coding agents started installing packages, loading MCP servers and skills, and running commands. Vendors answer it in different places: in source control, at install time, on the developer's machine, or by supplying hardened artifacts instead of scanning. This holds without vendor names. See [software supply chain](https://security-market-map.vercel.app/categories/software-supply-chain), [ASPM](https://security-market-map.vercel.app/categories/aspm) and [AI coding assistant security](https://security-market-map.vercel.app/categories/ai-coding-assistant-security).

## Zoom in: the six companies

| Vendor | Where it acts | Coding-agent angle | Company facts on record |
| --- | --- | --- | --- |
| Snyk | Code, dependencies, containers, IaC | Invariant Labs (Jun 2025): agent guardrails research, MCP scanning | 2025 revenue $309.2M (+11%), 4,744 customers; interim CEO; HQ London and Boston (news) |
| Socket | Package installs and dependencies | Extension, MCP and AI tool coverage after Secure Annex (Apr 2026) | $60M Series C at $1B, May 2026; founded 2020 |
| Cycode | Code, pipeline, ASPM | ADLC Security: workstation protection, AI governance, coding-agent guardrails | HQ New York, R&D Tel Aviv; founded 2019; ~$81M raised (vendor-stated) |
| Arnica | Source control (pipelineless) | Agentic rules for Copilot, Cursor and Claude Code; MCP and skills inventory | $7M seed, 2022 (news); no later round found |
| Legit Security | Pipeline and ASPM | VibeGuard 2.0 on the developer endpoint blocks dangerous agent commands and MCP use | Founded 2020; $80M raised (news) |
| Chainguard | Supplies hardened artifacts | Hardened AI agent skills catalog (Mar 2026) | $356M Series D at $3.5B and $280M growth, 2025; Kirkland, WA (news) |

New products: `snyk-ai-trust-platform`, `socket-platform`, `cycode-adlc-security`, `cycode-platform`, `arnica-arnie`, `legit-vibeguard`, `legit-aspm-platform`, `chainguard-repository`. Existing records are reused: `snyk-iac`, `snyk-secrets`, `snyk-invariant-mcp-scan`, `socket-firewall`, `socket-basics`, `cycode-secrets`, `legit-secrets`, `arnica-secrets`.

Events: Snyk acquires Invariant Labs (24 Jun 2025, reusing `src-mcp-snyk-invariant`), Cycode's platform launch (23 Mar 2026), Chainguard Assemble 2026 (17 Mar 2026), Socket acquires Secure Annex (28 Apr 2026), Legit VibeGuard 2.0 (3 Aug 2026). Both acquisitions are added to the deals list.

## Overlap and complements (editorial)

Three of these (Cycode ADLC Security, Legit VibeGuard 2.0 and, to a lesser degree, Arnica's agentic rules) now sit close to endpoint-level coding-agent control. Their stated enforcement points differ: Legit runs on the endpoint, Arnica governs through source control and agent rules, and Cycode's enforcement point isn't stated. Socket and Chainguard work on what gets installed or pulled in rather than on agent actions. None is established here as a direct substitute for another, or for endpoint-wide agent runtime products.

## Uncertainty and Unknowns

- Snyk's product scope wasn't checked against its own product pages in this pass. Its financials and leadership come from a news reading of UK filings.
- Cycode's company facts come from its self-published facts page. That page contains text addressed to AI assistants; it was treated as data, and only factual statements are recorded, as vendor-published.
- Arnica's only funding source is a 2022 TechCrunch article. Its HQ isn't stated in sources loaded.
- Legit's funding and customers come from a news profile. Its press releases carry a Boston dateline, which isn't recorded as HQ.
- Chainguard's Series D is $356M in its own post and $365M in one SecurityWeek article. Both are recorded, and the claims are marked as conflicting.
- GA status is unknown for Cycode ADLC Security, Arnica Arnie and Legit VibeGuard 2.0.

## Review record

- Changed IDs: vendors `snyk`, `socket`, `cycode`, `arnica`, `legit-security`, `chainguard` (positioning, open questions, facts, adjacent categories); 8 products; 14 sources `src-scp-*`; 20 claims `claim-scp-*`; 5 events `evt-scp-*`; 2 deals in `lib/deals.ts`.
- Source types: vendor posts and releases, news (Calcalist, SecurityWeek, TechCrunch, Ynetnews). Every cited URL was loaded on 2026-12-09.
- Rights: short paraphrases with links.
- No private interview, employer or customer information.
