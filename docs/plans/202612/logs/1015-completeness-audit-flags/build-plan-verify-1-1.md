Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 4
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

`Group 1`

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Tasks 1, 2 and 4:** their `DONE WHEN` holds. `resolveActiveRun` resolves by branch, lock, changed logs, then the scan. Each November log gained one `workflow-failed` row at `2026-12-29T23:11:37Z`, later than every other row in its file.
- **Task 3:** every named test passes and the Step 8, 9 and 10 behaviour is as planned, but the `status route` waiver reaches Step 7 (see the gap).
- **Evidence for the gap:** the compiled checker from before the code step (`2e601aed5`) and the current one ran on the same rows. For a repeat Step 7 visit without `status route`, the old one reports it and the new one reports nothing. Over the 179 recorded build runs, judged against today's workflow text, 34 Step 7 `status route` reports disappear.
- **Checks run:** `lib.test.ts`, `status-holes.test.ts`, `completeness.test.ts` and `lib-boundaries.test.ts` pass (195 tests). `bkit:graph:check`, `format:check`, `format:tables:check`, `bkit:lint:prose`, `bkit:text:ceiling check` and `bkit:check:dist --ref=HEAD` exit 0.
- **Test-first audit:** `Verdict: PASS`, no gaps, no unproven tests.
- **Existing test changed by the code step:** `derives a required call from each {BKIT} literal` now leaves flag values out of its count. The assertion stays, and the brief's `Deviations` allow it.
- **Sensitive files:** `build-decision-1-1.md` (owner `PLAN_REVIEW`, `Q21 A`) covers `status-holes.ts` and `lib.ts` with their built copies. The group changes no other protected file.
- **Ledger row left open:** `Deviations` lists `engine-journal-misattributes-calls-to-stale-run` among the rows to close. The code step kept it `TRIAGED` with a narrower text, because the plan keeps the last scan: on `dev` with no live lock and no changed log, one stale log still collects unflagged calls. No task's `DONE WHEN` names the row, so this is not a gap. The manager may want to decide it.

## Identified Gaps Log

TASK 3: `check` in `.bkit/core/engine/checks/status-holes.ts` (`routed && key === "status route"`) waives `status route` for every visit of a routed group, not only the `build-plan-verify` calls of Step 8. A repeat Step 7 visit of group 1 after a verify round that skipped its required `status route` is now reported clean; the build before this group reported it. This breaks the limit "Never make a real skipped call look clean" and the plan line that leaves Step 7/9 handling untouched. Limit the waiver to the primary writer's calls (`c.writer === primary`), add a test that a repeat Step 7 visit still reports the skipped `status route`, with and without a new `build-group-start` row, and rebuild `dist/checks/status-holes.js` — Fixable: true
