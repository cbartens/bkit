Verdict: PASS
Failures: 0
Fixable: false
Tasks: 7, 8, 9, 10, 11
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

- **TASK 7 is satisfied:** `recordFailureHandover` writes one `failure-handover` row with the five fields before the push or the flush. A committed and unchanged handover gets no row, and neither does a text that the newest earlier row names, here or only on `origin/dev`. `MARK_ROWS` gains only the one line. Both documents describe the row and the `blob` field.
- **TASK 8 is satisfied:** `failedRunHandover` decides by the failed run's own row and reads no date but the rows' `at`. A text search finds the five deleted functions and the nine removed tests nowhere in `.bkit/core/`. `committedAt` lost its `ref`.
- **TASK 9 is satisfied:** a link, a dangling link and a file reached through a linked folder are left out with one log line and exit 0. A regular file is still added.
- **TASK 10 is satisfied:** the fixed line opens the section, the handover's text follows word for word and unfenced, and the **Inputs** text says so.
- **TASK 11 is satisfied:** the whole `dist/` in the recorded packed install is identical to the committed `dist/`, and that install holds the recorded row and the input section. The changelog line is still true, and the word-limit record is unchanged. The packed run was not repeated here.
- **Removed and changed tests, judged against TASK 8 (Q80 B):** exactly the nine named tests are gone, with the helpers that only they used. The changed tests got rows and the row's time in the heading, as the task orders. No expectation was loosened. `the next input leaves out a stop's text that was copied to dev after the run failed` keeps its assertion; only its helper returns an object now.
- **Test-first audit:** enforced, `PASS`, 0 gaps and 0 unproven tests. `Taken over` lists six tests, all named in TASK 8: `the next input holds the failed run's handover word for word under a dated heading`, `the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one`, `the next input takes a ship handover that is only on origin/dev`, `the next input leaves out the handover of a stop that the failed run resumed from`, `the next input leaves out an earlier run's handover that was committed during the failed run`, `the next input leaves out a handover when the failed run has no start row of its own`.
- **Known limit, a link on `origin/dev`:** when the row and the handover are only on `origin/dev` and the handover there is a symbolic link, the section holds the link's target path as text (`/etc/hosts` in the case run), with no log line. No file outside the checkout is read. The plan's edge-case row and the **Inputs** text say that a link is left out, without this exception. It is no gap: TASK 9's `DONE WHEN` names only the local and the moved copy, and the case needs a link already on `dev`. Proposal: refuse a link there too, or name the exception in the **Inputs** text.
- **Known limit, already recorded:** a stop's text that is rewritten in the same pause and stays uncommitted gets a `failure-handover` row when the resumed run fails without a new handover. TASK 7's rule gives this result. The `LOW` row `1374-stop-text-rewritten-in-one-pause-gets-a-failure-row` in `docs/deferrals.jsonl` holds it. It was not run here.
- **Cases run with `dist/cli.js` in throwaway repos:** 10 groups of cases, all as expected except the link on `origin/dev` above. They cover a repeated call, a restarted build, a failed debug run without a handover, a resumed stop, a file changed by a commit after its row, no `origin/dev`, a run that failed without a row, and a later done run.
- **Checks run in this step:** `workflows.test.ts` passes (229 tests). `tsc --noEmit` and `tsc -p tsconfig.test.json` exit 0. `node dist/cli.js check`, `pnpm bkit:text:ceiling check` (workflows 59154) and `pnpm bkit:graph:check` are clean, and `pnpm bkit:lint:prose` has 0 errors and 3 warnings. The gate, a full `bkit tests changed` and lint were not run, and no build was run.
- **Left for the orchestrator:** the plan has it remove three rows from `docs/deferrals.jsonl` after this group is verified. They are still there.

## Identified Gaps Log

None

