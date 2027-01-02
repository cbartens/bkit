# Design Brainstorm & Ideas

Lens: Risk premortem — failure modes, scale, time, handover.

## Approach A — Per-chat run record that degrades to the generic sentence ⭐ Recommended

**Summary.** The engine (`bkit workflows start`, then `bkit workflows input`, which alone knows the input path) writes the workflow, FID, run and the absolute paths of this host's workflow file and the run's input file into the chat's existing state file (`<os tmp>/bkit-rules-advisory-<uid>/<chat id>.json`). Every compaction route builds the three-file message from that record. There are three explicit outcomes: valid run fields give the exact message; a readable file with no run fields gives the rules line only; anything else (file missing, damaged, over 4096 bytes, untrusted dir, a field that fails validation, a named file that no longer exists) gives the rules line plus the Q4 fixed sentence. Decided by `Decision order` step 2 (Q1, assumed: the state file and `hostChat` already exist), with goal **Runs finish unattended** (a local file read works in every hook environment, including Claude's `printf`-only bash path).

**Premortem — 10x scale.**

- What breaks: `readHostHooks` (`.bkit/core/engine/commands/workflow/run-facts.ts:778`) builds a fresh `vm` context and reads every state file in the dir on each `hostChat` call. A adds calls at `start`, `input` and (mitigation 4) every `steps finish`. With 10x parallel workers and 24h of sessions the dir holds hundreds of files, and each call reads all of them.
- Token blast radius: one compaction of a build chat re-reads `.claude/commands/bkit-build.md` (127,710 characters, about 32k tokens) plus `build-input-{RUN}.md`, which embeds the plan, design and audit reports (`workflows.ts:3054-3076`) and so grows with them. Ten compactions in one run is several hundred thousand tokens. On a small-window host the re-read raises the post-compaction floor and can bring the next compaction sooner (thrash).
- Code blast radius: the JS part is inlined into the Codex, Antigravity and OpenCode hooks and the bash part into the Claude and Cursor preflight hooks. One message-builder bug reaches all five hosts at once, and because the hooks fail open it shows up as agents drifting, not as an error.
- Observability: none today; the cost appears only as slower `steps finish` and higher run token totals.
- Recovery: read only the chat's own file when `hostChat` already holds the id; the token cost is accepted by Q2 (whole file).

**Premortem — 6 months later.**

