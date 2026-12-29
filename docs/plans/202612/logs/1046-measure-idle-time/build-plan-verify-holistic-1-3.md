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

2 of 2 (the plan has two groups: Group 1, Tasks 1-4; Group 2, Tasks 5-6).

## Integration Gaps

0. The close path (Tasks 1, 2, 5, 6) and the stats path (Task 3) meet on the `outcome` row. `appendFailedOutcome` and `closeWorkflow` in `workflows.ts` pass the same `ctxSrc` / `ctxSource` (from `contextSource(process.env, closingChat)`), `runChatFps` and `runHostList` to `agentContextBlock` and `chatTimestamps`. The stamps reach `timeBlock` and `stepsBlock` as `runStamps`. Task 5's member filter reuses `countedMembers` with the same `linked` rule as `hostContextBlock`, so idle and `context` count the same chats. Task 6's `cursorChat` is read only by `chatTimestamps`. `computeBuildTimeSplit` reads `time.split.idle` and the main-entry `host` (`unknown` otherwise). `BuildTimeSplitStats.idleByHost` has one producer and one reader (`renderStatsMarkdown`). The docs (Tasks 4 and 6) and the two new `docs/observability.md` lines state the host set and the `null` rules that the code implements.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` (Holistic, attempt 1): PASS, Tasks 1-4, 0 gaps. It was written before the challenge round added Group 2.
- `build-plan-verify-holistic-1-2.md` (Holistic, attempt 2): PASS, Tasks 1-6, 0 gaps.
- `build-plan-verify-1-1.md` (Group 1): PASS. `build-plan-verify-2-1.md` (Group 2, attempt 1): CONCERNS, 1 gap (TASK 6 closing chat on Cursor), fixed per `build-plan-gaps-remediate-2-1-log.md`. `build-plan-verify-2-2.md` (Group 2, attempt 2): PASS.

## Notes

- Since attempt 2 (`b4c9d3495`), the only non-log change is commit `3d0f90b53`, which adds two lines to `docs/observability.md` § `[bkit-telemetry]` prefix. The lines are `run has a Cursor chat: idle left unmeasured` and `chats yielded fewer than 2 timestamps in run window`. Both match the log strings at `run-facts.ts:900` and `run-facts.ts:968` word for word. This closes the out-of-scope observation that attempts 1 and 2 recorded.
- Judged against `tmp/bkit-diff-1046-measure-idle-time.md` (1326 lines, with no `not shown whole` or `partial diff coverage` marker).
- TASK 1: `chatTimestamps` is exported, and `claudeChatTimestamps` is gone. `rg -l claudeChatTimestamps .bkit dist scripts` exited 1, while the known hit `chatTimestamps` was found in 8 engine and `dist` files. The function reads `hosts` plus the closing chat's platform, never `cursor`, applies the per-host overrides, keeps the run-window filter and the subagent merge, and returns `null` when fewer than 2 stamps fall in the window.
- TASK 2: both callers use the imported `chatTimestamps`, and the locals are renamed `runStamps`.
- TASK 3: `idleByHost` is filled in `computeBuildTimeSplit` and rendered by `renderStatsMarkdown`.
- TASK 4: `.bkit/core/.bkit/jsonl.md` and `.bkit/core/.bkit/workflows.md` carry the host matrix. The mirrors `.bkit/jsonl.md` and `.bkit/workflows.md` carry the same text. Both `Documentation Updates` rows are done.
- TASK 5: only `countedMembers(entry, linked)` members are read on Codex, OpenCode and Antigravity.
- TASK 6: `chatTimestamps` returns `null` and logs when `hosts` names `cursor` or `src.cursorChat === true`. `dist/commands/workflow/run-facts.js` carries `cursorChat`.
- All 9 `Derived Test Matrix` rows have a test, and each test exists in its target file. This includes the extra `chatTimestamps returns null when the closing chat is on Cursor` test. Rows 8 and 9 are named under the challenge tasks' `TEST FIRST`.
- Test run: `pnpm exec vitest run` on `run-facts.test.ts`, `workflows.test.ts`, `analysis.test.ts` and `stats.test.ts`. Result: 4 files passed, 509 tests passed, exit 0, 474.61 s. The load average was about 40 when the run started.
- No `bkit-text-ceiling.json` change: `git diff --stat` over `0094b9a05..HEAD` for it is empty.
- No test-first audit report was supplied, so step 8 had nothing to decide. The group verifies recorded `build-tests-green-1-1.md` and `build-tests-green-2-2.md` as `Enforced: true` with 0 gaps.
- Decision record `build-decision-1-1.md`: `bkit decisions answers` now shows Q1 = Accept, by `owner`, `assumed: false`. No gap depends on it.
- Out of scope, not a gap: the LOW challenge finding on `stats.ts:137` (unescaped `host` text in the per-host idle line) stays an OPEN row in `docs/deferrals.jsonl`.
- The brief `Deviations` hold only run-level manager instructions (publish=false). They change no task.

## Identified Gaps Log

None
