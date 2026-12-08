Enforced: true
Red: 10
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202611/1103-shell-cancellation-test-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "shell cancellation retries an unavailable first lookup for SIGTERM" | red | failure: timed out waiting for worker cancellation |
| 1 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "shell cancellation retries an unavailable first lookup for SIGINT" | red | failure: timed out waiting for worker cancellation |
| 1 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "shell cancellation retries an unavailable first lookup for SIGHUP" | red | failure: timed out waiting for worker cancellation |
| 1 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "shell cancellation bounds persistent lookup failure and reports it" | red | failure: timed out waiting for bounded lookup retry |
| 1 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "cancellation fixture reports captured wrapper diagnostics on failure" | red | failure: The input did not match the regular expression /lookup-fixture-unavailable/. Input: '✖ shell cancellation waits for SIGHUP cleanup (3353.009583ms)\n' + 'ℹ tests 1\n' + 'ℹ suites 0\n' + 'ℹ pass 0\n' + 'ℹ fail 1\n' + 'ℹ cancelled 0\n' + 'ℹ skipped 0\n' + 'ℹ todo 0\n' + 'ℹ duration_ms 3401.933875\n' + '\n' + '✖ failing tests:\n' + '\n' + 'test at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:297:5\n' + '✖ shell cancellation waits for SIGHUP cleanup (3353.009583ms)\n' + ' AssertionError [ERR_ASSERTION]: timed out waiting for worker cancellation\n' + ' at until (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:20:10)\n' + ' at async TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:316:9)\n' + ' at async Test.run (node:internal/test_runner/test:1313:7)\n' + ' at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {\n' + ' generatedMessage: false,\n' + &quot; code: 'ERR_ASSERTION',\n&quot; + ' actual: undefined,\n' + ' expected: undefined,\n' + &quot; operator: 'fail',\n&quot; + &quot; diff: 'simple'\n&quot; + ' }\n' |
| 1 | `scripts/ci/bkit-test-awake.test.mjs` "shell cancellation retries an unavailable first lookup for SIGTERM" | red | failure: timed out waiting for worker cancellation |
| 1 | `scripts/ci/bkit-test-awake.test.mjs` "shell cancellation retries an unavailable first lookup for SIGINT" | red | failure: timed out waiting for worker cancellation |
| 1 | `scripts/ci/bkit-test-awake.test.mjs` "shell cancellation retries an unavailable first lookup for SIGHUP" | red | failure: timed out waiting for worker cancellation |
| 1 | `scripts/ci/bkit-test-awake.test.mjs` "shell cancellation bounds persistent lookup failure and reports it" | red | failure: timed out waiting for bounded lookup retry |
| 1 | `scripts/ci/bkit-test-awake.test.mjs` "cancellation fixture reports captured wrapper diagnostics on failure" | red | failure: The input did not match the regular expression /lookup-fixture-unavailable/. Input: '✖ shell cancellation waits for SIGHUP cleanup (3339.142041ms)\n' + 'ℹ tests 1\n' + 'ℹ suites 0\n' + 'ℹ pass 0\n' + 'ℹ fail 1\n' + 'ℹ cancelled 0\n' + 'ℹ skipped 0\n' + 'ℹ todo 0\n' + 'ℹ duration_ms 3387.796084\n' + '\n' + '✖ failing tests:\n' + '\n' + 'test at scripts/ci/bkit-test-awake.test.mjs:297:5\n' + '✖ shell cancellation waits for SIGHUP cleanup (3339.142041ms)\n' + ' AssertionError [ERR_ASSERTION]: timed out waiting for worker cancellation\n' + ' at until (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:20:10)\n' + ' at async TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:316:9)\n' + ' at async Test.run (node:internal/test_runner/test:1313:7)\n' + ' at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {\n' + ' generatedMessage: false,\n' + &quot; code: 'ERR_ASSERTION',\n&quot; + ' actual: undefined,\n' + ' expected: undefined,\n' + &quot; operator: 'fail',\n&quot; + &quot; diff: 'simple'\n&quot; + ' }\n' |

## Gaps

None.

## Lint output — `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/templates/scripts/ci/bkit-test-awake.test.mjs

```

## Runner output — `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/templates/scripts/ci/bkit-test-awake.test.mjs

