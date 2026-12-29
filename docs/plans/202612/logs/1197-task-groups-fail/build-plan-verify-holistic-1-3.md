Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

8 of 8 (Group 1: Tasks 1, 2, 3, 7; Group 2: Tasks 4, 5, 6, 8; Group 3: Tasks 9, 10, 11, 12, 13; Group 4: Task 20; Group 5: Tasks 14, 15, 16, 17, 18; Group 6: Task 21; Group 7: Task 19; Group 8: Tasks 22, 23, 24)

## Integration Gaps

0 integration gaps.

Cross-group integration seams verified across `dev...HEAD` (`tmp/bkit-diff-1197-task-groups-fail.md`, HEAD `43f2c48d7`):
- **Tasks 1, 17, 22 (`bkit-graphify.sh` + template) ↔ Tasks 2, 9, 20 (`package.json` `bkit:generate`) ↔ Tasks 2, 10, 21 (`steps.ts` `refreshGraph` / `restoreGraphOutputs`):** Both `scripts/graphify/bkit-graphify.sh` and `.bkit/templates/scripts/graphify/bkit-graphify.sh` are byte-identical outside repo-specific `MMD_MIN_WEIGHT` and `GRAPH_EMBED_DOCS`, sharing `refresh --worktree` with `git ls-files -u` unmerged-index refusal before snapshotting (`[graph] the index has unmerged paths — resolve them first`, exit 1, graph docs untouched) and safe `set -euo pipefail` scratch-index cleanup. `package.json:67` runs `cli:sync` and formats `.bkit/core` before `pnpm build` and `bkit upgrade` (`docs/deployments.md:622` aligned), continues render updates after `instructions:sync` findings while returning non-zero, and invokes `bkit:graph:refresh --worktree` when Graphify is available. `steps.ts` `refreshGraph` snapshots `docs/capabilities.md` and `DETAILS.md` before running `bkit:graph:refresh --worktree` and rolls them back via `restoreGraphOutputs` on refresh failure, stray output, or subsequent commit/hook failure.
- **Tasks 1, 7, 12, 18 (`bkit-text-ceiling.mjs` `lower --worktree`):** `load()` runs `requireNoUnmergedText(root, rejectUnmerged)` inside a git work tree before disk word counting or `settleConflict`, refusing with exit 1 (`still unmerged`) and an unchanged record whether or not `bkit-text-ceiling.json` itself is conflicted, consistent with Task 22's unmerged-index refusal in `bkit-graphify.sh`.
- **Tasks 2, 11, 19 (`steps.ts` `packageParseProblem` + `finish`):** Rejects deleted, unreadable, invalid-JSON, and non-object JSON (`null`, arrays, primitives) left in `package.json` after `bkit:generate` for both HEAD workflow shapes, restoring `bytesBefore`, logging `steps-finish-generate/<step>` friction, and exiting 1 without committing while preserving the bkit-repo exit-13 set-aside path.
- **Tasks 2, 5 (`steps.ts` `sourceTouched` + `refreshGraph` on `build-plan-tests`):** Enforces `sourceTouched` (accepting exact current-group open-task `CREATE`/`UPDATE` `tests/fixtures/` files alongside planned `TEST FIRST` files; exit 15 otherwise) and `testsTouched` (exit 11) before running `refreshGraph`, rolling back `GRAPH_OUTPUTS` on refusal or post-refresh commit/hook failure.
- **Tasks 3, 13, 14, 23, 24 (`scripts/gate/bkit-gate-changed.mjs` + `docs/testing.md:730`) ↔ Tasks 1–8 (`package.json`, `.bkit/core/**`, installed mirrors, `scripts/harvest/*`, `scripts/graphify/bkit-graph-*-rules.json`, graph docs):** `isMirrorFile` covers every installed mirror checked by `bkit check` (`docs/templates/`, top-level `.bkit/*` including `.bkit/version` while excluding `*.jsonl` ledgers and `.bkit/stats.md`, root `AGENTS.md`/`CLAUDE.md`/`GEMINI.md`, and host mirror directories); `isInstructionsFile` matches `.bkit/core/engine/tools/instructions.ts`'s `loadCorpus` 1-to-1 (agent sources plus `.agents/rules.md` and `docs/templates/bkit-audit-*.md`); `isGraphInput` covers `.bkit/core/engine/**/*.ts`, `scripts/harvest/*.{mjs,js,ts}`, `scripts/graphify/bkit-graph-*-rules.json`, `docs/capabilities.md`, and `DETAILS.md`, matching `docs/testing.md:730`; `readTableRoots` scopes `tableFiles` to `package.json`'s `format:tables:check` targets, omitting host mirrors and templates outside it.
- **Tasks 4, 15, 16 (`context.ts` `documentationRows` / `planEntries` ↔ `plan-blocks.ts` `documentationUpdates`):** Parses Oxford-comma and mixed range/list task lists (`Tasks 1, 2, and 3`, `Tasks 1–2, and 5`), restricts file-reference fallback to unnumbered rows, and budgets `Documentation Updates` after `Reuse Inventory` and `Architecture` under `BRIEF_WORK_WARN_BYTES` (`8192`).
- **Tasks 5, 6, 8 (prompts, catalog, `.bkit/workflows.md`, `.bkit/templates.md`, `.bkit/instructions.md`, mirrors, ceiling):** `git diff dev...HEAD` on canonical prompts contains solely Task 5's `tests/fixtures/` allowance (`.bkit/core/prompts/bkit-build-plan-tests.md`) and Task 6's Threat-model Notes rule (`.bkit/core/prompts/bkit-build-plan-verify.md`); mirrors, `instructions.md`, `dist/`, graph outputs, and `bkit:text:ceiling check` are all in sync.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: `PASS`, Tasks 1–8 (2 of 2 groups before challenge round 1 added Groups 3–7). `build-plan-gaps-remediate-holistic-1-1-log.md` remediated a stale gitignored `docs/graphify-out/` cache on holistic gate attempt 1 and recorded gotcha `bkit-graph-check-stale-graphify-out-cache-after-merge`.
- `build-plan-verify-holistic-1-2.md`: `PASS`, Tasks 1–21 (7 of 7 groups before challenge round 2 added Group 8).
- Group verifications: Group 1 (`1-1` CONCERNS → Task 7 takeover → `1-2` PASS); Group 2 (`2-1`/`2-2` FAIL → Task 8 restore → `2-3` PASS); Group 3 (`3-1` CONCERNS on Task 9 `findLastIndex` typecheck → Task 20 takeover); Group 4 (`4-1` PASS, Task 20); Group 5 (`5-1` PASS, Tasks 14–18; group gate hit Task 2/Task 10 rollback contradiction → Task 21 takeover); Group 6 (`6-1` PASS, Task 21); Group 7 (`7-1` PASS, Task 19); Group 8 (`8-1` PASS, Tasks 22–24).

