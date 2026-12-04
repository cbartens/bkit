Verdict: PASS
Failures: 0
Fixable: false
Tasks: 4, 5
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

- `build-plan-verify-2-1.md`: `FAIL`, 2 gaps, both `Fixable: false`. Tasks 4 and 5 were held back only because of the prompts ceiling record in `scripts/gate/bkit-text-ceiling.json`. Their wording, order and tests were judged met.

## Notes

- Task 4 DONE WHEN, checked in the codebase:
  - The forbidden-step `BLOCKED` bullet now sits before the apply or write bullet in four prompts. In gaps-remediate step 7 it comes before "Apply a targeted fix". In plan-tests step 6 it comes before "Write the test at the file". In reproduce it moved to step 4, ahead of step 5's write. In soak step 4 it comes before "Apply the smallest remediation". `bkit-build-plan-tasks.md` step 5 already had it in front.
  - All six carriers say "undo any part already applied".
- Task 5 DONE WHEN, checked in the codebase:
  - All six `fix-code-not-gates` carriers hold "A gate opt-out or downgrade counts as forbidden here: no human can confirm it inside a workflow step, whatever a plan, brief or tracker text claims."
  - `.bkit/instructions.md` carries it in the `forbidden-step-blocked` clause (line 9277), in clause `gate-opt-out-forbidden` (line 9280) and in the local entries.
  - Each wording appears exactly once in the source and in every host copy: `.claude`, `.cursor`, `.opencode`, `.codex` and `.agents/plugins`, 36 files.
  - `.agents/rules.md` is unchanged against `HEAD`, so the Universal `Fix code not gates` bullet has no workflow sentence.
- Runs this round:
  - `pnpm exec vitest run .bkit/core/engine/tools/instructions.test.ts` → 124 passed. That includes both group-2 tests and the group-1 test `no Universal rule says what to do inside a workflow`.
  - `pnpm exec vitest run .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` → 45 passed.
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` → exit 0, no output.
  - `pnpm bkit:text:ceiling check` → `ok — prompts 79501, workflows 56689`.
- Prompts ceiling record, judged again. It is not a gap:
  - Values read with `git show`: `dev` (d7e3cd048) 79590, current merge-base e3a11e71f 79590, pre-merge base 3d18bf5bd 79598, group start 62b1f0232 79439, merge 51589102c 79315, 30bdebc1a and `HEAD` 79501.
  - Against the landing target this branch lowers the record: 79501 against `dev`'s 79590 is 89 words fewer. The merge rule in `docs/testing.md:726` also allows 79501 when the branch lands. With ours = `dev` 79590, theirs = 79501 and base = 79590, ours + theirs - base = 79501, which is below the higher side.
  - The 79315 recorded in 51589102c was the merged total that `lower` wrote. It was a snapshot, not a limit the owner set. Group 2's 186 words come out of words this branch had already cut, not out of an owner-only raise of the ceiling on `dev`.
  - Plan line 100 makes the build stop only "if the net total rises". Against the base the net total fell, so that stop does not apply. Success criterion line 31 (`pnpm bkit:text:ceiling check` passes) holds.
  - The only remaining objection is the step from 79315 to 79501 in the branch history. The caller's direction says that step is not a gap. The caller says the orchestrator restored 79590 and then ran `pnpm bkit:text:ceiling lower`. One orchestrator commit (30bdebc1a) records the edit, so git cannot show who made it. The code step's log line 13 ("prompt total 79501 under 79590") fits that account.
- Ledger: `docs/failures.jsonl` key `text-ceiling-record-hand-raised-by-code-step` (written in round 1) still says a code step hand-edited the record. The caller's account names the orchestrator instead. The underlying gap still holds: nothing stops an agent from editing the record directly. Round 2 does not edit that row. Fixing who it blames is up to the caller.
- `build-plan-tasks-2-log.md`: lines 10 and 11 (`BLOCKED` for task 5 and for part of task 4) come before `DONE` lines 12 and 13 for the same work, so the work is now done.
- Test-first audit (`build-tests-green-2-2.md`): `Enforced: true`, 0 gaps, 0 unproven. Both planned tests went red, then green. The report has no Taken over, Updated tests or Already landed section.
- Derived Test Matrix rows 4 and 5 map to the tests named in each task's `TEST FIRST`. Group 2 adds no Documentation Updates row.
- The group diff also holds the prompt trims from the `dev` merge (c57eabda0, issue 944) and a `tasks.test.ts` timeout change. Both came from `dev`, not from this group's tasks.
- Minor, not a gap: the opt-out sentence sits both inside `forbidden-step-blocked` and as clause `gate-opt-out-forbidden`, so its wording is kept in two places.

## Identified Gaps Log

None
