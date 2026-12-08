
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/templates/scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-test-awake.test.mjs


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/templates/scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-test-awake.test.mjs

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test

No affected test files found, exiting with code 0

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1103-shell-cancellation-test/build-holistic-gate-3.log.reports/vitest-18557.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/test-file-script.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test

(node:21926) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:21926) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (79 tests) 109ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 71233ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 11704ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 1905ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 1659ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 1113ms
     ✓ node — with no report path the test file is left as it was 10588ms
     ✓ bats — with no report path the test file is left as it was 2832ms
     ✓ node — with no report path the test file is left as it was 2254ms
     ✓ vitest — with no report path the test file is left as it was 1708ms
     ✓ a run naming files of two kinds is refused as a usage error 759ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 1176ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1385ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 672ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 635ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 957ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 871ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 31010ms

 Test Files  2 passed (2)
      Tests  96 passed (96)
   Start at  14:43:56
   Duration  71.75s (tests 99%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1103-shell-cancellation-test/build-holistic-gate-3.log.reports/vitest-20751.xml

[bkit:gate:changed] named: node --test --test-timeout=180000 --test-force-exit .bkit/templates/scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-test-awake.test.mjs
▶ bkit-test-awake
  ✔ shell cancellation retries an unavailable first lookup for SIGTERM (2443.281ms)
  ✖ shell cancellation retries an unavailable first lookup for SIGINT (6995.7305ms)
  ℹ wrapper pid=75374 exit=null signal=null; worker={"pid":75500,"owner":0}; cancelled=false; finished=false
bkit-test-awake: could not inspect shell commands; waiting for completion (status=17 signal=none error=none stderr=lookup-fixture-unavailable; status=null signal=SIGTERM error=ETIMEDOUT stderr=)
  ✔ shell cancellation retries an unavailable first lookup for SIGHUP (2472.550667ms)
  ✔ shell cancellation bounds persistent lookup failure and reports it (1748.692125ms)
  ✔ cancellation fixture reports captured wrapper diagnostics on failure (5599.55525ms)
  ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (10675.290334ms)
  ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (1652.4425ms)
  ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (2292.685541ms)
  ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (4772.217458ms)
  ✔ direct cancellation waits for SIGTERM cleanup (359.987958ms)
  ✔ shell cancellation waits for SIGTERM cleanup (841.804583ms)
  ✔ direct cancellation waits for SIGINT cleanup (431.02925ms)
  ✔ shell cancellation waits for SIGINT cleanup (789.368ms)
  ✔ direct cancellation waits for SIGHUP cleanup (571.940292ms)
  ✔ shell cancellation waits for SIGHUP cleanup (695.114125ms)
  ✔ shell cancellation reads complete readiness JSON when publication is interrupted (1587.76975ms)
  ✔ shell cancellation follows a worker orphaned by a nested shell (886.688041ms)
  ✔ direct cancellation preserves a nested machine-lock owner (2165.827042ms)
  ✔ shell cancellation preserves a nested machine-lock owner (2532.741ms)
  ✔ nested shell cancellation preserves a nested machine-lock owner (2548.161959ms)
  ✔ a hard process-group timeout reaches a shell command during cleanup (1931.694625ms)
  ✔ ships a command-scoped sleep prevention wrapper (1.057833ms)
  ✔ preserves arguments, output and nonzero exit status (643.853208ms)
  ✔ runs an entire shell chain and retains its failure (374.426709ms)
  ✔ reports a missing command as 127 (459.758125ms)
  ✔ requires a command (487.540916ms)
  ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (2093.921792ms)
  ✔ --hold-s passes on the exit status and output of a command that finishes first (917.426083ms)
  ✔ --pass-fds hands the command the listed descriptors beyond stdio (412.088375ms)
  ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (2264.948166ms)
  ✔ --stopped-file that cannot be written still stops the command at the hold limit (2305.402083ms)
  ✔ --pass-fds naming a descriptor that is not open fails with the usage error (1694.101708ms)
  ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (1030.973875ms)
  ✔ --hold-s and --grace-s need whole numbers (1535.239459ms)
  ✔ non-macOS platform selection runs commands without sleep prevention (718.634584ms)
  ✔ hard timeout escalation reaches a command that ignores TERM (298.643084ms)
  ✔ forwards POSIX cancellation to the command and releases the assertion (197.683083ms)
  ✔ holds a real macOS assertion only while the command runs (725.5785ms)
✖ bkit-test-awake (10756.714208ms)
▶ bkit-test-awake
  ✔ shell cancellation retries an unavailable first lookup for SIGTERM (2774.884375ms)
  ✖ shell cancellation retries an unavailable first lookup for SIGINT (4657.929792ms)
  ℹ wrapper pid=75375 exit=null signal=null; worker={"pid":75479,"owner":0}; cancelled=false; finished=false
bkit-test-awake: could not inspect shell commands; waiting for completion (status=17 signal=none error=none stderr=lookup-fixture-unavailable; status=null signal=SIGTERM error=ETIMEDOUT stderr=)
  ✖ shell cancellation retries an unavailable first lookup for SIGHUP (4646.371917ms)
  ℹ wrapper pid=75376 exit=null signal=null; worker={"pid":75501,"owner":0}; cancelled=false; finished=false
bkit-test-awake: could not inspect shell commands; waiting for completion (status=17 signal=none error=none stderr=lookup-fixture-unavailable; status=null signal=SIGTERM error=ETIMEDOUT stderr=)
  ✔ shell cancellation bounds persistent lookup failure and reports it (1590.488208ms)
  ✔ cancellation fixture reports captured wrapper diagnostics on failure (5073.75825ms)
  ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (10439.897917ms)
  ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (1853.366875ms)
  ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (2428.778208ms)
  ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (4797.252667ms)
  ✔ direct cancellation waits for SIGTERM cleanup (393.918792ms)
  ✔ shell cancellation waits for SIGTERM cleanup (831.013125ms)
  ✔ direct cancellation waits for SIGINT cleanup (500.79875ms)
  ✔ shell cancellation waits for SIGINT cleanup (602.498584ms)
  ✔ direct cancellation waits for SIGHUP cleanup (585.345875ms)
  ✔ shell cancellation waits for SIGHUP cleanup (684.295208ms)
  ✔ shell cancellation reads complete readiness JSON when publication is interrupted (1235.336208ms)
  ✔ shell cancellation follows a worker orphaned by a nested shell (1468.717291ms)
  ✔ direct cancellation preserves a nested machine-lock owner (1721.401375ms)
  ✔ shell cancellation preserves a nested machine-lock owner (2152.963959ms)
  ✔ nested shell cancellation preserves a nested machine-lock owner (2403.968292ms)
  ✔ a hard process-group timeout reaches a shell command during cleanup (440.550125ms)
  ✔ ships a command-scoped sleep prevention wrapper (0.51125ms)
  ✔ preserves arguments, output and nonzero exit status (639.487542ms)
  ✔ runs an entire shell chain and retains its failure (584.848459ms)
  ✔ reports a missing command as 127 (1277.815875ms)
  ✔ requires a command (509.889875ms)
  ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1926.389458ms)
  ✔ --hold-s passes on the exit status and output of a command that finishes first (1416.700959ms)
  ✔ --pass-fds hands the command the listed descriptors beyond stdio (1009.129125ms)
  ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (2416.277917ms)
  ✔ --stopped-file that cannot be written still stops the command at the hold limit (2241.621166ms)
  ✔ --pass-fds naming a descriptor that is not open fails with the usage error (939.173708ms)
  ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (1049.252542ms)
  ✔ --hold-s and --grace-s need whole numbers (1043.2625ms)
  ✔ non-macOS platform selection runs commands without sleep prevention (1201.081958ms)
  ✔ hard timeout escalation reaches a command that ignores TERM (299.280541ms)
  ✔ forwards POSIX cancellation to the command and releases the assertion (180.017583ms)
  ✔ holds a real macOS assertion only while the command runs (499.058208ms)
