Question: VERIFY_GAPS
From: verify
Pause step: 9
Plan: docs/plans/202612/1003-ship-merge-gate-plan.md
Group: 1
Verify attempt: 1

**Q1 — Task 2:** May a new fix task correct a planned test that expects the wrong thing? The test fakes a GitHub tool that is present but logged out, and expects the answer for a tool that is missing, so it waits until it times out after 30 seconds. The corrected test makes the tool really disappear before the check, and keeps every other check. It also checks that the answer came from that step, so it is stricter than before. No production code or exit code changes. On a temporary copy of the file, all 237 tests passed. The test is `exit 80 prints next null from runs gate and runs revalidate, and an unreadable PR head prints failure with no refusal row` in `.bkit/core/engine/commands/workflow/runs.test.ts`; the exact text is Rewrite 1 in `build-plan-gaps-remediate-1-1-log.md`. The fix agent reported `BLOCKED` because only the tests step may rewrite a planned test.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on: one new task applies Rewrite 1 and Rewrite 2 together
Recommended: B) Fix now — step 1: accepting a failing planned test breaks the completeness rule, and the tests step is the only permitted way to correct it
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q2 — Task 4:** May the same new fix task correct a second planned test, which counts the wrong part of the ship workflow? It expects two merge-check commands in the whole file and finds three, because the third is the unchanged check that runs after the merge. The corrected test counts the two commands inside Step 10 itself, and requires the only other one to be that check after the merge. It keeps every other check and is stricter than before. On a temporary copy of the file, all 38 tests passed. The test is `one count covers refusals and failed merges: the workflow holds no routing block of its own` in `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts`; the exact text is Rewrite 2 in `build-plan-gaps-remediate-1-1-log.md`. The fix agent reported `BLOCKED` for the same reason as in Q1.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on: the same new task as Q1 carries this rewrite
Recommended: B) Fix now — step 1: accepting a failing planned test breaks the completeness rule, and the tests step is the only permitted way to correct it
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q3 — Task 5:** May the third gap be folded into that same fix task? The full test gate, `pnpm bkit:gate:static-unit-integration`, has not run yet, and it cannot pass until the two tests above are corrected. It needs no code change of its own. Step 12 runs this gate for the whole build, so the new task only has to make the two tests pass. The fix agent reported `BLOCKED` because the gate is the orchestrator's to run.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on: the same new task as Q1 and Q2 carries it, and the full gate itself still runs at Step 12
Recommended: B) Fix now — step 1: accepting an unrun gate breaks the completeness rule, and the same task removes what blocks it
Default if unanswered: the run waits for you; taken as B when nobody can be asked
