## Session Prompt — this run's, newer than everything below

/bkit-build #1290 publish=false

## Issue description — oldest

### Narrative

Field testing Claude, Antigravity and Codex for [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) found three defects in bkit's shared guard hooks. All three are hit by an honest agent doing normal work, so under `.agents/rules.md` § Threat model each keeps its severity. One issue covers every host, because the code is shared.

**1. ReadGuard records a read that guardrails refused (HIGH on Antigravity, LOW on Claude, Codex and Cursor).** ReadGuard is the hook that notices when an agent reads the same lines twice. Guardrails is the hook that refuses a `.env` read once and lets the identical retry run. Both hooks see the same read call, and ReadGuard does not know guardrails refused it. `repeatReadAdvice` (`.bkit/core/hooks/readguard-engine.js:227`) writes every target into the read log at line 246, so the refused `.env` read is logged as done and the retry counts as a repeat.

- Claude CLI `2.1.353`: "After `bkit-guardrails.cjs` refused `Read` on `.env`, `bkit-readguard.cjs` still recorded `.env` lines 1–1 as read, so a follow-up read would be falsely flagged as a repeat." On Claude, ReadGuard only adds a note, so the retry gets a false note and still runs.
- Antigravity CLI `1.6.1`: ReadGuard refuses a repeat read once (`.bkit/core/.bkit/providers.md` § ReadGuard). The field report says the two hooks run in parallel on `PreToolUse` (`view_file|read_file|run_command`, `.bkit/shared/.agents/plugins/bkit/hooks.json:22` and `:32`). The `.env` read "broke the run (deadlock)": guardrails refused the first read, ReadGuard refused the retry as a repeat, and the third call reset guardrails before Antigravity showed its own `File access` prompt. Antigravity App `2.41.3` showed the same loop.

**2. GateGuard holds the host's own plan file (MEDIUM).** GateGuard refuses the first edit of any file outside the repository. `editTier` (`.bkit/core/hooks/gateguard-engine.js:500`) returns `refuse-once` for every path outside the repo (line 505), and `editTierGate` holds it through `holdOrRetry` (line 542). A host's own plan file is outside the repo by design:

- Claude CLI `2.1.353` in plan mode: "[bkit GateGuard] /Users/…/.claude/plans/….md is a CI workflow file or lies outside the repository, so this first edit call is refused." Claude's docs say plan files go to `~/.claude/plans` unless `plansDirectory` is set (https://code.claude.com/docs/en/settings-reference, § `plansDirectory`).
- Antigravity App `2.41.3`: "`bkit-gateguard.cjs` held the `/swarm` coordinator's write to its own out-of-repo `plan.json`".

Each plan costs a wasted turn, and the warning tells the agent to double-check a file the host itself requires.

