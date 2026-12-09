Verdict: PASS
Failures: 0
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

None.

## OPTIONAL

- **`loopProgress` gate-passed-while-verify-still-concerns edge case (`plan-v1-draft.md:324-331`):** `bkit tests run` omits `failedTests` (`failedTestsField([])` returns `{}`) on a `PASS` `test-run` row. On a gated check loop (`build-plan-verify` + `build-group-gate-{N}` or `build-holistic-gate`), if round `prev` recorded `failedTests: ["A"]` and round `last` passes the gate (`lastRow.verdict === "PASS"`, `lastRow.failedTests === undefined`) while `build-plan-verify` still reports `CONCERNS` (`clean(last) === false`), the draft's `clean(last) || Array.isArray(lastRow?.failedTests)` guard falls into `Else → trend = "worse"`. Treat `lastRow?.verdict === "PASS"` alongside `clean(last)` as `lastTests = []` (and add a unit case in `counters.test.ts` if desired).
- **`Gate — Loop Question` checklist reference (`bkit-debug.md:198`, Task 3):** Task 3 deletes `counters progress` from `Loop Question` and its `TEST FIRST` case checks that `Loop Question` no longer keeps `counters progress`. Explicitly include updating `Gate — Loop Question` (`bkit-debug.md:198`, which currently names `(counters progress)`) to reference `bkit loops next` so the gate bullet stays accurate and does not trip the new `workflow-shape.test.ts` check.
- **Fourth assumption failure-mode phrasing (`plan-v1-draft.md:159`):** The `#907` / `#1138` assumption's `→` clause currently describes a successful rebase outcome rather than what breaks if the assumption is wrong; reword it to name the failure mode (e.g., if `#1138` alters Step 3's `{TEST_ARTIFACT_FLAG}` shape or `#907` changes `loopProgress`'s return contract differently, Task 2/Task 3 will need a rebase adjustment).

## OUT OF SCOPE

None.
