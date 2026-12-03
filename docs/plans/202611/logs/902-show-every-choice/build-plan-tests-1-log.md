Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

WROTE — TASK 1: `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions record > writes one auto-decision row with why and runtime from the runtime classification`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions record > sets why to headless under GITHUB_ACTION`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions record > refuses a point of another workflow or an unknown point`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions record > refuses an empty or multi-line field and writes nothing`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions record > exits 3 and writes nothing when the status file is missing`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions record > refuses an absolute or out-of-repo --artifact and writes nothing`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/status.test.ts` `bkit status row > refuses --type=auto-decision and names bkit decisions record`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `runStatusRows / stepsBlock / ciList > stepsBlock skips auto-decision rows in step minutes`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions record --from-grill > writes one row per assumed grill answer, each needing confirmation`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions record --from-grill > writes nothing and exits 0 for None.`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions record --from-grill > refuses a grill file with no Assumed, not confirmed heading`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions record --from-grill > refuses a malformed assumed line and writes no row at all`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions record --from-grill > refuses a point other than design.grill, or --question/--chose/--reason beside it`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions record --from-grill > splits each assumed line at the first colon, so the answer keeps its own`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions apply --by=headless > writes one auto-decision row per item it settles`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions apply --by=headless > writes the loop answer alone on Try again`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions apply --by=headless > writes no row for a hard blocker`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions apply --by=headless > refuses a missing --point and writes nothing`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions apply --by=headless > refuses a point outside build`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions apply --by=headless > exits 3 and leaves the decision file unchanged without a status file`
SOURCE — TASK 3: decision-answer row shape (q, answer, by, assumed, runtime) from .bkit/core/engine/commands/workflow/decisions.ts:318
SOURCE — TASK 1: ENGINE_ROW_TYPES refusal message from .bkit/core/engine/commands/workflow/status.ts:1024
SOURCE — TASK 1: MARK_ROWS from .bkit/core/engine/commands/workflow/run-facts.ts:367
NOTE — plan-currency deviations applied: no `auto-decision` row type is asserted. `decisions record` and `--from-grill` rows are asserted as `decision-answer` rows (fields point, question, chose, reason, why, runtime, artifact, assumed in place of needsConfirm). The TASK 1 status-row test asserts `--type=decision-answer` names "decisions record" (the existing test at status.test.ts still asserts "decisions apply"); the run-facts test uses a `decision-answer` row. Test names are kept as planned, so they still say auto-decision.
NOTE — TASK 3: `--point` rows carry a `point` field; all 19 existing `apply --by=headless` calls in decisions.test.ts now pass `--point=build.verify`, so they and the `--by=owner`/pending tests built on `assumed()` go red (unknown flag) until the code step lands.
NOTE — TASK 3: the planned "exits 3 ... without a status file" test already passes in intent (appendRow exits 3 since 724848c61), but with `--point` it still fails today on the unknown flag, so it goes red; no workaround added. Note the exit-3 check still precedes nothing: the decision file is no longer written by headless apply.
NOTE — `record` takes `--file` as the status.jsonl path (as `status row` does). The code step must pick the same.
