<!-- bkit:anchor
baseSha: d470d0d3a
baseRef: origin/dev
designPath: docs/plans/202612/1305-compaction-re-read-design.md
designBaseSha: 36fd28bc74199899191833d2d8428672d4d149bb
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

# Re-read the Rules and the Workflow File, Then Find the Run's Place, After a Compaction, on Every Host — Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

When a host compacts a chat (replaces its history with a summary), the agent loses its earlier read of `.agents/rules.md` and of the `/bkit-*` workflow file it runs, and can lose its place in the run. Today only Claude, Codex and OpenCode tell the agent to re-read anything, and only the rules file (`.bkit/core/.bkit/providers.md` § Rules-read advisory, "After a compaction"). Cursor and Antigravity send nothing after a compaction. A build worker compacted on 2026-12-24 got back 59,990 of the 127,710 characters of `.claude/commands/bkit-build.md` and carried on from a summary of its steps. After 70 Claude compactions in 9 workflow chats (19-21 December 2026), the agent read the rules again within its first 5 tool calls 61 times, opened any part of the workflow file again at most 42 times and never read the whole workflow file in one read.

This plan builds the landed design `docs/plans/202612/1305-compaction-re-read-design.md` (commit `d470d0d3a`, verdict PASS, accepted by the owner over the spike FAIL in decision `1305-owner-accepts-reviewed-v3-design-over-spike-fail`). It covers every workstream of that design (Workstreams: `[]`): WS-1, WS-13, WS-2, WS-3, WS-4, WS-5, WS-7, WS-8, WS-9, WS-10, WS-11 and WS-12, so it carries all three suggested plans P-1, P-2 and P-3 in one runbook.

**Workstream dependencies (from the design's `Suggested Workstreams`):**

<!-- prettier-ignore -->
| Workstream | Requires | Runbook tasks |
| --- | --- | --- |
| WS-1 Owner decisions and protected-edit approvals | none | Gate 1 (`Breaking Changes & Naming Review`, `Open Questions & Assumptions`) |
| WS-13 Fixed-message live check | none | 1 |
| WS-8 Cursor live checks | none | 2, 3 |
| WS-10 Antigravity App live check | none | 4 |
| WS-2 Shared JS hook part with Codex and OpenCode delivery | WS-1, WS-13 | 5, 6 |
| WS-3 Shell part and Claude delivery | WS-1, WS-2 | 5, 7 |
| WS-5 OpenCode 2.x read-guard reset | WS-1, WS-2 | 8 |
| WS-9 Cursor delivery driver and registration | WS-1, WS-2, WS-3, WS-8 | 9, 10, 16 |
| WS-11 Antigravity stand-in and read-guard reset | WS-1, WS-2, WS-10 | 11, 12, 13, 16 |
| WS-4 Engine re-read size estimate | WS-1 | 14 |
| WS-12 Antigravity App fallback re-read line | WS-2 | 15 |
| WS-7 Core host docs, mirrors and live verification | WS-2, WS-3, WS-4, WS-5, WS-13 | 16, 17, 18 |

The binding owner decisions are `1305-compaction-message-stays-fixed-text` (the message is fixed text and never carries run-specific values or issue or user text), `1305-reread-rules-workflow-then-run-record` (the message's three steps: read the rules again, read the workflow file again to its last line, then find the place in the run's record and carry on) and `1305-owner-accepts-reviewed-v3-design-over-spike-fail`. Design decision D32 (one claim entry per compaction) was settled by the manager and needs no owner stop. The landing review asked the plan to settle WS-8's failure action so it matches WS-13: when a Cursor route delivers the message but the agent does not follow the fixed text, the build records the result in `providers.md` and stops for the owner (through the manager in a managed run); only a route that does not deliver at all is recorded as "no route" with the fallback (Tasks 2 and 3). The plan review asked the same split of the Antigravity App check (Task 4), and named the Cursor fallback: on a Cursor surface with no route, the owner sends the fixed text in the chat by hand after the summary, as `providers.md` then says (Tasks 2 and 16).

**Related Issues:**

- #1305 — After compaction, re-read rules, workflow and input on all hosts (open) — https://github.com/cbartens/bkit/issues/1305
- #947 — After compaction, agents skip re-reading the rules file (closed) — https://github.com/cbartens/bkit/issues/947
- #1304 — Keep manager rules through compaction and trim its prompt (closed) — https://github.com/cbartens/bkit/issues/1304
- #1289 — Cursor ignores all bkit hooks: hooks.json uses unknown sessionStop (closed) — https://github.com/cbartens/bkit/issues/1289
- #1073 — Prepare and install /bkit-manage across all five hosts (open) — https://github.com/cbartens/bkit/issues/1073
- #1301 — Warn and hand over when the manager chat is compacted too often (open) — https://github.com/cbartens/bkit/issues/1301
- #1132 — Support and document Antigravity auto-compaction settings (open) — https://github.com/cbartens/bkit/issues/1132
- #690 — Determine context window and compaction options by host (open) — https://github.com/cbartens/bkit/issues/690
- #1127 — Build agents read matched skills by path; ship flags keepers (open) — https://github.com/cbartens/bkit/issues/1127
- #1094 — Manage: v6.4 milestone (open) — https://github.com/cbartens/bkit/issues/1094
- #397 — bkit-cloud concurrency: global ship lock, FID arbitration (open) — https://github.com/cbartens/bkit/issues/397
- #1170 — Load the rules file through each host instead of a read reminder (closed) — https://github.com/cbartens/bkit/issues/1170
- #1240 — Once-per-chat compaction recommendation and signal (1198) (closed) — https://github.com/cbartens/bkit/issues/1240
- #1208 — Record each workflow's host, model and effort from one chat reader (closed) — https://github.com/cbartens/bkit/issues/1208
- #1306 — Feature: Split rules.md into a core file and sub-files read on demand (open) — https://github.com/cbartens/bkit/issues/1306
- #1290 — Guard hooks: refused reads, host plan files, Codex subagent retries (open) — https://github.com/cbartens/bkit/issues/1290
- #1356 — Antigravity swarm workers run without bkit's guards (open) — https://github.com/cbartens/bkit/issues/1356
- #1357 — Cursor CLI (Grok Build) skips bkit's shell hooks and Cursor agents (open) — https://github.com/cbartens/bkit/issues/1357

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

My chat running `/bkit-build` on any of the five hosts gets compacted. Before its agent does anything else (on Cursor, with the result of its first tool call after the summary), it is told to read `.agents/rules.md` again. Because it is running a `/bkit-*` workflow, it is also told to read that workflow's file again to its last line, find its place in the run's own record and carry on from there without first running Steps 1-2 again, and it does so. The message is the same fixed text in every chat. Where a host gives bkit no way in, `providers.md` names the version checked and the fallback; on Antigravity App, where I run `/compact` myself, bkit's compaction recommendation already hands me the line to send afterwards.

### Success Criteria

1. On Claude, Codex and OpenCode, after each compaction, exactly one message tells the agent to read `.agents/rules.md` again and, if it is running a `/bkit-*` workflow, to read that workflow's file again to its last line, find its place in the run's record (what `bkit status resume` prints, or the manager notes for `/bkit-manage`) and carry on from there without first running Steps 1-2 again (decision `1305-reread-rules-workflow-then-run-record`). The message is fixed text and carries no run-specific value (no feature id, run number, line count or path built per run), per decision `700-session-start-rules-read-advisory` and the owner's answer Q152 B.
2. On Cursor, after `/compact` and after an automatic compaction, the same message arrives once, with the next tool result (`postToolUse`), shown live on the Cursor CLI and on the Cursor IDE. On a surface where no route works, `providers.md` names the checked version, says no route exists and gives the fallback.
3. On Antigravity App and CLI, the same message arrives at most once per compaction, through the transcript's `CHECKPOINT` record (proven on Antigravity CLI `agy` 1.6.4), using no storage beyond the existing per-user state dir (the chat's state file plus one short-lived claim entry per compaction, D32) and no new hook registration. On a surface where the record is not proven live, the documented "no route" applies, with the fallback: the steps-finish compaction recommendation gives the owner the same fixed message to send after `/compact`.
4. The message says to read the workflow file to its last line, continuing from where a read stops early. On no host does the read guard report these post-compaction re-reads as repeats, OpenCode 2.x and Antigravity included (Antigravity only where the stand-in is proven).
5. `.bkit/core/.bkit/providers.md` § Rules-read advisory and § ReadGuard describe the wider message and the reset for each host, with the live-verified versions. They keep no stale Cursor or Antigravity lines and no stale "Claude and Cursor's `SessionStart` hooks hold no state on disk" line.
6. `workflows start` and `steps finish` warn on stderr, naming the estimated re-read size and the window, when the estimate passes 40% of `bkit.providers.autoCompactWindow`. `BKIT_COMPACT_REREAD=off` restores today's rules-only message on every host and turns the Antigravity stand-in off.

### Process Sketch

- **WHEN** a Claude, Codex or OpenCode chat running build run 2 compacts **→ THEN** one fixed message tells it to read `.agents/rules.md` again and, as it is running a `/bkit-*` workflow, to read its workflow file again to its last line, find its place with the `status resume` command and carry on from there without first running Steps 1-2 again, and the read guard reports none of those re-reads as repeats.
- **WHEN** a Cursor chat compacts **→ THEN** `preCompact` re-arms the message and the next `postToolUse` delivers it once as `additional_context`; **IF** a Cursor surface does not deliver it live **→ THEN** `providers.md` records no route for that surface, with the version and the fallback, and **IF** it delivers but the agent does not follow it **→ THEN** the build records the result and stops for the owner.
- **WHEN** an Antigravity chat's next read-guarded tool call finds a new `CHECKPOINT` record **→ THEN** only the call that claims it is denied once with the message, its read log is forgotten, and parallel calls and retries are allowed; **IF** a transcript read or claim fails **→ THEN** the call is allowed and the message is dropped.
- **WHEN** a chat that runs no workflow, or a subagent, compacts **→ THEN** it gets the same fixed message, and only the rules part applies to it; **IF** a host only resumes a chat **→ THEN** it gets today's startup line.
- **WHEN** the estimated re-read passes 40% of the configured window at `workflows start` or `steps finish` **→ THEN** the verb writes one warning line to stderr naming the estimate and the window, and its exit code is unchanged.
- **WHEN** Antigravity reaches the size bkit recommends compacting at **→ THEN** the steps-finish recommendation also gives the owner the fixed message to send after `/compact`.
- **IF** `BKIT_COMPACT_REREAD=off` is set **→ THEN** every route sends today's rules-only compaction line and the Antigravity stand-in does nothing.

### Concrete Example

**Setup:** The owner runs a managed `/bkit-build` of a feature (run 2) in Claude Code 2.1.358, in a repo where bkit is installed with this change. The build chat has read `.agents/rules.md` and `.claude/commands/bkit-build.md` (1,533 lines), and is in the middle of Step 8 (Plan Verify). The last `DONE` row of its run in `status.jsonl` is Step 7's `build-plan-tasks`.

**Steps:**

1. The chat's context reaches Claude's window and Claude compacts it → Claude fires `SessionStart` with `"source":"compact"`, and `.claude/hooks/bkit-preflight.sh` returns the fixed post-compaction message as `additionalContext`. Claude's `PreCompact` read-guard hook has already forgotten the chat's reads.
2. The agent reads `.agents/rules.md` → the read guard adds no repeat-read note.
3. The agent reads `.claude/commands/bkit-build.md` page by page to line 1,533 → no read is refused or flagged as a repeat.
4. The agent runs the command that the file's **Resume** rule names, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` → it prints `number: 8`.
5. The agent carries on with Step 8 and does not run Steps 1-2 again → the run never meets its own lock, and the next `bkit steps finish` runs as the workflow says.

