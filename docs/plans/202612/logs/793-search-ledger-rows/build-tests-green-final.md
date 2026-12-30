Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/793-search-ledger-rows-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/ledgers/telemetry.test.ts` "ranks current rows by how many search words they hold, newest first on a tie" | red | passed |
| 1 | `.bkit/core/engine/ledgers/telemetry.test.ts` "needs two of several search words, or the sole word" | red | passed |
| 1 | `.bkit/core/engine/ledgers/telemetry.test.ts` "finds a key by the words of an older version and returns only its current row" | red | passed |
| 1 | `.bkit/core/engine/ledgers/telemetry.test.ts` "judges status on the current row of a matched key" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "query --terms returns the strongest 40 rows with a notice naming the total" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "query --terms searches the knowledge, decisions, deferrals and failures ledgers" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "query --terms pages on and refuses a cursor cut with other words" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "query --terms without a word says it needs one" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/context.test.ts` "writes every matching key once as its current row, words in an older version included" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/context.test.ts` "ledger-scan --status=ACTIVE leaves out a key whose current row is replaced" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/context.test.ts` "ledger-scan --plan lists the open deferrals that name the plan's issue or a file its tasks change" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/context.test.ts` "ledger-scan --plan leaves out closed rows and rows naming only a file a task reads" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/context.test.ts` "ledger-scan --plan cuts its list with a notice and keeps the issue's rows first" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/context.test.ts` "ledger-scan --plan keeps its whole list when the word matches exceed the 50 KB cut" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/context.test.ts` "ledger-scan --plan writes a row that also matches by words once, whole" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/context.test.ts` "ledger-scan --plan refuses a missing plan file or a missing --fid and writes nothing" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/context.test.ts` "ledger-scan reports a malformed matching line and does not write it, and still writes a row with a bad timestamp" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "the shipped pending-items line writes each deferral of the feature once, as its current row" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "decision context reaches design and plan readers on every dispatch" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "the shipped plan Step 4 searches write the four related files with only matching rows" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/context.test.ts` "ledger-scan --plan lists the open rows that name the issue as ISSUE-N or by its tracker URL" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/context.test.ts` "ledger-scan --plan lists a row that names a symbol or heading of a changed file after a #" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "query --terms counts the rows of earlier pages in the notice of a later page" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/context.test.ts` "ledger-scan --plan lists a row that names a changed file only in its source field" | red | passed |

## Gaps

None.
