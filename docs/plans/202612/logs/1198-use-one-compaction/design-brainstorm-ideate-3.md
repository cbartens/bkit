# Design Brainstorm & Ideas

Lens: Risk premortem — failure modes, scale, time, handover.

Inputs read: `design-input-1.md` (Grill decisions Q1-Q8 settled; Cursor capability and per-host size source open), `related-decisions.md` (rows `549-compaction-threshold-is-a-tip-not-shipped`, `668-subagent-autocompact-window-300k`, `668-context-cap-160k`, `1198-keep-interactive-antigravity-chat`, `1122-antigravity-telemetry-orchestrator-comparable`, `readguard-repeat-read-hook`, `947-post-compaction-reminder-across-supported-hooks`, `952-idle-time-from-chat-transcripts-at-close`), `.bkit/core/.bkit/providers.md` § Context compaction / § Hooks / § ReadGuard, `docs/architecture.md` § Package boundaries, `docs/security.md` § Trust boundaries / § Untrusted Content.

Repo facts the approaches rest on (cited once here):

- F1. The literal lives in 3 places with different owners: `autoCompactWindow: 300000` in the frontmatter of every `.bkit/core/prompts/bkit-*.md` source (rendered by the Claude renderer, dropped by `applyCodexAgent` / `applyOpencodeAgent` / `applyT3` / `applyAntigravityPrompt` in `.bkit/core/engine/render/hosts.ts:217,313,537,690`); the `compaction-window` tip strings in `.bkit/core/engine/checks/tips/catalogue.ts:460-476`; and the hand-authored `.claude/agents/utility-new-release.md` / `utility-pre-release-check.md` (bkit-repo only, outside render).
- F2. `CONFIG_DEFAULTS` + per-key validators (`taskCaps`, `invalidTaskCaps`) in `.bkit/core/engine/shared/settings.ts` are the existing pattern for a validated `package.json` `bkit.*` key with a default.
- F3. Hook scripts are plain JS with no runtime call into bkit; shared code is spliced at install via `// {{BKIT_PART <file>}}` (`providers.md` § Hooks, `.bkit/core/engine/render/parts.ts`). A hook cannot import `settings.ts` at run time.
- F4. The engine already reads live context size from Antigravity 2.0 transcripts: `plannerCalls` in `.bkit/core/engine/commands/workflow/run-facts.ts:419-432` (`PLANNER_RESPONSE`, `input_tokens + cache_read_tokens`, path `<ANTIGRAVITY_APP_DATA_DIR|~/.gemini/antigravity>/brain/<conversationId>/.system_generated/logs/transcript.jsonl`), and from Claude transcripts (`subagentCalls`). It does so only at `workflows close`.
- F5. Antigravity hooks reach the model only by deny-once (`adviseOnce` in `.bkit/core/hooks/antigravity-hook.js`); payload carries `conversationId`, and every `invoke_subagent` / `swarm` child has its own `conversationId` (`providers.md` § ReadGuard gaps). Antigravity has no compaction hook.
- F6. Cursor hooks expose `preCompact` and a `stop` hook with `loop_limit` (`providers.md` § Hooks, § ReadGuard); bkit's Cursor ReadGuard already runs on `preToolUse` with `conversation_id`.
- F7. `bkit steps done|finish|gate` (`.bkit/core/engine/commands/workflow/steps.ts`) is an engine call at every workflow step boundary, and the engine owns the status log and tracker progress comment (`docs/architecture.md` § Tracker reporting boundary).

## Approach A — Hook-measured, engine-recorded: fail silent per chat, never fail the run ⭐ Recommended

One validated `bkit.autoCompactWindow` in `settings.ts` is rendered at install into the Claude subagent frontmatter, the `compaction-window` tip text and a shared hook part; on hosts without a configurable automatic threshold whose live size is readable (Antigravity App 2.0, likely its subagents / swarm workers, opencode and Cursor if the spike passes), a pre-tool hook tail-reads the conversation's own size, advises once in chat on crossing, and leaves a per-conversation marker that the engine's next `bkit steps` call drains into one status row and one progress-comment line.

