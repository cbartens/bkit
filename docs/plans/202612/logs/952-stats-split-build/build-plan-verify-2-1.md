Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 4, 6
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Verified checks:**
  - `node -e 'import("./.bkit/core/engine/commands/workflow/time-split.ts")...'` and `pnpm exec tsx -e ...` both loaded all 10 exports cleanly (zero imports, erasable TypeScript syntax only).
  - `node dist/cli.js help`, `pnpm typecheck` (`tsc --noEmit` + `tsc -p tsconfig.test.json`), and `pnpm bkit:check:dist` all exited 0.
  - Unit tests: 7/7 files, 756/756 tests passed (`time-split.test.ts` 2, `telemetry.test.ts` 322, `run-facts.test.ts` 87, `workflows.test.ts` 270, `analysis.test.ts` 43, `stats.test.ts` 16, `conventions.test.ts` 16).
  - Harvest tests (`pnpm test:harvest`): 84/84 passed.
- **Test-first audit (`build-tests-green-2-1.md`):** `Enforced: true`, `Unproven: 0`, all 11 `TEST FIRST` tests passed after red. All 6 `delete-still-referenced` items for Task 5 (`MARK_ROWS` in `run-facts.ts`, and `IDLE_GAP_MS`, `MARK_ROWS`, `activeSpans`, `mergeSpans`, `overlapMs` in `scripts/harvest/bkit-harvest.mjs`) were inspected and resolved as **no gap**: every local duplicate definition was removed as Task 5 specified, and all remaining hits reference the canonical `.bkit/core/engine/commands/workflow/time-split.ts` exports, the intentional re-exports in `run-facts.ts` and `bkit-harvest.mjs`, or the unrelated `TimeBlock.activeSpans` field.
- **Task 4:** Satisfied. Zero-import erasable-syntax `time-split.ts` leaf, `TimeSplit` / `TestsLockBlock` / `time.activeSpans` types and `totalsProblem` / `validate` checks in `telemetry.ts` (keeping `ledgers/` free of `commands/` imports), and unit tests all verified.
- **Task 6:** Satisfied. `computeBuildTimeSplit` and `computeTestsLockBusy` in `analysis.ts` (including non-failed scoping for split percentiles, failed-run inclusion and `time.activeSpans` union/sweep for `testsLockBusy`, and finite fallback guards for `slots === null` and `testShare <= 0`) and `### Build time split` / `### Tests lock & concurrency` rendering in `stats.ts` all verified.
- **Task 5:** Two fixable gaps logged below (`outcomeBySha` missing normalized `repo` + untested in `bkit-harvest.test.mjs` + orphaned `MARK_ROWS` comment; `testsLockBlock` double-counting when both `test-span` and enriched `test-run` rows appear in one run).

## Identified Gaps Log

TASK 5: `scripts/harvest/bkit-harvest.mjs` `outcomeBySha` (`outcomeKey` at line 3361) omits normalized `repo` from the `ending === "failed"` key (keys on `(workflow, "failed", time.start)` instead of `(repo, workflow, time.start)`), `scripts/harvest/bkit-harvest.test.mjs` does not exercise `outcomeBySha` via `renderReport`, and lines 1440-1444 leave an orphaned stale `MARK_ROWS` JSDoc comment above `runKey` — Fixable: true
TASK 5: `.bkit/core/engine/commands/workflow/run-facts.ts` `testsLockBlock` sums `heldMs` and `waitMs` across both `test-span` and `test-run` rows unconditionally, which double-counts every completed `bkit tests run` that emits both an enriched `test-run` row and a `test-span` row (prefer `test-span` rows when present, falling back to `test-run` only when no `test-span` row exists) — Fixable: true
