Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2 (Group 1: Tasks 1, 2, 3, 7; Group 2: Tasks 4, 5, 6, 8)

## Integration Gaps

0 integration gaps.

Cross-group integration seams verified across `dev...HEAD` (`ae6295328..49e70ea8c`):
- **Task 1 (`refresh --worktree`, `lower --worktree`) ↔ Task 2 (`bkit:generate`, `steps finish` `refreshGraph`):** `package.json`'s `bkit:generate` and `steps.ts`'s `refreshGraph` both invoke `pnpm bkit:graph:refresh --worktree`, which passes `--worktree` to `scripts/graphify/bkit-graphify.sh refresh` (`scriptCommand("bkit:graph:refresh")` → `["pnpm", "bkit:graph:refresh"]`). `bkit-graphify.sh refresh --worktree` snapshots disk edits via a scratch `GIT_INDEX_FILE` without mutating the real index and updates only `docs/capabilities.md` and `DETAILS.md`; `.bkit/templates/scripts/graphify/bkit-graphify.sh` carries the byte-identical `refresh --worktree` logic and usage text (differing only on repo-specific `MMD_MIN_WEIGHT` and `GRAPH_EMBED_DOCS`).
- **Task 2 (`steps.ts` `refreshGraph` on `build-plan-tests`) ↔ Task 5 (`steps.ts` `sourceTouched` planned `tests/fixtures/`):** `finish` runs `sourceTouched` (allowing current-group open-task `CREATE`/`UPDATE` `tests/fixtures/` paths alongside `TEST FIRST` files; exit 15 otherwise) and `testsTouched` (exit 11) before calling `refreshGraph`. When a tests step or takeover modifies any `GRAPH_INPUT` file, `refreshGraph` compares pre/post `treeSnapshot` hashes, skips absent Graphify or undeclared `bkit:graph:refresh`, refuses failures or writes outside `docs/capabilities.md` and `DETAILS.md` before commit, and lets `writeStepRow` commit planned tests, fixtures and refreshed graph docs together.
- **Task 3 (`scripts/gate/bkit-gate-changed.mjs`) ↔ Tasks 1, 4, 5, 6, 8 (code, prompts, catalog, instructions, docs):** `planChanged` / `runCli` schedule and run `slop` (`bkit:slop:delta`), `instructions` (dry-run `tools/instructions.ts`), `mirror` (`node_modules/.bin/bkit check`, present on disk), `graph` (`bkit:graph:check`, skipped with notice when Graphify is absent), and `tables` (`bkit-insert-ignore.mjs --check` on tracked Markdown outside `docs/plans/` and `docs/audits/`), alongside existing `touchesCeiling` coverage for prompt/workflow/rules/ceiling edits.
- **Task 4 (`context.ts` `documentationRows` / `plan-blocks.ts` `documentationUpdates`) ↔ Group 1 & Group 2 plan tables:** `documentationRows` parses `N–M` / `N-M` ranges, matches task-numbered rows on task numbers only (excluding closed/other-group rows even when an open task reads their doc), falls back to open-task file references only for unnumbered rows, and omits missing/unmatched subsections cleanly.
- **Tasks 5, 6, 8 (prompts, catalog, `.bkit/workflows.md`, `.bkit/templates.md`, `.bkit/instructions.md`, mirrors, ceiling):** Canonical prompt diffs against `dev` contain solely Task 5's `tests/fixtures/` clause (`bkit-build-plan-tests.md`) and Task 6's Threat-model Notes rule (`bkit-build-plan-verify.md`); all cut wording is restored word for word, instruction registration is clean, host mirrors match canonical sources with `dev`'s model pins intact across all hosts, and compiled `dist/` matches HEAD.

## Previously Attempted

