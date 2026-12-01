Enforced: true
Red: 6
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202611/1103-shell-cancellation-test-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "worker-thread test timeout cleans up nested detached processes and temp directories" | red | failure: detached wrapper must be cleaned up on worker timeout true !== false |
| 6 | `scripts/ci/bkit-test-awake.test.mjs` "worker-thread test timeout cleans up nested detached processes and temp directories" | red | failure: detached wrapper must be cleaned up on worker timeout true !== false |
| 7 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow" | red | failure: ▶ bkit-test-awake ✔ direct cancellation waits for SIGTERM cleanup (1386.869375ms) ✖ direct cancellation waits for SIGINT cleanup (2509.152ms) ℹ wrapper pid=71735 exit=null signal=null; worker={&quot;pid&quot;:71995,&quot;owner&quot;:0}; cancelled=true; finished=true ✖ direct cancellation waits for SIGHUP cleanup (2501.834125ms) ✖ bkit-test-awake (2510.386292ms) ℹ tests 3 ℹ suites 1 ℹ pass 1 ℹ fail 0 ℹ cancelled 2 ℹ skipped 0 ℹ todo 0 ℹ duration_ms 2620.1415 ✖ failing tests: test at slow-siblings.cjs:41:29 ✖ direct cancellation waits for SIGINT cleanup (2509.152ms) 'test timed out after 2500ms' test at slow-siblings.cjs:41:29 ✖ direct cancellation waits for SIGHUP cleanup (2501.834125ms) 'test timed out after 2500ms' 1 !== 0 |
| 7 | `scripts/ci/bkit-test-awake.test.mjs` "queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow" | red | failure: ▶ bkit-test-awake ✔ direct cancellation waits for SIGTERM cleanup (1404.502625ms) ✖ direct cancellation waits for SIGINT cleanup (2517.076417ms) ℹ wrapper pid=23386 exit=null signal=null; worker={&quot;pid&quot;:23531,&quot;owner&quot;:0}; cancelled=true; finished=true ✖ direct cancellation waits for SIGHUP cleanup (2502.951666ms) ✖ bkit-test-awake (2519.76275ms) ℹ tests 3 ℹ suites 1 ℹ pass 1 ℹ fail 0 ℹ cancelled 2 ℹ skipped 0 ℹ todo 0 ℹ duration_ms 2650.679209 ✖ failing tests: test at slow-siblings.cjs:41:29 ✖ direct cancellation waits for SIGINT cleanup (2517.076417ms) 'test timed out after 2500ms' test at slow-siblings.cjs:41:29 ✖ direct cancellation waits for SIGHUP cleanup (2502.951666ms) 'test timed out after 2500ms' 1 !== 0 |
| 8 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "nested cancellation teardown does not signal exited wrapper pids after clean inner completion" | red | failure: teardown must not signal already-exited wrapper pids + actual - expected + [ + { + signal: 'SIGKILL', + target: -75553 + }, + { + signal: 'SIGKILL', + target: 75553 + } + ] - [] |
| 8 | `scripts/ci/bkit-test-awake.test.mjs` "nested cancellation teardown does not signal exited wrapper pids after clean inner completion" | red | failure: teardown must not signal already-exited wrapper pids + actual - expected + [ + { + signal: 'SIGKILL', + target: -27032 + }, + { + signal: 'SIGKILL', + target: 27032 + } + ] - [] |

## Gaps

None.

## Lint output — `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/templates/scripts/ci/bkit-test-awake.test.mjs

Finished in 19ms on 0 files with 5 rules using 10 threads.
```

## Runner output — `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/templates/scripts/ci/bkit-test-awake.test.mjs

