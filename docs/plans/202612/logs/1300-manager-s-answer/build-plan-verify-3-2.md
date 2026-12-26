Verdict: PASS
Failures: 0
Fixable: false
Tasks: 5, 6, 7, 12
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-3-1.md`: `CONCERNS`, 1 gap (Task 5: `whoMayAnswer` found the challenge task with a hand-written task-marker regex instead of `parsePlanBlocks`), `Fixable: true`.
- `build-plan-gaps-remediate-3-1-log.md`: `BLOCKED`, because the fix needed the planned fixtures changed by the tests step.
- `build-decision-1-4.md` Q1 was answered `Fix now` (`by: worker`, `why: ask:false`, step 3 in `status.jsonl`), which added Task 12 to Group 3.

## Notes

- Mode: Group. Judged Tasks 5, 6, 7 and 12 against `build-diff-3-2.md`. Neither brief has `Deviations`. Group 3 now holds 4 tasks and 21 `TEST FIRST` tests, inside the caps.
- Task 12: `git diff 24ed696a2 HEAD` shows that the hand-written `<!-- bkit:task N start -->...end -->` regex in `whoMayAnswer` is replaced by `parsePlanBlocks(text).tasks.find(...)?.text`. `SEVERITY` and the `**Fixable:** true` check now read only that block's text. `PlanTaskBlock` has no parsed Severity or Fixable field, so the block-scoped `**Fixable:**` regex is the read the UPDATE field asks for, not a parallel reader. `git grep -n -E 'bkit:task .*start' -- .bkit/core/engine/commands/workflow/open-decision.ts` printed nothing (exit 1). The same pattern finds 3 hits in `open-decision.test.ts`, so the search works. Both `whoPlan` (`open-decision.test.ts`) and `writePlan` (`decisions.test.ts`) now wrap their tasks in `<!-- bkit:group 1 start -->` / `end`.
- `dist/` was not rebuilt, because this step does not build. `dist/commands/workflow/open-decision.js:1069` reads the task through `parsePlanBlocks`, which matches the source. The `dist/` hunks for `decisions.js`, `plan-blocks.js`, `summary.js` and `settings.js` carry the same changes as their sources.
- Tests run under the private TMPDIR: `open-decision.test.ts`, `ask-point-authority.test.ts`, `decisions.test.ts` and `summary.test.ts`. All 4 files passed, 482 tests, none skipped. That covers all 21 `TEST FIRST` tests, plus `refuses --reason as an unknown flag`, `a manager answer in a managed run reaches the build summary` and `a manager Accept is listed as assumed, not confirmed by you, at ship`.
- `node dist/cli.js decisions apply --help` lists `manager`, `--step`, `--goal`, `--reason` and exit code `7`. `node dist/cli.js check` exited 0. `pnpm exec tsx .bkit/core/engine/tools/cli-doc.ts` (no `--write`) exited 0.
- Test-first audit (`build-tests-green-3-2.md`): `Enforced: true`, 1 gap, `Unproven: 0`. The Task 5 `delete-still-referenced` gap for `SEVERITY` is no gap. Every hit from `git grep -n -w SEVERITY` refers to the new export at `plan-blocks.ts:35`, and `summary.ts` has no declaration left. The report has no `Taken over`, `Updated tests` or `Already landed` sections. The fixture wrappers that Task 12 adds to `whoPlan` and `writePlan` add lines only.
- Derived Test Matrix rows for Tasks 5-7, and the two Task 12 rows (plan lines 187-188), each map to a `TEST FIRST` test named in that task's `DONE WHEN`. No error-logging path in this group falls under `docs/observability.md`. The group's only documentation update, the `cli.md` regeneration, is done. Task 10 (group 4) owns the other `Documentation Updates` rows.
- Out-of-scope observation, not a gap, since `DONE WHEN` passes: in Task 5's test `a challenge finding with no readable severity is the owner's to accept`, the `noSeverity` plan is inline text with no group wrapper. `parsePlanBlocks` counts only tasks inside a group (`counted: group !== null`, `plan-blocks.ts:630`). So that case now reaches the "task not found" branch, the same one as `noTask`, and nothing tests a counted task block that has no `**Severity:**` line. Wrapping that inline plan in a group would bring the branch back under test. Proposed separately, and not logged to `docs/failures.jsonl`, because it is a coverage weakness, not a bug.

## Identified Gaps Log

None
