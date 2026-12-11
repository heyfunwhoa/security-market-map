/**
 * Crosswalk from Stack Atlas seats to two public taxonomies:
 *
 * - NICE Framework Components v2.2.0 (NIST SP 800-181r1): cybersecurity work roles. NICE says work roles
 *   are groupings of work, not jobs, so a seat can map to several roles or none.
 * - 2018 Standard Occupational Classification (OMB/BLS): every paid occupation, used here for non-security
 *   seats and as a second anchor for security seats.
 *
 * Codes and titles were read from the publishers on 2026-12-06. The seat-to-code mapping is editorial
 * (ours, not NIST's or BLS's): "primary" means the role or occupation covers most of the seat's work,
 * "partial" means it covers part of it. A seat with no entry in a taxonomy has no reasonable match there.
 */

export const NICE_SOURCE_ID = "src-ref-nice-components-v220";
export const SOC_SOURCE_ID = "src-ref-bls-soc-2018";

export type NiceCategory = "OG" | "DD" | "IO" | "PD" | "IN";

export const niceCategories: Record<NiceCategory, string> = {
  OG: "Oversight and Governance",
  DD: "Design and Development",
  IO: "Implementation and Operation",
  PD: "Protection and Defense",
  IN: "Investigation",
};

/** All 42 work roles in NICE Framework Components v2.2.0. */
export const niceWorkRoles: { id: string; title: string }[] = [
  { id: "OG-WRL-001", title: "Communications Security (COMSEC) Management" },
  { id: "OG-WRL-002", title: "Cybersecurity Policy and Planning" },
  { id: "OG-WRL-003", title: "Cybersecurity Workforce Management" },
  { id: "OG-WRL-004", title: "Cybersecurity Curriculum Development" },
  { id: "OG-WRL-005", title: "Cybersecurity Instruction" },
  { id: "OG-WRL-006", title: "Cybersecurity Legal Advice" },
  { id: "OG-WRL-007", title: "Executive Cybersecurity Leadership" },
  { id: "OG-WRL-008", title: "Privacy Compliance" },
  { id: "OG-WRL-009", title: "Product Support Management" },
  { id: "OG-WRL-010", title: "Program Management" },
  { id: "OG-WRL-011", title: "Secure Project Management" },
  { id: "OG-WRL-012", title: "Security Control Assessment" },
  { id: "OG-WRL-013", title: "Systems Authorization" },
  { id: "OG-WRL-014", title: "Systems Security Management" },
  { id: "OG-WRL-015", title: "Technology Portfolio Management" },
  { id: "OG-WRL-016", title: "Technology Program Auditing" },
  { id: "OG-WRL-017", title: "Cybersecurity Supply Chain Risk Management" },
  { id: "DD-WRL-001", title: "Cybersecurity Architecture" },
  { id: "DD-WRL-002", title: "Enterprise Architecture" },
  { id: "DD-WRL-003", title: "Secure Software Development" },
  { id: "DD-WRL-004", title: "Secure Systems Development" },
  { id: "DD-WRL-005", title: "Software Security Assessment" },
  { id: "DD-WRL-006", title: "Systems Requirements Planning" },
  { id: "DD-WRL-007", title: "Systems Testing and Evaluation" },
  { id: "DD-WRL-008", title: "Technology Research and Development" },
  { id: "DD-WRL-009", title: "Operational Technology (OT) Cybersecurity Engineering" },
  { id: "IO-WRL-001", title: "Data Analysis" },
  { id: "IO-WRL-002", title: "Database Administration" },
  { id: "IO-WRL-003", title: "Knowledge Management" },
  { id: "IO-WRL-004", title: "Network Operations" },
  { id: "IO-WRL-005", title: "Systems Administration" },
  { id: "IO-WRL-006", title: "Systems Security Analysis" },
  { id: "IO-WRL-007", title: "Technical Support" },
  { id: "PD-WRL-001", title: "Defensive Cybersecurity" },
  { id: "PD-WRL-002", title: "Digital Forensics" },
  { id: "PD-WRL-003", title: "Incident Response" },
  { id: "PD-WRL-004", title: "Infrastructure Support" },
  { id: "PD-WRL-005", title: "Insider Threat Analysis" },
  { id: "PD-WRL-006", title: "Threat Analysis" },
  { id: "PD-WRL-007", title: "Vulnerability Analysis" },
  { id: "IN-WRL-001", title: "Cybercrime Investigation" },
  { id: "IN-WRL-002", title: "Digital Evidence Analysis" },
];

