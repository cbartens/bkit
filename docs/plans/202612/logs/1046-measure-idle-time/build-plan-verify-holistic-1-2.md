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

0. The close path (Tasks 1, 2, 5, 6) and the stats path (Task 3) meet on the `outcome` row: both `appendFailedOutcome` (`workflows.ts:570`/`581`) and `closeWorkflow` (`workflows.ts:1993`/`2011`) build `contextSource(process.env, closingChat)` once and pass the same value to `agentContextBlock` and `chatTimestamps`, whose stamps reach `timeBlock` and `stepsBlock` as `runStamps`. Task 5's member filter reuses the existing `countedMembers` (`run-facts.ts:1065`) with the same `linked` set rule as `hostContextBlock`, so idle and `context` count the same chats. Task 6's `cursorChat` field is read only by `chatTimestamps` (`rg -n cursorChat` hits: the type, `contextSource`, `chatTimestamps`, one test expectation), so it changes no other `ContextSource` consumer. `computeBuildTimeSplit` reads `time.split.idle` and the main-entry `host`, so a Codex-main run that Task 6 nulled for a Cursor chat counts as unmeasured under `codex`, matching the docs. `BuildTimeSplitStats.idleByHost` has one producer and one reader (`renderStatsMarkdown`). The docs (Tasks 4 and 6) state the host set the code reads (`PLATFORMS` minus `cursor`), the named-member rule and the any-Cursor-chat `null` rule.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` (Holistic, attempt 1): PASS, Tasks 1, 2, 3, 4, 0 gaps; written when the plan had one group, before the challenge round added Group 2.
- `build-plan-verify-1-1.md` (Group 1): PASS, Tasks 1, 2, 3, 4.
- `build-plan-verify-2-1.md` (Group 2, attempt 1): CONCERNS, 1 gap (TASK 6 closing chat on Cursor), fixed per `build-plan-gaps-remediate-2-1-log.md`.
- `build-plan-verify-2-2.md` (Group 2, attempt 2): PASS, Tasks 5, 6.

## Notes

- Judged against `tmp/bkit-diff-1046-measure-idle-time.md` (1313 lines, no `not shown whole` or `partial diff coverage` marker). Its file list matches `git diff --name-only $(git merge-base HEAD origin/dev)..HEAD` outside `docs/plans`.
- TASK 1: `chatTimestamps` is exported from `.bkit/core/engine/commands/workflow/run-facts.ts`, reads every platform in `hosts` plus the closing chat's platform from `src`, never `cursor`, with the `claudeDir` / `antigravityDir` / `opencodeDb` overrides, keeps the run-window filter and the main plus subagent merge, and returns `null` under 2 stamps. `claudeChatTimestamps` is gone: `rg` and `git grep` over `.bkit`, `dist` and `scripts` both exit 1, while the known hit `chatTimestamps` is found in 8 files.
- TASK 2: both callers in `workflows.ts` call the imported `chatTimestamps`, with the locals renamed `runStamps`. The new `workflows.test.ts` test covers a measured Codex close and a `null` fail-open close.
- TASK 3: `idleByHost` on `BuildTimeSplitStats`, filled in `computeBuildTimeSplit` (`unknown` with no main entry); `renderStatsMarkdown` appends the per-host counts. The tests cover two measured hosts, an unmeasured Cursor run and an `unknown` run.
- TASK 4: `.bkit/core/.bkit/jsonl.md` and `.bkit/core/.bkit/workflows.md` name the measured hosts, Cursor's limitation and the `null` cases; mirrors `.bkit/jsonl.md`, `.bkit/workflows.md` and the `.bkit/version` hashes are re-rendered. `rg -n idle` shows the new text. Both `Documentation Updates` rows are done.
- TASK 5: on Codex, OpenCode and Antigravity only `countedMembers(entry, linked)` members are read, with `linked` = `chats` plus the closing chat's fingerprint; Claude Code keeps `readChatSync`. Test `chatTimestamps leaves out the times of an unnamed root and sibling worker chats` passes.
- TASK 6: `chatTimestamps` returns `null` and logs `[bkit-telemetry] run has a Cursor chat: idle left unmeasured` when `hosts` names `cursor` or `src.cursorChat === true` (set by `contextSource` for a Cursor closing chat). Tests `chatTimestamps returns null for a run that also ran on Cursor` and `chatTimestamps returns null when the closing chat is on Cursor` pass. Both docs say a run with any Cursor chat records `idle: null`.
- All 9 `Derived Test Matrix` rows have their test in the named task (rows 5 and 6 under the challenge-finding tasks' `TEST FIRST`) and present in the diff.
- Checks run: `pnpm exec vitest run` on `run-facts.test.ts`, `workflows.test.ts`, `analysis.test.ts` and `stats.test.ts`: 4 files passed, 509 tests passed, exit 0 (machine load average was about 19 at the start, run took 349 s). Language-server diagnostics (severity error and up) on `run-facts.ts`, `workflows.ts`, `analysis.ts` and `stats.ts`: none.
- `dist/` carries the matching compiled edits for all four engine files, including `contextSource`'s `cursorChat`. No `bkit-text-ceiling.json` change (`git diff` over the branch range for it is empty).
- The one updated existing test expectation (`run-facts.test.ts:3110`, adding `cursorChat: true`) only adds an expectation.
- No test-first audit report was supplied to this step, so step 8 had nothing to decide. The group verifies recorded `build-tests-green-1-1.md` and `build-tests-green-2-2.md` as `Enforced: true`, 0 gaps, with no `Taken over`, `Unproven`, `Updated tests` or `Already landed` section.
- Errors use the documented `[bkit-telemetry] {host} chats not listed` / `{host} chat not read` lines in `docs/observability.md`. Out of scope, not a gap: the info lines `[bkit-telemetry] chats yielded fewer than 2 timestamps in run window` and `[bkit-telemetry] run has a Cursor chat: idle left unmeasured` are not listed in `docs/observability.md` § `[bkit-telemetry]` prefix; no task or `Documentation Updates` row names that doc, so this is proposed separately.
- Out of scope, not a gap: the LOW challenge finding on `stats.ts:137` (unescaped `host` text in the per-host idle line) is recorded as an OPEN deferral row in `docs/deferrals.jsonl`.
- `.bkit/friction.jsonl` gains one orchestrator `owner-pause/build.decision` row; `DETAILS.md` and `docs/capabilities.md` carry regenerated graph counts. These are run telemetry and generated output, not task work.
- Decision record `build-decision-1-1.md`: Q1 = A (plan accepted by the manager; attempt 1 recorded `assumed: true`, assumed, not the owner's acceptance). No gap depends on it.
- The brief `Deviations` hold only run-level manager instructions (publish=false), per the group verifies; they change no task.

## Identified Gaps Log

None

