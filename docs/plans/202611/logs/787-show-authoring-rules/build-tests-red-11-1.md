Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 11, attempt 1

Plan: `docs/plans/202611/787-show-authoring-rules-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 34 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "keeps the fetch hold when package.json is a FIFO" | red | failure: expected undefined to be 'deny' // Object.is equality |
| 35 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "keeps the fetch hold when package.json is a named pipe" | red | failure: expected undefined to be 'deny' // Object.is equality |

## Gaps

None.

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

 ❯ .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts (130 tests | 2 failed) 63834ms
   ✓ cursor guardrails.cjs — shell (60)
     ✓ denies git push --force and --force-with-lease 226ms
     ✓ refuses once git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push 1527ms
     ✓ denies rm -rf / and denies git reset --hard while work could be lost 143ms
     ✓ allows ordinary commands 67ms
     ✓ denies a force-push hidden as `git -C ../other push --force` (global -C option before the subcommand) 64ms
     ✓ denies a force-push hidden as `git -c push.default=current push origin +dev` (global -c option, +refspec) 67ms
     ✓ denies a force-push hidden as `git push -uf origin dev` (force letter inside a cluster) 71ms
     ✓ denies a force-push hidden as `cd repo && git push origin dev --force` (second segment of a list) 69ms
     ✓ denies a force-push hidden as `bash -c 'git push --force'` (script of a shell -c) 64ms
     ✓ denies a force-push hidden as `timeout 30 git push --force origin dev` (timeout duration) 75ms
     ✓ denies a force-push hidden as `nice -n 5 git push -f origin dev` (wrapper option with an argument) 73ms
     ✓ denies a force-push hidden as `env -u FOO git push -f origin dev` (env -u takes a variable name) 66ms
     ✓ denies a force-push hidden as `sudo -u root git push --force origin dev` (sudo -u takes a user; deny outranks sudo's ask) 66ms
     ✓ denies a force-push hidden as `sudo -Eu root git push --force origin dev` (a value letter ending a cluster takes a user) 68ms
     ✓ denies a force-push hidden as `sudo -uroot git push --force origin dev` (a user attached to -u takes no further word) 71ms
     ✓ denies a force-push hidden as `timeout -k5s 30 git push --force origin dev` (a value attached to -k, then the duration) 83ms
     ✓ denies a force-push hidden as `stdbuf -oL git push --force origin dev` (stdbuf option with an attached value) 84ms
     ✓ denies a force-push hidden as `timeout -k 5 30 git push --force origin dev` (timeout option plus duration) 83ms
     ✓ denies a force-push hidden as `bash -c -- 'git push -f origin dev'` (-- between -c and the script) 88ms
     ✓ denies a force-push hidden as `sh -c -- "git push -f origin dev"` (-- between -c and the script, sh) 89ms
     ✓ denies a force-push hidden as `bash -c -x 'git push -f origin dev'` (an option between -c and the script) 79ms
     ✓ denies a force-push hidden as `sh -ec 'git push -f origin dev'` (-c inside a cluster) 74ms
     ✓ denies a force-push hidden as `bash -O extglob -c 'git push -f origin dev'` (-O takes a value before -c) 69ms
     ✓ denies a force-push hidden as `eval 'git push -f origin dev'` (eval of one quoted script) 72ms
     ✓ denies a force-push hidden as `eval git push -f origin dev` (eval of literal words) 73ms
     ✓ denies a force-push hidden as `cat <<EOF | bash
