Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1046-measure-idle-time-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 5 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "chatTimestamps leaves out the times of an unnamed root and sibling worker chats" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "chatTimestamps returns null for a run that also ran on Cursor" | red | passed |

## Gaps

None.
