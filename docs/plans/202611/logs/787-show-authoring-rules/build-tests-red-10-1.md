Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 10, attempt 1

Plan: `docs/plans/202611/787-show-authoring-rules-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 32 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "keeps the OpenCode fetch hold when package.json does not parse" | red | failure: v1: expected 'allow' to be 'deny' // Object.is equality |
| 33 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "keeps the OpenCode fetch hold when package.json cannot be parsed" | red | failure: v1: expected 'allow' to be 'deny' // Object.is equality |
| 33 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "keeps the fetch hold when package.json cannot be parsed" | red | failure: expected 'allow' to be 'deny' // Object.is equality |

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

 ❯ .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts (107 tests | 2 failed) 380504ms
   ✓ guardrails advice parity — Codex, Cursor and Antigravity (2)
     ✓ the advice composer gives one text for deny, ask, secret, fetch and edit 1653ms
     ✓ a long fetch command is shortened in the advice and stays inside the budget 289ms
   ❯ guardrails deny tier — Claude Code and OpenCode (13)
     ✓ the installed Claude hook refuses an env-wrapped force push with a deny JSON and exit 0 131ms
     ✓ the installed Claude hook allows a quoted force push sentence 88ms
     ✓ the installed OpenCode plugin throws for an env-wrapped force push 113ms
     ✓ the installed OpenCode plugin lets a safe command through 68ms
     ✓ the installed OpenCode plugin lets a command through when it errors 3ms
     ✓ the installed Claude hook hard-denies env-wrapped git reset --hard and refuses cat .env once 289ms
     ✓ refuse once — OpenCode refuses through the shared store, then runs the identical retry 324ms
     ✓ holds an OpenCode shell edit once with its authoring checklist 288ms
     ✓ acknowledges the checklist an OpenCode fetch-plus-edit hold showed 113ms
     × keeps the OpenCode fetch hold when package.json does not parse 211ms
     × keeps the OpenCode fetch hold when package.json cannot be parsed 104ms
     ✓ the installed OpenCode plugin denies private-key content reads on every call instead of allowing retry 36ms
     ✓ the rendered OpenCode guardrails plugin carries GateGuard checklists and the shell-write guard and checks webfetch against the allowlist 1ms
   ✓ refuse once — Claude Code refuses, then runs the identical retry 263ms
   ✓ refuse once — Codex refuses through adviseOnceDelivery, then runs the identical retry 306ms
   ✓ refuse once — Cursor refuses, then runs the identical retry 302ms
   ✓ refuse once — Antigravity refuses, then runs the identical retry 272ms
   ✓ refuse once — Claude Code refuses a subagent's first call after another agent of the same session used the hold 951ms
   ✓ guardrails verdict parity — all five hosts (2)
     ✓ all five installed hooks give one verdict for the same command table 24585ms
     ✓ env-wrapped git --attr-source force-push stays denied on all five hooks 388ms
   ✓ private-key shell reads — Codex and OpenCode deny a content read, other hosts ask (31)
     ✓ private-key shell reads are a hard deny on all five hosts 25480ms
     ✓ `curl --cacert certs/ca.pem https://example.com` uses, writes or only names a key file 402ms
     ✓ `openssl x509 -in cert.pem -noout -text` uses, writes or only names a key file 374ms
     ✓ `ssh -i ~/.ssh/id_rsa host uptime` uses, writes or only names a key file 414ms
     ✓ `scp -i ~/.ssh/id_ed25519 a host:b` uses, writes or only names a key file 416ms
     ✓ `git rm --cached id_rsa` uses, writes or only names a key file 397ms
     ✓ `git commit -m "id_rsa"` uses, writes or only names a key file 398ms
     ✓ `openssl genrsa -out key.pem 2048` uses, writes or only names a key file 422ms
     ✓ `openssl req -newkey rsa:2048 -keyout key.pem -out req.pem` uses, writes or only names a key file 373ms
     ✓ `ssh-keygen -t rsa -f ./id_rsa -N ""` uses, writes or only names a key file 376ms
     ✓ `cat ~/.ssh/id_rsa.pub` uses, writes or only names a key file 362ms
     ✓ `ls -l ~/.ssh/id_rsa` uses, writes or only names a key file 383ms
     ✓ `git add key.pem` uses, writes or only names a key file 401ms
     ✓ `scp a.txt host:b` uses, writes or only names a key file 416ms
     ✓ `scp host:key.pem ./key.pem` uses, writes or only names a key file 757ms
     ✓ `grep -A 2 server.key nginx.conf` uses, writes or only names a key file 802ms
     ✓ `grep -m 1 "ssl.key" nginx.conf` uses, writes or only names a key file 769ms
     ✓ `jq .key data.json` uses, writes or only names a key file 652ms
     ✓ `jq -e '.data.key' data.json` uses, writes or only names a key file 655ms
     ✓ `yq .tls.key values.yaml` uses, writes or only names a key file 852ms
     ✓ `jq .name server.key` uses, writes or only names a key file 776ms
     ✓ `rg -l "BEGIN" --glob '*.key'` uses, writes or only names a key file 857ms
     ✓ `sed -i 's/a/b/' app.key` uses, writes or only names a key file 792ms
     ✓ `openssl rsa -in key.pem -pubout` uses, writes or only names a key file 915ms
     ✓ `openssl pkey -in key.pem -pubout` uses, writes or only names a key file 767ms
     ✓ `openssl pkcs12 -in c.p12 -nokeys` uses, writes or only names a key file 648ms
     ✓ `openssl rsa -in key.pem -check -noout` uses, writes or only names a key file 852ms
     ✓ `cat ~/.ssh/*.pub` uses, writes or only names a key file 621ms
     ✓ `cat ~/.ssh/config` uses, writes or only names a key file 669ms
     ✓ `cat ~/.ssh/known_hosts` uses, writes or only names a key file 983ms
     ✓ `ls ~/.ssh/*` uses, writes or only names a key file 801ms
   ✓ guardrails ask tier on Codex — held once, then the identical retry passes (6)
     ✓ the ask advice names the rules section and no PROHIBITED list on Codex, Cursor and Antigravity 1327ms
     ✓ the Codex hook holds an ask-tier command once with the advice and lets the identical retry pass 470ms
     ✓ after a retry passes, a different ask-tier command is held again on Codex 416ms
     ✓ the Codex hook still denies a force push on every call 464ms
     ✓ the Codex hook refuses an .env read once 256ms
     ✓ holding an ask-tier command in one cwd does not let the first call in another cwd pass on Codex 329ms
   ✓ classifyShell — the host is an argument, not the hook's file name (6)
     ✓ `cat ~/.ssh/id_ed25519` is deny for codex, cursor and antigravity 3ms
     ✓ `cat ~/.ssh/id_ecdsa` is deny for codex, cursor and antigravity 0ms
     ✓ `cat keys/server.key` is deny for codex, cursor and antigravity 0ms
     ✓ `curl --cacert certs/ca.pem https://example.com` is refused once on every host, never deny 4ms
     ✓ `openssl x509 -in cert.pem -noout -text` is refused once on every host, never deny 1ms
     ✓ `ssh -i ~/.ssh/id_rsa host uptime` is refused once on every host, never deny 1ms
   ✓ bkit tests jump is refused once on every host 391ms
   ✓ read tier — Claude Code refuses a .env Read once, then allows the retry 522ms
   ✓ read tier — Cursor and Antigravity refuse a .env read once 495ms
   ✓ read tier — OpenCode refuses a .env read and an off-allowlist webfetch once 151ms
   ✓ guardrails argv-array commands — Claude Code, Codex and Antigravity (1)
     ✓ a shell argv array is judged on its script, and other arrays word by word 1480ms
   ✓ guardrails wrapper basename and dynamic subshell parity — all five hosts (3)
     ✓ path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers 3021ms
     ✓ double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers 4329ms
     ✓ a force push inside a ${X:-$(...)} default is refused on every host 738ms
   ✓ guardrails round-2 wrapper, expansion, glob, and quoting parity — all five hosts (6)
     ✓ short wrapper forms, env -S with a separate script word and bare env - enforce deny, ask, and private-key tiers across all five hosts 3187ms
     ✓ malformed glob operands like [z-a] do not crash guardrails into fail-open bypasses 2703ms
     ✓ ANSI-C quoted commands and operands like bash -c $'...' do not bypass deny, ask, or secret tiers 6466ms
     ✓ package publish with leading pnpm, npm, or bun directory or filter flags is a hard deny across all five hosts 1780ms
     ✓ the $$ special parameter before a quote does not open an ANSI-C quote that hides later commands 2808ms
     ✓ a command the lexer cannot fully analyse is a hard deny on every host 8046ms
   ✓ production — Claude Code asks only in a direct chat 2211ms
   ✓ production — Cursor asks only in a direct chat 2313ms
   ✓ production — Codex, OpenCode and Antigravity deny with the advice to use a host that can prompt 2002ms
   ✓ guardrails tier matrix — all five hosts (25)
     ✓ hard.json gives its expected verdict on claude in every location, state and context 10781ms
     ✓ hard.json gives its expected verdict on codex in every location, state and context 7907ms
     ✓ hard.json gives its expected verdict on cursor in every location, state and context 8129ms
     ✓ hard.json gives its expected verdict on antigravity in every location, state and context 6442ms
     ✓ hard.json gives its expected verdict on opencode in every location, state and context 9292ms
     ✓ lost-work.json gives its expected verdict on claude in every location, state and context 3375ms
     ✓ lost-work.json gives its expected verdict on codex in every location, state and context 3932ms
     ✓ lost-work.json gives its expected verdict on cursor in every location, state and context 4124ms
     ✓ lost-work.json gives its expected verdict on antigravity in every location, state and context 6179ms
     ✓ lost-work.json gives its expected verdict on opencode in every location, state and context 21118ms
     ✓ production.json gives its expected verdict on claude in every location, state and context 5378ms
     ✓ production.json gives its expected verdict on codex in every location, state and context 4296ms
     ✓ production.json gives its expected verdict on cursor in every location, state and context 4477ms
     ✓ production.json gives its expected verdict on antigravity in every location, state and context 4051ms
     ✓ production.json gives its expected verdict on opencode in every location, state and context 8117ms
     ✓ refuse-once.json gives its expected verdict on claude in every location, state and context 9002ms
     ✓ refuse-once.json gives its expected verdict on codex in every location, state and context 8964ms
     ✓ refuse-once.json gives its expected verdict on cursor in every location, state and context 8513ms
     ✓ refuse-once.json gives its expected verdict on antigravity in every location, state and context 16895ms
     ✓ refuse-once.json gives its expected verdict on opencode in every location, state and context 28162ms
     ✓ secret.json gives its expected verdict on claude in every location, state and context 12611ms
     ✓ secret.json gives its expected verdict on codex in every location, state and context 17199ms
     ✓ secret.json gives its expected verdict on cursor in every location, state and context 15647ms
     ✓ secret.json gives its expected verdict on antigravity in every location, state and context 14213ms
     ✓ secret.json gives its expected verdict on opencode in every location, state and context 21057ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts > guardrails deny tier — Claude Code and OpenCode > keeps the OpenCode fetch hold when package.json does not parse
