Enforced: true
Red: 8
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202611/1103-shell-cancellation-test-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 3 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "cancellation diagnostics test cleans up inner detached processes when the nested run times out" | red | failure: detached wrapper must be cleaned up true !== false |
| 3 | `scripts/ci/bkit-test-awake.test.mjs` "cancellation diagnostics test cleans up inner detached processes when the nested run times out" | red | failure: detached wrapper must be cleaned up true !== false |
| 4 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "cancellation fixture reports exit state and markers when a failed wrapper exits without stderr" | red | failure: The input did not match the regular expression /wrapper pid=\d+ exit=23 signal=null/. Input: '✖ direct cancellation waits for SIGTERM cleanup (107.939875ms)\n' + 'ℹ tests 1\n' + 'ℹ suites 0\n' + 'ℹ pass 0\n' + 'ℹ fail 1\n' + 'ℹ cancelled 0\n' + 'ℹ skipped 0\n' + 'ℹ todo 0\n' + 'ℹ duration_ms 142.961083\n' + '\n' + '✖ failing tests:\n' + '\n' + 'test at ../../.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:653:5\n' + '✖ direct cancellation waits for SIGTERM cleanup (107.939875ms)\n' + ' AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:\n' + ' \n' + ' 23 !== 0\n' + ' \n' + ' at TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:678:16)\n' + ' at async Test.run (node:internal/test_runner/test:1313:7)\n' + ' at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {\n' + ' generatedMessage: true,\n' + &quot; code: 'ERR_ASSERTION',\n&quot; + ' actual: 23,\n' + ' expected: 0,\n' + &quot; operator: 'strictEqual',\n&quot; + &quot; diff: 'simple'\n&quot; + ' }\n' |
| 4 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr" | red | failure: The input was expected to not match the regular expression /wrapper pid=/. Input: '✔ shell cancellation bounds persistent lookup failure and reports it (437.666167ms)\n' + 'ℹ wrapper pid=80306 exit=129 signal=null; worker={&quot;pid&quot;:80309,&quot;owner&quot;:0}; cancelled=false; finished=true\n' + 'bkit-test-awake: could not inspect shell commands; waiting for completion (status=17 signal=none error=none stderr=lookup-fixture-unavailable; status=17 signal=none error=none stderr=lookup-fixture-unavailable)\n' + '\n' + 'ℹ tests 1\n' + 'ℹ suites 0\n' + 'ℹ pass 1\n' + 'ℹ fail 0\n' + 'ℹ cancelled 0\n' + 'ℹ skipped 0\n' + 'ℹ todo 0\n' + 'ℹ duration_ms 469.769958\n' |
| 4 | `scripts/ci/bkit-test-awake.test.mjs` "cancellation fixture reports exit state and markers when a failed wrapper exits without stderr" | red | failure: The input did not match the regular expression /wrapper pid=\d+ exit=23 signal=null/. Input: '✖ direct cancellation waits for SIGTERM cleanup (109.694125ms)\n' + 'ℹ tests 1\n' + 'ℹ suites 0\n' + 'ℹ pass 0\n' + 'ℹ fail 1\n' + 'ℹ cancelled 0\n' + 'ℹ skipped 0\n' + 'ℹ todo 0\n' + 'ℹ duration_ms 143.704625\n' + '\n' + '✖ failing tests:\n' + '\n' + 'test at ../../scripts/ci/bkit-test-awake.test.mjs:653:5\n' + '✖ direct cancellation waits for SIGTERM cleanup (109.694125ms)\n' + ' AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:\n' + ' \n' + ' 23 !== 0\n' + ' \n' + ' at TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:678:16)\n' + ' at process.processTicksAndRejections (node:internal/process/task_queues:104:5)\n' + ' at async Test.run (node:internal/test_runner/test:1313:7)\n' + ' at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {\n' + ' generatedMessage: true,\n' + &quot; code: 'ERR_ASSERTION',\n&quot; + ' actual: 23,\n' + ' expected: 0,\n' + &quot; operator: 'strictEqual',\n&quot; + &quot; diff: 'simple'\n&quot; + ' }\n' |
| 4 | `scripts/ci/bkit-test-awake.test.mjs` "cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr" | red | failure: The input was expected to not match the regular expression /wrapper pid=/. Input: '✔ shell cancellation bounds persistent lookup failure and reports it (438.903166ms)\n' + 'ℹ wrapper pid=82035 exit=129 signal=null; worker={&quot;pid&quot;:82038,&quot;owner&quot;:0}; cancelled=false; finished=true\n' + 'bkit-test-awake: could not inspect shell commands; waiting for completion (status=17 signal=none error=none stderr=lookup-fixture-unavailable; status=17 signal=none error=none stderr=lookup-fixture-unavailable)\n' + '\n' + 'ℹ tests 1\n' + 'ℹ suites 0\n' + 'ℹ pass 1\n' + 'ℹ fail 0\n' + 'ℹ cancelled 0\n' + 'ℹ skipped 0\n' + 'ℹ todo 0\n' + 'ℹ duration_ms 471.003166\n' |
| 5 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element" | red | failure: The input did not match the regular expression /wrapper\b[^\n]*\bpid=\d+[^\n]*\bexit=null[^\n]*\bsignal=null/i. Input: '\n' + '[Error [ERR_TEST_FAILURE]: timed out waiting for worker cancellation] {\n' + &quot; code: 'ERR_TEST_FAILURE',\n&quot; + &quot; failureType: 'testCodeFailure',\n&quot; + ' cause: AssertionError [ERR_ASSERTION]: timed out waiting for worker cancellation\n' + ' at until (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:20:10)\n' + ' at async TestContext.&lt;anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:672:9)\n' + ' at async Test.run (node:internal/test_runner/test:1313:7)\n' + ' at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {\n' + ' generatedMessage: false,\n' + &quot; code: 'ERR_ASSERTION',\n&quot; + ' actual: undefined,\n' + ' expected: undefined,\n' + &quot; operator: 'fail',\n&quot; + &quot; diff: 'simple'\n&quot; + ' }\n' + '}\n' + '\t\t' |
| 5 | `scripts/ci/bkit-test-awake.test.mjs` "cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element" | red | failure: The input did not match the regular expression /wrapper\b[^\n]*\bpid=\d+[^\n]*\bexit=null[^\n]*\bsignal=null/i. Input: '\n' + '[Error [ERR_TEST_FAILURE]: timed out waiting for worker cancellation] {\n' + &quot; code: 'ERR_TEST_FAILURE',\n&quot; + &quot; failureType: 'testCodeFailure',\n&quot; + ' cause: AssertionError [ERR_ASSERTION]: timed out waiting for worker cancellation\n' + ' at until (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:20:10)\n' + ' at async TestContext.&lt;anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:672:9)\n' + ' at async Test.run (node:internal/test_runner/test:1313:7)\n' + ' at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {\n' + ' generatedMessage: false,\n' + &quot; code: 'ERR_ASSERTION',\n&quot; + ' actual: undefined,\n' + ' expected: undefined,\n' + &quot; operator: 'fail',\n&quot; + &quot; diff: 'simple'\n&quot; + ' }\n' + '}\n' + '\t\t' |

