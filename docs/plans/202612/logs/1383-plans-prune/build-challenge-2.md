Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A tracked file name that holds line breaks prints its own "Bring them back with:" line and command in the output of `plans prune`, above the real one
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:1316` · **Goal:** unnamed-attacker · **Confidence:** proven · **Evidence:** the file names come raw from `git status -z` (`plans.ts:1005`) and are joined into the log text at `plans.ts:1316`, and likewise at `plans.ts:766`, `plans.ts:770` and `plans.ts:844`. `ctx.log` writes them unchanged (`lib.ts:961`). Observed with `dist/cli.js` on a throwaway repository: after an uncommitted deletion of such a file, `--fid --dry-run` printed a forged command line that nothing marks as part of a file name, and terminal control codes in another name also came through unescaped. The commands that prune itself prints and the JSON report were correct. `oneLine` in `.bkit/core/engine/shared/text.ts:34` is what other verbs use for such text. LOW because the file must first be merged under a log folder, and then be deleted and uncommitted, taken again or changed during a prune
  - **DONE WHEN:** every path in the log lines and error texts of `plans prune` stands on one line with its control characters escaped or replaced, and the JSON report still holds the exact path
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune prints a file name with a line break on one line` fails on a line of stderr that holds only the part of the name after its line break, after an uncommitted deletion of that file and a run with `--fid --dry-run`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Text that a prune in a linked worktree saved from a changed file is deleted for good when that worktree is removed, although Git never held it
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:737` · **Goal:** in · **Confidence:** proven · **Evidence:** `makeHeld` puts the folder in what `git rev-parse --absolute-git-dir` prints, which for a linked worktree is `.git/worktrees/{name}`, and Git deletes that folder with the worktree. Observed with `dist/cli.js` on a throwaway repository: a line added between the listing and the move was kept in `.git/worktrees/wt/bkit-prune-…`, the prune ended with exit 0 and a clean status, `git worktree remove` without `--force` succeeded, and the line was in no file and no commit. `removeWorktree` (`worktrees.ts:2198`) would not stop either, because it looks for uncommitted work only. The message at `plans.ts:770` says that the content "stays" there. LOW because it needs a write during the few Git calls of a prune in a linked worktree, and the run does name the file and the folder. Plan TASK 11 names this folder as the place; the shared Git folder is on the same disk and is the same folder for a main checkout
  - **DONE WHEN:** a file that changed during a prune in a linked worktree is still on disk, in the folder that the log named, after that worktree is removed
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a changed file kept by a prune outlives its linked worktree` fails on the folder that the log named being gone after `git worktree remove`, with the text appended by `onRename` right before the file's first move, matched on its `from` path because the pattern `held` there does not match the Git folder of a linked worktree

<!-- bkit:task 2 end -->

