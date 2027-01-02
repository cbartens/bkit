Verdict: FAIL
Failures: 1
Fixable: false
Tasks: none
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

`build-plan-verify-2-1.md`: `FAIL` with 2 gaps. The missing test for a normal end is closed. The missing approval is still open.

## Notes

TASK 6 is built and its tests pass. It stays open only because the owner has not approved the new cancel rule.

**Why `build-decision-1-2.md` does not close the approval gap** (`.agents/rules.md` § Sensitive files):

- The rule asks for the owner's approval of the exact change. A manager may approve only an edit that carries out an earlier owner decision.
- The owner accepted that `cancelShell` adds the recorded processes that still run to the ones its own lists find. The `SIGTERM`, the exception by kind of parent and the reading of command lines are not in that text, nor in the owner's question Q20. The record's own question says that the owner's list does not hold this rule.
- The quoted manager texts pick between new options by `Decision order` and say that the choice is the manager's, never the owner's. They say that the owner approved the files, which is not approval of this change.
- Both texts answer earlier design questions. No supplied text shows the manager answering Q1 of this record; "answer B" is the record's own reading.
- `bkit decisions answers` reads the record as `OPEN`, with no answer and `approvedSensitive: null`. This alone did not decide the gap, because the file explains the missing entry.
- What closes it: the owner's own words approving the rule in Q1, with their link. If the owner says no, the rule comes out.

**Closed gap:** `a normal end of a --shell chain sends a recorded background process no signal` is in both test copies. It passes on the wrapper and fails with "the job gets no signal" on a scratch copy that sends `SIGTERM` to recorded processes at a normal end.

**Checks run for this report** (Linux, as `root`, without the `setpriv` prefix):

- `pnpm bkit:test:awake`: exit 0, 56 tests, 55 passed, 1 skipped (macOS only).
- The 11 Ctrl-C and normal-end tests, 12 runs in a row: no failure. The older terminal test passes unchanged.
- `ledger-integrity.test.ts`, `dogfood-templates.test.ts` and `core.integration.test.ts`: 306 passed. Prettier passes on the changed scripts, tests and `docs/testing.md`.
- Both copies of the wrapper and of its test are identical. `SHIPPED_AWAKE_HASHES` is unchanged. The one existing test line changed is the helper pattern that attempt 1 named. The hung `ps` finding has its row in `docs/deferrals.jsonl`.

**Taken from attempt 1, not repeated**, because the wrapper and `bkit-test-powers.mjs` did not change since: the measurements by hand on a pseudo-terminal, and the locked folder run with the `setpriv` prefix.

**Limits:**

- `a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running` failed once during the remediation. `docs/failures.jsonl` has an `OPEN` row for it. The likely cause there, not proven, is a failed first `ps` at the Ctrl-C. No gap: the accepted text says that the wrapper behaves as before when its own list cannot be had, and I could not make the test fail.
- A nested script that ends with `exec` still waits for its `&` job. The plan's `Edge Cases` and `docs/testing.md` now name this.
- The `psBinary`, `readTable` and `setpriv` lookup fixes are also approved only by the manager. I logged no gap, as in attempt 1, because they only make the accepted behaviour true.
- Nothing was run on macOS.

**Test-first audit:** `Enforced: true`, 0 gaps, 0 unproven. Taken over from TASK 2: `replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, the same write in dry run, once`. Only its fixture's file name changed, and it passes.

## Identified Gaps Log

TASK 6: `.bkit/templates/scripts/ci/bkit-test-awake.mjs` and `scripts/ci/bkit-test-awake.mjs` — sensitive-file change without the owner's approval of that exact change: after a Ctrl-C at a terminal `cancelShell` sends `SIGTERM` to recorded processes whose parent has ended, with an exception by kind of parent, and `noteShells` adds a second `ps` call that reads command lines. `build-decision-1-2.md` does not authorise it: the change is wider than the owner's accepted text in `build-decision-1-1.md`, and the quoted manager texts choose a new rule by `Decision order` instead of carrying out an earlier owner decision — Fixable: false
