Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/902-show-every-choice-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 8 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "choices taken without the owner reach the summary (headless, built CLI) > the build, debug and design lines end in summaries listing every choice" | passed-accepted | passed |
| 8 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "choices taken without the owner reach the summary (headless, built CLI) > the comment body and the final message carry the same section" | passed-accepted | passed |
| 8 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "choices taken without the owner reach the summary (headless, built CLI) > ship rolls up a design grill assumption and a build assumed accept" | passed-accepted | passed |
| 8 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "choices taken without the owner reach the summary (headless, built CLI) > a status file written before the change still produces a summary" | passed-accepted | passed |

## Gaps

None.

## Already landed

- Task 8 `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "choices taken without the owner reach the summary (headless, built CLI) > the build, debug and design lines end in summaries listing every choice" — passed at the group's red, and the tests step accepted it: dist/ was already rebuilt from the Groups 1-2 engine edits (dist/commands/workflow/summary.js and workflows.js hold the section and featureRows code), so the lines already end in the section; no red is due
- Task 8 `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "choices taken without the owner reach the summary (headless, built CLI) > the comment body and the final message carry the same section" — passed at the group's red, and the tests step accepted it: dist/ was already rebuilt from the Groups 1-2 engine edits (dist/commands/workflow/summary.js and workflows.js hold the section and featureRows code), so the lines already end in the section; no red is due
- Task 8 `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "choices taken without the owner reach the summary (headless, built CLI) > ship rolls up a design grill assumption and a build assumed accept" — passed at the group's red, and the tests step accepted it: dist/ was already rebuilt from the Groups 1-2 engine edits (dist/commands/workflow/summary.js and workflows.js hold the section and featureRows code), so the lines already end in the section; no red is due
- Task 8 `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "choices taken without the owner reach the summary (headless, built CLI) > a status file written before the change still produces a summary" — passed at the group's red, and the tests step accepted it: dist/ was already rebuilt from the Groups 1-2 engine edits (dist/commands/workflow/summary.js and workflows.js hold the section and featureRows code), so the lines already end in the section; no red is due
