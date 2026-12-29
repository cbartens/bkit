# Design: Use one compaction threshold for Cursor, Antigravity and other hosts

## Related Issues

- #690 — Determine context window and compaction options by host (open) — https://github.com/cbartens/bkit/issues/690
- #1132 — Support and document Antigravity auto-compaction settings (open) — https://github.com/cbartens/bkit/issues/1132
- #549 — Reduce context rereads by orchestrators and subagents (closed) — https://github.com/cbartens/bkit/issues/549
- #947 — After compaction, agents skip re-reading the rules file (closed) — https://github.com/cbartens/bkit/issues/947

## Acceptance Scenario

Built from the input's accepted `Draft Acceptance Scenario` (Grill Q8). Each change to it has a `Decisions` row.

### Narrative

I set one number, `bkit.autoCompactWindow` in `package.json`, or leave the `300000` default, and run upgrade: every bkit subagent file and setup tip that states a compaction window now states my number, and hosts with their own automatic setting use it from there. When a bkit workflow runs in a chat whose host cannot compact at that size but whose size bkit can read (the Antigravity App orchestrator chat), the next step's progress line tells me once to run `/compact` and the workflow keeps going; an unattended run puts the same note in the issue's progress comment and the status log. Where bkit cannot read a chat's size, nothing happens, and `.bkit/core/.bkit/providers.md` § Context compaction says so for that host.

### Success Criteria

1. Changing `bkit.autoCompactWindow` and running upgrade changes every place bkit states the window (Claude `bkit-*` subagent frontmatter, the `compaction-window` tip for Claude, Codex and the Antigravity CLI, and the docs that name the setting) to the new value. Before upgrade, `bkit check` reports the rendered files as drift. No literal `300000` copy remains in shipped sources; the two hand-authored, repo-only `.claude/agents/utility-*.md` files are held equal to the configured value by a test.
2. On a host in the "recommend once" state, the first step verb (`bkit steps done|finish|gate`) that finds the chat at or above the window gives exactly one recommendation: one status row, one sentence on the progress line, and one line in the next posted progress comment. The run continues without a pause. Below the window bkit does nothing. Attended and unattended runs behave the same.
3. In Cursor, the spike result picks the branch: if a supported caller can read the live chat's size and trigger `/summarize` in it, crossing the window summarizes the chat automatically, once; if bkit can only read the size, criterion 2 applies; if neither, criterion 5's documented limitation applies.
4. An explicit environment variable still wins over the `package.json` value (decision `549-compaction-threshold-is-a-tip-not-shipped`): with `AGY_CLI_AUTO_COMPACT_OVERRIDE` set, bkit gives no recommendation; Claude Code and Codex chats never get one; `CLAUDE_CODE_AUTO_COMPACT_WINDOW` still beats the rendered frontmatter.
5. `.bkit/core/.bkit/providers.md` § Context compaction states for each host which case applies (native setting, recommend once, documented limitation), the size source where one exists, and why; a test fails when that table and the engine's host table disagree.

### Key Edge Cases

