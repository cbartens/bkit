Enforced: true
Red: 7
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 12, attempt 1

Plan: `docs/plans/202612/1143-guard-refuse-instead-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 33 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › worktree remove --force of a dirty linked worktree is a hard deny from a clean main checkout" | red | failure: expected { …(2) } to match object { …(2) } (2 matching properties omitted from actual) |
| 33 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › git -C into a dirty worktree keeps reset --hard a hard deny" | red | failure: expected null to match object { tier: 'refuse-once' } |
| 34 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "production › a push of HEAD or a remote-only push from the default branch is production" | red | failure: expected { …(2) } to deeply equal { …(2) } |
| 34 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "production › matching, wildcard and tag-glob refspecs and --follow-tags are production" | red | failure: expected [ { …(3) }, { …(3) }, { …(3) }, …(3) ] to deeply equal [ { …(3) }, { …(3) }, { …(3) }, …(3) ] |
| 35 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › checkout without --, a forced switch and a forced branch delete keep their lost-work tier" | red | failure: expected { command: 'git checkout a.txt', …(1) } to match object { command: 'git checkout a.txt', …(1) } |
| 36 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "chained forms › a ledger shell write chained after a refused-once command stays a hard deny" | red | failure: expected { host: 'claude', mode: 'chat', …(4) } to deeply equal { host: 'claude', mode: 'chat', …(4) } |
| 37 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "chained forms › an exported HUSKY=0 or a GIT_CONFIG_* hooksPath before git commit is a hard deny" | red | failure: expected [ { …(4) }, { …(4) }, { …(4) }, …(3) ] to deeply equal [ { …(4) }, { …(4) }, { …(4) }, …(3) ] |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts (32 tests | 4 failed) 19454ms
   ✓ context › a linked worktree whose FID holds a workflow lock is workflow context 82ms
   ✓ context › a live lock whose FID has no worktree makes the main checkout workflow context 75ms
   ✓ context › a live lock whose FID has a worktree leaves the main checkout a chat 77ms
   ✓ context › any manage active marker makes every checkout a managed run 81ms
   ✓ context › an unreadable manage active marker counts as a managed run 74ms
   ✓ context › a path segment that is not a canonical FID slug yields no FID 95ms
   ✓ context › inherited GIT_DIR, GIT_WORK_TREE and GIT_INDEX_FILE are stripped before git runs 120ms
   ✓ context › a failed context lookup falls back to chat in a feature worktree 91ms
   ✓ retry log › a retry from a linked worktree appends one 0600 line under the git common dir 77ms
   ✓ retry log › an active manage run gets the line in its inbox.jsonl 75ms
   ✓ retry log › a failed write leaves the retry running 74ms
   ✓ retry log › an unusable hold-once store lets the call run and records store-error 75ms
   ✓ retry log › two processes appending at once never interleave lines 102ms
   ✓ retry log › a refusal and its retry change no tracked file 92ms
   ✓ lost work › reset --hard over uncommitted work is a hard deny 172ms
   ✓ lost work › reset --hard on a clean feature worktree is allowed 94ms
   ✓ lost work › reset --hard on a clean main checkout is refused once 87ms
   ✓ lost work › a failed or timed-out git status check counts as at risk 8254ms
   ✓ lost work › branch -D is hard unless merged or pushed, then refused once 174ms
   ✓ lost work › single-file restore of a modified path is a hard deny 94ms
   ✓ lost work › a single-file restore or checkout counts as at risk when git status fails or times out 8245ms
   ✓ lost work › a forced git clean -x or -X counts as at risk on a clean tree 130ms
   ✓ feature worktree › plain git reset with nothing to lose runs 95ms
   ✓ feature worktree › git restore with nothing to lose runs 80ms
   ✓ feature worktree › git clean with nothing to lose runs 79ms
   ✓ feature worktree › git stash push with nothing to lose runs 97ms
   ✓ main checkout › a branch switch, stash push and plain reset, restore and clean are refused once 142ms
   ✓ context › decisions apply --by=owner is a hard deny in a managed run only 79ms
   × lost work › worktree remove --force of a dirty linked worktree is a hard deny from a clean main checkout 97ms
   × lost work › git -C into a dirty worktree keeps reset --hard a hard deny 111ms
   × production › a push of HEAD or a remote-only push from the default branch is production 81ms
   × lost work › checkout without --, a forced switch and a forced branch delete keep their lost-work tier 153ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts > lost work › worktree remove --force of a dirty linked worktree is a hard deny from a clean main checkout
AssertionError: expected { …(2) } to match object { …(2) }
(2 matching properties omitted from actual)

- Expected
+ Received

  {
    "remove": "git worktree remove --force /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-hooks-tmp-Y0r2Ap/bkit-guard-tiers-int-hR8G9p/repo/.worktrees/1143-demo",
    "verdict": {
-     "table": "hard",
-     "tier": "deny",
+     "tier": "refuse-once",
    },
  }

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:589:56
    587|   untrack(worktree);
    588|   expect(git(repo, ["status", "--porcelain"])).toBe("");
    589|   expect({ remove, verdict: verdictAt(repo, remove) }).toMatchObject({
       |                                                        ^
    590|     remove,
    591|     verdict: { tier: "deny", table: "hard" },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts > lost work › git -C into a dirty worktree keeps reset --hard a hard deny
AssertionError: expected null to match object { tier: 'refuse-once' }

- Expected:
{
  "tier": "refuse-once",
}

+ Received:
null

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:607:41
    605|   // a clean target never reads as a feature-worktree cleanup: the -C …
    606|   expect(git(worktree, ["status", "--porcelain"])).toBe("");
    607|   expect(verdictAt(worktree, intoMain)).toMatchObject({ tier: "refuse-…
       |                                         ^
    608|   expect(verdictAt(second, intoMain)).toMatchObject({ tier: "refuse-on…
    609|   modify(worktree);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts > production › a push of HEAD or a remote-only push from the default branch is production
AssertionError: expected { …(2) } to deeply equal { …(2) }

- Expected
+ Received

  {
    "command": "git push origin HEAD",
-   "tier": "ask",
+   "tier": "refuse-once",
  }

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:622:63
    620|   expect(git(repo, ["branch", "--show-current"])).toBe("main");
    621|   for (const command of HEAD_PUSHES) {
    622|     expect({ command, tier: verdictAt(repo, command)?.tier }).toEqual(…
       |                                                               ^
    623|   }
    624|   // inside a workflow the same push is a hard deny, not a refusal tha…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts > lost work › checkout without --, a forced switch and a forced branch delete keep their lost-work tier
AssertionError: expected { command: 'git checkout a.txt', …(1) } to match object { command: 'git checkout a.txt', …(1) }

- Expected
+ Received

  {
    "command": "git checkout a.txt",
-   "verdict": {
-     "table": "hard",
-     "tier": "deny",
-   },
+   "verdict": null,
  }

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:650:64
    648|   modify(worktree);
    649|   for (const command of UNCHECKED_FORMS) {
    650|     expect({ command, verdict: verdictAt(worktree, command) }).toMatch…
       |                                                                ^
    651|       command,
    652|       verdict: { tier: "deny", table: "hard" },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 28 passed (32)
   Start at  08:11:54
   Duration  19.57s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-20fUqO/junit.xml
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

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (33 tests | 3 failed) 173ms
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
   ✓ production tier › a push to a feature branch that tracks main is refused once 56ms
   ✓ production tier › an empty DEFAULT_BRANCH render reads as main 3ms
   ✓ production tier › no verdict is ask unless production, chat and a prompting host 20ms
   ✓ consumer rules › bkit.guard production and refuseOnce join their tiers and the stricter tier wins 10ms
   ✓ consumer rules › a malformed bkit.guard falls back to the shipped tiers 26ms
   ✓ edit tiers › a shell redirect into a ledger file is a hard deny 1ms
   × production › matching, wildcard and tag-glob refspecs and --follow-tags are production 4ms
   × chained forms › a ledger shell write chained after a refused-once command stays a hard deny 1ms
   × chained forms › an exported HUSKY=0 or a GIT_CONFIG_* hooksPath before git commit is a hard deny 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > production › matching, wildcard and tag-glob refspecs and --follow-tags are production
AssertionError: expected [ { …(3) }, { …(3) }, { …(3) }, …(3) ] to deeply equal [ { …(3) }, { …(3) }, { …(3) }, …(3) ]

- Expected
+ Received

  [
    {
      "command": "git push origin :",
      "table": undefined,
-     "tier": "ask",
+     "tier": "refuse-once",
    },
    {
      "command": "git push origin 'refs/heads/*:refs/heads/*'",
      "table": undefined,
-     "tier": "ask",
+     "tier": "refuse-once",
    },
    {
      "command": "git push origin 'refs/tags/*'",
      "table": undefined,
-     "tier": "ask",
+     "tier": "refuse-once",
    },
    {
      "command": "git push --follow-tags origin feat",
      "table": undefined,
-     "tier": "ask",
+     "tier": "refuse-once",
    },
    {
      "command": "git push origin HEAD",
      "table": undefined,
-     "tier": "ask",
+     "tier": "refuse-once",
    },
    {
      "command": "git push origin @",
      "table": undefined,
-     "tier": "ask",
+     "tier": "refuse-once",
    },
  ]

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:659:50
    657|   const forms = REFSPEC_PUSHES;
    658|   for (const host of PROMPTING) {
    659|     expect(productionTiers(forms, host, "chat")).toEqual(
       |                                                  ^
    660|       forms.map((command) => ({ command, tier: "ask", table: undefined…
    661|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > chained forms › a ledger shell write chained after a refused-once command stays a hard deny
AssertionError: expected { host: 'claude', mode: 'chat', …(4) } to deeply equal { host: 'claude', mode: 'chat', …(4) }

- Expected
+ Received

  {
    "command": "git push origin feat && echo '{}' >> docs/decisions.jsonl",
    "host": "claude",
-   "id": "ledger-write",
+   "id": "git-push",
    "mode": "chat",
-   "table": "hard",
-   "tier": "deny",
+   "table": undefined,
+   "tier": "refuse-once",
  }

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:691:12
    689|           table: verdict?.table,
    690|           id: verdict?.id,
    691|         }).toEqual({
       |            ^
    692|           host,
    693|           mode,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > chained forms › an exported HUSKY=0 or a GIT_CONFIG_* hooksPath before git commit is a hard deny
AssertionError: expected [ { …(4) }, { …(4) }, { …(4) }, …(3) ] to deeply equal [ { …(4) }, { …(4) }, { …(4) }, …(3) ]

- Expected
+ Received

  [
    {
      "command": "export HUSKY=0; git commit -m x",
-     "id": "no-verify",
-     "table": "hard",
-     "tier": "deny",
+     "id": undefined,
+     "table": undefined,
+     "tier": undefined,
    },
    {
      "command": "export HUSKY=0 && git push origin feat/x",
-     "id": "no-verify",
-     "table": "hard",
-     "tier": "deny",
+     "id": "git-push",
+     "table": undefined,
+     "tier": "refuse-once",
    },
    {
      "command": "env HUSKY=0 git commit -m x",
      "id": "no-verify",
      "table": "hard",
      "tier": "deny",
    },
    {
      "command": "GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=core.hooksPath GIT_CONFIG_VALUE_0=/dev/null git commit -m x",
-     "id": "no-verify",
-     "table": "hard",
-     "tier": "deny",
+     "id": undefined,
+     "table": undefined,
+     "tier": undefined,
    },
    {
      "command": "export GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=core.hooksPath GIT_CONFIG_VALUE_0=/dev/null; git commit -m x",
-     "id": "no-verify",
-     "table": "hard",
-     "tier": "deny",
+     "id": undefined,
+     "table": undefined,
+     "tier": undefined,
    },
    {
      "command": "GIT_CONFIG_PARAMETERS=\"'core.hooksPath=/dev/null'\" git commit -m x",
-     "id": "no-verify",
-     "table": "hard",
-     "tier": "deny",
+     "id": undefined,
+     "table": undefined,
+     "tier": undefined,
    },
  ]

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:711:18
    709|     return { command, tier: verdict?.tier, table: verdict?.table, id: …
    710|   });
    711|   expect(actual).toEqual(
       |                  ^
    712|     NO_VERIFY_EXPORTED.map(({ command, id }) => ({ command, tier: "den…
    713|   );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 30 passed (33)
   Start at  08:12:14
   Duration  286ms (tests 80%, transform 9%, setup 9%, import 1%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-ZaKvRQ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
