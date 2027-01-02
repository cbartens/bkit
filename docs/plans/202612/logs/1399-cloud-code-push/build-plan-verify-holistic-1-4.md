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
- `build-plan-verify-holistic-1-2.md`: `CONCERNS` with 1 gap, in the wording on Ctrl-C.
- `build-plan-verify-holistic-1-3.md`: `PASS` at `46b58e657`, with that gap closed. The gate after it failed on one shell test, which `974b53544` fixes.

## Notes

The shell test is fixed and still catches the faults it is there for. The plan's new statements about it match the code. No gap was found.

**What changed since attempt 3** (`git diff 46b58e657 HEAD`): one shell test, the plan, one new row each in `docs/deferrals.jsonl` and `docs/failures.jsonl`, and this run's logs. No shipped file, engine file or check script changed.

**The shell test (`974b53544`)**, run as `root` without the `setpriv` prefix:

- `pnpm bkit:test:file tests/shell/bkit-graphify-refresh.bats`: 9 of 9 pass.
- The snapshot fails for the intended reason. `git add -A` exits 128 with "'nested/' does not have a commit checked out", and this is the same command in `bkit-graphify.sh` that the locked file was meant to stop.
- The test still fails when it should. On a scratch copy of the script it goes red when the scratch index is no longer removed, and when the failed `git add` is ignored.
- The name and the three assertions are unchanged, and nothing is skipped.

**The plan's new statements, each checked:**

- The first measurement (`before-evidence.md`) lists no shell test, so this is the 21st failure.
- `bats` starts without `bkit-test-powers.mjs` in `package.json`, `bkit-test-file.mjs` and `bkit-gate-changed.mjs`. Those three files did not change for this fix.
- The success criterion now separates the 20 failures of the first measurement from the shell test.

**The two ledger rows:**

- `graphify-refresh-bats-snapshot-test-fails-as-root` is `CLOSED`, and its fix text matches what I measured.
- `1399-cloud-code-push-ctrl-c-rare-leftovers` stays `OPEN` and `LOW`, now with the manager's reason. That answers the severity question of attempt 3. Its facts hold: the wrapper has the same hash as in `v6.4.0`, and no wrapped chain in `package.json` starts a background job.

**Approval of the test change:** the brief and the `directed-fix` row in `status.jsonl` record it as the manager's direction, not the owner's. I logged no gap, because an ordinary test does not control how checks run and no assertion was loosened. The issue holds the build's question (https://github.com/cbartens/bkit/issues/1399#issuecomment-8211619874), but I found no answer from the manager in its comments.

**Also run here:** `ledger-integrity.test.ts` 31 passed; `bkit tests plan-check` 0 problems (packing check off, missing files only reported); Prettier clean on the plan. Both wrapper copies have the hash `4bc1c11e…`, both test copies are identical, and the 6.2.0 hash matches the `v6.2.0` tag.

**Relied on, not repeated:** the test runs and measurements for TASKS 1 to 8 are those of `build-plan-verify-holistic-1-2.md`, on the same code. TASKS 2, 6 and 7 are satisfied for what stays of them; the rest was taken out under the owner's "Q35 A" (`build-decision-1-2.md`, Q1 = B).

**Outside the tasks, as proposals:**

- `docs/testing.md` says that "bkit's own test commands" start without the two powers. That is true of the Vitest starts only, not of `bats` or `node --test`. The sentence follows TASK 5's wording, so it is no gap, but someone writing a shell test could expect a refusal that `root` does not get. Naming Vitest in it would fix that.
- `status.jsonl` counts 3 failures for gate attempt 3, two of them "exit 3" for the format and types stages. The gate's log shows format passing, no types stage, and only `named` failed. The likely source, not proven, is the fixture in `bkit-gate-changed.test.mjs` that exits 3 on purpose and writes into the outer report folder. I wrote no ledger row, because I may change only this report.

**Limits:**

- The holistic gate has not run since the fix.
- I ran only the changed shell test file, not all 61 shell tests.
- The full checks inside a push are still unproven. The plan leaves them to the run's last push.
- I ran nothing on macOS.

**Test-first audit:** no new report was supplied. The latest, `build-tests-green-3-1.md`, has `Enforced: true`, 0 gaps and 0 unproven.

## Identified Gaps Log

None
