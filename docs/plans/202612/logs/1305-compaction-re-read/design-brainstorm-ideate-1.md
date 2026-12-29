# Design Brainstorm & Ideas

Lens: Pragmatic — existing code, minimal new infrastructure, fastest to ship.

## Approach A — Engine-written run note in the existing per-chat state file, delivered by each host's existing compaction route ⭐ Recommended

Decided at `Decision order` step 6, goal **Runs finish unattended** (grill Q1 assumed A): the fixed sentence fails exactly when the summary has lost the run. Step 2 supports it, because the state file, its trusted reader and writer, `hostChat` and the OpenCode re-arm pattern all exist.

**Summary.** `bkit workflows start` writes the run into the chat's existing `<chat id>.json` in the hooks' state dir, together with the finished post-compaction message. Every host hook emits that stored text after a compaction. `workflows close` and `workflows fail` clear it.

**How it works, end to end:**

1. **Compose once, in the engine, with the hook part's own code.** `run-facts.ts:744` `advisoryHook` already loads `.bkit/core/hooks/session-rules-advisory.js` in a `vm` context to reuse its trust checks. Extend that loader to also return `writeRulesStateFile` and one new part function, for example `rulesRunCompactAdvice({ workflowFile, inputFile, lines })`. That keeps the wording and the safe writer in one home. At start, the engine resolves:
   - the host from `hostChat` (`run-facts.ts:831`);
   - that host's installed workflow file, from the router table (`.bkit/core/.bkit/router.md:63-69`), as an absolute path in the run's checkout;
   - the input path, from the same name rule as `workflows.ts:3077` (`{workflow}-input-{run}.md`, or `debug-input-{DEBUG_ATTEMPT}.md`);
   - both files' line counts.

   It then writes `{ at, host, run: { workflow, fid, run }, compactAdvice }` into the file for the chat id that `hostChat` confirmed. When no chat id is confirmed, it writes nothing, and the hook falls back to the rules-only message.
