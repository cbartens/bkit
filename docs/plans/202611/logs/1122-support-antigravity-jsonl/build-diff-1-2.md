diff --git a/.bkit/core/.bkit/jsonl.md b/.bkit/core/.bkit/jsonl.md
index 686f1b516..0c5d623f5 100644
--- a/.bkit/core/.bkit/jsonl.md
+++ b/.bkit/core/.bkit/jsonl.md
@@ -149,7 +149,7 @@ These blocks have the same name and the same shape on `outcome` and `run`:

<!-- prettier-ignore -->
 | Kind | Fields (beyond the top section) |
 | --- | --- |
 | `counter` | `run:{parentSha}`, `counter:{name, value:number, source:"model-self-report"\|"shell-bus"}`. |
-| `outcome` | `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing), `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `context?:{host:"claude-code", byAgent:{<agent type>:{peak, runs}}}` (the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run; read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name, each call counted when its own timestamp falls between the run's start and the close; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
+| `outcome` | `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing), `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `context?:{host:"claude-code"\|"antigravity", byAgent:{<agent type>:{peak, runs}}}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0, `byAgent.orchestrator` holds `runs` = conversations with a `PLANNER_RESPONSE` call in the run and `peak` = largest `input_tokens + cache_read_tokens` from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` across the closing conversation and every Antigravity conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
 | `compliance` | `run:{parentSha}`, `rule:{id, verdict:"pass"\|"fail"\|"n/a", evidence?}` (`evidence` on fail rows). |
 | `friction` | `key`, `category` (§ Categories), `scope:"bkit-repo"\|"consumer"\|"universal"`, `severity`, `summary?`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append; see § Updating a Row), `confidence?:number`, `lastConfirmed?:number`, `recurrenceCount?:number`. |
 | `deferral` | `key`, `type:"issue"\|"feature"`, `category` (§ Categories), `severity`, `reason` (§ Deferral Reason), `summary?`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"?` (default `OPEN` on append). |
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 04af534c1..ad7f08949 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -22,7 +22,7 @@
 | --- | --- | --- | --- | --- | --- | --- |
 | Claude | canonical | `.claude/agents/` | `.claude/commands/` | `.claude/settings.json` | `.claude/hooks/` (registered in settings) | `bkit install --claude` |
 | Codex | additive (opt-in) | `.codex/agents/` (TOML) | none — skills (below) | none (`openai` = reserved built-in id) | `.codex/hooks/bkit-gateguard.cjs` + `.codex/hooks/bkit-guardrails.cjs` + `.codex/hooks/bkit-readguard.cjs` + `.codex/hooks/bkit-rules.cjs` (PreToolUse `apply_patch` / `Bash`, PreCompact, via `.codex/hooks.json`) | `bkit install --codex` |
-| Antigravity | additive (opt-in) | `.agents/plugins/bkit/agents/` | none — skills (plugin, below) | `GEMINI.md` (workspace rule) | `.agents/plugins/bkit/hooks/bkit-rules.cjs` (`SessionStart`) + `bkit-gateguard.cjs`, `bkit-guardrails.cjs`, `bkit-readguard.cjs` (`PreToolUse` on IDE + App 2.0 edit / read / `run_command` tools, via `.agents/plugins/bkit/hooks.json`) | `bkit install --antigravity` |
+| Antigravity | additive (opt-in) | `.agents/plugins/bkit/agents/` | none — skills (plugin, below) | `AGENTS.md` + `GEMINI.md` (workspace rules) | `.agents/plugins/bkit/hooks/bkit-rules.cjs` (`SessionStart`) + `bkit-gateguard.cjs`, `bkit-guardrails.cjs`, `bkit-readguard.cjs` (`PreToolUse` on IDE + App 2.0 edit / read / `run_command` tools, via `.agents/plugins/bkit/hooks.json`) | `bkit install --antigravity` |
 | Cursor | derived | `.cursor/agents/` | `.cursor/commands/` | `.cursor/settings.json` + `.cursor/environment.json` + `.cursor/Dockerfile` (templates, `.bkit/templates.md`) | `.cursor/hooks/` (registered in `.cursor/hooks.json`) | `bkit install --cursor` |
 | OpenCode | additive (opt-in) | `.opencode/agents/` | `.opencode/commands/` | `.opencode/opencode.json` | `.opencode/plugin/bkit-gateguard.js` + `.opencode/plugin/bkit-guardrails.js` + `.opencode/plugin/bkit-readguard.js` + `.opencode/plugin/bkit-rules.js` (tool execute hooks) | `bkit install --opencode=<provider>` |
 
@@ -64,11 +64,12 @@ A host with a subscription has a pinned provider and a flag that takes no value
 <!-- prettier-ignore -->
 | Concern | On Antigravity |
 | --- | --- |
-| Install layout | the whole host is a workspace plugin at `.agents/plugins/bkit/` (`plugin.json` + `skills/` + `agents/` + `hooks.json` + `hooks/`) — Antigravity's own packaging surface, activated per project. `.agents/` root stays the dedicated Codex install. |
+| Install layout | the whole host is a workspace plugin at `.agents/plugins/bkit/` (`plugin.json` + `skills/` + `agents/` + `hooks.json` + `hooks/`) — Antigravity's own packaging surface, activated per project. `.agents/` root stays the dedicated Codex install. Optional `"$schema"` in `plugin.json` and `"statusMessage"` on hook entries in `hooks.json` are ignored by Antigravity and kept harmlessly. |
 | Workflows = skills at `.agents/plugins/bkit/skills/bkit-<workflow>/SKILL.md` | Antigravity auto-discovers a workspace plugin's `skills/`. Codex's workflow skills stay at `.agents/skills/bkit-*/`; with both hosts installed Antigravity's selector lists both sets (accepted; `antigravity-codex-skill-overlap` advisory names which to pick). |
