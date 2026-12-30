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
