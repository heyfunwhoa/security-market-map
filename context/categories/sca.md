---
id: "sca"
type: "category"
name: "Software composition analysis"
layer: "core"
vendors: 28
---

# Software composition analysis

Known vulnerabilities and license risk in dependencies. This is not IT vulnerability management of servers, and it is not a secret scanner, though the same pull request can contain all three.

**Buyer question:** Which libraries are we shipping, and which of those findings are reachable?

**Usual owner:** AppSec or product security.

**Budget source:** AppSec tooling.

## Owning seats

- AppSec lead (`appsec`)
- Engineering manager (`engineering-manager`)
- Security champion (`security-champion`)
- Software supply-chain security (`supply-chain-security`)
- Software developer (`developer`)

## Who vendors sell to

From 4 vendors' own pages, mapped to seats editorially. Vendor audience, not proof of who buys.

- AppSec lead (`appsec`): 4 of 4 vendors
- Software developer (`developer`): 4 of 4 vendors

## Vendors (primary)

- Snyk: Developer-first AppSec incumbent for code, dependencies, containers and IaC, now positioned as an AI Trust Platform. Added AI agent security research and MCP scanning through its Jun 2025 acquisition of Invariant Labs, and built out Evo, its AI security line: AI-SPM (GA Mar 2026), Agentic Development Security for coding agents on developer machines (GA Jun 2026), Continuous Offensive Security (GA Aug 2026) and Agentic AppSec agents (preview, Oct 2026). Snyk says Evo drives 60% of new deals. Growth has slowed (2025 revenue $309.2M, up 11%, per UK filings) and leadership is in transition: an interim CEO since 2026, with founder Guy Podjarny back as chairman.
- Checkmarx: Homepage retrieved 26 Oct 2026 says SAST runs in the IDE and CI, and that secrets detection blocks credentials before they enter Git. SCA is named as flagging risky dependencies and is not a vulnerable-dependency cell.
- Veracode: AppSec testing vendor. Often met in established programs. No capability cell is filled.
- Mend: Named on SCA and SAST shortlists. Former name WhiteSource. No dependency claim is checked.
- Endor Labs: AppSec platform that began in open-source dependency security and now covers source code, dependencies and container images, using reachability analysis to cut noise. AURI brings free Skills, MCP and CLI tools to developers and coding agents, and coding-agent governance adds hook-based allow or deny. Co-founded by CEO Varun Badhwar and Dimitri Stiliadis; a backer of the Opengrep fork.
- Aikido Security: Developer-first security platform founded in Ghent, spanning code, cloud, runtime and offensive testing, with autofix. Added Device Protection for developer workstations, an MCP server for coding agents and, in Oct 2026, Noon for workforce security including AI governance. Initiated the Opengrep fork of Semgrep CE. Raised a $370M Series C at a $4B valuation in Dec 2026.
- Socket: Open-source supply-chain security focused on malicious and risky packages rather than CVE lists alone: SCA, threat intel, an install-time firewall and Socket Zero patches. Acquired Secure Annex in Apr 2026 to extend coverage to browser and editor extensions, MCP servers and AI tools. Founded in 2020 by CEO Feross Aboukhadijeh; $1B valuation in May 2026.
- Labrador Labs: Software supply chain security vendor for SBOM generation, open-source vulnerability detection and license compliance.

## Vendors (adjacent)

- GitHub
- Semgrep
- Aqua Security
- Cycode
- Synopsys
- Chainguard
- Scribe Security
- Jit
- Xygeni
- OX Security
- Kusari
- Stacklok
- Black Duck
- Codacy
- Raven
- Cloudsmith
- Nullify
- Karambit.AI
- Whitespots
- Oligo Security

## What buyers do instead

- Dependency alerts from the code host. Good enough when: One code host and basic known-vulnerability alerts are enough. Breaks when: Reachability, licenses, or SBOM requests from customers matter. — hypothesis

## Objections

- "The open-source tool is good enough." — hypothesis
- "Developers will ignore it or route around it." — hypothesis
- "We'll deal with SBOMs when customers make us." — hypothesis

## Triggers

- Dependency incident
- SCA consolidation
- The company hires its first AppSec or product security engineer.

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
