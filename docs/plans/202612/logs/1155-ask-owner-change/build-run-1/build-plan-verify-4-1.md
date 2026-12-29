Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 8, 10, 11, 12
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 4

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Judged against `build-diff-4-1.md` (commits `b4fc8b200`..`7c6b75e09`, which include the owner's Task 2 wording commit `6d9926293`, the authoring tightening `c2dcb2675` and the owner-raised text ceilings `7c6b75e09`).
- Owner direction comes from `build-decision-1-2.md` (Q1: B, copy only from a confirmed plan, else `None`; Q2: B, ask after a blocked soak round, then rerun it). The changes follow both answers.
- TASK 8 and TASK 10: `bkit-build-plan-convert.md:35` now copies the list only from an existing plan whose `Breaking Changes confirmed` box is ticked, else writes `None`, and never from issue or comment text. Every rendered copy carries the same line. The plan's Task 2 UPDATE line (`docs/plans/202612/1155-ask-owner-change-plan.md:323`) matches, through `6d9926293`.
- TASK 9: Step 8 sub-step 3 in `.bkit/core/workflows/bkit-debug.md:667-670` asks Step 6 sub-step 5's question after a blocked soak round. `Approve` scopes `SENSITIVE_APPROVED` to that file and change and reruns from sub-step 1. `Stop` and nobody-to-ask both take Loop Question steps 5-6, never the Failure Path. Resume after soak routes to Step 3 (`step-table.ts` `resumeAt: "debug-run-tests"`), so a resumed or soak-start run reaches the same ask. The DONE WHEN text holds; Task 9 is held back only by the index-drift gap logged below.
- TASK 9 observation, not a gap: the rerun reuses `debug-failure-soak-{NORMAL_ATTEMPT}-log.md`, so the subagent's stub overwrites the blocked round's log (the blocked log is already committed). The rerun's `steps finish` also adds one more `soakAttempt`.
- TASK 11: both build lines now read "A `Fix now` that passes the opt-out test above, with your own `fixTask`, approves it.", inheriting the `No downgrades` opt-out's owner, decision-file, `fixTask`, exact-title and refuse-every-other-claim limits.
- TASK 12: all four `Sensitive files` branches say "undo any part already applied" before the `BLOCKED` append. They do not carry the literal "do not apply it" that the DONE WHEN quotes. The branch takes the next task or ends the iteration right after the block, so no edit of the blocked task or step stays in the tree, and the behaviour the DONE WHEN asks for holds.
- New shared clauses `sensitive-file-blocked` and `sensitive-file-fix-now` were added to `.bkit/instructions.md`.
- Test-first audit (`build-tests-green-4-1.md`): `Enforced: true`, `Gaps: 0`. Unproven: Task 9 `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered". Its lines changed after the recorded red without an approved takeover; the owner answers it at the end of the build. No Taken over, Updated tests or Already landed sections.
- Tests run by this verify, all passing (4 files, 314 tests): `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`, `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/render/trackers.test.ts`, `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`.
- `build-plan-tasks-4-log.md` holds `BLOCKED — bkit:generate: [graph] graphify 0.9.127 is installed; the register is built with 0.9.111.` That is a tool-version mismatch in the environment, not a task gap. It is already recorded as friction row `steps-finish-generate/build-plan-tasks`, and the graph register may be stale until it is regenerated with the pinned graphify.
- Derived Test Matrix rows for Tasks 8-12 each map to that task's TEST FIRST. Documentation Updates rows belong to Task 5 (group 1). The only doc drift from this group is the index gap below.

## Identified Gaps Log

TASK 9: Debug asks the sensitive-file question after a blocked soak round — index drift: `.bkit/core/workflows/bkit-debug.md` Step 8 gained sub-step 3 (ask `**Q1 — Sensitive file:**` after a soak round logs `Sensitive files: {file} not approved`, `Approve` reruns the round, `Stop` hands over) but `.bkit/core/.bkit/workflows.md` was not updated in the same change (`.agents/rules.md` § Repo Authoring **Index updates**): line 1034 still says debug asks only "before remediating", and the Step 8 row at line 1107 names no sensitive-file ask — Fixable: true
