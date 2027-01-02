Verdict: PASS
Failures: 0
Fixable: false
Tasks: 8, 9
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 4

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Task 8 meets its `DONE WHEN`. `takesOff` in `.bkit/core/engine/commands/workflow/plans.ts` is the one function that decides whether another checkout takes a waiting pause off the list. `samePauseAccepted` and `covered` are gone from `pendingPlanReviews`. The function compares the file name and question text first, then the age of the newest accepted pause, and one matching checkout is enough. The doc comment of `pendingPlanReviews` states the rule once.
- Task 9 meets its `DONE WHEN` through the same function. A newer accepted pause takes the waiting one off when that checkout counts its own plan as reviewed, and neither sensitive-file list of the waiting plan is read for that.
- Table test: a separate script worked out the expected value of each of the 96 rows from the rule in Task 8's `UPDATE`, and all 96 match, with no duplicate row. The combinations without rows are the ones the test's comment names as impossible, plus `tied` with the waiting question accepted, which the comment assigns to the `same` rows. Case A, case B and the row with two other checkouts are present, and every row is compared from both checkouts.
- Two `DONE WHEN` sentences in Task 9 can be read more widely than the rule, and the rule decides. A pause newer than every accepted one still leaves the list when the accepting checkout holds the same question and counts its plan as reviewed (case A). A newer pause that is open and not accepted does not count towards the age.
- Test-first audit: enforced, no gaps, no unproven tests; the three planned tests were red before the code and green after. The code step did not change `plans.test.ts`.
- Existing tests: the tests step changed only the `decisionRelOf` and `addPause` helpers, whose defaults write the same fixtures. No existing test name or assertion was removed or changed.
- Checks run here: `plans.test.ts` 47 of 47 passed; `workflows.integration.test.ts` 23 of 23; `checks/tips/index.test.ts` and `plans.integration.test.ts` 66 of 66 together. `tsc --noEmit`, and `oxlint` and `prettier --check` on the changed source and test file, reported nothing.
- `dist/commands/workflow/plans.js` carries the same change, and `plans unreviewed --json` printed the same output from `dist/cli.js` and from the source. No build was run here. In this repository the command lists the same 9 features as the build on `dev`.
- Sensitive files: `build-decision-1-4.md` records `Fix now` by `manager`, not assumed, for `plans.ts` and `dist/commands/workflow/plans.js` in both tasks. The diff stays within the changes that its questions describe.
- `docs/testing.md` describes the new rule.
- The open rows of this feature in `docs/deferrals.jsonl` are deferred on purpose and are no gaps.


## Identified Gaps Log

None
