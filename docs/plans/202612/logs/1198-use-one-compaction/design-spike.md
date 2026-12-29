Verdict: FAIL

<!-- verdict:end -->

# Design Spike

## Claims

Ordered by blast radius. Sources: `design-review-1.md` § PoC Approach (1-4) and § Unknowns & Blockers (1-5).

1. **Antigravity app orchestrator size is readable from a step verb.** A shell in an Antigravity app conversation exports `ANTIGRAVITY_CONVERSATION_ID`, and a 256 KiB tail read of `<appDataDir>/brain/<id>/.system_generated/logs/transcript.jsonl` returns the last `PLANNER_RESPONSE` `input_tokens + cache_read_tokens`, which grows turn by turn. Rests on it: Architecture 5 (size reader) and 6 (advice check), Flow 2, Success Criterion 2, and the `recommend-once` row for the App 2.0 orchestrator. `SETTLED`.
2. **Inserting the line last keeps the Claude mirrors byte-identical.** With `autoCompactWindow: 300000` removed from all 40 `.bkit/core/prompts/bkit-*.md` sources and inserted by the renderer as the last frontmatter key, every `.claude/agents/bkit-*.md` equals today's file. Rests on it: Architecture 2 (render), Success Criterion 1, and the Integration Risk row "Low if the line is inserted last". `SETTLED`.
3. **A step verb in a Cursor chat can read that chat's live size.** The Cursor agent shell names the chat, and a local file (the transcript at `transcript_path` / `AGENT_TRANSCRIPTS`, or the chat store) holds its token count. Rests on it: Success Criterion 3 branch B, the Risks entry "Can bkit trigger Cursor's summary in a live chat?" (option B), and the size read in Flow 4. `DISPROVEN`. The shell names the chat (`CURSOR_CONVERSATION_ID`, `AGENT_TRANSCRIPTS`), but neither the transcript nor the chat store holds a token count.
4. **A Cursor `stop` hook's `followup_message: "/summarize"` runs Cursor's summarise command.** Rests on it: Architecture 8 (Cursor driver), Flow 4, Success Criterion 3 branch A. `DISPROVEN` on the Cursor CLI. The follow-up arrived as plain `<user_query>` text, the model answered it, and `preCompact` never fired. The Cursor IDE was not exercised (claim 6).
5. **Cursor fires `stop` once at the end of each agent loop, not between tool calls inside a loop.** Rests on it: Flow 4 ("On each `stop` event the driver reads the conversation's size") and the timing of Success Criterion 3 branch A. `SETTLED`. It fired after both shell calls of loop 0 and again after the follow-up loop, and never between tool calls. In print mode (`-p`) it did not fire at all. A driver on `stop` would therefore act only after a loop ends, never at the crossing inside a long loop.
6. **Claims 3-5 hold the same way in the Cursor IDE chat.** The owner's choice of 9 December names the open IDE chat. Rests on it: Architecture 8 and Success Criterion 3. `BLOCKED`: it needs a disposable chat in the Cursor GUI.
7. **Antigravity CLI (`agy` 1.5.26) names the chat and exposes its size to a step verb.** The agent shell exports `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR`, and the CLI writes the same `transcript.jsonl` with `PLANNER_RESPONSE` sizes. The real `hostChat` names it `antigravity`, and `AGY_CLI_AUTO_COMPACT_OVERRIDE` set at launch is visible in the shell. Rests on it: the Antigravity CLI row of the host table (Architecture 4), the override skip in Architecture 6, and the Risks entry "Which other hosts let bkit read the live size?". `SETTLED`. Its data dir is `~/.gemini/antigravity-cli`, not the default `~/.gemini/antigravity`, so readers must take `ANTIGRAVITY_APP_DATA_DIR` from the environment, as `run-facts.ts` already does.
8. **The Antigravity IDE (pre-2.0) behaves like claim 1.** Rests on it: the pre-2.0 IDE row of the host table. `BLOCKED`: it needs a disposable conversation in the IDE GUI. The 25 matched conversations in claim 1 sit in the shared `~/.gemini/antigravity` dir and cannot be attributed to the App or the IDE.
9. **opencode (v2.1.4) names the session and exposes its live size to a step verb.** The agent shell exports `OPENCODE_SESSION_ID`, and `~/.local/share/opencode/opencode.db`, opened read-only, holds that session's per-call token counts, which grow turn by turn. Rests on it: the opencode row of the host table and the Risks entry "Which other hosts let bkit read the live size?". `SETTLED`. The counts live in `session_message` (2.x tables). The older `session` / `message` tables hold no row for the session, and the `session_v2.tokens_*` columns are running totals, not the live context.

