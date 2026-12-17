Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2 groups verified (Group 1: Tasks 1, 2, 3, 4, 9; Group 2: Tasks 5, 6, 7, 8).

## Integration Gaps

0 integration gaps.

## Previously Attempted

- Holistic verification: first attempt (`None` prior holistic attempts).
- Prior group verifications referenced:
  - Group 1 attempt 1 (`docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-verify-1-1.md`): `CONCERNS` (`Tasks: 1, 2, 3`, 1 fixable gap on Task 4 test selector).
  - Group 1 remediation attempt 1 (`docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-gaps-remediate-1-1-log.md`): `FAIL` (`BLOCKED` — recorded red test cannot be edited outside the tests step).
  - Decision pause (`docs/plans/202612/logs/1137-orchestrators-settle-open/build-decision-1-1.md`): Q1 Task 4 decided `Fix now` (`by: headless`, `assumed: false`, `fixTask: 9`), spawning takeover Task 9.
  - Group 1 attempt 2 (`docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-verify-1-2.md`): `PASS` (`Tasks: 1, 2, 3, 4, 9`).
  - Group 2 attempt 1 (`docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-verify-2-1.md`): `PASS` (`Tasks: 5, 6, 7, 8`).

## Notes

- **Diff coverage:** `tmp/bkit-diff-1137-orchestrators-settle-open.md` reported `partial diff coverage` (`origin/dev...HEAD`, 11,288 lines across 121 files, showing the 20 largest skill files). All feature source, prompt, workflow, doc, test, and `scripts/gate/bkit-text-ceiling.json` diffs were inspected directly via `git diff origin/dev...HEAD`.
- **Plan tasks and Derived Test Matrix:** All 9 tasks (Tasks 1–9 across Groups 1 and 2) are checked `[x]` in `docs/plans/202612/1137-orchestrators-settle-open-plan.md`, satisfy their `DONE WHEN` criteria in the codebase, and cover every `Derived Test Matrix` row.
  - **Group 1 (Tasks 1, 2, 3, 4, 9):**
    - Task 1: `SETTLE_POINTS` (`design.questions`, `plan.questions`) sits beside `ASK_POINTS` in `.bkit/core/engine/shared/settings.ts` (so `counters.ts` `askPoint` still refuses settle points); `decisions.ts` `record` accepts settle points, requires single-line `--evidence` (refused on ask points), validates all five forms (repo `{path}:{line}` inside repo boundary with `realpathSync` check and line-count bounds, `docs/decisions.jsonl` key, `http(s)://` URL, `ladder:{rung}`, and `goal:{name}` under `## Project Goals` below `<!-- bkit:end -->` in `.agents/rules.md` with comments stripped), writes `why: "settled"`, `assumed: false`, and `evidence`, and exits 2 writing nothing on refusal; `DecisionRecordRow` updated in `.bkit/core/engine/ledgers/status.ts`.
    - Task 2: `choiceLine` in `.bkit/core/engine/commands/workflow/summary.ts` renders settle-point rows as `settled as {chose} — {reason}; evidence {evidence} (settled, {runtime}). ... Answer after close to override.` while keeping `buildSummary` at `PASS`; `summaryVerb` in `.bkit/core/engine/commands/workflow/workflows.ts` includes `"plan"` in ship's `featureRows` roll-up.
    - Task 3: `.bkit/core/.bkit/authoring.md` § Workflows Only (`Human questions`), `.bkit/instructions.md` (`open-questions-decision-order`), and all four writer prompts (`bkit-design-generate.md`, `bkit-design-update.md`, `bkit-plan-generate.md`, `bkit-plan-update.md`) carry the `Decision order` open-question rule.
    - Tasks 4 & 9: `.bkit/core/prompts/bkit-design-update.md` (steps 9–10) and `.bkit/core/prompts/bkit-plan-update.md` (steps 16–17) handle `## Settled questions` as `CRITICAL` items turning questions into assumption bullets with `Step:`, `Evidence:` and override notice, and override settled assumptions under `## Owner answers`; `.bkit/core/.bkit/prompts.md` Scope rows (lines 345, 357) document both; Task 9's taken-over test in `.bkit/core/engine/audits/workflows/question-option-format.test.ts` selects the 2-column Scope rows and passes.
    - Taken over / Unproven (from Group 1 `build-tests-green-1-2.md`): Task 9 took over Task 4's test in `.bkit/core/engine/audits/workflows/question-option-format.test.ts` (replacing only the broken `.at(-1)` row selector while preserving all prompt and `prompts.md` assertions); Task 4's original red test is recorded `vacuous` (`Unproven: 1`) for the owner to answer once at the end of the build.
  - **Group 2 (Tasks 5, 6, 7, 8):**
    - Task 5: `.bkit/core/workflows/bkit-design.md` Step 10 runs `Risks & Open Questions` of `design-v3-organised.md` through `Decision order`, writes `design-settled-{RUN}.md`, invokes `@bkit-design-update` once (`Verdict = FAIL` → **Failure Path**), records one `decisions record --point=design.questions` row with `--reason`, `--evidence`, `--step` (`--goal` at step 6) and `--artifact` per settled question before `workflows summary`, and adds the Gate 10 check item.
    - Task 6: `.bkit/core/workflows/bkit-plan.md` Step 7 runs the matching `Decision order` pass over `Open Questions & Assumptions` of `{PLAN_FINAL}`, writes `plan-settled-{RUN}.md`, invokes `@bkit-plan-update` once with plan caps, validates via `tests plan-check --existence=refuse` (with one corrective `@bkit-plan-update` retry before **Failure Path**), records one `decisions record --point=plan.questions` row per settled question before `workflows summary`, and adds the Gate 7 check item.
    - Task 7: `.bkit/core/workflows/bkit-design.md` Step 12 sub-step 8, `.bkit/core/workflows/bkit-plan.md` Step 8 sub-step 8, and `.bkit/instructions.md` (`workflow-owner-answers-round`) trigger the `Owner answers` round for `design.questions` / `plan.questions` items under `## Decisions Taken Without You` alongside `Open Questions`.
    - Task 8: `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `docs/data-schema.md`, `docs/testing.md`, and both `.none.txt` render snapshots are updated; all host mirrors and `dist/` match canonical sources.
- **Cross-group integration verified:**
  - *Engine CLI ↔ Workflows:* Design Step 10 and Plan Step 7 pass `--file="{STATUS}"`, `--workflow=design|plan`, `--point=design.questions|plan.questions`, `--question`, `--chose`, `--step` (plus `--goal` when step is 6, matching `stepFlags` in `decisions.ts`), `--reason`, `--evidence`, and repo-relative `--artifact="docs/plans/{YYYYMM}/logs/{FID}/{workflow}-settled-{RUN}.md"`, matching `decisions record`'s exact flags and validation contract.
  - *Summary & Ship roll-up ↔ Workflows:* `workflows summary --workflow=design` reads `design-v3-organised.md` (the exact file Design Step 10 updates before summary), `workflows summary --workflow=plan --plan={PLAN_FINAL}` reads `{PLAN_FINAL}` (the exact file Plan Step 7 updates and plan-checks before summary), `choiceLine` formats settle-point rows with `Answer after close to override.`, `buildSummary` keeps settled rows at `PASS`, and ship's `featureRows` rolls up `"plan"` rows alongside `"design"`, `"build"`, and `"debug"`.
  - *Prompts ↔ Workflows:* `## Settled questions` (`Settled:`, `Step:`, `Evidence:`) produced by Design Step 10 / Plan Step 7 matches the `CRITICAL` input step in `bkit-design-update.md` (step 10) and `bkit-plan-update.md` (step 17), and post-close `Owner answers` overrides in Design Step 12 sub-step 8 / Plan Step 8 sub-step 8 feed `## Owner answers` into `bkit-design-update.md` (step 9) and `bkit-plan-update.md` (step 16) to replace settled assumptions.
  - *Instructions, mirrors & `dist/` ↔ Engine/Workflows:* All shared clauses sync cleanly, all host mirrors have 0 drift, and `dist/` matches committed engine sources.
