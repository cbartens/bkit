Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1046-measure-idle-time-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "Idle minutes from shared/chats.ts record times merge orchestrator and subagent chats, keep only the run window, and feed #952's shared 5-minute calculator" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "Cursor chats return null without feeding chat start/end timestamps into the idle gap calculator" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "No records, < 2 timestamps and unreadable chats return null (never 0)" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "Antigravity conversation record times feed the idle calculator through AntigravityTranscripts" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise" | red | passed |
| 3 | `.bkit/core/engine/commands/analysis.test.ts` "computeBuildTimeSplit counts measured idle runs per host and overall" | red | passed |
| 3 | `.bkit/core/engine/commands/stats.test.ts` "renderStatsMarkdown shows measured idle counts per host and overall" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "chatTimestamps leaves out the times of an unnamed root and sibling worker chats" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "chatTimestamps returns null for a run that also ran on Cursor" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "chatTimestamps returns null when a subagent chat of a single-host run cannot be read" | red | passed |

## Gaps

None.
