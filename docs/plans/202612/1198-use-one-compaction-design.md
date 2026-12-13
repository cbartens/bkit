<!-- bkit:anchor
baseSha: dbfd2a37588dc7ef941ecd398ca107f1a286ddee
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

# Design: Use one compaction threshold for Cursor, Antigravity and other hosts

## Related Issues

- #690 — Determine context window and compaction options by host (open) — https://github.com/cbartens/bkit/issues/690
- #1132 — Support and document Antigravity auto-compaction settings (open) — https://github.com/cbartens/bkit/issues/1132
- #549 — Reduce context rereads by orchestrators and subagents (closed) — https://github.com/cbartens/bkit/issues/549
- #947 — After compaction, agents skip re-reading the rules file (closed) — https://github.com/cbartens/bkit/issues/947

## Acceptance Scenario

Built from the input's accepted `Draft Acceptance Scenario` (Grill Q8). Each change to it has a `Decisions` row.

### Narrative

I set one number, `bkit.autoCompactWindow` in `package.json`, or leave the `300000` default, and run upgrade: every bkit subagent file and setup tip that states a compaction window now states my number, and hosts with their own automatic setting use it from there. When a bkit workflow runs in a chat whose host cannot compact at that size but whose size bkit can read (an Antigravity App or Antigravity CLI orchestrator chat without `AGY_CLI_AUTO_COMPACT_OVERRIDE`, or an opencode chat), the next finished step's progress line tells me once to run `/compact` and the workflow keeps going; the same note lands in the issue's progress comment and the status log, attended or not. Where bkit cannot read a chat's size (Cursor, whose local files hold no token count), nothing happens, and `.bkit/core/.bkit/providers.md` § Context compaction says so for that host.

### Success Criteria

