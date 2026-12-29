Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

5 of 5 (Group 1: Tasks 1–5; Group 2: Tasks 6–9; Group 3: Tasks 10–14; Group 4: Tasks 15–19; Group 5: Tasks 20–24)

## Integration Gaps

0 — None at the functional/API contract layer. Cross-group contracts align end to end across all 5 groups:

- **Settings, preflight & freezing (`settings.ts` → `core.ts` / `checks/before/` → `workflows.ts` `start` → `counters.ts`):** `readEscalateSetting`, `invalidEscalateSettings` (Task 19 unconditional `ask`/`maxEscalate` checks matching `readEscalateSetting`), `SEEDED_ESCALATE_DEFAULTS` (`{ ask: true, maxEscalate: 2 }` across `design`, `plan`, `build`, `debug`, `ship`), `detectInvalidEscalateSettings` (`bkit-escalate-settings-invalid`), `workflow-started.limits["<workflow>.escalate"]`, and `frozenEscalateSetting` share one schema and validation contract.
- **Episode reduction, active-run scoping & `merge=union` parity (`commands/workflow/status.ts` → `ledgers/status.ts` → `run-facts.ts` → `counters.ts` → `workflows.ts` → `summary.ts`):** `extraField` preserves numeric `episode`/`commit` strings (Task 12); `directedRowProblems`, `managerUnstickEpisodes`, and `checkEscalateCap` accept non-empty strings or finite numbers and track `UnstickEpisode.rows`; shared `tsCompare`, `dedupeStatusRows`, and `activeRunStatusRows` (Task 16, inlined directly in `counters.ts` in `b4c3bf3b7`) unify `Date.parse` scoping, chronological sorting, duplicate-line dedup, and workflow-less row inclusion across `counters escalate`, `workflows summary`, and `workflows close`.
- **Managed Failure Path hand-off, shell safety & owner-only grant (`lib.ts` → `workflows.ts` `fail` → `bkit-{design,plan,build,debug,ship}.md` → `counters.ts` `grant`):** `isManagedRun` (Tasks 17 & 23) matches `guardManaged` fail-closed semantics on unreadable entries and symlinked parents; `failVerb` validates `--fid` against `FID_SLUG` before path resolution (Task 15; doc comment updated in `b4c3bf3b7` so `shipped-docs-refs.test.ts` passes), declares `EXIT_NO_STATUS` (`3`) alongside exit `8` and `17` (Task 21), and gates before `scrubFailureFiles` and all teardown side effects; `checkEscalateCap` formats checkout-relative POSIX `--file` paths (Task 22), POSIX-single-quotes `--file` (Tasks 14 & 20), and fences `grantCommand` with `inlineCodeSpan` in `formatEscalateOwnerQuestion` (Task 14); `continuedByOwnerEscalate` enforces chronological owner-only `owner-answer` strictly after `lastGrant` and an immediately preceding `reason === "escalate"` `owner-pause` (Tasks 11 & 13); all five workflow Failure Path `After the owner replies` lines explicitly `**STOP**` for the manager on allow and `bkit-ship.md` stops on exit `3` before `Lock removal failed` (Task 21).
- **Telemetry & stats (`workflows.ts` `close` → `ledgers/telemetry.ts` → `commands/analysis.ts` → `commands/stats.ts`):** `closeWorkflow` persists `outcome.unsticks` with `commits: Math.max(1, ep.rows)` and `rows: sum(ep.rows)` matching `telemetry.ts` `validate()`; `computeUnstickStats` (Tasks 18 & 24) validates `r.unsticks` and list items at runtime without throwing or poisoning totals; `renderStatsMarkdown` renders `### Manager unsticks` cleanly.
- **Capability register drift from holistic attempt 2 remediation (`b4c3bf3b7`) onto Task 9:** Logged under `TASK 9` below — removing `activeEscalateRunRows` and inlining `activeRunStatusRows` at 3 call sites in `counters.ts` changed the graph counts (`counters` 54→53, `commands` 2534→2533, `counters -->|35| ledgers_status`→36, `commands -->|592| ledgers`→593), and `b4c3bf3b7` did not commit updated `docs/capabilities.md` / `DETAILS.md`, causing `pnpm bkit:graph:check` to exit 1.

