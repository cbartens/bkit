# Brief: group 3 — Landing review of the first group

Plan: Search Current Ledger Rows and Move Plan and Ship Readers (#793) Implementation Plan

## Why and what

### Context

**Workstreams:** WS-9 of [the parent design](https://github.com/cbartens/bkit/blob/dev/docs/plans/202611/546-knowledge-store-ledger-design.md), re-scoped by issue #793 to the four current ledgers. The design makes WS-9 wait for WS-2, WS-4, WS-6 and WS-7. The owner's split of 2026-12-17 removed that order, so this plan needs no other workstream first.

A ledger is an append-only JSONL file of project records: `docs/knowledge.jsonl`, `docs/decisions.jsonl`, `docs/deferrals.jsonl` and `docs/failures.jsonl`. A later row with the same `key` replaces an earlier one, and the newest is the key's current row.

Today the readers have three faults:

- **No search command:** `bkit ledgers query` filters by key and status only. `bkit context ledger-scan` searches by words, but only writes to a file, and it reads raw lines, so replaced versions of a row fill its list.
- **Whole ledgers for reviewers:** `/bkit-plan` Step 5 saves every active knowledge and decision row. For the #1156 run that was 304,583 and 1,475,162 bytes.
- **Missed deferrals:** the same run got `None.` in `related-deferrals.md` while three open rows named its issue. Its search words were six compound words (`finding-results verdict update-results apply-review review-findings steps-finish`), and a row must hold two of them.

The plan adds one word search inside `queryLedger`, gives it to `bkit ledgers query --terms` and `bkit context ledger-scan`, and moves the four plan files to it. `ship-pending-items.md` already goes through `ledger-scan`, so it moves with no edit to `/bkit-ship`.

**Measurements (2026-12-30, Node 24.22.2, this repository):**

<!-- prettier-ignore -->
| Ledger | Lines | Keys | Read, fold, serialise and scan (median of 15) |
| --- | --- | --- | --- |
| knowledge | 185 | 183 | 7.4 ms |
| decisions | 1,241 | 1,227 | 23.6 ms |
| deferrals | 1,049 | 1,039 | 20.6 ms |
| failures | 465 | 424 | 8.0 ms |
| All four | 2,940 | 2,873 | 59.5 ms |

A whole CLI call takes 340 to 390 ms, of which about 190 ms is Node starting. **No index is needed.** The result is recorded in `793-no-search-index-measured`.

I also replayed the recorded search words of 43 December plan runs on today's ledgers:

- Scanning current rows only drops 20 matching lines (18 keys) the files hold today: 13 whose words sit only in an older version of the key, and 7 through tie order.
- Matching every version of a key and writing its current row drops 0 of 1,359 keys, before and after the 50 KB cut. This count includes a search by each run's feature id, as ship does.
- Word matches alone leave `related-knowledge.md` empty for 22 of the 43 plans.
- A median of 27 open deferrals, and at most 54, name a plan's issue, or name in `references` or `remediation` a file its tasks change or a folder above it. As one-line entries they take at most 14 KB, so none of the 43 plans exceeds the 200-line or 50 KB budget.
- Matching a changed file's name anywhere in the row text would list a median of 109, and 4 of the 43 plans would exceed that budget.

**Related Issues:**

- #793 — Search current ledger rows by keyword and move plan and ship readers (open) — https://github.com/cbartens/bkit/issues/793
- #546 — Feature: Knowledge store ledger upgrade bkit brain (open) — https://github.com/cbartens/bkit/issues/546
- #791 — Load only the ledger rows that touch the task's files (open) — https://github.com/cbartens/bkit/issues/791
- #794 — Add an optional qmd template for search by meaning over brain rows (open) — https://github.com/cbartens/bkit/issues/794
- #795 — Merge the four ledgers into docs/brain.jsonl with a migration (open) — https://github.com/cbartens/bkit/issues/795
- #849 — Keep local dev synchronized after workflow close (open) — https://github.com/cbartens/bkit/issues/849
- #1024 — Ledger query: filter the knowledge ledger, do not print it all (closed) — https://github.com/cbartens/bkit/issues/1024
- #1147 — Manage: v7 milestone (open) — https://github.com/cbartens/bkit/issues/1147
- #1156 — Update step: engine judges whether each review finding was applied (open) — https://github.com/cbartens/bkit/issues/1156
- #1180 — Rules: one decision order for all agents, Project Goals break ties (closed) — https://github.com/cbartens/bkit/issues/1180
- #1372 — Feature: Decide when each workflow searches for related context (open) — https://github.com/cbartens/bkit/issues/1372
- #1374 — Put a failed run's handover into the next run's input file (open) — https://github.com/cbartens/bkit/issues/1374
- #1379 — Make .agents/context.md the list of every context source (open) — https://github.com/cbartens/bkit/issues/1379
- #1380 — Add a context research agent that runs every context search (open) — https://github.com/cbartens/bkit/issues/1380
- #1381 — Run context research in design, plan, build and debug (open) — https://github.com/cbartens/bkit/issues/1381

---

### Narrative

Keyword search over the current rows of the four ledgers, with no runtime beyond Node. The plan and ship related-context readers use it, so reviewers get the rows that match the work, not whole ledgers.

### Success Criteria

1. One command searches the current rows of any of the four ledgers by words, filtered by kind, and returns the strongest matches with a notice when it cut the list.
2. `related-knowledge.md` and `related-decisions.md` hold only the rows that match the plan's query, not every active row, and each says when it was cut.
3. `related-deferrals.md`, `related-failures.md` and `ship-pending-items.md` are written through the same search and still contain every row they contain today.
4. Open deferrals on the surfaces the plan touches, or naming its issue, reach `related-deferrals.md`. The [#1156 — Update step: engine judges whether each review finding was applied](https://github.com/cbartens/bkit/issues/1156) plan run got `None.` while three such rows were open (`883-oos-update-steps-applied-check`, `1156-oos-build-fix-loop-update-check`, `1156-oos-owner-answer-rounds-engine-verdict`); a test on a fixture ledger covers it (deferral `1156-oos-fetch-context-deferrals-fold-incomplete`).
5. Search time on this repo's ledgers (about 2,300 keys) is measured and recorded, with whether an index is needed. Needs no runtime beyond Node.

### Out of Scope

The issue has no `Out of Scope` section. The first three rows are its `Constraints and non-goals`, word for word.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Reads the four current ledgers. No merged file. | `Exempt`: the issue searches the ledgers as they are. Row `793-oos-one-merged-ledger-file`. | [#795 — Merge the four ledgers into docs/brain.jsonl with a migration](https://github.com/cbartens/bkit/issues/795) |
| No search by meaning. | `Exempt`: keyword search meets the outcome. Row `793-oos-search-by-meaning`. | [#794 — Add an optional qmd template for search by meaning over brain rows](https://github.com/cbartens/bkit/issues/794) |
| No binary database in git. Any index is built locally from the JSONL and gitignored. | `Exempt`: the measurement shows no index is needed. Row `546-fts5-until-measured-ranking-gap`. | A later issue, once a recorded lookup shows a ranking gap |
| The `related-decisions.md` that `/bkit-design` saves | `Exempt`: the criteria name the plan's query and the plan and ship files. Design has no search words at that step. Row `793-oos-design-related-decisions-reader`. | [#1381 — Run context research in design, plan, build and debug](https://github.com/cbartens/bkit/issues/1381), which replaces the file |
| The ship sweep's read of the whole deferrals ledger (#793 § Open questions) | `Exempt`: no success criterion covers it, and Q3 assumes it stays out. If the owner picks Q3 option B or C, it joins the plan. Row `793-oos-ship-sweep-reads-whole-deferrals`. | A follow-up issue, filed once Q3 is answered |

## Where it fits

- Group 1: Word search over current ledger rows, and its plan and ship readers — done
  - TASK 1: Add a word search to the shared ledger read — done
  - TASK 2: Give `bkit ledgers query` the search words — done
  - TASK 3: Move `bkit context ledger-scan` to the shared search, and add the rows that name the plan's issue or files — done
  - TASK 4: Write the four related files in Step 4 of `/bkit-plan` — done
  - TASK 5: Bring the docs and the generated copies in line, and try the packed package — done
- Group 2: Challenge round 1 findings — done
  - TASK 6: A plan for an issue misses the open deferrals that name it as `ISSUE-N` or by its URL, so reviewers never see work already deferred to that issue — done
  - TASK 7: A plan that changes a file misses the open deferrals that name it as `file#symbol`, so known open problems in that file stay hidden from reviewers — done
- Group 3: Landing review of the first group — this group
  - TASK 8: Count every row given so far in the search notice, and pin the link forms, the listed row the 50 KB cut drops, and the best-version rank — open

### Skills to read

None.

## The work

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Count every row given so far in the search notice, and pin the link forms, the listed row the 50 KB cut drops, and the best-version rank
      **Source:** the manager's landing review of `012f15e77..b51f0dc87` (one MEDIUM, two LOW). TASK 6 already lists link-only issue references, so this task adds only their missing cases.
  - **UPDATE:** `query` in `.bkit/core/engine/commands/workflow/ledgers.ts`: the `notice` of `bkit ledgers query --terms` counts the rows of this page and of every page before it
  - **UPDATE:** `.bkit/core/engine/commands/workflow/context.test.ts`: add the first two pinning tests below
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.test.ts`: add the third pinning test below
  - **DONE WHEN:** page 2 of a search says how many rows all pages so far gave, page 1 and the last page read as before, and `dist/` is rebuilt. Three new tests also pass. They pin behaviour that already works, so they cannot fail first and are not in `TEST FIRST`: the code step writes them, and shows that each fails while the line it protects is broken for a moment, then restores that line:
    - `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --plan reads an issue link with text after the number`: `/issues/1156#issuecomment-1` and `/issues/1156/` are listed, `/issues/11560` is not
    - `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --plan lists a word match that names the issue when the 50 KB cut drops it`: the row is listed once, below the cut notice
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `ranks a key by its best version, not its current one`: a strong old version under a weaker new one still ranks above a key with a middling match
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `query --terms counts the rows of earlier pages in the notice of a later page` fails on page 2 of three saying `kept 20 of 48` where 40 rows were given

<!-- bkit:task 8 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Search command for agents | `.bkit/core/engine/commands/workflow/ledgers.ts` | `grep -n "query: {"`; `.bkit/core/.bkit/cli.md` verb tables | `bkit ledgers query` — covers ledger, key, status, brief and paging, missing words | EXTEND | One flag, one output key and a page size of 40 for a search |
| Rows naming an issue or files | `.bkit/core/engine/commands/workflow/ledgers.ts` | `grep -n "fidIssue\|namesFeature\|namedPaths\|featureDeferrals\|briefRow"`; `parsePlanBlocks` references | `namesFeature` — the issue match; `issueIdOf` (`fids.ts`) — the issue id for every tracker, where `fidIssue` reads a leading number only; `namedPaths` and `within` — the paths a row names, and the match with a file or a folder above it; `briefRow` — the one-line form; `parsePlanBlocks` — the task files; `featureDeferrals` — deferrals only, and closed rows too | EXTEND | One function beside `featureDeferrals` joins these helpers, and changes none of them |

### Architecture entries

#### [MODIFY] `.bkit/core/engine/commands/workflow/ledgers.ts`

- **Existence Check:** the file exists, with `ledgersCommand`, `query`, `featureDeferrals`, `namesFeature` and `briefRow`.
- `ledgers query` gains `--terms`. The page size defaults to `SEARCH_KEEP` for a search and stays 200 otherwise. The words join the cursor's filter id. `notice` is set when rows remain. A `--terms` with no word exits 2.
- New exported `rowsNamingPlan(rows, {fid, files})` beside `featureDeferrals`. It returns the open rows (`OPEN`, `TRIAGED` or `ACTIVE`, with the kind's default for a row without one) that match in one of two ways:
  - **Issue:** `key` or a `references` entry names the feature or its issue. The issue id comes from `issueIdOf(fid, "any")`, and `namesFeature` compares lower-cased text, so `eng-123-slug` finds `ENG-123`.
  - **Files:** a path from `namedPaths` is one of `files`, or a folder above one, by `within`. A trailing `/` is cut from the path first, because `within` does not match `docs/`.
- Order of the list: issue rows, then exact file, then nearer folder, then farther folder, then newest.
- `ledgers.ts` does not import `context.ts`, `steps.ts` or `tests.ts`. The new import runs from `context.ts` to `ledgers.ts` only; the reverse closes a cycle that crashes every `bkit` command at startup.

## Deviations

What the owner decided, in the words the manager has on record:

- 29 December 2026, 21:26 UTC: "Q18 A" (https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870): pushes of this branch run the short checks, through four added lines in `.husky/pre-push` that are already on the branch. Do not change that file and do not remove the lines. I remove them before the code lands. A reviewer who flags them: answer with that link.
- 30 December 2026, 03:09 UTC: "Q39 A, Q40 A, Q41 A" (https://github.com/cbartens/bkit/issues/793#issuecomment-8208168636). Q39 A accepts the plan and its five protected edits, exactly as its `Sensitive-file changes` lists them, and leaves the ship read of the deferrals ledger to a follow-up issue. Q40 A: a search matches every version of a row and returns only the current one. Q41 A: the reviewers' knowledge file also lists the lessons that name a file the plan changes. The plan file on this branch already holds these answers.

If the workflow stops for a plan review or for these protected edits, do not record an answer yourself. Push the branch, post an issue comment that names everything in the plan or its protected files that the lines above do not cover (or `nothing`), and end your turn. I record the owner's answer on the branch from the owner's computer and send you the commit. You fetch it, merge it with `--ff-only`, read it with `bkit decisions answers` and go on.

Limits:

- The history of this branch also holds the plan run, merged as an ancestor. It changed no file. Ignore it.
- The plan was written on commit 703c1a6c3, and this branch is newer. Check in the plan-currency step where each function, test and sentence now is, above all Steps 4 and 5 of `bkit-plan.md`, and name every difference that changes a task.
- The word limit for workflows only goes down in this build, by the repo's own `lower` action. If any limit would have to go up, stop and report the exact old and new counts and the added sentences. Raise nothing yourself.
- Do not change the ship read of `docs/deferrals.jsonl`: that is the follow-up issue. File no issue yourself.
- Overlap: #1374 and #849 change other lines of `bkit-plan.md`, and #1374 raises the workflow word limit. #1376 changes `.bkit/instructions.md`. Another chat on the owner's computer is editing the six workflow files right now. Change only the lines your tasks need.
- Never write the name or the checkout path of a project that uses bkit into a tracked file or a comment: write `a consumer`.
- The plan's last manual step, a comparison in the next real `/bkit-plan` run, is mine: record it as "not run" with that reason.

Allowed files: those in the plan's tasks, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. An existing test that an approved edit breaks may follow it, if every assertion that does not state the old behaviour stays: name it in your next comment and go on. Anything else: stop and report the file, the exact change and the reason.

This machine runs as root, which breaks 16 permission tests. Put this prefix in front of test and gate commands, never in front of `git`: `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Four more integration tests fail here because of the machine (https://github.com/cbartens/bkit/issues/1399): two in `machine-lock.integration.test.ts` and two direnv tests in `husky-pre-push.integration.test.ts`. For the two direnv tests you may take the finished repair: the change to `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` alone (`pathWithoutDirenv`) from commit e0160ae760f6f5619dbaf9967d5e85b6394d3eea on `feat/1399-cloud-code-push`, as its own commit with a `directed-fix` row. The owner approved that edit with "Q20 A" (https://github.com/cbartens/bkit/issues/1399#issuecomment-8201310371). Take it only when one of your gates reaches that file. Never take the `rm` stand-in off PATH. If a group or holistic gate is red only through those four, start no repair round: commit, push, name the tests in a comment and stop. I repeat that gate on the owner's computer. That is one reason why you stop before the full test run.

Pushing:

- Push after the plan step is settled and after each passed task group: `git push origin feat/793-search-ledger-rows`, alone in its command. No timestamp or other command in the same call: a plus sign after the push text matches the pattern that blocks force pushes. Push only that branch. The bkit guard holds the first push once: repeat it unchanged.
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
- Whenever you stop, for any reason, first post an issue comment on #793 that says why. I see your issue comments, but not that your session went idle. At the end its title is "Cloud build handed to the owner's computer", with the pushed SHA.

Keep a short list for #1293 as you go and put it in the last comment: the time at each workflow step, how long each push took, each agent you started and whether its report came back in the same turn, every refusal, and every step that did not fit a branch cut from local `dev`.

Later message from the manager:

- Your comparison is right: the plan is unchanged since the owner accepted it, and the five protected edits are the approved ones.
- Deleting `keeps a literal tab inside a matching JSONL line intact` is part of the accepted plan. Name it in your summary with the test that replaces it.
- Do not rebase, as you say. Local `dev` has moved, and commit `6e7cc5c21` there lowered the word limit of the workflows from 59159 to 59147. Work with the numbers of your branch: `lower` runs again at the landing.
- Q40 A: search every version of a row, and return only its current version. Q41 A: list lessons that name the plan's files, one line each.
- If your gate reaches `husky-pre-push.integration.test.ts` and only its two direnv tests fail with exit code 127, do not repair anything: that is this machine (#1399). Report it.
- Push after the code step passes its group check, and again before every stop. Stop before Step 12.

---

The manager's later message, 30 December 2026 (landing review of `012f15e77..b51f0dc87`), in short: take the review's findings as ONE more small task (tests first) before the next challenge round. Change nothing in `namesFeature`, because `ledgers triage` uses it too. "No other file, no higher word limit, no protected edit beyond Q39 A."
