Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 3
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

- Mode `Group`, judged against `build-diff-1-1.md` (group base `874893bee`, group committed at `ce2909cce`). No brief carries a `Deviations` section.
- TASK 1 satisfied: `universalWorkflowSentences` sits beside `ruleBullets` in `.bkit/core/engine/tools/instructions-sources.ts`, and `dist/tools/instructions-sources.js` carries the same function. Run against the base `.bkit/core/.agents/rules.md` (`git show 874893bee:`), the helper returns exactly the six rules (`Recommend, do not decide`, `Major changes`, `Check gates first`, `Pushes`, `No downgrades`, `Fix code not gates`). Run against the current `.bkit/core/.agents/rules.md` and `.agents/rules.md`, it returns 0. The red log shows the `Auto-apply` test failing on the old text. The `docs/testing.md` row names the guard. Nit, not a gap: the appended row text starts with a stray `.;` ("`bkit-build-plan-{convert,tasks,tests,verify}`.; no Universal rule ...").
- TASK 2 not satisfied: one gap (see the log). Five of the six new route lines are placed per step (`bkit-build-plan-tasks.md:100`, `bkit-build-plan-tests.md:101`, `bkit-build-plan-gaps-remediate.md:105`, `bkit-debug-failure-soak.md:104`, plus `bkit-debug-failure-remediate.md:85`, which was already there). The six already-routed citations were read and do hold their routes (`bkit-design-generate.md:150`, `bkit-design-update.md:81`, `bkit-plan-generate.md:48`, `bkit-plan-update.md:40`, `bkit-design-spike.md:72`, `bkit-audit-generate.md:70`). Clause `forbidden-step-blocked` is in `.bkit/instructions.md` § Clauses with the six carriers. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exited 0 with no output, and the code confirms that a clean run is silent (`main` prints only findings).
- TASK 3 satisfied: the six sentences are deleted, and `Auto-apply` in `.bkit/core/.agents/rules.md` and `.agents/rules.md` carries the #1151 text word for word. The seven store entries keep their old wording in `retired`. 18 `.bkit/core/prompts/*.md` copies are rewritten, with host copies in `.claude`, `.codex`, `.cursor`, `.opencode` and `.agents/plugins`. `git grep` and `rg --hidden` find none of the seven old wordings outside `.bkit/instructions.md` and `docs/plans/**`; the known-hit search on the new text did find hits. `pnpm exec tsx .bkit/core/engine/cli.ts check` exited 0 (advisories only).
- Text ceiling: the code log's `BLOCKED — TASK 3` line was not taken as evidence. `scripts/gate/bkit-text-ceiling.json` has `prompts.ceiling` = 79439 (previously 79598), committed in the group with no working-tree change, and `pnpm bkit:text:ceiling check` printed `ok — prompts 79439, workflows 56689`.
- Tests run: `pnpm exec vitest run` on `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/tools/instructions-coverage.test.ts` and `.bkit/core/engine/tools/instructions-sources.test.ts` gave 3 files and 174 tests passed.
- Test-first audit (`build-tests-green-1-1.md`): `Enforced: true`, `Gaps: 0`, `Unproven: 0`. It has no `Taken over`, `Updated tests` or `Already landed` sections.
- Derived Test Matrix: all three rows are TASK 1's `TEST FIRST` tests, and they pass. Documentation Updates: the one row (`docs/testing.md`) is done. `docs/observability.md` does not apply because no error path changed.

## Identified Gaps Log

TASK 2: `.bkit/core/prompts/bkit-debug-failure-reproduce.md:79` — the refused-test route sits under step 8 "**If** the bug is not reproduced", after the step deletes the tests and appends its final `BLOCKED`, so it never fires while a test is written or rewritten (steps 5 and 7) and its "take the next path" has no path left; move the bullet into step 7 beside the rewrite and next-path bullets, then run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (drift line numbers) and `pnpm tsx .bkit/core/engine/cli.ts upgrade` so the host copies follow — Fixable: true
