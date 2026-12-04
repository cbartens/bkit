Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 (the plan has three groups: group 1 with tasks 1-3, group 2 with tasks 4-5, group 3 with tasks 6-8).

## Integration Gaps

1.

- Who may confirm a gate opt-out (TASK 6, TASK 7, TASK 8). The rule says only a person or the manager confirms an opt-out at a decision pause, and "every other route is refused". The workflow and the prompts leave a third route open: the engine itself.
  - The `forbids it` item rule (`.bkit/core/workflows/bkit-build.md:214`) neither makes the item a hard blocker nor says who answers it. So the item is an ordinary fixable item with a recommendation (`bkit-build.md:213`).
  - When `ask` = false or the run is headless, the Decision Pause runs `decisions apply --by=headless` (`bkit-build.md:244-246`). For an item whose recommendation is `Fix now`, that command writes `Fix now — recommended; applied without asking ({runtime})` (`.bkit/core/engine/commands/workflow/decisions.ts:314-318`, pinned by `decisions.test.ts:584-606`). Only an item with `Recommended: none` is held back as a hard blocker.
  - Gaps-remediate takes an unasked `Fix now` as its direction (`bkit-build-plan-gaps-remediate.md:100`). The guard line in all six fix prompts accepts "a recorded `Fix now` answer in your Read naming that exact file and rule", with no limit on who recorded it. The plan's TASK 7 wording carried the qualifier "the owner's or the manager's", and the shipped clause dropped it.
  - Result: in an `ask: false` or headless run, a fix round can add an opt-out that no person and no manager confirmed. The TASK 8 rule refuses this, and TASK 6's UPDATE ("the answer comes from the owner, or from the manager in a `/bkit-manage` run") rules it out. This build ran with `ask:false, LOCAL` (`build-decision-2-1.md`), so that mode is real here.
  - `Fixable: true`: the plan already decides who answers (TASK 6 UPDATE, TASK 7 UPDATE) and how to fit the words (trim, never raise). The existing hard-blocker mechanism (`Recommended: none`) carries that decision out without any engine code.
- Seams checked and found consistent:
  - Group 1 guard vs group 3 rule. `universalWorkflowSentences` returns nothing on `.bkit/core/.agents/rules.md`. The reworded `Fix code not gates` bullet says "at a decision pause", which matches none of the three patterns. `Fix code not gates names the manager as a confirmer and carries no workflow sentence` passes.
  - Group 2 order vs group 3 rewording. In all four prompts that TASK 4 reordered, the TASK 7 guard line still comes before the apply or write bullet (`forbidden-step route comes before the apply or write bullet in its step` passes). TASK 5's opt-out line test still passes on the TASK 7 wording.
  - Clause contract. `forbidden-step-blocked` (4 carriers) and `gate-opt-out-forbidden` (6 carriers) in `.bkit/instructions.md` match the prompt lines. The local entries for plan-tests, reproduce and soak carry the same sentence. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 0 and prints nothing.
  - Workflow item vs fix-step log. The item rule keys on `forbids it`. That is the tail of the `BLOCKED — Gap {N}: {name} — {rule} forbids it` line gaps-remediate writes, and `bkit-build.md:210` copies the gap's last `BLOCKED` reason into the item.
  - Source vs installed copies. The `.agents/rules.md` managed block, `.agents/skills/bkit-build/SKILL.md`, the render snapshot `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` and the host prompt copies carry the new text. `pnpm exec tsx .bkit/core/engine/cli.ts check` exits 0 (13 advisories) and changes no tracked file.

## Previously Attempted

