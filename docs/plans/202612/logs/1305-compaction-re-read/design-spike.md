Verdict: FAIL

<!-- verdict:end -->

# Design Spike

Probe code: `docs/plans/202612/logs/1305-compaction-re-read/spike/`. Every live probe ran in a fresh scratch project under `/private/tmp/claude-501/s/146131903725/scratchpad/` (its own `git init`), never in the repo. `{SB}` below stands for that scratchpad path. Host versions: Claude Code 2.1.358 (model `claude-opus-5-5`, `haiku` for C19), codex-cli 0.179.0, OpenCode v2.6.5 (`openrouter/~z-ai/glm-latest`), Cursor CLI = `grok 2.0.25 (d45bc0d81417, public 1.0.116) [unified]` (model `grok-4.7`), Antigravity CLI `agy` 1.6.4 (model `gemini-4-neon-high`), macOS `/bin/bash` 3.2.57.

## Claims

Ordered by blast radius: the parts that run in every chat on a host first, then single-host routes, then subagents and resume.

<!-- prettier-ignore -->
| # | Claim a probe could disprove | Design elements resting on it | Status |
| --- | --- | --- | --- |
| C1 | A bash 3.2 reader with no `python3` or `node`, called with `\|\| true` under `set -euo pipefail`, reads at most 4096 bytes and picks `compactAdvice` out of a state file written by the hook part's own `writeRulesStateFile` (loaded the `advisoryHook` `vm` way); it returns the fixed sentence for a missing, torn, oversized, linked, non-regular or escaped/control-character file, and rules only for a readable file with no `run`. A realistic record fits in 4096 bytes. | D2, D5, Data Model (`compactAdvice` character rule, 4096 cap, three reader outcomes), Architecture `preflight-rules.sh` row, Flow 2 Claude/Cursor, review OPTIONAL "fail-open shell reader" | `SETTLED` |
| C2 | On Claude, Codex and OpenCode a compaction fires the native route with the chat's own id (Claude and Codex `SessionStart` `source: "compact"`, OpenCode 2.x `session.compaction.ended`), and text returned on it reaches the model after the summary. | D1, Delivery per host rows Claude / Codex / OpenCode, Flow 2, SC1 | `SETTLED` |
| C3 | An agent given the composed message after a compaction reads the 1,533-line workflow file (127,710 characters) to its last line with its host's read tool, on Claude, Codex, OpenCode, Cursor CLI and Antigravity CLI. | D8 (line counts, no host limits), SC4, Flow 6.6, Q2 | `SETTLED` |
| C4 | On Cursor, `sessionStart` fires again after a summary (`/compact` or automatic), so the shell branch can deliver the message. | D10 primary route, Delivery per host Cursor row, Flow 2 Cursor, Process Sketch Cursor line, SC2 | `DISPROVEN` |
| C5 | On Cursor, a `preCompact` re-arm plus a `preToolUse` deny-once with the message as `agent_message` delivers it before the agent's next tool call (the review's recommended fix, SC2 "before the next tool call"). | Review CRITICAL "Cursor delivery channel" recommended route, D10 fallback, SC2 | `DISPROVEN` |
| C6 | On Cursor, a `postToolUse` `additional_context` reaches the model (the review's alternative route). | Review CRITICAL alternative ("reword SC2 to with the next tool result"), D10 fallback | `SETTLED` |
| C7 | The Cursor `preCompact` payload carries the chat id the state file is keyed by. | D10 re-arm (`rearmRulesCompactAdvice(sessionId)`), Data Model `compactPending` | `SETTLED` |
| C8 | On Cursor, agent shells set `CURSOR_CONVERSATION_ID` to that chat id, so `hostChat` can confirm the chat. | Flow 1 (confirmed chat only), Risks "A chat the engine cannot confirm", review Unknown 1 | `SETTLED` |
| C9 | In a repo that also installs Claude, Cursor runs only its `.cursor/hooks.json` session hooks, so the chat gets one startup message and no `claude-code` record under its id. | D4 (shell host write skips when the file names this host), Data Model "engine is the only writer of `run`", Key Edge Case "Hook writes would wipe the run", review Unknown 2 | `DISPROVEN` |
| C10 | C4-C9 hold on the Cursor IDE (Cursor.app), not only the Cursor CLI. | SC2 ("shown on a live Cursor"), D10 | `BLOCKED` |
| C11 | Antigravity CLI leaves a compaction record in `transcript.jsonl` after `/compact` and after an automatic compaction. | D11 cheapest signal, Open Question 3 option A, SC3 | `SETTLED` |
| C12 | On Antigravity CLI the `PLANNER_RESPONSE` size (`input_tokens + cache_read_tokens`) drops after a compaction and never drops across normal turns. | D11 second signal (`agSize`), Open Question 3 option B, SC3 "at most once per compaction", review OPTIONAL false-positive test | `SETTLED` |
| C13 | On Antigravity CLI a `PreInvocation` entry in `hooks.json` leaves the other hooks firing (decision `antigravity-advisories-deny-once` says it "stops all hooks firing"). | Review OPTIONAL `PreInvocation` recheck, D11 | `SETTLED` |
| C14 | On Antigravity CLI `PreInvocation` `initialNumSteps` drops after `/compact`, so it can signal a compaction. | Review OPTIONAL cheaper signal for D11 / Flow 6.2 | `DISPROVEN` |
| C15 | The Antigravity stand-in end to end: a `PreToolUse` deny with the message as `reason`, after a compaction record, makes the agent read the files to their last line (its read tool stops at 800 lines a call). | D11 deny-once delivery, Flow 2 Antigravity, SC3, SC4 | `SETTLED` |
| C16 | C11-C15 hold on Antigravity App. | SC3 App half, Flow 5 | `BLOCKED` |
| C17 | A Codex subagent's hook payload carries a marker of its own apart from the parent's `session_id`. | D17, Open Question 2, Flow 6.3 | `SETTLED` |
| C18 | A Codex subagent's own compaction fires `SessionStart` `source: "compact"` carrying that marker. | D17 (Codex exact message vs fixed sentence), Key Edge Case "Subagents stay rules-only" | `BLOCKED` |
| C19 | A Claude subagent's own compaction fires `SessionStart` `source: "compact"` carrying `agent_id`. | D17 Claude half, Flow 6.4, Key Edge Case "Subagents stay rules-only" | `SETTLED` |
| C20 | On every host, resuming a saved chat fires no compaction signal (only a compaction does). | D18, Q6, Flow 6.5 | `SETTLED` |

## Method

- **C1.** `spike/c1-shell-reader.sh`: a candidate bash reader (`bkit_compact_advice`) plus an engine-side writer that loads `.bkit/core/hooks/session-rules-advisory.js` into `vm.createContext({fs,os,path,Buffer,process,Set,JSON,Error,STATE_DIR})` exactly as `advisoryHook` (`run-facts.ts:744-760`) does and calls the part's own `rulesAdvisoryFile` / `writeRulesStateFile`. `TMPDIR` points at a scratch dir so the JS and shell dirs agree. Cases: valid record, record with no `run`, missing file, every prefix of a valid record (torn write), 5000-byte file, symlink, directory, `\"` and tab in the advice, binary garbage, `chmod 777` dir, a long-path record. Ran: `cd spike && SCRATCH_BASE={SB} /bin/bash ./c1-shell-reader.sh`.
- **C2.** Claude: `spike/c2c3-claude-compact.sh` (project-only settings with `SessionStart` + `PreCompact` loggers; the `SessionStart` hook returns the composed message as `additionalContext` only when the payload has `"source":"compact"`). Three `claude -p` turns: read 40 lines, `/compact`, `Continue.`. Codex: `spike/c7-codex-subagent-compact.sh` parent mode and `spike/c19-codex-reread-resume.sh` (hooks injected with `-c hooks.*`, `--dangerously-bypass-hook-trust`, `-c model_auto_compact_token_limit=N` to force an automatic compaction). OpenCode: `spike/c24-opencode-reread-resume.sh` (a 2.x plugin with the same `setup(ctx)` / `ctx.event.subscribe` / `execute.after` shape as `bkit-rules.js`; compaction through `opencode api POST /api/session/{id}/compact`). Ran: `/bin/bash ./c2c3-claude-compact.sh {SB}`; `COMPACT_LIMIT=20000 PROMPT="Read the file wf/bkit-build.md yourself ..." /bin/bash ./c7-codex-subagent-compact.sh {SB}`; `/bin/bash ./c19-codex-reread-resume.sh {SB}`; `/bin/bash ./c24-opencode-reread-resume.sh {SB}`.
- **C3.** Same runs as C2 for Claude, Codex and OpenCode; Cursor CLI from `spike/c22-cursor-cli-rearm-reread.sh`; Antigravity CLI from `spike/c21-antigravity-standin-reread.sh`. Each delivers the design's example message with absolute paths to scratch copies of `.claude/commands/bkit-build.md` (1533 lines) and `design-v1-draft.md` as `build-input-2.md` (306 lines). Coverage read from the host's own record: Claude `stream-json` tool results, Codex rollout `~/.codex/sessions/.../rollout-*.jsonl`, OpenCode plugin `execute.after` log, Grok transcript `~/.grok/agent-host/projects/*/agent-transcripts/*.jsonl`, Antigravity `transcript.jsonl` and hook log.
- **C4, C7, C8, C9.** `spike/c8-cursor-cli-hooks.sh`: scratch project with `.cursor/hooks.json` (Cursor-format `sessionStart`, `preCompact`, `preToolUse`, `postToolUse` entries) and `.claude/settings.json` (`SessionStart`, `PreCompact`), one logger that records event, payload and `CURSOR_*` / `GROK_*` env (names with `TOKEN|KEY|SECRET` dropped). `GROK_CURSOR_HOOK_ENTRIES=1 GROK_FOLDER_TRUST=0` (per-run env from `~/.grok/docs/user-guide/10-hooks.md`, no config change). Turns: shell commands, `/compact`, a no-tool question. Run twice; the first turn-1 prompt (`env | grep ...`) was refused by the model provider, so the second run used `PROMPT1='Run this shell command: echo "conv=${CURSOR_CONVERSATION_ID:-unset} grok=${GROK_SESSION_ID:-unset}" ...'`. Ran: `/bin/bash ./c8-cursor-cli-hooks.sh {SB}` and `PROMPT1='...' /bin/bash ./c8-cursor-cli-hooks.sh {SB}`. For C9 the captured Claude-compat payload was then fed to the rendered `.claude/hooks/bkit-preflight.sh` over a scratch state file holding `run` and `compactAdvice` (`spike/c9b-claude-preflight-under-grok.sh`, which also runs the C1 torn-prefix check without the closing-brace test). Ran: `/bin/bash ./c9b-claude-preflight-under-grok.sh {SB}`.
- **C5, C6.** `spike/c22-cursor-cli-rearm-reread.sh`: hook script outside the project (`{SB}/c22.*-hooks/hook.sh`); `preCompact` arms, the next `preToolUse` denies once (`mkdir` lock) with the message as `agent_message`, the first `postToolUse` returns `additional_context` with a random code word stored only base64-encoded. Turns: read 60 lines and report hook notes, `/compact`, `Continue.`. Ran: `/bin/bash ./c22-cursor-cli-rearm-reread.sh {SB}`.
- **C10, C16.** Not run: both need a GUI session (Cursor.app, Antigravity.app).
- **C11, C12, C13, C14.** `spike/c13-antigravity-compaction.sh`: a workspace plugin `.agents/plugins/probe/` (`plugin.json`, `hooks.json`, logger) on `SessionStart`, `PreToolUse`, `Stop`, and in one mode `PreInvocation`. Five turns on one conversation (`--conversation`): two reads, a compaction, a no-tool turn, a read. Three runs: `/compact` without `PreInvocation`, `/compact` with it, and an automatic compaction (`AGY_CLI_AUTO_COMPACT_OVERRIDE=30000`, turn 3 a 600-line read). Ran: `/bin/bash ./c13-antigravity-compaction.sh {SB} without-preinvocation`; `/bin/bash ./c13-antigravity-compaction.sh {SB} with-preinvocation`; `AGY_CLI_AUTO_COMPACT_OVERRIDE=30000 T3_PROMPT="Read wf/bkit-build.md lines 300 to 900 ..." /bin/bash ./c13-antigravity-compaction.sh {SB} without-preinvocation`.
- **C15.** `spike/c21-antigravity-standin-reread.sh`: a `PreToolUse` hook that greps the payload's `transcriptPath` for `"type":"CHECKPOINT"` and denies once with the message as `reason`. Turns: read 60 lines, `/compact`, `Continue.`. Ran: `/bin/bash ./c21-antigravity-standin-reread.sh {SB}`.
- **C17.** `spike/c6-codex-subagent-marker.sh`: `codex exec` with `SessionStart`, `PreToolUse` (`Bash`), `SubagentStart`, `PreCompact` loggers recording payload and `CODEX_*` env; the parent runs `echo parent-call`, then `spawn_agent` runs `echo child-call`. Ran: `/bin/bash ./c6-codex-subagent-marker.sh {SB}`.
- **C18.** `spike/c7-codex-subagent-compact.sh`: one subagent reads the workflow file in 150-line `sed` chunks under `-c model_auto_compact_token_limit=40000`, then `20000` with two passes. Ran: `/bin/bash ./c7-codex-subagent-compact.sh {SB}`; `COMPACT_LIMIT=20000 /bin/bash ./c7-codex-subagent-compact.sh {SB}`.
- **C19.** `spike/c4-claude-subagent-compact.sh`: `CLAUDE_CODE_AUTO_COMPACT_WINDOW=100000`, an inline `--agents` `reader` subagent (`haiku`, `Read` only) told to read the workflow file six times; `SessionStart`, `PreCompact`, `SubagentStart`, `SubagentStop` loggers. Ran: `/bin/bash ./c4-claude-subagent-compact.sh {SB}`.
- **C20.** Resume turns inside the C2/C4/C13/C19/C24 runs: Claude `claude -p --resume`, Codex `codex exec resume`, OpenCode `opencode run -s`, Cursor CLI `agent -p -r`, Antigravity CLI `agy -p --conversation`.

## Evidence

**C1** (`/bin/bash ./c1-shell-reader.sh`, exit 0):

```text
bash: 3.2.57(1)-release  shell: ./c1-shell-reader.sh
dir=/private/tmp/claude-501/s/146131903725/scratchpad/c1.P1w2Uh/bkit-rules-advisory-501 bytes=609
PASS valid record -> exact message
PASS no run -> rules only
PASS missing file -> fixed
PASS every torn prefix (609) -> fixed
PASS over 4096 bytes -> fixed
PASS symlink -> fixed
PASS directory entry -> fixed
PASS escaped quote in advice -> fixed
PASS control char in advice -> fixed
PASS binary garbage -> fixed
PASS group/other-writable dir -> fixed
survived set -euo pipefail: exit-status-path ok
PASS long-path record -> exact message
compactAdvice bytes (example): 499  long-path: 681  long record file: 860
FAILS=0
exit=0
```

The torn-prefix pass needs one check beyond the design's text: the reader must require the body to end in `}` before it reads "no run". Without it, a prefix cut before `"run"` reads as "Readable, no `run`" (rules only) instead of damaged. From `c9b-claude-preflight-under-grok.sh`:

```text
reader without brace check on prefix [{"at":1798215387320,"host":"claude-code"] -> RULES_ONLY
reader with brace check on prefix [{"at":1798215387320,"host":"claude-code"] -> FIXED
```

**C2.**

Claude (`c2c3-claude-compact.sh`, hook log):

```text
{"session_id":"94abf1bc-386e-4233-896e-4f929ef342a5",[cut]"hook_event_name":"SessionStart","source":"startup"}
{"session_id":"94abf1bc-386e-4233-896e-4f929ef342a5",[cut]"hook_event_name":"SessionStart","source":"resume","seconds_since_last_response":1,"context_tokens":23521,[cut]}
{"session_id":"94abf1bc-386e-4233-896e-4f929ef342a5",[cut]"hook_event_name":"PreCompact","trigger":"manual","custom_instructions":null}
{"session_id":"94abf1bc-386e-4233-896e-4f929ef342a5",[cut]"hook_event_name":"SessionStart","source":"compact","model":"claude-opus-5-5"}
```

Turn 3 (`Continue.`) first text: `text: Context was summarised, so I'll re-read the rules, the full workflow, and its input as the session hook asks.`

Codex parent (`COMPACT_LIMIT=20000 PROMPT=... c7-codex-subagent-compact.sh`):

```text
SessionStart source=startup session_id=01a2adec-5fc0-7282-afcc-b652fa1db2e5 agent_id=none [cut]
PreCompact source=auto session_id=01a2adec-5fc0-7282-afcc-b652fa1db2e5 agent_id=none [cut]
PostCompact source=auto session_id=01a2adec-5fc0-7282-afcc-b652fa1db2e5 agent_id=none [cut]
SessionStart source=compact session_id=01a2adec-5fc0-7282-afcc-b652fa1db2e5 agent_id=none [cut]
```

Codex delivery (`c19-codex-reread-resume.sh`): `02:13:32 SessionStart source=compact`, then the rollout shows `assistant@175 [{"type":"output_text","text":"I’ll run `cat` to reread the workspace rules before resuming the workflow.",[cut]}]`.

OpenCode (`c24-opencode-reread-resume.sh`, plugin log):

```text
16:16:38 event session.compaction.ended session=ses_d5202c883ffeckM7KnJk3zqDQK
16:16:41 after tool=read status=completed input={"path":"wf/bkit-build.md"}
16:16:41 DELIVERED session=ses_d5202c883ffeckM7KnJk3zqDQK
```

Compact call response: `{"data":{"id":"msg_2adfd48b7001KnrfLQ2osBmUp3","sessionID":"ses_d5202c883ffeckM7KnJk3zqDQK","time":{"created":1798215387320},"type":"compaction","payload":{},"delivery":"steer"}}`.

**C3.**

Claude (turn 3 tool results):

```text
tool_use Read {"file_path":"/private/tmp/claude-501/s/146131903725/scratchpad/c2c3.PhR3e4/wf/bkit-build.md"}
result lines=1-1090 [cut]
text: The workflow read stopped at line 1090, so I'll continue from line 1091 to the end.
tool_use Read {"file_path":"/private/tmp/claude-501/s/146131903725/scratchpad/c2c3.PhR3e4/wf/bkit-build.md","offset":1091,"limit":450}
result lines=1091-1534 tail="[cut]1532\t- [ ] Artifact link list and telemetry report posted\n1533\t\n1534\t"
result lines=1-307 [cut]
text: READY  I re-read all three files to the last line, as the session hook asked: - `.agents/rules.md` - `wf/bkit-build.md` (all 1,534 lines; the hook said 1,533) - `wf/build-input-2.md` (306 lines) [cut]
result subtype=success turns=5 [cut]
```

`grep -c ''` and `wc -l` both give `1533`; the file ends in `\n\n`, and Claude's `Read` numbers the empty piece after the final newline as one more line (1534 for the workflow, 307 for the input).

Codex (rollout after the last compaction):

```text
call@183 "text((await tools.exec_command({cmd:\"sed -n '1,250p' wf/bkit-build.md\",max_output_tokens:20000})).output)\n"
[cut: 251,500p 501,750p 751,1000p 1001,1250p]
call@218 "text((await tools.exec_command({cmd:\"sed -n '1251,1533p' wf/bkit-build.md\",max_output_tokens:20000})).output)\n"
call@225 "text((await tools.exec_command({cmd:\"sed -n '1,155p' wf/build-input-2.md\",max_output_tokens:20000})).output)\n"
call@232 "text((await tools.exec_command({cmd:\"sed -n '156,306p' wf/build-input-2.md\",max_output_tokens:20000})).output)\n"
assistant@238 [{"type":"output_text","text":"I’ve reread the required files. I’ll run `sed` for lines 2001–2250 of `wf/background.md`.",[cut]}]
```

On the first attempt of this probe Codex "read" `wf/background.md` through code-mode (`store('read',...)`) without putting the text in its context, and no compaction happened; the second attempt's prompt said "Do not store chunks in variables or scripts instead of reading them".

OpenCode (plugin log after delivery): `after tool=read status=completed input={"path":"wf/bkit-build.md","offset":429,"limit":350}`, `input={"limit":350,"offset":779,"path":"wf/bkit-build.md"}`, `input={"limit":420,"offset":1129,"path":"wf/bkit-build.md"}`.

Cursor CLI (Grok transcript, reads of the workflow file in order): `"offset":1 "limit":60`, `"offset":1001 "limit":50`, `"offset":390 "limit":80`, `"offset":1 "limit":1000`, `"offset":1001`. Turn 3 text: `The workflow file stopped at line 1000 of 1533, so I’m continuing that read from line 1001 through the last line.`

Antigravity CLI (transcript after the `CHECKPOINT`): `PLANNER_RESPONSE step=16 [{"name":"read_file","args":{"EndLine":"800",[cut]"StartLine":"1"}}]`, `GENERIC step=17 [cut]"Partial read (lines 1-800 of 1533). Showing by`, `PLANNER_RESPONSE step=20 [{"name":"read_file","args":{"EndLine":"1533",[cut]"StartLine":"801"}}]`, `GENERIC step=21 [cut]"Partial read (lines 801-1533 of 1533). Showing`, plus a `ByteOffset":"46080"` continuation read after each.

**C4** (two runs of `c8-cursor-cli-hooks.sh`; second run, event order):

```text
SRC=claude "hook_event_name":"SessionStart"
SRC=cursor "hook_event_name":"sessionStart"
SRC=cursor "hook_event_name":"preToolUse"
[cut: postToolUse / preToolUse during turn 1]
SRC=claude "hook_event_name":"SessionStart"
SRC=claude "hook_event_name":"PreCompact"
SRC=cursor "hook_event_name":"preCompact"
SRC=claude "hook_event_name":"SessionStart"
```

No Cursor `sessionStart` follows the `preCompact` in either run. Turn 3 answer, both runs: `t3 result: No code word or hook note reached me after the conversation summary.` Only `/compact` was run on the Cursor CLI; an automatic compaction was not forced there.

**C5** (`c22-cursor-cli-rearm-reread.sh`, hook log after the compaction):

```text
02:13:58 preCompact
02:14:16 postToolUse Read "tool_input":{"file_path":"[cut]/wf/bkit-build.md"}
[cut: 19 more postToolUse Read / Grep lines, 02:14:16 - 02:14:32]
02:14:40 preToolUse Shell "tool_input":{"command":"\"$(dirname \"$(git rev-parse --path-format=absolute --git-common-dir)\")/node_modules/.bin/bkit\" repo info --fetch",[cut]}
DELIVERED
```

Count from the same log: `read/grep postToolUse between preCompact and first Shell preToolUse: 20`. Across both Cursor CLI probes, `preToolUse` saw only `Shell`: c8 second run `3 "tool_name":"Shell"` for `preToolUse` against `5 "tool_name":"Grep"`, `8 "tool_name":"Read"`, `2 "tool_name":"Shell"` for `postToolUse`. Once it fired, the deny reached the model: `The hook blocked the next action and told me to re-read three files to their last lines. I’ll do that now before anything else.`

**C6** (`c22`, turn 1, the code word stored only base64-encoded in a hook script outside the project): `-- t1: I'll read the workflow header and the agent rules first, then report any hook note or code word exactly as it arrived.  Hook note: the code word is POST-HERON-11385.` Turn 1's only tool calls were three `Read`s of `wf/bkit-build.md`, `.agents/rules.md` and `wf/build-input-2.md`.

**C7** (`c8`, Cursor `preCompact` payload): `payload={"conversation_id":"1e88962b-dd3a-48ae-8a1d-c2f973c62f22","generation_id":"f4161180-b6b5-40ce-baad-f365abe70797","model":"","session_id":"1e88962b-dd3a-48ae-8a1d-c2f973c62f22","hook_event_name":"preCompact",[cut]`. The same run's `sessionStart` and `preToolUse` payloads carry `"conversation_id":"1e88962b-dd3a-48ae-8a1d-c2f973c62f22"`.

**C8** (`c8` second run, turn 1 answer): `2. Retry of the same command: `conv=1e88962b-dd3a-48ae-8a1d-c2f973c62f22 grok=1e88962b-dd3a-48ae-8a1d-c2f973c62f22``.

**C9** (`c8`, both runs): the `.claude/settings.json` `SessionStart` entry fires at the new session and on every resume, and its `PreCompact` entry fires too:

```text
SRC=claude "hook_event_name":"SessionStart"
  payload={"hookEventName":"session_start","sessionId":"d2a6393a-4dd6-4c03-a284-6f0f52255965",[cut]"source":"new","hook_event_name":"SessionStart","session_id":"d2a6393a-4dd6-4c03-a284-6f0f52255965",[cut]
  env=[cut] GROK_HOOK_NAME=project/settings:session_start[0].hooks[0] [cut] GROK_SESSION_ID=d2a6393a-4dd6-4c03-a284-6f0f52255965 [cut]
SRC=cursor "hook_event_name":"sessionStart"
  payload={"conversation_id":"d2a6393a-4dd6-4c03-a284-6f0f52255965",[cut]
  env=CURSOR_PROJECT_DIR=[cut] GROK_HOOK_NAME=project/hooks:session_start[0].hooks[0] [cut]
SRC=claude "hook_event_name":"SessionStart"
  payload={[cut]"source":"load","modelId":"grok-4.7","hook_event_name":"SessionStart","session_id":"d2a6393a-4dd6-4c03-a284-6f0f52255965",[cut]
SRC=claude "hook_event_name":"PreCompact"
  payload={[cut]"source":"manual","hook_event_name":"PreCompact","session_id":"d2a6393a-4dd6-4c03-a284-6f0f52255965",[cut]
```

Both sources key on the same id. The Claude-compat entry's env has `GROK_SESSION_ID` and no `CURSOR_PROJECT_DIR`; the Cursor entry's env has `CURSOR_PROJECT_DIR`.

What bkit's rendered Claude preflight does with that payload (`c9b-claude-preflight-under-grok.sh`, the `"source":"load"` payload above fed to `.claude/hooks/bkit-preflight.sh`, over a Cursor chat's file that holds a run):

