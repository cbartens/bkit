Verdict: FAIL
Failures: 2
Fixable: true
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

None

## Notes

The wrapper behaves as TASK 6 asks in every case measured. Two things keep the task open: the approval of the new cancel rule, and one missing test.

**The approval gap:**

- The accepted text for `cancelShell` is that it adds the recorded processes that still run to the ones its own lists find. The `SIGTERM` rule and the second `ps` call go beyond that, and the wrapper ships to every project.
- The plan records the rule as the manager's decision of 30 December 2026, "not by the owner". The manager's reason is that the files are the ones the owner approved. That covers the files, not this change.
- The other wrapper fixes (`psBinary`, `readTable`) and the `setpriv` lookup in `scripts/ci/bkit-test-powers.mjs` are not listed in the decision record either. I did not log them, because they only make the accepted behaviour true: a run is not changed by the record, and the command starts unchanged elsewhere.

**Checks run for this report** (Linux, as `root`, without the `setpriv` prefix unless named):

- `pnpm bkit:test:awake`: exit 0, 55 tests, 54 passed, 1 skipped (macOS only). All pseudo-terminal tests ran. The older terminal test passes unchanged.
- `core.integration.test.ts`, `test-file-script.integration.test.ts`, `dogfood-templates.test.ts` and `ledger-integrity.test.ts`: 323 passed. `bkit-gate-changed.test.mjs`: 25 passed. Prettier passes on the changed scripts and `docs/testing.md`.
- Locked folder, with the `setpriv` prefix: the wrapper prints `start` and `end` and exits 0. The wrapper of `6376d83ab` crashes in the same case. `bkit-test-powers.mjs` starts its command and exits 0.
- Ctrl-C on a pseudo-terminal: exit 130 after 0.13 to 0.18 s, nothing left running, for `sleep 25 & sleep 60`, `sh nested.sh`, `bash nested.sh`, `setsid sleep 25 & sleep 60` and a Python program started with `&` that starts its own `sleep`. `kill -TERM`: exit 143 after 0.07 to 0.13 s for the same chains.
- A normal end leaves a background `sleep` running (measured by hand; no test covers it, see the second gap).
- Both copies of the wrapper and of its test are identical. `SHIPPED_AWAKE_HASHES` is unchanged. The only existing test line changed is a pattern in the test file's own helper, which gains `terminalFixture`. The hung `ps` finding has its row in `docs/deferrals.jsonl`.

**Limits:**

- A nested script that ends with `exec sleep 60` after `sleep 25 &` still waits for the job: 22.55 s after the Ctrl-C. The shell has become a program by then, so the manager's rule treats it as one. No gap, because the rule asks for this, but neither the plan nor `docs/testing.md` names the case.
- Nothing was run on macOS.
- The plan's `Edge Cases` row for a helper in its own session still says that the helper gets `SIGINT`. A helper whose parent has ended now gets `SIGTERM`.
- The closed row in `docs/failures.jsonl` for the nested job describes the rule without its exception.

**Test-first audit:** `Enforced: true`, 0 gaps, 0 unproven. Taken over from TASK 2: `replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, the same write in dry run, once`. Only its fixture's file name changed, and it passes.

## Identified Gaps Log

TASK 6: `.bkit/templates/scripts/ci/bkit-test-awake.mjs` and `scripts/ci/bkit-test-awake.mjs` — sensitive-file change without a recorded owner approval: after a Ctrl-C at a terminal `cancelShell` sends `SIGTERM` to processes whose parent has ended, and `noteShells` adds a second `ps` call. The list the owner accepted in `build-decision-1-1.md` has neither, and no supplied decision record holds a manager `Fix now` with the owner words and evidence for them — Fixable: false
TASK 6: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` (and its copy in `scripts/ci/`) — no test for the `DONE WHEN` point "a normal end still leaves background processes alone", although `DONE WHEN` asks for a test of each point: a scratch copy of the wrapper that sends `SIGTERM` to every recorded process at a normal end still passes the whole file (51 passed, 1 skipped) — Fixable: true
