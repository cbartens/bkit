Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1305-compaction-re-read-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 5 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` "the post-compaction constant names the workflow file and the run record with no run-specific value" | red | passed |
| 5 | `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` "under /bin/bash a Claude compaction sends the whole fixed message as one JSON document" | red | passed |

## Gaps

None.