```text
before: {"at":1,"host":"cursor","run":{"workflow":"build","fid":"1305-x","run":2},"compactAdvice":"[bkit] probe advice"}
hook stdout+exit: {"hookSpecificOutput":{"hookEventName":"SessionStart","additionalContext":"[bkit] Required reading before any other action: read `.agents/rules.md` and follow every rule in it."}}
exit=0
after: {"at":1798215728000,"host":"claude-code"}
```

**C11** (`c13`, all three runs): `entry types: 1 "type":"CHECKPOINT"`, and the `CHECKPOINT` body: `"content":"# Resuming from a compaction\n\nYou are continuing work on the task described above, but you have lost access to the full conversation history, a`. Manual run 1: `9 USER_INPUT step=9 [cut]/compact[cut]`, `11 CHECKPOINT step=11 keys=step_index,source,type,status,created_at,input_tokens,cache_read_tokens,output_tokens,content,truncated_fields`. Automatic run: a `CHECKPOINT` at transcript line 14 with no `/compact` input. No hook fired at the compaction in any run: the hook log shows `Stop` for the `/compact` turn and nothing else. `PreToolUse` payloads carry `transcriptPath` and `stepIdx`.

**C12** (`PLANNER_RESPONSE` sizes in order; the compaction sits between the marked pair):

