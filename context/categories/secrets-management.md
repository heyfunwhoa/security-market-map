---
id: "secrets-management"
type: "category"
name: "Secrets management"
layer: "core"
vendors: 28
---

# Secrets management

Vaulting, credential delivery, dynamic issuance, leases, rotation, revocation, PKI and key management. A stored secret, a short-lived credential and an underlying persistent permission are different controls. The workload or person using a credential is a separate identity.

**Buyer question:** Where should this credential live, and can we issue it for a short time instead of storing it?

**Usual owner:** Platform, SRE, or a secrets-management owner.

**Budget source:** Platform engineering or security engineering. A vault module inside PAM is a different evaluation from an IGA suite.

## Owning seats

- Security architect (`security-architect`)
- PAM owner (`pam-owner`)
- DevOps / platform engineering (`platform`)
- Platform security (`platform-security`)
- CTO / VP of engineering (`cto`)

## Who vendors sell to

From 4 vendors' own pages, mapped to seats editorially. Vendor audience, not proof of who buys.

- DevOps / platform engineering (`platform`): 4 of 4 vendors
- Software developer (`developer`): 3 of 4 vendors
- Platform security (`platform-security`): 2 of 4 vendors
- GRC or trust lead (`grc-owner`): 1 of 4 vendors

## Vendors (primary)

- Palo Alto Networks: Closed the CyberArk acquisition on 11 Feb 2026 and introduced Idira on 12 May 2026. Idira customers began moving to Palo Alto Networks support, learning, and community services on 16 Nov 2026. A Prisma Cloud CNAPP page is still live, but on 12 Dec 2026 Palo Alto Networks' Cloud Security menu points to Cortex Cloud; confirm which one the customer licenses. Do not merge Idira, secrets, and CNAPP into one capability row. Palo Alto Networks markets Cortex DSPM for cloud and AI data exposure. Vendor-reported DSPM scope reviewed 2026-12-12.
- Delinea: PAM vendor known for Secret Server and privileged access. Confirm whether the deal is vaulting, session control, or both.
- HashiCorp: Vault is the reference product for dynamic secrets and PKI in this atlas. IBM completed the acquisition on 27 Feb 2025. On 12 Nov 2026 IBM said it acquired AuthMind to show how Vault-issued credentials are used afterward. Vault competes in a secrets-management evaluation and complements IGA when the question is issuance.
- Akeyless: Secrets management and machine access platform. On 2 Dec 2026 Akeyless announced Identity & Secrets Intelligence (ISI) for discovering identities, secrets and certificates and prioritizing risk through policies and a security graph. Separate issuance, discovery and agent runtime products when evaluating the platform.
- Amazon Web Services: AWS offers services for storing secrets, managing cloud access, checking configurations and prioritizing exposures. Amazon Cognito serves application teams managing customer sign-in.
- Google: Google Secret Manager is the cloud secret store on GCP. Same boundary as the other cloud secret stores: issuance and storage, not governance of every identity.
- Doppler: Developer-oriented secrets manager. Competes in a vault evaluation, not in IGA.
- Infisical: Infisical documents credential rotation for supported providers. The handoff between old and new credentials depends on the provider.
- Bitwarden: Bitwarden documents Secrets Manager with machine accounts, access tokens, CLI/SDK access and secret injection.
- 1Password: 1Password documents Secrets Automation through service accounts or Connect servers.
- Keeper Security: Keeper documents Secrets Manager as a KeeperPAM component for infrastructure secrets and application or CI/CD access.
- Pulumi: Pulumi offers ESC to assemble environment configuration and supply consumers with authorized secrets.
- OpenBao: The OpenBao project documents a database secrets engine that issues credentials from configured roles.

## Vendors (adjacent)

- Microsoft
- IBM
- BeyondTrust
- Teleport
- Oasis Security
- Aembit
- Venafi
- Keyfactor
- DigiCert
- Keycard
- Fortanix
- SPIFFE / SPIRE (CNCF)
- Autonomous Security
- Agentic Fabriq
- Hush Security

## What buyers do instead

- Cloud provider secret stores. Good enough when: One cloud, one platform team, few on-prem systems. Breaks when: Multi-cloud, on-prem, or dynamic credentials across many teams. — hypothesis
- Environment variables and config files. Good enough when: Very early stage with a handful of services. Breaks when: Rotation, audit, or offboarding becomes someone's weekend. — hypothesis

## Objections

- "Our cloud provider's native tools are enough." — hypothesis
- "We need to finish the vault rollout before anything else." — hypothesis

## Triggers

- Hardcoded database passwords
- Certificate expiry
- Vault consolidation
- A live credential is found in a public repo, ticket, or chat.
- A major cloud migration or a second cloud provider.

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
