Verdict: CONCERNS
Spike: true

<!-- verdict:end -->

# Design Review

Lens: Buildability — prior art, stack feasibility, library fit, integration risk.

## Prior Art Search

Searched with text search inside this worktree (the Serena language server is bound to the main checkout and cannot read `.worktrees/`), `docs/capabilities.md` (its register has no compaction row, confirmed by `git grep -i compact` on the engine), and the web for host built-ins.

<!-- prettier-ignore -->
| Capability | What exists | Fit | Recommendation |
| --- | --- | --- | --- |
| One window with a default and validation | `BkitConfig` / `CONFIG_DEFAULTS` / `readBkitConfig` in `.bkit/core/engine/shared/settings.ts` (lines 112, 188, 346); `taskCaps` / `invalidTaskCaps` (lines 255, 289) feeding the advisory in `.bkit/core/engine/checks/before/repo.ts:70` and `index.ts:141`. Mature; every `bkit.*` key uses it. | Covers more than 80%. Gap: one range validator (100,000-1,000,000) and one advisory id. | EXTEND-EXISTING. Same shape as every other key. |
| Window in Claude `bkit-*` frontmatter | `renderClaudeAgentsCommands` (`.bkit/core/engine/install/modules/claude.ts:33`) and `ModuleContext` (`install/modules/index.ts:43`), built in two places: `commands/install/install.ts:475` and `commands/install/upgrade.ts:897`. `bkit check` is install in dry-run and counts would-writes (`commands/install/check.ts:30`), so a changed value shows as drift. | Covers more than 80%. Gap: thread the value through both context builders and insert one line. All 40 prompt sources carry `autoCompactWindow: 300000` as their last frontmatter key, so inserting it last keeps every `.claude/agents/bkit-*.md` byte-identical at the default. | EXTEND-EXISTING. |
| Window in the setup tip | `compaction-window` in `.bkit/core/engine/checks/tips/catalogue.ts` (lines 459-478); `resolve?: (cwd) => { ask; steps }` (line 82) with `cloudTipText(readBkitConfig(cwd).cloudAgents)` as the model (line 414); `claudeSettingsHas` / `codexTopLevelHas` in `checks/tips/detect.ts:648,656`. | Covers more than 80%. Gaps: `resolve` returns only `ask` and `steps`, while the `caution` text also states "300,000 tokens"; `fires` checks Claude and Codex only, so an Antigravity-only install never sees the Antigravity CLI line. | EXTEND-EXISTING. |
| Drift when the value changes | Check mode = install dry-run; `trackMirrorWrite` (`install/modules/core.ts:549`). | Full fit once the renderer reads the live value. | USE-AS-IS. |
| Naming the chat a step verb runs in | `hostChat` and `chatFingerprint` (`.bkit/core/engine/commands/workflow/run-facts.ts:343,360`); `recordChat` (`workflows.ts:241`), called only from `workflows start` (`workflows.ts:2747`). | Covers Claude Code and Antigravity 2.0. Its own comment says nothing confirms a chat variable on Codex, opencode or Cursor. | EXTEND-EXISTING. |
| Reading a live chat's size | `plannerCalls` (`run-facts.ts:419`) reads the whole file with `readTextFile` and parses each line inline. Live evidence: `.bkit/stats.jsonl` holds 24 `"host":"antigravity"` context blocks written by `workflows close` inside running conversations (peaks up to 510,757), so the orchestrator transcript is readable while the chat is live. Measured on the 300 largest local Antigravity transcripts (sizes only, no content read out): largest `PLANNER_RESPONSE` record 35,443 bytes; largest span between consecutive `PLANNER_RESPONSE` records 101,483 bytes; a 256 KiB tail read reached the last size record in all 300, a 64 KiB tail missed 3; every record had a numeric `input_tokens`. | The per-line logic must be pulled out into a function, and a positioned tail read added (`fs.openSync` / `fs.readSync`). | ADAPT. One parser, a 256 KiB budget is supported by the measurement. |
| Once-per-chat record | Status moment rows, `MARK_ROWS` (`run-facts.ts:367`), typed row shapes in `.bkit/core/engine/ledgers/status.ts`. | Covers "fired once". Gap: the design's "the next posted step comment carries the line" needs a second fact (line delivered or not) that no row holds today. | EXTEND-EXISTING. |
| Delivering the recommendation | `stepProgress` (`steps.ts:704`) runs inside `writeStepRow` (`steps.ts:902`); `steps finish` builds the comment (`steps.ts:2164`) and posts it (`steps.ts:2192`) before `writeStepRow` (`steps.ts:2203`); routine comments fold into the run's one progress comment (`tracker.ts:1683-1748`). `steps done` builds no comment; `steps gate` writes nothing. | Fits only if the check runs before the comment is built; see CRITICAL 2 and 3. | EXTEND-EXISTING. |
| Signal for a crossing with no recommendation | `antigravityContextBlock` / `agentContextBlock` (`run-facts.ts:476,523`), `ContextBlock` (`.bkit/core/engine/ledgers/telemetry.ts:639`). | One additive field. | EXTEND-EXISTING. |
| Per-host state table with a doc parity test | No compaction-state constant exists. Test prior art: `parseMarkdownTable` (`.bkit/core/engine/shared/text.ts:147`); heading-located `providers.md` section tests over core and mirror in `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts:100-121`; `.bkit/core/engine/audits/workflows/model-presets-parity.test.ts`. | The table is new; the test mechanics exist. The design's `NEW` reason ("nothing records, per host...") is accurate for the table. | BUILD-CUSTOM for the table, ADAPT the test pattern. |
| Automatic Cursor `/summarize` driver | `.bkit/core/.cursor/hooks/bkit-readguard.cjs` (handles `preCompact`, per-conversation temp log); shared part `.bkit/core/hooks/session-rules-advisory.js` (once-per-session state in a trusted per-user temp dir, in-process fallback, 24h GC, fail-open: `rulesReadAdviceOnce`, `rulesAdvisoryGc`); `BKIT_PART` splicing (`.bkit/core/engine/render/parts.ts`). | The once-per-conversation state the driver needs already exists as a shared part. The design's `NEW` reason is close-but-different (ReadGuard's kill switch and matcher). | ADAPT: a separate `stop` driver is fine, but it splices a generalised once-state part instead of new temp-state code. Reuse caveat under CRITICAL 1. |

