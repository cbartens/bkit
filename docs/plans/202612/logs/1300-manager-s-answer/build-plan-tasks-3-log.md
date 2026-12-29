Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 5: Decide in the engine who may answer each option of a build pause — `whoMayAnswer` in open-decision.ts, `MANAGER_ANSWER_POINTS` / `OWNER_ONLY_QUESTIONS` in shared/settings.ts, `SEVERITY` moved to plan-blocks.ts; 10 planned tests pass (.bkit/core/engine/commands/workflow/open-decision.ts)
DONE — TASK 6: Add `bkit decisions apply --by=manager` — marker-bound, --step/--goal/--reason, Accept (assumed); 5 planned tests pass, cli.md regenerated, dist rebuilt (.bkit/core/engine/commands/workflow/decisions.ts)
DONE — TASK 7: Refuse a manager answer that only the owner may give — EXIT_OWNER_ONLY = 7, no row written when any answer is refused; 4 planned tests pass; exit-code list test updated (.bkit/core/engine/commands/workflow/decisions.ts)
DONE — TASK 12: Read a challenge task's severity and fixable line through parsePlanBlocks in whoMayAnswer — hand-written task-marker regex removed; 2 planned tests and all Task 5-7 tests pass; dist rebuilt (.bkit/core/engine/commands/workflow/open-decision.ts)
