Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 1: Codex rollout line shape and CODEX_HOME override from .bkit/core/engine/shared/chats.ts:1035
SOURCE — TASK 1: Antigravity brain transcript listing with antigravityDir from .bkit/core/engine/shared/chats.ts:1743
SOURCE — TASK 3: per-host field name idleByHost ({runs, idleMeasuredRuns} per host) chosen by the test; the brief names no field, from .bkit/core/engine/commands/analysis.ts:917
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `Idle minutes from shared/chats.ts record times merge orchestrator and subagent chats, keep only the run window, and feed #952's shared 5-minute calculator`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `Cursor chats return null without feeding chat start/end timestamps into the idle gap calculator`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `No records, < 2 timestamps and unreadable chats return null (never 0)`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `Antigravity conversation record times feed the idle calculator through AntigravityTranscripts`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/workflows.test.ts` `closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise`
WROTE — TASK 3: `.bkit/core/engine/commands/analysis.test.ts` `computeBuildTimeSplit counts measured idle runs per host and overall`
WROTE — TASK 3: `.bkit/core/engine/commands/stats.test.ts` `renderStatsMarkdown shows measured idle counts per host and overall`
