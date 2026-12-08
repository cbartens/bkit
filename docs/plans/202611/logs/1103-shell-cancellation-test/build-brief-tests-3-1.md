# Brief: group 3 — Challenge round 2 findings (tests)

Plan: Shell cancellation lookup recovery Implementation Plan

## Why and what

### Context & Goals

Retry an unavailable first process-table lookup once while the wrapper's own shell remains live, so the wrapper can signal a ready worker and await its cleanup. Preserve bounded failure evidence from the lookup and cancellation fixture. The investigation reproduced this failure path, while the recorded gate's original trigger remains unconfirmed.

## Where it fits

- Group 1: Recover shell cancellation and preserve its failure evidence — done
  - TASK 1: Retry the unavailable initial lookup once and retain bounded cancellation diagnostics in both copies — done
  - TASK 2: Document the lookup retry and cancellation failure evidence — done
- Group 2: Challenge round 1 findings — done
  - TASK 3: Nested `spawnSync` 8 s timeout beats the inner fixture's 8 s cleanup deadline under load, leaking the detached wrapper, worker, macOS `caffeinate` sleep assertion, and temp directory — done
  - TASK 4: `cancellationFixture` silently omits failure diagnostics when the wrapper exits early or hits the 8 s deadline with empty `stderr`, races `stderr` drain before `await closed`, and leaks diagnostic lines on passing runs — done
  - TASK 5: `until` throws a bare timeout message without fixture evidence, leaving JUnit `<testcase><failure>` records from `bkit:test:file` devoid of wrapper `stderr`, exit state, and worker markers — done
- Group 3: Challenge round 2 findings — this group
  - TASK 6: `runInWorker` aborts via `void worker.terminate()` without awaiting termination or running worker `t.after` cleanups, leaking detached nested processes, macOS `caffeinate` assertions, and temp directories while breaching `WORKER_POOL_SIZE` — open
  - TASK 7: `describe` concurrency (`3`) exceeds `FIXTURE_CONCURRENCY` (`1`) and `WORKER_POOL_SIZE` (`2`), burning queued tests' `node:test` 12 s timeout budgets while idle in semaphore queues, and `withFixtureSlot` lacks a post-acquire `t.signal.aborted` guard — open
  - TASK 8: Nested-fixture teardown unconditionally sends `SIGKILL` to already-exited `wrapperPid` and `-wrapperPid` on every passing run without clearing receipts on clean child close or checking process start identity, risking signalling a reused PID — open

## The work

<!-- bkit:task 6 start -->
- [ ] **TASK 6:** `runInWorker` aborts via `void worker.terminate()` without awaiting termination or running worker `t.after` cleanups, leaking detached nested processes, macOS `caffeinate` assertions, and temp directories while breaching `WORKER_POOL_SIZE`
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:234` · **Round:** 2
  - **DONE WHEN:** In both byte-identical test files (`.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `scripts/ci/bkit-test-awake.test.mjs`), a timed-out or aborted `blocksEventLoop` test in the default suite still cleans up its temp directory and any inner detached `bkit-test-awake.mjs` process group, `worker.cjs`, macOS `caffeinate` assertion, and `tmp/awake-cancel-*` folder — either by running blocking nested tests asynchronously with abortable teardown on the main thread or by running tracked temp-dir and nested-fixture cleanup from main-thread `t.after` and awaiting `worker.terminate()` before decrementing `activeWorkers` and finishing the suite `after` hook — while keeping `WORKER_POOL_SIZE` bounded and preserving existing timeouts (`docs/testing.md` § Runner configuration, `docs/security.md` § Trust boundaries).
  - **TEST FIRST:**
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `worker-thread test timeout cleans up nested detached processes and temp directories` fails on `runInWorker`'s `onAbort` calling `void worker.terminate()` while `rawSpawnSync` blocks the worker thread, skipping the worker's `afterCallbacks` (`cleanupNestedFixtures` and `rmSync(dir)`) and leaving the detached wrapper, worker, macOS `caffeinate` assertion, `tmp/awake-cancel-*` folder, and outer `tmp/awake-diagnostics-*` folder alive.
    - `scripts/ci/bkit-test-awake.test.mjs` `worker-thread test timeout cleans up nested detached processes and temp directories` fails on `runInWorker`'s `onAbort` calling `void worker.terminate()` while `rawSpawnSync` blocks the worker thread, skipping the worker's `afterCallbacks` (`cleanupNestedFixtures` and `rmSync(dir)`) and leaving the detached wrapper, worker, macOS `caffeinate` assertion, `tmp/awake-cancel-*` folder, and outer `tmp/awake-diagnostics-*` folder alive.
