Verdict: CONCERNS
Failures: 2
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

- `build-plan-verify-8-1.md` (`CONCERNS`): a stop signal to the caller's process group left the install running. Closed, except in the short time gap 1 below describes.
- `build-plan-verify-8-2.md` (`CONCERNS`): the limit ended only the first `pnpm`. Closed. Measured again with a real `pnpm install`, `packageManager` pinned to 10.34.9 and started by 10.28.0: with a limit of 4 s, `install` returned `false` after 4.0 s, the `preinstall` script wrote nothing in the next 10 s and `postinstall` never started. With a limit of 60 s it returned `true` and both scripts finished.

## Notes

Tasks 16 and 18 are satisfied. Task 17 has two gaps, both in the new `killTree`. Both are rare, and both are measured against the caller's two conditions: never pause or end a process that is not below the install, and leave no paused process behind.

Gap 1, a paused process stays behind:

- `killTree` blocks the process, and `bkit` has no handler for SIGINT, SIGTERM or SIGHUP at that point, so such a signal ends it at once. A paused process keeps the signal pending and never acts on it.
- Real `ps`, stub `pnpm`, signal to the caller's process group about 80 to 100 ms after the 2 s timer was set to fire (the delay includes the start of node): `pnpm` stayed paused in 10 of 20 runs with SIGTERM and in 9 of 20 with SIGINT. These runs were aimed at the moment of the limit. With a `ps` slowed to 1 s, one run each of SIGINT, SIGTERM and SIGHUP left it paused; SIGKILL to the group left nothing.
- The time at risk is the run time of `killTree`: about 20 to 60 ms here, longer when `ps` is slow (up to 5 s per call).
- Possible fix, not tried: listen for the three signals while `killTree` works, and send the signal on after the kill. `lockIndex` in `ledgers.ts` already handles these signals in a similar way.

Gap 2, a signal to a process outside the install:

- The list grows while the rows of one `ps` output are read. A parent found in that output was still running when `ps` read it, so it can have reaped its child before the child's number is signalled.
- With a stub that starts many short processes, 3 to 6 of about 118 numbers per run were already free when SIGSTOP was sent, in each of 5 runs. Each such number stays in the list, its later children would be taken too, and it gets SIGKILL at the end.
- Harm needs the system to give that number to another process in the meantime. Numbers run up to 32768 here, so that takes about 32000 new processes within the run time of `killTree`. This was not reproduced and is very unlikely.
- Possible fix, not tried: in each round, take only children of processes that were paused before that `ps` started, and drop a number when the pause answers `ESRCH`.

`killTree`, what holds:

- No sibling of the install and no `bkit` process was signalled in any run. The runs covered nested children, a child in its own session, fork churn, a stub that ignores SIGTERM and a `ps` that hangs. Nothing was left paused when `bkit` was not stopped.
- `pnpm`'s own number cannot be reused during `killTree`, because node reaps it only after `killTree` returns (read from code).
- It ends: at most 50 rounds, each `ps` at most 5 s. With a hanging `ps`, `install` returned 5 s after the limit, killed `pnpm` only and logged the warning.
- macOS, by reading only: the `ps` options and the signals exist there, and the bounds are the same. Where a sandbox refuses `ps`, only `pnpm` is killed and the warning is logged.
- A process whose parent ended before the limit is not found and runs on without a warning. The fix log and `docs/knowledge.jsonl` name this limit. No gap.

Task 17, the rest: the timed-out install reports `installed: false` with the existing re-run line, the ship close posts its comment before the sync, and `finalReturn` carries the `Local dev:` line.

Task 16: an unstaged deletion of a changed file blocks with `edited-files` and is named in the log; an unrelated one stays and `dev` moves. The staged check gives the same result as before.

Task 18: the 30 s wait, the check of the reflog answer and the foreign-lock test are in place. `ledgers.ts` and its test are unchanged since attempt 1, so its proof with the two temporary changes of `lockIndex` was taken over and not repeated.

Checks run here: `local-dev.test.ts` and `ledgers.test.ts` 219 passed; `workflows-close.test.ts` and `local-dev-reachability.test.ts` 128 passed; `pnpm typecheck`, `bkit-check-dist.mjs --ref=HEAD` and `pnpm bkit:text:ceiling check` exit 0. `bkit-text-ceiling.json` is unchanged in this group.

Test-first audit: `Enforced: true`, 0 gaps, 0 unproven. The rows in `docs/deferrals.jsonl` whose key starts with `849-` were taken as decided; none covers these gaps. This report wrote no ledger row.

## Identified Gaps Log

TASK 17: `.bkit/core/engine/commands/workflow/local-dev.ts` `killTree` — the install does not end when SIGINT, SIGTERM or SIGHUP stops `bkit` between the pause and the kill: `bkit` ends at once, and `pnpm` and the processes already paused stay paused with nobody left to end them (reproduced with the real `ps`) — Fixable: true
TASK 17: `.bkit/core/engine/commands/workflow/local-dev.ts` `killTree` — it can signal a process that is not below the install: it takes children of a parent that was still running when `ps` listed them, and it keeps a number for which the pause answered `ESRCH`, so it later sends SIGKILL to a number the system may have given to another process (signals to free numbers measured; a hit on another process not reproduced) — Fixable: true
