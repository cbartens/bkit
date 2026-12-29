Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Quadratic `O(L^2)` scan in `advanceGlob` lets a crafted brace-separated glob stall OpenCode's in-process server and exhaust the 200 ms analysis deadline before `shellEditTargets`, bypassing hard-deny `live-file-write` and `ledger-write` on the first call
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/shell-lex.js:551` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/hooks/shell-lex.js:512-586`, `.bkit/core/hooks/guardrails-tiers.js:1500,1589-1623`, `docs/security.md` § Shell-Edit Inspection (`Fixed bounds`, `Advisory, fail-open`, `Hard denies on found targets`) · **Prior:** C1-8
  - **DONE WHEN:** `advanceGlob` in `.bkit/core/hooks/shell-lex.js` bounds bracket and brace lookups to `[start, end)` (never scanning past `end` into later alternatives, and skipping nested `}` lookups inside brace alternatives where `close` already marks the first `}`) so `globMatches` runs in strict `O(glob.length * sample.length)` time; a 40 KiB brace-separated unclosed-bracket or unclosed-brace operand completes well within the hook latency budget without exhausting `st.deadline` before `shellEditTargets` (so chained `live-file-write` and `ledger-write` hard denies still return `tier: "deny"`); rendered hook mirrors and `.bkit/version` are refreshed via `pnpm build` and `bkit upgrade`; and the tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny` fails on `secretFileKind` exceeding 100 ms on 50 KiB brace-separated unclosed-bracket and unclosed-brace basenames and on `classifyShell` returning `tier: "edit"` instead of hard-deny `live-file-write` when a 40 KiB brace-separated unclosed-bracket `cat` argument is chained with a redirect into `.claude/settings.json`
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `ReadGuard returns promptly on a brace-separated unclosed-bracket filename` fails on `repeatReadAdvice` exceeding 100 ms on a read path whose basename repeats unclosed brackets inside a brace expression

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Case-sensitive `.ssh/` check in `mayNameKeyFile` lets uppercase or mixed-case `.ssh` wildcard paths on macOS and Windows bypass hard-deny `key-read` and private-key exfiltration gates
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/shell-lex.js:618` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/hooks/shell-lex.js:461,472,612-619`, `.bkit/core/hooks/guardrails-tiers.js:879-880`, `docs/security.md` § Trust boundaries & § Untrusted Content & Prompt Injection
  - **DONE WHEN:** `mayNameKeyFile` in `.bkit/core/hooks/shell-lex.js` matches `.ssh/` case-insensitively (`/(?:^|\/)\.ssh\//i`), so uppercase and mixed-case `.ssh` wildcard paths on macOS and Windows classify as `"key"` in `secretFileKind` and trigger hard-deny `key-read` in `classifyShell` (for readers and upload commands) and `classifyRead`, rendered hook mirrors and `.bkit/version` are refreshed via `pnpm build` and `bkit upgrade`, and the tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `mayNameKeyFile matches uppercase and mixed-case .ssh directories case-insensitively` fails on `secretFileKind` returning `null` for uppercase and mixed-case `.ssh` wildcard paths (POSIX and Windows separators) and `classifyShell` allowing `cat`, `curl -T` to an allowlisted host, and `scp` over an uppercase `.ssh` wildcard instead of returning hard-deny `key-read`
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `guardrails hard-denies shell reads of uppercase .ssh wildcards` fails on Antigravity `bkit-guardrails.cjs` returning `{ decision: "allow" }` for a shell read of an uppercase `.ssh` wildcard path instead of `{ decision: "deny" }`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Off-by-one closing-bracket search in `advanceGlob` drops POSIX negated bracket classes containing a literal `]`, letting private-key shell reads and uploads bypass hard-deny `key-read`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/shell-lex.js:551` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/hooks/shell-lex.js:550-566`, `docs/security.md` § Trust boundaries & § Untrusted Content & Prompt Injection
  - **DONE WHEN:** `advanceGlob` in `.bkit/core/hooks/shell-lex.js` starts its closing `]` search at `i + 3` when `glob[i + 1]` is `!` or `^` (and `i + 2` otherwise), so POSIX negated bracket classes whose first member is a literal `]` classify matching private-key globs as `"key"` and trigger hard-deny `key-read`, rendered hook mirrors and `.bkit/version` are refreshed via `pnpm build` and `bkit upgrade`, and the test below passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `mayNameKeyFile classifies POSIX negated bracket classes containing a literal closing bracket` fails on `secretFileKind` returning `null` and `classifyShell` allowing `cat` and `scp` of key globs whose final character uses a negated bracket class containing a literal `]`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Uncaught `os.homedir()` throw in `isHostPlanFile` and `isAntigravityPlanFile` makes GateGuard fail open on outside-repo edits and (via `prepareAdvice`) on in-repo edits for Claude and Antigravity when the home directory cannot be resolved
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/gateguard-engine.js:516` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/hooks/gateguard-engine.js:288-292,515-518,526-535`, `docs/security.md` § Trust boundaries · **Prior:** C1-7
  - **DONE WHEN:** `isHostPlanFile` and `isAntigravityPlanFile` in `.bkit/core/hooks/gateguard-engine.js` catch a failed `os.homedir()` lookup and return `false` (and `prepareAdvice` only invokes `isHostPlanFile` on outside-repo paths or catches the same failure), failing closed so outside-repo edits retain `editTier`'s `refuse-once` hold and in-repo edits retain `prepareAdvice` checklists and `BKIT_GATEGUARD=deny` holds when no home directory is available, rendered hook mirrors and `.bkit/version` are refreshed via `pnpm build` and `bkit upgrade`, and the test below passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `GateGuard fails closed when os.homedir throws` fails on `editTier` (outside-repo path) and `prepareAdvice` (in-repo path) throwing an uncaught error for Claude and Antigravity (with `ANTIGRAVITY_APP_DATA_DIR` unset) when `os.homedir()` throws

<!-- bkit:task 4 end -->
