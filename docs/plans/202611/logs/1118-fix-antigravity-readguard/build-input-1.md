## Session Prompt — this run's, newer than everything below

/bkit-build #1118 publish=false

Applicable decisions / verified facts:
- In `fromAntigravityPayload` (`.bkit/core/hooks/antigravity-hook.js`), check `typeof args.Cwd === "string" && args.Cwd` before falling back to `typeof payload.cwd === "string" && payload.cwd ? payload.cwd : root`.
- Keep ONLY SHA-256 hex digests in the `agRetryFile` JSON array (bounded <= 32 entries, backwards-compatible read of legacy single-digest string) to preserve the no-cleartext-secrets/paths invariant in `guardrails-antigravity.integration.test.ts:350-359`.
- Verify `gateguard-parity.integration.test.ts` stays green alongside `guardrails-antigravity.integration.test.ts` and `readguard-parity.integration.test.ts`.
- Outer-driver retirement of `.agents/plugins/bkit/hooks/bkit-readguard.cjs` belongs to another issue; `bkit upgrade` here updates the managed block only.
- Allowed files: `.bkit/core/hooks/antigravity-hook.js`, `.bkit/core/hooks/readguard-engine.js`, `.bkit/core/hooks/readguard-payload.js`, `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`, `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts`, upgraded hook mirrors (`.agents/plugins/bkit/hooks/*.cjs`, `.claude/hooks/bkit-readguard.cjs`, `.cursor/hooks/bkit-readguard.cjs`, `.codex/hooks/bkit-readguard.cjs`, `.opencode/plugin/bkit-readguard.js`, `.bkit/version`), and this build's `docs/plans/` artifacts & ledgers.
- Off-limits: `.bkit/core/engine/install/write.ts`, `.bkit/core/engine/render/hosts.ts`, `.bkit/core/.bkit/providers.md`, `.github/workflows/*`.
- Removes: Single-digest `agRetryFile` overwrite, hardcoded 2000-line `read_file` assumption / false repeat-read denial on `ByteOffset > 0`, and `payload.cwd` omission.

## Issue description — oldest

### Narrative

Three runtime bugs in bkit's shared Antigravity hook helpers cause false denials, ping-pong loops, and wrong `cwd` resolution in Antigravity App 2.0:

1. **App 2.0 `read_file` pagination false-denials:** Antigravity App 2.0's `read_file` caps every call at **800 lines or 46,080 bytes** and continues byte-truncated reads with `ByteOffset` on the same `StartLine` / `EndLine`. `.bkit/core/hooks/readguard-engine.js` hardcodes `READ_TOOL_DEFAULT_LIMIT = 2000`, and `.bkit/core/hooks/readguard-payload.js` ignores `ByteOffset`. Reading a large file in chunks (`1-800` then `801-1600`, or `ByteOffset: 46080`) triggers false repeat-read denials.
2. **Parallel `adviseOnce` deny ping-pong loop:** `.bkit/core/hooks/antigravity-hook.js` stores a single sha256 digest in `bkit-antigravity-retry-<uid>/<hook>.<session>.json`. When an agent emits 2+ parallel calls in one turn that both hit `adviseOnce` (such as `readguard` or `guardrails` fetch/shell-edit advisories), Call B overwrites Call A's digest; on retry both calls miss the single stored digest and deny each other repeatedly.
3. **Hook `cwd` ignores top-level `payload.cwd`:** `fromAntigravityPayload` in `.bkit/core/hooks/antigravity-hook.js` sets `cwd: typeof args.Cwd === "string" ? args.Cwd : root`, ignoring Antigravity's top-level `payload.cwd`. Because App 2.0 `run_command` has no `args.Cwd`, worktree or subdirectory commands always resolve relative paths against `workspacePaths[0]`.

### Success Criteria

