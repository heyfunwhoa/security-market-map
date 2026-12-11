import type { CustomerStory, PricingSignal, Relationship } from "../schema";

export const relationships: Relationship[] = [
  {
    id: "rel-stairwell-elastic",
    fromProductId: "stairwell-platform",
    toProductId: "elastic-security",
    type: "complement",
    useCaseId: "uc-alert-investigation",
    rationale:
      "Stairwell's integrations docs list Elastic as an outbound integration. Elastic holds the logs and the case; Stairwell sends its findings there. Integration depth is not verified.",
    sourceId: "src-fill-stairwell-integrations-docs",
  },
  {
    id: "rel-stairwell-crowdstrike",
    fromProductId: "stairwell-platform",
    toProductId: "crowdstrike-platform",
    type: "complement",
    useCaseId: "uc-alert-investigation",
    rationale:
      "Stairwell says EDR platforms send it files and lists CrowdStrike as an integration. EDR acts on the endpoint; Stairwell keeps and re-analyzes the files. Integration depth is not verified.",
    sourceId: "src-fill-stairwell-integrations-docs",
  },
  {
    id: "rel-stairwell-sentinelone",
    fromProductId: "stairwell-platform",
    toProductId: "sentinelone-platform",
    type: "complement",
    useCaseId: "uc-alert-investigation",
    rationale:
      "Stairwell says EDR platforms send it files and lists SentinelOne as an integration. Same split as CrowdStrike: endpoint action vs. file history. Integration depth is not verified.",
    sourceId: "src-fill-stairwell-integrations-docs",
  },
  {
    id: "rel-stairwell-google-secops",
    fromProductId: "stairwell-platform",
    toProductId: "google-secops",
    type: "complement",
    useCaseId: "uc-alert-investigation",
    rationale:
      "Stairwell documents an enrichment integration that returns verdicts, prevalence and variants inside Google SecOps cases. SecOps holds the case; Stairwell answers what the file is.",
    sourceId: "src-fill-stairwell-google-secops-docs",
  },
  {
    id: "rel-stairwell-splunk-es",
    fromProductId: "stairwell-platform",
    toProductId: "splunk-enterprise-security",
    type: "complement",
    useCaseId: "uc-alert-investigation",
    rationale:
      "Stairwell says its Splunk integration enriches Splunk events with verdicts, investigation context and Rehunt matches. Splunk holds the logs and the case. Depth and customer use are not verified.",
    sourceId: "src-fill-stairwell-integrations-page",
  },
  {
    id: "rel-stairwell-cortex-xsoar",
    fromProductId: "stairwell-platform",
    toProductId: "cortex-xsoar",
    type: "complement",
    useCaseId: "uc-alert-investigation",
    rationale:
      "Stairwell's docs list Cortex XSOAR as a two-way integration. XSOAR runs the playbook; Stairwell supplies evidence and remediation steps. Integration depth is not verified.",
    sourceId: "src-fill-stairwell-integrations-docs",
  },
  {
    id: "rel-stairwell-tines",
    fromProductId: "stairwell-platform",
    toProductId: "tines-platform",
    type: "complement",
    useCaseId: "uc-alert-investigation",
    rationale:
      "Stairwell's docs list Tines as an outbound integration, and its integrations page describes Tines templates. Tines runs the workflow; Stairwell supplies the file verdict. Integration depth is not verified.",
    sourceId: "src-fill-stairwell-integrations-docs",
  },
  {
    id: "rel-c1-opal-jml",
    fromProductId: "c1-platform",
    toProductId: "opal-platform",
    type: "direct_competitor",
    useCaseId: "uc-jml",
    rationale:
      "Buyers compare them for access requests and governance. C1's request and review language is sourced. Opal's human certification depth is not. The edge is a shortlist, not parity.",
    sourceId: "src-c1-iga",
  },
  {
    id: "rel-c1-sail-jml",
    fromProductId: "c1-platform",
    toProductId: "sailpoint-isc",
    type: "direct_competitor",
    useCaseId: "uc-jml",
    rationale:
      "Both are named in workforce governance evaluations. SailPoint capability cells in this seed are unknown.",
    sourceId: null,
  },
  {
    id: "rel-c1-saviynt-jml",
    fromProductId: "c1-platform",
    toProductId: "saviynt-eic",
    type: "direct_competitor",
    useCaseId: "uc-jml",
    rationale:
      "Same use case, same caution: Saviynt is on the shortlist without a sourced capability matrix.",
    sourceId: null,
  },
  {
    id: "rel-c1-okta-jml",
    fromProductId: "c1-platform",
    toProductId: "okta-iga",
    type: "direct_competitor",
    useCaseId: "uc-jml",
    rationale:
      "Relevant when the buyer wants governance without leaving Okta. Okta Identity Governance features are unsourced here.",
    sourceId: null,
  },
  {
    id: "rel-c1-entra-jml",
    fromProductId: "c1-platform",
    toProductId: "entra-id-governance",
    type: "direct_competitor",
    useCaseId: "uc-jml",
    rationale:
      "Both have sourced lifecycle and review language. Entra's evidence is scoped to Microsoft Entra users and licensed governance. C1's is vendor marketing across identities. Compare the estate, not the logos.",
    sourceId: "src-entra-lcw",
  },
  {
    id: "rel-sail-saviynt",
    fromProductId: "sailpoint-isc",
    toProductId: "saviynt-eic",
    type: "direct_competitor",
    useCaseId: "uc-jml",
    rationale:
      "Classic IGA shortlist pair. Neither has a capability checkmark in this seed.",
    sourceId: null,
  },
  {
    id: "rel-pim-idira",
    fromProductId: "entra-pim",
    toProductId: "idira",
    type: "bundled_alternative",
    useCaseId: "uc-jit",
    rationale:
      "When the privileged roles are Entra or Azure roles, PIM is the documented Microsoft control. It is not evidence that PIM replaces a session broker for other infrastructure. Idira's module parity is unsourced.",
    sourceId: "src-entra-pim",
  },
  {
    id: "rel-c1-jit",
    fromProductId: "c1-platform",
    toProductId: "entra-pim",
    type: "direct_competitor",
    useCaseId: "uc-jit",
    rationale:
      "Only where the buyer is choosing how standing privilege gets a time bound. PIM evidence is Microsoft role activation. C1 evidence is a request and revoke flow. Session recording is unknown on both.",
    sourceId: "src-c1-jit",
  },
  {
    id: "rel-vault-c1",
    fromProductId: "vault",
    toProductId: "c1-platform",
    type: "complement",
    useCaseId: "uc-vault",
    rationale:
      "Vault issues or stores the credential. C1 is being evaluated to decide who should have access. In a secrets-management bake-off, Vault does not compete with C1.",
    sourceId: "src-vault-dynamic",
  },
  {
    id: "rel-vault-akeyless",
    fromProductId: "vault",
    toProductId: "akeyless",
    type: "direct_competitor",
    useCaseId: "uc-vault",
    rationale:
      "Both are secrets-management candidates. Only Vault has sourced dynamic-secret and PKI claims in this seed.",
    sourceId: "src-vault-dynamic",
  },
  {
    id: "rel-vault-aws",
    fromProductId: "vault",
    toProductId: "aws-secrets-manager",
    type: "direct_competitor",
    useCaseId: "uc-vault",
    rationale:
      "They compete when the buyer is choosing where secrets live. AWS is the bundled path if the estate is AWS-only.",
    sourceId: null,
  },
  {
    id: "rel-vault-azure",
    fromProductId: "vault",
    toProductId: "azure-key-vault",
    type: "direct_competitor",
    useCaseId: "uc-vault",
    rationale: "Same pattern on Azure. Key Vault is not Entra governance.",
    sourceId: null,
  },
  {
    id: "rel-vault-gcp",
    fromProductId: "vault",
    toProductId: "google-secret-manager",
    type: "direct_competitor",
    useCaseId: "uc-vault",
    rationale: "Same pattern on Google Cloud.",
    sourceId: null,
  },
  {
    id: "rel-vault-doppler",
    fromProductId: "vault",
    toProductId: "doppler",
    type: "direct_competitor",
    useCaseId: "uc-vault",
    rationale: "Developer secrets-manager shortlist. Not an IGA comparison.",
    sourceId: null,
  },
  {
    id: "rel-vault-infisical",
    fromProductId: "vault",
    toProductId: "infisical",
    type: "direct_competitor",
    useCaseId: "uc-vault",
    rationale: "Secrets-manager shortlist.",
    sourceId: null,
  },
  {
    id: "rel-vault-idira-secrets",
    fromProductId: "vault",
    toProductId: "idira-secrets",
    type: "direct_competitor",
    useCaseId: "uc-vault",
    rationale:
      "A vault evaluation can include the CyberArk secrets lineage. The product name is in transition, and this seed has no capability evidence for it.",
    sourceId: "src-idira-faq",
  },
  {
    id: "rel-vault-nhi",
    fromProductId: "vault",
    toProductId: "oasis",
    type: "complement",
    useCaseId: "uc-nhi",
    rationale:
      "Oasis's sourced claims are inventory, owner, and lifecycle language. Vault's sourced claims are issuance. A buyer can need both. They are not substitutes on this evidence.",
    sourceId: "src-oasis-about",
  },
  {
    id: "rel-fed-vault",
    fromProductId: "entra-workload-id",
    toProductId: "vault",
    type: "bundled_alternative",
    useCaseId: "uc-nhi",
    rationale:
      "For workloads reaching Entra-protected resources, Microsoft documents federation and managed identities that avoid a long-lived secret. That does not replace a vault for databases and systems outside that pattern.",
    sourceId: "src-entra-wid",
  },
  {
    id: "rel-truffle-github",
    fromProductId: "trufflehog",
    toProductId: "github-secret-scanning",
    type: "direct_competitor",
    useCaseId: "uc-detect",
    rationale:
      "Both have sourced discovery. GitHub's evidence includes licensing limits and push protection. TruffleHog's includes verification in the open-source project. Neither owns the identity.",
    sourceId: "src-github-secret",
  },
  {
    id: "rel-truffle-gg",
    fromProductId: "trufflehog",
    toProductId: "gitguardian",
    type: "direct_competitor",
    useCaseId: "uc-detect",
    rationale:
      "Detection shortlist. GitGuardian cells are unknown in this seed.",
    sourceId: null,
  },
  {
    id: "rel-truffle-gitleaks",
    fromProductId: "trufflehog",
    toProductId: "gitleaks",
    type: "direct_competitor",
    useCaseId: "uc-detect",
    rationale:
      "Both are open-source scanners buyers already run. Only TruffleHog has a sourced validity check here.",
    sourceId: "src-trufflehog",
  },
  {
    id: "rel-truffle-nightfall",
    fromProductId: "trufflehog",
    toProductId: "nightfall",
    type: "direct_competitor",
    useCaseId: "uc-detect",
    rationale:
      "Overlap is finding secrets. Nightfall is associated with SaaS and collaboration surfaces. Do not assume it scans git history the way a secrets scanner does.",
    sourceId: null,
  },
  {
    id: "rel-truffle-vault",
    fromProductId: "trufflehog",
    toProductId: "vault",
    type: "complement",
    useCaseId: "uc-detect",
    rationale:
      "Detection finds the leaked key. The vault is where a replacement might be issued. Different budget, different owner.",
    sourceId: "src-trufflehog",
  },
  {
    id: "rel-opal-c1-agent",
    fromProductId: "opal-zero",
    toProductId: "c1-platform",
    type: "direct_competitor",
    useCaseId: "uc-agent",
    rationale:
      "Both have vendor-published agent language. Opal Zero's sourced mechanism is a per-request decision enforced in an existing MCP gateway. C1's sourced mechanism includes MCP as a request channel and inventory language. Those are not the same control.",
    sourceId: "src-opal-press",
  },
  {
    id: "rel-opal-entra-agent",
    fromProductId: "opal-zero",
    toProductId: "entra-agent-id",
    type: "direct_competitor",
    useCaseId: "uc-agent",
    rationale:
      "Entra Agent ID's sourced claim is sponsored agent identities and lifecycle. Opal Zero's sourced claim adds a decision and gateway enforcement. Compare those sentences before calling either one complete.",
    sourceId: "src-entra-wid",
  },
  {
    id: "rel-opal-idira-agent",
    fromProductId: "opal-zero",
    toProductId: "idira",
    type: "direct_competitor",
    useCaseId: "uc-agent",
    rationale:
      "Idira's May 2026 launch mentions agentic privilege and has no capability cell filled. Opal Zero has sourced agent claims and an unconfirmed general-availability window. Shortlist them, then read the cells.",
    sourceId: "src-idira",
  },
  {
    id: "rel-oasis-entro",
    fromProductId: "oasis",
    toProductId: "entro",
    type: "direct_competitor",
    useCaseId: "uc-nhi",
    rationale:
      "NHI shortlist. Oasis has inventory, owner, and lifecycle language. SailPoint Entro's product page describes discovery, a human owner, and lifecycle language. SailPoint's 29 Jun 2026 release says the acquisition is complete and that Entro stays available as a standalone offering while integration continues. The edge is a shortlist, not parity.",
    sourceId: "src-sailpoint-entro-close",
  },
  {
    id: "rel-entro-sailpoint",
    fromProductId: "entro",
    toProductId: "sailpoint-isc",
    type: "complement",
    useCaseId: "uc-nhi",
    rationale:
      "SailPoint's 29 Jun 2026 release says the Entro acquisition is complete and that Entro's solutions are available to SailPoint customers as standalone offerings while native integration continues. The product records stay separate. Identity Security Cloud does not gain an NHI cell from this release. A joint enforcement workflow is not verified.",
    sourceId: "src-sailpoint-entro-close",
  },
  {
    id: "rel-oasis-astrix",
    fromProductId: "oasis",
    toProductId: "astrix",
    type: "direct_competitor",
    useCaseId: "uc-nhi",
    rationale:
      "NHI shortlist. Oasis has inventory, owner, and lifecycle language. Astrix's homepage supports an inventory of agents, MCP servers, and non-human identities. Owner assignment and decommissioning are not on that page. New standalone licenses ended 30 Jun 2026. Cisco says the acquisition completed on 29 Jun 2026. The edge is a shortlist, not parity.",
    sourceId: "src-astrix-home",
  },
  {
    id: "rel-veza-wiz",
    fromProductId: "veza",
    toProductId: "wiz",
    type: "direct_competitor",
    useCaseId: "uc-ciem",
    rationale:
      "Buyers compare them when the question is effective cloud access. Neither has a capability cell in this seed. The edge is a discovery shortlist.",
    sourceId: null,
  },
  {
    id: "rel-wiz-sail",
    fromProductId: "wiz",
    toProductId: "sailpoint-isc",
    type: "adjacent_budget",
    useCaseId: "uc-ciem",
    rationale:
      "CNAPP and cloud-entitlement budget is not the IGA budget. A finding can create a governance ticket. It does not make Wiz an IGA competitor.",
    sourceId: null,
  },
  {
    id: "rel-veza-sail",
    fromProductId: "veza",
    toProductId: "sailpoint-isc",
    type: "complement",
    useCaseId: "uc-jml",
    rationale:
      "Access intelligence is often bought beside IGA to see effective access. This atlas does not treat Veza as the joiner-mover-leaver system.",
    sourceId: null,
  },
  {
    id: "rel-auth0-iga",
    fromProductId: "auth0",
    toProductId: "entra-id-governance",
    type: "adjacent_budget",
    useCaseId: "uc-ciam",
    rationale:
      "Customer authentication and workforce access reviews are different buyers. Do not forecast one displacing the other.",
    sourceId: null,
  },
  {
    id: "rel-silverfort-iga",
    fromProductId: "silverfort",
    toProductId: "c1-platform",
    type: "complement",
    useCaseId: "uc-itdr",
    rationale:
      "Detection of identity abuse and governance of standing access are sequential. Silverfort's capabilities are still unknown in this seed.",
    sourceId: null,
  },
  {
    id: "rel-truffle-akeyless",
    fromProductId: "trufflehog",
    toProductId: "akeyless",
    type: "complement",
    useCaseId: "uc-detect",
    rationale:
      "Finding a leaked credential and issuing its replacement are different problems. This edge is a landscape connection. It is not evidence that either product performs the other's job. Akeyless capability cells remain unknown.",
    sourceId: null,
  },
  {
    id: "rel-truffle-oasis-nhi",
    fromProductId: "trufflehog",
    toProductId: "oasis",
    type: "complement",
    useCaseId: "uc-nhi",
    rationale:
      "An exposed secret is not the identity record. TruffleHog's sourced claim is discovery and verification. Oasis's sourced claims are inventory, owner, and lifecycle language. A buyer can need both.",
    sourceId: "src-oasis-about",
  },
  {
    id: "rel-akeyless-c1",
    fromProductId: "akeyless",
    toProductId: "c1-platform",
    type: "complement",
    useCaseId: "uc-nhi",
    rationale:
      "Issuing a machine credential and deciding whether that identity should still have access are different questions. Akeyless cells are unknown. C1's governance language is vendor-published. Do not score this as one bundle.",
    sourceId: null,
  },
  {
    id: "rel-workos-c1",
    fromProductId: "workos",
    toProductId: "c1-platform",
    type: "adjacent_budget",
    useCaseId: "uc-ciam",
    rationale:
      "WorkOS is seeded for enterprise identity inside a SaaS product. C1 is seeded for workforce and non-human governance. Agent authorization can sit near both budgets. That adjacency is not a WorkOS capability claim.",
    sourceId: null,
  },
  {
    id: "rel-varonis-secrets",
    fromProductId: "varonis",
    toProductId: "varonis-secrets",
    type: "adjacent_budget",
    useCaseId: "uc-detect",
    rationale:
      "The Varonis record is the DSPM product. Dev Cycle Data Security is the page that describes secrets, API keys, commit history, and build artifacts. Those sentences stay on the secrets record. A data-security agreement and a secrets scan can be sold together and still be different scope.",
    sourceId: "src-secrets-sweep-varonis-secrets",
  },
  {
    id: "rel-varonis-secrets-truffle",
    fromProductId: "varonis-secrets",
    toProductId: "trufflehog",
    type: "adjacent_budget",
    useCaseId: "uc-detect",
    rationale:
      "Varonis documents GitHub and Bitbucket history, pull requests, and artifacts. TruffleHog is a dedicated secrets scanner with a sourced verification claim. The pages do not make these substitutes, and no integration between them is recorded.",
    sourceId: "src-secrets-sweep-varonis-secrets",
  },
  {
    id: "rel-bigid-secrets",
    fromProductId: "bigid",
    toProductId: "bigid-secrets",
    type: "adjacent_budget",
    useCaseId: "uc-detect",
    rationale:
      "The BigID record is the DSPM product. The secrets security page is a different scope: exposed credentials across data stores and code. Discovery sentences stay on the secrets record. Classification of sensitive data is not that scan.",
    sourceId: "src-secrets-sweep-bigid-secrets",
  },
  {
    id: "rel-bigid-secrets-truffle",
    fromProductId: "bigid-secrets",
    toProductId: "trufflehog",
    type: "adjacent_budget",
    useCaseId: "uc-detect",
    rationale:
      "BigID's secrets page describes discovery across cloud, SaaS, code, collaboration tools, databases, files, and AI environments. It does not describe Git history or a provider validity check. TruffleHog's sourced verification stays on TruffleHog. This is not a substitute edge.",
    sourceId: "src-secrets-sweep-bigid-secrets",
  },
  {
    id: "rel-sentra-secrets",
    fromProductId: "sentra",
    toProductId: "sentra-secrets",
    type: "adjacent_budget",
    useCaseId: "uc-detect",
    rationale:
      "The Sentra record is the DSPM product. The secrets article describes scanning cloud copies of code and configuration. Those sentences stay on the secrets record. Data classification is not that scan.",
    sourceId: "src-secrets-sweep-sentra-secrets",
  },
  {
    id: "rel-sentra-secrets-truffle",
    fromProductId: "sentra-secrets",
    toProductId: "trufflehog",
    type: "adjacent_budget",
    useCaseId: "uc-detect",
    rationale:
      "Sentra's article describes scanning code and configuration copied into the cloud estate, and argues a repository scanner misses those copies. That is a different surface from TruffleHog, not evidence the two products replace each other.",
    sourceId: "src-secrets-sweep-sentra-secrets",
  },
  {
    id: "rel-strac-secrets",
    fromProductId: "strac",
    toProductId: "strac-secrets",
    type: "adjacent_budget",
    useCaseId: "uc-detect",
    rationale:
      "The Strac record is the SaaS DLP product. The 10 Aug 2026 post places secret scanning inside that DLP. The secrets sentences stay on the secrets record. A DLP policy is not assumed to be a credential detector until that page.",
    sourceId: "src-secrets-sweep-strac-secrets",
  },
  {
    id: "rel-strac-secrets-truffle",
    fromProductId: "strac-secrets",
    toProductId: "trufflehog",
    type: "adjacent_budget",
    useCaseId: "uc-detect",
    rationale:
      "Strac's post places secret scanning inside its DLP product and names SaaS integrations. TruffleHog is a dedicated secrets scanner. The post does not establish a substitute, and no integration between them is recorded.",
    sourceId: "src-secrets-sweep-strac-secrets",
  },
  {
    id: "rel-teleskope-secrets",
    fromProductId: "teleskope",
    toProductId: "teleskope-secrets",
    type: "adjacent_budget",
    useCaseId: "uc-detect",
    rationale:
      "The Teleskope record is the DSPM product. The secrets record is the taxonomy family for passwords, API keys, private keys, seed phrases, and tokens. Classification of other sensitive data stays off that record.",
    sourceId: "src-secrets-sweep-teleskope-secrets",
  },
  {
    id: "rel-teleskope-secrets-truffle",
    fromProductId: "teleskope-secrets",
    toProductId: "trufflehog",
    type: "adjacent_budget",
    useCaseId: "uc-detect",
    rationale:
      "Teleskope's taxonomy classifies passwords, API keys, private keys, seed phrases, and tokens. That is a data-element family, not a Git-history scanner and not a validity check. TruffleHog's verification claim stays on TruffleHog.",
    sourceId: "src-secrets-sweep-teleskope-secrets",
  },
  {
    id: "rel-cyera-secrets-adjacent",
    fromProductId: "cyera",
    toProductId: "trufflehog",
    type: "adjacent_budget",
    useCaseId: "uc-detect",
    rationale:
      "Cyera's DSPM page describes classification of sensitive data. No Cyera page fetched on 26 Oct 2026 was adopted as a credential detector. TruffleHog's job is finding exposed secrets. This edge keeps the data-security budget next to secret scanning. It is not a discovery claim and not a substitute.",
    sourceId: null,
  },
  {
    id: "rel-concentric-secrets-adjacent",
    fromProductId: "concentric-ai",
    toProductId: "trufflehog",
    type: "adjacent_budget",
    useCaseId: "uc-detect",
    rationale:
      "A press release dated 18 May 2023 said Semantic Intelligence could find hardcoded secrets in data repositories and messaging apps. The product overview fetched 26 Oct 2026 does not repeat that sentence, so the discovery cell stays empty. TruffleHog remains the secrets-scanner record. This is an adjacent budget, not a direct competitor.",
    sourceId: "src-secrets-sweep-concentric-secrets",
  },
  {
    id: "rel-codacy-trivy",
    fromProductId: "codacy-secrets",
    toProductId: "trivy",
    type: "complement",
    useCaseId: "uc-detect",
    rationale:
      "Codacy's secret-detection table names Trivy for several languages. That is a bundled use of Trivy. It is not evidence that Codacy wrote a separate detector, and it does not mean every language on the page uses Trivy.",
    sourceId: "src-secrets-sweep-codacy-secrets",
  },
  {
    id: "rel-codacy-checkov",
    fromProductId: "codacy-secrets",
    toProductId: "checkov",
    type: "complement",
    useCaseId: "uc-detect",
    rationale:
      "Codacy's secret-detection table names Checkov for infrastructure-as-code languages. Checkov's own secrets scan remains a separate product. Codacy naming Checkov is not a Checkov capability claim and not a validity check.",
    sourceId: "src-secrets-sweep-codacy-secrets",
  },
  {
    id: "rel-wiz-code",
    fromProductId: "wiz",
    toProductId: "wiz-code",
    type: "adjacent_budget",
    useCaseId: "uc-finding-route",
    rationale:
      "The Wiz record is the CNAPP product. Wiz Code is the application-security product whose page lists secrets scanning, SAST, SCA, and infrastructure-as-code. A cloud-posture agreement and a code module can be sold together and still be different scope. Code findings stay off the CNAPP record.",
    sourceId: "src-secrets-sweep-wiz-code",
  },
  {
    id: "rel-wiz-code-secrets",
    fromProductId: "wiz-code",
    toProductId: "wiz-secrets",
    type: "complement",
    useCaseId: "uc-detect",
    rationale:
      "Wiz Code's page says the product finds hardcoded secrets in code, infrastructure-as-code templates, and container images. The secrets record cites a blog that also describes Git history, pull requests, cloud resources, and provider validation. Those broader sentences stay on the secrets record.",
    sourceId: "src-secrets-sweep-wiz-code",
  },
  {
    id: "rel-vault-radar",
    fromProductId: "vault",
    toProductId: "vault-radar",
    type: "complement",
    useCaseId: "uc-detect",
    rationale:
      "Vault Radar scans code, chat, and other sources for exposed secrets. Base Vault's sourced claims are dynamic secrets and PKI. Detection stays empty on the Vault record. Same company, two products. This is not a supported integration and not a Radar capability on Vault.",
    sourceId: "src-secrets-sweep-vault-radar",
  },
  {
    id: "rel-infisical-scanning",
    fromProductId: "infisical",
    toProductId: "infisical-scanning",
    type: "complement",
    useCaseId: "uc-detect",
    rationale:
      "Infisical's sourced store claim is a central place for application and infrastructure secrets. Infisical Secret Scanning is a separate record for CLI and repository detection. Pricing treats scanning as its own add-on. Do not attach scanner coverage, verification, or session recording to the store.",
    sourceId: "src-secrets-sweep-infisical-scanning",
  },
  {
    id: "rel-akeyless-github-scanner",
    fromProductId: "akeyless",
    toProductId: "akeyless-github-scanner",
    type: "complement",
    useCaseId: "uc-detect",
    rationale:
      "Akeyless GitHub Scanner documents discovery in GitHub source and history, and the page requires an Identity & Secrets Intelligence license plus a gateway. The secrets-management record has no capability cell. Code scanning and inventory metadata stay distinct. This edge is not a base-vault detection claim.",
    sourceId: "src-secrets-sweep-akeyless-github-scanner",
  },
  {
    id: "rel-truffle-infisical",
    fromProductId: "trufflehog",
    toProductId: "infisical",
    type: "complement",
    useCaseId: "uc-detect",
    rationale:
      "TruffleHog's sourced claim is finding and verifying leaked credentials. Infisical's sourced claim is storing and delivering secrets. Those are different jobs. Coexistence is a workflow hypothesis, not a documented integration, and Infisical's scanner is a different product.",
    sourceId: "src-infisical-secrets",
  },
  {
    id: "rel-truffle-doppler",
    fromProductId: "trufflehog",
    toProductId: "doppler",
    type: "complement",
    useCaseId: "uc-detect",
    rationale:
      "TruffleHog's sourced claim is discovery and verification. Doppler is a developer secrets-manager record with no capability cell and no scanner record. A store does not become a detector. This is not an integration claim.",
    sourceId: "src-trufflehog",
  },
  {
    id: "rel-truffle-bitwarden-sm",
    fromProductId: "trufflehog",
    toProductId: "bitwarden-secrets-manager",
    type: "complement",
    useCaseId: "uc-detect",
    rationale:
      "Bitwarden documents machine accounts, access tokens, and secret injection. That page is not a repository scanner, and rotation plus dynamic issuance stay unknown. TruffleHog remains the detection record. No competitor endorsement is implied.",
    sourceId: "src-expanded-bitwarden-secrets-manager",
  },
  {
    id: "rel-truffle-1password-secrets",
    fromProductId: "trufflehog",
    toProductId: "1password-secrets-automation",
    type: "complement",
    useCaseId: "uc-detect",
    rationale:
      "1Password documents secret delivery through service accounts or a Connect server. That is access to a stored secret, not a code scan. A self-hosted Connect server does not make the whole vault self-hosted. TruffleHog stays the detection record.",
    sourceId: "src-expanded-1password-secrets-automation",
  },
  {
    id: "rel-truffle-keeper-sm",
    fromProductId: "trufflehog",
    toProductId: "keeper-secrets-manager",
    type: "complement",
    useCaseId: "uc-detect",
    rationale:
      "Keeper documents Secrets Manager as a KeeperPAM component for infrastructure and CI/CD secrets. That page is not a scanner, and target-specific rotation stays unchecked. TruffleHog's sourced claim is discovery. Keeper's superiority language is not adopted.",
    sourceId: "src-expanded-keeper-secrets-manager",
  },
  {
    id: "rel-truffle-delinea-dsv",
    fromProductId: "trufflehog",
    toProductId: "delinea-devops-secrets-vault",
    type: "complement",
    useCaseId: "uc-detect",
    rationale:
      "Delinea documents a cloud DevOps vault and says that vaulting does not establish repository secret-scanning coverage. TruffleHog's sourced claim is discovery and verification. The jobs stay separate.",
    sourceId: "src-expanded-delinea-devops-secrets-vault",
  },
  {
    id: "rel-truffle-beyondtrust-secrets",
    fromProductId: "trufflehog",
    toProductId: "beyondtrust-secrets-safe",
    type: "complement",
    useCaseId: "uc-detect",
    rationale:
      "BeyondTrust describes Secrets Safe as DevOps credential storage inside Password Safe and does not claim code scanning. License and rotation stay unknown. TruffleHog's sourced claim is discovery.",
    sourceId: "src-expanded-beyondtrust-secrets-safe",
  },
  {
    id: "rel-delinea-dsv-secret-server",
    fromProductId: "delinea-devops-secrets-vault",
    toProductId: "delinea-secret-server",
    type: "adjacent_budget",
    useCaseId: "uc-vault",
    rationale:
      "DevOps Secrets Vault is documented as its own cloud vault. Secret Server is the privileged-vault record, and this seed has no capability cell for it. Same company, different products. A DevOps vault deal and a privileged-access deal stay separate budgets until the buyer names which one this is.",
    sourceId: "src-expanded-delinea-devops-secrets-vault",
  },
  {
    id: "rel-beyondtrust-secrets-pam",
    fromProductId: "beyondtrust-secrets-safe",
    toProductId: "beyondtrust-pam",
    type: "complement",
    useCaseId: "uc-vault",
    rationale:
      "BeyondTrust describes Secrets Safe as credential storage inside Password Safe. The privileged-access record is an unsourced SKU shortlist, not a second company. This edge keeps the documented capability beside that PAM record. It is not a capability matrix.",
    sourceId: "src-expanded-beyondtrust-secrets-safe",
  },
  {
    id: "rel-vault-bitwarden-sm",
    fromProductId: "vault",
    toProductId: "bitwarden-secrets-manager",
    type: "adjacent_budget",
    useCaseId: "uc-vault",
    rationale:
      "Vault's sourced claims are dynamic secrets and PKI. Bitwarden documents machine accounts and secret injection, and says to evaluate that product apart from its human password manager. The pages do not say a buyer should pick one instead of the other. Dynamic issuance on Bitwarden stays unknown.",
    sourceId: "src-expanded-bitwarden-secrets-manager",
  },
  {
    id: "rel-vault-1password-secrets",
    fromProductId: "vault",
    toProductId: "1password-secrets-automation",
    type: "adjacent_budget",
    useCaseId: "uc-vault",
    rationale:
      "Vault's sourced claims are issuance and PKI. 1Password documents service accounts and Connect servers that deliver stored secrets. Connect limits are packaging facts. They are not evidence that 1Password replaces Vault or that the whole service is self-hosted.",
    sourceId: "src-expanded-1password-secrets-automation",
  },
  {
    id: "rel-vault-keeper-sm",
    fromProductId: "vault",
    toProductId: "keeper-secrets-manager",
    type: "adjacent_budget",
    useCaseId: "uc-vault",
    rationale:
      "Vault's sourced claims are dynamic secrets and PKI. Keeper documents Secrets Manager as a KeeperPAM component for infrastructure and CI/CD access. A PAM component and a secrets manager can be one purchase or two. This seed does not decide, and it does not adopt superiority language.",
    sourceId: "src-expanded-keeper-secrets-manager",
  },
  {
    id: "rel-vault-delinea-dsv",
    fromProductId: "vault",
    toProductId: "delinea-devops-secrets-vault",
    type: "adjacent_budget",
    useCaseId: "uc-vault",
    rationale:
      "Vault's sourced claims are dynamic secrets and PKI. Delinea documents a separate cloud DevOps vault with access control, a CLI, and audit logging. That page does not establish dynamic credentials or a match to Vault. Secret Server remains a different Delinea record.",
    sourceId: "src-expanded-delinea-devops-secrets-vault",
  },
  {
    id: "rel-vault-beyondtrust-secrets",
    fromProductId: "vault",
    toProductId: "beyondtrust-secrets-safe",
    type: "complement",
    useCaseId: "uc-vault",
    rationale:
      "BeyondTrust describes Secrets Safe as DevOps credential storage inside Password Safe. Vault's sourced role is issuance. A privileged-access suite and a secrets manager can be bought together. The privileged-access SKU is still unconfirmed, so this is not a bake-off result.",
    sourceId: "src-expanded-beyondtrust-secrets-safe",
  },
  {
    id: "rel-vault-secret-server",
    fromProductId: "vault",
    toProductId: "delinea-secret-server",
    type: "adjacent_budget",
    useCaseId: "uc-vault",
    rationale:
      "Vault's sourced claims are dynamic secrets and PKI. Secret Server is the privileged-vault record, and static custody versus session control is still an open question. A buyer may be choosing a secrets manager, a PAM suite, or both. This edge records that split and does not score either product.",
    sourceId: "src-vault-dynamic",
  },
  {
    id: "rel-doppler-secret-server",
    fromProductId: "doppler",
    toProductId: "delinea-secret-server",
    type: "adjacent_budget",
    useCaseId: "uc-vault",
    rationale:
      "Doppler is seeded as a developer secrets manager, and the open question is whether the buy is developer experience or an enterprise vault standard. Secret Server is the privileged-vault record with no capability cell. The shared word secrets does not make them one budget.",
    sourceId: null,
  },
  {
    id: "rel-socket-trufflehog",
    fromProductId: "socket-basics",
    toProductId: "trufflehog",
    type: "complement",
    useCaseId: "uc-detect",
    rationale:
      "Socket Basics is documented as running TruffleHog for secret scanning. That is a bundled use of the scanner. It is not a second discovery method, and Socket's SCA product is not evidence of this scan.",
    sourceId: "src-secrets-sweep-socket-basics",
  },
  {
    id: "rel-tenable-secrets-trufflehog",
    fromProductId: "tenable-secrets-connectors",
    toProductId: "trufflehog",
    type: "complement",
    useCaseId: "uc-detect",
    rationale:
      "Tenable documents connectors that import secret-detection findings. That page does not establish a native scanner. TruffleHog remains a detection product. Importing a finding is not the same control as finding the secret.",
    sourceId: "src-secrets-sweep-tenable-secrets-connectors",
  },
];

