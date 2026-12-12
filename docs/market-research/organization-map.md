# Organization map — seats, NICE work roles and SOC occupations

Generated from `lib/data/role-crosswalk.ts` and the seat data. Run `npm run docs:org-map` after changing either.

Two public taxonomies anchor the map:

- **NICE Framework Components v2.2.0** (NIST SP 800-181r1, source `src-ref-nice-components-v220`): 42 cybersecurity work roles in five categories. NIST says work roles are groupings of work, not jobs.
- **2018 Standard Occupational Classification** (OMB/BLS, source `src-ref-bls-soc-2018`): every paid occupation, used for business seats and as a second anchor for security seats.

Frameworks carried come from `lib/data/compliance-frameworks.ts` (see `compliance-frameworks.md`); "sourced" means the rule text names the role.

The mapping from seats to codes is editorial, not NIST's or BLS's. "Partial" means the role or occupation covers part of the seat's work. A dash means no reasonable match.

## Executive and business leadership (10)

| Seat | NICE work roles | SOC occupations | Frameworks carried | Note |
|---|---|---|---|---|
| `ceo-founder` CEO / founder | — | 11-1011 Chief Executives | CMMC (accountable) |  |
| `board-audit-committee` Board / audit or risk committee | — | — | NIST CSF 2.0 (consulted); SEC cyber rules (accountable, sourced); NYDFS Part 500 (accountable); DORA (accountable, sourced); NIS2 (accountable, sourced); OSFI B-13 (consulted) | Directors are a governance body, not an SOC occupation. |
| `head-of-product` Head of Product / Chief Product Officer | — | — | EU CRA (accountable); FDA 524B (accountable); UK PSTI (accountable) | SOC has no product manager occupation; left unmapped rather than guessed. |
| `internal-audit` Internal audit / Chief Audit Executive | OG-WRL-016 Technology Program Auditing | 13-2011 Accountants and Auditors | ISO 27001 (evidence); GLBA Safeguards Rule (evidence); CCPA cybersecurity audits (evidence); SOX 404 (responsible) |  |
| `enterprise-risk` Enterprise risk / Chief Risk Officer | — | 13-2054 Financial Risk Specialists (partial); 11-1021 General and Operations Managers (partial) | NIST CSF 2.0 (consulted); NIST AI RMF (consulted); OWASP AIVSS (consulted); ISO 23894 (responsible); OSFI B-13 (consulted) | SOC has no chief risk officer occupation; 13-2054 covers financial risk analysts. |
| `revenue-leader` Sales / revenue leader | — | 11-2022 Sales Managers | ISO 27001 (consulted); SOC 2 (consulted); FedRAMP (consulted); ISO 42001 (consulted); HITRUST CSF (consulted) |  |
| `chief-data-officer` Chief Data Officer / data and analytics leader | IO-WRL-001 Data Analysis (partial); IO-WRL-003 Knowledge Management (partial) | 15-2051 Data Scientists (partial); 11-3021 Computer and Information Systems Managers (partial) | GDPR (consulted) | No single SOC occupation for data leaders. |
| `marketing-leader` Marketing leader / CMO | — | 11-2021 Marketing Managers | GDPR (consulted) |  |
| `communications` Communications / PR lead | — | 11-2032 Public Relations Managers | SEC cyber rules (consulted) |  |
| `coo-operations` COO / operations leader | — | 11-1021 General and Operations Managers; 11-3051 Industrial Production Managers (partial) | AWIA 1433 (accountable) |  |

## Security (29)

