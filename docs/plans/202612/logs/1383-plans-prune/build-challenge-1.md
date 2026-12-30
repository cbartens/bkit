Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Closing the terminal or losing the SSH connection during `plans prune` leaves the files deleted and uncommitted, with nothing printed
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:1311` · **Goal:** in · **Confidence:** proven · **Evidence:** `withCleanup` holds only the signals in `CLEANUP_SIGNALS` (`.bkit/core/engine/commands/ci/ci.ts:103`), SIGINT and SIGTERM. A closed terminal sends SIGHUP. On a throwaway repository with a 3 s pre-commit hook, SIGHUP to the process group ended `prune --fid=11-a` with empty output, ` D` for all three run files, no commit and a `bkit-prune-…` folder left in `.git`. The same run with SIGINT and with SIGTERM put every file back
  - **DONE WHEN:** SIGHUP during the moves or the commit ends as SIGINT and SIGTERM do: every moved file is committed as deleted or back in place, also when the output can no longer be written. If `CLEANUP_SIGNALS` changes, its other users (`ci.ts:336`, `tests-base.ts:1082` and `tests-base.ts:1492`) still clean up and end. `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a hang-up during the commit hook leaves no uncommitted deletion` fails on ` D` lines after SIGHUP to the CLI's process group, sent once a slow pre-commit hook has written its marker file

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Another agent's commit takes in the moved files while `prune --all` still works, and the prune then puts them back as untracked files that no later prune deletes
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:930` · **Goal:** in · **Confidence:** proven · **Evidence:** Git's index is not locked while features are moved, about 5 s for the 186 features of this repository (half of a 10 s `--all --dry-run`, which makes the same Git calls twice). On a throwaway repository, `git commit -a` between two features took in the three deletions of `11-a`. The prune's commit then failed on `pathspec … did not match any file(s) known to git`, and it printed `nothing was pruned` and `The moved files are restored`. The three files stood as `??`, and the next `--all` left them there. `.agents/rules.md` § Git, CI & Merges tells agents not to use `git commit -a`, so this needs a person or a whole-tree task
  - **DONE WHEN:** a moved file that `HEAD` no longer holds counts as deleted. It is not passed to `git commit` and not moved back, and the output names the commit that took it in. The other moved files are still committed.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `files that another commit deleted during the prune do not come back` fails on `??` lines for `11-closed` and on the run files of `12-closed` staying, with a fake `git` that runs `commit -a` at the `status` call for `12-closed`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A prune that starts while another one is committing calls that run's files "deleted earlier and not committed", and its printed command brings them back under the first run
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:1278` · **Goal:** in · **Confidence:** proven · **Evidence:** `plans.ts:1278` and `plans.ts:1281` do not check whether the `bkit-prune-…` folder belongs to a prune that still runs. With the first prune in a 6 s pre-commit hook, `prune --all --dry-run` named its three files as leftovers and its folder as `from an earlier prune`. The printed command was run at once. The first prune then committed the deletions with exit 0, and the three files stood as `??`. Two prunes can overlap once #1382 prunes at each landing
  - **DONE WHEN:** a prune that meets the folder of a prune still running says that another prune is running, and prints no restore command for that run's files. The folder of a killed prune is still named and left in place, as the test `prune names the folder of an earlier killed run and leaves it` requires.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a prune during another prune's commit does not call its files leftovers` fails on `deleted earlier and not committed` and a restore command in the second run's output, started once the first run's slow pre-commit hook has written its marker file

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** One log file that cannot be read ends `prune --all`, also with `--dry-run`, before any feature is pruned or listed
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:1256` · **Goal:** in · **Confidence:** proven · **Evidence:** the listing call at `plans.ts:1256` has no `catch`. With a committed run file whose name is not valid UTF-8 in the second of three closed features, `--all` and `--all --dry-run` both exited 1 with only `Unhandled error: ENOENT … lstat`, thrown at `plans.ts:881`. Nothing was changed. The open row `1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-1094-7a35a799` in `docs/deferrals.jsonl` records it. Its half about the unreported commit is fixed · **Prior:** C1-5
  - **DONE WHEN:** a feature whose files cannot be listed is named under `skipped` with the reason, the other features are still pruned or listed, the report is printed, and the exit code is not 0. A file that cannot be moved still puts every file back, as plan TASK 11 directs.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --all goes on past a feature it cannot list` fails on the run files of the first and third feature staying and on no JSON report, with a committed file named by the bytes `x\xff.log` in the second (Linux only, because macOS refuses such a name)

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** A file written to a pruned path before the commit is left out of it, but the JSON report still counts it as pruned
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:1297` · **Goal:** in · **Confidence:** proven · **Evidence:** `features` is filled at `plans.ts:1297`, before `commitDeletions` leaves out the taken paths at `plans.ts:918`. On a throwaway repository, `11-a/a.log` was written again while `12-b` was listed. The commit deleted two files of `11-a`, and the report said `"files":3` with exit 0. Only a line on stderr named the path
  - **DONE WHEN:** `files` and `bytes` of each feature count only the files that the commit deleted, and the report names each path that was left out.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --all counts only the files its commit deleted` fails on `files: 4` for `11-closed` when the commit deletes three, with a fake `git` that writes `build-diff.patch` of `11-closed` again at the `status` call for `12-closed` after the move

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** A mistyped `--fid` answers `files: 0` with exit 0, as if the feature were already pruned
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:1247` · **Goal:** out · **Confidence:** proven · **Evidence:** `--fid=11-aa`, with no such log folder, printed `{"fid":"11-aa","month":"202612","files":0,"bytes":0}`, an empty `skipped` and exit 0. `--all --fid=99-typo` did not mention the name. The open row `1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-1068-39bc8d54` in `docs/deferrals.jsonl` records it · **Prior:** C1-6
  - **DONE WHEN:** a `--fid` without a log folder is named under `skipped` with that reason, or the open deferral row stays as the record.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --fid names a feature that has no log folder` fails on an empty `skipped` list

<!-- bkit:task 6 end -->
