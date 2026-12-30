Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 7, 8, 9, 10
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

None

## Notes

- **Result:** Tasks 7, 8, 9 and 10 are satisfied. Task 6 is done except for leftover old-rule text in two documents (see the log below). Its test, rule, table rows, `jsonl.md`, `data-schema.md`, `security.md`, the text-ceiling row and the three `docs/decisions.jsonl` rows are in place. The new flags in `cli.md` came with Task 1.
- **Tests run here:** 18 named unit test files pass (2,183 tests): the seven that hold the changed tests, `render/trackers.test.ts`, `tools/instructions.test.ts` and nine that read the changed docs, ledgers or guard cases. No integration test and no full suite was run.
- **Commands run here:** `node dist/cli.js check` reports `0 write(s) would occur`, `pnpm bkit:text:ceiling check` reads rules 6095, prompts 89731, workflows 59146, and the instructions dry run prints nothing (the `sync has nothing left to rewrite` test passes too).
- **Task 10 comparison, repeated independently against `028c32365`:** over 15,557 tracked files no old match is lost and no file is newly matched. Over every line of the `docs/plans/` files that mention `Sensitive-file changes`, no old match is lost. The only new match outside this run's own files is `docs/plans/202612/logs/1155-ask-owner-change/build-tests-red-2-1.md:1066`, as the task log says.
- **Task 8:** the changed lines are identical in all five `manage` files, and neither `Never answer it as the manager` nor `--step=2` is left.
- **Word limits:** the three `reason` changes in `bkit-text-ceiling.json` are the owner's raise (`Q42 A`, relayed by the manager, in the brief note). No gap. The counts match that answer exactly. Fixing the two gaps does not change them, because neither file is counted.
- **Sensitive files:** the owner's `PLAN_REVIEW` `Accept` in `build-decision-1-1.md` (`Q26 A`) lists the edited files. `docs/data-schema.md` is covered by the same answer in the brief note. No guard, must-block case, CI workflow or `.husky` file changed in this group.
- **Rewritten tests:** the changed assertions in `ask-point-authority.test.ts`, `sensitive-files.test.ts` and `workflow-shape.test.ts` are ones that stated the old rule, and the task log lists them for the issue comment. The `decisions.test.ts` change is a rename with its assertions kept. I found no loosened planned test.
- **Limit, no gap:** `namesGuardFile` matches `.bkit/core/hooks/` but not the same folder written without its last slash. The task names only the form with the slash.
- **Not checked:** `pnpm bkit:graph:check` (no `graphify` here; the manager runs it at the landing). `dist/` was not rebuilt, only compared by reading: the changed patterns are in it.

## Identified Gaps Log

TASK 6: `.bkit/core/.bkit/workflows.md:1034` and `:1050` (and the rendered `.bkit/workflows.md`) — the task's `DONE WHEN` wants the rule, the table and the docs to state the same test, but line 1034 still says "The `PLAN_REVIEW` of a plan with unconfirmed sensitive-file changes is also the owner's alone, in a session and headless", which contradicts the new `ask:build.plan` and `workflow:build.sensitive-file` rows and `whoMayAnswer`, and line 1050 still says the task, gap-fix and Step 14 subagents read "an owner `PLAN_REVIEW` or `Fix now`" while `bkit-build.md` now reads any. Reword both to the manager-or-owner rule (owner alone for a file only the owner approves, and outside a managed run), then run the upgrade — Fixable: true
TASK 6: `docs/testing.md:818`, `:819` and `:820` — the `ask-point-authority`, `sensitive-files` and `PLAN_REVIEW` forwarding rows still describe the replaced rule: Group 4 delegates only "a protected-file edit that only carries out an earlier owner decision", build prompts block "non-owner `PLAN_REVIEW` claims" and take a manager `Fix now` only "with the owner's words and the decision link", and `approvedSensitive` shows "on owner `Accept` only". The tests and `approvedPlanReviewSensitiveChanges` now do the opposite. Reword the three rows to what the tests assert — Fixable: true
