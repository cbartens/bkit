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
| 14 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "the owner keeps named env files, key files and the other CI and deployment files" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "host permission and hook registration files stay with the owner" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "record --by=manager refuses a host permission or hook registration file" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "CI, deployment and secret files of other common hosts stay with the owner" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "the owner keeps the CI, secret and script files that the landing review of group 2 listed" | red | passed |
| 19 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "the sensitive-file Fix now row is the manager's and the pause rows say what the engine cannot recognise" | red | passed |
| 19 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "a failed word check names the manager's share of a raise" | red | passed |

## Gaps

None.
