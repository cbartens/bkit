Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

5 of 5 (Group 1: Tasks 1, 2, 3, 4, 9; Group 2: Tasks 5, 6, 7, 8; Group 3: Tasks 10, 11, 12, 13, 14; Group 4: Tasks 15, 16, 17, 18, 19; Group 5: Tasks 20, 21)

## Integration Gaps

1 integration gap found across Groups 1–5:

1. **Stale capability register after Group 5 Task 20 (`hosts.ts` ↔ `docs/capabilities.md`, Group 5 Task 20 ↔ Group 2 Task 8):**
   - Group 5 execution commit `c74575024` added `assertSafeFrontmatterValue` in `.bkit/core/engine/render/hosts.ts` to close Challenge Round 1 Task 20, increasing the graph symbol counts (`n_bkit_core_engine_render_hosts`: `34 symbols · 1 files` → `35 symbols · 1 files`; `n_bkit_core_engine_render`: `83 symbols · 4 files` → `84 symbols · 4 files`).
   - Because `bkit:generate` runs `pnpm bkit:graph:refresh` against the staged git index rather than the unstaged worktree (`bkit-generate-graph-refresh-reads-index-not-worktree`) and Task 8's worktree graph refresh (`bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register`) was not re-run after editing `hosts.ts`, `docs/capabilities.md` (and `DETAILS.md` if affected) was not updated in `c74575024`.
   - `pnpm bkit:graph:check` exits `1` reporting `DRIFT: docs/capabilities.md is not what this tree produces` at `7d7ddbf66`, which also blocks `.husky/pre-push` and CI (`bash scripts/graphify/bkit-graphify.sh check-at HEAD`).
   - Fix (`Fixable: true`): run `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` (updating `docs/capabilities.md` and `DETAILS.md` as needed).

## Previously Attempted

