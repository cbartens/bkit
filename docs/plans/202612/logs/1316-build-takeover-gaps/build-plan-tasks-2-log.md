Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 6: a failed stage with no failing report writes a JUnit case that names it — both gate scripts record stages through `stageRecorder`, one sentence in § Group gate; 27 of 27 gate tests pass (scripts/gate/bkit-gate-changed.mjs, .bkit/templates/scripts/ci/bkit-gate-changed.mjs, .bkit/core/.bkit/workflows.md)
DONE — TASK 7: one planned test covers at most one failing test — a bare name fitting several failing tests of its file covers none, so loops next prints fix (.bkit/core/engine/commands/workflow/loops.ts)
DONE — TASK 8: accepted conditions compare as Markdown items without line wraps, emphasis, link brackets, table padding or HTML comments; the --input help says so (.bkit/core/engine/commands/workflow/tests.ts)
DONE — TASK 9: a condition counts only when a whole plan item equals it; under Dropped a replacing link may follow (.bkit/core/engine/commands/workflow/tests.ts)
DONE — TASK 13: emphasis marks on part of a word compare equal — only `EMPHASIS` and its `$2$4` replacement changed: a `*` mark between two letters or digits can open or close a pair, `_` keeps its limit; tests.test.ts 322/322 (.bkit/core/engine/commands/workflow/tests.ts, dist/commands/workflow/tests.js). 351 tracked input and plan files: 0 condition differences; 2 item differences, both `**STOP**s` now read as `STOPs` (docs/plans/202611/logs/895-one-question-format/build-input-1.md table row, docs/plans/202612/1004-workflows-one-start-plan.md). 10855 lost or changed variants refused before: 0 pass now. Newly equal, by design: `2*3*4`/`234`, `x**2 + y**2`/`x2 + y2`, `a*b and c*d`/`ab and cd`; newly equal although CommonMark keeps them apart: `**kwargs and a*b`/`*kwargs and ab`, `run a*b __* now`/`run ab now`