| Seat | NICE work roles | SOC occupations | Frameworks carried | Note |
|---|---|---|---|---|
| `ciso` CISO / VP of security | OG-WRL-007 Executive Cybersecurity Leadership; OG-WRL-002 Cybersecurity Policy and Planning (partial); OG-WRL-014 Systems Security Management (partial) | 11-3021 Computer and Information Systems Managers | NIST CSF 2.0 (accountable); ISO 27001 (accountable); NIST 800-53 (accountable); CMMC (accountable); SEC cyber rules (responsible); HIPAA Security Rule (accountable, sourced); GLBA Safeguards Rule (accountable, sourced); NYDFS Part 500 (accountable, sourced); DORA (responsible); NIS2 (responsible); CIRCIA (accountable); UK Cyber Security and Resilience Bill (accountable); SEC Reg S-P (responsible); TSA security directives (accountable); NIST 800-207 (accountable); HITRUST CSF (accountable); NIST 800-63 (accountable); NIST Cyber AI Profile (accountable); ISO 27090 (accountable); NAIC #668 (accountable, sourced); TX-RAMP (accountable); Swift CSCF (accountable); OSFI B-13 (accountable); Five Eyes agentic AI guidance (accountable) |  |
| `security-architect` Security architect | DD-WRL-001 Cybersecurity Architecture; DD-WRL-002 Enterprise Architecture (partial) | 15-1212 Information Security Analysts; 15-1241 Computer Network Architects (partial) | NIST 800-207 (responsible); NIST 800-63 (consulted); NIST 800-207A (responsible); CSA MAESTRO (responsible); ISO 24760 (consulted); IETF WIMSE (consulted) |  |
| `identity-security` Identity security lead | DD-WRL-001 Cybersecurity Architecture (partial); IO-WRL-005 Systems Administration (partial) | 15-1212 Information Security Analysts; 15-1244 Network and Computer Systems Administrators (partial) | NIST 800-171 (responsible); CJIS (responsible); PCI DSS (responsible); HIPAA Security Rule (responsible); GLBA Safeguards Rule (responsible); NYDFS Part 500 (responsible); OWASP NHI Top 10 (responsible); NIST 800-207 (responsible); OWASP ASVS (consulted); OWASP AISVS (consulted); OWASP MCP Top 10 (consulted); NIST 800-63 (responsible); NIST 800-207A (consulted); NIST IR 8587 (responsible); ISO 24760 (responsible); EUDIW certification (responsible); 21 CFR Part 11 (responsible); FCC CPNI rules (responsible); IETF WIMSE (responsible); RFC 8693 (responsible); OAuth Txn-Tokens (consulted); MCP authorization (consulted); SPIFFE (consulted); Five Eyes agentic AI guidance (consulted) | NICE has no identity-specific work role; identity work is spread across architecture and administration. |
| `iga-owner` IGA program owner | IO-WRL-005 Systems Administration (partial); OG-WRL-012 Security Control Assessment (partial) | 15-1212 Information Security Analysts | — | No IGA-specific NICE work role. |
| `pam-owner` PAM owner | IO-WRL-005 Systems Administration (partial); PD-WRL-004 Infrastructure Support (partial) | 15-1212 Information Security Analysts; 15-1244 Network and Computer Systems Administrators (partial) | NYDFS Part 500 (responsible); NERC CIP (responsible); Swift CSCF (responsible) | No PAM-specific NICE work role. |
| `appsec` AppSec lead | DD-WRL-005 Software Security Assessment; DD-WRL-003 Secure Software Development (partial) | 15-1212 Information Security Analysts; 15-1252 Software Developers (partial) | OWASP Top 10 (responsible); OWASP DevSecOps Guideline (responsible); OWASP NHI Top 10 (consulted); OWASP GenAI Top 10 (consulted); EU CRA (responsible); FDA 524B (consulted); NIST SSDF (responsible); OWASP ASVS (responsible); OWASP AISVS (consulted); OWASP AITG (consulted); NIST AI 100-2 (consulted); NIST SSDF AI (consulted); OWASP AI Exchange (consulted); OWASP AIVSS (consulted); CSA MAESTRO (consulted) |  |
| `cloud-sec` Cloud security | DD-WRL-001 Cybersecurity Architecture; DD-WRL-004 Secure Systems Development (partial); PD-WRL-001 Defensive Cybersecurity (partial) | 15-1212 Information Security Analysts; 15-1241 Computer Network Architects (partial) | CSA CCM (responsible); NIST IR 8587 (consulted) |  |
| `data-security` Data security | PD-WRL-001 Defensive Cybersecurity (partial); OG-WRL-008 Privacy Compliance (partial); IO-WRL-002 Database Administration (partial) | 15-1212 Information Security Analysts | GDPR (responsible) |  |
| `ai-security` AI security | PD-WRL-007 Vulnerability Analysis (partial); DD-WRL-008 Technology Research and Development (partial) | 15-1212 Information Security Analysts | EU AI Act (responsible); NIST AI RMF (responsible); OWASP GenAI Top 10 (responsible); OWASP AISVS (responsible); OWASP MCP Top 10 (responsible); OWASP AITG (responsible); OWASP ACS (responsible); NIST AI 600-1 (responsible); NIST AI 100-2 (responsible); NIST SSDF AI (responsible); NIST Cyber AI Profile (responsible); OWASP AI Exchange (responsible); OWASP AIVSS (responsible); CSA AICM (responsible); CSA MAESTRO (responsible); ISO 27090 (responsible); ENISA FAICP (responsible); MCP authorization (responsible); A2A (consulted); AIUC-1 (responsible); Five Eyes agentic AI guidance (responsible); UK AI Cyber Code (responsible); ETSI EN 304 223 (responsible); EU GPAI Code (consulted) | NICE treats AI security as a competency area, not a work role. |
| `it-security` IT / corporate security | IO-WRL-006 Systems Security Analysis; PD-WRL-004 Infrastructure Support (partial) | 15-1212 Information Security Analysts | CIS Controls (responsible); NIST 800-171 (responsible) |  |
| `product-security` Product security lead | DD-WRL-003 Secure Software Development; DD-WRL-005 Software Security Assessment | 15-1212 Information Security Analysts | EU CRA (responsible); FDA 524B (responsible); UNECE R155 (responsible); UK PSTI (responsible); NIST SSDF (responsible); OWASP ASVS (responsible); NIST SSDF AI (consulted); EUDIW certification (consulted); ETSI EN 304 223 (consulted) |  |
| `platform-security` Platform security | DD-WRL-004 Secure Systems Development; DD-WRL-001 Cybersecurity Architecture (partial) | 15-1212 Information Security Analysts | SLSA (responsible); OWASP NHI Top 10 (consulted); NIST SSDF (responsible); OWASP MCP Top 10 (consulted); NIST 800-207A (responsible); NIST IR 8587 (consulted); IETF WIMSE (responsible); RFC 8693 (consulted); OAuth Txn-Tokens (responsible); SPIFFE (responsible) |  |
| `soc-lead` SOC manager | PD-WRL-001 Defensive Cybersecurity; PD-WRL-003 Incident Response (partial) | 15-1212 Information Security Analysts; 11-3021 Computer and Information Systems Managers (partial) | — |  |
| `detection-engineer` Detection engineer | PD-WRL-001 Defensive Cybersecurity | 15-1212 Information Security Analysts | — |  |
| `offensive-security` Security validation / offensive | PD-WRL-007 Vulnerability Analysis | 15-1212 Information Security Analysts | — |  |
| `grc-owner` GRC or trust lead | OG-WRL-002 Cybersecurity Policy and Planning; OG-WRL-012 Security Control Assessment; OG-WRL-013 Systems Authorization (partial) | 13-1041 Compliance Officers; 15-1212 Information Security Analysts (partial) | NIST CSF 2.0 (responsible); ISO 27001 (responsible); SOC 2 (responsible); CIS Controls (consulted); NIST 800-53 (responsible); FedRAMP (responsible); NIST 800-171 (responsible); CMMC (responsible); PCI DSS (responsible); NERC CIP (responsible); NIST AI RMF (consulted); ISO 42001 (responsible); CCPA cybersecurity audits (responsible); CSA CCM (responsible); HITRUST CSF (responsible); NIST AI 600-1 (consulted); NIST Cyber AI Profile (consulted); CSA AICM (responsible); ISO 27090 (consulted); ISO 23894 (consulted); ENISA FAICP (consulted); EUDIW certification (consulted); 21 CFR Part 11 (accountable); TX-RAMP (responsible); AIUC-1 (responsible); UK AI Cyber Code (consulted); ETSI EN 304 223 (consulted) |  |
| `soc-analyst` SOC analyst | PD-WRL-001 Defensive Cybersecurity | 15-1212 Information Security Analysts | — |  |
| `incident-response` Incident responder | PD-WRL-003 Incident Response | 15-1212 Information Security Analysts | CIRCIA (responsible) |  |
| `threat-hunter` Threat hunter | PD-WRL-001 Defensive Cybersecurity; PD-WRL-006 Threat Analysis (partial) | 15-1212 Information Security Analysts | — |  |
| `threat-intel` Threat intelligence analyst | PD-WRL-006 Threat Analysis | 15-1212 Information Security Analysts | — |  |
| `digital-forensics` Digital forensics | PD-WRL-002 Digital Forensics; IN-WRL-002 Digital Evidence Analysis (partial) | 15-1212 Information Security Analysts | — |  |
| `insider-risk` Insider risk | PD-WRL-005 Insider Threat Analysis | 15-1212 Information Security Analysts | — |  |
| `network-security` Network security | PD-WRL-004 Infrastructure Support; IO-WRL-004 Network Operations (partial) | 15-1212 Information Security Analysts; 15-1244 Network and Computer Systems Administrators (partial) | TSA security directives (responsible); NIST 800-207 (responsible); Swift CSCF (responsible) |  |
| `saas-security` SaaS security | IO-WRL-006 Systems Security Analysis (partial); PD-WRL-001 Defensive Cybersecurity (partial) | 15-1212 Information Security Analysts | — |  |
| `ot-security` OT / ICS security | DD-WRL-009 Operational Technology (OT) Cybersecurity Engineering | 15-1212 Information Security Analysts | NERC CIP (responsible); ISA/IEC 62443 (responsible); UNECE R155 (consulted); TSA security directives (responsible); AWIA 1433 (responsible) |  |
| `exposure-management` Exposure / attack-surface owner | PD-WRL-007 Vulnerability Analysis | 15-1212 Information Security Analysts | — |  |
| `cyber-recovery` Cyber recovery / resilience | PD-WRL-003 Incident Response (partial); IO-WRL-005 Systems Administration (partial) | 15-1244 Network and Computer Systems Administrators; 15-1212 Information Security Analysts (partial) | — |  |
| `supply-chain-security` Software supply-chain security | OG-WRL-017 Cybersecurity Supply Chain Risk Management | 15-1212 Information Security Analysts (partial); 13-1041 Compliance Officers (partial) | NIS2 (responsible); SLSA (consulted); UNECE R155 (consulted) |  |
| `security-awareness` Security awareness / people security | OG-WRL-005 Cybersecurity Instruction; OG-WRL-004 Cybersecurity Curriculum Development | 11-3131 Training and Development Managers (partial); 15-1212 Information Security Analysts (partial) | — |  |

