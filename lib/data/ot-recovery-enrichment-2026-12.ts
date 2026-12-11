import type { CatalogEvent, Claim, Product, Source } from "../schema";

// Enrichment for six vendors that had no sourced claims (owner request, 2026-12-10):
// OT security (Claroty, Dragos, Nozomi Networks, Armis) and cyber recovery (Cohesity, Commvault).
// Vendor records stay in ecosystem.ts. This module adds one product per vendor, sourced claims and
// ownership events. Every source below was loaded on CHECKED. No competitor or parity edges.
// No OT or recovery use case exists in the taxonomy yet, so product useCaseIds stay empty.

const CHECKED = "2026-12-10";

const page = (id: string, title: string, url: string, publisher: string, sourceType: Source["sourceType"], publishedAt: string | null, excerpt: string, volatility: Source["volatility"] = "moderate"): Source => ({
  id, title, url, canonicalUrl: url, publisher, sourceType, publishedAt, retrievedAt: CHECKED, volatility, excerpt,
});

export const otRecoverySources: Source[] = [
  // Claroty
  page("src-claroty-series-f", "Claroty Secures $150 Million in Series F Funding", "https://claroty.com/press-releases/claroty-secures-150-million-in-series-f-funding-to-lead-charge-on-securing-the-worlds-mission-critical-infrastructure", "Claroty", "press_release", "2026-01-22",
    "New York: $150M Series F led by Golub Growth, an affiliate of Golub Capital, with existing investors confirming up to $50M; valuation up 80% since the March 2024 round (no figure given); works with 24 of the Fortune 100.", "stable"),
  page("src-claroty-claire", "Claroty Introduces Claire, Industry's First CPS-Native AI Security Agent", "https://blog.claroty.com/press-releases/claroty-introduces-claire-industrys-first-cps-native-ai-security-agent", "Claroty", "press_release", "2026-05-28",
    "Launches Claroty Claire, a CPS-native AI security agent for exposure prioritization and remediation orchestration, device context and compliance mapping. Earlier AI features: CPS Library, AI-generated xDome dashboards and reports, an MCP server for xDome. Over 1,300 customers. Platform delivered as SaaS (xDome) or on-premises (Continuous Threat Detection)."),
  // Dragos
  page("src-accenture-dragos-agree", "Accenture to acquire majority stake in Dragos and to acquire runZero and NetRise", "https://www.businesswire.com/news/home/20260618965607/en/", "Accenture (Business Wire)", "press_release", "2026-06-18",
    "Accenture agrees to acquire a majority stake in Dragos and 100% of runZero and NetRise at a combined enterprise value of about $4.175B; runZero and NetRise to operate under Dragos, which continues as an independent business; about $208M combined ARR as of June 2026; close expected August or September 2026.", "stable"),
  // Nozomi Networks
  page("src-mitsubishi-nozomi-agree", "Mitsubishi Electric Signs Agreement to Wholly Acquire Nozomi Networks", "https://www.businesswire.com/news/home/20250909961271/en", "Mitsubishi Electric (Business Wire)", "press_release", "2025-09-09",
    "Agreement to acquire all Nozomi Networks shares not already owned by Mitsubishi Electric; Nozomi to become a wholly owned subsidiary; completion expected in 2025 subject to regulatory approvals. No value stated.", "stable"),
  page("src-mitsubishi-nozomi-close", "Mitsubishi Electric Completes Full Acquisition of Nozomi Networks", "https://www.businesswire.com/news/home/20260128042624/en/Mitsubishi-Electric-Completes-Full-Acquisition-of-Nozomi-Networks", "Mitsubishi Electric (Business Wire)", "press_release", "2026-01-28",
    "Completion on 28 Jan 2026 of the acquisition of all outstanding Nozomi shares. Nozomi: San Francisco; President & CEO Edgard Capdevielle; established 16 Sep 2016; 336 employees as of December 2025; development and sales of OT security solutions. No value stated.", "stable"),
  page("src-nozomi-mitsubishi-close", "Nozomi Networks Enters Next Phase of Growth as Mitsubishi Electric Completes Acquisition", "https://www.nozominetworks.com/press-release/nozomi-networks-enters-next-phase-of-growth-as-mitsubishi-electric-completes-acquisition", "Nozomi Networks", "press_release", "2026-01-28",
    "Wholly owned subsidiary keeping independent operations and a vendor-neutral roadmap; recently surpassed $100M annual revenue; Vantage IQ AI assistant; Guardian sensors, Arc endpoint, Vantage platform."),
  // Armis
  page("src-servicenow-armis-agree", "ServiceNow to acquire Armis to expand cyber exposure and security across the full attack surface", "https://newsroom.servicenow.com/press-releases/details/2025/ServiceNow-to-acquire-Armis-to-expand-cyber-exposure-and-security-across-the-full-attack-surface-in-IT-OT-and-medical-devices-for-companies-governments-and-critical-infrastructure-worldwide/default.aspx", "ServiceNow", "press_release", "2025-12-23",
    "ServiceNow entered into an agreement to acquire Armis for $7.75B in cash. Armis manages cyber risk across IT, OT, medical devices and other environments.", "stable"),
  page("src-servicenow-armis-close", "ServiceNow completes Armis acquisition, closing the gap between asset visibility and cyber risk", "https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-completes-Armis-acquisition-closing-the-gap-between-asset-visibility-and-cyber-risk/default.aspx", "ServiceNow", "press_release", "2026-04-20",
    "Completed for about $7.75B in cash, funded with cash on hand and debt. Armis Centrix remains available as a standalone solution, with deeper integration expected over time; covers IT, OT, IoT, medical devices, physical AI, critical infrastructure, code and cloud; tracks nearly 7 billion devices. Follows the Veza close in March 2026.", "stable"),
  // Cohesity
  page("src-cohesity-veritas-close", "Cohesity Becomes World's Largest Data Protection Software Provider After Completing Combination with Veritas' Enterprise Data Protection Business", "https://cohesity.com/newsroom/press/cohesity-becomes-worlds-largest-data-protection-provider-after-completing-combination-with-veritas-enterprise-data-protection-business", "Cohesity", "press_release", "2024-12-10",
    "Completed combination with Veritas' enterprise data protection business; over 12,000 customers; funded by a Series H led by Haveli Investments and a Term Loan B.", "stable"),
  page("src-cohesity-agent-resilience", "Cohesity Introduces Agent Resilience to Protect and Recover AI Agent Infrastructure", "https://www.cohesity.com/newsroom/press/cohesity-introduces-agent-resilience-to-protect-ai-agent-infrastructure/", "Cohesity", "press_release", "2026-09-16",
    "Cohesity Data Cloud capability to discover, protect and recover the infrastructure behind AI agents (agent memory, configuration and the data services agents use). Launch support for Amazon Bedrock AgentCore and Bedrock Agents; Microsoft and Google on the roadmap. Select customers now; GA targeted for end of 2026. Boilerplate: Santa Clara, Calif."),
  // Commvault
  page("src-commvault-satori-intent", "Commvault Announces Intent to Acquire Data and AI Security Company Satori Cyber", "https://www.commvault.com/?p=542129", "Commvault", "press_release", "2025-07-24",
    "Intent to acquire Satori Cyber Ltd, a data and AI security company (structured-data discovery, classification and access management; LLM monitoring and prompt protection). Close expected in August 2025. No price stated.", "stable"),
  page("src-commvault-10q-q3fy26", "Commvault Systems Form 10-Q, quarter ended 31 Dec 2025 (Note 4, Business Combination)", "https://www.sec.gov/Archives/edgar/data/1169561/000116956126000006/cvlt-20251231.htm", "Commvault (SEC filing)", "official_docs", null,
    "On 28 Aug 2025 Commvault completed the acquisition of 100% of the shares of Satori Cyber, Ltd., an Israel-based data and AI security company, for a preliminary purchase price of $28,257 thousand (about $28.3M) in cash.", "stable"),
  page("src-commvault-unified-data-vault", "Commvault Launches Unified Data Vault", "https://www.commvault.com/news/commvault-launches-unified-data-vault", "Commvault", "press_release", "2026-01-13",
    "Cloud-native service extending Commvault's air-gapped protection to data written over the S3 protocol, via a Commvault-managed S3-compatible endpoint; immutability, encryption, deduplication and retention applied on write. Early Access; GA targeted for spring 2026."),
];

