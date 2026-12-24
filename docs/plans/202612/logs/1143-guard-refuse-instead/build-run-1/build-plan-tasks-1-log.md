Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 1: Tell a chat from a workflow or managed run — guardrails-context.js added (guardContext, withGuardContext); 7 context tests pass; instructions-sources.test.ts passes; slop override added (.bkit/core/hooks/guardrails-context.js)
DONE — TASK 2: Make the hold-once store report a retry, and log each retry privately — adviseOnceDelivery returns retried and storeError; guardrails-retry.js added (redactCommand, logRetry, holdOrRetry); 3 unit and 6 integration tests pass; fixture tests/fixtures/guard-tiers/refuse-once.json not created because the recorded tests use inline constants
BLOCKED — TASK 3: Move the always-refused commands into the hard-deny tier — code done and its 7 tests pass (guardrails-tiers.test.ts 6, parity publish test; parity file 103 pass; shell-permissions.test.ts, instructions-sources.test.ts, guardrails-antigravity and tsc pass). Not verified: the auto-mode classifier refused runs of index.integration.test.ts, gateguard-dogfood.integration.test.ts, settings-ask-rules.test.ts; upgrade.integration.test.ts not run; mirror re-render (upgrade) and T6 mirror tests wait for the orchestrator; tests/fixtures/guard-tiers/hard.json not created (tests use inline constants); pnpm bkit:slop:delta not run
