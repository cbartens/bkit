# Design Brainstorm & Ideas

Lens: Pragmatic — existing code, minimal new infrastructure, fastest to ship.

## Approach A — One config key rendered at install, plus a once-per-chat check in `bkit steps finish` ⭐ Recommended

`Decision order` step 2 decides it. The owner's Grill answers Q5 and Q7 and decision `1198-keep-interactive-antigravity-chat` tie the recommendation to the workflow run: recommend once, resume the workflow, and put it in the run's progress comment and status log. Goal `Fewer tokens` supports it: no model line is added until the check fires, and no tool call is held.

Summary: `bkit.autoCompactWindow` gets one parser and one default in `.bkit/core/engine/shared/settings.ts`. Install and upgrade render that value into every native setting and tip. `bkit steps finish` already runs at every numbered step and returns the `progressLine` the orchestrator shows word for word. It gains one cheap check: it reads the size of the current chat and, the first time the size reaches the window, writes one status row and appends one recommendation line.

- One number:
  - Add `autoCompactWindow` to `BkitConfig` / `CONFIG_DEFAULTS` (`300000`), parsed like `taskCaps`. An invalid value takes the default, and an `invalidAutoCompactWindow` advisory is raised in the same pattern as `invalidTaskCaps`. The valid range is Claude's integer range of 100,000-1,000,000, so every host accepts the value.
  - Pass the value to the renderers on `ModuleContext`, the same way `issueTracker` reaches them.
  - Claude: delete the literal `autoCompactWindow: 300000` line from the ~40 `.bkit/core/prompts/bkit-*.md` sources. The `renderClaudeAgentsCommands` transform in `.bkit/core/engine/install/modules/claude.ts` inserts `autoCompactWindow: <value>` into each agent's frontmatter. `applyCodexAgent`, `applyOpencodeAgent`, `applyT3` and `applyAntigravityPrompt` then have nothing to strip, so `.agents/plugins/bkit/agents/*.md` can never carry the key.
  - Tips: give the `compaction-window` tip in `.bkit/core/engine/checks/tips/catalogue.ts` a `resolve` function that builds its `ask` / `steps` text from the config. The `mcp-approval` tip already resolves its text this way through `resolve: codexApprovalTipText`. The tip gains an Antigravity CLI line, `AGY_CLI_AUTO_COMPACT_OVERRIDE=<value>`. Install still does not ship the settings itself, so decision `549-compaction-threshold-is-a-tip-not-shipped` stands and an explicit user env var still wins.
  - `bkit check` mirror drift already compares rendered output with the files on disk. A changed `package.json` value therefore shows as drift until upgrade runs, so a failing check, not a sentence, enforces Success Criterion 1.
  - `.bkit/core/.bkit/providers.md` § Context compaction names the key rather than repeating `300000` (`One home per fact`).
- Once-per-chat check, engine only:
  - Reuse `hostChat()` and `chatFingerprint()` in `.bkit/core/engine/commands/workflow/run-facts.ts` to identify the chat. Reuse the `plannerCalls()` parser there to get the chat's size, reading only the tail of `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` and taking the last `PLANNER_RESPONSE` `input_tokens + cache_read_tokens`.
  - When `size >= window`, no earlier advice row for that fingerprint exists in the run, and `AGY_CLI_AUTO_COMPACT_OVERRIDE` is unset, write one moment status row and add it to `MARK_ROWS`. Its type name must follow the #1193 naming, not be made up here. Then append one sentence to `progressLine`: run `/compact` (or `/summarize` in Cursor), and the workflow continues.
  - The routine `comment-post-step` report carries the same sentence, so an unattended run gets it in its issue progress comment. The engine never asks whether the owner is watching, in line with `.bkit/workflows.md`: choose by the state of the work, never by whether the owner is live.
  - A missing file, an unreadable line or an unknown schema returns "no size". The step then passes as before, and the check never fails a run.
- Per host:
  - Claude, Codex and Antigravity CLI with its override set: native setting only, no check.
  - Antigravity App / IDE orchestrator chat: recommend once.
  - Antigravity subagents and swarm workers: documented limitation. That follows Q1, and decision `1122-antigravity-telemetry-orchestrator-comparable` leaves finding child conversations to #1046.
  - Cursor and opencode: the result of the lookup or spike decides. `hostChat()` finds no variable naming the chat on either host, so the default is a documented limitation.
  - Cursor automatic `/summarize`: a spike against a disposable live chat. The candidate route is the existing `.cursor/hooks/` hooks, a `stop` hook returning a follow-up message plus a size field in the payload. Neither part is verified. Build it only if the spike proves both.

`Complexity`: LOW.
Extensibility: A host that later exposes a chat id and a size adds one branch to `hostChat()` and one size reader. A host that ships a native setting moves to the tip with one line.
Risk: Coarse timing. A chat can climb from under the window to ~512k inside one long step, such as a build group's execute step, because the check runs only when a numbered step completes. If that shows up, add the same check to another frequent engine call (`plans tick`, `status row`).
Maintenance: One parser, one render insert, one tip resolver and one size reader tied to Antigravity's transcript schema. The size reader is the part most likely to break, and its failure is silent and harmless.
Reuse vs new: Reuses `readBkitConfig`, `ModuleContext`, the Claude render transform, the tip `resolve` hook, `bkit check` drift, `hostChat`, `chatFingerprint`, `plannerCalls`, `progressLine` and `comment-post-step`. Net-new: the config field and its validation, the frontmatter insert, a tail-read wrapper around `plannerCalls`, one status row type and the once check.

## Approach B — Same config key, plus a shared compaction-advice hook part in every host's existing hooks

