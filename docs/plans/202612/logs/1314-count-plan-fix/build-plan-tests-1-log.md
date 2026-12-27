Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 1: round failures, parentSha and scope from .bkit/core/engine/commands/workflow/counters.ts:728
SOURCE — TASK 1: source-only skip comparison from .bkit/core/engine/commands/workflow/open-decision.ts:780
SOURCE — TASK 1: decision-counts loop trend from .bkit/core/engine/commands/workflow/decisions.ts:1093
SOURCE — TASK 2: green Gaps and decision From headers from .bkit/core/engine/commands/workflow/tasks.ts:598
SOURCE — TASK 2: verification artifact header and sections from .bkit/core/engine/commands/workflow/steps.test.ts:6357
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress reports trend closing when a plan-only fix reduces verify failures`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress counts only substantive current-plan fixes for holistic progress`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/tasks.test.ts` `tasks rejects escaped plan green and decision inputs before reading or ticking`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd`
SOURCE — TASK 3: committed verification row lookup from .bkit/core/engine/commands/workflow/open-decision.ts:817
SOURCE — TASK 4: holistic committed verification row lookup from .bkit/core/engine/commands/workflow/open-decision.ts:817
SOURCE — TASK 3: persisted loop.progress.trend from .bkit/core/engine/commands/workflow/decisions.ts:1087
SOURCE — TASK 4: persisted loop.progress.trend from .bkit/core/engine/commands/workflow/decisions.ts:1087
PASSES — TASK 3: `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress reports trend closing when a plan-only fix reduces verify failures`: counters.ts substantive-plan progress already landed; all eight matrix cases reach both commands with committed verification history
PASSES — TASK 4: `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress counts only substantive current-plan fixes for holistic progress`: counters.ts substantive-plan progress already landed; all eight matrix cases reach both commands with committed verification history
SOURCE — TASK 5: usage error code from .bkit/core/engine/commands/lib.ts:65
SOURCE — TASK 5: decision containment preparation from .bkit/core/engine/commands/workflow/tasks.ts:622
SOURCE — TASK 5: both verification modes use bkit-build-plan-verify from .bkit/core/engine/commands/workflow/steps.test.ts:6424
PASSES — TASK 5: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd`: existing steps.ts and tasks.ts containment passes both modes, all twelve flag/path combinations per mode, decision preparation, no-effects checks and supported absolute-path success controls; 317 file tests pass