None (holistic attempt 1). Prior group verifications:
- Group 1: `build-plan-verify-1-1.md` (CONCERNS, 1 gap on Task 1 test assertion) → `build-plan-gaps-remediate-1-1-log.md` (FAIL, blocked on locked planned test) → `build-decision-1-2.md` (Task 7 takeover) → `build-plan-verify-1-2.md` (PASS, Tasks 1, 2, 3, 7).
- Group 2: `build-plan-verify-2-1.md` (FAIL, 3 gaps: 2 Task 4 `documentationRows` bugs, 1 Task 6 offsetting-cuts gap) → `build-plan-gaps-remediate-2-1-log.md` (PASS, fixed 2 Task 4 gaps) → `build-plan-verify-2-2.md` (FAIL, 1 Task 6 gap) → `build-decision-1-3.md` (owner chose B, Task 8 restore) → `build-plan-verify-2-3.md` (PASS, Tasks 4, 5, 6, 8).

## Notes

- **All 8 tasks satisfied:**
  - **Task 1 & Task 7:** `refresh --worktree` (both graph scripts) and `lower --worktree` (`bkit-text-ceiling.mjs`) read unstaged disk edits while preserving staged defaults, growth refusal and two-file graph output limits; `docs/testing.md` and both `templates.md` copies document the worktree modes; Task 7 fixed the trailing-newline assertion in `agent-text-ceiling.test.ts` with no source change.
  - **Task 2:** `bkit:generate` formats before `bkit upgrade`, continues upgrade and render snapshot updates after `instructions:sync` findings while returning non-zero, uses `refresh --worktree` when Graphify is present and skips with a notice when absent, and preserves `LOCAL_STACK_LOCK_WAIT_S`. `steps finish` refuses failed, timed-out (30 min, SIGKILL) or malformed-package generation (both HEAD workflow shapes) before commit with `steps-finish-generate/<step>` friction, keeps the bkit-repo exit-13 set-aside restoration path, reconciles all 6 matrix cases in `steps.test.ts`, and refreshes the graph on affected normal/takeover test steps. Four scoped `docs/deferrals.jsonl` rows and `build-takeover-tests-leave-capability-graph-stale` in `docs/failures.jsonl` are `CLOSED`; `steps-finish-bkit-generate-exit-1-flaky` stays `TRIAGED` with its evidence assessment in `build-plan-tasks-1-log.md`. The scratch-consumer dogfood check comes from `build-plan-tasks-1-log.md` and was not re-run (verifier does not build/install).
  - **Task 3:** `bkit-gate-changed.mjs` schedules and runs `slop`, `instructions`, `mirror`, `graph` (with absent-Graphify skip notice) and `tables`, propagating failures and avoiding unrelated stages; `docs/testing.md` § Changed files is updated.
  - **Task 4:** `documentationUpdates` (`plan-blocks.ts`) and `documentationRows` (`context.ts`) include matching open-task and unnumbered referenced-doc rows, expand task ranges, exclude closed/other-group rows and omit missing/unmatched subsections.
  - **Task 5:** `sourceTouched` in `steps.ts` permits exact current-group open-task `CREATE`/`UPDATE` `tests/fixtures/` paths while keeping exit 15 for unlisted, closed-task, other-group and source edits; prompt, catalog, both `workflows.md` copies and mirrors match canonical sources.
  - **Task 6 & Task 8:** `.bkit/core/prompts/bkit-build-plan-verify.md` carries only Task 6's Notes rule line and `.bkit/core/prompts/bkit-build-plan-tests.md` carries only Task 5's `tests/fixtures/` clause relative to `dev`; restored wording and Notes rule are pinned in `workflow-shape.test.ts`; no bypass examples or guard changes.
