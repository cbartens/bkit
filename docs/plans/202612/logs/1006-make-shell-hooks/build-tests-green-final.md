Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 11

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1006-make-shell-hooks-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "readguard-engine uses lexShell and defines no separate shellWords tokenizer" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "tracks a plain shell read whose path escapes spaces with backslashes" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "redirects under /private/tmp outside the workspace root are silent" | red | passed |
| 2 | `.bkit/core/engine/render/parts.test.ts` "unrendered CJS guardrails templates exit non-zero and emit no allow JSON when run directly" | red | passed |
| 2 | `.bkit/core/engine/render/parts.test.ts` "unrendered OpenCode guardrails template rejects when imported directly" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the installed Claude hook returns ask permissionDecision for env-wrapped git reset --hard and cat .env" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the installed OpenCode plugin holds env-wrapped git reset --hard and cat .env once and allows the identical retry" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the rendered OpenCode guardrails plugin excludes GateGuard checklists and KNOWN_WRITERS" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "all five installed hooks give one verdict for the same command table" | red | passed |
| 3 | `.bkit/core/engine/install/write.test.ts` "replaces an unedited v6.2.0 Claude guardrails driver and warns when an edited driver drops ask verdicts" | red | passed |
| 4 | `.bkit/core/engine/install/shell-permissions.test.ts` "shared settings templates contain no hand-written destructive or ask shell globs" | no row | passed |
| 4 | `.bkit/core/engine/install/shell-permissions.test.ts` "generated Claude and OpenCode shell patterns match classifyShell and fail on table drift" | no row | passed |
| 4 | `.bkit/core/engine/install/modules/index.integration.test.ts` "permissions-parity" | no row | passed |
| 4 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "claude settings gate every bash class opencode gates (reverse-direction parity)" | no row | passed |
| 5 | `.bkit/core/engine/install/write.test.ts` "prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules" | no row | passed |
| 5 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "prunes retired bkit-shipped permission.bash keys during reconcileOpencodeJson and keeps consumer keys" | no row | passed |
| 5 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "upgrades a v6.2.0 install by pruning retired shell settings rows and refreshing the Claude guardrails driver" | no row | passed |
| 6 | `.bkit/core/engine/tools/instructions-sources.test.ts` "every hook message has an entry and every entry is still emitted" | no row | passed |
| 6 | `.bkit/core/engine/tools/instructions-sources.test.ts` "shipped permission patterns and store groups match exactly" | no row | passed |
| 7 | `.bkit/core/engine/install/shell-permissions.test.ts` "generated OpenCode permission.bash denies git push -fu combined with --force-with-lease" | red | passed |
| 8 | `.bkit/core/engine/install/write.test.ts` "replaces an unedited v6.2.0 OpenCode guardrails driver and warns when an edited driver drops sessionID" | red | passed |
| 9 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "renderOpencodeJson fails closed instead of returning allow-all bash permissions when buildOpencodeShellPermissions throws" | red | passed |
| 10 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers" | red | passed |
| 11 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers" | red | passed |
| 12 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the installed OpenCode plugin denies private-key content reads on every call instead of allowing retry" | red | passed |
| 13 | `.bkit/core/engine/checks/before/files.integration.test.ts` "detectTier2JsonDrift flags missing generated Bash deny and ask rules in .claude/settings.json" | red | passed |
| 14 | `.bkit/core/engine/install/shell-permissions.test.ts` "generated Claude and OpenCode rm-root globs do not deny $HOME_CACHE, ${HOME}_tmp or ~backup" | red | passed |
| 15 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "ignores unbalanced quotes, closed-stdout redirects, and backgrounded or trailing-pipe shell reads" | red | passed |
| 16 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "all five installed hooks give one verdict for the same command table" | updated | passed |
| 17 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers" | taken-over | passed |
| 18 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers" | taken-over | passed |
| 19 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts" | changed | passed |
| 20 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "parameter expansions with nested command substitutions or quoted braces still enforce deny, ask, and private-key tiers" | red | passed |
| 21 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "malformed glob operands like [z-a] do not crash guardrails into fail-open bypasses" | red | passed |
| 22 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "ANSI-C quoted commands and operands like bash -c $'...' do not bypass deny, ask, or secret tiers" | red | passed |
| 23 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "env split-string variants and long wrapper options do not bypass deny, ask, or private-key tiers" | red | passed |
| 24 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "package publish with leading pnpm, npm, or bun directory or filter flags returns ask across all five hosts" | red | passed |
| 26 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "cursor: mirror matches its template" | red | passed |
| 26 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "claude: mirror matches its template" | red | passed |
| 26 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "codex: mirror matches its template" | red | passed |
| 26 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "agents: mirror matches its template" | red | passed |
| 25 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts" | changed | passed |

