Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 (the plan has three groups: Group 1, Tasks 1-4; Group 2, Tasks 5-6; Group 3, Task 7).

## Integration Gaps

0. The close path (Tasks 1, 2, 5, 6, 7) and the stats path (Task 3) meet on the `outcome` row. `appendFailedOutcome` and `closeWorkflow` in `workflows.ts` pass the same `ctxSrc` / `ctxSource` (from `contextSource(process.env, closingChat)`), `runChatFps` and `runHostList` to `agentContextBlock` and `chatTimestamps`, whose stamps reach `timeBlock` and `stepsBlock` as `runStamps`. Task 5's member filter reuses `countedMembers` with the same `linked` rule as `hostContextBlock`. Task 6's `cursorChat` is read only by `chatTimestamps`. Task 7's `unreadFiles()` counter in `shared/chats.ts` only counts up inside `unread`, so the other `shared/chats.ts` callers (`scripts/harvest/bkit-harvest.mjs`, `scripts/harvest/fixture-report.mjs`, `compaction-advice.ts`, the other `run-facts.ts` readers) see no behaviour change; its one reader is `chatTimestamps`. `computeBuildTimeSplit` reads `time.split.idle` and the main-entry `host` (`unknown` otherwise), so a run that Task 6 or Task 7 nulled counts as unmeasured under its host. `BuildTimeSplitStats.idleByHost` has one producer and one reader (`renderStatsMarkdown`). The docs (Tasks 4, 6) and the `docs/observability.md` lines (Task 7) state the host set and `null` rules the code implements, apart from the Codex listing gap logged under TASK 7, which is a single-task gap and not a cross-group one.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` (Holistic, attempt 1): PASS, Tasks 1-4, 0 gaps; written before the challenge rounds added Groups 2 and 3.
- `build-plan-verify-holistic-1-2.md` (attempt 2) and `build-plan-verify-holistic-1-3.md` (attempt 3): PASS, Tasks 1-6, 0 gaps; written before challenge round 2 added Group 3.
- Group verifies: `build-plan-verify-1-1.md` PASS; `build-plan-verify-2-1.md` CONCERNS, 1 gap (TASK 6 closing chat on Cursor), fixed per `build-plan-gaps-remediate-2-1-log.md`; `build-plan-verify-2-2.md` PASS; `build-plan-verify-3-1.md` PASS, Task 7, with the listing-time observation this attempt turns into a gap.

## Notes