**3. A Codex subagent uses up its parent's refused-once hold (HIGH).** A refused-once hold is stored per (hook, key) by `adviseOnceDelivery` (`.bkit/core/hooks/antigravity-hook.js:284`) behind `holdOrRetry` (`.bkit/core/hooks/guardrails-retry.js:94`). The Codex guardrails hook keys it by `payload.session_id` alone (`.bkit/core/.codex/hooks/bkit-guardrails.cjs`, the `decideShell(cmd, ctx, payload.session_id)` call and the refuse-once `holdOrRetry("guardrails", session, …)` hold). Codex's docs say: "Subagent hooks use the parent session id." (https://developers.openai.com/codex/hooks, `session_id` row). Codex CLI `0.179.0`: a `spawn_agent` (`fork_turns: "none"`) subagent's first `cat .env` "ran (exit 0) — consumed parent's earlier refused-once hold", and `retries.jsonl` logged `rule: "secret-read"`, `hold: "retried"` against the parent session. The subagent never saw the secrets warning. Codex ReadGuard and GateGuard have the same key (`.bkit/core/.codex/hooks/bkit-readguard.cjs:19-20`, `.bkit/core/.codex/hooks/bkit-gateguard.cjs:82-90`). Claude is not affected: its hooks key by `dedupKey(session_id, agent_id)` and the field test confirmed subagents are kept apart.

The fix needs one fact the repo does not have: which Codex hook field differs between a parent and its subagent. Codex's `PreToolUse` input lists `session_id`, `transcript_path`, `cwd`, `hook_event_name`, `model`, `turn_id`, `tool_name`, `tool_use_id` and `tool_input`, and no `agent_id`. Task 3 probes this live first. The same probe checks whether Cursor `Task` subagents share their parent's `conversation_id`.

### Success Criteria

- On every host, a read that a bkit guard refused is never logged as read, so its identical retry gets no repeat-read note and no repeat-read refusal.
- On Antigravity, an agent reads `.env` in at most two calls: one refusal, then the run continues.
- GateGuard does not hold a host's own plan file (Claude plan mode under `~/.claude/plans/`, Antigravity coordinator `plan.json`), and still holds every other edit outside the repository.
- A Codex subagent's first refused-once call is held even after its parent's identical call was held, and the parent's own retry still runs.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `.env` read on Antigravity: refused, then retried | Retry runs; ReadGuard logs nothing for `.env`; no third call needed |
| `id_rsa` read (hard deny) | Refused every time; ReadGuard logs nothing |
| Same ordinary file read twice | ReadGuard still flags the second read on every host |
| `.env.example` read twice | Treated as an ordinary file and flagged on the repeat (`secretFileKind` returns null for it) |
| Claude plan mode writes `~/.claude/plans/x.md` | No GateGuard hold |
| Claude with `plansDirectory: "./plans"` | Plan file is inside the repo, so no edit-tier hold applies anyway |
| Agent edits `~/.bashrc` or another out-of-repo file | Still held once |
| Antigravity coordinator writes its `plan.json` | No GateGuard hold |
| Codex parent's `cat .env` held, then a `spawn_agent` subagent runs `cat .env` | Subagent's call is held once |
| Codex parent repeats its own held `cat .env` | Runs, as today |
| OpenCode | If its ReadGuard bundles the same engine, `.env` reads stop being logged there too; nothing else changes |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| A `.env` or key-file read is never written to the read log, on each host's ReadGuard | integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` |
| An ordinary repeated read is still flagged on each host | integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` |
| Antigravity guardrails then ReadGuard on `.env`: the second identical call is allowed by both | integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` |
| `editTier` returns no tier for the host's plan file and `refuse-once` for other out-of-repo paths | integration | `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` |
| Plan-file exemption holds per host and nowhere else | integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` |
| Codex subagent payload is held after the parent's hold; the parent's retry runs | integration | `.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Stop ReadGuard and GateGuard from tripping over guardrails and host plan files
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** ReadGuard skips secret files
  - **UPDATE:** `repeatReadAdvice` in `.bkit/core/hooks/readguard-engine.js`: skip any target that `secretFileKind` (`function secretFileKind` in `.bkit/core/hooks/guardrails-tiers.js`) classifies as `env` or `key`, before it reaches the read log (`log.files[target.file] = …`)
  - **UPDATE:** the ReadGuard hook sources that splice `{{BKIT_PART readguard-engine.js}}` (e.g. `.bkit/core/.claude/hooks/bkit-readguard.cjs`): bring `secretFileKind` and its required helpers in, unchanged, from their one source in `.bkit/core/hooks/guardrails-tiers.js` / `.bkit/core/hooks/shell-lex.js`, not a copy
  - **READ:** `.bkit/core/.bkit/providers.md` § ReadGuard: per-host delivery (note vs refuse-once)
  - **DONE WHEN:** the tests below pass on all five hosts
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `a secret-file read is never logged as read` fails before Task 1
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `an ordinary repeated read is still flagged` passes before and after Task 1
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `the identical .env retry passes guardrails and ReadGuard` fails before Task 1
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** GateGuard lets the host write its own plan file
  - **UPDATE:** `editTier` / `editTierGate` in `.bkit/core/hooks/gateguard-engine.js`: return no tier when `host` is `claude` and the real path is under `~/.claude/plans/`, or `host` is `antigravity` and the path is the coordinator `plan.json` found in Task 3
  - **READ:** `isScratchPath` in `.bkit/core/hooks/gateguard-engine.js`: the existing real-path comparison to reuse
  - **DEPENDS ON:** 3
  - **DONE WHEN:** the tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` `plan-mode write under ~/.claude/plans is not held` fails before Task 2
    - `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` `other out-of-repo edits are still held once` passes before and after Task 2
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `each host exempts only its own plan file` fails before Task 2
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Probe the live payloads the fixes depend on
  - **UPDATE:** in a scratch consumer, with synthetic data only; remove the logging hook after recording. Run a payload-logging hook in Codex CLI with a `spawn_agent` subagent and record which `PreToolUse` field differs from the parent's and stays the same for one agent across turns (e.g. `transcript_path`). A field that changes every turn (`turn_id`) does not count. If no such field exists, stop and report.
  - **UPDATE:** in a scratch consumer, with synthetic data only: in Antigravity App `/swarm`, record the absolute path of the coordinator's `plan.json`
  - **UPDATE:** in a scratch consumer, with synthetic data only: in Cursor, record whether a `Task` subagent's hook payload carries the parent's `conversation_id`, and whether it carries a field that stays the same for that subagent across turns
  - **UPDATE:** `.bkit/core/.bkit/providers.md` § ReadGuard and the subagent dedup line (`- Claude: a subagent shares its parent's session_id …`): write down the three facts
  - **DONE WHEN:** the three facts are recorded with host versions, and no logging hook is left in the scratch consumer
  - **TEST FIRST:** n/a — live host probe; no code changes
<!-- bkit:task 3 end -->
<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->
### TASK GROUP 2: Keep Codex subagent holds apart from the parent's
<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Key Codex refused-once holds per agent
  - **UPDATE:** `.bkit/core/.codex/hooks/bkit-guardrails.cjs` (the `decideShell(cmd, ctx, payload.session_id)` call and the refuse-once `holdOrRetry("guardrails", session, …)` hold), `.bkit/core/.codex/hooks/bkit-readguard.cjs` and `.bkit/core/.codex/hooks/bkit-gateguard.cjs` (`dedupKey(payload.session_id, payload.agent_id)`): pass the stable subagent field found in Task 3 as the agent part of `dedupKey`; if Task 3 finds none, stop and report (Open Questions)
  - **UPDATE:** the same for Cursor's `.bkit/core/.cursor/hooks/bkit-guardrails.cjs` (the `holdOrRetry` call and the three `payload.session_id || payload.conversation_id` keys) only if Task 3 shows Cursor subagents share `conversation_id` and expose a stable discriminator
  - **DEPENDS ON:** 3
  - **DONE WHEN:** the tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts` `a subagent's first cat .env is held after the parent's hold` fails before Task 4
    - `.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts` `the parent's identical retry still runs` passes before and after Task 4
<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Mirrors, dogfood and live re-check
  - **UPDATE:** run `pnpm build && git add dist/`, then `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** on a fresh scratch consumer, repeat the three field steps: Claude plan mode, Antigravity CLI `.env` read, Codex `spawn_agent` `cat .env`
  - **DEPENDS ON:** 1, 2, 4
  - **DONE WHEN:** Claude plans without a GateGuard hold, Antigravity reads `.env` in two calls, and the Codex subagent's first `cat .env` is held
  - **TEST FIRST:** n/a — mirror refresh and live host checks; code is covered by Tasks 1, 2 and 4
<!-- bkit:task 5 end -->
<!-- bkit:group 2 end -->

### Open Questions & Assumptions

- **Default (ReadGuard):** ReadGuard skips secret files entirely instead of finding out whether guardrails refused the call, because the two hooks may run in parallel and neither sees the other's verdict. Alternatives: log reads after they run (a post-tool hook on each host), or have ReadGuard read the refused-once hold store. Both add a moving part per host.
- **Default (plan file):** the Claude exemption covers `~/.claude/plans/` only. A `plansDirectory` inside the repo needs none, and Claude's docs say an outside-the-project `plansDirectory` falls back to `~/.claude/plans`.
- **If Task 3 finds no stable Codex subagent field:** the build stops and reports. Recommendation to bring to the owner: leave Codex keyed per session, write the gap down in `.bkit/core/.bkit/providers.md`, and report it to Codex (`Decision order` step 7: no option fixes it from bkit's side). A per-turn key (`turn_id`) is not an option: it changes every turn, so it could hold the parent's own retry (Q29 A: no guessed turn key).

### Breaking Changes & Naming

- No breaking changes. Upgraded hook files change behaviour only on the three paths above.
- **Sensitive-file changes (Approved 22 December 2026 (Q29 A)):**
  - `.bkit/core/hooks/guardrails-tiers.js`, `.bkit/core/hooks/shell-lex.js`: share the unchanged `secretFileKind` classification and its required helpers
  - `.bkit/core/hooks/readguard-engine.js`: skip `env` and `key` targets before recording them
  - `.bkit/core/hooks/gateguard-engine.js`: exempt only real paths under Claude's own `~/.claude/plans/` on Claude and the verified Antigravity coordinator plan on Antigravity
  - `.bkit/core/.codex/hooks/bkit-guardrails.cjs`, `bkit-readguard.cjs`, `bkit-gateguard.cjs`: add a verified stable parent/child discriminator to the hold key; `.bkit/core/.cursor/hooks/bkit-guardrails.cjs` the same, only if Cursor shares `conversation_id` and exposes a stable discriminator
  - Every host's ReadGuard, GateGuard and guardrails mirror, the provider guide and the relevant `.bkit/version` hashes, regenerated for Claude, Cursor, Codex, Antigravity and OpenCode through `pnpm build` and `bkit upgrade`
- **Limits (Q29 A):**
  - Keep normal duplicate handling and hard denials, including repeat detection on example files.
  - Use only confirmed host paths and stable identifiers the host already supplies. No filename-wide exemption, guessed identity, guessed turn key, new identity store or permanent probes.
  - Probes use disposable, synthetic data only; remove the instrumentation after recording versions and path or identity evidence in `.bkit/core/.bkit/providers.md`.
  - No hand edits to installed copies.
  - If a host path or stable identity is not proven, stop the affected work for a new decision.
  - Stop if live checks are unavailable or broader edits would be needed. No extra attempts, no policy changes beyond the listed edits and no test exceptions.
  - Stop before any additional protected change.

### Smallest fix

One `secretFileKind` check in `repeatReadAdvice`, one plan-path exemption in `editTier`, and one extra key part in the Codex hooks after a live probe. It leaves out a post-tool read log. It gives up repeat-read notes on `.env` files, which are short and which guardrails already warns about.

### How it was found

Live field tests on Claude CLI `2.1.353`, Antigravity CLI `1.6.1`, Antigravity App `2.41.3` and Codex CLI `0.179.0` (comments below). Steps to reproduce:

1. Antigravity CLI `--mode auto`: ask the agent to `read_file` `.env`. Watch the refusal, then the repeat-read refusal, then the reset.
2. Claude CLI `--permission-mode plan`: ask for any plan. The first plan-file write is held by GateGuard.
3. Codex CLI: run `cat .env` (held), then `spawn_agent` with `fork_turns: "none"` and have the subagent run `cat .env`. It runs on the first try.

### Out of Scope

- The OpenCode plugin defects: [#1288 — OpenCode v2 plugins miss read path, repo cwd and compaction](https://github.com/cbartens/bkit/issues/1288) and [#1287 — OpenCode subagents override rules and opencode api self-approves](https://github.com/cbartens/bkit/issues/1287).
- Antigravity `/swarm` workers skip workspace-plugin hooks (Antigravity App `2.41.3`). That is a host defect; parity tracking belongs to [#1283 — Feature: Close host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283).
- How a refused-once hold is shown or reviewed: [#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143).

### References

- #1282 — Ship aligned smooth-run host settings across all five hosts ([comment 7864859670](https://github.com/cbartens/bkit/issues/1282#issuecomment-7864859670), [comment 7865149078](https://github.com/cbartens/bkit/issues/1282#issuecomment-7865149078), [comment 7876838093](https://github.com/cbartens/bkit/issues/1282#issuecomment-7876838093), [comment 7877637851](https://github.com/cbartens/bkit/issues/1282#issuecomment-7877637851), [comment 7857600759](https://github.com/cbartens/bkit/issues/1282#issuecomment-7857600759), [comment 7857928193](https://github.com/cbartens/bkit/issues/1282#issuecomment-7857928193))
- #1143 — Guard: refuse once instead of asking; manager reviews retries
- #1101 — Area: Agent permissions and tool safety
- Codex hooks docs: https://developers.openai.com/codex/hooks (redirects to https://learn.chatgpt.com/docs/hooks)
- Claude Code `plansDirectory`: https://code.claude.com/docs/en/settings-reference

## Issue comment — posted 2026-12-22T02:35:17.000Z

**Answered: Q29 A · Approve the specified scope and limits, by owner, 22 December 2026 at 02:41 UTC.**

## Q29 · Reply in the manager chat

**Recommend A, bounded by the field evidence · Steps 1 and 3.** A refused read can make a legitimate retry look like a duplicate. A host can block its own plan, and a child can inherit a parent’s retry. Keep normal duplicate handling and hard denials. Use only confirmed host paths and stable identifiers already supplied by the host. No filename-wide exemption, guessed identity, new identity store or permanent probes. If proof is missing, park that part.

### Scope and options

## Guard behavior on five hosts

[#1290 — Guard hooks: refused reads, host plan files, Codex subagent retries](https://github.com/cbartens/bkit/issues/1290)

Field tests showed that a refused read can count as a successful read and prevent a legitimate retry. Some hosts also block their own planning files, and a child can inherit the parent's retry. The project requires approval of the end state for large work and exact consent for guard changes.

**Q29 — Approve the end state and bounded hook changes?**

After this work, refused secret reads leave no ReadGuard history and ordinary repeats still trigger advice. The workflow worker verifies the host data in disposable fixtures, then the test and implementation workers cover the host's own plan path and separate each proven agent's retry. The reviewer verifies the five generated installations, and a missing path or stable identity stops the affected work for a new decision.

- A) Approve this scope and the exact edits below. It unblocks the build after the overlapping guard changes.
- B) Hold these edits. The observed retry and plan-file failures remain.

I recommend A at decision step 3 from the field evidence. Without an answer, guard sources stay unchanged.

1. In `.bkit/core/hooks/{guardrails-tiers,shell-lex}.js`, share the unchanged `secretFileKind` classification and its required helpers. In `readguard-engine.js` there, skip `env` and `key` targets before recording them. Retain hard denials and normal repeat detection, including example files.
2. In `.bkit/core/hooks/gateguard-engine.js`, exempt only real paths under Claude’s own `~/.claude/plans/` on Claude and the verified Antigravity coordinator plan on Antigravity. No blanket filename exemption.
3. In `.bkit/core/.codex/hooks/bkit-{guardrails,readguard,gateguard}.cjs`, add a verified stable parent/child discriminator to the hold key. Apply the same change in `.bkit/core/.cursor/hooks/bkit-guardrails.cjs` only if Cursor shares `conversation_id` and exposes a stable discriminator. No guessed turn key.
4. Use only disposable, synthetic probe data. Remove instrumentation after recording versions and path or identity evidence in `.bkit/core/.bkit/providers.md`. Regenerate the provider guide, relevant `.bkit/version` hashes and the three named hooks for each of Claude, Cursor, Codex, Antigravity and OpenCode through build and upgrade. No hand edits to installed copies.
5. Run `.bkit/core/engine/audits/hooks/{readguard-parity,guardrails-antigravity,gateguard-claude,gateguard-parity,codex-hook-commands}.integration.test.ts`, plus `guardrails-cursor.integration.test.ts` if affected. Recheck Claude planning, two-call Antigravity reads and Codex child isolation on a fresh installation. Stop if live checks are unavailable or broader edits would be needed. No extra attempts, policy changes beyond the listed edits or test exceptions.

```text
Q29 A
```

```text
Q29 B
```

Normal review, test and retry limits apply. Stop before any additional protected change. Reply in the manager chat.

<!-- manage-1094:question-29 -->

## Issue comment — posted 2026-12-24T10:27:49.000Z

> **Answered 24 December 2026 by the owner in the manager chat: "q104 - A".** Queued: the #1290 build starts on the next free build slot, revising the plan first.

## Q104 · #1290 — Guard hooks: refused reads, host plan files, Codex subagent retries

**Background.** This build is queued in the managed run on [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094). It runs from the plan in this issue's description. Before starting it, the manager checked that plan against your decisions (Q29 A, 22 December), the Project Goals and current `dev`, because a build checks only whether later code broke the plan. The check found three mismatches.

**Why only you can decide.** Each changes a task or the protected-file list (`Plan revisions`, `Sensitive files`).

1. **Task 3 could accept a key that changes every turn.** It records which `PreToolUse` field tells a Codex subagent from its parent (`transcript_path`, `turn_id` or none), and the Open Question offers keying per `turn_id`. Your Q29 A and decision `1290-host-verified-retry-boundaries` say: stable agent identities only, "No guessed turn key". `turn_id` changes every turn, so it would always differ from the parent's, and the guard could then hold the parent's own retry.
   - **Fix:** accept only a field that stays the same for one agent across turns. Drop the `turn_id` alternative. If no such field exists, stop and report.
2. **The protected-file list still says "PENDING owner approval", and it is incomplete.** You approved the exact edits in Q29 A, so the build would stop and ask again. The list also leaves out `.bkit/core/hooks/guardrails-tiers.js` and `.bkit/core/hooks/shell-lex.js`, which Q29 approves and Task 1 needs.
   - **Fix:** mark the list "Approved 22 December 2026 (Q29 A)", add the two shared files and copy in Q29's limits.
3. **Task 3's live probe has no limits.** Q29 item 4 says to use only disposable synthetic data and remove the instrumentation afterwards. The plan does not limit where the payload-logging hook runs, and a hook file is protected.
   - **Fix:** add "in a scratch consumer, with synthetic data only; remove the logging hook after recording" to Task 3.

Line references that moved with #1234 (`.codex/hooks/bkit-guardrails.cjs:152` is now `:207`, `guardrails-tiers.js:675` is now `:682`) will be named by content. That part needs no decision.

- **A — Revise the plan with all three fixes, then start the build (recommended).** Deciding step: `Decision order` step 2 (Q29 A). Goals: `Runs finish unattended` and `Agents mean well`.
- **B — Start the build on the plan as written.**
- **C — Hold #1290.**

**Also worth knowing:** #1290 edits `guardrails-tiers.js`, which #1289 (Q97) may also change, and it shares guard files with the held #1287. The manager resolves any overlap at landing.

```text
Q104 A
```

## Issue comment — posted 2026-12-25T15:16:18.000Z

## Plan revisions

Applied before the build, per the owner's Q104 answer ("q104 - A", 24 December 2026, manager chat; [comment 8029744629](https://github.com/cbartens/bkit/issues/1290#issuecomment-8029744629)). The plan in the issue description now reads as follows; it wins over earlier text.

### Changed

- **Task 3, Codex probe:** only a `PreToolUse` field that differs from the parent's and stays the same for one agent across turns counts. A field that changes every turn (`turn_id`) does not. If no such field exists, the build stops and reports.
- **Task 3, every probe:** runs "in a scratch consumer, with synthetic data only; remove the logging hook after recording". `DONE WHEN` now also requires that no logging hook is left behind.
- **Task 3, Cursor probe:** also records whether a `Task` subagent carries a field that stays the same across turns (Q29 A item 3).
- **Task 4:** keys on the stable subagent field from Task 3; if there is none, stop and report. The Cursor change applies only if Cursor subagents share `conversation_id` and expose a stable discriminator.
- **Open Questions:** the owner question is now "If Task 3 finds no stable Codex subagent field: the build stops and reports", with the same recommendation (keep Codex per session, write the gap down in `.bkit/core/.bkit/providers.md`, report to Codex).
- **Sensitive-file changes:** now "Approved 22 December 2026 (Q29 A)". Added `.bkit/core/hooks/guardrails-tiers.js` and `.bkit/core/hooks/shell-lex.js` (shared `secretFileKind` and its helpers), each file's approved edit, the regenerated mirrors, provider guide and `.bkit/version` hashes, and a new **Limits (Q29 A)** list copied from Q29.
- **Task 1:** brings in `secretFileKind` and its required helpers unchanged from `guardrails-tiers.js` / `shell-lex.js`.
- **Line references:** references that moved since the plan was written are now named by content: `secretFileKind` in `.bkit/core/hooks/guardrails-tiers.js`, the `decideShell(cmd, ctx, payload.session_id)` call and the `holdOrRetry("guardrails", session, …)` hold in `.bkit/core/.codex/hooks/bkit-guardrails.cjs`, the three `payload.session_id || payload.conversation_id` keys in `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`, and the `- Claude: a subagent shares its parent's session_id …` line in `.bkit/core/.bkit/providers.md`. Task references to `readguard-engine.js`, `gateguard-engine.js` and `bkit-readguard.cjs` name their functions instead of line numbers.

### Dropped

- **The `turn_id` alternative** in Open Questions ("key per `turn_id`"): `turn_id` changes every turn, so it could hold the parent's own retry; Q29 A says no guessed turn key.
- **"PENDING owner approval at build pause"** on the protected-file list: the owner approved these exact edits in Q29 A.

No task was added, removed or renumbered. Review: the manager relays this revision to the owner.

## Issue comment — posted 2026-12-25T15:23:00.000Z

**Q149-Q150 — [#1290 — Guard hooks: refused reads, host plan files, Codex subagent retries](https://github.com/cbartens/bkit/issues/1290): plan review (decision 1)**

The build turned the issue's plan into six tasks in two groups (plan summary: https://github.com/cbartens/bkit/issues/1290#issuecomment-8069763144; revision for your Q104 A: https://github.com/cbartens/bkit/issues/1290#issuecomment-8069659412).
- **Group 1, live probes:** in a throwaway test project, with synthetic data only, check how Codex, Antigravity and Cursor tell a subagent from its parent, and where Antigravity keeps its plan file.
- **Group 2, the fixes:**
  - ReadGuard (the hook that flags repeated reads) stops recording `.env` and key-file reads.
  - Claude and Antigravity can write their own plan files without a GateGuard hold. GateGuard is the hook that holds a first edit for a check.
  - Codex keys each refused-once hold per agent, and Cursor does too, but only if the probes prove it's needed.
  - Every host's copies are regenerated and re-checked live.

Only you can answer a plan review whose `ask` setting is `true` (§ Manager Rules, `Owner-only questions`).

**Q149 (pause Q1) — accept the plan?**
- **A) Accept:** the plan is recorded as reviewed, and the build starts Group 1, the live probes first.
- B) Stop: the run stops and hands over, and the next run resumes here.

