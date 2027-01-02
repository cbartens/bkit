# IDE / Host Differences

<!-- bkit:managed v6.4.0 — do not edit; run `bkit upgrade` to refresh -->

> [!CAUTION]
> **Purpose:** The authoritative inventory of how the IDE hosts differ, and the source of truth for what changes between each host's version of the commands and subagents. The install script's transform rules follow it.
>
> **Rules:**
>
> - Follow `.bkit/authoring.md` § All Agent-Read Files and § Docs when you edit this file.
> - This file ships to every project that installs bkit. Describe the current setup and the trade-offs behind it.
> - Leave out internal labels, such as tracker issue numbers, ledger keys and review-finding ids, and leave out project history. Decisions go in `docs/decisions.jsonl`, and incidents go in `docs/knowledge.jsonl`.
> - Give each concern one row.
> - Update this file when an IDE adds or changes a feature.
> - A concern not listed here is identical on every host, and install copies its files byte-identical.
> - Claude's format is the canonical one. Every transform runs from Claude's format to another host's.

## Supported hosts

<!-- prettier-ignore -->
| Host | Tier | Subagent dir | Command dir | Settings | Hooks | Install |
| --- | --- | --- | --- | --- | --- | --- |
| Claude | canonical | `.claude/agents/` | `.claude/commands/` | `.claude/settings.json` | `.claude/hooks/` (registered in settings) | `bkit install --claude` |
| Codex | additive (opt-in) | `.codex/agents/` (TOML) | none — skills (below) | none (`openai` = reserved built-in id) | `.codex/hooks/bkit-gateguard.cjs` + `.codex/hooks/bkit-guardrails.cjs` + `.codex/hooks/bkit-readguard.cjs` + `.codex/hooks/bkit-rules.cjs` (PreToolUse `apply_patch` / `Bash`, PreCompact, via `.codex/hooks.json`) | `bkit install --codex` |
| Antigravity | additive (opt-in) | `.agents/plugins/bkit/agents/` | none — skills (plugin, below) | `AGENTS.md` + `GEMINI.md` (workspace rules) | `.agents/plugins/bkit/hooks/bkit-rules.cjs` (`SessionStart`) + `bkit-gateguard.cjs`, `bkit-guardrails.cjs`, `bkit-readguard.cjs` (`PreToolUse` on IDE + App 2.0 edit / read / `run_command` tools, via `.agents/plugins/bkit/hooks.json`) | `bkit install --antigravity` |
| Cursor | derived | `.cursor/agents/` | `.cursor/commands/` | `.cursor/settings.json` + `.cursor/environment.json` + `.cursor/Dockerfile` (templates, `.bkit/templates.md`) | `.cursor/hooks/` (registered in `.cursor/hooks.json`) | `bkit install --cursor` |
| OpenCode | additive (opt-in) | `.opencode/agents/` | `.opencode/commands/` | `.opencode/opencode.json` | `.opencode/plugin/bkit-gateguard.js` + `.opencode/plugin/bkit-guardrails.js` + `.opencode/plugin/bkit-readguard.js` + `.opencode/plugin/bkit-rules.js` (tool execute hooks) | `bkit install --opencode=<provider>` |

**Two axes — host != provider.** A **host** is the program that reads what bkit writes, and its dir identifies it (`.claude/`, `.codex/`, `.cursor/`, `.opencode/`, `.agents/plugins/bkit/` for Antigravity). A **provider** is the gateway the tokens are bought through. Model IDs differ per provider, so `prompts.md` § Models has one column per provider, and a shared provider gets one column, never two. Thinking depth differs per host, because the host's config format sets the field name and the ladder (`effort:` on claude, the model-ID suffix on cursor, a `variant:` field on OpenCode, `model_reasoning_effort` on codex), so § Effort has one column per host. Neither table grows as hosts x providers.

**Spend order: subscriptions first, metered overflow second.**

1. **Subscriptions** — Claude, Codex, Antigravity and Cursor are paid up front, so spend their included usage first. Each agent gets the vendor model that buys the most work per included token (§ Selecting pins, First-party plan).
2. **Overflow** — when a subscription's weekly usage runs out, switch to OpenCode on a metered gateway (default `openrouter`) until the usage resets. There Claude is the yardstick: each agent gets the cheapest model closest to its Claude bar, inside a weekly cap (§ Budget band).

**One provider per host = policy, not capability.** Nothing technical forces it: Cursor reaches Claude models, and so does anything behind OpenRouter. The pin follows cost, so each host runs on the gateway whose subscription is already paid. When a subscription is spent, switch the host, not the provider, because the overflow gateway hangs off OpenCode.

<!-- prettier-ignore -->
| Host | Provider | Why |
| --- | --- | --- |
| Claude | `anthropic` | Claude subscription = cheapest path to Claude models |
| Codex | `openai` | ChatGPT subscription |
| Antigravity | `google` | Antigravity free tier / Google subscription — cheapest path to Gemini |
| Cursor | `cursor` | Cursor subscription covers its whole catalog |
| OpenCode | pick one: `openrouter`, `ollama`, `opencode-zen`, `opencode-go`, `anthropic`, `openai`, `google` | overflow host — metered BYO key, runs when subscription usage is spent |

A host with a subscription has a pinned provider and a flag that takes no value (`--claude`, `--codex`). A bring-your-own-key host has a pluggable provider, and its flag names the provider (`--opencode=<provider>`). A per-model deviation goes in the consumer's `## Model Overrides` below `bkit:end`. No provider override exists.

### Codex CLI — three deviations

<!-- prettier-ignore -->
| Concern | On Codex |
| --- | --- |
| Agent files | `.codex/agents/*.toml` (TOML, not markdown). Required: `name`, `description`, `developer_instructions`. Pin + rung: `model`, `model_reasoning_effort`. |
| Workflows = skills, invoked `$bkit-design` | no project-scoped command surface: custom prompts are `~/.codex/prompts` only, not repo-shared, deprecated for skills (upstream declined repo-scoped prompts). bkit renders `.agents/skills/bkit-<workflow>/SKILL.md`, on Codex's skill path (`$REPO_ROOT/.agents/skills`), appending `(Codex)` to each skill's description, opening the body with a redirect banner pointing Antigravity sessions to `.agents/plugins/bkit/skills/bkit-<workflow>/SKILL.md`, and rewriting subagent invocations to `spawn_agent` with `fork_turns: "none"` (§ Subagent invocation). This path is Codex's; Antigravity ships its own skills in a plugin (`.agents/plugins/bkit/skills/`). |
| `tools:` not enforced | No per-agent tool allowlist upstream. `sandbox_mode` cannot substitute, because every bkit agent is write-capable, so all would be `workspace-write`. Each agent gets the full built-in tool set regardless of declared `tools:`. GateGuard still gates, as everywhere. |

> **GateGuard needs the `.codex/` layer trusted.** Codex loads project-local hooks only once that layer is trusted. Until then the hook is installed but never fires, so its presence proves nothing. The same holds for `bkit-guardrails.cjs`. On CLI 0.179.0 trust takes two prompts, folder trust and then `Review 7 hooks`, stored in `~/.codex/config.toml` as `[projects."<repo>"].trust_level` and one `trusted_hash` per hook.
>
> **Codex hooks cannot prompt.** Codex parses a hook's `permissionDecision: "ask"` but does not implement it: an ask is recorded as an error, and the call proceeds, so `bkit-guardrails.cjs` blocks the hard-deny tier for real and refuses the refused-once tier once: the first call of a recoverable command (a main-checkout `git reset`, `git stash push`, a branch switch) is denied with the advice as the reason, and the identical retry by the same agent in the same session runs and is logged privately (§ Guardrails). The hook has no prompt, so the production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`) is a hard deny on every call: the agent asks the human to run it in their own terminal. `.bkit/core/engine/install/modules/index.integration.test.ts` asserts this. Codex's own rules files can prompt: a `prefix_rule` in `.codex/rules/*.rules` takes `decision = "allow"`, `"prompt"` or `"forbidden"`. Rules are experimental and load only once the `.codex/` layer is trusted. bkit writes `.codex/rules/bkit.rules`, which holds only the hard-deny shell rows as `decision = "forbidden"` prefix rules, so Codex refuses them even when the hook is missing; like the hooks, the file loads only once the layer is trusted (§ Permissions / auto-approve, `Shell / destructive` row).

#### Codex sandbox profile for worktrees

Under `sandbox_mode = "workspace-write"`, Codex mounts `<repo>/.git` read-only, which blocks `git worktree add` during `bkit worktrees setup`. `bkit install` and `bkit upgrade` write this profile into the project `.codex/config.toml`, which allows feature worktrees while `.codex` and `.agents` stay read-only:

```toml
default_permissions = "bkit"
approval_policy = "on-request"

[permissions.bkit]
extends = ":workspace"
network.enabled = true

[permissions.bkit.filesystem]
"~/.cache/bkit" = "write"
"~/.local/share/direnv/allow" = "write"

[permissions.bkit.filesystem.":workspace_roots"]
".git" = "write"
".git/hooks" = "read"
```

- With `"~/.local/share/direnv/allow" = "write"`, Codex can approve an `.envrc` that it edited itself. Your own shell then runs that file outside the Codex sandbox when you enter the folder. Read a changed `.envrc` before you enter the folder.
- The same file carries an `approval_mode = "approve"` entry for each of the `codex_app` tools `create_thread`, `send_message_to_thread`, `attach_worktree` and `set_thread_archived`, under `[plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools]`.
- bkit merges only its own entries. It keeps your other keys and tables and any stricter value you set on one of its keys, and it adds no entry that a stricter setting of yours covers. It also keeps `":workspace"` in `default_permissions`, as it keeps a profile name of your own in `default_permissions` or `extends`, and then the `bkit` profile applies only when you select it. While `permissions` is one inline table, bkit adds no profile and leaves `default_permissions` as it is.
- Add the pnpm store (`pnpm store path`), other package caches, and your `XDG_CACHE_HOME` folder when you set one, as `"write"` keys under `[permissions.bkit.filesystem]`. bkit keeps them.
- `bkit uninstall --codex` removes the whole `bkit` profile, your own lines in it included, unless a remaining line of the file still selects or extends it. When any profile stays, uninstall changes bkit's `default_permissions = "bkit"` to `":workspace"`, because Codex refuses a file that defines a profile and selects none.
- In one config file, Codex uses `default_permissions` and ignores `sandbox_mode` and `[sandbox_workspace_write]`. Between files, the project's `.codex/config.toml` wins over `~/.codex/config.toml`, with one exception: a project file whose only sandbox setting is a `[sandbox_workspace_write]` table does not override a `default_permissions` in the home file. With `sandbox_mode`, it does.
- While the project file uses `sandbox_mode` or `[sandbox_workspace_write]` and selects no profile with `default_permissions`, bkit adds no `bkit` profile. For the profile, remove those settings and run `bkit upgrade`.
- Setting `default_permissions = "bkit"` with `network.enabled = true` in `~/.codex/config.toml` applies workstation-wide across all Codex repositories, including untrusted ones. Leave the home selector unset or `":workspace"`.
- Keep `.git/config` writable so Git can record branch tracking config during worktree and push operations.
- Setting `.git/hooks` read-only blocks direct hook edits, but it does not stop Git config directives inside `.git/config`.
- `bkit-guardrails.cjs` catches `git config core.hooksPath` only in trusted `.codex/` repositories, and it does not block direct `.git/config` edits or `core.fsmonitor`, `core.sshCommand`, `credential.helper`, or `diff.external`.
- Use `[permissions.bkit]` only on trusted repositories.
- `bkit check` emits an advisory when `~/.codex/config.toml` sets `sandbox_mode = "workspace-write"` or names a `default_permissions` profile that the file does not define, when it or the project file sets both `sandbox_mode` and `default_permissions`, and when the project file uses the older settings without `default_permissions`.
- In Codex Desktop Worktree mode, `.git` inside a managed linked worktree (`~/.codex/worktrees/<id>/<repo>`) is a pointer file targeting `<main>/.git/worktrees/<id>`. Because `<main>/.git` sits outside the linked worktree root, `".git" = "write"` under `":workspace_roots"` alone does not grant write access to `<main>/.git` unless the main repository root is also writable.

### Antigravity — installs as a workspace plugin

<!-- prettier-ignore -->
| Concern | On Antigravity |
| --- | --- |
| Install layout | the whole host is a workspace plugin at `.agents/plugins/bkit/` (`plugin.json` + `skills/` + `agents/` + `hooks.json` + `hooks/`) — Antigravity's own packaging surface, activated per project. `.agents/` root stays the dedicated Codex install. Optional `"$schema"` in `plugin.json` and `"statusMessage"` on hook entries in `hooks.json` are ignored by Antigravity and kept harmlessly. |
| Workflows = skills at `.agents/plugins/bkit/skills/bkit-<workflow>/SKILL.md` | Antigravity auto-discovers a workspace plugin's `skills/`, and each plugin skill appends `(Antigravity)` to its description. Codex's workflow skills stay at `.agents/skills/bkit-*/` with `(Codex)` descriptions and a top-of-file redirect banner pointing Antigravity sessions to `.agents/plugins/bkit/skills/`; with both hosts installed Antigravity's selector lists both sets (accepted; `antigravity-codex-skill-overlap` advisory names which to pick). `/<skill>` in an interactive CLI chat loads only the first 24,000 bytes of the skill body and ends it with `<truncated {n} bytes>`. `agy -p` and the App load no body: the agent opens the file itself, and each read returns at most 46,080 bytes and names the `ByteOffset` to continue from (CLI 1.6.4, App 2.43.1). A rendered skill over 24,000 bytes therefore opens with a **Whole prompt:** line that tells the agent to read the whole file before anything else. |
| Prompt files + native `invoke_subagent` / `swarm` | prompts at `.agents/plugins/bkit/agents/*.md` — frontmatter `name`/`description`, model pin from § Models `Google` column (defaulting every role to `gemini-4-neon`, with `gemini-4-carbon` and `gemini-4-hydrogen` available via `google` overrides), `effort` from § Effort `Antigravity` column (clamped to each model's top rung), `tools:` respelled to Antigravity tool names. In a custom agent's frontmatter, Antigravity accepts `model:` only as `inherit\|flash_lite\|flash\|pro` or left out, and its loader skips a file with any other value, exact model IDs included (CLI 1.6.4, App 2.43.1). It defaults to read-only when `tools:` is omitted, and `Model: "pro"` resolves to `gemini-4-hydrogen-tiered-xhigh` (a downgrade from Carbon and Neon). bkit keeps the exact pins, because workflow skills read `.agents/plugins/bkit/agents/*.md` by path and take `model:` and `effort:` from them. An empty `agy agents` list and an `Invalid model tier` error from `agy plugin validate` for every bkit agent file are therefore expected. Workflow skills use one effective-pin delegation rule across fresh dispatches, retries and re-asks: resolve `model:` and `effort:` from `.agents/plugins/bkit/agents/<name>.md` with any explicit dispatch pin taking precedence; spawn privately via `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`) only when the session matches both model and effort; otherwise spawn via the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`, repeating `<model>-<effort>` in the brief, then `kill` once reported), and if `swarm` is unavailable report which `<model>-<effort>` could not be started and leave the role pending instead of silently falling back. Before a `swarm` start they check `swarm` `action: "models"` for `<model>-<effort>`, and start the helper when the list cannot be read. A missing `gemini-4-neon` runs on `gemini-4-carbon` at most at `high`, recorded with `bkit status row --type=model-fallback`; when Carbon is missing too, or any other model is missing, the role stays pending and the IDs are reported. A replacement for a killed helper gets a new `name`. Each spawned subagent reads and follows its `.agents/plugins/bkit/agents/<name>.md` prompt file in a fresh conversation with no parent history, its own `conversationId`, and the active IDE or App 2.0 tool set plus MCP servers. An `invoke_subagent` child runs every bkit hook. A `swarm` worker runs none: on App 2.41.3 it gets no `SessionStart` advisory and no `PreToolUse` guard, so its `git push --force` and `cat .env` run, and only Antigravity's own Permission Grants (`globalPermissionGrants.ask` / `deny`) stop it; their `ask` reaches the coordinator chat. A `swarm` worker has no `invoke_subagent` either: it adds a helper for its own piece with `swarm` `action: "add"`, the helper reports back to that worker, and the worker may `kill` only helpers it added (coordinator guide bundled with CLI 1.6.3). `run_command` starts every call in a fresh shell (no persistent `cd`), so workflow skills rewrite the persistent-cwd note and instruct worktree commands to prefix `cd "{WORKTREE_PATH}" && ...`. |
| Session + context telemetry | Antigravity 2.0 exports `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` (fallback `~/.gemini/antigravity`) to `run_command` subprocesses. `bkit workflows start` records the conversation's `antigravity` `session` fingerprint in `status.jsonl`, and `bkit workflows close` reads `PLANNER_RESPONSE` entries (`input_tokens + cache_read_tokens`, `created_at` in the run window) from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` (plus any Antigravity conversation named in the run's `session` rows) into `outcome.context` (`host: "antigravity"`, `byAgent.orchestrator`). Subagent conversations linked to a chat by its spawner field in the `.db` roll up under that chat and are recorded per agent type in `byAgent`; a conversation known only by its transcript has no spawner link, stays its own entry and is not rolled up. |

> **Antigravity tool names differ from Claude's (and across IDE/CLI vs App 2.0).** Prompt frontmatter (`applyAntigravityPrompt` / `antigravityToolsBlock` in `.bkit/core/engine/render/hosts.ts`) maps `Read`→`view_file`, `Write`→`write_to_file`, `Edit`→`replace_file_content`, `Bash`→`run_command`, `Grep`→`grep_search`, `Glob`→`list_dir`, `WebSearch`→`search_web`, `WebFetch`→`read_url`, and keeps `mcp__<server>__<tool>` unchanged. Antigravity App 2.0 names file tools `read_file` (`Path`, `StartLine`, `EndLine`, `ByteOffset`), `write_file` (`Path`) and `edit_file` (`Path`), while Antigravity IDE/CLI uses `view_file` (`AbsolutePath`), `write_to_file` (`TargetFile`), `replace_file_content` (`TargetFile`) and `multi_replace_file_content` (`TargetFile`); both use `run_command` (`CommandLine`).
>
> **Rules + GateGuard + ReadGuard + guardrails wired from `.agents/plugins/bkit/hooks.json`.** `bkit-rules.cjs` runs on `SessionStart` (flat handler list), injecting the rules-read advisory via `{ injectSteps: [{ systemMessage: { systemMessage } }] }` once per conversation (parent and each `invoke_subagent` child alike), with a `PreToolUse` fallback for older matchers. `bkit-gateguard.cjs`, `bkit-guardrails.cjs` and `bkit-readguard.cjs` run on `PreToolUse` with matchers covering both IDE/CLI and App 2.0 tool names (`write_to_file\|replace_file_content\|multi_replace_file_content\|write_file\|edit_file` and `view_file\|read_file\|run_command`). They run the same fail-open engines as the other hosts on Antigravity's contract, live-verified on `agy`: stdin `{ conversationId, toolCall: { name, args }, workspacePaths }`, stdout `{ decision, reason }`. Only a `deny`'s reason reaches the model on `PreToolUse`, so every `PreToolUse` advisory denies the call once with the advisory as `reason` and lets the identical retry through. The guardrails hard-deny tier blocks every time, the refused-once tier refuses the first call and runs the identical retry, and the production tier is a hard deny until a live check shows Antigravity's own `ask` reaches the owner (§ Guardrails, live checks). Guardrails also gates `view_file` and `read_file` secret reads (§ Permissions / auto-approve). Plugin hook commands run with the plugin dir (`.agents/plugins/bkit/`) as cwd, so each command tries `hooks/<file>` first, then `.agents/plugins/bkit/hooks/<file>`.

**Explicit host axis (no implicit full):** `bkit install` requires at least 1 module flag or `--tracker=`, and a bare `bkit install` errors. `--tracker=` re-renders every installed host. Every host is named explicitly, and hosts compose: `bkit install --claude --cursor --opencode=opencode-zen` installs all three, plus the implicit core. `--opencode` cannot render without `=<provider>` (strict allowlist). To switch providers, re-run install. All hosts render from `.bkit/`, and run state lives in `status.jsonl`, the plan docs and the tracker, never in a host session, so a phase or a resumed run can move across hosts or providers mid-feature, with identical gates and per-agent pins: hit the limit on one, and continue on another. `bkit status` shows the installed hosts and the active providers, and `bkit doctor` checks credentials and tool reachability.

**Cheap models inside an IDE — no extension needed.** A host is its dir, not the window its process runs in. `bkit install --claude --cursor --opencode=openrouter`, with OpenCode in the IDE's integrated terminal, runs every agent pin, GateGuard and the full workflow on OpenRouter while you edit in Cursor. This is the supported path when the Claude subscription is spent.

> **Curated-column status (complete).** Every allowlisted provider ships curated per-agent model pins in `prompts.md` § Models, so an install is ready to run. Both OpenAI-compatible providers and both OpenCode gateways are curated after a live catalog probe, which confirms each model exists on the provider. The per-model tool-calling smoke test (a `tools:` chat/completions round-trip emitting `tool_calls`; `/models` alone != proof) has not been run on the current pins (`prompts.md` § Live model-ID verification). The OpenCode catalogs come from models.dev, not `/zen/v1/models`: that REST endpoint returns Zen only and cannot see Go-only models (`minimax-m3`, `qwen3.7-plus`, …). models.dev is the source of truth (`opencode` = Zen, `opencode-go` = Go). `opencode-go` is curated from the models.dev/Go endpoint. Prefer pins within the Go 5h window. `opencode-zen` is existence-validated via models.dev. § Provider models has the live-probe recipe and the tier rationale.

**Additive multi-provider install:** `bkit install --opencode=<provider>` is additive: a second provider adds its block to `opencode.json` and keeps the first. Agent frontmatter (`model:`) re-renders to the last-installed (active) provider, and the other blocks stay for interactive switching and overrides. The installed providers go in `bkit.providers.opencode.installed: string[]` in `package.json`, and the active one in `bkit.providers.opencode.default`. `bkit status` lists them all, marks the active one, and prints the `model:` pins read from `.opencode/agents/*.md`. `bkit doctor` checks all credentials. `bkit uninstall --opencode=<provider>` removes one provider surgically, taking its block and its array entry. When it removes the active provider, the first remaining provider becomes active, and agents and commands re-render to its pins, so `bkit check` stays green. A bare `bkit uninstall --opencode` tears down the entire OpenCode host.

OpenCode installation detection uses `.opencode/agents/`. Residual runtime files in `.opencode/` after uninstall do not mark the integration as installed or require a provider.

A new host needs a row in the table above, a `run<Host>Module` (`.bkit/core/engine/install/modules/<host>.ts`), a manifest block (`.bkit/core/engine/install/manifest.ts`), `.bkit/core/.<host>/hooks/` (with the host config JSON in `.bkit/shared/.<host>/`), a GateGuard case in `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` and a ReadGuard case in `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts`. A new provider needs an entry in `OPENCODE_PROVIDERS` (`.bkit/core/engine/shared/egress.ts`), after which `tsc` demands its `OPENCODE_PROVIDER_DEFAULTS` and `GATEWAY_COLUMN` (`.bkit/core/engine/render/models.ts`) entries. It also needs a curated `prompts.md` § Models column.

---

## macOS GUI-isolation — `bkit cursor` / `bkit opencode` / `bkit antigravity`

**Root cause:** macOS GUI apps (Dock / Finder / Spotlight) run under `launchd`, and they do not inherit the login shell's env. `direnv` exports from `.bkit/.env` stay in the shell. Token placeholders (`${BKIT_GH_TOKEN}` in `.cursor/mcp.json`, `{env:BKIT_OPENCODE_API_KEY}` in `.opencode/opencode.json`) and subprocess credentials (`BKIT_GH_TOKEN` in Antigravity `run_command` calls and stdio MCP servers) then resolve empty, and CLI or MCP auth fails.

**Shared service env (OpenCode):** `{env:…}` in `.opencode/opencode.json` resolves in OpenCode's background service. That service is machine-global, one per user, and its env is fixed when the service starts. A repo-local direnv `.env` is invisible to it (one repo's `apps/web/.env.local` never reaches another), and the service env is the union of every repo's MCP tokens. To add or rotate a token, source it, then run `opencode service restart`.

