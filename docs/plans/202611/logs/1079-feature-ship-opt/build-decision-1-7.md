Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202611/1079-feature-ship-opt-plan.md
Group: 8
Verify attempt: 2

**Q2 — Task 26:** Task 26 makes the area-map upgrade warn when `.agents/docs.md` has a row bkit cannot read. The code is right and its test passes. Two sentences of documentation promise more than the code does: the `docs/migrations.md` row "Responsibility map moved to `docs/areas.md`" and the matching `CHANGELOG.md` Upgrade Notes line say any unreadable row gets a warning. In fact the warning appears only when bkit leaves the index untouched, the index has an unreadable row and there is no `docs/areas.md` row yet. If the index also has a readable `docs/components.md` row (rewritten) or already lists `docs/areas.md`, nothing is printed. The verifier found this in its second and last round; it is a two-sentence rewording that the fix round can do.
A) Accept — the two sentences stay as written and the build moves on with docs that overstate the warning
B) Fix now — one more fix round rewords the migrations row and the changelog line to the real condition before the build moves on
Recommended: B) Fix now — docs must match code in the same change, and the rewording is small and contained
Default if unanswered: the run waits for you; taken as B when nobody can be asked
