# Build error — Step 10 Plan Verify Holistic, sub-step 8

`build.holistic.maxAttempts` is used up: `counters route --name=HOLISTIC_ATTEMPT` exited 1 (value 3, max 2, ask false), so the run takes the Failure Path.

Holistic verify attempt 4 (`build-plan-verify-holistic-1-4.md`, commit 56be60df6) returned CONCERNS with 3 fixable failures. All 3 have one cause: `pnpm bkit:graph:check` reports DRIFT, because `docs/capabilities.md` is not what this tree produces. The takeover tests step for TASKS 12-13 (b90d9f520) changed four test files after the last graph regeneration (98094b211). That breaks the graph-check clause in the DONE WHEN of TASKS 5 and 6, plus one integration line. The holistic gate attempt 4 passed (89e1ed360). Every other check across groups 1-4 passed.

Left for landing:

1. Regenerate the capability graph: stage the tree, then run `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register`. Commit `docs/capabilities.md` and `DETAILS.md`, then re-run `pnpm bkit:graph:check`.
2. Fix the stale plan lines in `docs/plans/202612/1001-build-engine-routes-plan.md`: the Edge Cases row (:105), the Breaking Changes row (:185) and the Assumption (:205) still say untracked files count as a source change. The owner's Q1=B direction (a) in `build-decision-1-3.md` says only committed code files count.
3. Update the `docs/testing.md` rows for the new rules: only committed code counts as a source change; `decisions route` exits 2 on a missing or unknown `From`, or on a verify pause with no `Group`; `steps finish` skips past superseded decision numbers.

Failures rows: `build-plan-added-takeover-never-pending`, `build-takeover-tests-leave-capability-graph-stale`.
