Verdict: CONCERNS
Failures: 6
Fixable: true
Tasks: 1, 2, 3
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Mode: Group. Judged tasks 1-5 against `build-diff-1-1.md` and the working tree. No `Deviations` section, no decision records, no earlier verify reports.
- Tests run by the verifier:
  - `pnpm exec vitest run .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/commands/workflow/run-facts.test.ts`: 2 files, 79 tests passed.
  - `pnpm test:harvest` (tsx): 79 tests passed, including both Task 4 `TEST FIRST` tests.
- `run-facts.test.ts` is not in the group diff, so the `agentContextBlock` tests pass unchanged. The location test in `chats.test.ts` passes. `#952` has not landed (there is no `claudeChatTimestamps`), so that Task 5 clause does not apply.
- Task 4 not-green: the audit set both gaps to `Fixable: true`, and that stands. The harvest now loads `shared/chats.ts` as TypeScript, so its test file runs only under tsx. The per-file runner (`scripts/ci/bkit-test-file.mjs`) and `scripts/gate/bkit-gate-changed.mjs` both run `*.test.mjs` with plain `node --test`, so the group gate fails on this file too.
- Task 4 DONE WHEN: the existing five-host scan tests and report tests pass unchanged. That is partial evidence. Nobody built `harvest/stats.md` from a fixture home before and after the move and compared the two, so that clause is logged as unproven.
- `delete-still-referenced` gaps judged not a gap:
  - Task 4 `listClaude`, `listCodex`, `listOpencode`, `listCursor`, `listAntigravity` and `chatRuns`: the hits are the moved copies in `shared/chats.ts` and `dist/shared/chats.js`. That is the destination the DELETE names. The harvest defines none of them and imports `chatRuns` and `issueRef` back, as the task directs.
  - Task 4 `openDb`: the hits are `chats.test.ts` tests of the moved `openDb`.
  - Task 4 `scanCodex`: the hit is archived text in `docs/plans/202611/logs/836-record-host-model/design-review-1.md`.
  - Task 5 `subagentCalls` and `plannerCalls`: the hits are archived `docs/plans/**` files and the append-only `docs/deferrals.jsonl:461`. No live code references them.
  - `floorplan/graph.json` and `floorplan/index.html` still name the old symbols. They are generated output (last generated 2026-11-05) and not part of this task.
- Task 5 `antigravityTranscripts` still returns `appDataDir`. This deviation is accepted, not a gap: the unchanged `agentContextBlock` test at `run-facts.test.ts:1135` passes `ANTIGRAVITY_APP_DATA_DIR` through `antigravityTranscripts`, so the DONE WHEN requires it. `claudeTranscripts` has no such constraint and is logged.
- Test-first audit: `Enforced: true`, `Unproven: 0`, with no `Taken over`, `Updated tests` or `Already landed` sections. The 23 `chats.test.ts` tests are red-not-loaded, then passed.
- Derived Test Matrix rows for tasks 1-5 each map to a `TEST FIRST` test that exists and passes. The Documentation Updates rows belong to Task 10 (group 2).

## Identified Gaps Log

Gaps: 6
TASK 4: `scripts/harvest/bkit-harvest.test.mjs` `tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave` — not-green: `bkit:test:file` and `scripts/gate/bkit-gate-changed.mjs` run `*.test.mjs` with plain `node --test`, which now dies loading `.bkit/core/engine/shared/chats.ts` (ERR_MODULE_NOT_FOUND `shared/json.js`); it passes only under `pnpm test:harvest` (tsx) — Fixable: true
TASK 4: `scripts/harvest/bkit-harvest.test.mjs` `the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them` — not-green: same root cause, the gate's plain-node runner cannot load the harvest test file since it imports `shared/chats.ts` — Fixable: true
TASK 4: DONE WHEN clause unproven — no `harvest/stats.md` was built from a five-host fixture home before and after the move and compared; the build log reports only that 79 harvest tests pass — Fixable: true
TASK 5: delete-still-referenced — `claudeContextBlock` is still defined and called in `.bkit/core/engine/commands/workflow/run-facts.ts:408,491,502,508` (and `dist/commands/workflow/run-facts.js`); the plan's DELETE and § Supersession Inventory both say DELETE, the build only replaced its folder walk — Fixable: true
TASK 5: delete-still-referenced — `antigravityContextBlock` is still defined and called in `.bkit/core/engine/commands/workflow/run-facts.ts:437,493,500,509` (and `dist/commands/workflow/run-facts.js`); the plan's DELETE and § Supersession Inventory both say DELETE — Fixable: true
TASK 5: UPDATE `claudeTranscripts` in `.bkit/core/engine/commands/workflow/run-facts.ts:307` not done — it still returns `claudeDir` with its own `CLAUDE_CONFIG_DIR` / `~/.claude` fallback, which `shared/chats.ts:718` also holds; the plan says keep only the chat id and take the folder from `shared/chats.ts` (the `agentContextBlock` tests pass `claudeDir` directly, so they can stay unchanged) — Fixable: true
