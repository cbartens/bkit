Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 2
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Judged against the group diff `ecea5285c~1..d8abe8cbc` (`build-diff-1-1.md`, 13 files) under the brief's `Deviations`: one record per choice as the existing `decision-answer` row, `ENGINE_ROW_TYPES` in place of `OWN_VERB_TYPES`, `appendLocked` for the append. The substitution itself is not logged as a gap.
- Checks run in this worktree: `decisions.test.ts`, `status.test.ts`, `run-facts.test.ts` and `.bkit/core/engine/tools/cli-doc.test.ts` pass (4 files, 339 tests). `pnpm typecheck` exits 0. `pnpm test:harvest` exits 0 (77 pass). Neighbouring files that read `decision-answer` rows or `run-facts` (`workflows`, `summary`, `steps`, `open-decision`, `tests`, `tasks`, `challenge`, `runs` `.test.ts`) pass (8 files, 1280 tests).
- Task 1: `record` verb exists with `--file --workflow --point --question --chose --reason --artifact` (no `--needs-confirm`); `why` and `runtime` come from `classifyAt`; the rows go through `appendLocked`; `status row --type=decision-answer` names `decisions record`; `MARK_ROWS` gains `decision-answer` in both copies; `cli.md` is synced. All 8 planned tests pass, and so do typecheck, cli-doc and harvest. It is held back only by the `ledgers/status.ts` contract gap logged below.
- Task 2: satisfied. `--from-grill` splits at the first `: `, writes all or nothing, turns `None.` into zero rows, and refuses a wrong point and `--question/--chose/--reason`. All 6 planned tests pass.
- Task 3: all 6 planned tests, the 19 updated `apply --by=headless` calls and the `assumed()` / `--by=owner` / `pending` cases pass. But `planned-test-lock.integration.test.ts` still calls `apply --by=headless` with no `--point` and now fails (run here: exit 2, expected 0). The group gate does not run that file because the group did not change it.
- Test-first audit (`build-tests-green-1-1.md`): `Enforced: true`, 0 gaps, 0 unproven, and no `Taken over`, `Updated tests` or `Already landed` sections, so step 8 had nothing to decide.
- Small differences from the plan text, not gated by any `DONE WHEN` and not logged: the `--from-grill` row `reason` reads "the grill took its recommendation without asking the owner" (plan: "recommended answer; nobody was asked"); `record` emits `{ recorded }` (plan: `{ written, rows }`); headless rows carry `question` = the item title with `q` beside it (plan: `Q{n} — {title}`). Group 2's summary renderer must read these shapes.
- Expected between groups and not a group-1 gap: `.bkit/core/workflows/bkit-build.md:245` still runs `decisions apply --by=headless` with no `--point`, which now exits 2. Task 6 (group 2) adds `--point={PAUSE_POINT}`.
- No decision record was supplied; no gap is accepted by one.

## Identified Gaps Log

TASK 3: `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `a takeover of an earlier task's planned test > a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline` now fails (line 2044-2045: `decisions apply --by=headless --file=logs/build-decision-1-1.md` with no `--point` exits 2, expected 0); Task 3 made `--point` required but left this existing caller unfixed — add `--point=build.verify` (or the pause's build point) to that call — Fixable: true
TASK 1: `.bkit/core/engine/ledgers/status.ts` still describes the reused row as written only by `decisions apply`: the `ENGINE_ROW_TYPES` JSDoc (line 521) names only `decisions counts` and `decisions apply`, and `DecisionAnswerRow` (line 562-578) says "appended by `decisions apply`" and declares `file`, `q`, `answer` and `by` required, while `decisions record` rows carry none of them and add `point`, `question`, `chose`, `reason`, `why`, `artifact` — name `decisions record` as a writer and make the type match both row shapes — Fixable: true
