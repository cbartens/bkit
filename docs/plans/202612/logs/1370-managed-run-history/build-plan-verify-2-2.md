Verdict: PASS
Failures: 0
Fixable: false
Tasks: 5, 6, 7, 8, 9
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

- Attempt 1: `docs/plans/202612/logs/1370-managed-run-history/build-plan-verify-2-1.md` (`Verdict: PASS`, `Tasks: 5, 6, 7, 8, 9`, commit `58d20b7ce`), followed by Group 2 gate remediation `docs/plans/202612/logs/1370-managed-run-history/build-plan-gaps-remediate-2-1-log.md` (`Verdict: PASS`, `Fixed: 1` — replaced `try/catch` in `containedReadAt` with `readTextFile(abs)` and rebuilt `dist/`, commit `2bfd06c69`).

## Notes

- **Group 2 task checks (Tasks 5–9):** All 5 tasks in `build-brief-2-1.md` are satisfied by `build-diff-2-2.md` (`e68b5cdd6..2bfd06c69`) and the current codebase, within plan caps (5 tasks, 7 `TEST FIRST` tests; max 2 tests across 2 files per task):
  - **Task 5:** `verifyUnprovenProofOnDisk` (`.bkit/core/engine/commands/workflow/decisions.ts:321-362`) reads pause and status metadata via `unprovenProofMetadata` without calling unwrapped `readIf(abs)` on live test files, resolves test paths via `resolveContainedPath`, and catches `fs.readFileSync(abs)` errors to fail closed (`block-drift` / `file-hash-drift`, `re-run bkit tests replay`) across `decisions apply --by=manager` (exit `7` + canonical `[bkit-decisions]` stderr matching `docs/observability.md:121`) and `whoMayAnswerParts` (`decisions counts` and `decisions check` via `pauseDisplay` at `decisions.ts:477,519`).
  - **Task 6:** `unprovenProofMetadata` (`.bkit/core/engine/commands/workflow/open-decision.ts:1325-1389`) validates title and active-run `test-proof` metadata without reading live test files as UTF-8; `verifyUnprovenProofOnDisk` reads raw bytes once via `resolveContainedPath` + `try { fs.readFileSync(abs) } catch` and checks `gitBlobSha(buf)` (`blob-drift`) strictly before `sha256Hex(buf)` (`file-hash-drift`) when `candidateBlock === null`, accepting unmodified non-UTF-8 files whose raw hashes match.
  - **Task 7:** `stateAtBuild` (`.bkit/core/engine/commands/workflow/summary.ts:504`) returns `"Verified by manager (test proof)."` when `!item.assumed && item.verified`, matching `stateAtShip` (`summary.ts:472`) and `decisions pending`.
  - **Task 8:** `collectGroup4WorkflowSurfaces` (`.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1077-1122`) narrows both exclusions via `isAllowedAcceptVerifiedLine` (requires `write no ... TEST EXCEPTION` and rejects `--by=manager` / `hard[\s-]blocker`) and `isAllowedAttendedUnprovenLine` (rejects `TEST EXCEPTION`, `waiver`, `--by=manager`, `hard[\s-]blocker`), while keeping existing allowed-content assertions and live `.bkit/core/workflows/bkit-build.md` green. Sensitive-file change is covered by owner approval `"Q222 A"` (`build-decision-1-1.md`, `#1370#issuecomment-8133805066`).
  - **Task 9:** `decisions apply --by=manager` (`.bkit/core/engine/commands/workflow/decisions.ts:1890-1910`) handles all `Question: UNPROVEN` options inside the `UNPROVEN` branch without falling through to `whoMayAnswer`, refusing any option other than exact `Accept` with `EXIT_OWNER_ONLY` (`workflow:build.test-exception`); `open-decision.ts:1438` `whoMayAnswer` requires exact `option.trim() === "Accept"`; `containedReadAt` (`decisions.ts:368-377`, updated in remediation commit `2bfd06c69` to use shared `readTextFile(abs)` from `.bkit/core/engine/shared/json.ts:26`) confines non-decision/status reads via `resolveContainedPath` and fails closed on read errors for both `whoMayAnswerParts` (`decisions.ts:392`) and `decisions apply --by=manager` (`decisions.ts:1862`).
- **Test-first audit (`build-tests-green-2-2.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` across all 7 planned `TEST FIRST` tests (red → passed), with no `Updated tests`, `Taken over`, or `Already landed` entries.
- **Fresh verification checks (attempt 2, HEAD `2bfd06c69`):**
  - Vitest (`unit`) on all 4 affected test files (`.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`, `.bkit/core/engine/commands/workflow/decisions.test.ts`, `.bkit/core/engine/commands/workflow/open-decision.test.ts`, `.bkit/core/engine/commands/workflow/summary.test.ts`): 4/4 test files passed, 560/560 tests passed.
  - `pnpm exec tsc --noEmit`: exit `0` (clean).
  - `pnpm exec oxlint` on all 7 Group 2 changed files: 0 warnings, 0 errors.
  - Confirmed `dist/commands/workflow/{decisions,open-decision,summary}.js` match source (including `readTextFile` in `dist/commands/workflow/decisions.js:36,249`) and `bkit-text-ceiling.json` is unchanged across `e68b5cdd6..HEAD`.
- **Earlier records:** `build-decision-1-1.md` records owner approval `"Q222 A"` for the plan and Sensitive-file changes; `build-decision-1-2.md` and `build-plan-current.md` cover Group 1 items (Tasks 2–4) with no open impact on Group 2.

## Identified Gaps Log

None
