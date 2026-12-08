Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

BLOCKED — TASK 1: Commit only the run's record on a resume, and save every other leftover as a patch — code in worktrees.ts is written (carryLeftovers, setAsideDir, setAside, carriedAside / asidePatch output); the permission classifier denied my edits to worktrees.integration.test.ts that move the 8 older resume cases' leftover file to a record path (RECORD_PLAN), so 12 older resume cases still fail; docs, pnpm build and dist not done
DONE — TASK 1: Commit only the run's record on a resume, and save every other leftover as a patch — older resume cases re-pointed to a record path (RECORD_PLAN), copyExcludes now emits forward-slash pathspecs; worktrees tests 180/180 pass, pnpm build run, dist staged (.bkit/core/engine/commands/workflow/worktrees.ts)
DONE — TASK 2: Describe the record-only carry — workflows.md source and docs/testing.md updated, upgrade re-rendered .bkit/workflows.md, text ceiling ok (.bkit/core/.bkit/workflows.md)
BLOCKED — TASK 1: test `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases` — its own lines are unchanged; the older resume cases in the same file were re-pointed to a record path because the record-only carry changes what they must assert, and the engine compares the whole file
DONE — TASK 1: Commit only the run's record on a resume, and save every other leftover as a patch — older resume cases re-pointed, planned test lines unchanged (.bkit/core/engine/commands/workflow/worktrees.ts)
