Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 7: `EXIT_LAND_STOPPED` = 17 and `EXIT_LANDED_UNVERIFIED` = 18 from .bkit/core/engine/commands/workflow/branches.ts:135
SOURCE — TASK 7: body scan reads the commit message after its first line from .bkit/core/engine/commands/lib.ts:1610
SOURCE — TASK 7: transport cross-check violation (`runtimeGithubCli` false, transport mcp, no fallback row) from .bkit/core/engine/commands/workflow/prs.ts:1037
SOURCE — TASK 7: `close-transport` row shape from .bkit/core/engine/commands/workflow/prs.ts:1065
SOURCE — TASK 7: `runtimeDevPushes` read from the `runtime-resolved` row from .bkit/core/engine/commands/workflow/branches.ts:3112
SOURCE — TASK 8: merge of dev is pushed only when this call made it from .bkit/core/engine/commands/workflow/branches.ts:3414
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `does not report a landing when the merged commit's document is missing on origin/dev`
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `does not report a landing when the merge commit is not on origin/dev`
WROTE — TASK 7: `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` `reports the given merge commit on a --pr re-run only when the branch is gone`
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `a --pr re-run after exit 81 pushes the merge of dev that the first run committed`