<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->
- [ ] **TASK 7:** `describe` concurrency (`3`) exceeds `FIXTURE_CONCURRENCY` (`1`) and `WORKER_POOL_SIZE` (`2`), burning queued tests' `node:test` 12 s timeout budgets while idle in semaphore queues, and `withFixtureSlot` lacks a post-acquire `t.signal.aborted` guard
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:320` · **Round:** 2
  - **DONE WHEN:** In both byte-identical test files (`.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `scripts/ci/bkit-test-awake.test.mjs`), queued live-process and worker-pool tests do not start their per-test `node:test` timeout clocks while waiting behind earlier tests for a fixture slot or worker (for example, by scheduling live-process tests in a `{ concurrency: 1 }` sub-suite alongside a `{ concurrency: WORKER_POOL_SIZE }` worker sub-suite so `node:test` queues excess tests before starting their timers), and `withFixtureSlot` (if retained) checks `t.signal?.aborted` after `acquireFixtureSlot` and releases the slot immediately instead of registering a no-op `t.after` on an aborted test (`docs/testing.md` § Runner configuration).
  - **TEST FIRST:**
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow` fails on three consecutive live-process cancellation tests each taking ~1.3 s under a 2.5 s per-test timeout when `describe` starts all three timeout clocks simultaneously against `FIXTURE_CONCURRENCY = 1`, causing the second and third tests to time out in `waitingForFixtureSlot`.
    - `scripts/ci/bkit-test-awake.test.mjs` `queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow` fails on three consecutive live-process cancellation tests each taking ~1.3 s under a 2.5 s per-test timeout when `describe` starts all three timeout clocks simultaneously against `FIXTURE_CONCURRENCY = 1`, causing the second and third tests to time out in `waitingForFixtureSlot`.
<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->
- [ ] **TASK 8:** Nested-fixture teardown unconditionally sends `SIGKILL` to already-exited `wrapperPid` and `-wrapperPid` on every passing run without clearing receipts on clean child close or checking process start identity, risking signalling a reused PID
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:54` · **Round:** 2
  - **DONE WHEN:** In both byte-identical test files (`.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `scripts/ci/bkit-test-awake.test.mjs`), nested-fixture tracking (`lookupFailurePreload` and the nested-test `track` preloads) removes or marks closed each `nested-fixture-*.json` and `inner-fixture.json` receipt when the tracked wrapper child closes cleanly, and `cleanupNestedFixtures` plus the nested-test `t.after` hooks only signal a still-live process matching its recorded start identity instead of blindly sending `SIGKILL` to exited PIDs on passing runs (`docs/security.md` § Trust boundaries, `docs/testing.md` § Local test sleep prevention).
  - **TEST FIRST:**
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `nested cancellation teardown does not signal exited wrapper pids after clean inner completion` fails on a passing run of `"cancellation fixture reports captured wrapper diagnostics on failure"` leaving `nested-fixture-<pid>.json` on disk after the inner wrapper closes cleanly and unconditionally calling `process.kill(-wrapperPid, "SIGKILL")` and `process.kill(wrapperPid, "SIGKILL")` in `t.after`.
    - `scripts/ci/bkit-test-awake.test.mjs` `nested cancellation teardown does not signal exited wrapper pids after clean inner completion` fails on a passing run of `"cancellation fixture reports captured wrapper diagnostics on failure"` leaving `nested-fixture-<pid>.json` on disk after the inner wrapper closes cleanly and unconditionally calling `process.kill(-wrapperPid, "SIGKILL")` and `process.kill(wrapperPid, "SIGKILL")` in `t.after`.
<!-- bkit:task 8 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| shell cancellation retries an unavailable first lookup for SIGTERM | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 1 |
| shell cancellation retries an unavailable first lookup for SIGINT | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 1 |
| shell cancellation retries an unavailable first lookup for SIGHUP | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 1 |
| shell cancellation bounds persistent lookup failure and reports it | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 1 |
| cancellation fixture reports captured wrapper diagnostics on failure | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 1 |
| shell cancellation retries an unavailable first lookup for SIGTERM | Unit | `scripts/ci/bkit-test-awake.test.mjs` | 1 |
| shell cancellation retries an unavailable first lookup for SIGINT | Unit | `scripts/ci/bkit-test-awake.test.mjs` | 1 |
| shell cancellation retries an unavailable first lookup for SIGHUP | Unit | `scripts/ci/bkit-test-awake.test.mjs` | 1 |
| shell cancellation bounds persistent lookup failure and reports it | Unit | `scripts/ci/bkit-test-awake.test.mjs` | 1 |
| cancellation fixture reports captured wrapper diagnostics on failure | Unit | `scripts/ci/bkit-test-awake.test.mjs` | 1 |
| cancellation diagnostics test cleans up inner detached processes when the nested run times out | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 3 |
| cancellation diagnostics test cleans up inner detached processes when the nested run times out | Unit | `scripts/ci/bkit-test-awake.test.mjs` | 3 |
| cancellation fixture reports exit state and markers when a failed wrapper exits without stderr | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 4 |
| cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 4 |
| cancellation fixture reports exit state and markers when a failed wrapper exits without stderr | Unit | `scripts/ci/bkit-test-awake.test.mjs` | 4 |
| cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr | Unit | `scripts/ci/bkit-test-awake.test.mjs` | 4 |
| cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 5 |
| cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element | Unit | `scripts/ci/bkit-test-awake.test.mjs` | 5 |
| worker-thread test timeout cleans up nested detached processes and temp directories | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 6 |
| worker-thread test timeout cleans up nested detached processes and temp directories | Unit | `scripts/ci/bkit-test-awake.test.mjs` | 6 |
| queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 7 |
| queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow | Unit | `scripts/ci/bkit-test-awake.test.mjs` | 7 |
| nested cancellation teardown does not signal exited wrapper pids after clean inner completion | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 8 |
| nested cancellation teardown does not signal exited wrapper pids after clean inner completion | Unit | `scripts/ci/bkit-test-awake.test.mjs` | 8 |
