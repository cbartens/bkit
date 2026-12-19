Enforced: true
Red: 6
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 9, attempt 1

Plan: `docs/plans/202611/787-show-authoring-rules-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 30 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "holds an OpenCode shell edit once with its authoring checklist" | red | failure: v1: expected 'allow' to be 'deny' // Object.is equality |
| 30 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "acknowledges the checklist an OpenCode fetch-plus-edit hold showed" | red | failure: v1: expected 'bkit guardrails: outbound fetch to a …' to contain 'First edit to `oc-fetch.md`' |
| 30 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "keeps rendered classification advice and acknowledgement equivalent" | red | failure: opencode: expected '' to contain 'edits files through the shell' |
| 30 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "shell advice › a shell edit from a subfolder acknowledges the file the edit tools name" | red | failure: opencode: expected '' to contain 'First edit to `notes.md`' |
| 30 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "scratch › a shell write to tmp/ in a git repository prints no advisory and no checklist on the four shell hosts" | red | failure: opencode: src/ write: expected '' to contain 'edits files through the shell' |
| 30 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "bounds rendered cold-start time and complete response size" | red | failure: opencode/maximum: expected '' to contain 'edits files through the shell' |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/787-show-authoring-rules
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/787-show-authoring-rules
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/787-show-authoring-rules

stdout | .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
[test] core: .bkit/allowlist.json

 ❯ .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts (105 tests | 2 failed) 163981ms
   ✓ guardrails advice parity — Codex, Cursor and Antigravity (2)
     ✓ the advice composer gives one text for deny, ask, secret, fetch and edit 670ms
     ✓ a long fetch command is shortened in the advice and stays inside the budget 116ms
   ❯ guardrails deny tier — Claude Code and OpenCode (11)
     ✓ the installed Claude hook refuses an env-wrapped force push with a deny JSON and exit 0 34ms
     ✓ the installed Claude hook allows a quoted force push sentence 36ms
     ✓ the installed OpenCode plugin throws for an env-wrapped force push 58ms
     ✓ the installed OpenCode plugin lets a safe command through 34ms
     ✓ the installed OpenCode plugin lets a command through when it errors 3ms
     ✓ the installed Claude hook hard-denies env-wrapped git reset --hard and refuses cat .env once 124ms
     ✓ refuse once — OpenCode refuses through the shared store, then runs the identical retry 141ms
     × holds an OpenCode shell edit once with its authoring checklist 25ms
     × acknowledges the checklist an OpenCode fetch-plus-edit hold showed 30ms
     ✓ the installed OpenCode plugin denies private-key content reads on every call instead of allowing retry 12ms
     ✓ the rendered OpenCode guardrails plugin excludes GateGuard checklists, includes the shell-write guard and checks webfetch against the allowlist 0ms
   ✓ refuse once — Claude Code refuses, then runs the identical retry 133ms
   ✓ refuse once — Codex refuses through adviseOnceDelivery, then runs the identical retry 182ms
   ✓ refuse once — Cursor refuses, then runs the identical retry 119ms
   ✓ refuse once — Antigravity refuses, then runs the identical retry 122ms
   ✓ refuse once — Claude Code refuses a subagent's first call after another agent of the same session used the hold 298ms
   ✓ guardrails verdict parity — all five hosts (2)
     ✓ all five installed hooks give one verdict for the same command table 8381ms
     ✓ env-wrapped git --attr-source force-push stays denied on all five hooks 162ms
   ✓ private-key shell reads — Codex and OpenCode deny a content read, other hosts ask (31)
     ✓ private-key shell reads are a hard deny on all five hosts 5813ms
     ✓ `curl --cacert certs/ca.pem https://example.com` uses, writes or only names a key file 167ms
     ✓ `openssl x509 -in cert.pem -noout -text` uses, writes or only names a key file 165ms
     ✓ `ssh -i ~/.ssh/id_rsa host uptime` uses, writes or only names a key file 156ms
     ✓ `scp -i ~/.ssh/id_ed25519 a host:b` uses, writes or only names a key file 165ms
     ✓ `git rm --cached id_rsa` uses, writes or only names a key file 166ms
     ✓ `git commit -m "id_rsa"` uses, writes or only names a key file 177ms
     ✓ `openssl genrsa -out key.pem 2048` uses, writes or only names a key file 182ms
     ✓ `openssl req -newkey rsa:2048 -keyout key.pem -out req.pem` uses, writes or only names a key file 181ms
     ✓ `ssh-keygen -t rsa -f ./id_rsa -N ""` uses, writes or only names a key file 174ms
     ✓ `cat ~/.ssh/id_rsa.pub` uses, writes or only names a key file 183ms
     ✓ `ls -l ~/.ssh/id_rsa` uses, writes or only names a key file 163ms
     ✓ `git add key.pem` uses, writes or only names a key file 188ms
     ✓ `scp a.txt host:b` uses, writes or only names a key file 212ms
     ✓ `scp host:key.pem ./key.pem` uses, writes or only names a key file 181ms
     ✓ `grep -A 2 server.key nginx.conf` uses, writes or only names a key file 171ms
     ✓ `grep -m 1 "ssl.key" nginx.conf` uses, writes or only names a key file 182ms
     ✓ `jq .key data.json` uses, writes or only names a key file 187ms
     ✓ `jq -e '.data.key' data.json` uses, writes or only names a key file 169ms
     ✓ `yq .tls.key values.yaml` uses, writes or only names a key file 175ms
     ✓ `jq .name server.key` uses, writes or only names a key file 185ms
     ✓ `rg -l "BEGIN" --glob '*.key'` uses, writes or only names a key file 178ms
     ✓ `sed -i 's/a/b/' app.key` uses, writes or only names a key file 176ms
     ✓ `openssl rsa -in key.pem -pubout` uses, writes or only names a key file 168ms
     ✓ `openssl pkey -in key.pem -pubout` uses, writes or only names a key file 166ms
     ✓ `openssl pkcs12 -in c.p12 -nokeys` uses, writes or only names a key file 170ms
     ✓ `openssl rsa -in key.pem -check -noout` uses, writes or only names a key file 165ms
     ✓ `cat ~/.ssh/*.pub` uses, writes or only names a key file 156ms
     ✓ `cat ~/.ssh/config` uses, writes or only names a key file 173ms
     ✓ `cat ~/.ssh/known_hosts` uses, writes or only names a key file 179ms
     ✓ `ls ~/.ssh/*` uses, writes or only names a key file 251ms
   ✓ guardrails ask tier on Codex — held once, then the identical retry passes (6)
     ✓ the ask advice names the rules section and no PROHIBITED list on Codex, Cursor and Antigravity 607ms
     ✓ the Codex hook holds an ask-tier command once with the advice and lets the identical retry pass 270ms
     ✓ after a retry passes, a different ask-tier command is held again on Codex 229ms
     ✓ the Codex hook still denies a force push on every call 283ms
     ✓ the Codex hook refuses an .env read once 146ms
     ✓ holding an ask-tier command in one cwd does not let the first call in another cwd pass on Codex 184ms
   ✓ classifyShell — the host is an argument, not the hook's file name (6)
     ✓ `cat ~/.ssh/id_ed25519` is deny for codex, cursor and antigravity 2ms
     ✓ `cat ~/.ssh/id_ecdsa` is deny for codex, cursor and antigravity 0ms
     ✓ `cat keys/server.key` is deny for codex, cursor and antigravity 0ms
     ✓ `curl --cacert certs/ca.pem https://example.com` is refused once on every host, never deny 2ms
     ✓ `openssl x509 -in cert.pem -noout -text` is refused once on every host, never deny 0ms
     ✓ `ssh -i ~/.ssh/id_rsa host uptime` is refused once on every host, never deny 0ms
   ✓ bkit tests jump is refused once on every host 235ms
   ✓ read tier — Claude Code refuses a .env Read once, then allows the retry 286ms
   ✓ read tier — Cursor and Antigravity refuse a .env read once 310ms
   ✓ read tier — OpenCode refuses a .env read and an off-allowlist webfetch once 81ms
   ✓ guardrails argv-array commands — Claude Code, Codex and Antigravity (1)
     ✓ a shell argv array is judged on its script, and other arrays word by word 909ms
   ✓ guardrails wrapper basename and dynamic subshell parity — all five hosts (3)
     ✓ path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers 1717ms
     ✓ double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers 1236ms
     ✓ a force push inside a ${X:-$(...)} default is refused on every host 184ms
   ✓ guardrails round-2 wrapper, expansion, glob, and quoting parity — all five hosts (6)
     ✓ short wrapper forms, env -S with a separate script word and bare env - enforce deny, ask, and private-key tiers across all five hosts 823ms
     ✓ malformed glob operands like [z-a] do not crash guardrails into fail-open bypasses 674ms
     ✓ ANSI-C quoted commands and operands like bash -c $'...' do not bypass deny, ask, or secret tiers 1931ms
     ✓ package publish with leading pnpm, npm, or bun directory or filter flags is a hard deny across all five hosts 771ms
     ✓ the $$ special parameter before a quote does not open an ANSI-C quote that hides later commands 1440ms
     ✓ a command the lexer cannot fully analyse is a hard deny on every host 2097ms
   ✓ production — Claude Code asks only in a direct chat 601ms
   ✓ production — Cursor asks only in a direct chat 620ms
   ✓ production — Codex, OpenCode and Antigravity deny with the advice to use a host that can prompt 511ms
   ✓ guardrails tier matrix — all five hosts (25)
     ✓ hard.json gives its expected verdict on claude in every location, state and context 4021ms
     ✓ hard.json gives its expected verdict on codex in every location, state and context 3338ms
     ✓ hard.json gives its expected verdict on cursor in every location, state and context 3204ms
     ✓ hard.json gives its expected verdict on antigravity in every location, state and context 3302ms
     ✓ hard.json gives its expected verdict on opencode in every location, state and context 4800ms
     ✓ lost-work.json gives its expected verdict on claude in every location, state and context 2039ms
     ✓ lost-work.json gives its expected verdict on codex in every location, state and context 2284ms
     ✓ lost-work.json gives its expected verdict on cursor in every location, state and context 2724ms
     ✓ lost-work.json gives its expected verdict on antigravity in every location, state and context 2648ms
     ✓ lost-work.json gives its expected verdict on opencode in every location, state and context 9795ms
     ✓ production.json gives its expected verdict on claude in every location, state and context 5419ms
     ✓ production.json gives its expected verdict on codex in every location, state and context 4571ms
     ✓ production.json gives its expected verdict on cursor in every location, state and context 4236ms
     ✓ production.json gives its expected verdict on antigravity in every location, state and context 4334ms
     ✓ production.json gives its expected verdict on opencode in every location, state and context 6100ms
     ✓ refuse-once.json gives its expected verdict on claude in every location, state and context 5851ms
     ✓ refuse-once.json gives its expected verdict on codex in every location, state and context 6247ms
     ✓ refuse-once.json gives its expected verdict on cursor in every location, state and context 5606ms
     ✓ refuse-once.json gives its expected verdict on antigravity in every location, state and context 5548ms
     ✓ refuse-once.json gives its expected verdict on opencode in every location, state and context 11375ms
     ✓ secret.json gives its expected verdict on claude in every location, state and context 5372ms
     ✓ secret.json gives its expected verdict on codex in every location, state and context 5080ms
     ✓ secret.json gives its expected verdict on cursor in every location, state and context 4679ms
     ✓ secret.json gives its expected verdict on antigravity in every location, state and context 4928ms
     ✓ secret.json gives its expected verdict on opencode in every location, state and context 8414ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts > guardrails deny tier — Claude Code and OpenCode > holds an OpenCode shell edit once with its authoring checklist
