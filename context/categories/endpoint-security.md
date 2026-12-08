---
id: "endpoint-security"
type: "category"
name: "Endpoint security"
layer: "core"
vendors: 49
---

# Endpoint security

An endpoint protection platform (EPP) enforces policy on laptops and servers and can block or quarantine a file. Endpoint detection and response (EDR) records device activity so analysts can investigate an alert, scope affected hosts and take action. A single endpoint suite can provide both.

**Buyer question:** Can we show what the endpoint blocked, what actually ran, and who can contain an affected device?

**Usual owner:** IT or endpoint security manages coverage and policy. The security operations center investigates alerts and agrees containment authority with IT.

**Budget source:** Endpoint or IT security typically owns the license. Confirm who funds monitoring and after-hours response.

## Owning seats

- CISO / VP of security (`ciso`)
- IT / corporate security (`it-security`)
- SOC analyst (`soc-analyst`)
- Incident responder (`incident-response`)
- Digital forensics (`digital-forensics`)
- Insider risk (`insider-risk`)
- Cyber recovery / resilience (`cyber-recovery`)

## Who vendors sell to

From 3 vendors' own pages, mapped to seats editorially. Vendor audience, not proof of who buys.

- IT operations / systems administrator (`it-operations`): 3 of 3 vendors
- IT / corporate security (`it-security`): 2 of 3 vendors
- SOC manager (`soc-lead`): 2 of 3 vendors
- SOC analyst (`soc-analyst`): 1 of 3 vendors

## Vendors (primary)

- CrowdStrike: Endpoint and XDR vendor. The Falcon homepage retrieved 26 Oct 2026 describes endpoint detection and response as detecting and prioritizing malicious activity. Identity Protection is a module name on that page, so no ITDR cell is filled.
- SentinelOne: Homepage retrieved 26 Oct 2026 describes endpoint and identity protection in one agent, and says the platform detects, contains, and responds. That detection sentence is not an endpoint-only cell and not an ITDR cell.
- Ent: Intent-aware workspace security company founded by RiskIQ's founders; launched June 2026 with a $100M seed. A lightweight endpoint agent and browser extension interpret user and AI agent behavior and intervene before risky actions complete; used for insider risk, DLP, AI governance and threat prevention.
- Broadcom: Broadcom's Carbon Black portfolio includes endpoint detection and response. The Enterprise EDR binary store preserves samples under the customer's upload policy.
- Remedio: Finds and automatically fixes security misconfigurations on enterprise endpoints.
- Nucleon Security: French EDR vendor using zero trust and AI-based malware analysis, aimed at companies, public bodies and critical infrastructure.
- 1stProtect.ai: On-device endpoint security built on one enforcement engine (SIGMA) that runs offline and includes AI agent control.
- iVerify: Mobile security that detects spyware and compromised iOS and Android devices without an MDM profile.
- Bitdefender: Endpoint security vendor for consumers and businesses; GravityZone covers EPP, EDR, XDR and cloud posture.
- Halcyon: Anti-ransomware platform that detects, blocks and recovers from ransomware on endpoints alongside existing EDR.
- Sophos: Endpoint, firewall, email and MDR vendor managed through Sophos Central; owned by Thoma Bravo.
- Tanium: Endpoint management and security platform for real-time visibility, patching, compliance and threat response.
- Kaseya: IT management and security suite sold largely to MSPs, including EDR, patching, backup and MDR.
- Iru: Combined IT management and security platform for users, apps and devices, including Iru Endpoint.
- ESET: Privately owned endpoint protection vendor for consumers and businesses (ESET PROTECT).
- Lookout: Mobile endpoint security against malware, spyware, phishing and device compromise, plus mobile threat intelligence.
- CalCom Software: Server hardening that enforces secure configuration baselines (CIS and similar) without breaking production.
- Senteon: Continuous endpoint hardening that enforces compliance-aligned configurations.
- Cimcor: File integrity monitoring and system integrity assurance software (CimTrak) for compliance.
- Xcitium: Endpoint protection built on ZeroDwell containment of unknown files, with EDR, XDR and cloud products; formerly Comodo's security business.
- Malwarebytes: Device protection, identity monitoring and privacy tools for consumers and businesses (business line includes EDR and MDR).

## Vendors (adjacent)

- Microsoft
- AttackIQ
- Fortinet
- Check Point
- Expel
- Axonius
- Neo Security
- Fortra
- Binalyze
- Elastic
- Bay
- Backslash Security
- Origin
- Bold Security
- Glow
- Manifold
- Asymptote Labs
- Cisco
- LimaCharlie
- Tenet Security
- Zimperium
- ThreatLocker
- DefensX
- WatchGuard
- Huntress
- Trellix
- GLIMPS
- Antiy Labs

## What buyers do instead

- Operating system built-in antivirus. Good enough when: Small fleet with low risk and no EDR requirement from insurers or customers. Breaks when: Insurers, customers, or an incident require detection and response, not just prevention. — hypothesis
- MDR provider brings its own endpoint agent. Good enough when: No in-house SOC and endpoints are the main concern. Breaks when: The team wants to own detections, switch providers, or cover servers and cloud the same way. — hypothesis

## Objections

- "My team will end up supporting this." — hypothesis

## Triggers

- EDR renewal
- Ransomware
- Unmanaged servers

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
