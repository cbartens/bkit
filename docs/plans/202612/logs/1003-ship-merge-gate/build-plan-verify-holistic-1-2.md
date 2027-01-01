Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3

## Integration Gaps

0. The groups work together, and with what `dev` brought in:

- **Engine and workflow:** Every `next` value that `runs gate`, `runs revalidate` and `prs merge --ship-retry` can print has an arm in Step 9 or Step 10 of `bkit-ship.md`. A missing `next` goes to the **Failure Path**.
- **Shared count:** All three commands count through `routeShipMergeAttempt`. The **Merge Question** raises the same limit through `counters grant`.
- **Group 3 on groups 1 and 2:** The Task 7 line matches what `prs.ts` prints. A merged PR's result has `next`, `verdict` and `failures` but no `mergeRounds`, `mergeMax` or `mergeAsk`, so it reaches Step 11.
- **#849 on this branch:** Ship has 11 steps, and `MERGE_NEXT` = merged → Step 11 now means Close Workflow, as `state` = MERGED → Step 11 does on `dev`. No text about the removed "Update Local Dev" step is left in the source, `docs/*.md` or the ship copies.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: `PASS` on `bf7de7032`, for groups 1 and 2.
- Group reports: `build-plan-verify-1-1.md` (`CONCERNS`, 3 gaps), `build-plan-verify-2-1.md` (`PASS`) and `build-plan-verify-3-1.md` (`PASS`). Task 6 closed the two test gaps from group 1. The third is the full gate, which runs at Step 12.

## Notes

- **Summary:** All seven tasks are in place on `1e5bf000d`. The three merges of `dev` kept both sides, and every route still matches the issue comment "Spec corrections before the build".
- **Owner question still open, needed before landing:** Q9 on issue #1003 (https://github.com/cbartens/bkit/issues/1003#issuecomment-8244473101) asks whether the plan may have a seventh task. The decision `1003-sixth-task-approved` says that anything beyond six tasks is a new question for the owner. I found no answer in the issue's comments or in `docs/decisions.jsonl`. This is not a code gap: Task 7 is built, and its edit is in Step 10 of `bkit-ship.md`, which the owner's `Accept` in `build-decision-1-2.md` lists. I did not decide the question. Answer C would take Task 7 out again.
- **Merges of `dev` (`4be836043`, `bd155e96f`, `1e5bf000d`):**
  - For 22 files, I compared the changed lines of each side before and after each merge. They are the engine sources, their tests, the workflow, the docs, the snapshot and `dist/`. The only differences are the generated symbol counts in `DETAILS.md` and `docs/capabilities.md`.
  - `runs.ts` and `dist/commands/workflow/runs.js` conflicted only on the import lines. Both imports are kept: `shipMergeRoute` and `syncLocalDev`.
  - `docs/testing.md` keeps both sides: the printed-route text in the `runs.test.ts` and `prs.test.ts` rows, #849's 11 step keys, and its two new `local-dev` rows.
  - The second and third merges had no conflicts.
- **Exit codes and gate conditions:** Compared with `dev`, `runs.ts` and `prs.ts` only gain printed fields, help text and the `--file` flag. No exit code or gate condition changes.
- **Text ceiling:** `workflows` is 58851. That is `dev`'s 59100 less the 249 this branch saves. It is lowered, not raised, and the `reason` is `dev`'s own.
- **Planned tests:** All 17 planned test names exist, each in one file.
- **Tests I ran by file name on `1e5bf000d`, all passing:**
  - The files the plan names: `counters.test.ts` 132, `runs.test.ts` 239, `prs.test.ts` 124, `ship-invariants.test.ts` 84, `ci-dispatch-gate-alignment.test.ts` 38, `counter-prose-audit.test.ts` 84, `owner-wait-rows.test.ts` 29, `render/trackers.test.ts` 110, `tools/instructions.test.ts` 154 and `tools/cli-doc.test.ts` 7.
  - Files that check the merge with #849: `workflow-shape.test.ts` 450, `local-dev-reachability.test.ts` 2, `conventions.test.ts` 17, `status-holes.test.ts` 86, `step-table.test.ts` 62, `question-option-format.test.ts` 75, `dogfood-noop.test.ts` 2 and `local-gate-audit.test.ts` 54, with 3 skipped. This branch does not change that last file.
- **Checks I ran:** `bkit check` reports `0 write(s) would occur`. `bkit:text:ceiling check` passes. `bkit:lint:prose` reports 0 errors and 3 warnings. `typecheck` printed no errors, `format:check` passes, and the report-only run of `instructions.ts` lists nothing to change.
- **Step 10 condition lines:** 23, down from 34. No `counters route --name=MERGE_ATTEMPT` call is left in the source, `.bkit/instructions.md`, the snapshot or the five host copies.
- **`dist/`:** I read its diff against `dev`, and it matches the source changes. I did not rebuild it.
- **Challenge round 1:**
  - The medium workflow finding became Task 7.
  - The low finding (`runs gate --file` without `--record` leaves its own refusal out of the count) is an open row in `docs/deferrals.jsonl`. It is no gap: both ship calls pass `--record`, and no `DONE WHEN` names the other form.
  - For the medium finding about a name in `build-holistic-gate-1-1.md`, its 15 lines now read `a consumer checkout`. I found no other repository's path under `/Users/` in this run's `.md` logs. The row in `docs/deferrals.jsonl` still says `OPEN`.
- **Sensitive files:** The changes are within the owner's `Accept` in `build-decision-1-2.md`. The only branch edit to `owner-wait-rows.test.ts` is the one approved check. The manager's `Fix now` answers in `build-decision-1-3.md` ordered Task 6. The owner's answer "Q3 A" also asks for `owner-wait-rows.test.ts` to be named in the landing report.
- **Test-first audit:** No holistic audit report was supplied. The group 2 and group 3 reports record 0 gaps and 0 unproven tests, and list both Task 6 tests as taken over.
- **Not run here:** `pnpm bkit:gate:static-unit-integration`, which the orchestrator runs at Step 12.
- **Refused commands:** None. Creating this report showed the `[bkit GateGuard]` advisory for a new file, which allowed the write.

## Identified Gaps Log

None
