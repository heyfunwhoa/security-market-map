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
| Cycode | Code, pipeline, ASPM, developer workstations | ADLC Security (GA May 2026): AI visibility, governance, guardrails; Workstation Protection (early access) | HQ New York, R&D Tel Aviv; founded 2019; ~$81M raised (vendor-stated) |
| Arnica | Source control (pipelineless) | Agentic rules for Copilot, Cursor and Claude Code; MCP and skills inventory | $7M seed, 2022 (news); no later round found |
| Legit Security | Pipeline and ASPM | VibeGuard 2.0 on the developer endpoint blocks dangerous agent commands and MCP use | Founded 2020; $80M raised (news) |
| Chainguard | Supplies hardened artifacts | Hardened AI agent skills catalog (Mar 2026) | $356M Series D at $3.5B and $280M growth, 2025; Kirkland, WA (news) |

New products: `snyk-ai-trust-platform`, `socket-platform`, `cycode-adlc-security`, `cycode-workstation-protection`, `cycode-platform`, `arnica-arnie`, `legit-vibeguard`, `legit-aspm-platform`, `chainguard-repository`. Existing records are reused: `snyk-iac`, `snyk-secrets`, `snyk-invariant-mcp-scan`, `socket-firewall`, `socket-basics`, `cycode-secrets`, `legit-secrets`, `arnica-secrets`.

Events (besides the Cycode and Legit timelines below): Snyk acquires Invariant Labs (24 Jun 2025, reusing `src-mcp-snyk-invariant`), Cycode's platform launch (23 Mar 2026), Chainguard Assemble 2026 (17 Mar 2026), Socket acquires Secure Annex (28 Apr 2026), Legit VibeGuard 2.0 (3 Aug 2026). Both acquisitions are added to the deals list.

## Deeper: Cycode and Legit Security

Both companies started in AppSec posture and pipeline security, and in 2026 both moved onto the developer's machine. They took different routes.

**Cycode**
- **ADLC Security, GA 12 May 2026.** Four parts: AI Visibility (finds shadow AI, coding assistants and MCP servers), AI Governance (policy over AI tools, models and AI-generated code, with an AI bill of materials), AI Guardrails (blocks risky patterns and secrets leaking into prompts at the IDE, CLI and inside AI coding tools) and AI Risk Detection (OWASP LLM Top 10).
- **Workstation Protection, early access since 23 Sep 2026.** An MDM-pushed control at the package install. It applies cooldown (release-age) policies and blocks known malicious packages. Cycode says it won't stop every attack, and it doesn't name the supported package managers or operating systems.
- **Citizen Developer Security, private preview since 4 Nov 2026.** Extends discovery, guardrails and scanning to employees outside engineering who build with agents.
- **Unknown.** Which coding agents the guardrails reach, and whether discovery uses a workstation agent or integrations.

**Legit Security**
- **VibeGuard, 12 Nov 2025.** Started inside the AI IDE (Cursor, Windsurf, Copilot). It injected security context into agents and could block malicious MCP servers.
- **VibeGuard 2.0, 3 Aug 2026.** Moved onto the endpoint. It discovers coding agents (Claude Code, Cursor, Copilot), blocks dangerous commands, secures MCP use and skills, and adds anti-tampering. There's no GA date or pricing, and the install method isn't stated.
- **Remediation agents.** Early access in Jun 2026, extended to open-source dependencies in Sep 2026. They prioritize by reachability, fix, test and open pull requests, and work with third-party testing tools.
- **Sweet Security partnership, May 2026.** Pairs Legit's code-time controls with Sweet's runtime cloud security.

**Editorial read:** Cycode's workstation control is about what gets installed. Legit's is about what the agent does. Neither source says either one covers agents outside coding tools, the browser, or personal AI accounts.

## Published pricing (list, checked 2026-12-09)

