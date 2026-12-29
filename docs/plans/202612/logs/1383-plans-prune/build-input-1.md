## Session Prompt — this run's, newer than everything below

/bkit-build #1383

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
