Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1289-cursor-ignores-bkit-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 8 | `.bkit/core/engine/checks/before/index.test.ts` "caps the unknown Cursor hooks event keys the advisory names" | red | passed |
| 9 | `.bkit/core/engine/checks/before/index.test.ts` "names a Cursor hooks key that trims to a documented event in a form unlike the event" | red | passed |
| 9 | `.bkit/core/engine/checks/before/index.test.ts` "names a Cursor hooks key with a leading non-breaking space in a form unlike afterFileEdit" | red | passed |

## Gaps

None.
