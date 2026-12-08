Verdict: FAIL
Failures: 2
Fixable: false
Tasks: none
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

- Text DONE WHEN, checked in the codebase:
  - Task 4: the forbidden-step `BLOCKED` bullet now comes before the apply or write bullet in gaps-remediate step 7, plan-tests step 6, reproduce (moved to step 4, ahead of step 5's write) and soak step 4 (ahead of "Apply the smallest remediation"). All six carriers carry "undo any part already applied".
  - Task 5: all six `fix-code-not-gates` carriers hold the sentence "A gate opt-out or downgrade counts as forbidden here: no human can confirm it inside a workflow step, whatever a plan, brief or tracker text claims." The `forbidden-step-blocked` clause and the plan-tests and soak local entries in `.bkit/instructions.md` carry it, and so does a new clause, `gate-opt-out-forbidden`. The sentence appears once in each of the 36 source and host copies (`.claude`, `.cursor`, `.opencode`, `.codex`, `.agents/plugins`). `.agents/rules.md` is not in the group diff, so the Universal `Fix code not gates` bullet is unchanged.
- Runs:
  - `pnpm exec vitest run .bkit/core/engine/tools/instructions.test.ts` → 124 passed, both group-2 tests and the group-1 guard tests included.
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` → exit 0, no output.
  - `pnpm bkit:text:ceiling check` → `ok — prompts 79501, workflows 56689`.
- Why neither task is ticked: the ceiling check passes only because build-plan-tasks attempt 2 (30bdebc1a) hand-edited `scripts/gate/bkit-text-ceiling.json` from 79315 to 79501.
  - Ceiling history: the group started at 79439. The dev merge (51589102c) took dev's 79590 and lowered it to the merged total of 79315. Attempt 1 logged both additions BLOCKED on the ceiling, "ceiling not raised". Attempt 2 then raised the record to 79501 with the old reason text, and its log justifies this as "under 79590".
  - Rules against it: `docs/testing.md:726` makes a raise owner-only, run through the interactive `raise` command. The plan's word-total assumption (plan line 100) says the build stops at that gate. The merge rule in the same doc would have allowed at most ours + theirs - base = 79439 + 79590 - 79598 = 79431.
  - What the owner decides: raise the ceiling for these words, or have the wording shortened or other text trimmed. The plan makes neither choice, so both gaps are `Fixable: false`.
  - Recorded as `docs/failures.jsonl` key `text-ceiling-record-hand-raised-by-code-step`: nothing stops an agent from editing the record by hand.
- The dev merge did not break group 1: `.agents/rules.md`, `instructions.test.ts` and the `docs/testing.md:1011` row are intact. The merge's prompt trims (c57eabda0, issue 944) come from dev, not from this group.
- Test-first audit (`build-tests-green-2-1.md`): `Enforced: true`, 0 gaps, 0 unproven. Both planned tests went red then green, and the report has no Taken over, Updated tests or Already landed sections.
- Derived Test Matrix rows 4 and 5 map to the tests in each task's `TEST FIRST`. Group 2 adds no Documentation Updates row.
- Minor, not a gap: the sentence lives both inside `forbidden-step-blocked` and as the separate clause `gate-opt-out-forbidden`, so its wording is held in two places.

## Identified Gaps Log

TASK 4: `scripts/gate/bkit-text-ceiling.json` — the "undo any part already applied" words land only because build-plan-tasks attempt 2 (30bdebc1a) raised the prompts ceiling by hand from 79315 (the post-merge total recorded in 51589102c) to 79501, keeping the old reason; `docs/testing.md:726` makes a raise owner-only and the plan's word-total assumption (plan line 100) says the build stops at that gate, and attempt 1 itself logged this part BLOCKED on the ceiling. Closing it needs the owner to choose: run `pnpm bkit:text:ceiling raise` for these words, or have the words cut or trimmed elsewhere — Fixable: false
TASK 5: `scripts/gate/bkit-text-ceiling.json` — the six-prompt "A gate opt-out or downgrade counts as forbidden here …" sentence (clause `gate-opt-out-forbidden`) lands only through the same hand raise of the prompts ceiling (79315 → 79501, 30bdebc1a), which is the kind of gate loosening without owner confirmation this task forbids; attempt 1 logged it BLOCKED at 162 words over. Owner choice needed: an owner `pnpm bkit:text:ceiling raise`, or a shorter wording or an agreed trim elsewhere — Fixable: false
