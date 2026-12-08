# Fix Antigravity ReadGuard Pagination, Parallel Retries, and cwd Implementation Plan

## Context & Goals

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
| fails open within timeout when a retry lock cannot be broken | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 8 |
| preserves the gateguard retry digest when a driver normalizes the payload before bkitGateguard | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 9 |

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — shared hook parts under `.bkit/core/hooks/` and rendered host mirrors | `docs/architecture.md` § Containers, § File placement | covered | None — no new file kind, container, or package boundary changes. |
| technology | `docs/technology.md` | yes — Node.js hook conventions and canonical source mirroring | `docs/technology.md` § Stack, § Conventions | covered | None — shared hook parts stay plain JS and mirrors refresh via `bkit upgrade`. |
| security | `docs/security.md` | yes — world-readable OS temp retry store privacy and fail-open hook contract | `docs/security.md` § Trust boundaries, § Shell-Edit Inspection (GateGuard hooks) | covered | None — `agRetryFile` keeps SHA-256 hex digests only (<= 32 entries) and fails open on corrupt JSON or I/O errors. |
| testing | `docs/testing.md` | yes — integration tier for spawned host hook parity suites | `docs/testing.md` § Where tests live, § Key test files (lines 918-921) | covered | None — existing rows for `guardrails-antigravity`, `gateguard-parity`, and `readguard-parity` remain accurate. |
| providers | `.bkit/providers.md` | yes — Antigravity `PreToolUse` envelope, deny-once advisory transport, and ReadGuard | `.bkit/providers.md` § ReadGuard (lines 485-512) | partial | Prose updates to `.bkit/core/.bkit/providers.md` are out of scope here and consolidated in the Wave 2 docs/telemetry issue. |
| data-schema | `docs/data-schema.md` | no — no database or checkout ledger schema changes | `docs/data-schema.md` § Overview | none | Not applicable: ephemeral OS temp state only. |
| observability | `docs/observability.md` | no — no CLI signal, status event, or telemetry schema changes | `docs/observability.md` § Signals | none | Not applicable: hook stdout contract is unchanged. |
| design, deployments, noise, setup | `docs/design.md`, `docs/deployments.md`, `docs/noise.md`, `docs/setup.md` | no — no UI, CI/release pipeline, alert threshold, or local setup changes | none | none | Not applicable: hook helper bug fixes only. |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Resolve Antigravity `cwd` with `args.Cwd` → `payload.cwd` → `workspacePaths[0]` fallback | `.bkit/core/hooks/antigravity-hook.js` | `git grep -n "fromAntigravityPayload" .bkit/core/`, read `antigravity-hook.js:16-29` and `docs/capabilities.md` § Register | `fromAntigravityPayload` in `.bkit/core/hooks/antigravity-hook.js` — adapts the Antigravity envelope for all four Antigravity hooks, missing `payload.cwd` fallback | EXTEND | Check `typeof args.Cwd === "string" && args.Cwd` first, then fall back to `typeof payload.cwd === "string" && payload.cwd ? payload.cwd : root`. |
| Track concurrent pending `adviseOnce` digests per `(hook, sessionId)` | `.bkit/core/hooks/antigravity-hook.js` | `git grep -n "adviseOnce\|agRetryFile" .bkit/core/`, read `antigravity-hook.js:46-100` and `guardrails-antigravity.integration.test.ts:350-382` | `adviseOnceDelivery` and `agRetryFile` in `.bkit/core/hooks/antigravity-hook.js` — own per-user SHA-256 retry state and fail-open handling, overwriting a single hex string | EXTEND | Store a bounded JSON array (<= 32 SHA-256 hex digests) in `agRetryFile`, accept legacy plain-hex single-digest content on read, consume only the matched digest on retry, and fail open on corrupt JSON. |
| Per-tool default line cap (800 for `read_file`, 2000 default) and `ByteOffset > 0` continuation bypass in ReadGuard | `.bkit/core/hooks/readguard-engine.js`, `.bkit/core/hooks/readguard-payload.js` | `git grep -n "toolReadTarget\|READ_TOOL_DEFAULT_LIMIT\|bkitReadguard" .bkit/core/`, read `readguard-engine.js:1-125` and `readguard-payload.js:1-72` | `toolReadTarget` in `.bkit/core/hooks/readguard-engine.js` and `bkitReadguard` in `.bkit/core/hooks/readguard-payload.js` — extract read-tool ranges across hosts | EXTEND | Add optional `defaultLimit = READ_TOOL_DEFAULT_LIMIT` parameter to `toolReadTarget`; in `bkitReadguard`, return `null` when `(intOrUndefined(input.ByteOffset) ?? 0) > 0` and pass `800` as `defaultLimit` when `tool === "read_file"`. |
| Integration tests for parallel `adviseOnce` retries, `payload.cwd` fallback, and App 2.0 `read_file` pagination | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`, `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | `git grep -l "antigravity-hook\|readguard" .bkit/core/engine/audits/hooks/`, read both test suites plus `gateguard-parity.integration.test.ts` | `guardrails-antigravity.integration.test.ts` and `readguard-parity.integration.test.ts` — spawn generated host hooks against isolated temp workspaces | EXTEND | Add integration cases to the existing suites using their spawn helpers. |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Fix Antigravity hook payload, retry store, and ReadGuard pagination

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Support top-level `payload.cwd` and multi-digest retry tracking in `antigravity-hook.js`
  - **READ:** `fromAntigravityPayload` in `.bkit/core/hooks/antigravity-hook.js`: current envelope adapter ignoring top-level `payload.cwd`
  - **READ:** `agRetryFile` in `.bkit/core/hooks/antigravity-hook.js`: per-user, per-hook, per-session retry file path
  - **READ:** `adviseOnceDelivery` in `.bkit/core/hooks/antigravity-hook.js`: current single-digest retry store and fail-open contract
  - **READ:** § Shell-Edit Inspection (GateGuard hooks) in `docs/security.md`: OS temp state privacy and fail-open advisory contract
  - **READ:** § Where tests live in `docs/testing.md`: integration test placement and runner
  - **READ:** `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`: existing `adviseOnce` fail-open assertions that stay green
  - **UPDATE:** `fromAntigravityPayload` in `.bkit/core/hooks/antigravity-hook.js`: resolve `cwd` as `typeof args.Cwd === "string" && args.Cwd ? args.Cwd : typeof payload.cwd === "string" && payload.cwd ? payload.cwd : root`
  - **UPDATE:** `adviseOnceDelivery` in `.bkit/core/hooks/antigravity-hook.js`: store a bounded JSON array of up to 32 SHA-256 hex digests (no cleartext paths or commands) in `agRetryFile`, accept legacy plain-hex single-digest content on read, consume only the matched digest on retry (removing the file when empty), and fail open on corrupt JSON or I/O errors
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`: add integration tests covering 3 parallel `adviseOnce` calls retried out of order, the 32-digest cap, legacy single-digest files, corrupt-JSON fail-open, the no-cleartext invariant, and `args.Cwd` → `payload.cwd` → `workspacePaths[0]` resolution
  - **DONE WHEN:** 3 parallel calls held by `adviseOnce` each pass on retry regardless of order and consume only their matched digest, `agRetryFile` holds at most 32 SHA-256 hex digests with no cleartext paths or commands, legacy single-digest files pass on retry and corrupt JSON fails open, `fromAntigravityPayload` resolves `cwd` in priority order non-empty `args.Cwd` → non-empty `payload.cwd` → `workspacePaths[0]`, and `guardrails-antigravity.integration.test.ts` and `gateguard-parity.integration.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `allows parallel adviseOnce retries without ping-ponging` fails on a later parallel call overwriting the earlier call's pending retry digest
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `uses top-level payload.cwd when args.Cwd is absent` fails on `fromAntigravityPayload` falling back to `workspacePaths[0]` instead of `payload.cwd`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Handle App 2.0 `read_file` 800-line default limit and `ByteOffset` pagination in ReadGuard
  - **READ:** `READ_TOOL_DEFAULT_LIMIT` in `.bkit/core/hooks/readguard-engine.js`: default 2000-line read limit for `Read` and `view_file`
  - **READ:** `toolReadTarget` in `.bkit/core/hooks/readguard-engine.js`: read-tool line-range calculation
  - **READ:** `intOrUndefined` in `.bkit/core/hooks/readguard-payload.js`: integer coercion helper for tool input fields
  - **READ:** `bkitReadguard` in `.bkit/core/hooks/readguard-payload.js`: read-tool target extraction across hosts
  - **READ:** § ReadGuard in `.bkit/providers.md`: five-host ReadGuard contract and byte-identical managed blocks
  - **UPDATE:** `toolReadTarget` in `.bkit/core/hooks/readguard-engine.js`: accept an optional `defaultLimit = READ_TOOL_DEFAULT_LIMIT` parameter used when neither explicit `end` nor positive integer `limit` is given
  - **UPDATE:** `bkitReadguard` in `.bkit/core/hooks/readguard-payload.js`: return `null` when `(intOrUndefined(input.ByteOffset) ?? 0) > 0`, and pass `800` as `defaultLimit` to `toolReadTarget` when `tool === "read_file"` (keeping `2000` for `Read` and `view_file`)
  - **UPDATE:** `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts`: add integration tests covering `read_file` 800-line default pagination (`1-800` then `801-1600`, while `Read` and `view_file` keep `2000` and small-file repeat reads still trigger), and `ByteOffset > 0` continuations on >46,080-byte slices
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `read_file` without `StartLine` or `EndLine` records lines `1-800` so `StartLine: 801, EndLine: 1600` passes (`Read` and `view_file` still record `1-2000`), `read_file` with `ByteOffset > 0` (including on a >46,080-byte slice) returns `null` without a repeat-read denial, genuine repeat reads of small files without `ByteOffset` still emit the ReadGuard advisory, and `readguard-parity.integration.test.ts` passes across all five hosts
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `read_file uses 800-line default cap so lines 801-1600 are not flagged as repeat` fails on `read_file` recording lines `1-2000` and denying the `801-1600` follow-up read
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `read_file with ByteOffset > 0 is not flagged as a repeat read` fails on `ByteOffset: 46080` triggering a repeat-read advisory on the same line range

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Re-render hooks across hosts and verify parity
  - **READ:** § File placement in `docs/architecture.md`: canonical hook sources vs installed host mirrors
  - **READ:** § Conventions in `docs/technology.md`: canonical source editing and mirror regeneration
  - **READ:** `.bkit/core/engine/audits/hooks/antigravity-hook-commands.integration.test.ts`: installed Antigravity hook command parity check
  - **UPDATE:** `.agents/plugins/bkit/hooks/bkit-gateguard.cjs`: refresh managed block via `pnpm bkit upgrade`
  - **UPDATE:** `.agents/plugins/bkit/hooks/bkit-guardrails.cjs`: refresh managed block via `pnpm bkit upgrade`
  - **UPDATE:** `.agents/plugins/bkit/hooks/bkit-readguard.cjs`: refresh managed block via `pnpm bkit upgrade` (managed block only; outer driver stays untouched)
  - **UPDATE:** `.agents/plugins/bkit/hooks/bkit-rules.cjs`: refresh managed block via `pnpm bkit upgrade`
  - **UPDATE:** `.claude/hooks/bkit-readguard.cjs`: refresh managed block via `pnpm bkit upgrade`
  - **UPDATE:** `.cursor/hooks/bkit-readguard.cjs`: refresh managed block via `pnpm bkit upgrade`
  - **UPDATE:** `.codex/hooks/bkit-readguard.cjs`: refresh managed block via `pnpm bkit upgrade`
  - **UPDATE:** `.opencode/plugin/bkit-readguard.js`: refresh managed block via `pnpm bkit upgrade`
  - **UPDATE:** `.bkit/version`: refresh `canonicalHashes` for re-rendered host hooks via `pnpm bkit upgrade`
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `pnpm bkit upgrade` updates the managed blocks in all rendered host hooks and `.bkit/version`, `pnpm bkit check` exits 0 with no drift, and `guardrails-antigravity.integration.test.ts`, `readguard-parity.integration.test.ts`, `gateguard-parity.integration.test.ts`, and `antigravity-hook-commands.integration.test.ts` all pass
  - **TEST FIRST:** n/a — generated hook mirror refresh verified by `bkit check` and Tasks 1-2 integration tests

