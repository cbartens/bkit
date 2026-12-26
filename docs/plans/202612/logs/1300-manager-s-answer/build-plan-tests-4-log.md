Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 8: managedRunFor marker binding and fid from .bkit/core/engine/commands/lib.ts:1255
SOURCE — TASK 9: whoMayAnswer unclassified point and resolveBkitBinary pinned path from .bkit/core/engine/commands/workflow/open-decision.ts:1207 and repo.ts:69
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/decisions.test.ts` `answers nulls a manager answer outside an active managed run and flags it`
WROTE — TASK 8: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Decision Pause step 5 asks the owner about an item decisions answers flags`
WROTE — TASK 9: `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts shows who may answer each option in a bound managed run`
WROTE — TASK 9: `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts shows an unclassified pause as owner only`
WROTE — TASK 9: `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts shows the manager command and both owner command forms with the absolute decision file path`
WROTE — TASK 9: `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts shows only the owner command form for the host the run's host file names`
WROTE — TASK 9: `.bkit/core/engine/commands/workflow/decisions.test.ts` `check shows the same who-may-answer lines on resume`
