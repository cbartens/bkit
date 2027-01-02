Enforced: true
Red: 1
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1399-cloud-code-push-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 8 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "a Ctrl-C ends the wrapper when the program that started it dies at once and the shell takes the terminal back" | red | failure: the wrapper still waits for `sleep 25` 8 seconds after the Ctrl-C true !== false |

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
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (222.738078ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (209.477409ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (198.036377ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (440.982847ms)
    ✔ direct cancellation waits for SIGTERM cleanup (99.445825ms)
    ✔ shell cancellation waits for SIGTERM cleanup (116.551407ms)
    ✔ direct cancellation waits for SIGINT cleanup (94.827599ms)
    ✔ shell cancellation waits for SIGINT cleanup (145.854387ms)
    ✔ direct cancellation waits for SIGHUP cleanup (92.588591ms)
    ✔ shell cancellation waits for SIGHUP cleanup (136.244158ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (192.052581ms)
    ✔ direct cancellation preserves a nested machine-lock owner (420.026184ms)
    ✔ shell cancellation preserves a nested machine-lock owner (431.935689ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (434.722455ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (94.250663ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (700.136256ms)
    ✖ a Ctrl-C ends the wrapper when the program that started it dies at once and the shell takes the terminal back (10139.971766ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (53.636385ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (148.639528ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (54.125331ms)
  ✖ live-process (14429.429058ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (3307.776689ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (11610.261358ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (210.20723ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (561.698728ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3222.701685ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (393.133807ms)
    ✔ preserves arguments, output and nonzero exit status (59.076633ms)
    ✔ runs an entire shell chain and retains its failure (44.397265ms)
    ✔ reports a missing command as 127 (34.7195ms)
    ✔ requires a command (31.933728ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1156.138024ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (89.711961ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (44.941082ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1199.425967ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1162.290562ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (33.066524ms)
    ✔ --hold-s and --grace-s need whole numbers (131.10053ms)
    ﹣ holds a real macOS assertion only while the command runs (0.240389ms) # SKIP
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (4016.450893ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (3911.326845ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3343.855994ms)
  ✔ worker-pool (18939.925654ms)
  ✔ ships a command-scoped sleep prevention wrapper (25.753871ms)
✖ bkit-test-awake (18944.33058ms)
ℹ tests 42
ℹ suites 3
ℹ pass 40
ℹ fail 1
ℹ cancelled 0
ℹ skipped 1
ℹ todo 0
ℹ duration_ms 19069.021191

✖ failing tests:

test at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:829:15
✖ a Ctrl-C ends the wrapper when the program that started it dies at once and the shell takes the terminal back (10139.971766ms)
  AssertionError [ERR_ASSERTION]: the wrapper still waits for `sleep 25` 8 seconds after the Ctrl-C
  
  
  true !== false
  
      at <anonymous> (/home/user/bkit/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2381:12)
      at async Test.run (node:internal/test_runner/test:1409:7)
      at async Suite.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: true,
    expected: false,
    operator: 'strictEqual',
    diff: 'simple'
  }
 ELIFECYCLE  Command failed with exit code 1.
```