Decided by `Decision order` step 6, goal **Fewer tokens** (step 5 did not decide: B beats A on moving parts, A beats B on how soon the crossing is caught, so neither wins on every axis). Supported by step 2 (`readguard-repeat-read-hook` and `947-post-compaction-reminder-across-supported-hooks` already set the shape "one advisory hook part on every host, fail-open, per-conversation state") and step 3 (F3 forces the value to be rendered into the hook, F4 gives a proven size parser). Also serves **Build on the host**: hooks are each host's own feature, bkit adds on top only where the host has no threshold setting.

Shape:

- `settings.ts`: `autoCompactWindow` in `CONFIG_DEFAULTS` (`300000`), integer validator with Claude's accepted range 100,000-1,000,000 (`providers.md` § Context compaction), invalid → default plus an `invalid*` advisory like `invalidTaskCaps`.
- Render: prompt sources drop the literal; the Claude renderer injects `autoCompactWindow: <value>`; the four `dropped:` comments in `hosts.ts` go away because there is nothing to drop. Tip strings take the value. Antigravity CLI tip names `AGY_CLI_AUTO_COMPACT_OVERRIDE=<value>`.
- Hook part `.bkit/core/hooks/compact-advice.js` with the value baked in at render; spliced into the host hook that fires on the most tool calls (Antigravity and Cursor ReadGuard: `view_file|read_file|run_command`, `Read|Shell`; opencode ReadGuard plugin `execute.after`), own kill switch `BKIT_COMPACT_ADVICE=off`, independent of `BKIT_READGUARD`.
- Silent whenever a native threshold is in force for that process (`AGY_CLI_AUTO_COMPACT_OVERRIDE` set, any value: decision `549` says the explicit env wins) and never registered on Claude / Codex.
- One-shot with re-arm: state per conversation `{advised, lastSize}` in per-user temp (same location rules and 24h TTL as ReadGuard). Advise when size >= window and not advised; re-arm only when a later measurement is below the window. Ignoring keeps it silent (Key Edge Case 1); a real `/compact` drops the size and re-arms, which needs no compaction hook (Antigravity has none, F5).
- Delivery: top-level interactive chat → in-chat advisory telling the model to ask the owner once to run `/compact` (or `/summarize`) and carry on (decision `1198-keep-interactive-antigravity-chat`). Child conversation (subagent / swarm worker) → marker only, no deny-once, because only a user can run `/compact` (Q1: no handover bridge).
- Recording: `bkit steps done|finish|gate` drains markers for the run's checkout into one status row (name per #1193) and one progress-comment line (Q7). Interactive runs get the same row: cheap, and it is the evidence for the 3am case.
- Cursor: the spike tests the `stop` hook's follow-up message carrying `/summarize` in a disposable chat (the only documented hook output that submits text to the active IDE chat); pass → automatic once (criterion 3 branch 1); size readable only → advise once; neither → documented limitation.

### Premortems

- **10x scale** (30 parallel swarm workers, transcripts of 50+ MB, 10x tool calls).
  - What breaks: every pre-tool call tail-reads a transcript; an unbounded read stalls each tool call. A single final line larger than the tail window (huge tool result) yields no parsable `PLANNER_RESPONSE`, so the check silently misses. Markers from many children pile up in temp; the engine drain fan-in grows with workers.
  - Observability: hook latency is invisible to bkit; misses are invisible unless cross-checked.
  - Recovery: bounded tail read (fixed byte budget, scan backward for the last complete `PLANNER_RESPONSE`), skip the read entirely while `lastSize` is far below the window and fewer than N calls have passed (cheap gate), one marker file per conversation overwritten in place (bounded count), drain deletes what it records.
