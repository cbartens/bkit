Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 5
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-3-1.md` (CONCERNS, 2 Task 4 gaps). Both are closed in the group diff (`build-diff-3-2.md`):
  - The plan template gap is closed. `.bkit/core/docs/templates/bkit-plan.md` `## Out of Scope` now has a `pulled in` row form and a `Why `Exempt` or `pulled in`` header. `docs/templates/bkit-plan.md` and the `.bkit/instructions.md` template entry match it.
  - The triage gap is closed. `declaredItems` in `.bkit/core/engine/commands/workflow/ledgers.ts` skips a row whose `Why` cell says `pulled in`, and `dist/commands/workflow/ledgers.js` carries the same skip. The new test "triage does not count a pulled in Out of Scope row as a declaration" passes: `pnpm bkit:test:file .bkit/core/engine/commands/workflow/ledgers.test.ts` gave 158/158, exit 0 (run here). Its red-then-green proof after the fact is in `build-plan-gaps-remediate-3-1-log.md`.

## Notes

- Task 4 meets its `DONE WHEN` text:
  - The clause `plan-out-of-scope` (`.bkit/instructions.md`) copies every issue item word for word, as an `Exempt` row or a `pulled in` row that names what needs it. It says a `pulled in` row is not `Exempt` and gets no `docs/deferrals.jsonl` row, and it keeps "Required parked work belongs in the runbook".
  - `git grep -lF` finds the new text in the four prompt sources and in every host mirror (`.agents/plugins`, `.claude`, `.codex`, `.cursor`, `.opencode`).
  - The old carve-out remains only in the `retired` block of `.bkit/instructions.md`.
  - `pnpm bkit:text:ceiling check` printed `ok — prompts 79483, workflows 56709` (run here).
  - `.bkit/core/engine/tools/instructions.test.ts` passed 134/134 in the engine's run in `build-tests-green-3-2.md`, which includes the planned test and the round 1 test. This verify did not re-run that file.
- Task 4 stays off the `Tasks` line because of one gap in work the clause change leaves behind. Scope-check step 11 still requires every `Out of Scope` entry to be `Exempt`, so it reads each `pulled in` row as a `CRITICAL`. This is the same kind of gap as the two from attempt 1, and the previous verify missed it.
- Advisory, not logged as a gap: the gap remediation added "newest text winning" to the clause at the manager's direction. The log calls it a "Scope addition". Task 4's `DONE WHEN` does not ask for it, and the brief has no `Deviations` section. The phrase repeats the existing `Input dates` rule and does not break any `DONE WHEN`. The text-ceiling baseline in `scripts/gate/bkit-text-ceiling.json` went down from 79487 to 79483.
- The gap remediation removed a wording test it had added in the same round. That test was not a planned test, so no planned test was loosened.
- Task 5: the owner accepted it in `build-decision-1-1.md` Q2. `bkit decisions answers` shows the answer Accept, by owner, `assumed: false`. Its `DONE WHEN` (the owner has chosen) is therefore met. The two Task 5 `not-green` gaps in the test-first audit are no gap, because the decision record accepts the task and nothing was built for it.
- Unproven (the owner answers at the end of the build):
  - Task 5, `.bkit/core/engine/tools/instructions.test.ts` "plan-out-of-scope keeps an issue item that waives a docs/security.md control out of the Exempt rows".
  - Task 5, `.bkit/core/engine/tools/instructions.test.ts` "bkit-plan-scope-check flags an Exempt row that waives a docs/security.md control as CRITICAL".
  - Both belong to the accepted, unbuilt Task 5.
- Test-first audit (`build-tests-green-3-2.md`): `Enforced: true`. Task 4's planned test was red, then passed. The audit has no `Taken over`, `Updated tests` or `Already landed` section.
- The plan has no `Documentation Updates` section. The `Derived Test Matrix` row for Task 4 is covered by its `TEST FIRST` and its `DONE WHEN`.

## Identified Gaps Log

TASK 4: `.bkit/core/prompts/bkit-plan-scope-check.md:77` step 11 (shared sentence `[finish-over-deferrals]` at `.bkit/instructions.md:12241`) still says "Check that each `Out of Scope` entry is `Exempt` per **Out of Scope** above. Required work parked out of scope is a `Blocking` deferral → `CRITICAL`.", so the scope checker reads every `pulled in` row the `plan-out-of-scope` clause now requires (not `Exempt`, required runbook work) as a `CRITICAL`, possibly a `FAIL`, and `bkit-plan-update` step 7 applies every `CRITICAL`, so review flips or drops the row the clause tells the writer to keep; let step 11 accept a `pulled in` row that names what needs it and a runbook task, and change the sentence through its `.bkit/instructions.md` entry, `pnpm instructions:sync` and the mirror upgrade; prompts sit exactly at the text ceiling (79483), so the added words need an equal cut elsewhere — Fixable: true
