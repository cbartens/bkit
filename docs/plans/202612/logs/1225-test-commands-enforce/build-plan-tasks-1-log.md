Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 1: Add the maxLoadPerCore setting and seed it into every consumer — added maxLoadPerCore to BkitConfig/CONFIG_DEFAULTS/readBkitConfig and seeded it in SEEDED_BKIT_DEFAULTS; unit and integration tests pass (.bkit/core/engine/shared/settings.ts, .bkit/core/engine/install/modules/core.ts)
DONE — TASK 2: Add waitForRoom and the load-high outcome — added BKIT_LOAD_CHECKED, loadLimit, waitForRoom in junit.ts and load-high classification + writeLockStatus in lib.ts; all 6 tests pass (.bkit/core/engine/commands/workflow/junit.ts, .bkit/core/engine/commands/lib.ts)
DONE — TASK 3: Check the load before every gate that runGateUnderLock starts — wired waitForRoom into runGateUnderLock, passed note writers in tests-changed.ts and push-gate.ts, updated verb summaries and vitest.setup.ts; all 3 test files (72 tests) pass (.bkit/core/engine/commands/workflow/junit.ts, .bkit/core/engine/commands/workflow/tests-changed.ts, .bkit/core/engine/commands/ci/push-gate.ts, .bkit/core/engine/commands/workflow/branches.ts, vitest.setup.ts)
DONE — TASK 4: Keep landing gates out of the load check (Q7 B) — added skipLoadCheck option to runPushGate setting BKIT_LOAD_CHECKED=1 and passed it from checkLanding and gateMerged; land.test.ts (46 tests) passes (.bkit/core/engine/commands/ci/push-gate.ts, .bkit/core/engine/commands/land.ts, .bkit/core/engine/commands/workflow/workflows.ts)
DONE — TASK 5: Show the load wait in bkit tests run — passed ctx.log note writer to runGateUnderLock, printed load-high give-up line on stderr, updated summary and lockHolder description in tests.ts; tests-lock.integration.test.ts (25 tests) passes (.bkit/core/engine/commands/workflow/tests.ts)
