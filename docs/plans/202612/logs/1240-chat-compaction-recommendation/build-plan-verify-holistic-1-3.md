Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 / 4 (Group 1: Tasks 1, 2, 3, 7; Group 2: Tasks 4, 5, 6; Group 3: Tasks 8, 9, 10, 11, 12; Group 4: Task 13)

## Integration Gaps

0 — All cross-group components, contracts, and shared state integrate cleanly across all 4 groups at `HEAD` (`c786a04d7`):

- **Shared live/close token parsing (`shared/chats.ts` ↔ `run-facts.ts`, Groups 1, 2, 3):** `parseAntigravityPlannerTokens` and `parseOpencodeMessageTokens` in `.bkit/core/engine/shared/chats.ts` back both the live readers (`readAntigravityContextSize`, `readOpencodeContextSize`, with Task 11's `try/catch` returning `{ ok: false, reason: "unparseable" }` on SQLite schema drift/corruption) and the close-time readers (`agyTranscriptRecords`, `agyRecords` with Task 10's `tokens: null` on absent/invalid protobuf input tokens, `opencodeRecords` → `callsInRun` in `.bkit/core/engine/commands/workflow/run-facts.ts` skipping `tokens: null` and `tokens.input === null` on `antigravity`/`opencode`). Live and close math match (`input + cacheRead`) and never mask missing token fields as `peak: 0`.
- **Acyclic leaf architecture & timestamp/root alignment (`compaction-advice.ts` ↔ `steps.ts`, `run-facts.ts`, `ledgers/status.ts`, Groups 1, 2, 3):** `.bkit/core/engine/commands/workflow/compaction-advice.ts` has zero workflow-command imports (registered in `HELPER_SOURCES` in `.bkit/core/engine/commands/conventions.test.ts`), sitting cleanly below `steps.ts` and `run-facts.ts` with zero ESM TDZ cycles (`node dist/cli.js help` exits 0). Task 8 aligned `buildAdviceRow` with `statusTimestamp()` (whole-second UTC `Z`) so `runStatusRows` (`e.at >= startAt`) preserves same-second `compaction-advice` rows across `steps finish` and `workflows close`. Task 12 aligned `steps finish` config resolution (`top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd`) with `workflows close` (`where.tree`) so `bkit.autoCompactWindow` applies consistently from subdirectories.
- **Status-row producer/consumer contract (`steps.ts` → `run-facts.ts` / `workflows.ts` / `status.ts` / `bkit-harvest.mjs`, Groups 1, 2, 3):** `compaction-advice` rows (`advised`, `delivered`, `unreadable`, `stepLabel`, `platform`, `session` fingerprint) emitted by `steps finish` match `hostContextBlock`, `undeliveredCompactionAdvice`, `closeWorkflow`, `ENGINE_ROW_TYPES` (`bkit status row` refuses and names `` `steps finish` ``), and both `MARK_ROWS` copies (`run-facts.ts` and `scripts/harvest/bkit-harvest.mjs`).
- **Close-time per-fingerprint peaks, cross-host fallback & stats pipeline (`run-facts.ts` → `workflows.ts` → `telemetry.ts` → `analysis.ts` → `stats.ts`, Groups 2, 3, 4):** Task 9 scoped `hostContextBlock` to linked `entry.members` for grouped `antigravity`/`opencode` chats so forked/spawned sessions measure by member fingerprint without injecting unlinked parents into `knownSessions`. Task 13 fixed `pickWithFallback` to retain `fallbackUnreadable` and return `primary ?? fallbackUnreadable` when neither `primary` nor any fallback has `byAgent` entries, preserving `sizeUnreadable` and `windowCrossedAdvised` on cross-host closes from Claude Code chats with no subagents. `closeWorkflow` writes validated `outcome.context` rows (`telemetry.ts`), aggregated by `computeCompactionAdvice` (with `computeAgentContext` skipping empty `byAgent: {}` runs) and rendered by `renderStatsMarkdown` (`### Compaction recommendations` + `> 1/5` mid-step hook decision flag over the newest 20 `recommend-once` runs).
- **Docs, mirrors, graph, and parity (`providers.md` ↔ `COMPACTION_HOST_TABLE`, Groups 1, 2, 3, 4):** `.bkit/core/.bkit/providers.md` and `.bkit/providers.md` § Context compaction (`### Per-surface compaction behaviour`) match and are guarded against `COMPACTION_HOST_TABLE` / `compactionStateFor` by `compaction-parity.test.ts`; `docs/data-schema.md`, `docs/observability.md`, `.bkit/core/.bkit/jsonl.md` / `.bkit/jsonl.md`, `.bkit/core/.bkit/workflows.md` / `.bkit/workflows.md`, `docs/capabilities.md`, `DETAILS.md`, `docs/deferrals.jsonl` (including the deferred LOW challenge finding with `reason: "low-severity"`), and `690-recheck-comment.md` are all present and current at `c786a04d7`.

