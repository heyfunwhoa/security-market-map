---
id: "security-asset-management"
type: "category"
name: "Cyber asset management"
layer: "core"
vendors: 7
---

# Cyber asset management

A consolidated inventory of devices, accounts, and cloud assets from the tools that already see them. This map uses cyber asset attack surface management for that inventory. It is the list. It is not the scanner and not the EDR.

**Buyer question:** Can we name every asset, and which tool is the source of truth?

**Usual owner:** Security operations or IT asset management.

**Budget source:** Security operations. Often justified as the layer under exposure management.

## Owning seats

- Exposure / attack-surface owner (`exposure-management`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

- Axonius: Cyber asset management vendor. The inventory is the product. It does not replace EDR or vulnerability scanning.
- JupiterOne: Asset and relationship graph on CAASM shortlists beside Axonius. No coverage claim is checked.
- runZero: Agentless asset discovery and exposure management across IT, OT, IoT, cloud and mobile: asset inventory, exposures, attack paths and segmentation validation without agents, authentication or appliances. Acquired by Dragos on 21 Sep 2026 alongside NetRise.

## Vendors (adjacent)

- Armis
- Tanium
- Iru
- Panaseer

## What buyers do instead

- CMDB plus spreadsheets. Good enough when: A stable estate and a disciplined IT team. Breaks when: Cloud, SaaS, and shadow IT make the CMDB wrong within weeks. — hypothesis
- Inventory views in existing EDR and cloud consoles. Good enough when: Most assets are covered by one or two tools. Breaks when: Nobody can answer what exists across all tools, or what's unmanaged. — hypothesis

## Objections

_None recorded._

## Triggers

- Tools that disagree about what exists
- A board question about coverage

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