- **Decision record:** `docs/plans/202612/logs/1137-orchestrators-settle-open/build-decision-1-1.md` checked via `bkit decisions answers` (`status: DECIDED`, Q1 Task 4 `Fix now`, `by: headless`, `assumed: false`, `fixTask: 9`); resolved by Task 9.
- **Text ceiling (`scripts/gate/bkit-text-ceiling.json`):**
  - `prompts` ceiling raised `84040 → 84267` with owner-approved `reason` change (`"1137: Decision order open-questions and settled-questions clauses in design/plan prompts"`, commit `5008ee81f`): no gap.
  - `workflows` ceiling is unchanged at `56163`; direct `pnpm bkit:text:ceiling check` reports `56579` words (+416 words across `.bkit/core/workflows/bkit-plan.md` +262 and `.bkit/core/workflows/bkit-design.md` +154). Not logged as a plan-verify gap because no task's `DONE WHEN` or `TEST FIRST` names `bkit-text-ceiling.json` or `agent-text-ceiling.test.ts`; routed next by `build-holistic-gate` (`bkit:gate:static-unit`).
- **Verification checks run (after checking 1-minute load < 10):**
  - Unit tier (`pnpm exec vitest run` on 8 named test files): `.bkit/core/engine/commands/workflow/decisions.test.ts` (200), `.bkit/core/engine/commands/workflow/summary.test.ts` (112), `.bkit/core/engine/commands/workflow/workflows.test.ts` (267), `.bkit/core/engine/audits/workflows/question-option-format.test.ts` (77), `.bkit/core/engine/tools/instructions.test.ts` (147), `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` (393), `.bkit/core/engine/tools/cli-doc.test.ts` (20), `.bkit/core/engine/render/trackers.test.ts` (97) — 8/8 files, 1313/1313 tests passed.
  - `pnpm instructions:show open-questions-decision-order` — exit 0, names all 4 writer prompts.
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` — exit 0, no pending sync.
  - `pnpm tsx .bkit/core/engine/cli.ts check` — exit 0, `0 write(s) would occur.` (no mirror drift).
  - `pnpm bkit:check:dist` — exit 0 (`dist/` matches committed engine sources).

## Identified Gaps Log

None
