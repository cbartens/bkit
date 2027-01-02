<!-- bkit:anchor
baseSha: 36fd28bc74199899191833d2d8428672d4d149bb
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

# Design: Re-read the rules, the workflow file and the run's input after a compaction, on every host

## Related Issues

- #947 — After compaction, agents skip re-reading the rules file (closed) — https://github.com/cbartens/bkit/issues/947
- #1304 — Keep manager rules through compaction and trim its prompt (closed) — https://github.com/cbartens/bkit/issues/1304
- #1289 — Cursor ignores all bkit hooks: hooks.json uses unknown sessionStop (closed) — https://github.com/cbartens/bkit/issues/1289
- #1170 — Load the rules file through each host instead of a read reminder (closed) — https://github.com/cbartens/bkit/issues/1170
- #1240 — Once-per-chat compaction recommendation and signal (1198) (closed) — https://github.com/cbartens/bkit/issues/1240
- #1208 — Record each workflow's host, model and effort from one chat reader (closed) — https://github.com/cbartens/bkit/issues/1208
- #1301 — Warn and hand over when the manager chat is compacted too often (open) — https://github.com/cbartens/bkit/issues/1301
- #1306 — Feature: Split rules.md into a core file and sub-files read on demand (open) — https://github.com/cbartens/bkit/issues/1306
- #1073 — Prepare and install /bkit-manage across all five hosts (open) — https://github.com/cbartens/bkit/issues/1073

## Acceptance Scenario

Built from the input's `Draft Acceptance Scenario` (accepted by the manager under Q7, not yet by the owner). Each change to the draft has a `Decisions` row (D13, D15, D16). Design review round 1 and the spike (`design-spike.md`) changed Success criteria 2 (D23), 3 (D11) and 6 (D25, D26), the Key Edge Cases (D4, D17, D18, D24, D25, D27) and the Process Sketch (D10, D11, D26). The owner's answer Q152 B (https://github.com/cbartens/bkit/issues/1305#issuecomment-8071398172) made the message fixed text (D31), which changed Success criterion 1, the Narrative and the Process Sketch.

### Narrative

My chat running `/bkit-build` on any of the five hosts gets compacted. Before its agent does anything else (on Cursor, with the result of its first tool call after the summary), it is told to read `.agents/rules.md` again and, because it is running a `/bkit-*` workflow, that workflow's file and the run's input file too, each to its last line, and it reads them before it carries on. The message is the same fixed text in every chat. Where a host gives bkit no way in, `providers.md` names the version checked and the fallback; on Antigravity App, where I run `/compact` myself, bkit's compaction recommendation already hands me the line to send afterwards.

### Success Criteria

1. On Claude, Codex and OpenCode, after each compaction, exactly one message tells the agent to read `.agents/rules.md` again and, if it is running a `/bkit-*` workflow, that workflow's file and the run's input file too, each to its last line. The message is fixed text and carries no run-specific value (no feature id, run number, line count or path built per run), per decision `700-session-start-rules-read-advisory` and the owner's answer Q152 B.
2. On Cursor, after `/compact` and after an automatic compaction, the same message arrives once, with the next tool result (`postToolUse`), shown live on the Cursor CLI and on the Cursor IDE. On a surface where no route works, `providers.md` names the checked version, says no route exists and gives the fallback.
3. On Antigravity App and CLI, the same message arrives at most once per compaction, through the transcript's `CHECKPOINT` record (proven on Antigravity CLI `agy` 1.6.4), using no storage beyond the existing state file and no new hook registration. On a surface where the record is not proven live, the documented "no route" applies, with the fallback: the steps-finish compaction recommendation gives the owner the same fixed message to send after `/compact`.
4. The message says to read each file to its last line, continuing from where a read stops early. On no host does the read guard report these post-compaction re-reads as repeats, OpenCode 2.x and Antigravity included (Antigravity only where the stand-in is proven).
5. `.bkit/core/.bkit/providers.md` § Rules-read advisory and § ReadGuard describe the wider message and the reset for each host, with the live-verified versions. They keep no stale Cursor or Antigravity lines and no stale "Claude and Cursor's `SessionStart` hooks hold no state on disk" line.
6. `workflows start` and `steps finish` report the estimated re-read size and the window, and warn on stderr when the estimate passes 40% of `bkit.providers.autoCompactWindow`. `BKIT_COMPACT_REREAD=off` restores today's rules-only message on every host and turns the Antigravity stand-in off.

### Key Edge Cases

- **Hook writes would wipe the new hook keys.** Today `rulesCompactAdvice`, `rearmRulesCompactAdvice` and `rulesReadAdviceOnce` (`.bkit/core/hooks/session-rules-advisory.js:158`, `:177`, `:209`, `:215`) replace the whole file. The new keys `compactedAt`, `agCheckpoint` and `agOffset` would then be lost at the next unrelated hook write. Every JS hook write keeps the keys it does not own (D4).
- **Cursor CLI in a repo that also installs Claude.** Grok Build runs the `.claude/settings.json` `SessionStart` and `PreCompact` hooks too, keyed by the same chat id, at every new session and every resume (`source: "load"`). Without a guard, bkit's Claude preflight sends a second startup line and replaces the Cursor chat's state file with `{at, host: "claude-code"}`, dropping the Cursor re-arm (spike C9). The shell part recognises that run (`GROK_SESSION_ID` set, `CURSOR_PROJECT_DIR` unset) and emits nothing and writes nothing (D27).
- **The summary no longer names the run.** The fixed message cannot say which workflow file or input file the chat was on, so an agent whose summary lost that fact cannot follow the second half of the message. The owner accepted this with Q152 B; it is the give-up the issue's `Smallest fix` names (Risks).
- **Long run, 24h clean-up:** the hooks delete state files untouched for 24h, across all hosts, because the state dir is shared per user. A lost `agCheckpoint` or `agOffset` reads as "no compaction" and re-baselines without a deny (D25); a lost `compactPending` drops one pending message.
- **Parallel first calls after a compaction (Antigravity):** the model may issue several tool calls at once, and each hook call is its own process. Only the call that claims the `CHECKPOINT` first denies; the others allow (spike C15 saw three denies with an unlocked store).
- **Subagents get the same fixed message (D17).** The message names no run, so no subagent is ever told its parent's run (Q5's purpose). A subagent is running no `/bkit-*` workflow, so the conditional half does not apply to it.
- **Resume (Q6):** no host fires its compaction signal on a resume (spike C20: Claude `source: "resume"`, Codex `source: "resume"`, no OpenCode event, Cursor CLI only the Claude-compat `source: "load"`, no Antigravity `CHECKPOINT`). A resume gets today's startup line.
- **Sensitive files (Q7):** every hook, guard, registration and per-chat state edit is listed in Risks as an exact protected edit for the owner to approve at plan time.

### Process Sketch

- WHEN a Claude chat running build run 2 of `1305-x` compacts → THEN one fixed message tells it to read `.agents/rules.md` again and, as it is running a `/bkit-*` workflow, its workflow file and the run's input file, each to its last line.
- WHEN a chat that runs no workflow compacts → THEN it gets the same fixed message; only the rules part applies to it.
- WHEN a Cursor chat compacts → THEN `preCompact` re-arms the message and the next `postToolUse` delivers it once as `additional_context` with that tool's result. WHEN a Cursor surface does not deliver it live → THEN `providers.md` records no route for that surface, with the version and the fallback.
- WHEN an Antigravity CLI chat compacts and its next read-guarded tool call finds a new `CHECKPOINT` record in the transcript → THEN that call is denied once with the message as the reason, and the read guard forgets that conversation's reads.
- WHEN the estimated re-read passes 40% of the configured window at `workflows start` or `steps finish` → THEN the engine warns on stderr and carries the estimate in its output.
- WHEN Antigravity App reaches the size bkit recommends compacting at → THEN the steps-finish recommendation also gives the owner the fixed message to send after `/compact`.

## Out of Scope