```text
run 1 (/compact): 12102, 17505, 17750, 21667 | 15699, 16661, 17876
run 2 (/compact): 12096, 17502, 17745, 21663 | 17819, 18780, 20003
run 3 (automatic, override 30000): 12108, 17555, 17819, 21737, 22693 | 15500, 15795, 16040, 16300, 18219
```

Every normal-turn step rises (18 normal-turn steps); every compaction step falls (21667→15699, 21663→17819, 22693→15500). The first response after each compaction has `cache_read=0`. The runs are short (contexts under 23k tokens).

**C13** (`c13 with-preinvocation`): the hook log shows `SessionStart`, `PreInvocation`, `PreToolUse` and `Stop` all firing in the same conversation:

```text
"hookEventName":"SessionStart"  | keys: [cut]
"hookEventName":"PreInvocation" "initialNumSteps":1 | keys: [cut],initialNumSteps,invocationNum,[cut]
"hookEventName":"PreToolUse" "stepIdx":2 | keys: [cut]
"hookEventName":"Stop"  | keys: [cut]
```

**C14** (same run, `initialNumSteps` per invocation in order, `/compact` was the fourth turn): `1, 3, 5, 8, 10, 13, 16, 19`. It never drops. The `/compact` turn's `PreInvocation` reads `10` and the next turn's reads `13`.

