Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1215-verifiers-flag-owner-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "holistic integration step applies the partial-diff and lowered-ceiling rules on its ceiling bullet" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json" | red | passed |

## Gaps

None.
