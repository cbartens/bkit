Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: none
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 6

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Verified Task 18 (the sole task in Group 6) against `build-brief-6-1.md`, `build-diff-6-1.md`, commit `e5a42a1fb`, `build-plan-tests-6-log.md`, `build-plan-tasks-6-log.md`, and `build-tests-green-6-1.md`.
- Test-first audit (`build-tests-green-6-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`; no taken-over, updated, or already-landed tests. Re-ran `pnpm exec vitest run .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/audits/workflows/ask-point-authority.test.ts` (unit tier): 3 files, 380/380 tests passed.
- Engine & `dist/` verified: `.bkit/core/engine/shared/settings.ts` moves `PLAN_REVIEW` into `MANAGER_ANSWER_POINTS` as `"build.plan"` while keeping `CHECK_HARM`, `UNSETTLED`, `UNPROVEN`, and `CHANGED_TESTS` in `OWNER_ONLY_QUESTIONS`; `whoMayAnswer` in `.bkit/core/engine/commands/workflow/open-decision.ts` returns `{ by: "manager", point: "ask:build.plan" }` for `PLAN_REVIEW` `Accept` and `Stop`; `dist/shared/settings.js` and `dist/commands/workflow/open-decision.js` carry only the matching compiled changes; `bkit decisions apply --by=manager` records `by: "manager"`, `why: "managed-run"`, `point: "build.plan"` (with `assumed: true` on `Accept`) and refuses nothing for `Accept` or `Stop` on `PLAN_REVIEW`.
- Docs verified: `docs/data-schema.md:44`, `docs/testing.md:813`, and `.bkit/core/.bkit/workflows.md:1143` (and its mirror `.bkit/workflows.md:1143`) already treat `build.plan` as manager-answered in Group 2 and do not name the two old test names. `scripts/gate/bkit-text-ceiling.json` is unchanged.
- `build-plan-current.md` concerns Group 1 Task 2 only and does not affect Group 6. Earlier `build-decision-1-*.md` records cover Groups 1–5 only; Task 18's protected edits are approved in the plan's **Sensitive-file changes for Task 18**.
- One fixable gap remains on Task 18: `docs/plans/202612/1300-manager-s-answer-plan.md` still has four unedited places calling `build.plan` / plan review owner-only or omitting `build.plan` / manager from its schema and doc-update descriptions (lines 18, 269, 427, 564, 877), violating Task 18's `DONE WHEN` ("no doc still calls the plan review owner-only"). Editing `docs/plans/202612/1300-manager-s-answer-plan.md` to clear those remaining places is already approved under **Sensitive-file changes for Task 18**, so the gap is `Fixable: true`.

## Identified Gaps Log

TASK 18: `docs/plans/202612/1300-manager-s-answer-plan.md` still calls `build.plan` / plan review owner-only or omits it from manager-answered points at lines 18 ("on a point (`build.plan`) only the owner may answer"), 269 ("an honest wrong flag would let the manager answer a plan review"), 427 (`point` list omits `build.plan`), and 564/877 (`docs/data-schema.md` `build.plan` row described as "owner or worker answers"), failing Task 18 DONE WHEN ("no doc still calls the plan review owner-only"); update those remaining lines in `docs/plans/202612/1300-manager-s-answer-plan.md` (already approved under Sensitive-file changes for Task 18) — Fixable: true
