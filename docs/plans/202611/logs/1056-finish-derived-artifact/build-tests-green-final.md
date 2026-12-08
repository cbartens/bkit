Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1056-finish-derived-artifact-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/steps.test.ts` "rejects an agent request supplied only derived context before report reads" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/steps.test.ts` "keeps derived paths out of authored readers while recording and linking them" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/steps.test.ts` "keeps derived text out of comment bodies and commit descriptions" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/steps.test.ts` "rejects overlapping artifact roles after attempt expansion" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/steps.test.ts` "rejects filesystem aliases across authored and derived roles" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/issues.test.ts` "writes ordinary related issue content inside the shared untrusted fence" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "uses phase-owned related issue paths for every tracker" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "replaces each phase fallback with one complete fenced result" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/untrusted-fence.test.ts` "announces related external evidence to every consuming agent" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/steps.test.ts` "finishes local runner evidence containing ordinary pending status text" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/steps.test.ts` "requires the recorded local test artifact when capture is derived" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` "completes shipped local and selected CI evidence flows with classified captures" | red | passed |

## Gaps

None.