Ecosystem: no host built-in covers the gap. Antigravity: a search found no App / IDE threshold setting, only user requests ([Google AI forum](https://discuss.ai.google.dev/t/two-critical-issues-for-power-users-system-prompt-bloat-premature-auto-compression/134805)). Cursor: no user-set threshold in official docs; forum posts describe a fixed server-side trigger ([Cursor forum](https://forum.cursor.com/t/auto-summarization-triggers-too-late-model-quality-degrades-long-before-the-context-limit-context-rot/166182)). Cursor's hooks page now 308-redirects from `cursor.com/docs/agent/hooks` to [docs.grok.com/build/agents-window/hooks.md](https://docs.grok.com/build/agents-window/hooks.md), which lists 21 events; `stop` input is `status` and `loop_count`, its output `followup_message` is described as "When provided and non-empty, Grok Build will automatically submit it as the next user message."; only `preCompact` input carries `context_tokens`; whether a slash command in `followup_message` runs as a command is not stated. A current-practice search found no single threshold convention to follow, so it decides nothing here; the hosts the design targets (Claude, Codex, the Antigravity CLI) all take an absolute token count, which matches the design's one integer.

## Stack Feasibility

Buildable in the approved stack: Node `>=24` (`package.json` `engines`, `.nvmrc` `24`), TypeScript compiled to `dist/`, plain CJS hook scripts, and status JSONL rows. No new runtime dependency, process or service.

Constraints the build must respect:

- **Engine paths are fail-open.** The advice check runs inside `steps finish` (115 lines across the five workflow sources name it); a throw there fails every step. It must catch every read error and return "no size".
- **Verb contracts.** `steps gate` documents `--progress-number` as "render this completed numbered position without writing a status row" and can read status from a ref (`--ref`); `steps finish` posts its comment before it appends and commits the step row, and `writeStepRow` rolls back by checking that its own row is the file's tail. The advice row and line must fit those orders (CRITICAL 2 and 3).
- **Import direction.** `workflows.ts:178` imports `writeStepRow` from `steps.ts`; putting the advice function "beside `recordChat` in `workflows.ts`" and calling it from `steps.ts` creates an import cycle. `run-facts.ts`, which `steps.ts` already imports (`steps.ts:50`), avoids it.
- **Render inputs.** Both `ModuleContext` builders (install and upgrade) must carry the window, or `bkit check` and `bkit upgrade` render different values.
- **Hooks never read `package.json`** (`.bkit/core/.bkit/providers.md` § Hooks: generated files make no runtime call into bkit). The conditional Cursor driver therefore bakes the window in at render, so a value change also makes the hook file drift, which `bkit check` already reports.
- **Host reach.** Only Claude Code and Antigravity 2.0 name the chat to a shell today (`hostChat`). Every other host stays a documented limitation unless the spike finds a chat id and a size source, which matches the design's defaults.

## Library / API Evaluation

No new npm dependency. Runtime dependencies stay `cross-spawn` only; the package licence stays MIT; bundle and install footprint change only by the new engine code and, if built, one small CJS hook file.

<!-- prettier-ignore -->
| Library / API | Maturity | Footprint | Types | Licence / terms | Note |
| --- | --- | --- | --- | --- | --- |
| Node `fs` positioned reads (`openSync`, `fstatSync`, `readSync`) and `crypto.createHash` | Stable core APIs | None | `@types/node` | Node (MIT) | Enough for the bounded tail read and the fingerprint. |
| `node:sqlite` `DatabaseSync` (only if the lookup moves opencode to "recommend once") | Node 24 docs: "Stability: 1.2 - Release candidate"; no flag since v22.13.0 / v23.4.0; `readOnly` constructor option exists ([Node 24 sqlite docs](https://nodejs.org/docs/latest-v24.x/api/sqlite.html)) | None | `@types/node` | Node (MIT) | Fits the `>=24` engine range; would read `~/.local/share/opencode/opencode.db` read-only. Not needed unless the spike finds an opencode chat id. |
| Claude Code subagent `autoCompactWindow` | Shipped since decision `668-subagent-autocompact-window-300k`; integer 100,000-1,000,000 | One frontmatter line | n/a | Host | Unchanged; only its source of truth moves. |
| Codex `model_auto_compact_token_limit` | Shipped as a tip (decision `549-compaction-threshold-is-a-tip-not-shipped`) | n/a | n/a | Host | Codex caps at 90% of the model window (`providers.md` § Context compaction). |
| Antigravity CLI `AGY_CLI_AUTO_COMPACT_OVERRIDE` | Documented in `providers.md` from #1132 (v1.5.15+); not re-verified in this review, and a web search found no public page for it | n/a | n/a | Host | Only read as "set or not" by the advice check. |
| Antigravity 2.0 `ANTIGRAVITY_CONVERSATION_ID`, `ANTIGRAVITY_APP_DATA_DIR`, `brain/<id>/.system_generated/logs/transcript.jsonl` | Undocumented vendor format; proven in use by 24 live close-time context blocks in `.bkit/stats.jsonl` | n/a | Untyped JSON | Host | Format risk is real; the design's fixture test, shared parser and close-time miss signal cover it. |
| Cursor hooks (`stop` + `followup_message`, `preCompact` with `context_tokens`) | Documented ([hooks page](https://docs.grok.com/build/agents-window/hooks.md), now served under the "Grok Build" name); forum reports say `followup_message` delivery varies by version and platform ([Windows report](https://forum.cursor.com/t/stop-hook-followup-message-not-captured-on-windows-execution-log-shows-despite-valid-json-on-stdout/155078), [background-task report](https://forum.cursor.com/t/stop-hook-followups-fail-to-land-after-waiting-for-background-tasks/161164.md)); third-party reports, not verified here | One CJS file plus one `hooks.json` entry | Untyped JSON stdin/stdout, like every bkit hook | Host | `stop` input carries no context size; only `preCompact` does, and it fires at Cursor's own threshold. |
| Cursor SDK `agent.summarize()` | Documented for SDK-managed local agents (issue comment of 9 December) | n/a | n/a | Host | Addresses SDK agents, not the open IDE chat; not a route for this design. |

## Integration Risk

Single npm package, not a monorepo (`docs/technology.md` § Not used); no workspace fit question.

<!-- prettier-ignore -->
| System touched | Blast radius | Risk |
| --- | --- | --- |
| `settings.ts`, `checks/before/` advisory | Every command that reads config | Low: additive key; invalid → default plus advisory. |
| `install/modules/index.ts`, `claude.ts`, `commands/install/install.ts`, `upgrade.ts` | Every `.claude/agents/bkit-*.md` in every consumer | Low if the line is inserted last: at `300000` the rendered files stay byte-identical, so upgrade writes nothing and `bkit check` stays green. A consumer who changes the value gets drift (and a red CI `bkit check`) until `bkit upgrade`, which is intended. |
| 40 `.bkit/core/prompts/bkit-*.md`, `render/hosts.ts` comments, `hosts.test.ts:1158-1191` | Source diff only | Low: Codex, opencode, Cursor and Antigravity renderers build frontmatter from named fields, so their mirrors do not change. |
| `checks/tips/catalogue.ts`, `detect.ts` | Setup tips in design, plan and build | Low. |
| `commands/workflow/steps.ts` (`steps finish`, and `done` / `gate` as designed) | Every numbered step of every run on every host | Medium: hot path. Cost per step is one status read (already done by `stepProgress`) plus one 256 KiB file read on Antigravity only. A throw or a mis-ordered write breaks step commits, the rollback in `writeStepRow` or the `steps gate` no-write contract (CRITICAL 2 and 3). |
| `run-facts.ts`, `ledgers/status.ts`, `.bkit/core/.bkit/jsonl.md`, `docs/data-schema.md`, harvest | Status log readers and `pnpm harvest` | Low: a new moment row in `MARK_ROWS`; it carries only numbers and a fingerprint. |
| `workflows.ts` close, `ledgers/telemetry.ts`, `bkit stats` | Close telemetry | Low: one optional field; older rows stay valid. |
| `.bkit/shared/.cursor/hooks.json` + new Cursor driver (conditional) | Every Cursor agent turn end in every consumer with Cursor | Medium if built: a new `stop` entry runs on each turn end; forum reports say `followup_message` delivery is flaky on some versions; a follow-up starts a new agent turn after the loop has ended, so a bug here can loop (bounded by `loop_limit`). |
| Docs: `providers.md`, `prompts.md`, `workflows.md`, `DETAILS.md`, and their `.bkit/*.md` mirrors; `dist/` rebuild | Agent-read docs | Low; same-change doc rule applies. |

Provider parity (`.agents/rules.md` § Repo Authoring): the engine path acts only where `hostChat` names the chat, so the other hosts must be verified as doing nothing, which the design already requires.

## PoC Approach

Run four throwaway probes in disposable chats and a scratch directory; ship none of them.

1. **Antigravity App 2.0.** From a disposable conversation, a scratch script reads the last 256 KiB of `$ANTIGRAVITY_APP_DATA_DIR/brain/$ANTIGRAVITY_CONVERSATION_ID/.system_generated/logs/transcript.jsonl` and prints the last `PLANNER_RESPONSE` `input_tokens + cache_read_tokens`. Confirm the number tracks the chat across two turns. Repeat the env check in the Antigravity CLI (`agy`) and the pre-2.0 IDE.
2. **Cursor.** Use a disposable chat with a scratch `stop` hook that logs its stdin keys and `transcript_path`, then returns `followup_message: "/summarize"` once. Record three things: whether the chat summarises or the model just receives the text; when `stop` fires during a multi-step task; whether the transcript file holds token counts. Also run `env` from the agent's shell to look for a chat id or transcript path.
3. **opencode.** Run `env` from the agent shell to find a session id. Check, read-only, whether `opencode.db` holds that session's token counts.
4. **Engine slice.** Render one prompt with the line inserted last, and diff it against today's `.claude/agents` file.

Record each host result in `providers.md` § Context compaction and on #690.

## Unknowns & Blockers

Settled by running code only (live host probes):

1. **Cursor trigger.** Does `followup_message: "/summarize"` from a `stop` hook run Cursor's summarise command, or does it reach the model as plain text? The hooks page says only that the text is submitted "as the next user message".
2. **Cursor timing.** Does `stop` fire only when the agent loop ends? If it does, a long single-loop workflow gets the summary only after it has stopped, not at the crossing. Success Criterion 3 branch A would then need rewording, or the branch drops to B or C.
3. **Cursor size source.** No hook input except `preCompact` carries a context size, and `.bkit/core/engine/commands/workflow/run-facts.ts:517` records that Cursor's local chats hold no token counts. Open: does the file at `transcript_path` hold them, and does the agent's shell expose a chat id or transcript path to a step verb?
4. **Antigravity CLI and pre-2.0 IDE.** Do they export `ANTIGRAVITY_CONVERSATION_ID` / `ANTIGRAVITY_APP_DATA_DIR` to shell commands and write the same `transcript.jsonl`?
5. **opencode.** Does the agent shell expose a session id, and does `opencode.db` hold that session's live token count?

Already settled by this review (no experiment needed):

- **Antigravity App 2.0 orchestrator readability.** 24 close-time context blocks in `.bkit/stats.jsonl` show that the transcript can be read from inside a live conversation.
- **Tail budget.** 256 KiB reached the last size record in all 300 of the largest local transcripts measured.

None of these blocks the planning of the engine path. Items 1-3 decide Success Criterion 3's branch; items 4-5 decide each host's row in the host table.

## Verdict Reasoning

`CONCERNS`. The design can be built in the current stack with no new dependency, and nearly every capability extends code that already exists:

- `settings.ts` holds the config key.
- The Claude renderer and `bkit check` drift cover the rendered window.
- The tip `resolve` hook covers the tip text.
- `hostChat` and `plannerCalls` cover naming the chat and reading its size.
- Status moment rows and the routine progress comment cover the record and the delivery.

The riskiest live assumption, that bkit can read an Antigravity App 2.0 orchestrator's size mid-conversation, is already supported by 24 live close-time rows and by a measured 256 KiB tail budget.

No `FAIL` condition holds. Three addressable caveats are listed under CRITICAL:

1. A reuse caveat on the Cursor driver's once-state.
2. `steps gate` would break its documented no-write contract.
3. The check's order inside `steps finish`, plus a carry-forward line that needs state the design says it does not need.

All three are design wording and placement fixes, not feasibility blockers.

Necessity check (step 8): every part serves a Success Criteria row (1, 2, 3 or 5), or is a safeguard, test or observability part (range validation, the `SESSION_ID` path check, the parity test, the close-time miss signal). No necessity caveat.

The PoC fits in 200 words, so no size caveat.

`Spike: true`, because Unknowns 1-5 (the Cursor trigger, its timing, its size source, and chat naming on the other Antigravity surfaces and on opencode) can be settled only by running live host probes, as the owner asked.

## CRITICAL

1. **Reuse caveat: the Cursor driver's once-per-conversation state.** The design marks the driver `NEW` because folding it into `bkit-readguard.cjs` would put it under ReadGuard's kill switch and matcher. That reason is close-but-different. The state the driver needs, "fired once for this conversation, in per-user temp", already exists as a shared part: `.bkit/core/hooks/session-rules-advisory.js` (trusted per-user temp dir, in-process fallback, 24h GC, fail-open; `rulesReadAdviceOnce`, `rulesAdvisoryGc`). It is spliced into hooks through `BKIT_PART` (`.bkit/core/engine/render/parts.ts`). Fix: keep a separate `stop` driver if the spike passes, but generalise that once-state part and splice it in; write no second temp-state implementation. Name the part in `Reuse & Prior Art`.
2. **`steps gate` must not write the advice row as designed.** Its own flag help says `--progress-number` will "render this completed numbered position without writing a status row" (`.bkit/core/engine/commands/workflow/steps.ts`, `gate` flags). It can also read status from a committed ref (`--ref`) instead of disk. The design's Flow 2 makes `gate` write a status row, which changes a verb contract (`.agents/rules.md` § Repo Authoring, **Contract changes**). Fix: drop `steps gate` from the trigger set. Its only `--progress-number` uses are 7 start-of-run or ship lines, and the next `steps finish` catches the same chat. If `gate` must stay, the design has to state and trace the contract change.
3. **The check's place inside the verbs, and the carry-forward line.** In `steps finish`, the comment is built (`steps.ts:2164`) and posted (`steps.ts:2192`) before `writeStepRow` appends and commits the step row (`steps.ts:2203`). `writeStepRow` rolls back by checking that its own row is still the file's tail (`steps.ts:926-940`). Flow 2 says "The verb writes its step row as today, then calls the advice check", which breaks in three ways:
   - The comment has already been posted, so the line misses it.
   - The advice row lands after the step's commit, leaving `status.jsonl` dirty.
   - "the next posted step comment in the run carries the line" needs a fact about whether the line has been delivered yet. No row holds that fact, and the design says no new state is needed.

   Fix, decided by Decision order step 5 (fewest moving parts): fire only in `steps finish`, before the comment is built and before `writeStepRow`. The step's own commit then carries the advice row, the step's own comment carries the line, and no carry-forward state exists. `steps done` appears on only 9 workflow lines and posts no comment. Reword Success Criterion 2 to match.

## OPTIONAL

- **Insert the frontmatter line last.** All 40 sources carry it as the last key today. Inserting it there keeps every rendered `.claude/agents/bkit-*.md` byte-identical at `300000`, so the change ships with no mirror churn for consumers.
- **Put the advice function in `run-facts.ts` (or a new module), not `workflows.ts`.** `workflows.ts:178` already imports `steps.ts`, so `steps.ts` importing `workflows.ts` would make an import cycle.
- **Tip completeness.** The `caution` text in `compaction-window` states "300,000 tokens", and `resolve` returns only `ask` and `steps`. Widen `resolve` or drop the number from `caution`, or Success Criterion 1 ("every place bkit states the window") is missed. `fires` checks only Claude and Codex, so an Antigravity-only install never shows the `AGY_CLI_AUTO_COMPACT_OVERRIDE` line. Add an Antigravity condition if that line should reach those consumers.
- **Host-table parity test.** Reuse `parseMarkdownTable` (`.bkit/core/engine/shared/text.ts:147`) and the heading-located core-plus-mirror pattern of `mcp-toolsets.test.ts:100-121`, rather than a new parser.
- **Register the new row type** in `.bkit/core/engine/ledgers/status.ts` beside the other typed rows, as well as in `MARK_ROWS`, `jsonl.md` and `data-schema.md`.
- **Fix the tail budget in the design: 256 KiB.** This review's measurement supports it (largest span 101,483 bytes across 300 transcripts).
- **Sharpen the Cursor spike.** The fetched hooks page already shows that `stop` input carries no context size. Point the spike at `transcript_path` contents, the agent-shell environment, whether `/summarize` runs as a command, and when `stop` fires within a long workflow (Unknowns 1-3).

## OUT OF SCOPE

- **Cursor documentation has moved.** `cursor.com/docs/agent/hooks`, `cursor.com/docs/hooks.md` and `prod.cursor.com/docs/agent/hooks` all answer 308 to `docs.grok.com/build/agents-window/hooks`, and that page names the product "Grok Build". The redirect is server-supplied and not verified beyond the fetch. `.bkit/core/.bkit/providers.md` cites `cursor.com/docs/...` pages, and its § Verify against current Cursor surface may need a recheck; this belongs on #690 or a new issue.
- **A Cursor hook event may not exist.** The shipped `.bkit/shared/.cursor/hooks.json` registers `sessionStop`, which is not among the 21 event names on the current hooks page (`sessionEnd` is). This is a possible separate defect, unrelated to compaction.
- **No embedded directives** were found in the fetched pages or the forum and search results.
