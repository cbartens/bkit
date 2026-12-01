Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 6: `runInWorker` aborts via `void worker.terminate()` without awaiting termination or running worker `t.after` cleanups, leaking detached nested processes, macOS `caffeinate` assertions, and temp directories while breaching `WORKER_POOL_SIZE` — tracked worker temp and nested-fixture directories across `parentPort`, awaited `worker.terminate()` before decrementing `activeWorkers` or finishing suite `after`, and cleaned up detached nested trees and `awake-*` temp directories from main-thread `t.after` on aborted or failed workers (.bkit/templates/scripts/ci/bkit-test-awake.test.mjs, scripts/ci/bkit-test-awake.test.mjs)
DONE — TASK 7: `describe` concurrency (`3`) exceeds `FIXTURE_CONCURRENCY` (`1`) and `WORKER_POOL_SIZE` (`2`), burning queued tests' `node:test` 12 s timeout budgets while idle in semaphore queues, and `withFixtureSlot` lacks a post-acquire `t.signal.aborted` guard — scheduled live-process tests in a `{ concurrency: FIXTURE_CONCURRENCY }` sub-suite alongside a `{ concurrency: WORKER_POOL_SIZE }` worker-pool sub-suite while preserving leaf JUnit `<testcase>` names, and added the post-acquire `t.signal?.aborted` release guard in `withFixtureSlot` (.bkit/templates/scripts/ci/bkit-test-awake.test.mjs, scripts/ci/bkit-test-awake.test.mjs)
DONE — TASK 8: Nested-fixture teardown unconditionally sends `SIGKILL` to already-exited `wrapperPid` and `-wrapperPid` on every passing run without clearing receipts on clean child close or checking process start identity, risking signalling a reused PID — marked and cleared `nested-fixture-*.json` receipts on clean child close in `lookupFailurePreload`, cleared nested run receipts in `runScopedTest` `t.after`, and verified live process start identity (`ps -p <pid> -o lstart=`), process group, and command name before signalling in `cleanupNestedFixtures` (.bkit/templates/scripts/ci/bkit-test-awake.test.mjs, scripts/ci/bkit-test-awake.test.mjs)
