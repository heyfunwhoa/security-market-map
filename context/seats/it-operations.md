---
id: "it-operations"
type: "seat"
name: "IT operations / systems administrator"
kind: "stakeholder"
function: "it"
sourcedPains: 1
pains: 3
---

# IT operations / systems administrator

Keep endpoints, directory, SaaS, backups, and patches running.

## Typical titles

- ic: IT Operations Administrator, IT Administrator
- senior-ic: Senior IT Operations Administrator, Lead IT Operations Administrator
- manager: IT Operations Manager, IT Manager
- director: Director of IT Operations, Head of IT Operations

## Owns categories

_None recorded._

## Pains

- Edge device patches take weeks, and many never fully land — sourced ([HIPAA Journal](https://www.hipaajournal.com/verizon-dbir-2025/))
- Every security tool adds agents and tickets — hypothesis
- Too few people for patching and access requests — hypothesis

## Objections

- "Our backups are fine." Usually about: Backups exist, but recovery hasn't been tested under attack. Reframe to test: Ask when a full restore was last tested, and whether the attacker's credentials could reach the backups. — hypothesis
- "My team will end up supporting this." Usually about: Security tools create tickets and agents for IT. Reframe to test: Ask who deploys, maintains, and answers tickets, and agree on it before buying. — hypothesis
- "HR data isn't clean enough to drive access." Usually about: Joiner, mover and leaver events in HR are late or wrong. Reframe to test: Start with leavers and contractors, where late changes create the most risk. — hypothesis
- "Stronger caller checks will slow every ticket." Usually about: The desk is measured on handle time; any extra step hurts its numbers. Reframe to test: Apply the stronger check only to password and MFA resets, and show the handle-time change on those tickets alone. — hypothesis

## Qualification questions

- Will IT deploy and support the tool? Good fit if: IT owns agents and endpoint deployment. (high weight, hypothesis)
- Are patching and access requests backlogged? Good fit if: Ticket queues growing. (medium weight, hypothesis)
- Is IT fully outsourced? Poor fit if: An MSP runs all IT operations. (low weight, hypothesis)

## Buying triggers

- A caller impersonating an employee gets, or nearly gets, a password or MFA reset from the help desk. — sourced ([Cybersecurity and Infrastructure Security Agency](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a))
- A VPN, firewall, or other edge device the company runs is being actively exploited. — sourced ([HIPAA Journal](https://www.hipaajournal.com/verizon-dbir-2025/))

## Not a fit when

_None recorded._

## Don't assume

_None recorded._

_Generated from typed data in heyfunwhoa/security-market-map. Hypotheses are untested until field notes support them._
