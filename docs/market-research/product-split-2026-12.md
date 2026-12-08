# Per-product records for ten priority vendors (2026-12-08)

Research candidates. Data: `lib/data/product-split-2026-12.ts`. Every product comes from the vendor's own product page, press release or blog, read on 2026-12-08.

## Why

The December gap batch gave each vendor one generic `<vendor>-platform` record, so vendor pages listed product names without describing any of them. Buyers evaluate these products separately: Zimperium's device protection goes to IT and the SOC, its app shielding to AppSec.

## What changed

- **Split into 30 product records** for Zimperium (4), Guardsquare (4), ThreatLocker (4), Halcyon (2), Oligo (3), Huntress (3), Tanium (3), Data Theorem (5) and Lookout (2). Each has its own description, category, availability note and source, plus one vendor-published claim.
- **Generic records removed** for those nine vendors (generator `SPLIT_VENDORS`). Oligo's runtime-blocking claim moved to `oligo-runtime-platform`.
- **Protect AI removed** from the gap batch. It is part of Palo Alto Networks and Guardian is already recorded as `protect-ai-guardian`, so the extra vendor was a duplicate.

## Placement

Each product sits in the existing category that matches its buyer decision; no new category. Examples: Zimperium MTD in endpoint security, zScan/zShield/zDefend in mobile app security; Huntress Managed ITDR in ITDR; Tanium Exposure Management in IT vulnerability management (not CTEM, which is a gated category).

## Unknowns and checks

- Most pages don't state a GA date; availability notes say so.
- Oligo Runtime AI Security is **limited**: Oligo says AI-SPM and AI-DR are in private preview (checked on the page).
- Halcyon's site also describes a Ransomware Operations Center; whether it replaces RDR is not confirmed.
- ThreatLocker Detect is described on a ThreatLocker blog post, not a product page.
- Lookout's offering is now called Mobile AI Security; earlier records used Mobile Endpoint Security.
- Spot-checked against the live pages: Oligo private preview, Halcyon RDR included at no extra cost, zDefend as an in-app RASP SDK. A former name for zDefend and the RDR release date could not be confirmed and were left out.

## Pricing and customer stories (same day)

Data: `lib/data/pricing-stories-2026-12.ts`. Vendor sites only.

- **Public prices (4):** Huntress Managed EDR $8.99/month per endpoint and Managed ITDR $4.80/month per licensed identity (both confirmed on the live pricing page); $4.00/month per source shown under Managed SIEM with an "Extended Retention" label, so it may not be the base SIEM price; Data Theorem Code Secure from $50/seat/month, stated in its 2024 launch release and not confirmed on a current pricing page. The other seven vendors publish no prices.
- **Customer stories (16):** two each for Zimperium, ThreatLocker, Halcyon, Oligo, Huntress, Tanium, Data Theorem and Lookout. Outcomes are the vendor's own numbers. No named Guardsquare case study was found on its site.
