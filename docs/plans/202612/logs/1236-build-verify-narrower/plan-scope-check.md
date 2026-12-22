Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **Required automated verification is described as advisory.** Restore the template's required Automated Tests and Gate 4 completion semantics, and put the full local gate and `bkit check` requirement in Task 5's completion criteria if the runbook is intended to carry all completion requirements. (plan edit)
  **Location:** `docs/plans/202612/logs/1236-build-verify-narrower/plan-v1-draft.md:444`
  **Confidence:** proven
  **Evidence:** Lines 444 and 453 call automated checks advisory and place completion requirements exclusively in the runbook. Tasks 1–4 require their selected matrix tests; Task 5 requires build, scratch inspection and dist/drift checks, but does not require the full local suite. `docs/templates/bkit-plan.md` § Verification Plan requires the deepest declared gate and `bkit check` to pass, followed by Gate 4 with proof for every Automated Tests box. This is a broken mandated section even though the draft elsewhere preserves production full review.

## OPTIONAL

None.

## OUT OF SCOPE

None.