- A chat already past the window at its first check gets one recommendation, not one per step; ignoring it does not bring it back within the run.
- A chat that crosses the window in the middle of a long step (a build group's execute step) is caught only at the next step verb. `bkit workflows close` compares the chat's peak with the window and records a crossing that got no recommendation, so the gap is visible in `bkit stats`.
- Parallel workers and runs: each check measures only the chat whose shell ran the step verb (`hostChat`). Antigravity subagents and swarm workers never run step verbs, so they get no recommendation (documented limitation).
- The size source is missing, unreadable, changes format, or its last record is larger than the read budget → "no size": the step verb passes exactly as before and never fails the run; the close-time comparison shows the miss.
- An invalid `bkit.autoCompactWindow` (not an integer, outside 100,000-1,000,000) → the default `300000` is used and an advisory names the bad value; install and runs never fail on it.
- Where the host's own automatic setting is active (Claude Code, Codex, Antigravity CLI with its override set), bkit adds no recommendation.

### Process Sketch

- WHEN the owner sets `bkit.autoCompactWindow` to `250000` and runs upgrade → THEN every `bkit-*` Claude agent and the tip show `250000`; before upgrade, `bkit check` reports drift.
- WHEN an Antigravity App orchestrator chat is at 312k tokens at a step verb → THEN one recommendation to run `/compact` on the progress line and one status row, and the workflow carries on.
- WHEN that run is unattended → THEN the same line also lands in the issue progress comment, and the run carries on.
- WHEN a later step verb finds the same chat still above the window → THEN nothing new.
- WHEN `AGY_CLI_AUTO_COMPACT_OVERRIDE` is set, or the chat is Claude Code or Codex → THEN nothing.
- WHEN the transcript is missing or unreadable → THEN nothing at the step, and close records the unadvised crossing if the peak passed the window.
- WHEN a live Cursor or opencode chat crosses the window → THEN the spike or lookup result decides: automatic summary, one recommendation, or nothing (documented); the default is nothing.

## Out of Scope

- **A handover to a fresh worker or chat at the window.** Grill Q1 and Q3 settle that hosts without automatic compaction get no bridge beyond the one recommendation; decision `1198-keep-interactive-antigravity-chat` keeps the interactive chat.
- **Writing the threshold into `.claude/settings.json` or `.codex/config.toml`.** Decision `549-compaction-threshold-is-a-tip-not-shipped`: main-session compaction stays the consumer's choice, offered as a tip.
- **Recommendations inside Antigravity subagents and swarm workers.** Only a user can run `/compact`, a worker has none, Q1 rules out a bridge, and finding child conversations belongs to #1046 (decision `1122-antigravity-telemetry-orchestrator-comparable`). Recorded as a deferral.
- **Checking the size mid-step through host hooks.** v1 checks at step verbs only and measures the gap at close; hooks are added only if that measurement shows late recommendations cost real tokens (§ Risks & Open Questions, mid-step detection). Recorded as a deferral.
- **Automatic opencode summarize through its plugin SDK.** It departs from Grill Q3 ("no extra bridge beyond Q5") and makes the trade-off decision `549-compaction-threshold-is-a-tip-not-shipped` leaves to the consumer.
- **Cursor `model: <id>[context=N]` and the opencode per-model `limit.input` alias.** The owner kept both out on 2026-10-24 (#690): Cursor's shrinks the whole window, and opencode's is untested end to end.
- **`agy conversations compact` as a live-turn substitute.** It shrinks idle saved conversations on disk, not a live turn's context (issue Constraints).

## Reuse & Prior Art

<!-- prettier-ignore -->
| Capability | Prior art | Verdict | Why |
| --- | --- | --- | --- |
| One configurable window with a default and validation | `.bkit/core/engine/shared/settings.ts` `BkitConfig` / `CONFIG_DEFAULTS` / `readBkitConfig`, with the `taskCaps` + `invalidTaskCaps` validator pattern and its advisory in `.bkit/core/engine/checks/before/` | EXTEND | Same shape as every other `bkit.*` key; one reader, one home for the number. |
| The window in Claude `bkit-*` subagent frontmatter | `renderClaudeAgentsCommands` in `.bkit/core/engine/install/modules/claude.ts`, fed by `ModuleContext` (`.bkit/core/engine/install/modules/index.ts`) the way `issueTracker` reaches it | EXTEND | The renderer inserts the line, so the ~40 `.bkit/core/prompts/bkit-*.md` sources lose their literal and the other four host renderers have nothing to drop. |
| The window in the setup tip | `compaction-window` in `.bkit/core/engine/checks/tips/catalogue.ts`; its `resolve` hook already builds text from config (`cloudTipText(readBkitConfig(cwd).cloudAgents)`) | EXTEND | Tip text comes from the config; the tip stays a tip. |
| Drift when the value changes without upgrade | `bkit check` mirror drift (`trackMirrorWrite` in `.bkit/core/engine/install/modules/core.ts`) | EXTEND | Rendering reads the live `package.json` value, so drift detection follows it with no new check. |
| Naming the chat a step verb runs in | `hostChat` and `chatFingerprint` in `.bkit/core/engine/commands/workflow/run-facts.ts`; `recordChat` in `.bkit/core/engine/commands/workflow/workflows.ts` | EXTEND | Already identifies Claude Code and Antigravity 2.0 chats and fingerprints them for `session` rows. |
| Reading a live chat's context size | `plannerCalls` in `run-facts.ts` (`PLANNER_RESPONSE`, `input_tokens + cache_read_tokens`) | EXTEND | A bounded tail read on the same line parser; one parser for close telemetry and the live check. |
| Once-per-chat record | `status.jsonl` rows, `MARK_ROWS` in `run-facts.ts`, the `session` row written by `recordChat` | EXTEND | A new moment row type; the status log is the engine's own record of facts (decision `958-engine-facts-go-to-status-jsonl-md-is-prose-only`). |
| Delivering the recommendation | `progressLine` from `stepProgress` in `.bkit/core/engine/commands/workflow/steps.ts`, shown word for word; the `steps finish` comment built by `buildComment` and posted as `comment-post-step` | EXTEND | No workflow prose is added; the comment path already carries Q7's record. |
| Signal for a crossing that got no recommendation | `workflows close` Antigravity orchestrator context peak (decision `1122-antigravity-telemetry-orchestrator-comparable`) and its telemetry context block in `.bkit/core/engine/ledgers/telemetry.ts` | EXTEND | Close already measures the peak; one additive field compares it with the window. |
| Per-host compaction state table with a doc parity test | None. Searched `.bkit/core/engine/render/hosts.ts`, `.bkit/core/engine/` for `compaction` (only the unrelated ledger `compact`), and the `providers.md` tests | NEW | Nothing records, per host, whether bkit relies on a native setting, recommends once, or documents a limitation; criterion 5 needs a check, not prose. |
| Automatic Cursor `/summarize` at the window (built only if the spike passes) | Cursor hooks in `.bkit/core/.cursor/hooks/` and `.bkit/shared/.cursor/hooks.json`; `bkit-readguard.cjs` holds per-conversation state in per-user temp and handles `preCompact` | NEW | A separate driver registered on Cursor's `stop` event in the existing `hooks.json`; folding it into ReadGuard would put it under ReadGuard's kill switch and matcher. |

## Architecture

**Boundaries.** One number lives in `package.json` and is read only by `readBkitConfig`. Install and upgrade render it into files; the step verbs read it at run time. Hooks never read `package.json` (`.bkit/core/.bkit/providers.md` § Hooks: hook scripts are generated at install and do not call into bkit at run time).

1. **Setting.** `bkit.autoCompactWindow` joins `BkitConfig` / `CONFIG_DEFAULTS` in `.bkit/core/engine/shared/settings.ts` (default `300000`). A validator in the `invalidTaskCaps` pattern raises an `invalidAutoCompactWindow` advisory in the preflight checks; the parser falls back to the default. The range is Claude's accepted 100,000-1,000,000 (`providers.md` § Context compaction), so one integer is valid on every host.
2. **Render.** `ModuleContext` carries the window. `renderClaudeAgentsCommands` inserts `autoCompactWindow: <value>` into each `bkit-*` agent's frontmatter. The literal line leaves all ~40 `.bkit/core/prompts/bkit-*.md` sources, and the four `autoCompactWindow dropped` comments in `.bkit/core/engine/render/hosts.ts` (lines 217, 313, 537, 690) go with it, so `.agents/plugins/bkit/agents/*.md` can never carry the key (issue Constraint 2). `bkit check` renders with the live value, so a changed value shows as drift until upgrade.
3. **Tip.** `compaction-window` gains a `resolve` that builds `ask` / `steps` from the configured value: Claude `"autoCompactWindow": <value>`, Codex `model_auto_compact_token_limit = <value>`, and, where Antigravity is installed, the CLI line `AGY_CLI_AUTO_COMPACT_OVERRIDE=<value>`. Install still writes no host setting (decision `549-compaction-threshold-is-a-tip-not-shipped`).
4. **Host table (NEW).** A small constant in the advice code maps each host surface to one of three states: `native`, `recommend-once`, `limitation`. Claude Code, Codex and the Antigravity CLI with its override are `native`; the Antigravity App 2.0 orchestrator chat is `recommend-once`; Antigravity subagents and swarm workers are `limitation`; Antigravity IDE (pre-2.0), Cursor and opencode start as `limitation` until the lookup or spike moves them. A test reads the `providers.md` § Context compaction table and fails when a host's state differs.
5. **Size reader.** `run-facts.ts` gains a live reader for a named chat: for Antigravity, a bounded tail read of `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` that returns the last `PLANNER_RESPONSE` `input_tokens + cache_read_tokens`. It shares the line parser with `plannerCalls`. Only a number leaves the reader. The conversation id is checked against the existing `SESSION_ID` pattern before any path is built.
6. **Advice check.** One function beside `recordChat` in `workflows.ts` runs on each step verb that returns a `progressLine` (`steps done`, `steps finish`, `steps gate` with `--progress-number`). It looks up `hostChat`, reads the host table, skips `native` and `limitation` hosts and any shell with `AGY_CLI_AUTO_COMPACT_OVERRIDE` set, reads the size, and fires only when the size is at or above the window and the run holds no advice row for that chat fingerprint. Firing writes the status row first, then returns one sentence that the verb appends to `progressLine` and to the step comment it builds; when the firing verb posts no comment, the next posted step comment in the run carries the line. Any read failure returns "no size", and the verb behaves exactly as before.
7. **Close signal.** `workflows close`, which already reads the Antigravity orchestrator transcript's peak, compares the peak with the window and records on the run's telemetry context block whether a crossing went without an advice row. `bkit stats` reports it.
8. **Cursor driver (conditional, NEW).** Built only if the spike proves both a live size source and a supported way to submit `/summarize` into the active IDE chat. Candidate route: a `stop` hook returning a follow-up message, registered in `.bkit/shared/.cursor/hooks.json`, with the window baked in at render, once-per-conversation state in per-user temp, and its own kill switch. If the spike proves only a size source reachable from the step verbs, Cursor moves to `recommend-once` in the host table instead and no driver is built.

**Integration points.** `steps.ts` (three verbs), `workflows.ts` (advice function, close), `run-facts.ts` (reader, `MARK_ROWS`), `settings.ts`, `claude.ts` render, `catalogue.ts`, `hosts.ts`, `telemetry.ts`, and the docs listed under § Components / Flows. Provider parity (`.agents/rules.md` § Repo Authoring): each host is verified as acting or as doing nothing, and the result is recorded in `providers.md`.

## Data Model

- **`package.json` → `bkit.autoCompactWindow`.** Integer, 100,000-1,000,000, default `300000`. Invalid → default plus the `invalidAutoCompactWindow` advisory. Documented beside the other `bkit.*` keys in `.bkit/core/.bkit/workflows.md`.
- **Rendered Claude frontmatter.** `autoCompactWindow: <integer>` on every `.claude/agents/bkit-*.md`, written by the renderer. Prompt sources carry no value.
- **New status row (moment row, in `MARK_ROWS`).** Working name `compaction-advice`; the final type and field names follow the #1193 reference and are not settled here. Fields: `type`, `workflow`, `at`, `platform` (as on `session` rows), `session` (the chat fingerprint `chatFingerprint` makes, so it joins to the run's `session` rows), `size` (integer tokens measured), `window` (integer in force). Numbers and the fingerprint only, never transcript text (`docs/security.md` § Untrusted Content & Prompt Injection). Documented in `docs/data-schema.md` § Checkout records and `.bkit/core/.bkit/jsonl.md`.
- **Telemetry context block, additive optional field.** Working name `windowCrossedUnadvised` (boolean): the close-time peak reached the window and the run holds no advice row for that chat. Older rows without it stay valid. Name per #1193 and `.bkit/core/.bkit/jsonl.md`.
- **Host table.** A code constant (host surface → `native` | `recommend-once` | `limitation`), mirrored by a "bkit action" column and a "size source" column in `providers.md` § Context compaction.
- **No migration.** Nothing in bkit code matches an old shape by exact text: prompt sources are bkit-owned, mirrors re-render on upgrade, and a `package.json` without the key reads the default (`.agents/rules.md` § Repo Authoring, **bkit migrations**).

## Components / Flows

**Flow 1: the owner changes the number.**

1. The owner edits `bkit.autoCompactWindow` in `package.json`.
2. `bkit check` reports each `.claude/agents/bkit-*.md` as drift, because the render now produces a different frontmatter line.
3. `bkit upgrade` re-renders the agents; the `compaction-window` tip text and the doc wording follow the same value.
4. A bad value (`"300k"`, `50000`) leaves the default in force and raises the `invalidAutoCompactWindow` advisory with the value and the accepted range.

**Flow 2: the once-per-chat recommendation at a step verb.**

1. The orchestrator runs `bkit steps done|finish|gate`, as every numbered step already does.
2. The verb writes its step row as today, then calls the advice check.
3. The check names the chat with `hostChat`. No chat, a `native` or `limitation` host, or `AGY_CLI_AUTO_COMPACT_OVERRIDE` set → return nothing.
4. The check tail-reads the chat's size. No size → return nothing.
5. Size below the window, or an advice row for this chat fingerprint already in the run → return nothing.
6. Otherwise it writes the advice row, then returns one sentence, for example: `Context is at 312,480 of the 300,000-token window: run /compact in this chat when you can. The workflow carries on.` (Cursor wording uses `/summarize`.)
7. The verb appends the sentence to `progressLine`, which the orchestrator shows word for word, and to the step comment it builds; with `--post` that comment reaches the tracker as routine progress. A verb that posts nothing leaves the line for the next posted step comment in the run.
8. The workflow continues with its next step. Nothing waits for the owner (`.bkit/core/.bkit/workflows.md`: choose by the state of the work, never by whether the owner is live).

**Flow 3: the close-time check.**

1. `bkit workflows close` reads the orchestrator transcript's peak, as it does today on Antigravity 2.0.
2. Peak at or above the window with no advice row for that chat → the run's context block records the unadvised crossing; `bkit stats` counts it.

**Flow 4: Cursor (only if the spike passes branch 1).** On each `stop` event the driver reads the conversation's size from the source the spike proved. At or above the window and not yet triggered for this conversation, it records the conversation in per-user temp and returns the follow-up that submits `/summarize`. Below the window it returns nothing.

**Docs changed in the same change (`One home per fact`).**

- `.bkit/core/.bkit/providers.md` § Context compaction names `bkit.autoCompactWindow` and its default instead of `300000`, and gains the "bkit action" and "size source" columns. Line 173 of the same file names the setting.
- `.bkit/core/.bkit/prompts.md` lines 33 and 95 describe a rendered value, not a literal, and their `hosts.test.ts` assertion changes from "carries `300000`" to "carries the configured value".
- `.bkit/core/.bkit/workflows.md` lists the new key; `docs/data-schema.md` and `.bkit/core/.bkit/jsonl.md` list the new status row and telemetry field.
- `DETAILS.md` names the setting where it states the window. `CHANGELOG.md` and archived `docs/plans/**` stay as written.
- #690 receives the per-host lookup and spike results for its recheck list (Grill Q6).

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| The recommendation is detected and delivered by the engine at the step verbs (`steps done`, `steps finish`, `steps gate`) | Hooks on every host (Ideate-1 B); hook measures and engine records (Ideate-3 A); a prompt line telling the agent to run a check (Ideate-2 C) | Step 2: Grill Q5 and Q7 and decision `1198-keep-interactive-antigravity-chat` tie the recommendation to the workflow run and its progress comment, which only the engine posts (`docs/architecture.md` § Tracker reporting boundary); hooks cannot call into bkit at run time (`providers.md` § Hooks), so any hook design still needs this engine path. A prompt line breaks goal **Checks over instructions** and **Engine over agents**. Whether to add hooks on top is left open (step 7, see Risks). |
| `bkit.autoCompactWindow` parsed once in `settings.ts`, validated to 100,000-1,000,000, invalid → default plus advisory | Hooks or tips reading `package.json` themselves; no validation | Step 2: the `taskCaps` / `invalidTaskCaps` pattern. Step 3: Claude accepts only 100,000-1,000,000 as a plain integer (`providers.md` § Context compaction), the strictest host, so one value is valid everywhere. A second reader would be a second home for the fact. |
| The renderer inserts the Claude frontmatter line; the literal leaves the ~40 prompt sources | Keep the literal and rewrite it at render | Step 5: no copy left to drift, and the four non-Claude renderers' "dropped" handling disappears; nothing beats it on any axis once built. |
| Tips stay tips; install writes no host setting; explicit env vars win | Write `.claude/settings.json` / `.codex/config.toml` keys from the setting | Step 2: decision `549-compaction-threshold-is-a-tip-not-shipped`, unchanged by anything newer. The issue's "drives native settings" is read as "drives the tips and subagent frontmatter". |
| The tip's text resolves from the configured value and names `AGY_CLI_AUTO_COMPACT_OVERRIDE=<value>` where Antigravity is installed | Leave Antigravity out of the tip | Step 2: the existing `resolve` hook pattern; step 3: the CLI accepts the override from `v1.5.15` (#1132, `providers.md` § Context compaction). Answers #1132's open question on the tip. |
| A per-host state table in code with a doc parity test | Prose in `providers.md` only (Ideate-2 A kept this, Ideate-1 had none) | Step 6, goal **Checks over instructions**: criterion 5 states the case per host, and only a failing test keeps doc and code together. |
| Antigravity subagents and swarm workers are a documented limitation | Hook advice in workers; record-only markers drained by the engine (Ideate-3 A); orchestrator scans child transcripts | Step 2: Grill Q1 (no bridge for unattended workers) and decision `1122-antigravity-telemetry-orchestrator-comparable` (child discovery belongs to #1046). Step 1, correctness: only a user can run `/compact`, so advice inside a worker reaches no one who can act. Departs from a literal reading of Q5 ("every host where the size is visible"); see Risks. |
| Cursor's branch and the per-host size sources are settled by spike or lookup; the default is a documented limitation | Ship a guessed Cursor trigger; decide from docs now | Step 2: Grill Q2 and the Open items; owner decision of 9 December 2026 includes automatic Cursor `/summarize` when supported. Step 1: the candidate `stop`-hook route is unverified, and the design must not claim it. |
| No automatic opencode summarize | Fire opencode's summarize call at the window (Ideate-3 C) | Step 1: it departs from Grill Q3, and a departure from an owner decision goes to the human; nothing in the brainstorms shows Q3 rests on a wrong premise, so the design follows it. |
| The check skips any shell with `AGY_CLI_AUTO_COMPACT_OVERRIDE` set, whatever its value, and every Claude Code or Codex chat | Compare the override value with the window | Step 2: decision `549-compaction-threshold-is-a-tip-not-shipped` (an explicit env var wins) and the draft edge case (no recommendation where a native setting is active). |
| Once per chat fingerprint per run, held by the status row | Re-arm when a later size reads below the window (Ideate-3 A); state in per-user temp | Step 2: Grill Q5 says once; the status log already scopes rows to the run, so no temp state is needed. Re-arming is left open (see Risks). |
| Every run records the advice row and the comment line, attended or not | Record only in unattended runs (draft criterion 2's wording) | Step 3: `.bkit/core/.bkit/workflows.md` says to choose by the state of the work, never by whether the owner is live, and the engine cannot tell. Changes draft criterion 2; Q7's unattended record is a subset of this, so it is not a departure. |
| A bounded tail read sharing `plannerCalls`'s line parser; only numbers leave it | A second parser; a full-file read per step | Step 5: one parser for close and live use, and constant cost on 50 MB transcripts. `docs/security.md` § Untrusted Content: transcripts hold untrusted tool output. |
| Close records a crossing that got no recommendation | Rely on the advice row alone | Premortem mitigation (Ideate-3): without it a broken size reader looks the same as "never crossed". Step 6, goal **Fewer tokens**: a silent reader would let chats climb back to ~512k unnoticed. |
| `.claude/agents/utility-*.md` keep their literal, held equal to the configured value by a test | Render them; drop the line | Step 2: they are hand-authored, repo-only, outside the render path (decision `668-subagent-autocompact-window-300k`). A test meets criterion 1 without a new render path. Owner may prefer otherwise; see Risks. |
| The new status row and telemetry field take #1193's reference names | Names chosen here | Step 2: #1193 is the reference for hand-written status row names; the working names here are placeholders. |
| Draft criterion 1 gains "`bkit check` reports drift before upgrade" and the utility-agent exception | Criterion as drafted | The brainstorms show the change is enforced by drift (goal **Checks over instructions**) and that two repo-only files sit outside render. |
| Draft edge cases gain the mid-step crossing, the invalid value and the worker limitation | Edge cases as drafted | Ideate-1 and Ideate-3 show these shape the design: step-verb timing, config validation and Q1's worker rule. |

## Approaches Considered

<!-- prettier-ignore -->
| Approach | Verdict | Why |
| --- | --- | --- |
| Ideate-1 A / Ideate-3 B: one rendered config key plus an engine check at step verbs, recorded in the status log and progress comment | KEPT | The only path that delivers Q7's progress comment; no tool call is held and nothing reaches the model until it fires. Carries Ideate-3 B's mitigations (shared parser, bounded read, per-host doc statement) and Ideate-3 A's close-time miss signal. |
| Ideate-2 A: per-host three-state table, shared `bkit compaction check` command called from host hooks | MERGED | The table and its doc parity test are kept. The hook-called command is rejected: hooks do not call into bkit at run time (`providers.md` § Hooks), and spawning the CLI on each tool call costs latency on every call. |
| Ideate-1 C: engine check plus hooks only where the engine cannot see the chat | MERGED | Kept only as the conditional Cursor driver for the owner's automatic `/summarize`, built if the spike passes. A recommend-only hook for Cursor or opencode is not built: if a size source is reachable from the step verbs, the engine path covers it. |
| Ideate-3 A: hooks measure the size on every tool call, the engine drains markers into rows | REJECTED | On Antigravity the only hook channel is deny-once (decision `antigravity-advisories-deny-once`), costing one extra full-context request per crossing; the parser would be duplicated in hook JavaScript; "once" would live in temp state and the ledger; three hook runtimes to keep in step. Its premortem mitigations are layered onto the kept approach where they apply, and mid-step detection is deferred until close data shows it is needed. |
| Ideate-1 B: a shared compaction-advice hook part in every host's hooks | REJECTED | Same costs as Ideate-3 A, plus advice inside workers that no one can act on (Q1). It still needs the engine path for Q7. |
| Ideate-2 C: workflow prompts tell the agent to run the check at phase boundaries | REJECTED | It depends on the model following a line (goal **Checks over instructions**); the step verbs already run at every boundary, so the engine does it with no prose. |
| Ideate-2 B: one number plus tips and docs only | MERGED | Its single-source part is the first half of the kept approach. On its own it fails Grill Q5 and Success Criterion 2. |
| Ideate-3 C: automatic summarize wherever a host call exists | REJECTED | For opencode it departs from Grill Q3 and makes the trade-off decision `549-compaction-threshold-is-a-tip-not-shipped` leaves to the consumer. Its Cursor part is the owner's own 9 December choice and lives in the conditional Cursor driver, with Ideate-3 C's guard: top-level chat only, never a child. |

## Trade-offs Accepted

- **Engine check at step verbs.** Gain: one tested TypeScript path that writes the status row and the progress comment, holds no tool call, and costs about one sentence of model input only when it fires. Sacrifice: a chat that crosses the window inside one long step is not told until the next step verb, where a hook would catch it within the step; the close-time signal measures how often that happens.
- **Rendered value instead of literals.** Gain: one number, enforced by `bkit check` drift. Sacrifice: a changed value takes effect only after `bkit upgrade`, and about 40 prompt sources plus their mirrors change in one diff.
- **Workers left as a limitation.** Gain: no deny-once turns and no child discovery. Sacrifice: subagent and swarm conversations can still climb toward ~512k; the forensics' costliest case (the `neon-high` coordinator camping at 350k-512k) is the orchestrator chat, which is covered.
- **Once per chat per run.** Gain: no temp state, no re-arm rule. Sacrifice: a chat the owner compacts that regrows past the window in the same run gets no second recommendation.
- **Spike-gated Cursor and opencode.** Gain: nothing unverified ships. Sacrifice: until the spike and lookup land, those hosts keep only the documented limitation.

## Risks & Open Questions

- **Open (Grill): Can bkit trigger Cursor's summary in a live chat?** Nobody has yet tested whether a supported caller can see a live Cursor IDE chat's size and submit `/summarize` into it; the 9 December check read docs and the installed CLI only. The design spike runs this against a disposable live conversation, testing a `stop` hook's follow-up message for the trigger and the hook payload or transcript for the size, and records the result in `providers.md` and #690.
  - A) Both proven → build the Cursor driver; crossing the window summarizes the chat once, automatically — meets the owner's 9 December choice, adds one hook driver to maintain.
  - B) Only the size is reachable from a step verb → Cursor moves to "recommend once" through the engine path — no new driver, but the owner types `/summarize`.
  - C) Neither → documented limitation — no code, Cursor chats run to Cursor's own threshold.
  - Recommended: whichever the spike proves, in the order A, B, C, because A is the owner's stated preference and C is the safe floor.
  - Default if unanswered: C.
- **Open (Grill): Which other hosts let bkit read the live size?** For the Antigravity IDE (pre-2.0), the Antigravity CLI, and opencode, nobody has checked whether the shell a step verb runs in names the chat and whether a local file holds its token count. A lookup (and a spike where docs are silent) decides each and records it in `providers.md` § Context compaction.
  - A) Chat named and size readable → add one `hostChat` branch and one size reader; the host becomes "recommend once" — small, contained code per host.
  - B) Either missing → documented limitation — no code; the host's chats run to its own threshold.
  - Recommended: A for each host where the lookup proves both, else B, because Grill Q5 asks for a recommendation wherever the size is visible.
  - Default if unanswered: B.
