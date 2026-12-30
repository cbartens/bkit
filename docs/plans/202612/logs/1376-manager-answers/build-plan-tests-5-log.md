Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 20: whoMayAnswer owner/manager result from .bkit/core/engine/commands/workflow/open-decision.ts:2049
SOURCE — TASK 20: exit code EXIT_OWNER_ONLY (7) from .bkit/core/engine/commands/workflow/decisions.ts:140
SOURCE — TASK 20: --help --json exitCodes shape from .bkit/core/engine/commands/lib.ts:946
SOURCE — TASK 20: row ids workflow:build.sensitive-file and workflow:debug.sensitive-file from .bkit/core/.bkit/workflows.md:1170
WROTE — TASK 20: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `code expressions such as ctx.env and row.key do not send a question to the owner`
WROTE — TASK 20: `.bkit/core/engine/commands/workflow/decisions.test.ts` `record --by=manager names host permission and hook registration files in its refusal`
WROTE — TASK 20: `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `the sensitive-file rows name host permission and hook registration files`
