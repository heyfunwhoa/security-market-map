/**
 * Industry reference layer.
 *
 * The backbone is public: NAICS 2022 sectors (U.S. Census Bureau) and CISA's 16 critical
 * infrastructure sectors. Each `industries` entry is an editorial grouping that points to
 * NAICS codes, CISA sectors, the ICP segment overlays in company-segments.ts and the
 * industry practice entries in industry-security.ts. Frameworks and seats are derived from
 * the segments (lib/industries.ts), never copied here, so they stay in one place.
 *
 * NAICS 2027 is due on the Census site in January 2027; re-check codes then.
 */

export type NaicsSector = { code: string; title: string };

/** The 20 NAICS 2022 sectors. Titles as published by Census/BLS. */
export const naicsSectors: NaicsSector[] = [
  { code: "11", title: "Agriculture, Forestry, Fishing and Hunting" },
  { code: "21", title: "Mining, Quarrying, and Oil and Gas Extraction" },
  { code: "22", title: "Utilities" },
  { code: "23", title: "Construction" },
  { code: "31-33", title: "Manufacturing" },
  { code: "42", title: "Wholesale Trade" },
  { code: "44-45", title: "Retail Trade" },
  { code: "48-49", title: "Transportation and Warehousing" },
  { code: "51", title: "Information" },
  { code: "52", title: "Finance and Insurance" },
  { code: "53", title: "Real Estate and Rental and Leasing" },
  { code: "54", title: "Professional, Scientific, and Technical Services" },
  { code: "55", title: "Management of Companies and Enterprises" },
  { code: "56", title: "Administrative and Support and Waste Management and Remediation Services" },
  { code: "61", title: "Educational Services" },
  { code: "62", title: "Health Care and Social Assistance" },
  { code: "71", title: "Arts, Entertainment, and Recreation" },
  { code: "72", title: "Accommodation and Food Services" },
  { code: "81", title: "Other Services (except Public Administration)" },
  { code: "92", title: "Public Administration" },
];

/**
 * Official NAICS 2022 titles for every code below the sector level used in `industries`,
 * copied from the Census 2-6 digit 2022 code file (checked 2026-12-11). Sector titles are in
 * `naicsSectors`.
 */
export const naicsCodeTitles: Record<string, string> = {
  "521": "Monetary Authorities-Central Bank",
  "522": "Credit Intermediation and Related Activities",
  "523": "Securities, Commodity Contracts, and Other Financial Investments and Related Activities",
  "525": "Funds, Trusts, and Other Financial Vehicles",
  "524": "Insurance Carriers and Related Activities",
  "621": "Ambulatory Health Care Services",
  "622": "Hospitals",
  "623": "Nursing and Residential Care Facilities",
  "3254": "Pharmaceutical and Medicine Manufacturing",
  "339112": "Surgical and Medical Instrument Manufacturing",
  "5417": "Scientific Research and Development Services",
  "3364": "Aerospace Product and Parts Manufacturing",
  "336992": "Military Armored Vehicle, Tank, and Tank Component Manufacturing",
  "211": "Oil and Gas Extraction",
  "2211": "Electric Power Generation, Transmission and Distribution",
  "2212": "Natural Gas Distribution",
  "486": "Pipeline Transportation",
  "2213": "Water, Sewage and Other Systems",
  "5132": "Software Publishers",
  "518": "Computing Infrastructure Providers, Data Processing, Web Hosting, and Related Services",
  "5415": "Computer Systems Design and Related Services",
  "517": "Telecommunications",
  "6113": "Colleges, Universities, and Professional Schools",
  "5411": "Legal Services",
  "5412": "Accounting, Tax Preparation, Bookkeeping, and Payroll Services",
  "5416": "Management, Scientific, and Technical Consulting Services",
};

export type CisaSector = { id: string; name: string };

/** CISA's 16 critical infrastructure sectors, named as on cisa.gov. */
export const cisaSectors: CisaSector[] = [
  { id: "chemical", name: "Chemical Sector" },
  { id: "commercial-facilities", name: "Commercial Facilities Sector" },
  { id: "communications", name: "Communications Sector" },
  { id: "critical-manufacturing", name: "Critical Manufacturing Sector" },
  { id: "dams", name: "Dams Sector" },
  { id: "defense-industrial-base", name: "Defense Industrial Base Sector" },
  { id: "emergency-services", name: "Emergency Services Sector" },
  { id: "energy", name: "Energy Sector" },
  { id: "financial-services", name: "Financial Services Sector" },
  { id: "food-agriculture", name: "Food and Agriculture Sector" },
  { id: "government-facilities", name: "Government Services and Facilities Sector" },
  { id: "healthcare-public-health", name: "Healthcare and Public Health Sector" },
  { id: "information-technology", name: "Information Technology Sector" },
  { id: "nuclear", name: "Nuclear Reactors, Materials, and Waste Sector" },
  { id: "transportation", name: "Transportation Systems Sector" },
  { id: "water", name: "Water and Wastewater Systems" },
];

