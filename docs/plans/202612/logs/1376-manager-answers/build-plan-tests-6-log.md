Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 21: decision-answer row of `decisions apply` (file, q, question = item title, chose, reason) from .bkit/core/engine/commands/workflow/decisions.ts:812
SOURCE — TASK 21: decision-answer row of `decisions record` (no file, no q) from .bkit/core/engine/commands/workflow/decisions.ts:1885
SOURCE — TASK 21: owner rerun row (by owner, why rerun) from .bkit/core/engine/commands/workflow/decisions.ts:918
SOURCE — TASK 21: "there are no must-block cases to compare" from .bkit/core/engine/commands/workflow/decisions.ts:536
SOURCE — TASK 21: row `a worker's answer` turns red when `o.by !== "owner"` is removed in a throwaway copy, from .bkit/core/engine/commands/workflow/summary.ts:612
SOURCE — TASK 21: row `an owner rerun row` turns red when `o.why === "rerun"` is removed in a throwaway copy, from .bkit/core/engine/commands/workflow/summary.ts:612
SOURCE — TASK 21: row `an owner answer older than the approval` turns red when `answers.slice(k + 1)` becomes `answers` in a throwaway copy, from .bkit/core/engine/commands/workflow/summary.ts:611
SOURCE — TASK 21: with the planned fix applied in a throwaway copy the planned test and the three rows pass; dropping `r.reason` for every row turns the planned test red at its record-row case, from .bkit/core/engine/commands/workflow/summary.ts:608
WROTE — TASK 21: `.bkit/core/engine/commands/workflow/summary.test.ts` `an earlier manager answer whose reason alone names a guard file does not fail the next summary`
