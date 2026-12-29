Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 13: exit 7 and EXIT_OWNER_ONLY from .bkit/core/engine/commands/workflow/decisions.test.ts:15
WROTE — TASK 13: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a question the owner already answered`
SOURCE — TASK 14: refusal text "asks the owner" from .bkit/core/engine/commands/workflow/decisions.test.ts:531
WROTE — TASK 14: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=worker refuses a plan review passed with another build point when build.plan asks the owner`
SOURCE — TASK 15: show lines from .bkit/core/engine/commands/workflow/decisions.ts:342
WROTE — TASK 15: `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts shows the manager command and both owner command forms with the absolute decision file path`
WROTE — TASK 15: `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts handover show holds no absolute checkout path in a bound managed run`
WROTE — TASK 15: `.bkit/core/engine/commands/workflow/decisions.test.ts` `check prints the same handover show on resume`
PASSES — TASK 15: `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts and check write no absolute checkout path to the decision file or the status log in a bound managed run`: the current code already writes no absolute checkout path to the decision file or status log; the test guards the code step against adding one
WROTE — TASK 15: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Decision Pause step 7 quotes the handover show, never PAUSE_SHOW`
