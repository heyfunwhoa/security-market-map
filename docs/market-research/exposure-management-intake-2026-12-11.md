# Agentic exposure management intake — 2026-12-11

**Observed / last checked:** 2026-12-11. **Status:** research candidates (`verificationStatus: research_candidate`, claims `vendor_published`); human editorial review pending. **Owner:** Stack Atlas maintainer. **Next review:** 2027-01-11, or on a funding, product or acquisition change.

Typed records: [`lib/data/exposure-management-intake-2026-12-11.ts`](../../lib/data/exposure-management-intake-2026-12-11.ts). Funding candidates: [`data/funding/candidates/2026-12-11-exposure-management-rounds.json`](../../data/funding/candidates/2026-12-11-exposure-management-rounds.json).

## Buyer question first

The vulnerability backlog is larger than any team can patch. Which findings are actually exploitable in this environment, what is the fastest safe way to close them (patch, config change or a control already owned), and who does the work? Use the existing `it-vulnerability-management` and `ctem` category pages for the vendor-neutral explanation before reading profiles.

## Reconciliation before adding

Searched `lib/data`, `context` and `docs` on main `db4927f` for each name.

| Company | Existing records | Decision |
| --- | --- | --- |
| Dux | `dux`, `dux-agentic-exposure-management` (PR #466) | **Enriched**: seed-round and founders claims from the company release; funding candidate. |
| Zafran | `zafran`, `zafran-platform` | No change. |
| Nagomi | `nagomi`, `nagomi-platform` | No change. |
| Cogent Security | none (the "Cogentrix" hits are an unrelated customer story) | **Added** `cogent-security` / `cogent-vulnerability-agents`; funding candidate. |
| Averlon | none | **Added** `averlon` / `averlon-remediation-operations`. No funding row: no primary release read. |
| Tenable, Qualys, Rapid7, XM Cyber, Pentera, ArmorCode, Armis | existing | No change. |
| Hive Pro, NopSec, Strobes | none | **Deferred**: seen only on a tool directory; no primary source read. |

No new category, capability, relationship or navigation.

## Placement (zoom out → zoom in)

`/landscape` → Corporate & IT security → `it-vulnerability-management` (primary), `ctem` (adjacent, as for Dux, Zafran and Nagomi) → `/vendors/[slug]`. Broaden again through the category page or the unfiltered landscape.

Sharing a category does not make these direct competitors. No public win/loss or head-to-head evidence was found. Cogent and Averlon emphasize remediation execution; Dux, Zafran and Nagomi emphasize exploitability plus compensating controls. That is a positioning difference from vendor pages, not a tested one.

## Sources

| Source ID | Page | Supports |
| --- | --- | --- |
| `src-emi-dux-seed-release` | Business Wire, 2025-12-16 | $9M seed, leads, founders, Tel Aviv/New York |
| `src-emi-cogent-series-a` | cogent.com blog, 2026-02-18 | $42M Series A, $53M total, agent lifecycle, 97% vendor-reported outcome |
| `src-emi-averlon-home` | averlon.ai | Exploitability triage, fixes in developer tools, Precog |

## Unknowns and disagreements

- Dux Series A: a recruiter reports one "announced soon"; not recorded until announced.
- Cogent headquarters (San Francisco vs Austin) and founding year (2024 vs 2025) disagree across coverage.
- Averlon funding: coverage gives $8M seed with totals of $10M–$10.5M; no primary release read.
- Outcome figures from Cogent and Averlon have no published method.

## Full profiles

Each follows the repo's source-based profile layout: buyer decision, company, funding, positioning timeline, customer evidence, product and architecture, shortlist hypotheses, pilot design, unknowns and a source record.

- [Dux](dux-profile-2026-12.md)
- [Zafran](zafran-profile-2026-12.md)
- [Nagomi Security](nagomi-profile-2026-12.md)
- [Cogent Security](cogent-security-profile-2026-12.md)
- [Averlon](averlon-profile-2026-12.md)

## Review and handoff

- Human reviewer / date / decision: **pending**.
- Changed typed IDs: two vendors, two products, three sources, seven claims, all new. No existing ID changed.