- **6 months later**.
  - What breaks: Antigravity changes the private transcript schema or path (it is undocumented); the hook part and `run-facts.ts` `plannerCalls` drift apart as two parsers of one format; the tail byte budget and any "skip while far below" ratio become unexplained magic numbers; ReadGuard is refactored or its matcher narrowed and the compaction check silently loses coverage because it rode along; a consumer changes `package.json` and forgets `bkit upgrade`, so the baked hook value and the frontmatter disagree with `package.json`.
  - Observability: none from the hook itself (fail-open by design, Key Edge Case 3).
  - Recovery: a parity test feeding the same fixture transcripts to the hook part and `plannerCalls`; `workflows close` compares the run's context peak (already measured, F4) with the window and writes a `missed` count when peak >= window but no recommendation row exists, surfaced by `bkit stats`; `bkit check` reports render drift when the baked value differs from `package.json` (render reads the config, so drift detection must too); every constant named and commented with its source.
- **On-call at 3am** (an unattended Antigravity run stalls or burns quota at 500k).
  - Page shape: "run used 3x expected quota" or "agent repeated a call"; the second is the deny-once retry, which looks like a bug to someone who does not know `adviseOnce`.
  - Diagnosability: status row with conversation id, measured size and window; progress-comment line; absence of the row plus a `missed` count points straight at the size source.
  - Recovery: `BKIT_COMPACT_ADVICE=off` disables it without touching ReadGuard; the hook is fail-open so it cannot stop a run; nothing to roll back in tracker state.
- **Author leaves**.
  - Load-bearing tribal knowledge: why children get marker-only, why re-arm is "below window" not a percentage, why the check is silent under `AGY_CLI_AUTO_COMPACT_OVERRIDE`, that Antigravity advisories cost one extra call, and where the transcript path comes from.
  - Bus factor: the Antigravity transcript format knowledge sits in two files.
  - Recovery: one decisions row per choice; `providers.md` § Context compaction gets a per-host table column "bkit action: native tip / advise once / record only / limitation" with the size source per host (criterion 5), and the hook part header names the parity test and the decision keys.

### Risk-mitigation guidance (layer onto A)

- Ship the parity test (hook part vs `plannerCalls`) and the `missed` count at `workflows close` in the same change; without them a broken size source is indistinguishable from "never crossed".
- Bound every read: a fixed tail budget and a fixed max marker size; reject a conversation id that does not match the sanitiser `agRetryFile` already uses, before building any path.
- Write only numbers (size, window, conversation id hash or id) into markers, status rows and comments, never transcript text: the transcript holds untrusted tool output (`docs/security.md` § Untrusted Content).
- Keep the part out of the ReadGuard kill switch and give it its own registration test so a ReadGuard matcher change cannot drop it unnoticed.
- Make `bkit check` render with the live `package.json` value so a changed value without upgrade shows as drift (criterion 1).
- Optional backstop, only if the spike shows hooks unreliable on a host: let `bkit steps` also run the size check itself for the run's own chat (Approach B as a fallback). Default off: it doubles moving parts.

## Approach B — Engine checkpoint: measure only at step boundaries, accept late detection

No new hook code: the same rendered value and validated setting, but the size check runs inside `bkit steps done|finish|gate` (F7) for the calling conversation (`hostChat` already resolves Claude and Antigravity chat ids from env, F4), and the engine prints the one-time recommendation in its command output, writes the status row and the progress-comment line, with "already recommended" read back from the status log.

### Premortems

- **10x scale**.
  - What breaks: a long step (a build execute group, a swarm fan-out) climbs from below the window to ~512k between two engine calls, so the recommendation lands after the spend it was meant to prevent; children that never call `bkit steps` are never measured; ad-hoc chats outside workflows get nothing.
  - Observability: good: one engine path, tested TS, status rows.
  - Recovery: none inside B short of adding more engine calls per step.
- **6 months later**.
  - What breaks: the step-boundary cadence changes (steps merged, fewer engine calls) and silently widens the miss window; Antigravity transcript schema drift breaks `plannerCalls`, which also breaks close telemetry (one parser, so they fail together, which is at least visible in `bkit stats`).
  - Observability: context peaks at close show the gap.
  - Recovery: same parser fix serves both uses.