- Undocumented invariant: "every writer keeps the run fields". Today every hook write truncates the file to a fresh body: `rulesCompactAdvice` (`session-rules-advisory.js:158`), `rearmRulesCompactAdvice` (`:177`, which also drops `host`), the pending path and first write in `rulesReadAdviceOnce` (`:209`, `:215`), and `bkit_record_host` (`preflight-rules.sh:39`, which `mv`s `{at, host}` over the file on every `SessionStart`, the compact one included). A fifth write path added later wipes the run silently. Nobody notices because the generic sentence is a valid output.
- Schema drift: the record is written in TS and parsed in JS and in bash regex. An engine change of field order or escaping breaks only the bash reader.
- Magic numbers: the 4096-byte read cap (`session-rules-advisory.js:90`) and the 24h GC by mtime (`:134`). A managed worker that waits on the owner for more than 24h with no hook write loses its record and falls back to the generic sentence.
- Brittle integrations: per-host workflow file paths (`.bkit/core/.bkit/router.md:65-69`) and host read caps (Claude's measured 59,990-character restore, Antigravity `read_file` at 800 lines) change with host releases. Any path the hook derives itself, or any number in the message, goes stale.
- Observability: none; drift reads as "the generic sentence arrived", which is correct-looking.
- Recovery: the tests in mitigation 1 fail on the next build.

**Premortem — on-call at 3am.**

- Page shape: there is no page. The symptom is a worker that, after a compaction, skips a loop-back step or a gate, found later at review or landing.
- Diagnosability: the only record of what the hook sent is the chat log. The temp state file may already be GC'd or overwritten by the next start, and nothing says which of the three outcomes fired or why the record was skipped (`hostChat` found no chat id, dir untrusted, validation failed).
- Recovery path: the manager or owner tells the chat to re-read; the run resumes from its status rows.

**Premortem — author leaves.**

- Load-bearing tribal knowledge: the `renderParts` rule (no `export` / `import` in a part), the bash / JS split per host, Antigravity's deny-once delivery, which hosts re-fire `SessionStart` on compact, and Codex reporting the parent's `session_id` inside a subagent. Most of it is in `.bkit/core/.bkit/providers.md` § Rules-read advisory. The record schema, the keep-fields invariant and the three-outcome rule are written nowhere yet.
- Bus factor: the Antigravity stand-in signal (mitigation 10) depends on undocumented host internals and is the piece most likely to need its author.

**Risk-mitigation guidance (fold in).**

1. One writer of run fields: the engine. Hook writes become read-merge-write that keep unknown keys. The bash part skips its host write when the file already names this host, as the JS part already does (`session-rules-advisory.js:205`). Test each JS and bash write path against a file holding run fields (a parity test in the shape of `readguard-parity.integration.test.ts`).
2. The engine resolves every path: this host's installed workflow file from the same table install and the router use, and the input path from what `workflows input` writes (`workflows.ts:3077`), so `debug-input-{DEBUG_ATTEMPT}.md` is handled by the writer, never the hook. The hook only validates: each path absolute, free of newline, control characters and backticks, the file present, and `.agents/rules.md` under the same root. Any failure takes the fixed-sentence outcome.
3. State the three outcomes in the record's doc comment and in `providers.md`, with one test per outcome per host.
4. Keepalive: `steps finish` already calls `hostChat` (`steps.ts:2335`). Rewrite the record there to refresh its mtime ahead of the 24h GC.
5. Clear on `workflows close` and `workflows fail`; a new `start` in the same chat overwrites. An abandoned run (chat killed, worktree removed) is caught by the existence check in mitigation 2.
6. Diagnosability: `start` and `input` output report `rereadRecord: written` or `skipped` with the reason. The hook stores the last outcome it sent (`lastAdvice: exact|generic|rules`) in the same file. That is one last value, not a counter, so it stays clear of #1301.
7. Message: a constant template with path slots only, no host-specific numbers: "read each to the end; when a read stops before the end, continue from where it stopped". This departs from decision `700-session-start-rules-read-advisory` ("a constant — no interpolation of issue or user content"); the slots hold engine-validated paths only, and the design names the departure.
8. Read guard (Success criterion 4): Antigravity and OpenCode 2.x never reset the read log on a summary (`providers.md` § ReadGuard table). Reset that chat's read log on the same signal that delivers the message, or exempt the three named files for their next reads. Without this, Antigravity refuses the first page of each re-read once (deny-once), which contradicts the message.
9. Cursor (after #1289): if the spike shows `sessionStart` does not re-fire after a compaction, use the OpenCode pattern. `preCompact`, already registered for the read guard, only re-arms (`compactPending`), and the next `preToolUse` delivers the message as `additional_context`. Nothing sent at `preCompact` needs to survive the summary.
10. Antigravity stand-in: check a cheap signal first (a `stat` of the conversation store), and call the engine's `readAntigravityContextSize` (`compaction-advice.ts:164`) only on change. Mark the compaction in the same state file (last seen size) so the message arrives at most once per compaction, delivered by deny-once. Decision `1198-compaction-advice-at-steps-finish-only` rejected a mid-step Antigravity size check for the compaction recommendation (cost, a second parser, temp state). This is a different trigger, but the design must name that row and reuse the one parser.
11. Subagents (Q5): the spike checks whether Claude and Codex compact payloads carry a subagent marker. Where Codex has none, Codex sends the fixed sentence, never the parent's paths, and `providers.md` records the limit.

## Approach B — Stateless conditional sentence (fails when the summary drops the run)

**Summary.** The issue's Smallest fix: add one constant sentence to the existing compact advisory ("if you are running a `/bkit-*` workflow, read its workflow file and the run's input file again too, each to the end"). There is no record, no engine change, and the message stays a constant, in line with decision `700-session-start-rules-read-advisory`. Cursor and Antigravity are wired as in A's mitigations 9-10 or documented as having no route.

**Premortem — 10x scale.**

- What breaks: the hooks stay constant-cost. The agent, though, has to find its files. With 10x features in `docs/plans/*/logs/`, finding them means listing and grepping folders, a search of growing size on every compaction.
- Observability: only token totals.
- Recovery: none built in.

**Premortem — 6 months later.**

- Silent wrong-file failure: the summary keeps the FID but not the run number, and the agent reads `design-input-1.md` instead of `-2`, acting on a stale input. Or it reads `.claude/commands/` on a Codex chat.
- Host summary formats change with host updates, and no test can catch that.
- Observability: none.
- Recovery: a human notices the wrong behaviour.

**Premortem — on-call at 3am.**

- Page shape: as in A, but with no record anywhere of what the agent believed its run was. The diagnosis needs the full chat log and the summary text.
- Recovery: manual re-direction.

**Premortem — author leaves.**

- Lowest bus factor: one sentence in two parts, nothing more to know.
- Fails Q1 (assumed) and draft Success criterion 1, which names exact paths.

**Risk-mitigation guidance (fold in).**

1. Point the sentence at an engine verb that prints the chat's run files (for example `bkit workflows current`). The message stays constant and the engine gives the one right answer. The cost is one extra tool call per compaction, and the answer depends on the agent running the verb.
2. Make `workflows start` print a short run card (workflow, FID, run, input path) so the summary is more likely to keep it. This is weak: summaries are not under bkit's control.
3. A's mitigations 7-11 apply unchanged.

## Approach C — Engine lookup at hook time from the run's own logs (fails when the hook cannot reach the engine)

**Summary.** Nothing about the run goes into the temp state file. On a compaction, each route calls the engine with its chat id (for example `bkit workflows current --chat=<id> --host=<host>`). The engine finds the active run by matching `chatFingerprint(platform, id)` against the `session` rows `recordChat` already appends (`workflows.ts:277-304`), scanning only FIDs that hold a live lock, and prints the message. A timeout, a missing `bkit`, or no match takes Q4's fixed sentence. This keeps one home for the chat-to-run link, and the dedup-write clobbering and the 24h GC loss cannot happen.

**Premortem — 10x scale.**

- What breaks: a node cold start on every compaction on all five hosts. OpenCode's in-process plugin blocks the tool result while a synchronous spawn runs.
- Hotspot: `status.jsonl` is append-only and grows, so each lookup reads more. On the Antigravity stand-in a spawn per tool call is unaffordable, so the cheap gate from A's mitigation 10 is still required.
- Observability: hook latency shows only as slower turns.
- Recovery: cap the time and fall back.

**Premortem — 6 months later.**

- Dependence on `session` rows: `recordChat` writes one only when `hostChat` finds the chat. Decision row at related-decisions line 16865 found 55 of 138 runs with no `session` row on older code. A lock-layout or status-row change breaks the lookup, but only in one TS function that has tests.
- Brittle integration: how each hook finds `bkit` (bash, CJS, OpenCode ESM) differs per host, and cloud sessions may lack `node_modules`.

**Premortem — on-call at 3am.**

- Best diagnosability of the three: running the same verb by hand gives the answer the hook gave, and `status.jsonl` stays in the repo after the fact.
- Failure surface: a hook timeout appears as a host hook error in the chat.

**Premortem — author leaves.**

- One TS lookup function holds the logic, and hooks only spawn and print. The spawn plumbing per host is the new tribal knowledge.

**Risk-mitigation guidance (fold in).**

1. A hard time cap per spawn, falling back to the fixed sentence.
2. Resolve `bkit` the way the Cursor Jira session guard already does (`node_modules/.bin/bkit`).
3. Read only FIDs that hold a live lock, never every log folder.
4. Reuse `chatFingerprint` from `shared/chats.ts`; never store raw chat ids in the repo.
5. A's mitigations 7-11 apply unchanged.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| Recommend A: the engine writes a per-chat run record into the existing state file, and the hook builds the message from it | B (constant sentence only); C (engine lookup at hook time) | Step 2: Q1 (assumed) stands, and no step 3 or 4 source overturns it. Step 5 does not decide, because C beats A on maintainability and A beats C on speed and on running where no `bkit` is reachable. Step 6, goal **Runs finish unattended**: A gives exact paths in every hook environment. C is the strongest rival and is named for the human because it keeps one home per fact. |
| Three explicit outcomes: exact message, rules only, rules plus the fixed sentence | Two outcomes, where a missing file reads as "no run" | Step 1: an unreadable or missing record is no proof that no run exists (Q4). A readable file with no run fields is that proof. |
| Every hook write keeps unknown keys; the bash part skips its host write when the file already names the host | A separate run file next to the state file | Step 1: the draft's edge case requires the run fields to survive the dedup writes. A sibling file would be new storage, against Q3's "no new storage" wording, and needs the human's yes. |
| The engine resolves the workflow and input paths; the hook only validates them | The hook derives the paths from workflow, FID and run | Step 6, goal **Engine over agents** (and **One home per fact**): the host path table and the debug input name live in the engine already. |
| The message uses path slots only, with no host read-cap numbers | Per-host page sizes in the text | Step 6, goal **Quality code out**: the numbers drift with host releases. The departure from `700-session-start-rules-read-advisory` (constant text) is named for the human. |
| Keepalive refresh at `steps finish` | A longer GC TTL | Step 5: no new constant, and it reuses the `hostChat` call already at `steps.ts:2335`. |
| Read-guard reset (or exemption) on the same signal on Antigravity and OpenCode 2.x | Accept deny-once on re-reads | Step 1: Success criterion 4 would otherwise fail on Antigravity. |
| Cursor: `preCompact` re-arm plus `preToolUse` delivery when `sessionStart` does not re-fire | Record "no route" straight away | Step 6, goal **Build on the host**: the existing OpenCode re-arm pattern fits Cursor's registered events. The live spike after #1289 decides. |
| Antigravity: a `stat`-gated stand-in that reuses `readAntigravityContextSize` | A new parser; "no route" without a live check | Step 2: Q3 (assumed) asks for a stand-in where a live check proves it. Decision `1198-compaction-advice-at-steps-finish-only` warns against a second parser, so the one parser is reused. Both are named. |
| Codex with no subagent marker sends the fixed sentence | Name the parent's paths | Step 1: Q5 forbids telling a subagent its parent's run. |

## Cross-Approach Risks

- **#1289 blocks the Cursor part.** No Cursor route can be verified until Cursor runs bkit's hooks at all. Whether Cursor sets `CURSOR_CONVERSATION_ID` in agent shells (`run-facts.ts:703`) is also unverified, and A and C both need it.
- **Subagent identity.** Codex reports the parent's `session_id` inside a subagent (`providers.md` § Rules-read advisory, Dedup scope). Whether Claude's compact `SessionStart` in a subagent carries an `agent_id` is unchecked. Antigravity App `swarm` workers run no workspace-plugin hook at all (`providers.md:1157`).
- **Read guard contradicts the message** on Antigravity and OpenCode 2.x, which never reset on a summary. `providers.md` § ReadGuard says OpenCode 2.0 plugins get no event subscription, while `bkit-rules.js` subscribes to `session.compaction.ended` on 2.6.5. That row may be stale.
- **Token cost and compaction thrash.** Whole-file re-reads (Q2) of a 127,710-character workflow plus an input that embeds plan, design and audits, after every compaction. Counting compactions is #1301 and out of scope, but the design should state the cost per compaction.
- **Paging per host.** Codex has no read tool, and its shell output cap is not recorded in the repo. Claude's Read tool caps a single read. The message must make "continue to the end" work on each host's read path, verified live.
- **`/bkit-auto` outer workflow.** `bkit-auto.md` runs no `workflows start` of its own. When the inner run closes, the record clears, and a compaction between phases loses auto's own loop steps. Open: whether the record should also name the outer workflow.
- **Resume detection (Q6)** must be checked live per host. Claude and Codex resumes report `source: "resume"`, and whether any host loads a summary on resume is unverified.
- **Sensitive files (Q7).** The edits to `.bkit/core/hooks/session-rules-advisory.js`, `.bkit/core/hooks/preflight-rules.sh`, the read guard hooks and each host's rules and preflight drivers are protected edits to list one by one for the owner at plan time.
- **Interpolated paths in model context.** The FID is a slug of the issue title. The hook must accept only the FID and path shapes the engine already validates, and must never echo free text.
- **Live proof (Success criteria).** Every route needs a live host run, not only unit tests on a sample payload. Decision `947-post-compaction-reminder-across-supported-hooks` skipped live checks for the rules-only reminder, so the Cursor and Antigravity lines in `providers.md` were never verified live.
