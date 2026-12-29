Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1237-shared-findings-engine-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 16 | `.bkit/core/engine/commands/workflow/review.test.ts` "review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "challenge merge ignores superseded round-1 checks with unresolved sha when round 2 holds a fresh check" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "checkStaleEvidence rejects leading-dash and empty sha without writing files and marks checks stale" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED" | red | passed |

## Gaps

None.
