Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 3: handover date judged from git log at committedAt and movedHandoverDate from .bkit/core/engine/commands/workflow/workflows.ts:3713
SOURCE — TASK 3: moved path build-run-{n}/build-handover.md from .bkit/core/engine/commands/workflow/workflows.ts:2486
SOURCE — TASK 3: heading `Handover — {path} — last committed {iso}` from .bkit/core/engine/commands/workflow/workflows.ts:3830
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/workflows.test.ts` `a shallow clone leaves out a handover whose date was cut off`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/workflows.test.ts` `a shallow clone leaves out a handover only on origin/dev whose date was cut off`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/workflows.test.ts` `a shallow clone leaves out a handover moved to build-run-{n} whose date was cut off`
