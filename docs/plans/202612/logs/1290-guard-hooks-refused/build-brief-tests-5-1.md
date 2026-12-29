# Brief: group 5 — Challenge round 1 findings (tests)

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

**Sensitive-file changes:** Approved by the owner (Q29 A, 22 December 2026; Q104 A; Q150 A, 26 December 2026). Only these changes: (1) `.bkit/core/hooks/guardrails-tiers.js` and `.bkit/core/hooks/shell-lex.js`: share the unchanged `secretFileKind` classification and its required helpers (Task 2); (2) `.bkit/core/hooks/readguard-engine.js`: skip `env` and `key` targets before recording them; hard denials and normal repeat detection, including example files, stay (Task 2); (3) `.bkit/core/hooks/gateguard-engine.js`: exempt only real paths under Claude's own `~/.claude/plans/` on Claude and the verified Antigravity coordinator plan path on Antigravity; no blanket filename exemption (Task 3); (4) `.bkit/core/.codex/hooks/bkit-guardrails.cjs`, `.bkit/core/.codex/hooks/bkit-readguard.cjs` and `.bkit/core/.codex/hooks/bkit-gateguard.cjs`: key the hold by the parent/child field Task 1 verifies; no guessed turn key (Task 4); (5) `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`: the same change, only if Task 1 proves Cursor shares `conversation_id` and exposes a stable discriminator (Task 5); (6) `.bkit/version` hashes and each host's installed copies of the three named hooks (Claude, Cursor, Codex, Antigravity, OpenCode): regenerated only through `pnpm build` and `bkit upgrade`, never edited by hand (Q29 A item 4; Task 6); (7) `.bkit/core/hooks/guardrails-read.js` line 4 header comment: change "Needs `secretFileKind` from `guardrails-tiers.js` above it" to "Needs `secretFileKind` from `shell-lex.js` above it", with its regenerated hook copies and `.bkit/version` hashes through build and upgrade only; Approved by the owner (Q165 A, 26 December 2026) (Task 2); (8) `.bkit/core/.cursor/hooks/bkit-readguard.cjs` line 14 header comment, comment only and no code change: replace "Cursor's tool payload carries no subagent marker" with the probed fact that a Cursor subagent's calls carry their own `conversation_id` and `session_id` plus `parent_agent_id`, with its installed copy and `.bkit/version` hashes through build and upgrade only; Approved by the owner ("178 A", given in the manager's chat, 26 December 2026) (Task 6); (9) `.cursor/hooks/bkit-readguard.cjs`, the bkit repo's installed copy: copy the corrected header comment lines 14-17 from `.bkit/core/.cursor/hooks/bkit-readguard.cjs` byte-identical, comment only, because the upgrade rewrites only the managed block; Approved by the owner ("Q179 A", given in the manager's chat, 26 December 2026) (Task 6).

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
- Group 4: Mirrors, dogfood and live re-check — done
  - TASK 6: Regenerate mirrors, refresh test docs and re-check live — done
- Group 5: Challenge round 1 findings — this group
  - TASK 13: Antigravity GateGuard still denies `/swarm` `plan.json` writes in default mode (and Claude denies `~/.claude/plans/*` under `BKIT_GATEGUARD=deny`) because `prepareAdvice` never exempts host plan files — open
  - TASK 14: Multi-file shell read naming a secret file alongside an ordinary file (`cat .env.example .env`, `cat notes.txt id_rsa`) logs the ordinary file as read even though guardrails refused the entire command — open
  - TASK 15: Exponential ReDoS in `globSource` / `mayNameKeyFile` lets a crafted filename or shell argument stall OpenCode's in-process server and time out fail-open `PreToolUse` guardrails hooks before hard-deny checks run — open
  - TASK 16: Case-sensitive `.env` matching in `secretFileKind` lets uppercase or mixed-case `.env` paths on macOS and Windows bypass the hard-deny `env-upload` exfiltration gate and secret-file read guards — open
  - TASK 17: Codex `bkit-guardrails.cjs` passes composite `dedupKey(session_id, agent_id)` as `decideShell`'s `session`, corrupting `retries.jsonl` (`session`, missing `agent`) and `inbox.jsonl` (`worker`) — open