## Engineering and product (6)

| Seat | NICE work roles | SOC occupations | Frameworks carried | Note |
|---|---|---|---|---|
| `platform` DevOps / platform engineering | IO-WRL-005 Systems Administration (partial); DD-WRL-004 Secure Systems Development (partial) | 15-1244 Network and Computer Systems Administrators; 15-1252 Software Developers (partial) | SLSA (responsible); OWASP DevSecOps Guideline (responsible); OWASP ACS (consulted); MCP authorization (consulted); A2A (responsible) |  |
| `ai-owner` AI platform owner | DD-WRL-008 Technology Research and Development (partial) | 15-2051 Data Scientists; 15-1252 Software Developers (partial) | EU AI Act (responsible); NIST AI RMF (responsible); ISO 42001 (responsible); OWASP GenAI Top 10 (consulted); NIST AI 600-1 (responsible); ISO 23894 (responsible); ISO 42005 (responsible); EU GPAI Code (responsible) |  |
| `engineering-manager` Engineering manager | OG-WRL-011 Secure Project Management (partial) | 11-3021 Computer and Information Systems Managers; 11-9041 Architectural and Engineering Managers (partial) | — |  |
| `security-champion` Security champion | DD-WRL-003 Secure Software Development (partial) | 15-1252 Software Developers | OWASP Top 10 (consulted); OWASP DevSecOps Guideline (consulted) | A developer with a security side role, not a separate job. |
| `developer` Software developer | DD-WRL-003 Secure Software Development (partial) | 15-1252 Software Developers; 15-1253 Software Quality Assurance Analysts and Testers (partial) | OWASP Top 10 (responsible); OWASP ASVS (consulted) |  |
| `cto` CTO / VP of engineering | OG-WRL-015 Technology Portfolio Management (partial); OG-WRL-007 Executive Cybersecurity Leadership (partial) | 11-3021 Computer and Information Systems Managers | SOC 2 (consulted); FedRAMP (consulted); NIST SSDF (accountable) |  |

