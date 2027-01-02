Verdict: PASS
Failures: 0
Fixable: false
Tasks: 11
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

`Group 4`

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

TASK 11 is satisfied. Each part of its `DONE WHEN` was checked in the codebase:

- **Six places:** the four **Provider stop** bullets (`.bkit/core/workflows/bkit-build.md`, `bkit-debug.md`, `bkit-design.md`, `bkit-plan.md`) and § Helper fallback accounting in `.bkit/core/workflows/bkit-build.md` and `.bkit/core/.bkit/workflows.md` name `lsof -d cwd | grep "{WORKTREE_PATH}"`, give `ps -Ao pid,comm` as the fallback, and say to stop only what the helper started, by its process ID. Both accounting sections say to stop no process that cannot be tied to the helper when `lsof` is missing. The wording matches the text approved in `build-decision-1-3.md` Q1.
- **Order:** in the bullet, the check comes before "Start fresh once more".
- **The command works:** on this machine, the filtered `lsof` listing showed a `sleep` started in this checkout with its process ID, and its rows show a program name and a folder, no arguments.
- **Copies:** the bullet is identical in the clause `workflow-provider-stop`, the four sources, the four snapshots and the 20 copies on the five hosts. The changed Claude, Cursor and OpenCode copies and `.bkit/workflows.md` match their hashes in `.bkit/version`. The old wording is gone. `.bkit/core/engine/tools/instructions.ts` in report mode exits 0 and prints no change.
- **Header length:** the rendered Jira header of `bkit-build` is 19,996 characters, 4 under the limit of 20,000.
- **Word limit:** the workflows count is 59176, which is 297 over the 58879 before this build and within the 400 of "Q45 A". `pnpm bkit:text:ceiling check` passes.
- **Tests run here, one file at a time:** `workflow-shape.test.ts` 459 passed, `trackers.test.ts` 110 passed, `instructions.test.ts` 154 passed. Both planned tests and the planned test of TASK 10 are among them, and the group diff does not touch the test of TASK 10.

Other records:

- **Ceiling raise:** this group raises the workflows ceiling in `scripts/gate/bkit-text-ceiling.json` from 59145 to 59176 without changing its `reason`. This is no gap: `build-decision-1-3.md` Q1 (`Fix now` by `manager`) lists this exact raise, and `build-decision-1-1.md` Q1 lists the file and the 400-word limit (assumed, not the owner's acceptance). Q1 of `build-decision-1-3.md` is titled with `.bkit/core/workflows/bkit-build.md`, not with the ceiling file, and its `approvedSensitive` is `null`.
- **Taken over:** TASK 11 rewrote two assertions of `every workflow routes a helper the provider stopped` from TASK 1, as its `TEST FIRST` names. The new patterns still require that the helper has ended, that none of its commands run and that both come before the fresh start, and the process ID pattern is stricter. Nothing is loosened.
- **Test-first audit:** `Enforced: true`, 0 gaps, 0 unproven.
- **Listing scope (no gap):** when a run adopts the main checkout, `{WORKTREE_PATH}` is also the start of every path under `.worktrees/`, so the filter also shows other builds there. The listing also shows the host's own shell. The instruction to stop only the helper's own processes covers both cases.
- **Run log (no gap):** `build-plan-tasks-4-log.md` has a `RUN` line for `pnpm typecheck` only, although its `DONE` line also reports three test files. Those results were confirmed by the runs above; the typecheck was not repeated here.

## Identified Gaps Log

None