AssertionError: v1: expected 'allow' to be 'deny' // Object.is equality

Expected: "deny"
Received: "allow"

 ❯ .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:746:36
    744|     expect(calls).toHaveLength(4);
    745|     for (const { which, first, retry } of calls) {
    746|       expect(first.verdict, which).toBe("deny");
       |                                    ^
    747|       expect(first.reason, which).toContain("outbound fetch");
    748|       expect(first.reason, which).toContain("edits files through the s…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts > guardrails deny tier — Claude Code and OpenCode > keeps the OpenCode fetch hold when package.json cannot be parsed
AssertionError: v1: expected 'allow' to be 'deny' // Object.is equality

Expected: "deny"
Received: "allow"

 ❯ .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:775:36
    773|     expect(calls).toHaveLength(2);
    774|     for (const { which, first, retry } of calls) {
    775|       expect(first.verdict, which).toBe("deny");
       |                                    ^
    776|       expect(first.reason, which).toContain("outbound fetch");
    777|       expect(first.reason, which).toContain("edits files through the s…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 105 passed (107)
   Start at  21:55:50
   Duration  380.97s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-HOo1BS/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/787-show-authoring-rules
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/787-show-authoring-rules
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/787-show-authoring-rules

stdout | .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
[test] core: .bkit/allowlist.json

 ❯ .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts (128 tests | 1 failed) 41184ms
   ✓ cursor guardrails.cjs — shell (60)
     ✓ denies git push --force and --force-with-lease 335ms
     ✓ refuses once git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push 3093ms
     ✓ denies rm -rf / and denies git reset --hard while work could be lost 217ms
     ✓ allows ordinary commands 96ms
     ✓ denies a force-push hidden as `git -C ../other push --force` (global -C option before the subcommand) 95ms
     ✓ denies a force-push hidden as `git -c push.default=current push origin +dev` (global -c option, +refspec) 98ms
     ✓ denies a force-push hidden as `git push -uf origin dev` (force letter inside a cluster) 116ms
     ✓ denies a force-push hidden as `cd repo && git push origin dev --force` (second segment of a list) 172ms
     ✓ denies a force-push hidden as `bash -c 'git push --force'` (script of a shell -c) 255ms
     ✓ denies a force-push hidden as `timeout 30 git push --force origin dev` (timeout duration) 99ms
     ✓ denies a force-push hidden as `nice -n 5 git push -f origin dev` (wrapper option with an argument) 99ms
     ✓ denies a force-push hidden as `env -u FOO git push -f origin dev` (env -u takes a variable name) 90ms
     ✓ denies a force-push hidden as `sudo -u root git push --force origin dev` (sudo -u takes a user; deny outranks sudo's ask) 105ms
     ✓ denies a force-push hidden as `sudo -Eu root git push --force origin dev` (a value letter ending a cluster takes a user) 114ms
     ✓ denies a force-push hidden as `sudo -uroot git push --force origin dev` (a user attached to -u takes no further word) 98ms
     ✓ denies a force-push hidden as `timeout -k5s 30 git push --force origin dev` (a value attached to -k, then the duration) 96ms
     ✓ denies a force-push hidden as `stdbuf -oL git push --force origin dev` (stdbuf option with an attached value) 100ms
     ✓ denies a force-push hidden as `timeout -k 5 30 git push --force origin dev` (timeout option plus duration) 89ms
     ✓ denies a force-push hidden as `bash -c -- 'git push -f origin dev'` (-- between -c and the script) 89ms
     ✓ denies a force-push hidden as `sh -c -- "git push -f origin dev"` (-- between -c and the script, sh) 104ms
     ✓ denies a force-push hidden as `bash -c -x 'git push -f origin dev'` (an option between -c and the script) 128ms
     ✓ denies a force-push hidden as `sh -ec 'git push -f origin dev'` (-c inside a cluster) 109ms
     ✓ denies a force-push hidden as `bash -O extglob -c 'git push -f origin dev'` (-O takes a value before -c) 120ms
     ✓ denies a force-push hidden as `eval 'git push -f origin dev'` (eval of one quoted script) 112ms
     ✓ denies a force-push hidden as `eval git push -f origin dev` (eval of literal words) 103ms
     ✓ denies a force-push hidden as `cat <<EOF | bash
git push -f origin dev
EOF` (heredoc piped into a shell) 101ms
     ✓ denies a force-push hidden as `echo "git push -f origin dev" | bash` (echo piped into a shell) 140ms
     ✓ denies a force-push hidden as `printf %s "git push -f origin dev" | sh` (printf piped into a shell) 131ms
     ✓ denies a force-push hidden as `setsid git push -f origin dev` (setsid wrapper) 198ms
     ✓ denies a force-push hidden as `env -S 'git push -f origin dev'` (env -S split string) 139ms
     ✓ denies a force-push hidden as `function f { git push -f origin dev; }; f` (function keyword) 104ms
     ✓ denies a force-push hidden as `find . -exec git push -f origin dev \;` (find -exec runs its command) 107ms
     ✓ denies a force-push hidden as `bash <(echo git push -f origin dev)` (process substitution read as a script) 100ms
     ✓ denies a force-push hidden as `source <(echo git push -f origin dev)` (process substitution sourced) 98ms
     ✓ refuses `bash -c 'git reset --hard'` (script of a shell -c) 147ms
     ✓ refuses `echo "$(git clean -fdx)"` (command substitution) 146ms
     ✓ refuses `git -C ../other reset --hard` (global -C option) 130ms
     ✓ refuses `git restore --staged --worktree .` (staged AND worktree restore) 159ms
     ✓ refuses `timeout 30 git reset --hard` (timeout duration) 135ms
     ✓ refuses `nice -n 5 git clean -fdx` (wrapper option with an argument) 113ms
     ✓ refuses `git push origin dev` (plain push) 113ms
     ✓ denies `git commit -nm wip` (-n inside a cluster with -m) 125ms
     ✓ denies `git merge --no-verify feat` (--no-verify on any subcommand) 137ms
     ✓ denies `git push --force-with-lease=feat:abc123 origin feat` (lease with an expected value) 125ms
     ✓ denies `env -u FOO git push --force-with-lease origin feat/x` (wrapped lease push) 141ms
     ✓ allows `git restore --staged .` (unstages only — the worktree is untouched) 126ms
     ✓ allows `git commit -m "drop the -n flag"` (-n inside the message is not a flag) 109ms
     ✓ allows `git commit -m "never use --no-verify"` (--no-verify inside the message) 148ms
     ✓ allows `echo "git reset --hard"` (a destructive command named, not run) 157ms
     ✓ allows `git checkout -b feat/x` (new branch) 183ms
     ✓ allows `timeout 30 pnpm test` (wrapped harmless command) 131ms
     ✓ allows `nice -n 5 git status` (wrapped read-only git) 121ms
     ✓ allows `echo "git push -f origin dev" | grep push` (echo piped into a non-shell) 119ms
     ✓ allows `echo "rm -rf /" | cat` (echo piped into cat) 111ms
     ✓ allows `find . -name '*.log' -exec rm {} \;` (find -exec of a harmless command) 92ms
     ✓ allows `grep -r "rm -rf /" docs` (quoted pattern) 94ms
     ✓ allows `git commit -m "$(cat <<'EOF'
fix: no git push -f
EOF
)"` (heredoc commit message) 100ms
     ✓ allows `git commit -F - <<'EOF'
never git push -f origin dev
EOF` (data heredoc) 93ms
     ✓ allows `bash -c 'echo hi' -- 'git push -f origin dev'` (an argument after the script is not run) 91ms
     ✓ blocks force-push and refuses once git reset, git stash and git push after space-separated --attr-source 459ms
   ✓ cursor guardrails.cjs — tiers judge the commands that run, not quoted text (10)
     ✓ a quoted commit message naming git push --force is allowed 216ms
     ✓ echo of a quoted rm -rf / sentence is allowed 198ms
     ✓ grep for a quoted rm -rf pattern is allowed 226ms
     ✓ a gh comment body mentioning sudo is allowed 160ms
     ✓ a force push inside dollar-parentheses in quotes is refused 391ms
     ✓ a force push inside bash -c is refused 329ms
     ✓ a force push behind timeout, env and nice is refused 746ms
     ✓ a heredoc body of data is allowed and a heredoc fed to bash is judged 641ms
     ✓ a command over 256 KiB is cut on a character boundary 393ms
     ✓ returns each simple command with its wrappers, redirects and stdin file 5ms
   ✓ cursor guardrails.cjs — deny, ask and secret rules read parsed words (6)
     ✓ rm -rf of root or home is refused and of a project path is allowed 2641ms
     ✓ chmod -R 777 / is refused 1668ms
     ✓ sudo as a program or wrapper is denied and sudo in a quote is not 1133ms
     ✓ bkit tests jump is refused once on every host 1977ms
     ✓ cat of an env file asks and a grep for the word env in docs does not 701ms
     ✓ a stdin redirect from an env file asks 393ms
   ✓ guardrails deny part — one splice per host hook (1)
     ✓ the deny part is spliced once into the Claude, Codex, Cursor and Antigravity hooks 11ms
   ✓ cursor guardrails.cjs — shell reads of secret files (23)
     ✓ refuses once `cat .bkit/.env` (env file) 102ms
     ✓ refuses once `cat .env*` (glob over env files) 118ms
     ✓ refuses once `sort < .env.local` (input redirect) 103ms
     ✓ refuses once `git show HEAD:.env` (read from history) 114ms
     ✓ refuses once `docker run --env-file=.env.production img` (option value) 109ms
     ✓ refuses once `sh -c 'cat .env'` (script of a shell -c) 99ms
     ✓ refuses once `grep -e KEY .env` (pattern given by -e, so .env is the file) 144ms
     ✓ denies sending an env file off the machine 131ms
     ✓ allows `cat .env.example` (documented non-secret template) 118ms
     ✓ allows `ls -la .env` (metadata only) 111ms
     ✓ allows `test -f .bkit/.env` (existence check) 107ms
     ✓ allows `printenv > .env` (redirect target is a write) 100ms
     ✓ allows `cat .envrc` (direnv loader) 134ms
     ✓ allows `eas build:list # token lives in app env, not .bkit/.env.` (named in a comment) 129ms
     ✓ allows `cp .env.example apps/web/.env.local` (copy destination is a write) 97ms
     ✓ allows `mv .env .env.bak` (rename reads no contents) 91ms
     ✓ allows `rg -l "id_rsa" src` (search pattern, not a file) 132ms
     ✓ refuses once curl/wget to unknown hosts; allows tooling hosts from shipped list 509ms
     ✓ matches the URL HOST, not a substring of the command 460ms
     ✓ requires EVERY url in the command to be allowlisted 103ms
     ✓ reads hosts from the words of the parsed curl or wget only 619ms
     ✓ allows subdomains of an allowlisted apex but not lookalikes 305ms
     ✓ refuses once when no scheme-qualified url can be parsed (never guesses a host) 112ms
   ✓ cursor guardrails.cjs — read (1)
     ✓ denies private-key reads and refuses .env once 339ms
   ❯ cursor guardrails.cjs — shell edit advice for known writers (17)
     ✓ each known writer warns and names its target 4355ms
     ✓ a known writer with a variable target warns without a file name 909ms
     ✓ a git apply behind git -C warns 241ms
     ✓ node and python script runs are silent 1430ms
     ✓ prettier --check and git checkout -b are silent 1906ms
     ✓ judges the commands that run, not quoted text or heredoc data 1596ms
     ✓ treats stdout-carrying fd redirects as edits 350ms
     ✓ resolves targets against literal working directories without guessing 1029ms
     ✓ never echoes a target holding control characters as hook text 115ms
     ✓ stops analysis at each internal bound 570ms
     ✓ cuts an over-long command by UTF-8 bytes, on a character boundary 156ms
     ✓ keeps edit advice beside an off-list fetch 135ms
     × keeps the fetch hold when package.json cannot be parsed 167ms
     ✓ guardrails-shell.js is at most 1433 lines 2ms
     ✓ in-process evidence seams (2)
       ✓ returns targets, reasons and the limit for a command 12ms
       ✓ stops at the cooperative deadline and keeps earlier targets 5ms
     ✓ redirects under /private/tmp outside the workspace root are silent 498ms
   ✓ cursor guardrails.cjs — managed-block boundary (4)
     ✓ carries slash-comment markers, start before end 0ms
     ✓ the managed block never reads stdin or writes stdout 1ms
     ✓ the single emitter and the stdin read live outside the block 1ms
     ✓ a no-opinion payload still emits exactly one allow document 102ms
   ✓ T6 — guardrails.cjs installed mirror is its rendered template (6)
     ✓ T6 — guardrails.cjs installed mirror is its rendered template 289ms
     ✓ cursor: mirror matches its template 53ms
     ✓ claude: mirror matches its template 62ms
     ✓ codex: mirror matches its template 46ms
     ✓ agents: mirror matches its template 50ms
     ✓ no host embeds its own copy of the shipped host list 10ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts > cursor guardrails.cjs — shell edit advice for known writers > keeps the fetch hold when package.json cannot be parsed
AssertionError: expected 'allow' to be 'deny' // Object.is equality

Expected: "deny"
Received: "allow"

 ❯ .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts:999:26
    997|       dir,
    998|     );
    999|     expect(r.permission).toBe("deny");
       |                          ^
    1000|     expect(r.text).toContain("outbound fetch");
    1001|     expect(r.text).toContain("edits files through the shell");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 127 passed (128)
   Start at  22:04:05
   Duration  41.62s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-QBo1n8/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
