# CIAM market build-out from Gartner's 2026 CIAM research

As of **2026-11-30**; full-page source check **2026-12-01**. Status: researched and proposed. Human review is pending. Owner: repository maintainer. Next review: **2027-02-28**, or when Gartner republishes.

## Why

The owner asked to use the 2026 Gartner Magic Quadrant for CIAM to fill out the CIAM market. Gartner's own pages refuse automated requests, so the source is Descope's announcement post, which names every vendor on the chart. That vendor list is used as a **coverage list**: vendors it names that the map was missing are added as research candidates, each checked against the vendor's own pages.

Canonical records: [typed data](../../lib/data/ciam-analyst.ts). The map's own CIAM definition is unchanged.

**Zoom placement:** domain identity, then category `ciam`, then use case `uc-ciam`, then vendor and product pages. Existing vendor IDs reused: `okta`, `ping`, `ibm`, `thales`, `descope`, `frontegg`. No navigation changes.

## Placements are kept out of typed claims

`lib/catalog.test.ts` ("does not record an analyst rank") blocks Magic Quadrant placements in claim statements. This batch follows that rule. The table below is an **attributed reference lens** for reading, not catalog data. It does not rate capability and does not make vendors direct competitors.

Source: [Descope, 2026-11-02](https://www.descope.com/blog/post/2026-gartner-magic-quadrant-ciam), describing Gartner's chart. Descope is itself placed on the chart.

| Quadrant | Vendors | Corroborated by the vendor's own site |
| --- | --- | --- |
| Leaders | Okta, Ping Identity, Transmit Security, IBM | Transmit (platform page, checked 2026-12-01) |
| Challengers | Strivacity, Thales | Strivacity (B2B page, checked 2026-12-01) |
| Visionaries | Descope (only vendor) | Descope (the source itself) |
| Niche Players | WSO2 (now Choreo Labs), Widas Group, Frontegg, Monokee | Not checked |

**Caveats**
- The source gives three different dates for the report: the chart says "as of September 2026", the reference list 28 October 2026, and the FAQ "November 2026".
- The vendor list comes from Descope's description of the chart image. Gartner's full report was not read; vendors evaluated but not plotted, if any, are unknown.
- Gartner states that it does not endorse any vendor depicted in its research.
- Report scope, per Descope's paraphrase: customer, partner and machine identity, including AI agents. Workforce use cases are in separate Gartner research. Recorded as claim `claim-gartner-ciam-2026-scope`.
- Amazon Cognito, WorkOS, Stytch and Clerk have CIAM profiles in this map but are not on Descope's list. Do not read their absence as a judgment; Gartner's inclusion criteria were not read.

## Added

| Vendor | Status before | Added |
| --- | --- | --- |
| Transmit Security | missing | vendor `transmit-security`, product `transmit-mosaic`, 1 claim |
| Strivacity | missing | vendor `strivacity`, product `strivacity-platform`, 1 claim |
| Thales | DSPM only | product `thales-onewelcome`, 1 claim, acquisition event (2022-07-12); `ciam` added as an adjacent category |
| WSO2 → Choreo Labs | missing | vendor `choreo-labs` (former name WSO2), products `asgardeo` and `wso2-identity-server`, 1 claim, rename event (2026-11-17) |
| Widas | missing | vendor `widas`, product `cidaas`, 1 claim |
| Monokee | missing | vendor `monokee`, product `monokee-platform`, 1 claim |
| (category) | — | claim `claim-gartner-ciam-2026-scope` on `ciam` |

Okta, Ping, IBM, Descope and Frontegg were already in the map. Okta Customer Identity and PingOne got CIAM profiles in the same PR.

## Research review record

- Topic / buyer decision: which vendors a CIAM buyer will meet on a shortlist, and how analysts draw the category.
- Owner: repository maintainer. Reviewer / decision: pending.
- Source type / evidence status: Descope post is `vendor_marketing`; scope claim `needs_review`, low confidence. Vendor claims are `vendor_published`.
- Published / observed / last checked: per source / 2026-11-30 / 2026-11-30.
- Evidence level: search excerpts on 2026-11-30, then **every cited page loaded in full on 2026-12-01**. The full-page check changed:
  - WSO2 renamed itself Choreo Labs on 2026-11-17 (GlobeNewswire release). The vendor record now uses the new name; its 2025 release URL now redirects to choreolabs.com.
  - Transmit's platform page does not mention SSO or federation; removed from the product text.
  - Strivacity's data residency is a separate isolated instance per region, not a per-organization setting.
  - Thales does not name "regulated industries"; GDPR appears only in its FAQ. IdCloud is not described.
  - The WSO2 release does not name Private Identity Cloud; it says Asgardeo comes in multitenant and private SaaS versions.
  - Confirmed: Monokee is based in Padova, Italy; cidaas says it is made and hosted in Germany; the cidaas post is dated 2026-08-24.
  - `wso2.com/identity-server/` could not be loaded (redirect to another site); that URL is unverified.
- Rights: no Gartner text or chart reproduced; short paraphrases of vendor pages only.
- Unknowns: Gartner's own wording, evaluation criteria and full vendor list; funding for Transmit, Choreo Labs and Monokee; Transmit headquarters; cidaas hosting regions beyond "Germany".
- Consumer disposition: Security Market Map, update. Other consumers: no change.

## Open decision for the owner

If placements should become typed data, the "does not record an analyst rank" test has to change first. That is a policy change, so it was not made here.
