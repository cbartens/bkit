Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 4, 5, 7, 8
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

None

## Notes

- **Verified satisfied (Tasks 4, 5, 7, 8):**
  - **TASK 4:** `build.plan` added to `ASK_POINTS` and `CONFIG_DEFAULTS` (`{ ask: true, max: 1 }`) in `.bkit/core/engine/shared/settings.ts`, `plan: "build-plan-current"` added to `DECISION_ROUTES` in `.bkit/core/engine/commands/workflow/step-table.ts`, `"plan"` added to `ROUTE_FROMS` and routed in `.bkit/core/engine/commands/workflow/decisions.ts`, and affected tests updated (`settings.test.ts`, `step-table.test.ts`, `decisions.test.ts`, `counters.test.ts`, `owner-wait-rows.test.ts`, `workflow-shape.test.ts`, `core.integration.test.ts`).
  - **TASK 5:** `.bkit/core/docs/templates/bkit-plan.md` Gate 1 updated in lowercase with non-blocking owner-review wording; `.bkit/core/prompts/bkit-plan-generate.md`, `.bkit/core/prompts/bkit-plan-update.md`, and `.bkit/core/prompts/bkit-build-plan-convert.md` carry `[check this first]` guidance (including revision `Dropped` items and leaving missing sections absent) and comply with `.bkit/core/.bkit/authoring.md`.
  - **TASK 7:** All four real-CLI integration tests exist in `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` (verified green in `build-tests-green-2-1.md`; live re-run of `workflows.integration.test.ts` and `core.integration.test.ts` skipped because 1-minute system load stayed above 10 at 13.43–28.49).
  - **TASK 8:** `.bkit/core/.bkit/jsonl.md`, `docs/data-schema.md`, and `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` updated cleanly per `.bkit/core/.bkit/authoring.md`; `pnpm bkit:graph:check` matched rebuild at `7f87f46a2`, `pnpm bkit:check:dist` exited 0, `node dist/cli.js check` reported `0 write(s) would occur.`, and `package.json` seeded `bkit.workflows.build.plan`. No consumer names appear in Group 2 tracked changes.
- **Test-first audit (`build-tests-green-2-1.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. Already landed (no gap):
  - Task 7 `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `bkit plans summary on a converted plan with missing sections emits not in this plan and review command` — Group 1 (TASK 1) already implemented `bkit plans summary` and `extractPlanSummary`.
  - Task 7 `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row` — Group 1 (TASK 2) already implemented `planReviewed` `CONCERNS` verdict and `## Decisions Taken Without You`.
- **Checks run directly:**
  - `pnpm bkit:text:ceiling check` → `[bkit:text:ceiling] ok — prompts 85426, workflows 56717` (`bkit-text-ceiling.json` unchanged).
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` → exit 0, 0 drift.
  - `pnpm bkit:graph:check`, `node dist/cli.js check` (`0 write(s)`), `pnpm bkit:check:dist` → all exit 0.
  - `pnpm format:tables:check` (`0/157`) and `pnpm bkit:lint:prose` (`0 errors`, 3 pre-existing warnings in untouched files) → exit 0.
  - Unit & audit suites (12 files, 1,205/1,205 tests passed): `settings.test.ts`, `step-table.test.ts`, `decisions.test.ts`, `counters.test.ts`, `owner-wait-rows.test.ts`, `counter-prose-audit.test.ts`, `workflow-shape.test.ts`, `template-shape.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `cli-doc.test.ts`, `trackers.test.ts`.
- **Gap on Task 6:** `.bkit/core/workflows/bkit-build.md` Step 4 sub-step 5 has a runtime placeholder bug (`{DECISION}` used in the same bash block as `counters derive` without being held) and authoring/doc compliance issues from ceiling trimming (`Route:` missing, line 1477 drops `invocation` field name, line 1422 broke `workflow-final-return-held` carrier in `.bkit/instructions.md`, and `.bkit/core/.bkit/workflows.md:1026` omits `plan` from the route list). `.bkit/core/workflows/bkit-ship.md` is clean.

## Identified Gaps Log
TASK 6: `.bkit/core/workflows/bkit-build.md:597-612` Step 4 sub-step 5 runs `bkit counters derive` and `bkit plans summary --decision-file="...-{DECISION}.md"` in the same fenced bash block without holding `value` as `DECISION` (`lib.ts:309-315` exits 2 on literal `{DECISION}`; violates `.bkit/core/.bkit/authoring.md` § Placeholders say who fills them) and omits the `Route:` label before lines 611-612 (`authoring.md` § Bash decides, prose routes); split `counters derive` + `Hold value as DECISION` before `plans summary`, add `Route:`, then refresh `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`, `.bkit/instructions.md`, and host mirrors (`upgrade` + `node dist/cli.js check`) while keeping `pnpm bkit:text:ceiling check` passing — Fixable: true
TASK 6: `.bkit/core/workflows/bkit-build.md:1422,1477` and `.bkit/core/.bkit/workflows.md:1026` authoring/doc drift from ceiling trimming — line 1477 (`Issue INVOCATION once:`) drops holding the `invocation` output field as `INVOCATION` (`authoring.md` § Before You Save tier-2 clarity), line 1422 dropped the trailing period of shared clause `workflow-final-return-held` and removed `bkit-build` from its carriers in `.bkit/instructions.md:7354` (`authoring.md` § Shared wording), and `.bkit/core/.bkit/workflows.md:1026` omits `plan` from the `--field=route=` and `DECISION_ROUTES` lists — Fixable: true
