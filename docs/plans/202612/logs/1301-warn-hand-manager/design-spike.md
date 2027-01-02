Verdict: FAIL

<!-- verdict:end -->

# Design Spike

## Claims

Ordered by blast radius, except `C12`, which was added when the scope changed. The owner decided on 27 December 2026 (`design-grill-1.md` Q14) that a handover closes every worker and a fresh chat starts clean on any host. The three claims about keeping workers (`C8`, `C9`, `C10`) therefore no longer carry any design element and do not count towards the verdict. References to design sections mean `design-v1-draft.md`, which was written before that decision.

1. **C1 — Opening one saved chat by its id gives the right count on Claude Code, OpenCode and Antigravity.** Rests on it: § 1 Live count reader, Success Criterion 5. `SETTLED`
2. **C2 — The same holds on Codex: one chat is one file, and the id finds it.** Rests on it: § 1 Live count reader, § 6 Per host (Codex rows), Success Criteria 1 and 2 on Codex. `DISPROVEN`
3. **C3 — The mark rule of the draft keeps a readable, correct host count.** Rests on it: § The mark (second bullet), § 3 When the manager runs the check. `DISPROVEN`
4. **C4 — A chat that cannot be read gives a reason and never 0, and a chat file above Node's string limit is still counted.** Rests on it: § 1 Live count reader, the "never zero" promise. `SETTLED`
5. **C5 — The comparison gives the right verdict at 9, 10, 14, 15 and 21 in both modes, warns once, raises the limit on `carry on`, and ignores a mark from another chat.** Rests on it: § 2 Verdict and message, § The mark. `SETTLED`
6. **C6 — On the Claude CLI a compaction is countable from inside the running chat straight away, and `/clear` gives the shell a new chat id with a count of 0.** Rests on it: "Reset of the count after `/clear`", the restart-loop risk. `SETTLED` on the CLI
7. **C7 — After `claude --continue`, or `claude --resume` with the picker, the shell names the resumed chat, so its count is kept.** Rests on it: the mark's fingerprint check; it is also the review's second `CRITICAL`. `SETTLED`
8. **C8 — On the Claude CLI a running teammate survives the lead's `/clear`, reports to the cleared chat and can be messaged by it.** Rests on it: § 6 Per host (Claude CLI trial), § 5 Takeover. `NOT NEEDED — owner decision, 27 December 2026 (design-grill-1.md Q14)`. Result already in hand: it held.
9. **C9 — On Claude desktop `/clear` changes the chat id, and side sessions still wake the cleared chat.** Rests on it: § 6 Per host (Claude desktop), open question 4. `NOT NEEDED — owner decision, 27 December 2026 (design-grill-1.md Q14)`. No result.
10. **C10 — On Codex desktop a new chat can take over workers that another chat created.** Rests on it: § 6 Per host (Codex desktop), open question 4. `NOT NEEDED — owner decision, 27 December 2026 (design-grill-1.md Q14)`. No result.
11. **C11 — Cursor writes a countable summary record, and a second one adds to the first.** Rests on it: § 6 Per host (Cursor). `BLOCKED`
12. **C12 — On the Codex CLI, OpenCode and the Antigravity CLI, a chat's own shell names that chat and reads its count, a compaction raises it, and a new chat starts at 0.** Rests on it: the command's "calling chat" lookup, § 6 Per host, and the clean start of a fresh manager on any host (Q14). `SETTLED`. `C6` shows the same for the Claude CLI.

## Method

Everything ran on this Mac on 27 December 2026, from the `spike/` folder, with Node 24.22.0 and no installed package. Saved chats were only read. Chats appear as bkit's one-way fingerprints. Every live chat was started for this spike, on Claude Code 2.1.358 (`haiku`, no settings files, no MCP servers), Codex CLI 0.179.0, OpenCode 2.6.5 and Antigravity CLI 1.6.4.

- **C1:** `count.mjs` opens one chat by id and streams it. `compare.mjs` runs it over every local chat and compares it with the closing telemetry's reader (`dist/shared/chats.js`).
  - `node compare.mjs claude-code`, `node compare.mjs antigravity`, `node compare.mjs opencode 5`, `node opencode-forks.mjs`
  - The telemetry reader ignores Antigravity compactions today, so the Antigravity total was checked against a separate plain count of `CHECKPOINT` records.
