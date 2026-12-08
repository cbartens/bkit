Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Code step bypasses `requireOpenPlanTestsStep` and `steps finish` guards by committing a forged `build-plan-tests` row with default `bkit steps done --commit=auto` and re-recording a tampered planned test via `bkit tests red`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:2240`
  - **DONE WHEN:** `stepsCommand.verbs.done.run` in `.bkit/core/engine/commands/workflow/steps.ts` refuses `workflow === "build" && step === PLAN_TESTS_STEP` with `CommandError(EXIT.USAGE, ...)` (exit 2) before calling `writeStepRow` or committing, so a code step cannot use `bkit steps done --workflow=build --step=build-plan-tests --group={GROUP} --message="..."` (whose default `--commit=auto` skips `steps finish`'s `sourceTouched` and `touchedTests` checks at `steps.ts:1799-1850` and writes a committed row without `uncommitted: true` at `steps.ts:845`) to reopen `bkit tests red` and clear `bkit steps finish --step=build-plan-tasks` exit 11; `requireOpenPlanTestsStep` keeps its `r.uncommitted === true` guard (`tests.ts:979`) for `bkit steps finish --step=build-plan-tests --commit=none`, and the Task 2 integration test in `planned-test-lock.integration.test.ts` exercises an uncommitted `steps finish --step=build-plan-tests --commit=none` row (or asserts `steps done` exit 2) accordingly. Cross-ref: `docs/security.md` § Trust boundaries and § Input validation; `.bkit/core/.bkit/cli.md` § `tests` (`red` exit 2); `.agents/rules.md` § Project Goals (Checks over instructions).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `blocks a code step from reopening tests red with a committed steps done build-plan-tests row` fails on `bkit steps done --workflow=build --step=build-plan-tests --file=... --group=2 --message=...` exiting 0 and committing a row without `uncommitted: true`, letting `bkit tests red` overwrite the planned-test baseline so `bkit steps finish --step=build-plan-tasks` exits 0 instead of 11
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `refuses steps done for build-plan-tests in the build workflow` fails on `steps done --workflow=build --step=build-plan-tests` exiting 0 and writing a `step-done` row instead of exiting 2 with nothing written or committed

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `statusRowIdentity` omits `group`, `status`, and `uncommitted` from `step-done` keys, causing same-second uncommitted rows to drop legitimate committed `build-plan-tests` rows and distinct group/status rows to fail open or closed
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:916`
  - **DONE WHEN:** `statusRowIdentity` in `.bkit/core/engine/commands/workflow/tests.ts` includes `group`, `status`, and `uncommitted` in its `step-done` deduplication key so verbatim `merge=union` duplicate lines still collapse while (1) a committed `build-plan-tests` row written in the same 1-second `statusTimestamp()` window and on the same `parentSha` after an `uncommitted: true` row is not silently dropped (preventing a false exit-2 refusal on legitimate `bkit tests red`), and (2) a same-second, same-`parentSha` `build-plan-tests` row for another group or with `status: "FAILED"` is not dropped (preventing group 1's window from staying falsely open and group 2's from staying falsely closed). Cross-ref: `.bkit/core/engine/ledgers/status.ts` (`statusTimestamp` 1-second precision and `fold` union-merge contract); `.bkit/core/.bkit/cli.md` § `tests` (`red` exit 2); `docs/security.md` § Input validation.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second` fails on `tests red` exiting 2 when a same-second committed `build-plan-tests` row follows an `uncommitted: true` row with the same `parentSha`, and exiting 0 for group 1 when a same-second `build-plan-tests` row for group 2 or with `status: "FAILED"` follows it

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `orderWorkflowRows` reinserts sorted timestamped rows into original timestamped slots, teleporting an earlier timestamped `build-plan-tests` row past an untimestamped closing step when an older timestamped row sits at EOF
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:934`
  - **DONE WHEN:** `orderWorkflowRows` in `.bkit/core/engine/commands/workflow/tests.ts` anchors each untimestamped row to its preceding timestamped row's `at` (or before the first timestamped row when none precedes it) and stably sorts by `(effectiveAt, originalIndex)` instead of writing sorted timestamped rows back into `slots`, so an older timestamped row appended at EOF cannot push an earlier timestamped `build-plan-tests` row past a subsequent untimestamped closing step (reopening `bkit tests red` to exit 0) or push a timestamped closing step past a subsequent untimestamped `build-plan-tests` row (falsely refusing `bkit tests red` with exit 2). Cross-ref: `.bkit/core/engine/ledgers/status.ts` (`fold` ordering contract); `docs/security.md` § Input validation.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `keeps untimestamped closing steps after their preceding build-plan-tests row when an older timestamped row sits at EOF` fails on `orderWorkflowRows` moving a `00:02:00Z` `build-plan-tests` row past an untimestamped `build-plan-tasks` row when a `00:01:00Z` `build-group-start` row appears at EOF, causing `tests red` to exit 0 instead of 2

<!-- bkit:task 3 end -->
