import type { CatalogEvent, Claim, Source } from "../schema";

// First sourced claims for eleven vendors that had none (2026-12-09/10):
// IGA: Saviynt, Omada, Lumos, Zluri. MDR: Arctic Wolf, Expel, Red Canary, Secureworks. NDR: ExtraHop, Vectra AI, Corelight.
// Each claim cites the vendor's, acquirer's or SEC filing's own page, loaded and matched on the date in its source.
// Vendor-published only: nothing was tested, and no competitor or parity edges are added.

const CHECKED = "2026-12-10";

type ClaimInput = Omit<Claim, "capabilityId" | "polarity" | "observedAt" | "effectiveFrom" | "effectiveTo" | "verificationStatus" | "lastCheckedAt" | "conflictsWith" | "sourceUrl" | "sourceType" | "publishedAt"> & {
  effectiveFrom?: string | null;
};

const sourceById = (id: string) => {
  const source = iamSources.find((s) => s.id === id);
  if (!source) throw new Error(`Unknown source ${id}`);
  return source;
};

const claim = ({ effectiveFrom = null, ...input }: ClaimInput): Claim => {
  const source = sourceById(input.sourceId);
  return {
    capabilityId: null,
    polarity: "asserts",
    observedAt: CHECKED,
    effectiveFrom,
    effectiveTo: null,
    verificationStatus: "vendor_published",
    lastCheckedAt: CHECKED,
    conflictsWith: [],
    sourceUrl: source.url,
    sourceType: source.sourceType,
    publishedAt: source.publishedAt,
    ...input,
  };
};

const page = (id: string, title: string, url: string, publisher: string, sourceType: Source["sourceType"], publishedAt: string | null, excerpt: string, volatility: Source["volatility"] = "fast"): Source => ({
  id, title, url, canonicalUrl: url, publisher, sourceType, publishedAt, retrievedAt: CHECKED, volatility, excerpt,
});