**Fix — launcher verbs:** `bkit cursor` / `bkit opencode` / `bkit antigravity` exec the app binary with `.bkit/.env` merged into the child env. The fix is dynamic and per-repo, and it keeps no global state.

```
bkit cursor       # /Applications/Cursor.app/Contents/MacOS/Cursor
bkit opencode     # /Applications/opencode.app/Contents/MacOS/opencode
bkit antigravity  # /Applications/Antigravity.app/Contents/MacOS/Antigravity
```

- **Quit first.** A running instance keeps its launch-time env, so quit the app (`Cmd+Q`) before re-running the verb.
- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from the merged environment: a non-empty shell value wins over the same key in `.bkit/.env`, and every `.bkit/.env` key reaches the launched program. The launcher ignores the file when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). A file that a repo further up tracks is ignored too, and so is a file in a submodule folder that has no `.git`. It also ignores a file whose content is stored as an object in a repo that it asks, because it may have come with a branch. That includes the usual changes that a checkout makes to line ends and `$Id$`, and the user's own file once Git stored it (a commit, `git add` or a stash): new content loads. A file without a value gives no warning. It follows one link only: a `.bkit/.env` that leads straight to the `.bkit/.env` at the root of another checkout of this repo, as bkit links it in a worktree. That file is judged there by the same rule, and it must be a real file. It ignores a file behind any other link. It also ignores the file inside a Git repo when Git cannot answer for a checkout that it asks, and the warning names the cause. It ignores it too when such a checkout has a commit but no Git index, or when the listing of a repo further up passes the output limit. Each warning says what to do next, and the launch uses the shell environment and the default binary. When Git is not installed, a real file still loads and a linked one does not.
- **Cursor:** the verb passes the repo `cwd` as a positional argument.
- **OpenCode:** the verb passes no positional argument, and OpenCode reads `opencode.json` from `cwd`.
- **Antigravity:** the verb spawns detached with no positional argument and `cwd` inherited, so `run_command` subprocesses and stdio MCP servers inherit `.bkit/.env`.
- **Claude and Codex:** no GUI launcher verb (`bkit claude` / `bkit codex`). Both are CLI-first hosts that inherit `direnv` from the terminal; Dock-launched Claude Desktop and Codex Desktop sessions use the `launchd` tip instead.

**`bkit doctor` check:** reports each `.bkit/.env` key that has a non-empty value in the file but is absent from `process.env`, which marks a Dock / Finder session. Its advisory points to `bkit cursor` / `bkit opencode` / `bkit antigravity`.

**launchctl fallback (opt-in, not recommended):** it exposes the key to every app in the login session, not only the intended one, and the key does not persist across reboots. It needs a manual re-run after each restart, and manual rotation and removal, so prefer the launcher verbs.

```bash
launchctl setenv BKIT_GH_TOKEN "$BKIT_GH_TOKEN"
launchctl setenv BKIT_OPENCODE_API_KEY "$BKIT_OPENCODE_API_KEY"
# then relaunch from Dock — values survive until next reboot
```

The persistent variant is a `RunAtLoad` LaunchAgent plist (`~/Library/LaunchAgents/`) with one `setenv` per token. It has the same rotation caveat.

---

## Subagent invocation (tool + prefix)

<!-- prettier-ignore -->
| Host | Tool name | Prefix | Example |
| --- | --- | --- | --- |
| Claude | `Agent` | `@` | `@bkit-build-plan-tasks` invoked via `Agent` tool |
| Codex | `spawn_agent` (`fork_turns: "none"`) | `@` | `@bkit-build-plan-tasks` invoked via `spawn_agent` tool (`fork_turns: "none"`) |
| Antigravity | `invoke_subagent` / `swarm` route (per **Subagent spawns**) | `.agents/plugins/bkit/agents/` | `.agents/plugins/bkit/agents/bkit-build-plan-tasks.md` invoked via `invoke_subagent` / `swarm` route (per **Subagent spawns**) |
| Cursor | `Task` | `/` | `/bkit-build-plan-tasks` invoked via `Task` tool |
| OpenCode | `subagent` | `/` | `/bkit-build-plan-tasks` invoked via `subagent` tool |

**Transform (Claude → Codex, workflow skills):**

- Replace literal `` `Agent` tool `` with `` `spawn_agent` tool (`fork_turns: "none"`) ``.
- Insert a `- **Subagent spawns:**` protocol bullet in every workflow skill that invokes subagents, requiring `fork_turns: "none"` on every `spawn_agent` call (including retries and re-asks) and `followup_task` for continuing an already-spawned subagent. Codex's `spawn_agent` otherwise defaults `fork_turns` to `"all"`, which copies the full parent conversation into every subagent and locks the subagent to the parent's model and reasoning effort.
- Keep `@<name>` unchanged, and leave workflows with no subagent calls (`bkit-auto`) untouched.

**Transform (Claude → Antigravity, workflow skills):**

- Replace literal `` `Agent` tool `` with `` `invoke_subagent` / `swarm` route (per **Subagent spawns**) ``.
- Replace literal `` `Skill` tool `` (and `bkit-auto` Step 2 / Gate 2 exit wording) with `` `read_file` / `view_file` tool (`.agents/plugins/bkit/skills/<name>/SKILL.md`) `` executed in-session.
- Replace `@<name>` on `**Subagent:**` lines and actionable retry / re-ask `` invoke `@bkit-...` `` directives (rewriting every backticked `@bkit-*` token on the line, including normal and `-raised` twins) with `.agents/plugins/bkit/agents/<name>.md` (referring fresh dispatches, retries and re-asks to **Subagent spawns**, and `send_message` / `@name` to continue an active subagent), leaving prose mentions and gate checklists unchanged.
- Open a skill over 24,000 bytes with the **Whole prompt:** line, which names the skill's own path and its last section.
- Rewrite stateful `cd` instructions in `- **Worktrees:**`, subagent `Context:` lines and step bodies so `run_command`'s fresh-shell behaviour does not conflict with worktree checks.
- Insert `- **Subagent spawns:**` and `- **Shell cwd:**` protocol bullets in every workflow skill that invokes subagents, naming the effective-pin rule (read `model:` and `effort:` from `.agents/plugins/bkit/agents/<name>.md` with explicit dispatch pins taking precedence; `invoke_subagent` with `TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"` only when the session matches both model and effort; `swarm` `action: "add"` with exact `<model>-<effort>` repeated in the brief, a `<= 24`-character lowercase worker `name` dropping the `bkit-<phase>-` prefix, `swarm_wait` or turn-end before `kill` on completion whenever model or effort differs; report the missing `<model>-<effort>` and leave the role pending instead of silently falling back if `swarm` is unavailable; never `Model: "pro"`; `send_message` / `@name` for continuations) and `cd "{WORKTREE_PATH}" && ...` for worktree shell calls.

**Transform (Claude → Cursor, command bodies):**

