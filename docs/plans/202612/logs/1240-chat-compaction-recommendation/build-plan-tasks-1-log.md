Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 1: Add shared token parsers and bounded live context-size readers for Antigravity and OpenCode — shared parseAntigravityPlannerTokens/parseOpencodeMessageTokens, added readAntigravityContextSize/readOpencodeContextSize and ListOptions.opencodeDb; chats.test.ts (37/37) and test:harvest (82/82) pass (.bkit/core/engine/shared/chats.ts)
DONE — TASK 2: Register the compaction-advice moment row, CLI refusal, MARK_ROWS / HELPER_SOURCES parity, and build the leaf host lookup and fail-open advice module — added COMPACTION_ADVICE_ROW/ENGINE_ROW_TYPES/MARK_ROWS/HELPER_SOURCES and leaf compaction-advice.ts; compaction-advice.test.ts (7/7), status.test.ts (128/128), conventions.test.ts (16/16), run-facts.test.ts (TASK 2 test pass), and test:harvest (82/82) pass (.bkit/core/engine/commands/workflow/compaction-advice.ts)
BLOCKED — TASK 3: test `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish advises on an over-window fixture while steps done and steps gate stay silent` — test calls `steps done --workflow=build --step=build-plan-verify` expecting exit 0, but `steps.ts:2507` refuses `build-plan-verify` via `steps done` ("build-plan-verify must be recorded via bkit steps finish, not bkit steps done"); requires planned-test rewrite to use a `steps done`-allowed step (e.g. `build-plan-tasks`). All other 5 tests in `steps.test.ts` compaction suite (301/302 total), `run-facts.test.ts` (86/86), `pnpm build`, and `node dist/cli.js help` pass.
DONE — TASK 3: Wire compaction advice into bkit steps finish, isolate test env, rebuild dist/ for Group 1, and document status/observability contracts — verified compaction advice wiring in steps.ts, vitest.setup.ts strip, docs updates, dist/cli.js help (exit 0), steps.test.ts (302/302, 6/6 compaction advice), and run-facts.test.ts (86/86) pass (.bkit/core/engine/commands/workflow/steps.ts)
DONE — TASK 7: Rewrite the Task 3 steps done / steps gate silence test fixture to call a steps done-allowed step — verified rewritten silence test in steps.test.ts passes (302/302) and discriminates steps finish advising vs steps done and steps gate staying silent (.bkit/core/engine/commands/workflow/steps.test.ts)
