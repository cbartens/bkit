## Session Prompt — this run's, newer than everything below

/bkit-build #1383 publish=false

## Issue description — oldest

### Narrative

Every workflow run writes its files to `docs/plans/{YYYYMM}/logs/{FID}/`, and nothing ever deletes them. On 28 December 2026 `docs/plans/` held 652 MB in 13,374 files, out of 716 MB of tracked files in this repository. 154 of its 189 run folders belong to closed issues and have no open worktree. Every project that uses bkit gets the same growth.

**What to build:** one command, `bkit plans prune`, that deletes the run files of finished issues and keeps the few that something still reads. It can be run by hand as soon as it lands. [#1382 — Keep run logs out of Git; save what resume, stats and harvest need](https://github.com/cbartens/bkit/issues/1382) later calls it by itself whenever an issue lands.

**Asked for by the owner on 28 December 2026:** a clean-up similar to a disk prune, that keeps designs and plans and drops what is no longer needed, as its own issue so that it can run sooner.

### What stays and what goes

Decided by the owner on 29 December 2026.

<!-- prettier-ignore -->
| Files | After the prune | Why |
| --- | --- | --- |
| `docs/plans/{YYYYMM}/{FID}-plan.md` and `{FID}-design.md` | Stay | The result of the run |
| `status.jsonl` (the step log) | Stays for now | `bkit fids` finds a feature by its log folder, and `pnpm harvest` reads the runs from it |
| `{workflow}-decision-{RUN}-{N}.md` (questions put to the owner, with the answers) | Stay | `bkit plans unreviewed` reads them, and they hold the owner's own words |
| `build-install-skills.md` | Stays | `bkit skills recommend` counts how often earlier builds installed a skill |
| Everything else in the log folder: test logs, diffs, search results, briefs, inputs, drafts, reviews, reports, verdicts, summaries | Deleted | Nothing reads it once the issue is finished |

On 28 December 2026 this would delete 11,506 files (554 MB) and keep 659 files (16 MB) in those 154 folders.

### Success Criteria

- `bkit plans prune --all` deletes the run files of every feature whose issue is closed, and keeps exactly the files listed above.
- `bkit plans prune --fid={FID}` does the same for one feature, without asking the tracker.
- `--dry-run` lists each feature with its number of files and its size, and changes nothing.
- Every deleted file can be brought back from Git: a file that is untracked or has uncommitted changes is never deleted.
- `bkit fids find`, `bkit skills recommend`, `bkit plans unreviewed` and `bkit stats` give the same answers before and after a prune.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The issue is open | `--all` skips the feature |
| A worktree has `feat/{FID}` checked out, or the feature's workflow lock is held | The command skips it and lists the reason, also with `--fid` |
| A closed issue has a run that never recorded its end | Pruned. The closed issue decides, not the step log |
| The feature has no issue | `--all` prunes it only when its step log holds a finished ship run. `--fid` prunes it |
| The tracker cannot be reached, or an issue cannot be read | `--all` skips each feature it could not check, lists them and exits 80. It never guesses that an issue is closed |
| The folder holds only files that stay | Nothing to do, and the tracker is not asked about it |
| Second run with nothing new | No commit |
| Other files are staged in the checkout | They stay staged and are not part of the commit |
| An open branch still carries a pruned folder and brings it back at its merge | The next `--all` deletes it again |
| A closed issue is reopened | The plan, design, step log and decision files are still there. Other files can be restored from Git |
| A row in `docs/deferrals.jsonl`, `failures.jsonl`, `decisions.jsonl` or `knowledge.jsonl` links to a deleted file | The link no longer opens. The file can be read from Git history, and `.bkit/jsonl.md` says how |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| The keep list matches the plan, design, step log, decision files and `build-install-skills.md`, and nothing else | unit | `.bkit/core/engine/commands/workflow/plans.test.ts` |
| `prune --fid` deletes the run files of one feature in one commit and leaves other staged files alone | integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` |
| `prune --dry-run` lists files and sizes and changes nothing | integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` |
| `prune` never deletes an untracked or changed file | integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` |
| `prune` skips a feature with an open worktree or a held lock | integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` |
| `prune --all` prunes closed issues only, and an issue-less feature only after a finished ship run | integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` |
| `prune --all` skips what it could not check and exits 80 | integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` |
| `fids find`, `skills recommend` and `plans unreviewed` answer the same after a prune | integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: The prune command
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Prune one feature
  - **CREATE:** `pruneFeature` in `.bkit/core/engine/commands/workflow/plans.ts`: given a feature and its month, deletes every tracked, unchanged file in its log folder that is not on the keep list, and returns the files and bytes. The keep list is defined once, here. The function does not commit and does not check for a lock or a worktree, because #1382 calls it inside ship's close, which still holds both
  - **UPDATE:** `plansCommand` in `.bkit/core/engine/commands/workflow/plans.ts`: new verb `prune` with `--fid`, `--month` and `--dry-run`. The verb skips a feature with a held lock or an open worktree. It commits only its own deletions, as `docs(plans): …` with `bkit [skip ci]`, and never pushes
  - **READ:** `workflowLockLive` and `resolveMonth` in `.bkit/core/engine/commands/workflow/locks.ts`, and the live-worktree lookup in `.bkit/core/engine/commands/lib.ts`
  - **DONE WHEN:** one feature is pruned in one commit, and a second run makes no commit
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `the keep list holds the plan, design, step log, decision files and installed skills only` fails because there is no keep list
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --fid deletes the run files of one feature in one commit` fails on the unknown verb
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --dry-run lists files and sizes and changes nothing` fails on the unknown verb
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune never deletes an untracked or changed file` fails on the unknown verb
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune skips a feature with an open worktree or a held lock` fails on the unknown verb
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `fids find, skills recommend and plans unreviewed answer the same after a prune` fails on the unknown verb
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Prune every finished feature
  - **UPDATE:** `plansCommand` in `.bkit/core/engine/commands/workflow/plans.ts`: `--all` goes through every log folder that still holds something to delete, and prunes it when its issue is closed. `--all` and `--fid` can be given together: the named feature then counts as finished
  - **CREATE:** `issueClosed` in `.bkit/core/engine/commands/workflow/tracker.ts`: whether one issue is closed, on GitHub, Linear and Jira, judged by the existing `isTerminal`
  - **UPDATE:** `fidShipped` in `.bkit/core/engine/checks/before/repo.ts`: export it, for features without an issue
  - **DEPENDS ON:** 1
  - **DONE WHEN:** open, unreadable and in-use features are untouched, and the output names each skipped one with its reason
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --all prunes closed issues only, and an issue-less feature only after a finished ship run` fails on the unknown flag
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --all skips what it could not check and exits 80` fails on the unknown flag
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Update the docs and the installed copies
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: the `plans` section
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: which run files stay after an issue is finished
  - **UPDATE:** § Key & References in `.bkit/core/.bkit/jsonl.md`: how to read a linked run file that was pruned (`git log -1 --diff-filter=D --format=%H -- {path}`, then `git show {sha}^:{path}`)
  - **UPDATE:** `docs/testing.md` § Key test files: the new test file
  - **UPDATE:** `dist/cli.js`, the snapshots and the installed copies: rebuild and refresh them
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `bkit check` passes, and a packed install prunes a finished feature on a throwaway repository
  - **TEST FIRST:** n/a — docs and generated files
<!-- bkit:task 3 end -->
<!-- bkit:group 1 end -->

### First run in this repository

After the command has landed, by hand:

1. Run `bkit plans prune --all --dry-run`, and show the owner the list.
2. After the owner's yes, run `bkit plans prune --all` on `dev`. The commit goes out with the next approved push.

`pnpm harvest` does not have to run first, because the prune keeps the step logs. The command changes no path that a running workflow uses, so it does not have to wait for the managed run on [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094).

The prune removes files from `dev`, but every old version stays in the Git history, so a clone does not get smaller. Cleaning the history is its own task, done by the owner by hand: [#1387 — Clean pruned run files out of Git history in every repository](https://github.com/cbartens/bkit/issues/1387).

### Open Questions & Assumptions

- **Owner, 29 December 2026: the step logs stay for now, not for ever.** `bkit stats` does not need them, because each close already copies its figures to `.bkit/stats.jsonl`. But `bkit fids` still finds a feature by its log folder. #1273 (v7.1) teaches it to find a feature whose step log was deleted. After that, step logs older than 30 days can be deleted too. `docs/deferrals.jsonl` key `1383-prune-step-logs-older-than-30-days` tracks it.
- **Owner, 29 December 2026: links from the ledgers do not keep a file alive.** No command opens them. The row itself holds the summary and description, and Git keeps the file. Keeping linked files would save about 300 files, and every new link would keep another one.
- **Owner, 29 December 2026: the prune comes after the work has landed on `dev`**, not before. The files are then in `dev`'s history, so a deleted one can be restored until the history clean-up in #1387. The price is that the prune alone does not make the history smaller.

### Breaking Changes & Naming

- New command: `bkit plans prune` with `--fid`, `--month`, `--all` and `--dry-run`.
- Links in old tracker comments to deleted files on `dev` no longer open. Links to a commit work until the history clean-up in #1387.

**Sensitive-file changes:** the owner asked for the command, not yet for a list of files. The build asks for that approval. It covers `dist/**`, `.bkit/version` and, if a doc needs it, a word limit.

### Out of Scope

- Calling the command by itself when an issue lands, and keeping new logs out of `docs/plans`. That is #1382.
- Deleting step logs, decision files, plans or designs.
- Cleaning the Git history. That is #1387, by hand, and bkit gets no command for it.
- Clean-up on every push. A push sends commits that already exist, so it would need an extra commit each time.

### Smallest fix

Deleting the folders of closed issues once, by hand, would be smaller. It would leave every other project that uses bkit without a clean-up, and the folders would grow back.

### How it was found

On 28 December 2026 the owner saw how much is stored in `docs/plans/` while reading #1382. The sizes above were measured on `dev` at commit `a27062667`.

### References

- #1386 — Feature: Clean up run files, old records, caches and Git history: https://github.com/cbartens/bkit/issues/1386
- #1387 — Clean pruned run files out of Git history in every repository: https://github.com/cbartens/bkit/issues/1387
- #1382 — Keep run logs out of Git; save what resume, stats and harvest need: https://github.com/cbartens/bkit/issues/1382
- #1273 — Replace .bkit/issues.jsonl with run logs through a wider bkit fids: https://github.com/cbartens/bkit/issues/1273
- #1242 — Prune bkit-outbox, run disk prune on merge, and tip machine setup: https://github.com/cbartens/bkit/issues/1242
- `docs/decisions.jsonl` keys `1383-finished-issues-keep-plans-designs-step-log-and-decision-files`, `1383-one-off-git-history-clean-by-the-owner` and `1382-run-files-in-outbox-saved-only-at-a-stop`
- Commit `c9a58f733` of 9 October 2026: an earlier clean-up by hand

## Issue comment — posted 2026-12-28T23:47:13.000Z

**The keep list is decided, and a one-off history clean-up is added.** Decided by the owner on 29 December 2026. The body is updated in place, and no task changed or was renumbered.

**Changed:**

- **What stays and what goes:** now the owner's decision, no longer a proposal. The same goes for the three assumptions about step logs, ledger links and pruning after the landing.
- **New section, "One-off Git history clean-up, by the owner":** when to do it, what to remove, and what to settle first. It comes after #1382 ([Keep run logs out of Git and save what a stopped run needs](https://github.com/cbartens/bkit/issues/1382)) has landed, so this issue can close before it is done.
- **Out of scope:** a bkit command that cleans the history.

### Dropped

None.

## Issue comment — posted 2026-12-29T05:00:38.000Z

**Revision of 29 December 2026 (owner decision)**

- The Git history clean-up is now its own task: [#1387 — Clean pruned run files out of Git history in every repository](https://github.com/cbartens/bkit/issues/1387). It also covers every other repository on the owner's disk that uses bkit.
- This issue is now part of [#1386 — Feature: Clean up run files, old records, caches and Git history](https://github.com/cbartens/bkit/issues/1386), in place of #1083.
- The command, its tasks and the keep list have not changed.

### Dropped

- Section "One-off Git history clean-up, by the owner": moved to #1387.

## Issue comment — posted 2026-12-29T07:34:13.000Z

**The complete picture is now in one place:** [the final overview on #1386 — Feature: Clean up run files, old records, caches and Git history](https://github.com/cbartens/bkit/issues/1386#issuecomment-8178071784). It lists every folder, file and command, and which issue builds it.

This issue comes first in that order, and its list of files that stay is the one the others use. Its scope did not change. The command keeps the name `bkit plans prune` here, and becomes `bkit clean issues` with [#1388 — Rename the prune commands to bkit clean and add bkit clean tmp](https://github.com/cbartens/bkit/issues/1388).

## Issue comment — posted 2026-12-29T21:24:40.000Z

Answered: Q17 A Accept the plan and these edits, Q18 A Yes, for this branch and for every later cloud build of this run, by owner, 2026-12-29 21:26 UTC

**Q17 and Q18 — May this issue be built next, as a cloud build?** (managed run of milestone v7, 30 December 2026)

[#1383 — Add bkit plans prune to delete run files of finished issues](https://github.com/cbartens/bkit/issues/1383)

**Background:** you allowed two Claude cloud builds at a time. The first one, [#1318 — Protect the GitHub token in the Antigravity setup advice](https://github.com/cbartens/bkit/issues/1318), has handed its code over, so one cloud place is free. A cloud build uses none of your computer's capacity until its final test run. This issue suits it: it is one new command, nothing blocks it, and you decided on 29 December what it keeps and what it deletes. Only you can approve a plan with protected files and a change to the push checks.

**Meanwhile:** five builds carry on. Only this one waits.

---

**Q17 — May the build go ahead with the plan in this issue?**

It adds `bkit plans prune` with `--fid`, `--month`, `--all` and `--dry-run`, in three tasks. The build only makes the command and tries it on throwaway repositories. It deletes nothing in this repository: that first run comes after landing, and only after you have seen the list.

Accepting also approves these protected edits:

- `.bkit/core/engine/checks/before/repo.ts`: `fidShipped` gets the word `export`. You approved this one with Q6 already.
- `.bkit/core/engine/commands/workflow/plans.ts`: the new `prune` verb. No existing verb changes.
- `dist/`, `.bkit/version` and the installed copies: rebuilt from the changed sources.

If the new doc text needs a higher word limit, I come back with the exact number.

A) Accept the plan and these edits.
B) Do not build it now.

Recommended: A, step 7: it carries out your decisions of 29 December.
Default if unanswered: this build does not start.

---

**Q18 — May cloud builds of this run push with the short checks?**

With Q7 and Q9 you allowed this for two named branches. The full checks cannot pass on Claude's cloud machine yet, because 19 tests fail there for reasons that have nothing to do with the code. [#1399 — Get a code push through the full checks from every cloud host](https://github.com/cbartens/bkit/issues/1399) covers that.

A) Yes, for this branch and for every later cloud build of this run: the same four lines in `.husky/pre-push`, naming only that one branch. I remove them before landing, and the full tests run on your computer before the code reaches `dev`. You are not asked again for each branch.
B) Yes, for `feat/1383-plans-prune` only. I ask again for the next cloud build.
C) No. This issue then waits for a free place on your computer.

Recommended: A, step 4, goal "Runs finish unattended": it is the same change you approved twice, and nothing reaches `dev` without the full tests.
Default if unanswered: this build does not start.

## Issue comment — posted 2026-12-29T22:29:16.000Z

**Landing review of the first code version: FAIL, one MEDIUM finding.** The manager reproduced it and sent it back to the build.

**What goes wrong:** `bkit plans prune` can end with files deleted but not committed. This happens when another agent is committing at that moment (Git's lock is held, so the commit and the restore both fail), or when a long `--all` run is stopped halfway. The next run then skips those files and reports success. No file is lost for good, because Git still holds each one.

**What the fix must do:** ask the tracker about every issue first, then delete and commit in one short stretch. Delete nothing while Git's lock is held. If the files cannot be put back, print the exact command that does it. A later run names leftover deletions instead of staying silent.

**What held in the review:** only run files were deleted, never a kept, changed, staged or untracked file. Symbolic links and odd file names caused no wrong deletion. On a throwaway copy of this repo, one commit removed 12,861 files in 26 seconds, and `plans unreviewed`, `skills recommend`, `stats` and a sample of `fids find` gave the same answers as before.

**For the first real prune here:** run the harvest first. `scripts/harvest/bkit-harvest.mjs` also reads some of the files that a prune deletes, so a run that is harvested only after its prune loses its plan-size figures.

Reviewed range: `128dc4bcd..67bca6680`. Tests run in the review: `plans.test.ts` (unit, 38 of 38) and `plans.integration.test.ts` (integration, 8 of 8).

## Issue comment — posted 2026-12-30T00:37:48.000Z

## Second landing review: one fault left, and a simpler way to fix it

An independent review of `67bca6680..514499962` confirms that the four faults of the first review are fixed. It found one new MEDIUM fault.

**The fault:** a Ctrl-C while prune is putting files back can leave one file empty. The prune then says that "something else is there now" and prints no command. The next run does not mention the damaged file. This happened in 18 of 18 tries with the signal timed to that moment. The content is still in Git.

**Cause:** prune deletes the files first and lets Git write them back when the commit fails. A Ctrl-C also reaches that Git process and stops it in the middle of a file.

**Decision by the manager:** fix it in this build, by moving files instead of deleting and rewriting them. `Decision order` step 6: more reliable, with fewer moving parts.

1. Move the files into a new folder `bkit-prune-…` inside the checkout's own Git folder.
2. Commit the deletion exactly as today.
3. If the commit landed, delete that folder. If not, move the files back.

A move does not rewrite a file, needs no Git index and starts no other process that a Ctrl-C could stop.

**Tried by the manager** with a small prototype on macOS: a failing hook, a held index lock, file names with a tab, a newline, quotes and a leading dash, changed line endings (`core.autocrlf`), a foreign file at a pruned path, and 12 runs with repeated Ctrl-C. All pruned files came back complete, other staged and unstaged changes stayed as they were, and the foreign file was not touched.

**What becomes unnecessary:** writing files back through a separate index, the retries, the comparison with the commit, and the list of files per commit. Two LOW findings go away with it (a tab in a file name, files shown as changed after `core.autocrlf`).

**Left as LOW:** a closed terminal (SIGHUP) stops the run at once; the next run names the missing files and how to get them back.

## Issue comment — posted 2026-12-30T00:47:06.000Z

## Plan revision: prune moves files instead of deleting and rewriting them

This revision follows the manager's decision of 30 December 2026 in https://github.com/cbartens/bkit/issues/1383#issuecomment-8204996886. It is recorded as a manager-directed fix (`by: manager`), not as an answer of the owner. Please review it.

**Changed in the plan**

- **New TASK 11** (task group 4): prune moves the files into a new `bkit-prune-…` folder inside the checkout's Git folder and commits. It then deletes that folder, or moves the files back.
- **TASK 4:** a file that cannot go back is named together with the command. The sentence about retries is gone.
- **TASK 8:** each file comes back with the content it was listed with, because the file itself moves.
- **Test matrix:** six new tests, and `prune prints the command that brings the files back when it cannot restore them` now belongs to TASK 11 too, with the new setup.
- No task was renumbered.

**Existing tests that need another setup.** Every name and assertion stays:

- `prune prints the command that brings the files back when it cannot restore them`: the path itself is blocked, as the decision says.
- `prune deletes nothing when the temporary folder cannot be made`: it makes `TMPDIR` read-only, which prune no longer uses. The read-only folder becomes the Git folder.
- `prune names a path that is filled while the files are restored` and `prune names a path left alone after a failed deletion`: both fill the path from a fake Git call that the new restore no longer makes. The path is filled at the same moment in another way.

### Dropped

- The restore through a separate Git index, because a Ctrl-C can stop that Git process in the middle of a file.
- The retries of the restore, because a move needs no lock that could be busy.
- The comparison with the commit (`notAsIn`), because the file itself comes back.
- The scratch folder in the temporary directory and the list of files per commit (`Listed`), because only the old restore used them.


---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T01:35:32.000Z

## Cloud build stopped before Step 12: ready for the full test run

- **Pushed SHA:** `ad9a171de25a0dbd9d0d315c80281fbe02894ac5` on `feat/1383-plans-prune`. Since `02926d3d6`, the commit under your landing review, only the run's own records and ledger rows changed: no source, test or `dist/` file.
- **Not run:** Step 12 (the full test run), the summary and the landing. There is no pull request, and the workflow lock on the cloud machine is released.

### One thing to decide before the landing

The review found a case that breaks a limit you set ("an untracked or changed file is never deleted"). If another process adds text to a run file after prune has listed it and before its commit has landed, that text is **lost for good**, because Git never held it. The reviewer reproduced it twice. It is rated LOW, since the window is short and the feature must be finished with no lock and no worktree. The workflow deferred it (row ending `936-e38e43b4`), and I changed no code, as you asked.

**My recommendation:** fix it before the landing. Prune can compare each file's size and modification time with the listing, and keep a file that differs.

### Task 11: prune moves files instead of deleting them

- Files move into `bkit-prune-…` in the checkout's Git folder. They move back if the commit fails, and the folder is deleted once the commit has landed.
- `plans.ts` went from 1,378 to 1,334 lines, which is less than you hoped. The old restore code is gone, but the code that moves files, moves them back and names what stays replaces part of it.
- If one feature fails under `--all`, every file goes back and nothing is committed.
- `pruneFeature` has one new optional argument, `held`, which matters for #1382 (https://github.com/cbartens/bkit/issues/1382). Without it, the function deletes the files, or puts them all back after an error.

### Checks on this code

<!-- prettier-ignore -->
| Check | Result |
| --- | --- |
| New tests before the change | 7 of 7 failed, as they should |
| Ctrl-C while files are put back | failed 10 of 10 runs on the old code, passed 12 of 12 on the new |
| Group 4 verification | PASS, 72 of 72 tests |
| Whole-feature verification, attempt 3 | PASS, 233 of 233 tests; a Git folder on another disk was tried for real |
| Holistic gate, attempt 3 | PASS (`bkit:gate:changed`, 3 changed files, 6.5 minutes) |
| Challenge round 2 | 1 MEDIUM (accepted, see below) and 7 LOW findings; the seven MEDIUM findings of round 1 are fixed |

**Challenge round 3 did not run**, because no code changed after round 2.

**Existing tests with a new setup.** Every name and existing assertion is unchanged:

- `prune prints the command that brings the files back when it cannot restore them`
- `prune deletes nothing when the temporary folder cannot be made`
- `prune names a path that is filled while the files are restored`
- `prune names a path left alone after a failed deletion`
- `prune --all names the files of both failures when the commit fails after a later deletion`. This one was not in my plan revision. Its name no longer fits, because no commit is tried after a failed move. It also gained one assertion: `HEAD` has not moved.

### Your answer on Task 12 (closed terminal)

- **It could not be recorded with `by: manager`.** The engine answered `[bkit-decisions] no active managed run lists 1383-plans-prune` (exit 2). The record says "Accept (assumed)", `by: worker`, step 7. Please record yours on the owner's computer.
- **My mistake:** I did not tell the reviewers that you had already left this case as LOW, so one of them rated it MEDIUM. A test for it was written before I noticed. I took it out again, and it was never committed.
- **Deferral:** a row for `ci.ts:103` existed, so I updated it (ending `103-7db8f4f5`). It now names `withCleanup`, its three callers and the fix.

### Open LOW rows in `docs/deferrals.jsonl`

<!-- prettier-ignore -->
| Row ends with | Finding |
| --- | --- |
| `936-e38e43b4` | Late text in a run file is lost (see above) |
| `930-ffbee0b7` | Another agent's commit takes in the moved files; prune then puts them back as untracked files |
| `1278-68a65da5` | A second prune reports the files of one that is still committing as leftovers |
| `1256-44e5a59f` | One log file that cannot be read ends `--all`, also with `--dry-run` |
| `1297-f87d9fb7` | A path that was written again is left out of the commit, but the report counts it as pruned |
| `103-7db8f4f5` | `withCleanup` does not listen for SIGHUP |
| `1094-7a35a799` | One feature that cannot be deleted ends `--all`. Half outdated: a commit can no longer go unreported |
| `1068-39bc8d54` and `1247-39bc8d54` | A mistyped `--fid` answers `files: 0`. The same finding, recorded twice |

In `docs/failures.jsonl`, Task 11 closed two rows. `plans-prune-text-report-escapes-restore-command` stays open: the printed command breaks when the checkout path holds an apostrophe.

### Not checked here

- macOS and Windows, and reading issues from a real GitHub, Linear or Jira tracker.
- The packed install, which was last run after group 1.
- `docs/capabilities.md`, because `graphify` is not installed here. It must be refreshed before a push to `dev`.
- Two "no direnv" cases in `husky-pre-push.integration.test.ts` end with exit 127 on this machine. The cause is not diagnosed (row `husky-pre-push-no-direnv-cases-exit-127-on-cloud-machine`).

The four added lines in `.husky/pre-push` are still there for you to remove.

<details>
<summary>Notes for #1293 (https://github.com/cbartens/bkit/issues/1293)</summary>

**Times (UTC, 29 to 30 December)**

<!-- prettier-ignore -->
| Step | Time |
| --- | --- |
| Steps 1 to 6 | 21:30 to 21:44 |
| Group 1: build and verify | 21:44 to 22:19 |
| Step 10, attempt 1 | 22:21 to 22:30 |
| Challenge round 1 | done 22:38 |
| Group 2: build, three verifications, two fixes, gate | 22:39 to 00:23 |
| Group 3 | 00:25 to 00:31 |
| Step 10, attempt 2 | 00:31 to 00:46 |
| Group 4: build and verify | 00:47 to 01:07 |
| Step 10, attempt 3 | 01:07 to 01:19 |
| Challenge round 2 | 01:19 to 01:29 |
| Decision on Task 12 | done 01:31 |

**Pushes:** six (`8f51d28ac`, `67bca6680`, `514499962`, `02926d3d6`, `c74d200ee`, `ad9a171de`). The first three took between 1 min 40 s and 2 min; the last three were not timed one by one, and each took under 2 min. All printed the `trial branch` line and passed.

**Agents**

<!-- prettier-ignore -->
| Part | Agent run times |
| --- | --- |
| Start | convert 272 s, install-skills 109 s |
| Group 1 | tests 193 s, code 1,758 s plus a resume, verify 146 s |
| Holistic 1, challenge 1 | 179 s; 446 s and 276 s |
| Group 2 | tests 257 s, code 2,240 s, verify 207 s, fix 1,285 s, verify 279 s, fix 615 s, verify 185 s |
| Group 3, holistic 2 | code 85 s, verify 168 s; 172 s |
| Group 4 | tests 286 s, code 528 s, verify 191 s |
| Holistic 3, challenge 2 | 228 s; 529 s and 382 s |
| Group 5 (dropped) | tests 74 s |

Only install-skills, the group 3 code agent and the group 5 tests agent came back in the same turn. All others went to the background, although they were started in the foreground, and reported in a later message.

**Refusals**

- `git push` was held once on each of the six pushes, and `git switch -c` once. The identical retry ran each time.
- My shell edit of `docs/knowledge.jsonl` was refused (rule ledger-write) and not done another way. That row and other files of this run therefore still carry the model names that bkit's own tools write.
- `bkit decisions apply --by=manager`: see above.
- Agents were refused these commands, all meant for throwaway repositories, and dropped them: `git reset`, `git reset --hard`, branch switches, a `git checkout` of a file, `git worktree remove --force` (twice), a ledger write, and a read of the hooks path that the guard took for skipping hooks. One hold on a scratch file ran on the identical repeat.

**Steps that did not fit**

- The diffs, the challenge size and the slop base are measured from `origin/dev`, so they include local `dev` commits up to `128dc4bcd`.
- `fids parse` exits 8 when the prompt names several issues.
- The convert step wrote `None` for the sensitive files.
- Every step printed "progress source unavailable; creating standalone comment".
- The gate on changed files can take 11 minutes, longer than the 10-minute limit for foreground commands.
- The workflow has no place for a landing-review fix after Step 10. Such fixes went in as new groups with a `directed-fix` row.
- Challenge reviewers do not see a manager's decision unless it is put in their prompt. `challenge merge` also deferred a LOW finding that you had asked to have fixed, and it writes a second row when a known finding moves to another line.
- The red report replaced the word `true` with the name of an environment variable.
- A manager's answer cannot be recorded on a machine without the managed run's marker.
- Some agents, and I, edited files through the shell instead of the edit tool. The guard allows this with a warning.

</details>


---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T01:43:09.000Z

## Landing review 3: the new way of moving files holds, one fault is left

Reviewed: `514499962..02926d3d6`, the whole prune part of `.bkit/core/engine/commands/workflow/plans.ts`. Result: **FAIL**, because of one MEDIUM fault.

**What holds:** every fault of the first two reviews is fixed. Ctrl-C while files move back damaged 0 of 18 runs. Ten hard kills, two prunes at once and a second disk lost nothing. 34 of 34 tests pass, the six new ones fail on the old code, and `dist` matches the source.

**The fault:** if another process adds text to a run file while the prune is running, that text can be lost for good, with exit 0 and no message. It happens in the moment between the listing and the move, or when the other process still has the file open. With one edit aimed at the half second of each run, 5 of 60 runs lost it, and 3 of 60 on the older code. So the new mechanism did not cause it.

**Decision by the manager of run #1147 (not the owner): fix it now** (`Decision order` step 4, goal `Quality code out`). It breaks the promise that a changed file is never deleted, and the fix is one check in one place: remember size and modification time before the listing, compare them right before the moved-aside folder is deleted, and keep the folder and name the file if they differ.

**Convergence check:** this is the third round on the same promise. The faults got smaller each time, and this one has a known cause that is older than the last change. So one more round is allowed, and it is the last one. If this check fails too, the build stops and the owner decides.

**Left as they are:** five LOW points, each with its own row in `docs/deferrals.jsonl`.

## Issue comment — posted 2026-12-30T01:44:31.000Z

## Plan revision: prune keeps a file that changes while it runs

This revision follows the manager's decision of 30 December 2026 in https://github.com/cbartens/bkit/issues/1383#issuecomment-8206428731. It is recorded as a manager-directed fix (`by: manager`), not as an answer of the owner. Please review it.

**Changed in the plan**

- **New TASK 13** (task group 6): prune reads the size and the modification time of each run file before `git status` runs, and reads them again right before it deletes the `bkit-prune-…` folder. If one differs, the folder stays, and the log names the file and the folder.
- **Test matrix:** two new tests, `prune keeps and names a file that gets new text between the listing and the move` (your case `before-move`) and `prune keeps and names a file written through an open handle after the move` (`open-handle-lands`).
- No task was renumbered, and no existing test changes.

**Known limit, by decision:** text written after that last check is still lost. `docs/testing.md` will say so.

### Dropped

- Nothing is removed from the plan.


---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T02:14:29.000Z

### Cloud build stopped — the lost-text fix is in, but the final check failed on another point

Pushed: `816d06920` on `feat/1383-plans-prune`. The run stopped before Step 12. The lock is released.

**One question needs an answer before the code is ready for the full test run.** As directed for this round, I repaired nothing after the failed check.

#### The open point (Task 7, MEDIUM)

The prune's commit is meant to hold deletions only. It does not always do so when another process writes a file to a pruned path at the wrong moment.

- **Cause:** `commitDeletions` in `plans.ts` checks that each path is free and then starts `git commit`. Git reads the paths again. A file written in between is committed as a modification.
- **What the user sees:** exit 0, no message, and the file is counted as pruned.
- **How often, in tests that provoke it:** one write 0 to 9 ms after the move was committed in 13 of 40 prunes. A process that looked every 50, 20 or 5 ms and wrote the missing file again was committed in 2, 4 and 37 of 60.
- **Impact:** no text is lost. The old text is in the parent commit and the new text is in the prune's commit.
- **Age:** the order of check and commit dates from group 2. Today's fix did not cause it. Earlier checks did not try this timing.
- **Record:** `docs/failures.jsonl`, key `plans-prune-commit-takes-in-file-written-after-free-check`. Report: `build-plan-verify-holistic-1-4.md`.

**Q1 — Task 7:** may the prune's commit take in a file that another process writes in the moment before Git reads the path?
- A) Accept — the gap is recorded as accepted and the build moves on. One sentence in `docs/testing.md` could state the limit.
- B) Fix now — one more fix round. After the commit, the prune compares it with its list and names each path that is not a deletion. This adds a Git call per prune.
- C) Stop — the run stops here.

Recommended: none — the workflow marks this gap as one that only a person can accept. My own view is A, because no text is lost.
Default if unanswered: the run waits.

#### The directed fix (Task 13): done

- Size and modification time of each run file are read before `git status`, and again right before the moved-aside folder is deleted. If one differs, the folder stays, and the log names the file and the folder.
- Both new tests failed before the change and pass now. No existing test lost its name or an assertion.
- Stress check, 60 prunes with one append by another process at a random moment: no text lost. In 41 the text was in the checkout, in 4 in the kept and named folder, and in 15 the append failed with an error for the writer.
- Known limit, stated in `docs/testing.md`: text written after the last check is still lost.

#### Checks

<!-- prettier-ignore -->
| Check | Result |
| --- | --- |
| Group 6 verification | PASS |
| Whole-feature verification, attempt 4 | **FAIL**, 1 gap (above) |
| `plans.integration.test.ts`, `plans.test.ts`, `cli-doc.test.ts`, `instructions.test.ts` | 235 of 235 pass |
| Whole-feature gate `bkit:gate:changed`, 4 changed files | PASS |
| Push checks | PASS, `trial branch — bkit:gate:min instead of the full gate` was printed |

**Not run or not checked:** challenge round 3, the full test suite, the packed install since group 1, macOS and Windows, issue reads from a real tracker, and `docs/capabilities.md` (graphify is not installed). The planned test for a closed terminal (Task 12) stays unwritten, as decided.

#### Deferrals

- Closed: the row ending `936-e38e43b4`, fixed by `db3f2e145`.
- Five LOW rows from the third landing review are recorded, points (a) to (e).

#### Additions for [#1293 — Feature: Let /bkit-manage run cloud workers alongside local ones](https://github.com/cbartens/bkit/issues/1293)

- Times on 30 Dec (UTC): resumed 01:43, tests red 01:47, code committed 01:51, whole-feature check recorded 02:01, gate done by 02:12, pushed 02:14.
- Agents: tests 107 s, code 162 s, group check 99 s, whole-feature check 348 s. The code agent and the whole-feature check ran in the background although the foreground was asked for.
- The whole-feature check found a timing fault that three earlier attempts had missed, because it provoked writes at random moments.
- The first `git push` was held once, as expected. No other refusal in this round.
- The stop hook asked for a commit and push while the gate was still running. I did not follow it.


---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T02:21:45.000Z

Answered: A) Accept the gap, by owner, 30 December 2026, 02:43 UTC