- Group 1: `build-plan-verify-1-1.md` (`CONCERNS`, 1 fixable gap on Task 4's self-contradictory `decisions.test.ts:5802` assertion) → `build-plan-gaps-remediate-1-1-log.md` (`FAIL`, `BLOCKED`) → `build-decision-1-2.md` (`Fix now`, `fixTask: 9`) → `build-plan-verify-1-2.md` (`PASS`, `Tasks: 4, 9`).
- Group 2: `build-plan-verify-2-1.md` (`CONCERNS`, 3 fixable gaps on Task 5 `CHALLENGE_FLAGS` `first-round` and Task 7 `docs/data-schema.md` / `docs/observability.md` inaccuracies) → `build-plan-gaps-remediate-2-1-log.md` (`PASS`, `Fixed: 3`) → `build-plan-verify-2-2.md` (`PASS`, `Tasks: 5, 6, 7, 8`).
- Holistic attempt 1: `build-plan-verify-holistic-1-1.md` (`CONCERNS`, `Failures: 2`, `Fixable: true`, `Tasks: 1–9`) + `build-holistic-gate-1-1.md` (`FAIL`, 5 failures in `debug-ci-evidence.integration.test.ts`) → `build-plan-gaps-remediate-holistic-1-1-log.md` (`PASS`, `Fixed: 3`, commit `fd30d5b1d`).
- Holistic attempt 2: `build-plan-verify-holistic-1-2.md` (`CONCERNS`, `Failures: 1`, `Fixable: true`, `Tasks: 1–9` — stale `docs/capabilities.md`) + `build-holistic-gate-1-2.md` (`PASS`) → `build-plan-gaps-remediate-holistic-1-2-log.md` (`PASS`, `Fixed: 1`, commit `3f2b7e38d`).
- Holistic attempt 3: `build-plan-verify-holistic-1-3.md` (`PASS`, `Failures: 0`, `Tasks: 1–9`) + `build-holistic-gate-1-3.md` (`PASS`) → Challenge Round 1 (`build-challenge-1.md`, `build-challenge-2.md`) produced Groups 3–5 (Tasks 10–21).
- Group 3: `build-plan-verify-3-1.md` (`PASS`, `Tasks: 10, 11, 12, 13, 14`).
- Group 4: `build-plan-verify-4-1.md` (`PASS`, `Tasks: 15, 16, 17, 18, 19`).
- Group 5: `build-plan-verify-5-1.md` (`PASS`, `Tasks: 20, 21`).

## Notes

- **All 21 tasks (Tasks 1–21 across Groups 1–5) satisfy their individual `DONE WHEN` criteria, with clean cross-group runtime integration across code, workflows, snapshots, and rendered host mirrors:**
  - **Groups 1–2 (Tasks 1–9):** Previously verified in `build-plan-verify-holistic-1-3.md` and re-verified at `7d7ddbf66`; all 10 rendered raised twin agent files (`bkit-build-plan-gaps-remediate-raised`, `bkit-debug-failure-diagnose-raised`) across `.claude/agents/`, `.codex/agents/`, `.cursor/agents/`, `.opencode/agents/`, and `.agents/plugins/bkit/agents/` match `.bkit/core/.bkit/prompts.md` pins (including Google `gemini-4-neon` `medium` → `high` step-up), and `node dist/cli.js check` reports `0 write(s) would occur.`.
  - **Group 3 (Tasks 10–14):** `steps.ts` wraps `parseRaisedSubagents` errors as `CommandError(EXIT.NO, ...)` and validates `rowTier`/`rowTrend`/host pins before `bkit:generate`, `--post`, and `finalizeCompactionAdvice`; `counters.ts` `loopTier` keeps zero-prior-fix rounds at `rowTrend: null` / `tier: "normal"`, slices `repeatTests` rows after `lastCleanRound` when `sinceClean` is true, and honours `gateStep` (with `counters progress --loop` defaulting `gate` to `loop.gate` at `counters.ts:1609`); `models.ts` `extendLookupsWithRaised` resolves direct non-Claude raised `## Model Overrides` before effort resolution, clamping, and same-model step-up; `bkit-debug.md` § Loop Question clears `LOOP_RECOMMENDED` alongside `LOOP_ROUTINE` before checking `decisions counts` exit status and restricts `LOOP_ASK = false` auto-continue to `LOOP_POINT = fix` and `LOOP_LIMIT ≠ true` (synced to `.bkit/instructions.md`, `bkit-debug.none.txt`, and all 5 host mirrors).
  - **Group 4 (Tasks 15–19):** `decisions.ts` `debugLoopQuestion` words `Q1 — Fix` positively (`Try again at the raised tier?`) when `raised` is true while keeping `"Stop here instead of trying again?"` for `Stop` recommendations; `challenge.ts` `recordChallengeMerge` guards on `!fs.existsSync(statusFile)`; `steps.ts` clears `rowTier`/`rowTrend` unconditionally on non-challenge groups (`challengeRound === null`) and clears `rowTrend` on Challenge round 1 (`challengeRound === 1`), and enforces `containedPlanInput(ctx.cwd, ...)` on `--plan` at `finish()` entry and on the `runPlanPath(file)` fallback; `models.ts` `parseModelOverrides` splits on `\r?\n`, stops at ATX headings before a table, and validates `model` against `MODEL_OVERRIDE_ID_RE`, while `hosts.ts` `tomlString` escapes `\r` and `parseFrontmatter` preserves bare `\r`.
  - **Group 5 (Tasks 20–21):** `models.ts` `parseRaisedSubagents` validates `spec.raised` against `/^bkit-[a-z0-9-]+$/` and rejects collisions with `§ Models` / `Effort` entries; `hosts.ts` `rewritePromptFrontmatter` rejects C0/DEL/C1 control chars and U+2028/U+2029 and uses callback replacers; `bkit-debug.md` § Loop Question lines 157 and 166 match Task 21 (landed by Task 14).
- **Review coverage:** `tmp/bkit-diff-1192-feature-fix-loops.md` has `partial diff coverage` (`85f2380219c10d9ded79a5ae5c309ff8348e9178..HEAD`, 11086 diff lines across 95 files); inspected the full git diff of all Groups 3–5 source files (`3f2b7e38d..HEAD`), `scripts/gate/bkit-text-ceiling.json` across `85f2380219c10d9ded79a5ae5c309ff8348e9178..HEAD`, `counters.ts`, `steps.ts`, `decisions.ts`, `bkit-debug.md`, all 10 rendered raised twin agent headers, all plan task/remediation/verify logs across Groups 1–5, and both decision records.
- **Verification commands run (read-only) at `7d7ddbf66`:**
  - `node dist/cli.js help` — exit 0 (zero ESM TDZ import cycles).
  - `node dist/cli.js check` — exit 0 (`0 write(s) would occur.`).
  - `pnpm bkit:check:dist` — exit 0 (`dist/` matches `.bkit/core/engine/`).
  - `pnpm bkit:text:ceiling check` — exit 0 (`ok — rules 5844, prompts 86744, workflows 57815`).
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` — exit 0 (0-byte output; sync clean).
  - `pnpm bkit:graph:check` — **exit 1** (`DRIFT: docs/capabilities.md is not what this tree produces` at `7d7ddbf66`; logged as Integration Gap 1 above).
  - Engine unit tests (`vitest run` on `models.test.ts`, `hosts.test.ts`, `trackers.test.ts`, `claude.test.ts`, `status.test.ts`, `counters.test.ts`, `steps.test.ts`, `decisions.test.ts`, `loops.test.ts`, `challenge.test.ts`) — 10/10 files, 1222/1222 tests passed.
  - Workflow and repo audit unit tests (`vitest run` on `cli-doc.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `models-table-parity.test.ts`, `verdict-vocabulary.test.ts`, `counter-prose-audit.test.ts`, `owner-wait-rows.test.ts`, `question-option-format.test.ts`, `workflow-shape.test.ts`, `shipped-docs-refs.test.ts`, `agent-wording.test.ts`, `agent-text-ceiling.test.ts`) — 13/13 files, 1291/1291 tests passed.
  - Affected integration tests (`vitest run` on `progress.integration.test.ts`, `debug-ci-evidence.integration.test.ts`, `index.integration.test.ts`, `check.integration.test.ts`) — 4/4 files, 309/309 tests passed.
