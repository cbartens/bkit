Enforced: true
Red: 0
Accepted: 4
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202611/902-show-every-choice-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 8 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "choices taken without the owner reach the summary (headless, built CLI) > the build, debug and design lines end in summaries listing every choice" | passed-accepted | passes; accepted by the tests step: dist/ was already rebuilt from the Groups 1-2 engine edits (dist/commands/workflow/summary.js and workflows.js hold the section and featureRows code), so the lines already end in the section |
| 8 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "choices taken without the owner reach the summary (headless, built CLI) > the comment body and the final message carry the same section" | passed-accepted | passes; accepted by the tests step: dist/ was already rebuilt from the Groups 1-2 engine edits (dist/commands/workflow/summary.js and workflows.js hold the section and featureRows code), so the lines already end in the section |
| 8 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "choices taken without the owner reach the summary (headless, built CLI) > ship rolls up a design grill assumption and a build assumed accept" | passed-accepted | passes; accepted by the tests step: dist/ was already rebuilt from the Groups 1-2 engine edits (dist/commands/workflow/summary.js and workflows.js hold the section and featureRows code), so the lines already end in the section |
| 8 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "choices taken without the owner reach the summary (headless, built CLI) > a status file written before the change still produces a summary" | passed-accepted | passes; accepted by the tests step: dist/ was already rebuilt from the Groups 1-2 engine edits (dist/commands/workflow/summary.js and workflows.js hold the section and featureRows code), so the lines already end in the section |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts


 RUN  v5.0.5 /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice

 ✓ .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts (9 tests) 7863ms
   ✓ deferred landing of a held build (ship, matrix: held → landed) (2)
     ✓ ship pushes the held branch and opens a dev PR 886ms
     ✓ ship gates on CI and merges the pinned head 1377ms
   ✓ choices taken without the owner reach the summary (headless, built CLI) (4)
     ✓ the build, debug and design lines end in summaries listing every choice 1150ms
     ✓ the comment body and the final message carry the same section 1195ms
     ✓ ship rolls up a design grill assumption and a build assumed accept 2323ms

 Test Files  1 passed (1)
      Tests  9 passed (9)
   Start at  18:52:45
   Duration  7.94s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-eyyhSw/junit.xml
```
