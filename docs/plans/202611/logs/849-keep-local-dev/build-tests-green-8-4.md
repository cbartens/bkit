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
| 16 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "an unstaged deletion of a file the update changes reports blocked: edited-files and stays deleted" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "a folder replaced by a link keeps the link when the update changes a file of that folder" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "an install that outlives its time limit reports installed false" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` "the ship close posts its comment before the local dev install runs" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "commitOwnSet > a slow fast-forward beside a rows commit lets both end well with a clean tree" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "commitOwnSet > a wrong commit is taken back to its own parent when dev moved without a reflog entry" | red | passed |

## Gaps

None.
