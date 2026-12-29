Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1001-build-engine-routes-plan.md
Group: 1
Verify attempt: 2

**Q1 — Task 5:** The source build workflow has one stray blank line that its rendered copies, the stored snapshot and the shared-wording index lack, so four drift checks fail (`.bkit/core/workflows/bkit-build.md:350`; `instructions-coverage.test.ts`, `trackers.test.ts`, `instructions.ts`, `bkit check`). Should a fix round remove it and bring the copies back in line?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — the fix is one deleted line plus a re-render, and the drift checks fail in CI until it lands.
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q2 — Task 5:** The generated map of engine symbols is stale after the last fix round changed the engine, so the graph check fails (`docs/capabilities.md`, `DETAILS.md`, `pnpm bkit:graph:check`). Should a fix round regenerate it?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — regenerating is mechanical, and the graph gate fails until it is done.
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q3 — Task 5:** The plan's required proof that the built tool installs cleanly into a fresh project for all five hosts, plus the static gate, was never run or recorded (scratch consumer install with all five host flags, consumer `check`, `pnpm bkit:gate:static`). Should a fix round run and record them?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — the plan's DONE WHEN requires this evidence, and green unit tests do not prove the install works.
Default if unanswered: the run waits for you; taken as B when nobody can be asked

Owner (2026-12-11):
> Asked: Route for #1001 and #885: mark the gapped task done, with the note "gaps carried by task N", so the build reaches its fix task instead of failing. My recommendation is A.
> ok
> Applied: TASK 5 ticked `[x]`, title ends ` — gaps carried by task 6`.
