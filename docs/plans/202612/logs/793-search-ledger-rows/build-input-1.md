## Session Prompt — this run's, newer than everything below

/bkit-build #793 publish=false

## Issue description — oldest

### Problem

An agent that needs a row not tied to the files it touches can only grep the ledgers for words it guesses. A miss costs a whole-file read, and a hit depends on the agent's wording matching the row's.

The plan and ship workflows hand reviewers related-context files built from whole or word-matched ledgers:

- `.bkit/core/workflows/bkit-plan.md:373-374` writes every active knowledge row to `related-knowledge.md` and every active decision row to `related-decisions.md`, up to 500 each. The second file was added by [#1180 — Rules: one decision order for all agents, Project Goals break ties](https://github.com/cbartens/bkit/issues/1180).
- `.bkit/core/workflows/bkit-plan.md:334-337` writes `related-deferrals.md` and `related-failures.md`, and `.bkit/core/workflows/bkit-ship.md:592` writes `ship-pending-items.md`, each with `bkit context ledger-scan`.

### Outcome

Keyword search over the current rows of the four ledgers, with no runtime beyond Node. The plan and ship related-context readers use it, so reviewers get the rows that match the work, not whole ledgers.

This is the search half of "retrieve relevant records" in the v7 outcome on [#1147 — Manage: v7 milestone](https://github.com/cbartens/bkit/issues/1147).

**Could be done later:** no. It is the core of the v7 outcome "retrieve relevant records".

### Success criteria

- One command searches the current rows of any of the four ledgers by words, filtered by kind, and returns the strongest matches with a notice when it cut the list.
- `related-knowledge.md` and `related-decisions.md` hold only the rows that match the plan's query, not every active row, and each says when it was cut.
- `related-deferrals.md`, `related-failures.md` and `ship-pending-items.md` are written through the same search and still contain every row they contain today.
- Open deferrals on the surfaces the plan touches, or naming its issue, reach `related-deferrals.md`. The [#1156 — Update step: engine judges whether each review finding was applied](https://github.com/cbartens/bkit/issues/1156) plan run got `None.` while three such rows were open (`883-oos-update-steps-applied-check`, `1156-oos-build-fix-loop-update-check`, `1156-oos-owner-answer-rounds-engine-verdict`); a test on a fixture ledger covers it (deferral `1156-oos-fetch-context-deferrals-fold-incomplete`).
- Search time on this repo's ledgers (about 2,300 keys) is measured and recorded, with whether an index is needed.
- Needs no runtime beyond Node.

### Constraints and non-goals

- Reads the four current ledgers. No merged file. [#795 — Merge the four ledgers into docs/brain.jsonl with a migration](https://github.com/cbartens/bkit/issues/795) later points this search at `docs/brain.jsonl`.
- No search by meaning. That is [#794 — Add an optional qmd template for search by meaning over brain rows](https://github.com/cbartens/bkit/issues/794).
- No binary database in git. Any index is built locally from the JSONL and gitignored.

### Decisions already made

- `docs/decisions.jsonl` key `546-brain-design-15`: keyword search is the existing `ledgerScan` over the current rows with a kind filter, no index. FTS5 comes back only if a recorded lookup shows a ranking gap.
- `docs/decisions.jsonl` key `546-brain-design-16`: each single-kind reader reads through a kind filter, with the kinds it read before.
- `docs/decisions.jsonl` key `546-jsonl-ledgers-stay-the-store-memory-tools-index-only`.
- Owner, 2026-12-17: [#546 — Feature: Knowledge store ledger upgrade bkit brain](https://github.com/cbartens/bkit/issues/546) is split into children that are planned and built separately. This one builds on the four current ledgers, ahead of the merge. All children stay in v7.

### Open questions

- Is `ledgerScan` still fast and good enough at about 2,300 keys? The no-index choice was justified at about 650 entries (design lines 94 and 467). Re-measure before planning.
- Where does the word filter live? Suggested: `--terms=` on `bkit ledgers query`, the filter #1024 left undone, so one read command covers both file and word filters.
- Should the deferred sweep (`bkit-ship-deferred-sweep`) get only the deferrals that match the run? Raised in the [2026-11-21 comment on #546](https://github.com/cbartens/bkit/issues/546#issuecomment-7056437174); check what it reads on `dev` first.

### References

**Parent design:** [546-knowledge-store-ledger-design.md](https://github.com/cbartens/bkit/blob/dev/docs/plans/202611/546-knowledge-store-ledger-design.md)

**Workstreams:** WS-9

This issue takes the search and the search-based readers from that workstream, on the four ledgers in place of `bkit brain search`.

#### Plan tasks this re-plans

Tasks 17–18 of [the 2026-11-08 plan](https://github.com/cbartens/bkit/blob/dev/docs/plans/202611/546-knowledge-store-ledger-plan.md), plus this issue's share of Tasks 27–28 (docs, host mirrors, fresh-consumer dogfood). That plan is source material, not a build target. Points in it that are out of date for this issue (from the [17 December review](https://github.com/cbartens/bkit/issues/546#issuecomment-7787852336)):

- The plan is anchored at `71951f2f` (bkit 6.0.0), 850 commits behind `dev`, and was written for `bkit brain search` over the merged file.
- Task 18 covers only deferrals and failures. It must also cover `related-decisions.md` (added by #1180) and `related-knowledge.md`, whose writer neither the design nor the plan names ([2026-11-16 cross-check](https://github.com/cbartens/bkit/issues/546#issuecomment-6905293522)).
- The line numbers moved. The design cites `bkit-plan.md:293-294` and `bkit-ship.md:481`; on `dev` on 17 December 2026 they are `bkit-plan.md:334-337` and `:373-374`, and `bkit-ship.md:592`.
- The search choice rests on about 650 entries; the ledgers now hold about 2,300 keys.

#### Other references

- [#1024 — Ledger query: filter the knowledge ledger, do not print it all](https://github.com/cbartens/bkit/issues/1024)
- `docs/plans/202611/546-knowledge-store-ledger-design.md` § WS-9, § Reuse & Prior Art
- `ledgerScan` in `.bkit/core/engine/commands/workflow/context.ts`

## Issue comment — posted 2026-11-01T07:42:22.000Z

Body and title rewritten to match the design: `bkit brain search` feeds the current rows to the existing `ledgerScan`, with no FTS5 index (spike C6; FTS5 is recorded as a deferral until a lookup shows a ranking gap). This issue is plan P-3 (WS-9), blocked by #795 — Merge the four docs/ ledgers into docs/brain.jsonl with a migration (https://github.com/cbartens/bkit/issues/795) and #791 — bkit brain context: load only the rows that touch the task's files (https://github.com/cbartens/bkit/issues/791).

## Issue comment — posted 2026-11-03T07:25:06.000Z

Owner decision: consolidate execution into one `bkit-build #546` under [#546 — Knowledge store ledger upgrade](https://github.com/cbartens/bkit/issues/546), following the [final implementation plan](https://github.com/cbartens/bkit/blob/dev/docs/plans/202611/546-knowledge-store-ledger-plan.md).

Node-only keyword search and the plan/ship reader updates are covered by Tasks 17–18.

Closing this issue as **not planned as a separate issue**, not as completed or dropped scope. Do not start a separate plan/build for this child; implementation, verification and shipping are tracked on the parent. This supersedes earlier instructions to execute separate child plans.

## Issue comment — posted 2026-11-24T07:35:07.000Z

2026-11-24 · Tracker organisation

Filed [#793 — bkit brain search: keyword search over the current brain rows](https://github.com/cbartens/bkit/issues/793) as a **Task** under [#546 — Feature: Knowledge store ledger upgrade bkit brain](https://github.com/cbartens/bkit/issues/546) in [Future Releases](https://github.com/cbartens/bkit/milestone/17).

Status: Done · Priority: Medium · Size: S.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-24T23:36:37.000Z

2026-11-25 · Aligned this description with the well-defined change headings in [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080). The original evidence and discussion remain available here.

<!-- bkit-guide-form-alignment-20261125 -->

## Issue comment — posted 2026-12-16T23:20:16.000Z

17 December 2026 · Previous description, kept for reference

The description below was replaced on 17 December 2026. Where it disagrees with the current description, the current description wins.

````markdown
### Narrative

#### Problem

An agent that needs a decision or gotcha not tied to the files it touches can only grep the ledgers for words it guesses. A miss costs a whole-file read, and a hit depends on the agent's wording matching the row's.

### Success Criteria

#### Deliverable

This issue is plan P-3 of the parent design.

`bkit brain search "<text>" [--kind=…] [--all] [--json]` passes the current fold winners (all rows with `--all`) to the existing `ledgerScan` in `context.ts` unchanged, which returns the strongest 40 with its truncation notice. Each returned key is written to the recall log. The plan and ship lookups at `bkit-plan.md:293-294` and `bkit-ship.md:481` switch to `bkit brain search "<terms>" --kind=deferral` / `--kind=failure`, and each returns the rows it returned before the merge.

There is no index. The design dropped the FTS5 index (spike C6): `ledgerScan` over the folded rows is fast enough at today's size, and an index adds a rebuild trigger and a gitignored file to keep right. FTS5 comes back only if a recorded lookup shows a ranking gap; WS-6 records that as a deferral with the spike notes.

**Parent design:** [546-knowledge-store-ledger-design.md](https://github.com/cbartens/bkit/blob/dev/docs/plans/202611/546-knowledge-store-ledger-design.md)

**Workstreams:** WS-9

### Settled at design

- No index, so the earlier questions on index location and tokenizer no longer apply.
- `bkit brain context` does not fall back to search; its output names `bkit brain search` for the keys it dropped.

###### bkit:blocked-by start
- #795
- #791
###### bkit:blocked-by end

### References

- #546 — Knowledge store ledger upgrade — https://github.com/cbartens/bkit/issues/546
- #795 — Merge the four docs/ ledgers into docs/brain.jsonl with a migration — https://github.com/cbartens/bkit/issues/795
- #791 — bkit brain context: load only the rows that touch the task's files — https://github.com/cbartens/bkit/issues/791
- `docs/plans/202611/546-knowledge-store-ledger-design.md` § Suggested Plans
- `docs/decisions.jsonl` key `546-jsonl-ledgers-stay-the-store-memory-tools-index-only`

### Derived Test Matrix

No separate test matrix was recorded in this issue.

### Tasks

bkit brain search: keyword search over the current brain rows.
````

## Issue comment — posted 2026-12-16T23:26:31.000Z

17 December 2026 · Reopened and re-scoped

Reopened under the owner's decision of 2026-12-17 to split [#546 — Feature: Knowledge store ledger upgrade bkit brain](https://github.com/cbartens/bkit/issues/546) into children that are planned and built separately.

- **What was wrong before:** this issue was closed on 2026-11-03 because its scope was folded into one build of #546, and the board showed it as Done. "Done" meant closed-as-folded. Nothing here had been built.
- **Title:** was "bkit brain search: keyword search over the current brain rows", now "Search current ledger rows by keyword and move plan and ship readers".
- **Scope:** keyword search now runs over the four current ledgers, ahead of the merge. The readers it moves now include `related-knowledge.md` and `related-decisions.md` (added by [#1180 — Rules: one decision order for all agents, Project Goals break ties](https://github.com/cbartens/bkit/issues/1180)) as well as deferrals and failures. It re-plans Tasks 17–18 of the 2026-11-08 plan.
- **Order:** no longer blocked by [#795 — Merge the four ledgers into docs/brain.jsonl with a migration](https://github.com/cbartens/bkit/issues/795) or [#791 — Load only the ledger rows that touch the task's files](https://github.com/cbartens/bkit/issues/791). It now blocks #795.
- **Board:** Backlog, Priority High. Size raised from S to M for the two extra readers. Label `next:plan`, milestone v7.
- **Could be done later:** no.

The previous description is kept in [the comment above](https://github.com/cbartens/bkit/issues/793#issuecomment-7789022070).

## Issue comment — posted 2026-12-21T05:08:17.000Z

Ledger check, 2026-12-21: a sweep of every open deferral and failure found one row that this issue covers. It now points at this issue with status `TRIAGED` (local `dev` commit 3e752d2a8, not pushed yet). Close it in the change that lands this issue.

**Proposed additions to this issue's scope** (not yet in the issue text)

- `1156-oos-fetch-context-deferrals-fold-incomplete` (`docs/deferrals.jsonl`, MEDIUM): Add a case: open deferrals on the same surfaces or naming the issue must reach `related-deferrals.md` (the [#1156 — Update step: engine judges whether each review finding was applied](https://github.com/cbartens/bkit/issues/1156) plan run got `None.` while three such rows were open).

## Issue comment — posted 2026-12-21T05:46:32.000Z

## Plan revision: ledger rows written into the issue (2026-12-21)

The owner approved writing the additions proposed in the [ledger check comment](https://github.com/cbartens/bkit/issues/793#issuecomment-7902237629) into this issue's description. One item was added. Nothing else in the description changed, and no task was renumbered.

### Changed items

- **Success criteria**, new bullet after the `related-deferrals.md` bullet: open deferrals on the surfaces the plan touches, or naming its issue, reach `related-deferrals.md`. The [#1156 — Update step: engine judges whether each review finding was applied](https://github.com/cbartens/bkit/issues/1156) plan run got `None.` while three such rows were open. A test on a fixture ledger covers it. Deferral `1156-oos-fetch-context-deferrals-fold-incomplete`.

## Issue comment — posted 2026-12-28T08:57:47.000Z

**2026-12-28: this now blocks [#1379 — Make .agents/context.md the list of every context source](https://github.com/cbartens/bkit/issues/1379), instead of [#1372 — Feature: Decide when each workflow searches for related context](https://github.com/cbartens/bkit/issues/1372), which became the umbrella**

What to know when planning this issue:

- The `records` entry in `.agents/context.md` will call this search, with one command for all four ledgers. The context research agent ([#1380 — Add a context research agent that runs every context search](https://github.com/cbartens/bkit/issues/1380)) is the main caller.
- The success criteria name `related-knowledge.md`, `related-decisions.md`, `related-deferrals.md` and `related-failures.md`. [#1381 — Run context research in design, plan, build and debug](https://github.com/cbartens/bkit/issues/1381) later replaces those files in design and plan, so keep the work on them small. `ship-pending-items.md` stays.

No change to the scope here.

## Issue comment — posted 2026-12-29T07:02:25.000Z

**2026-12-29: the context search design is final, and one name changed**

The whole solution is in one place: [final overview on #1372 — Feature: Decide when each workflow searches for related context](https://github.com/cbartens/bkit/issues/1372#issuecomment-8177428754).

This corrects my comment from 2026-12-28: the entry in `.agents/context.md` that calls this search is named `memory`, not `records`. It saves one file per kind of row, such as `plan-context-memory-decisions.md`.

No change to the scope here. This is still the first issue to build.

## Issue comment — posted 2026-12-29T08:06:51.000Z

Moved from v7.2 to v7 (owner, 29 December 2026).

**Why now:** the commands that give planners and reviewers the active decisions ask for `--limit=500`. This repo has 1,126 active decisions, so the first read stops at 500. The workflow tells the agent to read again with a higher limit, but that depends on the agent. Searching for the rows that matter removes the cap and the long read.

Nothing blocks this issue. The issues that wait for it stay in v7.2.

## Issue comment — posted 2026-12-30T02:39:06.000Z

## Cloud build handed to the owner's computer

This was a plan run. The plan is written, reviewed and pushed. It is not on `dev`: `bkit branches land` was not run, no pull request was opened, and the issue still carries `bkit:plan`. The artifact links in the step comments above point at `dev`, so they work only after the plan lands.

<!-- prettier-ignore -->
| Item | Value |
| --- | --- |
| Branch | `feat/793-search-ledger-rows` |
| Pushed SHA | `1a9b37f6fc2eb8237b4c22023d4cd7e2cc653065` (base: `703c1a6c38e861fd87c0e4dc33b0fb27f070c994`) |
| Plan | `docs/plans/202612/793-search-ledger-rows-plan.md` |
| Size | 1 task group, 5 tasks, 20 planned tests |
| Pre-push gate | `bkit:gate:min`, passed |

**Is an index needed? No.** The plan agent measured read, fold and scan at 59.5 ms for the 2,873 keys of all four ledgers (median of 15 runs). A whole CLI call takes 340 to 390 ms, about 190 ms of it Node starting. I did not repeat the measurement myself. It is recorded as `793-no-search-index-measured`.

### Review verdicts

<!-- prettier-ignore -->
| Agent | Verdict | Critical findings |
| --- | --- | --- |
| `bkit-plan-review-1` | CONCERNS | 4 |
| `bkit-plan-review-2` | CONCERNS | 3 |
| `bkit-plan-scope-check` | CONCERNS | 1 |
| `bkit-plan-update` | PASS | It reports all 28 findings applied (8 critical, with overlaps) |

No finding needed a redesign. The workflow runs a second review only after a FAIL, so no reviewer has re-read the corrected plan. `tests plan-check` on it found 0 problems. The summary verdict is CONCERNS, only because 5 deferral rows from this run are open.

### Open questions, word for word

None was settled for you: Q1 departs from a recorded decision, Q2 stretches a criterion and Q3 widens the scope.

- **Q1 — Match older versions of a row:** Should a search also find an entry through words that only an older version of it holds? An earlier recorded decision says the search reads current rows only, and holds unless a measurement shows a gap. The replay of 43 recent plans shows one: 13 matches would vanish from the files even with today's tie order. → The owner or the manager confirms.
  - A) Match every version, and return only the current row — keeps every row the files hold today; a few results show no search word in the text returned.
  - B) Match current rows only — follows the recorded decision as written and saves a few lines of code; drops those matches, against criterion 3.
  - Recommended: A) Match every version, and return only the current row — `Decision order` step 6: more reliable, at the same speed. It refines `546-brain-design-15` and is recorded as `793-search-matches-every-version-writes-current-row`.
  - Default if unanswered: the plan assumes A
- **Q2 — Knowledge rows that name the plan's files:** Should the reviewers' knowledge file also list lessons that name a file the plan changes, or a folder above it, when the search words miss them? With words alone, the file is empty for 22 of 43 recent plans, and today reviewers get every lesson. Criterion 2 says the file holds "only the rows that match the plan's query". → The owner or the manager confirms that "the plan's query" covers the plan's files.
  - A) List them too, one line each — a median of 31 rows and 7 KB more, and past lessons still reach the reviewers; stretches criterion 2, because these rows match no search word.
  - B) Search words only — the smallest file, and criterion 2 as written; half of all plans are reviewed with no lessons at all.
  - Recommended: A) List them too, one line each — `Decision order` step 4, goal `Quality code out`: a reviewer who sees no lesson cannot flag a repeated mistake.
  - Default if unanswered: the plan assumes A
- **Q3 — The ship sweep of unfinished work:** Before a merge, one ship agent checks for unfinished work and is told to read the whole deferrals ledger, 1.6 MB. Should this change give it only the rows of the run? The issue asks the question but has no criterion for it. → The owner decides, because it widens the scope.
  - A) Leave it, and file a follow-up — this change stays at the five files the issue names; each ship keeps the long read until then.
  - B) Change it here — saves the read now; adds a prompt and workflow change to the step that can block a merge.
  - Recommended: A) Leave it, and file a follow-up — `Decision order` step 9, `Scope discipline`: no success criterion covers it. The engine already picks the run's rows in `bkit ledgers triage`, so the follow-up is small. The deferral row `793-oos-ship-sweep-reads-whole-deferrals` holds the item until that issue is filed.
  - Default if unanswered: the plan assumes A

**If you pick option B:** two rows already hold the recommended answers. On Q1 B, the decision row `793-search-matches-every-version-writes-current-row` must be replaced. On Q3 B, the deferral row `793-oos-ship-sweep-reads-whole-deferrals` must be closed and the work added to the plan.

### Sensitive-file changes, all NOT YET APPROVED

The exact edits are in the plan under `Sensitive-file changes`.

1. `scripts/gate/bkit-text-ceiling.json` (Task 4): lower `workflows.ceiling` from 59,159 to the new word count. No limit is raised. Task 4 cannot finish without this approval.
2. `.bkit/core/engine/audits/workflows/question-option-format.test.ts` (Task 4): the plan half of `decision context reaches design and plan readers on every dispatch` expects the search instead of the full save, drops its paging expectation and gains two expectations.
3. `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt` (Task 5): regenerated from the changed `/bkit-plan`.
4. `.bkit/instructions.md` (Task 5): two entries deleted and two replaced. No clause text changes.

### Notes for [#1293 — Feature: Let /bkit-manage run cloud workers alongside local ones](https://github.com/cbartens/bkit/issues/1293)

**Time at each step (UTC, 30 December 2026)**

<!-- prettier-ignore -->
| Step | Finished |
| --- | --- |
| Workflow start | 02:09:18 |
| 1 Start Workflow, 2 Worktree Setup | 02:10:09 |
| 3 Generate Plan | 02:20:21 |
| 4 Fetch Context | 02:20:43 |
| 5 Review Plan | 02:29:22 |
| 6 Apply Review | 02:36:09 |
| 7 Summary | 02:36:25 |
| 8 Close Workflow (`promote` and `close` only) | 02:36:27 |

**Push:** at most 97 seconds, hook included (started 02:36:57, seen finished 02:38:34).

**Agents:** 5 started: `bkit-plan-generate`, `bkit-plan-review-1`, `bkit-plan-review-2`, `bkit-plan-scope-check`, `bkit-plan-update`. Each was requested in the foreground, but the host started every one in the background. No report came back in the same turn. Each report arrived later and woke the session.

**Refusals**

1. The first `git switch -c`, held once. The identical retry ran.
2. The first `git push`, held once. The identical retry ran.
3. A read-only check that included `git config --get core.hooksPath`: "Blocked by bkit Claude Code guardrails: skipping git hooks. NEVER skip git hooks (--no-verify, commit -n, HUSKY=0, core.hooksPath). Fix what the hook reports. Rule no-verify: repeating the call does not run it." I only wanted to read the setting. I dropped it and read `.husky/pre-push` instead.

**Steps that did not fit**

- `bkit fids resolve` exited 1 at first. It took the feature id `546-knowledge-store-ledger` from the path of the old plan in the prompt. I put this run's branch and plan path on the first line of the saved prompt, and it then resolved correctly. That saved prompt holds the task and its planning rules, not the full message: I left out the setup, ending and working rules.
- The project board was not updated: bkit prints `boardSkipped: cloud`.
- From Step 2 on, each step posted its own comment, because bkit reported `progress source unavailable`.
- The decisions query stopped at 500 of 1,135 rows, so I ran it again with the full count, as the step says. This issue removes that cap.
- The hook could not check for an open pull request, because `gh pr list` is blocked here, so it did not check `docs/capabilities.md`.
- The workflow lock is still in this clone, because `bkit branches land` normally releases it. It is not in the pushed branch.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T03:03:38.000Z

## Plan revised after the manager's check

The plan is changed in place: [793-search-ledger-rows-plan.md](https://github.com/cbartens/bkit/blob/f5062003aea84feb9be258be77cc9eba537dc6d0/docs/plans/202612/793-search-ledger-rows-plan.md) on branch `feat/793-search-ledger-rows`, commit `f5062003a`. All seven points held when checked, and all are applied. No task was added, removed or renumbered: 5 tasks, 20 tests. `bkit tests plan-check` reports 0 problems, and the push ran `bkit:gate:min`, which passed.

### Points

1. **Reviewers lose recorded decisions: done.** Both reviewer prompts now allow a text search of a ledger by key or word. The changes are in `Workflows and Prompts`, Tasks 4 and 5, `Sensitive-file changes`, the matrix and the `prompts.md` row, with the figures under `Changed behaviour`. The word counts stay the same (19, and 22 for the changed end of review 2's line). In a scratch copy, both lines passed the two instruction test files and the word limit check. My replay gave the same figures (median 21, two plans with none, five with fewer than three) and the same two missing keys. I did not repeat the `--plan` figure (206 rows, 56 KB), so the plan names it as the manager's.
2. **Wrong total when both cuts apply: done.** Task 3 appends the search notice after `clampFile`. It gives the rows left in the file and the real total, and the 50 KB test expects both. My replay counts 16 decision searches above 40 matches, not 15. All 16 also pass 50 KB.
3. **Who decides Q1 and Q2: done.** Both now say "The owner confirms", with the reason.
4. **Word limit and prerequisites: done.** The limit is written as the value on `dev` at build time. The plan names [#1374 — Put a failed run's handover into the next run's input file](https://github.com/cbartens/bkit/issues/1374) and [#849 — Keep local dev synchronized after workflow close](https://github.com/cbartens/bkit/issues/849). I confirmed #1374's edit on its branch. #849 has no branch on GitHub yet, so its edit is taken from the manager's message.
5. **Fixtures: done.** Task 3's fixture rows also need `schema`, with the reason.
6. **Protected edits: done.** `ship-verdict.integration.test.ts` has its own entry (two tests added, none changed). The `question-option-format.test.ts` entry keeps the three protections you listed. All five entries are still `NOT YET APPROVED`.
7. **Q3: done.** Option C is added, and the recommendation stays A.

**Ledger rows:** none changed. The deferral `793-oos-ship-sweep-reads-whole-deferrals` still mentions only option B. If the owner picks B or C, that row closes.

### Open questions, all for the owner

**Q1 — Match older versions of a row:** Should a search also find an entry through words that only an older version of it holds? This departs from the recorded decision `546-brain-design-15`.
- A) Match every version, and return only the current row. It keeps every row the files hold today; a few results show no search word in the text returned.
- B) Match current rows only. It follows the recorded decision and saves a few lines of code, but drops 13 matches in the replay of 43 plans, against criterion 3.
- Recommended: A, because it is more reliable at the same speed.
- Default if unanswered: the plan assumes A.

**Q2 — Knowledge rows that name the plan's files:** Should the reviewers' knowledge file also list lessons that name a file the plan changes, or a folder above it, when the search words miss them? This stretches criterion 2, "only the rows that match the plan's query".
- A) List them too, one line each. That is a median of 31 rows and 7 KB more, and past lessons still reach the reviewers.
- B) Search words only. This is the smallest file and criterion 2 as written, but the file is empty for 22 of 43 recent plans.
- Recommended: A, because a reviewer who sees no lesson cannot flag a repeated mistake.
- Default if unanswered: the plan assumes A.

**Q3 — The ship sweep of unfinished work:** Before a merge, one ship agent is told to read the whole deferrals ledger, 1.6 MB. Should this change give it only the rows of the run? This widens the scope.
- A) Leave it, and file a follow-up. Each ship keeps the long read until then.
- B) Change it here. It saves the read now, but adds a prompt and workflow change to the step that can block a merge.
- C) Run the existing scan for pending items before the sweep, and hand over that file. It reuses what is there, but still changes the step that can block a merge, and the file holds at most 40 rows.
- Recommended: A, because no success criterion covers it.
- Default if unanswered: the plan assumes A.

### Dropped

- The reviewer wording "look up one listed key": too narrow, because the decisions a reviewer needs may not be listed.
- The manager as a possible decider of Q1 and Q2: only the owner may allow either.
- The fixed starting value 59,159 for the workflow word limit: #1374 raises it first.


---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T03:05:46.000Z

Answered: Q39 A Accept, Q40 A Search every version and return only the current row, Q41 A Yes, one line each, by owner, 30 December 2026, 03:09Z

## Q39, Q40, Q41 — The plan for searching ledger rows

[#793 — Search current ledger rows by keyword and move plan and ship readers](https://github.com/cbartens/bkit/issues/793)

**In short:** today every plan run copies all active decisions (1.7 MB) into a file for its reviewers. This plan replaces that copy with a keyword search, so reviewers read only the rows that match. An independent check replayed it on 43 recent plans and found it sound after seven corrections, which are in. I recommend A for all three questions.

Plan: [793-search-ledger-rows-plan.md](https://github.com/cbartens/bkit/blob/f5062003aea84feb9be258be77cc9eba537dc6d0/docs/plans/202612/793-search-ledger-rows-plan.md), 1 group, 5 tasks, 20 tests.

### Q39 — May #793 be built as planned, with these protected edits?

**Why only you can decide:** these files control what checks accept.

<!-- prettier-ignore -->
| File | Edit |
| --- | --- |
| `scripts/gate/bkit-text-ceiling.json` | The word limit for workflows goes **down**, because `/bkit-plan` gets shorter. No limit goes up. |
| `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | In one test, the plan half expects the search instead of the full copy. The design half and all other tests stay. |
| `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | Two tests are added. None changes. |
| `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt` | Rebuilt copy of the changed `/bkit-plan`. |
| `.bkit/instructions.md` | Four entries follow the changed sentences in `/bkit-plan` and one reviewer prompt. No shared clause changes. |

**What you give up:** reviewers no longer get every decision by default. In the replay they got 21 matching decisions per plan in the middle case, and 2 of 43 plans got none. The plan therefore also allows reviewers to search the full ledger themselves.

**What it leaves out:** before a merge, one ship agent still reads the whole list of deferred work (1.6 MB). No success criterion covers that, so it becomes a follow-up issue.

- **A) Accept (recommended).** The plan and the five edits are approved, and the ship read becomes a follow-up issue.
- **B) Accept, and change the ship read in this build too.** It saves that read sooner, but changes the step that can block a merge.
- **C) Stop.** Nothing is built.

**Why A:** it does what the issue asks and no more (`Decision order` step 8, `Scope discipline`).

### Q40 — Should a search also find a row through words that only an older version of it holds?

**Why only you can decide:** the recorded decision `546-brain-design-15` says that a search looks at current rows only. An agent made that decision, not you, but a departure from it needs your yes.

- **A) Search every version, return only the current row (recommended).** Nothing that reviewers find today is lost. A few results will not show the word that was searched for.
- **B) Search current rows only.** It follows the recorded decision and saves a few lines of code, but loses 13 matches in the replay of 43 plans.

**Why A:** it finds more at the same speed (`Decision order` step 6).

### Q41 — Should reviewers also see lessons about the files that a plan changes?

**Why only you can decide:** the success criterion says "only the rows that match the plan's query". Lessons found through a file name stretch that.

- **A) Yes, one line each (recommended).** That is 31 more lines in the middle case, about 7 KB.
- **B) No, search words only.** The file is smallest, but it is empty for 22 of the 43 plans.

**Why A:** a reviewer who sees no lesson cannot spot a repeated mistake (goal `Quality code out`).

**Until you answer:** the build of #793 waits. Everything else goes on.

Reply in the manager chat: `Q39 A, Q40 A, Q41 A`

## Issue comment — posted 2026-12-30T03:22:32.000Z

## Build paused at the plan review: the owner's answer needs recording

Build 793: the workflow stopped at Step 4 (Plan Convert) because no owner review of the plan is recorded in the run. I recorded no answer. No code is written yet.

<!-- prettier-ignore -->
| Item | Value |
| --- | --- |
| Branch | `feat/793-search-ledger-rows` |
| Pushed SHA | `4723c3275c7026db7c19b961b1fdad6469a02bc9` |
| Question file | `docs/plans/202612/logs/793-search-ledger-rows/build-decision-1-1.md` |
| Question | Q1, `PLAN_REVIEW`: `A) Accept` or `B) Stop` |
| Plan check | 0 problems: 1 group, 5 tasks, 20 tests |

### What the owner's answers do not cover

**Protected files:** nothing. The five entries under `Sensitive-file changes` are the five the owner accepted with "Q39 A" (https://github.com/cbartens/bkit/issues/793#issuecomment-8208168636). Since the accepted version, only the approval notes changed and one paragraph moved.

**Plan:** nothing that needs a new decision. Three details are part of the accepted plan, but the Q39 question did not name them:

- Task 3 deletes one existing test, `keeps a literal tab inside a matching JSONL line intact` in `context.test.ts`, and changes the fixture rows of that file. The new test for a malformed line replaces it.
- The plan asks for a check of two assumptions: the ledger name is the only filter by kind, and the plan draft names its changed files in readable task blocks.
- `Prerequisite Plans` says to rebase. I will not, because the manager's instructions forbid it on this branch.

### To continue

Record the answer on the branch, from the owner's computer:

`bkit decisions apply --by=owner --file="docs/plans/202612/logs/793-search-ledger-rows/build-decision-1-1.md" --answer=Q1=A`

Then push it and send me the commit. I fetch it, merge it with `--ff-only`, read it with `bkit decisions answers` and go on. The run keeps its lock in this clone.

### Notes so far for [#1293 — Feature: Let /bkit-manage run cloud workers alongside local ones](https://github.com/cbartens/bkit/issues/1293)

- **Times (UTC, 30 December):** Step 1 at 03:17, Steps 2 to 4 at 03:19, pause committed at 03:20.
- **Push:** one, about 2 minutes. The hook printed `trial branch — bkit:gate:min instead of the full gate`, and the gate passed.
- **Agents started:** none.
- **Refusals:** two, both the expected one-time holds by the bkit guard (the branch switch and the push). The identical repeat ran each time.
- **Issue reference:** `fids parse` exited 8 on the full message, because it names #793, #1383 and #1399. I used the workflow's own route for a named issue, with `#793` from the message.
- **Progress comments:** each step report became its own comment, because the engine printed `progress source unavailable; creating standalone comment`.
- **Did not fit a branch cut from local `dev`:** nothing so far.



---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T06:04:10.000Z

## Build paused: one HIGH finding from challenge round 2 needs your answer

The build stopped after the second review round because the security reviewer passed the change but the bug reviewer reported one new HIGH finding, and you asked for anything above LOW to come back to you. Tasks 1 to 8 are built and their checks passed. No fix for the new finding has been started.

Everything is pushed: `eb9d964e5888980fb18f5b1a8d0b7ffe7a47175b` on `feat/793-search-ledger-rows`.

### The finding, word for word

> A plan that changes a file misses the open deferrals that name it only in `source`, the field where bkit stores each deferred challenge finding's file, so reviewers do not see most known open problems in that file

It is C2-1, HIGH, fixable, at `.bkit/core/engine/commands/workflow/ledgers.ts:2983`.

I checked it, and it is right:

- `rowsNamingPlan` looks for file paths only in `references` and `remediation`.
- bkit writes the file of a deferred challenge finding to `source` (`challenge.ts:464`).
- 662 deferrals are open or triaged. In my count, 368 of them name an existing file only in `source`: 22 MEDIUM and 346 LOW. The reviewer counted 371.

The accepted decision `793-plan-search-adds-rows-naming-issue-or-files` says "whose references or remediation name a file" and does not mention `source`. The fix goes one field beyond it, so I did not treat it as already approved.

**Q1 — Rows that name a file only in `source`:** should the plan search list them too?

A) Fix now — one more small group (Task 9, already in the plan with its test), then the holistic check and the third and last review round. The reviewer measured 45 December drafts: the median list grows from 29 to 72 rows (7 KB to 22 KB), the longest is 136 rows, and none passes 200 lines or 50 KB. On the pace of the last group, this takes me about 35 to 40 minutes.
B) Leave it out — Task 9 is closed as accepted and the build ends here. Most deferred challenge findings then stay out of `related-deferrals.md`.

Recommended: A) Fix now — step 4 (goal: Quality code out): success criterion 4 asks for the open deferrals on the files a plan touches, and most of them are missing today. The cost is a longer list for each plan reviewer, mostly LOW rows.
Default if unanswered: the run waits for you.

Reply with a letter.

### Built so far

- **Group 1 (Tasks 1–5):** the accepted plan.
- **Group 2 (Tasks 6–7):** round 1's HIGH and MEDIUM. Deferrals that name the issue as `ISSUE-N` or by its URL are now listed, and so are those that name `file#symbol`.
- **Group 3 (Task 8):** your landing review. The notice on a later page counts the rows of earlier pages, and there are tests for a listed row dropped by the 50 KB cut and for ranking by best version. Task 6 had already covered links to the issue.

**Tests changed, for you to know**

- `keeps a literal tab inside a matching JSONL line intact` is deleted, as the accepted plan says. `ledger-scan reports a malformed matching line and does not write it, and still writes a row with a bad timestamp` replaces it.
- The `row` fixture in `context.test.ts` and the test `decision context reaches design and plan readers on every dispatch` follow the approved edits.

**Checks**

- Second holistic verification: PASS, 0 gaps. Its gate, `pnpm bkit:gate:changed`, also passed.
- Packed package: install, upgrade and check all exit 0, and the word search works from it.
- Search over the four ledgers: 34 to 46 ms (medians of separate measurements). The limit is 120 ms.
- Workflow word limit: 59159 → 59128, through `lower`. No limit went up.

### Not done, or left for you

- **Step 12, the full test run:** not run, as you asked.
- **The plan's last manual step** (comparison in the next real `/bkit-plan` run): not run, because it is yours.
- **`docs/capabilities.md`:** not refreshed, because `graphify` is missing here. A push to `dev` is blocked until someone runs `pnpm bkit:graph:refresh`.
- **Tests that fail on this machine:** the two direnv tests and the two `machine-lock` tests of [#1399 — Get a code push through the full checks from every cloud host](https://github.com/cbartens/bkit/issues/1399) were red in one agent's own runs. The gates did not reach them. Nothing was repaired.
- **Two LOW findings are deferred** in `docs/deferrals.jsonl`: a plan folder written with a trailing slash, and ledger rows with no `kind`. Round 2 reported both again and added no new rows.
- **One old problem is logged** in `docs/failures.jsonl`: `docs/observability.md:354` is out of date. This build did not cause it.
- The run is still `IN_PROGRESS` at Step 11 and holds its lock in this clone.

<details>
<summary>List for #1293 — Feature: Let /bkit-manage run cloud workers alongside local ones (https://github.com/cbartens/bkit/issues/1293)</summary>

**Times (UTC, 30 December)**

<!-- prettier-ignore -->
| Step | Time |
| --- | --- |
| 1 Start | 03:17 |
| 2–4 Worktree, sync, plan check | 03:19, paused 03:20, resumed 03:25 |
| 5 Plan current | 03:26–03:28 |
| 6 Skills | 03:29 |
| 7 Group 1 tests, then code | 03:29–03:37, then 03:39–04:32 |
| 8 Group 1 verify | 04:33–04:42 |
| 10 Holistic 1 and its gate | 04:44–04:55 (gate about 6.5 min) |
| 11 Challenge round 1 | 04:55–05:01 |
| 7–8 Group 2 and its gate | 05:01–05:24 (gate about 7.5 min) |
| 7–8 Group 3 | 05:25–05:41 |
| 10 Holistic 2 and its gate | 05:43–05:55 (gate about 7.5 min) |
| 11 Challenge round 2 | 05:55–06:01 |

**Pushes:** five (`4723c3275`, `b51f0dc87`, `e10a489c4`, `768c3b38f`, `eb9d964e5`), about 2 minutes each. All passed, and each printed `trial branch — bkit:gate:min instead of the full gate`.

**Agents:** 17 started, and every report came back in the same turn.

<!-- prettier-ignore -->
| Agent | Seconds |
| --- | --- |
| plan-current | 133 |
| install-skills | 44 |
| tests, groups 1 / 2 / 3 | 399 / 103 / 39 |
| code, groups 1 / 2 / 3 | 3102 / 577 / 640 |
| verify, groups 1 / 2 / 3 | 426 / 119 / 66 |
| holistic 1 / 2 | 260 / 233 |
| challenge 1, rounds 1 / 2 | 292 / 266 |
| challenge 2, rounds 1 / 2 | 222 / 193 |

Several agents ran in the background although I asked for the foreground. I waited for them inside the turn.

**Refusals:** only the guard's one-time holds, on the first branch switch and on every push, not just the first. The identical repeat ran each time. Text: "bkit guardrails: this command is refused once (git push). The rule is in .agents/rules.md § Git, CI & Merges."

**Did not fit a branch cut from local `dev`**

- Step 1: `fids parse` exits 8 on the full brief, because it names several issues.
- Step 5: the base check exits 12, which would have skipped the plan-current agent. I ran it anyway.
- Steps 10 and 11: the default diff starts at `origin/dev`, so it holds your unpushed commits (178 files, cut off). In round 1 I gave the reviewers a diff from `012f15e77`.
- Step 11, round 2: the diff that `review open` writes also starts before `012f15e77`. Both reviewers noticed and left the older changes out.
- `challenge gate` and the first holistic gate were sized the same way.
- The progress comment could not be read, so each step posted its own comment.

**Departure from a rule:** group 2's code agent made source edits with small scripts instead of the edit tools. I checked the diff, and it holds only that group's changes.

</details>


---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T06:07:37.000Z

Answered: A.1 Fix now, all rows, by owner, 30 December 2026, 06:15 UTC

## Q55 — Should a plan's list of open problems also include rows that name a file only in `source`?

This is the question the cloud build asked as "Q1" in https://github.com/cbartens/bkit/issues/793#issuecomment-8211808559. It has one more choice here, under A.

**Background.** When `/bkit-plan` runs, bkit now gives the plan's reviewers a list of open deferrals (known problems that were put off) for the files the plan changes. The last review round found that the list misses most of them. It reads the file name from the fields `references` and `remediation`, but when a build's review puts off a finding, bkit writes the file name into `source`. The cloud worker counted 662 open rows, and 368 of them name their file only there: 22 `MEDIUM` and 346 `LOW`.

**Why you decide.** The recorded decision `793-plan-search-adds-rows-naming-issue-or-files`, in the plan you approved with Q39 A, names only `references` and `remediation`. Success criterion 4 of the same plan asks for the open deferrals on the files a plan touches. The two do not agree.

**A) Fix now.** One small task with its test (Task 9 in the plan), then the whole-build check and the last review round, about 35 to 40 minutes in the cloud.

- **A.1 — All rows.** The middle list grows from 29 to 72 rows (7 KB to 22 KB), and the longest measured one has 136 rows. Nothing known is hidden from the reviewers.
- **A.2 — Only `MEDIUM` and higher from `source`.** The list stays about as short as today, but 346 known `LOW` problems stay out of it. Nobody has measured this version.

**B) Leave it out.** The build ends here. Most put-off review findings then stay out of the list, the 22 `MEDIUM` ones included.

**I recommend A.1** (`Decision order` step 4, goal "Quality code out"). It does what criterion 4 promises, with the simplest rule. It costs about 15 KB more text for each plan reviewer, which works against the goal "Fewer tokens", a lower goal.

**Meanwhile:** only #793 waits. All its other tasks are built and checked.

Reply in the manager's chat: `Q55 A.1`

## Issue comment — posted 2026-12-30T07:03:57.000Z

## Cloud build handed to the owner's computer

The build is finished up to Step 12: all 9 tasks are done and checked, and the third and last review round found nothing new. The full test run is yours, as agreed.

Pushed: `811849aead933a0e6579bff3d53e559bf43271ed` on `feat/793-search-ledger-rows`.

### Since the pause

- **Q55 A.1 is built (Task 9).** The plan search now also lists open rows that name a changed file only in `source`, for every severity. The `:line` or `#…` suffix is cut.
- **No real row is missed.** Every open deferral whose `source` names an existing file is now read (384 rows).
- **`bkit ledgers triage` and `featureDeferrals` are unchanged.** The 15 existing `triage` tests pass. `featureDeferrals` has no test of its own; `triage` is its only caller, so those tests cover it.
- **List length:** over 45 December drafts, the median list is 72 rows and the longest is 136 rows (42 KB), so none is cut. Over all 84 drafts on disk, one (`836-record-host-model`, 54.7 KB) passes the 50 KB limit and is cut with a notice, as the plan intends.

### Checks

<!-- prettier-ignore -->
| Check | Result |
| --- | --- |
| Group 4: test failed first, then passed | 0 gaps |
| Group 4 verification and `pnpm bkit:gate:changed` | PASS |
| Whole-build verification, third time | PASS, 0 gaps, 4 of 4 groups |
| Whole-build `pnpm bkit:gate:changed` | PASS |
| Review round 3, security | PASS, no findings |
| Review round 3, bugs | No new finding; the two known LOW ones again |
| Packed package: install, upgrade, check | exit 0, and it lists a `source`-only row |
| Search over the four ledgers | 45.5 ms (limit 120 ms) |
| Workflow word limit | 59159 → 59128 on this branch, through `lower`; no limit went up |

### What the whole build changed

- **Group 1 (Tasks 1–5):** the accepted plan: word search over current ledger rows, and the plan and ship readers moved to it.
- **Group 2 (Tasks 6–7):** deferrals that name the issue as `ISSUE-N` or by its URL, or a file as `file#symbol`, are listed.
- **Group 3 (Task 8):** your landing review: the notice on later pages, and the missing tests.
- **Group 4 (Task 9):** the `source` field.

**Existing tests changed**

- `keeps a literal tab inside a matching JSONL line intact` is deleted, as the accepted plan says. `ledger-scan reports a malformed matching line and does not write it, and still writes a row with a bad timestamp` replaces it.
- The `row` fixture in `context.test.ts` and the plan half of `decision context reaches design and plan readers on every dispatch` follow the approved edits.

### Left for you

1. **Step 12, the full test run:** not run.
2. **`docs/capabilities.md`:** not refreshed, because `graphify` is missing here. A push to `dev` is blocked until `pnpm bkit:graph:refresh` has run.
3. **The plan's last manual step** (comparison in the next real `/bkit-plan` run): not run, because it is yours.
4. **The four added lines in `.husky/pre-push`:** still there and unchanged, for you to remove before landing.
5. **The word limit:** run `lower` again at the landing, because `dev` has moved.

**Good to know**

- The two direnv tests and the two `machine-lock` tests of [#1399 — Get a code push through the full checks from every cloud host](https://github.com/cbartens/bkit/issues/1399) were red in one agent's own runs. The gates did not reach them, and nothing was repaired.
- Two LOW findings are open in `docs/deferrals.jsonl`: a plan folder written with a trailing slash, and ledger rows with no `kind`.
- `docs/observability.md:354` was already out of date. It is logged in `docs/failures.jsonl`.
- The run is still `IN_PROGRESS` at Step 11 and holds its lock in this clone.

<details>
<summary>List for #1293 — Feature: Let /bkit-manage run cloud workers alongside local ones (https://github.com/cbartens/bkit/issues/1293)</summary>

**Times (UTC, 30 December)**

<!-- prettier-ignore -->
| Step | Time |
| --- | --- |
| 1 Start | 03:17 |
| 2–4 Worktree, sync, plan check | 03:19, paused 03:20, resumed 03:25 |
| 5 Plan current | 03:26–03:28 |
| 6 Skills | 03:29 |
| 7 Group 1 tests, then code | 03:29–03:37, then 03:39–04:32 |
| 8 Group 1 verify | 04:33–04:42 |
| 10 Holistic 1 and its gate | 04:44–04:55 (gate about 6.5 min) |
| 11 Challenge round 1 | 04:55–05:01 |
| 7–8 Group 2 and its gate | 05:01–05:24 (gate about 7.5 min) |
| 7–8 Group 3 | 05:25–05:41 |
| 10 Holistic 2 and its gate | 05:43–05:55 (gate about 7.5 min) |
| 11 Challenge round 2 | 05:55–06:01, paused until 06:19 |
| 7–8 Group 4 and its gate | 06:19–06:41 (gate about 7.5 min) |
| 10 Holistic 3 and its gate | 06:43–06:55 (gate about 7.5 min) |
| 11 Challenge round 3 | 06:55–07:01 |

**Pushes:** seven (`4723c3275`, `b51f0dc87`, `e10a489c4`, `768c3b38f`, `eb9d964e5`, `bef520ef7`, `811849aea`), about 2 minutes each. All passed, and each printed `trial branch — bkit:gate:min instead of the full gate`.

**Agents:** 23 started, and every report came back in the same turn.

<!-- prettier-ignore -->
| Agent | Seconds |
| --- | --- |
| plan-current | 133 |
| install-skills | 44 |
| tests, groups 1 / 2 / 3 / 4 | 399 / 103 / 39 / 42 |
| code, groups 1 / 2 / 3 / 4 | 3102 / 577 / 640 / 585 |
| verify, groups 1 / 2 / 3 / 4 | 426 / 119 / 66 / 55 |
| holistic 1 / 2 / 3 | 260 / 233 / 242 |
| challenge 1, rounds 1 / 2 / 3 | 292 / 266 / 312 |
| challenge 2, rounds 1 / 2 / 3 | 222 / 193 / 189 |

Several agents ran in the background although I asked for the foreground. I waited for them inside the turn.

**Refusals**

- The guard's one-time holds, on the first branch switch and on every push, not just the first. The identical repeat ran each time. Text: "bkit guardrails: this command is refused once (git push). The rule is in .agents/rules.md § Git, CI & Merges."
- In round 3, two scratch commands of the security reviewer were blocked: one by the check on folder removal, one by the repo guard on shell writes to ledger files. The reviewer tested the functions in memory instead. I have its summary of these two, not their exact text. An empty scratch folder is left over.

**Did not fit a branch cut from local `dev`**

- Step 1: `fids parse` exits 8 on the full brief, because it names several issues.
- Step 5: the base check exits 12, which would have skipped the plan-current agent. I ran it anyway.
- Steps 10 and 11: the default diff starts at `origin/dev`, so it holds your unpushed commits (178 files, cut off). I cut the diffs for holistic 3 and review round 1 from `012f15e77` instead.
- Step 11, rounds 2 and 3: the diff that `review open` writes also starts before `012f15e77`. The reviewers noticed and judged the build from the right commit.
- `challenge gate` and the first holistic gate were sized the same way.
- The progress comment could not be read, so each step posted its own comment.

**Departures**

- The workflow skips the group gate for the last group. I ran it for group 4 because you asked for it.
- Group 2's code agent made source edits with small scripts instead of the edit tools. I checked the diff, and it holds only that group's changes.

</details>


---
_Generated by [Claude Code](https://claude.ai/code)_

## Plan — docs/plans/202612/793-search-ledger-rows-plan.md — last committed 2026-12-30T06:33:58.000Z

<!-- bkit:anchor
baseSha: 703c1a6c38e861fd87c0e4dc33b0fb27f070c994
baseRef: origin/dev
bkitVersion: 6.4.0
bkitLatest: 6.4.0
-->

Verdict: PASS
<!-- verdict:end -->

# Search Current Ledger Rows and Move Plan and Ship Readers (#793) Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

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

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

The narrative and the criteria are the issue's `Outcome` and `Success criteria`, word for word. They are newer than the parent design's, which describe the merged file and all fourteen workstreams. The issue's last two criteria share one item here.

### Narrative

Keyword search over the current rows of the four ledgers, with no runtime beyond Node. The plan and ship related-context readers use it, so reviewers get the rows that match the work, not whole ledgers.

### Success Criteria

1. One command searches the current rows of any of the four ledgers by words, filtered by kind, and returns the strongest matches with a notice when it cut the list.
2. `related-knowledge.md` and `related-decisions.md` hold only the rows that match the plan's query, not every active row, and each says when it was cut.
3. `related-deferrals.md`, `related-failures.md` and `ship-pending-items.md` are written through the same search and still contain every row they contain today.
4. Open deferrals on the surfaces the plan touches, or naming its issue, reach `related-deferrals.md`. The [#1156 — Update step: engine judges whether each review finding was applied](https://github.com/cbartens/bkit/issues/1156) plan run got `None.` while three such rows were open (`883-oos-update-steps-applied-check`, `1156-oos-build-fix-loop-update-check`, `1156-oos-owner-answer-rounds-engine-verdict`); a test on a fixture ledger covers it (deferral `1156-oos-fetch-context-deferrals-fold-incomplete`).
5. Search time on this repo's ledgers (about 2,300 keys) is measured and recorded, with whether an index is needed. Needs no runtime beyond Node.

### Process Sketch

- **WHEN** an agent runs `bkit ledgers query --ledger=decisions --terms="lock timeout"` **→ THEN** it gets the 40 strongest current rows, strongest first, and a notice with the total when more matched.
- **WHEN** a key matches only through an older version **→ THEN** its current row is returned, once.
- **WHEN** `/bkit-plan` reaches Step 4 **→ THEN** one set of search words fills all four related files, and Step 5 saves no ledger file.
- **WHEN** an open deferral names the plan's issue, or a file the plan's tasks change or a folder above it **→ THEN** it is in `related-deferrals.md`, whatever the search words were.
- **WHEN** `/bkit-ship` writes `ship-pending-items.md` **→ THEN** it holds each deferral of the feature once, as its current row.
- **IF** a ledger line cannot be read **→ THEN** the command reports its line number and still returns the other rows.
- **IF** nothing matches **→ THEN** the file says `None.`

### Concrete Example

**Setup:** An agent runs `/bkit-plan` for issue #1156. The plan's tasks change `.bkit/core/workflows/bkit-plan.md`. The search words are the six compound words of the real run. Three open deferrals name #1156, and no row holds two of the words.

**Steps:**

1. Step 4 runs the deferral search with the words and the plan draft → the engine reads the issue number from the feature id and the changed files from the plan's tasks.
2. No row matches by words → the file lists the open rows that name the issue or a changed file, one line each with key, status and summary, issue rows first.
3. A reviewer reads `related-deferrals.md` → it sees all three rows, and opens one in full by searching the ledger for its key. The row with the highest `ts` is the current one.

**Outcome:** The three deferrals the real run missed are in front of the reviewers.

### Edge Cases

The design's Key Edge Cases cover the merge, links, brain update and context loading. None is in the scope of WS-9, and the issue lists none.

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| More than 40 rows match by words | The 40 strongest are kept, and the notice gives the total and says the rest was not read. |
| The 40 rows exceed 50 KB | The existing artifact cut applies with its own notice, as today. The search notice follows it, and gives the number of rows left in the file and the total that matched. |
| A key's older version matches and its current row is `SUPERSEDED`, with `--status=ACTIVE` | The key is left out. No older version is returned. |
| A row matches by words and also names the plan's issue | It appears once, whole. |
| The word matches exceed 50 KB and other rows name the issue or files | The word matches are cut. The list of naming rows is added after the cut, so it stays complete. |
| Rows that name the issue or files exceed 200 lines or 50 KB | Issue rows come first, the list is cut, and a notice gives the total. |
| A row names only a folder above a changed file | It is listed, after the rows that name the file itself. |
| The feature id is from Linear or Jira, such as `eng-123-slug` | Rows that name `ENG-123`, in either case, count as naming the issue. |
| The plan draft holds a format error | The tasks that can be read still supply their files. |
| `--plan` names a missing file, or is given without `--fid` | Exit 2 with the reason. No artifact is written, and the clamp log is not emptied. |
| `--terms` holds no word | `ledgers query` exits 2. `ledger-scan` finds no word match, as today. |
| The ledger file is missing | `ledger-scan` writes `None.`; `ledgers query` reports coverage `missing`, as today. |
| A ledger line is malformed: not valid JSON, or not a JSON object | It is reported by line number and never written to the artifact. |
| A ledger row has a bad timestamp or no key | It is reported by line number. It is still searched and written, as `ledgers query` returns it today. |
| The ledger grew between two pages of one search | The old cursor is refused, as today. |
| A run passed Step 4 before the upgrade and resumes at Step 5 | The related file is missing, and Step 5 says so in the reviewer's Context. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Rows rank by how many search words they hold, newest first on a tie | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 1 |
| Several words need two matches; a sole word needs one | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 1 |
| A key found through an older version returns its current row only | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 1 |
| The status filter judges the current row | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 1 |
| `ledgers query --terms` returns the strongest 40 with a notice naming the total | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 2 |
| The search works on each of the four ledgers | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 2 |
| Paging continues a search and refuses a cursor cut with other words | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 2 |
| `--terms` with no word is refused | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 2 |
| Every key today's file holds is still written, once, as its current row | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 3 |
| `--status=ACTIVE` leaves out replaced rows | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 3 |
| Fixture of the #1156 run: open deferrals naming the issue or a changed file are listed | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 3 |
| Closed rows, and rows naming only a file a task reads, are not listed | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 3 |
| A row naming only a folder above a changed file is listed, after the rows naming the file | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 3 |
| A feature id from Linear or Jira finds the rows that name its issue | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 3 |
| A plan draft with a format error still supplies the files of its readable tasks | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 3 |
| The list of naming rows is cut with a notice, issue rows first | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 3 |
| When the word matches exceed the 50 KB cut, the list of naming rows is still whole and the notice gives the real total of matches | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 3 |
| A row that matches by words and also names the issue is written once, whole | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 3 |
| A missing plan file is refused and nothing is written | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 3 |
| `--plan` without `--fid` exits 2, writes nothing and keeps the clamp log | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 3 |
| A malformed line is reported and never written; a row with a bad timestamp is reported and still written | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 3 |
| The shipped `/bkit-ship` pending-items line, run through the built CLI, writes each deferral of the feature once | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 3 |
| Reviewers still get the active decisions as a required file, now from the search in Step 4 and not from a query in Step 5 | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | 4 |
| Both reviewer prompts forbid reading a whole ledger and allow a text search by key or word | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | 4 |
| Step 5 names a missing or unreadable `related-knowledge.md` in the reviewer's Context | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | 4 |
| The shipped `/bkit-plan` Step 4 lines, run through the built CLI, write the four related files | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 4 |
| ledger-scan --plan lists the open rows that name the issue as ISSUE-N or by its tracker URL | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 6 |
| ledger-scan --plan lists a row that names a symbol or heading of a changed file after a # | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 7 |
| query --terms counts the rows of earlier pages in the notice of a later page | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 8 |
| ledger-scan --plan lists a row that names a changed file only in its source field | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 9 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**New names:**

- `--terms` on `bkit ledgers query`: the search words. The issue suggested this name.
- `notice` in the output of `bkit ledgers query`: present only when a search was cut.
- `--status` and `--plan` on `bkit context ledger-scan`: the current-row status to keep, and the plan whose issue and changed files also match.
- `named` in the output of `bkit context ledger-scan`: how many rows were listed because they name the plan's issue or files.

**Changed behaviour:**

- `bkit context ledger-scan` writes each key once, as its current row. Today it writes every matching raw line, replaced versions included.
- `ledger-scan` no longer writes a line that is not a JSON object. It reports the line number instead.
- `related-knowledge.md` and `related-decisions.md` change from one YAML-like listing of every active row to the JSON lines that match. `/bkit-plan` writes them in Step 4 instead of Step 5.
- `related-decisions.md` goes from every active decision to the word matches only, so a reviewer can miss a decision that bears on the plan.
  - Over 43 replayed plans, the median is 21 matches. Two plans get none, and five, those two included, get fewer than three.
  - With the search words of this plan's own run, `546-brain-design-14` and `546-ledger-rows-carry-supersedes-and-dependson-links` are both missing. The second critical finding of review 1 rested on them.
  - Adding `--plan` to the decision search does not cure this. In the manager's check it adds a median of 206 rows (56 KB), and those two keys are still missing.
  - Both reviewer prompts therefore allow a text search of a ledger by key or word (`Workflows and Prompts`).
- The one re-review after a `FAIL` reads the related files Step 4 matched against the first draft. Today Step 5 saves the knowledge and decisions files again in each round. Files and decisions that the first review adds to the plan are therefore not searched for. The overview on #1372 plans the same for the later design: "Later review rounds use the same summary."

**Files checked:** I checked every other file of the plan. `telemetry.ts`, `ledgers.ts` and `context.ts` hold ledger reads and artifact writes; the edits touch no gate, guard or verdict in them. No CI workflow, hook, permission, secret, release or `package.json` file changes.

**Sensitive-file changes:**

- `scripts/gate/bkit-text-ceiling.json` (Task 4): `pnpm bkit:text:ceiling lower --worktree` reduces `workflows.ceiling` from the value on `dev` at build time to the new word count of the workflows. The check fails when the count is below the limit too, so a shorter `/bkit-plan` needs this. No limit is raised, and the `prompts` and `rules` limits stay. Approved by the owner on 30 December 2026 ("Q39 A", https://github.com/cbartens/bkit/issues/793#issuecomment-8208168636)
- `.bkit/core/engine/audits/workflows/question-option-format.test.ts` (Task 4): in the test `decision context reaches design and plan readers on every dispatch`, only the plan half changes. The design half and every other test stay. Approved by the owner on 30 December 2026 ("Q39 A", https://github.com/cbartens/bkit/issues/793#issuecomment-8208168636)
  - Replaced: the plan's decisions line is `context ledger-scan` with `--source=docs/decisions.jsonl` and `--status=ACTIVE`, and writes `related-decisions.md`.
  - Dropped: the plan's paging expectation. In its place, Step 5 holds no `ledgers query`, and the `steps finish` of Step 4 requires `related-decisions.md`.
  - Kept: `bkit-plan-review-1` reads `related-decisions.md`, and Step 5 names an unreadable one.
  - Added: Step 5 names an unreadable `related-knowledge.md`, and both reviewer prompts forbid a whole ledger but allow a text search by key or word.
- `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` (Tasks 3 and 4): two tests are added, one for the shipped pending-items line and one for the plan's Step 4 searches. No existing test changes. Approved by the owner on 30 December 2026 ("Q39 A", https://github.com/cbartens/bkit/issues/793#issuecomment-8208168636)
- `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt` (Task 5): regenerated from the changed `/bkit-plan`, as the baseline its render check compares. Approved by the owner on 30 December 2026 ("Q39 A", https://github.com/cbartens/bkit/issues/793#issuecomment-8208168636)
- `.bkit/instructions.md` (Task 5): the store its check compares gets these edits, by hand where `pnpm instructions:sync` cannot make them. No clause text changes. Approved by the owner on 30 December 2026 ("Q39 A", https://github.com/cbartens/bkit/issues/793#issuecomment-8208168636)
  - Under `#### bkit-plan`, delete the entry `Save the active knowledge rows and decisions for the reviewers, who have no shell:`.
  - Under `#### bkit-plan`, delete the entry that starts ``**If** a saved output's `nextCursor` is not null``.
  - Under `#### bkit-plan`, replace the entry that starts ``Scan `docs/deferrals.jsonl` and `docs/failures.jsonl` for `QUERY` overlaps`` with the new Step 4 line, and keep its tags.
  - Under `#### bkit-plan-review-1`, replace the entry that starts `The engine has folded the ledgers and you have no shell` with the new line: ``Read `related-knowledge.md` and `related-decisions.md`, never a whole ledger; then search it for a key or word, highest `ts` wins.``

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** [check this first] the ledger name is the kind filter, because each of the four ledgers holds one kind of row → if one call must search several ledgers at once, `ledgers query` needs a list of ledgers and a mixed ranking.
- **Assumption:** [check this first] the plan draft at Step 4 names its changed files in task blocks the engine can read → if not, only rows naming the issue are added. All 43 replayed drafts had readable tasks, 3 of them with format errors elsewhere.
- **Assumption:** the other builds of run #1147 land first and leave Steps 4 and 5 of `/bkit-plan` as they are. #1374 and #849 also edit `bkit-plan.md`, outside those two steps → if they change those steps, Task 4 needs a fresh read of both.
- **Q1 — Match older versions of a row:** Should a search also find an entry through words that only an older version of it holds? An earlier recorded decision says the search reads current rows only, and holds unless a measurement shows a gap. The replay of 43 recent plans shows one: 13 matches would vanish from the files even with today's tie order. → The owner confirms, because the answer departs from the recorded decision `546-brain-design-15`.
  - A) Match every version, and return only the current row — keeps every row the files hold today; a few results show no search word in the text returned.
  - B) Match current rows only — follows the recorded decision as written and saves a few lines of code; drops those matches, against criterion 3.
  - Recommended: A) Match every version, and return only the current row — `Decision order` step 6: more reliable, at the same speed. It refines `546-brain-design-15` and is recorded as `793-search-matches-every-version-writes-current-row`.
  - Default if unanswered: the plan assumes A
  - **Answered: A**, by the owner on 30 December 2026 ("Q40 A", https://github.com/cbartens/bkit/issues/793#issuecomment-8208168636)
- **Q2 — Knowledge rows that name the plan's files:** Should the reviewers' knowledge file also list lessons that name a file the plan changes, or a folder above it, when the search words miss them? With words alone, the file is empty for 22 of 43 recent plans, and today reviewers get every lesson. Criterion 2 says the file holds "only the rows that match the plan's query". → The owner confirms that "the plan's query" covers the plan's files, because this stretches a success criterion.
  - A) List them too, one line each — a median of 31 rows and 7 KB more, and past lessons still reach the reviewers; stretches criterion 2, because these rows match no search word.
  - B) Search words only — the smallest file, and criterion 2 as written; half of all plans are reviewed with no lessons at all.
  - Recommended: A) List them too, one line each — `Decision order` step 4, goal `Quality code out`: a reviewer who sees no lesson cannot flag a repeated mistake.
  - Default if unanswered: the plan assumes A
  - **Answered: A**, by the owner on 30 December 2026 ("Q41 A", https://github.com/cbartens/bkit/issues/793#issuecomment-8208168636)
- **Q3 — The ship sweep of unfinished work:** Before a merge, one ship agent checks for unfinished work and is told to read the whole deferrals ledger, 1.6 MB. Should this change give it only the rows of the run? The issue asks the question but has no criterion for it. → The owner decides, because it widens the scope.
  - A) Leave it, and file a follow-up — this change stays at the five files the issue names; each ship keeps the long read until then.
  - B) Change it here — saves the read now; adds a prompt and workflow change to the step that can block a merge.
  - C) Run the existing scan earlier — ship already writes the run's pending items to a file after this check; it would write that file before the check and hand it over. It reuses what is there, but still changes the step that can block a merge, and the file holds at most 40 rows.
  - Recommended: A) Leave it, and file a follow-up — `Decision order` step 9, `Scope discipline`: no success criterion covers it. The engine already picks the run's rows in `bkit ledgers triage`, so the follow-up is small. The deferral row `793-oos-ship-sweep-reads-whole-deferrals` holds the item until that issue is filed.
  - Default if unanswered: the plan assumes A
  - **Answered: A**, by the owner on 30 December 2026 ("Q39 A", https://github.com/cbartens/bkit/issues/793#issuecomment-8208168636)

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest approach (not taken whole):** feed `ledgerScan` the current rows and point the two plan files at it. The source design settles this core (`546-knowledge-store-ledger-design.md` § WS-9, decision `546-brain-design-15`), and the plan keeps it: same ranking, same cap of 40, no index. The small version leaves out a search an agent can call without writing a file, and rows that name the issue. It gives up criteria 1 and 4.
- **One search in `queryLedger` (taken):** `Decision order` step 4, goal `Same job, same steps`. `bkit ledgers query --terms` and `ledger-scan` share the matching, the fold and the report of unreadable lines. Key `793-search-is-terms-on-ledgers-query`.
- **Search in `ledger-scan` only:** rejected at step 1. It always writes a file, so an agent that needs one answer cannot use it.
- **Drop `ledger-scan` for `ledgers query` plus `context clamp`:** rejected at step 6. Each file would need three calls, and the clamp record and the `None.` contract would be rebuilt in workflow text.
- **FTS5 or another index:** rejected at step 7, which keeps `546-brain-design-15`. The whole search takes 59.5 ms. Key `793-no-search-index-measured`.
- **Previews first, then fetch (design WS-9):** not taken for word matches, because the newer issue text says the files still contain every row they contain today, and the reviewers have no shell to fetch with. Rows that only name the issue or a file do get one line each.
- **Rows naming the issue or files as whole rows:** rejected at step 1. They would push today's word matches past the 50 KB cut. Listing them after the cut, one line each, keeps both. Step 4, goal `Engine over agents`, prefers the engine reading the issue and files over asking the agent for better words. Key `793-plan-search-adds-rows-naming-issue-or-files`.
- **Match a row to a file by its paths (taken):** `Decision order` step 7. It keeps the recorded rule of `546-ledger-rows-carry-supersedes-and-dependson-links` and `546-brain-design-14`: exact file, then nearer folder, then farther folder. It reuses `namedPaths` and `within`, which `bkit ledgers triage` already uses, so #791 can build its filter on the same match. The gotcha-first step of that ranking has nothing to sort here, because one call reads one ledger, which holds one kind of row.
- **Match a changed file's name anywhere in the row text:** rejected at step 7. It departs from those two decisions, misses rows that name only a folder, and lists a median of 86 more deferrals that mention the file only in prose.
- **Whole rows by default in a search (taken):** `1024-ledger-query-one-line-default-full-flag` asks for one line per row by default. On #791 the owner decided on 2026-12-29 that `--brief` stays opt-in, because consumers' own scripts may read whole rows. The plan follows the newer answer.
- **Keep `/bkit-plan` at its current word count:** rejected at step 4, goal `Fewer tokens`. It would pad the workflow only to leave `scripts/gate/bkit-text-ceiling.json` alone.
- **Keep the two saves in Step 5:** rejected at step 6. A resumed run has lost the search words there. Key `793-plan-ledger-searches-run-in-fetch-context`.
- **Later:** when #795 merges the ledgers, `queryLedger` takes a kind filter beside `terms`, and both commands follow.

## Out of Scope

The issue has no `Out of Scope` section. The first three rows are its `Constraints and non-goals`, word for word.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Reads the four current ledgers. No merged file. | `Exempt`: the issue searches the ledgers as they are. Row `793-oos-one-merged-ledger-file`. | [#795 — Merge the four ledgers into docs/brain.jsonl with a migration](https://github.com/cbartens/bkit/issues/795) |
| No search by meaning. | `Exempt`: keyword search meets the outcome. Row `793-oos-search-by-meaning`. | [#794 — Add an optional qmd template for search by meaning over brain rows](https://github.com/cbartens/bkit/issues/794) |
| No binary database in git. Any index is built locally from the JSONL and gitignored. | `Exempt`: the measurement shows no index is needed. Row `546-fts5-until-measured-ranking-gap`. | A later issue, once a recorded lookup shows a ranking gap |
| The `related-decisions.md` that `/bkit-design` saves | `Exempt`: the criteria name the plan's query and the plan and ship files. Design has no search words at that step. Row `793-oos-design-related-decisions-reader`. | [#1381 — Run context research in design, plan, build and debug](https://github.com/cbartens/bkit/issues/1381), which replaces the file |
| The ship sweep's read of the whole deferrals ledger (#793 § Open questions) | `Exempt`: no success criterion covers it, and Q3 assumes it stays out. If the owner picks Q3 option B or C, it joins the plan. Row `793-oos-ship-sweep-reads-whole-deferrals`. | A follow-up issue, filed once Q3 is answered |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Point `Check gotchas first` at the word search | #791 | The rule tells every agent to list all active lessons | Keep out; #791 owns that rule |
| Call the search from the context list | #1379, #1380 | `bkit ledgers query --terms` | Keep out; the issue plans nothing for later callers |
| Harden `briefRow` against null keys and summaries that are not text | Open `LOW` deferral `1102-ledgers-summaries-good-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-2299` | The list of naming rows is written with `briefRow` | Keep out, unless the owner pulls it in |
| Add a file filter to `bkit ledgers query` | #791 | `rowsNamingPlan` matches rows to files by the same recorded path rule | Keep out; #791 owns the filter and can reuse the match |

The deferral `1156-oos-fetch-context-deferrals-fold-incomplete` is not a candidate: criterion 4 covers it. Its row closes in the change that lands this issue, through ship's ledger handling.

## Security & Privacy

- [ ] **User Input** — `--terms` is matched as plain text, never as a pattern or a command. `--plan` and `--fid` go through the existing readers. `/bkit-plan` keeps its limit on the characters of `QUERY`, because the words sit in shell quotes.

No other row applies: there is no route, table, role, redirect, webhook, secret or new personal data. The files copy ledger rows that are already committed in the same repository.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no package is added, so the manifest and lockfile stay as they are.
- [ ] **Dependency Versions:** `pnpm bkit:deps:outdated` lists `lint-staged`, `oxlint`, `@types/node`, `cross-spawn` and `vite` as behind. None blocks this build. Node is 24.22.2.
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`.
- [ ] **User Context:** every file the plan names was opened. No user detail is missing.
- [ ] **Project Context:** decisions `546-brain-design-14`, `546-brain-design-15`, `546-brain-design-16`, `546-ledger-rows-carry-supersedes-and-dependson-links`, `546-jsonl-ledgers-stay-the-store-memory-tools-index-only` and `1024-ledger-query-one-line-default-full-flag` are read. So are the knowledge rows `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`, `instructions-store-clause-text-and-local-entries-need-hand-edits`, `renumbering-a-workflow-leaves-instructions-md-local-entries-stale` and `workflow-ledgers-importing-tests-closes-a-steps-cycle`.
- [ ] **Project Documents:** assessed in `Documentation Consultation`. The test tiers match `docs/testing.md`.
- [ ] **Prerequisite Plans:** None. The builds of run #1147 that change `.bkit/core/workflows/bkit-build.md`, `.bkit/core/engine/commands/workflow/` and the `manage` prompts land first. They share no function with this plan, so rebase and rebuild `dist/`. Two builds also edit `.bkit/core/workflows/bkit-plan.md`, outside its Steps 4 and 5: [#1374 — Put a failed run's handover into the next run's input file](https://github.com/cbartens/bkit/issues/1374), which also raises the workflow word limit, and [#849 — Keep local dev synchronized after workflow close](https://github.com/cbartens/bkit/issues/849).

### Conditional

- [ ] **Architecture & UI:** `docs/architecture.md` places CLI verbs in `commands/` and ledger reads in `ledgers/`. The plan follows both. There is no UI.
- [ ] **Observability:** unreadable lines go to stderr through the command's existing log call. No new log name.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed.

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes | `docs/architecture.md` rows on `commands/` and `ledgers/`, § Knowledge / Decisions JSONL Ledgers | covered | None |
| Technology | `docs/technology.md` | no — no framework, library or convention changes | `docs/technology.md`, ledger mentions searched, none found | covered | None |
| Security | `docs/security.md` | yes | `docs/security.md`, the row on CLI invocation and ledger rows | covered | None |
| Testing | `docs/testing.md` | yes | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live, § Which tier does a behaviour need?, § Test first | covered | Its rows for the changed test files need an update (Task 5) |
| Data schema | `docs/data-schema.md` | yes — ledger rows are read | `docs/data-schema.md`, the ledger rows and "Indices and access" | covered | None; no field changes |
| Observability | `docs/observability.md` | no — no new log, trace or alert | none | none | None |
| Deployments | `docs/deployments.md` | no — no release or CI change | none | none | None |
| Design, setup and noise | `docs/design.md`, `docs/setup.md`, `docs/noise.md` | no — no UI, setup or alert change | none | none | None |
| Ledger format | `.bkit/jsonl.md` | yes | `.bkit/core/.bkit/jsonl.md` § Read Idiom | partial | No word search described; add it (Task 5) |
| Workflow catalog | `.bkit/workflows.md` | yes | `.bkit/core/.bkit/workflows.md` § Tracker Blocks, § Context artifact clamping, § `/bkit-plan` — 8 steps, § Telemetry Ledgers | partial | Its ledger-scan text still describes the retired `awk` scan; correct it (Task 5) |
| Prompt catalog | `.bkit/prompts.md` | yes — two reviewer prompts change | `.bkit/core/.bkit/prompts.md`, the rows for `bkit-plan-review-1` and `bkit-plan-review-2` | partial | The rows do not say how a reviewer reads a ledger; add it (Task 5) |
| Pipeline outline | `.bkit/core/.bkit/pipeline.md` | yes | `.bkit/core/.bkit/pipeline.md`, the `/bkit-plan` outline | partial | Its fetch step names only prior deferrals and failures; name all four ledgers (Task 5) |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

The plan reads ledger rows and changes no stored field. A row's identity, current version and default status keep their meaning.

### Data Schema Usage

- **Input (Read):** every field of a row as text for matching; `key`, `kind`, `repo`, `ts`, `status`, `summary`, `description` and `references` by name.
- **Output (Write):** None to a ledger. The artifacts are files under `docs/plans/` and the outbox.

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Word search over current rows | `.bkit/core/engine/ledgers/telemetry.ts` | `grep -rn "ledgerScan\|ledger-scan"` over `.bkit/core`, `docs`, `scripts`; `grep -n "queryLedger"`; `docs/capabilities.md`; Node `node:sqlite` FTS5 (design spikes C6 to C8) | `queryLedger` — covers the fold, filters and unreadable lines, missing words; `ledgerScan` — covers words and ranking, missing the fold | EXTEND | `LedgerQuery` gains `terms`, and `ledgerScan`'s matching moves into `queryLedger` |
| Search command for agents | `.bkit/core/engine/commands/workflow/ledgers.ts` | `grep -n "query: {"`; `.bkit/core/.bkit/cli.md` verb tables | `bkit ledgers query` — covers ledger, key, status, brief and paging, missing words | EXTEND | One flag, one output key and a page size of 40 for a search |
| Search result as a review file | `.bkit/core/engine/commands/workflow/context.ts` | `grep -rn "related-knowledge\|related-decisions\|related-deferrals\|related-failures\|ship-pending-items"` | `bkit context ledger-scan` — covers the file, the cut and the clamp log, missing current rows, status and plan | EXTEND | It reads through `queryLedger` and gains two flags |
| Rows naming an issue or files | `.bkit/core/engine/commands/workflow/ledgers.ts` | `grep -n "fidIssue\|namesFeature\|namedPaths\|featureDeferrals\|briefRow"`; `parsePlanBlocks` references | `namesFeature` — the issue match; `issueIdOf` (`fids.ts`) — the issue id for every tracker, where `fidIssue` reads a leading number only; `namedPaths` and `within` — the paths a row names, and the match with a file or a folder above it; `briefRow` — the one-line form; `parsePlanBlocks` — the task files; `featureDeferrals` — deferrals only, and closed rows too | EXTEND | One function beside `featureDeferrals` joins these helpers, and changes none of them |
| Workflow lines run through the built CLI | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | `ls .bkit/core/engine/audits/workflows/`; `grep -n "extractStepLine"` | `extractStepLine` — takes any workflow file and step | EXTEND | Two cases reuse it |

## Architecture & Component Changes

**Ledger rows:** `793-search-is-terms-on-ledgers-query`, `793-no-search-index-measured`, `793-search-matches-every-version-writes-current-row`, `793-plan-search-adds-rows-naming-issue-or-files`, `793-plan-ledger-searches-run-in-fetch-context`, `793-oos-one-merged-ledger-file`, `793-oos-search-by-meaning`, `793-oos-design-related-decisions-reader`, `793-oos-ship-sweep-reads-whole-deferrals`, `546-fts5-until-measured-ranking-gap`

### Database Migrations

None. No ledger file is rewritten, and no upgrade migration is needed: agents read the old and the new related files the same way.

### Ledger Engine

#### [MODIFY] `.bkit/core/engine/ledgers/telemetry.ts`

- **Existence Check:** the file exists, with `LedgerQuery` and `queryLedger`.
- `LedgerQuery` gains `terms?: string`. Words split on spaces, repeats dropped, case ignored, matched as plain text in the whole line. Two words must match, or the sole one: the rule `ledgerScan` has today.
- `queryLedger` counts words per line while it parses, and keeps each identity's best line. After the fold it drops unmatched identities, applies `key` and `status` to the current row, and sorts by word count, then by the best line's position, newest first. Without `terms` the result is unchanged.
- It exports the search cap (`SEARCH_KEEP`, 40) and `cutNotice(kept, total)`, so both commands print one notice: the text `ledgerScan` prints today, word for word. "Matching lines" stays true, because each row is written as one line.

### CLI

#### [MODIFY] `.bkit/core/engine/commands/workflow/ledgers.ts`

- **Existence Check:** the file exists, with `ledgersCommand`, `query`, `featureDeferrals`, `namesFeature` and `briefRow`.
- `ledgers query` gains `--terms`. The page size defaults to `SEARCH_KEEP` for a search and stays 200 otherwise. The words join the cursor's filter id. `notice` is set when rows remain. A `--terms` with no word exits 2.
- New exported `rowsNamingPlan(rows, {fid, files})` beside `featureDeferrals`. It returns the open rows (`OPEN`, `TRIAGED` or `ACTIVE`, with the kind's default for a row without one) that match in one of two ways:
  - **Issue:** `key` or a `references` entry names the feature or its issue. The issue id comes from `issueIdOf(fid, "any")`, and `namesFeature` compares lower-cased text, so `eng-123-slug` finds `ENG-123`.
  - **Files:** a path from `namedPaths` is one of `files`, or a folder above one, by `within`. A trailing `/` is cut from the path first, because `within` does not match `docs/`.
- Order of the list: issue rows, then exact file, then nearer folder, then farther folder, then newest.
- `ledgers.ts` does not import `context.ts`, `steps.ts` or `tests.ts`. The new import runs from `context.ts` to `ledgers.ts` only; the reverse closes a cycle that crashes every `bkit` command at startup.

#### [MODIFY] `.bkit/core/engine/commands/workflow/context.ts`

- **Existence Check:** the file exists, with `contextCommand`, `ledgerScan`, `LEDGER_SCAN_KEEP` and `clampFile`.
- `ledgerScan` takes its rows from `queryLedger` and writes each as one JSON line. `LEDGER_SCAN_KEEP` gives way to `SEARCH_KEEP`.
- `ledger-scan` gains `--status`, and `--plan`, which needs `--fid`. The files are those the plan's tasks create, update or delete.
- `--plan` and `--fid` are checked first, before `--reset-log` empties the clamp log, so a refused call changes nothing on disk.
- Order of work: write the word matches, apply `clampFile`, append the search notice when rows were cut, then append the naming rows. `clampFile` keeps the first lines of the file, so whatever is written before it can be dropped.
- The search notice comes from `cutNotice(kept, total)`. `kept` is the number of rows left in the file after `clampFile`, and `total` is the number of rows that matched. Without a 50 KB cut it reads "kept 40 of N", as today. In the replay, all 16 decision searches with more than 40 matches also pass 50 KB, so both cuts together are the normal case there.
- The naming rows stand under a heading that says how to read one whole: search the ledger for its key, and take the row with the highest `ts`. They have their own limit of 200 lines and 51,200 bytes, with a notice. A row already written whole is not listed again. With no word match, the list stands alone; with neither, the file says `None.`
- The recorded source command includes the new flags. Every line `queryLedger` reports is logged by number. A line that is not a JSON object is never written. A row with a bad timestamp or no key is still searched and written.

### Workflows and Prompts

#### [MODIFY] `.bkit/core/workflows/bkit-plan.md`

- **Existence Check:** the file exists, with Step 4 — Fetch Context and Step 5 — Review Plan.
- Step 4 runs four searches with one `QUERY`: deferrals with `--plan`, failures, knowledge with `--status=ACTIVE --plan`, and decisions with `--status=ACTIVE`. `steps finish` requires all four files.
- The four searches stay in sub-step 3, in one block. Every search but the last ends with `|| exit $?`, so a failed search is not hidden by the next one. The line above them keeps the word "whole" and names the reviewers, because an existing test reads both there. Its new text: ``Search the four ledgers for `QUERY` → write whole matching rows to `related-deferrals.md`, `related-failures.md`, `related-knowledge.md` and `related-decisions.md` so shell-less reviewers inspect full row fields. The first writer resets the clamp log:``
- Step 5 loses the save of the two files and its paging instruction. A missing or unreadable `related-knowledge.md` or `related-decisions.md` is named in the reader's Context.
- The sentence about an unreadable `related-decisions.md` is a clause shared with `/bkit-design`, so it stays word for word. ``The same holds for `related-knowledge.md`.`` follows it on the same line. A trial run of the instruction tools on this wording, in memory, reported no clause finding, and the line needs no entry of its own. Naming both files inside the sentence was reported as a near-copy, and the sync rewrote it into broken text.

#### [MODIFY] `.bkit/core/prompts/bkit-plan-review-1.md` and `.bkit/core/prompts/bkit-plan-review-2.md`

- **Existence Check:** both files exist, with a line that forbids reading the ledger file.
- The line forbids reading a whole ledger instead, so a reviewer can search a ledger by key or word for a row the related files miss. The word count stays the same: 19 words in the first line, and 22 in the changed end of the second.
- A trial of both lines in a scratch copy, with the matching `.bkit/instructions.md` entry, passed `instructions.test.ts`, `instructions-coverage.test.ts` and the word limit check.
- `bkit-plan-review-1`: ``Read `related-knowledge.md` and `related-decisions.md`, never a whole ledger; then search it for a key or word, highest `ts` wins.``
- `bkit-plan-review-2`: the line keeps its start, which already says that the highest `ts` wins. It ends: ``the engine did the fold, so read its output in `related-knowledge.md`, never a whole ledger; search it for a key or word.``
- `bkit-plan-scope-check` does not change. No line of it forbids the ledger files, so it can search them too, and the heading above the list in `related-deferrals.md` says how.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

No file is replaced. These parts inside kept files go:

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| Raw-line matching in `ledgerScan`, and `LEDGER_SCAN_KEEP` (`context.ts`) | `queryLedger` with `terms`, and `SEARCH_KEEP` | DELETE | One search serves both commands (Task 3) |
| The save of active knowledge and decision rows in `/bkit-plan` Step 5 | The searches in Step 4 | DELETE | The files hold matches, not whole ledgers (Task 4) |
| The test `keeps a literal tab inside a matching JSONL line intact` (`context.test.ts`) | The test of a malformed line | DELETE | A raw tab inside a JSON string is malformed, and such a line is now reported (Task 3) |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | Done with this plan: the five `793-` rows on the `Ledger rows` line |
| `docs/testing.md` | The rows for `context.test.ts`, `ledgers.test.ts` and `ship-verdict.integration.test.ts` |
| `.bkit/core/.bkit/cli.md` | The `query` and `ledger-scan` rows, written by `pnpm cli:sync` |
| `.bkit/core/.bkit/jsonl.md` | § Read Idiom: a word search bullet beside `Filters` and `Brief listing` |
| `.bkit/core/.bkit/workflows.md` | The tracker note on `{QUERY}`, the ledger scan bullet, the clamp table row for `plan-fetch-context`, the `/bkit-plan` step table and the query route |
| `.bkit/core/.bkit/prompts.md` | The rows for `bkit-plan-review-1` and `bkit-plan-review-2`: they read the search output, and may search a ledger by key or word |
| `.bkit/core/.bkit/pipeline.md` | The fetch step of the `/bkit-plan` outline: it searches all four ledgers and adds the rows that name the issue or a changed file |

## Rollback Strategy

Code-only — `git revert` sufficient. No ledger row or stored field changes shape. A consumer that upgraded gets the old workflow text back with the next `bkit upgrade`.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Word search over current ledger rows, and its plan and ship readers

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Add a word search to the shared ledger read
  - **READ:** `docs/architecture.md`: where ledger reads and CLI verbs belong
  - **READ:** `ledgerScan` in `.bkit/core/engine/commands/workflow/context.ts`: the matching rule and notice to move
  - **UPDATE:** `LedgerQuery` in `.bkit/core/engine/ledgers/telemetry.ts`: the optional `terms`
  - **UPDATE:** `queryLedger` in `.bkit/core/engine/ledgers/telemetry.ts`: match every version of a key, return its current row, strongest first; export `SEARCH_KEEP` and `cutNotice`
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.test.ts`: the four tests below
  - **DONE WHEN:** `queryLedger` accepts `terms`, its result without `terms` is unchanged, the existing `queryLedger` tests pass unedited, and `pnpm build` has refreshed `dist/`
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `ranks current rows by how many search words they hold, newest first on a tie` fails on rows coming back oldest first with unmatched rows among them
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `needs two of several search words, or the sole word` fails on a row holding one of three words being returned
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `finds a key by the words of an older version and returns only its current row` fails on unrelated keys being returned beside the matching one
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `judges status on the current row of a matched key` fails on an unmatched ACTIVE row being returned

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Give `bkit ledgers query` the search words
  - **UPDATE:** `ledgersCommand` in `.bkit/core/engine/commands/workflow/ledgers.ts`: the `--terms` flag and the `notice` output
  - **UPDATE:** `query` in `.bkit/core/engine/commands/workflow/ledgers.ts`: pass the words on, page by 40 for a search, bind the cursor to the words, refuse a search with no word
  - **UPDATE:** `.bkit/core/engine/commands/workflow/ledgers.test.ts`: the four tests below
  - **DEPENDS ON:** 1
  - **DONE WHEN:** a search on any of the four ledgers returns at most 40 rows by default, strongest first, with `notice` naming the total only when rows remain; `--brief`, `--status` and `--key` work with it; and `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `query --terms returns the strongest 40 rows with a notice naming the total` fails on the flag being refused as unknown
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `query --terms searches the knowledge, decisions, deferrals and failures ledgers` fails on no ledger returning its matching row
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `query --terms pages on and refuses a cursor cut with other words` fails on no first page being returned
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `query --terms without a word says it needs one` fails on the message naming an unknown flag, not a missing word

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Move `bkit context ledger-scan` to the shared search, and add the rows that name the plan's issue or files
  - **READ:** `docs/security.md`: input checks for CLI flags
  - **READ:** `namesFeature` in `.bkit/core/engine/commands/workflow/ledgers.ts`: how a row names a feature or its issue
  - **READ:** `namedPaths` in `.bkit/core/engine/commands/workflow/ledgers.ts`: the paths a row names; `within` beside it matches a file or a folder above it
  - **READ:** `issueIdOf` in `.bkit/core/engine/commands/workflow/fids.ts`: the issue id of a feature id, for every tracker
  - **READ:** `docs/knowledge.jsonl`: the row `workflow-ledgers-importing-tests-closes-a-steps-cycle`, before adding the import from `context.ts` to `ledgers.ts`; do not import the other way
  - **READ:** `parsePlanBlocks` in `.bkit/core/engine/commands/workflow/plan-blocks.ts`: the files each task creates, updates or deletes
  - **UPDATE:** `featureDeferrals` in `.bkit/core/engine/commands/workflow/ledgers.ts`: unchanged itself; `rowsNamingPlan` is added and exported beside it
  - **UPDATE:** `ledgerScan` in `.bkit/core/engine/commands/workflow/context.ts`: read through `queryLedger` with an optional status; drop `LEDGER_SCAN_KEEP`
  - **UPDATE:** `contextCommand` in `.bkit/core/engine/commands/workflow/context.ts`: `--status` and `--plan` on `ledger-scan`, checked before the clamp log is emptied, the search notice and then the list appended after `clampFile`, the `named` output, and unreadable lines logged
  - **UPDATE:** `.bkit/core/engine/commands/workflow/context.test.ts`: fixture rows become valid ledger rows with `schema`, `kind` and `ts`, because `normalize` in `telemetry.ts` rebuilds a row without `schema` and the exact-text expectations would fail; the literal-tab test goes; the nine tests below are added. The plan draft of the #1156 fixture holds a format error outside its readable tasks
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: the pending-items test below
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `ledger-scan` writes each matching key once as its current row, `--plan` lists the three #1156 rows of the fixture although no search word matches them and its plan draft holds a format error, a refused `--plan` call leaves the artifact and the clamp log untouched, the search notice gives the real total of matching rows when the 50 KB cut applies too, a call without the new flags still writes `None.` when nothing matches, the clamp record keeps its shape, `dist/` is rebuilt, and `node dist/cli.js help` exits 0
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `writes every matching key once as its current row, words in an older version included` fails on replaced versions filling the list of 40
    - `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --status=ACTIVE leaves out a key whose current row is replaced` fails on the flag being refused as unknown
    - `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --plan lists the open deferrals that name the plan's issue or a file its tasks change` fails on the three rows of the #1156 fixture being absent, with the row that names only a folder above a changed file, and the `ENG-123` row for the feature id `eng-123-slug`
    - `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --plan leaves out closed rows and rows naming only a file a task reads` fails on no list being written
    - `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --plan cuts its list with a notice and keeps the issue's rows first` fails on no list and no notice being written
    - `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --plan keeps its whole list when the word matches exceed the 50 KB cut` fails on no list following the cut notice; its fixture has more than 40 matches, and it also expects the notice to give the rows left in the file and the real total of matches
    - `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --plan writes a row that also matches by words once, whole` fails on the flag being refused, so the row is not written at all
    - `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --plan refuses a missing plan file or a missing --fid and writes nothing` fails on the message naming an unknown flag, not the missing plan or the missing `--fid`
    - `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan reports a malformed matching line and does not write it, and still writes a row with a bad timestamp` fails on the malformed line being written to the file
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `the shipped pending-items line writes each deferral of the feature once, as its current row` fails on the replaced version of a deferral being written too

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Write the four related files in Step 4 of `/bkit-plan`
  - **READ:** `docs/testing.md`: the tier of a workflow line run through the built CLI
  - **READ:** `.bkit/core/engine/tools/instructions.test.ts`: the test `prompt and workflow ledger reads use brief with key or state why whole rows are needed`, which expects sub-step 3 of Step 4 to hold `context ledger-scan`, the word "whole" or "full", and a named reader
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: Step 4 runs the four searches in sub-step 3, each but the last ending with `|| exit $?`, and requires the four files; Step 5 loses the save and its paging instruction, and names a missing or unreadable file in the reader's Context, with the wording in `Workflows and Prompts`
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-review-1.md`: forbid reading a whole ledger and allow a text search by key or word, with the line in `Workflows and Prompts`
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-review-2.md`: the same change on its knowledge line
  - **UPDATE:** `.bkit/core/engine/audits/workflows/question-option-format.test.ts`: the plan half of the decision-context test, with every replaced, kept and added expectation in `Sensitive-file changes`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: the plan test below
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: lowered from the value on `dev` at build time by `pnpm bkit:text:ceiling lower --worktree`, which counts unstaged edits, only after the owner approved it
  - **DEPENDS ON:** 3
  - **DONE WHEN:** Step 5 of `/bkit-plan` holds no `ledgers query` call, Step 4 names each of the four files as a search output and as a required artifact, the reviewers' `Read:` lines are unchanged, the prompts' word count is unchanged, `pnpm bkit:text:ceiling check` passes, the audit tests under `.bkit/core/engine/audits/` pass, and so does the `instructions.test.ts` test under `READ`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `decision context reaches design and plan readers on every dispatch` fails on the plan still saving every active decision with a query, Step 5 not naming an unreadable `related-knowledge.md`, and the reviewer prompts not allowing a text search by key or word
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `the shipped plan Step 4 searches write the four related files with only matching rows` fails on Step 4 holding no search for the knowledge and decisions files

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Bring the docs and the generated copies in line, and try the packed package
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: the word search in § Read Idiom
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the five passages in `Documentation Updates`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated by `pnpm cli:sync`
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: how the two plan reviewers read the ledgers
  - **UPDATE:** `.bkit/core/.bkit/pipeline.md`: the fetch step of the `/bkit-plan` outline
  - **UPDATE:** `docs/testing.md`: the rows of the three changed test files
  - **READ:** `docs/knowledge.jsonl`: the rows `instructions-store-clause-text-and-local-entries-need-hand-edits` and `renumbering-a-workflow-leaves-instructions-md-local-entries-stale`
  - **UPDATE:** `.bkit/instructions.md`: the two deletions and two replacements in `Sensitive-file changes`, by hand, then `pnpm instructions:sync`, after its report shows only the expected sentences; the clause `workflow-related-decisions-unreadable` stays as it is
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: regenerated
  - **DEPENDS ON:** 2, 4
  - **DONE WHEN:** `jsonl.md` § Read Idiom shows `--terms`; `workflows.md` no longer describes the `awk` scan, and its `plan-fetch-context` row names the four related files; `cli.md` lists the new flags; `pipeline.md` names the four ledgers in the fetch step; the two reviewer rows of `prompts.md` name the search by key or word; the `docs/testing.md` rows name the search, `--plan` and the plan Step 4 lines; a second `pnpm instructions:sync` prints nothing; `instructions.test.ts` and `instructions-coverage.test.ts` pass; `pnpm bkit:generate` leaves no further change; the installed copies of the changed workflow, prompts and catalogs match their sources; `pnpm bkit:text:ceiling check` and `pnpm bkit:lint:prose` pass; and from the packed tarball, installed in an empty folder outside the repository, `bkit install`, `bkit upgrade` and `bkit check` pass and `bkit ledgers query --terms` finds a row
  - **TEST FIRST:** n/a — docs, generated copies and a packaging check, with no behaviour change

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 6 start -->

- [x] **TASK 6:** A plan for an issue misses the open deferrals that name it as `ISSUE-N` or by its URL, so reviewers never see work already deferred to that issue
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:2976` · **Round:** 1
  - **DONE WHEN:** `rowsNamingPlan` ranks a row as an issue row when a `references` entry names the issue as `N`, `#N`, `ISSUE-N`, the Linear or Jira key, or the issue's tracker URL (`issueRefs` in `fids.ts` already reads `ISSUE-N` and the three trackers' URLs); a longer number and a URL to another repository's issue still do not match; `featureDeferrals` and `bkit ledgers triage` behave as before; and `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --plan lists the open rows that name the issue as ISSUE-N or by its tracker URL` fails on the rows with `ISSUE-1156`, `https://github.com/o/r/issues/1156` and, for `eng-123-slug`, `https://linear.app/acme/issue/ENG-123/title` being absent from the list

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [x] **TASK 7:** A plan that changes a file misses the open deferrals that name it as `file#symbol`, so known open problems in that file stay hidden from reviewers
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:2977` · **Round:** 1
  - **DONE WHEN:** `rowsNamingPlan` cuts a `#…` suffix from a row's path before it compares it, so such a row is listed as naming the exact file; `pathToken` and `bkit ledgers triage` behave as before; and `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --plan lists a row that names a symbol or heading of a changed file after a #` fails on the row with the reference `.bkit/core/workflows/bkit-plan.md#Step 4` being absent from the list

<!-- bkit:task 7 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Landing review of the first group

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Count every row given so far in the search notice, and pin the link forms, the listed row the 50 KB cut drops, and the best-version rank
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
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 2 findings

<!-- bkit:task 9 start -->

- [x] **TASK 9:** A plan that changes a file misses the open deferrals that name it only in `source`, the field where bkit stores each deferred challenge finding's file, so reviewers do not see most known open problems in that file
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:2983` · **Round:** 2
  - **DONE WHEN:** `rowsNamingPlan` also reads the path in a row's `source`, with its `:line` or `#…` suffix cut, so such a row is listed as naming the exact file; `bkit ledgers triage` and `featureDeferrals` behave as before; and `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --plan lists a row that names a changed file only in its source field` fails on the row with the source `.bkit/core/workflows/bkit-plan.md:402`, and no path in `references` or `remediation`, being absent from the list

<!-- bkit:task 9 end -->
<!-- bkit:group 4 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** unreadable ledger lines are logged by line number.
- [ ] **Update documentation:** the affected docs are rewritten to match.

**Integration shape (advice only):** one PR for the whole group.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `bkit check` pass.
- [ ] **Test Synchronization:** the `ledger-scan` tests keep their expectations on valid fixture rows, the two on the cut notice included, because its text does not change. Only the literal-tab test goes (`Supersession Inventory`). The project has no E2E tier.
- [ ] **Search time:** on the built code, time reading each of the four ledgers and calling `queryLedger` from `dist/ledgers/telemetry.js` with three search words, as the median of 15 runs, and add the four medians. Record the sum in the pull request beside the planned 59.5 ms. **If** it is above 120 ms, twice the planned figure → the orchestrator appends a new `793-no-search-index-measured` row with the figure and asks the owner whether an index is needed before the merge.
- [ ] **Build Configuration:** test files stay out of `dist/`, as today.
- [ ] **Unit (`telemetry.test.ts`, `ledgers.test.ts`, `context.test.ts`, `question-option-format.test.ts`):** the matching rule, the two commands and the workflow text. Each test writes its own ledger in a temporary folder.
- [ ] **Integration (`ship-verdict.integration.test.ts`):** the shipped plan and ship lines through the built CLI, on a temporary checkout.
- [ ] **Run all tests:** `pnpm test:coverage:unit` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Run `node dist/cli.js ledgers query --ledger=decisions --status=ACTIVE --terms="keyword search ledger" --brief`. The list holds at most 40 rows, and the notice gives the total when it was cut.
- [ ] **Step 2:** Run `node dist/cli.js context ledger-scan` with the six words of the #1156 run, `--source=docs/deferrals.jsonl`, `--fid=1156-update-step-engine`, `--plan=docs/plans/202612/logs/1156-update-step-engine/plan-v1-draft.md`, a `--step` and an `--artifact` under `tmp/`. The file lists the three missed rows.
- [ ] **Step 3:** In the next real `/bkit-plan` run, compare the sizes of the four related files with the 1.8 MB of the #1156 run.
