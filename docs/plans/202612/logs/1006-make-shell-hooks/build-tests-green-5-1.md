Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1006-make-shell-hooks-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 16 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "all five installed hooks give one verdict for the same command table" | updated | passed |
| 17 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers" | taken-over | passed |
| 18 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers" | taken-over | passed |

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

