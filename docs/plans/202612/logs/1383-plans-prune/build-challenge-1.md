Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A prune in a linked worktree keeps the text that another process added, but removing that worktree deletes it for good, with no message
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:772` · **Goal:** in · **Confidence:** proven · **Evidence:** `makeHeld` (`plans.ts:737`) puts the folder in the checkout's own Git folder, which for a linked worktree is `.git/worktrees/{name}/`. On a throwaway repository, `a.log` got new text between the listing and the move, in a linked worktree. The prune said `Their newest content stays in …/.git/worktrees/side/bkit-prune-39Z7i7` with exit 0. `git worktree remove` then exited 0, and no file under `.git` held the text any more. Git never had it. It needs a write in the short time of the prune, so it is rare. The plan says that #1382, not built yet, will call `pruneFeature` inside ship's close, while ship still holds its worktree
  - **DONE WHEN:** a prune folder that stays because a file changed lies in the Git folder that all worktrees share, the log names that place, and the next prune from any checkout names it. The moves themselves stay as plan TASK 11 directs. `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `text kept by a prune in a linked worktree outlives that worktree` fails on no file under the main `.git` holding the added text after `git worktree remove`, with a linked worktree on another branch than `feat/11-done` and the text appended right before the move

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** In a project whose commit hook uses a Git path pattern, the hook misreads the prune's commit and refuses it, so no prune ever lands there
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:963` · **Goal:** in · **Confidence:** proven · **Evidence:** `git --literal-pathspecs commit` hands `GIT_LITERAL_PATHSPECS=1` to the project's hooks, so Git takes `':(exclude)docs/**'` or `'*.ts'` in a hook as a plain file name. On a throwaway repository, a pre-commit hook let docs-only commits pass with `git diff --cached --quiet -- . ':(exclude)docs/**' && exit 0`. It accepted a plain `git commit` of a deleted log file. It refused the prune's commit with `code changed: tests needed`, exit 1, and the files were moved back. `ledgers.ts:1320` and `worktrees.ts:1602` commit with the same option, outside this diff
  - **DONE WHEN:** the project's hooks see the same environment for path patterns in the prune's commit as in a plain `git commit`, and a log file with `[`, `*` or a leading `:` in its name still matches only itself. `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a project hook with a path pattern accepts the prune commit` fails on exit 1 and the run files staying, with a pre-commit hook that exits 0 only when `git diff --cached --quiet -- . ':(exclude)docs/**'` does

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Another agent's commit takes in the moved files while `prune --all` still works, and the prune then puts them back as untracked files that no later prune deletes
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:972` · **Goal:** in · **Confidence:** proven · **Evidence:** run again on the current `dist/cli.js`: `git commit -a` between two features took in the four deletions of `11-a`. The prune ended with `pathspec … did not match any file(s) known to git`, `nothing was pruned` and `The moved files are restored`, exit 1, and the four files stood as `??`. The open row `1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-930-ffbee0b7` in `docs/deferrals.jsonl` records it · **Prior:** C2-2
  - **DONE WHEN:** a moved file that `HEAD` no longer holds counts as deleted. It is not passed to `git commit` and not moved back, and the output names the commit that took it in. The other moved files are still committed.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `files that another commit deleted during the prune do not come back` fails on `??` lines for `11-closed` and on the run files of `12-closed` staying, with a fake `git` that runs `commit -a` at the `status` call for `12-closed`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A prune that starts while another one is committing calls that run's files "deleted earlier and not committed", and its printed command would bring them back under the first run
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:1314` · **Goal:** in · **Confidence:** proven · **Evidence:** `plans.ts:1314` and `plans.ts:1320` do not check whether a prune that still runs owns the `bkit-prune-…` folder. Run again on the current `dist/cli.js`: with the first prune in a 6 s pre-commit hook, `prune --all --dry-run` named its four files as leftovers with a restore command, and its folder as `from an earlier prune`. The first prune then committed with exit 0. The open rows `1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-1278-68a65da5` and `1383-plans-prune-left-in-place-line-has-no-advice` in `docs/deferrals.jsonl` record it · **Prior:** C2-3
  - **DONE WHEN:** a prune that meets the folder of a prune still running says that another prune is running, and prints no restore command for that run's files. The folder of a killed prune is still named and left in place, as the test `prune names the folder of an earlier killed run and leaves it` requires.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a prune during another prune's commit does not call its files leftovers` fails on `deleted earlier and not committed` and a restore command in the second run's output, started once the first run's slow pre-commit hook has written its marker file

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** One log file that cannot be read ends `prune --all`, also with `--dry-run`, before any feature is pruned or listed
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:1294` · **Goal:** in · **Confidence:** proven · **Evidence:** the listing call at `plans.ts:1294` still has no `catch`, and `plans.ts:920` throws for a file that `lstat` cannot find. Run again on the current `dist/cli.js` with that error injected for one file in the second of three closed features: `--all` and `--all --dry-run` both exited 1 with only `Unhandled error: ENOENT … lstat`. Nothing was changed. A committed name that is not valid UTF-8 gives the same error on Linux. The open rows `1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-1256-44e5a59f` and `…-1094-7a35a799` in `docs/deferrals.jsonl` record it · **Prior:** C1-5
  - **DONE WHEN:** a feature whose files cannot be listed is named under `skipped` with the reason, the other features are still pruned or listed, the report is printed, and the exit code is not 0. A file that cannot be moved still puts every file back, as plan TASK 11 directs.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --all goes on past a feature it cannot list` fails on the run files of the first and third feature staying and on no JSON report, with a committed file named by the bytes `x\xff.log` in the second (Linux only, because macOS refuses such a name)

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** A file written to a pruned path before the commit is left out of it, but the JSON report still counts it as pruned
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:1335` · **Goal:** in · **Confidence:** proven · **Evidence:** `features` is filled at `plans.ts:1335`, before `commitDeletions` leaves out the taken paths at `plans.ts:960`. Run again on the current `dist/cli.js`: `11-a/a.log` was written again while `12-b` was listed. The commit deleted three files of `11-a`, and the report said `"files":4` with exit 0. Only a line on stderr named the path. The open row `1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-1297-f87d9fb7` in `docs/deferrals.jsonl` records it · **Prior:** C2-5
  - **DONE WHEN:** `files` and `bytes` of each feature count only the files that the commit deleted, and the report names each path that was left out.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --all counts only the files its commit deleted` fails on `files: 4` for `11-closed` when the commit deletes three, with a fake `git` that writes `build-diff.patch` of `11-closed` again at the `status` call for `12-closed` after the move

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** A mistyped `--fid` answers `files: 0` with exit 0, as if the feature were already pruned
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:1285` · **Goal:** out · **Confidence:** proven · **Evidence:** run again on the current `dist/cli.js`: `--fid=11-aa`, with no such log folder, printed `{"fid":"11-aa","month":"202612","files":0,"bytes":0}`, an empty `skipped` and exit 0. The open row `1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-1247-39bc8d54` in `docs/deferrals.jsonl` records it · **Prior:** C1-6
  - **DONE WHEN:** a `--fid` without a log folder is named under `skipped` with that reason, or the open deferral row stays as the record.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --fid names a feature that has no log folder` fails on an empty `skipped` list

<!-- bkit:task 7 end -->