## Previously Attempted

- Per-group verification passed in `build-plan-verify-1-2.md` (Group 1: Tasks 1, 2, 3, 7), `build-plan-verify-2-2.md` (Group 2: Tasks 4, 5, 6), `build-plan-verify-3-1.md` (Group 3: Tasks 8, 9, 10, 11, 12), and `build-plan-verify-4-1.md` (Group 4: Task 13).
- Holistic verification attempt 1 (`docs/plans/202612/logs/1240-chat-compaction-recommendation/build-plan-verify-holistic-1-1.md`): `PASS` (`Failures: 0`, `Tasks: 1, 2, 3, 4, 5, 6, 7`).
- Holistic remediation attempt 1 (`docs/plans/202612/logs/1240-chat-compaction-recommendation/build-plan-gaps-remediate-holistic-1-1-log.md`, commit `078a1b1a9`): `PASS` (`Fixed: 2` — widened `CompactionContextOptions.rows` and `undeliveredCompactionAdvice(rows)` to `readonly Record<string, unknown>[]` to fix `TS2322` in `run-facts.test.ts` and the cascading `scripts/gate/bkit-gate-changed.test.mjs` failure).
- Holistic verification attempt 2 (`docs/plans/202612/logs/1240-chat-compaction-recommendation/build-plan-verify-holistic-1-2.md`, commit `417f01760`): `PASS` (`Failures: 0`, `Tasks: 1, 2, 3, 4, 5, 6, 7`).
- Build challenge round 1 (`build-challenge-1.md`) added Group 3 (Tasks 8–12) and Group 4 (Task 13) and deferred 1 LOW finding (`1240-chat-compaction-recommendation-challenge-low-bkit-core-engine-commands-workflow-steps-ts-2269-b9629308`) with `reason: "low-severity"`; `build-challenge-2.md` (Security lens) passed with 0 findings.

## Notes

