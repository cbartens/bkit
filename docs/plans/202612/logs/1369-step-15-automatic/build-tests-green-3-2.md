Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1369-step-15-automatic-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` "registers bkit-build-test-proof in § Models with xhigh effort and 100 maxTurns" | red | passed |
| 6 | `.bkit/core/engine/render/models.test.ts` "pairs all 28 Opus roles with Astra and all 13 Sonnet roles with Sol" | red | passed |
| 6 | `.bkit/core/engine/render/hosts.test.ts` "no shipped bkit prompt source contains autoCompactWindow" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Step 15 wires bkit tests replay, @bkit-build-test-proof untrusted context, single retry, and build-test-proof steps finish" | red | passed |
| 7 | `.bkit/core/engine/checks/status-holes.test.ts` "recognizes conditional build-test-proof step including post-replay Decision Pause before build-summary" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/untrusted-fence.test.ts` "bkit-build.md names build-unproven-evidence untrusted input on the Context: line above Read:" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/summary.test.ts` "renders side-by-side Test Proofs table when test-proof rows exist and omits it on clean builds" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "computes outcome.build.testProof counters from test-replay-receipt and test-proof rows" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "counts load-high tests-replay test-span waitMinutes and giveUps in outcome.testsLock" | red | passed |
| 9 | `.bkit/core/engine/ledgers/telemetry.test.ts` "validates outcome.build.testProof counters and rejects unknown replaySkippedByReason keys" | red | passed |
| 9 | `.bkit/core/engine/commands/analysis.test.ts` "aggregates and surfaces outcome.build.testProof counters in bkit stats output" | red | passed |
| 10 | `scripts/harvest/bkit-harvest.test.mjs` "validates outcome.build.testProof telemetry rows and rejects unknown replaySkippedByReason keys in harvest" | red | passed |
| 10 | `scripts/harvest/bkit-harvest.test.mjs` "surfaces outcome.build.testProof counters in harvest stats report" | red | passed |

## Gaps

None.