## Gaps

None.

## Lint output — `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/templates/scripts/ci/bkit-test-awake.test.mjs

Finished in 5ms on 0 files with 5 rules using 10 threads.
```

## Runner output — `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/templates/scripts/ci/bkit-test-awake.test.mjs

✔ shell cancellation retries an unavailable first lookup for SIGTERM (185.842ms)
✔ shell cancellation retries an unavailable first lookup for SIGINT (208.167916ms)
✔ shell cancellation retries an unavailable first lookup for SIGHUP (207.240166ms)
✔ shell cancellation bounds persistent lookup failure and reports it (469.983833ms)
ℹ wrapper pid=80174 exit=129 signal=null; worker={"pid":80177,"owner":0}; cancelled=false; finished=true
bkit-test-awake: could not inspect shell commands; waiting for completion (status=17 signal=none error=none stderr=lookup-fixture-unavailable; status=17 signal=none error=none stderr=lookup-fixture-unavailable)

✔ cancellation fixture reports captured wrapper diagnostics on failure (3409.118791ms)
✖ cancellation diagnostics test cleans up inner detached processes when the nested run times out (8127.964917ms)
✖ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (181.132458ms)
✖ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (493.476042ms)
✖ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3417.551208ms)
✔ direct cancellation waits for SIGTERM cleanup (123.903208ms)
✔ shell cancellation waits for SIGTERM cleanup (165.944666ms)
✔ direct cancellation waits for SIGINT cleanup (86.888208ms)
✔ shell cancellation waits for SIGINT cleanup (143.877708ms)
✔ direct cancellation waits for SIGHUP cleanup (84.605459ms)
✔ shell cancellation waits for SIGHUP cleanup (142.299917ms)
✔ shell cancellation reads complete readiness JSON when publication is interrupted (395.6225ms)
✔ shell cancellation follows a worker orphaned by a nested shell (235.25025ms)
ℹ wrapper pid=80524 exit=143 signal=null; worker={"pid":80528,"owner":0}; cancelled=true; finished=true
Terminated: 15