-| Prompt files + native `invoke_subagent` / `swarm` | prompts at `.agents/plugins/bkit/agents/*.md` — frontmatter `name`/`description`, model pin from § Models `Google` column, `effort` from § Effort `Antigravity` column, `tools:` respelled to Antigravity tool names. Antigravity custom-agent frontmatter accepts only model tiers (`inherit\|flash_lite\|flash\|pro`), rejects specific model IDs (`gemini-4-*`), and defaults to read-only when `tools:` is omitted; furthermore `Model: "pro"` resolves to `gemini-4-hydrogen-tiered-xhigh` (a downgrade from Carbon and Neon). Workflow skills therefore use one hybrid delegation rule: spawn same-model subagents privately via `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`), and spawn cross-model / cross-effort subagents via the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`, then `kill` once reported), falling back to `invoke_subagent` (`Model: "inherit"`) when `swarm` is unavailable. Each spawned subagent reads and follows its `.agents/plugins/bkit/agents/<name>.md` prompt file in a fresh conversation with no parent history, its own `conversationId`, and the active IDE or App 2.0 tool set plus MCP servers. `run_command` starts every call in a fresh shell (no persistent `cd`), so workflow skills rewrite the persistent-cwd note and instruct worktree commands to prefix `cd "{WORKTREE_PATH}" && ...`. |
+| Prompt files + native `invoke_subagent` / `swarm` | prompts at `.agents/plugins/bkit/agents/*.md` — frontmatter `name`/`description`, model pin from § Models `Google` column, `effort` from § Effort `Antigravity` column, `tools:` respelled to Antigravity tool names. Antigravity custom-agent frontmatter accepts only model tiers (`inherit\|flash_lite\|flash\|pro`), rejects specific model IDs (`gemini-4-*`), and defaults to read-only when `tools:` is omitted; furthermore `Model: "pro"` resolves to `gemini-4-hydrogen-tiered-xhigh` (a downgrade from Carbon and Neon). `agy agents` therefore prints empty, while `.agents/plugins/bkit/agents/*.md` remain read-by-path role prompts. Workflow skills use one hybrid delegation rule: spawn same-model subagents privately via `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`), and spawn cross-model / cross-effort subagents via the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`, then `kill` once reported), falling back to `invoke_subagent` (`Model: "inherit"`) when `swarm` is unavailable. Each spawned subagent reads and follows its `.agents/plugins/bkit/agents/<name>.md` prompt file in a fresh conversation with no parent history, its own `conversationId`, and the active IDE or App 2.0 tool set plus MCP servers. `run_command` starts every call in a fresh shell (no persistent `cd`), so workflow skills rewrite the persistent-cwd note and instruct worktree commands to prefix `cd "{WORKTREE_PATH}" && ...`. |
+| Session + context telemetry | Antigravity 2.0 exports `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` (fallback `~/.gemini/antigravity`) to `run_command` subprocesses. `bkit workflows start` records the conversation's `antigravity` `session` fingerprint in `status.jsonl`, and `bkit workflows close` reads `PLANNER_RESPONSE` entries (`input_tokens + cache_read_tokens`, `created_at` in the run window) from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` (plus any Antigravity conversation named in the run's `session` rows) into `outcome.context` (`host: "antigravity"`, `byAgent.orchestrator`). Child subagent conversations live in separate top-level `brain/<id>` folders and are not rolled up at close. |
 
-> **Antigravity tool names differ from Claude's (and across IDE/CLI vs App 2.0).** Prompt frontmatter (`applyAntigravityPrompt` / `antigravityToolsBlock` in `.bkit/core/engine/render/hosts.ts`) maps `Read`→`view_file`, `Write`→`write_to_file`, `Edit`→`replace_file_content`, `Bash`→`run_command`, `Grep`→`grep_search`, `Glob`→`list_dir`, `WebSearch`→`search_web`, `WebFetch`→`read_url`, and keeps `mcp__<server>__<tool>` unchanged. Antigravity App 2.0 names file tools `read_file` (`Path`, `StartLine`, `EndLine`), `write_file` (`Path`) and `edit_file` (`Path`), while Antigravity IDE/CLI uses `view_file` (`AbsolutePath`), `write_to_file` (`TargetFile`), `replace_file_content` (`TargetFile`) and `multi_replace_file_content` (`TargetFile`); both use `run_command` (`CommandLine`).
+> **Antigravity tool names differ from Claude's (and across IDE/CLI vs App 2.0).** Prompt frontmatter (`applyAntigravityPrompt` / `antigravityToolsBlock` in `.bkit/core/engine/render/hosts.ts`) maps `Read`→`view_file`, `Write`→`write_to_file`, `Edit`→`replace_file_content`, `Bash`→`run_command`, `Grep`→`grep_search`, `Glob`→`list_dir`, `WebSearch`→`search_web`, `WebFetch`→`read_url`, and keeps `mcp__<server>__<tool>` unchanged. Antigravity App 2.0 names file tools `read_file` (`Path`, `StartLine`, `EndLine`, `ByteOffset`), `write_file` (`Path`) and `edit_file` (`Path`), while Antigravity IDE/CLI uses `view_file` (`AbsolutePath`), `write_to_file` (`TargetFile`), `replace_file_content` (`TargetFile`) and `multi_replace_file_content` (`TargetFile`); both use `run_command` (`CommandLine`).
 >
 > **Rules + GateGuard + ReadGuard + guardrails wired from `.agents/plugins/bkit/hooks.json`.** `bkit-rules.cjs` runs on `SessionStart` (flat handler list), injecting the rules-read advisory via `{ injectSteps: [{ systemMessage: { systemMessage } }] }` once per conversation (parent and each `invoke_subagent` child alike), with a `PreToolUse` fallback for older matchers. `bkit-gateguard.cjs`, `bkit-guardrails.cjs` and `bkit-readguard.cjs` run on `PreToolUse` with matchers covering both IDE/CLI and App 2.0 tool names (`write_to_file\|replace_file_content\|multi_replace_file_content\|write_file\|edit_file` and `view_file\|read_file\|run_command`). They run the same fail-open engines as the other hosts on Antigravity's contract, live-verified on `agy`: stdin `{ conversationId, toolCall: { name, args }, workspacePaths }`, stdout `{ decision, reason }`. Only a `deny`'s reason reaches the model on `PreToolUse`, so every `PreToolUse` advisory denies the call once with the advisory as `reason` and lets the identical retry through. The guardrails deny tier blocks every time, and its ask tier is Antigravity's own `ask`. Guardrails also gates `view_file` and `read_file` secret reads (§ Permissions / auto-approve). Plugin hook commands run with the plugin dir (`.agents/plugins/bkit/`) as cwd, so each command tries `hooks/<file>` first, then `.agents/plugins/bkit/hooks/<file>`.
 
@@ -319,7 +320,7 @@ Per-action gates on all five hosts, subagents included. This section is an overv
 | `gateguard-edit-payload.js` | Claude, Cursor `gateguard` | `Edit` / `Write` / `MultiEdit` payload adapter `bkitGateguard(payload)` |
 | `readguard-engine.js` | Claude, Codex, Antigravity, Cursor, OpenCode `readguard` | shell-read parser, line-range log per (session, agent), repeat-read note, `resetReadLog` |
 | `readguard-payload.js` | Claude, Codex, Antigravity, Cursor `readguard` | read / shell payload adapter `bkitReadguard(payload)`; compaction event → reset |
-| `antigravity-hook.js` | Antigravity `gateguard`, `guardrails`, `readguard`, `rules` | Antigravity envelope → Claude-family shape (`fromAntigravityPayload`), call signature, deny-once advisory delivery (`adviseOnce`) |
+| `antigravity-hook.js` | Antigravity `gateguard`, `guardrails`, `readguard`, `rules` | Antigravity envelope → Claude-family shape (`fromAntigravityPayload`), call signature (`agCallSignature`, stripping label args `toolAction`, `toolSummary`, `Description`, `Instruction`), and locked multi-digest deny-once advisory delivery (`adviseOnce`, storing up to 32 SHA-256 digests per `(hook, conversationId)` in `os.tmpdir()/bkit-antigravity-retry-<uid>/`) |
 | `guardrails-shell.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` | the quote-aware shell parser (`lexShell`, `shellCommands`): each simple command with its wrappers stripped (`env`, `timeout`, `nice`, `sudo`, `doas`, `setsid`, `busybox`, …) and a `function NAME` head skipped, its redirects and its `<` stdin file, plus the commands inside `sh -c` / `bash -c` scripts (the first operand after the options, so `bash -c -- '…'` too), `eval`'s words, an `env -S` string, a `find -exec` command, `$(…)`, backticks, `( … )`, `<(…)`, a heredoc or here-string fed to a shell, the literal output of `echo`, `printf` or `cat <<` piped into a shell, and the literal output of an `echo` / `printf` in `<(…)` given to a shell or `source`, to depth 3; text a shell reads from any other command (`curl … \| bash`) or from a computed word (`$GIT push`) is not judged; command text over 256 KiB is cut at the last whole UTF-8 character and the rest is not judged. `shellCommandText` turns a host's argv-array command into shell text, quoting each element, so `["bash", "-lc", "git push -f"]` is judged on its script. Also the curl / wget host allowlist (the URL hosts in the parsed curl / wget words, checked against `.bkit/allowlist.json` located from `hookContext(payload)`) and shell-as-edit-channel advice from `KNOWN_WRITERS` and `>` / `>>` redirects (`shellEditTargets`, `shellEditAdvisory`) |
 | `guardrails-deny.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` | the deny tier: git parsing (`parseGit`), `gitDenyRule`, `denyRule` |
 | `guardrails-tiers.js` | Codex, Antigravity, Cursor `guardrails` | ask rules, `secretFileKind` over the one key-file rule `mayNameKeyFile`, shell secret-read detection, the Codex-only `bkit tests jump` deny and private-key exposure deny, `classifyShell` precedence; each driver passes its host name to `classifyShell` |
@@ -332,7 +333,7 @@ Per host, outside the parts:
 
 - Claude `gateguard` / `guardrails`: the `require` and `hookSpecificOutput` driver. Guardrails refuses the deny tier with `permissionDecision: "deny"` and exits 0, because the `.claude/settings.json` registration ends in `|| true`, which swallows a non-zero exit. Its URL-host and edit checks are `additionalContext` advice, and it adds no ask or secret tier.
 - Codex: the `apply_patch` envelope parser, with the ask tier emitted as advisory.
-- Antigravity: the `antigravity-hook.js` envelope conversion and deny-once delivery, the `{ decision, reason }` driver for `PreToolUse`, the `{ injectSteps }` driver for `SessionStart` (`bkit-rules.cjs`), the edit tools `write_to_file` / `replace_file_content` / `multi_replace_file_content` (`TargetFile`) and `write_file` / `edit_file` (`Path`), the read tools `view_file` (`AbsolutePath`) and `read_file` (`Path`), and `run_command` (`CommandLine`).
+- Antigravity: the `antigravity-hook.js` envelope conversion and locked multi-digest deny-once delivery (`adviseOnce` holds up to 32 SHA-256 call-signature digests per `(hook, conversationId)` under an exclusive file lock with label args stripped, so parallel calls in one turn each allow their retry without storing raw arguments on disk), the `{ decision, reason }` driver for `PreToolUse`, the `{ injectSteps }` driver for `SessionStart` (`bkit-rules.cjs`), the edit tools `write_to_file` / `replace_file_content` / `multi_replace_file_content` (`TargetFile`) and `write_file` / `edit_file` (`Path`), the read tools `view_file` (`AbsolutePath`) and `read_file` (`Path`), and `run_command` (`CommandLine`); optional `statusMessage` entries in `hooks.json` are ignored.
 - Cursor: the `{ permission }` output, guardrails `Read|TabRead` path extraction, and gateguard workspace-relative path resolution.
 - OpenCode: an ES module with the `write` / `edit` / `patch` (`apply_patch`) vocabulary. It checks every `*** Add|Update|Delete File:` / `*** Move to:` target of a `patchText`, and deny mode blocks if any target is a first touch. It appends the checklist to the tool result in `execute.after` and throws from `execute.before` to block, because 2.0 exposes no pre-edit context hook, and stderr does not reach the model.
 - OpenCode `guardrails`: refuses the deny tier by throwing `BkitGuardrailsDeny` from `execute.before` (`tool.execute.before` on 1.x) on the `shell` / `bash` tool, and lets the command run on any other error. Its ask, secret and fetch tiers stay in `permission.bash`, and it gives no edit advice.
@@ -488,7 +489,7 @@ These are conservative limits, not measured visibility guarantees. A target whos
 
 An advisory repeat-read hook, on all five hosts. When the same agent reads a line range it already read in this conversation, and the file is unchanged since (same mtime and size), the read gets a note: use the earlier output, and re-read only if it left context (summarised, or read by another agent).
 
-- It tracks read-tool calls (`offset` / `limit`, `StartLine` / `EndLine`; no limit → first 2000 lines, OpenCode → whole file).
+- It tracks read-tool calls (`offset` / `limit`, `StartLine` / `EndLine`; no limit → first 2000 lines; Antigravity App 2.0 `read_file` caps each call at 800 lines, and `ByteOffset > 0` byte-continuation calls pass straight through untracked; OpenCode → whole file).
 - It tracks plain shell reads: `cat FILE`, `sed -n 'A,Bp' FILE`, and `head` / `tail` with a line count. Pipes, lists, redirects, substitutions, globs and other programs are not tracked.
 - Ranges merge per file. A changed file starts a fresh log.
 
@@ -499,7 +500,7 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 | --- | --- | --- | --- | --- | --- |
 | Claude | `.claude/hooks/bkit-readguard.cjs` | `.claude/settings.json` → `PreToolUse` (`Read\|Bash`) + `PreCompact` | `additionalContext`, before the read | `session_id` + `agent_id` | `PreCompact` |
 | Codex | `.codex/hooks/bkit-readguard.cjs` | `.codex/hooks.json` → `PreToolUse` (`Bash`) + `PreCompact` | `additionalContext`, before the read | `session_id` | `PreCompact` |
-| Antigravity | `.agents/plugins/bkit/hooks/bkit-readguard.cjs` | `.agents/plugins/bkit/hooks.json` → `PreToolUse` (`view_file\|read_file\|run_command`) | deny once with the note as `reason`, before the read; the identical retry passes | `conversationId` | none — no compaction hook |
+| Antigravity | `.agents/plugins/bkit/hooks/bkit-readguard.cjs` | `.agents/plugins/bkit/hooks.json` → `PreToolUse` (`view_file\|read_file\|run_command`) | deny once with the note as `reason` (via locked multi-digest `adviseOnce`), before the read; the identical retry passes, and `read_file` `ByteOffset > 0` continuation reads pass through | `conversationId` | none — no compaction hook |
 | Cursor | `.cursor/hooks/bkit-readguard.cjs` | `.cursor/hooks.json` → `preToolUse` (`Read\|Shell`) + `preCompact`, no `failClosed` | `additional_context` on an allow, before the read | `conversation_id` | `preCompact` |
 | OpenCode | `.opencode/plugin/bkit-readguard.js` | `.opencode/opencode.json` → `plugin` array | appended to the tool result in `execute.after`, after the read | `sessionID` | 1.x `session.compacted` event; 2.0 none — no event subscription for plugins |
 
@@ -904,15 +905,16 @@ The current cloud OpenAI-compatible pins are existence-validated only (`prompts.

<!-- prettier-ignore -->
 | Host | Reads automatically | Format |
 | --- | --- | --- |
 | Claude | `CLAUDE.md` (root + nearest ancestor) | Plain markdown |
+| Antigravity | `AGENTS.md` + `GEMINI.md` (both loaded as workspace rules) | Plain markdown |
 | Cursor | `AGENTS.md` (root, AGENTS.md spec) + `.cursor/rules/*.mdc` (MDC: markdown + optional YAML frontmatter with `description`, `globs`, `alwaysApply`) | Plain markdown / MDC |
-| Both (de-facto cross-host convention) | `AGENTS.md` increasingly read by all hosts incl. Claude, Codex, Cursor | Plain markdown |
+| Cross-host convention | `AGENTS.md` increasingly read by all hosts incl. Claude, Codex, Antigravity, Cursor | Plain markdown |
 
-**Current setup:** `CLAUDE.md` and `.cursor/rules/bkit-rules.mdc` redirect to `.agents/rules.md`. `AGENTS.md` is the cross-host entry, read by every host. It holds the rules pointer, memory hygiene (memories hold pointers to docs, never copies) and the workflow gate:
+**Current setup:** `CLAUDE.md`, `GEMINI.md` and `.cursor/rules/bkit-rules.mdc` redirect to `.agents/rules.md`. Antigravity loads both `AGENTS.md` and `GEMINI.md` automatically as workspace rules, so `GEMINI.md` stays a thin pointer too (rules pointer plus memory hygiene, never a copy or issue-state snapshot). `AGENTS.md` is the cross-host entry, read by every host. It holds the rules pointer, memory hygiene (memories hold pointers to docs, never copies) and the workflow gate:
 
 - **If** the prompt contains `bkit-{command}` → `.bkit/router.md` (command → each host's command file; bare `bkit-auto` → phase from the issue's labels).
 - **Else** → normal work under `.agents/rules.md`.
 
-**Host-scoped ownership:** `CLAUDE.md` ships with `--claude` (the Claude analog of `.cursor/rules/bkit-rules.mdc`, which ships with `--cursor`). `AGENTS.md` ships with core (always). Each host brings its own redirect; there is no rule that all three coexist. `--cursor`-only: no `CLAUDE.md`. `--claude`-only: no `.cursor/rules/`.
+**Host-scoped ownership:** `CLAUDE.md` ships with `--claude`, `GEMINI.md` ships with `--antigravity`, and `.cursor/rules/bkit-rules.mdc` ships with `--cursor`. `AGENTS.md` ships with core (always). Each host brings its own redirect; no rule requires all of them to coexist. `--cursor`-only: no `CLAUDE.md` or `GEMINI.md`. `--claude`-only: no `.cursor/rules/` or `GEMINI.md`.
 
 **Transform:** managed-block markers (`<!-- bkit:start -->` … `<!-- bkit:end -->`). Inside is regenerated; outside is preserved.
 
diff --git a/.bkit/core/engine/audits/repo/dogfood-templates.test.ts b/.bkit/core/engine/audits/repo/dogfood-templates.test.ts
index 755fda79e..a6887c010 100644
--- a/.bkit/core/engine/audits/repo/dogfood-templates.test.ts
+++ b/.bkit/core/engine/audits/repo/dogfood-templates.test.ts
@@ -392,6 +392,10 @@ const ADOPTED: Record<string, Entry> = {
     status: "not-adopted",
     what: "ships with the opt-in guard",
   },
+  "scripts/ci/bkit-gate-changed.mjs": {
+    status: "not-adopted",
+    what: "bkit's own changed-files gate lives at scripts/gate/bkit-gate-changed.mjs with bkit-specific runners (node --test, bats, text ceiling)",
+  },
   "scripts/ci/bkit-machine-lock.sh": identical,
   "scripts/ci/bkit-test-awake.mjs": identical,
   "scripts/ci/bkit-test-awake.test.mjs": identical,
diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index 92e0ef3af..8fcda08b3 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -12,6 +12,7 @@ import { appendLedgerRows } from "./ledgers";
 import { readStatusEvents } from "./status";
 import {
   agentContextBlock,
+  antigravityTranscripts,
   buildBlock,
   chatFingerprint,
   ciEntry,
@@ -902,6 +903,156 @@ describe("agentContextBlock", () => {
       validate({ ...row, context: { host: "claude-code", byAgent: { x: { peak: "1" } } } }).ok,
     ).toBe(false);
   });
+
+  it("hostChat identifies antigravity conversation from ANTIGRAVITY_CONVERSATION_ID", () => {
+    const OTHER = "0a0b0c0d-1111-2222-3333-444455556666";
+    expect(hostChat({ ANTIGRAVITY_CONVERSATION_ID: SID })).toEqual({
+      platform: "antigravity",
+      id: SID,
+    });
+    expect(hostChat({ CLAUDE_CODE_SESSION_ID: "", ANTIGRAVITY_CONVERSATION_ID: SID })).toEqual({
+      platform: "antigravity",
+      id: SID,
+    });
+    expect(hostChat({ CLAUDE_CODE_SESSION_ID: OTHER, ANTIGRAVITY_CONVERSATION_ID: SID })).toEqual({
+      platform: "claude-code",
+      id: OTHER,
+    });
+    expect(
+      hostChat({ CLAUDE_CODE_SESSION_ID: "../x", ANTIGRAVITY_CONVERSATION_ID: SID }),
+    ).toBeUndefined();
+    expect(hostChat({ ANTIGRAVITY_CONVERSATION_ID: "../etc" })).toBeUndefined();
+    expect(hostChat({ ANTIGRAVITY_CONVERSATION_ID: "" })).toBeUndefined();
+  });
+
+  const plannerTurn = (ms: number, input: number, cacheRead: number, output = 7) =>
+    JSON.stringify({
+      type: "PLANNER_RESPONSE",
+      created_at: iso(ms),
+      input_tokens: input,
+      cache_read_tokens: cacheRead,
+      output_tokens: output,
+    });
+  const antigravityDir = (conversations: Array<{ id: string; lines: string[] }>) => {
+    const dir = tmp();
+    for (const c of conversations) {
+      const logDir = path.join(dir, "brain", c.id, ".system_generated", "logs");
+      fs.mkdirSync(logDir, { recursive: true });
+      fs.writeFileSync(path.join(logDir, "transcript.jsonl"), c.lines.join("\n") + "\n");
+    }
+    return dir;
+  };
+  const antigravitySrc = (conversationId: string | undefined, appDataDir: string) => ({
+    sessionId: undefined,
+    claudeDir: path.join(appDataDir, ".claude"),
+    conversationId,
+    appDataDir,
+  });
+
+  it("agentContextBlock reads peak tokens from antigravity 2.0 transcript.jsonl", () => {
+    const OTHER = "0a0b0c0d-1111-2222-3333-444455556666";
+    const dir = antigravityDir([
+      {
+        id: SID,
+        lines: [
+          plannerTurn(T0 - 1000, 500_000, 0),
+          "{not json",
+          JSON.stringify({
+            type: "GENERIC",
+            created_at: iso(T0 + 500),
+            input_tokens: 999_999,
+            cache_read_tokens: 999_999,
+          }),
+          plannerTurn(T0 + 1000, 17_094, 0, 400),
+          plannerTurn(T0 + 2000, 27_016, 17_095, 600),
+          plannerTurn(T0 + 120_000, 500_000, 0),
+        ],
+      },
+      {
+        id: OTHER,
+        lines: [plannerTurn(T0 + 3000, 50_000, 500, 50)],
+      },
+    ]);
+    const context = agentContextBlock(T0, T0 + 60_000, antigravitySrc(SID, dir));
+    expect(context).toEqual({
+      host: "antigravity",
+      byAgent: { orchestrator: { peak: 44_111, runs: 1 } },
+    });
+    expect(
+      agentContextBlock(T0, T0 + 60_000, antigravitySrc(SID, dir), [
+        chatFingerprint("antigravity", OTHER),
+      ]),
+    ).toEqual({
+      host: "antigravity",
+      byAgent: { orchestrator: { peak: 50_500, runs: 2 } },
+    });
+    expect(
+      agentContextBlock(T0, T0 + 60_000, antigravitySrc(undefined, dir), [
+        chatFingerprint("antigravity", OTHER),
+      ]),
+    ).toEqual({
+      host: "antigravity",
+      byAgent: { orchestrator: { peak: 50_500, runs: 1 } },
+    });
+    const row = {
+      schema: SCHEMA,
+      ts: T0,
+      kind: "outcome",
+      repo: "o/r",
+      bkit: { version: "1.0.0" },
+      by: { workflow: "build", step: "build-close-workflow" },
+      run: { parentSha: "a".repeat(40) },
+      time: null,
+      ending: "done",
+      ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+      context,
+    };
+    expect(validate(row)).toEqual({ ok: true });
+    expect(
+      agentContextBlock(T0, T0 + 60_000, antigravitySrc(SID, path.join(dir, "missing"))),
+    ).toBeUndefined();
+    expect(agentContextBlock(T0, T0 + 60_000, antigravitySrc("../etc", dir))).toBeUndefined();
+    expect(agentContextBlock(T0, T0 + 60_000, antigravitySrc(undefined, dir))).toBeUndefined();
+    const outOfWindow = antigravityDir([
+      { id: SID, lines: ["{corrupt", plannerTurn(T0 - 5000, 100, 50)] },
+    ]);
+    expect(agentContextBlock(T0, T0 + 60_000, antigravitySrc(SID, outOfWindow))).toBeUndefined();
+  });
+  it("antigravity transcripts handle partial fields, missing files and invalid brain entries", () => {
+    const dir = antigravityDir([
+      {
+        id: SID,
+        lines: [
+          "",
+          "null",
+          JSON.stringify({ type: "PLANNER_RESPONSE", created_at: "not-a-date", input_tokens: 99 }),
+          JSON.stringify({ type: "PLANNER_RESPONSE", created_at: iso(T0 + 100), input_tokens: 42 }),
+        ],
+      },
+    ]);
+    fs.mkdirSync(path.join(dir, "brain", ".invalid"), { recursive: true });
+    expect(
+      agentContextBlock(
+        T0,
+        T0 + 60_000,
+        antigravityTranscripts(
+          { ANTIGRAVITY_CONVERSATION_ID: SID, ANTIGRAVITY_APP_DATA_DIR: dir },
+          "/home/u",
+        ),
+      ),
+    ).toEqual({
+      host: "antigravity",
+      byAgent: { orchestrator: { peak: 42, runs: 1 } },
+    });
+    const emptyBrain = tmp();
+    fs.mkdirSync(path.join(emptyBrain, "brain", SID), { recursive: true });
+    expect(
+      agentContextBlock(T0, T0 + 60_000, { conversationId: SID, appDataDir: emptyBrain }),
+    ).toBeUndefined();
+    expect(
+      agentContextBlock(T0, T0 + 60_000, { conversationId: SID, appDataDir: "" }),
+    ).toBeUndefined();
+  });
 });
 
 describe("claudeTranscripts", () => {
@@ -916,6 +1067,21 @@ describe("claudeTranscripts", () => {
   });
 });
 
+describe("antigravityTranscripts", () => {
+  it("reads ANTIGRAVITY_CONVERSATION_ID and falls back to ~/.gemini/antigravity", () => {
+    expect(
+      antigravityTranscripts(
+        { ANTIGRAVITY_CONVERSATION_ID: "abc", ANTIGRAVITY_APP_DATA_DIR: "/a" },
+        "/home/u",
+      ),
+    ).toEqual({ conversationId: "abc", appDataDir: "/a" });
+    expect(antigravityTranscripts({}, "/home/u")).toEqual({
+      conversationId: undefined,
+      appDataDir: path.join("/home/u", ".gemini", "antigravity"),
+    });
+  });
+});
+
 describe("planFiles", () => {
   const plans = (...names: string[]) => {
     const tree = tmp();
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index 0e3d1c78f..886ac054b 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -310,18 +310,47 @@ export function claudeTranscripts(env: NodeJS.ProcessEnv, home: string): ClaudeT
   };
 }
 
+/** Where Antigravity 2.0 keeps the transcripts of the conversations that ran a workflow. */
+export interface AntigravityTranscripts {
+  /** The running conversation's id; undefined outside Antigravity 2.0. */
+  conversationId: string | undefined;
+  /** Antigravity 2.0's app data dir: `ANTIGRAVITY_APP_DATA_DIR`, else `~/.gemini/antigravity`. */
+  appDataDir: string;
+}
+
+/**
+ * Antigravity 2.0 sets `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` in the
+ * environment of shell commands its session runs, so `bkit workflows close` can locate
+ * `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl`.
+ */
+export function antigravityTranscripts(
+  env: NodeJS.ProcessEnv,
+  home: string,
+): AntigravityTranscripts {
+  return {
+    conversationId: env.ANTIGRAVITY_CONVERSATION_ID,
+    appDataDir: env.ANTIGRAVITY_APP_DATA_DIR || path.join(home, ".gemini", "antigravity"),
+  };
+}
+
 const SESSION_ID = /^[0-9A-Za-z][0-9A-Za-z_-]*$/;
 
 /**
  * The chat a host runs this command in, or undefined when the host names none. Claude Code
- * only: it sets `CLAUDE_CODE_SESSION_ID`; nothing in this repo confirms a variable naming the
- * chat on Codex, opencode, Cursor or Antigravity.
+ * sets `CLAUDE_CODE_SESSION_ID` and Antigravity 2.0 sets `ANTIGRAVITY_CONVERSATION_ID`; nothing
+ * in this repo confirms a variable naming the chat on Codex, opencode or Cursor.
  */
 export function hostChat(
   env: NodeJS.ProcessEnv,
-): { platform: "claude-code"; id: string } | undefined {
-  const id = env.CLAUDE_CODE_SESSION_ID;
-  return id !== undefined && SESSION_ID.test(id) ? { platform: "claude-code", id } : undefined;
+): { platform: "claude-code" | "antigravity"; id: string } | undefined {
+  const claudeId = env.CLAUDE_CODE_SESSION_ID;
+  if (claudeId !== undefined && claudeId !== "") {
+    return SESSION_ID.test(claudeId) ? { platform: "claude-code", id: claudeId } : undefined;
+  }
+  const agyId = env.ANTIGRAVITY_CONVERSATION_ID;
+  return agyId !== undefined && SESSION_ID.test(agyId)
+    ? { platform: "antigravity", id: agyId }
+    : undefined;
 }
 
 /**
@@ -385,35 +414,34 @@ function subagentCalls(file: string): Array<[number, number]> | null {
   return calls;
 }
 
-/**
- * The run's subagents' context peaks per agent type, from every Claude Code chat that ran
- * it: the chat running the close, and each chat whose fingerprint `chats` holds (the run's
- * `session` rows). Transcripts: `<claudeDir>/projects/<project>/<session>/subagents/agent-*.jsonl`,
- * each with its `agent-*.meta.json` naming the agent type (`unknown` without one). Each model
- * call goes by its own timestamp: a subagent counts in `runs` when one of its calls falls in
- * [startMs, endMs], and `peak` is the largest of those calls. Context of one model call =
- * input + cache write + cache read tokens, the same sum the harvest's `contextPeak` takes.
- * Undefined when no chat is known, no transcript is found or no subagent called the model
- * in the run. Never throws: a folder or transcript that cannot be read counts as absent.
- *
- * Claude Code only. The other hosts bkit renders for record nothing here:
- * - Cursor keeps no token counts in its local chats (the harvest reads them and finds none).
- * - Codex (`~/.codex/sessions/.../rollout-*.jsonl`, `token_count` events) and opencode
- *   (`~/.local/share/opencode/opencode.db`) keep token counts, but nothing in this repo
- *   confirms an environment variable naming the running session, so a close cannot tell its
- *   own run's transcripts from another chat's.
- * - Antigravity keeps protobuf in SQLite whose token fields nothing in this repo documents.
- */
-export function agentContextBlock(
+/** One Antigravity 2.0 conversation transcript's model calls: `[ms, context]` each, or null when unreadable. */
+function plannerCalls(file: string): Array<[number, number]> | null {
+  const read = readTextFile(file);
+  if (!read.ok) return null;
+  const calls: Array<[number, number]> = [];
+  for (const line of read.text.split("\n")) {
+    const parsed = line.trim() === "" ? null : parseJson(line);
+    if (parsed === null || !parsed.ok) continue;
+    const d = parsed.value as Record<string, unknown> | null;
+    if (d === null || typeof d !== "object") continue;
+    if (d.type !== "PLANNER_RESPONSE") continue;
+    const at = msOf(d.created_at);
+    if (!Number.isFinite(at)) continue;
+    const n = (k: string) => (typeof d[k] === "number" ? (d[k] as number) : 0);
+    calls.push([at, n("input_tokens") + n("cache_read_tokens")]);
+  }
+  return calls;
+}
+
+function claudeContextBlock(
   startMs: number,
   endMs: number,
-  src: ClaudeTranscripts,
-  chats: readonly string[] = [],
+  claudeDir: string | undefined,
+  sid: string | null,
+  wanted: ReadonlySet<string>,
 ): ContextBlock | undefined {
-  const sid = src.sessionId !== undefined && SESSION_ID.test(src.sessionId) ? src.sessionId : null;
-  const wanted = new Set(chats);
-  if (sid === null && wanted.size === 0) return undefined;
-  const projects = path.join(src.claudeDir, "projects");
+  if (!claudeDir) return undefined;
+  const projects = path.join(claudeDir, "projects");
   const top = readDirNames(projects);
   if (!top.ok) return undefined;
   const files: string[] = [];
@@ -444,6 +472,75 @@ export function agentContextBlock(
   return Object.keys(byAgent).length === 0 ? undefined : { host: "claude-code", byAgent };
 }
 
+function antigravityContextBlock(
+  startMs: number,
+  endMs: number,
+  appDataDir: string | undefined,
+  cid: string | null,
+  wanted: ReadonlySet<string>,
+): ContextBlock | undefined {
+  if (!appDataDir) return undefined;
+  const brain = path.join(appDataDir, "brain");
+  const names = readDirNames(brain);
+  if (!names.ok) return undefined;
+  let peak = 0;
+  let runs = 0;
+  for (const name of names.names.sort()) {
+    if (!SESSION_ID.test(name)) continue;
+    if (name !== cid && !wanted.has(chatFingerprint("antigravity", name))) continue;
+    const file = path.join(brain, name, ".system_generated", "logs", "transcript.jsonl");
+    const inRun = (plannerCalls(file) ?? []).filter(([at]) => at >= startMs && at <= endMs);
+    if (inRun.length === 0) continue;
+    runs++;
+    for (const [, c] of inRun) if (c > peak) peak = c;
+  }
+  return runs === 0
+    ? undefined
+    : { host: "antigravity", byAgent: { orchestrator: { peak, runs } } };
+}
+
+/**
+ * The run's context peaks per agent type, from Claude Code or Antigravity 2.0 transcripts:
+ * - Claude Code: `<claudeDir>/projects/<project>/<session>/subagents/agent-*.jsonl`, each with
+ *   `agent-*.meta.json` naming the agent type (`unknown` without one); context = `input_tokens +
+ *   cache_creation_input_tokens + cache_read_input_tokens`.
+ * - Antigravity 2.0: `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl`,
+ *   reading `PLANNER_RESPONSE` entries under `byAgent.orchestrator`; context = `input_tokens +
+ *   cache_read_tokens`.
+ * Each model call goes by its own timestamp in [startMs, endMs], across the chat running the
+ * close and each chat whose fingerprint `chats` holds (the run's `session` rows). Undefined when
+ * no chat is known, no transcript is found or no model call fell in the run. Never throws: a
+ * folder or transcript that cannot be read counts as absent.
+ *
+ * The other hosts bkit renders for record nothing here:
+ * - Cursor keeps no token counts in its local chats (the harvest reads them and finds none).
+ * - Codex (`~/.codex/sessions/.../rollout-*.jsonl`, `token_count` events) and opencode
+ *   (`~/.local/share/opencode/opencode.db`) keep token counts, but nothing in this repo
+ *   confirms an environment variable naming the running session, so a close cannot tell its
+ *   own run's transcripts from another chat's.
+ */
+export function agentContextBlock(
+  startMs: number,
+  endMs: number,
+  src: Partial<ClaudeTranscripts> & Partial<AntigravityTranscripts>,
+  chats: readonly string[] = [],
+): ContextBlock | undefined {
+  const wanted = new Set(chats);
+  if (src.sessionId !== undefined && src.sessionId !== "") {
+    if (!SESSION_ID.test(src.sessionId)) return undefined;
+    return claudeContextBlock(startMs, endMs, src.claudeDir, src.sessionId, wanted);
+  }
+  if (src.conversationId !== undefined && src.conversationId !== "") {
+    if (!SESSION_ID.test(src.conversationId)) return undefined;
+    return antigravityContextBlock(startMs, endMs, src.appDataDir, src.conversationId, wanted);
+  }
+  if (wanted.size === 0) return undefined;
+  return (
+    claudeContextBlock(startMs, endMs, src.claudeDir, null, wanted) ??
+    antigravityContextBlock(startMs, endMs, src.appDataDir, null, wanted)
+  );
+}
+
 /**
  * After the close's CI dispatch: append the run's `outcome` row again with the
  * dispatch added to `ci`, and `ending` `close-failed` when CI never started
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index fe181033a..011bb890d 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -18,6 +18,8 @@ import { sessionPublication } from "./tracker";
 import { workflowsCommand } from "./workflows";
 
 useGateRunner();
+delete process.env.ANTIGRAVITY_CONVERSATION_ID;
+delete process.env.ANTIGRAVITY_APP_DATA_DIR;
 
 // Real git repos and worktrees per test; a busy machine needs more than the default 5s.
 vi.setConfig({ testTimeout: 30_000 });
@@ -378,9 +380,26 @@ describe("bkit workflows start", () => {
     it("writes none outside Claude Code", async () => {
       const cwd = repo();
       vi.stubEnv("CLAUDE_CODE_SESSION_ID", "");
+      vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", "");
       await run(cwd, wf("start", "build"));
       expect(sessions(cwd)).toEqual([]);
     });
+
+    it("writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set", async () => {
+      const cwd = repo();
+      vi.stubEnv("CLAUDE_CODE_SESSION_ID", "");
+      vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", A);
+      const token = `--token=${(await run(cwd, wf("start", "build"))).json.lock.token}`;
+      expect((await run(cwd, wf("start", "build", "--lock-held", token))).json.resumed).toBe(true);
+      expect(sessions(cwd)).toEqual([
+        expect.objectContaining({
+          workflow: "build",
+          platform: "antigravity",
+          session: chatFingerprint("antigravity", A),
+        }),
+      ]);
+      expect(JSON.stringify(rows(statusOf(cwd)))).not.toContain(A);
+    });
   });
 
   it("opens the next run after a finished one, and after another workflow's run", async () => {
@@ -1769,9 +1788,10 @@ describe("bkit workflows close", () => {
   const writtenOutcome = (cwd: string) => statsOf(cwd).find((x) => x.kind === "outcome");
   const NO_LINES = { added: 0, deleted: 0, files: 0 };
 
-  // A close reads the running Claude Code session's transcripts: tests run inside one.
+  // A close reads the running Claude Code or Antigravity session's transcripts: tests may run inside one.
   beforeEach(() => {
     vi.stubEnv("CLAUDE_CODE_SESSION_ID", "");
+    vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", "");
   });
   afterEach(() => {
     vi.unstubAllEnvs();
@@ -1818,6 +1838,7 @@ describe("bkit workflows close", () => {
     it("counts subagents of an earlier chat the run's session rows name", async () => {
       vi.stubEnv("CLAUDE_CONFIG_DIR", claudeDir());
       vi.stubEnv("CLAUDE_CODE_SESSION_ID", "");
+      vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", "");
       const cwd = closable();
       fs.appendFileSync(
         statusOf(cwd),
@@ -1841,10 +1862,58 @@ describe("bkit workflows close", () => {
     it("records no context block, and still closes, outside a Claude Code session", async () => {
       vi.stubEnv("CLAUDE_CONFIG_DIR", claudeDir());
       vi.stubEnv("CLAUDE_CODE_SESSION_ID", "");
+      vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", "");
       const cwd = closable();
       expect((await run(cwd, wf("close", "build"))).code).toBe(0);
       expect(writtenOutcome(cwd)).not.toHaveProperty("context");
     });
+
+    it("records orchestrator context peak from the closing Antigravity 2.0 session", async () => {
+      const appDataDir = fs.realpathSync(
+        fs.mkdtempSync(path.join(os.tmpdir(), "bkit-antigravity-")),
+      );
+      dirs.push(appDataDir);
+      vi.stubEnv("ANTIGRAVITY_APP_DATA_DIR", appDataDir);
+      vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", SID);
+      const cwd = repo();
+      const started = await run(cwd, wf("start", "build"));
+      expect(started.code).toBe(0);
+      const logDir = path.join(appDataDir, "brain", SID, ".system_generated", "logs");
+      fs.mkdirSync(logDir, { recursive: true });
+      fs.writeFileSync(
+        path.join(logDir, "transcript.jsonl"),
+        jsonl([
+          {
+            type: "PLANNER_RESPONSE",
+            created_at: started.json.row.at,
+            input_tokens: 100,
+            cache_read_tokens: 25,
+            output_tokens: 10,
+          },
+          {
+            type: "PLANNER_RESPONSE",
+            created_at: started.json.row.at,
+            input_tokens: 200,
+            cache_read_tokens: 50,
+            output_tokens: 15,
+          },
+        ]),
+      );
+      expect((await run(cwd, wf("close", "build"))).code).toBe(0);
+      const outcome = writtenOutcome(cwd);
+      expect(outcome?.context).toEqual({
+        host: "antigravity",
+        byAgent: { orchestrator: { peak: 250, runs: 1 } },
+      });
+      expect(validate(outcome)).toEqual({ ok: true });
+      expect(rows(statusOf(cwd)).filter((x) => x.type === "session")).toEqual([
+        expect.objectContaining({
+          workflow: "build",
+          platform: "antigravity",
+          session: chatFingerprint("antigravity", SID),
+        }),
+      ]);
+    });
   });
 
   it("writes workflow-done and schema-valid counter + outcome rows", async () => {
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index e56066f80..1253f38e1 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -113,6 +113,7 @@ import {
 import { readIssueTracker } from "./fids.js";
 import {
   agentContextBlock,
+  antigravityTranscripts,
   buildBlock,
   chatFingerprint,
   ciList,
@@ -1571,13 +1572,17 @@ export function closeWorkflow(
       : ledgerRows(path.join(where.tree, "docs", "deferrals.jsonl"))
           .map((r) => normalize(r))
           .filter((r) => byWorkflow(r) === workflow && Number(r.ts) >= startKnown);
+  const home = os.homedir();
   const context =
     startKnown === undefined
       ? undefined
       : agentContextBlock(
           startKnown,
           endMs,
-          claudeTranscripts(process.env, os.homedir()),
+          {
+            ...claudeTranscripts(process.env, home),
+            ...antigravityTranscripts(process.env, home),
+          },
           runChats(runRowsOf),
         );
   const outcomeRow = {
diff --git a/.bkit/core/engine/ledgers/telemetry.ts b/.bkit/core/engine/ledgers/telemetry.ts
index 8271de54e..03f07a75c 100644
--- a/.bkit/core/engine/ledgers/telemetry.ts
+++ b/.bkit/core/engine/ledgers/telemetry.ts
@@ -625,10 +625,12 @@ export const AGENT_CONTEXT_CAP = 160_000;
 /**
  * The run's subagents, per agent type: `runs` = subagents of that type with a model call in
  * the run, `peak` = the largest context (input + cache write + cache read tokens of one model
- * call) any of them reached in it. `host` = where the counts came from.
+ * call) any of them reached in it. On Antigravity 2.0, `byAgent.orchestrator` records the
+ * orchestrator conversation's peak `PLANNER_RESPONSE` context (`input_tokens + cache_read_tokens`).
+ * `host` = where the counts came from.
  */
 export interface ContextBlock {
-  host: "claude-code";
+  host: "claude-code" | "antigravity";
   byAgent: Record<string, { peak: number; runs: number }>;
 }
 
diff --git a/.bkit/jsonl.md b/.bkit/jsonl.md
index 071e3272f..dd15ec257 100644
--- a/.bkit/jsonl.md
+++ b/.bkit/jsonl.md
@@ -149,7 +149,7 @@ These blocks have the same name and the same shape on `outcome` and `run`:

<!-- prettier-ignore -->
 | Kind | Fields (beyond the top section) |
 | --- | --- |
 | `counter` | `run:{parentSha}`, `counter:{name, value:number, source:"model-self-report"\|"shell-bus"}`. |
-| `outcome` | `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing), `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `context?:{host:"claude-code", byAgent:{<agent type>:{peak, runs}}}` (the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run; read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name, each call counted when its own timestamp falls between the run's start and the close; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
+| `outcome` | `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing), `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `context?:{host:"claude-code"\|"antigravity", byAgent:{<agent type>:{peak, runs}}}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0, `byAgent.orchestrator` holds `runs` = conversations with a `PLANNER_RESPONSE` call in the run and `peak` = largest `input_tokens + cache_read_tokens` from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` across the closing conversation and every Antigravity conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
 | `compliance` | `run:{parentSha}`, `rule:{id, verdict:"pass"\|"fail"\|"n/a", evidence?}` (`evidence` on fail rows). |
 | `friction` | `key`, `category` (§ Categories), `scope:"bkit-repo"\|"consumer"\|"universal"`, `severity`, `summary?`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append; see § Updating a Row), `confidence?:number`, `lastConfirmed?:number`, `recurrenceCount?:number`. |
 | `deferral` | `key`, `type:"issue"\|"feature"`, `category` (§ Categories), `severity`, `reason` (§ Deferral Reason), `summary?`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"?` (default `OPEN` on append). |
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 5dd48fae1..c72bd04ac 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -22,7 +22,7 @@
 | --- | --- | --- | --- | --- | --- | --- |
 | Claude | canonical | `.claude/agents/` | `.claude/commands/` | `.claude/settings.json` | `.claude/hooks/` (registered in settings) | `bkit install --claude` |
 | Codex | additive (opt-in) | `.codex/agents/` (TOML) | none — skills (below) | none (`openai` = reserved built-in id) | `.codex/hooks/bkit-gateguard.cjs` + `.codex/hooks/bkit-guardrails.cjs` + `.codex/hooks/bkit-readguard.cjs` + `.codex/hooks/bkit-rules.cjs` (PreToolUse `apply_patch` / `Bash`, PreCompact, via `.codex/hooks.json`) | `bkit install --codex` |
-| Antigravity | additive (opt-in) | `.agents/plugins/bkit/agents/` | none — skills (plugin, below) | `GEMINI.md` (workspace rule) | `.agents/plugins/bkit/hooks/bkit-rules.cjs` (`SessionStart`) + `bkit-gateguard.cjs`, `bkit-guardrails.cjs`, `bkit-readguard.cjs` (`PreToolUse` on IDE + App 2.0 edit / read / `run_command` tools, via `.agents/plugins/bkit/hooks.json`) | `bkit install --antigravity` |
+| Antigravity | additive (opt-in) | `.agents/plugins/bkit/agents/` | none — skills (plugin, below) | `AGENTS.md` + `GEMINI.md` (workspace rules) | `.agents/plugins/bkit/hooks/bkit-rules.cjs` (`SessionStart`) + `bkit-gateguard.cjs`, `bkit-guardrails.cjs`, `bkit-readguard.cjs` (`PreToolUse` on IDE + App 2.0 edit / read / `run_command` tools, via `.agents/plugins/bkit/hooks.json`) | `bkit install --antigravity` |
 | Cursor | derived | `.cursor/agents/` | `.cursor/commands/` | `.cursor/settings.json` + `.cursor/environment.json` + `.cursor/Dockerfile` (templates, `.bkit/templates.md`) | `.cursor/hooks/` (registered in `.cursor/hooks.json`) | `bkit install --cursor` |
 | OpenCode | additive (opt-in) | `.opencode/agents/` | `.opencode/commands/` | `.opencode/opencode.json` | `.opencode/plugin/bkit-gateguard.js` + `.opencode/plugin/bkit-guardrails.js` + `.opencode/plugin/bkit-readguard.js` + `.opencode/plugin/bkit-rules.js` (tool execute hooks) | `bkit install --opencode=<provider>` |
 
@@ -64,11 +64,12 @@ A host with a subscription has a pinned provider and a flag that takes no value
 <!-- prettier-ignore -->
 | Concern | On Antigravity |
 | --- | --- |
-| Install layout | the whole host is a workspace plugin at `.agents/plugins/bkit/` (`plugin.json` + `skills/` + `agents/` + `hooks.json` + `hooks/`) — Antigravity's own packaging surface, activated per project. `.agents/` root stays the dedicated Codex install. |
+| Install layout | the whole host is a workspace plugin at `.agents/plugins/bkit/` (`plugin.json` + `skills/` + `agents/` + `hooks.json` + `hooks/`) — Antigravity's own packaging surface, activated per project. `.agents/` root stays the dedicated Codex install. Optional `"$schema"` in `plugin.json` and `"statusMessage"` on hook entries in `hooks.json` are ignored by Antigravity and kept harmlessly. |
 | Workflows = skills at `.agents/plugins/bkit/skills/bkit-<workflow>/SKILL.md` | Antigravity auto-discovers a workspace plugin's `skills/`. Codex's workflow skills stay at `.agents/skills/bkit-*/`; with both hosts installed Antigravity's selector lists both sets (accepted; `antigravity-codex-skill-overlap` advisory names which to pick). |
-| Prompt files + native `invoke_subagent` / `swarm` | prompts at `.agents/plugins/bkit/agents/*.md` — frontmatter `name`/`description`, model pin from § Models `Google` column, `effort` from § Effort `Antigravity` column, `tools:` respelled to Antigravity tool names. Antigravity custom-agent frontmatter accepts only model tiers (`inherit\|flash_lite\|flash\|pro`), rejects specific model IDs (`gemini-4-*`), and defaults to read-only when `tools:` is omitted; furthermore `Model: "pro"` resolves to `gemini-4-hydrogen-tiered-xhigh` (a downgrade from Carbon and Neon). Workflow skills therefore use one hybrid delegation rule: spawn same-model subagents privately via `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`), and spawn cross-model / cross-effort subagents via the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`, then `kill` once reported), falling back to `invoke_subagent` (`Model: "inherit"`) when `swarm` is unavailable. Each spawned subagent reads and follows its `.agents/plugins/bkit/agents/<name>.md` prompt file in a fresh conversation with no parent history, its own `conversationId`, and the active IDE or App 2.0 tool set plus MCP servers. `run_command` starts every call in a fresh shell (no persistent `cd`), so workflow skills rewrite the persistent-cwd note and instruct worktree commands to prefix `cd "{WORKTREE_PATH}" && ...`. |
+| Prompt files + native `invoke_subagent` / `swarm` | prompts at `.agents/plugins/bkit/agents/*.md` — frontmatter `name`/`description`, model pin from § Models `Google` column, `effort` from § Effort `Antigravity` column, `tools:` respelled to Antigravity tool names. Antigravity custom-agent frontmatter accepts only model tiers (`inherit\|flash_lite\|flash\|pro`), rejects specific model IDs (`gemini-4-*`), and defaults to read-only when `tools:` is omitted; furthermore `Model: "pro"` resolves to `gemini-4-hydrogen-tiered-xhigh` (a downgrade from Carbon and Neon). `agy agents` therefore prints empty, while `.agents/plugins/bkit/agents/*.md` remain read-by-path role prompts. Workflow skills use one hybrid delegation rule: spawn same-model subagents privately via `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`), and spawn cross-model / cross-effort subagents via the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`, then `kill` once reported), falling back to `invoke_subagent` (`Model: "inherit"`) when `swarm` is unavailable. Each spawned subagent reads and follows its `.agents/plugins/bkit/agents/<name>.md` prompt file in a fresh conversation with no parent history, its own `conversationId`, and the active IDE or App 2.0 tool set plus MCP servers. `run_command` starts every call in a fresh shell (no persistent `cd`), so workflow skills rewrite the persistent-cwd note and instruct worktree commands to prefix `cd "{WORKTREE_PATH}" && ...`. |
+| Session + context telemetry | Antigravity 2.0 exports `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` (fallback `~/.gemini/antigravity`) to `run_command` subprocesses. `bkit workflows start` records the conversation's `antigravity` `session` fingerprint in `status.jsonl`, and `bkit workflows close` reads `PLANNER_RESPONSE` entries (`input_tokens + cache_read_tokens`, `created_at` in the run window) from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` (plus any Antigravity conversation named in the run's `session` rows) into `outcome.context` (`host: "antigravity"`, `byAgent.orchestrator`). Child subagent conversations live in separate top-level `brain/<id>` folders and are not rolled up at close. |
 
-> **Antigravity tool names differ from Claude's (and across IDE/CLI vs App 2.0).** Prompt frontmatter (`applyAntigravityPrompt` / `antigravityToolsBlock` in `.bkit/core/engine/render/hosts.ts`) maps `Read`→`view_file`, `Write`→`write_to_file`, `Edit`→`replace_file_content`, `Bash`→`run_command`, `Grep`→`grep_search`, `Glob`→`list_dir`, `WebSearch`→`search_web`, `WebFetch`→`read_url`, and keeps `mcp__<server>__<tool>` unchanged. Antigravity App 2.0 names file tools `read_file` (`Path`, `StartLine`, `EndLine`), `write_file` (`Path`) and `edit_file` (`Path`), while Antigravity IDE/CLI uses `view_file` (`AbsolutePath`), `write_to_file` (`TargetFile`), `replace_file_content` (`TargetFile`) and `multi_replace_file_content` (`TargetFile`); both use `run_command` (`CommandLine`).
+> **Antigravity tool names differ from Claude's (and across IDE/CLI vs App 2.0).** Prompt frontmatter (`applyAntigravityPrompt` / `antigravityToolsBlock` in `.bkit/core/engine/render/hosts.ts`) maps `Read`→`view_file`, `Write`→`write_to_file`, `Edit`→`replace_file_content`, `Bash`→`run_command`, `Grep`→`grep_search`, `Glob`→`list_dir`, `WebSearch`→`search_web`, `WebFetch`→`read_url`, and keeps `mcp__<server>__<tool>` unchanged. Antigravity App 2.0 names file tools `read_file` (`Path`, `StartLine`, `EndLine`, `ByteOffset`), `write_file` (`Path`) and `edit_file` (`Path`), while Antigravity IDE/CLI uses `view_file` (`AbsolutePath`), `write_to_file` (`TargetFile`), `replace_file_content` (`TargetFile`) and `multi_replace_file_content` (`TargetFile`); both use `run_command` (`CommandLine`).
 >
 > **Rules + GateGuard + ReadGuard + guardrails wired from `.agents/plugins/bkit/hooks.json`.** `bkit-rules.cjs` runs on `SessionStart` (flat handler list), injecting the rules-read advisory via `{ injectSteps: [{ systemMessage: { systemMessage } }] }` once per conversation (parent and each `invoke_subagent` child alike), with a `PreToolUse` fallback for older matchers. `bkit-gateguard.cjs`, `bkit-guardrails.cjs` and `bkit-readguard.cjs` run on `PreToolUse` with matchers covering both IDE/CLI and App 2.0 tool names (`write_to_file\|replace_file_content\|multi_replace_file_content\|write_file\|edit_file` and `view_file\|read_file\|run_command`). They run the same fail-open engines as the other hosts on Antigravity's contract, live-verified on `agy`: stdin `{ conversationId, toolCall: { name, args }, workspacePaths }`, stdout `{ decision, reason }`. Only a `deny`'s reason reaches the model on `PreToolUse`, so every `PreToolUse` advisory denies the call once with the advisory as `reason` and lets the identical retry through. The guardrails deny tier blocks every time, and its ask tier is Antigravity's own `ask`. Guardrails also gates `view_file` and `read_file` secret reads (§ Permissions / auto-approve). Plugin hook commands run with the plugin dir (`.agents/plugins/bkit/`) as cwd, so each command tries `hooks/<file>` first, then `.agents/plugins/bkit/hooks/<file>`.
 
@@ -319,7 +320,7 @@ Per-action gates on all five hosts, subagents included. This section is an overv
 | `gateguard-edit-payload.js` | Claude, Cursor `gateguard` | `Edit` / `Write` / `MultiEdit` payload adapter `bkitGateguard(payload)` |
 | `readguard-engine.js` | Claude, Codex, Antigravity, Cursor, OpenCode `readguard` | shell-read parser, line-range log per (session, agent), repeat-read note, `resetReadLog` |
 | `readguard-payload.js` | Claude, Codex, Antigravity, Cursor `readguard` | read / shell payload adapter `bkitReadguard(payload)`; compaction event → reset |
-| `antigravity-hook.js` | Antigravity `gateguard`, `guardrails`, `readguard`, `rules` | Antigravity envelope → Claude-family shape (`fromAntigravityPayload`), call signature, deny-once advisory delivery (`adviseOnce`) |
+| `antigravity-hook.js` | Antigravity `gateguard`, `guardrails`, `readguard`, `rules` | Antigravity envelope → Claude-family shape (`fromAntigravityPayload`), call signature (`agCallSignature`, stripping label args `toolAction`, `toolSummary`, `Description`, `Instruction`), and locked multi-digest deny-once advisory delivery (`adviseOnce`, storing up to 32 SHA-256 digests per `(hook, conversationId)` in `os.tmpdir()/bkit-antigravity-retry-<uid>/`) |
 | `guardrails-shell.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` | the quote-aware shell parser (`lexShell`, `shellCommands`): each simple command with its wrappers stripped (`env`, `timeout`, `nice`, `sudo`, `doas`, `setsid`, `busybox`, …) and a `function NAME` head skipped, its redirects and its `<` stdin file, plus the commands inside `sh -c` / `bash -c` scripts (the first operand after the options, so `bash -c -- '…'` too), `eval`'s words, an `env -S` string, a `find -exec` command, `$(…)`, backticks, `( … )`, `<(…)`, a heredoc or here-string fed to a shell, the literal output of `echo`, `printf` or `cat <<` piped into a shell, and the literal output of an `echo` / `printf` in `<(…)` given to a shell or `source`, to depth 3; text a shell reads from any other command (`curl … \| bash`) or from a computed word (`$GIT push`) is not judged; command text over 256 KiB is cut at the last whole UTF-8 character and the rest is not judged. `shellCommandText` turns a host's argv-array command into shell text, quoting each element, so `["bash", "-lc", "git push -f"]` is judged on its script. Also the curl / wget host allowlist (the URL hosts in the parsed curl / wget words, checked against `.bkit/allowlist.json` located from `hookContext(payload)`) and shell-as-edit-channel advice from `KNOWN_WRITERS` and `>` / `>>` redirects (`shellEditTargets`, `shellEditAdvisory`) |
 | `guardrails-deny.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` | the deny tier: git parsing (`parseGit`), `gitDenyRule`, `denyRule` |
 | `guardrails-tiers.js` | Codex, Antigravity, Cursor `guardrails` | ask rules, `secretFileKind` over the one key-file rule `mayNameKeyFile`, shell secret-read detection, the Codex-only `bkit tests jump` deny and private-key exposure deny, `classifyShell` precedence; each driver passes its host name to `classifyShell` |
@@ -332,7 +333,7 @@ Per host, outside the parts:
 
 - Claude `gateguard` / `guardrails`: the `require` and `hookSpecificOutput` driver. Guardrails refuses the deny tier with `permissionDecision: "deny"` and exits 0, because the `.claude/settings.json` registration ends in `|| true`, which swallows a non-zero exit. Its URL-host and edit checks are `additionalContext` advice, and it adds no ask or secret tier.
 - Codex: the `apply_patch` envelope parser, with the ask tier emitted as advisory.
-- Antigravity: the `antigravity-hook.js` envelope conversion and deny-once delivery, the `{ decision, reason }` driver for `PreToolUse`, the `{ injectSteps }` driver for `SessionStart` (`bkit-rules.cjs`), the edit tools `write_to_file` / `replace_file_content` / `multi_replace_file_content` (`TargetFile`) and `write_file` / `edit_file` (`Path`), the read tools `view_file` (`AbsolutePath`) and `read_file` (`Path`), and `run_command` (`CommandLine`).
+- Antigravity: the `antigravity-hook.js` envelope conversion and locked multi-digest deny-once delivery (`adviseOnce` holds up to 32 SHA-256 call-signature digests per `(hook, conversationId)` under an exclusive file lock with label args stripped, so parallel calls in one turn each allow their retry without storing raw arguments on disk), the `{ decision, reason }` driver for `PreToolUse`, the `{ injectSteps }` driver for `SessionStart` (`bkit-rules.cjs`), the edit tools `write_to_file` / `replace_file_content` / `multi_replace_file_content` (`TargetFile`) and `write_file` / `edit_file` (`Path`), the read tools `view_file` (`AbsolutePath`) and `read_file` (`Path`), and `run_command` (`CommandLine`); optional `statusMessage` entries in `hooks.json` are ignored.
 - Cursor: the `{ permission }` output, guardrails `Read|TabRead` path extraction, and gateguard workspace-relative path resolution.
 - OpenCode: an ES module with the `write` / `edit` / `patch` (`apply_patch`) vocabulary. It checks every `*** Add|Update|Delete File:` / `*** Move to:` target of a `patchText`, and deny mode blocks if any target is a first touch. It appends the checklist to the tool result in `execute.after` and throws from `execute.before` to block, because 2.0 exposes no pre-edit context hook, and stderr does not reach the model.
 - OpenCode `guardrails`: refuses the deny tier by throwing `BkitGuardrailsDeny` from `execute.before` (`tool.execute.before` on 1.x) on the `shell` / `bash` tool, and lets the command run on any other error. Its ask, secret and fetch tiers stay in `permission.bash`, and it gives no edit advice.
@@ -488,7 +489,7 @@ These are conservative limits, not measured visibility guarantees. A target whos
 
 An advisory repeat-read hook, on all five hosts. When the same agent reads a line range it already read in this conversation, and the file is unchanged since (same mtime and size), the read gets a note: use the earlier output, and re-read only if it left context (summarised, or read by another agent).
 
-- It tracks read-tool calls (`offset` / `limit`, `StartLine` / `EndLine`; no limit → first 2000 lines, OpenCode → whole file).
+- It tracks read-tool calls (`offset` / `limit`, `StartLine` / `EndLine`; no limit → first 2000 lines; Antigravity App 2.0 `read_file` caps each call at 800 lines, and `ByteOffset > 0` byte-continuation calls pass straight through untracked; OpenCode → whole file).
 - It tracks plain shell reads: `cat FILE`, `sed -n 'A,Bp' FILE`, and `head` / `tail` with a line count. Pipes, lists, redirects, substitutions, globs and other programs are not tracked.
 - Ranges merge per file. A changed file starts a fresh log.
 
@@ -499,7 +500,7 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 | --- | --- | --- | --- | --- | --- |
 | Claude | `.claude/hooks/bkit-readguard.cjs` | `.claude/settings.json` → `PreToolUse` (`Read\|Bash`) + `PreCompact` | `additionalContext`, before the read | `session_id` + `agent_id` | `PreCompact` |
 | Codex | `.codex/hooks/bkit-readguard.cjs` | `.codex/hooks.json` → `PreToolUse` (`Bash`) + `PreCompact` | `additionalContext`, before the read | `session_id` | `PreCompact` |
-| Antigravity | `.agents/plugins/bkit/hooks/bkit-readguard.cjs` | `.agents/plugins/bkit/hooks.json` → `PreToolUse` (`view_file\|read_file\|run_command`) | deny once with the note as `reason`, before the read; the identical retry passes | `conversationId` | none — no compaction hook |
+| Antigravity | `.agents/plugins/bkit/hooks/bkit-readguard.cjs` | `.agents/plugins/bkit/hooks.json` → `PreToolUse` (`view_file\|read_file\|run_command`) | deny once with the note as `reason` (via locked multi-digest `adviseOnce`), before the read; the identical retry passes, and `read_file` `ByteOffset > 0` continuation reads pass through | `conversationId` | none — no compaction hook |
 | Cursor | `.cursor/hooks/bkit-readguard.cjs` | `.cursor/hooks.json` → `preToolUse` (`Read\|Shell`) + `preCompact`, no `failClosed` | `additional_context` on an allow, before the read | `conversation_id` | `preCompact` |
 | OpenCode | `.opencode/plugin/bkit-readguard.js` | `.opencode/opencode.json` → `plugin` array | appended to the tool result in `execute.after`, after the read | `sessionID` | 1.x `session.compacted` event; 2.0 none — no event subscription for plugins |
 
@@ -904,15 +905,16 @@ The current cloud OpenAI-compatible pins are existence-validated only (`prompts.

<!-- prettier-ignore -->
 | Host | Reads automatically | Format |
 | --- | --- | --- |
 | Claude | `CLAUDE.md` (root + nearest ancestor) | Plain markdown |
+| Antigravity | `AGENTS.md` + `GEMINI.md` (both loaded as workspace rules) | Plain markdown |
 | Cursor | `AGENTS.md` (root, AGENTS.md spec) + `.cursor/rules/*.mdc` (MDC: markdown + optional YAML frontmatter with `description`, `globs`, `alwaysApply`) | Plain markdown / MDC |
-| Both (de-facto cross-host convention) | `AGENTS.md` increasingly read by all hosts incl. Claude, Codex, Cursor | Plain markdown |
+| Cross-host convention | `AGENTS.md` increasingly read by all hosts incl. Claude, Codex, Antigravity, Cursor | Plain markdown |
 
-**Current setup:** `CLAUDE.md` and `.cursor/rules/bkit-rules.mdc` redirect to `.agents/rules.md`. `AGENTS.md` is the cross-host entry, read by every host. It holds the rules pointer, memory hygiene (memories hold pointers to docs, never copies) and the workflow gate:
+**Current setup:** `CLAUDE.md`, `GEMINI.md` and `.cursor/rules/bkit-rules.mdc` redirect to `.agents/rules.md`. Antigravity loads both `AGENTS.md` and `GEMINI.md` automatically as workspace rules, so `GEMINI.md` stays a thin pointer too (rules pointer plus memory hygiene, never a copy or issue-state snapshot). `AGENTS.md` is the cross-host entry, read by every host. It holds the rules pointer, memory hygiene (memories hold pointers to docs, never copies) and the workflow gate:
 
 - **If** the prompt contains `bkit-{command}` → `.bkit/router.md` (command → each host's command file; bare `bkit-auto` → phase from the issue's labels).
 - **Else** → normal work under `.agents/rules.md`.
 
-**Host-scoped ownership:** `CLAUDE.md` ships with `--claude` (the Claude analog of `.cursor/rules/bkit-rules.mdc`, which ships with `--cursor`). `AGENTS.md` ships with core (always). Each host brings its own redirect; there is no rule that all three coexist. `--cursor`-only: no `CLAUDE.md`. `--claude`-only: no `.cursor/rules/`.
+**Host-scoped ownership:** `CLAUDE.md` ships with `--claude`, `GEMINI.md` ships with `--antigravity`, and `.cursor/rules/bkit-rules.mdc` ships with `--cursor`. `AGENTS.md` ships with core (always). Each host brings its own redirect; no rule requires all of them to coexist. `--cursor`-only: no `CLAUDE.md` or `GEMINI.md`. `--claude`-only: no `.cursor/rules/` or `GEMINI.md`.
 
 **Transform:** managed-block markers (`<!-- bkit:start -->` … `<!-- bkit:end -->`). Inside is regenerated; outside is preserved.
 
diff --git a/.bkit/version b/.bkit/version
index a1845b526..7ad55c3ac 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -207,8 +207,8 @@
     ".bkit/cloud.md": "945c4abe584a15aeca979d5e13b2ea5f8915c5198dc8dd9226b1d020118c4c7d",
     ".bkit/comparison.md": "8d62c438ca6293483e6c752e9864d8123a0fa642906dfb15bc08b09a3b224b92",
     ".bkit/install.md": "13157854cc2de92f31b1f535113b6ef563ea5e86536f547f8515540e3e58b8f5",
-    ".bkit/jsonl.md": "b85a8ecb669b22d9b205fcee957bdfcecb6519e8a3c0c715039807b421984d3c",
-    ".bkit/providers.md": "1843ff88bc223aa0e01b0ee5cef9ad7b8eaa37d26df3073e2975324c864d642c",
+    ".bkit/jsonl.md": "77325221a83e5ce9602c0458aceb23e231497e985ee72cfd4133d1b54fd2e56d",
+    ".bkit/providers.md": "e89f80eca993e181e7fb12f3d63c00e91c47f5c2ae492143fefa333a4e22a2f7",
     ".bkit/prompts.md": "204abf40c98d9717a7ce6d75affe6bc6dda372d409d575aa272f4d50270ac6c3",
     ".bkit/trackers.md": "b147dc95a590d918d76f94f001d3fc75795a5a0039be634c214ee2d94799111d",
     ".bkit/workflows.md": "4fa596e29f096c0a7e8d57ececfea3440ef11c74fb6d5aa240a2dbefe9f26e2a",
diff --git a/DETAILS.md b/DETAILS.md
index f9697ddcc..1a290fede 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>265 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2066 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2071 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>384 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>246 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>66 symbols · 4 files"]
@@ -355,7 +355,7 @@ flowchart LR
   end
   nscripts_harvest["scripts/harvest<br/>210 symbols · 2 files"]
   n_bkit_core_engine_commands -->|504| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|435| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|438| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|224| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|187| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|147| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index 62efed211..be2d6af8e 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -252,15 +252,32 @@ export function claudeTranscripts(env, home) {
         claudeDir: env.CLAUDE_CONFIG_DIR || path.join(home, ".claude"),
     };
 }
+/**
+ * Antigravity 2.0 sets `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` in the
+ * environment of shell commands its session runs, so `bkit workflows close` can locate
+ * `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl`.
+ */
+export function antigravityTranscripts(env, home) {
+    return {
+        conversationId: env.ANTIGRAVITY_CONVERSATION_ID,
+        appDataDir: env.ANTIGRAVITY_APP_DATA_DIR || path.join(home, ".gemini", "antigravity"),
+    };
+}
 const SESSION_ID = /^[0-9A-Za-z][0-9A-Za-z_-]*$/;
 /**
  * The chat a host runs this command in, or undefined when the host names none. Claude Code
- * only: it sets `CLAUDE_CODE_SESSION_ID`; nothing in this repo confirms a variable naming the
- * chat on Codex, opencode, Cursor or Antigravity.
+ * sets `CLAUDE_CODE_SESSION_ID` and Antigravity 2.0 sets `ANTIGRAVITY_CONVERSATION_ID`; nothing
+ * in this repo confirms a variable naming the chat on Codex, opencode or Cursor.
  */
 export function hostChat(env) {
-    const id = env.CLAUDE_CODE_SESSION_ID;
-    return id !== undefined && SESSION_ID.test(id) ? { platform: "claude-code", id } : undefined;
+    const claudeId = env.CLAUDE_CODE_SESSION_ID;
+    if (claudeId !== undefined && claudeId !== "") {
+        return SESSION_ID.test(claudeId) ? { platform: "claude-code", id: claudeId } : undefined;
+    }
+    const agyId = env.ANTIGRAVITY_CONVERSATION_ID;
+    return agyId !== undefined && SESSION_ID.test(agyId)
+        ? { platform: "antigravity", id: agyId }
+        : undefined;
 }
 /**
  * A chat's fingerprint on `session` status rows: `fp:` + the first 12 hex of
@@ -324,31 +341,33 @@ function subagentCalls(file) {
     }
     return calls;
 }
-/**
- * The run's subagents' context peaks per agent type, from every Claude Code chat that ran
- * it: the chat running the close, and each chat whose fingerprint `chats` holds (the run's
- * `session` rows). Transcripts: `<claudeDir>/projects/<project>/<session>/subagents/agent-*.jsonl`,
- * each with its `agent-*.meta.json` naming the agent type (`unknown` without one). Each model
- * call goes by its own timestamp: a subagent counts in `runs` when one of its calls falls in
- * [startMs, endMs], and `peak` is the largest of those calls. Context of one model call =
- * input + cache write + cache read tokens, the same sum the harvest's `contextPeak` takes.
- * Undefined when no chat is known, no transcript is found or no subagent called the model
- * in the run. Never throws: a folder or transcript that cannot be read counts as absent.
- *
- * Claude Code only. The other hosts bkit renders for record nothing here:
- * - Cursor keeps no token counts in its local chats (the harvest reads them and finds none).
- * - Codex (`~/.codex/sessions/.../rollout-*.jsonl`, `token_count` events) and opencode
- *   (`~/.local/share/opencode/opencode.db`) keep token counts, but nothing in this repo
- *   confirms an environment variable naming the running session, so a close cannot tell its
- *   own run's transcripts from another chat's.
- * - Antigravity keeps protobuf in SQLite whose token fields nothing in this repo documents.
- */
-export function agentContextBlock(startMs, endMs, src, chats = []) {
-    const sid = src.sessionId !== undefined && SESSION_ID.test(src.sessionId) ? src.sessionId : null;
-    const wanted = new Set(chats);
-    if (sid === null && wanted.size === 0)
+/** One Antigravity 2.0 conversation transcript's model calls: `[ms, context]` each, or null when unreadable. */
+function plannerCalls(file) {
+    const read = readTextFile(file);
+    if (!read.ok)
+        return null;
+    const calls = [];
+    for (const line of read.text.split("\n")) {
+        const parsed = line.trim() === "" ? null : parseJson(line);
+        if (parsed === null || !parsed.ok)
+            continue;
+        const d = parsed.value;
+        if (d === null || typeof d !== "object")
+            continue;
+        if (d.type !== "PLANNER_RESPONSE")
+            continue;
+        const at = msOf(d.created_at);
+        if (!Number.isFinite(at))
+            continue;
+        const n = (k) => (typeof d[k] === "number" ? d[k] : 0);
+        calls.push([at, n("input_tokens") + n("cache_read_tokens")]);
+    }
+    return calls;
+}
+function claudeContextBlock(startMs, endMs, claudeDir, sid, wanted) {
+    if (!claudeDir)
         return undefined;
-    const projects = path.join(src.claudeDir, "projects");
+    const projects = path.join(claudeDir, "projects");
     const top = readDirNames(projects);
     if (!top.ok)
         return undefined;
@@ -383,6 +402,70 @@ export function agentContextBlock(startMs, endMs, src, chats = []) {
     }
     return Object.keys(byAgent).length === 0 ? undefined : { host: "claude-code", byAgent };
 }
+function antigravityContextBlock(startMs, endMs, appDataDir, cid, wanted) {
+    if (!appDataDir)
+        return undefined;
+    const brain = path.join(appDataDir, "brain");
+    const names = readDirNames(brain);
+    if (!names.ok)
+        return undefined;
+    let peak = 0;
+    let runs = 0;
+    for (const name of names.names.sort()) {
+        if (!SESSION_ID.test(name))
+            continue;
+        if (name !== cid && !wanted.has(chatFingerprint("antigravity", name)))
+            continue;
+        const file = path.join(brain, name, ".system_generated", "logs", "transcript.jsonl");
+        const inRun = (plannerCalls(file) ?? []).filter(([at]) => at >= startMs && at <= endMs);
+        if (inRun.length === 0)
+            continue;
+        runs++;
+        for (const [, c] of inRun)
+            if (c > peak)
+                peak = c;
+    }
+    return runs === 0
+        ? undefined
+        : { host: "antigravity", byAgent: { orchestrator: { peak, runs } } };
+}
+/**
+ * The run's context peaks per agent type, from Claude Code or Antigravity 2.0 transcripts:
+ * - Claude Code: `<claudeDir>/projects/<project>/<session>/subagents/agent-*.jsonl`, each with
+ *   `agent-*.meta.json` naming the agent type (`unknown` without one); context = `input_tokens +
+ *   cache_creation_input_tokens + cache_read_input_tokens`.
+ * - Antigravity 2.0: `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl`,
+ *   reading `PLANNER_RESPONSE` entries under `byAgent.orchestrator`; context = `input_tokens +
+ *   cache_read_tokens`.
+ * Each model call goes by its own timestamp in [startMs, endMs], across the chat running the
+ * close and each chat whose fingerprint `chats` holds (the run's `session` rows). Undefined when
+ * no chat is known, no transcript is found or no model call fell in the run. Never throws: a
+ * folder or transcript that cannot be read counts as absent.
+ *
+ * The other hosts bkit renders for record nothing here:
+ * - Cursor keeps no token counts in its local chats (the harvest reads them and finds none).
+ * - Codex (`~/.codex/sessions/.../rollout-*.jsonl`, `token_count` events) and opencode
+ *   (`~/.local/share/opencode/opencode.db`) keep token counts, but nothing in this repo
+ *   confirms an environment variable naming the running session, so a close cannot tell its
+ *   own run's transcripts from another chat's.
+ */
+export function agentContextBlock(startMs, endMs, src, chats = []) {
+    const wanted = new Set(chats);
+    if (src.sessionId !== undefined && src.sessionId !== "") {
+        if (!SESSION_ID.test(src.sessionId))
+            return undefined;
+        return claudeContextBlock(startMs, endMs, src.claudeDir, src.sessionId, wanted);
+    }
+    if (src.conversationId !== undefined && src.conversationId !== "") {
+        if (!SESSION_ID.test(src.conversationId))
+            return undefined;
+        return antigravityContextBlock(startMs, endMs, src.appDataDir, src.conversationId, wanted);
+    }
+    if (wanted.size === 0)
+        return undefined;
+    return (claudeContextBlock(startMs, endMs, src.claudeDir, null, wanted) ??
+        antigravityContextBlock(startMs, endMs, src.appDataDir, null, wanted));
+}
 /**
  * After the close's CI dispatch: append the run's `outcome` row again with the
  * dispatch added to `ci`, and `ending` `close-failed` when CI never started
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 09e022937..7bb890f78 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -37,7 +37,7 @@ import { anchorBkitStatus, pushBranch, readAnchor, restoreBranchRows, stampAncho
 import { AUTO_LABEL, AUTO_ROUTE_SUFFIX, buildComment, issueParts, parseComments, sortOldestFirst, trackerState, transitionLabels, } from "./issues.js";
 import { EXIT_EMPTY, activeRecord, changedOutside, appendRunCommits, commitBookkeeping, gitRaw, nulList, ownPathCommit, ownSet, removeRecord, appendLedgerRows, runRows, unionLedgers, writeParkedCommits, } from "./ledgers.js";
 import { readIssueTracker } from "./fids.js";
-import { agentContextBlock, buildBlock, chatFingerprint, ciList, claudeTranscripts, hostChat, planBlock, planFiles, runChats, runLines, runStatusRows, stepsBlock, timeBlock, } from "./run-facts.js";
+import { agentContextBlock, antigravityTranscripts, buildBlock, chatFingerprint, ciList, claudeTranscripts, hostChat, planBlock, planFiles, runChats, runLines, runStatusRows, stepsBlock, timeBlock, } from "./run-facts.js";
 import { buildSummary, refOf, SUMMARY_WORKFLOWS } from "./summary.js";
 import { parsePlans, parseWorkstreams } from "./plans.js";
 import { EXIT_LOCK_BUSY, EXIT_REMOVE_FAILED, EXIT_SPLIT_BUCKET, acquireWorkflowLock, owns, readHolder, readRunsLenient, releaseLock, resolveMonth, workflowLockPath, } from "./locks.js";
@@ -1237,9 +1237,13 @@ export function closeWorkflow(cwd, o, log) {
         : ledgerRows(path.join(where.tree, "docs", "deferrals.jsonl"))
             .map((r) => normalize(r))
             .filter((r) => byWorkflow(r) === workflow && Number(r.ts) >= startKnown);
+    const home = os.homedir();
     const context = startKnown === undefined
         ? undefined
-        : agentContextBlock(startKnown, endMs, claudeTranscripts(process.env, os.homedir()), runChats(runRowsOf));
+        : agentContextBlock(startKnown, endMs, {
+            ...claudeTranscripts(process.env, home),
+            ...antigravityTranscripts(process.env, home),
+        }, runChats(runRowsOf));
     const outcomeRow = {
         kind: "outcome",
         by,
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 4fcec842f..36204227e 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>265 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2066 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2071 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>384 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>246 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>66 symbols · 4 files"]
@@ -134,7 +134,7 @@ flowchart LR
   end
   nscripts_harvest["scripts/harvest<br/>210 symbols · 2 files"]
   n_bkit_core_engine_commands -->|504| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|435| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|438| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|224| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|187| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|147| n_bkit_core_engine_shared
@@ -289,7 +289,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_prs["prs<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_repo["repo<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>39 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>29 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>34 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runs["runs<br/>88 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runtime["runtime<br/>20 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_status["status<br/>40 symbols · 1 files"]
@@ -353,11 +353,11 @@ flowchart LR
   n_bkit_core_engine_commands_ci_ci -->|39| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|36| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|34| n_bkit_core_engine_commands_workflow_ledgers
+  n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_status -->|32| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_issues -->|31| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|30| n_bkit_core_engine_commands_workflow_status
-  n_bkit_core_engine_commands_workflow_workflows -->|30| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_runs -->|28| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_branches -->|27| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_status -->|27| n_bkit_core_engine_commands_lib
@@ -439,6 +439,7 @@ flowchart LR
   n_bkit_core_engine_commands_setup_setup -->|12| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_junit -->|12| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_repo -->|12| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_run_facts -->|12| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_tests -->|12| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|12| n_bkit_core_engine_commands_workflow_branches
@@ -479,7 +480,6 @@ flowchart LR
   n_bkit_core_engine_commands_lib -->|9| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_branches -->|9| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_open_decision -->|9| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_run_facts -->|9| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_commands_workflow_repo
   n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_commands_workflow_tracker
