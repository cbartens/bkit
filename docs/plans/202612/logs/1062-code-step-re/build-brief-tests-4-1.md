# Brief: group 4 — Planned tests the build took over (tests)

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
- Group 3: Challenge round 2 findings — done
  - TASK 6: Code step bypasses `requireOpenPlanTestsStep` and `steps finish` guards by committing a forged `build-plan-tests` row with default `bkit steps done --commit=auto` and re-recording a tampered planned test via `bkit tests red` — done
  - TASK 7: Code step bypasses `requireOpenPlanTestsStep` by calling `bkit steps finish --step=build-plan-tests` on its own group before editing source files, reopening `bkit tests red` to overwrite a proven-red planned-test baseline — done
  - TASK 8: `statusRowIdentity` omits `group`, `status`, and `uncommitted` from `step-done` keys, causing same-second uncommitted rows to drop legitimate committed `build-plan-tests` rows and distinct group/status rows to fail open or closed — done
- Group 4: Planned tests the build took over — this group
  - TASK 9: Take over `blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row` from TASK 2 — open

## The work

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Take over `blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row` from TASK 2
  - **DEPENDS ON:** 8
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row` fails until TASK 8's code exists: build-plan-tasks in group 3 changed the recorded planned test from TASK 2 at blob cf0aebef3791406969cb7d7f6eac21ab23aeac4b

<!-- bkit:task 9 end -->

### Earlier tasks this group depends on

- TASK 8 (group 3, done): `statusRowIdentity` omits `group`, `status`, and `uncommitted` from `step-done` keys, causing same-second uncommitted rows to drop legitimate committed `build-plan-tests` rows and distinct group/status rows to fail open or closed

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| End-to-end CLI check: a code step that rewrites a locked planned test and runs `bkit tests red` (with `--writer-log` `PASSES`) is refused with `status.jsonl` unchanged, so `bkit steps finish --step=build-plan-tasks` still exits 11 | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 1 |
| blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 2 |
| blocks a code step from reopening tests red with a committed steps done build-plan-tests row | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 6 |
| blocks a code step from reopening tests red via steps finish build-plan-tests after group reds are proven | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 7 |
| Take over blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row from TASK 2 | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 9 |

### Planned tests taken over from earlier tasks

- TASK 9 `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row` — taken over from TASK 2; rewrite that test case so it fails until this task's code exists
