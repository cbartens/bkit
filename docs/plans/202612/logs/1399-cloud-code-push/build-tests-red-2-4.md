Enforced: true
Red: 8
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 4

Plan: `docs/plans/202612/1399-cloud-code-push-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "a Ctrl-C at a terminal also stops a recorded process outside the terminal's group" | red | failure: the leftover process was stopped after only 439 ms |
| 6 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM" | red | failure: the leftover process was stopped after only 418 ms |
| 7 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "a Ctrl-C at a terminal also stops a recorded process outside the terminal's group" | red | failure: the leftover process was stopped after only 439 ms |
| 7 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM" | red | failure: the leftover process was stopped after only 418 ms |
| 7 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running" | red | failure: the leftover process was stopped after only 140 ms |
| 7 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "a Ctrl-C at a terminal stops a background program and its child that both ignore INT, with one TERM each" | red | failure: the leftover process was stopped after only 767 ms |
| 7 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "a Ctrl-C at a terminal stops the job of a shell that replaced itself with exec" | red | failure: sh nested.sh ^C + actual - expected + 'still waiting after 8000 ms' - 130 |
| 7 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "a Ctrl-C at a terminal lets a nested script's background job finish its cleanup, with no TERM" | red | failure: no TERM during the cleanup in sh nested.sh; echo later > later '1' !== null |

## Gaps

None.

## Lint output — `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/templates/scripts/ci/bkit-test-awake.test.mjs

```

## Runner output — `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/templates/scripts/ci/bkit-test-awake.test.mjs

▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (349.009597ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (206.176187ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (197.555533ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (453.524826ms)
    ✔ direct cancellation waits for SIGTERM cleanup (91.530722ms)
    ✔ shell cancellation waits for SIGTERM cleanup (115.7309ms)
    ✔ direct cancellation waits for SIGINT cleanup (94.215983ms)
    ✔ shell cancellation waits for SIGINT cleanup (120.776488ms)
    ✔ direct cancellation waits for SIGHUP cleanup (91.213559ms)
    ✔ shell cancellation waits for SIGHUP cleanup (385.634133ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (198.596146ms)
    ✔ direct cancellation preserves a nested machine-lock owner (437.998902ms)
    ✔ shell cancellation preserves a nested machine-lock owner (487.542207ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (487.697119ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (92.638552ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (726.877708ms)
    ✔ waits for a worker whose parent exits before ps answers (4046.009541ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (54.495064ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (152.127075ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (56.197354ms)
  ✔ live-process (8848.410303ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (3459.365322ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (11776.041372ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (268.5121ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (594.670838ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3240.609935ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (417.636528ms)
    ✔ preserves arguments, output and nonzero exit status (59.386605ms)
    ✔ runs an entire shell chain and retains its failure (46.570929ms)
    ✔ reports a missing command as 127 (42.564339ms)
    ✔ requires a command (28.661606ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1157.854143ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (91.08859ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (48.775754ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1206.888611ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1152.301211ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (28.702021ms)
    ✔ a PATH folder that may not be entered changes nothing about a --shell run (1042.250863ms)
    ✔ a normal end of a --shell chain sends a recorded background process no signal (594.023711ms)
    ✔ a --shell chain that exits 130 by itself leaves its background process running (593.715041ms)
    ✔ --hold-s and --grace-s need whole numbers (118.76747ms)
    ﹣ holds a real macOS assertion only while the command runs (0.277391ms) # SKIP
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (4809.622962ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (3910.057446ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3322.570427ms)
  ✔ worker-pool (20237.85315ms)
  ▶ terminal
    ✖ a Ctrl-C at a terminal also stops a recorded process outside the terminal's group (2190.636678ms)
    ✖ a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM (2060.627229ms)
    ✖ a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running (1761.00873ms)
    ✔ a Ctrl-C at a terminal lets a foreground command finish its cleanup, with no TERM, in the chain and in a nested script (3776.635594ms)
    ✔ a Ctrl-C at a terminal lets a command under pnpm run finish its cleanup, with no TERM (4284.091961ms)
    ✔ a Ctrl-C at a terminal lets a worker finish its cleanup after its runner has exited, with no TERM (3708.752877ms)
    ✖ a Ctrl-C at a terminal stops the job of a shell that replaced itself with exec (9582.387714ms)
    ✖ a Ctrl-C at a terminal lets a nested script's background job finish its cleanup, with no TERM (3686.942735ms)
    ✔ a Ctrl-C at a terminal stops the background job of a dash -c or zsh -c chain (1749.568866ms)
    ✔ a Ctrl-C at a terminal still stops a background job when the wrapper is held up (2045.431963ms)
    ✖ a Ctrl-C at a terminal stops a background program and its child that both ignore INT, with one TERM each (2422.374921ms)
    ✔ a Ctrl-C at a terminal sends a reused process number no signal (2427.55901ms)
  ✖ terminal (11776.912612ms)
  ✔ ships a command-scoped sleep prevention wrapper (0.336881ms)
✖ bkit-test-awake (20242.807179ms)
ℹ tests 57
ℹ suites 4
ℹ pass 50
ℹ fail 6
ℹ cancelled 0
ℹ skipped 1
ℹ todo 0
ℹ duration_ms 20360.595898

✖ failing tests:

test at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:859:15
✖ a Ctrl-C at a terminal also stops a recorded process outside the terminal's group (2190.636678ms)
  AssertionError [ERR_ASSERTION]: the leftover process was stopped after only 439 ms
      at assertLateExit (/home/user/bkit/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2605:10)
      at runNextTicks (node:internal/process/task_queues:65:5)
      at listOnTimeout (node:internal/timers:644:9)
      at process.processTimers (node:internal/timers:618:7)
      at async <anonymous> (/home/user/bkit/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2711:5)
      at async Test.run (node:internal/test_runner/test:1409:7)
      at async Promise.all (index 0)
      at async Suite.run (node:internal/test_runner/test:1905:7)
      at async Promise.all (index 2)
      at async Suite.run (node:internal/test_runner/test:1905:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: false,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:859:15
✖ a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM (2060.627229ms)
  AssertionError [ERR_ASSERTION]: the leftover process was stopped after only 418 ms
      at assertLateExit (/home/user/bkit/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2605:10)
      at runNextTicks (node:internal/process/task_queues:65:5)
      at listOnTimeout (node:internal/timers:644:9)
      at process.processTimers (node:internal/timers:618:7)
      at async <anonymous> (/home/user/bkit/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2754:5)
      at async Test.run (node:internal/test_runner/test:1409:7)
      at async Promise.all (index 1)
      at async Suite.run (node:internal/test_runner/test:1905:7)
      at async Promise.all (index 2)
      at async Suite.run (node:internal/test_runner/test:1905:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: false,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:859:15
✖ a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running (1761.00873ms)
  AssertionError [ERR_ASSERTION]: the leftover process was stopped after only 140 ms
      at assertLateExit (/home/user/bkit/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2605:10)
      at async <anonymous> (/home/user/bkit/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2775:5)
      at async Test.run (node:internal/test_runner/test:1409:7)
      at async Promise.all (index 2)
      at async Suite.run (node:internal/test_runner/test:1905:7)
      at async Promise.all (index 2)
      at async Suite.run (node:internal/test_runner/test:1905:7)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:387:3) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: false,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:859:15
✖ a Ctrl-C at a terminal stops the job of a shell that replaced itself with exec (9582.387714ms)
  AssertionError [ERR_ASSERTION]: sh nested.sh
  ^C
  + actual - expected
  
  + 'still waiting after 8000 ms'
  - 130
  
      at assertExit130 (/home/user/bkit/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2598:10)
      at async assertLateExit (/home/user/bkit/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2603:3)
      at async assertLeftoverStopped (/home/user/bkit/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2624:3)
      at async <anonymous> (/home/user/bkit/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2923:5)
      at async Test.run (node:internal/test_runner/test:1409:7)
      at async Suite.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: 'still waiting after 8000 ms',
    expected: 130,
    operator: 'strictEqual',
    diff: 'simple'
  }

test at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:859:15
✖ a Ctrl-C at a terminal lets a nested script's background job finish its cleanup, with no TERM (3686.942735ms)
  AssertionError [ERR_ASSERTION]: no TERM during the cleanup in sh nested.sh; echo later > later
  
  '1' !== null
  
      at assertCleanupFinishes (/home/user/bkit/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2813:10)
      at runNextTicks (node:internal/process/task_queues:65:5)
      at listOnTimeout (node:internal/timers:644:9)
      at process.processTimers (node:internal/timers:618:7)
      at async <anonymous> (/home/user/bkit/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2936:5)
      at async Test.run (node:internal/test_runner/test:1409:7)
      at async Suite.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: '1',
    expected: null,
    operator: 'strictEqual',
    diff: 'simple'
  }

test at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:859:15
✖ a Ctrl-C at a terminal stops a background program and its child that both ignore INT, with one TERM each (2422.374921ms)
  AssertionError [ERR_ASSERTION]: the leftover process was stopped after only 767 ms
      at assertLateExit (/home/user/bkit/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2605:10)
      at async <anonymous> (/home/user/bkit/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:3030:5)
      at async Test.run (node:internal/test_runner/test:1409:7)
      at async Suite.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: false,
    expected: true,
    operator: '==',
    diff: 'simple'
  }
 ELIFECYCLE  Command failed with exit code 1.
```
