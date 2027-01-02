Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1305-compaction-re-read-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 21 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "a compacted build chat takes the publish value of an ended run from its workflow-done row" | red | passed |
| 22 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build.md: a Failure Path after a compaction reads publish back before workflows fail deletes the saved prompt" | red | passed |

## Gaps

None.