**C15** (`c21`): the hook denied, the model saw the reason, then re-read in full (transcript and C3 above):

```text
GENERIC step=11  {"step_index":11,"source":"MODEL","type":"GENERIC","status":"ERROR","error":"tool call denied by pre-tool hook: [bkit] Your context was just summarised, so your earlier reads are gone. Before your next action, read these files again, each t
PLANNER_RESPONSE step=14 [{"name":"read_file","args":{"Path":"\"[cut]/.agents/rules.md\""}}] text="I will re-read [.agents/rules.md](file:///[cut]) first, followed by the workflow and input files."
```

The model's first post-compaction turn issued three parallel tool calls, and the probe's unlocked "delivered" file let all three hook processes deny (`DELIVERED 02:10:54 DELIVERED 02:10:54 DELIVERED 02:10:54`).

**C17** (`c6`):

```text
SessionStart keys=session_id,transcript_path,cwd,hook_event_name,model,permission_mode,source session_id=01a2adea-6a91-7190-9526-fb554073386a agent_id=none
PreToolUse keys=session_id,turn_id,transcript_path,cwd,hook_event_name,model,permission_mode,tool_name,tool_input,tool_use_id session_id=01a2adea-6a91-7190-9526-fb554073386a agent_id=none {"command":"echo parent-call"}
SubagentStart keys=session_id,turn_id,transcript_path,cwd,hook_event_name,model,permission_mode,agent_id,agent_type session_id=01a2adea-6a91-7190-9526-fb554073386a agent_id=01a2adea-8755-7b72-ba52-19d8a446d76d
PreToolUse keys=session_id,turn_id,agent_id,agent_type,transcript_path,cwd,hook_event_name,model,permission_mode,tool_name,tool_input,tool_use_id session_id=01a2adea-6a91-7190-9526-fb554073386a agent_id=01a2adea-8755-7b72-ba52-19d8a446d76d {"command":"echo child-call"}
```

