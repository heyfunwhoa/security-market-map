# Secrets management landscape: Infisical and alternatives

Original inventory dated 2026-10-13. Buyer scenarios expanded 2026-11-20 UTC. Status: candidate research; pending maintainer editorial review. Sources observed 2026-10-13; publication dates unknown unless explicitly stated. Evidence is vendor/project-reported, not independently tested. Owner: repository maintainer. Next editorial review target: 2026-11-13 or material product change; no scheduled monitoring implied.

## December 8, 2026 research extension

- [Akeyless profile](akeyless-profile.md): Identity & Secrets Intelligence GA on December 2, documented code-secret status policies, graph and runtime authority; scope and SKU checks pending.
- [Reducing standing access](standing-access-reduction-foundation.md): compare vaulting, dynamic issuance, federation, credential brokering, and agent authorization without collapsing those controls.

## Seven secrets management buyer decisions

The [incident handoff guide](./workforce-identity-and-credential-response.md#from-public-alert-to-confirmed-containment) explains who acts after a public finding and what proves issuer revocation, application cutover and the scope of the usage review.

Start with the job the team needs to do. A vault read, a target password change and a database login give the team different evidence. After public exposure, confirm whether the issuer invalidated the old credential and whether the application picked up its replacement.

| Buyer scenario | What to ask for in an evaluation | Products and original evidence |
| --- | --- | --- |
| **Store and retrieve an application secret**. A payments service has a partner API key in its configuration file. Where should the replacement live, and which application identity may read it? | Show an authorized service reading the intended secret and an unrelated service being denied. Confirm how versions are selected. | [AWS Secrets Manager](https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html) AWS Secrets Manager stores application credentials and supports retrieving them at runtime through the service.<br>[Azure Key Vault](https://learn.microsoft.com/en-us/azure/key-vault/secrets/about-secrets) Azure Key Vault stores secret values encrypted at rest and decrypts them for authorized reads.<br>[Google Secret Manager](https://docs.cloud.google.com/secret-manager/docs/overview) Google Secret Manager stores values in secret versions. Consumers can reference a version, and administrators can disable or destroy versions. |
| **Deliver secrets to a running workload**. A Kubernetes deployment needs a database password after each change. How does the running application pick up the replacement? | Trace a test change from the source to the consumer. Identify every persistent copy and whether the workload reads the change or must restart. | [Doppler Kubernetes Operator](https://docs.doppler.com/docs/doppler-k8s-operator-syncing-secrets) The Doppler operator synchronizes configured values into a managed Kubernetes Secret in the specified namespace.<br>[Pulumi ESC](https://www.pulumi.com/docs/esc/concepts/environments/) Pulumi ESC resolves imports, retrieves provider values and decrypts authorized secrets when a consumer opens an environment. |
| **Give an application access to a team vault**. A release job needs a secret from the team’s existing password-management platform. How can the job retrieve just what it needs without a person signing in? | Ask which vaults or projects the identity can read, how its own access can be revoked, and what remains accessible after revocation. Check issuer-side rotation separately. | [Bitwarden Secrets Manager](https://bitwarden.com/help/secrets-manager-overview/) Bitwarden documents Secrets Manager with machine accounts, access tokens, CLI/SDK access and secret injection.<br>[1Password Secrets Automation](https://www.1password.dev/secrets-automation) 1Password documents Secrets Automation through service accounts or Connect servers.<br>[Keeper Secrets Manager](https://docs.keeper.io/keeperpam/secrets-manager/overview) Keeper documents Secrets Manager as a KeeperPAM component for infrastructure secrets and application or CI/CD access. |
| **Rotate a standing credential at its source**. A database password has leaked. Updating its value in a vault is one step. Who changes the password on the database and gets all clients onto the replacement? | Ask for the issuer-side result, proof that consumers switched and evidence that the old password stopped working. Check how partial failure is reported. | [AWS Secrets Manager](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html) AWS documents managed rotation for supported services and a Lambda rotation path that updates both the stored secret and the target service.<br>[Infisical](https://infisical.com/docs/documentation/platform/secret-rotation/overview) Infisical documents overlapping database credential rotations using two pre-created users, and single-phase rotation for providers that allow only one active credential.<br>[Google Secret Manager rotation schedules](https://docs.cloud.google.com/secret-manager/docs/rotation-recommendations) Google Secret Manager can send a Pub/Sub notification when a secret is due for rotation. A subscriber must carry out the target credential change. |
| **Issue short-lived database credentials**. Ten services share a database login. Could each request time-limited access for its own role? | Use a test role to demonstrate issuance, expiry and revocation. Ask what happens to an existing database session and to revocation if the database is unavailable. | [HashiCorp Vault](https://developer.hashicorp.com/vault/docs/secrets/databases) Vault’s database secrets engine issues credentials from configured database roles and associates dynamic credentials with leases.<br>[OpenBao](https://openbao.org/docs/secrets/databases/) OpenBao documents role-based issuance of database credentials through database plugins and its leasing mechanism.<br>[Akeyless](https://docs.akeyless.io/docs/create-dynamic-secret-to-sql-db) Akeyless documents creating temporary database users or roles and removing them when their configured lifetime expires. |
| **Replace a stored CI key with workload identity**. A release pipeline holds a cloud account key. Can the cloud trust the pipeline identity and issue temporary credentials for each run? | Show that the intended workflow can obtain access, another repository cannot, and the old stored key has been retired. This option applies to targets that accept federation. | [Microsoft Entra Workload ID](https://learn.microsoft.com/en-us/entra/workload-id/workload-identity-federation) Microsoft Entra can trust tokens from an external identity provider for a workload, including GitHub Actions, to access Entra-protected resources without storing an application secret.<br>[Google Cloud Workload Identity Federation](https://docs.cloud.google.com/iam/docs/workload-identity-federation-with-deployment-pipelines) Google documents exchanging deployment pipeline OIDC tokens for short-lived Google Cloud credentials so the pipeline can run without a service account key. |
| **Audit access after an exposure**. A production secret was exposed last week. Can we show which identity retrieved it from the manager and whether anyone used it against the target service? | Ask for one retrieval event with principal, time and resource. Verify log coverage and retention, then look separately for use at the target system. | [AWS Secrets Manager with CloudTrail](https://docs.aws.amazon.com/secretsmanager/latest/userguide/monitoring-cloudtrail.html) CloudTrail records Secrets Manager API calls, including calls from the console, and several rotation and deletion events.<br>[Google Secret Manager audit logs](https://docs.cloud.google.com/secret-manager/docs/audit-logging) Google classifies AccessSecretVersion as a Data Access audit event, allowing teams with the relevant logs to investigate reads of secret versions. |

The [category guide](../../research/secrets-management-guide.json) links to the native product profiles and registered sources. Fifteen first-party publications were inspected November 20, 2026 UTC. The three team-vault options reuse existing October evidence records. Scenarios, handoffs and suggested evaluations are editorial. OpenBao is a project. Owner for this addition is the Security Market Map maintainer. Next review is February 19, 2027 or a material platform change.

[Compare related public exposure scenarios](./easm-cti.md#which-exposure-are-you-trying-to-find).
## Buyer decision and scope

A platform or security team needs to store and deliver application credentials across development, CI/CD and production, with appropriate access control, rotation and recovery. The shortlist depends on deployment, supported target systems and operating capacity. Category overlap alone does not establish direct competition.

Alternatives: independent platform; cloud-native manager; expansion of a credential/PAM incumbent; maintained internal tooling; retain current controls/defer. Internal tooling and status quo require explicit staffing, security and continuity assessment.

## Evidence-linked inventory

| Vendor/project and product | Documented scope (vendor/project-reported) | Evaluation hypothesis and question | Evidence |
| --- | --- | --- | --- |
| Infisical / Secrets Management | Centralized application secrets with cloud and self-hosted deployment; broader platform includes certificates and keys | Developer/platform entry point. Which features and identity counts are included in the deployment and plan? | [1], [2] |
| Doppler / Secrets Manager | Centralized secrets/configuration, references, versions and environment workflows | Developer-workflow candidate. Does required rotation/credential issuance fit documented integrations? | [3], [4] |
| Akeyless / Secrets Management | Static, rotated and dynamic secrets; external secret-manager connections | Enterprise consolidation candidate. Validate gateways, target systems and purchased entitlements. | [5], [6] |
| HashiCorp / Vault | Identity-based secrets access, temporary credentials, certificates and encryption services | Infrastructure candidate. Compare operations, recovery, licensing and integration depth. | [7] |
| OpenBao / OpenBao | Community-governed open-source Vault fork; secret storage, dynamic credentials and encryption | Open-source infrastructure candidate, not a standalone company. Validate compatibility and support ownership. | [8] |
| CyberArk / Secrets Manager | Application/infrastructure secrets, SaaS and self-hosted commercial offerings | Existing PAM estate may influence fit. Confirm current product name, SKU and integrations. Conjur commercial names changed; do not assume OSS/commercial parity. | [9] |
| Amazon Web Services / Secrets Manager | Managed storage, retrieval and rotation | AWS-oriented alternative; assess multi-cloud requirements and IAM design. | [10] |
| Microsoft / Azure Key Vault | Secrets, keys and certificates | Azure-oriented alternative; distinguish from Entra identity governance. | [11] |
| Google Cloud / Secret Manager | Managed secret storage, versioning and access controls | GCP-oriented alternative; validate cross-platform delivery requirements. | [12] |
| Bitwarden / Secrets Manager | Dedicated application and infrastructure secrets product | Team/machine secret-access candidate; distinguish from human password management. | [13] |
| 1Password / Secrets Automation | Programmatic secret access through service accounts, SDKs and Connect | Existing-vault candidate; validate lifecycle requirements separately. | [14] |
| Keeper / Secrets Manager | Cloud secrets management, developer integrations, access controls, auditing and rotation | Credential/PAM ecosystem candidate; confirm packaging and target coverage. | [15] |

Buyer/champion hypotheses: developers and DevOps for developer workflows; platform engineering/SRE for issuance infrastructure; security engineering/IAM for enterprise governance. These are editorial interpretations, not verified ICP, customer shortlist or win/loss evidence.

## Commercial evidence and unknowns

Infisical's pricing page defines identity as a human or machine authenticating to the platform. It lists rotation for public databases only in Pro, with full secret rotation from Advanced; dynamic secrets in Advanced; and approval workflows in Enterprise (re-checked 2026-10-27).[2] Doppler's pricing page emphasizes per-seat pricing without agent fees.[4] Compare actual workloads and contracts; do not translate seat counts into equivalent identity counts.

Unknown: negotiated pricing, implementation cost, region-specific availability, feature parity, independent reliability/accuracy, customer satisfaction, migration effort and total cost. No unsupported rankings or numerical scores.

## Management versus detection

- Infisical documents secret scanning (CLI, pre-commit hooks, and GitHub, GitLab and Bitbucket repositories) as a platform capability.[17] Its pricing page no longer mentions scanning (re-checked 2026-10-27), so plan/add-on packaging is Unknown. Detection depth and live verification parity are unknown.
- HashiCorp identifies Vault Radar separately from Vault for secret-sprawl discovery.[7] Do not attribute all Radar functions to Vault.
- TruffleHog documents finding, verifying and analyzing leaked credentials.[16] Storage/issuance and detection solve different tasks; potential coexistence is a workflow hypothesis, not a claim of a supported integration.
- Missing detection evidence for another platform means Unknown, not No.

## Evaluation worksheet

| Requirement | Proof to request |
| --- | --- |
| Storage and access | Demonstrate scoped human/machine retrieval and audit attribution |
| Synchronization | Identify copies, propagation delay and failure handling |
| Rotation | Update target credential and dependent applications with recovery behavior |
| Dynamic credentials | Demonstrate supported issuance, expiry and revocation |
| Workload authentication | Explain bootstrap trust and long-lived credential requirements |
| Certificates/keys | Confirm issuance, renewal, revocation and key-management scope |
| Detection | Validate sources, detector coverage, verification and remediation separately |
| Availability/recovery | Test approved nonproduction failure scenarios and restore procedure |
| Cost | Quote actual identities/seats, environments, requests, gateways and support |

Top differentiation hypotheses and falsification:
1. Developer workflow reduces adoption effort: falsified if a representative integration takes equal or greater operator effort than the alternative.
2. Consolidation reduces operational burden: falsified if gateway/support/migration costs outweigh retired infrastructure and work.
3. Self-hosted control satisfies a deployment requirement: falsified if the selected edition, recovery design or dependencies fail that requirement.

## Catalog and downstream disposition

Existing market catalog already includes Infisical, Doppler, Akeyless, Vault and cloud-native products. Preserve their IDs. Duplicate check on 2026-10-26: Bitwarden Secrets Manager (`bitwarden-secrets-manager`), 1Password Secrets Automation (`1password-secrets-automation`), and Keeper Secrets Manager (`keeper-secrets-manager`) are already catalog products. That October pass did not add OpenBao. The November buyer guide now links its database secrets engine to a project profile and a source-backed claim. Relationship edges added for those existing ids record store-versus-scanner and vault-versus-privileged-vault boundaries. They are not direct-substitute claims, not new capability cells, and not the candidate matrix below.

Merged comparison preset `secrets-three` only opens `/compare` for `infisical`, `vault`, and `akeyless` inside `secrets-management`. That preset is navigation. It is not this capability matrix and it does not accept the candidate rows below.

| Consumer | Disposition | Reason |
| --- | --- | --- |
| Security Market Map | Add this candidate research brief | Evidence and requirements for subsequent manual typed-catalog review |
| Joy Index | Add a linked learning/research reference | Reuse concepts and original sources without a second vendor database |
| Builder Academy | Defer lesson implementation | Potential storage/rotation/detection teaching topic; owner review first |
| Secret Scanning Atlas | Defer | No detector-level methodology or tested coverage in this research |
| Career Command Center | Defer | Public reference available; no private interview-store changes |
| Account Signal Engine | No change | Vendor capability does not establish account-specific buying intent |
| GTM Revenue OS | No change | No validated segment economics or forecast inputs |

Shared Research Intelligence Lifecycle URL returned 404 during this task; local Competitive Intelligence Playbook and source/provenance boundaries used instead. No compliance with inaccessible instructions claimed.

## Sources and rights

All URLs below were retrieved during the research conversation on 2026-10-13. Official vendor pages are vendor-reported evidence; OpenBao is primary-project evidence. Source editorial status: pending maintainer review. Publication dates unknown. Short paraphrases and original links only; no bulk republication rights inferred.

[1] Infisical: https://infisical.com/platform/secrets-management ; platform source: https://github.com/Infisical/infisical/blob/main/README.md
[2] Infisical pricing and feature matrix: https://infisical.com/pricing
[3] Doppler Secrets Manager: https://www.doppler.com/platform/secrets-manager ; developer documentation: https://docs.doppler.com/docs/secrets
[4] Doppler pricing: https://www.doppler.com/pricing
[5] Akeyless Secrets Management: https://www.akeyless.io/product-secrets-management/
[6] Akeyless secret types: https://docs.akeyless.io/docs/manage-your-secrets-overview ; developer center: https://developer.akeyless.io/
[7] HashiCorp Vault product overview: https://www.hashicorp.com/en/products/vault
[8] OpenBao: https://openbao.org/ ; use cases: https://openbao.org/docs/use-cases/
[9] CyberArk Secrets Manager documentation: https://docs.cyberark.com/secrets-manager-sh/latest/en/content/resources/_topnav/cc_home.htm ; naming history: https://docs.cyberark.com/secrets-manager-saas/latest/en/content/conjurcloud/whatsnew.htm
[10] AWS Secrets Manager: https://aws.amazon.com/secrets-manager/
[11] Azure Key Vault: https://learn.microsoft.com/en-us/azure/key-vault/general/overview
[12] Google Cloud Secret Manager: https://cloud.google.com/security/products/secret-manager
[13] Bitwarden Secrets Manager: https://bitwarden.com/products/secrets-manager/
[14] 1Password Secrets Automation: https://www.1password.dev/secrets-automation
[15] Keeper Secrets Manager: https://www.keepersecurity.com/secrets-manager.html
[16] TruffleHog primary repository: https://github.com/trufflesecurity/trufflehog
[17] Infisical secret scanning documentation (retrieved 2026-10-27): https://infisical.com/docs/documentation/platform/secret-scanning/overview

No employer, private interview, customer, credential or pipeline data included. No scanner executed or third-party repository modified.


## Focused Infisical–Vault–Akeyless capability slice (candidate, 2026-10-14)

**Status:** candidate, owner/editorial review pending. Evidence observed 2026-10-14 from original public vendor documentation; publication dates unknown (null), versions not specified unless linked pages identify them. Source types below are official documentation or vendor pricing; confidence is **medium** for explicitly documented functionality and **low** for entitlement or cross-product inference. Review label: `needs_review`. Vendor documentation is **not** independent functional verification. No production claims, efficacy, rankings, or source-independent `verified` states follow from these entries.

**Stable catalog identifiers:** vendors `infisical`, `hashicorp`, `akeyless`; products `infisical`, `vault`, `akeyless`. Reuse `cap-dynamic-secrets`, `cap-pki`, `cap-secret-discovery`, `cap-secret-verification`, `cap-credential-custody`, `cap-session-control` only where their **exact definitions** match the claim. Existing `claim-infisical-store`, `claim-vault-dynamic`, `claim-vault-pki` and corresponding sources remain authoritative catalog records; do not duplicate them. Other dimensions are candidate atomic requirements pending source-to-existing-capability reconciliation, not implicitly new catalog entries.

Interpretation: **Documented** = specific vendor-published functionality; **Limited** = documentation has an explicit scope/target/edition boundary; **Unknown** = no adequate exact product-level evidence; **Unverified** = an assumption has not been tested; **Unsupported** = requires affirmative explicit negative vendor evidence (none established here); **Conflicting** = attributable vendor pages disagree. One conflict is recorded: Infisical's own pages disagree on which plan includes dynamic secrets. Neither Unknown nor Unverified means Unsupported. Product-specific rows intentionally do not equate a separate vendor product to base secrets-manager functionality.

| Atomic buyer requirement | Infisical (`infisical`) | HashiCorp Vault (`vault`) | Akeyless (`akeyless`) |
| --- | --- | --- | --- |
| Store application secrets centrally | Documented [F1] (existing `claim-infisical-store`) | Documented for KV secrets engine [V1] | Documented: static secrets [A1] |
| Enforce access to specific secret paths | Documented; edition-specific RBAC details require proof [F1,F2] | Documented auth/policy association [V2] | Documented access policy concept; exact scope/edition requires review [A1] |
| Retrieve secrets at runtime | Documented; specific CLI/SDK/agent integration must be checked [F1] | Documented KV read/auth flow [V1,V2] | Documented; deployment/gateway routing must be evaluated [A1,A2] |
| Issue a credential on demand | Conflicting vendor packaging: the pricing matrix lists dynamic secrets on Advanced [F2], while other Infisical pages describe Enterprise. Target support stays Limited [F1]. Do not treat either page as the purchased plan. | Documented dynamic database credential engines; existing `claim-vault-dynamic` [V3,V4] | Documented dynamic secret types; target/Gateway dependency [A1,A2] |
| Rotate an existing standing credential automatically | Limited: Pro covers public databases only; full rotation from Advanced (pricing re-checked 2026-10-27); do not equate with issuance [F2] | Limited: static roles/engine-specific operations, not every KV secret [V3] | Limited: rotated secret types and rotator/target prerequisites [A1,A3] |
| Explicitly expire/revoke an issued credential | Unknown per Infisical target; short-lived issuance does not prove all target revocations [F1] | Documented for leased dynamic credentials, not equivalent to deleting KV entries [V4] | Unknown for each dynamic target/lease; demonstration needed [A1,A2] |
| Issue/manage X.509 certificates | Separate certificate functionality; secrets-manager SKU parity Unknown [F1,F2] | Documented PKI secrets engine (existing `claim-vault-pki`) [V5] | **Documented at platform level** for PKI/TLS and SSH certificates [A1]; certificate issuance methods, licensing and manager entitlement still Unknown |
| Authenticate machine/workload callers | Documented at platform level; exact method and entitlement to verify [F1] | Documented auth methods for people and machines [V2] | Documented product access patterns; auth type/plan needs review [A1,A2] |
| Detect exposed credentials in source repositories | Documented scanner [S1]; packaging (not on the pricing page as of 2026-10-27), coverage/verification and purchased scope Unknown | Vault Radar is distinct from base Vault; base `vault` detection Unknown [V6] | Separate GitHub scanning claim requires exact official scanner documentation, edition and coverage [A1] |
| Broker/record privileged remote sessions | Separate PAM product scope; no base secrets-manager equivalence established [F1] | Unknown for base Vault; category adjacency is not proof [V6] | Unknown complete PAM/session-control behavior; do not infer from remote access wording [A3] |

### Original evidence URLs and constraints

| Key | Publisher/source type | Original URL | Atomic evidence and limits |
| --- | --- | --- | --- |
| F1 | Infisical / official docs | https://infisical.com/docs/documentation/getting-started/choose-a-product/secrets-management/overview | Central secret storage and delivery; different product areas must remain separate |
| F2 | Infisical / vendor pricing | https://infisical.com/pricing | Commercial package distinctions; exact purchased plan, deployment, and integration remain unknown |
| V1 | HashiCorp / official docs | https://developer.hashicorp.com/vault/docs/secrets/kv/kv-v1 | KV storage; do not infer leased/dynamic credentials from KV |
| V2 | HashiCorp / official docs | https://developer.hashicorp.com/vault/docs/auth | User/workload authentication methods; external configuration required |
| V3 | HashiCorp / official docs | https://developer.hashicorp.com/vault/docs/secrets/databases | Database issuance and engine-specific rotation; plugin/target applicability differs |
| V4 | HashiCorp / official docs | https://developer.hashicorp.com/vault/docs/concepts/lease | Dynamic lease renew/revoke semantics; not universal deletion guarantees |
| V5 | HashiCorp / official docs | https://developer.hashicorp.com/vault/docs/secrets/pki/setup | PKI issuance; CA and role configuration required |
| V6 | HashiCorp / official product documentation | https://developer.hashicorp.com/vault/docs | Product families including Vault Radar; separate product scopes |
| A1 | Akeyless / official docs | https://docs.akeyless.io/docs/manage-your-secrets-overview | Static, dynamic, rotated taxonomy; not a complete coverage matrix |
| A2 | Akeyless / official docs | https://docs.akeyless.io/docs/gateway-overview | Gateway architecture/prerequisites; deployment validation needed |
| S1 | Infisical / official docs | https://infisical.com/docs/documentation/platform/secret-scanning/overview | Scanning methods and findings; no plan, licensing or live-verification statement (retrieved 2026-10-27) |
| A3 | Akeyless / official docs | https://docs.akeyless.io/docs/cli-reference-rotated-secrets | Rotated-secret CLI parameters; target types do not establish universal coverage |

**Observation and review fields (all rows):** `observedAt=2026-10-14`; `lastCheckedAt=2026-10-14` for this candidate research only; `publishedAt=null`; `effectiveFrom=null`; `effectiveTo=null`; `verificationStatus=needs_review` for any future typed promotion, with `vendor_published` retained to describe the evidence rather than being treated as independent verification; `confidence=medium` for direct documented behaviors and `low` for product/plan boundary hypotheses. Version/edition is **Unknown** unless explicitly stated above; deployment/target details must remain in claim notes. No negative, conflicting, or superseded claim is established by these sources.

**Remaining human review:** reconcile exact atomic IDs and verified source page content; distinguish Infisical Secrets Management from Secret Scanning, certificate management and PAM; distinguish Vault from Vault Radar and KV from leased engines; establish Akeyless PKI, secret scanning and privileged-access product boundaries; validate per-target supported rotations, credential revocation behavior, plans and editions; review link freshness and publication/version metadata. Existing Research Hub owns collection and approval; this PR is only a manually authored **candidate brief**. Promote to `lib/data` typed sources/claims only after editorial approval and research-integrity checks. Do not import private research, automatically collect, merge, or deploy.

### Source conflicts and precision corrections — 2026-10-14

- **Infisical pricing contradiction requiring review:** current official [pricing feature matrix](https://infisical.com/pricing) lists dynamic secrets under **Advanced**, while the vendor's [Terraform secrets management article](https://infisical.com/blog/terraform-secrets-management) describes dynamic secrets as **Enterprise**, and the vendor's [2026 secrets-manager pricing blog](https://infisical.com/blog/secrets-manager-pricing) also describes different plan packaging, self-hosting, and scanning inclusions. Record as **conflicting vendor-published commercial evidence**, not a finalized purchased-entitlement claim; observed 2026-10-14, publication dates taken only where provided by source. The marketing pricing page may be more current, but procurement verification is necessary before promoting exact edition assertions.
- **Akeyless certificate correction:** the original [Secret Types](https://docs.akeyless.io/docs/manage-your-secrets-overview) explicitly mentions Akeyless acting as a certificate authority for internal PKI/TLS and SSH certificates. Therefore **platform-level certificate capability is vendor-documented**; SKU, APIs and deployment parity remain Unknown. This does not imply independently tested issuance or a fully equivalent PKI lifecycle.
- **Infisical product separation:** [pricing](https://infisical.com/pricing) describes Privileged Access as a separate product line, including session recording. Correction 2026-10-27: the pricing page no longer mentions Secret Scanning, so the earlier add-on reading is withdrawn; scanning is documented in the [secret scanning docs](https://infisical.com/docs/documentation/platform/secret-scanning/overview) and its packaging is Unknown. Do not attribute session recording or scanner coverage to base Secrets Management.
- Source metadata for these findings: official/vendor-published; observation 2026-10-14, publication date unknown where not explicitly marked, confidence medium for source meaning and low for actual contractual applicability; review status `needs_review`, with the Infisical package conflict flagged `conflicting` in research only. Human reviewer must resolve before typed claim publication.