AssertionError: v1: expected 'allow' to be 'deny' // Object.is equality

Expected: "deny"
Received: "allow"

 ❯ .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:637:38
    635|         const command = "sed -i s/a/b/ docs/oc-edit.md";
    636|         const first = await ocShell(hooks, which, session, repo, comma…
    637|         expect(first.verdict, which).toBe("deny");
       |                                      ^
    638|         expect(first.reason, which).toContain("edits files through the…
    639|         expect(first.reason, which).toContain("First edit to `oc-edit.…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts > guardrails deny tier — Claude Code and OpenCode > acknowledges the checklist an OpenCode fetch-plus-edit hold showed
AssertionError: v1: expected 'bkit guardrails: outbound fetch to a …' to contain 'First edit to `oc-fetch.md`'

- Expected
+ Received

- First edit to `oc-fetch.md`
+ bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist (.agents/context.md § allowed-domains, plus bkit's shipped tooling hosts).
+ Confirm the destination is intended before you rely on the result.
+ If the host is a standing dependency, add it to allowed-domains.
+ Command: curl -s https://evil.example.com/x && sed -i s/a/b/ docs/oc-fetch.md
+
+ bkit guardrails: this command edits files through the shell (targets: "docs/oc-fetch.md"). The command is allowed.
+ Pre-edit gates see only the edit and write tools, so none of them checked this command.
+ Use the edit or write tool instead.
+ If this is one of the exceptions in .agents/rules.md (generating files from a script, a bulk mechanical rewrite, or appending a log line to your own step output file with `>>`), proceed.
+ This call was held once so you see this advisory. Repeat the same call to proceed.

 ❯ .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:683:37
    681|         const first = await ocShell(hooks, which, session, repo, fetch…
    682|         expect(first.verdict, which).toBe("deny");
    683|         expect(first.reason, which).toContain("First edit to `oc-fetch…
       |                                     ^
    684|         // a later edit of the same file does not repeat the checklist
    685|         const later = await ocShell(hooks, which, session, repo, "sed …

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 103 passed (105)
   Start at  18:28:38
   Duration  164.16s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-KijG1v/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/787-show-authoring-rules
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/787-show-authoring-rules
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/787-show-authoring-rules

 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts (386 tests | 4 failed) 31781ms
   ✓ gateguard behaviour parity — advisory content (210)
     ✓ claude (42)
       ✓ first edit to an existing file gets the investigation checklist 63ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 51ms
       ✓ a gate-config path gets the weaken-the-gate advisory 45ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 43ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 41ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 41ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 43ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 45ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 47ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 48ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 43ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 47ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 44ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 47ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 52ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 50ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 48ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 42ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 42ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 48ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 43ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 43ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 42ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 45ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 46ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 47ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 44ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 47ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 49ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 50ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 53ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 51ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 50ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 49ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 53ms
       ✓ ordinary file README.md is not treated as a gate config 52ms
       ✓ ordinary file src/index.ts is not treated as a gate config 51ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 48ms
       ✓ mixed-purpose package.json is not treated as a gate config 53ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 52ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 47ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 56ms
     ✓ cursor (42)
       ✓ first edit to an existing file gets the investigation checklist 52ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 49ms
       ✓ a gate-config path gets the weaken-the-gate advisory 50ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 54ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 54ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 57ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 55ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 58ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 64ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 62ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 63ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 68ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 63ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 61ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 62ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 59ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 61ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 60ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 62ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 65ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 69ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 62ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 66ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 68ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 59ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 58ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 59ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 60ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 61ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 56ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 55ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 59ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 62ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 56ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 57ms
       ✓ ordinary file README.md is not treated as a gate config 55ms
       ✓ ordinary file src/index.ts is not treated as a gate config 100ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 54ms
       ✓ mixed-purpose package.json is not treated as a gate config 55ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 58ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 63ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 63ms
     ✓ opencode (42)
       ✓ first edit to an existing file gets the investigation checklist 78ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 4ms
       ✓ a gate-config path gets the weaken-the-gate advisory 3ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 3ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 3ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 3ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 3ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 4ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 3ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 3ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 3ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 3ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 3ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 2ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 2ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 2ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 2ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 10ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 4ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 2ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 3ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 4ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 3ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 3ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 3ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 3ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 3ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 3ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 3ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 2ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 2ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 2ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 3ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 2ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 3ms
       ✓ ordinary file README.md is not treated as a gate config 3ms
       ✓ ordinary file src/index.ts is not treated as a gate config 2ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 2ms
       ✓ mixed-purpose package.json is not treated as a gate config 2ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 2ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 2ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 2ms
     ✓ codex (42)
       ✓ first edit to an existing file gets the investigation checklist 69ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 60ms
       ✓ a gate-config path gets the weaken-the-gate advisory 61ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 67ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 60ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 63ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 56ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 58ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 52ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 53ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 53ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 54ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 51ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 51ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 51ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 52ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 49ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 50ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 52ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 55ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 51ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 52ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 63ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 51ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 52ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 46ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 44ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 43ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 45ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 44ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 44ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 47ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 50ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 53ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 51ms
       ✓ ordinary file README.md is not treated as a gate config 57ms
       ✓ ordinary file src/index.ts is not treated as a gate config 55ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 51ms
       ✓ mixed-purpose package.json is not treated as a gate config 50ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 47ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 45ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 48ms
     ✓ antigravity (42)
       ✓ first edit to an existing file gets the investigation checklist 49ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 44ms
       ✓ a gate-config path gets the weaken-the-gate advisory 46ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 44ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 44ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 46ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 44ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 46ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 44ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 46ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 43ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 49ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 44ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 40ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 39ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 42ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 41ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 41ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 42ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 41ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 40ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 38ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 42ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 41ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 40ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 38ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 37ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 37ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 37ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 37ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 40ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 39ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 44ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 40ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 40ms
       ✓ ordinary file README.md is not treated as a gate config 41ms
       ✓ ordinary file src/index.ts is not treated as a gate config 40ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 39ms
       ✓ mixed-purpose package.json is not treated as a gate config 38ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 38ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 42ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 42ms
   ✓ gateguard behaviour parity — template copies (45)
     ✓ claude: a consumer's .bkit/templates/.vale.ini is not a gate config 48ms
     ✓ claude: a consumer's root .vale.ini is a gate config 38ms
     ✓ claude: bkit's own .bkit/templates/.vale.ini is a gate config 37ms
     ✓ claude: bkit's own .bkit/templates/prettierignore.example sample is a gate config 39ms
     ✓ claude: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 40ms
     ✓ claude: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 48ms
     ✓ claude: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 49ms
     ✓ claude: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 40ms
     ✓ claude: a folder that merely ends in .bkit/templates is not a template copy 40ms
     ✓ cursor: a consumer's .bkit/templates/.vale.ini is not a gate config 50ms
     ✓ cursor: a consumer's root .vale.ini is a gate config 41ms
     ✓ cursor: bkit's own .bkit/templates/.vale.ini is a gate config 39ms
     ✓ cursor: bkit's own .bkit/templates/prettierignore.example sample is a gate config 40ms
     ✓ cursor: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 40ms
     ✓ cursor: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 50ms
     ✓ cursor: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 50ms
     ✓ cursor: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 39ms
     ✓ cursor: a folder that merely ends in .bkit/templates is not a template copy 41ms
     ✓ opencode: a consumer's .bkit/templates/.vale.ini is not a gate config 12ms
     ✓ opencode: a consumer's root .vale.ini is a gate config 4ms
     ✓ opencode: bkit's own .bkit/templates/.vale.ini is a gate config 2ms
     ✓ opencode: bkit's own .bkit/templates/prettierignore.example sample is a gate config 2ms
     ✓ opencode: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 2ms
     ✓ opencode: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 11ms
     ✓ opencode: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 10ms
     ✓ opencode: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 2ms
     ✓ opencode: a folder that merely ends in .bkit/templates is not a template copy 2ms
     ✓ codex: a consumer's .bkit/templates/.vale.ini is not a gate config 49ms
     ✓ codex: a consumer's root .vale.ini is a gate config 40ms
     ✓ codex: bkit's own .bkit/templates/.vale.ini is a gate config 39ms
     ✓ codex: bkit's own .bkit/templates/prettierignore.example sample is a gate config 40ms
     ✓ codex: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 49ms
     ✓ codex: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 54ms
     ✓ codex: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 53ms
     ✓ codex: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 44ms
     ✓ codex: a folder that merely ends in .bkit/templates is not a template copy 43ms
     ✓ antigravity: a consumer's .bkit/templates/.vale.ini is not a gate config 55ms
     ✓ antigravity: a consumer's root .vale.ini is a gate config 48ms
     ✓ antigravity: bkit's own .bkit/templates/.vale.ini is a gate config 47ms
     ✓ antigravity: bkit's own .bkit/templates/prettierignore.example sample is a gate config 46ms
     ✓ antigravity: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 45ms
     ✓ antigravity: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 60ms
     ✓ antigravity: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 54ms
     ✓ antigravity: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 46ms
     ✓ antigravity: a folder that merely ends in .bkit/templates is not a template copy 46ms
   ✓ gateguard behaviour parity — docs density advisory (25)
     ✓ claude: fires on docs/architecture.md (a docs markdown file) 43ms
     ✓ claude: fires on .bkit/shared/docs/architecture.md (nested docs tree) 47ms
     ✓ claude: does not fire on Documents/architecture.md (segment match, not substring) 47ms
     ✓ claude: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 44ms
     ✓ claude: does not fire on docs/knowledge.jsonl (gated on .md) 47ms
     ✓ cursor: fires on docs/architecture.md (a docs markdown file) 48ms
     ✓ cursor: fires on .bkit/shared/docs/architecture.md (nested docs tree) 49ms
     ✓ cursor: does not fire on Documents/architecture.md (segment match, not substring) 52ms
     ✓ cursor: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 57ms
     ✓ cursor: does not fire on docs/knowledge.jsonl (gated on .md) 55ms
     ✓ opencode: fires on docs/architecture.md (a docs markdown file) 3ms
     ✓ opencode: fires on .bkit/shared/docs/architecture.md (nested docs tree) 3ms
     ✓ opencode: does not fire on Documents/architecture.md (segment match, not substring) 3ms
     ✓ opencode: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 3ms
     ✓ opencode: does not fire on docs/knowledge.jsonl (gated on .md) 1ms
     ✓ codex: fires on docs/architecture.md (a docs markdown file) 51ms
     ✓ codex: fires on .bkit/shared/docs/architecture.md (nested docs tree) 53ms
     ✓ codex: does not fire on Documents/architecture.md (segment match, not substring) 45ms
     ✓ codex: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 47ms
     ✓ codex: does not fire on docs/knowledge.jsonl (gated on .md) 42ms
     ✓ antigravity: fires on docs/architecture.md (a docs markdown file) 48ms
     ✓ antigravity: fires on .bkit/shared/docs/architecture.md (nested docs tree) 51ms
     ✓ antigravity: does not fire on Documents/architecture.md (segment match, not substring) 52ms
     ✓ antigravity: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 48ms
     ✓ antigravity: does not fire on docs/knowledge.jsonl (gated on .md) 40ms
   ✓ gateguard behaviour parity — dedup (10)
     ✓ claude: second touch of the same file in the same session is silent 85ms
     ✓ claude: a different file in the same session warns again 89ms
     ✓ cursor: second touch of the same file in the same session is silent 84ms
     ✓ cursor: a different file in the same session warns again 92ms
     ✓ opencode: second touch of the same file in the same session is silent 4ms
     ✓ opencode: a different file in the same session warns again 4ms
     ✓ codex: second touch of the same file in the same session is silent 87ms
     ✓ codex: a different file in the same session warns again 90ms
     ✓ antigravity: second touch of the same file in the same session is silent 86ms
     ✓ antigravity: a different file in the same session warns again 81ms
   ✓ gateguard behaviour parity — modes (15)
     ✓ claude: BKIT_GATEGUARD=off is a total no-op 35ms
     ✓ claude: BKIT_GATEGUARD=deny blocks the first touch with the checklist 40ms
     ✓ claude: deny mode allows the retry (dedup lets the second call through) 77ms
     ✓ cursor: BKIT_GATEGUARD=off is a total no-op 39ms
     ✓ cursor: BKIT_GATEGUARD=deny blocks the first touch with the checklist 41ms
     ✓ cursor: deny mode allows the retry (dedup lets the second call through) 77ms
     ✓ opencode: BKIT_GATEGUARD=off is a total no-op 1ms
     ✓ opencode: BKIT_GATEGUARD=deny blocks the first touch with the checklist 2ms
     ✓ opencode: deny mode allows the retry (dedup lets the second call through) 3ms
     ✓ codex: BKIT_GATEGUARD=off is a total no-op 37ms
     ✓ codex: BKIT_GATEGUARD=deny blocks the first touch with the checklist 39ms
     ✓ codex: deny mode allows the retry (dedup lets the second call through) 74ms
     ✓ antigravity: BKIT_GATEGUARD=off is a total no-op 37ms
     ✓ antigravity: BKIT_GATEGUARD=deny blocks the first touch with the checklist 41ms
     ✓ antigravity: deny mode allows the retry (dedup lets the second call through) 82ms
   ✓ gateguard behaviour parity — no-op and fail-open (5)
     ✓ claude: an edit payload with no file path is ignored 37ms
     ✓ cursor: an edit payload with no file path is ignored 37ms
     ✓ opencode: an edit payload with no file path is ignored 1ms
     ✓ codex: an edit payload with no file path is ignored 35ms
     ✓ antigravity: an edit payload with no file path is ignored 36ms
   ✓ gateguard behaviour parity — corrupt state (4)
     ✓ claude: unparseable session state still advises, and deny does not loop 77ms
     ✓ cursor: unparseable session state still advises, and deny does not loop 80ms
     ✓ opencode: unparseable session state still advises, and deny does not loop 3ms
     ✓ codex: unparseable session state still advises, and deny does not loop 97ms
   ✓ gateguard behaviour parity — state folders (21)
     ✓ claude: dedup state lives in a per-user folder 45ms
     ✓ claude: another user's shared folder does not cost the session its dedup 99ms
     ✓ claude: an unwritable state folder still delivers the checklist 48ms
     ✓ claude: deny mode with an unwritable state folder never blocks the retry 98ms
     ✓ cursor: dedup state lives in a per-user folder 49ms
     ✓ cursor: another user's shared folder does not cost the session its dedup 100ms
     ✓ cursor: an unwritable state folder still delivers the checklist 46ms
     ✓ cursor: deny mode with an unwritable state folder never blocks the retry 104ms
     ✓ opencode: dedup state lives in a per-user folder 2ms
     ✓ opencode: another user's shared folder does not cost the session its dedup 3ms
     ✓ opencode: an unwritable state folder still delivers the checklist 1ms
     ✓ opencode: deny mode with an unwritable state folder never blocks the retry 2ms
     ✓ codex: dedup state lives in a per-user folder 49ms
     ✓ codex: another user's shared folder does not cost the session its dedup 148ms
     ✓ codex: an unwritable state folder still delivers the checklist 60ms
     ✓ codex: deny mode with an unwritable state folder never blocks the retry 138ms
     ✓ antigravity: dedup state lives in a per-user folder 68ms
     ✓ antigravity: another user's shared folder does not cost the session its dedup 162ms
     ✓ antigravity: an unwritable state folder still delivers the checklist 59ms
     ✓ antigravity: deny mode with an unwritable state folder never blocks the retry 115ms
     ✓ opencode: an unwritable state folder warns once per session, not on every edit 5ms
   ✓ antigravity deny-once delivery — retry folder (3)
     ✓ another user's shared retry folder does not cost the checklist 114ms
     ✓ an unwritable retry folder allows the call instead of denying it with no way through 110ms
     ✓ adviseOnce returns allow, never throws, when the retry folder cannot be written 2ms
   ✓ gateguard structural parity (21)
     ✓ claude: carries slash-comment markers with start before end 0ms
     ✓ claude: the managed block never emits or reads stdin 0ms
     ✓ claude: dedup state lives in the OS temp dir, never in the consumer repo 0ms
     ✓ cursor: carries slash-comment markers with start before end 0ms
     ✓ cursor: the managed block never emits or reads stdin 0ms
     ✓ cursor: dedup state lives in the OS temp dir, never in the consumer repo 0ms
     ✓ opencode: carries slash-comment markers with start before end 1ms
     ✓ opencode: the managed block never emits or reads stdin 0ms
     ✓ opencode: dedup state lives in the OS temp dir, never in the consumer repo 0ms
     ✓ codex: carries slash-comment markers with start before end 0ms
     ✓ codex: the managed block never emits or reads stdin 0ms
     ✓ codex: dedup state lives in the OS temp dir, never in the consumer repo 0ms
     ✓ antigravity: carries slash-comment markers with start before end 0ms
     ✓ antigravity: the managed block never emits or reads stdin 0ms
     ✓ antigravity: dedup state lives in the OS temp dir, never in the consumer repo 0ms
     ✓ claude and cursor blocks are byte-identical 0ms
     ✓ every host's generated block carries the shared engine verbatim 1ms
     ✓ the codex block carries the same advisory texts as the claude twin 0ms
     ✓ the codex block matches apply_patch and parses the V4A envelope 0ms
     ✓ codex advises on the *** Move to: target of a renaming patch 120ms
     ✓ the opencode block carries the same advisory texts as the CJS twins 1ms
   ✓ gateguard parity — documented deviations (4)
     ✓ only Claude distinguishes Edit from Write for the new-file nudge 59ms
     ✓ blocking is expressed differently per host but means the same thing 105ms
     ✓ Antigravity delivers the checklist by denying the first edit once; the retry passes 101ms
     ✓ malformed stdin is a CJS-hook concern only 90ms
   ✓ codex gateguard — complete-block batching (2)
     ✓ reserves notices inside conservative host budgets 96ms
     ✓ acknowledges only complete selected blocks on verified routes 146ms
   ✓ codex gateguard — complete patches and shell (1)
     ✓ routes Codex complete patches and initial shell commands 516ms
   ✓ opencode gateguard — edit coverage and boundary (1)
     ✓ preserves OpenCode edit coverage and after-execute boundary 41ms
   ❯ gateguard parity — rendered shell advice (3)
     × keeps rendered classification advice and acknowledgement equivalent 1753ms
     ✓ keeps a fetch-plus-edit command advised within each host budget 375ms
     × bounds rendered cold-start time and complete response size 1384ms
   ✓ edit tiers › a live hook or permission file edit is a hard deny on all five hosts 1093ms
   ✓ edit tiers › an edit to the Antigravity hooks.json or a Codex rules file is a hard deny 970ms
   ✓ edit tiers › an edit to bkit's own hook sources, shipped settings or a template copy is not a live file 1415ms
   ✓ edit tiers › a ledger hand edit is a hard deny 907ms
   ✓ edit tiers › a .github/workflows edit is refused once, then runs 915ms
   ✓ edit tiers › a write in a system temp folder is refused once, then runs with no checklist 930ms
   ✓ edit tiers › a write outside the repo and outside the system temp folders is refused once, then its retry carries the checklist 1057ms
   ✓ scratch › an edit or create under the repo-root tmp/ gets no checklist on all five hosts, while src/tmp/ still does 706ms
   ✓ scratch › a docs, agent-read or gate-config path under tmp/ gets no advisory on all five hosts 643ms
   ✓ scratch › BKIT_GATEGUARD=deny does not deny a tmp/ write on any host 184ms
   ✓ scratch › a Codex patch with a tmp/ target and a repo target advises only the repo target 57ms
   ✓ edit tiers › an edit-tier hold and a checklist hold on one file neither release nor repeat each other 823ms
   ✓ edit tiers › an absolute path to a ledger or live file is a hard deny from a subfolder 758ms
   × shell advice › a shell edit from a subfolder acknowledges the file the edit tools name 794ms
   × scratch › a shell write to tmp/ in a git repository prints no advisory and no checklist on the four shell hosts 936ms
   ✓ shell advice › every gateguard bundle holds what shellTargetBlocks calls 14ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts > gateguard parity — rendered shell advice > keeps rendered classification advice and acknowledgement equivalent
AssertionError: opencode: expected '' to contain 'edits files through the shell'

- Expected
+ Received

- edits files through the shell

 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1293:32
    1291|       const exact = runShellHost(host, "sed -i s/a/b/ docs/parity-exac…
    1292|       expect(exact.status, host).toBe(0);
    1293|       expect(exact.text, host).toContain("edits files through the shel…
       |                                ^
    1294|       expect(exact.text, host).toContain("parity-exact.md");
    1295|       expect(exact.text, host).toContain("First edit to");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts > gateguard parity — rendered shell advice > bounds rendered cold-start time and complete response size
AssertionError: opencode/maximum: expected '' to contain 'edits files through the shell'

- Expected
+ Received

- edits files through the shell

 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1429:55
    1427|       // The maximum input is a known edit, so every host answers with…
    1428|       // (an empty response would satisfy the size bound without deliv…
    1429|       expect(cases[0].result.text, `${host}/maximum`).toContain("edits…
       |                                                       ^
    1430|       for (const { label, result } of cases) {
    1431|         const budget = BUDGETS[host];

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts > shell advice › a shell edit from a subfolder acknowledges the file the edit tools name
AssertionError: opencode: expected '' to contain 'First edit to `notes.md`'

- Expected
+ Received

- First edit to `notes.md`

 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1804:32
    1802|       const session = newSession();
    1803|       const shell = runShellHost(host, "sed -i s/a/b/ notes.md", sessi…
    1804|       expect(shell.text, host).toContain("First edit to `notes.md`");
       |                                ^
    1805|       // the shell call acknowledged `src/notes.md`, so the edit tool …
    1806|       const edit = await run(host, { file, session, env: { TMPDIR: tmp…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts > scratch › a shell write to tmp/ in a git repository prints no advisory and no checklist on the four shell hosts
AssertionError: opencode: src/ write: expected '' to contain 'edits files through the shell'

- Expected
+ Received

- edits files through the shell

 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1837:49
    1835|       TMPDIR: tmp,
    1836|     });
    1837|     expect(tracked.text, `${host}: src/ write`).toContain("edits files…
       |                                                 ^
    1838|   }
    1839| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 382 passed (386)
   Start at  18:32:53
   Duration  32.01s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-FJnD71/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
