Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 1: Add `bkit decisions record`; refuse type in status row; skip in step minutes — decision-answer rows (no auto-decision type), MARK_ROWS in engine and harvest, cli.md synced (.bkit/core/engine/commands/workflow/decisions.ts)
DONE — TASK 2: `decisions record --from-grill` — one assumed decision-answer row per grill line, all-or-nothing (.bkit/core/engine/commands/workflow/decisions.ts)
DONE — TASK 3: `decisions apply --by=headless` takes --point — one decision-answer row per settled item with point, why, question, chose, reason; exit 3 checked first; output key recorded (.bkit/core/engine/commands/workflow/decisions.ts)