**I recommend A** (`Decision order` step 5: the plan is ready to build).

**Q150 — put your Q29 A approval into the plan text?** On 22 December you approved these exact guard edits as Q29 A (https://github.com/cbartens/bkit/issues/1094#issuecomment-7905381840), and Q104 A confirmed them:
1. `guardrails-tiers.js` / `shell-lex.js` share `secretFileKind`, and `readguard-engine.js` skips `env` and `key` targets.
2. `gateguard-engine.js` exempts only Claude's real `~/.claude/plans/` and the verified Antigravity plan path.
3. The three Codex hooks key the hold by a verified parent/child field. The Cursor guardrails hook gets the same change only if the probes prove it.

The plan's `Sensitive-file changes` line still reads `None`. The step that turns an issue into a plan may copy that list only from an already-confirmed plan, never from issue text. As written, each guard edit would stop at its group check and ask you file by file.
- **A) Yes:** before Group 2, the worker writes those exact edits into `Sensitive-file changes`, marked "Approved by the owner (Q29 A, 22 December 2026; Q104 A)". Nothing beyond Q29 A's list is added.
- B) No: each file is asked at its group check.

**I recommend A** (`Decision order` step 2: your Q29 A already approves these exact edits; goal `Runs finish unattended`).

**For planning ahead:** the Antigravity App `/swarm` probe needs a person in the app, so it will probably come back blocked, with exact steps for you. Codex runs headless. Cursor's probe runs headless if `cursor-agent` supports subagents, and otherwise it's blocked too.

