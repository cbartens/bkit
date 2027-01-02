Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 2

Plan: `docs/plans/202612/1399-cloud-code-push-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "a Ctrl-C at a terminal also stops a recorded process outside the terminal's group" | red | failure: one TERM and no INT for the orphan + actual - expected + 'SIGINT\n' - 'SIGTERM\n' ^ |
| 6 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM" | red | failure: ^C + actual - expected + 'still waiting after 2000 ms' - 130 |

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
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (207.952525ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (199.446443ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (188.118338ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (430.266637ms)
    ✔ direct cancellation waits for SIGTERM cleanup (102.827966ms)
    ✔ shell cancellation waits for SIGTERM cleanup (140.574303ms)
    ✔ direct cancellation waits for SIGINT cleanup (99.262442ms)
    ✔ shell cancellation waits for SIGINT cleanup (144.929217ms)
    ✔ direct cancellation waits for SIGHUP cleanup (91.59951ms)
    ✔ shell cancellation waits for SIGHUP cleanup (118.063934ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (173.312837ms)
    ✔ direct cancellation preserves a nested machine-lock owner (417.224545ms)
    ✔ shell cancellation preserves a nested machine-lock owner (495.780636ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (494.966603ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (94.897648ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (722.887136ms)
    ✔ waits for a worker whose parent exits before ps answers (3644.332369ms)
    ✖ a Ctrl-C at a terminal also stops a recorded process outside the terminal's group (2141.87416ms)
    ✖ a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM (3642.632196ms)
    ✔ a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running (1726.531434ms)
    ✔ a Ctrl-C at a terminal lets a foreground command finish its cleanup, with no TERM, in the chain and in a nested script (3669.986502ms)
    ✔ a Ctrl-C at a terminal lets a command under pnpm run finish its cleanup, with no TERM (4321.913232ms)
    ✔ a Ctrl-C at a terminal sends a reused process number no signal (2440.133693ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (58.823581ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (155.619862ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (59.446399ms)
  ✖ live-process (25987.856322ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (3342.944601ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (11104.002117ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (226.767807ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (567.313116ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3261.342907ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (435.862614ms)
    ✔ preserves arguments, output and nonzero exit status (58.253675ms)
    ✔ runs an entire shell chain and retains its failure (51.093619ms)
    ✔ reports a missing command as 127 (41.221885ms)
    ✔ requires a command (38.679824ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1165.863277ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (112.275245ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (54.114223ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1222.484527ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1157.953043ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (38.663769ms)
    ✔ a PATH folder that may not be entered changes nothing about a --shell run (1040.252927ms)
    ✔ --hold-s and --grace-s need whole numbers (134.03322ms)
    ﹣ holds a real macOS assertion only while the command runs (0.245175ms) # SKIP
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (4242.709627ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (3956.145705ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3372.331577ms)
  ✔ worker-pool (19487.969019ms)
  ✔ ships a command-scoped sleep prevention wrapper (25.440752ms)
✖ bkit-test-awake (25994.060483ms)
ℹ tests 49
ℹ suites 3
ℹ pass 46
ℹ fail 2
ℹ cancelled 0
ℹ skipped 1
ℹ todo 0
ℹ duration_ms 26125.557169

✖ failing tests:

test at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:831:15
✖ a Ctrl-C at a terminal also stops a recorded process outside the terminal's group (2141.87416ms)
  AssertionError [ERR_ASSERTION]: one TERM and no INT for the orphan
  + actual - expected
  
  + 'SIGINT\n'
  - 'SIGTERM\n'
        ^
  
      at <anonymous> (/home/user/bkit/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2560:12)
      at async Test.run (node:internal/test_runner/test:1409:7)
      at async Suite.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: 'SIGINT\n',
    expected: 'SIGTERM\n',
    operator: 'strictEqual',
    diff: 'simple'
  }

test at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:831:15
✖ a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM (3642.632196ms)
  AssertionError [ERR_ASSERTION]: ^C
  + actual - expected
  
  + 'still waiting after 2000 ms'
  - 130
  
      at <anonymous> (/home/user/bkit/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2603:12)
      at async Test.run (node:internal/test_runner/test:1409:7)
      at async Suite.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: 'still waiting after 2000 ms',
    expected: 130,
    operator: 'strictEqual',
    diff: 'simple'
  }
 ELIFECYCLE  Command failed with exit code 1.
```
