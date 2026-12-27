Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 1

<!-- verdict:end -->

# Tests Red — group 1, attempt 2

Plan: `docs/plans/202612/1290-guard-hooks-refused-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 5 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "a subagent's first cat .env is held after the parent's hold" | missing | "a subagent's first cat .env is held after the parent's hold" did not run; the report holds "cursor guardrails.cjs — shell > denies git push --force and --force-with-lease", "cursor guardrails.cjs — shell > refuses once git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push", "cursor guardrails.cjs — shell > denies rm -rf / and denies git reset --hard while work could be lost", "cursor guardrails.cjs — shell > allows ordinary commands", "cursor guardrails.cjs — shell > denies a force-push hidden as `git -C ../other push --force` (global -C option before the subcommand)", … |

## Gaps

- TASK 5 `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "a subagent's first cat .env is held after the parent's hold" `missing` — "a subagent's first cat .env is held after the parent's hold" did not run; the report holds "cursor guardrails.cjs — shell > denies git push --force and --force-with-lease", "cursor guardrails.cjs — shell > refuses once git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push", "cursor guardrails.cjs — shell > denies rm -rf / and denies git reset --hard while work could be lost", "cursor guardrails.cjs — shell > allows ordinary commands", "cursor guardrails.cjs — shell > denies a force-push hidden as `git -C ../other push --force` (global -C option before the subcommand)", …

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused

stdout | .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
[test] core: .bkit/allowlist.json

 ✓ .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts (131 tests) 32109ms
   ✓ cursor guardrails.cjs — shell (60)
     ✓ refuses once git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push 1847ms
     ✓ blocks force-push and refuses once git reset, git stash and git push after space-separated --attr-source 360ms
   ✓ cursor guardrails.cjs — tiers judge the commands that run, not quoted text (10)
     ✓ a force push inside dollar-parentheses in quotes is refused 302ms
     ✓ a force push inside bash -c is refused 356ms
     ✓ a force push behind timeout, env and nice is refused 683ms
     ✓ a heredoc body of data is allowed and a heredoc fed to bash is judged 506ms
     ✓ a command over 256 KiB is cut on a character boundary 363ms
   ✓ cursor guardrails.cjs — deny, ask and secret rules read parsed words (7)
     ✓ rm -rf of root or home is refused and of a project path is allowed 1753ms
     ✓ chmod -R 777 / is refused 950ms
     ✓ sudo as a program or wrapper is denied and sudo in a quote is not 749ms
     ✓ bkit tests jump is refused once on every host 1359ms
     ✓ BKIT_PUSH_FAST=1 is refused once on every host, and text that names it is not 1553ms
     ✓ cat of an env file asks and a grep for the word env in docs does not 487ms
     ✓ a stdin redirect from an env file asks 377ms
   ✓ cursor guardrails.cjs — shell reads of secret files (23)
     ✓ refuses once curl/wget to unknown hosts; allows tooling hosts from shipped list 359ms
     ✓ matches the URL HOST, not a substring of the command 374ms
     ✓ reads hosts from the words of the parsed curl or wget only 459ms
   ✓ cursor guardrails.cjs — read (1)
     ✓ denies private-key reads and refuses .env once 331ms
   ✓ cursor guardrails.cjs — shell edit advice for known writers (19)
     ✓ each known writer warns and names its target 3420ms
     ✓ a known writer with a variable target warns without a file name 784ms
     ✓ node and python script runs are silent 906ms
     ✓ prettier --check and git checkout -b are silent 1223ms
     ✓ judges the commands that run, not quoted text or heredoc data 1162ms
     ✓ resolves targets against literal working directories without guessing 741ms
     ✓ stops analysis at each internal bound 461ms
     ✓ redirects under /private/tmp outside the workspace root are silent 348ms

 Test Files  1 passed (1)
      Tests  131 passed (131)
   Start at  16:23:42
   Duration  32.64s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-hiP3Iq/junit.xml
```