export const otRecoveryProducts: Product[] = [
  {
    id: "claroty-platform", slug: "claroty-platform", vendorId: "claroty", name: "Claroty Platform (xDome and Continuous Threat Detection)",
    positioning: "Cyber-physical systems protection: asset inventory, exposure management, network protection, secure access and threat detection, per Claroty. Delivered as SaaS (xDome) or on-premises (Continuous Threat Detection).",
    primaryCategoryIds: ["ot-security"], adjacentCategoryIds: [], deployment: ["saas", "self_hosted"], identityScopes: ["not_an_identity_control"],
    availability: "generally_available", availabilityNote: "Commercially sold today per Claroty's releases. Claire's availability by edition is not stated.",
    officialUrl: "https://claroty.com/", useCaseIds: [],
  },
  {
    id: "dragos-platform", slug: "dragos-platform", vendorId: "dragos", name: "Dragos Platform",
    positioning: "OT threat detection platform. Since September 2026 it adds runZero asset and exposure data and NetRise firmware and software visibility, per Dragos.",
    primaryCategoryIds: ["ot-security"], adjacentCategoryIds: [], deployment: ["unknown"], identityScopes: ["not_an_identity_control"],
    availability: "generally_available", availabilityNote: "Commercially sold today. How runZero and NetRise are packaged with the platform is not stated.",
    officialUrl: "https://www.dragos.com/", useCaseIds: [],
  },
  {
    id: "nozomi-networks-platform", slug: "nozomi-networks-platform", vendorId: "nozomi", name: "Nozomi Networks Platform (Guardian, Arc, Vantage)",
    positioning: "OT and IoT visibility and threat detection: Guardian network sensors, Arc endpoint sensor and the Vantage management platform with the Vantage IQ assistant, per Nozomi.",
    primaryCategoryIds: ["ot-security"], adjacentCategoryIds: [], deployment: ["unknown"], identityScopes: ["not_an_identity_control"],
    availability: "generally_available", availabilityNote: "Commercially sold today. Which components run on-premises versus in Vantage SaaS was not checked.",
    officialUrl: "https://www.nozominetworks.com/", useCaseIds: [],
  },
  {
    id: "armis-centrix", slug: "armis-centrix", vendorId: "armis", name: "Armis Centrix",
    positioning: "Cyber exposure management across connected assets, including IT, OT, IoT and medical devices. A ServiceNow company since April 2026; still sold standalone.",
    primaryCategoryIds: ["ot-security"], adjacentCategoryIds: ["security-asset-management"], deployment: ["saas"], identityScopes: ["not_an_identity_control"],
    availability: "generally_available", availabilityNote: "ServiceNow says Armis Centrix remains available as a standalone solution, with deeper integration expected over time.",
    officialUrl: "https://www.armis.com/", useCaseIds: [],
  },
  {
    id: "cohesity-data-cloud", slug: "cohesity-data-cloud", vendorId: "cohesity", name: "Cohesity Data Cloud",
    positioning: "Data protection and cyber recovery platform, including NetBackup from the Veritas combination. Agent Resilience extends recovery to AI agent infrastructure (select customers in 2026).",
    primaryCategoryIds: ["cyber-recovery"], adjacentCategoryIds: [], deployment: ["unknown"], identityScopes: ["not_an_identity_control"],
    availability: "generally_available", availabilityNote: "Core data protection is sold today. Agent Resilience was with select customers at launch; GA targeted for end of 2026.",
    officialUrl: "https://www.cohesity.com/", useCaseIds: [],
  },
  {
    id: "commvault-cloud", slug: "commvault-cloud", vendorId: "commvault", name: "Commvault Cloud",
    positioning: "Cyber resilience and data protection platform with air-gapped backup. Adds data and AI security from the Satori acquisition (2025).",
    primaryCategoryIds: ["cyber-recovery"], adjacentCategoryIds: ["data-access-governance"], deployment: ["unknown"], identityScopes: ["not_an_identity_control"],
    availability: "generally_available", availabilityNote: "Platform is sold today. Unified Data Vault was in Early Access in January 2026 with GA targeted for spring 2026; current status not re-checked.",
    officialUrl: "https://www.commvault.com/", useCaseIds: [],
  },
];

