Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

9 of 9 groups verified (plan group count: 9; Tasks 1–29).

## Integration Gaps

0 integration gaps.

Cross-group contracts, shared state, and package boundaries were verified end to end across Groups 1–9 at `bd42c3f24`:

- **Failed-run outcomes, active-run gating & harvest joining (Groups 1, 2, 5, 7):** `.bkit/core/engine/commands/workflow/workflows.ts` gates both `failState` and `appendFailedOutcome` on `activeWorkflowStartIndex` over events preceding the newly appended `workflow-failed` row (Task 23), omitting stale `lastStep` and emitting `time: null`, `lines: null`, omitted `steps`, and empty `testsLock` when no run of `workflow` is `IN_PROGRESS` while preserving full split computation for active failed runs. `.bkit/core/engine/ledgers/telemetry.ts` `identity()` anchors `ending === "failed"` on `failed:${event.time?.start ?? anchor}`, and `scripts/harvest/bkit-harvest.mjs` aligns `latestOutcomes`, `outcomeKey`, and `checkKey` to namespace every `ending === "failed"` row under `failed` using `time?.start ?? run?.parentSha` (Task 26), preventing `time: null` failed rows from colliding with `done` runs sharing `parentSha`.
- **Machine-lock status files, non-`tests` lock gating & checkout-root containment (Groups 3, 4, 5, 6, 7, 8):** `.bkit/templates/scripts/ci/bkit-machine-lock.sh` and `scripts/ci/bkit-machine-lock.sh` remain byte-identical (`cmp -s`), writing 6-line atomic status files parsed by `readLockStatus` in `.bkit/core/engine/commands/lib.ts`. `.bkit/core/engine/commands/workflow/junit.ts` adds `testsLockStatus` (`status?.lock === "tests"`) across `underTestsLock`, `resolveSpanTestMs`, and `runTestFile`, wired through `branches.ts` (`runPush`), `tests.ts` (`tests run`, `tests red`, `tests green`), `tests-changed.ts`, and `tests-base.ts` (Tasks 25 & 29), matching `classifyLockOutcome` (`"gate"` on non-`tests` locks) and `run-facts.ts` `testsLockBlock` (`slots >= 1`, excluding lock-free and `refused` spans). `appendTestSpan` validates `publishTargetProblem`, `checkoutRelPath`, and `O_NOFOLLOW` against `active.bookRoot` (implicit) or `git rev-parse --show-toplevel ?? cwd` (explicit), and `branches.ts` `runPush` passes `topLevel(cwd)` and `fid` from `pushBranch` (`o.fid`) and `pushOwnCommits` (`rec.fid`) (Task 24), preserving subdirectory and shared-branch span recording without relaxing out-of-checkout or leaf-symlink guards.
- **Five-way time split, run-boundary anchoring, slot validation & stats consistency (Groups 2, 4, 5, 7, 9):** `.bkit/core/engine/commands/workflow/time-split.ts` remains zero-import and erasable-syntax only, anchoring `[rStart, rEnd]` via `runBounds` only when `chatTimestamps` is non-empty (Task 27) alongside unclipped `boundaries` (Task 21); `timeBlock` and `stepsBlock` pass matching run bounds across every step so step-to-run splits stay additive while `chatTimestamps: []` remains unanchored and unreadable Claude transcripts return `null` (Task 13). `.bkit/core/engine/ledgers/telemetry.ts` keeps `ledgers/` free of `commands/` imports and requires positive integer `testsLock.slots >= 1` or `null` via `isPosInt`, aligned with `run-facts.ts` `testsLockBlock`, `lib.ts` `readLockStatus`, and `.bkit/core/engine/commands/analysis.ts` `computeTestsLockBusy` (Task 28, ignoring non-positive slots and keeping `queueingStartsAtBuilds` and `adviceLine` consistent when `activeWindowMinutes <= 0` with `heldMinutes > 0`).
- **Machine-lock migration, `dist/`, mirrors & graph sync (Groups 3, 7, 8, 9):** Release fixtures (`machine-lock-6.2.0.sh` `4d6ace20…`, `machine-lock-6.3.0.sh` `13154206…`), `SHIPPED_MACHINE_LOCK_HASHES`, `docs/migrations.md`, `.bkit/{cli,jsonl,templates}.md` mirrors, and compiled `dist/` for all Group 7 and Group 9 TypeScript edits are in sync. The sole unresolved gap is Task 10's `docs/capabilities.md` (and embedded `DETAILS.md`) capability graph drift introduced when Group 9 (Task 28, `1e7d425d3`) added `isPosInt` to `.bkit/core/engine/ledgers/telemetry.ts` after Group 8's graph update (`8c4f9e208`), logged under `## Identified Gaps Log` as `TASK 10` (`Fixable: true`).

## Previously Attempted

