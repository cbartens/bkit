Verdict: CONCERNS
Failures: 3
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Regression risk — touched surfaces, backwards compatibility, design-coverage.

## Surface-Area Map

<!-- prettier-ignore -->
| Task | Touches | Consumers | Risk |
| --- | --- | --- | --- |
| 1 | `LedgerQuery` and `queryLedger` in `.bkit/core/engine/ledgers/telemetry.ts:2681`; new `SEARCH_KEEP` and `cutNotice` | `ledgers.ts:2532`, `decisions.ts:942,950,1125`, `audit-report.ts:315`, and `context.ts` after Task 3. Every current caller passes no `terms` | High: shared read. The path without `terms` stays unchanged, and the existing tests must pass unedited |
| 2 | `query` and `ledgersCommand` in `.bkit/core/engine/commands/workflow/ledgers.ts:2504`: `--terms`, `notice`, cursor filter id, page size | Rules, prompts and workflows that call `bkit ledgers query`, all without `--terms` | Medium: additive output key and flag |
| 3 | `ledgerScan`, `LEDGER_SCAN_KEEP` and the `ledger-scan` verb in `.bkit/core/engine/commands/workflow/context.ts:2174-2218,3133-3187`; new `rowsNamingPlan` in `ledgers.ts`; a new `context.ts` import of `ledgers.ts` | `/bkit-plan` Step 4 and `/bkit-ship` Step 6, then the three plan reviewers and `bkit-ship-update-docs`. `steps finish` reads the clamp records and does not cut the file again | High: changes what an existing command writes. Two built-CLI tests cover it |
| 4 | `.bkit/core/workflows/bkit-plan.md` Steps 4 and 5; `bkit-plan-review-1.md:75`; `bkit-plan-review-2.md:78`; two audit test files | Host mirrors, `.bkit/instructions.md`, the render snapshot, the word ceiling, and every consumer's `/bkit-plan` run after an upgrade | High: shipped workflow text that programs and other files check |
| 5 | `jsonl.md`, `workflows.md`, `cli.md`, `docs/testing.md`, `.bkit/instructions.md`, `bkit-plan.none.txt`, `scripts/gate/bkit-text-ceiling.json` | `instructions.test.ts`, `instructions-coverage.test.ts`, `agent-text-ceiling.test.ts`, render snapshot tests, `bkit upgrade` | Medium: generated copies and gate records |

No schema, table, migration, route or event changes. No stored ledger field changes.

## CRITICAL

- **Task 4 cannot meet its own `DONE WHEN`, because the word ceiling is lowered only in Task 5.** Task 4 requires the audit tests under `.bkit/core/engine/audits/` to pass, and one of them fails as soon as the workflows hold fewer words than the recorded limit, which the plan expects. Task 5 then runs `pnpm bkit:text:ceiling lower`, which counts staged text only, so an unstaged build step lowers nothing. Move the `scripts/gate/bkit-text-ceiling.json` change and its owner approval into Task 4, and name `pnpm bkit:text:ceiling lower --worktree`; or keep Task 4 word-neutral and drop the ceiling change. (plan edit)
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:478`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts:1179-1187` runs `check` on the real repo, and `:615-621` shows `check` failing on an unstaged shrink. Plan lines 172 and 494 expect a shorter workflow. `scripts/gate/bkit-text-ceiling.mjs:9,16-18` gives the staged and `--worktree` counts. The plan does not mention the active knowledge row `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`, which records this failure.

- **Task 5 relies on `pnpm instructions:sync` alone, which cannot bring `.bkit/instructions.md` in line with Task 4's Step 5 edits.** Sync never deletes the entry of a removed line, never adds one for a new line, and never edits a clause's own text, so `bkit:generate` exits 1 and the instruction tests stay red. The unreadable-file sentence is also the shared clause `workflow-related-decisions-unreadable`, carried only by `bkit-design` and `bkit-plan`. A close rewording that adds `related-knowledge.md` is rewritten back to the clause and loses the new file name; a freer rewording leaves the clause with one carrier, below the minimum of two. Name these hand edits in Task 5: delete the retired entries, add the new ones, and settle the clause, either by keeping its sentence word for word with the `related-knowledge.md` sentence on the same line, or by moving the clause into local entries. Then require a second sync that prints nothing and passing `instructions.test.ts` and `instructions-coverage.test.ts`, and widen the sensitive-file entry to cover the hand edits. (plan edit)
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:492`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/tools/instructions.ts:1676-1683` leaves deleted and new lines "as findings for a person to settle"; `:968-1001` rewrites near-copies in place; `:87-94` sets the 0.8 likeness and the minimum of two workflows. `.bkit/instructions.md:6498-6505` holds the clause and `:11941-11942` holds two entries whose lines Task 4 deletes. `.bkit/core/engine/tools/instructions.test.ts:434,449,454` are the tests that fail. The plan does not mention the active knowledge rows `renumbering-a-workflow-leaves-instructions-md-local-entries-stale` and `instructions-store-clause-text-and-local-entries-need-hand-edits`, which record the fix. The likeness was worked out by hand, not by running the tool.

