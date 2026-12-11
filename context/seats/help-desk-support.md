---
id: "help-desk-support"
type: "seat"
name: "Help desk / support lead"
kind: "stakeholder"
function: "it"
sourcedPains: 1
pains: 3
---

# Help desk / support lead

Resolve tickets fast, including password, MFA and account recovery requests from employees or customers.

## Typical titles

- ic: Customer Support Agent, Support Operations Agent
- senior-ic: Senior Customer Support Agent, Lead Customer Support Agent
- manager: Customer Support Manager, Support Operations Manager
- director: Director of Customer Support, Head of Customer Support

## Owns categories

_None recorded._

## Pains

- Attackers call the help desk posing as employees to get passwords or MFA reset — sourced ([Cybersecurity and Infrastructure Security Agency](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a))
- Identity checks slow resets and push up handle time — hypothesis
- Customer account recovery is a path for account takeover — hypothesis

## Objections

- "Stronger caller checks will slow every ticket." Usually about: The desk is measured on handle time; any extra step hurts its numbers. Reframe to test: Apply the stronger check only to password and MFA resets, and show the handle-time change on those tickets alone. — hypothesis

## Qualification questions

- How does the desk verify a caller before resetting a password or MFA? Good fit if: Knowledge questions or a callback to a number on file only. (high weight, hypothesis)
- Is the desk outsourced, and does the provider own the reset process? Poor fit if: A provider contract that sets the process. (medium weight, hypothesis)
- Can agents reset MFA or move it to a new device on a phone call? Good fit if: MFA resets with no out-of-band check. (high weight, hypothesis)

## Buying triggers

- Account takeover or sign-up fraud against customers rises sharply. — hypothesis
- A caller impersonating an employee gets, or nearly gets, a password or MFA reset from the help desk. — sourced ([Cybersecurity and Infrastructure Security Agency](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a))

## Not a fit when

- Resets are fully self-service and agents can't reset MFA
- The desk is outsourced and the provider owns the process

## Don't assume

- That the help desk can buy anything; the CIO, IT ops or support leader usually does
- That IT service desk and customer support are the same team

_Generated from typed data in heyfunwhoa/security-market-map. Hypotheses are untested until field notes support them._
