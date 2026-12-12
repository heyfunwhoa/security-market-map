import type { Claim, Source } from "../schema";
import { practiceSources } from "./practice-references";

// OWASP and NIST frameworks for AI agents and identity that the catalog did not yet cite, checked 2026-12-09.
// Category-level framing only, one claim per passage, every passage read at its primary source on the check date.
// All claims are needs_review: a person must promote them, and only final standards are typed `standard`.
// Drafts, betas, RFI summaries and announcements are `official_docs` and say so in their notes.
// See docs/market-research/agent-identity-standards-2026-12.md.

const CHECKED = "2026-12-09";
const DOC = "See docs/market-research/agent-identity-standards-2026-12.md.";

type SourceSeed = {
  id: string;
  title: string;
  url: string;
  publisher: string;
  author?: string;
  sourceType: Source["sourceType"];
  publishedAt: string | null;
  volatility: Source["volatility"];
  excerpt: string;
  /** Set when a source was added after the main check date. */
  retrievedAt?: string;
};

const seeds: SourceSeed[] = [
  // OWASP: agents
  {
    id: "src-owasp-agentic-top10-2026",
    title: "OWASP Top 10 for Agentic Applications 2026",
    url: "https://genai.owasp.org/download/52117/",
    publisher: "OWASP",
    author: "OWASP GenAI Security Project, Agentic Security Initiative",
    sourceType: "standard",
    publishedAt: "2025-12-09",
    volatility: "fast",
    excerpt:
      "Ten agentic risks, ASI01 Agent Goal Hijack through ASI10 Rogue Agents, released 9 Dec 2025. ASI03 Identity and Privilege Abuse covers delegation chains, cached credentials and agent-to-agent trust.",
  },
  {
    id: "src-owasp-agentic-tm",
    title: "OWASP Agentic AI – Threats and Mitigations",
    url: "https://genai.owasp.org/resource/agentic-ai-threats-and-mitigations/",
    publisher: "OWASP",
    author: "OWASP GenAI Security Project, Agentic Security Initiative",
    sourceType: "standard",
    publishedAt: "2025-02-17",
    volatility: "fast",
    excerpt:
      "First in a series of Agentic Security Initiative guides, giving a threat-model-based reference of emerging agentic threats and mitigations. Version 1.1 (Dec 2025) was synchronised with the Agentic Top 10.",
  },
  {
    id: "src-owasp-mcp-top10",
    title: "OWASP MCP Top 10 (beta)",
    url: "https://owasp.org/projects/mcp-top-10",
    publisher: "OWASP",
    sourceType: "official_docs",
    publishedAt: null,
    volatility: "fast",
    excerpt:
      "Beta release (Phase 3) of ten MCP risks, MCP01:2025 Token Mismanagement & Secret Exposure through MCP10:2025 Context Injection & Over-Sharing, including MCP07 Insufficient Authentication & Authorization and MCP09 Shadow MCP Servers.",
  },
  {
    id: "src-owasp-acs",
    title: "OWASP GenAI Security Project Agent Control Standard (ACS)",
    url: "https://owasp-genai-acs.org/docs/acs/",
    publisher: "OWASP",
    author: "OWASP GenAI Security Project",
    sourceType: "official_docs",
    publishedAt: null,
    volatility: "fast",
    excerpt:
      "Wire-format specification (v0.1.0, release 0.1.6) that lets a separate Guardian Agent permit, deny or modify what an AI agent does in real time, with an auditable trail. Donated to the OWASP GenAI Security Project in Sep 2026.",
  },
  {
    id: "src-owasp-ai-testing-guide",
    title: "OWASP AI Testing Guide",
    url: "https://owasp.org/projects/ai-testing-guide",
    publisher: "OWASP",
    author: "Matteo Meucci and Marco Morana",
    sourceType: "standard",
    publishedAt: "2025-11-26",
    volatility: "moderate",
    excerpt:
      "Version 1 published 26 Nov 2025: a methodology for trustworthiness testing of AI systems, with repeatable test cases across the application, model, infrastructure and data layers.",
  },
  // OWASP: LLM Top 10 2026, remaining entries
  {
    id: "src-owasp-llm06-2026",
    title: "OWASP GenAI LLM Top 10 2026: LLM06 Unbounded Consumption",
    url: "https://raw.githubusercontent.com/GenAI-Security-Project/GenAI-LLM-Top10/main/2026/final/LLM06_UnboundedConsumption.md",
    publisher: "OWASP",
    author: "OWASP GenAI Security Project",
    sourceType: "standard",
    publishedAt: "2026-08-04",
    volatility: "fast",
    excerpt:
      "Unbounded Consumption: excessive and uncontrolled inference that disrupts availability, inflicts unsustainable cost or enables model cloning; calls for token-aware cost controls, hard spending caps and agent-level circuit breakers.",
  },
  {
    id: "src-owasp-llm07-2026",
    title: "OWASP GenAI LLM Top 10 2026: LLM07 Misinformation",
    url: "https://raw.githubusercontent.com/GenAI-Security-Project/GenAI-LLM-Top10/main/2026/final/LLM07_Misinformation.md",
    publisher: "OWASP",
    author: "OWASP GenAI Security Project",
    sourceType: "standard",
    publishedAt: "2026-08-04",
    volatility: "fast",
    excerpt:
      "Misinformation: incorrect or misleading output credible enough to drive a human decision, an automated workflow or an agent action.",
  },
  {
    id: "src-owasp-llm08-2026",
    title: "OWASP GenAI LLM Top 10 2026: LLM08 Hidden Context Exposure",
    url: "https://raw.githubusercontent.com/GenAI-Security-Project/GenAI-LLM-Top10/main/2026/final/LLM08_HiddenContextExposure.md",
    publisher: "OWASP",
    author: "OWASP GenAI Security Project",
    sourceType: "standard",
    publishedAt: "2026-08-04",
    volatility: "fast",
    excerpt:
      "Hidden Context Exposure: extraction or reconstruction of system prompts and other hidden context; credentials, connection strings and tokens should not be embedded in it, and it should not be relied on as an authorization boundary.",
  },
  {
    id: "src-owasp-llm09-2026",
    title: "OWASP GenAI LLM Top 10 2026: LLM09 Vector and Embedding Weaknesses",
    url: "https://raw.githubusercontent.com/GenAI-Security-Project/GenAI-LLM-Top10/main/2026/final/LLM09_VectorAndEmbeddingWeaknesses.md",
    publisher: "OWASP",
    author: "OWASP GenAI Security Project",
    sourceType: "standard",
    publishedAt: "2026-08-04",
    volatility: "fast",
    excerpt:
      "Vector and Embedding Weaknesses: wherever similarity search sits between a data source and the prompt, the embedding layer becomes part of the trust boundary, including vector-backed agent memory.",
  },
  {
    id: "src-owasp-llm10-2026",
    title: "OWASP GenAI LLM Top 10 2026: LLM10 Improper Output Handling",
    url: "https://raw.githubusercontent.com/GenAI-Security-Project/GenAI-LLM-Top10/main/2026/final/LLM10_ImproperOutputHandling.md",
    publisher: "OWASP",
    author: "OWASP GenAI Security Project",
    sourceType: "standard",
    publishedAt: "2026-08-04",
    volatility: "fast",
    excerpt:
      "Improper Output Handling: insufficient validation and sanitization of model output before it reaches downstream components, which can lead to XSS, CSRF, SSRF, privilege escalation or remote code execution.",
  },
  // OWASP: identity
  {
    id: "src-owasp-asvs5-v10",
    title: "OWASP ASVS 5.0.0: V10 OAuth and OIDC",
    url: "https://raw.githubusercontent.com/OWASP/ASVS/v5.0.0/5.0/en/0x19-V10-OAuth-and-OIDC.md",
    publisher: "OWASP",
    author: "OWASP ASVS Project",
    sourceType: "standard",
    publishedAt: null,
    volatility: "moderate",
    excerpt:
      "OAuth and OIDC requirements for clients, resource servers and authorization servers, including 10.3.1: a resource server accepts only access tokens intended for that service (audience).",
  },
  // NIST: identity
  {
    id: "src-nist-sp800-63-4",
    title: "NIST SP 800-63-4, Digital Identity Guidelines",
    url: "https://csrc.nist.gov/pubs/sp/800/63/4/final",
    publisher: "NIST",
    author:
      "David Temoshok, Diana Proud-Madruga, Yee-Yin Choong, Ryan Galluzzo, Sarbari Gupta, Connie LaSalle, Naomi Lefkovitz and Andrew Regenscheid",
    sourceType: "standard",
    publishedAt: "2025-07-31",
    volatility: "moderate",
    excerpt:
      "Covers identity proofing, authentication and federation of users interacting with government systems; supersedes SP 800-63-3. Parts: SP 800-63A-4, 800-63B-4 and 800-63C-4.",
  },
  {
    id: "src-nist-sp800-63c-4",
    title:
      "NIST SP 800-63C-4, Digital Identity Guidelines: Federation and Assertions",
    url: "https://www.nist.gov/publications/nist-sp-800-63c-4digital-identity-guidelines-federation-and-assertions",
    publisher: "NIST",
    author:
      "Justin Richer, James L. Fenton, Naomi Lefkovitz, David Temoshok, Ryan Galluzzo, Andrew Regenscheid and Yee-Yin Choong",
    sourceType: "standard",
    publishedAt: "2025-08-01",
    volatility: "moderate",
    excerpt:
      "Federation lets a credential service provider send authentication and subscriber attributes to separately administered relying parties; supersedes SP 800-63C.",
  },
  {
    id: "src-nist-ir8587",
    title:
      "NIST IR 8587 (final), Protecting Tokens and Assertions from Forgery, Theft, and Misuse",
    url: "https://csrc.nist.gov/news/2026/protecting-tokens-and-assertions-nist-ir-8587",
    publisher: "NIST",
    author:
      "Ryan Galluzzo, Andrew Regenscheid, Stephanie Nelson and Christine Lazcano",
    sourceType: "official_docs",
    publishedAt: "2026-09-15",
    volatility: "moderate",
    excerpt:
      "Final 15 Sep 2026, with CISA JCDC. Guidelines for agencies and cloud providers to protect identity tokens and assertions; the final adds workload identity considerations favoring short-lived tokens over static credentials and secrets.",
  },
  {
    id: "src-nist-sp800-207a",
    title:
      "NIST SP 800-207A, A Zero Trust Architecture Model for Access Control in Cloud-Native Applications in Multi-Cloud Environments",
    url: "https://csrc.nist.gov/pubs/sp/800/207/a/final",
    publisher: "NIST",
    author: "Ramaswamy Chandramouli and Zack Butcher",
    sourceType: "standard",
    publishedAt: "2023-09-13",
    volatility: "stable",
    excerpt:
      "Zero trust for cloud-native apps requires authentication and authorization policies based on application and service identities, enforced by API gateways, sidecar proxies and application identity infrastructure such as SPIFFE.",
  },
  // NIST: AI and agents
  {
    id: "src-nist-ir8596-ipd",
    title:
      "NIST IR 8596 (preliminary draft), Cybersecurity Framework Profile for Artificial Intelligence (Cyber AI Profile)",
    url: "https://csrc.nist.gov/pubs/ir/8596/iprd",
    publisher: "NIST",
    author: "Katerina Megas, Barbara Cuthill and others (NIST and MITRE)",
    sourceType: "official_docs",
    publishedAt: "2025-12-16",
    volatility: "fast",
    excerpt:
      "Preliminary draft organized by CSF 2.0 outcomes, with three focus areas: securing AI system components, conducting AI-enabled cyber defense and thwarting AI-enabled cyber attacks.",
  },
  {
    id: "src-nist-cosis",
    title:
      "NIST SP 800-53 Control Overlays for Super Intelligence Systems (COSIS), formerly COSAiS",
    url: "https://csrc.nist.gov/projects/cosis",
    publisher: "NIST",
    sourceType: "official_docs",
    publishedAt: null,
    volatility: "fast",
    excerpt:
      "Planned SP 800-53 control overlays, including single-agent and multi-agent use cases. Renamed from COSAiS on 20 Oct 2026 per the 29 Sep 2026 executive order; earlier documents keep the old name.",
  },
  {
    id: "src-nist-ai800-5",
    title:
      "NIST AI 800-5, Summary Analysis of Responses to the RFI Regarding Security Considerations for AI Agents",
    url: "https://www.nist.gov/publications/summary-analysis-responses-request-information-regarding-security-considerations-ai",
    publisher: "NIST",
    author:
      "Jared Riggs, Maia Hamin, Neil Perry, Benjamin Edelman and Peter Cihon",
    sourceType: "official_docs",
    publishedAt: "2026-05-18",
    volatility: "moderate",
    excerpt:
      "CAISI's summary of RFI responses: commenters widely agreed AI agents present novel security threats, and that fundamental cybersecurity practices still apply but need adaptation for agents.",
  },
  {
    id: "src-nist-agent-standards-initiative",
    title: "NIST announces the AI Agent Standards Initiative",
    url: "https://www.nist.gov/news-events/news/2026/02/announcing-ai-agent-standards-initiative-interoperable-and-secure",
    publisher: "NIST",
    sourceType: "official_docs",
    publishedAt: "2026-02-17",
    volatility: "moderate",
    excerpt:
      "CAISI's initiative has three pillars, the third being research on AI agent security and identity; it points to ITL's AI Agent Identity and Authorization concept paper.",
  },
  // Batch 2 (2026-12-09): OWASP AI Exchange and AIVSS, CSA, ENISA, ISO/IEC
  {
    id: "src-owasp-aivss-v08",
    title:
      "OWASP AIVSS Scoring System for OWASP Agentic AI Core Security Risks v0.8",
    url: "https://aivss.owasp.org/assets/publications/AIVSS%20Scoring%20System%20For%20OWASP%20Agentic%20AI%20Core%20Security%20Risks%20v0.8.pdf",
    publisher: "OWASP",
    author: "OWASP AIVSS project",
    sourceType: "official_docs",
    publishedAt: null,
    volatility: "fast",
    excerpt:
      "Ten agentic AI core security risks, from Agentic AI Tool Misuse and Agent Access Control Violation to Agent Goal and Instruction Manipulation, plus a scoring method that amplifies a CVSS v4.0 base for agentic factors. A v1.0 release candidate is linked from the project site.",
  },
  {
    id: "src-owasp-ai-exchange",
    title: "OWASP AI Exchange: AI Security Overview",
    url: "https://owaspai.org/docs/ai_security_overview/",
    publisher: "OWASP",
    author: "OWASP AI Exchange",
    sourceType: "official_docs",
    publishedAt: null,
    volatility: "fast",
    excerpt:
      "OWASP Flagship project (March 2025) covering threats and controls for all AI, including agentic AI; contributed about 70 pages each to the EU AI Act standard prEN 18229-8 and to ISO/IEC 27090.",
  },
  {
    id: "src-csa-aicm-v1-1",
    title: "CSA AI Controls Matrix (AICM) v1.1",
    url: "https://cloudsecurityalliance.org/artifacts/ai-controls-matrix-v1-1",
    publisher: "Cloud Security Alliance",
    sourceType: "standard",
    publishedAt: "2026-06-22",
    volatility: "moderate",
    excerpt:
      "247 control objectives across 18 domains, built on the Cloud Controls Matrix, with mappings to ISO 42001, ISO 27001, BSI AIC4, the EU AI Act, AIUC-1 and NIST AI RMF/AI 600-1, plus the AI-CAIQ questionnaire.",
  },
  {
    id: "src-csa-maestro",
    title: "CSA, Agentic AI Threat Modeling Framework: MAESTRO",
    url: "https://cloudsecurityalliance.org/blog/2025/02/06/agentic-ai-threat-modeling-framework-maestro",
    publisher: "Cloud Security Alliance",
    author: "Ken Huang",
    sourceType: "official_docs",
    publishedAt: "2025-02-06",
    volatility: "moderate",
    excerpt:
      "MAESTRO (Multi-Agent Environment, Security, Threat, Risk, and Outcome): a layer-by-layer threat modeling framework for agentic AI, positioned against STRIDE, PASTA, LINDDUN and others.",
  },
  {
    id: "src-csa-agentic-iam",
    title: "CSA, Agentic AI Identity and Access Management: A New Approach",
    url: "https://cloudsecurityalliance.org/artifacts/agentic-ai-identity-and-access-management-a-new-approach",
    publisher: "Cloud Security Alliance",
    sourceType: "official_docs",
    publishedAt: "2025-08-18",
    volatility: "moderate",
    excerpt:
      "Proposes an agentic AI IAM framework using Decentralized Identifiers, Verifiable Credentials and zero trust, with just-in-time credentials, and describes shortcomings of OAuth 2.1, SAML and OIDC for multi-agent systems.",
  },
  {
    id: "src-iso-27090-2026",
    title:
      "ISO/IEC 27090:2026, Cybersecurity — Artificial intelligence — Addressing security threats and compromises to AI systems",
    url: "https://www.iso.org/standard/27090",
    publisher: "ISO/IEC",
    author: "ISO/IEC JTC 1/SC 27",
    sourceType: "standard",
    publishedAt: "2026-10-14",
    volatility: "stable",
    excerpt:
      "Guidance on understanding, detecting and mitigating security threats specific to AI systems across their life cycle, such as data poisoning and model theft; complements ISO/IEC 27001 and 27002. Edition 1, 56 pages.",
  },
  {
    id: "src-iso-24760-1-2025",
    title:
      "ISO/IEC 24760-1:2025, A framework for identity management — Part 1: Core concepts and terminology",
    url: "https://www.iso.org/standard/24760-1",
    publisher: "ISO/IEC",
    author: "ISO/IEC JTC 1/SC 27",
    sourceType: "standard",
    publishedAt: "2025-09-16",
    volatility: "stable",
    excerpt:
      "Core terminology and concepts for identity management, distinguishing identity from identifier; applies to any system that processes identity information, including IT components. Edition 3.",
  },
  {
    id: "src-iso-42005-2025",
    title: "ISO/IEC 42005:2025, AI system impact assessment",
    url: "https://www.iso.org/standard/42005",
    publisher: "ISO/IEC",
    author: "ISO/IEC JTC 1/SC 42",
    sourceType: "standard",
    publishedAt: "2025-05-28",
    volatility: "stable",
    excerpt:
      "Guidance for assessing how AI systems and their foreseeable applications may affect individuals, groups or society, throughout the AI system life cycle.",
  },
  {
    id: "src-iso-23894-2023",
    title: "ISO/IEC 23894:2023, AI — Guidance on risk management",
    url: "https://www.iso.org/standard/77304.html",
    publisher: "ISO/IEC",
    author: "ISO/IEC JTC 1/SC 42",
    sourceType: "standard",
    publishedAt: "2023-02-06",
    volatility: "stable",
    excerpt:
      "Guidance on managing risk specifically related to AI and integrating risk management into AI-related activities and functions.",
  },
  {
    id: "src-enisa-faicp-2023",
    title:
      "ENISA, Multilayer Framework for Good Cybersecurity Practices for AI",
    url: "https://www.enisa.europa.eu/publications/multilayer-framework-for-good-cybersecurity-practices-for-ai",
    publisher: "ENISA",
    sourceType: "official_docs",
    publishedAt: "2023-06-07",
    volatility: "stable",
    excerpt:
      "Three layers: cybersecurity foundations, AI-specific cybersecurity and sector-specific cybersecurity for AI.",
  },
  {
    id: "src-enisa-agentic-ai-draft-2026",
    title:
      "ENISA, Report on the Current State of Agentic AI in Cyber Security Operations (draft for consultation)",
    url: "https://www.enisa.europa.eu/sites/default/files/2026-11/Report%20on%20the%20Current%20State%20of%20Agentic%20Ai%20in%20Cyber%20Security%20Operations_DRAFT.pdf",
    publisher: "ENISA",
    sourceType: "official_docs",
    publishedAt: null,
    volatility: "fast",
    excerpt:
      "November 2026 draft, public consultation until 22 Dec 2026: a seven-step AI agent deployment roadmap and risk areas including improper authentication and broken access control, and identity proofing and enrolment weakness.",
  },
  {
    id: "src-enisa-eudiw-scheme-draft",
    title:
      "ENISA, EUDIW Cybersecurity Certification: draft candidate scheme (v0.4.614)",
    url: "https://certification.enisa.europa.eu/document/download/1ef8bf92-eaf4-42e1-8e9c-8ec5924db676_en?filename=Draft-Candidate-EUDIW-0.4.614-Clean.pdf",
    publisher: "ENISA",
    sourceType: "official_docs",
    publishedAt: null,
    volatility: "fast",
    excerpt:
      "Draft candidate European cybersecurity certification scheme for EU Digital Identity Wallets under the Cybersecurity Act, version for ECCG opinion and public review dated 31 Mar 2026.",
  },
  // Batch 3 (2026-12-09): agent and workload identity protocols (IETF, MCP, A2A, SPIFFE, OpenID Foundation)
  {
    id: "src-ietf-wimse-arch-09",
    title:
      "IETF draft-ietf-wimse-arch-09, Workload Identity in a Multi System Environment (WIMSE) Architecture",
    url: "https://datatracker.ietf.org/doc/html/draft-ietf-wimse-arch-09",
    publisher: "IETF",
    author: "J. Salowey, Y. Rosomakho and H. Tschofenig",
    sourceType: "official_docs",
    publishedAt: "2026-11-17",
    volatility: "fast",
    excerpt:
      "Internet-Draft (informational, WG document). Section 3.4.11 treats AI agents as delegated workloads: distinct agents that need separate audit or revocation SHOULD NOT share a workload identity, and each hop in an agent-to-agent chain MUST scope and re-bind the security context.",
  },
  {
    id: "src-ietf-wimse-aims-01",
    title: "IETF draft-ietf-wimse-aims-01, AI Identity Management System",
    url: "https://datatracker.ietf.org/doc/draft-ietf-wimse-aims/",
    publisher: "IETF",
    author:
      "P. Kasselman, J. Lombardo, Y. Rosomakho, B. Campbell, N. Steele and A. Parecki",
    sourceType: "official_docs",
    publishedAt: "2026-11-02",
    volatility: "fast",
    excerpt:
      "WIMSE working group draft proposing best practices for AI agent authentication and authorization using WIMSE and the OAuth 2.0 family, without defining new protocols; replaces draft-klrc-aiagent-auth.",
  },
  {
    id: "src-ietf-wag-02",
    title: "IETF draft-carleton-workload-authz-grant-02, Workload Authorization Grant (WAG)",
    url: "https://datatracker.ietf.org/doc/draft-carleton-workload-authz-grant/",
    publisher: "IETF",
    author: "P. Carleton (Anthropic), N. Steele (OpenAI), A. Parecki (Okta), A. Schwenkschuster (Defakto Security) and B. Campbell (Ping Identity)",
    sourceType: "official_docs",
    publishedAt: "2026-11-02",
    volatility: "fast",
    retrievedAt: "2026-12-10",
    excerpt:
      "Individual Internet-Draft (informational; no stream, not endorsed by the IETF). Defines the Workload Authorization Grant (WAG), by which a workload hosted on a platform, with an AI agent as the motivating case, obtains access tokens from a third party's OAuth authorization server without a per-workload provisioning step. Covers workloads acting on their own behalf; access on behalf of a user is out of scope.",
  },
  {
    id: "src-anthropic-wag-2026-12-08",
    title: "Anthropic — Workload Authorization Grant: an open standard for secure agent access",
    url: "https://claude.com/resources/articles/workload-authorization-grant",
    publisher: "Anthropic",
    sourceType: "press_release",
    publishedAt: "2026-12-08",
    volatility: "fast",
    retrievedAt: "2026-12-10",
    excerpt:
      "WAG is co-authored by Anthropic and supported in Claude Tag (public beta) and Claude Managed Agents (private beta). Each agent gets its own short-lived credential from its platform and trades it for an access token. Per Anthropic, Datadog and PostHog support WAG in their MCP servers, Defakto supports it and Okta is building support.",
  },
  {
    id: "src-ietf-rfc8693",
    title: "RFC 8693, OAuth 2.0 Token Exchange",
    url: "https://www.rfc-editor.org/rfc/rfc8693",
    publisher: "IETF",
    author: "M. Jones, A. Nadalin, B. Campbell, J. Bradley and C. Mortimore",
    sourceType: "standard",
    publishedAt: "2020-01-15",
    volatility: "stable",
    excerpt:
      "Standards Track RFC defining an HTTP- and JSON-based Security Token Service protocol for obtaining tokens from OAuth 2.0 authorization servers, including tokens using impersonation and delegation.",
  },
  {
    id: "src-ietf-txn-tokens-11",
    title: "IETF draft-ietf-oauth-transaction-tokens-11, Transaction Tokens",
    url: "https://datatracker.ietf.org/doc/draft-ietf-oauth-transaction-tokens/",
    publisher: "IETF",
    author: "A. Tulshibagwale, G. Fletcher and P. Kasselman",
    sourceType: "official_docs",
    publishedAt: "2026-07-30",
    volatility: "fast",
    excerpt:
      "Standards-track Internet-Draft; WG consensus, waiting for write-up, with a Dec 2026 milestone to submit to the IESG. Txn-Tokens propagate user identity, workload identity and authorization context through a call chain within a trust domain, issued via RFC 8693.",
  },
  {
    id: "src-mcp-authorization-2026-07-28",
    title: "Model Context Protocol specification (2026-07-28): Authorization",
    url: "https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization",
    publisher: "Model Context Protocol",
    sourceType: "official_docs",
    publishedAt: "2026-07-28",
    volatility: "fast",
    excerpt:
      "Authorization is optional; when used over HTTP, MCP servers act as OAuth 2.1 resource servers, MUST implement OAuth 2.0 Protected Resource Metadata (RFC 9728), and clients MUST send RFC 8707 resource indicators. STDIO implementations take credentials from the environment.",
  },
  {
    id: "src-spiffe-overview",
    title: "SPIFFE Overview",
    url: "https://spiffe.io/docs/latest/spiffe-about/overview/",
    publisher: "SPIFFE",
    sourceType: "official_docs",
    publishedAt: null,
    volatility: "moderate",
    excerpt:
      "Open-source standards for identifying software systems; short-lived cryptographic identity documents (SVIDs) delivered through an API, in X.509, JWT and WIT formats. Lists issuers including SPIRE, Aembit, Cofide, Defakto, Google Cloud, Idira, Red Hat, Teleport and Vijil.",
  },
  {
    id: "src-a2a-spec-1-0",
    title: "Agent2Agent (A2A) Protocol Specification 1.0.0",
    url: "https://a2a-protocol.org/latest/specification/",
    publisher: "The Linux Foundation",
    sourceType: "official_docs",
    publishedAt: null,
    volatility: "fast",
    excerpt:
      "Latest released version 1.0.0: an open standard for communication and interoperability between independent, opaque AI agent systems, reusing HTTP, JSON-RPC 2.0 and Server-Sent Events and aligning authentication and authorization with enterprise practice.",
  },
  {
    id: "src-openid-agentic-ai-2025",
    title: "OpenID Foundation, Identity Management for Agentic AI (whitepaper)",
    url: "https://openid.net/wp-content/uploads/2025/10/Identity-Management-for-Agentic-AI.pdf",
    publisher: "OpenID Foundation",
    author: "AI Identity Management Community Group (lead editor Tobin South)",
    sourceType: "official_docs",
    publishedAt: "2025-10-07",
    volatility: "moderate",
    excerpt:
      "OAuth 2.1 works for agents within single trust domains and synchronous operations but may fall short for cross-domain, highly autonomous or asynchronous cases; user impersonation by agents should be replaced by explicit delegated authority.",
  },
  // Batch 4 (2026-12-10): AIUC-1, MITRE ATLAS, and government AI guidance (CISA/NSA and Five Eyes, UK, ETSI, EU)
  {
    id: "src-aiuc1-governance",
    title: "AIUC-1 Governance",
    url: "https://standard.aiuc-1.com/standard-governance",
    publisher: "Artificial Intelligence Underwriting Company (AIUC)",
    sourceType: "official_docs",
    publishedAt: null,
    volatility: "fast",
    excerpt:
      "AIUC-1 is created by AIUC, a public benefit corporation, with a consortium of 300+ security and risk leaders; updated quarterly (15 Jan, Apr, Jul, Oct). Certification needs an accredited auditor's control audit plus technical evaluations with no critical (P0) or major (P1) findings; evaluations are currently run only by AIUC.",
  },
  {
    id: "src-mitre-atlas",
    title: "MITRE ATLAS (Adversarial Threat Landscape for AI Systems)",
    url: "https://atlas.mitre.org/",
    publisher: "MITRE",
    sourceType: "official_docs",
    publishedAt: null,
    volatility: "fast",
    excerpt:
      "Living knowledge base of adversary tactics and techniques involving AI: 16 tactics, 235 techniques (including sub-techniques), 44 mitigations, 85 case studies. Credential Access includes AI Agent Tool Credential Harvesting and Credentials from AI Agent Configuration.",
  },
  {
    id: "src-nsa-agentic-ai-csi-2026",
    title:
      "NSA joins ASD's ACSC and others to release guidance on agentic AI systems (Careful Adoption of Agentic AI Services)",
    url: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4475134/nsa-joins-the-asds-acsc-and-others-to-release-guidance-on-agentic-artificial-in/",
    publisher: "NSA",
    sourceType: "official_docs",
    publishedAt: "2026-04-30",
    volatility: "moderate",
    excerpt:
      "Joint Cybersecurity Information Sheet with ASD's ACSC, CISA, Canada's Cyber Centre, NCSC-NZ and NCSC-UK. Risk spaces: privilege, design and configuration, behavior, structural and accountability; over-privileged agents can amplify the impact of a single compromise.",
  },
  {
    id: "src-cisa-agentic-si-2026",
    title: "CISA: Careful Adoption of Agentic SI Services",
    url: "https://www.cisa.gov/resources-tools/resources/careful-adoption-agentic-si-services",
    publisher: "CISA",
    sourceType: "official_docs",
    publishedAt: "2026-05-01",
    volatility: "moderate",
    excerpt:
      "CISA's resource page for the same joint guide, now titled with 'super intelligence (SI)' in place of AI.",
  },
  {
    id: "src-cisa-ai-data-security-2025",
    title:
      "CISA, NSA, FBI and partners: AI Data Security: Best Practices for Securing Data Used to Train & Operate AI Systems",
    url: "https://www.cisa.gov/resources-tools/resources/ai-data-security-best-practices-securing-data-used-train-operate-ai-systems",
    publisher: "CISA",
    sourceType: "official_docs",
    publishedAt: "2025-05-22",
    volatility: "stable",
    excerpt:
      "Joint guidance on data security and integrity risks across the AI lifecycle, from development and testing to deployment and operation.",
  },
  {
    id: "src-cisa-deploying-ai-2024",
    title: "Joint Guidance on Deploying AI Systems Securely",
    url: "https://www.cisa.gov/news-events/alerts/2024/04/15/joint-guidance-deploying-ai-systems-securely",
    publisher: "CISA",
    sourceType: "official_docs",
    publishedAt: "2024-04-15",
    volatility: "stable",
    excerpt:
      "NSA AISC Cybersecurity Information Sheet with CISA, FBI and Five Eyes partners on deploying and operating externally developed AI systems.",
  },
  {
    id: "src-uk-ai-cyber-code-2025",
    title: "UK AI Cyber Security Code of Practice",
    url: "https://www.gov.uk/government/publications/ai-cyber-security-code-of-practice",
    publisher: "UK Department for Science, Innovation and Technology",
    sourceType: "official_docs",
    publishedAt: "2025-01-31",
    volatility: "stable",
    excerpt:
      "Voluntary code of baseline cyber security principles for AI systems, with an implementation guide; submitted to ETSI as the basis for TS 104 223 and TR 104 128.",
  },
  {
    id: "src-etsi-en-304-223",
    title: "ETSI releases world-leading standard for securing AI (EN 304 223)",
    url: "https://www.etsi.org/newsroom/press-releases/2627-etsi-releases-world-leading-standard-for-securing-ai/",
    publisher: "ETSI",
    sourceType: "official_docs",
    publishedAt: "2026-01-14",
    volatility: "stable",
    excerpt:
      "ETSI EN 304 223 sets baseline security requirements for AI models and systems: 13 principles across secure design, development, deployment, maintenance and end of life, building on TS 104 223.",
  },
  {
    id: "src-eu-gpai-code-2025",
    title: "The General-Purpose AI Code of Practice",
    url: "https://digital-strategy.ec.europa.eu/en/policies/contents-code-gpai",
    publisher: "European Commission",
    sourceType: "official_docs",
    publishedAt: "2025-07-10",
    volatility: "moderate",
    excerpt:
      "Voluntary code, confirmed by the Commission and AI Board as adequate for showing AI Act compliance for general-purpose AI providers. Three chapters: Transparency, Copyright, and Safety and Security (the last only for providers of models with systemic risk).",
  },
];

