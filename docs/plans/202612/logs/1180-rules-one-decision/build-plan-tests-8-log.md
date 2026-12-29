Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 26: dispatch lines 281, 427, 552 lack an Invocation id from .bkit/core/workflows/bkit-plan.md:281
WROTE — TASK 26: `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` `every dispatch of a decision-writing subagent hands it an Invocation id`
SOURCE — TASK 27: legacy owner row shape (rationale "accepted by owner", no decided) from .bkit/core/engine/commands/workflow/ledgers.ts:1996
WROTE — TASK 27: `.bkit/core/engine/commands/workflow/ledgers.test.ts` `an agent revision of a legacy accepted-by-owner decision key is refused before any write`