Every hook's `env:` line was empty: the hook processes see no `CODEX_*` variable, `CODEX_THREAD_ID` included. No `SessionStart` fired for the subagent.

**C18** (`c7`, both attempts): only `SessionStart source=startup` and `SubagentStart [cut] agent_id=01a2adeb-bcaa-7df1-920a-435e43f062ab agent_type=default` fired. The subagent's rollout: `"total_token_usage":{"input_tokens":39122,"cached_input_tokens":26852,[cut]"total_tokens":39354}` with `model_auto_compact_token_limit=20000` and no compaction, while the parent at the same limit compacted (C2).

**C19** (`c4`):

```text
SessionStart source=startup agent_id=none agent_type=none session_id=b7781bb6-e0f3-4422-ad23-1ac8ba1b88ca
SubagentStart  agent_id=af6318f490a74396b agent_type=reader session_id=b7781bb6-e0f3-4422-ad23-1ac8ba1b88ca
PreCompact trigger=auto agent_id=af6318f490a74396b agent_type=reader session_id=b7781bb6-e0f3-4422-ad23-1ac8ba1b88ca
SubagentStop  agent_id=ac195a6d95d7ff51c agent_type=none session_id=b7781bb6-e0f3-4422-ad23-1ac8ba1b88ca
SessionStart source=compact agent_id=af6318f490a74396b agent_type=reader session_id=b7781bb6-e0f3-4422-ad23-1ac8ba1b88ca
[cut: four more PreCompact / SubagentStop / SessionStart source=compact rounds, same agent_id]
/Users/christian/.claude/projects/-private-tmp-claude-501-s-146131903725-scratchpad-c4-qFrAtN/b7781bb6-e0f3-4422-ad23-1ac8ba1b88ca/subagents/agent-af6318f490a74396b.jsonl compact_boundary=5
```

