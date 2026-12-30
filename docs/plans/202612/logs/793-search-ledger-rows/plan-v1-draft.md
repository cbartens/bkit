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
- A median of 109 open deferrals name a plan's issue or one of the files its tasks change. As one-line entries, 4 of the 43 plans exceed the 200-line or 50 KB budget.

**Related Issues:**

- #793 — Search current ledger rows by keyword and move plan and ship readers (open) — https://github.com/cbartens/bkit/issues/793
- #546 — Feature: Knowledge store ledger upgrade bkit brain (open) — https://github.com/cbartens/bkit/issues/546
- #791 — Load only the ledger rows that touch the task's files (open) — https://github.com/cbartens/bkit/issues/791
- #794 — Add an optional qmd template for search by meaning over brain rows (open) — https://github.com/cbartens/bkit/issues/794
- #795 — Merge the four ledgers into docs/brain.jsonl with a migration (open) — https://github.com/cbartens/bkit/issues/795
- #1024 — Ledger query: filter the knowledge ledger, do not print it all (closed) — https://github.com/cbartens/bkit/issues/1024
- #1147 — Manage: v7 milestone (open) — https://github.com/cbartens/bkit/issues/1147
- #1156 — Update step: engine judges whether each review finding was applied (open) — https://github.com/cbartens/bkit/issues/1156
- #1180 — Rules: one decision order for all agents, Project Goals break ties (closed) — https://github.com/cbartens/bkit/issues/1180
- #1372 — Feature: Decide when each workflow searches for related context (open) — https://github.com/cbartens/bkit/issues/1372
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
- **WHEN** an open deferral names the plan's issue, or a file the plan's tasks change **→ THEN** it is in `related-deferrals.md`, whatever the search words were.
- **WHEN** `/bkit-ship` writes `ship-pending-items.md` **→ THEN** it holds each deferral of the feature once, as its current row.
- **IF** a ledger line cannot be read **→ THEN** the command reports its line number and still returns the other rows.
- **IF** nothing matches **→ THEN** the file says `None.`

### Concrete Example

**Setup:** An agent runs `/bkit-plan` for issue #1156. The plan's tasks change `.bkit/core/workflows/bkit-plan.md`. The search words are the six compound words of the real run. Three open deferrals name #1156, and no row holds two of the words.

**Steps:**

1. Step 4 runs the deferral search with the words and the plan draft → the engine reads the issue number from the feature id and the changed files from the plan's tasks.
2. No row matches by words → the file lists the open rows that name the issue or a changed file, one line each with key, status and summary, issue rows first.
3. A reviewer reads `related-deferrals.md` → it sees all three rows, and opens one in full by searching the ledger for its key.

**Outcome:** The three deferrals the real run missed are in front of the reviewers.

### Edge Cases

The design's Key Edge Cases cover the merge, links, brain update and context loading. None is in the scope of WS-9, and the issue lists none.

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| More than 40 rows match by words | The 40 strongest are kept, and the notice gives the total and says the rest was not read. |
| The 40 rows exceed 50 KB | The existing artifact cut applies with its own notice, as today. |
| A key's older version matches and its current row is `SUPERSEDED`, with `--status=ACTIVE` | The key is left out. No older version is returned. |
| A row matches by words and also names the plan's issue | It appears once, whole. |
| Rows that name the issue or files exceed 200 lines or 50 KB | Issue rows come first, the list is cut, and a notice gives the total. |
| The plan draft holds a format error | The tasks that can be read still supply their files. |
| `--plan` names a missing file, or is given without `--fid` | Exit 2 with the reason. No artifact is written. |
| `--terms` holds no word | `ledgers query` exits 2. `ledger-scan` finds no word match, as today. |
| The ledger file is missing | `ledger-scan` writes `None.`; `ledgers query` reports coverage `missing`, as today. |
| A ledger line is malformed | It is reported by line number and never written to the artifact. |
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
| The list of naming rows is cut with a notice, issue rows first | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 3 |
| A missing plan file is refused and nothing is written | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 3 |
| A malformed line is reported and never written | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 3 |
| The shipped `/bkit-ship` pending-items line, run through the built CLI, writes each deferral of the feature once | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 3 |
| Reviewers still get the decisions file, now from the search | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | 4 |
| The shipped `/bkit-plan` Step 4 lines, run through the built CLI, write the four related files | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 4 |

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
- `ledger-scan` no longer writes a malformed line. It reports the line number instead.
- `related-knowledge.md` and `related-decisions.md` change from one YAML-like listing of every active row to the JSON lines that match. `/bkit-plan` writes them in Step 4 instead of Step 5.

**Sensitive-file changes:**

