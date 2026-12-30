# Brief: group 2 — Challenge round 1 findings (tests)

Plan: Add bkit plans prune to delete run files of finished issues Implementation Plan

## Why and what

### Context

Issue [#1383](https://github.com/cbartens/bkit/issues/1383): every workflow run writes its files to `docs/plans/{YYYYMM}/logs/{FID}/`, and nothing ever deletes them.
This build makes the command and tries `prune` only on throwaway repositories under a temp folder. NEVER run it without `--dry-run` in this clone, and never commit a deletion under this repository's `docs/plans/`.

### Narrative

Every workflow run writes its files to `docs/plans/{YYYYMM}/logs/{FID}/`, and nothing ever deletes them. On 28 December 2026 `docs/plans/` held 652 MB in 13,374 files, out of 716 MB of tracked files in this repository. 154 of its 189 run folders belong to closed issues and have no open worktree. Every project that uses bkit gets the same growth.

**What to build:** one command, `bkit plans prune`, that deletes the run files of finished issues and keeps the few that something still reads. It can be run by hand as soon as it lands. #1382 later calls it by itself whenever an issue lands.

**What stays and what goes** (decided by the owner on 29 December 2026):

<!-- prettier-ignore -->
| Files | After the prune | Why |
| --- | --- | --- |
| `docs/plans/{YYYYMM}/{FID}-plan.md` and `{FID}-design.md` | Stay | The result of the run |
| `status.jsonl` (the step log) | Stays for now | `bkit fids` finds a feature by its log folder, and `pnpm harvest` reads the runs from it |
| `{workflow}-decision-{RUN}-{N}.md` (questions put to the owner, with the answers) | Stay | `bkit plans unreviewed` reads them, and they hold the owner's own words |
| `build-install-skills.md` | Stays | `bkit skills recommend` counts how often earlier builds installed a skill |
| Everything else in the log folder: test logs, diffs, search results, briefs, inputs, drafts, reviews, reports, verdicts, summaries | Deleted | Nothing reads it once the issue is finished |

### Success Criteria

- `bkit plans prune --all` deletes the run files of every feature whose issue is closed, and keeps exactly the files listed above.
- `bkit plans prune --fid={FID}` does the same for one feature, without asking the tracker.
- `--dry-run` lists each feature with its number of files and its size, and changes nothing.
- Every deleted file can be brought back from Git: a file that is untracked or has uncommitted changes is never deleted, and a path that a symbolic link leads out of the log folder is never followed.
- `bkit fids find`, `bkit skills recommend`, `bkit plans unreviewed` and `bkit stats` give the same answers before and after a prune.

### Out of Scope

- Calling the command by itself when an issue lands, and keeping new logs out of `docs/plans`. That is #1382.
- Deleting step logs, decision files, plans or designs.
- Cleaning the Git history. That is #1387, by hand, and bkit gets no command for it.
- Clean-up on every push. A push sends commits that already exist, so it would need an extra commit each time.

## Where it fits

- Group 1: The prune command — done
  - TASK 1: Prune one feature — done
  - TASK 2: Prune every finished feature — done
  - TASK 3: Update the docs and the installed copies — done
- Group 2: Challenge round 1 findings — this group
  - TASK 4: `plans prune` runs while Git's index lock is held, or meets a folder it cannot remove, and leaves the files deleted, uncommitted and not restored — open
  - TASK 5: Ctrl-C or a shell time limit stops `plans prune --all` between two issue reads, or any prune during the commit hook, and the files stay deleted with nothing printed — open
  - TASK 6: After a stopped prune the next run answers `files: 0` with exit 0, or leaves the feature out, so nobody learns that its files are deleted and uncommitted — open
  - TASK 7: Another run's uncommitted file at a pruned path is overwritten by the restore, or committed as part of the prune — open
  - TASK 8: While another process holds Git's index lock, prune deletes the files and can neither commit nor restore them — open
- Group 3: Challenge round 1 findings — next
  - TASK 9: An interrupted `prune --all` leaves uncommitted deletions that another agent's commit can take in — open
  - TASK 10: A run after a broken prune reports success and never names the leftover uncommitted deletions — open

### Skills to read

None.

## The work

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** `plans prune` runs while Git's index lock is held, or meets a folder it cannot remove, and leaves the files deleted, uncommitted and not restored
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:803` · **Round:** 1
  - **DONE WHEN:** when the run ends, every file it deleted is committed as deleted or back in place; if neither can be done, it exits with an error and prints the exact command that brings the files back. Nothing is deleted while the index lock is held. A failed commit restores the files. A failed restore is retried for a short, limited time before the command is printed. The printed command brings back only missing files and never overwrites an edited file in the same folder. It still works when `HEAD` has moved. Before restoring, the run checks whether its commit landed. If it did, it reports the commit. A folder that cannot be removed does not undo or hide the deletion. `pruneFeature` still commits nothing, and never throws with files deleted that it does not put back, because #1382 calls it directly. The commit still holds only the run's own deletions, and other staged files stay staged. Tried for the choice of method: `git rm` with the pathspec file deletes nothing on a held lock (exit 128) and refuses an edited file (exit 1), and the commit after it holds only its paths. But it exits 0 when one folder is read-only and that file stays on disk, so its exit code cannot give the file count. It also stages the deletions, so another agent's plain `git commit` in the gap takes them along. Unlinking leaves the index alone, and `git -C {root} ls-files -z --deleted -- {folder} | git -C {root} checkout-index -z --stdin` then restored the files with the lock held and kept an edited sibling. `dist/` is rebuilt, and any help or doc sentence that no longer matches is updated.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune deletes nothing or restores everything while the index lock is held` fails on ` D` lines in `git status` after the run
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a failing commit restores the files even when the index lock is left behind` fails on the files staying deleted, with a fake `git` on `PATH` whose `commit` creates `.git/index.lock` and exits 1 (a hook that only exits 1 already restores today, so it cannot be the failing test)
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune prints the command that brings the files back when it cannot restore them` fails on no command in the output, or on the printed command not restoring the files or overwriting an edited one, with a fake `git` that refuses `commit` and every write-back command
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a folder that cannot be removed leaves no uncommitted deletion` fails on ` D` lines after the run, with a read-only parent folder (needs a non-root user or the run's `setpriv` prefix)
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune reports a commit that landed although git ended with an error` fails on exit 1 and `could not restore`, with a post-commit hook that kills its parent git

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Ctrl-C or a shell time limit stops `plans prune --all` between two issue reads, or any prune during the commit hook, and the files stay deleted with nothing printed
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:1092` · **Round:** 1
  - **DONE WHEN:** every issue state is read before the first file is deleted, and the list of files to delete is taken again after the last read. The deletion and commit then run in one short stretch. The short stretch alone does not close the gap, because it includes the project's own pre-commit hook. SIGINT or SIGTERM in that stretch therefore also ends with the files committed or restored, and the output says which. `withCleanup` in `.bkit/core/engine/commands/ci/ci.ts:252` already does this for another command. SIGKILL or a power loss cannot be caught. TASK 6 covers what they leave. The lock and worktree check runs again for each feature right before its files are deleted, and a feature now in use is listed under `skipped` with its reason (manager-directed).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --all deletes no file before the last issue state is read` fails on a ` D` line that the fake `gh` records from `git status --porcelain` at the second issue read
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a stop during the commit hook leaves no uncommitted deletion` fails on ` D` lines after SIGINT to the CLI's process group, sent once a slow pre-commit hook has written its marker file
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --all skips a feature whose lock is taken while the issues are read` fails on the feature's run files being deleted after the fake `gh` takes its workflow lock during an issue read

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** After a stopped prune the next run answers `files: 0` with exit 0, or leaves the feature out, so nobody learns that its files are deleted and uncommitted
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:1078` · **Round:** 1
  - **DONE WHEN:** a run with `--fid`, `--all` or `--dry-run` that finds uncommitted deletions of `HEAD` files in a feature's log folder, staged or not, names each path in its output, with the command that brings them back. It never reports them as a plain `files: 0`. It neither commits nor restores them, because they may be someone else's. The new output field is described in the verb's `output` map.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --fid names leftover uncommitted deletions and does not commit them` fails on the deleted path missing from the JSON report
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --all names leftover uncommitted deletions of a feature with nothing else to delete` fails on the feature missing from the JSON report
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune names leftover uncommitted deletions` fails on a deleted, uncommitted run file missing from the output of `--fid` and of `--all`

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Another run's uncommitted file at a pruned path is overwritten by the restore, or committed as part of the prune
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:724` · **Round:** 1
  - **DONE WHEN:** the restore writes only to paths that are still absent and names each path it left alone; the prune's commit holds deletions only
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a failed prune commit does not overwrite a file written after the deletion` fails on the file that a refusing pre-commit hook wrote to a deleted path holding the old committed content
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `the prune commit holds deletions only` fails on a file written to the first feature's deleted path, while the second issue is read, being in the commit as a modification

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** While another process holds Git's index lock, prune deletes the files and can neither commit nor restore them
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:800` · **Round:** 1
  - **DONE WHEN:** a held index lock deletes nothing or ends with every file back; the restore reads the commit the files were listed from, not the current `HEAD`, and one missing path does not stop the others; if a file still cannot be restored, the error prints the exact command that brings it back
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune leaves every file in place while the index lock is held` fails on the run files being gone and uncommitted after the command exits

<!-- bkit:task 8 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `prune --fid` deletes the run files of one feature in one commit and leaves other staged files alone | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 1 |
| `prune --dry-run` lists files and sizes and changes nothing | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 1 |
| `prune` never deletes an untracked or changed file | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 1 |
| `prune` never follows a symbolic link out of the log folder | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 1 |
| `prune` skips a feature with an open worktree or a held lock | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 1 |
| `fids find`, `skills recommend` and `plans unreviewed` answer the same after a prune | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 1 |
| `prune --all` prunes closed issues only, and an issue-less feature only after a finished ship run | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 2 |
| `prune --all` skips what it could not check and exits 80 | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 2 |
| prune deletes nothing or restores everything while the index lock is held | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 4 |
| a failing commit restores the files even when the index lock is left behind | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 4 |
| prune prints the command that brings the files back when it cannot restore them | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 4 |
| a folder that cannot be removed leaves no uncommitted deletion | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 4 |
| prune reports a commit that landed although git ended with an error | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 4 |
| prune --all deletes no file before the last issue state is read | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 5 |
| a stop during the commit hook leaves no uncommitted deletion | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 5 |
| prune --fid names leftover uncommitted deletions and does not commit them | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 6 |
| prune --all names leftover uncommitted deletions of a feature with nothing else to delete | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 6 |
| a failed prune commit does not overwrite a file written after the deletion | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 7 |
| the prune commit holds deletions only | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 7 |
| prune leaves every file in place while the index lock is held | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 8 |
| prune names leftover uncommitted deletions | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 6 |
| prune --all skips a feature whose lock is taken while the issues are read | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 5 |

## Deviations

The setup check is accepted. Here is the real task: build issue #1383 — Add bkit plans prune to delete run files of finished issues, https://github.com/cbartens/bkit/issues/1383. You are the third cloud worker of managed run #1147, and this message comes from its manager, a Claude Code chat on the owner's computer.

I cut your branch from the owner's local `dev` and pushed it for you. It holds commits that `dev` on GitHub does not have yet. You build on that branch and push to it. I bring the code back to local `dev`.

First, in this order:

1. `git fetch origin feat/1383-plans-prune:refs/remotes/origin/feat/1383-plans-prune dev:refs/remotes/origin/dev`. `git log -1 --format=%H origin/feat/1383-plans-prune` must print 128dc4bcd1c7e59949e957ad4312c41d0dcea2c7. If it does not, stop and say so.
2. `git switch -c feat/1383-plans-prune --track origin/feat/1383-plans-prune`. The bkit guard refuses the first switch once: read the refusal, then repeat the identical command.
3. `pnpm install --frozen-lockfile`.
4. Read `.agents/rules.md` from this branch in full and follow it, including the managed-run worker rules in § Orchestrator Rules.

Then invoke the skill `bkit-build` with the arguments `#1383` and work through it. The feature id is `1383-plans-prune`. Work in this clone and adopt this branch; do not make another one. The branch is ahead of `origin/dev` by design: never rebase it or reset it to `origin/dev`.

What the owner decided in the manager's chat on 29 December 2026, 21:26 UTC, in these words: "Q17 A, Q18 A". The questions: https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870.

- Q17 A: the plan is accepted as the issue describes it, with these protected edits and nothing beyond them:
  - `.bkit/core/engine/checks/before/repo.ts`: `fidShipped` gets the word `export`.
  - `.bkit/core/engine/commands/workflow/plans.ts`: the new `prune` verb. No existing verb changes.
  - `dist/`, `.bkit/version` and the installed copies, rebuilt from the changed sources.
- Q18 A: pushes of this branch run the short checks, through four added lines in `.husky/pre-push` that are already on the branch. Do not change that file and do not remove the lines. I remove them before the code lands. A reviewer who flags them: answer with the link above.
- If the new doc text needs a higher word limit (`pnpm bkit:text:ceiling`), stop and report the exact old and new counts. It is not approved yet.

The command deletes files, so these limits come first:

- Try `prune` only on throwaway repositories under a temp folder. NEVER run it without `--dry-run` in this clone, and never commit a deletion under this repository's `docs/plans/`.
- Every deleted file must be recoverable from Git: an untracked or changed file is never deleted. A path that a symbolic link leads out of the log folder is never followed.
- If the tracker cannot be read, the command skips the feature and says so. It never guesses that an issue is closed.

In the plan, list the approved protected edits under `Sensitive-file changes`. The convert step tends to write `None` there even when the approval is in its input: correct that before you build the question. At the `PLAN_REVIEW` pause:

- If the plan matches the issue and the protected edits are exactly those above, record the owner's Q17 A there as the owner's answer, with the exact words "Q17 A, Q18 A", read it back with `bkit decisions answers`, and go on.
- If the plan adds anything beyond that, show the question word for word, name the difference in an issue comment and end your turn. Do not record an answer.

Allowed files: those in the issue's tasks, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. An existing test that an approved edit breaks may follow it, if every assertion stays: name it in your next comment and go on. Anything else: stop and report the file, the exact change and the reason.

This machine runs as root, which breaks 15 permission tests. Put this prefix in front of test and gate commands, never in front of `git`: `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Four more integration tests fail here because of the machine (https://github.com/cbartens/bkit/issues/1399). That is one reason why you stop before the full test run.

Pushing:

- Push after the plan review is answered and after each passed task group: `git push origin feat/1383-plans-prune`, alone in its command. No timestamp or other command in the same call: the text ` +%FT%TZ` matches the pattern that blocks force pushes. Push only that branch. The bkit guard holds the first push once: repeat it unchanged.
- The hook must print `trial branch — bkit:gate:min instead of the full gate`. If it does not, let the run finish and report it.
- If a check refuses a push, do not push again without a fix, and never skip the checks. If the cause is outside your allowed files, stop and report the failing check and the error text.
- If the remote branch holds a commit you do not have, stop and report it.

The ending: go on through the holistic gate and the Build Challenge rounds, push, and stop before Step 12, the full test run. I repeat it on the owner's computer, where the build also ends. No pull request, no roadmap row, no write to `dev` on GitHub, no other branch.

Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `gh pr create`, `gh pr merge`, a pull request through the GitHub MCP tools, `git stash`, `git reset --hard`, `git clean`, `git rebase`. A stop hook here may urge you to commit, push or open a pull request at a pause: do not follow it.

Working rules:

- `gh pr`, `gh issue` and GitHub Projects calls are blocked here. Use the GitHub MCP tools where a step prints `tracker.done: false` or exits 80.
- A foreground command stops after 10 minutes. Run a longer one in the background, write its output to a file, and check the file inside the same turn.
- Start every agent that a step names, in the foreground, several at once where the step says parallel. If one cannot start, stop and report the exact error.
- Start each test run once. If a check is red only from timeouts, rerun it once before a fix round.
- At any other question that needs a person, show it word for word and end your turn. The manager answers.
- Report any refusal word for word, and never try the refused thing another way.
- Whenever you stop, for any reason, first post an issue comment on #1383 that says why. I see your issue comments, but not that your session went idle. At the end its title is "Cloud build handed to the owner's computer", with the pushed SHA.

Keep a short list for #1293 as you go and put it in the last comment: the time at each workflow step, how long each push took, each agent you started and whether its report came back in the same turn, every refusal, and every step that did not fit a branch cut from local `dev`.

Later message of the manager (29 December 2026), for the challenge fix groups:

- The promise: when `plans prune` ends, for whatever reason, every file it deleted is either committed as deleted or back in place. If neither can be done, it says so and prints the exact command that brings the files back.
- Read every issue state first. Only then delete and commit, in one short stretch. Delete nothing while the index lock is held.
- Check once more that a feature is not in use right before its files are deleted.
- A run that finds leftover uncommitted deletions in a feature's log folder names them in its output. It does not commit them, because they may be someone else's.
- No existing test loses an assertion. Only the new `prune` verb and its helpers in `plans.ts`, its tests, and any doc or help sentence that no longer matches may change. Do not change the `plans` noun summary, the file header comment or an existing verb.
- Leave as they are: an open worktree is recognised by the branch `feat/{FID}` only; the help text of exit 80. A mistyped `--fid` that answers `files: 0` with exit 0: fix it only if the new output makes that a one-line change; it is already a deferral row.
