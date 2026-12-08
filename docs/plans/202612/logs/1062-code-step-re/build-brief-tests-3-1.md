# Brief: group 3 — Challenge round 2 findings (tests)

Plan: Guard `bkit tests red` Against Code-Step Re-Recording Implementation Plan

## Why and what

### Context & Goals

`bkit tests red` currently lacks a workflow state guard, allowing a shell-capable build code agent (`bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-build-plan-gaps-remediate-holistic`, or failure remediation) to rewrite a locked planned test of its own group or an earlier open group, invoke `bkit tests red` directly to record the rewritten test as the new lock baseline, and pass `bkit steps finish` without triggering exit 11. This plan restricts `bkit tests red` in workflow-managed runs so only an open, unconsumed `build-plan-tests` step for the target group can record or advance planned-test baselines, while preserving legitimate orchestrator calls and standalone unit-test fixtures.

**Related Issues:**

- [#1062 — A code step can re-record its own rewritten test with bkit tests red](https://github.com/cbartens/bkit/issues/1062) (open)
- [#1061 — A takeover after an unbuilt planned takeover leaves two test locks](https://github.com/cbartens/bkit/issues/1061) (closed)
- [#1002 — Build: one planned-test lock instead of four mechanisms](https://github.com/cbartens/bkit/issues/1002) (related context)

---

### Narrative

When the `/bkit-build` orchestrator runs `bkit tests red --group={GROUP}` immediately after `bkit steps finish --step=build-plan-tests --group={GROUP}` (including retries, handovers, pending takeovers, and `VERIFY_LOOSENED` restores), the command records the group's planned-test baselines as before; if a code or remediation step invokes `bkit tests red` after `build-tests-red` has already consumed the group's `build-plan-tests` row or for any group without an open `build-plan-tests` row, the command exits non-zero and writes nothing.

### Success Criteria

1. Calling `bkit tests red --group={GROUP}` in a workflow-managed run without an unconsumed `step-done` `build-plan-tests` row for `{GROUP}` exits non-zero (not 0, 1, or 3) before storing git blobs, running tests, writing `--log`, or appending to `status.jsonl`.
2. Refusal holds both during attempt 1 of `bkit-build-plan-tasks` (right after `build-tests-red` consumed `build-plan-tests` and before any `build-plan-tasks` row exists, including against another open group) and after `build-plan-tasks`, `build-plan-gaps-remediate`, `build-plan-gaps-remediate-holistic`, or failure remediation rows.
3. Legitimate orchestrator calls preceded by an unconsumed `step-done` `build-plan-tests` row for `--group` (Step 7 sub-step 6, `WRITE_RETRIED`, `WRITE_RESUMED`, retry after exit 4, `Pending takeovers`, and Step 9 sub-step 2 `VERIFY_LOOSENED`) and bare unit-test status fixtures (containing neither `workflow-started`, `build-plan-tests`, nor code/remediation step rows) continue to succeed.

## Where it fits

- Group 1: Guard `bkit tests red` against code-step re-recording — done
  - TASK 1: Refuse `bkit tests red` outside an open `build-plan-tests` step in workflow-managed runs — done
- Group 2: Challenge round 1 findings — done
  - TASK 2: Code step bypasses `requireOpenPlanTestsStep` by appending an uncommitted `build-plan-tests` row with `bkit steps done --commit=none` and re-recording a tampered planned test via `bkit tests red` — done
  - TASK 3: `bkit tests red` succeeds after `workflow-failed` or `workflow-done` closes a run with an unconsumed `build-plan-tests` row, mutating a closed run and injecting a live lock baseline — done
  - TASK 4: Closed runs (`workflow-done` / `workflow-failed`) and later non-code `step-done` rows leave an unconsumed `build-plan-tests` window open for `bkit tests red` — done
  - TASK 5: Git `merge=union` duplicate or out-of-order `build-plan-tests` and `workflow-started` rows in `status.jsonl` reopen a consumed tests step and bypass `requireOpenPlanTestsStep` — done
- Group 3: Challenge round 2 findings — this group
  - TASK 6: Code step bypasses `requireOpenPlanTestsStep` and `steps finish` guards by committing a forged `build-plan-tests` row with default `bkit steps done --commit=auto` and re-recording a tampered planned test via `bkit tests red` — open
  - TASK 7: Code step bypasses `requireOpenPlanTestsStep` by calling `bkit steps finish --step=build-plan-tests` on its own group before editing source files, reopening `bkit tests red` to overwrite a proven-red planned-test baseline — open
  - TASK 8: `statusRowIdentity` omits `group`, `status`, and `uncommitted` from `step-done` keys, causing same-second uncommitted rows to drop legitimate committed `build-plan-tests` rows and distinct group/status rows to fail open or closed — open

## The work

<!-- bkit:task 6 start -->
- [ ] **TASK 6:** Code step bypasses `requireOpenPlanTestsStep` and `steps finish` guards by committing a forged `build-plan-tests` row with default `bkit steps done --commit=auto` and re-recording a tampered planned test via `bkit tests red`
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:2240` · **Round:** 2
  - **DONE WHEN:** `stepsCommand.verbs.done.run` in `.bkit/core/engine/commands/workflow/steps.ts` refuses `workflow === "build" && step === PLAN_TESTS_STEP` with `CommandError(EXIT.USAGE, ...)` (exit 2) before calling `writeStepRow` or committing, so a code step cannot use `bkit steps done --workflow=build --step=build-plan-tests --group={GROUP} --message="..."` (whose default `--commit=auto` skips `steps finish`'s `sourceTouched` and `touchedTests` checks at `steps.ts:1799-1850` and writes a committed row without `uncommitted: true` at `steps.ts:845`) to reopen `bkit tests red` and clear `bkit steps finish --step=build-plan-tasks` exit 11; `requireOpenPlanTestsStep` keeps its `r.uncommitted === true` guard (`tests.ts:979`) for `bkit steps finish --step=build-plan-tests --commit=none`, and the Task 2 integration test in `planned-test-lock.integration.test.ts` exercises an uncommitted `steps finish --step=build-plan-tests --commit=none` row (or asserts `steps done` exit 2) accordingly. Cross-ref: `docs/security.md` § Trust boundaries and § Input validation; `.bkit/core/.bkit/cli.md` § `tests` (`red` exit 2); `.agents/rules.md` § Project Goals (Checks over instructions).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `blocks a code step from reopening tests red with a committed steps done build-plan-tests row` fails on `bkit steps done --workflow=build --step=build-plan-tests --file=... --group=2 --message=...` exiting 0 and committing a row without `uncommitted: true`, letting `bkit tests red` overwrite the planned-test baseline so `bkit steps finish --step=build-plan-tasks` exits 0 instead of 11
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `refuses steps done for build-plan-tests in the build workflow` fails on `steps done --workflow=build --step=build-plan-tests` exiting 0 and writing a `step-done` row instead of exiting 2 with nothing written or committed
<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->
- [ ] **TASK 7:** Code step bypasses `requireOpenPlanTestsStep` by calling `bkit steps finish --step=build-plan-tests` on its own group before editing source files, reopening `bkit tests red` to overwrite a proven-red planned-test baseline
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1799` · **Round:** 2
  - **DONE WHEN:** `finish` in `.bkit/core/engine/commands/workflow/steps.ts` persists `extras.loosened = fields.Loosened` on `build-plan-verify` rows (matching `steps.ts:1597`) and refuses `workflow === "build" && step === PLAN_TESTS_STEP` with `CommandError(EXIT.USAGE, ...)` (writing no `status.jsonl` row and creating no commit) whenever the active workflow-managed run already has a `build-tests-red` row for `group`, every open task's `TEST FIRST` test in `group` already has a proven baseline in `lockBaselines` (or the latest `build-tests-red` row for `group` recorded `enforced: false`), and no subsequent `build-plan-verify` row for `group` in the active run records a `Loosened` value other than `"none"` (checking `row.loosened` or the verify artifact's `Loosened:` header); legitimate first runs, `WRITE_RESUMED` (`HANDOVER`), `WRITE_RETRIED` (unproven red gaps), exit-4 retries, `Pending takeovers`, newly added tasks in the group, Step 9 `VERIFY_LOOSENED` restores, and bare unit-test fixtures continue to succeed. Cross-ref: `docs/security.md` § Trust boundaries, § Input validation, and § Untrusted Content & Prompt Injection; `.bkit/core/workflows/bkit-build.md` Step 7 sub-steps 5–6 and Step 9 sub-step 2.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `blocks a code step from reopening tests red via steps finish build-plan-tests after group reds are proven` fails on `bkit steps finish --workflow=build --step=build-plan-tests --group=2 ...` exiting 0 before source edits and reopening `bkit tests red` to overwrite the recorded planned-test baseline as `red` so `bkit steps finish --step=build-plan-tasks` exits 0 instead of 11
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `refuses steps finish build-plan-tests when the group already has proven reds and no verify loosened restore` fails on `steps finish --step=build-plan-tests` exiting 0 and committing a new `build-plan-tests` row after an active run's `build-tests-red` proved the group's planned tests with no subsequent `build-plan-verify` `Loosened` restore (while still allowing retries after an unproven red gap or a `build-plan-verify` `Loosened` header)
<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->
- [ ] **TASK 8:** `statusRowIdentity` omits `group`, `status`, and `uncommitted` from `step-done` keys, causing same-second uncommitted rows to drop legitimate committed `build-plan-tests` rows and distinct group/status rows to fail open or closed
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:916` · **Round:** 2
  - **DONE WHEN:** `statusRowIdentity` in `.bkit/core/engine/commands/workflow/tests.ts` includes `group`, `status`, and `uncommitted` in its `step-done` deduplication key so verbatim `merge=union` duplicate lines still collapse while (1) a committed `build-plan-tests` row written in the same 1-second `statusTimestamp()` window and on the same `parentSha` after an `uncommitted: true` row is not silently dropped (preventing a false exit-2 refusal on legitimate `bkit tests red`), and (2) a same-second, same-`parentSha` `build-plan-tests` row for another group or with `status: "FAILED"` is not dropped (preventing group 1's window from staying falsely open and group 2's from staying falsely closed). Cross-ref: `.bkit/core/engine/ledgers/status.ts` (`statusTimestamp` 1-second precision and `fold` union-merge contract); `.bkit/core/.bkit/cli.md` § `tests` (`red` exit 2); `docs/security.md` § Input validation.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second` fails on `tests red` exiting 2 when a same-second committed `build-plan-tests` row follows an `uncommitted: true` row with the same `parentSha`, and exiting 0 for group 1 when a same-second `build-plan-tests` row for group 2 or with `status: "FAILED"` follows it
<!-- bkit:task 8 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Refuses `tests red` after a group code step (`build-plan-tasks` / `build-plan-gaps-remediate`, even with a `--writer-log` `PASSES` line) without mutating `status.jsonl` or `--log`, until a new `build-plan-tests` row reopens the group | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 1 |
| Refuses `tests red` in an active `workflow-started` run once `build-tests-red` has consumed `--group`'s `build-plan-tests` row (attempt 1 of `bkit-build-plan-tasks`, and against another open group without `build-plan-tests`), while allowing a group with an unconsumed `build-plan-tests` row | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 1 |
| Refuses `tests red` after `build-plan-gaps-remediate-holistic` or `build-failure-remediate` when no subsequent `build-plan-tests` row reopened `--group` | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 1 |
| End-to-end CLI check: a code step that rewrites a locked planned test and runs `bkit tests red` (with `--writer-log` `PASSES`) is refused with `status.jsonl` unchanged, so `bkit steps finish --step=build-plan-tasks` still exits 11 | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 1 |
| blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 2 |
| refuses tests red when the only open build-plan-tests row is uncommitted | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 3 |
| refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 4 |
| refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 5 |
| blocks a code step from reopening tests red with a committed steps done build-plan-tests row | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 6 |
| refuses steps done for build-plan-tests in the build workflow | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 6 |
| blocks a code step from reopening tests red via steps finish build-plan-tests after group reds are proven | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 7 |
| refuses steps finish build-plan-tests when the group already has proven reds and no verify loosened restore | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 7 |
| does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
