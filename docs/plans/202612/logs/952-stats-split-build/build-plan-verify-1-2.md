Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- Attempt 1: `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-1-1.md` (`Verdict: PASS`, `Tasks: 1, 2, 3`).
- Remediation: `docs/plans/202612/logs/952-stats-split-build/build-plan-gaps-remediate-1-1-log.md` (verified pre-existing load-induced `runs.test.ts` `fs.cpSync` ENOENT flake during the Group 1 gate, appended recurrence row `runs-test-fs-cpsync-enoent-under-load` to `docs/failures.jsonl`, and confirmed the Group 1 gate exited 0).

## Notes

All Group 1 tasks (Tasks 1, 2, and 3) satisfy their `DONE WHEN` criteria and `Derived Test Matrix` rows in `build-diff-1-2.md` and the current worktree:

- **TASK 1:** `.bkit/core/engine/ledgers/telemetry.ts` exports `FAILURE_CAUSES`, `FAILURE_CAUSES_LIST`, and `FailureCause`, adds `"failed"` to `OUTCOME_ENDINGS` and `OutcomePayload` (with `cause?: FailureCause` and `failedStep?: string`), keys `ending === "failed"` outcome rows on `failed:${event.time?.start ?? anchor}` while keeping `done` / `close-failed` / `held` keyed on `anchor`, validates `cause` and `failedStep` rules in `validate()`, and filters `e.ending !== "failed"` in `workflowTelemetry()`. `.bkit/core/engine/commands/workflow/run-facts.ts` filters `e.ending !== "failed"` in `restateOutcome()`.
- **TASK 2:** `.bkit/core/engine/ledgers/status.ts` widens `workflow-failed` with optional `parentSha`, `cause`, `stepNumber`, `stepTitle`, `subStep`, and `lastStep`. `.bkit/core/engine/commands/workflow/workflows.ts` validates `--cause` before any write (exit 2 on unknown values), derives all 7 causes in precedence order in `deriveFailureCause()`, records the enriched `workflow-failed` row and returns resolved `tree` in `failState()`, appends a fail-open `ending: "failed"` outcome row with a non-empty single-line `summary` under `tree` when `token` and `fid` are held and `status.jsonl` exists, excludes `SHARED_LEDGER_PATHS` from `strayPaths()`, and preserves `carryOwnBook()` carry on `handover --push` and `--flush`. `.bkit/core/.bkit/cli.md` (and `.bkit/cli.md`) is synced with `--cause`.
- **TASK 3:** `.bkit/core/engine/commands/analysis.ts` adds `FailureStats` / `computeFailureStats()` to `RunFigures`, scopes `elapsed` and `regression` to `ending !== "failed"` outcome rows, keeps `utility` rows separate from `workflow` rows, and emits the failed-runs summary line in `runFigureLines()`. `.bkit/core/engine/commands/stats.ts` renders `### Failed runs` with the failed/total rate sentence and `Cause | Failed runs` table in `runFigureSections()`.

Test-first audit (`build-tests-green-1-2.md`) passed with `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`, and no taken-over, loosened, or already-landed tests. Plan currency (`build-plan-current.md`) passed with `Affected: 0`. Independent `unit` tier verification ran Vitest across all 6 Group 1 test files (`.bkit/core/engine/ledgers/telemetry.test.ts` 321, `.bkit/core/engine/commands/workflow/run-facts.test.ts` 85, `.bkit/core/engine/commands/workflow/workflows.test.ts` 269, `.bkit/core/engine/tools/cli-doc.test.ts` 7, `.bkit/core/engine/commands/analysis.test.ts` 41, `.bkit/core/engine/commands/stats.test.ts` 15 — 738/738 passing).

## Identified Gaps Log

None
