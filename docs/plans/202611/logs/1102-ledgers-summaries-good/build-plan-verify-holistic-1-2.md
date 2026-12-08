Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 (plan has 3 groups: Group 1 — Tasks 1, 2, 3; Group 2 — Tasks 4, 5, 6; Group 3 — Tasks 7, 8, 9)

## Integration Gaps

1 — Group 3 (Tasks 7, 8, 9) added symbols and updated imports in `.bkit/core/engine/commands/workflow/audit-report.ts` (`singleLine`, 23 -> 24 symbols), `.bkit/core/engine/commands/workflow/ledgers.ts` (`plainObj`, `cleanScalar`, `COMPOSITE_KEY_KINDS` moved to `telemetry.ts`, 136 -> 137 symbols, `ledgers -> telemetry` edge weight 31 -> 32) and `.bkit/core/engine/ledgers/telemetry.ts` (`COMPOSITE_KEY_KINDS`, `resolvedRowKey`, 123 -> 125 symbols) after Group 2 (Task 6) refreshed `docs/capabilities.md` and `DETAILS.md`. Rebuilding `dist/` in Group 3 did not re-run `pnpm bkit:graph:refresh`, so `bash scripts/graphify/bkit-graphify.sh check-at HEAD` (and `pnpm bkit:graph:check`, gated by `.husky/pre-push` and `.github/workflows/bkit-ci.yml`) now fails with `[graph] DRIFT: docs/capabilities.md is not what this tree produces`. Fix: run `pnpm bkit:graph:refresh` to sync `docs/capabilities.md` (and `DETAILS.md` if updated).

## Previously Attempted

- `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-verify-holistic-1-1.md` (`PASS`, 2 of 2 groups — Tasks 1–6 before Group 3 challenge round 1 findings were appended).
- Prior per-group verifications: `build-plan-verify-1-1.md` (`PASS`, Tasks 1–3), `build-plan-verify-2-1.md` (`PASS`, Tasks 4–6), `build-plan-verify-3-1.md` (`PASS`, Tasks 7–9).

## Notes

All 9 tasks across all 3 plan groups (Group 1: Tasks 1–3; Group 2: Tasks 4–6; Group 3: Tasks 7–9) and all 20 `Derived Test Matrix` rows satisfy their `DONE WHEN` criteria against `tmp/bkit-diff-1102-ledgers-summaries-good.md` and the worktree codebase, with no off-limits files (`steps.ts`, `tasks.ts`, `tests.ts`, `bkit-build.md`, `scripts/ci/bkit-test-awake.mjs`) touched in the 110-file diff. Two LOW challenge findings were deferred in `docs/deferrals.jsonl` with `reason: "low-severity"` and valid single-line `summary` fields. One cross-group integration gap remains: Group 3's engine symbol changes drifted `docs/capabilities.md` from Group 2's capability graph refresh (`Fixable: true`).