✔ direct cancellation preserves a nested machine-lock owner (421.124042ms)
ℹ wrapper pid=80550 exit=143 signal=null; worker={"pid":80591,"owner":80566}; cancelled=false; finished=true
[machine-lock] cancellation requested; waiting for awake cleanup to finish before releasing its lock

✔ shell cancellation preserves a nested machine-lock owner (439.196709ms)
ℹ wrapper pid=80694 exit=143 signal=null; worker={"pid":80722,"owner":80697}; cancelled=false; finished=true
[machine-lock] cancellation requested; waiting for awake cleanup to finish before releasing its lock

✔ nested shell cancellation preserves a nested machine-lock owner (438.353208ms)
ℹ wrapper pid=80829 exit=143 signal=null; worker={"pid":80858,"owner":80833}; cancelled=false; finished=true
Terminated: 15
[machine-lock] cancellation requested; waiting for awake cleanup to finish before releasing its lock

✔ a hard process-group timeout reaches a shell command during cleanup (67.722708ms)
✔ ships a command-scoped sleep prevention wrapper (0.059292ms)
✔ preserves arguments, output and nonzero exit status (40.73125ms)
✔ runs an entire shell chain and retains its failure (23.691333ms)
✔ reports a missing command as 127 (22.556791ms)
✔ requires a command (20.18925ms)
✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1216.179542ms)
✔ --hold-s passes on the exit status and output of a command that finishes first (108.72375ms)
✔ --pass-fds hands the command the listed descriptors beyond stdio (46.706791ms)
✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1274.773625ms)
✔ --stopped-file that cannot be written still stops the command at the hold limit (1212.94925ms)
✔ --pass-fds naming a descriptor that is not open fails with the usage error (28.04025ms)
✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (705.146709ms)
✔ --hold-s and --grace-s need whole numbers (87.96ms)
✔ non-macOS platform selection runs commands without sleep prevention (40.7235ms)
✔ hard timeout escalation reaches a command that ignores TERM (140.360375ms)
✔ forwards POSIX cancellation to the command and releases the assertion (50.806583ms)
✔ holds a real macOS assertion only while the command runs (58.506625ms)
ℹ tests 38
ℹ suites 0
ℹ pass 34
ℹ fail 4
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 24555.319

✖ failing tests:

test at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:306:1
✖ cancellation diagnostics test cleans up inner detached processes when the nested run times out (8127.964917ms)
  AssertionError [ERR_ASSERTION]: detached wrapper must be cleaned up
  
  true !== false
  
      at TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:426:12)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: true,
    expected: false,
    operator: 'strictEqual',
    diff: 'simple'
  }

