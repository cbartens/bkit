Enforced: true
Red: 6
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 14, attempt 1

Plan: `docs/plans/202612/1143-guard-refuse-instead-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 43 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "refuse once — Claude Code refuses a retry whose analysis hits the deadline again" | red | failure: expected [ 'deny', 'allow', 'deny' ] to deeply equal [ 'deny', 'deny', 'deny' ] |
| 44 | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` "bkit guard retries › a retry before --since is counted by a later run with an earlier --since" | red | failure: expected 1 to be 2 // Object.is equality |
| 45 | `.bkit/core/engine/install/local-asks.test.ts` "migrateLocalAsks › a failed package.json write leaves the local ask rows in place" | red | failure: expected [ 'WebFetch(domain:example.org)' ] to include 'Bash(supabase db push:*)' |
| 46 | `.bkit/core/engine/install/local-asks.test.ts` "migrateLocalAsks › finds prompt rules in every .codex/rules/*.rules file and with extra keyword arguments" | red | failure: expected '[[{"file":".claude/settings.local.jso…' to contain 'fly' |
| 47 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "edit tiers › an edit to the Antigravity hooks.json or a Codex rules file is a hard deny" | red | failure: claude: .agents/plugins/bkit/hooks.json: expected [ false, false ] to deeply equal [ true, true ] |
| 47 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "chained forms › a shell write into a live hook or permission file is a hard deny" | red | failure: expected { host: 'claude', …(3) } to deeply equal { host: 'claude', …(3) } |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead

stdout | .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
[test] core: .bkit/allowlist.json

 ❯ .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts (104 tests | 1 failed) 87254ms
   ✓ guardrails advice parity — Codex, Cursor and Antigravity (2)
     ✓ the advice composer gives one text for deny, ask, secret, fetch and edit 594ms
     ✓ a long fetch command is shortened in the advice and stays inside the budget 104ms
   ✓ guardrails deny tier — Claude Code and OpenCode (9)
     ✓ the installed Claude hook refuses an env-wrapped force push with a deny JSON and exit 0 31ms
     ✓ the installed Claude hook allows a quoted force push sentence 31ms
     ✓ the installed OpenCode plugin throws for an env-wrapped force push 49ms
     ✓ the installed OpenCode plugin lets a safe command through 29ms
     ✓ the installed OpenCode plugin lets a command through when it errors 1ms
     ✓ the installed Claude hook hard-denies env-wrapped git reset --hard and refuses cat .env once 103ms
     ✓ refuse once — OpenCode refuses through the shared store, then runs the identical retry 124ms
     ✓ the installed OpenCode plugin denies private-key content reads on every call instead of allowing retry 13ms
     ✓ the rendered OpenCode guardrails plugin excludes GateGuard checklists, includes the shell-write guard and checks webfetch against the allowlist 0ms
   ✓ refuse once — Claude Code refuses, then runs the identical retry 120ms
   ✓ refuse once — Codex refuses through adviseOnceDelivery, then runs the identical retry 112ms
   ✓ refuse once — Cursor refuses, then runs the identical retry 107ms
   ✓ refuse once — Antigravity refuses, then runs the identical retry 112ms
   × refuse once — Claude Code refuses a retry whose analysis hits the deadline again 110ms
   ✓ guardrails verdict parity — all five hosts (2)
     ✓ all five installed hooks give one verdict for the same command table 7411ms
     ✓ env-wrapped git --attr-source force-push stays denied on all five hooks 139ms
   ✓ private-key shell reads — Codex and OpenCode deny a content read, other hosts ask (31)
     ✓ private-key shell reads are a hard deny on all five hosts 4929ms
     ✓ `curl --cacert certs/ca.pem https://example.com` uses, writes or only names a key file 143ms
     ✓ `openssl x509 -in cert.pem -noout -text` uses, writes or only names a key file 143ms
     ✓ `ssh -i ~/.ssh/id_rsa host uptime` uses, writes or only names a key file 143ms
     ✓ `scp -i ~/.ssh/id_ed25519 a host:b` uses, writes or only names a key file 142ms
     ✓ `git rm --cached id_rsa` uses, writes or only names a key file 144ms
     ✓ `git commit -m "id_rsa"` uses, writes or only names a key file 144ms
     ✓ `openssl genrsa -out key.pem 2048` uses, writes or only names a key file 142ms
     ✓ `openssl req -newkey rsa:2048 -keyout key.pem -out req.pem` uses, writes or only names a key file 143ms
     ✓ `ssh-keygen -t rsa -f ./id_rsa -N ""` uses, writes or only names a key file 143ms
     ✓ `cat ~/.ssh/id_rsa.pub` uses, writes or only names a key file 134ms
     ✓ `ls -l ~/.ssh/id_rsa` uses, writes or only names a key file 134ms
     ✓ `git add key.pem` uses, writes or only names a key file 142ms
     ✓ `scp a.txt host:b` uses, writes or only names a key file 132ms
     ✓ `scp host:key.pem ./key.pem` uses, writes or only names a key file 145ms
     ✓ `grep -A 2 server.key nginx.conf` uses, writes or only names a key file 138ms
     ✓ `grep -m 1 "ssl.key" nginx.conf` uses, writes or only names a key file 139ms
     ✓ `jq .key data.json` uses, writes or only names a key file 139ms
     ✓ `jq -e '.data.key' data.json` uses, writes or only names a key file 138ms
     ✓ `yq .tls.key values.yaml` uses, writes or only names a key file 139ms
     ✓ `jq .name server.key` uses, writes or only names a key file 141ms
     ✓ `rg -l "BEGIN" --glob '*.key'` uses, writes or only names a key file 143ms
     ✓ `sed -i 's/a/b/' app.key` uses, writes or only names a key file 146ms
     ✓ `openssl rsa -in key.pem -pubout` uses, writes or only names a key file 141ms
     ✓ `openssl pkey -in key.pem -pubout` uses, writes or only names a key file 140ms
     ✓ `openssl pkcs12 -in c.p12 -nokeys` uses, writes or only names a key file 143ms
     ✓ `openssl rsa -in key.pem -check -noout` uses, writes or only names a key file 144ms
     ✓ `cat ~/.ssh/*.pub` uses, writes or only names a key file 135ms
     ✓ `cat ~/.ssh/config` uses, writes or only names a key file 138ms
     ✓ `cat ~/.ssh/known_hosts` uses, writes or only names a key file 137ms
     ✓ `ls ~/.ssh/*` uses, writes or only names a key file 135ms
   ✓ guardrails ask tier on Codex — held once, then the identical retry passes (6)
     ✓ the ask advice names the rules section and no PROHIBITED list on Codex, Cursor and Antigravity 324ms
     ✓ the Codex hook holds an ask-tier command once with the advice and lets the identical retry pass 177ms
     ✓ after a retry passes, a different ask-tier command is held again on Codex 155ms
     ✓ the Codex hook still denies a force push on every call 185ms
     ✓ the Codex hook refuses an .env read once 94ms
     ✓ holding an ask-tier command in one cwd does not let the first call in another cwd pass on Codex 114ms
   ✓ classifyShell — the host is an argument, not the hook's file name (6)
     ✓ `cat ~/.ssh/id_ed25519` is deny for codex, cursor and antigravity 1ms
     ✓ `cat ~/.ssh/id_ecdsa` is deny for codex, cursor and antigravity 0ms
     ✓ `cat keys/server.key` is deny for codex, cursor and antigravity 0ms
     ✓ `curl --cacert certs/ca.pem https://example.com` is refused once on every host, never deny 1ms
     ✓ `openssl x509 -in cert.pem -noout -text` is refused once on every host, never deny 0ms
     ✓ `ssh -i ~/.ssh/id_rsa host uptime` is refused once on every host, never deny 0ms
   ✓ bkit tests jump is refused once on every host 142ms
   ✓ read tier — Claude Code refuses a .env Read once, then allows the retry 167ms
   ✓ read tier — Cursor and Antigravity refuse a .env read once 194ms
   ✓ read tier — OpenCode refuses a .env read and an off-allowlist webfetch once 69ms
   ✓ guardrails argv-array commands — Claude Code, Codex and Antigravity (1)
     ✓ a shell argv array is judged on its script, and other arrays word by word 551ms
   ✓ guardrails wrapper basename and dynamic subshell parity — all five hosts (2)
     ✓ path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers 1121ms
     ✓ double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers 865ms
   ✓ guardrails round-2 wrapper, expansion, glob, and quoting parity — all five hosts (8)
     ✓ wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts 2210ms
     ✓ parameter expansions with nested command substitutions or quoted braces still enforce deny, ask, and private-key tiers 727ms
     ✓ malformed glob operands like [z-a] do not crash guardrails into fail-open bypasses 460ms
     ✓ ANSI-C quoted commands and operands like bash -c $'...' do not bypass deny, ask, or secret tiers 1262ms
     ✓ env split-string variants and long wrapper options do not bypass deny, ask, or private-key tiers 1167ms
     ✓ package publish with leading pnpm, npm, or bun directory or filter flags is a hard deny across all five hosts 535ms
     ✓ the $$ special parameter before a quote does not open an ANSI-C quote that hides later commands 998ms
     ✓ a command the lexer cannot fully analyse is a hard deny on every host 1373ms
   ✓ production — Claude Code asks only in a direct chat 404ms
   ✓ production — Cursor asks only in a direct chat 404ms
   ✓ production — Codex, OpenCode and Antigravity deny with the advice to use a host that can prompt 331ms
   ✓ guardrails tier matrix — all five hosts (25)
     ✓ hard.json gives its expected verdict on claude in every location, state and context 1696ms
     ✓ hard.json gives its expected verdict on codex in every location, state and context 1599ms
     ✓ hard.json gives its expected verdict on cursor in every location, state and context 1637ms
     ✓ hard.json gives its expected verdict on antigravity in every location, state and context 1608ms
     ✓ hard.json gives its expected verdict on opencode in every location, state and context 2949ms
     ✓ lost-work.json gives its expected verdict on claude in every location, state and context 935ms
     ✓ lost-work.json gives its expected verdict on codex in every location, state and context 1190ms
     ✓ lost-work.json gives its expected verdict on cursor in every location, state and context 1142ms
     ✓ lost-work.json gives its expected verdict on antigravity in every location, state and context 1226ms
     ✓ lost-work.json gives its expected verdict on opencode in every location, state and context 3191ms
     ✓ production.json gives its expected verdict on claude in every location, state and context 1665ms
     ✓ production.json gives its expected verdict on codex in every location, state and context 2060ms
     ✓ production.json gives its expected verdict on cursor in every location, state and context 2151ms
     ✓ production.json gives its expected verdict on antigravity in every location, state and context 2153ms
     ✓ production.json gives its expected verdict on opencode in every location, state and context 3576ms
     ✓ refuse-once.json gives its expected verdict on claude in every location, state and context 2293ms
     ✓ refuse-once.json gives its expected verdict on codex in every location, state and context 3356ms
     ✓ refuse-once.json gives its expected verdict on cursor in every location, state and context 2754ms
     ✓ refuse-once.json gives its expected verdict on antigravity in every location, state and context 2783ms
     ✓ refuse-once.json gives its expected verdict on opencode in every location, state and context 5008ms
     ✓ secret.json gives its expected verdict on claude in every location, state and context 1364ms
     ✓ secret.json gives its expected verdict on codex in every location, state and context 1750ms
     ✓ secret.json gives its expected verdict on cursor in every location, state and context 2003ms
     ✓ secret.json gives its expected verdict on antigravity in every location, state and context 1841ms
     ✓ secret.json gives its expected verdict on opencode in every location, state and context 2906ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts > refuse once — Claude Code refuses a retry whose analysis hits the deadline again