## IT (3)

| Seat | NICE work roles | SOC occupations | Frameworks carried | Note |
|---|---|---|---|---|
| `cio` CIO / VP of IT | OG-WRL-015 Technology Portfolio Management (partial); OG-WRL-007 Executive Cybersecurity Leadership (partial) | 11-3021 Computer and Information Systems Managers | CJIS (accountable); OSFI B-13 (responsible) |  |
| `it-operations` IT operations / systems administrator | IO-WRL-005 Systems Administration; IO-WRL-004 Network Operations (partial); IO-WRL-007 Technical Support (partial) | 15-1244 Network and Computer Systems Administrators; 15-1232 Computer User Support Specialists (partial) | CJIS (responsible); 21 CFR Part 11 (responsible); SOX 404 (evidence); AWIA 1433 (responsible) |  |
| `help-desk-support` Help desk / support lead | IO-WRL-007 Technical Support | 15-1232 Computer User Support Specialists; 43-4051 Customer Service Representatives (partial) | FCC CPNI rules (responsible) | 15-1232 for the IT service desk; 43-4051 for customer support. |

## Legal and privacy (2)

| Seat | NICE work roles | SOC occupations | Frameworks carried | Note |
|---|---|---|---|---|
| `privacy` Privacy / DPO | OG-WRL-008 Privacy Compliance | 13-1041 Compliance Officers; 23-1011 Lawyers (partial) | HIPAA Security Rule (consulted); GDPR (accountable); EU AI Act (consulted); CCPA cybersecurity audits (accountable); OWASP AI Exchange (consulted); ISO 24760 (consulted); ISO 42005 (consulted) |  |
| `legal-counsel` Legal / general counsel | OG-WRL-006 Cybersecurity Legal Advice | 23-1011 Lawyers; 23-2011 Paralegals and Legal Assistants (partial) | SEC cyber rules (responsible); GDPR (responsible); EU AI Act (accountable); EU CRA (consulted); CIRCIA (consulted); UK Cyber Security and Resilience Bill (consulted); SEC Reg S-P (accountable); ISO 42005 (consulted); NAIC #668 (consulted); FCC CPNI rules (accountable); EU GPAI Code (accountable) |  |

