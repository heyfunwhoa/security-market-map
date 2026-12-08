---
id: "client-side-web-security"
type: "category"
name: "Client-side web security"
layer: "core"
vendors: 2
---

# Client-side web security

Visibility into scripts and other resources that execute in a visitor’s browser. Teams concerned about e-skimming use these controls to inventory third-party checkout scripts and detect unexpected changes to a protected page.

**Buyer question:** Which scripts does the customer's browser load on checkout, who approved them, and how quickly would the team notice a change?

**Usual owner:** AppSec and the e-commerce engineering team, with payments and compliance owners for in-scope pages.

**Budget source:** Application protection or e-commerce security.

## Owning seats

- AppSec lead (`appsec`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

_None recorded._

## Vendors (adjacent)

- Cloudflare
- Akamai

## What buyers do instead

- Maintain script approvals and browser change monitoring in house. Good enough when: A web team owns a small set of checkout pages, can observe what customers receive and can review its own change alerts. Breaks when: Third-party scripts change faster than the team can reconcile inventories, investigate alerts or maintain evidence across storefronts. — hypothesis

## Objections

- "This will slow our campaigns." — hypothesis

## Triggers

- A new third-party checkout script
- Review of payment page controls
- An unexplained browser-side change

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
