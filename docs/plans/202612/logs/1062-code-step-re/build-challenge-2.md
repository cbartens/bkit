Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies / tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Code step bypasses `requireOpenPlanTestsStep` by appending a committed `build-plan-tests` row via `bkit steps done` (default `--commit=auto`) and re-recording a tampered planned test with `bkit tests red`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:2240`
  - **DONE WHEN:** `stepsCommand.verbs.done.run` in `.bkit/core/engine/commands/workflow/steps.ts` refuses `workflow === "build" && step === PLAN_TESTS_STEP` with `CommandError(EXIT.USAGE, ...)` before calling `writeStepRow` (writing no `status.jsonl` row and creating no commit, matching the engine-owned refusal at `steps.ts:801`), so a code step cannot run `bkit steps done --workflow=build --step=build-plan-tests --group={GROUP} --message=...` (which defaults to `--commit=auto` at `steps.ts:2257`, skips `steps finish`'s `sourceTouched` and `touchedTests` checks at `steps.ts:1799-1850`, and omits `uncommitted: true` at `steps.ts:845`) to reopen `requireOpenPlanTestsStep` (`tests.ts:978-980`) and overwrite a planned-test baseline via `bkit tests red`. Cross-ref: `docs/security.md` § Trust boundaries, § Input validation, and § Untrusted Content & Prompt Injection; `.agents/rules.md` § Project Goals (Checks over instructions).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `blocks a code step from reopening tests red with a committed steps done build-plan-tests row` fails on `bkit steps done --workflow=build --step=build-plan-tests --group=2 --message=...` exiting 0 and committing a `build-plan-tests` row without `uncommitted: true` that `bkit tests red` accepts as open, letting a rewritten planned test overwrite the baseline so `bkit steps finish --step=build-plan-tasks` exits 0 instead of 11
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `refuses steps done for build-plan-tests with exit 2 and no status write or commit` fails on `bkit steps done --workflow=build --step=build-plan-tests --group=1 --message=...` exiting 0, appending a `step-done` row, and creating a git commit

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Code step bypasses `requireOpenPlanTestsStep` by calling `bkit steps finish --step=build-plan-tests` on its own group before editing source files, reopening `bkit tests red` to overwrite a proven-red planned-test baseline
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1799`
  - **DONE WHEN:** `finish` in `.bkit/core/engine/commands/workflow/steps.ts` persists `extras.loosened = fields.Loosened` on `build-plan-verify` rows (matching `steps.ts:1597`) and refuses `workflow === "build" && step === PLAN_TESTS_STEP` with `CommandError(EXIT.USAGE, ...)` (writing no `status.jsonl` row and creating no commit) whenever the active workflow-managed run already has a `build-tests-red` row for `group`, every open task's `TEST FIRST` test in `group` already has a proven baseline in `lockBaselines` (or the latest `build-tests-red` row for `group` recorded `enforced: false`), and no subsequent `build-plan-verify` row for `group` in the active run records a `Loosened` value other than `"none"` (checking `row.loosened` or the verify artifact's `Loosened:` header); legitimate first runs, `WRITE_RESUMED` (`HANDOVER`), `WRITE_RETRIED` (unproven red gaps), exit-4 retries, `Pending takeovers`, newly added tasks in the group, Step 9 `VERIFY_LOOSENED` restores, and bare unit-test fixtures continue to succeed. Cross-ref: `docs/security.md` § Trust boundaries, § Input validation, and § Untrusted Content & Prompt Injection; `.bkit/core/workflows/bkit-build.md` Step 7 sub-steps 5–6 and Step 9 sub-step 2.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `blocks a code step from reopening tests red via steps finish build-plan-tests after group reds are proven` fails on `bkit steps finish --workflow=build --step=build-plan-tests --group=2 ...` exiting 0 before source edits and reopening `bkit tests red` to overwrite the recorded planned-test baseline as `red` so `bkit steps finish --step=build-plan-tasks` exits 0 instead of 11
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `refuses steps finish build-plan-tests when the group already has proven reds and no verify loosened restore` fails on `steps finish --step=build-plan-tests` exiting 0 and committing a new `build-plan-tests` row after an active run's `build-tests-red` proved the group's planned tests with no subsequent `build-plan-verify` `Loosened` restore (while still allowing retries after an unproven red gap or a `build-plan-verify` `Loosened` header)

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Code step bypasses `bkit tests red` and `requireOpenPlanTestsStep` completely by appending a forged `build-tests-red` row through `bkit steps done --step=build-tests-red --field='tests=[...]'`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:2240`
  - **DONE WHEN:** `stepsCommand.verbs.done.run` and `finish` in `.bkit/core/engine/commands/workflow/steps.ts` refuse `workflow === "build" && step === "build-tests-red"` with `CommandError(EXIT.USAGE, ...)` before any status write or commit (matching `steps.ts:801` refusing `--field changedTests=...` and `status.ts:1024` refusing engine-written row types), so `build-tests-red` rows are written exclusively through `bkit tests red` under `requireOpenPlanTestsStep` and a code step cannot inject a forged `tests` array into `lockBaselines` (`tests.ts:828`) to clear `bkit steps finish --step=build-plan-tasks` exit 11. Cross-ref: `docs/security.md` § Trust boundaries and § Input validation; `.agents/rules.md` § Project Goals (Checks over instructions).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `blocks a code step from forging a build-tests-red baseline via steps done` fails on `bkit steps done --workflow=build --step=build-tests-red --group=2 --commit=none --field='enforced=true' --field='tests=[...]'` exiting 0 and overwriting the planned-test baseline so `bkit steps finish --step=build-plan-tasks` exits 0 instead of 11
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `refuses steps done and steps finish for build-tests-red with exit 2 and no write` fails on `steps done` and `steps finish` accepting `--workflow=build --step=build-tests-red` and appending a `build-tests-red` row to `status.jsonl`

<!-- bkit:task 3 end -->