**Outcome:** The agent works from the full workflow text again, at the step the run had reached, and the chat's statistics count this compaction in `usage.main.compactionRulesRereads`.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| **Hook writes would wipe the new hook keys.** Today `rulesCompactAdvice`, `rearmRulesCompactAdvice` and `rulesReadAdviceOnce` (`.bkit/core/hooks/session-rules-advisory.js:158`, `:177`, `:209`, `:215`) replace the whole file. The new keys `compactedAt`, `agCheckpoint` and `agOffset` would then be lost at the next unrelated hook write. | Every JS hook write keeps the keys it does not own (D4). |
| **Cursor CLI in a repo that also installs Claude.** Grok Build runs the `.claude/settings.json` `SessionStart` and `PreCompact` hooks too, keyed by the same chat id, at every new session and every resume (`source: "load"`). Without a guard, bkit's Claude preflight replaces the Cursor chat's state file with `{at, host: "claude-code"}`, dropping the Cursor re-arm (spike C9). Grok runs `.cursor/hooks.json` entries only with `cursor_hook_entries` on, which is off by default (`.bkit/core/.bkit/providers.md` § Guardrails and § ReadGuard, Gaps), so in a default Cursor CLI chat the Claude-compat preflight is the only startup rules line. | The shell part recognises that run (`GROK_SESSION_ID` set, `CURSOR_PROJECT_DIR` unset), still emits its line and skips only the state write (D27). With hook entries on, the chat gets the startup line twice, which is accepted. |
| **The summary no longer names the run.** The fixed message cannot say which workflow or run the chat was on. | An agent whose summary lost the workflow's name cannot tell which file to read again, and one whose summary lost the feature id cannot name the status log for `status resume`. The owner accepted this with Q152 B; it is the give-up the issue's `Smallest fix` names (Risks). |
| **Step 1 would meet the run's own lock.** Each step workflow's **Resume** rule is written for restarting a run in a new chat, so it runs Steps 1-2 again. After a compaction the same chat still holds the feature lock, and Step 1's `locks acquire` exits 8 when the run stepped within the last 30 minutes (`liveReason`, `.bkit/core/engine/commands/workflow/locks.ts:263-291`). | The message says to carry on without first running Steps 1-2 again, so the agent goes to the step that `status resume` prints and does not repeat Step 1. |
| **`status resume` prints a step that already finished.** Some steps route back on purpose. After a build's Step 8 it prints 8 again, because Step 8 reads the verdict and picks the next step (`resumeAt`, `.bkit/core/engine/commands/workflow/step-table.ts`), and the **Resume** rule of `/bkit-ship` sends Steps 3-10 back to Step 3. | The agent carries on as its workflow's **Resume** rule says for the printed step. The message leaves out only Steps 1-2. |
| **The workflow keeps no status log.** `/bkit-auto` writes none and hands over to another workflow in its second step. | The last sentence of the message finds nothing to read there, and the agent carries on after it has read the rules and the workflow file again. |
| **Long run, 24h clean-up:** the hooks delete state files untouched for 24h, across all hosts, because the state dir is shared per user. | A lost `agCheckpoint` or `agOffset` reads as "no compaction" and re-baselines without a deny (D25); a lost `compactPending` drops one pending message. |
| **Parallel first calls after a compaction (Antigravity):** the model may issue several tool calls at once, and each hook call is its own process. | Only the call that claims the `CHECKPOINT` first denies; the others allow (spike C15 saw three denies with an unlocked store). |
| **Subagents get the same fixed message (D17).** The message names no run, so no subagent is ever told its parent's run (Q5's purpose). | A subagent is running no `/bkit-*` workflow, so the conditional half does not apply to it. |
| **Resume (Q6):** no host fires its compaction signal on a resume (spike C20: Claude `source: "resume"`, Codex `source: "resume"`, no OpenCode event, Cursor CLI only the Claude-compat `source: "load"`, no Antigravity `CHECKPOINT`). | A resume gets today's startup line. |
| **Sensitive files (Q7):** every hook, guard, registration and per-chat state edit is listed in Risks as an exact protected edit for the owner to approve at plan time. | The plan lists each one in `Sensitive-file changes` for the owner's approval at Gate 1; none is approved yet. |
| `BKIT_COMPACT_REREAD=off` is exported. | Claude, Codex, OpenCode and Cursor send today's rules-only compaction line, the Antigravity stand-in denies nothing, and the Antigravity compaction recommendation reads as it does today. Any other value leaves the wider message on. |
| A state file holds a body that is not a JSON object (torn by a crash, or hand-edited) when a JS hook merges into it. | The writer treats the body as empty, writes its own keys and still delivers its message; no hook throws. |
| A state path is a symbolic link, a FIFO or another non-regular file, or the state dir is not private to the user. | The read is refused as today, the hook falls back to its in-process state, the link target is never written, and the message is still delivered once. |
| A Cursor `postToolUse` arrives with no pending compaction and the session-start host record present. | The Cursor driver writes nothing to stdout, so the tool result is unchanged. |
| A Cursor `postToolUse` arrives and no state file exists (the session-start host write failed). | The driver sends today's startup rules line once with that tool result, as the Codex fallback does. |
| An Antigravity payload carries no `transcriptPath`, or the transcript is missing or unreadable. | The read guard allows the call and the stand-in sends nothing. |
| An Antigravity transcript is shorter than the stored `agOffset` (rewritten or replaced). | The stand-in re-baselines `agOffset` and `agCheckpoint` without a deny. |
| An Antigravity claim entry `<conversation id>.ckpt-<index>` already exists or cannot be created. | The call is allowed with no message; only the process that created the entry denies. |
| The state dir fails the trust check (not the user's, or group- or other-writable) when the Antigravity stand-in would claim a `CHECKPOINT`. | No claim entry is created, the dir stays empty, and the call is allowed with no `reason`. |
| An Antigravity transcript ends in a partial line, because the host is still writing a record when the hook reads. | The stand-in scans only up to the end of the last complete line and never moves `agOffset` past it, so a `CHECKPOINT` on the cut line fires on a later call once the line is complete. |
| The OpenCode read guard cannot write its read log, so the log stays in memory and its files' modification time never passes `compactedAt`. | The read guard resets a session at most once per `compactedAt` value in a process, so later repeat reads in that session still get the repeat-read note. |
| The Cursor IDE re-fires `sessionStart` after a summary without `"source":"compact"`. | The installed shell preflight would replace the state file and drop the `preCompact` re-arm, so the Cursor IDE route is recorded as "no route", with the fallback (Task 3). |
| The re-read estimate is exactly 40% of the window, or below it. | No warning: the warning needs the estimate to pass 40%. |
| `.agents/rules.md` or the packaged workflow source cannot be read, or a size read throws. | The warning is skipped, and the verb's exit code and output are unchanged. |
| An installed driver predates this change (a consumer that has not run `bkit upgrade`). | It keeps today's rules-only line and its whole-file writes, which is safe; `bkit check` reports the stale managed block. |
| A Cursor CLI (Grok Build) chat runs with `cursor_hook_entries` off, the default. | No `.cursor/hooks.json` entry runs, so the chat gets no post-compaction message; `providers.md` names the setting and this gap beside the Cursor CLI route. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md` § Tiers this project has. This repo marks `@live (golden)` "Not applicable" for CI, so the live host rows below are run by hand as `docs/testing.md` § Runner configuration describes for `tests/experiments/hooks/`: each reaches the real host and asserts a signal only the host can produce (the agent's own reads to the last line), and records its result and host version in `providers.md`.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| After a real compaction on Claude Code, codex-cli, OpenCode and Antigravity CLI `agy`, a chat running a `/bkit-*` workflow that is sent the fixed text re-reads its workflow file to its last line, runs `status resume` and carries on without first running Steps 1-2 again | @live (golden) | `.bkit/core/.bkit/providers.md` (live-check row; run from adapted copies of the spike probes in `docs/plans/202612/logs/1305-compaction-re-read/spike/`) | 1 |
| A Claude subagent whose own context compacts (`SessionStart` `source: "compact"` with `agent_id`) carries on with its task instead of starting a workflow | @live (golden) | `.bkit/core/.bkit/providers.md` (live-check row) | 1 |
| A Claude Code main chat that runs no `/bkit-*` workflow and is sent the fixed text after a real compaction re-reads `.agents/rules.md` and carries on with its task instead of starting a workflow | @live (golden) | `.bkit/core/.bkit/providers.md` (live-check row; adapted `spike/c2c3-claude-compact.sh`) | 1 |
| Cursor CLI: after `/compact` and after an automatic compaction, `preCompact` re-arms, the next `postToolUse` `additional_context` delivers the fixed text, and the agent re-reads its workflow file to its last line, runs `status resume` and carries on without first running Steps 1-2 again | @live (golden) | `.bkit/core/.bkit/providers.md` (live-check row; adapted `spike/c22-cursor-cli-rearm-reread.sh`) | 2 |
| Cursor IDE: `preCompact` carries the chat id after `/summarize` and after an automatic compaction, the next `postToolUse` `additional_context` reaches the model with the fixed text, the agent follows it as in the Cursor CLI row above, and whether `sessionStart` re-fires and `preToolUse` fires for `Read` | @live (golden) | `.bkit/core/.bkit/providers.md` (live-check row) | 3 |
| Antigravity App: the transcript records a `CHECKPOINT` after `/compact`, its location is known, and where it is found, the fixed text makes the agent re-read its workflow file to its last line, run `status resume` and carry on without first running Steps 1-2 again | @live (golden) | `.bkit/core/.bkit/providers.md` (live-check row) | 4 |
| The post-compaction constant names the workflow file and the run record with no run-specific value | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 5 |
| A Codex compaction sends the wider message by default and the rules-only line under `BKIT_COMPACT_REREAD=off` | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 5 |
| An OpenCode re-armed tool result sends the wider message by default and the rules-only line under `BKIT_COMPACT_REREAD=off` | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 5 |
| The rules-only compaction constants in the JS part and the shell part match byte for byte | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 5 |
| Under `/bin/bash`, the Claude and Cursor preflight drivers send the wider message on `"source":"compact"` as one JSON document and exit 0 | Integration | `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` | 5 |
| Under `/bin/bash`, a Claude compaction gets the wider message by default and the rules-only line under `BKIT_COMPACT_REREAD=off`, in one test | Integration | `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` | 5 |
| A resume, startup or clear session start keeps today's startup line on Claude | Integration | `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` | 5 |
| A resume, startup or clear session start keeps today's startup line on Codex | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 5 |
| Under `BKIT_COMPACT_REREAD=off`, the in-process compaction fallbacks (an unwritable state dir, and the catch path) also send the rules-only line | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 5 |
| `rulesCompactAdvice` keeps the state keys it does not own and clears `compactPending` | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 6 |
| `rearmRulesCompactAdvice` keeps the state keys it does not own and records `compactedAt` | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 6 |
| Delivering a pending compaction in `rulesReadAdviceOnce` keeps the state keys it does not own | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 6 |
| Each JS state write replaces the file through a rename, so no reader sees it truncated | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 6 |
| A symbolic-link state path or an untrusted state dir is still refused, and its target is never written | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 6 |
| A FIFO at the state path is refused by the writer without blocking, and the message is still delivered once | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 6 |
| A state body that is not a JSON object (a JSON array such as `[1]`) reads as empty on the host-merge write, so the rewritten file holds no `"0"` key and holds the writer's own keys | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 6 |
| A state file that cannot be overwritten in a read-only (still trusted) state dir still gets the compact message once through the in-process fallback | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 6 |
| A Claude-compat run under Grok (`GROK_SESSION_ID` set, `CURSOR_PROJECT_DIR` unset) sends the startup line and leaves the state file byte-identical, while a Cursor-entry run still records its host | Integration | `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` | 7 |
| A session-start hook that cannot write its host record still emits the advisory and exits 0 | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 7 |
| On OpenCode 2.x, a `session.compaction.ended` summary makes the read guard forget the session's reads | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 8 |
| On OpenCode 2.x, a read log that cannot be written makes the read guard reset at most once per compaction, so a later repeat read still gets the note | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 8 |
| The OpenCode read-guard block splices the rules part, and the Claude, Cursor and Codex blocks stay byte-identical | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 8 |
| Cursor: `preCompact` re-arms and the next `postToolUse` delivers the message once as `additional_context` | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 9 |
| Cursor: a `postToolUse` with no compaction sends nothing when the session-start record exists | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 9 |
| Cursor: a `postToolUse` with no state file sends today's startup line once, and the next one sends nothing | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 9 |
| Cursor: the `preCompact` re-arm keeps the session-start host record | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 9 |
| Cursor: under `BKIT_COMPACT_REREAD=off` the delivered line is the rules-only one | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 9 |
| Cursor: the driver fails open on malformed stdin, exits 0 and prints nothing | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 9 |
| The hook templates that splice parts include the new Cursor rules driver, the test name carries no hook count, and every generated hook parses | Unit | `.bkit/core/engine/render/parts.test.ts` | 9 |
| Cursor `hooks.json` registers `bkit-rules.cjs` on `preCompact` and `postToolUse`, neither `failClosed` | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 10 |
| `bkit check` requires `.cursor/hooks/bkit-rules.cjs` on a Cursor install | Integration | `.bkit/core/engine/commands/install/check.integration.test.ts` | 10 |
| `bkit upgrade` adds `.cursor/hooks/bkit-rules.cjs` and its two `hooks.json` entries to an existing Cursor install | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 10 |
| Antigravity: the first read-guarded call after a new `CHECKPOINT` is denied once with the message as `reason` | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 11 |
| Antigravity: the retry and later calls are allowed after the `CHECKPOINT` is claimed | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 11 |
| Antigravity: of three parallel first calls after a `CHECKPOINT`, exactly one is denied | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 11 |
| Antigravity: a missing `agCheckpoint` or `agOffset`, or a transcript shorter than `agOffset`, re-baselines (writes `agOffset` and `agCheckpoint`) with no deny, and the next new `CHECKPOINT` is then denied once with the fixed text | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 11 |
| Antigravity: with a readable `transcriptPath`, a new `CHECKPOINT` is denied once with the fixed text (control); the same setup with a missing `transcriptPath` or an unreadable transcript allows the call with no message | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 11 |
| Antigravity: a new `CHECKPOINT` the call claims is denied once with the fixed text (control); the same setup with a claim entry that exists already or cannot be created allows the call with no message | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 11 |
| Antigravity: a `CHECKPOINT` before `agOffset` never fires again, and `agOffset` advances only to the end of the last complete line, so a `CHECKPOINT` on a torn last line fires once the line is complete | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 11 |
| Antigravity: in a trusted state dir a new `CHECKPOINT` gets one claim entry and one deny with the fixed text (control); a state dir that fails the trust check gets no claim entry, and the call is allowed with no `reason` | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 11 |
| Antigravity: by default a new `CHECKPOINT` is denied once with the fixed text (control), and `BKIT_COMPACT_REREAD=off` turns the stand-in off | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 11 |
| Antigravity: the stand-in's write records `agOffset` and `agCheckpoint` and keeps the state keys it does not own | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 11 |
| Antigravity: a new `CHECKPOINT` makes the read guard forget the conversation's reads | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 12 |
| Antigravity CLI `agy`: with the built stand-in installed, `/compact` then a read is denied once with the message and the agent re-reads its workflow file to its last line, runs `status resume` and carries on without first running Steps 1-2 again; the added latency per read-guarded call is measured, on a short and on a long conversation | @live (golden) | `.bkit/core/.bkit/providers.md` (live-check row; adapted `spike/c21-antigravity-standin-reread.sh`) | 13 |
| The re-read warning names the estimate and the window when the estimate passes 40% of the window | Unit | `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` | 14 |
| The re-read warning stays silent at 40% of the window and below | Unit | `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` | 14 |
| `rereadEstimate` sums the rules file and the packaged workflow source | Unit | `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` | 14 |
| A size read that throws skips the re-read warning | Unit | `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` | 14 |
| `workflows start` writes the `[bkit-workflows]` re-read warning to stderr above 40% and keeps its exit code | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 14 |
| `steps finish` writes the `[bkit-steps]` re-read warning to stderr above 40% and keeps its exit code | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 14 |
| Only an Antigravity recommendation, with `BKIT_COMPACT_REREAD` not `off`, gives the owner the fixed message to send after `/compact` | Unit | `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` | 15 |
| The engine reads the post-compaction constant from the hook part, never from a copy | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 15 |
| `steps finish` posts the fixed message inside an Antigravity compaction recommendation, and the agent's progress line does not carry it when the comment posts (settled Q5) | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 15 |
| When an Antigravity recommendation's comment is not posted (tracker `none` or a failed post), `steps finish` puts the fixed message in the agent's progress line instead (settled Q5) | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 15 |
| An Antigravity recommendation carried from an unposted step to the next posted step still carries the fixed message | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 15 |
| An installed driver from before this change (a managed block the new package did not render) is reported by `bkit check` as drift; covered by the existing `tampered gateguard.js INSIDE the managed block → check exits 1 (drift detected)` and `on main: hard-fails (exit 1) and names the bkit-managed-stale BLOCKER`, and shown on a real pre-change driver in the packed-tarball run | Integration | `.bkit/core/engine/commands/install/check.integration.test.ts` (existing cases, unchanged) | 18 |
| The rendered mirrors match their sources, and the changed docs pass the prose lint and the word ceiling | Static | `.bkit/providers.md`, `.bkit/core/.bkit/providers.md`, `docs/observability.md`, `docs/testing.md` and the re-rendered hook mirrors in `Breaking Changes & Naming Review` (checked by `bkit check`, `pnpm bkit:lint:prose`, `pnpm bkit:text:ceiling check`) | 18 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**Proposed names:**

<!-- prettier-ignore -->
| Name | Kind | Where |
| --- | --- | --- |
| The message text in Q2 A (no apostrophe) | Agent-visible fixed text | `RULES_COMPACT_ADVISORY` and `BKIT_RULES_COMPACT_ADVISORY` |
| `RULES_COMPACT_RULES_ONLY_ADVISORY`, `BKIT_RULES_COMPACT_RULES_ONLY_ADVISORY` | Constants holding today's rules-only compaction line | `session-rules-advisory.js`, `preflight-rules.sh` |
| `BKIT_COMPACT_REREAD` (`off` disables) | Environment variable, beside `BKIT_READGUARD` and `BKIT_COMPACTION_ADVICE` | both parts, the Antigravity read guard, `compaction-advice.ts` |
| `.cursor/hooks/bkit-rules.cjs` | New consumer-installed hook file (carries the `bkit-` prefix the Branding rule requires) | `.bkit/core/.cursor/hooks/` |
| `compactedAt`, `agCheckpoint`, `agOffset` | Keys in the OS-temp hook state file | `<os tmp>/bkit-rules-advisory-<uid>/<chat id>.json` |
| `<conversation id>.ckpt-<index>` | Claim entry, one per Antigravity compaction | same dir |
| `rulesCompactMessage`, `agCompactionReread`, `bkitCursorRules` | Hook functions (no `bkit` consumer prefix needed: hook internals) | the parts and drivers above |
| `rereadEstimate`, `rereadWarning`, `compactRereadMessage` | Engine functions | `compaction-advice.ts`, `run-facts.ts` |

**Breaking or visible changes:**

- Every host's post-compaction message changes from the rules-only sentence to the wider fixed text. `BKIT_COMPACT_REREAD=off` restores the old line.
- On Cursor, every tool call now also starts `node .cursor/hooks/bkit-rules.cjs` (`postToolUse`), which costs one short process per call (Task 2 records the added latency per call); neither new entry is `failClosed`, so a failing driver never blocks a call.
- On Antigravity, the first read-guarded call after a compaction is denied once with the message (new behaviour); the retry passes.
- The JS hooks replace the state file by rename on every write, so its inode changes; any outside tool that holds the file open sees the old body.
- On Antigravity, the steps-finish compaction recommendation gains one line with the fixed message: in the step's tracker comment when it posts, and in the agent's progress line when the comment is not posted (tracker `none` or a failed post).
- No database, route, API or layout change.

**Sensitive-file changes:** None of these is approved. Each waits for the owner's approval at plan review.

- `.bkit/core/hooks/session-rules-advisory.js`: the wider post-compaction constant and the rules-only constant, the `BKIT_COMPACT_REREAD=off` switch, merge-on-write by write-then-rename at the writes at `:158`, `:177`, `:206`, `:209` and `:215` (the temp-file name built from `process.pid`, `Date.now()` and `Math.random()`, never `crypto`, which the Codex and OpenCode hosts and the engine's `vm` context do not declare), and the `compactedAt` merge in `rearmRulesCompactAdvice`. It renders into the Codex, OpenCode and Antigravity rules hooks and, after this change, into the OpenCode and Antigravity read guards and the new Cursor rules driver.
- `.bkit/core/hooks/preflight-rules.sh`: the wider constant and the rules-only constant, the off switch, and the state-write skip under Grok (`GROK_SESSION_ID` set, `CURSOR_PROJECT_DIR` unset). It renders into the Claude and Cursor `bkit-preflight.sh`.
- `.bkit/core/.opencode/plugin/bkit-readguard.js`, inside its managed block only: declare `RULES_HOST`, splice `session-rules-advisory.js`, and reset a session's read log when the state file's `compactedAt` is newer than the log, at most once per `compactedAt` value in a process.
- `.bkit/core/.agents/plugins/bkit/hooks/bkit-readguard.cjs`, inside its managed block only: declare `RULES_HOST`, splice `session-rules-advisory.js`, and add the `CHECKPOINT` stand-in with its `O_EXCL` claim entry (D32), its scan capped at the last complete transcript line, its read-log reset and its fail-open deny-once. No `hooks.json` registration change.
- New `.bkit/core/.cursor/hooks/bkit-rules.cjs`: the Cursor `preCompact` re-arm and `postToolUse` delivery driver.
- `.bkit/shared/.cursor/hooks.json`: a second `preCompact` entry and a new `postToolUse` entry for `node .cursor/hooks/bkit-rules.cjs`, neither `failClosed`.
- `.bkit/core/engine/install/manifest.ts`: the `CURSOR_MANIFEST` entry that ships the new driver and makes `bkit check` require it (`findMissingOwnedHooks`).
- `.bkit/core/engine/install/modules/cursor.ts`: the hook loop that writes the new driver on install and upgrade.
- `.bkit/core/engine/commands/workflow/steps.ts` (it holds `gateChecks`, the step gates): the `prepareCompactionAdvice` call passes `compactMessage` and logs the re-read warning (Task 14), and `progressLine` takes the fixed message only when the comment is not posted (Task 15); `gateChecks` itself does not change.
- `slop-scan.config.json` and `.bkit/templates/slop-scan.config.json`: the `structure.duplicate-function-signatures` opt-out list gains `.bkit/core/.cursor/hooks/bkit-rules.cjs` (root only) and `**/.cursor/hooks/bkit-rules.cjs` (both), as every other rendered hook is listed.
- bkit's own installed copies, re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`, not edited by hand: `.claude/hooks/bkit-preflight.sh`, `.cursor/hooks/bkit-preflight.sh`, `.cursor/hooks/bkit-rules.cjs`, `.cursor/hooks.json`, `.codex/hooks/bkit-rules.cjs`, `.opencode/plugin/bkit-rules.js`, `.opencode/plugin/bkit-readguard.js`, `.agents/plugins/bkit/hooks/bkit-rules.cjs`, `.agents/plugins/bkit/hooks/bkit-readguard.cjs`.
- Unchanged sources whose rendered output changes through the parts: `.bkit/core/.codex/hooks/bkit-rules.cjs`, `.bkit/core/.opencode/plugin/bkit-rules.js`, `.bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs`, `.bkit/core/.claude/hooks/bkit-preflight.sh`, `.bkit/core/.cursor/hooks/bkit-preflight.sh`.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption (settled Q1 — where the Antigravity compaction check lives):** The check goes in the managed block of the Antigravity read guard, the one hook that runs it, and no new shared part is added (option B). The shared helper `.bkit/core/hooks/antigravity-hook.js` (option A) is spliced into 12 drivers on all five hosts, so a check placed there would need `session-rules-advisory.js` spliced into every one of those drivers for code only the Antigravity read guard runs, and #1290 — Guard hooks: refused reads, host plan files, Codex subagent retries (https://github.com/cbartens/bkit/issues/1290) edits that helper. The repo's parts test does not decide it: it only requires each part to be used at least twice, which both options meet. The place is the managed block of `.bkit/core/.agents/plugins/bkit/hooks/bkit-readguard.cjs`, beside `bkitAntigravityReadguard` (Tasks 11 and 12 as written). Step: 5 (fewest moving parts once built), on facts settled at step 3. Evidence: `rg -l --hidden 'BKIT_PART antigravity-hook.js' .bkit/core` (12 drivers under `.agents`, `.claude`, `.codex`, `.cursor` and `.opencode`); `.bkit/core/engine/render/parts.test.ts:108-119`; decision `1305-antigravity-standin-in-readguard-managed-block`. An owner answer overrides it. → **If** wrong (the owner picks the shared helper), Task 11 moves the stand-in function into `.bkit/core/hooks/antigravity-hook.js` and adds that file and its eleven other re-rendered hooks to `Sensitive-file changes`.
- **Q2 — The exact wording of the message [check this first]:** The owner approved the message's content on 26 December 2026 (decision `1305-reread-rules-workflow-then-run-record`): read the rules again, read the workflow file again to its last line, then find the place in the run's record and carry on without first running Steps 1-2 again. Only the exact wording is left to confirm. The text has no apostrophe, because the shell hook holds it in single quotes and the existing test that keeps the two copies equal stops at the first apostrophe. → The owner confirms the wording at plan review (it is owner-visible text, `Breaking Changes & Naming Review`).
  - A) Use the text below — the agent is told all three steps, in one fixed string that both parts hold.

    ```text
    [bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it. If you are running a /bkit-* workflow, read its workflow file again too, to its last line, continuing from where a read stops early. Then find your place with the `status resume` command its **Resume** rule names, or in the manager notes for /bkit-manage, and carry on from there without first running Steps 1-2 again.
    ```

  - B) Stop after the workflow file, with no place-finding sentence — the message is shorter, but the chat has to guess its step from the summary, or follows the **Resume** rule as written and meets its own lock in Step 1.
  - Recommended: A) — `Decision order` step 1: the owner's decision includes the third step, and B departs from it.
  - Default if unanswered: the plan assumes A.