- Group 1: `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-1-1.md` (`PASS`, Tasks `1, 2, 3`), `build-plan-gaps-remediate-1-1-log.md`, `build-plan-verify-1-2.md` (`PASS`, Tasks `1, 2, 3`).
- Group 2: `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-2-1.md` (`CONCERNS`, 2 fixable gaps on Task 5), `build-plan-gaps-remediate-2-1-log.md` (`PASS`, Fixed: `2`), `build-plan-verify-2-2.md` (`PASS`, Tasks `4, 5, 6`).
- Group 3: `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-3-1.md` (`CONCERNS`, Tasks 8 & 10), `build-plan-gaps-remediate-3-1-log.md` (`FAIL`, Fixed: `1`), `build-plan-verify-3-2.md` (`CONCERNS`, Task 8), `build-decision-1-1.md` (`DECIDED`, Q2 `Task 8`: `Fix now` via Task 11), `build-plan-verify-3-3.md` (`PASS`, Tasks `7, 8, 9, 10, 11`).
- Holistic attempts 1 & 2: `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-holistic-1-1.md` (`PASS`, Tasks `1–11`), `build-plan-gaps-remediate-holistic-1-1-log.md` (`PASS`, Fixed: `1`), `build-plan-verify-holistic-1-2.md` (`PASS`, Tasks `1–11` at `c455d1860`).
- Groups 4–6 (Challenge round 1): `build-plan-verify-4-1.md` (`PASS`, Tasks `12–16`), `build-plan-verify-5-1.md` (`PASS`, Tasks `17–21`), `build-plan-verify-6-1.md` (`PASS`, Task `22`).
- Holistic attempts 3 & 4: `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-holistic-1-3.md` (`CONCERNS`, Failures: `1`, Task 10 graph drift), `build-plan-gaps-remediate-holistic-1-3-log.md` (`PASS`, Fixed: `1`), `build-plan-verify-holistic-1-4.md` (`PASS`, Tasks `1–22` at `aa5ded3c0`), followed by Challenge round 2 appending Groups 7–9 (Tasks 23–29).
- Groups 7–9 (Challenge round 2 + takeover): `build-plan-verify-7-1.md` (`CONCERNS`, Failures: `1`, Tasks `23, 24, 26, 27` — Task 25 blocked on impossible `dbLock.lock === null` assertion), `build-plan-gaps-remediate-7-1-log.md` (`FAIL`, Fixed: `0`), `build-decision-1-2.md` (`DECIDED`, Q1 `Task 25`: `Fix now` via Task 29), `build-plan-verify-8-1.md` (`PASS`, Task `29`), `build-plan-verify-9-1.md` (`PASS`, Task `28`).

## Notes

