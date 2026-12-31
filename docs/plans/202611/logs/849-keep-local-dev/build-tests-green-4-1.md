Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/849-keep-local-dev-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 13 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an index lock in the main checkout logs git's own error text and reports blocked: git-refused" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an edit in the way logs git's error text with the file name and reports blocked: edited-files" | red | passed |

## Gaps

None.
