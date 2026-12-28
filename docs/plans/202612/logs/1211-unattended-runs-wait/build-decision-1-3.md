Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1211-unattended-runs-wait-plan.md

**Q1 — Task 28 C1-10 [.bkit/templates/.github/workflows/bkit-cloud.yml:568]:** When CI turns green while an answered `debug` wait is pending, routing to `debug` crashes `/bkit-auto` Step 1 (`runs context` exit 8 because there is no failed CI run at the PR head) and marks the issue `bkit:failed`. Fixing this requires either expanding the approved sensitive-file list to update `runs.ts` / `dist/commands/workflow/runs.js` and `bkit-auto.md` (so `debug` can resume without a failed CI run ID), or changing Task 21 so an answered `debug` wait fails closed as `waiting` on green CI (with a takeover of Task 21's test). How should the build handle Task 28?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — fixing requires either expanding approved sensitive files or changing Task 21's routing contract, which only the owner can decide
Default if unanswered: the run waits for you; stops when nobody can be asked


Owner (2026-12-28):
> Q210 B.1 (https://github.com/cbartens/bkit/issues/1211#issuecomment-8123159960)