## Previously Attempted

- `docs/plans/202612/logs/1188-engine-enforce-manager/build-plan-verify-holistic-1-1.md` (`PASS`, `Failures: 0`, `Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9` — verified Groups 1–2 prior to Challenge Round 1 adding Groups 3–5, Tasks 10–24)
- `docs/plans/202612/logs/1188-engine-enforce-manager/build-plan-verify-holistic-1-2.md` (`CONCERNS`, `Failures: 1`, `Fixable: true`, `Tasks: 1–8, 10–24` — flagged 2 `bkit:slop:delta` findings in `counters.ts:240` and `lib.test.ts:1382`), remediated by `docs/plans/202612/logs/1188-engine-enforce-manager/build-plan-gaps-remediate-holistic-1-2-log.md` (`PASS`, `Fixed: 3`, commit `b4c3bf3b7`, also fixing `shipped-docs-refs.test.ts` on `workflows.ts:396`)

## Notes

- Verified all 5 groups (Tasks 1–24) on HEAD `b4c3bf3b7` against `docs/plans/202612/1188-engine-enforce-manager-plan.md`, `tmp/bkit-diff-1188-engine-enforce-manager.md`, `build-plan-tasks-{1,2,3,4,5}-log.md`, `build-plan-verify-{1-1,2-1,2-2,3-1,4-1,5-1,holistic-1-1,holistic-1-2}.md`, `build-plan-gaps-remediate-{2-1,holistic-1-2}-log.md`, `build-decision-1-1.md`, `build-holistic-gate-1-2.md`, and `build-tests-green-{1-1,2-2,3-1,4-1,5-1}.md`.
- **All 3 Holistic Attempt 2 remediation items (`b4c3bf3b7`) verified fixed:**
  - `workflows.ts:396` comment reworded inline (`shipped-docs-refs.test.ts` passed 309/309 live).
  - `activeEscalateRunRows` wrapper removed in `counters.ts` and `lib.test.ts:1382` empty catch replaced with `if (fs.existsSync(p))` (`SLOP_BASE_REF=dev pnpm bkit:gate:static` passed with 0 net `bkit:slop:delta` findings).
  - Compiled `dist/commands/workflow/counters.js` and `dist/commands/workflow/workflows.js` match source (`pnpm bkit:check:dist` exited 0).
