Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 5: decision item shape, loop item from decision-counts row, title/options/recommended from .bkit/core/engine/commands/workflow/open-decision.ts:148-320
SOURCE — TASK 5: challenge task block Severity/Fixable meta line from .bkit/core/engine/commands/workflow/challenge.ts:164
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a verify loop question is the manager's for every option`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a verify gap is the manager's to fix and the owner's to accept`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a challenge Accept is the manager's for MEDIUM and the owner's for HIGH`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a challenge finding with no readable severity is the owner's to accept`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an item with no recommended option is the owner's for every option`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a Sensitive files item is the owner's for every option`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a plan review is the owner's and names ask:build.plan`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an unknown pause question is the owner's and reads unclassified`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `each owner-only pause question names its table point`
WROTE — TASK 5: `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `the engine's who-may-answer points match the authority table groups`
SOURCE — TASK 6: managedRunFor marker lookup and FID match from .bkit/core/engine/commands/lib.ts:1255
SOURCE — TASK 6: stepFlags step/goal refusals from .bkit/core/engine/commands/workflow/decisions.ts:726
SOURCE — TASK 7: UNSETTLED and CHECK_HARM pause shapes from .bkit/core/engine/commands/workflow/decisions.test.ts:6354
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager answers a verify loop question in a bound managed run`
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses when no active marker lists the FID`
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager needs --step and --goal at step 6`
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager records Accept as Accept (assumed)`
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/decisions.test.ts` `a manager Try again at a used-up verify loop grants one more fix round`
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a plan review and names ask:build.plan`
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager takes Fix now and refuses Accept on a HIGH challenge finding`
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager writes no row when one answer in the call is owner only`
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses an owner-only pause and route still waits for the owner`
SOURCE — TASK 12: plan task fixtures wrapped in a group, as parsePlanBlocks counts only group tasks, from .bkit/core/engine/commands/workflow/plan-blocks.ts:35
WROTE — TASK 12: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `whoMayAnswer reads a challenge task's severity from the plan's task blocks, not a fenced example`
WROTE — TASK 12: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager takes a MEDIUM challenge Accept when a fenced example shows the same task as HIGH`