1. Changing `bkit.autoCompactWindow` and running upgrade changes every place bkit states the window (Claude `bkit-*` subagent frontmatter, the `compaction-window` tip's ask, steps and caution text for Claude, Codex and the Antigravity CLI, and the docs that name the setting) to the new value. Before upgrade, `bkit check` reports the rendered files as drift. No literal `300000` copy remains in shipped sources: a test fails when a shipped `.bkit/core/prompts/*.md` source contains `autoCompactWindow`. The two hand-authored, repo-only `.claude/agents/utility-*.md` files are held equal to the configured value by a test.
2. On a host in the "recommend once" state, the first `bkit steps finish` that finds the chat at or above the window gives exactly one recommendation: one advice status row committed with that step, one sentence on the progress line, and one line in that step's progress comment. If that step posts no comment or its post fails, the line stays pending and the next `steps finish` whose comment is posted carries it. The run continues without a pause. Below the window bkit does nothing. `steps done` and `steps gate` never check. Attended and unattended runs behave the same.
3. In Cursor, bkit adds no automatic `/summarize` and gives no recommendation: the spike showed that no local file holds a Cursor chat's token count and that a `stop` hook's follow-up `/summarize` reaches the model as plain text (`design-spike.md` claims 3 and 4). Criterion 5's documented limitation applies (Grill Q2).
4. An explicit environment variable still wins over the `package.json` value (decision `549-compaction-threshold-is-a-tip-not-shipped`): with `AGY_CLI_AUTO_COMPACT_OVERRIDE` set, bkit gives no recommendation; Claude Code and Codex chats never get one; `CLAUDE_CODE_AUTO_COMPACT_WINDOW` still beats the rendered frontmatter.
5. `.bkit/core/.bkit/providers.md` § Context compaction states for each host which case applies (native setting, recommend once, documented limitation), the size source where one exists, and why; a test fails when that table and the engine's host table disagree, and the same test feeds the engine's lookup each host's observable inputs (`hostChat` platform and the override variable) and checks the state it returns.
6. `bkit workflows close` reports, per run, how many chats were advised, how many crossed the window with no advice, and how many had an unreadable size, and `bkit stats` prints the three counts together.

### Key Edge Cases

- A chat already past the window at its first check gets one recommendation, not one per step; ignoring it does not bring it back within the run.
- A chat that crosses the window in the middle of a long step (a build group's execute step) is caught only at the next `steps finish`. `bkit workflows close` compares each named chat's peak with the window and counts a crossing that got no recommendation, so the gap is visible in `bkit stats`.
- Parallel workers and runs: each check measures only the chat whose shell ran the step verb (`hostChat`). Antigravity subagents and swarm workers never run step verbs, so they get no recommendation (documented limitation).
- The size source is missing, unparseable, carries no token fields, or its last record is larger than the 256 KiB read budget → "unreadable": the step verb's result is unchanged and the run never fails, the engine writes one `[bkit-steps]` stderr line and one unreadable status row per chat per run with the reason (`missing`, `unparseable`, `no-tokens`, `oversize-record`), and close counts the chat as unreadable.
- The step that fires posts no comment, or its post fails → the advice row records the line as not delivered, and the next `steps finish` whose comment is posted carries it. If the run closes with the line still undelivered, close writes one `[bkit-workflows]` stderr line naming it.
- The rebase of the run's repo is paused (its git dir holds `rebase-merge` or `rebase-apply`) → the check writes no row and returns no line, so `git rebase --continue` finds no unstaged change in the tracked `status.jsonl`.
- An opencode reading is the last completed model call, one call behind the call in flight (`design-spike.md` claim 9).
- A host launched from a Claude Code shell inherits `CLAUDE_CODE_SESSION_ID`, so `hostChat` names it `claude-code` and the check skips it as native (`design-spike.md` § Design Impact). The limitation is documented in `providers.md`.
- An invalid `bkit.autoCompactWindow` (not an integer, outside 100,000-1,000,000) → the default `300000` is used and an advisory names the bad value, the key path and the default in force; install and runs never fail on it.
- Where the host's own automatic setting is active (Claude Code, Codex, Antigravity CLI with its override set), bkit adds no recommendation.

### Process Sketch

- WHEN the owner sets `bkit.autoCompactWindow` to `250000` and runs upgrade → THEN every `bkit-*` Claude agent and the tip show `250000`; before upgrade, `bkit check` reports drift.
- WHEN an Antigravity App orchestrator chat is at 312k tokens at `steps finish` → THEN one recommendation to run `/compact` on the progress line, one status row in that step's commit, and the same line in that step's progress comment; the workflow carries on.
- WHEN that run is unattended → THEN the same line lands in the issue progress comment, and the run carries on.
- WHEN a later `steps finish` finds the same chat still above the window → THEN nothing new.
- WHEN an opencode chat or an Antigravity CLI chat without the override is above the window at `steps finish` → THEN the same single recommendation.
- WHEN `AGY_CLI_AUTO_COMPACT_OVERRIDE` is set, or the chat is Claude Code or Codex → THEN nothing.
- WHEN the transcript is missing or unreadable → THEN no line on the progress line, one `[bkit-steps]` stderr line and one unreadable row for that chat, and close counts the chat as unreadable.
- WHEN a live Cursor chat crosses the window → THEN nothing, and `providers.md` documents the limitation.

## Out of Scope

- **A handover to a fresh worker or chat at the window.** Grill Q1 and Q3 settle that hosts without automatic compaction get no bridge beyond the one recommendation; decision `1198-keep-interactive-antigravity-chat` keeps the interactive chat.
- **Writing the threshold into `.claude/settings.json` or `.codex/config.toml`.** Decision `549-compaction-threshold-is-a-tip-not-shipped`: main-session compaction stays the consumer's choice, offered as a tip.
- **Recommendations inside Antigravity subagents and swarm workers.** Only a user can run `/compact`, a worker has none, Q1 rules out a bridge, and finding child conversations belongs to #1046 (decision `1122-antigravity-telemetry-orchestrator-comparable`). Recorded as a deferral.
- **Checking the size mid-step through host hooks.** v1 checks at `steps finish` only and measures the gap at close; hooks are added only if that measurement crosses the threshold in § Risks & Open Questions, mid-step detection. Recorded as a deferral.
- **Automatic Cursor `/summarize` and any Cursor recommendation.** The spike disproved both routes on the Cursor CLI (`design-spike.md` claims 3 and 4), and Grill Q2 settles that an unsupported route means bkit adds no trigger and documents the limitation. Finding a Cursor size source is blocked upstream. Recorded as a deferral.
- **Re-pointing `providers.md`'s Cursor doc links.** Cursor's hooks pages now redirect to `docs.grok.com/build/agents-window/hooks`; rechecking the cited pages belongs to #690. Recorded as a deferral.
- **The shipped Cursor `sessionStop` hook registration.** The current hooks page lists no `sessionStop` event (it lists `sessionEnd`); this is a possible defect unrelated to compaction. Recorded as a deferral.
- **A canary for upstream Antigravity transcript-format changes.** The live unreadable signal catches a change on the first affected run; an earlier canary needs a scheduled Antigravity host this repo does not have. Recorded as a deferral.
- **A pager, hosted dashboard or log drain for the new signals.** bkit runs none (`docs/observability.md` § Scope); the signals live in `status.jsonl`, stderr and `bkit stats`. Recorded as a deferral.
- **Automatic opencode summarize through its plugin SDK.** It departs from Grill Q3 ("no extra bridge beyond Q5") and makes the trade-off decision `549-compaction-threshold-is-a-tip-not-shipped` leaves to the consumer.
- **Cursor `model: <id>[context=N]` and the opencode per-model `limit.input` alias.** The owner kept both out on 2026-10-24 (#690): Cursor's shrinks the whole window, and opencode's is untested end to end.
- **`agy conversations compact` as a live-turn substitute.** It shrinks idle saved conversations on disk, not a live turn's context (issue Constraints).

## Reuse & Prior Art

<!-- prettier-ignore -->
| Capability | Prior art | Verdict | Why |
| --- | --- | --- | --- |
| One configurable window with a default and validation | `.bkit/core/engine/shared/settings.ts` `BkitConfig` / `CONFIG_DEFAULTS` / `readBkitConfig`, with the `taskCaps` + `invalidTaskCaps` validator pattern and its advisory in `.bkit/core/engine/checks/before/` | EXTEND | Same shape as every other `bkit.*` key; one reader, one home for the number. |
| The window in Claude `bkit-*` subagent frontmatter | `renderClaudeAgentsCommands` in `.bkit/core/engine/install/modules/claude.ts`, fed by `ModuleContext` (`.bkit/core/engine/install/modules/index.ts`) the way `issueTracker` reaches it; the context is built in both `commands/install/install.ts` and `commands/install/upgrade.ts` | EXTEND | The renderer inserts the line as the last frontmatter key, so the 40 `.bkit/core/prompts/bkit-*.md` sources lose their literal and the other four host renderers have nothing to drop. At `300000` all 40 rendered files stay byte-identical (`design-spike.md` claim 2). |
| The window in the setup tip | `compaction-window` in `.bkit/core/engine/checks/tips/catalogue.ts`; its `resolve` hook already builds text from config (`cloudTipText(readBkitConfig(cwd).cloudAgents)`); `claudeSettingsHas` / `codexTopLevelHas` in `checks/tips/detect.ts` | EXTEND | Tip text comes from the config; the tip stays a tip. `resolve` today returns only `ask` and `steps`, so it widens to `caution`, which also states the number. |
| Drift when the value changes without upgrade | `bkit check` mirror drift (`trackMirrorWrite` in `.bkit/core/engine/install/modules/core.ts`) | EXTEND | Rendering reads the live `package.json` value, so drift detection follows it with no new check. |
| Naming the chat a step verb runs in | `hostChat` and `chatFingerprint` in `.bkit/core/engine/commands/workflow/run-facts.ts`; `recordChat` in `.bkit/core/engine/commands/workflow/workflows.ts` | EXTEND | Already identifies Claude Code and Antigravity chats (App and CLI, `design-spike.md` claim 7) and fingerprints them for `session` rows. Gains one `opencode` branch on `OPENCODE_SESSION_ID`, checked against the same `SESSION_ID` pattern (claim 9). |
| Reading a live Antigravity chat's context size | `plannerCalls` in `run-facts.ts` (`PLANNER_RESPONSE`, `input_tokens + cache_read_tokens`), which reads the whole file and parses each line inline | ADAPT | The per-line logic moves into one function that `plannerCalls` and a new positioned 256 KiB tail read (`fs.openSync` / `fs.readSync`) share. The budget reached the last size record in all 300 of the largest local transcripts (`design-review-1.md` § Prior Art Search). |
| Reading a live opencode chat's context size | `scripts/harvest/bkit-harvest.mjs` already opens `~/.local/share/opencode/opencode.db` (`session_v2`, `session_message`) through `node:sqlite` | ADAPT | Same database and module, read-only through `DatabaseSync`. The reader takes the last `session_message` row that carries `tokens` and returns `input + cache.read`; `session_v2.tokens_*` are running totals and the legacy `session` / `message` tables are empty (`design-spike.md` claim 9). |
| Once-per-chat record and delivery state | `status.jsonl` rows, `MARK_ROWS` in `run-facts.ts`, typed rows in `.bkit/core/engine/ledgers/status.ts`, the `session` row written by `recordChat` | EXTEND | A new moment row type registered in `status.ts` and `MARK_ROWS`; the status log is the engine's own record of facts (decision `958-engine-facts-go-to-status-jsonl-md-is-prose-only`), and one row type holds "advised", "delivered" and "unreadable". |
| Writing the advice row inside the step's commit | `steps finish` already appends the `engine-action` row for `--post` after the post and before `writeStepRow`, so the step commit carries both (`steps.ts`, the `--post` block); `rebasePaused` in `.bkit/core/engine/ledgers/journal.ts` | USE-AS-IS | Same position for the advice row; `rebasePaused` is the existing guard against an unstaged `status.jsonl` during a paused rebase. |
| Delivering the recommendation | `progressLine` from `stepProgress` in `.bkit/core/engine/commands/workflow/steps.ts`, shown word for word; the `steps finish` comment built by `buildComment` and posted as `comment-post-step` | EXTEND | No workflow prose is added; the comment path already carries Q7's record. |
| Signal for a crossing that got no recommendation | `workflows close` Antigravity orchestrator context peak (decision `1122-antigravity-telemetry-orchestrator-comparable`) and its telemetry context block in `.bkit/core/engine/ledgers/telemetry.ts` | EXTEND | Close already reads each named Antigravity conversation; it keeps the peak per chat fingerprint and adds three counts. |
| Per-host compaction state table with a doc parity test | No compaction-state constant exists. Test prior art: `parseMarkdownTable` (`.bkit/core/engine/shared/text.ts`) and the heading-located core-plus-mirror `providers.md` section tests in `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` | NEW table, ADAPT test | Nothing records, per host, whether bkit relies on a native setting, recommends once, or documents a limitation; criterion 5 needs a check, not prose. The test reuses the existing table parser and section lookup. |

## Architecture

**Boundaries.** One number lives in `package.json` and is read only by `readBkitConfig`. Install and upgrade render it into files; the step verbs read it at run time. Hooks never read `package.json` (`.bkit/core/.bkit/providers.md` § Hooks: hook scripts are generated at install and do not call into bkit at run time).

1. **Setting.** `bkit.autoCompactWindow` joins `BkitConfig` / `CONFIG_DEFAULTS` in `.bkit/core/engine/shared/settings.ts` (default `300000`). A validator in the `invalidTaskCaps` pattern raises an `invalidAutoCompactWindow` advisory in the preflight checks; the parser falls back to the default. The advisory's action text carries the fix inline: the key path `package.json` → `bkit.autoCompactWindow`, the bad value, the accepted range and the default now in force (`.agents/rules.md` § Repo Authoring, **Advisories self-contained**). The range is Claude's accepted 100,000-1,000,000 (`providers.md` § Context compaction), so one integer is valid on every host.
2. **Render.** Both `ModuleContext` builders (`commands/install/install.ts` and `commands/install/upgrade.ts`) carry the window, so `bkit check` and `bkit upgrade` render the same value. `renderClaudeAgentsCommands` inserts `autoCompactWindow: <value>` as the last key of each `bkit-*` agent's frontmatter, which keeps all 40 rendered files byte-identical at `300000` (`design-spike.md` claim 2). The literal line leaves all 40 `.bkit/core/prompts/bkit-*.md` sources, and the four `autoCompactWindow dropped` comments in `.bkit/core/engine/render/hosts.ts` (lines 217, 313, 537, 690) go with it. Two tests keep `.agents/plugins/bkit/agents/*.md` free of the key (issue Constraint 2): one fails when a shipped prompt source contains `autoCompactWindow`, and the non-Claude "drops the key" assertions in `.bkit/core/engine/render/hosts.test.ts` stay. `bkit check` renders with the live value, so a changed value shows as drift until upgrade; when the drifting agent files differ only in that line, `bkit check` adds one summary line, `[bkit-check] bkit.autoCompactWindow changed to <value>: run bkit upgrade`.
3. **Tip.** `compaction-window` gains a `resolve` that builds `ask`, `steps` and `caution` from the configured value: Claude `"autoCompactWindow": <value>`, Codex `model_auto_compact_token_limit = <value>`, and, where Antigravity is installed, the CLI line `AGY_CLI_AUTO_COMPACT_OVERRIDE=<value>`. `fires` gains an Antigravity condition: Antigravity is an installed host and the shell running the check has no `AGY_CLI_AUTO_COMPACT_OVERRIDE`, so an Antigravity-only install sees the CLI line. The tip stays silenceable through `bkit.advisories.ignore`. Install still writes no host setting (decision `549-compaction-threshold-is-a-tip-not-shipped`).
4. **Host table (NEW).** A small constant in the advice module maps what the engine can observe to one of three states: `native`, `recommend-once`, `limitation`. The lookup key is the `hostChat` platform plus whether `AGY_CLI_AUTO_COMPACT_OVERRIDE` is set:

   <!-- prettier-ignore -->
   | `hostChat` platform | Override set | State |
   | --- | --- | --- |
   | `claude-code` | any | `native` |
   | `antigravity` | yes | `native` |
   | `antigravity` | no | `recommend-once` |
   | `opencode` | any | `recommend-once` |
   | none (Codex, Cursor, Antigravity subagents and swarm workers, any host that names no chat) | any | the check skips; the doc row says `native` for Codex (its own setting) and `limitation` for the rest |

   The App 2.0 orchestrator and the Antigravity CLI share the `antigravity` rows, because both export the same variables and transcript format (`design-spike.md` claims 1 and 7). The doc table in `providers.md` § Context compaction keeps one row per host surface (Claude Code, Codex, Antigravity App, Antigravity CLI, Antigravity IDE pre-2.0, Antigravity subagents and swarm workers, opencode, Cursor) and names, per row, the engine key it maps to. The parity test reads that table with `parseMarkdownTable` and the heading-located core-plus-mirror pattern of `mcp-toolsets.test.ts`, and fails when a row's state differs from the state the engine's lookup returns for that row's inputs.

5. **Size readers.** `run-facts.ts` gains one live reader per `recommend-once` platform; each returns either a number or an unreadable reason (`missing`, `unparseable`, `no-tokens`, `oversize-record`), and only a number or a reason leaves it.
   - **Antigravity.** A positioned 256 KiB tail read of `<ANTIGRAVITY_APP_DATA_DIR>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` returns the last `PLANNER_RESPONSE` `input_tokens + cache_read_tokens`. The data dir comes from the environment, because the CLI's is `~/.gemini/antigravity-cli` (`design-spike.md` claim 7). It shares one per-line function with `plannerCalls`. A record whose token fields are absent yields `no-tokens`, not `0`, so a renamed field is visible instead of reading as a small chat.
   - **opencode.** A read-only `node:sqlite` `DatabaseSync` open of `~/.local/share/opencode/opencode.db` returns `input + cache.read` from the last `session_message` row for the session that carries `tokens`.
   - The chat id is checked against the existing `SESSION_ID` pattern before any path or query is built.
6. **Advice check.** One function in a new module, `.bkit/core/engine/commands/workflow/compaction-advice.ts`, which imports from `run-facts.ts`; `steps.ts` calls it, and placing it in `workflows.ts` would make an import cycle, because `workflows.ts` imports `writeStepRow` from `steps.ts`. Only `steps finish` calls it; `steps done` posts no comment, and `steps gate` documents that `--progress-number` writes no status row, so neither checks. The order inside `steps finish`:
   1. Before the comment is built, the check returns nothing when `BKIT_COMPACTION_ADVICE=off`, when `rebasePaused` holds for the run's repo, when `hostChat` names no chat, or when the host table says `native` or `limitation`.
   2. It reads the size. An unreadable reason, the first time for this chat in this run, gives one `[bkit-steps]` stderr line, `[bkit-steps] compaction advice: size unreadable for <platform> chat <fingerprint> (<reason>)`, and one unreadable row.
   3. It fires when the size is at or above the window and the run holds no advised row for the chat fingerprint. It also carries a line still pending from an earlier advised row with `posted: false` and no later delivered row.
   4. The verb appends the sentence to the comment it builds, then posts as today.
   5. After the post outcome is known and before `writeStepRow`, in the same position as the `--post` `engine-action` row, the check appends its row: an advised row with `posted` set from the post outcome (`false` with no `--post` or a failed post), or a delivered row for a carried line whose post succeeded. The step commit carries it.
   6. After `writeStepRow` returns `progressLine`, the verb appends the sentence to it.

   The whole call is wrapped: any throw in a read, the row append or the comment edit is caught, logged as one `[bkit-steps]` stderr line, and the verb's result, exit code and commit are as they would be without the check. `BKIT_COMPACTION_ADVICE=off` is the kill switch, in the style of `BKIT_ENGINE_JOURNAL=off`; any other value, or unset, leaves it on.

7. **Close signal.** `workflows close` already reads each Antigravity conversation the run's `session` rows name; it keeps the peak per chat fingerprint instead of one maximum, and reads opencode sessions the same way through the opencode reader. For each named chat on a `recommend-once` platform, it counts the chat as advised (an advised row exists), unadvised (peak at or above the window with no advised row), or unreadable (an unreadable row exists, or close's own read finds the source unreadable). The three counts go on the run's telemetry context block. When an advised row is still `posted: false` with no later delivered row at close, close writes one `[bkit-workflows]` stderr line naming the step and the chat fingerprint. `bkit stats` prints advised, unadvised and unreadable together.

**Integration points.** `steps.ts` (`steps finish` only), the new `compaction-advice.ts`, `workflows.ts` (close), `run-facts.ts` (`hostChat`, readers, `MARK_ROWS`), `ledgers/status.ts`, `ledgers/journal.ts` (`rebasePaused`, read only), `settings.ts`, `install.ts` and `upgrade.ts` context builders, `claude.ts` render, `check.ts` summary line, `catalogue.ts` and `detect.ts`, `hosts.ts`, `telemetry.ts`, and the docs listed under § Components / Flows. Provider parity (`.agents/rules.md` § Repo Authoring): each host is verified as acting or as doing nothing, and the result is recorded in `providers.md`.

## Data Model

- **`package.json` → `bkit.autoCompactWindow`.** Integer, 100,000-1,000,000, default `300000`. Invalid → default plus the `invalidAutoCompactWindow` advisory. Documented beside the other `bkit.*` keys in `.bkit/core/.bkit/workflows.md`.
- **Rendered Claude frontmatter.** `autoCompactWindow: <integer>` on every `.claude/agents/bkit-*.md`, written by the renderer. Prompt sources carry no value.
- **New status row (moment row, in `MARK_ROWS`, typed in `.bkit/core/engine/ledgers/status.ts`).** Working name `compaction-advice`; the final type and field names follow the #1193 reference and are not settled here. Fields: `type`, `workflow`, `at`, `step` (the step whose `steps finish` wrote it), `platform` (as on `session` rows), `session` (the chat fingerprint `chatFingerprint` makes, so it joins to the run's `session` rows), `result` (`advised` | `delivered` | `unreadable`), `size` (integer tokens measured, on `advised`), `window` (integer in force, on `advised`), `posted` (boolean, on `advised`: whether that step's comment was posted with the line), `reason` (`missing` | `unparseable` | `no-tokens` | `oversize-record`, on `unreadable`). A `delivered` row closes a pending `advised` row for the same `session`. Numbers, enums and the fingerprint only, never transcript text (`docs/security.md` § Untrusted Content & Prompt Injection). Documented in `docs/data-schema.md` § Checkout records and `.bkit/core/.bkit/jsonl.md`.
- **Telemetry context block, additive optional fields.** Working names `windowCrossedAdvised`, `windowCrossedUnadvised` and `sizeUnreadable` (non-negative integers, counted per chat fingerprint): chats with an advised row; chats whose close-time peak reached the window with no advised row; chats with an unreadable row or an unreadable close-time read. `context.host` gains `opencode`. Older rows without them stay valid. Names per #1193 and `.bkit/core/.bkit/jsonl.md`.
- **Host table.** A code constant keyed by `hostChat` platform and the override flag (Architecture 4), mirrored by a per-surface table in `providers.md` § Context compaction with "bkit action", "engine key" and "size source" columns.
- **Kill switch.** `BKIT_COMPACTION_ADVICE=off` turns the check off; documented beside `BKIT_ENGINE_JOURNAL` in `docs/observability.md`.
- **No migration.** Nothing in bkit code matches an old shape by exact text: prompt sources are bkit-owned, mirrors re-render on upgrade, and a `package.json` without the key reads the default (`.agents/rules.md` § Repo Authoring, **bkit migrations**).

## Components / Flows

**Flow 1: the owner changes the number.**

1. The owner edits `bkit.autoCompactWindow` in `package.json`.
2. `bkit check` reports each `.claude/agents/bkit-*.md` as drift, because the render now produces a different frontmatter line, and prints one summary line naming the cause: `[bkit-check] bkit.autoCompactWindow changed to <value>: run bkit upgrade`.
3. `bkit upgrade` re-renders the agents; the `compaction-window` tip text and the doc wording follow the same value.
4. A bad value (`"300k"`, `50000`) leaves the default in force and raises the `invalidAutoCompactWindow` advisory with the key path, the value, the accepted range and the default in force.

**Flow 2: the once-per-chat recommendation at `steps finish`.** Architecture 6 holds the full order; in short:

1. The orchestrator runs `bkit steps finish`, as every numbered step already does. `steps done` and `steps gate` never check.
2. Before the comment is built, the check returns nothing for the kill switch, a paused rebase, no named chat, or a `native` or `limitation` host.
3. The check reads the chat's size. An unreadable source, the first time for this chat in this run → one `[bkit-steps]` stderr line and one unreadable row; no sentence.
4. Size below the window, or an advised row for this chat fingerprint already in the run → no new sentence. A line still pending from an earlier advised row with `posted: false` is carried instead.
5. Otherwise it returns one sentence that reads true both live and later in a tracker comment, for example: `Step 4: context was 312,480 tokens, over the 300,000-token window. If you are present, run /compact in this chat; the workflow carries on.`
6. The verb appends the sentence to the step comment it builds; with `--post` that comment reaches the tracker as routine progress.
7. Before `writeStepRow`, the check appends its row (advised with `posted`, or delivered for a carried line), so the step commit carries it.
8. The verb appends the sentence to `progressLine`, which the orchestrator shows word for word.
9. The workflow continues with its next step. Nothing waits for the owner (`.bkit/core/.bkit/workflows.md`: choose by the state of the work, never by whether the owner is live).

**Flow 3: the close-time check.**

1. `bkit workflows close` reads the peak of each Antigravity conversation and opencode session the run's `session` rows name, per chat fingerprint.
2. Each such chat on a `recommend-once` platform counts as advised, unadvised (peak at or above the window with no advised row) or unreadable; the three counts go on the run's context block, and `bkit stats` prints them together.
3. An advised row still `posted: false` with no later delivered row → one `[bkit-workflows]` stderr line naming the step and the chat fingerprint.

**Docs changed in the same change (`One home per fact`).**

- `.bkit/core/.bkit/providers.md` § Context compaction names `bkit.autoCompactWindow` and its default instead of `300000`, and gains the per-surface table with "bkit action", "engine key" and "size source" columns. It records the spike results: Antigravity App and CLI readable, opencode readable one call behind, Cursor not readable and no supported `/summarize` trigger, a nested host launched from a Claude Code shell named `claude-code`, and the Antigravity IDE (pre-2.0) as unverified. It states beside the setting that Codex never compacts later than 90% of the model window. Line 173 of the same file names the setting.
- `.bkit/core/.bkit/prompts.md` lines 33 and 95 describe a rendered value, not a literal, and their `hosts.test.ts` assertion changes from "carries `300000`" to "carries the configured value".
- `.bkit/core/.bkit/workflows.md` lists the new key; `docs/data-schema.md` and `.bkit/core/.bkit/jsonl.md` list the new status row and telemetry fields.
- `docs/observability.md` § Signals gains a row for the advice row and the three close counts; § Log Format gains the grep patterns for the `[bkit-steps]` unreadable and error lines, the `[bkit-workflows]` undelivered line and the `[bkit-check]` summary line; the `BKIT_COMPACTION_ADVICE=off` kill switch is documented beside `BKIT_ENGINE_JOURNAL=off`.
- `DETAILS.md` names the setting where it states the window. `CHANGELOG.md` and archived `docs/plans/**` stay as written.
- #690 receives the per-host lookup and spike results for its recheck list (Grill Q6).

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| The recommendation is detected and delivered by the engine at the step verbs | Hooks on every host (Ideate-1 B); hook measures and engine records (Ideate-3 A); a prompt line telling the agent to run a check (Ideate-2 C) | Step 2: Grill Q5 and Q7 and decision `1198-keep-interactive-antigravity-chat` tie the recommendation to the workflow run and its progress comment, which only the engine posts (`docs/architecture.md` § Tracker reporting boundary); hooks cannot call into bkit at run time (`providers.md` § Hooks), so any hook design still needs this engine path. A prompt line breaks goal **Checks over instructions** and **Engine over agents**. Whether to add hooks on top is left open (step 7, see Risks). |
| Only `steps finish` checks, before its comment is built; `steps done` and `steps gate` never check | All three verbs, with the check after the step row (draft) | Step 1: `steps gate` documents that `--progress-number` writes no status row, and changing that is a contract change; a check after `writeStepRow` misses the already-posted comment and leaves `status.jsonl` dirty after the step commit (`design-review-1.md` CRITICAL 2 and 3, `design-review-2.md` C1). Step 5: `steps done` posts no comment, and the next `steps finish` catches the same chat. |
| The advice row is appended after the post outcome is known and before `writeStepRow`, and is skipped while `rebasePaused` holds | Append after the step commit; append with a raw write at any time | Step 2: the `--post` `engine-action` row already takes this position, so the step commit carries both; `rebasePaused` already keeps engine rows out of a paused rebase (`docs/observability.md` § `[bkit-telemetry]`). Goal **Runs finish unattended**: an unstaged row would stop `git rebase --continue`. |
| The advice row records whether its line was posted, and a later posted step comment carries a pending line until a delivered row closes it | No delivery state, the line only in the firing step's comment (`design-review-1.md` CRITICAL 3) | The two reviews conflict; the stricter wording wins (`design-review-2.md` C1). Without it a step with no `--post` or a failed post loses Grill Q7's record while the row says "advised". The state lives in the same row type, so no temp state is added. |
| A size source that cannot be read yields a named reason, one `[bkit-steps]` stderr line and one unreadable row per chat per run, and close counts unreadable chats | Silent "no size" (draft) | `design-review-2.md` C2: the close-time signal shares the reader's parser, so a renamed field or moved path reads as "small" or "none" and nothing shows. A missing token field now yields `no-tokens`, not `0`. |
| Live stderr lines from the check use `[bkit-steps]`; the close line uses `[bkit-workflows]` | `[bkit-workflows]` for all lines (`design-review-2.md` C1 and C2, written when the check lived in `workflows.ts`) | Step 3: `docs/observability.md` § Log Format: workflow commands log as `[bkit-<noun>]` of the verb that runs; the check runs under `steps finish`. The reviews' substance (one bounded, documented stderr line) is kept. |
| The advice function lives in a new `compaction-advice.ts` that imports from `run-facts.ts` | Beside `recordChat` in `workflows.ts` (draft) | Step 1: `workflows.ts` imports `writeStepRow` from `steps.ts`, so `steps.ts` importing `workflows.ts` makes an import cycle (`design-review-1.md` § Stack Feasibility). |
| The whole advice call is wrapped and fails open; `BKIT_COMPACTION_ADVICE=off` turns it off | Wrap reads only; no kill switch | Step 2: the `BKIT_ENGINE_JOURNAL=off` precedent and `docs/observability.md`'s rule that observability never blocks business logic. The check runs in every numbered step of every run, so a bad release must be switchable off without another release. |
| The host table is keyed by `hostChat` platform plus the override flag; the doc table maps each surface to that key, and the parity test checks the engine lookup | Keyed by host surface (draft) | Step 1: `hostChat` returns a platform, not a surface, so a surface-keyed table cannot be looked up (`design-review-2.md` O3). The App and the CLI share the key because they export the same variables and transcript (`design-spike.md` claims 1 and 7). |
| Antigravity CLI chats without `AGY_CLI_AUTO_COMPACT_OVERRIDE` are `recommend-once`; with it they are `native` | CLI always `native` (draft) | Step 2: Grill Q5 (recommend once wherever the size is visible); the spike showed the CLI's size is readable and the override is visible in its shell (`design-spike.md` claim 7). |
| opencode is `recommend-once`, read through `node:sqlite` from `opencode.db` | `limitation` (draft default) | Step 2: Grill Q5 and the draft's own rule for the per-host lookup; the spike showed `OPENCODE_SESSION_ID` in the shell and growing per-call token counts in `session_message` (`design-spike.md` claim 9). `node:sqlite` needs no flag on the `>=24` engine range (`design-review-1.md` § Library / API Evaluation). Grill Q3 still rules out an automatic opencode summarize. |
| The frontmatter line is inserted as the last key | Any position | Step 3: measured byte-identical output for all 40 agents at `300000` (`design-spike.md` claim 2), so consumers see no mirror churn. |
| `bkit check` adds one summary line when the agent drift is only the window line | Forty drift lines with no cause | Step 5: one line tells the maintainer which edit caused the drift and the fix; no axis is worse (`design-review-2.md` O6). |
| The tip's `resolve` also builds `caution`; `fires` gains an Antigravity condition; the tip stays silenceable | `ask` and `steps` only; Claude and Codex conditions only | Criterion 1 ("every place bkit states the window") includes the `caution` text, and an Antigravity-only install would otherwise never see the CLI line (`design-review-1.md` OPTIONAL). Tips are silenceable through `bkit.advisories.ignore` (`catalogue.ts`). |
| The sentence names the step and reads true both live and in a later tracker comment | `when you can` wording (draft) | Step 5: an unattended run's comment has no reader in the moment, so the sentence must work as a record (`design-review-2.md` O10). |
| `bkit.autoCompactWindow` parsed once in `settings.ts`, validated to 100,000-1,000,000, invalid → default plus advisory | Hooks or tips reading `package.json` themselves; no validation | Step 2: the `taskCaps` / `invalidTaskCaps` pattern. Step 3: Claude accepts only 100,000-1,000,000 as a plain integer (`providers.md` § Context compaction), the strictest host, so one value is valid everywhere. A second reader would be a second home for the fact. |
| The renderer inserts the Claude frontmatter line; the literal leaves the ~40 prompt sources | Keep the literal and rewrite it at render | Step 5: no copy left to drift, and the four non-Claude renderers' "dropped" handling disappears; nothing beats it on any axis once built. |
| Tips stay tips; install writes no host setting; explicit env vars win | Write `.claude/settings.json` / `.codex/config.toml` keys from the setting | Step 2: decision `549-compaction-threshold-is-a-tip-not-shipped`, unchanged by anything newer. The issue's "drives native settings" is read as "drives the tips and subagent frontmatter". |
| The tip's text resolves from the configured value and names `AGY_CLI_AUTO_COMPACT_OVERRIDE=<value>` where Antigravity is installed | Leave Antigravity out of the tip | Step 2: the existing `resolve` hook pattern; step 3: the CLI accepts the override from `v1.5.15` (#1132, `providers.md` § Context compaction). Answers #1132's open question on the tip. |
| A per-host state table in code with a doc parity test | Prose in `providers.md` only (Ideate-2 A kept this, Ideate-1 had none) | Step 6, goal **Checks over instructions**: criterion 5 states the case per host, and only a failing test keeps doc and code together. |
| Antigravity subagents and swarm workers are a documented limitation | Hook advice in workers; record-only markers drained by the engine (Ideate-3 A); orchestrator scans child transcripts | Step 2: Grill Q1 (no bridge for unattended workers) and decision `1122-antigravity-telemetry-orchestrator-comparable` (child discovery belongs to #1046). Step 1, correctness: only a user can run `/compact`, so advice inside a worker reaches no one who can act. Departs from a literal reading of Q5 ("every host where the size is visible"); see Risks. |
| Cursor is a documented limitation: no automatic `/summarize`, no recommendation, no Cursor hook | A `stop`-hook driver returning `followup_message: "/summarize"`; a recommendation from hook token numbers | Evidence: the spike disproved both routes on the Cursor CLI. No local file holds a Cursor chat's token count, and the follow-up reached the model as plain `<user_query>` text with no `preCompact` (`design-spike.md` claims 3 and 4). Hook token numbers are per-loop sums, not a window reading, and `stop` fires only after a loop ends (claim 5). Step 2: Grill Q2 settles that an unsupported route means no trigger and a documented limitation, and Q5 that an unreadable size means nothing. The owner's 9 December choice of automatic Cursor `/summarize` was conditional on a supported route. |
| No automatic opencode summarize | Fire opencode's summarize call at the window (Ideate-3 C) | Step 1: it departs from Grill Q3, and a departure from an owner decision goes to the human; nothing in the brainstorms shows Q3 rests on a wrong premise, so the design follows it. |
| The check skips any shell with `AGY_CLI_AUTO_COMPACT_OVERRIDE` set, whatever its value, and every Claude Code or Codex chat | Compare the override value with the window | Step 2: decision `549-compaction-threshold-is-a-tip-not-shipped` (an explicit env var wins) and the draft edge case (no recommendation where a native setting is active). |
| Once per chat fingerprint per run, held by the status row | Re-arm when a later size reads below the window (Ideate-3 A); state in per-user temp | Step 2: Grill Q5 says once; the status log already scopes rows to the run, so no temp state is needed. Re-arming is left open (see Risks). |
| Every run records the advice row and the comment line, attended or not | Record only in unattended runs (draft criterion 2's wording) | Step 3: `.bkit/core/.bkit/workflows.md` says to choose by the state of the work, never by whether the owner is live, and the engine cannot tell. Changes draft criterion 2; Q7's unattended record is a subset of this, so it is not a departure. |
| A 256 KiB positioned tail read sharing one per-line function with `plannerCalls`; only a number or an unreadable reason leaves it | A second parser; a full-file read per step; a 64 KiB budget | Step 5: one parser for close and live use, and constant cost on 50 MB transcripts. Step 3: 256 KiB reached the last size record in all 300 of the largest local transcripts, 64 KiB missed 3 (`design-review-1.md` § Prior Art Search). `docs/security.md` § Untrusted Content: transcripts hold untrusted tool output. |
| Close counts, per chat fingerprint, advised, unadvised and unreadable chats | One boolean over the run's single peak (draft) | Premortem mitigation (Ideate-3): without it a broken size reader looks the same as "never crossed". `byAgent.orchestrator.peak` is one maximum over all the run's chats, so "no advice row for that chat" needs a per-chat peak (`design-review-2.md` O5). Step 6, goal **Fewer tokens**: a silent reader would let chats climb back to ~512k unnoticed. |
| `.claude/agents/utility-*.md` keep their literal, held equal to the configured value by a test | Render them; drop the line | Step 2: they are hand-authored, repo-only, outside the render path (decision `668-subagent-autocompact-window-300k`). A test meets criterion 1 without a new render path. Owner may prefer otherwise; see Risks. |
| The new status row and telemetry field take #1193's reference names | Names chosen here | Step 2: #1193 is the reference for hand-written status row names; the working names here are placeholders. |
| Draft criterion 1 gains "`bkit check` reports drift before upgrade" and the utility-agent exception | Criterion as drafted | The brainstorms show the change is enforced by drift (goal **Checks over instructions**) and that two repo-only files sit outside render. |
| Draft edge cases gain the mid-step crossing, the invalid value and the worker limitation | Edge cases as drafted | Ideate-1 and Ideate-3 show these shape the design: step-verb timing, config validation and Q1's worker rule. |
| Criterion 2 names `steps finish` and the pending-line rule; criterion 3 states Cursor's documented limitation; criterion 5 adds the engine-lookup check; criterion 6 adds the close counts | Criteria as in the first draft of this design | The reviews moved the check to `steps finish` with delivery state (`design-review-1.md` CRITICAL 3, `design-review-2.md` C1) and added the unreadable signal (C2); the spike settled Cursor on branch C (`design-spike.md` claims 3 and 4, Grill Q2). |
| Edge cases gain the unreadable reasons, the undelivered line, the paused rebase, opencode's one-call lag and the nested Claude Code shell | Edge cases as in the first draft of this design | `design-review-2.md` C1 and C2 and `design-spike.md` § Design Impact show each one changes what the engine does. |

## Approaches Considered

<!-- prettier-ignore -->
| Approach | Verdict | Why |
| --- | --- | --- |
| Ideate-1 A / Ideate-3 B: one rendered config key plus an engine check at step verbs, recorded in the status log and progress comment | KEPT | The only path that delivers Q7's progress comment; no tool call is held and nothing reaches the model until it fires. Carries Ideate-3 B's mitigations (shared parser, bounded read, per-host doc statement) and Ideate-3 A's close-time miss signal. |
| Ideate-2 A: per-host three-state table, shared `bkit compaction check` command called from host hooks | MERGED | The table and its doc parity test are kept. The hook-called command is rejected: hooks do not call into bkit at run time (`providers.md` § Hooks), and spawning the CLI on each tool call costs latency on every call. |
| Ideate-1 C: engine check plus hooks only where the engine cannot see the chat | REJECTED | Its one remaining use was a Cursor `/summarize` driver, which the spike disproved on the Cursor CLI (`design-spike.md` claims 3 and 4). opencode's size is reachable from the step verbs, so the engine path covers it with no hook. |
| Ideate-3 A: hooks measure the size on every tool call, the engine drains markers into rows | REJECTED | On Antigravity the only hook channel is deny-once (decision `antigravity-advisories-deny-once`), costing one extra full-context request per crossing; the parser would be duplicated in hook JavaScript; "once" would live in temp state and the ledger; three hook runtimes to keep in step. Its premortem mitigations are layered onto the kept approach where they apply, and mid-step detection is deferred until close data shows it is needed. |
| Ideate-1 B: a shared compaction-advice hook part in every host's hooks | REJECTED | Same costs as Ideate-3 A, plus advice inside workers that no one can act on (Q1). It still needs the engine path for Q7. |
| Ideate-2 C: workflow prompts tell the agent to run the check at phase boundaries | REJECTED | It depends on the model following a line (goal **Checks over instructions**); the step verbs already run at every boundary, so the engine does it with no prose. |
| Ideate-2 B: one number plus tips and docs only | MERGED | Its single-source part is the first half of the kept approach. On its own it fails Grill Q5 and Success Criterion 2. |
| Ideate-3 C: automatic summarize wherever a host call exists | REJECTED | For opencode it departs from Grill Q3 and makes the trade-off decision `549-compaction-threshold-is-a-tip-not-shipped` leaves to the consumer. Its Cursor part, the owner's 9 December choice, has no supported route: the spike showed a follow-up `/summarize` reaches the model as plain text (`design-spike.md` claim 4), so Grill Q2 applies. |

## Trade-offs Accepted

- **Engine check at `steps finish`.** Gain: one tested TypeScript path that writes the status row inside the step commit and the line into that step's progress comment, holds no tool call, and costs about one sentence of model input only when it fires. Sacrifice: a chat that crosses the window inside one long step, or across a `steps done`, is not told until the next `steps finish`, where a hook would catch it within the step; the close-time signal measures how often that happens.
- **Delivery state in the status log.** Gain: a line that missed its comment is carried to the next posted one, and close names one that never landed. Sacrifice: one more row value (`delivered`) and one field (`posted`) to document and test.
- **Cursor left as a documented limitation.** Gain: no hook driver, no per-turn `stop` cost, no follow-up loop risk. Sacrifice: Cursor chats run to Cursor's own threshold, against the owner's 9 December preference, because no supported route exists.
- **Rendered value instead of literals.** Gain: one number, enforced by `bkit check` drift. Sacrifice: a changed value takes effect only after `bkit upgrade`, and about 40 prompt sources plus their mirrors change in one diff.
- **Workers left as a limitation.** Gain: no deny-once turns and no child discovery. Sacrifice: subagent and swarm conversations can still climb toward ~512k; the forensics' costliest case (the `neon-high` coordinator camping at 350k-512k) is the orchestrator chat, which is covered.
- **Once per chat per run.** Gain: no temp state, no re-arm rule. Sacrifice: a chat the owner compacts that regrows past the window in the same run gets no second recommendation.
- **opencode read through `opencode.db`.** Gain: opencode chats get the same single recommendation. Sacrifice: a second reader on an undocumented vendor schema, and a reading one model call behind.

## Risks & Open Questions

- **Open (spike, unsettled): Does the Cursor IDE chat behave like the Cursor CLI?** The spike tested only the Cursor CLI, because the IDE chat needs a person at the Cursor window. On the CLI, no local file held the chat's size, and a follow-up `/summarize` from a `stop` hook reached the model as plain text. Even if the IDE ran that follow-up as a real command, a hook could act only after the agent loop that crossed the window ends, and the hook's token numbers are per-loop sums, not the chat's size (`design-spike.md` claims 5 and 6).
  - A) Ship Cursor as a documented limitation, and add the IDE probe to #690's recheck list — no code and no hook; Cursor IDE chats run to Cursor's own threshold.
  - B) Run the IDE probe before the build, and add an after-the-loop driver if the IDE runs the follow-up as a command and some hook input carries the chat's true size — meets the owner's 9 December wish in the IDE only, at the cost of a new hook. The driver would splice the shared once-state part `.bkit/core/hooks/session-rules-advisory.js` through `BKIT_PART` instead of new temp-state code, write its state before returning the follow-up and send nothing when that write fails, log one stderr line when it fires, carry a named and documented kill switch, and record Cursor's own follow-up limit.
  - Recommended: A, because Grill Q2 already settles what bkit does when no supported route exists, and the spike found no hook input that carries the chat's size at the window, so B would still lack a trigger point.
  - Default if unanswered: A.
- **Open (spike, unsettled): Does the Antigravity IDE (pre-2.0) expose the chat and its size the way the App does?** The spike could not open an IDE conversation without the GUI, and the App's and the IDE's conversations share one data folder, so the 25 matched conversations cannot tell them apart (`design-spike.md` claim 8). The engine keys on what the shell exports, so it recommends once if the IDE exports the conversation id and data folder, and does nothing otherwise; only the `providers.md` row is at stake.
  - A) Ship with the IDE row marked "unverified: acts like the App when its shell exports `ANTIGRAVITY_CONVERSATION_ID`", and add the GUI probe to #690's recheck list — no wait; one doc row may be wrong until checked.
  - B) Run the GUI probe (`spike/chat-probe.mjs` across two turns) before the build and record the measured row — a correct row from the start, but the build waits on a person at the IDE.
  - Recommended: A, because the engine behaves correctly either way and fails open, so the only risk is a doc row (`design-spike.md` § Unsettled: risk low).
  - Default if unanswered: A.
