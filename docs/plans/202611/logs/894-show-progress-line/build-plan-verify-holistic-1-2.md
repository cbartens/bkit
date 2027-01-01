Verdict: FAIL
Failures: 1
Fixable: false
Tasks: 1, 2, 3
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

`Holistic`

## Groups Verified

1 of 1

## Integration Gaps

0. The plan has one group, so the links between its three tasks were checked:

- The line that `steps done` prints for `build-group-start` (Task 2) and the line that `status progress` prints from the same row (Task 1) are identical.
- The command in the five `manage` files (Task 3) matches the verb, flag and output of Task 1. The changed lines are the same in all five.

## Previously Attempted

`build-plan-verify-holistic-1-1.md` gave `PASS` with 0 gaps. Holistic gate attempt 1 then failed (`related, named, graph`), and a fix round made three changes: `latestProgress` moved to its own file, unusable logs now exit 3, and a test covers two debug fix rows. This attempt checks the plan again with those changes.

## Notes

- **The one gap is about approval, not behaviour.** The `HELPER_SOURCES` entry follows the pattern of the entries around it, and `conventions.test.ts` passes with it.
  - **Why the file counts as sensitive:** the list exempts files from a check, and the rule says to treat a file as sensitive when unsure. Earlier plans differ: #1140 lists the same kind of edit under `Sensitive-file changes`, and #1237, #1240 and #1369 make it as an ordinary task edit.
  - **What was searched:** the run's decision record, and the comments on #894 and #1147. #894 holds the question (comment 8281863244) but no answer.
- **Tasks:** all three meet their `DONE WHEN`. `latestProgress` is in `latest-progress.ts` as the changed plan says, and `steps.ts` does not import it.
- **Real run of `dist/cli.js`,** in a scratch clone with a worktree:
  - The clone and the worktree printed the same line for this run's log. With a second group added to the plan, the group start and the read both printed `Progress: █████░░░░░ 53% · Step 7/16 Plan Execute · Group 2 of 2`, also after repeated rows for Steps 1 and 2.
  - The log hash and the `git status` of both checkouts stayed the same around the reads from the clone.
  - A broken plan gave exit 2. A line that is not JSON and a directory gave exit 3. A missing log printed nothing and gave exit 0.
- **Tests run here:** 8 files, 960 passed, 0 failed: `latest-progress`, `step-table`, `status`, `progress.integration`, `conventions`, `workflow-shape`, `trackers` and `instructions`. The four files with planned tests only gain lines.
- **Checks run here:** `pnpm bkit:text:ceiling check` passes and its JSON is unchanged. `node dist/cli.js check` exits 0. `cli-doc.ts` and `instructions.ts`, run without `--write`, printed no drift.
- **Not run here:** the full suite, the gates, `pnpm bkit:graph:check`, and the changed `launch` and `tracker` integration tests. `dist/` was compared with the source by reading, not by a rebuild.
- **Matrix and docs:** each `Derived Test Matrix` row has its test, and every `Documentation Updates` row is done. The test-first audit has 0 gaps and 0 unproven tests.
- **Other protected edits:** the owner's `Accept` in `build-decision-1-1.md` (not assumed) covers the workflow, the `manage` files, `.bkit/instructions.md` and the installed copies.
- **Known limit, not a gap:** a log whose only line is `[1]` prints nothing and exits 0, not 3. The shared reader causes it. `docs/failures.jsonl` holds it as OPEN, LOW: `status-log-reader-accepts-a-json-array-line`.
- **Before landing:** revert commit `6d7a21c52`, which makes `.husky/pre-push` run only `bkit:gate:min` for this branch. It predates the build and belongs to no task. The status comment on #1147 records its approval (Q18 A) and its removal before landing.
- **Outside the plan, in the diff:** `13131b72d` moves the tracker probe script under `tests/`, and `9e65bf44e` lets the fake git read its input. Both repair tests that were red in the gate. Their rows in `docs/failures.jsonl` are still OPEN: `tracker-jira-redaction-test-imports-pruned-spike-file` and `launch-env-cat-file-cause-test-reports-epipe-under-load`.

## Identified Gaps Log

TASK 1: `.bkit/core/engine/commands/conventions.test.ts` — Sensitive files: commit `1118687ed` adds `latest-progress.ts` to `HELPER_SOURCES`, the list of files this check exempts, and no decision record approves it. `bkit decisions answers` on `build-decision-1-1.md`, the run's only record, does not list the file. The manager's approval stands only in the commit message and the gap-fix log, which the check must refuse. To close it: a decision record with a `Fix now` by the owner or manager, titled with this file and naming this one entry — Fixable: false
