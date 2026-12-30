# Brief: group 6 — Directed fix after the third landing review (tests)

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
- Group 2: Challenge round 1 findings — done
  - TASK 4: `plans prune` runs while Git's index lock is held, or meets a folder it cannot remove, and leaves the files deleted, uncommitted and not restored — done
  - TASK 5: Ctrl-C or a shell time limit stops `plans prune --all` between two issue reads, or any prune during the commit hook, and the files stay deleted with nothing printed — done
  - TASK 6: After a stopped prune the next run answers `files: 0` with exit 0, or leaves the feature out, so nobody learns that its files are deleted and uncommitted — done
  - TASK 7: Another run's uncommitted file at a pruned path is overwritten by the restore, or committed as part of the prune — done
  - TASK 8: While another process holds Git's index lock, prune deletes the files and can neither commit nor restore them — done
- Group 3: Challenge round 1 findings — done
  - TASK 9: An interrupted `prune --all` leaves uncommitted deletions that another agent's commit can take in — done
  - TASK 10: A run after a broken prune reports success and never names the leftover uncommitted deletions — done
- Group 4: Directed fix after the second landing review — done
  - TASK 11: Ctrl-C while prune puts files back leaves a file empty, and the prune says that "something else is there now" — done
- Group 5: Challenge round 2 findings — done
  - TASK 12: Closing the terminal or losing the SSH connection during `plans prune` leaves the files deleted and uncommitted, with nothing printed — accepted (assumed) — done
- Group 6: Directed fix after the third landing review — this group
  - TASK 13: Text that another process adds to a run file during the prune is lost for good, with exit 0 and no message — open

### Skills to read

None.

## The work

<!-- bkit:task 13 start -->

- [ ] **TASK 13:** Text that another process adds to a run file during the prune is lost for good, with exit 0 and no message
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:936`
  - **READ:** `.bkit/core/engine/commands/workflow/plans.ts`: `pruneFeature`, `commitDeletions` and `dropHeld`. The method is the manager's decision of 30 December 2026 (`Decision order` step 4, goal `Quality code out`), https://github.com/cbartens/bkit/issues/1383#issuecomment-8206428731
  - **UPDATE:** `.bkit/core/engine/commands/workflow/plans.ts`: in the `prune` verb and its helpers only, a moved file is compared with its state from before the listing
  - **UPDATE:** `docs/testing.md`: the row of the integration test
  - **UPDATE:** `dist/cli.js`: rebuild `dist/` with `pnpm build`
  - **DEPENDS ON:** 11
  - **DONE WHEN:**
    - The size and the modification time in nanoseconds of each run file are read before `git status` runs, and are kept with the moved file.
    - Right before a prune folder is deleted, both are read again from each moved file. If one differs, the folder stays, and the log names the file and the folder, as it does for a path that was taken again. This also holds when `pruneFeature` is called without `held`.
    - Nothing else is added: no second Git process per file, no lock and no wait. The commit, the exit code and the moving back of files work as before.
    - One sentence in the `docs/testing.md` row says that a file changed during the prune stays in the folder, and that a write after the last check is still lost.
    - No existing test loses its name or an assertion.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune keeps and names a file that gets new text between the listing and the move` fails on the prune folder with the new text being gone, or not being named, after a commit that lands
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune keeps and names a file written through an open handle after the move` fails on the prune folder with the new text being gone, or not being named, after a commit that lands

<!-- bkit:task 13 end -->

### Earlier tasks this group depends on

- TASK 11 (group 4, done): Ctrl-C while prune puts files back leaves a file empty, and the prune says that "something else is there now" — `.bkit/core/engine/commands/workflow/plans.ts`, `docs/testing.md`, `dist/cli.js`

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
| a stop while the files are put back leaves every file complete | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 11 |
| a failed prune brings back a file with a tab in its name | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 11 |
| a failed prune leaves the status clean under core.autocrlf | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 11 |
| prune changes nothing and says so when the first file cannot be moved | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 11 |
| a file that cannot go back stays in the prune folder and is named with it | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 11 |
| prune names the folder of an earlier killed run and leaves it | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 11 |
| prune prints the command that brings the files back when it cannot restore them | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 11 |
| a hang-up during the commit hook leaves no uncommitted deletion | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 12 |
| prune keeps and names a file that gets new text between the listing and the move | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 13 |
| prune keeps and names a file written through an open handle after the move | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 13 |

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

Second later message of the manager (30 December 2026), for TASK 11. The decision: https://github.com/cbartens/bkit/issues/1383#issuecomment-8204996886

- Replace the way prune restores files, in `plans.ts` only, plus tests, `dist/` and the sentence in `docs/testing.md`. Q17 A covers it: only the new `prune` verb changes.
- Tests first, seen to fail before the code changes. The Ctrl-C goes to the whole process group while files are being put back; time it to the first file that comes back, with files large enough (400 files of 60 KB failed 18 of 18 times). Add a case with a tab in a file name and one with `core.autocrlf`.
- Keep every existing test name and assertion. `prune prints the command that brings the files back when it cannot restore them` uses a fake Git that refuses to write back, which can no longer stop a restore: block the path itself there instead (a file where the folder was). If any other existing assertion cannot hold, stop and name it.
- Left as LOW: a closed terminal (SIGHUP) stops the run at once; the next run names the missing files and how to get them back.

Third later message of the manager (30 December 2026), for TASK 13. The decision: https://github.com/cbartens/bkit/issues/1383#issuecomment-8206428731

- The fault: text that another process adds to a run file during the prune is lost for good, with exit 0 and no message, when it arrives after `git status` and before the move, or is written after the move through a handle that was already open.
- The change, in `plans.ts` only (plus tests, `dist` and one sentence in `docs/testing.md`): read size and modification time (in nanoseconds) of each run file BEFORE `git status` runs, and keep them with the moved file. The `lstat` that is there today comes too late. Right before the moved-aside folder is deleted, read both again from the moved file. If one differs, keep that folder and name the file and the folder in the log, the way a taken path is reported today.
- Nothing else: no second Git process per file, no lock, no wait. A write that comes after this last check stays possible: say so in one sentence in `docs/testing.md`, together with the sentence that a changed file stays in the folder.
- Tests first, seen to fail before the code changes: (1) text added after the listing and before the move is still in the kept folder and named; (2) text written through an open handle after the move, with a commit that lands, likewise. The reviewer's cases are named `before-move` and `open-handle-lands`. Keep every existing test name and assertion.
- Not to fix: a file written between the free check and the move back is overwritten; the report counts files whose path was taken again before the commit; the printed command does nothing for a path that is still taken; "left in place, from an earlier prune" never says when the folder may go; a linked worktree on another disk ends with `EXDEV` without a plain reason. SIGHUP also stays as it is.
- This is the last round on this promise. If a check still fails on it, repair nothing further: commit, push and report.
