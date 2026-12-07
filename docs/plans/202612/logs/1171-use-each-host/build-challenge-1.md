Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** With the guard hook crashed on Codex, `git push -fu origin dev` force-pushes, because `.codex/rules/bkit.rules` lists only the `-<letter>f` clusters, never `-f<letter>`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/shell-permissions.ts:668`
  - **DONE WHEN:** `gitFlagSpellings` also emits the force letter first in a cluster (`-fu`, `-fv`, `-fq`, `-fn`, `-fd`, `-f4`, `-f6` from `clusterPrefixes`), so `codex execpolicy check --rules .codex/rules/bkit.rules git push -fu origin dev` returns `forbidden` (verified with codex-cli 0.166.0 on the current file: `{"matchedRules":[]}` for `-fu` and `-fv`, `forbidden` for `-f` and `-uf`); the `CANONICAL_REPRESENTATIVES` row `git push -fu origin feat --force-with-lease` (:527-531) drops `hostSurface: { codex: "allow" }`; `.codex/rules/bkit.rules` is regenerated; `verifyShellPermissionParity()` returns no findings. Today the hook denies the command (`.codex/hooks/bkit-guardrails.cjs` returns `permissionDecision: "deny"`), Claude and OpenCode deny it through `git push -f*`, Cursor through `Shell(git:push* -f*)`, and the Narrative table and `.bkit/core/.bkit/providers.md` § Permissions `Shell / destructive` say Codex keeps only a force flag after the first argument for the hook, so this first-argument gap is silent.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › codex rules forbid a force cluster that starts with -f, as the hook and the Claude rules do` fails on `perms.evaluateCodexShellVerdict(perms.buildCodexRules(), "git push -fu origin dev")` (and `-fv`) returning `allow` while `loadHookVerdict()` returns `deny`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** With the guard hook crashed on Codex, `git commit -nm "wip"` skips the git hooks, because the Codex `-n` rule is the exact token `["git", "commit", "-n"]`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/shell-permissions.ts:702`
  - **DONE WHEN:** the `git-no-verify` case of `codexSpecsForDenyRule` forbids `-n` followed by a single commit short flag in one first-argument token (at least `-nm`, `-na`, `-nam`, `-ns`, `-nv`, `-nq`, `-nF`, `-nC`, `-nc`), so `codex execpolicy check --rules .codex/rules/bkit.rules git commit -nm x` returns `forbidden` (codex-cli 0.166.0 returns `{"matchedRules":[]}` today; `git commit -n -m x` returns `forbidden`); any longer `-n`-first cluster that stays unlisted is named as left to the hook in the Narrative table's Codex `no-verify` cell and in `.bkit/core/.bkit/providers.md` § Permissions `Shell / destructive`; `.codex/rules/bkit.rules` is regenerated; `verifyShellPermissionParity()` returns no findings. Today the hook denies `git commit -nm x`, Claude and OpenCode deny it through `git commit -n*`, Cursor through `Shell(git commit -n*)` (asserted at `shell-permissions.test.ts:503`), and no document lists the Codex gap.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › codex rules forbid git commit -n clustered with a following short flag` fails on `perms.evaluateCodexShellVerdict(perms.buildCodexRules(), "git commit -nm x")` returning `allow` while `loadHookVerdict()` returns `deny`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** With the guard hook crashed on Codex or Cursor, `git pull --no-verify` skips the merge hooks, because `CODEX_NO_VERIFY_SUBS` leaves out `pull`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/shell-permissions.ts:658`
  - **DONE WHEN:** `CODEX_NO_VERIFY_SUBS` includes `pull` (git passes `--no-verify` on to the merge), so `.codex/rules/bkit.rules` forbids `git pull --no-verify` and `.cursor/cli.json` holds `Shell(git pull --no-verify)` and `Shell(git:pull* --no-verify)`; both files are regenerated; `verifyShellPermissionParity()` returns no findings. Today the hook denies `--no-verify` on every git subcommand (`skipsGitHooks` checks `g.long.has(rule.longFlag)` with no subcommand test, and `.codex/hooks/bkit-guardrails.cjs` returns `permissionDecision: "deny"`), Claude and OpenCode deny it through `git * --no-verify`, while codex-cli 0.166.0 returns `{"matchedRules":[]}` and the rendered `.cursor/cli.json` has no `pull` entry; the Narrative table names only later-position flags as Codex and Cursor gaps, so this one is silent.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › codex and cursor deny git pull --no-verify, as the hook does` fails on `perms.evaluateCodexShellVerdict(perms.buildCodexRules(), "git pull --no-verify")` and `perms.evaluateCursorShellVerdict(perms.buildCursorShellDeny(), "git pull --no-verify")` returning `allow` while `loadHookVerdict()` returns `deny`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A new `lost-work` tier row that forgets `backstop: false` becomes an every-call host deny on all four hosts, because `isBackstopTierRow` does not require `always: true`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/shell-permissions.ts:200`
  - **DONE WHEN:** `isBackstopTierRow` renders a row only when `row.always === true` and the row has no `onlyIn`, or `backstopTierRows` throws naming the row when a rendered row lacks `always: true`, so a `lost-work` row whose hook verdict depends on a `git status` check (every other row today, each carrying `backstop: false` by hand) can never become a Claude, OpenCode, Codex or Cursor rule that refuses the command while nothing is at risk. Today the only guard is the opt-out convention in the `SHELL_TIER_TABLE` header comment (`guardrails-tiers.js:16`) and the shape check at :207 (`git-sub`, `arg0`, no `flags`), which such a row passes; the parity run classifies through `hookContext({ cwd: process.cwd() })` (:1014), so whether it flags the row depends on the checkout it runs in.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › a lost-work tier row without always: true renders no host rule` fails on `buildClaudeShellPermissions().deny` containing `Bash(git branch -D)` after the four hook files are copied to a temp dir, a row `{ id: "test-branch-delete", tier: "lost-work", kind: "git-sub", sub: "branch", arg0: ["-D"], what: "x" }` is added to its `SHELL_TIER_TABLE`, `getHooksRoot` from `../shared/package-roots.js` is mocked to that dir and the module is re-imported after `vi.resetModules()`

<!-- bkit:task 4 end -->