✖ bkit-test-awake (10515.965ms)
ℹ tests 76
ℹ suites 2
ℹ pass 73
ℹ fail 3
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 10884.135334

✖ failing tests:

test at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:252:11
✖ shell cancellation retries an unavailable first lookup for SIGINT (6995.7305ms)
  AssertionError [ERR_ASSERTION]: timed out waiting for worker cancellation
  wrapper pid=75374 exit=null signal=null; worker={"pid":75500,"owner":0}; cancelled=false; finished=false
  bkit-test-awake: could not inspect shell commands; waiting for completion (status=17 signal=none error=none stderr=lookup-fixture-unavailable; status=null signal=SIGTERM error=ETIMEDOUT stderr=)
      at until (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:284:10)
      at async assertLookupRetry (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:493:3)
      at async Test.run (node:internal/test_runner/test:1313:7)
      at async Promise.all (index 1)
      at async Suite.run (node:internal/test_runner/test:1771:7)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: undefined,
    operator: 'fail',
    diff: 'simple'
  }

test at scripts/ci/bkit-test-awake.test.mjs:252:11
✖ shell cancellation retries an unavailable first lookup for SIGINT (4657.929792ms)
  AssertionError [ERR_ASSERTION]: timed out waiting for worker cancellation
  wrapper pid=75375 exit=null signal=null; worker={"pid":75479,"owner":0}; cancelled=false; finished=false
  bkit-test-awake: could not inspect shell commands; waiting for completion (status=17 signal=none error=none stderr=lookup-fixture-unavailable; status=null signal=SIGTERM error=ETIMEDOUT stderr=)
      at until (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:284:10)
      at runNextTicks (node:internal/process/task_queues:65:5)
      at listOnTimeout (node:internal/timers:567:9)
      at process.processTimers (node:internal/timers:541:7)
      at async assertLookupRetry (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:493:3)
      at async Test.run (node:internal/test_runner/test:1313:7)
      at async Promise.all (index 1)
      at async Suite.run (node:internal/test_runner/test:1771:7)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: undefined,
    operator: 'fail',
    diff: 'simple'
  }

test at scripts/ci/bkit-test-awake.test.mjs:252:11
✖ shell cancellation retries an unavailable first lookup for SIGHUP (4646.371917ms)
  AssertionError [ERR_ASSERTION]: timed out waiting for worker cancellation
  wrapper pid=75376 exit=null signal=null; worker={"pid":75501,"owner":0}; cancelled=false; finished=false
  bkit-test-awake: could not inspect shell commands; waiting for completion (status=17 signal=none error=none stderr=lookup-fixture-unavailable; status=null signal=SIGTERM error=ETIMEDOUT stderr=)
      at until (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:284:10)
      at async assertLookupRetry (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:493:3)
      at async Test.run (node:internal/test_runner/test:1313:7)
      at async Promise.all (index 2)
      at async Suite.run (node:internal/test_runner/test:1771:7)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: undefined,
    operator: 'fail',
    diff: 'simple'
  }

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/templates/scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-test-awake.test.mjs
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] failed: named
 ELIFECYCLE  Command failed with exit code 1.
