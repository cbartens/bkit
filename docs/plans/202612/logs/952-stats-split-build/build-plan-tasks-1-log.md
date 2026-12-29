Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 1: Add `ending: "failed"`, closed-list `FAILURE_CAUSES`, `time.start` failed-outcome dedup identity, and failed-row exclusions in `workflowTelemetry` and `restateOutcome` — added `ending: "failed"`, `FAILURE_CAUSES`, `cause`/`failedStep` validation, `failed:${time.start}` identity key, and failed-row exclusions; `telemetry.test.ts` (321) and `run-facts.test.ts` (85) pass (.bkit/core/engine/ledgers/telemetry.ts, .bkit/core/engine/commands/workflow/run-facts.ts)
DONE — TASK 2: Record failing step and closed-list `cause` on `workflow-failed`, emit `ending: "failed"` outcome rows in `bkit workflows fail`, and sync `.bkit/core/.bkit/cli.md` — recorded step/cause/lastStep on `workflow-failed`, added `--cause` validation and cause derivation, appended valid `ending: "failed"` outcome rows under `tree`, excluded shared ledgers from `strayPaths`, and synced `.bkit/core/.bkit/cli.md`; `workflows.test.ts` (269) and `cli-doc.test.ts` (7) pass (.bkit/core/engine/ledgers/status.ts, .bkit/core/engine/commands/workflow/workflows.ts, .bkit/core/.bkit/cli.md)
DONE — TASK 3: Aggregate failed runs and `cause` counts in `analysis.ts` and render `### Failed runs` in `bkit stats` — added `FailureStats`/`computeFailureStats` to `RunFigures`, scoped `elapsed` and `regression` to non-failed outcome rows, added failed-runs summary line to `runFigureLines`, and rendered `### Failed runs` with cause table in `runFigureSections`; `analysis.test.ts` (41) and `stats.test.ts` (15) pass (.bkit/core/engine/commands/analysis.ts, .bkit/core/engine/commands/stats.ts)
