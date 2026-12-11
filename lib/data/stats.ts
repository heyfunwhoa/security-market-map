/**
 * Key numbers from sources already in the catalog, one row per stat.
 *
 * A stat never carries its own source: it points at an existing source record, and that
 * record's excerpt must contain the figure word for word (see lib/stats.test.ts). Publisher,
 * date, link and source type (vendor marketing, news coverage, analyst) come from the source,
 * so reuse a stat with its source, not alone. Not rendered on the site yet.
 *
 * by: who produced the number; vendorRun marks research run or paid for by a security seller, so it is
 * labelled wherever it is shown.
 * Rules for adding, labelling and retiring stats: docs/market-research/key-numbers.md.
 * period: the report or data year the figure describes, as the source states it.
 */
export type Stat = {
  id: string;
  figure: string;
  measures: string;
  period: string;
  /** Year the report was published. Prep pages show a stat for PREP_STAT_MAX_AGE_YEARS after it. */
  year: number;
  /** Who produced the number. May differ from the source's publisher when the source is news coverage. */
  by: string;
  /** Research run or paid for by a company that sells security products or services. */
  vendorRun?: boolean;
  sourceId: string;
  seatIds: string[];
  categoryIds: string[];
  change?: string;
  /**
   * Claim check, per the source-verification standard. verified: the figure was read in the linked
   * source on checkedAt. partially_verified: read in other coverage of the same report, not the linked
   * source. disputed: the source contradicts it; never shown on prep pages. unverified: only the saved
   * excerpt has been checked. A URL or a passing test is not verification.
   */
  verification: { status: "verified" | "partially_verified" | "unverified" | "disputed"; checkedAt: string | null; note?: string };
};

