---
id: "pam"
type: "category"
name: "PAM and PIM"
layer: "core"
vendors: 26
---

# PAM and PIM

Privileged elevation, just-in-time access, session controls, credential custody, and zero standing privilege. A standing admin password in a vault is not the same control as a time-bound role.

**Buyer question:** How does an administrator get powerful access for a short time, and what proof do we keep?

**Usual owner:** PAM owner or infrastructure security, sometimes the same person as IGA.

**Budget source:** Privileged access program, often separate from workforce SSO.

## Owning seats

- Identity security lead (`identity-security`)
- PAM owner (`pam-owner`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

- ManageEngine: Mid-market Active Directory administration and privileged access products. Confirm which SKU is installed before comparing it to an enterprise IGA suite.
- Palo Alto Networks: Closed the CyberArk acquisition on 11 Feb 2026 and introduced Idira on 12 May 2026. Idira customers began moving to Palo Alto Networks support, learning, and community services on 16 Nov 2026. A Prisma Cloud CNAPP page is still live, but on 12 Dec 2026 Palo Alto Networks' Cloud Security menu points to Cortex Cloud; confirm which one the customer licenses. Do not merge Idira, secrets, and CNAPP into one capability row. Palo Alto Networks markets Cortex DSPM for cloud and AI data exposure. Vendor-reported DSPM scope reviewed 2026-12-12.
- BeyondTrust: Privileged access vendor. Session and vault capabilities are commonly why buyers shortlist them. This seed does not check those capabilities without a cited page.
- Delinea: PAM vendor known for Secret Server and privileged access. Confirm whether the deal is vaulting, session control, or both.
- Teleport: Infrastructure access platform. Buyers associate it with certificate-based access to infrastructure. Capability cells are unknown here.
- StrongDM: Universal access management with just-in-time runtime authorization, per Delinea. Part of Delinea since 5 Mar 2026; www.strongdm.com redirected to delinea.com/strongdm on 9 Dec 2026.
- Britive: Runtime privileged access: Britive says access is created for a task and removed when it ends, for human, agentic AI and non-human identities across clouds, Kubernetes, SaaS, databases and servers. Not assumed to replace a workforce IGA suite.
- Apono: Cloud access and agent-runtime vendor in SACR's March 2026 runtime note. Intent-based access is their framing. It is not checked.
- Formal: Network-layer least-privilege access for people and AI agents. A reverse proxy in the customer VPC brokers access to databases, SSH, Kubernetes and internal APIs; a forward proxy on laptops, VMs and pods inspects outbound agent traffic. Policies are written in Rego and managed as code.
- P0 Security: Just-in-time privileged access vendor now leading with runtime access control for AI agents. The Runtime Access platform names Access Management, Privilege Governance, Policy Studio and Inventory modules and applies one authorization model to users, machines and agents: discover identities and access paths, authorize each action at runtime with JIT privilege, deny or review, and log the full action chain.
- SGNL: Continuous Identity: a runtime access enforcement layer between identity providers and the SaaS and hyperscaler resources that people, NHIs and AI agents reach, granting, denying or revoking access as risk changes. Acquired by CrowdStrike (announced 8 Jan 2026, closed 20 Feb 2026); sgnl.ai now serves CrowdStrike Falcon Next-Gen Identity Security.
- Xage Security: Zero-trust identity platform (the Xage Fabric) applying identity-based access to users, machines, applications, workloads and AI agents across IT, OT, cloud and AI environments, with a focus on high-stakes and critical-infrastructure settings. Positions itself as a newer privileged access management vendor.

## Vendors (adjacent)

- C1
- Opal Security
- SailPoint
- One Identity
- Microsoft
- HashiCorp
- Silverfort
- SpecterOps
- Venafi
- JumpCloud
- ThreatLocker
- Linx Security
- ObserveID
- miniOrange

## What buyers do instead

- Shared password manager for admin credentials. Good enough when: Small admin team and no session recording requirement. Breaks when: Auditors ask for session evidence or just-in-time access. — hypothesis

## Objections

- "Our identity provider covers this." — hypothesis
- "We need to finish the vault rollout before anything else." — hypothesis

## Triggers

- Standing domain admins
- Audit of shared root
- Vendor remote access
- Privileged breach
- A breach or near-miss starts with stolen or abused credentials.
- A New York-regulated financial firm prepares its annual NYDFS Part 500 certification.
- An audit flags access reviews, privileged access, or evidence gaps.

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
