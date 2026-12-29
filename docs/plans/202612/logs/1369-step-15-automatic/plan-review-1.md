Verdict: CONCERNS
Failures: 7
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

## CRITICAL

- **Group 1 leaves `tools/cli-doc.test.ts` failing because adding `bkit tests replay` never updates `.bkit/core/.bkit/cli.md`.** Task 4 registers a new `replay` verb on `testsCommand` in `.bkit/core/engine/commands/workflow/tests.ts` without running `pnpm cli:sync` or updating `.bkit/core/.bkit/cli.md`, so Group 1's `bkit:gate:changed` (`vitest related` via `commands/registry.ts` → `tools/cli-doc.ts`) and Step 12 unit tests fail on stale CLI docs; add `.bkit/core/.bkit/cli.md` (`pnpm cli:sync`) to Task 4 (or Task 5) inside Group 1, add `.bkit/core/.bkit/cli.md` to `Documentation Updates`, and add `tools/cli-doc.test.ts` to `Verification Plan`. (plan edit)
  **Location:** `docs/plans/202612/logs/1369-step-15-automatic/plan-v1-draft.md:494-526`
  **Confidence:** proven
  **Evidence:** `.bkit/core/engine/commands/registry.ts:34` imports `testsCommand` from `./workflow/tests.js`, `.bkit/core/engine/tools/cli-doc.ts:14-16` renders `COMMANDS` into `.bkit/core/.bkit/cli.md`, and `.bkit/core/engine/tools/cli-doc.test.ts:13-16` asserts `expect(syncDoc(text)).toBe(text)`; `plan-v1-draft.md` contains zero mentions of `cli.md` or `cli:sync`.

- **Task 6 omits four mandatory 40-to-41 prompt-catalog and test updates that immediately fail Group 2's gate and integration suite.** Adding `.bkit/core/prompts/bkit-build-test-proof.md` as the 41st prompt requires adding its row to `.bkit/core/.bkit/prompts.md` `## Model Presets` (plus `Judges (12)` → `(13)` prose/header counts), `## Documentation Consultation Coverage`, and `## Build Phase`, and updating the hardcoded `toHaveLength(40)` assertions in `.bkit/core/engine/install/modules/claude.test.ts` and `.bkit/core/engine/commands/install/check.integration.test.ts`; add all four updates to Task 6's `UPDATE` / `DONE WHEN` and `Verification Plan`. (plan edit)
  **Location:** `docs/plans/202612/logs/1369-step-15-automatic/plan-v1-draft.md:556-573`
  **Confidence:** proven
  **Evidence:** `.bkit/core/engine/audits/workflows/model-presets-parity.test.ts:134` asserts `expect(agentTable.length - 1).toBe(openrouter.size)`, `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts:392` calls `coverageProblems(".bkit/core/.bkit/prompts.md", PROMPT_SOURCES)` over every `.bkit/core/prompts/*.md` file, `.bkit/core/engine/install/modules/claude.test.ts:200` asserts `expect(agentFiles).toHaveLength(40)`, and `.bkit/core/engine/commands/install/check.integration.test.ts:979,986` assert `expect(claudeAgents).toHaveLength(40)` and `expect(agyAgents).toHaveLength(40)`.

