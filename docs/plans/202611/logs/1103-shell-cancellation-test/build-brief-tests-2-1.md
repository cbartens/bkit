# Brief: group 2 — Challenge round 1 findings (tests)

Plan: Shell cancellation lookup recovery Implementation Plan

## Why and what

### Context & Goals

Retry an unavailable first process-table lookup once while the wrapper's own shell remains live, so the wrapper can signal a ready worker and await its cleanup. Preserve bounded failure evidence from the lookup and cancellation fixture. The investigation reproduced this failure path, while the recorded gate's original trigger remains unconfirmed.

## Where it fits

- Group 1: Recover shell cancellation and preserve its failure evidence — done
  - TASK 1: Retry the unavailable initial lookup once and retain bounded cancellation diagnostics in both copies — done
  - TASK 2: Document the lookup retry and cancellation failure evidence — done
- Group 2: Challenge round 1 findings — this group
  - TASK 3: Nested `spawnSync` 8 s timeout beats the inner fixture's 8 s cleanup deadline under load, leaking the detached wrapper, worker, macOS `caffeinate` sleep assertion, and temp directory — open
  - TASK 4: `cancellationFixture` silently omits failure diagnostics when the wrapper exits early or hits the 8 s deadline with empty `stderr`, races `stderr` drain before `await closed`, and leaks diagnostic lines on passing runs — open
  - TASK 5: `until` throws a bare timeout message without fixture evidence, leaving JUnit `<testcase><failure>` records from `bkit:test:file` devoid of wrapper `stderr`, exit state, and worker markers — open

## The work

<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Nested `spawnSync` 8 s timeout beats the inner fixture's 8 s cleanup deadline under load, leaking the detached wrapper, worker, macOS `caffeinate` sleep assertion, and temp directory
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:287` · **Round:** 1
  - **DONE WHEN:** In both byte-identical test files (`.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `scripts/ci/bkit-test-awake.test.mjs`), `"cancellation fixture reports captured wrapper diagnostics on failure"` no longer cuts off its nested `node --test` child before the inner `cancellationFixture`'s 8 s `deadline` can kill the detached process group, and cleans up any inner detached wrapper process group and `tmp/awake-cancel-*` directory in `t.after` if the nested run times out while keeping the existing 8 s fixture deadline and 12 s test timeout (`docs/testing.md` § Runner configuration).
  - **TEST FIRST:**
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `cancellation diagnostics test cleans up inner detached processes when the nested run times out` fails on a slowed nested run hitting `spawnSync`'s 8000 ms timeout before the inner fixture's 8000 ms deadline, terminating `node --test` without running `t.after` and leaving the detached `bkit-test-awake.mjs` process group, infinite-loop worker, macOS `caffeinate` assertion, and `tmp/awake-cancel-*` folder alive.
    - `scripts/ci/bkit-test-awake.test.mjs` `cancellation diagnostics test cleans up inner detached processes when the nested run times out` fails on a slowed nested run hitting `spawnSync`'s 8000 ms timeout before the inner fixture's 8000 ms deadline, terminating `node --test` without running `t.after` and leaving the detached `bkit-test-awake.mjs` process group, infinite-loop worker, macOS `caffeinate` assertion, and `tmp/awake-cancel-*` folder alive.
<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->
- [ ] **TASK 4:** `cancellationFixture` silently omits failure diagnostics when the wrapper exits early or hits the 8 s deadline with empty `stderr`, races `stderr` drain before `await closed`, and leaks diagnostic lines on passing runs
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:81` · **Round:** 1
  - **DONE WHEN:** In both byte-identical test files (`.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `scripts/ci/bkit-test-awake.test.mjs`), `cancellationFixture`'s `t.after` snapshots `child.exitCode`, `child.signalCode`, and marker files (`ready`, `cancelled`, `finished`) before `killGroup("SIGKILL")`, awaits `closed` so buffered `child.stderr` drains completely, and emits failure diagnostics only when `!t.passed` — reporting early-exit and deadlined failures even with empty `stderr` while keeping passing test output unchanged (`docs/testing.md` § Local test sleep prevention, `docs/observability.md` § Signals).
  - **TEST FIRST:**
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `cancellation fixture reports exit state and markers when a failed wrapper exits without stderr` fails on `t.after` skipping diagnostics when `stderr` is empty and `child.exitCode` is non-null after a cancellation assertion fails.
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr` fails on `"shell cancellation bounds persistent lookup failure and reports it"` emitting a `wrapper pid=` diagnostic block during a passing run.
    - `scripts/ci/bkit-test-awake.test.mjs` `cancellation fixture reports exit state and markers when a failed wrapper exits without stderr` fails on `t.after` skipping diagnostics when `stderr` is empty and `child.exitCode` is non-null after a cancellation assertion fails.
    - `scripts/ci/bkit-test-awake.test.mjs` `cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr` fails on `"shell cancellation bounds persistent lookup failure and reports it"` emitting a `wrapper pid=` diagnostic block during a passing run.
<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->
- [ ] **TASK 5:** `until` throws a bare timeout message without fixture evidence, leaving JUnit `<testcase><failure>` records from `bkit:test:file` devoid of wrapper `stderr`, exit state, and worker markers
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:20` · **Round:** 1
  - **DONE WHEN:** In both byte-identical test files (`.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `scripts/ci/bkit-test-awake.test.mjs`), `until` includes the cancellation fixture's bounded `stderr` tail, wrapper `pid`/`exit`/`signal`, and worker marker state inside the failed `AssertionError` message alongside the waiting phase so both `spec` output and JUnit `<testcase><failure>` elements emitted by `scripts/ci/bkit-test-file.mjs` carry the failure evidence (`docs/testing.md` § JUnit reports for bkit, `docs/observability.md` § Signals).
  - **TEST FIRST:**
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element` fails on `--test-reporter=junit` recording only `timed out waiting for worker cancellation` inside `<testcase><failure>` while emitting wrapper state and `lookup-fixture-unavailable` only as an unattributed top-level XML comment outside `<testcase>`.
    - `scripts/ci/bkit-test-awake.test.mjs` `cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element` fails on `--test-reporter=junit` recording only `timed out waiting for worker cancellation` inside `<testcase><failure>` while emitting wrapper state and `lookup-fixture-unavailable` only as an unattributed top-level XML comment outside `<testcase>`.
<!-- bkit:task 5 end -->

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