- **Owner to confirm: leaving Antigravity subagents and swarm workers out.** Grill Q5 says to recommend "on every host where the context size is visible". A worker's transcript is readable on disk, but bkit does not know the worker's conversation id (that discovery belongs to #1046), workers never run step verbs, and only a user can run `/compact`. The design treats workers as a documented limitation.
  - A) Documented limitation — no code; workers can still run long.
  - B) Record-only: a hook in each worker notes the crossing and the engine copies it into the status log and comment — the owner sees which workers ran long, but cannot act on a running worker, and it adds a hook path.
  - C) Discover child conversations from the orchestrator (#1046) and report their sizes at each step — the fullest picture, plan-sized work.
  - Recommended: A, because a recommendation no one can act on adds cost and no saving (Decision order step 1, correctness; Grill Q1).
  - Default if unanswered: A.
- **Open: Should bkit also check the size in the middle of a step?** The check sees a chat only at `steps finish`. A long step can carry the chat from below the window to ~512k before the next check.
  - A) `steps finish` only now; the close-time counts measure how often a crossing goes unadvised, and `bkit stats` flags the mid-step question for a decision when more than one in five crossing chats went unadvised across the last 20 runs on `recommend-once` hosts — fewest moving parts, may be late inside long steps.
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
  - B) Missing or different — the tip points at the mismatch and names both values; still a tip, so decision `549-compaction-threshold-is-a-tip-not-shipped` holds. It may nag a consumer who chose a different main-session value on purpose, who can silence it through `bkit.advisories.ignore`.
  - Recommended: B, by Decision order step 6, goal **One home per fact**: the owner's outcome is one number for every host.
  - Default if unanswered: B.
