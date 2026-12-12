# Industries

Generated from `lib/data/industries.ts` by `npm run docs:industries`. Do not edit by hand.

One reference list that ICPs, frameworks, seats and accounts point to. The backbone is public: NAICS 2022 sectors (U.S. Census Bureau) and CISA's 16 critical infrastructure sectors. The groupings and the NAICS and CISA links are an editorial mapping, not an official crosswalk. Frameworks and seats are derived from each industry's ICP segments, so they are maintained in one place.

To place an account: take its NAICS code and match the longest prefix below (`industryForNaics`). NAICS 2027 is due in January 2027; re-check codes then.

| Industry | NAICS 2022 | CISA sector | ICP segments | Frameworks (via segments) | Seats a rule requires |
|---|---|---|---|---|---|
| Banking, lending and capital markets | 521, 522, 523, 525 | Financial Services | Financial services (NYDFS-regulated); Financial services (EU, DORA) | NYDFS Part 500, DORA | CISO / VP of security, Board / audit or risk committee |
| Insurance | 524 | Financial Services | Insurance (NAIC Insurance Data Security Model Law) | NAIC #668 | CISO / VP of security |
| Healthcare providers | 621, 622, 623 | Healthcare and Public Health | Healthcare (HIPAA) | HIPAA Security Rule | — |
| Pharma, biotech and medical devices | 3254, 339112, 5417 | Healthcare and Public Health, Critical Manufacturing | Life sciences and pharma (FDA 21 CFR Part 11) | 21 CFR Part 11 | — |
| Manufacturing | 31-33 | Critical Manufacturing, Chemical, Food and Agriculture | Manufacturing and industrial operations (OT) | ISA/IEC 62443 | — |
| Defense and aerospace contractors | 3364, 336992 | Defense Industrial Base | Defense industrial base (CMMC) | CMMC | — |
| Energy and utilities | 211, 2211, 2212, 486 | Energy, Nuclear Reactors, Materials, and Waste | Energy and utilities (NERC CIP) | NERC CIP, ISA/IEC 62443 | — |
| Water and wastewater | 2213 | Water and Wastewater Systems | Water and wastewater utilities (AWIA Section 1433) | AWIA 1433 | — |
| Retail and e-commerce | 44-45 | Commercial Facilities | Retail and e-commerce (PCI DSS) | PCI DSS | — |
| Software and SaaS | 5132, 518, 5415 | Information Technology | Software / SaaS company; AI-native software company | — | — |
| Telecommunications | 517 | Communications | Telecommunications carriers (FCC CPNI rules) | FCC CPNI rules | — |
| Transportation and logistics | 48-49 | Transportation Systems | Pipelines and rail (TSA security directives) | TSA security directives | — |
| Higher education | 6113 | Government Services and Facilities | Higher education (GLBA Safeguards Rule) | GLBA Safeguards Rule, NIST 800-171 | CISO / VP of security |
| State and local government | 92 | Government Services and Facilities, Emergency Services | State and local government (CJIS) | CJIS | — |
| Legal and professional services | 5411, 5412, 5416 | — | none yet | — | — |

## Frameworks that apply when a condition holds

Not every company in an industry is in scope. These links name the condition; it paraphrases the framework record's own sourced scope. Check the record before treating any of them as mandatory for an account.

