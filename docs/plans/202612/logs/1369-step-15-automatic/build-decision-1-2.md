Question: VERIFY_GAPS
From: verify
Pause step: 9
Plan: docs/plans/202612/1369-step-15-automatic-plan.md
Group: 1
Verify attempt: 2

**Q1 — Task 2:** The locked planned test `captures scrubbed bounded failureMessage and failureDetail on tests red` in `.bkit/core/engine/commands/workflow/tests.test.ts` fails because its fixture omits an unconsumed `DONE` `build-plan-tests` `step-done` row for group 1 (`requireOpenPlanTestsStep` exits 2), so the code implementation cannot edit the locked test directly. Take over this planned test to add the missing `build-plan-tests` `step-done` fixture row so the test exercises scrubbed `failureMessage` and `failureDetail` capture?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: fixing the fixture via a planned-test takeover preserves full test coverage without weakening assertions or accepting a failing test
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q2 — Task 5:** The locked planned integration test `clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven` in `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` fails because `setupReplayRepo()` leaves `history only` unedited with `state: "red"` and `block: null` (so `touchedTests` treats it as already proven) and line 340 invokes `bkit decisions pending --file=...` asserting `.pending` instead of `--fid`/`--month` and `.items`/`.count`. Take over this planned test to fix its setup and CLI assertion so it verifies `red-replayed` clearance and `history-equivalent` staying `unproven` end to end?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: fixing the integration test fixture and CLI flags via a planned-test takeover preserves end-to-end verification without accepting a failing test
Default if unanswered: the run waits for you; taken as B when nobody can be asked