- **Owner to confirm: the two repo-only release agents.** `.claude/agents/utility-new-release.md` and `.claude/agents/utility-pre-release-check.md` are hand-authored and outside the render path.
  - A) Keep the literal and add a test that it equals the configured value — no new render path.
  - B) Drop the line — those agents run to the main window.
  - C) Bring them into the render path — no literal at all, but a new render path for repo-only files.
  - Recommended: A, by Decision order step 2 (decision `668-subagent-autocompact-window-300k` keeps them carrying the window).
  - Default if unanswered: A.
- **Risk: the Antigravity transcript and opencode database formats are undocumented.** A path, table or field change would otherwise make the reader silent, and chats would climb toward ~512k with no warning. Mitigation: the reader returns a named unreadable reason instead of `0` or nothing, which gives one `[bkit-steps]` stderr line per chat per run, an unreadable row and a close-time unreadable count in `bkit stats`. The fixture tests for both readers guard bkit's own edits to the parser; they do not detect an upstream format change, which the unreadable signal catches on the first affected run.
- **Risk: the value takes effect only after upgrade.** Mitigated by `bkit check` drift on the rendered frontmatter and its one-line cause.
- **Risk: one integer means different things per host.** Codex never compacts later than 90% of the model window, and any window above a model's size means the model's size. `providers.md` states this beside the setting.
- **Risk: a step verb on a very large transcript.** The tail read has a fixed 256 KiB budget, so cost stays constant; a final record larger than the budget gives the `oversize-record` reason, which the unreadable signal reports.
- **Risk: the check runs inside every `steps finish` of every run.** A throw or a mis-ordered write would break step commits or the rollback in `writeStepRow`. Mitigated by the wrapped, fail-open call, the stated order before `writeStepRow`, the `rebasePaused` skip, and the `BKIT_COMPACTION_ADVICE=off` kill switch.
- **Risk: opencode's compact command name is unverified.** The spike read opencode's size but did not confirm that `/compact` is the command an opencode user types (`design-spike.md` § Design Impact). The plan checks opencode's own docs or TUI before the sentence is fixed, and `providers.md` records the command per host.
- **Risk: `run-facts.ts` fails when imported on its own.** The spike's probe hit `ReferenceError: Cannot access 'EXIT_COMMIT' before initialization` when it loaded `run-facts.js` without `registry.js` first (`design-spike.md` § Method). Tests for the new module import it the way `steps.ts` does.
- **Risk: provider parity.** `.agents/rules.md` § Repo Authoring requires verifying each host; the hosts where nothing happens are verified as doing nothing and recorded as such, not assumed.
- **Assumption: the step verbs run in the orchestrator chat with the chat named in the shell.** On Antigravity, `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` are set in both the App and the CLI (`design-spike.md` claims 1 and 7); `recordChat` and close telemetry already rely on it (decision `1122-antigravity-telemetry-orchestrator-comparable`). On opencode, `OPENCODE_SESSION_ID` is set (claim 9).
- **Dependency: #1193 names.** The status row type and telemetry field names follow #1193 before build.
- No embedded directives were found in the untrusted `related-issues.md` content.