| Industry | Framework | Applies when |
|---|---|---|
| Banking, lending and capital markets | Swift CSCF | Connected to the Swift network |
| Banking, lending and capital markets | OSFI B-13 | Federally regulated in Canada |
| Banking, lending and capital markets | SOX 404 | SEC registrants |
| Banking, lending and capital markets | GLBA Safeguards Rule | Non-bank lenders and other non-bank financial institutions |
| Banking, lending and capital markets | SEC Reg S-P | Broker-dealers, investment advisers, investment companies and transfer agents |
| Banking, lending and capital markets | PCI DSS | Issues, processes or stores payment card data |
| Banking, lending and capital markets | SEC cyber rules | SEC registrants |
| Insurance | OSFI B-13 | Federally regulated in Canada |
| Insurance | SOX 404 | SEC registrants |
| Insurance | NYDFS Part 500 | Licensed by NYDFS |
| Insurance | DORA | EU insurers and reinsurers |
| Insurance | SEC cyber rules | SEC registrants |
| Healthcare providers | PCI DSS | Takes card payments from patients |
| Healthcare providers | CIRCIA | Covered entities, once CISA's final rule takes effect |
| Pharma, biotech and medical devices | FDA 524B | Device makers submitting premarket applications for cyber devices |
| Pharma, biotech and medical devices | HIPAA Security Rule | Acts as a business associate handling patient data |
| Pharma, biotech and medical devices | EU AI Act | Builds or deploys AI systems used in the EU |
| Manufacturing | EU CRA | Sells products with digital elements in the EU |
| Manufacturing | UK PSTI | Sells consumer connectable products in the UK |
| Manufacturing | UNECE R155 | Vehicle makers seeking type approval |
| Manufacturing | NIST 800-171 | Holds controlled unclassified information as a defense supplier |
| Manufacturing | CMMC | Defense suppliers under DoD contracts |
| Defense and aerospace contractors | NIST 800-171 | Holds controlled unclassified information |
| Energy and utilities | TSA security directives | Critical pipelines and LNG facilities |
| Energy and utilities | CIRCIA | Covered entities, once CISA's final rule takes effect |
| Energy and utilities | NIS2 | EU energy operators |
| Water and wastewater | CIRCIA | Covered entities, once CISA's final rule takes effect |
| Water and wastewater | NIS2 | EU drinking water and wastewater operators |
| Retail and e-commerce | CCPA cybersecurity audits | Processing of Californians' data meets the risk thresholds |
| Retail and e-commerce | GDPR | Sells to people in the EU |
| Retail and e-commerce | UK PSTI | Sells consumer connectable products in the UK |
| Software and SaaS | TX-RAMP | Sells cloud services to Texas state agencies |
| Software and SaaS | SOX 404 | SEC registrants |
| Software and SaaS | SOC 2 | Customers ask for assurance over controls |
| Software and SaaS | ISO 27001 | Customers ask for a certified security program |
| Software and SaaS | FedRAMP | Sells cloud services to U.S. federal agencies |
| Software and SaaS | NIST SSDF | Customers or government buyers ask about secure development |
| Software and SaaS | EU CRA | Sells software products in the EU |
| Software and SaaS | GDPR | Processes personal data of people in the EU |
| Software and SaaS | CSA CCM | Answers cloud security questionnaires (CAIQ) |
| Software and SaaS | ISO 42001 | Builds AI and customers ask for a certified AI management system |
| Software and SaaS | EU AI Act | Provides or deploys AI systems in the EU |
| Software and SaaS | SEC cyber rules | SEC registrants |
| Telecommunications | CIRCIA | Covered entities, once CISA's final rule takes effect |
| Telecommunications | NIS2 | EU electronic communications providers |
| Telecommunications | SEC cyber rules | SEC registrants |
| Transportation and logistics | CIRCIA | Covered entities, once CISA's final rule takes effect |
| Transportation and logistics | NIS2 | EU transport operators |
| Higher education | TX-RAMP | Texas public universities buying cloud services |
| Higher education | PCI DSS | Takes card payments for tuition or services |
| Higher education | HIPAA Security Rule | Runs a health system or clinics handling patient data |
| Higher education | GDPR | Processes personal data of people in the EU |
| State and local government | TX-RAMP | Texas state agencies buying cloud services |
| State and local government | PCI DSS | Takes card payments for fees and services |
| State and local government | NIST 800-53 | Systems built to federal baselines or run for federal programs |
| Legal and professional services | SOC 2 | Clients ask for assurance over controls |
| Legal and professional services | ISO 27001 | Clients ask for a certified security program |
| Legal and professional services | GDPR | Processes personal data of people in the EU |
| Legal and professional services | HIPAA Security Rule | Acts as a business associate for healthcare clients |

## Notes

- **Banking, lending and capital markets.** Rule-heavy and examined: state, federal and EU regulators set named roles, MFA and reporting clocks. The FFIEC retired its Cybersecurity Assessment Tool on August 31, 2025; regulators point banks to NIST CSF 2.0, CISA's Cybersecurity Performance Goals, the CRI Profile and CIS Controls instead.
- **Insurance.** Regulated state by state; New York insurers fall under NYDFS Part 500 instead of the NAIC model law.
- **Healthcare providers.** HIPAA names a security official; clinical uptime and medical devices shape what can change.
- **Pharma, biotech and medical devices.** FDA rules on electronic records and device cybersecurity; Quality signs off on changes to validated systems.
- **Manufacturing.** Downtime and safety drive buying more than compliance; plant OT is often run outside IT.
- **Defense and aerospace contractors.** Contract clauses (DFARS, CMMC) decide what is mandatory; flows down to subcontractors.
- **Energy and utilities.** NERC CIP for the bulk electric system and TSA directives for pipelines; OT change windows set the pace.
- **Water and wastewater.** Many small public utilities with thin staff; operations often owns OT.
- **Retail and e-commerce.** PCI DSS is contractual through card brands and acquirers; payment pages and seasonal peaks dominate.
- **Software and SaaS.** Security is sold to customers as much as bought: SOC 2 reports and questionnaires gate revenue.
- **Telecommunications.** Carrier networks and customer data are national-security targets; customer-facing identity is regulated.
- **Transportation and logistics.** TSA security directives cover designated rail and pipeline operators; most logistics firms buy without a sector rule.
- **Higher education.** Decentralized IT and research data; schools taking federal student aid fall under the GLBA Safeguards Rule.
- **State and local government.** Procurement cycles and cooperative contracts; CJIS applies wherever criminal justice data flows.
- **Legal and professional services.** Hold client data under contract and privilege; client audits drive security. No ICP segment yet: the ABA site was offline on 2026-12-10, so Model Rule 1.6(c) is not yet verified.

