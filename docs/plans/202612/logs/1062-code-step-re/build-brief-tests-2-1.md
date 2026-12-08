# Brief: group 2 — Challenge round 1 findings (tests)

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
- Group 2: Challenge round 1 findings — this group
  - TASK 2: Code step bypasses `requireOpenPlanTestsStep` by appending an uncommitted `build-plan-tests` row with `bkit steps done --commit=none` and re-recording a tampered planned test via `bkit tests red` — open
  - TASK 3: `bkit tests red` succeeds after `workflow-failed` or `workflow-done` closes a run with an unconsumed `build-plan-tests` row, mutating a closed run and injecting a live lock baseline — open
  - TASK 4: Closed runs (`workflow-done` / `workflow-failed`) and later non-code `step-done` rows leave an unconsumed `build-plan-tests` window open for `bkit tests red` — open
  - TASK 5: Git `merge=union` duplicate or out-of-order `build-plan-tests` and `workflow-started` rows in `status.jsonl` reopen a consumed tests step and bypass `requireOpenPlanTestsStep` — open

## The work

<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Code step bypasses `requireOpenPlanTestsStep` by appending an uncommitted `build-plan-tests` row with `bkit steps done --commit=none` and re-recording a tampered planned test via `bkit tests red`
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:933` · **Round:** 1
  - **DONE WHEN:** `requireOpenPlanTestsStep` in `.bkit/core/engine/commands/workflow/tests.ts` ignores `build-plan-tests` `step-done` rows carrying `uncommitted: true` (`r.uncommitted !== true`), so running `bkit steps done --workflow=build --step=build-plan-tests --group={GROUP} --commit=none` (which skips `steps finish`'s `sourceTouched` and `touchedTests` checks at `steps.ts:1799` and sets `uncommitted: true` at `steps.ts:845`) cannot reopen `bkit tests red` to overwrite a planned-test lock baseline and clear `steps finish` exit 11, while committed `bkit steps finish --step=build-plan-tests` calls and unit-test fixtures without `uncommitted: true` continue to succeed. Cross-ref: `docs/security.md` § Trust boundaries, § Input validation, and § Untrusted Content & Prompt Injection; `.agents/rules.md` § Project Goals (Checks over instructions).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row` fails on `bkit steps done --workflow=build --step=build-plan-tests --group=2 --commit=none` writing an `uncommitted: true` row that `bkit tests red` accepts as open, letting a rewritten planned test overwrite the baseline so `bkit steps finish --step=build-plan-tasks` exits 0 instead of 11
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `refuses tests red when the only open build-plan-tests row is uncommitted` fails on `tests red` returning exit 0 and appending `build-tests-red` when the active `build-plan-tests` row carries `uncommitted: true`
<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->
- [ ] **TASK 3:** `bkit tests red` succeeds after `workflow-failed` or `workflow-done` closes a run with an unconsumed `build-plan-tests` row, mutating a closed run and injecting a live lock baseline
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:932` · **Round:** 1
  - **DONE WHEN:** `requireOpenPlanTestsStep` in `.bkit/core/engine/commands/workflow/tests.ts` closes `open` (`open = false`) whenever it encounters a `workflow-failed` or `workflow-done` row in `activeRows` (e.g. after `bkit tests red` exits 4 and Failure Path records `workflow-failed`), so invoking `bkit tests red` after a run has ended exits 2 without creating `--log`, storing git blobs, or appending an orphaned `build-tests-red` row that `lockBaselines` reads in later runs. Cross-ref: `.bkit/core/.bkit/cli.md` § `tests` (`red` exit 2: "no unconsumed build-plan-tests row for the group in an active run"); `.bkit/core/engine/ledgers/status.ts` (`workflow-done` / `workflow-failed` terminate the active run); `docs/security.md` § Input validation.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row` fails on `tests red` returning exit 0 and appending a `build-tests-red` row past `workflow-failed` or `workflow-done`
<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Closed runs (`workflow-done` / `workflow-failed`) and later non-code `step-done` rows leave an unconsumed `build-plan-tests` window open for `bkit tests red`
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:931` · **Round:** 1
  - **DONE WHEN:** `requireOpenPlanTestsStep` in `.bkit/core/engine/commands/workflow/tests.ts` sets `open = false` on `workflow-done`, `workflow-failed`, and any `step-done` row other than a matching `build-plan-tests` row for `group`, so `bkit tests red` exits 2 without writing `--log` or `status.jsonl` once the run closes or progresses to any later step (such as `build-plan-verify`, `build-group-gate`, `build-run-tests`, `build-failure-diagnose`, or another group's `build-plan-tests`) instead of allowing a post-close or later-step `build-tests-red` row to poison `lockBaselines`. Cross-ref: `docs/security.md` § Trust boundaries, § Input validation; `.bkit/core/.bkit/cli.md` § `tests` (`red` exit 2).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window` fails on `tests red` exiting 0 and appending `build-tests-red` when `workflow-failed`, `workflow-done`, `build-plan-verify`, or another group's `build-plan-tests` follows group 1's `build-plan-tests` row
<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Git `merge=union` duplicate or out-of-order `build-plan-tests` and `workflow-started` rows in `status.jsonl` reopen a consumed tests step and bypass `requireOpenPlanTestsStep`
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:915` · **Round:** 1
  - **DONE WHEN:** `requireOpenPlanTestsStep` in `.bkit/core/engine/commands/workflow/tests.ts` deduplicates rows and orders timestamped rows by `at` (preserving file order for synthetic rows that omit `at`) consistently with `fold` and `activeRunStart` before slicing the active run and checking whether `build-plan-tests` for `group` is unconsumed, so a `merge=union`-duplicated or older-timestamp `build-plan-tests` or `workflow-started` row appended at EOF cannot reopen `bkit tests red` (exits 2 with zero writes). Cross-ref: `docs/security.md` § Trust boundaries, § Input validation; `.bkit/core/engine/ledgers/status.ts` (`fold` union-merge contract).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order` fails on `requireOpenPlanTestsStep` scanning raw file order and exiting 0 when an earlier-timestamp duplicate `build-plan-tests` row sits at EOF after `build-tests-red` and `build-plan-tasks`
<!-- bkit:task 5 end -->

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
