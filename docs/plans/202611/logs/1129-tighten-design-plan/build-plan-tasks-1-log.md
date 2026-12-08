Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 1: Tighten `/bkit-design`, `/bkit-plan` and `/bkit-build` routing defaults in workflow and tracker docs — updated § When to Run and § Issue shapes routing defaults, upfront 2-3 question rule, explicit triggers, and group packing (.bkit/core/.bkit/workflows.md, .bkit/core/.bkit/trackers.md)
BLOCKED — TASK 2: test `.bkit/core/engine/tools/instructions.test.ts` `plan-runbook-tasks requires packing groups within caps` — line 354 calls `checkClauses([entry], CORPUS)` with a 1-clause array against the full `CORPUS`, so `unlistedShared` flags every other shared sentence in the repo as `clause: "(none)"` while all `plan-runbook-tasks` assertions (lines 328-353) and `checkClauses(CLAUSES, CORPUS)` (line 217) pass; `.bkit/instructions.md` and all 9 prompt carriers are updated and synced cleanly
DONE — TASK 3: Add adjacent-group packing check to `checkPlanText` and route `packing` through `bkit-build` Step 4 — added `packing` to `PlanProblem` and `checkPlanText`, routed `packing` in `bkit-build.md` Step 4, synced `workflows.md` and `instructions.md`, and passed all 349 tests in `tests.test.ts`, `challenge.test.ts` and `tasks.test.ts` (.bkit/core/engine/commands/workflow/tests.ts, .bkit/core/workflows/bkit-build.md, .bkit/core/.bkit/workflows.md, .bkit/instructions.md)
DONE — TASK 4: Rebuild `dist/`, refresh render snapshots, and re-render installed mirrors — ran `pnpm bkit:generate`, `pnpm bkit:check:dist`, `pnpm tsx .bkit/core/engine/cli.ts upgrade`, `pnpm bkit check`, render suites, and `workflow-shape.test.ts` with 0 drift (dist/commands/workflow/tests.js, .bkit/core/engine/render/__snapshots__/bkit-build.none.txt, .bkit/workflows.md, .bkit/trackers.md)
DONE — TASK 2: Add group-packing guidance to the `plan-runbook-tasks` shared clause and sync prompt carriers — verified `### plan-runbook-tasks` retired/active blocks in `.bkit/instructions.md`, clean sync across all 9 prompt carriers (`instructions.ts` exit 0), and 112/112 passing tests in `instructions.test.ts` (105fe2472, .bkit/instructions.md, .bkit/core/prompts/bkit-plan-generate.md)
DONE — TASK 5: Fix `plan-runbook-tasks requires packing groups within caps` assertion in `instructions.test.ts` — verified `checkClauses(CLAUSES, CORPUS).filter((f) => f.clause === entry.name)` passes without `unlistedShared` false positives across all 112 tests in `instructions.test.ts` and `instructions.ts` exits 0 (e80e0b6e4, .bkit/core/engine/tools/instructions.test.ts)