## NAICS 2022 codes used below the sector level

Titles copied from the Census 2-6 digit 2022 code file, checked 2026-12-11.

| Code | Official title | Industry |
|---|---|---|
| 521 | Monetary Authorities-Central Bank | Banking, lending and capital markets |
| 522 | Credit Intermediation and Related Activities | Banking, lending and capital markets |
| 523 | Securities, Commodity Contracts, and Other Financial Investments and Related Activities | Banking, lending and capital markets |
| 525 | Funds, Trusts, and Other Financial Vehicles | Banking, lending and capital markets |
| 524 | Insurance Carriers and Related Activities | Insurance |
| 621 | Ambulatory Health Care Services | Healthcare providers |
| 622 | Hospitals | Healthcare providers |
| 623 | Nursing and Residential Care Facilities | Healthcare providers |
| 3254 | Pharmaceutical and Medicine Manufacturing | Pharma, biotech and medical devices |
| 339112 | Surgical and Medical Instrument Manufacturing | Pharma, biotech and medical devices |
| 5417 | Scientific Research and Development Services | Pharma, biotech and medical devices |
| 3364 | Aerospace Product and Parts Manufacturing | Defense and aerospace contractors |
| 336992 | Military Armored Vehicle, Tank, and Tank Component Manufacturing | Defense and aerospace contractors |
| 211 | Oil and Gas Extraction | Energy and utilities |
| 2211 | Electric Power Generation, Transmission and Distribution | Energy and utilities |
| 2212 | Natural Gas Distribution | Energy and utilities |
| 486 | Pipeline Transportation | Energy and utilities |
| 2213 | Water, Sewage and Other Systems | Water and wastewater |
| 5132 | Software Publishers | Software and SaaS |
| 518 | Computing Infrastructure Providers, Data Processing, Web Hosting, and Related Services | Software and SaaS |
| 5415 | Computer Systems Design and Related Services | Software and SaaS |
| 517 | Telecommunications | Telecommunications |
| 6113 | Colleges, Universities, and Professional Schools | Higher education |
| 5411 | Legal Services | Legal and professional services |
| 5412 | Accounting, Tax Preparation, Bookkeeping, and Payroll Services | Legal and professional services |
| 5416 | Management, Scientific, and Technical Consulting Services | Legal and professional services |

## NAICS 2022 sectors

| Code | Sector | Industries here |
|---|---|---|
| 11 | Agriculture, Forestry, Fishing and Hunting | — |
| 21 | Mining, Quarrying, and Oil and Gas Extraction | Energy and utilities |
| 22 | Utilities | Energy and utilities, Water and wastewater |
| 23 | Construction | — |
| 31-33 | Manufacturing | Pharma, biotech and medical devices, Manufacturing, Defense and aerospace contractors |
| 42 | Wholesale Trade | — |
| 44-45 | Retail Trade | Retail and e-commerce |
| 48-49 | Transportation and Warehousing | Energy and utilities, Transportation and logistics |
| 51 | Information | Software and SaaS, Telecommunications |
| 52 | Finance and Insurance | Banking, lending and capital markets, Insurance |
| 53 | Real Estate and Rental and Leasing | — |
| 54 | Professional, Scientific, and Technical Services | Pharma, biotech and medical devices, Software and SaaS, Legal and professional services |
| 55 | Management of Companies and Enterprises | — |
| 56 | Administrative and Support and Waste Management and Remediation Services | — |
| 61 | Educational Services | Higher education |
| 62 | Health Care and Social Assistance | Healthcare providers |
| 71 | Arts, Entertainment, and Recreation | — |
| 72 | Accommodation and Food Services | — |
| 81 | Other Services (except Public Administration) | — |
| 92 | Public Administration | State and local government |

## CISA critical infrastructure sectors

| Sector | Industries here |
|---|---|
| Chemical Sector | Manufacturing |
| Commercial Facilities Sector | Retail and e-commerce |
| Communications Sector | Telecommunications |
| Critical Manufacturing Sector | Pharma, biotech and medical devices, Manufacturing |
| Dams Sector | — |
| Defense Industrial Base Sector | Defense and aerospace contractors |
| Emergency Services Sector | State and local government |
| Energy Sector | Energy and utilities |
| Financial Services Sector | Banking, lending and capital markets, Insurance |
| Food and Agriculture Sector | Manufacturing |
| Government Services and Facilities Sector | Higher education, State and local government |
| Healthcare and Public Health Sector | Healthcare providers, Pharma, biotech and medical devices |
| Information Technology Sector | Software and SaaS |
| Nuclear Reactors, Materials, and Waste Sector | Energy and utilities |
| Transportation Systems Sector | Transportation and logistics |
| Water and Wastewater Systems | Water and wastewater |
