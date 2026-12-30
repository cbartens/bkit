Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Text that another process adds to a run file after prune listed it is deleted for good, although Git never held it
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:936` · **Goal:** in · **Confidence:** proven · **Evidence:** `pruneFeature` reads `git status` once (`plans.ts:858`) and moves the files later (`plans.ts:892`). Nothing compares a moved file with its listed state before `dropHeld` deletes the prune folder (`plans.ts:936`). Observed on throwaway repositories, each with exit 0 and a clean status: a line appended between the listing and the move was gone from the checkout and from Git, and so was a line written during the pre-commit hook through a descriptor opened before the move. This breaks the Success Criteria item that a file with uncommitted changes is never deleted. LOW because the path window is a few Git calls long, the descriptor case needs a process still writing to a finished feature with no lock or worktree, and only the late lines of a run log are lost
  - **DONE WHEN:** a file whose size or modification time differs from what it was before the listing is not deleted: one that changed before the commit goes back to its path and is left out of the commit, and one that changed during the commit stays in the prune folder and is named with it
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune keeps a line that is added to a file after it was listed` fails on the line, appended by `onRename` right before the file's first move, being in neither the checkout nor a `bkit-prune-…` folder

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A closed terminal or dropped SSH session during the commit hook ends prune with the files deleted, uncommitted and nothing printed
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/ci/ci.ts:103` · **Goal:** in · **Confidence:** proven · **Evidence:** the stretch that moves and commits the files runs under `withCleanup` (`plans.ts:1311`), whose `CLEANUP_SIGNALS` (`ci.ts:103`) holds only SIGINT and SIGTERM. Observed on throwaway repositories: SIGINT and SIGTERM to the process group during a slow pre-commit hook restored every file, and SIGHUP gave exit 129, no message, ` D` for each run file and a leftover `bkit-prune-…` folder. LOW because no content is lost: Git still holds the files, and the next prune names them with the command that brings them back
  - **DONE WHEN:** SIGHUP during the stretch ends like SIGINT and SIGTERM, with the files committed or back in place
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a hangup during the commit hook leaves no uncommitted deletion` fails on ` D` lines after SIGHUP to the CLI's process group, sent once a slow pre-commit hook has written its marker file

<!-- bkit:task 2 end -->