- **Group 1 (Tasks 1, 2, 3):** Required single-line non-empty `summary` with no character cap across all 11 kinds in `telemetry.ts` `validate()` and `.bkit/core/.bkit/jsonl.md`; tolerant reads in `parse`, `normalize`, `fold`, `foldFrom`, `queryLedger` and `foldRoadmap`; summaries stamped in `comply.ts`, `workflows.ts`, `run-facts.ts`, `ledgers.ts` (`unjustifiedRow`), `audit-report.ts` (`carriedRow`), `roadmap.ts` (`featureRow`), `journal.ts` (`recurrence`) and `scripts/harvest/bkit-harvest.mjs` (`chatRow`, `runRows`, `writableRows`); `--ledger=issues` and `--ledger=stats` brief listing and `--key=` lookups wired in `ledgers.ts`.
- **Group 2 (Tasks 4, 5, 6):** Shared summary-check and whole-row clauses synced in `.bkit/instructions.md` and the four `bkit-utility-update-*` prompts; `bkit-debug-failure-diagnose.md` Step 6 switched to `--brief` + `--key=`; in-place whole-row rationales added across prompts, workflows (`bkit-plan.md`, `bkit-ship.md`) and engine readers (`context.ts`, `stats.ts`, `analysis.ts`); `.bkit/core/.bkit/{jsonl,workflows,prompts,cli}.md`, render snapshots (`bkit-plan.none.txt`, `bkit-ship.none.txt`), `dist/` and installed mirrors in sync with 0 drift.
- **Group 3 (Tasks 7, 8, 9):** `audit-report.ts` (`carriedRow`, `auditLedgerRows`, `auditEntries`) sanitizes multiline titles and rejects multiline prior summaries via `singleLine`; `ledgers.ts` (`statsFallbackSummary`) uses `cleanScalar` and `plainObj` to sanitize newlines and treat `null`/blank/non-primitive fields as absent; `telemetry.ts` exports `COMPOSITE_KEY_KINDS` and `resolvedRowKey`, shared by both `queryLedger` (over normalized fold winners) and `ledgers.ts` `briefRow` so `--brief` to `--key=` round-trips match on `null`/blank `key` composite rows; `dist/commands/workflow/{audit-report,ledgers}.js` and `dist/ledgers/telemetry.js` rebuilt to match.
- **Test-First Audits (`build-tests-green-{1,2,3}-1.md`):** All three report `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` across all 20 planned `TEST FIRST` tests (12 in Group 1, 4 in Group 2, 4 in Group 3).
- **Verification checks run:**
  - Read-only CLI, static & parity checks: `pnpm bkit:check:dist` (exit 0), `node dist/cli.js help` (exit 0), `node dist/cli.js check` (exit 0, `0 write(s) would occur.`), `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (exit 0, 0 pending writes), `pnpm exec tsx .bkit/core/engine/tools/cli-doc.ts` (exit 0, 0 pending writes), `pnpm bkit:text:ceiling check` (`prompts 80401, workflows 57135`), `pnpm bkit:lint:prose` (`passed: true`, 0 errors in 152 files), `pnpm typecheck` (exit 0), `pnpm bkit:lint:file` on Group 3 changed files (0 warnings, 0 errors), `pnpm format:tables:check` (`0/158 files need formatting`), `prettier --check` on changed files (exit 0).
  - Capability graph check: `pnpm bkit:graph:check` and `bash scripts/graphify/bkit-graphify.sh check-at HEAD` **FAILED** (exit 1 — `[graph] DRIFT: docs/capabilities.md is not what this tree produces`).
  - Vitest unit and integration tiers (39 explicit files):
    - Core ledger, command, workflow & harvest-ledger batch (21 files: `telemetry.test.ts`, `journal.test.ts`, `journal.integration.test.ts`, `compact.test.ts`, `status.test.ts`, `comply.test.ts`, `comply.integration.test.ts`, `analysis.test.ts`, `stats.test.ts`, `ledgers.test.ts`, `audit-report.test.ts`, `roadmap.test.ts`, `run-facts.test.ts`, `runs.test.ts`, `workflows.test.ts`, `context.test.ts`, `challenge.test.ts`, `decisions.test.ts`, `steps.test.ts`, `tracker.test.ts`, `scripts/harvest/ledgers.test.ts`) — 21/21 files, 1898/1898 tests passed.
    - Instructions, render & repo/workflow audit batch (18 files: `instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `render/{hosts,models,parts,trackers}.test.ts`, `audits/repo/{ledger-integrity,ledger-read-idiom,agent-text-ceiling,version-hashes,dogfood-noop,dogfood-templates,shipped-docs-refs}.test.ts`, `audits/workflows/{telemetry-workflow-writers,comply-gate-wiring,ship-invariants,text-omit-audit}.test.ts`) — 18/18 files, 1070/1070 tests passed.
  - Node harvest unit tier (`pnpm test:harvest` / `scripts/harvest/bkit-harvest.test.mjs`) — 75/75 tests passed.

## Identified Gaps Log

INTEGRATION: Group 3 (Tasks 7, 8, 9) added symbols to audit-report.ts, ledgers.ts and telemetry.ts after Group 2 (Task 6) refreshed docs/capabilities.md, leaving docs/capabilities.md drifted (`bash scripts/graphify/bkit-graphify.sh check-at HEAD` fails; run `pnpm bkit:graph:refresh`) — Fixable: true