- `build-plan-verify-1-1.md`: `CONCERNS`, 1 gap (reproduce route under step 8). Closed by `build-plan-gaps-remediate-1-1-log.md`.
- `build-plan-verify-1-2.md`: `PASS`, tasks 1, 2 and 3.
- `build-plan-verify-holistic-1-1.md`: `CONCERNS`, 1 gap (three entries off their prompt's log format). Closed by `build-plan-gaps-remediate-holistic-1-1-log.md`.
- `build-plan-verify-holistic-1-2.md`: `PASS`, tasks 1, 2 and 3.
- `build-plan-verify-2-1.md`: `FAIL`, 2 gaps about the prompts ceiling record. `build-plan-verify-2-2.md`: `PASS`, tasks 4 and 5.
- `build-plan-verify-holistic-1-3.md`: `PASS`, tasks 1-5 (two groups at that point).
- `build-plan-verify-3-1.md`: `CONCERNS`, 3 gaps, one root cause: both ceilings in `scripts/gate/bkit-text-ceiling.json` were raised. `build-plan-gaps-remediate-3-1-log.md`: `FAIL`, nothing changed, then decision pause `build-decision-2-1.md`.
- This is the first holistic attempt of holistic round 2.

## Notes

- Mode `Holistic`. Judged at HEAD `9161555b2` against `tmp/bkit-diff-1151-rules-say-workflow.md`. That file is byte-identical to `git diff e3a11e71f HEAD -- . ':!docs/plans'` (merge-base with `dev`, 129 files). No brief read for this step has a `Deviations` section. No test-first audit report was supplied for this step.
- Decision records:
  - `build-decision-2-1.md` (`status: ASSUMED`, per `bkit decisions answers`) accepts all three group 3 ceiling gaps from `build-plan-verify-3-1.md`. Q1 covers workflows 56709 over the 56689 limit (TASK 6). Q2 covers prompts 79615 over 79590 (TASK 7). Q3 covers the raise of both ceilings against TASK 8's "lower only, never raise". Each is `by: headless`, `assumed: true`: assumed, not the owner's acceptance. So they are not counted as gaps here, and ship asks the owner to confirm them.
  - `build-decision-1-1.md` (`status: DECIDED`, owner, Q1 `Fix now`, fixTask 6) holds the owner's direction "keep the blanket refusal … stop offering `Fix now` for a `— {rule} forbids it` item". The current plan's group 3 does the opposite: `Fix now` adds the opt-out. The plan edits after that answer (`a67124c4b`, authored by the owner, and the #1164 out-of-scope row "owner decision 2026-12-04") show that the owner replaced that direction. So the plan's group 3 is judged as the owner's latest instruction, and the conflict is not logged as a gap.
- TASK 1 satisfied. `universalWorkflowSentences` is at `.bkit/core/engine/tools/instructions-sources.ts:145` and in `dist/tools/instructions-sources.js`. The three guard tests pass. The `docs/testing.md:1011` row names the guard.
- TASK 2 satisfied. All 12 audit-table prompts still name their route. Group 3 only reworded the opt-out sentence on the six guard lines. The instructions report is silent.
- TASK 3 satisfied. `Auto-apply` in `.bkit/core/.agents/rules.md` and `.agents/rules.md` matches the Decisions text the plan quotes. The six sentences are gone, and the old wordings sit in `retired` blocks. `pnpm bkit:text:ceiling check` passes. Not checked: #1151 itself was not fetched, so the comparison is against the text the plan quotes.
- TASK 4 satisfied. The guard comes before the apply or write bullet in all four prompts, and "undo any part already applied" is on every guard line.
- TASK 5 satisfied, as reworded by TASK 7. Its test still finds an opt-out line outside the rule copy in all six `carry:` prompts. The TASK 5 sentence "no human can confirm it inside a workflow step" was replaced on purpose by TASK 7.
- TASK 6 satisfied on its `DONE WHEN`. `bkit-build.md:214` names one file, one rule and what `Fix now` means. No engine code, pass record or diff check was added: the only engine change in the diff is TASK 1's helper. The over-limit workflows total is accepted by `build-decision-2-1.md` Q1 (assumed). Its UPDATE's "the answer comes from the owner, or from the manager" is missing, which is part of the integration gap above.
- TASK 7 not satisfied. Its UPDATE wording "a recorded `Fix now` answer in your Read, the owner's or the manager's, names that exact file and rule" shipped without "the owner's or the manager's". That is exactly the qualifier that would refuse an engine-applied `Fix now`. Its log entry is the single `INTEGRATION` line, because the cause is the one root cause shared with TASK 6 and TASK 8. Everything else in its `DONE WHEN` holds: the line is on all six prompts before the apply bullet, the TASK 4 and TASK 5 tests are green, and the ceiling is accepted by Q2 (assumed).
- TASK 8 satisfied. The bullet reads "confirmed at a decision pause by a person or the manager; every other route is refused". The old text is in `retired`, the prompt copies are synced, and `.agents/rules.md` plus the host copies are refreshed. The raised ceilings are accepted by Q3 (assumed).
- Checks run in this attempt:
  - `pnpm exec vitest run` on `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/tools/instructions-coverage.test.ts`, `.bkit/core/engine/tools/instructions-sources.test.ts` and `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`: 4 files, 224 tests passed.
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`: exit 0, no output.
  - `pnpm bkit:text:ceiling check`: `ok — prompts 79615, workflows 56709`.
  - `pnpm exec tsx .bkit/core/engine/cli.ts check`: exit 0, 13 advisories, no tracked file changed.
- Mandatory tasks:
  - Each of the eight `Derived Test Matrix` rows has its test in the `TEST FIRST` of the task the row names (rows 1-3 TASK 1, row 4 TASK 4, row 5 TASK 5, row 6 TASK 6, row 7 TASK 7, row 8 TASK 8), and all eight pass.
  - The one `Documentation Updates` row (`docs/testing.md`) is done.
  - `docs/observability.md` does not apply, because no error path changed.
- Out of scope, proposed separately (not a gap): the `docs/testing.md:1011` row still names only the group 1 guard, not the five later tests in the same file. The open LOW deferrals from the build challenge (`docs/deferrals.jsonl`, keys `1151-rules-say-workflow-challenge-low-*`) do not count against any `DONE WHEN`. None of them covers the headless `Fix now` route.

## Identified Gaps Log

Gap count: 1 (one root cause across TASK 6, TASK 7 and TASK 8)
INTEGRATION: TASK 6 (`.bkit/core/workflows/bkit-build.md:214`, `A gap blocked as `forbids it` → name one file and one rule; `Fix now` adds that opt-out line.`), TASK 7 (the `gate-opt-out-forbidden` / `forbidden-step-blocked` guard line in the six fix prompts, e.g. `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:103`, `Add an opt-out only on a recorded `Fix now` answer in your Read naming that exact file and rule`) and TASK 8 (`Fix code not gates`: `confirmed at a decision pause by a person or the manager; every other route is refused`) do not agree on who may confirm: the forbids-it item rule does not make the item a hard blocker or say who answers it, so it is an ordinary fixable item with a recommendation (`bkit-build.md:213`); when `ask` = false or the run is headless, the Decision Pause runs `decisions apply --by=headless` (`bkit-build.md:244-246`), which writes a recommended `Fix now` as `Fix now — recommended; applied without asking ({runtime})` (`.bkit/core/engine/commands/workflow/decisions.ts:314-318`, `decisions.test.ts:584-606`), gaps-remediate takes that unasked `Fix now` (`bkit-build-plan-gaps-remediate.md:100`), and the guard line accepts any recorded `Fix now`, because TASK 7's wording dropped the plan's qualifier "the owner's or the manager's"; so an opt-out can be added with no person and no manager, which the TASK 8 rule refuses and TASK 6's UPDATE ("the answer comes from the owner, or from the manager in a `/bkit-manage` run") rules out; close it with the plan's own wording inside the current word totals (prompts 79615, workflows 56709; trim, never raise): make the forbids-it item a hard blocker (`Recommended: none`, so `decisions apply` exits 4 and a headless run goes to the Failure Path) and/or restore "the owner's or the manager's" in the guard clause, then run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, `pnpm instructions:sync`, `pnpm bkit:text:ceiling check` and `pnpm tsx .bkit/core/engine/cli.ts upgrade` — Fixable: true