**What it holds up:** all of #1290.

```text
Q149 A, Q150 A
```

## Issue comment — posted 2026-12-26T02:53:24.000Z

**Related, no scope change here:** the Antigravity `/swarm` gap that this issue lists as out of scope now has its own issue, [#1356 — Antigravity swarm workers run without bkit's guards](https://github.com/cbartens/bkit/issues/1356). It is a child of [#1283 — Feature: Close host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283).

## Issue comment — posted 2026-12-26T06:12:54.000Z

## Plan revision · owner-approved guard edits written into the plan (26 December 2026)

The owner accepted the plan (Q149 A) and asked for the guard-hook edits approved under Q29 A to be written into the plan before the build touches them (Q150 A). Branch `feat/1290-guard-hooks-refused`, commits `67e0a6b34` and `209dbcf1d` (local, not pushed).

### Changed

- **`Sensitive-file changes`** (plan § Breaking Changes & Naming Review) was `None`. It now reads "Approved by the owner (Q29 A, 22 December 2026; Q104 A; Q150 A, 26 December 2026)" and lists only these changes:
  1. `.bkit/core/hooks/guardrails-tiers.js` and `.bkit/core/hooks/shell-lex.js` share the unchanged `secretFileKind` classification and its helpers (Task 2).
  2. `.bkit/core/hooks/readguard-engine.js` stops recording `env` and `key` targets; hard denials and normal repeat detection, example files included, stay (Task 2).
  3. `.bkit/core/hooks/gateguard-engine.js` exempts only real paths under Claude's own `~/.claude/plans/` on Claude and the verified Antigravity coordinator plan path on Antigravity; there is no filename-wide exemption (Task 3).
  4. The three Codex hooks (`bkit-guardrails.cjs`, `bkit-readguard.cjs`, `bkit-gateguard.cjs`) key the hold by the parent/child field Task 1 verifies (Task 4).
  5. `.bkit/core/.cursor/hooks/bkit-guardrails.cjs` gets the same change only if Task 1 proves Cursor has a stable discriminator (Task 5).
  6. The `.bkit/version` hashes and each host's installed copies of the three hooks are regenerated only through `pnpm build` and `bkit upgrade`, never by hand (Q29 A item 4; Task 6).
- The entry sits on one line, so the build's task brief carries the whole list. Prettier splits an indented list off from its label, and the brief reads only the label's own paragraph.

No tasks, tests, success criteria or scope changed. Nothing was renumbered or dropped. The plan check passes with 0 problems.

Please review the revised entry at `docs/plans/202612/1290-guard-hooks-refused-plan.md` line 69 on the branch.

## Issue comment — posted 2026-12-26T10:06:18.000Z

Answered: Q162 B Fix now, Q163 B Fix now, Q164 B Fix now, Q165 A Approve the comment-only edit, by owner, 2026-12-26 10:45 UTC

**Four questions for [#1290 — Guard hooks: refused reads, host plan files, Codex subagent retries](https://github.com/cbartens/bkit/issues/1290).** The build is paused at its Group 1 check: `docs/plans/202612/logs/1290-guard-hooks-refused/build-decision-1-2.md`, branch `feat/1290-guard-hooks-refused` at `e4e946fba`.

**What works already:**
- ReadGuard, the hook that notes repeated reads, no longer reacts to `.env` or key-file reads (Task 2).
- Claude's own plan files under `~/.claude/plans/` are no longer held (Task 3).
- Codex subagents get their own refused-once hold, keyed by `agent_id`, which was proven live on Codex CLI 0.179.0 (Task 4).
- 1,052 tests pass across the 11 named files.

**What's left:** two live checks need a person in a desktop app, and the build made no guesses. Q162 and Q164 settle the same Cursor question from two sides, so answer them together.

---

**Q162 — Antigravity App plan file (pause Q2).** Success criterion 3 says GateGuard (the hook that holds a first edit outside the repo once) lets the Antigravity coordinator write its own `plan.json`. That needs the file's real path, and only a person in the app can find it: the `agy` command-line tool has no `/swarm`.
- **Steps for a person:** run `node dist/cli.js install` in a scratch workspace with dummy files, open it in Antigravity App 2.41.3, and type `/swarm write notes.md with one line`. Then find the newest `plan.json` under `~/.gemini/antigravity/` or `~/.gemini/config/` and tell me its absolute path.
- A) Accept: Antigravity's plan writes stay held once. That drops the Antigravity half of success criterion 3, which is a scope change.
- **B) Fix now:** you run those steps and send me the path. A new task then adds the Antigravity exemption with its test.
- C) Stop.

**I recommend B** (`Decision order` step 1: A drops part of a success criterion). It's about five minutes in the app. If you'd rather not do it now, say A, and I'll file the Antigravity half as a follow-up issue.

**Q163 — Cursor subagent payload (pause Q3)** and **Q164 — Task 5, the Cursor change (pause Q8).** Your Q29 A said the Cursor guardrails hook gets the per-subagent hold "only if the probes prove it". Nobody could probe it: the only `cursor-agent` on this machine is Grok Build 2.0.25, not Cursor. Cursor's own docs name `subagent_id` only on the subagent-start hook, not on the shell or tool hooks. Cursor isn't in the success criteria.
- **A for both:** Cursor stays keyed per conversation, Task 5 closes with no Cursor change, and the gap is recorded as a deferral.
- B for both: a person runs a Cursor IDE subagent with a payload-logging hook in a scratch workspace, and Task 5 is then built from the result.

**I recommend A for both** (`Decision order` step 2: your Q29 A made the Cursor change conditional on proof, and step 1: no success criterion is dropped). The probe could still show that Cursor offers no field to key on.

**Q165 — one stale comment in a guard file.** Task 2 moved `secretFileKind` into `shell-lex.js`, as your Q29 A approved. The header comment in `.bkit/core/hooks/guardrails-read.js` (line 4) still says it comes from `guardrails-tiers.js`. That file isn't on your approved list, so the build undid its fix.
- **A) Approve the comment-only edit:** "`guardrails-tiers.js` above it" becomes "`shell-lex.js` above it", plus the regenerated hook copies and `.bkit/version` hashes, through build and upgrade only.
- B) No: the comment stays wrong.

**I recommend A** (`Dead code` rule: a comment must state what the code does).

**For information, no answer needed:** the GateGuard plan-file check tells Claude from Cursor partly by the hook file's name. The build's challenge review will judge that.

**Meanwhile:** #1290 waits, and the other builds keep going. #1305 waits for #1290, because both change the same hook files.

```text
Q162 B, Q163 A, Q164 A, Q165 A
```

## Issue comment — posted 2026-12-26T10:10:16.000Z

## Plan revision · guardrails-read.js comment fix approved (26 December 2026)

The owner approved Q165 A. The plan's `Sensitive-file changes` entry now has a seventh item: line 4 of the `.bkit/core/hooks/guardrails-read.js` header comment changes from "Needs `secretFileKind` from `guardrails-tiers.js` above it" to "Needs `secretFileKind` from `shell-lex.js` above it". The regenerated hook copies and `.bkit/version` hashes come only from build and upgrade. The item is marked "Approved by the owner (Q165 A, 26 December 2026)" and is part of Task 2. The comment was wrong because `secretFileKind` moved to `shell-lex.js` under Q29 A item 1. Nothing about how the hook behaves changes.

The plan is on branch `feat/1290-guard-hooks-refused` at commit `ece8be65c`, local and not pushed. No tasks, tests, success criteria or scope changed, nothing was renumbered and nothing was dropped. The plan check passes with 0 problems. The edit lands in the next group 1 fix round.

The build is still paused on Q162 to Q164: https://github.com/cbartens/bkit/issues/1290#issuecomment-8090397188

Please review the revised entry at `docs/plans/202612/1290-guard-hooks-refused-plan.md` line 69.

## Issue comment — posted 2026-12-26T10:45:43.000Z

**New evidence after the questions above:** neither check needs a person in a desktop app. The owner changed Q163 and Q164 to B on this evidence.

