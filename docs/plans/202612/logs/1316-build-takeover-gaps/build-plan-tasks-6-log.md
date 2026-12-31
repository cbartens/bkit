Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 17: A regression in another node --test suite starts a fix round — caseLabel names the suite for an absolute report path only, and loops next reads `>` as `.` only for such a label; gate-rerun.integration.test.ts 9, junit.test.ts 33, tests.test.ts 336, tests-base.integration.test.ts 54, loops.test.ts 35, loop-defs.test.ts 1 passed; typecheck and bkit tests changed passed (.bkit/core/engine/commands/workflow/junit.ts, .bkit/core/engine/commands/workflow/loops.ts)
DONE — TASK 18: A quoted plan heading is no longer taken for the plan section — inputVerb escapes such lines; workflows.test.ts 231 passed (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — TASK 19: A quoted plan heading stays a heading — inputVerb gives it a second space after `##`; checked with dist/cli.js on throwaway repos under tmp/t19, accepted problems on the first build, after a committed conversion and after a second rebuild: (a) plan quoting the heading below its criteria 0/0/0, (b) issue text with `## Plan — two steps` below its criteria 0/0/0, (c) heading quoted in a closed code block 0/0/0, lost criterion 1 after conversion and after the second rebuild (named `Exports stay sorted.`); rebuilding gives identical text, the quoted line is marked once and only bkit's own heading has one space; bkit input tests 16 passed, pnpm build, pnpm bkit:generate and bkit tests changed passed (workflows.test.ts 231, run total 7011 passed, 3 skipped, plus 26 passed) (.bkit/core/engine/commands/workflow/workflows.ts, dist/commands/workflow/workflows.js)
