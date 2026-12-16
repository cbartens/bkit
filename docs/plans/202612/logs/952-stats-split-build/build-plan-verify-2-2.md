Verdict: PASS
Failures: 0
Fixable: false
Tasks: 4, 5, 6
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

- Attempt 1: `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-2-1.md` (`Verdict: CONCERNS`, `Failures: 2`, `Fixable: true`, `Tasks: 4, 6`).
- Remediation 1: `docs/plans/202612/logs/952-stats-split-build/build-plan-gaps-remediate-2-1-log.md` (`Verdict: PASS`, `Strategy: STANDARD`, `Fixed: 2`).

## Notes

- **Verified checks (1-minute load < 10 before each check):**
  - Plain `node` (`node -e 'import("./.bkit/core/engine/commands/workflow/time-split.ts")...'`) and `pnpm exec tsx` both loaded all 10 exports cleanly (`IDLE_GAP_MS`, `MARK_ROWS`, `activeSpans`, `mergeSpans`, `overlapMs`, `ownerStops`, `ownerWaitSpans`, `splitTimeWindow`, `subtractSpans`, `testAndLockSpans`), confirming zero imports and erasable TypeScript syntax only.
  - `node dist/cli.js help`, `pnpm bkit:check:dist`, `pnpm typecheck` (`tsc --noEmit` + `tsc -p tsconfig.test.json`), `pnpm bkit:lint:file` (13 TS files, 0 warnings, 0 errors), and `pnpm exec prettier --check` (15 modified files) all exited 0.
  - Unit tests (`pnpm bkit:test:file` on the 7 Group 2 test files): 7/7 files, 757/757 tests passed (`time-split.test.ts` 2, `telemetry.test.ts` 322, `run-facts.test.ts` 88, `workflows.test.ts` 270, `analysis.test.ts` 43, `stats.test.ts` 16, `conventions.test.ts` 16).
  - Harvest suite (`pnpm test:harvest`): 85/85 tests passed.
- **Test-first audit (`build-tests-green-2-2.md`):** `Enforced: true`, `Unproven: 0`, all 11 `TEST FIRST` tests passed after red. All 6 `delete-still-referenced` items for Task 5 (`MARK_ROWS` in `.bkit/core/engine/commands/workflow/run-facts.ts`; `IDLE_GAP_MS`, `MARK_ROWS`, `activeSpans`, `mergeSpans`, and `overlapMs` in `scripts/harvest/bkit-harvest.mjs`) were corroborated via `git grep` and resolved as **no gap**: every local duplicate definition was removed as Task 5 specified, and all remaining hits reference the canonical `.bkit/core/engine/commands/workflow/time-split.ts` exports, the intentional re-exports in `run-facts.ts` and `bkit-harvest.mjs`, compiled `dist/` output, or the unrelated `TimeBlock.activeSpans` field.
- **Attempt 1 gaps resolved:**
  - Gap 1 (`scripts/harvest/bkit-harvest.mjs` / `bkit-harvest.test.mjs`): `outcomeKey` in `renderReport` now includes normalized `repo` (`normRepo(o)`) for `ending === "failed"` outcomes, the orphaned `MARK_ROWS` JSDoc above `runKey` was removed, and the new `renderReport outcomeBySha keys failed outcomes by normalized repo, workflow and time.start` test verifies cross-repo separation and raw-slug-to-fingerprint matching.
  - Gap 2 (`.bkit/core/engine/commands/workflow/run-facts.ts` / `run-facts.test.ts`): `testsLockBlock` now prefers `test-span` rows when present and falls back to `test-run` rows only when absent, verified by the new unit test (`run-facts.test.ts`, 88/88 passing) and compiled into `dist/`.
- **Tasks 4, 5, 6:** All `DONE WHEN` criteria satisfied against `build-diff-2-2.md` and live codebase checks.

## Identified Gaps Log

None
