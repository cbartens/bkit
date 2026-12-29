Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `bkit tests base --diagnose` resets the load wait budget between `diagnoseFailures` and `baseRun`, waiting up to 2x `BKIT_LOCK_WAIT_S` in one CLI invocation and hitting host command timeouts
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-base.ts:1004` · **Goal:** in
  - **DONE WHEN:** One invocation of `bkit tests base --diagnose` shares a single `remainingWaitS` budget initialized once in `testsBaseVerb.run` (`tests-base.ts:887`) across both `diagnoseFailures` (`tests-base.ts:710`, which accepts and returns the remaining budget instead of calling `resolveLoadBudgetS(process.env)` independently) and `baseRun` (`tests-base.ts:1004`), and `dist/` is rebuilt, so when `diagnoseFailures` exhausts `BKIT_LOCK_WAIT_S` under sustained load, `baseRun` inherits `0 s` remaining rather than waiting a second full budget (up to 2400 s on Claude Code, exceeding the host budget and risking a non-zero timeout kill that sends `bkit-build.md` to Failure Path), matching `.bkit/workflows.md` § Tests lock and `docs/testing.md` § Tests lock.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run` fails on the base-commit run waiting a second full budget instead of recording "waited 0 s" after the diagnostic pass already spent the 1 s budget

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A backward wall-clock jump (NTP correction or wake-from-sleep clock resync) resets `waitForRoom` elapsed time toward zero, extending the load wait past `budgetS` and suppressing periodic waiting notes
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/junit.ts:114` · **Goal:** in
  - **DONE WHEN:** `waitForRoom` (`junit.ts:114`) defaults its clock to a monotonic timer (`() => performance.now()`, matching `locks.ts:175`, `tracker.ts:71` and `tests.ts:2910`) rather than wall-clock `Date.now`, rounds up fractional millisecond remainders before calling `sleep` (`Math.ceil(Math.min(LOAD_POLL_MS, budgetMs - elapsedMs))` at `junit.ts:153`) so `Atomics.wait` never truncates a sub-millisecond remainder to `0`, and `dist/` is rebuilt, keeping the wait bounded to `budgetS` and minute notes on cadence across wall-clock adjustments (`.bkit/workflows.md` § Tests lock, `docs/testing.md` § Tests lock).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `waitForRoom uses a monotonic clock so a backward wall-clock jump does not extend the wait budget` fails on `waitForRoom` sleeping beyond the 10 s budget when `Date.now` steps back 30 s while `performance.now` advances normally

<!-- bkit:task 2 end -->