- **Owner to confirm: leaving Antigravity subagents and swarm workers out.** Grill Q5 says to recommend "on every host where the context size is visible". A worker's transcript is readable on disk, but bkit does not know the worker's conversation id (that discovery belongs to #1046), workers never run step verbs, and only a user can run `/compact`. The design treats workers as a documented limitation.
  - A) Documented limitation — no code; workers can still run long.
  - B) Record-only: a hook in each worker notes the crossing and the engine copies it into the status log and comment — the owner sees which workers ran long, but cannot act on a running worker, and it adds a hook path.
  - C) Discover child conversations from the orchestrator (#1046) and report their sizes at each step — the fullest picture, plan-sized work.
  - Recommended: A, because a recommendation no one can act on adds cost and no saving (Decision order step 1, correctness; Grill Q1).
  - Default if unanswered: A.
- **Open: Should bkit also check the size in the middle of a step?** The step-verb check sees a chat only between steps. A long step can carry the chat from below the window to ~512k before the next check.
  - A) Step verbs only now; the close-time signal measures how often a crossing goes unadvised, and hooks follow if it is frequent — fewest moving parts, may be late inside long steps.
  - B) Add an Antigravity hook check now — catches the crossing within the step, but each first crossing holds one tool call (one extra full-context request, about 300k tokens) and adds a second parser and temp state.
  - Recommended: A. No Decision order step decides (step 7): step 5 splits (B is faster, A is cheaper to run and maintain) and goal **Fewer tokens** needs the measurement to pick a side.
  - Default if unanswered: A.
