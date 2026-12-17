Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 9
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- Attempt 1 (`docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-verify-1-1.md`): `CONCERNS` (`Tasks: 1, 2, 3`, 1 fixable gap: Task 4 test `the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it` was `not-green` because `.filter(...).at(-1)` matched trailing 4-column model-fallback rows in `.bkit/core/.bkit/prompts.md` instead of the 2-column Scope rows).
- Remediation attempt 1 (`docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-gaps-remediate-1-1-log.md`): `FAIL` (`BLOCKED`, because recorded red tests cannot be edited outside the tests step).
- Decision pause (`docs/plans/202612/logs/1137-orchestrators-settle-open/build-decision-1-1.md`): Q1 decided `Fix now` (`by: headless`, `assumed: false`, `fixTask: 9`), spawning takeover Task 9.

## Notes

- Tasks 1, 2, 3, 4, and 9 are satisfied against the Group 1 briefs (`build-brief-1-1.md`, `build-brief-1-2.md`), group diff (`build-diff-1-2.md`), and codebase.
- Test-first audit (`build-tests-green-1-2.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 1`.
- Taken over: Task 9 `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it` (taken over from Task 4). Line diff checked against Task 4 and Task 9 `DONE WHEN` and `Derived Test Matrix` rows: replaces only the broken `.at(-1)` selector with a `| Agent | Scope |` table filter while preserving every prompt and `prompts.md` assertion; no gap.
- Unproven: Task 4 `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it` (marked `vacuous` after Task 9 takeover; no gap, owner answers once at the end of the build).
- Task 1: `SETTLE_POINTS` added beside `ASK_POINTS` in `.bkit/core/engine/shared/settings.ts` (not inside `ASK_POINTS`, so `askPoint` in `.bkit/core/engine/commands/workflow/counters.ts` still exits 2 on `plan.questions`); `.bkit/core/engine/commands/workflow/decisions.ts` `record` accepts `design.questions`/`plan.questions`, requires single-line `--evidence` (refused on ask points), validates all five forms (repo `{path}:{line}` within repo boundary + realpath + line range, `docs/decisions.jsonl` key, `http(s)://` URL, `ladder:{rung}`, `goal:{name}` under `## Project Goals` below `<!-- bkit:end -->` in `.agents/rules.md` with comments stripped), writes `why: "settled"`, `assumed: false`, `evidence`, and exits 2 writing nothing on invalid inputs; `DecisionRecordRow` updated in `.bkit/core/engine/ledgers/status.ts`.
- Task 2: `choiceLine` in `.bkit/core/engine/commands/workflow/summary.ts` renders settle-point rows as `settled as ...; evidence ... (settled, ...). Answer after close to override.`, and `buildSummary` keeps a settled row at `PASS`; `summaryVerb` in `.bkit/core/engine/commands/workflow/workflows.ts` includes `"plan"` in ship's `featureRows` filter.
- Task 3: `.bkit/core/.bkit/authoring.md` § Workflows Only (`Human questions`), `.bkit/instructions.md` (`open-questions-decision-order`), and all four writer prompts carry the `Decision order` open-question clause; verified directly with `pnpm instructions:show open-questions-decision-order` (lists all four prompts) and `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (exit 0, no pending sync).
- Task 4 & Task 9: `.bkit/core/prompts/bkit-design-update.md` (step 10 beside step 9) and `.bkit/core/prompts/bkit-plan-update.md` (step 17 beside step 16) hold the `## Settled questions` `CRITICAL` step and the settled-assumption override bullet in `## Owner answers`; `.bkit/core/.bkit/prompts.md` Scope rows (lines 345 and 357) name both; Task 9's rewritten Scope-row selector in `.bkit/core/engine/audits/workflows/question-option-format.test.ts` checks those Scope rows and passes.
- Verification checks run (unit tier): `pnpm exec vitest run` on `.bkit/core/engine/commands/workflow/decisions.test.ts` (200), `.bkit/core/engine/commands/workflow/summary.test.ts` (112), `.bkit/core/engine/commands/workflow/workflows.test.ts` (267), `.bkit/core/engine/audits/workflows/question-option-format.test.ts` (77), and `.bkit/core/engine/tools/instructions.test.ts` (147) — 5 files, 803/803 tests passed.

## Identified Gaps Log

None
