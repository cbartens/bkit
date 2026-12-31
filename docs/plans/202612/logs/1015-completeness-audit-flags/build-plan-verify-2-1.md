Verdict: PASS
Failures: 0
Fixable: false
Tasks: 5
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

`Group 2`

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Rule built as planned:** in `check`, a gate-only visit owes no verify calls only when no `build-plan-tasks`, `build-plan-gaps-remediate` or `build-plan-gaps-remediate-holistic` row follows the last pause or restart. The older condition on `build-group-start` stays.
- **Tests:** the four planned tests and the two regression guards pass. `status-holes.test.ts` and `completeness.test.ts` pass in full (107 tests). The group only adds lines to `status-holes.test.ts`, so no existing test loses an assertion.
- **Replay on the compiled checkers before (`16dfad5d2`) and after (`HEAD`) the change:** the four orders of the task go from no report to `counters derive`, `context diff` and `steps finish` under the verify step. In Step 8 and Step 10, fix then pause then gate, and pause then fix then verify then gate, stay free of reports. So does the Step 8 order pause then `build-plan-tests` then gate.
- **Recorded runs:** the full verdict of both checkers is identical on all 179 build runs in the 185 tracked `status.jsonl` files. A separate count over the step rows finds 42 exempt gate-only visits, and none has a code or fix row after its last pause or restart.
- **Docs and `dist/`:** the sentence in `docs/testing.md` states the corrected rule, and the plan's Edge Cases, Derived Test Matrix and task text match it. `dist/checks/status-holes.js` matches its source.
- **Checks run:** `bkit:check:dist --ref=HEAD`, `typecheck`, `bkit:text:ceiling check`, `bkit:graph:check` and `ci prose` on `docs/testing.md` pass. `prettier --check` and `oxlint` on the changed files report no problem.
- **Not run:** the full suite and the group gate, which the workflow runs itself.
- **Test-first audit:** `Enforced: true`, `Verdict: PASS`, no gaps, no unproven tests.
- **Sensitive file:** `status-holes.ts` is in the plan's `Sensitive-file changes`, in decision `1147-sensitive-file-list-approved` and in the owner's `Q21 A` (`build-decision-1-1.md`). This task narrows the exemption that the approved edit added, so the check gets stricter. The manager's comment 8204780347 gives the same reason. `decisions answers` still prints `approvedSensitive: null` for that file, so a step that reads only this field would not see the approval.
- **Wording change of the gate's route line:** with "sub-step 8" changed to "step 8" in a copy of the Step 8 text, a plain gate rerun after a pause is reported as lacking `counters derive` and `context diff`. The existing test that expects no hole there would fail. The same holds for "sub-step 5" in Step 10. No extra test is needed for this.
- **Limit of the planned rule:** a fix, then a second pause or a restart, then a gate with no verify round between them is not reported, because only rows after the last pause or restart count. The plan and the manager's comment ask for this.
- **This run's own verdict:** `completeness check` exits 0 and still reports `HOLEY` for the same three calls of Steps 3, 4 and 5 that the earlier reports name. It reports no Step 8, 9 or 10 hole.
- **Journal rows from this check:** three `engine-call` rows (`decisions answers`, `completeness check`, `ci prose`) were added to this run's `status.jsonl`.

## Identified Gaps Log

None