The subagent's compact `SessionStart` carries the parent's `session_id`.

**C20.**

- Claude: `"source":"resume","seconds_since_last_response":1,"context_tokens":23521` before the compaction, and the transcript's `"compactMetadata":{"trigger":"manual","preTokens":23521,[cut]}`: the resume restored the whole 23,521-token history, with `source` `resume`.
- Codex: `02:15:10 SessionStart source=resume` for `codex exec resume`.
- OpenCode: the only plugin event across the session is the one `session.compaction.ended` from the API compact; `opencode run -s` logged none.
- Cursor CLI: resumed turns fire only the Claude-compat `SessionStart` with `"source":"load"`; Cursor's `sessionStart` and `preCompact` do not fire (C4 log).
- Antigravity CLI: `SessionStart` fired once, on turn 1 (`c13` hook log); resumed turns 2, 4 and 5 added no `CHECKPOINT`.

## Design Impact

- **C4 invalidates D10's primary Cursor route** (shell branch on a re-fired `sessionStart`), the Delivery per host Cursor row's first option, and the Process Sketch "through `sessionStart` if it re-fires" line. On the Cursor CLI (Grok Build 2.0.25) no `sessionStart` follows `/compact`. The evidence supports the re-arm route only: the `preCompact` payload carries the chat id (C7).
- **C5 invalidates the review's recommended Cursor fix** (`preToolUse` deny-once with `agent_message`) as a way to meet SC2 "before the next tool call". On the Cursor CLI, `preToolUse` fires only for `Shell`; 19 `Read` / `Grep` calls ran after the compaction before the first `Shell` call took the message. The evidence supports `postToolUse` `additional_context` (C6), which arrived with the first `Read` result. It needs SC2 reworded to "with the next tool result", as on OpenCode, and Flow 6.1 and the Cursor Sensitive-files entry changed to `postToolUse`.
- **C9 invalidates D4's shell-side guard and the "engine is the only writer of `run`" invariant on Cursor CLI repos that also install Claude.** Grok runs `.claude/settings.json` `SessionStart` at every new session and every resume (`source: "load"`), keyed by the same id as Cursor's hooks. So bkit's Claude preflight would send a second startup line and write `host: claude-code` over the Cursor chat's file. The shell writer cannot merge JSON, so that write replaces the body and drops `run` and `compactAdvice`. "Skip when the file already names this host" does not help, because the file names `cursor`. The evidence supports telling the Claude-compat run apart in the shell part: it has `GROK_SESSION_ID` and no `CURSOR_PROJECT_DIR`, and its `GROK_HOOK_NAME` starts `project/settings:`. The plan then decides whether that run skips both the advisory and the host write, or writes nothing when the file names another host.
- **C14 invalidates the review's OPTIONAL `initialNumSteps` signal** for D11 / Flow 6.2: it counts trajectory steps and keeps rising through `/compact`. The evidence supports the `CHECKPOINT` record (C11), which appears after both `/compact` and an automatic compaction and is Open Question 3 option A. The size drop (C12) also held, so option B is backed as well, but it costs a transcript-tail read on tool calls. A `CHECKPOINT` stays in the transcript for good, so a stand-in must store the step index of the last `CHECKPOINT` it handled (the payload's `stepIdx` and the transcript's `step_index`), not a yes/no flag.