- **Task 6 and Task 7 leave `bkit-build-test-proof` verdict-header and `steps finish` contracts incompatible with existing workflow and prompt audits.** Registering `{ step: "build-test-proof", number: 15, ... }` alongside `build-summary` breaks `sharedStepNumbers()` in `workflow-shape.test.ts` unless updated and requires `--number=15` on `steps finish --step=build-test-proof` for `commentNumberProblems()`, while `bkit-build-test-proof.md` must specify whether its fenced template uses a `VOCABULARY`-member top-level `Verdict:` line (or omits a top-level `Verdict:` line and `--agent=` on `steps finish`) so it passes `prompt-notation.test.ts` and `verdict-vocabulary.test.ts`; update Task 6 and Task 7 (and align Task 5's parser) to state both contracts explicitly and update `sharedStepNumbers()` in Task 7. (plan edit)
  **Location:** `docs/plans/202612/logs/1369-step-15-automatic/plan-v1-draft.md:556-594`
  **Confidence:** proven
  **Evidence:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts:1316-1321` asserts an exact 4-item `sharedStepNumbers()` array without `["build-summary", "build-test-proof"]`, `workflow-shape.test.ts:1020-1028` requires `--number={row.number}` on every `steps finish` line except `build-decision`, `.bkit/core/engine/audits/workflows/prompt-notation.test.ts:34-58,242-251` rejects any fenced `Verdict:` token outside `VOCABULARY` (which excludes `REPLAY_PROVEN`, `HISTORY_EQUIVALENT`, and `OWNER_REQUIRED`), and `verdict-vocabulary.test.ts:294` requires any `steps finish --agent=` call to pair with a declared prompt `Verdict:` line.

- **Task 10 departs from active knowledge rows and owner ADR `word-ceiling-raise-needs-the-owners-yes-in-chat` by directing an unstaged subagent to run index-only `bkit:text:ceiling update`, `bkit:graph:refresh`, and sync-only `instructions:sync`.** Because `@bkit-build-plan-tasks` forbids `git add` / `git commit`, `pnpm bkit:text:ceiling update` ignores unstaged edits and untracked `bkit-build-test-proof.md` (and requires the owner's in-chat yes to exact post-edit counts unavailable at Gate 1 while `bkit:gate:changed` runs `agent-text-ceiling.test.ts` against disk at Group 2's gate), `pnpm bkit:graph:refresh` reads `git write-tree` and reverts `docs/capabilities.md` to `HEAD`, and `pnpm instructions:sync` never adds new `## Local Instructions` blocks for new prompts or Step 15 standing lines; revise Q1 and Task 10 to route the two-step exact-count word-ceiling raise through the orchestrator/owner after Tasks 6–7 are staged/committed (or explicitly specify how Group 2 passes `agent-text-ceiling.test.ts`), use the working-tree graphify sequence from `bkit-generate-graph-refresh-reads-index-not-worktree`, and hand-add the new `## Local Instructions` entries in `.bkit/instructions.md` plus verify `instructions-coverage.test.ts`. (plan edit)
  **Location:** `docs/plans/202612/logs/1369-step-15-automatic/plan-v1-draft.md:166-172,631-648`
  **Confidence:** proven
  **Evidence:** `related-decisions.md:26733-26758` (`word-ceiling-raise-needs-the-owners-yes-in-chat`), `docs/security.md` § Word ceiling update, `scripts/gate/bkit-text-ceiling.mjs:108-140` (`stagedLister` reads `git ls-files --cached`), `scripts/gate/bkit-gate-changed.mjs:33,115`, `.bkit/core/prompts/bkit-build-plan-tasks.md:27` (`No commits`), `related-knowledge.md:3770-3790` (`agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`), `related-knowledge.md:2770-2790` (`bkit-generate-graph-refresh-reads-index-not-worktree`, uncited in plan), and `related-knowledge.md:2622-2645` (`instructions-store-clause-text-and-local-entries-need-hand-edits`, uncited in plan).

- **Task 10, Task 8, and Task 9 place `TEST FIRST` tests after or outside the tasks that actually own the behaviour.** `scripts/harvest/bkit-harvest.mjs` does not define `MARK_ROWS` (it imports and re-exports `MARK_ROWS` from `time-split.ts`, edited in Task 2 / Group 1), `decisions.ts` is untouched across P-1 (`decisions pending` already skips non-assumed rows), and `run-facts.ts` `testsLockBlock` already counts all `test-span` rows regardless of `step` (Task 3 emits `tests-replay` spans); move the `MARK_ROWS` harvest assertion out of Task 10's `UPDATE` / `TEST FIRST` (keep `MARK_ROWS` tested where Task 2 changes `time-split.ts`), move the `red-replayed` → `decisions pending` check into Task 5's `test-proof.integration.test.ts` end-to-end flow, and verify `tests-replay` `test-span` emission in Task 3 so every Group 2 `TEST FIRST` test targets a behaviour that its own task changes. (plan edit)
  **Location:** `docs/plans/202612/logs/1369-step-15-automatic/plan-v1-draft.md:596-648`
  **Confidence:** proven
  **Evidence:** `scripts/harvest/bkit-harvest.mjs:168-182` imports `MARK_ROWS` directly from `.bkit/core/engine/commands/workflow/time-split.ts` (asserted in `scripts/harvest/bkit-harvest.test.mjs:3228-3230`), `.bkit/core/engine/commands/workflow/decisions.ts:2349` already filters `if (!it.assumed || it.deferred) continue;`, and `.bkit/core/engine/commands/workflow/run-facts.ts:138-174` (`testsLockBlock`) already aggregates every `r.type === "test-span"` row without filtering `r.step`.

- **Task 2 places the `bkit status row` refusal test in `ledgers/status.test.ts` instead of `commands/workflow/status.test.ts` and omits the `owners` hint map in `commands/workflow/status.ts`.** The `bkit status row` CLI check and its per-type owner verb hint live in `.bkit/core/engine/commands/workflow/status.ts` (tested in `commands/workflow/status.test.ts`), whereas `.bkit/core/engine/ledgers/status.test.ts` never invokes `bkit status row`; add `commands/workflow/status.ts` (`owners` entries pointing `test-replay-receipt` and `test-proof` to `` `tests replay` ``) to Task 2 and point Task 2's `TEST FIRST` test and `Derived Test Matrix` row to `.bkit/core/engine/commands/workflow/status.test.ts`. (plan edit)
  **Location:** `docs/plans/202612/logs/1369-step-15-automatic/plan-v1-draft.md:93,440-467`
  **Confidence:** proven
  **Evidence:** `.bkit/core/engine/commands/workflow/status.ts:1318-1331` checks `ENGINE_ROW_TYPES.has(type)` and maps each engine row type to its owning verb in `owners`, `.bkit/core/engine/commands/workflow/status.test.ts:1739-1850` hosts all `bkit status row` refusal tests, and `.bkit/core/engine/ledgers/status.test.ts:1-60` tests only pure ledger helpers.

- **Internal task references and `Derived Test Matrix` / `Verification Plan` counts contradict the runbook.** `Documentation Consultation` references non-existent `Task 11` for `pnpm bkit:graph:refresh` (actually Task 10) and wrong `Task 4` for updating `.bkit/core/.bkit/prompts.md` (actually Task 6), while `Derived Test Matrix` has 36 rows (34 unit/static + 2 integration, collapsing two `TEST FIRST` tests into one row each in Tasks 9 and 10) whereas `TEST FIRST` has 38 tests and `Verification Plan` claims "All 38 `Derived Test Matrix` unit/static cases"; fix both task references, align `Derived Test Matrix` 1-to-1 with every `TEST FIRST` test, and correct the unit/static count in `Verification Plan`. (plan edit)
  **Location:** `docs/plans/202612/logs/1369-step-15-automatic/plan-v1-draft.md:88-132,267-268,683`
  **Confidence:** proven
  **Evidence:** `plan-v1-draft.md` contains Tasks 1–10 only (`Task 11` does not exist; Task 6 edits `.bkit/core/.bkit/prompts.md`), `Derived Test Matrix` lines 90–132 hold 36 rows (34 Unit/Static, 2 Integration), the runbook `TEST FIRST` bullets total 38 (24 in Group 1, 14 in Group 2), and line 683 states "All 38 `Derived Test Matrix` unit/static cases".

## OPTIONAL

- **Import canonical untrusted-fence constants from `context.ts` in `test-proof.ts` and extend `untrusted-fence.test.ts` for Step 15.** Reusing `FENCE_INSTRUCTION_LINES`, `FENCE_OPEN`, and `FENCE_CLOSE` from `.bkit/core/engine/commands/workflow/context.ts` avoids duplicating literal fence text, and adding `build-unproven-evidence-` to `.bkit/core/engine/audits/workflows/untrusted-fence.test.ts` structurally guards Step 15's `Context:` untrusted notice.
  **Location:** `docs/plans/202612/logs/1369-step-15-automatic/plan-v1-draft.md:494-526,576-594`
  **Confidence:** proven
  **Evidence:** `.bkit/core/engine/commands/workflow/context.ts:96-106` exports `FENCE_INSTRUCTION_LINES`, `FENCE_OPEN`, and `FENCE_CLOSE`; `.bkit/core/engine/audits/workflows/untrusted-fence.test.ts:34-37,138-178` currently checks only `bkit-debug.md` and `related-issues.md`.

- **Update the shipped agent total (`40 in total`) in `.bkit/core/.bkit/pipeline.md` alongside Task 6's catalog edits.** Although no automated test asserts `.bkit/core/.bkit/pipeline.md`, updating "40 in total" to "41 in total" in Task 6 keeps shipped pipeline documentation consistent with `.bkit/core/.bkit/prompts.md`.
  **Location:** `docs/plans/202612/logs/1369-step-15-automatic/plan-v1-draft.md:556-573`
  **Confidence:** proven
  **Evidence:** `.bkit/core/.bkit/pipeline.md:26` states "fans out to specialised single-purpose subagents: 40 in total, counting the phases, the audit and the utilities."

- **Declare Task 3 explicitly in Task 9's `DEPENDS ON` list and keep `test-proof.integration.test.ts` fixtures lightweight against local load timeouts.** Task 9 consumes `tests-replay` `test-span` rows produced by Task 3 (currently only transitive via `5 → 4 → 3`), and keeping Task 4/5's real-git integration fixtures free of live package installs avoids `vitest.child-deadline.ts` `ETIMEDOUT` flakiness under parallel local load; note also that `plan-related-issues.md` reported `Search unavailable.`, so related-issue cross-checking covered only the issues already listed in `plan-input-1.md` (none blocking P-1).
  **Location:** `docs/plans/202612/logs/1369-step-15-automatic/plan-v1-draft.md:494-550,607-629`
  **Confidence:** likely
  **Evidence:** `plan-v1-draft.md:621` lists `DEPENDS ON: 2, 5`, `plan-related-issues.md:1` reads `Search unavailable.`, and `related-failures.md:1` records `workflow-command-tests-child-spawn-etimedout-under-load` affecting `tests-base.test.ts` under high load.

## OUT OF SCOPE

None.

## SUGGESTED SCOPE EXPANSION

- **`workflow-command-tests-child-spawn-etimedout-under-load`** — source: `docs/plans/202612/logs/1369-step-15-automatic/related-failures.md` (`docs/failures.jsonl`, `OPEN`, `LOW`); overlaps `.bkit/core/engine/commands/workflow/tests-base.test.ts` and child subprocess timeout behaviour under high local machine load (Tasks 3 and 4). Recommendation: keep separate — address `vitest.child-deadline.ts` scaling / load-gate waiting in its own bugfix while keeping P-1's new `tests-base.test.ts` and `test-proof.integration.test.ts` fixtures fast and offline.
