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
| 20 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "code expressions such as ctx.env and row.key do not send a question to the owner" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "record --by=manager names host permission and hook registration files in its refusal" | red | passed |
| 20 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "the sensitive-file rows name host permission and hook registration files" | red | passed |

## Gaps

None.
