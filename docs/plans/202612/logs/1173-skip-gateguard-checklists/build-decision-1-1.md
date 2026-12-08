Question: VERIFY_GAPS
From: holistic
Pause step: 10
Plan: docs/plans/202612/1173-skip-gateguard-checklists-plan.md
Holistic attempt: 1

**Q1 — Task 3:** One planned test does not prove what it claims on Linux CI. It should show that a shell write to a file outside the repository gets no GateGuard checklist, but it builds that path under the system temp folder, which is `/tmp/` on Linux and is already silenced by an older rule. So on Linux the test passes even without the new code. The fix is a one-line test change: write to the planned literal `/opt/bkit-scratch/notes.ts` instead. Fix it now? The test is `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout`; the fix round could not change it because only the tests step may rewrite a planned test.
A) Fix now — one more fix round runs before the build moves on
B) Accept — the item is recorded as accepted and the build moves on
Recommended: A) Fix now — the change is one line, and without it the outside-repository case is unproven on the CI machines that run the suite
Default if unanswered: the run waits for you; taken as A when nobody can be asked