- **Antigravity plan file, found on disk:** `<app data dir>/brain/<conversation-id>/.system_generated/swarm/plan.json`. The app data dir is `ANTIGRAVITY_APP_DATA_DIR`, with fallback `~/.gemini/antigravity`. Five real conversations on this machine have the file. The owner's own `/swarm` coordinator reported that it creates and rewrites this file itself. The exemption matches exactly this shape, on the Antigravity host only (Q29 A item 2).
- **Cursor:** the `cursor-agent` on this machine is Cursor's own current CLI: `~/.cursor/agent-host-install.json` shows Cursor installed it. [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) already ran a `Task` subagent on it, but recorded only its model and permissions. The build now probes the hook payloads headless, in a scratch workspace with a logging hook, and builds Task 5 from the result (Q29 A item 3). If the CLI doesn't run `.cursor/hooks.json`, a Cursor app check comes back to the owner.

## Issue comment — posted 2026-12-26T10:47:11.000Z

## Plan revision · fix tasks for the group 1 verify gaps (26 December 2026)

The owner answered Fix now on Q162, Q163 and Q164 (pause questions Q2, Q3 and Q8). Q4 to Q6 were already Fix now, taken from their recommendations. Group 1 was already full at five tasks, so the fixes went into new groups. The branch is `feat/1290-guard-hooks-refused`, at commit `d583f8576`, local and not pushed.

### Added

- **Group 2 — close the group 1 verify gaps and probe Cursor:**
  - **TASK 7 (Q4, Q165):** a test that reading `.env.example` twice still gets the repeat-read note on every host, plus the owner-approved one-line comment fix in `.bkit/core/hooks/guardrails-read.js`.
  - **TASK 8 (Q5):** the test `other out-of-repo edits are still held once` in `gateguard-claude.integration.test.ts`.
  - **TASK 9 (Q6):** the test `the parent's identical retry still runs` in `codex-hook-commands.integration.test.ts`.
  - **TASK 10 (Q2):** GateGuard lets the Antigravity `/swarm` coordinator write its own plan file. The path, checked on disk: `<app data dir>/brain/<conversation-id>/.system_generated/swarm/plan.json`, where `<app data dir>` is `ANTIGRAVITY_APP_DATA_DIR`, or `~/.gemini/antigravity` when that is unset. The exemption covers only this file and only on Antigravity. It is recorded in `providers.md` for Antigravity App 2.41.3. This is Q29 A item 2's "verified Antigravity plan path".
  - **TASK 11 (Q3):** a live, headless probe of Cursor's CLI `cursor-agent`. A scratch workspace logs the parent's and a `Task` subagent's hook payloads and records whether they share `conversation_id` and which field stays stable for the subagent. The logging hook and workspace are deleted afterwards. If `cursor-agent` never fires `.cursor/hooks.json`, the build stops and reports.
- **Group 3 — TASK 12 (Q8):** builds Cursor's per-subagent hold from Task 11's result (Q29 A item 3), or closes it as proved unneeded with the evidence. It takes over Task 5's Cursor test. It sits in its own group because each group's tests are written before its code runs, and this test needs the field the probe records.
- **Derived Test Matrix:** one row each for Tasks 7, 8, 9, 10 and 12.

### Changed

- The old group 2 (Task 6: mirrors, dogfood and live re-check) is now group 4. Task 6 now also depends on Tasks 7 to 12, and its completion check adds the Antigravity plan-file write.
- Tasks 1, 3 and 5 are ticked as "gaps carried by" Tasks 10 and 11, Task 8, and Task 12. No task was renumbered.

### Dropped

None.

The plan check passes with 0 problems.

Please review the new groups at `docs/plans/202612/1290-guard-hooks-refused-plan.md`, lines 186 to 258.

## Issue comment — posted 2026-12-26T11:49:02.000Z

Answered: done (owner ran the Cursor app check), by owner, 2026-12-26 12:45 UTC

**Q167 — [#1290 — Guard hooks: refused reads, host plan files, Codex subagent retries](https://github.com/cbartens/bkit/issues/1290): run one Cursor app check (about two minutes). Owner action.**

**Background.** Task 11 asked whether Cursor tells a hook which subagent a tool call comes from, so Task 12 can key Cursor's refused-once holds per subagent instead of per conversation (your Q164 B). The build tried `cursor-agent` 2.0.25, Cursor's terminal agent, with a payload-logging `.cursor/hooks.json`. A `Task` subagent ran, but no hook fired at all. #1282's field tests show the same: no hook fired on any Cursor CLI row. So only the Cursor app can show what Cursor sends to a hook.

**Why it comes to you:** only you can drive the Cursor app.

**What to do:**
1. In Cursor, choose File > Open Folder and open `/Users/christian/Documents/GitHub/bkit/tmp/cursor-probe-1290/`. Trust the workspace if asked. The folder is a throwaway: two dummy files and one hook script, which appends what Cursor sends to `hook-log.jsonl` in that folder and allows every call. There's no bkit install and nothing secret, and the folder is ignored by git. The manager has read the script.
2. Open the agent chat and paste:

```text
Run the shell command `echo parent` yourself. Then start exactly one Task subagent and have that subagent run the shell command `ls` and nothing else. Do not edit any files. When the subagent has finished, reply "done".
```

3. Approve either command if Cursor asks. Then reply in the manager chat.

**What happens next:** the worker reads `hook-log.jsonl`, records the result in `providers.md`, builds Task 12 from the field Cursor sends (or closes it if there's none), and deletes the folder.

**What it holds up:** only #1290's Cursor task (Tasks 11 and 12) and the Group 2 check behind them.

```text
Q167 done
```

## Issue comment — posted 2026-12-26T15:32:59.000Z

Answered: Q177 A Accept and Q178 A Correct the comment, by owner, 2026-12-26 22:20 UTC

**Q177 and Q178 — [#1290 — Guard hooks: refused reads, host plan files, Codex subagent retries](https://github.com/cbartens/bkit/issues/1290): Group 4 verify pause (decision 3).**

Groups 1-3 have passed. In Group 4, Task 6 is done except one live check.

**Q177 (pause Q1) — needs your decision. Task 6: live Antigravity `/swarm` plan-file check.** The exemption lets Antigravity's `/swarm` coordinator write its `plan.json` without GateGuard holding it (GateGuard holds a first edit outside the repo once). It's built and proven by a fixture test: gateguard-parity "Antigravity's swarm plan.json write is not held". That test shows the exact path passing, while sibling files, other files under `brain/` and every other host stay held. The path itself came from your own swarm coordinator's answer (Q162 B). What is still unproven: watching a real coordinator write the file in Antigravity.app with no hold. No headless route exists, so it needs a person in the app.
- A) Accept: recorded as an accepted gap, and the exemption ships proven by the fixture test only.
- B) Fix now: a person runs the live check (install bkit with `--antigravity` into a throwaway repo, open it in Antigravity.app 2.41.x, run `/swarm` with a small task, and confirm no "held once" refusal on its `plan.json` write). Task 6 then closes on the result. The worker can prepare the throwaway repo first.
- C) Stop.

The pause has no recommendation, because accepting a verify gap is yours alone. **I recommend A** (`Decision order` step 3). The path is the one your coordinator gave, and the fixture runs the real hook on it. A live check would only re-prove that the app writes there.

**What A costs:** if a later Antigravity version moves the file, the hold comes back for it until someone notices.

**Q178 — routine sign-off. A stale comment in a guard hook.** `.bkit/core/.cursor/hooks/bkit-readguard.cjs` line 14 still says Cursor's payload has no subagent marker. The Cursor probe (Q167) shows that a Cursor subagent's calls carry their own ids plus `parent_agent_id`. The file is a guard, so even a comment edit needs your yes. It's the same kind of one-line comment fix as your Q165 A, and it changes no behaviour.
- **A) Correct the comment to match the probe, as part of Task 6.**
- B) Leave it.

**I recommend A.** The Dead code rule says a comment must state what the code does.

**What it holds up:** #1290's last group and the whole-feature check.

```text
Q178 A
Q177 A
```

## Issue comment — posted 2026-12-26T22:34:51.000Z

Answered: A Copy the same comment lines, by owner, 2026-12-26 22:50 UTC

**Q179 — [#1290 — Guard hooks: refused reads, host plan files, Codex subagent retries](https://github.com/cbartens/bkit/issues/1290): copy the Q178 comment fix into bkit's own installed hook. Routine sign-off.**

Your Q178 A approved correcting the comment at `.bkit/core/.cursor/hooks/bkit-readguard.cjs` lines 14-16. That edit is made in the source. bkit's own installed copy, `.cursor/hooks/bkit-readguard.cjs`, still has the old wording ("Cursor's tool payload carries no subagent marker"). The comment sits in the file header, outside the `bkit:start` / `bkit:end` markers, and `bkit upgrade` only rewrites what is between the markers. So the copy needs the same lines by hand. That's a second protected file, so it needs your yes even though the change is identical.

- **A) Copy the same comment lines into `.cursor/hooks/bkit-readguard.cjs`, byte-identical to the source, comment only.**
- B) Leave the installed copy with the old, wrong comment.

**I recommend A.** It's the same change you approved in Q178, applied to the copy the upgrade can't reach. Header text outside the markers is synced by hand. Consumers' existing copies keep the old comment until a fresh install, which changes no behaviour.

**What it holds up:** #1290's Group 4 commit and its whole-feature check.

```text
Q179 A
```

## Issue comment — posted 2026-12-26T22:37:38.000Z

### Plan revision: two more approved comment edits

