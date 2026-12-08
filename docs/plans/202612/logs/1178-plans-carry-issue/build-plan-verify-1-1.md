Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2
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

- TASK 1: `.bkit/instructions.md` `### plan-out-of-scope` text now tells the plan writer to copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row; the old text heads the `retired` block. The four carrier prompts (`bkit-plan-generate`, `bkit-plan-review-1`, `bkit-plan-scope-check`, `bkit-plan-update`) hold the new line. The clause stays word-neutral (78 words before and after in `bkit-plan-generate.md`). `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` printed nothing left to change (exit 0). `pnpm exec vitest run .bkit/core/engine/tools/instructions.test.ts`: 132 passed, including `plan-out-of-scope names the issue's Out of Scope section as a word-for-word source`. `pnpm bkit:text:ceiling check`: ok (prompts 79487, workflows 56709); `scripts/gate/bkit-text-ceiling.json` has no change on this branch.
- TASK 2: `docs/testing.md:1014` row names the clause, its four prompts and the retired text. `git grep -l "Plan work is in scope by default"` lists the four prompts and their copies under `.agents/plugins/bkit/agents/`, `.claude/agents/`, `.cursor/agents/`, `.opencode/agents/` and `.codex/agents/*.toml`, all 20 copies carry the new sentence, and the old wording survives only in the `retired` block and the test. `pnpm tsx .bkit/core/engine/cli.ts check`: `0 write(s) would occur`, 0 blockers (14 advisories unrelated to this change).
- Derived Test Matrix: its one row lands in TASK 1 `TEST FIRST` / `DONE WHEN`. The plan has no `Documentation Updates` section; its testing-doc action is TASK 2, done.
- Test-first audit (`build-tests-green-1-1.md`): `Enforced: true`, `Gaps: 0`, `Unproven: 0`; no `Taken over`, `Updated tests` or `Already landed` sections. The test change is a new `describe` block, additive only.
- No decision records, earlier verify reports or gap-remediation logs exist for this group.

## Identified Gaps Log

None
