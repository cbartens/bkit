Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 1: CONFIG_DEFAULTS from .bkit/core/engine/shared/settings.ts:112
WROTE — TASK 1: `.bkit/core/engine/shared/settings.test.ts` `readBkitConfig reads workflows.maxLoadPerCore as a finite number 0 or more, else 1`
SOURCE — TASK 1: SEEDED_BKIT_DEFAULTS from .bkit/core/engine/install/modules/core.ts:605
WROTE — TASK 1: `.bkit/core/engine/install/modules/core.integration.test.ts` `seedBkitDefaults (via seedCorePackageJsonScripts) writes defaults where a key has one and an empty value only for a choice not made`
SOURCE — TASK 2: classifyLockOutcome from .bkit/core/engine/commands/lib.ts:225
WROTE — TASK 2: `.bkit/core/engine/commands/lib.test.ts` `tests-lock status file a load-high give-up is a lock wait only with exit 75 or a collapsed exit`
SOURCE — TASK 2: classify from .bkit/core/engine/commands/workflow/runtime.ts:89
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/junit.test.ts` `waitForRoom starts at once while the 1-minute load is below the limit`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/junit.test.ts` `waitForRoom polls until the load falls below the limit and reports the seconds waited`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/junit.test.ts` `waitForRoom gives up at the deadline naming the reading, the limit and the seconds waited`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/junit.test.ts` `waitForRoom writes the waiting note at the first high reading and then once per minute, not on every poll`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/junit.test.ts` `waitForRoom is skipped under CI=true through the real classify, at maxLoadPerCore 0 and under BKIT_LOAD_CHECKED`
SOURCE — TASK 3: runGateUnderLock from .bkit/core/engine/commands/workflow/junit.ts:99
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/junit.test.ts` `runGateUnderLock never starts the command when the load wait gives up, writes the give-up line into its log and writes the load-high status file`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/junit.test.ts` `runGateUnderLock hands the command BKIT_LOAD_CHECKED=1 and the remaining budget as LOCAL_STACK_LOCK_WAIT_S`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/tests-changed.test.ts` `tests changed changed-since exits 81 with the load reading as lockHolder and runs no gate`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/tests-changed.test.ts` `tests changed prints the waiting-for-room note while it waits`
SOURCE — TASK 3: runPushGate from .bkit/core/engine/commands/ci/push-gate.ts:161
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/branches-lock.integration.test.ts` `branches push through a real pre-push lock branches push exits 81 with the load reading when the hook's push gate gives up on load`
SOURCE — TASK 4: pushToDev from .bkit/core/engine/commands/land.ts:204
PASSES — TASK 4: `.bkit/core/engine/commands/land.test.ts` `pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check`: `runGateUnderLock` in `.bkit/core/engine/commands/workflow/junit.ts:99` does not enforce the load limit yet (TASK 3), so `pushToDev` runs its landing gate and pushes before TASK 3 lands
SOURCE — TASK 5: tests run --file from .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts:317
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `tests lock through a consumer's wrapped gate tests run under a limit below the real load exits 81 with the reading and runs no gate, and under a limit far above it runs the gate`
WROTE — TASK 1: `.bkit/core/engine/shared/settings.test.ts` `readBkitConfig reads workflows.maxLoadPerCore as a finite number 0 or more, else 1`
WROTE — TASK 2: `.bkit/core/engine/commands/lib.test.ts` `tests-lock status file a load-high give-up is a lock wait only with exit 75 or a collapsed exit`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/junit.test.ts` `waitForRoom starts at once while the 1-minute load is below the limit`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/junit.test.ts` `waitForRoom polls until the load falls below the limit and reports the seconds waited`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/junit.test.ts` `waitForRoom gives up at the deadline naming the reading, the limit and the seconds waited`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/junit.test.ts` `waitForRoom writes the waiting note at the first high reading and then once per minute, not on every poll`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/junit.test.ts` `waitForRoom is skipped under CI=true through the real classify, at maxLoadPerCore 0 and under BKIT_LOAD_CHECKED`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/junit.test.ts` `runGateUnderLock never starts the command when the load wait gives up, writes the give-up line into its log and writes the load-high status file`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/junit.test.ts` `runGateUnderLock hands the command BKIT_LOAD_CHECKED=1 and the remaining budget as LOCAL_STACK_LOCK_WAIT_S`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/tests-changed.test.ts` `tests changed changed-since exits 81 with the load reading as lockHolder and runs no gate`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/tests-changed.test.ts` `tests changed prints the waiting-for-room note while it waits`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/branches-lock.integration.test.ts` `branches push through a real pre-push lock branches push exits 81 with the load reading when the hook's push gate gives up on load`
PASSES — TASK 4: `.bkit/core/engine/commands/land.test.ts` `pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check`: `runGateUnderLock` in `.bkit/core/engine/commands/workflow/junit.ts:99` does not enforce the load limit yet (TASK 3), so `pushToDev` runs its landing gate and pushes before TASK 3 lands
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `tests lock through a consumer's wrapped gate tests run under a limit below the real load exits 81 with the reading and runs no gate, and under a limit far above it runs the gate`
WROTE — TASK 1: `.bkit/core/engine/install/modules/core.integration.test.ts` `seedBkitDefaults (via seedCorePackageJsonScripts) writes defaults where a key has one and an empty value only for a choice not made`