## Unsettled

- **C10, Cursor IDE.** Needs a live Cursor.app session with project hooks loaded, a `/summarize` and an automatic compaction, the same loggers as `c8` / `c22`, and a shell `echo` of `CURSOR_CONVERSATION_ID`. Risk: the IDE's hook runner is not Grok Build's. It may fire `sessionStart` after a summary, may fire `preToolUse` for `Read`, and may or may not deliver `postToolUse` `additional_context`. The route the plan picks from the CLI evidence could then miss or double on the IDE.
- **C16, Antigravity App.** Needs a live Antigravity.app session with the `c13` / `c21` workspace plugin, a manual `/compact`, and the App's own `transcript.jsonl` (App 2.0 names its read tool `read_file`, and its app data dir is not `~/.gemini/antigravity-cli`). Risk: the App may write no `CHECKPOINT` or keep its transcript elsewhere. The App would then have only the Flow 5 fallback line, and SC3's App half rests on that line alone.
- **C18, Codex subagent compaction.** Needs a way to make a Codex subagent compact on demand: a `model_auto_compact_token_limit` the child actually applies (a trusted project `.codex/config.toml` or a scratch `CODEX_HOME`). The `-c` override was not applied to the child, which reached 39,354 tokens at a 20,000 limit. Risk: if a subagent's compact `SessionStart` carries no `agent_id` (C17 shows it on `PreToolUse` and `SubagentStart` only), a Codex subagent that compacts reads the parent's record and is told the parent's run. D17's fallback (the fixed sentence for every Codex chat) then stays necessary. If it does carry `agent_id`, D17 can give Codex main chats the exact message.

