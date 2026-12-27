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
| plan-mode write under ~/.claude/plans is not held when cwd has no git root | Integration | `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` | 27 |
| mayNameKeyFile classifies POSIX negated bracket classes containing a literal closing bracket | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 28 |
| advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 29 |

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| The OpenCode plugin defects: #1288 (read path, repo cwd, compaction) and #1287 (subagents override rules, `opencode api` self-approves) | Exempt: separate plugin defects | #1288, #1287 |
| Antigravity `/swarm` workers skip workspace-plugin hooks (App 2.41.3) | Exempt: a host defect | #1283 — Close host parity gaps and gate them pre-release |
| How a refused-once hold is shown or reviewed | Exempt: display and review, not the hold key | #1143 |

## Breaking Changes & Naming Review

No breaking changes. Upgraded hook files change behaviour only on the three paths above. No new names: `secretFileKind` and its helpers move between two existing shared parts.

**Sensitive-file changes:** Approved by the owner (Q29 A, 22 December 2026; Q104 A; Q150 A, 26 December 2026). Only these changes: (1) `.bkit/core/hooks/guardrails-tiers.js` and `.bkit/core/hooks/shell-lex.js`: share the unchanged `secretFileKind` classification and its required helpers (Task 2); (2) `.bkit/core/hooks/readguard-engine.js`: skip `env` and `key` targets before recording them; hard denials and normal repeat detection, including example files, stay (Task 2); (3) `.bkit/core/hooks/gateguard-engine.js`: exempt only real paths under Claude's own `~/.claude/plans/` on Claude and the verified Antigravity coordinator plan path on Antigravity; no blanket filename exemption (Task 3); (4) `.bkit/core/.codex/hooks/bkit-guardrails.cjs`, `.bkit/core/.codex/hooks/bkit-readguard.cjs` and `.bkit/core/.codex/hooks/bkit-gateguard.cjs`: key the hold by the parent/child field Task 1 verifies; no guessed turn key (Task 4); (5) `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`: the same change, only if Task 1 proves Cursor shares `conversation_id` and exposes a stable discriminator (Task 5); (6) `.bkit/version` hashes and each host's installed copies of the three named hooks (Claude, Cursor, Codex, Antigravity, OpenCode): regenerated only through `pnpm build` and `bkit upgrade`, never edited by hand (Q29 A item 4; Task 6); (7) `.bkit/core/hooks/guardrails-read.js` line 4 header comment: change "Needs `secretFileKind` from `guardrails-tiers.js` above it" to "Needs `secretFileKind` from `shell-lex.js` above it", with its regenerated hook copies and `.bkit/version` hashes through build and upgrade only; Approved by the owner (Q165 A, 26 December 2026) (Task 2); (8) `.bkit/core/.cursor/hooks/bkit-readguard.cjs` line 14 header comment, comment only and no code change: replace "Cursor's tool payload carries no subagent marker" with the probed fact that a Cursor subagent's calls carry their own `conversation_id` and `session_id` plus `parent_agent_id`, with its installed copy and `.bkit/version` hashes through build and upgrade only; Approved by the owner ("178 A", given in the manager's chat, 26 December 2026) (Task 6); (9) `.cursor/hooks/bkit-readguard.cjs`, the bkit repo's installed copy: copy the corrected header comment lines 14-17 from `.bkit/core/.cursor/hooks/bkit-readguard.cjs` byte-identical, comment only, because the upgrade rewrites only the managed block; Approved by the owner ("Q179 A", given in the manager's chat, 26 December 2026) (Task 6); (10) `.bkit/core/hooks/shell-lex.js` (`advanceGlob` bounded bracket/brace scans and negated bracket-class offset; `mayNameKeyFile` case-insensitive `.ssh/` matching) and `.bkit/core/hooks/gateguard-engine.js` (`isHostPlanFile`/`isAntigravityPlanFile` fail-closed `os.homedir()` handling; `prepareAdvice` real-path resolution before host plan-file check), plus regenerated host mirrors and `.bkit/version` via `pnpm build` and `bkit upgrade` — security rationales told privately; Approved by the owner (Q202–Q208 B, 27 December 2026, https://github.com/cbartens/bkit/issues/1290#issuecomment-8118548753) (Tasks 22–28).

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
  - **TEST EXCEPTION:**
    - `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `a subagent's first cat .env is held after the parent's hold` — conditional Cursor subagent test left missing in group 1 before Task 11 proved Cursor subagents carry their own conversation_id and Task 12 took over and passed the test with no code change needed; Q213 A (owner, 2026-12-27)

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

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 1 findings

<!-- bkit:task 13 start -->

- [x] **TASK 13:** Antigravity GateGuard still denies `/swarm` `plan.json` writes in default mode (and Claude denies `~/.claude/plans/*` under `BKIT_GATEGUARD=deny`) because `prepareAdvice` never exempts host plan files
      **Severity:** CRITICAL · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/gateguard-engine.js:287` · **Round:** 1
  - **DONE WHEN:** `prepareAdvice` and `firstTouchAdvice` accept `host` and return `null` when `editRepoRelative` plus `isHostPlanFile(abs, host)` match, `.bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs` and `.bkit/core/hooks/gateguard-edit-payload.js` pass `host` (with mirrors regenerated), Antigravity returns `{ decision: "allow" }` with no checklist hold for a real `plan.json` outside `os.tmpdir()`, Claude emits no checklist and no hold under `BKIT_GATEGUARD=deny` for `~/.claude/plans/*`, and `gateguard-parity.integration.test.ts` tests `ANTIGRAVITY_APP_DATA_DIR` outside `os.tmpdir()` asserting `blocked === false` (under owner decision Q29 A)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold` fails on `bkit-gateguard.cjs` returning `blocked: true` (`decision: "deny"`) with the first-touch checklist when `ANTIGRAVITY_APP_DATA_DIR` lies outside `os.tmpdir()`
    - `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` `plan-mode write under ~/.claude/plans is not held when BKIT_GATEGUARD is deny` fails on `bkit-gateguard.cjs` returning `permissionDecision: "deny"` with the reuse checklist when `BKIT_GATEGUARD=deny`

<!-- bkit:task 13 end -->
<!-- bkit:task 14 start -->

- [x] **TASK 14:** Multi-file shell read naming a secret file alongside an ordinary file (`cat .env.example .env`, `cat notes.txt id_rsa`) logs the ordinary file as read even though guardrails refused the entire command
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/readguard-engine.js:237` · **Round:** 1
  - **DONE WHEN:** `repeatReadAdvice` checks every target before recording any of them and returns `null` without writing the read log whenever any target in the call has `secretFileKind(target.file)` equal to `"env"` or `"key"`, so a refused multi-file shell read (`cat`, `head`, `tail`, `sed -n`) logs none of its operands and its identical retry passes both guardrails and ReadGuard on all five hosts (with mirrors regenerated)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `a multi-file shell read containing a secret file logs none of its operands` fails on the non-secret sibling file (`.env.example` or `notes.txt`) being flagged as a repeat read on the retry or subsequent first real read
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `the identical multi-file cat .env.example .env retry passes guardrails and ReadGuard` fails on ReadGuard denying the identical retry for `.env.example`

<!-- bkit:task 14 end -->
<!-- bkit:task 15 start -->

- [x] **TASK 15:** Exponential ReDoS in `globSource` / `mayNameKeyFile` lets a crafted filename or shell argument stall OpenCode's in-process server and time out fail-open `PreToolUse` guardrails hooks before hard-deny checks run
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/shell-lex.js:504` · **Round:** 1
  - **DONE WHEN:** `mayNameKeyFile` in `.bkit/core/hooks/shell-lex.js` evaluates glob patterns in linear time without compiling untrusted glob strings into backtracking `RegExp` instances (collapsing wildcards and matching bounded brace alternatives iteratively against `KEY_NAME_SAMPLES` and `PLAIN_NAME_SAMPLES` in O(pattern * sample) time while preserving existing key-glob classification), rendered hook mirrors and `.bkit/version` are refreshed via `pnpm build` and `bkit upgrade`, and the tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `secretFileKind evaluates repeated wildcards and brace alternations within the hook latency budget` fails on `secretFileKind` taking hundreds of milliseconds to seconds on short non-matching repeated-wildcard and repeated-brace-alternation basenames
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `ReadGuard returns promptly on a wildcard-heavy non-secret filename` fails on `repeatReadAdvice` exceeding the hook latency budget before `fs.statSync` on a non-secret path whose basename repeats wildcards

<!-- bkit:task 15 end -->
<!-- bkit:task 16 start -->

- [x] **TASK 16:** Case-sensitive `.env` matching in `secretFileKind` lets uppercase or mixed-case `.env` paths on macOS and Windows bypass the hard-deny `env-upload` exfiltration gate and secret-file read guards
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/shell-lex.js:471` · **Round:** 1
  - **DONE WHEN:** `secretFileKind` in `.bkit/core/hooks/shell-lex.js` lowercases `base` before matching `.env`, `/^\.env[.*]/`, and the `.env.example` exclusion so uppercase and mixed-case `.env` / `.env.*` paths classify as `"env"` while `.env.example` stays non-secret (case-insensitively), rendered hook mirrors and `.bkit/version` are refreshed via `pnpm build` and `bkit upgrade`, and the tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `secretFileKind classifies uppercase and mixed-case .env names while keeping .env.example non-secret` fails on `secretFileKind` returning `null` for uppercase `.env` / mixed-case `.env.*` basenames and `classifyShell` allowing an upload of an uppercase `.env` file to an allowlisted host instead of returning hard-deny `env-upload`
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `ReadGuard skips uppercase .env reads as secret files` fails on ReadGuard recording and flagging a repeat read of an uppercase `.env` file

<!-- bkit:task 16 end -->
<!-- bkit:task 17 start -->

- [x] **TASK 17:** Codex `bkit-guardrails.cjs` passes composite `dedupKey(session_id, agent_id)` as `decideShell`'s `session`, corrupting `retries.jsonl` (`session`, missing `agent`) and `inbox.jsonl` (`worker`)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.codex/hooks/bkit-guardrails.cjs:207` · **Round:** 1
  - **DONE WHEN:** `decideShell(cmd, hookCtx, session, agent)` accepts `agent` separately, passes `dedupKey(session, agent)` as `holdOrRetry`'s hold key and `agent` to `composeAdvice`, and logs `{ session, agent }` in the `holdOrRetry` entry (with `.codex/hooks/bkit-guardrails.cjs` regenerated), matching Claude's `bkit-guardrails.cjs` and Codex's `bkit-gateguard.cjs`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts` `a subagent retry logs session and agent separately in retries.jsonl` fails on the written `retries.jsonl` row having `session` suffixed with `.sub-1` and `agent` undefined

<!-- bkit:task 17 end -->
<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Challenge round 1 findings

<!-- bkit:task 18 start -->

- [x] **TASK 18:** `isAntigravityPlanFile` resolves symlinks only on `<app data dir>`, not `<app data dir>/brain`, refusing Antigravity's `plan.json` when `brain/` is a symlink
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/gateguard-engine.js:502` · **Round:** 1
  - **DONE WHEN:** `isAntigravityPlanFile` computes the base directory with `editRealPath(path.join(dir, "brain"))` (matching line 518's `editRealPath(path.join(os.homedir(), ".claude", "plans"))`), so a symlinked `brain/` directory resolves identically to `abs` (with mirrors regenerated)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `Antigravity swarm plan.json is exempt when brain is a symlink` fails on `bkit-gateguard.cjs` refusing the write with `"lies outside the repository"`

<!-- bkit:task 18 end -->
<!-- bkit:task 19 start -->

- [x] **TASK 19:** `isAntigravityPlanFile` exempts any other conversation's swarm `plan.json` and Windows cross-drive paths outside `ANTIGRAVITY_APP_DATA_DIR`, bypassing GateGuard's outside-repo hold and retry audit log
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/gateguard-engine.js:499` · **Round:** 1
  - **DONE WHEN:** `editTierGate` passes `sessionId` through `editTier` and `isHostPlanFile` into `isAntigravityPlanFile`, which requires a non-empty single-segment `sessionId` (no path separators, drive separator, `.` or `..`), checks `!editRelOutside(rel)`, and returns `true` only when `rel` equals `${sessionId}/.system_generated/swarm/plan.json` under `editRealPath(path.join(dir, "brain"))`; `Antigravity's swarm plan.json write is not held` in `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` is updated via takeover so its own-conversation path uses the call's `session` id, rendered hook mirrors and `.bkit/version` are refreshed via `pnpm build` and `bkit upgrade`, and the test below passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `Antigravity holds another conversation's swarm plan.json and Windows cross-drive plan.json paths` fails on `bkit-gateguard.cjs` omitting the `lies outside the repository` refusal when editing a different conversation's `plan.json` and on `isAntigravityPlanFile` returning `true` under `path.win32` for a cross-drive path outside `ANTIGRAVITY_APP_DATA_DIR`

<!-- bkit:task 19 end -->
<!-- bkit:group 6 end -->

<!-- bkit:group 7 start -->

### TASK GROUP 7: Planned tests the build took over

<!-- bkit:task 20 start -->

- [x] **TASK 20:** Take over `Antigravity's swarm plan.json write is not held` from TASK 10
  - **DEPENDS ON:** 19
  - **DONE WHEN:** `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `Antigravity's swarm plan.json write is not held` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `Antigravity's swarm plan.json write is not held` fails until TASK 19's code exists: build-plan-tasks in group 6 changed the recorded planned test from TASK 10 at blob 0ee6217e5d8f4577bb9d1b1f2c25bd6e86ccb3a0

<!-- bkit:task 20 end -->

<!-- bkit:task 21 start -->

- [x] **TASK 21:** Take over `Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold` from TASK 13
  - **DEPENDS ON:** 19
  - **DONE WHEN:** `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold` fails until TASK 19's code exists: build-plan-tasks in group 6 changed the recorded planned test from TASK 13 at blob 289af651b25012d86e0b8c696db4ca1c5312a6f0

<!-- bkit:task 21 end -->

<!-- bkit:group 7 end -->

<!-- bkit:group 8 start -->

### TASK GROUP 8: Challenge round 2 findings

<!-- bkit:task 22 start -->

- [x] **TASK 22:** Quadratic `O(L^2)` scans in `advanceGlob` let a crafted brace-alternation shell argument or read path stall hooks for 10+ seconds and freeze OpenCode's in-process server
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/shell-lex.js:550` · **Round:** 2
  - **DONE WHEN:** `advanceGlob` in `.bkit/core/hooks/shell-lex.js` searches for `]` and `}` strictly within `[start, end)` (never scanning past `end`, and passing `noBrace = true` into comma-separated brace alternatives since `close` is the first `}`), keeping `secretFileKind` strictly `O(pattern * sample)` and under 200ms on 120–240 KB brace-heavy inputs, rendered hook mirrors and `.bkit/version` are refreshed via `pnpm build` and `bkit upgrade`, and the tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `secretFileKind stays linear on large brace alternations with unclosed brackets or braces` fails on `secretFileKind("{" + "*[,".repeat(40000) + "}")` and `secretFileKind("{" + "*{,".repeat(40000) + "}")` taking > 1500ms instead of finishing within 200ms
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `ReadGuard returns promptly on a large brace-bracket non-secret filename` fails on OpenCode ReadGuard taking > 1500ms instead of finishing within 200ms on a path whose basename is `"{" + "*[,".repeat(40000) + "}"`

<!-- bkit:task 22 end -->
<!-- bkit:task 23 start -->

- [x] **TASK 23:** Case-sensitive `.ssh/` matching in `mayNameKeyFile` lets uppercase or mixed-case `~/.SSH/*` globs on macOS and Windows bypass the hard-deny `key-read` gate and secret-file read guards
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/shell-lex.js:619` · **Round:** 2
  - **DONE WHEN:** `mayNameKeyFile` in `.bkit/core/hooks/shell-lex.js` matches `.ssh/` case-insensitively (`/(?:^|\/)\.ssh\//i`), so `~/.SSH/*` and mixed-case `.Ssh/*` globs classify as `"key"` while `~/.SSH/*.pub` stays non-secret, `classifyShell` hard-denies `cat ~/.SSH/*` and `scp ~/.SSH/* host:dst` as `key-read`, `classifyRead` denies `~/.SSH/*`, rendered hook mirrors and `.bkit/version` are refreshed via `pnpm build` and `bkit upgrade`, and the tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `mayNameKeyFile classifies uppercase and mixed-case .ssh globs while keeping .ssh/*.pub non-secret` fails on `secretFileKind("~/.SSH/*")` returning `null` and `classifyShell("cat ~/.SSH/*", "claude", ctx)` returning `null` instead of hard-deny `key-read`
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `read_file on uppercase .SSH glob is hard-denied` fails on `bkit-guardrails.cjs` returning `{ decision: "allow" }` instead of `{ decision: "deny" }` for `/Users/alice/.SSH/*`

<!-- bkit:task 23 end -->
<!-- bkit:task 24 start -->

- [x] **TASK 24:** Quadratic `O(L^2)` scan in `advanceGlob` lets a crafted brace-separated glob stall OpenCode's in-process server and exhaust the 200 ms analysis deadline before `shellEditTargets`, bypassing hard-deny `live-file-write` and `ledger-write` on the first call — gaps carried by TASK 29
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/shell-lex.js:551` · **Round:** 2
  - **DONE WHEN:** `advanceGlob` in `.bkit/core/hooks/shell-lex.js` bounds bracket and brace lookups to `[start, end)` (never scanning past `end` into later alternatives, and skipping nested `}` lookups inside brace alternatives where `close` already marks the first `}`) so `globMatches` runs in strict `O(glob.length * sample.length)` time; a 40 KiB brace-separated unclosed-bracket or unclosed-brace operand completes well within the hook latency budget without exhausting `st.deadline` before `shellEditTargets` (so chained `live-file-write` and `ledger-write` hard denies still return `tier: "deny"`); rendered hook mirrors and `.bkit/version` are refreshed via `pnpm build` and `bkit upgrade`; and the tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny` fails on `secretFileKind` exceeding 100 ms on 50 KiB brace-separated unclosed-bracket and unclosed-brace basenames and on `classifyShell` returning `tier: "edit"` instead of hard-deny `live-file-write` when a 40 KiB brace-separated unclosed-bracket `cat` argument is chained with a redirect into `.claude/settings.json`
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `ReadGuard returns promptly on a brace-separated unclosed-bracket filename` fails on `repeatReadAdvice` exceeding 100 ms on a read path whose basename repeats unclosed brackets inside a brace expression

<!-- bkit:task 24 end -->
<!-- bkit:task 25 start -->

- [x] **TASK 25:** Case-sensitive `.ssh/` check in `mayNameKeyFile` lets uppercase or mixed-case `.ssh` wildcard paths on macOS and Windows bypass hard-deny `key-read` and private-key exfiltration gates
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/shell-lex.js:618` · **Round:** 2
  - **DONE WHEN:** `mayNameKeyFile` in `.bkit/core/hooks/shell-lex.js` matches `.ssh/` case-insensitively (`/(?:^|\/)\.ssh\//i`), so uppercase and mixed-case `.ssh` wildcard paths on macOS and Windows classify as `"key"` in `secretFileKind` and trigger hard-deny `key-read` in `classifyShell` (for readers and upload commands) and `classifyRead`, rendered hook mirrors and `.bkit/version` are refreshed via `pnpm build` and `bkit upgrade`, and the tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `mayNameKeyFile matches uppercase and mixed-case .ssh directories case-insensitively` fails on `secretFileKind` returning `null` for uppercase and mixed-case `.ssh` wildcard paths (POSIX and Windows separators) and `classifyShell` allowing `cat`, `curl -T` to an allowlisted host, and `scp` over an uppercase `.ssh` wildcard instead of returning hard-deny `key-read`
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `guardrails hard-denies shell reads of uppercase .ssh wildcards` fails on Antigravity `bkit-guardrails.cjs` returning `{ decision: "allow" }` for a shell read of an uppercase `.ssh` wildcard path instead of `{ decision: "deny" }`

<!-- bkit:task 25 end -->
<!-- bkit:task 26 start -->

- [x] **TASK 26:** Uncaught `os.homedir()` throw in `isHostPlanFile` and `isAntigravityPlanFile` now breaks GateGuard on every in-repo and outside-repo edit on Claude and Antigravity when the home directory cannot be resolved
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/gateguard-engine.js:516` · **Round:** 2
  - **DONE WHEN:** `isAntigravityPlanFile` and `isHostPlanFile` in `.bkit/core/hooks/gateguard-engine.js` catch a failed `os.homedir()` lookup and return `false` (failing closed to normal GateGuard checklists, gate-config advisories, and `editTier`'s `refuse-once` hold on outside-repo edits), rendered hook mirrors and `.bkit/version` are refreshed via `pnpm build` and `bkit upgrade`, and the test below passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `GateGuard keeps in-repo checklists and outside-repo holds when os.homedir throws` fails on `prepareAdvice` (in-repo `tsconfig.json` on Claude and `src/a.ts` on Antigravity) and `editTier` (outside-repo `/etc/hosts` on Claude) throwing instead of returning the advisory and `refuse-once` tier

<!-- bkit:task 26 end -->
<!-- bkit:group 8 end -->

<!-- bkit:group 9 start -->

### TASK GROUP 9: Take over Task 24 planned unit test

<!-- bkit:task 29 start -->

- [x] **TASK 29:** Take over Task 24's planned unit test in `guardrails-tiers.test.ts` to load `FETCH_PARTS` (which includes `guardrails-shell.js` / `shellEditTargets`) instead of `TIER_PARTS`
  - **DEPENDS ON:** 24
  - **DONE WHEN:** `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny` loads `FETCH_PARTS`, preserves all timing and hard-deny assertions, and passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny` fails on `TIER_PARTS` omitting `guardrails-shell.js` (`classifyShell` returns `null` instead of hard-deny `live-file-write`) until taken over with `FETCH_PARTS`

<!-- bkit:task 29 end -->
<!-- bkit:group 9 end -->

<!-- bkit:group 10 start -->

### TASK GROUP 10: Challenge round 2 findings

<!-- bkit:task 27 start -->

- [x] **TASK 27:** `prepareAdvice` resolves the edit path via `editRepoRelative`, denying Antigravity's `/swarm` `plan.json` and Claude's `~/.claude/plans/*` (under `BKIT_GATEGUARD=deny`) whenever `cwd` lies outside a git repository
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/gateguard-engine.js:289` · **Round:** 2
  - **DONE WHEN:** `prepareAdvice` in `.bkit/core/hooks/gateguard-engine.js` resolves the real path with `editRealPath(normalizeIdentity(filePath, cwd))` instead of `editRepoRelative(filePath, cwd)` before calling `isHostPlanFile`, so Antigravity's own `plan.json` and Claude's `~/.claude/plans/*` are exempt regardless of whether `cwd` has a `.git` ancestor, rendered hook mirrors and `.bkit/version` are refreshed via `pnpm build` and `bkit upgrade`, and the tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `Antigravity swarm plan.json is allowed when workspacePaths[0] has no git root` fails on `bkit-gateguard.cjs` returning `decision: "deny"` with the first-touch checklist when `workspacePaths[0]` is a non-git folder
    - `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` `plan-mode write under ~/.claude/plans is not held when cwd has no git root` fails on `bkit-gateguard.cjs` under `BKIT_GATEGUARD=deny` returning `permissionDecision: "deny"` with the reuse checklist when `cwd` has no `.git` ancestor

<!-- bkit:task 27 end -->
<!-- bkit:task 28 start -->

- [x] **TASK 28:** Off-by-one closing-bracket search in `advanceGlob` drops POSIX negated bracket classes containing a literal `]`, letting private-key shell reads and uploads bypass hard-deny `key-read`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/shell-lex.js:551` · **Round:** 2
  - **DONE WHEN:** `advanceGlob` in `.bkit/core/hooks/shell-lex.js` starts its closing `]` search at `i + 3` when `glob[i + 1]` is `!` or `^` (and `i + 2` otherwise), so POSIX negated bracket classes whose first member is a literal `]` classify matching private-key globs as `"key"` and trigger hard-deny `key-read`, rendered hook mirrors and `.bkit/version` are refreshed via `pnpm build` and `bkit upgrade`, and the test below passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `mayNameKeyFile classifies POSIX negated bracket classes containing a literal closing bracket` fails on `secretFileKind` returning `null` and `classifyShell` allowing `cat` and `scp` of key globs whose final character uses a negated bracket class containing a literal `]`

<!-- bkit:task 28 end -->
<!-- bkit:group 10 end -->