- **C2:** `node compare.mjs codex`, then `node codex-differ.mjs fp:4e90566c8cfa fp:0f82aabdbcb6` on the two mismatches, `node codex-chain.mjs` over all local files, and `node codex-by-meta.mjs <fingerprint>` for the alternative.
- **C3, C5:** `node verdict.mjs`. It holds the draft's rules as written, and the review's fix beside them for comparison.
- **C4:** `node unreadable.mjs`. The fixtures sit in a temporary home folder that the script deletes.
- **C6:** `tui.py` types into a real terminal chat of its own. The steps come from `node gen.mjs clear <log>`: count, `/compact`, count, `/clear`, count, `/compact`, count. Each count is a shell command that the chat itself runs.
  - `python3 tui.py out/clear.raw out/clear.steps.json -- claude --setting-sources "" --strict-mcp-config --model haiku --permission-mode manual --allowedTools "Bash"`
- **C7:** the same command with `--continue`, then with `--resume` and Enter in the picker, on the chat that C6 left with one compaction.
- **C8:** `node gen-team.mjs clear`, then `tui.py` with `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1` and `claude --teammate-mode in-process`. The lead starts one teammate on ten steps of 8 seconds each, `/clear` is typed after step 2, and the cleared chat later messages the teammate. `python3 team-check.py` shows which chat did what.
- **C9, C10:** not run, and no longer needed.
- **C11:** the `cursor-agent` command on this Mac now starts Grok Build, so the real Cursor CLI was called by its full path (version `2026.12.10-bbb5732`): `cursor-agent -p --trust --output-format json "Answer with the single word ready."`
- **C12:** each chat was asked to run one counting command in its own shell, before and after a compaction, and once in a second new chat. The chats ran in a scratch folder with a cleaned environment, so no id came from the outer chat.
  - Codex: `codex exec --skip-git-repo-check -s workspace-write --json -m gpt-6.3-astra …`, then `… -c model_auto_compact_token_limit=2000 resume <id>` to make Codex compact by itself, then a normal `resume`. The command was `node self.mjs codex <label>`, which also asks bkit's own `hostChat`.
  - OpenCode: `opencode run --standalone -m "openrouter/~anthropic/claude-haiku-latest" --format json …` with `node self.mjs opencode <label>`, and `opencode api --standalone session.compact --param sessionID=<id> -d '{}'` for the compaction.
  - Antigravity: `agy --no-server --model gemini-helium-low --output-format json -p …`, with `-p "/compact"` for the compaction. The command was a copy of `count.mjs` inside the workspace folder, given `$ANTIGRAVITY_CONVERSATION_ID`.

**Side effects of the spike:**

- The first C6 run used auto mode. Claude Code opened its "Teach auto mode about your environment?" dialog, and the scripted typing answered it and opened the setup screen. The chat was stopped before the setup ran. `~/.claude/settings.json` is unchanged (last written 24 December). In `~/.claude.json` the counter `autoModeEnvSetup` (`{"denials": 5}`) is gone, so the dialog may behave differently for the owner. That run is discarded, and the driver now stops at any dialog it does not expect.
- Six small probe chats remain in Claude Code's saved-chat folder for the `spike/` path. Three Codex, two OpenCode and four Antigravity probe chats remain in those hosts' own stores.
- The first OpenCode chat ran with `--auto`, which approves permissions by itself. The later ones ran without it. A first Antigravity attempt with `--dangerously-skip-permissions` was refused by the permission check and did not run. All Antigravity chats used the normal permissions.

## Evidence

Long result lists are cut to the lines that decide the claim. Each cut is marked `[…]`.

### C1 — Claude Code, OpenCode, Antigravity: `SETTLED`

Claude Code, exit 0. All 818 chats agree except 18 empty files, where the telemetry reads 0 and the probe gives a reason:

