---
id: "dns-security"
type: "category"
name: "DNS security"
layer: "core"
vendors: 1
---

# DNS security

Checking domain lookups against threat policy so devices cannot reach known malicious sites, and seeing which internal systems tried. Often called protective DNS. It is one layer at the network edge, not a replacement for a web gateway.

**Buyer question:** Can we stop devices reaching malicious domains, and see which ones tried?

**Usual owner:** Network security, sometimes the SOC.

**Budget source:** Network security.

## Owning seats

- Network security (`network-security`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

_None recorded._

## Vendors (adjacent)

- Cisco

## What buyers do instead

- Internal resolver with community blocklists. Good enough when: Devices stay on the corporate network and someone maintains the lists. Breaks when: Remote devices bypass the resolver or the lists lag new malicious domains. — hypothesis

## Objections

_None recorded._

## Triggers

- Malware calling home
- Remote workforce outside the perimeter
- Government protective-DNS guidance

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
