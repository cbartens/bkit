Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

6 of 6 groups verified (plan group count: 6; Tasks 1–22).

## Integration Gaps

0 integration gaps.

Cross-group contracts, shared state, and package boundaries were verified end to end across Groups 1–6 at `aa5ded3c0`:

- **Machine-lock → engine emitters → `resolveSpanTestMs` & containment guards (Groups 3, 4, 5, 6):** `.bkit/templates/scripts/ci/bkit-machine-lock.sh` and `scripts/ci/bkit-machine-lock.sh` are byte-identical (`cmp -s`), writing atomic 6-line monotonic status files (`lock`, `outcome`, `holder`, `wait_ms`, `held_ms`, `slots`) on owned releases and exits `75`/`73`/`124`. `readLockStatus` (`.bkit/core/engine/commands/lib.ts`) parses optional `waitMs`, `heldMs`, and `slots` without breaking 3-line legacy files and keeps `outcome=acquired` as `"gate"`. `.bkit/core/engine/commands/workflow/junit.ts` guards `appendTestSpan` with `publishTargetProblem`, `checkoutRelPath`, and `O_NOFOLLOW` (Task 17) and exports `resolveSpanTestMs` (Task 22) wired across `tests run`, `tests red`, `tests green`, `tests changed`, and both `tests base` call sites so `gave-up` / `refused` outcomes record `testMs: 0` while preserving `lockWaitMs` and `heldMs`. `branches.ts` `runPush` passes `fid: branchFid(cwd)` (Task 15) and `tests-base.ts` passes `file: statusPath` in both `diagnoseFailures` and `testsBaseVerb` (Task 16), resolving the active run cleanly even with sibling `IN_PROGRESS` logs while keeping `runPushGate` read-only.
- **Status rows → `time-split.ts` → `run-facts.ts` / `workflows.ts` / `telemetry.ts` / `analysis.ts` / `stats.ts` / `bkit-harvest.mjs` (Groups 1, 2, 4, 5):** `.bkit/core/engine/commands/workflow/time-split.ts` has zero `import` statements, uses erasable TypeScript syntax only, and seeds idle-anchoring `boundaries` from valid unclipped `input.ownerWait`, `input.lockWait`, and `input.tests` before intersecting `seededActive` with clipped `remaining` (Task 21). `run-facts.ts` caps rounded non-work tenths in `roundRawSplit` and sums rounded `byStep[*].split` values into `steps.total.split` (Task 12), returns `null` from `claudeChatTimestamps` when zero timestamps are read in `[startMs, endMs]` (Task 13), excludes lock-free (`slots: null` / `< 1`) and `refused` spans from `testsLockBlock` `heldMinutes` (Task 14, aligned with Task 22's `resolveSpanTestMs`), and accumulates per-step timings in a `Map` in `stepsBlock` (Task 19). `scripts/harvest/bkit-harvest.mjs` mirrors `Map` accumulation in `runRows` (Task 20), imports and re-exports the shared `time-split.ts` helpers, and keys `ending === "failed"` outcomes on normalized `(repo, workflow, "failed", time.start)`. `workflows.ts` validates non-empty `--fid` against `/^[a-z0-9][a-z0-9-]*$/` before touching directories or writing telemetry (Task 18). `telemetry.ts` and `status.ts` keep `ledgers/` free of `commands/` imports while validating `ending: "failed"`, `cause`, `failedStep`, `time.split`, `time.activeSpans`, `steps.*.split`, and `testsLock`.
- **Machine-lock migration & docs/mirrors/dist/graph sync (Group 3 + holistic remediation at `aa5ded3c0`):** Release fixtures `tests/fixtures/machine-lock/machine-lock-6.2.0.sh` (`4d6ace207f39f8dffb474871bee190b5e61257742bb49204edc0597f38132c72`) and `machine-lock-6.3.0.sh` (`13154206ad284cc7cee063bd4182a8e14eb5dc9aff3238f8a06953b06e10558c`) match their release tags and `SHIPPED_MACHINE_LOCK_HASHES` in `.bkit/core/engine/install/modules/core.ts` alongside `docs/migrations.md`. `.bkit/{cli,jsonl,templates}.md` match `.bkit/core/.bkit/{cli,jsonl,templates}.md` (differing only on the rendered `<!-- bkit:managed v6.3.0 -->` header), `docs/decisions.jsonl`, `docs/deferrals.jsonl`, `docs/observability.md`, `docs/testing.md`, and `.bkit/stats.md` are updated, and `aa5ded3c0` resolved holistic attempt 3's sole gap by refreshing `docs/capabilities.md` and `DETAILS.md` to match the rebuilt working-tree graph (`commands` 2542→2543, `junit` 36→37, `tests_base -> junit` 34→36, `tests -> junit` 24→25).

## Previously Attempted

- Group 1: `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-1-1.md` (`PASS`, Tasks `1, 2, 3`), `build-plan-gaps-remediate-1-1-log.md` (recorded pre-existing `runs.test.ts` load flake in `docs/failures.jsonl`), `build-plan-verify-1-2.md` (`PASS`, Tasks `1, 2, 3`).
- Group 2: `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-2-1.md` (`CONCERNS`, 2 fixable gaps on Task 5), `build-plan-gaps-remediate-2-1-log.md` (`PASS`, 2 fixed), `build-plan-verify-2-2.md` (`PASS`, Tasks `4, 5, 6`).
- Group 3: `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-3-1.md` (`CONCERNS`, Tasks 8 & 10), `build-plan-gaps-remediate-3-1-log.md` (`FAIL`, fixed Task 10 graph drift; Task 8 blocked on fixture), `build-plan-verify-3-2.md` (`CONCERNS`, Task 8), `build-decision-1-1.md` (`DECIDED`, Q1 `Verify`: `Decide`, Q2 `Task 8`: `Fix now` via takeover Task 11, `by: headless`, `assumed: false`), `build-plan-verify-3-3.md` (`PASS`, Tasks `7, 8, 9, 10, 11`).
- Holistic attempts 1 & 2: `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-holistic-1-1.md` (`PASS`, Tasks `1–11`), `build-plan-gaps-remediate-holistic-1-1-log.md` (`PASS`, Fixed: `1` in `tests-base.test.ts`), `build-plan-verify-holistic-1-2.md` (`PASS`, Tasks `1–11` at `c455d1860`), followed by Challenge round 1 appending Groups 4–6 (Tasks 12–22).
- Groups 4–6: `build-plan-verify-4-1.md` (`PASS`, Tasks `12, 13, 14, 15, 16`), `build-plan-verify-5-1.md` (`PASS`, Tasks `17, 18, 19, 20, 21`), `build-plan-verify-6-1.md` (`PASS`, Task `22`).
- Holistic attempt 3: `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-holistic-1-3.md` (`CONCERNS`, Failures: `1`, Fixable: `true`, Tasks `1–9, 11–22` — Task 10 `docs/capabilities.md` & `DETAILS.md` graph drift at `1ce94b5c0`), followed by `build-holistic-gate-1-3.md` (`PASS` at `6742f0a0e`) and `build-plan-gaps-remediate-holistic-1-3-log.md` (`PASS`, Fixed: `1` at `aa5ded3c0`).

## Notes

- **Diff coverage:** `tmp/bkit-diff-952-stats-split-build.md` reports `partial diff coverage` (`origin/dev...HEAD` has 14,972 diff lines across 83 files). Inspected `git diff c455d1860..HEAD` across all modified production files (`branches.ts`, `junit.ts`, `run-facts.ts`, `tests-base.ts`, `tests-changed.ts`, `tests.ts`, `time-split.ts`, `workflows.ts`, `bkit-harvest.mjs`), `git diff 1ce94b5c0..HEAD` (7 files total; zero source, test, `dist/`, or `.bkit/core/*` edits since holistic attempt 3), and `git diff origin/dev...HEAD` on all updated reference docs (`.bkit/core/.bkit/{cli,jsonl,templates}.md`, `docs/observability.md`, `docs/migrations.md`). `git diff origin/dev...HEAD -- ':(glob)**/bkit-text-ceiling.json'` is empty (no ceiling change).
- **Tasks satisfied (22 of 22):** All 22 tasks (Tasks `1–22`, all `[x]` in the plan across 6 groups), all 37 `Derived Test Matrix` rows (all 38 `TEST FIRST` test names verified present verbatim in their target test files), all 4 `Reuse Inventory` `NEW` files, all 6 `Supersession Inventory` `DELETE` definitions, and all 10 `Documentation Updates` rows are satisfied at `aa5ded3c0`.
- **Task 10 remediation verified (`aa5ded3c0`):** `build-plan-gaps-remediate-holistic-1-3-log.md` rebuilt the working-tree graph (`bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register`) and verified `pnpm bkit:graph:check` (matched rebuild at `6742f0a0e`), `prettier`, `format:tables:check`, and `bkit ci prose` all exited 0. Direct verification at `aa5ded3c0` confirmed `docs/capabilities.md` contains the exact rebuilt `docs/graphify-out/reports/graph-packages.mmd` and `graph-modules.mmd`, `DETAILS.md` contains the exact rebuilt `graph-packages.mmd`, and `Import-time side effects` (`244` / `151`) matches `docs/graphify-out/reports/graph-eager.json`. The single `.bkit/friction.jsonl` row added in `aa5ded3c0` (`steps-finish-generate/build-plan-gaps-remediate-holistic`) is orchestrator bookkeeping from `bkit steps finish` running `bkit:generate` (whose `bkit:graph:refresh` reads the staged index) and left `docs/capabilities.md` and `DETAILS.md` intact.
- **Test-first audit summary across all 6 groups:**
  - Group 1 (`build-tests-green-1-2.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
  - Group 2 (`build-tests-green-2-2.md`): `Enforced: true`, `Unproven: 0`; all 6 `delete-still-referenced` `null` entries for Task 5 (`MARK_ROWS` in `run-facts.ts`; `IDLE_GAP_MS`, `MARK_ROWS`, `activeSpans`, `mergeSpans`, `overlapMs` in `bkit-harvest.mjs`) corroborated as no gap (local duplicates removed; canonical `time-split.ts` exports imported and re-exported).
  - Group 3 (`build-tests-green-3-3.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 1`.
    - **Taken over (judged clean, no gap):** Task 11 `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts` (taken over from Task 8 per `build-decision-1-1.md` Q2; fixture setup fixed without removing or weakening assertions).
    - **Unproven (owner answers at build end, no gap):** Task 8 `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts` (`vacuous` on original red check).
  - Group 4 (`build-tests-green-4-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
  - Group 5 (`build-tests-green-5-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
  - Group 6 (`build-tests-green-6-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
- **Decision record:** `docs/plans/202612/logs/952-stats-split-build/build-decision-1-1.md` (`node dist/cli.js decisions answers` confirmed `DECIDED`, `by: headless`, `assumed: false`, `fixTask: 11` — no accepted gaps).
- **Direct read-only verification checks run at `aa5ded3c0`:**
  - `cmp -s .bkit/templates/scripts/ci/bkit-machine-lock.sh scripts/ci/bkit-machine-lock.sh` (identical).
  - `shasum -a 256` on `tests/fixtures/machine-lock/machine-lock-6.2.0.sh` (`4d6ace207f39f8dffb474871bee190b5e61257742bb49204edc0597f38132c72`) and `machine-lock-6.3.0.sh` (`13154206ad284cc7cee063bd4182a8e14eb5dc9aff3238f8a06953b06e10558c`).
  - `diff -u` confirming `.bkit/{cli,jsonl,templates}.md` match `.bkit/core/.bkit/{cli,jsonl,templates}.md` aside from `{{BKIT_MANAGED_MARKER}}` rendering.
  - `git grep` confirming zero `import` statements in `.bkit/core/engine/commands/workflow/time-split.ts`, zero `commands/` imports in `.bkit/core/engine/ledgers/{telemetry,status}.ts`, all `952-*` keys in `docs/decisions.jsonl` and `docs/deferrals.jsonl`, and all 38 `TEST FIRST` test names present verbatim.
  - Exact content comparison confirming `docs/capabilities.md` matches `docs/graphify-out/reports/graph-{packages,modules}.mmd` and `graph-eager.json`, and `DETAILS.md` matches `graph-packages.mmd`.
- **Live test and static-check commands skipped due to 1-minute load >= 10:** Across checks during attempt 4, `sysctl -n vm.loadavg` 1-minute load remained between `11.74` and `21.23` (final check `16.18`), so live test and static-check re-runs were skipped per host load guard (`< 10`). Fresh prior evidence covers the identical source, test, `dist/`, and mirror tree (zero code/test/`dist/` edits since `1ce94b5c0`):
  - **Static & docs (`build-plan-verify-holistic-1-3.md` at `1ce94b5c0`, `build-holistic-gate-1-3.md` at `6742f0a0e`, `build-plan-gaps-remediate-holistic-1-3-log.md` at `aa5ded3c0`):** `pnpm bkit:check:dist --ref=HEAD`, `node dist/cli.js help`, `node dist/cli.js check` (0 writes, 0 blockers), `pnpm bkit:text:ceiling check`, `pnpm format:tables:check`, `prettier --check`, `oxlint`, `pnpm typecheck`, `pnpm bkit:lint:prose` / `bkit ci prose`, plain Node 24 import of `time-split.ts`, and `pnpm bkit:graph:check` (matched rebuild at `6742f0a0e`).
  - **Unit, harvest & bats tiers (`build-holistic-gate-1-3.md` at `6742f0a0e` & `build-plan-verify-holistic-1-3.md` at `1ce94b5c0`):** Vitest `related` 26/26 files (2,583 passed | 3 skipped, including `tests-lock.integration.test.ts`, `junit.test.ts`, `run-facts.test.ts`, `tests.test.ts`, `time-split.test.ts`, `workflows.test.ts`); Vitest targeted unit 12/12 files (1,166/1,166 passed); `node --test --import=tsx` (`bkit-gate-changed.test.mjs` + `bkit-harvest.test.mjs`: 103/103 passed); `bats` (`bkit-graphify-refresh.bats` + `bkit-graphify-rollup.bats`: 11/11 passed).
  - **Integration tier (`build-holistic-gate-1-3.md` at `6742f0a0e` & `build-plan-verify-3-3.md`):** `tests-lock.integration.test.ts` passed in `build-holistic-gate-1-3.md`; `core.integration.test.ts` (172/172) and `machine-lock.integration.test.ts` (114/114) passed with no subsequent edits to `core.ts`, `bkit-machine-lock.sh`, or `lib.ts`.

## Identified Gaps Log

None