2. **Hooks emit the stored text verbatim.**
   - The JS part (Codex `bkit-rules.cjs`, OpenCode `bkit-rules.js`, Antigravity `bkit-rules.cjs`): `rulesCompactAdvice` and the re-armed branch of `rulesReadAdviceOnce` return `compactAdvice` when the file holds one, else `RULES_COMPACT_ADVISORY`.
   - The shell part (`preflight-rules.sh`, Claude and Cursor): on `"source":"compact"`, it pulls the one `compactAdvice` string with a bash regex. That only works if the engine never writes `"` or `\` into it: paths containing either are refused at start, which falls back to rules-only. This keeps the shell path free of `python3`, which decision `700-session-start-rules-read-advisory` requires.
   - An untrusted dir or an unparseable file gives the rules line plus the fixed "if you are running a `/bkit-*` workflow" sentence (grill Q4). A missing file, or a file with no `compactAdvice`, gives the rules line only.
3. **Hook writes keep the run fields** (the draft's "dedup writes wipe the run" edge case):
   - The JS writes at `session-rules-advisory.js:158`, `:177`, `:209` and `:215` rewrite only `{at, host}` and must merge any existing `run` and `compactAdvice` into the new body.
   - `bkit_record_host` (`preflight-rules.sh:23-44`) skips its rewrite when the file already names this host, as the JS path already does at `:204-207`. Today it replaces the whole file on every session start, compaction included.
4. **Clear by run, not by closing chat.** `close` and `fail` scan the state dir and clear every file whose `run` matches `{workflow, fid, run}`. The closing chat can differ from the starting one, since `recordChat` exists precisely because chats change mid-run. A later `workflows start` in the same chat overwrites the record, which covers `/bkit-auto` and design-then-plan.
5. **Cursor (after #1289).** Spike first: does `sessionStart` fire again after `/compact` and after an automatic compaction, and with what marker?
   - If it fires with a marker, the shell part handles it as Claude does, with no new hook.
   - If not, `preCompact` re-arms through the existing re-arm function (`rearmRulesCompactAdvice`, `session-rules-advisory.js:172`). The next `preToolUse` then delivers through `additional_context` on an allow, the channel the Cursor read guard already uses (`providers.md:583`). This is the OpenCode pattern and needs no size signal.
6. **Antigravity.** Spike a compaction signal, in this order:
   - a compaction or summary record in `transcript.jsonl`, or a field in the hook payload;
   - otherwise a drop in the `PLANNER_RESPONSE` size against the last size stored in the same state file. The reader is `readAntigravityContextSize`, `.bkit/core/engine/shared/chats.ts:1987`.

   If one is proven on a named version, a `PreToolUse` driver delivers once through deny-once with the message as `reason` (the read guard's proven channel, `providers.md:582`) and resets the read-guard log. If none is proven, `providers.md` records "no route", the version checked and the fallback. Recommended fallback: the steps-finish compaction recommendation that bkit already prints (`compaction-advice.ts`, `formatCompactionSentence`) adds the re-read line the owner sends after `/compact`. Antigravity App compaction is human-run (`recommend-once`, `providers.md:760`), so the owner is already at the keyboard.
7. **Read guard does not count the re-reads as repeats.**
   - Claude, Codex and Cursor already reset on `PreCompact` (`providers.md:580-583`).
   - OpenCode 2.x: `bkit-readguard.js` subscribes to `session.compaction.ended` the way `bkit-rules.js` already does (`providers.md:447`).
   - Antigravity: reset only through the stand-in in step 6.
8. **Full read in pages.** The stored text names each file with its line count and says to read to the last line, continuing with offset or limit where one read stops early (grill Q2). Antigravity `read_file` stops at 800 lines a call (`providers.md:571`), and continuation reads already pass the read guard.
9. **Subagents stay rules-only** (grill Q5).
   - Claude: a payload carrying `agent_id` gets the rules line.
   - Antigravity and OpenCode subagents have their own ids, so they never match the parent's record.
   - Codex: the spike checks whether the hook's environment carries the subagent's own `CODEX_THREAD_ID`, separate from the payload `session_id`. If it does not, the stored text opens with "for the chat that ran `bkit workflows start` for {FID} only", and `providers.md` records the limit.

**Trade-offs:**

- `Complexity`: `MEDIUM`. It touches two shared parts, five drivers, start, close and fail, and the OpenCode read guard. Antigravity's stand-in, if proven, is the costliest piece.
- **Extensibility:** a new field (a step pointer, the manager's journal for #1073) is one more key in the same record and one more argument to the part function. A host that gains a real compaction hook only needs to call the existing functions.
- **Risk:** a hook write that misses the merge silently drops the run, and the chat then gets the rules-only message (fail-open, but quiet). Mitigation: one shared merge helper, and a parity test across all writers. Second risk: the Codex subagent limit, if the spike finds no marker.
- **Maintenance:** low once built. The wording lives in one part function, the engine reuses the part's writer and trust checks, and no new file, dir or ledger is added. Each provider-version recheck adds one line to `providers.md`.
- **Reuse vs new:**
  - Reuses the state dir and its trust checks, `advisoryHook`, `hostChat`, the router table, the input-name rule, the `compactPending` re-arm, the read-guard `PreCompact` resets, OpenCode's compaction subscription, the Antigravity size reader and the steps-finish recommendation.
  - Net-new: one part function, merge-on-write, the engine write at start and the clear at close and fail, the Cursor and Antigravity delivery branches, and the OpenCode read-guard subscription.
  - Sensitive-file edits for owner approval at plan time (grill Q7): `preflight-rules.sh`, `session-rules-advisory.js`, the five rules drivers, `bkit-readguard.js` (OpenCode), the Antigravity `PreToolUse` driver, `.cursor/hooks.json` and `.agents/plugins/bkit/hooks.json`.

## Approach B — One fixed sentence in the shared message (the issue's "Smallest fix")

**Summary.** Add one constant sentence to `RULES_COMPACT_ADVISORY` and `BKIT_RULES_COMPACT_ADVISORY`: "if you are running a `/bkit-*` workflow, also re-read this host's `bkit-{command}` file (`.bkit/router.md` § Step 4) and `docs/plans/{YYYYMM}/logs/{FID}/{workflow}-input-{RUN}.md`, to the end". Then wire Cursor and Antigravity as in A steps 5-6, with the constant text only.

- `Complexity`: `LOW`. Two string constants plus the Cursor and Antigravity routes; no engine change and no state.
- **Extensibility:** poor. Any per-run detail (exact path, line count, a step pointer) needs the record from A anyway, so the work is redone later.
- **Risk:**
  - The agent must recover FID, run number and host from the summary. If the summary lost them, the agent guesses or skips the step, which is the failure grill Q1 names.
  - Every chat gets the workflow sentence. That fails success criterion 2 ("a chat running no workflow is asked to re-read only the rules").
  - A Codex subagent cannot tell that the sentence is not meant for it.
- **Maintenance:** lowest. It keeps decision `700-session-start-rules-read-advisory`'s "constant, no interpolation" property.
- **Reuse vs new:** reuses everything as-is. Net-new is two sentences, plus the Cursor and Antigravity branches shared with A. Under A, this sentence still survives as the grill Q4 fallback text.

## Approach C — Engine-side reminder at `bkit` step verbs

**Summary.** `bkit steps start`, `done` and `finish` detect that the chat was compacted since the last verb, from the transcript readers the engine already has:

- Claude: compact boundary records;
- Antigravity and OpenCode: a size drop, via `readAntigravityContextSize` and `readOpencodeContextSize`;
- Codex: the rollout.

When one is found, the verb prints the exact re-read lines in its own output. No hook changes.

- `Complexity`: `MEDIUM`. One detector per host in `compaction-advice.ts` or a sibling module, plus the last-seen marker per chat.
- **Extensibility:** good inside the engine, because the run is known exactly and no state file is needed. Cursor has no signal at all (decision `1198-cursor-compaction-documented-limitation`: its transcript holds no token fields).
- **Risk:**
  - The reminder arrives only at the next step verb, which can be many tool calls after the compaction. That breaks the Outcome's "before its next action" (step 1, incorrect against the success criteria).
  - It reads a transcript on every verb, and decision `1198-compaction-advice-at-steps-finish-only` keeps transcript reads to `steps finish`.
- **Maintenance:** medium. The per-host transcript formats drift, and those readers already need upkeep.
- **Reuse vs new:**
  - Reuses the engine's chat readers and the compaction-advice module.
  - Net-new: a compaction detector per host and a per-chat marker.
  - It avoids every Sensitive-file hook edit, which is its one real advantage.

  Only its Antigravity piece (the size drop, read where the engine already reads it) is worth keeping, as the input to A's fallback.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| A: the engine writes the run and the finished message into the chat's existing `<chat id>.json`; hooks emit it after a compaction | B fixed sentence; C reminder at step verbs | Step 6, goal **Runs finish unattended**: B fails when the summary lost the run, and fails success criterion 2. C is dropped at step 1, because it arrives after the agent's next action. Step 2 supports A: `hostChat` (`run-facts.ts:831`), `advisoryHook` (`run-facts.ts:744`) and the re-arm pattern exist (grill Q1). |
| The engine composes the text with a function in `session-rules-advisory.js`, loaded through the existing `vm` loader, and stores it as one `compactAdvice` string | Each hook builds the text from stored fields | Step 5, fewest moving parts: the shell part on Claude and Cursor cannot parse JSON without `python3`, which decision `700-session-start-rules-read-advisory` rules out. One wording home serves all five hosts (goal **One home per fact**). |
| Only engine-checked path characters are put into the text (no `"` or `\`; the FID is the slug). This departs from decision `700-session-start-rules-read-advisory`'s "constant, no interpolation" and goes to the owner to confirm | Keep the text constant (B) | Step 2: decision 700 stands unless overturned. Step 6 (grill Q1) overturns it for paths only; issue or user text is never put into the message. |
| Every hook write merges the existing `run` and `compactAdvice`; `bkit_record_host` skips its rewrite when the host already matches | Store the run in a separate sidecar file | Step 3: `preflight-rules.sh:39-40` and `session-rules-advisory.js:158/177/209/215` replace the whole body today, and grill Q3 allows no storage beyond the existing state file. |
| `close` and `fail` clear every state file whose `run` matches, not just the closing chat's | Clear only the `hostChat` chat at close | Step 1, correctness: the closing chat can differ from the starting chat (`recordChat`, `workflows.ts:277`). Otherwise a stale record would name a removed worktree. |
| Cursor: use `sessionStart` if the spike shows it fires again with a marker; else `preCompact` re-arms and the next `preToolUse` delivers through `additional_context` | Document Cursor as "no route" | Step 2: the OpenCode re-arm (`session-rules-advisory.js:172`) and the Cursor read guard's `preCompact` + `preToolUse` registration (`.bkit/shared/.cursor/hooks.json:24-29`) exist. Goal **Build on the host**. Blocked by #1289. |
| Antigravity: spike a transcript or payload compaction marker, else a size drop; if proven, deny-once delivery plus a read-guard reset in a `PreToolUse` driver. Else "no route", with the version checked and the fallback | Always document "no route"; or C's reminder at step verbs | Step 6, goal **Build on the host** (grill Q3). The fallback reuses the steps-finish compaction recommendation, because Antigravity App compaction is human-run (`providers.md:760`). Open to the human: whether a proven size-drop check per tool call is worth its cost (one 256 KiB tail read per call). |
| Read-guard reset: keep the `PreCompact` resets; OpenCode 2.x `bkit-readguard.js` subscribes to `session.compaction.ended` | Exempt the named files from the read guard | Step 2: decision `readguard-repeat-read-hook` clears on compaction for the whole session. The subscription already exists in `bkit-rules.js` (`providers.md:447`). |
| The message names each file with its line count and says to read to the last line, paging where one read stops early | Header plus current step only | Grill Q2, step 6, goal **Quality code out** (a partial read can miss a loop-back step). Antigravity `read_file` stops at 800 lines a call (`providers.md:571`). |
| Subagents stay rules-only: Claude `agent_id` means rules only; the Codex spike checks the subagent's own `CODEX_THREAD_ID`, else a scoping opening on the text plus a documented limit | Give subagents the run message | Step 1, `Scope discipline` (grill Q5): the Outcome names the chat that runs the workflow, and a subagent told to re-read `bkit-build.md` could start running the workflow. |
| Only a resume that loads a summary gets the wider message | Every resume | Step 3 (grill Q6): the read is lost only when a summary replaces the history. The spike checks each host live. |
| List each hook, guard and registration edit as a Sensitive-file change for the owner at plan time | Decide them in the design | Grill Q7, `Sensitive-file changes`. |