- **On-call at 3am**.
  - Page shape: "quota burnt although a recommendation row exists": the row's timestamp sits after the peak.
  - Diagnosability: clear from status rows (size at step boundary vs peak at close).
  - Recovery: nothing to disable; the check cannot block because it is advisory output, but it adds a transcript read to every step command (slow step commands on huge transcripts).
- **Author leaves**.
  - Knowledge concentration: low; it is ordinary engine code next to `agentContextBlock`.
  - Tribal knowledge: that the check depends on which env var each host sets in the shell (`ANTIGRAVITY_CONVERSATION_ID`), and that children may not set it.

### Risk-mitigation guidance (layer onto B)

- Record the measured size on every step row, not only on crossing, so the late-detection gap is measurable and the owner can judge whether B is good enough.
- Reuse `plannerCalls` / `subagentCalls` directly; add a bounded tail-read variant rather than a second parser.
- Document in `providers.md` that B measures the orchestrator conversation at step boundaries only, so children are "record nothing" (criterion 5 must say so per host).

## Approach C — Native trigger first: automatic summarize wherever any supported host call exists

Approach A's plumbing, plus bkit fires the host's own summarize call once at the window wherever a supported call exists: Cursor (the `stop` hook follow-up, if the spike passes) and opencode (the plugin SDK's session summarize call, to verify), keeping advise-once only where no call exists (Antigravity App, children).

This departs from Q3 as written ("no extra bridge beyond Q5") for opencode, so it goes to the human (`Decision order` step 1, departure from an owner decision); Cursor's automatic trigger is already the owner's choice (9 December, criterion 3).

### Premortems

- **10x scale**.
  - What breaks: an automatic summarize mid-step in many parallel unattended workers loses working detail at the worst moment and can trigger `Autocompact is thrashing`-style loops where a refill follows each summary; the blast radius is every opencode run of every consumer at bkit's default, which is exactly the "bkit ships the trade-off" outcome decision `549` rejected for main sessions.
  - Observability: summaries are visible only in host transcripts.
  - Recovery: kill switch; no undo of a summary.
- **6 months later**.
  - What breaks: the opencode SDK call or Cursor follow-up semantics change (a follow-up `/summarize` starts arriving as literal text, costing a turn per crossing, or loops up to `loop_limit`).
  - Observability: silent unless a live check runs per host release.
  - Recovery: pin a live recheck in #690 (Q6).
- **On-call at 3am**.
  - Page shape: "agent forgot the plan / redid finished work" after an automatic summary; hard to tie back to bkit's trigger.
  - Diagnosability: needs a status row per trigger to be traceable.
  - Recovery: disable the trigger; the run must resume from its last checkpoint.
- **Author leaves**.
  - Tribal knowledge: per-host trigger quirks (which hook output, which SDK method, which versions) are the most fragile knowledge in any approach.
  - Bus factor: high; every host-version bump needs someone who knows the trigger path.

### Risk-mitigation guidance (layer onto C)

- Gate each automatic trigger behind a recorded live pass on that host version (#690), default off on a host until it has one.
- Never trigger in a child conversation; only the top-level chat.
- Write a status row per trigger with size, window and host version.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| Recommend A: hook measures, engine records | B engine checkpoint only; C automatic summarize wherever a host call exists | Step 6, goal **Fewer tokens**: step 5 tied (B has fewer moving parts, A catches the crossing within the step instead of at the next boundary, by which point a step can reach ~512k per #1108); step 2 precedent `readguard-repeat-read-hook`, `947-post-compaction-reminder-across-supported-hooks`. C dropped to the human at step 1 for opencode (departs from Q3). |
| One validated `settings.ts` key, rendered at install into frontmatter, tips and hook part | Hook reads `package.json` at run time; keep literals and add a consistency test | Step 3: hooks cannot call into bkit at run time (`providers.md` § Hooks); one reader and one validator keeps one home per fact (goal **One home per fact**); criterion 1 already ties changes to upgrade. |
| Prompt sources drop the literal; Claude renderer injects it | Keep `autoCompactWindow: 300000` in ~40 sources and overwrite at render | Step 5, maintainability: no literal left to drift and no per-host `dropped:` code (F1). |
| Re-arm only when a later measurement is below the window | Strictly once per conversation; re-arm below a percentage | Step 5: no new constant, needs no compaction signal (absent on Antigravity, F5), keeps Key Edge Case 1. Flag: refines "one per chat" for chats that really compacted; owner confirms. |
| Children (subagent / swarm conversations) get marker-only, no in-chat advisory | Deny-once advisory in the child | Step 1, correctness: only a user can run `/compact`, so a child advisory costs a call and changes nothing; Q1 forbids a handover bridge; Q7 routes the record to status log and comment. |
| Silent whenever `AGY_CLI_AUTO_COMPACT_OVERRIDE` is set, whatever its value; never registered on Claude / Codex | Compare the env value with the window | Step 2, decision `549-compaction-threshold-is-a-tip-not-shipped`: explicit env wins (criterion 4). |
| Cursor spike target: `stop` hook follow-up message carrying `/summarize`, disposable chat | Cursor SDK `agent.summarize()` (addresses SDK-managed agents, not the IDE chat per the 9 Dec comment) | Step 3: the only documented hook output that submits text into the active chat (F6); the SDK path cannot reach the IDE conversation. Open until the spike runs. |
| Record the recommendation in status log for every run, progress comment per Q7 | Status log only for unattended runs | Step 5, usability: one path, and the row is the 3am evidence; hooks cannot tell attended from unattended. |
| `.claude/agents/utility-*.md` keep a literal with a test asserting it equals the default | Render them | Step 2: they are hand-authored, bkit-repo only, three copies (outside the render path); a test keeps criterion 1's "no separate copy" honest without a new render path. Flag for owner. |

## Cross-Approach Risks

- **Private transcript format.** Antigravity's `transcript.jsonl` path and `PLANNER_RESPONSE` fields are undocumented; any approach that reads them breaks silently on a host update. Needs a parity/fixture test and a `missed` signal at `workflows close` comparing context peak with the window.
- **Value without upgrade.** Rendering at install means a changed `package.json` value takes effect only after `bkit upgrade`; `bkit check` drift must render with the live config or it will either miss the change or false-flag every consumer whose value differs from bkit's.
- **Decision 549 boundary.** bkit still must not write `.claude/settings.json` or `.codex/config.toml`; the tip reads the value. Open: should the tip also fire when the consumer's settings value differs from `package.json` (drift nudge) or only when missing (current behaviour)?
- **Range mismatch across hosts.** Claude accepts 100,000-1,000,000; Codex caps at 90% of the model window; Antigravity accepts `300K` / `%` forms. One integer must be valid everywhere, and below a model's window it silently means "model window".
- **Per-host size source is unverified** for Antigravity IDE (pre-2.0), Antigravity children (does the hook payload's `conversationId` map to a readable child transcript?), Cursor (`transcript_path` presence and whether it carries token counts) and opencode (plugin access to per-message token usage). Each needs a lookup or spike result recorded in `providers.md` § Context compaction before build (criterion 5).
- **Status row naming.** The new status row type and fields must follow the #1193 reference names, not invented ones.
- **Parallel runs on one clone.** Markers drained by checkout path can mis-attribute when two runs share a worktree; key by conversation id and drain only the run's own chats where the host exposes them.
- **Provider parity rule.** `.agents/rules.md` § Repo Authoring requires verifying the behaviour on each host; hosts where nothing happens must be verified as "nothing happens" and documented, not assumed.
- **Docs carrying the number.** `providers.md`, `prompts.md`, `cloud.md` and the tip text state `300000`; each must name the setting with its default so no prose copy drifts (archived `docs/plans/**` excepted).
- **Untrusted content.** Size readers touch files that hold untrusted tool output; only numbers may leave the reader.
- No embedded directives were found in the inputs read.
