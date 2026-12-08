Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1002-build-one-planned-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 21 | `.bkit/core/engine/commands/workflow/tests.test.ts` "changedTestItemMatches rejects substring cross-test approvals and accepts name-before-file legacy titles" | red | passed |
| 22 | `.bkit/core/engine/commands/workflow/tests.test.ts` "changedTestItemMatches does not approve a different file or substring test name from a prose or single-span CHANGED_TESTS item" | red | passed |
| 23 | `.bkit/core/engine/commands/workflow/tests.test.ts` "a CHANGED_TESTS decision does not retroactively approve a later changedTests row recorded after the decision" | red | passed |

## Gaps

None.
