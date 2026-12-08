Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

WROTE — TASK 4: `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `bkit-debug.md records an ask-off Loop Question choice before it narrates`
WROTE — TASK 4: `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `bkit-debug.md records on the would-have-asked branch and never on a routine continue`
WROTE — TASK 4: `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `bkit-debug.md records the choice when the progress read fails`
NOTE — takeover: the three tests pass at once because the workflow change (bkit-debug.md Loop Question steps 1-2) already exists and is owner-approved; no failure was contrived.
NOTE — "records an ask-off ... before it narrates" pins: the single `"{BKIT}" decisions record ... --chose="B) Try again"` line (LOOP_RECORD) with `--reason="{LOOP_TREND_LINE}"` and `"$@"`; the soak and fix `set --` lines (SOAK_POINT_LINE, FIX_POINT_LINE) and the quoted optional `--artifact` line (ARTIFACT_LINE) in that order before it; the record before the `taken without asking` narrate line and before step 3. Checked mutations (scratch copy of the workflow under tmp/, removed after): unquoting `--artifact=` fails it; renaming `debug.soak` to `debug.{LOOP_POINT}` fails it; `--chose="A) Stop"` fails it.
NOTE — "records on the would-have-asked branch ..." pins: step 1's routine-continue line (`LOOP_LIMIT` is not held ... `LOOP_ROUTINE` = true) holds no record; the step 2 guard `LOOP_ASK` = false **and** `LOOP_ROUTINE` is not held → record the choice, with a bash fence between it and the record; the record before step 3. Checked mutations: dropping the `LOOP_ROUTINE` guard fails it; adding a record to the routine line fails it.
NOTE — "records the choice when the progress read fails" pins: step 1's `exit non-zero` + `LOOP_ASK` = false line sets `LOOP_TREND_LINE` = `progress could not be read` and ends `→ step 2`, never Failure Path; the ask-on arm still goes to Failure Path; exactly one record line exists (no second record on the failed read). Checked mutation: routing the arm to Failure Path fails it.
NOTE — LOOP_RECORD, FIX_POINT_LINE, SOAK_POINT_LINE and ARTIFACT_LINE are all used now. Record lines are filtered with `"{BKIT}" decisions record`. counter-prose-audit.test.ts and every workflow file are untouched. Full file: 20 passed; `pnpm bkit:lint:file` exit 0.
