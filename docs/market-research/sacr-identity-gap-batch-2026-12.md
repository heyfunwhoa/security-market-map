# SACR identity-access gap batch, December 2026

**Status:** Candidate research for editorial review. **Sources checked:** 2026-12-08. **Next review:** 2027-02-15 or before a buyer evaluation. **Human review:** Pending.

## Why this batch

SACR's Agentic Identity Access Platforms (AIAP) and ARISE groupings name five vendors that had no catalog record: P0 Security, Linx Security, ObserveID, Permiso Security and Reco. SACR groupings are an attributed reference lens (`research/sacr-market-groups.json`), not the category definition. Each vendor is placed in the existing taxonomy below. Sharing a SACR group does not make two vendors direct competitors, so no relationships are added.

## Placement

| Vendor                                 | SACR groups                                                                              | Catalog placement (primary; adjacent)                                             | Buyer question it enters on                                                                          |
| -------------------------------------- | ---------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| P0 Security (`p0-security`)            | Privileged and just-in-time access; identity access governance                           | `pam`, `agent-identity`; `iga`, `agentic-runtime`, `nhi`                          | Can we remove standing privilege for people, machines and now agents, and approve each agent action? |
| Linx Security (`linx-security`)        | Non-human identity; identity access governance                                           | `iga`, `nhi`; `itdr`, `pam`, `agent-identity`                                     | Can we modernize IGA and govern NHIs and agents in one graph without replacing what we have?         |
| ObserveID (`observeid`)                | Identity access controls; identity access governance; governance and observability       | `iga`; `pam`, `itdr`, `ciem`, `workforce-identity`, `nhi`                         | Can one converged platform cover lifecycle, reviews, privileged access and detection?                |
| Permiso Security (`permiso`, now Okta) | Runtime controls; identity and delegated authority; runtime behavior and agent detection | `itdr`; `nhi`, `agent-identity`, `agentic-runtime`                                | Can we detect identity attacks after authentication across humans, NHIs and agents?                  |
| Reco (`reco`)                          | Identity access governance                                                               | `sspm`, `agentic-runtime`; `agent-identity`, `shadow-ai-discovery`, `nhi`, `itdr` | Which agents are already running inside our SaaS apps, and can we stop risky actions inline?         |

Users reach these from the identity domain, then the category pages above, then the vendor page. No navigation change is needed.

## Product lines

A product record means a product or module the vendor names on its own site. For most of these vendors, packaging is not public, so a record is not a confirmed SKU. Each record's availability note says so.

| Vendor         | Product records                                                                                         | Notes                                                                                                                                      |
| -------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| P0 Security    | `p0-runtime-access` (Runtime Access platform), `p0-access-management`, `p0-privilege-governance`        | Platform page also names Policy Studio and Inventory, recorded inside the platform product.                                                |
| Linx Security  | `linx-iga`, `linx-ispm`, `linx-jit`, `linx-lifecycle`, `linx-agentic-governance`                        | The five solution pages. The agentic line includes Shadow AI Detection, Autopilot and the Linx MCP Gateway.                                |
| ObserveID      | `observeid-platform` (IAM, IGA, PAM, IVIP), `observeid-nhi-governance`                                  | Pricing is all-in-one, so the four modules stay in one record. NHI Governance has its own page.                                            |
| Permiso (Okta) | `permiso-platform` (Protect and Defend), `permiso-discover`, `permiso-ai-security`, `permiso-sandyclaw` | Discover is a free inventory tool. SandyClaw has its own site, which was not checked. A Risk Score Engine page exists and was not checked. |
| Reco           | `reco-agent-security` (Agent Runtime, Governance, Security), `reco-saas-security`                       | SaaS lines are named on the platform page. Their module pages were not checked, so they fill no capability cells.                          |

## Evidence

All pages were loaded in full on 2026-12-08, and each claim's wording was matched on the page. All claims are vendor-published.

| Vendor        | Pages                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P0 Security   | [Homepage](https://p0.dev/), [Runtime Access platform](https://p0.dev/technology/runtime-access-platform/), [Zero Standing Privilege](https://p0.dev/outcomes/use-cases/privilege-governance/zero-standing-privilege/)                                                                                                                                                                                                                                           |
| Linx Security | [Homepage](https://www.linx.security/), [Modern IGA](https://www.linx.security/solutions/modern-identity-governance-and-administration), [ISPM](https://www.linx.security/solutions/identity-security-posture-management), [JIT](https://www.linx.security/solutions/just-in-time-access), [Lifecycle](https://www.linx.security/solutions/identity-lifecycle-management), [Agentic governance](https://www.linx.security/solutions/agentic-identity-governance) |
| ObserveID     | [Homepage](https://observeid.com/), [Platform](https://observeid.com/platform/), [NHI](https://observeid.com/nhi/) (the page's own description; the body did not render for extraction)                                                                                                                                                                                                                                                                          |
| Permiso       | [Homepage](https://permiso.io/), [Discover](https://permiso.io/discover), [Protect](https://permiso.io/identity-inventory-and-posture-solution), [Defend](https://permiso.io/identity-threat-detection-and-response-solution), [AI security](https://permiso.io/ai-security)                                                                                                                                                                                     |
| Okta          | [Okta acquires Permiso Security](https://www.okta.com/newsroom/press-releases/okta-signs-definitive-agreement-to-acquire-permiso-security/), press release dated 2026-07-30, with a close update dated 2026-08-26                                                                                                                                                                                                                                                |
| Reco          | [Homepage](https://www.reco.ai/), [Platform](https://www.reco.ai/platform)                                                                                                                                                                                                                                                                                                                                                                                       |

**Not adopted:**

- Customer percentages, testimonials and quotes on these pages.
- ObserveID's Gartner mentions.
- Breach statistics on the P0 pages.
- Reco's platform and integration counts. These stay only as vendor figures in an availability note.
- Press reports of the Permiso price (about $200M) and of P0, Linx and Reco funding totals, which were seen only as search excerpts. Funding facts can be added after the first-party announcements are read in full.

## Unknowns

- **Packaging:** which named lines are sold separately for P0, Linx, Permiso and Reco. ObserveID says its pricing is all-in-one.
- **Enforcement points:** the control point for blocking an agent action (SDK, API, proxy, platform hook) and which agent platforms are supported, for P0, Reco and the Linx MCP Gateway.
- **Remediation:** Linx says posture risk is "removed, not ticketed", and ObserveID describes automated reviews. Neither lists the systems where changes are written directly.
- **ObserveID integration count:** the homepage says both 500+ and 250+ integrations, and the platform page says 250+ prebuilt connectors.
- **Permiso after Okta:** the product pages now carry a "joined Okta" banner and the "Permiso by Okta" brand, and Okta says it is unifying ITDR and posture management into one offering. Whether a new buyer can still buy Permiso standalone is open.
- **Permiso detection signals:** the Protect page says 1,500+ signals and Okta's release says more than 2,500. Both are vendor figures.
- **Naming:** Permiso's research group is "P0 Labs", which is unrelated to P0 Security.