```text
 "host": "claude-code", "listed": 818, "compared": 818, "same": 800, "withCompactions": 346, "max": 68,
 […]
 "unreadable": { "no-records": 18 }
```

Antigravity, exit 0. The telemetry reads 0 for all 62 main chats that have a record:

```text
 "host": "antigravity", "listed": 1238, "compared": 1238, "same": 1176, "withCompactions": 62, "max": 11,
 […]
 "unreadable": {}
```

Separate plain count, subagent chats included:

```text
antigravity records 214 chats 161
antigravity-cli records 5 chats 5
antigravity-ide records 2 chats 1
```

OpenCode, exit 0. Originals agree. A forked chat holds a copy of the first chat's history, so its whole-chat count is 4 and its count since it was created is 0:

```text
{"openCopyMs":7650,"oneChatQueryMs":0.18}
{"chatsWithCompactions":41,"originals":36,"forks":5,"subagents":0}
originals […] {"chat":"fp:58fd31f5ca6a","whole":3,"sinceCreated":3} […] {"chat":"fp:abd2da057ed2","whole":4,"sinceCreated":4},{"chat":"fp:55e2b5ba8491","whole":3,"sinceCreated":3}]
forks [{"chat":"fp:7052f7c4a2f8","whole":4,"sinceCreated":0}, […]
telemetry reader fp:abd2da057ed2 4
telemetry reader fp:58fd31f5ca6a 3
telemetry reader fp:55e2b5ba8491 3
telemetry reader fp:4318541b75c4 2
```

### C2 — Codex: `DISPROVEN`

`compare.mjs codex`, exit 0. Two chats differ:

```text
 "host": "codex", "listed": 678, "compared": 678, "same": 676, "withCompactions": 119, "max": 20,
 "differ": [
  { "chat": "fp:4e90566c8cfa", "stream": { "count": 0, "rows": 339, "bad": 0, "bytes": 309813 }, "telemetry": 2 },
  { "chat": "fp:0f82aabdbcb6", "stream": { "count": 10, "rows": 34462, "bad": 0, "bytes": 19824098 }, "telemetry": 6 }
 ]
```

`codex-chain.mjs`, exit 0. A chat can continue in a second and third file. The later file has another id in its name, the chat's own id in `session_meta.id`, and a `history_base` that says where it takes over:

```text
{"files":3684,"chats":3678,"filesWithHistoryBase":7,"chatsInSeveralFiles":5}
[…]
chat fp:0f82aabdbcb6: files 3, compacted per file 10+2+6, sum 18
    {"file":"fp:0f82aabdbcb6",[…]"version":"0.176.0-alpha.10","base":null,"from":"2026-12-14T05:34:33.838Z","to":"2026-12-15T21:36:10.369Z","compacted":10,"ordinals":[0,34461],[…]}
    {"file":"fp:b51c842beef6",[…]"version":"0.178.0-alpha.5","base":{"thread_id":"fp:0f82aabdbcb6","end_ordinal_exclusive":34448,"end_byte_offset":76797394},"from":"2026-12-15T21:38:38.362Z","to":"2026-12-16T02:34:53.035Z","compacted":2,"ordinals":[34448,41460],[…]}
    {"file":"fp:4906d691b69c",[…]"version":"0.178.0-alpha.5","base":{"thread_id":"fp:bba82abdc9b6","end_ordinal_exclusive":41453,"end_byte_offset":19775399},"from":"2026-12-16T02:35:25.878Z","to":"2026-12-17T06:26:21.122Z","compacted":6,"ordinals":[41453,66137],[…]}
```

`codex-by-meta.mjs`, the alternative, exit 0 each time:

```text
{"chat":"fp:0f82aabdbcb6","headsRead":3684,"filesOfChat":3,"count":18,"findMs":4296,"countMs":1675}
{"chat":"fp:4e90566c8cfa","headsRead":3684,"filesOfChat":2,"count":2,"findMs":3676,"countMs":80}
{"chat":"fp:78ea53892e4f","headsRead":3684,"filesOfChat":2,"count":1,"findMs":3586,"countMs":54}
```

### C3 — The draft's mark rule: `DISPROVEN`