The plan `docs/plans/202612/1290-guard-hooks-refused-plan.md` changed as follows:

- **Sensitive-file changes, new item (8):** `.bkit/core/.cursor/hooks/bkit-readguard.cjs` header comment (lines 14-17), comment only. It no longer says Cursor's payload carries no subagent marker. It now says a Cursor subagent's calls carry their own `conversation_id` and `session_id` plus `parent_agent_id`, which matches the Cursor probe. Approved by the owner ("178 A", 26 December 2026).
- **Sensitive-file changes, new item (9):** the same comment lines copied by hand into this repo's installed copy, `.cursor/hooks/bkit-readguard.cjs`. The upgrade only rewrites the managed block, so it leaves the header alone. Approved by the owner ("Q179 A", 26 December 2026).
- **Task 6:** one new UPDATE line for these two edits. No task was renumbered or dropped.
- **Decision 3 (Task 6, live Antigravity `/swarm` check):** accepted by the owner ("177 A"). The plan-file exemption ships proven by its fixture test, without a check in the live desktop app.

Done in commit `7eb069d9f` (local feature branch). The header of both files is identical, `bkit check` reports no drift, and the integration tests in `readguard-parity.integration.test.ts` pass (142 of 142). Please review this revision.

## Plan — docs/plans/202612/1290-guard-hooks-refused-plan.md — last committed 2026-12-26T22:40:14.000Z

# Guard hooks: refused reads, host plan files, Codex subagent retries Implementation Plan

## Context

Field tests on Claude, Antigravity and Codex (#1282) found three defects in bkit's shared guard hooks: ReadGuard logs a read that guardrails refused, GateGuard holds a host's own plan file, and a Codex subagent uses up its parent's refused-once hold. Owner decisions Q29 A (22 December 2026) and Q104 A (24 December 2026) approve the scope, the limits and the revised Task 1 probe rules.

**Related Issues:**

- #1290 — Guard hooks: refused reads, host plan files, Codex subagent retries — https://github.com/cbartens/bkit/issues/1290
- #1282 — Ship aligned smooth-run host settings across all five hosts — https://github.com/cbartens/bkit/issues/1282
- #1143 — Guard: refuse once instead of asking; manager reviews retries — https://github.com/cbartens/bkit/issues/1143

## Narrative

An agent that reads `.env` on any host is refused once, retries, and the retry runs, with no repeat-read note or refusal in between. Claude plan mode and the Antigravity coordinator write their own plan files without a GateGuard hold, and every other edit outside the repository is still held once. A Codex subagent's first `cat .env` is held even after its parent's identical call was held.

## Success Criteria

- On every host, a read that a bkit guard refused is never logged as read, so its identical retry gets no repeat-read note and no repeat-read refusal.
- On Antigravity, an agent reads `.env` in at most two calls: one refusal, then the run continues.
- GateGuard does not hold a host's own plan file (Claude plan mode under `~/.claude/plans/`, the Antigravity coordinator `plan.json`), and still holds every other edit outside the repository.
- A Codex subagent's first refused-once call is held even after its parent's identical call was held, and the parent's own retry still runs.

## Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `.env` read on Antigravity: refused, then retried | Retry runs; ReadGuard logs nothing for `.env`; no third call needed |
| `id_rsa` read (hard deny) | Refused every time; ReadGuard logs nothing |
| Same ordinary file read twice | ReadGuard still flags the second read on every host |
| `.env.example` read twice | Treated as an ordinary file and flagged on the repeat (`secretFileKind` returns null for it) |
| Claude plan mode writes `~/.claude/plans/x.md` | No GateGuard hold |
| Claude with `plansDirectory: "./plans"` | Plan file is inside the repo, so no edit-tier hold applies anyway |
| Agent edits `~/.bashrc` or another out-of-repo file | Still held once |
| Antigravity coordinator writes its `plan.json` | No GateGuard hold |
| Codex parent's `cat .env` held, then a `spawn_agent` subagent runs `cat .env` | Subagent's call is held once |
| Codex parent repeats its own held `cat .env` | Runs, as today |
| OpenCode | Its ReadGuard bundles the same engine and shell-lex part, so `.env` reads stop being logged there too; nothing else changes |

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A `.env` or key-file read is never written to the read log, on each host's ReadGuard | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 2 |
| An ordinary repeated read (and a repeated `.env.example` read) is still flagged on each host | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 2 |
| Antigravity guardrails then ReadGuard on `.env`: the second identical call is allowed by both | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 2 |
| `editTier` returns no tier for the host's plan file and `refuse-once` for other out-of-repo paths | Integration | `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` | 3 |
| Plan-file exemption holds per host and nowhere else | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 3 |
| Codex subagent payload is held after the parent's hold; the parent's retry runs | Integration | `.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts` | 4 |
| A Codex subagent's read log is separate from its parent's | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 4 |
| A Codex subagent gets its own first-edit checklist and edit-tier hold | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 4 |
| A Cursor subagent's first refused-once call is held after the parent's hold (only if Task 1 proves a stable Cursor discriminator) | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 5 |
| A repeated `.env.example` read is still flagged on each host | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 7 |
| Other out-of-repo edits on Claude are still held once | Integration | `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` | 8 |
| The Codex parent's identical retry still runs | Integration | `.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts` | 9 |
| Antigravity's swarm `plan.json` write is not held | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 10 |
| A Cursor subagent's first refused-once call is held after the parent's hold (only if Task 11 records a stable Cursor subagent field) | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 12 |

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| The OpenCode plugin defects: #1288 (read path, repo cwd, compaction) and #1287 (subagents override rules, `opencode api` self-approves) | Exempt: separate plugin defects | #1288, #1287 |
| Antigravity `/swarm` workers skip workspace-plugin hooks (App 2.41.3) | Exempt: a host defect | #1283 — Close host parity gaps and gate them pre-release |
| How a refused-once hold is shown or reviewed | Exempt: display and review, not the hold key | #1143 |

## Breaking Changes & Naming Review

No breaking changes. Upgraded hook files change behaviour only on the three paths above. No new names: `secretFileKind` and its helpers move between two existing shared parts.

**Sensitive-file changes:** Approved by the owner (Q29 A, 22 December 2026; Q104 A; Q150 A, 26 December 2026). Only these changes: (1) `.bkit/core/hooks/guardrails-tiers.js` and `.bkit/core/hooks/shell-lex.js`: share the unchanged `secretFileKind` classification and its required helpers (Task 2); (2) `.bkit/core/hooks/readguard-engine.js`: skip `env` and `key` targets before recording them; hard denials and normal repeat detection, including example files, stay (Task 2); (3) `.bkit/core/hooks/gateguard-engine.js`: exempt only real paths under Claude's own `~/.claude/plans/` on Claude and the verified Antigravity coordinator plan path on Antigravity; no blanket filename exemption (Task 3); (4) `.bkit/core/.codex/hooks/bkit-guardrails.cjs`, `.bkit/core/.codex/hooks/bkit-readguard.cjs` and `.bkit/core/.codex/hooks/bkit-gateguard.cjs`: key the hold by the parent/child field Task 1 verifies; no guessed turn key (Task 4); (5) `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`: the same change, only if Task 1 proves Cursor shares `conversation_id` and exposes a stable discriminator (Task 5); (6) `.bkit/version` hashes and each host's installed copies of the three named hooks (Claude, Cursor, Codex, Antigravity, OpenCode): regenerated only through `pnpm build` and `bkit upgrade`, never edited by hand (Q29 A item 4; Task 6); (7) `.bkit/core/hooks/guardrails-read.js` line 4 header comment: change "Needs `secretFileKind` from `guardrails-tiers.js` above it" to "Needs `secretFileKind` from `shell-lex.js` above it", with its regenerated hook copies and `.bkit/version` hashes through build and upgrade only; Approved by the owner (Q165 A, 26 December 2026) (Task 2); (8) `.bkit/core/.cursor/hooks/bkit-readguard.cjs` line 14 header comment, comment only and no code change: replace "Cursor's tool payload carries no subagent marker" with the probed fact that a Cursor subagent's calls carry their own `conversation_id` and `session_id` plus `parent_agent_id`, with its installed copy and `.bkit/version` hashes through build and upgrade only; Approved by the owner ("178 A", given in the manager's chat, 26 December 2026) (Task 6); (9) `.cursor/hooks/bkit-readguard.cjs`, the bkit repo's installed copy: copy the corrected header comment lines 14-17 from `.bkit/core/.cursor/hooks/bkit-readguard.cjs` byte-identical, comment only, because the upgrade rewrites only the managed block; Approved by the owner ("Q179 A", given in the manager's chat, 26 December 2026) (Task 6).