Summary: The one-number part is the same as in A. Detection moves into a new shared hook part, `.bkit/core/hooks/compact-advice.js`, included in the hooks bkit already installs per host:

- Antigravity `.agents/plugins/bkit/hooks/` PreToolUse
- Cursor `.cursor/hooks/` `preToolUse` / `stop`
- the opencode plugin `tool.execute.after`

Install bakes the window into the hook part as a `{{AUTO_COMPACT_WINDOW}}` token, the same way `{{DEFAULT_BRANCH}}` reaches `guardrails-tiers.js`. On each tool call the hook tail-reads that conversation's transcript, or the host's token event on opencode. The first time the size reaches the window, it delivers one advisory, with the once-only state kept per user in OS temp like `session-rules-advisory.js`. On Antigravity the only channel is `adviseOnce`: deny the call once, with the advisory as the reason.

`Complexity`: MEDIUM.
Extensibility: Covers every conversation, including chats outside a workflow and every Antigravity subagent or swarm worker, with no engine change. A host whose hook payload starts carrying a size field plugs straight in.
Risk:
- Each tool call reads part of a transcript file, adding latency to every call.
- On Antigravity each first crossing holds one tool call, costing one extra turn.
- In workers the advice reaches no one who can act: `/compact` is user-only in the App / IDE, and swarm workers have no user.
- A hook cannot post the tracker progress comment, so Q7 still needs A's engine path. B is in practice A plus hooks.
Maintenance: Three hook runtimes to keep in step (CommonJS hooks, the opencode 1.x and 2.x plugin APIs, the Antigravity deny shape). Tier-2 hook mirror text outside the `bkit:start/end` markers needs syncing by hand. Antigravity's transcript schema is now read inside hooks too.
Reuse vs new: Reuses the hook install path, `adviseOnce` / `adviseOnceDelivery`, the session-advisory state helpers and the install token substitution. Net-new: the hook part, three host adapters, the token, and per-call tail-reading.

## Approach C — Hybrid: engine check for the run chat (A) plus hooks only where the engine cannot see the chat

Summary: Run A as built. Add B's hook part only for hosts where `hostChat()` cannot name the chat but a hook payload carries the chat id and a size: Cursor, and opencode if the lookup confirms one. Antigravity stays engine-only, so no tool call is ever held there. If the Cursor spike proves the follow-up route, this hook also carries the automatic `/summarize`.

`Complexity`: MEDIUM.
Extensibility: Each host uses whichever channel can see its chat. A host gaining a chat environment variable moves from hook to engine.
Risk: Two detection paths can drift apart in wording, once-only state and failure handling. "Once" is then tracked in two places (the status ledger and OS temp), so one chat seen through both paths could be advised twice.
Maintenance: A's cost plus one hook adapter per covered host. The hook is worth having only if the Cursor / opencode spike finds a size source. Until then it is code with no user.
Reuse vs new: As A, plus the hook install path and the once-only state helpers. Net-new: one hook part and one adapter per covered host.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| Recommend Approach A | B (hooks everywhere); C (engine plus hooks for Cursor / opencode) | `Decision order` step 2: Q5, Q7 and `1198-keep-interactive-antigravity-chat` make it a run-level, recommend-once-then-continue behaviour, including the progress comment, which only the engine path delivers. Goal `Fewer tokens`: A adds nothing to the model until it fires and never holds a call. B is still A plus hooks. C's hook earns its place only if the Cursor / opencode spike finds a size source. |
| `bkit.autoCompactWindow` parsed once in `settings.ts`, carried on `ModuleContext`, rendered at install / upgrade | Keep the literal in the prompt sources and rewrite it at render; have hooks or tips read `package.json` themselves | Success Criterion 1 wants no separate `300000` copy. A second reader of `package.json` would be a second home for the fact (`One home per fact`). `bkit check` drift then enforces the change (`Checks over instructions`). |
| Insert the Claude frontmatter line at render instead of carrying it in ~40 prompt sources | Rewrite the literal at render | Removes the copies. The other four host renderers can no longer leak the key into `.agents/plugins/bkit/agents/*.md` (Constraint 2). The hand-authored `.claude/agents/utility-*.md` copies are repo-only and are not install-rendered: the design must either drop their line or note it as a known literal. |
| Tips stay tips and env vars still win | Ship `.claude/settings.json` / `.codex/config.toml` keys | Decision `549-compaction-threshold-is-a-tip-not-shipped` (step 2). Nothing newer overturns it. |
| The check runs in `bkit steps finish`, writes one status row per chat fingerprint, and appends to `progressLine` and the routine progress report | A new `bkit` command the workflow calls each step; telling the agent to check its size | Goals `Engine over agents` and `Fewer tokens`. `progressLine` is already shown word for word, so no workflow prose is added. The ledger row makes the check fire only once with no temp state. Its type name must follow #1193. |
| Antigravity subagents and swarm workers get no recommendation (documented limitation) | Find child conversations and advise from the orchestrator; hook advice inside workers (B) | Q1 says workers get no bridge. Decision `1122-antigravity-telemetry-orchestrator-comparable` leaves finding child conversations to #1046. `/compact` is user-only, so advice in a worker has no one to act on it. **Flag for the human:** Q5 says "every host where the size is visible", and worker transcripts are readable, so confirm that leaving workers out is intended. |
| Cursor automatic `/summarize` and the size source for Cursor / opencode are decided by spike or lookup; the default is a documented limitation | Ship a guessed Cursor trigger | The Grill's Open items. The candidate `stop` hook follow-up route is unverified, so the design must not claim it (Q2). |
| The size check skips when `AGY_CLI_AUTO_COMPACT_OVERRIDE` is set | Always check on Antigravity | Draft edge case: no recommendation where the host's own automatic setting is active. |
