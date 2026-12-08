# Brief: group 1 — Guard `bkit tests red` against code-step re-recording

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

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Active-run tests-step state guard in `bkit tests red` | `.bkit/core/engine/commands/workflow/tests.ts` | `git grep -n "RED_STEP\|PLAN_TESTS_STEP\|CODE_STEPS"`, `workflowRows` and `lockBaselines` in `tests.ts`, `PLAN_TESTS_STEP` in `steps.ts`, `docs/capabilities.md` | `.bkit/core/engine/commands/workflow/tests.ts` (`red` verb, `workflowRows`, `CODE_STEPS`) and `.bkit/core/engine/commands/workflow/steps.ts` (`PLAN_TESTS_STEP`) — already read `status.jsonl` rows per workflow and group, missing the open-`build-plan-tests` check before `red` executes | EXTEND | Add an active-run status guard at the top of `testsCommand.subcommands.red.run` in `tests.ts` reusing `PLAN_TESTS_STEP` and `workflowRows`. |
| Unit tests for `bkit tests red` guard and fixture alignment | `.bkit/core/engine/commands/workflow/tests.test.ts` | `git grep -n "tests red"` in `.bkit/core/engine/commands/workflow/tests.test.ts` | `.bkit/core/engine/commands/workflow/tests.test.ts` (`describe("bkit tests red / green")`) — already exercises `red` states, `changedTests`, and takeovers | EXTEND | Add guard unit cases in `tests.test.ts` and insert `build-plan-tests` rows in existing `changedTests` and `runStarted` takeover fixtures where `red` is called inside a managed run. |
| End-to-end planned-test lock CLI integration check | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | Read `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` — spawns real `bkit` CLI over a temporary git repo for `steps finish` exit 11 checks | EXTEND | Add an integration case verifying a code step cannot re-record a tampered planned test via `bkit tests red` to clear `steps finish`. |
| CLI reference documentation for `bkit tests red` | `.bkit/core/.bkit/cli.md` | `git grep -n "\| \`red\` \|"` in `.bkit/core/.bkit/cli.md` | `.bkit/core/.bkit/cli.md` § `tests` | EXTEND | Update the `red` table row if `tests.ts` updates `red.summary` for the refusal exit code. |

### Architecture entries

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/tests.ts` exists.
- Import `PLAN_TESTS_STEP` from `./steps.js` (or share the step constants) and inspect the active run's rows in `status.jsonl` (rows from the latest `workflow-started` of `workflow` onward, or all `workflowRows(status, workflow)` when no `workflow-started` row exists) before `red` hashes files, runs tests, writes `--log`, or appends `build-tests-red`.
- Treat the run as workflow-managed whenever the active run contains `workflow-started`, a `step-done` `build-plan-tests` row, or any `step-done` code/remediation row (`build-plan-tasks`, `build-plan-gaps-remediate`, `build-plan-gaps-remediate-holistic`, `build-failure-remediate`). In a workflow-managed run, require an unconsumed `step-done` `build-plan-tests` row for `--group` (one with no later `step-done` `build-tests-red` row for `--group` and no later code/remediation `step-done` row); otherwise fail with a non-zero refusal exit (such as `CommandError(EXIT.USAGE, ...)` / exit 2, never 0, 1, or 3) without mutating `status.jsonl`, `--log`, or git objects. Bare unit-test status files lacking those rows remain allowed.

#### [MODIFY] `.bkit/core/.bkit/cli.md`

- **Existence Check:** `.bkit/core/.bkit/cli.md` exists.
- Keep the `tests` `red` row's description synchronized with `red.summary` in `.bkit/core/engine/commands/workflow/tests.ts`.

Reuse Inventory rows left out: 0; Architecture entries left out: 2 — read them in docs/plans/202612/1062-code-step-re-plan.md § Reuse Inventory and § Architecture & Component Changes.