## Q34 — May a prune's commit include a file that another process writes at that very moment?

[#1383 — Add bkit plans prune to delete run files of finished issues](https://github.com/cbartens/bkit/issues/1383)

**In short:** the new command that deletes old run files is built. Its last check found one rare timing case. No text is lost in it. I recommend accepting it.

**Why only you can decide:** the final check of the whole build marks this as a gap in what the plan promised ("the prune's commit holds deletions only"). Only the owner may accept such a gap.

**What happens:**

1. The prune checks that nobody has written a new file to a path it is about to delete.
2. It then starts `git commit`, and Git reads the same paths again.
3. When another process writes a file there in between, the commit records the new text instead of a deletion. The command still reports the file as deleted.

**How likely it is:** another process would have to write to the log folder of a **finished** issue within a few thousandths of a second. The check only saw it by provoking it: in 13 of 40 prunes with one write at the right moment, and in 37 of 60 with a process that kept writing every 5 thousandths of a second.

**What is at stake:** the old text is in the commit before, and the new text is in the prune's own commit. Only the report is wrong, and the file stays until the next prune.

- **A) Accept (recommended).** `docs/testing.md` gets one sentence that names the limit, and the build moves on to its full test run.
- **B) Fix it.** After the commit, the prune compares it with its list and names every path that is not a deletion. That needs a fifth fix round on this command, and one more Git call in every prune.

