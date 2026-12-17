Verdict: PASS
Failures: 0
Fixable: false
Tasks: 5, 6, 7, 8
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

All four Group 2 tasks (5, 6, 7, 8) are satisfied against the Group 2 diff and codebase, with 0 test-first audit gaps (`build-tests-green-2-1.md`: `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`).

- **Task 5:** `.bkit/core/workflows/bkit-design.md` Step 10 runs each `Risks & Open Questions` item of `design-v3-organised.md` through `Decision order`, writes `design-settled-{RUN}.md`, invokes `@bkit-design-update` once, and records one `decisions record --point=design.questions` row with `--reason`, `--evidence` and `--artifact` per settled question before `workflows summary`; Gate 10 adds the settle/record check.
- **Task 6:** `.bkit/core/workflows/bkit-plan.md` Step 7 runs the matching `Decision order` settle sub-step over `Open Questions & Assumptions` of `{PLAN_FINAL}` with one `@bkit-plan-update` call, `tests plan-check --existence=refuse` (routed as in Step 6 sub-step 4) and `decisions record --point=plan.questions` before `workflows summary`; Gate 7 adds the settle/record check. The existing writer-count test in `workflow-shape.test.ts` was updated from 3 to 4 to match the new Step 7 `@bkit-plan-update` writer step.
- **Task 7:** Design Step 12 sub-step 8 and Plan Step 8 sub-step 8 (and the shared `workflow-owner-answers-round` clause in `.bkit/instructions.md`) trigger on `design.questions` / `plan.questions` items under `## Decisions Taken Without You` next to `Open Questions` items; `workflow-shape.test.ts` (393/393, including `Owner Answers comment posts`) passes.
- **Task 8:** `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md` (already updated with `--evidence` in Group 1), `docs/data-schema.md`, `docs/testing.md`, and both `.none.txt` render snapshots match the plan. Verified directly: `vitest run .bkit/core/engine/tools/cli-doc.test.ts .bkit/core/engine/render/trackers.test.ts` (117/117 passed), `vitest run .bkit/core/engine/tools/instructions.test.ts` (147/147 passed), `tsx .bkit/core/engine/cli.ts check` (0 writes, no mirror drift), and `pnpm bkit:check:dist` (exit 0, `dist/` matches committed engine sources).
- **Text ceiling (informational, routed by group gate):** `scripts/gate/bkit-text-ceiling.json` is unchanged in Group 2; `.bkit/core/prompts/*.md` is at ceiling (84,267 / 84,267) and `.bkit/core/workflows/*.md` is 56,579 vs ceiling 56,163 (+416 words). Not logged as a gap here because no Group 2 task's `DONE WHEN` or `TEST FIRST` names `bkit-text-ceiling.json` or `agent-text-ceiling.test.ts` (routed by `bkit:gate:static-unit`).
- **Prior decision record:** `build-decision-1-1.md` is for Group 1 Task 4 (resolved by Task 9 in Group 1); no decision record applies to Group 2.

## Identified Gaps Log

None

