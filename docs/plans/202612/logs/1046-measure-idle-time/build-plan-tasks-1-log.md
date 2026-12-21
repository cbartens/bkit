Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 1: Compute idle minutes from shared/chats.ts record times — chatTimestamps reads Claude Code, Codex, OpenCode and Antigravity, null for Cursor/no records/<2 stamps (.bkit/core/engine/commands/workflow/run-facts.ts)
DONE — TASK 2: Record idle minutes at close on every host — both callers use chatTimestamps, local renamed runStamps (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — TASK 3: Show measured idle counts per host and overall in bkit stats — idleByHost in computeBuildTimeSplit and the stats idle line (.bkit/core/engine/commands/analysis.ts, stats.ts)
DONE — TASK 4: Document which hosts supply idle minutes (.bkit/core/.bkit/jsonl.md, .bkit/core/.bkit/workflows.md)
