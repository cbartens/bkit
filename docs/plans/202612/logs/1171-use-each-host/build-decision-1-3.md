Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1171-use-each-host-plan.md
Group: 4
Verify attempt: 2

**Q1 — Task 13:** On Cursor, the host's own deny list no longer refuses a no-verify flag (`--no-verify` or `-n`) in the middle of a command with more arguments after it, such as `git commit --allow-empty --no-verify -m x`; only the bkit hook refuses it there. The entries the DONE WHEN lists would close that, but they would also refuse an honest commit whose quoted message ends in the flag (`git commit -m "drop -n now"`, which the hook allows) and they fail task 11's planned test, so no fix round can add them. Should the build accept the gap as hook-only on Cursor and reword task 13's DONE WHEN to name it?
A) Accept — the item is recorded as accepted and the build moves on; task 13's DONE WHEN is reworded to name the mid-command no-verify flag as refused by the hook only on Cursor.
B) Fix now — one more fix round runs before the build moves on: a different Cursor entry shape, with a changed planned test.
C) Stop — the run stops and hands over; the next run resumes here.
Recommended: none — the gap is logged `Fixable: false`, so the choice between rewording the DONE WHEN and changing a planned test belongs to the owner.
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-07):
> Q1=A