- `scripts/gate/bkit-text-ceiling.json` (Task 5): `pnpm bkit:text:ceiling lower` reduces `workflows.ceiling` to the new word count of the workflows. The check fails when the count is below the limit too, so a shorter `/bkit-plan` needs this. No limit is raised. NOT YET APPROVED
- `.bkit/core/engine/audits/workflows/question-option-format.test.ts` (Task 4): in the test `decision context reaches design and plan readers on every dispatch`, the plan half expects `context ledger-scan` with `--source=docs/decisions.jsonl` to write `related-decisions.md`, and drops its paging expectation. The design half and every other test stay. NOT YET APPROVED
- `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt` (Task 5): regenerated from the changed `/bkit-plan`, as the baseline its render check compares. NOT YET APPROVED
- `.bkit/instructions.md` (Task 5): `pnpm instructions:sync` records the changed reviewer and workflow sentences in the store its check compares. NOT YET APPROVED

I checked every other file of the plan. `telemetry.ts`, `ledgers.ts` and `context.ts` hold ledger reads and artifact writes; the edits touch no gate, guard or verdict in them. No CI workflow, hook, permission, secret, release or `package.json` file changes.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** [check this first] the ledger name is the kind filter, because each of the four ledgers holds one kind of row → if one call must search several ledgers at once, `ledgers query` needs a list of ledgers and a mixed ranking.
- **Assumption:** [check this first] the plan draft at Step 4 names its changed files in task blocks the engine can read → if not, only rows naming the issue are added. All 43 replayed drafts had readable tasks, 3 of them with format errors elsewhere.
- **Assumption:** the other builds of run #1147 land first and leave Steps 4 and 5 of `/bkit-plan` as they are → if they change those steps, Task 4 needs a fresh read of both.
- **Q1 — Match older versions of a row:** Should a search also find an entry through words that only an older version of it holds? An earlier recorded decision says the search reads current rows only, and holds unless a measurement shows a gap. The replay of 43 recent plans shows one: 13 matches would vanish from the files even with today's tie order. → The owner or the manager confirms.
  - A) Match every version, and return only the current row — keeps every row the files hold today; a few results show no search word in the text returned.
  - B) Match current rows only — follows the recorded decision as written and saves a few lines of code; drops those matches, against criterion 3.
  - Recommended: A) Match every version, and return only the current row — `Decision order` step 6: more reliable, at the same speed. It refines `546-brain-design-15` and is recorded as `793-search-matches-every-version-writes-current-row`.
  - Default if unanswered: the plan assumes A
- **Q2 — Knowledge rows that name the plan's files:** Should the reviewers' knowledge file also list lessons that name a file the plan changes, when the search words miss them? With words alone, the file is empty for 22 of 43 recent plans, and today reviewers get every lesson. → The owner or the manager confirms that "the plan's query" covers the plan's files.
  - A) List them too, one line each — a median of 37 rows and 9 KB more, and past lessons still reach the reviewers.
  - B) Search words only — the smallest file, and half of all plans are reviewed with no lessons at all.
  - Recommended: A) List them too, one line each — `Decision order` step 4, goal `Quality code out`: a reviewer who sees no lesson cannot flag a repeated mistake.
  - Default if unanswered: the plan assumes A
- **Q3 — The ship sweep of unfinished work:** Before a merge, one ship agent checks for unfinished work and is told to read the whole deferrals ledger, 1.6 MB. Should this change give it only the rows of the run? The issue asks the question but has no criterion for it. → The owner decides, because it widens the scope.
  - A) Leave it, and file a follow-up — this change stays at the five files the issue names; each ship keeps the long read until then.
  - B) Change it here — saves the read now; adds a prompt and workflow change to the step that can block a merge.
  - Recommended: A) Leave it, and file a follow-up — `Decision order` step 9, `Scope discipline`: no success criterion covers it. The engine already picks the run's rows in `bkit ledgers triage`, so the follow-up is small.
  - Default if unanswered: the plan assumes A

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

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Give the ship sweep only the run's deferrals | #793 § Open questions | `docs/deferrals.jsonl` reads in `/bkit-ship` Step 5 | Keep out; file a follow-up (Q3) |
| Point `Check gotchas first` at the word search | #791 | The rule tells every agent to list all active lessons | Keep out; #791 owns that rule |
| Call the search from the context list | #1379, #1380 | `bkit ledgers query --terms` | Keep out; the issue plans nothing for later callers |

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
- [ ] **Project Context:** decisions `546-brain-design-15`, `546-brain-design-16` and `546-jsonl-ledgers-stay-the-store-memory-tools-index-only` are read.
- [ ] **Project Documents:** assessed in `Documentation Consultation`. The test tiers match `docs/testing.md`.
- [ ] **Prerequisite Plans:** None. The builds of run #1147 that change `.bkit/core/workflows/bkit-build.md`, `.bkit/core/engine/commands/workflow/` and the `manage` prompts land first. They share no function with this plan, so rebase and rebuild `dist/`.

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
| Rows naming an issue or files | `.bkit/core/engine/commands/workflow/ledgers.ts` | `grep -n "fidIssue\|namesFeature\|namedPaths\|featureDeferrals\|briefRow"`; `parsePlanBlocks` references | `namesFeature` and `fidIssue` — the issue match; `briefRow` — the one-line form; `parsePlanBlocks` — the task files; `featureDeferrals` — deferrals only, and closed rows too | EXTEND | One function beside `featureDeferrals` joins these helpers |
| Workflow lines run through the built CLI | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | `ls .bkit/core/engine/audits/workflows/`; `grep -n "extractStepLine"` | `extractStepLine` — takes any workflow file and step | EXTEND | Two cases reuse it |

