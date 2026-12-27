Verdict: PASS
Failures: 0
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

None.

## OPTIONAL

- **Stale task-number cross-references in `Documentation Consultation`.** Update the `capabilities` row from "Task 11" to "Task 10" and the `prompts & workflows catalogs` row from "Task 4" to "Task 6" so both match the 10-task runbook.
  **Location:** `docs/plans/202612/logs/1369-step-15-automatic/plan-v1-draft.md:264-265`
  **Confidence:** proven
  **Evidence:** `plan-v1-draft.md` lines 264–265 cite Task 11 and Task 4, whereas the runbook has Tasks 1–10 and places `pnpm bkit:graph:refresh` in Task 10 and `.bkit/core/.bkit/prompts.md` in Task 6.

- **Test count mismatch between `Derived Test Matrix`, runbook `TEST FIRST`, and `Verification Plan`.** Align `Verification Plan`'s "All 38 `Derived Test Matrix` unit/static cases" wording (and optionally split the combined `run-facts.test.ts` and `bkit-harvest.test.mjs` rows in `Derived Test Matrix`) so the matrix, runbook, and verification counts match cleanly.
  **Location:** `docs/plans/202612/logs/1369-step-15-automatic/plan-v1-draft.md:683`
  **Confidence:** proven
  **Evidence:** `Derived Test Matrix` (lines 90–125) lists 36 rows (34 Unit/Static + 2 Integration), while the runbook lists 38 `TEST FIRST` tests (36 Unit/Static + 2 Integration) because Tasks 9 and 10 each expand one combined matrix row into two `TEST FIRST` entries.

- **Unmirrored `Exempt` row in `Out of Scope`.** Row 5 (`Other Group 4 owner-only ask points, owner wait attribution (#1331), and managed-run active marker liveness overhaul`) cites existing tracker `#1331` and `1300-*` decisions without a `docs/deferrals.jsonl` row; if strict 1:1 ledger mirroring is desired for every `Exempt` row, add a `scope-declared` deferral row or note why existing tracking suffices.
  **Location:** `docs/plans/202612/logs/1369-step-15-automatic/plan-v1-draft.md:196`
  **Confidence:** likely
  **Evidence:** `docs/deferrals.jsonl` lines 959–962 mirror rows 1–4 of `Out of Scope` (`1369-*` keys), while row 5 has no `1369-*` deferral key.

## OUT OF SCOPE

None.
