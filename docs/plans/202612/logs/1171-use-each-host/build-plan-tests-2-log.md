Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 10: Codex root-delete rule roots `[...rmRootLiterals(rule), ...rule.rootGlobs]` (the `/*` forms included) from .bkit/core/engine/install/shell-permissions.ts:733
PASSES — TASK 10: `.bkit/core/engine/install/shell-permissions.test.ts` `codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples`: per the owner decision in build-decision-1-1.md (Q1, option A) only the `not.toContain("/*")` assertion was deleted, and the Codex rule built at .bkit/core/engine/install/shell-permissions.ts:733 (group 1 TASK 3) already satisfies every remaining assertion; lint exit 0, file run 17/17 passed