## Finance and procurement (3)

| Seat | NICE work roles | SOC occupations | Frameworks carried | Note |
|---|---|---|---|---|
| `cfo` CFO / finance | — | 11-3031 Financial Managers | SOC 2 (consulted); SEC cyber rules (consulted); PCI DSS (consulted); SOX 404 (accountable) |  |
| `procurement` Procurement / vendor management | OG-WRL-017 Cybersecurity Supply Chain Risk Management (partial) | 11-3061 Purchasing Managers; 13-1023 Purchasing Agents, Except Wholesale, Retail, and Farm Products | ISA/IEC 62443 (consulted); DORA (responsible); SEC Reg S-P (consulted); CSA CCM (consulted); CSA AICM (consulted); NAIC #668 (consulted); TX-RAMP (consulted); AIUC-1 (consulted) |  |
| `finance-ops` Finance operations / accounts payable and treasury | — | 11-3031 Financial Managers; 13-2011 Accountants and Auditors (partial) | — |  |

## People (1)

| Seat | NICE work roles | SOC occupations | Frameworks carried | Note |
|---|---|---|---|---|
| `hr-people` HR / people operations | OG-WRL-003 Cybersecurity Workforce Management (partial) | 11-3121 Human Resources Managers | — |  |

## External providers (5)

| Seat | NICE work roles | SOC occupations | Frameworks carried | Note |
|---|---|---|---|---|
| `mssp-ops` MSSP / MDR operations lead | PD-WRL-001 Defensive Cybersecurity; PD-WRL-003 Incident Response (partial) | 15-1212 Information Security Analysts | UK Cyber Security and Resilience Bill (responsible) | Works for a provider, not the buying company. |
| `external-auditor` External auditor / assessor | OG-WRL-016 Technology Program Auditing (partial) | 13-2011 Accountants and Auditors | SOX 404 (evidence); Swift CSCF (evidence) |  |
| `cyber-insurance` Cyber insurance broker / underwriter | — | 13-2053 Insurance Underwriters; 41-3021 Insurance Sales Agents | — |  |
| `breach-counsel` Outside breach counsel | OG-WRL-006 Cybersecurity Legal Advice | 23-1011 Lawyers | — |  |
| `channel-partner` Reseller / solutions provider | — | 41-4011 Sales Representatives, Wholesale and Manufacturing, Technical and Scientific Products (partial) | — | Partner-side seller; no SOC code for resellers specifically. |

## NICE work roles with no seat

Mostly government or specialist work that rarely appears in a commercial buying group.

- OG-WRL-001 Communications Security (COMSEC) Management (Oversight and Governance)
- OG-WRL-009 Product Support Management (Oversight and Governance)
- OG-WRL-010 Program Management (Oversight and Governance)
- DD-WRL-006 Systems Requirements Planning (Design and Development)
- DD-WRL-007 Systems Testing and Evaluation (Design and Development)
- IN-WRL-001 Cybercrime Investigation (Investigation)
