Verdict: PASS
Failures: 0
Fixable: false
Tasks: 3
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- TASK 3 satisfied. The `plan-out-of-scope` clause in `.bkit/instructions.md` now reads "Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, except what a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook." That names which rule wins and restores the runbook sentence, as `DONE WHEN` asks.
- Sync reached all four plan prompts: `git grep -l` finds the new text in `.bkit/core/prompts/bkit-plan-{generate,review-1,scope-check,update}.md` and in all their mirrors under `.claude/`, `.cursor/`, `.opencode/`, `.codex/` and `.agents/plugins/bkit/agents/`. The old sentence remains only in the `retired` block, which was the expected hit. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (dry run) exited 0 with no pending changes.
- `pnpm bkit:text:ceiling check` printed `ok — prompts 79487, workflows 56709`.
- `pnpm exec vitest run .bkit/core/engine/tools/instructions.test.ts`: 1 file, 133 tests passed, including `plan-out-of-scope sends an issue item that plan work needs to the runbook`.
- Test-first audit (`build-tests-green-2-1.md`): `Enforced: true`, `Verdict: PASS`, 0 gaps. It has no `Taken over`, `Unproven`, `Updated tests` or `Already landed` sections.
- `Derived Test Matrix` row 2 (Task 3) is the task's `TEST FIRST` test. The plan has no `Documentation Updates` section, and `docs/observability.md` does not apply because the change only rewords a clause.
- Not a gap, for the owner's information: the clause no longer lists `Acceptance Scenario` or the term "`Blocking` deferral". `.bkit/core/prompts/bkit-plan-scope-check.md:77` still defines the `Blocking` deferral itself. The `retired` block in `.bkit/instructions.md` also gained three intermediate wordings that never shipped, from repeated sync runs. They are harmless.
- No decision records or earlier verify or remediate logs exist for group 2.

## Identified Gaps Log

None

