Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 1: Remove the unused plan retry limit without changing loop budgets — plan is ask-only in settings, status, counters and the repo advisory; settings, counters and all 7 Task 1 integration tests pass (.bkit/core/engine/shared/settings.ts, commands/workflow/counters.ts)
BLOCKED — TASK 2: test `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `new and resumed plan runs freeze ask independently of package edits and headless override` — at line 1498 it expects a resume to leave the status bytes unchanged, but `recordChat` (existing behaviour) appends a `session` row on resume of a legacy run that has none; the ask-freezing assertions before it pass
DONE — TASK 2: Seed and freeze only the plan ask — fresh install seeds ask only, new workflow-started row holds ask only, core.integration and workflows.test pass; only the test noted above stays red (core.ts, package.json)
DONE — TASK 3: Reuse ship's deferral route — ship lists and defers without asking; question-option-format, summary, ship-verdict.integration tests pass (bkit-ship.md, summary.ts, instructions.md)
DONE — TASK 4: Make the managed plan question conditional and landing reporting unconditional — authority table, rules clause and workflow-shape updated and rendered via build, cli:sync, instructions:sync, upgrade; ask-point-authority and workflow-shape pass
DONE — TASK 5: Align references and regenerate approved outputs — README, authoring, workflows, docs/testing, data-schema, observability updated; build/ship none snapshots refreshed; manager-prompt-next.md prepared; #260 publication recorded BLOCKED in manager-prompt-readback.md (no separate authorization to post)
