Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 14: extractSectionSnippet and extractPlanSummary from .bkit/core/engine/commands/workflow/plans.ts:223-340
WROTE — TASK 14: `.bkit/core/engine/commands/workflow/plans.test.ts` `extractPlanSummary ignores headings and check-this-first tags inside fenced code blocks, HTML comments, and inline code spans, and skips nested subheadings`
SOURCE — TASK 15: choiceLine and stateAtShip from .bkit/core/engine/commands/workflow/summary.ts:408-459
WROTE — TASK 15: `.bkit/core/engine/commands/workflow/summary.test.ts` `does not claim ship asks for confirmation in build summary once owner confirmed an assumed build.plan review`
SOURCE — TASK 16: buildSummary acceptItems filter from .bkit/core/engine/commands/workflow/summary.ts:650-676
WROTE — TASK 16: `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary preserves Q2 assumed or accepted items on a PLAN_REVIEW decision file`
SOURCE — TASK 17: appendRow from .bkit/core/engine/commands/workflow/decisions.ts:353-365 and checkoutOf from .bkit/core/engine/commands/workflow/open-decision.ts:739-743
SOURCE — TASK 17: plans summary decisionFlag handling from .bkit/core/engine/commands/workflow/plans.ts:601-623
PASSES — TASK 17: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions apply --by=owner from main checkout on an external worktree decision file records a worktree-relative file path in status.jsonl`: `appendRow` in `.bkit/core/engine/commands/workflow/decisions.ts:360` already resolves the worktree root via `checkoutOf(abs, gitTop)` (landed in Group 3 Task 13)
WROTE — TASK 17: `.bkit/core/engine/commands/workflow/plans.test.ts` `bkit plans summary normalizes an absolute --decision-file path to repo-relative in the summary comment`
