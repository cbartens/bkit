Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Unremovable retry lock file or directory triggers an unbounded 100%-CPU infinite loop in `agAcquireLock`, hanging Antigravity hooks instead of failing open
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/antigravity-hook.js:162`
  - **DONE WHEN:** `agAcquireLock` in `.bkit/core/hooks/antigravity-hook.js` checks `Date.now() >= deadline` unconditionally on every `EEXIST` iteration before retrying (never executing `continue` ahead of the deadline check), sleeps `AG_LOCK_POLL_MS` when `agBreakStaleLock` returns `false`, and `agBreakStaleLock` rethrows non-`EEXIST` open errors (such as `EACCES` or `EROFS`) so an unwritable retry directory with an existing `.lock` (fresh or stale), a directory at `.lock` or `.lock.break`, or an unowned lock in shared temp fails open cleanly (`{ decision: "allow" }`) within `AG_LOCK_WAIT_MS` (matching the fail-open and 1-second hook timeout contracts in `docs/security.md` § Shell-Edit Inspection and `.bkit/providers.md` § GateGuard & § ReadGuard); rendered Antigravity hook mirrors (`.agents/plugins/bkit/hooks/*.cjs`) are refreshed via `pnpm bkit upgrade`, and `guardrails-antigravity.integration.test.ts` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `fails open within timeout when a retry lock cannot be broken` fails on `bkit-guardrails.cjs` and `bkit-gateguard.cjs` hanging until `ETIMEDOUT` when an existing `.lock` sits in a read-only `0o555` retry directory or when `.lock` is a stale directory because `agAcquireLock` hits `continue` in the stale-lock branch and bypasses `Date.now() >= deadline` forever

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Calling `fromAntigravityPayload` before `bkitGateguard` schedules duplicate cleanup microtasks that immediately delete the newly persisted retry digest
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/antigravity-hook.js:266`
  - **DONE WHEN:** `agScheduleGateRetryCleanup` in `.bkit/core/hooks/antigravity-hook.js` deduplicates pending cleanup microtasks per `key` within the current turn (for example with an in-flight scheduled-cleanup `Set` cleared inside the microtask before checking `agHandledDeliveries.delete(key)`), so invoking `fromAntigravityPayload(raw)` and then `bkitGateguard(p)` or `bkitGateguard(raw)` (the documented pass-through and custom-driver contract in `.bkit/providers.md` § GateGuard Customized drivers and `fromAntigravityPayload`) keeps the persisted retry digest intact after a `deny` and allows the retry even when GateGuard's `bkit-gateguard-<uid>` state folder is unwritable (`docs/security.md` § Shell-Edit Inspection, `.bkit/providers.md` § GateGuard `state-fallback`); rendered Antigravity hook mirrors (`.agents/plugins/bkit/hooks/*.cjs`) are refreshed via `pnpm bkit upgrade`, and `guardrails-antigravity.integration.test.ts` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `preserves the gateguard retry digest when a driver normalizes the payload before bkitGateguard` fails on the second queued microtask consuming the just-written `gateguard.<session>.json` digest immediately after `bkitGateguard(fromAntigravityPayload(raw))` returns `deny`, leaving no retry file on disk and denying the identical retry again when `bkit-gateguard-<uid>` is unwritable

<!-- bkit:task 2 end -->
