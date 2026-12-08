Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 3
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

1 of 1 (the plan has one group).

## Integration Gaps

0. The plan has one group, so there is no cross-group seam. The pieces of the group fit together: the guard in TASK 1 passes on the rules TASK 3 shipped, and TASK 3 took out the `Fix code not gates` sentence "record the block per your own blocker contract", whose route now sits in the six prompts TASK 2 changed (`forbidden-step-blocked`). The engine readers of `BLOCKED — TASK N` lines (`doneTasks` in `.bkit/core/engine/commands/workflow/tests.ts`, the regex in `.bkit/core/engine/commands/workflow/summary.ts:1044`) still match the new tasks and gaps entries. `Pushes` lost its `Workflow pushes` exception, but the `Workflow pushes` Orchestrator rule (`.bkit/core/.agents/rules.md:170`) and the new `Auto-apply` route ("follow the route the step names") still cover a push that a step mandates. The one gap found is a format mismatch inside three prompts, logged under TASK 2.

## Previously Attempted

- `build-plan-verify-1-1.md` (group 1, attempt 1): `CONCERNS`, 1 gap. The refused-test route in `bkit-debug-failure-reproduce.md` sat under step 8.
- `build-plan-gaps-remediate-1-1-log.md`: `PASS`. It moved the bullet into step 7 and removed the stray `.;` from the `docs/testing.md` row.
- `build-plan-verify-1-2.md` (group 1, attempt 2): `PASS`, Tasks 1, 2, 3.
- This is the first holistic attempt.

## Notes

- Mode `Holistic`, judged against `tmp/bkit-diff-1151-rules-say-workflow.md` (the whole feature diff), at HEAD `43957dfb2`. No `build-decision-*.md` record exists. No brief carries a `Deviations` section.
- TASK 1 satisfied: `universalWorkflowSentences` sits beside `ruleBullets` in `.bkit/core/engine/tools/instructions-sources.ts`, and `dist/tools/instructions-sources.js` holds it too. The three guard tests are in `.bkit/core/engine/tools/instructions.test.ts`, and the `docs/testing.md` row names the guard.
- TASK 2 not satisfied: its `DONE WHEN` holds (all 12 audit-table prompts name a route; the instructions report is silent), but three of the new entries do not fit their own prompt's log format. See the gap log.
- TASK 3 satisfied: `Auto-apply` in `.bkit/core/.agents/rules.md:162` and `.agents/rules.md` matches the quoted Decisions text word for word, and the six sentences are gone. `git grep -F` on each of the seven old wordings outside `docs/plans/**` finds them only in `.bkit/instructions.md` (`retired` blocks); the known-hit search on the new text found hits. `scripts/gate/bkit-text-ceiling.json` has `prompts.ceiling` = 79439. The `BLOCKED — TASK 3` line in the tasks log was not taken as evidence. Not checked: #1151 itself was not fetched, so "word for word" is judged against the text the plan quotes.
- Checks run in this attempt: `pnpm exec vitest run` on `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/tools/instructions-coverage.test.ts` and `.bkit/core/engine/tools/instructions-sources.test.ts` passed 3 files and 174 tests. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exited 0 with no output. `pnpm bkit:text:ceiling check` printed `ok — prompts 79439, workflows 56689`. `pnpm exec tsx .bkit/core/engine/cli.ts check` exited 0 (13 advisories) and changed no tracked file.
- Test-first audit: none was supplied for this step. For reference, `build-tests-green-1-2.md` reads `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
- Mandatory tasks: all three `Derived Test Matrix` rows are TASK 1's tests, and they pass. The one `Documentation Updates` row (`docs/testing.md`) is done. `docs/observability.md` does not apply, because no error path changed.

## Identified Gaps Log

TASK 2: the new `forbidden-step-blocked` entries in three prompts do not take any of the log-entry forms their own Output section lists ("Each entry takes one of these forms" / "An entry is ..."): `.bkit/core/prompts/bkit-build-plan-tests.md:101` appends `BLOCKED — TASK {N}: {title} — {rule} forbids it`, but its only `BLOCKED` form (line 123, and the neighbouring line 100) names the test as ``TASK {N}: `{test file}` `{test name}` — {reason}``; `.bkit/core/prompts/bkit-debug-failure-reproduce.md:76` (`BLOCKED — {test}: {rule} forbids it`) and `.bkit/core/prompts/bkit-debug-failure-soak.md:104` (`BLOCKED — {step}: {rule} forbids it`) use a colon where their form (lines 107 and 123, and soak line 103) is `BLOCKED — {what} — {reason}`; rewrite the three entries through the clause's `{{entry}}` placeholder (e.g. ``TASK {N}: `{file}` `{name}` — {rule}`` and `{test} — {rule}` / `{step} — {rule}`), then run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, `pnpm bkit:text:ceiling check` and `pnpm tsx .bkit/core/engine/cli.ts upgrade` so the host copies follow — Fixable: true
