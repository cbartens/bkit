# Brief: group 1 — Word search over current ledger rows, and its plan and ship readers (tests)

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

- Group 1: Word search over current ledger rows, and its plan and ship readers — this group
  - TASK 1: Add a word search to the shared ledger read — open
  - TASK 2: Give `bkit ledgers query` the search words — open
  - TASK 3: Move `bkit context ledger-scan` to the shared search, and add the rows that name the plan's issue or files — open
  - TASK 4: Write the four related files in Step 4 of `/bkit-plan` — open
  - TASK 5: Bring the docs and the generated copies in line, and try the packed package — no tests to write (code step still open)

### Skills to read

- `.agents/skills/test-driven-development/SKILL.md`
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
- `.agents/skills/verification-before-completion/SKILL.md`

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add a word search to the shared ledger read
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

- [ ] **TASK 2:** Give `bkit ledgers query` the search words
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

- [ ] **TASK 3:** Move `bkit context ledger-scan` to the shared search, and add the rows that name the plan's issue or files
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

- [ ] **TASK 4:** Write the four related files in Step 4 of `/bkit-plan`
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

### Derived Test Matrix rows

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

### Planned tests that already exist

- TASK 4 `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `decision context reaches design and plan readers on every dispatch` — exists at `.bkit/core/engine/audits/workflows/question-option-format.test.ts:1263`; update that test in place: add expectations, never remove or loosen one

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