const claimBase = {
  capabilityId: null,
  polarity: "asserts" as const,
  observedAt: CHECKED,
  effectiveTo: null,
  lastCheckedAt: CHECKED,
  conflictsWith: [] as string[],
};

const fromSource = (sourceId: string) => {
  const source = otRecoverySources.find((s) => s.id === sourceId);
  if (!source) throw new Error(`Unknown source ${sourceId}`);
  return { sourceId, sourceUrl: source.url, sourceType: source.sourceType, publishedAt: source.publishedAt };
};

export const otRecoveryClaims: Claim[] = [
  // Claroty
  {
    ...claimBase, ...fromSource("src-claroty-series-f"),
    id: "claim-claroty-series-f", subjectType: "vendor", subjectId: "claroty",
    statement: "Claroty raised a $150M Series F on 22 Jan 2026, led by Golub Growth, with existing investors confirming up to $50M more. Claroty said its valuation rose 80% since its March 2024 round but gave no figure.",
    effectiveFrom: "2026-01-22", verificationStatus: "vendor_published", confidence: "high",
    notes: "Press reports of a $3B valuation are not confirmed by Claroty and are left out.",
  },
  {
    ...claimBase, ...fromSource("src-claroty-claire"),
    id: "claim-claroty-claire", subjectType: "product", subjectId: "claroty-platform",
    statement: "Claroty launched Claire on 28 May 2026, an AI security agent for cyber-physical systems that it says prioritizes exposures and orchestrates remediation, adds device context to security actions and maps assets to regulatory frameworks and OEM-approved patch levels.",
    effectiveFrom: "2026-05-28", verificationStatus: "vendor_published", confidence: "medium",
    notes: "The release says Claroty is launching Claire but gives no GA date or edition. Earlier AI features named: CPS Library, AI-generated xDome dashboards and reports, and an MCP server for xDome.",
  },
  {
    ...claimBase, ...fromSource("src-claroty-claire"),
    id: "claim-claroty-deployment", subjectType: "product", subjectId: "claroty-platform",
    statement: "Claroty sells its platform as SaaS (Claroty xDome) or on-premises (Claroty Continuous Threat Detection), and reports over 1,300 customers, including 24 of the Fortune 100.",
    effectiveFrom: null, verificationStatus: "vendor_published", confidence: "medium",
    notes: "Customer counts are vendor-reported.",
  },
  // Dragos
  {
    ...claimBase, ...fromSource("src-accenture-dragos-agree"),
    id: "claim-dragos-accenture-agree", subjectType: "vendor", subjectId: "dragos",
    statement: "Accenture agreed on 18 Jun 2026 to acquire a majority stake in Dragos and all of runZero and NetRise, at a combined enterprise value of about $4.175B. runZero and NetRise were to operate under Dragos, which continues as an independent business.",
    effectiveFrom: "2026-06-18", verificationStatus: "vendor_published", confidence: "high",
    notes: "Accenture puts the three companies' combined ARR at about $208M as of June 2026, up 53% year over year. A separate Dragos valuation is not stated in the release.",
  },
  {
    ...claimBase, sourceId: "src-rem-dragos-runzero", sourceUrl: "https://www.dragos.com/resources/press-release/dragos-acquires-netrise-and-runzero", sourceType: "press_release", publishedAt: "2026-09-21",
    id: "claim-dragos-platform-runzero-netrise", subjectType: "product", subjectId: "dragos-platform",
    statement: "Dragos said on 21 Sep 2026 that runZero adds asset visibility and exposure management to the Dragos Platform, and NetRise adds firmware and software visibility plus compliance documentation for NERC CIP, NIS2 and TSA directives.",
    effectiveFrom: "2026-09-21", verificationStatus: "vendor_published", confidence: "medium",
    notes: "Same release confirms the close of Accenture's majority investment, without a closing date. Robert M. Lee became chairman as well as CEO. Boilerplate: headquartered in the Washington, DC area.",
  },
  // Nozomi
  {
    ...claimBase, ...fromSource("src-mitsubishi-nozomi-close"),
    id: "claim-nozomi-mitsubishi-close", subjectType: "vendor", subjectId: "nozomi",
    statement: "Mitsubishi Electric completed its acquisition of all outstanding Nozomi Networks shares on 28 Jan 2026, making Nozomi a wholly owned subsidiary. The agreement was announced on 9 Sep 2025.",
    effectiveFrom: "2026-01-28", verificationStatus: "vendor_published", confidence: "high",
    notes: "Mitsubishi held some shares before the deal. Neither release states a price; press reports of about $1B are not confirmed by either company.",
  },
  {
    ...claimBase, ...fromSource("src-nozomi-mitsubishi-close"),
    id: "claim-nozomi-independent-ops", subjectType: "vendor", subjectId: "nozomi",
    statement: "Nozomi says it keeps independent operations, a vendor-neutral roadmap and its existing go-to-market partnerships under Mitsubishi Electric, and that it recently passed $100M in annual revenue.",
    effectiveFrom: "2026-01-28", verificationStatus: "vendor_published", confidence: "medium",
    notes: "Revenue is vendor-reported.",
  },
  {
    ...claimBase, ...fromSource("src-nozomi-mitsubishi-close"),
    id: "claim-nozomi-platform-components", subjectType: "product", subjectId: "nozomi-networks-platform",
    statement: "Nozomi's platform includes Guardian network sensors, the Arc endpoint sensor and the Vantage platform, with Vantage IQ, which Nozomi calls a private, company-trained AI assistant for OT and IoT security teams.",
    effectiveFrom: null, verificationStatus: "vendor_published", confidence: "medium",
    notes: "Component list from the release page; deployment options per component were not checked.",
  },
  // Armis
  {
    ...claimBase, ...fromSource("src-servicenow-armis-close"),
    id: "claim-armis-servicenow-close", subjectType: "vendor", subjectId: "armis",
    statement: "ServiceNow completed its acquisition of Armis on 20 Apr 2026 for about $7.75B in cash, funded with cash on hand and debt. The agreement was announced on 23 Dec 2025.",
    effectiveFrom: "2026-04-20", verificationStatus: "vendor_published", confidence: "high",
    notes: "ServiceNow closed its Veza acquisition the month before.",
  },
  {
    ...claimBase, ...fromSource("src-servicenow-armis-close"),
    id: "claim-armis-centrix-standalone", subjectType: "product", subjectId: "armis-centrix",
    statement: "ServiceNow says Armis Centrix remains available as a standalone solution, with deeper integration expected over time, and covers IT, OT, IoT, medical devices, physical AI, critical infrastructure, code and cloud.",
    effectiveFrom: "2026-04-20", verificationStatus: "vendor_published", confidence: "medium",
    notes: "The release also says Armis tracks nearly 7 billion devices; vendor-reported.",
  },
  // Cohesity
  {
    ...claimBase, ...fromSource("src-cohesity-veritas-close"),
    id: "claim-cohesity-veritas-combination", subjectType: "vendor", subjectId: "cohesity",
    statement: "Cohesity completed its combination with Veritas' enterprise data protection business on 10 Dec 2024, funded by a Series H round led by Haveli Investments and a term loan, and said it would serve over 12,000 customers.",
    effectiveFrom: "2024-12-10", verificationStatus: "vendor_published", confidence: "high",
    notes: "Only Veritas' data protection business was combined; NetBackup came with it. Price not disclosed by Cohesity. Recorded as a claim, not a deal, because the target is a business unit with no record on the map.",
  },
  {
    ...claimBase, ...fromSource("src-cohesity-agent-resilience"),
    id: "claim-cohesity-agent-resilience", subjectType: "product", subjectId: "cohesity-data-cloud",
    statement: "Cohesity introduced Agent Resilience on 16 Sep 2026 to discover, protect and recover the infrastructure behind AI agents, starting with Amazon Bedrock AgentCore and Bedrock Agents, with Microsoft and Google platforms on the roadmap.",
    effectiveFrom: "2026-09-16", verificationStatus: "vendor_published", confidence: "medium",
    notes: "Available to select customers at launch; GA targeted for the end of 2026. Not re-checked for GA.",
  },
  // Commvault
  {
    ...claimBase, ...fromSource("src-commvault-10q-q3fy26"),
    id: "claim-commvault-satori-close", subjectType: "vendor", subjectId: "commvault",
    statement: "Commvault completed the acquisition of 100% of Satori Cyber, an Israel-based data and AI security company, on 28 Aug 2025 for a preliminary purchase price of about $28.3M in cash, per its SEC filing.",
    effectiveFrom: "2025-08-28", verificationStatus: "vendor_published", confidence: "high",
    notes: "Intent was announced 24 Jul 2025. The figure is the preliminary allocation in the 10-Q for the quarter ended 31 Dec 2025.",
  },
  {
    ...claimBase, ...fromSource("src-commvault-unified-data-vault"),
    id: "claim-commvault-unified-data-vault", subjectType: "product", subjectId: "commvault-cloud",
    statement: "Commvault announced Unified Data Vault on 13 Jan 2026: a Commvault-managed, S3-compatible endpoint that applications write to without agents, with immutability, encryption, deduplication and retention applied on write in air-gapped storage.",
    effectiveFrom: "2026-01-13", verificationStatus: "vendor_published", confidence: "medium",
    notes: "Early Access at announcement; GA targeted for spring 2026. Current GA status not re-checked.",
  },
];