- **Q3 — Who runs the two desktop-app checks:** Two of the live checks need a person at a desktop app: the Cursor IDE check and the Antigravity App check. An agent can run the four command-line hosts itself, but not these two. → The owner decides, through the manager in a managed run, because option B changes two success criteria.
  - A) The build stops once in Group 1 and asks the owner to run both desktop checks (Tasks 3 and 4) with the steps the tasks give, then carries on — Success criteria 2 and 3 are met as written; it costs one owner stop.
  - B) The build skips both and records the Cursor IDE and the Antigravity App as "not checked live", with the fallback and a deferral row — the run finishes unattended, but Success criterion 2 ("shown live ... on the Cursor IDE") and the App half of Success criterion 3 are no longer met, which is a scope change.
  - Recommended: A) — `Decision order` step 1: B drops part of two success criteria, and a scope change goes to the owner; step 6, goal **Quality code out**: a route claimed for a surface nobody ran is the false claim the spike already caught four times.
  - Default if unanswered: the plan assumes A.
- **Assumption (settled Q4 — which compaction recommendations carry the message):** Only the Antigravity recommendation gets the line to send after a manual compaction (option A). Success criterion 3 and the workstream title name only the Antigravity App fallback, and on OpenCode the hook already delivers the message itself, so the line would arrive twice there. Step: 3. Evidence: `docs/plans/202612/1305-compaction-re-read-design.md:496`. An owner answer overrides it. → **If** wrong (the owner wants it on every recommendation), Task 15 drops the `platform === "antigravity"` condition, OpenCode chats get the message twice after a manual compaction, and Task 15's tests assert the line on OpenCode too.
- **Assumption (settled Q5 by the managed-run manager — whether the agent also sees the line meant for after a compaction):** The line to send after `/compact` goes in the tracker comment when that comment posts, and the agent's progress line then stays as it is today. When the comment is not posted (tracker `none`, which is the default, or a failed post), the progress line carries the line instead, because otherwise the owner would never see it. The tracker comment gets the recommendation at `.bkit/core/engine/commands/workflow/steps.ts:2392-2393`, but the progress line gets it only on the advised path (`:2481-2486`), and `commentPosted` (`:2420`) tells the two cases apart (Task 15). Step: 1 (keeps Success criterion 3's fallback reaching the owner on every consumer), then 6. Goal: **Fewer tokens** (in the normal posted case the agent reads none of the extra text). Evidence: `.bkit/core/engine/commands/workflow/steps.ts:2392-2393`, `:2420`, `:2481-2486`; `.bkit/core/.bkit/trackers.md:14` (`none` is the default). An owner answer overrides it. → **If** wrong (the owner wants it in both places every time), Task 15 appends the follow-up to `progressLine` whether or not the comment posts, and its posted-recommendation test asserts the line in both places.
- **Assumption [check this first]:** On the Antigravity App, the read guard's `PreToolUse` payload carries `transcriptPath` as it does on `agy` 1.6.4 (design-spike C15). → **If** wrong, the stand-in sees no transcript on the App, sends nothing there, and the App relies on the fallback line only; Task 4 records which, and `providers.md` says so.
- **Assumption:** The Cursor `postToolUse` payload carries the same `conversation_id` as `preCompact` (spike C7 proved it for `preCompact` only). → **If** wrong, the re-arm and the delivery key different state files and nothing is delivered; Tasks 2 and 3 catch it before Task 9, and the surface is recorded as "no route".
- **Assumption:** The JS state writer moves to write-then-rename (a temporary file in the same private dir, then a rename over the state file), which the design left to the plan (WS-1, Risks "Hook writes can race"). The shell writer already works this way (`preflight-rules.sh:37-40`). → **If** wrong (the owner prefers in-place writes), Task 6 keeps `O_TRUNC` and a reader can still see an empty file mid-write, which a merge then reads as "no keys".
- **Assumption:** The temporary file's name is made unique from `process.pid`, `Date.now()` and `Math.random()`, not from `crypto`, because the Codex rules hook, the OpenCode rules hook, the OpenCode read guard and the engine's `advisoryHook` `vm` context (`run-facts.ts:744-760`) declare only `fs`, `os` and `path` (decision `1305-js-temp-name-without-crypto`). → **If** wrong (two writers pick the same name), the `O_EXCL` create fails, the hook falls back to its in-process state and still delivers the message once; a `crypto` call instead would throw inside the fail-open `catch` and silently drop the state write on three hosts.
- **Assumption:** The shell-part tests (design D24 names "a Bats test") extend `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts`, which already spawns both rendered drivers, and run them under `/bin/bash` (bash 3.2 on macOS) instead of adding a new `.bats` file. → **If** wrong, the same cases move to a new `tests/shell/bkit-preflight-rules-compact.bats`; the behaviour tested is the same.
- **Assumption:** The comment headers above `// bkit:start` in the OpenCode and Antigravity read-guard templates stay as they are, because that text is consumer-owned after install and bkit's own mirror would need a hand sync; their sentence that the log is never cleared on a summary is corrected in `providers.md` § ReadGuard, the one home for host facts. → **If** wrong, a reader of an installed driver's header sees one stale sentence; no behaviour changes.
- **Assumption:** The Antigravity stand-in runs whatever `BKIT_READGUARD` says, because it delivers the rules message, not a repeat-read note; only `BKIT_COMPACT_REREAD=off` turns it off (Success criterion 6). → **If** wrong, `BKIT_READGUARD=off` would also have to silence it, and `providers.md` would list that.
- **Assumption:** Every grill answer Q1-Q7 and the design's settled questions 3, 5, 6 and 7 stand as the manager answered them (design § Risks & Open Questions); the owner has confirmed none of them. → **If** the owner overrides one at plan review, the tasks that build on it change before Group 2 starts.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest approach — the issue's `Smallest fix`:** add one fixed sentence to the shared post-compaction message, which reaches Claude, Codex and OpenCode with no new state, then verify Cursor after #1289 and leave Antigravity documented as having no route. It leaves out the Cursor driver, the Antigravity stand-in, the OpenCode 2.x and Antigravity read-guard resets, the re-read size warning, the Antigravity fallback line and the off switch. It gives up Success criteria 2, 3, 4 (OpenCode 2.x would still flag the re-reads as repeats) and 6. The source design settles the size: its `Approaches Considered` row "One fixed sentence added to the shared message, no record" is `KEPT` as the message (D31), with the Cursor and Antigravity routes, the resets and the estimate "layered on", and the owner accepted that design with Q153 A (decision `1305-owner-accepts-reviewed-v3-design-over-spike-fail`). The plan takes the design's scope, not the smallest approach.
- **Antigravity stand-in in the shared helper `antigravity-hook.js` (Q1 A):** not recommended. `Decision order` step 5: the helper is spliced into 12 drivers on all five hosts, so the stand-in there would need `session-rules-advisory.js` spliced into all 12 for code only the Antigravity read guard runs, and #1290 edits the same helper. `.bkit/core/engine/render/parts.test.ts:108-119` only requires each part to be used at least twice, so it rules out neither option. Rejected: settled as Q1 B (step 5, decision `1305-antigravity-standin-in-readguard-managed-block`).
- **In-place `O_TRUNC` state writes:** rejected for write-then-rename. Step 2: the shell writer already writes a temporary file and renames it (`preflight-rules.sh:37-40`). Step 5: with merge-on-write, a reader that hits the truncated moment reads no keys and writes back a body without them. Decision `1305-js-state-writer-write-then-rename`.
- **Composing the wider message at run time from two pieces:** rejected for two literal constants per part. Step 3: the equality tests and the engine's `advisoryHook` loader read the constants as literals. Decision `1305-off-switch-keeps-rules-only-constant`.
- **A new Bats file for the shell part (design D24's wording):** rejected for extending `preflight-sh.integration.test.ts` under `/bin/bash`. Step 3: that file already renders and spawns both drivers, so a second harness would duplicate it. Decision `1305-shell-tests-extend-preflight-integration`.
- **Importing `run-facts.ts` from `compaction-advice.ts` for the fallback line:** rejected. Step 3: `compaction-advice.ts` is documented as a leaf below `run-facts.ts` and `steps.ts`, and `run-facts.ts` imports it; `steps.ts` passes the constant in instead. Decision `1305-estimate-and-fallback-stay-in-compaction-leaf`.
- **Stopping the message after the workflow file (Q2 B):** not recommended. Step 1: the owner's decision `1305-reread-rules-workflow-then-run-record` includes the place-finding step. Left open for the owner as Q2.
- **Re-reading the run's input file as well:** rejected. Step 1: the owner's decision `1305-reread-rules-workflow-then-run-record` leaves it out. Mostly subagents read it, and it is large; the design's D31 gives the reasons and the measured sizes.
- **The fallback line on every recommend-once host (Q4 B):** not recommended. Step 3: Success criterion 3 and WS-12 scope it to the Antigravity App; OpenCode's hook already delivers the message. Rejected: settled as Q4 A (step 3, `docs/plans/202612/1305-compaction-re-read-design.md:496`).
- **Skipping the two desktop-app checks (Q3 B):** not recommended. Step 1: it removes part of Success criteria 2 and 3, a scope change for the owner. Left open for the owner as Q3.
- **`node:crypto` for the temporary file's name:** rejected for `process.pid`, `Date.now()` and `Math.random()`. Step 3: three of the hosts that splice the part, and the engine's `vm` context, declare no `crypto` (`.bkit/core/.codex/hooks/bkit-rules.cjs:39-41`, `.bkit/core/.opencode/plugin/bkit-rules.js:32-34`, `.bkit/core/.opencode/plugin/bkit-readguard.js:36-38`, `run-facts.ts:744-760`); step 5: declaring it in four more places adds moving parts, and `O_EXCL` already refuses a clash. Decision `1305-js-temp-name-without-crypto`.
- **Cursor fallback where no route works:** the owner sends the fixed text in the chat by hand after the summary, as `providers.md` then says. Step 3: the Antigravity recommendation's line (Q4 A) is not shown on Cursor, which has no steps-finish compaction recommendation. Decision `1305-cursor-no-route-fallback-owner-sends-text`.
- **The fallback line in the agent's progress line on every step (Q5 B):** not recommended. Step 6, goal **Fewer tokens**: when the comment posts, the agent would read the re-read instruction before any compaction. **The fallback line in the tracker comment only (Q5 A):** rejected too. Step 1: on a tracker-`none` consumer (the default, `.bkit/core/.bkit/trackers.md:14`) or after a failed post, the owner would never see the line, which breaks Success criterion 3. Settled by the managed-run manager: the comment carries the line when it posts, and the progress line carries it when the comment is not posted (step 1, then step 6, goal **Fewer tokens**).
- **Recording "no route" when a Cursor route delivers but the agent ignores the text:** rejected. Step 2: WS-13 already stops for the owner on a text failure, and the landing review asked WS-8 to match it. Decision `1305-ws8-cursor-text-failure-stops-for-owner`.
- **Future phase:** an automated cross-host compaction canary (`1305-cross-host-compaction-canary`), re-reading from the current step only (`1305-reread-from-current-step`) once #1301's compaction counts show how often workers compact, and cataloguing the advisory sentences in `.bkit/instructions.md` § Hook Text (`1305-hook-text-catalog-rules-advisory`).

## Out of Scope

The issue has no `Out of Scope` section; its `Constraints and non-goals` and the design's `Out of Scope` give the items below, each word for word from the design.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| **The `/bkit-manage` re-read line.** The fixed message covers `/bkit-manage` by name and sends it to its manager notes. #1073 still carries its own line in the manager's header, in the same order, and neither issue waits for the other. | `Exempt`: the fixed message already covers a manager chat; the header line only adds to that. | #1073; `docs/deferrals.jsonl` key `1305-bkit-manage-reread-line`. |
| **Counting compactions and warning on too many** (#1301), and **compaction thresholds** (#1132, #690). Both are owned by their own open issues. The re-read size estimate and warning (D26) stay in scope. | `Exempt`: the issue's non-goals name both; the estimate meets Success criterion 6 without them. | #1301, #1132, #690; key `1305-compaction-count-warning`. |
| **Re-reading only from the step the chat had reached.** It could cut the re-read to the header plus the current step and later steps. Q2 picks the whole file (a partial read can miss a loop-back step), so this is deferred. | `Exempt`: a later token saving; the whole-file re-read meets Success criteria 1 and 4. | Future phase; key `1305-reread-from-current-step`. |
| **Antigravity App `swarm` workers.** They run no workspace-plugin hook at all (`.bkit/core/.bkit/providers.md` § Rules-read advisory, the existing documented limit), so no route exists to add. | `Exempt`: no hook runs there, so nothing in this plan can reach them. | #1356; key `1305-antigravity-swarm-workers-no-reread`. |
| **The Windows state-dir mismatch.** The JS state dir drops the uid suffix when `process.getuid` is missing (`session-rules-advisory.js:19-22`), while the shell dir always adds `-$(id -u)` (`preflight-rules.sh:29-30`). It predates this design, and the fixed message does not depend on it. | `Exempt`: it fails safe and the message does not depend on it. | Host-record work; key `1305-windows-state-dir-mismatch`. |
| **Cataloguing the rules-read advisory sentences in `.bkit/instructions.md` § Hook Text.** The section lists only GateGuard, ReadGuard and Guardrails messages today (`.bkit/instructions.md:22`); the gap predates this design. | `Exempt`: the catalogue is a copy for reference; the parts stay the one home of the text. | Instructions tooling; key `1305-hook-text-catalog-rules-advisory`. |
| **An automated cross-host compaction canary.** No CI job can drive five hosts through a real compaction. The run-time signal here is the existing chat statistics plus a per-release recheck (D30); a canary is its own cycle. | `Exempt`: plan-sized — a new CI harness running five host CLIs with live credentials, forcing compactions and parsing five transcript formats, and two GUI surfaces no CI job can drive. | Own cycle; key `1305-cross-host-compaction-canary`. |
| **The design's Process Sketch still says the compaction recommendation "carries the estimate in its output".** D20 and the design's second revision moved the estimate to a stderr warning, and the plan follows D20 and WS-4 (Task 14); the stale line sits in the design (`docs/plans/202612/1305-compaction-re-read-design.md:59`), not in this plan. | `Exempt`: a wording fix in the landed design, which this plan does not edit; the plan's own text already matches D20. | A design touch-up; key `1305-design-estimate-output-wording`. |
| **A merging shell host-record writer.** Making `bkit_record_host` merge keys instead of replacing the file would retire the Grok-specific skip and the Cursor IDE `sessionStart` re-fire risk, but the shell part cannot parse JSON (decision `700-session-start-rules-read-advisory`). | `Exempt`: plan-sized — it needs a JSON merge in a bash 3.2 part with no `python3` and no `node`, or a move of the Claude and Cursor host record to a JS hook, which is a new architecture for two hosts' session start. | Own cycle; key `1305-merging-shell-host-record-writer`. |
| **`docs/security.md` does not describe the per-user OS-temp hook state dir.** The stand-in's claim entries and the rename temp files widen what lives there, so a short trust-boundary line for that dir could be added; the plan keeps every existing trust check on each new write (`Security & Privacy`). | `Exempt`: the gap predates this design, and the dir's trust checks are documented in `providers.md` § Rules-read advisory and enforced in `session-rules-advisory.js`. | A separate docs change; key `1305-security-doc-hook-state-dir`. |

Two more design items are ruled out, not deferred, so they have no deferral row: **naming the run's exact files in the message** (the owner's answer Q152 B, decision `1305-compaction-message-stays-fixed-text`, which records it as the rejected alternative) and **a copy of the workflow prompt in the run's logs** (the issue's constraint: a copy is large, is committed and goes stale when `dev` changes the workflow mid-run).

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| `writeRulesStateFile` opens the state file `O_WRONLY` without `O_NONBLOCK`, so a FIFO at the state path hangs `rulesCompactAdvice` and `rearmRulesCompactAdvice` | `docs/deferrals.jsonl` `947-compaction-agents-skip-challenge-low-bkit-core-hooks-session-rules-advisory-js-79` (OPEN, `low-severity`) | Task 6 rewrites this writer to write-then-rename: it checks the state path with `lstat` and refuses a non-regular one before any open, so the hang goes away with the rewrite, and Task 6's own FIFO test covers the new writer | Needs a human decision only on the ledger: whether the ship step closes the 947 row once Task 6 lands; the code and its test are already part of Task 6. |
| Check a chat's context size mid-step through host hooks | `docs/deferrals.jsonl` `1198-compaction-advice-mid-step-hooks` (OPEN, `scope-declared`) | The Antigravity stand-in reads the transcript in a hook, though only for `CHECKPOINT` records | Keep deferred: the stand-in reads no size, and decision `1198-compaction-advice-at-steps-finish-only` stands. |
| A scheduled canary for Antigravity transcript-format changes | `docs/deferrals.jsonl` `1198-antigravity-transcript-format-canary` (OPEN, `hard-blocked`) | The stand-in depends on the transcript's `CHECKPOINT` record shape | Keep deferred; it shares a harness with `1305-cross-host-compaction-canary`, so plan the two together. |
| Read a live Cursor chat's context size | `docs/deferrals.jsonl` `1198-cursor-live-context-size-source` (OPEN, `hard-blocked`) | The new Cursor driver runs on every `postToolUse` | Keep deferred: the payload carries no token count. |
| Live Cursor checks of `hooks.json` and the owner-answer prompt left to the owner | `docs/deferrals.jsonl` `1289-live-cursor-checks-deferred-to-owner-use` (OPEN, `hard-blocked`) | Tasks 2 and 3 run live Cursor sessions with this repo's `hooks.json` | Needs a design decision: the owner can run those checks in the same Task 3 session if he chooses; otherwise keep deferred. |
| The #1289 holistic gate stays red on git timeouts under load | `docs/failures.jsonl` `1289-holistic-gate-git-timeouts-and-red-dev` (OPEN) | The group gates of this build run the same suites | Keep separate; note it if a gate here reds on git timeouts. |
| Guard-hook changes to refused reads, host plan files and Codex subagent retries | #1290 (open, queued build) | `providers.md`, `readguard-parity.integration.test.ts`, `antigravity-hook.js` | Keep separate; order the two builds (`Pre-Flight / Dependencies`). |
| Antigravity swarm workers run without bkit's guards | #1356 (open) | `providers.md`; the swarm-worker limit above | Keep separate. |
| Cursor CLI (Grok Build) skips bkit's shell hooks and Cursor agents | #1357 (open) | `providers.md`, the installed `.cursor/hooks.json`; the default `cursor_hook_entries` off gap in `Edge Cases` | Keep separate; if #1357 turns hook entries on by default, the Cursor CLI route here reaches every chat with no further change. |
| Cursor doc links in `providers.md` now redirect to docs.grok.com | `docs/deferrals.jsonl` `1198-cursor-docs-moved-to-grok-build` (TRIAGED) | Tasks 2, 3 and 16 rewrite Cursor lines in `providers.md` | Keep separate under #690 unless the human pulls it in. |
| The JSON drift advisory fires for an uninstalled host's `.cursor/hooks.json` | `docs/deferrals.jsonl` `1041-json-drift-paths-not-gated-on-installed-host` (OPEN, low) | Task 10 adds two entries to the installed `.cursor/hooks.json` | Keep separate. |
| Token counts for Cursor runs | `docs/deferrals.jsonl` `688-oos-cursor-token-counts` (OPEN) | The Cursor driver's `postToolUse` hook in Task 9 | Keep deferred: the payload carries no token count, as the `1198-cursor-live-context-size-source` row above says. |
| `/bkit-manage` on hosts other than the Claude desktop app | `docs/deferrals.jsonl` `260-manage-on-other-hosts` (OPEN) | The manager re-read line this plan parks as `1305-bkit-manage-reread-line` | Keep separate. |
| An agent rewriting `.cursor/cli.json` drops Cursor's hard-deny list | `docs/deferrals.jsonl` `1171-use-each-host-challenge-low-bkit-core-hooks-guardrails-tiers-js-1115` (OPEN, low) | The Cursor host files, loosely: Task 10 touches `.cursor/hooks.json`, not `cli.json` | Keep separate. |

