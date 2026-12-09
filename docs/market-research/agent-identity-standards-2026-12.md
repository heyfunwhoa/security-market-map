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

## Notes on status

- **Final standards:** typed `standard`.
- **Drafts, betas, RFI summaries and announcements:** typed `official_docs`. These are the MCP Top 10, ACS, IR 8587 (cited from NIST's announcement of the final), IR 8596, COSIS, AI 800-5 and the AI Agent Standards Initiative.
- **IR 8587:** the claims rely on NIST's announcement page. The report's specific requirements were not read in full.
- **MCP Top 10:** in August 2026 a third-party review found its project page giving two different titles for MCP06. Only MCP01, MCP07 and MCP09 are cited.
- **COSIS:** NIST renamed COSAiS to COSIS (Control Overlays for Super Intelligence Systems) on 20 Oct 2026, citing the 29 Sep 2026 executive order. Earlier documents keep the old name. The Cyber AI Profile page carries a similar notice.
- **ASVS V8:** reuses the existing practice-reference source `src-owasp-asvs5-v8`.

## Not added

- **COSIS overlays themselves:** no agent overlay draft has been published.
- **CSA, ENISA and ISO/IEC material:** outside this request.
- **The OWASP AI Exchange and AIVSS:** not read on this pass.
