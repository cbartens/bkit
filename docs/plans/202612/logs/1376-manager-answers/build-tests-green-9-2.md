Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1376-manager-answers-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 25 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a guard fix when a line of a host's hook command test went" | red | passed |
| 25 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a guard fix when a line of a hook test that no list names went" | red | passed |
| 25 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a guard fix gives FAIL when a line of a host's hook command test went" | red | passed |
| 27 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "an edit of the network allowlist stays with the owner" | red | passed |
| 27 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "record --by=manager refuses an edit of the network allowlist" | red | passed |

## Gaps

None.
