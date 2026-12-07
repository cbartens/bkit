Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1171-use-each-host-plan.md
Group: 3
Verify attempt: 2

**Q1 — Task 9:** The code for task 9 is done, but its live-run proof is incomplete: the Claude Code and OpenCode runs that refused the plan's two commands had no control run, so they do not show that each host's own deny list did the refusing rather than a blanket refusal of every unallowed command. The gap is evidence for a tracker comment, not code. Should the build accept it here and move on, with the evidence re-run outside the build (control runs that must succeed, test runs that the deny rule must refuse, raw output kept in `tmp/1171-g3/live/`) and checked by the manager before landing?
A) Accept — the item is recorded as accepted and the build moves on; the live evidence is re-run outside the build and the manager checks it before the branch lands.
B) Fix now — one more fix round runs before the build moves on: a new task re-runs the live checks inside the build.
Recommended: A) Accept — accepted at verify because the gap is live-run evidence, not code; the evidence is re-run outside the build and checked by the manager before landing.
Default if unanswered: the run waits for you; taken as A when nobody can be asked
