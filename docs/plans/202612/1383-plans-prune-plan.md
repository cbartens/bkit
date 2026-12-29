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