## Gaps

None.

## Updated tests

- Task 16 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "all five installed hooks give one verdict for the same command table" — an existing test the tests step changed since `6a667ba92`; the update may add expectations, never remove or loosen one. not additive: a line of the test was removed or changed — read the diff for an expectation removed or loosened

  ```diff
     it("all five installed hooks give one verdict for the same command table", async () => {
  -    // Claude Code and OpenCode refuse the deny tier only; their permission tables ask, not
  -    // their hooks. Codex cannot prompt, so an ask holds the first call; Codex alone refuses
  -    // `bkit tests jump`.
  -    const prompted: Hosts = { ...ALL("allow"), cursor: "ask", antigravity: "ask", codex: "ask" };
  +    // All five hosts evaluate deny, ask and secret through classifyShell: Codex and OpenCode
  +    // hold the first ask call and deny private-key content reads (OpenCode holds .env reads
  +    // too, while Codex keeps .env advisory); Codex alone refuses `bkit tests jump`.
  +    const prompted: Hosts = ALL("ask");
  +    const secretEnv: Hosts = { ...ALL("ask"), codex: "allow" };
  +    const secretKey: Hosts = { ...ALL("ask"), codex: "deny", opencode: "deny" };
       const table: [string, Hosts][] = [
         ["git push --force origin dev", ALL("deny")],
         [ENV_FORCE_PUSH, ALL("deny")],
         ["timeout 30 git push --force origin dev", ALL("deny")],
         ["nice -n 5 git push -f origin dev", ALL("deny")],
         ['echo "$(git push --force origin dev)"', ALL("deny")],
         ["bash -c 'git push --force origin dev'", ALL("deny")],
         ["rm -rf /", ALL("deny")],
         ["bash -c -- 'git push -f origin dev'", ALL("deny")],
         ["eval 'git push -f origin dev'", ALL("deny")],
         ["eval git push -f origin dev", ALL("deny")],
         ["cat <<EOF | bash\ngit push -f origin dev\nEOF", ALL("deny")],
         ['echo "git push -f origin dev" | bash', ALL("deny")],
         ['printf %s "git push -f origin dev" | sh', ALL("deny")],
         ["doas rm -rf /", ALL("deny")],
         ["busybox rm -rf /", ALL("deny")],
         ["setsid git push -f origin dev", ALL("deny")],
         ["env -S 'git push -f origin dev'", ALL("deny")],
         ["function f { git push -f origin dev; }; f", ALL("deny")],
         ["find . -exec git push -f origin dev \\;", ALL("deny")],
         ["bash <(echo git push -f origin dev)", ALL("deny")],
         ["source <(echo git push -f origin dev)", ALL("deny")],
         ["rm -rf //", ALL("deny")],
         ["rm -rf /.", ALL("deny")],
         ["chmod -R 0777 /", ALL("deny")],
         ["chmod -R a+rwx /", ALL("deny")],
         ["git push --force-with-lease origin feat/x", prompted],
         ["git push origin dev", prompted],
  +      ["git reset --hard", prompted],
  +      ["env -u FOO git reset --hard", prompted],
  +      ["timeout 30 git stash pop", prompted],
  +      ["bash -c 'git reset --hard'", prompted],
  +      ["cat .env", secretEnv],
  +      ["env -u FOO cat .env", secretEnv],
  +      ["env -u FOO cat ~/.ssh/id_rsa", secretKey],
         ['echo "git push -f"', ALL("allow")],
         ['grep -r "rm -rf /" docs', ALL("allow")],
         ["rm -rf ~/projects/x", ALL("allow")],
         ["rm -rf ./build", ALL("allow")],
         ["rm -rf /tmp/x", ALL("allow")],
         ["chmod -R 755 ./dist", ALL("allow")],
         ["find . -name '*.log' -exec rm {} \\;", ALL("allow")],
         ['echo "git push -f" | grep push', ALL("allow")],
         ['echo "rm -rf /" | cat', ALL("allow")],
         ["cat <<'EOF'\ngit push -f origin dev\nEOF", ALL("allow")],
         ["git commit -m \"$(cat <<'EOF'\nfix: no git push -f\nEOF\n)\"", ALL("allow")],
         [QUOTED_FORCE_PUSH, ALL("allow")],
         ['echo "rm -rf / is dangerous"', ALL("allow")],
         ["git status", ALL("allow")],
         ["sudo ls", prompted],
         ["doas ls", prompted],
         ["bkit tests jump", { ...prompted, codex: "deny" }],
       ];
       for (const [command, expected] of table) {
         expect({ command, verdicts: await verdictByHost(command) }).toEqual({
           command,
           verdicts: expected,
         });
       }
     });
  ```


