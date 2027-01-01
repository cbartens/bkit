Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 of 4 groups in the plan (tasks 1 to 11).

## Integration Gaps

0. The row that TASK 7 writes is the one TASK 8 reads, in the checkout, on `origin/dev` and for a build that was started again (group 1's moved copy). The start rule of group 3 still decides which run a row belongs to. The link check and the fixed warning line apply to the text that TASK 8 selects.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` and `build-plan-verify-holistic-1-2.md` (both `PASS`): groups 1 and 2 only.
- `build-plan-verify-holistic-1-3.md` (`CONCERNS`, 1 gap): no packed run on the final `dist/`. That gap is closed, see TASKS 2, 3 and 11 below.
- Group reports: the latest of each group is `PASS` (`build-plan-verify-1-3.md`, `build-plan-verify-2-1.md`, `build-plan-verify-3-3.md`, `build-plan-verify-4-1.md`).

## Notes

- **TASK 1 is satisfied:** the input file holds the failed run's handover after the audit reports and before the grill text. The new sentence is in all 35 files that carry it (five sources, five snapshots, 25 installed copies) and in `.bkit/instructions.md`. A text search finds the old wording in no tracked file outside `docs/plans/`.
- **TASKS 2, 3 and 11 are satisfied:** `build-plan-tasks-4-log.md` records a packed run from 952ba3ef1, the last commit that changed `dist/`. The SHA-256 it names for `dist/commands/workflow/workflows.js` (`efe85746…`) is the one of the committed file. The packed run was not repeated here, because this step may not pack or install. The shallow-clone rule of TASK 3 is gone on purpose (Q80 B), and the `DONE WHEN` of TASK 8 replaces its own.
- **TASKS 4, 5 and 6 are satisfied under the rule of TASK 8:** a stop's text, an earlier run's text and a run without its own start row add no handover.
- **TASKS 7, 9 and 10 are satisfied:** the row, the `blob` field, the link check and the fixed line are in the code, the tests and the documents.
- **TASK 8 is satisfied, with the directed fix:** a later stop without a handover, or with the same `blob`, no longer hides the failed run's handover. One with another `blob`, or without a `blob`, still does. The code, its comment, the **Inputs** text, the plan and `dist/` state the same rule. The five deleted functions and the nine removed tests are named nowhere in `.bkit/` or `dist/`.
- **The directed fix's test:** `the next input keeps the failed run's handover after a later stop that wrote none` passes. `build-tests-green-4-1.md` was written before this test and does not list it. Its failure on the old code rests on `build-directed-fix-later-stop-log.md`. That fix removed no line from `workflows.test.ts`.
- **Known limit that the directed fix opens, not a gap:** a workflow other than build fails with a handover and runs again. Its first stop leaves the old file in place, so the stop's row names the same `blob`. When the file is then rewritten in the same pause, no new row is written, and the next input shows the stop's text as the failed run's handover. Shown with `dist/cli.js` for plan. Before the fix this handover was left out. TASK 8 asks for this result: a row with the same `blob` does not count, and the file is not compared with the row. By reading the ship workflow, it needs a first stop whose handover helper left no new file, and a headless re-stop at the same question skips that helper. The edge-case row "A later run of the same workflow stopped and rewrote the file" does not name the exception. `docs/deferrals.jsonl` holds a related `LOW` row (`1374-stop-text-rewritten-in-one-pause-gets-a-failure-row`), but not this case. Proposal: add it there.
- **Cases run with `dist/cli.js` in throwaway repos:** nine, with real `start`, `fail`, `handover` and `input` calls and no `origin/dev`. They cover a failed build, a build started again, a later stop without a handover and with another text, a plan stop with the same text, a second failed plan without a handover, debug after debug and a link out of the checkout. All gave the planned result; the rewritten stop text is the limit above.
- **After the merge of `dev` (d76cae946):** the branch holds all of the local `dev` (128e26710). `failure-handover` is still in `MARK_ROWS`, and the merged owner-wait change does not touch the new code.
- **Checks run in this step:** `workflows.test.ts` passes (230 tests), and `instructions.test.ts`, `trackers.test.ts` and `time-split.test.ts` pass (270 tests). `tsc --noEmit` and `tsc -p tsconfig.test.json --noEmit` exit 0. `node dist/cli.js check` reports 0 writes. `pnpm bkit:text:ceiling check` is ok (workflows 59123), and `pnpm bkit:graph:check` matches a rebuild. `pnpm bkit:lint:prose` has 0 errors and 3 warnings. The gate, a full `bkit tests changed` and code lint were not run, and no build was run.
- **Built output:** the change in `dist/` matches its source by reading. Only `branches.js`, `time-split.js` and `workflows.js` differ from `dev`.
- **Word limit:** the `workflows` ceiling rises from `dev`'s 59103 to 59123 with a changed `reason`, which names the owner decisions behind the 20 words. This is the raise accepted in `build-decision-1-1.md`, so no gap.
- **Sensitive files:** the five workflow sentences and their installed copies match the list accepted in `build-decision-1-1.md`. Each file changes one line.
- **Deferral rows:** the three rows the plan wanted removed after group 4 are gone. Five rows of this build stay `OPEN`: four `LOW`, and one `MEDIUM` for the owner to decide in #1375 (`1374-build-rerun-handover-has-no-reader`). Until then, a build that runs again with a current plan holds the handover in its input file, but no helper reads it.
- **Knowledge rows:** `shallow-clone-dates-every-file-by-the-cut-commit` and `last-commit-date-is-not-when-a-files-text-was-written` describe facts about Git, but point to `workflows.ts`, which no longer dates a handover that way.

## Identified Gaps Log

None
