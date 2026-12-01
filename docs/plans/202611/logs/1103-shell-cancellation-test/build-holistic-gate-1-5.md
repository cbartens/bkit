
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/templates/scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-test-awake.test.mjs


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/templates/scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-test-awake.test.mjs

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test

No affected test files found, exiting with code 0

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1103-shell-cancellation-test/build-holistic-gate-5.log.reports/vitest-3190.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/test-file-script.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test

(node:6524) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:6524) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (79 tests) 116ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 86431ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 20464ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 2323ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 1934ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 1180ms
     ✓ node — with no report path the test file is left as it was 19211ms
     ✓ bats — with no report path the test file is left as it was 1676ms
     ✓ node — with no report path the test file is left as it was 1479ms
     ✓ vitest — with no report path the test file is left as it was 1185ms
     ✓ a run naming files of two kinds is refused as a usage error 1245ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 1665ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 931ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 520ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 498ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 689ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 658ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30770ms

 Test Files  2 passed (2)
      Tests  96 passed (96)
   Start at  18:10:15
   Duration  87.00s (tests 99%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1103-shell-cancellation-test/build-holistic-gate-5.log.reports/vitest-5653.xml

[bkit:gate:changed] named: node --test --test-timeout=180000 --test-force-exit .bkit/templates/scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-test-awake.test.mjs
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (470.332042ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (468.244459ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (473.54225ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (539.892625ms)
    ✔ direct cancellation waits for SIGTERM cleanup (152.666959ms)
    ✔ shell cancellation waits for SIGTERM cleanup (229.254375ms)
    ✔ direct cancellation waits for SIGINT cleanup (166.432709ms)
    ✔ shell cancellation waits for SIGINT cleanup (254.655959ms)
    ✔ direct cancellation waits for SIGHUP cleanup (161.373625ms)
    ✔ shell cancellation waits for SIGHUP cleanup (248.449125ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (333.006458ms)
    ✔ direct cancellation preserves a nested machine-lock owner (743.289833ms)
    ✔ shell cancellation preserves a nested machine-lock owner (811.570166ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (765.170708ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (140.873542ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (858.330292ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (86.955208ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (188.15675ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (92.560333ms)
  ✔ live-process (7187.0205ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (3577.09425ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (9799.444791ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (459.912709ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (816.384167ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3614.182667ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (518.840042ms)
    ✔ preserves arguments, output and nonzero exit status (94.697042ms)
    ✔ runs an entire shell chain and retains its failure (61.244625ms)
    ✔ reports a missing command as 127 (65.039583ms)
    ✔ requires a command (58.118833ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1251.793334ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (294.330916ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (136.545583ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1349.043375ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1243.605167ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (46.174542ms)
    ✔ --hold-s and --grace-s need whole numbers (199.443333ms)
    ✔ holds a real macOS assertion only while the command runs (146.090625ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (3054.185459ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4140.328667ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3571.148792ms)
  ✔ worker-pool (18452.715083ms)
  ✔ ships a command-scoped sleep prevention wrapper (25.877709ms)
✔ bkit-test-awake (18455.037583ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (454.361167ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (475.71425ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (474.185041ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (558.336417ms)
    ✔ direct cancellation waits for SIGTERM cleanup (157.739ms)
    ✔ shell cancellation waits for SIGTERM cleanup (229.188625ms)
    ✔ direct cancellation waits for SIGINT cleanup (187.662083ms)
    ✔ shell cancellation waits for SIGINT cleanup (254.993625ms)
    ✔ direct cancellation waits for SIGHUP cleanup (167.820708ms)
    ✔ shell cancellation waits for SIGHUP cleanup (251.043375ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (320.578041ms)
    ✔ direct cancellation preserves a nested machine-lock owner (707.603917ms)
    ✔ shell cancellation preserves a nested machine-lock owner (828.446834ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (765.258416ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (139.2725ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (764.753916ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (88.818417ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (189.58075ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (96.406625ms)
  ✔ live-process (7113.429083ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (3574.719583ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (9796.015792ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (357.276125ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (859.246333ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3585.515458ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (515.532458ms)
    ✔ preserves arguments, output and nonzero exit status (93.304542ms)
    ✔ runs an entire shell chain and retains its failure (55.513834ms)
    ✔ reports a missing command as 127 (49.898833ms)
    ✔ requires a command (54.349167ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1264.333209ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (298.610125ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (133.197167ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1351.116875ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1243.398375ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (42.967625ms)
    ✔ --hold-s and --grace-s need whole numbers (197.188417ms)
    ✔ holds a real macOS assertion only while the command runs (126.833542ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (3054.686166ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4147.308125ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3583.409625ms)
  ✔ worker-pool (18419.160958ms)
  ✔ ships a command-scoped sleep prevention wrapper (20.446041ms)
✔ bkit-test-awake (18421.474042ms)
ℹ tests 82
ℹ suites 6
ℹ pass 82
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 18511.925417

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/templates/scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-test-awake.test.mjs
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] every stage passed
