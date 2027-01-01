Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log

SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/node/rules/typescript.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
DONE — TASK 1: Extract a shared ship.merge attempt-routing helper in counters.ts — routeShipMergeAttempt and shipMergeRoute exported; counters.test.ts passes (.bkit/core/engine/commands/workflow/counters.ts)
BLOCKED — TASK 2: test `.bkit/core/engine/commands/workflow/runs.test.ts` `exit 80 prints next null from runs gate and runs revalidate, and an unreadable PR head prints failure with no refusal row` — its second revalidate case (fake `run list` exits 4) expects exit 80, but `pollOnce` reads that as a failed poll: a reproduction probed 6 times over 50 s and exited 5, past the test's 30 s limit; reaching 80 means changing an exit code, which the plan forbids. The required rewrite makes that case expect what `pollOnce` does or reach 80 by having no `gh` for the probe. All other TASK 2 code is built, and the test's remaining gate cases printed next: null at exit 80 when run by hand.
DONE — TASK 3: Replace the seven pasted MERGE_ATTEMPT blocks in bkit-ship.md Steps 9 and 10 with printed next routing — no `counters route` call left, fewer than 34 Step 10 condition lines, instructions tests and `bkit:text:ceiling check` pass; `workflows` ceiling lowered 59147 → 58900 with `lower --worktree` (.bkit/core/workflows/bkit-ship.md)
BLOCKED — TASK 4: test `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts` `one count covers refusals and failed merges: the workflow holds no routing block of its own` — expects 2 `runs gate` fences in the whole of bkit-ship.md, but there are 3: two in Step 10 and the unchanged post-merge `runs gate --squash-of … --capstone-only --record="{STATUS}" --wait` in Step 12. The required rewrite expects 3, or counts Step 10 only. The other TASK 4 updates are made: the owner-wait-rows.test.ts `**If** exit 1 →` check now reads the printed `ask` route, and the bkit-ship.none.txt snapshot is regenerated.
BLOCKED — bkit:generate: Vitest tests lock exited before readiness (75) on `vitest run .bkit/core/engine/render -u`. The single command never finished: three tries gave up or failed at that step (waits of 60 s, 540 s and 3600 s) and a fourth was stopped on the manager's direction. Run in its place: cli:sync, prettier, build, instructions:sync and upgrade finished inside the stopped fourth run (upgrade: 0 writes); `bkit:graph:refresh --worktree` and `instructions:sync` re-run by themselves, exit 0; the four render test files run one at a time with `bkit:test:file` (hosts 159, models 47, parts 11, trackers 110 passed)
BLOCKED — TASK 5: Rebuild dist, refresh mirrors and verify — built and mirrored (`node dist/cli.js check` reports 0 writes; `bkit:lint:prose` has 0 errors and 3 warnings), but `bkit:generate` did not run as one command (line above) and `pnpm bkit:gate:static-unit-integration` in its DONE WHEN was not run: the `Local tests` rule leaves full gates to the pre-push hook and CI, and the two planned tests logged above would fail it