AssertionError: expected [ 'deny', 'allow', 'deny' ] to deeply equal [ 'deny', 'deny', 'deny' ]

- Expected
+ Received

  [
    "deny",
-   "deny",
+   "allow",
    "deny",
  ]

 ❯ .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:708:23
    706|       claudeDecisionWithJumpingClock(preload, repo, state, session, co…
    707|     );
    708|     expect(decisions).toEqual(["deny", "deny", "deny"]);
       |                       ^
    709|   } finally {
    710|     fs.rmSync(state, { recursive: true, force: true });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 103 passed (104)
   Start at  09:45:08
   Duration  87.41s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Oi900w/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/guard.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/guard.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/guard.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/guard.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead

 ❯ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests | 1 failed) 661ms
   ❯ bkit guard retries (7)
     ✓ bkit guard retries › lists the retry lines since the given time 101ms
     ✓ bkit guard retries › appends one friction row per rule with the count of new retries 103ms
     ✓ bkit guard retries › a second roll-up over the same retries raises no count 117ms
     ✓ bkit guard retries › two roll-ups at once count each retry once 105ms
     × bkit guard retries › a retry before --since is counted by a later run with an earlier --since 96ms
     ✓ bkit guard retries › a bad --since exits 2 and rolls nothing up 57ms
     ✓ bkit guard retries › never writes command text into .bkit/friction.jsonl 81ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/guard.integration.test.ts > bkit guard retries > bkit guard retries › a retry before --since is counted by a later run with an earlier --since
