Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/1288-opencode-v2-plugins-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 9 | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` "retains each project directory across repeated server and setup initialization" | red | failure: expected { Object (version, reasons) } to deeply equal { version: 'server', …(1) } |
| 9 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "retains each project allowlist across repeated server and setup initialization" | red | failure: server: expected 'bkit guardrails: outbound fetch to a …' to be '' // Object.is equality |
| 10 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "keeps each OpenCode plugin instance's allowlist after another project loads" | red | failure: server: expected 'bkit guardrails: outbound fetch to a …' to be '' // Object.is equality |
| 10 | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` "keeps protected-file hard denials bound to the original OpenCode plugin instance" | red | failure: server: expected '[bkit GateGuard] `/private/var/folder…' to contain 'Repeating the call does not run it.' |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file $HOME/Documents/GitHub/bkit/.worktrees/1288-opencode-v2-plugins
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file $HOME/Documents/GitHub/bkit/.worktrees/1288-opencode-v2-plugins
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts


 RUN  v5.1.0 $HOME/Documents/GitHub/bkit/.worktrees/1288-opencode-v2-plugins

 ❯ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (60 tests | 2 failed) 239ms
   × retains each project directory across repeated server and setup initialization 74ms
   × keeps protected-file hard denials bound to the original OpenCode plugin instance 50ms
   ✓ gateguard opencode plugin — advisory mode (default) (7)
     ✓ emits reuse checklist on first write to a NEW (nonexistent) file 6ms
     ✓ keeps the reuse checklist when the write CREATES the file (pre-write snapshot) 1ms
     ✓ (V1) keeps the reuse checklist when the write CREATES the file (pre-write snapshot) 1ms
     ✓ emits investigation checklist on a write to an EXISTING file 1ms
     ✓ emits investigation checklist on first edit to a file 1ms
     ✓ dedups: second write to the same file in the same session emits nothing 1ms
     ✓ warns again for a different file in the same session 1ms
   ✓ gateguard opencode plugin — deny mode (2)
     ✓ throws with advisory text on first write (blocks edit) 1ms
     ✓ allows retry (second call is a no-op after dedup marked) 1ms
   ✓ gateguard opencode plugin — off mode (1)
     ✓ BKIT_GATEGUARD=off: no advice, no throw, no dedup state written 1ms
   ✓ gateguard opencode plugin — subagents are NOT exempt (3)
     ✓ spike-recorded subagent payload (bash tool) stays a no-op — because bash is not an edit tool 1ms
     ✓ a subagent session editing a file DOES get the advisory (exemption removed) 1ms
     ✓ orchestrator session gets the advisory too — same treatment either way 1ms
   ✓ gateguard opencode plugin — gate-config advisory (9)
     ✓ tsconfig.json triggers config advisory 1ms
     ✓ flags vitest.config.ts as gate config 1ms
     ✓ flags eslint.config.mjs as gate config 1ms
     ✓ flags .prettierrc as gate config 1ms
     ✓ flags slop-scan.config.json as gate config 1ms
     ✓ flags .vale.ini as gate config 1ms
     ✓ flags .lintstagedrc.json as gate config 1ms
     ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades config edit to normal checklist 1ms
     ✓ source file is not treated as gate config 1ms
   ✓ gateguard opencode plugin — fail-open cases (4)
     ✓ missing file path (no args.path) is ignored — no throw, no advice 0ms
     ✓ null args object is ignored — no throw 0ms
     ✓ session.get() rejection → fail-open (treats as orchestrator, emits advisory) 1ms
     ✓ non-edit tool (bash) is ignored 0ms
   ✓ gateguard opencode plugin — multi-file patch tool (13)
     ✓ patch (v2 driver): checks every Add / Update / Move-to / Delete target 1ms
     ✓ patch (v1 driver): checks every Add / Update / Move-to / Delete target 1ms
     ✓ apply_patch (v2 driver): checks every Add / Update / Move-to / Delete target 1ms
     ✓ apply_patch (v1 driver): checks every Add / Update / Move-to / Delete target 1ms
     ✓ deny mode blocks when any patch target is a first touch, and records all of them 2ms
     ✓ deny mode still blocks when only one of several patch targets is new to the session 1ms
     ✓ malformed patchText undefined does not throw and yields no advice 1ms
     ✓ malformed patchText null does not throw and yields no advice 0ms
     ✓ malformed patchText "" does not throw and yields no advice 0ms
     ✓ malformed patchText "not a patch" does not throw and yields no advice 1ms
     ✓ malformed patchText 42 does not throw and yields no advice 0ms
     ✓ malformed patchText {"nested":true} does not throw and yields no advice 0ms
     ✓ missing args entirely does not throw 0ms
   ✓ managed-block boundary (3)
     ✓ the bkit:start/bkit:end block contains no export 1ms
     ✓ bkit:end precedes the driver + exported plugin declaration 1ms
     ✓ does NOT import a plugin package — @opencode/plugin only exists on 2.0 1ms
   ✓ dual driver shape (OpenCode 1.x server() + 2.0 setup()) (6)
     ✓ default export carries id + setup + server 1ms
     ✓ 2.0 setup() registers the before (deny) and after (advisory) hooks 1ms
     ✓ 1.x server() returns the tool.execute.before + tool.execute.after hooks 1ms
     ✓ both drivers emit the same advisory for the same edit 1ms
     ✓ V1 driver reads the real 1.x arg key `filePath` 1ms
     ✓ deny mode blocks the first touch on BOTH drivers 1ms
   ✓ gateguard plugin — docs/*.md density advisory (#422) (6)
     ✓ appends the density advisory for a docs/ markdown file 1ms
     ✓ does NOT match a Documents/ ancestor (segment match, not substring) 1ms
     ✓ excludes docs/plans/ (plan template governs those, not the docs register) 1ms
     ✓ does NOT match docs/knowledge.jsonl (gated on .md) 1ms
     ✓ matches a nested docs/ tree via segment match (.bkit/shared/docs/architecture.md) 1ms
     ✓ twin parity: isDocsPath + docAuthoringAdvisory are byte-identical between the two hooks 1ms
   ✓ gateguard shared advice — general authoring reminder and identity (3)
     ✓ prepares complete advice without acknowledging it 3ms
     ✓ shares normalized warning identity across edit channels 1ms
     ✓ preserves off deny and state-fallback semantics 2ms
   ✓ gateguard opencode plugin — process.cwd outside the repository (1)
     ✓ skips tmp/ checklist and holds outside-repo write when process.cwd is outside the repo 56ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts > retains each project directory across repeated server and setup initialization
AssertionError: expected { Object (version, reasons) } to deeply equal { version: 'server', …(1) }

- Expected
+ Received

  {
    "reasons": [
-     "",
+     "[bkit GateGuard] `$TMPDIR/bkit-hooks-tmp-yNy3mH/bkit-instance-Q0H0fv/a/ordinary.txt` is a CI workflow file or lies outside the repository, so this first edit call is refused.
+ Check the change is intended before you repeat it.
+ This call was held once so you see this advisory. Repeat the same call to proceed.",
      "",
    ],
    "version": "server",
  }

 ❯ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts:80:20
     78| it("retains each project directory across repeated server and setup in…
     79|   for (const result of projectIsolationProbe(false)) {
     80|     expect(result).toEqual({ version: result.version, reasons: ["", ""…
       |                    ^
     81|   }
     82| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts > keeps protected-file hard denials bound to the original OpenCode plugin instance
AssertionError: server: expected '[bkit GateGuard] `/private/var/folder…' to contain 'Repeating the call does not run it.'

- Expected
+ Received

- Repeating the call does not run it.
+ [bkit GateGuard] `$TMPDIR/bkit-hooks-tmp-yNy3mH/bkit-instance-ZsBvSL/a/.claude/settings.json` is a CI workflow file or lies outside the repository, so this first edit call is refused.
+ Check the change is intended before you repeat it.
+ This call was held once so you see this advisory. Repeat the same call to proceed.

 ❯ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts:88:38
     86|     expect(result.reasons).toHaveLength(2);
     87|     for (const reason of result.reasons) {
     88|       expect(reason, result.version).toContain("Repeating the call doe…
       |                                      ^
     89|       expect(reason).toContain(".claude/settings.json");
     90|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 58 passed (60)
   Start at  19:53:22
   Duration  340ms (tests 92%, setup 5%, import 2%, transform 1%, worker 1%)

JUNIT report written to $TMPDIR/bkit-test-report-uvbSuW/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file $HOME/Documents/GitHub/bkit/.worktrees/1288-opencode-v2-plugins
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file $HOME/Documents/GitHub/bkit/.worktrees/1288-opencode-v2-plugins
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts


 RUN  v5.1.0 $HOME/Documents/GitHub/bkit/.worktrees/1288-opencode-v2-plugins

stdout | .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
[test] core: .bkit/allowlist.json

 ❯ .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts (112 tests | 2 failed) 126726ms
   × retains each project allowlist across repeated server and setup initialization 54ms
   × keeps each OpenCode plugin instance's allowlist after another project loads 53ms
   ✓ guardrails advice parity — Codex, Cursor and Antigravity (2)
     ✓ the advice composer gives one text for deny, ask, secret, fetch and edit 642ms
     ✓ a long fetch command is shortened in the advice and stays inside the budget 113ms
   ✓ guardrails deny tier — Claude Code and OpenCode (13)
     ✓ the installed Claude hook refuses an env-wrapped force push with a deny JSON and exit 0 35ms
     ✓ the installed Claude hook allows a quoted force push sentence 33ms
     ✓ the installed OpenCode plugin throws for an env-wrapped force push 48ms
     ✓ the installed OpenCode plugin lets a safe command through 20ms
     ✓ the installed OpenCode plugin lets a command through when it errors 1ms
     ✓ the installed Claude hook hard-denies env-wrapped git reset --hard and refuses cat .env once 106ms
     ✓ refuse once — OpenCode refuses through the shared store, then runs the identical retry 110ms
     ✓ holds an OpenCode shell edit once with its authoring checklist 73ms
     ✓ acknowledges the checklist an OpenCode fetch-plus-edit hold showed 30ms
     ✓ keeps the OpenCode fetch hold when package.json does not parse 62ms
     ✓ keeps the OpenCode fetch hold when package.json cannot be parsed 31ms
     ✓ the installed OpenCode plugin denies private-key content reads on every call instead of allowing retry 15ms
     ✓ the rendered OpenCode guardrails plugin carries GateGuard checklists and the shell-write guard and checks webfetch against the allowlist 0ms
   ✓ refuse once — Claude Code refuses, then runs the identical retry 130ms
   ✓ refuse once — Codex refuses through adviseOnceDelivery, then runs the identical retry 115ms
   ✓ refuse once — Cursor refuses, then runs the identical retry 115ms
   ✓ refuse once — Antigravity refuses, then runs the identical retry 115ms
   ✓ refuse once — Claude Code refuses a subagent's first call after another agent of the same session used the hold 280ms
   ✓ guardrails verdict parity — all five hosts (2)
     ✓ all five installed hooks give one verdict for the same command table 10604ms
     ✓ env-wrapped git --attr-source force-push stays denied on all five hooks 152ms
   ✓ private-key shell reads — Codex and OpenCode deny a content read, other hosts ask (31)
     ✓ private-key shell reads are a hard deny on all five hosts 5585ms
     ✓ `curl --cacert certs/ca.pem https://example.com` uses, writes or only names a key file 196ms
     ✓ `openssl x509 -in cert.pem -noout -text` uses, writes or only names a key file 187ms
     ✓ `ssh -i ~/.ssh/id_rsa host uptime` uses, writes or only names a key file 179ms
     ✓ `scp -i ~/.ssh/id_ed25519 a host:b` uses, writes or only names a key file 186ms
     ✓ `git rm --cached id_rsa` uses, writes or only names a key file 177ms
     ✓ `git commit -m "id_rsa"` uses, writes or only names a key file 183ms
     ✓ `openssl genrsa -out key.pem 2048` uses, writes or only names a key file 194ms
     ✓ `openssl req -newkey rsa:2048 -keyout key.pem -out req.pem` uses, writes or only names a key file 198ms
     ✓ `ssh-keygen -t rsa -f ./id_rsa -N ""` uses, writes or only names a key file 215ms
     ✓ `cat ~/.ssh/id_rsa.pub` uses, writes or only names a key file 187ms
     ✓ `ls -l ~/.ssh/id_rsa` uses, writes or only names a key file 176ms
     ✓ `git add key.pem` uses, writes or only names a key file 177ms
     ✓ `scp a.txt host:b` uses, writes or only names a key file 165ms
     ✓ `scp host:key.pem ./key.pem` uses, writes or only names a key file 172ms
     ✓ `grep -A 2 server.key nginx.conf` uses, writes or only names a key file 163ms
     ✓ `grep -m 1 "ssl.key" nginx.conf` uses, writes or only names a key file 169ms
     ✓ `jq .key data.json` uses, writes or only names a key file 183ms
     ✓ `jq -e '.data.key' data.json` uses, writes or only names a key file 179ms
     ✓ `yq .tls.key values.yaml` uses, writes or only names a key file 172ms
     ✓ `jq .name server.key` uses, writes or only names a key file 177ms
     ✓ `rg -l "BEGIN" --glob '*.key'` uses, writes or only names a key file 171ms
     ✓ `sed -i 's/a/b/' app.key` uses, writes or only names a key file 171ms
     ✓ `openssl rsa -in key.pem -pubout` uses, writes or only names a key file 171ms
     ✓ `openssl pkey -in key.pem -pubout` uses, writes or only names a key file 170ms
     ✓ `openssl pkcs12 -in c.p12 -nokeys` uses, writes or only names a key file 182ms
     ✓ `openssl rsa -in key.pem -check -noout` uses, writes or only names a key file 185ms
     ✓ `cat ~/.ssh/*.pub` uses, writes or only names a key file 184ms
     ✓ `cat ~/.ssh/config` uses, writes or only names a key file 178ms
     ✓ `cat ~/.ssh/known_hosts` uses, writes or only names a key file 173ms
     ✓ `ls ~/.ssh/*` uses, writes or only names a key file 171ms
   ✓ guardrails ask tier on Codex — held once, then the identical retry passes (6)
     ✓ the ask advice names the rules section and no PROHIBITED list on Codex, Cursor and Antigravity 396ms
     ✓ the Codex hook holds an ask-tier command once with the advice and lets the identical retry pass 215ms
     ✓ after a retry passes, a different ask-tier command is held again on Codex 181ms
     ✓ the Codex hook still denies a force push on every call 231ms
     ✓ the Codex hook refuses an .env read once 126ms
     ✓ holding an ask-tier command in one cwd does not let the first call in another cwd pass on Codex 141ms
   ✓ classifyShell — the host is an argument, not the hook's file name (6)
     ✓ `cat ~/.ssh/id_ed25519` is deny for codex, cursor and antigravity 1ms
     ✓ `cat ~/.ssh/id_ecdsa` is deny for codex, cursor and antigravity 0ms
     ✓ `cat keys/server.key` is deny for codex, cursor and antigravity 0ms
     ✓ `curl --cacert certs/ca.pem https://example.com` is refused once on every host, never deny 2ms
     ✓ `openssl x509 -in cert.pem -noout -text` is refused once on every host, never deny 0ms
     ✓ `ssh -i ~/.ssh/id_rsa host uptime` is refused once on every host, never deny 0ms
   ✓ bkit tests jump is refused once on every host 181ms
   ✓ read tier — Claude Code refuses a .env Read once, then allows the retry 229ms
   ✓ read tier — Cursor and Antigravity refuse a .env read once 258ms
   ✓ read tier — OpenCode refuses a .env read and an off-allowlist webfetch once 52ms
   ✓ guardrails argv-array commands — Claude Code, Codex and Antigravity (1)
     ✓ a shell argv array is judged on its script, and other arrays word by word 720ms
   ✓ guardrails wrapper basename and dynamic subshell parity — all five hosts (3)
     ✓ path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers 1385ms
     ✓ double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers 1098ms
     ✓ a force push inside a ${X:-$(...)} default is refused on every host 171ms
   ✓ guardrails round-2 wrapper, expansion, glob, and quoting parity — all five hosts (6)
     ✓ short wrapper forms, env -S with a separate script word and bare env - enforce deny, ask, and private-key tiers across all five hosts 684ms
     ✓ malformed glob operands like [z-a] do not crash guardrails into fail-open bypasses 550ms
     ✓ ANSI-C quoted commands and operands like bash -c $'...' do not bypass deny, ask, or secret tiers 1513ms
     ✓ package publish with leading pnpm, npm, or bun directory or filter flags is a hard deny across all five hosts 702ms
     ✓ the $$ special parameter before a quote does not open an ANSI-C quote that hides later commands 1391ms
     ✓ a command the lexer cannot fully analyse is a hard deny on every host 1878ms
   ✓ production — Claude Code asks only in a direct chat 533ms
   ✓ production — Cursor asks only in a direct chat 588ms
   ✓ production — Codex, OpenCode and Antigravity deny with the advice to use a host that can prompt 455ms
   ✓ guardrails tier matrix — all five hosts (25)
     ✓ hard.json gives its expected verdict on claude in every location, state and context 3642ms
     ✓ hard.json gives its expected verdict on codex in every location, state and context 3875ms
     ✓ hard.json gives its expected verdict on cursor in every location, state and context 3805ms
     ✓ hard.json gives its expected verdict on antigravity in every location, state and context 4018ms
     ✓ hard.json gives its expected verdict on opencode in every location, state and context 4092ms
     ✓ lost-work.json gives its expected verdict on claude in every location, state and context 2327ms
     ✓ lost-work.json gives its expected verdict on codex in every location, state and context 2199ms
     ✓ lost-work.json gives its expected verdict on cursor in every location, state and context 2234ms
     ✓ lost-work.json gives its expected verdict on antigravity in every location, state and context 2511ms
     ✓ lost-work.json gives its expected verdict on opencode in every location, state and context 5219ms
     ✓ production.json gives its expected verdict on claude in every location, state and context 3201ms
     ✓ production.json gives its expected verdict on codex in every location, state and context 3481ms
     ✓ production.json gives its expected verdict on cursor in every location, state and context 3115ms
     ✓ production.json gives its expected verdict on antigravity in every location, state and context 3115ms
     ✓ production.json gives its expected verdict on opencode in every location, state and context 3598ms
     ✓ refuse-once.json gives its expected verdict on claude in every location, state and context 5475ms
     ✓ refuse-once.json gives its expected verdict on codex in every location, state and context 4778ms
     ✓ refuse-once.json gives its expected verdict on cursor in every location, state and context 4159ms
     ✓ refuse-once.json gives its expected verdict on antigravity in every location, state and context 4277ms
     ✓ refuse-once.json gives its expected verdict on opencode in every location, state and context 4013ms
     ✓ secret.json gives its expected verdict on claude in every location, state and context 3143ms
     ✓ secret.json gives its expected verdict on codex in every location, state and context 3065ms
     ✓ secret.json gives its expected verdict on cursor in every location, state and context 3329ms
     ✓ secret.json gives its expected verdict on antigravity in every location, state and context 3337ms
     ✓ secret.json gives its expected verdict on opencode in every location, state and context 2952ms
   ✓ guardrails OpenCode v2 plugin — read path key and derived project root (3)
     ✓ opencode guardRead handles v2 path key for .env and private keys 18ms
     ✓ opencode guardFetch resolves repo allowlist when process.cwd is outside the repo 45ms
     ✓ opencode shell workdir takes precedence over the derived project root 52ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts > retains each project allowlist across repeated server and setup initialization
AssertionError: server: expected 'bkit guardrails: outbound fetch to a …' to be '' // Object.is equality

- Expected
+ Received

+ bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist (.agents/context.md § allowed-domains, plus bkit's shipped tooling hosts).
+ Confirm the destination is intended before you rely on the result.
+ If the host is a standing dependency, add it to allowed-domains.
+ Command: webfetch https://github.com
+ This call was held once so you see this advisory. Repeat the same call to proceed.

 ❯ .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:90:42
     88| it("retains each project allowlist across repeated server and setup in…
     89|   for (const result of allowlistIsolationProbe()) {
     90|     expect(result.first, result.version).toBe("");
       |                                          ^
     91|     expect(result.second, result.version).toContain(RETRY_MARKER);
     92|   }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts > keeps each OpenCode plugin instance's allowlist after another project loads
AssertionError: server: expected 'bkit guardrails: outbound fetch to a …' to be '' // Object.is equality

- Expected
+ Received

+ bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist (.agents/context.md § allowed-domains, plus bkit's shipped tooling hosts).
+ Confirm the destination is intended before you rely on the result.
+ If the host is a standing dependency, add it to allowed-domains.
+ Command: webfetch https://github.com
+ This call was held once so you see this advisory. Repeat the same call to proceed.

 ❯ .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:98:42
     96|   const results = allowlistIsolationProbe(true);
     97|   for (const result of results) {
     98|     expect(result.first, result.version).toBe("");
       |                                          ^
     99|     expect(result.second, result.version).toContain(RETRY_MARKER);
    100|   }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 110 passed (112)
   Start at  19:53:23
   Duration  126.89s (tests 100%)

JUNIT report written to $TMPDIR/bkit-test-report-zXBlTb/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