## Suggested Workstreams

### WS-1: Window setting and validation

#### Scope

- Add `bkit.autoCompactWindow` to `BkitConfig` / `CONFIG_DEFAULTS` in `.bkit/core/engine/shared/settings.ts` with default `300000`, parsed once by `readBkitConfig` (Architecture 1, Data Model).
- Add the validator in the `taskCaps` / `invalidTaskCaps` pattern: integer, 100,000-1,000,000; an invalid value falls back to the default.
- Add the `invalidAutoCompactWindow` advisory in `.bkit/core/engine/checks/before/` with its fix inline: the key path `package.json` → `bkit.autoCompactWindow`, the bad value, the accepted range and the default in force (Flow 1 step 4, Key Edge Case "invalid value", **Advisories self-contained**).
- Document the key beside the other `bkit.*` keys in `.bkit/core/.bkit/workflows.md`.
- Unit tests for parsing, the default, both range bounds, a non-integer value and the advisory text.

#### Requires

[]

#### Rationale

The single home for the number. Every other workstream reads the window through `readBkitConfig`, so it lands first and is testable on its own in `settings.ts` and the preflight checks.

### WS-2: Rendered window in Claude subagent frontmatter

#### Scope

- Carry the window in `ModuleContext` from both builders, `commands/install/install.ts` and `commands/install/upgrade.ts`, the way `issueTracker` reaches the renderers (Architecture 2).
- `renderClaudeAgentsCommands` in `.bkit/core/engine/install/modules/claude.ts` inserts `autoCompactWindow: <value>` as the last frontmatter key of every `bkit-*` agent, so all 40 rendered files stay byte-identical at `300000` (decision "last key").
- Remove the literal line from all 40 `.bkit/core/prompts/bkit-*.md` sources and the four `autoCompactWindow dropped` comments in `.bkit/core/engine/render/hosts.ts` (lines 217, 313, 537, 690).
- Tests: one fails when a shipped `.bkit/core/prompts/*.md` source contains `autoCompactWindow`; the non-Claude "drops the key" assertions in `hosts.test.ts` stay, so `.agents/plugins/bkit/agents/*.md` stays free of the key (issue Constraint 2); the Claude assertion changes from "carries `300000`" to "carries the configured value".
- `bkit check` drift on a changed value through the existing `trackMirrorWrite`, plus the one summary line `[bkit-check] bkit.autoCompactWindow changed to <value>: run bkit upgrade` in `check.ts` when the drifting agent files differ only in that line (Flow 1 step 2, decision "one summary line").
- `.claude/agents/utility-new-release.md` and `.claude/agents/utility-pre-release-check.md` keep their literal; a test holds it equal to the configured value (open question default A, decision `668-subagent-autocompact-window-300k`).
- Docs in the same change: `.bkit/core/.bkit/prompts.md` lines 33 and 95 describe a rendered value; `docs/observability.md` § Log Format gains the `[bkit-check]` summary line pattern.
- No migration (Data Model "No migration"); the installed mirrors re-render through `bkit upgrade` at the end of the session.

