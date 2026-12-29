Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1215-verifiers-flag-owner-plan.md
Group: 1
Verify attempt: 1

**Q1 — Task 1:** The new verifier line names the ceiling file by its bare name, `bkit-text-ceiling.json`, but the task said it must name the full path `scripts/gate/bkit-text-ceiling.json`. The full path is blocked by a guard test that refuses any shipped prompt line naming the `scripts/` folder, because in a consumer repo that folder only holds copied templates. Should the build keep the bare name and accept the gap as it stands?
A) Accept — the bare name stays; it is unambiguous (only one file has that name), every check passes now, and the item is recorded as accepted and the build moves on
B) Fix now — one more fix round adds a narrow allow row for this one prompt line to `.bkit/core/engine/audits/templates/template-path-refs.test.ts` and restores the full path in the prompt
C) Stop — the run stops and hands over; the next run resumes here
Recommended: A) Accept — step 5: the bare name gives the verifier the same instruction with no guard-test opt-out, so the finished system has one fewer exception to maintain
Default if unanswered: the run waits for you; taken as A when nobody can be asked
