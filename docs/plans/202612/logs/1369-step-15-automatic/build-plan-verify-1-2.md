Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 3, 4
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

- `docs/plans/202612/logs/1369-step-15-automatic/build-plan-verify-1-1.md` (Verdict: CONCERNS, Failures: 4, Tasks: 1, 4)
- `docs/plans/202612/logs/1369-step-15-automatic/build-plan-gaps-remediate-1-1-log.md` (Fixed 2 of 4 gaps: Task 2 `lockBaselines`/`touchedTests` fix in `tests.ts` and Task 3 `PROCESS_GROUP_WATCHDOG` fix in `junit.ts`; 2 locked `TEST FIRST` test gaps blocked awaiting planned-test takeover)

## Notes

- Decision record `docs/plans/202612/logs/1369-step-15-automatic/build-decision-1-1.md` records owner Q191 A (plan review acceptance, `assumed: false`); no verification gaps are accepted by any decision record. `scripts/gate/bkit-text-ceiling.json` is unchanged (not required in Group 1).
- Test-first audit (`build-tests-green-1-2.md`): `Enforced: true`, `Verdict: CONCERNS`, `Gaps: 2`, `Unproven: 0` (no `Taken over`, `Updated tests`, or `Already landed` entries).
- **Tasks satisfied (`1, 3, 4`):**
  - **Task 1:** Cycle-free `test-identity.ts` (zero imports from `tests.ts`), `tests.ts` re-exports, `plan-blocks.ts` matrix `Type` / `e2e` parsing, `conventions.test.ts` (16/16), `test-identity.test.ts` (2/2), and `plan-blocks.test.ts` all pass with zero gaps.
  - **Task 3 (now satisfied after remediation):** `junit.ts` `PROCESS_GROUP_WATCHDOG` now waits for `!groupAlive()` before exiting `124` and propagates `timeoutMs` and `load-high` `waitMs` (`writeLockStatus` persists `wait_ms`); `worktrees.ts` `install` supports `timeoutMs`; `tests-base.ts` exports `proveAtParent`, `replayTempPrefix`, and `sweepStaleReplayWorktrees` reusing `dropLandTree`. Verified live via targeted unit run: `junit.test.ts` (32/32 pass) and `tests-base.test.ts` (23/23 pass).
  - **Task 4:** Cycle-free `test-proof.ts` (zero imports from `tests.ts` or `context.ts`), canonical fence helpers moved to `scrub-secrets.ts` and re-exported from `context.ts`, `node dist/cli.js help` exits `0`, `conventions.test.ts` (16/16), `cli-doc.test.ts` (7/7), `agent-wording.test.ts` (15/15), `test-proof.test.ts` (9/9), and the Task 4 integration test in `test-proof.integration.test.ts` all pass with zero gaps.
- **Task 2 remaining gap (`Fixable: true`):** Remediation resolved `lockBaselines` `newestBlob` updates and restored `if (block === null)` in `touchedTests`, fixing all 5 previously failing existing tests in `tests.test.ts` (305/306 pass in `build-tests-green-1-2.md`, `status.test.ts` 138/138 pass, `time-split.test.ts` passes, `tests.ts` lines 3822-3835 capture scrubbed bounded `failureMessage`/`failureDetail`, and `jsonl.md`/`docs/data-schema.md` are updated). Only the locked planned `TEST FIRST` test `captures scrubbed bounded failureMessage and failureDetail on tests red` remains `not-green` (exit 2) because its fixture omits an unconsumed `build-plan-tests` `step-done` row for group 1 (`requireOpenPlanTestsStep`); fixable via planned-test takeover.
- **Task 5 remaining gap (`Fixable: true`):** `bkit tests replay --apply` implementation and all 4 Task 5 unit tests in `test-proof.test.ts` pass, but the locked planned `TEST FIRST` integration test `clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven` in `test-proof.integration.test.ts` remains `not-green`: (1) `setupReplayRepo()` leaves `"history only"` unedited with `state: "red"` and `block: null`, so the restored `touchedTests` `blockHash` fallback correctly treats it as already proven rather than `unproven`; (2) line 340 invokes `bkit decisions pending --file=${statusPath} --json` and asserts `pending.json?.pending`, whereas `bkit decisions pending` requires `--fid` and `--month` and outputs `{ items, count }`. Fixable via planned-test takeover.

## Identified Gaps Log
TASK 2: `.bkit/core/engine/commands/workflow/tests.test.ts` `captures scrubbed bounded failureMessage and failureDetail on tests red` — not-green — Fixable: true
TASK 5: `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` `clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven` — not-green — Fixable: true
