Question: VERIFY_GAPS
From: holistic
Pause step: 10
Plan: docs/plans/202612/1000-build-one-engine-plan.md
Holistic attempt: 5

**Q2 — Task 27:** Refresh the repository capability graph after Group 7's engine edits? Group 7 exported `isAutomaticStop` from `.bkit/core/engine/commands/workflow/open-decision.ts` and imported it in `decisions.ts` and `status.ts` without rebuilding `docs/capabilities.md` and `DETAILS.md`, so `bash scripts/graphify/bkit-graphify.sh check-at HEAD` fails on those two edge counts.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: accepting would leave docs/capabilities.md out of sync with HEAD and fail pnpm bkit:graph:check; refreshing the graph closes the drift mechanically
Default if unanswered: the run waits for you; taken as B when nobody can be asked
