Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 7: LockStatus and readLockStatus from .bkit/core/engine/commands/lib.ts:174-214
SOURCE — TASK 7: classifyLockOutcome from .bkit/core/engine/commands/lib.ts:225-235
WROTE — TASK 7: `.bkit/core/engine/commands/lib.test.ts` `readLockStatus parses wait_ms, held_ms and slots and keeps outcome=acquired as gate`
SOURCE — TASK 8: underTestsLock and LockedRun from .bkit/core/engine/commands/workflow/junit.ts:69-93
SOURCE — TASK 8: resolveActiveRun from .bkit/core/engine/commands/lib.ts:549-609
SOURCE — TASK 8: test-span row schema from .bkit/core/engine/commands/workflow/run-facts.ts:116-152 and .bkit/core/engine/commands/workflow/time-split.ts:240-285
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/junit.test.ts` `appendTestSpan is a silent no-op when no IN_PROGRESS workflow run exists`
SOURCE — TASK 8: appendTestRun from .bkit/core/engine/commands/workflow/tests.ts:536-587
SOURCE — TASK 8: runPush from .bkit/core/engine/commands/workflow/branches.ts:995-1012
SOURCE — TASK 8: runWithReceipt from .bkit/core/engine/commands/ci/push-gate.ts:87-120
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span lockWaitMs on an exit-75 give-up and testMs plus lockWaitMs on the retry`
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts`
SOURCE — TASK 7: _lsl_run_write_status from .bkit/templates/scripts/ci/bkit-machine-lock.sh:737-749
SOURCE — TASK 7: tagged v6.2.0 fixture SHA256 4d6ace207f39f8dffb474871bee190b5e61257742bb49204edc0597f38132c72 from tests/fixtures/machine-lock/machine-lock-6.2.0.sh:1
SOURCE — TASK 7: tagged v6.3.0 fixture SHA256 13154206ad284cc7cee063bd4182a8e14eb5dc9aff3238f8a06953b06e10558c from tests/fixtures/machine-lock/machine-lock-6.3.0.sh:1
WROTE — TASK 7: `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` `run writes wait_ms, held_ms and slots to LOCAL_STACK_LOCK_STATUS_FILE across acquired, gave-up, refused and held-too-long runs`
SOURCE — TASK 9: SHIPPED_MACHINE_LOCK_HASHES and migrateMachineLockCopy from .bkit/core/engine/install/modules/core.ts:832-884
WROTE — TASK 9: `.bkit/core/engine/install/modules/core.integration.test.ts` `replaces unedited v6.2.0 and v6.3.0 bkit-machine-lock.sh copies idempotently with dry-run parity`
WROTE — TASK 9: `.bkit/core/engine/install/modules/core.integration.test.ts` `keeps consumer-edited v6.2.0 and v6.3.0 bkit-machine-lock.sh copies lacking wait_ms= and prints the merge warning`
SOURCE — TASK 11: requireOpenPlanTestsStep from .bkit/core/engine/commands/workflow/tests.ts:892-914
SOURCE — TASK 11: ci push-gate --gate flag from .bkit/core/engine/commands/ci/ci.ts:1057-1076
SOURCE — TASK 11: cleanHead and runPushGate from .bkit/core/engine/commands/ci/push-gate.ts:57-70,161-188
SOURCE — TASK 11: devBase origin/dev requirement from .bkit/core/engine/commands/workflow/worktrees.ts:274-277 and .bkit/core/engine/commands/workflow/tests-base.ts:968-975
PASSES — TASK 11: `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts`: all five production test-span emitters (`tests-changed.ts`, `tests.ts`, `tests-base.ts`, `branches.ts`) and push receipt writer (`push-gate.ts`) already landed in TASK 8 and pass end to end once the fixture seeds `build-plan-tests`, creates `origin/dev` before `tests base`, and passes `--gate=${GATE}` to `ci push-gate`