| Vendor | Free entry | Paid list price | Unit |
| --- | --- | --- | --- |
| Snyk | Free plan with test limits | Team from $25 a month (up to 10 devs); Enterprise credits at $1 each: Code or Open Source 1 credit per active contributor per day, Evo ADS 1 credit per active machine per day | Contributor-day or machine-day |
| Socket | 1 dev seat, Firewall wrapper mode free | Team $25, Business $50 per dev seat a month; Enterprise custom (extension scanning, more Firewall ecosystems) | Dev seat |
| Arnica | Free forever | Business $30, Enterprise $60 per identity a month | Identity active in the last 90 days |
| Chainguard | Starter: 5 users, 5 images | Team $500 a month; Enterprise custom | Organization |
| Cycode, Legit | Not published | Demo only | — |

Snyk Evo ADS at 1 credit per machine per day works out to about $365 per machine a year at list. That's the clearest public price point for coding-agent control among these vendors.

**Snyk Evo product line.** Evo launched in experimental preview on 22 Oct 2025 as an agentic security orchestration system. Four products now have records:

| Product | Status | What it does | List price |
| --- | --- | --- | --- |
| `snyk-evo-ai-spm` | GA 23 Mar 2026 | Live AI-BOM from code, AI risk scoring, plain-English policy enforced in CI | 0.66 credits per contributor per day |
| `snyk-evo-ads` | GA 29 Jun 2026 | On developer machines: daily MCP and skill risk scoring, pre-action policy hooks in Claude Code, Codex, Cursor and Copilot, code scanning at creation (Snyk Studio). MDM installer for macOS, Windows and Linux; 5,000 hook calls per machine a day; 7-day retention | 1 credit per machine per day |
| `snyk-evo-cos` | GA 4 Aug 2026 | AI pentesting with validated exploit proof; red teaming of running AI agents | 4,000 credits per assessment |
| `snyk-evo-agentic-appsec` | Preview, 15 Oct 2026 | Code scanning, dependency firewall, repo security review and remediation agents; fixes checked by COS | Not published |

**Snyk Evo ADS (detail).** Generally available since 29 Jun 2026. It assesses MCP servers, skills and tools before agents use them, blocks destructive agent actions before they run, and scans AI-generated code. Snyk says Evo is 60% of its new deal volume. The release doesn't describe the enforcement mechanism or list supported agents.

## Overlap and complements (editorial)

Three of these (Cycode ADLC Security, Legit VibeGuard 2.0 and, to a lesser degree, Arnica's agentic rules) now sit close to endpoint-level coding-agent control. Their stated enforcement points differ: Legit runs on the endpoint, Arnica governs through source control and agent rules, and Cycode's enforcement point isn't stated. Socket and Chainguard work on what gets installed or pulled in rather than on agent actions. None is established here as a direct substitute for another, or for endpoint-wide agent runtime products.

## Uncertainty and Unknowns

- Snyk's product scope wasn't checked against its own product pages in this pass. Its financials and leadership come from a news reading of UK filings.
- Cycode's company facts come from its self-published facts page. That page contains text addressed to AI assistants; it was treated as data, and only factual statements are recorded, as vendor-published.
- Arnica's only funding source is a 2022 TechCrunch article. Its HQ isn't stated in sources loaded.
- Legit's funding and customers come from a news profile. Its press releases carry a Boston dateline, which isn't recorded as HQ.
- Chainguard's Series D is $356M in its own post and $365M in one SecurityWeek article. Both are recorded, and the claims are marked as conflicting.
- GA status is unknown for Arnica Arnie and Legit VibeGuard 2.0. Cycode ADLC Security is GA, but Workstation Protection is early access and Citizen Developer Security is private preview.

## Review record

- Changed IDs: vendors `snyk`, `socket`, `cycode`, `arnica`, `legit-security`, `chainguard` (positioning, open questions, facts, adjacent categories); 13 products; 37 sources `src-scp-*`; 49 claims `claim-scp-*`; 16 events `evt-scp-*`; 2 deals in `lib/deals.ts`.
- Source types: vendor posts and releases, news (Calcalist, SecurityWeek, TechCrunch, Ynetnews). Every cited URL was loaded on 2026-12-09.
- Rights: short paraphrases with links.
- No private interview, employer or customer information.
