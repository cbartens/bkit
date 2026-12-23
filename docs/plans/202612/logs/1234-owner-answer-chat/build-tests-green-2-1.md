Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1234-owner-answer-chat-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/install/shell-permissions.test.ts` "the rendered OpenCode config denies sudo bkit decisions apply --by=owner" | red | passed |
| 7 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "bkit's own --by=owner prompt rules in .codex/rules/bkit.rules raise no host-local-ask advisory" | red | passed |
| 7 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "another prompt rule beside bkit's own --by=owner rows is still reported, and only it is counted" | red | passed |
| 7 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory" | red | passed |

## Gaps

None.
