# Oasis Security and Cyera Identity

Candidate market research, checked December 5, 2026. Editorial owner: Stack Atlas maintainer. Recheck by January 15, 2027, or when product packaging or enforcement coverage changes. Product descriptions below are paraphrased vendor reports. The proposed buyers, budgets and evaluation are editorial hypotheses.

## Where it fits

A security team discovers that a service account or AI agent can reach sensitive data. It needs to establish who owns the identity, what it uses, and whether access should expire or be revoked. A platform team building an agent faces a related question: which actions should the agent be allowed to take for a particular user or task?

Start at [NHI and workload identity](https://security-market-map.vercel.app/categories/nhi). Follow [agent identity](https://security-market-map.vercel.app/categories/agent-identity) for delegated authority or [DSPM](https://security-market-map.vercel.app/categories/dspm) when the sensitivity of reachable data drives the project. The [existing Oasis vendor record](https://security-market-map.vercel.app/vendors/oasis) retains its original ID.

## Company and product

Cyera announced the completed acquisition of Oasis Security on September 3, 2026 and valued the transaction at $1 billion. Oasis is the historical vendor name. Cyera Identity is the current product name. The acquisition value supplies market context; customer spend, market size and product adoption require separate evidence. [Cyera closing announcement](https://www.cyera.com/press-releases/cyera-completes-acquisition-of-oasis-security) · [Atlas acquisition case study](https://security-market-map.vercel.app/case-studies/cyera-oasis)

| Buyer problem | Published product approach | Evidence to ask for |
| --- | --- | --- |
| Which machine identities expose sensitive data? | Cyera describes discovering non-human identities and connecting ownership and use to the data each identity can reach. [Cyera Identity](https://www.cyera.com/platform/identity) | Trace one service account to its owner and reachable data. Show what was inferred from permissions and what was observed in use. |
| Can an agent get limited access for one task? | Oasis describes evaluating the requested action against policy and granting short-lived, scoped access. Cyera describes revoking access when the task ends. [Oasis Agentic Access Management](https://www.oasis.security/agentic-access-management) · [Cyera Identity](https://www.cyera.com/platform/identity) | Name the connector, enforcement point and downstream credential. Show a permitted read, a denied change and what happens to the grant when the task ends. |

## When Descope or Hush enters the evaluation

For an internal assistant that reads customer records, all three could be evaluated on whether the assistant can read an approved record while a write is denied. **Descope** makes sense when engineering is connecting an agent to APIs and needs identity and delegated credentials built into the application. **Hush** makes sense when security needs an accountable agent owner, scoped access and a gateway decision. **Cyera Identity** makes sense when the starting question is which existing identities can reach sensitive data and whether that exposure can inform an access decision. These are scenarios for testing product overlap. Customer shortlists, control parity and win rates remain unknown. [Descope Agentic Identity Hub](https://docs.descope.com/agentic-identity-hub) · [Hush agent access](https://www.hush.security/hush-for-ai-agents/) · [Cyera Identity](https://www.cyera.com/platform/identity)

**Likely budget to test.** Start with IAM or cloud security for service-account ownership and lifecycle. Test data security when sensitive-data exposure drives the project, or AI platform engineering when an agent rollout is waiting for authorization. Ask which team can fund the first workflow and who can approve production enforcement. Enterprise pricing, standalone licensing, and coverage for any specific connector require confirmation.

**Unresolved integration question.** In a supported environment, can changing only the data classification change the live allow/deny decision for the same agent, user and task? Request a dated demonstration and the decision log. A combined portfolio and a shared inventory do not by themselves demonstrate that workflow.

[Return to the agent and workload identity shortlist](agent-workload-identity-shortlist.md).