**Why A:** it is the smaller change, and B protects no text (`Smallest change`, `Decision order` step 6). A review of the newest commits runs now. If it finds that text can be lost here after all, I will withdraw this recommendation.

**Until you answer:** #1383 waits. This is the build that removes about 680 MB of old run files from every checkout.

Reply in the manager chat: `Q34 A`

## Issue comment — posted 2026-12-30T02:28:11.000Z

**Q34: the review result has arrived. My recommendation stays A.** The question: https://github.com/cbartens/bkit/issues/1383#issuecomment-8207247155

**Landing review of the newest commits: PASS** (`ad9a171de..816d06920`), with no finding of any severity in them. A fresh reviewer tested them independently of the build on macOS. The 74 tests of the two test files for this command pass.

**The point your answer rests on is confirmed.** The reviewer wrote a file at exactly that moment in four different ways. The text was never lost:

- When the commit works, the text is on disk and in the commit. Only the report is wrong, because it counts the file as deleted.
- When the commit fails, the text is on disk, and the older content is kept in a folder that the command names.

**The fault from the last review is fixed.** With 30 timed edits on each version, the old code lost 13 texts and the new code lost none.

**One neighbouring case does lose text, and neither A nor B changes it.** When the prune's commit fails, the command moves the files back. A file that another process writes in the instant between the check and that move is overwritten. It needs a failed commit and a write in the same instant, so I rated it `LOW` and recorded it as deferral `1383-plans-prune-file-written-during-move-back-is-overwritten`. If you want it fixed before the landing, reply `Q34 A, fix the move back`.

