diff --git a/.bkit/core/.bkit/jsonl.md b/.bkit/core/.bkit/jsonl.md
index 0ec4d5c8b..ac138a998 100644
--- a/.bkit/core/.bkit/jsonl.md
+++ b/.bkit/core/.bkit/jsonl.md
@@ -151,14 +151,14 @@ These blocks have the same name and the same shape on `outcome` and `run`:

<!-- prettier-ignore -->
 | Kind | Fields (beyond the top section) |
 | --- | --- |
 | `counter` | `summary`, `run:{parentSha}`, `counter:{name, value:number, source:"model-self-report"\|"shell-bus"}`. |
-| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"\|"failed"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing; `failed` = run terminated by `bkit workflows fail`), `cause?:"max-attempts"\|"rebase-conflict"\|"deferred-blocked"\|"ci-failed"\|"lock-failed"\|"summary-failed"\|"step-error"`, required when and only when `ending` is `"failed"`, `failedStep?:string` (failing step name), present only when `ending` is `"failed"`, `testsLock?:{slots:number\|null, heldMinutes, waitMinutes, giveUps}`, `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `compactions?:number` and `compactionRulesRereads?:number` (non-negative integers, `compactionRulesRereads <= compactions`), `context?:{host:"claude-code"\|"antigravity"\|"opencode", byAgent:{<agent type>:{peak, runs}}, compactions?:number, compactionRulesRereads?:number, windowCrossedAdvised?:number, windowCrossedUnadvised?:number, sizeUnreadable?:number}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0 and OpenCode, `byAgent.orchestrator` holds `runs` = conversations with a model call in the run and `peak` = largest input + cache read tokens of one model call, read from Antigravity's `conversations/<conversationId>.db` or `brain/<conversationId>/.system_generated/logs/transcript.jsonl` (`PLANNER_RESPONSE` calls) under `~/.gemini/antigravity`, `~/.gemini/antigravity-cli`, `~/.gemini/antigravity-ide` and `ANTIGRAVITY_APP_DATA_DIR`, or from OpenCode's `opencode.db` `session_message` rows, across the closing conversation and every conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; on `recommend-once` hosts (`antigravity` without `AGY_CLI_AUTO_COMPACT_OVERRIDE`, `opencode`), `windowCrossedAdvised`, `windowCrossedUnadvised` and `sizeUnreadable` are non-negative integer per-chat-fingerprint counts for the run, and an unreadable-only run still emits `context` with `byAgent: {}`; absent on Cursor (local Cursor files hold no per-call token counts), on other unmeasured hosts or with no data; `bkit stats` judges peaks against 160,000 tokens and ignores empty `byAgent` runs in agent peak counts), `models?:[{role:"main"\|"subagent", host, model, effort, agent, source:"read"\|"matched"\|"configured"}]` (one `main` entry per chat of the run, with the model and effort of most of its model calls in the run, a tie to the later call, and one `subagent` entry per subagent chat with a model call in the run, with its agent; `read` = a chat the run's `session` status rows or the closing chat name, `matched` = a chat in the run's repo that starts the run's workflow for the run's issue at a time inside the run, searched on the hosts the run's `session` status rows or the closing chat name, or on Claude Code and Codex only when they name none, `configured` = an agent call in a main chat whose subagent chat was not read, from the agent file bkit installed for that host; `host` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`, from the chat, else from a `session` status row naming a host whose chat was not read; a `session` row with `platform` `unknown` gives no entry; `model`, `effort` and `agent` are `null` when the host's files do not hold them; `agent` is letters, digits and `._:-` of 1-128 characters, and `model` and `effort` are printable ASCII of 1-128 characters: the close writes any other value as `null`, and `validate` refuses a row that holds one; a `configured` entry names its `agent` only when bkit's agent file for it was found; `bkit stats` shows each run's first `main` entry), `unsticks?:{episodes, rows, list:[{episode, commits, effortBefore, effortAfter, modelBefore, modelAfter}]}` (optional manager unstick summary built from active-run `directed-fix` rows with `by: manager`, omitted when zero episodes occurred; `episodes` equals `list.length`, `rows` equals the sum of `commits`, each `commits` is a positive integer, and each string field is printable ASCII of 1-128 characters), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
+| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"\|"failed"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing; `failed` = run terminated by `bkit workflows fail`), `cause?:"max-attempts"\|"rebase-conflict"\|"deferred-blocked"\|"ci-failed"\|"lock-failed"\|"summary-failed"\|"step-error"`, required when and only when `ending` is `"failed"`, `failedStep?:string` (failing step name), present only when `ending` is `"failed"`, `testsLock?:{slots:number\|null, heldMinutes, waitMinutes, giveUps}`, `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `compactions?:number` and `compactionRulesRereads?:number` (non-negative integers, `compactionRulesRereads <= compactions`), `context?:{host:"claude-code"\|"codex"\|"antigravity"\|"opencode", byAgent:{<agent type>:{peak, runs}}, compactions?:number, compactionRulesRereads?:number, windowCrossedAdvised?:number, windowCrossedUnadvised?:number, sizeUnreadable?:number}` (all four token-reporting hosts (Claude Code, Codex, Antigravity 2.0, OpenCode) record `byAgent.orchestrator` plus one entry per subagent type; `runs` = chats of that type with a model call in the run, `peak` = largest context of one model call in the run; a subagent name outside `MODEL_ENTRY_AGENT` or missing is filed under `unknown`; on Claude Code the orchestrator is read from the main transcript of the closing chat and of every chat the run's `session` status rows name, as input + cache write + cache read, and each subagent from its transcript; on Codex, Antigravity 2.0 and OpenCode, the orchestrator is each chat the run names (else the entry's root) and every other linked member is a subagent, except that a root the run does not name is left out when one of its members is named, with `peak` = largest input + cache read tokens of one model call (Codex: `last_token_usage.input_tokens`) read from Codex rollouts under `$CODEX_HOME/sessions` and `archived_sessions`, Antigravity's `conversations/<conversationId>.db` or `brain/<conversationId>/.system_generated/logs/transcript.jsonl` (`PLANNER_RESPONSE` calls) under `~/.gemini/antigravity`, `~/.gemini/antigravity-cli`, `~/.gemini/antigravity-ide` and `ANTIGRAVITY_APP_DATA_DIR`, or from OpenCode's `opencode.db` `session_message` rows, across the closing conversation and every conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; on `recommend-once` hosts (`antigravity` without `AGY_CLI_AUTO_COMPACT_OVERRIDE`, `opencode`), `windowCrossedAdvised`, `windowCrossedUnadvised` and `sizeUnreadable` are non-negative integer per-chat-fingerprint counts for the run, and an unreadable-only run still emits `context` with `byAgent: {}`; absent on Cursor (local Cursor files hold no per-call token counts), on other unmeasured hosts or with no data; `bkit stats` judges peaks against 160,000 tokens and ignores empty `byAgent` runs in agent peak counts), `models?:[{role:"main"\|"subagent", host, model, effort, agent, source:"read"\|"matched"\|"configured"}]` (one `main` entry per chat of the run, with the model and effort of most of its model calls in the run, a tie to the later call, and one `subagent` entry per subagent chat with a model call in the run, with its agent; `read` = a chat the run's `session` status rows or the closing chat name, `matched` = a chat in the run's repo that starts the run's workflow for the run's issue at a time inside the run, searched on the hosts the run's `session` status rows or the closing chat name, or on Claude Code and Codex only when they name none, `configured` = an agent call in a main chat whose subagent chat was not read, from the agent file bkit installed for that host; `host` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`, from the chat, else from a `session` status row naming a host whose chat was not read; a `session` row with `platform` `unknown` gives no entry; `model`, `effort` and `agent` are `null` when the host's files do not hold them; `agent` is letters, digits and `._:-` of 1-128 characters, and `model` and `effort` are printable ASCII of 1-128 characters: the close writes any other value as `null`, and `validate` refuses a row that holds one; a `configured` entry names its `agent` only when bkit's agent file for it was found; `bkit stats` shows each run's first `main` entry), `unsticks?:{episodes, rows, list:[{episode, commits, effortBefore, effortAfter, modelBefore, modelAfter}]}` (optional manager unstick summary built from active-run `directed-fix` rows with `by: manager`, omitted when zero episodes occurred; `episodes` equals `list.length`, `rows` equals the sum of `commits`, each `commits` is a positive integer, and each string field is printable ASCII of 1-128 characters), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
 | `compliance` | `summary`, `run:{parentSha}`, `rule:{id, verdict:"pass"\|"fail"\|"n/a", evidence?}` (`evidence` on fail rows). |
 | `friction` | `key`, `category` (§ Categories), `scope:"bkit-repo"\|"consumer"\|"universal"`, `severity`, `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append; see § Updating a Row), `confidence?:number`, `lastConfirmed?:number`, `recurrenceCount?:number`. |
 | `deferral` | `key`, `type:"issue"\|"feature"`, `category` (§ Categories), `severity`, `reason` (§ Deferral Reason), `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"?` (default `OPEN` on append). |
 | `failure` | `key`, `category?` (§ Categories; `"testing"` = flaky / intermittent test), `summary`, `severity`, `description`, `rootCause?`, `remediation?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append). |
 | `knowledge` | `key`, `summary`, `description?`, `rootCause?`, `remediation?`, `status:"ACTIVE"\|"SUPERSEDED"?`. |
 | `decision` | `key`, `summary`, `description?`, `rationale?`, `alternatives?`, `status:"ACTIVE"\|"SUPERSEDED"?`, `decided?:{by, step?, goal?}` (`by` `owner` or `agent`, filled by the engine from the writer; `step` the `Decision order` step; `goal` the deciding goal at step 6). |
-| `chat` | `key` (`<platform>:<session id>`), `summary`; `bkit` adds `versionSource:"repo-history"\|"prompt"\|"none"` (`prompt` = an expanded workflow command's managed marker), `via` (`command` / `subagent`; empty = no bkit; `command` only when the chat ran a `/bkit-*` command itself), `workflows`, `prompts` (bkit prompt families, audit and utility included), `cli:{total, byVerb}`; `session:{platform, id, hostVersion?, entrypoint?, prompts}` (`platform` `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`; `prompts` = messages the human typed); `time:{start, end, totalMinutes, activeMinutes, spans, lastActivity}` (`ts` = `end`; `spans` = `[[startMs,endMs]]`, chat + subagents, split at gaps over 5 min; `activeMinutes` = their sum; `lastActivity` = last write to the chat's files); `issue:{id, all, mentioned, source:"command"\|"summary"\|"mention"\|"none"}` (fingerprints; named only in the host's summary of an earlier chat → `summary`); `run:{parentShas}` (printed by `bkit workflows close` — exact join to `run.parentSha`); `effort` (turns per level); `usage:{total:{turns, tokens, context:{start,peak}, compactions, compactionRulesRereads?}, main:{turns, tokens, context:{peak}, compactions, compactionRulesRereads?, mix}, byModel:{<model>:{turns, tokens}}, byRun:{<run key>:{main:{turns, tokens}, agents:{turns, tokens}}}\|null}` (`tokens` = `{input, cacheWrite, cacheRead, output, outputEst, read}`, `read` = the three sent types; `compactionRulesRereads` = compactions followed by a `.agents/rules.md` read before the next compaction, `<= compactions` and summed across `main` and `agents.byAgent[*].usage`; `mix` = calls by kind `{read, edit, grep, shellRead, shellList, tests, serena}`; `byRun` = the chat's model calls per run it worked on — a run's `session` rows name the chat, or same repo, the run's issue in `issue.all` and overlapping time — each call to the run whose first-to-last status row window holds its time, the later-started run when two do; `{}` = no run, `null` = a call has no time, e.g. Antigravity, Cursor); `agents:{total:{n, errors}, byAgent:{<agent type>:{n, errors, instances:[{turns, contextPeak, contextAt10}], usage, mix, planReads:{full, partial}}}}` (`contextAt10` = context read by the instance's 10th model call, `null` under 10; `planReads` = reads of a `docs/plans/<YYYYMM>/<FID>-plan(-N).md` file, `partial` = a line range or `sed` / `head` / `tail`); `tools:{total:{calls, errors}, byTool:{<tool>:{calls, errors, byCategory?}}, filesRead}`; `scan:{files, bytes, settled, tokensRecorded}` (`settled` = unchanged for the settle window, `false` = open: counted and marked, not in medians; `tokensRecorded` false = host records none, e.g. Cursor). New same-`key` row when `scan.bytes` or `scan.settled` changes, or the stored row has no `usage.byRun`. `schema: 2` chat rows hold `ctx` / `ctxPeak`; readers rename them to `context` / `contextPeak`. `repo` and issues are fingerprints: `fp:` + 12 hex of sha256(`owner/repo` / `owner/repo#N`); no paths, branch names or prompt text. Field reference: the script's header. |
+| `chat` | `key` (`<platform>:<session id>`), `summary`; `bkit` adds `versionSource:"repo-history"\|"prompt"\|"none"` (`prompt` = an expanded workflow command's managed marker), `via` (`command` / `subagent`; empty = no bkit; `command` only when the chat ran a `/bkit-*` command itself), `workflows`, `prompts` (bkit prompt families, audit and utility included), `cli:{total, byVerb}`; `session:{platform, id, hostVersion?, entrypoint?, prompts}` (`platform` `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`; `prompts` = messages the human typed); `time:{start, end, totalMinutes, activeMinutes, spans, lastActivity}` (`ts` = `end`; `spans` = `[[startMs,endMs]]`, chat + subagents, split at gaps over 5 min; `activeMinutes` = their sum; `lastActivity` = last write to the chat's files); `issue:{id, all, mentioned, source:"command"\|"summary"\|"mention"\|"none"}` (fingerprints; named only in the host's summary of an earlier chat → `summary`); `run:{parentShas}` (printed by `bkit workflows close` — exact join to `run.parentSha`); `effort` (turns per level); `usage:{total:{turns, tokens, context:{start,peak}, compactions, compactionRulesRereads?}, main:{turns, tokens, context:{peak}, compactions, compactionRulesRereads?, mix}, byModel:{<model>:{turns, tokens}}, byRun:{<run key>:{main:{turns, tokens}, agents:{turns, tokens}}}\|null}` (`tokens` = `{input, cacheWrite, cacheRead, output, outputEst, read}`, `read` = the three sent types; `compactionRulesRereads` = compactions followed by a `.agents/rules.md` read before the next compaction, `<= compactions` and summed across `main` and `agents.byAgent[*].usage`; `mix` = calls by kind `{read, edit, grep, shellRead, shellList, tests, serena}`; `byRun` = the chat's model calls per run it worked on — a run's `session` rows name the chat, or same repo, the run's issue in `issue.all` and overlapping time — each call to the run whose first-to-last status row window holds its time, the later-started run when two do; `{}` = no run, `null` = a call has no time, e.g. Cursor, or an Antigravity call naming no step with a time); `agents:{total:{n, errors}, byAgent:{<agent type>:{n, errors, instances:[{turns, contextPeak, contextAt10}], usage, mix, planReads:{full, partial}}}}` (`contextAt10` = context read by the instance's 10th model call, `null` under 10; `planReads` = reads of a `docs/plans/<YYYYMM>/<FID>-plan(-N).md` file, `partial` = a line range or `sed` / `head` / `tail`); `tools:{total:{calls, errors}, byTool:{<tool>:{calls, errors, byCategory?}}, filesRead}`; `scan:{files, bytes, settled, tokensRecorded}` (`settled` = unchanged for the settle window, `false` = open: counted and marked, not in medians; `tokensRecorded` false = host records none, e.g. Cursor). New same-`key` row when `scan.bytes` or `scan.settled` changes, or the stored row has no `usage.byRun`. `schema: 2` chat rows hold `ctx` / `ctxPeak`; readers rename them to `context` / `contextPeak`. `repo` and issues are fingerprints: `fp:` + 12 hex of sha256(`owner/repo` / `owner/repo#N`); no paths, branch names or prompt text. Field reference: the script's header. |
 | `run` | `key` (`<fid>:<workflow>:<start>`), `summary`; `run:{fid, issue, n, parentSha, parentShas}` (`fid` = fingerprint of `owner/repo:<FID>`; `issue` = fingerprint of the FID's leading number, else `null`; `n` = nth run of that workflow in the log; `parentSha` = its last `workflow-done` row's, else its last close step's, else `null` — exact join to the run's `outcome` / `counter` / `compliance`; `parentShas` = every commit its status rows name); `time:{start, end, totalMinutes, activeMinutes, activeFrom:{chats,bytes}, lastActivity}` (first / last status row; `activeMinutes` = run time inside the spans of counted chats naming its issue by command or summary, `null` = none yet; `lastActivity` = log's last row, after-end rows included); `ending:"done"\|"close-failed"\|"failed"\|"decision-pause"\|"stopped"\|"held"` (last end row; `held` = the last `workflow-done` row says `ending: held`; `close-failed` = after `workflow-done` only the close failed: last close's CI dispatch `unresolved`, or a `workflow-failed` row with no close after it; no end row → `decision-pause` while a `build-decision-*.md`'s computed `Status` is `OPEN`, read from the decision file's `decision-counts` and `decision-answer` rows, else `stopped`); `ci`, `steps` (with `activeMinutes`), `lines` (build, debug), `plan` (a feature's last plan run), `build` (build) — § Shared Blocks; `owner:{waitBeforeMinutes, total:{stops, minutes}, stops:[{minutes, open, reason}]}` (owner waits from `owner-pause` → next `owner-answer` status rows, pauses before an answer joined into one stop; `open` = no answer yet, `minutes: null`; `reason` `decision` / `grill` / `draft`; `waitBeforeMinutes` = the same log's previous run's last row to this run's first, `null` for the first); `usage:{total, main, agents}\|null` (each `{turns, tokens}`; sum of the matched chats' `usage.byRun[key]`; `null` = no chat matched, or one has no `byRun`); `scan:{rows, afterEnd, settled}` (`afterEnd` = rows after the end row, e.g. a hand rewind, or the `engine-call` / `completeness` rows the engine journals after a terminator, which add to `afterEnd` and `scan.rows` with no rewind; `settled` = last row older than the settle window). `ts` = scan time. New same-`key` row when `scan.rows`, `time.activeFrom`, `scan.settled`, `usage` or `owner` changes. No limits applied; no FID text, paths or branch names. |
 | `feature` | `key` (the FID), `category` (§ Categories), `summary`, `description`, `status:"DESIGNED"\|"PLANNED"\|"BUILT"\|"DEBUGGED"\|"SHIPPED"\|"ABANDONED"` (required — no severity; see `docs/roadmap.md`), `shippedAt:number?` (§ Ship Date). |
 
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 8e365da7c..7f6298f93 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -95,7 +95,7 @@ network.enabled = true
 | Install layout | the whole host is a workspace plugin at `.agents/plugins/bkit/` (`plugin.json` + `skills/` + `agents/` + `hooks.json` + `hooks/`) — Antigravity's own packaging surface, activated per project. `.agents/` root stays the dedicated Codex install. Optional `"$schema"` in `plugin.json` and `"statusMessage"` on hook entries in `hooks.json` are ignored by Antigravity and kept harmlessly. |
 | Workflows = skills at `.agents/plugins/bkit/skills/bkit-<workflow>/SKILL.md` | Antigravity auto-discovers a workspace plugin's `skills/`, and each plugin skill appends `(Antigravity)` to its description. Codex's workflow skills stay at `.agents/skills/bkit-*/` with `(Codex)` descriptions and a top-of-file redirect banner pointing Antigravity sessions to `.agents/plugins/bkit/skills/`; with both hosts installed Antigravity's selector lists both sets (accepted; `antigravity-codex-skill-overlap` advisory names which to pick). |
 | Prompt files + native `invoke_subagent` / `swarm` | prompts at `.agents/plugins/bkit/agents/*.md` — frontmatter `name`/`description`, model pin from § Models `Google` column (defaulting all 40 roles to `gemini-4-neon`, with `gemini-4-carbon` and `gemini-4-hydrogen` available via `google` overrides), `effort` from § Effort `Antigravity` column (clamped to each model's top rung), `tools:` respelled to Antigravity tool names. Antigravity custom-agent frontmatter accepts only model tiers (`inherit\|flash_lite\|flash\|pro`), rejects specific model IDs (`gemini-4-*`), and defaults to read-only when `tools:` is omitted; furthermore `Model: "pro"` resolves to `gemini-4-hydrogen-tiered-xhigh` (a downgrade from Carbon and Neon). `agy agents` therefore prints empty, while `.agents/plugins/bkit/agents/*.md` remain read-by-path role prompts. Workflow skills use one effective-pin delegation rule across fresh dispatches, retries and re-asks: resolve `model:` and `effort:` from `.agents/plugins/bkit/agents/<name>.md` with any explicit dispatch pin taking precedence; spawn privately via `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`) only when the session matches both model and effort; otherwise spawn via the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`, repeating `<model>-<effort>` in the brief, then `kill` once reported), and if `swarm` is unavailable report which `<model>-<effort>` could not be started and leave the role pending instead of silently falling back. Each spawned subagent reads and follows its `.agents/plugins/bkit/agents/<name>.md` prompt file in a fresh conversation with no parent history, its own `conversationId`, and the active IDE or App 2.0 tool set plus MCP servers. `run_command` starts every call in a fresh shell (no persistent `cd`), so workflow skills rewrite the persistent-cwd note and instruct worktree commands to prefix `cd "{WORKTREE_PATH}" && ...`. |
-| Session + context telemetry | Antigravity 2.0 exports `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` (fallback `~/.gemini/antigravity`) to `run_command` subprocesses. `bkit workflows start` records the conversation's `antigravity` `session` fingerprint in `status.jsonl`, and `bkit workflows close` reads `PLANNER_RESPONSE` entries (`input_tokens + cache_read_tokens`, `created_at` in the run window) from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` (plus any Antigravity conversation named in the run's `session` rows) into `outcome.context` (`host: "antigravity"`, `byAgent.orchestrator`). Child subagent conversations live in separate top-level `brain/<id>` folders and are not rolled up at close. |
+| Session + context telemetry | Antigravity 2.0 exports `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` (fallback `~/.gemini/antigravity`) to `run_command` subprocesses. `bkit workflows start` records the conversation's `antigravity` `session` fingerprint in `status.jsonl`, and `bkit workflows close` reads `PLANNER_RESPONSE` entries (`input_tokens + cache_read_tokens`, `created_at` in the run window) from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` (plus any Antigravity conversation named in the run's `session` rows) into `outcome.context` (`host: "antigravity"`, `byAgent.orchestrator`). Subagent conversations linked to a chat by its spawner field in the `.db` roll up under that chat and are recorded per agent type in `byAgent`; a conversation known only by its transcript has no spawner link, stays its own entry and is not rolled up. |
 
 > **Antigravity tool names differ from Claude's (and across IDE/CLI vs App 2.0).** Prompt frontmatter (`applyAntigravityPrompt` / `antigravityToolsBlock` in `.bkit/core/engine/render/hosts.ts`) maps `Read`→`view_file`, `Write`→`write_to_file`, `Edit`→`replace_file_content`, `Bash`→`run_command`, `Grep`→`grep_search`, `Glob`→`list_dir`, `WebSearch`→`search_web`, `WebFetch`→`read_url`, and keeps `mcp__<server>__<tool>` unchanged. Antigravity App 2.0 names file tools `read_file` (`Path`, `StartLine`, `EndLine`, `ByteOffset`), `write_file` (`Path`) and `edit_file` (`Path`), while Antigravity IDE/CLI uses `view_file` (`AbsolutePath`), `write_to_file` (`TargetFile`), `replace_file_content` (`TargetFile`) and `multi_replace_file_content` (`TargetFile`); both use `run_command` (`CommandLine`).
 >
@@ -718,7 +718,7 @@ At `bkit steps finish`, bkit resolves the calling host surface (`hostChat` platf
 | Antigravity IDE (pre-2.0) | `recommend-once` | `antigravity:false` | `transcript.jsonl` tail (`PLANNER_RESPONSE` `input_tokens + cache_read_tokens`) | `/compact` | Pre-2.0 builds are unverified. bkit records `sizeUnreadable` when no readable transcript exists. |
 | Antigravity subagents and swarm workers | `limitation` | `unknown:false` | Excluded | none | Workers never run step verbs, and only a human can run `/compact`. |
 | OpenCode | `recommend-once` | `opencode:false` | `opencode.db` `session_message` (`tokens.input + tokens.cache.read`) | `/compact` or `/summarize` | Live reads reflect the latest completed assistant turn, which is one call behind during a tool call. |
-| Cursor (CLI and IDE) | `limitation` | `cursor:false` | No local token count | `/summarize` | Local Cursor files hold no token counts, and `stop` hook follow-ups reach the model as plain text. Cursor IDE is unverified. |
+| Cursor (CLI and IDE) | `limitation` | `cursor:false` | No local token count | `/summarize` | Local Cursor files hold no token counts, and `stop` hook follow-ups reach the model as plain text. Cursor IDE is unverified. `bkit workflows close` writes no `outcome.context`. |
 | Unknown or undetected host | `limitation` | `unknown:false` | None | none | Unidentified host surfaces emit no recommendation and fail open. |
 
 **Nested shell inheritance:** When another host runs inside a Claude Code shell, `hostChat` drops the inherited `CLAUDE_CODE_SESSION_ID` only if a recognised inner host process sits above `claude` in process ancestry. Otherwise it classifies the run as `claude-code` (`native`) and skips advice.
diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index c26fd1e88..959884b35 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -865,11 +865,15 @@ describe("agentContextBlock", () => {
   const claudeDir = (
     agents: Array<{ name: string; type?: string; lines: string[] }>,
     proj = "-tmp-repo",
+    mainLines: string[] = [],
   ) => {
     const dir = tmp();
     const sub = path.join(dir, "projects", proj, SID, "subagents");
     fs.mkdirSync(sub, { recursive: true });
-    fs.writeFileSync(path.join(dir, "projects", proj, `${SID}.jsonl`), "");
+    fs.writeFileSync(
+      path.join(dir, "projects", proj, `${SID}.jsonl`),
+      mainLines.length === 0 ? "" : mainLines.join("\n") + "\n",
+    );
     for (const a of agents) {
       fs.writeFileSync(path.join(sub, `${a.name}.jsonl`), a.lines.join("\n") + "\n");
       if (a.type !== undefined)
@@ -1427,6 +1431,8 @@ describe("agentContextBlock", () => {
     sessions: Array<{
       id: string;
       parentId?: string | null;
+      /** The session's agent name; `build` when omitted, no name at all for `null`. */
+      agent?: string | null;
       messages: Array<{
         id: string;
         seq: number;
@@ -1445,11 +1451,18 @@ describe("agentContextBlock", () => {
       create table session_message (id text primary key, session_id text, type text, seq integer, time_created integer,
       time_updated integer, data text)`);
     const insSession = db.prepare(
-      "insert into session_v2 values (?, 'p', ?, '/tmp/repo', 't', '2.1.2', 'build', ?, ?, ?, 'succeeded')",
+      "insert into session_v2 values (?, 'p', ?, '/tmp/repo', 't', '2.1.2', ?, ?, ?, ?, 'succeeded')",
     );
     const insMsg = db.prepare("insert into session_message values (?, ?, 'assistant', ?, ?, ?, ?)");
     for (const s of sessions) {
-      insSession.run(s.id, s.parentId ?? null, T0, T0 + 10_000, T0 + 10_000);
+      insSession.run(
+        s.id,
+        s.parentId ?? null,
+        s.agent === undefined ? "build" : s.agent,
+        T0,
+        T0 + 10_000,
+        T0 + 10_000,
+      );
       for (const m of s.messages) {
         insMsg.run(
           m.id,
@@ -2038,6 +2051,668 @@ describe("agentContextBlock", () => {
       sizeUnreadable: 0,
     });
   });
+
+  /** An OpenCode message at `time` whose context is `input + cacheRead`. */
+  const ocMsg = (id: string, time: number, input: number, cacheRead: number) => ({
+    id,
+    seq: Number(id.replace(/\D/g, "") || 1),
+    time,
+    input,
+    cacheRead,
+  });
+  const AFTER_RUN = T0 + 120_000;
+
+  /**
+   * One Antigravity conversation `<appDataDir>/conversations/<id>.db`, its model calls written with
+   * field 2 packed, as current builds do. A call with `ms: null` names a step the database does
+   * not hold, so the call has no time. `agent` and `spawner` make it a subagent of `spawner`.
+   */
+  const agyChatDb = (
+    appDataDir: string,
+    id: string,
+    o: {
+      spawner?: string;
+      agent?: string;
+      calls: Array<{ ms: number | null; input: number; cacheRead: number }>;
+    },
+  ) => {
+    const file = path.join(appDataDir, "conversations", `${id}.db`);
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    const db = new DatabaseSync(file);
+    db.exec(`create table steps (idx integer primary key, step_type integer, status integer, metadata blob, step_payload blob);
+      create table gen_metadata (idx integer primary key, data blob, size integer);
+      create table trajectory_metadata_blob (id text primary key, data blob)`);
+    db.prepare("insert into trajectory_metadata_blob values ('main', ?)").run(
+      pbEncode([2, pbTimestamp(T0 + 500)], [6, id]),
+    );
+    const step = db.prepare("insert into steps values (?, ?, 3, ?, ?)");
+    step.run(0, 14, pbEncode([1, pbTimestamp(T0 + 600)]), pbEncode([19, pbEncode([2, "go"])]));
+    const brief =
+      o.spawner === undefined
+        ? pbEncode([19, pbEncode([2, "hi"])])
+        : pbEncode([
+            114,
+            pbEncode([
+              4,
+              pbEncode(
+                [3, o.spawner],
+                [
+                  4,
+                  o.agent === undefined
+                    ? "Summarise the diff."
+                    : `Read and follow .agents/plugins/bkit/agents/${o.agent}.md.`,
+                ],
+              ),
+            ]),
+          ]);
+    step.run(1, o.spawner === undefined ? 14 : 101, pbEncode([1, pbTimestamp(T0 + 700)]), brief);
+    const gen = db.prepare("insert into gen_metadata values (?, ?, 0)");
+    o.calls.forEach((c, i) => {
+      const idx = 2 + i;
+      if (c.ms !== null)
+        step.run(idx, 15, pbEncode([1, pbTimestamp(c.ms)]), pbEncode([20, pbEncode([3, "done"])]));
+      gen.run(
+        i,
+        pbEncode(
+          [
+            1,
+            pbEncode(
+              [19, "gemini-3.5-flash"],
+              [4, pbEncode([2, c.input], [3, 10], [5, c.cacheRead])],
+            ),
+          ],
+          [2, Buffer.from([idx, idx])],
+        ),
+      );
+    });
+    db.close();
+  };
+
+  it("agentContextBlock records OpenCode subagent peaks by agent type beside the orchestrator across the run's named chats", () => {
+    const dbPath = opencodeDbFile([
+      {
+        id: "ses_main",
+        messages: [ocMsg("m1", T0 + 1000, 200_000, 120_000), ocMsg("m2", T0 + 2000, 10, 10)],
+      },
+      {
+        id: "ses_sub_a",
+        parentId: "ses_main",
+        agent: "explore",
+        // The call after the run's end is left out; the call inside it counts.
+        messages: [ocMsg("a1", T0 + 3000, 300_000, 100_000), ocMsg("a2", AFTER_RUN, 900_000, 0)],
+      },
+      {
+        id: "ses_sub_b",
+        parentId: "ses_main",
+        agent: "explore",
+        messages: [ocMsg("b1", T0 + 4000, 50_000, 1000)],
+      },
+      {
+        id: "ses_sub_c",
+        parentId: "ses_main",
+        agent: "review",
+        messages: [ocMsg("c1", T0 + 5000, 70_000, 0)],
+      },
+      // A second chat the run's session rows name, with its own subagent.
+      { id: "ses_main2", messages: [ocMsg("n1", T0 + 6000, 60_000, 40_000)] },
+      {
+        id: "ses_sub_d",
+        parentId: "ses_main2",
+        agent: "review",
+        messages: [ocMsg("d1", T0 + 7000, 80_000, 5000)],
+      },
+    ]);
+    const block = agentContextBlock(
+      T0,
+      T0 + 60_000,
+      { opencodeSessionId: "ses_main", opencodeDb: dbPath },
+      [chatFingerprint("opencode", "ses_main"), chatFingerprint("opencode", "ses_main2")],
+      undefined,
+      ["opencode"],
+      { rows: [], window: 300_000, overrideSet: false },
+    );
+    expect(block).toEqual({
+      host: "opencode",
+      byAgent: {
+        orchestrator: { peak: 320_000, runs: 2 },
+        explore: { peak: 400_000, runs: 2 },
+        review: { peak: 85_000, runs: 2 },
+      },
+      // What the orchestrator chats alone give: a subagent over the window adds nothing.
+      windowCrossedAdvised: 0,
+      windowCrossedUnadvised: 1,
+      sizeUnreadable: 0,
+    });
+  });
+
+  it("agentContextBlock records Antigravity subagent peaks by agent type beside the orchestrator across the run's named chats", () => {
+    const MAIN = "a1a1a1a1-1111-2222-3333-444455556666";
+    const MAIN2 = "a2a2a2a2-1111-2222-3333-444455556666";
+    const OTHER = "a3a3a3a3-1111-2222-3333-444455556666";
+    const SUB_A = "b1b1b1b1-1111-2222-3333-444455556666";
+    const SUB_B = "b2b2b2b2-1111-2222-3333-444455556666";
+    const SUB_C = "b3b3b3b3-1111-2222-3333-444455556666";
+    const SUB_D = "b4b4b4b4-1111-2222-3333-444455556666";
+    // A transcript-only conversation the run names: no database, so no spawner link.
+    const dir = antigravityDir([{ id: OTHER, lines: [plannerTurn(T0 + 8000, 50_000, 500)] }]);
+    agyChatDb(dir, MAIN, {
+      calls: [
+        { ms: T0 + 1000, input: 200_000, cacheRead: 120_000 },
+        { ms: T0 + 2000, input: 10, cacheRead: 10 },
+      ],
+    });
+    agyChatDb(dir, SUB_A, {
+      spawner: MAIN,
+      agent: "bkit-build-plan-tasks",
+      calls: [
+        { ms: T0 + 3000, input: 300_000, cacheRead: 100_000 },
+        { ms: AFTER_RUN, input: 900_000, cacheRead: 0 },
+      ],
+    });
+    agyChatDb(dir, SUB_B, {
+      spawner: MAIN,
+      agent: "bkit-build-plan-tasks",
+      calls: [{ ms: T0 + 4000, input: 50_000, cacheRead: 1000 }],
+    });
+    agyChatDb(dir, SUB_C, {
+      spawner: MAIN,
+      agent: "bkit-build-plan-verify",
+      calls: [{ ms: T0 + 5000, input: 70_000, cacheRead: 0 }],
+    });
+    agyChatDb(dir, MAIN2, { calls: [{ ms: T0 + 6000, input: 60_000, cacheRead: 40_000 }] });
+    agyChatDb(dir, SUB_D, {
+      spawner: MAIN2,
+      agent: "bkit-build-plan-verify",
+      calls: [{ ms: T0 + 7000, input: 80_000, cacheRead: 5000 }],
+    });
+    const block = agentContextBlock(
+      T0,
+      T0 + 60_000,
+      antigravitySrc(MAIN, dir),
+      [
+        chatFingerprint("antigravity", MAIN),
+        chatFingerprint("antigravity", MAIN2),
+        chatFingerprint("antigravity", OTHER),
+      ],
+      undefined,
+      ["antigravity"],
+      { rows: [], window: 300_000, overrideSet: false },
+    );
+    expect(block).toEqual({
+      host: "antigravity",
+      byAgent: {
+        // MAIN, MAIN2 and the transcript-only OTHER: each its own entry, none rolled up.
+        orchestrator: { peak: 320_000, runs: 3 },
+        "bkit-build-plan-tasks": { peak: 400_000, runs: 2 },
+        "bkit-build-plan-verify": { peak: 85_000, runs: 2 },
+      },
+      windowCrossedAdvised: 0,
+      windowCrossedUnadvised: 1,
+      sizeUnreadable: 0,
+    });
+  });
+
+  it("agentContextBlock counts only the in-run calls of an OpenCode subagent that began before the run", () => {
+    const dbPath = opencodeDbFile([
+      { id: "ses_main", messages: [ocMsg("m1", T0 + 1000, 200_000, 120_000)] },
+      {
+        id: "ses_sub_a",
+        parentId: "ses_main",
+        agent: "explore",
+        messages: [ocMsg("a1", T0 - 5000, 900_000, 0), ocMsg("a2", T0 + 3000, 30_000, 10_000)],
+      },
+    ]);
+    const block = agentContextBlock(
+      T0,
+      T0 + 60_000,
+      { opencodeSessionId: "ses_main", opencodeDb: dbPath },
+      [chatFingerprint("opencode", "ses_main")],
+      undefined,
+      ["opencode"],
+      { rows: [], window: 300_000, overrideSet: false },
+    );
+    expect(block?.byAgent).toEqual({
+      orchestrator: { peak: 320_000, runs: 1 },
+      explore: { peak: 40_000, runs: 1 },
+    });
+  });
+
+  it("agentContextBlock counts only the in-run calls of an Antigravity subagent that began before the run", () => {
+    const MAIN = "a1a1a1a1-1111-2222-3333-444455556666";
+    const SUB = "b1b1b1b1-1111-2222-3333-444455556666";
+    const dir = antigravityDir([]);
+    agyChatDb(dir, MAIN, { calls: [{ ms: T0 + 1000, input: 200_000, cacheRead: 120_000 }] });
+    agyChatDb(dir, SUB, {
+      spawner: MAIN,
+      agent: "bkit-build-plan-tasks",
+      calls: [
+        { ms: T0 - 5000, input: 900_000, cacheRead: 0 },
+        { ms: T0 + 3000, input: 30_000, cacheRead: 10_000 },
+      ],
+    });
+    const block = agentContextBlock(
+      T0,
+      T0 + 60_000,
+      antigravitySrc(MAIN, dir),
+      [chatFingerprint("antigravity", MAIN)],
+      undefined,
+      ["antigravity"],
+      { rows: [], window: 300_000, overrideSet: false },
+    );
+    expect(block?.byAgent).toEqual({
+      orchestrator: { peak: 320_000, runs: 1 },
+      "bkit-build-plan-tasks": { peak: 40_000, runs: 1 },
+    });
+  });
+
+  it("agentContextBlock prefers a later host's unreadable-only block over an orchestrator-only Claude Code fallback", () => {
+    const dir = claudeDir([], "-tmp-repo", [turn(T0 + 1000, "p1", 5, 5, 90)]);
+    const dbPath = opencodeDbFile([{ id: "ses_other", messages: [ocMsg("m1", T0 + 2000, 40, 2)] }]);
+    const fp = chatFingerprint("opencode", "ses_gone");
+    const block = agentContextBlock(
+      T0,
+      T0 + 60_000,
+      { codexThreadId: CX(1), claudeDir: dir, opencodeDb: dbPath },
+      [chatFingerprint("claude-code", SID), fp],
+      undefined,
+      ["claude-code", "opencode"],
+      {
+        rows: [
+          {
+            type: "compaction-advice",
+            step: "build-plan-tasks",
+            platform: "opencode",
+            session: fp,
+            result: "unreadable",
+            reason: "missing",
+          },
+        ],
+        window: 300_000,
+        overrideSet: false,
+      },
+    );
+    expect(block?.host).toBe("opencode");
+    expect(block?.byAgent).toEqual({});
+    expect(block?.sizeUnreadable).toBe(1);
+  });
+
+  it("agentContextBlock files a subagent with no agent name or an unsafe one under unknown on Claude Code and OpenCode", () => {
+    const logs: string[] = [];
+    const unsafe = "bad name; rm -rf /";
+    const claude = agentContextBlock(
+      T0,
+      T0 + 60_000,
+      {
+        sessionId: SID,
+        claudeDir: claudeDir([
+          { name: "agent-u1", type: unsafe, lines: [turn(T0 + 1000, "u1", 0, 0, 30)] },
+          { name: "agent-u2", lines: [turn(T0 + 2000, "u2", 0, 0, 40)] },
+          { name: "agent-u3", type: "good-type", lines: [turn(T0 + 3000, "u3", 0, 0, 5)] },
+        ]),
+      },
+      [],
+      (m) => logs.push(m),
+    );
+    expect(claude).toEqual({
+      host: "claude-code",
+      byAgent: { unknown: { peak: 40, runs: 2 }, "good-type": { peak: 5, runs: 1 } },
+    });
+    const dbPath = opencodeDbFile([
+      { id: "ses_root", messages: [ocMsg("r1", T0 + 1000, 10, 0)] },
+      {
+        id: "ses_c1",
+        parentId: "ses_root",
+        agent: "bad key; DROP TABLE",
+        messages: [ocMsg("c1", T0 + 2000, 20, 0)],
+      },
+      {
+        id: "ses_c2",
+        parentId: "ses_root",
+        agent: null,
+        messages: [ocMsg("c2", T0 + 3000, 30, 0)],
+      },
+      {
+        id: "ses_c3",
+        parentId: "ses_root",
+        agent: "ok-agent",
+        messages: [ocMsg("c3", T0 + 4000, 40, 0)],
+      },
+    ]);
+    const opencode = agentContextBlock(
+      T0,
+      T0 + 60_000,
+      { opencodeSessionId: "ses_root", opencodeDb: dbPath },
+      [chatFingerprint("opencode", "ses_root")],
+      (m) => logs.push(m),
+      ["opencode"],
+    );
+    expect(opencode).toEqual({
+      host: "opencode",
+      byAgent: {
+        orchestrator: { peak: 10, runs: 1 },
+        unknown: { peak: 30, runs: 2 },
+        "ok-agent": { peak: 40, runs: 1 },
+      },
+    });
+    for (const raw of ["rm -rf", "bad key", "DROP TABLE"]) {
+      expect(JSON.stringify([claude, opencode])).not.toContain(raw);
+      expect(logs.join("\n")).not.toContain(raw);
+    }
+  });
+
+  it("agentContextBlock logs once per host for subagent chats whose model calls carry no time", () => {
+    const MAIN = "c1c1c1c1-1111-2222-3333-444455556666";
+    const dir = tmp();
+    agyChatDb(dir, MAIN, { calls: [{ ms: T0 + 1000, input: 10, cacheRead: 5 }] });
+    for (const [n, id] of ["d1d1d1d1", "d2d2d2d2"].entries())
+      agyChatDb(dir, `${id}-1111-2222-3333-444455556666`, {
+        spawner: MAIN,
+        agent: `bkit-agent-${n}`,
+        // The call names a step the database does not hold: it has no time.
+        calls: [{ ms: null, input: 100, cacheRead: 0 }],
+      });
+    const logs: string[] = [];
+    const block = agentContextBlock(
+      T0,
+      T0 + 60_000,
+      antigravitySrc(MAIN, dir),
+      [chatFingerprint("antigravity", MAIN)],
+      (m) => logs.push(m),
+      ["antigravity"],
+    );
+    expect(block).toEqual({
+      host: "antigravity",
+      byAgent: { orchestrator: { peak: 15, runs: 1 } },
+    });
+    expect(logs.filter((m) => m.includes("subagent chat has no timed model calls"))).toEqual([
+      "[bkit-telemetry] antigravity subagent chat has no timed model calls; left out of outcome.context",
+    ]);
+  });
+
+  it("agentContextBlock files a named OpenCode fork's other children as subagents and leaves its unnamed root out", () => {
+    const dbPath = opencodeDbFile([
+      // The unnamed root calls the model inside the run, and is neither orchestrator nor subagent.
+      { id: "ses_fk_root", messages: [ocMsg("r1", T0 + 1000, 500_000, 0)] },
+      {
+        id: "ses_fk_fork",
+        parentId: "ses_fk_root",
+        messages: [ocMsg("f1", T0 + 2000, 260_000, 60_000)],
+      },
+      {
+        id: "ses_fk_kid",
+        parentId: "ses_fk_fork",
+        agent: "explore",
+        messages: [ocMsg("k1", T0 + 3000, 50_000, 10_000)],
+      },
+    ]);
+    const block = agentContextBlock(
+      T0,
+      T0 + 60_000,
+      { opencodeSessionId: "ses_fk_fork", opencodeDb: dbPath },
+      [chatFingerprint("opencode", "ses_fk_fork")],
+      undefined,
+      ["opencode"],
+    );
+    expect(block).toEqual({
+      host: "opencode",
+      byAgent: {
+        orchestrator: { peak: 320_000, runs: 1 },
+        explore: { peak: 60_000, runs: 1 },
+      },
+    });
+  });
+
+  it("agentContextBlock keeps a primary OpenCode block whose only in-run calls are a subagent's", () => {
+    const dbPath = opencodeDbFile([
+      // The orchestrator called the model only after the run ended.
+      { id: "ses_po_main", messages: [ocMsg("m1", AFTER_RUN, 100, 0)] },
+      {
+        id: "ses_po_sub",
+        parentId: "ses_po_main",
+        agent: "explore",
+        messages: [ocMsg("s1", T0 + 1000, 30_000, 2000)],
+      },
+    ]);
+    // A Claude Code chat the run names has subagent calls inside the run: no fallback to it.
+    const dir = claudeDir([{ name: "agent-cc", type: "x", lines: [turn(T0 + 10, "x1", 1, 1, 1)] }]);
+    const block = agentContextBlock(
+      T0,
+      T0 + 60_000,
+      { opencodeSessionId: "ses_po_main", opencodeDb: dbPath, claudeDir: dir },
+      [chatFingerprint("opencode", "ses_po_main"), chatFingerprint("claude-code", SID)],
+      undefined,
+      ["opencode", "claude-code"],
+    );
+    expect(block).toEqual({
+      host: "opencode",
+      byAgent: { explore: { peak: 32_000, runs: 1 } },
+    });
+  });
+
+  it("agentContextBlock records the Claude Code orchestrator peak from the main chat's calls inside the run beside its subagents", () => {
+    const dir = claudeDir(
+      [{ name: "agent-a", type: "x", lines: [turn(T0 + 1000, "s1", 0, 0, 30)] }],
+      "-tmp-repo",
+      [
+        // Before the run: left out. Inside: input + cache write + cache read.
+        turn(T0 - 1000, "p0", 0, 0, 900_000),
+        turn(T0 + 2000, "p1", 5, 10, 1000),
+        turn(T0 + 3000, "p2", 100, 200, 3000),
+      ],
+    );
+    const OTHER = "0a0b0c0d-1111-2222-3333-444455556666";
+    fs.writeFileSync(
+      path.join(dir, "projects", "-tmp-repo", `${OTHER}.jsonl`),
+      turn(T0 + 4000, "o1", 1, 2, 4997) + "\n",
+    );
+    const src = { sessionId: SID, claudeDir: dir };
+    expect(agentContextBlock(T0, T0 + 60_000, src)).toEqual({
+      host: "claude-code",
+      byAgent: { x: { peak: 30, runs: 1 }, orchestrator: { peak: 3300, runs: 1 } },
+    });
+    // A second chat named on the run's session rows adds its main calls.
+    expect(
+      agentContextBlock(T0, T0 + 60_000, src, [chatFingerprint("claude-code", OTHER)]),
+    ).toEqual({
+      host: "claude-code",
+      byAgent: { x: { peak: 30, runs: 1 }, orchestrator: { peak: 5000, runs: 2 } },
+    });
+  });
+
+  it("agentContextBlock falls back from a Claude Code block holding only orchestrator and keeps it when no other host gives a block", () => {
+    const dir = claudeDir([], "-tmp-repo", [turn(T0 + 1000, "p1", 5, 5, 90)]);
+    const dbPath = opencodeDbFile([{ id: "ses_fb", messages: [ocMsg("m1", T0 + 2000, 40, 2)] }]);
+    const src = { sessionId: SID, claudeDir: dir, opencodeDb: dbPath };
+    // An OpenCode chat the run names gives a block: the orchestrator-only Claude Code block yields.
+    expect(
+      agentContextBlock(T0, T0 + 60_000, src, [chatFingerprint("opencode", "ses_fb")], undefined, [
+        "claude-code",
+        "opencode",
+      ]),
+    ).toEqual({ host: "opencode", byAgent: { orchestrator: { peak: 42, runs: 1 } } });
+    // No other host gives a block: the Claude Code block is returned with its orchestrator.
+    expect(
+      agentContextBlock(T0, T0 + 60_000, src, [chatFingerprint("claude-code", SID)], undefined, [
+        "claude-code",
+      ]),
+    ).toEqual({ host: "claude-code", byAgent: { orchestrator: { peak: 100, runs: 1 } } });
+  });
+
+  /**
+   * One Codex rollout under `<codexHome>/sessions`: a `session_meta` line (`meta` adds to its
+   * payload, which is how a subagent names its parent), then one `token_count` per call whose
+   * `last_token_usage.input_tokens` is the call's context.
+   */
+  const codexRollout = (
+    codexHome: string,
+    id: string,
+    o: {
+      startMs: number;
+      meta?: Record<string, unknown>;
+      calls: Array<{ ms: number; input: number; cached: number }>;
+    },
+  ) => {
+    const ev = (ms: number, type: string, payload: unknown) =>
+      JSON.stringify({ timestamp: iso(ms), type, payload }) + "\n";
+    let total = 0;
+    const body =
+      ev(o.startMs, "session_meta", {
+        id,
+        cwd: "/tmp/repo",
+        cli_version: "0.146.0",
+        source: "cli",
+        ...o.meta,
+      }) +
+      ev(o.startMs, "turn_context", {
+        turn_id: "t1",
+        cwd: "/tmp/repo",
+        model: "gpt-5.5-codex",
+        effort: "high",
+      }) +
+      o.calls
+        .map((c) => {
+          total += c.input + 100;
+          return ev(c.ms, "event_msg", {
+            type: "token_count",
+            info: {
+              total_token_usage: { total_tokens: total },
+              last_token_usage: {
+                input_tokens: c.input,
+                cached_input_tokens: c.cached,
+                output_tokens: 100,
+                total_tokens: c.input + 100,
+              },
+            },
+          });
+        })
+        .join("");
+    const file = path.join(
+      codexHome,
+      "sessions",
+      "2026",
+      "10",
+      "24",
+      `rollout-2026-10-24T10-00-00-${id}.jsonl`,
+    );
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    fs.writeFileSync(file, body);
+  };
+  const CX = (n: number) => `0199a1b2-0000-7000-8000-0000000000a${n}`;
+
+  it("context block counts calls by their own time across the run's Codex chats", () => {
+    const codexHome = tmp();
+    // The closing chat: a call before the run is left out; the context is last_token_usage.input_tokens.
+    codexRollout(codexHome, CX(1), {
+      startMs: T0 - 1000,
+      calls: [
+        { ms: T0 - 500, input: 900_000, cached: 0 },
+        { ms: T0 + 1000, input: 5000, cached: 1000 },
+        { ms: T0 + 2000, input: 20_000, cached: 15_000 },
+      ],
+    });
+    // Started before the run, called the model inside it: only the call inside counts.
+    codexRollout(codexHome, CX(2), {
+      startMs: T0 - 5000,
+      meta: {
+        parent_thread_id: CX(1),
+        source: { subagent: { thread_spawn: { parent_thread_id: CX(1), agent_role: "worker" } } },
+      },
+      calls: [
+        { ms: T0 - 4000, input: 900_000, cached: 0 },
+        { ms: T0 + 3000, input: 60_000, cached: 50_000 },
+      ],
+    });
+    codexRollout(codexHome, CX(3), {
+      startMs: T0 + 100,
+      meta: { parent_thread_id: CX(1), source: { subagent: "guardian" } },
+      calls: [{ ms: T0 + 4000, input: 7000, cached: 0 }],
+    });
+    // A second Codex chat named on the run's session rows.
+    codexRollout(codexHome, CX(4), {
+      startMs: T0 + 4500,
+      calls: [{ ms: T0 + 5000, input: 30_000, cached: 10_000 }],
+    });
+    vi.stubEnv("CODEX_HOME", codexHome);
+    try {
+      const src = { codexThreadId: CX(1) };
+      expect(agentContextBlock(T0, T0 + 60_000, src, [], undefined, ["codex"])).toEqual({
+        host: "codex",
+        byAgent: {
+          orchestrator: { peak: 20_000, runs: 1 },
+          worker: { peak: 60_000, runs: 1 },
+          "codex-guardian": { peak: 7000, runs: 1 },
+        },
+      });
+      expect(
+        agentContextBlock(T0, T0 + 60_000, src, [chatFingerprint("codex", CX(4))], undefined, [
+          "codex",
+        ]),
+      ).toEqual({
+        host: "codex",
+        byAgent: {
+          orchestrator: { peak: 30_000, runs: 2 },
+          worker: { peak: 60_000, runs: 1 },
+          "codex-guardian": { peak: 7000, runs: 1 },
+        },
+      });
+    } finally {
+      vi.unstubAllEnvs();
+    }
+  });
+
+  it("agentContextBlock falls back to a Codex chat the run's session rows name when the closing Claude Code chat has no subagent calls", () => {
+    const codexHome = tmp();
+    codexRollout(codexHome, CX(5), {
+      startMs: T0,
+      calls: [{ ms: T0 + 1000, input: 8000, cached: 3000 }],
+    });
+    vi.stubEnv("CODEX_HOME", codexHome);
+    try {
+      expect(
+        agentContextBlock(
+          T0,
+          T0 + 60_000,
+          { sessionId: SID, claudeDir: claudeDir([]) },
+          [chatFingerprint("claude-code", SID), chatFingerprint("codex", CX(5))],
+          undefined,
+          ["claude-code", "codex"],
+        ),
+      ).toEqual({ host: "codex", byAgent: { orchestrator: { peak: 8000, runs: 1 } } });
+    } finally {
+      vi.unstubAllEnvs();
+    }
+  });
+
+  it("agentContextBlock reads the Codex store only for a run whose session rows name Codex", () => {
+    const codexHome = tmp();
+    codexRollout(codexHome, CX(6), {
+      startMs: T0,
+      calls: [{ ms: T0 + 1000, input: 8000, cached: 3000 }],
+    });
+    vi.stubEnv("CODEX_HOME", codexHome);
+    try {
+      const src = { sessionId: SID, claudeDir: claudeDir([]) };
+      // The session rows name only Claude Code: the Codex fixture is not read, so no block.
+      expect(
+        agentContextBlock(T0, T0 + 60_000, src, [chatFingerprint("claude-code", SID)], undefined, [
+          "claude-code",
+        ]),
+      ).toBeUndefined();
+      // The same fixture gives a block to the run that names Codex.
+      expect(
+        agentContextBlock(
+          T0,
+          T0 + 60_000,
+          src,
+          [chatFingerprint("claude-code", SID), chatFingerprint("codex", CX(6))],
+          undefined,
+          ["claude-code", "codex"],
+        ),
+      ).toEqual({ host: "codex", byAgent: { orchestrator: { peak: 8000, runs: 1 } } });
+    } finally {
+      vi.unstubAllEnvs();
+    }
+  });
 });
 
 describe("claudeTranscripts", () => {
@@ -2072,8 +2747,17 @@ describe("contextSource", () => {
     expect(contextSource(env, { platform: "codex", id: "cx" })).toEqual({
       sessionId: undefined,
       conversationId: undefined,
+      codexThreadId: "cx",
       appDataDir: "/a",
     });
+    // A Cursor chat passes no chat id of any host.
+    const cursor = contextSource(env, { platform: "cursor", id: "cu" });
+    expect(cursor).toEqual({
+      sessionId: undefined,
+      conversationId: undefined,
+      appDataDir: "/a",
+    });
+    expect(Object.values(cursor)).not.toContain("cu");
     expect(contextSource({ CLAUDE_CODE_SESSION_ID: "cl" }, { platform: "unknown" })).toEqual({
       sessionId: undefined,
       conversationId: undefined,
@@ -2950,7 +3634,14 @@ describe("modelsBlock", TIMEOUT, () => {
   function agyConversation(
     home: string,
     id: string,
-    o: { model: string; label?: string; spawner?: string; brief?: string },
+    o: {
+      model: string;
+      label?: string;
+      spawner?: string;
+      brief?: string;
+      /** Model calls written with field 2 packed, as current Antigravity builds do; replaces the one default call. */
+      packedCalls?: Array<{ model: string; label?: string; min: number }>;
+    },
   ) {
     const file = path.join(home, ".gemini", "antigravity", "conversations", `${id}.db`);
     fs.mkdirSync(path.dirname(file), { recursive: true });
@@ -2972,6 +3663,21 @@ describe("modelsBlock", TIMEOUT, () => {
         : pb([114, pb([4, pb([3, o.spawner], [4, o.brief ?? ""])])]);
     step.run(1, o.spawner === undefined ? 14 : 101, pb([1, pbTime(mMs(1.5))]), briefPay);
     step.run(2, 15, pb([1, pbTime(mMs(2))]), pb([20, pb([3, "done"])]));
+    if (o.packedCalls !== undefined) {
+      const gen = db.prepare("insert into gen_metadata values (?, ?, 0)");
+      o.packedCalls.forEach((c, i) => {
+        step.run(3 + i, 15, pb([1, pbTime(mMs(c.min))]), pb([20, pb([3, "done"])]));
+        const fields: Field[] = [
+          [19, c.model],
+          ...(c.label === undefined ? [] : ([[21, c.label]] as Field[])),
+          [4, pb([2, 100], [3, 10], [5, 50])],
+        ];
+        // One packed run holding the step index twice: the call takes that step's time.
+        gen.run(i, pb([1, pb(...fields)], [2, Buffer.from([3 + i, 3 + i])]));
+      });
+      db.close();
+      return;
+    }
     const inner: Field[] = [
       [19, o.model],
       ...(o.label === undefined ? [] : ([[21, o.label]] as Field[])),
@@ -3042,6 +3748,29 @@ describe("modelsBlock", TIMEOUT, () => {
     expect(unread).toEqual([entry("main", "antigravity", null, null, null, "read")]);
   });
 
+  it("modelsBlock leaves out a packed Antigravity call timed outside the run", () => {
+    const home = tmp();
+    const MAIN = "a9a9a9a9-1111-2222-3333-444455556666";
+    // Two flash calls before the run started, one pro call inside it. The chat's span overlaps
+    // the run, so counting by the chat's span would count all three and pick flash.
+    agyConversation(home, MAIN, {
+      model: "gemini-3.5-flash",
+      packedCalls: [
+        { model: "gemini-3.5-flash", label: "Gemini 3.5 Flash (Low)", min: -30 },
+        { model: "gemini-3.5-flash", label: "Gemini 3.5 Flash (Low)", min: -20 },
+        { model: "gemini-3.5-pro", label: "Gemini 3.5 Pro (High)", min: 5 },
+      ],
+    });
+    const models = modelsBlock({
+      rows: runRows(["antigravity", MAIN]),
+      startMs: mMs(0),
+      endMs: mMs(60),
+      root: tmp(),
+      home,
+    });
+    expect(models).toEqual([entry("main", "antigravity", "gemini-3.5-pro", "high", null, "read")]);
+  });
+
   it("an empty Cursor CLI store.db does not blank the Claude Code chat's model and effort", () => {
     const home = tmp();
     claudeChat(
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index a7dba29d6..d5e90e4a2 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -661,11 +661,13 @@ export type ContextSource = Partial<ClaudeTranscripts> &
   OpencodeTranscripts & {
     /** Present and true only when `AGY_CLI_AUTO_COMPACT_OVERRIDE` is non-empty. */
     overrideSet?: boolean;
+    /** The running Codex thread's id; omitted outside Codex. */
+    codexThreadId?: string;
   };
 
 /**
  * The transcripts the close reads for context peaks: the closing chat's id goes to
- * `agentContextBlock` only when `chat` (`hostChat`) names Claude Code, Antigravity 2.0, or
+ * `agentContextBlock` only when `chat` (`hostChat`) names Claude Code, Codex, Antigravity 2.0, or
  * OpenCode, so a chat-id variable inherited from an outer host's shell names no closing chat.
  */
 export function contextSource(
@@ -680,6 +682,7 @@ export function contextSource(
     ...(chat.platform === "opencode" && chat.id !== undefined
       ? { opencodeSessionId: chat.id }
       : {}),
+    ...(chat.platform === "codex" && chat.id !== undefined ? { codexThreadId: chat.id } : {}),
     ...(appDataDir === undefined ? {} : { appDataDir }),
     ...(overrideSet ? { overrideSet: true } : {}),
   };
@@ -946,7 +949,8 @@ interface RunCalls {
  * Skips `model-call` records with `tokens: null` (or `tokens.input === null` on `antigravity`/
  * `opencode`), counting them in `tokenless` so `no-tokens` chats classify as `sizeUnreadable`
  * instead of `peak: 0`. Computes `input + cacheRead` for `antigravity` and `opencode` (matching
- * live readers) and `input + cacheWrite + cacheRead` for `claude-code`.
+ * live readers) and for `codex` (whose `input` excludes the cached tokens), and
+ * `input + cacheWrite + cacheRead` for `claude-code`.
  */
 function callsInRun(
   records: readonly ChatRecord[],
@@ -972,7 +976,7 @@ function callsInRun(
   return { calls, tokenless };
 }
 
-type ContextHost = "claude-code" | "antigravity" | "opencode";
+type ContextHost = "claude-code" | "antigravity" | "opencode" | "codex";
 
 export interface CompactionContextOptions {
   rows: readonly Record<string, unknown>[];
@@ -1049,6 +1053,14 @@ function hostContextBlock(
   const byAgent: ContextBlock["byAgent"] = {};
   const peakBySession = new Map<string, number>();
   const entrySessions = new Set<string>();
+  const add = (key: string, peak: number) => {
+    const a = (byAgent[key] ??= { peak: 0, runs: 0 });
+    a.runs++;
+    a.peak = Math.max(a.peak, peak);
+  };
+  const agentKey = (agent: string | null): string =>
+    agent !== null && MODEL_ENTRY_AGENT.test(agent) ? agent : "unknown";
+  let untimedLogged = false;
   for (const entry of entries) {
     if (host === "claude-code") {
       let chat: ChatContents;
@@ -1058,23 +1070,22 @@ function hostContextBlock(
         log?.(`[bkit-telemetry] ${host} chat not read: ${(err as Error).message}`);
         continue;
       }
+      const main = callsInRun(chat.main, startMs, endMs, host);
+      if (main.calls.length > 0) add("orchestrator", Math.max(...main.calls.map(([, c]) => c)));
       for (const sub of chat.subs) {
         const inRun = callsInRun(sub.records, startMs, endMs, host);
         if (inRun.calls.length === 0) continue;
-        const peak = Math.max(...inRun.calls.map(([, c]) => c));
-        const a = (byAgent[sub.agent || "unknown"] ??= { peak: 0, runs: 0 });
-        a.runs++;
-        a.peak = Math.max(a.peak, peak);
+        add(agentKey(sub.agent), Math.max(...inRun.calls.map(([, c]) => c)));
       }
       continue;
     }
 
+    const root = entry.members[0];
     const matched = entry.members.filter((m) => linkedSessions.has(chatFingerprint(host, m.id)));
-    const membersToRead =
-      matched.length > 0 ? matched : entry.members.length > 0 ? [entry.members[0]] : [];
-    for (const member of membersToRead) {
-      const fp = chatFingerprint(host, member.id);
-      entrySessions.add(fp);
+    const orchestrators = matched.length > 0 ? matched : root === undefined ? [] : [root];
+    for (const member of entry.members) {
+      const isOrchestrator = orchestrators.includes(member);
+      if (!isOrchestrator && member === root) continue;
       let records: ChatRecord[];
       try {
         records = member.read();
@@ -1083,12 +1094,26 @@ function hostContextBlock(
         continue;
       }
       const inRun = callsInRun(records, startMs, endMs, host);
-      if (inRun.calls.length === 0) continue;
-      const peak = Math.max(...inRun.calls.map(([, c]) => c));
-      const a = (byAgent.orchestrator ??= { peak: 0, runs: 0 });
-      a.runs++;
-      a.peak = Math.max(a.peak, peak);
-      peakBySession.set(fp, Math.max(peakBySession.get(fp) ?? 0, peak));
+      if (isOrchestrator) {
+        const fp = chatFingerprint(host, member.id);
+        entrySessions.add(fp);
+        if (inRun.calls.length === 0) continue;
+        const peak = Math.max(...inRun.calls.map(([, c]) => c));
+        add("orchestrator", peak);
+        peakBySession.set(fp, Math.max(peakBySession.get(fp) ?? 0, peak));
+        continue;
+      }
+      if (inRun.calls.length > 0) {
+        add(agentKey(member.agent), Math.max(...inRun.calls.map(([, c]) => c)));
+      } else if (!untimedLogged) {
+        const calls = records.filter((r) => r.kind === "model-call");
+        if (calls.length > 0 && calls.every((r) => r.time === null)) {
+          untimedLogged = true;
+          log?.(
+            `[bkit-telemetry] ${host} subagent chat has no timed model calls; left out of outcome.context`,
+          );
+        }
+      }
     }
   }
 
@@ -1144,11 +1169,17 @@ function hostContextBlock(
 }
 
 /**
- * The run's context peaks per agent type, from the chats `shared/chats.ts` reads:
- * - Claude Code: each subagent chat of a linked chat, under its agent type (`unknown` without
- *   one); context = input + cache-write + cache-read tokens.
- * - Antigravity 2.0 and OpenCode: each linked conversation's model calls under
- *   `byAgent.orchestrator`; context = input + cache-read tokens.
+ * The run's context peaks per agent type, from the chats `shared/chats.ts` reads. Each host's
+ * members are the main chat first, then its subagent chats (`unknown` for an agent name that is
+ * missing or outside `MODEL_ENTRY_AGENT`):
+ * - Claude Code: the main chat's calls under `byAgent.orchestrator` (input + cache-write +
+ *   cache-read tokens of the largest call), and each subagent chat under its agent type.
+ * - Codex, Antigravity 2.0 and OpenCode: each chat the run names (else the entry's root) under
+ *   `byAgent.orchestrator`, and every other member under its agent type; context = input +
+ *   cache-read tokens. A member named while the entry's root is not leaves the root out. A
+ *   primary block whose only in-run calls are a subagent's passes `hasAgents` and does not fall
+ *   back.
+ * - Cursor: no block, because local Cursor files hold no per-call token counts.
  * Each model call goes by its own timestamp in [startMs, endMs], across the chat running the
  * close and each chat whose fingerprint `chats` holds (the run's `session` rows). Undefined when
  * no chat is known, no transcript is found or no model call fell in the run (except on
@@ -1187,7 +1218,10 @@ export function agentContextBlock(
   const block = (host: ContextHost, chatId: string | null) =>
     hostContextBlock(host, startMs, endMs, src, chatId, wanted, log, compaction);
   const hasAgents = (b: ContextBlock | undefined): b is ContextBlock =>
-    b !== undefined && Object.keys(b.byAgent).length > 0;
+    b !== undefined &&
+    Object.keys(b.byAgent).some((k) => b.host !== "claude-code" || k !== "orchestrator");
+  const orchestratorOnly = (b: ContextBlock | undefined): boolean =>
+    b !== undefined && b.host === "claude-code" && Object.keys(b.byAgent).join() === "orchestrator";
   const pickWithFallback = (
     primaryHost: ContextHost,
     primaryId: string,
@@ -1196,41 +1230,59 @@ export function agentContextBlock(
     const primary = block(primaryHost, primaryId);
     if (hasAgents(primary)) return primary;
     let fallbackUnreadable: ContextBlock | undefined;
+    let fallbackOrchestratorOnly: ContextBlock | undefined;
     if (hasLinkedChats) {
       for (const fb of fallbacks) {
         if (!named(fb)) continue;
         const candidate = block(fb, null);
         if (hasAgents(candidate)) return candidate;
-        if (candidate !== undefined && fallbackUnreadable === undefined) {
+        if (orchestratorOnly(candidate)) fallbackOrchestratorOnly ??= candidate;
+        else if (candidate !== undefined && fallbackUnreadable === undefined) {
           fallbackUnreadable = candidate;
         }
       }
     }
-    return primary ?? fallbackUnreadable;
+    return orchestratorOnly(primary)
+      ? (fallbackUnreadable ?? primary)
+      : (primary ?? fallbackUnreadable ?? fallbackOrchestratorOnly);
   };
   if (src.sessionId !== undefined && src.sessionId !== "") {
     if (!SESSION_ID.test(src.sessionId)) return undefined;
-    return pickWithFallback("claude-code", src.sessionId, ["antigravity", "opencode"]);
+    return pickWithFallback("claude-code", src.sessionId, ["antigravity", "opencode", "codex"]);
   }
   if (src.conversationId !== undefined && src.conversationId !== "") {
     if (!SESSION_ID.test(src.conversationId)) return undefined;
-    return pickWithFallback("antigravity", src.conversationId, ["claude-code", "opencode"]);
+    return pickWithFallback("antigravity", src.conversationId, [
+      "claude-code",
+      "opencode",
+      "codex",
+    ]);
   }
   if (src.opencodeSessionId !== undefined && src.opencodeSessionId !== "") {
     if (!SESSION_ID.test(src.opencodeSessionId)) return undefined;
-    return pickWithFallback("opencode", src.opencodeSessionId, ["claude-code", "antigravity"]);
+    return pickWithFallback("opencode", src.opencodeSessionId, [
+      "claude-code",
+      "antigravity",
+      "codex",
+    ]);
+  }
+  if (src.codexThreadId !== undefined && src.codexThreadId !== "") {
+    if (!SESSION_ID.test(src.codexThreadId)) return undefined;
+    return pickWithFallback("codex", src.codexThreadId, ["claude-code", "antigravity", "opencode"]);
   }
   if (!hasLinkedChats) return undefined;
   let fallbackUnreadable: ContextBlock | undefined;
-  for (const host of ["claude-code", "antigravity", "opencode"] as const) {
+  let orchestratorOnlyBlock: ContextBlock | undefined;
+  for (const host of ["claude-code", "antigravity", "opencode", "codex"] as const) {
     if (!named(host)) continue;
     const candidate = block(host, null);
     if (hasAgents(candidate)) return candidate;
-    if (candidate !== undefined && fallbackUnreadable === undefined) {
+    if (orchestratorOnly(candidate)) orchestratorOnlyBlock ??= candidate;
+    else if (candidate !== undefined && fallbackUnreadable === undefined) {
       fallbackUnreadable = candidate;
     }
   }
-  return fallbackUnreadable;
+  return fallbackUnreadable ?? orchestratorOnlyBlock;
 }
 
 /** What `modelsBlock` reads the run's hosts, models and efforts from. */
diff --git a/.bkit/core/engine/commands/workflow/workflows.integration.test.ts b/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
index c4062fa01..ac9c6457f 100644
--- a/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
@@ -969,3 +969,109 @@ describe("plan review reminders real-CLI integration", () => {
     });
   });
 });
+
+/**
+ * A Codex shell for the real CLI: a temporary HOME (`cliEnv(home)`), `CODEX_THREAD_ID` and a
+ * temporary `CODEX_HOME` set, every other host's chat variable removed, and a private `TMPDIR`
+ * holding the session-start hook record that confirms the host (state dir mode 0700), so the
+ * close does not depend on which host program runs the suite.
+ */
+function codexShell(home: string, codexHome: string, privateTmp: string, thread: string) {
+  const stateDir = path.join(privateTmp, `bkit-rules-advisory-${String(process.getuid?.())}`);
+  fs.mkdirSync(stateDir, { mode: 0o700 });
+  fs.chmodSync(stateDir, 0o700);
+  fs.writeFileSync(path.join(stateDir, `${thread}.json`), JSON.stringify({ host: "codex" }));
+  const env: NodeJS.ProcessEnv = {
+    ...cliEnv(home),
+    CODEX_THREAD_ID: thread,
+    CODEX_HOME: codexHome,
+    TMPDIR: privateTmp,
+  };
+  for (const name of [
+    "CLAUDE_CODE_SESSION_ID",
+    "OPENCODE_SESSION_ID",
+    "CURSOR_CONVERSATION_ID",
+    "ANTIGRAVITY_CONVERSATION_ID",
+  ])
+    delete env[name];
+  return env;
+}
+
+function runCliIn(cwd: string, env: NodeJS.ProcessEnv, args: string[]) {
+  const res = spawnSync(requireTsx(), [CLI, ...args, "--json"], { cwd, env, encoding: "utf-8" });
+  return { code: res.status ?? -1, stdout: res.stdout, stderr: res.stderr };
+}
+
+const jsonRows = (text: string) =>
+  text
+    .trim()
+    .split("\n")
+    .map((l) => JSON.parse(l) as Record<string, unknown>);
+
+describe("workflows close real-CLI context block", () => {
+  it("workflows close from a Codex chat writes a codex context block the stats ledger accepts", () => {
+    const { cwd, home } = gitRepo("bkit-codex-close-");
+    const codexHome = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-codex-home-")));
+    const privateTmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-codex-tmp-")));
+    dirs.push(codexHome, privateTmp);
+    const thread = "0199a1b2-0000-7000-8000-0000000000c1";
+    const fid = "688-codex-close";
+    const month = "202612";
+    const statusFile = `docs/plans/${month}/logs/${fid}/status.jsonl`;
+    const env = codexShell(home, codexHome, privateTmp, thread);
+
+    const started = runCliIn(cwd, env, [
+      "workflows",
+      "start",
+      "--workflow=design",
+      `--fid=${fid}`,
+      `--month=${month}`,
+    ]);
+    expect(started.code, started.stderr).toBe(0);
+    const rows = jsonRows(read(cwd, statusFile));
+    // The start recorded this chat as a Codex one.
+    expect(rows.find((r) => r.type === "session")).toMatchObject({ platform: "codex" });
+    // The start row's own time is inside the run whatever the clock does between the two commands.
+    const callAt = String(rows.find((r) => r.type === "workflow-started")?.at);
+    expect(callAt).toMatch(/^\d{4}-/);
+
+    const line = (type: string, payload: unknown) =>
+      JSON.stringify({ timestamp: callAt, type, payload }) + "\n";
+    write(
+      codexHome,
+      `sessions/2026/12/19/rollout-2026-12-19T10-00-00-${thread}.jsonl`,
+      line("session_meta", { id: thread, cwd, cli_version: "0.146.0", source: "cli" }) +
+        line("turn_context", { turn_id: "t1", cwd, model: "gpt-5.5-codex", effort: "high" }) +
+        line("event_msg", {
+          type: "token_count",
+          info: {
+            total_token_usage: { total_tokens: 12_445 },
+            last_token_usage: {
+              input_tokens: 12_345,
+              cached_input_tokens: 2000,
+              output_tokens: 100,
+              total_tokens: 12_445,
+            },
+          },
+        }),
+    );
+
+    const closed = runCliIn(cwd, env, [
+      "workflows",
+      "close",
+      "--workflow=design",
+      `--fid=${fid}`,
+      `--month=${month}`,
+      `--file=${statusFile}`,
+      "--record-step",
+    ]);
+    expect(closed.code, `${closed.stdout}\n${closed.stderr}`).toBe(0);
+
+    const outcome = jsonRows(read(cwd, ".bkit/stats.jsonl")).find((r) => r.kind === "outcome");
+    expect(outcome, closed.stderr).toBeTruthy();
+    expect(outcome?.context).toEqual({
+      host: "codex",
+      byAgent: { orchestrator: { peak: 12_345, runs: 1 } },
+    });
+  });
+});
diff --git a/.bkit/core/engine/ledgers/telemetry.test.ts b/.bkit/core/engine/ledgers/telemetry.test.ts
index 940df7910..f27becb66 100644
--- a/.bkit/core/engine/ledgers/telemetry.test.ts
+++ b/.bkit/core/engine/ledgers/telemetry.test.ts
@@ -4105,7 +4105,24 @@ describe("validate — outcome context host and compaction advice counts", () =>
       ),
     ).toEqual({ ok: true });
 
-    for (const host of ["cursor", "codex", "unknown-host", ""]) {
+    // Codex records per-call tokens, so its context block is accepted.
+    expect(
+      validate(
+        outcomeEvent({
+          ts: 6_306,
+          run: { parentSha: "sha-codex-ok" },
+          context: {
+            host: "codex",
+            byAgent: {
+              orchestrator: { peak: 20_000, runs: 1 },
+              "codex-guardian": { peak: 7000, runs: 1 },
+            },
+          },
+        }),
+      ),
+    ).toEqual({ ok: true });
+
+    for (const host of ["cursor", "unknown-host", ""]) {
       const res = validate(
         outcomeEvent({
           ts: 6_304,
diff --git a/.bkit/core/engine/ledgers/telemetry.ts b/.bkit/core/engine/ledgers/telemetry.ts
index f945a0fc7..5199f8a36 100644
--- a/.bkit/core/engine/ledgers/telemetry.ts
+++ b/.bkit/core/engine/ledgers/telemetry.ts
@@ -655,18 +655,21 @@ export const CONTEXT_HOSTS: ReadonlySet<string> = new Set([
   "claude-code",
   "antigravity",
   "opencode",
+  "codex",
 ]);
 
 /**
- * The run's subagents, per agent type: `runs` = subagents of that type with a model call in
- * the run, `peak` = the largest context (input + cache write + cache read tokens of one model
- * call) any of them reached in it. On Antigravity 2.0 and OpenCode, `byAgent.orchestrator`
- * records the orchestrator conversation's peak context (`input + cacheRead`).
+ * The run's context peaks, per agent type: `runs` = chats of that type with a model call in
+ * the run, `peak` = the largest context of one model call any of them reached in it.
+ * `byAgent.orchestrator` is the run's orchestrator chats: on Claude Code, input + cache write +
+ * cache read of the main chat's calls; on Codex, Antigravity 2.0 and OpenCode, `input +
+ * cacheRead`. Every other key is a subagent type (`unknown` for a name outside
+ * `MODEL_ENTRY_AGENT`); a chat linked to a named chat but not named itself is a subagent.
  * `host` = where the counts came from. On `recommend-once` hosts, the three optional
  * compaction-advice counts record distinct chats in the run.
  */
 export interface ContextBlock {
-  host: "claude-code" | "antigravity" | "opencode";
+  host: "claude-code" | "antigravity" | "opencode" | "codex";
   byAgent: Record<string, { peak: number; runs: number }>;
   compactions?: number;
   compactionRulesRereads?: number;
@@ -2170,7 +2173,7 @@ export function validate(event: unknown): ValidationResult {
         return {
           ok: false,
           reason:
-            "outcome context needs host claude-code|antigravity|opencode and a byAgent object",
+            "outcome context needs host claude-code|antigravity|opencode|codex and a byAgent object",
         };
       }
       for (const [agent, a] of Object.entries(byAgent)) {
diff --git a/.bkit/core/engine/shared/chats.test.ts b/.bkit/core/engine/shared/chats.test.ts
index 868c3c1f5..11687a091 100644
--- a/.bkit/core/engine/shared/chats.test.ts
+++ b/.bkit/core/engine/shared/chats.test.ts
@@ -989,11 +989,18 @@ type Gen = {
   cacheRead: number;
   thinking?: number;
   steps: number[];
+  /** Raw bytes written as the packed field 2, replacing the encoded step indices. */
+  rawRun?: Buffer;
 };
 
 function agyDb(
   file: string,
-  { steps = [] as Step[], gens = [] as Gen[], parentSummary = "" } = {},
+  {
+    steps = [] as Step[],
+    gens = [] as Gen[],
+    parentSummary = "",
+    packed = false,
+  }: { steps?: Step[]; gens?: Gen[]; parentSummary?: string; packed?: boolean } = {},
 ) {
   fs.mkdirSync(path.dirname(file), { recursive: true });
   const db = new DatabaseSync(file);
@@ -1029,7 +1036,10 @@ function agyDb(
       [4, pb(...usageFields)],
       ...g.steps.map((s): Field => [2, s]),
     ];
-    gen.run(i, pb([1, pb(...inner)], ...g.steps.map((s): Field => [2, s])));
+    const stepFields: Field[] = packed
+      ? [[2, g.rawRun ?? Buffer.concat(g.steps.map(varint))]]
+      : g.steps.map((s): Field => [2, s]);
+    gen.run(i, pb([1, pb(...inner)], ...stepFields));
   });
   db.close();
 }
@@ -1100,6 +1110,36 @@ describe("shared/chats: Antigravity", () => {
     expect(got.map((r) => r.time)).toEqual([ms(1), ms(4)]);
   });
 
+  it("readChat times an Antigravity model call from packed step indices in gen_metadata", async () => {
+    agyDb(agyFile("antigravity", "ag-packed"), {
+      packed: true,
+      steps: [
+        { idx: 0, type: 14 },
+        { idx: 1, type: 15, time: 7 },
+        { idx: 2, type: 15, time: 9 },
+      ],
+      gens: [
+        // One packed run of two step indices: the call takes its first step's time.
+        { model: "gemini-3.8-flash", input: 10, output: 1, cacheRead: 5, steps: [1, 2] },
+        // A packed run cut short in the middle of a varint gives no index, and no throw.
+        {
+          model: "gemini-3.8-flash",
+          input: 20,
+          output: 1,
+          cacheRead: 5,
+          steps: [],
+          rawRun: Buffer.from([0x81]),
+        },
+      ],
+    });
+    const [entry] = await list("antigravity");
+    const got = calls((await read(entry)).main);
+    expect(got).toHaveLength(2);
+    expect(got[0].time).toBe(ms(7));
+    expect(got[1].time).toBeNull();
+    expect(got[1].tokens).toMatchObject({ input: 20 });
+  });
+
   const brief = (text: string) => pb([114, pb([4, pb([3, "ag-spawner"], [4, text])])]);
   const childSteps = (text: string): Step[] => [
     { idx: 0, type: 14 },
diff --git a/.bkit/core/engine/shared/chats.ts b/.bkit/core/engine/shared/chats.ts
index aed8b71d3..594dac18a 100644
--- a/.bkit/core/engine/shared/chats.ts
+++ b/.bkit/core/engine/shared/chats.ts
@@ -1629,6 +1629,25 @@ function agyMetaOrNull(db: DatabaseSync, id: string): AgyMeta | null {
   }
 }
 
+/** The varints of a packed repeated field; a run cut short in a varint gives none. */
+function packedVarints(buf: Buffer): number[] {
+  const out: number[] = [];
+  let i = 0;
+  while (i < buf.length) {
+    let r = 0;
+    let s = 1;
+    let x: number;
+    do {
+      if (i >= buf.length) return [];
+      x = buf[i++];
+      r += (x & 0x7f) * s;
+      s *= 128;
+    } while (x & 0x80);
+    out.push(r);
+  }
+  return out;
+}
+
 function agyRecords(
   file: string | null,
   rootDir: string,
@@ -1654,7 +1673,7 @@ function agyRecords(
       if (!b) continue;
       const { model, effort } = splitModel(pbStr(b, "1.19"), pbStr(b, "1.21"));
       const time = pbAll(b, "2")
-        .filter((v): v is number => typeof v === "number")
+        .flatMap((v) => (typeof v === "number" ? [v] : packedVarints(v)))
         .map((idx) => stepTime.get(idx))
         .find((t) => t !== undefined && Number.isFinite(t));
       const input = nonNegSafeInt(pbNum(b, "1.4.2"));
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 1c333ea48..177200737 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -201,3 +201,7 @@
 {"schema":3,"ts":1797593366178,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":22,"lastConfirmed":1797593366178}
 {"schema":3,"ts":1797640720316,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":1}
 {"schema":3,"ts":1797640721037,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"plan comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":3,"lastConfirmed":1797640721037}
+{"schema":3,"ts":1797647648311,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":23,"lastConfirmed":1797647648311}
+{"schema":3,"ts":1797647649359,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":2,"lastConfirmed":1797647649359}
+{"schema":3,"ts":1797647649883,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"plan comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":4,"lastConfirmed":1797647649883}
+{"schema":3,"ts":1797650034265,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":13,"lastConfirmed":1797650034265}
diff --git a/.bkit/jsonl.md b/.bkit/jsonl.md
index 3b60d7e90..35cc9c588 100644
--- a/.bkit/jsonl.md
+++ b/.bkit/jsonl.md
@@ -151,14 +151,14 @@ These blocks have the same name and the same shape on `outcome` and `run`:

<!-- prettier-ignore -->
 | Kind | Fields (beyond the top section) |
 | --- | --- |
 | `counter` | `summary`, `run:{parentSha}`, `counter:{name, value:number, source:"model-self-report"\|"shell-bus"}`. |
-| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"\|"failed"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing; `failed` = run terminated by `bkit workflows fail`), `cause?:"max-attempts"\|"rebase-conflict"\|"deferred-blocked"\|"ci-failed"\|"lock-failed"\|"summary-failed"\|"step-error"`, required when and only when `ending` is `"failed"`, `failedStep?:string` (failing step name), present only when `ending` is `"failed"`, `testsLock?:{slots:number\|null, heldMinutes, waitMinutes, giveUps}`, `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `compactions?:number` and `compactionRulesRereads?:number` (non-negative integers, `compactionRulesRereads <= compactions`), `context?:{host:"claude-code"\|"antigravity"\|"opencode", byAgent:{<agent type>:{peak, runs}}, compactions?:number, compactionRulesRereads?:number, windowCrossedAdvised?:number, windowCrossedUnadvised?:number, sizeUnreadable?:number}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0 and OpenCode, `byAgent.orchestrator` holds `runs` = conversations with a model call in the run and `peak` = largest input + cache read tokens of one model call, read from Antigravity's `conversations/<conversationId>.db` or `brain/<conversationId>/.system_generated/logs/transcript.jsonl` (`PLANNER_RESPONSE` calls) under `~/.gemini/antigravity`, `~/.gemini/antigravity-cli`, `~/.gemini/antigravity-ide` and `ANTIGRAVITY_APP_DATA_DIR`, or from OpenCode's `opencode.db` `session_message` rows, across the closing conversation and every conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; on `recommend-once` hosts (`antigravity` without `AGY_CLI_AUTO_COMPACT_OVERRIDE`, `opencode`), `windowCrossedAdvised`, `windowCrossedUnadvised` and `sizeUnreadable` are non-negative integer per-chat-fingerprint counts for the run, and an unreadable-only run still emits `context` with `byAgent: {}`; absent on Cursor (local Cursor files hold no per-call token counts), on other unmeasured hosts or with no data; `bkit stats` judges peaks against 160,000 tokens and ignores empty `byAgent` runs in agent peak counts), `models?:[{role:"main"\|"subagent", host, model, effort, agent, source:"read"\|"matched"\|"configured"}]` (one `main` entry per chat of the run, with the model and effort of most of its model calls in the run, a tie to the later call, and one `subagent` entry per subagent chat with a model call in the run, with its agent; `read` = a chat the run's `session` status rows or the closing chat name, `matched` = a chat in the run's repo that starts the run's workflow for the run's issue at a time inside the run, searched on the hosts the run's `session` status rows or the closing chat name, or on Claude Code and Codex only when they name none, `configured` = an agent call in a main chat whose subagent chat was not read, from the agent file bkit installed for that host; `host` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`, from the chat, else from a `session` status row naming a host whose chat was not read; a `session` row with `platform` `unknown` gives no entry; `model`, `effort` and `agent` are `null` when the host's files do not hold them; `agent` is letters, digits and `._:-` of 1-128 characters, and `model` and `effort` are printable ASCII of 1-128 characters: the close writes any other value as `null`, and `validate` refuses a row that holds one; a `configured` entry names its `agent` only when bkit's agent file for it was found; `bkit stats` shows each run's first `main` entry), `unsticks?:{episodes, rows, list:[{episode, commits, effortBefore, effortAfter, modelBefore, modelAfter}]}` (optional manager unstick summary built from active-run `directed-fix` rows with `by: manager`, omitted when zero episodes occurred; `episodes` equals `list.length`, `rows` equals the sum of `commits`, each `commits` is a positive integer, and each string field is printable ASCII of 1-128 characters), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
+| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"\|"failed"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing; `failed` = run terminated by `bkit workflows fail`), `cause?:"max-attempts"\|"rebase-conflict"\|"deferred-blocked"\|"ci-failed"\|"lock-failed"\|"summary-failed"\|"step-error"`, required when and only when `ending` is `"failed"`, `failedStep?:string` (failing step name), present only when `ending` is `"failed"`, `testsLock?:{slots:number\|null, heldMinutes, waitMinutes, giveUps}`, `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `compactions?:number` and `compactionRulesRereads?:number` (non-negative integers, `compactionRulesRereads <= compactions`), `context?:{host:"claude-code"\|"codex"\|"antigravity"\|"opencode", byAgent:{<agent type>:{peak, runs}}, compactions?:number, compactionRulesRereads?:number, windowCrossedAdvised?:number, windowCrossedUnadvised?:number, sizeUnreadable?:number}` (all four token-reporting hosts (Claude Code, Codex, Antigravity 2.0, OpenCode) record `byAgent.orchestrator` plus one entry per subagent type; `runs` = chats of that type with a model call in the run, `peak` = largest context of one model call in the run; a subagent name outside `MODEL_ENTRY_AGENT` or missing is filed under `unknown`; on Claude Code the orchestrator is read from the main transcript of the closing chat and of every chat the run's `session` status rows name, as input + cache write + cache read, and each subagent from its transcript; on Codex, Antigravity 2.0 and OpenCode, the orchestrator is each chat the run names (else the entry's root) and every other linked member is a subagent, except that a root the run does not name is left out when one of its members is named, with `peak` = largest input + cache read tokens of one model call (Codex: `last_token_usage.input_tokens`) read from Codex rollouts under `$CODEX_HOME/sessions` and `archived_sessions`, Antigravity's `conversations/<conversationId>.db` or `brain/<conversationId>/.system_generated/logs/transcript.jsonl` (`PLANNER_RESPONSE` calls) under `~/.gemini/antigravity`, `~/.gemini/antigravity-cli`, `~/.gemini/antigravity-ide` and `ANTIGRAVITY_APP_DATA_DIR`, or from OpenCode's `opencode.db` `session_message` rows, across the closing conversation and every conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; on `recommend-once` hosts (`antigravity` without `AGY_CLI_AUTO_COMPACT_OVERRIDE`, `opencode`), `windowCrossedAdvised`, `windowCrossedUnadvised` and `sizeUnreadable` are non-negative integer per-chat-fingerprint counts for the run, and an unreadable-only run still emits `context` with `byAgent: {}`; absent on Cursor (local Cursor files hold no per-call token counts), on other unmeasured hosts or with no data; `bkit stats` judges peaks against 160,000 tokens and ignores empty `byAgent` runs in agent peak counts), `models?:[{role:"main"\|"subagent", host, model, effort, agent, source:"read"\|"matched"\|"configured"}]` (one `main` entry per chat of the run, with the model and effort of most of its model calls in the run, a tie to the later call, and one `subagent` entry per subagent chat with a model call in the run, with its agent; `read` = a chat the run's `session` status rows or the closing chat name, `matched` = a chat in the run's repo that starts the run's workflow for the run's issue at a time inside the run, searched on the hosts the run's `session` status rows or the closing chat name, or on Claude Code and Codex only when they name none, `configured` = an agent call in a main chat whose subagent chat was not read, from the agent file bkit installed for that host; `host` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`, from the chat, else from a `session` status row naming a host whose chat was not read; a `session` row with `platform` `unknown` gives no entry; `model`, `effort` and `agent` are `null` when the host's files do not hold them; `agent` is letters, digits and `._:-` of 1-128 characters, and `model` and `effort` are printable ASCII of 1-128 characters: the close writes any other value as `null`, and `validate` refuses a row that holds one; a `configured` entry names its `agent` only when bkit's agent file for it was found; `bkit stats` shows each run's first `main` entry), `unsticks?:{episodes, rows, list:[{episode, commits, effortBefore, effortAfter, modelBefore, modelAfter}]}` (optional manager unstick summary built from active-run `directed-fix` rows with `by: manager`, omitted when zero episodes occurred; `episodes` equals `list.length`, `rows` equals the sum of `commits`, each `commits` is a positive integer, and each string field is printable ASCII of 1-128 characters), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
 | `compliance` | `summary`, `run:{parentSha}`, `rule:{id, verdict:"pass"\|"fail"\|"n/a", evidence?}` (`evidence` on fail rows). |
 | `friction` | `key`, `category` (§ Categories), `scope:"bkit-repo"\|"consumer"\|"universal"`, `severity`, `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append; see § Updating a Row), `confidence?:number`, `lastConfirmed?:number`, `recurrenceCount?:number`. |
 | `deferral` | `key`, `type:"issue"\|"feature"`, `category` (§ Categories), `severity`, `reason` (§ Deferral Reason), `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"?` (default `OPEN` on append). |
 | `failure` | `key`, `category?` (§ Categories; `"testing"` = flaky / intermittent test), `summary`, `severity`, `description`, `rootCause?`, `remediation?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append). |
 | `knowledge` | `key`, `summary`, `description?`, `rootCause?`, `remediation?`, `status:"ACTIVE"\|"SUPERSEDED"?`. |
 | `decision` | `key`, `summary`, `description?`, `rationale?`, `alternatives?`, `status:"ACTIVE"\|"SUPERSEDED"?`, `decided?:{by, step?, goal?}` (`by` `owner` or `agent`, filled by the engine from the writer; `step` the `Decision order` step; `goal` the deciding goal at step 6). |
-| `chat` | `key` (`<platform>:<session id>`), `summary`; `bkit` adds `versionSource:"repo-history"\|"prompt"\|"none"` (`prompt` = an expanded workflow command's managed marker), `via` (`command` / `subagent`; empty = no bkit; `command` only when the chat ran a `/bkit-*` command itself), `workflows`, `prompts` (bkit prompt families, audit and utility included), `cli:{total, byVerb}`; `session:{platform, id, hostVersion?, entrypoint?, prompts}` (`platform` `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`; `prompts` = messages the human typed); `time:{start, end, totalMinutes, activeMinutes, spans, lastActivity}` (`ts` = `end`; `spans` = `[[startMs,endMs]]`, chat + subagents, split at gaps over 5 min; `activeMinutes` = their sum; `lastActivity` = last write to the chat's files); `issue:{id, all, mentioned, source:"command"\|"summary"\|"mention"\|"none"}` (fingerprints; named only in the host's summary of an earlier chat → `summary`); `run:{parentShas}` (printed by `bkit workflows close` — exact join to `run.parentSha`); `effort` (turns per level); `usage:{total:{turns, tokens, context:{start,peak}, compactions, compactionRulesRereads?}, main:{turns, tokens, context:{peak}, compactions, compactionRulesRereads?, mix}, byModel:{<model>:{turns, tokens}}, byRun:{<run key>:{main:{turns, tokens}, agents:{turns, tokens}}}\|null}` (`tokens` = `{input, cacheWrite, cacheRead, output, outputEst, read}`, `read` = the three sent types; `compactionRulesRereads` = compactions followed by a `.agents/rules.md` read before the next compaction, `<= compactions` and summed across `main` and `agents.byAgent[*].usage`; `mix` = calls by kind `{read, edit, grep, shellRead, shellList, tests, serena}`; `byRun` = the chat's model calls per run it worked on — a run's `session` rows name the chat, or same repo, the run's issue in `issue.all` and overlapping time — each call to the run whose first-to-last status row window holds its time, the later-started run when two do; `{}` = no run, `null` = a call has no time, e.g. Antigravity, Cursor); `agents:{total:{n, errors}, byAgent:{<agent type>:{n, errors, instances:[{turns, contextPeak, contextAt10}], usage, mix, planReads:{full, partial}}}}` (`contextAt10` = context read by the instance's 10th model call, `null` under 10; `planReads` = reads of a `docs/plans/<YYYYMM>/<FID>-plan(-N).md` file, `partial` = a line range or `sed` / `head` / `tail`); `tools:{total:{calls, errors}, byTool:{<tool>:{calls, errors, byCategory?}}, filesRead}`; `scan:{files, bytes, settled, tokensRecorded}` (`settled` = unchanged for the settle window, `false` = open: counted and marked, not in medians; `tokensRecorded` false = host records none, e.g. Cursor). New same-`key` row when `scan.bytes` or `scan.settled` changes, or the stored row has no `usage.byRun`. `schema: 2` chat rows hold `ctx` / `ctxPeak`; readers rename them to `context` / `contextPeak`. `repo` and issues are fingerprints: `fp:` + 12 hex of sha256(`owner/repo` / `owner/repo#N`); no paths, branch names or prompt text. Field reference: the script's header. |
+| `chat` | `key` (`<platform>:<session id>`), `summary`; `bkit` adds `versionSource:"repo-history"\|"prompt"\|"none"` (`prompt` = an expanded workflow command's managed marker), `via` (`command` / `subagent`; empty = no bkit; `command` only when the chat ran a `/bkit-*` command itself), `workflows`, `prompts` (bkit prompt families, audit and utility included), `cli:{total, byVerb}`; `session:{platform, id, hostVersion?, entrypoint?, prompts}` (`platform` `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`; `prompts` = messages the human typed); `time:{start, end, totalMinutes, activeMinutes, spans, lastActivity}` (`ts` = `end`; `spans` = `[[startMs,endMs]]`, chat + subagents, split at gaps over 5 min; `activeMinutes` = their sum; `lastActivity` = last write to the chat's files); `issue:{id, all, mentioned, source:"command"\|"summary"\|"mention"\|"none"}` (fingerprints; named only in the host's summary of an earlier chat → `summary`); `run:{parentShas}` (printed by `bkit workflows close` — exact join to `run.parentSha`); `effort` (turns per level); `usage:{total:{turns, tokens, context:{start,peak}, compactions, compactionRulesRereads?}, main:{turns, tokens, context:{peak}, compactions, compactionRulesRereads?, mix}, byModel:{<model>:{turns, tokens}}, byRun:{<run key>:{main:{turns, tokens}, agents:{turns, tokens}}}\|null}` (`tokens` = `{input, cacheWrite, cacheRead, output, outputEst, read}`, `read` = the three sent types; `compactionRulesRereads` = compactions followed by a `.agents/rules.md` read before the next compaction, `<= compactions` and summed across `main` and `agents.byAgent[*].usage`; `mix` = calls by kind `{read, edit, grep, shellRead, shellList, tests, serena}`; `byRun` = the chat's model calls per run it worked on — a run's `session` rows name the chat, or same repo, the run's issue in `issue.all` and overlapping time — each call to the run whose first-to-last status row window holds its time, the later-started run when two do; `{}` = no run, `null` = a call has no time, e.g. Cursor, or an Antigravity call naming no step with a time); `agents:{total:{n, errors}, byAgent:{<agent type>:{n, errors, instances:[{turns, contextPeak, contextAt10}], usage, mix, planReads:{full, partial}}}}` (`contextAt10` = context read by the instance's 10th model call, `null` under 10; `planReads` = reads of a `docs/plans/<YYYYMM>/<FID>-plan(-N).md` file, `partial` = a line range or `sed` / `head` / `tail`); `tools:{total:{calls, errors}, byTool:{<tool>:{calls, errors, byCategory?}}, filesRead}`; `scan:{files, bytes, settled, tokensRecorded}` (`settled` = unchanged for the settle window, `false` = open: counted and marked, not in medians; `tokensRecorded` false = host records none, e.g. Cursor). New same-`key` row when `scan.bytes` or `scan.settled` changes, or the stored row has no `usage.byRun`. `schema: 2` chat rows hold `ctx` / `ctxPeak`; readers rename them to `context` / `contextPeak`. `repo` and issues are fingerprints: `fp:` + 12 hex of sha256(`owner/repo` / `owner/repo#N`); no paths, branch names or prompt text. Field reference: the script's header. |
 | `run` | `key` (`<fid>:<workflow>:<start>`), `summary`; `run:{fid, issue, n, parentSha, parentShas}` (`fid` = fingerprint of `owner/repo:<FID>`; `issue` = fingerprint of the FID's leading number, else `null`; `n` = nth run of that workflow in the log; `parentSha` = its last `workflow-done` row's, else its last close step's, else `null` — exact join to the run's `outcome` / `counter` / `compliance`; `parentShas` = every commit its status rows name); `time:{start, end, totalMinutes, activeMinutes, activeFrom:{chats,bytes}, lastActivity}` (first / last status row; `activeMinutes` = run time inside the spans of counted chats naming its issue by command or summary, `null` = none yet; `lastActivity` = log's last row, after-end rows included); `ending:"done"\|"close-failed"\|"failed"\|"decision-pause"\|"stopped"\|"held"` (last end row; `held` = the last `workflow-done` row says `ending: held`; `close-failed` = after `workflow-done` only the close failed: last close's CI dispatch `unresolved`, or a `workflow-failed` row with no close after it; no end row → `decision-pause` while a `build-decision-*.md`'s computed `Status` is `OPEN`, read from the decision file's `decision-counts` and `decision-answer` rows, else `stopped`); `ci`, `steps` (with `activeMinutes`), `lines` (build, debug), `plan` (a feature's last plan run), `build` (build) — § Shared Blocks; `owner:{waitBeforeMinutes, total:{stops, minutes}, stops:[{minutes, open, reason}]}` (owner waits from `owner-pause` → next `owner-answer` status rows, pauses before an answer joined into one stop; `open` = no answer yet, `minutes: null`; `reason` `decision` / `grill` / `draft`; `waitBeforeMinutes` = the same log's previous run's last row to this run's first, `null` for the first); `usage:{total, main, agents}\|null` (each `{turns, tokens}`; sum of the matched chats' `usage.byRun[key]`; `null` = no chat matched, or one has no `byRun`); `scan:{rows, afterEnd, settled}` (`afterEnd` = rows after the end row, e.g. a hand rewind, or the `engine-call` / `completeness` rows the engine journals after a terminator, which add to `afterEnd` and `scan.rows` with no rewind; `settled` = last row older than the settle window). `ts` = scan time. New same-`key` row when `scan.rows`, `time.activeFrom`, `scan.settled`, `usage` or `owner` changes. No limits applied; no FID text, paths or branch names. |
 | `feature` | `key` (the FID), `category` (§ Categories), `summary`, `description`, `status:"DESIGNED"\|"PLANNED"\|"BUILT"\|"DEBUGGED"\|"SHIPPED"\|"ABANDONED"` (required — no severity; see `docs/roadmap.md`), `shippedAt:number?` (§ Ship Date). |
 
diff --git a/.bkit/providers.md b/.bkit/providers.md
index acfa56613..5fd0d906b 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -95,7 +95,7 @@ network.enabled = true
 | Install layout | the whole host is a workspace plugin at `.agents/plugins/bkit/` (`plugin.json` + `skills/` + `agents/` + `hooks.json` + `hooks/`) — Antigravity's own packaging surface, activated per project. `.agents/` root stays the dedicated Codex install. Optional `"$schema"` in `plugin.json` and `"statusMessage"` on hook entries in `hooks.json` are ignored by Antigravity and kept harmlessly. |
 | Workflows = skills at `.agents/plugins/bkit/skills/bkit-<workflow>/SKILL.md` | Antigravity auto-discovers a workspace plugin's `skills/`, and each plugin skill appends `(Antigravity)` to its description. Codex's workflow skills stay at `.agents/skills/bkit-*/` with `(Codex)` descriptions and a top-of-file redirect banner pointing Antigravity sessions to `.agents/plugins/bkit/skills/`; with both hosts installed Antigravity's selector lists both sets (accepted; `antigravity-codex-skill-overlap` advisory names which to pick). |
 | Prompt files + native `invoke_subagent` / `swarm` | prompts at `.agents/plugins/bkit/agents/*.md` — frontmatter `name`/`description`, model pin from § Models `Google` column (defaulting all 40 roles to `gemini-4-neon`, with `gemini-4-carbon` and `gemini-4-hydrogen` available via `google` overrides), `effort` from § Effort `Antigravity` column (clamped to each model's top rung), `tools:` respelled to Antigravity tool names. Antigravity custom-agent frontmatter accepts only model tiers (`inherit\|flash_lite\|flash\|pro`), rejects specific model IDs (`gemini-4-*`), and defaults to read-only when `tools:` is omitted; furthermore `Model: "pro"` resolves to `gemini-4-hydrogen-tiered-xhigh` (a downgrade from Carbon and Neon). `agy agents` therefore prints empty, while `.agents/plugins/bkit/agents/*.md` remain read-by-path role prompts. Workflow skills use one effective-pin delegation rule across fresh dispatches, retries and re-asks: resolve `model:` and `effort:` from `.agents/plugins/bkit/agents/<name>.md` with any explicit dispatch pin taking precedence; spawn privately via `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`) only when the session matches both model and effort; otherwise spawn via the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`, repeating `<model>-<effort>` in the brief, then `kill` once reported), and if `swarm` is unavailable report which `<model>-<effort>` could not be started and leave the role pending instead of silently falling back. Each spawned subagent reads and follows its `.agents/plugins/bkit/agents/<name>.md` prompt file in a fresh conversation with no parent history, its own `conversationId`, and the active IDE or App 2.0 tool set plus MCP servers. `run_command` starts every call in a fresh shell (no persistent `cd`), so workflow skills rewrite the persistent-cwd note and instruct worktree commands to prefix `cd "{WORKTREE_PATH}" && ...`. |
-| Session + context telemetry | Antigravity 2.0 exports `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` (fallback `~/.gemini/antigravity`) to `run_command` subprocesses. `bkit workflows start` records the conversation's `antigravity` `session` fingerprint in `status.jsonl`, and `bkit workflows close` reads `PLANNER_RESPONSE` entries (`input_tokens + cache_read_tokens`, `created_at` in the run window) from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` (plus any Antigravity conversation named in the run's `session` rows) into `outcome.context` (`host: "antigravity"`, `byAgent.orchestrator`). Child subagent conversations live in separate top-level `brain/<id>` folders and are not rolled up at close. |
+| Session + context telemetry | Antigravity 2.0 exports `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` (fallback `~/.gemini/antigravity`) to `run_command` subprocesses. `bkit workflows start` records the conversation's `antigravity` `session` fingerprint in `status.jsonl`, and `bkit workflows close` reads `PLANNER_RESPONSE` entries (`input_tokens + cache_read_tokens`, `created_at` in the run window) from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` (plus any Antigravity conversation named in the run's `session` rows) into `outcome.context` (`host: "antigravity"`, `byAgent.orchestrator`). Subagent conversations linked to a chat by its spawner field in the `.db` roll up under that chat and are recorded per agent type in `byAgent`; a conversation known only by its transcript has no spawner link, stays its own entry and is not rolled up. |
 
 > **Antigravity tool names differ from Claude's (and across IDE/CLI vs App 2.0).** Prompt frontmatter (`applyAntigravityPrompt` / `antigravityToolsBlock` in `.bkit/core/engine/render/hosts.ts`) maps `Read`→`view_file`, `Write`→`write_to_file`, `Edit`→`replace_file_content`, `Bash`→`run_command`, `Grep`→`grep_search`, `Glob`→`list_dir`, `WebSearch`→`search_web`, `WebFetch`→`read_url`, and keeps `mcp__<server>__<tool>` unchanged. Antigravity App 2.0 names file tools `read_file` (`Path`, `StartLine`, `EndLine`, `ByteOffset`), `write_file` (`Path`) and `edit_file` (`Path`), while Antigravity IDE/CLI uses `view_file` (`AbsolutePath`), `write_to_file` (`TargetFile`), `replace_file_content` (`TargetFile`) and `multi_replace_file_content` (`TargetFile`); both use `run_command` (`CommandLine`).
 >
@@ -718,7 +718,7 @@ At `bkit steps finish`, bkit resolves the calling host surface (`hostChat` platf
 | Antigravity IDE (pre-2.0) | `recommend-once` | `antigravity:false` | `transcript.jsonl` tail (`PLANNER_RESPONSE` `input_tokens + cache_read_tokens`) | `/compact` | Pre-2.0 builds are unverified. bkit records `sizeUnreadable` when no readable transcript exists. |
 | Antigravity subagents and swarm workers | `limitation` | `unknown:false` | Excluded | none | Workers never run step verbs, and only a human can run `/compact`. |
 | OpenCode | `recommend-once` | `opencode:false` | `opencode.db` `session_message` (`tokens.input + tokens.cache.read`) | `/compact` or `/summarize` | Live reads reflect the latest completed assistant turn, which is one call behind during a tool call. |
-| Cursor (CLI and IDE) | `limitation` | `cursor:false` | No local token count | `/summarize` | Local Cursor files hold no token counts, and `stop` hook follow-ups reach the model as plain text. Cursor IDE is unverified. |
+| Cursor (CLI and IDE) | `limitation` | `cursor:false` | No local token count | `/summarize` | Local Cursor files hold no token counts, and `stop` hook follow-ups reach the model as plain text. Cursor IDE is unverified. `bkit workflows close` writes no `outcome.context`. |
 | Unknown or undetected host | `limitation` | `unknown:false` | None | none | Unidentified host surfaces emit no recommendation and fail open. |
 
 **Nested shell inheritance:** When another host runs inside a Claude Code shell, `hostChat` drops the inherited `CLAUDE_CODE_SESSION_ID` only if a recognised inner host process sits above `claude` in process ancestry. Otherwise it classifies the run as `claude-code` (`native`) and skips advice.
diff --git a/.bkit/version b/.bkit/version
index 831ae0e87..59607d633 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -207,8 +207,8 @@
     ".bkit/cloud.md": "fd3f9d6b81e4c9665e7722525c0c8c1c97b6b6f8497607a22331c710a757f4d1",
     ".bkit/comparison.md": "b4592c68b02e3071c12f11f6079c6a9aa0122a0decf027c3d5f769c0197d8f5f",
     ".bkit/install.md": "40e27ea41e0847f0e3f8e4725e76f7b15a0d83c51ce3911846c85b12b306000e",
-    ".bkit/jsonl.md": "8237330748c04c0b5398c4adb64970cd5e61f62dacd2b934561ba8ea61e43520",
-    ".bkit/providers.md": "e51645ac35889fbd03b4fbb9836b14d75674155e4498161ffcdc65c68dfc13f3",
+    ".bkit/jsonl.md": "75733f3a29a2f5e787638147aaf817da66def6e98694c4c432cce03d591922d6",
+    ".bkit/providers.md": "e37df7657af1be4a2b66492a435edc05b2364ff1a1c7ab83925a0114828552c6",
     ".bkit/prompts.md": "108c15cf657baa4f62959b9e2353233146f9981d78cc08b2675f043f86f1e024",
     ".bkit/trackers.md": "92e42a80742345388d0b9510e4520f44562eba1e77e715c45eacb5bfab1684a2",
     ".bkit/workflows.md": "045c8c846150b4c814fa36c058c0757332d0275c50b8008732a43e5274c8e231",
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index 79d7fc1e7..25e4cc7da 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -528,7 +528,7 @@ export function antigravityTranscripts(env) {
 }
 /**
  * The transcripts the close reads for context peaks: the closing chat's id goes to
- * `agentContextBlock` only when `chat` (`hostChat`) names Claude Code, Antigravity 2.0, or
+ * `agentContextBlock` only when `chat` (`hostChat`) names Claude Code, Codex, Antigravity 2.0, or
  * OpenCode, so a chat-id variable inherited from an outer host's shell names no closing chat.
  */
 export function contextSource(env, chat) {
@@ -540,6 +540,7 @@ export function contextSource(env, chat) {
         ...(chat.platform === "opencode" && chat.id !== undefined
             ? { opencodeSessionId: chat.id }
             : {}),
+        ...(chat.platform === "codex" && chat.id !== undefined ? { codexThreadId: chat.id } : {}),
         ...(appDataDir === undefined ? {} : { appDataDir }),
         ...(overrideSet ? { overrideSet: true } : {}),
     };
@@ -773,7 +774,8 @@ export function runHosts(rows) {
  * Skips `model-call` records with `tokens: null` (or `tokens.input === null` on `antigravity`/
  * `opencode`), counting them in `tokenless` so `no-tokens` chats classify as `sizeUnreadable`
  * instead of `peak: 0`. Computes `input + cacheRead` for `antigravity` and `opencode` (matching
- * live readers) and `input + cacheWrite + cacheRead` for `claude-code`.
+ * live readers) and for `codex` (whose `input` excludes the cached tokens), and
+ * `input + cacheWrite + cacheRead` for `claude-code`.
  */
 function callsInRun(records, startMs, endMs, host) {
     const calls = [];
@@ -856,6 +858,13 @@ function hostContextBlock(host, startMs, endMs, src, chatId, wanted, log, compac
     const byAgent = {};
     const peakBySession = new Map();
     const entrySessions = new Set();
+    const add = (key, peak) => {
+        const a = (byAgent[key] ??= { peak: 0, runs: 0 });
+        a.runs++;
+        a.peak = Math.max(a.peak, peak);
+    };
+    const agentKey = (agent) => agent !== null && MODEL_ENTRY_AGENT.test(agent) ? agent : "unknown";
+    let untimedLogged = false;
     for (const entry of entries) {
         if (host === "claude-code") {
             let chat;
@@ -866,22 +875,24 @@ function hostContextBlock(host, startMs, endMs, src, chatId, wanted, log, compac
                 log?.(`[bkit-telemetry] ${host} chat not read: ${err.message}`);
                 continue;
             }
+            const main = callsInRun(chat.main, startMs, endMs, host);
+            if (main.calls.length > 0)
+                add("orchestrator", Math.max(...main.calls.map(([, c]) => c)));
             for (const sub of chat.subs) {
                 const inRun = callsInRun(sub.records, startMs, endMs, host);
                 if (inRun.calls.length === 0)
                     continue;
-                const peak = Math.max(...inRun.calls.map(([, c]) => c));
-                const a = (byAgent[sub.agent || "unknown"] ??= { peak: 0, runs: 0 });
-                a.runs++;
-                a.peak = Math.max(a.peak, peak);
+                add(agentKey(sub.agent), Math.max(...inRun.calls.map(([, c]) => c)));
             }
             continue;
         }
+        const root = entry.members[0];
         const matched = entry.members.filter((m) => linkedSessions.has(chatFingerprint(host, m.id)));
-        const membersToRead = matched.length > 0 ? matched : entry.members.length > 0 ? [entry.members[0]] : [];
-        for (const member of membersToRead) {
-            const fp = chatFingerprint(host, member.id);
-            entrySessions.add(fp);
+        const orchestrators = matched.length > 0 ? matched : root === undefined ? [] : [root];
+        for (const member of entry.members) {
+            const isOrchestrator = orchestrators.includes(member);
+            if (!isOrchestrator && member === root)
+                continue;
             let records;
             try {
                 records = member.read();
@@ -891,13 +902,26 @@ function hostContextBlock(host, startMs, endMs, src, chatId, wanted, log, compac
                 continue;
             }
             const inRun = callsInRun(records, startMs, endMs, host);
-            if (inRun.calls.length === 0)
+            if (isOrchestrator) {
+                const fp = chatFingerprint(host, member.id);
+                entrySessions.add(fp);
+                if (inRun.calls.length === 0)
+                    continue;
+                const peak = Math.max(...inRun.calls.map(([, c]) => c));
+                add("orchestrator", peak);
+                peakBySession.set(fp, Math.max(peakBySession.get(fp) ?? 0, peak));
                 continue;
-            const peak = Math.max(...inRun.calls.map(([, c]) => c));
-            const a = (byAgent.orchestrator ??= { peak: 0, runs: 0 });
-            a.runs++;
-            a.peak = Math.max(a.peak, peak);
-            peakBySession.set(fp, Math.max(peakBySession.get(fp) ?? 0, peak));
+            }
+            if (inRun.calls.length > 0) {
+                add(agentKey(member.agent), Math.max(...inRun.calls.map(([, c]) => c)));
+            }
+            else if (!untimedLogged) {
+                const calls = records.filter((r) => r.kind === "model-call");
+                if (calls.length > 0 && calls.every((r) => r.time === null)) {
+                    untimedLogged = true;
+                    log?.(`[bkit-telemetry] ${host} subagent chat has no timed model calls; left out of outcome.context`);
+                }
+            }
         }
     }
     const overrideSet = compaction?.overrideSet ?? src.overrideSet ?? false;
@@ -957,11 +981,17 @@ function hostContextBlock(host, startMs, endMs, src, chatId, wanted, log, compac
     };
 }
 /**
- * The run's context peaks per agent type, from the chats `shared/chats.ts` reads:
- * - Claude Code: each subagent chat of a linked chat, under its agent type (`unknown` without
- *   one); context = input + cache-write + cache-read tokens.
- * - Antigravity 2.0 and OpenCode: each linked conversation's model calls under
- *   `byAgent.orchestrator`; context = input + cache-read tokens.
+ * The run's context peaks per agent type, from the chats `shared/chats.ts` reads. Each host's
+ * members are the main chat first, then its subagent chats (`unknown` for an agent name that is
+ * missing or outside `MODEL_ENTRY_AGENT`):
+ * - Claude Code: the main chat's calls under `byAgent.orchestrator` (input + cache-write +
+ *   cache-read tokens of the largest call), and each subagent chat under its agent type.
+ * - Codex, Antigravity 2.0 and OpenCode: each chat the run names (else the entry's root) under
+ *   `byAgent.orchestrator`, and every other member under its agent type; context = input +
+ *   cache-read tokens. A member named while the entry's root is not leaves the root out. A
+ *   primary block whose only in-run calls are a subagent's passes `hasAgents` and does not fall
+ *   back.
+ * - Cursor: no block, because local Cursor files hold no per-call token counts.
  * Each model call goes by its own timestamp in [startMs, endMs], across the chat running the
  * close and each chat whose fingerprint `chats` holds (the run's `session` rows). Undefined when
  * no chat is known, no transcript is found or no model call fell in the run (except on
@@ -992,12 +1022,15 @@ export function agentContextBlock(startMs, endMs, src, chats = [], log, hosts =
     const hasLinkedChats = wanted.size > 0 || hasCompactionSessions;
     const named = (host) => hosts.length === 0 || hosts.includes(host) || compactionHosts.has(host);
     const block = (host, chatId) => hostContextBlock(host, startMs, endMs, src, chatId, wanted, log, compaction);
-    const hasAgents = (b) => b !== undefined && Object.keys(b.byAgent).length > 0;
+    const hasAgents = (b) => b !== undefined &&
+        Object.keys(b.byAgent).some((k) => b.host !== "claude-code" || k !== "orchestrator");
+    const orchestratorOnly = (b) => b !== undefined && b.host === "claude-code" && Object.keys(b.byAgent).join() === "orchestrator";
     const pickWithFallback = (primaryHost, primaryId, fallbacks) => {
         const primary = block(primaryHost, primaryId);
         if (hasAgents(primary))
             return primary;
         let fallbackUnreadable;
+        let fallbackOrchestratorOnly;
         if (hasLinkedChats) {
             for (const fb of fallbacks) {
                 if (!named(fb))
@@ -1005,42 +1038,62 @@ export function agentContextBlock(startMs, endMs, src, chats = [], log, hosts =
                 const candidate = block(fb, null);
                 if (hasAgents(candidate))
                     return candidate;
-                if (candidate !== undefined && fallbackUnreadable === undefined) {
+                if (orchestratorOnly(candidate))
+                    fallbackOrchestratorOnly ??= candidate;
+                else if (candidate !== undefined && fallbackUnreadable === undefined) {
                     fallbackUnreadable = candidate;
                 }
             }
         }
-        return primary ?? fallbackUnreadable;
+        return orchestratorOnly(primary)
+            ? (fallbackUnreadable ?? primary)
+            : (primary ?? fallbackUnreadable ?? fallbackOrchestratorOnly);
     };
     if (src.sessionId !== undefined && src.sessionId !== "") {
         if (!SESSION_ID.test(src.sessionId))
             return undefined;
-        return pickWithFallback("claude-code", src.sessionId, ["antigravity", "opencode"]);
+        return pickWithFallback("claude-code", src.sessionId, ["antigravity", "opencode", "codex"]);
     }
     if (src.conversationId !== undefined && src.conversationId !== "") {
         if (!SESSION_ID.test(src.conversationId))
             return undefined;
-        return pickWithFallback("antigravity", src.conversationId, ["claude-code", "opencode"]);
+        return pickWithFallback("antigravity", src.conversationId, [
+            "claude-code",
+            "opencode",
+            "codex",
+        ]);
     }
     if (src.opencodeSessionId !== undefined && src.opencodeSessionId !== "") {
         if (!SESSION_ID.test(src.opencodeSessionId))
             return undefined;
-        return pickWithFallback("opencode", src.opencodeSessionId, ["claude-code", "antigravity"]);
+        return pickWithFallback("opencode", src.opencodeSessionId, [
+            "claude-code",
+            "antigravity",
+            "codex",
+        ]);
+    }
+    if (src.codexThreadId !== undefined && src.codexThreadId !== "") {
+        if (!SESSION_ID.test(src.codexThreadId))
+            return undefined;
+        return pickWithFallback("codex", src.codexThreadId, ["claude-code", "antigravity", "opencode"]);
     }
     if (!hasLinkedChats)
         return undefined;
     let fallbackUnreadable;
-    for (const host of ["claude-code", "antigravity", "opencode"]) {
+    let orchestratorOnlyBlock;
+    for (const host of ["claude-code", "antigravity", "opencode", "codex"]) {
         if (!named(host))
             continue;
         const candidate = block(host, null);
         if (hasAgents(candidate))
             return candidate;
-        if (candidate !== undefined && fallbackUnreadable === undefined) {
+        if (orchestratorOnly(candidate))
+            orchestratorOnlyBlock ??= candidate;
+        else if (candidate !== undefined && fallbackUnreadable === undefined) {
             fallbackUnreadable = candidate;
         }
     }
-    return fallbackUnreadable;
+    return fallbackUnreadable ?? orchestratorOnlyBlock;
 }
 /** The hosts whose chat store is read without copying a database. */
 const COPYLESS_HOSTS = ["claude-code", "codex"];
diff --git a/dist/ledgers/telemetry.js b/dist/ledgers/telemetry.js
index fd58ea81c..58a479892 100644
--- a/dist/ledgers/telemetry.js
+++ b/dist/ledgers/telemetry.js
@@ -317,6 +317,7 @@ export const CONTEXT_HOSTS = new Set([
     "claude-code",
     "antigravity",
     "opencode",
+    "codex",
 ]);
 export const MODEL_ENTRY_ROLES = new Set(["main", "subagent"]);
 export const MODEL_ENTRY_SOURCES = new Set(["read", "matched", "configured"]);
@@ -1370,7 +1371,7 @@ export function validate(event) {
                 !isObj(byAgent)) {
                 return {
                     ok: false,
-                    reason: "outcome context needs host claude-code|antigravity|opencode and a byAgent object",
+                    reason: "outcome context needs host claude-code|antigravity|opencode|codex and a byAgent object",
                 };
             }
             for (const [agent, a] of Object.entries(byAgent)) {
diff --git a/dist/shared/chats.js b/dist/shared/chats.js
index 17da055a1..81f9f02ce 100644
--- a/dist/shared/chats.js
+++ b/dist/shared/chats.js
@@ -1407,6 +1407,25 @@ function agyMetaOrNull(db, id) {
         return skipped(`antigravity chat ${id} metadata not read`, err, null);
     }
 }
+/** The varints of a packed repeated field; a run cut short in a varint gives none. */
+function packedVarints(buf) {
+    const out = [];
+    let i = 0;
+    while (i < buf.length) {
+        let r = 0;
+        let s = 1;
+        let x;
+        do {
+            if (i >= buf.length)
+                return [];
+            x = buf[i++];
+            r += (x & 0x7f) * s;
+            s *= 128;
+        } while (x & 0x80);
+        out.push(r);
+    }
+    return out;
+}
 function agyRecords(file, rootDir, id, agent) {
     return withDbSync(file, (db) => {
         const tables = db ? tableNames(db) : new Set();
@@ -1429,7 +1448,7 @@ function agyRecords(file, rootDir, id, agent) {
                 continue;
             const { model, effort } = splitModel(pbStr(b, "1.19"), pbStr(b, "1.21"));
             const time = pbAll(b, "2")
-                .filter((v) => typeof v === "number")
+                .flatMap((v) => (typeof v === "number" ? [v] : packedVarints(v)))
                 .map((idx) => stepTime.get(idx))
                 .find((t) => t !== undefined && Number.isFinite(t));
             const input = nonNegSafeInt(pbNum(b, "1.4.2"));
diff --git a/docs/data-schema.md b/docs/data-schema.md
index 07ac9a055..8ef52f33c 100644
--- a/docs/data-schema.md
+++ b/docs/data-schema.md
@@ -46,7 +46,7 @@ flowchart LR
 | Status `decision-counts` `provenance` | Optional number | No | `1` marks a pause registered under the strict deciding-step rule. A row without it is a historical pause, read as written and never rewritten. |
 | Status `decision-ledger-append` `invocation`, `step`, `ledger`, `key`, `ts` | Strings and a number | One per invocation, key and `ts` | Engine-only link from a run to one appended decision revision; it holds no path or row body. It sits in the run's `status.jsonl`, so the summary reads it after the private invocation and operation receipts are gone. Ledger rows with no link are legacy: they stay readable and are not attributed to a run. |
 | Status `compaction-advice` `step`, `stepLabel?`, `platform`, `session`, `result`, `size?`, `window?`, `posted?`, `reason?` | Strings, integers and a boolean | One `advised`, at most one `delivered` and at most one `unreadable` row per chat fingerprint per run | `bkit steps finish` appends this engine-only moment row. `result` is `advised`, `delivered` or `unreadable`. An `advised` row carries `size`, `window`, `posted` and optional `stepLabel`. An `unreadable` row carries `reason` from `missing\|unparseable\|no-tokens\|oversize-record`. The row stores fingerprints, numbers and closed enums only, and never stores raw transcript text. |
-| Outcome `context` `host`, `byAgent`, `windowCrossedAdvised?`, `windowCrossedUnadvised?`, `sizeUnreadable?` | Enum (`claude-code\|antigravity\|opencode`), agent-peak map, optional non-negative integers | One per closed workflow outcome row when host data or `recommend-once` counts exist | Appended by `bkit workflows close` to `.bkit/stats.jsonl` (`1240-close-compaction-counts-and-stats-flag` in [decisions.jsonl](decisions.jsonl)). `windowCrossedAdvised`, `windowCrossedUnadvised` and `sizeUnreadable` count distinct chats on `recommend-once` hosts (`antigravity` without override, `opencode`). |
+| Outcome `context` `host`, `byAgent`, `windowCrossedAdvised?`, `windowCrossedUnadvised?`, `sizeUnreadable?` | Enum (`claude-code\|codex\|antigravity\|opencode`), agent-peak map, optional non-negative integers | One per closed workflow outcome row when host data or `recommend-once` counts exist | Appended by `bkit workflows close` to `.bkit/stats.jsonl` (`1240-close-compaction-counts-and-stats-flag` in [decisions.jsonl](decisions.jsonl)). `byAgent` holds `orchestrator` plus one entry per subagent type; Cursor gets no block. `windowCrossedAdvised`, `windowCrossedUnadvised` and `sizeUnreadable` count distinct chats on `recommend-once` hosts (`antigravity` without override, `opencode`). |
 | Status invocation event `id`, `worktree`, `bookRoot`, `statusPath` | Strings | The engine generates an ID per invocation. | The event stores a worktree fingerprint and checkout-relative paths. Its ID names a private receipt. |
 | Status `test-run` `localEvidence` | Optional `{version: 1, id, manifest, sha256}` | `id` is generated per executed local gate. | Present on executed local `test-run` rows when capture succeeds (`1052-local-gate-evidence-bound-at-completion` in [decisions.jsonl](decisions.jsonl)); omitted on legacy rows and absent on CI rows. Queue-only lock waits write no `test-run` row. A later read checks shape, `id`, kind and size. |
 | Status `workflow-started` `limits["<workflow>.escalate"]` | Optional `{ask: boolean, maxEscalate: number}` | No | Frozen at run start when `bkit.workflows.<workflow>.escalate` is present and valid in `package.json`, with no runtime fallback default (`1188-engine-escalate-setting-and-handoff` in [decisions.jsonl](decisions.jsonl)). |
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index c4fc96cd4..0aeec76a0 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -433,3 +433,4 @@
 {"schema":3,"ts":1797596599178,"firstTs":1797588874037,"updates":2,"kind":"failure","key":"guard-decisions-apply-owner-variable-bypass","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manage-1094"},"references":[".bkit/core/hooks/guardrails-tiers.js:207","1234","1121-enable-tracker-advisories","1094"],"category":"security","severity":"LOW","status":"OPEN","summary":"guardrails rule decisions-apply-owner matches the literal command words, so a worker ran bkit decisions apply --by=owner through a shell variable ($B) holding the bkit path and the guard did not fire; owner decided 2026-12-18 to fold the fix into #1234 (Let the owner answer from any chat through the host's Allow prompt)"}
 {"schema":3,"ts":1797597477492,"firstTs":1797588874037,"updates":3,"kind":"failure","key":"guard-decisions-apply-owner-variable-bypass","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manage-1094"},"references":[".bkit/core/hooks/guardrails-tiers.js:207","1234","1121-enable-tracker-advisories","1094"],"category":"security","severity":"MEDIUM","status":"OPEN","summary":"guardrails rule decisions-apply-owner matches the literal command words, so a worker ran bkit decisions apply --by=owner through a shell variable ($B) holding the bkit path and the guard did not fire; an honest agent writes this form to save typing the path, so under the Threat model it keeps its severity (not LOW); MEDIUM because the guard backs up the workflow rule that only the owner runs --by=owner; fix folded into #1234 by the owner 2026-12-18, variable form only (a symlinked CLI is a planted link, out of scope under Agents mean well)"}
 {"schema":3,"ts":1797638005128,"firstTs":1797638005128,"updates":1,"kind":"failure","key":"plan-design-review-accepted-sets-ignored-by-status-route-and-summary","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-landing-fix"},"references":["1238-plan-design-reviews",".bkit/core/engine/commands/workflow/status.ts:383",".bkit/core/engine/commands/workflow/summary-findings.ts:228",".bkit/core/engine/commands/workflow/review.ts:483"],"category":"other","severity":"LOW","status":"OPEN","summary":"status route (status.ts:383-393) and reviewRowAssessment (summary-findings.ts:228-237) call deriveFindingStatuses for plan-review and design-review rows without the accepted sets that review open (review.ts:483-497) loads, so they would disagree with review open only if a plan or design Decision Pause is ever added; candidate cleanup: one shared accepted-set loader for the four copies at review.ts:483, challenge.ts:739, run-facts.ts:541 and summary-findings.ts:129","description":"resolveAcceptedFindings reads only decision files with Question CHALLENGE and From challenge, and bkit-plan.md and bkit-design.md have no Decision Pause and write no plan-decision or design-decision file. So every state a run can reach gives the same answer from all three callers; only a hand-written decision file shows the gap, which the Threat model rates LOW. Found by the 1238 landing review; the manager chose to log it rather than change the engine (Decision order step 1, then No speculative scope)."}
+{"schema":3,"ts":1797647731787,"firstTs":1797647731787,"updates":1,"kind":"failure","key":"workflows-test-leaks-bkit-outbox-into-cwd","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":[".bkit/core/engine/commands/workflow/workflows.test.ts"],"category":"testing","severity":"LOW","status":"OPEN","summary":"A `.bkit/core/engine/commands/workflow/workflows.test.ts` run left an untracked `bkit-outbox/` folder at the checkout root, outside its temp dir: `sessions/20261024T010203Z-0a1b2c3d/` (prompt.md, issue-facts.json, progress-id), `sessions/20261024T010204Z-0a1b2c3e/progress-id`, `target-run/active` and a `manage/manage-sym` symlink to `bkit-outbox/target-run`","description":"Seen in the 688-stats-run-tokens build worktree on 2026-12-19 at 12:15, after the group 1 code subagent ran `workflows.test.ts` under heavy load (1-minute load above 20). In the same run one case timed out (row `workflows-second-refused-close-reuses-pr-timeout`), so a test whose cleanup or cwd/outbox resolution did not run may be the source. The fixture ids match `workflows.test.ts` and `.bkit/core/engine/install/modules/core.integration.test.ts`. The folder is not gitignored, so a later `git add -A` (as `bkit steps finish` runs) would commit it. The folder was deleted by hand."}
diff --git a/docs/observability.md b/docs/observability.md
index ebf6e6c26..6670c61df 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -149,6 +149,7 @@ Compliance grader stderr. Canonical grep patterns:
 - `[bkit-telemetry] {kind} row not written: {reason}` — a `completeness` row the close could not append (`{kind}` is `completeness`); the close continues.
 - `[bkit-telemetry] {host} chats not listed: {message}` — the close could not list one host's chats linked to the run; `outcome.models` gets no chat entries from that host, the `outcome.context` block skips that host, and the close continues. Other hosts' chats are still listed.
 - `[bkit-telemetry] {host} chat not read: {message}` — the close could not read one linked chat; its `main` entry has an empty model and effort, the `outcome.context` block skips that chat, and the close continues.
+- `[bkit-telemetry] {host} subagent chat has no timed model calls; left out of outcome.context` — a subagent chat on Antigravity, OpenCode or Codex has model calls but none with a time, so the close cannot place them in the run; logged once per host per close.
 - `[bkit-telemetry] chat file {name} not read: {message}` — the chat reader (`shared/chats.ts`, used by the close and `pnpm harvest`) could not open, read or unpack one chat file (not valid zstd, no permission); that file gives no records, and the other files are still read. A file that no longer exists gives no records and no line. `{name}` is the file name, with no folder path.
 - `[bkit-telemetry] antigravity workspace URL has no local path: {message}` — an Antigravity conversation names a workspace `file:` URL with a host other than `localhost` or an encoded `/`; listing skips that conversation, and reading it gives no workspace.
 - `[bkit-telemetry] antigravity chat {id} metadata not read: {message}` — an Antigravity conversation database holds a metadata table this reader does not know; its model calls are still read, with no workspace, slug or start time.
@@ -405,7 +406,7 @@ pnpm harvest --rescan    # after a change to how the scan counts: re-read every
 - Workflow named only in the host's summary → `issue.source: "summary"`: issue kept, not a workflow run.
 - Codex's guardian (the reviewer that checks the agent's actions) runs as subagents named `codex-guardian`: their tokens count, but the workflow-or-workbench split leaves them out.
 - Tokens by type, never dollars: `input` (fresh), `cacheWrite`, `cacheRead`; `read` = sum. `usage` per model, main chat and total; per agent type under `agents.byAgent`. Claude logs subagent `output` ~12x low → `outputEst` (chars / 4). Per agent: peak context and context at the 10th call per instance, compactions and post-compaction `.agents/rules.md` re-reads (`compactionRulesRereads`, at most one read per compaction before the next compaction, summed into `usage.total.compactionRulesRereads`), tool mix (`read`, `edit`, `grep`, `shellRead`, `shellList`, `tests`, `serena`), plan-file reads (whole file vs a line range). `bkit stats` also aggregates `compactions` and `compactionRulesRereads` when recorded on `outcome` rows. Fields say `context`; `schema: 2` rows' `ctx` / `ctxPeak` are renamed on read.
-- Per run: a chat's tokens split by run (`usage.byRun`, main chat vs subagents). A chat belongs to a run when the run's `session` status rows name it, or same repo, issue and overlapping time; each model call goes to the run whose first-to-last status row window holds it. The run row sums them (`usage`); `null` when a chat lacks call times (Antigravity, Cursor).
+- Per run: a chat's tokens split by run (`usage.byRun`, main chat vs subagents). A chat belongs to a run when the run's `session` status rows name it, or same repo, issue and overlapping time; each model call goes to the run whose first-to-last status row window holds it. The run row sums them (`usage`); `null` when a chat's calls carry no time (Cursor, or an Antigravity chat whose calls name no step with a time).
 - Row shape: `.bkit/jsonl.md` § Generic Fields, § Shared Blocks, § Per-Kind Fields — every total computed from its parts at write and checked; a row that fails is not written (`[bkit-telemetry] … not written: <reason>` on stderr).
 - `run` rows: one per run in `docs/plans/<YYYYMM>/logs/<FID>/status.jsonl`, main checkout and `.worktrees/*` (largest copy wins); new row when the log grows, its counted chats change or it settles. Fields → `.bkit/jsonl.md` § Per-Kind Fields.
   - `ending`: last end row (a close after it writes its own). `close-failed` = work done, close failed (CI never started, or a failed row), until a later close starts CI → `done`. No end row → `decision-pause` (`build-decision-*.md` `Status: OPEN`), else `stopped`. `held` = the last `workflow-done` row says `ending: held`, which marks a local build that published nothing. That row and the `outcome` row also carry `publish: false`. `ci` = each close's CI dispatch.
