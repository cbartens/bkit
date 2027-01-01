Verdict: PASS
Failures: 0
Fixable: false
Tasks: 4, 5, 6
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

- `build-plan-verify-3-1.md`: `CONCERNS`, one gap. TASK 4: the copy of a stop's text on `origin/dev` passed the stop check. Fixed in `build-plan-gaps-remediate-3-1-log.md`.
- `build-plan-verify-3-2.md`: `CONCERNS`, one gap. TASK 5: a shallow cut on another ref made a known handover date unknown. Fixed in `build-plan-gaps-remediate-3-2-log.md`.

## Notes

- **TASK 4 is satisfied:** a stop's text is left out when the run went on, with the failure row held locally or only on `origin/dev`, and after a second stop. A handover written after the run went on is still added. The **Inputs** text names the case, and the installed copy holds the same line.
- **TASK 5 is satisfied, and the gap of attempt 2 is closed:** a full branch with a depth-1 `origin/dev` now gets its current handover. An earlier run's text stays left out in that same setup, when it was committed during the failed run, and when it was copied to `dev` late. A handover whose own commit is the cut is still left out with the log line, and the three shallow-clone tests of TASK 3 are unchanged.
- **TASK 6 is satisfied:** the start comes from `activeWorkflowStartIndex`. A finished run's start is not borrowed, and a copy of the same failure row on `origin/dev` does not count as an earlier finish.
- **How this was shown:** 14 cases run with `dist/cli.js` in throwaway repos, all as expected. `origin/dev` was a local ref or a shallow clone; no real failure flush was run.
- **Corrected test:** `a shallow clone takes a handover whose text another ref holds at a cut` replaces a test that attempt 1's fix added with the opposite expectation. It is not a planned test, and attempt 2's report asked for the correction. Across the group, no line of `workflows.test.ts` that existed before it was removed.
- **Known limits, not gaps:** when no ref holds an earlier commit of the text and no equal copy is on disk, the `dev` commit's date is the only date. A handover byte for byte the same as an earlier run's is left out. By reading only: in a fresh clone, a stop's text committed after its `question-handover` row is still added when the run then fails with no progress row.
- **Checks run in this step:** `workflows.test.ts` passes (231 tests). `tsc --noEmit`, `node dist/cli.js check`, `pnpm bkit:text:ceiling check` (workflows 59167) and `pnpm bkit:graph:check` exit 0. The gate, a full `bkit tests changed`, `pnpm bkit:typecheck:tests` and lint were not run here.
- **Built output:** the change in `dist/commands/workflow/workflows.js` matches its source by reading. No build was run here.
- **Test-first audit:** enforced, `PASS`, 0 gaps and 0 unproven tests.
- **Outside this group's tasks:** the four challenge findings in `docs/deferrals.jsonl` (two `LOW`, two out-of-goal) were not judged here.

## Identified Gaps Log

None