**Not checked:** Linux, disks with coarse time stamps, and the full test suite. The full suite runs on the owner's computer before the landing.

## Plan — docs/plans/202612/1383-plans-prune-plan.md — last committed 2026-12-30T01:54:49.000Z

# Add bkit plans prune to delete run files of finished issues Implementation Plan

## Context

Issue [#1383](https://github.com/cbartens/bkit/issues/1383): every workflow run writes its files to `docs/plans/{YYYYMM}/logs/{FID}/`, and nothing ever deletes them.
This build makes the command and tries `prune` only on throwaway repositories under a temp folder. NEVER run it without `--dry-run` in this clone, and never commit a deletion under this repository's `docs/plans/`.

## Narrative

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

## Success Criteria

- `bkit plans prune --all` deletes the run files of every feature whose issue is closed, and keeps exactly the files listed above.
- `bkit plans prune --fid={FID}` does the same for one feature, without asking the tracker.
- `--dry-run` lists each feature with its number of files and its size, and changes nothing.
- Every deleted file can be brought back from Git: a file that is untracked or has uncommitted changes is never deleted, and a path that a symbolic link leads out of the log folder is never followed.
- `bkit fids find`, `bkit skills recommend`, `bkit plans unreviewed` and `bkit stats` give the same answers before and after a prune.

## Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The issue is open | `--all` skips the feature |
| A worktree has `feat/{FID}` checked out, or the feature's workflow lock is held | The command skips it and lists the reason, also with `--fid` |
| A closed issue has a run that never recorded its end | Pruned. The closed issue decides, not the step log |
| The feature has no issue | `--all` prunes it only when its step log holds a finished ship run. `--fid` prunes it |
| The tracker cannot be reached, or an issue cannot be read | `--all` skips each feature it could not check, lists them and exits 80. It never guesses that an issue is closed |
| The folder holds only files that stay | Nothing to do, and the tracker is not asked about it |
| Second run with nothing new | No commit |
| Other files are staged in the checkout | They stay staged and are not part of the commit |
| An open branch still carries a pruned folder and brings it back at its merge | The next `--all` deletes it again |
| A closed issue is reopened | The plan, design, step log and decision files are still there. Other files can be restored from Git |
| A row in `docs/deferrals.jsonl`, `failures.jsonl`, `decisions.jsonl` or `knowledge.jsonl` links to a deleted file | The link no longer opens. The file can be read from Git history, and `.bkit/jsonl.md` says how |
| A symbolic link in or at a log folder leads out of it | The link is never followed, and nothing outside the log folder is deleted |

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The keep list matches the plan, design, step log, decision files and `build-install-skills.md`, and nothing else | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 1 |
| `prune --fid` deletes the run files of one feature in one commit and leaves other staged files alone | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 1 |
| `prune --dry-run` lists files and sizes and changes nothing | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 1 |
| `prune` never deletes an untracked or changed file | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 1 |
| `prune` never follows a symbolic link out of the log folder | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 1 |
| `prune` skips a feature with an open worktree or a held lock | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 1 |
| `fids find`, `skills recommend` and `plans unreviewed` answer the same after a prune | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 1 |
| `prune --all` prunes closed issues only, and an issue-less feature only after a finished ship run | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 2 |
| `prune --all` skips what it could not check and exits 80 | Integration | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 2 |
| `issueClosed` tells an open issue from a closed one on Linear and Jira | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 2 |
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

## Breaking Changes & Naming Review

- New command: `bkit plans prune` with `--fid`, `--month`, `--all` and `--dry-run`.
- Links in old tracker comments to deleted files on `dev` no longer open. Links to a commit work until the history clean-up in #1387.

**Sensitive-file changes:**

- `.bkit/core/engine/checks/before/repo.ts`: `fidShipped` gets the word `export`.
- `.bkit/core/engine/commands/workflow/plans.ts`: the new `prune` verb. No existing verb changes.
- `dist/`, `.bkit/version` and the installed copies: rebuilt from the changed sources.

### Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

## Open Questions & Assumptions

- **Owner, 29 December 2026: the step logs stay for now, not for ever.** `bkit stats` does not need them, because each close already copies its figures to `.bkit/stats.jsonl`. But `bkit fids` still finds a feature by its log folder. #1273 (v7.1) teaches it to find a feature whose step log was deleted. After that, step logs older than 30 days can be deleted too. `docs/deferrals.jsonl` key `1383-prune-step-logs-older-than-30-days` tracks it.
- **Owner, 29 December 2026: links from the ledgers do not keep a file alive.** No command opens them. The row itself holds the summary and description, and Git keeps the file. Keeping linked files would save about 300 files, and every new link would keep another one.
- **Owner, 29 December 2026: the prune comes after the work has landed on `dev`**, not before. The files are then in `dev`'s history, so a deleted one can be restored until the history clean-up in #1387. The price is that the prune alone does not make the history smaller.
- **Assumption [check this first]:** every log folder of a finished feature holds at least one file that stays → where it holds none, pruning removes the folder, and `bkit fids find` no longer lists that feature, against the last Success Criteria item. In this repository 2 of 187 tracked log folders are like this (`697` and `1234-owner-answer-hosts`, neither has a step log). The plan follows the owner's keep list as written.
- **Assumption [check this first]:** the keep list matches decision files, `build-install-skills.md` and `status.jsonl` by file name at any depth of the log folder → archived run folders such as `build-run-1/` hold decision files with the owner's words. A top-level-only rule would delete them.
- **Assumption:** only a feature's own ship reads its `build-plan-*-log.md` files (`bkit skills recommend --fid`), before the feature is finished → for a pruned feature that command no longer counts the skills those logs named.

## Alternative Approaches & Recommendations

1. **Smallest fix** (suggestion from the issue): "Deleting the folders of closed issues once, by hand, would be smaller. It would leave every other project that uses bkit without a clean-up, and the folders would grow back." The plan does not take it. **How it was found:** "On 28 December 2026 the owner saw how much is stored in `docs/plans/` while reading #1382. The sizes above were measured on `dev` at commit `a27062667`." Owner choice of 29 December 2026, 21:26 UTC: "Q17 A, Q18 A".
2. **Call `fetchIssue` for the closed state** instead of a new `issueClosed`: it also reads every comment and the body of each issue, which `--all` does not need. Rejected.

## Out of Scope

- Calling the command by itself when an issue lands, and keeping new logs out of `docs/plans`. That is #1382.
- Deleting step logs, decision files, plans or designs.
- Cleaning the Git history. That is #1387, by hand, and bkit gets no command for it.
- Clean-up on every push. A push sends commits that already exist, so it would need an extra commit each time.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries | covered | None |
| technology | `docs/technology.md` | yes | `docs/technology.md` § Conventions | covered | None |
| security | `docs/security.md` | yes | `docs/security.md` § Trust boundaries, § Input validation | partial | No row covers a command that deletes files. Follow the existing rule that paths and symbolic link escapes are rejected before effects (TASK 1) |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Integration, § Test first, § Key test files | covered | Add the new test file (TASK 3) |
| data schema | `docs/data-schema.md` | no: no database change | none | none | None |
| design | `docs/design.md` | no: no UI | none | none | None |
| observability | `docs/observability.md` | no: the command adds no log name or span, only its own output | none | none | None |
| deployments | `docs/deployments.md` | no: no release or CI change | none | none | None |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Keep list and pruning one feature's log folder | `.bkit/core/engine/commands/workflow/plans.ts` | `grep -rn "pruneFeature\|plans prune" .bkit/core/engine scripts`, `grep "prune:"` in `commands/workflow/`, `grep -i prune docs/capabilities.md`, Git built-ins `ls-files`, `status`, `--pathspec-from-file` | `bkit disk prune` (`disk.ts`) and `bkit skills prune` (`skills.ts`) remove caches and skills, not tracked run files | EXTEND | `plans.ts` gets the keep list and `pruneFeature` |
| The `prune` verb, its in-use check and its own commit | `.bkit/core/engine/commands/workflow/plans.ts` | Symbol overview of `plansCommand`, `grep -rn "pathspec-from-file" .bkit/core/engine/commands`, `grep -rn "workflowLock" .bkit/core/engine/commands` | `workflowLockLive`, `workflowLockFresh`, `parseWorktreeHolding` used as they are. `bkit ledgers commit` commits ledgers and log files by scope, not a list of deletions | EXTEND | New verb in `plansCommand`, on the existing lock and worktree lookups |
| Whether one issue is closed | `.bkit/core/engine/commands/workflow/tracker.ts` | Symbol overview of `tracker.ts`, bodies of `isTerminal`, `fetchIssue`, `readBlockers` | `fetchIssue` returns `terminal` but reads all comments too. `readBlockers` reads other issues' states | EXTEND | `issueClosed` reads the state only, judged by `isTerminal` |
| Finished ship run of a feature without an issue | `.bkit/core/engine/checks/before/repo.ts` | `grep -rn "fidShipped" .bkit/core/engine` | `fidShipped` does exactly this, and is not exported | EXTEND | Export it |
| Integration tests of `bkit plans prune` | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | `ls .bkit/core/engine/commands/workflow/plans*` and `*.integration.test.ts` | None: `plans.test.ts` is the unit file, and no `plans` integration file exists | NEW | Reason (a): no candidate. The project names integration tests `*.integration.test.ts` |

## Architecture & Component Changes

**Ledger rows:** None

### CLI engine

#### [MODIFY] `.bkit/core/engine/commands/workflow/plans.ts`

- Keep list, `pruneFeature` and the `prune` verb. No existing verb changes.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tracker.ts`

- `issueClosed`.

#### [MODIFY] `.bkit/core/engine/checks/before/repo.ts`

- `fidShipped` gets the word `export`.

#### [new] `.bkit/core/engine/commands/workflow/plans.integration.test.ts`

- **Reuse Check:** `Reuse Inventory` row "Integration tests of `bkit plans prune`", reason (a).

## Verification Plan

### Manual Verification

Owner-run, after the command has landed. Not part of this build.

- [ ] **Step 1:** Run `bkit plans prune --all --dry-run`, and show the owner the list.
- [ ] **Step 2:** After the owner's yes, run `bkit plans prune --all` on `dev`. The commit goes out with the next approved push.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: The prune command

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Prune one feature
  - **UPDATE:** `.bkit/core/engine/commands/workflow/plans.ts`: add `pruneFeature`. Given a checkout, a feature and its month, it deletes every file in the log folder that is in `HEAD`, has no staged or unstaged change and is not on the keep list, and returns the files and bytes (with a dry-run option that deletes nothing). The keep list is defined once, here. It never follows a symbolic link out of the log folder. It does not commit and does not check for a lock or a worktree, because #1382 calls it inside ship's close, which still holds both
  - **UPDATE:** `plansCommand` in `.bkit/core/engine/commands/workflow/plans.ts`: new verb `prune` with `--fid`, `--month` and `--dry-run`. It skips a feature with a held lock or an open worktree. It commits only its own deletions, as `docs(plans): …` with `bkit [skip ci]`, passes the paths through `--pathspec-from-file`, and never pushes
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate the command table with `pnpm cli:sync`
  - **READ:** `workflowLockLive` in `.bkit/core/engine/commands/workflow/locks.ts`: the held lock. Check `workflowLockFresh` too, as `worktrees.ts` does
  - **READ:** `resolveMonth` in `.bkit/core/engine/commands/workflow/locks.ts`: the month bucket
  - **READ:** `parseWorktreeHolding` in `.bkit/core/engine/commands/lib.ts`: the live-worktree lookup, main checkout included
  - **READ:** `FID_PATTERNS` in `.bkit/core/engine/commands/workflow/fids.ts`: the allowed `--fid` shape
  - **READ:** `docs/security.md`: § Input validation
  - **DONE WHEN:** one feature is pruned in one commit, and a second run makes no commit; a `--fid` that is not a slug exits 2 before any file is touched; `bkit stats` writes the same report before and after; `.bkit/core/engine/tools/cli-doc.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `the keep list holds the plan, design, step log, decision files and installed skills only` fails on a run log being kept or a decision file in a run subfolder being marked for deletion
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --fid deletes the run files of one feature in one commit` fails on the run files staying, no commit being made, or another staged file joining the commit
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --dry-run lists files and sizes and changes nothing` fails on no file count and size being listed, or a file or commit changing
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune never deletes an untracked or changed file` fails on an untracked, staged or edited file being deleted while the clean run files go
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune never follows a symbolic link out of the log folder` fails on a file outside the log folder being deleted, or the other run files staying
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune skips a feature with an open worktree or a held lock` fails on the feature's files being deleted or the skip reason not being listed
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `fids find, skills recommend and plans unreviewed answer the same after a prune` fails on any of the three answers changing, or nothing having been pruned

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Prune every finished feature
  - **UPDATE:** `plansCommand` in `.bkit/core/engine/commands/workflow/plans.ts`: `--all` goes through every log folder that still holds something to delete, and prunes it when its issue is closed. A feature without an issue is pruned only after a finished ship run. `--all` and `--fid` can be given together: the named feature then counts as finished. `--month` limits `--all` to that bucket. Neither `--all` nor `--fid` is a usage error
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tracker.ts`: add `issueClosed`, whether one issue is closed on GitHub, Linear and Jira, judged by the existing `isTerminal`
  - **UPDATE:** `fidShipped` in `.bkit/core/engine/checks/before/repo.ts`: export it, for features without an issue
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate the command table with `pnpm cli:sync`
  - **READ:** `trackerTarget` in `.bkit/core/engine/commands/workflow/tracker.ts`: which issue a FID names
  - **DEPENDS ON:** 1
  - **DONE WHEN:** open, unreadable and in-use features are untouched, and the output names each skipped one with its reason; a folder holding only files that stay causes no tracker call; with an unreadable issue the closed features are still pruned and the exit code is 80
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --all prunes closed issues only, and an issue-less feature only after a finished ship run` fails on an open or unshipped feature being pruned, a closed one staying, a named `--fid` not counting as finished, or the tracker being asked about a folder with nothing to delete
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --all skips what it could not check and exits 80` fails on an unreadable issue's feature being pruned, not listed, or the exit code being 0
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `issueClosed tells an open issue from a closed one on Linear and Jira` fails on an open issue reading as closed

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Update the docs and the installed copies
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: the `plans` section
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: which run files stay after an issue is finished
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: in § Key & References, how to read a linked run file that was pruned (`git log -1 --diff-filter=D --format=%H -- {path}`, then `git show {sha}^:{path}`)
  - **UPDATE:** `docs/testing.md`: in § Key test files, the new test file
  - **UPDATE:** `dist/cli.js`: rebuild `dist/` with `pnpm build`, and refresh the snapshots
  - **UPDATE:** `.bkit/version`: refresh the installed copies with `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `bkit check` passes, and a packed install prunes a finished feature on a throwaway repository; `pnpm bkit:text:ceiling check` passes, and if it needs a higher limit the build stops and reports the old and new counts
  - **TEST FIRST:** n/a — docs and generated files

<!-- bkit:task 3 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 4 start -->

- [x] **TASK 4:** `plans prune` runs while Git's index lock is held, or meets a folder it cannot remove, and leaves the files deleted, uncommitted and not restored
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:803` · **Round:** 1
  - **DONE WHEN:** when the run ends, every file it deleted is committed as deleted or back in place; if neither can be done, it exits with an error and prints the exact command that brings the files back. Nothing is deleted while the index lock is held. A failed commit restores the files. A file that cannot go back is named with the command (TASK 11 replaces the retries). The printed command brings back only missing files and never overwrites an edited file in the same folder. It still works when `HEAD` has moved. Before restoring, the run checks whether its commit landed. If it did, it reports the commit. A folder that cannot be removed does not undo or hide the deletion. `pruneFeature` still commits nothing, and never throws with files deleted that it does not put back, because #1382 calls it directly. The commit still holds only the run's own deletions, and other staged files stay staged. Tried for the choice of method: `git rm` with the pathspec file deletes nothing on a held lock (exit 128) and refuses an edited file (exit 1), and the commit after it holds only its paths. But it exits 0 when one folder is read-only and that file stays on disk, so its exit code cannot give the file count. It also stages the deletions, so another agent's plain `git commit` in the gap takes them along. Unlinking leaves the index alone, and `git -C {root} ls-files -z --deleted -- {folder} | git -C {root} checkout-index -z --stdin` then restored the files with the lock held and kept an edited sibling. `dist/` is rebuilt, and any help or doc sentence that no longer matches is updated.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune deletes nothing or restores everything while the index lock is held` fails on ` D` lines in `git status` after the run
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a failing commit restores the files even when the index lock is left behind` fails on the files staying deleted, with a fake `git` on `PATH` whose `commit` creates `.git/index.lock` and exits 1 (a hook that only exits 1 already restores today, so it cannot be the failing test)
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune prints the command that brings the files back when it cannot restore them` fails on no command in the output, or on the printed command not restoring the files or overwriting an edited one, with a fake `git` that refuses `commit` and every write-back command
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a folder that cannot be removed leaves no uncommitted deletion` fails on ` D` lines after the run, with a read-only parent folder (needs a non-root user or the run's `setpriv` prefix)
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune reports a commit that landed although git ended with an error` fails on exit 1 and `could not restore`, with a post-commit hook that kills its parent git

<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->

- [x] **TASK 5:** Ctrl-C or a shell time limit stops `plans prune --all` between two issue reads, or any prune during the commit hook, and the files stay deleted with nothing printed
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:1092` · **Round:** 1
  - **DONE WHEN:** every issue state is read before the first file is deleted, and the list of files to delete is taken again after the last read. The deletion and commit then run in one short stretch. The short stretch alone does not close the gap, because it includes the project's own pre-commit hook. SIGINT or SIGTERM in that stretch therefore also ends with the files committed or restored, and the output says which. `withCleanup` in `.bkit/core/engine/commands/ci/ci.ts:252` already does this for another command. SIGKILL or a power loss cannot be caught. TASK 6 covers what they leave. The lock and worktree check runs again for each feature right before its files are deleted, and a feature now in use is listed under `skipped` with its reason (manager-directed).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --all deletes no file before the last issue state is read` fails on a ` D` line that the fake `gh` records from `git status --porcelain` at the second issue read
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a stop during the commit hook leaves no uncommitted deletion` fails on ` D` lines after SIGINT to the CLI's process group, sent once a slow pre-commit hook has written its marker file
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --all skips a feature whose lock is taken while the issues are read` fails on the feature's run files being deleted after the fake `gh` takes its workflow lock during an issue read

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [x] **TASK 6:** After a stopped prune the next run answers `files: 0` with exit 0, or leaves the feature out, so nobody learns that its files are deleted and uncommitted
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:1078` · **Round:** 1
  - **DONE WHEN:** a run with `--fid`, `--all` or `--dry-run` that finds uncommitted deletions of `HEAD` files in a feature's log folder, staged or not, names each path in its output, with the command that brings them back. It never reports them as a plain `files: 0`. It neither commits nor restores them, because they may be someone else's. The new output field is described in the verb's `output` map.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --fid names leftover uncommitted deletions and does not commit them` fails on the deleted path missing from the JSON report
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --all names leftover uncommitted deletions of a feature with nothing else to delete` fails on the feature missing from the JSON report
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune names leftover uncommitted deletions` fails on a deleted, uncommitted run file missing from the output of `--fid` and of `--all`

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [x] **TASK 7:** Another run's uncommitted file at a pruned path is overwritten by the restore, or committed as part of the prune
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:724` · **Round:** 1
  - **DONE WHEN:** the restore writes only to paths that are still absent and names each path it left alone; the prune's commit holds deletions only
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a failed prune commit does not overwrite a file written after the deletion` fails on the file that a refusing pre-commit hook wrote to a deleted path holding the old committed content
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `the prune commit holds deletions only` fails on a file written to the first feature's deleted path, while the second issue is read, being in the commit as a modification

<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->

- [x] **TASK 8:** While another process holds Git's index lock, prune deletes the files and can neither commit nor restore them
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:800` · **Round:** 1
  - **DONE WHEN:** a held index lock deletes nothing or ends with every file back; each file comes back with the content it was listed with, not that of a newer or older commit (TASK 11 moves the file itself), and one path that is not free does not stop the others; if a file still cannot be restored, the error prints the exact command that brings it back
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune leaves every file in place while the index lock is held` fails on the run files being gone and uncommitted after the command exits

<!-- bkit:task 8 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 9 start -->

- [x] **TASK 9:** An interrupted `prune --all` leaves uncommitted deletions that another agent's commit can take in
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:1076` · **Round:** 1
  - **DONE WHEN:** `--all` reads every issue state before it deletes the first file, and the deletions and their commit follow in one stretch with no network call in between
  - **DEPENDS ON:** 5
  - **TEST FIRST:** n/a — the same defect as TASK 5, whose test `prune --all deletes no file before the last issue state is read` fails first and proves both

<!-- bkit:task 9 end -->
<!-- bkit:task 10 start -->

- [x] **TASK 10:** A run after a broken prune reports success and never names the leftover uncommitted deletions
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:777` · **Round:** 1
  - **DONE WHEN:** `--fid`, `--all` and `--dry-run` name each run file in the feature's log folder that is deleted but not committed, and do not commit it, because it may be someone else's
  - **DEPENDS ON:** 6
  - **TEST FIRST:** n/a — the same defect as TASK 6, whose test `prune names leftover uncommitted deletions` fails first and proves both

<!-- bkit:task 10 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Directed fix after the second landing review

<!-- bkit:task 11 start -->

- [x] **TASK 11:** Ctrl-C while prune puts files back leaves a file empty, and the prune says that "something else is there now"
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:815`
  - **READ:** `.bkit/core/engine/commands/ci/ci.ts`: `withCleanup`, which holds SIGINT and SIGTERM. The method is the manager's decision of 30 December 2026 (`Decision order` step 6), https://github.com/cbartens/bkit/issues/1383#issuecomment-8204996886
  - **UPDATE:** `.bkit/core/engine/commands/workflow/plans.ts`: in the `prune` verb and its helpers only, files are moved, not deleted and rewritten
  - **UPDATE:** `docs/testing.md`: the row of the integration test, if its sentence no longer matches
  - **UPDATE:** `dist/cli.js`: rebuild `dist/` with `pnpm build`
  - **DEPENDS ON:** 4, 5, 6, 7, 8
  - **DONE WHEN:**
    - Each file moves with `fs.renameSync` into a new folder `bkit-prune-…` inside the folder that `git rev-parse --absolute-git-dir` prints for the checkout. If the very first move fails, for example because that folder is on another disk, nothing has changed, and the run exits with an error that says so.
    - The commit is Git's own partial commit, as before: the project's hooks run, and the real index lock protects it. A commit that landed although Git reported an error is still recognised.
    - Commit landed: the folder is deleted. Commit failed, or a later feature failed before the commit: every file moves back with `fs.renameSync`, only to a path that is free. A file that cannot go back stays in the folder, and the error names it and the folder. The command that brings files back from Git is still printed with it.
    - The separate index, the retries, `notAsIn`, the scratch folder in the temporary directory and the per-commit `Listed` map are gone, unless something else needs one of them. `plans.ts` ends up clearly smaller, or the log says why not.
    - Unchanged: every issue is read first, the in-use check runs right before a feature's files move, the free-index check, SIGINT and SIGTERM wait for the end of the stretch, and leftover deletions are named with their command. `pruneFeature` still commits nothing and never leaves files moved after an error, because #1382 calls it directly.
    - A run that finds a `bkit-prune-…` folder of an earlier, killed run names that folder in one line and leaves it there.
    - No existing test loses its name or an assertion. Tests whose setup no longer reaches the code get another setup, and the log names each one.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a stop while the files are put back leaves every file complete` fails on a cut-off or empty file, or a status that is not clean, after SIGINT to the CLI's process group once the first of 400 files of 60 KB has come back
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a failed prune brings back a file with a tab in its name` fails on the file being named as left alone although it is back
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a failed prune leaves the status clean under core.autocrlf` fails on files shown as changed after a refused commit, with `core.autocrlf` set after the files were committed
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune changes nothing and says so when the first file cannot be moved` fails on no sentence that says nothing was changed, or a file being gone
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a file that cannot go back stays in the prune folder and is named with it` fails on the prune folder missing from the error, or the file missing from that folder
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune names the folder of an earlier killed run and leaves it` fails on a `bkit-prune-…` folder in the checkout's Git folder not being named, or being changed
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune prints the command that brings the files back when it cannot restore them` fails on no command in the output, now with the path itself blocked (a file where the log folder was) instead of a fake `git` that refuses to write; every assertion stays

<!-- bkit:task 11 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 2 findings

<!-- bkit:task 12 start -->

- [x] **TASK 12:** Closing the terminal or losing the SSH connection during `plans prune` leaves the files deleted and uncommitted, with nothing printed — accepted (assumed)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:1311` · **Round:** 2
  - **DONE WHEN:** SIGHUP during the moves or the commit ends as SIGINT and SIGTERM do: every moved file is committed as deleted or back in place, also when the output can no longer be written. If `CLEANUP_SIGNALS` changes, its other users (`ci.ts:336`, `tests-base.ts:1082` and `tests-base.ts:1492`) still clean up and end. `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a hang-up during the commit hook leaves no uncommitted deletion` fails on ` D` lines after SIGHUP to the CLI's process group, sent once a slow pre-commit hook has written its marker file

<!-- bkit:task 12 end -->
<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Directed fix after the third landing review

<!-- bkit:task 13 start -->

- [x] **TASK 13:** Text that another process adds to a run file during the prune is lost for good, with exit 0 and no message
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
<!-- bkit:group 6 end -->
