Question: VERIFY_GAPS
From: verify
Pause step: 9
Plan: docs/plans/202612/1257-feature-unblock-bkit-plan.md
Group: 4
Verify attempt: 1

**Q1 — Task 18:** The recorded unit test for `status route` reading an external linked worktree seeds only one `debug` run in `status.jsonl` while expecting `debugAttempt: 3`, even though `debugStart` computes `debugAttempt` from the count of `debug` runs (`1` for a single seeded run). The production implementation in `.bkit/core/engine/commands/lib.ts` (`statusLocation`) already resolves the external linked worktree and returns `debugMode: "SOAK"`. Should we fix the recorded test fixture in `.bkit/core/engine/commands/workflow/status.test.ts` via a takeover task?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: the production code is correct and the recorded test fixture in `.bkit/core/engine/commands/workflow/status.test.ts` needs a takeover task so it seeds two closed debug runs before the open run (yielding `debugAttempt: 3` and `debugMode: "SOAK"`)
Default if unanswered: the run waits for you; taken as B when nobody can be asked