- **Diff coverage:** `tmp/bkit-diff-952-stats-split-build.md` reports `partial diff coverage` (`origin/dev...HEAD` has 15,831 diff lines across 84 files). Inspected the complete `git diff aa5ded3c0..HEAD` across all 11 production files modified in Groups 7–9 (`analysis.ts`, `branches.ts`, `junit.ts`, `run-facts.ts`, `tests-base.ts`, `tests-changed.ts`, `tests.ts`, `time-split.ts`, `workflows.ts`, `telemetry.ts`, `scripts/harvest/bkit-harvest.mjs`), `dist/` diffs, `junit.test.ts` takeover diff, and `DETAILS.md` / `docs/capabilities.md`, building on holistic attempt 4's review of `origin/dev...aa5ded3c0`. `git diff origin/dev...HEAD -- ':(glob)**/bkit-text-ceiling.json'` is empty (no ceiling change).
- **Tasks satisfied (28 of 29):** Tasks `1–9` and `11–29` (all 29 checkboxes `[x]` in the plan across 9 groups; all 48 `TEST FIRST` test names verified present verbatim in their target files) satisfy their `DONE WHEN` criteria, including Task 25 (production gating complete; planned test taken over and green under Task 29). Task `10` is left off `Tasks:` because `/Users/christian/.local/bin/graphify` is installed and `docs/capabilities.md` (lines 131, 244) plus `DETAILS.md` (line 354) drift from the working-tree graph in `docs/graphify-out/reports/graph-{packages,modules}.mmd` after Group 9 (`1e7d425d3`) added `isPosInt` to `.bkit/core/engine/ledgers/telemetry.ts` (`ledgers`: `283` vs `284` symbols; `telemetry`: `145` vs `146` symbols).
- **Test-first audit summary across all 9 groups:**
  - Group 1 (`build-tests-green-1-2.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
  - Group 2 (`build-tests-green-2-2.md`): `Enforced: true`, `Unproven: 0`; all 6 `delete-still-referenced` `null` entries for Task 5 corroborated as no gap (local duplicates removed; canonical `time-split.ts` exports imported and re-exported).
  - Group 3 (`build-tests-green-3-3.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 1`.
    - **Taken over (judged clean, no gap):** Task 11 `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts` (taken over from Task 8 per `build-decision-1-1.md` Q2; fixture setup fixed without weakening assertions).
    - **Unproven (owner answers at build end, no gap):** Task 8 `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts` (`vacuous` on original red check).
  - Group 4 (`build-tests-green-4-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
  - Group 5 (`build-tests-green-5-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
  - Group 6 (`build-tests-green-6-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
  - Group 7 (`build-tests-green-7-1.md`): `Enforced: true`, `Verdict: CONCERNS`, `Gaps: 1` (Task 25 `not-green` on `junit.test.ts:435`), `Unproven: 0` — resolved by Group 8 takeover Task 29.
  - Group 8 (`build-tests-green-8-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
    - **Taken over (judged clean, no gap):** Task 29 `.bkit/core/engine/commands/workflow/junit.test.ts` `underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files` (taken over from Task 25 per `build-decision-1-2.md` Q1; changed only `expect(dbLock.lock).toBeNull()` to `expect(dbLock.lock).toBe("gate")`, matching `classifyLockOutcome` and Task 29 `DONE WHEN` while keeping all non-`tests` lock gating assertions intact).
  - Group 9 (`build-tests-green-9-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
- **Decision records:** `docs/plans/202612/logs/952-stats-split-build/build-decision-1-1.md` (`DECIDED`, `by: headless`, `assumed: false`, `fixTask: 11`) and `docs/plans/202612/logs/952-stats-split-build/build-decision-1-2.md` (`DECIDED`, `by: headless`, `assumed: false`, `fixTask: 29`) verified via `node dist/cli.js decisions answers` — neither accepts any gap.
- **Direct read-only verification checks run at `bd42c3f24`:**
  - `cmp -s .bkit/templates/scripts/ci/bkit-machine-lock.sh scripts/ci/bkit-machine-lock.sh` (identical); `shasum -a 256` on `machine-lock-6.2.0.sh` (`4d6ace207f39f8dffb474871bee190b5e61257742bb49204edc0597f38132c72`) and `machine-lock-6.3.0.sh` (`13154206ad284cc7cee063bd4182a8e14eb5dc9aff3238f8a06953b06e10558c`).
  - `diff -u` confirming `.bkit/{cli,jsonl,templates}.md` match `.bkit/core/.bkit/{cli,jsonl,templates}.md` aside from `{{BKIT_MANAGED_MARKER}}` rendering.
  - POSIX `git grep` confirming zero `import` statements in `.bkit/core/engine/commands/workflow/time-split.ts` (corroborated with `export` matches), zero `commands/` imports in `.bkit/core/engine/ledgers/{telemetry,status}.ts`, and all 48 `TEST FIRST` test names present verbatim.
  - Direct comparison of `docs/capabilities.md` and `DETAILS.md` mermaid blocks against `docs/graphify-out/reports/graph-{packages,modules}.mmd` proving the exact `ledgers` (`283` vs `284`) and `telemetry` (`145` vs `146`) drift.
- **Live test and static-check commands skipped due to 1-minute load >= 10:** Across checks during attempt 5, `sysctl -n vm.loadavg` 1-minute load remained between `14.10` and `25.10` (final check `25.10`), so live test and static-check commands were skipped per host load guard (`< 10`). Prior tier evidence covers all unchanged and Group 7–9 modified suites:
  - **Group 7–9 targeted test-first runs (`build-tests-green-7-1.md`, `build-tests-green-8-1.md`, `build-tests-green-9-1.md`, `build-group-gate-8-1.md`):** `workflows.test.ts`, `junit.test.ts` (21/21), `branches.test.ts`, `run-facts.test.ts`, `scripts/harvest/bkit-harvest.test.mjs`, `telemetry.test.ts`, and `analysis.test.ts` all passed their planned tests after implementation, and `build-group-gate-8-1.md` passed `vitest related`, named audit/integration suites, `prettier`, `bkit ci prose`, and `pnpm typecheck` (`tsc --noEmit` + `tsc -p tsconfig.test.json`).
  - **Groups 1–6 holistic evidence (`build-holistic-gate-1-3.md`, `build-holistic-gate-1-4.md`, `build-plan-verify-holistic-1-3.md`, `build-plan-verify-holistic-1-4.md`):** Vitest `related` 26/26 files, targeted unit 12/12 files, `pnpm test:harvest`, `bats`, `tests-lock.integration.test.ts`, `core.integration.test.ts` (172/172), and `machine-lock.integration.test.ts` (114/114) passed.

## Identified Gaps Log

TASK 10: `docs/capabilities.md` — capability graph drift against HEAD `bd42c3f24` after Group 9 (Task 28, `1e7d425d3`) added `isPosInt` in `.bkit/core/engine/ledgers/telemetry.ts` (`docs/capabilities.md` line 131 and `DETAILS.md` line 354 report `ledgers` `283 symbols · 6 files` and `docs/capabilities.md` line 244 reports `telemetry` `145 symbols · 1 files`, whereas rebuilt `docs/graphify-out/reports/graph-packages.mmd` and `graph-modules.mmd` report `284` and `146` symbols); run working-tree `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` and verify formatting and prose lint — Fixable: true
