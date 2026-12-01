Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2 (plan has 2 groups: Group 1 — Tasks 1, 2, 3; Group 2 — Tasks 4, 5, 6)

## Integration Gaps

0 — None.

## Previously Attempted

None (holistic attempt 1; prior per-group verifications: `build-plan-verify-1-1.md` `PASS`, `build-plan-verify-2-1.md` `PASS`).

## Notes

All 6 tasks across both plan groups (Tasks 1–3 in Group 1; Tasks 4–6 in Group 2) and all 16 `Derived Test Matrix` rows are satisfied against `tmp/bkit-diff-1102-ledgers-summaries-good.md` and the worktree codebase, with no off-limits files (`steps.ts`, `tasks.ts`, `tests.ts`, `bkit-build.md`, `scripts/ci/bkit-test-awake.mjs`) modified in the feature diff.

- **Group 1 (Tasks 1, 2, 3):**
  - **TASK 1:** `validate()` in `.bkit/core/engine/ledgers/telemetry.ts` requires a single-line non-empty `summary: string` with no character cap across all 11 payload interfaces and kinds while keeping `parse()`, `normalize()`, `fold()`, `foldFrom()` and `queryLedger()` tolerant of older summaryless rows and supporting composite `identity(e)` lookups via `filter.key`. `.bkit/core/.bkit/jsonl.md` updates `§ Per-Kind Fields`, `§ Summary vs Description`, `§ Updating a Row` and `§ Examples`. `buildComplianceRows()` (`comply.ts`), `closeWorkflow()` (`workflows.ts`) and `restateOutcome()` (`run-facts.ts`) stamp valid one-sentence summaries.
  - **TASK 2:** `.bkit/core/engine/commands/workflow/ledgers.ts` extends `query` to `--ledger=issues` (`.bkit/issues.jsonl`), exposes composite `identity()` keys and synthesized fallback summaries on older `stats` rows in `briefRow()`, and backfills `summary` in `unjustifiedRow()`. `audit-report.ts` backfills `summary: e.title` in `carriedRow()` and documents why `ledgerKeys()` reads whole rows. `roadmap.ts` stamps one-sentence summaries in `featureRow()` and enforces `validate()` on `--row` while `foldRoadmap()` stays tolerant of older summaryless rows.
  - **TASK 3:** `journal.ts` `recurrence()` backfills `summary` from the new occurrence while preserving `TRIAGED` fields on older summaryless friction winners. `scripts/harvest/bkit-harvest.mjs` stamps privacy-preserving one-sentence summaries in `chatRow()` and `runRows()` (no repo slug, raw issue number, FID text, path, branch or prompt leak) and rejects missing, blank or multiline summaries in `writableRows()` with `[bkit-telemetry]` diagnostics.
- **Group 2 (Tasks 4, 5, 6):**
  - **TASK 4:** `.bkit/instructions.md` retires old `ledger-query-each` wording, adds the cross-ledger whole-row rationale, and adds shared clauses (`ledger-fold-whole-rows`, `ledger-summary-check`, `ledger-summary-rewrite`, `ledger-summary-status`) carried by all four `bkit-utility-update-{knowledge,decisions,deferrals,failures}.md` prompts, keeping exact prompt word ceiling parity.
  - **TASK 5:** `bkit-debug-failure-diagnose.md` Step 6 uses `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` + `--key=<key>`; remaining whole-row reads in prompts (`bkit-ship-deferred-sweep.md`, `bkit-audit-generate.md`, `bkit-utility-update-roadmap.md`), workflows (`bkit-plan.md`, `bkit-ship.md`) and engine readers (`context.ts` `ledgerScan` + `ledger-scan` help summary, `stats.ts` `STATS_SOURCES`, `analysis.ts` `runAnalysis`) state why they read whole rows in place; `.bkit/core/.bkit/{jsonl,workflows,prompts}.md` and `.bkit/instructions.md` are synced.
  - **TASK 6:** `dist/` matches compiled TypeScript sources, `.bkit/core/.bkit/cli.md` and render snapshots (`bkit-plan.none.txt`, `bkit-ship.none.txt`) are synced, `docs/capabilities.md` and `DETAILS.md` dependency graphs are updated, and `.bkit/version` plus installed `.bkit/*.md` and host mirrors match with 0 drift.
- **Cross-group integration:**
  - Every other engine writer (`challenge.ts` `lowDeferrals`, `decisions.ts` `decisionRow` / `deferralRow`, `journal.ts` `frictionRow` / `pauseFrictionRow`, `tracker.ts`) already stamps valid single-line `summary` fields and passes Group 1's stricter `validate()`.
  - `scripts/harvest/ledgers.ts` uses tolerant `parse()` so older consumer ledgers remain readable alongside new summary-enforced `chat` / `run` writes from `scripts/harvest/bkit-harvest.mjs`.
  - Compiled `dist/cli.js` exposes the updated `ledgers query --help` (`issues` ledger, composite `--key`, fallback `--brief`) and `context ledger-scan --help` (whole-row rationale) with no ESM cycle (`node dist/cli.js help` exit 0) and clean module boundaries (`ledgers.ts` imports `COMPACT_LEDGERS` from `../../ledgers/compact.js`).
- **Verification checks run:**
  - Read-only CLI & parity checks: `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (exit 0, 0 pending writes), `pnpm exec tsx .bkit/core/engine/tools/cli-doc.ts` (exit 0, 0 pending writes), `pnpm bkit:text:ceiling check` (`prompts 80401, workflows 57135`), `pnpm bkit:check:dist` (exit 0), `node dist/cli.js help` (exit 0), `node dist/cli.js check` (exit 0, `0 write(s) would occur.`), `pnpm bkit:lint:prose` (`passed: true`, 0 errors in 152 files).
  - Vitest unit and integration tiers (`pnpm bkit:test:file`, 39 explicit files total):
    - Core ledger, command, workflow & harvest-ledger batch (21 files: `telemetry.test.ts`, `journal.test.ts`, `journal.integration.test.ts`, `compact.test.ts`, `status.test.ts`, `comply.test.ts`, `comply.integration.test.ts`, `analysis.test.ts`, `stats.test.ts`, `ledgers.test.ts`, `audit-report.test.ts`, `roadmap.test.ts`, `run-facts.test.ts`, `runs.test.ts`, `workflows.test.ts`, `context.test.ts`, `challenge.test.ts`, `decisions.test.ts`, `steps.test.ts`, `tracker.test.ts`, `scripts/harvest/ledgers.test.ts`) — 21/21 files, 1894/1894 tests passed.
    - Instructions, render & repo/workflow audit batch (18 files: `instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `render/{hosts,models,parts,trackers}.test.ts`, `audits/repo/{ledger-integrity,ledger-read-idiom,agent-text-ceiling,version-hashes,dogfood-noop,dogfood-templates,shipped-docs-refs}.test.ts`, `audits/workflows/{telemetry-workflow-writers,comply-gate-wiring,ship-invariants,text-omit-audit}.test.ts`) — 18/18 files, 1070/1070 tests passed.
  - Node harvest unit tier (`pnpm test:harvest` / `scripts/harvest/bkit-harvest.test.mjs`) — 75/75 tests passed.

## Identified Gaps Log

None