✖ shell cancellation retries an unavailable first lookup for SIGTERM (3390.596625ms)
✖ shell cancellation retries an unavailable first lookup for SIGINT (3323.103583ms)
✖ shell cancellation retries an unavailable first lookup for SIGHUP (3373.010708ms)
✖ shell cancellation bounds persistent lookup failure and reports it (3469.931208ms)
✖ cancellation fixture reports captured wrapper diagnostics on failure (3457.359208ms)
✔ direct cancellation waits for SIGTERM cleanup (124.015792ms)
✔ shell cancellation waits for SIGTERM cleanup (173.616ms)
✔ direct cancellation waits for SIGINT cleanup (109.726125ms)
✔ shell cancellation waits for SIGINT cleanup (183.768ms)
✔ direct cancellation waits for SIGHUP cleanup (109.838125ms)
✔ shell cancellation waits for SIGHUP cleanup (189.324417ms)
✔ shell cancellation reads complete readiness JSON when publication is interrupted (462.792292ms)
✔ shell cancellation follows a worker orphaned by a nested shell (370.299667ms)
✔ direct cancellation preserves a nested machine-lock owner (641.282375ms)
✔ shell cancellation preserves a nested machine-lock owner (555.431083ms)
✔ nested shell cancellation preserves a nested machine-lock owner (590.880083ms)
✔ a hard process-group timeout reaches a shell command during cleanup (94.378625ms)
✔ ships a command-scoped sleep prevention wrapper (0.071583ms)
✔ preserves arguments, output and nonzero exit status (61.6165ms)
✔ runs an entire shell chain and retains its failure (32.827167ms)
✔ reports a missing command as 127 (31.756709ms)
✔ requires a command (32.075833ms)
✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1255.091958ms)
✔ --hold-s passes on the exit status and output of a command that finishes first (132.554875ms)
✔ --pass-fds hands the command the listed descriptors beyond stdio (57.522625ms)
✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1252.059209ms)
✔ --stopped-file that cannot be written still stops the command at the hold limit (1207.65825ms)
✔ --pass-fds naming a descriptor that is not open fails with the usage error (27.555125ms)
✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (792.750375ms)
✔ --hold-s and --grace-s need whole numbers (181.339333ms)
✔ non-macOS platform selection runs commands without sleep prevention (100.0425ms)
✔ hard timeout escalation reaches a command that ignores TERM (221.24625ms)
✔ forwards POSIX cancellation to the command and releases the assertion (150.388333ms)
✔ holds a real macOS assertion only while the command runs (263.533959ms)
ℹ tests 34
ℹ suites 0
ℹ pass 29
ℹ fail 5
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 26487.5855

✖ failing tests:

test at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:199:1
✖ shell cancellation retries an unavailable first lookup for SIGTERM (3390.596625ms)
  AssertionError [ERR_ASSERTION]: timed out waiting for worker cancellation
      at until (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:20:10)
      at async assertLookupRetry (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:183:3)
      at async Test.run (node:internal/test_runner/test:1313:7)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: undefined,
    operator: 'fail',
    diff: 'simple'
  }

test at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:205:1
✖ shell cancellation retries an unavailable first lookup for SIGINT (3323.103583ms)
  AssertionError [ERR_ASSERTION]: timed out waiting for worker cancellation
      at until (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:20:10)
      at async assertLookupRetry (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:183:3)
      at async Test.run (node:internal/test_runner/test:1313:7)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: undefined,
    operator: 'fail',
    diff: 'simple'
  }

test at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:211:1
✖ shell cancellation retries an unavailable first lookup for SIGHUP (3373.010708ms)
  AssertionError [ERR_ASSERTION]: timed out waiting for worker cancellation
      at until (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:20:10)
      at async assertLookupRetry (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:183:3)
      at async Test.run (node:internal/test_runner/test:1313:7)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: undefined,
    operator: 'fail',
    diff: 'simple'
  }

test at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:217:1
✖ shell cancellation bounds persistent lookup failure and reports it (3469.931208ms)
  AssertionError [ERR_ASSERTION]: timed out waiting for bounded lookup retry
      at until (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:20:10)
      at async TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:226:5)
      at async Test.run (node:internal/test_runner/test:1313:7)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: undefined,
    operator: 'fail',
    diff: 'simple'
  }

