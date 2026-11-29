# Brief: group 2 — Challenge round 1 findings (tests)

Plan: Fix Antigravity ReadGuard Pagination, Parallel Retries, and cwd Implementation Plan

## Why and what

### Context & Goals

Three runtime bugs in bkit's shared Antigravity hook helpers cause false repeat-read denials, retry ping-pong loops, and wrong `cwd` resolution in Antigravity App 2.0: `read_file` defaults to a 2000-line range instead of App 2.0's 800-line / 46,080-byte cap and ignores `ByteOffset` continuations, `adviseOnceDelivery` stores a single digest per `(hook, sessionId)` that parallel calls overwrite, and `fromAntigravityPayload` ignores top-level `payload.cwd` when `args.Cwd` is absent or empty. This plan updates `.bkit/core/hooks/antigravity-hook.js`, `.bkit/core/hooks/readguard-engine.js`, and `.bkit/core/hooks/readguard-payload.js`, covers each behaviour with integration tests, and refreshes the rendered host hook managed blocks via `bkit upgrade` (outer-driver retirement in `.agents/plugins/bkit/hooks/bkit-readguard.cjs` and `.bkit/core/.bkit/providers.md` prose updates belong to sibling issues).

**Related Issues:**

- [#1118 — Fix Antigravity ReadGuard pagination, parallel retries, and cwd](https://github.com/cbartens/bkit/issues/1118)
- [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116)
- [#1114 — Antigravity plugin: native subagents, App 2.0 hooks, and shell cwd](https://github.com/cbartens/bkit/issues/1114)

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `read_file` uses an 800-line default cap (while `Read` and `view_file` keep 2000), still flags repeat reads of small files, and allows `ByteOffset > 0` continuations on >46,080-byte slices without false repeat-read warnings | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 2 |
| `adviseOnce` lets 2+ interleaved parallel calls pass on their first retry in any order, caps the SHA-256 digest store at 32 entries with no cleartext paths or commands, tolerates a legacy single-digest retry file, and fails open on corrupt JSON | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 1 |
| `fromAntigravityPayload` prefers non-empty `args.Cwd`, then top-level `payload.cwd`, then `workspacePaths[0]` | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 1 |
| persists and consumes all digests when parallel hook processes run concurrently | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 4 |
| read_file clamps explicit EndLine to 800 lines so lines 801-1600 are not flagged as repeat | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 5 |
| recovers adviseOnce delivery after failing open on a corrupt or schema-invalid retry file | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 6 |
| recovers adviseOnce advisories after a corrupt retry file fails open once | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 7 |

## Where it fits

- Group 1: Fix Antigravity hook payload, retry store, and ReadGuard pagination — done
  - TASK 1: Support top-level `payload.cwd` and multi-digest retry tracking in `antigravity-hook.js` — done
  - TASK 2: Handle App 2.0 `read_file` 800-line default limit and `ByteOffset` pagination in ReadGuard — done
  - TASK 3: Re-render hooks across hosts and verify parity — done
- Group 2: Challenge round 1 findings — this group
  - TASK 4: Concurrent parallel hook invocations race on `agRetryFile`, dropping pending digests and resurrecting consumed retries — open
  - TASK 5: `read_file` with explicit `EndLine` spanning more than 800 lines over-records unread lines and falsely denies the next page — open
  - TASK 6: Corrupt or schema-invalid `agRetryFile` is never removed, permanently disabling `adviseOnce` for the rest of the conversation — open
  - TASK 7: Unrecovered corrupt retry file from non-atomic in-place writes permanently silences Antigravity `adviseOnce` outbound-fetch and quality-gate advisories for the session — open

## The work

<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Concurrent parallel hook invocations race on `agRetryFile`, dropping pending digests and resurrecting consumed retries
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/antigravity-hook.js:101` · **Round:** 1
  - **DONE WHEN:** `adviseOnceDelivery` in `.bkit/core/hooks/antigravity-hook.js` serializes its read-modify-write of `agRetryFile` behind a bounded lock file (`fs.openSync(..., "wx")` with stale-lock recovery and `finally` unlink), reads `file` directly catching `ENOENT` instead of `existsSync` followed by `readFileSync`, and writes updates atomically via a sibling temp file plus `fs.renameSync` while preserving the 32-entry SHA-256 hex digest array cap, legacy single-digest compatibility, no-cleartext invariant, and fail-open behavior on lock or I/O errors (`docs/security.md` § Shell-Edit Inspection, `docs/testing.md` § Concurrent invocations collide on disk, `.bkit/providers.md` § GateGuard & § ReadGuard); rendered Antigravity hook mirrors (`.agents/plugins/bkit/hooks/*.cjs`) and `.bkit/version` are refreshed via `pnpm bkit upgrade`, and `guardrails-antigravity.integration.test.ts` passes with concurrent `Promise.all` hook spawns holding every digest, allowing every concurrent retry on the first attempt, and deleting the retry file cleanly.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `persists and consumes all digests when parallel hook processes run concurrently` fails on concurrent `Promise.all` spawns of `bkit-guardrails.cjs` losing pending digests during the initial hold batch (denying retries again) and resurrecting consumed digests during concurrent retries (leaving a residual retry file on disk)
<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->
- [ ] **TASK 5:** `read_file` with explicit `EndLine` spanning more than 800 lines over-records unread lines and falsely denies the next page
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/readguard-engine.js:108` · **Round:** 1
  - **DONE WHEN:** `toolReadTarget` in `.bkit/core/hooks/readguard-engine.js` supports an optional positive integer `maxLimit` cap (clamping `e` to `Math.min(e, s + maxLimit - 1)`) and `bkitReadguard` in `.bkit/core/hooks/readguard-payload.js` passes `800` for `tool === "read_file"` so requests with explicit `EndLine > StartLine + 799` record at most 800 lines while `Read` and `view_file` keep their existing uncapped explicit range behavior (`.bkit/providers.md` § ReadGuard); rendered host ReadGuard mirrors and `.bkit/version` are refreshed via `pnpm bkit upgrade`, and `readguard-parity.integration.test.ts` passes across all five hosts.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `read_file clamps explicit EndLine to 800 lines so lines 801-1600 are not flagged as repeat` fails on `read_file` with `StartLine: 1, EndLine: 1600` recording lines 1-1600 and denying the follow-up `StartLine: 801, EndLine: 1600` read
<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->
- [ ] **TASK 6:** Corrupt or schema-invalid `agRetryFile` is never removed, permanently disabling `adviseOnce` for the rest of the conversation
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/antigravity-hook.js:103` · **Round:** 1
  - **DONE WHEN:** When `readPendingDigests` in `.bkit/core/hooks/antigravity-hook.js` fails to parse JSON (`SyntaxError`) or rejects a schema-invalid JSON payload (such as `{}` or `["not-a-digest"]`), `adviseOnceDelivery` unlinks the corrupt file inside a guarded `try { fs.rmSync(file, { force: true }); } catch {}` before returning `{ decision: { decision: "allow" }, delivered: false }` so the affected call fails open without acknowledging undelivered targets (`docs/security.md` § Shell-Edit Inspection, `.bkit/providers.md` § GateGuard `state-fallback`) and subsequent calls in the same conversation recover and deliver advisories normally; rendered Antigravity hook mirrors (`.agents/plugins/bkit/hooks/*.cjs`) and `.bkit/version` are refreshed via `pnpm bkit upgrade`, and `guardrails-antigravity.integration.test.ts` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `recovers adviseOnce delivery after failing open on a corrupt or schema-invalid retry file` fails on a subsequent call in the same conversation after corrupt (`{not-json`) or schema-invalid (`{}`) retry-file content still returning `{ decision: "allow" }` instead of delivering the deny-once advisory
<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->
- [ ] **TASK 7:** Unrecovered corrupt retry file from non-atomic in-place writes permanently silences Antigravity `adviseOnce` outbound-fetch and quality-gate advisories for the session
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/antigravity-hook.js:102` · **Round:** 1
  - **DONE WHEN:** `adviseOnceDelivery` in `.bkit/core/hooks/antigravity-hook.js` writes pending-digest updates atomically via a unique sibling temp file (`mode: 0o600`) and `fs.renameSync` (cleaning up on error) so concurrent parallel hooks cannot tear variable-length JSON into trailing garbage, and when `readPendingDigests` encounters corrupt JSON or an invalid schema on a verified owned regular file it fails open for that single call (`{ decision: { decision: "allow" }, delivered: false }`) while best-effort unlinking the corrupt file so subsequent non-allowlisted outbound-fetch (`bkit-guardrails.cjs`) and quality-gate config (`bkit-gateguard.cjs`) advisories in the same conversation recover instead of staying silently disabled (per `.bkit/providers.md` § Network allowlist and `docs/security.md` § Shell-Edit Inspection), with rendered Antigravity hook mirrors refreshed via `bkit upgrade`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `recovers adviseOnce advisories after a corrupt retry file fails open once` fails on a second non-allowlisted `curl` or `replace_file_content` call in the same conversation still returning `{ decision: "allow" }` because the corrupt retry file is never cleared
<!-- bkit:task 7 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `read_file` uses an 800-line default cap (while `Read` and `view_file` keep 2000), still flags repeat reads of small files, and allows `ByteOffset > 0` continuations on >46,080-byte slices without false repeat-read warnings | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 2 |
| `adviseOnce` lets 2+ interleaved parallel calls pass on their first retry in any order, caps the SHA-256 digest store at 32 entries with no cleartext paths or commands, tolerates a legacy single-digest retry file, and fails open on corrupt JSON | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 1 |
| `fromAntigravityPayload` prefers non-empty `args.Cwd`, then top-level `payload.cwd`, then `workspacePaths[0]` | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 1 |
| persists and consumes all digests when parallel hook processes run concurrently | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 4 |
| read_file clamps explicit EndLine to 800 lines so lines 801-1600 are not flagged as repeat | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 5 |
| recovers adviseOnce delivery after failing open on a corrupt or schema-invalid retry file | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 6 |
| recovers adviseOnce advisories after a corrupt retry file fails open once | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 7 |

## Deviations

Applicable decisions / verified facts:
- In `fromAntigravityPayload` (`.bkit/core/hooks/antigravity-hook.js`), check `typeof args.Cwd === "string" && args.Cwd` before falling back to `typeof payload.cwd === "string" && payload.cwd ? payload.cwd : root`.
- Keep ONLY SHA-256 hex digests in the `agRetryFile` JSON array (bounded <= 32 entries, backwards-compatible read of legacy single-digest string) to preserve the no-cleartext-secrets/paths invariant in `guardrails-antigravity.integration.test.ts:350-359`.
- Verify `gateguard-parity.integration.test.ts` stays green alongside `guardrails-antigravity.integration.test.ts` and `readguard-parity.integration.test.ts`.
- Outer-driver retirement of `.agents/plugins/bkit/hooks/bkit-readguard.cjs` belongs to another issue; `bkit upgrade` here updates the managed block only.
- Allowed files: `.bkit/core/hooks/antigravity-hook.js`, `.bkit/core/hooks/readguard-engine.js`, `.bkit/core/hooks/readguard-payload.js`, `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`, `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts`, upgraded hook mirrors (`.agents/plugins/bkit/hooks/*.cjs`, `.claude/hooks/bkit-readguard.cjs`, `.cursor/hooks/bkit-readguard.cjs`, `.codex/hooks/bkit-readguard.cjs`, `.opencode/plugin/bkit-readguard.js`, `.bkit/version`), and this build's `docs/plans/` artifacts & ledgers.
- Off-limits: `.bkit/core/engine/install/write.ts`, `.bkit/core/engine/render/hosts.ts`, `.bkit/core/.bkit/providers.md`, `.github/workflows/*`.
- Removes: Single-digest `agRetryFile` overwrite, hardcoded 2000-line `read_file` assumption / false repeat-read denial on `ByteOffset > 0`, and `payload.cwd` omission.
