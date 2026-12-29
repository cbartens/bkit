# Brief: group 1 — The prune command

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

- Group 1: The prune command — this group
  - TASK 1: Prune one feature — open
  - TASK 2: Prune every finished feature — open
  - TASK 3: Update the docs and the installed copies — open

### Skills to read

- `.agents/skills/node/SKILL.md`
  - `.agents/skills/node/rules/typescript.md`
  - `.agents/skills/node/rules/graceful-shutdown.md`
  - `.agents/skills/node/rules/error-handling.md`
  - `.agents/skills/node/rules/flaky-tests.md`
  - `.agents/skills/node/rules/stuck-processes-and-tests.md`
  - `.agents/skills/node/rules/profiling.md`
  - `.agents/skills/node/rules/performance.md`
  - `.agents/skills/node/rules/streams.md`
  - `.agents/skills/node/rules/caching.md`
  - `.agents/skills/node/rules/async-patterns.md`
  - `.agents/skills/node/rules/modules.md`
  - `.agents/skills/node/rules/testing.md`
  - `.agents/skills/node/rules/node-modules-exploration.md`
  - `.agents/skills/node/rules/logging.md`
  - `.agents/skills/node/rules/environment.md`
- `.agents/skills/vitest/SKILL.md`
  - `.agents/skills/vitest/references/core-config.md`
  - `.agents/skills/vitest/references/core-cli.md`
  - `.agents/skills/vitest/references/core-test-api.md`
  - `.agents/skills/vitest/references/core-describe.md`
  - `.agents/skills/vitest/references/core-expect.md`
  - `.agents/skills/vitest/references/core-hooks.md`
  - `.agents/skills/vitest/references/features-mocking.md`
  - `.agents/skills/vitest/references/features-snapshots.md`
  - `.agents/skills/vitest/references/features-coverage.md`
  - `.agents/skills/vitest/references/features-context.md`
  - `.agents/skills/vitest/references/features-concurrency.md`
  - `.agents/skills/vitest/references/features-filtering.md`
  - `.agents/skills/vitest/references/features-test-tags.md`
  - `.agents/skills/vitest/references/features-reporters.md`
  - `.agents/skills/vitest/references/features-benchmarking.md`
  - `.agents/skills/vitest/references/advanced-vi.md`
  - `.agents/skills/vitest/references/advanced-environments.md`
  - `.agents/skills/vitest/references/advanced-type-testing.md`
  - `.agents/skills/vitest/references/advanced-projects.md`
- `.agents/skills/test-driven-development/SKILL.md`
- `.agents/skills/verification-before-completion/SKILL.md`

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Prune one feature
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

- [ ] **TASK 2:** Prune every finished feature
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

- [ ] **TASK 3:** Update the docs and the installed copies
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

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Keep list and pruning one feature's log folder | `.bkit/core/engine/commands/workflow/plans.ts` | `grep -rn "pruneFeature\|plans prune" .bkit/core/engine scripts`, `grep "prune:"` in `commands/workflow/`, `grep -i prune docs/capabilities.md`, Git built-ins `ls-files`, `status`, `--pathspec-from-file` | `bkit disk prune` (`disk.ts`) and `bkit skills prune` (`skills.ts`) remove caches and skills, not tracked run files | EXTEND | `plans.ts` gets the keep list and `pruneFeature` |
| The `prune` verb, its in-use check and its own commit | `.bkit/core/engine/commands/workflow/plans.ts` | Symbol overview of `plansCommand`, `grep -rn "pathspec-from-file" .bkit/core/engine/commands`, `grep -rn "workflowLock" .bkit/core/engine/commands` | `workflowLockLive`, `workflowLockFresh`, `parseWorktreeHolding` used as they are. `bkit ledgers commit` commits ledgers and log files by scope, not a list of deletions | EXTEND | New verb in `plansCommand`, on the existing lock and worktree lookups |
| Finished ship run of a feature without an issue | `.bkit/core/engine/checks/before/repo.ts` | `grep -rn "fidShipped" .bkit/core/engine` | `fidShipped` does exactly this, and is not exported | EXTEND | Export it |

Reuse Inventory rows left out: 1; Architecture entries left out: 3 — read them in docs/plans/202612/1383-plans-prune-plan.md § Reuse Inventory and § Architecture & Component Changes.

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
