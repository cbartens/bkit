Enforced: true
Red: 8
Accepted: 1
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1288-opencode-v2-plugins-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "opencode guardRead handles v2 path key for .env and private keys" | red | failure: expected 'allow' to be 'deny' // Object.is equality |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "opencode guardFetch resolves repo allowlist when process.cwd is outside the repo" | red | failure: expected { verdict: 'deny', …(1) } to deeply equal { verdict: 'allow' } |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "opencode shell workdir takes precedence over the derived project root" | passed-accepted | passes; accepted by the tests step: current guardrails shell branch already builds hookContext({cwd: workdir}) and keys the hold on the workdir, so the worktree call is allowed today; the test guards against the fix regressing workdir precedence |
| 2 | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` "skips tmp/ checklist and holds outside-repo write when process.cwd is outside the repo" | red | failure: expected { threw: false, reason: '', …(1) } to deeply equal { Object (threw, reason, ...) } |
| 3 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` "opencode bkit-rules re-arms post-compaction advisory for v2.6.5 compaction events" | red | failure: expected '' to be '[bkit] Your context was just summaris…' // Object.is equality |
| 3 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` "opencode bkit-rules.js re-arms with compact advisory on 1.x session.compacted and 2.x session.compaction.ended" | red | failure: expected 0 to be greater than 0 |
| 3 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` "delivers compact advisory once when an existing session state file cannot be overwritten" | red | failure: expected '' to be '[bkit] Your context was just summaris…' // Object.is equality |
| 3 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` "refuses symlink state files and untrusted state dirs without clobbering targets or reading symlinks" | red | failure: expected '' to be '[bkit] Your context was just summaris…' // Object.is equality |
| 5 | `.bkit/core/engine/install/write.test.ts` "replaces unedited 6.3.0 and pre-fix dev OpenCode guardrails, gateguard and rules drivers" | red | failure: opencode-6.3.0 guardrails: expected [ Array(1) ] to include '92942053f5836e85f0232fd1bc6ed1a5c7963…' |

## Gaps

None.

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

 ❯ .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts (110 tests | 2 failed) 132515ms
   ✓ guardrails advice parity — Codex, Cursor and Antigravity (2)
     ✓ the advice composer gives one text for deny, ask, secret, fetch and edit 845ms
     ✓ a long fetch command is shortened in the advice and stays inside the budget 147ms
   ✓ guardrails deny tier — Claude Code and OpenCode (13)
     ✓ the installed Claude hook refuses an env-wrapped force push with a deny JSON and exit 0 44ms
     ✓ the installed Claude hook allows a quoted force push sentence 43ms
     ✓ the installed OpenCode plugin throws for an env-wrapped force push 67ms
     ✓ the installed OpenCode plugin lets a safe command through 39ms
     ✓ the installed OpenCode plugin lets a command through when it errors 2ms
     ✓ the installed Claude hook hard-denies env-wrapped git reset --hard and refuses cat .env once 144ms
     ✓ refuse once — OpenCode refuses through the shared store, then runs the identical retry 167ms
     ✓ holds an OpenCode shell edit once with its authoring checklist 140ms
     ✓ acknowledges the checklist an OpenCode fetch-plus-edit hold showed 73ms
     ✓ keeps the OpenCode fetch hold when package.json does not parse 133ms
     ✓ keeps the OpenCode fetch hold when package.json cannot be parsed 58ms
     ✓ the installed OpenCode plugin denies private-key content reads on every call instead of allowing retry 16ms
     ✓ the rendered OpenCode guardrails plugin carries GateGuard checklists and the shell-write guard and checks webfetch against the allowlist 1ms
   ✓ refuse once — Claude Code refuses, then runs the identical retry 153ms
   ✓ refuse once — Codex refuses through adviseOnceDelivery, then runs the identical retry 146ms
   ✓ refuse once — Cursor refuses, then runs the identical retry 140ms
   ✓ refuse once — Antigravity refuses, then runs the identical retry 136ms
   ✓ refuse once — Claude Code refuses a subagent's first call after another agent of the same session used the hold 354ms
   ✓ guardrails verdict parity — all five hosts (2)
     ✓ all five installed hooks give one verdict for the same command table 10280ms
     ✓ env-wrapped git --attr-source force-push stays denied on all five hooks 183ms
   ✓ private-key shell reads — Codex and OpenCode deny a content read, other hosts ask (31)
     ✓ private-key shell reads are a hard deny on all five hosts 7887ms
     ✓ `curl --cacert certs/ca.pem https://example.com` uses, writes or only names a key file 344ms
     ✓ `openssl x509 -in cert.pem -noout -text` uses, writes or only names a key file 326ms
     ✓ `ssh -i ~/.ssh/id_rsa host uptime` uses, writes or only names a key file 321ms
     ✓ `scp -i ~/.ssh/id_ed25519 a host:b` uses, writes or only names a key file 296ms
     ✓ `git rm --cached id_rsa` uses, writes or only names a key file 305ms
     ✓ `git commit -m "id_rsa"` uses, writes or only names a key file 260ms
     ✓ `openssl genrsa -out key.pem 2048` uses, writes or only names a key file 222ms
     ✓ `openssl req -newkey rsa:2048 -keyout key.pem -out req.pem` uses, writes or only names a key file 229ms
     ✓ `ssh-keygen -t rsa -f ./id_rsa -N ""` uses, writes or only names a key file 228ms
     ✓ `cat ~/.ssh/id_rsa.pub` uses, writes or only names a key file 238ms
     ✓ `ls -l ~/.ssh/id_rsa` uses, writes or only names a key file 215ms
     ✓ `git add key.pem` uses, writes or only names a key file 243ms
     ✓ `scp a.txt host:b` uses, writes or only names a key file 224ms
     ✓ `scp host:key.pem ./key.pem` uses, writes or only names a key file 220ms
     ✓ `grep -A 2 server.key nginx.conf` uses, writes or only names a key file 211ms
     ✓ `grep -m 1 "ssl.key" nginx.conf` uses, writes or only names a key file 208ms
     ✓ `jq .key data.json` uses, writes or only names a key file 203ms
     ✓ `jq -e '.data.key' data.json` uses, writes or only names a key file 194ms
     ✓ `yq .tls.key values.yaml` uses, writes or only names a key file 193ms
     ✓ `jq .name server.key` uses, writes or only names a key file 205ms
     ✓ `rg -l "BEGIN" --glob '*.key'` uses, writes or only names a key file 209ms
     ✓ `sed -i 's/a/b/' app.key` uses, writes or only names a key file 206ms
     ✓ `openssl rsa -in key.pem -pubout` uses, writes or only names a key file 203ms
     ✓ `openssl pkey -in key.pem -pubout` uses, writes or only names a key file 204ms
     ✓ `openssl pkcs12 -in c.p12 -nokeys` uses, writes or only names a key file 219ms
     ✓ `openssl rsa -in key.pem -check -noout` uses, writes or only names a key file 197ms
     ✓ `cat ~/.ssh/*.pub` uses, writes or only names a key file 243ms
     ✓ `cat ~/.ssh/config` uses, writes or only names a key file 225ms
     ✓ `cat ~/.ssh/known_hosts` uses, writes or only names a key file 239ms
     ✓ `ls ~/.ssh/*` uses, writes or only names a key file 253ms
   ✓ guardrails ask tier on Codex — held once, then the identical retry passes (6)
     ✓ the ask advice names the rules section and no PROHIBITED list on Codex, Cursor and Antigravity 528ms
     ✓ the Codex hook holds an ask-tier command once with the advice and lets the identical retry pass 263ms
     ✓ after a retry passes, a different ask-tier command is held again on Codex 230ms
     ✓ the Codex hook still denies a force push on every call 333ms
     ✓ the Codex hook refuses an .env read once 189ms
     ✓ holding an ask-tier command in one cwd does not let the first call in another cwd pass on Codex 223ms
   ✓ classifyShell — the host is an argument, not the hook's file name (6)
     ✓ `cat ~/.ssh/id_ed25519` is deny for codex, cursor and antigravity 3ms
     ✓ `cat ~/.ssh/id_ecdsa` is deny for codex, cursor and antigravity 0ms
     ✓ `cat keys/server.key` is deny for codex, cursor and antigravity 0ms
     ✓ `curl --cacert certs/ca.pem https://example.com` is refused once on every host, never deny 2ms
     ✓ `openssl x509 -in cert.pem -noout -text` is refused once on every host, never deny 1ms
     ✓ `ssh -i ~/.ssh/id_rsa host uptime` is refused once on every host, never deny 1ms
   ✓ bkit tests jump is refused once on every host 330ms
   ✓ read tier — Claude Code refuses a .env Read once, then allows the retry 391ms
   ✓ read tier — Cursor and Antigravity refuse a .env read once 441ms
   ✓ read tier — OpenCode refuses a .env read and an off-allowlist webfetch once 154ms
   ✓ guardrails argv-array commands — Claude Code, Codex and Antigravity (1)
     ✓ a shell argv array is judged on its script, and other arrays word by word 1148ms
   ✓ guardrails wrapper basename and dynamic subshell parity — all five hosts (3)
     ✓ path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers 2037ms
     ✓ double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers 1512ms
     ✓ a force push inside a ${X:-$(...)} default is refused on every host 203ms
   ✓ guardrails round-2 wrapper, expansion, glob, and quoting parity — all five hosts (6)
     ✓ short wrapper forms, env -S with a separate script word and bare env - enforce deny, ask, and private-key tiers across all five hosts 952ms
     ✓ malformed glob operands like [z-a] do not crash guardrails into fail-open bypasses 668ms
     ✓ ANSI-C quoted commands and operands like bash -c $'...' do not bypass deny, ask, or secret tiers 2005ms
     ✓ package publish with leading pnpm, npm, or bun directory or filter flags is a hard deny across all five hosts 866ms
     ✓ the $$ special parameter before a quote does not open an ANSI-C quote that hides later commands 1319ms
     ✓ a command the lexer cannot fully analyse is a hard deny on every host 1732ms
   ✓ production — Claude Code asks only in a direct chat 563ms
   ✓ production — Cursor asks only in a direct chat 594ms
   ✓ production — Codex, OpenCode and Antigravity deny with the advice to use a host that can prompt 528ms
   ✓ guardrails tier matrix — all five hosts (25)
     ✓ hard.json gives its expected verdict on claude in every location, state and context 3534ms
     ✓ hard.json gives its expected verdict on codex in every location, state and context 2938ms
     ✓ hard.json gives its expected verdict on cursor in every location, state and context 2540ms
     ✓ hard.json gives its expected verdict on antigravity in every location, state and context 2965ms
     ✓ hard.json gives its expected verdict on opencode in every location, state and context 5731ms
     ✓ lost-work.json gives its expected verdict on claude in every location, state and context 1848ms
     ✓ lost-work.json gives its expected verdict on codex in every location, state and context 2135ms
     ✓ lost-work.json gives its expected verdict on cursor in every location, state and context 2219ms
     ✓ lost-work.json gives its expected verdict on antigravity in every location, state and context 1971ms
     ✓ lost-work.json gives its expected verdict on opencode in every location, state and context 5375ms
     ✓ production.json gives its expected verdict on claude in every location, state and context 1961ms
     ✓ production.json gives its expected verdict on codex in every location, state and context 1906ms
     ✓ production.json gives its expected verdict on cursor in every location, state and context 1843ms
     ✓ production.json gives its expected verdict on antigravity in every location, state and context 1993ms
     ✓ production.json gives its expected verdict on opencode in every location, state and context 3846ms
     ✓ refuse-once.json gives its expected verdict on claude in every location, state and context 4753ms
     ✓ refuse-once.json gives its expected verdict on codex in every location, state and context 6051ms
     ✓ refuse-once.json gives its expected verdict on cursor in every location, state and context 4774ms
     ✓ refuse-once.json gives its expected verdict on antigravity in every location, state and context 4090ms
     ✓ refuse-once.json gives its expected verdict on opencode in every location, state and context 6784ms
     ✓ secret.json gives its expected verdict on claude in every location, state and context 3161ms
     ✓ secret.json gives its expected verdict on codex in every location, state and context 3088ms
     ✓ secret.json gives its expected verdict on cursor in every location, state and context 3211ms
     ✓ secret.json gives its expected verdict on antigravity in every location, state and context 3124ms
     ✓ secret.json gives its expected verdict on opencode in every location, state and context 4973ms
   ❯ guardrails OpenCode v2 plugin — read path key and derived project root (3)
     × opencode guardRead handles v2 path key for .env and private keys 6ms
     × opencode guardFetch resolves repo allowlist when process.cwd is outside the repo 60ms
     ✓ opencode shell workdir takes precedence over the derived project root 66ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts > guardrails OpenCode v2 plugin — read path key and derived project root > opencode guardRead handles v2 path key for .env and private keys