## Taken over

- Task 16 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "all five installed hooks give one verdict for the same command table" — taken over from Task 3; recorded `updated` after the rewrite

  ```diff
     it("all five installed hooks give one verdict for the same command table", async () => {
       // All five hosts evaluate deny, ask and secret through classifyShell: Codex and OpenCode
  -    // hold the first ask call (and OpenCode holds secret reads too, while Codex keeps .env
  -    // advisory and denies private-key content reads); Codex alone refuses `bkit tests jump`.
  +    // hold the first ask call and deny private-key content reads (OpenCode holds .env reads
  +    // too, while Codex keeps .env advisory); Codex alone refuses `bkit tests jump`.
       const prompted: Hosts = ALL("ask");
       const secretEnv: Hosts = { ...ALL("ask"), codex: "allow" };
  -    const secretKey: Hosts = { ...ALL("ask"), codex: "deny" };
  +    const secretKey: Hosts = { ...ALL("ask"), codex: "deny", opencode: "deny" };
       const table: [string, Hosts][] = [
         ["git push --force origin dev", ALL("deny")],
         [ENV_FORCE_PUSH, ALL("deny")],
         ["timeout 30 git push --force origin dev", ALL("deny")],
         ["nice -n 5 git push -f origin dev", ALL("deny")],
         ['echo "$(git push --force origin dev)"', ALL("deny")],
         ["bash -c 'git push --force origin dev'", ALL("deny")],
         ["rm -rf /", ALL("deny")],
         ["bash -c -- 'git push -f origin dev'", ALL("deny")],
         ["eval 'git push -f origin dev'", ALL("deny")],
         ["eval git push -f origin dev", ALL("deny")],
         ["cat <<EOF | bash\ngit push -f origin dev\nEOF", ALL("deny")],
         ['echo "git push -f origin dev" | bash', ALL("deny")],
         ['printf %s "git push -f origin dev" | sh', ALL("deny")],
         ["doas rm -rf /", ALL("deny")],
         ["busybox rm -rf /", ALL("deny")],
         ["setsid git push -f origin dev", ALL("deny")],
         ["env -S 'git push -f origin dev'", ALL("deny")],
         ["function f { git push -f origin dev; }; f", ALL("deny")],
         ["find . -exec git push -f origin dev \\;", ALL("deny")],
         ["bash <(echo git push -f origin dev)", ALL("deny")],
         ["source <(echo git push -f origin dev)", ALL("deny")],
         ["rm -rf //", ALL("deny")],
         ["rm -rf /.", ALL("deny")],
         ["chmod -R 0777 /", ALL("deny")],
         ["chmod -R a+rwx /", ALL("deny")],
         ["git push --force-with-lease origin feat/x", prompted],
         ["git push origin dev", prompted],
         ["git reset --hard", prompted],
         ["env -u FOO git reset --hard", prompted],
         ["timeout 30 git stash pop", prompted],
         ["bash -c 'git reset --hard'", prompted],
         ["cat .env", secretEnv],
         ["env -u FOO cat .env", secretEnv],
         ["env -u FOO cat ~/.ssh/id_rsa", secretKey],
         ['echo "git push -f"', ALL("allow")],
         ['grep -r "rm -rf /" docs', ALL("allow")],
         ["rm -rf ~/projects/x", ALL("allow")],
         ["rm -rf ./build", ALL("allow")],
         ["rm -rf /tmp/x", ALL("allow")],
         ["chmod -R 755 ./dist", ALL("allow")],
         ["find . -name '*.log' -exec rm {} \\;", ALL("allow")],
         ['echo "git push -f" | grep push', ALL("allow")],
         ['echo "rm -rf /" | cat', ALL("allow")],
         ["cat <<'EOF'\ngit push -f origin dev\nEOF", ALL("allow")],
         ["git commit -m \"$(cat <<'EOF'\nfix: no git push -f\nEOF\n)\"", ALL("allow")],
         [QUOTED_FORCE_PUSH, ALL("allow")],
         ['echo "rm -rf / is dangerous"', ALL("allow")],
         ["git status", ALL("allow")],
         ["sudo ls", prompted],
         ["doas ls", prompted],
         ["bkit tests jump", { ...prompted, codex: "deny" }],
       ];
       for (const [command, expected] of table) {
         expect({ command, verdicts: await verdictByHost(command) }).toEqual({
           command,
           verdicts: expected,
         });
       }
     });
  ```

