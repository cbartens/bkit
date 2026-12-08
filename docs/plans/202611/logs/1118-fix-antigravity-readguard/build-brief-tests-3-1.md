# Brief: group 3 — Challenge round 2 findings (tests)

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
| fails open within timeout when a retry lock cannot be broken | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 8 |
| preserves the gateguard retry digest when a driver normalizes the payload before bkitGateguard | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 9 |

## Where it fits

- Group 1: Fix Antigravity hook payload, retry store, and ReadGuard pagination — done
  - TASK 1: Support top-level `payload.cwd` and multi-digest retry tracking in `antigravity-hook.js` — done
  - TASK 2: Handle App 2.0 `read_file` 800-line default limit and `ByteOffset` pagination in ReadGuard — done
  - TASK 3: Re-render hooks across hosts and verify parity — done
- Group 2: Challenge round 1 findings — done
  - TASK 4: Concurrent parallel hook invocations race on `agRetryFile`, dropping pending digests and resurrecting consumed retries — done
  - TASK 5: `read_file` with explicit `EndLine` spanning more than 800 lines over-records unread lines and falsely denies the next page — done
  - TASK 6: Corrupt or schema-invalid `agRetryFile` is never removed, permanently disabling `adviseOnce` for the rest of the conversation — done
  - TASK 7: Unrecovered corrupt retry file from non-atomic in-place writes permanently silences Antigravity `adviseOnce` outbound-fetch and quality-gate advisories for the session — done
- Group 3: Challenge round 2 findings — this group
  - TASK 8: Unremovable retry lock file or directory triggers an unbounded 100%-CPU infinite loop in `agAcquireLock`, hanging Antigravity hooks instead of failing open — open
  - TASK 9: Calling `fromAntigravityPayload` before `bkitGateguard` schedules duplicate cleanup microtasks that immediately delete the newly persisted retry digest — open

## The work

