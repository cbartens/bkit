Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 6: a failed stage with no failing report writes a JUnit case that names it — both gate scripts record stages through `stageRecorder`, one sentence in § Group gate; 27 of 27 gate tests pass (scripts/gate/bkit-gate-changed.mjs, .bkit/templates/scripts/ci/bkit-gate-changed.mjs, .bkit/core/.bkit/workflows.md)
DONE — TASK 7: one planned test covers at most one failing test — a bare name fitting several failing tests of its file covers none, so loops next prints fix (.bkit/core/engine/commands/workflow/loops.ts)
DONE — TASK 8: accepted conditions compare as Markdown items without line wraps, emphasis, link brackets, table padding or HTML comments; the --input help says so (.bkit/core/engine/commands/workflow/tests.ts)
DONE — TASK 9: a condition counts only when a whole plan item equals it; under Dropped a replacing link may follow (.bkit/core/engine/commands/workflow/tests.ts)
