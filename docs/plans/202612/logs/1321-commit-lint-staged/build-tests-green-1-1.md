Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1321-commit-lint-staged-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a staged engine file with a lint error" | red | passed |
| 1 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a badly formatted hook source and leaves it unchanged" | red | passed |
| 1 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "ignores a lint error in an unstaged file" | red | passed |
| 1 | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "lintstagedrc.example.json" | red | passed |

## Gaps

None.
