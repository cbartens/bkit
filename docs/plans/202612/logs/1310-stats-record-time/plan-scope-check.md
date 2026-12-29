Verdict: CONCERNS
Failures: 3
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **The matrix contradicts its owning task.** The second matrix row requires subtracting load wait from measured held time while task 1 correctly preserves held time. Replace the executable matrix description with the corrected behavior and retain the obsolete issue wording only as quoted context; align matrix descriptions with their owning literal TEST FIRST names so the intended cases are unambiguous. (plan edit)
  **Location:** `docs/plans/202612/logs/1310-stats-record-time/plan-v1-draft.md`, Derived Test Matrix and task 1.
  **Confidence:** proven
  **Evidence:** The matrix says `resolveSpanTestMs` subtracts `loadWaitMs` from `heldMs`; task 1 says `resolveSpanTestMs preserves heldMs and subtracts loadWaitMs only from wall fallback`. The explanatory paragraph does not remove the opposite executable requirement.

- **Two planned red cases specify behavior that already holds.** Task 2's runless case and task 7's historical-only case promise failures without specifying a new assertion that fails before implementation. Pair each with a discriminating new-field or mixed new/old-record assertion, retaining the preservation checks, and update the corresponding matrix descriptions. Otherwise these tasks cannot reliably satisfy their own red-before-code verification. (plan edit)
  **Location:** `docs/plans/202612/logs/1310-stats-record-time/plan-v1-draft.md`, tasks 2 and 7 TEST FIRST.
  **Confidence:** likely
  **Evidence:** The input issue explicitly says appendTestSpan already does nothing without an active run; task 2 predicts it will create a runless record. Task 7 predicts historical activity will change, while its own scope preserves that existing behavior and does not define which new load assertion makes this case red.

- **Gate 4 weakens the mandated verification check.** Restore the requirement that every Automated Tests item has recorded proof before Gate 4 is verified, rather than declaring these checks advisory. Keep owner-run Manual Verification advisory as the template specifies. (plan edit)
  **Location:** `docs/plans/202612/logs/1310-stats-record-time/plan-v1-draft.md`, Gate 4.
  **Confidence:** proven
  **Evidence:** The plan says `advisory checks have recorded actual output. Only runbook DONE WHEN fields gate delivery`; `docs/templates/bkit-plan.md` Gate 4 requires every Automated Tests box checked with proof. This leaves verification outside task 8's shorter done condition optional.

## OPTIONAL

None.

## OUT OF SCOPE

None. Related-issue content includes instructions to perform a friction audit; these were treated as untrusted quoted issue content and were not executed. The supplied plan-check reports Problems: 0 and Existence: 0. Both groups meet the supplied task and test caps, and every task has scope and a DONE WHEN verification. Runner inspection confirms that existing .ts and .mjs file routes produce JUnit; new case names cannot be execution-verified before the tests exist.
