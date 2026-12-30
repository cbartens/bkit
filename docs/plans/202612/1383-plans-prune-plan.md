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

- [x] **TASK 12:** Closing the terminal or losing the SSH connection during `plans prune` leaves the files deleted and uncommitted, with nothing printed — accepted by owner
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:1311` · **Round:** 2
  - **DONE WHEN:** SIGHUP during the moves or the commit ends as SIGINT and SIGTERM do: every moved file is committed as deleted or back in place, also when the output can no longer be written. If `CLEANUP_SIGNALS` changes, its other users (`ci.ts:336`, `tests-base.ts:1082` and `tests-base.ts:1492`) still clean up and end. `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a hang-up during the commit hook leaves no uncommitted deletion` fails on ` D` lines after SIGHUP to the CLI's process group, sent once a slow pre-commit hook has written its marker file
  - **TEST EXCEPTION:**
    - `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a hang-up during the commit hook leaves no uncommitted deletion` — Git keeps every file, and the next prune names the missing files and the command that restores them. (owner, 2026-12-30)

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
