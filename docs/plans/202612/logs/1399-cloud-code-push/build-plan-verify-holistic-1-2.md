Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7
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

`build-plan-verify-holistic-1-1.md`: `PASS`, on the changed wrapper that TASK 8 has since taken out. The latest group reports, `build-plan-verify-1-1.md`, `build-plan-verify-2-3.md` and `build-plan-verify-3-1.md`, are all `PASS`.

## Notes

The code is right, and the three groups work together. The one gap is in wording: the plan and two ledger rows promise more for a Ctrl-C than the restored wrapper does. All checks ran on Linux, on Claude on the web, as `root`, without the `setpriv` prefix unless named.

**The gap, and what the owner was told:**

- The restored wrapper asks `ps` for the process list after the Ctrl-C. If its shell has already ended by then, the wrapper ends. If the shell is still waiting for a foreground command, the wrapper finds the `&` job and waits for it, and such a job ignores `SIGINT`.
- With the start script in front of `sleep`, the wrapper waited in 2 of 14 runs. With `sleep` alone it waited in 0 of 14.
- This is the behaviour of `723f2aa7f`, not a regression: the bytes are the same. No script in `package.json` starts an `&` job in a wrapped chain, so no check of this repository is affected.
- The owner's question Q35 said that today's version does not wait for a background job. That is not true in this case. "Q35 A" still settles the code, but the owner should know.

**The three points the caller asked for:**

- **Nothing depends on the removed change.** The wrapper, `core.integration.test.ts`, `tests/fixtures/`, `docs/migrations.md`, both copies of `templates.md` and `.bkit/version` equal `723f2aa7f`. A text search finds no name of the removed functions or fixture outside plans and ledgers. One comment is out of date: the TASK 8 test says "Time for the wrapper to record the job", and the wrapper keeps no such record. The test is still valid. Proposal: reword the comment in both copies.
- **No text claims that the 5-second rule exists.** The plan's Narrative marks the older passages as the state before TASK 8, and `docs/testing.md` does not name the rule. Older ledger rows that describe it are replaced by newer rows with the same key.
- **The parts that stay meet their `DONE WHEN`.** The 6.2.0 hash matches the `v6.2.0` tag. `bkit-test-powers.mjs` starts its command with a locked folder first on `PATH`, both as `root` without the two powers and as user 65534. The six `package.json` script keys match the approved text.

**TASKS 2, 6 and 7** are named as satisfied for what stays of them. The rest was taken out under the owner's "Q35 A" (`build-decision-1-2.md`).

**The start script under the restored wrapper**, on a pseudo-terminal, one run per case: a Ctrl-C gives exit 130 after 0.01 to 0.02 s and `kill -TERM` gives exit 143 after 0.01 to 0.07 s, started directly and in a `--shell` chain. The chain did not go on to its next command.

**Tests, all exit 0:**

- `bkit-test-awake.test.mjs` and `bkit-test-powers.test.mjs`: 45 tests, 44 passed, 1 skipped (macOS only). The TASK 8 test ran.
- `machine-lock.integration` 118 passed, `husky-pre-push.integration` 156 passed, with the stand-in `rm` first on `PATH`. The 8 files with permission tests: 1354 passed, 1 skipped (the existing `skipIf` for `root`). So the 20 failures measured before the build are gone with the restored wrapper too.
- `guardrails-tiers`, `package-json`, `ledger-integrity` and `core.integration`: 302 passed. `dogfood-templates` and `test-file-script.integration`: 107 passed. `bkit-gate-changed.test.mjs`: 25 passed.
- The TASK 1 test also passes with the CPU clock forced past 200 ms.
- `bkit-text-ceiling.mjs check` passes, and so does Prettier on the plan, `docs/testing.md` and `bkit-test-powers.mjs`.

**Seen from others' runs:**

- The push that ran at the start passed `bkit:gate:min`, which starts Vitest through the new script. The full checks inside a push are still unproven, and the plan leaves them to the last push.
- The packed run was repeated after TASK 8. Its log shows the wrapper updated, the project holds the restored wrapper, its `core.js` equals the one here, and `bkit check`, which I ran again there, exits 0. The log does not name the version of the old wrapper.

**Limits:**

- The hook tests with a stand-in `direnv` (TASK 3) were not repeated. The code is unchanged since `build-plan-verify-1-1.md`.
- Nothing was run on macOS.
- The box `Breaking Changes confirmed` in the plan is still `[ ]`. It is not a runbook task, so it is no gap.
- `approvedSensitive` prints `null` for both decision records, as in attempt 1. The records themselves hold the owner's answers.

**Test-first audit:** `build-tests-green-3-1.md` has `Enforced: true`, 0 gaps and 0 unproven.

## Identified Gaps Log

TASK 8: `docs/plans/202612/1399-cloud-code-push-plan.md`, `docs/deferrals.jsonl`, `docs/failures.jsonl` — the texts say more than the restored wrapper does. `DONE WHEN` says that the wrapper ends within 8 seconds after a Ctrl-C whose parent dies at once, and the two Ctrl-C rows of `Edge Cases` say the same or that the wrapper ends while the job keeps running. That holds only when the foreground command ends almost at once, as `sleep` does. With a `sleep` job started by `&` and a foreground command that needs 200 ms to end, the wrapper still waited for the job after 9 s in 3 of 3 runs behind a parent that dies at once, and after 3 s in 14 of 14 runs behind a parent that stays. The latest rows of `1399-cloud-code-push-ctrl-c-rare-leftovers` and `1399-cloud-code-push-ctrl-c-waits-for-a-nested-script-background-job` leave this case out. The owner's "Q35 A" (Q1 = B in `build-decision-1-2.md`) settles the code: the wrapper keeps the bytes of `723f2aa7f`, with no further rule. So correct only the texts: limit the plan's sentences to a foreground command that ends at once, and add the measured case to the two ledger rows — Fixable: true
