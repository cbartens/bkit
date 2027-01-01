Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

5 of 5 groups in the plan (tasks 1 to 14).

## Integration Gaps

0. The rules of group 5 agree with those of groups 1 to 4 in the code, the plan's edge cases, the tests and both copies of the **Inputs** text:

- **A failed run without a start row (TASK 12):** only a `failure-handover` row after its failure row and before the workflow's next start counts. An earlier run's row is still left out (TASK 6), and a run with a start row keeps the rule of TASK 8. The rules for a later stop, the copy in `build-run-{n}/`, the copy on `origin/dev`, a link and the fixed line apply to it unchanged.
- **Hidden untracked files (TASK 13):** `recordFailureHandover` still gives a committed or already named text no row (TASK 7).
- **The heading's time (TASK 14):** a row that bkit wrote gives the same heading as in group 4.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` and `build-plan-verify-holistic-1-2.md` (both `PASS`): groups 1 and 2 only.
- `build-plan-verify-holistic-1-3.md` (`CONCERNS`, 1 gap): no packed run on the final `dist/`. That gap stays closed, see TASKS 2, 3 and 11 below.
- `build-plan-verify-holistic-1-4.md` (`PASS`): groups 1 to 4 with the directed fix. Group 5 came afterwards from the second challenge round.
- Group reports: the latest of each group is `PASS` (`build-plan-verify-1-3.md`, `build-plan-verify-2-1.md`, `build-plan-verify-3-3.md`, `build-plan-verify-4-1.md`, `build-plan-verify-5-1.md`).

## Notes

- **TASKS 1, 7, 8, 9 and 10 are satisfied:** outside its own three rules, group 5 changed nothing in the code they describe. The new sentence is in the five workflow sources and their snapshots and installed copies, and a text search finds the old wording in no tracked file outside `docs/plans/`. The deleted functions and removed tests are named nowhere in `.bkit/core/` or `dist/`.
- **TASKS 2, 3 and 11 are satisfied:** `build-plan-tasks-5-log.md` records a packed run from 432e1b7a7. The SHA-256 it names for `dist/commands/workflow/workflows.js` (`7b35e46c…`) is the one of the committed file, and `dist/` has not changed since. The packed run was not repeated here, because this step may not pack or install. The shallow-clone rule of TASK 3 is gone on purpose (Q80 B).
- **TASKS 4, 5 and 6 are satisfied under the rules that replaced theirs:** a stop's text and an earlier run's text add no handover.
- **Old wording in TASK 6:** its `DONE WHEN` still says "with no such row, no handover is added". TASK 12 and the plan's edge case narrow that to a handover the run did not record itself, and the code follows them. The planned test of TASK 6 still passes unchanged. No gap. Proposal: add one line to group 5 that says TASK 12 replaces that part of TASK 6.
- **TASKS 12, 13 and 14 are satisfied:** the code, its comment, the tests and `dist/` state the same rules.
- **Inputs text:** the installed `.bkit/workflows.md` differs from its source only in the managed-marker line. The text does not mention the log line for a row with no readable time. TASK 14 does not ask for it, and the plan's edge case and the code comment name it.
- **Cases run with `dist/cli.js` in throwaway repos:** seven groups of cases with real `locks acquire`, `start`, `fail`, `handover` and `input` calls and `status.showUntrackedFiles=no`. They cover a first build and a rerun that fail before their start row, the move to `build-run-1/` and `build-run-2/` after that, a later stop with and without a handover, a link, a copy only on `origin/dev`, a committed old text, and an unreadable time. `origin/dev` was a local ref. All gave the planned result.
- **Known limit, not a gap:** when the feature has no `status.jsonl` at all, a run that fails before its start row gets no `workflow-failed` row and no `failure-handover` row, so the next input holds no handover. `workflows fail` logs that it wrote no row; `workflows input` logs nothing. TASK 7 writes the row only "when that log exists", and TASK 12 covers a handover that the run recorded. No row in `docs/deferrals.jsonl` names this case. Proposal: add one.
- **Checks run in this step:** `workflows.test.ts` passes (233 tests), and `instructions.test.ts`, `trackers.test.ts` and `time-split.test.ts` pass (270 tests). `tsc --noEmit` and `tsc -p tsconfig.test.json --noEmit` exit 0. `node dist/cli.js check` exits 0. `pnpm bkit:text:ceiling check` is ok (workflows 59123), and `pnpm bkit:graph:check` matches a rebuild. `pnpm bkit:lint:prose` has 0 errors and 3 warnings. The gate, a full `bkit tests changed` and code lint were not run, and no build was run.
- **Built output:** group 5's change in `dist/commands/workflow/workflows.js` matches its source by reading. Only `branches.js`, `time-split.js` and `workflows.js` differ from `dev`, and the branch holds all of the local `dev` (128e26710).
- **Test-first audits:** the report of group 5 is enforced, `PASS`, 0 gaps and 0 unproven tests. `Taken over` lists `the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one`, taken by TASK 12 from TASK 8. Only its `unstarted` case changed, as TASK 12 orders. The audits of groups 1 to 4 were judged in attempt 4 and were not read again here.
- **Word limit:** the `workflows` ceiling is 59123, 20 above `dev`, with a changed `reason` that names the owner decisions. This is the raise accepted in `build-decision-1-1.md` (Q1). Group 5 did not change the record.
- **Sensitive files:** group 5 changed no workflow source or installed command copy. The earlier changes are the ones accepted in `build-decision-1-1.md`.
- **Deferral rows:** seven findings of this build stay `OPEN`: six `LOW`, and one `MEDIUM` for the owner to decide in #1375 (`1374-build-rerun-handover-has-no-reader`). The case that attempt 4 proposed to add is now in `1374-stop-text-rewritten-in-one-pause-gets-a-failure-row`.

## Identified Gaps Log

None