- **Diff coverage note:** `tmp/bkit-diff-1240-chat-compaction-recommendation.md` reports `partial diff coverage` (`origin/dev...HEAD` has 10,158 diff lines across 74 files). Direct `git diff` inspection covered all engine source changes since holistic attempt 2 (`417f01760..HEAD`), all doc/mirror/setup/harvest diffs (`origin/dev...HEAD`), and `bkit-text-ceiling.json` (`git diff origin/dev...HEAD -- ':(glob)**/bkit-text-ceiling.json'` empty).
- **All 13 tasks satisfied across Groups 1–4:**
  - **TASK 1:** Shared `parseAntigravityPlannerTokens` / `parseOpencodeMessageTokens`, `TAIL_READ_BUDGET`, `UnreadableReason`, `ContextSizeResult`, `readAntigravityContextSize`, `readOpencodeContextSize`, and `ListOptions.opencodeDb` landed in `.bkit/core/engine/shared/chats.ts`. All 6 planned tests in `.bkit/core/engine/shared/chats.test.ts` (38/38 total) and `pnpm test:harvest` (82/82) pass.
  - **TASK 2:** `COMPACTION_ADVICE_ROW`, `CompactionAdviceResult`, `CompactionAdviceRow`, and `ENGINE_ROW_TYPES` landed in `.bkit/core/engine/ledgers/status.ts`; `statusCommand` refusal mapping `"compaction-advice"` to `` `steps finish` `` landed in `.bkit/core/engine/commands/workflow/status.ts`; literal `"compaction-advice"` landed in both `MARK_ROWS` copies (`.bkit/core/engine/commands/workflow/run-facts.ts` and `scripts/harvest/bkit-harvest.mjs`); `HELPER_SOURCES` updated in `.bkit/core/engine/commands/conventions.test.ts`; leaf module `.bkit/core/engine/commands/workflow/compaction-advice.ts` landed. All 9 planned tests across `status.test.ts` (128/128), `run-facts.test.ts` (94/94), and `compaction-advice.test.ts` (8/8), plus `conventions.test.ts` (16/16) and `pnpm test:harvest` (82/82) pass.
  - **TASK 3 & TASK 7:** `steps finish` compaction advice wiring (comment append, pre-append byte-length rollback skipping `EXIT.NEEDS_HUMAN`, `progressLine` append on fresh `advised`, fail-open wrapper; `steps done` and `steps gate` untouched) landed in `.bkit/core/engine/commands/workflow/steps.ts`; `vitest.setup.ts` strips `BKIT_COMPACTION_ADVICE`; docs updated (`docs/data-schema.md`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/workflows.md`, `docs/observability.md`); Task 7 rewrote the Task 3 silence test in `.bkit/core/engine/commands/workflow/steps.test.ts` to use `--step=build-plan-current`. All 7 planned tests across `steps.test.ts` (303/303) and `run-facts.test.ts` (94/94) pass.
  - **TASK 4:** `ContextBlock` and `validate()` updated in `.bkit/core/engine/ledgers/telemetry.ts`; `contextSource`, `callsInRun`, `agentContextBlock`, and `undeliveredCompactionAdvice` updated in `.bkit/core/engine/commands/workflow/run-facts.ts`; `closeWorkflow` wired in `.bkit/core/engine/commands/workflow/workflows.ts`; two existing Antigravity close tests updated in `workflows.test.ts`. All 9 planned tests across `telemetry.test.ts` (320/320), `run-facts.test.ts` (94/94), and `workflows.test.ts` (268/268) pass.
  - **TASK 5:** `computeAgentContext` empty-`byAgent` guard, `CompactionAdviceReport`, `computeCompactionAdvice`, and `runFigureLines` landed in `.bkit/core/engine/commands/analysis.ts`; `### Compaction recommendations` and the mid-step hook decision flag landed in `.bkit/core/engine/commands/stats.ts`; `docs/data-schema.md`, `.bkit/core/.bkit/jsonl.md`, and `docs/observability.md` updated. All 6 planned tests across `analysis.test.ts` (44/44) and `stats.test.ts` (16/16) pass.
  - **TASK 6:** `### Per-surface compaction behaviour` table added in `.bkit/core/.bkit/providers.md` and mirrored to `.bkit/providers.md`; `.bkit/core/engine/audits/templates/compaction-parity.test.ts` (3/3) and `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts` (309/309) pass; `docs/plans/202612/logs/1240-chat-compaction-recommendation/690-recheck-comment.md` drafted; mirrors (`.bkit/providers.md`, `.bkit/jsonl.md`, `.bkit/workflows.md`, `.bkit/version`), `dist/cli.js`, `docs/capabilities.md`, and `DETAILS.md` are fresh.
  - **TASK 8:** `buildAdviceRow` in `.bkit/core/engine/commands/workflow/compaction-advice.ts` defaults `at` to `statusTimestamp()`; `compaction-advice.test.ts` passes (8/8).
  - **TASK 9:** `hostContextBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts` filters `antigravity`/`opencode` `entry.members` to linked session fingerprints (`wanted`, `chatId`, `compaction.rows` `session`/`compaction-advice` rows, falling back to `entry.members[0]` only when matched by root); `run-facts.test.ts` passes (94/94).
  - **TASK 10:** `agyRecords` in `.bkit/core/engine/shared/chats.ts` emits `tokens: null` when protobuf `1.4.2` input is absent/invalid or `1.4.5` cacheRead is invalid, and `callsInRun` in `.bkit/core/engine/commands/workflow/run-facts.ts` skips `antigravity`/`opencode` records with `tokens.input === null`; `run-facts.test.ts` passes (94/94).
  - **TASK 11:** `readOpencodeContextSize` in `.bkit/core/engine/shared/chats.ts` wraps SQLite inspection and query calls inside `withDbSync` in `try/catch` returning `{ ok: false, reason: "unparseable" }`; `chats.test.ts` passes (38/38).
  - **TASK 12:** `steps finish` in `.bkit/core/engine/commands/workflow/steps.ts` resolves `const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd` and passes `cwd: top` to `prepareCompactionAdvice`; `steps.test.ts` passes (303/303).
  - **TASK 13:** `pickWithFallback` in `.bkit/core/engine/commands/workflow/run-facts.ts` retains the first defined fallback block (`fallbackUnreadable`) and returns `primary ?? fallbackUnreadable` when neither `primary` nor any fallback has `byAgent` entries; `run-facts.test.ts` passes (94/94).
- **Test-first audit & decision records:**
  - Group 1 (`build-tests-green-1-2.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 1`.
    - **Taken over:** Task 7 `.bkit/core/engine/commands/workflow/steps.test.ts` `"steps finish advises on an over-window fixture while steps done and steps gate stay silent"` (taken over from Task 3; no expectations loosened).
    - **Unproven:** Task 3 `.bkit/core/engine/commands/workflow/steps.test.ts` `"steps finish advises on an over-window fixture while steps done and steps gate stay silent"` (`vacuous`; owner answers once at the end of the build).
  - Group 2 (`build-tests-green-2-2.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
  - Group 3 (`build-tests-green-3-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
  - Group 4 (`build-tests-green-4-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
  - Decision records (`build-decision-1-1.md`: Q1 `Fix now`, `by: headless`, `assumed: false`, `fixTask: 7`; `build-decision-1-2.md`: Q1 `Try again`, `by: rerun`, `assumed: false`) accepted no unresolved gaps.
  - `bkit-text-ceiling.json`: unchanged on branch; `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` passed (58/58).
- **Verification commands run (live, 1-min load < 10):**
  - Unit tier (`pnpm exec vitest run` on 13 affected test files: `chats.test.ts`, `status.test.ts`, `compaction-advice.test.ts`, `conventions.test.ts`, `steps.test.ts`, `telemetry.test.ts`, `run-facts.test.ts`, `workflows.test.ts`, `analysis.test.ts`, `stats.test.ts`, `compaction-parity.test.ts`, `shipped-docs-refs.test.ts`, `agent-text-ceiling.test.ts`): 13/13 files, 1,605/1,605 tests passed.
  - Harvest tier (`pnpm test:harvest`): 82/82 tests passed.
  - Typecheck, build, CLI, docs, and graph checks: `pnpm exec tsc --noEmit` (exit 0), `pnpm bkit:check:dist` (exit 0), `node dist/cli.js help` (exit 0), `node dist/cli.js check` (`0 write(s) would occur`, exit 0), `pnpm format:tables:check` (`0/159 files need formatting`, exit 0), `pnpm bkit:graph:check` (`docs/capabilities.md matches a rebuild at c786a04d7`, exit 0).

## Identified Gaps Log

None