/** 2018 SOC detailed occupations used in the crosswalk (subset). */
export const socOccupations: { code: string; title: string }[] = [
  { code: "11-1011", title: "Chief Executives" },
  { code: "11-1021", title: "General and Operations Managers" },
  { code: "11-2021", title: "Marketing Managers" },
  { code: "11-2022", title: "Sales Managers" },
  { code: "11-2032", title: "Public Relations Managers" },
  { code: "11-3021", title: "Computer and Information Systems Managers" },
  { code: "11-3031", title: "Financial Managers" },
  { code: "11-3051", title: "Industrial Production Managers" },
  { code: "11-3061", title: "Purchasing Managers" },
  { code: "11-3121", title: "Human Resources Managers" },
  { code: "11-3131", title: "Training and Development Managers" },
  { code: "11-9041", title: "Architectural and Engineering Managers" },
  { code: "13-1023", title: "Purchasing Agents, Except Wholesale, Retail, and Farm Products" },
  { code: "13-1041", title: "Compliance Officers" },
  { code: "13-2011", title: "Accountants and Auditors" },
  { code: "13-2053", title: "Insurance Underwriters" },
  { code: "13-2054", title: "Financial Risk Specialists" },
  { code: "15-1211", title: "Computer Systems Analysts" },
  { code: "15-1212", title: "Information Security Analysts" },
  { code: "15-1232", title: "Computer User Support Specialists" },
  { code: "15-1241", title: "Computer Network Architects" },
  { code: "15-1242", title: "Database Administrators" },
  { code: "15-1244", title: "Network and Computer Systems Administrators" },
  { code: "15-1252", title: "Software Developers" },
  { code: "15-1253", title: "Software Quality Assurance Analysts and Testers" },
  { code: "15-1299", title: "Computer Occupations, All Other" },
  { code: "15-2051", title: "Data Scientists" },
  { code: "23-1011", title: "Lawyers" },
  { code: "23-2011", title: "Paralegals and Legal Assistants" },
  { code: "41-3021", title: "Insurance Sales Agents" },
  { code: "41-4011", title: "Sales Representatives, Wholesale and Manufacturing, Technical and Scientific Products" },
  { code: "43-4051", title: "Customer Service Representatives" },
];

export type CrosswalkFit = "primary" | "partial";
export type CrosswalkLink = { id: string; fit: CrosswalkFit };

export type SeatCrosswalk = {
  nice: CrosswalkLink[];
  soc: CrosswalkLink[];
  note?: string;
};

const p = (id: string): CrosswalkLink => ({ id, fit: "primary" });
const pt = (id: string): CrosswalkLink => ({ id, fit: "partial" });