export const pricingSignals: PricingSignal[] = [
  { id: "price-bay-aws-endpoint", productId: "bay-platform", signalType: "public_list", statement: "Bay's AWS Marketplace listing prices Bay Endpoint at $24,000 for 100 endpoints on a 12-month contract.", amountLabel: "$24,000 / 100 endpoints / 12 months", asOf: "2026-12-08", sourceId: "src-bay-aws-marketplace", caveats: "Marketplace list price; private offers and negotiated pricing may differ." },
  { id: "price-bay-aws-cloud", productId: "bay-platform", signalType: "public_list", statement: "The same listing prices Bay Cloud Workloads at $12,000 for 100 cloud workloads on a 12-month contract.", amountLabel: "$12,000 / 100 cloud workloads / 12 months", asOf: "2026-12-08", sourceId: "src-bay-aws-marketplace", caveats: "Marketplace list price; private offers may differ." },
  { id: "price-bay-aws-browser", productId: "bay-platform", signalType: "public_list", statement: "The listing prices Bay Browser, an add-on to Bay Endpoint, at $8,000 for 100 browser licenses on a 12-month contract.", amountLabel: "$8,000 / 100 browser licenses / 12 months", asOf: "2026-12-08", sourceId: "src-bay-aws-marketplace", caveats: "Add-on to Bay Endpoint; private offers may differ." },
  {
    id: "price-gitguardian-nhi-free",
    productId: "gitguardian",
    signalType: "public_list",
    statement:
      "Free includes NHI inventory for up to 500 vaulted secrets. Growth covers up to 5,000 secrets and 5,000 identities.",
    amountLabel: "Free tier",
    asOf: "2026-12-02",
    sourceId: "src-gg-profile-plans",
    caveats:
      "These limits apply to NHI inventory. Paid contract pricing depends on the agreement.",
  },
  {
    id: "price-opal-zero",
    productId: "opal-zero",
    signalType: "promotional_offer",
    statement:
      "Opal's product page lists Opal Zero at $30,000 for a one-year term, through 30 Dec 2026, for organizations under 3,000 employees. The page says the offer is not capped by agent count and that larger organizations should ask for an enterprise package.",
    amountLabel: "$30,000 for 12 months",
    asOf: "2026-09-23",
    sourceId: "src-opal-zero",
    caveats:
      "Promotional offer, not a public list price, not a field rumor, and not a quote. Eligibility is vendor-stated. Do not paste this into the three-year worksheet as an expected price.",
  },
  {
    id: "price-workos-list", productId: "workos", signalType: "public_list",
    statement: "AuthKit is free for the first 1M monthly active users, then $2,500 per month for each additional 1M. Enterprise SSO costs $125 per connection per month for connections 1–15, $100 for 16–30, $80 for 31–50 and $65 for 51–100; above 100 is custom. Directory Sync uses the same per-connection tiers. A custom domain costs $99 per month.",
    amountLabel: "AuthKit free to 1M MAU; $125 per SSO connection", asOf: "2026-12-03", sourceId: "src-ciam-pricing-workos",
    caveats: "SSO and Directory Sync are billed separately, so a customer that needs both counts twice. List prices only; annual or volume terms depend on the agreement.",
  },
  {
    id: "price-descope-list", productId: "descope", signalType: "public_list",
    statement: "Free is $0 with 7,500 monthly active users, 10 tenants and up to 3 SSO connections. Pro is $249 per month with 10,000 users, 35 tenants and 5 connections. Growth is $799 per month with 25,000 users, 100 tenants and 10 connections. Enterprise is by quote.",
    amountLabel: "Free tier; Pro $249/mo", asOf: "2026-12-03", sourceId: "src-descope-pricing",
    caveats: "Free Forever has no overages; paid plans are billed annually with usage-based overages, so confirm overage rates and which plan includes the SSO Setup Suite. The comparison table lists SCIM as included in every tier while the plan cards list it only under Growth; confirm in writing. If each business customer is a tenant, the tenant allowance may bind before the user allowance. Descope also offers eligible startups Pro free for one year.",
  },
];

