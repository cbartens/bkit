Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 9: bkit:generate script order from package.json:67
WROTE — TASK 9: `.bkit/core/engine/audits/repo/package-json.test.ts` `bkit:generate runs build after prettier formats .bkit/core so dist stays fresh for bkit:check:dist`
SOURCE — TASK 12: unmergedText check and lower --worktree from scripts/gate/bkit-text-ceiling.mjs:201,579
WROTE — TASK 12: `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `lower --worktree refuses before counting while a prompt file is unmerged`
SOURCE — TASK 10: refreshGraph, GRAPH_OUTPUTS, and EXIT_SOURCE_TOUCHED from .bkit/core/engine/commands/workflow/steps.ts:240,1315,1585,2219,2249
WROTE — TASK 10: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15`
SOURCE — TASK 11: packageParseProblem and post-generation refusal from .bkit/core/engine/commands/workflow/steps.ts:1352,2143
WROTE — TASK 11: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes`
SOURCE — TASK 13: planChanged tableFiles and format:tables:check targets from scripts/gate/bkit-gate-changed.mjs:235 and package.json:74
WROTE — TASK 13: `scripts/gate/bkit-gate-changed.test.mjs` `planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it`
