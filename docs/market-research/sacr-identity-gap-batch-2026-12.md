# SACR identity-access gap batch, December 2026

**Status:** Candidate research for editorial review. **Sources checked:** 2026-12-08. **Next review:** 2027-02-15 or before a buyer evaluation. **Human review:** Pending.

## Why this batch

SACR's Agentic Identity Access Platforms (AIAP) and ARISE groupings name five vendors that had no catalog record: P0 Security, Linx Security, ObserveID, Permiso Security and Reco. SACR groupings are an attributed reference lens (`research/sacr-market-groups.json`), not the category definition. Each vendor is placed in the existing taxonomy below. Sharing a SACR group does not make two vendors direct competitors, so no relationships are added.

## Placement

| Vendor                                 | SACR groups                                                                              | Catalog placement (primary; adjacent)                                             | Buyer question it enters on                                                                          |
| -------------------------------------- | ---------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| P0 Security (`p0-security`)            | Privileged and just-in-time access; identity access governance                           | `pam`, `agent-identity`; `iga`, `agentic-runtime`, `nhi`                          | Can we remove standing privilege for people, machines and now agents, and approve each agent action? |
| Linx Security (`linx-security`)        | Non-human identity; identity access governance                                           | `iga`, `nhi`; `itdr`, `pam`, `agent-identity`                                     | Can we modernize IGA and govern NHIs and agents in one graph without replacing what we have?         |
| ObserveID (`observeid`)                | Identity access controls; identity access governance; governance and observability       | `iga`; `pam`, `itdr`, `ciem`, `workforce-identity`                                | Can one converged platform cover lifecycle, reviews, privileged access and detection?                |
| Permiso Security (`permiso`, now Okta) | Runtime controls; identity and delegated authority; runtime behavior and agent detection | `itdr`; `nhi`, `agent-identity`, `agentic-runtime`                                | Can we detect identity attacks after authentication across humans, NHIs and agents?                  |
| Reco (`reco`)                          | Identity access governance                                                               | `sspm`, `agentic-runtime`; `agent-identity`, `shadow-ai-discovery`, `nhi`, `itdr` | Which agents are already running inside our SaaS apps, and can we stop risky actions inline?         |

Users reach these from the identity domain, then the category pages above, then the vendor page. No navigation change is needed.

## Evidence

| Source                                                                                                                                      | Publisher        | Type          | Published                           | Used for                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- | ------------- | ----------------------------------- | --------------------------------------------------------------- |
| [p0.dev](https://p0.dev/)                                                                                                                   | P0 Security      | Homepage      | Unknown                             | Per-action agent authorization, JIT, action-chain audit         |
| [linx.security](https://www.linx.security/)                                                                                                 | Linx Security    | Homepage      | Unknown                             | Context graph, IGA workflows, posture, JIT, JML, NHI owners     |
| [observeid.com](https://observeid.com/)                                                                                                     | ObserveID        | Homepage      | Unknown                             | Converged scope, AI-assisted access reviews, deployment options |
| [permiso.io](https://permiso.io/)                                                                                                           | Permiso Security | Homepage      | Unknown                             | Universal Identity Graph, ITDR, NHI inventory, posture          |
| [Okta acquires Permiso Security](https://www.okta.com/newsroom/press-releases/okta-signs-definitive-agreement-to-acquire-permiso-security/) | Okta             | Press release | 2026-07-30; close update 2026-08-26 | Ownership, deal dates, Okta's integration plan                  |
| [reco.ai](https://www.reco.ai/)                                                                                                             | Reco             | Homepage      | Unknown                             | Agent runtime, agent map, owner and lifecycle actions           |

Every page was loaded in full and each claim's wording matched on 2026-12-08. All claims are vendor-published.

**Not adopted:** customer percentages and testimonials on the ObserveID, Reco and Permiso homepages; ObserveID's Gartner mentions; Reco's platform and integration counts (kept only as vendor figures in the availability note); press reports of the Permiso price (about $200M) and of P0, Linx and Reco funding totals, which were seen only as search excerpts. Funding facts can be added after the first-party announcements are read in full.

## Unknowns

- P0 and Reco: the control point for blocking an agent action (SDK, API, proxy, platform hook) and which agent platforms support it.
- Linx and ObserveID: which systems they provision into or remediate in directly versus ticketing.
- ObserveID lists both 500+ and 250+ integrations on the same page.
- Permiso: whether a new buyer can still buy it standalone. Okta says it is unifying ITDR and posture management into one offering, while permiso.io does not yet mention Okta.
- Naming: Permiso's research group is "P0 Labs", which is unrelated to P0 Security.
