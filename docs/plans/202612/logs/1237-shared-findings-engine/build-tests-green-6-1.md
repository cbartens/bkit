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
| 21 | `.bkit/core/engine/commands/workflow/review.test.ts` "review check refuses empty dot and out-of-repo evidence-file paths" | red | passed |
| 22 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "resolveAcceptedFindings matches finding ids only in item title and ignores non-CHALLENGE pauses like UNPROVEN" | red | passed |
| 23 | `.bkit/core/engine/commands/workflow/review.test.ts` "review check refuses a round that has no step-done snapshot instead of falling back to an earlier round" | red | passed |
| 24 | `.bkit/core/engine/commands/workflow/review.test.ts` "review open exits EXIT_NO_STATUS with structured error on malformed or null status.jsonl lines" | red | passed |
| 25 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "parseFindings accepts backticked Confidence and Prior and meta lines starting with Confidence before Severity" | red | passed |

## Gaps

None.