`verdict.mjs`, exit 0:

```text
# [draft] recovery check run twice for one compaction
after compaction 8                       host=8    -> ok         count=8 source=host ownerMessage=false carryOnAt=20 mark=fp:aaaaaaaaaaaa:8:
same compaction, check repeated          host=8    -> ok         count=9 source=notes ownerMessage=false carryOnAt=20 mark=fp:aaaaaaaaaaaa:9:
before a worker                          host=8    -> ok         count=9 source=notes ownerMessage=false carryOnAt=20 mark=fp:aaaaaaaaaaaa:9:
after compaction 9                       host=9    -> warn       count=10 source=notes ownerMessage=true carryOnAt=20 mark=fp:aaaaaaaaaaaa:10:

# [draft] recovery after a restart, no compaction, at 14
after compaction 14                      host=14   -> warn       count=14 source=host ownerMessage=true carryOnAt=20 mark=fp:aaaaaaaaaaaa:14:
restart, flag passed                     host=14   -> stop       count=15 source=notes ownerMessage=true carryOnAt=20 mark=fp:aaaaaaaaaaaa:15:
```

The review's fix on the same calls, and on a host count that stays at 1:

```text
# [review] recovery after a restart, no compaction, at 14
after compaction 14                      host=14   -> warn       count=14 source=host ownerMessage=true carryOnAt=20 mark=fp:aaaaaaaaaaaa:14:
restart, flag passed                     host=14   -> warn       count=14 source=host ownerMessage=false carryOnAt=20 mark=fp:aaaaaaaaaaaa:14:

# [review] host count stuck at 1
after compaction 1                       host=1    -> ok         count=1 source=host ownerMessage=false carryOnAt=20 mark=fp:aaaaaaaaaaaa:1:
after compaction 2                       host=1    -> ok         count=1 source=host ownerMessage=false carryOnAt=20 mark=fp:aaaaaaaaaaaa:1:
after compaction 3                       host=1    -> ok         count=1 source=host ownerMessage=false carryOnAt=20 mark=fp:aaaaaaaaaaaa:1:
```

### C4 — Never 0 when unreadable: `SETTLED`

`unreadable.mjs`, exit 0:

```text
missing file                 {"count":null,"reason":"missing"}
malformed id                 {"count":null,"reason":"bad-id"}
empty file                   {"count":null,"reason":"no-records","bad":0}
no parseable line            {"count":null,"reason":"no-records","bad":5}
half-written last line       {"count":2,"rows":2,"bad":1,"bytes":114}
no read permission           {"count":null,"reason":"unreadable: EACCES","rows":0}
zst, whole                   {"count":3,"rows":4,"bad":0,"bytes":75}
zst, cut short               {"count":null,"reason":"unreadable: Z_BUF_ERROR","rows":0}
587 MB file, streamed        {"count":7,"rows":567,"bad":0,"bytes":587225849}
[bkit-telemetry] chat file big.jsonl not read: Cannot create a string longer than 0x1fffffe8 characters
587 MB file, today's reader  {"records":0}
```

### C5 — Verdicts, one warning, `carry on`: `SETTLED`

`verdict.mjs`, exit 0:

