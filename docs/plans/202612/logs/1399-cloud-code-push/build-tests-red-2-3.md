Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 3

Plan: `docs/plans/202612/1399-cloud-code-push-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "a Ctrl-C at a terminal lets a worker finish its cleanup after its runner has exited, with no TERM" | red | failure: one INT and no TERM during the cleanup + actual - expected + 'SIGINT\nSIGTERM\n' - 'SIGINT\n' ^ |
| 6 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "a Ctrl-C at a terminal waits for a nested background job when ps cannot read the commands" | red | failure: no TERM when nothing says that a shell started the job '1' !== null |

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
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (230.54527ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (195.636257ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (197.184341ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (434.432917ms)
    ✔ direct cancellation waits for SIGTERM cleanup (121.15964ms)
    ✔ shell cancellation waits for SIGTERM cleanup (142.845971ms)
    ✔ direct cancellation waits for SIGINT cleanup (110.039496ms)
    ✔ shell cancellation waits for SIGINT cleanup (149.446148ms)
    ✔ direct cancellation waits for SIGHUP cleanup (98.098915ms)
    ✔ shell cancellation waits for SIGHUP cleanup (143.464346ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (201.192982ms)
    ✔ direct cancellation preserves a nested machine-lock owner (466.50451ms)
    ✔ shell cancellation preserves a nested machine-lock owner (529.355781ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (534.91423ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (93.397412ms)
    ✖ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (720.866514ms)
    ✔ waits for a worker whose parent exits before ps answers (3653.015288ms)
    ✔ a Ctrl-C at a terminal also stops a recorded process outside the terminal's group (2103.478031ms)
    ✔ a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM (2033.883235ms)
    ✔ a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running (1753.469128ms)
    ✔ a Ctrl-C at a terminal lets a foreground command finish its cleanup, with no TERM, in the chain and in a nested script (3707.524436ms)
    ✔ a Ctrl-C at a terminal lets a command under pnpm run finish its cleanup, with no TERM (4275.865442ms)
    ✖ a Ctrl-C at a terminal lets a worker finish its cleanup after its runner has exited, with no TERM (3682.627887ms)
    ✖ a Ctrl-C at a terminal waits for a nested background job when ps cannot read the commands (3177.595898ms)
    ✔ a Ctrl-C at a terminal stops a background program and its child that both ignore INT, with one TERM each (2396.224446ms)
    ✔ a Ctrl-C at a terminal sends a reused process number no signal (2436.120595ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (59.050826ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (158.431766ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (75.37481ms)
  ✖ live-process (33886.278129ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (3382.545109ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (11093.539913ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (241.142136ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (563.271033ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3275.082004ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (432.151848ms)
    ✔ preserves arguments, output and nonzero exit status (70.888942ms)
    ✔ runs an entire shell chain and retains its failure (49.10498ms)
    ✔ reports a missing command as 127 (43.291667ms)
    ✔ requires a command (37.699064ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1163.725196ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (106.433362ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (53.350796ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1225.479358ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1163.970942ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (33.349764ms)
    ✔ a PATH folder that may not be entered changes nothing about a --shell run (1058.822681ms)
    ✔ --hold-s and --grace-s need whole numbers (158.326186ms)
    ﹣ holds a real macOS assertion only while the command runs (0.203217ms) # SKIP
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (4142.04088ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (3983.797388ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3384.523601ms)
  ✔ worker-pool (19496.16589ms)
  ✔ ships a command-scoped sleep prevention wrapper (29.837022ms)
✖ bkit-test-awake (33892.833607ms)
ℹ tests 52
ℹ suites 3
ℹ pass 48
ℹ fail 3
ℹ cancelled 0
ℹ skipped 1
ℹ todo 0
ℹ duration_ms 34032.326529

✖ failing tests:

test at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:831:15
✖ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (720.866514ms)
  AssertionError [ERR_ASSERTION]: the wrapper must wait for the worker's cleanup
  
  true !== false
  
      at <anonymous> (/home/user/bkit/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2254:12)
      at async withSignalIsolation (/home/user/bkit/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:573:12)
      at async Test.run (node:internal/test_runner/test:1409:7)
      at async Suite.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: true,
    expected: false,
    operator: 'strictEqual',
    diff: 'simple'
  }

test at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:831:15
✖ a Ctrl-C at a terminal lets a worker finish its cleanup after its runner has exited, with no TERM (3682.627887ms)
  AssertionError [ERR_ASSERTION]: one INT and no TERM during the cleanup
  + actual - expected
  
  + 'SIGINT\nSIGTERM\n'
  - 'SIGINT\n'
             ^
  
      at <anonymous> (/home/user/bkit/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2757:12)
      at async Test.run (node:internal/test_runner/test:1409:7)
      at async Suite.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: 'SIGINT\nSIGTERM\n',
    expected: 'SIGINT\n',
    operator: 'strictEqual',
    diff: 'simple'
  }

test at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:831:15
✖ a Ctrl-C at a terminal waits for a nested background job when ps cannot read the commands (3177.595898ms)
  AssertionError [ERR_ASSERTION]: no TERM when nothing says that a shell started the job
  
  '1' !== null
  
      at <anonymous> (/home/user/bkit/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2821:12)
      at async Test.run (node:internal/test_runner/test:1409:7)
      at async Suite.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: '1',
    expected: null,
    operator: 'strictEqual',
    diff: 'simple'
  }
 ELIFECYCLE  Command failed with exit code 1.
```
