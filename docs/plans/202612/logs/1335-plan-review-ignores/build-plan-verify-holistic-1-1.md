Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2 plan groups verified.

## Integration Gaps

0. The two groups work together: Task 6 (group 2) fixes the Task 2 test from group 1, and Task 7 and Task 8 (group 2) supply the Task 5 receipts from group 1. Task 1's ask-only `build.plan` reader agrees with every caller: `bkit-build.md` reads `build.plan` only through `counters max` (Decision Pause step 3) and `decisions apply --point`; `decisions.ts` calls `grantLoopAllowance` only for `build.challenge`, `build.verify`, `build.holistic` and `build.tests`; `steps.ts` `savedPointLimit` returns `undefined` for plan. `tsc --noEmit` exit 0 confirms the `LoopAskPoint` / `PlanAskPoint` split at every call site. The ship `decisions pending --defer` route (Task 3), the authority table and landing sentence (Task 4), the summary wording (Task 3) and the posted #260 prompts (Task 7) describe the same behaviour.

## Previously Attempted

No earlier holistic attempt. Group verifies: `build-plan-verify-1-1.md` (group 1, FAIL, 4 gaps, closed by `build-decision-1-2.md` and Tasks 6-8) and `build-plan-verify-2-1.md` (group 2, PASS).

## Notes

- Feature diff: `tmp/bkit-diff-1335-plan-review-ignores.md` (56 files outside `docs/plans/**`). It matches `git diff $(git merge-base HEAD dev) HEAD`. The branch was rebased onto local `dev` at `1e37f360d`, so the plan anchor's `baseSha` `36fd28bc` is stale as a diff base.
- Runs by this verify, all under the private TMPDIR:
  - `pnpm bkit:test:file` over `settings.test.ts`, `counters.test.ts`, `workflows.test.ts`, `summary.test.ts`, `question-option-format.test.ts`, `ask-point-authority.test.ts`, `workflow-shape.test.ts`, `render/trackers.test.ts` and `tools/instructions.test.ts`: exit 0, 9 files, 1372 passed.
  - `workflows.integration.test.ts`, `core.integration.test.ts` and `ship-verdict.integration.test.ts`: exit 0, 3 files, 216 passed.
  - `tsc --noEmit` exit 0; `pnpm bkit:check:dist` exit 0; `tools/cli-doc.ts` exit 0 with no file change; `node dist/cli.js check` exit 0, 16 advisories, no drift.
- All 18 TEST FIRST tests named in Tasks 1-4 and 6 exist in their named files, and those files pass. No added `.skip`, `.only` or `.todo` appears in the diff.
- Task 2 is now satisfied: its third test, rewritten under Task 6, passes. The branch keeps `bkit.workflows.build.plan.maxAttempts` per Q135 A; the manager deletes it on `dev` after landing, so it does not gate the branch.
- Task 3 is satisfied. Its `bkit-ship.md` Merge Question sentence was owner-accepted as Q2 (relayed as Q138 A) in `build-decision-1-2.md`. `bkit decisions answers` shows `by: owner`, `assumed: false`.
- Task 5 is satisfied. References and generated outputs are in sync (`bkit check`, `check:dist`, `cli-doc`), and the build/ship none-render snapshots pass in `trackers.test.ts`. The scratch-consumer receipt is Task 8's `scratch-consumer-check.md`. The #260 read-back is Task 7's `manager-prompt-readback.md` (six new comments, 8065447191-8065451644, which the group 2 verify fetched).
  - This verify did not run `pnpm bkit:gate:static-unit-integration`; `Local tests` forbids a local gate run. The workflow runs it on the whole build at Step 12, as `build-decision-1-2.md` Q4 states.
- `build-decision-1-2.md` Q1 and Q4 were taken headless (`Fix now`, recommended); they created Tasks 6 and 8 and accept no gap.
- `scripts/gate/bkit-text-ceiling.json`: `rules` 5751 to 5745 and `workflows` 58512 to 58207 are lowered ceilings with unchanged reasons, so no gap.
- Test-first audit: no holistic audit report was supplied. The group audits (`build-tests-green-1-1.md`, `build-tests-green-2-1.md`) were judged by the group verifies. In group 2, Task 6 took over Task 2's test, matching Task 6's UPDATE and its matrix row.
- Derived Test Matrix: every row maps to a task whose DONE WHEN holds. The @live row is Task 7's receipt, and the Task 6 row is Task 6's test.
- Documentation Updates: every row is done except one stale reference in `.bkit/core/.bkit/workflows.md` § Cross-step invariants (gap below). A search for other stale ship-confirmation wording across `.bkit/core`, `.bkit/shared`, `.bkit/templates`, `docs/*.md`, `dist` and the host mirrors found only that row and its two rendered copies. The known hit `List and Defer Assumed Items` appears in every ship mirror.
- No `docs/observability.md` logging duty applies: no new error path was added, and the ship deferral keeps its non-zero Failure Path.
- Outside this plan's scope, for a separate issue: the `needs-decision` deferral provenance in `decisions.ts:508` and `:523` still names step `ship-confirm-decisions`. The plan does not ask for a rename.
- Task 7 observation, as in the group 2 verify: the title and Replacement 3 of `manager-prompt-next.md` predate Q142 A. The posted host files and the receipt hold the current text. No DONE WHEN gates this.

## Identified Gaps Log

1 gap, fixable by the build.
DOCS: `.bkit/core/.bkit/workflows.md` § Cross-step invariants, row `Re-runs follow answers` (line 271) — still says "ship's Merge Question and Confirm Assumed Items offer no answer that re-runs a check without a change", naming the ship section Task 3 removed (now `List and Defer Assumed Items`, which asks nothing); its rendered copies `.bkit/workflows.md:271` and `.bkit/instructions.md:10803` (§ cross-step-invariants) carry the same text. Documentation Updates row `.bkit/core/.bkit/workflows.md` (ship step table and assumed-item handling) is not fully done; drop `and Confirm Assumed Items` in the source under the approved `.bkit/core/.bkit/workflows.md` protected row ("remove ship confirmation point"), then sync and upgrade — Fixable: true