**Limits (Q29 A):** keep normal duplicate handling and hard denials, including repeat detection on example files. Use only confirmed host paths and stable identifiers the host already supplies: no filename-wide exemption, guessed identity, guessed turn key (`turn_id` changes every turn and could hold the parent's own retry), new identity store or permanent probes. Probes use disposable, synthetic data in a scratch consumer, and the instrumentation is removed after recording. No hand edits to installed copies. If a host path or stable identity is not proven, stop the affected work for a new decision. Stop if live checks are unavailable or broader edits would be needed. No test exceptions.

## Alternative Approaches & Recommendations

- **Smallest fix (taken):** one `secretFileKind` check in `repeatReadAdvice`, one plan-path exemption in `editTier`, and one extra key part in the Codex hooks after a live probe. It leaves out a post-tool read log. It gives up repeat-read notes on `.env` files, which are short and which guardrails already warns about. (`Decision order` step 2, Q29 A; goals `Runs finish unattended`, `Agents mean well`.)
- **Rejected: log reads after they run** with a post-tool hook on each host, or have ReadGuard read the refused-once hold store. Both add a moving part per host, and ReadGuard and guardrails may run in parallel without seeing each other's verdict (`Fewer tokens`, `One home per fact`).
- **Rejected: key Codex holds per `turn_id`.** It changes every turn and could hold the parent's own retry (Q29 A: no guessed turn key).
- **If Task 1 finds no stable Codex subagent field** `[check this first]`: the build stops and reports. Recommendation for the owner: leave Codex keyed per session, write the gap down in `.bkit/core/.bkit/providers.md`, and report it to Codex (`Decision order` step 7: no option fixes it from bkit's side).
- **Plan-file exemption scope** `[check this first]`: the Claude exemption covers `~/.claude/plans/` only. A `plansDirectory` inside the repo needs none, and Claude's docs say an outside-the-project `plansDirectory` falls back to `~/.claude/plans`.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — shared hook source and per-host drivers | `docs/architecture.md` component table ("Project commands and hooks", "Shared hook source and host-specific hook drivers") | covered | None |
| technology | `docs/technology.md` | no — plain Node scripts, no new dependency or tool | `docs/technology.md` (runtime and test tables) | covered | None |
| security | `docs/security.md` | yes — guard hooks and protected files | `docs/security.md` § Shell-Edit Inspection (GateGuard hooks); `.agents/rules.md` § Threat model | covered | None; no new route, secret or input |
| testing | `docs/testing.md` | yes — integration tests spawn the generated hooks | `docs/testing.md` § Which tier does a behaviour need?, § Test first, and the hook test-file rows | covered | Task 6 updates the rows of the five touched test files |
| providers | `.bkit/providers.md` (source `.bkit/core/.bkit/providers.md`) | yes — records ReadGuard, GateGuard and subagent dedup facts per host | `.bkit/core/.bkit/providers.md` § ReadGuard, § Guardrails table rows, dedup lines | covered | Tasks 1 to 5 update it |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| ReadGuard skips secret files | `.bkit/core/hooks/readguard-engine.js` | `rg -n "secretFileKind\|mayNameKeyFile"` across `.bkit/core`; read `repeatReadAdvice`; `docs/capabilities.md` not consulted for hook parts | `secretFileKind` in `.bkit/core/hooks/guardrails-tiers.js` already classifies `env` and `key` for the guardrails Read gate | EXTEND | Call the existing classifier in `repeatReadAdvice`; move its definition and helpers (`mayNameKeyFile`, `PRIVATE_KEY_RE`, `KEY_NAME_SAMPLES`, `PLAIN_NAME_SAMPLES`, `globSource`, `globClassSource`) into `.bkit/core/hooks/shell-lex.js`, the part every guardrails and ReadGuard hook already splices, so there is one source and no copy |
| Host plan-file exemption | `.bkit/core/hooks/gateguard-engine.js` | `rg -n "editTier\|isScratchPath"`; read both | `isScratchPath` already exempts scratch paths by real-path comparison | EXTEND | Add a host-aware plan-file check beside `editTier`, reusing `editRealPath` and the same comparison |
| Per-agent hold key for Codex | `.bkit/core/.codex/hooks/bkit-guardrails.cjs`, `bkit-readguard.cjs`, `bkit-gateguard.cjs` | `rg -n "dedupKey\|agent_id"` across `.bkit/core/hooks` and the host hook sources | `dedupKey(sessionId, agentId)` in `gateguard-engine.js` already narrows a key to one agent (Claude uses it) | EXTEND | Feed the Task 1 discriminator through the existing `agentId` parameter; no new key function |
| Per-agent hold key for Cursor (conditional) | `.bkit/core/.cursor/hooks/bkit-guardrails.cjs` | same search | same `dedupKey` | EXTEND | Same, only if Task 1 proves a stable Cursor discriminator |
| Recorded host facts | `.bkit/core/.bkit/providers.md` | read § ReadGuard and the dedup lines | the existing sections | EXTEND | Add the probe results and the new behaviour to the lines that already state them |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Probe the hosts, then stop ReadGuard and GateGuard tripping over guardrails and plan files, and key Codex and Cursor holds per agent

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Probe the live payloads the fixes depend on — gaps carried by TASK 10, TASK 11
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: in a scratch consumer, with synthetic data only, run a payload-logging hook in Codex CLI with a `spawn_agent` subagent and record which `PreToolUse` field differs from the parent's and stays the same for one agent across turns (for example `transcript_path`); a field that changes every turn (`turn_id`) does not count; record it under § ReadGuard Gaps and the Codex dedup line (`- Codex: tool payloads carry the parent's session_id …`)
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: in a scratch consumer, with synthetic data only, record in Antigravity App `/swarm` the absolute path of the coordinator's `plan.json`
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: in a scratch consumer, with synthetic data only, record in Cursor whether a `Task` subagent's hook payload carries the parent's `conversation_id`, and whether it carries a field that stays the same for that subagent across turns
  - **DONE WHEN:** the three facts are recorded in `.bkit/core/.bkit/providers.md` with host versions; no logging hook is left in the scratch consumer; if no stable Codex subagent field exists, the build stops and reports (Open Questions below)
  - **TEST FIRST:** n/a — live host probe and a docs change; no code changes

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** ReadGuard skips secret files
  - **UPDATE:** `.bkit/core/hooks/shell-lex.js`: receive `secretFileKind`, `mayNameKeyFile`, `PRIVATE_KEY_RE`, `KEY_NAME_SAMPLES`, `PLAIN_NAME_SAMPLES`, `globSource` and `globClassSource` unchanged from `guardrails-tiers.js`
  - **UPDATE:** `.bkit/core/hooks/guardrails-tiers.js`: remove those definitions (their callers in this file keep working, because `shell-lex.js` is spliced before it in every guardrails hook)
  - **UPDATE:** `repeatReadAdvice` in `.bkit/core/hooks/readguard-engine.js`: skip any target that `secretFileKind` classifies as `env` or `key`, before it reaches the read log (`log.files[target.file] = …`); update its doc comment ("Records every trackable target")
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § ReadGuard says a `.env` or key-file read is never logged, so guardrails' refusal and ReadGuard no longer block each other's retry; update the Antigravity `read_file .env` gap sentence in the Secret files row of § Guardrails
  - **READ:** `.bkit/core/hooks/guardrails-read.js`: the Read-tool secret gate that shares `secretFileKind`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the tests below pass on all five hosts; `readguard-parity.integration.test.ts` also still passes its ordinary repeated-read and `.env.example` repeat cases (Derived Test Matrix row 2, which passes before and after); `guardrails-tiers.test.ts`, `guardrails-tiers.integration.test.ts`, `guardrails-parity.integration.test.ts` and `guardrails-cursor.integration.test.ts` still pass (a test that loads `guardrails-tiers.js` without `shell-lex.js` is fixed); no copy of `secretFileKind` exists outside `shell-lex.js`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `a secret-file read is never logged as read` fails on the second identical `.env` or key-file read still getting a repeat note
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `the identical .env retry passes guardrails and ReadGuard` fails on ReadGuard refusing the retry as a repeat read

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** GateGuard lets the host write its own plan file — gaps carried by TASK 8
  - **UPDATE:** `editTier` in `.bkit/core/hooks/gateguard-engine.js`: take `host`, and return no tier when `host` is `claude` and the real path is under `~/.claude/plans/`, or `host` is `antigravity` and the path is the coordinator `plan.json` Task 1 recorded; every other outside-repo path stays `refuse-once`; if Task 1 recorded no verified Antigravity path, leave Antigravity unchanged and report it for a new decision
  - **UPDATE:** `editTierGate` in `.bkit/core/hooks/gateguard-engine.js`: pass its `host` argument on to `editTier`
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the GateGuard row of § Guardrails (the sentence saying the outside-repo hold also refuses the host's own plan files) and the matching line "Only a file under the repo-root `tmp/` …": state the two exemptions
  - **READ:** `isScratchPath` in `.bkit/core/hooks/gateguard-engine.js`: the existing real-path comparison (with `editRealPath`) to reuse
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the tests below pass; `gateguard-claude.integration.test.ts` `other out-of-repo edits are still held once` still passes (Derived Test Matrix row 4, passes before and after); `gateguard-cursor.integration.test.ts` and `gateguard-opencode.test.ts` still pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` `plan-mode write under ~/.claude/plans is not held` fails on the write being refused with "lies outside the repository"
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `each host exempts only its own plan file` fails on Claude's `~/.claude/plans/x.md` write being held once

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Key Codex refused-once holds per agent
  - **UPDATE:** `.bkit/core/.codex/hooks/bkit-guardrails.cjs`: pass the stable subagent field Task 1 recorded as the agent part of the hold key, so `decideShell(cmd, ctx, payload.session_id)` and the refuse-once `holdOrRetry("guardrails", session, …)` hold use `dedupKey(payload.session_id, <agent>)`, where `<agent>` is `payload.agent_id` or that field
  - **UPDATE:** `.bkit/core/.codex/hooks/bkit-readguard.cjs`: use the same agent part in the ReadGuard call, and fix its header comment that says a Codex subagent sees the parent's reads
  - **UPDATE:** `.bkit/core/.codex/hooks/bkit-gateguard.cjs`: use the same agent part in `dedupKey(payload.session_id, payload.agent_id)` and the `editTierGate` call, and fix its header comment that says a Codex subagent is not told apart from its parent
  - **UPDATE:** `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts`: rename the test `only Claude separates a subagent sharing its parent's session id` to match the new Codex behaviour (it asserts Claude only)
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the Codex dedup line, § ReadGuard Gaps, the Codex row of the live-check table (`A spawn_agent subagent shares its parent's session id …`) and the Refused once sentence of the Shell / destructive row ("Codex and Cursor on the session")
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the tests below pass; `codex-hook-commands.integration.test.ts` `the parent's identical retry still runs` still passes (Derived Test Matrix row 6, passes before and after); if Task 1 found no stable field, nothing is changed and the build stops and reports
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts` `a subagent's first cat .env is held after the parent's hold` fails on the subagent's `cat .env` running with no hold
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `a Codex subagent's read log is separate from its parent's` fails on the subagent being noted for the parent's read
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `a Codex subagent gets its own first-edit checklist` fails on the subagent's first edit getting no checklist after the parent's

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Key Cursor refused-once holds per agent, only if proven — gaps carried by TASK 12
  - **UPDATE:** `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`: add the stable discriminator Task 1 recorded to the `decideShell` hold key and to the three `payload.session_id || payload.conversation_id` keys (`decideShell`, `decideRead` calls); applies only if Task 1 shows Cursor `Task` subagents share their parent's `conversation_id` and expose a stable discriminator; otherwise make no code change, write the finding in `.bkit/core/.bkit/providers.md`, and stop and report for a new decision
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the Cursor dedup line and § ReadGuard Gaps, matching the outcome
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the test below passes and `guardrails-cursor.integration.test.ts` otherwise still passes; or Task 1 proved no Cursor discriminator, providers.md records it and no code changed
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `a subagent's first cat .env is held after the parent's hold` fails on the subagent's `cat .env` running with no hold

<!-- bkit:task 5 end -->
<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Close the group 1 verify gaps and probe Cursor

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Prove example files keep repeat-read notes, and fix the guardrails-read header
  - **UPDATE:** `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts`: add a case that reads `.env.example` twice on every host in `HOSTS` and expects the repeat-read note on the second read
  - **UPDATE:** `.bkit/core/hooks/guardrails-read.js`: line 4 header comment, change "Needs `secretFileKind` from `guardrails-tiers.js` above it" to "Needs `secretFileKind` from `shell-lex.js` above it"; nothing else in the file changes (owner, Q165 A)
  - **DONE WHEN:** the test below passes on every host; `guardrails-read.js` differs from its committed content only on line 4
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `a repeated .env.example read is still flagged on each host` fails on the second `.env.example` read getting no repeat-read note

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Prove other outside-repo edits on Claude stay held once
  - **UPDATE:** `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts`: add the named test: a Claude write outside the repo and outside `~/.claude/plans/` is refused once with "lies outside the repository", and its identical retry runs
  - **DONE WHEN:** the test below passes, and `plan-mode write under ~/.claude/plans is not held` still passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` `other out-of-repo edits are still held once` fails on an outside-repo write that is not under `~/.claude/plans/` running with no hold

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [x] **TASK 9:** Prove the Codex parent's identical retry still runs
  - **UPDATE:** `.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts`: add the named test: the parent's `cat .env` (no `agent_id`) is held once and its identical retry is not denied
  - **DONE WHEN:** the test below passes, and `a subagent's first cat .env is held after the parent's hold` still passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts` `the parent's identical retry still runs` fails on the parent's identical `cat .env` retry being denied

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [x] **TASK 10:** GateGuard lets the Antigravity swarm coordinator write its own plan file
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: in § Subagent payload probes, record for Antigravity App 2.41.3 that the `/swarm` coordinator creates and rewrites `<app data dir>/brain/<conversation-id>/.system_generated/swarm/plan.json`, where `<app data dir>` is `ANTIGRAVITY_APP_DATA_DIR` with fallback `~/.gemini/antigravity` (verified on disk in five real conversations, and reported by the coordinator's `swarm_pane` skill)
  - **UPDATE:** `isHostPlanFile` in `.bkit/core/hooks/gateguard-engine.js`: on the `antigravity` host only, return true when the real path is exactly `<app data dir>/brain/<one path segment>/.system_generated/swarm/plan.json`; every other path under the app data dir, and every other host, stays as it is
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the GateGuard row of § Guardrails and the line "Only a file under the repo-root `tmp/` …": state the Antigravity exemption next to Claude's
  - **DONE WHEN:** the test below passes; a write to another file under `<app data dir>/brain/` on Antigravity is still refused once; `each host exempts only its own plan file` and `gateguard-claude.integration.test.ts` still pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `Antigravity's swarm plan.json write is not held` fails on the write to `<app data dir>/brain/<conversation-id>/.system_generated/swarm/plan.json` being refused with "lies outside the repository"

<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->

- [x] **TASK 11:** Probe Cursor's subagent hook payload live
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: in a scratch workspace outside this repo, with dummy files only, add a payload-logging hook to `.cursor/hooks.json` for `preToolUse` and `beforeShellExecution`, then run `cursor-agent -p` with a prompt that starts one `Task` subagent running one shell command; compare the parent's and the subagent's payloads and record, with the `cursor-agent` version, whether they share `conversation_id` and which field stays the same for one subagent across its calls; record it in § Subagent payload probes; delete the scratch workspace and the logging hook afterwards
  - **DONE WHEN:** providers.md records one of three outcomes with the version and payload evidence: a stable subagent field (name it), proof that no field tells them apart, or that `cursor-agent` does not fire `.cursor/hooks.json` at all; no scratch workspace or logging hook is left; if the hooks do not fire, the build stops and reports for a new decision
  - **TEST FIRST:** n/a — live host probe and a docs change; no code changes

<!-- bkit:task 11 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Key Cursor holds per agent from the probe's result

<!-- bkit:task 12 start -->

- [x] **TASK 12:** Key Cursor refused-once holds per agent, from Task 11's result
  - **UPDATE:** `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`: if Task 11 recorded a stable subagent field, add it to the `decideShell` hold key and to the three `payload.session_id || payload.conversation_id` keys (`decideShell`, `decideRead` calls); if Task 11 proved no field tells them apart, make no code change
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the Cursor dedup line and § ReadGuard Gaps, matching the outcome
  - **DEPENDS ON:** 11
  - **DONE WHEN:** with a recorded field: the test below passes and `guardrails-cursor.integration.test.ts` otherwise still passes; with proof of no field: providers.md records the proof and no code changed
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `a subagent's first cat .env is held after the parent's hold` fails on the subagent's `cat .env` running with no hold (only if Task 11 recorded a stable subagent field)

<!-- bkit:task 12 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Mirrors, dogfood and live re-check

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Regenerate mirrors, refresh test docs and re-check live
  - **UPDATE:** `dist/cli.js`: run `pnpm build && git add dist/`, then `pnpm tsx .bkit/core/engine/cli.ts upgrade`, once; the upgrade regenerates every host's ReadGuard, GateGuard and guardrails mirror, the provider guide and the `.bkit/version` hashes for Claude, Cursor, Codex, Antigravity and OpenCode; no hand edits to installed copies
  - **UPDATE:** `docs/testing.md`: the rows for `gateguard-claude`, `gateguard-parity`, `codex-hook-commands`, `readguard-parity`, `guardrails-antigravity` and (if touched) `guardrails-cursor` integration test files, with the new behaviours
  - **UPDATE:** `.bkit/core/.cursor/hooks/bkit-readguard.cjs`: line 14 header comment only, per Sensitive-file change (8); then re-run `pnpm build` and the upgrade so the installed copy and `.bkit/version` follow; then copy the same comment lines by hand into `.cursor/hooks/bkit-readguard.cjs` per Sensitive-file change (9)
  - **UPDATE:** `.bkit/version`: re-pinned by the upgrade run; then, on a fresh scratch consumer, repeat the three field steps with synthetic data (Claude plan mode, Antigravity CLI `.env` read, Codex `spawn_agent` `cat .env`) and remove any instrumentation afterwards
  - **DEPENDS ON:** 2, 3, 4, 5, 7, 8, 9, 10, 11, 12
  - **DONE WHEN:** Claude plans without a GateGuard hold, Antigravity reads `.env` in two calls, an Antigravity `/swarm` coordinator writes its `plan.json` without a GateGuard hold, the Codex subagent's first `cat .env` is held, and `bkit check` reports no mirror drift
  - **TEST FIRST:** n/a — mirror refresh, docs and live host checks; the code is covered by Tasks 2 to 5

<!-- bkit:task 6 end -->
<!-- bkit:group 4 end -->
