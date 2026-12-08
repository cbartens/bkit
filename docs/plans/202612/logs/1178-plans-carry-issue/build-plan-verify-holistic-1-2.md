Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2 (the plan has 2 groups: group 1 holds tasks 1 and 2, group 2 holds task 3).

## Integration Gaps

0. The two groups work together:

- Group 2 (task 3) rewrote the same `### plan-out-of-scope` text block in `.bkit/instructions.md` that group 1 (task 1) created. The current text still holds every phrase the task 1 test asserts (`issue's `Out of Scope` section`, `word for word`, `` `Exempt` row ``). The original pre-change text is still in the `retired` block. Both `describe` blocks in `.bkit/core/engine/tools/instructions.test.ts` pass against the final text.
- Group 1's install refresh (task 2) still matches the sources after group 2's edit. `pnpm tsx .bkit/core/engine/cli.ts check` reports `0 write(s) would occur` and 0 blockers. The exact final sentence is in the 4 carrier prompts under `.bkit/core/prompts/` and in all 20 host copies (`.agents/plugins/bkit/agents/`, `.claude/agents/`, `.cursor/agents/`, `.opencode/agents/`, `.codex/agents/*.toml`), 24 files in total. The pre-change wording is still in only one place outside `.bkit/instructions.md`: the task 1 test's `retired` assertion, which is expected.
- The `docs/testing.md:1014` row from task 2 still describes the clause correctly. Task 3 added a test to the same file, and no task asked for that row to change.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` (holistic attempt 1): PASS, tasks 1 and 2, no gaps. At that point the plan had only group 1. Group 2 (task 3) was added later by the merge of challenge round 1 (`e70fe59a6`).
- The group reports `build-plan-verify-1-1.md` (tasks 1 and 2) and `build-plan-verify-2-1.md` (task 3) both passed with no gaps.

## Notes

- Checks rerun in this attempt at HEAD `40633a69c`:
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`: printed nothing and exited 0, so nothing is left to sync.
  - `pnpm exec vitest run .bkit/core/engine/tools/instructions.test.ts`: 1 file, 133 tests passed. That includes `plan-out-of-scope names the issue's Out of Scope section as a word-for-word source` and `plan-out-of-scope sends an issue item that plan work needs to the runbook`.
  - `pnpm bkit:text:ceiling check`: `ok — prompts 79487, workflows 56709`.
  - `scripts/gate/bkit-text-ceiling.json`: `git diff` against the merge base with `dev` (`3f90829b7`) is empty.
  - `pnpm tsx .bkit/core/engine/cli.ts check`: `0 write(s) would occur`, 0 blockers, 14 advisories.
- TASK 1: `DONE WHEN` is still met after group 2. The sync report is clean, the new case and the rest of the file pass, the ceiling check is ok, and the ceiling file is unchanged.
- TASK 2: `DONE WHEN` met. `git grep -l "Plan work is in scope by default"` lists the four prompts and their 20 host copies, and every one of them holds the final sentence. `bkit check` reports no drift, and the ceiling check is ok.
- TASK 3: `DONE WHEN` met. The clause says items that a `Success Criteria`, `Derived Test Matrix` row or design item needs are exceptions to the copy rule ("except what ... needs"). It says "A row is `Exempt` ONLY when nothing needs it", and it again says "Required parked work belongs in the runbook". The sync reached all four plan prompts, and the ceiling check is ok.
- Derived Test Matrix: row 1 is named in TASK 1's `DONE WHEN`. Row 2 is TASK 3's `TEST FIRST` test. TASK 3's own `DONE WHEN` does not name that test, but TASK 1's `DONE WHEN` requires every test in `.bkit/core/engine/tools/instructions.test.ts` to pass, and that file contains it. So the row-2 test is still covered by a `DONE WHEN`, and it exists and passes.
- Not a gap, for the owner's information: Success Criterion 1 says the issue's items are copied "alongside any rows of its own". The final clause no longer has the phrase "beside yours" from the intermediate wording. It still allows the plan's own `Exempt` rows (each one says why and where it belongs, and an audit `LOW` finding left out counts). No task's `DONE WHEN` requires that phrase.
- Not a gap, for the owner's information: `docs/deferrals.jsonl` gained the row `1178-plans-carry-issue-challenge-security-nongoal-exempt` (MEDIUM, `needs-decision`). It covers an issue `Out of Scope` item that waives a `docs/security.md` control. The plan has no task for it, and it is recorded as an owner decision outside this plan's runbook.
- The plan has no `Documentation Updates` section. Its testing-doc change is TASK 2, and it is done. `docs/observability.md` does not apply because the change adds no logging.
- Success Criterion 3 (a dogfood `/bkit-plan` run) is the plan's advisory `Manual Verification` step for the owner, and it gates nothing.
- Not supplied with this attempt: test-first audit reports, decision records (`build-decision-*.md`) and gap-remediation logs (`build-plan-gaps-remediate-*-log.md`). The decision and remediation globs matched no files. Step 8 therefore had nothing to decide.
- These uncommitted working-tree changes belong to the orchestrator and were left untouched: `docs/plans/202612/1178-plans-carry-issue-plan.md` (the tick on TASK 3) and `status.jsonl`.

## Identified Gaps Log

None
