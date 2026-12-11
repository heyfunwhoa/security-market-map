# AI SOC, MDR and exposure management intake batch — 2026-12

**Observed / last checked:** 2026-12-10. **Status:** research candidates in the typed catalog (`verificationStatus: research_candidate`, claims `vendor_published`); human editorial review pending. **Owner:** Stack Atlas maintainer. **Tracking:** KRU-412 (parent KRU-211). **Next review:** 2027-01-10, or earlier on a product, pricing or partnership change.

Typed records: [`lib/data/ai-soc-mdr-intake-batch-2026-12.ts`](../../lib/data/ai-soc-mdr-intake-batch-2026-12.ts). This is the first batch landed after PR #451, using one catalog writer from fresh main.

## Buyer question first

Who does the investigation work, and who is accountable when an alert is wrong? The same AI capability can be sold as software a SOC runs, as software a managed provider runs for many clients, or as a service the vendor runs itself. Use the [MSSP economics map](secops-mssp-economics-2026-11-06.md) for the vendor-neutral layers and delivery-cost model before reading these profiles.

## Reconciliation before adding

Searched case-insensitively for `dux`, `tenex`, `arambh`, `qevlar`, `daylight`, `prophet` and `swimlane` across `lib/data`, `context`, `docs` and `research` on main `6bace0e` and on every open PR head as of 2026-12-10.

| Company | Existing records | Pending work | Decision |
| --- | --- | --- | --- |
| Dux | none | PR #383 (SACR intake) lists "Dux" with no vendor ID under exposure assessment and prioritization | **Added** `dux` / `dux-agentic-exposure-management`. Resolves the PR #383 row; that PR can reference this ID. |
| TENEX.AI | none | none | **Added** `tenex-ai` / `tenex-agentic-mdr`. Matched on the tenex.ai domain because other companies use the name. |
| Arambh Labs | none | none | **Added** `arambh-labs` / `arambh-armor-os`. |
| Qevlar AI | none | none | **Added** `qevlar-ai` / `qevlar-ai-soc`. |
| Daylight | `daylight-security`, `daylight-mdr`, Series B source | none | No change. |
| Swimlane | `swimlane`, `swimlane-turbine`; MSSP news cited in the [SecOps landscape](agentic-secops-competitive-landscape.md) | none | No catalog change; lens note below. |
| Prophet | `prophet-security`, `prophet-ai-soc` | none | No catalog change; lens note below. |

No new category, capability, relationship type or navigation.

## Placement (zoom out → zoom in)

`/landscape` → SecOps or Corporate & IT security domain → existing category → `/vendors/[slug]`.

- **Dux:** primary `it-vulnerability-management`, adjacent `ctem`. CTEM is a program category here and deliberately holds no product cells, so Dux appears in the CTEM vendor list as adjacent.
- **TENEX.AI:** primary `mdr`, adjacent `ai-soc-investigation` and `siem` (it runs inside the customer's SIEM).
- **Arambh Labs, Qevlar AI:** primary `ai-soc-investigation`. Product use case: existing `uc-alert-investigation`.

Broaden again from any profile through its category page or the unfiltered landscape. Sharing a category does not make any of these direct competitors.

## Sources (all vendor-published, read 2026-12-10)

| Source ID | Page | What it supports |
| --- | --- | --- |
| `src-asm-dux-home` | https://dux.io/ | Exploitability analysis, customer-deployed lightweight mitigations, remediation routing |
| `src-asm-tenex-agentic-mdr` | https://tenex.ai/agentic-secops/agentic-mdr | Three service tiers, SIEM-native delivery, named analyst ownership |
| `src-asm-arambh-mssp` | https://arambhlabs.com/solutions/mssps | Multi-tenant operation, proposed MSSP pilot, one published case |
| `src-asm-qevlar-itracing` | Qevlar press release, 2026-01-30 (updated 2026-04-13) | I-TRACING deployment and resale; reported investigation-time reduction |

Only short paraphrases are stored. Outcome figures (Arambh 5.3 minutes from 45–60; Qevlar about tenfold to 4 minutes) are vendor-reported for one customer each, with no published baseline method. Do not compare them or generalize them.

## Unknowns

- Headquarters, funding, pricing and deployment model for all four.
- Whether Dux executes any mitigation, or only recommends.
- TENEX.AI's contractual service-level terms.
- Arambh's per-tenant isolation, which its own pilot plan lists as still to verify.
- Integrations lists for all four were not reviewed.

## Review and handoff

- Human reviewer / date / decision: **pending**.
- Changed typed IDs: four vendors, four products, four sources, eleven claims, all new. No existing ID changed.
- Generated outputs regenerated with `npm run context:md` and `npm run docs:personas`; not hand-edited.
- Downstream routing for this batch is recorded on KRU-412. Career research is out of scope.