export const otRecoveryEvents: CatalogEvent[] = [
  { id: "evt-claroty-claire", vendorId: "claroty", date: "2026-05-28", kind: "launch",
    title: "Claroty launches Claire", summary: "AI security agent for cyber-physical systems. No GA date or edition stated.", sourceId: "src-claroty-claire" },
  { id: "evt-accenture-dragos-agree", vendorId: "dragos", date: "2026-06-18", kind: "acquisition",
    title: "Accenture agrees to take a majority stake in Dragos", summary: "Part of a $4.175B combined deal that also buys runZero and NetRise, which will operate under Dragos.", sourceId: "src-accenture-dragos-agree" },
  { id: "evt-accenture-dragos-close", vendorId: "dragos", date: "2026-09-21", kind: "acquisition",
    title: "Accenture's majority investment in Dragos has closed", summary: "Confirmed in Dragos's 21 Sep 2026 release; the exact closing date is not stated.", sourceId: "src-rem-dragos-runzero" },
  { id: "evt-mitsubishi-nozomi-agree", vendorId: "nozomi", date: "2025-09-09", kind: "acquisition",
    title: "Mitsubishi Electric agrees to acquire Nozomi Networks", summary: "Agreement for all shares Mitsubishi did not already own. No value stated.", sourceId: "src-mitsubishi-nozomi-agree" },
  { id: "evt-mitsubishi-nozomi-close", vendorId: "nozomi", date: "2026-01-28", kind: "acquisition",
    title: "Mitsubishi Electric completes its Nozomi Networks acquisition", summary: "Nozomi becomes a wholly owned subsidiary and keeps independent operations.", sourceId: "src-mitsubishi-nozomi-close" },
  { id: "evt-servicenow-armis-agree", vendorId: "armis", date: "2025-12-23", kind: "acquisition",
    title: "ServiceNow agrees to acquire Armis", summary: "$7.75B in cash.", sourceId: "src-servicenow-armis-agree" },
  { id: "evt-servicenow-armis-close", vendorId: "armis", date: "2026-04-20", kind: "acquisition",
    title: "ServiceNow completes its Armis acquisition", summary: "About $7.75B in cash. Armis Centrix stays available as a standalone solution.", sourceId: "src-servicenow-armis-close" },
  { id: "evt-cohesity-agent-resilience", vendorId: "cohesity", date: "2026-09-16", kind: "launch",
    title: "Cohesity introduces Agent Resilience", summary: "Protects and recovers AI agent infrastructure, starting with Amazon Bedrock. Select customers; GA targeted for end of 2026.", sourceId: "src-cohesity-agent-resilience" },
  { id: "evt-commvault-satori-intent", vendorId: "satori", date: "2025-07-24", kind: "acquisition",
    title: "Commvault announces intent to acquire Satori Cyber", summary: "Data and AI security for Commvault Cloud. Close expected August 2025; no price stated.", sourceId: "src-commvault-satori-intent" },
  { id: "evt-commvault-satori-close", vendorId: "satori", date: "2025-08-28", kind: "acquisition",
    title: "Commvault completes its Satori Cyber acquisition", summary: "100% of shares; preliminary purchase price about $28.3M in cash per Commvault's 10-Q.", sourceId: "src-commvault-10q-q3fy26" },
  { id: "evt-commvault-unified-data-vault", vendorId: "commvault", date: "2026-01-13", kind: "launch",
    title: "Commvault announces Unified Data Vault", summary: "Air-gapped protection for data written over S3. Early Access; GA targeted for spring 2026.", sourceId: "src-commvault-unified-data-vault" },
];
