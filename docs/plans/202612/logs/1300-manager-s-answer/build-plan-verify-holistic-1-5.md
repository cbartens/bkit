Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

7 of 7. The plan has 7 groups.

## Integration Gaps

0. Group 7 (Tasks 17-20) fits the earlier groups:

- Task 17 and Groups 1, 2 and 6: `migrateStatusLogs` now creates its temporary file with `flag: "wx"` and turns `EEXIST` into an error naming the path. `migrateDecisionAnswerBy` (Tasks 1 and 11) still reaches it only through `runBkitDocs`, and `core.integration.test.ts` (the real upgrade path, Task 1 and Task 11 tests) passes. The committed run logs (Task 16) need no rewrite: `node dist/cli.js check` reports `0 write(s) would occur.`, so the new refusal never runs in this checkout. No `*.bkit-migrate.tmp` file is tracked or untracked here.
- Task 18 and Groups 3, 4 and 5: `whoMayAnswerParts` now passes `mainCheckoutRoot(dir) ?? top` to `resolveBkitBinary`. `mainCheckoutRoot` (`.bkit/core/engine/commands/lib.ts:1183`) takes the folder above `--git-common-dir`, the same rule as the guard's `ownerBkitPath` (`.bkit/core/hooks/guardrails-tiers.js:1468`). Both the manager command and the owner forms use that one path. The `host` file choice (Task 9) and the per-question lines are unchanged. `handoverShow` (Task 15) still holds no command line or path, and the Task 15 tests pass.
- Task 19 and Tasks 5, 6, 7, 12 and 13: `apply --by=manager` now takes `top` from the decision file's folder, the root `whoMayAnswerParts` uses. So the refusal (exit 7) and the printed `Who may answer` lines read the same plan copy. The binding check `managedRunFor` reads `--git-common-dir`, which is the same from the main checkout and from a linked worktree. `answerRow` writes through `appendRow` beside the file, as before.
- Task 20 and the Decision Pause in `.bkit/core/workflows/bkit-build.md`: `decisionRouted` matches a `build` `build-decision` `step-done` row naming the file. The workflow writes that row only in Decision Pause step 6, after the answers are recorded. A `Stop` goes to step 7 without step 6, and the route prints `route: "stop"` with no step. So a pause stopped and resumed stays open to a manager answer. This run's own `status.jsonl` shows the same order for decision files 1-1 to 1-8: answers first, then the `step-done` row. A `--fix-task`-only call from step 5 passes no `--by`, so the new fix-task refusal does not touch it.
- Docs: `.bkit/core/.bkit/workflows.md:1093-1094` and `.bkit/core/.bkit/cli.md:180` still describe the manager command, the exit 7 refusal and `handoverShow` correctly. Group 7 needs no `Documentation Updates` row, because the new refusal uses the generic usage exit 2.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: PASS, 0 gaps.
- `build-plan-verify-holistic-1-2.md`: FAIL, 4 gaps. Three were fixed in `build-plan-gaps-remediate-holistic-1-2-log.md`, and the fourth became Task 16.
- `build-plan-verify-holistic-1-3.md`: FAIL, 1 gap (`TASK 1` status-log drift, `Fixable: false`). The owner answered it in `build-decision-1-7.md` Q2 ("Q166 B"), and that answer became Task 16.
- `build-plan-verify-holistic-1-4.md`: PASS, 0 gaps, Tasks 1-16. Challenge round 2 then added Tasks 17-20 (Group 7, `build-decision-1-8.md`), and `build-plan-verify-7-1.md` passed them.

## Notes

