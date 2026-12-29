# Brief: group 4 — Mirrors, dogfood and live re-check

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
- Group 2: Close the group 1 verify gaps and probe Cursor — done
  - TASK 7: Prove example files keep repeat-read notes, and fix the guardrails-read header — done
  - TASK 8: Prove other outside-repo edits on Claude stay held once — done
  - TASK 9: Prove the Codex parent's identical retry still runs — done
  - TASK 10: GateGuard lets the Antigravity swarm coordinator write its own plan file — done
  - TASK 11: Probe Cursor's subagent hook payload live — done
- Group 3: Key Cursor holds per agent from the probe's result — done
  - TASK 12: Key Cursor refused-once holds per agent, from Task 11's result — done
- Group 4: Mirrors, dogfood and live re-check — this group
  - TASK 6: Regenerate mirrors, refresh test docs and re-check live — open

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Regenerate mirrors, refresh test docs and re-check live
  - **UPDATE:** `dist/cli.js`: run `pnpm build && git add dist/`, then `pnpm tsx .bkit/core/engine/cli.ts upgrade`, once; the upgrade regenerates every host's ReadGuard, GateGuard and guardrails mirror, the provider guide and the `.bkit/version` hashes for Claude, Cursor, Codex, Antigravity and OpenCode; no hand edits to installed copies
  - **UPDATE:** `docs/testing.md`: the rows for `gateguard-claude`, `gateguard-parity`, `codex-hook-commands`, `readguard-parity`, `guardrails-antigravity` and (if touched) `guardrails-cursor` integration test files, with the new behaviours
  - **UPDATE:** `.bkit/version`: re-pinned by the upgrade run; then, on a fresh scratch consumer, repeat the three field steps with synthetic data (Claude plan mode, Antigravity CLI `.env` read, Codex `spawn_agent` `cat .env`) and remove any instrumentation afterwards
  - **DEPENDS ON:** 2, 3, 4, 5, 7, 8, 9, 10, 11, 12
  - **DONE WHEN:** Claude plans without a GateGuard hold, Antigravity reads `.env` in two calls, an Antigravity `/swarm` coordinator writes its `plan.json` without a GateGuard hold, the Codex subagent's first `cat .env` is held, and `bkit check` reports no mirror drift
  - **TEST FIRST:** n/a — mirror refresh, docs and live host checks; the code is covered by Tasks 2 to 5

<!-- bkit:task 6 end -->

### Earlier tasks this group depends on

- TASK 2 (group 1, done): ReadGuard skips secret files — `.bkit/core/hooks/shell-lex.js`, `.bkit/core/hooks/guardrails-tiers.js`, `.bkit/core/hooks/readguard-engine.js`, `.bkit/core/.bkit/providers.md`
- TASK 3 (group 1, done): GateGuard lets the host write its own plan file — gaps carried by TASK 8 — `.bkit/core/hooks/gateguard-engine.js`, `.bkit/core/.bkit/providers.md`
- TASK 4 (group 1, done): Key Codex refused-once holds per agent — `.bkit/core/.codex/hooks/bkit-guardrails.cjs`, `.bkit/core/.codex/hooks/bkit-readguard.cjs`, `.bkit/core/.codex/hooks/bkit-gateguard.cjs`, `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts`, `.bkit/core/.bkit/providers.md`
- TASK 5 (group 1, done): Key Cursor refused-once holds per agent, only if proven — gaps carried by TASK 12 — `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`, `.bkit/core/.bkit/providers.md`
- TASK 7 (group 2, done): Prove example files keep repeat-read notes, and fix the guardrails-read header — `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts`, `.bkit/core/hooks/guardrails-read.js`
- TASK 8 (group 2, done): Prove other outside-repo edits on Claude stay held once — `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts`
- TASK 9 (group 2, done): Prove the Codex parent's identical retry still runs — `.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts`
- TASK 10 (group 2, done): GateGuard lets the Antigravity swarm coordinator write its own plan file — `.bkit/core/.bkit/providers.md`, `.bkit/core/hooks/gateguard-engine.js`
- TASK 11 (group 2, done): Probe Cursor's subagent hook payload live — `.bkit/core/.bkit/providers.md`
- TASK 12 (group 3, done): Key Cursor refused-once holds per agent, from Task 11's result — `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`, `.bkit/core/.bkit/providers.md`
