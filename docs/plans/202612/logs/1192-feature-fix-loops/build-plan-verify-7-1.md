Verdict: PASS
Failures: 0
Fixable: false
Tasks: 23, 24, 25
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 7

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

All Group 7 tasks (Tasks 23, 24, and 25 — Challenge Round 2 findings) satisfy their `DONE WHEN` criteria and `TEST FIRST` requirements against `build-diff-7-1.md`, the codebase, and targeted checks.

- **Task 23:** Verified `loopTier` in `.bkit/core/engine/commands/workflow/counters.ts:1043-1062` advances `cutIdx` past both `lastClean`'s `step-done` row and any subsequent `test-run` / `step-done` rows of `testStep` carrying `attempt === lastClean.attempt` (matching `workflow` and `group`/`subPlan`) before slicing `repeatRows = activeRows.slice(cutIdx + 1)`, along with compiled `dist/commands/workflow/counters.js`. Planned test `"counters progress resets repeatTests after a clean holistic PASS that followed a red-gate rerun"` in `.bkit/core/engine/commands/workflow/counters.test.ts` went red → green (`build-tests-green-7-1.md`) and passes.
- **Task 24:** Verified `.bkit/core/engine/commands/workflow/steps.ts:2408-2423` guards the `runPlanPath(statusAbs)` fallback with `containedPlanInput(ctx.cwd, ...)` (skipping `fs.readFileSync` and `addTakeoverTasks` when the derived fallback path escapes `cwd`, traverses `.git/`, symlinks outside `cwd`, or enters a nested linked worktree) and guards `stepProgress` `planFiles` at `steps.ts:751-762`. Planned test `"steps finish build-plan-tasks without --plan refuses to read a symlinked or outside-checkout runPlanPath target"` in `.bkit/core/engine/commands/workflow/steps.test.ts` exercises both a symlinked `docs/plans/202612/fid-plan.md` beside `docs/plans/202612/logs/fid/status.jsonl` and an outside-checkout `../logs-plan.md` target, went red → green (`build-tests-green-7-1.md`), and passes.
- **Task 25:** Verified `.bkit/core/engine/commands/workflow/steps.ts:1567-1577` enforces `containedPlanInput(ctx.cwd, planArg)` for all `CODE_STEPS` (`build-plan-tasks`, `build-plan-gaps-remediate`, `build-plan-gaps-remediate-holistic`) alongside `build-plan-tests` and verify steps before input reads, `bkit:generate`, and status writes, and `steps.ts:2408-2423` / `2461-2471` guard `runPlanPath(statusAbs)` and short-circuit `addTakeoverTasks` when `planFile === undefined`, along with compiled `dist/commands/workflow/steps.js`. Planned test `"steps finish CODE_STEPS guard escaping runPlanPath symlinks and refuse uncontained --plan on gaps-remediate"` in `.bkit/core/engine/commands/workflow/steps.test.ts` went red → green (`build-tests-green-7-1.md`) and passes.
- **Advisory note for Holistic / landing (capability register drift):** `pnpm bkit:graph:check` exits `1` (`DRIFT: docs/capabilities.md is not what this tree produces` at `e25587b70`: edge `n_bkit_core_engine_commands_workflow_steps -->|10|` → `-->|11| n_bkit_core_engine_commands_workflow_tasks` due to the added `containedPlanInput` calls in `steps.ts`). None of Tasks 23–25's `DONE WHEN` or `TEST FIRST` names `docs/capabilities.md` or `bkit:graph:check`, so this is not a Group 7 task gap; Holistic verification / landing will need a worktree graph refresh (`bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check`).
- **Review coverage:** Inspected `build-brief-7-1.md`, full Group 7 diff (`build-diff-7-1.md`, 542 lines), `build-plan-tests-7-log.md`, `build-plan-tasks-7-log.md`, `build-tests-green-7-1.md` (`Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`), `build-plan-current.md` (`Verdict: PASS`, `Affected: 0`), `build-decision-1-1.md` through `build-decision-1-3.md`, `docs/security.md` § Input validation, and the touched source regions in `counters.ts`, `steps.ts`, `tasks.ts`, `open-decision.ts`, and `ledgers/status.ts`. No `bkit-text-ceiling.json` changes occurred in Group 7.
- **Checks run:**
  - Unit tests (`pnpm exec vitest run .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/steps.test.ts`): exit 0 — 2 files, 457/457 passed (`counters.test.ts` 127/127, `steps.test.ts` 330/330).
  - Lint (`pnpm bkit:lint:file` on the 4 modified TS files): exit 0 — 0 warnings, 0 errors.
  - Dist freshness (`pnpm bkit:check:dist`): exit 0.
  - Capability graph (`pnpm bkit:graph:check`): exit 1 (drift noted above for Holistic / landing).

## Identified Gaps Log

None