- **Mandatory checks (`Derived Test Matrix`, `Documentation Updates`, `docs/observability.md`):** All 29 `Derived Test Matrix` rows map to task `DONE WHEN` / `TEST FIRST` (or Task 2's 6 reconciled existing refusal/recovery cases) and exist in the codebase. All 13 `Documentation Updates` rows are done (plus `docs/deployments.md` and `.bkit/cli.md` / `.bkit/core/.bkit/cli.md` kept current). New failure paths log via existing `ctx.log` / `ctx.emit` stderr diagnostics and the existing `steps-finish-generate/<step>` friction key per `docs/observability.md`.
- **`scripts/gate/bkit-text-ceiling.json`:** Checked via `git diff dev...HEAD -- scripts/gate/bkit-text-ceiling.json`. `prompts` changed from `86571` to `86626` with updated `reason` (`"Group 2 prompt updates for #1197 (test-first and plan-verify)"`, owner-approved Q185 A at `975cc47cb`) — owner's raise, no gap.
- **`.bkit/version` advisory note (no gap):** `node dist/cli.js check` exits 0 (`0 write(s) would occur`) and `version-hashes.test.ts` passes (1/1). Because `.bkit/prompts.md` is `format: "markered-text"` (retaining consumer `## Model Overrides` below `<!-- bkit:end -->`) and `36c7b4ee0` merged `.bkit/prompts.md` cleanly before `7b2a1650a` ran `bkit upgrade`, its `canonicalHashes` entry stayed at `ae6295328`'s value (`1a75d5ed...`) while its managed block matches `.bkit/core/.bkit/prompts.md` identically. All 10 prompt mirrors, `.bkit/templates.md`, `.bkit/workflows.md` and `.bkit/cli.md` hashes match disk.
- **Test-first audits (`build-tests-green-1-2.md`, `build-tests-green-2-3.md`):** Both `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, no `Updated tests`.
  - *Taken over:* Task 7 took over Task 1's `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `"lower --worktree updates ceilings from unstaged prompt edits without git add"` (changed `words(5).trim()` to `words(5)`, matching Task 7's `DONE WHEN` and matrix row).
  - *Unproven (for owner at end of build):* Task 1 `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `"lower --worktree updates ceilings from unstaged prompt edits without git add"` (`vacuous` at group 1 red).
  - *Already landed:* Task 2 `.bkit/core/engine/audits/repo/package-json.test.ts` `"generate retains lock settings and skips missing Graphify with a notice"` (reason: `bkit:generate` already preserved `LOCAL_STACK_LOCK_WAIT_S` and skipped absent Graphify with a notice); Task 4 `.bkit/core/engine/commands/workflow/context.test.ts` `"briefText omits missing or unmatched Documentation Updates"` (reason: old brief emitted no Documentation Updates subsection).
- **Decision records checked (`bkit decisions answers`):** `build-decision-1-1.md` (owner accepted Q1 Plan review, `assumed: false`), `build-decision-1-2.md` (worker applied B on Q1 Task 1 → `fixTask: 7`, `assumed: false`), `build-decision-1-3.md` (owner chose B on Q2 Task 6 → `fixTask: 8`, `assumed: false`). None accepts an unresolved gap.
- **Checks run in this worktree at `49e70ea8c`:**
  - *Unit (`pnpm vitest run` — named files):* `agent-text-ceiling.test.ts`, `package-json.test.ts`, `context.test.ts`, `workflow-shape.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts` — 6 files, 812/812 passed; `version-hashes.test.ts` (1/1) and `steps.test.ts` (324/324) — 2 files, 325/325 passed (1,137/1,137 Vitest tests passed).
  - *Shell integration (`npx bats`):* `tests/shell/bkit-graphify-refresh.bats` — 6/6 passed.
  - *Node unit/subprocess (`node --test`):* `scripts/gate/bkit-gate-changed.test.mjs` — 20/21 passed on first run (all 3 Task 3 `TEST FIRST` cases passed; 1 pre-existing case `lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures` failed with exit 75 after waiting 60s on the machine `tests` lock held by parallel worktrees `1314-count-plan-fix` and `1211-unattended-runs-wait`); re-run of that case with `LOCAL_STACK_LOCK_WAIT_S=180` passed 1/1 (21.8s).
  - *Static / mirror / dist / graph / markdown checks:* `node dist/cli.js check` exit 0 (0 writes); `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exit 0 (no drift); `pnpm bkit:text:ceiling check` exit 0 (`rules 5844, prompts 86626, workflows 58512`); `pnpm bkit:check:dist --ref=HEAD` exit 0; `bash scripts/graphify/bkit-graphify.sh check-at HEAD` exit 0 (`docs/capabilities.md matches a rebuild at 49e70ea8c`); `node scripts/prettier/bkit-insert-ignore.mjs --check` across 9 changed tracked Markdown files exit 0 (0/9 need formatting).

## Identified Gaps Log

None