```text
# limits, stop=true, no mark
count 9                                  host=9    -> ok         count=9 source=host ownerMessage=false carryOnAt=20 mark=fp:aaaaaaaaaaaa:9:
count 10                                 host=10   -> warn       count=10 source=host ownerMessage=true carryOnAt=20 mark=fp:aaaaaaaaaaaa:10:
count 14                                 host=14   -> warn       count=14 source=host ownerMessage=true carryOnAt=20 mark=fp:aaaaaaaaaaaa:14:
count 15                                 host=15   -> stop       count=15 source=host ownerMessage=true carryOnAt=20 mark=fp:aaaaaaaaaaaa:15:
count 21                                 host=21   -> stop       count=21 source=host ownerMessage=true carryOnAt=26 mark=fp:aaaaaaaaaaaa:21:

# limits, stop=false, no mark
[…]
count 15                                 host=15   -> warn       count=15 source=host ownerMessage=true carryOnAt=20 mark=fp:aaaaaaaaaaaa:15:
count 21                                 host=21   -> warn       count=21 source=host ownerMessage=true carryOnAt=26 mark=fp:aaaaaaaaaaaa:21:

# one warning per chat (9 -> 10 -> 10 -> 11)
after compaction 9                       host=9    -> ok         count=9 source=host ownerMessage=false carryOnAt=20 mark=fp:aaaaaaaaaaaa:9:
after compaction 10                      host=10   -> warn       count=10 source=host ownerMessage=true carryOnAt=20 mark=fp:aaaaaaaaaaaa:10:
before a worker                          host=10   -> warn       count=10 source=host ownerMessage=false carryOnAt=20 mark=fp:aaaaaaaaaaaa:10:
after compaction 11                      host=11   -> warn       count=11 source=host ownerMessage=false carryOnAt=20 mark=fp:aaaaaaaaaaaa:11:

# carry on at 15, then up to 20
after compaction 15                      host=15   -> stop       count=15 source=host ownerMessage=true carryOnAt=20 mark=fp:aaaaaaaaaaaa:15:
carry on, --stop-at=20                   host=15   -> warn       count=15 source=host ownerMessage=false carryOnAt=25 mark=fp:aaaaaaaaaaaa:15:20
after compaction 16                      host=16   -> warn       count=16 source=host ownerMessage=false carryOnAt=25 mark=fp:aaaaaaaaaaaa:16:20
after compaction 20                      host=20   -> stop       count=20 source=host ownerMessage=true carryOnAt=25 mark=fp:aaaaaaaaaaaa:20:20

# mark of another chat, fresh chat at 0
old mark passed                          host=0    -> ok         count=0 source=host ownerMessage=false carryOnAt=20 mark=fp:aaaaaaaaaaaa:0:
```

### C6 — Claude CLI, compaction and `/clear`: `SETTLED` on the CLI

`exit status 0` for the chat. Each line was written by the chat's own shell:

```text
1-start {"host":"claude-code","chat":"fp:7c4b1f989007","count":0,"rows":37,"bad":0,"bytes":250330,"ms":9}
2-after-compact {"host":"claude-code","chat":"fp:7c4b1f989007","count":1,"rows":116,"bad":0,"bytes":615161,"ms":15}
3-after-clear {"host":"claude-code","chat":"fp:ca77f2a19394","count":0,"rows":44,"bad":0,"bytes":253550,"ms":8}
4-after-second-compact {"host":"claude-code","chat":"fp:ca77f2a19394","count":1,"rows":112,"bad":0,"bytes":615826,"ms":19}
```

### C7 — Claude CLI, `--continue` and `--resume` with the picker: `SETTLED`

`exit status 0` for both chats. The fingerprint is the one of C6's last line:

```text
continue {"host":"claude-code","chat":"fp:ca77f2a19394","count":1,"rows":143,"bad":0,"bytes":725135,"ms":14}
resume-picker {"host":"claude-code","chat":"fp:ca77f2a19394","count":1,"rows":164,"bad":0,"bytes":742429,"ms":17}
```