AssertionError: expected 'allow' to be 'deny' // Object.is equality

Expected: "deny"
Received: "allow"

 ❯ .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:2291:29
    2289|     // v2 `{ path }`: the env file is held once, the identical retry r…
    2290|     const envHeld = await v2Read(`${base}-v2-env`, { path: ".env" });
    2291|     expect(envHeld.verdict).toBe("deny");
       |                             ^
    2292|     expect(envHeld.reason).toContain(RETRY_MARKER);
    2293|     expect(envHeld.reason).toContain(".env");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts > guardrails OpenCode v2 plugin — read path key and derived project root > opencode guardFetch resolves repo allowlist when process.cwd is outside the repo
AssertionError: expected { verdict: 'deny', …(1) } to deeply equal { verdict: 'allow' }

- Expected
+ Received

  {
-   "verdict": "allow",
+   "reason": "bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist (.agents/context.md § allowed-domains, plus bkit's shipped tooling hosts).
+ Confirm the destination is intended before you rely on the result.
+ If the host is a standing dependency, add it to allowed-domains.
+ Command: webfetch https://github.com
+ This call was held once so you see this advisory. Repeat the same call to proceed.",
+   "verdict": "deny",
  }

 ❯ .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:2386:20
    2384|     ]);
    2385|     // allowlisted host: allowed on the first call
    2386|     expect(github).toEqual({ verdict: "allow" });
       |                    ^
    2387|     // off-list host: held once, the identical retry runs
    2388|     expect(offList.verdict).toBe("deny");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 108 passed (110)
   Start at  08:31:20
   Duration  132.74s (tests 100%)

