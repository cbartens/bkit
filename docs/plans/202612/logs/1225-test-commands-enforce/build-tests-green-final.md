Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1225-test-commands-enforce-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/shared/settings.test.ts` "readBkitConfig reads workflows.maxLoadPerCore as a finite number 0 or more, else 1" | red | passed |
| 1 | `.bkit/core/engine/install/modules/core.integration.test.ts` "seedBkitDefaults (via seedCorePackageJsonScripts) writes defaults where a key has one and an empty value only for a choice not made" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/junit.test.ts` "waitForRoom starts at once while the 1-minute load is below the limit" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/junit.test.ts` "waitForRoom polls until the load falls below the limit and reports the seconds waited" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/junit.test.ts` "waitForRoom gives up at the deadline naming the reading, the limit and the seconds waited" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/junit.test.ts` "waitForRoom writes the waiting note at the first high reading and then once per minute, not on every poll" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/junit.test.ts` "waitForRoom is skipped under CI=true through the real classify, at maxLoadPerCore 0 and under BKIT_LOAD_CHECKED" | red | passed |
| 2 | `.bkit/core/engine/commands/lib.test.ts` "tests-lock status file a load-high give-up is a lock wait only with exit 75 or a collapsed exit" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/junit.test.ts` "runGateUnderLock never starts the command when the load wait gives up, writes the give-up line into its log and writes the load-high status file" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/junit.test.ts` "runGateUnderLock hands the command BKIT_LOAD_CHECKED=1 and the remaining budget as LOCAL_STACK_LOCK_WAIT_S" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests-changed.test.ts` "tests changed changed-since exits 81 with the load reading as lockHolder and runs no gate" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests-changed.test.ts` "tests changed prints the waiting-for-room note while it waits" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/branches-lock.integration.test.ts` "branches push through a real pre-push lock branches push exits 81 with the load reading when the hook's push gate gives up on load" | red | passed |
| 4 | `.bkit/core/engine/commands/land.test.ts` "pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check" | passed-accepted | passed |
| 5 | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` "tests lock through a consumer's wrapped gate tests run under a limit below the real load exits 81 with the reading and runs no gate, and under a limit far above it runs the gate" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/tests.test.ts` "bkit tests red / green red exits 81 on a load give-up, runs no lint or test file and writes no red row" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/tests.test.ts` "bkit tests red / green green exits 81 on a load give-up and writes no audit row" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "bkit-local-gate-audit (#437) every tests red and tests green call site routes exit 81 to a re-run of its block" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "tests base --diagnose shares one wait budget across multiple failing test files" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/junit.test.ts` "runTestFile honours an explicit budgetS and returns waitedS" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/junit.test.ts` "resolveLoadBudgetS falls back to 60 on NaN, Infinity or overflowing env digit strings" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/junit.test.ts` "waitForRoom never passes NaN or Infinity to sleep on a non-finite budget" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "tests base redacts a tests-lock gave-up holder path from the base-commit reason" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run" | red | passed |

## Gaps

None.

## Already landed

- Task 4 `.bkit/core/engine/commands/land.test.ts` "pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check" — passed at the group's red, and the tests step accepted it: `runGateUnderLock` in `.bkit/core/engine/commands/workflow/junit.ts:99` does not enforce the load limit yet (TASK 3), so `pushToDev` runs its landing gate and pushes before TASK 3 lands; no red is due