const iamSources: Source[] = [
  page("src-saviynt-home", "Saviynt: Secure Every Identity", "https://www.saviynt.com/", "Saviynt", "vendor_marketing", null,
    "Saviynt Identity Platform: IGA, privileged access management, application access governance; Zuma for AI agents and NHI. Deployment model not stated."),
  page("src-omada-home", "Identity Governance and Administration (IGA) | Omada", "https://omadaidentity.com/", "Omada", "vendor_marketing", null,
    "Omada Identity Cloud as a full-featured IGA SaaS solution; governs human, machine and AI agent identities."),
  page("src-lumos-agent-force", "Lumos Launches the Identity Agent Force to Govern Access for Every Human, NHI, and AI Identity", "https://www.lumos.com/blog/pr-lumos-launches-identity-agent-force-govern-access-every-human-nhi-ai", "Lumos", "press_release", "2026-06-15",
    "Six AI agents, including Access Review and Role Mining agents, govern access for human, non-human and AI agent identities. No availability or pricing stated.", "moderate"),
  page("src-zluri-home", "Zluri | Next-Gen Identity Governance and Administration", "https://www.zluri.com/", "Zluri", "vendor_marketing", null,
    "SaaS management platform and IGA; discovers human and non-human identities across SaaS, cloud and enterprise apps; automated access reviews. Footer: an Infotech company."),
  page("src-infotech-zluri", "Infotech Launches API-Driven Advisory, Acquires Zluri to Expand CIO Analytics Platform", "https://www.infotech.com/about/press-releases/infotech-launches-api-driven-advisory-acquires-zluri-to-expand-cio-analytics-platform", "Infotech", "press_release", "2026-10-14",
    "Completion of the Zluri acquisition announced 14 Oct 2026; terms not disclosed; Zluri continues serving customers and contributes Application Discovery and IGA modules to CIO Analytics.", "stable"),
  page("src-arcticwolf-home", "Arctic Wolf: Human Instinct Meets AI Speed", "https://arcticwolf.com/", "Arctic Wolf", "vendor_marketing", null,
    "MDR to detect, respond and recover; Aurora platform and agentic SOC; Security Teams protecting 24x7; over 10,000 customers, 250+ integrations, 2,700+ MSP and channel partners."),
  page("src-expel-home", "Leading managed detection and response (MDR) provider | Expel", "https://expel.com/", "Expel", "vendor_marketing", null,
    "24x7 MDR using the tools customers already have; analysts reachable in Slack or Teams; claims a 14-minute MTTR on high/critical incidents."),
  page("src-zscaler-red-canary", "Zscaler Completes Acquisition of Red Canary", "https://www.zscaler.com/press/zscaler-completes-acquisition-red-canary-accelerate-innovations-agentic-ai-driven-security", "Zscaler", "press_release", "2025-08-01",
    "Acquisition completed 1 Aug 2025; Red Canary initially a separate business unit, branded Red Canary, a Zscaler company. No deal value stated.", "stable"),
  page("src-secureworks-sophos-8k", "SecureWorks Corp Form 8-K, Exhibit 99.1: Sophos completes Secureworks acquisition", "https://www.sec.gov/Archives/edgar/data/1468666/000095014225000239/eh250585750_ex9901.htm", "SecureWorks Corp (SEC filing)", "press_release", "2025-02-03",
    "Dated 3 Feb 2025: completion of Sophos' acquisition of Secureworks; all-cash, about $859 million, $8.50 per share.", "stable"),
  page("src-sophos-secureworks", "Sophos Completes Secureworks Acquisition", "https://www.sophos.com/en-us/press/press-releases/2025/02/sophos-completes-secureworks-acquisition", "Sophos", "press_release", null,
    "Completion announcement; Secureworks Counter Threat Unit joins Sophos X-Ops. The page does not print a date; the SEC copy is dated 3 Feb 2025.", "stable"),
  page("src-extrahop-home", "Network visibility for the agentic enterprise — ExtraHop", "https://www.extrahop.com/", "ExtraHop", "vendor_marketing", null,
    "Reveal(x) brings NDR, NPM, forensics and IDS together; decrypts traffic and parses hundreds of protocols in real time; cloud, on-prem and hybrid."),
  page("src-vectra-home", "AI-Native Security & Observability Platform | Vectra AI", "https://www.vectra.ai/", "Vectra AI", "vendor_marketing", null,
    "Platform for network, identity, cloud, SaaS and AI environments; identity attack detection and containment; Attack Signal Intelligence."),
  page("src-vectra-netography", "Vectra AI Acquires Netography", "https://www.vectra.ai/about/news/vectra-ai-acquires-netography-to-expand-its-ai-driven-cybersecurity-platform-with-pioneering-cloud-native-network-observability", "Vectra AI", "press_release", "2025-10-02",
    "Acquisition of Netography announced 2 Oct 2025; Netography Fusion joins the portfolio as Vectra Fusion; terms not disclosed.", "stable"),
  page("src-corelight-home", "Corelight | Evidence-Based NDR & Threat Hunting Platform", "https://corelight.com/", "Corelight", "vendor_marketing", null,
    "Evidence-first, open-core NDR with AI-powered detection and agentic triage; Zeek and Suricata; on-prem, SaaS, hybrid, multi-cloud; AWS cloud sensor."),
];

export const iamMdrNdrSources: Source[] = iamSources;

