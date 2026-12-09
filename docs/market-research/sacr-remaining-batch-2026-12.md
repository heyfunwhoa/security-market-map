# SACR remaining-names batch, December 2026

**Status:** Candidate research for editorial review. **Sources checked:** 2026-12-09. **Next review:** 2027-03-01 or before a buyer evaluation. **Human review:** Pending.

## Why this batch

After the identity gap batch (`sacr-identity-gap-batch-2026-12.md`), 61 SACR brand names still had no catalog record. This batch adds the 28 that are security vendors in their own right. The rest are excluded:

- **Platforms agents run on:** Claude, OpenAI, Cursor and Docker.
- **Already recorded under another name:** Invariant Labs is under Snyk, and Anysource is Runlayer's former name (now on the `runlayer` vendor).
- **Left for a later pass:** ML observability and LLMOps tools (Arize, Braintrust, Fiddler, HoneyHive, Weights & Biases and similar) and a few broad IT vendors.

SACR groupings are an attributed reference lens, not category definitions. Sharing a group does not make vendors direct competitors, so no relationships are added.

## Ownership changes found

Seven of the 28 were acquired. Ownership and dates come from the acquirer's own release or SEC filing. Prices are recorded only where one of those sources states them.

| Target        | Acquirer     | Announced              | Closed     | Price (source)                                            |
| ------------- | ------------ | ---------------------- | ---------- | --------------------------------------------------------- |
| SGNL          | CrowdStrike  | 2026-01-08             | 2026-02-20 | $627.9M cash, net (CrowdStrike 10-Q)                      |
| Pangea        | CrowdStrike  | 2025-09-16             | 2025-09-26 | $212.1M cash, net (CrowdStrike 10-Q)                      |
| CalypsoAI     | F5           | 2025-09-11             | 2025-09-29 | $180M (F5 release)                                        |
| TrojAI        | A10 Networks | announced as completed | 2026-06-15 | Not adopted. A 10-Q states one but was not loaded in full |
| Virtue AI     | Fortinet     | announced as completed | 2026-08-17 | Not disclosed                                             |
| Guardrails AI | Harvey       | announced              | 2026-09-09 | Not disclosed                                             |
| runZero       | Dragos       | announced as completed | 2026-09-21 | Not disclosed                                             |

The vendors' own sites reflect this:

- sgnl.ai serves CrowdStrike's Next-Gen Identity Security page.
- virtueai.com serves Fortinet's FortiAIGate page.
- TrojAI's site reads "TrojAI by A10 Networks".
- runZero's site says it is "now a Dragos company".
- Pangea's site carries CrowdStrike's tagline.
- calypsoai.com and guardrailsai.com did not load.

CalypsoAI's capabilities are recorded as F5 AI Guardrails and AI Red Team (`f5-ai-guardrails`). Virtue AI's capabilities sit alongside `fortinet-fortiaigate`.

## Placement

| Group                     | Vendors                                                                                                                                              | Primary categories                                                                                                                               |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Identity and agent access | SGNL, Oak, Unosecur, aizome, Xage Security, Ory                                                                                                      | `pam`, `iga`, `itdr`, `nhi`, `agent-identity`, `ciam`                                                                                            |
| MCP and agent gateways    | Pomerium, Kong (AI Gateway), Obot, mcp.run (Turbo MCP), Lunar.dev                                                                                    | `mcp-security`, `ai-gateway`, `network-edge`                                                                                                     |
| AI runtime security       | CalypsoAI (F5), Pangea (CrowdStrike), Guardrails AI (Harvey), Enkrypt AI, TrojAI (A10), Virtue AI (Fortinet), WhiteMatter (formerly QuilrAI), ZioSec | `ai-application-security`, `ai-red-teaming`, `agentic-runtime`, `ai-governance`                                                                  |
| Exposure and validation   | Zafran, Nagomi, Seemplicity, Panaseer, Cymulate, Picus, SafeBreach, SAFE Security, runZero (Dragos)                                                  | `it-vulnerability-management`, `breach-simulation`, `grc-controls`, `cyber-risk-quantification`, `third-party-risk`, `security-asset-management` |

CTEM is a program, not a product category, so the catalog keeps product and vendor placements off `ctem`. Exposure vendors list it as adjacent.

Users reach these vendors from their domain, then the category, then the vendor page. No navigation change is needed.

## Evidence

Each vendor's homepage (or named product page) was loaded on 2026-12-09, and each claim's wording was matched on the page. Acquirer releases and SEC filing notes were loaded in full.

**Not adopted:**

- Customer metrics, testimonials, analyst badges and survey statistics.
- Homepage dashboards, which are illustrations.
- Funding rounds seen only in search results.

## Unknowns

- **Packaging after an acquisition:** whether SGNL, Pangea, TrojAI, Virtue AI and runZero are still sold under their own names.
- **Gateway enforcement:** which agent frameworks and MCP clients each gateway fronts (Pomerium, Obot, Turbo MCP, Lunar, aizome, WhiteMatter), and whether enforcement requires routing all traffic through it.
- **mcp.run:** the operating company isn't named on the homepage.
- **Guardrails AI:** whether the open-source framework and Hub stay maintained under Harvey.
- **Picus:** whether its three products (BAS, APV, EXV) are licensed separately.
