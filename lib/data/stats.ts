/**
 * Key numbers from sources already in the catalog, one row per stat.
 *
 * A stat never carries its own source: it points at an existing source record, and that
 * record's excerpt must contain the figure word for word (see lib/stats.test.ts). Publisher,
 * date, link and source type (vendor marketing, news coverage, analyst) come from the source,
 * so reuse a stat with its source, not alone. Not rendered on the site yet.
 *
 * period: the report or data year the figure describes, as the source states it.
 */
export type Stat = {
  id: string;
  figure: string;
  measures: string;
  period: string;
  sourceId: string;
  seatIds: string[];
  categoryIds: string[];
  change?: string;
};

export const stats: Stat[] = [
  // Breaches and attack paths
  { id: "stat-dbir-2025-third-party", figure: "30%", measures: "Breaches with third-party involvement", period: "2025 DBIR", change: "Doubled from the prior report", sourceId: "src-pain-dbir-2025", seatIds: ["procurement", "ciso", "grc-owner"], categoryIds: ["third-party-risk"] },
  { id: "stat-dbir-2025-secret-remediation", figure: "94 days", measures: "Median time to remediate leaked secrets found in GitHub repositories", period: "2025 DBIR", sourceId: "src-pain-dbir-2025", seatIds: ["appsec", "platform-security"], categoryIds: ["secrets-detection"] },
  { id: "stat-dbir-2025-human", figure: "60%", measures: "Breaches involving the human element", period: "2025 DBIR", sourceId: "src-pain-dbir-2025-human", seatIds: ["security-awareness", "ciso"], categoryIds: [] },
  { id: "stat-dbir-2025-credential-abuse", figure: "32%", measures: "Human-element breaches where the form was credential abuse", period: "2025 DBIR", sourceId: "src-pain-dbir-2025-human", seatIds: ["identity-security"], categoryIds: ["itdr"] },
  { id: "stat-dbir-2025-edge-targets", figure: "22%", measures: "Vulnerability-exploitation targets that were edge and VPN devices", period: "2025 DBIR", change: "Up from 3%", sourceId: "src-pain-dbir-2025-edge", seatIds: ["network-security", "exposure-management"], categoryIds: [] },
  { id: "stat-dbir-2025-edge-remediation", figure: "32-day", measures: "Median time to remediate edge and VPN vulnerabilities", period: "2025 DBIR", sourceId: "src-pain-dbir-2025-edge", seatIds: ["network-security", "exposure-management", "it-security"], categoryIds: [] },
  { id: "stat-unit42-2026-exfil", figure: "72 minutes", measures: "Time to data exfiltration in the fastest quartile of intrusions", period: "2025 intrusions (Unit 42 2026 report)", change: "Down from 285 minutes", sourceId: "src-pain-unit42-ir-2026", seatIds: ["incident-response", "soc-lead"], categoryIds: [] },
  { id: "stat-fbi-ic3-2025-bec", figure: "$3.05 billion", measures: "Reported business email compromise losses", period: "2025", sourceId: "src-pain-fbi-ic3-2025", seatIds: ["finance-ops", "cfo"], categoryIds: [] },
  { id: "stat-sophos-2025-backups", figure: "54%", measures: "Ransomware victims that used backups to restore data", period: "2025", change: "Lowest share in six years", sourceId: "src-pain-sophos-ransomware-2025", seatIds: ["cyber-recovery"], categoryIds: ["cyber-recovery"] },
  { id: "stat-sonatype-2026-malicious-packages", figure: "454,000", measures: "New malicious open source packages identified", period: "2025", sourceId: "src-pain-sonatype-sscr-2026", seatIds: ["supply-chain-security", "appsec"], categoryIds: ["sca"] },

  // Identity and access
  { id: "stat-sagiss-2026-offboarding", figure: "79%", measures: "U.S. adults with at least one work account still active after their last day", period: "2026 survey", sourceId: "src-pain-sagiss-offboarding-2026", seatIds: ["iga-owner", "identity-security"], categoryIds: ["iga"] },
  { id: "stat-datadog-2025-aws-keys", figure: "59%", measures: "AWS IAM users with an access key older than one year", period: "2025", sourceId: "src-pain-datadog-cloud-2025", seatIds: ["cloud-sec", "identity-security"], categoryIds: ["nhi", "ciem"] },
  { id: "stat-microsoft-2024-permissions-used", figure: "2%", measures: "Granted permissions actually used", period: "2023 customer data (2024 report)", sourceId: "src-pain-microsoft-multicloud-2024", seatIds: ["pam-owner", "identity-security", "cloud-sec"], categoryIds: ["ciem", "pam"] },
  { id: "stat-csa-2025-nhi-monitoring", figure: "46%", measures: "Organizations that struggle to monitor non-human identities such as OAuth tokens and API keys", period: "2025", sourceId: "src-pain-csa-saas-2025", seatIds: ["saas-security", "identity-security"], categoryIds: ["nhi"] },

  // Security operations
  { id: "stat-sans-dr-2025-false-positives", figure: "73%", measures: "Organizations naming false positives as their top detection challenge", period: "2025", sourceId: "src-pain-sans-dr-2025", seatIds: ["detection-engineer", "soc-lead", "soc-analyst"], categoryIds: ["siem"] },
  { id: "stat-sans-soc-2025-retention", figure: "62%", measures: "SOC professionals who say their organization isn't doing enough to retain top talent", period: "2025", sourceId: "src-pain-sans-soc-2025", seatIds: ["soc-lead", "soc-analyst"], categoryIds: ["mdr"] },
  { id: "stat-sans-hunt-2025-staffing", figure: "61%", measures: "Threat hunters citing skilled staffing shortages as the main barrier", period: "2025", sourceId: "src-pain-sans-hunt-2025", seatIds: ["threat-hunter"], categoryIds: [] },
  { id: "stat-ibm-panw-2025-tools", figure: "83 security solutions", measures: "Average security tools an organization runs, from 29 vendors", period: "2025", sourceId: "src-pain-ibm-panw-platform-2025", seatIds: ["ciso", "cfo"], categoryIds: [] },

  // AppSec and testing
  { id: "stat-cobalt-pentest-resolved", figure: "48%", measures: "Pentest findings that are ever resolved", period: "Cobalt pentest data (Cyentia analysis)", sourceId: "src-pain-cobalt-pentest-2025", seatIds: ["offensive-security", "product-security", "appsec"], categoryIds: [] },
  { id: "stat-blackduck-2025-false-positives", figure: "71%", measures: "Respondents whose teams are inundated with false positives and duplicate alerts", period: "2025", sourceId: "src-pain-blackduck-2025", seatIds: ["appsec", "developer"], categoryIds: ["aspm"] },

  // Data, privacy and AI
  { id: "stat-thales-2026-data-location", figure: "34%", measures: "Organizations that know where all their data resides", period: "2026", sourceId: "src-pain-thales-dtr-2026", seatIds: ["data-security"], categoryIds: ["dspm"] },
  { id: "stat-datagrail-2024-deletions", figure: "82%", measures: "Increase in data deletion requests", period: "2024", sourceId: "src-pain-datagrail-2025", seatIds: ["privacy"], categoryIds: [] },
  { id: "stat-ibm-2025-ai-access-controls", figure: "97%", measures: "Organizations with an AI model or app breach that lacked AI access controls", period: "2025", sourceId: "src-pain-ibm-breach-2025", seatIds: ["ai-security", "ciso"], categoryIds: ["ai-governance"] },

  // GRC, budgets and leadership
  { id: "stat-swimlane-2025-evidence", figure: "39%", measures: "Audit evidence gathering that is automated, on average", period: "2025", sourceId: "src-pain-swimlane-grc-2025", seatIds: ["grc-owner"], categoryIds: ["grc-controls"] },
  { id: "stat-ians-2026-budget", figure: "45%", measures: "CISOs whose budgets increased", period: "2026", sourceId: "src-pain-ians-budget-2026", seatIds: ["ciso", "cfo"], categoryIds: [] },
  { id: "stat-ians-2025-budget-growth", figure: "4%", measures: "Average security budget growth", period: "2025", change: "Slowed from 8% in 2024", sourceId: "src-pain-ians-budget-2025", seatIds: ["ciso", "cfo"], categoryIds: [] },
  { id: "stat-ians-2026-ciso-reporting", figure: "64%", measures: "CISOs who report into IT leadership", period: "2025 survey data (2026 report)", sourceId: "src-persona-ians-ciso-2026", seatIds: ["ciso"], categoryIds: [] },
  { id: "stat-allianz-2026-top-risk", figure: "42%", measures: "Risk experts naming cyber incidents a top global business risk", period: "2026", change: "Top risk for the fifth year in a row", sourceId: "src-pain-allianz-risk-barometer-2026", seatIds: ["board-audit-committee", "enterprise-risk", "ciso"], categoryIds: [] },
  { id: "stat-iia-2026-audit-priority", figure: "75%", measures: "Chief audit executives naming cybersecurity a top-5 audit priority", period: "2026", sourceId: "src-pain-iia-risk-in-focus-2026-27", seatIds: ["internal-audit", "board-audit-committee"], categoryIds: [] },
  { id: "stat-whistic-2025-vendor-hours", figure: "20 hours", measures: "Weekly hours half of companies exceed assessing vendors", period: "2025", sourceId: "src-pain-whistic-vendor-2025", seatIds: ["procurement", "grc-owner"], categoryIds: ["third-party-risk"] },
  { id: "stat-ponemon-2025-insider-cost", figure: "$17.4M", measures: "Average annual cost of insider incidents", period: "2025", sourceId: "src-pain-ponemon-insider-2025", seatIds: ["insider-risk"], categoryIds: [] },
];
