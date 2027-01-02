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

Built from the input's `Draft Acceptance Scenario` (accepted by the manager under Q7, not yet by the owner). Each change to the draft has a `Decisions` row (D13-D16).

### Narrative

My chat running `/bkit-build` on any of the five hosts gets compacted. Before its agent does anything else, it is told to read `.agents/rules.md`, this host's installed copy of `bkit-build.md` and the run's `build-input-{RUN}.md` again, each workflow and input file named by its full path and its line count, and it reads all three to their last line before it carries on. A chat that runs no workflow is told to re-read only the rules. Where a host gives bkit no way in, `providers.md` names the version checked and the fallback; on Antigravity App, where I run `/compact` myself, bkit's compaction recommendation already hands me the exact line to send afterwards.

### Success Criteria

1. On Claude, Codex and OpenCode, after each compaction of a chat whose `bkit workflows start` recorded its run, exactly one message names the rules file, this host's installed workflow file and the run's input file. The two run files are given as absolute paths with their line counts. A readable record with no run gives the rules-only message. A record that cannot be read gives the rules line plus the fixed sentence (Q4).
2. On Cursor, after `/compact` and after an automatic compaction, the same message arrives once, before the next tool call, shown on a live Cursor. If no route works, `providers.md` names the checked version, says no route exists and gives the fallback.
3. On Antigravity App and CLI, the same message arrives at most once per compaction, through a stand-in signal proven live on a named version, using no storage beyond the existing state file and hooks. Otherwise the documented "no route" applies, with the fallback: the steps-finish compaction recommendation gives the owner the exact re-read line to send after `/compact`.
4. The message says to read each file to its last line, continuing from where a read stops early. On no host does the read guard report these post-compaction re-reads as repeats, OpenCode 2.x and Antigravity included (Antigravity only where the stand-in is proven).
5. `.bkit/core/.bkit/providers.md` § Rules-read advisory and § ReadGuard describe the wider message and the reset for each host, with the live-verified versions. They keep no stale Cursor or Antigravity lines and no stale "Claude and Cursor's `SessionStart` hooks hold no state on disk" line.

### Key Edge Cases

