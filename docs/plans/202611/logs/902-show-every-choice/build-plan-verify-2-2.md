Verdict: PASS
Failures: 0
Fixable: false
Tasks: 4, 5, 6, 7
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `docs/plans/202611/logs/902-show-every-choice/build-plan-verify-2-1.md`: CONCERNS, 5 gaps (Tasks 4, 6, 7), all `Fixable: true`.
- `docs/plans/202611/logs/902-show-every-choice/build-plan-gaps-remediate-2-1-log.md`: 6 DONE lines, 1 BLOCKED line (planned debug tests needed a rewrite); the rewrite was taken over by plan Group 4 (Tasks 11-13, `build-plan-tests-4-log.md`).

## Notes

- Round-1 gap 1 (stale `bkit-debug.none.txt`): closed. `.bkit/core/engine/render/trackers.test.ts` passes.
- Round-1 gap 2 (`LOOP_ROUTINE` never cleared): closed. `bkit-debug.md` Loop Question step 1 now says `Clear LOOP_ROUTINE.` before any arm sets it.
- Round-1 gap 3 (two record fences, `LOOP_ARTIFACT` unheld on the failed-read arm, empty `--artifact=`): closed. One `"{BKIT}" decisions record` fence sits under `**If** LOOP_ASK = false **and** LOOP_ROUTINE is not held`. `LOOP_ARTIFACT` is held before the exit routing. `--artifact` is added quoted through `set -- "$@"` only when `LOOP_ARTIFACT` is non-empty. `decisions record` (`decisions.ts:654-727`) accepts `--point`, `--workflow`, `--question`, `--chose`, `--reason` and the optional `--artifact`, and `--workflow=debug` owns `debug.fix` / `debug.soak`.
- Round-1 gap 4 (record wording): closed. The record passes `--question="Q1 — Fix"` / `"Q1 — Soak"` and `--chose="B) Try again"`, which match the question's `B) Try again` option.
- Round-1 gap 5 (no question number on build lines): closed. `choiceLine` (`summary.ts:549-551`) puts `Q{q} — ` before a question that has no `Q<n>` prefix. No `summary.test.ts` case asserts that prefix; no DONE WHEN names one, so this is not a gap.
- Regressions: none found. Tests run on the current state, each file named in one `pnpm vitest run`: `summary.test.ts`, `workflows.test.ts`, `owner-wait-rows.test.ts`, `status-holes.test.ts`, `workflow-shape.test.ts`, `trackers.test.ts`, `instructions.test.ts`, `counter-prose-audit.test.ts`. Result: 8 files, 1111 tests passed. `workflow-shape.test.ts` is unchanged in this group (absent from `build-diff-2-2.md`, no diff since `b23fda362`). `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` printed nothing and exited 0; `instructions.test.ts` passing backs up that empty result. `rg 'Ship Completed with Assumed Items' .bkit/core/engine` matches only the absence assertion at `summary.test.ts:2973`.
- Task 6 is judged on the workflow text and on the three rewritten tests as they now stand (caller Context: the rewrite has the owner manager's approval). The tests pin one record line with `--chose="B) Try again"`, `--reason="{LOOP_TREND_LINE}"` and `"$@"`; the soak, fix and quoted optional-artifact `set --` lines in order before it; the record before the narration and before step 3; the not-routine guard; and the failed-read arm going to step 2 while the ask-on arm goes to the Failure Path.
- Taken over (plan Group 4, Tasks 11-13, outside this group's scope and left off `Tasks`): `owner-wait-rows.test.ts` `... > bkit-debug.md records an ask-off Loop Question choice before it narrates`, `... > bkit-debug.md records on the would-have-asked branch and never on a routine continue`, `... > bkit-debug.md records the choice when the progress read fails`. `build-tests-red-4-1.md` marks all three `taken-over`, passing after the rewrite, not proven failing.
- Test-first audit (`build-tests-green-2-2.md`): `Enforced: true`, 23 tests red then green, `Gaps: 0`, `Unproven: 0`. It has no `Taken over`, `Updated tests` or `Already landed` sections.
- Task 7 precondition (#911 on `dev`) was confirmed in round 1 (`b46431c0d`, per `build-plan-current.md`). The `ship.merge goes only to the Failure Path` guard passes.
- No decision record (`build-decision-*.md`) is supplied for this group.

## Identified Gaps Log

None