export const stats: Stat[] = [
  // Breaches and attack paths
  { id: "stat-dbir-2025-third-party", by: "Verizon", year: 2025, figure: "30%", measures: "Breaches with third-party involvement", period: "2025 DBIR", change: "Doubled from the prior report", sourceId: "src-pain-dbir-2025", seatIds: ["procurement", "ciso", "grc-owner"], categoryIds: ["third-party-risk"], verification: { status: "partially_verified", checkedAt: "2026-12-09", note: "Read in CPO Magazine coverage of the 2025 DBIR, not the linked Verizon PDF." } },
  { id: "stat-dbir-2025-secret-remediation", by: "Verizon", year: 2025, figure: "94 days", measures: "Median time to remediate leaked secrets found in GitHub repositories", period: "2025 DBIR", sourceId: "src-pain-dbir-2025", seatIds: ["appsec", "platform-security"], categoryIds: ["secrets-detection"], verification: { status: "partially_verified", checkedAt: "2026-12-09", note: "Read in CPO Magazine coverage of the 2025 DBIR, not the linked Verizon PDF." } },
  { id: "stat-dbir-2025-human", by: "Verizon", year: 2025, figure: "60%", measures: "Breaches involving the human element, roughly", period: "2025 DBIR", sourceId: "src-pain-dbir-2025-human", seatIds: ["security-awareness", "ciso"], categoryIds: [], verification: { status: "verified", checkedAt: "2026-12-09", note: "Coverage says about 60%." } },
  { id: "stat-dbir-2025-credential-abuse", by: "Verizon", year: 2025, figure: "32%", measures: "Incidents where the human element was stolen credentials, the most common form", period: "2025 DBIR", sourceId: "src-pain-dbir-2025-human", seatIds: ["identity-security"], categoryIds: ["itdr"], verification: { status: "verified", checkedAt: "2026-12-09", note: "32% of incidents." } },
  { id: "stat-dbir-2025-edge-targets", by: "Verizon", year: 2025, figure: "22%", measures: "Vulnerability-exploitation targets that were edge and VPN devices", period: "2025 DBIR", change: "Up from 3%", sourceId: "src-pain-dbir-2025-edge", seatIds: ["network-security", "exposure-management"], categoryIds: [], verification: { status: "verified", checkedAt: "2026-12-09", note: "22% of all vulnerability exploitation incidents (HIPAA Journal coverage of the DBIR)." } },
  { id: "stat-dbir-2025-edge-remediation", by: "Verizon", year: 2025, figure: "32-day", measures: "Median time to remediate edge and VPN vulnerabilities", period: "2025 DBIR", sourceId: "src-pain-dbir-2025-edge", seatIds: ["network-security", "exposure-management", "it-security"], categoryIds: [], verification: { status: "verified", checkedAt: "2026-12-09", note: "HIPAA Journal coverage of the DBIR." } },
  { id: "stat-unit42-2026-exfil", by: "Unit 42 (Palo Alto Networks)", vendorRun: true, year: 2026, figure: "72 minutes", measures: "Time to data exfiltration in the fastest quartile of intrusions", period: "2025 intrusions (Unit 42 2026 report)", change: "Down from 285 minutes", sourceId: "src-pain-unit42-ir-2026", seatIds: ["incident-response", "soc-lead"], categoryIds: [], verification: { status: "verified", checkedAt: "2026-12-09", note: "CSA research note on Unit 42 data." } },
  { id: "stat-fbi-ic3-2025-bec", by: "FBI IC3", year: 2026, figure: "$3.05 billion", measures: "Reported business email compromise losses", period: "2025", sourceId: "src-pain-fbi-ic3-2025", seatIds: ["finance-ops", "cfo"], categoryIds: [], verification: { status: "unverified", checkedAt: null } },
  { id: "stat-sophos-2025-backups", by: "Sophos", vendorRun: true, year: 2025, figure: "54%", measures: "Ransomware victims worldwide that used backups to restore data", period: "2025", change: "Lowest share in six years", sourceId: "src-pain-sophos-ransomware-2025", seatIds: ["cyber-recovery"], categoryIds: ["cyber-recovery"], verification: { status: "verified", checkedAt: "2026-12-09", note: "Global figure; the same article gives 39% for the UK." } },
  { id: "stat-sonatype-2026-malicious-packages", by: "Sonatype", vendorRun: true, year: 2026, figure: "454,000", measures: "New malicious open source packages identified", period: "2025", sourceId: "src-pain-sonatype-sscr-2026", seatIds: ["supply-chain-security", "appsec"], categoryIds: ["sca"], verification: { status: "verified", checkedAt: "2026-12-09", note: "Article gives 454,648 new malicious packages in 2025." } },

  // Identity and access
  { id: "stat-sagiss-2026-offboarding", by: "Sagiss", vendorRun: true, year: 2026, figure: "79%", measures: "U.S. adults with at least one work account still active after their last day", period: "2026 survey", sourceId: "src-pain-sagiss-offboarding-2026", seatIds: ["iga-owner", "identity-security"], categoryIds: ["iga"], verification: { status: "verified", checkedAt: "2026-12-09" } },
  { id: "stat-datadog-2025-aws-keys", by: "Datadog", vendorRun: true, year: 2025, figure: "59%", measures: "AWS IAM users with an access key older than one year", period: "2025", sourceId: "src-pain-datadog-cloud-2025", seatIds: ["cloud-sec", "identity-security"], categoryIds: ["nhi", "ciem"], verification: { status: "verified", checkedAt: "2026-12-09" } },
  { id: "stat-microsoft-2024-permissions-used", by: "Microsoft", vendorRun: true, year: 2024, figure: "2%", measures: "Granted permissions actually used", period: "2023 customer data (2024 report)", sourceId: "src-pain-microsoft-multicloud-2024", seatIds: ["pam-owner", "identity-security", "cloud-sec"], categoryIds: ["ciem", "pam"], verification: { status: "unverified", checkedAt: null } },
  { id: "stat-csa-2025-nhi-monitoring", by: "Cloud Security Alliance for Valence Security", vendorRun: true, year: 2025, figure: "46%", measures: "Organizations that struggle to monitor non-human identities such as OAuth tokens and API keys", period: "2025", sourceId: "src-pain-csa-saas-2025", seatIds: ["saas-security", "identity-security"], categoryIds: ["nhi"], verification: { status: "verified", checkedAt: "2026-12-09" } },

  // Security operations
  { id: "stat-sans-dr-2025-false-positives", by: "SANS Institute", year: 2025, figure: "73%", measures: "Organizations naming false positives as their top detection challenge", period: "2025", sourceId: "src-pain-sans-dr-2025", seatIds: ["detection-engineer", "soc-lead", "soc-analyst"], categoryIds: ["siem"], verification: { status: "verified", checkedAt: "2026-12-09" } },
  { id: "stat-sans-soc-2025-retention", by: "SANS Institute", year: 2025, figure: "62%", measures: "SOC professionals who say their organization isn't doing enough to retain top talent", period: "2025", sourceId: "src-pain-sans-soc-2025", seatIds: ["soc-lead", "soc-analyst"], categoryIds: ["mdr"], verification: { status: "unverified", checkedAt: null } },
  { id: "stat-sans-hunt-2025-staffing", by: "SANS Institute", year: 2025, figure: "61%", measures: "Threat hunters citing skilled staffing shortages as the main barrier", period: "2025", sourceId: "src-pain-sans-hunt-2025", seatIds: ["threat-hunter"], categoryIds: [], verification: { status: "verified", checkedAt: "2026-12-09" } },
  { id: "stat-ibm-panw-2025-tools", by: "IBM IBV with Palo Alto Networks", vendorRun: true, year: 2025, figure: "83 security solutions", measures: "Average security tools an organization runs, from 29 vendors", period: "2025", sourceId: "src-pain-ibm-panw-platform-2025", seatIds: ["ciso", "cfo"], categoryIds: [], verification: { status: "verified", checkedAt: "2026-12-09" } },

  // Platform and delivery
  { id: "stat-dora-2025-platform-engineering", by: "DORA, Google Cloud", vendorRun: true, year: 2025, figure: "90%", measures: "Organizations that have adopted platform engineering", period: "2025 DORA report", sourceId: "src-pain-dora-2025-platform", seatIds: ["platform", "engineering-manager", "cto"], categoryIds: [], verification: { status: "verified", checkedAt: "2026-12-09", note: "Executive summary of the report PDF." } },

  // AppSec and testing
  { id: "stat-cobalt-pentest-resolved", by: "Cyentia Institute on Cobalt data", vendorRun: true, year: 2025, figure: "48%", measures: "Pentest findings that are ever resolved", period: "Cobalt pentest data (Cyentia analysis)", sourceId: "src-pain-cobalt-pentest-2025", seatIds: ["offensive-security", "product-security", "appsec"], categoryIds: [], verification: { status: "verified", checkedAt: "2026-12-09" } },
  { id: "stat-blackduck-2025-false-positives", by: "Black Duck", vendorRun: true, year: 2025, figure: "71%", measures: "Respondents whose teams are inundated with false positives and duplicate alerts", period: "2025", sourceId: "src-pain-blackduck-2025", seatIds: ["appsec", "developer"], categoryIds: ["aspm"], verification: { status: "verified", checkedAt: "2026-12-09" } },

  // Data, privacy and AI
  { id: "stat-thales-2026-data-location", by: "Thales", vendorRun: true, year: 2026, figure: "34%", measures: "Organizations that know where all their data resides", period: "2026", sourceId: "src-pain-thales-dtr-2026", seatIds: ["data-security"], categoryIds: ["dspm"], verification: { status: "verified", checkedAt: "2026-12-09" } },
  { id: "stat-datagrail-2024-deletions", by: "DataGrail", vendorRun: true, year: 2025, figure: "82%", measures: "Increase in data deletion requests", period: "2024", sourceId: "src-pain-datagrail-2025", seatIds: ["privacy"], categoryIds: [], verification: { status: "verified", checkedAt: "2026-12-09", note: "Year-over-year increase, per the June 2025 press release." } },
  { id: "stat-ibm-2025-ai-access-controls", by: "IBM (Ponemon research)", vendorRun: true, year: 2025, figure: "97%", measures: "Organizations with a breach of AI models or apps that lacked AI access controls", period: "2025", sourceId: "src-pain-ibm-breach-2025", seatIds: ["ai-security", "ciso"], categoryIds: ["ai-governance"], verification: { status: "verified", checkedAt: "2026-12-09", note: "97% of the 13% of organizations reporting a breach of AI models or apps." } },

  // GRC, budgets and leadership
  { id: "stat-swimlane-2025-evidence", by: "Swimlane", vendorRun: true, year: 2025, figure: "39%", measures: "Audit evidence gathering that is automated, on average", period: "2025", sourceId: "src-pain-swimlane-grc-2025", seatIds: ["grc-owner"], categoryIds: ["grc-controls"], verification: { status: "verified", checkedAt: "2026-12-09" } },
  { id: "stat-ians-2026-budget", by: "IANS Research and Artico Search", year: 2026, figure: "45%", measures: "CISOs who received a budget increase", period: "2026", change: "64% asked for one", sourceId: "src-pain-ians-budget-2026-cso", seatIds: ["ciso", "cfo"], categoryIds: [], verification: { status: "verified", checkedAt: "2026-12-09", note: "Read in CSO Online coverage. TechTarget coverage of the same report also says 45% of organizations reported no increase, which conflicts with this; CSO Online and TechTarget's later sentence both say 45% got an increase." } },
  { id: "stat-ians-2025-budget-growth", by: "IANS Research", year: 2025, figure: "4%", measures: "Average security budget growth", period: "2025", change: "Slowed from 8% in 2024", sourceId: "src-pain-ians-budget-2025", seatIds: ["ciso", "cfo"], categoryIds: [], verification: { status: "verified", checkedAt: "2026-12-09", note: "IANS press release, now at ians.com." } },
  { id: "stat-ians-2026-ciso-reporting", by: "IANS Research", year: 2026, figure: "64%", measures: "CISOs who report into IT leadership", period: "2025 survey data (2026 report)", sourceId: "src-persona-ians-ciso-2026", seatIds: ["ciso"], categoryIds: [], verification: { status: "verified", checkedAt: "2026-12-09", note: "IANS press release, now at ians.com." } },
  { id: "stat-allianz-2026-top-risk", by: "Allianz Commercial", year: 2026, figure: "42%", measures: "Risk experts naming cyber incidents a top global business risk", period: "2026", change: "Top risk for the fifth year in a row", sourceId: "src-pain-allianz-risk-barometer-2026", seatIds: ["board-audit-committee", "enterprise-risk", "ciso"], categoryIds: [], verification: { status: "verified", checkedAt: "2026-12-09" } },
  { id: "stat-iia-2026-audit-priority", by: "Internal Audit Foundation (The IIA)", year: 2026, figure: "75%", measures: "Chief audit executives naming cybersecurity a top-5 audit priority", period: "2026", sourceId: "src-pain-iia-risk-in-focus-2026-27", seatIds: ["internal-audit", "board-audit-committee"], categoryIds: [], verification: { status: "unverified", checkedAt: null } },
  { id: "stat-whistic-2025-vendor-hours", by: "Whistic", vendorRun: true, year: 2025, figure: "20 hours", measures: "Weekly hours half of companies exceed assessing vendors", period: "2025", sourceId: "src-pain-whistic-vendor-2025", seatIds: ["procurement", "grc-owner"], categoryIds: ["third-party-risk"], verification: { status: "verified", checkedAt: "2026-12-09", note: "50% of companies surveyed." } },
  { id: "stat-ponemon-2026-insider-cost", by: "Ponemon Institute", vendorRun: true, year: 2026, figure: "US$19.5M", measures: "Total average annual cost of insider security incidents", period: "2026", sourceId: "src-pain-ponemon-insider-2026", seatIds: ["insider-risk"], categoryIds: [], verification: { status: "verified", checkedAt: "2026-12-09" } },

  // AI agents
  { id: "stat-dataiku-2026-shadow-agents", by: "Dataiku (The Harris Poll)", vendorRun: true, year: 2026, figure: "81%", measures: "CIOs lacking complete oversight of AI agents created outside approved systems or formal channels", period: "July 2026 survey", change: "90% say they have complete tracking of their agents", sourceId: "src-pain-dataiku-cio-2026", seatIds: ["cio", "ai-security", "ai-owner"], categoryIds: ["ai-governance"], verification: { status: "verified", checkedAt: "2026-12-10", note: "Read in Dataiku's 24 Sep 2026 press release. Dataiku sells an AI platform with agent governance, so this is labelled vendor research." } },
  { id: "stat-dataiku-2026-agents-outpace-it", by: "Dataiku (The Harris Poll)", vendorRun: true, year: 2026, figure: "84%", measures: "CIOs who agree employees are creating AI agents and applications faster than IT can govern them", period: "July 2026 survey", sourceId: "src-pain-dataiku-cio-2026", seatIds: ["cio", "ai-owner"], categoryIds: ["ai-governance"], verification: { status: "verified", checkedAt: "2026-12-10", note: "Read in Dataiku's 24 Sep 2026 press release." } },
  { id: "stat-team8-2026-agent-pain-point", by: "Team8", year: 2026, figure: "78%", measures: "CISOs naming AI and agent security their biggest pain point", period: "2026 CISO Village Survey", change: "Twice the 39% for the second-ranked pain point", sourceId: "src-pain-team8-ciso-2026-securityweek", seatIds: ["ciso", "ai-security"], categoryIds: ["ai-governance"], verification: { status: "partially_verified", checkedAt: "2026-12-10", note: "Read in SecurityWeek coverage, not the gated Team8 report. Team8 is a venture firm that builds security companies; not labelled vendor research, pending editorial review." } },
];
