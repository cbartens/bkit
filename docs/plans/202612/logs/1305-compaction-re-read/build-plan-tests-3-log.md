Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 21: `workflow-done` row fields `workflow`, `ending` (`done` default) from .bkit/core/engine/commands/workflow/workflows.ts:2704
SOURCE — TASK 21: build `--ending=held` close command from .bkit/core/workflows/bkit-build.md:1437
SOURCE — TASK 22: `publish` output of `status route --prompt-file` from .bkit/core/engine/commands/workflow/status.ts:856
SOURCE — TASK 22: `--session-dir` deletes the session folder from .bkit/core/engine/commands/workflow/workflows.ts:3677
WROTE — TASK 21: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `a compacted build chat takes the publish value of an ended run from its workflow-done row`
WROTE — TASK 22: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build.md: a Failure Path after a compaction reads publish back before workflows fail deletes the saved prompt`
