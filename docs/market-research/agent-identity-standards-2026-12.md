# OWASP and NIST frameworks for AI agents and identity, December 2026

**Status:** Candidate research for editorial review. **Sources checked:** 2026-12-09. **Human review:** Pending. Every new claim is `needs_review`.

## What was missing

The catalog already cited:

- **OWASP:** LLM Top 10 2026 (LLM01 to LLM05), the NHI Top 10, AISVS chapters C9 and C10, and ASVS chapters V8 (as a practice reference) and V13.
- **NIST:** the AI RMF, AI 600-1, AI 100-2, SP 800-63B-4, 800-207, 800-218A and the NCCoE agent identity concept paper.

The framework registry had none of the AI-specific NIST documents beyond the AI RMF, and no OWASP standard below the Top 10 lists.

## Added

### Claims (22, `lib/data/agent-identity-standards-2026-12.ts`)

| Framework                                                                                     | Status                              | Category                                      |
| --------------------------------------------------------------------------------------------- | ----------------------------------- | --------------------------------------------- |
| OWASP Top 10 for Agentic Applications 2026 (overview, ASI03 identity, ASI04 tool descriptors) | Final, 9 Dec 2025                   | agentic runtime, agent identity, MCP security |
| OWASP Agentic AI Threats and Mitigations                                                      | v1.1, Dec 2025                      | threat modeling                               |
| OWASP MCP Top 10                                                                              | Beta                                | MCP security                                  |
| OWASP Agent Control Standard                                                                  | Spec 0.1.0, release 0.1.6           | agentic runtime                               |
| OWASP AI Testing Guide                                                                        | v1, 26 Nov 2025                     | AI red teaming                                |
| OWASP LLM Top 10 2026: LLM06 to LLM10                                                         | Final, 4 Aug 2026                   | AI gateway, AI app security, AI data security |
| OWASP ASVS 5.0: 8.3.3 originating subject, V10 OAuth/OIDC                                     | Final, May 2025                     | API security, CIAM                            |
| NIST SP 800-63-4 and 800-63C-4                                                                | Final, Jul/Aug 2025                 | workforce identity                            |
| NIST IR 8587, token and assertion protection (two claims)                                     | Final, 15 Sep 2026                  | workload identity, ITDR                       |
| NIST SP 800-207A, service identity for cloud-native zero trust                                | Final, Sep 2023                     | workload identity                             |
| NIST IR 8596, Cyber AI Profile                                                                | Preliminary draft, Dec 2025         | AI governance                                 |
| NIST control overlays for AI agents (COSIS, formerly COSAiS)                                  | Planned; no agent overlay draft yet | AI governance                                 |
| NIST AI 800-5, CAISI agent security RFI summary                                               | May 2026                            | agentic runtime                               |
| NIST AI Agent Standards Initiative                                                            | Announced 17 Feb 2026               | agent identity                                |

### Framework registry (12 entries, `lib/data/compliance-frameworks.ts`)

- **OWASP:** ASVS, AISVS, MCP Top 10, AI Testing Guide, Agent Control Standard.
- **NIST:** SP 800-63, SP 800-207A, IR 8587, AI 600-1, AI 100-2, SP 800-218A, Cyber AI Profile.

The Agentic Top 10 was already covered by the existing `owasp-genai-top-10` entry. Seat links are hypotheses.

### Batch 2: OWASP AI Exchange and AIVSS, CSA, ENISA, ISO/IEC (12 claims, 10 registry entries)

| Framework                                             | Status                                 | Category           |
| ----------------------------------------------------- | -------------------------------------- | ------------------ |
| OWASP AIVSS: ten agentic core risks and scoring       | v0.8 (1.0 release candidate)           | agentic runtime    |
| OWASP AI Exchange                                     | Living, Flagship                       | model security     |
| CSA AI Controls Matrix                                | v1.1, Jun 2026                         | AI governance      |
| CSA MAESTRO agentic threat modeling                   | Feb 2025 blog publication              | threat modeling    |
| CSA Agentic AI IAM paper (DIDs, VCs, JIT credentials) | Aug 2025 paper                         | agent identity     |
| ISO/IEC 27090:2026 AI security threats                | Published 14 Oct 2026                  | model security     |
| ISO/IEC 24760-1:2025 identity management concepts     | Edition 3, Sep 2025                    | workforce identity |
| ISO/IEC 42005:2025 AI impact assessment               | May 2025                               | AI governance      |
| ISO/IEC 23894:2023 AI risk management                 | Feb 2023                               | AI governance      |
| ENISA Multilayer Framework for AI (FAICP)             | Jun 2023                               | AI governance      |
| ENISA agentic AI in cyber operations report           | **Draft**, consultation to 22 Dec 2026 | agentic runtime    |
| ENISA EUDI Wallet certification scheme                | **Draft candidate**, Mar 2026          | CIAM               |

- **Registry entries added:** `owasp-ai-exchange`, `owasp-aivss`, `csa-aicm`, `csa-maestro`, `iso-27090`, `iso-24760`, `iso-23894`, `iso-42005`, `enisa-faicp`, `enisa-eudiw-certification`.
- **Claims only, no registry entry:** the ENISA agentic report (a draft study) and the CSA IAM paper (a research paper).
- **AI Exchange:** the claim cites only the "About" section of its overview page. The agentic section was not loaded.
- **CSA, ISO and ENISA pages:** only product or landing pages were read. ISO standard texts are paid, and the CSA IAM paper's full text needs a login.