- **Open: Should a compacted chat get a second recommendation in the same run?** If the owner compacts and the chat regrows past the window, the strict "once per chat per run" rule stays silent.
  - A) Once per chat per run — matches Grill Q5's "once"; needs no extra state.
  - B) Re-arm after a later measurement reads below the window — covers very long runs; needs the check to remember the last below-window reading, which is new state.
  - Recommended: A, by Decision order step 2 (Grill Q5).
  - Default if unanswered: A.
- **Open: Should the setup tip also fire when the consumer's own setting differs from `bkit.autoCompactWindow`?** Today the `compaction-window` tip fires only when the Claude or Codex setting is missing.
  - A) Missing only — no change; a consumer's settings can silently differ from the one number.
  - B) Missing or different — the tip points at the mismatch; still a tip, so decision `549-compaction-threshold-is-a-tip-not-shipped` holds, but it may nag a consumer who chose a different main-session value on purpose.
  - Recommended: B, by Decision order step 6, goal **One home per fact**: the owner's outcome is one number for every host.
  - Default if unanswered: B.
- **Owner to confirm: the two repo-only release agents.** `.claude/agents/utility-new-release.md` and `.claude/agents/utility-pre-release-check.md` are hand-authored and outside the render path.
  - A) Keep the literal and add a test that it equals the configured value — no new render path.
  - B) Drop the line — those agents run to the main window.
  - C) Bring them into the render path — no literal at all, but a new render path for repo-only files.
  - Recommended: A, by Decision order step 2 (decision `668-subagent-autocompact-window-300k` keeps them carrying the window).
  - Default if unanswered: A.