The plan review read `related-deferrals.md` (32 of 42 lines kept) and `related-failures.md` (2 of 16 lines kept) only as far as the engine's truncated views showed, so this list may miss candidates from the dropped rows.

## Security & Privacy

- [ ] **New API Route** — not applicable: no route.
- [ ] **New DB Table/Column** — not applicable: no database. The three new keys sit in the existing per-user state file, which keeps today's controls: a dir the user owns with mode `0o700` and no group or other write (`isTrustedRulesStateDir`), files created `0o600`, `O_NOFOLLOW` on every open, and refusal of a symbolic-link or non-regular state path. The temporary file of each rename and each claim entry are created with `O_EXCL | O_NOFOLLOW` in that same trusted dir (Task 6, Task 11).
- [ ] **Role-Gated Mutation** — not applicable.
- [x] **User Input** — hook payloads are host input. Chat ids are reduced to `[a-zA-Z0-9_-]`, at most 128 characters (`rulesAdvisoryFile`'s rule), before they name a state file or claim entry. The Antigravity `transcriptPath` is only read, never written; the stand-in looks only for a `CHECKPOINT` record's `step_index`, and the message it sends is the fixed constant, so no transcript or payload text reaches the model through it. A malformed payload or state body fails open (`Edge Cases`).
- [x] **PII** — no transcript text, command line or path is stored or logged: the state file gains only two integers and a timestamp, the claim entry is empty, and the engine's stderr warning names only token counts and the window.
- [ ] **Redirect URL** — not applicable.
- [ ] **Webhook** — not applicable.
- [ ] **New Secret/Env Var** — `BKIT_COMPACT_REREAD` is a non-secret off switch, documented in `providers.md` beside `BKIT_READGUARD` and `BKIT_COMPACTION_ADVICE`; no env schema or secret store applies.

A deny-once that cannot be recorded would block every retry on Antigravity, so the stand-in claims before it denies and allows on every failure (D25).

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** the packages are declared, and the manifest and lockfile are in sync. The plan adds no dependency: the shared hook part uses only `fs`, `os` and `path` (no `crypto`, which three splicing hosts and the engine's `vm` context do not declare), the Antigravity read guard keeps the `node:crypto` it already imports, and the engine change uses `node:fs`.
- [ ] **Dependency Versions:** outdated dependencies and the toolchain and stack CLI versions are checked. `pnpm bkit:deps:outdated` (2026-12-26) lists `@types/node` 24.19.5 → 26.6.12 (dev), `cross-spawn` 7.1.2 → 8.0.0 and `vite` 6.4.6 → 8.4.4 (dev); none is on this plan's path, so none blocks the build. Toolchain: Node v24.22.0 (`.nvmrc` 24), pnpm 10.34.9, `/bin/bash` 3.2.57, Bats 1.14.0. Host CLIs match the spike's versions: Claude Code 2.1.358, codex-cli 0.179.0, OpenCode 2.6.5, `agy` 1.6.4, Grok Build 2.0.25 (`agent`, `cursor-agent`, `grok`). Desktop apps: Cursor 3.35.11, Antigravity 2.43.1 (newer than the 2.41.3 `providers.md` records, so Task 4 records the new version).
- [ ] **Existing-Solution Search (reuse over duplicate):** the in-repo, dependency and ecosystem searches are recorded in `Reuse Inventory`.
- [ ] **User Context:** access to the files is confirmed (the worktree `.worktrees/1305-compaction-re-read` on `dev` at `d470d0d3a`, all sources read), and missing user information is listed in `Open Questions & Assumptions` (Q3: the two desktop checks need the owner).
- [ ] **Project Context:** the relevant `docs/knowledge.jsonl` and `docs/decisions.jsonl` rows are read: `700-session-start-rules-read-advisory`, `1305-compaction-message-stays-fixed-text`, `1305-reread-rules-workflow-then-run-record`, `1305-owner-accepts-reviewed-v3-design-over-spike-fail`, `947-post-compaction-reminder-across-supported-hooks`, `readguard-repeat-read-hook`, `antigravity-advisories-deny-once`, `1198-compaction-advice-at-steps-finish-only`, and the knowledge rows `hook-driver-below-bkit-end-is-consumer-owned-so-install-never-updates-it` and `kn-hooks-sessionstart-stdout-is-one-json-document`.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed through the `.agents/docs.md` index, and the plan's strategy matches `docs/testing.md`. Each source is in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None. The issue's blocker #1289 is closed. No plan must finish first, but the builds below share files with this one and should be ordered (the manager orders them; none blocks this plan):

<!-- prettier-ignore -->
| Shared file | Also changed by | What this plan changes in it |
| --- | --- | --- |
| `.bkit/core/.bkit/providers.md` (and its mirror `.bkit/providers.md`) | #1290 (queued build), #1356 (open), #1357 (open) | § Rules-read advisory, § ReadGuard, § Context compaction, § Per-surface compaction behaviour (Tasks 1-4, 16) |
| `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | #1290 | new OpenCode 2.x and Antigravity compaction-reset cases (Tasks 8, 12) |
| `.bkit/shared/.cursor/hooks.json` (installed as `.cursor/hooks.json`) | #1357 (names the installed `.cursor/hooks.json`) | two new `bkit-rules.cjs` entries (Task 10) |
| `.bkit/core/hooks/antigravity-hook.js` | #1290 | nothing (settled Q1 B puts the stand-in in the Antigravity read guard) |

### Conditional

- [ ] **Secrets & Env Vars:** not triggered — no credential, secret or service account. The only new variable is the off switch `BKIT_COMPACT_REREAD`, which holds no secret.
- [ ] **Schema State:** not triggered for `docs/data-schema.md` — the new keys live in the per-user OS-temp hook state file, which that document does not cover (`Data Schema Integration`).
- [ ] **Architecture & UI:** the topology is checked against `docs/architecture.md` § File placement: the new Cursor driver goes under `.bkit/core/.cursor/hooks/`, named for its host event family as the Codex twin `bkit-rules.cjs` is. No UI.
- [ ] **Observability:** the two new stderr warning lines follow `docs/observability.md` § Log Format (the `[bkit-workflows]` and `[bkit-steps]` prefixes come from `logTag` in `.bkit/core/engine/commands/lib.ts:469`); Task 17 adds their grep patterns.
- [ ] **Deployments & Setup:** not triggered — no release, CI or branch behaviour change, and no local-setup change.
- [ ] **Notifications:** not triggered — no alert or toast.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed.

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Index | `.agents/docs.md` | yes | `.agents/docs.md` § Universal Documents, § Project Documents | covered | None. |
| architecture | `docs/architecture.md` | yes — new hook driver and engine code | `docs/architecture.md` § File placement ("Shared hook source and host-specific hook drivers") | covered | None: the Cursor driver goes in `.bkit/core/.cursor/hooks/`; the Antigravity stand-in stays in the host's own managed block (Q1 B), so no new part kind is added. |
| technology | `docs/technology.md` | yes — Node hooks, Bats, Vitest | `docs/technology.md` § Stack, § Conventions ("Test placement") | covered | None: no new library; tests follow the `*.test.ts` / `*.integration.test.ts` naming. |
| security | `docs/security.md` | yes — hooks write per-user temp state and can deny tool calls | `docs/security.md` § Trust boundaries ("CLI and project hooks"), § Untrusted Content & Prompt Injection, § PII | partial | The doc does not describe the per-user OS-temp state dir; its trust checks live in `session-rules-advisory.js` (`isTrustedRulesStateDir`, `O_NOFOLLOW`). The plan keeps those checks on every new write and claim (`Security & Privacy`), and Task 11 tests that a claim refuses an untrusted dir; a trust-boundary line for the dir in `docs/security.md` is `Out of Scope` (`1305-security-doc-hook-state-dir`). The design's stale `docs/security.md:22` "Cursor runs no bkit hook" line is no longer in the file (fixed under #1289), so no action. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Tiers this project has, § Where tests live, § Which tier does a behaviour need?, § Test first, § Runner configuration (`tests/experiments/hooks/`), § Key test files | covered | @live is "Not applicable" in CI; the live host rows run by hand and record into `providers.md`. Task 17 updates the Key test files rows. |
| observability | `docs/observability.md` | yes — two new stderr lines | `docs/observability.md` § Log Format, § `[bkit-steps]` prefix, § `[bkit-workflows]` prefix | covered | Task 17 adds the two re-read warning grep patterns. |
| data schema | `docs/data-schema.md` | no — the new keys live in an OS-temp hook file, not in a checkout, Git or harvest record | `docs/data-schema.md` § Overview | none | The OS-temp hook state is documented in `providers.md` § Rules-read advisory (Dedup scope), its one home; no action in `data-schema.md`. |
| deployments | `docs/deployments.md` | no — no release, CI or branch change | none | none | None. |
| design | `docs/design.md` | no — no UI | none | none | None. |
| noise | `docs/noise.md` | no — no log level or alert threshold changes | none | none | None. |
| setup | `docs/setup.md` | no — no local-setup change | none | none | None. |
| capabilities | `docs/capabilities.md` | yes — reuse search | `docs/capabilities.md` § Architecture — modules (`compaction-advice` node) | partial | The register is generated by graphify and lists modules, not hook parts; the landing chore `pnpm bkit:graph:refresh` regenerates it (Task 18). |
| areas | `docs/areas.md` | yes — scope check | `docs/areas.md` § Delivery and ownership (Core row) | covered | None: hooks are Core's. |
| host facts | `.bkit/core/.bkit/providers.md` | yes — the one home for host routes | § Rules-read advisory, § ReadGuard, § Context compaction, § Per-surface compaction behaviour, § Guardrails | covered | Tasks 1-4 and 16 rewrite these sections (Success criterion 5). |
| hook text catalog | `.bkit/instructions.md` | yes — checked whether the advisory is catalogued | `.bkit/instructions.md` § Hook Text (line 22 index row) | none | The section catalogues only GateGuard, ReadGuard and Guardrails text; adding the rules advisory stays deferred (`1305-hook-text-catalog-rules-advisory`, `Out of Scope`). |
| migrations | `docs/migrations.md` | yes — checked whether a driver migration is needed | `docs/migrations.md` rows 21-25 (retired drivers, moved hook entries) | covered | None: every behaviour change sits inside a managed block, and the Cursor driver is a new file (D22). |
| ledgers | `docs/decisions.jsonl`, `docs/knowledge.jsonl`, `docs/deferrals.jsonl`, `docs/failures.jsonl` | yes | rows listed in `Pre-Flight / Dependencies` (Project Context) and `Suggested Scope Expansion` | covered | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit has no database. The feature reads and writes the existing per-chat hook state file `<os tmp>/bkit-rules-advisory-<uid>/<chat id>.json` (capped at 4096 bytes by `readRulesStateFile`), which lives in OS temp, never in the repo, and which `docs/data-schema.md` does not cover; `providers.md` § Rules-read advisory is its home. The engine reads only file sizes and the existing `package.json` setting `bkit.providers.autoCompactWindow`.

### Data Schema Usage

- **Input (Read):** hook state keys `at`, `host`, `compactPending`; the new `compactedAt` (OpenCode read guard), `agCheckpoint` and `agOffset` (Antigravity stand-in); the Antigravity transcript `transcript.jsonl` at the payload's `transcriptPath`, from `agOffset` to its end; byte sizes of `.agents/rules.md` and `.bkit/core/workflows/bkit-{workflow}.md`; `bkit.providers.autoCompactWindow` through `readBkitConfig`.
- **Output (Write):** the merged hook state file (every JS writer); one `<conversation id>.ckpt-<index>` claim entry per Antigravity compaction in the same dir, removed by the existing 24h clean-up `rulesAdvisoryGc`; one stderr warning line per verb call above 40%. No `status.jsonl` row, no output field and no ledger row (D20).

### Data Schema Changes

None in `docs/data-schema.md`. In the OS-temp hook state file (documented in `providers.md` § Rules-read advisory, Dedup scope):

- **ADD:** `compactedAt` (Unix ms; written by `rearmRulesCompactAdvice`).
- **ADD:** `agCheckpoint` (integer, the `step_index` of the last `CHECKPOINT` handled; Antigravity stand-in only).
- **ADD:** `agOffset` (integer, the transcript byte offset read so far; Antigravity stand-in only).
- **MODIFY:** every JS write keeps the keys it does not own; the delivery writes (`rulesCompactAdvice`, the pending branch of `rulesReadAdviceOnce`) drop `compactPending`.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Wider post-compaction message, JS side | `.bkit/core/hooks/session-rules-advisory.js` | `rg -l 'RULES_COMPACT_ADVISORY\|BKIT_RULES_COMPACT_ADVISORY'` (10 files: the two parts, their renders, `providers.md`, the integration test) | `RULES_COMPACT_ADVISORY` — the rules-only compaction line | EXTEND | The constant becomes the wider literal; a new literal `RULES_COMPACT_RULES_ONLY_ADVISORY` keeps today's text for the off switch. |
| Wider post-compaction message, shell side | `.bkit/core/hooks/preflight-rules.sh` | same search | `BKIT_RULES_COMPACT_ADVISORY` | EXTEND | Same two literals (`BKIT_RULES_COMPACT_ADVISORY`, `BKIT_RULES_COMPACT_RULES_ONLY_ADVISORY`), equal to the JS ones by the existing parity test plus one new one. |
| Off switch `BKIT_COMPACT_REREAD=off` | `.bkit/core/hooks/session-rules-advisory.js`, `.bkit/core/hooks/preflight-rules.sh` | `rg -l 'BKIT_COMPACT_REREAD' .bkit/core .bkit/shared` (none); known hit `rg -l BKIT_READGUARD .bkit/core/hooks` (`readguard-engine.js`) | `BKIT_READGUARD=off`, `BKIT_COMPACTION_ADVICE=off` as precedents | EXTEND | One `process.env` / shell variable check in each part picks the rules-only literal. |
| Merge-on-write and write-then-rename state writer | `.bkit/core/hooks/session-rules-advisory.js` (`writeRulesStateFile`, `readRulesStateFile`) | Read of the four writes at `:158`, `:177`, `:209`, `:215`; shell writer `preflight-rules.sh:37-40` | `writeRulesStateFile` (in-place `O_TRUNC`), `rulesStateBody` | EXTEND | Add a merge helper that reads, keeps unowned keys, drops the writer's cleared keys and writes a temp file then renames; keep `isTrustedRulesStateDir`, `O_NOFOLLOW` and the non-regular refusal. |
| `compactedAt` on re-arm | `.bkit/core/hooks/session-rules-advisory.js` (`rearmRulesCompactAdvice`) | Read of the function; callers `rg -n rearmRulesCompactAdvice .bkit/core` (OpenCode `bkit-rules.js`, now also the Cursor driver) | `rearmRulesCompactAdvice` | EXTEND | Merge `compactedAt` with `compactPending`. |
| State-write skip under Grok | `.bkit/core/hooks/preflight-rules.sh` (`bkit_record_host`) | Read of `bkit_record_host`; spike `spike/c9b-claude-preflight-under-grok.sh` | `bkit_record_host` | EXTEND | Return before the write when `GROK_SESSION_ID` is set and `CURSOR_PROJECT_DIR` is unset. |
| Codex and Claude delivery | `.bkit/core/.codex/hooks/bkit-rules.cjs`, `.bkit/core/.claude/hooks/bkit-preflight.sh` | Read of both drivers and their part lines | Both already deliver the compaction constant | USE | No driver change; the spliced parts carry the new text. |
| OpenCode delivery | `.bkit/core/.opencode/plugin/bkit-rules.js` | Read of the driver; `session.compaction.ended` subscription in `setup(ctx)` | Re-arm on 1.x and 2.x already wired | USE | No driver change. |
| OpenCode 2.x read-guard reset | `.bkit/core/.opencode/plugin/bkit-readguard.js` (managed block `:32-71`), `resetReadLog` in `.bkit/core/hooks/readguard-engine.js:189` | `rg -n --hidden 'BKIT_PART (readguard-engine\|session-rules-advisory)'` (the OpenCode read guard splices the engine only) | `resetReadLog`, `readRulesStateFile` | EXTEND | The block splices `session-rules-advisory.js` and resets a session's log when `compactedAt` is newer than its newest read-log file; `readguard-engine.js` stays unchanged. |
| Cursor delivery driver | `.bkit/core/.cursor/hooks/bkit-rules.cjs`, and its rendered copy `.cursor/hooks/bkit-rules.cjs` | `ls .bkit/core/.cursor/hooks/` (gateguard, guardrails, preflight, readguard); `rg -n --hidden 'BKIT_PART session-rules-advisory.js'` (Codex, OpenCode, Antigravity rules hooks only); `rg -n --hidden 'postToolUse' .bkit/core/.cursor .bkit/shared/.cursor` (none) | `bkit-readguard.cjs` (Cursor), `bkit-preflight.sh` (Cursor), the Codex `bkit-rules.cjs` as a model | NEW | Reason (b): adding the part to Cursor's `bkit-readguard.cjs` breaks the byte-identical Claude, Cursor and Codex read-guard blocks that `readguard-parity.integration.test.ts` ("the claude, cursor and codex blocks are byte-identical") asserts; `bkit-preflight.sh` runs only on `sessionStart`, which does not re-fire after a summary (spike C4), and cannot parse the JSON state (decision `700-session-start-rules-read-advisory`). |
| Cursor registration | `.bkit/shared/.cursor/hooks.json` | Read of the file; `CURSOR_HOOK_EVENTS` in `.bkit/core/engine/install/manifest.ts:374` lists `preCompact` and `postToolUse` | Existing `preCompact` entry for the read guard | EXTEND | Add a `preCompact` and a `postToolUse` entry for `node .cursor/hooks/bkit-rules.cjs`, neither `failClosed`. |
| Cursor install, upgrade and `bkit check` coverage | `.bkit/core/engine/install/manifest.ts` (`CURSOR_MANIFEST`), `.bkit/core/engine/install/modules/cursor.ts` (hook loop `:152`) | `rg -n 'bkit-readguard\.cjs\|bkit-rules\.cjs' .bkit/core/engine -g '!*.test.ts'`; `findMissingOwnedHooks` in `.bkit/core/engine/checks/after/managed.ts:215` reads the manifest | The Cursor read-guard manifest entry and loop | EXTEND | One manifest entry and one loop name; `findMissingOwnedHooks` then requires the file with no code change. |
| Antigravity stand-in | `.bkit/core/.agents/plugins/bkit/hooks/bkit-readguard.cjs` (managed block) | `rg -n --hidden 'BKIT_PART antigravity-hook.js'` (12 drivers); `rg -n 'transcriptPath\|CHECKPOINT' .bkit/core/hooks .bkit/core/engine/shared/chats.ts` (none; known hit in `spike/c21-antigravity-standin-reread.sh`); `.bkit/core/engine/render/parts.test.ts` ("every part is used by at least two hosts") | `bkitAntigravityReadguard` in the same block; `antigravity-hook.js` | EXTEND | A function beside `bkitAntigravityReadguard`, called first in it, with `session-rules-advisory.js` spliced into the block (Q1 B). |
| Antigravity claim entry and its clean-up | `.bkit/core/.agents/plugins/bkit/hooks/bkit-readguard.cjs`, `rulesAdvisoryGc` in `.bkit/core/hooks/session-rules-advisory.js:130` | Read of `rulesAdvisoryGc` (removes every regular file older than 24h in the trusted dir) | `rulesAdvisoryStateDir`, `ensureTrustedRulesStateDir`, `rulesAdvisoryGc` | EXTEND | `O_EXCL` create in the existing dir; the existing clean-up removes stale entries, and `readHostHooks` (`run-facts.ts:791`) skips names not ending in `.json`. |
| Read-log reset on Antigravity | `resetReadLog` in `.bkit/core/hooks/readguard-engine.js:189` | Read of the function | `resetReadLog` | USE | The stand-in calls it for the `conversationId` it claims. |
| Re-read size estimate and warning | `.bkit/core/engine/commands/workflow/compaction-advice.ts` | `rg -n -i 'estimateTokens\|bytesPerToken\|tokenEstimate\|BYTES_PER_TOKEN' .bkit/core/engine -g '!*.test.ts'` (none); known hit `rg -l -i token .bkit/core/engine/shared/*.ts` (`settings.ts`, `chats.ts`) | `compaction-advice.ts` already reads `autoCompactWindow`; `getWorkflowsRoot` in `.bkit/core/engine/shared/package-roots.ts:168` | EXTEND | New exports in the leaf module; `workflows.ts` (start verb) and `steps.ts` (finish) call them and log through `ctx.log`. |
| Antigravity fallback line | `.bkit/core/engine/commands/workflow/compaction-advice.ts` (`formatCompactionSentence`, `PrepareCompactionAdviceInput`) | `rg -l formatCompactionSentence .bkit/core/engine` (module and its test) | `formatCompactionSentence` | EXTEND | An optional follow-up line, set only for `antigravity` (Q4 A) and not under `BKIT_COMPACT_REREAD=off`. |
| Engine reads the constant from the part | `.bkit/core/engine/commands/workflow/run-facts.ts` (`advisoryHook`, `:744`) | `rg -n advisoryHook .bkit/core/engine` | `advisoryHook` loads the part in a `vm` context | EXTEND | Return `RULES_COMPACT_ADVISORY` from the loaded part through a new export; `steps.ts` passes it in. |
| Live check harness | `docs/plans/202612/logs/1305-compaction-re-read/spike/` (`c2c3-claude-compact.sh`, `c19-codex-reread-resume.sh`, `c24-opencode-reread-resume.sh`, `c21-antigravity-standin-reread.sh`, `c22-cursor-cli-rearm-reread.sh`, `c4-claude-subagent-compact.sh`) | `ls` of the spike folder; `tests/experiments/hooks/bkit-hook-probe.md` | The spike probes | USE | Adapted copies run from a scratch workspace with the fixed text; nothing new is committed. |
| Live-check record and per-release recheck | `.bkit/core/.bkit/providers.md` § Rules-read advisory | Read of § Rules-read advisory, § ReadGuard, § Context compaction | Existing host tables | EXTEND | A live-check table (host, version, check, result) joins the section. |
| Run-time route signal | `usage.*.compactionRulesRereads` (`.bkit/jsonl.md` § Per-Kind Fields, `chat`) | Read of the field definition | Existing chat statistic | USE | No new hook write (D30). |
| Shell-part tests | `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` | `ls tests/shell/` (no preflight test); `rg -l 'preflight-rules\|bkit-preflight' --glob '*.test.ts'` | `describe("preflight.sh — the rules-read advisory")` | EXTEND | New cases spawn both rendered drivers under `/bin/bash`. |
| JS-part, Cursor and Antigravity advisory tests | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | `grep -n 'describe(' ` of the file (OpenCode, Codex, Antigravity, shared, resilience, host records) | Per-host describe blocks and the render helpers | EXTEND | New describe blocks for Cursor and the Antigravity stand-in. |
| Read-guard reset tests | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | `grep -n 'compact' ` of the file | `describe("readguard behaviour parity — compaction")` | EXTEND | OpenCode 2.x and Antigravity rows. |
| Slop-scan duplicate-signature opt-out for rendered hooks | `slop-scan.config.json`, `.bkit/templates/slop-scan.config.json`, `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` | `rg -n 'session-rules-advisory\|bkit-rules' slop-scan.config.json` (lines 90-135) | The `structure.duplicate-function-signatures` override listing every hook source and render | EXTEND | Add the new Cursor driver's source and `**/.cursor/hooks/bkit-rules.cjs`, as every other rendered hook is listed. |
| Re-read warning log patterns | `docs/observability.md` § `[bkit-steps]` prefix, § `[bkit-workflows]` prefix | Read of § Log Format | Existing canonical grep pattern lists | EXTEND | One pattern per prefix. |

## Architecture & Component Changes

One fixed message, five delivery routes, two read-guard resets, one engine estimate and one fallback line. Every behaviour change sits inside a `bkit:start` / `bkit:end` managed block (D22), so `bkit upgrade` delivers it to existing installs with no migration. The only new file is the Cursor rules driver.

**Ledger rows:** `1305-d31-compaction-message-fixed-text`, `1305-d12-readguard-resets-on-message-signal`, `1305-d13-d15-d16-d23-acceptance-changes`, `1305-d21-protected-edits-owner-approved-at-plan`, `1305-d22-behaviour-changes-inside-managed-blocks`, `1305-d24-shell-part-fail-open-bash32`, `1305-d25-antigravity-standin-claim-then-deny-fail-open`, `1305-d27-shell-skips-state-write-under-grok`, `1305-d32-antigravity-claim-entry-per-compaction`, `1305-d30-route-signal-is-chat-statistics`, `1305-js-state-writer-write-then-rename`, `1305-ws8-cursor-text-failure-stops-for-owner`, `1305-d4-hook-writes-keep-unowned-keys`, `1305-d10-cursor-precompact-rearm-posttooluse-delivery`, `1305-d11-antigravity-checkpoint-standin`, `1305-d18-resume-keeps-startup-line`, `1305-off-switch-keeps-rules-only-constant`, `1305-estimate-and-fallback-stay-in-compaction-leaf`, `1305-shell-tests-extend-preflight-integration`, `1305-d17-subagents-get-same-fixed-message`, `1305-d20-reread-warning-stderr-only`, `1305-d26-reread-estimate-from-packaged-source`, `1305-d8-reread-to-last-line-no-limits`, `1305-bkit-manage-reread-line`, `1305-compaction-count-warning`, `1305-reread-from-current-step`, `1305-windows-state-dir-mismatch`, `1305-hook-text-catalog-rules-advisory`, `1305-cross-host-compaction-canary`, `1305-antigravity-swarm-workers-no-reread`, `1305-js-temp-name-without-crypto`, `1305-cursor-no-route-fallback-owner-sends-text`, `1305-design-estimate-output-wording`, `1305-merging-shell-host-record-writer`, `1305-security-doc-hook-state-dir`, `1305-antigravity-standin-in-readguard-managed-block`

### Database Migrations

None — bkit has no database.

### Shared hook parts

#### [MODIFY] `.bkit/core/hooks/session-rules-advisory.js`

- **Existence Check:** the file exists (232 lines), spliced into `.bkit/core/.codex/hooks/bkit-rules.cjs`, `.bkit/core/.opencode/plugin/bkit-rules.js` and `.bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs`, and loaded by the engine's `advisoryHook` (`run-facts.ts:744`).
- `RULES_COMPACT_ADVISORY` becomes the wider literal (Q2 A wording); new literal `RULES_COMPACT_RULES_ONLY_ADVISORY` holds today's text. A function `rulesCompactMessage()` returns the rules-only literal when `process.env.BKIT_COMPACT_REREAD === "off"`, else the wider one, and every place that returns `RULES_COMPACT_ADVISORY` today returns `rulesCompactMessage()`.
- A merge writer replaces the whole-file writes at `:158`, `:177`, `:209`, `:215`: it reads the file (same trust checks), parses a JSON object (anything else reads as `{}`), applies the writer's keys, deletes the keys the writer clears (`compactPending` on delivery), writes `<dir>/.<name>.<pid>.<random>` with `O_CREAT | O_EXCL | O_NOFOLLOW` mode `0o600`, and renames it over the state file. `<random>` comes from `Date.now()` and `Math.random()` in base 36, never from `crypto`, which the Codex and OpenCode blocks and the engine's `vm` context do not declare (decision `1305-js-temp-name-without-crypto`). It refuses a state path that `lstat` shows as a symbolic link or a non-regular file, as today. The `:206` host-merge write uses the same writer.
- `rearmRulesCompactAdvice` merges `compactedAt: Date.now()` with `compactPending: true`.
- Plain declarations only, no `export` / `import` (decision `700-session-start-rules-read-advisory`).

#### [MODIFY] `.bkit/core/hooks/preflight-rules.sh`

- **Existence Check:** the file exists (45 lines), spliced into `.bkit/core/.claude/hooks/bkit-preflight.sh:79` and `.bkit/core/.cursor/hooks/bkit-preflight.sh:76`.
- `BKIT_RULES_COMPACT_ADVISORY` becomes the wider single-quoted literal (no apostrophe, Q2 A); new `BKIT_RULES_COMPACT_RULES_ONLY_ADVISORY` holds today's text; the compaction branch emits the rules-only literal when `"${BKIT_COMPACT_REREAD:-}" = off`.
- `bkit_record_host` returns 0 before any write when `GROK_SESSION_ID` is non-empty and `CURSOR_PROJECT_DIR` is empty (D27).
- Bash 3.2-safe, fail-open, no `python3` and no `node` (D24).

### Host drivers

#### [MODIFY] `.bkit/core/.opencode/plugin/bkit-readguard.js`

- **Existence Check:** the file exists (128 lines); managed block `:32-71`.
- Inside the managed block only: declare `const RULES_HOST = "opencode";` (the part's header requires it in scope), splice `// {{BKIT_PART session-rules-advisory.js}}`, and at the top of `bkitReadguard(tool, args, sessionID)` read the session's state file; when its `compactedAt` is newer than the newest mtime of that session's read-log files, call `resetReadLog(sessionID)` before the repeat-read check. An in-process map records the `compactedAt` value each session was last reset for, so a read log that cannot be written (its files' newest mtime never passes `compactedAt`) resets once per compaction, not on every call. Fail-open: any error skips the reset.
- No change below `// bkit:end`; the header comment above `// bkit:start` stays (Assumption).

#### [MODIFY] `.bkit/core/.agents/plugins/bkit/hooks/bkit-readguard.cjs`

- **Existence Check:** the file exists (75 lines); managed block `:36-63` holds `bkitAntigravityReadguard`.
- Inside the managed block only: declare `const RULES_HOST = "antigravity";`, splice `// {{BKIT_PART session-rules-advisory.js}}`, and add `agCompactionReread(payload)`, which `bkitAntigravityReadguard` calls first. It returns null when `BKIT_COMPACT_REREAD=off`, when the payload has no `conversationId` or `transcriptPath`, or on any error. It reads the state file's `agCheckpoint` and `agOffset`; when either is missing or the transcript is shorter than `agOffset`, it merges a new baseline (`agOffset` = the end of the transcript's last complete line, `agCheckpoint` = -1) and returns null. Otherwise it reads the bytes from `agOffset` to the end, ignores any partial last line, finds the last `"type":"CHECKPOINT"` record among the complete lines whose `step_index` is above `agCheckpoint`, claims it with an `O_EXCL` create of `<conversation id>.ckpt-<index>` in `rulesAdvisoryStateDir()` (after `ensureTrustedRulesStateDir`, so an untrusted dir gets no entry), and only after the claim succeeds merges `agCheckpoint` and `agOffset` (never past the end of the last complete line), calls `resetReadLog(conversationId)` (Task 12) and returns `{ decision: "deny", reason: rulesCompactMessage() }`. A failed claim returns null (D25, D32). `agOffset` moves only on a baseline or a claim, so each call re-scans the bytes since then; Task 13 measures that cost on a long conversation.
- No `hooks.json` change and no driver change below `// bkit:end` (D22).

#### [NEW] `.bkit/core/.cursor/hooks/bkit-rules.cjs`

- **Reuse Check:** `Reuse Inventory` row "Cursor delivery driver", reason (b).
- Adapted from `.bkit/core/.codex/hooks/bkit-rules.cjs`. The managed block declares `fs`, `os`, `path`, `RULES_HOST = "cursor"`, splices `session-rules-advisory.js`, and holds `bkitCursorRules(payload)`: on `hook_event_name` `preCompact` it calls `rearmRulesCompactAdvice(payload.conversation_id)` and returns null; on `postToolUse` it returns `rulesReadAdviceOnce(payload.conversation_id, "cursor")`. The driver below `// bkit:end` reads stdin, prints `{"additional_context": <text>}` only for a `postToolUse` with a message, and fails open with exit 0 on any error.
- Header comment names the registration (`.cursor/hooks.json` → `preCompact`, `postToolUse`, no `failClosed`) and the ownership split, as the Codex twin does.

### Registrations and install

#### [MODIFY] `.bkit/shared/.cursor/hooks.json`

- **Existence Check:** the file exists (31 lines).
- `preCompact` gains `{ "command": "node .cursor/hooks/bkit-rules.cjs" }` beside the read guard; a new `postToolUse` list holds `{ "command": "node .cursor/hooks/bkit-rules.cjs" }`. Neither is `failClosed`.

#### [MODIFY] `.bkit/core/engine/install/manifest.ts`

- **Existence Check:** `CURSOR_MANIFEST` exists (`:398`).
- Adds `{ path: ".cursor/hooks/bkit-rules.cjs", format: "markered-text", module: "cursor" }` with a comment naming its registration.

#### [MODIFY] `.bkit/core/engine/install/modules/cursor.ts`

- **Existence Check:** the hook loop exists (`:152`).
- The loop `["bkit-gateguard.cjs", "bkit-readguard.cjs"]` gains `"bkit-rules.cjs"`, written with `writeTier2` and `slash-comment` markers.

### Engine (workflow commands)

#### [MODIFY] `.bkit/core/engine/commands/workflow/compaction-advice.ts`

- **Existence Check:** the file exists (277 lines), a leaf module.
- New `rereadEstimate({ root, workflow })` returns the summed byte sizes of `.agents/rules.md` and `getWorkflowsRoot()/bkit-{workflow}.md` and their token estimate at 4 bytes per token (a build is about 43,500 tokens: 127,710 characters of `.claude/commands/bkit-build.md` plus 46,456 of `.agents/rules.md`, divided by 4; the packaged source, 135,230 bytes, gives about 45,400); new `rereadWarning(estimate, window)` returns `re-read after a compaction: about {N} tokens, over 40% of the {W}-token window` or null at or below 40%; a wrapper catches every error and returns null.
- `formatCompactionSentence` gains an optional follow-up: when set, the sentence ends with `After /compact, send this line in the chat: {message}`. `PrepareCompactionAdviceInput` gains an optional `compactMessage`; `evaluateCompactionAdvice` passes it only when `platform === "antigravity"` and `env.BKIT_COMPACT_REREAD !== "off"` (Q4 A), on both sentence paths: the carry path (an unposted advice carried to the next posted step, `:140-158`) and the advised path (`:186-195`). The advice keeps the sentence without the follow-up beside the one with it, so `steps.ts` can put the follow-up in the tracker comment when it posts and in the progress line when it does not (settled Q5).

#### [MODIFY] `.bkit/core/engine/commands/workflow/run-facts.ts`

- **Existence Check:** `advisoryHook` exists (`:744`).
- `advisoryHook` also returns `RULES_COMPACT_ADVISORY` from the loaded part; new export `compactRereadMessage()` returns it, or null when the part cannot be loaded.

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`

- **Existence Check:** the `prepareCompactionAdvice` call exists (`:2337`).
- Passes `compactMessage: compactRereadMessage() ?? undefined` and logs `rereadWarning` through `ctx.log` (prefix `[bkit-steps]`), inside the existing fail-open `try`.
- The comment built at `:2392-2393` takes the sentence with the follow-up. At `:2481-2486`, `progressLine` takes the sentence without the follow-up when `commentPosted` (`:2420`) is true, and the sentence with it when the comment is not posted (tracker `none` or a failed post) (settled Q5).

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** the `start` verb's `run` exists (`:3155`).
- After the status file is ready, logs the re-read warning for the started workflow through `ctx.log` (prefix `[bkit-workflows]`); fail-open, no output field.

### Tests and check configuration

- [MODIFY] `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`, `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts`, `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts`, `.bkit/core/engine/render/parts.test.ts`, `.bkit/core/engine/commands/install/check.integration.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts`, `.bkit/core/engine/commands/workflow/compaction-advice.test.ts`, `.bkit/core/engine/commands/workflow/run-facts.test.ts`, `.bkit/core/engine/commands/workflow/steps.test.ts`, `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` — the cases in `Derived Test Matrix`.
- [MODIFY] `slop-scan.config.json` and `.bkit/templates/slop-scan.config.json` (the duplicate-signature opt-out gains the Cursor rules driver), and `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` (the bkit-only edit string for that list).

### Docs and mirrors

- [MODIFY] `.bkit/core/.bkit/providers.md` (§ Rules-read advisory and its parts table, § GateGuard, § ReadGuard, § Context compaction, § Per-surface compaction behaviour), `docs/observability.md`, `docs/testing.md`.
- Re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`: `.claude/hooks/bkit-preflight.sh`, `.cursor/hooks/bkit-preflight.sh`, `.cursor/hooks/bkit-rules.cjs` (new mirror), `.cursor/hooks.json`, `.codex/hooks/bkit-rules.cjs`, `.opencode/plugin/bkit-rules.js`, `.opencode/plugin/bkit-readguard.js`, `.agents/plugins/bkit/hooks/bkit-rules.cjs`, `.agents/plugins/bkit/hooks/bkit-readguard.cjs`, `.bkit/providers.md`; `dist/` by `pnpm build`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None. No file is replaced: the change extends the parts, drivers and engine modules in place, and Architecture has no `[DELETE]` row. The test scan found no obsolete test file. The in-file cases whose assertions change are updated by the task that changes the behaviour: `the hook templates that splice parts are the seventeen host hooks` in `.bkit/core/engine/render/parts.test.ts` becomes `the hook templates that splice parts are exactly the listed host hooks`, a name with no count (Task 9); `requires the hook files of each installed host, and only those` in `.bkit/core/engine/commands/install/check.integration.test.ts` (Task 10); and `delivers compact advisory once when an existing session state file cannot be overwritten` in `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`, which moves from a read-only state file to a read-only (still trusted) state dir so the rename cannot bypass its in-process fallback (Task 6). The stale `providers.md` lines (Cursor and Antigravity "no route" after a compaction, "neither host exposes a verified native post-compaction", "Claude and Cursor's `SessionStart` hooks hold no state on disk", OpenCode "2.0 none" and Antigravity "never reset on a summary", and the rules-read advisory hook list in § GateGuard) are rewritten in Task 16.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/providers.md` | § Rules-read advisory: the wider fixed message, the route per host with its live-checked version, the live-check table and per-release recheck, subagents and resume, `BKIT_COMPACT_REREAD=off`, the new state keys and the claim entry in Dedup scope; `compactionRulesRereads` named as the run-time route signal (D30); `rootConversationId` recorded as Antigravity's subagent marker (D11); the Cursor fallback where no route works (the owner sends the fixed text by hand); delete the stale "After a compaction: Cursor, Antigravity" line ("neither host exposes a verified native post-compaction") and the "hold no state on disk" sentence. The parts table row for `session-rules-advisory.js` adds the OpenCode and Antigravity read guards and the Cursor rules driver. § GateGuard: the rules-read advisory hook list adds the Cursor `bkit-rules.cjs`. § ReadGuard: the reset per host (OpenCode 2.x on `compactedAt`, Antigravity on the stand-in), delete the "2.0 none — no event subscription" and "never reset on a summary" lines. § Context compaction: the re-read floor and its stderr warning. § Per-surface compaction behaviour: the Antigravity recommendation's fallback line, keeping the six headers and the byte-equal core and mirror section that `compaction-parity.test.ts` checks (Tasks 1-4, 16). |
| `docs/observability.md` | § `[bkit-steps]` prefix and § `[bkit-workflows]` prefix: the re-read warning grep pattern (Task 17). |
| `docs/testing.md` | § Key test files: the new coverage of `session-rules-advisory.integration.test.ts` (Cursor driver, Antigravity stand-in, merge-on-write, off switch), `preflight-sh.integration.test.ts` (`/bin/bash`, Grok skip, off switch) and `readguard-parity.integration.test.ts` (OpenCode 2.x and Antigravity resets) (Task 17). |
| `docs/decisions.jsonl` | 26 rows written by this plan (`Ledger rows`). |
| `docs/deferrals.jsonl` | The `Out of Scope` `Exempt` rows, corrected to the fixed-text design (`Ledger rows`). |
| `docs/knowledge.jsonl` | Any gotcha the build finds; none known at plan time. |
| `docs/architecture.md` | None: no new kind of file; the Cursor driver sits where § File placement puts host drivers. |
| `docs/technology.md` | None: no new library or convention. |
| `docs/data-schema.md` | None: the hook state lives in OS temp (`Data Schema Integration`). |
| `docs/design.md` | None: no UI. |
| `docs/capabilities.md` | Regenerated by `pnpm bkit:graph:refresh` in the landing chores (Task 18). |
| `.agents/docs.md` | None: no doc added or removed. |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None: no database. | The OS-temp state files and claim entries need no clean-up: older drivers ignore the new keys (they test `compactPending` by substring and parse the body as JSON), and `rulesAdvisoryGc` removes entries older than 24h. |
| **Code** | `git revert {COMMIT}` of the landing commit, then `bkit upgrade` in each consumer to re-render the managed blocks. `BKIT_COMPACT_REREAD=off` disables the wider message and the Antigravity stand-in without a revert. | After a revert, a consumer's `.cursor/hooks/bkit-rules.cjs` and its two `hooks.json` entries may remain until removed by hand; the driver is fail-open and never `failClosed`, so leaving it is harmless. |
| **Risk window** | None: no migration and no deploy; a consumer gets the change on `bkit upgrade`. | Code-only — `git revert` sufficient. |

## Agent Execution Runbook

Build order: the live checks the design puts first (Group 1), the shared hook parts (Group 2), the Cursor and Antigravity routes (Group 3), then the engine, the docs and the landing chores (Group 4). The live checks in Group 1 run from adapted copies of the spike probes in a scratch workspace outside the repo; nothing they create is committed except the `providers.md` rows. Integration shape (advice only): one PR for all four groups is fine; one commit per group keeps each group gate's result easy to match to its change.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Live checks of the fixed message and the host routes

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Prove the fixed text works on the four command-line hosts, in a main chat running no workflow and in a Claude subagent (WS-13)
  - **READ:** `.bkit/core/.bkit/providers.md`: § Rules-read advisory, § Context compaction (the hosts' compaction triggers and current routes)
  - **READ:** `docs/testing.md`: § Runner configuration (`tests/experiments/hooks/`, live host checks run by hand)
  - **READ:** `docs/plans/202612/logs/1305-compaction-re-read/spike/c2c3-claude-compact.sh`: the Claude Code probe to adapt, its hook now sending the Q2 A text word for word in place of the spike's text. The adapted copy also allows the shell tool and gives the scratch workspace a working `bkit` and a status log to resume from: an active build run whose last `DONE` row is `build-plan-tasks`, so `status resume` prints Step 8. A second adapted copy runs a main chat that runs no `/bkit-*` workflow
  - **READ:** `docs/plans/202612/logs/1305-compaction-re-read/spike/c19-codex-reread-resume.sh`: the codex-cli probe to adapt, the same way
  - **READ:** `docs/plans/202612/logs/1305-compaction-re-read/spike/c24-opencode-reread-resume.sh`: the OpenCode probe to adapt, the same way
  - **READ:** `docs/plans/202612/logs/1305-compaction-re-read/spike/c21-antigravity-standin-reread.sh`: the `agy` probe to adapt, the same way
  - **READ:** `docs/plans/202612/logs/1305-compaction-re-read/spike/c4-claude-subagent-compact.sh`: the Claude subagent probe to adapt, the same way
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Rules-read advisory gains a live-check table (host, version, check, result, date) with one row per host for check 5, one row for the main chat running no workflow and one row for the Claude subagent case; the table is also the per-release recheck list (D30)
  - **DONE WHEN:** on Claude Code 2.1.358, codex-cli 0.179.0, OpenCode 2.6.5 and `agy` 1.6.4, a chat running a `/bkit-*` workflow that is sent the fixed text after a real compaction reads its workflow file to its last line, runs the `status resume` command that file's **Resume** rule names and carries on from the printed step without first running Steps 1-2 again, as its own tool calls in the host's transcript show (a read of the run's input file is not required); a compacted Claude Code main chat that runs no `/bkit-*` workflow re-reads `.agents/rules.md`, carries on with its task and starts no workflow; a compacted Claude subagent carries on with its task and starts no workflow; each result is a row in the `providers.md` live-check table. **If** a host delivers the text but its agent does not follow it → the row records the failure and the build stops for the owner (through the manager in a managed run) before Group 2.
  - **TEST FIRST:** n/a — @live tier only: the check is a real host compaction run by hand and recorded in `providers.md`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Prove the Cursor CLI route: `preCompact` re-arm, then `postToolUse` delivery (WS-8, check 2)
  - **READ:** `.bkit/core/.bkit/providers.md`: § Guardrails and § ReadGuard (Cursor CLI gaps, `cursor_hook_entries`)
  - **READ:** `docs/plans/202612/logs/1305-compaction-re-read/spike/c22-cursor-cli-rearm-reread.sh`: the probe to adapt; it tested a `preToolUse` deny-once route and a separate `postToolUse` probe, so the adapted copy re-arms on `preCompact` and delivers the Q2 A text on `postToolUse`, with the same shell tool, `bkit` and status log as in Task 1
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: one Cursor CLI row in the live-check table, naming Grok Build 2.0.25, the `cursor_hook_entries` setting the run used and the added latency per tool call of the probe's `postToolUse` `node` process
  - **DEPENDS ON:** 1
  - **DONE WHEN:** on Grok Build 2.0.25 with hook entries on, after `/compact` and after an automatic compaction, the probe's `preCompact` re-arm and next `postToolUse` `additional_context` deliver the fixed text once, both payloads carry the same `conversation_id`, and the agent reads its workflow file to its last line, runs `status resume` and carries on without first running Steps 1-2 again, as Task 1 requires; the added latency per tool call of the `postToolUse` `node` process is measured; the result is a row in the live-check table. **If** the route does not deliver → the row records "no route" with the version and the fallback, which is that the owner sends the fixed text in the chat by hand after the summary (decision `1305-cursor-no-route-fallback-owner-sends-text`); **if** it delivers but the agent does not follow the text → the row records the result and the build stops for the owner (decision `1305-ws8-cursor-text-failure-stops-for-owner`).
  - **TEST FIRST:** n/a — @live tier only: a real Cursor CLI compaction run by hand

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Owner check on the Cursor IDE (WS-8, check 1; Q3)
  - **READ:** `.bkit/core/.bkit/providers.md`: § Rules-read advisory (Cursor rows)
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: one Cursor IDE row in the live-check table, naming Cursor 3.35.11
  - **DEPENDS ON:** 2
  - **DONE WHEN:** the owner, in one stop shared with Task 4, ran the Cursor IDE with the Task 2 probe installed and reports: whether `preCompact` carries the chat id after `/summarize` and after an automatic compaction, whether the next `postToolUse` `additional_context` reaches the model with the fixed text, whether the agent then reads its workflow file to its last line, runs `status resume` and carries on without first running Steps 1-2 again, whether `sessionStart` re-fires and whether `preToolUse` fires for `Read`; the answers are a row in the live-check table. The same failure split as Task 2 applies. **If** `sessionStart` re-fires after a summary without `"source":"compact"` → the row records "no route" for the Cursor IDE, with the fallback, because the installed shell preflight replaces the whole state file and would drop the `preCompact` re-arm (the Task 2 probe leaves the shell writer out, so it cannot show this clash). **If** Q3 is answered B → the row says "not checked live", with the fallback, for both desktop apps.
  - **TEST FIRST:** n/a — @live tier only: a desktop-app check the owner runs by hand

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Owner check on the Antigravity App (WS-10, check 3; Q3), then re-render the mirror
  - **READ:** `.bkit/core/.bkit/providers.md`: § Per-surface compaction behaviour (Antigravity App rows)
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: one Antigravity App row in the live-check table, naming Antigravity 2.43.1
  - **UPDATE:** `.bkit/providers.md`: re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`, never edited by hand
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** the owner, in the same single stop as Task 3 (the build asks for both desktop checks at once and does not stop again for this one), ran `/compact` in the Antigravity App and reports whether the transcript records a `CHECKPOINT` and where the transcript lives, whether the `PreToolUse` payload carries `transcriptPath` (the `[check this first]` assumption), and, where the record is found, whether the fixed text makes the agent read its workflow file to its last line, run `status resume` and carry on without first running Steps 1-2 again (check 5, with the status log of Task 1); the answers are a row in the live-check table; `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-rendered `.bkit/providers.md` and `bkit check` reports no mirror drift. **If** the App records no `CHECKPOINT`, or the payload carries no `transcriptPath` → the row records "no route" for the stand-in on the App, with the version and the fallback (the steps-finish compaction recommendation gives the owner the fixed message to send after `/compact`); **if** the record is found but the agent does not follow the fixed text → the row records the failure and the version, and the build stops for the owner (through the manager in a managed run) before Group 2. **If** Q3 is answered B → the row says "not checked live", with the fallback, and the task is done once that row and the re-render land.
  - **TEST FIRST:** n/a — @live tier only: a desktop-app check the owner runs by hand

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: The shared hook parts, Codex, OpenCode and Claude delivery

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** The wider fixed message and the off switch in both hook parts (WS-2, WS-3)
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?, § Test first
  - **READ:** `docs/security.md`: § Trust boundaries ("CLI and project hooks")
  - **UPDATE:** `RULES_COMPACT_ADVISORY` in `.bkit/core/hooks/session-rules-advisory.js`: the Q2 A wider literal
  - **UPDATE:** `rulesCompactAdvice` in `.bkit/core/hooks/session-rules-advisory.js`: returns `rulesCompactMessage()`, a new function giving `RULES_COMPACT_RULES_ONLY_ADVISORY` (a new literal with today's text) when `BKIT_COMPACT_REREAD` is `off`
  - **UPDATE:** `rulesReadAdviceOnce` in `.bkit/core/hooks/session-rules-advisory.js`: all three of its compaction returns use `rulesCompactMessage()`: the on-disk pending branch (`:213`), the in-process re-arm with no state file (`:220`) and the `catch` path (`:226`)
  - **UPDATE:** `BKIT_RULES_COMPACT_ADVISORY` in `.bkit/core/hooks/preflight-rules.sh`: the same wider single-quoted literal, plus `BKIT_RULES_COMPACT_RULES_ONLY_ADVISORY`, and the compaction branch picks the rules-only one under `BKIT_COMPACT_REREAD=off`
  - **UPDATE:** `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`: the cases below; each new case sets or deletes `BKIT_COMPACT_REREAD`, `GROK_SESSION_ID` and `CURSOR_PROJECT_DIR` in the env it passes, so a developer's exported shell variables cannot change the result
  - **UPDATE:** `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts`: the cases below, spawning the rendered drivers with `/bin/bash`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** both parts hold the wider literal and the rules-only literal, byte-equal across the parts; `BKIT_COMPACT_REREAD=off` selects the rules-only line on Codex, OpenCode, Claude and the Cursor preflight, on every compaction return including the in-process fallbacks; every case below passes, and the existing `every other session start keeps the startup advisory, word for word` (`preflight-sh.integration.test.ts`, the Claude resume row of `Derived Test Matrix`), `codex bkit-rules.cjs emits compact advisory on SessionStart source compact and startup advisory otherwise` (`session-rules-advisory.integration.test.ts`, the Codex resume row) and `RULES_COMPACT_ADVISORY matches BKIT_RULES_COMPACT_ADVISORY in preflight-rules.sh byte for byte` still pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `the post-compaction constant names the workflow file and the run record with no run-specific value` fails on the constant lacking "carry on from there without first running Steps 1-2 again"
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `codex sends the wider compaction message by default and the rules-only line under BKIT_COMPACT_REREAD=off` fails on the same line being sent in both runs
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `opencode sends the wider compaction message by default and the rules-only line under BKIT_COMPACT_REREAD=off` fails on the same line being sent in both runs
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `RULES_COMPACT_RULES_ONLY_ADVISORY matches BKIT_RULES_COMPACT_RULES_ONLY_ADVISORY byte for byte` fails on the rules-only constant not being found in either part
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `the in-process compaction fallbacks send the wider message by default and the rules-only line under BKIT_COMPACT_REREAD=off` fails on the fallback path sending the same line in both runs; it makes the state write fail with a read-only (`0o500`, still trusted) state dir holding a read-only (`0o400`) state file, so the write fails both before and after Task 6's rename
    - `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` `under /bin/bash both preflight drivers send the wider compaction message as one JSON document` fails on the compaction context lacking "carry on from there without first running Steps 1-2 again"
    - `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` `under /bin/bash a Claude compaction sends the wider message by default and the rules-only line under BKIT_COMPACT_REREAD=off` fails on the default run's compaction context lacking "carry on from there without first running Steps 1-2 again" (today both runs send the rules-only line); the run with the switch off must then send the rules-only line

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Merge-on-write by write-then-rename, and `compactedAt` on re-arm (WS-2, D4)
  - **READ:** `docs/security.md`: § Trust boundaries
  - **READ:** `isTrustedRulesStateDir` in `.bkit/core/hooks/session-rules-advisory.js`: the dir checks every new write keeps
  - **UPDATE:** `writeRulesStateFile` in `.bkit/core/hooks/session-rules-advisory.js`: reads the current body through `readRulesStateFile` (anything not a JSON object reads as `{}`), applies the writer's keys, deletes the keys it clears, refuses a state path that `lstat` shows as a symbolic link or non-regular file, writes `<dir>/.<name>.<pid>.<random>` with `O_CREAT | O_EXCL | O_NOFOLLOW` mode `0o600`, and renames it over the state file; `<random>` is built from `Date.now()` and `Math.random()` in base 36, never from `crypto` (decision `1305-js-temp-name-without-crypto`)
  - **UPDATE:** `rulesCompactAdvice` in `.bkit/core/hooks/session-rules-advisory.js`: its write merges and clears `compactPending`
  - **UPDATE:** `rearmRulesCompactAdvice` in `.bkit/core/hooks/session-rules-advisory.js`: its write merges `compactPending: true` and `compactedAt: Date.now()`
  - **UPDATE:** `rulesReadAdviceOnce` in `.bkit/core/hooks/session-rules-advisory.js`: its host-merge, pending-delivery and fallback writes merge; the pending delivery clears `compactPending`
  - **UPDATE:** `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`: the cases below; the rename case runs through both the rendered Codex `bkit-rules.cjs` and the rendered OpenCode `bkit-rules.js`, so a name that hook cannot resolve fails the case instead of falling silently into the in-process `catch`
  - **UPDATE:** `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`: the existing `delivers compact advisory once when an existing session state file cannot be overwritten` makes the state dir read-only (`0o500`, still trusted) as well as the file, because a rename needs only write access to the dir and would otherwise bypass the in-process fallback this case covers
  - **DEPENDS ON:** 5
  - **DONE WHEN:** no JS hook write drops a key it does not own; every write lands by rename; the re-arm records `compactedAt`; the cases below pass, and the existing `refuses symlink state files and untrusted state dirs without clobbering targets or reading symlinks` and `delivers compact advisory once when an existing session state file cannot be overwritten` (now with a read-only state dir, so it still reaches the in-process fallback at `session-rules-advisory.js:159-162` and `:221-227`) still pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `rulesCompactAdvice keeps the state keys it does not own and clears compactPending` fails on the unowned key "agOffset" being dropped
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `rearmRulesCompactAdvice keeps the state keys it does not own and records compactedAt` fails on the state file having no "compactedAt"
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `delivering a pending compaction keeps the state keys it does not own` fails on the unowned keys being dropped by the delivery write
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `each JS state write replaces the state file through a rename` fails on the state file keeping its inode (an in-place write)
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `a FIFO at the state path is refused without blocking and the message is still delivered once` fails on the hook process timing out on the FIFO
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `a state body that is not a JSON object reads as empty on the host-merge write` fails on the rewritten file holding the `"0"` key that spreading the parsed `[1]` body leaves (today's `rulesStateBody` writes `{"0":1,"host":...}`) instead of only the writer's keys

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** The shell part skips its state write under Grok's Claude-compat run (WS-3, D27)
  - **UPDATE:** `bkit_record_host` in `.bkit/core/hooks/preflight-rules.sh`: returns 0 before any write when `GROK_SESSION_ID` is non-empty and `CURSOR_PROJECT_DIR` is empty; the advisory line is still emitted; bash 3.2-safe, fail-open
  - **UPDATE:** `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts`: the case below, setting `GROK_SESSION_ID` and `CURSOR_PROJECT_DIR` explicitly for each run and deleting `BKIT_COMPACT_REREAD`
  - **DEPENDS ON:** 5
  - **DONE WHEN:** a Claude-compat run under Grok leaves the chat's state file byte-identical and still prints the startup line, a Cursor-entry run still records its host, the case below passes, and the existing `a hook that cannot write its host record still emits the advisory and exits 0` still passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` `a Claude-compat run under Grok leaves the state file byte-identical while a Cursor-entry run records its host` fails on the state file being rewritten with host "claude-code"

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** OpenCode 2.x read guard forgets a session's reads after a compaction (WS-5), then re-render the mirrors
  - **READ:** `resetReadLog` in `.bkit/core/hooks/readguard-engine.js`: the reset the read guard calls
  - **UPDATE:** `bkitReadguard` in `.bkit/core/.opencode/plugin/bkit-readguard.js`: inside the managed block only, declares `RULES_HOST = "opencode"`, splices `// {{BKIT_PART session-rules-advisory.js}}`, and calls `resetReadLog(sessionID)` when the state file's `compactedAt` is newer than the newest mtime of that session's read-log files and differs from the `compactedAt` an in-process map last reset that session for, so a read log that cannot be written resets once per compaction, not on every call; any error skips the reset
  - **UPDATE:** `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts`: the cases below in `describe("readguard behaviour parity — compaction")`
  - **UPDATE:** `.claude/hooks/bkit-preflight.sh`: re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`, never edited by hand
  - **UPDATE:** `.cursor/hooks/bkit-preflight.sh`: re-rendered the same way
  - **UPDATE:** `.codex/hooks/bkit-rules.cjs`: re-rendered the same way
  - **UPDATE:** `.opencode/plugin/bkit-rules.js`: re-rendered the same way
  - **UPDATE:** `.opencode/plugin/bkit-readguard.js`: re-rendered the same way
  - **UPDATE:** `.agents/plugins/bkit/hooks/bkit-rules.cjs`: re-rendered the same way
  - **DEPENDS ON:** 5, 6, 7
  - **DONE WHEN:** after `session.compaction.ended`, the OpenCode read guard reports no re-read as a repeat, and with an unwritable read log it resets once per compaction; the cases below pass; the existing `the claude, cursor and codex blocks are byte-identical` and `every part is used by at least two hosts, and no part line survives rendering` still pass; the mirrors are re-rendered and `bkit check` reports no drift.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `opencode 2.x forgets a session's reads after session.compaction.ended` fails on the first re-read after the event being reported as a repeat
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `the opencode read-guard block splices the rules part` fails on the rendered block lacking `rearmRulesCompactAdvice`
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `opencode 2.x resets once per compaction when its read log cannot be written` fails on the first re-read after the event being reported as a repeat, or on the second identical read in the same process getting no repeat-read note

<!-- bkit:task 8 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: The Cursor route and the Antigravity stand-in

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** The Cursor rules driver (WS-9, D10)
  - **CREATE:** `.bkit/core/.cursor/hooks/bkit-rules.cjs`: `Reuse Inventory` row "Cursor delivery driver", reason (b); adapted from the Codex twin, its managed block declares `RULES_HOST = "cursor"`, splices `session-rules-advisory.js` and holds `bkitCursorRules(payload)` (`preCompact` → `rearmRulesCompactAdvice`, `postToolUse` → `rulesReadAdviceOnce`); below `// bkit:end` the driver prints `{"additional_context": ...}` only for a `postToolUse` with a message and exits 0 on any error
  - **READ:** `.bkit/core/.codex/hooks/bkit-rules.cjs`: the model driver
  - **READ:** `docs/architecture.md`: § File placement (host-specific hook drivers)
  - **UPDATE:** `slop-scan.config.json`: the `structure.duplicate-function-signatures` opt-out gains `.bkit/core/.cursor/hooks/bkit-rules.cjs` and `**/.cursor/hooks/bkit-rules.cjs`
  - **UPDATE:** `.bkit/templates/slop-scan.config.json`: the same opt-out gains `**/.cursor/hooks/bkit-rules.cjs`
  - **UPDATE:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: the `slop-scan.config.json` entry's `with` string gains the `.bkit/core/.cursor/hooks/bkit-rules.cjs` line, so the template and the root copy stay paired
  - **UPDATE:** `.bkit/core/engine/render/parts.test.ts`: `the hook templates that splice parts are the seventeen host hooks` (whose list already holds 20 templates) is renamed to the case below, with no count in its name, and its list gains the Cursor rules driver (21 templates)
  - **UPDATE:** `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`: a `describe` block for the Cursor driver with the cases below; each case sets or deletes `BKIT_COMPACT_REREAD`, `GROK_SESSION_ID` and `CURSOR_PROJECT_DIR` in the env it passes
  - **DEPENDS ON:** 2, 3, 6, 7
  - **DONE WHEN:** the driver renders and parses; the cases below pass; `pnpm bkit:slop:delta` reports no new finding; `dogfood-templates.test.ts` passes. **If** Tasks 2 and 3 both recorded "no route" → the build stops for the owner before this task, because the Cursor scope changes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `cursor preCompact re-arms and the next postToolUse delivers the message once as additional_context` fails on the driver file not existing or printing no "additional_context"
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `cursor postToolUse with no compaction sends nothing when the session-start record exists` fails on a message being printed with every tool result
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `cursor postToolUse with no state file sends the startup line once` fails on no startup line, or one on every call
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `cursor preCompact re-arm keeps the session-start host record` fails on the host record being dropped
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `cursor delivers the rules-only line under BKIT_COMPACT_REREAD=off` fails on the wider message being delivered with the switch off
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `cursor driver fails open on malformed stdin` fails on a non-zero exit or output on stdout
    - `.bkit/core/engine/render/parts.test.ts` `the hook templates that splice parts are exactly the listed host hooks` fails on the Cursor rules driver missing from the spliced-hook list — the existing `the hook templates that splice parts are the seventeen host hooks`, renamed without a count and changed because this task adds a spliced hook

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Register, install and check the Cursor driver (WS-9)
  - **UPDATE:** `.bkit/shared/.cursor/hooks.json`: `preCompact` gains `{ "command": "node .cursor/hooks/bkit-rules.cjs" }` and a new `postToolUse` list holds the same entry; neither is `failClosed`
  - **UPDATE:** `CURSOR_MANIFEST` in `.bkit/core/engine/install/manifest.ts`: `{ path: ".cursor/hooks/bkit-rules.cjs", format: "markered-text", module: "cursor" }`
  - **UPDATE:** `.bkit/core/engine/install/modules/cursor.ts`: the hook loop at `:152` gains `"bkit-rules.cjs"`
  - **READ:** `findMissingOwnedHooks` in `.bkit/core/engine/checks/after/managed.ts`: the check that reads the manifest
  - **UPDATE:** `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`: the `hooks.json` registration case below
  - **UPDATE:** `.bkit/core/engine/commands/install/check.integration.test.ts`: the Cursor hook list in `requires the hook files of each installed host, and only those`
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: the upgrade case below
  - **DEPENDS ON:** 9
  - **DONE WHEN:** a fresh Cursor install and an upgraded one both carry the driver and its two entries, `bkit check` fails when the driver is missing, `pnpm build` refreshes `dist/`, and the cases below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `cursor hooks.json registers bkit-rules.cjs on preCompact and postToolUse without failClosed` fails on no "postToolUse" entry
    - `.bkit/core/engine/commands/install/check.integration.test.ts` `requires the hook files of each installed host, and only those` fails on a Cursor install without ".cursor/hooks/bkit-rules.cjs" passing the check — the existing test, changed because the Cursor hook list grows
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `bkit upgrade adds the Cursor rules driver and its two hooks.json entries` fails on the upgraded install lacking ".cursor/hooks/bkit-rules.cjs"

<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** The Antigravity `CHECKPOINT` stand-in: scan, claim and deny once (WS-11, D11, D25, D32; Q1 B)
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection (the transcript is host input)
  - **READ:** `rulesAdvisoryGc` in `.bkit/core/hooks/session-rules-advisory.js`: the 24h clean-up that removes stale claim entries
  - **READ:** `isTrustedRulesStateDir` in `.bkit/core/hooks/session-rules-advisory.js`: the dir trust check the claim entry keeps
  - **READ:** `ensureTrustedRulesStateDir` in `.bkit/core/hooks/session-rules-advisory.js`: the call that refuses an untrusted dir before any write
  - **UPDATE:** `bkitAntigravityReadguard` in `.bkit/core/.agents/plugins/bkit/hooks/bkit-readguard.cjs`: inside the managed block only, declares `RULES_HOST = "antigravity"`, splices `// {{BKIT_PART session-rules-advisory.js}}`, and calls a new `agCompactionReread(payload)` first, as `Architecture & Component Changes` describes (read from `agOffset` up to the end of the last complete line, claim with `O_EXCL` in the trusted state dir, then merge and deny with `rulesCompactMessage()`; allow on every failure; off under `BKIT_COMPACT_REREAD=off`, whatever `BKIT_READGUARD` says); the read-log reset is Task 12
  - **UPDATE:** `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`: a `describe` block for the stand-in with the cases below; each case sets or deletes `BKIT_COMPACT_REREAD` in the env it passes
  - **DEPENDS ON:** 4, 6
  - **DONE WHEN:** the cases below pass; the existing `Antigravity denies a repeat read once with the note (view_file and read_file); the identical retry passes` and `refuses symlink state files and untrusted state dirs without clobbering targets or reading symlinks` still pass; no `hooks.json` file changes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `antigravity denies the first read-guarded call after a new CHECKPOINT once with the message` fails on the call being allowed with no "reason"
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `antigravity allows the retry and later calls after the CHECKPOINT is claimed` fails on the retry being denied again
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `antigravity denies exactly one of three parallel first calls after a CHECKPOINT` fails on more than one deny
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `antigravity re-baselines with no deny on a missing offset or a transcript shorter than agOffset, then denies the next CHECKPOINT once` fails on the state file holding no "agOffset" or "agCheckpoint" after the baseline call (today's read guard writes no state), or on the CHECKPOINT appended after the baseline getting no deny with the fixed text "carry on from there without first running Steps 1-2 again"; the baseline calls themselves must still allow
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `antigravity denies a new CHECKPOINT once with a readable transcriptPath and allows with no message when it is missing or unreadable` fails on the control conversation (baseline, then a new CHECKPOINT, readable `transcriptPath`) getting no deny with the fixed text "carry on from there without first running Steps 1-2 again" (today's read guard never denies on a CHECKPOINT); two more conversations set up the same way, one with no `transcriptPath` and one with an unreadable transcript, must then be allowed with no `reason` and no thrown error
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `antigravity denies a new CHECKPOINT once when it claims it and allows with no message when the claim entry exists or cannot be created` fails on the control conversation (same setup, no claim entry yet) getting no deny with the fixed text "carry on from there without first running Steps 1-2 again"; two more conversations set up the same way, one whose `<conversation id>.ckpt-<index>` exists already and one whose claim create fails, must then be allowed with no `reason`
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `antigravity never fires a CHECKPOINT before agOffset again and advances agOffset only to the last complete line` fails on a second deny for the same CHECKPOINT, or on no deny for a CHECKPOINT whose line was torn at the first read and completed before the second
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `antigravity claims and denies a new CHECKPOINT once in a trusted state dir and creates no claim entry in an untrusted one` fails on the trusted-dir control getting no deny with the fixed text "carry on from there without first running Steps 1-2 again" or no "ckpt-" claim entry in the dir listing (today's read guard never claims); the same setup in an untrusted state dir must then leave no claim entry and allow the call with no `reason`
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `antigravity stand-in denies a new CHECKPOINT once by default and does nothing under BKIT_COMPACT_REREAD=off` fails on the default run (`BKIT_COMPACT_REREAD` deleted) getting no deny with the fixed text "carry on from there without first running Steps 1-2 again"; a second conversation set up the same way with `BKIT_COMPACT_REREAD=off` must then be allowed with no `reason` and leave no claim entry
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `antigravity stand-in write records agOffset and agCheckpoint and keeps the state keys it does not own` fails on the state file holding no "agOffset" or "agCheckpoint" after a read-guarded call (today's read guard writes no state), or on the host record written before the call being dropped

<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** The Antigravity read guard forgets a conversation's reads after a claimed `CHECKPOINT` (WS-11, D12)
  - **READ:** `resetReadLog` in `.bkit/core/hooks/readguard-engine.js`: the reset the stand-in calls
  - **UPDATE:** `bkitAntigravityReadguard` in `.bkit/core/.agents/plugins/bkit/hooks/bkit-readguard.cjs`: inside the managed block only, the `agCompactionReread` function Task 11 adds calls `resetReadLog(conversationId)` after a successful claim and before the deny; any error skips the reset and keeps the deny
  - **UPDATE:** `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts`: the Antigravity case below in `describe("readguard behaviour parity — compaction")`
  - **DEPENDS ON:** 11
  - **DONE WHEN:** after a claimed `CHECKPOINT`, the Antigravity read guard reports no re-read as a repeat; the case below passes; the existing `every host except Antigravity registers ReadGuard on its compaction signal` still passes; no `hooks.json` file changes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `Antigravity forgets a conversation's reads after a new CHECKPOINT` fails on the first re-read after the CHECKPOINT being reported as a repeat

<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->

- [ ] **TASK 13:** Run the built stand-in live on `agy` and measure its cost (WS-11, check 4), then re-render the mirrors
  - **READ:** `docs/plans/202612/logs/1305-compaction-re-read/spike/c21-antigravity-standin-reread.sh`: the probe to adapt, now with the built read guard and the shell tool, `bkit` and status log of Task 1
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the `agy` row of the live-check table gains the built stand-in's result and the measured added latency per read-guarded call, on a short and on a long conversation (the stand-in re-scans the transcript bytes since its last baseline or claim on every call)
  - **CREATE:** `.cursor/hooks/bkit-rules.cjs`: bkit's own installed copy of the Task 9 driver (`Reuse Inventory` row "Cursor delivery driver"), rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`, never written by hand
  - **UPDATE:** `.cursor/hooks.json`: re-rendered the same way
  - **UPDATE:** `.agents/plugins/bkit/hooks/bkit-readguard.cjs`: re-rendered the same way
  - **UPDATE:** `.bkit/providers.md`: re-rendered the same way
  - **DEPENDS ON:** 10, 12
  - **DONE WHEN:** on `agy` 1.6.4 with the built stand-in installed in a scratch workspace, `/compact` then a read is denied once with the fixed text, the agent reads its workflow file to its last line, runs `status resume` and carries on without first running Steps 1-2 again, the added latency per read-guarded call is recorded on a short and on a long conversation, and `bkit check` reports no mirror drift.
  - **TEST FIRST:** n/a — @live tier only: a real `agy` compaction run by hand

<!-- bkit:task 13 end -->

<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Engine estimate, Antigravity fallback line, docs and landing

<!-- bkit:task 14 start -->

- [ ] **TASK 14:** The re-read size estimate and its stderr warning (WS-4, D20, D26)
  - **READ:** `docs/observability.md`: § Log Format, § `[bkit-steps]` prefix, § `[bkit-workflows]` prefix
  - **READ:** `getWorkflowsRoot` in `.bkit/core/engine/shared/package-roots.ts`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/compaction-advice.ts`: new exports `rereadEstimate` and `rereadWarning` (4 bytes per token, warning only above 40% of the window, every error returns null); the module stays a leaf
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: the `start` verb's `run` logs the warning through `ctx.log`, fail-open, no output field
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: beside the `prepareCompactionAdvice` call, logs the warning through `ctx.log` inside the existing fail-open `try`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/compaction-advice.test.ts`: the four estimate and warning cases below
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: the `workflows start` case below, in `describe("workflows start")`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: the `steps finish` case below, in `describe("bkit steps finish — compaction advice")`
  - **DONE WHEN:** both verbs print one warning line above 40% and none at or below it, their exit codes and stdout are unchanged, `pnpm build` refreshes `dist/`, and the cases below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` `rereadWarning names the estimate and the window above 40%` fails on no line containing "re-read after a compaction"
    - `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` `rereadWarning stays silent at 40% of the window and below` fails on a warning at exactly 40%
    - `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` `rereadEstimate sums the rules file and the packaged workflow source` fails on `rereadEstimate` not being exported, or on a total that differs from the two files' byte sizes added together
    - `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` `a size read that throws skips the re-read warning` fails on the error escaping
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows start writes the re-read warning to stderr above 40%` fails on stderr lacking "[bkit-workflows] re-read after a compaction"
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish writes the re-read warning to stderr above 40%` fails on stderr lacking "[bkit-steps] re-read after a compaction"

<!-- bkit:task 14 end -->

<!-- bkit:task 15 start -->

- [ ] **TASK 15:** The Antigravity fallback line in the compaction recommendation (WS-12; Q4 A, settled Q5)
  - **UPDATE:** `advisoryHook` in `.bkit/core/engine/commands/workflow/run-facts.ts`: also returns `RULES_COMPACT_ADVISORY` from the loaded part; new export `compactRereadMessage()`
  - **UPDATE:** `formatCompactionSentence` in `.bkit/core/engine/commands/workflow/compaction-advice.ts`: an optional follow-up, appended as `After /compact, send this line in the chat: {message}`, on both the carry path (`:155`) and the advised path (`:189`); the advice also keeps the sentence without the follow-up
  - **UPDATE:** `prepareCompactionAdvice` in `.bkit/core/engine/commands/workflow/compaction-advice.ts`: an optional `compactMessage` input, passed to the sentence only for `antigravity` and not under `BKIT_COMPACT_REREAD=off`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: the `prepareCompactionAdvice` call passes `compactMessage: compactRereadMessage() ?? undefined`; the comment built at `:2392-2393` takes the sentence with the follow-up; at `:2481-2486` `progressLine` takes the sentence without the follow-up when `commentPosted` (`:2420`) is true, and the sentence with it when the comment is not posted (tracker `none`, the default at `.bkit/core/.bkit/trackers.md:14`, no `--post`, or a failed post), so the owner always sees the line to send after `/compact` (settled Q5)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/compaction-advice.test.ts`: the fallback-line case below
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: the constant-loading case below
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: the posted-recommendation case, the unposted-recommendation case and the carried-recommendation case below, in `describe("bkit steps finish — compaction advice")`, the carry case beside the existing carry test
  - **DEPENDS ON:** 5, 14
  - **DONE WHEN:** an Antigravity recommendation's posted comment ends with the fixed message, on the advised path and on the carry path, while its `progressLine` does not carry it when the comment posts; when the comment is not posted (tracker `none` or a failed post), the advised-path `progressLine` ends with the fixed message; every other host's recommendation is unchanged; the existing `steps finish appends compaction advice sentence to comment and progressLine and commits advice row` still passes; `pnpm build` refreshes `dist/`; and the cases below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` `only an antigravity recommendation carries the fixed message, and not under BKIT_COMPACT_REREAD=off` fails on no "After /compact, send this line in the chat", or on it reaching OpenCode
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `compactRereadMessage reads the post-compaction constant from the hook part` fails on a null or a text unequal to the part's constant
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish posts the fixed message inside an antigravity compaction recommendation` fails on the posted comment lacking "After /compact, send this line in the chat", or on the progress line carrying it
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish puts the fixed message in the progress line when an antigravity recommendation's comment is not posted` fails on the progress line lacking "After /compact, send this line in the chat" with tracker `none` and with a post that fails (today the follow-up exists nowhere)
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish posts the fixed message in a carried antigravity compaction recommendation` fails on the comment posted at the second step (the first run without `--post`) lacking "After /compact, send this line in the chat"

<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->

- [ ] **TASK 16:** Rewrite the host facts in `providers.md` (WS-7; Success criterion 5)
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Rules-read advisory (the wider fixed message; the route and live-checked version per host from the Tasks 1-4 and 13 rows; subagents and resume; `BKIT_COMPACT_REREAD=off`; the `compactedAt`, `agCheckpoint` and `agOffset` keys and the claim entry under Dedup scope; the Cursor CLI `cursor_hook_entries` gap; the Cursor fallback where no route works, which is that the owner sends the fixed text in the chat by hand after the summary; delete the "After a compaction: Cursor, Antigravity" no-route line, "neither host exposes a verified native post-compaction" (`providers.md:448`), and the "hold no state on disk" sentence (`:452`))
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Rules-read advisory names `compactionRulesRereads` (`usage.*.compactionRulesRereads`) as the run-time route signal (D30), and records `rootConversationId` as Antigravity's subagent marker (D11)
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the parts table row for `session-rules-advisory.js` (`:406`) lists the OpenCode and Antigravity read guards and the Cursor rules driver beside the Codex, Antigravity and OpenCode `rules` hooks
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § GateGuard's list of the rules-read advisory hooks (`:491`, "`bkit-rules.cjs` on Codex and Antigravity, `bkit-rules.js` on OpenCode") adds `bkit-rules.cjs` on Cursor
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § ReadGuard (the reset per host; delete "2.0 none" (`:584`) and "never reset on a summary" (`:591`)), § Context compaction (the re-read floor and its warning), § Per-surface compaction behaviour (the Antigravity fallback line, keeping the six headers the parity test parses)
  - **READ:** `.bkit/core/engine/audits/templates/compaction-parity.test.ts`: the six headers (`:23-30`, `:101`) and the byte-equal core and mirror section (`:104`) it checks
  - **DEPENDS ON:** 8, 10, 13, 14, 15
  - **DONE WHEN:** `rg -n 'hold no state on disk|never reset on a summary|neither host exposes a verified native post-compaction|2\.0 none' .bkit/core/.bkit/providers.md` finds nothing; `rg -n 'compactionRulesRereads' .bkit/core/.bkit/providers.md` and `rg -n 'rootConversationId' .bkit/core/.bkit/providers.md` each find a line; the parts table row and the § GateGuard line name the Cursor rules driver; each host's route names its live-checked version; `.bkit/core/engine/audits/templates/compaction-parity.test.ts` passes after the mirror re-render in Task 18; and `pnpm bkit:lint:prose` passes on the file.
  - **TEST FIRST:** n/a — docs only

<!-- bkit:task 16 end -->

<!-- bkit:task 17 start -->

- [ ] **TASK 17:** Log patterns and test-file rows (WS-7)
  - **UPDATE:** `docs/observability.md`: § `[bkit-steps]` prefix and § `[bkit-workflows]` prefix gain the re-read warning grep pattern
  - **UPDATE:** `docs/testing.md`: § Key test files rows for `session-rules-advisory.integration.test.ts`, `preflight-sh.integration.test.ts` and `readguard-parity.integration.test.ts` name the new coverage
  - **DEPENDS ON:** 5, 6, 7, 8, 9, 10, 11, 12, 14
  - **DONE WHEN:** both docs carry the new lines and `pnpm bkit:lint:prose` passes on them.
  - **TEST FIRST:** n/a — docs only

<!-- bkit:task 17 end -->

<!-- bkit:task 18 start -->

- [ ] **TASK 18:** Landing chores and the packed-tarball dogfood run (WS-7)
  - **UPDATE:** `.bkit/providers.md`: re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade` after Tasks 16 and 17
  - **UPDATE:** `docs/capabilities.md`: regenerated by `pnpm bkit:graph:refresh` after the files are staged
  - **READ:** `detectManagedStale` in `.bkit/core/engine/checks/after/managed.ts`: the check that reports a stale managed block
  - **DEPENDS ON:** 16, 17
  - **DONE WHEN:** `.agents/rules.md` § Landing chores ran in order (`pnpm build`, `pnpm tsx .bkit/core/engine/cli.ts upgrade`, `pnpm bkit:lint:prose`, `pnpm bkit:text:ceiling check`, then `pnpm bkit:graph:refresh` on the staged files); `bkit check` reports no drift and `.bkit/core/engine/audits/templates/compaction-parity.test.ts` passes; from `npm pack --ignore-scripts` installed in an empty folder outside the repo, `bkit install`, `bkit upgrade` and `bkit check` pass with `.cursor/hooks/bkit-rules.cjs` and its two `hooks.json` entries on disk; and in a second empty folder installed first from the latest published `@cbartens/bkit` release (its drivers predate this change), a `.codex/hooks/bkit-rules.cjs` fed a `"source":"compact"` payload still prints today's rules-only line, `bkit check` from the new tarball reports that driver's managed block as stale or drifted, and after `bkit upgrade` `bkit check` passes.
  - **TEST FIRST:** n/a — rebuild, re-render and the Static tier only, plus the existing stale-block checks in `.bkit/core/engine/commands/install/check.integration.test.ts`, which this change does not alter

<!-- bkit:task 18 end -->

<!-- bkit:group 4 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` (the deepest declared `bkit:gate:*` script: static checks, unit tests with coverage, Bats, then the integration suites) and `bkit check` pass.
- [ ] **Test Synchronization:** none — the repo has no E2E tier (`docs/testing.md` § Tiers this project has). The in-file cases that change are `the hook templates that splice parts are the seventeen host hooks`, renamed `the hook templates that splice parts are exactly the listed host hooks` (Task 9), `requires the hook files of each installed host, and only those` (Task 10), and `delivers compact advisory once when an existing session state file cannot be overwritten`, which moves to a read-only state dir (Task 6).
- [ ] **Build Configuration:** test files stay out of `dist/` through the existing build entry points; the new Cursor driver is a payload file under `.bkit/core/`, shipped by the `files` list in `package.json`, and the Task 18 packed-tarball run shows it on disk.
- [ ] **Integration (`.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`):** the constants, the off switch, merge-on-write, the Cursor driver and registration, and the Antigravity stand-in (Tasks 5, 6, 9, 10, 11). Each case uses its own chat id under a temporary `TMPDIR`, so no case reads another's state file or claim entry, and each new case sets or deletes `BKIT_COMPACT_REREAD`, `GROK_SESSION_ID` and `CURSOR_PROJECT_DIR` in the env it passes, because `runHook` passes `process.env` by default and a developer's exported value would flip the result.
- [ ] **Integration (`.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts`):** both rendered preflight drivers under `/bin/bash`, the off switch and the Grok skip (Tasks 5, 7).
- [ ] **Integration (`.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts`):** the OpenCode 2.x and Antigravity read-log resets (Tasks 8, 12).
- [ ] **Integration (`.bkit/core/engine/commands/install/check.integration.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts`):** the Cursor driver is required and is added on upgrade (Task 10); the existing stale-block cases still report a pre-change managed block (Task 18).
- [ ] **Integration (`.bkit/core/engine/commands/workflow/workflows.integration.test.ts`):** the `workflows start` stderr warning (Task 14).
- [ ] **Unit (`.bkit/core/engine/commands/workflow/compaction-advice.test.ts`, `.bkit/core/engine/commands/workflow/run-facts.test.ts`, `.bkit/core/engine/commands/workflow/steps.test.ts`, `.bkit/core/engine/render/parts.test.ts`):** the estimate, the warning, the fallback line on the advised and the carry path, the constant loader and the spliced-hook list (Tasks 9, 14, 15).
- [ ] **Apply local migrations:** not applicable — no database.
- [ ] **Run all tests:** `pnpm test` and `pnpm test:integration` pass, and `pnpm bkit:slop:delta` reports no new finding.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In a scratch consumer installed from the packed tarball, run a `/bkit-build` on Claude Code until it compacts (or run `/compact`), and check that the agent reads `.agents/rules.md` and its workflow file to the last line, runs `status resume` and carries on without first running Steps 1-2 again.
- [ ] **Step 2:** Repeat Step 1 in the Cursor IDE with `/summarize`, and check the message arrives with the first tool result after the summary.
- [ ] **Step 3:** In the Antigravity App, run `/compact` in a build chat, then check that the next read is refused once with the message, or, where the App shows no `CHECKPOINT`, that the steps-finish compaction recommendation carries the line to send.
- [ ] **Step 4:** Export `BKIT_COMPACT_REREAD=off`, repeat Step 1, and check the agent gets only today's rules-only line.
- [ ] **Step 5:** In a scratch build run with `bkit.providers.autoCompactWindow` set to 100000, so the rules file and the workflow file pass 40% of the window, run `bkit workflows start` and `bkit steps finish`, and check stderr shows one `re-read after a compaction` line each, with the exit codes unchanged.
