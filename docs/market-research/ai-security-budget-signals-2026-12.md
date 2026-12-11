# AI security budget signals — December 2026

Status: research note, human review pending. Observed 2026-12-01 (America/Chicago). Not promoted into typed claims.

This note adds the dated spending evidence that the [industry/category foundation](industry-category-foundation.md#how-a-security-concern-becomes-a-project-and-budget) deliberately left out. It answers one buyer question: **when a team wants to secure AI use, where does the money come from?** It is vendor-neutral and stays useful with every vendor name removed.

## Zoom level and placement

`/landscape` → Governance / validation / AI domain → AI usage and runtime control categories → the agentic endpoint use case (`/use-cases/agentic-endpoint-control`). No navigation, schema or catalog changes. Existing IDs reused.

## Two different "AI security" markets

Analysts use the phrase for two different things. Keep them apart before quoting any number.

| Term | What it covers | Example question it answers |
| --- | --- | --- |
| Securing AI (Gartner) | Tools that protect AI models, applications and an organization's own use of AI | "Who stops an agent reading `.env` files?" |
| AI-amplified security / AI for security | Existing security products that use AI to detect or respond to threats | "Does my SIEM triage faster with AI?" |

Most survey headlines ("AI is the top priority for new security spend") are about the second meaning. Products that control AI agents belong to the first.

## Spending evidence

### Gartner: securing AI forecast (August 26, 2026)

Shared reference ID: `gartner-securing-ai-forecast` in the [Technical Docs framework register](https://github.com/heyfunwhoa/technical-docs-platform/blob/main/frameworks/README.md) (proposed; review pending).

- Total securing-AI spending: about $2.84B in 2026, $4.78B in 2027 (+68.7%), and almost $7.7B in 2028.
- Named segments, 2026 → 2027 (US$ millions):

| Segment | 2026 | 2027 | 2027 growth |
| --- | --- | --- | --- |
| AI application security | 508 | 851 | 67.5% |
| AI usage control | 433 | 749 | 73.0% (fastest) |
| AI governance platforms | 275 | 462 | 68.0% |
| AI gateway | 251 | 429 | 70.9% |
| Other securing AI | 1,368 | 2,292 | 67.5% |
| **Total** | **2,835** | **4,783** | **68.7%** |

- Gartner expects established vendors to hold governance-platform and gateway segments by adding features, while usage control and application security attract a wave of startups.
- Context: Gartner's 3Q26 forecast puts total information security end-user spending at $247.5B in 2026. Securing AI is roughly 1% of it.

Mapping note (editorial, not Gartner's): agent-on-endpoint control products most plausibly fall under AI usage control. Gartner does not publish vendor-to-segment mapping here; treat any placement as Unknown until a primary source states it.

### IANS Research and Artico Search: 2026 Security Budget Benchmark (September 2026)

Survey of 500+ US security executives, April–August 2026. Read through press coverage; the full report was not opened in this pass.

- Average security budget growth 5% in 2026; median budget flat for a second year; 64% asked for an increase and 45% got one.
- 69% of CISOs named AI for security as the top priority for net-new dollars.
- **Only 24% track AI as a separate security budget line.** 38% embed AI in the security budget and 38% fund it through IT, data or innovation budgets.
- AI security tooling is about 3% of the average security budget; software overall is 35%.
- 64% expect a budget increase in 2027.

### Forrester: 2027 Budget Planning Guides (July 2026)

- More than 80% of technology leaders expect budget increases in 2027.
- The security-and-risk guide frames 2027 around agentic AI and post-quantum migration, and names token economics as a new security budget line. Full guide not opened (subscription).

## What this means for any buyer scenario

1. **The money is real but mostly unlabeled.** In about three of four organizations there is no line called "AI security." A securing-AI purchase usually needs a champion to reallocate existing security money or find budget in IT, data or an innovation program.
2. **Ask whose budget paid, not whether there is budget.** Discovery should record the funding source: existing security line, net-new security dollars, IT/data/innovation, or a project budget attached to an AI rollout.
3. **Flat median budgets mean displacement.** Net-new AI dollars often come from somewhere else in the security budget; identify what gets cut or consolidated.
4. **Established identity and endpoint lines behave differently.** Categories with a long-standing budget line (identity, endpoint protection) compete on replacement and consolidation, not on creating a line. Compare a new securing-AI product against that reality in its actual buyer scenario; this note does not assert competition between any two vendors.

Add these fields to the per-project capture in the foundation: **funding source** (named security line / reallocated security spend / IT-data-innovation / AI program budget) and **whether a dedicated AI budget line exists**.

## Uncertainty and Unknowns

- Gartner figures come from its newsroom release and mirrored tables in press coverage; the full forecast is paywalled.
- Gartner's identity/IAM segment value for 2026 was not available from a public source in this pass: Unknown.
- IANS sample is US security executives; not representative of every region or company size.
- Commercial market-sizing firms (e.g. MarketsandMarkets, Polaris) publish "agentic AI security" totals that differ by more than 10x because their definitions differ. They are excluded here; do not mix them with Gartner's securing-AI numbers.

## Sources

- Gartner, "Gartner Forecasts the Market for Securing AI Will Reach $4.8 Billion in 2027," press release, published 2026-08-26: https://www.gartner.com/en/newsroom/press-releases/2026-08-26-gartner-forecasts-the-market-for-securing-ai-will-reach-almost-5-billion-in-2027 (direct fetch failed in this session; figures read from Gartner's mirrored newsroom page and from CXOToday, IT Brief and CRN Asia coverage, observed 2026-12-01).
- Gartner, Forecast: Information Security, Worldwide, 3Q26 (2026-09-24), as summarized by Software Strategies Blog: https://softwarestrategiesblog.com/category/sdwan/ (secondhand; observed 2026-12-01).
- IANS Research and Artico Search, 2026 Security Budget Benchmark Report, via CSO Online (2026-09-17) https://www.csoonline.com/article/4223455/security-spending-is-growing-except-for-the-typical-ciso.html, Dark Reading https://darkreading.com/cybersecurity-operations/ai-security-spending-jumps-fear-outpaces-proof-value, IT Brief https://itbrief.com.au/story/ai-tops-cybersecurity-spending-as-cisos-boost-budgets (observed 2026-12-01).
- Forrester, 2027 Budget Planning Guides press release (2026-07-15): https://www.forrester.com/press-newsroom/forresters-2027-budget-planning-guides/ and SecurityBrief coverage https://securitybrief.co.nz/story/forrester-warns-bigger-ai-budgets-won-t-fix-weak-ops (observed 2026-12-01).

Rights: short paraphrases and figures with attribution; no copied report text or graphics.