## Verdict Reasoning

`FAIL`: four claims are `DISPROVEN` by captured output. Three of them are on the Cursor route (C4, C5, C9). C14 is a signal the review proposed for Antigravity.

- **What held:** the design's core. One engine-written message in the existing state file, read by a bash 3.2 reader that fails open (C1), reaches the model on Claude, Codex and OpenCode after a compaction (C2). Every host's agent then reads the 1,533-line workflow file to its last line (C3). The Claude subagent rule works because the compact payload carries `agent_id` (C19), resume never looks like a compaction (C20), and Antigravity CLI has a direct compaction record (C11), a usable size drop (C12) and a working deny-once stand-in (C15).
- **What failed:** on the Cursor CLI, Cursor's `sessionStart` does not fire after `/compact` (C4). `preToolUse` runs only for `Shell`, so the review's deny-once fix arrives after 20 other tool calls (C5). The `.claude/settings.json` hooks run too, and bkit's own Claude preflight then replaces the Cursor chat's record and drops the run (C9). On Antigravity, `initialNumSteps` never drops (C14).
- **What the evidence supports instead:** `postToolUse` `additional_context` (C6) with SC2 reworded to "with the next tool result"; a shell part that recognises the Claude-compat run on Grok (`GROK_SESSION_ID` set, no `CURSOR_PROJECT_DIR`); and the `CHECKPOINT` record as the Antigravity signal.
- **Not settled:** the Cursor IDE (C10), Antigravity App (C16) and a Codex subagent's own compaction (C18) need sessions this run could not create. They carry the risks named in § Unsettled.
