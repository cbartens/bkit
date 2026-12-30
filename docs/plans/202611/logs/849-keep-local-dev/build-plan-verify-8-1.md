Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 16, 18
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 8

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Tasks 16 and 18 are satisfied. Task 17 has one gap; the rest of its `DONE WHEN` holds.

Task 17, the gap:

- `install` in `local-dev.ts` has one caller, `bringLevel`. Every verb that calls `syncLocalDev` reaches it there, so all of them are affected (`workflows close` and `handover`, `branches push`, `land` and `sync-dev`, `roadmap mirror`, `runs dispatch`).
- Reproduced with the `dist/` before and after the group and a stub `pnpm` that writes every 0.2 s. SIGINT, SIGTERM and SIGKILL to the caller's process group ended the install before the group. Now it runs on: with a limit of 3 s it still wrote 4 s after the interrupt.
- This is the case the task's title names (the host's command limit), so the install is unbounded where the bound is needed. A re-run of `sync-dev` then reports `equal` and does not say that an install is still running or has failed.
- The row `time-limited-run-to-log-command-outlives-an-interrupt` in `docs/failures.jsonl` records it as read from code and `OPEN`. It carries no decision, so it does not close the gap.
- Its remediation (forward SIGHUP, SIGINT and SIGTERM in the watchdog of `junit.ts`) does not cover SIGKILL, and `junit.ts` is not among the plan's allowed files. A `spawnSync` in `local-dev.ts` with `timeout` and `killSignal` keeps the install in the caller's group and stays inside the allowed files. Its limit would end `pnpm` itself, not surely its children. That alternative was not tried.

Task 17, what holds:

- Without an interrupt, the limit ends the install and its children: with a limit of 1 s, a stub and its background child that both ignore SIGTERM stopped, and `install` returned `false`. Success, exit 3, a missing `pnpm` and one without execute permission give the same result and log text as before. An install killed by a signal now logs `exited 137` instead of `exited null`.
- The ship close prints the same fields and exit codes. The 18 existing `close --flush (ship)` tests ran in scratch copies of the code before and after the group, with the printed fields, the `localDev` state, `landed.via` and the exit code recorded: no difference. They cover a direct landing, a close PR merged and unmerged, a blocked sync, a failed fetch, a failed install and a failed push (10, no `localDev`). Exits with no output (11) do not reach the changed code. `localDev` now stands after `commentFile` and `tracker` in the output.
- By reading: when posting the comment throws, the sync still runs in `finally` and the error goes on, as before.

Task 16: the staged check is unchanged. An unstaged deletion that the update also deletes is reported as `blocked` too, which the `DONE WHEN` wording asks for.

Task 18: both changes of `lockIndex` were repeated in a scratch copy. With no lock created, and with a foreign lock removed, the same two `commitOwnSet` tests fail; without a change all 16 pass.

Points that are no gap:

- A stop signal during the wait for a foreign `index.lock` takes effect only when the wait ends, because the wait blocks the process. Measured: 28.6 s now, 3.6 s before. The foreign lock stays. The task asks for the 30 s wait. No ledger row covers it.
- `install` can now throw when the temporary folder cannot be written. The sync then reports `unavailable` although `dev` has moved. Read from code, not reproduced.

Checks run here: `ledgers.test.ts` and `local-dev.test.ts` 216 passed; `workflows-close.test.ts` and `local-dev-reachability.test.ts` 128 passed; `pnpm typecheck`, `bkit-check-dist.mjs --ref=HEAD` and `pnpm bkit:text:ceiling check` exit 0.

Test-first audit: `Enforced: true`, 0 gaps, 0 unproven. This report wrote no ledger row.

## Identified Gaps Log

TASK 17: `.bkit/core/engine/commands/workflow/local-dev.ts` `install` — the install does not end after `LOCAL_DEV_INSTALL_TIMEOUT_S` when the host or a user stops `bkit` first: `runToLog` starts it in its own process group, so SIGINT, SIGTERM or SIGKILL to the caller's group ends `bkit` and the watchdog, and the install runs on with no time limit (before this group the same signals ended it) — Fixable: true
