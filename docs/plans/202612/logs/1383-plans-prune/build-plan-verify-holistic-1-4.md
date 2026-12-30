Verdict: FAIL
Failures: 1
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

6 of 6

## Integration Gaps

0. The one gap below lies inside TASK 7, not between groups. How Group 6 works together with the earlier groups:

- **Group 6 and Group 1:** the keep list, the skip reasons, the single commit and exit code 80 are unchanged. A changed file in one feature of `--all` keeps the prune folder, and the other features are still pruned.
- **Group 6 and Group 2:** after a refused commit, a file that changed goes back to its path with the new text. Free-index check, search for a landed commit and recovery command still work.
- **Group 6 and Group 4:** a folder kept for a changed file is named by the next run as `left in place, from an earlier prune`, and is not touched.
- **`pruneFeature` for #1382:** called without `held`, it keeps and names a changed file, leaves no folder when nothing changed, and puts every file back after an error.
- **Sources, `dist/` and installed copies:** a compile into a scratch folder gives the same files as `dist/`. The installed `cli.md`, `jsonl.md` and `workflows.md` differ from their sources only in the managed marker line.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` (Group 1), `-1-2.md` (Groups 1 to 3) and `-1-3.md` (Groups 1 to 4): each `PASS` with 0 gaps. None of them tried a write between the free check and Git's own read, which is the gap below.
- Group reports: Group 1 `PASS`; Group 2 `CONCERNS` (4 gaps), `CONCERNS` (1 gap), then `PASS`; Groups 3, 4 and 6 `PASS`. The two `build-plan-gaps-remediate-2-*-log.md` files record all five gaps as fixed. Group 5 has no group report, because its only task was accepted.

## Notes

**The gap (TASK 7)**

- It is not new: the check followed by `git commit` has been there since Group 2. Group 6 did not cause it.
- The planned test `the prune commit holds deletions only` passes. It writes the file before the check, while the second issue is read.
- It needs a process that writes to a run file of a finished feature, by path, with no lock and no worktree. That is the same kind of writer as in TASK 13. No content is lost.
- `Fixable: false`, because no supplied record settles it. The manager's list of things not to fix names the wrong file count for a path taken before the commit, and the overwrite during the move back, but not this case. The same message says to repair nothing further on the promise that every deleted file is committed as deleted or back in place.
- Recorded in `docs/failures.jsonl` as `plans-prune-commit-takes-in-file-written-after-free-check`.

**Checks run here** (`HEAD` at `4790f3f85`, range judged `128dc4bcd...HEAD`; the supplied diff also holds earlier commits of the owner's local `dev`)

- `plans.integration.test.ts`, `plans.test.ts`, `cli-doc.test.ts` and `instructions.test.ts`, with the `setpriv` prefix: 235 of 235 passed.
- `pnpm typecheck`, `pnpm bkit:lint:file` on the five changed source and test files, `pnpm bkit:text:ceiling check` and `bkit check` (12 advisories) exit 0. No word limit changed.
- 33 of the 34 `Derived Test Matrix` rows have their test. The other is the TASK 12 row.
- No test name and no assertion of the two `plans` test files was removed in Groups 4 and 6.
- With `dist/cli.js` on throwaway repositories in the scratchpad, as the plan asks:
  - `--all` and `--all --dry-run` over features with a closed, open or unreadable issue, one with a held lock, and one with no issue and no ship run. A shipped feature without an issue was left to its planned test. Another staged file stayed staged, a second run made no commit, and a folder with only kept files caused no tracker call.
  - A file changed between listing and move, and after the move, also in a linked worktree.
  - SIGTERM to the CLI and its child processes during the commit hook: every file was back, exit 1.
  - A held index lock deleted nothing. Three wrong uses of the flags exited 2.
  - `fids find`, `plans unreviewed`, `skills recommend` and `stats` answered the same before and after, and `stats.md` was identical. The `plans unreviewed` list was empty and `skills recommend` had no registry there, so the planned test is the better proof for those two.
  - The commands in `.bkit/jsonl.md` showed a pruned file again.

**Records applied**

- **TASK 12:** counted as satisfied by `build-decision-1-2.md` (`CHALLENGE`, Accept, by worker, assumed, not the owner's acceptance). A closed terminal still stops the run at once, and the test `a hang-up during the commit hook leaves no uncommitted deletion` is unwritten.
- **TASK 13:** a write after the last comparison is still lost. The manager accepted that limit, and `docs/testing.md` states it.
- **Protected edits:** `repo.ts`, `plans.ts`, `dist/`, `.bkit/version` and the installed copies match the list the owner accepted in `build-decision-1-1.md` (`PLAN_REVIEW`, Accept). `.husky/pre-push` is not changed in the judged range.

**Test-first audits:** the final audits of Groups 1, 2, 3, 4 and 6 are enforced, with no gaps and no unproven tests. Taken over: TASK 11 rewrote the setup of `prune prints the command that brings the files back when it cannot restore them` (TASK 4), as the plan asks.

**Taken from earlier reports, not repeated**

- The packed install of TASK 3 (`build-plan-tasks-1-log.md`), because this step may not install. It ran before Groups 2, 4 and 6.
- The run with the Git folder on another disk, and the leftover deletions of a killed run (`build-plan-verify-holistic-1-3.md`). In the kill tried here, Git finished the commit by itself, so there were no leftovers to name.

**Not covered:** a real GitHub, Linear or Jira issue read, any system other than Linux, and the holistic gate, whose last report is from before Group 6.

## Identified Gaps Log

TASK 7: `.bkit/core/engine/commands/workflow/plans.ts` `commitDeletions` — the prune's commit does not always hold deletions only. The code checks that each path is free (`isFree`) and then starts `git commit` with those paths; Git reads the paths again, so a file that another process writes in between is committed as a modification, with exit 0, no message, and the file still counted as pruned. Reproduced with `dist/cli.js` on throwaway repositories: one write 0 to 9 ms after the move was committed as `M` in 13 of 40 prunes, and a process that looked every 50 ms, 20 ms or 5 ms and wrote the file again when it was gone, in 2, 4 and 37 of 60. No text is lost: the old content is in the parent commit and the new content in the prune's commit. Open choice: accept and document this limit, detect it after the commit and name the file, or commit another way, which TASK 11 rules out by asking for Git's own partial commit — Fixable: false
