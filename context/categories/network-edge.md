---
id: "network-edge"
type: "category"
name: "Network edge"
layer: "core"
vendors: 17
---

# Network edge

Firewalls, secure web gateways, ZTNA, and SASE. Buyers collapse these into one deal. They are not one control, and they are not a substitute for workforce identity.

**Buyer question:** What is allowed to connect, from where, and to which application?

**Usual owner:** Network security.

**Budget source:** Network security. Distinct from the IdP and from PAM.

## Owning seats

- IT / corporate security (`it-security`)
- Network security (`network-security`)
- OT / ICS security (`ot-security`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

- Zscaler: Security service edge vendor. Network-edge budget. Not an IdP, though it depends on one. On 23 Nov 2026 CrowdStrike agreed to acquire Zscaler; until a close is announced, treat Zscaler as an independent vendor.
- Netskope: Security service edge vendor named beside Zscaler. Not an identity provider.
- Fortinet: Network security vendor on firewall and SASE shortlists beside Palo Alto Networks. Modules unverified.
- Check Point: Firewall and network security incumbent. A shortlist name, not a sourced feature comparison.
- Cato Networks: SASE vendor. Cato AI Security, sold standalone or with SASE, covers employee AI use, AI applications and agents: discovering local, custom and managed agents with their tools and MCP servers, and applying runtime controls before unsafe actions run.
- NetFoundry: NetFoundry positions the MCP Gateway inside a Zero Trust AI Enclave: agents, MCP servers, and models receive cryptographic identities, while policy authorizes access before a routable path exists. The gateway keeps MCP servers private and provides aggregation, namespacing, tool filtering, and isolated client sessions.
- WatchGuard: Firewall, endpoint, MDR and NDR vendor sold largely through partners and MSPs.
- Pomerium: Identity-aware proxy that evaluates identity, context and policy on every request to private apps and services, now extended to AI agents: per-user permissions in shared ('multiplayer') agent sessions, blocking unauthorized tool calls and logging access decisions.

## Vendors (adjacent)

- Palo Alto Networks
- Cloudflare
- Illumio
- Island
- Forcepoint
- Solo.io
- DefensX
- Sophos
- Garrison Technology

## What buyers do instead

- VPN and perimeter firewalls kept as they are. Good enough when: Mostly office-based staff and few cloud apps. Breaks when: Remote work, SaaS, and edge-device vulnerabilities make the perimeter the weak point. — hypothesis
- Cloud provider network controls only. Good enough when: Workloads live in one cloud and users reach SaaS directly. Breaks when: User traffic, branch offices, and private apps need consistent policy. — hypothesis

## Objections

- "Our firewall vendor already covers this." — hypothesis

## Triggers

- VPN replacement
- Branch or SASE refresh

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