### Batch 3: agent and workload identity protocols (8 claims, 6 registry entries)

These are the specifications agent-identity products are built on. They are protocols rather than compliance frameworks, and are listed so the catalog can name them.

| Spec                                                  | Status                                           | Category          |
| ----------------------------------------------------- | ------------------------------------------------ | ----------------- |
| IETF WIMSE architecture, section 3.4.11 on AI agents  | Internet-Draft -09, Nov 2026                     | agent identity    |
| IETF WIMSE AI Identity Management System (AIMS)       | WG draft -01, Nov 2026                           | agent identity    |
| Workload Authorization Grant (WAG)                    | Individual draft -02, Nov 2026 (added Dec 10)    | agent identity    |
| RFC 8693 OAuth 2.0 Token Exchange                     | RFC, Jan 2020                                    | workload identity |
| OAuth Transaction Tokens                              | Draft -11; WG consensus; IESG milestone Dec 2026 | workload identity |
| MCP authorization spec                                | Spec revision 2026-07-28                         | MCP security      |
| SPIFFE                                                | Stable specs                                     | workload identity |
| A2A protocol                                          | 1.0.0 (Linux Foundation)                         | agentic runtime   |
| OpenID Foundation, Identity Management for Agentic AI | Whitepaper, Oct 2025                             | agent identity    |

- **Registry entries:** `ietf-wimse`, `oauth-token-exchange`, `oauth-transaction-tokens`, `mcp-authorization`, `spiffe`, `a2a-protocol`.
- **No registry entry:** the OpenID paper, which is a whitepaper rather than a specification.
- **A2A:** only the introduction and version were read.
- **WAG (added 2026-12-10):** an individual draft, not a working group document. Claims only, no registry entry yet. A second claim records Anthropic's 8 Dec 2026 beta announcement; its statements about Datadog, PostHog, Defakto and Okta are Anthropic's. Hush's planned WAG support is a claim on the Hush profile.
- **SPIFFE issuers:** the claim records the issuers SPIFFE lists. Being on or off that list is not a capability finding about any vendor.

## Notes on status

- **Final standards:** typed `standard`.
- **Drafts, betas, RFI summaries and announcements:** typed `official_docs`. These are the MCP Top 10, ACS, IR 8587 (cited from NIST's announcement of the final), IR 8596, COSIS, AI 800-5 and the AI Agent Standards Initiative.
- **IR 8587:** the claims rely on NIST's announcement page. The report's specific requirements were not read in full.
- **MCP Top 10:** in August 2026 a third-party review found its project page giving two different titles for MCP06. Only MCP01, MCP07 and MCP09 are cited.
- **COSIS:** NIST renamed COSAiS to COSIS (Control Overlays for Super Intelligence Systems) on 20 Oct 2026, citing the 29 Sep 2026 executive order. Earlier documents keep the old name. The Cyber AI Profile page carries a similar notice.
- **ASVS V8:** reuses the existing practice-reference source `src-owasp-asvs5-v8`.

## Not added

- **COSIS overlays themselves:** no agent overlay draft has been published.

## Batch 4 (2026-12-10): AIUC-1, MITRE ATLAS and government AI guidance

All sources loaded in full on 2026-12-10. Claims are `needs_review`; none are typed `standard` except where a final standard exists, and here only official pages are cited (`official_docs`).

| Item | Source | Placement | Registry entry |
| --- | --- | --- | --- |
| AIUC-1 | standard.aiuc-1.com governance page | ai-governance | `aiuc-1` (certifiable-standard) |
| MITRE ATLAS | atlas.mitre.org | ai-red-teaming, agent-identity | none: threat knowledge base, treated like ATT&CK |
| Careful Adoption of Agentic AI Services (NSA, ASD's ACSC, CISA, Cyber Centre, NCSC-NZ, NCSC-UK; Apr 2026) | NSA press release; CISA resource page | agent-identity | `five-eyes-agentic-ai-guidance` |
| AI Data Security (CISA, NSA, FBI and partners; May 2025) | CISA resource page | ai-data-security | none |
| Deploying AI Systems Securely (NSA AISC and partners; Apr 2024) | CISA alert | ai-application-security | none |
| UK AI Cyber Security Code of Practice (Jan 2025) | gov.uk | ai-governance | `uk-ai-cyber-code` |
| ETSI EN 304 223 (V2.1.1, Dec 2025; announced 14 Jan 2026) | ETSI press release | ai-governance | `etsi-en-304-223` |
| EU General-Purpose AI Code of Practice (Jul 2025) | European Commission | ai-governance | `eu-gpai-code` |

Notes:

- CISA's page for the agentic guidance is now titled "Careful Adoption of Agentic SI Services" (super intelligence). The NSA release keeps "AI". Both are cited; the registry carries both titles as aliases.
- AIUC certifies and also runs the technical evaluations itself (an independent-evaluator pilot started Q3 2026). That is stated in the claim note, not judged.
- ATLAS counts (16 tactics, 235 techniques, 44 mitigations, 85 case studies) are as shown on 2026-12-10 and change monthly.
- ETSI EN version and adoption date come from the EN PDF header seen in search results; the claim itself cites only the press release.
- The two older CISA pieces are announcement pages; the PDFs were not read.
