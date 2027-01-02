Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202701/1009-plan-runs-without-design-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/fids.test.ts` "fids design returns its own design from origin/dev when local dev is behind" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/fids.test.ts` "fids design returns a linked design and a named audit path from origin/dev" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/fids.test.ts` "fids design keeps exit 1 and exit 7 when the file is nowhere, and reads dev without origin/dev" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start for plan takes the design from origin/dev when local dev is behind" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start for plan prints one line only when no design was found" | red | passed |

## Gaps

None.
