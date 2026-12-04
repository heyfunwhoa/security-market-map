# IT and leadership seats: evidence pass (Dec 2026)

Retrieved 2026-12-03. Adds sources and title coverage for the general, non-AppSec seats that shape security deals: CIO, CISO, IT operations, CFO and the board. All sources are registered in `lib/data/persona-sources.ts`; this note records what each one supports and what is still a hypothesis.

## Zoom-level placement

- **Zoom out:** `/personas` (seat map by function) and `/api/persona-model` (consumed by Account Signal Engine's persona snapshot).
- **Zoom in:** existing seat pages for `cio`, `ciso`, `it-operations`, `cfo` and `board-audit-committee`. No new seats, pages or navigation. Title routing goes through the existing `matchTitle()`.

## What changed

| Seat | Change | Source |
| --- | --- | --- |
| `cio` | Pain: operationalizing AI now outranks cybersecurity as the top functional priority | Evanta (Gartner) 2026 CIO survey |
| `cio` | Pain: AI programs must show ROI; 19% say AI met or beat business goals | CIO.com State of the CIO 2026 |
| `cio` | Profile sources: duties from BLS and O*NET; aliases MIS Director, IS Director, CDIO, VP of IT | BLS OOH, O*NET 11-3021 |
| `ciso` | Scope pain upgraded to sourced: 52% say scope is no longer fully manageable | IANS 2026 State of the CISO |
| `ciso` → `cio` | Existing `reports-to` edge: the IANS excerpt now records 64% into IT, 36% to business leaders | IANS 2026 State of the CISO |
| `it-operations` | Job sourced; aliases systems, network and LAN administrator, infrastructure and service desk manager | O*NET 15-1244 |
| `cfo` | Pain: security budgets mostly flat; 45% grew in 2026, 64% expect growth in 2027 | TechTarget coverage of IANS 2026 budget benchmark |
| `board-audit-committee` | Pain: cyber oversight assigned to a named committee (91% of 1,098 Item 1C filers) | RSM Item 1C analysis, SEC cyber rule |
| Titles | `network-ops` rule (network admin/engineer → IT ops, not network security); acronyms CDIO, MIS, NOC, ITSM | O*NET 15-1244 |

O*NET 15-1212 (Information Security Analysts) is registered as a source but not yet attached to a profile. It supports the existing generic "security analyst" and ISSO title rules.

## Limits

- The IANS figures come from the press release and news coverage, not the gated full reports.
- RSM's reporting-line detail is behind a download form and was not reviewed.
- The CIO.com and Evanta surveys are vendor-run community surveys; treat them as directional.
- Company-size budget bands (IANS small and mid-market CISO report) were seen only through a secondary summary. They are not added as typed data until the primary is checked.
- A 15-posting job sample of CISO roles named reporting lines in 5 postings (CTO ×2, CPTO, group leadership, deputy director of technology). That is too small to publish, so it is not encoded.

## Next evidence to collect

1. **Job postings at scale:** a few hundred security and IT leadership postings, counted by stated reporting line and company size. Run with a credit cap.
2. **Item 1C reporting lines:** sample 30+ 10-K filings directly from EDGAR and record who the security leader reports to.
3. **Peer conversations:** use the questions below, then log patterns through [field notes](field-notes-template.md). Three or more conversations are needed before a line can be marked `field_validated`.

### Peer conversation guide (15 minutes)

1. What's your title, and who do you report to, solid line and dotted line?
2. Which functions sit under you (IAM, GRC, SecOps, IT)?
3. Think of your last security purchase over $50K. Who was involved, start to finish?
4. Who almost stopped it, and why?
5. Who signed? Was it budgeted or new money?
6. How long did procurement and vendor review take?
7. What does your board or leadership ask about most?

Record company size band and month only, no names, per `docs/research-publication-boundary.md`.