export type IndustryReference = {
  id: string;
  name: string;
  /** NAICS 2022 codes: a sector ("52", "31-33") or a 3- to 6-digit code under one. */
  naicsCodes: string[];
  cisaSectorIds: string[];
  /** ICP segment overlays (company-segments.ts) that apply within this industry. */
  segmentIds: string[];
  /**
   * Frameworks that can apply across this industry without an ICP segment, with the condition
   * that puts a company in scope. Editorial: the condition paraphrases the framework record's
   * own sourced `appliesTo`. Segment frameworks are added separately (lib/industries.ts).
   */
  frameworkLinks?: { frameworkId: string; when: string }[];
  /** Matching entry in industry-security.ts (/standards/industries), if any. */
  practiceId?: string;
  /** What makes security buying different here, in one or two sentences. Editorial. */
  note: string;
  sourceIds: string[];
};

const REF = ["src-ref-naics-2022", "src-ref-bls-naics-sectors", "src-ref-cisa-ci-sectors"];

/**
 * Editorial grouping. NAICS and CISA links are a mapping, not an official crosswalk:
 * NAICS classifies establishments by activity, CISA sectors by function to the nation.
 */
export const industries: IndustryReference[] = [
  {
    id: "banking-capital-markets",
    name: "Banking, lending and capital markets",
    naicsCodes: ["521", "522", "523", "525"],
    cisaSectorIds: ["financial-services"],
    frameworkLinks: [
      { frameworkId: "swift-cscf", when: "Connected to the Swift network" },
      { frameworkId: "osfi-b13", when: "Federally regulated in Canada" },
      { frameworkId: "sox-404", when: "SEC registrants" },
      { frameworkId: "glba-safeguards", when: "Non-bank lenders and other non-bank financial institutions" },
      { frameworkId: "sec-reg-sp", when: "Broker-dealers, investment advisers, investment companies and transfer agents" },
      { frameworkId: "pci-dss", when: "Issues, processes or stores payment card data" },
      { frameworkId: "sec-cyber-disclosure", when: "SEC registrants" },
    ],
    segmentIds: ["financial-services-ny", "financial-services-eu"],
    practiceId: "financial-services",
    note: "Rule-heavy and examined: state, federal and EU regulators set named roles, MFA and reporting clocks. The FFIEC retired its Cybersecurity Assessment Tool on August 31, 2025; regulators point banks to NIST CSF 2.0, CISA's Cybersecurity Performance Goals, the CRI Profile and CIS Controls instead.",
    sourceIds: [...REF, "src-ref-ffiec-cat-sunset"],
  },
  {
    id: "insurance",
    name: "Insurance",
    naicsCodes: ["524"],
    cisaSectorIds: ["financial-services"],
    frameworkLinks: [
      { frameworkId: "osfi-b13", when: "Federally regulated in Canada" },
      { frameworkId: "sox-404", when: "SEC registrants" },
      { frameworkId: "nydfs-500", when: "Licensed by NYDFS" },
      { frameworkId: "dora", when: "EU insurers and reinsurers" },
      { frameworkId: "sec-cyber-disclosure", when: "SEC registrants" },
    ],
    segmentIds: ["insurance-naic-668"],
    practiceId: "financial-services",
    note: "Regulated state by state; New York insurers fall under NYDFS Part 500 instead of the NAIC model law.",
    sourceIds: REF,
  },
  {
    id: "healthcare-providers",
    name: "Healthcare providers",
    naicsCodes: ["621", "622", "623"],
    cisaSectorIds: ["healthcare-public-health"],
    frameworkLinks: [
      { frameworkId: "pci-dss", when: "Takes card payments from patients" },
      { frameworkId: "circia", when: "Covered entities, once CISA's final rule takes effect" },
    ],
    segmentIds: ["healthcare-hipaa"],
    practiceId: "healthcare",
    note: "HIPAA names a security official; clinical uptime and medical devices shape what can change.",
    sourceIds: REF,
  },
  {
    id: "life-sciences",
    name: "Pharma, biotech and medical devices",
    naicsCodes: ["3254", "339112", "5417"],
    cisaSectorIds: ["healthcare-public-health", "critical-manufacturing"],
    frameworkLinks: [
      { frameworkId: "fda-524b", when: "Device makers submitting premarket applications for cyber devices" },
      { frameworkId: "hipaa-security", when: "Acts as a business associate handling patient data" },
      { frameworkId: "eu-ai-act", when: "Builds or deploys AI systems used in the EU" },
    ],
    segmentIds: ["life-sciences-gxp"],
    practiceId: "healthcare",
    note: "FDA rules on electronic records and device cybersecurity; Quality signs off on changes to validated systems.",
    sourceIds: REF,
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    naicsCodes: ["31-33"],
    cisaSectorIds: ["critical-manufacturing", "chemical", "food-agriculture"],
    frameworkLinks: [
      { frameworkId: "eu-cra", when: "Sells products with digital elements in the EU" },
      { frameworkId: "uk-psti", when: "Sells consumer connectable products in the UK" },
      { frameworkId: "unece-r155", when: "Vehicle makers seeking type approval" },
      { frameworkId: "nist-800-171", when: "Holds controlled unclassified information as a defense supplier" },
      { frameworkId: "cmmc", when: "Defense suppliers under DoD contracts" },
    ],
    segmentIds: ["manufacturing-ot"],
    practiceId: "manufacturing",
    note: "Downtime and safety drive buying more than compliance; plant OT is often run outside IT.",
    sourceIds: REF,
  },
  {
    id: "defense-aerospace",
    name: "Defense and aerospace contractors",
    naicsCodes: ["3364", "336992"],
    cisaSectorIds: ["defense-industrial-base"],
    frameworkLinks: [
      { frameworkId: "nist-800-171", when: "Holds controlled unclassified information" },
    ],
    segmentIds: ["defense-industrial-base"],
    practiceId: "public-sector",
    note: "Contract clauses (DFARS, CMMC) decide what is mandatory; flows down to subcontractors.",
    sourceIds: REF,
  },
  {
    id: "energy-utilities",
    name: "Energy and utilities",
    naicsCodes: ["211", "2211", "2212", "486"],
    cisaSectorIds: ["energy", "nuclear"],
    frameworkLinks: [
      { frameworkId: "tsa-security-directives", when: "Critical pipelines and LNG facilities" },
      { frameworkId: "circia", when: "Covered entities, once CISA's final rule takes effect" },
      { frameworkId: "nis2", when: "EU energy operators" },
    ],
    segmentIds: ["energy-utilities"],
    note: "NERC CIP for the bulk electric system and TSA directives for pipelines; OT change windows set the pace.",
    sourceIds: REF,
  },
  {
    id: "water-utilities",
    name: "Water and wastewater",
    naicsCodes: ["2213"],
    cisaSectorIds: ["water"],
    frameworkLinks: [
      { frameworkId: "circia", when: "Covered entities, once CISA's final rule takes effect" },
      { frameworkId: "nis2", when: "EU drinking water and wastewater operators" },
    ],
    segmentIds: ["water-awia-1433"],
    note: "Many small public utilities with thin staff; operations often owns OT.",
    sourceIds: REF,
  },
  {
    id: "retail-ecommerce",
    name: "Retail and e-commerce",
    naicsCodes: ["44-45"],
    cisaSectorIds: ["commercial-facilities"],
    frameworkLinks: [
      { frameworkId: "ccpa-cyber-audits", when: "Processing of Californians' data meets the risk thresholds" },
      { frameworkId: "gdpr", when: "Sells to people in the EU" },
      { frameworkId: "uk-psti", when: "Sells consumer connectable products in the UK" },
    ],
    segmentIds: ["retail-ecommerce-pci"],
    practiceId: "retail-payments",
    note: "PCI DSS is contractual through card brands and acquirers; payment pages and seasonal peaks dominate.",
    sourceIds: REF,
  },
  {
    id: "software-saas",
    name: "Software and SaaS",
    naicsCodes: ["5132", "518", "5415"],
    cisaSectorIds: ["information-technology"],
    frameworkLinks: [
      { frameworkId: "tx-ramp", when: "Sells cloud services to Texas state agencies" },
      { frameworkId: "sox-404", when: "SEC registrants" },
      { frameworkId: "soc-2", when: "Customers ask for assurance over controls" },
      { frameworkId: "iso-27001", when: "Customers ask for a certified security program" },
      { frameworkId: "fedramp", when: "Sells cloud services to U.S. federal agencies" },
      { frameworkId: "nist-ssdf", when: "Customers or government buyers ask about secure development" },
      { frameworkId: "eu-cra", when: "Sells software products in the EU" },
      { frameworkId: "gdpr", when: "Processes personal data of people in the EU" },
      { frameworkId: "csa-ccm", when: "Answers cloud security questionnaires (CAIQ)" },
      { frameworkId: "iso-42001", when: "Builds AI and customers ask for a certified AI management system" },
      { frameworkId: "eu-ai-act", when: "Provides or deploys AI systems in the EU" },
      { frameworkId: "sec-cyber-disclosure", when: "SEC registrants" },
    ],
    segmentIds: ["software-saas", "ai-native-software"],
    practiceId: "saas",
    note: "Security is sold to customers as much as bought: SOC 2 reports and questionnaires gate revenue.",
    sourceIds: REF,
  },
  {
    id: "telecom",
    name: "Telecommunications",
    naicsCodes: ["517"],
    cisaSectorIds: ["communications"],
    frameworkLinks: [
      { frameworkId: "circia", when: "Covered entities, once CISA's final rule takes effect" },
      { frameworkId: "nis2", when: "EU electronic communications providers" },
      { frameworkId: "sec-cyber-disclosure", when: "SEC registrants" },
    ],
    segmentIds: ["telecom-cpni"],
    note: "Carrier networks and customer data are national-security targets; customer-facing identity is regulated.",
    sourceIds: REF,
  },
  {
    id: "transportation-logistics",
    name: "Transportation and logistics",
    naicsCodes: ["48-49"],
    cisaSectorIds: ["transportation"],
    frameworkLinks: [
      { frameworkId: "circia", when: "Covered entities, once CISA's final rule takes effect" },
      { frameworkId: "nis2", when: "EU transport operators" },
    ],
    segmentIds: ["transportation-tsa"],
    note: "TSA security directives cover designated rail and pipeline operators; most logistics firms buy without a sector rule.",
    sourceIds: REF,
  },
  {
    id: "higher-education",
    name: "Higher education",
    naicsCodes: ["6113"],
    cisaSectorIds: ["government-facilities"],
    frameworkLinks: [
      { frameworkId: "tx-ramp", when: "Texas public universities buying cloud services" },
      { frameworkId: "pci-dss", when: "Takes card payments for tuition or services" },
      { frameworkId: "hipaa-security", when: "Runs a health system or clinics handling patient data" },
      { frameworkId: "gdpr", when: "Processes personal data of people in the EU" },
    ],
    segmentIds: ["higher-education"],
    note: "Decentralized IT and research data; schools taking federal student aid fall under the GLBA Safeguards Rule.",
    sourceIds: REF,
  },
  {
    id: "state-local-government",
    name: "State and local government",
    naicsCodes: ["92"],
    cisaSectorIds: ["government-facilities", "emergency-services"],
    frameworkLinks: [
      { frameworkId: "tx-ramp", when: "Texas state agencies buying cloud services" },
      { frameworkId: "pci-dss", when: "Takes card payments for fees and services" },
      { frameworkId: "nist-800-53", when: "Systems built to federal baselines or run for federal programs" },
    ],
    segmentIds: ["state-local-government-cjis"],
    practiceId: "public-sector",
    note: "Procurement cycles and cooperative contracts; CJIS applies wherever criminal justice data flows.",
    sourceIds: REF,
  },
  {
    id: "legal-professional-services",
    name: "Legal and professional services",
    naicsCodes: ["5411", "5412", "5416"],
    cisaSectorIds: [],
    frameworkLinks: [
      { frameworkId: "soc-2", when: "Clients ask for assurance over controls" },
      { frameworkId: "iso-27001", when: "Clients ask for a certified security program" },
      { frameworkId: "gdpr", when: "Processes personal data of people in the EU" },
      { frameworkId: "hipaa-security", when: "Acts as a business associate for healthcare clients" },
    ],
    segmentIds: [],
    note: "Hold client data under contract and privilege; client audits drive security. No ICP segment yet: the ABA site was offline on 2026-12-10, so Model Rule 1.6(c) is not yet verified.",
    sourceIds: REF,
  },
];
