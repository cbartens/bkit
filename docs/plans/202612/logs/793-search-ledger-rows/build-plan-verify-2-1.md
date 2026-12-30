Verdict: PASS
Failures: 0
Fixable: false
Tasks: 6, 7
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Task 6:** satisfied. `rowsNamingPlan` keeps the `N` / `#N` / key match and adds `issueRefs` with the configured tracker and scope.
  - The built CLI, run in scratch repositories, listed `1271`, `#1271`, `ISSUE-1271` and the GitHub URL, also with `/`, `?x=1` or `#issuecomment-1` behind the number. It left out `/12710`, `/12710#issuecomment-1271` and the URL of another repository.
  - The Linear and Jira URL forms matched. A longer number, another Linear team and another Jira site did not.
  - On a copy of `docs/deferrals.jsonl` it now lists `1236-model-effort-separate`, `1236-mechanical-fixes-separate`, `1236-mechanical-routing-separate` and `1289-live-cursor-checks-deferred-to-owner-use` for their issues.
- **Task 7:** satisfied. The `#` suffix is cut only for `rowsNamingPlan`. On the same copy, a plan that changes `decisions.ts` and `bkit-build.md` now lists `1038-gate-only-loop-question-wording` and `1038-pending-takeover-interruption`.
- **Behaviour kept:** `featureDeferrals`, `namesFeature` and `pathToken` are unchanged. `bkit ledgers triage` calls `namedPaths` with no cut, so it reads paths as before.
- **`dist/`:** the three changed files carry the same changes as their sources, by reading the diff. No build was run here.
- **Tests run:** `context.test.ts`, `ledgers.test.ts` and `fids.test.ts` (538 passed), and `ship-verdict.integration.test.ts` (18 passed). The group gate was not run here.
- **Test-first audit:** `Enforced: true`, 0 gaps, 0 unproven. Both planned tests were red, then passed.
- **Not covered by a test, no gap:** a URL with `/`, `?` or a comment anchor behind the issue number. It works in the built CLI, and no `DONE WHEN` names it.
- **Protected files:** the group diff changes none of the files listed under `Sensitive-file changes`.

## Identified Gaps Log

None