The [environment variables page](https://code.claude.com/docs/en/env-vars.md) agrees. The sentence that the review cites is about MCP servers, not the shell:

> For Bash, PowerShell, and hooks this matches the `session_id` field in the hook JSON input and is updated on `/clear`. An MCP server subprocess retains the ID it was spawned with. On `--resume <session-id>` it receives the resumed ID, matching hooks and Bash. On `--continue` or `--resume` without an explicit ID it may receive the initial startup ID instead.

### C8 — Claude CLI, `/clear` with a teammate at work: not needed, result kept

Driver, `exit status 0`:

```text
[  43.2s] team-clear.work.log: 2 lines
[  43.2s] == /clear while the teammate works
[  44.7s] sent: /clear
[  56.2s] sent: Run exactly this shell command, then end your turn: […]
[  58.3s] team-clear.lead.log: 1 lines
[ 119.1s] team-clear.work.log: 10 lines
```

The teammate's own log. The cleared chat's first record is at 04:38:35, just after step 2:

```text
04:38:24 step1
04:38:34 step2
04:38:43 step3
[…]
04:39:50 step10
04:40:29 reply-to-lead
```

`team-check.py`, the first chat and the cleared one. The cleared chat received the teammate's reports and answered it:

```text
fp:63f9245a34a2 {'first': '04:38:01', 'tools': {'Read': 1, 'Agent': 1}, 'agentStatus': ['teammate_spawned'], 'team': [], 'reportsReceived': 0, 'clearCommand': 0, 'subagentFiles': 1}
fp:39d155bf026e {'first': '04:38:35', 'tools': {'Bash': 1, 'ToolSearch': 1, 'SendMessage': 2}, 'agentStatus': [], 'team': [], 'reportsReceived': 2, 'clearCommand': 1, 'subagentFiles': 1}
```

### C9, C10 — Desktop apps: not needed

No output.

### C11 — Cursor: `BLOCKED`

`cursor-agent -p`:

```text
Error: Authentication required. Please run 'cursor-agent login' first, or set CURSOR_API_KEY environment variable.
```

`cursor-agent status` printed `Not logged in`, and `CURSOR_API_KEY` is `unset`. `BKIT_CURSOR_API_KEY` is set, but it is bkit's own tooling key and was not used for this. A second `cursor-agent status` after the scope change printed `Not logged in` again.

### C12 — Codex CLI, OpenCode, Antigravity CLI: `SETTLED`

Every chat below ended with exit 0. Each line was written by the chat's own shell.

Codex CLI:

```text
1-new-chat {"idVariablesSet":["CODEX_THREAD_ID"],"shellChat":"fp:a34cfab5d134","hostChat":{"platform":"codex","chat":"fp:a34cfab5d134"},"count":0,"rows":17,"bad":0,"bytes":105263}
2-turn-with-low-compaction-limit {"idVariablesSet":["CODEX_THREAD_ID"],"shellChat":"fp:a34cfab5d134","hostChat":{"platform":"codex","chat":"fp:a34cfab5d134"},"count":1,"rows":39,"bad":0,"bytes":206210}
3-next-turn {"idVariablesSet":["CODEX_THREAD_ID"],"shellChat":"fp:a34cfab5d134","hostChat":{"platform":"codex","chat":"fp:a34cfab5d134"},"count":2,"rows":63,"bad":0,"bytes":312529}
4-second-new-chat {"idVariablesSet":["CODEX_THREAD_ID"],"shellChat":"fp:33b4d32c96db","hostChat":{"platform":"codex","chat":"fp:33b4d32c96db"},"count":0,"rows":18,"bad":0,"bytes":105557}
```

The step from 1 to 2 is right. Codex compacted twice in the second turn:

```text
04:53:56.254 event_msg task_started
04:54:01.019 compacted 
04:54:09.489 compacted 
04:54:12.110 event_msg task_complete
```

OpenCode:

```text
1-new-chat {"idVariablesSet":["OPENCODE_SESSION_ID"],"shellChat":"fp:d6e693e8b37e","hostChat":{"platform":"opencode","chat":"fp:d6e693e8b37e"},"count":0,"rows":2}
2-next-turn {"idVariablesSet":["OPENCODE_SESSION_ID"],"shellChat":"fp:d6e693e8b37e","hostChat":{"platform":"opencode","chat":"fp:d6e693e8b37e"},"count":1,"rows":7}
3-second-new-chat {"idVariablesSet":["OPENCODE_SESSION_ID"],"shellChat":"fp:d79cb7f1a8f5","hostChat":{"platform":"opencode","chat":"fp:d79cb7f1a8f5"},"count":0,"rows":2}
```

Antigravity CLI:

```text
1-new-chat {"host":"antigravity","chat":"fp:9d7b81fa04f0","count":0,"rows":2,"bad":0,"bytes":1018,"ms":5}
2-after-compact {"host":"antigravity","chat":"fp:9d7b81fa04f0","count":1,"rows":10,"bad":0,"bytes":6206,"ms":6}
3-second-new-chat {"host":"antigravity","chat":"fp:7349e1614f5f","count":0,"rows":2,"bad":0,"bytes":1033,"ms":4}
```

The Antigravity shell reads its own saved chat, but not a folder outside its workspace. Listing the `spike/` folder from a scratch workspace gave:

```text
ls: [path] Operation not permitted
```

## Design Impact

**C2 invalidates "Opens the one chat that the id names" for Codex (§ 1 Live count reader).**

- **What breaks:** a chat that continues in a second file keeps growing there, but its id only finds the first file. The chat with 18 compactions reads as 10 by file name. The telemetry's rule, which keeps the biggest file, reads 6. At 6 there is no warning, and at 10 there is no stop.
- **How often:** 5 of 3,678 local Codex chats, 2 of them with a wrong count. The worst case was a chat that ran for three days, which is the shape of a manager chat. What makes Codex start a new file is not known.
- **What the evidence supports instead:** find every file whose first line carries the chat's id in `session_meta.id`, order them by `history_base.end_ordinal_exclusive`, leave out rows that a later file replaces, and add up the `compacted` rows. This gave 18. Finding the files took about 4 seconds here, because the first line of all 3,684 files is read.
- **The closing telemetry has the same fault.** The design wants one fix to repair both, so the shared part has to be the file lookup as well as the marker test.

**C3 invalidates the second bullet of § The mark, and `--after-compaction` as § 3 uses it.**

- **What breaks:** a repeated check, or a restart without a compaction, adds 1 to a correct count. The gap then stays. The probe reached a warning at 9 real compactions and a stop at 14.
- **What the evidence supports instead:** the review's fix. A readable host count wins, and the added 1 applies only when the host's count is unreadable, or is 0 straight after a compaction.
- **What that fix gives up:** a host count that stops rising is no longer noticed. The probe stayed at 1 through three compactions. So the fix needs Cursor on the notes count by name, and it needs the C2 repair, because a Codex chat read by file name is stuck in the same way.

**Settled claims that also change the text:**

- **C7:** the review's second `CRITICAL` did not occur on the CLI, and its source is about MCP servers. The extra reason and the comparison with the newest `Taken over:` line are not needed for it.
- **C6 and C12:** a fresh manager starts at 0 on the four CLIs that could be run, so the restart needs no reset step and no `/clear`. An old mark is ignored there by itself (`C5`).
- **C12:** on Antigravity the shell cannot open files outside its workspace. bkit has to be reachable from inside the workspace for the command to run there. bkit's own chat lookup (`hostChat`) was not run on Antigravity for that reason; only the id variable and the count were.
- **C1:** a forked OpenCode chat needs a stated rule. Its whole-chat count includes the copied compactions, and the telemetry's does not. The model in the fork works from the copied summary, so counting the whole chat fits the purpose of this limit. This is a judgement, not a probe result.
- **C1:** each OpenCode check copies the whole database first, 7.65 seconds here. The count itself takes 0.18 ms.

## Unsettled

**C11 — Cursor:**

- **Needs:** a person to run `cursor-agent login` with the Cursor CLI, or to allow a key for this use. Then one chat with `/summarize` twice, with `node cursor-count.mjs <label>` after each. The Cursor app needs the same check by hand.
- **Risk:** the count could stay at 0 or 1 while the chat keeps losing detail. Cursor has to use the notes count until this passes.

**Not covered by any claim:** the count was not read from a live shell in the Codex desktop app, the Antigravity App or the IDE. Their saved chats are counted correctly from outside (`C1`, `C2`).

## Verdict Reasoning

`FAIL`, because two claims are `DISPROVEN`: C2 (Codex chats that span several files) and C3 (the mark's added 1). The owner's Q14 decision removes neither. Six claims are `SETTLED` (C1, C4, C5, C6, C7, C12), one is `BLOCKED` (C11, Cursor), and three are not needed (C8, C9, C10).

The approach itself holds. One small read-only command can count a running chat, compare it with the limits and warn once. Both disproven parts have a replacement that the probes ran successfully: the Codex count by recorded id gave 18, and the review's rule kept the count right after a restart. The design needs those two corrections before it is planned.
