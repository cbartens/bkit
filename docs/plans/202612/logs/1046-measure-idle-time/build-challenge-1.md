Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A run whose orchestrator chat reads fine but one of whose subagent chats cannot be read records a measured idle that counts the subagent's working time as idle, though the plan and the new `jsonl.md` text say an unreadable chat records `null`
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:954` · **Goal:** in · **Confidence:** likely · **Evidence:** In `chatTimestamps`, the Claude Code branch catches a `readChatSync` throw and skips that entry (`run-facts.ts:942-948`). The other branch catches a `member.read()` throw, logs it and carries on with the other members (`run-facts.ts:950-956`). `run-facts.ts:967-971` then returns the remaining stamps once there are 2 or more. The shared reader never throws for an unreadable file. `skipped`, `unread` and `readBytes` (`shared/chats.ts:188-204`) and `textBytes` (`:208-213`) log through `console.warn` and give no records. `withDbSync` (`shared/chats.ts:374-383`) passes `null` to an OpenCode or Antigravity read whose database copy fails, so that read returns `[]` with no log line at all. A Claude Code subagent transcript is listed by directory name (`shared/chats.ts:895-924`; `claudeAgent` reads only the `.meta.json` file), so a subagent `.jsonl` at mode 0o000 stays a member and reads back `[]`. The orchestrator's wait on that subagent then shows as a gap over 5 minutes and lands in `idle`. Plan § Success Criteria says "an unreadable chat also records `time.split.idle: null`", and § Process Sketch says "IF ... a chat cannot be read → THEN `idle` is `null`". The diff's `.bkit/core/.bkit/jsonl.md:141` says `null` for "an unreadable chat", and `.bkit/core/.bkit/workflows.md:118` says `null` "for a host with no readable records". `docs/observability.md:151` (`{host} chat not read`) does not say what happens to idle. The diff's tests cover only a whole host or a lone file being unreadable: `No records, < 2 timestamps and unreadable chats return null (never 0)` uses a missing OpenCode database, and the 0o000 case in `chatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps` holds a single stamp, which the `< 2` rule turns into `null` anyway.
  - **DONE WHEN:** No agent can settle this. Meeting the Success Criterion needs `chatTimestamps` to learn that a member's file could not be read, as opposed to missing, and only `shared/chats.ts` knows that. § Out of Scope leaves "How `shared/chats.ts` reads each host's files" to #1208 and #688. The owner picks one of two options. (a) Pull into this plan a reader change that makes a member read report a file it could not read. `chatTimestamps` then drops every time of that host and logs `[bkit-telemetry] {host} chat not read`: a single-host run records `idle: null`, and the other hosts of a multi-host run still count (§ Edge Cases). (b) Relax the Success Criterion, and make `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/workflows.md` and `docs/observability.md` say that an unreadable chat is skipped and the stretch it covered can count as idle.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `chatTimestamps returns null when a subagent chat of a single-host run cannot be read` fails on a Claude Code run returning `[T0 + MIN, T0 + 2 * MIN, T0 + 15 * MIN]` instead of `null`. In that run, the main transcript holds times at minutes 1, 2 and 15, and the one subagent transcript under `<SID>/subagents/` holds times at minutes 5, 8 and 11 and is set to mode 0o000.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A run that names two hosts, one of which lists no chats (a missing or uncopyable OpenCode database, or Codex rollouts under a `CODEX_HOME` other than the close's), records a measured idle from the other host with no log line naming the skipped host, though the plan says that host is logged
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:916` · **Goal:** in · **Confidence:** likely · **Evidence:** In `chatTimestamps` (`run-facts.ts:910-966`), a host whose `listChatsSync` call returns `[]` without throwing goes on to the next host with no log line. The only lines are `{host} chats not listed` on a throw (`run-facts.ts:934`) and the run-wide `chats yielded fewer than 2 timestamps in run window` (`run-facts.ts:968`), which stays silent once the other host gives 2 or more stamps. `listOpencode` (`shared/chats.ts:1179-1182`) returns `[]` with no log when `withDbSync` gets no database (`shared/chats.ts:374-383`: a missing file, a failed copy, or no `node:sqlite`). Plan § Edge Cases says "One of several hosts the run names has an unreadable chat → That host is logged and skipped; times from the other hosts still count." `docs/observability.md:150-156` lists no line for a host the run names that lists no chats, so a maintainer reading a measured `idle` has no trace that one host's stretch was counted as idle. The figure itself follows the plan's edge-case rule; only the log line is missing.
  - **DONE WHEN:** For each host it reads whose listing returns no chats, `chatTimestamps` logs one `[bkit-telemetry] {host} ...` line that names the host, and `docs/observability.md` lists that line next to the other idle lines. A single-host run still logs the run-wide `fewer than 2 timestamps` line as it does today.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `chatTimestamps logs a host the run names whose chats list nothing` fails on a run with hosts `["codex", "opencode"]` returning the Codex stamps while no logged line names `opencode`. The run has a Codex rollout with 3 stamps in the window (`codexThreadId` set and its fingerprint in `chats`) and an `opencodeDb` path that does not exist.

<!-- bkit:task 2 end -->

