Verdict: PASS
Failures: 0
Fixable: false
Tasks: 4, 5, 6, 7, 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `docs/plans/202612/logs/909-build-ignores-plan/build-plan-verify-2-1.md` — `Verdict: CONCERNS`, `Failures: 2`, `Fixable: true`, `Tasks: 4, 5, 7, 8`, `Loosened: none` (two Task 6 gaps in `.bkit/core/workflows/bkit-build.md` and `.bkit/core/.bkit/workflows.md`).
- `docs/plans/202612/logs/909-build-ignores-plan/build-plan-gaps-remediate-2-1-log.md` — `Verdict: PASS`, `Strategy: STANDARD`, `Fixed: 2` (commit `23887d12c`).

## Notes

- **Verified satisfied (Tasks 4, 5, 6, 7, 8):**
  - **TASK 4:** `build.plan` added to `ASK_POINTS` and `CONFIG_DEFAULTS` (`{ ask: true, max: 1 }`) in `.bkit/core/engine/shared/settings.ts`, `plan: "build-plan-current"` added to `DECISION_ROUTES` in `.bkit/core/engine/commands/workflow/step-table.ts`, `"plan"` added to `ROUTE_FROMS` and routed in `.bkit/core/engine/commands/workflow/decisions.ts`, and affected tests updated (`settings.test.ts`, `step-table.test.ts`, `decisions.test.ts`, `counters.test.ts`, `owner-wait-rows.test.ts`, `workflow-shape.test.ts`, `core.integration.test.ts`).
  - **TASK 5:** `.bkit/core/docs/templates/bkit-plan.md` Gate 1 updated in lowercase with non-blocking owner-review wording; `.bkit/core/prompts/bkit-plan-generate.md`, `.bkit/core/prompts/bkit-plan-update.md`, and `.bkit/core/prompts/bkit-build-plan-convert.md` carry `[check this first]` guidance (including revision `Dropped` items and leaving missing sections absent).
  - **TASK 6:** Both Attempt 1 gaps resolved cleanly in commit `23887d12c`:
    - Gap 1 fixed: `.bkit/core/workflows/bkit-build.md:597-616` Step 4 sub-step 5 now splits `bkit counters derive` + `Hold value as DECISION.` before `bkit plans summary --decision-file="...-{DECISION}.md"` and adds the `Route:` label before the `PLAN_REVIEWED` branches; `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` matches the rendered `none`-tracker output; `.bkit/instructions.md` and all five host mirrors are in sync.
    - Gap 2 fixed: `.bkit/core/workflows/bkit-build.md:1429` restored the trailing period of shared clause `workflow-final-return-held` (`.bkit/instructions.md:7354` restored `bkit-build` as a carrier), `.bkit/core/workflows/bkit-build.md:1481` restored `Issue once and hold \`invocation\` as \`INVOCATION\`:`, and `.bkit/core/.bkit/workflows.md:1026` added `plan` to both `--field=route=` and `DECISION_ROUTES` lists. `.bkit/core/workflows/bkit-ship.md` § `Confirm Assumed Items` covers unreviewed plans alongside other assumed items.
  - **TASK 7:** All four real-CLI integration tests exist in `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` and passed in `build-tests-green-2-2.md`.
  - **TASK 8:** `.bkit/core/.bkit/jsonl.md`, `docs/data-schema.md`, and `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` updated cleanly; `docs/capabilities.md` matches rebuild at `23887d12c`, `dist/` is fresh, `package.json` seeds `bkit.workflows.build.plan`, all host mirrors have zero drift, and `build-plan-tasks-2-log.md` records the 5-host scratch-consumer dogfood install + check (`DOGFOOD_OK`). No consumer names appear in Group 2 tracked changes.
- **Test-first audit (`build-tests-green-2-2.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (all 12 planned tests passed on `23887d12c`). Already landed (no gap):
  - Task 7 `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `bkit plans summary on a converted plan with missing sections emits not in this plan and review command` — passed at the group's red, and the tests step accepted it: Group 1 (TASK 1) already implemented `bkit plans summary` and `extractPlanSummary` in `.bkit/core/engine/commands/workflow/plans.ts`.
  - Task 7 `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row` — passed at the group's red, and the tests step accepted it: Group 1 (TASK 2) already implemented `planReviewed` `CONCERNS` verdict and `## Decisions Taken Without You` in `summary.ts` and `workflows.ts`.
- **Checks run directly on `23887d12c` (at 1-minute load 6.73):**
  - `pnpm bkit:text:ceiling check` → `[bkit:text:ceiling] ok — prompts 85426, workflows 56717` (`bkit-text-ceiling.json` unchanged).
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` → exit 0, 0 drift.
  - `pnpm bkit:graph:check` → `[graph] docs/capabilities.md matches a rebuild at 23887d12c.`
  - `node dist/cli.js check` → `[bkit-check] 0 write(s) would occur.`
  - `pnpm bkit:check:dist` → exit 0.
  - `pnpm format:tables:check` → `0/158 files need formatting`.
  - `pnpm bkit:lint:prose` → `0 errors, 3 warnings` (pre-existing in untouched files).
- **Skipped live test re-run:** Live Vitest re-run of the 14 affected unit, audit, and integration test files was skipped because 1-minute system load (`sysctl -n vm.loadavg`) spiked above 10 (50.12, 49.92, 82.68, 243.52). All 12 planned tests (including `workflow-shape.test.ts` and `workflows.integration.test.ts`) passed on `23887d12c` in `build-tests-green-2-2.md`, all 12 unit/audit suites (1,205/1,205 tests) passed on `7f87f46a2` in `build-plan-verify-2-1.md`, and `23887d12c` modified no `.ts` files; the group gate will run the full static-unit tier next.

## Identified Gaps Log

None