<!-- bkit:task 3 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Concurrent parallel hook invocations race on `agRetryFile`, dropping pending digests and resurrecting consumed retries
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/antigravity-hook.js:101` · **Round:** 1
  - **DONE WHEN:** `adviseOnceDelivery` in `.bkit/core/hooks/antigravity-hook.js` serializes its read-modify-write of `agRetryFile` behind a bounded lock file (`fs.openSync(..., "wx")` with stale-lock recovery and `finally` unlink), reads `file` directly catching `ENOENT` instead of `existsSync` followed by `readFileSync`, and writes updates atomically via a sibling temp file plus `fs.renameSync` while preserving the 32-entry SHA-256 hex digest array cap, legacy single-digest compatibility, no-cleartext invariant, and fail-open behavior on lock or I/O errors (`docs/security.md` § Shell-Edit Inspection, `docs/testing.md` § Concurrent invocations collide on disk, `.bkit/providers.md` § GateGuard & § ReadGuard); rendered Antigravity hook mirrors (`.agents/plugins/bkit/hooks/*.cjs`) and `.bkit/version` are refreshed via `pnpm bkit upgrade`, and `guardrails-antigravity.integration.test.ts` passes with concurrent `Promise.all` hook spawns holding every digest, allowing every concurrent retry on the first attempt, and deleting the retry file cleanly.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `persists and consumes all digests when parallel hook processes run concurrently` fails on concurrent `Promise.all` spawns of `bkit-guardrails.cjs` losing pending digests during the initial hold batch (denying retries again) and resurrecting consumed digests during concurrent retries (leaving a residual retry file on disk)

<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->

- [x] **TASK 5:** `read_file` with explicit `EndLine` spanning more than 800 lines over-records unread lines and falsely denies the next page
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/readguard-engine.js:108` · **Round:** 1
  - **DONE WHEN:** `toolReadTarget` in `.bkit/core/hooks/readguard-engine.js` supports an optional positive integer `maxLimit` cap (clamping `e` to `Math.min(e, s + maxLimit - 1)`) and `bkitReadguard` in `.bkit/core/hooks/readguard-payload.js` passes `800` for `tool === "read_file"` so requests with explicit `EndLine > StartLine + 799` record at most 800 lines while `Read` and `view_file` keep their existing uncapped explicit range behavior (`.bkit/providers.md` § ReadGuard); rendered host ReadGuard mirrors and `.bkit/version` are refreshed via `pnpm bkit upgrade`, and `readguard-parity.integration.test.ts` passes across all five hosts.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `read_file clamps explicit EndLine to 800 lines so lines 801-1600 are not flagged as repeat` fails on `read_file` with `StartLine: 1, EndLine: 1600` recording lines 1-1600 and denying the follow-up `StartLine: 801, EndLine: 1600` read

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [x] **TASK 6:** Corrupt or schema-invalid `agRetryFile` is never removed, permanently disabling `adviseOnce` for the rest of the conversation
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/antigravity-hook.js:103` · **Round:** 1
  - **DONE WHEN:** When `readPendingDigests` in `.bkit/core/hooks/antigravity-hook.js` fails to parse JSON (`SyntaxError`) or rejects a schema-invalid JSON payload (such as `{}` or `["not-a-digest"]`), `adviseOnceDelivery` unlinks the corrupt file inside a guarded `try { fs.rmSync(file, { force: true }); } catch {}` before returning `{ decision: { decision: "allow" }, delivered: false }` so the affected call fails open without acknowledging undelivered targets (`docs/security.md` § Shell-Edit Inspection, `.bkit/providers.md` § GateGuard `state-fallback`) and subsequent calls in the same conversation recover and deliver advisories normally; rendered Antigravity hook mirrors (`.agents/plugins/bkit/hooks/*.cjs`) and `.bkit/version` are refreshed via `pnpm bkit upgrade`, and `guardrails-antigravity.integration.test.ts` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `recovers adviseOnce delivery after failing open on a corrupt or schema-invalid retry file` fails on a subsequent call in the same conversation after corrupt (`{not-json`) or schema-invalid (`{}`) retry-file content still returning `{ decision: "allow" }` instead of delivering the deny-once advisory

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [x] **TASK 7:** Unrecovered corrupt retry file from non-atomic in-place writes permanently silences Antigravity `adviseOnce` outbound-fetch and quality-gate advisories for the session
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/antigravity-hook.js:102` · **Round:** 1
  - **DONE WHEN:** `adviseOnceDelivery` in `.bkit/core/hooks/antigravity-hook.js` writes pending-digest updates atomically via a unique sibling temp file (`mode: 0o600`) and `fs.renameSync` (cleaning up on error) so concurrent parallel hooks cannot tear variable-length JSON into trailing garbage, and when `readPendingDigests` encounters corrupt JSON or an invalid schema on a verified owned regular file it fails open for that single call (`{ decision: { decision: "allow" }, delivered: false }`) while best-effort unlinking the corrupt file so subsequent non-allowlisted outbound-fetch (`bkit-guardrails.cjs`) and quality-gate config (`bkit-gateguard.cjs`) advisories in the same conversation recover instead of staying silently disabled (per `.bkit/providers.md` § Network allowlist and `docs/security.md` § Shell-Edit Inspection), with rendered Antigravity hook mirrors refreshed via `bkit upgrade`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `recovers adviseOnce advisories after a corrupt retry file fails open once` fails on a second non-allowlisted `curl` or `replace_file_content` call in the same conversation still returning `{ decision: "allow" }` because the corrupt retry file is never cleared

<!-- bkit:task 7 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 2 findings

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Unremovable retry lock file or directory triggers an unbounded 100%-CPU infinite loop in `agAcquireLock`, hanging Antigravity hooks instead of failing open
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/antigravity-hook.js:162` · **Round:** 2
  - **DONE WHEN:** `agAcquireLock` in `.bkit/core/hooks/antigravity-hook.js` checks `Date.now() >= deadline` unconditionally on every `EEXIST` iteration before retrying (never executing `continue` ahead of the deadline check), sleeps `AG_LOCK_POLL_MS` when `agBreakStaleLock` returns `false`, and `agBreakStaleLock` rethrows non-`EEXIST` open errors (such as `EACCES` or `EROFS`) so an unwritable retry directory with an existing `.lock` (fresh or stale), a directory at `.lock` or `.lock.break`, or an unowned lock in shared temp fails open cleanly (`{ decision: "allow" }`) within `AG_LOCK_WAIT_MS` (matching the fail-open and 1-second hook timeout contracts in `docs/security.md` § Shell-Edit Inspection and `.bkit/providers.md` § GateGuard & § ReadGuard); rendered Antigravity hook mirrors (`.agents/plugins/bkit/hooks/*.cjs`) are refreshed via `pnpm bkit upgrade`, and `guardrails-antigravity.integration.test.ts` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `fails open within timeout when a retry lock cannot be broken` fails on `bkit-guardrails.cjs` and `bkit-gateguard.cjs` hanging until `ETIMEDOUT` when an existing `.lock` sits in a read-only `0o555` retry directory or when `.lock` is a stale directory because `agAcquireLock` hits `continue` in the stale-lock branch and bypasses `Date.now() >= deadline` forever

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** Calling `fromAntigravityPayload` before `bkitGateguard` schedules duplicate cleanup microtasks that immediately delete the newly persisted retry digest
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/antigravity-hook.js:266` · **Round:** 2
  - **DONE WHEN:** `agScheduleGateRetryCleanup` in `.bkit/core/hooks/antigravity-hook.js` deduplicates pending cleanup microtasks per `key` within the current turn (for example with an in-flight scheduled-cleanup `Set` cleared inside the microtask before checking `agHandledDeliveries.delete(key)`), so invoking `fromAntigravityPayload(raw)` and then `bkitGateguard(p)` or `bkitGateguard(raw)` (the documented pass-through and custom-driver contract in `.bkit/providers.md` § GateGuard Customized drivers and `fromAntigravityPayload`) keeps the persisted retry digest intact after a `deny` and allows the retry even when GateGuard's `bkit-gateguard-<uid>` state folder is unwritable (`docs/security.md` § Shell-Edit Inspection, `.bkit/providers.md` § GateGuard `state-fallback`); rendered Antigravity hook mirrors (`.agents/plugins/bkit/hooks/*.cjs`) are refreshed via `pnpm bkit upgrade`, and `guardrails-antigravity.integration.test.ts` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `preserves the gateguard retry digest when a driver normalizes the payload before bkitGateguard` fails on the second queued microtask consuming the just-written `gateguard.<session>.json` digest immediately after `bkitGateguard(fromAntigravityPayload(raw))` returns `deny`, leaving no retry file on disk and denying the identical retry again when `bkit-gateguard-<uid>` is unwritable

<!-- bkit:task 9 end -->
<!-- bkit:group 3 end -->
