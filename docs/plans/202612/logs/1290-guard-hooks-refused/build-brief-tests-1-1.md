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
  - TASK 2: ReadGuard skips secret files — open
  - TASK 3: GateGuard lets the host write its own plan file — open
  - TASK 4: Key Codex refused-once holds per agent — open
  - TASK 5: Key Cursor refused-once holds per agent, only if proven — open
- Group 2: Mirrors, dogfood and live re-check — next
  - TASK 6: Regenerate mirrors, refresh test docs and re-check live — open

## The work

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** ReadGuard skips secret files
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

- [ ] **TASK 3:** GateGuard lets the host write its own plan file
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

- [ ] **TASK 4:** Key Codex refused-once holds per agent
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
| A `.env` or key-file read is never written to the read log, on each host's ReadGuard | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 2 |
| An ordinary repeated read (and a repeated `.env.example` read) is still flagged on each host | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 2 |
| Antigravity guardrails then ReadGuard on `.env`: the second identical call is allowed by both | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 2 |
| `editTier` returns no tier for the host's plan file and `refuse-once` for other out-of-repo paths | Integration | `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` | 3 |
| Plan-file exemption holds per host and nowhere else | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 3 |
| Codex subagent payload is held after the parent's hold; the parent's retry runs | Integration | `.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts` | 4 |
| A Codex subagent's read log is separate from its parent's | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 4 |
| A Codex subagent gets its own first-edit checklist and edit-tier hold | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 4 |
| A Cursor subagent's first refused-once call is held after the parent's hold (only if Task 1 proves a stable Cursor discriminator) | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 5 |