export const agentIdentityStandardsSources: Source[] = seeds.map((s) => ({
  id: s.id,
  title: s.title,
  url: s.url,
  canonicalUrl: s.url,
  publisher: s.publisher,
  ...(s.author ? { author: s.author } : {}),
  sourceType: s.sourceType,
  publishedAt: s.publishedAt,
  retrievedAt: s.retrievedAt ?? CHECKED,
  volatility: s.volatility,
  excerpt: s.excerpt,
}));

type ClaimSeed = [
  id: string,
  categoryId: string,
  sourceId: string,
  confidence: Claim["confidence"],
  statement: string,
  notes: string,
];

const claimSeeds: ClaimSeed[] = [
  // OWASP: agents
  [
    "claim-owasp-agentic-top10-2026",
    "agentic-runtime",
    "src-owasp-agentic-top10-2026",
    "high",
    "OWASP's Top 10 for Agentic Applications 2026, released 9 Dec 2025, lists ten agentic risks from ASI01 Agent Goal Hijack and ASI02 Tool Misuse and Exploitation to ASI10 Rogue Agents.",
    "Read in the published PDF. The list is ranked guidance, not a compliance requirement.",
  ],
  [
    "claim-owasp-asi03-identity",
    "agent-identity",
    "src-owasp-agentic-top10-2026",
    "high",
    "OWASP's ASI03 Identity and Privilege Abuse says the risk arises from the mismatch between user-centric identity systems and agentic design, and recommends per-agent identities with short-lived, task-scoped credentials and per-action authorization.",
    "Read in the PDF section for ASI03 (pp. 15-17). OWASP maps it to T3 Privilege Compromise in its Threats and Mitigations guide.",
  ],
  [
    "claim-owasp-asi04-tool-descriptor",
    "mcp-security",
    "src-owasp-agentic-top10-2026",
    "medium",
    "OWASP's ASI04 Agentic Supply Chain Vulnerabilities lists tool-descriptor injection, where hidden instructions sit in a tool's metadata or MCP or agent card, and compromised MCP or registry servers among its examples.",
    "Read in the PDF section for ASI04. Mitigations include signed manifests, curated registries and a supply chain kill switch.",
  ],
  [
    "claim-owasp-agentic-tm",
    "threat-modeling",
    "src-owasp-agentic-tm",
    "medium",
    "OWASP's Agentic AI Threats and Mitigations guide is the first Agentic Security Initiative guide and gives a threat-model-based reference of emerging agentic threats and mitigations.",
    "First published 17 Feb 2025; the Agentic Top 10 PDF cites version 1.1 and maps each ASI entry to its threat IDs (for example T3 Privilege Compromise).",
  ],
  [
    "claim-owasp-mcp-top10-beta",
    "mcp-security",
    "src-owasp-mcp-top10",
    "medium",
    "OWASP's MCP Top 10 is in beta and lists risks including MCP01 Token Mismanagement & Secret Exposure, MCP07 Insufficient Authentication & Authorization and MCP09 Shadow MCP Servers.",
    "Beta (Phase 3, pilot testing), IDs carry the :2025 suffix. A third-party write-up reported the project page giving two different titles for MCP06 in August 2026; only MCP01, MCP07 and MCP09 are cited here.",
  ],
  [
    "claim-owasp-acs",
    "agentic-runtime",
    "src-owasp-acs",
    "medium",
    "OWASP's Agent Control Standard is a wire-format specification that lets a separate Guardian Agent permit, deny or modify what an AI agent does in real time, over an authenticated channel with a reconstructable audit trail.",
    "Specification v0.1.0, release 0.1.6; early. The spec says ACS-Core alone does not make a deployment secure. Donated to the OWASP GenAI Security Project per its 1 Sep 2026 announcement.",
  ],
  [
    "claim-owasp-ai-testing-guide",
    "ai-red-teaming",
    "src-owasp-ai-testing-guide",
    "medium",
    "OWASP published version 1 of its AI Testing Guide on 26 Nov 2025 as a methodology for trustworthiness testing of AI systems, with test cases across the application, model, infrastructure and data layers.",
    "The guide's table of contents includes a test for agentic behavior limits (AITG-APP-06).",
  ],
  // OWASP: LLM Top 10 2026
  [
    "claim-owasp-llm06-2026",
    "ai-gateway",
    "src-owasp-llm06-2026",
    "high",
    "OWASP's LLM06:2026 Unbounded Consumption says request-rate limiting alone is no longer sufficient and calls for token-aware cost controls, hard spending caps, agent-level circuit breakers and cost-attribution monitoring.",
    "Canonical 2026 Markdown source, published 4 Aug 2026.",
  ],
  [
    "claim-owasp-llm07-2026",
    "ai-application-security",
    "src-owasp-llm07-2026",
    "high",
    "OWASP's LLM07:2026 Misinformation says the core risk is incorrect output that is trusted and acted upon, and that in agentic systems it often appears as incorrect state or evidence consumed by downstream components.",
    "Canonical 2026 Markdown source, published 4 Aug 2026.",
  ],
  [
    "claim-owasp-llm08-2026",
    "ai-application-security",
    "src-owasp-llm08-2026",
    "high",
    "OWASP's LLM08:2026 Hidden Context Exposure says credentials, connection strings and tokens should not be embedded in hidden context such as system prompts, and that hidden context should not be relied on as an authorization boundary.",
    "Canonical 2026 Markdown source, published 4 Aug 2026. New to the list in 2026.",
  ],
  [
    "claim-owasp-llm09-2026",
    "ai-data-security",
    "src-owasp-llm09-2026",
    "high",
    "OWASP's LLM09:2026 Vector and Embedding Weaknesses says that wherever similarity search sits between a data source and the prompt, including vector-backed agent memory, the embedding layer becomes part of the application's trust boundary.",
    "Canonical 2026 Markdown source, published 4 Aug 2026.",
  ],
  [
    "claim-owasp-llm10-2026",
    "ai-application-security",
    "src-owasp-llm10-2026",
    "high",
    "OWASP's LLM10:2026 Improper Output Handling covers insufficient validation and sanitization of model output before it is passed downstream, which can lead to XSS, CSRF, SSRF, privilege escalation or remote code execution.",
    "Canonical 2026 Markdown source, published 4 Aug 2026.",
  ],
  // OWASP: identity
  [
    "claim-owasp-asvs-originating-subject",
    "api-security",
    "src-owasp-asvs5-v8",
    "high",
    "OWASP ASVS 5.0 requirement 8.3.3 (Level 3) says access to an object should be based on the originating subject's permissions, not those of an intermediary or service acting on its behalf.",
    "The requirement's example has a downstream service use the consumer's token rather than a machine-to-machine token. It applies to any service chain; no agent-specific wording.",
  ],
  [
    "claim-owasp-asvs-oauth-audience",
    "ciam",
    "src-owasp-asvs5-v10",
    "high",
    "OWASP ASVS 5.0 chapter V10 sets OAuth and OIDC requirements, including 10.3.1: a resource server accepts only access tokens intended for that service (audience).",
    "Focus is web applications and APIs. ASVS 5.0.0 is dated May 2025 per the ASVS repository.",
  ],
  // NIST: identity
  [
    "claim-nist-sp800-63-4-suite",
    "workforce-identity",
    "src-nist-sp800-63-4",
    "high",
    "NIST SP 800-63-4 (Jul 2025) covers identity proofing, authentication and federation of users interacting with government systems, superseding SP 800-63-3, with parts 800-63A-4, 800-63B-4 and 800-63C-4.",
    "Written for government systems; often used as a reference elsewhere. SP 800-63B-4 is already cited separately.",
  ],
  [
    "claim-nist-sp800-63c-4-federation",
    "workforce-identity",
    "src-nist-sp800-63c-4",
    "high",
    "NIST SP 800-63C-4 (Aug 2025) covers federated identity and assertions, in which a credential service provider sends authentication and subscriber attributes to separately administered relying parties.",
    "Supersedes SP 800-63C.",
  ],
  [
    "claim-nist-ir8587-workload-tokens",
    "wim",
    "src-nist-ir8587",
    "high",
    "NIST finalized IR 8587 on 15 Sep 2026 to help agencies and cloud providers protect identity tokens and assertions, and the final version adds workload identity considerations that favor short-lived tokens over static credentials and secrets.",
    "Developed with CISA's JCDC. Cited from NIST's announcement of the final; the publication itself was not read in full.",
  ],
  [
    "claim-nist-ir8587-token-theft",
    "itdr",
    "src-nist-ir8587",
    "medium",
    "NIST IR 8587 recommends stronger key management, token verification and lifecycle controls for single sign-on, federation, API and workload access, in response to threats shown in recent high-profile attacks.",
    "Announcement wording; the report's specific requirements were not read.",
  ],
  [
    "claim-nist-sp800-207a-service-identity",
    "wim",
    "src-nist-sp800-207a",
    "high",
    "NIST SP 800-207A says zero trust for cloud-native applications requires authentication and authorization policies based on application and service identities, enforced through API gateways, sidecar proxies and identity infrastructure such as SPIFFE.",
    "Final since Sep 2023.",
  ],
  // NIST: AI and agents
  [
    "claim-nist-cyber-ai-profile-draft",
    "ai-governance",
    "src-nist-ir8596-ipd",
    "medium",
    "NIST's preliminary draft Cyber AI Profile (IR 8596, Dec 2025) is organized by CSF 2.0 outcomes and covers securing AI system components, AI-enabled cyber defense and thwarting AI-enabled attacks.",
    "Preliminary draft; comment period closed 30 Jan 2026. Not final as of the check date.",
  ],
  [
    "claim-nist-cosis-agent-overlays",
    "ai-governance",
    "src-nist-cosis",
    "medium",
    "NIST's planned SP 800-53 control overlays include single-agent and multi-agent use cases for AI agent systems; the project was renamed from COSAiS to COSIS (Control Overlays for Super Intelligence Systems) on 20 Oct 2026.",
    "No agent overlay draft published yet; the first annotated outline covered predictive AI. The rename followed the 29 Sep 2026 executive order and earlier documents keep the old name.",
  ],
  [
    "claim-nist-ai800-5-agent-rfi",
    "agentic-runtime",
    "src-nist-ai800-5",
    "medium",
    "NIST AI 800-5 (May 2026) summarizes responses to CAISI's AI agent security RFI: commenters widely agreed agents present novel threats and that fundamental cybersecurity practices still apply but need adaptation.",
    "A summary of public comments, not guidance.",
  ],
  [
    "claim-nist-agent-standards-initiative",
    "agent-identity",
    "src-nist-agent-standards-initiative",
    "medium",
    "NIST's AI Agent Standards Initiative, launched 17 Feb 2026, includes advancing research in AI agent security and identity as one of its three pillars.",
    "A program announcement. The related NCCoE AI agent identity concept paper is already cited in the catalog.",
  ],
  // Batch 2: OWASP AI Exchange and AIVSS, CSA, ENISA, ISO/IEC
  [
    "claim-owasp-aivss-core-risks",
    "agentic-runtime",
    "src-owasp-aivss-v08",
    "medium",
    "OWASP AIVSS v0.8 lists ten agentic AI core security risks, including Agent Access Control Violation and Agent Identity Impersonation, and scores them by amplifying a CVSS v4.0 base with agentic risk factors.",
    "Version 0.8; a v1.0 release candidate is linked from aivss.owasp.org. OWASP's Agentic Top 10 maps ASI03 to AIVSS Core Risk 2.",
  ],
  [
    "claim-owasp-ai-exchange-standards",
    "model-security",
    "src-owasp-ai-exchange",
    "medium",
    "The OWASP AI Exchange, an OWASP Flagship project covering threats and controls for all AI including agentic AI, says it contributed about 70 pages each to ISO/IEC 27090 and to the EU AI Act standard prEN 18229-8.",
    "Self-described contribution figures. Its charter says its aim is to drive standards, not set one.",
  ],
  [
    "claim-csa-aicm-v1-1",
    "ai-governance",
    "src-csa-aicm-v1-1",
    "high",
    "CSA's AI Controls Matrix v1.1 (Jun 2026) contains 247 control objectives across 18 domains and maps to ISO 42001, ISO 27001, BSI AIC4, the EU AI Act and NIST AI RMF/AI 600-1.",
    "Builds on the Cloud Controls Matrix; ships with the AI-CAIQ self-assessment questionnaire.",
  ],
  [
    "claim-csa-maestro",
    "threat-modeling",
    "src-csa-maestro",
    "medium",
    "CSA's MAESTRO is a threat modeling framework for agentic AI that takes a layer-by-layer approach, positioned as covering gaps in STRIDE, PASTA and LINDDUN for AI agents.",
    "A CSA blog publication (Feb 2025), not a formal standard. OWASP AIVSS maps its risks to MAESTRO's seven layers.",
  ],
  [
    "claim-csa-agentic-iam",
    "agent-identity",
    "src-csa-agentic-iam",
    "medium",
    "CSA's Agentic AI IAM paper (Aug 2025) argues that OAuth 2.1, OIDC and SAML fall short for multi-agent systems and proposes agent identities built on Decentralized Identifiers, Verifiable Credentials, zero trust and just-in-time credentials.",
    "A research paper proposing an approach, not a standard.",
  ],
  [
    "claim-iso-27090-2026",
    "model-security",
    "src-iso-27090-2026",
    "high",
    "ISO/IEC 27090, published 14 Oct 2026, gives guidance on understanding, detecting and mitigating security threats specific to AI systems across their life cycle, such as data poisoning and model theft.",
    "Guidance, not a certifiable management system standard; ISO says it complements ISO/IEC 27001 and 27002.",
  ],
  [
    "claim-iso-24760-1-2025",
    "workforce-identity",
    "src-iso-24760-1-2025",
    "high",
    "ISO/IEC 24760-1:2025 defines core identity management concepts, including the distinction between identity and identifier, for any system that processes identity information, including IT components.",
    "Edition 3, Sep 2025; editorial revision consolidating earlier amendments.",
  ],
  [
    "claim-iso-42005-2025",
    "ai-governance",
    "src-iso-42005-2025",
    "high",
    "ISO/IEC 42005:2025 gives guidance for assessing how AI systems and their foreseeable applications may affect individuals, groups or society throughout the AI system life cycle.",
    "Complements ISO/IEC 42001 and ISO/IEC 23894.",
  ],
  [
    "claim-iso-23894-2023",
    "ai-governance",
    "src-iso-23894-2023",
    "high",
    "ISO/IEC 23894:2023 gives guidance on managing risk specifically related to AI and integrating that risk management into AI-related activities.",
    "Guidance standard, Edition 1.",
  ],
  [
    "claim-enisa-faicp",
    "ai-governance",
    "src-enisa-faicp-2023",
    "medium",
    "ENISA's Multilayer Framework for Good Cybersecurity Practices for AI (Jun 2023) has three layers: cybersecurity foundations, AI-specific cybersecurity and sector-specific cybersecurity for AI.",
    "Written for national competent authorities and AI stakeholders.",
  ],
  [
    "claim-enisa-agentic-ai-draft",
    "agentic-runtime",
    "src-enisa-agentic-ai-draft-2026",
    "medium",
    "ENISA's draft report on agentic AI in cybersecurity operations (Nov 2026) sets out a seven-step AI agent deployment roadmap and lists risk areas including improper authentication and broken access control, and identity proofing and enrolment weakness.",
    "Draft open for public consultation until 22 Dec 2026; supports Key Action 4 of the EU Action Plan on Cybersecurity and AI.",
  ],
  [
    "claim-enisa-eudiw-scheme",
    "ciam",
    "src-enisa-eudiw-scheme-draft",
    "medium",
    "ENISA's draft candidate scheme (Mar 2026) would set up EU cybersecurity certification for European Digital Identity Wallets under the Cybersecurity Act, and says no EUDI Wallet had been deployed or certified in early 2026.",
    "Draft for ECCG opinion and public review; not adopted.",
  ],
  // Batch 3: agent and workload identity protocols
  [
    "claim-ietf-wimse-arch-agents",
    "agent-identity",
    "src-ietf-wimse-arch-09",
    "medium",
    "The IETF WIMSE architecture draft says logically distinct AI agents that need to be independently audited, revoked or subjected to policy should not share a workload identity, and that each hop in an agent-to-agent delegation chain must scope and re-bind the security context.",
    "Internet-Draft -09 (17 Nov 2026), informational, work in progress. Section 3.4.11 treats AI agents as a special case of delegated workloads.",
  ],
  [
    "claim-ietf-wimse-aims",
    "agent-identity",
    "src-ietf-wimse-aims-01",
    "medium",
    "The IETF WIMSE working group's AI Identity Management System draft proposes best practices for AI agent authentication and authorization built on WIMSE and the OAuth 2.0 family rather than new protocols.",
    "WG document -01 (2 Nov 2026), informational, work in progress. Authors are from Defakto, AWS, Zscaler, Ping Identity, OpenAI and Okta.",
  ],
  [
    "claim-ietf-wag",
    "agent-identity",
    "src-ietf-wag-02",
    "medium",
    "The Workload Authorization Grant (WAG) draft lets a workload hosted on a platform, such as an AI agent, get access tokens from a third party's OAuth authorization server without an administrator provisioning each workload; the server trusts the platform's Workload Identity Provider once.",
    "Individual Internet-Draft -02 (2 Nov 2026), informational; datatracker shows no stream and says it is not endorsed by the IETF, so it is not a working group document. Covers agents acting on their own behalf only; acting for a user is left to other mechanisms. Read on datatracker 2026-12-10.",
  ],
  [
    "claim-anthropic-wag-beta",
    "agent-identity",
    "src-anthropic-wag-2026-12-08",
    "medium",
    "Anthropic supports WAG in Claude Tag (public beta) and Claude Managed Agents (private beta), and says Datadog and PostHog accept WAG in their MCP servers, Defakto supports it and Okta is building support.",
    "Vendor announcement, 8 Dec 2026, read 2026-12-10. The Datadog, PostHog, Defakto and Okta statements are Anthropic's, not those vendors' own docs; Datadog's MCP docs didn't mention WAG when searched 2026-12-10.",
  ],
  [
    "claim-ietf-rfc8693",
    "wim",
    "src-ietf-rfc8693",
    "high",
    "RFC 8693 (OAuth 2.0 Token Exchange, Jan 2020) defines a security token service protocol for obtaining tokens from OAuth 2.0 authorization servers, including tokens that express impersonation and delegation.",
    "Standards Track RFC. WIMSE and the Transaction Tokens draft both build on it.",
  ],
  [
    "claim-ietf-txn-tokens",
    "wim",
    "src-ietf-txn-tokens-11",
    "medium",
    "The IETF Transaction Tokens draft defines short-lived tokens that carry user identity, workload identity and authorization context through a call chain within one trust domain, issued through RFC 8693 token exchange.",
    "Draft -11; OAuth WG consensus reached, waiting for write-up, with a Dec 2026 milestone to submit to the IESG. Not an RFC.",
  ],
  [
    "claim-mcp-authorization-2026",
    "mcp-security",
    "src-mcp-authorization-2026-07-28",
    "high",
    "The MCP specification (2026-07-28) makes authorization optional, but when used over HTTP it has MCP servers act as OAuth 2.1 resource servers that must publish Protected Resource Metadata (RFC 9728), and clients must send RFC 8707 resource indicators naming the server.",
    "STDIO-based servers are told to take credentials from the environment instead, which leaves local MCP servers outside OAuth.",
  ],
  [
    "claim-spiffe-svid",
    "wim",
    "src-spiffe-overview",
    "high",
    "SPIFFE is a set of open-source standards that issue short-lived cryptographic identity documents (SVIDs) to workloads through an API, in X.509, JWT or WIT formats.",
    "SPIFFE's own issuer table lists SPIRE, Aembit, Cofide, Defakto, Google Cloud, Idira, Red Hat, Teleport and Vijil (checked 2026-12-09).",
  ],
  [
    "claim-a2a-1-0",
    "agentic-runtime",
    "src-a2a-spec-1-0",
    "medium",
    "The Agent2Agent (A2A) protocol, at version 1.0.0 under the Linux Foundation, is an open standard for communication between independent, opaque AI agent systems that reuses HTTP, JSON-RPC 2.0 and Server-Sent Events.",
    "Only the introduction was read; the spec's authentication and authorization section was not loaded in full.",
  ],
  [
    "claim-openid-agentic-ai",
    "agent-identity",
    "src-openid-agentic-ai-2025",
    "medium",
    "The OpenID Foundation's Oct 2025 whitepaper says OAuth 2.1 works for agents inside a single trust domain but may fall short for cross-domain, autonomous or asynchronous cases, and that agents impersonating users should be replaced by explicit delegated authority.",
    "Community group whitepaper, not a specification.",
  ],
  // Batch 4: AIUC-1, MITRE ATLAS, government AI guidance
  [
    "claim-aiuc1-certification",
    "ai-governance",
    "src-aiuc1-governance",
    "medium",
    "AIUC-1 is an AI agent security, safety and reliability standard updated each quarter, and certification requires an accredited auditor's control audit plus technical evaluations of the agent with no critical (P0) or major (P1) findings.",
    "Created by AIUC, a public benefit corporation that also issues the certificate and currently runs all technical evaluations (an independent-evaluator pilot began Q3 2026). CSA's AICM and OWASP AIVSS both publish AIUC-1 mappings.",
  ],
  [
    "claim-mitre-atlas-overview",
    "ai-red-teaming",
    "src-mitre-atlas",
    "high",
    "MITRE ATLAS is a living knowledge base of adversary tactics and techniques against AI, with 16 tactics and 235 techniques including sub-techniques, built from real-world attacks and AI red-team demonstrations.",
    "Counts as shown on atlas.mitre.org on 2026-12-10; ATLAS releases monthly content updates. A threat knowledge base, not a compliance framework (like ATT&CK, it has no registry entry).",
  ],
  [
    "claim-mitre-atlas-agent-credentials",
    "agent-identity",
    "src-mitre-atlas",
    "medium",
    "MITRE ATLAS lists credential access techniques aimed at agents, including AI Agent Tool Credential Harvesting and Credentials from AI Agent Configuration.",
    "Technique names from the ATLAS matrix; technique pages not read individually.",
  ],
  [
    "claim-five-eyes-agentic-ai-2026",
    "agent-identity",
    "src-nsa-agentic-ai-csi-2026",
    "high",
    "Joint guidance from NSA, ASD's ACSC, CISA and Five Eyes partners (Apr 2026) names privilege risk first among agentic AI risk spaces, saying over-privileged agents can amplify the impact of a single compromise, and recommends deploying agentic AI incrementally with strong governance and human oversight.",
    "Cybersecurity Information Sheet 'Careful Adoption of Agentic AI Services'. CISA's page now titles it 'Agentic SI Services' (src-cisa-agentic-si-2026).",
  ],
  [
    "claim-cisa-ai-data-security-2025",
    "ai-data-security",
    "src-cisa-ai-data-security-2025",
    "medium",
    "CISA, NSA, FBI and international partners' AI Data Security guidance (May 2025) covers data security and integrity risks across all phases of the AI lifecycle.",
    "Joint guidance; announcement page read.",
  ],
  [
    "claim-cisa-deploying-ai-2024",
    "ai-application-security",
    "src-cisa-deploying-ai-2024",
    "medium",
    "The NSA AI Security Center's joint guidance Deploying AI Systems Securely (Apr 2024), with CISA, FBI and Five Eyes partners, gives best practices for deploying and operating externally developed AI systems.",
    "Joint Cybersecurity Information Sheet; announcement page read.",
  ],
  [
    "claim-uk-ai-cyber-code",
    "ai-governance",
    "src-uk-ai-cyber-code-2025",
    "high",
    "The UK's voluntary AI Cyber Security Code of Practice (Jan 2025) sets baseline cyber security principles for AI systems and was submitted to ETSI as the basis for a global standard.",
    "UK DSIT with NCSC. ETSI published it as TS 104 223 and then EN 304 223.",
  ],
  [
    "claim-etsi-en-304-223",
    "ai-governance",
    "src-etsi-en-304-223",
    "high",
    "ETSI EN 304 223, announced 14 Jan 2026, sets baseline security requirements for AI models and systems as 13 principles across secure design, development, deployment, maintenance and end of life.",
    "A European Standard (EN), upgraded from TS 104 223 through ETSI's EN approval procedure. Voluntary unless referenced by regulation.",
  ],
  [
    "claim-eu-gpai-code",
    "ai-governance",
    "src-eu-gpai-code-2025",
    "high",
    "The EU General-Purpose AI Code of Practice (Jul 2025) is a voluntary tool the Commission and AI Board confirmed as adequate for showing AI Act compliance, with Transparency, Copyright, and Safety and Security chapters.",
    "The Safety and Security chapter applies only to providers of models with systemic risk. Listed signatories include Amazon, Anthropic, Google, IBM, Microsoft, Mistral and OpenAI; xAI signed only that chapter.",
  ],
];

// ASVS V8 is already a practice reference (src-owasp-asvs5-v8), so its claim reuses that source.
const sourceById = Object.fromEntries(
  [...agentIdentityStandardsSources, ...practiceSources].map((s) => [s.id, s]),
);

// Claims added after the main check date.
const LATER_CHECKS: Record<string, string> = {
  "claim-ietf-wag": "2026-12-10",
  "claim-anthropic-wag-beta": "2026-12-10",
};

export const agentIdentityStandardsClaims: Claim[] = claimSeeds.map(
  ([id, categoryId, sourceId, confidence, statement, notes]) => {
    const source = sourceById[sourceId];
    return {
      id,
      statement,
      subjectType: "category",
      subjectId: categoryId,
      capabilityId: null,
      polarity: "asserts",
      sourceId,
      sourceUrl: source.url,
      sourceType: source.sourceType,
      publishedAt: source.publishedAt,
      observedAt: LATER_CHECKS[id] ?? CHECKED,
      effectiveFrom: null,
      effectiveTo: null,
      confidence,
      verificationStatus: "needs_review",
      lastCheckedAt: LATER_CHECKS[id] ?? CHECKED,
      conflictsWith: [],
      notes: `${notes} ${DOC}`,
    };
  },
);
