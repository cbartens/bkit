Verdict: CONCERNS
Failures: 4
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

## CRITICAL

- **Task 4 cannot finish before Task 5 has run.** Its `DONE WHEN` needs every audit test under `.bkit/core/engine/audits/` to pass, but one of them compares the workflow word count with the committed ceiling and also fails when the count is lower. Task 4 shortens `/bkit-plan`, and only Task 5, which depends on Task 4, lowers the ceiling. Move the ceiling change into Task 4, or limit Task 4's `DONE WHEN` to the two audit test files it edits. Also write the command as `pnpm bkit:text:ceiling lower --worktree`: plain `lower` counts staged text, and build subagents do not stage. (plan edit)
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:478`
  **Confidence:** likely
  **Evidence:** plan lines 172, 478, 494 and 495; `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts:1179-1188` runs `check` on the real repo; `scripts/gate/bkit-text-ceiling.mjs:422` (below the ceiling fails) and `:9` (`--worktree`); knowledge key `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`
- **The rule for matching a row to a file departs from two recorded decisions and names neither.** `rowsNamingPlan` keeps a row that holds a changed file anywhere in its text. The recorded rule selects by overlap between a row's `references` paths and the task's files, and ranks exact file, then nearer folder, then farther folder. A row that references only a folder above a changed file would be missed, although criterion 4 speaks of "surfaces". Open issue #791 owns this same filter and asks for no second way to select rows. Either match on paths with the existing `namedPaths` and `within` helpers, folders included, or name both keys and ask an open question that says why text matching is better. The Reuse Inventory searched for `namedPaths` but does not say why it is not used. (plan edit)
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:351`
  **Confidence:** likely
  **Evidence:** ACTIVE decision keys `546-ledger-rows-carry-supersedes-and-dependson-links` (`related-decisions.md:6729-6745`) and `546-brain-design-14` (`related-decisions.md:7647-7661`); #791 § Success criteria and § Decisions already made; `.bkit/core/engine/commands/workflow/ledgers.ts:2953` (`namedPaths`) and `:2979` (`within`); plan line 325
- **`pnpm instructions:sync` cannot make the `.bkit/instructions.md` change that Task 5 relies on.** The sync only refreshes a line reworded in place. It leaves a deleted line, a new line and a clause's own text for a person to edit. Task 4 deletes the two Step 5 save lines, which the store copies, and rewords the line that the shared clause `workflow-related-decisions-unreadable` holds for both `/bkit-design` and `/bkit-plan`. Task 5 must list the hand edits: the local entries to delete, add or reword, and whether `/bkit-plan` leaves that clause or the clause text changes for both. `Sensitive-file changes` must show the same exact edits, because the session prompt asks for each sensitive file "with its exact change" and the owner approves from that list. (plan edit)
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:492`
  **Confidence:** likely
  **Evidence:** plan lines 175, 367 and 492; `.bkit/core/engine/tools/instructions.ts:1676-1683`; `.bkit/instructions.md:6498-6505`, `:11914`, `:11941`, `:11942` and `:12977`; `plan-input-1.md:15`; knowledge keys `instructions-store-clause-text-and-local-entries-need-hand-edits` and `renumbering-a-workflow-leaves-instructions-md-local-entries-stale`
- **Four promised behaviours have no test row.** The matrix needs one row per testable behaviour, and the build writes only the tests the matrix names, so these would ship untested: a row that matches by words and also names the issue appears once; the naming list survives the 50 KB cut of the word matches; a plan draft with a format error still supplies its readable files; `--plan` without `--fid` exits 2. Task 3 has 8 tests and the cap is 10, so add the first two as new rows, put a format error in the draft of the #1156 fixture, and widen the refusal test to cover the missing `--fid`. (plan edit)
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:125`
  **Confidence:** likely
  **Evidence:** plan lines 112, 114, 115 and 358 against the matrix at lines 127-144 and Task 3's tests at lines 457-464

## OPTIONAL

