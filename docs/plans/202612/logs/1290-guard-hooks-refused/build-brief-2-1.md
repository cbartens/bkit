# Brief: group 2 — Close the group 1 verify gaps and probe Cursor

Plan: Guard hooks: refused reads, host plan files, Codex subagent retries Implementation Plan

## Why and what

### Context

Field tests on Claude, Antigravity and Codex (#1282) found three defects in bkit's shared guard hooks: ReadGuard logs a read that guardrails refused, GateGuard holds a host's own plan file, and a Codex subagent uses up its parent's refused-once hold. Owner decisions Q29 A (22 December 2026) and Q104 A (24 December 2026) approve the scope, the limits and the revised Task 1 probe rules.

**Related Issues:**

- #1290 — Guard hooks: refused reads, host plan files, Codex subagent retries — https://github.com/cbartens/bkit/issues/1290
- #1282 — Ship aligned smooth-run host settings across all five hosts — https://github.com/cbartens/bkit/issues/1282
- #1143 — Guard: refuse once instead of asking; manager reviews retries — https://github.com/cbartens/bkit/issues/1143

### Narrative

An agent that reads `.env` on any host is refused once, retries, and the retry runs, with no repeat-read note or refusal in between. Claude plan mode and the Antigravity coordinator write their own plan files without a GateGuard hold, and every other edit outside the repository is still held once. A Codex subagent's first `cat .env` is held even after its parent's identical call was held.

### Success Criteria

- On every host, a read that a bkit guard refused is never logged as read, so its identical retry gets no repeat-read note and no repeat-read refusal.
- On Antigravity, an agent reads `.env` in at most two calls: one refusal, then the run continues.
- GateGuard does not hold a host's own plan file (Claude plan mode under `~/.claude/plans/`, the Antigravity coordinator `plan.json`), and still holds every other edit outside the repository.
- A Codex subagent's first refused-once call is held even after its parent's identical call was held, and the parent's own retry still runs.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| The OpenCode plugin defects: #1288 (read path, repo cwd, compaction) and #1287 (subagents override rules, `opencode api` self-approves) | Exempt: separate plugin defects | #1288, #1287 |
| Antigravity `/swarm` workers skip workspace-plugin hooks (App 2.41.3) | Exempt: a host defect | #1283 — Close host parity gaps and gate them pre-release |
| How a refused-once hold is shown or reviewed | Exempt: display and review, not the hold key | #1143 |

### Sensitive-file changes

**Sensitive-file changes:** Approved by the owner (Q29 A, 22 December 2026; Q104 A; Q150 A, 26 December 2026). Only these changes: (1) `.bkit/core/hooks/guardrails-tiers.js` and `.bkit/core/hooks/shell-lex.js`: share the unchanged `secretFileKind` classification and its required helpers (Task 2); (2) `.bkit/core/hooks/readguard-engine.js`: skip `env` and `key` targets before recording them; hard denials and normal repeat detection, including example files, stay (Task 2); (3) `.bkit/core/hooks/gateguard-engine.js`: exempt only real paths under Claude's own `~/.claude/plans/` on Claude and the verified Antigravity coordinator plan path on Antigravity; no blanket filename exemption (Task 3); (4) `.bkit/core/.codex/hooks/bkit-guardrails.cjs`, `.bkit/core/.codex/hooks/bkit-readguard.cjs` and `.bkit/core/.codex/hooks/bkit-gateguard.cjs`: key the hold by the parent/child field Task 1 verifies; no guessed turn key (Task 4); (5) `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`: the same change, only if Task 1 proves Cursor shares `conversation_id` and exposes a stable discriminator (Task 5); (6) `.bkit/version` hashes and each host's installed copies of the three named hooks (Claude, Cursor, Codex, Antigravity, OpenCode): regenerated only through `pnpm build` and `bkit upgrade`, never edited by hand (Q29 A item 4; Task 6); (7) `.bkit/core/hooks/guardrails-read.js` line 4 header comment: change "Needs `secretFileKind` from `guardrails-tiers.js` above it" to "Needs `secretFileKind` from `shell-lex.js` above it", with its regenerated hook copies and `.bkit/version` hashes through build and upgrade only; Approved by the owner (Q165 A, 26 December 2026) (Task 2).

## Where it fits

- Group 1: Probe the hosts, then stop ReadGuard and GateGuard tripping over guardrails and plan files, and key Codex and Cursor holds per agent — done
  - TASK 1: Probe the live payloads the fixes depend on — gaps carried by TASK 10, TASK 11 — done
  - TASK 2: ReadGuard skips secret files — done
  - TASK 3: GateGuard lets the host write its own plan file — gaps carried by TASK 8 — done
  - TASK 4: Key Codex refused-once holds per agent — done
  - TASK 5: Key Cursor refused-once holds per agent, only if proven — gaps carried by TASK 12 — done
- Group 2: Close the group 1 verify gaps and probe Cursor — this group
  - TASK 7: Prove example files keep repeat-read notes, and fix the guardrails-read header — open
  - TASK 8: Prove other outside-repo edits on Claude stay held once — open
  - TASK 9: Prove the Codex parent's identical retry still runs — open
  - TASK 10: GateGuard lets the Antigravity swarm coordinator write its own plan file — open
  - TASK 11: Probe Cursor's subagent hook payload live — open
- Group 3: Key Cursor holds per agent from the probe's result — next
  - TASK 12: Key Cursor refused-once holds per agent, from Task 11's result — open
- Group 4: Mirrors, dogfood and live re-check — later
  - TASK 6: Regenerate mirrors, refresh test docs and re-check live — open

## The work

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Prove example files keep repeat-read notes, and fix the guardrails-read header
  - **UPDATE:** `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts`: add a case that reads `.env.example` twice on every host in `HOSTS` and expects the repeat-read note on the second read
  - **UPDATE:** `.bkit/core/hooks/guardrails-read.js`: line 4 header comment, change "Needs `secretFileKind` from `guardrails-tiers.js` above it" to "Needs `secretFileKind` from `shell-lex.js` above it"; nothing else in the file changes (owner, Q165 A)
  - **DONE WHEN:** the test below passes on every host; `guardrails-read.js` differs from its committed content only on line 4
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `a repeated .env.example read is still flagged on each host` fails on the second `.env.example` read getting no repeat-read note

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Prove other outside-repo edits on Claude stay held once
  - **UPDATE:** `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts`: add the named test: a Claude write outside the repo and outside `~/.claude/plans/` is refused once with "lies outside the repository", and its identical retry runs
  - **DONE WHEN:** the test below passes, and `plan-mode write under ~/.claude/plans is not held` still passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` `other out-of-repo edits are still held once` fails on an outside-repo write that is not under `~/.claude/plans/` running with no hold

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Prove the Codex parent's identical retry still runs
  - **UPDATE:** `.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts`: add the named test: the parent's `cat .env` (no `agent_id`) is held once and its identical retry is not denied
  - **DONE WHEN:** the test below passes, and `a subagent's first cat .env is held after the parent's hold` still passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts` `the parent's identical retry still runs` fails on the parent's identical `cat .env` retry being denied

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** GateGuard lets the Antigravity swarm coordinator write its own plan file
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: in § Subagent payload probes, record for Antigravity App 2.41.3 that the `/swarm` coordinator creates and rewrites `<app data dir>/brain/<conversation-id>/.system_generated/swarm/plan.json`, where `<app data dir>` is `ANTIGRAVITY_APP_DATA_DIR` with fallback `~/.gemini/antigravity` (verified on disk in five real conversations, and reported by the coordinator's `swarm_pane` skill)
  - **UPDATE:** `isHostPlanFile` in `.bkit/core/hooks/gateguard-engine.js`: on the `antigravity` host only, return true when the real path is exactly `<app data dir>/brain/<one path segment>/.system_generated/swarm/plan.json`; every other path under the app data dir, and every other host, stays as it is
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the GateGuard row of § Guardrails and the line "Only a file under the repo-root `tmp/` …": state the Antigravity exemption next to Claude's
  - **DONE WHEN:** the test below passes; a write to another file under `<app data dir>/brain/` on Antigravity is still refused once; `each host exempts only its own plan file` and `gateguard-claude.integration.test.ts` still pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `Antigravity's swarm plan.json write is not held` fails on the write to `<app data dir>/brain/<conversation-id>/.system_generated/swarm/plan.json` being refused with "lies outside the repository"

<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** Probe Cursor's subagent hook payload live
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: in a scratch workspace outside this repo, with dummy files only, add a payload-logging hook to `.cursor/hooks.json` for `preToolUse` and `beforeShellExecution`, then run `cursor-agent -p` with a prompt that starts one `Task` subagent running one shell command; compare the parent's and the subagent's payloads and record, with the `cursor-agent` version, whether they share `conversation_id` and which field stays the same for one subagent across its calls; record it in § Subagent payload probes; delete the scratch workspace and the logging hook afterwards
  - **DONE WHEN:** providers.md records one of three outcomes with the version and payload evidence: a stable subagent field (name it), proof that no field tells them apart, or that `cursor-agent` does not fire `.cursor/hooks.json` at all; no scratch workspace or logging hook is left; if the hooks do not fire, the build stops and reports for a new decision
  - **TEST FIRST:** n/a — live host probe and a docs change; no code changes

<!-- bkit:task 11 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Host plan-file exemption | `.bkit/core/hooks/gateguard-engine.js` | `rg -n "editTier\|isScratchPath"`; read both | `isScratchPath` already exempts scratch paths by real-path comparison | EXTEND | Add a host-aware plan-file check beside `editTier`, reusing `editRealPath` and the same comparison |
| Recorded host facts | `.bkit/core/.bkit/providers.md` | read § ReadGuard and the dedup lines | the existing sections | EXTEND | Add the probe results and the new behaviour to the lines that already state them |
