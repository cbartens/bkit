Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 (the plan has three groups: Group 1, Tasks 1-4; Group 2, Tasks 5-6; Group 3, Task 7).

## Integration Gaps

0. The close path (Tasks 1, 2, 5, 6, 7) and the stats path (Task 3) meet on the `outcome` row. `appendFailedOutcome` and `closeWorkflow` in `workflows.ts` pass the same `ctxSrc` / `ctxSource` (from `contextSource(process.env, closingChat)`), `runChatFps` and `runHostList` to `agentContextBlock` and `chatTimestamps`, whose stamps reach `timeBlock` and `stepsBlock` as `runStamps`. Task 5's member filter reuses `countedMembers` with the same `linked` rule as `hostContextBlock`. Task 6's `cursorChat` is read only by `chatTimestamps`. Task 7's `unreadFiles()` counter and the new `unreadListedSince` record in `shared/chats.ts` only record state; `listCodex` still returns the same entries, so the other `shared/chats.ts` callers (harvest scripts, `compaction-advice.ts`, the other `run-facts.ts` readers) see no behaviour change, and both new exports have one reader, `chatTimestamps`. `computeBuildTimeSplit` reads `time.split.idle` and the main-entry `host` (`unknown` otherwise), so a run that Task 6 or 7 nulled counts as unmeasured under its host. `BuildTimeSplitStats.idleByHost` has one producer and one reader (`renderStatsMarkdown`). The docs (Tasks 4, 6) and the `docs/observability.md` lines (Task 7) state the host set and `null` rules the code implements.

## Previously Attempted

- `build-plan-verify-holistic-1-4.md` (Holistic, attempt 4): CONCERNS, 1 gap (TASK 7: on Codex an unreadable rollout dropped at listing time still gave a measured idle), fixed per `build-plan-gaps-remediate-holistic-1-4-log.md` (commit `daa1778ef`).
- `build-plan-verify-holistic-1-1.md` (attempt 1, Tasks 1-4), `-1-2.md` and `-1-3.md` (attempts 2 and 3, Tasks 1-6): PASS, 0 gaps; written before the challenge rounds added Groups 2 and 3.
- Group verifies: `build-plan-verify-1-1.md` PASS; `build-plan-verify-2-1.md` CONCERNS, 1 gap (TASK 6 closing chat on Cursor), fixed per `build-plan-gaps-remediate-2-1-log.md`; `build-plan-verify-2-2.md` PASS; `build-plan-verify-3-1.md` PASS.

## Notes

