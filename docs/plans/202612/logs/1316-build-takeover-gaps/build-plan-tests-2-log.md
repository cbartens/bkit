Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 6: stage names and commands (slop, prose, related, instructions, mirror, graph, lint, types, named, tables) from scripts/gate/bkit-gate-changed.mjs:705
SOURCE — TASK 6: template stage helper, run, runStaticStage and junitArgs from .bkit/templates/scripts/ci/bkit-gate-changed.mjs:519
SOURCE — TASK 6: sensitive-file approval, owner Fix now with fixTask 6, from docs/plans/202612/logs/1316-build-takeover-gaps/build-decision-1-2.md (Q2, via bkit decisions answers)
WROTE — TASK 6: `scripts/gate/bkit-gate-changed.test.mjs` `every failing stage writes a JUnit case`
WROTE — TASK 6: `scripts/gate/bkit-gate-changed.test.mjs` `the template gate writes a JUnit case for a failing stage without a report`
SOURCE — TASK 7: failedTests label {file} > {name} from .bkit/core/engine/commands/workflow/junit.ts:780
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` `a bare planned name that fits two failing tests starts a fix round`
SOURCE — TASK 8: accepted problem {kind, message} and condition reading from .bkit/core/engine/commands/workflow/tests.ts:1243
SOURCE — TASK 8: formatter rewrite (`*x*` to `_x_`, `__x__` to `**x**`, table padding) from prettier run with .prettierrc.json; bare link form from the challenge evidence in build-challenge-1.md:36
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check accepts a condition wrapped over two plan lines`
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check accepts a criteria table with other separator padding`
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check accepts a condition the plan formatter rewrote`
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check ignores a multi-line HTML comment in the criteria`
WROTE — TASK 9: `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check refuses a condition with words added before or after it`
SOURCE — TASK 13: accepted problem {line, kind, message}, EMPHASIS and plainText from .bkit/core/engine/commands/workflow/tests.ts:1305
WROTE — TASK 13: `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check accepts a condition with emphasis marks on part of a word`
SOURCE — TASK 8: how marked 18.4.4 lexes each rare form (checked with marked.lexer); accepted problem {kind, message} from .bkit/core/engine/commands/workflow/tests.ts:1505
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check accepts rare Markdown forms that change nothing`
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check refuses a change inside rare Markdown forms`
SOURCE — TASK 8: accepted problem {line, kind, message}, inlineText, markdownBlocks and acceptedConditions from .bkit/core/engine/commands/workflow/tests.ts:1243; how marked 18.4.4 reads each form checked with the plan check of dist/cli.js
SOURCE — TASK 8: "could not read the input" and the line number of the unread line from the brief's Safety rule (build-brief-tests-2-1.md); no producer exists yet
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check says it could not read an input whose criteria heading the parser misses`
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check refuses a change in a wide table row, a link title or a decision below a table`
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check accepts a link text with emphasis and an escaped bracket`
SOURCE — TASK 8: "could not read the input: its line {n}" and the unread-line rule from .bkit/core/engine/commands/workflow/tests.ts unreadLine; how marked 18.4.4 reads each form checked by running the plan check
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check says it could not read an input whose open code block is closed by a later one`
WROTE — TASK 13: `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check reports a missed heading between comment marks that are no comment`
WROTE — TASK 13: `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check accepts a criteria heading quoted in an indented or a four-mark code block`
SOURCE — TASK 8: red report from docs/plans/202612/logs/1316-build-takeover-gaps/build-tests-red-2-5.md (criteria-heading test vacuous); its text restored from commit fd1a9e761, and the shared helper of the three new tests renamed to writeLines
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check says it could not read an input whose criteria heading the parser misses`
PASSES — TASK 8: `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check says it could not read an input whose criteria heading the parser misses`: the safety rule (`unreadLine` in `.bkit/core/engine/commands/workflow/tests.ts`, commit 1d5ed231a) already satisfies it; recorded red before that code in build-tests-red-2-4.md with the same block hash f0bc96eb as today
WROTE — TASK 13: `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check accepts a bold Success criteria line that is no heading`
