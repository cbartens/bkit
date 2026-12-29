Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 38: unmerged-path check and lost-work row from .bkit/core/hooks/guardrails-tiers.js:390
SOURCE — TASK 39: production rows (gh pr merge, gh release delete) from .bkit/core/hooks/guardrails-tiers.js:301
SOURCE — TASK 40: shell edit tier result `{ tier: "edit" }` observed from classifyShell in .bkit/core/hooks/guardrails-tiers.js:1061
SOURCE — TASK 41: decisions-owner match from .bkit/core/hooks/guardrails-tiers.js:425
SOURCE — TASK 42: GUARD_FID_RE from .bkit/core/hooks/guardrails-context.js:6
WROTE — TASK 38: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › checkout or restore --theirs/--ours of a conflicted path is not denied`
WROTE — TASK 39: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `production tier › gh release create and gh api writes to refs, merges or releases are production`
WROTE — TASK 40: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `edit tiers › a shell write to a live hook or permission file is a hard deny`
WROTE — TASK 41: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › decisions apply --by owner in the space form is a hard deny in a managed run`
WROTE — TASK 42: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › a worktree named for a Linear, Jira or issue-less FID with a live lock is workflow context`