## Method

All probe code is in `docs/plans/202612/logs/1198-use-one-compaction/spike/` (below: `spike/`). Probes print only env var names, booleans, sha256 prefixes of ids, byte counts and token counts. They never print secret values or transcript text. Each conversation was created for this spike, and none of the owner's conversations was opened, compacted or summarised. Machine: macOS, Node v24.22.0.

- **Shared probes.**
  - `spike/chat-probe.mjs` runs inside a host agent's shell. It logs chat-like env var names and checks the Antigravity id against `SESSION_ID`. It tail-reads 256 KiB of the Antigravity transcript and prints the last `PLANNER_RESPONSE` size. It also hashes `CURSOR_CONVERSATION_ID` / `OPENCODE_SESSION_ID` and lists token-like numeric keys in files under `AGENT_TRANSCRIPTS`.
  - `spike/hostchat-probe.mjs` loads the real built `hostChat` from `dist/commands/workflow/run-facts.js`. It imports `dist/commands/registry.js` first, because importing `run-facts` alone throws `ReferenceError: Cannot access 'EXIT_COMMIT' before initialization`.
- **Claim 1.**
  - Live tracking: the claim 7 runs, which use the same agent runtime, transcript path pattern and parser.
  - App data dir: `spike/agy-app-evidence.mjs` hashes every conversation dir in `~/.gemini/antigravity/brain` as `chatFingerprint("antigravity", id)`. It matches the hashes against the `platform: "antigravity"` `session` rows in the 134 tracked `*status.jsonl` files, which `recordChat` wrote from real step-verb shells, and tail-reads each matched transcript (256 KiB). Command: `node docs/plans/202612/logs/1198-use-one-compaction/spike/agy-app-evidence.mjs`.
  - A live two-turn run inside the App GUI was not possible (GUI only).
- **Claim 2.** `spike/render-probe.mjs` applies the engine's own three Claude agent transforms from `dist/` (`substituteWorkflow` with tracker `github`, `applyEffortRemap` with `parseEffortMap(<docs root>/prompts.md)`, `stampManagedVersion` with `readInstallingVersion()`) to each of the 40 sources. It does this twice: once as the sources are today, and once with the line removed and re-inserted as the last frontmatter key after rendering. It diffs both results against `.claude/agents/`. Command: `node docs/plans/202612/logs/1198-use-one-compaction/spike/render-probe.mjs`.
- **Claims 3-5 (Cursor CLI `cursor-agent`, reported `2026.10.01-e373342` at the start).**
  - Auth: `CURSOR_API_KEY="$BKIT_CURSOR_API_KEY"` was passed per process. `.bkit/README.md:162` documents that key as "Required for non-interactive Cursor sessions". No login was run.
  - Workspace: `spike/cursor-ws/` with its own throwaway `git init`, so that Cursor loads the scratch hooks and not the repo's own.
  - Hooks: `.cursor/hooks.json` registers `spike/cursor-ws/.cursor/hooks/probe.cjs` on `sessionStart`, `beforeSubmitPrompt`, `afterShellExecution`, `afterAgentResponse`, `preCompact`, `stop` and `sessionEnd`. On the first `stop` per workspace it returns `{"followup_message":"/summarize"}`.
  - Permissions: `.cursor/cli.json` allows only `Shell(node)` and `Shell(sleep)`. An earlier run with no allow had every shell call `rejected`.
  - Print-mode command: `cd spike/cursor-ws && CURSOR_API_KEY=… env -u CLAUDE_CODE_SESSION_ID -u CLAUDECODE cursor-agent -p --trust --workspace "$W" --model composer-2.5 --output-format stream-json "Run these three shell commands … (1) node $S/chat-probe.mjs … (2) sleep 2 (3) node $S/hostchat-probe.mjs …"`.
  - Interactive command, the only mode where `stop` fires: `(sleep 150) | CURSOR_API_KEY=… timeout 160 env -u CLAUDE_CODE_SESSION_ID -u CLAUDECODE script -q <file> cursor-agent --trust --workspace "$W" --model composer-2.5 "Run these two shell commands … (1) node $S/chat-probe.mjs … (2) sleep 2"`. It ends with `timeout` (exit 124).
  - Chat store: `spike/cursor-store-probe.mjs <~/.cursor/chats/<hash>/<chat>> 10985 49280 60265 611 312` opens the disposable chat's `store.db` read-only and searches its blobs for that run's usage numbers as varint and as decimal.
  - All transcripts: `spike/cursor-transcript-keys.mjs` walks every `~/.cursor/projects/*/agent-transcripts/**/*.jsonl` and prints key paths and token-like numeric paths only.
  - Side effect: during these runs the CLI updated itself. `~/.local/share/cursor-agent/versions/2026.12.10-bbb5732` appeared at 19:00, and at 19:04 `~/.local/bin/cursor-agent` was re-pointed to `~/.grok/bin/agent-host` (`grok 2.0.21 (87734434fd21, public 1.0.112) [unified]`). It is not recorded which of the three builds ran each probe. The old `2026.10.01-e373342` folder is still on disk, and nothing was reverted.
