Verdict: CONCERNS
Failures: 2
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

None

## Notes

- Task 4 meets its `DONE WHEN` text. The `plan-out-of-scope` clause (`.bkit/instructions.md:4141`) copies every issue item word for word, as an `Exempt` row or a `pulled in` row naming what needs it, says a `pulled in` row is not `Exempt` and has no `docs/deferrals.jsonl` row, and keeps "Required parked work belongs in the runbook". The new clause text is in all four plan prompts and in every host mirror (`.agents/plugins`, `.claude`, `.codex`, `.cursor`, `.opencode`; checked with `git grep -lF`). The old carve-out survives only in the `retired` block and in build logs (corroborated by a second `rg` search). `pnpm bkit:text:ceiling check` printed `ok — prompts 79483, workflows 56709` (run here). `.bkit/core/engine/tools/instructions.test.ts` 134/134 passed per the engine's green run in `build-tests-green-3-1.md`, including the round 1 test and `plan-out-of-scope never drops a needed issue Out of Scope item without a record`. This verify did not re-run that test file.
- Task 4 stays off the `Tasks` line because of two gaps in work the clause change leaves behind. The plan template still describes every `Out of Scope` row as an `Exempt` exclusion, and deferral triage reads `pulled in` rows as pre-declared non-goals.
- Advisory, not logged as a gap: to stay under the text ceiling, the clause dropped the named sources (`Success Criteria`, `Derived Test Matrix` row or design item) and the sentence "A row is `Exempt` ONLY when nothing needs it". The rule for choosing between `Exempt` and `pulled in` is now only implied by "except a `pulled in` row that names what needs it". Raising the ceiling needs the owner (`raise` is owner only, `scripts/gate/bkit-text-ceiling.mjs:8`).
- Task 5: the owner accepted it in `build-decision-1-1.md` Q2 (`bkit decisions answers`: answer Accept, by owner, `assumed: false`), so its `DONE WHEN` (the owner has chosen) is met. The test-first audit's two Task 5 `not-green` gaps are no gap, because that decision record accepts the task and nothing was built.
- Unproven (owner answers at end of build): Task 5 `.bkit/core/engine/tools/instructions.test.ts` "plan-out-of-scope keeps an issue item that waives a docs/security.md control out of the Exempt rows"; Task 5 `.bkit/core/engine/tools/instructions.test.ts` "bkit-plan-scope-check flags an Exempt row that waives a docs/security.md control as CRITICAL". Both belong to the accepted, unbuilt Task 5.
- Test-first audit: `Enforced: true`. Task 4's planned test was red, then passed. No `Taken over`, `Updated tests` or `Already landed` sections.

## Identified Gaps Log

TASK 4: `.bkit/core/docs/templates/bkit-plan.md` `## Out of Scope` (lines 125-130) still says "[Each excluded item, marked `Exempt`.]" with a `Why `Exempt`` column, so the plan writer has no shape for the `pulled in` row the `plan-out-of-scope` clause now requires and the template tells it every row in the table is an `Exempt` exclusion; give the template a `pulled in` row form (for example the `Why` cell reads `pulled in` and names the `Success Criteria` row, `Derived Test Matrix` row or design item needing it) and re-render `docs/templates/bkit-plan.md` — Fixable: true
TASK 4: `declaredItems` in `.bkit/core/engine/commands/workflow/ledgers.ts:2869` counts every plan `Out of Scope` row, `pulled in` rows included, as a pre-declared non-goal, so a `docs/deferrals.jsonl` row deferring pulled-in work (required runbook work) whose reference names that row's item or any 8+ character backticked span of it passes `declares()` (`:2885-2902`), fails the `own-declaration` test and never reads as `unjustified`; before this change a needed item had no row and its deferral was judged; skip `pulled in` rows in `declaredItems` and add a `ledgers` unit test for it — Fixable: true