## Notes

- **All 24 tasks satisfied:**
  - **Tasks 1–21:** Unchanged since `build-plan-verify-holistic-1-2.md` (`a3534507f`) except for the additive Group 8 hardenings in `scripts/graphify/bkit-graphify.sh`, `.bkit/templates/scripts/graphify/bkit-graphify.sh`, `scripts/gate/bkit-gate-changed.mjs`, `docs/testing.md`, and their two test suites (plus 6 round-2 `build-challenge` `low-severity`/`out-of-goal` deferrals in `docs/deferrals.jsonl`). All earlier task contracts, closures in `docs/deferrals.jsonl` and `docs/failures.jsonl` (with `steps-finish-bkit-generate-exit-1-flaky` remaining `TRIAGED`), scratch-consumer evidence from `build-plan-tasks-1-log.md`, and canonical prompt/mirror/dist parity still hold.
  - **Task 22:** Both `scripts/graphify/bkit-graphify.sh:469-472` and `.bkit/templates/scripts/graphify/bkit-graphify.sh:468-471` check `git ls-files -u` before snapshotting in `refresh --worktree`, printing `[graph] the index has unmerged paths — resolve them first` to stderr, exiting 1, and leaving `docs/capabilities.md` and `DETAILS.md` untouched.
  - **Task 23:** `scripts/gate/bkit-gate-changed.mjs:103-123,290-291` schedules `bkitCheck` for `docs/templates/`, top-level installed `.bkit/*` mirrors including `.bkit/version` (excluding `*.jsonl` ledgers and `.bkit/stats.md`), and root managed entry files (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`), and schedules `instructions` for `docs/templates/bkit-audit-*.md` and `.agents/rules.md` (matching `.bkit/core/engine/tools/instructions.ts` `loadCorpus`), while keeping unrelated files `false`.
  - **Task 24:** `scripts/gate/bkit-gate-changed.mjs:124-131,292` schedules `graphCheck` for `.bkit/core/engine/**/*.ts`, `scripts/harvest/*.{mjs,js,ts}`, `scripts/graphify/bkit-graph-*-rules.json`, `docs/capabilities.md`, and `DETAILS.md`, matching `docs/testing.md:730`, while unrelated files stay `false`.
- **Mandatory checks (`Derived Test Matrix`, `Documentation Updates`, `docs/observability.md`):** All 39 `TEST FIRST` test names across Tasks 1–24 exist in their target test files (0 missing), and every `Derived Test Matrix` row maps to those tests or Task 2's 6 reconciled existing refusal/recovery cases. All 13 `Documentation Updates` rows are done (plus `docs/deployments.md`, `docs/testing.md:730`, and `.bkit/cli.md` / `.bkit/core/.bkit/cli.md`). Failure paths log via existing `ctx.log` / `ctx.emit` diagnostics and `steps-finish-generate/<step>` friction per `docs/observability.md`.
- **`scripts/gate/bkit-text-ceiling.json`:** `git diff dev...HEAD -- ':(glob)**/bkit-text-ceiling.json'` shows only `prompts` raised `86571 -> 86626` with updated `reason` (`"Group 2 prompt updates for #1197 (test-first and plan-verify)"`) — owner's raise, no gap.
- **Test-first audits (`build-tests-green-1-2.md`, `2-3.md`, `3-1.md`, `4-1.md`, `5-1.md`, `6-1.md`, `7-1.md`, `8-1.md`):** All `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, no `Updated tests`.
  - *Taken over:* Task 7 ← Task 1 `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `"lower --worktree updates ceilings from unstaged prompt edits without git add"`; Task 20 ← Task 9 `.bkit/core/engine/audits/repo/package-json.test.ts` `"bkit:generate runs build after prettier formats .bkit/core so dist stays fresh for bkit:check:dist"`; Task 18 ← Task 12 `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `"lower --worktree refuses before counting while a prompt file is unmerged"`; Task 21 ← Task 2 `.bkit/core/engine/commands/workflow/steps.test.ts` `"steps finish refuses a third output from a successful graph refresh"`. Each takeover matches its task's `DONE WHEN` and `Derived Test Matrix` row with no loosened expectations.
  - *Unproven (for owner at end of build):* Task 1 `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `"lower --worktree updates ceilings from unstaged prompt edits without git add"` (`vacuous` at group 1 red in `build-tests-green-1-2.md`).
  - *Already landed:* Task 2 `.bkit/core/engine/audits/repo/package-json.test.ts` `"generate retains lock settings and skips missing Graphify with a notice"`; Task 4 `.bkit/core/engine/commands/workflow/context.test.ts` `"briefText omits missing or unmatched Documentation Updates"`; Task 19 `.bkit/core/engine/commands/workflow/steps.test.ts` `"steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes"` (already satisfied by Group 3 Task 11).
- **Decision records (`build-decision-1-1.md` through `1-7.md`):** All `DECIDED`, `assumed: false`; none accepts an unresolved gap (`1-1` owner plan review; `1-2` Task 7; `1-3` owner Task 8; `1-4` holistic retry; `1-5` Task 20; `1-6` retry; `1-7` manager Task 21).
- **Targeted checks run in this worktree at `43f2c48d7` (Group 8 + cross-group parity):**
  - *Shell integration (`pnpm exec bats`):* `tests/shell/bkit-graphify-refresh.bats` — 8/8 passed.
  - *Node unit/subprocess (`node --test`):* `scripts/gate/bkit-gate-changed.test.mjs` — 25/25 passed.
  - *Cross-group parity / static checks:* `node dist/cli.js check` exit 0 (`0 write(s) would occur`); `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exit 0; `pnpm bkit:text:ceiling check` exit 0 (`rules 5844, prompts 86626, workflows 58512`); `pnpm bkit:check:dist --ref=HEAD` exit 0; `bash scripts/graphify/bkit-graphify.sh check-at HEAD` exit 0 (`docs/capabilities.md matches a rebuild at 43f2c48d7`); `node scripts/prettier/bkit-insert-ignore.mjs --check docs/testing.md` exit 0 (`0/1 files need formatting`).

## Identified Gaps Log

None