test at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:436:1
✖ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (181.132458ms)
  AssertionError [ERR_ASSERTION]: The input did not match the regular expression /wrapper pid=\d+ exit=23 signal=null/. Input:
  
  '✖ direct cancellation waits for SIGTERM cleanup (107.939875ms)\n' +
    'ℹ tests 1\n' +
    'ℹ suites 0\n' +
    'ℹ pass 0\n' +
    'ℹ fail 1\n' +
    'ℹ cancelled 0\n' +
    'ℹ skipped 0\n' +
    'ℹ todo 0\n' +
    'ℹ duration_ms 142.961083\n' +
    '\n' +
    '✖ failing tests:\n' +
    '\n' +
    'test at ../../.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:653:5\n' +
    '✖ direct cancellation waits for SIGTERM cleanup (107.939875ms)\n' +
    '  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:\n' +
    '  \n' +
    '  23 !== 0\n' +
    '  \n' +
    '      at TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:678:16)\n' +
    '      at async Test.run (node:internal/test_runner/test:1313:7)\n' +
    '      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {\n' +
    '    generatedMessage: true,\n' +
    "    code: 'ERR_ASSERTION',\n" +
    '    actual: 23,\n' +
    '    expected: 0,\n' +
    "    operator: 'strictEqual',\n" +
    "    diff: 'simple'\n" +
    '  }\n'
  
      at TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:512:12)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: "✖ direct cancellation waits for SIGTERM cleanup (107.939875ms)\nℹ tests 1\nℹ suites 0\nℹ pass 0\nℹ fail 1\nℹ cancelled 0\nℹ skipped 0\nℹ todo 0\nℹ duration_ms 142.961083\n\n✖ failing tests:\n\ntest at ../../.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:653:5\n✖ direct cancellation waits for SIGTERM cleanup (107.939875ms)\n  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:\n  \n  23 !== 0\n  \n      at TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:678:16)\n      at async Test.run (node:internal/test_runner/test:1313:7)\n      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {\n    generatedMessage: true,\n    code: 'ERR_ASSERTION',\n    actual: 23,\n    expected: 0,\n    operator: 'strictEqual',\n    diff: 'simple'\n  }\n",
    expected: /wrapper pid=\d+ exit=23 signal=null/,
    operator: 'match',
    diff: 'simple'
  }

test at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:519:1
✖ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (493.476042ms)
  AssertionError [ERR_ASSERTION]: The input was expected to not match the regular expression /wrapper pid=/. Input:
  
  '✔ shell cancellation bounds persistent lookup failure and reports it (437.666167ms)\n' +
    'ℹ wrapper pid=80306 exit=129 signal=null; worker={"pid":80309,"owner":0}; cancelled=false; finished=true\n' +
    'bkit-test-awake: could not inspect shell commands; waiting for completion (status=17 signal=none error=none stderr=lookup-fixture-unavailable; status=17 signal=none error=none stderr=lookup-fixture-unavailable)\n' +
    '\n' +
    'ℹ tests 1\n' +
    'ℹ suites 0\n' +
    'ℹ pass 1\n' +
    'ℹ fail 0\n' +
    'ℹ cancelled 0\n' +
    'ℹ skipped 0\n' +
    'ℹ todo 0\n' +
    'ℹ duration_ms 469.769958\n'
  
      at TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:550:12)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: '✔ shell cancellation bounds persistent lookup failure and reports it (437.666167ms)\nℹ wrapper pid=80306 exit=129 signal=null; worker={"pid":80309,"owner":0}; cancelled=false; finished=true\nbkit-test-awake: could not inspect shell commands; waiting for completion (status=17 signal=none error=none stderr=lookup-fixture-unavailable; status=17 signal=none error=none stderr=lookup-fixture-unavailable)\n\nℹ tests 1\nℹ suites 0\nℹ pass 1\nℹ fail 0\nℹ cancelled 0\nℹ skipped 0\nℹ todo 0\nℹ duration_ms 469.769958\n',
    expected: /wrapper pid=/,
    operator: 'doesNotMatch',
    diff: 'simple'
  }