## Architecture & Component Changes

**Ledger rows:** `793-search-is-terms-on-ledgers-query`, `793-no-search-index-measured`, `793-search-matches-every-version-writes-current-row`, `793-plan-search-adds-rows-naming-issue-or-files`, `793-plan-ledger-searches-run-in-fetch-context`, `793-oos-one-merged-ledger-file`, `793-oos-search-by-meaning`, `793-oos-design-related-decisions-reader`, `546-fts5-until-measured-ranking-gap`

### Database Migrations

None. No ledger file is rewritten, and no upgrade migration is needed: agents read the old and the new related files the same way.

### Ledger Engine

#### [MODIFY] `.bkit/core/engine/ledgers/telemetry.ts`

- **Existence Check:** the file exists, with `LedgerQuery` and `queryLedger`.
- `LedgerQuery` gains `terms?: string`. Words split on spaces, repeats dropped, case ignored, matched as plain text in the whole line. Two words must match, or the sole one: the rule `ledgerScan` has today.
- `queryLedger` counts words per line while it parses, and keeps each identity's best line. After the fold it drops unmatched identities, applies `key` and `status` to the current row, and sorts by word count, then by the best line's position, newest first. Without `terms` the result is unchanged.
- It exports the search cap (`SEARCH_KEEP`, 40) and `cutNotice(kept, total)`, so both commands print one notice: the text `ledgerScan` prints today, with "rows" for "lines".

### CLI

#### [MODIFY] `.bkit/core/engine/commands/workflow/ledgers.ts`

