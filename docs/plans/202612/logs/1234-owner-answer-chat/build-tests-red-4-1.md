Enforced: true
Red: 13
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/1234-owner-answer-chat-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 9 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity" | red | failure: cursor in managed: expected [ { …(3) }, { …(3) }, { …(3) }, …(1) ] to deeply equal [ { …(3) }, { …(3) }, { …(3) }, …(1) ] |
| 9 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the variable form of decisions apply --by=owner gets the same verdict on all five hosts" | red | failure: expected { mode: 'managed', …(3) } to deeply equal { mode: 'managed', …(3) } |
| 9 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md" | red | failure: expected 'not run' not to be 'not run' // Object.is equality |
| 10 | `.bkit/core/engine/install/shell-permissions.test.ts` "the owner-answer ask rows ask for the bkit program forms and leave a command that only quotes the owner-answer phrase alone" | red | failure: Bash(*decisions apply --by=owner): expected 'Bash(*decisions apply --by=owner)' to match /^Bash\((?!\*)[^)]*decisions apply (?:…/ |
| 10 | `.bkit/core/engine/install/shell-permissions.test.ts` "the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs" | red | failure: Bash(bkit decisions apply --by=owner): expected [ …(8) ] to include 'Bash(bkit decisions apply --by=owner)' |
| 10 | `.bkit/core/engine/install/shell-permissions.test.ts` "writes the decisions apply --by=owner ask row for every CLI form" | red | failure: Bash(bkit decisions apply --by=owner): expected [ …(8) ] to include 'Bash(bkit decisions apply --by=owner)' |
| 10 | `.bkit/core/engine/install/shell-permissions.test.ts` "generated host patterns match classifyShell on every host and fail on table drift" | red | failure: Bash(bkit decisions apply --by=owner): expected [ …(8) ] to include 'Bash(bkit decisions apply --by=owner)' |
| 10 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory" | red | failure: expected [ 'host-local-ask-cursor-cli-json' ] to not include 'host-local-ask-cursor-cli-json' |
| 10 | `.bkit/core/engine/checks/before/files.integration.test.ts` "detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json" | red | failure: expected [ …(8) ] to deeply equal ArrayContaining{…} |
| 11 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the owner-answer ask reason names an owner answer, not a production command" | red | failure: claude chat: expected 'bkit guardrails: this is a production…' not to match /production command/i |
| 12 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own" | red | failure: expected { host: 'claude', mode: 'chat', …(3) } to deeply equal { host: 'claude', mode: 'chat', …(3) } |
| 12 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "an owner answer chained with a production command in a direct chat is refused, not asked as production alone" | red | failure: expected { host: 'claude', mode: 'chat', …(3) } to deeply equal { host: 'claude', mode: 'chat', …(3) } |
| 13 | `.bkit/core/engine/install/shell-permissions.test.ts` "verifyShellPermissionParity reports an ask row that matches a command the guard leaves silent" | red | failure: expected 0 to be greater than 0 |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (65 tests | 4 failed) 291ms
   ✓ hold-once › an identical retry in the same session is allowed and marked retried 4ms
   ✓ hold-once › a different command or another session is refused again 2ms
   ✓ redactCommand › replaces tokens, KEY=value values and URL credentials 1ms
   ✓ hard tier › a --force-with-lease push is refused on every call 3ms
   ✓ hard tier › a --force-if-includes push is refused on every call 1ms
   ✓ hard tier › HUSKY=0, core.hooksPath, --no-verify and commit -n are refused 2ms
   ✓ hard tier › sudo and doas are refused 1ms
   ✓ hard tier › publish, gh repo delete, text ceiling update and manage end are refused 1ms
   ✓ hard tier › root deletes and root chmod are refused 1ms
   ✓ refuse-once tier › recoverable git commands are refused once 2ms
   ✓ refuse-once tier › global installs, global git config, shared-stack commands and broad kills are refused once 2ms
   ✓ allow tier › git stash list and show are allowed anywhere 5ms
   ✓ allow tier › a bkit [skip ci] commit is not refused 2ms
   ✓ chained and wrapped forms keep their tier 2ms
   ✓ a command past the analysis limit is a hard deny with split advice 14ms
   ✓ a command past the parse deadline is refused once 1ms
   ✓ fetch tier › curl to an off-allowlist host is refused once 4ms
   ✓ secret tier › sending a .env file off the machine is a hard deny 2ms
   ✓ secret tier › a shell read of a .env file is refused once 6ms
   ✓ secret tier › a command substitution inside a ${VAR:-...} default is still a secret read 3ms
   ✓ secret tier › a private-key content read is a hard deny on every host 1ms
   ✓ secret tier › an inline script or a grep pattern is not a file read; real reads still are 2ms
   ✓ secret tier › fixture commands that send .env values off the machine are hard denies 3ms
   ✓ secret tier › a secret-named variable sent to a host off the allowlist is a hard deny on every call and host 9ms
   ✓ secret tier › a secret-named variable sent to an allowlisted host keeps today's tier 4ms
   ✓ secret tier › a secret-named variable sent only to this machine is not a hard deny 2ms
   ✓ secret tier › a non-secret variable or an unexpanded secret name is only the fetch tier 2ms
   ✓ lost-work tier › plain git restore and git clean are refused once, a forced clean is denied 1ms
   ✓ lost-work tier › one call checks each checkout once, however many places a cd leaves 1ms
   ✓ production tier › default-branch pushes, v* tags, gh pr merge and gh release delete are production 1ms
   ✓ production tier › a bare push with an unresolved branch and --all, --mirror or --tags are production 1ms
   ✓ production tier › a push to a feature branch that tracks main is refused once 61ms
   ✓ production tier › an empty DEFAULT_BRANCH render reads as main 4ms
   ✓ production tier › no verdict is ask unless production, chat and a prompting host 37ms
   ✓ edit tiers › a shell redirect into a ledger file is a hard deny 2ms
   ✓ edit tiers › a numbered-descriptor redirect into a ledger file is a hard deny 1ms
   ✓ chained forms › a ledger or live-file write after a refused-once or production command is a hard deny 8ms
   ✓ production › matching, wildcard and tag-glob refspecs and --follow-tags are production 5ms
   ✓ production tier › gh release create is production 3ms
   ✓ edit tiers › a shell write to a live hook or permission file is a hard deny 9ms
   ✓ chained forms › a shell write into a live hook or permission file is a hard deny 3ms
   ✓ edit tiers › a ledger or live-file write from a subfolder resolves against the checkout's top folder 3ms
   ✓ edit tiers › rm, unlink, truncate, mv, cp, tee and dd of a ledger or live file are hard denies 13ms
   ✓ edit tiers › an in-place edit under an unreadable folder keeps the push and refuse-once verdicts 2ms
   ✓ edit tiers › the live-file pattern lists of gateguard-engine.js and guardrails-tiers.js are identical 0ms
   ✓ production tier › the fixture lists of gh writes and reads keep their tiers 1ms
   ✓ scratch › isScratchPath is true for a path under the repo-root tmp/, from the root and from a subfolder 1ms
   ✓ scratch › isScratchPath is true for a path outside the repository 1ms
   ✓ scratch › isScratchPath is false for src/tmp/, a root file named tmp-notes.md, and any path with no repository above the working directory 1ms
   ✓ scratch › isScratchPath compares real paths, so a symlinked spelling of the repository is not outside it 1ms
   ✓ scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout 2ms
   ✓ scratch › a shell write naming a repo file and a tmp/ file lists only the repo file 1ms
   ✓ scratch › a computed target beside a tmp/ target keeps the edit verdict with the unresolved-target reason and no tmp/ target 1ms
   ✓ scratch › a shell write from a linked worktree into the main checkout keeps the edit verdict 3ms
   ✓ scratch › isScratchPath from a linked worktree is false for a main-checkout file and for the main checkout's tmp/ 2ms
   ✓ scratch › a shell write from a scratch repository under tmp/ into the enclosing repository keeps the edit verdict 2ms
   ✓ scratch › isScratchPath from a scratch repository under tmp/ is false for a file of the enclosing repository 2ms
   ✓ scratch › isScratchPath is false for a path outside the repository that is not in a system temp folder 1ms
   ✓ scratch › a shell write outside the repository and outside the system temp folders keeps the edit verdict 4ms
   ✓ scratch › a shell move from tmp/ into an existing repo folder keeps the edit verdict and names the moved file 2ms
   ✓ shell-lex reads $'...' as one quoted word and does not decode its escapes 1ms
   × decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity 12ms
   × "$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner 13ms
   × an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own 1ms
   × an owner answer chained with a production command in a direct chat is refused, not asked as production alone 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity
AssertionError: cursor in managed: expected [ { …(3) }, { …(3) }, { …(3) }, …(1) ] to deeply equal [ { …(3) }, { …(3) }, { …(3) }, …(1) ]

- Expected
+ Received

  [
    {
      "command": "bkit decisions apply --by=owner",
-     "table": "hard",
-     "tier": "deny",
+     "table": undefined,
+     "tier": "ask",
    },
    {
      "command": "bkit decisions apply --file=d.md --by owner --answer=Q1=A",
-     "table": "hard",
-     "tier": "deny",
+     "table": undefined,
+     "tier": "ask",
    },
    {
      "command": "node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-     "table": "hard",
-     "tier": "deny",
+     "table": undefined,
+     "tier": "ask",
    },
    {
      "command": "node dist/cli.js decisions apply --by=owner --file=d.md --answer=Q1=A",
-     "table": "hard",
-     "tier": "deny",
+     "table": undefined,
+     "tier": "ask",
    },
  ]

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1426:84
    1424|     for (const mode of ["chat", "workflow", "managed"] as GuardMode[])…
    1425|       const expected = expectedOwnerApply(host, mode, hostRule);
    1426|       expect(productionTiers(OWNER_APPLY_FORMS, host, mode), `${host} …
       |                                                                                    ^
    1427|         OWNER_APPLY_FORMS.map((command) => ({ command, ...expected })),
    1428|       );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > "$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner
AssertionError: expected { host: 'cursor', …(4) } to deeply equal { host: 'cursor', …(4) }

- Expected
+ Received

  {
    "command": "\"$B\" decisions apply --by=owner",
    "host": "cursor",
    "mode": "managed",
-   "table": "hard",
-   "tier": "deny",
+   "table": undefined,
+   "tier": "ask",
  }

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1468:88
    1466|       const [want] = productionTiers([OWNER_APPLY_LITERAL], host, mode…
    1467|       for (const row of productionTiers(OWNER_APPLY_VARIABLE_FORMS, ho…
    1468|         expect({ host, mode, command: row.command, tier: row.tier, tab…
       |                                                                                        ^
    1469|           host,
    1470|           mode,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own
AssertionError: expected { host: 'claude', mode: 'chat', …(3) } to deeply equal { host: 'claude', mode: 'chat', …(3) }

- Expected
+ Received

  {
    "command": "bkit decisions apply --by=owner --file=d.md --answer=Q1=A && cat .env",
    "host": "claude",
    "mode": "chat",
-   "table": "hard",
-   "tier": "deny",
+   "table": undefined,
+   "tier": "ask",
  }

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1535:87
    1533|         for (const command of chainedWithOwnerAnswer(partner)) {
    1534|           const verdict = classifyShell(command, host, guardedCtx(tmp,…
    1535|           expect({ host, mode, command, tier: verdict?.tier, table: ve…
       |                                                                                       ^
    1536|             host,
    1537|             mode,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > an owner answer chained with a production command in a direct chat is refused, not asked as production alone
AssertionError: expected { host: 'claude', mode: 'chat', …(3) } to deeply equal { host: 'claude', mode: 'chat', …(3) }

- Expected
+ Received

  {
    "command": "bkit decisions apply --by=owner --file=d.md --answer=Q1=A && git push origin main",
    "host": "claude",
    "mode": "chat",
-   "table": "hard",
-   "tier": "deny",
+   "table": undefined,
+   "tier": "ask",
  }

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1571:87
    1569|         for (const command of chainedWithOwnerAnswer(partner)) {
    1570|           const verdict = classifyShell(command, host, guardedCtx(tmp,…
    1571|           expect({ host, mode, command, tier: verdict?.tier, table: ve…
       |                                                                                       ^
    1572|             host,
    1573|             mode,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 61 passed (65)
   Start at  15:07:11
   Duration  435ms (tests 83%, transform 9%, setup 6%, import 1%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-8882VW/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat

stdout | .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
[test] core: .bkit/allowlist.json

 ❯ .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts (110 tests | 3 failed) 122915ms
   ✓ guardrails advice parity — Codex, Cursor and Antigravity (2)
     ✓ the advice composer gives one text for deny, ask, secret, fetch and edit 683ms
     ✓ a long fetch command is shortened in the advice and stays inside the budget 122ms
   ✓ guardrails deny tier — Claude Code and OpenCode (13)
     ✓ the installed Claude hook refuses an env-wrapped force push with a deny JSON and exit 0 39ms
     ✓ the installed Claude hook allows a quoted force push sentence 35ms
     ✓ the installed OpenCode plugin throws for an env-wrapped force push 51ms
     ✓ the installed OpenCode plugin lets a safe command through 32ms
     ✓ the installed OpenCode plugin lets a command through when it errors 1ms
     ✓ the installed Claude hook hard-denies env-wrapped git reset --hard and refuses cat .env once 118ms
     ✓ refuse once — OpenCode refuses through the shared store, then runs the identical retry 144ms
     ✓ holds an OpenCode shell edit once with its authoring checklist 110ms
     ✓ acknowledges the checklist an OpenCode fetch-plus-edit hold showed 45ms
     ✓ keeps the OpenCode fetch hold when package.json does not parse 91ms
     ✓ keeps the OpenCode fetch hold when package.json cannot be parsed 46ms
     ✓ the installed OpenCode plugin denies private-key content reads on every call instead of allowing retry 15ms
     ✓ the rendered OpenCode guardrails plugin carries GateGuard checklists and the shell-write guard and checks webfetch against the allowlist 0ms
   ✓ refuse once — Claude Code refuses, then runs the identical retry 129ms
   ✓ refuse once — Codex refuses through adviseOnceDelivery, then runs the identical retry 122ms
   ✓ refuse once — Cursor refuses, then runs the identical retry 125ms
   ✓ refuse once — Antigravity refuses, then runs the identical retry 122ms
   ✓ refuse once — Claude Code refuses a subagent's first call after another agent of the same session used the hold 304ms
   ✓ guardrails verdict parity — all five hosts (2)
     ✓ all five installed hooks give one verdict for the same command table 9387ms
     ✓ env-wrapped git --attr-source force-push stays denied on all five hooks 170ms
   ✓ private-key shell reads — Codex and OpenCode deny a content read, other hosts ask (31)
     ✓ private-key shell reads are a hard deny on all five hosts 6570ms
     ✓ `curl --cacert certs/ca.pem https://example.com` uses, writes or only names a key file 184ms
     ✓ `openssl x509 -in cert.pem -noout -text` uses, writes or only names a key file 175ms
     ✓ `ssh -i ~/.ssh/id_rsa host uptime` uses, writes or only names a key file 177ms
     ✓ `scp -i ~/.ssh/id_ed25519 a host:b` uses, writes or only names a key file 182ms
     ✓ `git rm --cached id_rsa` uses, writes or only names a key file 179ms
     ✓ `git commit -m "id_rsa"` uses, writes or only names a key file 175ms
     ✓ `openssl genrsa -out key.pem 2048` uses, writes or only names a key file 181ms
     ✓ `openssl req -newkey rsa:2048 -keyout key.pem -out req.pem` uses, writes or only names a key file 179ms
     ✓ `ssh-keygen -t rsa -f ./id_rsa -N ""` uses, writes or only names a key file 183ms
     ✓ `cat ~/.ssh/id_rsa.pub` uses, writes or only names a key file 171ms
     ✓ `ls -l ~/.ssh/id_rsa` uses, writes or only names a key file 162ms
     ✓ `git add key.pem` uses, writes or only names a key file 171ms
     ✓ `scp a.txt host:b` uses, writes or only names a key file 165ms
     ✓ `scp host:key.pem ./key.pem` uses, writes or only names a key file 170ms
     ✓ `grep -A 2 server.key nginx.conf` uses, writes or only names a key file 166ms
     ✓ `grep -m 1 "ssl.key" nginx.conf` uses, writes or only names a key file 167ms
     ✓ `jq .key data.json` uses, writes or only names a key file 167ms
     ✓ `jq -e '.data.key' data.json` uses, writes or only names a key file 163ms
     ✓ `yq .tls.key values.yaml` uses, writes or only names a key file 166ms
     ✓ `jq .name server.key` uses, writes or only names a key file 173ms
     ✓ `rg -l "BEGIN" --glob '*.key'` uses, writes or only names a key file 172ms
     ✓ `sed -i 's/a/b/' app.key` uses, writes or only names a key file 176ms
     ✓ `openssl rsa -in key.pem -pubout` uses, writes or only names a key file 176ms
     ✓ `openssl pkey -in key.pem -pubout` uses, writes or only names a key file 175ms
     ✓ `openssl pkcs12 -in c.p12 -nokeys` uses, writes or only names a key file 171ms
     ✓ `openssl rsa -in key.pem -check -noout` uses, writes or only names a key file 171ms
     ✓ `cat ~/.ssh/*.pub` uses, writes or only names a key file 172ms
     ✓ `cat ~/.ssh/config` uses, writes or only names a key file 175ms
     ✓ `cat ~/.ssh/known_hosts` uses, writes or only names a key file 169ms
     ✓ `ls ~/.ssh/*` uses, writes or only names a key file 160ms
   ✓ guardrails ask tier on Codex — held once, then the identical retry passes (6)
     ✓ the ask advice names the rules section and no PROHIBITED list on Codex, Cursor and Antigravity 373ms
     ✓ the Codex hook holds an ask-tier command once with the advice and lets the identical retry pass 201ms
     ✓ after a retry passes, a different ask-tier command is held again on Codex 175ms
     ✓ the Codex hook still denies a force push on every call 211ms
     ✓ the Codex hook refuses an .env read once 109ms
     ✓ holding an ask-tier command in one cwd does not let the first call in another cwd pass on Codex 131ms
   ✓ classifyShell — the host is an argument, not the hook's file name (6)
     ✓ `cat ~/.ssh/id_ed25519` is deny for codex, cursor and antigravity 1ms
     ✓ `cat ~/.ssh/id_ecdsa` is deny for codex, cursor and antigravity 0ms
     ✓ `cat keys/server.key` is deny for codex, cursor and antigravity 0ms
     ✓ `curl --cacert certs/ca.pem https://example.com` is refused once on every host, never deny 1ms
     ✓ `openssl x509 -in cert.pem -noout -text` is refused once on every host, never deny 0ms
     ✓ `ssh -i ~/.ssh/id_rsa host uptime` is refused once on every host, never deny 0ms
   ✓ bkit tests jump is refused once on every host 168ms
   ✓ read tier — Claude Code refuses a .env Read once, then allows the retry 190ms
   ✓ read tier — Cursor and Antigravity refuse a .env read once 232ms
   ✓ read tier — OpenCode refuses a .env read and an off-allowlist webfetch once 61ms
   ✓ guardrails argv-array commands — Claude Code, Codex and Antigravity (1)
     ✓ a shell argv array is judged on its script, and other arrays word by word 676ms
   ✓ guardrails wrapper basename and dynamic subshell parity — all five hosts (3)
     ✓ path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers 1596ms
     ✓ double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers 1060ms
     ✓ a force push inside a ${X:-$(...)} default is refused on every host 174ms
   ✓ guardrails round-2 wrapper, expansion, glob, and quoting parity — all five hosts (6)
     ✓ short wrapper forms, env -S with a separate script word and bare env - enforce deny, ask, and private-key tiers across all five hosts 721ms
     ✓ malformed glob operands like [z-a] do not crash guardrails into fail-open bypasses 547ms
     ✓ ANSI-C quoted commands and operands like bash -c $'...' do not bypass deny, ask, or secret tiers 1846ms
     ✓ package publish with leading pnpm, npm, or bun directory or filter flags is a hard deny across all five hosts 817ms
     ✓ the $$ special parameter before a quote does not open an ANSI-C quote that hides later commands 1200ms
     ✓ a command the lexer cannot fully analyse is a hard deny on every host 1605ms
   ✓ production — Claude Code asks only in a direct chat 524ms
   ✓ production — Cursor asks only in a direct chat 535ms
   ✓ production — Codex, OpenCode and Antigravity deny with the advice to use a host that can prompt 383ms
   × the variable form of decisions apply --by=owner gets the same verdict on all five hosts 1277ms
   × the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md 1ms
   × the owner-answer ask reason names an owner answer, not a production command 47ms
   ✓ guardrails tier matrix — all five hosts (25)
     ✓ hard.json gives its expected verdict on claude in every location, state and context 2428ms
     ✓ hard.json gives its expected verdict on codex in every location, state and context 2539ms
     ✓ hard.json gives its expected verdict on cursor in every location, state and context 2525ms
     ✓ hard.json gives its expected verdict on antigravity in every location, state and context 2804ms
     ✓ hard.json gives its expected verdict on opencode in every location, state and context 4504ms
     ✓ lost-work.json gives its expected verdict on claude in every location, state and context 1740ms
     ✓ lost-work.json gives its expected verdict on codex in every location, state and context 1744ms
     ✓ lost-work.json gives its expected verdict on cursor in every location, state and context 1826ms
     ✓ lost-work.json gives its expected verdict on antigravity in every location, state and context 2179ms
     ✓ lost-work.json gives its expected verdict on opencode in every location, state and context 4646ms
     ✓ production.json gives its expected verdict on claude in every location, state and context 2059ms
     ✓ production.json gives its expected verdict on codex in every location, state and context 1927ms
     ✓ production.json gives its expected verdict on cursor in every location, state and context 2044ms
     ✓ production.json gives its expected verdict on antigravity in every location, state and context 2100ms
     ✓ production.json gives its expected verdict on opencode in every location, state and context 3677ms
     ✓ refuse-once.json gives its expected verdict on claude in every location, state and context 4489ms
     ✓ refuse-once.json gives its expected verdict on codex in every location, state and context 3762ms
     ✓ refuse-once.json gives its expected verdict on cursor in every location, state and context 3788ms
     ✓ refuse-once.json gives its expected verdict on antigravity in every location, state and context 3793ms
     ✓ refuse-once.json gives its expected verdict on opencode in every location, state and context 6379ms
     ✓ secret.json gives its expected verdict on claude in every location, state and context 3629ms
     ✓ secret.json gives its expected verdict on codex in every location, state and context 3520ms
     ✓ secret.json gives its expected verdict on cursor in every location, state and context 3791ms
     ✓ secret.json gives its expected verdict on antigravity in every location, state and context 3533ms
     ✓ secret.json gives its expected verdict on opencode in every location, state and context 8902ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts > the variable form of decisions apply --by=owner gets the same verdict on all five hosts
AssertionError: expected { mode: 'managed', …(3) } to deeply equal { mode: 'managed', …(3) }

- Expected
+ Received

  {
    "command": "\"$B\" decisions apply --by=owner",
-   "decision": "deny",
+   "decision": "ask",
    "host": "cursor",
    "mode": "managed",
  }

 ❯ .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:2021:63
    2019|         for (const command of OWNER_APPLY_VARIABLE) {
    2020|           const variable = await ownerApplyDecision(host, repo, comman…
    2021|           expect({ mode, host, command, decision: variable }).toEqual({
       |                                                               ^
    2022|             mode,
    2023|             host,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts > the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md
AssertionError: expected 'not run' not to be 'not run' // Object.is equality
 ❯ .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:2059:39
    2057|     expect(record.claude?.verdict).toBe("ask");
    2058|     // Cursor ran no bkit hook and no prompt in the #1282 field tests,…
    2059|     expect(record.cursor?.result).not.toBe("not run");
       |                                       ^
    2060|     expect(record.cursor?.verdict).toBe("refuse");
    2061|     expect(record.antigravity?.verdict).toBe("refuse");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts > the owner-answer ask reason names an owner answer, not a production command
AssertionError: claude chat: expected 'bkit guardrails: this is a production…' not to match /production command/i

- Expected:
/production command/i

+ Received:
"bkit guardrails: this is a production command (bkit decisions apply --by=owner). The rule is in .agents/rules.md § Git, CI & Merges.
Command: bkit decisions apply --by=owner"

 ❯ .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:2115:45
    2113|       for (const text of texts) {
    2114|         expect(typeof text, `${host} ${mode} reason`).toBe("string");
    2115|         expect(text, `${host} ${mode}`).not.toMatch(/production comman…
       |                                             ^
    2116|         expect(text, `${host} ${mode}`).not.toContain("Git, CI & Merge…
    2117|         expect(text, `${host} ${mode}`).toMatch(/as the owner/i);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 107 passed (110)
   Start at  15:07:12
   Duration  123.09s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-kXkDRB/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/install/shell-permissions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/install/shell-permissions.test.ts

```

## Runner output — `.bkit/core/engine/install/shell-permissions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/install/shell-permissions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat

 ❯ .bkit/core/engine/install/shell-permissions.test.ts (27 tests | 5 failed) 1074ms
   ❯ shell-permissions (6)
     ✓ shared settings templates contain no hand-written destructive or ask shell globs 3ms
     × shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 35ms
     ✓ shell-permissions › generated Claude and OpenCode rows deny git stash drop and git stash clear, with and without global git options 55ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 202ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 336ms
     ✓ shell-permissions › the four host surfaces agree with classifyShell on every canonical command, with each host's gaps declared 63ms
   ✓ codex rules (4)
     ✓ codex rules › buildCodexRules writes one forbidden prefix_rule per rendered deny row and a prompt rule per --by=owner spelling, each with match and not_match examples 4ms
     ✓ codex rules › every forbidden match example is denied by classifyShell, every prompt match example is the owner-answer ask, and every not_match example is not 7ms
     ✓ shell-permissions › codex rules forbid a force cluster that starts with -f, as the hook and the Claude rules do 3ms
     ✓ shell-permissions › codex rules forbid git commit -n clustered with a following short flag 4ms
   ✓ cursor deny (4)
     ✓ cursor deny › every entry denies its own sample under Cursor's matcher, where * is any text and a backslash is literal 5ms
     ✓ cursor deny › the entries leave a commit whose quoted message ends in -n or --no-verify alone 4ms
     ✓ cursor deny › every entry denies its own sample, and classifyShell denies that sample too 8ms
     ✓ cursor deny › the entries leave rm -rf /tmp/x, git push origin HEAD and git stash list alone 2ms
   ✓ shell-permissions — short-flag force push ordering (1)
     ✓ generated OpenCode permission.bash denies git push -fu combined with --force-with-lease 47ms
   ✓ shell-permissions — delimited home-root globs (3)
     ✓ shell-permissions — delimited home-root globs › generated Claude and OpenCode rows allow rm -rf and chmod -R 777 below the root or home folder 44ms
     ✓ shell-permissions — delimited home-root globs › generated Claude and OpenCode rows deny rm -rf on the root followed by another operand 45ms
     ✓ shell-permissions — delimited home-root globs › generated Claude and OpenCode rows still deny the bare root and home forms 44ms
   ✓ shell-permissions › the shipped Claude settings carry no ask rule 1ms
   ✓ shell-permissions › the shipped OpenCode config carries no ask entry 0ms
   ✓ shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool 2ms
   × the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs 2ms
   × writes the decisions apply --by=owner ask row for every CLI form 1ms
   ✓ writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner 3ms
   × the owner-answer ask rows ask for the bkit program forms and leave a command that only quotes the owner-answer phrase alone 2ms
   × verifyShellPermissionParity reports an ask row that matches a command the guard leaves silent 91ms
   ✓ shell-permissions — OpenCode --by=owner ask globs against deny globs (1)
     ✓ the rendered OpenCode config denies sudo bkit decisions apply --by=owner 60ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/install/shell-permissions.test.ts > shell-permissions > shell-permissions › generated host patterns match classifyShell on every host and fail on table drift
AssertionError: Bash(bkit decisions apply --by=owner): expected [ …(8) ] to include 'Bash(bkit decisions apply --by=owner)'
 ❯ .bkit/core/engine/install/shell-permissions.test.ts:275:65
    273|     expect(claude.deny.length).toBeGreaterThan(0);
    274|     const ownRows = rowsOf(claude.ask);
    275|     for (const row of BARE_OWNER_ASK_ROWS) expect(ownRows, row).toCont…
       |                                                                 ^
    276|     for (const row of ownRows) expect(row, `own ask row ${row}`).toMat…
    277|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  .bkit/core/engine/install/shell-permissions.test.ts > the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs
AssertionError: Bash(bkit decisions apply --by=owner): expected [ …(8) ] to include 'Bash(bkit decisions apply --by=owner)'
 ❯ .bkit/core/engine/install/shell-permissions.test.ts:900:62
    898|     expect(rows.length).toBeGreaterThan(0);
    899|     expect(new Set(rows).size).toBe(rows.length);
    900|     for (const row of BARE_OWNER_ASK_ROWS) expect(rows, row).toContain…
       |                                                              ^
    901|     for (const row of rows) expect(row, `own ask row ${row}`).toMatch(…
    902|   }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  .bkit/core/engine/install/shell-permissions.test.ts > writes the decisions apply --by=owner ask row for every CLI form
AssertionError: Bash(bkit decisions apply --by=owner): expected [ …(8) ] to include 'Bash(bkit decisions apply --by=owner)'
 ❯ .bkit/core/engine/install/shell-permissions.test.ts:937:63
    935|   const claude = perms.buildClaudeShellPermissions();
    936|   const ownRows = rowsOf(claude.ask);
    937|   for (const row of BARE_OWNER_ASK_ROWS) expect(ownRows, row).toContai…
       |                                                               ^
    938|   for (const row of ownRows) expect(row, `own ask row ${row}`).toMatch…
    939|   // the rows the generator owns are anchored: a path, `cli.js` or bar…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  .bkit/core/engine/install/shell-permissions.test.ts > the owner-answer ask rows ask for the bkit program forms and leave a command that only quotes the owner-answer phrase alone
AssertionError: Bash(*decisions apply --by=owner): expected 'Bash(*decisions apply --by=owner)' to match /^Bash\((?!\*)[^)]*decisions apply (?:…/

- Expected:
/^Bash\((?!\*)[^)]*decisions apply (?:\* )?--by[= ]owner(?: \*)?\)$/

+ Received:
"Bash(*decisions apply --by=owner)"

 ❯ .bkit/core/engine/install/shell-permissions.test.ts:1025:58
    1023|   };
    1024|   // no row or glob starts with a bare `*`
    1025|   for (const row of rowsOf(claude.ask)) expect(row, row).toMatch(ANCHO…
       |                                                          ^
    1026|   const askGlobs = Object.entries(opencodeBash)
    1027|     .filter(([, effect]) => effect === "ask")

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  .bkit/core/engine/install/shell-permissions.test.ts > verifyShellPermissionParity reports an ask row that matches a command the guard leaves silent
AssertionError: expected 0 to be greater than 0
 ❯ .bkit/core/engine/install/shell-permissions.test.ts:1062:27
    1060|     },
    1061|   });
    1062|   expect(findings.length).toBeGreaterThan(0);
       |                           ^
    1063|   expect(findings.join("\n")).toMatch(/claude/);
    1064|   expect(findings.join("\n")).toMatch(/opencode/);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  1 failed (1)
      Tests  5 failed | 22 passed (27)
   Start at  15:09:21
   Duration  1.30s (tests 92%, transform 4%, setup 3%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-5gwULp/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/checks/after/host-permissions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/after/host-permissions.test.ts

```

## Runner output — `.bkit/core/engine/checks/after/host-permissions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/after/host-permissions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat

 ❯ .bkit/core/engine/checks/after/host-permissions.test.ts (19 tests | 1 failed) 39ms
   ✓ host-permissions (16)
     ✓ detectHostPermissionAsks › reports local ask rules per host 4ms
     ✓ detectHostPermissionAsks › lists a local ask row and leaves it to the repo 2ms
     ✓ detectHostPermissionAsks › lists Codex prompt rules from every rules file, multi-line and single-quoted 2ms
     ✓ detectUserHostSettings › reports user-level ask rules 2ms
     ✓ detectUserHostSettings › reports alignment-breaking user settings with the fix 1ms
     ✓ detectUserHostSettings › user-level findings are advisories, never blockers 2ms
     ✓ detectUserHostSettings › never writes a user-level file 2ms
     ✓ advises when Codex config sets sandbox_mode = "workspace-write" without a .git-writable permission profile 1ms
     ✓ advises when Codex config sets both sandbox_mode and default_permissions 1ms
     ✓ emits no sandbox advisory when Codex config uses default_permissions with ".git" = "write" and no sandbox_mode 1ms
     ✓ emits no sandbox advisory when Codex config sets sandbox_mode = "danger-full-access" 1ms
     ✓ advisory for Codex workspace-write keeps .git/config writable and notes the .git/config caveat 1ms
     ✓ advisory for Codex sandbox keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in 2ms
     ✓ advisory for Codex sandbox names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in 2ms
     ✓ advisory for Codex sandbox states the guardrail limit on .git/config without claiming bkit guardrails protect it 2ms
     ✓ advisory for Codex sandbox names ~/.codex/bkit.config.toml for --profile bkit opt-in 2ms
   ❯ host-permissions — bkit's own --by=owner rows (3)
     ✓ bkit's own --by=owner prompt rules in .codex/rules/bkit.rules raise no host-local-ask advisory 2ms
     ✓ another prompt rule beside bkit's own --by=owner rows is still reported, and only it is counted 3ms
     × bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory 5ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/after/host-permissions.test.ts > host-permissions — bkit's own --by=owner rows > bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory
AssertionError: expected [ 'host-local-ask-cursor-cli-json' ] to not include 'host-local-ask-cursor-cli-json'
 ❯ .bkit/core/engine/checks/after/host-permissions.test.ts:461:43
    459|     const findings = detectHostPermissionAsks(tmpDir);
    460|
    461|     expect(findings.map((f) => f.id)).not.toContain("host-local-ask-cu…
       |                                           ^
    462|     expect(findings).toEqual([]);
    463|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 18 passed (19)
   Start at  15:09:24
   Duration  297ms (transform 35%, setup 30%, tests 28%, import 4%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-wgoSyQ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/checks/before/files.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/before/files.integration.test.ts

```

## Runner output — `.bkit/core/engine/checks/before/files.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/before/files.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat

 ❯ .bkit/core/engine/checks/before/files.integration.test.ts (14 tests | 1 failed) 39ms
   ❯ detectTier2JsonDrift advisory (4)
     ✓ returns advisory when consumer is missing a template key 8ms
     ✓ returns null when consumer contains the full template scope 2ms
     ✓ detectTier2JsonDrift flags missing generated Bash deny and ask rules in .claude/settings.json 2ms
     × detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json 8ms
   ✓ tier2-json-drift advisory on managed JSON, never on a template (2)
     ✓ advisory surfaces when the consumer's opencode.json is missing template keys 2ms
     ✓ no advisory for a copy-and-own template (slop-scan.config.json) 1ms
   ✓ Task 23 — detectTier2TextDrift block logic (AGENTS.md) (8)
     ✓ no drift when the consumer file matches the rendered template 3ms
     ✓ no drift when content OUTSIDE the block changes (consumer owns it) 2ms
     ✓ no drift when the block carries a managed-version marker of another version 2ms
     ✓ flags DRIFT when a bkit-owned line in the block is edited 2ms
     ✓ no drift when a consumer adds a comment annotation inside the block 2ms
     ✓ still flags DRIFT when a consumer comments OUT a required line 2ms
     ✓ no drift when a consumer adds an EXTRA line inside the block (subset — extras OK) 1ms
     ✓ flags DRIFT when a consumer DROPS a required line from the block 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/before/files.integration.test.ts > detectTier2JsonDrift advisory > detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json
AssertionError: expected [ …(8) ] to deeply equal ArrayContaining{…}

- Expected
+ Received

- ArrayContaining [
-   "Bash(bkit decisions apply --by=owner)",
-   "Bash(bkit decisions apply * --by owner *)",
+ [
+   "Bash(*decisions apply --by=owner)",
+   "Bash(*decisions apply --by=owner *)",
+   "Bash(*decisions apply * --by=owner)",
+   "Bash(*decisions apply * --by=owner *)",
+   "Bash(*decisions apply --by owner)",
+   "Bash(*decisions apply --by owner *)",
+   "Bash(*decisions apply * --by owner)",
+   "Bash(*decisions apply * --by owner *)",
  ]

 ❯ .bkit/core/engine/checks/before/files.integration.test.ts:115:23
    113|       .filter((row): row is string => typeof row === "string");
    114|     const ownerRows = askRows.filter((row) => row.includes("decisions …
    115|     expect(ownerRows).toEqual(
       |                       ^
    116|       expect.arrayContaining([
    117|         "Bash(bkit decisions apply --by=owner)",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 13 passed (14)
   Start at  15:09:26
   Duration  325ms (setup 27%, transform 25%, tests 24%, import 23%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-GWAdUQ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
