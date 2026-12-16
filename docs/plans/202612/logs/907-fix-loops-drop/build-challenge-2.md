Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Crafted `parentSha` in `status.jsonl` injects `git diff` options in `loopProgress()` to silently create or truncate arbitrary writable files or crash on NUL bytes
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:512` · **Goal:** unnamed-attacker · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/counters.ts:507-532`, `.bkit/core/engine/commands/lib.ts:1032-1042`, `.bkit/core/engine/commands/workflow/open-decision.ts:774-775`, `docs/security.md:22,266`
  - **DONE WHEN:** `sourceChanged()` in `.bkit/core/engine/commands/workflow/counters.ts` enforces a runtime string type-guard and strict hex commit SHA allowlist (`typeof sha === "string" && /^[0-9a-f]{7,64}$/i.test(sha)`, matching `.bkit/core/engine/commands/workflow/open-decision.ts:775` and `docs/security.md` § Trust boundaries / § Shell Injection) on both `fromSha` and `toSha` before invoking `runGit` for both `first..last` and `prev..last`, returning `null` without spawning `git` when either value is non-string, option-like, or non-hex (preventing arbitrary file creation or truncation via `git diff` options and uncaught `TypeError` on NUL bytes while keeping existing non-hex fixture tests returning `codeChanged: null`), with `pnpm build` updating `dist/commands/workflow/counters.js`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress rejects option-like and NUL-bearing parentSha values without invoking git` fails on `sourceChanged` passing unvalidated `first.parentSha` and `prev.parentSha` values to `git diff`, which truncates an existing file via a git output flag (returning `codeChanged: false` instead of `null`) and throws `TypeError` on a NUL byte in `parentSha`

<!-- bkit:task 1 end -->
