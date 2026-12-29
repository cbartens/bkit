# Brief: group 7 — Planned tests the build took over (tests)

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
- Group 5: Challenge round 1 findings — done
  - TASK 13: Antigravity GateGuard still denies `/swarm` `plan.json` writes in default mode (and Claude denies `~/.claude/plans/*` under `BKIT_GATEGUARD=deny`) because `prepareAdvice` never exempts host plan files — done
  - TASK 14: Multi-file shell read naming a secret file alongside an ordinary file (`cat .env.example .env`, `cat notes.txt id_rsa`) logs the ordinary file as read even though guardrails refused the entire command — done
  - TASK 15: Exponential ReDoS in `globSource` / `mayNameKeyFile` lets a crafted filename or shell argument stall OpenCode's in-process server and time out fail-open `PreToolUse` guardrails hooks before hard-deny checks run — done
  - TASK 16: Case-sensitive `.env` matching in `secretFileKind` lets uppercase or mixed-case `.env` paths on macOS and Windows bypass the hard-deny `env-upload` exfiltration gate and secret-file read guards — done
  - TASK 17: Codex `bkit-guardrails.cjs` passes composite `dedupKey(session_id, agent_id)` as `decideShell`'s `session`, corrupting `retries.jsonl` (`session`, missing `agent`) and `inbox.jsonl` (`worker`) — done
- Group 6: Challenge round 1 findings — done
  - TASK 18: `isAntigravityPlanFile` resolves symlinks only on `<app data dir>`, not `<app data dir>/brain`, refusing Antigravity's `plan.json` when `brain/` is a symlink — done
  - TASK 19: `isAntigravityPlanFile` exempts any other conversation's swarm `plan.json` and Windows cross-drive paths outside `ANTIGRAVITY_APP_DATA_DIR`, bypassing GateGuard's outside-repo hold and retry audit log — done
- Group 7: Planned tests the build took over — this group
  - TASK 20: Take over `Antigravity's swarm plan.json write is not held` from TASK 10 — open
  - TASK 21: Take over `Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold` from TASK 13 — open

### Skills to read

None.

## The work

<!-- bkit:task 20 start -->

- [ ] **TASK 20:** Take over `Antigravity's swarm plan.json write is not held` from TASK 10
  - **DEPENDS ON:** 19
  - **DONE WHEN:** `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `Antigravity's swarm plan.json write is not held` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `Antigravity's swarm plan.json write is not held` fails until TASK 19's code exists: build-plan-tasks in group 6 changed the recorded planned test from TASK 10 at blob 0ee6217e5d8f4577bb9d1b1f2c25bd6e86ccb3a0

<!-- bkit:task 20 end -->

<!-- bkit:task 21 start -->

- [ ] **TASK 21:** Take over `Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold` from TASK 13
  - **DEPENDS ON:** 19
  - **DONE WHEN:** `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold` fails until TASK 19's code exists: build-plan-tasks in group 6 changed the recorded planned test from TASK 13 at blob 289af651b25012d86e0b8c696db4ca1c5312a6f0

<!-- bkit:task 21 end -->

### Earlier tasks this group depends on

- TASK 19 (group 6, done): `isAntigravityPlanFile` exempts any other conversation's swarm `plan.json` and Windows cross-drive paths outside `ANTIGRAVITY_APP_DATA_DIR`, bypassing GateGuard's outside-repo hold and retry audit log

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Plan-file exemption holds per host and nowhere else | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 3 |
| A Codex subagent gets its own first-edit checklist and edit-tier hold | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 4 |
| Antigravity's swarm `plan.json` write is not held | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 10 |
| Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 13 |
| Antigravity swarm plan.json is exempt when brain is a symlink | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 18 |
| Antigravity holds another conversation's swarm plan.json and Windows cross-drive plan.json paths | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 19 |
| Take over Antigravity's swarm plan.json write is not held from TASK 10 | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 20 |
| Take over Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold from TASK 13 | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 21 |

### Planned tests taken over from earlier tasks

- TASK 20 `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `Antigravity's swarm plan.json write is not held` — taken over from TASK 10; rewrite that test case so it fails until this task's code exists
- TASK 21 `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold` — taken over from TASK 13; rewrite that test case so it fails until this task's code exists
