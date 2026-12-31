Verdict: PASS
Failures: 0
Fixable: false
Tasks: 15, 16
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

`Group 5`

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-5-1.md`: `CONCERNS`, three fixable gaps, all in Task 15. `build-plan-gaps-remediate-5-1-log.md` reports three fixes, and commit `3dd9126b1` holds them. All three are closed, as the notes below show.

## Notes

- **How Task 15 was checked:** a scratch script ran the built `dist/cli.js` in throwaway repositories: `workflows start`, `workflows input`, Steps 1 to 4 with `steps done` / `steps finish`, a converted plan that lost one criterion, then `workflows input` and `tests plan-check` again. The routing of Step 4 was read in `bkit-build.md`, not run by an agent.
  - **Same run:** the restart prints `converted: true`, and the check with `--input` refuses the plan (exit 1). Without `--input` the same plan passes (exit 0).
  - **Next run:** after `workflows fail`, `workflows handover` and a new `workflows start`, the text comes from `build-run-1/build-input-1.md`. The restart prints `converted: true`, and the check refuses the plan.
  - **Plan changed by a person and committed:** today's input, and no `converted` key. The planned test also covers the uncommitted change.
- **Gap 1 of attempt 1, newer comment:** closed. The restart prints `newerThanPlan: 1` and no `converted` key, so Step 4 goes to sub-step 2 and the converter gets the comment. The input keeps the earlier plan section, and the check with `--input` that follows that conversion compares against it. The task text says `converted: true` in this case too; leaving the key out follows the gap of attempt 1 and is stated in `workflows.md` and the command's help.
- **Gap 2, the plan's own `## Design — ` heading:** closed. The section under that heading stays in the input, and the lost criterion is refused.
- **Gap 3, plan converted from the issue alone:** closed. The input has no plan section, `converted: true` is printed, and the lost criterion is refused.
- **Known limit, no gap:** a session that dies after the converter wrote the plan but before `steps finish` commits it leaves no record of the conversion. The restart then treats the file as a person's change: today's input, no `converted` key, and in the replay the check passed. The task limits the comparison to what the last conversion is known to have written, and asks for today's input in every other case. The converter runs the compared check itself before it returns, so the window is small.
- **Task 16:** satisfied, and unchanged since attempt 1. An absolute path inside the checkout, a bats base name and a package-relative path print `continue`. A name that fits two tracked files and an absolute path outside the checkout print `fix`.
- **Tests run here:** `workflow-shape.test.ts` 451 of 451, `workflows.test.ts` 216 of 216 and `gate-rerun.integration.test.ts` 7 of 7 passed.
- **Test-first audit:** `Enforced: true`, 0 gaps, 0 unproven. It has no `Taken over`, `Updated tests` or `Already landed` section. The fix round added three tests and changed no planned test.
- **Protected edits:** authorised. The `decision-answer` rows for `build-decision-1-12.md` Q1 (`bkit-build.md`) and Q2 (`loops.ts`) are `Fix now`, `by: manager`, titled with those files. They were read directly in `status.jsonl`, not through `bkit decisions answers`.
- **Word limit:** `scripts/gate/bkit-text-ceiling.json` raises `workflows` from 59103 to 59111 with a changed `reason`. No gap. The ceiling check passes.
- **Code size:** 52 added lines in `workflows.ts` without comments, against "about 50".
- **Copies:** the Claude, Cursor and OpenCode copies and `.bkit/workflows.md` match their hashes in `.bkit/version`. The `dist/` changes were compared with the source by reading, not by a rebuild.
- **Not run:** the group gate, the full test suite, lint and type checks.

## Identified Gaps Log

None
