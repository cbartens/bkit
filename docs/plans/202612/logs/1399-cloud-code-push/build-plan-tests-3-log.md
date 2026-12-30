Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 8: the wrapper finds ps as the first executable on PATH, so a stand-in ps reaches it from .bkit/templates/scripts/ci/bkit-test-awake.mjs:31
SOURCE — TASK 8: foreground() asks ps for tpgid and pgid when the signal arrives from .bkit/templates/scripts/ci/bkit-test-awake.mjs:159
WROTE — TASK 8: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `a Ctrl-C ends the wrapper when the program that started it dies at once and the shell takes the terminal back`
