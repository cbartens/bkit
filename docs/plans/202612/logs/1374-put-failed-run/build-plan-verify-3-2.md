Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 4, 6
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

- `build-plan-verify-3-1.md`: `CONCERNS`, one gap. TASK 4: the copy of a stop's text on `origin/dev` passed the stop check.
- `build-plan-gaps-remediate-3-1-log.md`: that gap fixed with the new lookup `textFirstCommitted`.

## Notes

- **TASK 4 is satisfied, and the earlier gap is closed:** reproduced with `dist/cli.js` in throwaway repos. A stop's text is left out when the failure row is only on `origin/dev` (with and without the file on disk) and when the row is held locally. A handover written after the run went on is still added in both cases. The **Inputs** text names the case.
- **TASK 5 is not satisfied:** its planned test passes, and an earlier run's handover is left out as asked. The gap is the shallow-clone rule, which the fix for the earlier gap changed. The handover is lost with a log line, not silently.
- **TASK 6 is satisfied:** the start comes from `activeWorkflowStartIndex`, over rows without copies of the failure row. With no start of its own, the run gets no handover.
- **Known limits, not gaps:** when no ref holds an earlier commit of the text and no equal copy is on disk, the `dev` commit's date is the only date. A handover that is byte for byte the same as an earlier run's is left out. In a fresh clone, a stop's text committed after its `question-handover` row is still added when the run then fails with no progress row; this was found by reading only, and `DONE WHEN` covers only a run that went on.
- **Checks run in this step:** `workflows.test.ts` passes (229 tests). `tsc --noEmit` and `node dist/cli.js check` exit 0. `pnpm bkit:text:ceiling check` (workflows 59167, record unchanged) and `pnpm bkit:graph:check` report no problem. The gate, a full `bkit tests changed`, `pnpm bkit:typecheck:tests` and lint were not run.
- **Built output:** the change in `dist/commands/workflow/workflows.js` matches its source by reading. No build was run here.
- **Test-first audit:** enforced, `PASS`, 0 gaps and 0 unproven tests. The group removes no line from `workflows.test.ts`.
- **Outside this group's tasks:** the four challenge findings in `docs/deferrals.jsonl` (two `LOW`, two out-of-goal) were not judged here.

## Identified Gaps Log

TASK 5: `textFirstCommitted` in `.bkit/core/engine/commands/workflow/workflows.ts` (used by `failedRunHandover`) — `DONE WHEN` wants the shallow-clone rule to stay as it is, but a current handover whose own commit is fully known is now left out when any other ref holds the same text at a shallow cut. Shown with `dist/cli.js`: ship started 2, handover committed on the branch at 4, failed 5 (row held locally), copied to `dev` at 6; the branch has its full history and `origin/dev` was fetched with `--depth=1`. The input has no handover and the log asks for `git fetch --unshallow`. A full clone adds it, and so do the builds at `f7f66d83d` (before this group) and `6e9d50de9` (attempt 1). TASK 3 leaves a handover out only when the commit Git names for it is a cut. Needed: a cut found only by the lookup over all refs does not make a known date unknown (its author date can still count as a time by which the text existed, so an earlier run's text stays left out); the three existing shallow-clone tests stay as they are; the test `a shallow clone leaves out a handover whose text another ref holds at a cut`, which expects the present result, is corrected to match the full clone; and a test covers a full branch with a depth-1 `origin/dev` — Fixable: true