export const customerStories: CustomerStory[] = [
  {
    id: "story-gitguardian-orange-business",
    vendorId: "gitguardian",
    title: "Orange Business adds push prevention in GitLab",
    summary:
      "GitGuardian's case study reports that Orange Business saw 80% fewer new secret leaks in GitLab after enabling its pre-receive hook. The figure describes new leaks in that rollout. A historical backlog needs a separate measure.",
    sourceId: "src-gitguardian-orange-business",
    proofType: "vendor_published",
  },
  {
    id: "story-gitguardian-inhabit",
    vendorId: "gitguardian",
    title: "Inhabit expands from public exposure to private repositories",
    summary:
      "Joan Ging, Inhabit’s head of development, describes first looking for credentials accidentally exposed publicly and then using GitGuardian to remove secrets from private repositories. GitGuardian republished her PeerSpot review.",
    sourceId: "src-gitguardian-inhabit",
    proofType: "vendor_published",
  },
  {
    id: "story-descope-gofundme",
    vendorId: "descope",
    title: "GoFundMe adds more ways for donors to sign in",
    summary:
      "GoFundMe's engineering team weighed maintaining its own authentication against buying a CIAM service. Descope's case study says GoFundMe added Google and Apple sign-in alongside passwords and migrated existing accounts as users returned.",
    sourceId: "src-descope-gofundme",
    proofType: "vendor_published",
  },
];