- **Owner decision record (`build-decision-1-1.md`):** Verified via `node dist/cli.js decisions answers --file=docs/plans/202612/logs/1188-engine-enforce-manager/build-decision-1-1.md` (`status: DECIDED`, `by: owner`, `assumed: false`) and `docs/decisions.jsonl` key `1188-accept-workflows-ceiling-57224` (`decided.by: owner`): Q1 (`Task 10 [scripts/gate/bkit-text-ceiling.json:7]`) was accepted directly by the owner (`workflows.ceiling: 57224`), and `scripts/gate/bkit-text-ceiling.json` carries the owner `reason` update. No gap on Task 10 or the ceiling file.
- **Unproven tests (`build-tests-green-3-1.md`, no gap):**
  - Task 10 `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `"committed workflows ceiling matches origin/dev 56717 without an owner-approved interactive update"` — no red row recorded; Task 10 was accepted directly by the owner in `build-decision-1-1.md`.
- **Already landed tests (`build-tests-green-5-1.md`, no gap):**
  - Task 20 `.bkit/core/engine/commands/workflow/counters.test.ts` `"counters escalate quotes status file paths containing spaces and metacharacters in grantCommand"` — already landed in Task 14 (`posixSingleQuote`).
  - Task 23 `.bkit/core/engine/commands/lib.test.ts` `"isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked run dirs"` — already landed in Task 17 (`isManagedRun`).
  - Task 24 `.bkit/core/engine/commands/analysis.test.ts` `"computeUnstickStats skips malformed unsticks blocks without crashing runAnalysis"` — already landed in Task 18 (`computeUnstickStats`).
- **Live verification checks on HEAD `b4c3bf3b7` (each executed after verifying 1-minute load < 10):**
  - **Static gate (`SLOP_BASE_REF=dev pnpm bkit:gate:static`, load 4.56):** exited 0 — `typecheck` passed, `lint` passed (0 warnings, 0 errors across 397 files), `format:check` passed, `format:tables:check` passed (0/158), `bkit:lint:prose` passed (0 errors across 153 files), `bkit:slop:delta` passed (`added 0, resolved 0, worsened 0; net findings 0, net score 0.00` against `dev`).
  - **Drift & build gates:** `pnpm bkit:check:dist` exited 0 (load 4.97); `pnpm bkit check` exited 0 (`0 write(s) would occur`, 0 blockers, load 4.97); `pnpm bkit:text:ceiling check` exited 0 (`prompts 85426, workflows 57224`, load 4.66).
  - **Capability graph gate (`pnpm bkit:graph:check`, load 5.33):** **exited 1** with drift on `docs/capabilities.md` (committed `docs/capabilities.md` was last updated at `d4aea408a`, before `b4c3bf3b7` removed `activeEscalateRunRows` from `counters.ts`) — logged under `TASK 9` below.
  - **Unit / audit / render tier — batch 1 (`pnpm bkit:test:file`, load 9.51):** 9/9 files passed, 1484/1484 tests passed (`shipped-docs-refs.test.ts` 309, `counters.test.ts` 104, `workflows.test.ts` 275, `lib.test.ts` 83, `workflow-shape.test.ts` 392, `owner-wait-rows.test.ts` 25, `instructions.test.ts` 148, `instructions-coverage.test.ts` 38, `render/trackers.test.ts` 110).
  - **Unit / audit / integration tier — batch 2 (`pnpm bkit:test:file`, load 8.76):** 5/5 files passed, 243/243 tests passed (`cli-doc.test.ts` 7, `question-option-format.test.ts` 75, `counter-prose-audit.test.ts` 79, `ship-invariants.test.ts` 79, `workflows.integration.test.ts` 3).
  - **Unchanged files since Attempt 2:** `settings.test.ts`, `checks/before/repo.test.ts`, `checks/before/index.test.ts`, `ledgers/status.test.ts`, `commands/workflow/status.test.ts`, `summary.test.ts`, `ledgers/telemetry.test.ts`, `analysis.test.ts`, `stats.test.ts` passed in Attempt 2 (`build-plan-verify-holistic-1-2.md`) and `core.integration.test.ts` passed in Attempt 1 (`build-plan-verify-holistic-1-1.md`) and Gate 2 (`build-holistic-gate-1-2.md`); none of those files or their imports changed in `b4c3bf3b7`.

## Identified Gaps Log

TASK 9: `docs/capabilities.md` (and `DETAILS.md`) was not updated in holistic attempt 2 remediation (`b4c3bf3b7`) after removing `activeEscalateRunRows` and inlining `activeRunStatusRows` at 3 call sites in `.bkit/core/engine/commands/workflow/counters.ts`; `pnpm bkit:graph:check` exits 1 with drift on `docs/capabilities.md` (`commands` 2534->2533 symbols, `commands -->|592| ledgers`->593, `counters` 54->53 symbols, `counters -->|35| ledgers_status`->36) — run `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register` (not `pnpm bkit:graph:refresh`, which reads only the staged git index) so `docs/capabilities.md` and `DETAILS.md` match the tree, and verify `pnpm bkit:graph:check` exits 0 — Fixable: true
