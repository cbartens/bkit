Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 (the plan's own three groups; the issue's TASKS 3, 4 and 5 are out of scope)

## Integration Gaps

0

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: `PASS`, on the changed wrapper that TASK 8 has since taken out.
- `build-plan-verify-holistic-1-2.md`: `CONCERNS` with 1 gap, in the wording on Ctrl-C. `build-plan-gaps-remediate-holistic-1-2-log.md` records its fix, and this report finds it closed.

## Notes

The wording gap of attempt 2 is closed, and no new gap was found.

**What changed since attempt 2** (`git diff 975cce0c8 HEAD`): the plan, one new row each in `docs/deferrals.jsonl` and `docs/failures.jsonl`, `.bkit/friction.jsonl` (3 rows), this run's logs, `docs/capabilities.md` and `DETAILS.md`. No code or test changed, and the only file of the npm package that changed is `DETAILS.md`. The last two files equal the manager's commit `768a54040`, and their diff is only the generated diagrams, which now show `scripts/ci` and `scripts/gate`.

**Why the gap is closed.** Each text now names both cases, and they match `cancelShell` as I read it: the wrapper ends when its shell is already gone from the process list, and otherwise it also waits for the `&` job.

- **Plan:** the last sentence of TASK 8's `DONE WHEN` and both Ctrl-C rows of `Edge Cases` limit "ends at once" to a foreground command that ends almost at once. They say that the wrapper still waits when the command needs longer (measured with 200 ms), and they name the open deferral.
- **`1399-cloud-code-push-ctrl-c-rare-leftovers`:** the latest row is `OPEN` and holds the 200 ms case, for a parent that stays and for one that dies at once.
- **`1399-cloud-code-push-ctrl-c-waits-for-a-nested-script-background-job`:** the latest row is `CLOSED`, holds the same limit and points to the open deferral.

**Run for this report:** `ledger-integrity.test.ts` 31 passed; `bkit tests plan-check` 0 problems (packing check off, missing files only reported); Prettier clean on the plan, `docs/capabilities.md` and `DETAILS.md`. Both wrapper copies have the hash `4bc1c11e…`, and both test copies are identical.

**Relied on, not repeated:** all other test runs and measurements are those of `build-plan-verify-holistic-1-2.md`, on the same code. `build-holistic-gate-1-2.md` also ends with "every stage passed".

**For the manager and the owner:**

- **Severity of the open deferral:** it is `LOW`. The case added to it, an endless wait after an ordinary Ctrl-C, has the same effect as the finding that `build-challenge-1.md` rated `MEDIUM`. It is older behaviour, and "Q35 A" settles the code, so this is no gap. I found no record that the severity was judged again for this case.
- **The owner's question Q35** said, as attempt 2 reports, that today's version does not wait for a background job. That is not true when the foreground command needs longer. I did not check whether the owner has been told.

**Limits:**

- The run counts in the deferral row (4 of 4 and 2 of 2) are in no log that I found. They agree with attempt 2's own counts (14 of 14 and 3 of 3).
- The comment "Time for the wrapper to record the job" in the TASK 8 test is still out of date. It stays, as the caller explains, because a change would invalidate the test's recorded failing run.
- The full checks inside a push are still unproven. The plan leaves them to the run's last push.
- I ran nothing on macOS.

**TASKS 2, 6 and 7** are satisfied for what stays of them. The rest was taken out under the owner's "Q35 A" (`build-decision-1-2.md`, Q1 = B).

**Test-first audit:** `build-tests-green-3-1.md` has `Enforced: true`, 0 gaps and 0 unproven.

## Identified Gaps Log

None
