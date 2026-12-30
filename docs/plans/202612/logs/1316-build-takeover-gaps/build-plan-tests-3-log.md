Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 10: part headings and join (`## {heading}\n\n{text}\n`) from .bkit/core/engine/commands/workflow/workflows.ts:3719 and :3776
SOURCE — TASK 10: accepted problem {line, kind, message}, unreadLine and "could not read the input: its line {n}" from .bkit/core/engine/commands/workflow/tests.ts:1382; how marked 18.4.4 reads each fixture checked by running the plan check
WROTE — TASK 10: `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check still finds a lost criterion after an unclosed fence in an earlier part`
WROTE — TASK 12: `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check reads the criteria after a session prompt that leaves a code fence open`
WROTE — TASK 12: `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check reads the existing plan's criteria after a comment that leaves a code fence open`
PASSES — TASK 14: `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check says it could not read an input whose code block holds a line that leaves its list item`: the safety rule of group 2 already satisfies it (`unreadLine` and `CLOSED_CODE` in `.bkit/core/engine/commands/workflow/tests.ts`)
PASSES — TASK 14: `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check says it could not read an input whose code block closes outside its list item`: the safety rule of group 2 already satisfies it (`unreadLine` and `CLOSED_CODE` in `.bkit/core/engine/commands/workflow/tests.ts`)
WROTE — TASK 10: `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check still finds a lost criterion after an unclosed fence in an earlier part`
WROTE — TASK 12: `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check reads the criteria after a session prompt that leaves a code fence open`
WROTE — TASK 12: `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check reads the existing plan's criteria after a comment that leaves a code fence open`