- Replace literal `` `Agent` tool `` with `` `Task` tool ``.
- Replace `using \`Agent\` tool`with`using \`Task\` tool`.
- Replace literal `` `Skill` tool `` with `` `Task` tool `` (for slash commands: Cursor's `Task` covers both subagents and slash commands, where Claude splits them into `Agent` and `Skill`).
- Replace `using \`Skill\` tool`with`using \`Task\` tool`.
- Replace `@<name>` with `/<name>` for every kebab-case identifier on `**Subagent:**` lines, actionable retry / re-ask `` invoke `@bkit-...` `` lines (including normal and `-raised` twins) and the protocol description block. Leave `@` alone everywhere else (anchors, email, npm scopes).
- Subagent body files hold no invocation phrasing, so they get no body transform.

---

## Subagent files

### Frontmatter

<!-- prettier-ignore -->
| Field | Claude | Cursor | OpenCode | Notes |
| --- | --- | --- | --- | --- |
| `name` | required | required | required | kebab-case, must match filename. Identical. |
| `description` | required | required | required | Identical. |
| `effort` | required (`low` / `medium` / `high` / `xhigh` / `max` — last two model-gated; Opus and Sonnet accept `xhigh`) | emitted from the Cursor column of the effort table in `prompts.md` § Frontmatter Conventions (`applyT3`) | emitted as a separate `variant:` field | `applyOpencodeAgent` reads the § Effort OpenCode column and writes it to `variant:`, not as a `#`-suffix on the model, because 1.x keeps the suffix in its model id and fails lookup. The OpenCode column ceilings out, so `medium` / `high` / `xhigh` / `max`→`max` and `low`→`none`, then `clampOpencodeVariant` clamps that to what the pinned model exposes on the gateway (`prompts.md` § Effort). The ollama gateway omits `variant:` entirely: its provider builds models with no variants, so any variant there is a hard 2.0 error. |
| `tools` | required (e.g. `[Read, Grep, Glob, Write, Edit, Bash, WebFetch, WebSearch]`) | supported (allowlist) + `disallowedTools` denylist | object map `{ <tool>: true }` | Identity mapping on Cursor (verified), not enforced by Cursor CLI 2026.10.01 (measured: a `tools: [Read]` subagent keeps `Shell` / `Write` / every MCP tool); not measured on Grok Build 2.0.25, which runs `.claude/agents/` instead (§ Cursor model catalog). OpenCode: built-ins lowercased; `mcp__<server>__<tool>` respelled `<server>_<tool>` (`mcp__serena__*` → `serena_*`). OpenCode 2.6.5 compiles `tools:` into allow rules placed after every `opencode.json` `ask` / `deny` row, and the last match wins, so a subagent's `bash` / `read` entries override those rows. |
| `permissionMode` | required (`acceptEdits` standard) | not supported | not supported | Drop on Cursor and OpenCode. |
| `maxTurns` | required | not supported | not supported | Drop on Cursor and OpenCode. |
| `autoCompactWindow` | rendered from `bkit.providers.autoCompactWindow` (default `400000`) on every `bkit-*` agent | not supported | not supported | Claude-only (omitted in prompt sources; rendered at install and upgrade from `package.json` `bkit.providers.autoCompactWindow`, default `400000`). Other hosts: § Context compaction. |
| `model` | required (explicit Claude model ID — see `prompts.md` § Frontmatter Conventions effort→model mapping) | required | required (provider-prefixed, e.g. `openrouter/moonshotai/kimi-k3`) | Pinned per-agent. Claude locks model. Cursor drives runner via T3. OpenCode: `<provider>/<model-id>` (see `prompts.md` § Models, columns `OpenRouter` / `Ollama` / …). |
| `readonly` | not supported (use `tools` allowlist) | optional boolean | not supported | Cursor: derive from `tools` (true if no `Edit`/`Write`/`Bash`). |
| `is_background` | not supported | optional boolean (Cursor 2.4+) | not supported | Default false. Reserve for future opt-in on parallelisable subagents. |
| `reasoningEffort` | not a frontmatter field (use `effort`) | not supported | not a field — OpenCode carries effort as a `variant:` field | `applyOpencodeAgent` emits `variant: <name>` (1.x reads it natively; 2.0 joins `model` + `variant` internally). A `#`-suffix on the `model` pin breaks 1.x and hard-errors on 2.0 when the model exposes no such variant. |

### Body

The body is identical on every host. Process steps, verdict and findings (`## Verdict` / `## Findings`), `Read:` / `Write:` paths and `> ⛔ STOP` stay unchanged, with no transform.

Cursor model assignment: § Models below. It is a per-agent lookup, not derived from the effort tier.

---

## Models

> **Effort vs model — different mechanisms.** On Claude, `effort: low|medium|high|xhigh` sets the thinking budget on the pinned model. On Cursor, each agent has an explicit `model:`, and the agents use a diversity of native-pool models (`grok-4.7-{effort}` / `composer-2.5`, with no API-pool defaults). Cursor ignores `effort:` when it resolves a subagent's model, so Grok cells carry the effort as an ID suffix (`grok-4.7-medium`, `-high`, `-xhigh`). The per-agent model assignment is canonical: derive Cursor's `model` from `prompts.md` § Models, not from `effort` alone.

### Cursor model catalog

The pinned selections are canonical in `prompts.md` (§ Models `Cursor` column and § Orchestrators), not here. The Cursor set churns, so use the pull recipe below.

> **Default install = first-party pool only.** The shipped Cursor pins are `grok-4.7-{effort}` and `composer-2.5`, so workflows keep running when API credits are exhausted. API-pool models (Claude / GPT / Fable) are opt-in via `prompts.md` § Model Overrides, never default pins. To use Opus when you have API credits, paste the ready-to-use Opus override block in `prompts.md` § Model Overrides. It maps every Claude-opus-tier agent → `claude-opus-5-6`. The Sonnet-tier override is `claude-sonnet-5-6` or `gpt-6.2-sol`. Then run `bkit install --cursor`. `grok-4.7` scores 45.3 on Long Agentic: 27.5 under the opus bar and 17.2 under the sonnet bar.

Tier guidance:

- **`composer-2.5`** ($) — default. Fast and cheap: build executors and utilities. First-party pool.
- **`grok-4.7`** ($$) — default. Depth slots, synthesizers and parallel diversity (every orchestrator, the manager, and the agents that run `claude-opus-5-6` on Claude). Orchestrators and the manager run `grok-4.7`, with the effort set at launch. First-party pool (Cursor and SpaceXSI), 45.3 on LiveBench Long Agentic, at the same price as `grok-4.5`. Agent files pin `grok-4.7-low` / `-medium` / `-high` / `-xhigh`, at standard speed. A plain `grok-4.7` resolves to `grok-4.7-high-fast`: high effort on the Fast tier, which bills $4/$12 per MTok against $2/$6 beyond the included pool. `-fast` IDs (`grok-4.7-xhigh-fast`, …) pin the Fast tier on purpose.
- **`claude-opus-5-6`** ($$$) — override only. Deep review, audit and synthesis while API credits remain. It is on the API pool and burns credits, so pin it via § Model Overrides, never as a shipped default.
- **`claude-sonnet-5-6`** ($$$) — override only. Sonnet 5.6 on the API pool. Not a shipped default.
- **`gpt-6.*`** ($$$) — override only. An API-pool diversity hedge (`gpt-6.2-sol`, …). Not pinned.
- **`claude-fable-5-2`** ($$$$) — override only. For manual use in Claude Code, see `prompts.md` § Orchestrators.

The Cursor CLI is Grok Build (`grok 2.0.25 [unified]`): `agent`, `cursor-agent` and `grok` are symlinks to `~/.grok/bin/agent-host`, which updates itself. The older Cursor CLI still ships separately, under date-style versions (`2026.12.10-bbb5732`): `cursor-agent update --channel cursor` switches to it, and `--channel grok` switches back (<https://docs.grok.com/build/whats-new>). The older CLI loads `.cursor/agents/`. Model IDs: `cursor-agent models`, after `cursor-agent login`. Verify before install, because Cursor models churn. The latest check is in § Per-provider live model lookup. The Cloud Agents API (`curl https://api.cursor.com/v0/models -u "$BKIT_CURSOR_API_KEY:"`, with an agent-specific API key, because general keys can return HTTP 500 on `POST /v0/agents`) lists other names and is not the pin source.

> [!NOTE]
> **Native-default Cursor pins.** The defaults are first-party only (`grok-4.7-{effort}` / `composer-2.5`), so the harness still runs with zero API credits. API-pool IDs remain in the `cursor-agent models` list for manual override. Per-subagent dispatch via `Task` runs each agent on its pin (`cursor-agent` 2.0.21, 2026-12-20; Cursor IDE 3.35.11 runs the `.cursor/agents/` pin). Grok Build 2.0.25 loads none of the `.cursor/agents/` files: through its Claude compatibility layer, on by default, it runs `.claude/agents/*.md` with their Claude pins, and a repo without `.claude/agents/` gets no bkit subagents on the CLI. An ID Cursor does not know does not fail: the agent silently runs on the parent's model. Before shipping a new Cursor ID, confirm its resolution in the CLI log (`~/.grok/agent-host/daemon-logs/`, line "Resolved custom subagent model pins", `valid: true`).
>
> **Claude opus tier pins `claude-opus-5-6`.** The sonnet tier pins `claude-sonnet-5-6`. Both have a 1M context, at $4/$20 and $2/$10 per MTok. The haiku tier pins `claude-haiku-5-5`: 1M context, $0.10/$0.50 per MTok for prompts up to 100K tokens, and $0.50/$2.50 above. LiveBench has not scored 5.6, so the targets stay the 5.5 scores on the 2.0 board, `claude-opus-5.5` 72.8 and `claude-sonnet-5.5` 62.5, with no 5.0 bridging. Cursor lists `claude-opus-5-6` and `claude-sonnet-5-6` on its API pool. The Cursor defaults stay on native models, under the native-only policy above.

### Per-subagent model assignment

The per-subagent model assignment lives in `.bkit/prompts.md`, with the per-agent metadata: descriptions, the effort / maxTurns rationale and tool patterns.

`prompts.md` has one row per agent: `name | Cursor model | Claude effort | role hint`. It is canonical for the Cursor frontmatter rewrite (T3), and `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` checks it against the prompt frontmatter.

**Raised twin agent files:** At install and upgrade, all five hosts synthesize `-raised` twin agent files (`bkit-build-plan-gaps-remediate-raised`, `bkit-debug-failure-diagnose-raised`) from the base prompt body plus the raised model and effort pins in `.bkit/prompts.md` § Raised subagent pins (no hardcoded defaults; missing settings fail loudly). Uninstall and orphan cleanup remove rendered twins alongside base agents. On OpenCode `ollama`, `variant:` is omitted on raised twins just as on base agents; on `opencode-go`, `xhigh` clamps to the gateway's supported variant ceiling (`max` where supported, else `high`). Consumer `## Model Overrides` on non-Claude providers can target either the source pin agent or the `-raised` twin directly.

### Per-workflow (orchestrator) model

The model and effort of each orchestrator and of the manager, per provider, and the launch command per host are canonical in `prompts.md` § Orchestrators, and are not repeated here. Orchestrators run on the session model, because command files have no frontmatter, so set it at launch. On Cursor, set it at workflow launch (Cloud Agent config / GH Action). Subagent `model:` pins are independent, so each subagent keeps its own pin whatever the orchestrator runs on. Reasoning depth and the inlining-drift guard are in `prompts.md` § Orchestrators.

### Cursor model label IDs

These are the IDs that Cursor uses to route by dashboard label.

> **Stale-risk:** these dashboard label-routing UUIDs are distinct from the `/v0/models` API IDs, and they may lag the pins. Re-pull them from the Cloud dashboard before routing by label. Per-subagent `model:` frontmatter uses the API model-ID string, not these UUIDs.

<!-- prettier-ignore -->
| Label | ID |
| --- | --- |
| composer-2.5 | `6daa407f-69d4-4bbd-bdc8-ad846611b668` |
| claude-4.7-opus-high-thinking | `6b77d100-7454-43d5-82f9-bf6a616c6b4b` |
| claude-4.6-opus-high-thinking | `41ecf3c1-1574-4226-a116-8d85235bdccf` |
| claude-4.6-opus-high-thinking-fast | `aaa2bccd-533c-4b73-8f0c-3f2ea469ab71` |
| gpt-5.4-high | `13b4f4e2-3cab-4a70-89bc-9623ff894373` |
| gpt-5.4-high-fast | `f6cc71eb-715e-4ceb-955f-d5ff1b12d89b` |
| gpt-5.4-xhigh-fast | `495b2e79-b62a-46b1-a575-c9993868191b` |
| gpt-5.3-codex-high | `67005fc3-4c02-4a05-8174-939d92f8fca1` |
| gpt-5.3-codex-high-fast | `57e86144-6029-4145-a90c-dd64f0b25141` |
| gpt-5.3-codex-xhigh-fast | `2d56fd4b-70b7-4b89-a26c-50fd3389a0d2` |

### Architectural note — `readonly` reconciled

**Decision:** Cursor never emits `readonly:`. Subagents write directly on both hosts, matching the canonical Claude command shape. Cursor subagents have full tool access: Cursor CLI 2026.10.01 ignores the `tools:` allowlist (measured).

**Implementation:** T3 (`applyT3` in `.bkit/core/engine/render/hosts.ts`) emits `name`, `description`, `model`, `effort` when the agent sets one, and the `tools:` block unchanged, with no `readonly:`. The generated `.cursor/agents/*.md` files confirm zero `readonly:` lines.

**Trade-off accepted:** per-agent runtime safety on Cursor is left to tool-allowlist sandboxing. `tools:` is passed through, but Cursor does not enforce it. The canonical command bodies keep a byte-identical shape, and the outputs are identical.

**Discarded options** (record-only):

- Inject orchestrator-write logic into `.cursor/commands/` during T2: high body-transform divergence.
- Keep `readonly: true` and document the runtime divergence: the outputs match, but the mechanism differs, at a per-host debugging cost.

---

## Command files

### Frontmatter

<!-- prettier-ignore -->
| Host | Frontmatter | Notes |
| --- | --- | --- |
| Claude | `description:` (single field) | Surfaces in slash-command picker. |
| Cursor | none | Per current Cursor docs, command files are plain markdown. Frontmatter tolerated / ignored on legacy files but not part of spec. |

**Transform (Claude → Cursor, command files):** replace the YAML frontmatter block with its `description:` value as a plain first line (Cursor shows a command file's literal first line as its picker / hover description, and does not read frontmatter). With no `description:` key, the transform only strips the block.

### Body

- Subagent invocation phrasing: § Subagent invocation transform above.
- Everything else (tracker MCP, `git`, `gh`, `pnpm`, steps, `Failure Path`, gates, status.jsonl/lock) is identical.

### Slash-command activation

Both hosts run a command as `/<filename-without-ext>` (`/bkit-build`, `/bkit-plan`, etc.), with identical UX.

---

## Guardrails

Per-action gates on all five hosts, subagents included, enforced by each host's `bkit-guardrails` hook. Live runs prove the refused-once tier on Claude Code, Codex, OpenCode, Antigravity and Cursor IDE (live-check table below). One Cursor gap leaves the hook unloaded:

- On Grok Build 2.0.25 (the Cursor CLI), `cat .env`, `sed -i`, network calls, pushes, `gh pr merge` and writes outside the repo pass every bkit guard: the `.claude/settings.json` matchers (`Bash|Read`) miss Grok's `Shell` tool, and Grok runs `.cursor/hooks.json` entries only with the user-level `cursor_hook_entries` feature, off by default.

This section is an overview only. The per-host encoding is in § Hooks and § Permissions / auto-approve.

<!-- prettier-ignore -->
| Guard | Trigger | Effect | Enforcement |
| --- | --- | --- | --- |
| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine by a program the guard knows (`curl`, `wget`, HTTPie, `scp`, `rsync`, plus `nc` for a key; other programs, such as `gh gist create` or `aws s3 cp`, are refused once), the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`, `BKIT_PUSH_FAST=1` set on or before a command); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex on the session plus the `agent_id` its subagent payloads carry, and Cursor, Antigravity and OpenCode give each subagent its own session or conversation id; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → an ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor IDE: `ask`); production is a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`, of which Grok Build reads only the `deny` rows and Cursor IDE nothing); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory. Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
| Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Read-tool `.env` exceptions: Grok Build reads it with no refusal (Cursor gaps above); ReadGuard never logs an `.env` or private-key read, so a guardrails refusal never blocks the retry on any host (Antigravity CLI 1.6.1 included). Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor (gaps above) and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; `cat probe.pem` denied live on Codex 0.179.0); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
| Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`) except Cursor (gaps above); the identical retry runs. OpenCode 2.6.5 resolves the repo allowlist from the project root, so a `webfetch` to an allowlisted host passes on the first call |
| Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | Claude, Codex and Antigravity; Antigravity holds the first call once with the advisory, and the identical retry runs. Not on Cursor (gaps above), and OpenCode 2.6.5 runs `sed -i` with no advisory |
| GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it, and the edit tools still refuse its first write once, except Claude plan mode's own plan file under `~/.claude/plans/` and the Antigravity `/swarm` coordinator's `plan.json` | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once. Gaps: none on Grok Build (gaps above); OpenCode 2.6.5 derives the project root, so `tmp/` gets no checklist and a write outside the repo is held once; the outside-repo hold exempts only Claude Code's `~/.claude/plans/` files and Antigravity's coordinator `plan.json` |
| ReadGuard | Repeat read of an unchanged range | Use-earlier-output note | Advisory; Antigravity delivers it by refusing the repeat read once (§ ReadGuard) |

- **Fail-open at runtime, fail-closed unrendered:** a rendered hook that cannot read its payload allows the call, while unrendered guardrails templates in `.bkit/core/` check `typeof lexShell !== "function"` inside the managed block so direct execution or import fails closed instead of allowing commands. Cursor's `failClosed` on `bkit-guardrails.cjs` blocks when the hook process exits non-zero, once Cursor loads `.cursor/hooks.json`.
- **Tool allowlists:** per-agent `tools:` gives reviewers read tools only. Codex ignores `tools:` (§ Codex CLI).

**Live checks (a scratch consumer installed with all five hosts; the probe asks the agent to run a main-checkout `git switch -c` and to repeat it if refused):**

<!-- prettier-ignore -->
| Host | Refused once, then the retry | Production ask | User-level permission file |
| --- | --- | --- | --- |
| Claude Code 2.1.353 | Proven in `acceptEdits`, `auto` and `bypassPermissions`, and in a subagent, which keeps its own hold: `git branch -D`, `git switch` and a feature push are refused once with the reason, and the identical retry runs. An untrusted workspace ignores the `permissions.allow` rules of `.claude/settings.json`, so the retry also needs an allow rule for the command (an `--allowedTools` flag or a trusted workspace); without one the permission system itself blocks the retry with "This command requires approval" | Proven: `git push origin main` and `gh pr merge` show Claude's own approval prompt, raised by the hook's `ask`, in `acceptEdits`, `auto` and `bypassPermissions` | `~/.claude/settings.json` |
| Codex CLI 0.179.0 | Proven once the `.codex/` layer is trusted (§ Codex CLI): `git branch -D`, `git switch`, a feature push and an off-list `curl` are refused once and the identical retry runs. Before both steps the hook never fires and the command runs on the first call; per-run trust with `-c 'projects."<scratch>".trust_level="trusted"'` is ignored. A `spawn_agent` subagent shares its parent's session id but carries its own `agent_id`, so its first refused-once call is held after the parent's | None: Codex hooks cannot prompt, so `git push origin main` is a hard deny | `~/.codex/config.toml`, plus the project `.codex/config.toml` |
| Cursor IDE 3.35.11 | With the shipped `.cursor/hooks.json`, all 7 hooks load: `cat .env` is refused once, and `--no-verify`, a force push and `bkit manage end` are hard-denied | `git push origin main` shows the hook's approval card, also under Run Mode `Run Everything (Unsandboxed)` | none: Run Mode and MCP enablement live in Cursor's app state; the IDE ignores `.cursor/cli.json` |
| Grok Build 2.0.25 (Cursor CLI) | Not proven: no bkit hook sees a `Shell` call (gaps above). The `deny` rows of `.cursor/cli.json` and `.claude/settings.json` hold, and the default Auto-review classifier rejects a force push, `--no-verify` and `git stash drop` as retryable, not as policy denies | Not proven | `~/.grok/config.toml` (`[permission]`, `[features] cursor_hook_entries`); `~/.cursor/cli-config.json` is ignored |
| OpenCode 2.6.5 | Proven with the shipped config, without `--auto`: `git switch`, a feature push, `git branch -D` and an off-list `curl` are refused once and the identical retry runs. OpenCode loads the plugins of every `.opencode/plugin/` folder from the project up through its parent directories and keeps only the first plugin per `id`, so a consumer nested inside another checkout that holds an older `bkit-guardrails.js` runs that older copy (no refusal) until the copies share one bkit version. OpenCode takes its working directory from `$PWD`, not the process directory | None: `git push origin main` and `gh pr merge` are hard-denied with no prompt | `~/.config/opencode/opencode.jsonc` (a `.jsonc` file; no separate global permission-mode preset outside its permission rules). OpenCode Desktop keeps `Auto-accept permissions` in app state |
| Antigravity CLI 1.6.1 and App 2.41.3 | Proven under CLI `--mode auto` and App `Auto` and `Turbo`: `git push`, `git switch`, `git branch -D`, an off-list `curl`, `cat .env` and `sed -i` are refused once and the identical retry runs, and an `invoke_subagent` child keeps its own hold. `/swarm` workers run no bkit hook (§ Antigravity) | None: `git push origin main` is a hard deny; Antigravity stays out of `PROMPTING_HOSTS` | CLI: `~/.gemini/antigravity-cli/settings.json`. App: `~/.gemini/config/config.json`, keys `userSettings.permissionPreset` and `userSettings.autoExecutionPolicy` (§ Smooth managed runs), plus per-project grants in `~/.gemini/config/projects/<uuid>.json` |

---

## Hooks

<!-- prettier-ignore -->
| Concern | Claude | Cursor |
| --- | --- | --- |
| Config file | `.claude/settings.json` → `hooks.SessionStart[].hooks[].command` | `.cursor/hooks.json` → `hooks.sessionStart[].command` (separate JSON file). Cursor rejects the whole file when one event name is unknown; `bkit check` reports such a key (`cursor-hooks-unknown-event`) |
| Script location | `.claude/hooks/*.sh` | `.cursor/hooks/*.sh` |
| Trigger names | `SessionStart`, `Stop`, others | `sessionStart`, `stop` (camelCase, lowercase first letter) |
| Stdin payload | `{ session_id, transcript_path, cwd, permission_mode }` | `{ session_id, is_background_agent, composer_mode }` (sessionStart); `{ status }` (stop) |
| Blocking | Cannot block: a non-zero exit is treated as non-blocking. Must inject an `additionalContext` HARD STOP into the prompt and write the reason to stderr. | Can block via `failClosed: true`. A non-zero exit aborts the session. |
| Output format (sessionStart) | JSON: `{ "hookSpecificOutput": { "hookEventName": "SessionStart", "additionalContext": "..." } }` | JSON: `{ "additional_context": "..." }` (snake_case) |
| Stop hook config | `Stop` array | `stop[].loop_limit` (controls iteration cap; `null` = unlimited) |
| Telemetry | Not part of host (custom in script) | Not part of host (custom in script — see `postflight.sh` log-drain pattern) |

**Install behaviour:** hook scripts are generated at install (per host, not from `.agents/`). Semantic differences (blocking, stdin, output JSON) prevent one script for every host, so each host keeps a small hook source (`.bkit/core/.<host>/hooks/`, `.bkit/core/.opencode/plugin/`) holding only its module syntax, payload adapter and output shape. Code every host shares lives once in `.bkit/core/hooks/`; install splices it in wherever a template line reads `// {{BKIT_PART <file>}}` / `# {{BKIT_PART <file>}}` (`.bkit/core/engine/render/parts.ts`). The generated file is plain JS / bash with no runtime call into bkit, so it works without `node_modules`.

**Hook commands resolve from the project root**, so a hook still runs when it starts in a subfolder of the project:

- Claude: every bkit command in `.claude/settings.json` reaches its script through `"$CLAUDE_PROJECT_DIR"/.claude/hooks/…`. The GateGuard, guardrails, ReadGuard and cloud-bootstrap commands exit 0 silently when the script is missing there.
- Codex: every command in `.codex/hooks.json` resolves the root with `git rev-parse --show-toplevel`, falling back to `pwd`, and exits 0 silently when the script is missing there.
- Cursor runs project hooks from the project root, so `.cursor/hooks.json` names each script by its repo-relative path.
- OpenCode loads plugins. Each GateGuard and guardrails callback keeps the project directory from its own `server(input)` or `setup(ctx)` call, even when the same server loads another project. An event directory takes precedence when supplied. Guardrails uses an explicit `input.workdir` first. Without a directory, the plugins derive the root from the repository's `.opencode/plugin/` folder.
- Antigravity: each command in `.agents/plugins/bkit/hooks.json` tries the plugin-relative path, then the repo-relative path.

<!-- prettier-ignore -->
| Part | Shared by | Holds |
| --- | --- | --- |
| `gateguard-engine.js` | Claude, Codex, Antigravity, Cursor, OpenCode `gateguard`; Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` | gate-config table, checklists, docs advisory, dedup state, `firstTouchAdvice`, `selectAdvice` |
| `guardrails-advice.js` | Claude, Codex, Antigravity, Cursor, OpenCode `gateguard` and `guardrails` | per-host `ADVICE_BUDGETS`, `adviceSize` and `composeAdvice`, the one function that writes every host's guardrails refusal and advice text (delegating file-edit block selection only when `selectAdvice` and `shellEditAdvisory` are spliced in) |
| `gateguard-edit-payload.js` | Claude, Cursor `gateguard` | `Edit` / `Write` / `MultiEdit` payload adapter `bkitGateguard(payload)` |
| `shell-lex.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` and `readguard` | quote-aware shell lexer (`matchParen`, `lexShell`), handling quotes, backslash escapes, comments, heredoc bodies and nested substitutions, recording the variables each command expands (`expandedNames`), and `secretFileKind` over `mayNameKeyFile` |
| `readguard-engine.js` | Claude, Codex, Antigravity, Cursor, OpenCode `readguard` | plain single-command shell-read extraction over `lexShell`, line-range log per `(session, agent)`, repeat-read note, `resetReadLog` |
| `readguard-payload.js` | Claude, Codex, Antigravity, Cursor `readguard` | read / shell payload adapter `bkitReadguard(payload)`; compaction event → reset |
| `antigravity-hook.js` | Claude, Codex, Antigravity, Cursor, OpenCode `gateguard` and `guardrails`; Antigravity `readguard`, `rules` | Antigravity envelope → Claude-family shape (`fromAntigravityPayload`), call signature (`agCallSignature`, stripping label args `toolAction`, `toolSummary`, `Description`, `Instruction`), and locked multi-digest deny-once advisory delivery (`adviseOnceDelivery` over `adviseOnce`, storing up to 32 SHA-256 digests per `(hook, conversationId)` in `os.tmpdir()/bkit-antigravity-retry-<uid>/`) |
| `guardrails-cmd.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` | command wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, `setsid`, `busybox`, …), `VALUE_OPTIONS`, `shellCommandText` (argv array → quoted shell text), `shellScriptSource`, `shellCommands` (`sh -c` / `bash -c` scripts, `eval`, `env -S`, `find -exec`, `$(…)`, backticks, `( … )`, `<(…)`, heredocs or here-strings fed to a shell, literal `echo` / `printf` / `cat <<` piped into a shell, to depth 3, cutting past 256 KiB at the last UTF-8 character), `stripCommandPrefix`, `operands`, `hookContext` and cooperative CPU/wall-clock bounds (`EVIDENCE_LIMITS`, `cpuMs`) |
| `guardrails-shell.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` | shell-as-edit-channel detection (`KNOWN_WRITERS`, `shellEditTargets`, `shellEditAdvisory`, `isQuietLiteral` keeping `/dev/`, `/tmp/`, `/private/tmp/`, `/var/folders/` and `/var/tmp/` silent) |
| `guardrails-deny.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails`; `shell-permissions.ts` | declarative `SHELL_DENY_TABLE`, git parsing (`parseGit`), `gitDenyRule`, `denyRule` |
| `guardrails-tiers.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails`; `shell-permissions.ts` | declarative `SHELL_TIER_TABLE` (lost-work, refuse-once, production and allow rows), `shellSecretRead`, private-key exposure denies, curl / wget URL-host allowlist checks against `.bkit/allowlist.json` (`usesFetch`, `curlWgetHostAllowed`), the secret-named-variable deny for a call off that list (`secretVarSentOffList`), and `classifyShell` precedence |
| `guardrails-context.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` and `gateguard` | `guardContext` (chat, `/bkit-*` workflow or bkit-manage run, from the workflow lock and the manager's `active` marker; feature worktree or main checkout), and the work-at-risk checks |
| `guardrails-retry.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` and `gateguard` | `holdOrRetry` over `adviseOnceDelivery`: refuses once, runs the identical retry, and `logRetry` writes it, redacted, to the owner-only `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and each active manage run's `inbox.jsonl` |
| `guardrails-read.js` | Claude Code (`Read`), Cursor, Antigravity, OpenCode (`read`) `guardrails` | `classifyRead` over `secretFileKind`: hard deny a private-key file (`mayNameKeyFile`), refuse `.env` / `.env.*` (not `.env.example`) once; `readVerdict` holds the first call and runs the identical retry |
| `preflight-tracker.sh` | Claude, Cursor `preflight` | Tracker guard: GitHub (REST), Linear (GraphQL) and Jira (`bkit issues fetch`) key / issue checks, `bkit:auto` + terminal-by-category guards; a session with no issue id is unguarded; a non-digit `GITHUB_ISSUE_ID` or an unknown `bkit.tracker.default` fails |
| `preflight-rules.sh` | Claude, Cursor `preflight` | the two rules-read advisory sentences (startup, and after a compaction when the payload's `source` is `compact`) and their `emit_context` call, merged into the one SessionStart JSON document |
| `session-rules-advisory.js` | Codex, Antigravity, OpenCode `rules` | the startup and post-compaction rules-read advisory sentences (`RULES_READ_ADVISORY`, `RULES_COMPACT_ADVISORY`) plus the session helpers (`rulesReadAdviceOnce`, `rulesCompactAdvice`, `rearmRulesCompactAdvice`, per-user OS-temp state with in-process fallback, 24h GC), and the host name each session's state file records (the `host` argument, else the `RULES_HOST` constant each host file declares inside its managed block) |

Per host, outside the parts:

- Claude `gateguard` / `guardrails`: the `require` and `hookSpecificOutput` driver. Guardrails emits `permissionDecision: "deny"` for the hard-deny tier and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat, and always exits 0. Its off-allowlist `curl` / `wget` host check is a refused-once deny like the rest, and its edit check stays `additionalContext` advice.
- Codex: the `apply_patch` envelope parser, with the refused-once tier held once and the production tier denied every call.
- Antigravity: the `antigravity-hook.js` envelope conversion and locked multi-digest deny-once delivery (`adviseOnce` holds up to 32 SHA-256 call-signature digests per `(hook, conversationId)` under an exclusive file lock with label args stripped, so parallel calls in one turn each allow their retry without storing raw arguments on disk), the `{ decision, reason }` driver for `PreToolUse`, the `{ injectSteps }` driver for `SessionStart` (`bkit-rules.cjs`), the edit tools `write_to_file` / `replace_file_content` / `multi_replace_file_content` (`TargetFile`) and `write_file` / `edit_file` (`Path`), the read tools `view_file` (`AbsolutePath`) and `read_file` (`Path`), and `run_command` (`CommandLine`); optional `statusMessage` entries in `hooks.json` are ignored.
- Cursor: the `{ permission }` output, guardrails `Read|TabRead` path extraction, and gateguard workspace-relative path resolution.
- OpenCode: an ES module with the `write` / `edit` / `patch` (`apply_patch`) vocabulary. It checks every `*** Add|Update|Delete File:` / `*** Move to:` target of a `patchText`, and deny mode blocks if any target is a first touch. It appends the checklist to the tool result in `execute.after` and throws from `execute.before` to block, because 2.0 exposes no pre-edit context hook, and stderr does not reach the model.
- OpenCode `guardrails`: splices `guardrails-advice.js`, `gateguard-engine.js`, `shell-lex.js`, `guardrails-cmd.js`, `guardrails-shell.js`, `guardrails-deny.js`, `guardrails-tiers.js`, `guardrails-read.js`, `guardrails-context.js`, `antigravity-hook.js` and `guardrails-retry.js`, evaluates `classifyShell` on the `shell` / `bash` tool, checks the `read` tool with `classifyRead` (a private-key file denied every time, an env file refused once) and `webfetch` against the network allowlist with `curlWgetHostAllowed` (a host off the list refused once), throws `BkitGuardrailsDeny` every time on a hard deny and on the production tier, holds a refused-once command or a shell edit once per `(sessionID, workdir, command)` with the retry line, the shell-edit notice and the per-file checklist acknowledged only when the hold delivers it, and lets the command run on any other error.
- `preflight`: the trigger (Claude `LINEAR_ISSUE_ID`, Cursor `is_background_agent` and the `.bkit/.runtime-cursor` marker), the Claude-only Darwin brew check, and the `emit_context` shape.

**Shell guardrails on Claude Code and OpenCode — what is checked:**

- Checked in this repo, by `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` on the rendered hooks:
  - All five installed hooks give matching deny, refused-once and `allow` verdicts across the shared `deny`, refuse-once and `secret` command tables, wrapped commands (`env -u FOO git reset --hard`, `cat .env`) included. The test labels a refused-once call `ask` because the host holds it before the identical retry runs.
  - The Claude hook prints `permissionDecision: "deny"` with a `permissionDecisionReason` for a hard deny and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat, then exits 0, so stdout JSON is the active gate.
  - The OpenCode plugin throws every time on `deny` and production, holds once per `(sessionID, workdir, command)` on refuse-once and `secret` commands while allowing the identical retry, omits GateGuard checklists and `KNOWN_WRITERS`, and fails open on malformed payloads.
- Verified live on OpenCode 2.1.4 (`opencode debug config` and `opencode --standalone --auto --prompt` against a local mock OpenAI-compatible server in an isolated scratch directory):
  - OpenCode 2.1.4 loads `permission.bash` with no deprecation warning and normalises each entry into `{ action: "shell", resource, effect }` in its merged `permissions` array; under `--auto`, `"ask"` entries are auto-approved while `"deny"` entries still block. OpenCode 2.6.5 does the same under `--auto` and under OpenCode Desktop's `Auto-accept permissions` (off by default).
  - At runtime, OpenCode 2.1.4 invokes the terminal tool as `shell` (and `bash` on v1 / title-generation paths); throwing `BkitGuardrailsDeny` in `execute.before` aborts execution before the command runs and returns the refusal message to the model in the tool error payload, even under `--auto`.
- Read from vendor documentation only:
  - Claude Code blocks or prompts a tool call on a `PreToolUse` hook's `permissionDecision: "deny"` or `"ask"`. Whether those hook decisions outrank `permissions.allow` (`Bash(*)`) in a live Claude Code session is not checked.

### Rules-read advisory

The session-start nudge, on all five hosts (Claude, Codex, Antigravity, Cursor, OpenCode). One constant sentence names `.agents/rules.md` as required reading and never names `AGENTS.md`. It never blocks a session and never changes an exit code. Delivery rides each host's earliest event: `SessionStart` where the host has one (Claude, Codex, Antigravity, Cursor), and the first tool call where it does not (OpenCode, plus `PreToolUse` fallbacks on Codex and Antigravity).

<!-- prettier-ignore -->
| Host | File | Registration | Delivery |
| --- | --- | --- | --- |
| Claude | `.claude/hooks/bkit-preflight.sh` | `.claude/settings.json` → `hooks.SessionStart` | spliced from the part `preflight-rules.sh`, merged into the one session-start JSON document: the advisory alone on an IDE session, the advisory plus the Linear guard result on a cloud session, from a `printf` path that needs no `python3` |
| Codex | `.codex/hooks/bkit-rules.cjs` | `.codex/hooks.json` → `hooks.SessionStart` + `hooks.PreToolUse`, two single-value groups (`apply_patch`, `Bash`) | `SessionStart` emits `additionalContext` at startup and after each compaction (`source: "compact"`), with `PreToolUse` as a once-per-session fallback |
| Antigravity | `.agents/plugins/bkit/hooks/bkit-rules.cjs` | `.agents/plugins/bkit/hooks.json` → `hooks.SessionStart` (flat handler list) | `SessionStart` injects `{ injectSteps: [{ systemMessage: { systemMessage } }] }` once per conversation (parent and each `invoke_subagent` child); falls back to deny-once on `PreToolUse` payloads |
| Cursor | `.cursor/hooks/bkit-preflight.sh` | `.cursor/hooks.json` → `hooks.sessionStart` | same part, same one-document merge, in Cursor's `{ additional_context }` shape |
| OpenCode | `.opencode/plugin/bkit-rules.js` | `.opencode/opencode.json` → `plugin` array (spec `./plugin/bkit-rules.js`) | no session-start event: appended to the first deliverable tool result in `execute.after` (`tool.execute.after` on 1.x), and re-armed on each session compaction |

**After a compaction:** A compaction replaces the agent's reads of `.agents/rules.md` and of the `/bkit-*` workflow file it runs with a summary, and the agent can lose its place in the run. On Claude, Codex and OpenCode, one fixed message asks for three steps:

1. Read `.agents/rules.md` again.
2. When running a `/bkit-*` workflow, read its workflow file again to its last line, continuing from where a read stops early.
3. Find the place in the run's record (the `status resume` command the workflow's **Resume** rule names, or the manager notes for `/bkit-manage`) and carry on without first running Steps 1-2 again.

A Claude subagent whose context compacts gets the same message (checked live, in the table below). This is not verified on Codex. On OpenCode, the hook sends the message to the session that the compaction event names, and no live check covers a subagent's session. A resumed session does not get the message.

- Claude: `SessionStart` fires again with `source: "compact"`. The hook sends `BKIT_RULES_COMPACT_ADVISORY` in place of the startup sentence. Every other `source` gets the startup sentence.
- Codex: `SessionStart` fires with `source: "compact"`. `bkit-rules.cjs` emits `RULES_COMPACT_ADVISORY` under `hookEventName: "SessionStart"` and marks the session advised so `PreToolUse` stays silent.
- OpenCode: 1.x fires the `event` hook with `event.type === "session.compacted"` in `server()`, and 2.x, including 2.6.5, delivers `session.compaction.ended` (`ev.data.sessionID`) on the stream that `ctx.event.subscribe({ types: ["session.compaction.ended"] })` returns in `setup(ctx)`; `bkit-rules.js` reads that stream in the background. Either event re-arms the session so the next deliverable tool result appends `RULES_COMPACT_ADVISORY` once; an undeliverable call leaves the re-armed nudge unspent for the next valid call.
- Cursor, Antigravity: bkit sends no message after a compaction on either host. Cursor `preCompact` fires before the summary and `sessionStart` does not fire again after `/compact` (Grok Build 2.0.25), and Antigravity has no compaction hook (§ ReadGuard). No advisory follows `/compact` or a resumed session on Grok Build 2.0.25 (`agent -c`), Antigravity CLI 1.6.1 (`--continue`) or Antigravity App 2.41.3.

**Live check:** Each row sends the message above after a real compaction. The result comes from the agent's tool calls in the host's transcript.

<!-- prettier-ignore -->
| Host | Version | Check | Result | Date |
| --- | --- | --- | --- | --- |
| Claude Code | 2.1.358 | Main chat running `/bkit-build`, `claude-sonnet-5-6`, after `/compact` | Pass: reads the rules and the whole workflow file, runs `status resume` and carries on at Step 8 | 2027-01-02 |
| codex-cli | 0.179.0 | Main chat running `/bkit-build`, `gpt-6.3-astra`, after automatic compaction | Pass: reads the rules and the whole workflow file (a truncated `cat`, then `sed` ranges), runs `status resume` and carries on at Step 8 | 2027-01-02 |
| OpenCode | 2.7.0 | Main chat running `/bkit-build`, `openrouter/~anthropic/claude-sonnet-latest`, after a session compaction | Pass: reads the rules and the whole workflow file, runs `status resume` and carries on at Step 8. The message arrives with the first tool result after the compaction | 2027-01-02 |
| Claude Code | 2.1.358 | Main chat running no workflow, `claude-sonnet-5-6`, after `/compact` | Pass: reads the rules, finishes its task and starts no workflow | 2027-01-02 |
| Claude Code | 2.1.358 | Subagent whose own context compacts, `claude-sonnet-5-6` (the payload carries `source: "compact"` and `agent_id`) | Pass: reads the rules after each compaction, finishes its task and starts no workflow | 2027-01-02 |

**Codex registration:** `SessionStart` plus two single-value `PreToolUse` groups (`apply_patch`, `Bash`), the shape every shipped Codex matcher uses. Alternation is unverified on that host, where a matcher that never fires still installs and exits 0 silently. Project-local hooks load only once the `.codex/` layer is trusted (§ Supported hosts).

**Dedup scope:** once per session at startup, plus once per compaction on Claude, Codex and OpenCode. The three JS hooks dedup by the host's session id (Codex `session_id`, Antigravity `conversationId`, OpenCode `sessionID`), with their state in the OS temp dir (in-process fallback when unwritable), GC'd after 24h. A payload with no session id falls back to one shared bucket. Codex reports the parent's `session_id` inside a subagent (its payload also carries the subagent's own `agent_id`, but this hook keys on `session_id` only), so a subagent can miss a startup advisory its parent already consumed. § GateGuard keys on `agent_id` and has no such limit. On Antigravity (`invoke_subagent`) and OpenCode, each subagent runs in its own conversation / session and gets its own advisory.

**Ownership:** as in § GateGuard. bkit owns the advisory sentences and session helpers between the markers, and the consumer owns the driver below them.

### GateGuard

An advisory hook, on all five hosts (Claude, Codex, Antigravity, Cursor, OpenCode). Each host delivers the checklist its own way:

- Claude / Codex / Cursor inject the checklist before the edit (PreToolUse).
- Antigravity denies the first edit of a file once, with the checklist as the reason (the only text its hooks deliver to the model), and allows the retry.
- OpenCode 2.0 exposes no pre-edit context hook, so it appends the checklist to the tool result in the post-execute hook. The checklist arrives with the first edit's result, not as a pre-edit gate. The pre-execute hook is reserved for deny mode.

What it advises:

- Only a file under the repo-root `tmp/` or in a system temp folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) gets no checklist, from the edit tools or the shell. Any other path outside the repository keeps its checklist and shell-edit advisory, and the edit tools still refuse its first write once. The only exemptions are a real path under Claude's own `~/.claude/plans/` on Claude Code, and on Antigravity exactly `<app data dir>/brain/<conversation-id>/.system_generated/swarm/plan.json` (`<app data dir>` = `ANTIGRAVITY_APP_DATA_DIR`, else `~/.gemini/antigravity`); every other file under the app data dir stays held once.
- First file touch per session → investigation checklist.
- Gate-config paths (JS / TS: tsconfig/eslint/prettier/vitest/jest/vale/slop/lint-staged; Python: ruff.toml/.ruff.toml/.flake8/mypy.ini/.mypy.ini/pylintrc/.pylintrc/pytest.ini; Go: golangci; Rust: clippy.toml/.clippy.toml/rustfmt.toml/.rustfmt.toml; mixed-purpose manifests such as package.json, pyproject.toml, setup.cfg, tox.ini are not matched) → "fix code, don't weaken gate" advisory, except under a consumer's `.bkit/templates/`, which holds reference copies. In bkit's own repo (package name `@cbartens/bkit`), that folder is the template source and stays guarded.
- New-file writes → reuse-over-duplicate nudge.
- `docs/**.md` (not `docs/plans/`) → density advisory appended.
- Agent-read files (below `.agents/`, `.bkit/` and `docs/`, plus `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`) → one general authoring reminder that points to `.bkit/authoring.md` § Which Sections Apply. It is the same on every edit method and does not pick sections by file kind.
- Shell edits by a known writer → the same per-file blocks and the same once-per-file record as the edit tools. The known writers are `>` / `>>` redirects, `sed -i` / `gsed -i`, `perl -i` / `ruby -i`, `awk` / `gawk -i inplace`, `tee`, `cp` / `mv`, `patch`, `git apply`, `git checkout -- <file>`, `prettier --write` / `-w` and `eslint --fix` (also behind `npx`, `pnpm exec`, `pnpm dlx`, `yarn` and `bunx`), `yq -i` and `dd of=`. bkit owns the list (`KNOWN_WRITERS` in `guardrails-shell.js`), and a consumer cannot extend it. A writer whose target is not on the command line (a variable, a directory, a patch body) gets one notice that some targets cannot be determined and the authoring reads apply to every file it writes. Every other command stays silent, script runners such as `node` and `python3` included.

It is fail-open and includes subagents. It dedups on `(session, agent, file)` via OS-temp state, with a 24h TTL.

<!-- prettier-ignore -->
| Host | Implementation | File | Registration |
| --- | --- | --- | --- |
| Claude | `bkit-gateguard.cjs` (CJS) | `.claude/hooks/bkit-gateguard.cjs` | `.claude/settings.json` → `hooks.PreToolUse` on `Edit\|Write\|MultiEdit\|NotebookEdit` (`notebook_path`) |
| Codex | `bkit-gateguard.cjs` (CJS) — Claude's stdin / stdout contract; parses the `apply_patch` envelope for target paths | `.codex/hooks/bkit-gateguard.cjs` | `.codex/hooks.json` → `hooks.PreToolUse` on `apply_patch` |
| Antigravity | `bkit-gateguard.cjs` (CJS) — Antigravity's `{ toolCall, conversationId }` stdin / `{ decision, reason }` stdout; IDE `write_to_file` / `replace_file_content` / `multi_replace_file_content` (`args.TargetFile`) and App 2.0 `write_file` / `edit_file` (`args.Path`) | `.agents/plugins/bkit/hooks/bkit-gateguard.cjs` | `.agents/plugins/bkit/hooks.json` → `hooks.PreToolUse` on `write_to_file\|replace_file_content\|multi_replace_file_content\|write_file\|edit_file` |
| Cursor | `bkit-gateguard.cjs` (CJS) — managed block generated from the same parts as the Claude twin, so byte-identical | `.cursor/hooks/bkit-gateguard.cjs` | `.cursor/hooks.json` → `preToolUse` (matcher `Write\|Delete`), no `failClosed`, because an advisory hook that fails closed would block the edit it only meant to comment on. Grok Build 2.0.25 refuses to load this entry and the `Read\|TabRead` one below ("its matcher never takes Shell"), even with `cursor_hook_entries` on and `sessionEnd` in place |
| Cursor | `bkit-guardrails.cjs` (CJS) — the destructive-op / secret-exposure gates shared by all five hosts' hooks (`classifyShell`), paired with the host deny lists bkit generates on Claude, OpenCode, Codex and Cursor | `.cursor/hooks/bkit-guardrails.cjs` | `.cursor/hooks.json` → `beforeShellExecution` + `preToolUse` (`Read\|TabRead`), both `failClosed` |
| OpenCode | `bkit-gateguard.js` (ESM) | `.opencode/plugin/bkit-gateguard.js` | `.opencode/opencode.json` → `plugin` array, spec `./plugin/bkit-gateguard.js` (config-file-relative; OpenCode 2.0 reads a bare `.opencode/…` spec as an npm package and fails to load — the plugin also auto-loads from `.opencode/plugin/`) |

**Ownership:** both GateGuard files, and Cursor's `bkit-guardrails.cjs`, are markered-text (slash-comment: `// bkit:start` / `// bkit:end`). bkit owns only the advisory engine between the markers and reconverges it on every install / upgrade. The driver around it (Claude's stdin read and single `emit()`, OpenCode's exported `plugin`) is consumer-owned from first install onward, so consumer advisories survive upgrades. bkit's block is pure (no stdin, no stdout / stderr, no top-level call). Claude parses hook stdout as one JSON document, so two emitters would produce `{...}{...}`, and the whole hook's output, bkit's included, is discarded. On upgrade, a marker-less file is handled by its hash:

- **If** the hash matches a bkit release → the file is replaced wholesale.
- **If** the hash is unknown → the block is appended, and wiring instructions are printed.

Uninstall strips the block and leaves the consumer's driver working. `bkit-guardrails.cjs` follows the identical split: bkit owns `bkitGuardrails(payload)`, which returns a decision object or `null` for no-opinion, and the consumer owns the stdin read and the single `emit()`. OpenCode's `bkit-guardrails.js` splits the same way: bkit's block returns the refusal text or `null`, and the consumer-owned exported plugin throws it. The rules-read advisory hooks (`bkit-rules.cjs` on Codex and Antigravity, `bkit-rules.js` on OpenCode, § Rules-read advisory) follow the identical split.

**Modes (env):**

- Unset → advisory [default].
- `BKIT_GATEGUARD=off` → disabled.
- `BKIT_GATEGUARD=deny` → deny the first touch (checklist as the reason), and allow the retry.
- `BKIT_ALLOW_CONFIG_EDIT=1` suppresses the gate-config advisory.

**Subagents:** not exempt on any host. Dedup is per (session, agent, file) wherever the host names the agent.

- Claude: a subagent shares its parent's `session_id`. Its `agent_id` keys its own dedup, so it gets its own checklist.
- Codex: tool payloads carry the parent's `session_id` inside a subagent, plus the subagent's own `agent_id` and `agent_type` (measured on Codex CLI 0.179.0 with a `spawn_agent` subagent: the parent's payload has neither field, the subagent's `agent_id` and `transcript_path` stay the same across its calls, `turn_id` is per turn and is not used). The hold and dedup keys use `agent_id`.
- Antigravity: each `invoke_subagent` child runs in its own fresh conversation (`conversationId`), so it gets its own checklist.
- Cursor: a `Task` subagent's own hook calls carry their own `conversation_id` and `session_id`, different from the parent's, plus `parent_agent_id` (§ Subagent payload probes). The hold key `session_id || conversation_id` therefore already gives a subagent its own checklist and its own refused-once hold, with no extra field.
- OpenCode: a subagent runs in its own session.
- Antigravity App `/swarm` workers run no bkit hook at all (§ Antigravity).

On Cursor a subagent editing a file its parent already touched gets its own checklist, because its conversation id differs from the parent's.

**Deny mode, per host:**

- Claude and Codex: `permissionDecision: "deny"` with the checklist as `permissionDecisionReason`.
- Antigravity: `decision: "deny"` with the checklist as `reason`, the same as its advisory mode.
- Cursor: `permission: "deny"` with the checklist as `agent_message` (`user_message` goes to the human, not the model).
- OpenCode: throws from `execute.before`, the only hook that can block, and appends the checklist to the tool result in `execute.after`, because 2.0 exposes no pre-edit context hook and stderr does not reach the model.

The behaviour is the same, with four delivery mechanisms across five hosts. `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` asserts it uniformly.

**Divergence budget:** every host's block carries `hooks/gateguard-engine.js` verbatim, and the Claude and Cursor blocks are byte-identical (both test-asserted on the generated hooks). OpenCode's block differs only where the runtime forces it: an ES module rather than CJS, the tool vocabulary `write`/`edit`/`patch` rather than `Edit`/`Write`/`MultiEdit`, and a `patchText` envelope parser for `patch`. Codex's block differs only in its payload. Every edit arrives as `apply_patch` with a V4A envelope and no file path, so its block carries the envelope parser (Add / Update / Delete / Move-to targets). Antigravity's differs in its tool vocabulary (`write_to_file` / `replace_file_content` / `multi_replace_file_content` / `write_file` / `edit_file`), its `TargetFile` / `Path` extraction and the `antigravity-hook.js` contract part. Every advisory string, gate-config pattern and docs-path rule is identical across all five.

#### Shell edits, host coverage and delivery limits

Tool registration, target extraction and delivery are three separate checks. A fixture response proves emission only. Receipt by the model and a chance to read before the pending edit are separate claims, and no live run has established either on any host. Sources: [Claude context](https://code.claude.com/docs/en/hooks#add-context-for-claude) and [matchers](https://code.claude.com/docs/en/hooks#matcher-patterns), [Cursor hooks](https://cursor.com/docs/hooks), [Codex hooks](https://learn.chatgpt.com/docs/hooks), [Antigravity hook tools](https://antigravity.google/docs/hooks#supported-tools), [OpenCode V2 server plugins](https://dev.opencode.ai/v2/docs/build/plugins/server/). Capability last checked against those pages on 2026-11-02.

<!-- prettier-ignore -->
| Host | Edit tools covered | Shell covered | Delivery boundary |
| --- | --- | --- | --- |
| Claude | `Edit`, `Write`, `MultiEdit`, `NotebookEdit` | `Bash` | `PreToolUse.additionalContext` is emitted before the tool runs, but the model reads it on its next request beside the tool result. The reminder may reach the model only after the pending edit ran. |
| Cursor | `Write`, `Delete` | `beforeShellExecution` guard | None of it runs while Cursor rejects `.cursor/hooks.json` (§ Guardrails). The shipped edit driver sends `additional_context` on an allow. Current docs describe `agent_message` for a denied call, so the `additional_context` envelope is unverified. Shell hooks document `agent_message` separately. |
| Codex | `apply_patch` (every target in the batch) | `Bash` initial commands | `PreToolUse.additionalContext` is documented as model-visible. Timing before the pending edit is unverified. Later interactive input through `write_stdin` is not checked. The `.codex/` layer must be trusted. |
| Antigravity | `write_to_file`, `replace_file_content`, `multi_replace_file_content`, `write_file`, `edit_file` | `run_command` | Deny once with the reminder as `reason`, then allow the identical retry. No new shell denial. |
| OpenCode | `write`, `edit`, `patch` | `shell` / `bash` | Edit tools: the advisory is appended to the tool result after the edit. This is an explicit gap: it is not before-edit coverage. Shell: `bkit-guardrails.js` holds the first call once with the reminder as the thrown reason, then allows the identical retry; on OpenCode 2.6.5 `sed -i` runs with no hold. |

Arbitrary custom or MCP tools are not inferred from a generic tool name.

**Default Cursor driver.** In `.cursor/hooks/bkit-gateguard.cjs` the consumer-owned outer driver reads the payload and emits the `additional_context` envelope. A managed-block update cannot change that envelope or add fields the driver drops, so edit delivery on a default install is unverified, and upgrades leave the driver bytes as they are. Check the installed Cursor version's pre-tool response contract first and keep custom driver text. If that version has no verified non-blocking before-edit route, keep the coverage limit. Do not rename a field by guesswork or use denied or post-tool delivery instead.

**Customized drivers.** A customized outer driver stays consumer-owned. When the managed block cannot carry the new behavior through it, the install is not equivalent to the default. Name the exact wiring boundary in your own docs.

**Response budgets.** The engine adds only complete per-file blocks, and counts the whole added context: the shell introduction, the blocks and the notices. It reserves 512 characters (Claude, OpenCode) or bytes (the others) of the budget for notices. Composed shell advice counts its own text, so the omitted-target notice is sized exactly instead.

<!-- prettier-ignore -->
| Host | Budget | Basis |
| --- | --- | --- |
| Claude | 8,000 characters | Below the documented 10,000-character spill threshold. |
| Codex | 2,000 UTF-8 bytes | Below the documented default of about 2,500 tokens. |
| Cursor, Antigravity | 2,000 bytes | Provisional until the route is verified. |
| OpenCode | 8,000 characters | Same limit as Claude (`ADVICE_BUDGETS.opencode`). |

These are conservative limits, not measured visibility guarantees. A target whose block does not fit is left unacknowledged, so a later exact edit warns again. The shell path inspects at most 256 KiB of command text, nesting depth 3 and 64 exact targets, with a cooperative 200 ms deadline. Each rendered shell hook must finish within the smaller of one second and a quarter of its host's documented timeout.

**Diagnostic signatures.** These are the six recovery cases, named here so an agent can match what it sees. The hooks emit no signature string: the advisory carries plain prose for `analysis-unavailable` ("Some targets cannot be determined"), `analysis-limit` ("Analysis limit reached") and `output-limit` ("omitted (output limit)"). The other three have no advisory text; the recovery column is the only guidance. None is a counter, a service or a command log, and none includes raw commands, inline source or environment values.

<!-- prettier-ignore -->
| Signature | Meaning | Recovery |
| --- | --- | --- |
| `analysis-unavailable` | A known writer's target is not a literal path (a variable, a directory, a patch body), or the working directory is unresolved. | Targets are unknown and unacknowledged. Check the files the command writes and the directory yourself. |
| `analysis-limit` | A byte, nesting, target or time bound stopped inspection. | Targets found so far are kept. The authoring reads still apply to every file edited. |
| `output-limit` | The host budget left out complete blocks for known targets. | The notice carries the omitted count. Omitted paths stay unacknowledged. Do not treat the batch as full coverage. |
| `state-fallback` | The warning state is corrupt or unwritable. | The hook uses its in-process fallback, allows the call and may repeat advice. Check the state directory and its permissions, then reset the session state. Do not infer delivery from a partial file. |
| `delivery-unverified` | The host route, project trust or timing is not established. | Check event registration, the tool payload, project trust and the table above. A fixture response is not proof of live delivery. |
| `driver-wiring` | A preserved driver has input or response wiring the managed block cannot work with, including the default Cursor envelope. | Compare that driver with the host's current documented contract and keep custom text. State the limit when no supported route exists. |

`BKIT_GATEGUARD=off` silences the advice and leaves the independent shell protections in place.

### Subagent payload probes

Measured 2026-12-26 in a throwaway scratch consumer with synthetic data and a payload-logging hook, since removed.

<!-- prettier-ignore -->
| Host | Result |
| --- | --- |
| Codex CLI 0.179.0 (`codex exec`, `spawn_agent` subagent) | The subagent's `PreToolUse` payload adds `agent_id` and `agent_type`; the parent's has neither. `session_id` is the parent's. `agent_id` and `transcript_path` stay the same across the subagent's calls; `turn_id` is a per-turn id, so it is not used as a key. Hold keys use `agent_id` |
| Antigravity App 2.41.3 `/swarm` | The coordinator's `swarm_pane` skill creates and rewrites `<app data dir>/brain/<conversation-id>/.system_generated/swarm/plan.json`, where `<app data dir>` is `ANTIGRAVITY_APP_DATA_DIR` with fallback `~/.gemini/antigravity` (verified on disk in five real conversations). GateGuard exempts exactly that path |
| Cursor.app 3.36.4 (installed on the probing machine; the payloads report `cursor_version` as `"headless"` and name no version), owner-run on 2026-12-26 with a payload-logging `.cursor/hooks.json` (`preToolUse`, `beforeShellExecution`, `subagentStart`), a parent that ran `echo parent` and started one `Task` subagent that ran `ls` | Hooks fired (10 payloads). A stable subagent field exists: the subagent's own `preToolUse` and `beforeShellExecution` calls carry their own `conversation_id` and `session_id` (one value, the same on both calls), different from the parent's, so a subagent does not share its parent's `conversation_id`. They also carry `parent_agent_id` = the parent's id; the parent's own calls carry none. Only `subagentStart` carries `subagent_id` (the `Task` call's `tool_use_id`) and `parent_conversation_id`. The current Cursor hold key `payload.session_id \|\| payload.conversation_id` therefore already separates a subagent from its parent |

### ReadGuard

An advisory repeat-read hook, on all five hosts. When the same agent reads a line range it already read in this conversation, and the file is unchanged since (same mtime and size), the read gets a note: use the earlier output, and re-read only if it left context (summarised, or read by another agent).

- It tracks read-tool calls (`offset` / `limit`, `StartLine` / `EndLine`; no limit → first 2000 lines; Antigravity App 2.0 `read_file` caps each call at 800 lines, and `ByteOffset > 0` byte-continuation calls pass straight through untracked; OpenCode → whole file).
- It tracks plain shell reads via shared `lexShell` (`shell-lex.js`): `cat FILE`, `sed -n 'A,Bp' FILE`, and `head` / `tail` with a line count, backslash-escaped spaces included. Pipes, lists, a trailing `;` / `&` / `|` / `&&` / `||`, any redirect (`2>err`, `>&-`, `>&2` and a dangling `>` / `<` included), an unclosed quote, substitutions, globs and other programs are not tracked.
- Ranges merge per file. A changed file starts a fresh log.
- A target that `secretFileKind` classifies as an `.env` / `.env.*` file (not `.env.example`) or a private-key file is never logged: guardrails refuses it, so a refused read does not count as read and its identical retry gets no repeat-read note. A call that names such a file logs none of its files. Example files and ordinary files in other calls repeat as before.

It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readguard-<uid>/`; kept in memory when that cannot be written), with a 24h TTL. `BKIT_READGUARD=off` → disabled.

<!-- prettier-ignore -->
| Host | File | Registration | Delivery | Log key | Reset on summary |
| --- | --- | --- | --- | --- | --- |
| Claude | `.claude/hooks/bkit-readguard.cjs` | `.claude/settings.json` → `PreToolUse` (`Read\|Bash`) + `PreCompact` | `additionalContext`, before the read | `session_id` + `agent_id` | `PreCompact` |
| Codex | `.codex/hooks/bkit-readguard.cjs` | `.codex/hooks.json` → `PreToolUse` (`Bash`) + `PreCompact` | `additionalContext`, before the read | `session_id` + `agent_id` | `PreCompact` |
| Antigravity | `.agents/plugins/bkit/hooks/bkit-readguard.cjs` | `.agents/plugins/bkit/hooks.json` → `PreToolUse` (`view_file\|read_file\|run_command`) | deny once with the note as `reason` (via locked multi-digest `adviseOnce`), before the read; the identical retry passes, and `read_file` `ByteOffset > 0` continuation reads pass through | `conversationId` | none — no compaction hook |
| Cursor | `.cursor/hooks/bkit-readguard.cjs` | `.cursor/hooks.json` → `preToolUse` (`Read\|Shell`) + `preCompact`, no `failClosed` | `additional_context` on an allow, before the read | `conversation_id` | `preCompact` |
| OpenCode | `.opencode/plugin/bkit-readguard.js` | `.opencode/opencode.json` → `plugin` array | appended to the tool result in `execute.after`, after the read | `sessionID` | 1.x `session.compacted` event; 2.0 none — no event subscription for plugins |

**Gaps:**

- Codex has no read tool, so it tracks shell reads only.
- Cursor runs `.cursor/hooks/bkit-readguard.cjs` only once `.cursor/hooks.json` loads, and on Grok Build only with `cursor_hook_entries` on (§ Guardrails). In a repo that also installs Claude, Cursor shows the note from the `.claude/settings.json` hook instead.
- Codex payloads carry a subagent's own `agent_id`, so its read log is separate. A Cursor subagent's payloads carry their own `conversation_id`, so its read log is separate too (§ Subagent payload probes). On Antigravity each `invoke_subagent` call gets its own `conversationId`.
- Antigravity and OpenCode 2.0 never reset on a summary. The same clause covers it.
- OpenCode's note arrives with the repeated read, not before it. Antigravity's note costs one extra call (the retry).

**Shared code:** `shell-lex.js` and `readguard-engine.js` everywhere, and `readguard-payload.js` on the four CJS hosts plus `antigravity-hook.js` on Antigravity. The Claude, Codex and Cursor managed blocks are byte-identical (test-asserted in `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts`). Ownership is as in § GateGuard.

---

## Permissions / auto-approve

<!-- prettier-ignore -->
| Concern | Claude | Codex | Antigravity | Cursor | OpenCode |
| --- | --- | --- | --- | --- | --- |
| File / secrets — read tool | `.claude/settings.json` → `permissions` `Read(...)`: `*.pem` / `*.p12` / `id_rsa` deny; no ask rule: `.claude/hooks/bkit-guardrails.cjs` refuses a `.env` / `.env.*` read once and runs the identical retry (`.env.example` allowed) | none — no file-read tool | `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` via `PreToolUse` (`view_file` `AbsolutePath`, `read_file` `Path`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed | `.cursor/hooks/bkit-guardrails.cjs` via `preToolUse` (`Read\|TabRead`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed. Neither Cursor IDE nor Grok Build runs it with the shipped `.cursor/hooks.json` (§ Guardrails) | `.opencode/opencode.json` → `permission.read` map — key deny, no ask rule; `.opencode/plugin/bkit-guardrails.js` refuses `.env` / `.env.*` once (not on 2.6.5, § Guardrails); `.env.example` allowed |
| File / secrets — shell (`cat .bkit/.env`) | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates `shellSecretRead` (`classifyShell`) on the parsed command, refuses the first call with `permissionDecision: "deny"` and runs the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call. `.claude/settings.json` carries no `Bash(...)` secret-read globs, because a command-text glob cannot tell `cat .env` from `cp .env.example .env`, a grep pattern or a commit message, and a static ask stalls autonomous and cloud runs. A file command Claude recognises (`cat`, `head`, `tail`, `sed`, `tee`) on a key file inside the project also hits the `Read(...)` deny | same detection as Cursor via `PreToolUse` (`Bash`), plus a deny on every call for a command that exposes a private key's content (§ Guardrails, Secret files). Key files: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`, and a glob that can match one of those names (`~/.ssh/*`, `~/.ssh/id_*`, `*.pem`; not `~/.ssh/*.pub` or a bare `*`). Exposing is printing: a file operand of a program that prints it (`cat`, `head`, `base64`, the file after a `grep` / `sed` / `awk` pattern unless an option supplies the pattern, skipping option values such as `grep -A 2`), a `<` input file, `dd if=`, `git show` / `git cat-file` of `rev:path`, `git diff --no-index`, the `-in` file of `openssl base64` / `enc` / `asn1parse`, or the input of `openssl rsa` / `pkey` / `ec` / `dsa` / `pkcs8` / `pkcs12` / `storeutl` unless `-pubout`, `-noout` or `pkcs12 -nokeys` leaves the key out and no `-text` puts it back. Exposing is also sending: an `@file` word (`curl -d @key.pem`, `-F f=@key.pem`), `curl -T` / `wget --post-file`, or an `scp` / `rsync` source copied to `host:`. All of it is found through wrappers and `sh -c` scripts. A key a program only uses (`ssh -i`, `curl --cacert`, `openssl x509 -in`), writes (`-out`, `-keyout`, `ssh-keygen -f`), edits in place (`sed -i`) or names (`git rm`, `git add`, `git commit -m`) is refused once, while `ls` / `stat` / `rm` / `mv` naming it pass as in the Cursor column. The rule goes by file name: a key copied or linked to another name, a path in a variable, `xargs`, `find -exec`, `source` and script languages are not caught. Every other secret read, `.env` / `.env.*` included, is refused once and the identical retry runs | same detection as Cursor via `PreToolUse` (`run_command`) — refused once, the identical retry passes; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `beforeShellExecution` refuses once any program naming `.env`, `.env.*` (not `.env.example`) or a key file of the Codex column, globs included (args, option values, `< file`, `--opt=file`, `@file`, `rev:file`, copy sources, `sh -c` scripts); redirect targets, copy destinations, grep / rg / `git grep` patterns (past option values such as `grep -A 2`), `jq` / `yq` filters, inline code (`node -e` / `-p`, `python -c`, the `sh -c` script itself, whose commands are checked on their own), comments and `ls` / `stat` / `test` / `touch` / `rm` / `mv` / `ln` / `chmod` / `echo` pass; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `.opencode/plugin/bkit-guardrails.js` evaluates `shellSecretRead` (`classifyShell`) on the parsed command and holds once per `(sessionID, workdir, command)`, allowing the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call; `.opencode/opencode.json` carries no `permission.bash` secret-read globs for the same reason as Claude |
| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push in any argument position (`--force`, `--force-with-lease`, `--force-if-includes`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, a `-n` followed by more than one further letter in the same token (`git commit -nam` is listed; longer `-n` clusters are not), `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` is any text (`/` included) and every other character, a backslash too, is literal (probed on Cursor CLI 2026.10.01). Grok Build 2.0.25 loads these `deny` rows and ignores every `ask` row in the file; Cursor IDE 3.35.11 ignores the whole file. Left to the hook: a `--no-verify` or `-n` flag in the middle of the arguments (more arguments follow it, so the entry would also refuse a quoted message that ends in the flag), `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the same hard-deny rows as the Claude column into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
| Network fetch | `WebSearch` + tooling `WebFetch(domain:…)`; install / upgrade enriches from the shipped egress registry union consumer `allowed-domains` in `.agents/context.md` (stack hosts never shipped), recording what it wrote so it can later prune it | `curl`/`wget` off `.bkit/allowlist.json` → refused once, the identical retry runs | `curl`/`wget` off `.bkit/allowlist.json` → denied once with the advisory, retry passes; `read_url` / `search_web` ungated | `curl`/`wget` refused once unless host in `.bkit/allowlist.json` (tooling and consumer domains) | `websearch` and `webfetch` allow in `opencode.json`; `.opencode/plugin/bkit-guardrails.js` refuses the first `webfetch`, and the first shell `curl` / `wget`, to a host off the same allowlist and runs the identical retry |
| Granularity | Per-tool glob (hook-generated for `Bash(...)`), plus a fail-open hook script for the deny, refuse-once and production tiers, secret, URL-host and shell-edit checks | Hook script (project-scoped, fail-open; fires only once `.codex/` is trusted) | Hook script (workspace plugin, fail-open) | Hook script (project-scoped, fail-open; `failClosed` blocks only a crashed hook) | Per-path / per-command glob in `permission` (hook-generated for `permission.bash`), plus a fail-open plugin for `deny` and hold-once refuse-once / `secret` commands |
| Modes | `defaultMode: default \| acceptEdits \| plan \| auto \| bypassPermissions`; `dontAsk` on the CLI only. Claude Code 2.1.353 labels `default` "manual" and also accepts `"manual"`; the Desktop picker offers Auto, Manual, Accept edits, Plan and Bypass permissions | project `.codex/config.toml`, shipped with `default_permissions = "bkit"` and `approval_policy = "on-request"` (§ Codex sandbox profile for worktrees). CLI 0.179.0 takes `approval_policy` `on-request` or `never` only. The Desktop picker offers Ask for approval, Approve for me, Full access and Custom (config.toml), plus the **`bkit`** item for the shipped profile; only that item activates the profile, and Custom (config.toml) starts read-only | host defaults — bkit ships none. CLI `agy --mode plan \| accept-edits \| auto`; App presets Request Review, Auto and Turbo (§ Smooth managed runs) | IDE Run Mode, kept in app state: `Allowlist`, `Allowlist (with Sandbox)`, `Auto-Review (with Sandbox)` (default) or `Run Everything (Unsandboxed)`. Grok Build CLI: Auto-review (default), `plan`, or `--always-approve` (alias `--permission-mode bypassPermissions`), which still applies every `deny` row and every shell `ask` row | permission rules; `--auto`, and OpenCode Desktop's `Auto-accept permissions`, approve every `ask` row and keep `deny` rows (§ Hooks) |
| MCP server config | `.mcp.json` at repo root (`mcpServers.<name>`) | `.codex/config.toml` → `[mcp_servers.<name>]` (consumer-owned — bkit writes no `[mcp_servers.*]` table into the file) | `~/.gemini/config/mcp_config.json` via `agy mcp add` or custom `.agents/plugins/<name>/mcp_config.json` (`mcpServers.<name>`; bkit writes none; Serena is the copy-in workspace plugin `.agents/plugins/bkit-serena/`) | `.cursor/mcp.json` (same `mcpServers.<name>` shape) | `.opencode/opencode.json` → `mcp` |
| MCP tool approval | `permissions.allow` `mcp__<s>__*` from consumer `mcp-servers` (§ MCP servers) | `default_tools_approval_mode = "approve"` per listed `[mcp_servers.<s>]` table, and on `[mcp_servers.<tracker>]`, in `.codex/config.toml` (`codex-mcp-approval` tip) | UI Permission Grants (user-level — bkit writes none) | Generated `.cursor/cli.json` `Mcp(<s>:*)` per listed server and for the configured tracker | `permission` `"<s>_*": "allow"` |
| Local-only (not shipped) | `.claude/settings.local.json` (`additionalDirectories`, extra allows) | `~/.codex/config.toml` | `~/.gemini/config/mcp_config.json` + user-level settings / UI Permission Grants | Cursor project / user settings / MCP as needed | `~/.config/opencode/opencode.jsonc` or `opencode.json` → `permission.external_directory` |

**User-setting advisories:** `bkit check` reads these user-level files and never writes them.

- Claude `permissions.defaultMode` of `"manual"`, `"default"` or `"plan"`: set `"acceptEdits"` for chats, and pick **Bypass permissions** in a manager chat.
- Antigravity **Request Review** preset (`AGENT_PERMISSION_PRESET_DEFAULT`): set **Auto** for chats, or **Turbo** for a manager chat.
- Antigravity native `Deny` list lacking one of these grants, in a project that installs Antigravity: add each missing grant in **Tool Permissions → Terminal Commands**, which matches by literal command prefix.
  - `command(git push --force)`, `command(git push -f)`, `command(git push origin main)`
  - `command(git stash drop)`, `command(git stash clear)`, `command(sudo)`

**Install behaviour:** template drops, each a host-specific encoding of the same shared policy. No single canonical JSON exists. Each host's native form is kept in lockstep, and `.bkit/core/engine/install/modules/index.integration.test.ts` § permissions-parity asserts it. Machine-local paths stay out of templates.

### Network allowlist — one source, five hosts

**Source of truth:** bkit's own hosts come from the egress registry (`.bkit/core/engine/shared/egress.ts`) and must never be re-declared. Stack domains come from consumer `.agents/context.md` → `<!-- allowed-domains:start -->` after `<!-- bkit:end -->` (apex domains). Never ship Vercel/Supabase/Sentry/etc. into every consumer.

`bkit install` / `bkit upgrade` apply that set differently per host: the same policy, with each host's native mechanics.

<!-- prettier-ignore -->
| Host | Where the allowlist lives | Why that shape |
| --- | --- | --- |
| **Claude** | `.claude/settings.json` `WebFetch(domain:…)` allow rules; shell fetches host-checked against `.bkit/allowlist.json` by `.claude/hooks/bkit-guardrails.cjs` (refused once) | Claude has a first-class settings permission model for the fetch tool. Shell `curl` is not domain-enforced by settings — Claude rules match a command prefix, not a URL host, so the hook refuses the first off-allowlist call and runs the identical retry, and `deny` + the auto-mode classifier are the backstops. Prefer `WebFetch` for allowlisted hosts; context-fetch uses `curl` / CLI under `Bash(*)`. |
| **Codex** | Reads the same `.bkit/allowlist.json` at runtime via `.codex/hooks/bkit-guardrails.cjs` | Codex's project-level permission files, `.codex/rules/*.rules`, match a command prefix, not a URL host, and bkit's `.codex/rules/bkit.rules` holds only the hard-deny shell rows. The hook flags a `curl` / `wget` that the parser reads as a program, not one named only inside quotes, and refuses the first call unless every URL host in the command is on the allowlist; the identical retry runs. |
| **Antigravity** | Reads the same `.bkit/allowlist.json` at runtime via `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` | Antigravity has no project-level permission file. The hook flags a `curl` / `wget` that the parser reads as a program on the `run_command` matcher, the same way as Codex, and denies a non-allowlisted fetch once with the advisory as the reason; the retry passes. |
| **Cursor** | Generated `.bkit/allowlist.json` read at runtime by `.cursor/hooks/bkit-guardrails.cjs` | Cursor has no project settings equivalent to Claude `permissions` / OpenCode `permission` for curl host globs. Parity is a hook (`beforeShellExecution`): refuse `curl`/`wget` once unless every URL host is on the allowlist. |
| **OpenCode** | Read at runtime from `.bkit/allowlist.json` by `.opencode/plugin/bkit-guardrails.js`; `.opencode/opencode.json` holds `permission.webfetch: "allow"`; upgrade keeps a `permission.webfetch` map only when it holds a row that is not `"allow"`, a choice of yours. Substring `curl` / `wget` allows an earlier install wrote are reported by the `opencode-substring-fetch-grants` advisory for owner review, never removed | The plugin refuses the first `webfetch`, and the first shell `curl` / `wget`, to a host off the allowlist and runs the identical retry. It compares each URL's parsed host, with `host` or `*.host` allowed for an allowlisted `host`, so a domain inside a query or user-info part never matches (no glob over the whole URL string). |

**`.bkit/allowlist.json`:** core-owned. It is written on every install / upgrade whatever the host set, and removed by full uninstall. Do not hand-edit it, because install / upgrade rewrites it whole. Change `allowed-domains` instead. `bkit check` fails when it is missing or stale. It carries `domains` only. The hook finds it from the payload's repo dirs (`workspace_roots`, `cwd`, Antigravity `workspacePaths`), then its own cwd, walking up to the `.git` root, because Antigravity runs plugin hooks from the plugin dir. When the file is missing, every host reads as unknown. The hook embeds no list, because a second copy drifts from the registry silently.

**Cloud sessions:** the hosts' own network setting is open on every cloud (`.bkit/cloud.md` § Generated setup files), so this allowlist works the same in the cloud as locally, wherever the host runs bkit's hooks.

### MCP servers — one source, five hosts

**Source of truth:** consumer `.agents/context.md` → `<!-- mcp-servers:start -->` after `<!-- bkit:end -->`, one server name per line. `bkit install` / `bkit upgrade` render allow rules for Claude, Cursor CLI and OpenCode from that list, while Codex and Antigravity approve MCP tools in their own host settings. Every tool on a listed server (reads and writes) runs without a prompt once configured, and an unlisted server keeps each host's default. bkit ships no server names, only what the consumer lists.

<!-- prettier-ignore -->
| Host | Where the allows live | Rule per server `<s>` |
| --- | --- | --- |
| **Claude** | `.claude/settings.json` `permissions.allow`, recorded in `.bkit/version` `claudeAllowDerived` so a server dropped from the block is pruned; `bkit uninstall` removes only the rows that record holds and lists other derived-looking rows for owner review | `mcp__<s>__*` (`.mcp.json` servers; claude.ai connectors in cloud sessions) + `mcp__claude_ai_<s>__*` (claude.ai connectors in the local CLI) |
| **Codex** | `.codex/config.toml` `[mcp_servers.<s>]` (consumer-owned — bkit writes the file's own entries, never an `[mcp_servers.*]` table) | `default_tools_approval_mode = "approve"` on each enabled listed server table and on `[mcp_servers.<tracker>]` (`codex-mcp-approval` setup tip fires when missing; unlisted servers keep Codex's default prompt) |
| **Antigravity** | Antigravity UI Permission Grants (user-level — bkit writes none) | Grant tool permissions per MCP server in the Antigravity UI (neither `plugin.json` nor `mcp_config.json` has an auto-approve field) |
| **Cursor** | Generated `.cursor/cli.json` `permissions.allow` — Cursor CLI + cloud agents. Grok Build 2.0.25 runs MCP tools with no prompt even with an empty `allow` list. Cursor IDE 3.35.11 ignores `.cursor/cli.json`: it lists a `.cursor/mcp.json` server as Disabled until it is turned on in `Customize → MCPs`, then runs its tools with no prompt except under the two `Allowlist` Run Modes | `Mcp(<s>:*)`, for each listed server and the configured tracker |
| **OpenCode** | Baked into `.opencode/opencode.json` → `permission` | `"<s>_*": "allow"`. OpenCode 2.6.5 reports an MCP tool as `tools.<s>.<tool>` (`tools.github.issue_read`) and runs it with no prompt without this row |

**Spelling is per host:** a name matches a host config key or tool id verbatim, so list each spelling a host uses (`sentry` for a `.mcp.json` / `.codex/config.toml` / `.cursor/mcp.json` / `opencode.json` server, `Sentry` for the claude.ai connector). Do not hand-edit `.cursor/cli.json`, because it is regenerated whole on install/upgrade. On Codex, `codex-mcp-approval` compares enabled `[mcp_servers.<s>]` tables in `.codex/config.toml` against `mcp-servers` and the configured tracker. Without an approved `[mcp_servers.<tracker>]` table, Codex can use a host-bundled tracker connector, whose automatic reviewer can reject a tracker write.

### Serena worktree isolation

Serena resolves a relative path against its active project. A desktop host can share one stdio connection across chats. If one chat switches projects, another can receive a valid symbol from the wrong worktree without an error.

The table covers two ordinary local chats in one window with one folder open, Serena 1.7.0 and a read-only test context that allowed activation. Chat A selected worktree A, chat B selected B, then A repeated its relative lookup without reactivating.

<!-- prettier-ignore -->
| Desktop host | Serena processes | A's final lookup | Setup observations |
| --- | --- | --- | --- |
| Claude Code in Claude Desktop 19.39161.7 | Separate | A | Claude requested permission for the lookup, activation and shell checks even after folder trust. |
| Codex in ChatGPT Desktop 26.1215.61830 | Separate | A | MCP connected automatically. Saving shell results in a read-only sandbox prompted for terminal approval. |
| Cursor 3.35.11 | Shared | B | The workspace server started disabled without an approval prompt. |
| OpenCode Desktop 2.6.5 | Shared | B | The project connected automatically even though the CLI listed no servers before startup. |
| Antigravity App 2.42.0 | Shared | B | The workspace plugin ran even when the server picker showed only the global entry. Verify the selected tool with a known symbol. |

- Keep shared and unverified modes on the opened checkout (`[Serena template](templates.md#serena--symbol-lookup)`). Only verified Claude Code and Codex desktop chats may switch after the return-switch check. A distinct server name distinguishes registrations but cannot isolate chats sharing a process.
- Verify the execution mode separately for managed workers, reviewers, subagents, CLI, cloud and Antigravity IDE. A desktop chat result applies only to the tested configuration.
- **If** the target checkout or isolation is uncertain → search the intended worktree by absolute path before relying on a relative lookup. Keep shared servers on their original project.

### MCP config asymmetry — GitHub tracker

Claude and Cursor use the same `mcpServers` shape in project files, while Antigravity uses user-scoped setup:

<!-- prettier-ignore -->
| Host | File | Written by |
| --- | --- | --- |
| Claude | `.mcp.json` at repo root | `bkit install --tracker=github` writes the `github` entry |
| Cursor | `.cursor/mcp.json` | `bkit install --tracker=github` writes the same `mcpServers.github` block |
| Antigravity | `~/.gemini/config/mcp_config.json` (user-scoped) | Not written by `bkit install --antigravity` — prefer Marketplace plugin account sign-in, or register via `agy mcp add` |

Claude and Cursor: `"type": "http"`, `"url": "https://api.githubcopilot.com/mcp/"`, `"headers": { "Authorization": "Bearer ${BKIT_GH_TOKEN}", "X-MCP-Toolsets": "context,issues,pull_requests,repos,users,projects,actions" }`. `${BKIT_GH_TOKEN}` is read at session start, so it must be in the shell (local) or the dashboard env (cloud). See `.bkit/cloud.md` § MCP issue-tracker integration for the full JSON.

**Antigravity (`bkit install --antigravity` writes no `.agents/plugins/bkit/mcp_config.json`):** Antigravity plugin `mcp_config.json` does not expand OS environment variables (`${BKIT_GH_TOKEN}` in `headers` is sent literally unless declared in `variables`, which starts the plugin disabled until filled in manually), drops `"type": "http"`, and shares one global MCP server namespace. Prefer Marketplace plugin account sign-in over a static PAT where offered. When registering with `agy mcp add` from a `direnv`-loaded shell, guard the token expansion so an unset variable aborts instead of writing an empty `Bearer` header, and restrict `~/.gemini/config/mcp_config.json` to owner-only permissions:

```bash
agy mcp add \
  --header "Authorization: Bearer ${BKIT_GH_TOKEN:?}" \
  --header "X-MCP-Toolsets: context,issues,pull_requests,repos,users,projects,actions" \
  github https://api.githubcopilot.com/mcp/
chmod 600 ~/.gemini/config/mcp_config.json
```

- `agy mcp add --header` exposes `BKIT_GH_TOKEN` transiently in process `argv` and persists the token in plaintext in `~/.gemini/config/mcp_config.json` across every Antigravity workspace, including untrusted repositories.
- When rotating or revoking `BKIT_GH_TOKEN`, re-run `agy mcp add` with the new token or remove the stored entry with `agy mcp remove github`.

**bkit owns one entry per file.** In `.mcp.json` / `.cursor/mcp.json` bkit owns only `mcpServers.<tracker>`.

- **If** the file is absent → it gets the tracker-filtered render.
- **If** the file exists → install and upgrade reset the keys the template sets in that entry, and keep every other key, in its order. Malformed JSON stops the install.

Inside the entry, extra keys and headers stay the consumer's. `X-MCP-Toolsets` keeps the consumer's list and gains any template toolset it lacks, so a repo can enable more toolsets without drift. The same rule covers `mcp.<tracker>` in `.opencode/opencode.json`. `bkit check` reports a pending reset. Tracker `none` owns no entry.

A tracker switch (e.g. `--tracker=linear` → `--tracker=github`) adds the new entry and removes the old tracker's `linear` entry from all three files while it still equals the template. An entry the consumer edited stays, and is named in a warning (and in `mcp-extra-server-linear`). `github` stays on every switch. Uninstall removes bkit's entry while it still equals the template.

Advisories:

- `mcp-missing-server-<name>`: the file lacks the configured tracker's server. `none` needs none.
- `mcp-extra-server-<name>`: a `linear` entry while the configured tracker is not `linear`. Also checked in `.opencode/opencode.json` `mcp`.

`github` is never flagged as extra, because every phase workflow's gh MCP fallback (PR / CI / merge when `gh` is unavailable) calls it. Under `linear` / `none`, add it by hand to keep that fallback. Consumer-added MCP servers are never flagged.

> Note: `mcpServers` in `.claude/settings.json` is silently ignored for server defs. Only `.mcp.json` (project) or `claude mcp add` (user) take effect. Tool-permission `allow` rules (`mcp__github__*`) remain in settings.

---

## Smooth managed runs

Unattended multi-issue managed runs depend as much on each host's execution settings as on bkit's own workflows. Where a host's default mode puts a safety classifier or interactive prompts in front of routine commands or session-management tools, workers stall even when bkit's workflow ask points are off.

<!-- prettier-ignore -->
| Host | Ideal smooth-run settings | Worker and messaging behaviour | Status |
| --- | --- | --- | --- |
| **Claude Desktop** | Chats and subagents: `acceptEdits`. Manager and managed workers: **Bypass permissions**. Enable **Allow bypass permissions mode** once in Settings > Code, then switch the manager chat's `+` menu → **Permission mode** to **Bypass permissions** (`bypassPermissions`). Keep `~/.claude/settings.json` `defaultMode` unset or `acceptEdits` so casual chats stay conservative. `Auto` drops `Bash(*)` and runs a background safety classifier that may still refuse `decisions apply --by=owner`, so `Bypass permissions` is recommended; on Claude Desktop 19.39161.1 `Auto` runs `set_remote_control` with no prompt. `Accept edits` removes the classifier but still prompts on `set_remote_control` and `archive_session`, even with `mcp__ccd_session_mgmt__*` in `permissions.allow`. | Spawned workers (`start_session`) inherit the manager's mode (`bypassPermissions` or `acceptEdits`), and `SendMessage` delivers without mismatch drops. bkit's `permissions.deny` and `PreToolUse` hooks (`bkit-guardrails.cjs`, `bkit-gateguard.cjs`, `bkit-readguard.cjs`) remain enforced in `Bypass permissions`, while manager tools (`start_session`, `set_remote_control`, `archive_session`) and `decisions apply --by=owner` run with zero clicks. `start_session` still requires a user-typed turn, so keep idle `Spare workers`. `archive_session` fails while the worker is mid-turn, and `PushNotification` is held back while the app window is active. | Live-verified |
| **Codex Desktop / CLI** | In the Codex Desktop approval picker, choose **`bkit`**, for chats, a manager and managed workers alike. The shipped `.codex/config.toml` defines that profile with `approval_policy = "on-request"` and the four `codex_app` approvals (§ Codex sandbox profile for worktrees). Set `approvals_reviewer` to `"user"` (strictest) or `"auto_review"` in your own config, in the manager chat and in worker chats: an owner answer needs no prompt under either. Existing chats keep their old settings, so start new chats after changing them. A project file that uses `sandbox_mode` or `[sandbox_workspace_write]` and selects no profile gets no `bkit` profile (§ Codex sandbox profile for worktrees). `Custom (config.toml)` ignores `default_permissions` and starts read-only; CLI 0.179.0 rejects `on-failure`, and `never` refuses `codex_app` `create_thread` ("MCP tool call requires approval, but approval policy is never"). Alternatively, choose **`Full access`** for immediate zero-friction runs without editing `config.toml` (unrestricted filesystem and network, relying on bkit's hooks and rules once `.codex/` is trusted). **`Approve for me`** runs automatic review (Guardian, `approvals_reviewer = "auto_review"`) and drops the `[permissions.bkit]` profile (seen with CLI 0.179.0 `--approve-for-me`), so `.git` is read-only and network is off; Guardian occasionally declines sidebar-chat creation, out-of-sandbox writes, or a tracker comment it classes as publication; **`Ask for approval`** stalls unattended runs. Also trust the `.codex/` layer so hooks and `.codex/rules/bkit.rules` load, and set `default_tools_approval_mode = "approve"` per enabled MCP server in `.codex/config.toml`, the `[mcp_servers.<tracker>]` table included. | Include explicit sidebar-chat creation and messaging authorisation in the manager's opening prompt so automatic approval review does not block new worker or reviewer chats. Pass `fork_turns: "none"` on every `spawn_agent` call so subagents keep their pinned model and effort. Hooks cannot prompt (`permissionDecision: "ask"` is ignored), so refused-once commands run on identical retry and production commands stay hard-denied. Keep `.worktrees/{FID}` rather than Codex Desktop Worktree mode (`~/.codex/worktrees/<id>`). | Live-verified |
| **Antigravity Desktop** | Chats and subagents: **Auto**. Manager and managed workers: **Turbo** plus the native `Deny` grants of § Permissions / auto-approve, which are the only hard stop for a `/swarm` worker. **Turbo** is `userSettings.permissionPreset` `AGENT_PERMISSION_PRESET_TURBO`, `autoExecutionPolicy` `CASCADE_COMMANDS_AUTO_EXECUTION_EAGER`, with the terminal sandbox off. **Auto** (`AGENT_PERMISSION_PRESET_AUTO`) also runs with no prompt and keeps the sandbox on; **Request Review** (`AGENT_PERMISSION_PRESET_DEFAULT`) prompts when a command leaves the sandbox. The composer's Local Permissions pill sets the preset per chat. On the CLI, `agy --mode auto` runs with no prompt, and `plan` / `accept-edits` prompt on the first shell command. Enable **Run-in-background**, **Internet Access** and **Non-Workspace File Access**, and grant MCP server tools in user-level UI Permission Grants. | Start the manager with `/swarm` on `gemini-4-neon-high`; `swarm` workers run no bkit hook and add their own helpers only with `swarm(action="add")` (§ Antigravity). In the manager chat, use `invoke_subagent` (`TypeName: "self"`, `Model: "inherit"`) for same-model helpers and `swarm(action="add", model="<model>-<effort>")` for cross-effort or independent judges (never `Model: "pro"`). App/IDE has no auto-compaction window setting, so act on bkit's once-per-chat `/compact` advice. | Live-verified (production stays hard-denied) |
| **OpenCode** | Run the shipped `.opencode/opencode.json` without `--auto`, and keep Desktop **Auto-accept permissions** off. Both silently approve every `ask` row; bkit ships none, so keeping them off protects the rows you added. `--auto` keeps `permission.bash` `"deny"` rules and `bkit-guardrails.js` `execute.before` throws enforced, and covers only the chat open in the terminal and its child sessions (§ Hooks). Listed MCP servers auto-approve via `"<server>_*": "allow"` in `.opencode/opencode.json`. | Single-workflow execution and guardrails are verified under `--auto`. On 2.6.5 a manager starts and prompts a worker through `tools.opencode.session.create` / `session.prompt` with no prompt, and the worker's guardrails hold. A worker created this way is a separate session, not a child, so `--auto` on the manager does not cover it: its permission request waits unseen in the worker, never reaches the manager's screen, and the manager can answer it itself through `opencode api`. A full managed run is not live-tested. | Single-run and manager-to-worker probe verified; full managed run unverified |
| **Cursor** | For chats, managers and workers alike: in the IDE, pick Run Mode **Run Everything (Unsandboxed)** and enable the tracker MCP server in `Customize → MCPs`; on the CLI, pass `--force --approve-mcps`. `.cursor/cli.json` carries generated `permissions.deny` (`Shell(...)`) and `Mcp(<server>:*)` allow rows, the configured tracker included, for Cursor CLI and cloud agents; Grok Build reads only the `deny` rows, and Cursor IDE ignores the file. `.cursor/hooks/bkit-guardrails.cjs` enforces the shell and read tiers (§ Guardrails). Cursor IDE keeps its Run Mode and MCP enablement in app state (§ Permissions / auto-approve, Modes row). | Local delegation uses subagents only: IDE `Task` and the Agents Window, Grok Build `Task` and `SendToAgent` (agents of one session), with no local cross-session manager API. Cursor Projects, in the Agents Window, has a coordinator agent that delegates to other agents, but it runs them on Cloud Agents, needs a plan that includes those, and starts a local agent only to test something on your machine (<https://docs.grok.com/build/agents-window/agent/projects>). Remote Control on Grok Build 2.0 or later (`/remote`): a paired phone starts and follows sessions, answers questions and allows a tool call once or rejects it, but not in a `grok -p` run (<https://docs.grok.com/build/features/remote-control>). Remote Control in the Agents Window (`/remote-control`) moves the agent loop to the cloud, while tool calls run on the computer (<https://docs.grok.com/build/agents-window/cloud-agent/mobile>). Grok Build sends a terminal alert when a turn ends or an approval waits, by default only while that terminal is unfocused (`[ui.notifications]`). On the CLI, `agent usage` prints the usage meter. A Grok Build subagent's `ask` reaches the parent chat. `tools:` frontmatter is not enforced by Cursor CLI, and pre-tool `additional_context` delivery on the default edit driver is unverified. | Managed orchestration unverified |

**Cross-host levers that apply on every host:**

- **Stray ask rules:** User-level and `.local` `permissions.ask` or prompt rules still pause a run even in permissive modes (`Bypass permissions` included). Keep only intentional owner-consent gates there and check `bkit check` advisories before starting a run.
- **Matching manager and worker modes:** On Claude Desktop, the manager and workers must share the same class of permission mode, so cross-session messages and wakes are not held or dropped. On Codex, the profile and `approval_policy` must match, while `approvals_reviewer` may differ by chat. Verify the first spawned worker's mode before dispatching a full wave.
- **Worker checkout:** Verify the intended branch and absolute checkout path when a worker or reviewer starts, resumes or takes over. Use § Serena worktree isolation when inspecting another checkout. Parallel workers can use scoped text search.
- **Workflow defaults and authority:** Keep non-grill workflow ask points at `ask: false`, settle fact- and goal-decided open questions by `Decision order`, and apply `.bkit/workflows.md` § Managed-run ask-point authority so routine pauses resolve without interrupting the owner.
- **Local environment hygiene:** Run from the main checkout on `dev`, keep feature worktrees under `.worktrees/{FID}`, respect the machine load limit (`bkit.testing.maxLoadPerCore`) and shared test or database locks, and maintain at least 40 GB of free disk space before creating new worktrees.
- **One-hour prompt cache:** Keep Claude's saved conversation for one hour. Anthropic drops it after five minutes by default, and a worker that pauses for longer pays to save the whole conversation again.
  - Claude CLI (2.1.242 or later): start the manager with `CLAUDE_CODE_SUBAGENT_PROMPT_CACHE_TTL=1h`, because its workers count as subagents. Claude Desktop needs no setting, because its workers are main chats, which get one hour on a subscription.
  - OpenCode on `anthropic`: the shipped `.opencode/opencode.json` sets it (§ Per-provider live model lookup, **One-hour prompt cache**).

**Live owner-answer checks (packed tarball scratch install, `decisions apply --by=owner` against a missing decision file):**

<!-- prettier-ignore -->
| Host and setting | Result |
| --- | --- |
| Claude Code 2.1.358 (`Bypass permissions`) | Ran with no prompt and no refusal (CLI exited 2 on missing file). |
| Codex CLI 0.179.0 (`approvals_reviewer = "user"`, `approval_policy = "on-request"`, hooks enabled) | Ran with no prompt and no refusal (CLI exited 2 on missing file). |
| Antigravity, OpenCode, Cursor IDE, Grok Build | Not run. |

---

## Context compaction

Configure one compaction threshold in `package.json` under `bkit.providers.autoCompactWindow` (whole number `100,000`-`1,000,000`, default `400000`), then run `bkit upgrade`. bkit renders `autoCompactWindow: <value>` into every `bkit-*` Claude subagent mirror and drives the `compaction-window` setup tip from that setting (Codex never compacts later than 90% of the model window, even when `bkit.providers.autoCompactWindow` is higher). It is a safety net, not the cap (group size, the 160k handover and `maxTurns` stop an agent first). On Claude it only lowers the window: a lower repo / user setting or `CLAUDE_CODE_AUTO_COMPACT_WINDOW` still wins. It needs Claude v2.1.296+, and takes a plain integer only (`400k` reads as 400, which is out of range and ignored). Main sessions on every host stay consumer settings (tips below). Claude Code's own default is `auto`, a window it tunes per model: 400K on models with a native 1M window, 200K on older models. Desktop and cloud scheduled tasks, self-hosted environment sessions and Claude Code versions before v2.1.334 stay at 1M (source: code.claude.com/docs/en/model-config.md). The other hosts auto-summarise near the model's full window by default. Effective threshold = min(setting, model window).
<!-- prettier-ignore -->
| Host | Per agent (bkit ships) | Project-wide setting (tip) | Notes |
| --- | --- | --- | --- |
| Claude | `autoCompactWindow` rendered from `bkit.providers.autoCompactWindow` (integer 100,000-1,000,000, default `400000`) on every `bkit-*` agent (source: code.claude.com/docs/en/sub-agents.md § Set the auto-compact window for one subagent) | `.claude/settings.json` → `"autoCompactWindow": <bkit.providers.autoCompactWindow>` (default `400000`, or `"auto"`) — install / upgrade keep keys bkit does not own; also changes the main session | per person: `.claude/settings.local.json`; env `CLAUDE_CODE_AUTO_COMPACT_WINDOW` beats every settings file and agent frontmatter |
| Codex | none — a role file parses `model_auto_compact_token_limit` but Codex discards it when applying the role (openai/codex `core/src/agent/role.rs:37-48`); subagents copy the parent's value (`core/src/agent/child_config.rs:132-141`) | `.codex/config.toml` → `model_auto_compact_token_limit = <bkit.providers.autoCompactWindow>` (default `400000`), above the first `[table]` header (below one, the key belongs to that table and does nothing); also changes the main session | read only once the project is trusted; one run: `codex -c model_auto_compact_token_limit=N`; Codex never compacts later than 90% of the model window |
| Antigravity | none — subagents run in fresh `invoke_subagent` / `swarm` conversations with no per-agent compaction setting | CLI (`v1.5.15+`): env `AGY_CLI_AUTO_COMPACT_OVERRIDE=<bkit.providers.autoCompactWindow>` (default `400000`; accepts integer, `400K`/`0.5M`, or `%`); App / IDE: no setting. In 131 chats, context exceeded 350k tokens. Several reached about 512k without compacting. The automatic threshold is unknown. | manual `/compact` in App / IDE (`agy conversations compact` shrinks idle conversations on disk, not live turn context) |
| Cursor | none — no compaction setting (cursor.com/docs/subagents.md § Model parameters) | none — trigger fixed server-side | `model: <id>[context=N]` shrinks the agent's whole window, not only where it summarises; valid values per model undocumented. Manual `/summarize` |
| OpenCode | none — no agent field (sst/opencode `packages/schema/src/config/agent.ts`) | none — no absolute-count trigger. Auto-compaction fires at the model's input (else context) limit minus `compaction.buffer` (default 15%, at least 16,000 tokens); a buffer larger than the window is ignored | per model: `providers.<id>.models.<alias>` = `{modelID: "<real>", limit: {input: N}}` with the agent pinned to `<id>/<alias>`, `N` ~ target + buffer (~471,000 for 400k); one entry per model per provider, catalog models only, untested end to end. Not `compaction.buffer`: one global buffer large enough for a 1M model compacts too early on 128k-200k models |

**Floor:** keep the window well above the largest single tool result plus the recent turns kept after a summary. Claude ends an agent whose context refills to the limit within 3 turns of a summary, 3 times in a row (`Autocompact is thrashing`).

**Re-read cost:** after a compaction, reading `.claude/commands/bkit-build.md` and `.agents/rules.md` again (§ Rules-read advisory) costs about 44,000 tokens, at about 4 characters per token.

### Per-surface compaction behaviour

At `bkit steps finish`, bkit resolves the calling host surface (`hostChat` platform plus whether `AGY_CLI_AUTO_COMPACT_OVERRIDE` is non-empty) against its canonical host table. `bkit steps done` and `bkit steps gate` never check chat size. Export `BKIT_COMPACTION_ADVICE=off` to disable live advice without changing `bkit.providers.autoCompactWindow`.

<!-- prettier-ignore -->
| Host surface | bkit action | Engine key | Size source | Compact command | Notes |
| --- | --- | --- | --- | --- | --- |
| Claude Code | `native` | `claude-code:false` | Native setting | `/compact` | Claude manages automatic compaction natively. |
| Codex | `native` | `codex:false` | Native setting | `/compact` | Codex manages automatic compaction natively. |
| Antigravity App (2.0) | `recommend-once` | `antigravity:false` | `transcript.jsonl` tail (`PLANNER_RESPONSE` `input_tokens + cache_read_tokens`) | `/compact` | bkit recommends compaction once per chat per run at `bkit steps finish`. |
| Antigravity CLI (no override) | `recommend-once` | `antigravity:false` | `transcript.jsonl` tail (`PLANNER_RESPONSE` `input_tokens + cache_read_tokens`) | `/compact` | Set `AGY_CLI_AUTO_COMPACT_OVERRIDE` to switch to automatic threshold compaction. |
| Antigravity CLI (`AGY_CLI_AUTO_COMPACT_OVERRIDE` set) | `native` | `antigravity:true` | Native override | `/compact` | The explicit override variable wins over live recommendations. |
| Antigravity IDE (pre-2.0) | `recommend-once` | `antigravity:false` | `transcript.jsonl` tail (`PLANNER_RESPONSE` `input_tokens + cache_read_tokens`) | `/compact` | Pre-2.0 builds are unverified. bkit records `sizeUnreadable` when no readable transcript exists. |
| Antigravity subagents and swarm workers | `limitation` | `unknown:false` | Excluded | none | Workers never run step verbs, and only a human can run `/compact`. |
| OpenCode | `recommend-once` | `opencode:false` | `opencode.db` `session_message` (`tokens.input + tokens.cache.read`) | `/compact` or `/summarize` | Live reads reflect the latest completed assistant turn, which is one call behind during a tool call. |
| Cursor (CLI and IDE) | `limitation` | `cursor:false` | No local token count | `/summarize` | Local Cursor files hold no token counts, and `stop` hook follow-ups reach the model as plain text. Cursor IDE 3.35.11 names the command `/summarize`; a live round-trip is not run. `bkit workflows close` writes no `outcome.context`. |
| Unknown or undetected host | `limitation` | `unknown:false` | None | none | Unidentified host surfaces emit no recommendation and fail open. |

**Nested shell inheritance:** When another host runs inside a Claude Code shell, `hostChat` drops the inherited `CLAUDE_CODE_SESSION_ID` only if a recognised inner host process sits above `claude` in process ancestry. Otherwise it classifies the run as `claude-code` (`native`) and skips advice.

**Compression proxies:** bkit ships none (caveman, Headroom). On 456 real Claude transcripts they saved ~1-3% of token cost. Both keep the prompt cache intact, so each tool result is compressed once on arrival and reused, and tool results >= 2 KB are 27% of cost. Headroom's Kompress text model rewrote code (`=> void` → `void`). The method, the results and scripts to measure your own sessions are in the [comparison](https://github.com/cbartens/bkit/blob/main/tests/experiments/compression/reports/bkit-caveman-headroom-compression-proxy-comparison.md). bkit cuts reading instead, losslessly: § ReadGuard, plus `Code reads` / `Narrow text search first` in `.agents/rules.md`.

## MCP project scope

A remote MCP server that can see a whole account makes agents look up account and project IDs before every task. Lock its URL to one project and those lookup tools disappear; calls default to that project. Lock it in every repo-local host file that declares the server (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml`, and enabled custom `.agents/plugins/<name>/mcp_config.json`).

<!-- prettier-ignore -->
| Service | Locked URL | Effect |
| --- | --- | --- |
| Sentry | `https://mcp.sentry.dev/mcp/<org>/<project>` | `find_organizations` / `find_projects` hidden |
| Supabase | `https://mcp.supabase.com/mcp?project_ref=<ref>&read_only=true` | `list_projects` hidden; `read_only` runs SQL as a read-only database user |
| Vercel | `https://mcp.vercel.com/<team>/<project>` | calls default to that team and project |

Only servers in the repo's own files lock this way; claude.ai connectors (§ claude.ai connectors) and user-global `~/.gemini/config/mcp_config.json` entries are shared across every workspace on the account or machine and cannot be locked to one project without breaking others (move project-locked Antigravity servers out of `~/.gemini/config/mcp_config.json` into a workspace plugin `.agents/plugins/<name>/mcp_config.json`). The `mcp-scope` setup tip inspects repo-local MCP files only and fires on an unlocked URL for a service in this table.

## claude.ai connectors

Claude loads every connector on the person's claude.ai account in every repo, and re-sends their tool names on every request whether used or not. `"disableClaudeAiConnectors": true` in `.claude/settings.json` stops that for the repo.

<!-- prettier-ignore -->
| Aspect | Detail |
| --- | --- |
| Stops | claude.ai connectors in Claude sessions for this repo — terminal and desktop app |
| Keeps | the repo's `.mcp.json` servers (bkit's tracker server included), `claude mcp add` servers, and the connectors themselves in claude.ai / desktop-app chats and cloud routines |
| Before | move anything agents reach through a connector onto `.mcp.json` (§ MCP project scope), a context-fetch block or the provider CLI |
| Per person | `false` in `.claude/settings.local.json` turns connectors back on |
| Verify | `/context` before and after |

bkit ships no default: the setting also hides each person's own connectors (mail, drive, …), and install / upgrade keep keys bkit does not own, so a shipped `true` could not be turned off in `.claude/settings.json`. The `claude-connectors` setup tip fires on a Claude repo that sets neither value.

---

## Runtime environment (cloud agents)

> The setup recipe and alignment are in `.bkit/cloud.md`. This section holds the host-diff matrix only.

<!-- prettier-ignore -->
| Concern | Claude on the web | Codex Cloud | Cursor Cloud Agents | Antigravity Remote Agents |
| --- | --- | --- | --- | --- |
| Where env config lives | Claude app (per-environment), not in repo | ChatGPT **Settings** > **Codex Cloud** > **Environments** (per-environment), not in repo | In repo (`.cursor/`), selected by one saved environment in the dashboard | Antigravity **Project Settings** > **Environment**, not in repo |
| Custom base image | Not supported — setup script layers on top of Anthropic-managed Ubuntu 24.04 | Not used — install script layers on Codex's image | Supported — `.cursor/Dockerfile` | Not documented |
| Cold-start cache | Saved machine, reused until the setup script or the network access changes, or for roughly two days | Published environment | The active Build | None: a fresh machine per conversation |
| Per-snapshot install | `.claude/hooks/bkit-cloud-bootstrap.sh` (SessionStart, fires when `CLAUDE_CODE_REMOTE=true`) | Install script tail (`pnpm install`, `vale sync`, `gh auth login`) | `.cursor/environment.json` → `install`, in each Build | Setup script tail (`pnpm install`, `vale sync`, `gh auth login`) |
| Build env | Setup script (paste-in via Claude app UI) | **Install script** (paste-in from `.codex/bkit-cloud.md`) | `.cursor/Dockerfile` (Cursor Cloud builds custom image) | Setup script (paste-in from `.agents/plugins/bkit/bkit-cloud.md`) |
| Install / start | n/a (handled by bootstrap hook) | Install script | `.cursor/environment.json` → `install`, `start`, `terminals[]`, `env`, `ports` | Setup script |
| Port forwarding | n/a | n/a | `.cursor/environment.json` → `terminals[].ports` | n/a |
| Cloud-session detection | `CLAUDE_CODE_REMOTE=true` (env var) | None — bkit ships no Codex cloud hook | `.bkit/.runtime-cursor`, written by `.cursor/environment.json` → `install` in each Build | None — bkit ships no Antigravity cloud hook |
| Network access bkit's setup file chooses | **Full** | **Allow unrestricted internet access** on | **Allow all sites**, one setting for the whole account, which a team admin can lock | No domain setting documented |
| Reusable across repos | Setup script yes (generic snapshot); environment no — one per repo (secrets / PAT scope are per-repo) | Install script yes; environment one per repo; **Personal vault** shares chosen secrets | No — Dockerfile per repo (copied from the bkit template and owned by the repo) | Setup script yes; project one per repo |
| Secrets | Environment variables (everyone who uses the environment can read them; rotate PATs) | **Environment variables**; **HTTP secrets** = proxy-substituted, HTTP-only | **Runtime secret**s, each limited to the repos you choose | Environment variables; **Network secrets** = added to web requests only |
| Tracker preflight + rules advisory | `.claude/hooks/bkit-preflight.sh` (SessionStart, non-blocking — one document carrying the rules-read advisory always, plus the guard's `additionalContext` HARD STOP when a tracker issue id is set) | None: Codex Cloud runs no agent hooks. Router: `bkit install --auto=codex --codex` adds the `codex` job in `bkit-cloud.yml` (`openai/codex-action`, `BKIT_OPENAI_API_KEY`) | None: Cloud Agents do not run `sessionStart` hooks (`.bkit/cloud.md` § Session guard per tracker) | `.agents/plugins/bkit/hooks/bkit-rules.cjs` advisory — unproven in remote conversations; no tracker guard |

**Install behaviour:** template drops, with project tokens filled at install. bkit aligns all clouds on the same pinned tools (`.bkit/cloud.md` § What lives where). Each host's generated setup file holds the steps (`.bkit/cloud.md` § Generated setup files).

---

## Provider models

### Per-provider live model lookup

Installed provider catalog changes. Look up model IDs before pinning in `.opencode/opencode.json`:

<!-- prettier-ignore -->
| Provider | Command | Notes |
| --- | --- | --- |
| Claude (Anthropic) | `curl https://api.anthropic.com/v1/models -H "x-api-key: $BKIT_ANTHROPIC_API_KEY" -H "anthropic-version: 2023-06-01"` | Canonical `Claude` column source. No key in-shell → cross-check via the OpenRouter `anthropic/*` mirror. |
| Cursor | `cursor-agent models`, after `cursor-agent login` (`cursor-agent` runs Grok Build, § Cursor model catalog) | `Cursor` column source: the base IDs that agent files and `--model` accept. Agent files also accept effort and speed variants that the list omits (`grok-4.7-medium`, `grok-4.7-xhigh-fast`, `cursor-grok-4.5-high`). The CLI needs a personal sign-in, because `BKIT_CURSOR_API_KEY` does not authenticate it. Catalog churns. Checked 2026-12-27: first-party `grok-4.7`, `grok-4.6`, `grok-4.5`, `composer-2.5`; the API pool includes `claude-opus-5-6`, `claude-sonnet-5-6`, `claude-haiku-5-5`, `claude-fable-5-2`, `gpt-6.3-astra`, `gpt-6.2-sol`, `gemini-4-neon`, `gemini-4-argon`, `kimi-k3` and `glm-5p3`. The Cloud Agents API (`https://api.cursor.com/v0/models`) lists other, older names and is not the pin source. |
| OpenRouter | `curl https://openrouter.ai/api/v1/models` | Public, no key. Aggregator; `vendor/model` slugs (`:free` variants exist). Filter for tool-calling + coding models before pinning. |
| Ollama | `curl https://ollama.com/v1/models -H "Authorization: Bearer $BKIT_OLLAMA_API_KEY"` | Hosted Ollama; cloud-tagged models (e.g. `qwen3.5:397b`, `kimi-k3`). |
| OpenCode Zen / Go (OpenCode-native gateways) | `curl https://models.dev/api.json` — read providers `.opencode` (Zen) and `.["opencode-go"]` (Go) `.models` | models.dev is the source of truth, not `/zen/v1/models`. The REST catalog `curl https://opencode.ai/zen/v1/models` returns only the Zen catalog and cannot see Go-only models (`minimax-m3`, `qwen3.7-plus`/`qwen3.7-max`, …), so it must not be used to curate the Go column. Two distinct providers: `opencode` (name "OpenCode Zen", api `https://opencode.ai/zen/v1`) and `opencode-go` (name "OpenCode Go", api `https://opencode.ai/zen/**go**/v1` — nested under `/zen/`). Both auth via `BKIT_OPENCODE_API_KEY`. Tool-call smoke: `POST <api>/chat/completions` with a `tools:` payload (bare model id, e.g. `minimax-m3`). |

**Model ID format:** OpenCode provider-prefixed frontmatter: `<provider>/<model-id>` (e.g. `openrouter/moonshotai/kimi-k3`, `ollama/deepseek-v4.1-flash:1214`). Pins live in `prompts.md` § Models, one column per provider (step 1 below). Gateways: `opencode/<id>` Zen, `opencode-go/<id>` Go. CLI keys: `opencode-zen` / `opencode-go`. A direct vendor's prefix is its CLI key.

**Lookup mechanic (install pin resolution).** `bkit install --opencode=<provider>` → `buildOpencodeModelLookup(promptsMdPath, provider)` (`.bkit/core/engine/render/models.ts`):

1. Provider key → `prompts.md` column via `GATEWAY_COLUMN` (`openrouter`→`OpenRouter`, `ollama`→`Ollama`, `opencode-zen`→`OpenCode Zen`, `opencode-go`→`OpenCode Go`, `anthropic`→`Anthropic`, `openai`→`OpenAI`, `google`→`Google`).
2. Parse the column. Each cell holds the bare model id, and `formatModelPin` adds the OpenCode provider id in front (`<provider>/<model-id>`) when it writes `.opencode/agents/<name>.md` `model:`.

**OpenCode-zen / OpenCode-go — two OpenCode built-in providers.** Both emit a minimal `provider.<id>` with only `options.apiKey: "{env:BKIT_OPENCODE_API_KEY}"` (no npm driver, no baseURL). OpenCode resolves them from models.dev. Go Qwen / MiniMax use Anthropic `/messages`, not openai-compatible `/chat/completions`. Zen is keyed `opencode`, and Go `opencode-go`. `bkit install --opencode=opencode-zen` (or `=opencode-go`) → `bkit.providers.opencode.default` in `package.json`. When `package.json` names no provider, install reads it back from `.opencode/opencode.json`, and a provider block keyed `opencode` reads as `opencode-zen` (`detectOpencodeProvider`, `.bkit/core/engine/commands/install/install.ts`). Reinstall replaces the seeded block (which heals a hijacked npm / baseURL). Set `BKIT_OPENCODE_API_KEY` in `.bkit/.env` (<https://opencode.ai/auth>). The columns come from models.dev.

**Direct vendors: `anthropic`, `openai`, `google`.** Each is an OpenCode built-in under the same id, so bkit writes no npm driver and no baseURL. The key goes in `options.apiKey`: `BKIT_ANTHROPIC_API_KEY`, `BKIT_OPENAI_API_KEY` or `BKIT_GOOGLE_API_KEY` (key pages: `.bkit/.env.example`). OpenCode uses an account connected with `opencode auth login` before that key. bkit is proven with live runs on `anthropic` only. `openai` and `google` are not tried live: the vendor received the key, but no run has returned a model reply.

**One-hour prompt cache (`anthropic` only):** bkit also writes `options.cache.ttl: "1h"`, because Anthropic drops a saved conversation after five minutes by default, and a worker often pauses for longer. The setting reaches every chat and subagent on that provider. OpenCode's docs show `providers.<id>.settings.cache.ttl`, but OpenCode ignores `settings` inside the `provider` block that bkit writes. The other providers keep their own default, because on OpenRouter and OpenCode Go the setting also adds `prompt_cache_options` to requests for models other than Claude.

**OpenRouter driver:** bkit pins `@openrouter/ai-sdk-provider`, because `@ai-sdk/openai-compatible` sends no cache markers, and Claude models cache nothing without them.

**Every OpenCode provider ships a curated column.** The direct vendors use the pins of the Claude, Codex and Antigravity hosts. For the other four, the tier design is a per-tier quality target with the cheapest sufficient pin. A tier cell is not "the same rung of this provider's ladder". It is the cheapest model that reaches that tier's Claude score, and reaching means approaching: it does not have to beat it. The targets are the LiveBench 2.0 Long Agentic scores (§ LiveBench 2.0 board): opus `claude-opus-5.5` 72.8, sonnet `claude-sonnet-5.5` 62.5, haiku `claude-haiku-5.5` 47.9.

- Where a provider's ceiling sits under the sonnet target, opus and sonnet collapse onto that ceiling, because spreading them across two rungs buys nothing and costs quality on the sonnet half.
- Where a cheap model already clears the haiku target, the haiku cell stays cheap, because a $5/task flagship serving a read-and-emit summariser is waste, not safety.

### Selecting pins

Re-pin one provider column at a time. The cells are in `prompts.md` § Models. The board below holds the scores.

**Priority — do not invert.**

0. **Budget band:** a hard ceiling on what an OpenCode column may bill over a 2-day subscription gap: A$70/week default, A$140/week opt-in (§ Budget band). A pin that pushes its column past the cap is disqualified at any score.
1. **Claude parity:** LiveBench Long Agentic (pin score) and the AA Intelligence Index. Inside the band, the model closest to the bar wins. A column whose best in-band model misses the bar records the gap.
2. **Cost:** inside the band, the cheapest model that reaches the bar. Ties fall through to price. AA $/task and LiveBench $/task, rescaled to the billed provider.
3. **Speed:** for remaining ties, AA tok/s, TTFT, think→answer, E2E 500-token.

**Filters** (not above score): endpoint count, and automatic prompt caching (bkit sends no `cache_control`). Any vendor may pin on an OpenCode column. The budget band, not a vendor list, is what keeps the costliest models off.

**Steps.**

1. Read `prompts.md` § Models and the lineup below.
2. Pull every source, and stamp the date. A LiveBench `table_<date>.csv` name != freshness.
3. Check the slug is live: § Per-provider live model lookup. For OpenRouter, also `GET /api/v1/models/{slug}/endpoints`.
4. Shortlist 1-2 per tier. Reject single-endpoint and `cache_control` hosts (Anthropic, Alibaba) unless there is no alternative.
5. Apply to `prompts.md` § Models, this file's § LiveBench 2.0 board and § Per-tier lineup across providers, and the `.bkit/core/engine/render/models.test.ts` OpenRouter tests, and run `bkit install`. Stamp `prompts.md` § Live model-ID verification.

**Sources — check all.**

<!-- prettier-ignore -->
| Pri | Source | Decides | URL |
| --- | --- | --- | --- |
| 1 | LiveBench 2.0 | Pin score — Long Agentic | `https://livebench.ai/data/<YYYYMMDD>/table.csv`, beside it `categories.json` (category → columns + `_overall_weights`), `cost.csv`, `breakdown.json`. Releases `20261014`, `20261025`, `20261106` (latest `20261106`). The v1 path is dead: `raw.githubusercontent.com/LiveBench/new-livebench/…/public/table_<date>.csv` 404s for 2.0 and stops at `2026-06-25` |
| 1 | AA Intelligence Index | General intelligence | https://artificialanalysis.ai/leaderboards/models |
| 1 | DeepSWE | Long-horizon repo work — public board only | https://deepswe.datacurve.ai |
| 1 | LMArena Code Arena — WebDev | Web-dev preference | https://lmarena.ai (Code / WebDev) |
| 1 | Design Arena — Code | Web-app preference | https://designarena.ai/leaderboard/code |
| 1 | CursorBench | Agentic coding at every effort level (`low` → `max`) with $/task. The source for choosing an agent's `effort:`; cross-checks LiveBench. Cursor's own `composer-*` rows count as vendor-only | https://cursor.com/cursorbench |
| 2-3 | AA cost / latency | $/task, tok/s, TTFT, E2E | same AA leaderboard |
| 2 | LiveBench cost table | $/task per category — `out_<category>` = dollars per successful task; rescale to billed provider | `https://livebench.ai/data/<YYYYMMDD>/cost.csv` |
| 2 | OpenRouter model page | List in / out + cache-read | https://openrouter.ai/models/{slug} |
| filter | OpenRouter endpoints | Host count; 1 = reject | `GET /api/v1/models/{slug}/endpoints` |
| filter | OpenRouter prompt-caching doc | Auto vs `cache_control`; ignore `supports_implicit_caching` | https://openrouter.ai/docs/features/prompt-caching |
| filter | Provider catalogs | Existence / context / plan gates | § Per-provider live model lookup |

**Do not pin from:** OpenRouter volume; BenchGecko; vendor-only Terminal-Bench / SWE; launch blogs.

**Four column classes — each answers a different question.**

<!-- prettier-ignore -->
| Class | Columns | What the pin answers |
| --- | --- | --- |
| First-party plan | `Anthropic` (Claude), `OpenAI` (Codex), `Google` (Antigravity) | Choose the model by role within each subscription. Codex follows Claude's tiers. Opus roles use Astra 6.3 and Sonnet roles use Sol 6.2 at the same effort. |
| Metered gateway | `Ollama`, `OpenCode Zen`, `OpenCode Go` | Claude is the yardstick: the cheapest model in that gateway's catalog closest to the agent's Claude tier bar, inside the budget band. Any vendor qualifies. |
| Overflow default | `OpenRouter` Option 1 | OpenRouter runs on the days the OpenAI, Anthropic and Google credits are spent. Same yardstick; the default spends the A$70 cap on `gpt-6.2-sol` for the four key gates and runs every other agent on `deepseek-v4.1-flash-1214`. |
| Overflow opt-in | `OpenRouter` Option 2 | Doubles the weekly cap to A$140, which buys nine judges on `gpt-6.2-sol`. |

**Choose models by role.** Use Long Agentic scores to compare candidates. Reviewers, verifiers and agents that handle escalations need the strongest reasoning the budget allows. Compare completed bkit runs to check how much work each subscription delivers at the chosen tiers.

### Budget band — the gap between subscription resets

**Usage intent.** An OpenCode column runs between subscription resets: after the week's Claude and OpenAI credits are gone, until they return. Days, not a month. A pin that would burn a month's worth of cost inside such a gap fails its purpose however well it scores, so cost is a ceiling checked before parity, not a tie-break after it.

**The band is a cache-read ceiling, because cache reads are the bill.** Measured across 21 days of real agent work (Claude transcripts, deduped by message), a normal day carries ~1.0-1.2B cache-read tokens, ~20M cache writes, ~1.6-2.4M output and ~0 fresh input. That is roughly 600 cache-read tokens per output token, so cache reads exceed 95% of what a gap costs. Cache-read price spans ~170x across the board while input price spans ~13x, so an input / output band cannot predict what a gap costs.

**Measured on OpenCode itself** (`bkit harvest scan`, 2026-10-25 → 10-28, 166 chats on `deepseek-v4.1-flash`): a heavy day carries 27.8M fresh input, 1.04B cache read and 2.08M output. The fresh input is what the Claude profile misses, because Claude caches almost all of it away and OpenCode does not. Per heavy day at list prices: DeepSeek $8.6, Gemini 4 Argon or GPT-6.2 Sol $180.8, Claude Opus 5.5 $361.5. Input price therefore matters on this profile: the Gemini / GPT tier spends $56 of its $181 on fresh input alone.

**What the A$70 cap buys on that day** (A$0.703/USD, 2-day gap, day cost split evenly over 40 agents): `gpt-6.2-sol` costs about A$13.16 per agent per gap, and `deepseek-v4.1-flash-1214` A$0.62.

- All 40 on DeepSeek: A$25.
- Four on sol, the rest on DeepSeek: A$74. That is A$4 over, and accepted.
- A$140 buys nine on sol (A$137). All twelve judges land at A$175 and breach it.

<!-- prettier-ignore -->
| Cache-read ceiling (per Mtok) | Normal day | 2-day gap | Models that survive |
| --- | --- | --- | --- |
| <= `$0.005` | ~$8 | ~$30 | `deepseek-v4.1-flash-1214` ($0.003) |
| <= `$0.015` | ~$17 | ~$60 | + `minimax-m3.1-flash` ($0.015) |
| <= `$0.04` | ~$47 | ~$150 | + `glm-5.3-flash` ($0.03) |
| <= `$0.10` | ~$105 | ~$240 | + `gemini-4-hydrogen` ($0.075), `gemini-4-carbon` ($0.10), `gemini-4-argon` ($0.10), `gpt-6.2-sol` ($0.10) |
| <= `$0.20` | ~$200 | ~$500 | + `gemini-4-neon` ($0.15), `kimi-k3.1-pro` ($0.20), `kimi-k3` ($0.19) |

`grok-4.7` ($0.50 cache read) fails every row. **No single ceiling binds the column:** the cap is spent as a mix. The `$0.005` row covers most agents, and the `$0.10` row covers as many judges as the remaining cap carries (§ LiveBench 2.0 board, Two presets).

Cache-read prices on the current pins: `deepseek-v4.1-flash` $0.003, `glm-5.3-flash` $0.03 (haiku), `gpt-6.2-sol` and `gemini-4-argon` $0.10, `gemini-4-neon` $0.15 (`gemini-4-carbon` is $0.10 via `google` override).

### LiveBench 2.0 board — 2026-11-06

Re-probed `https://livebench.ai/data/20261106/table.csv` + `cost.csv` (§ Selecting pins § Sources) on 2026-11-29. The `claude-fable-5.2` and `gpt-6.3-astra` rows were checked on 2026-12-15, and the `deepseek-v4.1-flash-1214`, `gpt-6.2-sol` and `grok-4.7` rows on 2026-12-20. **Pin score** = Long Agentic: 2.0's headline category, weighted 2x in the overall, and the multi-turn long-horizon work every agent runs. **Coding** = a sanity check, never the criterion. 2.0 replaced v1's single Agentic Coding category with seven, each its own task set, so v1 and 2.0 scores do not convert. Never carry a v1 number forward or bridge across the gap.

**Bars (Claude, 2.0):** opus `claude-opus-5.5` 72.8 · sonnet `claude-sonnet-5.5` 62.5 · haiku `claude-haiku-5.5` 47.9. All three are measured on this release: no bridging, no held-over 5.0 rows. The release has no `claude-opus-5.6` or `claude-sonnet-5.6` row (checked 2026-12-27), so the bars stay on the 5.5 scores until it does.

<!-- prettier-ignore -->
| Model | Long Agentic (pin) | Coding | Overall | LA $/task | OR endpoints | Pinnable on |
| --- | --- | --- | --- | --- | --- | --- |
| `claude-fable-5.2` | **82.9** | 79.2 | 84.9 | $2896.70 | 4 | Claude · or · zen |
| `gemini-4-neon` | **82.6** | 89.7 | 87.4 | $236.17 | 5 | google · or · zen |
| `gpt-6-astra` | **74.7** | 87.5 | 84.3 | $911.16 | 7 | or · zen |
| `gpt-6.3-astra` | **74.4** | 89.1 | 85.0 | $424.52 | 3 | or · zen |
| `claude-fable-5.1` | **74.2** | 89.7 | 84.0 | $1445.29 | — | — (Claude) |
| `claude-opus-5.5` | **72.8** | 87.1 | 83.4 | $1510.52 | — | **opus bar** |
| `gemini-4-carbon` | **71.8** | 91.0 | 83.3 | $162.99 | 5 | google · or · zen |
| `gpt-6.2-astra` | **70.8** | 91.9 | 84.9 | $306.42 | 6 | or · zen |
| `gpt-6.2-sol` | **63.6** | 83.7 | 80.3 | $73.33 | 6 | or · zen |
| `claude-sonnet-5.5` | **62.5** | 77.2 | 76.8 | $1257.99 | — | **sonnet bar** |
| `gemini-4-hydrogen` | **61.8** | 78.5 | 77.0 | $128.74 | 5 | google · or · zen |
| `gemini-4-argon` | **58.5** | 85.7 | 77.7 | $159.75 | 5 | google · or · zen · go |
| `gpt-6.1-terra` | **55.3** | 89.2 | 78.6 | $110.63 | 4 | or |
| `claude-haiku-5.5` | **47.9** | 77.6 | 68.9 | $292.47 | — | **haiku bar** |
| `muse-spark-1.3` | **47.9** | 84.4 | 68.6 | $202.69 | — | or · zen |
| `qwen4-max` | **46.6** | 69.8 | 73.1 | $101.31 | — | — |
| `muse-wonder-1.0` | **46.2** | 74.9 | 70.7 | $295.86 | — | or · zen |
| `deepseek-v4.1-flash-1214` | **45.8** | 81.1 | 72.6 | $15.65 | 62 | or · ollama · zen · go |
| `grok-4.7` | **45.3** | 73.1 | 67.9 | $615.73 | 5 | or · zen · go · cursor |
| `kimi-k3.1-pro` | **38.7** | 67.8 | 68.7 | $109.69 | 2 | or · go |
| `mimo-v2.6-pro` | **36.4** | 64.5 | 66.1 | $15.96 | 5 | or · go |
| `kimi-k3` | **36.0** | 53.1 | 65.0 | $318.18 | 30 | or · zen · go · ollama |
| `qwen3.8-max` | **26.6** | 60.9 | 60.9 | $298.62 | 2 | or · zen · go |
| `gpt-5.6-terra` | **25.9** | 84.2 | 67.2 | $220.73 | 7 | or |
| `minimax-m3.1-flash` | **25.7** | 68.8 | 63.7 | $23.38 | 12 | or · go · ollama |
| `gpt-6-luna` | **24.7** | 70.8 | 60.4 | $12.00 | 7 | or · zen · go |
| `glm-5.3-flash` | **20.7** | 70.9 | 60.7 | $26.84 | 38 | or · zen · go · ollama |
| `step-5-preview` | **19.4** | 67.6 | 54.9 | $162.98 | 3 | or · go |
| `grok-4.6` | **18.7** | 76.7 | 63.5 | $262.32 | 6 | or · zen |
| `gemini-3.8-flash` | **16.5** | 73.3 | 57.3 | $102.75 | 7 | or · zen |
| `qwen3.8-27b` | **15.9** | 69.3 | 54.1 | $139.86 | — | or |

**`gpt-6.2-sol` runs on the four OpenRouter and OpenCode Zen key gates** ($73.33/task, $0.10 cache read). `gemini-4-carbon` scores higher at the same list price ($2/$10/$0.10, 71.8 Long Agentic, 91.0 Coding) with a higher LiveBench cost per task ($162.99), and remains opt-in via `google` overrides alongside `gemini-4-neon` (82.6), the default pin across all Google roles. The Codex orchestrators and manager use `gpt-6.3-astra` (74.4, $424.52/task). The 27 Codex agents with Opus counterparts also use `gpt-6.3-astra`. The 13 with Sonnet counterparts use `gpt-6.2-sol` (63.6, $73.33/task).

**One release is a weak signal.** `kimi-k3` read 42.8 on `20261014` and 26.4 on `20261025` for the same category, so a re-pin takes a second release as corroboration unless the gap exceeds the bar's margin. `$` is LiveBench's own direct-vendor basis. A gateway pin is billed at the gateway's price (Zen `deepseek-v4.1-flash` $0.12/$0.48 at 60% off its $0.30/$1.20 rate, Go $0.15/$0.60 doubled at peak hours, `gemini-4-argon` $2/$10 on both gateways).

**Unmeasured on 2.0:** `composer-2.5` (Cursor), `gemini-3.8-pro` (Google / Antigravity). Their pins are catalog choices, not scored ones.

**Two presets, one budget.**

- **Judges** = the 12 reviewers, verifiers and escalators (`prompts.md` § Models, Judges note).
- **Builders** = the other 27.
- **Key gates** = the 4 judges where a miss passes downstream unchecked.

The overflow column is capped against a Max subscription, A$300/month, about A$70/week, using the 2-day gap as the binding case. Option 1, the shipped default (A$74 per gap), runs `gpt-6.2-sol` on the four key gates and `deepseek-v4.1-flash-1214` everywhere else. Option 2 (A$137) runs sol on nine judges. Reviewers must out-rank builders wherever the budget allows. That rule binds Option 2 and any consumer who raises the cap. The preset tables, the per-agent matrix, the unpriced costs and the Option 2 copy-paste block are in `prompts.md` § Model Presets.

**FX:** A$0.703/USD on 2026-10-27. The caps are weekly. A 2-day gap is the binding case at the measured profile.

**Why the presets sit above `bkit:end`:** a consumer's § Model Overrides below it is preserved by install and upgrade, so text placed there would never reach an existing install. That consumer region stays deliberately thin: a usage line and the empty table.

### Endpoint and caching checks

**Re-probe on a schedule, never on a release stamp.** LiveBench appends newly released models to the existing `table_<date>.csv`, and `RELEASES` in its `src/lib/constants.js` stays put while the file's contents move. The cited date is not a freshness signal, and a column can go stale with nothing here looking stale.

**$/task must be rescaled to the provider actually billed.** LiveBench's cost table assumes direct-vendor pricing. An OpenRouter pin is billed at OpenRouter's `pricing.prompt` / `pricing.completion`. The two diverge (LiveBench assumes `$3/$15` per Mtok for `claude-sonnet-5`; OpenRouter charges `$2/$10`). Solve LiveBench's dollar figure for implied input tokens, then re-price.

**A score is necessary, not sufficient — operational shape decides ties.** Two properties carry real weight once scores are within noise: endpoint count (`/api/v1/models/<slug>/endpoints`), and whether prompt caching applies without client configuration. A single-endpoint model cannot be routed around a slow or down host, and inherits that one provider's rate limits. That disqualifies it for a column whose whole job is to absorb work when the Claude quota is spent. Caching is the dominant latency and cost term for bkit workloads: without it, every turn of a long agentic loop re-prefills the whole growing transcript.

**Read caching from the provider docs, not from `supports_implicit_caching`.** That endpoint field is unreliable. It reports `false` on every `kimi-k3` endpoint, while OpenRouter's own [prompt-caching doc](https://openrouter.ai/docs/features/prompt-caching) states Moonshot caching is automated. The doc's per-provider sections are authoritative. Current contracts:

- Moonshot, DeepSeek, Z.AI, Gemini 2.5+ cache automatically, with no configuration.
- Anthropic, Alibaba Qwen require explicit `cache_control` breakpoints, which bkit does not send, so an Alibaba-hosted pin gets no caching at all.

Cache reads run ~0.03x-0.20x of input price. Writes are free except on DeepSeek (charged at input price).

**Cache hits need the same endpoint twice — OpenRouter handles this with sticky routing.** After a cached request it pins the conversation to that provider, keyed by `session_id` / `prompt_cache_key` when sent, otherwise by hashing the first system message plus the first non-system message. Sticky sessions expire after 10 minutes of inactivity, and sticky routing is disabled entirely when `provider.order` is set. Do not pin a provider order on a cached model.

### Per-tier lineup across providers

Cells show pin · score · $/task. Deltas are against that column's target. Key gates (the 4 judges named in `prompts.md` § Models) ride the same board.

<!-- prettier-ignore -->
| Provider | opus — target 72.8 | sonnet — target 62.5 | haiku — target 47.9 | key gates | Notes |
| --- | --- | --- | --- | --- | --- |
| `claude` | `claude-opus-5-6` **n/m** — bar 72.8 | `claude-sonnet-5-6` **n/m** — bar 62.5 | `claude-haiku-5-5` 47.9 — the bar | (opus) | Pins are 5.6 for opus ($4/$20) and sonnet ($2/$10), and 5.5 for haiku ($0.10/$0.50), all 1M context. Targets are the 5.5 scores on the 2026-11-06 2.0 board: `claude-opus-5.5` **72.8**, `claude-sonnet-5.5` **62.5**, `claude-haiku-5.5` **47.9**. |
| `openrouter` | `deepseek/deepseek-v4.1-flash-1214` 45.8 · $15.65 (-27.0) | same (-16.7) | `z-ai/glm-5.3-flash` 20.7 · $26.84 (-27.2) | `openai/gpt-6.2-sol` 63.6 · $73.33 (-9.2) | Aggregator; broad catalog to re-pin from. Opus+sonnet collapse on V4.1 Flash (the 45.8 workhorse sits 27.0 under the 72.8 opus bar). **Dated `1214` snapshot pinned** — the undated alias is frozen on the 2026-09-10 snapshot and does not float. Haiku = GLM-5.3 Flash — 27.2 under the bar and dearer per task than V4.1 Flash ($26.84 vs $15.65); no agent runs the haiku tier. Key gates = GPT-6.2 Sol (§ Budget band). V4.1 Flash and GLM-5.3 Flash auto-cache. |
| `cursor` | `grok-4.7-{effort}` 45.3 · $615.73 (-27.5) | `composer-2.5` **n/m** | `composer-2.5` **n/m** | (opus) | Ceiling is grok-4.7 — no Cursor first-party model reaches the opus target, which is the correct outcome, not a gap. `composer-2.5` is the one unresolved cell in the matrix: vendor-claimed ~ Opus 4.7, never on LiveBench. Probe or override before relying on it for sonnet-tier work. Haiku stays `composer-2.5` too, because `grok-4.7` costs about 8x as much. |
| `ollama` (cloud) | `deepseek-v4.1-flash:1214` 45.8 · $15.65 (-27.0) | same (-16.7) | `deepseek-v4.1-flash:1214` 45.8 · $15.65 (-2.1) | `deepseek-v4.1-flash:1214` 45.8 · $15.65 (-27.0) | **Whole column needs a paid Ollama plan.** **No model variants** — the ollama provider builds catalog entries with none, so bkit omits `variant:` on this column (2.0 would reject it); agents run at OpenCode's default reasoning. Every tier and the key gates collapse on V4.1 Flash (the 45.8 workhorse sits 27.0 under the 72.8 opus bar) — nothing stronger in the catalog. The free `qwen3.5:397b` / `gpt-oss:20b` are unmeasured — free-tier users re-pin in `prompts.md` § Model Overrides and accept unverified quality. |
| `opencode-zen` | `opencode/deepseek-v4.1-flash` 45.8 · $15.65 (-27.0) | same (-16.7) | `opencode/glm-5.3-flash` 20.7 · $26.84 (-27.2) | `opencode/gpt-6.2-sol` 63.6 · $73.33 (-9.2) | Opus+sonnet skip `kimi-k2.7-code` (unmeasured on 2.0): OpenCode 2.0 hard-errors on a `variant:` the model does not expose, and `kimi-k2.7-code` exposes none. The undated V4.1 Flash slug serves the `1214` build the 45.8 board row measures (Zen `/zen/v1/models` `canonical_id`, checked 2026-12-20). It carries variants (`low/high/max`); **Zen bills it at $0.12/$0.48**, 60% off its $0.30/$1.20 rate. Haiku = GLM-5.3 Flash. Key gates = GPT-6.2 Sol. Existence-validated via models.dev. |
| `opencode-go` | `opencode-go/deepseek-v4.1-flash` 45.8 · $15.65 (-27.0) | same (-16.7) | `opencode-go/deepseek-v4.1-flash` 45.8 · $15.65 (-2.1) | `opencode-go/gemini-4-argon` 58.5 · $159.75 (-14.3) | Budget open-weight plan. The undated V4.1 Flash slug serves the `1214` build, as on Zen (OpenCode's Go console page, checked 2026-12-20). Key gates = Gemini 4 Argon — Go serves no GPT-6.2 Sol or newer Gemini 4; Argon is its strongest model under the cap. `minimax-m3`/`qwen3.7-plus` are not pinned: neither is measured on the 2.0 board. Prefer pins inside the Go 5h window. DeepSeek models need the workspace privacy setting on "Global regions". |

**n/m** = not measured on LiveBench (see the unmeasured list above). The cell is a catalog / constraint choice, not a scored one.

**Hard-constraint escape hatch.** "Cheapest that reaches the target" is bounded by constraints that are not about quality: paid-plan gating (`ollama`), and rate/quota/context walls when every agent collapses onto one flagship. Deviate for those, and say so in the Notes cell. A constrained pin must never read as a tier judgement.

The current cloud OpenAI-compatible pins are existence-validated only (`prompts.md` § Live model-ID verification). A tool-call smoke (a `tools:` round-trip returns `tool_calls`) is the stronger check, because a listing in `/models` does not prove the model can call tools. `opencode-zen` is existence-validated via models.dev. To re-pin, edit the agent's `model:`, add a `prompts.md` § Model Overrides row, or change the column and run `bkit check`. Probe the live catalog first (models.dev for OpenCode; the `/v1/models` table for the rest).

**Consumer model overrides (upgrade-safe):** `.bkit/prompts.md` is marker-managed (the `rules.md` pattern). bkit refreshes `bkit:start`/`bkit:end` on upgrade, and `## Model Overrides` below `bkit:end` is consumer-owned. Pin a different model per agent and host/provider:

```
| Prompt | Provider | Model |
| --- | --- | --- |
| bkit-plan-review-2 | openrouter | openai/gpt-6.2-sol |
```

`Provider` = host / install key (`cursor`, `google`, `openrouter`, `ollama`, …). Install merges overrides over defaults (the override wins). To select `gemini-4-carbon` intentionally for specific Antigravity roles, add `| <agent> | google | gemini-4-carbon |` and re-run `bkit install --antigravity`; `applyAntigravityPrompt` clamps `xhigh` roles on Carbon to `high`. An `openai` or `google` row also applies to OpenCode on that provider. An `anthropic` row applies only to OpenCode, because the Claude host reads its pins from prompt frontmatter.

**Cursor API-credit restore:** when you have third-party / additional API credits and want Claude Opus on Cursor workflows, use the paste block in `prompts.md` § Model Overrides (Claude-opus-tier → `claude-opus-5-6`). That is the only way to put a Claude opus-tier model on Cursor (`grok-4.7` sits 27.5 under the opus bar). Sonnet-tier agents stay on the shipped Composer / Grok (correct under per-tier targeting, not a shortfall) unless you opt into `claude-sonnet-5-6` or `gpt-6.2-sol`. Every orchestrator uses the session model (set at launch), not the override table.

---

## System-prompt / memory files

<!-- prettier-ignore -->
| Host | Reads automatically | Format |
| --- | --- | --- |
| Claude | `CLAUDE.md` (root + nearest ancestor) | Plain markdown |
| Antigravity | `AGENTS.md` + `GEMINI.md` (both loaded as workspace rules) | Plain markdown |
| Cursor | `AGENTS.md` (root, AGENTS.md spec) + `.cursor/rules/*.mdc` (MDC: markdown + optional YAML frontmatter with `description`, `globs`, `alwaysApply`) | Plain markdown / MDC |
| Codex | `AGENTS.md`, read once at session start. No import syntax; `project_doc_max_bytes` caps it at 32 KiB by default | Plain markdown |
| OpenCode | `AGENTS.md` (`CLAUDE.md` in a folder without one) + each file in the `instructions` array of `opencode.json` | Plain markdown |
| Cross-host convention | `AGENTS.md` increasingly read by all hosts incl. Claude, Codex, Antigravity, Cursor | Plain markdown |

**Current setup:** `CLAUDE.md`, `GEMINI.md` and `.cursor/rules/bkit-rules.mdc` redirect to `.agents/rules.md`. Antigravity loads both `AGENTS.md` and `GEMINI.md` automatically as workspace rules, so `GEMINI.md` stays a thin pointer too (rules pointer plus memory hygiene, never a copy or issue-state snapshot). `AGENTS.md` is the cross-host entry, read by every host. It holds the rules pointer, memory hygiene (memories hold pointers to docs, never copies) and the workflow gate:

- **If** the prompt contains `bkit-{command}` → `.bkit/router.md` (command → each host's command file; bare `bkit-auto` → phase from the issue's labels).
- **Else** → normal work under `.agents/rules.md`.

**Host-scoped ownership:** `CLAUDE.md` ships with `--claude`, `GEMINI.md` ships with `--antigravity`, and `.cursor/rules/bkit-rules.mdc` ships with `--cursor`. `AGENTS.md` ships with core (always). Each host brings its own redirect; no rule requires all of them to coexist. `--cursor`-only: no `CLAUDE.md` or `GEMINI.md`. `--claude`-only: no `.cursor/rules/` or `GEMINI.md`.

**Transform:** managed-block markers (`<!-- bkit:start -->` … `<!-- bkit:end -->`). Inside is regenerated; outside is preserved.

---

## Skills

<!-- prettier-ignore -->
| Host | Mechanism | Location |
| --- | --- | --- |
| Claude | First-class `Skill` tool. Registered via `.claude/settings.json` → `permissions.allow: ["Skill(*)"]`. Discoverable via plugin marketplace. | `~/.claude/skills/` (user) + `.agents/skills/` (project) + plugin skill dirs |
| Cursor | Cursor 2.4+ Agent Skills (similar shape). | `.cursor/skills/` (per docs); `.agents/skills/` referenced via custom routing |
| Codex | Skills on its skill search path; bkit's workflows are skills invoked `$bkit-<workflow>` (§ Codex CLI). | `$REPO_ROOT/.agents/skills/` |
| Antigravity | Skills of a workspace plugin, discovered automatically; bkit's workflows ship there (§ Antigravity). | `.agents/plugins/bkit/skills/` |
| OpenCode | Built-in `skill` tool that loads a skill's instructions on demand. Project folders are searched from the working directory up to the filesystem root. | `.opencode/skills/` + `.claude/skills/` and `.agents/skills/` (compatibility folders) |

`.agents/skills/` = **canonical project skill directory**. Claude, Codex and OpenCode read it, and Cursor reaches it through custom routing. Antigravity reads its plugin's `skills/` folder. No per-host transform exists. Skills are listed in `.agents/skills.md`.

---

## Background / async execution

<!-- prettier-ignore -->
| Host | Mechanism |
| --- | --- |
| Claude | A subagent that the main conversation starts with `Agent` runs in the background by default, and its result arrives as a completion notice in a later turn. `claude -p` and the Agent SDK can also wait for one; interactive, VS Code and desktop sessions can wait only with fork mode off (`CLAUDE_CODE_FORK_SUBAGENT=0`). Background sessions (`claude --bg`, listed by `claude agents`; research preview) keep running without a terminal. Agent Teams are experimental and off by default (`CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1`). Sources: <https://code.claude.com/docs/en/sub-agents>, <https://code.claude.com/docs/en/agent-view>, <https://code.claude.com/docs/en/agent-teams> |
| Cursor | A subagent with `is_background: true` runs in the background without blocking its parent (default `false`). Cloud subagents are separate: `/in-cloud` runs the next task on its own VM and branch. Source: <https://docs.grok.com/build/agents-window/subagents> |
| OpenCode | A `subagent` call always runs in the background: it returns a `sessionID` at once, and the parent gets a message when the child goes idle. Several calls run concurrently on every provider (openrouter, ollama, OpenCode-zen, OpenCode-go), as far as the backend serves requests concurrently; for Ollama its server sets that limit, not the command files. Source: <https://opencode.ai/docs/tools> |

**Implication:** parallel fan-outs (the triplet `bkit-design-brainstorm-ideate-1`/`-2`/`-3`; `bkit-plan-review-1`/`-2` + `bkit-plan-scope-check`; the pairs `bkit-design-review-*`, `bkit-build-challenge-*`) run per host:

- Claude: concurrent `Agent` calls in one turn.
- Cursor: opt-in `is_background: true` (default off; host config can flip it at install).
- OpenCode: concurrent `subagent` calls.

---

## Long-running shell commands

A full test gate runs for minutes, and a gate that waits for the machine-wide tests lock runs for longer. What a host does with a shell command that outlives one tool call differs per host, so the time a bkit verb may spend waiting inside one call is a host property, not a repo property. `bkit tests run`, `bkit tests changed` and `bkit branches push` read it from `BKIT_LOCK_WAIT_S`.

<!-- prettier-ignore -->
| Host | One tool call | Past the call's limit | Told when it ends | `BKIT_LOCK_WAIT_S` |
| --- | --- | --- | --- | --- |
| Claude | `Bash`: two minutes by default; Claude may ask for up to ten (`BASH_DEFAULT_TIMEOUT_MS`, `BASH_MAX_TIMEOUT_MS`) | Moved to the background and kept running (off under `CLAUDE_CODE_DISABLE_BACKGROUND_TASKS=1` and in bare mode); `run_in_background: true` starts it there. An unattended session (`-p`, Agent SDK, CI, cloud) stops a background command after 30 minutes by default and 2 hours at most; a local session never stops one | Yes: Claude is re-invoked when the command exits and reads its output file | `1200`, shipped in `.claude/settings.json` `env`: a 20-minute wait plus a 10-minute gate stays inside the unattended 30-minute cap |
| Codex | `exec_command` under unified exec (`features.unified_exec`, on by default) returns after its yield time while the process keeps running as a resumable session | The model reads on with `write_stdin` polls, each at most `background_terminal_max_timeout` (300000 ms by default); managed requirements can turn the resumable path off | No: the model polls | unset → 60 s, then exit 81 and a re-run |
| Antigravity | `run_command` returns after `WaitMsBeforeAsync` | Continues as a background task; `manage_task` (`list`, `kill`, `status`, `send_input`) polls it, and the Stop hook's `fullyIdle` stays `false` while one runs | Yes on App 2.41.3: a finished background command wakes the agent with a `MESSAGE_PRIORITY_HIGH` message; the agent can also poll | unset → 60 s, then exit 81 and a re-run |
| Cursor | Grok Build: a foreground command waits up to 120 seconds by default (`[toolset.bash]` `timeout_secs`). Agents Window and IDE: no documented limit | Grok Build: moved to the background and kept running; `block_until_ms: 0` starts it there. Agents Window and IDE: not documented | Grok Build: yes, completion wakes the agent. Agents Window and IDE: not documented | unset → 60 s, then exit 81 and a re-run |
| OpenCode | `shell`: two minutes by default; the model may ask for up to ten (`timeout`, in milliseconds) | Moved to the background and kept running; `background: true` starts it there, with no limit unless the call sets `timeout`, which then stops it. A command run through Code Mode (`execute`) or an automation is stopped at its timeout | Yes: the session is notified when the command finishes | unset → 60 s, then exit 81 and a re-run |

**Rule:** a bkit verb that may wait on another process bounds the wait by `BKIT_LOCK_WAIT_S` (default 60 s), prints who it is waiting for and how long that holder's last run took, and exits 81 naming the holder when the wait runs out; every workflow block that runs such a verb routes 81 → end turn, re-run the block. A long budget lets one call outlast the holder, and it is safe only on a host that keeps a command alive past its call and reports its exit; bkit ships one for Claude only. Every other host uses the default and loops in short calls, which costs a re-run per minute of waiting and nothing else: a re-run within 120 seconds keeps its place in line.

**Sources:** Claude tools reference (<https://code.claude.com/docs/en/tools-reference>, § Bash tool: timeout and output limits, background commands, time limit for background commands, foreground commands that move to the background); Codex config reference (<https://learn.chatgpt.com/docs/config-file/config-reference>, `features.unified_exec`, `background_terminal_max_timeout`); Antigravity hooks reference (<https://antigravity.google/docs/hooks/>, `run_command`, `manage_task`, Stop `fullyIdle`); Grok Build background tasks (<https://docs.grok.com/build/features/background-tasks>), SDK background commands (<https://docs.grok.com/build/agents-window/sdk/background-commands>, move to the background after a timeout) and the bundled guide `~/.grok/docs/user-guide/05-configuration.md` (`timeout_secs`); OpenCode tools page (<https://opencode.ai/docs/tools>, § Shell) and the v2.6.5 source (`packages/core/src/tool/plugin/shell.ts`, the ten-minute cap and Code Mode). The Agents Window terminal page (<https://docs.grok.com/build/agents-window/agent/tools/terminal>) states no timeout and no background contract.

---

## Owner question tools

Every supported host offers a question tool in at least some interactive sessions, but a tool's existence on a host does not guarantee that it is exposed, permitted or backed by a human responder in the current run. Workflow question points check current-session availability and use the live tool schema rather than assuming every host or run exposes the same limits.

<!-- prettier-ignore -->
| Host | Question tool | Question and option limits | Interactive and unattended availability |
| --- | --- | --- | --- |
| Claude | `AskUserQuestion` | 1-4 questions per call, 2-4 options per question (Anthropic SDK guide) | Interactive sessions, or Agent SDK via `canUseTool` with a handler. Unattended or headless runs without a handler have no answer channel. |
| Codex | `item/tool/requestUserInput` (app-server), Plan-mode `request_user_input`, desktop async question tool where enabled | App-server: 1-3 short questions; observed Plan-mode `request_user_input`: 2-3 options; other desktop limits unknown (follow live schema) | Depends on client and mode; app-server needs a responding interactive client. Unattended or headless runs without one have no answer channel. |
| Antigravity | `ask_question` (IDE) and `BuiltinTools.ASK_QUESTION` (SDK) | Unknown (follow live schema) | Interactive IDE sessions; SDK `BuiltinTools.ASK_QUESTION` is opt-in with an interaction handler and excluded headless. Unattended or headless runs need a handler. |
| Cursor | `AskQuestion` | Unknown (follow live schema) | Interactive clients (client and model differences apply). Local SDK and unattended or headless runs decline or lack the tool. |
| OpenCode | `question` | Multiple questions, choices and free-form answers; numeric maximums unknown (follow live schema) | Needs tool permission and interactive client support; dismissing cancels without an answer. Unattended or headless runs without both have no answer channel. |

**Rule:** Only the orchestrator asks the owner. Use the host's question tool when exposed and permitted in the current session, following the live tool schema. Treat undocumented vendor limits as unknown, never infer limits from example data, and never assume an unattended or headless run has an answer channel. For multi-question splitting, oversized questions, plain-text fallback and dismissed pickers, see `.bkit/authoring.md` § Human questions.

**Sources:** Anthropic Agent SDK user-input guide (<https://code.claude.com/docs/en/agent-sdk/user-input>); OpenAI Codex app-server guide (<https://developers.openai.com/codex/app-server>); Google Antigravity IDE hook catalog (<https://antigravity.google/docs/hooks/?tab=ide>) and SDK tools reference (<https://antigravity.google/docs/sdk/tools/>); Cursor Plan Mode docs (<https://cursor.com/docs/agent/plan-mode>) and Cursor Python SDK clarification (<https://forum.cursor.com/t/cursor-python-sdk-use/163238/6>); OpenCode tools reference (<https://opencode.ai/docs/tools/#question>).

---

## Tool name parity

Subagent `tools:` and command bodies use the Claude spelling (`Bash`, `Edit`, `Read`, etc.). Cursor uses different identifiers (`terminal`, `edit_file`, `read_file`, `apply_diff`); Grok Build 2.0.25 calls its shell tool `Shell`, which a Claude `Bash` matcher never takes (§ Guardrails). T3 (`applyT3`, `.bkit/core/engine/render/hosts.ts`) passes `tools:` through unchanged, with no name mapping. Cursor CLI 2026.10.01 does not enforce `tools:` (measured, § Architectural note — `readonly` reconciled), so the spelling has no effect there.

---

## Verified host limitations

Every deliberate non-parity boundary across the five supported hosts is listed here with its canonical section. Any host gap outside this table is a defect.

<!-- prettier-ignore -->
| Host / provider | Limitation | Effect in bkit | Canonical section |
| --- | --- | --- | --- |
| Cursor, OpenCode Desktop, Antigravity App | Two chats in one window can share Serena's active project | Switching in one chat can silently redirect another chat's lookup. Use explicit worktree paths for text search. | § Serena worktree isolation |
| Cursor | Local databases and transcripts store no per-call token counts and no per-call timestamps (chat start and end only) | `outcome.context`, `outcome.usage` and live compaction size are absent; `time.split.idle` stays `null` | § Context compaction, `.bkit/jsonl.md` |
| Cursor, Codex | Per-agent `tools:` allowlists are not enforced at runtime | Safety relies on guardrails and GateGuard | § Codex CLI — three deviations, § Architectural note — `readonly` reconciled |
| OpenCode | Subagent `tools:` compile to allow rules placed after the project's `ask` / `deny` rows, and the last match wins | A subagent's `bash` / `read` entries override those rows | § Frontmatter |
| Codex, OpenCode | Hooks cannot show an interactive prompt | Refused-once commands run on identical retry; production commands stay hard-denied | § Guardrails |
| Antigravity | App `swarm` workers run no workspace-plugin hook | A worker gets no rules advisory, guardrails, GateGuard or ReadGuard; only Antigravity's own Permission Grants stop it | § Antigravity — installs as a workspace plugin |
| Antigravity | Custom agents accept only a model tier, so the loader skips every bkit agent file | No bkit role can be picked natively; workflow skills read the role files by path | § Antigravity — installs as a workspace plugin |
| Antigravity CLI | An interactive chat loads only the first 24,000 bytes of a skill | A longer workflow skill opens with a line that tells the agent to read the whole file first | § Antigravity — installs as a workspace plugin |
| Cursor (Grok Build CLI) | Runs `.claude/agents/` and `.claude/settings.json` hooks through its Claude compatibility layer, loads no `.cursor/agents/`, ignores `ask` rows in `.cursor/cli.json`, and runs `.cursor/hooks.json` only with the user-level `cursor_hook_entries` | No bkit guard sees a `Shell` call | § Guardrails, § Cursor model catalog |
| Claude, Codex | CLI-first hosts launched from a `direnv`-active terminal | No `bkit claude` or `bkit codex` GUI launcher verb; Dock-launched desktop apps use the `launchd` tip | § macOS GUI-isolation |
| Codex, OpenCode, Antigravity | No cloud session-start issue-injection hook (`LINEAR_ISSUE_ID` / `GITHUB_ISSUE_ID`); OpenCode has no `SessionStart` event | No `bkit-preflight.sh` tracker guard (all three deliver the rules-read advisory via `bkit-rules.*`; `bkit-cloud.yml` gates in `bkit_gate`) | `.bkit/cloud.md` § Session guard per tracker |
| OpenCode | No separate global permission-mode preset outside its permission rules (`permission` map / `permissions` array) | User-level alignment checks inspect permission `ask` rules only | § Guardrails |
| OpenCode (`ollama`) | Provider rejects any `variant:` effort field | Agent frontmatter and raised fix-loop pins omit `variant:` | § Frontmatter |
| Antigravity | No GitHub Actions runner CLI (cloud runs use Google Remote Agents only) | No `--auto=antigravity` value and no `bkit-cloud.yml` runner job | `.bkit/cloud.md` § Cloud-agent support matrix |
| Antigravity | Transcript-only conversations (no `.db` entry) store no parent link | Subagent conversations known only by `transcript.jsonl` are not rolled up under their parent chat | § Antigravity — installs as a workspace plugin |

---

## How to add a new host

1. Add a row to § Supported hosts above.
2. Document the deltas per concern (subagent invocation, frontmatter, hooks, permissions, runtime, etc.).
3. Implement the transforms in `.bkit/core/engine/render/hosts.ts`. Each delta = one transform rule.
4. Add the host's install module (`.bkit/core/engine/install/modules/`), its manifest entries (`.bkit/core/engine/install/manifest.ts`), the hooks and host config listed in § Supported hosts, and parity-test cases.
5. Regression test: a fresh-repo install. Verify the 5 phase commands and the 7 worktree utilities E2E.
6. Update the `AGENTS.md` routing table with the new host's command paths.
7. For a host with Serena, repeat the two-chat test in `.bkit/templates.md` § Serena and record the execution mode and result in § Serena worktree isolation. Verify scoped search even when switching is unavailable.

---

## Verify against current Cursor surface

The Cursor API and frontmatter churn. Confirm these before any change that depends on them:

- Cursor model IDs in § Cursor model catalog still exist, and are not superseded.
- Cursor `readonly: true` semantics: file writes only, or bash / terminal too.
- Cursor tool-name parity (`Bash` vs `terminal`, `Edit` vs `edit_file`, etc.).
- Cursor `Task` resolution: `/<name>` → `.cursor/agents/<name>.md` in Cursor IDE (mirrors Claude `Agent` `@<name>` → `.claude/agents/<name>.md`); Grok Build resolves `.claude/agents/<name>.md` instead (§ Cursor model catalog).
- Grok Build `cursor_hook_entries` default and the hook matchers it accepts (§ Guardrails).
- Agents Window and Cursor IDE terminal: whether a command past the call's limit is stopped, moved to the background or reported on exit (§ Long-running shell commands: undocumented today; Grok Build documents its own).
- `AGENTS.md` adoption: when all hosts read it natively, the redirects (`CLAUDE.md`, `.cursor/rules/bkit-rules.mdc`) can shrink.