- Judged against `tmp/bkit-diff-1046-measure-idle-time.md` (1546 lines, written 15:29 after the remediation commit `daa1778ef`, no `not shown whole` or `partial diff coverage` marker). Its file list matches `git diff --name-only 0094b9a05..HEAD` outside `docs/plans`, apart from `docs/failures.jsonl`, which gains two flaky-test ledger rows (commit `4078ccfe9`), not task work.
- The attempt-4 gap is closed. `listCodex` in `.bkit/core/engine/shared/chats.ts` now records the mtime of each rollout that exists but cannot be read while listing (`unreadListed`, reset per listing). `chatTimestamps` drops the Codex host and logs `[bkit-telemetry] codex chat not read` when `unreadListedSince("codex", startMs)` is true. The new test `A Codex rollout that cannot be read while listing makes the host's idle null` (`run-facts.test.ts`) locks a subagent rollout at mode 0o000 and expects `null` and the log line. `dist/shared/chats.js` and `dist/commands/workflow/run-facts.js` carry the change.
- Observation, not a gap: the listing-time check ties an unreadable rollout to the run by host and by mtime at or after the run start, not by thread link. A Codex rollout from an unrelated chat that cannot be read and was written during the run also nulls this run's Codex idle. That gives a `null` (unmeasured), never a wrong number, which matches the plan's rule that the figure's quality outranks coverage, and Task 7's single-host `null` outcome holds. It is narrower than the "move `unreadBefore` ahead of the listing" approach that attempt 4 warned against.
- TASK 1: `chatTimestamps` is exported and `claudeChatTimestamps` is gone from code (attempt 4's `grep` / `git grep` over `.bkit`, `dist`, `scripts`; the remediation did not touch the name). It reads `hosts` plus the closing chat's platform, never `cursor`, keeps the per-host overrides, the run-window filter and the subagent merge, and returns `null` under 2 stamps.
- TASK 2: both callers use the imported `chatTimestamps`; locals renamed `runStamps`.
- TASK 3: `idleByHost` is filled in `computeBuildTimeSplit` and rendered by `renderStatsMarkdown`.
- TASK 4: `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/workflows.md` and their mirrors carry the host matrix; both `Documentation Updates` rows are done.
- TASK 5: only `countedMembers(entry, linked)` members are read on Codex, OpenCode and Antigravity.
- TASK 6: `chatTimestamps` returns `null` and logs when `hosts` names `cursor` or `src.cursorChat === true`.
- TASK 7: the member read reports unreadable files (`unreadFiles()`, missing files excluded), the Codex listing reports them too (`unreadListedSince`), `chatTimestamps` drops the host and logs `[bkit-telemetry] {host} chat not read`, and `docs/observability.md` lists the line. Decision record `build-decision-1-2.md` (`bkit decisions answers`: Q1 = Fix now, by `owner`, `assumed: false`, fixTask 7) puts the `shared/chats.ts` change in scope.
- All 10 `Derived Test Matrix` rows have their test in the named task and the test exists in its target file (rows 8-10 under the challenge tasks' `TEST FIRST`). Extra tests `chatTimestamps returns null when the closing chat is on Cursor` and the Codex listing case also exist.
- Tests run: `pnpm exec vitest run` on `run-facts.test.ts`, `shared/chats.test.ts`, `workflows.test.ts`, `analysis.test.ts`, `stats.test.ts`: 5 files, 551 tests passed, exit 0, 393 s (load about 6 at start). Other `shared/chats.ts` callers: `compaction-advice.test.ts`, `compaction-parity.test.ts`, `steps.test.ts`: 3 files, 324 passed, exit 0; `tsx scripts/harvest/bkit-harvest.test.mjs`: 87 pass, 0 fail. Language-server diagnostics (error) on `shared/chats.ts` and `run-facts.ts`: none.
- Holistic gate attempt 4 (`build-holistic-gate-1-4.md`) and the remediation log record `bkit tests changed` exiting 1 on git `ETIMEDOUT` in `worktrees.integration` and `shared-checkout.integration` tests under machine load 17-42. No task's `DONE WHEN` or `TEST FIRST` names those tests; the failures are recorded in `docs/failures.jsonl` (keys `worktrees-integration-remote-feature-tip-remotedeleted-null-under-load`, `workflow-command-tests-child-spawn-etimedout-under-load`). Not a gap here; the holistic gate re-runs it.
- No `bkit-text-ceiling.json` change: `git diff --stat 0094b9a05..HEAD` for it is empty.
- No test-first audit report was supplied, so step 8 had nothing to decide. The group audits (`build-tests-green-1-1.md`, `-2-2.md`, `-3-1.md`) recorded `Enforced: true`, 0 gaps.
- Decision record `build-decision-1-1.md`: Q1 = A, plan accepted. No gap depends on it.
- Out of scope, not gaps: the two LOW challenge findings (`stats.ts:137` host escaping; no log line for a host that lists no chats) are OPEN rows in `docs/deferrals.jsonl`. `package.json` `maxLoadPerCore` 1 -> 3 is the separate commit `7d825b789`. `.bkit/friction.jsonl`, `DETAILS.md` and `docs/capabilities.md` are run telemetry and generated output.

## Identified Gaps Log

None