test at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:258:1
✖ cancellation fixture reports captured wrapper diagnostics on failure (3457.359208ms)
  AssertionError [ERR_ASSERTION]: The input did not match the regular expression /lookup-fixture-unavailable/. Input:
  
  '✖ shell cancellation waits for SIGHUP cleanup (3353.009583ms)\n' +
    'ℹ tests 1\n' +
    'ℹ suites 0\n' +
    'ℹ pass 0\n' +
    'ℹ fail 1\n' +
    'ℹ cancelled 0\n' +
    'ℹ skipped 0\n' +
    'ℹ todo 0\n' +
    'ℹ duration_ms 3401.933875\n' +
    '\n' +
    '✖ failing tests:\n' +
    '\n' +
    'test at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:297:5\n' +
    '✖ shell cancellation waits for SIGHUP cleanup (3353.009583ms)\n' +
    '  AssertionError [ERR_ASSERTION]: timed out waiting for worker cancellation\n' +
    '      at until (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:20:10)\n' +
    '      at async TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:316:9)\n' +
    '      at async Test.run (node:internal/test_runner/test:1313:7)\n' +
    '      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {\n' +
    '    generatedMessage: false,\n' +
    "    code: 'ERR_ASSERTION',\n" +
    '    actual: undefined,\n' +
    '    expected: undefined,\n' +
    "    operator: 'fail',\n" +
    "    diff: 'simple'\n" +
    '  }\n'
  
      at TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:289:12)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: "✖ shell cancellation waits for SIGHUP cleanup (3353.009583ms)\nℹ tests 1\nℹ suites 0\nℹ pass 0\nℹ fail 1\nℹ cancelled 0\nℹ skipped 0\nℹ todo 0\nℹ duration_ms 3401.933875\n\n✖ failing tests:\n\ntest at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:297:5\n✖ shell cancellation waits for SIGHUP cleanup (3353.009583ms)\n  AssertionError [ERR_ASSERTION]: timed out waiting for worker cancellation\n      at until (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:20:10)\n      at async TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:316:9)\n      at async Test.run (node:internal/test_runner/test:1313:7)\n      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {\n    generatedMessage: false,\n    code: 'ERR_ASSERTION',\n    actual: undefined,\n    expected: undefined,\n    operator: 'fail',\n    diff: 'simple'\n  }\n",
    expected: /lookup-fixture-unavailable/,
    operator: 'match',
    diff: 'simple'
  }
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `scripts/ci/bkit-test-awake.test.mjs`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern scripts/ci/bkit-test-awake.test.mjs