- **The `/bkit-manage` re-read line.** #1073 carries it in the manager's header. The manager's input is its run journal, not an input file, and neither issue waits for the other (`docs/deferrals.jsonl` key `1305-bkit-manage-reread-line`).
- **Counting compactions and warning on too many** (#1301), and **compaction thresholds** (#1132, #690). Both are owned by their own open issues (`docs/deferrals.jsonl` key `1305-compaction-count-warning`). The re-read size estimate and warning (D26) stay in scope.
- **Re-reading only from the step the chat had reached.** It could cut the re-read to the header plus the current step and later steps. Q2 picks the whole file (a partial read can miss a loop-back step), so this is deferred (`docs/deferrals.jsonl` key `1305-reread-from-current-step`).
- **Naming the run's exact files in the message.** Ruled out by the owner's answer Q152 B: the message stays fixed text per decision `700-session-start-rules-read-advisory`.
- **Antigravity App `swarm` workers.** They run no workspace-plugin hook at all (`.bkit/core/.bkit/providers.md` § Rules-read advisory, the existing documented limit), so no route exists to add.
- **A copy of the workflow prompt in the run's logs.** The issue rules it out: a copy is large, is committed and goes stale when `dev` changes the workflow mid-run.
- **The Windows state-dir mismatch.** The JS state dir drops the uid suffix when `process.getuid` is missing (`session-rules-advisory.js:19-22`), while the shell dir always adds `-$(id -u)` (`preflight-rules.sh:29-30`). It predates this design, and the fixed message does not depend on it (`docs/deferrals.jsonl` key `1305-windows-state-dir-mismatch`).
- **Cataloguing the rules-read advisory sentences in `.bkit/instructions.md` § Hook Text.** The section lists only GateGuard, ReadGuard and Guardrails messages today (`.bkit/instructions.md:22`); the gap predates this design (`docs/deferrals.jsonl` key `1305-hook-text-catalog-rules-advisory`).
- **An automated cross-host compaction canary.** No CI job can drive five hosts through a real compaction. The run-time signal here is the existing chat statistics plus a per-release recheck (D30); a canary is its own cycle (`docs/deferrals.jsonl` key `1305-cross-host-compaction-canary`).

## Reuse & Prior Art

<!-- prettier-ignore -->
| Capability | Prior art | Verdict | Why |
| --- | --- | --- | --- |
| Per-chat hook state (`compactPending`, and the new `compactedAt`, `agCheckpoint`, `agOffset`) | `.bkit/core/hooks/session-rules-advisory.js` state dir, `readRulesStateFile`, `writeRulesStateFile` | `EXTEND` | Adds keys to the existing `<chat id>.json`. Q3 allows no new storage, and the trust checks already exist. |
| Telling a `/bkit-*` workflow from a chat inside a hook | `guardContext` (`.bkit/core/hooks/guardrails-context.js:131`) | `REJECTED` | The fixed message names no run, so no hook needs to know which run a chat is on. |
| The post-compaction message | `RULES_COMPACT_ADVISORY` in `session-rules-advisory.js`, `BKIT_RULES_COMPACT_ADVISORY` in `preflight-rules.sh` | `EXTEND` | Both constants gain the fixed workflow sentence, so the wording keeps one home per part, kept equal by the existing parity test. No composer and no interpolation (decision `700-session-start-rules-read-advisory`). |
| Host to installed workflow file path, for the re-read size estimate | `.bkit/core/.bkit/router.md` § Step 4 table; install modules (`.bkit/core/engine/install/modules/codex.ts`, `antigravity.ts`, `manifest.ts`) | `EXTEND` | The estimate (D26) needs the size of the file the agent will re-read. One exported map on the install side, with a test that the router table matches it, avoids a second copy. |
| Claude delivery | `preflight-rules.sh` `"source":"compact"` branch | `EXTEND` | It emits the extended constant. It reads no state, so no `python3` and no JSON parsing, as decision `700-session-start-rules-read-advisory` requires. |
| Codex delivery | `.bkit/core/.codex/hooks/bkit-rules.cjs` → `rulesCompactAdvice` on `SessionStart` `source: "compact"` | `EXTEND` | Returns the extended constant, inside the part. The driver (`bkit-rules.cjs:58-62`, below `// bkit:end`) stays unchanged. |
| OpenCode delivery | `.bkit/core/.opencode/plugin/bkit-rules.js` → `rearmRulesCompactAdvice` and the re-armed branch of `rulesReadAdviceOnce` | `EXTEND` | Same: the re-armed branch returns the extended constant. The 2.x `session.compaction.ended` subscription already exists in the driver and already calls `rearmRulesCompactAdvice`, so no driver changes. |
| Cursor delivery | None. Searched `.bkit/core/.cursor/hooks/` (`bkit-preflight.sh`, `bkit-gateguard.cjs`, `bkit-guardrails.cjs`, `bkit-readguard.cjs`) and `.bkit/shared/.cursor/hooks.json`: no Cursor driver loads the JS rules part | `NEW` | A new Cursor `bkit-rules.cjs` driver adapted from the Codex driver, rendered from the existing part and its re-arm functions: `preCompact` re-arms, `postToolUse` delivers `additional_context` (spike C6, C7). Putting it in `bkit-readguard.cjs` instead would break the byte-identical Claude, Codex and Cursor read-guard blocks that `readguard-parity.integration.test.ts` asserts. |
| Antigravity stand-in compaction signal | The transcript's `CHECKPOINT` record (spike C11); the payload's `transcriptPath` and `stepIdx`; `.bkit/core/hooks/antigravity-hook.js` deny-once (`adviseOnce`); the read guard's existing `PreToolUse` registration (`view_file\|read_file\|run_command`) | `EXTEND` | The stand-in runs inside the Antigravity read guard's managed block, which splices `session-rules-advisory.js`, so it adds no registration and no fourth process per read. It reads only the transcript bytes appended since its stored offset, so it needs no tail parser and leaves `readAntigravityContextSize` in the engine. |
| Read-guard reset on OpenCode 2.x | `rearmRulesCompactAdvice` (in the part, called by the existing 2.x subscription in `bkit-rules.js`); `resetReadLog` (`readguard-engine.js:189`) | `EXTEND` | The re-arm also merges `compactedAt` into the state file. Inside its managed block, the read guard resets the session's log when `compactedAt` is newer than the log's last reset. The read guard's own `setup(ctx)` sits below `// bkit:end` (`bkit-readguard.js:71`, `:117-119`), so subscribing there would reach existing installs only through a migration. |
| Read-guard reset on Antigravity | `resetReadLog` (`readguard-engine.js:189`) | `EXTEND` | The stand-in runs in the read guard's own process, so it calls the reset directly for that `conversationId`. |
| Delivering driver changes on upgrade | `RETIRED_DRIVER_HASHES` (`.bkit/core/engine/install/write.ts:1194`), `EDITED_DRIVER_FIXES` (`:1250`), `docs/migrations.md` rows 21-27 | `REJECTED` | Every behaviour change sits inside a managed block, which `bkit upgrade` rewrites (D22). |
| Run-time signal that a route still delivers | The chat statistics' `usage.*.compactionRulesRereads` (`.bkit/jsonl.md` § Per-Kind Fields, `chat`): compactions followed by a `.agents/rules.md` read | `USE` | The message names the rules file first, so a host release that breaks a route shows as a drop in this count on every host, Claude included, with no new hook write (D30). |
| Antigravity App fallback line | `.bkit/core/engine/commands/workflow/compaction-advice.ts` `formatCompactionSentence` (`recommend-once` at `steps finish`) | `EXTEND` | The recommendation already reaches the owner, who runs `/compact` by hand on the App; it gains the fixed message as the line to send. |
| Re-read size diagnostics | `workflows start` and `steps finish` output (`ctx.emit`) | `EXTEND` | One `rereadEstimate` field, no new log and no new row type. |

## Architecture

One fixed message, five delivery routes. Each host's compaction route delivers the same extended constant from the hook parts. The engine writes nothing to the per-chat state file; it only estimates the re-read size. No new file, dir, ledger or advisory system is added (issue constraint, Q3). Every behaviour change sits inside a `bkit:start` / `bkit:end` managed block, so `bkit upgrade` delivers it to existing installs (D22).

```mermaid
flowchart LR
    subgraph ENGINE["CLI process"]
        START["workflows start<br/>(re-read estimate)"]
        FINISH["steps finish<br/>(re-read estimate;<br/>App fallback line)"]
    end
    subgraph HOOKS["Host hooks"]
        SH["preflight-rules.sh<br/>Claude"]
        JS["session-rules-advisory.js<br/>Codex, OpenCode, Cursor"]
        RG["read guards<br/>reset on the same signal;<br/>Antigravity stand-in"]
    end
    STATE["OS temp: bkit-rules-advisory-uid/<br/>chat id .json"]
    JS --> STATE
    RG --> STATE
```

<!-- prettier-ignore -->
| Component | Owns | Boundary |
| --- | --- | --- |
| Engine estimate (`workflows start`, `steps finish`) | Resolving the host the run's `runtime-resolved` row records, the host's installed workflow file from the install-side map, the run's input file, and estimating the re-read tokens against the window. | Reads files only; writes no hook state. An estimate error drops the field and never fails the verb. |
| Hook part `session-rules-advisory.js` | The startup sentence, the extended post-compaction constant, the merge-on-write rule, the `compactedAt` merge on re-arm and the `BKIT_COMPACT_REREAD=off` switch. | Plain declarations only: `renderParts` inlines it into each host driver, so no `export` or `import`. |
| Hook part `antigravity-hook.js` | The Antigravity stand-in: the `CHECKPOINT` check over the transcript bytes appended since `agOffset`, the claim before the deny, and the deny-once delivery. | Antigravity drivers only. Fail-open: any read or claim error allows the call and drops the message (D25). |
| Hook part `preflight-rules.sh` | The same constant for the shell hosts, the Claude-compat-under-Grok skip and the off switch. | No `python3`, no `node`, no state read on compaction. Fail-open and bash 3.2-safe (D24). |
| Host drivers | Delivery on each host's compaction route (table below). | Behaviour changes stay inside the managed blocks, so no driver needs a migration. |
| Read guards | Forgetting a chat's reads on the same signal that delivers the message. | Claude, Codex and Cursor already reset on `PreCompact`. OpenCode 2.x resets when the state file's `compactedAt` is newer than its log. The Antigravity read guard hosts the stand-in and resets its own log. |
| `providers.md` | The per-host route, the live-checked version, the fallback, the off switch beside `BKIT_READGUARD=off` and `BKIT_COMPACTION_ADVICE=off`, the re-read size floor in § Context compaction, and the per-release recheck of each route. | One home for host facts (goal **One home per fact**). |
| `docs/observability.md` § Signals and § Log Format | The `rereadEstimate` signal and its `[bkit-workflows]` / `[bkit-steps]` warning lines. | One row per signal. |

**Delivery per host:**

<!-- prettier-ignore -->
| Host | Compaction signal | Delivery channel | Status before build |
| --- | --- | --- | --- |
| Claude | `SessionStart` with `"source":"compact"` | `additionalContext` from `.claude/hooks/bkit-preflight.sh` | Proven on Claude Code 2.1.358, with the agent reading all three files to their last line (spike C2, C3). |
| Codex | `SessionStart` with `source: "compact"` | `additionalContext` from `.codex/hooks/bkit-rules.cjs` | Proven on codex-cli 0.179.0 (spike C2, C3). |
| OpenCode | 1.x `session.compacted`, 2.x `session.compaction.ended` | Re-arm, then the next deliverable tool result | Proven on OpenCode 2.6.5 (spike C2, C3). |
| Cursor | `preCompact`, whose payload carries `conversation_id` (spike C7) | `preCompact` re-arms and the next `postToolUse` delivers `additional_context` from a new `.cursor/hooks/bkit-rules.cjs` | Not yet proven after a compaction. On the Cursor CLI (Grok Build 2.0.25), `postToolUse` `additional_context` reached the model on turn 1, before any compaction (spike C6); the re-arm at `/compact` followed by delivery on the next `postToolUse` was never run end to end. Build Task 0 check 2 runs it before any Cursor delivery code, and records "no route" with the fallback if it fails. `sessionStart` does not re-fire after a summary (spike C4), and `preToolUse` fires only for `Shell` there (spike C5). The Cursor IDE is checked in build Task 0 check 1, with "no route" and the fallback recorded if it fails (spike C10, Settled question 6). |
| Antigravity CLI | A new `CHECKPOINT` record in `transcript.jsonl`, after `/compact` and after an automatic compaction (spike C11) | Deny-once on the read guard's `PreToolUse` with the message as `reason` | Proven on `agy` 1.6.4, with the agent reading the files to their last line (spike C15). |
| Antigravity App | The owner runs `/compact` by hand (`recommend-once`, `providers.md` § Per-surface compaction behaviour) | Same stand-in where proven; the fallback is the fixed message inside the steps-finish recommendation | The stand-in is used where build Task 0 finds the record, else the fallback line (spike C16, Settled question 7). |

The spike's C2 and C3 runs delivered a message naming the exact files; the fixed message's wording is checked live per host in build Task 0 check 5 (Flow 4).

**Integration points:** the start verb and `steps finish` (re-read estimate), the router's per-host command table (`.bkit/core/.bkit/router.md` § Step 4), `compaction-advice.ts` (its `autoCompactWindow` read serves the re-read estimate, and `formatCompactionSentence` carries the App fallback line), and the renders that inline the parts into each host's driver.

## Data Model

The existing per-chat state file `<os tmp>/bkit-rules-advisory-<uid>/<chat id>.json`, capped at 4096 bytes by the reader. New keys are in bold. The message itself is never stored: every route delivers the constant from its part.

<!-- prettier-ignore -->
| Key | Type | Written by | Meaning |
| --- | --- | --- | --- |
| `at` | Unix ms | every writer | Last write. |
| `host` | `claude-code` / `codex` / `opencode` / `cursor` / `antigravity` | hooks | The host that runs the chat. |
| `compactPending` | `true` | OpenCode, Cursor | A compaction was seen and its message is not yet delivered. |
| **`compactedAt`** | Unix ms | OpenCode re-arm | The last compaction seen; the OpenCode read guard resets a session's log when it is newer than the log's last reset. |
| **`agCheckpoint`** | integer | Antigravity stand-in only | The `step_index` of the last `CHECKPOINT` handled. A `CHECKPOINT` stays in the transcript for good, so a flag cannot tell a new one from an old one (spike Design Impact, C14). |
| **`agOffset`** | integer | Antigravity stand-in only | The transcript byte offset read so far, so each call reads only the bytes appended since. |

**Rules:**

- Every JS hook write reads the file, keeps every key it does not own and writes the merged body.
- `BKIT_COMPACT_REREAD=off` makes every route return today's rules-only compaction line and turns the Antigravity stand-in off.

**The post-compaction message** (the extended `RULES_COMPACT_ADVISORY` / `BKIT_RULES_COMPACT_ADVISORY` constant in both parts, wording final at plan time):

```text
[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it. If you are running a /bkit-* workflow, read its workflow file and the run's input file again too, each to its last line, continuing from where a read stops early.
```

The state file lives in OS temp and never in the repo.

**Output change:** `workflows start` and `steps finish` output gain `rereadEstimate`. No `status.jsonl` row and no ledger changes.

<!-- prettier-ignore -->
| `rereadEstimate` field | Values |
| --- | --- |
| `rereadTokens` | Estimated tokens of the rules file, the installed workflow file and the input file, from their byte sizes at about 4 bytes per token |
| `window` | `bkit.providers.autoCompactWindow`, as `compaction-advice.ts` reads it |

## Components / Flows

**Flow 1: re-read estimate.** `workflows start` (fresh or resumed) and every `steps finish` resolve the host the run's `runtime-resolved` row records, the host's installed workflow file from the install-side map that matches `router.md` § Step 4, and the input path `{dirname(status)}/{workflow}-input-{run}.md`. They estimate `rereadTokens` from the three files' byte sizes (a missing input file counts as zero) and read `window`. When the estimate passes 40% of the window, the verb writes one `[bkit-workflows]` or `[bkit-steps]` warning to stderr naming both numbers, and it emits `rereadEstimate` in its output. The agent takes no action on it, and the workflow files gain no text for it.

**Flow 2: compaction delivery.**

- Claude: `SessionStart` with `"source":"compact"` → the shell part emits the extended constant. It reads no state.
- Claude-compat run under Grok Build (`GROK_SESSION_ID` set, `CURSOR_PROJECT_DIR` unset) → the shell part emits nothing and writes nothing; Cursor's own hooks serve the chat.
- Codex: `SessionStart` with `source: "compact"` → `rulesCompactAdvice` returns the extended constant and merges its own `at` write.
- OpenCode: compaction event → `rearmRulesCompactAdvice` sets `compactPending` and `compactedAt` by merge → the next deliverable tool result carries the constant once. The read guard resets the session's log on its next call, because `compactedAt` is newer than the log.
- Cursor: `preCompact` → `.cursor/hooks/bkit-rules.cjs` re-arms by merge → the next `postToolUse` delivers the constant once as `additional_context`. Neither entry is registered `failClosed`, so a driver error cannot block a tool call.
- Antigravity: the read guard's `PreToolUse` (`view_file|read_file|run_command`) → the stand-in reads the transcript bytes from `agOffset` to the end → on a `CHECKPOINT` whose `step_index` is above `agCheckpoint`, it claims that index first: an exclusive create (`O_EXCL`) of a `<conversation id>.ckpt-<index>` entry in the existing state dir, which the 24h clean-up removes, followed by a merge of `agCheckpoint` and `agOffset`. Only after the claim succeeds it resets that `conversationId`'s read log and denies once with the constant as `reason`. A failed claim, a missing or unreadable `agCheckpoint` or `agOffset`, or a transcript read error allows the call and drops the message. The same `CHECKPOINT` never fires twice, and a parallel call that loses the claim allows.

**Flow 3: Antigravity App fallback.** When `steps finish` recommends compaction (`recommend-once`), the sentence from `formatCompactionSentence` adds the fixed message as the line for the owner to send after `/compact`. The engine reads the constant from the part through the existing `advisoryHook` loader (`run-facts.ts:744`), so the wording keeps one home.

**Flow 4: live checks.** The spike (`design-spike.md`) settled the CLI surfaces on Claude Code 2.1.358, codex-cli 0.179.0, OpenCode 2.6.5, Grok Build 2.0.25 and `agy` 1.6.4: the routes (C2, C7, C11, C15), the full re-read on every host (C3), resume (C20) and `postToolUse` delivery on the Cursor CLI before any compaction (C6). Each result and version goes into `providers.md`. Build Task 0 runs the checks the spike did not, before any delivery code for those surfaces:

1. Cursor IDE: does `preCompact` carry the chat id after `/summarize` and after an automatic compaction, does the next `postToolUse` `additional_context` reach the model, does `sessionStart` re-fire, and does `preToolUse` fire for `Read` (Settled question 6)?
2. Cursor CLI: after a real `/compact` and after an automatic compaction, does `preCompact` re-arm, does the next `postToolUse` `additional_context` deliver the message, and does the agent then re-read the files to their last line? Spike C6 proved `postToolUse` delivery only on turn 1, before any compaction.
3. Antigravity App: does its transcript record a `CHECKPOINT` after `/compact`, and where does the App keep that transcript (Settled question 7)?
4. Antigravity CLI: the added latency of the stand-in per read-guarded call.
5. Every host with a route: given the fixed message after a real compaction, does a chat running a `/bkit-*` workflow re-read its workflow file and input file to their last line? The spike's C3 runs gave the exact paths, not the fixed text.

**Per-release recheck.** `providers.md` lists, per host, the one live check that proves its route. That check is repeated on each host release that bkit's `providers.md` pins or names, and its version line is updated.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| D4. Every JS hook write keeps the keys it does not own | A separate file for the new keys; leave the whole-file writes as they are | Step 3: the four JS writes (`session-rules-advisory.js:158`, `:177`, `:209`, `:215`) replace the whole file today, which would drop `compactedAt`, `agCheckpoint` and `agOffset` at the next unrelated hook write. A sidecar file is new storage, which Q3 rules out. |
| D8. The message says to read each file to its last line, continuing from where a read stops early, and gives no host read-limit numbers | Host page sizes in the text | Step 6, goal **Quality code out**: Q2 asks the design to say how a capped read reads the whole file. Host limits change with host releases (Claude restored 59,990 of 127,710 characters; Antigravity `read_file` stops at 800 lines), so they stay out. Line counts would be run-specific values, which D31 rules out. |
| D10. Cursor: `preCompact` re-arms and the next `postToolUse` delivers the message as `additional_context` from a new `.cursor/hooks/bkit-rules.cjs`, registered without `failClosed`; build Task 0 check 2 proves the route after a real compaction before any Cursor delivery code | The shell branch on a re-fired `sessionStart`; a `preToolUse` deny-once with the message as `agent_message`; a `preToolUse` allow with `additional_context`; record "no route" straight away; send the message at `preCompact` | Step 3: Cursor's hooks page (https://docs.grok.com/build/agents-window/hooks, fetched 2026-12-26) gives `additional_context` only to `postToolUse`, and describes `sessionStart` as firing on a new conversation. The spike on Grok Build 2.0.25: no `sessionStart` follows `/compact` (C4), `preToolUse` fires only for `Shell`, so a deny arrived after 20 other tool calls (C5), and `postToolUse` `additional_context` reached the model with the first `Read` result on turn 1, before any compaction (C6). The `preCompact` payload carries the chat id (C7). The re-arm-then-deliver path after a real compaction was not run end to end, so Task 0 check 2 runs it. Step 6, goal **Build on the host**. A message sent at `preCompact` is summarised away (issue text). The Cursor IDE is checked in build Task 0 check 1 (Settled question 6). |
| D11. Antigravity: the stand-in fires on a new `CHECKPOINT` record in the transcript, runs in the read guard's process and delivers by deny-once; on the App the steps-finish recommendation also carries the fixed message | A drop in `PLANNER_RESPONSE` context size (`agSize`); a drop in `PreInvocation` `initialNumSteps`; `PreInvocation` `injectSteps` delivery; a new `PreToolUse` registration for `bkit-rules.cjs`; always "no route"; a second transcript parser in the hook; the step-verb reminder | Step 3: on `agy` 1.6.4 a `CHECKPOINT` appears after `/compact` and after an automatic compaction (spike C11), and the deny-once delivery made the agent read to the last line (C15). `initialNumSteps` never drops (C14). The size drop held (C12), but it needs a tail read and a margin against false drops, while the record is direct. Step 5: reading only the bytes appended since `agOffset` inside the read guard's existing process adds no registration, no fourth process per read and no parser move. Step 2: decision `antigravity-advisories-deny-once` rejected `PreInvocation` because an entry stopped all hooks; spike C13 shows the other hooks still fire on 1.6.4, which removes that reason, but `PreInvocation` `injectSteps` delivery is unproven and runs on every model call, so deny-once stands. Decision `1198-compaction-advice-at-steps-finish-only` rejected a mid-step size check for its cost (about 300k tokens per retry, a second parser, temp state); here the retry follows a compaction, when the context is small, no parser is added and the state is the existing file. `rootConversationId` is recorded in `providers.md` as Antigravity's subagent marker. |
| D12. Every read guard forgets a chat's reads on the signal that delivers the message: the OpenCode 2.x read guard resets when the state file's `compactedAt` is newer than its log, and the Antigravity read guard, which hosts the stand-in, resets its own log | The OpenCode read guard subscribing to `session.compaction.ended` in its `setup(ctx)`; the Antigravity rules hook splicing `readguard-engine.js` and `shell-lex.js`; exempt the re-read files from the read guard; accept a repeat note on the re-read | Step 1: Success criterion 4 fails otherwise, and on Antigravity the first page of each re-read would be refused once. Step 2: decision `readguard-repeat-read-hook` already clears the whole session on compaction. Step 5: both chosen routes sit inside managed blocks (D22); the `setup(ctx)` subscription sits below `// bkit:end` (`bkit-readguard.js:71`, `:117-119`). |
| D13. Draft Success criterion 1 changed: one fixed message for every chat, which tells a chat running a `/bkit-*` workflow to re-read its workflow file and input file without naming them | The draft's exact files for a chat with a run and rules only for a chat without one | D31 (owner answer Q152 B). |
| D15. Draft Success criterion 3 and the Process Sketch gain the Antigravity App fallback (the fixed message in the steps-finish recommendation), and the Cursor line gains the `preCompact` re-arm route | The draft's bare "no route" fallback; Cursor `sessionStart` only | D10 and D11. |
| D16. Success criteria 4 and 5 gain the Antigravity "only where proven" limit and the stale "no state on disk" line | Leave them to the plan | Step 1: the "no state on disk" line in `providers.md` § Rules-read advisory, Dedup scope, is wrong today: `bkit_record_host` writes the file (`preflight-rules.sh:23-44`). |
| D17. Subagents get the same fixed message as every other chat | Per-host subagent checks (Claude `agent_id`, Antigravity `rootConversationId`) that send subagents the rules-only line | Step 5: the fixed message names no run, so Q5's purpose, that a subagent is never told its parent's run, holds on every host with no check. A subagent runs no `/bkit-*` workflow, so the conditional half does not apply to it. Per-host checks would add moving parts and could not cover Codex, whose subagent hooks carry the parent's `session_id` (spike C17). |
| D18. Only a compaction gets the wider message; a resume gets today's startup line | Every resume gets the wider message | Step 3 (Q6): the read is lost only when a summary replaces the history, and no host fires its compaction signal on a resume (spike C20). |
| D19. The install side exports one host-to-workflow-file map, and a test checks the router table against it | A second copy of the table inside the engine estimate | Step 6, goal **One home per fact**, and `Improve over duplicate`. |
| D20. Diagnostics: `workflows start` and `steps finish` emit `rereadEstimate` (`rereadTokens`, `window`) and warn on stderr with a `[bkit-workflows]` or `[bkit-steps]` line; `docs/observability.md` § Signals lists them; hooks store no `lastAdvice` and no delivered count | A `status.jsonl` field; a last-outcome key written by every hook; a delivered count merged by the JS hooks | Step 5: the estimate needs no stored history, and the chat statistics already show deliveries (D30). A hook-side key or count adds a write to every delivery path. |
| D21. Every hook, guard, registration and state-file edit is listed for the owner's plan-time approval and not decided here | Decide them in the design | Q7 and the `Sensitive files` rule. |
| D22. Every behaviour change sits inside a `bkit:start` / `bkit:end` managed block, with no exception | Owner-confirmed driver migrations (a retired-driver hash in `write.ts:1194`, an `EDITED_DRIVER_FIXES` entry at `:1250`, a `docs/migrations.md` row and a fixture test) for the OpenCode read guard | Step 1, rule `bkit migrations`: an edit outside the markers reaches existing installs only through a migration the owner confirms first. Step 5: in-block changes reach every install through `bkit upgrade`, need no migration and no hand sync of bkit's own Tier-2 mirrors. |
| D23. Draft Success criterion 2 changed from "before the next tool call" to "with the next tool result", and names the Cursor CLI and IDE | Keep "before the next tool call" | D10: only `postToolUse` delivers on the Cursor CLI before 20 other calls have run (spike C5, C6). |
| D24. The new shell code (the extended constant, the Claude-compat-under-Grok skip and the off switch) is fail-open and bash 3.2-safe; a Bats test runs the part under `set -euo pipefail` in both drivers under `/bin/bash` and asserts exit 0 and one valid JSON document | Untested shell branches | Step 1: both drivers run under `set -euo pipefail`, and Cursor registers `sessionStart` `failClosed: true` (`.bkit/shared/.cursor/hooks.json:5`), so a fault refuses the Cursor session; on Claude it stops the script before the tracker guard. |
| D25. The Antigravity stand-in claims a `CHECKPOINT` before it denies, allows and drops the message on any claim or read failure, treats a missing `agCheckpoint` or `agOffset` as no compaction, and never fires twice on one `CHECKPOINT`; `BKIT_COMPACT_REREAD=off` turns the stand-in and the wider message off, listed beside `BKIT_READGUARD=off` and `BKIT_COMPACTION_ADVICE=off` | Deny first, then record (the draft order); no switch | Step 1: each hook call is its own process, so a deny it cannot record blocks every retry (`adviseOnceDelivery` in `antigravity-hook.js`), and three parallel first calls all denied in spike C15. A lost reminder costs less than a blocked chat. Step 2: the two existing switches are the precedent. |
| D26. The engine estimates the re-read's tokens at `workflows start` and `steps finish` and warns on stderr when the estimate passes 40% of `autoCompactWindow`; `providers.md` § Context compaction records the re-read floor | No size signal; a partial read or a dropped input file for oversize runs (rejected by Settled question 5) | Step 6, goal **Runs finish unattended**. Measured in this repo: `build-input-*.md` median 44,926 bytes, p90 154,838, maximum 249,327 (158 files), so a build chat re-reads about 54k tokens at the median, 82k at p90 and 106k at most, against an allowed window floor of 100,000 and Claude's documented kill after three refills in a row. At 40%, every build chat on a 100,000 window warns, and on a 200,000 window the median stays quiet while the p90 warns. |
| D27. The shell part recognises a Claude-compat run under Grok Build (`GROK_SESSION_ID` set, `CURSOR_PROJECT_DIR` unset) and emits nothing and writes nothing | Write nothing only when the file names another host; skip the write when the file names this host | Step 3: spike C9 captured both env shapes and the overwrite, which drops the Cursor chat's re-arm and sends a second startup line. Step 5: skipping the whole run removes both; the other options keep the second line. |
| D30. The run-time signal that a route still delivers is the existing chat statistics' `compactionRulesRereads`; the new Cursor `bkit-rules.cjs` joins the `bkit check` mirror drift gate with the other four hosts' drivers; `providers.md` carries each route's per-release recheck | A delivered count merged by the JS hooks and copied to `status.jsonl` at `steps finish`; an automated canary | Step 2: the count already exists and covers every host, Claude included. Step 5: it adds no hook write. A canary is out of scope (Out of Scope). |
| D31. The post-compaction message is fixed text: today's rules sentence plus one generic sentence telling a chat running a `/bkit-*` workflow to re-read its workflow file and input file too. It carries no run-specific value, and the engine writes no run record | An engine-written per-chat record holding a message with the run's paths, feature id, run number and line counts | Step 1: owner answer Q152 B ("q152 - I'd prefer fixed text", https://github.com/cbartens/bkit/issues/1305#issuecomment-8071398172). Step 2: decision `700-session-start-rules-read-advisory` keeps the advisory a constant. It is the issue's `Smallest fix` for the message. |

## Approaches Considered

<!-- prettier-ignore -->
| Approach | Verdict | Why |
| --- | --- | --- |
| One fixed sentence added to the shared message, no record (the issue's smallest fix; pragmatic B, optimal-trade-off C, risk-premortem B) | `KEPT` | D31: the owner's answer Q152 B. The Cursor and Antigravity routes, the read-guard resets and the size estimate are layered on. |
| Engine-written per-chat record holding the finished message, with three reader outcomes, merge-on-write, clear by run and a refresh at `steps finish` (pragmatic A, optimal-trade-off A, risk-premortem A and its mitigations) | `REJECTED` | Step 1: the owner's answer Q152 B keeps the message fixed text per decision `700-session-start-rules-read-advisory`. |
| Hook composes the message from stored fields, with the shell hook calling `node` on a compaction (optimal-trade-off A's maintenance choice) | `REJECTED` | No run-specific text is composed (D31). |
| A fixed message that tells the agent to run an engine verb that prints its files (optimal-trade-off B, risk-premortem B mitigation 1) | `REJECTED` | The agent has just lost its workflow file, and with it the `{BKIT}` invocation line, so the fixed text must guess how to call `bkit` in every consumer. It also costs a tool call per compaction and depends on the agent making it. |
| Engine lookup spawned by each hook from the run's `session` rows (risk-premortem C) | `REJECTED` | Step 5: a `node` start on every compaction on five hosts, a blocked OpenCode tool result during the spawn, and no answer where `bkit` cannot be reached. Step 1: it would also put run-specific text into the message (D31). |
| Reminder printed by `bkit` step verbs after detecting a compaction from the transcript (pragmatic C) | `REJECTED` | Step 1: it arrives at the next step verb, after the agent's next action, and decision `1198-compaction-advice-at-steps-finish-only` keeps transcript reads at `steps finish`. Its Antigravity size reading is merged into D11 as one candidate signal. |
| Cursor message sent at `preCompact` | `REJECTED` | The summary replaces it (issue text). `preCompact` only re-arms (D10). |
| New hook keys in a separate sidecar file | `REJECTED` | New storage, ruled out by Q3 and the issue's "no second advisory system". |
| Re-read only the header and the current step | `REJECTED` | Q2: a partial read can miss a loop-back step. Deferred as a later token saving (Out of Scope). |
| Exempt the re-read files from the read guard | `REJECTED` | D12: a reset on the same signal is already the pattern on three hosts and needs no per-file list. |
| Cursor shell branch on a re-fired `sessionStart` | `REJECTED` | Spike C4: no `sessionStart` follows `/compact` on Grok Build 2.0.25 (D10). |
| Cursor `preToolUse` deny-once with `agent_message` (review round 1's recommended fix) | `REJECTED` | Spike C5: `preToolUse` fires only for `Shell` there, so the message arrived after 20 other tool calls (D10). |
| Antigravity size drop (`agSize`) or `initialNumSteps` drop as the signal | `REJECTED` | Spike C14: `initialNumSteps` never drops. The size drop held (C12), but the `CHECKPOINT` record is direct and cheaper (D11). |
| Owner-confirmed driver migrations for every edit outside a managed block | `REJECTED` | D22: in-block routes exist for each one. |
| A delivered count merged by the JS hooks | `REJECTED` | D30: the existing chat statistics already show deliveries on every host. |

## Trade-offs Accepted

- **Fixed text (D31).** Gain: one constant per part, no second writer of the state file, no reader rules and no run record to clear or refresh, and decision `700-session-start-rules-read-advisory` stays whole. Sacrifice: the message does not name the run's files, so an agent whose summary lost which run it was on, or which host copy of the workflow it loaded, cannot follow the second half of the message. The owner accepted this with Q152 B.
- **Whole-file re-read (D8, Q2).** Gain: no skipped loop-back step. Sacrifice: tokens on every compaction. A build chat re-reads about 32k tokens of `bkit-build.md` (127,710 characters, 1,533 lines) plus an input that embeds the plan, design and audits, and on Claude part of that duplicates the half the host already restored. On a small window this raises the floor after a summary and can bring the next compaction sooner. The warning (D26) shows it but does not prevent it (Settled question 5).
- **Subagents get the same message (D17).** Gain: no per-host subagent checks. Sacrifice: a compacted subagent reads one conditional sentence that does not apply to it.
- **Antigravity stand-in (D11, D25).** Gain: the CLI, which can compact by itself, gets the message. Sacrifice: a small appended-bytes read on every read-guarded tool call, a transient claim entry per compaction in the state dir, the bus-factor risk of depending on host internals, and a live recheck on each Antigravity release. A compaction followed first by an edit tool call waits for the next read-guarded call, because the stand-in rides the read guard's registration.
- **Cursor delivery with the tool result (D10, D23).** Gain: the message reaches the model after the first tool call that follows a compaction. Sacrifice: the agent has already made that one call before it reads the message.

## Risks & Open Questions

- **Owner answer Q152 B — the message stays fixed text.** The owner answered the design's open question on run-specific text with "q152 - I'd prefer fixed text" (https://github.com/cbartens/bkit/issues/1305#issuecomment-8071398172). The design follows it (D31); no open question remains on the message's content.
- **The summary can lose the run.** With fixed text, an agent whose summary no longer says which workflow and run it was on cannot tell which files to re-read; the issue's `Smallest fix` names this give-up. Two issue success criteria are met only in this weaker form: the message does not name "its own host's copy of the workflow file", and a chat running no workflow gets the same message, whose workflow sentence is conditional, not a rules-only message. Build Task 0 check 5 shows how agents follow the fixed text after a real compaction.
- **Settled question 3 (assumption) — how should the Antigravity stand-in detect a compaction?** Use only the transcript's `CHECKPOINT` record, reading the transcript bytes appended since the last call. No context-size backup signal.
  - Step: 3. On Antigravity CLI `agy` 1.6.4 the transcript gains a `CHECKPOINT` record after both a manual and an automatic compaction (spike C11), and a deny-once stand-in on it made the agent re-read the files to their last line (spike C15). The size-drop backup adds a 256 KiB tail read and an unproven false-drop risk.
  - Evidence: `docs/plans/202612/logs/1305-compaction-re-read/design-spike.md:26`.
  - An owner answer overrides it.
- **Settled question 5 (assumption) — what happens when the re-read is too large for the chat's window?** The message always says to read the whole files, and the engine only warns when the estimate passes 40% of the window (D26). No partial read and no dropped input file for oversize runs.
  - Step: 6, goal **Runs finish unattended**. A partial read or a dropped input can skip a step the run still needs, which the whole-file answer (Q2) exists to prevent; the warning leaves the window size to the owner.
  - Evidence: goal **Runs finish unattended**.
  - An owner answer overrides it.
- **Settled question 6 (assumption) — does the Cursor route also work in the Cursor IDE?** Ship the route for both surfaces once build Task 0 check 2 proves it on the CLI, check the IDE in build Task 0 check 1, and record "no route" with the fallback in `providers.md` for a surface whose check fails.
  - Step: 6, goal **Build on the host**. The route costs nothing where it does not fire, and Task 0 settles each surface before any claim about it ships.
  - Evidence: goal **Build on the host**.
  - An owner answer overrides it.
- **Settled question 7 (assumption) — does the Antigravity App write the same `CHECKPOINT` record as the CLI?** Use the stand-in on the App where build Task 0 (Flow 4.3) finds the record, else rely on the fallback line in the steps-finish recommendation.
  - Step: 6, goal **Build on the host**. The stand-in fills the gap wherever a live check proves a signal, and one more live check is the only cost.
  - Evidence: goal **Build on the host**.
  - An owner answer overrides it.
- **Every grill answer is the manager's, not the owner's.** Q1-Q7 were answered by the manager of the managed run on #1094 (`by: manager`). The design follows each one as assumed, except where the owner's answer Q152 B replaced Q1's engine-written record; the owner has confirmed none of them, and D13, D15 and D16 change the manager-accepted draft. The owner accepted this reviewed design over the spike's FAIL with Q153 A (https://github.com/cbartens/bkit/issues/1305#issuecomment-8071563634).
- **Live checks still decide four surfaces (Flow 4).** The spike settled the Claude, Codex, OpenCode and Antigravity CLI routes (spike C2, C3, C7, C11-C15, C20). The Cursor CLI after a real compaction (Task 0 check 2), the Cursor IDE (Settled question 6), the Antigravity App (Settled question 7) and the fixed text's effect on every host (Task 0 check 5) need runs the spike did not make. Grok Build runs Cursor's hooks only with `cursor_hook_entries` on (`providers.md` § ReadGuard, Gaps); the spike enabled it per run with `GROK_CURSOR_HOOK_ENTRIES=1`.
- **Hook writes can race.** The JS hook writer rewrites in place (`O_TRUNC`), so two hook processes of one chat can drop each other's merged keys. The Antigravity stand-in's `O_EXCL` claim keeps a lost `agCheckpoint` from denying twice (D25); the plan decides whether the JS writer moves to write-then-rename, as the shell writer already does.
- **A fault in the new shell code can refuse a Cursor session.** The shell part runs under `set -euo pipefail` in a hook Cursor registers `failClosed: true`; on Claude the same fault skips the tracker guard. D24 keeps it fail-open and requires the Bats test under `/bin/bash`.
- **The Antigravity stand-in can deny tool calls.** A false `CHECKPOINT` match, a claim that does not land, or parallel first calls could deny more than once. D25 claims before it denies, allows on any failure, and `BKIT_COMPACT_REREAD=off` turns it off.
- **A host release can stop a route without any error.** A renamed event, field or `source` value ends delivery silently. The chat statistics' `compactionRulesRereads` shows the drop, and `providers.md` carries each route's per-release recheck (D30).
- **Old installed drivers.** A consumer whose drivers predate this change keeps today's rules-only line and replaces the whole state file on its next hook write, dropping the new keys. That is safe, and `bkit check` reports the stale driver.
- **Token cost per compaction (Q2).** About 32k tokens for `bkit-build.md`, plus the input file, which embeds the plan, design and audits (`workflows.ts:3054-3076`): about 54k tokens for a median build chat, 82k at p90 and 106k at most (D26, Settled question 5). Counting compactions stays with #1301.
- **Contract change.** `workflows start` and `steps finish` output gain `rereadEstimate`. Per `Contract changes`, the plan greps `.bkit/core/workflows/`, `.bkit/core/prompts/` and `.bkit/core/docs/templates/` for readers of that output and traces the resume, no-plan convert, per-group and remediation paths. `docs/observability.md` § Signals gains the field.
- **Doc drift found while designing.** In scope (Success criterion 5): `providers.md` § Rules-read advisory, Dedup scope, says Claude and Cursor's `SessionStart` hooks hold no state on disk, which `bkit_record_host` contradicts; and § ReadGuard says OpenCode 2.0 plugins get no event subscription, while `bkit-rules.js` subscribes on 2.6.5. Outside this design: `docs/security.md:22` still says "Cursor runs no bkit hook today", stale since #1289 closed. That line belongs to the owner-answer guard, so it is proposed here, not fixed.
- **Sensitive-file changes for the owner to approve at plan time (Q7), named, not decided:**
  - `.bkit/core/hooks/session-rules-advisory.js`: the extended post-compaction constant, merge-on-write in the four writes, the `compactedAt` merge on re-arm, and the off switch.
  - `.bkit/core/hooks/preflight-rules.sh`: the extended post-compaction constant, the Claude-compat-under-Grok skip and the off switch.
  - `.bkit/core/hooks/antigravity-hook.js`: the `CHECKPOINT` stand-in, its claim and its fail-open deny-once.
  - `.bkit/core/hooks/readguard-engine.js`: the reset when the state file's `compactedAt` is newer than the log, reading the state file through `session-rules-advisory.js`, which the OpenCode read guard's managed block then splices. The Claude, Codex and Cursor read-guard blocks stay byte-identical for `readguard-parity.integration.test.ts`.
  - `.bkit/core/.codex/hooks/bkit-rules.cjs`: no driver change; the part it splices carries the extended constant.
  - `.bkit/core/.opencode/plugin/bkit-rules.js` and `.bkit/core/.opencode/plugin/bkit-readguard.js`: no driver change; the parts they splice carry the extended constant and the `compactedAt` reset.
  - `.bkit/core/.agents/plugins/bkit/hooks/bkit-readguard.cjs`: its managed block splices `session-rules-advisory.js` and calls the stand-in. No `hooks.json` registration changes.
  - New `.bkit/core/.cursor/hooks/bkit-rules.cjs` and `.bkit/shared/.cursor/hooks.json` `preCompact` and `postToolUse` entries, neither registered `failClosed`; plus the install manifest and render entries that ship the new driver and the `bkit check` drift coverage for it.
  - `.bkit/core/.claude/hooks/bkit-preflight.sh` and `.bkit/core/.cursor/hooks/bkit-preflight.sh`, only if the splice of the shell part needs a change.
- **Untrusted input.** No embedded directives were seen in the parts of `related-issues.md` read for this design.

## Suggested Workstreams

### WS-1: Owner decisions and protected-edit approvals

#### Scope

- The plan-time owner gate that every protected edit waits on (D21, Q7, `Sensitive files`): the full Sensitive-file changes list in Risks, for all three plans, including the new Cursor driver and the `hooks.json` entries.
- The owner's answers Q152 B (fixed text, D31) and Q153 A (this reviewed design accepted over the spike's FAIL), recorded so later workstreams build against them.
- Settled questions 3, 5, 6 and 7 (A) stand as assumptions unless an owner answer overrides one; any override is recorded here so later workstreams build against one answer each.
- Owner confirmation of the manager-only grill answers Q1-Q7 and of the draft Acceptance Scenario changes D13, D15, D16 and D23.
- The plan's choice for the JS writer: in-place `O_TRUNC` or write-then-rename (Risks, Hook writes can race), handed to WS-2.

#### Requires

[]

#### Rationale

Chronological boundary: no protected hook, guard, registration or state-file edit may start before the owner approves it, and an owner override of a settled question changes what WS-2, WS-9 and WS-11 build. One gate for all of them keeps the approvals in one place.

### WS-2: Shared JS hook part (`session-rules-advisory.js`) with Codex and OpenCode delivery

#### Scope

- The extended post-compaction constant (Data Model), exposed as a plain declaration that `renderParts` inlines (no `export` / `import`).
- Merge-on-write in the four JS writes (`:158`, `:177`, `:209`, `:215`): keep every key the writer does not own (D4); the write-in-place vs write-then-rename choice from WS-1.
- The `compactedAt` merge in `rearmRulesCompactAdvice` (D12).
- `BKIT_COMPACT_REREAD=off` returns today's rules-only line (Success criterion 6).
- Codex delivery: `rulesCompactAdvice` on `SessionStart` `source: "compact"` returns the extended constant; no driver change.
- OpenCode delivery: the re-armed branch of `rulesReadAdviceOnce` returns the extended constant once (1.x `session.compacted`, 2.x `session.compaction.ended`); no driver change.
- Resume keeps today's startup line (D18, Q6).
- Data model keys owned here: `compactedAt`; the merge rule that keeps `compactPending`, `agCheckpoint` and `agOffset`.
- Tests: merge-on-write across every JS write path, the off switch, and the existing constant parity test against the extended shell constant.

#### Requires

[WS-1]

#### Rationale

Domain boundary: the part is the single home of the JS wording and the state writer (goal **One home per fact**). Every other workstream splices or reads it, so it must exist first.

### WS-3: Shell part (`preflight-rules.sh`) and Claude delivery

#### Scope

- The extended post-compaction constant, equal to the JS one by the existing parity test.
- The Claude-compat-under-Grok skip (`GROK_SESSION_ID` set, `CURSOR_PROJECT_DIR` unset): emit nothing, write nothing (D27).
- `BKIT_COMPACT_REREAD=off`.
- Claude delivery on `SessionStart` `"source":"compact"` through `.claude/hooks/bkit-preflight.sh`; `.bkit/core/.claude/hooks/bkit-preflight.sh` and `.bkit/core/.cursor/hooks/bkit-preflight.sh` touched only if the splice needs it.
- The Bats test (D24): the part under `set -euo pipefail` in both drivers under `/bin/bash`, the Grok skip and the off switch, exit 0 and one valid JSON document; the Cursor `sessionStart` `failClosed: true` case included.

#### Requires

[WS-1, WS-2]

#### Rationale

Domain boundary: the shell hosts cannot parse JSON or call `node` (decision `700-session-start-rules-read-advisory`), so the shell part is its own unit with its own test tier (Bats). It needs WS-2's settled constant wording.

### WS-4: Engine re-read size estimate

#### Scope

- The install-side exported host-to-workflow-file map and the test that `.bkit/core/.bkit/router.md` § Step 4 matches it (D19).
- Flow 1: the re-read estimate at `workflows start` (fresh or resumed) and every `steps finish`, from the host the run's `runtime-resolved` row records, the installed workflow file and `{dirname(status)}/{workflow}-input-{run}.md`; the 40% stderr warning; `rereadTokens` and `window` from `compaction-advice.ts`'s `autoCompactWindow` read (D26, Settled question 5).
- `rereadEstimate` in the start and finish output (D20); no workflow text change.
- `docs/observability.md` § Signals and § Log Format (`rereadEstimate`, `[bkit-workflows]` / `[bkit-steps]` lines).
- The `Contract changes` grep across `.bkit/core/workflows/`, `.bkit/core/prompts/` and `.bkit/core/docs/templates/`, traced through resume, no-plan convert, per-group and remediation paths.
- `pnpm build` and `dist/` in the same change.

#### Requires

[WS-1]

#### Rationale

Domain boundary: an engine-only read of file sizes, with no hook code and no state-file write.

### WS-5: OpenCode 2.x read-guard reset

#### Scope

- `.bkit/core/hooks/readguard-engine.js`: inside its managed block, reset a session's log when the state file's `compactedAt` is newer than the log's last reset, reading the state file through `session-rules-advisory.js` spliced into the OpenCode read guard's block (D12, D22).
- No `setup(ctx)` subscription below `// bkit:end`; no change to `.bkit/core/.opencode/plugin/bkit-readguard.js` or `bkit-rules.js` outside managed blocks.
- The Claude, Codex and Cursor read-guard blocks stay byte-identical (`readguard-parity.integration.test.ts`).
- Success criterion 4 for OpenCode 2.x.

#### Requires

[WS-1, WS-2]

#### Rationale

Domain boundary: the read guard is a separate guard with its own parity test; it consumes only WS-2's `compactedAt` merge and nothing from the engine.

### WS-7: Core host docs, mirrors and live verification

#### Scope

- `.bkit/core/.bkit/providers.md` § Rules-read advisory: the wider fixed message, the Claude, Codex and OpenCode routes with their spike versions (Claude Code 2.1.358, codex-cli 0.179.0, OpenCode 2.6.5), subagents getting the same message (D17), resume behaviour, the `BKIT_COMPACT_REREAD=off` switch beside `BKIT_READGUARD=off` and `BKIT_COMPACTION_ADVICE=off`; remove the stale "Claude and Cursor's `SessionStart` hooks hold no state on disk" line (Success criterion 5, D16).
- § ReadGuard: the reset per host for Claude, Codex and OpenCode 2.x; fix the stale "OpenCode 2.0 plugins get no event subscription" line.
- § Context compaction: the re-read size floor (D26).
- The per-release recheck line for Claude, Codex and OpenCode, and `compactionRulesRereads` named as the run-time signal (D30).
- Build Task 0 check 5 (Flow 4.5) on Claude, Codex and OpenCode: the fixed message after a real compaction, and whether a chat running a `/bkit-*` workflow re-reads its workflow file and input file to their last line.
- `pnpm tsx .bkit/core/engine/cli.ts upgrade` once at the end to re-render the mirrors.
- The dogfood run: `pnpm build`, install and upgrade on a fresh scratch consumer, inspect the footprint; old installed drivers keep the rules-only line and `bkit check` reports them (Risks).
- Propose, not fix, the stale `docs/security.md:22` "Cursor runs no bkit hook today" line (out of scope; belongs to the owner-answer guard).

#### Requires

[WS-2, WS-3, WS-4, WS-5]

#### Rationale

Organisational boundary: `providers.md` is the one home for host facts, and its lines must state what the code in WS-2 to WS-5 actually does, in the same change (Docs must match code).

### WS-8: Cursor live checks

#### Scope

- Build Task 0 checks 1 and 2 (Flow 4.1, 4.2): on the Cursor IDE, whether `preCompact` carries the chat id after `/summarize` and after an automatic compaction, whether the next `postToolUse` `additional_context` reaches the model, whether `sessionStart` re-fires and whether `preToolUse` fires for `Read` (Settled question 6); on the Cursor CLI, after a real `/compact` and after an automatic compaction, whether `preCompact` re-arms, whether the next `postToolUse` `additional_context` delivers the message, and whether the agent then re-reads the files to their last line (spike C6 proved delivery only before any compaction).
- Record each result and version for WS-9.

#### Requires

[]

#### Rationale

Chronological boundary: the design orders these checks before any Cursor delivery code. They need only a live host and a throwaway hook, not bkit code from this change.

### WS-9: Cursor delivery driver and registration

#### Scope

- New `.bkit/core/.cursor/hooks/bkit-rules.cjs`, adapted from the Codex driver and rendered from the part: `preCompact` re-arms by merge, the next `postToolUse` delivers the extended constant once as `additional_context` (D10, D23).
- `.bkit/shared/.cursor/hooks.json` `preCompact` and `postToolUse` entries, neither `failClosed`.
- Install manifest and render entries that ship the driver; the driver joins the `bkit check` mirror drift gate (D30).
- Not in `bkit-readguard.cjs`, so the read-guard parity holds.
- `providers.md` Cursor lines: the CLI result from WS-8 with Grok Build 2.0.25, the IDE result or "no route" with the version and fallback (Settled question 6), the `cursor_hook_entries` gap, the per-release recheck, and removal of stale Cursor lines (Success criteria 2 and 5).
- Install and upgrade dogfood for the new driver.

#### Requires

[WS-1, WS-2, WS-3, WS-8]

#### Rationale

Domain boundary: the only new driver and the only new hook registration in the design, on one host. It needs the part it renders (WS-2), the Grok skip that keeps the Cursor CLI's re-arm intact (WS-3), and the CLI and IDE evidence (WS-8).

### WS-10: Antigravity App live check

#### Scope

- Build Task 0 check 3 (Flow 4.3): does the Antigravity App transcript record a `CHECKPOINT` after `/compact`, and where does the App keep that transcript (Settled question 7).
- Record the result and version for WS-11.

#### Requires

[]

#### Rationale

Chronological boundary: decides whether WS-11 enables the stand-in on the App or the App relies on the fallback line only.

### WS-11: Antigravity stand-in and read-guard reset

#### Scope

- `.bkit/core/hooks/antigravity-hook.js`: the `CHECKPOINT` check over the transcript bytes appended since `agOffset`; the claim before the deny (`O_EXCL` `<conversation id>.ckpt-<index>` in the existing state dir, then merge `agCheckpoint` and `agOffset`); `resetReadLog` for that `conversationId`; deny-once with the extended constant as `reason`; fail-open on any claim or read error; missing `agCheckpoint` / `agOffset` means no compaction; never twice on one `CHECKPOINT`; honours `BKIT_COMPACT_REREAD=off` (D11, D12, D25, Settled question 3).
- `.bkit/core/.agents/plugins/bkit/hooks/bkit-readguard.cjs` managed block splices `session-rules-advisory.js` and calls the stand-in; no `hooks.json` change.
- Data model keys owned here: `agCheckpoint`, `agOffset`.
- Tests for parallel first calls (one deny, others allow) and every fail-open path.
- Build Task 0 check 4 (Flow 4.4): the stand-in's added latency per read-guarded call on `agy`, and check 5 (Flow 4.5) on `agy` with the fixed message.
- App enablement per WS-10's result, else "no route" for the App.
- `providers.md` Antigravity lines: the CLI route with `agy` 1.6.4, the App result, `rootConversationId` as the subagent marker, the `swarm` limit kept, the per-release recheck, removal of stale Antigravity lines (Success criteria 3, 4, 5).

#### Requires

[WS-1, WS-2, WS-10]

#### Rationale

Domain boundary: the only route that can deny tool calls, built on host internals, with its own off switch and its own risk (Risks, The Antigravity stand-in can deny tool calls).

### WS-12: Antigravity App fallback re-read line

#### Scope

- Flow 3: `formatCompactionSentence` in `.bkit/core/engine/commands/workflow/compaction-advice.ts` adds the fixed message, read from the part through the existing `advisoryHook` loader, as the line to send after `/compact` in the `recommend-once` sentence at `steps finish` (D11, D15, Success criterion 3 fallback).
- Its `docs/observability.md` or `providers.md` § Per-surface compaction behaviour line, where the recommendation is described.

#### Requires

[WS-2]

#### Rationale

Domain boundary: an engine-side change to the owner-facing recommendation, separate from any hook. It ships whatever WS-10 finds, because the App's owner runs `/compact` by hand.

## Suggested Plans

### P-1: Re-read message on Claude, Codex and OpenCode

#### Deliverable

The extended fixed post-compaction message delivered on Claude, Codex and OpenCode, with merge-on-write hook state, the Claude-compat-under-Grok skip, the OpenCode 2.x read-guard reset, the re-read size estimate and warning, the off switch, and the matching `providers.md` and `docs/observability.md` text. It also carries the owner's approval of every protected edit for all three plans.

#### Covers

[WS-1, WS-2, WS-3, WS-4, WS-5, WS-7]

#### Requires

[]

### P-2: Re-read message on Cursor

#### Deliverable

The Cursor live checks, then the new Cursor `bkit-rules.cjs` driver with its `preCompact` and `postToolUse` registrations, shipped by install and upgrade and covered by the `bkit check` drift gate, delivering the fixed message with the next tool result on each Cursor surface where the live check proves it, with `providers.md` naming the versions and any "no route" fallback.

#### Covers

[WS-8, WS-9]

#### Requires

[P-1]

### P-3: Re-read message on Antigravity

#### Deliverable

The Antigravity `CHECKPOINT` stand-in inside the read guard's process (claim-then-deny-once, read-log reset, fail-open, off switch) on Antigravity CLI, and on the App where the live check proves it, plus the App fallback line in the steps-finish compaction recommendation, with `providers.md` naming the versions and the limits.

#### Covers

[WS-10, WS-11, WS-12]

#### Requires

[P-1]