- Group 6: Challenge round 1 findings — next
  - TASK 18: `isAntigravityPlanFile` resolves symlinks only on `<app data dir>`, not `<app data dir>/brain`, refusing Antigravity's `plan.json` when `brain/` is a symlink — open
  - TASK 19: `isAntigravityPlanFile` exempts any other conversation's swarm `plan.json` and Windows cross-drive paths outside `ANTIGRAVITY_APP_DATA_DIR`, bypassing GateGuard's outside-repo hold and retry audit log — open

### Skills to read

None.

## The work

<!-- bkit:task 13 start -->
- [ ] **TASK 13:** Antigravity GateGuard still denies `/swarm` `plan.json` writes in default mode (and Claude denies `~/.claude/plans/*` under `BKIT_GATEGUARD=deny`) because `prepareAdvice` never exempts host plan files
  **Severity:** CRITICAL · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/gateguard-engine.js:287` · **Round:** 1
  - **DONE WHEN:** `prepareAdvice` and `firstTouchAdvice` accept `host` and return `null` when `editRepoRelative` plus `isHostPlanFile(abs, host)` match, `.bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs` and `.bkit/core/hooks/gateguard-edit-payload.js` pass `host` (with mirrors regenerated), Antigravity returns `{ decision: "allow" }` with no checklist hold for a real `plan.json` outside `os.tmpdir()`, Claude emits no checklist and no hold under `BKIT_GATEGUARD=deny` for `~/.claude/plans/*`, and `gateguard-parity.integration.test.ts` tests `ANTIGRAVITY_APP_DATA_DIR` outside `os.tmpdir()` asserting `blocked === false` (under owner decision Q29 A)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold` fails on `bkit-gateguard.cjs` returning `blocked: true` (`decision: "deny"`) with the first-touch checklist when `ANTIGRAVITY_APP_DATA_DIR` lies outside `os.tmpdir()`
    - `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` `plan-mode write under ~/.claude/plans is not held when BKIT_GATEGUARD is deny` fails on `bkit-gateguard.cjs` returning `permissionDecision: "deny"` with the reuse checklist when `BKIT_GATEGUARD=deny`
<!-- bkit:task 13 end -->

<!-- bkit:task 14 start -->
- [ ] **TASK 14:** Multi-file shell read naming a secret file alongside an ordinary file (`cat .env.example .env`, `cat notes.txt id_rsa`) logs the ordinary file as read even though guardrails refused the entire command
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/readguard-engine.js:237` · **Round:** 1
  - **DONE WHEN:** `repeatReadAdvice` checks every target before recording any of them and returns `null` without writing the read log whenever any target in the call has `secretFileKind(target.file)` equal to `"env"` or `"key"`, so a refused multi-file shell read (`cat`, `head`, `tail`, `sed -n`) logs none of its operands and its identical retry passes both guardrails and ReadGuard on all five hosts (with mirrors regenerated)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `a multi-file shell read containing a secret file logs none of its operands` fails on the non-secret sibling file (`.env.example` or `notes.txt`) being flagged as a repeat read on the retry or subsequent first real read
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `the identical multi-file cat .env.example .env retry passes guardrails and ReadGuard` fails on ReadGuard denying the identical retry for `.env.example`
<!-- bkit:task 14 end -->

<!-- bkit:task 15 start -->
- [ ] **TASK 15:** Exponential ReDoS in `globSource` / `mayNameKeyFile` lets a crafted filename or shell argument stall OpenCode's in-process server and time out fail-open `PreToolUse` guardrails hooks before hard-deny checks run
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/shell-lex.js:504` · **Round:** 1
  - **DONE WHEN:** `mayNameKeyFile` in `.bkit/core/hooks/shell-lex.js` evaluates glob patterns in linear time without compiling untrusted glob strings into backtracking `RegExp` instances (collapsing wildcards and matching bounded brace alternatives iteratively against `KEY_NAME_SAMPLES` and `PLAIN_NAME_SAMPLES` in O(pattern * sample) time while preserving existing key-glob classification), rendered hook mirrors and `.bkit/version` are refreshed via `pnpm build` and `bkit upgrade`, and the tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `secretFileKind evaluates repeated wildcards and brace alternations within the hook latency budget` fails on `secretFileKind` taking hundreds of milliseconds to seconds on short non-matching repeated-wildcard and repeated-brace-alternation basenames
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `ReadGuard returns promptly on a wildcard-heavy non-secret filename` fails on `repeatReadAdvice` exceeding the hook latency budget before `fs.statSync` on a non-secret path whose basename repeats wildcards
<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->
- [ ] **TASK 16:** Case-sensitive `.env` matching in `secretFileKind` lets uppercase or mixed-case `.env` paths on macOS and Windows bypass the hard-deny `env-upload` exfiltration gate and secret-file read guards
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/shell-lex.js:471` · **Round:** 1
  - **DONE WHEN:** `secretFileKind` in `.bkit/core/hooks/shell-lex.js` lowercases `base` before matching `.env`, `/^\.env[.*]/`, and the `.env.example` exclusion so uppercase and mixed-case `.env` / `.env.*` paths classify as `"env"` while `.env.example` stays non-secret (case-insensitively), rendered hook mirrors and `.bkit/version` are refreshed via `pnpm build` and `bkit upgrade`, and the tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `secretFileKind classifies uppercase and mixed-case .env names while keeping .env.example non-secret` fails on `secretFileKind` returning `null` for uppercase `.env` / mixed-case `.env.*` basenames and `classifyShell` allowing an upload of an uppercase `.env` file to an allowlisted host instead of returning hard-deny `env-upload`
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `ReadGuard skips uppercase .env reads as secret files` fails on ReadGuard recording and flagging a repeat read of an uppercase `.env` file
<!-- bkit:task 16 end -->

<!-- bkit:task 17 start -->
- [ ] **TASK 17:** Codex `bkit-guardrails.cjs` passes composite `dedupKey(session_id, agent_id)` as `decideShell`'s `session`, corrupting `retries.jsonl` (`session`, missing `agent`) and `inbox.jsonl` (`worker`)
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.codex/hooks/bkit-guardrails.cjs:207` · **Round:** 1
  - **DONE WHEN:** `decideShell(cmd, hookCtx, session, agent)` accepts `agent` separately, passes `dedupKey(session, agent)` as `holdOrRetry`'s hold key and `agent` to `composeAdvice`, and logs `{ session, agent }` in the `holdOrRetry` entry (with `.codex/hooks/bkit-guardrails.cjs` regenerated), matching Claude's `bkit-guardrails.cjs` and Codex's `bkit-gateguard.cjs`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts` `a subagent retry logs session and agent separately in retries.jsonl` fails on the written `retries.jsonl` row having `session` suffixed with `.sub-1` and `agent` undefined
<!-- bkit:task 17 end -->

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
| A repeated `.env.example` read is still flagged on each host | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 7 |
| Other out-of-repo edits on Claude are still held once | Integration | `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` | 8 |
| The Codex parent's identical retry still runs | Integration | `.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts` | 9 |
| Antigravity's swarm `plan.json` write is not held | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 10 |
| Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 13 |
| plan-mode write under ~/.claude/plans is not held when BKIT_GATEGUARD is deny | Integration | `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` | 13 |
| a multi-file shell read containing a secret file logs none of its operands | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 14 |
| the identical multi-file cat .env.example .env retry passes guardrails and ReadGuard | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 14 |
| secretFileKind evaluates repeated wildcards and brace alternations within the hook latency budget | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 15 |
| ReadGuard returns promptly on a wildcard-heavy non-secret filename | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 15 |
| secretFileKind classifies uppercase and mixed-case .env names while keeping .env.example non-secret | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 16 |
| ReadGuard skips uppercase .env reads as secret files | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 16 |
| a subagent retry logs session and agent separately in retries.jsonl | Integration | `.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts` | 17 |
| Antigravity swarm plan.json is exempt when brain is a symlink | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 18 |
| Antigravity holds another conversation's swarm plan.json and Windows cross-drive plan.json paths | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 19 |
