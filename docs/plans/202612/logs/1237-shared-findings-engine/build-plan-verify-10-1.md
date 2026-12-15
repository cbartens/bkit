Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 37, 38, 39, 40
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 10

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Verified Group 10 (`Tasks 36, 37, 38, 39, 40`) against `build-diff-10-1.md`, `build-tests-green-10-1.md`, and the codebase. Ran Vitest unit tier on `.bkit/core/engine/commands/workflow/review.test.ts`, `.bkit/core/engine/commands/workflow/counters.test.ts`, `.bkit/core/engine/commands/workflow/decisions.test.ts`, `.bkit/core/engine/commands/workflow/review-findings.test.ts`, and `.bkit/core/engine/commands/workflow/challenge.test.ts` (5 test files, 430 tests passed).

- **Satisfied tasks:** Tasks 37, 38, 39, and 40 satisfy their `DONE WHEN` criteria and `TEST FIRST` checks (`dist/` and `docs/capabilities.md` are also rebuilt).
- **Unsatisfied task (Task 36):** `bkit review check` (`.bkit/core/engine/commands/workflow/review.ts:825-856`) now permits appending a fresh `finding-check` row at `HEAD` when a same-round `rejected` row is stale, but downstream consumers (`challenge.ts:892-915` in `challenge merge` and `review.ts:467-510` in `review open`) still pass every `currentRoundChecks` row with `result === "rejected"` (including superseded earlier stale rows) to `checkStaleEvidence` and pass the resulting `staleIds` (keyed by finding `id`) to `deriveFindingStatuses`, which skips all check rows for that `id` — including the fresh superseding row at `HEAD`. Consequently the fresh check does not supersede the stale row, `challenge merge` still marks the finding `needs-validation` and returns `route: "validate"` a second time (preserving the Step 11 deadlock), and `review open` still reports it as `needs-validation` / `unsettledHigh`. Fixable by evaluating `currentStale` only against each finding's latest current-round check (when `result === "rejected"`), so a newer `confirmed` or fresh `rejected` row supersedes an earlier stale same-round `rejected` row.
- **Already landed (`build-tests-green-10-1.md`):**
  - Task 37 `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route stops UNSETTLED when the routed pause lacks owner approval even if another pause matches continuedByOwner" — passed at the group's red, accepted by the tests step because `decisions.ts:1519` already enforces `i.by === "owner"` on every item of the routed `UNSETTLED` pause before calling `grantLoopAllowance`.
- **Supplied decision record (`build-decision-1-2.md`):** Prior holistic decision record (all items `Fix now` -> Group 8 Tasks 28–30); accepts no Group 10 gap.

## Identified Gaps Log
TASK 36: fresh superseding finding-check at HEAD does not supersede a stale same-round rejected check in challenge merge or review open — .bkit/core/engine/commands/workflow/challenge.ts:892-915 and .bkit/core/engine/commands/workflow/review.ts:467-510 pass all currentRoundChecks with result === "rejected" (including superseded stale rows) to checkStaleEvidence and pass staleIds (keyed by finding id) to deriveFindingStatuses, which discards the fresh superseding row too and still loops challenge merge into route "validate" — Fixable: true
