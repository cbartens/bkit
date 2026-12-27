# Brief: group 1 — Probe the hosts, then stop ReadGuard and GateGuard tripping over guardrails and plan files, and key Codex and Cursor holds per agent (tests)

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

**Sensitive-file changes:** Approved by the owner (Q29 A, 22 December 2026; Q104 A; Q150 A, 26 December 2026). Only these changes: (1) `.bkit/core/hooks/guardrails-tiers.js` and `.bkit/core/hooks/shell-lex.js`: share the unchanged `secretFileKind` classification and its required helpers (Task 2); (2) `.bkit/core/hooks/readguard-engine.js`: skip `env` and `key` targets before recording them; hard denials and normal repeat detection, including example files, stay (Task 2); (3) `.bkit/core/hooks/gateguard-engine.js`: exempt only real paths under Claude's own `~/.claude/plans/` on Claude and the verified Antigravity coordinator plan path on Antigravity; no blanket filename exemption (Task 3); (4) `.bkit/core/.codex/hooks/bkit-guardrails.cjs`, `.bkit/core/.codex/hooks/bkit-readguard.cjs` and `.bkit/core/.codex/hooks/bkit-gateguard.cjs`: key the hold by the parent/child field Task 1 verifies; no guessed turn key (Task 4); (5) `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`: the same change, only if Task 1 proves Cursor shares `conversation_id` and exposes a stable discriminator (Task 5); (6) `.bkit/version` hashes and each host's installed copies of the three named hooks (Claude, Cursor, Codex, Antigravity, OpenCode): regenerated only through `pnpm build` and `bkit upgrade`, never edited by hand (Q29 A item 4; Task 6).

## Where it fits

- Group 1: Probe the hosts, then stop ReadGuard and GateGuard tripping over guardrails and plan files, and key Codex and Cursor holds per agent — this group
  - TASK 1: Probe the live payloads the fixes depend on — no tests to write (code step still open)
  - TASK 2: ReadGuard skips secret files — no tests to write (code step still open)
  - TASK 3: GateGuard lets the host write its own plan file — no tests to write (code step still open)
  - TASK 4: Key Codex refused-once holds per agent — no tests to write (code step still open)
  - TASK 5: Key Cursor refused-once holds per agent, only if proven — open
- Group 2: Mirrors, dogfood and live re-check — next
  - TASK 6: Regenerate mirrors, refresh test docs and re-check live — open

## The work

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Key Cursor refused-once holds per agent, only if proven
  - **UPDATE:** `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`: add the stable discriminator Task 1 recorded to the `decideShell` hold key and to the three `payload.session_id || payload.conversation_id` keys (`decideShell`, `decideRead` calls); applies only if Task 1 shows Cursor `Task` subagents share their parent's `conversation_id` and expose a stable discriminator; otherwise make no code change, write the finding in `.bkit/core/.bkit/providers.md`, and stop and report for a new decision
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the Cursor dedup line and § ReadGuard Gaps, matching the outcome
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the test below passes and `guardrails-cursor.integration.test.ts` otherwise still passes; or Task 1 proved no Cursor discriminator, providers.md records it and no code changed
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `a subagent's first cat .env is held after the parent's hold` fails on the subagent's `cat .env` running with no hold

<!-- bkit:task 5 end -->

### Earlier tasks this group depends on

- TASK 1 (group 1, no tests to write (code step still open)): Probe the live payloads the fixes depend on — `.bkit/core/.bkit/providers.md`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A Cursor subagent's first refused-once call is held after the parent's hold (only if Task 1 proves a stable Cursor discriminator) | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 5 |
