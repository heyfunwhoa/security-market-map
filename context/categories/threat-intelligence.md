---
id: "threat-intelligence"
type: "category"
name: "Threat intelligence"
layer: "core"
vendors: 19
---

# Threat intelligence

Finished reporting and indicator feeds that detection teams use. This map keeps the feed as its own category. A feed is not a detection, and a report is not an incident response retainer unless the contract says so.

**Buyer question:** Which actors and indicators does this team need, and who turns them into detections?

**Usual owner:** Threat intelligence or detection engineering.

**Budget source:** SecOps. Sometimes bundled with an MDR or a consulting retainer.

## Owning seats

- Threat hunter (`threat-hunter`)
- Threat intelligence analyst (`threat-intel`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

- Recorded Future: Threat intelligence vendor. A feed is not a detection. No indicator quality is asserted. Recorded Future says it was named a Leader in Forrester's Q3 2026 External Threat Intelligence Wave, which breaks out digital risk protection; it lists digital risk protection among its connected capabilities (vendor-reported, reviewed 2026-11-09).
- Flashpoint: Threat intelligence vendor named beside Recorded Future. Unverified here.
- Flare: Flare provides external threat intelligence. Analysts can investigate company code found in public repositories and account credentials reported in breaches.
- SOCRadar: SOCRadar monitors external threats. Its Brand Protection offering covers impersonation and its public-code monitoring can flag exposed company material.
- Group-IB: Group-IB offers digital risk protection for companies dealing with suspicious domains and misuse of their trademarks.
- Searchlight Cyber: Searchlight Cyber provides threat intelligence that connects external activity, including credentials in circulation, to an organization.

## Vendors (adjacent)

- Google
- Secureworks
- Dragos
- Dropzone AI
- Stairwell
- SOC Prime
- ZeroFox
- Legion Security
- Anomali
- iVerify
- Lookout
- Authentic8
- Antiy Labs

## What buyers do instead

- Free feeds and community sharing groups. Good enough when: Basic indicator blocking and a small team. Breaks when: Analysts need context, relevance, and fewer false positives. — hypothesis
- Intelligence bundled in the EDR or SIEM. Good enough when: Intelligence is consumed only inside detections. Breaks when: Strategic reporting, takedowns, or sector-specific intelligence are required. — hypothesis

## Objections

- "We already get more intel than we can use." — hypothesis

## Triggers

- A sector-specific threat
- Indicators nobody operationalizes

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