- **Decision records checked (`node dist/cli.js decisions answers`):**
  - `build-decision-1-1.md`: Q1 Plan review accepted by `owner` (`assumed: false`).
  - `build-decision-1-2.md`: Q1 Task 4 `Fix now` applied by `worker` (`assumed: false`, `fixTask: 9`).
- **Carried test-first audit notes across Groups 1–5:**
  - **Already landed:** Group 1 Task 3 `.bkit/core/engine/ledgers/status.test.ts` `fold handles mixed historical and new step-done rows with trend, tier, model, and effort`; Group 2 Task 5 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build takes a further test round without asking unless the trend is stuck or worse`; Group 5 Task 21 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `debug.fix Loop Question clears LOOP_RECOMMENDED before error fallback and restricts auto-continue to non-limit fix rounds` (landed by Group 3 Task 14).
  - **Taken over:** Group 1 Task 9 `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop` (from Task 4).
  - **Unproven:** Group 1 Task 4 `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop` (owner answers once at end of build; no gap).
- **Text ceiling (`git diff 85f2380219c10d9ded79a5ae5c309ff8348e9178..HEAD -- ':(glob)**/bkit-text-ceiling.json'`):** `workflows` raised `57629 → 57815` with updated `reason` (`1192: Challenge Round 1 Task 14 fail-closed LOOP_RECOMMENDED guard in bkit-debug.md (+10)`, owner-approved Q229 A, commit `49caa47ed`); no gap.

## Identified Gaps Log

INTEGRATION: Group 5 Task 20 (.bkit/core/engine/render/hosts.ts added assertSafeFrontmatterValue in c74575024) and Group 2 Task 8 (docs/capabilities.md capability register) are out of sync: pnpm bkit:graph:check exits 1 with DRIFT on docs/capabilities.md at 7d7ddbf66 (n_bkit_core_engine_render 83 -> 84 symbols, n_bkit_core_engine_render_hosts 34 -> 35 symbols), which blocks pre-push and CI (bash scripts/graphify/bkit-graphify.sh check-at HEAD); rebuild the worktree graph via bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check (updating docs/capabilities.md and DETAILS.md as needed) — Fixable: true
