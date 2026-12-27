Verdict: CONCERNS
Affected: 1

<!-- verdict:end -->

# Plan Currency

## Affected Tasks

### TASK 4: Wire pre-prune recommendations and summary refresh into `bkit-ship.md` Step 7 and update `bkit-build.md` Gate 6 and Step 10

- class: Reword
- Landed change: `.bkit/core/workflows/bkit-build.md:1061` on `dev` is now Step 10 sub-step 9 (`9. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate``, Holistic mode), with its `Read:` line at `:1064`; sub-step 10 (`:1067`) is now that invocation's `Finish:` block. Commit `0487fbc6c41e06eb0a867f80d7e3fa40f435f3ea`, `fix(1216-holistic-fix-edits): count plan-only verify/holistic fixes as progress and fold verify task ticking into steps finish`, merged Step 10 sub-steps 3 (`Finish`) and 4 (`tasks tick`) into one sub-step 3 (`Finish and tick satisfied tasks`), so the base's sub-steps 5-12 are now 4-11.
- Re-run must resolve: Change the TASK 4 `UPDATE` locator for `.bkit/core/workflows/bkit-build.md` and the matching § Architecture & Component Changes entry from "Step 10 sub-step 10's ... `Read:` line (`:1048`)" to the Holistic `@bkit-build-plan-gaps-remediate` invocation's sub-step 9 `Read:` line (`:1064`). The approach still holds: `Gate 6 — Install Skills` content is unchanged on `dev` (now `:688`), Ship Step 7 is untouched, `CANONICAL_SHIP_STEP_KEYS` keeps its 12 keys and the `summary step` test block is identical.
