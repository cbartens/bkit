Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 6: the `ps` lookup on PATH that throws from .bkit/templates/scripts/ci/bkit-test-awake.mjs:19
SOURCE — TASK 6: the Ctrl-C not sent again to a foreground group from .bkit/templates/scripts/ci/bkit-test-awake.mjs:344
SOURCE — TASK 6: exit 130 of an interrupted chain from .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2256
SOURCE — TASK 6: the `setpriv` lookup on PATH that throws from scripts/ci/bkit-test-powers.mjs:18
WROTE — TASK 6: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a PATH folder that may not be entered changes nothing about a --shell run`
WROTE — TASK 6: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal also stops a recorded process outside the terminal's group`
WROTE — TASK 6: `scripts/ci/bkit-test-powers.test.mjs` `starts the command when a PATH folder may not be entered`
SOURCE — TASK 6: the `ps` columns pid, ppid, pgid, stat, lstart that the fake `ps` alters from .bkit/templates/scripts/ci/bkit-test-awake.mjs:29
SOURCE — TASK 6: exit 130 of an interrupted chain from .bkit/templates/scripts/ci/bkit-test-awake.mjs:391
WROTE — TASK 6: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM`
WROTE — TASK 6: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal also stops a recorded process outside the terminal's group`
PASSES — TASK 6: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running`: the separate rule for the shell's own `&` jobs in `cancelShell` already stops it
PASSES — TASK 6: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal lets a foreground command finish its cleanup, with no TERM, in the chain and in a nested script`: guard: `cancelShell` sends nothing to the terminal's own group, and the wrapper waits for it
PASSES — TASK 6: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal lets a command under pnpm run finish its cleanup, with no TERM`: guard: `cancelShell` sends nothing to the terminal's own group, and the wrapper waits for it
PASSES — TASK 6: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal sends a reused process number no signal`: guard: `cancelShell` drops a recorded pid whose start time changed
SOURCE — TASK 6: correction of the two line numbers above: `TABLE_ARGS` from .bkit/templates/scripts/ci/bkit-test-awake.mjs:27, the `trap 'exit 130' INT` line from .bkit/templates/scripts/ci/bkit-test-awake.mjs:330
SOURCE — TASK 6: the `ps` found on PATH, so a stand-in is used by the wrapper, from .bkit/templates/scripts/ci/bkit-test-awake.mjs:16
SOURCE — TASK 6: exit 130 of an interrupted chain from .bkit/templates/scripts/ci/bkit-test-awake.mjs:320
WROTE — TASK 6: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal lets a worker finish its cleanup after its runner has exited, with no TERM`
WROTE — TASK 6: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal waits for a nested background job when ps cannot read the commands`
PASSES — TASK 6: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal stops a background program and its child that both ignore INT, with one TERM each`: guard: `cancelShell` already sends each recorded process whose parent has ended one `SIGTERM`
SOURCE — TASK 7: the `lstart=` column that only the process-list call asks for, which the stand-in `ps` matches, from .bkit/templates/scripts/ci/bkit-test-awake.mjs:27
SOURCE — TASK 7: the chain shell spawned by the wrapper, so its `$PPID` is the wrapper, from .bkit/templates/scripts/ci/bkit-test-awake.mjs:391
WROTE — TASK 7: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal also stops a recorded process outside the terminal's group`
WROTE — TASK 7: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM`
WROTE — TASK 7: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running`
WROTE — TASK 7: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal stops a background program and its child that both ignore INT, with one TERM each`
WROTE — TASK 7: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal stops the job of a shell that replaced itself with exec`
WROTE — TASK 7: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C at a terminal lets a nested script's background job finish its cleanup, with no TERM`

Guards, not in `TEST FIRST`, in `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` (they pass against today's wrapper, or fail only sometimes): `a Ctrl-C at a terminal stops the background job of a dash -c or zsh -c chain`; `a Ctrl-C at a terminal still stops a background job when the wrapper is held up` (failed in 2 of 4 runs of the guards alone against today's wrapper); `a --shell chain that exits 130 by itself leaves its background process running`.

Tests of 2d5085280 whose expectation changed or that were removed (old -> new):

- `a Ctrl-C at a terminal also stops a recorded process outside the terminal's group`: exit 130 within 2000 ms of the Ctrl-C, after first waiting for a signal at the helper -> exit 130 within 8000 ms and not before 4500 ms; the separate wait for the signal is gone, and `one TERM and no INT` stays.
- `a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM`: exit 130 within 2000 ms -> within 8000 ms and not before 4500 ms.
- `a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running`: exit 130 within 2000 ms -> within 8000 ms and not before 4500 ms.
- `a Ctrl-C at a terminal stops a background program and its child that both ignore INT, with one TERM each`: exit 130 within 2000 ms -> within 8000 ms and not before 4500 ms.
- `a Ctrl-C at a terminal sends a reused process number no signal`: exit 130 within 2000 ms -> within 8000 ms.
- `a normal end of a --shell chain sends a recorded background process no signal`: assertions unchanged; the stand-in `ps` learns that the job is recorded from the process-list calls, not from the call for the commands.
- `a Ctrl-C at a terminal waits for a nested background job when ps cannot read the commands`: exit 130 within 6000 ms, the job ends by itself, no TERM, no `later`, nothing running -> removed, because the owner's "Q35 A" takes its rule away.
- `a Ctrl-C at a terminal lets a foreground command finish its cleanup, with no TERM, in the chain and in a nested script`: expectations unchanged; its side-by-side wait now uses `settleAll`.

Test scheduler: tests that use `terminalFixture` now run in their own `terminal` group, 4 side by side; no test of 723f2aa7f is in it.
SOURCE — TASK 7: correction of the line number above: the chain shell `/bin/sh -c` that the wrapper spawns, from .bkit/templates/scripts/ci/bkit-test-awake.mjs:382