- **Several workflows in one chat** (`/bkit-auto`, or design then plan): each `workflows start` overwrites the chat's record with the newest run. `workflows close` and `workflows fail` clear every state file whose `run` matches, not only the closing chat's, because the chat that closes a run can differ from the one that started it (`recordChat`, `.bkit/core/engine/commands/workflow/workflows.ts:277`).
- **Parallel workers in one checkout:** the record is keyed by chat id, so a chat is never told another worker's run.
- **Hook writes would wipe the run.** Today `rulesCompactAdvice`, `rearmRulesCompactAdvice` and `rulesReadAdviceOnce` (`.bkit/core/hooks/session-rules-advisory.js:158`, `:177`, `:209`, `:215`) and `bkit_record_host` (`.bkit/core/hooks/preflight-rules.sh:39-40`) replace the whole file. Every hook write keeps unknown keys, and the shell part skips its host write when the file already names this host.
- **Engine and hook write at the same moment:** a torn file reads as damaged and gives the fixed sentence (safe). A lost run is caught because `workflows start` reads its record back and reports `rereadRecord`.
- **The engine cannot confirm the chat** (`hostChat` finds no chat id that a hook record confirms): it writes nothing and reports `rereadRecord: skipped` with the reason. That chat gets the rules-only message after a compaction. This is a known gap (Risks).
- **Record unreadable** (missing, damaged, over 4096 bytes, untrusted dir): the rules line plus the fixed sentence (Q4).
- **A path the shell reader cannot carry** (a `"`, `\`, backtick or control character): the engine stores the fixed-sentence text in place of the exact message.
- **Long run, 24h clean-up:** the hooks delete state files untouched for 24h. `bkit steps finish` rewrites the record, which keeps an active run's record fresh.
- **Debug is no special case.** `{DEBUG_ATTEMPT}` is the run number (`.bkit/core/workflows/bkit-debug.md:98`), and `workflows input` writes `{workflow}-input-{run}.md` for every workflow (`workflows.ts:3077`).
- **Subagents stay rules-only (Q5).** A Claude payload carrying `agent_id` gets the rules line. Antigravity `invoke_subagent` children and OpenCode subagents have their own ids, so they never match the parent's record. Codex reports the parent's `session_id` in a subagent: unless the live check finds a subagent marker, Codex sends the fixed sentence, never the parent's paths.
- **Resume (Q6):** a resume that restores the full history gets today's startup line. Only a resume that loads a summary counts as a compaction, as checked live per host.
- **Worktree removed after `branches land`:** the record was cleared at close. A record left by a run that never closed names a file that is gone, so the agent's read fails where it can see it, and the record ages out after 24h.
- **Sensitive files (Q7):** every hook, guard, registration and per-chat state edit is listed in Risks as an exact protected edit for the owner to approve at plan time.

### Process Sketch

- WHEN a Claude chat running build run 2 of `1305-x` compacts → THEN one message names `.agents/rules.md`, `{worktree}/.claude/commands/bkit-build.md` (1,533 lines) and `{worktree}/docs/plans/{YYYYMM}/logs/1305-x/build-input-2.md` (its line count).
- WHEN a chat that never ran `workflows start`, or whose run closed or failed, compacts → THEN the rules-only message, as today.
- WHEN the chat's record cannot be read → THEN the rules line plus "if you are running a `/bkit-*` workflow, re-read its workflow file and input file too".
- WHEN a Cursor chat compacts → THEN the same message once, through `sessionStart` if it re-fires after the summary, else `preCompact` re-arms it and the next `preToolUse` delivers it. WHEN neither works live → THEN `providers.md` records no route, with the version and the fallback.
- WHEN an Antigravity CLI chat compacts and the proven stand-in signal fires at the next tool call → THEN the same message once for that compaction, and the read guard forgets that conversation's reads.
- WHEN Antigravity App reaches the size bkit recommends compacting at → THEN the steps-finish recommendation also gives the owner the exact re-read line to send after `/compact`.

## Out of Scope

- **The `/bkit-manage` re-read line.** #1073 carries it in the manager's header. The manager's input is its run journal, not an input file, and neither issue waits for the other.
- **Counting compactions and warning on too many** (#1301), and **compaction thresholds** (#1132, #690). Both are owned by their own open issues.
- **Re-reading only from the step the chat had reached.** A step pointer in the record could cut the re-read to the header plus the current step and later steps. Q2 picks the whole file (a partial read can miss a loop-back step), so this is deferred (`docs/deferrals.jsonl` key `1305-reread-from-current-step`).
- **Telling a subagent its parent's run.** Excluded by Q5: the Outcome names the chat that runs the workflow, and a subagent told to read `bkit-build.md` could start running it.
- **Antigravity App `swarm` workers.** They run no workspace-plugin hook at all (`.bkit/core/.bkit/providers.md` § Rules-read advisory, the existing documented limit), so no route exists to add.
- **A copy of the workflow prompt in the run's logs.** The issue rules it out: a copy is large, is committed and goes stale when `dev` changes the workflow mid-run.

## Reuse & Prior Art

<!-- prettier-ignore -->
| Capability | Prior art | Verdict | Why |
| --- | --- | --- | --- |
| Per-chat run record (workflow, FID, run, finished message) | `.bkit/core/hooks/session-rules-advisory.js` state dir, `readRulesStateFile`, `writeRulesStateFile`; `.bkit/core/hooks/preflight-rules.sh` `bkit_record_host` | `EXTEND` | Adds keys to the existing `<chat id>.json`. Q3 allows no new storage, and the trust checks already exist. |
| Engine writes, refreshes and clears the record | `.bkit/core/engine/commands/workflow/run-facts.ts` `advisoryHook` (`:744`), `readHostHooks`, `hostChat` (`:831`); `workflows.ts` start verb (`recordChat` at `:3250`); `steps.ts:2335` `hostChat` call | `EXTEND` | The engine already loads the hook part's own functions in a `vm` context and already knows the confirmed chat at start and at `steps finish`. |
| Message composer (exact message and fixed-sentence fallback) | `RULES_COMPACT_ADVISORY` in `session-rules-advisory.js`, `BKIT_RULES_COMPACT_ADVISORY` in `preflight-rules.sh` | `EXTEND` | One new part function beside the existing sentences, so the wording keeps one home. The fixed sentence becomes a third constant in both parts, kept equal by the existing parity test. |
| Host to installed workflow file path | `.bkit/core/.bkit/router.md` § Step 4 table; install modules (`.bkit/core/engine/install/modules/codex.ts`, `antigravity.ts`, `manifest.ts`) | `EXTEND` | The engine needs the path the router names. One exported map on the install side, with a test that the router table matches it, avoids a third copy. |
| Claude delivery | `preflight-rules.sh` `"source":"compact"` branch | `EXTEND` | It reads `compactAdvice` from the chat's file with a bash pattern and no `python3`, as decision `700-session-start-rules-read-advisory` requires. |
| Codex delivery | `.bkit/core/.codex/hooks/bkit-rules.cjs` → `rulesCompactAdvice` on `SessionStart` `source: "compact"` | `EXTEND` | Returns the stored message in place of the constant. |
| OpenCode delivery | `.bkit/core/.opencode/plugin/bkit-rules.js` → `rearmRulesCompactAdvice` and the re-armed branch of `rulesReadAdviceOnce` | `EXTEND` | Same: the re-armed branch returns the stored message. |
| Cursor delivery, when `sessionStart` re-fires after the summary | `.bkit/core/.cursor/hooks/bkit-preflight.sh` with the spliced `preflight-rules.sh` | `EXTEND` | Same shell branch, keyed on whatever marker Cursor's payload carries. |
| Cursor delivery, when it does not re-fire | None. Searched `.bkit/core/.cursor/hooks/` (`bkit-preflight.sh`, `bkit-gateguard.cjs`, `bkit-guardrails.cjs`, `bkit-readguard.cjs`) and `.bkit/shared/.cursor/hooks.json`: no Cursor driver loads the JS rules part | `NEW` | A Cursor `bkit-rules.cjs` driver rendered from the existing part, as Codex and Antigravity have. Putting it in `bkit-readguard.cjs` instead would break the byte-identical Claude, Codex and Cursor read-guard blocks that `readguard-parity.integration.test.ts` asserts. |
| Antigravity stand-in compaction signal | `.bkit/core/engine/shared/chats.ts` `readAntigravityContextSize` (transcript tail); `.bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs` deny-once `PreToolUse` path | `EXTEND` | Reuses the one transcript parser, which decision `1198-compaction-advice-at-steps-finish-only` asks for, and the hook's proven deny-once channel. A hook cannot import engine TypeScript, so if the size signal is the one proven, the tail parser moves into a hook part that the engine loads through the same `vm` pattern as `advisoryHook`, and one parser serves both. Built only if the live check proves a signal (Q3). |
| Read-guard reset on OpenCode 2.x | `bkit-rules.js` `ctx.event.subscribe({ types: ["session.compaction.ended"] })` | `EXTEND` | `.bkit/core/.opencode/plugin/bkit-readguard.js` subscribes the same way and resets the session's log. |
| Read-guard reset on Antigravity | `readguard-engine.js` log reset, used today by `PreCompact` on other hosts | `EXTEND` | The stand-in calls the existing reset for that conversation. |
| Antigravity App fallback line | `.bkit/core/engine/commands/workflow/compaction-advice.ts` `formatCompactionSentence` (`recommend-once` at `steps finish`) | `EXTEND` | The recommendation already reaches the owner, who runs `/compact` by hand on the App; it gains the exact re-read line. |
| Record diagnostics | `workflows start` output (`ctx.emit`) | `EXTEND` | One `rereadRecord` field (`written` or `skipped` with the reason), no new log. |

## Architecture

One writer, one record, five readers. The engine composes the finished message once and stores it in the chat's existing state file. Each host's compaction route only picks the stored text up and delivers it. No new file, dir, ledger or advisory system is added (issue constraint, Q3).

```mermaid
flowchart LR
    subgraph ENGINE["CLI process"]
        START["workflows start<br/>(write)"]
        FINISH["steps finish<br/>(refresh)"]
        CLOSE["workflows close / fail<br/>(clear)"]
        PART["session-rules-advisory.js<br/>loaded via advisoryHook vm"]
    end
    STATE["OS temp: bkit-rules-advisory-uid/<br/>chat id .json"]
    subgraph HOOKS["Host hooks"]
        SH["preflight-rules.sh<br/>Claude, Cursor"]
        JS["session-rules-advisory.js<br/>Codex, OpenCode, Antigravity, Cursor fallback"]
        RG["read guards<br/>reset on the same signal"]
    end
    START --> PART
    FINISH --> PART
    CLOSE --> PART
    PART --> STATE
    SH --> STATE
    JS --> STATE
    JS --> RG
```

<!-- prettier-ignore -->
| Component | Owns | Boundary |
| --- | --- | --- |
| Engine writer (`workflows start`, `steps finish`, `workflows close` / `fail`) | Resolving the host (`hostChat`, confirmed id only), the run's checkout, the host's installed workflow file, the input file, both line counts, and validating every path character. Composing the message with the part's function and writing it with the part's writer. Clearing by run. | Calls the hook part only through the existing `advisoryHook` `vm` loader, so trust checks, writer and wording stay in the part. Writes nothing when no chat is confirmed. |
| Hook part `session-rules-advisory.js` | The three sentences (startup, rules-only compaction, fixed-sentence fallback), the new composer, the merge-on-write rule, the three-outcome reader. | Plain declarations only: `renderParts` inlines it into each host driver, so no `export` or `import`. |
| Hook part `preflight-rules.sh` | The same sentences for the shell hosts, the bash `compactAdvice` reader, the skip-if-host-matches host write, and the `agent_id` check. | No `python3`, no `node`; reads at most 4096 bytes from a regular file in the trusted dir. |
| Host drivers | Delivery on each host's compaction route (table below). | Each driver keeps its existing consumer-owned part outside the managed block. |
| Read guards | Forgetting a chat's reads on the same signal that delivers the message. | Claude, Codex and Cursor already reset on `PreCompact`; OpenCode 2.x and Antigravity gain a reset. |
| `providers.md` | The per-host route, the live-checked version, the fallback and the subagent limits. | One home for host facts (goal **One home per fact**). |

**Delivery per host:**

<!-- prettier-ignore -->
| Host | Compaction signal | Delivery channel | Status before build |
| --- | --- | --- | --- |
| Claude | `SessionStart` with `"source":"compact"` | `additionalContext` from `.claude/hooks/bkit-preflight.sh` | Route exists; needs the stored-text read. |
| Codex | `SessionStart` with `source: "compact"` | `additionalContext` from `.codex/hooks/bkit-rules.cjs` | Route exists; subagent marker unchecked (Q5). |
| OpenCode | 1.x `session.compacted`, 2.x `session.compaction.ended` | Re-arm, then the next deliverable tool result | Route exists. |
| Cursor | Live check: `sessionStart` re-firing after the summary, and its marker | `additional_context` from `.cursor/hooks/bkit-preflight.sh`; else `preCompact` re-arms and `preToolUse` delivers `additional_context` on an allow from a new `.cursor/hooks/bkit-rules.cjs` | #1289 has landed, so the live check can run now. |
| Antigravity CLI | Live check: a compaction record in `transcript.jsonl` or the hook payload; else a drop in `PLANNER_RESPONSE` context size against the last size stored in the state file | Deny-once on `PreToolUse` with the message as `reason`, from `bkit-rules.cjs` | Built only on a proven signal (Q3). |
| Antigravity App | The owner runs `/compact` by hand (`recommend-once`, `providers.md` § Per-surface compaction behaviour) | Same stand-in where proven; the fallback is the re-read line inside the steps-finish recommendation | Same. |

**Integration points:** `hostChat` and `readHostHooks` (`run-facts.ts`), the start verb's `recordChat` call (`workflows.ts:3250`), the `steps finish` `hostChat` call (`steps.ts:2335`), the router's per-host command table (`.bkit/core/.bkit/router.md` § Step 4), `compaction-advice.ts`, and the renders that inline the two parts into each host's driver.

## Data Model

The existing per-chat state file `<os tmp>/bkit-rules-advisory-<uid>/<chat id>.json`, capped at 4096 bytes by the reader. New keys are in bold.

<!-- prettier-ignore -->
| Key | Type | Written by | Meaning |
| --- | --- | --- | --- |
| `at` | Unix ms | every writer | Last write. |
| `host` | `claude-code` / `codex` / `opencode` / `cursor` / `antigravity` | hooks | The host that runs the chat; `hostChat` confirms against it. |
| `compactPending` | `true` | OpenCode, Cursor fallback, Antigravity stand-in | A compaction was seen and its message is not yet delivered. |
| **`run`** | `{ "workflow": "build", "fid": "1305-x", "run": 2 }` | engine only | The run this chat is on. Its presence is the proof that a run exists. |
| **`compactAdvice`** | one-line string | engine only | The finished post-compaction message. It holds no `"`, `\` or control character, so the shell part can read it with a bash pattern; the paths inside it also hold no backtick, because the message wraps each path in backticks. |
| **`agSize`** | integer | Antigravity stand-in only, and only if the size-drop signal is the one proven | The last context size seen, so a drop is reported once per compaction. |

**Rules:**

- The engine is the only writer of `run` and `compactAdvice`. Every hook write reads the file, keeps every key it does not own and writes the merged body.
- Clearing a run rewrites the file without `run` and `compactAdvice`, so a later compaction reads "no run" and sends the rules line only.
- The reader has three outcomes:

<!-- prettier-ignore -->
| File state | Message |
| --- | --- |
| `run` and a valid `compactAdvice` | `compactAdvice` |
| Readable, no `run` | Rules only (`RULES_COMPACT_ADVISORY`, unchanged) |
| Missing, damaged, over 4096 bytes, untrusted dir, or `compactAdvice` failing the character check | Rules line plus the fixed sentence |

- The Claude `agent_id` check and a proven Codex subagent marker override all three outcomes with rules only. Codex with no proven marker turns the first outcome into the fixed-sentence outcome (Q5).

**Example `compactAdvice`** (one line in the file, wrapped here):

```text
[bkit] Your context was just summarised, so your earlier reads are gone. Before your next action, read these files again, each to its last line, and follow them: `.agents/rules.md`; the workflow you are running, build run 2 of 1305-x, `/Users/me/repo/.worktrees/1305-x/.claude/commands/bkit-build.md` (1533 lines); and its input, `/Users/me/repo/.worktrees/1305-x/docs/plans/202612/logs/1305-x/build-input-2.md` (412 lines). Where one read stops before the last line, continue from where it stopped.
```

**Fixed sentence** (third constant in both parts, wording final at plan time):

```text
[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it. If you are running a /bkit-* workflow, read its workflow file and the run's input file again too, each to its last line.
```

No `status.jsonl`, ledger or `docs/data-schema.md` change: the record lives in OS temp and never in the repo.

## Components / Flows

**Flow 1: start.**

1. `workflows start` (fresh or resumed) runs `recordChat` as today, then resolves the confirmed chat from `hostChat`. With no confirmed chat id it writes nothing and emits `rereadRecord: { status: "skipped", reason }`.
2. It resolves, in the run's own checkout: the host's installed workflow file from the install-side map that matches `router.md` § Step 4, and the input path `{dirname(status)}/{workflow}-input-{run}.md`. The input is written later by `workflows input`, so the line count is filled in when the file exists and refreshed at Flow 3.
3. It checks each path: absolute, inside the run's checkout, and free of `"`, `\`, backtick and control characters. A failed check stores the fixed sentence as `compactAdvice`.
4. It composes `compactAdvice` with the part's composer, merges `run` and `compactAdvice` into the chat's file with the part's writer, reads the file back, and emits `rereadRecord: { status: "written" }` or `skipped` with the reason.

**Flow 2: compaction delivery.**

- Claude: `SessionStart` with `"source":"compact"` → the shell part checks the trusted dir, opens the regular file (no link), reads 4096 bytes, picks out `compactAdvice` with a bash pattern, applies the `agent_id` and three-outcome rules and emits the result. `bkit_record_host` then skips its write, because the file already names `claude-code`.
- Codex: `SessionStart` with `source: "compact"` → `rulesCompactAdvice` returns the stored text under the outcome rules and merges its own `at` write.
- OpenCode: compaction event → `rearmRulesCompactAdvice` sets `compactPending` by merge → the next deliverable tool result carries the stored text once.
- Cursor: per the live check, the shell branch on a re-fired `sessionStart`, or `preCompact` → re-arm and `preToolUse` → deliver from `.cursor/hooks/bkit-rules.cjs`.
- Antigravity: per the live check, `PreToolUse` in `bkit-rules.cjs` → the cheapest proven signal (a record or payload field first; a stat-gated size read second) → deny-once with the stored text as `reason`, then the read guard's reset for that `conversationId`, then `compactPending` cleared and `agSize` stored.

**Flow 3: refresh.** `steps finish` reuses its `hostChat` call (`steps.ts:2335`). When the chat's record names this run, it rewrites `compactAdvice` with fresh line counts, which also resets the file's age ahead of the 24h clean-up.

**Flow 4: clear.** `workflows close` and `workflows fail` read every state file through `readHostHooks`' trusted reader and rewrite each one whose `run` matches `{workflow, fid, run}` without the two run keys.

**Flow 5: Antigravity App fallback.** When `steps finish` recommends compaction (`recommend-once`), the sentence from `formatCompactionSentence` adds the exact line for the owner to send after `/compact`, built from the same record.

**Flow 6: live checks (build Task 0, before any delivery code).** Each one records its version and result in `providers.md`:

1. Cursor: does `sessionStart` fire again after `/compact` and after an automatic compaction, with which payload marker, and does `preToolUse` `additional_context` reach the model on any tool? Does `CURSOR_CONVERSATION_ID` reach agent shells, so `hostChat` can confirm the chat?
2. Antigravity CLI and App: is there a compaction record in `transcript.jsonl` or a payload field, and failing that, does the `PLANNER_RESPONSE` context size drop reliably after `/compact`?
3. Codex: does a subagent's hook see its own `CODEX_THREAD_ID`, or any other marker apart from the parent's `session_id`?
4. Claude: does a subagent's compact `SessionStart` carry `agent_id`?
5. Every host: does a resume load a summary or the full history (Q6)?
6. Every host: a full re-read of a workflow file over its read tool's single-read limit reaches the last line.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| D1. The engine writes the run and the finished message into the chat's existing state file at `workflows start`; every host's compaction route delivers the stored text | Fixed sentence only (the issue's smallest fix); an engine verb the agent runs to look up its files; an engine lookup spawned by each hook; a reminder at step verbs | Step 6, goal **Runs finish unattended**: the fixed sentence and the lookup verb both fail exactly when the summary has lost the run, and the fixed sentence also fails Success criterion 2 for chats with no run. The step-verb reminder is dropped at step 1, because it arrives after the agent's next action. Step 2 supports D1: the state file, `advisoryHook`, `hostChat` and the re-arm pattern exist, and Q1 (assumed) picked this shape. |
| D2. The engine composes the message with a function in `session-rules-advisory.js` and stores it as one `compactAdvice` string; hooks only pick it up | Each hook composes from stored fields; the shell hook calls `node` on a compaction to reuse the JS composer | Step 5, fewest moving parts: one composer for five hosts, no JSON parsing in shell (decision `700-session-start-rules-read-advisory` keeps that path free of `python3`), no new process and no new Claude or Cursor driver. The cost is one constrained bash reader, covered by a parity test against the engine writer. |
| D3. Only engine-validated paths, the FID slug, the run number and line counts go into the text; no issue or user text ever does | Keep the message constant | Step 2: decision `700-session-start-rules-read-advisory` says the advisory is "a constant — no interpolation of issue or user content". Step 6 (goal **Runs finish unattended**) overturns it for engine-checked values only. This departs from an owner decision, so it goes to the owner (Risks). |
| D4. Every hook write keeps the keys it does not own; the shell host write is skipped when the file already names the host | A separate run file beside the state file; the engine rewriting the run after each hook write | Step 3: the four JS writes (`session-rules-advisory.js:158`, `:177`, `:209`, `:215`) and `preflight-rules.sh:39-40` replace the whole file today, and the JS read path already skips a rewrite when the host matches (`:204-207`). Step 1: a sidecar file is new storage, which Q3 rules out. |
| D5. Three reader outcomes: exact message, rules only, rules plus the fixed sentence | Two outcomes, where a missing file reads as "no run" | Step 1 (Q4): an unreadable or missing record is no proof that no run exists. A readable file with no `run` is that proof. |
| D6. `close` and `fail` clear every state file whose `run` matches | Clear only the closing chat's file | Step 1: the closing chat can differ from the starting chat (`recordChat` exists because chats change mid-run), and a stale record would name a removed worktree. |
| D7. `steps finish` refreshes the record (fresh line counts, fresh age) | A longer clean-up age for files holding a run | Step 5: no new constant; it reuses the `hostChat` call at `steps.ts:2335`. A run that waits on the owner for over 24h keeps its record once it moves again. |
| D8. The message gives absolute paths and each file's line count, and no host read-limit numbers | Host page sizes in the text; no numbers at all | Step 6, goal **Quality code out**: a line count lets the agent check on every host that it reached the end (Q2's "the design must say how a capped read reads the whole file"). Host limits change with host releases (Claude restored 59,990 of 127,710 characters; Antigravity `read_file` stops at 800 lines), so they stay out. |
| D9. The record names the workflow file in the run's own checkout, the tree where `workflows start` runs | The main checkout's copy, which the chat may first have loaded | Step 3, the issue's constraint: `dev` can change the workflow during a run. The run's checkout holds the copy the run started from, and both are the same file at start. |
| D10. Cursor: the live check runs first. If `sessionStart` re-fires after the summary with a marker, the shell branch handles it; otherwise `preCompact` re-arms and the next `preToolUse` delivers `additional_context` from a new `.cursor/hooks/bkit-rules.cjs` | Record "no route" straight away; send the message at `preCompact` | Step 6, goal **Build on the host**. A message sent at `preCompact` is summarised away (issue text). The re-arm pattern exists (`rearmRulesCompactAdvice`, `session-rules-advisory.js:172`), and Cursor already registers `preCompact` and `preToolUse` (`.bkit/shared/.cursor/hooks.json`). #1289 is closed, so the check is unblocked. |
| D11. Antigravity: a stand-in only on a signal proven live on a named version, checked cheapest first (a record or payload field, then a stat-gated drop in context size through the one transcript parser), delivered by deny-once; on the App the steps-finish recommendation also carries the re-read line | Always "no route"; a second transcript parser in the hook; the step-verb reminder | Step 6, goal **Build on the host** (Q3). Decision `1198-compaction-advice-at-steps-finish-only` rejected a mid-step Antigravity size check for its cost (one full-context retry, about 300k tokens, a second parser and temp state). Here the deny-once retry follows a compaction, when the context is small, the parser stays one, and the state is the existing file. The App fallback holds because the owner runs `/compact` there by hand. |
| D12. Every read guard forgets a chat's reads on the signal that delivers the message: OpenCode 2.x `bkit-readguard.js` subscribes to `session.compaction.ended`, and the Antigravity stand-in calls the read guard's reset | Exempt the three named files from the read guard; accept a repeat note on the re-read | Step 1: Success criterion 4 fails otherwise, and on Antigravity the first page of each re-read would be refused once. Step 2: decision `readguard-repeat-read-hook` already clears the whole session on compaction. |
| D13. Draft Success criterion 1 changed: it adds the line counts and the third outcome (rules plus the fixed sentence for an unreadable record) | Keep the draft's two outcomes and paths only | D5 and D8. |
| D14. Draft edge case "Debug names its input `debug-input-{DEBUG_ATTEMPT}.md`, not `-{RUN}`" changed to "Debug is no special case" | Keep a debug branch in the path rule | Step 3: `{DEBUG_ATTEMPT}` is the run number (`bkit-debug.md:98`), and `workflows input` writes `{workflow}-input-{run}.md` for every workflow (`workflows.ts:3077`). |
| D15. Draft Success criterion 3 and the Process Sketch gain the Antigravity App fallback (the re-read line in the steps-finish recommendation), and the Cursor line gains the `preCompact` re-arm route | The draft's bare "no route" fallback; Cursor `sessionStart` only | D10 and D11. |
| D16. Draft Key Edge Cases gain: engine and hook writing at once, an unconfirmed chat at start, a path the shell reader cannot carry, and the 24h refresh. Success criteria 4 and 5 gain the Antigravity "only where proven" limit and the stale "no state on disk" line | Leave them to the plan | Step 1: each one changes what the record or the reader must do. The "no state on disk" line in `providers.md` § Rules-read advisory, Dedup scope, is wrong today: `bkit_record_host` writes the file (`preflight-rules.sh:23-44`). |
| D17. Subagents stay rules-only. Claude `agent_id` means rules only; on Codex, unless the live check finds a subagent marker, every Codex chat gets the fixed sentence in place of the exact message, and `providers.md` records the limit | Exact paths with an opening that scopes them to the starting chat | Step 2: Q5 (assumed) says a Codex subagent must never be told its parent's run. Its cost (Codex main chats lose the exact paths) goes to the owner in Risks. |
| D18. Only a resume that loads a summary counts as a compaction | Every resume gets the wider message | Step 3 (Q6): the read is lost only when a summary replaces the history; the live check settles each host. |
| D19. The install side exports one host-to-workflow-file map, and a test checks the router table against it | A third copy of the table inside the engine writer | Step 6, goal **One home per fact**, and `Improve over duplicate`. |
| D20. Diagnostics: `workflows start` emits `rereadRecord` (`written` or `skipped` with the reason); hooks store no `lastAdvice` | A last-outcome key written by every hook | Step 5: the chat log already shows what the hook sent. A hook-side key adds a write to every delivery path, the shell one included. |
| D21. Every hook, guard, registration and state-file edit is listed for the owner's plan-time approval and not decided here | Decide them in the design | Q7 and the `Sensitive files` rule. |

