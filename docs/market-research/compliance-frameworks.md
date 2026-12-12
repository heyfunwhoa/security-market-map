# Compliance frameworks — registry

Generated from `lib/data/compliance-frameworks.ts`. Run `npm run docs:frameworks` after changing it.

One record per framework, linked to seats, segments, product categories and NIST CSF 2.0 Categories. Boundaries:

- Frameworks name duties and controls, not products. A linked category addresses some controls; it never makes a vendor "compliant".
- Seat links marked **sourced** come from rule text that names the role. Every other seat link is a hypothesis to test in discovery.
- CSF 2.0 Categories are the shared control vocabulary. The framework-to-CSF links are editorial and coarse; use NIST's informative references for control-level crosswalks.
- Wording comes from primary sources. Current status and deadlines live in the Account Workshop seller reference, which changes faster.
- ISO and PCI texts are copyrighted; this registry paraphrases and cites.

## Laws and regulations (24)

### CMMC — `cmmc`

Cybersecurity Maturity Model Certification (32 CFR 170) and DFARS clauses. U.S. Department of Defense; U.S. defense industrial base.

- **Obligation:** Contractual or customer-driven
- **Applies to:** Defense contractors handling federal contract information or CUI; phased into DoD solicitations.
- **Who carries it:** GRC or trust lead (responsible); CISO / VP of security (accountable); CEO / founder (accountable: Senior official affirms compliance at small contractors)
- **CSF 2.0 Categories:** PR.AA, PR.DS, DE.CM, GV.OV
- **Product categories:** `grc-controls`, `workforce-identity`
- **ICP segments:** `defense-industrial-base`
- **Related:** `nist-800-171`
- **Sources:** [U.S. Department of Defense](https://www.govinfo.gov/content/pkg/FR-2024-10-15/html/2024-22905.htm), [U.S. Department of Defense](https://www.govinfo.gov/content/pkg/FR-2025-09-10/html/2025-17359.htm)

### SEC cyber rules — `sec-cyber-disclosure`

SEC cybersecurity disclosure rules (Form 8-K Item 1.05, Regulation S-K Item 106). U.S. Securities and Exchange Commission; U.S. public companies.

- **Obligation:** Mandatory if in scope
- **Applies to:** SEC registrants: incident disclosure within four business days of a materiality determination, plus annual risk management and governance disclosure.
- **Who carries it:** Legal / general counsel (responsible: Materiality and filings); CISO / VP of security (responsible); Board / audit or risk committee (accountable, sourced: Item 106(c)(1): disclose board oversight and the committee responsible); Communications / PR lead (consulted); CFO / finance (consulted)
- **CSF 2.0 Categories:** GV.OV, GV.RR, RS.CO
- **Product categories:** `grc-controls`, `dfir-collection`
- **ICP segments:** `us-public-company`
- **Related:** —
- **Sources:** [K&L Gates](https://www.klgates.com/thought-leadership/SEC-Adopts-Final-Rules-for-Cybersecurity-Disclosures-8-7-2023), [U.S. Government Publishing Office (eCFR)](https://www.ecfr.gov/current/title-17/chapter-II/part-229/subpart-229.100/section-229.106)

### HIPAA Security Rule — `hipaa-security`

HIPAA Security Rule (45 CFR Part 164, Subpart C). U.S. Department of Health and Human Services; United States.

- **Obligation:** Mandatory if in scope
- **Applies to:** Covered entities and business associates handling electronic protected health information.
- **Who carries it:** CISO / VP of security (accountable, sourced: Designated security official (164.308(a)(2))); Privacy / DPO (consulted); Identity security lead (responsible: Access control (164.312))
- **CSF 2.0 Categories:** GV.RR, ID.RA, PR.AA, PR.DS, RS.MA
- **Product categories:** `workforce-identity`, `data-access-governance`
- **ICP segments:** `healthcare-hipaa`
- **Related:** —
- **Sources:** [U.S. Government Publishing Office (eCFR)](https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-45?part=164&section=164.312), [Compliancy Group](https://compliancy-group.com/45-cfr-164-308/)

### GLBA Safeguards Rule — `glba-safeguards`

FTC Safeguards Rule (16 CFR Part 314, GLBA). U.S. Federal Trade Commission; United States.

- **Obligation:** Mandatory if in scope
- **Applies to:** Non-bank financial institutions, including Title IV colleges and universities.
- **Who carries it:** CISO / VP of security (accountable, sourced: Qualified Individual (314.4(a))); Internal audit / Chief Audit Executive (evidence); Identity security lead (responsible: MFA (314.4(c)(5)))
- **CSF 2.0 Categories:** GV.RR, ID.RA, PR.AA, PR.DS, GV.SC, RS.MA
- **Product categories:** `workforce-identity`, `grc-controls`
- **ICP segments:** `higher-education`
- **Related:** `nydfs-500`
- **Sources:** [U.S. Government Publishing Office (eCFR)](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-314/section-314.4), [U.S. Department of Education, Federal Student Aid](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2020-02-28/enforcement-cybersecurity-requirements-under-gramm-leach-bliley-act)

### NYDFS Part 500 — `nydfs-500`

23 NYCRR Part 500 (NYDFS Cybersecurity Regulation). New York State Department of Financial Services; New York.

- **Obligation:** Mandatory if in scope
- **Applies to:** Banks, insurers and other financial services firms licensed by NYDFS.
- **Who carries it:** CISO / VP of security (accountable, sourced: Named CISO); Board / audit or risk committee (accountable); PAM owner (responsible: Privileged access monitoring (500.7)); Identity security lead (responsible: MFA (500.12))
- **CSF 2.0 Categories:** GV.RR, GV.OV, PR.AA, DE.CM, RS.CO
- **Product categories:** `pam`, `workforce-identity`, `iga`
- **ICP segments:** `financial-services-ny`
- **Related:** `glba-safeguards`
- **Sources:** [New York State Department of Financial Services](https://www.dfs.ny.gov/cybersecurity/23-NYCRR-Part-500), [Mondaq](https://www.mondaq.com/unitedstates/security/1396442/ydfs-finalizes-amendments-to-cybersecurity-regulations)

### NERC CIP — `nerc-cip`

NERC Critical Infrastructure Protection standards. NERC (FERC-approved); North American bulk electric system.

- **Obligation:** Mandatory if in scope
- **Applies to:** Entities that own or operate bulk electric system cyber assets.
- **Who carries it:** OT / ICS security (responsible); GRC or trust lead (responsible); PAM owner (responsible: Interactive remote access (CIP-005))
- **CSF 2.0 Categories:** GV.RR, ID.AM, PR.AA, PR.IR, DE.CM
- **Product categories:** `ot-security`, `pam`, `iga`
- **ICP segments:** `energy-utilities`
- **Related:** `isa-iec-62443`
- **Sources:** [NERC](https://www.nerc.com/globalassets/standards/reliability-standards/cip/cip-003-9.pdf), [North American Electric Reliability Corporation](https://www.nerc.com/globalassets/standards/reliability-standards/cip/cip-005-7.pdf)

### DORA — `dora`

Digital Operational Resilience Act (Regulation (EU) 2022/2554). European Union; EU.

- **Obligation:** Mandatory if in scope
- **Applies to:** EU financial entities and their critical ICT third-party providers.
- **Who carries it:** Board / audit or risk committee (accountable, sourced: Management body bears ultimate responsibility (Article 5)); CISO / VP of security (responsible); Procurement / vendor management (responsible: ICT third-party register)
- **CSF 2.0 Categories:** GV.OV, GV.SC, PR.IR, RS.CO, RC.RP
- **Product categories:** `grc-controls`, `third-party-risk`, `cyber-recovery`
- **ICP segments:** `financial-services-eu`
- **Related:** `nis2`
- **Sources:** [Hannes Snellman](https://digitalhorizon.hannessnellman.com/cybersecurity-strategy/digital-operational-resilience-act-dora/chapter-ii-ict-risk-management-art-5-16/), [European Commission (EUR-Lex)](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32024R1774)

### NIS2 — `nis2`

NIS2 Directive (Directive (EU) 2022/2555). European Union (national transposition); EU member states.

- **Obligation:** Mandatory if in scope
- **Applies to:** Essential and important entities as transposed by each member state.
- **Who carries it:** Board / audit or risk committee (accountable, sourced: Management bodies approve, oversee and can be held liable (Article 20)); CISO / VP of security (responsible); Software supply-chain security (responsible: Supply chain measures (Article 21))
- **CSF 2.0 Categories:** GV.OV, GV.SC, PR.AA, RS.CO
- **Product categories:** `grc-controls`, `workforce-identity`, `third-party-risk`
- **ICP segments:** `eu-essential-important`
- **Related:** `dora`
- **Sources:** [European Union (EUR-Lex)](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32022L2555), [Springlex](https://www.springlex.eu/en/packages/nis2/nis2-directive/article-20/)

### GDPR — `gdpr`

General Data Protection Regulation (Regulation (EU) 2016/679). European Union; EU and EEA (extraterritorial).

- **Obligation:** Mandatory if in scope
- **Applies to:** Controllers and processors handling personal data of people in the EU.
- **Who carries it:** Privacy / DPO (accountable); Legal / general counsel (responsible); Data security (responsible); Chief Data Officer / data and analytics leader (consulted); Marketing leader / CMO (consulted: Consent and tracking)
- **CSF 2.0 Categories:** PR.DS, GV.PO, RS.CO
- **Product categories:** `privacy-governance`, `dspm`, `data-access-governance`
- **ICP segments:** —
- **Related:** `eu-ai-act`
- **Sources:** [European Union (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)

### EU AI Act — `eu-ai-act`

EU Artificial Intelligence Act (Regulation (EU) 2024/1689). European Union; EU (extraterritorial for providers placing AI on the EU market).

- **Obligation:** Mandatory if in scope
- **Applies to:** Providers and deployers of AI systems, with the heaviest duties for high-risk systems and general-purpose models with systemic risk.
- **Who carries it:** Legal / general counsel (accountable); AI platform owner (responsible); AI security (responsible: Robustness, cybersecurity and adversarial testing); Privacy / DPO (consulted)
- **CSF 2.0 Categories:** GV.RM, ID.RA, GV.PO
- **Product categories:** `ai-governance`, `ai-red-teaming`, `model-security`
- **ICP segments:** —
- **Related:** `nist-ai-rmf`, `iso-42001`, `gdpr`
- **Sources:** [European Parliament and Council of the EU (EUR-Lex)](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32024R1689)

### EU CRA — `eu-cra`

EU Cyber Resilience Act (Regulation (EU) 2024/2847). European Union; EU (extraterritorial for products placed on the EU market); Obligations phase in 2026–2027.

- **Obligation:** Mandatory if in scope
- **Applies to:** Manufacturers, importers and distributors of hardware and software products with digital elements sold in the EU.
- **Who carries it:** Product security lead (responsible); Head of Product / Chief Product Officer (accountable); Legal / general counsel (consulted); AppSec lead (responsible: Vulnerability handling and security updates)
- **CSF 2.0 Categories:** PR.PS, ID.RA, GV.SC, RS.CO
- **Product categories:** `product-security-program`, `vulnerability-disclosure`, `sca`
- **ICP segments:** —
- **Related:** `nist-ssdf`, `uk-psti`
- **Sources:** [European Union (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2024/2847/oj)

### CIRCIA — `circia`

Cyber Incident Reporting for Critical Infrastructure Act of 2022. U.S. Congress; CISA rulemaking; U.S. critical infrastructure; Statute 2022; reporting rule not final as of 2026-12-07.

- **Obligation:** Mandatory if in scope
- **Applies to:** Covered critical infrastructure entities, once CISA's final rule takes effect: 72-hour incident and 24-hour ransom payment reports.
- **Who carries it:** CISO / VP of security (accountable); Incident responder (responsible); Legal / general counsel (consulted)
- **CSF 2.0 Categories:** RS.CO, RS.MA
- **Product categories:** `dfir-collection`
- **ICP segments:** —
- **Related:** `sec-cyber-disclosure`, `tsa-security-directives`
- **Sources:** [Cybersecurity and Infrastructure Security Agency](https://www.cisa.gov/topics/cyber-threats-and-advisories/information-sharing/cyber-incident-reporting-critical-infrastructure-act-2022-circia)

### FDA 524B — `fda-524b`

FD&C Act section 524B (cyber devices). U.S. Food and Drug Administration; United States.

- **Obligation:** Mandatory if in scope
- **Applies to:** Medical device makers submitting premarket applications for cyber devices since March 29, 2023.
- **Who carries it:** Product security lead (responsible); Head of Product / Chief Product Officer (accountable: Premarket submission owner); AppSec lead (consulted: SBOM and vulnerability plans)
- **CSF 2.0 Categories:** PR.PS, ID.AM, ID.RA, GV.SC
- **Product categories:** `product-security-program`, `sca`, `vulnerability-disclosure`
- **ICP segments:** —
- **Related:** `eu-cra`, `hipaa-security`
- **Sources:** [U.S. Food and Drug Administration](https://www.fda.gov/medical-devices/medical-device-cybersecurity/cybersecurity-resources-medical-device-manufacturers-guidance-resources-and-faqs)

### UNECE R155 — `unece-r155`

UN Regulation No. 155 (vehicle cyber security management system). UNECE WP.29; Markets that apply UN vehicle regulations, including the EU.

- **Obligation:** Mandatory if in scope
- **Applies to:** Vehicle manufacturers seeking type approval for passenger cars, trucks and buses. Companion R156 (software updates) not yet checked here.
- **Who carries it:** Product security lead (responsible); OT / ICS security (consulted); Software supply-chain security (consulted: Supplier risks are part of the CSMS)
- **CSF 2.0 Categories:** GV.SC, ID.RA, PR.PS, DE.CM
- **Product categories:** `product-security-program`, `ot-security`
- **ICP segments:** —
- **Related:** `isa-iec-62443`
- **Sources:** [United Nations Economic Commission for Europe](https://unece.org/transport/documents/2021/03/standards/un-regulation-no-155-cyber-security-and-cyber-security)

### UK Cyber Security and Resilience Bill — `uk-csr-bill`

UK Cyber Security and Resilience (Network and Information Systems) Bill. UK Parliament; United Kingdom; Bill, not yet law as of 2026-12-07.

- **Obligation:** Mandatory if in scope
- **Applies to:** Operators already under UK NIS, plus medium and large managed service providers and data centres the bill brings into scope.
- **Who carries it:** CISO / VP of security (accountable); MSSP / MDR operations lead (responsible: MSPs become regulated); Legal / general counsel (consulted)
- **CSF 2.0 Categories:** GV.SC, RS.CO, GV.OV
- **Product categories:** `third-party-risk`, `dfir-collection`
- **ICP segments:** —
- **Related:** `nis2`
- **Sources:** [UK Government (GOV.UK)](https://www.gov.uk/government/publications/cyber-security-and-resilience-network-and-information-systems-bill-factsheets/summary-of-the-bill)

### SEC Reg S-P — `sec-reg-sp`

SEC Regulation S-P (2024 amendments). U.S. Securities and Exchange Commission; United States.

- **Obligation:** Mandatory if in scope
- **Applies to:** Broker-dealers, investment companies, registered investment advisers and transfer agents.
- **Who carries it:** CISO / VP of security (responsible); Legal / general counsel (accountable: Customer notices); Procurement / vendor management (consulted: Service provider oversight)
- **CSF 2.0 Categories:** RS.MA, RS.CO, GV.SC, PR.DS
- **Product categories:** `dfir-collection`, `third-party-risk`
- **ICP segments:** —
- **Related:** `sec-cyber-disclosure`, `glba-safeguards`
- **Sources:** [U.S. Securities and Exchange Commission](https://www.sec.gov/newsroom/press-releases/2024-58)

### CCPA cybersecurity audits — `ccpa-cyber-audits`

CCPA cybersecurity audit regulations (California). California Privacy Protection Agency; California.

- **Obligation:** Mandatory if in scope
- **Applies to:** Businesses whose processing of Californians' personal information meets the regulations' risk thresholds.
- **Who carries it:** Privacy / DPO (accountable); GRC or trust lead (responsible); Internal audit / Chief Audit Executive (evidence)
- **CSF 2.0 Categories:** GV.OV, PR.AA, PR.DS, ID.RA
- **Product categories:** `privacy-governance`, `grc-controls`
- **ICP segments:** —
- **Related:** `gdpr`
- **Sources:** [California Privacy Protection Agency](https://cppa.ca.gov/regulations/ccpa_updates.html)

### UK PSTI — `uk-psti`

UK Product Security and Telecommunications Infrastructure Act 2022 (Part 1) and 2023 regulations. UK Parliament; Department for Science, Innovation and Technology; United Kingdom.

- **Obligation:** Mandatory if in scope
- **Applies to:** Manufacturers, importers and distributors of consumer connectable products sold to UK consumers.
- **Who carries it:** Product security lead (responsible); Head of Product / Chief Product Officer (accountable)
- **CSF 2.0 Categories:** PR.AA, PR.PS
- **Product categories:** `product-security-program`, `vulnerability-disclosure`
- **ICP segments:** —
- **Related:** `eu-cra`
- **Sources:** [UK Government (GOV.UK)](https://www.gov.uk/guidance/regulations-consumer-connectable-product-security)

### 21 CFR Part 11 — `fda-part-11`

21 CFR Part 11 (electronic records and signatures). U.S. Food and Drug Administration; United States.

- **Obligation:** Mandatory if in scope
- **Applies to:** Companies that keep FDA-required records or signatures electronically, mostly pharma, biotech, device makers and labs.
- **Who carries it:** GRC or trust lead (accountable: Usually shared with Quality and computer system validation); Identity security lead (responsible: Unique IDs and access limits (11.10(d), 11.300)); IT operations / systems administrator (responsible: Audit trails and system controls (11.10(e)))
- **CSF 2.0 Categories:** PR.AA, PR.PS, PR.DS
- **Product categories:** `workforce-identity`, `iga`, `grc-controls`
- **ICP segments:** `life-sciences-gxp`
- **Related:** `fda-524b`
- **Sources:** [U.S. Government Publishing Office (eCFR)](https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-11)

### NAIC #668 — `naic-668`

NAIC Insurance Data Security Model Law (#668). National Association of Insurance Commissioners (model law; enacted state by state); United States (adopting states).

- **Obligation:** Mandatory if in scope
- **Applies to:** Insurance licensees in states that adopted it; licensees with fewer than 10 employees are exempt from the program section.
- **Who carries it:** CISO / VP of security (accountable, sourced: Person designated responsible for the information security program (Section 4C(1))); Procurement / vendor management (consulted: Third-party service provider oversight); Legal / general counsel (consulted: Notice to the insurance commissioner after a cybersecurity event)
- **CSF 2.0 Categories:** GV.RR, GV.SC, ID.RA, RS.CO
- **Product categories:** `grc-controls`, `third-party-risk`
- **ICP segments:** `insurance-naic-668`
- **Related:** `nydfs-500`, `glba-safeguards`
- **Sources:** [National Association of Insurance Commissioners](https://content.naic.org/sites/default/files/model-law-668.pdf), [National Association of Insurance Commissioners](https://content.naic.org/sites/default/files/committee_related_documents/cmte_legislative_liaison_brief_data_security_model_law.pdf)

### SOX 404 — `sox-404`

Sarbanes-Oxley Act Section 404 (internal control over financial reporting). U.S. Congress (rules by the SEC; audit standards by the PCAOB); United States.

- **Obligation:** Mandatory if in scope
- **Applies to:** SEC registrants filing annual reports. Security work shows up as IT general controls over financial systems: access, change management and operations.
- **Who carries it:** CFO / finance (accountable: Management's internal control report); Internal audit / Chief Audit Executive (responsible: Control testing); IT operations / systems administrator (evidence: IT general controls: access and change); External auditor / assessor (evidence: Auditor attestation for larger filers)
- **CSF 2.0 Categories:** GV.OV, PR.AA, PR.PS
- **Product categories:** `grc-controls`, `iga`
- **ICP segments:** `us-public-company`
- **Related:** `sec-cyber-disclosure`
- **Sources:** [Office of the Law Revision Counsel, U.S. House of Representatives](https://uscode.house.gov/us/usc/t15/s7262/)

### OSFI B-13 — `osfi-b13`

OSFI Guideline B-13: Technology and Cyber Risk Management. Office of the Superintendent of Financial Institutions (Canada); Canada.

- **Obligation:** Mandatory if in scope
- **Applies to:** Federally regulated financial institutions in Canada, including foreign bank and insurance branches; effective January 1, 2024.
- **Who carries it:** CISO / VP of security (accountable); CIO / VP of IT (responsible: Technology risk); Enterprise risk / Chief Risk Officer (consulted); Board / audit or risk committee (consulted)
- **CSF 2.0 Categories:** GV.RM, GV.SC, PR.IR, RS.MA
- **Product categories:** `grc-controls`, `cyber-recovery`
- **ICP segments:** —
- **Related:** `dora`, `nydfs-500`
- **Sources:** [Office of the Superintendent of Financial Institutions (Canada)](https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/technology-cyber-risk-management), [Office of the Superintendent of Financial Institutions (Canada)](https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/osfi-releases-final-guideline-b-13-technology-cyber-risk-management-letter-2022)

### FCC CPNI rules — `fcc-cpni`

FCC CPNI rules (47 CFR 64, Subpart U). Federal Communications Commission; United States.

- **Obligation:** Mandatory if in scope
- **Applies to:** Telecommunications carriers and interconnected VoIP providers.
- **Who carries it:** Identity security lead (responsible: Customer authentication before disclosure (64.2010)); Help desk / support lead (responsible: Care and store verification); Legal / general counsel (accountable)
- **CSF 2.0 Categories:** PR.AA, PR.DS, DE.CM
- **Product categories:** `ciam`, `workforce-identity`
- **ICP segments:** `telecom-cpni`
- **Related:** —
- **Sources:** [U.S. Government Publishing Office (eCFR)](https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-U/section-64.2010)

### AWIA 1433 — `awia-1433`

America's Water Infrastructure Act Section 1433 (42 U.S.C. 300i-2). U.S. Congress (administered by EPA); United States.

- **Obligation:** Mandatory if in scope
- **Applies to:** Community water systems; the risk and resilience assessment applies above 3,300 people served.
- **Who carries it:** COO / operations leader (accountable: Utility operations leadership); OT / ICS security (responsible); IT operations / systems administrator (responsible)
- **CSF 2.0 Categories:** ID.RA, RS.MA, RC.RP
- **Product categories:** `ot-security`, `cyber-recovery`
- **ICP segments:** `water-awia-1433`
- **Related:** —
- **Sources:** [Office of the Law Revision Counsel, U.S. House of Representatives](https://uscode.house.gov/us/usc/t42/s300i-2/)

## Government programs (7)

### NIST 800-53 — `nist-800-53`

NIST SP 800-53 Rev. 5 Security and Privacy Controls. NIST; United States federal systems (used as a control catalog elsewhere); Rev. 5, release 5.2.0.

- **Obligation:** Mandatory if in scope
- **Applies to:** Federal information systems and their providers; FedRAMP baselines build on it.
- **Who carries it:** GRC or trust lead (responsible); CISO / VP of security (accountable)
- **CSF 2.0 Categories:** GV.PO, ID.RA, PR.AA, PR.DS, PR.PS, DE.CM, RS.MA, GV.SC
- **Product categories:** `grc-controls`
- **ICP segments:** —
- **Related:** `fedramp`, `nist-800-171`, `nist-csf-2`
- **Sources:** [NIST](https://csrc.nist.gov/files/projects/Risk-Management/800-53%20Comment%20Site/SP800-53-r5.2.0-changes.pdf)

### FedRAMP — `fedramp`

Federal Risk and Authorization Management Program. GSA (FedRAMP Authorization Act, 44 U.S.C. 3607–3616); United States federal agencies.

- **Obligation:** Mandatory if in scope
- **Applies to:** Cloud products and services sold to U.S. federal agencies.
- **Who carries it:** GRC or trust lead (responsible); CTO / VP of engineering (consulted); Sales / revenue leader (consulted: Gate to public-sector deals)
- **CSF 2.0 Categories:** GV.OV, PR.AA, DE.CM, RS.MA
- **Product categories:** `grc-controls`, `customer-trust`
- **ICP segments:** —
- **Related:** `nist-800-53`
- **Sources:** [Office of the Law Revision Counsel, U.S. House of Representatives](https://uscode.house.gov/us/usc/t44/s3607/)

### NIST 800-171 — `nist-800-171`

NIST SP 800-171 Protecting Controlled Unclassified Information. NIST; United States (non-federal systems handling CUI).

- **Obligation:** Mandatory if in scope
- **Applies to:** Contractors and others holding controlled unclassified information, including colleges receiving CUI.
- **Who carries it:** GRC or trust lead (responsible); IT / corporate security (responsible); Identity security lead (responsible: Access control and MFA requirements)
- **CSF 2.0 Categories:** PR.AA, PR.DS, PR.AT, DE.CM, RS.MA
- **Product categories:** `workforce-identity`, `pam`, `grc-controls`
- **ICP segments:** `higher-education`
- **Related:** `cmmc`, `nist-800-53`
- **Sources:** [National Institute of Standards and Technology](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-171r2.pdf)

### CJIS — `cjis`

FBI CJIS Security Policy. FBI Criminal Justice Information Services Division; U.S. agencies and contractors accessing CJI.

- **Obligation:** Mandatory if in scope
- **Applies to:** State and local agencies and their contractors that access criminal justice information.
- **Who carries it:** CIO / VP of IT (accountable); Identity security lead (responsible); IT operations / systems administrator (responsible)
- **CSF 2.0 Categories:** PR.AA, PR.DS
- **Product categories:** `workforce-identity`
- **ICP segments:** `state-local-government-cjis`
- **Related:** —
- **Sources:** [National Institute of Standards and Technology](https://www.nist.gov/news-events/news/2025/09/final-publication-available-nist-ir-8523-multi-factor-authentication)

### TSA security directives — `tsa-security-directives`

TSA pipeline and rail cybersecurity security directives. Transportation Security Administration; United States.

- **Obligation:** Mandatory if in scope
- **Applies to:** Owners and operators of critical hazardous liquid and natural gas pipelines, LNG facilities, and freight and passenger rail.
- **Who carries it:** OT / ICS security (responsible); CISO / VP of security (accountable); Network security (responsible: IT/OT segmentation)
- **CSF 2.0 Categories:** PR.IR, PR.AA, DE.CM, RS.CO
- **Product categories:** `ot-security`, `microsegmentation`, `dfir-collection`
- **ICP segments:** `transportation-tsa`
- **Related:** `circia`, `nerc-cip`
- **Sources:** [Transportation Security Administration](https://www.tsa.gov/sd-and-ea)

### EUDIW certification — `enisa-eudiw-certification`

ENISA EUDI Wallet cybersecurity certification scheme (draft candidate). ENISA; European Union; Draft candidate 0.4.614 (Mar 2026).

- **Obligation:** Voluntary
- **Applies to:** Providers of European Digital Identity Wallets and related services seeking certification under the Cybersecurity Act; draft, not adopted.
- **Who carries it:** Identity security lead (responsible); GRC or trust lead (consulted); Product security lead (consulted)
- **CSF 2.0 Categories:** PR.AA, GV.PO
- **Product categories:** `ciam`
- **ICP segments:** —
- **Related:** `nist-800-63`
- **Sources:** [ENISA](https://certification.enisa.europa.eu/document/download/1ef8bf92-eaf4-42e1-8e9c-8ec5924db676_en?filename=Draft-Candidate-EUDIW-0.4.614-Clean.pdf)

### TX-RAMP — `tx-ramp`

Texas Risk and Authorization Management Program (TX-RAMP). Texas Department of Information Resources; Texas, United States.

- **Obligation:** Mandatory if in scope
- **Applies to:** Cloud services (IaaS, PaaS, SaaS) that process data for Texas state agencies; FedRAMP and ISO 27001 reports can shorten the path.
- **Who carries it:** CISO / VP of security (accountable: Vendor side: the certification package); Procurement / vendor management (consulted: Agency side: contract requires certification); GRC or trust lead (responsible)
- **CSF 2.0 Categories:** GV.SC, ID.RA, DE.CM
- **Product categories:** `grc-controls`
- **ICP segments:** —
- **Related:** `fedramp`, `iso-27001`
- **Sources:** [Texas Department of Information Resources](https://dir.texas.gov/sites/default/files/2026-02/TX-RAMP%20Program%20Manual%204.0.pdf)

## Certifiable standards (6)

### ISO 27001 — `iso-27001`

ISO/IEC 27001:2022. ISO/IEC; International; 2022.

- **Obligation:** Contractual or customer-driven
- **Applies to:** Organizations that want a certified information security management system, often because customers ask.
- **Who carries it:** GRC or trust lead (responsible); CISO / VP of security (accountable); Internal audit / Chief Audit Executive (evidence: Internal audit of the ISMS is a standard requirement; certification audit is external); Sales / revenue leader (consulted: Often driven by customer demand)
- **CSF 2.0 Categories:** GV.RM, GV.PO, GV.RR, ID.RA, ID.IM, PR.AA, PR.DS
- **Product categories:** `grc-controls`, `customer-trust`
- **ICP segments:** —
- **Related:** `soc-2`, `nist-csf-2`
- **Sources:** [International Organization for Standardization](https://www.iso.org/standard/27001)

### PCI DSS — `pci-dss`

PCI Data Security Standard. PCI Security Standards Council; International (card brands); v4.0.1.

- **Obligation:** Contractual or customer-driven
- **Applies to:** Merchants and service providers that store, process or transmit payment card data.
- **Who carries it:** GRC or trust lead (responsible); Identity security lead (responsible: Requirement 8 authentication); CFO / finance (consulted: Card brand and acquirer relationship)
- **CSF 2.0 Categories:** PR.AA, PR.DS, PR.PS, DE.CM, ID.RA
- **Product categories:** `workforce-identity`, `pam`, `client-side-web-security`
- **ICP segments:** `retail-ecommerce-pci`
- **Related:** —
- **Sources:** [PCI Security Standards Council](https://www.pcisecuritystandards.org/faqs/why-do-requirements-8-3-9-and-8-3-10-1-focus-on-passwords-passphrases-used-for-single-factor-authentication-when-multi-factor-authentication-is-required-for-all-access-into-the-cde/)

### ISA/IEC 62443 — `isa-iec-62443`

ISA/IEC 62443 series (industrial automation and control systems security). ISA / IEC; International.

- **Obligation:** Voluntary
- **Applies to:** Asset owners, integrators and suppliers of industrial automation and control systems.
- **Who carries it:** OT / ICS security (responsible); Procurement / vendor management (consulted: Supplier requirements)
- **CSF 2.0 Categories:** ID.AM, PR.PS, PR.IR, GV.SC
- **Product categories:** `ot-security`
- **ICP segments:** `energy-utilities`, `manufacturing-ot`
- **Related:** `nerc-cip`
- **Sources:** [ISA Global Cybersecurity Alliance](https://gca.isa.org/blog/isa-iec-62443-cited-in-cisa-ot-cybersecurity-guidance)

### ISO 42001 — `iso-42001`

ISO/IEC 42001:2023 AI management systems. ISO/IEC; International; 2023.

- **Obligation:** Contractual or customer-driven
- **Applies to:** Organizations that build or use AI and want a certifiable AI management system.
- **Who carries it:** GRC or trust lead (responsible); AI platform owner (responsible); Sales / revenue leader (consulted: Enterprise AI buyers may ask for it)
- **CSF 2.0 Categories:** GV.RM, GV.PO, ID.IM
- **Product categories:** `ai-governance`, `customer-trust`
- **ICP segments:** —
- **Related:** `iso-27001`, `nist-ai-rmf`
- **Sources:** [International Organization for Standardization](https://www.iso.org/standard/42001)

### HITRUST CSF — `hitrust-csf`

HITRUST CSF. HITRUST Alliance; United States (healthcare-heavy).

- **Obligation:** Contractual or customer-driven
- **Applies to:** Organizations, often healthcare vendors, asked by customers for an e1, i1 or r2 assessment or certification.
- **Who carries it:** GRC or trust lead (responsible); Sales / revenue leader (consulted: Customer-driven in healthcare deals); CISO / VP of security (accountable)
- **CSF 2.0 Categories:** GV.PO, PR.AA, PR.DS, DE.CM
- **Product categories:** `grc-controls`, `customer-trust`
- **ICP segments:** —
- **Related:** `hipaa-security`, `iso-27001`
- **Sources:** [HITRUST Alliance](https://hitrustalliance.net/hitrust-framework)

### AIUC-1 — `aiuc-1`

AIUC-1 AI agent security, safety and reliability standard. Artificial Intelligence Underwriting Company (AIUC); International; Quarterly releases.

- **Obligation:** Voluntary
- **Applies to:** Organizations certifying AI agents; certification combines an accredited audit with AIUC-run technical evaluations.
- **Who carries it:** AI security (responsible); GRC or trust lead (responsible); Procurement / vendor management (consulted: Asking AI vendors for AIUC-1 reports)
- **CSF 2.0 Categories:** GV.RM, GV.SC, ID.RA
- **Product categories:** `ai-governance`, `agentic-runtime`, `ai-red-teaming`
- **ICP segments:** —
- **Related:** `csa-aicm`, `owasp-aivss`, `iso-42001`
- **Sources:** [Artificial Intelligence Underwriting Company (AIUC)](https://standard.aiuc-1.com/standard-governance)

## Attestations (2)

### SOC 2 — `soc-2`

SOC 2 examination (AICPA Trust Services Criteria). AICPA; United States (used globally).

- **Obligation:** Contractual or customer-driven
- **Applies to:** Service organizations whose customers need assurance over their controls; performed by a CPA firm.
- **Who carries it:** GRC or trust lead (responsible); CTO / VP of engineering (consulted); Sales / revenue leader (consulted: Usually requested in enterprise deals); CFO / finance (consulted: Pays the audit firm)
- **CSF 2.0 Categories:** GV.PO, GV.OV, PR.AA, PR.DS, DE.CM, RS.MA
- **Product categories:** `grc-controls`, `customer-trust`
- **ICP segments:** —
- **Related:** `iso-27001`
- **Sources:** [AICPA & CIMA](https://www.aicpa-cima.com/resources/landing/system-and-organization-controls-soc-suite-of-services)

### Swift CSCF — `swift-cscf`

Swift Customer Security Controls Framework (CSCF). Swift; Global.

- **Obligation:** Contractual or customer-driven
- **Applies to:** Banks and other institutions connected to the Swift network; every user attests annually against the mandatory controls.
- **Who carries it:** CISO / VP of security (accountable: Annual attestation); Network security (responsible: Segmenting the Swift environment); PAM owner (responsible: Operator credentials); External auditor / assessor (evidence: Independent assessment behind the attestation)
- **CSF 2.0 Categories:** PR.AA, PR.IR, DE.CM
- **Product categories:** `pam`, `microsegmentation`
- **ICP segments:** —
- **Related:** `pci-dss`
- **Sources:** [Swift](https://www.swift.com/myswift/customer-security-programme/understand-controls)

## Voluntary frameworks (22)

### NIST CSF 2.0 — `nist-csf-2`

NIST Cybersecurity Framework 2.0. NIST; United States (used globally); 2.0 (2024).

- **Obligation:** Voluntary
- **Applies to:** Any organization; outcome-based, not a control checklist.
- **Who carries it:** CISO / VP of security (accountable); GRC or trust lead (responsible); Board / audit or risk committee (consulted: Common board reporting frame); Enterprise risk / Chief Risk Officer (consulted)
- **CSF 2.0 Categories:** GV.OC, GV.RM, GV.RR, GV.PO, GV.OV, GV.SC, ID.AM, ID.RA, ID.IM, PR.AA, PR.AT, PR.DS, PR.PS, PR.IR, DE.CM, DE.AE, RS.MA, RS.AN, RS.CO, RS.MI, RC.RP, RC.CO
- **Product categories:** `grc-controls`
- **ICP segments:** —
- **Related:** `nist-800-53`, `iso-27001`, `cis-controls`
- **Sources:** [National Institute of Standards and Technology](https://www.nist.gov/publications/nist-cybersecurity-framework-csf-20)

### NIST AI RMF — `nist-ai-rmf`

NIST AI Risk Management Framework. NIST; United States (used globally); 1.0 (2023).

- **Obligation:** Voluntary
- **Applies to:** Any organization designing, developing, deploying or using AI systems.
- **Who carries it:** AI platform owner (responsible); Enterprise risk / Chief Risk Officer (consulted); AI security (responsible); GRC or trust lead (consulted)
- **CSF 2.0 Categories:** GV.RM, ID.RA, GV.OV
- **Product categories:** `ai-governance`
- **ICP segments:** —
- **Related:** `iso-42001`, `eu-ai-act`
- **Sources:** [National Institute of Standards and Technology](https://www.nist.gov/itl/ai-risk-management-framework)

### NIST SSDF — `nist-ssdf`

NIST SP 800-218 Secure Software Development Framework. NIST; United States (used globally); 1.1 (2022).

- **Obligation:** Voluntary
- **Applies to:** Software producers, and buyers who ask suppliers about secure development.
- **Who carries it:** AppSec lead (responsible); Platform security (responsible); CTO / VP of engineering (accountable); Product security lead (responsible)
- **CSF 2.0 Categories:** PR.PS, GV.SC, ID.RA
- **Product categories:** `aspm`, `sca`, `software-supply-chain`, `secrets-detection`
- **ICP segments:** —
- **Related:** `slsa`, `owasp-devsecops`, `eu-cra`
- **Sources:** [National Institute of Standards and Technology](https://csrc.nist.gov/pubs/sp/800/218/final)

### NIST 800-207 — `nist-800-207`

NIST SP 800-207 Zero Trust Architecture. NIST; United States (used globally); 2020.

- **Obligation:** Voluntary
- **Applies to:** Any organization planning enterprise architecture without implicit trust from network location.
- **Who carries it:** Security architect (responsible); Identity security lead (responsible); Network security (responsible); CISO / VP of security (accountable)
- **CSF 2.0 Categories:** PR.AA, PR.IR, DE.CM
- **Product categories:** `workforce-identity`, `microsegmentation`
- **ICP segments:** —
- **Related:** `nist-800-53`
- **Sources:** [National Institute of Standards and Technology](https://csrc.nist.gov/pubs/sp/800/207/final)

### CSA CCM — `csa-ccm`

CSA Cloud Controls Matrix. Cloud Security Alliance; International; 4.1.

- **Obligation:** Voluntary
- **Applies to:** Cloud providers and cloud customers splitting control ownership; often used for vendor questionnaires (CAIQ).
- **Who carries it:** Cloud security (responsible); GRC or trust lead (responsible); Procurement / vendor management (consulted: Vendor questionnaires)
- **CSF 2.0 Categories:** GV.SC, PR.AA, PR.DS, PR.PS
- **Product categories:** `cspm`, `cnapp`, `customer-trust`, `third-party-risk`
- **ICP segments:** —
- **Related:** `iso-27001`, `soc-2`
- **Sources:** [Cloud Security Alliance](https://cloudsecurityalliance.org/artifacts/cloud-controls-matrix-v4-1)

### NIST 800-63 — `nist-800-63`

NIST SP 800-63-4 Digital Identity Guidelines. NIST; United States (used globally); Revision 4 (Jul 2025).

- **Obligation:** Voluntary
- **Applies to:** Systems that proof, authenticate or federate users; required for US federal systems, used as a reference elsewhere.
- **Who carries it:** Identity security lead (responsible); Security architect (consulted); CISO / VP of security (accountable)
- **CSF 2.0 Categories:** PR.AA
- **Product categories:** `workforce-identity`, `ciam`
- **ICP segments:** —
- **Related:** `nist-800-53`, `nist-800-207`
- **Sources:** [NIST](https://csrc.nist.gov/pubs/sp/800/63/4/final), [NIST](https://csrc.nist.gov/pubs/sp/800/63/b/4/final), [NIST](https://www.nist.gov/publications/nist-sp-800-63c-4digital-identity-guidelines-federation-and-assertions)

### NIST 800-207A — `nist-800-207a`

NIST SP 800-207A Zero Trust Architecture Model for Cloud-Native Applications. NIST; United States (used globally); 2023.

- **Obligation:** Voluntary
- **Applies to:** Platform teams enforcing service-identity-based access across multi-cloud and hybrid environments.
- **Who carries it:** Platform security (responsible); Security architect (responsible); Identity security lead (consulted)
- **CSF 2.0 Categories:** PR.AA, PR.IR
- **Product categories:** `wim`, `api-security`
- **ICP segments:** —
- **Related:** `nist-800-207`
- **Sources:** [NIST](https://csrc.nist.gov/pubs/sp/800/207/a/final)

### NIST IR 8587 — `nist-ir-8587`

NIST IR 8587 Protecting Tokens and Assertions from Forgery, Theft, and Misuse. NIST, with CISA; United States; Final (Sep 2026).

- **Obligation:** Voluntary
- **Applies to:** Federal agencies and cloud service providers issuing or consuming identity tokens, access tokens and assertions, including workload access.
- **Who carries it:** Identity security lead (responsible); Platform security (consulted); Cloud security (consulted)
- **CSF 2.0 Categories:** PR.AA, DE.CM
- **Product categories:** `wim`, `itdr`, `workforce-identity`
- **ICP segments:** —
- **Related:** `nist-800-63`, `nist-800-53`
- **Sources:** [NIST](https://csrc.nist.gov/news/2026/protecting-tokens-and-assertions-nist-ir-8587)

### NIST AI 600-1 — `nist-ai-600-1`

NIST AI 600-1 Generative AI Profile. NIST; United States (used globally).

- **Obligation:** Voluntary
- **Applies to:** Organizations applying the AI RMF to generative AI.
- **Who carries it:** AI platform owner (responsible); AI security (responsible); GRC or trust lead (consulted)
- **CSF 2.0 Categories:** GV.RM, ID.RA
- **Product categories:** `ai-governance`
- **ICP segments:** —
- **Related:** `nist-ai-rmf`
- **Sources:** [NIST](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf)

### NIST AI 100-2 — `nist-ai-100-2`

NIST AI 100-2 Adversarial Machine Learning Taxonomy. NIST; United States (used globally); E2025.

- **Obligation:** Voluntary
- **Applies to:** Teams naming and testing attacks on AI systems and their mitigations.
- **Who carries it:** AI security (responsible); AppSec lead (consulted)
- **CSF 2.0 Categories:** ID.RA
- **Product categories:** `model-security`, `ai-red-teaming`
- **ICP segments:** —
- **Related:** `nist-ai-rmf`
- **Sources:** [NIST](https://csrc.nist.gov/pubs/ai/100/2/e2025/final)

### NIST SSDF AI — `nist-ssdf-ai`

NIST SP 800-218A Secure Software Development Practices for Generative AI. NIST; United States (used globally); 2024.

- **Obligation:** Voluntary
- **Applies to:** Producers of generative AI and dual-use foundation models extending the SSDF.
- **Who carries it:** AI security (responsible); AppSec lead (consulted); Product security lead (consulted)
- **CSF 2.0 Categories:** PR.PS, GV.SC
- **Product categories:** `model-security`, `software-supply-chain`
- **ICP segments:** —
- **Related:** `nist-ssdf`, `nist-ai-rmf`
- **Sources:** [NIST](https://csrc.nist.gov/pubs/sp/800/218/a/final)

### NIST Cyber AI Profile — `nist-cyber-ai-profile`

NIST IR 8596 Cybersecurity Framework Profile for AI (Cyber AI Profile). NIST; United States (used globally); Preliminary draft (Dec 2025).

- **Obligation:** Voluntary
- **Applies to:** Organizations managing cybersecurity risk of AI systems and using AI in cyber defense, using CSF 2.0 outcomes.
- **Who carries it:** CISO / VP of security (accountable); AI security (responsible); GRC or trust lead (consulted)
- **CSF 2.0 Categories:** GV.RM, ID.RA, PR.PS
- **Product categories:** `ai-governance`
- **ICP segments:** —
- **Related:** `nist-csf-2`, `nist-ai-rmf`
- **Sources:** [NIST](https://csrc.nist.gov/pubs/ir/8596/iprd)

### CSA AICM — `csa-aicm`

CSA AI Controls Matrix. Cloud Security Alliance; International; 1.1 (Jun 2026).

- **Obligation:** Voluntary
- **Applies to:** Model providers, AI platform and application providers, AI customers and cloud providers assessing AI controls; AI-CAIQ supports STAR for AI.
- **Who carries it:** GRC or trust lead (responsible); AI security (responsible); Procurement / vendor management (consulted: AI-CAIQ in vendor reviews)
- **CSF 2.0 Categories:** GV.RM, GV.SC, PR.PS
- **Product categories:** `ai-governance`, `third-party-risk`
- **ICP segments:** —
- **Related:** `csa-ccm`, `iso-42001`, `nist-ai-rmf`, `eu-ai-act`
- **Sources:** [Cloud Security Alliance](https://cloudsecurityalliance.org/artifacts/ai-controls-matrix-v1-1)

### ISO 27090 — `iso-27090`

ISO/IEC 27090:2026 Addressing security threats and compromises to AI systems. ISO/IEC; International; 2026 (Edition 1).

- **Obligation:** Voluntary
- **Applies to:** Organizations of any size that develop or use AI systems and want guidance on AI-specific threats; guidance, not a certifiable standard.
- **Who carries it:** AI security (responsible); CISO / VP of security (accountable); GRC or trust lead (consulted)
- **CSF 2.0 Categories:** ID.RA, PR.PS, DE.CM
- **Product categories:** `model-security`, `ai-application-security`
- **ICP segments:** —
- **Related:** `iso-27001`, `iso-42001`
- **Sources:** [ISO/IEC](https://www.iso.org/standard/27090)

### ISO 24760 — `iso-24760`

ISO/IEC 24760 Framework for identity management. ISO/IEC; International; Part 1: 2025 (Edition 3).

- **Obligation:** Voluntary
- **Applies to:** Any system that processes identity information, for people or IT components.
- **Who carries it:** Identity security lead (responsible); Security architect (consulted); Privacy / DPO (consulted)
- **CSF 2.0 Categories:** PR.AA
- **Product categories:** `workforce-identity`, `iga`, `nhi`
- **ICP segments:** —
- **Related:** `nist-800-63`, `iso-27001`
- **Sources:** [ISO/IEC](https://www.iso.org/standard/24760-1)

### ISO 23894 — `iso-23894`

ISO/IEC 23894:2023 AI guidance on risk management. ISO/IEC; International; 2023.

- **Obligation:** Voluntary
- **Applies to:** Organizations that develop, produce, deploy or use AI and want to manage AI-specific risk.
- **Who carries it:** Enterprise risk / Chief Risk Officer (responsible); AI platform owner (responsible); GRC or trust lead (consulted)
- **CSF 2.0 Categories:** GV.RM, ID.RA
- **Product categories:** `ai-governance`
- **ICP segments:** —
- **Related:** `iso-42001`, `nist-ai-rmf`
- **Sources:** [ISO/IEC](https://www.iso.org/standard/77304.html)

### ISO 42005 — `iso-42005`

ISO/IEC 42005:2025 AI system impact assessment. ISO/IEC; International; 2025.

- **Obligation:** Voluntary
- **Applies to:** Organizations developing, providing or using AI that assess impacts on individuals, groups and society.
- **Who carries it:** AI platform owner (responsible); Privacy / DPO (consulted); Legal / general counsel (consulted)
- **CSF 2.0 Categories:** GV.RM, GV.OC
- **Product categories:** `ai-governance`
- **ICP segments:** —
- **Related:** `iso-42001`, `iso-23894`
- **Sources:** [ISO/IEC](https://www.iso.org/standard/42005)

### ENISA FAICP — `enisa-faicp`

ENISA Multilayer Framework for Good Cybersecurity Practices for AI. ENISA; European Union; 2023.

- **Obligation:** Voluntary
- **Applies to:** National competent authorities and AI stakeholders securing AI systems, operations and processes.
- **Who carries it:** AI security (responsible); GRC or trust lead (consulted)
- **CSF 2.0 Categories:** GV.RM, PR.PS
- **Product categories:** `ai-governance`
- **ICP segments:** —
- **Related:** `eu-ai-act`
- **Sources:** [ENISA](https://www.enisa.europa.eu/publications/multilayer-framework-for-good-cybersecurity-practices-for-ai)

### Five Eyes agentic AI guidance — `five-eyes-agentic-ai-guidance`

Careful Adoption of Agentic AI Services (joint guidance). NSA, ASD's ACSC, CISA, Canadian Centre for Cyber Security, NCSC-NZ, NCSC-UK; United States, Australia, Canada, New Zealand, United Kingdom; Apr 2026.

- **Obligation:** Voluntary
- **Applies to:** Developers, vendors and operators of agentic AI, with emphasis on critical infrastructure and defense.
- **Who carries it:** CISO / VP of security (accountable); AI security (responsible); Identity security lead (consulted: Privilege risk is the first risk space)
- **CSF 2.0 Categories:** GV.RM, PR.AA, DE.CM
- **Product categories:** `agentic-runtime`, `agent-identity`, `ai-governance`
- **ICP segments:** —
- **Related:** `nist-ai-rmf`, `owasp-genai-top-10`
- **Sources:** [NSA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4475134/nsa-joins-the-asds-acsc-and-others-to-release-guidance-on-agentic-artificial-in/), [CISA](https://www.cisa.gov/resources-tools/resources/careful-adoption-agentic-si-services)

### UK AI Cyber Code — `uk-ai-cyber-code`

UK AI Cyber Security Code of Practice. UK Department for Science, Innovation and Technology; United Kingdom; Jan 2025.

- **Obligation:** Voluntary
- **Applies to:** Developers, system operators and other stakeholders in the AI supply chain.
- **Who carries it:** AI security (responsible); GRC or trust lead (consulted)
- **CSF 2.0 Categories:** GV.RM, PR.PS
- **Product categories:** `ai-governance`
- **ICP segments:** —
- **Related:** `etsi-en-304-223`
- **Sources:** [UK Department for Science, Innovation and Technology](https://www.gov.uk/government/publications/ai-cyber-security-code-of-practice)

### ETSI EN 304 223 — `etsi-en-304-223`

ETSI EN 304 223 Baseline Cyber Security Requirements for AI Models and Systems. ETSI; European Standard (used globally); V2.1.1 (Dec 2025).

- **Obligation:** Voluntary
- **Applies to:** Vendors, integrators and operators across the AI supply chain for deployed AI systems, including generative AI.
- **Who carries it:** AI security (responsible); Product security lead (consulted); GRC or trust lead (consulted)
- **CSF 2.0 Categories:** GV.RM, PR.PS, ID.RA
- **Product categories:** `ai-governance`, `model-security`
- **ICP segments:** —
- **Related:** `uk-ai-cyber-code`, `eu-ai-act`
- **Sources:** [ETSI](https://www.etsi.org/newsroom/press-releases/2627-etsi-releases-world-leading-standard-for-securing-ai/)

### EU GPAI Code — `eu-gpai-code`

EU General-Purpose AI Code of Practice. European Commission (AI Office); European Union; Jul 2025.

- **Obligation:** Voluntary
- **Applies to:** Providers of general-purpose AI models; the Safety and Security chapter only for models with systemic risk.
- **Who carries it:** Legal / general counsel (accountable); AI platform owner (responsible); AI security (consulted)
- **CSF 2.0 Categories:** GV.OC, GV.RM
- **Product categories:** `ai-governance`
- **ICP segments:** —
- **Related:** `eu-ai-act`
- **Sources:** [European Commission](https://digital-strategy.ec.europa.eu/en/policies/contents-code-gpai)

## Practice frameworks (20)

### CIS Controls — `cis-controls`

CIS Critical Security Controls. Center for Internet Security; International.

- **Obligation:** Voluntary
- **Applies to:** Any organization wanting a prioritized control set.
- **Who carries it:** IT / corporate security (responsible); GRC or trust lead (consulted)
- **CSF 2.0 Categories:** ID.AM, PR.AA, PR.PS, DE.CM, RS.MA
- **Product categories:** `grc-controls`, `security-asset-management`, `endpoint-security`
- **ICP segments:** —
- **Related:** `nist-csf-2`
- **Sources:** [Center for Internet Security](https://www.cisecurity.org/controls)

### SLSA — `slsa`

Supply-chain Levels for Software Artifacts. OpenSSF; International.

- **Obligation:** Voluntary
- **Applies to:** Software producers and consumers judging build and provenance integrity.
- **Who carries it:** Platform security (responsible); Software supply-chain security (consulted); DevOps / platform engineering (responsible)
- **CSF 2.0 Categories:** GV.SC, PR.PS
- **Product categories:** `software-supply-chain`
- **ICP segments:** —
- **Related:** —
- **Sources:** [OpenSSF](https://openssf.org/projects/slsa/)

### OWASP Top 10 — `owasp-top-10`

OWASP Top 10. OWASP Foundation; International; 2025.

- **Obligation:** Voluntary
- **Applies to:** Teams building web applications; often cited in customer and PCI requirements.
- **Who carries it:** AppSec lead (responsible); Software developer (responsible); Security champion (consulted)
- **CSF 2.0 Categories:** PR.PS, ID.RA
- **Product categories:** `sast`, `dast`, `aspm`
- **ICP segments:** —
- **Related:** `owasp-devsecops`
- **Sources:** [OWASP](https://raw.githubusercontent.com/OWASP/Top10/master/2025/docs/en/0x03_2025-Establishing_a_Modern_Application_Security_Program.md)

### OWASP DevSecOps Guideline — `owasp-devsecops`

OWASP DevSecOps Guideline. OWASP Foundation; International.

- **Obligation:** Voluntary
- **Applies to:** Teams building security into delivery pipelines.
- **Who carries it:** AppSec lead (responsible); DevOps / platform engineering (responsible); Security champion (consulted)
- **CSF 2.0 Categories:** PR.PS, GV.SC
- **Product categories:** `aspm`, `secrets-detection`, `iac-security`
- **ICP segments:** —
- **Related:** `owasp-top-10`, `slsa`
- **Sources:** [OWASP](https://owasp.github.io/DevSecOpsGuideline/1-People/1-1-Shape-the-team/1-1-2-Roles-and-Responsibilities/)

### OWASP NHI Top 10 — `owasp-nhi-top-10`

OWASP Non-Human Identities Top 10. OWASP Foundation; International; 2025.

- **Obligation:** Voluntary
- **Applies to:** Teams managing service accounts, API keys, tokens and other machine identities.
- **Who carries it:** Identity security lead (responsible); Platform security (consulted); AppSec lead (consulted)
- **CSF 2.0 Categories:** PR.AA, ID.AM
- **Product categories:** `secrets-management`, `secrets-detection`
- **ICP segments:** —
- **Related:** `owasp-top-10`
- **Sources:** [OWASP](https://owasp.github.io/www-project-non-human-identities-top-10/2025/table-of-contents/)

### OWASP GenAI Top 10 — `owasp-genai-top-10`

OWASP GenAI Security Project Top 10 lists (LLM Applications and Agentic Applications). OWASP GenAI Security Project; International; 2026.

- **Obligation:** Voluntary
- **Applies to:** Teams building or securing LLM applications and AI agents.
- **Who carries it:** AI security (responsible); AI platform owner (consulted); AppSec lead (consulted)
- **CSF 2.0 Categories:** PR.PS, ID.RA
- **Product categories:** `ai-red-teaming`, `model-security`
- **ICP segments:** —
- **Related:** `owasp-top-10`, `nist-ai-rmf`
- **Sources:** [OWASP GenAI Security Project](https://genai.owasp.org/2026/09/01/owasp-genai-security-project-unveils-2026-top-10-for-llm-applications-new-agent-control-standard-and-sponsors-as-community-tops-30000-members/), [OWASP](https://raw.githubusercontent.com/GenAI-Security-Project/GenAI-LLM-Top10/main/2026/final/LLM01_PromptInjection.md)

### OWASP ASVS — `owasp-asvs`

OWASP Application Security Verification Standard. OWASP Foundation; International; 5.0.0 (May 2025).

- **Obligation:** Voluntary
- **Applies to:** Teams specifying or verifying web application and API security, including authentication, authorization and OAuth/OIDC.
- **Who carries it:** AppSec lead (responsible); Product security lead (responsible); Identity security lead (consulted); Software developer (consulted)
- **CSF 2.0 Categories:** PR.AA, PR.PS
- **Product categories:** `api-security`, `ciam`, `workforce-identity`
- **ICP segments:** —
- **Related:** `owasp-top-10`, `nist-800-63`
- **Sources:** [OWASP](https://github.com/OWASP/ASVS/blob/v5.0.0/5.0/en/0x17-V8-Authorization.md), [OWASP](https://raw.githubusercontent.com/OWASP/ASVS/v5.0.0/5.0/en/0x19-V10-OAuth-and-OIDC.md)

### OWASP AISVS — `owasp-aisvs`

OWASP Artificial Intelligence Security Verification Standard. OWASP Foundation; International; 1.01.

- **Obligation:** Voluntary
- **Applies to:** Teams specifying or verifying security requirements for AI systems, including agent orchestration and MCP.
- **Who carries it:** AI security (responsible); AppSec lead (consulted); Identity security lead (consulted)
- **CSF 2.0 Categories:** PR.AA, PR.PS
- **Product categories:** `agent-identity`, `agentic-runtime`, `mcp-security`
- **ICP segments:** —
- **Related:** `owasp-asvs`, `owasp-genai-top-10`
- **Sources:** [OWASP](https://raw.githubusercontent.com/OWASP/AISVS/main/1.01/en/0x10-C09-Orchestration-and-Agentic-Action.md), [OWASP](https://raw.githubusercontent.com/OWASP/AISVS/main/1.01/en/0x10-C10-MCP-Security.md)

### OWASP MCP Top 10 — `owasp-mcp-top-10`

OWASP MCP Top 10. OWASP Foundation; International; Beta (IDs :2025).

- **Obligation:** Voluntary
- **Applies to:** Teams building, hosting or governing Model Context Protocol servers and the agents that call them.
- **Who carries it:** AI security (responsible); Platform security (consulted); Identity security lead (consulted)
- **CSF 2.0 Categories:** PR.AA, ID.AM
- **Product categories:** `mcp-security`
- **ICP segments:** —
- **Related:** `owasp-genai-top-10`, `owasp-nhi-top-10`
- **Sources:** [OWASP](https://owasp.org/projects/mcp-top-10)

### OWASP AITG — `owasp-ai-testing-guide`

OWASP AI Testing Guide. OWASP Foundation; International; 1 (Nov 2025).

- **Obligation:** Voluntary
- **Applies to:** Testers and AI teams assessing AI systems across the application, model, infrastructure and data layers.
- **Who carries it:** AI security (responsible); AppSec lead (consulted)
- **CSF 2.0 Categories:** ID.RA, ID.IM
- **Product categories:** `ai-red-teaming`
- **ICP segments:** —
- **Related:** `owasp-genai-top-10`, `nist-ai-100-2`
- **Sources:** [OWASP](https://owasp.org/projects/ai-testing-guide)

### OWASP ACS — `owasp-acs`

OWASP GenAI Security Project Agent Control Standard. OWASP GenAI Security Project; International; Spec 0.1.0, release 0.1.6.

- **Obligation:** Voluntary
- **Applies to:** Agent platform builders exposing runtime hooks so a separate guardian can allow, deny or modify agent actions.
- **Who carries it:** AI security (responsible); DevOps / platform engineering (consulted)
- **CSF 2.0 Categories:** PR.PS, DE.CM
- **Product categories:** `agentic-runtime`, `agent-observability`
- **ICP segments:** —
- **Related:** `owasp-genai-top-10`
- **Sources:** [OWASP](https://owasp-genai-acs.org/docs/acs/)

### OWASP AI Exchange — `owasp-ai-exchange`

OWASP AI Exchange. OWASP Foundation; International; Living document.

- **Obligation:** Voluntary
- **Applies to:** Anyone securing AI or data-centric systems, including agentic AI; feeds ISO/IEC 27090 and the EU AI Act standards.
- **Who carries it:** AI security (responsible); AppSec lead (consulted); Privacy / DPO (consulted)
- **CSF 2.0 Categories:** ID.RA, PR.PS
- **Product categories:** `model-security`, `ai-application-security`, `agentic-runtime`
- **ICP segments:** —
- **Related:** `iso-27090`, `eu-ai-act`, `owasp-aisvs`
- **Sources:** [OWASP](https://owaspai.org/docs/ai_security_overview/)

### OWASP AIVSS — `owasp-aivss`

OWASP AI Vulnerability Scoring System. OWASP Foundation; International; 0.8 (1.0 release candidate).

- **Obligation:** Voluntary
- **Applies to:** Teams scoring and prioritizing vulnerabilities in agentic AI systems.
- **Who carries it:** AI security (responsible); AppSec lead (consulted); Enterprise risk / Chief Risk Officer (consulted)
- **CSF 2.0 Categories:** ID.RA
- **Product categories:** `agentic-runtime`, `agent-identity`, `ai-red-teaming`
- **ICP segments:** —
- **Related:** `owasp-genai-top-10`, `csa-maestro`, `nist-ai-rmf`
- **Sources:** [OWASP](https://aivss.owasp.org/assets/publications/AIVSS%20Scoring%20System%20For%20OWASP%20Agentic%20AI%20Core%20Security%20Risks%20v0.8.pdf)

### CSA MAESTRO — `csa-maestro`

CSA MAESTRO Agentic AI Threat Modeling Framework. Cloud Security Alliance; International; 2025.

- **Obligation:** Voluntary
- **Applies to:** Security engineers and AI teams threat modeling agentic and multi-agent systems.
- **Who carries it:** Security architect (responsible); AI security (responsible); AppSec lead (consulted)
- **CSF 2.0 Categories:** ID.RA
- **Product categories:** `threat-modeling`, `agentic-runtime`
- **ICP segments:** —
- **Related:** `owasp-aivss`, `owasp-genai-top-10`
- **Sources:** [Cloud Security Alliance](https://cloudsecurityalliance.org/blog/2025/02/06/agentic-ai-threat-modeling-framework-maestro)

### IETF WIMSE — `ietf-wimse`

IETF Workload Identity in Multi System Environments (WIMSE). IETF WIMSE working group; International; Internet-Drafts (architecture -09, AIMS -01).

- **Obligation:** Voluntary
- **Applies to:** Protocol work for workload identity and security context across systems, including AI agents as delegated workloads.
- **Who carries it:** Platform security (responsible); Identity security lead (responsible); Security architect (consulted)
- **CSF 2.0 Categories:** PR.AA
- **Product categories:** `wim`, `agent-identity`
- **ICP segments:** —
- **Related:** `spiffe`, `oauth-token-exchange`
- **Sources:** [IETF](https://datatracker.ietf.org/doc/html/draft-ietf-wimse-arch-09), [IETF](https://datatracker.ietf.org/doc/draft-ietf-wimse-aims/)

### RFC 8693 — `oauth-token-exchange`

OAuth 2.0 Token Exchange (RFC 8693). IETF; International; RFC 8693 (Jan 2020).

- **Obligation:** Voluntary
- **Applies to:** Authorization servers and services exchanging tokens for delegation, impersonation or down-scoped access.
- **Who carries it:** Identity security lead (responsible); Platform security (consulted)
- **CSF 2.0 Categories:** PR.AA
- **Product categories:** `wim`, `workforce-identity`
- **ICP segments:** —
- **Related:** `oauth-transaction-tokens`
- **Sources:** [IETF](https://www.rfc-editor.org/rfc/rfc8693)

### OAuth Txn-Tokens — `oauth-transaction-tokens`

OAuth Transaction Tokens. IETF OAuth working group; International; Draft -11 (WG consensus, Jul 2026).

- **Obligation:** Voluntary
- **Applies to:** Services propagating user identity, workload identity and authorization context through internal call chains.
- **Who carries it:** Platform security (responsible); Identity security lead (consulted)
- **CSF 2.0 Categories:** PR.AA
- **Product categories:** `wim`, `api-security`
- **ICP segments:** —
- **Related:** `oauth-token-exchange`, `ietf-wimse`
- **Sources:** [IETF](https://datatracker.ietf.org/doc/draft-ietf-oauth-transaction-tokens/)

### MCP authorization — `mcp-authorization`

Model Context Protocol authorization specification. Model Context Protocol project; International; Spec revision 2026-07-28.

- **Obligation:** Voluntary
- **Applies to:** MCP clients, servers and authorization servers using HTTP transports.
- **Who carries it:** AI security (responsible); Identity security lead (consulted); DevOps / platform engineering (consulted)
- **CSF 2.0 Categories:** PR.AA
- **Product categories:** `mcp-security`, `agent-identity`
- **ICP segments:** —
- **Related:** `owasp-mcp-top-10`, `oauth-token-exchange`
- **Sources:** [Model Context Protocol](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization)

### SPIFFE — `spiffe`

SPIFFE (Secure Production Identity Framework for Everyone). SPIFFE project (CNCF); International; Stable specifications.

- **Obligation:** Voluntary
- **Applies to:** Platforms issuing and verifying short-lived workload identity documents (SVIDs).
- **Who carries it:** Platform security (responsible); Identity security lead (consulted)
- **CSF 2.0 Categories:** PR.AA
- **Product categories:** `wim`, `nhi`
- **ICP segments:** —
- **Related:** `ietf-wimse`, `nist-800-207a`
- **Sources:** [SPIFFE](https://spiffe.io/docs/latest/spiffe-about/overview/)

### A2A — `a2a-protocol`

Agent2Agent (A2A) Protocol. The Linux Foundation; International; 1.0.0.

- **Obligation:** Voluntary
- **Applies to:** Builders of agents that discover and call other agents across frameworks and vendors.
- **Who carries it:** AI security (consulted); DevOps / platform engineering (responsible)
- **CSF 2.0 Categories:** PR.AA, PR.PS
- **Product categories:** `agentic-runtime`, `agent-identity`
- **ICP segments:** —
- **Related:** `mcp-authorization`
- **Sources:** [The Linux Foundation](https://a2a-protocol.org/latest/specification/)

## CSF 2.0 Categories by framework count

| CSF Category | Frameworks |
|---|---|
| GV.OC Organizational Context | ISO 42005, EU GPAI Code |
| GV.RM Risk Management Strategy | ISO 27001, EU AI Act, NIST AI RMF, ISO 42001, NIST AI 600-1, NIST Cyber AI Profile, CSA AICM, ISO 23894, ISO 42005, ENISA FAICP, OSFI B-13, AIUC-1, Five Eyes agentic AI guidance, UK AI Cyber Code, ETSI EN 304 223, EU GPAI Code |
| GV.RR Roles, Responsibilities, and Authorities | ISO 27001, SEC cyber rules, HIPAA Security Rule, GLBA Safeguards Rule, NYDFS Part 500, NERC CIP, NAIC #668 |
| GV.PO Policy | ISO 27001, SOC 2, NIST 800-53, GDPR, EU AI Act, ISO 42001, HITRUST CSF, EUDIW certification |
| GV.OV Oversight | SOC 2, FedRAMP, CMMC, SEC cyber rules, NYDFS Part 500, DORA, NIS2, NIST AI RMF, UK Cyber Security and Resilience Bill, CCPA cybersecurity audits, SOX 404 |
| GV.SC Cybersecurity Supply Chain Risk Management | NIST 800-53, GLBA Safeguards Rule, ISA/IEC 62443, DORA, NIS2, SLSA, OWASP DevSecOps Guideline, EU CRA, FDA 524B, UNECE R155, UK Cyber Security and Resilience Bill, SEC Reg S-P, NIST SSDF, CSA CCM, NIST SSDF AI, CSA AICM, NAIC #668, TX-RAMP, OSFI B-13, AIUC-1 |
| ID.AM Asset Management | CIS Controls, NERC CIP, ISA/IEC 62443, OWASP NHI Top 10, FDA 524B, OWASP MCP Top 10 |
| ID.RA Risk Assessment | ISO 27001, NIST 800-53, PCI DSS, HIPAA Security Rule, GLBA Safeguards Rule, EU AI Act, NIST AI RMF, OWASP Top 10, OWASP GenAI Top 10, EU CRA, FDA 524B, UNECE R155, CCPA cybersecurity audits, NIST SSDF, OWASP AITG, NIST AI 600-1, NIST AI 100-2, NIST Cyber AI Profile, OWASP AI Exchange, OWASP AIVSS, CSA MAESTRO, ISO 27090, ISO 23894, NAIC #668, TX-RAMP, AWIA 1433, AIUC-1, ETSI EN 304 223 |
| ID.IM Improvement | ISO 27001, ISO 42001, OWASP AITG |
| PR.AA Identity Management, Authentication, and Access Control | ISO 27001, SOC 2, CIS Controls, NIST 800-53, FedRAMP, NIST 800-171, CMMC, CJIS, PCI DSS, HIPAA Security Rule, GLBA Safeguards Rule, NYDFS Part 500, NERC CIP, NIS2, OWASP NHI Top 10, CCPA cybersecurity audits, TSA security directives, UK PSTI, NIST 800-207, CSA CCM, HITRUST CSF, OWASP ASVS, OWASP AISVS, OWASP MCP Top 10, NIST 800-63, NIST 800-207A, NIST IR 8587, ISO 24760, EUDIW certification, 21 CFR Part 11, SOX 404, Swift CSCF, FCC CPNI rules, IETF WIMSE, RFC 8693, OAuth Txn-Tokens, MCP authorization, SPIFFE, A2A, Five Eyes agentic AI guidance |
| PR.AT Awareness and Training | NIST 800-171 |
| PR.DS Data Security | ISO 27001, SOC 2, NIST 800-53, NIST 800-171, CMMC, CJIS, PCI DSS, HIPAA Security Rule, GLBA Safeguards Rule, GDPR, SEC Reg S-P, CCPA cybersecurity audits, CSA CCM, HITRUST CSF, 21 CFR Part 11, FCC CPNI rules |
| PR.PS Platform Security | CIS Controls, NIST 800-53, PCI DSS, ISA/IEC 62443, SLSA, OWASP Top 10, OWASP DevSecOps Guideline, OWASP GenAI Top 10, EU CRA, FDA 524B, UNECE R155, UK PSTI, NIST SSDF, CSA CCM, OWASP ASVS, OWASP AISVS, OWASP ACS, NIST SSDF AI, NIST Cyber AI Profile, OWASP AI Exchange, CSA AICM, ISO 27090, ENISA FAICP, 21 CFR Part 11, SOX 404, A2A, UK AI Cyber Code, ETSI EN 304 223 |
| PR.IR Technology Infrastructure Resilience | NERC CIP, ISA/IEC 62443, DORA, TSA security directives, NIST 800-207, NIST 800-207A, Swift CSCF, OSFI B-13 |
| DE.CM Continuous Monitoring | SOC 2, CIS Controls, NIST 800-53, FedRAMP, NIST 800-171, CMMC, PCI DSS, NYDFS Part 500, NERC CIP, UNECE R155, TSA security directives, NIST 800-207, HITRUST CSF, OWASP ACS, NIST IR 8587, ISO 27090, TX-RAMP, Swift CSCF, FCC CPNI rules, Five Eyes agentic AI guidance |
| DE.AE Adverse Event Analysis | — |
| RS.MA Incident Management | SOC 2, CIS Controls, NIST 800-53, FedRAMP, NIST 800-171, HIPAA Security Rule, GLBA Safeguards Rule, CIRCIA, SEC Reg S-P, OSFI B-13, AWIA 1433 |
| RS.AN Incident Analysis | — |
| RS.CO Incident Response Reporting and Communication | SEC cyber rules, NYDFS Part 500, DORA, NIS2, GDPR, EU CRA, CIRCIA, UK Cyber Security and Resilience Bill, SEC Reg S-P, TSA security directives, NAIC #668 |
| RS.MI Incident Mitigation | — |
| RC.RP Incident Recovery Plan Execution | DORA, AWIA 1433 |
| RC.CO Incident Recovery Communication | — |
