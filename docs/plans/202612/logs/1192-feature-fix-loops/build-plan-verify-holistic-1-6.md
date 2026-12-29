Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

7 of 7 (Group 1: Tasks 1, 2, 3, 4, 9; Group 2: Tasks 5, 6, 7, 8; Group 3: Tasks 10, 11, 12, 13, 14; Group 4: Tasks 15, 16, 17, 18, 19; Group 5: Tasks 20, 21; Group 6: Task 22; Group 7: Tasks 23, 24, 25)

## Integration Gaps

1 integration gap found across Groups 1–7:

1. **Stale capability register after Group 7 Tasks 24–25 (`steps.ts` ↔ `docs/capabilities.md`, Group 7 Tasks 24–25 ↔ Group 2 Task 8 / Group 6 Task 22):**
   - Group 7 execution commit `e25587b70` added `containedPlanInput` calls in `.bkit/core/engine/commands/workflow/steps.ts` (`stepProgress` at lines 751–762 and the `CODE_STEPS` `runPlanPath` fallback at lines 2408–2423) to close Challenge Round 2 Tasks 24 and 25, increasing the graph edge weight between `steps` and `tasks` (`n_bkit_core_engine_commands_workflow_steps -->|10| n_bkit_core_engine_commands_workflow_tasks` → `-->|11|`).
   - Because `bkit:generate` runs `pnpm bkit:graph:refresh` against the staged git index rather than the unstaged worktree (`bkit-generate-graph-refresh-reads-index-not-worktree`) and the worktree graph refresh (`bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register`) was not re-run after editing `steps.ts`, `docs/capabilities.md` drifted from `19595c2d3`.
   - `pnpm bkit:graph:check` exits `1` reporting `DRIFT: docs/capabilities.md is not what this tree produces` at `19595c2d3`, which also blocks `.husky/pre-push` and CI (`bash scripts/graphify/bkit-graphify.sh check-at HEAD`).
   - Fix (`Fixable: true`): run `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` (updating `docs/capabilities.md` and `DETAILS.md` if affected).

## Previously Attempted