AssertionError: expected 1 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 1

 ❯ .bkit/core/engine/commands/workflow/guard.integration.test.ts:173:46
    171|     const second = await guard(f.main, "retries", "--since=2026-11-01T…
    172|     expect(second.code).toBe(0);
    173|     expect(latestCount(f, "git-stash-push")).toBe(2);
       |                                              ^
    174|   });
    175|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
   Start at  09:46:37
   Duration  893ms (tests 80%, import 10%, transform 8%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-hIzvj0/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/install/local-asks.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/install/local-asks.test.ts

```

## Runner output — `.bkit/core/engine/install/local-asks.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/install/local-asks.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead

 ❯ .bkit/core/engine/install/local-asks.test.ts (7 tests | 2 failed) 14ms
   ❯ migrateLocalAsks (7)
     ✓ migrateLocalAsks › drops git asks the tiers cover from .claude/settings.local.json 2ms
     ✓ migrateLocalAsks › moves stack-specific shell asks to bkit.guard.production 1ms
     ✓ migrateLocalAsks › rewrites Codex prompt rules and OpenCode local asks 2ms
     ✓ migrateLocalAsks › a second run changes nothing 2ms
     × migrateLocalAsks › a failed package.json write leaves the local ask rows in place 2ms
     × migrateLocalAsks › finds prompt rules in every .codex/rules/*.rules file and with extra keyword arguments 2ms
     ✓ migrateLocalAsks › a dry run writes nothing and returns every moved and kept entry 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/install/local-asks.test.ts > migrateLocalAsks > migrateLocalAsks › a failed package.json write leaves the local ask rows in place
AssertionError: expected [ 'WebFetch(domain:example.org)' ] to include 'Bash(supabase db push:*)'
 ❯ .bkit/core/engine/install/local-asks.test.ts:178:26
    176|       fs.chmodSync(path.join(root, "package.json"), 0o644);
    177|     }
    178|     expect(claudeAsks()).toContain("Bash(supabase db push:*)");
       |                          ^
    179|     expect(claudeAsks()).toContain("Bash(vercel deploy:*)");
    180|     expect(text(CLAUDE_LOCAL)).toBe(before);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/install/local-asks.test.ts > migrateLocalAsks > migrateLocalAsks › finds prompt rules in every .codex/rules/*.rules file and with extra keyword arguments
AssertionError: expected '[[{"file":".claude/settings.local.jso…' to contain 'fly'

Expected: "fly"
Received: "[[{"file":".claude/settings.local.json","entry":"Bash(git reset:*)","action":"dropped"},{"file":".claude/settings.local.json","entry":"Bash(git stash drop:*)","action":"dropped"},{"file":".claude/settings.local.json","entry":"Bash(vercel deploy:*)","action":"moved","prefix":"vercel deploy"},{"file":".claude/settings.local.json","entry":"Bash(supabase db push:*)","action":"moved","prefix":"supabase db push"}],[{"file":".claude/settings.local.json","entry":"WebFetch(domain:example.org)"}]]"

 ❯ .bkit/core/engine/install/local-asks.test.ts:200:22
    198|     const dry = migrateLocalAsks(root, { dryRun: true });
    199|     const reported = JSON.stringify([dry.moved, dry.kept]);
    200|     expect(reported).toContain("fly");
       |                      ^
    201|     expect(reported).toContain("terraform");
    202|     expect(reported).toContain("netlify");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 5 passed (7)
   Start at  09:46:38
   Duration  110ms (setup 45%, tests 34%, transform 13%, import 5%, worker 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-cpYph4/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead

 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts (377 tests | 1 failed) 11515ms
   ✓ gateguard behaviour parity — advisory content (210)
     ✓ claude (42)
       ✓ first edit to an existing file gets the investigation checklist 23ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 22ms
       ✓ a gate-config path gets the weaken-the-gate advisory 22ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 22ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 21ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 23ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 22ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 22ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 22ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 22ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 24ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 23ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 21ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 22ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 22ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 21ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 21ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 21ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 22ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 21ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 20ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 21ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 22ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 22ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 21ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 23ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 23ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 23ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 24ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 21ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 23ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 22ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 24ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 21ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 25ms
       ✓ ordinary file README.md is not treated as a gate config 23ms
       ✓ ordinary file src/index.ts is not treated as a gate config 22ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 21ms
       ✓ mixed-purpose package.json is not treated as a gate config 23ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 22ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 22ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 21ms
     ✓ cursor (42)
       ✓ first edit to an existing file gets the investigation checklist 21ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 22ms
       ✓ a gate-config path gets the weaken-the-gate advisory 23ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 21ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 21ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 21ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 23ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 22ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 22ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 22ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 23ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 21ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 22ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 22ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 22ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 22ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 21ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 22ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 23ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 23ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 22ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 23ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 22ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 21ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 21ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 21ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 22ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 21ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 24ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 23ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 24ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 22ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 22ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 21ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 23ms
       ✓ ordinary file README.md is not treated as a gate config 23ms
       ✓ ordinary file src/index.ts is not treated as a gate config 22ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 22ms
       ✓ mixed-purpose package.json is not treated as a gate config 21ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 21ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 24ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 21ms
     ✓ opencode (42)
       ✓ first edit to an existing file gets the investigation checklist 25ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 1ms
       ✓ a gate-config path gets the weaken-the-gate advisory 1ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 1ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 1ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 1ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 1ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 1ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 1ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 1ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 1ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 1ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 1ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 1ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 1ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 1ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 1ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 1ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 1ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 1ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 1ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 1ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 1ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 1ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 1ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 1ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 1ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 1ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 1ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 1ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 1ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 1ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 1ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 1ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 1ms
       ✓ ordinary file README.md is not treated as a gate config 1ms
       ✓ ordinary file src/index.ts is not treated as a gate config 1ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 1ms
       ✓ mixed-purpose package.json is not treated as a gate config 1ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 1ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 1ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 1ms
     ✓ codex (42)
       ✓ first edit to an existing file gets the investigation checklist 23ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 23ms
       ✓ a gate-config path gets the weaken-the-gate advisory 22ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 23ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 22ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 24ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 23ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 23ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 23ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 29ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 27ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 25ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 22ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 22ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 22ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 23ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 22ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 22ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 23ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 23ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 23ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 23ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 22ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 24ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 23ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 22ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 24ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 24ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 24ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 23ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 24ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 23ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 22ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 23ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 23ms
       ✓ ordinary file README.md is not treated as a gate config 23ms
       ✓ ordinary file src/index.ts is not treated as a gate config 24ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 22ms
       ✓ mixed-purpose package.json is not treated as a gate config 23ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 23ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 23ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 22ms
     ✓ antigravity (42)
       ✓ first edit to an existing file gets the investigation checklist 23ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 25ms
       ✓ a gate-config path gets the weaken-the-gate advisory 24ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 44ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 58ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 49ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 47ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 25ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 25ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 25ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 24ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 26ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 24ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 24ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 25ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 24ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 24ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 24ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 23ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 24ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 24ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 23ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 26ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 23ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 24ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 23ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 25ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 23ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 24ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 24ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 23ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 25ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 24ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 25ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 24ms
       ✓ ordinary file README.md is not treated as a gate config 23ms
       ✓ ordinary file src/index.ts is not treated as a gate config 24ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 24ms
       ✓ mixed-purpose package.json is not treated as a gate config 24ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 24ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 24ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 23ms
   ✓ gateguard behaviour parity — template copies (45)
     ✓ claude: a consumer's .bkit/templates/.vale.ini is not a gate config 32ms
     ✓ claude: a consumer's root .vale.ini is a gate config 22ms
     ✓ claude: bkit's own .bkit/templates/.vale.ini is a gate config 24ms
     ✓ claude: bkit's own .bkit/templates/prettierignore.example sample is a gate config 23ms
     ✓ claude: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 22ms
     ✓ claude: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 33ms
     ✓ claude: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 32ms
     ✓ claude: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 24ms
     ✓ claude: a folder that merely ends in .bkit/templates is not a template copy 23ms
     ✓ cursor: a consumer's .bkit/templates/.vale.ini is not a gate config 33ms
     ✓ cursor: a consumer's root .vale.ini is a gate config 22ms
     ✓ cursor: bkit's own .bkit/templates/.vale.ini is a gate config 23ms
     ✓ cursor: bkit's own .bkit/templates/prettierignore.example sample is a gate config 23ms
     ✓ cursor: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 23ms
     ✓ cursor: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 32ms
     ✓ cursor: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 32ms
     ✓ cursor: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 23ms
     ✓ cursor: a folder that merely ends in .bkit/templates is not a template copy 22ms
     ✓ opencode: a consumer's .bkit/templates/.vale.ini is not a gate config 11ms
     ✓ opencode: a consumer's root .vale.ini is a gate config 2ms
     ✓ opencode: bkit's own .bkit/templates/.vale.ini is a gate config 1ms
     ✓ opencode: bkit's own .bkit/templates/prettierignore.example sample is a gate config 1ms
     ✓ opencode: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 1ms
     ✓ opencode: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 9ms
     ✓ opencode: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 8ms
     ✓ opencode: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 1ms
     ✓ opencode: a folder that merely ends in .bkit/templates is not a template copy 1ms
     ✓ codex: a consumer's .bkit/templates/.vale.ini is not a gate config 33ms
     ✓ codex: a consumer's root .vale.ini is a gate config 25ms
     ✓ codex: bkit's own .bkit/templates/.vale.ini is a gate config 23ms
     ✓ codex: bkit's own .bkit/templates/prettierignore.example sample is a gate config 24ms
     ✓ codex: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 23ms
     ✓ codex: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 31ms
     ✓ codex: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 31ms
     ✓ codex: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 22ms
     ✓ codex: a folder that merely ends in .bkit/templates is not a template copy 24ms
     ✓ antigravity: a consumer's .bkit/templates/.vale.ini is not a gate config 32ms
     ✓ antigravity: a consumer's root .vale.ini is a gate config 23ms
     ✓ antigravity: bkit's own .bkit/templates/.vale.ini is a gate config 23ms
     ✓ antigravity: bkit's own .bkit/templates/prettierignore.example sample is a gate config 25ms
     ✓ antigravity: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 23ms
     ✓ antigravity: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 31ms
     ✓ antigravity: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 31ms
     ✓ antigravity: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 25ms
     ✓ antigravity: a folder that merely ends in .bkit/templates is not a template copy 24ms
   ✓ gateguard behaviour parity — docs density advisory (25)
     ✓ claude: fires on docs/architecture.md (a docs markdown file) 23ms
     ✓ claude: fires on .bkit/shared/docs/architecture.md (nested docs tree) 23ms
     ✓ claude: does not fire on Documents/architecture.md (segment match, not substring) 25ms
     ✓ claude: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 24ms
     ✓ claude: does not fire on docs/knowledge.jsonl (gated on .md) 21ms
     ✓ cursor: fires on docs/architecture.md (a docs markdown file) 24ms
     ✓ cursor: fires on .bkit/shared/docs/architecture.md (nested docs tree) 23ms
     ✓ cursor: does not fire on Documents/architecture.md (segment match, not substring) 24ms
     ✓ cursor: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 23ms
     ✓ cursor: does not fire on docs/knowledge.jsonl (gated on .md) 21ms
     ✓ opencode: fires on docs/architecture.md (a docs markdown file) 2ms
     ✓ opencode: fires on .bkit/shared/docs/architecture.md (nested docs tree) 1ms
     ✓ opencode: does not fire on Documents/architecture.md (segment match, not substring) 1ms
     ✓ opencode: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 1ms
     ✓ opencode: does not fire on docs/knowledge.jsonl (gated on .md) 1ms
     ✓ codex: fires on docs/architecture.md (a docs markdown file) 24ms
     ✓ codex: fires on .bkit/shared/docs/architecture.md (nested docs tree) 23ms
     ✓ codex: does not fire on Documents/architecture.md (segment match, not substring) 24ms
     ✓ codex: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 23ms
     ✓ codex: does not fire on docs/knowledge.jsonl (gated on .md) 21ms
     ✓ antigravity: fires on docs/architecture.md (a docs markdown file) 25ms
     ✓ antigravity: fires on .bkit/shared/docs/architecture.md (nested docs tree) 24ms
     ✓ antigravity: does not fire on Documents/architecture.md (segment match, not substring) 24ms
     ✓ antigravity: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 25ms
     ✓ antigravity: does not fire on docs/knowledge.jsonl (gated on .md) 21ms
   ✓ gateguard behaviour parity — dedup (10)
     ✓ claude: second touch of the same file in the same session is silent 44ms
     ✓ claude: a different file in the same session warns again 45ms
     ✓ cursor: second touch of the same file in the same session is silent 44ms
     ✓ cursor: a different file in the same session warns again 45ms
     ✓ opencode: second touch of the same file in the same session is silent 2ms
     ✓ opencode: a different file in the same session warns again 2ms
     ✓ codex: second touch of the same file in the same session is silent 45ms
     ✓ codex: a different file in the same session warns again 46ms
     ✓ antigravity: second touch of the same file in the same session is silent 46ms
     ✓ antigravity: a different file in the same session warns again 48ms
   ✓ gateguard behaviour parity — modes (15)
     ✓ claude: BKIT_GATEGUARD=off is a total no-op 20ms
     ✓ claude: BKIT_GATEGUARD=deny blocks the first touch with the checklist 25ms
     ✓ claude: deny mode allows the retry (dedup lets the second call through) 44ms
     ✓ cursor: BKIT_GATEGUARD=off is a total no-op 20ms
     ✓ cursor: BKIT_GATEGUARD=deny blocks the first touch with the checklist 22ms
     ✓ cursor: deny mode allows the retry (dedup lets the second call through) 43ms
     ✓ opencode: BKIT_GATEGUARD=off is a total no-op 1ms
     ✓ opencode: BKIT_GATEGUARD=deny blocks the first touch with the checklist 2ms
     ✓ opencode: deny mode allows the retry (dedup lets the second call through) 2ms
     ✓ codex: BKIT_GATEGUARD=off is a total no-op 19ms
     ✓ codex: BKIT_GATEGUARD=deny blocks the first touch with the checklist 22ms
     ✓ codex: deny mode allows the retry (dedup lets the second call through) 42ms
     ✓ antigravity: BKIT_GATEGUARD=off is a total no-op 21ms
     ✓ antigravity: BKIT_GATEGUARD=deny blocks the first touch with the checklist 25ms
     ✓ antigravity: deny mode allows the retry (dedup lets the second call through) 44ms
   ✓ gateguard behaviour parity — no-op and fail-open (5)
     ✓ claude: an edit payload with no file path is ignored 22ms
     ✓ cursor: an edit payload with no file path is ignored 23ms
     ✓ opencode: an edit payload with no file path is ignored 1ms
     ✓ codex: an edit payload with no file path is ignored 19ms
     ✓ antigravity: an edit payload with no file path is ignored 21ms
   ✓ gateguard behaviour parity — corrupt state (4)
     ✓ claude: unparseable session state still advises, and deny does not loop 43ms
     ✓ cursor: unparseable session state still advises, and deny does not loop 45ms
     ✓ opencode: unparseable session state still advises, and deny does not loop 2ms
     ✓ codex: unparseable session state still advises, and deny does not loop 42ms
   ✓ gateguard behaviour parity — state folders (21)
     ✓ claude: dedup state lives in a per-user folder 22ms
     ✓ claude: another user's shared folder does not cost the session its dedup 41ms
     ✓ claude: an unwritable state folder still delivers the checklist 20ms
     ✓ claude: deny mode with an unwritable state folder never blocks the retry 42ms
     ✓ cursor: dedup state lives in a per-user folder 22ms
     ✓ cursor: another user's shared folder does not cost the session its dedup 42ms
     ✓ cursor: an unwritable state folder still delivers the checklist 22ms
     ✓ cursor: deny mode with an unwritable state folder never blocks the retry 46ms
     ✓ opencode: dedup state lives in a per-user folder 1ms
     ✓ opencode: another user's shared folder does not cost the session its dedup 1ms
     ✓ opencode: an unwritable state folder still delivers the checklist 1ms
     ✓ opencode: deny mode with an unwritable state folder never blocks the retry 1ms
     ✓ codex: dedup state lives in a per-user folder 22ms
     ✓ codex: another user's shared folder does not cost the session its dedup 42ms
     ✓ codex: an unwritable state folder still delivers the checklist 22ms
     ✓ codex: deny mode with an unwritable state folder never blocks the retry 44ms
     ✓ antigravity: dedup state lives in a per-user folder 22ms
     ✓ antigravity: another user's shared folder does not cost the session its dedup 46ms
     ✓ antigravity: an unwritable state folder still delivers the checklist 23ms
     ✓ antigravity: deny mode with an unwritable state folder never blocks the retry 44ms
     ✓ opencode: an unwritable state folder warns once per session, not on every edit 2ms
   ✓ antigravity deny-once delivery — retry folder (3)
     ✓ another user's shared retry folder does not cost the checklist 45ms
     ✓ an unwritable retry folder allows the call instead of denying it with no way through 44ms
     ✓ adviseOnce returns allow, never throws, when the retry folder cannot be written 1ms
   ✓ gateguard structural parity (21)
     ✓ claude: carries slash-comment markers with start before end 0ms
     ✓ claude: the managed block never emits or reads stdin 0ms
     ✓ claude: dedup state lives in the OS temp dir, never in the consumer repo 0ms
     ✓ cursor: carries slash-comment markers with start before end 0ms
     ✓ cursor: the managed block never emits or reads stdin 0ms
     ✓ cursor: dedup state lives in the OS temp dir, never in the consumer repo 0ms
     ✓ opencode: carries slash-comment markers with start before end 0ms
     ✓ opencode: the managed block never emits or reads stdin 0ms
     ✓ opencode: dedup state lives in the OS temp dir, never in the consumer repo 0ms
     ✓ codex: carries slash-comment markers with start before end 0ms
     ✓ codex: the managed block never emits or reads stdin 0ms
     ✓ codex: dedup state lives in the OS temp dir, never in the consumer repo 0ms
     ✓ antigravity: carries slash-comment markers with start before end 0ms
     ✓ antigravity: the managed block never emits or reads stdin 1ms
     ✓ antigravity: dedup state lives in the OS temp dir, never in the consumer repo 0ms
     ✓ claude and cursor blocks are byte-identical 0ms
     ✓ every host's generated block carries the shared engine verbatim 0ms
     ✓ the codex block carries the same advisory texts as the claude twin 0ms
     ✓ the codex block matches apply_patch and parses the V4A envelope 0ms
     ✓ codex advises on the *** Move to: target of a renaming patch 46ms
     ✓ the opencode block carries the same advisory texts as the CJS twins 0ms
   ✓ gateguard parity — documented deviations (4)
     ✓ only Claude distinguishes Edit from Write for the new-file nudge 23ms
     ✓ blocking is expressed differently per host but means the same thing 48ms
     ✓ Antigravity delivers the checklist by denying the first edit once; the retry passes 50ms
     ✓ malformed stdin is a CJS-hook concern only 44ms
   ✓ codex gateguard — complete-block batching (2)
     ✓ reserves notices inside conservative host budgets 46ms
     ✓ acknowledges only complete selected blocks on verified routes 66ms
   ✓ codex gateguard — complete patches and shell (1)
     ✓ routes Codex complete patches and initial shell commands 228ms
   ✓ opencode gateguard — edit coverage and boundary (1)
     ✓ preserves OpenCode edit coverage and after-execute boundary 15ms
   ✓ gateguard parity — rendered shell advice (3)
     ✓ keeps rendered classification advice and acknowledgement equivalent 751ms
     ✓ keeps a fetch-plus-edit command advised within each host budget 161ms
     ✓ bounds rendered cold-start time and complete response size 516ms
   ✓ edit tiers › a live hook or permission file edit is a hard deny on all five hosts 346ms
   × edit tiers › an edit to the Antigravity hooks.json or a Codex rules file is a hard deny 46ms
   ✓ edit tiers › an edit to bkit's own hook sources, shipped settings or a template copy is not a live file 545ms
   ✓ edit tiers › a ledger hand edit is a hard deny 336ms
   ✓ edit tiers › a .github/workflows edit is refused once, then runs 434ms
   ✓ edit tiers › a write outside the repo is refused once 434ms
   ✓ edit tiers › an edit-tier hold and a checklist hold on one file neither release nor repeat each other 346ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts > edit tiers › an edit to the Antigravity hooks.json or a Codex rules file is a hard deny
AssertionError: claude: .agents/plugins/bkit/hooks.json: expected [ false, false ] to deeply equal [ true, true ]

- Expected
+ Received

  [
-   true,
-   true,
+   false,
+   false,
  ]

 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1541:11
    1539|           outcomes.map((o) => o.blocked),
    1540|           `${host}: ${file}`,
    1541|         ).toEqual([true, true]);
       |           ^
    1542|         expect(outcomes[1].advisory, `${host}: ${file}`).not.toContain…
    1543|       }
 ❯ inEditTierRepo .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1496:12
 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1533:3

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 376 passed (377)
   Start at  09:46:39
   Duration  11.62s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-FConao/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (38 tests | 1 failed) 194ms
   ✓ hold-once › an identical retry in the same session is allowed and marked retried 3ms
   ✓ hold-once › a different command or another session is refused again 2ms
   ✓ redactCommand › replaces tokens, KEY=value values and URL credentials 1ms
   ✓ hard tier › a --force-with-lease push is refused on every call 2ms
   ✓ hard tier › a --force-if-includes push is refused on every call 1ms
   ✓ hard tier › HUSKY=0, core.hooksPath, --no-verify and commit -n are refused 1ms
   ✓ hard tier › sudo and doas are refused 1ms
   ✓ hard tier › publish, gh repo delete, text ceiling raise and manage end are refused 1ms
   ✓ hard tier › root deletes and root chmod are refused 1ms
   ✓ refuse-once tier › recoverable git commands are refused once 2ms
   ✓ refuse-once tier › global installs, global git config, shared-stack commands and broad kills are refused once 1ms
   ✓ allow tier › git stash list and show are allowed anywhere 3ms
   ✓ allow tier › a bkit [skip ci] commit is not refused 1ms
   ✓ chained and wrapped forms keep their tier 1ms
   ✓ a command past the analysis limit is a hard deny with split advice 14ms
   ✓ a command past the parse deadline is refused once 1ms
   ✓ fetch tier › curl to an off-allowlist host is refused once 3ms
   ✓ secret tier › sending a .env file off the machine is a hard deny 1ms
   ✓ secret tier › a shell read of a .env file is refused once 4ms
   ✓ secret tier › a private-key content read is a hard deny on every host 1ms
   ✓ secret tier › fixture commands that send .env values off the machine are hard denies 1ms
   ✓ lost-work tier › plain git restore and git clean are refused once, a forced clean is denied 1ms
   ✓ production tier › default-branch pushes, v* tags, gh pr merge and gh release delete are production 1ms
   ✓ production tier › a bare push with an unresolved branch and --all, --mirror or --tags are production 1ms
   ✓ production tier › a push to a feature branch that tracks main is refused once 58ms
   ✓ production tier › an empty DEFAULT_BRANCH render reads as main 3ms
   ✓ production tier › no verdict is ask unless production, chat and a prompting host 22ms
   ✓ consumer rules › bkit.guard production and refuseOnce join their tiers and the stricter tier wins 10ms
   ✓ consumer rules › a malformed bkit.guard falls back to the shipped tiers 27ms
   ✓ edit tiers › a shell redirect into a ledger file is a hard deny 1ms
   ✓ production › matching, wildcard and tag-glob refspecs and --follow-tags are production 3ms
   ✓ chained forms › a ledger shell write chained after a refused-once command stays a hard deny 4ms
   ✓ chained forms › an exported HUSKY=0 or a GIT_CONFIG_* hooksPath before git commit is a hard deny 1ms
   ✓ production tier › gh release create and gh api writes to refs, merges or releases are production 4ms
   ✓ edit tiers › a shell write to a live hook or permission file is a hard deny 4ms
   × chained forms › a shell write into a live hook or permission file is a hard deny 4ms
   ✓ edit tiers › the live-file pattern lists of gateguard-engine.js and guardrails-tiers.js are identical 0ms
   ✓ production tier › the fixture lists of gh writes and reads keep their tiers 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > chained forms › a shell write into a live hook or permission file is a hard deny
AssertionError: expected { host: 'claude', …(3) } to deeply equal { host: 'claude', …(3) }

- Expected
+ Received

  {
    "command": "echo {} > .agents/plugins/bkit/hooks.json",
    "host": "claude",
-   "table": "hard",
-   "tier": "deny",
+   "table": undefined,
+   "tier": "edit",
  }

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:797:77
    795|     for (const command of LIVE_FILE_WRITES_MORE) {
    796|       const verdict = classifyShell(command, host, guardedCtx(tmp));
    797|       expect({ host, command, tier: verdict?.tier, table: verdict?.tab…
       |                                                                             ^
    798|         host,
    799|         command,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 37 passed (38)
   Start at  09:46:51
   Duration  288ms (tests 88%, setup 9%, transform 2%, import 1%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-WHxAgH/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
