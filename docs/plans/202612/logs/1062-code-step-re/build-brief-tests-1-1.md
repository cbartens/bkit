# Brief: group 1 — Guard `bkit tests red` against code-step re-recording (tests)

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

- Group 1: Guard `bkit tests red` against code-step re-recording — this group
  - TASK 1: Refuse `bkit tests red` outside an open `build-plan-tests` step in workflow-managed runs — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Refuse `bkit tests red` outside an open `build-plan-tests` step in workflow-managed runs
  - **READ:** `PLAN_TESTS_STEP` in `.bkit/core/engine/commands/workflow/steps.ts`: tests-step name written by `steps finish` before every legitimate orchestrator `tests red` call
  - **READ:** `lockBaselines` in `.bkit/core/engine/commands/workflow/tests.ts`: how `build-tests-red` rows advance per-task and taken-over planned-test locks
  - **READ:** `workflowRows` in `.bkit/core/engine/commands/workflow/tests.ts`: status-row reader for a workflow's `status.jsonl` entries
  - **READ:** `.bkit/core/workflows/bkit-build.md`: legitimate orchestrator `bkit tests red` call sites in Step 7 sub-step 6, `Pending takeovers`, and Step 9 sub-step 2 `VERIFY_LOOSENED`
  - **READ:** `docs/security.md`: CLI validation boundary for subagent shell invocations
  - **READ:** `docs/testing.md`: unit and CLI subprocess integration tier rules
  - **UPDATE:** `CODE_STEPS` in `.bkit/core/engine/commands/workflow/tests.ts`: cover build code and remediation steps when checking active-run status rows
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: refuse `bkit tests red` with a non-zero exit code (not 0, 1, or 3) and zero writes to `status.jsonl`, `--log`, or git objects whenever the active run is workflow-managed (`workflow-started`, `build-plan-tests`, or any code/remediation step row present) and `--group` has no unconsumed `step-done` `build-plan-tests` row, while allowing unconsumed `build-plan-tests` runs and bare unit-test fixtures
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: keep the `tests` `red` table row aligned with `red.summary` in `tests.ts` if `red.summary` changes
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: add unit tests for the new guard and record `build-plan-tests` rows before managed-run `red` calls in `red keeps a test standing whose lines match a code step's recorded change` and the `runStarted` takeover suite
  - **UPDATE:** `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`: add an end-to-end subprocess integration test proving a code step cannot re-record a rewritten planned test via `bkit tests red` to bypass `steps finish` exit 11
  - **DONE WHEN:** `bkit tests red` exits non-zero (not 0, 1, or 3) without writing `--log`, git blobs, or a `status.jsonl` row whenever called in a workflow-managed run without an unconsumed `step-done` `build-plan-tests` row for `--group`, succeeds when preceded by an unconsumed `build-plan-tests` row for `--group` or in bare unit-test fixtures, and both `.bkit/core/engine/commands/workflow/tests.test.ts` and `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `refuses tests red after a group code step until a new build-plan-tests row reopens the group` fails on `tests red` succeeding and appending a `build-tests-red` row after `build-plan-tasks`
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row` fails on `tests red` succeeding during attempt 1 of `bkit-build-plan-tasks` without an unconsumed `build-plan-tests` row
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `refuses tests red after holistic or failure remediation without an open build-plan-tests row` fails on `tests red` succeeding after a holistic or failure remediation row
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish` fails on `tests red` overwriting the recorded planned-test baseline so `steps finish` accepts the tampered test

<!-- bkit:task 1 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Refuses `tests red` after a group code step (`build-plan-tasks` / `build-plan-gaps-remediate`, even with a `--writer-log` `PASSES` line) without mutating `status.jsonl` or `--log`, until a new `build-plan-tests` row reopens the group | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 1 |
| Refuses `tests red` in an active `workflow-started` run once `build-tests-red` has consumed `--group`'s `build-plan-tests` row (attempt 1 of `bkit-build-plan-tasks`, and against another open group without `build-plan-tests`), while allowing a group with an unconsumed `build-plan-tests` row | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 1 |
| Refuses `tests red` after `build-plan-gaps-remediate-holistic` or `build-failure-remediate` when no subsequent `build-plan-tests` row reopened `--group` | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 1 |
| End-to-end CLI check: a code step that rewrites a locked planned test and runs `bkit tests red` (with `--writer-log` `PASSES`) is refused with `status.jsonl` unchanged, so `bkit steps finish --step=build-plan-tasks` still exits 11 | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 1 |