export const iamMdrNdrClaims: Claim[] = [
  // IGA
  claim({ id: "claim-saviynt-platform-modules", subjectType: "product", subjectId: "saviynt-eic", sourceId: "src-saviynt-home", confidence: "medium",
    statement: "Saviynt lists identity governance and administration, privileged access management and application access governance as parts of the Saviynt Identity Platform.",
    notes: "Homepage navigation; module depth and licensing not checked. The homepage does not state a deployment model." }),
  claim({ id: "claim-saviynt-zuma-nhi-agents", subjectType: "product", subjectId: "saviynt-eic", sourceId: "src-saviynt-home", confidence: "medium",
    statement: "Saviynt markets Zuma for AI agents and non-human identities and says it extends governance to non-human identities.",
    notes: "Product name as marketed; what Zuma does beyond governance was not checked." }),
  claim({ id: "claim-omada-iga-saas", subjectType: "product", subjectId: "omada-identity", sourceId: "src-omada-home", confidence: "medium",
    statement: "Omada describes Omada Identity Cloud as a full-featured IGA SaaS solution.",
    notes: "The tagline also says deployment on your terms; other deployment options were not checked." }),
  claim({ id: "claim-omada-identity-types", subjectType: "product", subjectId: "omada-identity", sourceId: "src-omada-home", confidence: "medium",
    statement: "Omada says it governs human, machine and AI agent identities.",
    notes: "Positioning statement; connectors and lifecycle coverage for machine and agent identities not checked." }),
  claim({ id: "claim-lumos-identity-agent-force", subjectType: "product", subjectId: "lumos", sourceId: "src-lumos-agent-force", confidence: "medium",
    statement: "Lumos announced the Identity Agent Force on 15 Jun 2026: six AI agents, including an Access Review Agent and a Role Mining Agent, that it says continuously govern access for human, non-human and AI agent identities.",
    notes: "Launch announcement. No general availability, pricing or regional rollout stated; more agents promised later in the year." }),
  claim({ id: "claim-zluri-capabilities", subjectType: "product", subjectId: "zluri", sourceId: "src-zluri-home", confidence: "medium",
    statement: "Zluri lists a SaaS management platform and identity governance and administration, discovery of human and non-human identities across SaaS, cloud and enterprise apps, and automated access reviews.",
    notes: "The homepage also claims 10x faster access reviews; that figure is not recorded as a claim." }),
  claim({ id: "claim-zluri-acquired-by-infotech", subjectType: "vendor", subjectId: "zluri", sourceId: "src-infotech-zluri", confidence: "high", effectiveFrom: "2026-10-14",
    statement: "Infotech completed its acquisition of Zluri, announced 14 Oct 2026; terms were not disclosed. Zluri continues serving customers and contributes Application Discovery and IGA modules to Infotech's CIO Analytics platform.",
    notes: "Acquirer's release. Coverage identifies Infotech as formerly Info-Tech Research Group; that is not stated on the cited page." }),
  // MDR
  claim({ id: "claim-arcticwolf-mdr-aurora", subjectType: "product", subjectId: "arctic-wolf", sourceId: "src-arcticwolf-home", confidence: "medium",
    statement: "Arctic Wolf sells MDR to detect, respond to and recover from threats, on its Aurora platform with an agentic SOC and Security Teams it describes as protecting customers 24x7.",
    notes: "Which response actions Arctic Wolf may take without customer approval is not stated on the homepage." }),
  claim({ id: "claim-arcticwolf-scale", subjectType: "vendor", subjectId: "arctic-wolf", sourceId: "src-arcticwolf-home", confidence: "low",
    statement: "Arctic Wolf says it is trusted by over 10,000 customers and cites more than 250 integrations and 2,700 MSP and channel partners.",
    notes: "Self-reported marketing figures; no date or method given." }),
  claim({ id: "claim-expel-mdr-existing-tools", subjectType: "product", subjectId: "expel", sourceId: "src-expel-home", confidence: "medium",
    statement: "Expel sells 24x7 MDR that uses the tools a customer already has, with human analysts reachable directly in Slack or Teams.",
    notes: "Supported tool list not checked; the homepage also lists AI among attack surfaces covered, without detail." }),
  claim({ id: "claim-expel-mttr", subjectType: "product", subjectId: "expel", sourceId: "src-expel-home", confidence: "low",
    statement: "Expel claims a 14-minute mean time to remediate on high and critical incidents.",
    notes: "Vendor-stated metric; measurement method and period are not shown on the page." }),
  claim({ id: "claim-redcanary-acquired-by-zscaler", subjectType: "vendor", subjectId: "red-canary", sourceId: "src-zscaler-red-canary", confidence: "high", effectiveFrom: "2025-08-01",
    statement: "Zscaler completed its acquisition of Red Canary on 1 Aug 2025. Red Canary initially operates as a separate business unit, branded Red Canary, a Zscaler company.",
    notes: "The release states no deal value. The original agreement announcement was not loaded." }),
  claim({ id: "claim-secureworks-acquired-by-sophos", subjectType: "vendor", subjectId: "secureworks", sourceId: "src-secureworks-sophos-8k", confidence: "high", effectiveFrom: "2025-02-03",
    statement: "Sophos completed its acquisition of Secureworks on 3 Feb 2025 in an all-cash deal valued at about $859 million, or $8.50 per share.",
    notes: "Dated press release filed as an exhibit with the SEC." }),
  claim({ id: "claim-secureworks-ctu-joins-xops", subjectType: "vendor", subjectId: "secureworks", sourceId: "src-sophos-secureworks", confidence: "medium",
    statement: "Sophos says the Secureworks Counter Threat Unit joins Sophos X-Ops to expand its threat intelligence and security services.",
    notes: "The release does not mention Taegis; its status under Sophos was not checked." }),
  // NDR
  claim({ id: "claim-extrahop-revealx", subjectType: "product", subjectId: "extrahop", sourceId: "src-extrahop-home", confidence: "medium",
    statement: "ExtraHop says Reveal(x) brings NDR, network performance monitoring, forensics and IDS together in one platform, analyzing traffic across cloud, on-premises and hybrid environments.",
    notes: "Deployment editions are not described on the homepage." }),
  claim({ id: "claim-extrahop-decryption", subjectType: "product", subjectId: "extrahop", sourceId: "src-extrahop-home", confidence: "medium",
    statement: "ExtraHop says it decrypts encrypted traffic and parses hundreds of protocols in real time.",
    notes: "Supported ciphers and key handling were not checked." }),
  claim({ id: "claim-vectra-coverage", subjectType: "product", subjectId: "vectra", sourceId: "src-vectra-home", confidence: "medium",
    statement: "Vectra AI says its platform covers network, identity, cloud, SaaS and AI environments, including detection and containment of identity-based attacks.",
    notes: "Coverage list from the page description; data sources per environment not checked." }),
  claim({ id: "claim-vectra-acquires-netography", subjectType: "vendor", subjectId: "vectra", sourceId: "src-vectra-netography", confidence: "high", effectiveFrom: "2025-10-02",
    statement: "Vectra AI announced on 2 Oct 2025 that it acquired Netography, whose Netography Fusion joins the Vectra AI portfolio as Vectra Fusion. Terms were not disclosed.",
    notes: "Vectra Fusion does not appear on the Vectra AI homepage checked on the same date." }),
  claim({ id: "claim-corelight-open-ndr", subjectType: "product", subjectId: "corelight", sourceId: "src-corelight-home", confidence: "medium",
    statement: "Corelight describes an evidence-first, open-core NDR with AI-powered detection and agentic triage, built on Zeek network monitoring and Suricata intrusion detection.",
    notes: "Detection content and triage behavior were not tested." }),
  claim({ id: "claim-corelight-deployment", subjectType: "product", subjectId: "corelight", sourceId: "src-corelight-home", confidence: "medium",
    statement: "Corelight lists on-premises, SaaS, hybrid and multi-cloud deployment, a cloud sensor for AWS, and cloud enrichment for AWS, GCP and Azure.",
    notes: "Sensor sizing and pricing not checked." }),
];

