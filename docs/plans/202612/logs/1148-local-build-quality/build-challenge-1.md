Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

Reviewed candidate `46d4865fe52670c1a3d70ff838a3b1f48a0681d3` and the complete supplied diff. The two findings below remain open, are in scope and need mechanical fixes. No findings are accepted. Evidence locators beginning `../../tmp/` resolve from the candidate checkout root to the retained main-checkout fixtures.

The dirty-HEAD finding is repaired separately: the inferred-base marker reaches the scanner, which scans dirty trees even when the start equals HEAD. The retained `build-tests-red-2-1.md` records the two gate outcomes `[0, 0]` against expected `[1, 1]`; `build-tests-green-2-1.md` records that same named regression passing. Its added explicit-base and clean-tree guards match the narrowed scanner condition. This review used those saved results and source inspection; it ran no new tests and took no test slot.

Reviewed null/invalid parents, missing run data, ancestry and HEAD boundaries, explicit/environment precedence, failed Git status handling, working-tree dirtiness and cross-run attribution. No additional defect was established in these paths. The symbol service rejected this ignored worktree, so source navigation used scoped text searches. Reported behavior is outside the static gate's type/lint checks.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Rerunning a completed build injects its obsolete base even after a newer debug run owns the journal
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-changed.ts:28` · **Goal:** in
  - **DONE WHEN:** The full gate infers a base only from the supplied journal's latest folded run when it is still `IN_PROGRESS` and its workflow matches the requested workflow. Completed, failed and superseded runs leave the scanner environment unchanged; eligible build/debug runs and explicit overrides retain their behavior. This enforces the plan's no-active-run fallback and `docs/testing.md` § Tests lock, with run identity matching `docs/observability.md` § Correlation.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `closed workflow runs do not supply a slop base to the full gate` fails when a real ancestor B is recorded in a build-start row followed by `workflow-done` or `workflow-failed`: invoke `tests run --file ... --workflow=build` with inherited overrides cleared and assert the child prints no `slop-base=` line. The current helper still returns B.
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `a newer debug run prevents a completed build from supplying its slop base` fails when build B closes and debug C starts in the same journal: a build invocation must leave the base unset, while a debug invocation must receive C. The current build invocation receives B.

Evidence: At candidate `46d4865fe52670c1a3d70ff838a3b1f48a0681d3`, `tests.ts:3239` still forwards the raw file/workflow pair. `counters.ts:144` selects the latest matching start without examining terminal events or the journal's newest workflow. Supplied child logs `../../tmp/manage-1094/review-build-1148-fixture-zi_l_87a/closed2.log` and `../../tmp/manage-1094/review-build-1148-fixture-zi_l_87a/newerdebug2.log` each report exit 0 and `FIXTURE_BASE=3cdfe88f4bd8ae4d61793f88da213122708f2c6c` (B). Those reproductions ran at `226a00bdf927ff4222c396d825491ae6083b634e`; comparison with the candidate confirms that this selection logic is unchanged. Their child PASS proves the incorrect environment, not a scanner assertion. The wrong baseline can suppress a finding already present in B or import obsolete findings. Existing propagation/fallback tests cover missing parents and missing files but do not close or supersede the run.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A feature with no active run borrows another feature's comparison base
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-changed.ts:297` · **Goal:** in
  - **DONE WHEN:** On `feat/{FID}`, slop-base inference considers only that feature's active run and leaves the environment unchanged when none exists. Keep the existing changed-file selection behavior, non-feature attribution and explicit override precedence. This enforces the plan's active-run and fallback success criteria, `docs/testing.md` § Tests lock and the feature/run attribution described in `docs/observability.md` § Correlation.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-changed.test.ts` `a feature without an active run does not inherit the sole foreign run slop base` fails with real ancestor commits A/B, branch `feat/current`, a completed current journal at B and exactly one active foreign journal at A. Clear inherited overrides, invoke `tests changed --fallback=bkit:gate:static`, observe the child environment and require no `slop-base=` line. Repeat with the current journal absent. The current implementation injects A in both cases. Keep a same-feature active-run control and assert the selected files separately so the repair does not change file selection.

Evidence: `step-base.ts:74` tries the named feature, then `step-base.ts:75` calls the unrestricted active-run resolver when that lookup returns nothing. The new call at `tests-changed.ts:297` reuses that fallback for slop inference. The supplied fixture is still on `feat/current`; its current journal contains build-start at B followed by build-done, while its foreign journal contains an active build-start at A. `../../tmp/manage-1094/review-build-1148-fixture-zi_l_87a/foreign2.log` records exit 0 and actual child output `FIXTURE_BASE=57f6071efb9a5e0a62c22eaaec90bf10d4837a13` (A). The reproduction ran at `226a00bdf927ff4222c396d825491ae6083b634e`; the resolver and caller are unchanged at the candidate. A foreign ancestor can suppress current-feature findings or introduce unrelated baseline noise. The existing no-run test deletes the only journal, and the existing two-feature test keeps the current run active; neither reaches this fallback.

<!-- bkit:task 2 end -->
