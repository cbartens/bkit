Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/947-compaction-agents-skip-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 13 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` "persists rules advisory state across invocations on non-POSIX platforms without process.getuid and synthetic 0o777 dir mode" | red | passed |
| 14 | `.bkit/core/engine/ledgers/telemetry.test.ts` "rejects malformed compaction fields inside chat usage.byRun object maps and sub-blocks" | red | passed |

## Gaps

None.
