---
id: "ot-security"
type: "category"
name: "OT and IoT security"
layer: "core"
vendors: 11
---

# OT and IoT security

Visibility and detection for operational technology and unmanaged devices. This map keeps that work apart from corporate endpoint detection, because many of these assets cannot run an endpoint agent.

**Buyer question:** What is on the plant or device network, and what is it talking to?

**Usual owner:** OT security, with operations. Not the laptop team by default.

**Budget source:** OT security or a plant budget. A corporate EDR renewal does not cover it.

## Owning seats

- OT / ICS security (`ot-security`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

- Claroty: OT and IoT security vendor. Not a corporate EDR product.
- Dragos: Industrial cybersecurity vendor on OT shortlists. Capabilities unverified.
- Nozomi Networks: OT and IoT visibility vendor named beside Claroty and Dragos. No asset coverage is asserted.
- Armis: Asset intelligence vendor for unmanaged and operational devices. Often compared with both OT security and asset management. This seed places it on the OT and IoT shortlist.
- Exein: Embedded and IoT device security: firmware analysis and on-device runtime threat detection.
- Sternum: Runtime code and memory protection plus observability for connected IoT devices.

## Vendors (adjacent)

- OPSWAT
- Acalvio
- RunSafe Security
- Xage Security
- runZero

## What buyers do instead

- Air gaps and network segmentation. Good enough when: Isolated plants with little remote access. Breaks when: Remote access, IT/OT convergence, or a regulator needs visibility into OT traffic. — hypothesis
- Extend IT security tools into OT. Good enough when: A few OT assets that behave like IT systems. Breaks when: Industrial protocols and fragile devices can't take IT agents or scans. — hypothesis

## Objections

- "We can't risk downtime on the plant floor." — hypothesis
- "We can't take downtime to install anything." — hypothesis

## Triggers

- A plant network with no inventory
- An insurer question
- A ransomware attack hits the company or a close peer, and restores or OT operations are disrupted.

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