#### Requires

[WS-1]

#### Rationale

The render path, its drift check and the prompt-source sweep are one domain (install and render modules) and must change together: removing the literals without the renderer insert would drop the window from every Claude agent.

### WS-3: Compaction-window setup tip and setting docs

#### Scope

- `compaction-window` in `.bkit/core/engine/checks/tips/catalogue.ts` gains a `resolve` that builds `ask`, `steps` and `caution` from the configured value: Claude `"autoCompactWindow": <value>`, Codex `model_auto_compact_token_limit = <value>`, and `AGY_CLI_AUTO_COMPACT_OVERRIDE=<value>` where Antigravity is installed (Architecture 3; widen `resolve` to return `caution`).
- `fires` gains the Antigravity condition (Antigravity installed and no `AGY_CLI_AUTO_COMPACT_OVERRIDE` in the checking shell), using `.bkit/core/engine/checks/tips/detect.ts`.
- Open question "tip on mismatch", default B: `fires` also when the Claude or Codex setting differs from `bkit.autoCompactWindow`, naming both values; `claudeSettingsHas` / `codexTopLevelHas` in `detect.ts` gain a value read. The tip stays silenceable through `bkit.advisories.ignore`; install writes no host setting (decision `549-compaction-threshold-is-a-tip-not-shipped`).
- Docs that state the window name the setting: `.bkit/core/.bkit/providers.md` § Context compaction names `bkit.autoCompactWindow` and its default instead of `300000`, states that Codex never compacts later than 90% of the model window, and line 173 names the setting; `DETAILS.md` names the setting. `CHANGELOG.md` and archived `docs/plans/**` stay as written.
- Tests for the resolved text at a non-default value, the Antigravity condition and the mismatch condition.

