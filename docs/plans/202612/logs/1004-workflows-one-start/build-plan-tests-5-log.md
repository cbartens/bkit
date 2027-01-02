Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 15: `issue-description.md` / `issue-comments.json` / `issue-facts.json` session files from .bkit/core/engine/commands/workflow/issues.ts:792
SOURCE — TASK 15: facts keys `title`, `url`, `state`, `labels`, `terminal` from .bkit/core/engine/commands/workflow/issues.ts:801
SOURCE — TASK 15: exit 80 `mcpStep: "issue-fetch"` from .bkit/core/engine/commands/workflow/workflows.ts:1122
SOURCE — TASK 15: feature rows `{kind: "feature", key}` in `.bkit/issues.jsonl` that give a branch its issue id from .bkit/core/engine/commands/workflow/fids.ts:668
WROTE — TASK 15: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start reads the files of the newly picked issue after an exit 80 when an earlier issue was read`
