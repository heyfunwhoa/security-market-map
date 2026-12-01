# CIAM market build-out from Gartner's 2026 CIAM research

As of **2026-11-30**. Status: researched and proposed. Human review is pending. Owner: repository maintainer. Next review: **2027-02-28**, or when Gartner republishes.

## Why

The owner asked to use the 2026 Gartner Magic Quadrant for CIAM to fill out the CIAM market. Gartner's own pages refuse automated requests, so the source is Descope's announcement post, which names every vendor on the chart. That vendor list is used as a **coverage list**: vendors it names that the map was missing are added as research candidates, each checked against the vendor's own pages.

Canonical records: [typed data](../../lib/data/ciam-analyst.ts). The map's own CIAM definition is unchanged.

**Zoom placement:** domain identity, then category `ciam`, then use case `uc-ciam`, then vendor and product pages. Existing vendor IDs reused: `okta`, `ping`, `ibm`, `thales`, `descope`, `frontegg`. No navigation changes.

## Placements are kept out of typed claims

`lib/catalog.test.ts` ("does not record an analyst rank") blocks Magic Quadrant placements in claim statements. This batch follows that rule. The table below is an **attributed reference lens** for reading, not catalog data. It does not rate capability and does not make vendors direct competitors.

Source: [Descope, 2026-11-02](https://www.descope.com/blog/post/2026-gartner-magic-quadrant-ciam), describing Gartner's chart. Descope is itself placed on the chart.

| Quadrant | Vendors | Corroborated by the vendor's own site |
| --- | --- | --- |
| Leaders | Okta, Ping Identity, Transmit Security, IBM | Transmit (homepage, checked 2026-11-30) |
| Challengers | Strivacity, Thales | Strivacity (several pages, checked 2026-11-30) |
| Visionaries | Descope (only vendor) | Descope (the source itself) |
| Niche Players | WSO2, Widas Group, Frontegg, Monokee | Not checked |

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
| WSO2 | missing | vendor `wso2`, products `wso2-asgardeo` and `wso2-identity-server`, 1 claim |
| Widas | missing | vendor `widas`, product `cidaas`, 1 claim |
| Monokee | missing | vendor `monokee`, product `monokee-platform`, 1 claim |
| (category) | — | claim `claim-gartner-ciam-2026-scope` on `ciam` |

Okta, Ping, IBM, Descope and Frontegg were already in the map. Okta Customer Identity and PingOne got CIAM profiles in the same PR.

## Research review record

- Topic / buyer decision: which vendors a CIAM buyer will meet on a shortlist, and how analysts draw the category.
- Owner: repository maintainer. Reviewer / decision: pending.
- Source type / evidence status: Descope post is `vendor_marketing`; scope claim `needs_review`, low confidence. Vendor claims are `vendor_published`.
- Published / observed / last checked: per source / 2026-11-30 / 2026-11-30.
- Evidence level: **search excerpts of vendor pages, not full page loads.** Full-page fetches were not approved during the session. Spot-check before review.
- Rights: no Gartner text or chart reproduced; short paraphrases of vendor pages only.
- Unknowns: Gartner's own wording, evaluation criteria and full vendor list; funding and headquarters for Transmit, WSO2 and Monokee; current cidaas hosting regions.
- Consumer disposition: Security Market Map, update. Other consumers: no change.

## Open decision for the owner

If placements should become typed data, the "does not record an analyst rank" test has to change first. That is a policy change, so it was not made here.