<!-- bkit:task 8 start -->
- [ ] **TASK 8:** Unremovable retry lock file or directory triggers an unbounded 100%-CPU infinite loop in `agAcquireLock`, hanging Antigravity hooks instead of failing open
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/antigravity-hook.js:162` · **Round:** 2
  - **DONE WHEN:** `agAcquireLock` in `.bkit/core/hooks/antigravity-hook.js` checks `Date.now() >= deadline` unconditionally on every `EEXIST` iteration before retrying (never executing `continue` ahead of the deadline check), sleeps `AG_LOCK_POLL_MS` when `agBreakStaleLock` returns `false`, and `agBreakStaleLock` rethrows non-`EEXIST` open errors (such as `EACCES` or `EROFS`) so an unwritable retry directory with an existing `.lock` (fresh or stale), a directory at `.lock` or `.lock.break`, or an unowned lock in shared temp fails open cleanly (`{ decision: "allow" }`) within `AG_LOCK_WAIT_MS` (matching the fail-open and 1-second hook timeout contracts in `docs/security.md` § Shell-Edit Inspection and `.bkit/providers.md` § GateGuard & § ReadGuard); rendered Antigravity hook mirrors (`.agents/plugins/bkit/hooks/*.cjs`) are refreshed via `pnpm bkit upgrade`, and `guardrails-antigravity.integration.test.ts` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `fails open within timeout when a retry lock cannot be broken` fails on `bkit-guardrails.cjs` and `bkit-gateguard.cjs` hanging until `ETIMEDOUT` when an existing `.lock` sits in a read-only `0o555` retry directory or when `.lock` is a stale directory because `agAcquireLock` hits `continue` in the stale-lock branch and bypasses `Date.now() >= deadline` forever
<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->
- [ ] **TASK 9:** Calling `fromAntigravityPayload` before `bkitGateguard` schedules duplicate cleanup microtasks that immediately delete the newly persisted retry digest
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/antigravity-hook.js:266` · **Round:** 2
  - **DONE WHEN:** `agScheduleGateRetryCleanup` in `.bkit/core/hooks/antigravity-hook.js` deduplicates pending cleanup microtasks per `key` within the current turn (for example with an in-flight scheduled-cleanup `Set` cleared inside the microtask before checking `agHandledDeliveries.delete(key)`), so invoking `fromAntigravityPayload(raw)` and then `bkitGateguard(p)` or `bkitGateguard(raw)` (the documented pass-through and custom-driver contract in `.bkit/providers.md` § GateGuard Customized drivers and `fromAntigravityPayload`) keeps the persisted retry digest intact after a `deny` and allows the retry even when GateGuard's `bkit-gateguard-<uid>` state folder is unwritable (`docs/security.md` § Shell-Edit Inspection, `.bkit/providers.md` § GateGuard `state-fallback`); rendered Antigravity hook mirrors (`.agents/plugins/bkit/hooks/*.cjs`) are refreshed via `pnpm bkit upgrade`, and `guardrails-antigravity.integration.test.ts` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `preserves the gateguard retry digest when a driver normalizes the payload before bkitGateguard` fails on the second queued microtask consuming the just-written `gateguard.<session>.json` digest immediately after `bkitGateguard(fromAntigravityPayload(raw))` returns `deny`, leaving no retry file on disk and denying the identical retry again when `bkit-gateguard-<uid>` is unwritable
<!-- bkit:task 9 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `adviseOnce` lets 2+ interleaved parallel calls pass on their first retry in any order, caps the SHA-256 digest store at 32 entries with no cleartext paths or commands, tolerates a legacy single-digest retry file, and fails open on corrupt JSON | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 1 |
| `fromAntigravityPayload` prefers non-empty `args.Cwd`, then top-level `payload.cwd`, then `workspacePaths[0]` | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 1 |
| persists and consumes all digests when parallel hook processes run concurrently | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 4 |
| recovers adviseOnce delivery after failing open on a corrupt or schema-invalid retry file | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 6 |
| recovers adviseOnce advisories after a corrupt retry file fails open once | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 7 |
| fails open within timeout when a retry lock cannot be broken | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 8 |
| preserves the gateguard retry digest when a driver normalizes the payload before bkitGateguard | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 9 |

## Deviations

Applicable decisions / verified facts:
- In `fromAntigravityPayload` (`.bkit/core/hooks/antigravity-hook.js`), check `typeof args.Cwd === "string" && args.Cwd` before falling back to `typeof payload.cwd === "string" && payload.cwd ? payload.cwd : root`.
- Keep ONLY SHA-256 hex digests in the `agRetryFile` JSON array (bounded <= 32 entries, backwards-compatible read of legacy single-digest string) to preserve the no-cleartext-secrets/paths invariant in `guardrails-antigravity.integration.test.ts:350-359`.
- Verify `gateguard-parity.integration.test.ts` stays green alongside `guardrails-antigravity.integration.test.ts` and `readguard-parity.integration.test.ts`.
- Outer-driver retirement of `.agents/plugins/bkit/hooks/bkit-readguard.cjs` belongs to another issue; `bkit upgrade` here updates the managed block only.
- Allowed files: `.bkit/core/hooks/antigravity-hook.js`, `.bkit/core/hooks/readguard-engine.js`, `.bkit/core/hooks/readguard-payload.js`, `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`, `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts`, upgraded hook mirrors (`.agents/plugins/bkit/hooks/*.cjs`, `.claude/hooks/bkit-readguard.cjs`, `.cursor/hooks/bkit-readguard.cjs`, `.codex/hooks/bkit-readguard.cjs`, `.opencode/plugin/bkit-readguard.js`, `.bkit/version`), and this build's `docs/plans/` artifacts & ledgers.
- Off-limits: `.bkit/core/engine/install/write.ts`, `.bkit/core/engine/render/hosts.ts`, `.bkit/core/.bkit/providers.md`, `.github/workflows/*`.
- Removes: Single-digest `agRetryFile` overwrite, hardcoded 2000-line `read_file` assumption / false repeat-read denial on `ByteOffset > 0`, and `payload.cwd` omission.