- **Existence Check:** the file exists, with `ledgersCommand`, `query`, `featureDeferrals`, `namesFeature` and `briefRow`.
- `ledgers query` gains `--terms`. The page size defaults to `SEARCH_KEEP` for a search and stays 200 otherwise. The words join the cursor's filter id. `notice` is set when rows remain. A `--terms` with no word exits 2.
- New exported `rowsNamingPlan(rows, {fid, files})` beside `featureDeferrals`. It returns the open rows (`OPEN`, `TRIAGED` or `ACTIVE`, with the kind's default for a row without one) that name the feature or its issue in `key` or `references`, or hold one of `files` in their text. Issue rows come first, then more files named, then newest.

#### [MODIFY] `.bkit/core/engine/commands/workflow/context.ts`

- **Existence Check:** the file exists, with `contextCommand`, `ledgerScan`, `LEDGER_SCAN_KEEP` and `clampFile`.
- `ledgerScan` takes its rows from `queryLedger` and writes each as one JSON line. `LEDGER_SCAN_KEEP` gives way to `SEARCH_KEEP`.
- `ledger-scan` gains `--status`, and `--plan`, which needs `--fid`. The files are those the plan's tasks create, update or delete.
- Order of work: write the word matches, apply `clampFile`, then append the naming rows under a heading that says how to read one whole. This keeps the 50 KB cut from dropping them. They have their own limit of 200 lines and 51,200 bytes, with a notice. A row already written whole is not listed again. With no word match, the list stands alone; with neither, the file says `None.`
- The recorded source command includes the new flags. Unreadable lines are logged by number.

### Workflows and Prompts

#### [MODIFY] `.bkit/core/workflows/bkit-plan.md`

- **Existence Check:** the file exists, with Step 4 — Fetch Context and Step 5 — Review Plan.
- Step 4 runs four searches with one `QUERY`: deferrals with `--plan`, failures, knowledge with `--status=ACTIVE --plan`, and decisions with `--status=ACTIVE`. `steps finish` requires all four files.
- Step 5 loses the save of the two files and its paging instruction. A missing or unreadable `related-knowledge.md` or `related-decisions.md` is named in the reader's Context.

#### [MODIFY] `.bkit/core/prompts/bkit-plan-review-1.md` and `.bkit/core/prompts/bkit-plan-review-2.md`

- **Existence Check:** both files exist, with a line that forbids reading the ledger file.
- The line forbids reading a whole ledger instead, so a reviewer can look up one listed key with its text search. The word count stays the same.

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

## Rollback Strategy

Code-only — `git revert` sufficient. No ledger row or stored field changes shape. A consumer that upgraded gets the old workflow text back with the next `bkit upgrade`.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Word search over current ledger rows, and its plan and ship readers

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
  - **READ:** `parsePlanBlocks` in `.bkit/core/engine/commands/workflow/plan-blocks.ts`: the files each task creates, updates or deletes
  - **UPDATE:** `featureDeferrals` in `.bkit/core/engine/commands/workflow/ledgers.ts`: unchanged itself; `rowsNamingPlan` is added and exported beside it
  - **UPDATE:** `ledgerScan` in `.bkit/core/engine/commands/workflow/context.ts`: read through `queryLedger` with an optional status; drop `LEDGER_SCAN_KEEP`
  - **UPDATE:** `contextCommand` in `.bkit/core/engine/commands/workflow/context.ts`: `--status` and `--plan` on `ledger-scan`, the list appended after the cut, the `named` output, and unreadable lines logged
  - **UPDATE:** `.bkit/core/engine/commands/workflow/context.test.ts`: fixture rows become valid ledger rows with `kind` and `ts`; the literal-tab test goes; the seven tests below are added
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: the pending-items test below
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `ledger-scan` writes each matching key once as its current row, `--plan` lists the three #1156 rows of the fixture although no search word matches them, a call without the new flags still writes `None.` when nothing matches, the clamp record keeps its shape, and `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `writes every matching key once as its current row, words in an older version included` fails on replaced versions filling the list of 40
    - `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --status=ACTIVE leaves out a key whose current row is replaced` fails on the flag being refused as unknown
    - `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --plan lists the open deferrals that name the plan's issue or a file its tasks change` fails on the three rows of the #1156 fixture being absent
    - `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --plan leaves out closed rows and rows naming only a file a task reads` fails on no list being written
    - `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --plan cuts its list with a notice and keeps the issue's rows first` fails on no list and no notice being written
    - `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --plan refuses a plan it cannot find and writes nothing` fails on the message naming an unknown flag, not the missing plan
    - `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan reports a malformed matching line and does not write it` fails on the malformed line being written to the file
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `the shipped pending-items line writes each deferral of the feature once, as its current row` fails on the replaced version of a deferral being written too

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Write the four related files in Step 4 of `/bkit-plan`
  - **READ:** `docs/testing.md`: the tier of a workflow line run through the built CLI
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: Step 4 runs the four searches and requires the four files; Step 5 loses the save and its paging instruction, and names a missing or unreadable file in the reader's Context
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-review-1.md`: forbid reading a whole ledger, so one listed key can be looked up
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-review-2.md`: the same change on its knowledge line
  - **UPDATE:** `.bkit/core/engine/audits/workflows/question-option-format.test.ts`: the plan half of the decision-context test
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: the plan test below
  - **DEPENDS ON:** 3
  - **DONE WHEN:** Step 5 of `/bkit-plan` holds no `ledgers query` call, Step 4 names each of the four files as a search output and as a required artifact, the reviewers' `Read:` lines are unchanged, the prompts' word count is unchanged, and the audit tests under `.bkit/core/engine/audits/` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `decision context reaches design and plan readers on every dispatch` fails on the plan still saving every active decision with a query
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `the shipped plan Step 4 searches write the four related files with only matching rows` fails on Step 4 holding no search for the knowledge and decisions files

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Bring the docs and the generated copies in line, and try the packed package
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: the word search in § Read Idiom
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the five passages in `Documentation Updates`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated by `pnpm cli:sync`
  - **UPDATE:** `docs/testing.md`: the rows of the three changed test files
  - **UPDATE:** `.bkit/instructions.md`: synced by `pnpm instructions:sync`, after its report shows only the expected sentences
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: regenerated
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: lowered by `pnpm bkit:text:ceiling lower`, only after the owner approved it
  - **DEPENDS ON:** 2, 4
  - **DONE WHEN:** `pnpm bkit:generate` leaves no further change, the installed copies of the changed workflow, prompts and catalogs match their sources, `pnpm bkit:text:ceiling check` and `pnpm bkit:lint:prose` pass, and the packed tarball, installed in an empty folder, finds a row with `bkit ledgers query --terms`
  - **TEST FIRST:** n/a — docs, generated copies and a packaging check, with no behaviour change

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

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
- [ ] **Test Synchronization:** the `ledger-scan` tests keep their expectations on valid fixture rows. The project has no E2E tier.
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