- **The re-review will read ledger files built from the first draft.** Today Step 5 saves the knowledge and decisions files again in each review round. After Task 4 the second round reads what Step 4 matched against `plan-v1-draft.md`, so files and decisions added by the first review are not covered. The owner's overview on #1372 accepts this for the later design ("Later review rounds use the same summary"). State the change under `Changed behaviour`, with that reason, or run the searches again for round 2.
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:168`
  **Confidence:** likely
  **Evidence:** `.bkit/core/workflows/bkit-plan.md:389-406`; `plan-related-issues.md:2087`; `.agents/rules.md` § Contract changes (trace the remediation path)
- **The new notice wording breaks two existing expectations the plan says stay.** `cutNotice` prints "rows" where today's text says "lines", and two `ledger-scan` tests expect "matching lines". Keep the old word, or list both expectation edits in Task 3 and correct the `Test Synchronization` line.
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:343`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/context.test.ts:687-689` and `:743`; plan lines 452 and 534
- **The prompt catalog is missing from the documentation updates.** The project rule `Index updates` asks for `.bkit/core/.bkit/prompts.md` to change with any prompt edit, and Task 4 edits two prompts. Add it to Task 5, or say that its rows for the two reviewers were checked and stay true.
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:392`
  **Confidence:** likely
  **Evidence:** `.agents/rules.md:232`; `.bkit/core/.bkit/prompts.md:206-207` and `:400-401`
- **A reviewer who looks up one key in the ledger file can read a replaced version.** The file holds every version of a key, and the new prompt line only forbids reading it whole. Say in the same line that the row with the highest `ts` is the current one. `bkit-plan-scope-check` also reads `related-deferrals.md`, now partly one-line entries, and the plan does not say whether it may look up a key.
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:372`
  **Confidence:** likely
  **Evidence:** `.bkit/core/prompts/bkit-plan-review-1.md:75`; `.bkit/core/prompts/bkit-plan-review-2.md:78`; `.bkit/core/workflows/bkit-plan.md:418`
- **"Never written" holds for only two of the four kinds of unreadable line.** `queryLedger` reports a row with a bad timestamp or a missing key, but still returns it. Say that the edge case means lines that are not valid JSON objects, and what `ledger-scan` does with the other two.
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:118`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/ledgers/telemetry.ts:2690-2704`
- **An existing test fixes the shape of the Step 4 text that Task 4 rewrites.** It reads sub-step 3 of `/bkit-plan` Step 4 and expects `context ledger-scan`, the word "whole" or "full", and a named reader such as "reviewer". It sits outside the audit folder that Task 4 checks. Add it to Task 4 as a `READ:` line, so the four searches stay in sub-step 3.
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:472`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/tools/instructions.test.ts:2040-2048`
- **The search returns whole rows by default, and the plan does not name the decision about that.** ACTIVE key `1024-ledger-query-one-line-default-full-flag` says one line per row by default. #791 records the owner on 2026-12-29 keeping `--brief` opt-in, which supports the plan. Name both in `Alternative Approaches & Recommendations`, so the default reads as a choice.
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:350`
  **Confidence:** likely
  **Evidence:** `related-decisions.md:13149-13161`; `plan-related-issues.md:2861`
- **Q2 does not tell the owner that its default stretches a criterion.** Criterion 2 says the knowledge file holds "only the rows that match the plan's query". Option A also lists rows that match no search word. Q1 says which option goes against criterion 3; say the same for Q2 option A and criterion 2.
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:200`
  **Confidence:** likely
  **Evidence:** plan lines 75, 196 and 199-203

## OUT OF SCOPE

None

## SUGGESTED SCOPE EXPANSION

- `1102-ledgers-summaries-good-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-2299` (open `LOW` deferral on `briefRow`: null keys and summaries that are not text). Source: `related-deferrals.md:5`. The plan reuses `briefRow` for the naming list. Recommendation: list it as a candidate and keep it out unless the owner pulls it in.
- The file filter of #791 — Load only the ledger rows that touch the task's files. Source: `plan-related-issues.md:2810`. It overlaps `rowsNamingPlan`; the plan lists #791 only for `Check gotchas first`. Recommendation: list the overlap, and keep the `ledgers query` file filter in #791.