test at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:555:1
✖ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3417.551208ms)
  AssertionError [ERR_ASSERTION]: The input did not match the regular expression /wrapper\b[^\n]*\bpid=\d+[^\n]*\bexit=null[^\n]*\bsignal=null/i. Input:
  
  '\n' +
    '[Error [ERR_TEST_FAILURE]: timed out waiting for worker cancellation] {\n' +
    "  code: 'ERR_TEST_FAILURE',\n" +
    "  failureType: 'testCodeFailure',\n" +
    '  cause: AssertionError [ERR_ASSERTION]: timed out waiting for worker cancellation\n' +
    '      at until (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:20:10)\n' +
    '      at async TestContext.&lt;anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:672:9)\n' +
    '      at async Test.run (node:internal/test_runner/test:1313:7)\n' +
    '      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {\n' +
    '    generatedMessage: false,\n' +
    "    code: 'ERR_ASSERTION',\n" +
    '    actual: undefined,\n' +
    '    expected: undefined,\n' +
    "    operator: 'fail',\n" +
    "    diff: 'simple'\n" +
    '  }\n' +
    '}\n' +
    '\t\t'
  
      at TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:642:12)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: "\n[Error [ERR_TEST_FAILURE]: timed out waiting for worker cancellation] {\n  code: 'ERR_TEST_FAILURE',\n  failureType: 'testCodeFailure',\n  cause: AssertionError [ERR_ASSERTION]: timed out waiting for worker cancellation\n      at until (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:20:10)\n      at async TestContext.&lt;anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:672:9)\n      at async Test.run (node:internal/test_runner/test:1313:7)\n      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {\n    generatedMessage: false,\n    code: 'ERR_ASSERTION',\n    actual: undefined,\n    expected: undefined,\n    operator: 'fail',\n    diff: 'simple'\n  }\n}\n\t\t",
    expected: /wrapper\b[^\n]*\bpid=\d+[^\n]*\bexit=null[^\n]*\bsignal=null/i,
    operator: 'match',
    diff: 'simple'
  }
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `scripts/ci/bkit-test-awake.test.mjs`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern scripts/ci/bkit-test-awake.test.mjs