git push -f origin dev
EOF` (heredoc piped into a shell) 76ms
     ✓ denies a force-push hidden as `echo "git push -f origin dev" | bash` (echo piped into a shell) 78ms
     ✓ denies a force-push hidden as `printf %s "git push -f origin dev" | sh` (printf piped into a shell) 73ms
     ✓ denies a force-push hidden as `setsid git push -f origin dev` (setsid wrapper) 75ms
     ✓ denies a force-push hidden as `env -S 'git push -f origin dev'` (env -S split string) 80ms
     ✓ denies a force-push hidden as `function f { git push -f origin dev; }; f` (function keyword) 81ms
     ✓ denies a force-push hidden as `find . -exec git push -f origin dev \;` (find -exec runs its command) 75ms
     ✓ denies a force-push hidden as `bash <(echo git push -f origin dev)` (process substitution read as a script) 73ms
     ✓ denies a force-push hidden as `source <(echo git push -f origin dev)` (process substitution sourced) 78ms
     ✓ refuses `bash -c 'git reset --hard'` (script of a shell -c) 91ms
     ✓ refuses `echo "$(git clean -fdx)"` (command substitution) 72ms
     ✓ refuses `git -C ../other reset --hard` (global -C option) 78ms
     ✓ refuses `git restore --staged --worktree .` (staged AND worktree restore) 82ms
     ✓ refuses `timeout 30 git reset --hard` (timeout duration) 88ms
     ✓ refuses `nice -n 5 git clean -fdx` (wrapper option with an argument) 84ms
     ✓ refuses `git push origin dev` (plain push) 83ms
     ✓ denies `git commit -nm wip` (-n inside a cluster with -m) 75ms
     ✓ denies `git merge --no-verify feat` (--no-verify on any subcommand) 135ms
     ✓ denies `git push --force-with-lease=feat:abc123 origin feat` (lease with an expected value) 91ms
     ✓ denies `env -u FOO git push --force-with-lease origin feat/x` (wrapped lease push) 96ms
     ✓ allows `git restore --staged .` (unstages only — the worktree is untouched) 84ms
     ✓ allows `git commit -m "drop the -n flag"` (-n inside the message is not a flag) 80ms
     ✓ allows `git commit -m "never use --no-verify"` (--no-verify inside the message) 80ms
     ✓ allows `echo "git reset --hard"` (a destructive command named, not run) 83ms
     ✓ allows `git checkout -b feat/x` (new branch) 79ms
     ✓ allows `timeout 30 pnpm test` (wrapped harmless command) 83ms
     ✓ allows `nice -n 5 git status` (wrapped read-only git) 73ms
     ✓ allows `echo "git push -f origin dev" | grep push` (echo piped into a non-shell) 75ms
     ✓ allows `echo "rm -rf /" | cat` (echo piped into cat) 73ms
     ✓ allows `find . -name '*.log' -exec rm {} \;` (find -exec of a harmless command) 66ms
     ✓ allows `grep -r "rm -rf /" docs` (quoted pattern) 67ms
     ✓ allows `git commit -m "$(cat <<'EOF'