- Judged against `tmp/bkit-diff-1046-measure-idle-time.md` (1452 lines, no `not shown whole` or `partial diff coverage` marker). Its file list matches `git diff --name-only 0094b9a05..HEAD` outside `docs/plans`.
- The coordinator asked this attempt to judge the `build-plan-verify-3-1.md` observation (a file that fails to read during `listChatsSync`, before `unreadBefore` is taken, is not attributed to the host) against the Success Criterion that an unreadable chat records `null`. I found this from reading the code, without running a repro. Codex can record a measured idle with an unreadable chat: `listCodex` reads each rollout's first line during listing and drops an unreadable rollout, so `chatTimestamps` never sees it. That is the one gap, logged under TASK 7, and Task 7 is left off the `Tasks` line. The other measured hosts do not hit this. Claude Code listing only checks file info (`statPath`, `sizeOf`) and reads `.meta.json`, and reads the transcript files after `unreadBefore`. `linkOf` reads chat contents only when `repo` / `issue` / `end` are given, and `chatTimestamps` passes none of them. OpenCode and Antigravity list from their databases, and their transcripts are read through `member.read()` after `unreadBefore`. The owner's decision `build-decision-1-2.md` (`bkit decisions answers`: Q1 = Fix now, by `owner`, `assumed: false`, fixTask 7) puts the `shared/chats.ts` change in scope, so the gap is `Fixable: true`. I logged it in this report's gap log, not in `docs/failures.jsonl`, because the plan's remediation round owns it.
- TASK 1: `chatTimestamps` is exported, and `claudeChatTimestamps` is gone. `grep -rln` over `.bkit`, `dist` and `scripts` and `git grep -l` over the same paths both exited 1. The known hit `chatTimestamps` was found in 8 engine and `dist` files. The function reads `hosts` plus the closing chat's platform, never `cursor`, keeps the per-host overrides, the run-window filter and the subagent merge, and returns `null` when fewer than 2 stamps fall in the window.
- TASK 2: both callers use the imported `chatTimestamps`, and the locals are renamed `runStamps`.
- TASK 3: `idleByHost` is filled in `computeBuildTimeSplit` and rendered by `renderStatsMarkdown`.
- TASK 4: `.bkit/core/.bkit/jsonl.md` and `.bkit/core/.bkit/workflows.md` and their mirrors `.bkit/jsonl.md` and `.bkit/workflows.md` carry the host matrix. Both `Documentation Updates` rows are done.
- TASK 5: only `countedMembers(entry, linked)` members are read on Codex, OpenCode and Antigravity.
- TASK 6: `chatTimestamps` returns `null` and logs when `hosts` names `cursor` or `src.cursorChat === true`.
- TASK 7 is not satisfied. The member-read part landed: `unread` raises `unreadFiles()`, a missing file does not count, `chatTimestamps` drops a host with a thrown read or a counter rise and logs `[bkit-telemetry] {host} chat not read`, `docs/observability.md` lists the line, and `dist/` matches. The Codex listing path in the gap log still records a measured idle with an unreadable chat.
- All 10 `Derived Test Matrix` rows have a test that exists in its target file. The extra `chatTimestamps returns null when the closing chat is on Cursor` test also exists. Rows 8-10 are named under the challenge tasks' `TEST FIRST`. No existing test covers a Codex subagent rollout that cannot be read.
- Test run: `pnpm exec vitest run` on `run-facts.test.ts`, `workflows.test.ts`, `analysis.test.ts`, `stats.test.ts` and `shared/chats.test.ts` gave 5 files passed, 550 tests passed, exit 0, in 361.10 s. The load average was about 9 at the start.
- No `bkit-text-ceiling.json` change: `git diff --stat 0094b9a05..HEAD` for it is empty.
- No test-first audit report was supplied, so step 8 had nothing to decide. `build-tests-green-3-1.md` shows `Enforced: true`, `Gaps: 0`, `Unproven: 0`.
- Decision record `build-decision-1-1.md`: Q1 = A, the plan was accepted. No gap depends on it.
- Out of scope, not gaps: the two LOW challenge findings (`stats.ts:137` host escaping, and `run-facts.ts:916` no log line for a host that lists no chats) are OPEN rows in `docs/deferrals.jsonl`. The `package.json` `maxLoadPerCore` 1 -> 3 change comes from the separate commit `7d825b789`. The `.bkit/friction.jsonl` rows, `DETAILS.md` and `docs/capabilities.md` are run telemetry and generated output.

## Identified Gaps Log

Gaps: 1
TASK 7: on Codex an unreadable rollout file is dropped while chats are listed, so a run still records a measured idle that counts that chat's working time as idle, against the Success Criterion "an unreadable chat also records `null`" and the `.bkit/core/.bkit/jsonl.md` `time` row. `listCodex` in `.bkit/core/engine/shared/chats.ts:1062` reads each rollout's first line with `headLines`; a rollout that exists but cannot be read (no permission, bad `.zst`) goes through `unread`, which raises the counter, and then `if (!meta || !id) continue` drops it, so it never becomes a member. `chatTimestamps` in `.bkit/core/engine/commands/workflow/run-facts.ts` takes `unreadBefore = unreadFiles()` only after `listChatsSync` returns, so that rise is never seen, and it keeps the host's times from the main rollout. Example: a single-host Codex run whose subagent rollout is mode 0o000 records a number, not `null` (the Codex form of Task 7's own Claude Code test case). The owner's decision `build-decision-1-2.md` Q1 = B, direction (a) puts the reader change in scope. The fix has to tie a listing-time unread file to this run's host (for example by the reader reporting which files went unread, or by reading the parent thread id another way), not just move `unreadBefore` ahead of the listing, because that would also null idle for an unrelated unreadable rollout elsewhere on the machine. The fix also needs a `run-facts.test.ts` case for the Codex subagent rollout — Fixable: true
