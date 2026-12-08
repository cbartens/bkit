Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3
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

- `build-plan-verify-1-1.md`: `CONCERNS`, 2 gaps, both `Fixable: true`. The Task 3 gap was `planned-test-lock.integration.test.ts` calling `apply --by=headless` with no `--point`. The Task 1 gap was the `ledgers/status.ts` row-type docs.
- `build-plan-gaps-remediate-1-1-log.md`: `PASS`, both fixed. This attempt confirms both fixes in the code (see `Notes`).

## Notes

- This attempt judges the group against the group diff in `build-diff-1-2.md` (17 files, source, dist and generated) and the brief's `Deviations`: one record per choice is the existing `decision-answer` row, not a new `auto-decision` type, `ENGINE_ROW_TYPES` replaces `OWN_VERB_TYPES`, and `appendLocked` does the locked append. Because the plan was deliberately not revised, the substitution is not logged as a gap. Test names still say `auto-decision`, as planned.
- Checks run in this worktree:
  - `decisions.test.ts`, `status.test.ts`, `run-facts.test.ts`, `.bkit/core/engine/tools/cli-doc.test.ts` and `planned-test-lock.integration.test.ts`: 5 files, 362 tests, all pass.
  - `pnpm typecheck`: exit 0.
  - `pnpm test:harvest`: 77 pass, 0 fail.
- Round-1 Task 3 gap is closed. `planned-test-lock.integration.test.ts:2044-2050` now passes `--point=build.verify`, and the file passes. A text search for `--by=headless` across `*.ts` / `*.mjs` outside `dist` finds no other engine or test caller without `--point`. The only exception is the deliberate `refuses a missing --point and writes nothing` test at `decisions.test.ts:3504`.
- Round-1 Task 1 gap is closed. The `ENGINE_ROW_TYPES` JSDoc in `.bkit/core/engine/ledgers/status.ts` now names `decisions record`. The new `DecisionRecordRow` type (`point`, `question`, `chose`, `reason`, `why`, `runtime`, optional `artifact` / `assumed`, and no `file` / `q` / `answer` / `by`) sits beside `DecisionAnswerRow`, whose JSDoc points at it.
- Task 1 is satisfied. The `record` verb takes `--file --workflow --point --question --chose --reason --artifact` and has no `--needs-confirm`. `why` and `runtime` come from `classifyAt`. `askPoint` refuses an unknown point with exit 2, and a workflow that does not own the point is refused too. `lineFlag` refuses an empty or multi-line field and names it. A missing status file exits 3. An absolute or out-of-repo `--artifact` exits 2. `status row --type=decision-answer` names `decisions record`. `MARK_ROWS` gains `decision-answer` in both `run-facts.ts` and `scripts/harvest/bkit-harvest.mjs`. `cli.md` is synced. All 8 planned tests pass, and so do typecheck, cli-doc and harvest.
- Task 2 is satisfied, and was already ticked `[x]` in the plan. All 6 planned tests pass.
- Task 3 is satisfied. `--point` is required, and a non-`build.` point is refused with "must be a build. point". The status file is checked (exit 3) before `checkProblem` and before any write. Each settled row gains `point`, `why`, `question`, `chose` (with its letter) and `reason`. The output key is `recorded`. All 6 planned tests pass, as do the 19 updated `apply --by=headless` calls and the `assumed()` / `--by=owner` / `pending` cases. Following the plan-currency finding, the decision file is no longer written by headless apply, so the "rows before the decision file" ordering has nothing to order against.
- Test-first audit (`build-tests-green-1-2.md`): `Enforced: true`, 0 gaps, 0 unproven. It has no `Taken over`, `Updated tests` or `Already landed` sections, so step 8 had nothing to decide.
- Errors use the engine's `CommandError` exit-code and stderr convention, which is the same path as the surrounding verbs.
- Expected between groups, and not a group-1 gap: `.bkit/core/workflows/bkit-build.md` still runs `decisions apply --by=headless` with no `--point`, so that call now exits 2. Task 6 (group 2) adds `--point={PAUSE_POINT}`. Group 2's summary renderer must read the row shapes this group writes: `record` rows carry `question` / `chose` / `reason` / `why`, and headless rows carry `question` = the item title with `q` beside it.
- No decision record was supplied, so no gap is accepted by one.

## Identified Gaps Log

None
