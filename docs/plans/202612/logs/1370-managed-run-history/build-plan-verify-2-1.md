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

None

## Notes

- **Group 2 task checks (Tasks 5–9):** All 5 tasks in `build-brief-2-1.md` are satisfied by the group diff (`build-diff-2-1.md`, `e68b5cdd6..69f9d0f24`) and current codebase, within plan caps (5 tasks, 7 `TEST FIRST` tests):
  - **Task 5:** `verifyUnprovenProofOnDisk` (`.bkit/core/engine/commands/workflow/decisions.ts:321-362`) reads metadata via `unprovenProofMetadata` without calling unwrapped `readIf(abs)` on live test files, resolves test paths via `resolveContainedPath`, and catches `fs.readFileSync(abs)` errors to fail closed (`block-drift` / `file-hash-drift`, `re-run bkit tests replay`) across `decisions apply --by=manager` (exit `7` + canonical `[bkit-decisions]` stderr) and `whoMayAnswerParts` (`decisions check` and `decisions counts` via `pauseDisplay`).
  - **Task 6:** `unprovenProofMetadata` (`.bkit/core/engine/commands/workflow/open-decision.ts:1325-1389`) validates title and active-run `test-proof` metadata without UTF-8 file reads; `verifyUnprovenProofOnDisk` reads raw bytes once via `resolveContainedPath` + `try { fs.readFileSync(abs) } catch` and checks `gitBlobSha(buf)` (`blob-drift`) strictly before `sha256Hex(buf)` (`file-hash-drift`) when `candidateBlock === null`, accepting unmodified non-UTF-8 files.
  - **Task 7:** `stateAtBuild` (`.bkit/core/engine/commands/workflow/summary.ts:504`) returns `"Verified by manager (test proof)."` when `!item.assumed && item.verified`, matching `stateAtShip` and `decisions pending`.
  - **Task 8:** `collectGroup4WorkflowSurfaces` (`.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1077-1122`) narrows both `Accept (verified)` and attended `UNPROVEN` exclusions (`isAllowedAcceptVerifiedLine` requires explicit `write no ... TEST EXCEPTION` and rejects `--by=manager` / `hard[\s-]blocker`; `isAllowedAttendedUnprovenLine` rejects `TEST EXCEPTION`, `waiver`, `--by=manager`, `hard[\s-]blocker`) while keeping existing allowed-content assertions and live `bkit-build.md` green. Sensitive-file edit is covered by owner approval `"Q222 A"` (`build-decision-1-1.md`, `#1370#issuecomment-8133805066`).
  - **Task 9:** `decisions apply --by=manager` (`.bkit/core/engine/commands/workflow/decisions.ts:1893-1911`) handles all `Question: UNPROVEN` options inside the `UNPROVEN` branch without falling through to `whoMayAnswer`, refusing any option other than exact `Accept` with `EXIT_OWNER_ONLY` (`workflow:build.test-exception`); `open-decision.ts:1438` `whoMayAnswer` requires exact `option.trim() === "Accept"`; `containedReadAt` (`decisions.ts:368-380`) confines non-decision/status reads via `resolveContainedPath` for both `whoMayAnswerParts` and `decisions apply --by=manager`.
- **Test-first audit (`build-tests-green-2-1.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` across all 7 planned `TEST FIRST` tests (red → passed), with no `Updated tests`, `Taken over`, or `Already landed` entries.
- **Fresh verification checks:** Ran Vitest (`unit`) on all 4 affected test files (`.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`, `.bkit/core/engine/commands/workflow/decisions.test.ts`, `.bkit/core/engine/commands/workflow/open-decision.test.ts`, `.bkit/core/engine/commands/workflow/summary.test.ts`): 4/4 test files passed, 560/560 tests passed. Confirmed `dist/commands/workflow/{decisions,open-decision,summary}.js` match source and `bkit-text-ceiling.json` is unchanged in Group 2.
- **Earlier records:** `build-decision-1-1.md` records owner approval `"Q222 A"` for the plan and Sensitive-file change; `build-decision-1-2.md` and `build-plan-current.md` cover Group 1 items (Tasks 2–4) with no open impact on Group 2.

## Identified Gaps Log

None

