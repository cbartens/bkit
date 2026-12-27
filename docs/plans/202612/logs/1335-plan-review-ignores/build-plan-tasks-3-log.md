Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 9: A failed deferral keeps every item listed for the retry — `decisions pending --defer` now appends the deferral rows first and writes the `deferred` answer rows only after that append succeeds (.bkit/core/engine/commands/workflow/decisions.ts)
BLOCKED — TASK 9: test `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `a failed deferral keeps every item listed for the retry` — the test runs the listing line from bkit-ship.md (no `--json`) and does JSON.parse on its output, which is the plain `items:` table, so line 784 throws SyntaxError; the assertions before it (failed defer exits non-zero, no `deferred` answer row) pass; the test needs `--json` on the listing line
DONE — TASK 10: Local landing names its deferral command — workflows.md and docs/observability.md now say local landing runs `decisions pending --defer --root=<worktree>` before it lands; rendered .bkit/workflows.md regenerated (.bkit/core/.bkit/workflows.md, docs/observability.md)
DONE — TASK 14: Failed-deferral test and Task 10 edits verified — the recorded test already reads the listing with --json and passes with Task 9's fix (15 and 27 tests pass); Task 10's workflows.md and observability.md sentences name `decisions pending --defer --root=<worktree>` as approved (Q159 B, Q160 A); no source change needed (.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts)
