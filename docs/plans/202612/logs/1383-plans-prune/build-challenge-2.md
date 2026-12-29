Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Another run's uncommitted file at a pruned path is overwritten by the restore, or committed as part of the prune
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:724` · **Goal:** in · **Confidence:** proven · **Evidence:** `restore` (`plans.ts:724-730`) runs `git checkout HEAD` on every deleted path without checking that the path is still absent, and `commitDeletions` (`plans.ts:800-807`) commits whatever is at the path. With `--all`, every deletion waits uncommitted while later issues are read (`plans.ts:1076-1103`). Observed on throwaway repositories: a file written to a deleted path before a failing commit came back with its old content and the new content was lost, while the message said `nothing was pruned`; with a commit that succeeds, the new content was in the prune's `[skip ci]` commit as a modification. This breaks the Success Criteria item that a file with uncommitted changes is never deleted
  - **DONE WHEN:** the restore writes only to paths that are still absent and names each path it left alone; the prune's commit holds deletions only
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a failed prune commit does not overwrite a file written after the deletion` fails on the file that a refusing pre-commit hook wrote to a deleted path holding the old committed content
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `the prune commit holds deletions only` fails on a file written to the first feature's deleted path, while the second issue is read, being in the commit as a modification

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** While another process holds Git's index lock, prune deletes the files and can neither commit nor restore them
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:800` · **Goal:** in · **Confidence:** proven · **Evidence:** `pruneFeature` deletes with `fs.unlinkSync` before anything takes the index lock; `commitDeletions` then fails on the lock, and `restore` (`plans.ts:726`) fails on the same lock and throws. Observed with a held `.git/index.lock`: exit 1, and ` D docs/plans/202612/logs/11-a/build-log.md` left in `git status`. `restore` also reads the moving `HEAD`: when another commit took in the first feature's deletion during `--all`, the restore failed on that path and left the second feature's file deleted too. OWASP: mishandled exceptional conditions
  - **DONE WHEN:** a held index lock deletes nothing or ends with every file back; the restore reads the commit the files were listed from, not the current `HEAD`, and one missing path does not stop the others; if a file still cannot be restored, the error prints the exact command that brings it back
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune leaves every file in place while the index lock is held` fails on the run files being gone and uncommitted after the command exits

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** An interrupted `prune --all` leaves uncommitted deletions that another agent's commit can take in
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:1076` · **Goal:** in · **Confidence:** proven · **Evidence:** the loop at `plans.ts:1076-1097` deletes one feature's files and then reads the next feature's issue over the network; the only commit is in the `finally` at `plans.ts:1103`, which does not run on a signal. Observed: SIGINT while the second issue was being read gave exit 130, no message, and the first feature's file deleted and uncommitted. Also observed: a `git commit -a` by another process in that window put the prune's deletion into its own `feat:` commit
  - **DONE WHEN:** `--all` reads every issue state before it deletes the first file, and the deletions and their commit follow in one stretch with no network call in between
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --all deletes no file before the last issue state is read` fails on the first feature's run files being gone when the tracker is asked about the second

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A run after a broken prune reports success and never names the leftover uncommitted deletions
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:777` · **Goal:** in · **Confidence:** proven · **Evidence:** a file deleted but not committed is in `changed`, so `plans.ts:777` drops it silently, and `plans.ts:1078` then leaves the whole feature out of `--all`. Observed after the states in TASK 2 and TASK 3: `--fid` printed `files: 0` with `skipped: []` and exit 0, and `--all` did not mention the feature, while ` D` stayed in `git status`. A kill signal can still produce this state after TASK 3
  - **DONE WHEN:** `--fid`, `--all` and `--dry-run` name each run file in the feature's log folder that is deleted but not committed, and do not commit it, because it may be someone else's
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune names leftover uncommitted deletions` fails on a deleted, uncommitted run file missing from the output of `--fid` and of `--all`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** An emptied folder that cannot be removed ends prune after the deletion, with no commit and no restore
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:795` · **Goal:** in · **Confidence:** proven · **Evidence:** `removeEmptied` runs at `plans.ts:795`, after the `try` that restores, and before the caller adds the files to `deleted`, so a throw from `fs.rmdirSync` skips both the commit and the restore. Observed with a read-only log folder that holds a writable subfolder: `Unhandled error: EACCES`, exit 1, and the subfolder's run file deleted and uncommitted. LOW because it needs that permission mix, or a file created in the folder between the empty check and the removal
  - **DONE WHEN:** a folder that cannot be removed does not stop the commit of the deletions, or every deleted file is back
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune leaves no uncommitted deletion when an emptied folder cannot be removed` fails on ` D` staying in `git status` (as a user without root's permission override)

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** A workflow lock taken while the tracker is asked does not protect the feature from the prune
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:1079` · **Goal:** in · **Confidence:** proven · **Evidence:** `inUse` is checked once at `plans.ts:1079`, before the network read, and not again before `pruneFeature` at `plans.ts:1092`. Observed: a lock written while the issue was being read did not stop the prune; the files were deleted and committed next to the held `.lock`, with `skipped: []`. LOW because the deleted files are in the prune commit's parent. Reading every issue first (TASK 3) makes this window longer, so both belong in one change
  - **DONE WHEN:** the lock and worktree check runs again right before a feature's files are deleted, and a feature found in use is listed in `skipped` with its reason
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --all skips a feature whose lock is taken while its issue is read` fails on the run files being deleted or the skip reason not being listed

<!-- bkit:task 6 end -->