JUNIT report written to $TMPDIR/bkit-test-report-i0y1oc/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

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

 ❯ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (58 tests | 1 failed) 151ms
   ✓ gateguard opencode plugin — advisory mode (default) (7)
     ✓ emits reuse checklist on first write to a NEW (nonexistent) file 30ms
     ✓ keeps the reuse checklist when the write CREATES the file (pre-write snapshot) 2ms
     ✓ (V1) keeps the reuse checklist when the write CREATES the file (pre-write snapshot) 2ms
     ✓ emits investigation checklist on a write to an EXISTING file 1ms
     ✓ emits investigation checklist on first edit to a file 1ms
     ✓ dedups: second write to the same file in the same session emits nothing 1ms
     ✓ warns again for a different file in the same session 2ms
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
     ✓ flags vitest.config.ts as gate config 2ms
     ✓ flags eslint.config.mjs as gate config 1ms
     ✓ flags .prettierrc as gate config 1ms
     ✓ flags slop-scan.config.json as gate config 1ms
     ✓ flags .vale.ini as gate config 1ms
     ✓ flags .lintstagedrc.json as gate config 1ms
     ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades config edit to normal checklist 1ms
     ✓ source file is not treated as gate config 1ms
   ✓ gateguard opencode plugin — fail-open cases (4)
     ✓ missing file path (no args.path) is ignored — no throw, no advice 1ms
     ✓ null args object is ignored — no throw 1ms
     ✓ session.get() rejection → fail-open (treats as orchestrator, emits advisory) 1ms
     ✓ non-edit tool (bash) is ignored 1ms
   ✓ gateguard opencode plugin — multi-file patch tool (13)
     ✓ patch (v2 driver): checks every Add / Update / Move-to / Delete target 2ms
     ✓ patch (v1 driver): checks every Add / Update / Move-to / Delete target 2ms
     ✓ apply_patch (v2 driver): checks every Add / Update / Move-to / Delete target 2ms
     ✓ apply_patch (v1 driver): checks every Add / Update / Move-to / Delete target 1ms
     ✓ deny mode blocks when any patch target is a first touch, and records all of them 2ms
     ✓ deny mode still blocks when only one of several patch targets is new to the session 1ms
     ✓ malformed patchText undefined does not throw and yields no advice 1ms
     ✓ malformed patchText null does not throw and yields no advice 1ms
     ✓ malformed patchText "" does not throw and yields no advice 1ms
     ✓ malformed patchText "not a patch" does not throw and yields no advice 1ms
     ✓ malformed patchText 42 does not throw and yields no advice 1ms
     ✓ malformed patchText {"nested":true} does not throw and yields no advice 1ms
     ✓ missing args entirely does not throw 1ms
   ✓ managed-block boundary (3)
     ✓ the bkit:start/bkit:end block contains no export 1ms
     ✓ bkit:end precedes the driver + exported plugin declaration 1ms
     ✓ does NOT import a plugin package — @opencode/plugin only exists on 2.0 1ms
   ✓ dual driver shape (OpenCode 1.x server() + 2.0 setup()) (6)
     ✓ default export carries id + setup + server 1ms
     ✓ 2.0 setup() registers the before (deny) and after (advisory) hooks 1ms
     ✓ 1.x server() returns the tool.execute.before + tool.execute.after hooks 1ms
     ✓ both drivers emit the same advisory for the same edit 2ms
     ✓ V1 driver reads the real 1.x arg key `filePath` 1ms
     ✓ deny mode blocks the first touch on BOTH drivers 2ms
   ✓ gateguard plugin — docs/*.md density advisory (#422) (6)
     ✓ appends the density advisory for a docs/ markdown file 2ms
     ✓ does NOT match a Documents/ ancestor (segment match, not substring) 1ms
     ✓ excludes docs/plans/ (plan template governs those, not the docs register) 2ms
     ✓ does NOT match docs/knowledge.jsonl (gated on .md) 1ms
     ✓ matches a nested docs/ tree via segment match (.bkit/shared/docs/architecture.md) 1ms
     ✓ twin parity: isDocsPath + docAuthoringAdvisory are byte-identical between the two hooks 1ms
   ✓ gateguard shared advice — general authoring reminder and identity (3)
     ✓ prepares complete advice without acknowledging it 3ms
     ✓ shares normalized warning identity across edit channels 2ms
     ✓ preserves off deny and state-fallback semantics 1ms
   ❯ gateguard opencode plugin — process.cwd outside the repository (1)
     × skips tmp/ checklist and holds outside-repo write when process.cwd is outside the repo 52ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts > gateguard opencode plugin — process.cwd outside the repository > skips tmp/ checklist and holds outside-repo write when process.cwd is outside the repo
AssertionError: expected { threw: false, reason: '', …(1) } to deeply equal { Object (threw, reason, ...) }

- Expected
+ Received

  {
-   "advice": "",
+   "advice": "[bkit GateGuard] New file `probe.txt` this session. Before you add it, confirm each point below, and investigate any you cannot answer:
+ - Confirm existing code does not already provide the capability, by searching or reading the code.
+ - Confirm existing code cannot be reused or extended to provide the capability, by searching or reading the code.
+ - Confirm anything the new code supersedes is deleted rather than left as duplicate work, by checking the removal.
+ - Confirm the location and naming fit the project's architecture, topology and standards, by searching or reading the code.
+ - Confirm the structures, patterns and conventions follow the closest equivalent files where feasible, by reading the code.
+ Evolve existing code first.
+ Advisory: proceed once satisfied.",
    "reason": "",
    "threw": false,
  }

 ❯ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts:1202:23
    1200|       }[];
    1201|       // the repo's tmp/ folder is scratch: no checklist, no refusal
    1202|       expect(scratch).toEqual({ threw: false, reason: "", advice: "" }…
       |                       ^
    1203|       // a path above the repo root is outside the repo: the first cal…
    1204|       expect(held.threw).toBe(true);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 57 passed (58)
   Start at  08:33:54
   Duration  280ms (tests 82%, setup 11%, import 3%, transform 3%, worker 1%)

JUNIT report written to $TMPDIR/bkit-test-report-PDtCor/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file $HOME/Documents/GitHub/bkit/.worktrees/1288-opencode-v2-plugins
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file $HOME/Documents/GitHub/bkit/.worktrees/1288-opencode-v2-plugins
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts


 RUN  v5.1.0 $HOME/Documents/GitHub/bkit/.worktrees/1288-opencode-v2-plugins

 ❯ .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts (29 tests | 4 failed) 2273ms
   ❯ opencode plugin — the rules-read advisory (9)
     ✓ opencode plugin appends the rules advisory to the first tool result 15ms
     ✓ opencode plugin appends nothing on the second call in the same session 2ms
     ✓ opencode plugin fails open on a malformed hook input 1ms
     ✓ opencode plugin keeps the advisory for the next call when the first result is missing 1ms
     ✓ the 1.x driver delivers the same advisory once per session 1ms
     ✓ the 1.x driver keeps the advisory when the first output is not an object 1ms
     ✓ opencode plugin advises once per session when no state dir can be written 1ms
     × opencode bkit-rules re-arms post-compaction advisory for v2.6.5 compaction events 916ms
     × opencode bkit-rules.js re-arms with compact advisory on 1.x session.compacted and 2.x session.compaction.ended 7ms
   ✓ codex hook — the rules-read advisory (5)
     ✓ codex hook writes the rules advisory as additionalContext once per session 54ms
     ✓ codex hook fails open on an empty payload 24ms
     ✓ an unknown session id still yields the advisory once and never throws 52ms
     ✓ an unwritable state dir returns the advisory once per session, not on every call 137ms
     ✓ codex bkit-rules.cjs emits compact advisory on SessionStart source compact and startup advisory otherwise 92ms
   ✓ antigravity hook — the rules-read advisory (3)
     ✓ antigravity hook injects systemMessage once on SessionStart and suppresses repeat / PreToolUse 101ms
     ✓ antigravity hook falls back to deny-once on PreToolUse when SessionStart has not run 73ms
     ✓ the antigravity retry store never persists a raw command line 72ms
   ✓ every rendered advisory hook (1)
     ✓ every rendered advisory hook names .agents/rules.md and not AGENTS.md 71ms
   ✓ the shared rules-read advisory (3)
     ✓ the shared advisory names .agents/rules.md and not AGENTS.md 0ms
     ✓ the shell part and the JS part hold the byte-identical advisory string 0ms
     ✓ RULES_COMPACT_ADVISORY matches BKIT_RULES_COMPACT_ADVISORY in preflight-rules.sh byte for byte 0ms
   ❯ group 2 — post-compaction advisory resilience and state-dir hardening (3)
     × delivers compact advisory once when an existing session state file cannot be overwritten 6ms
     × refuses symlink state files and untrusted state dirs without clobbering targets or reading symlinks 109ms
     ✓ opencode bkit-rules.js fails open on null v1 event payload and rejecting v2 event.subscribe 7ms
   ✓ group 4 — non-POSIX rules advisory state persistence (2)
     ✓ persists rules advisory state across invocations on non-POSIX platforms without process.getuid and synthetic 0o777 dir mode 2ms
     ✓ tightens a pre-existing 0o775 uid-owned state dir to 0o700 and persists state across calls while rejecting 0o777 100ms
   ✓ session-start host records (3)
     ✓ each host's session-start hook records its host for its session id in the state dir 129ms
     ✓ a hook that cannot write its host record still emits the advisory and exits 0 255ms
     ✓ a consumer driver that names no host still records its host from the managed block 36ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts > opencode plugin — the rules-read advisory > opencode bkit-rules re-arms post-compaction advisory for v2.6.5 compaction events
AssertionError: expected '' to be '[bkit] Your context was just summaris…' // Object.is equality

- Expected
+ Received

- [bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it.

 ❯ .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts:382:35
    380|
    381|     await emit({ type: "session.compaction.ended", data: { sessionID: …
    382|     expect(await adviceOf(armed)).toBe(compactAdvisory);
       |                                   ^
    383|     expect(await adviceOf(armed)).toBe("");
    384|     // only the compacted session is re-armed

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts > opencode plugin — the rules-read advisory > opencode bkit-rules.js re-arms with compact advisory on 1.x session.compacted and 2.x session.compaction.ended
AssertionError: expected 0 to be greater than 0
 ❯ .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts:436:39
    434|     const { after: v2After, compactListeners: v2CompactListeners } =
    435|       await setupV2WithEvents(freshPlugin);
    436|     expect(v2CompactListeners.length).toBeGreaterThan(0);
       |                                       ^
    437|
    438|     const s2 = newSession();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts > group 2 — post-compaction advisory resilience and state-dir hardening > delivers compact advisory once when an existing session state file cannot be overwritten
AssertionError: expected '' to be '[bkit] Your context was just summaris…' // Object.is equality

- Expected
+ Received

- [bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it.

 ❯ .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts:818:56
    816|       const res2: { content: { type: string; text: string }[] } = { co…
    817|       await afterA({ tool: "read", sessionID: s1, status: "completed",…
    818|       expect(res2.content.map((p) => p.text).join("")).toBe(compactAdv…
       |                                                        ^
    819|
    820|       const res3: { content: { type: string; text: string }[] } = { co…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts > group 2 — post-compaction advisory resilience and state-dir hardening > refuses symlink state files and untrusted state dirs without clobbering targets or reading symlinks
AssertionError: expected '' to be '[bkit] Your context was just summaris…' // Object.is equality

- Expected
+ Received

- [bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it.

 ❯ .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts:963:59
    961|       const symRes3: { content: { type: string; text: string }[] } = {…
    962|       await v2After({ tool: "read", sessionID: sOpen, status: "complet…
    963|       expect(symRes3.content.map((p) => p.text).join("")).toBe(compact…
       |                                                           ^
    964|       expect(fs.readFileSync(victimFile, "utf-8")).toBe("DO_NOT_CLOBBE…
    965|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 25 passed (29)
   Start at  08:33:55
   Duration  2.40s (tests 99%, setup 1%)

JUNIT report written to $TMPDIR/bkit-test-report-Ol0ALw/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/install/write.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file $HOME/Documents/GitHub/bkit/.worktrees/1288-opencode-v2-plugins
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/install/write.test.ts

```

## Runner output — `.bkit/core/engine/install/write.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file $HOME/Documents/GitHub/bkit/.worktrees/1288-opencode-v2-plugins
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/install/write.test.ts


 RUN  v5.1.0 $HOME/Documents/GitHub/bkit/.worktrees/1288-opencode-v2-plugins

stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in $TMPDIR/bkit-tiers-test-n8NHZz/architecture.md — skipping (expected exactly one start/end)

stdout | .bkit/core/engine/install/write.test.ts > retired settings entries — find and prune › upgrade prunes the over-broad Claude root rows and keeps the bare root rows
[bkit] .claude/settings.json: removed "Bash(rm -rf /*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf $HOME/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf ${HOME}/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr /*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr $HOME/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr ${HOME}/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > drops a retired entry even when the template is otherwise contained
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > dry run records the same write and leaves the file untouched
[bkit] .claude/settings.json: would remove "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a grant bkit would remove for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a second run after pruning writes nothing
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a contained template with a retired entry writes the pruned document in the file's own order
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > pruneRetiredSettingsEntries — retired shell permission rows > prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git push --force-with-lease:*)" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

 ❯ .bkit/core/engine/install/write.test.ts (133 tests | 1 failed) 196ms
   ✓ writeTier1 (5)
     ✓ writes file when dest missing 3ms
     ✓ rewrites file when dest exists with different content (idempotent rewrite) 1ms
     ✓ no-op when dest matches src (idempotent — no double-count) 1ms
     ✓ substitutes tokens in dest content 1ms
     ✓ dry-run does not write to disk but records write in WriteSet 1ms
   ✓ writeTier2 — html-comment markers (5)
     ✓ appends block at EOF when dest exists with no markers (consumer content preserved) 1ms
     ✓ updates only bkit block when dest already has markers 1ms
     ✓ writes whole file when dest is missing 1ms
     ✓ dry-run records write without touching disk 1ms
     ✓ does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption) 1ms
   ✓ writeTier2 — retired Antigravity drivers (docs/migrations.md) (8)
     ✓ bkit-gateguard.cjs: an unedited 5.1.0 driver is replaced by the whole new file 4ms
     ✓ bkit-gateguard.cjs: dry-run reports the replacement without writing 2ms
     ✓ bkit-gateguard.cjs: an edited 5.1.0 driver is kept and gets a printed fix 3ms
     ✓ bkit-guardrails.cjs: an unedited 5.1.0 driver is replaced by the whole new file 8ms
     ✓ bkit-guardrails.cjs: dry-run reports the replacement without writing 2ms
     ✓ bkit-guardrails.cjs: an edited 5.1.0 driver is kept and gets a printed fix 4ms
     ✓ replaces unedited retired antigravity readguard and rules drivers 8ms
     ✓ warns on edited stale antigravity readguard and rules drivers 6ms
   ✓ writeTier2 — retired Claude Code guardrails driver (docs/migrations.md) (6)
     ✓ an unedited 6.1.1 driver is replaced by the whole new file, which emits the deny 6ms
     ✓ an edited driver without a permissionDecision emit is kept and gets a printed fix 4ms
     ✓ an edited driver that already emits permissionDecision is kept with no warning 3ms
     ✓ the Antigravity fix never fires for a Claude driver writing hookSpecificOutput 4ms
     ✓ no retired hash matches the driver of the template bkit ships today 1ms
     ✓ replaces an unedited v6.2.0 Claude guardrails driver and warns when an edited driver drops ask verdicts 13ms
   ❯ writeTier2 — retired OpenCode guardrails, gateguard and rules drivers (docs/migrations.md) (1)
     × replaces unedited 6.3.0 and pre-fix dev OpenCode guardrails, gateguard and rules drivers 7ms
   ✓ writeTier2 — retired Codex guardrails driver (docs/migrations.md) (3)
     ✓ an unedited 6.2.0 Codex driver is replaced by the whole new file, which denies a held command 7ms
     ✓ an edited Codex driver is kept and gets a printed fix 6ms
     ✓ an edited Codex driver that already handles hold is kept with no warning 5ms
   ✓ ensurePackageJsonScripts (9)
     ✓ returns missingPkg=true when package.json does not exist 0ms
     ✓ returns malformed=true when package.json is invalid JSON 0ms
     ✓ seeds scripts block when absent 1ms
     ✓ adds only missing scripts; preserves existing values verbatim 1ms
     ✓ is a no-op (no write) when all scripts already present 0ms
     ✓ dryRun=true records drift in WriteSet but does not write to disk 0ms
     ✓ preserves 4-space indent style of original package.json 1ms
     ✓ preserves trailing newline of original package.json 1ms
     ✓ is idempotent across two consecutive runs 1ms
   ✓ detectMarkerStyle (11)
     ✓ bare html marker → a
<!-- bkit:start -->
x
<!-- bkit:end -->
 0ms
     ✓ hash-prefixed html marker → # <!-- bkit:start -->
x
# <!-- bkit:end -->
 0ms
     ✓ slash-prefixed html marker → // <!-- bkit:start -->
x
// <!-- bkit:end -->
 0ms
     ✓ slash marker → // bkit:start
x
// bkit:end
 0ms
     ✓ marker quoted in prose → null 0ms
     ✓ hash marker with a trailing label → null 0ms
     ✓ indented hash marker → null 0ms
     ✓ marker embedded mid-line → null 0ms
     ✓ no markers → null 0ms
     ✓ empty content → null 0ms
     ✓ every detected style is one stripManagedBlock can strip 1ms
   ✓ stripManagedBlock — html-comment markers (7)
     ✓ removes the managed block and marker lines from content 0ms
     ✓ returns content unchanged when markers are absent 0ms
     ✓ returns content unchanged when markers are duplicated (safety guard) 0ms
     ✓ returns content unchanged when markers are inverted (safety guard) 1ms
     ✓ is idempotent — calling twice produces same result 0ms
     ✓ strips block when content only contains the managed block 0ms
     ✓ preserves consumer content above AND below the block 0ms
   ✓ stripManagedBlock — slash-comment markers (4)
     ✓ removes slash-comment managed block from JS/TS files 0ms
     ✓ returns content unchanged when slash markers are absent 0ms
     ✓ does not strip html-comment block when style is slash-comment 0ms
     ✓ does not strip slash-comment block when style is html-comment 0ms
   ✓ stripManagedBlock — whitespace handling (BAR-138 lesson) (2)
     ✓ does not use greedy whitespace regex — only removes the managed block region 0ms
     ✓ handles marker with no blank lines around it 0ms
   ✓ deepMergeJson (8)
     ✓ (1) primitives: override wins over base 0ms
     ✓ (2) arrays: override replaces base entirely (no concat) 0ms
     ✓ (3) objects: merge recursively; override keys win; base keys retained 0ms
     ✓ (4) array inside object: override array replaces base array (not concat) 0ms
     ✓ (5) claude settings.json case: consumer Stop hook survives bkit SessionStart update 0ms
     ✓ (6) null base with object override: override wins wholesale 0ms
     ✓ (7) template (override) key order wins for order-significant maps (#255 P2-10) 0ms
     ✓ (8) template keys first (template order), consumer-only keys appended 0ms
   ✓ deepContains (8)
     ✓ (1) ok=true when consumer is a superset of template (objects nested 4 levels) 0ms
     ✓ (2) ok=false with missing paths when a template key is absent from consumer 0ms
     ✓ (3) ok=false with mismatched paths when a leaf primitive differs 0ms
     ✓ (4) array-of-primitives uses subset semantics 0ms
     ✓ (5) array-of-objects uses order-insensitive deep-equal element-wise containment 0ms
     ✓ (6) array-of-objects asymmetric size: template 1 element, consumer 2 elements → ok=true 0ms
     ✓ (7) mixed-array (primitives + objects) uses element-wise per-type semantics; missing reports element index path 0ms
     ✓ (8) null-input boundary cases: (null,null)→ok; (null,obj)→ok; (obj,null)→missing 0ms
   ✓ writeTier2JsonContained (7)
     ✓ writes template as-is when destination is missing 1ms
     ✓ deep-merges and idempotents on re-run with identical state 1ms
     ✓ schema-flip: type-mismatched same-path values → template wins on deep-merge 1ms
     ✓ malformed destination → throws with actionable error message (does NOT overwrite) 1ms
     ✓ dry-run: records write in WriteSet without touching disk 0ms
     ✓ prunes leftover PreToolUse bkit-rules.cjs in writeTier2JsonContained even when template is already contained 2ms
     ✓ does not let hooks.__proto__ wipe security hooks in writeTier2JsonContained 1ms
   ✓ retired settings entries — find and prune › upgrade prunes the v6.2.0 Claude ask entries 1ms
   ✓ retired settings entries — find and prune › upgrade prunes the over-broad Claude root rows and keeps the bare root rows 2ms
   ✓ retired settings list holds the 12 earlier entries plus every v6.2.0 shipped ask and over-broad root row 1ms
   ✓ retired settings entries — find and prune (11)
     ✓ shipped list holds mcp__claude_ai_Linear__* for .claude/settings.json permissions.allow 0ms
     ✓ removes the retired force-with-lease allow row and keeps the person's entries 0ms
     ✓ removes a retired entry and keeps the person's entries beside it 0ms
     ✓ returns a document without the retired entry unchanged and a second prune changes nothing 1ms
     ✓ reports an edited variant as edited and never removes it 0ms
     ✓ does not report an entry the template ships as edited 0ms
     ✓ matches the file by repo-relative path whether the destination is relative or absolute 0ms
     ✓ does not remove a deny rule named by an injected retired list 0ms
     ✓ removes every Linear connector tool grant bkit shipped in v0.4.0-v2.2.3 and reports none as edited 0ms
     ✓ reports a look-alike that starts like two retired entries once, naming the closer one 0ms
     ✓ prunes a retired entry in any host file the list names 0ms
   ✓ writeTier2JsonContained — retired settings entries (16)
     ✓ drops a retired entry even when the template is otherwise contained 1ms
     ✓ dry run records the same write and leaves the file untouched 1ms
     ✓ a second run after pruning writes nothing 1ms
     ✓ keeps an edited variant and warns with the file and the entry 1ms
     ✓ warns that a look-alike starts like the retired entry and is kept, without calling it an edited copy 1ms
     ✓ with an advisory list (dry run true), a look-alike adds no advisory and prints nothing 1ms
     ✓ with an advisory list (dry run false), a look-alike adds no advisory and prints nothing 1ms
     ✓ a contained template with a retired entry writes the pruned document in the file's own order 1ms
     ✓ a real run with an advisory list prints that it removed the entry and adds no upgrade advisory 1ms
     ✓ a dry run with an advisory list reports the retired entry as an advisory to run bkit upgrade 5ms
     ✓ a real run without an advisory list names each entry it removed 1ms
     ✓ a real run prints the advice to keep a removed grant once per file, naming the personal and the team route 4ms
     ✓ a dry run words the advice as a grant bkit would remove 1ms
     ✓ a removed grant that a derived wildcard covers is named as covered, with no route to keep it (dry run false) 1ms
     ✓ a removed grant that a derived wildcard covers is named as covered, with no route to keep it (dry run true) 1ms
     ✓ a retired value held twice is named once, in the printed lines and in the advisory 1ms
   ✓ retired settings list — shipped settings (1)
     ✓ no retired value is in the shipped .bkit/shared/.claude/settings.json at its path 2ms
   ✓ retired settings list — docs/migrations.md (1)
     ✓ every entry on the retired settings list has a docs/migrations.md row naming its source tags 4ms
   ✓ Phase 3 — install/write.ts doc-block no Tier 1/2/3 strings (1)
     ✓ install/write.ts contains no 'Tier 1', 'Tier 2', or 'Tier 3' strings (single-model semantics) 0ms
   ✓ cursor-v1-schema (1)
     ✓ parsed template has version===1, hooks.sessionStart/sessionStop arrays, no __bkit__, no flat-array hooks 1ms
   ✓ writeTier2 — markdown dest holding an older unmarked copy (2)
     ✓ skips instead of appending a second copy below the old one 1ms
     ✓ still appends to the consumer's own doc that only shares the title 1ms
   ✓ executable bit drift (4)
     ✓ writeTier2 dry run records a hook that lost its bit and leaves the mode alone 1ms
     ✓ writeTier2 restores the bit once, recorded once 1ms
     ✓ writeTier1 restores the bit on byte-identical content 1ms
     ✓ a non-executable source leaves the destination mode alone 1ms
   ✓ mergeManagedJson (6)
     ✓ merges managed lists while keeping consumer-added entries 1ms
     ✓ keeps a consumer hook placed inside a bkit hook group 0ms
     ✓ prunes bkit-rules.cjs from PreToolUse when template moves it to SessionStart 1ms
     ✓ does not promote dormant hooks.__proto__.PreToolUse or retain prototype event names in mergeManagedJson 1ms
     ✓ preserves consumer hooks whose filenames contain a hyphenated or suffixed bkit hook name 1ms
     ✓ keeps consumer security hooks whose names embed a bkit hook filename when pruning moved hooks 1ms
   ✓ pruneRetiredSettingsEntries — retired shell permission rows (1)
     ✓ prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules 1ms
   ✓ writeTier2 — retired OpenCode guardrails driver (docs/migrations.md) (1)
     ✓ replaces an unedited v6.2.0 OpenCode guardrails driver and warns when an edited driver drops sessionID 13ms
   ✓ writeTier2 — retired Codex and OpenCode bkit-rules drivers (docs/migrations.md) (1)
     ✓ replaces unedited retired codex and opencode bkit-rules drivers and warns on edited stale drivers 5ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/install/write.test.ts > writeTier2 — retired OpenCode guardrails, gateguard and rules drivers (docs/migrations.md) > replaces unedited 6.3.0 and pre-fix dev OpenCode guardrails, gateguard and rules drivers
AssertionError: opencode-6.3.0 guardrails: expected [ Array(1) ] to include '92942053f5836e85f0232fd1bc6ed1a5c7963…'
 ❯ .bkit/core/engine/install/write.test.ts:772:60
    770|         const seeded = outsideBlock(fs.readFileSync(dst, "utf-8"));
    771|         const hash = createHash("sha256").update(seeded).digest("hex");
    772|         expect(RETIRED_DRIVER_HASHES[consumerPath], label).toContain(h…
       |                                                            ^
    773|
    774|         const ws = makeWriteSet();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 132 passed (133)
   Start at  08:33:58
   Duration  396ms (tests 74%, setup 10%, import 9%, transform 6%, worker 1%)

JUNIT report written to $TMPDIR/bkit-test-report-voQoXZ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
