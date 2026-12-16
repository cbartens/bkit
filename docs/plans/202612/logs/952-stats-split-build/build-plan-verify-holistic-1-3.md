Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

6 of 6 groups verified (plan group count: 6; Tasks 1–22).

## Integration Gaps

0 integration gaps.

Cross-group contracts, shared state, and package boundaries were verified end to end across Groups 1–6 at `1ce94b5c0`:

- **Machine-lock → engine emitters → `resolveSpanTestMs` & containment guards (Groups 3, 4, 5, 6):** `.bkit/templates/scripts/ci/bkit-machine-lock.sh` and `scripts/ci/bkit-machine-lock.sh` are byte-identical (`cmp -s`), writing atomic 6-line monotonic status files (`lock`, `outcome`, `holder`, `wait_ms`, `held_ms`, `slots`) on owned releases and exits `75`/`73`/`124`. `readLockStatus` (`.bkit/core/engine/commands/lib.ts`) parses optional `waitMs`, `heldMs`, and `slots` without breaking 3-line legacy files and keeps `outcome=acquired` as `"gate"`. `.bkit/core/engine/commands/workflow/junit.ts` (leaf imports only: `../lib.js`, `../../ledgers/status.js`, `../../install/manifest.js`, `../../shared/package-manager.js`) guards `appendTestSpan` with `publishTargetProblem`, `checkoutRelPath`, and `O_NOFOLLOW` (Task 17, resolving ancestor symlinks such as `/var` -> `/private/var` safely while rejecting leaf symlinks and out-of-checkout targets) and provides `resolveSpanTestMs` (Task 22) wired across `tests run`, `tests red`, `tests green`, `tests changed`, and both `tests base` paths so `gave-up` / `refused` outcomes record `testMs: 0` while preserving `lockWaitMs` and `heldMs`. `branches.ts` `runPush` passes `fid: branchFid(cwd)` (Task 15) and `tests-base.ts` passes `file: statusPath` in both `diagnoseFailures` and `testsBaseVerb` (Task 16), resolving the active run cleanly even when sibling `IN_PROGRESS` logs exist while keeping `runPushGate` read-only.
- **Status rows → `time-split.ts` → `run-facts.ts` / `workflows.ts` / `telemetry.ts` / `analysis.ts` / `stats.ts` / `bkit-harvest.mjs` (Groups 1, 2, 4, 5):** `.bkit/core/engine/commands/workflow/time-split.ts` has zero imports, uses erasable TypeScript syntax only, loads all 10 exports directly in plain Node 24 without `tsx`, and seeds idle-anchoring `boundaries` from valid unclipped `input.ownerWait`, `input.lockWait`, and `input.tests` before intersecting `seededActive` with clipped `remaining` (Task 21). `run-facts.ts` caps rounded non-work split tenths in `roundRawSplit` and derives `steps.total.split` from rounded `byStep[*].split` values (Task 12), returns `null` from `claudeChatTimestamps` when zero timestamps are read in `[startMs, endMs]` (Task 13), excludes lock-free (`slots: null` / `< 1`) and `refused` spans from `testsLockBlock` `heldMinutes` (Task 14, aligning cleanly with Task 22's `resolveSpanTestMs`), and accumulates per-step timings in a `Map` in `stepsBlock` (Task 19). `scripts/harvest/bkit-harvest.mjs` mirrors the `Map` accumulation in `runRows` (Task 20), shares `time-split.ts`, and keys `ending === "failed"` rows on normalized `(repo, workflow, "failed", time.start)`. `workflows.ts` validates non-empty `--fid` against `/^[a-z0-9][a-z0-9-]*$/` before touching directories or writing telemetry (Task 18), and `telemetry.ts` keeps `ledgers/` free of `commands/` imports while validating `ending: "failed"`, `cause`, `failedStep`, `time.split`, `time.activeSpans`, `steps.*.split`, and `testsLock`.
- **Machine-lock migration & docs/mirrors/dist sync (Group 3 vs Groups 5–6):** Release fixtures `tests/fixtures/machine-lock/machine-lock-6.2.0.sh` (`4d6ace207f39f8dffb474871bee190b5e61257742bb49204edc0597f38132c72`) and `machine-lock-6.3.0.sh` (`13154206ad284cc7cee063bd4182a8e14eb5dc9aff3238f8a06953b06e10558c`) match their release tags and `SHIPPED_MACHINE_LOCK_HASHES` in `.bkit/core/engine/install/modules/core.ts` alongside `docs/migrations.md`. `dist/` matches all 14 modified `.ts` files (`pnpm bkit:check:dist --ref=HEAD` exits 0), `.bkit/{cli,jsonl,templates}.md` match `.bkit/core/.bkit/{cli,jsonl,templates}.md`, and `docs/decisions.jsonl` / `docs/deferrals.jsonl` / `docs/observability.md` / `docs/testing.md` / `.bkit/stats.md` are present. The single unresolved gap is Task 10's `docs/capabilities.md` (and embedded `DETAILS.md`) capability graph drift introduced when Groups 5 and 6 modified `bkit-harvest.mjs`, `junit.ts`, `tests.ts`, `tests-base.ts`, and `tests-changed.ts` after Task 10's refresh (logged under `## Identified Gaps Log` as `TASK 10`, `Fixable: true`).

## Previously Attempted

- Group 1: `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-1-1.md` (`PASS`, Tasks `1, 2, 3`), `build-plan-gaps-remediate-1-1-log.md` (recorded pre-existing `runs.test.ts` load flake in `docs/failures.jsonl`), `build-plan-verify-1-2.md` (`PASS`, Tasks `1, 2, 3`).
- Group 2: `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-2-1.md` (`CONCERNS`, 2 fixable gaps on Task 5), `build-plan-gaps-remediate-2-1-log.md` (`PASS`, 2 fixed), `build-plan-verify-2-2.md` (`PASS`, Tasks `4, 5, 6`).
- Group 3: `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-3-1.md` (`CONCERNS`, Tasks 8 & 10), `build-plan-gaps-remediate-3-1-log.md` (`FAIL`, fixed Task 10 graph drift; Task 8 blocked on fixture), `build-plan-verify-3-2.md` (`CONCERNS`, Task 8), `build-decision-1-1.md` (`DECIDED`, Q1 `Verify`: `Decide`, Q2 `Task 8`: `Fix now` via takeover Task 11, `by: headless`, `assumed: false`), `build-plan-verify-3-3.md` (`PASS`, Tasks `7, 8, 9, 10, 11`).
- Holistic attempts 1 & 2: `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-holistic-1-1.md` (`PASS`, Tasks `1–11`), `build-plan-gaps-remediate-holistic-1-1-log.md` (`PASS`, Fixed: `1` in `tests-base.test.ts`), `build-plan-verify-holistic-1-2.md` (`PASS`, Tasks `1–11` at `c455d1860`), followed by Challenge round 1 appending Groups 4, 5, and 6 (Tasks 12–22).
- Groups 4–6: `build-plan-verify-4-1.md` (`PASS`, Tasks `12, 13, 14, 15, 16`), `build-plan-verify-5-1.md` (`PASS`, Tasks `17, 18, 19, 20, 21`), `build-plan-verify-6-1.md` (`PASS`, Task `22`).

## Notes

- **Diff coverage:** `tmp/bkit-diff-952-stats-split-build.md` reports `partial diff coverage` (`origin/dev...HEAD` has 14,962 diff lines across 82 files). All production, test, `dist/`, and doc changes from `c455d1860..HEAD` (27 files) were inspected directly via `git diff`, building on holistic attempt 2's review of `origin/dev...c455d1860`. `git diff origin/dev...HEAD -- ':(glob)**/bkit-text-ceiling.json'` is empty (no ceiling change).
- **Tasks satisfied (21 of 22):** Tasks `1–9` and `11–22` satisfy their `DONE WHEN` criteria and all 37 `Derived Test Matrix` rows (verified present verbatim across test suites). Task `10` is left off `Tasks:` because `pnpm bkit:graph:check` (with `/Users/christian/.local/bin/graphify` installed) exits 1 at `1ce94b5c0` with capability-graph drift in `docs/capabilities.md` (and embedded `DETAILS.md`) after Groups 5 and 6 edited `scripts/harvest/bkit-harvest.mjs`, `junit.ts` (`resolveSpanTestMs`), `tests.ts`, `tests-base.ts`, and `tests-changed.ts`.
- **Test-first audit summary across all 6 groups:**
  - Group 1 (`build-tests-green-1-2.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
  - Group 2 (`build-tests-green-2-2.md`): `Enforced: true`, `Unproven: 0`; all 6 `delete-still-referenced` `null` entries for Task 5 corroborated as no gap.
  - Group 3 (`build-tests-green-3-3.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 1`.
    - **Taken over (judged clean, no gap):** Task 11 `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts` (taken over from Task 8 per `build-decision-1-1.md` Q2; fixture setup fixed without weakening assertions).
    - **Unproven (owner answers at build end, no gap):** Task 8 `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts` (`vacuous` on original red check).
  - Group 4 (`build-tests-green-4-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
  - Group 5 (`build-tests-green-5-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
  - Group 6 (`build-tests-green-6-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
- **Decision record:** `docs/plans/202612/logs/952-stats-split-build/build-decision-1-1.md` (`node dist/cli.js decisions answers` confirms `DECIDED`, `by: headless`, `assumed: false`, `fixTask: 11` — no accepted gaps).
- **Independent verification commands run at `1ce94b5c0` (each started under 1-minute load < 10):**
  - **Passed (exit 0):**
    - Plain Node 24 import of `.bkit/core/engine/commands/workflow/time-split.ts` (all 10 exports loaded without `tsx`; zero `import` statements).
    - `cmp -s .bkit/templates/scripts/ci/bkit-machine-lock.sh scripts/ci/bkit-machine-lock.sh` (identical) and `shasum -a 256` on `machine-lock-6.2.0.sh` (`4d6ace20...`) and `machine-lock-6.3.0.sh` (`13154206...`).
    - `node dist/cli.js help`, `node dist/cli.js check` (0 writes, 0 blockers), `pnpm bkit:check:dist --ref=HEAD`, `pnpm bkit:text:ceiling check` (`prompts 84005, workflows 56158`), `pnpm format:tables:check` (`0/158`), `pnpm typecheck` (`tsc --noEmit` + `tsc -p tsconfig.test.json`), and `pnpm bkit:lint:prose` (0 errors across 153 files).
    - `harvest` tier (`pnpm test:harvest`, 86/86 passed): `scripts/harvest/bkit-harvest.test.mjs`.
    - `unit` tier (Vitest, 12/12 files, 1,166/1,166 passed): `telemetry.test.ts`, `time-split.test.ts`, `run-facts.test.ts`, `workflows.test.ts`, `analysis.test.ts`, `stats.test.ts`, `lib.test.ts`, `junit.test.ts`, `tests-base.test.ts`, `tests.test.ts`, `cli-doc.test.ts`, `conventions.test.ts`.
  - **Failed (exit 1):**
    - `pnpm bkit:graph:check` (`[graph] DRIFT: docs/capabilities.md is not what this tree produces`).
  - **Not re-run due to 1-minute load >= 10 (16.70–18.10 after unit run):** `integration` tier (`tests-lock.integration.test.ts`, `core.integration.test.ts`, `machine-lock.integration.test.ts`). Prior evidence: `core.integration.test.ts` (172/172) and `machine-lock.integration.test.ts` (114/114) passed with no subsequent edits to `core.ts`, `bkit-machine-lock.sh`, or `lib.ts`; `tests-lock.integration.test.ts` passed 28/28 in `build-plan-verify-4-1.md` (Tasks 15–16) and `junit.ts` / `tests.ts` / `tests-base.ts` / `tests-changed.ts` changes in Groups 5–6 were verified by `junit.test.ts`, `tests.test.ts`, `tests-base.test.ts`, and `build-tests-green-6-1.md`.

## Identified Gaps Log

TASK 10: `docs/capabilities.md` — `pnpm bkit:graph:check` exits 1 with graph drift against HEAD `1ce94b5c0` after Group 5 (Task 20, `scripts/harvest/bkit-harvest.mjs`) and Group 6 (Task 22, adding `resolveSpanTestMs` in `.bkit/core/engine/commands/workflow/junit.ts` and calling it from `tests.ts`, `tests-base.ts`, and `tests-changed.ts`: `junit` 36->37 symbols, `commands` 2542->2543 symbols, `tests_base -> junit` 34->36, `tests -> junit` 24->25, `scripts/harvest` 178->177 symbols, eager downstream counts +1, and embedded `DETAILS.md` diagram out of date); run working-tree `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` and verify formatting and prose lint — Fixable: true
