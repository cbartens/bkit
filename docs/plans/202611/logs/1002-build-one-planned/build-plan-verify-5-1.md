Verdict: PASS
Failures: 0
Fixable: false
Tasks: 16, 17, 18, 19, 20
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 5

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

All five Group 5 tasks (Tasks 16–20) satisfy their `DONE WHEN` criteria against `build-diff-5-1.md` and the worktree codebase, with matching `dist/` builds (`dist/commands/workflow/tasks.js`, `dist/commands/workflow/tests.js`):

- **TASK 16:** `buildChangedTestApprovals` in `.bkit/core/engine/commands/workflow/tests.ts` now calls `decisionItems(read, rel)` without filtering to `approval.workflow`, so `workflow: "ship"` `--reject` / `--confirm` rows fold into `item.rejected` and `item.decision`, causing rejected legacy `CHANGED_TESTS` baselines to fail `steps finish` with exit 11 and surface in `tests green` `unproven`.
- **TASK 17:** `addTakeoverTasks` in `.bkit/core/engine/commands/workflow/tasks.ts` checks `precedesOwner(group)` across both group numbers and `groupOrder` before any plan or status write, throwing `takeover allocation conflict` and leaving `plan.md` and `status.jsonl` byte-identical when a new takeover task would precede its `from` owner.
- **TASK 18:** `pendingTakeoverGroups` in `.bkit/core/engine/commands/workflow/tasks.ts` filters `!t.done && named.has(t.task)` and restricts both `readTestFirst` pending detection (`openTasks`) and returned `tasks` lists to open takeover tasks, preventing completed takeover tasks from looping `## Pending takeovers` or reopening a closed last group in `addTakeoverTasks`.
- **TASK 19:** `buildChangedTestApprovals` in `.bkit/core/engine/commands/workflow/tests.ts` lists and reads decision files exclusively from committed `HEAD` (`git ls-tree` / `git show HEAD:<rel>`) and enforces commit provenance via `decisionCommitAllowed` (refusing uncommitted or `CODE_STEPS`-authored decision commits), with the three pre-existing unit fixtures in `.bkit/core/engine/commands/workflow/tests.test.ts` updated additively to commit their legacy decision files.
- **TASK 20:** `lockBaselines` and `buildChangedTestApprovals` in `.bkit/core/engine/commands/workflow/tests.ts` track `rowRun` across `workflow-started` boundaries and match `build-decision-{r}-*.md` for `r >= rowRun && r <= currentRun`, retaining prior-run owner approvals across build restarts without pre-approving newer runs' `changedTests` rows.
- **Test-first audit (`build-tests-green-5-1.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`; all 6 Group 5 `TEST FIRST` tests recorded `red` then `passed`.
- **Decision record (`build-decision-1-1.md`):** Round 1 owner decisions for Tasks 6 and 15 (`Fix now`); no Group 5 gaps accepted. `build-plan-current.md` not present.

## Identified Gaps Log

None
