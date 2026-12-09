Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **SC-1 (plan edit) — Gate 1 weakens the mandated owner-confirmation criteria.** `plan-v1-draft.md:211` says, “These boxes are build-phase advice,” covering the Acceptance Scenario, Breaking Changes and Open Questions confirmations immediately above it. `docs/templates/bkit-plan.md` requires those confirmations to be ticked by a human and Gate 1 to verify its prerequisites; its advisory exception applies to Manual Verification, not Gate 1. Remove the blanket advisory sentence or explicitly limit it to checks that the governing workflow makes advisory. Preserve the three owner-confirmation requirements and leave their boxes unchecked until confirmation is recorded. This changes the plan's criteria, not its approved feature scope.

## OPTIONAL

- **SC-2 — Cover a mixed result across multiple named tests.** `plan-v1-draft.md:309-310` and Task 5 require every named case to prove its expected assertion, but the listed proof tests describe individual passing, missing and failing cases. Add an explicit parameterized case to the existing Task 5 integration test where one named test proves the assertion and another passes or fails differently; verify that the aggregate result remains unproven. This checks the already-scoped “all named tests” condition without a new runner or test file.

## OUT OF SCOPE

None.
