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

`build-plan-verify-8-1.md` (`CONCERNS`, one gap in Task 17): a stop signal to the caller's process group left the install running. The fix round closed that gap. `install` now runs `pnpm` with `spawnSync` in the caller's group, and the test "a stop signal to the caller's process group ends the install" passes.

## Notes

Tasks 16 and 18 are satisfied. Task 17 has one gap, a different one from attempt 1: the fix replaced a limit that ended the whole install with one that ends only the first process.

Task 17, the gap:

- `DONE WHEN` says the install of the sync ends after the bound. Measured with the committed `dist/`, a real `pnpm install --frozen-lockfile` in a scratch folder, a `preinstall` script of 8 s and the limit set to 4 s:
  - `packageManager` pinned to 10.34.9, started by `pnpm` 10.28.0: `install` returned `false` after 4.0 s and logged "was stopped". The `preinstall` script ran to its end 4.7 s later, and `pnpm` then started and finished `postinstall`. So the installer itself ran on and completed, not only a script of it.
  - No pinned version, so no second `pnpm`: `preinstall` ran to its end 4.4 s after the return, and `postinstall` never started. Here only the lifecycle script outlives the limit.
  - With a limit of 60 s, both cases returned `true` with nothing left running.
- The first case is this repository on this host: `pnpm` is 10.28.0 outside the repository and 10.34.9 inside it.
- An install that hangs there stays running without a limit. The line then tells the owner to run the install by hand, which starts a second one in the same folder.
- The row `local-dev-install-time-limit-leaves-child-processes-running` in `docs/failures.jsonl` is `OPEN` and carries no decision, so it does not close the gap. It names lifecycle scripts only and says a real `pnpm install` was not tried.
- A fix has to meet both conditions: the limit ends every process the install started, and the install stays in the caller's process group, so that SIGKILL to that group still ends it. Attempt 1 failed the second, this one fails the first. One way inside `local-dev.ts`, not tried: at the limit, collect the descendants of `pnpm` while it is still alive, then kill them and `pnpm`. Killing `pnpm` first loses the link to its children.
- The test "an install that outlives its time limit reports installed false" uses `exec sleep 5`, a single process, so it cannot see this. A regression test needs a stub that starts a child.

Task 17, what holds:

- The close does not hang: at the limit it goes on, with `installed: false`, the existing re-run line and an unchanged exit code.
- `workflows close --flush --post` posts its comment before the sync starts, and `finalReturn` carries the `Local dev:` line.

Task 16: a deletion that touches a changed file blocks with `edited-files` and names the file in the log; an unrelated deletion fast-forwards and stays. The staged check gives the same result as before.

Task 18: the 30 s wait, the check of the reflog answer and the regression test are in place. The fix round did not touch `ledgers.ts` or its test, so the two temporary changes of `lockIndex` that attempt 1 repeated were not repeated here.

Checks run here: `local-dev.test.ts` and `ledgers.test.ts` 217 passed; `workflows-close.test.ts` and `local-dev-reachability.test.ts` 128 passed; `pnpm typecheck`, `bkit-check-dist.mjs --ref=HEAD` and `pnpm bkit:text:ceiling check` exit 0.

Test-first audit: `Enforced: true`, 0 gaps, 0 unproven. The rows in `docs/deferrals.jsonl` whose key starts with `849-` were taken as decided; none covers this gap. This report wrote no ledger row.

## Identified Gaps Log

TASK 17: `.bkit/core/engine/commands/workflow/local-dev.ts` `install` — the install does not end at `LOCAL_DEV_INSTALL_TIMEOUT_S`: the limit kills only the started `pnpm`, so where that `pnpm` hands over to the version pinned in `packageManager` (this repository on this host: 10.28.0 to 10.34.9) the real install runs on with no limit and completes after the sync reported `installed: false` and "was stopped" — Fixable: true