- Group 1: `build-plan-verify-1-1.md` (`CONCERNS`, 1 fixable gap on Task 4's self-contradictory `decisions.test.ts:5802` assertion) → `build-plan-gaps-remediate-1-1-log.md` (`FAIL`, `BLOCKED`) → `build-decision-1-2.md` (`Fix now`, `fixTask: 9`) → `build-plan-verify-1-2.md` (`PASS`, `Tasks: 4, 9`).
- Group 2: `build-plan-verify-2-1.md` (`CONCERNS`, 3 fixable gaps on Task 5 `CHALLENGE_FLAGS` `first-round` and Task 7 `docs/data-schema.md` / `docs/observability.md` inaccuracies) → `build-plan-gaps-remediate-2-1-log.md` (`PASS`, `Fixed: 3`) → `build-plan-verify-2-2.md` (`PASS`, `Tasks: 5, 6, 7, 8`).
- Holistic attempt 1: `build-plan-verify-holistic-1-1.md` (`CONCERNS`, `Failures: 2`, `Fixable: true`, `Tasks: 1–9`) + `build-holistic-gate-1-1.md` (`FAIL`, 5 failures in `debug-ci-evidence.integration.test.ts`) → `build-plan-gaps-remediate-holistic-1-1-log.md` (`PASS`, `Fixed: 3`, commit `fd30d5b1d`).
- Holistic attempt 2: `build-plan-verify-holistic-1-2.md` (`CONCERNS`, `Failures: 1`, `Fixable: true`, `Tasks: 1–9` — stale `docs/capabilities.md`) + `build-holistic-gate-1-2.md` (`PASS`) → `build-plan-gaps-remediate-holistic-1-2-log.md` (`PASS`, `Fixed: 1`, commit `3f2b7e38d`).
- Holistic attempt 3: `build-plan-verify-holistic-1-3.md` (`PASS`, `Failures: 0`, `Tasks: 1–9`) + `build-holistic-gate-1-3.md` (`PASS`) → Challenge Round 1 (`build-challenge-1.md`, `build-challenge-2.md`) produced Groups 3–5 (Tasks 10–21).
- Group 3: `build-plan-verify-3-1.md` (`PASS`, `Tasks: 10, 11, 12, 13, 14`).
- Group 4: `build-plan-verify-4-1.md` (`PASS`, `Tasks: 15, 16, 17, 18, 19`).
- Group 5: `build-plan-verify-5-1.md` (`PASS`, `Tasks: 20, 21`).
- Holistic attempt 4: `build-plan-verify-holistic-1-4.md` (`CONCERNS`, `Failures: 1`, `Fixable: true`, `Tasks: 1–21` — stale capability register after Group 5 Task 20) + `build-holistic-gate-1-4.md` (`PASS`) → `build-decision-1-3.md` (`Fix now`, `fixTask: 22`) → Group 6: `build-plan-verify-6-1.md` (`PASS`, `Tasks: 22`, commit `e52b2b141`).
- Holistic attempt 5: `build-plan-verify-holistic-1-5.md` (`PASS`, `Failures: 0`, `Tasks: 1–22`) + `build-holistic-gate-1-5.md` (`PASS`) → Challenge Round 2 produced Group 7 (Tasks 23–25).
- Group 7: `build-plan-verify-7-1.md` (`PASS`, `Tasks: 23, 24, 25`, commit `e25587b70`; flagged capability register drift for Holistic / landing).

## Notes

- **All 25 tasks (Tasks 1–25 across Groups 1–7) satisfy their individual `DONE WHEN` criteria, with clean runtime integration across code, `dist/`, workflows, snapshots, and host mirrors:**
  - **Groups 1–6 (Tasks 1–22):** Verified in `build-plan-verify-holistic-1-5.md` and passed Holistic Gate 5 (`build-holistic-gate-1-5.md`); `git diff --stat cbd144f3d..HEAD` confirms no workflow, prompt, snapshot, or host-mirror files changed after `cbd144f3d`.
  - **Group 7 (Tasks 23–25, Challenge Round 2 findings, commit `e25587b70`):**
    - **Task 23 (`.bkit/core/engine/commands/workflow/counters.ts:1043-1062`):** `loopTier` advances `cutIdx` past both `lastClean`'s `step-done` row and any subsequent `test-run` / `step-done` rows of `testStep` carrying `attempt === lastClean.attempt` (matching `workflow` and `group`/`subPlan`) before slicing `repeatRows = activeRows.slice(cutIdx + 1)`. Integrates cleanly with `sinceClean`, `lastCleanRound`, `alreadyRaised`, and `grantedRound` across Groups 1–3, and matches `dist/commands/workflow/counters.js`.
    - **Task 24 (`.bkit/core/engine/commands/workflow/steps.ts:751-762, 2408-2423`):** `stepProgress` and the `CODE_STEPS` `runPlanPath(statusAbs)` fallback guard derived plan paths with `containedPlanInput(ctx.cwd, ...)` (catching `CommandError` and skipping `fs.readFileSync` / `addTakeoverTasks` when the fallback target escapes `cwd`, traverses `.git/`, symlinks outside `cwd`, or enters a nested linked worktree). Planned test in `steps.test.ts` exercises real symlinked and outside-checkout `runPlanPath` targets.
    - **Task 25 (`.bkit/core/engine/commands/workflow/steps.ts:1566-1577, 2408-2423, 2461-2471`):** `finish()` enforces `containedPlanInput(ctx.cwd, planArg)` for every `CODE_STEPS` member (`build-plan-tasks`, `build-plan-gaps-remediate`, `build-plan-gaps-remediate-holistic`) alongside `build-plan-tests` and verify steps before input reads, `bkit:generate`, and status writes, and short-circuits `addTakeoverTasks` when `planFile === undefined`, synced to `dist/commands/workflow/steps.js`.
- **Review coverage:** `tmp/bkit-diff-1192-feature-fix-loops.md` has `partial diff coverage` (`85f2380219c10d9ded79a5ae5c309ff8348e9178..HEAD`, 11529 diff lines across 95 files); inspected the full Group 7 diff (`build-diff-7-1.md`, 542 lines), `git log` and `git diff --stat cbd144f3d..HEAD`, `git diff 85f2380219c10d9ded79a5ae5c309ff8348e9178..HEAD -- ':(glob)**/bkit-text-ceiling.json'`, the modified regions of `.bkit/core/engine/commands/workflow/counters.ts` and `.bkit/core/engine/commands/workflow/steps.ts`, `build-tests-green-7-1.md` (`Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`), `build-holistic-gate-1-5.md` (every stage passed), all task/remediation/verify logs across Groups 1–7 and Holistic attempts 1–5, and all three decision records (`build-decision-1-1.md` through `build-decision-1-3.md`).
- **Verification commands run (read-only) at `19595c2d3`:**
  - `node dist/cli.js help` — exit 0 (zero ESM TDZ import cycles).
  - `node dist/cli.js check` — exit 0 (`0 write(s) would occur.`).
  - `pnpm bkit:check:dist` — exit 0 (`dist/` matches `.bkit/core/engine/`).
  - `pnpm bkit:text:ceiling check` — exit 0 (`ok — rules 5844, prompts 86744, workflows 57815`).
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` — exit 0 (0-byte output; sync clean).
  - Unit tests (`pnpm exec vitest run .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/steps.test.ts`) — exit 0; 2/2 files, 457/457 tests passed (`counters.test.ts` 127/127, `steps.test.ts` 330/330).
  - `pnpm bkit:graph:check` — **exit 1** (`DRIFT: docs/capabilities.md is not what this tree produces` at `19595c2d3`; logged as Integration Gap 1 above).
  - Heavy full-repo gates (`bkit:gate:changed`, `bkit:gate:static-unit`, full Vitest suite) were not run here per scope notes; Holistic Gate 6 runs next.
- **Decision records checked (`node dist/cli.js decisions answers`):**
  - `build-decision-1-1.md`: Q1 Plan review accepted by `owner` (`assumed: false`).
  - `build-decision-1-2.md`: Q1 Task 4 `Fix now` applied by `worker` (`assumed: false`, `fixTask: 9`).
  - `build-decision-1-3.md`: Q1 Holistic verify `Decide` + Q2 Capability register drift `Fix now` applied by `worker` (`assumed: false`, `fixTask: 22`).
- **Carried test-first audit notes across Groups 1–7:**
  - **Already landed:** Group 1 Task 3 `.bkit/core/engine/ledgers/status.test.ts` `fold handles mixed historical and new step-done rows with trend, tier, model, and effort`; Group 2 Task 5 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build takes a further test round without asking unless the trend is stuck or worse`; Group 5 Task 21 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `debug.fix Loop Question clears LOOP_RECOMMENDED before error fallback and restricts auto-continue to non-limit fix rounds` (landed by Group 3 Task 14).
  - **Taken over:** Group 1 Task 9 `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop` (from Task 4).
  - **Unproven:** Group 1 Task 4 `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop` (owner answers once at end of build; no gap).
- **Text ceiling (`git diff 85f2380219c10d9ded79a5ae5c309ff8348e9178..HEAD -- ':(glob)**/bkit-text-ceiling.json'`):** `workflows` raised `57629 -> 57815` with updated `reason` (`1192: Challenge Round 1 Task 14 fail-closed LOOP_RECOMMENDED guard in bkit-debug.md (+10)`); no gap.

## Identified Gaps Log

INTEGRATION: Group 7 Tasks 24-25 (.bkit/core/engine/commands/workflow/steps.ts added containedPlanInput calls in e25587b70) and Group 2 Task 8 / Group 6 Task 22 (docs/capabilities.md capability register) are out of sync: pnpm bkit:graph:check exits 1 with DRIFT on docs/capabilities.md at 19595c2d3 (n_bkit_core_engine_commands_workflow_steps -->|10| -> -->|11| n_bkit_core_engine_commands_workflow_tasks), which blocks pre-push and CI (bash scripts/graphify/bkit-graphify.sh check-at HEAD); rebuild the worktree graph via bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check (updating docs/capabilities.md and DETAILS.md as needed) — Fixable: true
