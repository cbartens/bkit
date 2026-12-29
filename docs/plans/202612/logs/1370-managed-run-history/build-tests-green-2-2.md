Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1370-managed-run-history-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 5 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "verifyUnprovenProofOnDisk fails closed on unreadable EACCES test file across decisions apply --by=manager and decisions check" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager reports blob-drift when a candidateBlock null test file is edited on disk" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager accepts an unmodified candidateBlock null test file containing non-UTF-8 bytes" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary build workflow reports Verified by manager when a verified UNPROVEN closure supersedes a prior headless Accept (assumed) row" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "Group 4 non-delegation audit rejects manager delegation of TEST EXCEPTION or --by=manager on Accept (verified) and attended UNPROVEN lines" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses double-prefixed UNPROVEN Accept option without bypassing verifyUnprovenProofOnDisk containment or blob-drift checks" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "whoMayAnswer keeps double-prefixed UNPROVEN Accept option owner-only" | red | passed |

## Gaps

None.