- **Two changed surfaces of Task 4 have no `Derived Test Matrix` row.** No row covers the reviewer prompts' new line, which Concrete Example step 3 needs before a reviewer may open one listed row in the ledger. No row covers Step 5 naming a missing or unreadable `related-knowledge.md`, which the edge case of a run resumed after an upgrade relies on. Both could be left out or lost, for example to the sync rewrite above, with every planned test still green. Add a row for each and name them in Task 4; assertions in `decision context reaches design and plan readers on every dispatch` are enough, so no new test file is needed. (plan edit)
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:143-144`
  **Confidence:** likely
  **Evidence:** Plan lines 98, 120, 367 and 372 state both behaviours. A text search of the `*.test.ts` files under `.bkit/core` finds no `related-knowledge` and no assertion on the "never the ledger file" lines. `.bkit/core/engine/audits/workflows/question-option-format.test.ts:1291-1293` checks `related-decisions.md` only.

## OPTIONAL

- **On Linear and Jira, rows that name only the plan's issue will not be found.** `rowsNamingPlan` is planned on `fidIssue`, which reads a leading number only, so for a feature id such as `eng-123-slug` the issue is empty and a row that names `ENG-123` is missed. Use the existing `issueIdOf(fid, "any")`, compare without case, and add a keyed-tracker case to the `--plan` test. (plan edit)
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:351`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/ledgers.ts:2887,2896-2897`; `.bkit/core/engine/commands/workflow/fids.ts:602-614` already handles every tracker.

- **The new notice wording breaks two existing `ledger-scan` tests that the plan says stay as they are.** Changing "lines" to "rows" fails the assertions on `matching lines`, while the Verification Plan says these tests "keep their expectations". List both changed expectations in Task 3, or keep the word "lines". (plan edit)
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:343`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/context.test.ts:687-689,743`; plan lines 452 and 534.

- **Four promised behaviours of `ledger-scan --plan` have no test.** A build that appends the naming rows before the 50 KB cut would pass every planned test and still drop them on a large ledger. Extend the planned tests to cover: naming rows survive the cut; a row that matches both ways appears once, whole; `--plan` without `--fid` exits 2; and a plan with a format error still supplies its files. Task 3 already has 8 of its 10 tests, so fold these into existing cases. (plan edit)
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:358`
  **Confidence:** likely
  **Evidence:** Plan lines 112, 114 and 115 promise the behaviours; lines 135-141 and 457-463 list the tests. `.bkit/core/engine/commands/workflow/context.ts:3180` cuts the file in place. `context.ts:3162-3167` also empties the clamp log before any later check, so validate `--plan` first.

- **Task 3 adds the first import from `context.ts` to `ledgers.ts`, in a module graph with a recorded startup crash.** I found no static path from `ledgers.ts` back to `context.ts`, so this edge closes no cycle today, and Task 3's integration test would catch a crash because it runs the built CLI. Cite the knowledge row in Task 3, forbid the reverse import, and add `node dist/cli.js help` to `DONE WHEN`. (plan edit)
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:449-451`
  **Confidence:** possible
  **Evidence:** Knowledge row `workflow-ledgers-importing-tests-closes-a-steps-cycle`; `.bkit/core/engine/commands/workflow/ledgers.ts:79-96`; `status.ts:1192` and `issues.ts:897` load `context.js` only on demand; `locks.ts:39` already imports `ledgers.js`.

- **The Step 4 rewrite has two constraints that Task 4 does not name.** With four searches in one block, each line but the last needs `|| exit $?`, or a failed search is hidden by the next one. An existing test also requires sub-step 3 to keep `context ledger-scan`, the word "whole" or "full", and a named reader. (plan edit)
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:472`
  **Confidence:** likely
  **Evidence:** `.bkit/core/workflows/bkit-plan.md:361-362` guards only the first of two lines; `.bkit/core/engine/tools/instructions.test.ts:2040-2048`.

- **`pipeline.md` is missing from `Documentation Updates`.** Its `/bkit-plan` outline says the fetch step gathers prior deferrals and failures only, which is out of date once knowledge and decisions move there. Add it to the table and to Task 5. (plan edit)
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:389-398`
  **Confidence:** likely
  **Evidence:** `.bkit/core/.bkit/pipeline.md:66-68`.

## OUT OF SCOPE

None