```

## Runner output — `scripts/ci/bkit-test-awake.test.mjs`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs scripts/ci/bkit-test-awake.test.mjs

✖ shell cancellation retries an unavailable first lookup for SIGTERM (3455.149917ms)
✖ shell cancellation retries an unavailable first lookup for SIGINT (3409.159875ms)
✖ shell cancellation retries an unavailable first lookup for SIGHUP (3461.651ms)
✖ shell cancellation bounds persistent lookup failure and reports it (3460.582709ms)
✖ cancellation fixture reports captured wrapper diagnostics on failure (3430.603459ms)
✔ direct cancellation waits for SIGTERM cleanup (153.076958ms)
✔ shell cancellation waits for SIGTERM cleanup (269.019458ms)
✔ direct cancellation waits for SIGINT cleanup (140.999125ms)
✔ shell cancellation waits for SIGINT cleanup (249.038708ms)
✔ direct cancellation waits for SIGHUP cleanup (159.707167ms)
✔ shell cancellation waits for SIGHUP cleanup (268.476625ms)
✔ shell cancellation reads complete readiness JSON when publication is interrupted (547.870375ms)
✔ shell cancellation follows a worker orphaned by a nested shell (449.312625ms)
✔ direct cancellation preserves a nested machine-lock owner (740.651334ms)
✔ shell cancellation preserves a nested machine-lock owner (747.333292ms)
✔ nested shell cancellation preserves a nested machine-lock owner (923.417042ms)
✔ a hard process-group timeout reaches a shell command during cleanup (138.545416ms)
✔ ships a command-scoped sleep prevention wrapper (0.12925ms)
✔ preserves arguments, output and nonzero exit status (89.947833ms)
✔ runs an entire shell chain and retains its failure (54.739875ms)
✔ reports a missing command as 127 (92.32575ms)
✔ requires a command (70.725917ms)
✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1344.494709ms)
✔ --hold-s passes on the exit status and output of a command that finishes first (270.419583ms)
✔ --pass-fds hands the command the listed descriptors beyond stdio (136.110791ms)
✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1379.159583ms)
✔ --stopped-file that cannot be written still stops the command at the hold limit (1302.19225ms)
✔ --pass-fds naming a descriptor that is not open fails with the usage error (43.694125ms)
✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (913.472375ms)
✔ --hold-s and --grace-s need whole numbers (253.057084ms)
✔ non-macOS platform selection runs commands without sleep prevention (101.284208ms)
✔ hard timeout escalation reaches a command that ignores TERM (193.465792ms)
✔ forwards POSIX cancellation to the command and releases the assertion (105.965833ms)
✔ holds a real macOS assertion only while the command runs (133.25225ms)
ℹ tests 34
ℹ suites 0
ℹ pass 29
ℹ fail 5
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 28554.072584

✖ failing tests:

test at scripts/ci/bkit-test-awake.test.mjs:199:1
✖ shell cancellation retries an unavailable first lookup for SIGTERM (3455.149917ms)
  AssertionError [ERR_ASSERTION]: timed out waiting for worker cancellation
      at until (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:20:10)
      at async assertLookupRetry (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:183:3)
      at async Test.run (node:internal/test_runner/test:1313:7)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: undefined,
    operator: 'fail',
    diff: 'simple'
  }

test at scripts/ci/bkit-test-awake.test.mjs:205:1
✖ shell cancellation retries an unavailable first lookup for SIGINT (3409.159875ms)
  AssertionError [ERR_ASSERTION]: timed out waiting for worker cancellation
      at until (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:20:10)
      at async assertLookupRetry (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:183:3)
      at async Test.run (node:internal/test_runner/test:1313:7)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: undefined,
    operator: 'fail',
    diff: 'simple'
  }

test at scripts/ci/bkit-test-awake.test.mjs:211:1
✖ shell cancellation retries an unavailable first lookup for SIGHUP (3461.651ms)
  AssertionError [ERR_ASSERTION]: timed out waiting for worker cancellation
      at until (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:20:10)
      at async assertLookupRetry (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:183:3)
      at async Test.run (node:internal/test_runner/test:1313:7)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: undefined,
    operator: 'fail',
    diff: 'simple'
  }

test at scripts/ci/bkit-test-awake.test.mjs:217:1
✖ shell cancellation bounds persistent lookup failure and reports it (3460.582709ms)
  AssertionError [ERR_ASSERTION]: timed out waiting for bounded lookup retry
      at until (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:20:10)
      at async TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:226:5)
      at async Test.run (node:internal/test_runner/test:1313:7)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: undefined,
    operator: 'fail',
    diff: 'simple'
  }

test at scripts/ci/bkit-test-awake.test.mjs:258:1
✖ cancellation fixture reports captured wrapper diagnostics on failure (3430.603459ms)
  AssertionError [ERR_ASSERTION]: The input did not match the regular expression /lookup-fixture-unavailable/. Input:
  
  '✖ shell cancellation waits for SIGHUP cleanup (3339.142041ms)\n' +
    'ℹ tests 1\n' +
    'ℹ suites 0\n' +
    'ℹ pass 0\n' +
    'ℹ fail 1\n' +
    'ℹ cancelled 0\n' +
    'ℹ skipped 0\n' +
    'ℹ todo 0\n' +
    'ℹ duration_ms 3387.796084\n' +
    '\n' +
    '✖ failing tests:\n' +
    '\n' +
    'test at scripts/ci/bkit-test-awake.test.mjs:297:5\n' +
    '✖ shell cancellation waits for SIGHUP cleanup (3339.142041ms)\n' +
    '  AssertionError [ERR_ASSERTION]: timed out waiting for worker cancellation\n' +
    '      at until (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:20:10)\n' +
    '      at async TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:316:9)\n' +
    '      at async Test.run (node:internal/test_runner/test:1313:7)\n' +
    '      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {\n' +
    '    generatedMessage: false,\n' +
    "    code: 'ERR_ASSERTION',\n" +
    '    actual: undefined,\n' +
    '    expected: undefined,\n' +
    "    operator: 'fail',\n" +
    "    diff: 'simple'\n" +
    '  }\n'
  
      at TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:289:12)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: "✖ shell cancellation waits for SIGHUP cleanup (3339.142041ms)\nℹ tests 1\nℹ suites 0\nℹ pass 0\nℹ fail 1\nℹ cancelled 0\nℹ skipped 0\nℹ todo 0\nℹ duration_ms 3387.796084\n\n✖ failing tests:\n\ntest at scripts/ci/bkit-test-awake.test.mjs:297:5\n✖ shell cancellation waits for SIGHUP cleanup (3339.142041ms)\n  AssertionError [ERR_ASSERTION]: timed out waiting for worker cancellation\n      at until (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:20:10)\n      at async TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:316:9)\n      at async Test.run (node:internal/test_runner/test:1313:7)\n      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {\n    generatedMessage: false,\n    code: 'ERR_ASSERTION',\n    actual: undefined,\n    expected: undefined,\n    operator: 'fail',\n    diff: 'simple'\n  }\n",
    expected: /lookup-fixture-unavailable/,
    operator: 'match',
    diff: 'simple'
  }
 ELIFECYCLE  Command failed with exit code 1.
```