## Approaches Considered

<!-- prettier-ignore -->
| Approach | Verdict | Why |
| --- | --- | --- |
| Engine-written per-chat record holding the finished message, with three reader outcomes, merge-on-write, clear by run and a refresh at `steps finish` (pragmatic A, optimal-trade-off A, risk-premortem A and its mitigations 1-11) | `KEPT` | D1. The premortem mitigations are layered on: one writer of the run keys, the engine resolving every path, three stated outcomes, the refresh, clear by run, `rereadRecord`, path-only interpolation, read-guard resets, Cursor re-arm, a gated Antigravity stand-in and the Codex subagent rule. |
| Hook composes the message from stored fields, with the shell hook calling `node` on a compaction (optimal-trade-off A's maintenance choice) | `MERGED` | Its one-composer goal is kept, but the composer runs in the engine (D2), so the shell hosts need no `node` call and no new driver. |
| One fixed sentence in the shared message, no record (the issue's smallest fix; pragmatic B, optimal-trade-off C, risk-premortem B) | `MERGED` | Rejected as the main route (D1). Kept as the fallback text for an unreadable record (Q4) and for Codex without a subagent marker (D17). |
| A fixed message that tells the agent to run an engine verb that prints its files (optimal-trade-off B, risk-premortem B mitigation 1) | `REJECTED` | The agent has just lost its workflow file, and with it the `{BKIT}` invocation line, so the fixed text must guess how to call `bkit` in every consumer. It also costs a tool call per compaction and depends on the agent making it. |
| Engine lookup spawned by each hook from the run's `session` rows (risk-premortem C) | `REJECTED` | Step 5: a `node` start on every compaction on five hosts, a blocked OpenCode tool result during the spawn, and no answer where `bkit` cannot be reached. Its strength is real: one home for the chat-to-run link and the best diagnosability. `session` rows are also patchy: 55 of 138 runs had none, on older code (decision `952-idle-time-from-chat-transcripts-at-close`). |
| Reminder printed by `bkit` step verbs after detecting a compaction from the transcript (pragmatic C) | `REJECTED` | Step 1: it arrives at the next step verb, after the agent's next action, and decision `1198-compaction-advice-at-steps-finish-only` keeps transcript reads at `steps finish`. Its Antigravity size reading is merged into D11 as one candidate signal. |
| Cursor message sent at `preCompact` | `REJECTED` | The summary replaces it (issue text). `preCompact` only re-arms (D10). |
| Run record in a separate sidecar file | `REJECTED` | New storage, ruled out by Q3 and the issue's "no second advisory system". |
| Re-read only the header and the current step | `REJECTED` | Q2: a partial read can miss a loop-back step. Deferred as a later token saving (Out of Scope). |
| Exempt the named files from the read guard | `REJECTED` | D12: a reset on the same signal is already the pattern on three hosts and needs no per-file list. |

## Trade-offs Accepted

- **Engine-written record (D1).** Gain: the exact files reach the agent even when the summary has lost the run, on every host with a route. Sacrifice: a second writer of the state file and an invariant ("every writer keeps the run keys") that a future hook write can break silently, because the fallback outputs look valid. A parity test across every write path is the guard.
- **Precomposed one-line string (D2).** Gain: one composer and no `node` or `python3` in the shell hooks. Sacrifice: a bash reader tied to an exact key and a character rule; a path with `"`, `\`, a backtick or a control character falls back to the fixed sentence.
- **Interpolated text (D3).** Gain: no guessing by the agent. Sacrifice: decision `700-session-start-rules-read-advisory`'s constant-text property, which the owner must confirm.
- **Whole-file re-read with line counts (D8, Q2).** Gain: no skipped loop-back step. Sacrifice: tokens on every compaction. A build chat re-reads about 32k tokens of `bkit-build.md` (127,710 characters, 1,533 lines) plus an input that embeds the plan, design and audits, and on Claude part of that duplicates the half the host already restored. On a small window this raises the floor after a summary and can bring the next compaction sooner.
- **Codex rule for subagents (D17).** Gain: a Codex subagent is never told its parent's run. Sacrifice: unless the live check finds a marker, Codex main chats get only the fixed sentence.
- **Antigravity stand-in (D11).** Gain: the CLI, which can compact by itself, gets the message. Sacrifice: a check on every tool call, the bus-factor risk of depending on host internals, and a live recheck on each Antigravity release.
- **Unconfirmed chat writes nothing (Flow 1).** Gain: never the wrong chat's record. Sacrifice: a chat whose host record is missing gets rules only after a compaction, with only the `rereadRecord: skipped` line to show it.

## Risks & Open Questions

- **Open question 1 — may the after-compaction message carry run-specific text?** An earlier owner decision says the rules reminder is one fixed sentence that never carries issue or user text (decision `700-session-start-rules-read-advisory`). This design puts the run's file paths, its feature id, its run number and two line counts into the message, all built and checked by the engine, never copied from issue or user text (D3).
  - A) Allow engine-checked values only — the agent gets its exact files even when the summary lost the run; the reminder is no longer fixed text.
  - B) Keep the fixed text and use only the fixed sentence — nothing new in the message, but the agent must work out its run from the summary, which is the failure this issue exists for.
  - Recommended: A — `Decision order` step 6, goal **Runs finish unattended**; step 2 keeps decision 700 for everything except engine-checked values.
  - Default if unanswered: A, with the departure named again in the plan's `Sensitive-file changes` entry for `session-rules-advisory.js`.
- **Open question 2 — what does a Codex chat get when Codex gives no way to tell a subagent from its parent?** Codex reports the parent's session id inside a subagent, so a subagent that compacts would read the parent's record (`providers.md` § Rules-read advisory, Dedup scope). The live check (Flow 6.3) may find a marker; this question covers the case where it does not.
  - A) Every Codex chat gets the fixed sentence in place of the exact files — a subagent is never told its parent's run (Q5), but Codex workers lose the exact paths.
  - B) Codex gets the exact files with an opening line limiting them to the chat that started the run — Codex workers keep the exact paths, but a subagent still sees them and could start running the workflow.
  - Recommended: A — step 2: Q5 (assumed) stands, and nothing at steps 3 or 4 overturns it. Subagent compactions are rare, but a subagent running the workflow does real damage.
  - Default if unanswered: A.
- **Open question 3 — how far may the Antigravity stand-in go to detect a compaction?** Antigravity has no compaction event. A check has to run on each tool call to notice one (D11).
  - A) Build only on a compaction record in the chat's log or in the hook payload — cheapest per call, but may find nothing.
  - B) A first, else a drop in the chat's context size, read through the one transcript parser behind a file-size check — finds more, at the cost of a small file read on tool calls whose log changed.
  - C) No stand-in: record "no route" and rely on the App fallback line — no per-call cost, but the CLI, which can compact by itself, gets nothing.
  - Recommended: B — step 6, goal **Build on the host** (Q3: fill the gap where a live check proves a signal). Decision `1198-compaction-advice-at-steps-finish-only` is named because it rejected a mid-step Antigravity size check for a different purpose; D11 says why its cost reasons do not carry over.
  - Default if unanswered: B, and C for any Antigravity surface where neither signal proves reliable live.
- **Open question 4 — should `/bkit-auto` be named too?** `/bkit-auto` starts no run of its own; it dispatches one phase, and that phase's run is what the record names. Between dispatch and the phase's `workflows start`, and after its close, a compaction gets the rules line only, so auto's own few remaining steps are not re-read.
  - A) Accept it — no extra state; the gap covers a handful of lines of `bkit-auto.md` (141 lines).
  - B) Let `workflows start` also record the outer `bkit-auto` file when it is called from auto — closes the gap, but adds a flag to the start contract and a second path to the message.
  - Recommended: A — step 5: B adds a contract change for a small window.
  - Default if unanswered: A.
- **Every grill answer is the manager's, not the owner's.** Q1-Q7 were answered by the manager of the managed run on #1094 (`by: manager`). The design follows each one as assumed; the owner has confirmed none of them, and D13-D16 change the manager-accepted draft.
- **Live checks decide four routes (Flow 6).** Whether Cursor re-fires `sessionStart` after a summary, whether Antigravity leaves any compaction signal, whether Codex marks a subagent and whether Claude sends `agent_id` on a subagent's compact `SessionStart` cannot be settled from the repo or the code. Grok Build runs Cursor's hooks only with `cursor_hook_entries` on (`providers.md` § ReadGuard, Gaps), so its result is recorded beside Cursor's.
- **A chat the engine cannot confirm gets rules only.** `hostChat` confirms a chat only when the host's chat-id variable matches a hook record. Whether Cursor sets `CURSOR_CONVERSATION_ID` in agent shells (`run-facts.ts:703`) is unverified. If it does not, Cursor never gets the exact message, whatever its delivery route.
- **Writes can race.** The hook writer rewrites in place (`O_TRUNC`), so a reader can see a torn file (it reads as damaged and gets the fixed sentence), and a hook merge that read before the engine's write can drop the run. `workflows start` reads its record back; the plan decides whether the JS writer moves to write-then-rename, as the shell writer already does.
- **Token cost per compaction (Q2).** About 32k tokens for `bkit-build.md`, plus the input file, which embeds the plan, design and audits (`workflows.ts:3054-3076`). Counting compactions stays with #1301.
- **Contract change.** `workflows start` output gains `rereadRecord`. Per `Contract changes`, the plan greps `.bkit/core/workflows/`, `.bkit/core/prompts/` and `.bkit/core/docs/templates/` for readers of the start output and traces the resume, no-plan convert, per-group and remediation paths.
- **Doc drift found while designing.** In scope (Success criterion 5): `providers.md` § Rules-read advisory, Dedup scope, says Claude and Cursor's `SessionStart` hooks hold no state on disk, which `bkit_record_host` contradicts; and § ReadGuard says OpenCode 2.0 plugins get no event subscription, while `bkit-rules.js` subscribes on 2.6.5. Outside this design: `docs/security.md:22` still says "Cursor runs no bkit hook today", stale since #1289 closed. That line belongs to the owner-answer guard, so it is proposed here, not fixed.
- **Sensitive-file changes for the owner to approve at plan time (Q7), named, not decided:**
  - `.bkit/core/hooks/session-rules-advisory.js`: the composer, the fixed-sentence constant, merge-on-write in the four writes, and the three-outcome reader.
  - `.bkit/core/hooks/preflight-rules.sh`: the fixed-sentence constant, the `compactAdvice` reader, the `agent_id` check, and the skip-if-host-matches host write.
  - `.bkit/core/.codex/hooks/bkit-rules.cjs`: the stored-text return and, if found, the subagent marker check.
  - `.bkit/core/.opencode/plugin/bkit-rules.js`: the stored-text return on the re-armed branch.
  - `.bkit/core/.opencode/plugin/bkit-readguard.js`: the 2.x `session.compaction.ended` subscription and reset.
  - `.bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs` and `.bkit/shared/.agents/plugins/bkit/hooks.json`: the `PreToolUse` stand-in and its registration, only if a signal is proven.
  - `.bkit/core/.agents/plugins/bkit/hooks/bkit-readguard.cjs` and `.bkit/core/hooks/readguard-engine.js`: a reset the stand-in can call.
  - A hook part under `.bkit/core/hooks/` holding the Antigravity transcript-tail parser moved out of `readAntigravityContextSize` (`.bkit/core/engine/shared/chats.ts:1987`), only if the size signal is the one proven.
  - New `.bkit/core/.cursor/hooks/bkit-rules.cjs` and `.bkit/shared/.cursor/hooks.json` `preCompact` and `preToolUse` entries, only if `sessionStart` does not re-fire; plus the install manifest and render entries that ship the new driver.
  - `.bkit/core/.claude/hooks/bkit-preflight.sh` and `.bkit/core/.cursor/hooks/bkit-preflight.sh`, only if the splice of the shell part needs a change.
  - The engine's per-chat state writes: `run-facts.ts` (`advisoryHook` exposing the writer and the composer), `workflows.ts` (start, close, fail) and `steps.ts` (refresh).
- **Untrusted input.** No embedded directives were seen in the parts of `related-issues.md` read for this design.
