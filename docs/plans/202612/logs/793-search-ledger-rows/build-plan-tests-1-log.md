Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/vitest/references/core-test-api.md`
SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/node/rules/testing.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
SOURCE — TASK 1: status default per kind (decision ACTIVE, deferral OPEN) from .bkit/core/engine/ledgers/telemetry.ts:269
SOURCE — TASK 1: a row with schema is read as written from .bkit/core/engine/ledgers/telemetry.ts:1136
SOURCE — TASK 2: unknown-flag message from .bkit/core/engine/commands/lib.ts:368
SOURCE — TASK 3: search cap notice wording from .bkit/core/engine/commands/workflow/context.ts:2214
SOURCE — TASK 3: clamp limits of 200 lines and 51200 bytes from .bkit/core/engine/commands/workflow/context.ts:1688
SOURCE — TASK 3: paths a row names (backticked spans, references, line suffix cut) from .bkit/core/engine/commands/workflow/ledgers.ts:2953
SOURCE — TASK 3: issue id of a feature id from .bkit/core/engine/commands/workflow/fids.ts:602
SOURCE — TASK 3: plan task files and stray-marker format error from .bkit/core/engine/commands/workflow/plan-blocks.ts:522
SOURCE — TASK 3: #1156 row keys, statuses and references from docs/deferrals.jsonl (keys 883-oos-update-steps-applied-check, 1156-oos-build-fix-loop-update-check, 1156-oos-owner-answer-rounds-engine-verdict)
SOURCE — TASK 3: shipped pending-items line from .bkit/core/workflows/bkit-ship.md:590
SOURCE — TASK 4: shipped Step 4 search block from .bkit/core/workflows/bkit-plan.md:361
WROTE — TASK 1: `.bkit/core/engine/ledgers/telemetry.test.ts` `ranks current rows by how many search words they hold, newest first on a tie`
WROTE — TASK 1: `.bkit/core/engine/ledgers/telemetry.test.ts` `needs two of several search words, or the sole word`
WROTE — TASK 1: `.bkit/core/engine/ledgers/telemetry.test.ts` `finds a key by the words of an older version and returns only its current row`
WROTE — TASK 1: `.bkit/core/engine/ledgers/telemetry.test.ts` `judges status on the current row of a matched key`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/ledgers.test.ts` `query --terms returns the strongest 40 rows with a notice naming the total`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/ledgers.test.ts` `query --terms searches the knowledge, decisions, deferrals and failures ledgers`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/ledgers.test.ts` `query --terms pages on and refuses a cursor cut with other words`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/ledgers.test.ts` `query --terms without a word says it needs one`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/context.test.ts` `writes every matching key once as its current row, words in an older version included`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --status=ACTIVE leaves out a key whose current row is replaced`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --plan lists the open deferrals that name the plan's issue or a file its tasks change`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --plan leaves out closed rows and rows naming only a file a task reads`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --plan cuts its list with a notice and keeps the issue's rows first`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --plan keeps its whole list when the word matches exceed the 50 KB cut`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --plan writes a row that also matches by words once, whole`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan --plan refuses a missing plan file or a missing --fid and writes nothing`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan reports a malformed matching line and does not write it, and still writes a row with a bad timestamp`
WROTE — TASK 3: `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `the shipped pending-items line writes each deferral of the feature once, as its current row`
WROTE — TASK 4: `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `decision context reaches design and plan readers on every dispatch`
WROTE — TASK 4: `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `the shipped plan Step 4 searches write the four related files with only matching rows`
