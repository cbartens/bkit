# Brief: group 1 — Fix Antigravity hook payload, retry store, and ReadGuard pagination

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

## Where it fits

- Group 1: Fix Antigravity hook payload, retry store, and ReadGuard pagination — this group
  - TASK 1: Support top-level `payload.cwd` and multi-digest retry tracking in `antigravity-hook.js` — open
  - TASK 2: Handle App 2.0 `read_file` 800-line default limit and `ByteOffset` pagination in ReadGuard — open
  - TASK 3: Re-render hooks across hosts and verify parity — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Support top-level `payload.cwd` and multi-digest retry tracking in `antigravity-hook.js`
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

- [ ] **TASK 2:** Handle App 2.0 `read_file` 800-line default limit and `ByteOffset` pagination in ReadGuard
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

- [ ] **TASK 3:** Re-render hooks across hosts and verify parity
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

Reuse Inventory rows left out: 4; Architecture entries left out: 0 — read them in docs/plans/202611/1118-fix-antigravity-readguard-plan.md § Reuse Inventory and § Architecture & Component Changes.

## Deviations

Applicable decisions / verified facts:
- In `fromAntigravityPayload` (`.bkit/core/hooks/antigravity-hook.js`), check `typeof args.Cwd === "string" && args.Cwd` before falling back to `typeof payload.cwd === "string" && payload.cwd ? payload.cwd : root`.
- Keep ONLY SHA-256 hex digests in the `agRetryFile` JSON array (bounded <= 32 entries, backwards-compatible read of legacy single-digest string) to preserve the no-cleartext-secrets/paths invariant in `guardrails-antigravity.integration.test.ts:350-359`.
- Verify `gateguard-parity.integration.test.ts` stays green alongside `guardrails-antigravity.integration.test.ts` and `readguard-parity.integration.test.ts`.
- Outer-driver retirement of `.agents/plugins/bkit/hooks/bkit-readguard.cjs` belongs to another issue; `bkit upgrade` here updates the managed block only.
- Allowed files: `.bkit/core/hooks/antigravity-hook.js`, `.bkit/core/hooks/readguard-engine.js`, `.bkit/core/hooks/readguard-payload.js`, `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`, `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts`, upgraded hook mirrors (`.agents/plugins/bkit/hooks/*.cjs`, `.claude/hooks/bkit-readguard.cjs`, `.cursor/hooks/bkit-readguard.cjs`, `.codex/hooks/bkit-readguard.cjs`, `.opencode/plugin/bkit-readguard.js`, `.bkit/version`), and this build's `docs/plans/` artifacts & ledgers.
- Off-limits: `.bkit/core/engine/install/write.ts`, `.bkit/core/engine/render/hosts.ts`, `.bkit/core/.bkit/providers.md`, `.github/workflows/*`.
- Removes: Single-digest `agRetryFile` overwrite, hardcoded 2000-line `read_file` assumption / false repeat-read denial on `ByteOffset > 0`, and `payload.cwd` omission.