- **Claim 6.** Not run: the Cursor IDE needs the GUI.
- **Claim 7 (`agy` 1.5.26).**
  - Four turns in one disposable conversation from `spike/agy-ws/`, model `gemini-4-neon-low`, with the default permissions. A run with `--dangerously-skip-permissions` was refused by this session's permission classifier and was not retried that way.
  - Turn 1: `agy --model gemini-4-neon-low --output-format json -p "Run exactly this shell command … node $S/chat-probe.mjs $S/agy-cli.jsonl turn1"`.
  - Turns 2-4: `env -u CLAUDE_CODE_SESSION_ID -u CLAUDECODE agy … --conversation "$CID" -p "…"`. Turn 3 adds `node $S/hostchat-probe.mjs`. Turn 4 sets `AGY_CLI_AUTO_COMPACT_OVERRIDE=300000` at launch.
- **Claim 8.** Not run: the pre-2.0 IDE needs the GUI.
- **Claim 9 (opencode v2.1.4).**
  - Five turns in one disposable session from `spike/opencode-ws/`, with its own throwaway `git init` and an `opencode.json` that allows only `bash` `node *`.
  - Model: `opencode/deepseek-v4.1-flash-free`. The `opencode-go/*` models failed with `OpenCode Go requires an API key`, because `BKIT_OPENCODE_API_KEY` is unset (direnv check printed `unset`).
  - Commands: `env -u CLAUDE_CODE_SESSION_ID -u CLAUDECODE opencode run --standalone [--session "$SID"] --model opencode/deepseek-v4.1-flash-free --format json "Run exactly … node $S/chat-probe.mjs … ; node $S/opencode-db-probe.mjs …"`.
  - `spike/opencode-db-probe.mjs` runs inside the agent shell. It reads `OPENCODE_SESSION_ID` and opens `opencode.db` read-only.
- **Clean-up.** No dependency was installed and nothing was built. Before the verdict was set, the following were deleted: the nested `.git` dirs, the raw host outputs (`*.out`, `*.err`, the `script` capture), the `.serena/` that opencode's MCP wrote into `spike/opencode-ws/`, and the id/path scratch files.

## Evidence

Output is quoted as the commands printed it. `…` marks only an elided run of `CLAUDE_*` env var names, which the host inherited from the launching Claude Code shell.

**Claim 1:** `node …/spike/agy-app-evidence.mjs`, exit 0:

```text
{
 "brainConversations": 1657,
 "statusFiles": 134,
 "antigravitySessionRows": 25,
 "distinctFingerprints": 25,
 "matchedInAppDir": 25,
 "withTailSize": 25,
 "sizes": [
  381678, 126820, 28212, 215973, 146382, 216446, 145869, 476975, 348216, 189120, 203211, 137831,
  289112, 96562, 150867, 184921, 175709, 157233, 180400, 137656, 208874, 173730, 252862, 185746, 190052
 ]
}
```

(The `sizes` array is printed one value per line and is joined here.) Live growth across turns on the same transcript format comes from claim 7.

**Claim 2:** `node …/spike/render-probe.mjs`, exit 0:

