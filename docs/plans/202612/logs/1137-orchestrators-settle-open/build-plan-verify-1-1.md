Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3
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

None

## Notes

- Tasks 1, 2, and 3 are satisfied against the Group 1 brief and diff (`build-diff-1-1.md`), with all 6 of their `TEST FIRST` tests red → passed in `build-tests-green-1-1.md` (`Enforced: true`, `Unproven: 0`).
- Task 1: `SETTLE_POINTS` added beside `ASK_POINTS` in `.bkit/core/engine/shared/settings.ts`; `askPoint` in `.bkit/core/engine/commands/workflow/counters.ts` stays limited to `ASK_POINTS`; `decisions.ts` `record` accepts `design.questions` / `plan.questions`, requires and validates single-line `--evidence` across all five forms (repo `{path}:{line}` within repo boundary + realpath + line range, `docs/decisions.jsonl` key, `http(s)://` URL, `ladder:{rung}`, `goal:{name}` under `## Project Goals` below `<!-- bkit:end -->` in `.agents/rules.md`), refuses `--evidence` on ask points, and writes `why: "settled"`, `assumed: false`, `evidence`; `DecisionRecordRow` updated in `.bkit/core/engine/ledgers/status.ts`.
- Task 2: `choiceLine` in `.bkit/core/engine/commands/workflow/summary.ts` renders settle-point rows with `settled as`, `; evidence ...`, and `Answer after close to override.`, keeping `buildSummary` at `PASS`; `summaryVerb` in `.bkit/core/engine/commands/workflow/workflows.ts` includes `"plan"` in ship's `featureRows` filter.
- Task 3: `.bkit/core/.bkit/authoring.md` § Workflows Only (`Human questions`), `.bkit/instructions.md` (`open-questions-decision-order`), and all four writer prompts carry the rule; verified directly with `pnpm instructions:show open-questions-decision-order` (names all four prompts), `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (exit 0, no pending sync), and unit test `.bkit/core/engine/tools/instructions.test.ts` (147/147 passed).
- Task 4: Source edits in `.bkit/core/prompts/bkit-design-update.md`, `.bkit/core/prompts/bkit-plan-update.md`, `.bkit/core/.bkit/prompts.md` (Scope rows at lines 345 and 357), and `.bkit/instructions.md` are in place, but the task is not satisfied because `build-plan-tasks-1-log.md` logs `BLOCKED — TASK 4` and `build-tests-green-1-1.md` reports `not-green` (`Fixable: true`): `.bkit/core/engine/audits/workflows/question-option-format.test.ts:1462-1465` uses `.filter((l) => l.startsWith(...)).at(-1)`, which matches the trailing model-fallback table rows in `.bkit/core/.bkit/prompts.md` (lines 638 and 644) instead of the 2-column Scope rows (lines 345 and 357). Fixable via planned-test takeover fix.

## Identified Gaps Log

TASK 4: `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it` — not-green — Fixable: true
