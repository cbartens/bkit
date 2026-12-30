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
| 6 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "the table and the engine agree on every point the manager decides" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build and debug accept a manager approval that meets the three-part test" | red | passed |
| 9 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "update refuses the manager-issue flag with an equals sign" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "the owner keeps every release, deployment, infrastructure, CI and secret file the landing review listed" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager compares the cases when the question names only a case file or the hook folder" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a guard fix when a line of shell-permissions.test.ts went" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a guard fix that names only a case file or the hook folder gives FAIL when a case went" | red | passed |

## Gaps

None.