▶ bkit-test-awake
  ✔ shell cancellation retries an unavailable first lookup for SIGTERM (468.748708ms)
  ✔ shell cancellation retries an unavailable first lookup for SIGINT (926.84175ms)
  ✔ shell cancellation retries an unavailable first lookup for SIGHUP (1382.392ms)
  ✔ shell cancellation bounds persistent lookup failure and reports it (1540.258125ms)
  ✔ cancellation fixture reports captured wrapper diagnostics on failure (3588.814584ms)
  ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (9832.415584ms)
  ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (2876.832625ms)
  ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (1140.400958ms)
  ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (4388.624ms)
  ✔ direct cancellation waits for SIGTERM cleanup (209.747292ms)
  ✔ shell cancellation waits for SIGTERM cleanup (285.881291ms)
  ✔ direct cancellation waits for SIGINT cleanup (168.018334ms)
  ✔ shell cancellation waits for SIGINT cleanup (257.444125ms)
  ✔ direct cancellation waits for SIGHUP cleanup (165.978208ms)
  ✔ shell cancellation waits for SIGHUP cleanup (275.753792ms)
  ✔ shell cancellation reads complete readiness JSON when publication is interrupted (2886.346167ms)
  ✔ shell cancellation follows a worker orphaned by a nested shell (423.978792ms)
  ✔ direct cancellation preserves a nested machine-lock owner (805.3395ms)
  ✔ shell cancellation preserves a nested machine-lock owner (1687.969791ms)
  ✔ nested shell cancellation preserves a nested machine-lock owner (2137.501709ms)
  ✔ a hard process-group timeout reaches a shell command during cleanup (1603.7595ms)
  ✔ ships a command-scoped sleep prevention wrapper (0.394542ms)
  ✔ preserves arguments, output and nonzero exit status (133.167292ms)
  ✔ runs an entire shell chain and retains its failure (70.263917ms)
  ✔ reports a missing command as 127 (66.413458ms)
  ✔ requires a command (64.040583ms)
  ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1336.266375ms)
  ✔ --hold-s passes on the exit status and output of a command that finishes first (322.900792ms)
  ✔ --pass-fds hands the command the listed descriptors beyond stdio (311.073ms)
  ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1629.63975ms)
  ✔ --stopped-file that cannot be written still stops the command at the hold limit (1496.210166ms)
  ✔ --pass-fds naming a descriptor that is not open fails with the usage error (1404.157542ms)
  ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (933.652041ms)
  ✔ --hold-s and --grace-s need whole numbers (280.230875ms)
  ✔ non-macOS platform selection runs commands without sleep prevention (981.840667ms)
  ✔ hard timeout escalation reaches a command that ignores TERM (967.1965ms)
  ✔ forwards POSIX cancellation to the command and releases the assertion (474.456084ms)
  ✔ holds a real macOS assertion only while the command runs (175.425209ms)
  ✖ worker-thread test timeout cleans up nested detached processes and temp directories (3076.53025ms)
  ✖ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (2776.48075ms)
  ✖ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (6546.48375ms)
✖ bkit-test-awake (22554.480625ms)
ℹ tests 41
ℹ suites 1
ℹ pass 38
ℹ fail 3
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 22648.532834

✖ failing tests:

test at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:335:11
✖ worker-thread test timeout cleans up nested detached processes and temp directories (3076.53025ms)
  AssertionError [ERR_ASSERTION]: detached wrapper must be cleaned up on worker timeout
  
  true !== false
  
      at file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:1772:12
      at file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:106:39
      at AsyncLocalStorage.run (node:internal/async_local_storage/async_context_frame:63:14)
      at runScopedTest (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:106:22)
      at MessagePort.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:279:13)
      at [nodejs.internal.kHybridDispatch] (node:internal/event_target:843:20)
      at MessagePort.<anonymous> (node:internal/per_context/messageport:23:28)

test at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:335:11
✖ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (2776.48075ms)
  AssertionError [ERR_ASSERTION]: ▶ bkit-test-awake
    ✔ direct cancellation waits for SIGTERM cleanup (1386.869375ms)
    ✖ direct cancellation waits for SIGINT cleanup (2509.152ms)
    ℹ wrapper pid=71735 exit=null signal=null; worker={"pid":71995,"owner":0}; cancelled=true; finished=true
    ✖ direct cancellation waits for SIGHUP cleanup (2501.834125ms)
  ✖ bkit-test-awake (2510.386292ms)
  ℹ tests 3
  ℹ suites 1
  ℹ pass 1
  ℹ fail 0
  ℹ cancelled 2
  ℹ skipped 0
  ℹ todo 0
  ℹ duration_ms 2620.1415
  
  ✖ failing tests:
  
  test at slow-siblings.cjs:41:29
  ✖ direct cancellation waits for SIGINT cleanup (2509.152ms)
    'test timed out after 2500ms'
  
  test at slow-siblings.cjs:41:29
  ✖ direct cancellation waits for SIGHUP cleanup (2501.834125ms)
    'test timed out after 2500ms'
  
  
  1 !== 0
  
      at file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:1919:12
      at file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:106:39
      at AsyncLocalStorage.run (node:internal/async_local_storage/async_context_frame:63:14)
      at runScopedTest (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:106:22)
      at MessagePort.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:279:13)
      at [nodejs.internal.kHybridDispatch] (node:internal/event_target:843:20)
      at MessagePort.<anonymous> (node:internal/per_context/messageport:23:28)