```text
{
 "tracker": "github",
 "version": "6.3.0",
 "sources": 40,
 "todayReproduced": 40,
 "designIdentical": 40,
 "lineCountNot1": [],
 "lineNotLastInSource": [],
 "todayMismatch": [],
 "designMismatch": []
}
```

**Claim 3: the Cursor agent shell** (`spike/cursor-cli.jsonl`, print-mode run t4, stream `system` `session_id` sha12 `926492e0149b`):

```text
{"label":"t4",…,"chatLikeEnvNames":["AGENT_TRANSCRIPTS","BKIT_CURSOR_API_KEY","BKIT_OPENCODE_API_KEY",…,"CURSOR_AGENT","CURSOR_API_KEY","CURSOR_CONVERSATION_ID","CURSOR_INVOKED_AS","CURSOR_REQUEST_ID","CURSOR_RIPGREP_PATH","__CURSOR_SANDBOX_ENV_RESTORE"],"agyIdSet":false,"agyIdMatchesPattern":null,"agyAppDataDirSet":false,"cursorIdSha12":"926492e0149b","agentTranscriptsSet":true,"agentTranscriptsIsDir":true,"filesNamingChat":[{"rel":"<chat>/<chat>.jsonl","bytes":885,"topKeys":["message","role"],"tokenKeysLastSeen":{}}]}
{"label":"t4","hostChat":null}
```