export const seatCrosswalk: Record<string, SeatCrosswalk> = {
  // Security leadership and governance
  ciso: { nice: [p("OG-WRL-007"), pt("OG-WRL-002"), pt("OG-WRL-014")], soc: [p("11-3021")] },
  "security-architect": { nice: [p("DD-WRL-001"), pt("DD-WRL-002")], soc: [p("15-1212"), pt("15-1241")] },
  "grc-owner": { nice: [p("OG-WRL-002"), p("OG-WRL-012"), pt("OG-WRL-013")], soc: [p("13-1041"), pt("15-1212")] },
  privacy: { nice: [p("OG-WRL-008")], soc: [p("13-1041"), pt("23-1011")] },
  "security-awareness": { nice: [p("OG-WRL-005"), p("OG-WRL-004")], soc: [pt("11-3131"), pt("15-1212")] },
  "supply-chain-security": { nice: [p("OG-WRL-017")], soc: [pt("15-1212"), pt("13-1041")] },
  // Build: application, product and platform security
  appsec: { nice: [p("DD-WRL-005"), pt("DD-WRL-003")], soc: [p("15-1212"), pt("15-1252")] },
  "product-security": { nice: [p("DD-WRL-003"), p("DD-WRL-005")], soc: [p("15-1212")] },
  "platform-security": { nice: [p("DD-WRL-004"), pt("DD-WRL-001")], soc: [p("15-1212")] },
  "security-champion": { nice: [pt("DD-WRL-003")], soc: [p("15-1252")], note: "A developer with a security side role, not a separate job." },
  // Protect: identity, cloud, data, network, SaaS, OT, IT security
  "identity-security": {
    nice: [pt("DD-WRL-001"), pt("IO-WRL-005")],
    soc: [p("15-1212"), pt("15-1244")],
    note: "NICE has no identity-specific work role; identity work is spread across architecture and administration.",
  },
  "iga-owner": { nice: [pt("IO-WRL-005"), pt("OG-WRL-012")], soc: [p("15-1212")], note: "No IGA-specific NICE work role." },
  "pam-owner": { nice: [pt("IO-WRL-005"), pt("PD-WRL-004")], soc: [p("15-1212"), pt("15-1244")], note: "No PAM-specific NICE work role." },
  "cloud-sec": { nice: [p("DD-WRL-001"), pt("DD-WRL-004"), pt("PD-WRL-001")], soc: [p("15-1212"), pt("15-1241")] },
  "data-security": { nice: [pt("PD-WRL-001"), pt("OG-WRL-008"), pt("IO-WRL-002")], soc: [p("15-1212")] },
  "network-security": { nice: [p("PD-WRL-004"), pt("IO-WRL-004")], soc: [p("15-1212"), pt("15-1244")] },
  "saas-security": { nice: [pt("IO-WRL-006"), pt("PD-WRL-001")], soc: [p("15-1212")] },
  "ot-security": { nice: [p("DD-WRL-009")], soc: [p("15-1212")] },
  "it-security": { nice: [p("IO-WRL-006"), pt("PD-WRL-004")], soc: [p("15-1212")] },
  // Detect and respond
  "soc-lead": { nice: [p("PD-WRL-001"), pt("PD-WRL-003")], soc: [p("15-1212"), pt("11-3021")] },
  "detection-engineer": { nice: [p("PD-WRL-001")], soc: [p("15-1212")] },
  "soc-analyst": { nice: [p("PD-WRL-001")], soc: [p("15-1212")] },
  "incident-response": { nice: [p("PD-WRL-003")], soc: [p("15-1212")] },
  "threat-hunter": { nice: [p("PD-WRL-001"), pt("PD-WRL-006")], soc: [p("15-1212")] },
  "threat-intel": { nice: [p("PD-WRL-006")], soc: [p("15-1212")] },
  "digital-forensics": { nice: [p("PD-WRL-002"), pt("IN-WRL-002")], soc: [p("15-1212")] },
  "insider-risk": { nice: [p("PD-WRL-005")], soc: [p("15-1212")] },
  // Validate and recover
  "offensive-security": { nice: [p("PD-WRL-007")], soc: [p("15-1212")] },
  "exposure-management": { nice: [p("PD-WRL-007")], soc: [p("15-1212")] },
  "cyber-recovery": { nice: [pt("PD-WRL-003"), pt("IO-WRL-005")], soc: [p("15-1244"), pt("15-1212")] },
  "mssp-ops": { nice: [p("PD-WRL-001"), pt("PD-WRL-003")], soc: [p("15-1212")], note: "Works for a provider, not the buying company." },
  // Engineering and AI
  platform: { nice: [pt("IO-WRL-005"), pt("DD-WRL-004")], soc: [p("15-1244"), pt("15-1252")] },
  developer: { nice: [pt("DD-WRL-003")], soc: [p("15-1252"), pt("15-1253")] },
  "engineering-manager": { nice: [pt("OG-WRL-011")], soc: [p("11-3021"), pt("11-9041")] },
  cto: { nice: [pt("OG-WRL-015"), pt("OG-WRL-007")], soc: [p("11-3021")] },
  "ai-owner": { nice: [pt("DD-WRL-008")], soc: [p("15-2051"), pt("15-1252")] },
  "ai-security": {
    nice: [pt("PD-WRL-007"), pt("DD-WRL-008")],
    soc: [p("15-1212")],
    note: "NICE treats AI security as a competency area, not a work role.",
  },
  // IT and business seats
  "ceo-founder": { nice: [], soc: [p("11-1011")] },
  cio: { nice: [pt("OG-WRL-015"), pt("OG-WRL-007")], soc: [p("11-3021")] },
  "it-operations": { nice: [p("IO-WRL-005"), pt("IO-WRL-004"), pt("IO-WRL-007")], soc: [p("15-1244"), pt("15-1232")] },
  "help-desk-support": { nice: [p("IO-WRL-007")], soc: [p("15-1232"), pt("43-4051")], note: "15-1232 for the IT service desk; 43-4051 for customer support." },
  cfo: { nice: [], soc: [p("11-3031")] },
  "finance-ops": { nice: [], soc: [p("11-3031"), pt("13-2011")] },
  procurement: { nice: [pt("OG-WRL-017")], soc: [p("11-3061"), p("13-1023")] },
  "legal-counsel": { nice: [p("OG-WRL-006")], soc: [p("23-1011"), pt("23-2011")] },
  "board-audit-committee": { nice: [], soc: [], note: "Directors are a governance body, not an SOC occupation." },
  "internal-audit": { nice: [p("OG-WRL-016")], soc: [p("13-2011")] },
  "enterprise-risk": { nice: [], soc: [pt("13-2054"), pt("11-1021")], note: "SOC has no chief risk officer occupation; 13-2054 covers financial risk analysts." },
  "head-of-product": { nice: [], soc: [], note: "SOC has no product manager occupation; left unmapped rather than guessed." },
  "revenue-leader": { nice: [], soc: [p("11-2022")] },
  "marketing-leader": { nice: [], soc: [p("11-2021")] },
  communications: { nice: [], soc: [p("11-2032")] },
  "coo-operations": { nice: [], soc: [p("11-1021"), pt("11-3051")] },
  "external-auditor": { nice: [pt("OG-WRL-016")], soc: [p("13-2011")] },
  "cyber-insurance": { nice: [], soc: [p("13-2053"), p("41-3021")] },
  "breach-counsel": { nice: [p("OG-WRL-006")], soc: [p("23-1011")] },
  "channel-partner": { nice: [], soc: [pt("41-4011")], note: "Partner-side seller; no SOC code for resellers specifically." },
  "chief-data-officer": { nice: [pt("IO-WRL-001"), pt("IO-WRL-003")], soc: [pt("15-2051"), pt("11-3021")], note: "No single SOC occupation for data leaders." },
  "hr-people": { nice: [pt("OG-WRL-003")], soc: [p("11-3121")] },
};
