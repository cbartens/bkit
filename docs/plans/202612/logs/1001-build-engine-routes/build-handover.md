# Debug Abort Handover

## The Short Version

The build for #1001 is finished apart from one mechanical step: a generated map of the code (`docs/capabilities.md`) is out of date. The build is allowed only 2 holistic checks (the whole-plan review) after the main work, and the last one used its allowance on that stale map. Nobody can be asked, so the run stopped instead of fixing it.

## What's Actually Happening

- **Symptom:** the build stopped at Step 10, sub-step 8. `counters route --name=HOLISTIC_ATTEMPT` exited 1 (value 3, max 2, ask false).
- **Trigger:** holistic verify attempt 4 (`build-plan-verify-holistic-1-4.md`, commit 56be60df6) returned CONCERNS with 3 fixable failures. All 3 have one cause.
- **Proximate cause:** `pnpm bkit:graph:check` exits 1 with "DRIFT: docs/capabilities.md is not what this tree produces". It breaks the graph-check line in DONE WHEN of TASKS 5 and 6, plus one integration line.
- **Root cause:** the map reads test files. The group 4 takeover tests step (b90d9f520) rewrote four of them (`decisions.test.ts`, `open-decision.test.ts`, `status.test.ts`, `steps.test.ts`). The map was last regenerated in 98094b211, before that commit, and nothing regenerates it after a takeover tests step.
- **Contributing factors:** the run added group 4 (TASKS 9-13) mid-build after challenge round 1. A plan-added takeover group never counts as pending (failures row `build-plan-added-takeover-never-pending`). The holistic limit was already spent on earlier attempts (a gate failure and a flaky test), so with ask=false there was no room for one more round. The holistic gate attempt 4 itself passed (89e1ed360).

## Rot Signals

None. No diagnose attempt produced a rot signal. The failures rows listed under Reference Docs are the only structured evidence.

## Out-of-Scope Recommendations

None recorded by a diagnose attempt. The holistic verify noted these observations, which no task owns:
- `docs/testing.md`: the rows for `decisions.test.ts`, `open-decision.test.ts` and `steps.test.ts` omit the commit-only rule, the exit 2 for a missing `From` or `Group`, and the superseded-decision-number floor in `steps finish`.
- `docs/plans/202612/1001-build-engine-routes-plan.md` lines 105, 185 and 205 still say untracked files count as a source change, which contradicts the owner's direction (a) in `build-decision-1-3.md`.
- After a resume rebase, `rowCommit` reads unknown and verification runs again. This is harmless, since the build verifies again either way.
- `status resume` still spreads the live `gateRerun` / `rerunFrom` during recovery. `verificationRecovery` carries `scope` where the Architecture text names `from`. The `supersededPause` attempt guard reads only `Verify attempt`.

## Attempt History

<!-- prettier-ignore -->
| Strategy | What was tried | Why it failed |
| --- | --- | --- |
| STANDARD | Holistic verify 1: PASS, then the gate failed on `owner-wait-rows.test.ts` (3 cases). Remediation fixed it. | Resolved. |
| STANDARD | Holistic verify 2: CONCERNS, `planned-test-lock.integration` failed 6 of 6 runs (a `supersededPause` timestamp bug). Remediation fixed it. | Resolved. |
| STANDARD | Holistic verify 3: PASS. Challenge round 1 then added group 4 (TASKS 9-13), because the owner chose direction (a) for the source-change rule. | Resolved. |
| STANDARD | Group 4 verify 1: CONCERNS (TASK 10 returned the wrong answer on an uncommitted row). Fixed in 98094b211. Group 4 verify 2: PASS. | Resolved. |
| FINAL | Holistic verify 4: CONCERNS, 3 failures, all from the stale capability graph. | The holistic limit (max 2) was used up and ask=false, so the run took the Failure Path. |

## Verified Resolutions (do not roll back)

