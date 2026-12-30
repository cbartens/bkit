Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 of 4

## Integration Gaps

0. How Group 4 works together with the earlier groups:

- **Group 4 and Group 1:** `pruneFeature` moves files into a `bkit-prune-…` folder in the Git folder. The keep list, the checks for changed files and symbolic links, the single commit and exit code 80 are unchanged.
- **Group 4 and Group 2:** the free-index check, the second in-use check, the search for a commit that landed, and the printed recovery command all still work with the move. A file comes back as the same file, so no content is read from a commit any more.
- **Group 4 and Group 3:** all issues are still read before the first move, and the moves and the commit run in one `withCleanup` call with no network call in between. Leftover deletions are still only reported.
- **`pruneFeature` for #1382:** called directly, it makes no commit, and after an error every file is back and no folder stays.
- **Sources, `dist/` and installed copies:** a fresh compile into a scratch folder gives the same files as `dist/`. The installed `cli.md`, `jsonl.md` and `workflows.md` differ from their sources only in the managed marker line, and their sentences still match the code.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` (`PASS`, 0 gaps) covered Group 1. `build-plan-verify-holistic-1-2.md` (`PASS`, 0 gaps) covered Groups 1 to 3, before Group 4 existed.
- Group reports: Group 1 `PASS`; Group 2 `CONCERNS` (4 gaps), `CONCERNS` (1 gap), then `PASS`; Group 3 `PASS`; Group 4 `PASS`. The two `build-plan-gaps-remediate-2-*-log.md` files record all five gaps as fixed.

## Notes

- **Range judged:** `git diff 128dc4bcd...HEAD`, with `HEAD` at `70448d548`.
- **Tests run here:** `plans.integration.test.ts`, `plans.test.ts`, `cli-doc.test.ts` and `instructions.test.ts`, with the `setpriv` prefix: 233 of 233 passed. All 31 `Derived Test Matrix` rows have their test.
- **Checks run here:** `pnpm typecheck`, `pnpm bkit:lint:file` on the five changed source and test files, `prettier --check` on `plans.ts` and its integration test, `pnpm bkit:text:ceiling check` and `bkit check` (12 advisories) all exit 0. No word limit changed.
- **Tried with `dist/cli.js` on throwaway repositories in the scratchpad, all as the plan asks:**
  - `--all` over eight features pruned the closed ones in one commit of 7 deletions. It named the open, unreadable, locked, checked-out and unshipped ones with their reasons, and exited 80. A folder with only kept files caused no tracker call.
  - A leftover deletion was named and not committed, a staged file stayed staged, and a second run made no commit.
  - After a valid ship row was added, the feature without an issue was pruned too.
  - The commands in `.bkit/jsonl.md` showed a pruned file again, and `bkit fids find` answered the same before and after for the two features checked.
  - A refused commit in a linked worktree, a commit during an unfinished merge, and SIGTERM to the process group during the commit hook each put every file back.
  - After SIGKILL during the hook, the next run named the leftovers and the `bkit-prune-…` folder, and left the folder there. The printed command brought the files back.
  - With the Git folder on another disk (a real `EXDEV` error, which the Group 4 report could not try), the run exited 1 with `Nothing was changed.` and a clean status.
- **Test-first audits:** the final audit of each group is enforced and has no gaps and no unproven tests. Taken over: TASK 11 rewrote the setup of `prune prints the command that brings the files back when it cannot restore them` (TASK 4), as the plan asks.
- **Existing tests:** Group 4 removed no test name and no `expect` line. The logs name each test with a new setup.
- **Size of `plans.ts`:** 1378 lines before Group 4, 1334 now. `build-plan-tasks-4-log.md` says why the drop is small, as TASK 11 allows.
- **Taken from earlier reports, not repeated:**
  - The packed install of TASK 3 (`build-plan-tasks-1-log.md`), because this step may not install. It ran before Groups 2 and 4.
  - The identical `bkit stats` report (`build-plan-verify-holistic-1-1.md`), also from before Groups 2 and 4.
- **Not covered:** reading an issue from a real GitHub, Linear or Jira is tested only with stand-in replies, and everything was run on Linux only.
- **Protected edits:** `repo.ts`, `plans.ts`, `dist/`, `.bkit/version` and the installed copies match the list the owner accepted in `build-decision-1-1.md` (`PLAN_REVIEW`, Accept). The same record accepts that pruning the log folders `697` and `1234-owner-answer-hosts` removes them.
- **Seen, no gap:**
  - `pruneFeature` still returns `base`, the commit it listed from. Nothing reads that field since Group 4.
  - The name of `prune --all names the files of both failures when the commit fails after a later deletion` no longer describes its setup, because no commit is tried there. TASK 11 forbids renaming it.
  - `docs/deferrals.jsonl`, row ending `1094-7a35a799` (open, LOW): its half about an unreported commit no longer applies. Its other half, that one failing feature ends `--all`, still holds.
- **Holistic gate:** its last report, `build-holistic-gate-1-2.md`, is from before Group 4. The gate was not run here.

## Identified Gaps Log

None
