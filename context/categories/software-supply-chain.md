---
id: "software-supply-chain"
type: "category"
name: "Software supply chain"
layer: "core"
vendors: 29
---

# Software supply chain

The path from a dependency, image, or build to what runs in production. SCA, SBOM, and secrets detection are pieces of it. A supply-chain product is not a SAST scanner and not a vault unless the quote says so.

**Buyer question:** What went into the build, and can we say where a package came from?

**Usual owner:** AppSec or platform security.

**Budget source:** AppSec or platform. Often a different renewal from the corporate vulnerability scanner.

## Owning seats

- Software supply-chain security (`supply-chain-security`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

- Chainguard: Supplies hardened open-source artifacts rather than scanning: minimal zero-CVE container images, libraries, OS packages and VMs, plus hardened CI/CD workflows and AI agent skills through Chainguard Repository (Mar 2026). Founded in 2021 by ex-Google engineers; raised a $356M Series D at $3.5B and a $280M growth round in 2025.
- Endor Labs: AppSec platform that began in open-source dependency security and now covers source code, dependencies and container images, using reachability analysis to cut noise. AURI brings free Skills, MCP and CLI tools to developers and coding agents, and coding-agent governance adds hook-based allow or deny. Co-founded by CEO Varun Badhwar and Dimitri Stiliadis; a backer of the Opengrep fork.
- Scribe Security: Supply-chain and attestation candidate. An SBOM is not proof the build was protected.
- Jit: Developer-first AppSec bundle (SAST, SCA, IaC, secrets, containers, SBOM) that later moved toward an AI context graph. Acquired by Torq in May 2026, which is folding the context graph into its AI SOC platform. Not a corporate VM scanner.
- Arnica: Pipelineless AppSec platform connected directly to source control, covering secrets, SCA and AI SAST. Its Arnie suite adds agentic rules that govern what coding agents (Copilot, Cursor, Claude Code) may do, plus an inventory of MCPs and skills. CEO and co-founder Nir Valtman; a backer of the Opengrep fork.
- Xygeni: Software supply-chain vendor. No SBOM or malware claim is checked.
- OX Security: Supply-chain and ASPM candidate. Unverified.
- Kusari: Supply-chain vendor associated with dependency and build policy. No policy claim is checked.
- Stacklok: Supply-chain and open-source trust vendor. Not a secrets vault.
- Legit Security: Agentic AppSec and ASPM platform that maps applications, pipelines and code ownership and uses AI agents to prepare fixes. VibeGuard runs on developer endpoints to discover coding agents and block dangerous commands, MCP servers and skills. Founded in 2020 by Roni Fuchs, Liav Caspi and Lior Barak; a backer of the Opengrep fork.
- Socket: Open-source supply-chain security focused on malicious and risky packages rather than CVE lists alone: SCA, threat intel, an install-time firewall and Socket Zero patches. Acquired Secure Annex in Apr 2026 to extend coverage to browser and editor extensions, MCP servers and AI tools. Founded in 2020 by CEO Feross Aboukhadijeh; $1B valuation in May 2026.
- Sonatype: Sonatype helps software teams review the open source components requested by their developers and build systems.
- Cloudsmith: Cloud artifact management platform for packages, container images and ML models in 30+ formats, with vulnerability and malware scanning and OPA-based policy.
- Karambit.AI: Binary static analysis that checks compiled software for safety, security and functionality behaviors without source code, producing a Software Bill of Behaviors.
- BoostSecurity: DevSecOps automation for CI/CD pipeline and software supply chain security, with ASPM.

## Vendors (adjacent)

- GitGuardian
- Cycode
- Mend
- Aikido Security
- Apiiro
- RapidFort
- Knostic
- Bloom Security
- Glow
- Manifold
- BlueFlag Security
- Labrador Labs
- RunSafe Security
- Exein

## What buyers do instead

- Generate SBOMs on request. Good enough when: Few customers ask and releases are infrequent. Breaks when: Customers or regulators expect continuous attestations and build integrity. — hypothesis

## Objections

- "We'll deal with SBOMs when customers make us." — hypothesis

## Triggers

- A malicious package
- A customer asking for an SBOM

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