- TASK 10 `sourceChangedSinceVerify` measures from the verify step's own commit and counts committed code only (98094b211). It is called by `decisions counts`, `decisions skip`, `decisions route`, `continueCheck` and the recovery check.
- TASK 9: `supersededDecisionNumber` in `open-decision.ts`, shared with `counters derive`.
- TASK 11: `ROUTE_FROMS` (`verify, holistic, challenge, tests, summary`) and exit 2 on a missing or unknown `From`.
- TASKS 12 and 13: the 11 tests rewritten to the new rule (b90d9f520).
- The `supersededPause` fix (3938f0b2b), the `trendLine` output for Loop Question, and the `owner-wait-rows` fix.
- `dist/` carries all engine changes. Holistic gate attempt 4 passed (15 changed files, 89e1ed360).
- Owner decisions: `build-decision-1-2.md` (accept Task 6's blank-line clause) and `build-decision-1-3.md` (direction (a)).

## Persistent Errors

- Failed requirement: the graph-check clause in DONE WHEN of TASKS 5 and 6, and one integration line.
- File: `docs/capabilities.md` (and `DETAILS.md`, which is regenerated with it).
- Error: `[graph] DRIFT: docs/capabilities.md is not what this tree produces`. The same result came on 2 runs. The rebuild differs on `n_bkit_core_engine_commands -->|458|` vs `|454|`, `workflow_steps -->|11|` vs `|10|`, a dropped `workflow_steps -->|7| shared_json` edge and two `linkStyle` lines.
- Counter error: `[bkit-counters] counter HOLISTIC_ATTEMPT exceeded max=2 (value=3)`.
- Sequence: 98094b211 (graph regenerated) -> b90d9f520 (tests changed) -> dfada6bfe -> holistic verify 4 (56be60df6) CONCERNS -> gate 4 PASS (89e1ed360) -> counters route exit 1 -> `workflows fail`.

## Recommended Next Steps

1. **Regenerate the graph and fix the stale docs by hand, then resume.** Stage the tree, run `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register`, commit `docs/capabilities.md` and `DETAILS.md`, and re-run `pnpm bkit:graph:check`. Then fix plan lines 105, 185 and 205 and the three `docs/testing.md` rows.
   - ✅ FIXES all 3 verify failures and the doc drift.
   - ❌ Does not fix the cause: a takeover tests step still leaves the graph stale next time.
   - ⚠️ COST: small, but the resume needs a limit grant (see option 2).
2. **Grant one more holistic attempt, then resume the build.** An owner grant raises the allowance, and holistic verify runs again after option 1.
   - ✅ FIXES the stopped run.
   - ❌ Does not fix the stale graph by itself.
   - ⚠️ COST: another holistic verify and gate, which is roughly 30 minutes of machine time (the gate took about 31 minutes).
3. **Accept the graph clause and land as is.** The owner waives the clause for TASKS 5 and 6.
   - ✅ FIXES the stop.
   - ❌ Leaves `bkit:graph:check` red in CI.
   - ⚠️ COST: a CI failure after landing.
4. **Fix the build process so a takeover tests step regenerates the graph.** Covers the failures rows `build-takeover-tests-leave-capability-graph-stale` and `build-plan-added-takeover-never-pending`.
   - ✅ FIXES the recurring cause.
   - ❌ Does not unblock this run.
   - ⚠️ COST: a separate change to the build workflow and engine, which needs its own issue.

## Recommended Path

Take option 1, then option 2. The failure is a mechanical drift and no code is wrong. Regenerating the map and committing it, plus the three doc fixes, closes every verify failure. The owner then grants one more holistic attempt so the resume can confirm it. Raise option 4 as a separate issue.

## Reference Docs

- Verify reports: `docs/plans/202612/logs/1001-build-engine-routes/build-plan-verify-holistic-1-1.md` to `-1-4.md`, and `build-plan-verify-4-1.md` and `-4-2.md`.
- Gate: `build-holistic-gate-1-4.md` (PASS). Decisions: `build-decision-1-1.md` to `-1-4.md`.
- Error files: `build-error.md`, `build-stderr.md`. Run log: `status.jsonl`. Plan: `docs/plans/202612/1001-build-engine-routes-plan.md`.
- Failures rows (already in `docs/failures.jsonl`, none appended): `build-plan-added-takeover-never-pending` and `build-takeover-tests-leave-capability-graph-stale` (uncommitted).
- Failure comment: https://github.com/cbartens/bkit/issues/1001#issuecomment-7643336886