- **Risk: the Antigravity transcript format is undocumented.** A path or field change makes the reader silent; chats then climb toward ~512k with no warning. Mitigations: a fixture test for the reader, the shared parser so close telemetry breaks at the same time and shows in `bkit stats`, and the close-time unadvised-crossing signal.
- **Risk: the value takes effect only after upgrade.** Mitigated by `bkit check` drift on the rendered frontmatter.
- **Risk: one integer means different things per host.** Codex never compacts later than 90% of the model window, and any window above a model's size means the model's size. `providers.md` states this beside the setting.
- **Risk: a step verb on a very large transcript.** The tail read has a fixed byte budget, so cost stays constant; a final record larger than the budget gives "no size", which the close signal catches.
- **Risk: provider parity.** `.agents/rules.md` § Repo Authoring requires verifying each host; the hosts where nothing happens are verified as doing nothing and recorded as such, not assumed.
- **Assumption: the step verbs run in the orchestrator chat on Antigravity 2.0 with `ANTIGRAVITY_CONVERSATION_ID` set.** `recordChat` and close telemetry already rely on it (decision `1122-antigravity-telemetry-orchestrator-comparable`).
- **Dependency: #1193 names.** The status row type and telemetry field names follow #1193 before build.
- No embedded directives were found in the untrusted `related-issues.md` content.