Chat store of the same chat (`cursor-store-probe.mjs … 10985 49280 60265 611 312`, the values that run's `result.usage` reported: `{'inputTokens': 10985, 'outputTokens': 611, 'cacheReadTokens': 49280, 'cacheWriteTokens': 0, 'reasoningTokens': 312}`), exit 0:

```text
{"tokenLikeNumbers": {}, "blobBytes": 86920, "numberSearch": {"312": {"varintHits": 12, "decimalHits": 0}, "611": {"varintHits": 0, "decimalHits": 0}, "10985": {"varintHits": 0, "decimalHits": 0}, "49280": {"varintHits": 0, "decimalHits": 0}, "60265": {"varintHits": 0, "decimalHits": 0}}}
```

Tables: `blobs` (`id`, `data`, 36 rows) and `meta` (`key`, `value`, 1 row). Every local transcript (`cursor-transcript-keys.mjs`), exit 0, first and last lines:

```text
 "files": 185,
 "lines": 6945,
 "unparsable": 0,
 …
 "tokenPaths": {}
```

The only token numbers seen are in hook input (claim 5 log): `stop` and `afterAgentResponse` carry `input_tokens`, `cache_read_tokens`, `output_tokens` and `cache_write_tokens`, none of which the hooks page lists for `stop`. They are per-loop sums, not the live context: loop 0 (several model calls) gave `input_tokens` 44431 + `cache_read_tokens` 33664 = 78,095, and loop 1, with one call over a longer history, gave 15064 + 14976 = 30,040.

**Claim 4: interactive run, hook log** (`spike/cursor-ws/hook-log.jsonl`, chat sha12 `b162eb8cf2b0`). These are all the events. `preCompact` never appears:

```text
{"t": 1797152652966, "event": "beforeSubmitPrompt", … "promptIsSlashSummarize": false, "promptChars": 420, "transcriptPathType": "null"}
{"t": 1797152653179, "event": "sessionStart", "is_background_agent": false, "conversationSha12": "b162eb8cf2b0", "transcriptPathType": "null"}
{"t": 1797152661510, "event": "afterShellExecution", … "duration": 3784.494, …}
{"t": 1797152665245, "event": "afterShellExecution", … "duration": 2203.208, …}
{"t": 1797152667724, "event": "afterAgentResponse", … "input_tokens": 44431, "output_tokens": 375, "cache_read_tokens": 33664, "cache_write_tokens": 0, …}
{"t": 1797152667776, "event": "stop", "keys": ["cache_read_tokens", "cache_write_tokens", "conversation_id", "cursor_version", "generation_id", "hook_event_name", "input_tokens", "loop_count", "model", "output_tokens", "session_id", "status", "transcript_path", "user_email", "workspace_roots"], "loop_count": 0, "input_tokens": 44431, "output_tokens": 375, "cache_read_tokens": 33664, "cache_write_tokens": 0, "status": "completed", …}
{"t": 1797152672335, "event": "stop", … "loop_count": 1, "input_tokens": 15064, "output_tokens": 136, "cache_read_tokens": 14976, "cache_write_tokens": 0, "status": "completed", …}
{"t": 1797152672444, "event": "afterAgentResponse", … "input_tokens": 15064, "output_tokens": 136, "cache_read_tokens": 14976, …}
```

The disposable chat's transcript, fifth line (the follow-up the hook sent), printed with `sed -n 5p`:

```text
{"role":"user","message":{"content":[{"type":"text","text":"<timestamp>Sunday, Dec 13, 2026, 7:04 PM (UTC+10)</timestamp>\n<user_query>\n/summarize\n</user_query>"}]}}
```

It is followed by an `assistant` line of 378 chars. The CLI does define the command a user types (`2026.10.01-e373342/9969.index.js`): `id:"summarize",title:"Summarize",autoExecuteOnAccept:!0,description:"Summarize the conversation to reduce context",boostedAlts:["compress","compact"]`.

**Claim 5:** in the same log, `stop` (t=…667776) comes after both `afterShellExecution` events (t=…661510, …665245), and there is none between them. A second `stop` (`loop_count` 1) follows the follow-up loop. In the three print-mode runs (`-p`), the logs (`hook-log-run2/3/4.jsonl`, `hook-log-run4.jsonl` shown) hold no `stop`, `beforeSubmitPrompt` or `afterAgentResponse` event:

```text
{"t": 1797152577598, "event": "sessionStart", …}
{"t": 1797152586100, "event": "afterShellExecution", …}
{"t": 1797152589981, "event": "afterShellExecution", …}
{"t": 1797152592797, "event": "afterShellExecution", …}
{"t": 1797152595922, "event": "sessionEnd", "duration_ms": 20230, …}
```

**Claim 7:** `spike/agy-cli.jsonl`, one disposable conversation (expected sha12 of the `conversation_id` that `--output-format json` returned: `96a2b63adc48`):

```text
turn1: "agyIdSet":true,"agyIdMatchesPattern":true,"agyAppDataDirSet":true,"transcriptExists":true,"transcriptBytes":3870,"recordTypesInTail":["GENERIC","PLANNER_RESPONSE","SYSTEM_MESSAGE","USER_INPUT"],"plannerResponsesInTail":2,"lastPlannerResponse":{"input_tokens":2974,"cache_read_tokens":11523,"size":14497}
turn2: "transcriptBytes":8798,"plannerResponsesInTail":5,"lastPlannerResponse":{"input_tokens":2063,"cache_read_tokens":14137,"size":16200}
{"label": "turn3", …, "chatLikeEnvNames": ["ANTIGRAVITY_AGENT", "ANTIGRAVITY_AGENTAPI_EXE", "ANTIGRAVITY_APP_DATA_DIR", "ANTIGRAVITY_CONVERSATION_ID", "ANTIGRAVITY_CSRF_TOKEN", "ANTIGRAVITY_LS_ADDRESS", "ANTIGRAVITY_LS_VERSION", "ANTIGRAVITY_PROJECT_ID", "ANTIGRAVITY_ROOT_CONVERSATION_ID", "ANTIGRAVITY_SOURCE_METADATA", "ANTIGRAVITY_TRAJECTORY_ID"], "agyIdSet": true, "agyIdMatchesPattern": true, "agyIdSha12": "96a2b63adc48", "rootIdEqualsId": true, "appDataDirIsDefault": false, "agyAppDataDirSet": true, "transcriptExists": true, "transcriptBytes": 16155, "recordTypesInTail": ["GENERIC", "PLANNER_RESPONSE", "SYSTEM_MESSAGE", "USER_INPUT"], "plannerResponsesInTail": 10, "lastPlannerResponse": {"input_tokens": 2589, "cache_read_tokens": 15641, "size": 18230}}
{"label": "turn3", "hostChat": {"platform": "antigravity", "idFound": true}}
turn4-override AGY_CLI_AUTO_COMPACT_OVERRIDE present: True sha12 96a2b63adc48 size {'input_tokens': 2587, 'cache_read_tokens': 17507, 'size': 20094}
```

(Turns 1-2 are the probe's own fields, cut from the full lines.) Every turn exited 0, and `--output-format json` reported `num_turns` 1, 2, 3 with `status` `SUCCESS`. The transcript dir is `~/.gemini/antigravity-cli/brain/<disposable-id>`. In turn 1, launched from this Claude Code shell, the agent shell also carried `CLAUDE_CODE_SESSION_ID` and `CLAUDECODE`. In the Cursor print-mode run t1, launched the same way without unsetting them, the real `hostChat` returned `{"platform":"claude-code","idFound":true}`.

**Claim 9:** `spike/opencode.jsonl`, one disposable session (run 1 `sessionID` sha12 `7ff2c66362b2`):

```text
{"label": "t2", …, "chatLikeEnvNames": ["OPENCODE", "OPENCODE_SESSION_ID", "OPENCODE_TERMINAL"], …, "opencodeIdSha12": "7ff2c66362b2", "agentTranscriptsSet": false}
{"label": "t2", "sessionIdSet": true, "sessionSha12": "7ff2c66362b2", "sessionRowFound": false, "messages": 0, "assistantMessages": 0, "lastAssistantTokens": null, "lastContext": null}
{"label":"t4","sessionIdSet":true,"sessionSha12":"7ff2c66362b2","sessionRowFound":false,"messages":0,"assistantMessages":0,"lastAssistantTokens":null,"lastContext":null,"v2SessionRowFound":true,"v2SessionRow":{"tokens_input":36215,"tokens_output":620,"tokens_cache_read":80768,"tokens_cache_write":0,"time_compacting":null},"v2Messages":20,"v2Types":["assistant","idle","system","user"],"v2TokenPaths":["tokens"],"v2RowsWithTokens":6,"v2LastTokens":{"type":"assistant","input":4294,"cacheRead":23040,"output":3,"tokenKeys":["cache","input","output","reasoning"]},"v2LastContext":27334}
{"label":"t5","sessionIdSet":true,"sessionSha12":"7ff2c66362b2","sessionRowFound":false,"messages":0,"assistantMessages":0,"lastAssistantTokens":null,"lastContext":null,"v2SessionRowFound":true,"v2SessionRow":{"tokens_input":41804,"tokens_output":759,"tokens_cache_read":136704,"tokens_cache_write":0,"time_compacting":null},"v2Messages":26,"v2Types":["assistant","idle","system","user"],"v2TokenPaths":["tokens"],"v2RowsWithTokens":8,"v2LastTokens":{"type":"assistant","input":4160,"cacheRead":28672,"output":3,"tokenKeys":["cache","input","output","reasoning"]},"v2LastContext":32832}
```

The t4 run's own last `step-finish` printed `{'input': 4160, 'output': 3, 'reasoning': 9, 'cache': {'read': 28672, 'write': 0}}`, which is exactly what t5 read from `opencode.db` (4160 + 28672 = 32,832). The reading is therefore the last completed model call, one call behind the call in flight. All five turns exited 0. Earlier attempts on `opencode-go/*` printed `{"type": "provider.auth", "message": "OpenCode Go requires an API key", "status": 401, …}`.

## Design Impact

- **Claim 3 (Cursor size from a step verb) is disproven.**
  - It invalidates: Success Criterion 3 branch B and option B of the Risks entry "Can bkit trigger Cursor's summary in a live chat?" ("Only the size is reachable from a step verb → Cursor moves to recommend once"). It also removes the transcript as the size source for Flow 4.
  - What the evidence supports instead: a step verb can name a Cursor chat (`CURSOR_CONVERSATION_ID`, `AGENT_TRANSCRIPTS`), but no local file holds its size. The transcript keys are only `role` / `message`; across 185 transcripts the token paths are `{}`; and the chat store has no named token fields. Under the engine-only path, Cursor stays `limitation` in the host table.
  - The only live numbers are in hook input. `stop` and `afterAgentResponse` carry `input_tokens` / `cache_read_tokens`, although the hooks page does not list them. They are per-loop sums, though (78,095 for a multi-call loop, then 30,040 for the next one-call loop), so they over-state the context and are not a window reading. `preCompact`'s `context_tokens` arrives only at Cursor's own threshold.
  - Using hook numbers at all would need a hook-to-engine bridge, which Approaches Considered rejected (Ideate-3 A).
- **Claim 4 (`followup_message: "/summarize"` summarises) is disproven on the Cursor CLI.**
  - It invalidates: Architecture 8 (the conditional Cursor driver), Flow 4, Success Criterion 3 branch A, and the Reuse & Prior Art row "Automatic Cursor `/summarize` driver".
  - What the evidence supports instead: a follow-up is sent as a plain user turn (`<user_query>\n/summarize\n</user_query>`), and the model answers it as text. `preCompact` does not fire, and the slash-command handler (`id:"summarize"`) is never reached.
  - Even if the IDE ran it as a command, claim 5 shows that `stop` fires only when a loop ends, never at the crossing inside a loop. Branch A would then need rewording to "summarise after the loop that crossed".
  - With branches A and B both unsupported on the CLI, Success Criterion 3 lands on its documented default, branch C (documented limitation). That holds unless the IDE probe (claim 6) shows different behaviour.
- **Findings from settled claims that the design should take in (none of these is a disproof):**
  - **opencode is readable (claim 9).** Under the design's own rule ("A for each host where the lookup proves both"), opencode moves from `limitation` to `recommend-once`. This needs:
    - a `hostChat` branch on `OPENCODE_SESSION_ID`;
    - a reader of the last `session_message` row that carries `tokens`, taking `input + cache.read`, through `node:sqlite` `DatabaseSync` with `readOnly`;
    - avoiding `session_v2.tokens_*`, which are running totals, and the empty legacy `session` / `message` tables.

    Rendering `/compact` as the advice wording for opencode is unverified.
  - **The Antigravity CLI is readable (claim 7).** It works like the App: same env vars, same transcript format, `hostChat` already names it. So a CLI chat without `AGY_CLI_AUTO_COMPACT_OVERRIDE` can be `recommend-once` instead of being treated only as `native`, and a CLI chat with the override set is detectable from the shell as designed. Its data dir is `~/.gemini/antigravity-cli`, so the reader must keep taking `ANTIGRAVITY_APP_DATA_DIR` from the environment.
  - **A host launched from a Claude Code shell is named as Claude Code.** It inherits `CLAUDE_CODE_SESSION_ID`, and `hostChat` checks that first: it returned `claude-code` inside a Cursor agent shell. The advice check would then skip the chat as `native`. This is an edge case for the Key Edge Cases list. It is not a disproof.

## Unsettled

- **Claim 6 (Cursor IDE).**
  - Needs: a disposable chat in the Cursor GUI, opened on a scratch workspace that carries `spike/cursor-ws/.cursor/hooks.json` and `hooks/probe.cjs`, with a prompt that makes two tool calls. Then read `hook-log.jsonl` for three things: whether `stop` fires and with which fields, whether the follow-up `/summarize` produces a `preCompact` with `trigger: "manual"`, and whether `stop` falls between tool calls.
  - Risk: if the IDE runs a follow-up slash command as a command, the owner's choice of 9 December (automatic `/summarize`) becomes possible again in the IDE only, though still only after the loop that crossed. Until then the design should treat Cursor as a documented limitation.
- **Claim 8 (Antigravity IDE pre-2.0).**
  - Needs: a disposable conversation in the IDE GUI that runs `node spike/chat-probe.mjs <out> t1` and then `t2`, to confirm the env vars, the transcript path and growing sizes.
  - Risk: low for correctness. If the IDE exports nothing, the check returns "no size" and the step verb behaves as before (Architecture 6, fail-open). Only the host-table row and its doc line would be wrong.

## Verdict Reasoning

`FAIL`, because claims 3 and 4 are `DISPROVEN` by captured output from live Cursor CLI chats:

- No local file holds a Cursor chat's token count.
- A `stop` hook's `followup_message: "/summarize"` reaches the model as plain user text, and Cursor does not summarise.

Together they remove Success Criterion 3 branches A and B on the CLI. The conditional Cursor driver (Architecture 8, Flow 4) is not buildable as designed. The core engine path holds:

- Antigravity app and CLI chats expose a readable, growing size to a step verb (claims 1 and 7).
- The render change is byte-identical at the default (claim 2).
- opencode is readable too (claim 9), which widens `recommend-once` beyond the design's defaults.

Claims 6 and 8 stay `BLOCKED` on GUI-only hosts. This failure is limited to the Cursor branch, and the design already names branch C (documented limitation) as its default.