test at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:335:11
✖ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (6546.48375ms)
  AssertionError [ERR_ASSERTION]: teardown must not signal already-exited wrapper pids
  + actual - expected
  
  + [
  +   {
  +     signal: 'SIGKILL',
  +     target: -75553
  +   },
  +   {
  +     signal: 'SIGKILL',
  +     target: 75553
  +   }
  + ]
  - []
  
      at file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2109:12
      at file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:106:39
      at AsyncLocalStorage.run (node:internal/async_local_storage/async_context_frame:63:14)
      at runScopedTest (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:106:22)
      at MessagePort.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:279:13)
      at [nodejs.internal.kHybridDispatch] (node:internal/event_target:843:20)
      at MessagePort.<anonymous> (node:internal/per_context/messageport:23:28)
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `scripts/ci/bkit-test-awake.test.mjs`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern scripts/ci/bkit-test-awake.test.mjs

Finished in 24ms on 0 files with 5 rules using 10 threads.
```

## Runner output — `scripts/ci/bkit-test-awake.test.mjs`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs scripts/ci/bkit-test-awake.test.mjs

▶ bkit-test-awake
  ✔ shell cancellation retries an unavailable first lookup for SIGTERM (524.231834ms)
  ✔ shell cancellation retries an unavailable first lookup for SIGINT (991.887708ms)
  ✔ shell cancellation retries an unavailable first lookup for SIGHUP (1498.893625ms)
  ✔ shell cancellation bounds persistent lookup failure and reports it (1632.610709ms)
  ✔ cancellation fixture reports captured wrapper diagnostics on failure (3666.648083ms)
  ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (9834.522459ms)
  ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (2967.908334ms)
  ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (1368.077208ms)
  ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (4685.685792ms)
  ✔ direct cancellation waits for SIGTERM cleanup (263.430417ms)
  ✔ shell cancellation waits for SIGTERM cleanup (411.949834ms)
  ✔ direct cancellation waits for SIGINT cleanup (205.624542ms)
  ✔ shell cancellation waits for SIGINT cleanup (340.794459ms)
  ✔ direct cancellation waits for SIGHUP cleanup (223.915ms)
  ✔ shell cancellation waits for SIGHUP cleanup (360.977833ms)
  ✔ shell cancellation reads complete readiness JSON when publication is interrupted (2678.143958ms)
  ✔ shell cancellation follows a worker orphaned by a nested shell (430.237666ms)
  ✔ direct cancellation preserves a nested machine-lock owner (848.849375ms)
  ✔ shell cancellation preserves a nested machine-lock owner (1458.650875ms)
  ✔ nested shell cancellation preserves a nested machine-lock owner (1943.758625ms)
  ✔ a hard process-group timeout reaches a shell command during cleanup (1898.545042ms)
  ✔ ships a command-scoped sleep prevention wrapper (0.284042ms)
  ✔ preserves arguments, output and nonzero exit status (134.473375ms)
  ✔ runs an entire shell chain and retains its failure (81.954ms)
  ✔ reports a missing command as 127 (87.864042ms)
  ✔ requires a command (69.789667ms)
  ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1342.710083ms)
  ✔ --hold-s passes on the exit status and output of a command that finishes first (346.897583ms)
  ✔ --pass-fds hands the command the listed descriptors beyond stdio (308.97625ms)
  ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1685.505167ms)
  ✔ --stopped-file that cannot be written still stops the command at the hold limit (1483.305167ms)
  ✔ --pass-fds naming a descriptor that is not open fails with the usage error (1460.358375ms)
  ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (1006.748375ms)
  ✔ --hold-s and --grace-s need whole numbers (467.735667ms)
  ✔ non-macOS platform selection runs commands without sleep prevention (1034.063959ms)
  ✔ hard timeout escalation reaches a command that ignores TERM (927.865667ms)
  ✔ forwards POSIX cancellation to the command and releases the assertion (627.3335ms)
  ✔ holds a real macOS assertion only while the command runs (201.653833ms)
  ✖ worker-thread test timeout cleans up nested detached processes and temp directories (3121.117791ms)
  ✖ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (2860.697084ms)
  ✖ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (6452.763083ms)
✖ bkit-test-awake (23118.996042ms)
ℹ tests 41
ℹ suites 1
ℹ pass 38
ℹ fail 3
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 23243.452834

✖ failing tests:

test at scripts/ci/bkit-test-awake.test.mjs:335:11
✖ worker-thread test timeout cleans up nested detached processes and temp directories (3121.117791ms)
  AssertionError [ERR_ASSERTION]: detached wrapper must be cleaned up on worker timeout
  
  true !== false
  
      at file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:1772:12
      at file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:106:39
      at AsyncLocalStorage.run (node:internal/async_local_storage/async_context_frame:63:14)
      at runScopedTest (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:106:22)
      at MessagePort.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:279:13)
      at [nodejs.internal.kHybridDispatch] (node:internal/event_target:843:20)
      at MessagePort.<anonymous> (node:internal/per_context/messageport:23:28)

test at scripts/ci/bkit-test-awake.test.mjs:335:11
✖ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (2860.697084ms)
  AssertionError [ERR_ASSERTION]: ▶ bkit-test-awake
    ✔ direct cancellation waits for SIGTERM cleanup (1404.502625ms)
    ✖ direct cancellation waits for SIGINT cleanup (2517.076417ms)
    ℹ wrapper pid=23386 exit=null signal=null; worker={"pid":23531,"owner":0}; cancelled=true; finished=true
    ✖ direct cancellation waits for SIGHUP cleanup (2502.951666ms)
  ✖ bkit-test-awake (2519.76275ms)
  ℹ tests 3
  ℹ suites 1
  ℹ pass 1
  ℹ fail 0
  ℹ cancelled 2
  ℹ skipped 0
  ℹ todo 0
  ℹ duration_ms 2650.679209
  
  ✖ failing tests:
  
  test at slow-siblings.cjs:41:29
  ✖ direct cancellation waits for SIGINT cleanup (2517.076417ms)
    'test timed out after 2500ms'
  
  test at slow-siblings.cjs:41:29
  ✖ direct cancellation waits for SIGHUP cleanup (2502.951666ms)
    'test timed out after 2500ms'
  
  
  1 !== 0
  
      at file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:1919:12
      at file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:106:39
      at AsyncLocalStorage.run (node:internal/async_local_storage/async_context_frame:63:14)
      at runScopedTest (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:106:22)
      at MessagePort.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:279:13)
      at [nodejs.internal.kHybridDispatch] (node:internal/event_target:843:20)
      at MessagePort.<anonymous> (node:internal/per_context/messageport:23:28)

test at scripts/ci/bkit-test-awake.test.mjs:335:11
✖ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (6452.763083ms)
  AssertionError [ERR_ASSERTION]: teardown must not signal already-exited wrapper pids
  + actual - expected
  
  + [
  +   {
  +     signal: 'SIGKILL',
  +     target: -27032
  +   },
  +   {
  +     signal: 'SIGKILL',
  +     target: 27032
  +   }
  + ]
  - []
  
      at file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:2109:12
      at file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:106:39
      at AsyncLocalStorage.run (node:internal/async_local_storage/async_context_frame:63:14)
      at runScopedTest (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:106:22)
      at MessagePort.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1103-shell-cancellation-test/scripts/ci/bkit-test-awake.test.mjs:279:13)
      at [nodejs.internal.kHybridDispatch] (node:internal/event_target:843:20)
      at MessagePort.<anonymous> (node:internal/per_context/messageport:23:28)
 ELIFECYCLE  Command failed with exit code 1.
```
