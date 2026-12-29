Verdict: CONCERNS
Failures: 3
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **The acceptance contract is still missing.** Narrative and Success Criteria retain the required missing-source markers; Q1 proposes useful wording but expressly excludes it from the contract until answered. Obtain the owner's wording or adoption of the proposal, then copy it into both sections before proceeding. Do not invent approval. (plan edit)
  **Location:** `docs/plans/202612/logs/1335-plan-review-ignores/plan-v1-draft.md` § Acceptance Scenario
  **Confidence:** proven
  **Evidence:** Both sections say “⚠️ MISSING”; Q1 says the proposed text is “not the contract until answered.” The supplied bug report has no source Narrative or Success Criteria.

- **The test/reference reuse row does not name the files it decides.** Replace the generic File cell with concrete existing paths, splitting rows as necessary, and retain their searches and owning tasks so each EXTEND traces to an explicit MODIFY and runbook scope. (plan edit)
  **Location:** `docs/plans/202612/logs/1335-plan-review-ignores/plan-v1-draft.md` § Reuse Inventory, Tests and reference docs
  **Confidence:** proven
  **Evidence:** Its File cell reads “Existing test and documentation paths in Tasks 1–5”; the inventory contract requires each row to name its decided file. The later tasks identify paths, but the row does not.

- **Verification contradicts the required publication check.** Reconcile Verification Plan with Task 5 and the matrix: retain the separately authorized real GitHub publication/read-back requirement, explain its execution and evidence outside the offline gate, and remove the claim that no network, external API or live tier is introduced. (plan edit)
  **Location:** `docs/plans/202612/logs/1335-plan-review-ignores/plan-v1-draft.md` § Verification Plan
  **Confidence:** proven
  **Evidence:** Task 5 DONE WHEN requires a real GitHub read-back receipt and the matrix calls it @live (golden), whereas Automated Tests says “No UI, external API, network, database migration or @live tier is introduced.” `docs/testing.md` says the automated project lanes exclude live services. The publication scope is present, but the verification section is internally broken.

## OPTIONAL

None.

## OUT OF SCOPE

None.