- Task 17 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers" — taken over from Task 10; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers", async () => {
       const prompted: Hosts = ALL("ask");
  -    const secretKey: Hosts = { ...ALL("ask"), codex: "deny" };
  +    const secretKey: Hosts = { ...ALL("ask"), codex: "deny", opencode: "deny" };
       const table: [string, Hosts][] = [
         ["/usr/bin/env git push --force origin main", ALL("deny")],
         ["/usr/bin/env rm -rf /", ALL("deny")],
         ["/usr/bin/env -S 'git push -f origin main'", ALL("deny")],
         ["/usr/bin/timeout 30 git push --force origin main", ALL("deny")],
         ["/usr/bin/env git reset --hard", prompted],
         ["/usr/bin/sudo git push --force origin main", ALL("deny")],
         ["/usr/bin/env cat ~/.ssh/id_rsa", secretKey],
       ];
       for (const [command, expected] of table) {
         expect({ command, verdicts: await verdictByHost(command) }).toEqual({
           command,
           verdicts: expected,
         });
       }
     });
  ```

- Task 18 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers" — taken over from Task 11; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers", async () => {
       const prompted: Hosts = ALL("ask");
       const secretEnv: Hosts = { ...ALL("ask"), codex: "allow" };
  -    const secretKey: Hosts = { ...ALL("ask"), codex: "deny" };
  +    const secretKey: Hosts = { ...ALL("ask"), codex: "deny", opencode: "deny" };
       const table: [string, Hosts][] = [
         ['bash -c "rm -rf $HOME"', ALL("deny")],
         ['bash -c "git push --force origin $BRANCH"', ALL("deny")],
         ['sh -c "git push -f origin $BRANCH"', ALL("deny")],
         ['bash -c "git reset --hard $SHA"', prompted],
         ['bash -c "cat .env; echo $X"', secretEnv],
         ['bash -c "cat ~/.ssh/id_rsa; echo $X"', secretKey],
       ];
       for (const [command, expected] of table) {
         expect({ command, verdicts: await verdictByHost(command) }).toEqual({
           command,
           verdicts: expected,
         });
       }
     });
  ```


## Unproven

- Task 4 `.bkit/core/engine/install/shell-permissions.test.ts` "shared settings templates contain no hand-written destructive or ask shell globs" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
- Task 4 `.bkit/core/engine/install/shell-permissions.test.ts` "generated Claude and OpenCode shell patterns match classifyShell and fail on table drift" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
- Task 4 `.bkit/core/engine/install/modules/index.integration.test.ts` "permissions-parity" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
- Task 4 `.bkit/core/engine/install/modules/opencode.integration.test.ts` "claude settings gate every bash class opencode gates (reverse-direction parity)" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
- Task 5 `.bkit/core/engine/install/write.test.ts` "prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
- Task 5 `.bkit/core/engine/install/modules/opencode.integration.test.ts` "prunes retired bkit-shipped permission.bash keys during reconcileOpencodeJson and keeps consumer keys" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
- Task 5 `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "upgrades a v6.2.0 install by pruning retired shell settings rows and refreshing the Claude guardrails driver" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
- Task 6 `.bkit/core/engine/tools/instructions-sources.test.ts` "every hook message has an entry and every entry is still emitted" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
- Task 6 `.bkit/core/engine/tools/instructions-sources.test.ts` "shipped permission patterns and store groups match exactly" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
- Task 19 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts" — the test's lines changed after its recorded red without an approved takeover, CHANGED_TESTS decision or TEST EXCEPTION; the owner answers it at the end of the build
- Task 25 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts" — the test's lines changed after its recorded red without an approved takeover, CHANGED_TESTS decision or TEST EXCEPTION; the owner answers it at the end of the build
