Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `plans prune` runs while Git's index lock is held, or meets a folder it cannot remove, and leaves the files deleted, uncommitted and not restored
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:803` · **Goal:** in · **Confidence:** proven · **Evidence:** `plans.ts:726` restores with `git checkout HEAD`, which needs the lock the commit just failed on: with `.git/index.lock` present, `prune --fid=11-a` exits 1 and `git status` shows ` D` for both run files. `plans.ts:795` calls `removeEmptied` outside the `try`: with a read-only parent folder it exits 1 on `EACCES … rmdir`, both files deleted, no commit. `plans.ts:802` judges by exit status only: with git killed in a post-commit hook, the commit existed and the run still exited 1 with `could not restore the deleted files`
  - **DONE WHEN:** when the run ends, every file it deleted is committed as deleted or back in place; if neither can be done, it exits with an error and prints the exact command that brings the files back.
    - Nothing is deleted while the index lock is held.
    - A failed commit restores the files. A failed restore is retried for a short, limited time before the command is printed.
    - The printed command brings back only missing files and never overwrites an edited file in the same folder. It still works when `HEAD` has moved.
    - Before restoring, the run checks whether its commit landed. If it did, it reports the commit.
    - A folder that cannot be removed does not undo or hide the deletion. `pruneFeature` still commits nothing, and never throws with files deleted that it does not put back, because #1382 calls it directly.
    - The commit still holds only the run's own deletions, and other staged files stay staged.
    - Tried for the choice of method: `git rm` with the pathspec file deletes nothing on a held lock (exit 128) and refuses an edited file (exit 1), and the commit after it holds only its paths. But it exits 0 when one folder is read-only and that file stays on disk, so its exit code cannot give the file count. It also stages the deletions, so another agent's plain `git commit` in the gap takes them along. Unlinking leaves the index alone, and `git -C {root} ls-files -z --deleted -- {folder} | git -C {root} checkout-index -z --stdin` then restored the files with the lock held and kept an edited sibling.
    - `dist/` is rebuilt, and any help or doc sentence that no longer matches is updated.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune deletes nothing or restores everything while the index lock is held` fails on ` D` lines in `git status` after the run
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a failing commit restores the files even when the index lock is left behind` fails on the files staying deleted, with a fake `git` on `PATH` whose `commit` creates `.git/index.lock` and exits 1 (a hook that only exits 1 already restores today, so it cannot be the failing test)
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune prints the command that brings the files back when it cannot restore them` fails on no command in the output, or on the printed command not restoring the files or overwriting an edited one, with a fake `git` that refuses `commit` and every write-back command
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a folder that cannot be removed leaves no uncommitted deletion` fails on ` D` lines after the run, with a read-only parent folder (needs a non-root user or the run's `setpriv` prefix)
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune reports a commit that landed although git ended with an error` fails on exit 1 and `could not restore`, with a post-commit hook that kills its parent git

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Ctrl-C or a shell time limit stops `plans prune --all` between two issue reads, or any prune during the commit hook, and the files stay deleted with nothing printed
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:1092` · **Goal:** in · **Confidence:** proven · **Evidence:** the loop at `plans.ts:1076` deletes one feature and then reads the next issue: a fake `gh` saw ` D` for `11-a` while issue 12 was read, and SIGINT to the process group there left both files deleted, no commit and empty output. SIGINT during a 12 s pre-commit hook of `prune --fid` left the same state. SIGTERM to the CLI process alone let git finish the commit, but printed nothing
  - **DONE WHEN:** every issue state is read before the first file is deleted, and the list of files to delete is taken again after the last read. The deletion and commit then run in one short stretch.
    - The short stretch alone does not close the gap, because it includes the project's own pre-commit hook. SIGINT or SIGTERM in that stretch therefore also ends with the files committed or restored, and the output says which. `withCleanup` in `.bkit/core/engine/commands/ci/ci.ts:252` already does this for another command.
    - SIGKILL or a power loss cannot be caught. TASK 3 covers what they leave.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --all deletes no file before the last issue state is read` fails on a ` D` line that the fake `gh` records from `git status --porcelain` at the second issue read
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a stop during the commit hook leaves no uncommitted deletion` fails on ` D` lines after SIGINT to the CLI's process group, sent once a slow pre-commit hook has written its marker file

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** After a stopped prune the next run answers `files: 0` with exit 0, or leaves the feature out, so nobody learns that its files are deleted and uncommitted
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:1078` · **Goal:** in · **Confidence:** proven · **Evidence:** `plans.ts:777` drops a deleted file as "changed". After the run of TASK 1, `--fid=11-a` printed `"files":0`, `"skipped":[]` and exit 0. `--all` printed `"features":[],"skipped":[]` and exit 0, because `plans.ts:1078` skips a folder with nothing to delete without a word
  - **DONE WHEN:** a run with `--fid`, `--all` or `--dry-run` that finds uncommitted deletions of `HEAD` files in a feature's log folder, staged or not, names each path in its output, with the command that brings them back. It never reports them as a plain `files: 0`. It neither commits nor restores them, because they may be someone else's. The new output field is described in the verb's `output` map.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --fid names leftover uncommitted deletions and does not commit them` fails on the deleted path missing from the JSON report
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --all names leftover uncommitted deletions of a feature with nothing else to delete` fails on the feature missing from the JSON report

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A run starts on a feature while `prune --all` reads its issue, and its run files are deleted under it
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:1079` · **Goal:** in · **Confidence:** proven · **Evidence:** `inUse` runs before the tracker read at `plans.ts:1082` and not again. A fake `gh` that wrote a fresh `.lock` into the folder during the read: the feature was pruned and committed, `skipped` was empty, and only `.lock` and `status.jsonl` were left. Reading every issue first (TASK 2) widens this gap to the whole read, 1 min 52 s in this repository by the manager's measurement
  - **DONE WHEN:** the lock and worktree check runs again for each feature right before its files are deleted, and a feature now in use is listed under `skipped` with its reason.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a lock taken while the issues are read keeps the feature` fails on the run files being deleted, with a fake `gh` that writes a fresh `.lock` when asked about the issue

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** One feature whose files cannot be deleted ends `prune --all`: later features are never pruned, and the commit already made is not reported
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:1094` · **Goal:** in · **Confidence:** proven · **Evidence:** three closed features, the second with a read-only subfolder: `11-a` was committed, `13-c` was untouched, and the only output was `Unhandled error: EACCES`, with no report and no commit sha. A run file whose name is not valid UTF-8 stops the command the same way, on `lstat` at `plans.ts:780`
  - **DONE WHEN:** a feature that cannot be listed or deleted is left whole and named under `skipped` with the reason. The other features are still pruned. The report with the commit sha is always printed, and the exit code is not 0.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --all goes on past a feature it cannot delete and reports its commit` fails on the third feature's run files staying and no JSON report, with a read-only subfolder in the second (needs a non-root user or the run's `setpriv` prefix)

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** A mistyped `--fid` answers `files: 0` with exit 0, as if the feature were already pruned
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:1068` · **Goal:** out · **Confidence:** proven · **Evidence:** `--fid=11-aa`, with no such log folder, printed `{"fid":"11-aa","month":"202612","files":0}` and exit 0. `--all --fid=99-typo` did not mention the name at all
  - **DONE WHEN:** a `--fid` without a log folder is named under `skipped` with that reason, if the output of TASK 3 makes this a one-line change. Otherwise it is recorded as a deferral, as the manager directed.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --fid names a feature that has no log folder` fails on an empty `skipped` list

<!-- bkit:task 6 end -->
