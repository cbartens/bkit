Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `runInWorker` aborts via `void worker.terminate()` without awaiting termination or running worker `t.after` cleanups, leaking detached nested processes, macOS `caffeinate` assertions, and temp directories while breaching `WORKER_POOL_SIZE`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:234`
  - **DONE WHEN:** In both byte-identical test files (`.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `scripts/ci/bkit-test-awake.test.mjs`), a timed-out or aborted `blocksEventLoop` test in the default suite still cleans up its temp directory and any inner detached `bkit-test-awake.mjs` process group, `worker.cjs`, macOS `caffeinate` assertion, and `tmp/awake-cancel-*` folder — either by running blocking nested tests asynchronously with abortable teardown on the main thread or by running tracked temp-dir and nested-fixture cleanup from main-thread `t.after` and awaiting `worker.terminate()` before decrementing `activeWorkers` and finishing the suite `after` hook — while keeping `WORKER_POOL_SIZE` bounded and preserving existing timeouts (`docs/testing.md` § Runner configuration, `docs/security.md` § Trust boundaries).
  - **TEST FIRST:**
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `worker-thread test timeout cleans up nested detached processes and temp directories` fails on `runInWorker`'s `onAbort` calling `void worker.terminate()` while `rawSpawnSync` blocks the worker thread, skipping the worker's `afterCallbacks` (`cleanupNestedFixtures` and `rmSync(dir)`) and leaving the detached wrapper, worker, macOS `caffeinate` assertion, `tmp/awake-cancel-*` folder, and outer `tmp/awake-diagnostics-*` folder alive.
    - `scripts/ci/bkit-test-awake.test.mjs` `worker-thread test timeout cleans up nested detached processes and temp directories` fails on `runInWorker`'s `onAbort` calling `void worker.terminate()` while `rawSpawnSync` blocks the worker thread, skipping the worker's `afterCallbacks` (`cleanupNestedFixtures` and `rmSync(dir)`) and leaving the detached wrapper, worker, macOS `caffeinate` assertion, `tmp/awake-cancel-*` folder, and outer `tmp/awake-diagnostics-*` folder alive.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `describe` concurrency (`3`) exceeds `FIXTURE_CONCURRENCY` (`1`) and `WORKER_POOL_SIZE` (`2`), burning queued tests' `node:test` 12 s timeout budgets while idle in semaphore queues, and `withFixtureSlot` lacks a post-acquire `t.signal.aborted` guard
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:320`
  - **DONE WHEN:** In both byte-identical test files (`.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `scripts/ci/bkit-test-awake.test.mjs`), queued live-process and worker-pool tests do not start their per-test `node:test` timeout clocks while waiting behind earlier tests for a fixture slot or worker (for example, by scheduling live-process tests in a `{ concurrency: 1 }` sub-suite alongside a `{ concurrency: WORKER_POOL_SIZE }` worker sub-suite so `node:test` queues excess tests before starting their timers), and `withFixtureSlot` (if retained) checks `t.signal?.aborted` after `acquireFixtureSlot` and releases the slot immediately instead of registering a no-op `t.after` on an aborted test (`docs/testing.md` § Runner configuration).
  - **TEST FIRST:**
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow` fails on three consecutive live-process cancellation tests each taking ~1.3 s under a 2.5 s per-test timeout when `describe` starts all three timeout clocks simultaneously against `FIXTURE_CONCURRENCY = 1`, causing the second and third tests to time out in `waitingForFixtureSlot`.
    - `scripts/ci/bkit-test-awake.test.mjs` `queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow` fails on three consecutive live-process cancellation tests each taking ~1.3 s under a 2.5 s per-test timeout when `describe` starts all three timeout clocks simultaneously against `FIXTURE_CONCURRENCY = 1`, causing the second and third tests to time out in `waitingForFixtureSlot`.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Nested-fixture teardown unconditionally sends `SIGKILL` to already-exited `wrapperPid` and `-wrapperPid` on every passing run without clearing receipts on clean child close or checking process start identity, risking signalling a reused PID
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:54`
  - **DONE WHEN:** In both byte-identical test files (`.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `scripts/ci/bkit-test-awake.test.mjs`), nested-fixture tracking (`lookupFailurePreload` and the nested-test `track` preloads) removes or marks closed each `nested-fixture-*.json` and `inner-fixture.json` receipt when the tracked wrapper child closes cleanly, and `cleanupNestedFixtures` plus the nested-test `t.after` hooks only signal a still-live process matching its recorded start identity instead of blindly sending `SIGKILL` to exited PIDs on passing runs (`docs/security.md` § Trust boundaries, `docs/testing.md` § Local test sleep prevention).
  - **TEST FIRST:**
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `nested cancellation teardown does not signal exited wrapper pids after clean inner completion` fails on a passing run of `"cancellation fixture reports captured wrapper diagnostics on failure"` leaving `nested-fixture-<pid>.json` on disk after the inner wrapper closes cleanly and unconditionally calling `process.kill(-wrapperPid, "SIGKILL")` and `process.kill(wrapperPid, "SIGKILL")` in `t.after`.
    - `scripts/ci/bkit-test-awake.test.mjs` `nested cancellation teardown does not signal exited wrapper pids after clean inner completion` fails on a passing run of `"cancellation fixture reports captured wrapper diagnostics on failure"` leaving `nested-fixture-<pid>.json` on disk after the inner wrapper closes cleanly and unconditionally calling `process.kill(-wrapperPid, "SIGKILL")` and `process.kill(wrapperPid, "SIGKILL")` in `t.after`.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** `cleanupNestedFixtures` crashes on null `pgrep` `stdout` or unreadable `ready` files before killing leaked processes and deletes unvalidated `cancelDir` paths, while `runScopedTest` skips remaining cleanups and releases the fixture slot early when one cleanup throws
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:60`
  - **DONE WHEN:** In both byte-identical test files (`.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `scripts/ci/bkit-test-awake.test.mjs`), `cleanupNestedFixtures` null-guards `pgrep`'s `stdout` (also guarding `slow-nested-run.cjs`), tolerates missing or unreadable `ready` files so `wrapperPid` and remaining receipts are still cleaned up, restricts recursive removal to `awake-cancel-*` directories under `tmp/`, and `runScopedTest` isolates errors across all `store.fixtureCleanups` and `cleanupNestedFixtures` entries before running `onAfterCleanup` (`docs/testing.md` § Runner configuration).
  - **TEST FIRST:**
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `nested cleanup still kills leaked wrapper processes when pgrep fails or ready is unreadable` fails on `cleanupNestedFixtures` throwing `TypeError` on `rawSpawnSync("pgrep", ...).stdout.trim()` when `pgrep` returns `stdout: null` (or throwing on an unreadable `ready` file) before killing `wrapperPid` and removing `cancelDir`.
    - `scripts/ci/bkit-test-awake.test.mjs` `nested cleanup still kills leaked wrapper processes when pgrep fails or ready is unreadable` fails on `cleanupNestedFixtures` throwing `TypeError` on `rawSpawnSync("pgrep", ...).stdout.trim()` when `pgrep` returns `stdout: null` (or throwing on an unreadable `ready` file) before killing `wrapperPid` and removing `cancelDir`.

<!-- bkit:task 4 end -->
