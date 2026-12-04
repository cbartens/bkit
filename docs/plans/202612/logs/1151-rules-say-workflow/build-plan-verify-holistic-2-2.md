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

0. The one gap from `build-plan-verify-holistic-2-1.md` (who may confirm a gate opt-out, across TASK 6, TASK 7 and TASK 8) is closed by `build-plan-gaps-remediate-holistic-2-1-log.md` (commit `32b82add7`):

- The `forbids it` item rule (`.bkit/core/workflows/bkit-build.md:214`) now reads "hard blocker, `Recommended: none`; one file and rule; `Fix now` adds opt-out". A hard blocker has no recommendation, so `decisions apply --by=headless` puts it in `hardBlockers` and exits 4 (`.bkit/core/engine/commands/workflow/decisions.ts:308-330`, `:843-845`). A headless run then takes the Failure Path, and an `ask: false` session asks the person (`bkit-build.md:249-251`). An engine-applied `Fix now` can no longer reach the fix step for this item.
- The guard line in all six `fix-code-not-gates` carriers and in both clauses (`forbidden-step-blocked`, `gate-opt-out-forbidden`) now says "a recorded `Fix now` in your Read, the owner's or the manager's, naming that exact file and rule". That matches TASK 7's UPDATE and the TASK 8 rule ("confirmed at a decision pause by a person or the manager; every other route is refused").
- Seams checked again and found consistent:
  - Group 1 guard vs group 3 rule: `no Universal rule says what to do inside a workflow` and `Fix code not gates names the manager as a confirmer and carries no workflow sentence` pass.
  - Group 2 order vs the reworded guard: `forbidden-step route comes before the apply or write bullet in its step` and `every Fix code not gates carrier refuses a gate opt-out it cannot get confirmed` pass.
  - Clause contract: `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 0 and prints nothing. The old guard wording "refuse every other, whatever a plan" is in no shipped file (`git grep -l` and `rg -l --hidden` both empty). The new wording is in 37 files (six source prompts, their 30 host copies, and `.bkit/instructions.md`), which is the known-hit check for that search.
  - Workflow item vs fix-step log: the item keys on `forbids it`, the tail of the gaps-remediate `BLOCKED — Gap {N}: {name} — {rule} forbids it` line, and the holistic and group item lists share the rule ("For either `VERIFY_GAPS` list").
  - Source vs installed copies: the `.agents/rules.md` managed block matches `.bkit/core/.agents/rules.md` apart from the marker line. The new item rule is in `.agents/skills/bkit-build/SKILL.md`, `.agents/plugins/bkit/skills/bkit-build/SKILL.md`, `.claude/commands/bkit-build.md`, `.cursor/commands/bkit-build.md`, `.opencode/commands/bkit-build.md` and the render snapshot. `pnpm exec tsx .bkit/core/engine/cli.ts check` exits 0 (13 advisories) and changes no tracked file.

## Previously Attempted

- `build-plan-verify-1-1.md`: `CONCERNS`, 1 gap (reproduce route under step 8). Closed by `build-plan-gaps-remediate-1-1-log.md`.
- `build-plan-verify-1-2.md`: `PASS`, tasks 1, 2 and 3.
- `build-plan-verify-holistic-1-1.md`: `CONCERNS`, 1 gap (three entries off their prompt's log format). Closed by `build-plan-gaps-remediate-holistic-1-1-log.md`.
- `build-plan-verify-holistic-1-2.md`: `PASS`, tasks 1, 2 and 3.
- `build-plan-verify-2-1.md`: `FAIL`, 2 gaps about the prompts ceiling record. `build-plan-verify-2-2.md`: `PASS`, tasks 4 and 5.
- `build-plan-verify-holistic-1-3.md`: `PASS`, tasks 1-5 (two groups at that point).
- `build-plan-verify-3-1.md`: `CONCERNS`, 3 gaps, one root cause (both ceilings raised). `build-plan-gaps-remediate-3-1-log.md`: `FAIL`, nothing changed; settled by `build-decision-2-1.md`.
- `build-plan-verify-holistic-2-1.md`: `CONCERNS`, 1 integration gap (who may confirm an opt-out; TASK 7 left off). Closed by `build-plan-gaps-remediate-holistic-2-1-log.md`.

## Notes

- Mode `Holistic`. Judged at HEAD `32b82add7` against `tmp/bkit-diff-1151-rules-say-workflow.md`, which is byte-identical to `git diff e3a11e71f HEAD -- . ':!docs/plans'` (merge-base with `dev`, 129 files). No brief read for this step has a `Deviations` section. No test-first audit report was supplied for this step.
- Decision records (per `bkit decisions answers`):
  - `build-decision-2-1.md` (`status: ASSUMED`) accepts the three group 3 ceiling items: Q1 workflows 56709 over 56689 (TASK 6), Q2 prompts 79615 over 79590 (TASK 7), Q3 both ceilings raised against TASK 8's "lower only" (TASK 8). Each is `by: headless`, `assumed: true`: assumed, not the owner's acceptance. Not counted as gaps; ship asks the owner to confirm them. The remediation kept both totals at the raised ceilings (`pnpm bkit:text:ceiling check`: `ok — prompts 79615, workflows 56709`).
  - `build-decision-1-1.md` (`status: DECIDED`, owner, Q1 `Fix now`, fixTask 6) holds the direction "stop offering `Fix now` for a `— {rule} forbids it` item". The plan commit `a67124c4b` (13:55, after that decision at 13:33) and the #1164 Out of Scope row ("owner decision 2026-12-04") replace that direction with the current group 3, where `Fix now` adds the opt-out. Group 3 is judged as the owner's latest instruction, as in `build-plan-verify-holistic-2-1.md`.
- TASK 1 satisfied: `universalWorkflowSentences` at `.bkit/core/engine/tools/instructions-sources.ts:145` and in `dist/tools/instructions-sources.js`; the three guard tests pass; `docs/testing.md:1011` names the guard.
- TASK 2 satisfied: the 12 audit-table prompts still name their route; the remediation only reworded the opt-out sentence on the six guard lines.
- TASK 3 satisfied: `Auto-apply` carries the Decisions text the plan quotes; the six sentences are gone; old wordings sit in `retired` blocks; `.agents/rules.md` is refreshed. Not checked: #1151 itself was not fetched, so the comparison is against the text the plan quotes.
- TASK 4 satisfied: the guard comes before the apply or write bullet in all four reordered prompts, with "undo any part already applied".
- TASK 5 satisfied, as reworded by TASK 7: its test finds an opt-out line outside the rule copy in all six carriers.
- TASK 6 satisfied: `bkit-build.md:214` names one file, one rule and what `Fix now` means, and now makes the item a hard blocker. No engine code, pass record or diff check was added. Over-limit workflows total accepted by `build-decision-2-1.md` Q1 (assumed).
- TASK 7 satisfied: all six carriers hold the guard with "the owner's or the manager's" on the `BLOCKED` line, still before the apply or write bullet; TASK 4 and TASK 5 tests green; prompts total accepted by Q2 (assumed).
- TASK 8 satisfied: the bullet reads "confirmed at a decision pause by a person or the manager; every other route is refused"; old text in `retired`; copies synced and refreshed. Raised ceilings accepted by Q3 (assumed).
- Checks run in this attempt:
  - `pnpm exec vitest run` on `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/tools/instructions-coverage.test.ts`, `.bkit/core/engine/tools/instructions-sources.test.ts`, `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` and `.bkit/core/engine/commands/workflow/decisions.test.ts`: 5 files, 388 tests passed.
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`: exit 0, no output.
  - `pnpm bkit:text:ceiling check`: `ok — prompts 79615, workflows 56709`.
  - `pnpm exec tsx .bkit/core/engine/cli.ts check`: exit 0, 13 advisories, no tracked file changed.
- Mandatory tasks: each of the eight `Derived Test Matrix` rows has its test in the `TEST FIRST` of the task it names, and all eight pass. The one `Documentation Updates` row (`docs/testing.md`) is done. `docs/observability.md` does not apply: no error path changed.
- Out of scope, proposed separately (not gaps):
  - The remediation log notes that no test pins that `decisions apply --by=headless` leaves a `forbids it` item unanswered. No `DONE WHEN` names such a test; the generic hard-blocker behaviour is already pinned in `decisions.test.ts`.
  - The `forbids it` item rule does not list its options, unlike the other hard-blocker line (`Accept`, `Fix now`, `Stop`). No `DONE WHEN` requires it.
  - The `docs/testing.md:1011` row still names only the group 1 guard, not the five later tests in the same file.
  - The open LOW deferrals from the build challenge (`docs/deferrals.jsonl`, keys `1151-rules-say-workflow-challenge-low-*`) count against no `DONE WHEN`.

## Identified Gaps Log

None
