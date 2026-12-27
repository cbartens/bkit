Verdict: FAIL
Failures: 1
Fixable: false
Tasks: none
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

- Group 3 holds TASK 11 only. The `Deviations` section in `build-brief-3-3.md` names Tasks 7 and 9 (group 2) and does not change how TASK 11 is judged.
- TASK 11 `DONE WHEN`, clause by clause, against `build-diff-3-1.md` and the worktree:
  - Installer: `.bkit/core/prompts/bkit-build-install-skills.md` step 9 now maps every `TASK GROUP N` and excludes `bkit-*` and planning or orchestration skills. The eligibility rule (official publisher, or at least 1000 installs and 100 stars) and the 10-skill cap are unchanged. Met.
  - Writers: all three writer prompts and the shared clause in `.bkit/instructions.md` now say "Before any edit, read each open task's `Skills to read` file ...; never execute scripts a skill bundles", with at most one task-matched linked `.md` per skill folder. Met.
  - Holistic remediation now uses `§ Skills by Group` "for the gap's group" and skips "paths logged in this or earlier remediation rounds". Met.
  - Each writer's output block ends with a column-zero ``SKILL — read: `{path}` `` line. Met.
  - The Gate 6 split is in the source, in all five host mirrors, in `.agents/skills/bkit-build/SKILL.md` and in `__snapshots__/bkit-build.none.txt`. The catalogs are updated: `.bkit/core/.bkit/workflows.md` and its rendered copy changed. `.bkit/core/.bkit/prompts.md` did not change, but its rows 208-212 already describe the skill mapping and logging at summary level, so this is not counted as a gap. `docs/testing.md` is updated. Met.
  - `local-gate-audit.test.ts` has no change since the group started, and it passes. Met.
  - `pnpm bkit:text:ceiling check` exits 1: prompts are 65 words over (86107 > 86042) and workflows 13 words over (58577 > 58564). `scripts/gate/bkit-text-ceiling.json` has no change in the group diff, so the owner has not raised the ceiling. The plan allows only the owner's own `update` command and forbids trimming other text. Not met, and only an owner choice can close it, so `Fixable: false`. This matches what `build-plan-tasks-3-log.md` reports.
- Checks run in the worktree: `pnpm exec vitest run` on `hosts.test.ts`, `workflow-shape.test.ts`, `local-gate-audit.test.ts`, `instructions.test.ts` and `trackers.test.ts` (the snapshot test). Result: 5 files passed, 881 tests passed, 3 skipped. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exited 0 with no drift. `node dist/cli.js check` reported `0 write(s) would occur` and 0 blockers.
- The `docs/failures.jsonl` row `build-installs-skills-that-no-code-writing-agent-is-told-to-open` has a same-key `CLOSED` row appended (`updates: 3`). The affected tests pass, so the closure condition holds apart from the ceiling clause.
- Test-first audit `build-tests-green-3-1.md`: `Enforced: true`, `Gaps: 0`. It has no Taken over, Unproven, Updated tests or Already landed entries. Both `TEST FIRST` tests were red first and now pass. Both Derived Test Matrix rows for TASK 11 are named in its `TEST FIRST`.
- No decision record accepts the ceiling gap. `build-decision-1-1.md` accepts the plan. `build-decision-1-2.md` sends Q7 (closing the original failure) to TASK 11 as Fix now, and does not cover the ceiling.
- `build-plan-current.md` flags TASK 4 (group 1) only, so it does not affect this group.
- Minor wording issue, not a gap: `docs/testing.md` reads "... read logs, Separate Gate 6 installation and group mapping checks, ..." with a capital "S" in the middle of a sentence.
- Unrelated `status.jsonl` edits in other plan folders appear in `git status`. They belong to another agent and were not touched.

## Identified Gaps Log

TASK 11: `pnpm bkit:text:ceiling check` exits 1 (prompts 86107 > 86042, +65 words from the four build prompts; workflows 58577 > 58564, +13 words from bkit-build.md Gate 6), and `scripts/gate/bkit-text-ceiling.json` is unchanged in the group diff, so the DONE WHEN clause "exits 0" is unmet; closing it needs the owner's own `pnpm bkit:text:ceiling update --reason` raise, which nobody has made — Fixable: false