- `read_file` with no `StartLine` / `EndLine` records an 800-line range (while `Read` and `view_file` keep 2000), so a follow-up `StartLine: 801, EndLine: 1600` is not flagged as a repeat read.
- `read_file` with `ByteOffset > 0` is never flagged as a repeat read, and a read whose target slice exceeds 46,080 bytes does not false-flag a byte-offset continuation.
- Two or more parallel tool calls triggering `adviseOnce` in the same conversation each pass on their next identical retry without overwriting each other's retry record.
- `fromAntigravityPayload` resolves `cwd` in priority order `args.Cwd` → `payload.cwd` → `workspacePaths[0]`.
- Re-rendered Antigravity hooks (and other hosts sharing `readguard-engine.js` / `readguard-payload.js`) pass all parity integration tests and `bkit check`.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `read_file` called twice on a small file (<800 lines, <46,080 bytes) with no `ByteOffset` | Second call is still flagged as a repeat read |
| `read_file` called on a >46,080-byte file with `StartLine: 1, EndLine: 800`, then again with `StartLine: 1, EndLine: 800, ByteOffset: 46080` | Continuation passes with no repeat-read denial |
| 3 parallel calls denied by `adviseOnce` in one turn, retried in any order on the next turn | All 3 retries pass and each matching digest is consumed |
| Retry store grows over a long session or holds an old single-line hex string from an earlier bkit version | Store reads legacy single-digest format gracefully, caps entries (e.g. 32), and fails open on corrupt JSON |
| `run_command` payload has top-level `payload.cwd` set to a linked worktree and no `args.Cwd` | `fromAntigravityPayload` sets `cwd` to `payload.cwd` |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `read_file` uses an 800-line default cap and allows `ByteOffset > 0` continuations without false repeat-read warnings | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` |
| `adviseOnce` lets 2+ interleaved parallel calls pass on their first retry and tolerates a legacy single-digest retry file | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` |
| `fromAntigravityPayload` prefers `args.Cwd`, then top-level `payload.cwd`, then `workspacePaths[0]` | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Fix Antigravity hook payload, retry store, and ReadGuard pagination
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Support top-level `payload.cwd` and multi-digest retry tracking in `antigravity-hook.js`
  - **READ:** `fromAntigravityPayload` and `adviseOnceDelivery` in `.bkit/core/hooks/antigravity-hook.js`: current envelope adapter and single-digest retry store
  - **UPDATE:** `fromAntigravityPayload` in `.bkit/core/hooks/antigravity-hook.js`: resolve `cwd` as `typeof args.Cwd === "string" ? args.Cwd : typeof payload.cwd === "string" && payload.cwd ? payload.cwd : root`
  - **UPDATE:** `adviseOnceDelivery` in `.bkit/core/hooks/antigravity-hook.js`: store a bounded JSON array of pending digests (capped at 32) instead of a single string, accepting legacy plain-hex file content on read and consuming only the matched digest on retry
  - **DONE WHEN:** Parallel calls held by `adviseOnce` each pass on retry regardless of order, and `fromAntigravityPayload` resolves `payload.cwd` when `args.Cwd` is absent
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `allows parallel adviseOnce retries without ping-ponging` fails on the second parallel call overwriting the first retry digest
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `uses top-level payload.cwd when args.Cwd is absent` fails on `fromAntigravityPayload` falling back to `workspacePaths[0]` instead of `payload.cwd`
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Handle App 2.0 `read_file` 800-line default limit and `ByteOffset` pagination in ReadGuard
  - **READ:** `toolReadTarget` and `READ_TOOL_DEFAULT_LIMIT` in `.bkit/core/hooks/readguard-engine.js`: default line-limit calculation
  - **READ:** `bkitReadguard` in `.bkit/core/hooks/readguard-payload.js`: read-tool target extraction
  - **UPDATE:** `toolReadTarget` in `.bkit/core/hooks/readguard-engine.js`: accept an optional per-tool default limit parameter (defaulting to `READ_TOOL_DEFAULT_LIMIT = 2000`)
  - **UPDATE:** `bkitReadguard` in `.bkit/core/hooks/readguard-payload.js`: pass default limit `800` when `tool === "read_file"`, and return `null` (skip repeat-read warning) when `intOrUndefined(input.ByteOffset) > 0`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `read_file` without `StartLine`/`EndLine` records lines `1-800` (so `801-1600` passes), `ByteOffset > 0` continuations pass, and genuine repeat reads of `read_file` still trigger the advisory
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `read_file uses 800-line default cap so lines 801-1600 are not flagged as repeat` fails on `read_file` recording `1-2000`
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `read_file with ByteOffset > 0 is not flagged as a repeat read` fails on `ByteOffset: 46080` triggering a repeat-read advisory
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Re-render hooks across hosts and verify parity
  - **UPDATE:** rendered hook mirrors via `pnpm build && pnpm bkit upgrade`
  - **DEPENDS ON:** 2
  - **DONE WHEN:** All rendered host hooks carry the updated parts, `pnpm bkit check` exits 0, and `readguard-parity` / `guardrails-antigravity` integration tests pass
  - **TEST FIRST:** n/a — generated hook mirror refresh verified by `bkit check` and Task 1-2 integration tests
<!-- bkit:task 3 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Assumption:** Keeping the retry set in `agRetryFile` as SHA-256 digests only (no cleartext paths or commands) preserves the existing world-readable temp-file privacy invariant documented in `antigravity-hook.js`.

### Breaking Changes & Naming

- None. Legacy single-digest retry files are read cleanly without error.

### Out of Scope

- Retiring stale consumer outer drivers and `PreToolUse` `bkit-rules.cjs` in `hooks.json` (handled in sibling child issue).
- Updating `.bkit/core/.bkit/providers.md` prose beyond hook comments (consolidated in Wave 2 docs/telemetry issue).

### References

- Parent feature: [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116)
- [#1114 — Antigravity plugin: native subagents, App 2.0 hooks, and shell cwd](https://github.com/cbartens/bkit/issues/1114)
- `.bkit/core/hooks/antigravity-hook.js`
- `.bkit/core/hooks/readguard-engine.js`
- `.bkit/core/hooks/readguard-payload.js`
