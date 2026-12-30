Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 2 deferral(s) from this run remain open

## Decisions Taken Without You

- `1296-set-aside-red-row-same-step`. Decided by step 6.
- `1296-set-aside-refused-once-group-code-exists`. Decided by step 3.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md`, `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1296-rerecord-red-baseline/related-deferrals.md`, `docs/plans/202612/logs/1296-rerecord-red-baseline/related-failures.md`, `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-related-issues.md` |
| plan-review | CONCERNS | 10 | 1 | `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-review-1.md`, `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-review-2.md`, `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v2-reviewed.md`, `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md`, `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1296-rerecord-red-baseline/related-deferrals.md`, `docs/plans/202612/logs/1296-rerecord-red-baseline/related-failures.md`, `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-review-1.md`, `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-review-2.md`, `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v2-reviewed.md`, `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-update-check.md` |

## Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

When a recorded red baseline is wrong, nothing in bkit can correct it. A red baseline is the record from `bkit tests red` that each planned test failed before any task code existed. It can be wrong when the test adapter misreports a run (see the bug linked below), or when a test fails for a reason unrelated to the behaviour it checks.

Once the tests step accepts the baseline, the build carries it to the end. The only ways out are an owner override or a manual recovery. In a managed run that means the owner is asked to certify a result everyone already knows is false.

The fix is an audited correction. Before any code for the task exists, the build sets aside the wrong red record, keeps the original, and requires a new recorded `bkit tests red` run for the affected tests. That new run alone decides the baseline.

### Success Criteria

- A build can mark one task's red record as invalid, with a stated reason, before that task has any code.
- The original record stays in `status.jsonl`, marked as set aside, and is never deleted or rewritten.
- The affected tests count as unproven until a new `bkit tests red` run records them, and only that run is used afterwards.
- Once any code for the task exists, the correction is refused, and the existing takeover and decision routes apply.
- The verifier and the green audit show both records, so a reader can see what was corrected and why.

### Process Sketch

- **WHEN** the build orchestrator finds that a task's recorded red failed for a wrong cause, and no code was written since the task's first red run **→ THEN** `bkit tests red --set-aside="<reason>" --task=N` appends a row that sets the task's red records aside, and leaves the original row as it was.
- **WHEN** the tests brief is written next **→ THEN** it lists the set-aside tests again, although their own lines are unchanged.
- **WHEN** the tests step finishes and `bkit tests red` runs **→ THEN** it runs those tests again, and the new result is their baseline.
- **WHEN** the new run shows a test passing **→ THEN** it is a gap, even when the writer's log vouched for the test before the correction, and the file goes back to the test writer.
- **WHEN** no new run follows **→ THEN** the tests stay unproven, the end-of-build replay does not clear them, and the owner is asked about them at the end of the build.
- **WHEN** code of the group was written after the task's first red run **→ THEN** the correction is refused with the reason, nothing is written, and the takeover or decision route applies.
- **WHEN** `bkit tests green` audits the group **→ THEN** its report lists the set-aside record, the reason and the new record.

### Concrete Example

**Setup:** The build orchestrator is in Step 7 of a run. Group 2 holds TASK 4 with one planned test, `adds a row`. `bkit tests red` recorded it red, but its failure message says that a shared database helper could not connect. The helper has since been repaired, the repair is committed on its own, and no code of group 2 exists.

**Steps:**

1. The orchestrator runs `bkit tests red --group=2 --task=4 --set-aside="the database helper could not connect"` with the usual plan, status and log flags → the engine appends a `build-tests-red` row whose entry for `adds a row` has the state `set-aside` and the reason. The first red row is unchanged.
2. The orchestrator writes the tests brief again → the brief lists `adds a row`. The test writer checks it, leaves it as it is, and logs it.
3. The orchestrator finishes the tests step and runs `bkit tests red` → the test runs again, and fails because no row is added.
4. The code step makes it pass, and `bkit tests green` runs → its `Set aside` section shows the first red, the reason and the second red.

**Outcome:** The baseline is the second run, both records are in `status.jsonl`, and the owner was asked nothing.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The new red run gives the same verdict as the set-aside one | The verdict stands. The correction is recorded and changes nothing. |
| The new run shows a test passing (vacuous) | It is a gap, and the file goes back to the test writer as for any vacuous test. |
| A correction is asked for after the task's code exists | Refused with the reason. The run uses takeover or the decision pause. |
| Two corrections on the same task | Both stay on record, and only the newest red run counts. |
| A second correction of a task repeats the reason of an earlier one | Refused with the reason (exit 1). Nothing is written, so a run cannot repeat one correction without end. |
| The reason is empty, or only one of `--set-aside` and `--task` is given | Usage error (exit 2). Nothing is written. |
| The workflow run has ended | Usage error (exit 2). Nothing is written. |
| The task has no proven red to set aside: it was never recorded, or it is already set aside with no new run since | Refused with the reason (exit 1). Nothing is written. |
| The task is not an open task of the named group | Usage error (exit 2). Nothing is written. |
| Git cannot compare with the commit of the task's first red run | Refused, because the engine cannot show that no code exists. |
| The group is a takeover group whose own Step 7 has not started, so no group start is recorded | Accepted. The check needs no group start. |
| The task was added to the group after the group's code step, and has no code of its own | Accepted. Code from before the task's first red run does not count. |
| Another open task of the group names the same test | The test is set aside for that task too, unless that task already has code. |
| Only a helper that no task of the group names has changed since the task's first red run | Accepted. This is the case the issue leaves open. |
| The repaired helper is not committed yet | The workflow commits the repair on its own before the correction. Without that commit, the new tests step refuses the changed file (exit 15). |
| The same red run also left gaps in other tests of the group | The correction's report lists those gaps too, so the test writer still sees them. |
| The run stops between the correction and the new red run | On resume the tests are still unproven, so the brief lists them and the new red run is still due. |
| The reason holds a secret or is very long | The secret is scrubbed and the text is cut to 500 characters before it is written. |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** `[check this first]` Any one of three signs, dated after the task's first red run, shows that code exists: a finished code or fix step of the group, a change to the code agent's log for the group, or a change in a file its tasks name on `CREATE`, `UPDATE` or `DELETE` → if a code agent can edit only unnamed files and stop before it writes its log, a correction would be accepted although some code exists.
- **Assumption:** Code of the group from before the task's first red run is not the task's code. It belongs to earlier tasks, as when a `Fix now` task joins a group that is already coded → if a task's code could come before its first red run, a correction would be accepted too late.
- **Assumption:** A code step that runs after the task's first red run may hold code of any open task of the group, because one agent writes them all → if tasks were coded one by one, the check would refuse more corrections than it needs to. The same holds when a fix of another group changes a file this group's tasks name.
- **Assumption:** The orchestrator can tell from the recorded failure message, or from what it repaired, that a red is wrong → if it cannot, the wrong red stands as it does today. The engine does not detect a wrong red by itself.
- **Assumption:** The tests step still may not change an existing helper outside `tests/fixtures/` (exit 15) → a helper repair that needs such a change must come from a person or an earlier group, and must be committed before the correction. An uncommitted repair makes the new tests step refuse, and its re-ask would tell the test writer to undo the repair.
- **Q1 — Who may set a red record aside:** Someone has to say that a recorded failure is wrong. Should the agent running the build do that alone, or should a manager or the owner agree first? → the owner answers at the build's plan review.
  - A) The agent that runs the build does it, and its reason is recorded — no stop; a mistaken correction costs one extra red run.
  - B) In a managed run only the manager does it; elsewhere the agent does — a second look, but the build waits for the manager.
  - C) The owner approves each correction — the strictest, and it brings back the question the issue wants to remove.
  - Recommended: A) the agent that runs the build does it — `Decision order` step 4, goal `Runs finish unattended`. It is also the issue's own assumption.
  - Default if unanswered: the plan assumes A
- **Q2 — What proves that a record is wrong:** Is a written reason enough to accept the correction, given that the tests must then fail again in a new recorded run? → the owner answers at the build's plan review.
  - A) A written reason and the new red run — the reason alone clears nothing, because the tests stay unproven until the run.
  - B) The same, and a second agent reviews the reason first — a second opinion, at the cost of one more agent for each correction.
  - Recommended: A) a written reason and the new red run — `Decision order` step 4, goal `Fewer tokens`: the new run already gives the proof that a review would only predict. It is also the issue's own assumption.
  - Default if unanswered: the plan assumes A
- **Q3 — How strictly "code exists" is read:** `[check this first]` A repaired shared helper is itself a changed file. Should it block the correction, or only changes to the files the group's tasks are meant to write? → the owner answers at the build's plan review.
  - A) Only the group's own code, written after the task's first red run, blocks it: a finished code step, a change to the code agent's log, or a changed file that the group's tasks name — a repaired helper is allowed, and so is a task added to a group that already has code.
  - B) Any changed file outside the tests blocks it — simpler to explain, but it refuses a run whose shared helper was just repaired.
  - Recommended: A) only the group's own code blocks it — `Decision order` step 3: B cannot give the outcome, because the repair this issue is about would block its own correction.
  - Default if unanswered: the plan assumes A

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1296
```

Or, to address the reasons first: `/bkit-plan #1296`