Finished in 2ms on 0 files with 5 rules using 10 threads.
```

## Runner output — `scripts/ci/bkit-test-awake.test.mjs`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs scripts/ci/bkit-test-awake.test.mjs

✔ shell cancellation retries an unavailable first lookup for SIGTERM (184.137042ms)
✔ shell cancellation retries an unavailable first lookup for SIGINT (205.390541ms)
✔ shell cancellation retries an unavailable first lookup for SIGHUP (205.685291ms)
✔ shell cancellation bounds persistent lookup failure and reports it (469.291916ms)
ℹ wrapper pid=81362 exit=129 signal=null; worker={"pid":81365,"owner":0}; cancelled=false; finished=true
bkit-test-awake: could not inspect shell commands; waiting for completion (status=17 signal=none error=none stderr=lookup-fixture-unavailable; status=17 signal=none error=none stderr=lookup-fixture-unavailable)

✔ cancellation fixture reports captured wrapper diagnostics on failure (3409.204959ms)
✖ cancellation diagnostics test cleans up inner detached processes when the nested run times out (8128.081667ms)
✖ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (182.006708ms)
✖ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (496.034375ms)
✖ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3417.933125ms)
✔ direct cancellation waits for SIGTERM cleanup (126.235209ms)
✔ shell cancellation waits for SIGTERM cleanup (140.476625ms)
✔ direct cancellation waits for SIGINT cleanup (82.919625ms)
✔ shell cancellation waits for SIGINT cleanup (143.723042ms)
✔ direct cancellation waits for SIGHUP cleanup (83.384833ms)
✔ shell cancellation waits for SIGHUP cleanup (141.6415ms)
✔ shell cancellation reads complete readiness JSON when publication is interrupted (398.209167ms)
✔ shell cancellation follows a worker orphaned by a nested shell (212.928958ms)
ℹ wrapper pid=82247 exit=143 signal=null; worker={"pid":82251,"owner":0}; cancelled=true; finished=true
Terminated: 15

✔ direct cancellation preserves a nested machine-lock owner (393.389083ms)
ℹ wrapper pid=82273 exit=143 signal=null; worker={"pid":82312,"owner":82287}; cancelled=false; finished=true
[machine-lock] cancellation requested; waiting for awake cleanup to finish before releasing its lock

✔ shell cancellation preserves a nested machine-lock owner (437.942625ms)
ℹ wrapper pid=82414 exit=143 signal=null; worker={"pid":82442,"owner":82417}; cancelled=false; finished=true
[machine-lock] cancellation requested; waiting for awake cleanup to finish before releasing its lock

✔ nested shell cancellation preserves a nested machine-lock owner (442.318125ms)
ℹ wrapper pid=82549 exit=143 signal=null; worker={"pid":82578,"owner":82553}; cancelled=false; finished=true
Terminated: 15
[machine-lock] cancellation requested; waiting for awake cleanup to finish before releasing its lock

✔ a hard process-group timeout reaches a shell command during cleanup (68.570041ms)
✔ ships a command-scoped sleep prevention wrapper (0.062167ms)
✔ preserves arguments, output and nonzero exit status (39.392917ms)
✔ runs an entire shell chain and retains its failure (24.053958ms)
✔ reports a missing command as 127 (23.709834ms)
✔ requires a command (19.5665ms)
✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1190.213416ms)
✔ --hold-s passes on the exit status and output of a command that finishes first (104.307625ms)
✔ --pass-fds hands the command the listed descriptors beyond stdio (49.524125ms)
✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1277.470583ms)
✔ --stopped-file that cannot be written still stops the command at the hold limit (1208.533292ms)
✔ --pass-fds naming a descriptor that is not open fails with the usage error (26.712333ms)
✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (702.86ms)
✔ --hold-s and --grace-s need whole numbers (87.071541ms)
✔ non-macOS platform selection runs commands without sleep prevention (39.544042ms)
✔ hard timeout escalation reaches a command that ignores TERM (139.897ms)
✔ forwards POSIX cancellation to the command and releases the assertion (50.399583ms)
✔ holds a real macOS assertion only while the command runs (57.909875ms)
ℹ tests 38
ℹ suites 0
ℹ pass 34
ℹ fail 4
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 24440.972875

✖ failing tests:

test at scripts/ci/bkit-test-awake.test.mjs:306:1
✖ cancellation diagnostics test cleans up inner detached processes when the nested run times out (8128.081667ms)
  AssertionError [ERR_ASSERTION]: detached wrapper must be cleaned up
  
  true !== false
  
      at TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:426:12)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: true,
    expected: false,
    operator: 'strictEqual',
    diff: 'simple'
  }

test at scripts/ci/bkit-test-awake.test.mjs:436:1
✖ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (182.006708ms)
  AssertionError [ERR_ASSERTION]: The input did not match the regular expression /wrapper pid=\d+ exit=23 signal=null/. Input:
  
  '✖ direct cancellation waits for SIGTERM cleanup (109.694125ms)\n' +
    'ℹ tests 1\n' +
    'ℹ suites 0\n' +
    'ℹ pass 0\n' +
    'ℹ fail 1\n' +
    'ℹ cancelled 0\n' +
    'ℹ skipped 0\n' +
    'ℹ todo 0\n' +
    'ℹ duration_ms 143.704625\n' +
    '\n' +
    '✖ failing tests:\n' +
    '\n' +
    'test at ../../scripts/ci/bkit-test-awake.test.mjs:653:5\n' +
    '✖ direct cancellation waits for SIGTERM cleanup (109.694125ms)\n' +
    '  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:\n' +
    '  \n' +
    '  23 !== 0\n' +
    '  \n' +
    '      at TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:678:16)\n' +
    '      at process.processTicksAndRejections (node:internal/process/task_queues:104:5)\n' +
    '      at async Test.run (node:internal/test_runner/test:1313:7)\n' +
    '      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {\n' +
    '    generatedMessage: true,\n' +
    "    code: 'ERR_ASSERTION',\n" +
    '    actual: 23,\n' +
    '    expected: 0,\n' +
    "    operator: 'strictEqual',\n" +
    "    diff: 'simple'\n" +
    '  }\n'
  
      at TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:512:12)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: "✖ direct cancellation waits for SIGTERM cleanup (109.694125ms)\nℹ tests 1\nℹ suites 0\nℹ pass 0\nℹ fail 1\nℹ cancelled 0\nℹ skipped 0\nℹ todo 0\nℹ duration_ms 143.704625\n\n✖ failing tests:\n\ntest at ../../scripts/ci/bkit-test-awake.test.mjs:653:5\n✖ direct cancellation waits for SIGTERM cleanup (109.694125ms)\n  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:\n  \n  23 !== 0\n  \n      at TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:678:16)\n      at process.processTicksAndRejections (node:internal/process/task_queues:104:5)\n      at async Test.run (node:internal/test_runner/test:1313:7)\n      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {\n    generatedMessage: true,\n    code: 'ERR_ASSERTION',\n    actual: 23,\n    expected: 0,\n    operator: 'strictEqual',\n    diff: 'simple'\n  }\n",
    expected: /wrapper pid=\d+ exit=23 signal=null/,
    operator: 'match',
    diff: 'simple'
  }

test at scripts/ci/bkit-test-awake.test.mjs:519:1
✖ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (496.034375ms)
  AssertionError [ERR_ASSERTION]: The input was expected to not match the regular expression /wrapper pid=/. Input:
  
  '✔ shell cancellation bounds persistent lookup failure and reports it (438.903166ms)\n' +
    'ℹ wrapper pid=82035 exit=129 signal=null; worker={"pid":82038,"owner":0}; cancelled=false; finished=true\n' +
    'bkit-test-awake: could not inspect shell commands; waiting for completion (status=17 signal=none error=none stderr=lookup-fixture-unavailable; status=17 signal=none error=none stderr=lookup-fixture-unavailable)\n' +
    '\n' +
    'ℹ tests 1\n' +
    'ℹ suites 0\n' +
    'ℹ pass 1\n' +
    'ℹ fail 0\n' +
    'ℹ cancelled 0\n' +
    'ℹ skipped 0\n' +
    'ℹ todo 0\n' +
    'ℹ duration_ms 471.003166\n'
  
      at TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:550:12)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: '✔ shell cancellation bounds persistent lookup failure and reports it (438.903166ms)\nℹ wrapper pid=82035 exit=129 signal=null; worker={"pid":82038,"owner":0}; cancelled=false; finished=true\nbkit-test-awake: could not inspect shell commands; waiting for completion (status=17 signal=none error=none stderr=lookup-fixture-unavailable; status=17 signal=none error=none stderr=lookup-fixture-unavailable)\n\nℹ tests 1\nℹ suites 0\nℹ pass 1\nℹ fail 0\nℹ cancelled 0\nℹ skipped 0\nℹ todo 0\nℹ duration_ms 471.003166\n',
    expected: /wrapper pid=/,
    operator: 'doesNotMatch',
    diff: 'simple'
  }

test at scripts/ci/bkit-test-awake.test.mjs:555:1
✖ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3417.933125ms)
  AssertionError [ERR_ASSERTION]: The input did not match the regular expression /wrapper\b[^\n]*\bpid=\d+[^\n]*\bexit=null[^\n]*\bsignal=null/i. Input:
  
  '\n' +
    '[Error [ERR_TEST_FAILURE]: timed out waiting for worker cancellation] {\n' +
    "  code: 'ERR_TEST_FAILURE',\n" +
    "  failureType: 'testCodeFailure',\n" +
    '  cause: AssertionError [ERR_ASSERTION]: timed out waiting for worker cancellation\n' +
    '      at until (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:20:10)\n' +
    '      at async TestContext.&lt;anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:672:9)\n' +
    '      at async Test.run (node:internal/test_runner/test:1313:7)\n' +
    '      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {\n' +
    '    generatedMessage: false,\n' +
    "    code: 'ERR_ASSERTION',\n" +
    '    actual: undefined,\n' +
    '    expected: undefined,\n' +
    "    operator: 'fail',\n" +
    "    diff: 'simple'\n" +
    '  }\n' +
    '}\n' +
    '\t\t'
  
      at TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:642:12)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: "\n[Error [ERR_TEST_FAILURE]: timed out waiting for worker cancellation] {\n  code: 'ERR_TEST_FAILURE',\n  failureType: 'testCodeFailure',\n  cause: AssertionError [ERR_ASSERTION]: timed out waiting for worker cancellation\n      at until (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:20:10)\n      at async TestContext.&lt;anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:672:9)\n      at async Test.run (node:internal/test_runner/test:1313:7)\n      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {\n    generatedMessage: false,\n    code: 'ERR_ASSERTION',\n    actual: undefined,\n    expected: undefined,\n    operator: 'fail',\n    diff: 'simple'\n  }\n}\n\t\t",
    expected: /wrapper\b[^\n]*\bpid=\d+[^\n]*\bexit=null[^\n]*\bsignal=null/i,
    operator: 'match',
    diff: 'simple'
  }
 ELIFECYCLE  Command failed with exit code 1.
```
