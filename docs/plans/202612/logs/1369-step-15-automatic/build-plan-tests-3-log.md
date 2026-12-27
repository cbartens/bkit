Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
WROTE — TASK 6: `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` `registers bkit-build-test-proof in § Models with xhigh effort and 100 maxTurns`
WROTE — TASK 6: `.bkit/core/engine/render/models.test.ts` `pairs all 28 Opus roles with Astra and all 13 Sonnet roles with Sol`
WROTE — TASK 6: `.bkit/core/engine/render/hosts.test.ts` `no shipped bkit prompt source contains autoCompactWindow`
SOURCE — TASK 7: WORKFLOW_STEPS.build from .bkit/core/engine/commands/workflow/step-table.ts:62
SOURCE — TASK 7: contractUnits and check from .bkit/core/engine/checks/status-holes.ts:515
WROTE — TASK 7: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Step 15 wires bkit tests replay, @bkit-build-test-proof untrusted context, single retry, and build-test-proof steps finish`
WROTE — TASK 7: `.bkit/core/engine/checks/status-holes.test.ts` `recognizes conditional build-test-proof step including post-replay Decision Pause before build-summary`
WROTE — TASK 7: `.bkit/core/engine/audits/workflows/untrusted-fence.test.ts` `bkit-build.md names build-unproven-evidence untrusted input on the Context: line above Read:`
SOURCE — TASK 8: TestProofRow from .bkit/core/engine/commands/workflow/test-proof.ts:108
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/summary.test.ts` `renders side-by-side Test Proofs table when test-proof rows exist and omits it on clean builds`
SOURCE — TASK 9: TestReplayReceiptRow and TestProofRow from .bkit/core/engine/commands/workflow/test-proof.ts:87
SOURCE — TASK 9: testsLockBlock and buildBlock from .bkit/core/engine/commands/workflow/run-facts.ts:139
SOURCE — TASK 9: BuildBlock from .bkit/core/engine/ledgers/telemetry.ts:628
SOURCE — TASK 9: runAnalysis from .bkit/core/engine/commands/analysis.ts:1208
WROTE — TASK 9: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `computes outcome.build.testProof counters from test-replay-receipt and test-proof rows`
WROTE — TASK 9: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `counts load-high tests-replay test-span waitMinutes and giveUps in outcome.testsLock`
WROTE — TASK 9: `.bkit/core/engine/ledgers/telemetry.test.ts` `validates outcome.build.testProof counters and rejects unknown replaySkippedByReason keys`
WROTE — TASK 9: `.bkit/core/engine/commands/analysis.test.ts` `aggregates and surfaces outcome.build.testProof counters in bkit stats output`
SOURCE — TASK 10: validateTotals and renderReport from scripts/harvest/bkit-harvest.mjs:2190
WROTE — TASK 10: `scripts/harvest/bkit-harvest.test.mjs` `validates outcome.build.testProof telemetry rows and rejects unknown replaySkippedByReason keys in harvest`
WROTE — TASK 10: `scripts/harvest/bkit-harvest.test.mjs` `surfaces outcome.build.testProof counters in harvest stats report`
