Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 20: ship's close cleans up last — `shipClose` returns `level` and `finish`; the `close --flush` branch posts the comment, syncs local `dev`, then removes the worktree and branch, releases the lock and starts the disk clean-up in a `finally`. The 4 planned tests pass, and `workflows-close.test.ts` with `close-squash.integration.test.ts` pass (156/156); typecheck, lint and format of the changed files pass (.bkit/core/engine/commands/workflow/workflows.ts, .bkit/core/.bkit/workflows.md, dist/commands/workflow/workflows.js)
DONE — TASK 20: trap (a) — the ship close writes `commentFile` into the main checkout; two added assertions in `the ship close posts its comment before the local dev install runs` check that the worktree is gone and the printed file exists (.bkit/core/engine/commands/workflow/workflows-close.test.ts)
DONE — TASK 20: trap (b) — checked by a temporary test, since removed: with the tracker answering 502 the comment step writes `.bkit/friction.jsonl` and the body file into the main checkout and the worktree is removed; with the comment step run from the worktree it was kept as `uncommitted`. The working-tracker case is the assertion above
DONE — TASK 20: `sessionRemoval` takes the main checkout for its Git lookup, so `--session-dir` still works once the worktree is gone (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — TASK 20: follow-up to the exit 11 refusal — `the ship close posts its comment before the local dev install runs` is back to its committed text; its two assertions moved to the new test `the ship close's comment file outlives the worktree`, which failed with the comment file written into the worktree and passes now; this replaces the two added assertions named in the trap (a) line above (.bkit/core/engine/commands/workflow/workflows-close.test.ts)
DONE — TASK 20: a failing tracker can still leave local `dev` behind — trial (main checkout on `dev`, tracker 502, a new friction row in the worktree): `blocked: edited-files`, worktree removed; the build at 58c142e38 gave the same git refusal on `.bkit/friction.jsonl`. No small change in workflows.ts avoids it: posting from the worktree keeps the worktree, and dropping the workflow name loses the row and the comment's run association. Code unchanged; deferral 849-ship-comment-failure-row-can-block-the-sync (docs/deferrals.jsonl)
DONE — TASK 20: checks after the follow-up — `workflows-close.test.ts` with `close-squash.integration.test.ts` 157/157; typecheck, lint, format and the word limit pass; `pnpm build` ran (dist/commands/workflow/workflows.js)
