# incident-patterns-v1 (pinned copy)

Copied unchanged from [technical-docs-platform](https://github.com/heyfunwhoa/technical-docs-platform) `contracts/` at commit `182649d` (draft PR #103, not yet merged). Technical Docs owns this contract; don't edit these files here except `validate.d.mts`, the local type declaration.

`lib/incident-patterns.test.ts` runs the validator on the generated export, so a drifting export fails in the producer's own tests. When the contract changes upstream, copy the new files and update the commit above.
