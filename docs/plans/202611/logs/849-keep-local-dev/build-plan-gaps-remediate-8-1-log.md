Verdict: CONCERNS
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 17: the install outlives a stop of bkit — `install` now runs `pnpm` with `spawnSync` in the caller's process group, with `timeout` and `killSignal: "SIGKILL"`, and creates no temporary folder; the new test "a stop signal to the caller's process group ends the install" failed before the fix and passes after it (`.bkit/core/engine/commands/workflow/local-dev.ts`). What the time limit leaves running: only `pnpm` is killed at the limit. A stub run with the same `spawnSync` options returned after 1004 ms and its background child kept writing for the next second, so a process that `pnpm` started, such as a lifecycle script, runs on with no limit. Not tried with a real `pnpm install`. Recorded as `local-dev-install-time-limit-leaves-child-processes-running`, and the row `time-limited-run-to-log-command-outlives-an-interrupt` no longer names the install as affected (`docs/failures.jsonl`)
DONE — Local tests: `bkit tests changed --fallback=bkit:gate:static-unit` exit 0, 88 test files with 6879 passed and 8 skipped, then 27 test files with 2772 passed and 3 skipped. The first run exited 1 on an unused import in the new test, which also failed the gate probe test that expects a clean typecheck; the import was removed. `pnpm build` and `pnpm bkit:generate` exit 0; generate skipped the capability register because graphify is not installed
