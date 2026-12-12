---
id: "cto"
type: "seat"
name: "CTO / VP of engineering"
kind: "persona"
function: "engineering"
sourcedPains: 3
pains: 5
---

# CTO / VP of engineering

Engineering strategy and delivery; co-sponsors platform and developer-security buys and can veto tools engineers won't adopt.

## Typical titles

- vp: VP of Engineering
- c-level: CTO, Chief Technology Officer, Chief Engineer

## Owns categories

- Application security posture (`aspm`)
- Secrets management (`secrets-management`)
- Container and Kubernetes security (`container-security`)
- Infrastructure-as-code security (`iac-security`)
- Cloud-native application protection (`cnapp`)
- Security data pipeline platforms (SDPP) (`security-data-pipelines`)

## Pains

- Security work competes with the product roadmap for the same engineers — hypothesis
- Security tools that aren't developer-friendly slow delivery — sourced ([Invicti (quoting Latio Tech)](https://www.invicti.com/blog/web-security/latio-2026-application-security-market-report-the-move-to-outcome-driven-platforms))
- Engineers lose hours each week triaging false positives and duplicate findings — sourced ([JFrog (press release)](https://jfrog.com/press-room/idc-study-shows-growing-developer-focus-on-software-security-impacting-competitive-advantage/))
- Enterprise deals stall or slip when security proof arrives late — sourced ([Vanta](https://vanta.com/resources/security-communication-report))
- AI coding tools and agents reach production systems before anyone sets access rules — hypothesis

## Objections

- "It's not in this year's budget." Usually about: No clear owner for the spend, or the problem hasn't been tied to a risk the board tracks. Reframe to test: Find whose existing budget this replaces or protects, and tie the problem to an exposure already on the risk register. — sourced
- "We built our own." Usually about: Pride of ownership, plus doubt that a product fits their edge cases. Reframe to test: Ask what it costs to maintain, who owns it if that engineer leaves, and what it doesn't cover yet. — hypothesis
- "Developers will ignore it or route around it." Usually about: Past tools blocked builds or flooded tickets. Reframe to test: Start with high-confidence findings routed to the owning team, and measure fix rate before adding blocking checks. — hypothesis
- "We'll deal with SBOMs when customers make us." Usually about: No current pressure, and unclear value. Reframe to test: Ask which customers or regulations will ask first, and what generating it on demand would cost then. — hypothesis
- "It's not on this quarter's roadmap." Usually about: Roadmap slots are committed to revenue features; security work has no sponsor in product planning. Reframe to test: Tie it to a named deal or customer ask, and show how much engineering time it removes rather than adds. — hypothesis

## Qualification questions

- Are enterprise deals blocked by security questionnaires or audits? Good fit if: Lost or delayed deals tied to security. (high weight, hypothesis)
- Does security work compete with roadmap for the same engineers? Good fit if: Security tickets displacing features. (medium weight, hypothesis)
- Is the company pre-product with no customers? Poor fit if: No production systems. (medium weight, hypothesis)
- Are engineers already using AI coding agents with access to production or customer data? Good fit if: Agent access with no approval or audit path. (medium weight, hypothesis)

## Buying triggers

- The company needs its first SOC 2 or ISO 27001 to close enterprise deals. — hypothesis
- Security questionnaires start blocking or slowing enterprise deals. — sourced ([Vanta](https://vanta.com/resources/security-communication-report))
- An enterprise prospect asks for SSO, SCIM provisioning or audit logs before signing. — hypothesis
- The company hires its first AppSec or product security engineer. — hypothesis
- Teams start deploying AI agents or MCP servers with access to internal systems. — hypothesis
- A large funding round sets expectations for enterprise readiness. — hypothesis

## Not a fit when

- Security reports to the CIO and engineering never sees the tool
- A dedicated CISO owns the budget and the CTO only signs off on integration

## Don't assume

- That the CTO owns security budget at mid-market and enterprise companies
- That a title of VP Engineering means the same scope as CTO
- That developer-friendly marketing satisfies the CTO without a pilot

_Generated from typed data in heyfunwhoa/security-market-map. Hypotheses are untested until field notes support them._
