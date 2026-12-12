# Debug Abort Handover

## The Short Version

The build for #1180 stopped because it ran out of its allowed holistic check rounds. The last check found two wording mistakes in the plan's test table, not in the code. The code works: 1786 of 1786 tests pass. No diagnose attempt ran, because nothing was broken in the code.

## What's Actually Happening

- **Symptom:** `counters route --name=HOLISTIC_ATTEMPT --point=build.holistic` exited 1 (value 3, max 2, ask false, grants 0, next failure-path). The run then wrote `workflow-failed`.
- **Trigger:** Holistic verification attempt 5 (`build-plan-verify-holistic-1-5.md`) returned CONCERNS with 2 gaps, both `Fixable: true`. No fix round was left.
- **Proximate cause:** the plan's Derived Test Matrix disagrees with the tasks.
  - TASK 25: the matrix row at plan line 138 names `a standalone invocation named for a shipped subagent carries that agent` (`status.test.ts`). No such test exists, and it contradicts Task 25's DONE WHEN. The real test is `a standalone invocation named for a shipped subagent without --agent is refused` (`status.test.ts:2060`), and it passes.
  - TASK 24: the planned test `the decisions corrector reports a stale owner decision as a finding and writes nothing` (`agent-wording.test.ts:415`) has no matrix row.
- **Root cause:** challenge round 2 merge commit `1c569f428` changed the tasks' TEST FIRST lines and left the matrix alone. The task text and the matrix are two copies of one fact.
- **Contributing factors:** this was the fifth holistic round. Earlier rounds found real gaps (Task 11 `--goal` wording, the corrector's rows stamped `decided.by: owner`) and fixed them. Machine load stayed above 8 for 20 tries, and the tests ran anyway.

## Rot Signals

None. No diagnose attempt ran, so no slugs or evidence exist.

## Out-of-Scope Recommendations

None from diagnose attempts. Two observations from attempt 5, not gaps:

- `docs/observability.md:103` and `docs/architecture.md:105` do not say that the engine now issues the operation id for an in-run decision append. Both statements stay true.
- The group 7 prompts ceiling raise (83527 to 83543, commit `cda9d05f0`) has no decision file and no `owner-directed-fix` status row. The owner should confirm they ran the raise.

## Attempt History

<!-- prettier-ignore -->
| Strategy | What was tried | Result |
| --- | --- | --- |
| STANDARD | Holistic verify 1-1, then remediate | 2 gaps (Task 11 `--goal` wording, `docs/testing.md:1034`); fixed in `4fe8e5c6d` |
| STANDARD | Holistic verify 1-2 | PASS, Tasks 1-12 |
| STANDARD | Holistic verify 1-3, then remediate | 1 gap (corrector attribution); fixed in `26c24be88`, test moved to Task 21 |
| STANDARD | Holistic verify 1-4 | PASS, Tasks 1-21 |
| STANDARD | Group 7 added by challenge round 2; verify 7-1, remediate, 7-2 | PASS, Tasks 22-25 |
| STANDARD | Holistic verify 1-5 | CONCERNS, 2 matrix gaps, counter exhausted, run failed |

## Verified Resolutions (do not roll back)

- `4fe8e5c6d`: debug-remediate step 11 wording and the `docs/testing.md:1034` row.
- `26c24be88`: `--agent=bkit-utility-update-decisions` on the corrector invocation, with its test in Task 21.
- Group 7 code (Tasks 22-25), including the prompts ceiling at 83543.
- Attempt 5 checks: 15 files, 1786 of 1786 tests passed; `pnpm bkit:text:ceiling check` ok; `bkit check` reports 0 writes; `dist/` is current.

## Persistent Errors

- Step 10 sub-step 8: `counters route --name=HOLISTIC_ATTEMPT --point=build.holistic` exited 1 (value 3, max 2, ask false, grants 0, next failure-path).
- Event sequence (status.jsonl): holistic verify 5 `step-done` CONCERNS at 07:40:35Z, then `counters route`, then `workflows fail`, then `workflow-failed` at 07:41:31Z.
- Files: the plan's Derived Test Matrix (`docs/plans/202612/1180-rules-one-decision-plan.md`, row at line 138 and the missing Task 24 row).
- Not run since group 7 landed: `pnpm build`, a fresh scratch install/upgrade, the full `bkit:gate:static-unit-integration`, and any holistic gate.

## Recommended Next Steps

1. Edit the two matrix rows by hand, then re-run holistic verify and the holistic gate.
   - ✅ FIXES: both gaps.
   - ❌ does not FIX: the unrun gate and build checks.
   - ⚠️ COST: low; needs a counter grant or reset by the owner.
2. Owner grants one more holistic round, and a remediate agent edits the matrix.
   - ✅ FIXES: both gaps, with an audit trail.
   - ❌ does not FIX: anything else.
   - ⚠️ COST: one extra verify and gate cycle.
3. Skip the matrix fix and go to ship.
   - ✅ FIXES: nothing in the plan.
   - ❌ does not FIX: the plan-vs-test mismatch, which stays on record.
   - ⚠️ COST: the unrun holistic gate and the plan text drift stay open.

## Recommended Path

Option 1. Both gaps are plan text, the code and tests are green, and the fix is two table rows. Then run the full holistic gate, because none has run since group 7.

## Reference Docs

- `docs/plans/202612/logs/1180-rules-one-decision/build-error.md`
- `docs/plans/202612/logs/1180-rules-one-decision/build-plan-verify-holistic-1-1.md` to `-1-5.md`
- `build-plan-gaps-remediate-holistic-1-1-log.md`, `-1-3-log.md`
- `build-plan-verify-7-1.md`, `build-plan-verify-7-2.md`, `build-challenge-2.md`
- Failure ledger key: `build-1180-holistic-matrix-gaps-exhausted-rounds` (`docs/failures.jsonl`)
- Tracker: failure comment on issue #1180 (comment 7613651020)