export const iamMdrNdrEvents: CatalogEvent[] = [
  { id: "evt-infotech-zluri-close", vendorId: "zluri", date: "2026-10-14", kind: "acquisition",
    title: "Infotech completes its Zluri acquisition", summary: "Announced with the CIO Analytics launch. Terms not disclosed; Zluri continues serving customers.", sourceId: "src-infotech-zluri" },
  { id: "evt-zscaler-red-canary-close", vendorId: "red-canary", date: "2025-08-01", kind: "acquisition",
    title: "Zscaler completes its Red Canary acquisition", summary: "Red Canary initially operates as a separate business unit, branded Red Canary, a Zscaler company.", sourceId: "src-zscaler-red-canary" },
  { id: "evt-sophos-secureworks-close", vendorId: "secureworks", date: "2025-02-03", kind: "acquisition",
    title: "Sophos completes its Secureworks acquisition", summary: "All-cash deal valued at about $859 million, $8.50 per share. The Counter Threat Unit joins Sophos X-Ops.", sourceId: "src-secureworks-sophos-8k" },
  { id: "evt-vectra-netography", vendorId: "vectra", date: "2025-10-02", kind: "acquisition",
    title: "Vectra AI acquires Netography", summary: "Netography Fusion joins the portfolio as Vectra Fusion. Terms not disclosed.", sourceId: "src-vectra-netography" },
];
