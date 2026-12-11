---
id: "siem"
type: "category"
name: "SIEM"
layer: "core"
vendors: 27
---

# SIEM

The place logs are collected, detections are written, and investigations start. Identity, endpoint, and cloud products may send signals here. The SIEM does not grant access.

**Buyer question:** Which logs do we have, and can an analyst ask a question in time?

**Usual owner:** SOC or detection engineering.

**Budget source:** SecOps, often priced on ingest.

## Owning seats

- CISO / VP of security (`ciso`)
- SOC manager (`soc-lead`)
- Detection engineer (`detection-engineer`)
- SOC analyst (`soc-analyst`)
- Incident responder (`incident-response`)
- Threat hunter (`threat-hunter`)
- Threat intelligence analyst (`threat-intel`)
- Digital forensics (`digital-forensics`)
- MSSP / MDR operations lead (`mssp-ops`)

## Who vendors sell to

From 5 vendors' own pages, mapped to seats editorially. Vendor audience, not proof of who buys.

- Detection engineer (`detection-engineer`): 3 of 5 vendors
- SOC analyst (`soc-analyst`): 3 of 5 vendors
- SOC manager (`soc-lead`): 3 of 5 vendors
- Threat hunter (`threat-hunter`): 1 of 5 vendors

## Vendors (primary)

- Splunk: Homepage retrieved 26 Oct 2026 describes a data platform for security and observability that searches telemetry where it lives. Detection content is not described on that page.
- Rapid7: Homepage retrieved 26 Oct 2026 lists MDR, exposure management, attack surface management, SIEM, cloud security, vulnerability management, and threat intelligence as separate offers. None of those blurbs fills a patch, misconfiguration, or detection-content cell.
- Panther: Panther describes itself as a cloud-native SIEM and AI SOC platform on a security data lake, with detection-as-code workflows.
- Elastic: Elastic describes Elastic Security as SIEM, endpoint protection and cloud security in one solution, built on Elasticsearch.
- Artemis Security: New York AI-native security operations platform (founded 2025) that connects to existing sources such as cloud audit logs, identity providers and EDR, learns the customer's environment, writes and tunes its own detections, and turns activity into investigation-ready cases. Launched with $70M in seed and Series A funding.
- Vega: Security analytics platform (founded 2024) built on a federated 'Security Analytics Mesh' that queries data where it sits, in SIEMs, data lakes and object storage, for hunting, detection and triage without migrating data first. Raised $65M in 2025.
- Anomali: Security and IT operations platform that combines SIEM, UEBA, SOAR, XDR and a threat intelligence platform (ThreatStream) on one data lake, pitching native fusion of customer telemetry with threat intelligence.
- Exabeam: SIEM and UEBA vendor that merged with LogRhythm in July 2024 and kept the Exabeam name, offering a cloud-native security operations platform plus a self-managed SIEM for on-premises customers.

## Vendors (adjacent)

- Microsoft
- Google
- AttackIQ
- Rubrik
- Arctic Wolf
- Expel
- Corelight
- Recorded Future
- Securonix
- Avalor
- Cribl
- Tenzir
- DataBahn
- Anvilogic
- Scanner
- Observo AI
- Daylight
- TENEX.AI
- Huntress

## What buyers do instead

- Logs in a data lake with in-house detections. Good enough when: A strong data engineering team and cost pressure on ingest. Breaks when: Detection content, case management, and analyst workflow have to be built and maintained. — hypothesis
- Let the MDR provider own detection. Good enough when: No in-house SOC and endpoint coverage is the main need. Breaks when: Custom detections, cloud and identity coverage, or log retention requirements grow. — hypothesis

## Objections

- "We built our own." — hypothesis
- "Analysts don't need another console." — hypothesis
- "We need to fix telemetry before adding tools." — hypothesis
- "The per-tenant cost kills our margin." — hypothesis

## Triggers

- Ingest bill
- Migration off a legacy SIEM
- The MDR provider misses an incident or can't cover cloud and identity.
- The SIEM contract renews, ingest costs jump, or the team plans a move to a new SIEM or data lake.
- The company funds or hires its first dedicated detection engineers.
- Senior analysts leave, or the SOC can't fill open roles.

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
