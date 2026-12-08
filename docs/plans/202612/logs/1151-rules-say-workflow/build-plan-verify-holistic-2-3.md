Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 (the plan has three groups: group 1 with tasks 1-3, group 2 with tasks 4-5, group 3 with tasks 6-8).

## Integration Gaps

0. The holistic gate failure of attempt 2 (`build-holistic-gate-2-2.md`) is closed by `build-plan-gaps-remediate-holistic-2-2-log.md` (commit `599e79399`):

- `question-option-format.test.ts` `every recommendation line in the workflows names a letter` failed on `.bkit/core/workflows/bkit-build.md:214` (bare `Recommended: none`). The line now reads ``A `forbids it` gap → hard blocker, `Recommended: none — {why}`; one file and rule; `Fix now` adds opt-out.``, the hard-blocker form the engine documents (`.bkit/core/engine/commands/workflow/decisions.ts:16`). The test passes.
- The render snapshot `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt:187` carries the same line; `trackers.test.ts` passes (109 tests).
- Seams checked again and found consistent:
  - Group 3 item rule vs the Decision Pause: a hard blocker with `Recommended: none` makes `decisions apply --by=headless` exit 4, which goes to the Failure Path when headless or asks only the hard blockers otherwise (`bkit-build.md:244-251`). An engine-applied `Fix now` cannot reach the fix step for a `forbids it` item, matching the TASK 8 rule ("confirmed at a decision pause by a person or the manager; every other route is refused").
  - Workflow item vs fix-step log: the item keys on `forbids it`, the tail of the `BLOCKED — Gap {N}: {name} — {rule} forbids it` line (`bkit-build-plan-gaps-remediate.md:103`).
  - Guard line in all six `fix-code-not-gates` carriers (`bkit-build-plan-tasks.md:100`, `bkit-build-plan-tests.md:91`, `bkit-build-plan-gaps-remediate.md:103`, `bkit-debug-failure-remediate.md:85`, `bkit-debug-failure-reproduce.md:69`, `bkit-debug-failure-soak.md:86`) names "the owner's or the manager's" and "that exact file and rule".
  - Group 1 guard vs group 3 rule: `universalWorkflowSentences` finds nothing in the shipped rules; the reworded `Fix code not gates` bullet matches none of its patterns.
  - Clause contract and mirrors: `.bkit/instructions.md:10491` local entry matches the workflow line; `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 0 with no output. The previous wording ("hard blocker, `Recommended: none`; one file and rule") is in no shipped file (`git grep -l -F` and `rg -l --hidden -F` both empty); the new wording is in 8 shipped files (source, `.bkit/instructions.md`, snapshot, `.agents/skills` and `.agents/plugins` SKILL.md, `.claude`, `.cursor`, `.opencode` commands), which is the known-hit check. `pnpm exec tsx .bkit/core/engine/cli.ts check` exits 0 (13 advisories) and changes no tracked file.

## Previously Attempted

- `build-plan-verify-1-1.md`: `CONCERNS`, 1 gap (reproduce route under step 8). Closed by `build-plan-gaps-remediate-1-1-log.md`.
- `build-plan-verify-1-2.md`: `PASS`, tasks 1, 2 and 3.
- `build-plan-verify-holistic-1-1.md`: `CONCERNS`, 1 gap (three entries off their prompt's log format). Closed by `build-plan-gaps-remediate-holistic-1-1-log.md`.
- `build-plan-verify-holistic-1-2.md` and `build-plan-verify-holistic-1-3.md`: `PASS`.
- `build-plan-verify-2-1.md`: `FAIL`, 2 gaps (prompts ceiling record). `build-plan-verify-2-2.md`: `PASS`, tasks 4 and 5.
- `build-plan-verify-3-1.md`: `CONCERNS`, 3 gaps, one root cause (both ceilings raised). `build-plan-gaps-remediate-3-1-log.md`: `FAIL`; settled by `build-decision-2-1.md`.
- `build-plan-verify-holistic-2-1.md`: `CONCERNS`, 1 integration gap (who may confirm an opt-out). Closed by `build-plan-gaps-remediate-holistic-2-1-log.md`.
- `build-plan-verify-holistic-2-2.md`: `PASS`, tasks 1-8. The holistic gate after it (`build-holistic-gate-2-2.md`) failed one test; closed by `build-plan-gaps-remediate-holistic-2-2-log.md`.

## Notes

- Mode `Holistic`. Judged at HEAD `599e79399` against `tmp/bkit-diff-1151-rules-say-workflow.md`, which is byte-identical to `git diff e3a11e71f HEAD -- . ':!docs/plans'` (merge-base with `dev`, 129 files). No brief read for this step has a `Deviations` section. No test-first audit report was supplied for this step.
- Decision records (per `bkit decisions answers`):
  - `build-decision-2-1.md` (`status: ASSUMED`) accepts the three group 3 ceiling items: Q1 workflows 56709 over 56689 (TASK 6), Q2 prompts 79615 over 79590 (TASK 7), Q3 both ceilings raised against TASK 8's "lower only" (TASK 8). Each is `by: headless`, `assumed: true`: assumed, not the owner's acceptance. Not counted as gaps; ship asks the owner to confirm them. Totals still equal the raised ceilings (`pnpm bkit:text:ceiling check`: `ok — prompts 79615, workflows 56709`).
  - `build-decision-1-1.md` (`status: DECIDED`, owner, Q1 `Fix now`, fixTask 6): its direction is replaced by the later plan edit `a67124c4b` and the #1164 Out of Scope row ("owner decision 2026-12-04"); group 3 is judged as the owner's latest instruction, as in the earlier holistic attempts.
- TASK 1 satisfied: `universalWorkflowSentences` at `.bkit/core/engine/tools/instructions-sources.ts:145` and in `dist/tools/instructions-sources.js`; the three guard tests pass; `docs/testing.md:1011` names the guard.
- TASK 2 satisfied: the 12 audit-table prompts still name their route; the instructions report is silent.
- TASK 3 satisfied: `Auto-apply` carries the Decisions text the plan quotes; the six sentences are gone; old wordings in `retired` blocks; `.agents/rules.md` refreshed. Not checked: #1151 itself was not fetched, so the comparison is against the text the plan quotes.
- TASK 4 satisfied: the guard comes before the apply or write bullet in the four reordered prompts, with "undo any part already applied".
- TASK 5 satisfied, as reworded by TASK 7: its test finds an opt-out line outside the rule copy in all six carriers.
- TASK 6 satisfied: `bkit-build.md:214` names one file, one rule and what `Fix now` means, as a hard blocker. No engine code, pass record or diff check added (the only engine change is TASK 1's helper). Workflows total accepted by `build-decision-2-1.md` Q1 (assumed, not the owner's acceptance).
- TASK 7 satisfied: all six carriers hold the guard with "the owner's or the manager's" and "that exact file and rule" on the `BLOCKED` line, before the apply or write bullet; TASK 4 and TASK 5 tests green; prompts total accepted by Q2 (assumed, not the owner's acceptance).
- TASK 8 satisfied: the bullet reads "confirmed at a decision pause by a person or the manager; every other route is refused"; old text in `retired`; copies synced and refreshed. Raised ceilings accepted by Q3 (assumed, not the owner's acceptance).
- Checks run in this attempt:
  - `pnpm exec vitest run` on `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/tools/instructions-coverage.test.ts`, `.bkit/core/engine/tools/instructions-sources.test.ts`, `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`, `.bkit/core/engine/commands/workflow/decisions.test.ts` and `.bkit/core/engine/audits/workflows/question-option-format.test.ts`: 6 files, 454 tests passed.
  - `pnpm exec vitest run .bkit/core/engine/render/trackers.test.ts`: 109 tests passed.
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`: exit 0, no output.
  - `pnpm bkit:text:ceiling check`: `ok — prompts 79615, workflows 56709`.
  - `pnpm exec tsx .bkit/core/engine/cli.ts check`: exit 0, 13 advisories, no tracked file changed.
- Mandatory tasks: each of the eight `Derived Test Matrix` rows has its test (one match each in `.bkit/core/engine/tools/instructions.test.ts`) in the `TEST FIRST` of the task it names, and all pass. The one `Documentation Updates` row (`docs/testing.md`) is done. `docs/observability.md` does not apply: no error path changed.
- Out of scope, proposed separately (not gaps, carried from earlier attempts):
  - No test pins that `decisions apply --by=headless` leaves a `forbids it` item unanswered; the remediation checked it by hand (exit 4). No `DONE WHEN` names such a test.
  - The `forbids it` item rule lists no options, unlike the unfixable-gap hard-blocker line (`Accept`, `Fix now`, `Stop`). No `DONE WHEN` requires it.
  - The `docs/testing.md:1011` row names only the group 1 guard, not the five later tests in the same file.
  - The open LOW deferrals from the build challenge (`docs/deferrals.jsonl`, keys `1151-rules-say-workflow-challenge-low-*`) count against no `DONE WHEN`.

## Identified Gaps Log

None
