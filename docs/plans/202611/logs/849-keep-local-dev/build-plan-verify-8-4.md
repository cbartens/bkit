Verdict: PASS
Failures: 0
Fixable: false
Tasks: 16, 17, 18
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

- `build-plan-verify-8-1.md` (`CONCERNS`): a stop signal to the caller's process group left the install running. Closed.
- `build-plan-verify-8-2.md` (`CONCERNS`): the time limit ended only the first `pnpm`. Closed, and measured again below.
- `build-plan-verify-8-3.md` (`CONCERNS`): a stop signal during `killTree` left paused processes behind, and `killTree` could signal a process outside the install. Both are closed.

## Notes

Tasks 16, 17 and 18 are satisfied.

Task 17, measured with the committed `dist/`:

- Real `pnpm install --frozen-lockfile`, `packageManager` pinned to 10.34.9 and started by 10.28.0: with a limit of 4 s, `install` returned `false` after 4.0 s, `preinstall` wrote nothing in the next 8 s and `postinstall` never ran. With a limit of 60 s it returned `true` and both scripts finished. Without a pinned version (limits of 3 s and 60 s) the result was the same.
- Stop signals aimed at the limit, with the real `ps` and stub installs of several process levels: in 76 runs whose signal (SIGHUP, SIGINT or SIGTERM) came after the limit, nothing was left. No run left a paused process.
- In 3 more runs, processes that ignore the signal ran on, not paused. The test script marks the limit just before `killTree` starts, so the signal most likely came between the two. That is the first limit listed below.
- A process outside the install: each round takes only children of processes paused before that `ps` started, and a number whose pause fails is dropped. The test for this passes.
- `workflows close --flush --post` posts its comment before the sync starts, and `finalReturn` carries the `Local dev:` line. The exit code does not depend on the sync.

`lockIndex` after the move into `holdStopSignals`: it behaves as before. The builds of `42b32547f` and of today gave the same exit, output, lock state and number of commits in 12 of 12 cases: no signal and three signals, each with a running commit, with another listener, and while waiting for a foreign lock. The listeners are gone afterwards. The only intended difference is the longer wait.

Task 18: the two temporary changes of `lockIndex` were repeated on today's code in a scratch copy. With no lock created, 2 `commitOwnSet` tests fail; with a foreign lock removed, 1 fails. The reflog answer is used only when it is a parent or the commit that was read.

Task 16: an unstaged deletion of a changed file blocks with `edited-files` and is named in the log; an unrelated one stays and `dev` moves. The staged check gives the same result as before.

Remaining limits, none of them a gap:

- LOW: a stop signal before the limit leaves a process running that ignores it. Measured with the code before and after the group: the same processes remain (SIGTERM and SIGINT to the group, SIGTERM to `bkit` alone).
- LOW: a process whose parent ended before the limit is not found and runs on, without a warning. The same holds for a chain in which each process starts the next one and ends. Taken from the fix logs, not repeated. Before the group the install had no limit at all, and a real `pnpm install` ends completely.
- LOW: a parent that ignores SIGCHLD can free the number of an ended child between the list and the pause. Harm needs the system to give out that number again in that moment. Read from code, not reproduced.
- LOW: when `ps` always fails, only `pnpm` is killed and a warning is logged. The test for this passes.
- LOW: a stop signal during the wait for a foreign `index.lock` takes effect when the wait ends, now up to 30 s. The task asks for that wait.
- LOW: the order of the kill (children first) has no test, and macOS was not tested.

Checks run here: `local-dev.test.ts` and `ledgers.test.ts` 223 passed; `workflows-close.test.ts` and `local-dev-reachability.test.ts` 128 passed; `pnpm typecheck`, `bkit-check-dist.mjs --ref=HEAD` and `pnpm bkit:text:ceiling check` exit 0. `bkit-text-ceiling.json` is unchanged in this group.

Test-first audit: `Enforced: true`, 0 gaps, 0 unproven. The rows in `docs/deferrals.jsonl` whose key starts with `849-` were taken as decided. This report wrote no ledger row.

## Identified Gaps Log

None
