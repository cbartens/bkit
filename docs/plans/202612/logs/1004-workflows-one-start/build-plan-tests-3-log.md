Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 11: `refusing to ship dev` / `refusing to ship main` refusal text from .bkit/core/engine/commands/workflow/worktrees.ts:2358
SOURCE — TASK 11: askKind `branch-select`, `A) Use branch {name}` option text from .bkit/core/engine/commands/workflow/workflows.ts:778
SOURCE — TASK 12: askKind `issue-ambiguous`, `Use #N — the run works on #N` option text from .bkit/core/engine/commands/workflow/workflows.ts:855
SOURCE — TASK 12: issues #101 and #102 of the stub tracker from vitest.workflows-start-fixture.ts:110
SOURCE — TASK 11: correction, `Use branch {name}` option text from .bkit/core/engine/commands/workflow/workflows.ts:797
SOURCE — TASK 12: correction, `Use #N` option text from .bkit/core/engine/commands/workflow/workflows.ts:859
WROTE — TASK 11: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start stops ship when the prompt names dev or main without branch=`
WROTE — TASK 11: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships an existing branch the prompt names without a slash`
PASSES — TASK 12: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks again when the answer names more than one issue`: `answeredIssue` in .bkit/core/engine/commands/workflow/workflows.ts:646 already returns no issue for a reply naming more than one, so `readAnswer` asks again
WROTE — TASK 12: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start does not take the issue an answer rules out`