fix: no git push -f
EOF
)"` (heredoc commit message) 62ms
     ✓ allows `git commit -F - <<'EOF'
never git push -f origin dev
EOF` (data heredoc) 68ms
     ✓ allows `bash -c 'echo hi' -- 'git push -f origin dev'` (an argument after the script is not run) 66ms
     ✓ blocks force-push and refuses once git reset, git stash and git push after space-separated --attr-source 294ms
   ✓ cursor guardrails.cjs — tiers judge the commands that run, not quoted text (10)
     ✓ a quoted commit message naming git push --force is allowed 136ms
     ✓ echo of a quoted rm -rf / sentence is allowed 132ms
     ✓ grep for a quoted rm -rf pattern is allowed 133ms
     ✓ a gh comment body mentioning sudo is allowed 63ms
     ✓ a force push inside dollar-parentheses in quotes is refused 187ms
     ✓ a force push inside bash -c is refused 200ms
     ✓ a force push behind timeout, env and nice is refused 419ms
     ✓ a heredoc body of data is allowed and a heredoc fed to bash is judged 315ms
     ✓ a command over 256 KiB is cut on a character boundary 239ms
     ✓ returns each simple command with its wrappers, redirects and stdin file 3ms
   ✓ cursor guardrails.cjs — deny, ask and secret rules read parsed words (6)
     ✓ rm -rf of root or home is refused and of a project path is allowed 1322ms
     ✓ chmod -R 777 / is refused 684ms
     ✓ sudo as a program or wrapper is denied and sudo in a quote is not 524ms
     ✓ bkit tests jump is refused once on every host 1010ms
     ✓ cat of an env file asks and a grep for the word env in docs does not 395ms
     ✓ a stdin redirect from an env file asks 321ms
   ✓ guardrails deny part — one splice per host hook (1)
     ✓ the deny part is spliced once into the Claude, Codex, Cursor and Antigravity hooks 7ms
   ✓ cursor guardrails.cjs — shell reads of secret files (23)
     ✓ refuses once `cat .bkit/.env` (env file) 73ms
     ✓ refuses once `cat .env*` (glob over env files) 68ms
     ✓ refuses once `sort < .env.local` (input redirect) 72ms
     ✓ refuses once `git show HEAD:.env` (read from history) 77ms
     ✓ refuses once `docker run --env-file=.env.production img` (option value) 83ms
     ✓ refuses once `sh -c 'cat .env'` (script of a shell -c) 85ms
     ✓ refuses once `grep -e KEY .env` (pattern given by -e, so .env is the file) 75ms
     ✓ denies sending an env file off the machine 70ms
     ✓ allows `cat .env.example` (documented non-secret template) 68ms
     ✓ allows `ls -la .env` (metadata only) 69ms
     ✓ allows `test -f .bkit/.env` (existence check) 64ms
     ✓ allows `printenv > .env` (redirect target is a write) 66ms
     ✓ allows `cat .envrc` (direnv loader) 71ms
     ✓ allows `eas build:list # token lives in app env, not .bkit/.env.` (named in a comment) 80ms
     ✓ allows `cp .env.example apps/web/.env.local` (copy destination is a write) 70ms
     ✓ allows `mv .env .env.bak` (rename reads no contents) 71ms
     ✓ allows `rg -l "id_rsa" src` (search pattern, not a file) 69ms
     ✓ refuses once curl/wget to unknown hosts; allows tooling hosts from shipped list 292ms
     ✓ matches the URL HOST, not a substring of the command 275ms
     ✓ requires EVERY url in the command to be allowlisted 69ms
     ✓ reads hosts from the words of the parsed curl or wget only 346ms
     ✓ allows subdomains of an allowlisted apex but not lookalikes 205ms
     ✓ refuses once when no scheme-qualified url can be parsed (never guesses a host) 79ms
   ✓ cursor guardrails.cjs — read (1)
     ✓ denies private-key reads and refuses .env once 257ms
   ❯ cursor guardrails.cjs — shell edit advice for known writers (19)
     ✓ each known writer warns and names its target 2725ms
     ✓ a known writer with a variable target warns without a file name 578ms
     ✓ a git apply behind git -C warns 150ms
     ✓ node and python script runs are silent 882ms
     ✓ prettier --check and git checkout -b are silent 948ms
     ✓ judges the commands that run, not quoted text or heredoc data 950ms
     ✓ treats stdout-carrying fd redirects as edits 211ms
     ✓ resolves targets against literal working directories without guessing 626ms
     ✓ never echoes a target holding control characters as hook text 87ms
     ✓ stops analysis at each internal bound 360ms
     ✓ cuts an over-long command by UTF-8 bytes, on a character boundary 109ms
     ✓ keeps edit advice beside an off-list fetch 81ms
     ✓ keeps the fetch hold when package.json cannot be parsed 90ms
     × keeps the fetch hold when package.json is a FIFO 20018ms
     × keeps the fetch hold when package.json is a named pipe 20013ms
     ✓ guardrails-shell.js is at most 1433 lines 4ms
     ✓ in-process evidence seams (2)
       ✓ returns targets, reasons and the limit for a command 5ms
       ✓ stops at the cooperative deadline and keeps earlier targets 2ms
     ✓ redirects under /private/tmp outside the workspace root are silent 262ms
   ✓ cursor guardrails.cjs — managed-block boundary (4)
     ✓ carries slash-comment markers, start before end 0ms
     ✓ the managed block never reads stdin or writes stdout 0ms
     ✓ the single emitter and the stdin read live outside the block 0ms
     ✓ a no-opinion payload still emits exactly one allow document 57ms
   ✓ T6 — guardrails.cjs installed mirror is its rendered template (6)
     ✓ T6 — guardrails.cjs installed mirror is its rendered template 188ms
     ✓ cursor: mirror matches its template 30ms
     ✓ claude: mirror matches its template 31ms
     ✓ codex: mirror matches its template 27ms
     ✓ agents: mirror matches its template 27ms
     ✓ no host embeds its own copy of the shipped host list 5ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts > cursor guardrails.cjs — shell edit advice for known writers > keeps the fetch hold when package.json is a FIFO
AssertionError: expected undefined to be 'deny' // Object.is equality

- Expected:
"deny"

+ Received:
undefined

 ❯ .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts:1014:26
    1012|       dir,
    1013|     );
    1014|     expect(r.permission).toBe("deny");
       |                          ^
    1015|     expect(r.text).toContain("outbound fetch");
    1016|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts > cursor guardrails.cjs — shell edit advice for known writers > keeps the fetch hold when package.json is a named pipe
AssertionError: expected undefined to be 'deny' // Object.is equality

- Expected:
"deny"

+ Received:
undefined

 ❯ .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts:1027:26
    1025|       dir,
    1026|     );
    1027|     expect(r.permission).toBe("deny");
       |                          ^
    1028|     expect(r.text).toContain("outbound fetch");
    1029|     expect(r.text).toContain("edits files through the shell");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 128 passed (130)
   Start at  00:50:15
   Duration  64.12s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-c7WTwZ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
