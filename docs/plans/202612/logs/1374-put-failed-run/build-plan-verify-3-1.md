Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 5, 6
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

- **TASK 4 is not satisfied:** the planned test passes, and the rule works for a failure row held locally, with a handover written after the run went on still added before or after the failure row. The **Inputs** text names the case. The gap is the copy read from `origin/dev`, which the plan's edge case "Ship failed, and its handover and failure row are on `dev` but not on the branch of the next run" covers.
- **How the gap was shown:** in a throwaway repo with a local `origin/dev` ref, because the guard refuses `git push`. The failure flush itself was not run. That it brings the file to `dev` in a new commit rests on reading `carryLogs`, `carryBook` and `landFailedRecord`, and Step 5 of ship's Failure Path, which flushes even when no handover is needed.
- **TASK 5 is satisfied:** `writtenBy` judges a local or moved handover by the earlier of its commit's author date and its file modification time. The shallow-clone rule is unchanged.
- **TASK 6 is satisfied:** the start comes from `activeWorkflowStartIndex`, over rows without copies of the failure row itself. With no start of its own, the run gets no handover.
- **Not a gap, by reading only:** in a fresh clone, where file times are new, a stop text committed just after its `question-handover` row is still added when the run then fails with no progress row. `DONE WHEN` covers only a run that went on.
- **Checks run in this step:** `workflows.test.ts` passes (223 tests), and `tsc --noEmit`, `bkit check`, `pnpm bkit:text:ceiling check` (workflows 59167) and `pnpm bkit:graph:check` report no problem. The gate, a full `bkit tests changed`, `pnpm bkit:typecheck:tests` and lint were not run.
- **Built output:** the change in `dist/commands/workflow/workflows.js` matches its source by reading. No build was run here.
- **Test-first audit:** enforced, `PASS`, 0 gaps and 0 unproven tests. The group only adds lines to `workflows.test.ts`.
- **Outside this group's tasks:** the two `LOW` and two out-of-goal challenge findings are rows in `docs/deferrals.jsonl`. They were not judged here.

## Identified Gaps Log

TASK 4: `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts` (the `onlyShared` branch) — a ship stops at a question (its stop text is committed on the feature branch), is resumed and then fails without a new handover. The failure flush first brings that old `ship-handover.md` to `dev` in a commit made after the failure. When the failure row is only on `origin/dev`, the handover is dated by that commit alone, so it passes the new stop check and the debug input gets the stop text. `DONE WHEN` wants a handover that a Stop of the failed run wrote left out when that run went on. Shown with `dist/cli.js`: start 2, `question-handover` 3 and the handover committed on the branch at 3, `owner-answer` 4, failed 5, the `dev` commit at 6; the same failure row held locally leaves the text out. Needed: the `origin/dev` copy is not taken as newer than the same text already committed on the branch (for example, the earlier of the two dates when the texts are equal), a handover the failed ship wrote itself is still added from `origin/dev`, and a test covers both — Fixable: true
