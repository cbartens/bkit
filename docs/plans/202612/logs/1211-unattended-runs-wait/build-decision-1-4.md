Question: VERIFY_GAPS
From: verify
Pause step: 9
Plan: docs/plans/202612/1211-unattended-runs-wait-plan.md
Group: 7
Verify attempt: 1

**Q1 — Task 27:** An earlier locked test fixture for Task 23 fails after Task 27 tightened handover confirmation because it seeds `owner-pause` without a `question-handover` row. Should the build add a takeover task to seed `question-handover` in `.bkit/core/engine/commands/workflow/workflows.test.ts` (`waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again`), or accept the gap?
A) Fix now — one more fix round runs before the build moves on
B) Accept — the item is recorded as accepted and the build moves on
Recommended: A) Fix now — step 1: the earlier locked fixture must seed question-handover to match Task 27's confirmed-handover requirement
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q2 — Task 27:** An earlier locked test fixture for Task 11 fails after Task 27 tightened handover confirmation because it seeds `owner-pause` without a `question-handover` row. Should the build add a takeover task to seed `question-handover` in `.bkit/core/engine/commands/workflow/workflows.test.ts` (`waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker`), or accept the gap?
A) Fix now — one more fix round runs before the build moves on
B) Accept — the item is recorded as accepted and the build moves on
Recommended: A) Fix now — step 1: the earlier locked fixture must seed question-handover to match Task 27's confirmed-handover requirement
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q3 — Task 28:** The planned integration test for Task 28 fails because it asserts `mode: "CI_PR"` whereas `runs context` returns `mode: "CI"`. Should the build add a takeover task to fix that assertion to `mode: "CI"` in `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` (`answered debug wait dispatched on green CI succeeds through runs context without exit 8`), or accept the gap?
A) Fix now — one more fix round runs before the build moves on
B) Accept — the item is recorded as accepted and the build moves on
Recommended: A) Fix now — step 1: runs context only emits BRIEF, CI, or CI_DEV, so the locked test assertion needs a takeover fix
Default if unanswered: the run waits for you; taken as A when nobody can be asked