#### Requires

[WS-1]

#### Rationale

The tip lives in its own module (`checks/tips/`) and is the consumer-facing route to native host settings. With WS-2 it completes Success Criterion 1 ("every place bkit states the window"), and it shares no code with the render path.

### WS-4: Chat naming and live size readers

#### Scope

- `hostChat` in `.bkit/core/engine/commands/workflow/run-facts.ts` gains an `opencode` branch on `OPENCODE_SESSION_ID`, checked against the existing `SESSION_ID` pattern (Reuse "Naming the chat").
- Split the per-line `PLANNER_RESPONSE` parse out of `plannerCalls` into one shared function (Reuse "Reading a live Antigravity chat's context size").
- Antigravity reader: a positioned 256 KiB tail read (`fs.openSync` / `fs.readSync`) of `<ANTIGRAVITY_APP_DATA_DIR>/brain/<conversationId>/.system_generated/logs/transcript.jsonl`, returning the last `input_tokens + cache_read_tokens`; the data dir comes from the environment, so App and CLI both work (Architecture 5).
- opencode reader: a read-only `node:sqlite` `DatabaseSync` open of `~/.local/share/opencode/opencode.db`, returning `input + cache.read` from the last `session_message` row that carries `tokens` (one call behind, Key Edge Case).
- Each reader returns a number or one unreadable reason (`missing`, `unparseable`, `no-tokens`, `oversize-record`); a missing token field yields `no-tokens`, never `0`. The chat id is checked against `SESSION_ID` before any path or query is built; only numbers leave the reader (`docs/security.md` § Untrusted Content & Prompt Injection).
- Fixture tests for both readers and each reason; tests import `run-facts.ts` the way `steps.ts` does (Risk "`run-facts.ts` fails when imported on its own").