- Partial diff coverage. `tmp/bkit-diff-1300-manager-s-answer.md` shows the 20 largest files only. The files listed as `not shown whole` were checked with `git diff f59e069d1 HEAD`, the range since attempt 4. That range changes these source files only: `.bkit/core/engine/ledgers/migrate.ts`, `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/engine/commands/workflow/open-decision.ts`, their `dist/` copies, and two test files, where lines were only added (`decisions.test.ts` +122, `migrate.test.ts` +40). The rest is `docs/plans/**`, six round-2 challenge deferral rows in `docs/deferrals.jsonl` and one engine-written row in `.bkit/friction.jsonl`.
- `build-decision-1-8.md` Q1-Q4 hold no `Owner` lines. `status.jsonl` holds `by: worker` `Fix now` rows for each, with `why: ask:false` at `build.challenge`. Every Q has a recommended `Fix now`, and none is an owner-only point. These rows produced Tasks 17-20.
- The whole-diff file list also holds the `nodejs-core` skill (`.agents/skills/nodejs-core/**`, `.claude/skills/nodejs-core`, `skills-lock.json`). The workflow's install-skills step added it (`build-install-skills.md`, commit `85176213b`). It is not task work and not a gap.
- Checks run in this worktree:
  - `node dist/cli.js check`: exit 0, `0 write(s) would occur.`, no `DRIFT DETECTED`.
  - `pnpm bkit:text:ceiling check`: exit 0, `rules 5844, prompts 86558, workflows 58512`.
  - `scripts/gate/bkit-text-ceiling.json` is unchanged since the merge base `d470d0d3a`.
  - `node scripts/gate/bkit-check-dist.mjs --ref=HEAD`: exit 0.
  - `node dist/cli.js tests plan-check … --existence=report --no-packing`, logged to a scratch file: exit 0, `Problems: 0`, `Existence: 0`. Group 7 holds 4 tasks and 5 `TEST FIRST` tests, within the caps.
- Task 16, checked against the merge base `d470d0d3a`: `git grep -l -E '"by":"(headless|rerun)"' -- 'docs/plans/**/status.jsonl'` prints nothing. The same search at the merge base, the known hit, finds 37 files.
- Tests, under a private TMPDIR, each file named:
  - Unit: 10 files, 1330 passed. The files: `migrate`, `decisions`, `open-decision`, `summary`, `counters`, `lib`, `version-file`, `ask-point-authority`, `workflow-shape` and `instructions`.
  - `cli-doc.test.ts` and `core.integration.test.ts`: 190 passed.
  - The first two runs could not start: `Vitest tests lock exited before readiness (75)`, because two other repositories' test runs held the machine-wide test lock. A retry once the lock was free passed. This is lock contention, not a flaky test, so no `docs/failures.jsonl` row was written.
- The five group 7 `Derived Test Matrix` names (rows 17, 18, 19 and 20 twice) exist in their target files. A control search with a made-up name finds nothing.
- Matrix rows for Tasks 13-15 and 17-20 name their tests in the task's `TEST FIRST` field, not in `DONE WHEN`, because the challenge writes tasks in that form. `build-tests-green-7-1.md` (`Enforced: true`, `Gaps: 0`) records each of them red, then green. The earlier verify reports accepted the same form for Tasks 13-15.
- The Task 13 and Task 20 refusals overlap. If the owner's answer already carries a `fixTask`, or the pause is already routed, `apply --by=manager` now exits 2 with Task 20's message ("the build already acted …"). It does not exit 7 with Task 13's message. Either way nothing is written. Task 20's `DONE WHEN` covers that case for any recorded answer, and the Task 13 test still passes. No gap.
- Unchanged since attempt 4, and still holding: `pnpm bkit:gate:static` (named in Task 10's `DONE WHEN`) was not run here, because the local-tests rule forbids running `bkit:gate:*` scripts. Its parts were run instead: `bkit check`, `cli-doc.test.ts`, `instructions.test.ts`, `ask-point-authority.test.ts` and the text ceiling, all passing.
- Decision records: `build-decision-1-1.md` Q1 (plan accepted), `build-decision-1-6.md` Q1 (route 1, Task 15), `build-decision-1-7.md` Q2 (`Fix now`, Task 16) and `build-decision-1-8.md` Q1-Q4 (`Fix now` by worker, Tasks 17-20). No record accepts a gap.
- Test-first audits: none was supplied as input this attempt, so step 8 had nothing to decide.
- Slop: `tmp/1300-slop-delta.txt` (base `d470d0d3a`) reports `added: 0`, `worsened: 0`.
- The uncommitted `status.jsonl` change in this feature's own log holds the workflow's own engine rows. It was left untouched.

## Identified Gaps Log

None
