---
id: "mdr"
type: "category"
name: "Managed detection and response"
layer: "core"
vendors: 14
---

# Managed detection and response

A provider watches alerts and responds under a contract. The technology may be theirs or the customer's. MDR is an operating model. It is not proof that a particular detection exists.

**Buyer question:** Who is on the hook after hours, and which actions may they take without us?

**Usual owner:** CISO or SOC manager.

**Budget source:** SecOps services, separate from a software subscription even when the same logo sells both.

## Owning seats

- SOC manager (`soc-lead`)
- Incident responder (`incident-response`)
- MSSP / MDR operations lead (`mssp-ops`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

- Arctic Wolf: Managed detection and response on its Aurora platform, with Security Teams Arctic Wolf says protect customers 24x7. The contract is the product; detection content is not checked here.
- Expel: Managed detection vendor often brought in beside an existing EDR or SIEM. Not assumed to replace that tool.
- Red Canary: Managed detection vendor; part of Zscaler since 1 Aug 2025 and branded Red Canary, a Zscaler company. Detection capabilities not sourced here.
- Secureworks: Managed detection and security-services incumbent; acquired by Sophos on 3 Feb 2025. Confirm whether the conversation is MDR or consulting.
- Daylight: AI-run managed detection and response: AI agents tailored to each customer handle routine monitoring, triage and investigation, with security engineers overseeing decisions. Extends MDR coverage to AI systems such as agents, MCP servers and LLM activity rather than selling a separate agent-control product.
- TENEX.AI: TENEX.AI sells managed detection and response run by AI agents with named human analysts, delivered inside the customer's own Google Cloud SecOps or Microsoft Sentinel. It also sells SIEM engineering and a co-managed tier where the customer keeps the case queue.
- Huntress: Managed EDR, identity threat detection, SIEM and awareness training for SMBs and the MSPs that serve them.

## Vendors (adjacent)

- Flashpoint
- Bitdefender
- Sophos
- Kaseya
- WatchGuard
- ESET
- Malwarebytes

## What buyers do instead

- Build an in-house 24x7 SOC. Good enough when: Large enterprise with budget for shifts and retention. Breaks when: Hiring, burnout, or coverage gaps on nights and weekends. — hypothesis

## Objections

- "Our IR retainer covers this." — hypothesis
- "The per-tenant cost kills our margin." — hypothesis

## Triggers

- No overnight coverage
- An EDR renewal that adds a service
- The MDR provider misses an incident or can't cover cloud and identity.
- A ransomware attack hits the company or a close peer, and restores or OT operations are disrupted.
- Senior analysts leave, or the SOC can't fill open roles.

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