#### Requires

[]

#### Rationale

The readers are pure data access in `run-facts.ts`, used by both the live check (WS-5) and close (WS-6). They need no window value and can be built and tested first, alongside WS-1.

### WS-5: Once-per-chat advice check at `steps finish`

#### Scope

- New module `.bkit/core/engine/commands/workflow/compaction-advice.ts` importing from `run-facts.ts`, called only from `steps finish` in `steps.ts` (Architecture 6, decision "new `compaction-advice.ts`").
- Host table constant keyed by `hostChat` platform plus whether `AGY_CLI_AUTO_COMPACT_OVERRIDE` is set → `native` | `recommend-once` | `limitation`, with an exported lookup the parity test in WS-7 calls (Architecture 4).
- The new moment status row (working name `compaction-advice`, fields per Data Model) registered in `.bkit/core/engine/ledgers/status.ts` and `MARK_ROWS`, with `result` `advised` | `delivered` | `unreadable`, `posted`, `size`, `window`, `reason`; final type and field names follow #1193 (Dependency).
- The full order inside `steps finish`: early returns (kill switch, `rebasePaused` from `ledgers/journal.ts`, no named chat, `native` or `limitation`); size read; the first-time unreadable `[bkit-steps]` stderr line and unreadable row; firing at or above the window once per chat fingerprint per run (open question "re-arm", default A); carrying a pending `posted: false` line until a delivered row; appending the sentence to the built comment; appending the row after the post outcome and before `writeStepRow`; appending the sentence to `progressLine` (Flow 2).
- The sentence names the step and reads true live and in a later tracker comment; confirm opencode's compact command from opencode's docs or TUI before fixing the sentence (Risk "opencode's compact command name is unverified").
- The whole call wrapped and fail-open with one `[bkit-steps]` stderr line on a throw; `BKIT_COMPACTION_ADVICE=off` kill switch. `steps done` and `steps gate` unchanged.
- Docs in the same change: `docs/data-schema.md` § Checkout records and `.bkit/core/.bkit/jsonl.md` list the new row; `docs/observability.md` § Signals gains the advice row, § Log Format the `[bkit-steps]` unreadable and error patterns, and the kill switch sits beside `BKIT_ENGINE_JOURNAL=off`.
- Tests: each early return, below and above the window, once per fingerprint, pending and delivered carry with no `--post` and a failed post, paused rebase writes nothing, a throw leaves the verb's result, exit code and commit unchanged, and the step commit carries the row.

#### Requires

[WS-1, WS-4]

#### Rationale

One module and one integration point in `steps finish`. The host table, the status row and the delivery state are read and written only by this check, so they change together; splitting them would leave a row type with no writer or a check with no record.

### WS-6: Close-time counts and stats

#### Scope

- `bkit workflows close` in `.bkit/core/engine/commands/workflow/workflows.ts` keeps the peak per chat fingerprint instead of one maximum, and reads opencode sessions named by `session` rows through the WS-4 opencode reader (Architecture 7, Flow 3).
- For each named chat on a `recommend-once` platform, count advised, unadvised (peak at or above the window with no advised row) and unreadable (an unreadable row, or an unreadable close-time read).
- The three counts as additive optional fields on the telemetry context block in `.bkit/core/engine/ledgers/telemetry.ts` (working names `windowCrossedAdvised`, `windowCrossedUnadvised`, `sizeUnreadable`, final names per #1193); `context.host` gains `opencode`; older rows stay valid.
- One `[bkit-workflows]` stderr line when an advised row is still `posted: false` with no later delivered row at close.
- `bkit stats` prints the three counts together, and flags the mid-step question for a decision when more than one in five crossing chats went unadvised across the last 20 runs on `recommend-once` hosts (open question "mid-step", default A).
- Docs in the same change: `docs/data-schema.md` and `.bkit/core/.bkit/jsonl.md` list the telemetry fields; `docs/observability.md` § Signals gains the three close counts and § Log Format the `[bkit-workflows]` undelivered pattern.
- Tests for each count, the per-fingerprint peak, the undelivered line and the stats flag threshold.

#### Requires

[WS-4, WS-5]

#### Rationale

The close path and `bkit stats` are a separate verb and ledger from `steps finish`. They read the rows WS-5 writes and the readers from WS-4, and they are the measurement that settles the deferred mid-step and reader-breakage risks.

### WS-7: Per-host compaction table, parity test and host verification

#### Scope

- `.bkit/core/.bkit/providers.md` § Context compaction gains the per-surface table (Claude Code, Codex, Antigravity App, Antigravity CLI, Antigravity IDE pre-2.0, Antigravity subagents and swarm workers, opencode, Cursor) with "bkit action", "engine key" and "size source" columns, plus the compact command per host (Architecture 4, Docs list).
- The table records the spike results: Antigravity App and CLI readable, opencode readable one call behind, Cursor not readable with no supported `/summarize` trigger, a nested host launched from a Claude Code shell named `claude-code`, the Antigravity IDE (pre-2.0) row marked unverified (open question default A), Cursor as a documented limitation including the IDE (open question default A), and Antigravity subagents and swarm workers as a documented limitation (open question default A).
- The parity test: reads the table with `parseMarkdownTable` and the heading-located core-plus-mirror pattern of `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts`, feeds the WS-5 lookup each row's inputs (`hostChat` platform and override flag) and fails on a mismatch (Success Criterion 5).
- Provider parity (`.agents/rules.md` § Repo Authoring): verify each host as acting or doing nothing, including the dogfood run on a fresh scratch consumer (**Verify before complete**), and record the result in `providers.md`.
- Post the per-host lookup, the spike results and the Cursor IDE and Antigravity IDE probes on #690 for its recheck list (Grill Q6).

#### Requires

[WS-3, WS-5]

#### Rationale

The doc table states per host what the engine does, so it can only be written and tested once the engine lookup exists (WS-5) and must edit the same `providers.md` section WS-3 already rewrote. Host verification is the last step before the change is called done.

## Suggested Plans

### P-1: One configurable compaction window

#### Deliverable

`bkit.autoCompactWindow` in `package.json` (default `300000`, validated with an advisory) drives every place bkit states the window: the rendered Claude `bkit-*` subagent frontmatter with `bkit check` drift and its one-line cause, the `compaction-window` tip's ask, steps and caution for Claude, Codex and the Antigravity CLI (firing on a missing or different setting), the utility-agent test, and the docs that name the setting. Rendered files stay byte-identical at the default.

#### Covers

[WS-1, WS-2, WS-3]

#### Requires

[]

### P-2: Once-per-chat compaction recommendation and close-time signal

#### Deliverable

On `recommend-once` hosts (Antigravity App and CLI without the override, opencode), `steps finish` gives one `/compact` recommendation per chat per run on the progress line, in the step's progress comment and as a status row in the step commit, with delivery carry, unreadable reporting, a fail-open wrapper and the `BKIT_COMPACTION_ADVICE=off` kill switch. `bkit workflows close` counts advised, unadvised and unreadable chats and `bkit stats` prints them. `providers.md` § Context compaction states each host's case, held to the engine by a parity test, with each host verified.

#### Covers

[WS-4, WS-5, WS-6, WS-7]

#### Requires

[P-1]
