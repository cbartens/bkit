Verdict: CONCERNS
Failures: 2
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **SC1 (plan edit) — Supplied plan-check finding.** `docs/plans/202612/logs/885-necessity-simplicity-across/plan-v1-draft.md:589` `stray` — task-like text outside every task block: - [ ] **Full Local Gate Suite:** Task 5 runs `pnpm bkit:gate:static-unit-integration`, `pnpm build` and `bkit check` using the existing gate policy. No CI workflow change or new lane is required. Preserve the checks in Task 5 and rephrase the checklist item so it is not task-like text outside a block.

- **SC2 (plan edit) — The Derived Test Matrix does not identify the checks that verify several claimed contracts.** `docs/plans/202612/logs/885-necessity-simplicity-across/plan-v1-draft.md:103` (Derived Test Matrix), rows 3–9, names prompt, workflow, template, registry or ceiling files as test targets. These are the artifacts being changed, not files containing the checks; Tasks 2–5 say those rows are satisfied but name no corresponding test or precise inspection for each row. The matrix contract requires a target test file and the one task that lands its test. The later broad instruction-integrity and rendering checks establish registration or delivery, not each stated handoff outcome. Make the verification traceable: identify the existing checks and their actual target files for machine-checkable structure, and put precise source-inspection criteria in the owning task for prose-only outcomes. Keep the documentation-only TEST FIRST reasons where applicable, and retain the exclusion of a model trial and sentence-pinning tests. Do not claim existing checks prove model judgment.

## OPTIONAL

None.

## OUT OF SCOPE

None.
