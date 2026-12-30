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
| 11 | `.bkit/core/engine/commands/workflow/summary.test.ts` "workflows summary keeps the guard FAIL after the build is started again" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager compares the cases when the question names shell-lex.js or a host deny list" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a consumer's own hook when there are no must-block cases" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager compares the cases when the question names the shell lexer" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a guard fix that names the shell lexer gives FAIL when a case went" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses an edit guard fix when a line of its test went" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/summary.test.ts` "an edit guard fix gives FAIL when a line of its test went" | red | passed |

## Gaps

None.
