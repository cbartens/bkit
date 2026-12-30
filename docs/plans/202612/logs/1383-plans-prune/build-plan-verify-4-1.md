Verdict: PASS
Failures: 0
Fixable: false
Tasks: 11
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 4

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Tests run here:** `plans.integration.test.ts` and `plans.test.ts`, with the `setpriv` prefix: 72 of 72 passed. The Ctrl-C test passed five more runs on its own.
- **Static checks run here:** the type checks of the sources and the tests, lint and format on the two changed files, and `pnpm bkit:text:ceiling check` pass. A compile into a temp folder gave the same files as `dist/`.
- **Tried with `dist/cli.js` on throwaway repositories:**
  - A successful prune made one commit and left no `bkit-prune-…` folder.
  - In a linked worktree, a refused commit put every file back with a clean status.
  - A SIGTERM to the process group during the commit hook put every file back.
  - After a SIGKILL during the hook, the next run named the leftover deletions with their command, named the `bkit-prune-…` folder in one line and left it there.
- **`pruneFeature` called directly, as #1382 will:** with the third move failing, it threw, every file was back and no folder stayed. A normal call moved four files and made no commit.
- **Not tried here:** a real move between two disks. The clean-up of that trial was refused by the guard (`Blocked by bkit Claude Code guardrails: git worktree remove --force`), so nothing in that call ran, and it was not repeated. The planned test covers the case with a simulated `EXDEV` error.
- **Size of `plans.ts`:** 1378 lines before, 1334 now. The drop is small, and `build-plan-tasks-4-log.md` says why, as the task allows. The separate index, the retries, `notAsIn`, `Listed` and the scratch folder are gone.
- **Existing tests:** no test name and no `expect` line was removed. Five existing tests have a new setup, and the logs name each one.
  - The code step changed the setup of `prune --all names the files of both failures when the commit fails after a later deletion` a second time and added one assertion. A later feature's failure now puts everything back before any commit, so no commit fails in that test and its name no longer describes it. The task forbids renaming it.
- **Taken over, from the test-first audit:** `prune prints the command that brings the files back when it cannot restore them` (TASK 4) blocks the path itself, as TASK 11 asks. Every assertion stays.
- **`docs/testing.md`:** unchanged. Its row still matches the behaviour.
- **Protected edits:** `plans.ts` changes only in the `prune` verb and its helpers, and `dist/` is rebuilt. Both are in the list the owner accepted in `build-decision-1-1.md` (`PLAN_REVIEW`, Accept).
- **Ledger rows this group made out of date, not named by the task:**
  - `docs/failures.jsonl`: `plans-prune-crlf-file-named-left-alone` describes the removed `notAsIn`. `plans-prune-no-command-for-path-below-file-that-replaced-folder` describes a missing command that is now printed.
  - `docs/deferrals.jsonl`: the row ending `1094-7a35a799` says a commit already made is not reported. A later failure now happens before any commit. Its other half, that one failing feature ends `--all`, still holds.
- **Seen, no gap:**
  - A prune stopped by SIGTERM whose commit then fails exits 1, not 143, because `withCleanup` passes the error on. The files are back.
  - In a repository made with `git init --separate-git-dir`, prune skips the feature with `its worktrees could not be listed`, exits 0 and changes nothing.

## Identified Gaps Log

None
