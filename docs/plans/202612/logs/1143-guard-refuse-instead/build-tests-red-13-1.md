Enforced: true
Red: 5
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 13, attempt 1

Plan: `docs/plans/202612/1143-guard-refuse-instead-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 38 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › checkout or restore --theirs/--ours of a conflicted path is not denied" | red | failure: expected { …(2) } to not deeply equal { …(2) } |
| 39 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "production tier › gh release create and gh api writes to refs, merges or releases are production" | red | failure: expected [ { …(3) }, { …(3) }, { …(3) }, …(3) ] to deeply equal [ { …(3) }, { …(3) }, { …(3) }, …(3) ] |
| 40 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "edit tiers › a shell write to a live hook or permission file is a hard deny" | red | failure: expected { host: 'claude', mode: 'chat', …(3) } to deeply equal { host: 'claude', mode: 'chat', …(3) } |
| 41 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "context › decisions apply --by owner in the space form is a hard deny in a managed run" | red | failure: expected { …(2) } to match object { …(2) } |
| 42 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "context › a worktree named for a Linear, Jira or issue-less FID with a live lock is workflow context" | red | failure: expected { fid: 'eng-12-login', …(1) } to match object { fid: 'eng-12-login', …(1) } (2 matching properties omitted from actual) |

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

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts (35 tests | 3 failed) 20063ms
   ✓ context › a linked worktree whose FID holds a workflow lock is workflow context 78ms
   ✓ context › a live lock whose FID has no worktree makes the main checkout workflow context 74ms
   ✓ context › a live lock whose FID has a worktree leaves the main checkout a chat 74ms
   ✓ context › any manage active marker makes every checkout a managed run 79ms
   ✓ context › an unreadable manage active marker counts as a managed run 73ms
   ✓ context › a path segment that is not a canonical FID slug yields no FID 94ms
   ✓ context › inherited GIT_DIR, GIT_WORK_TREE and GIT_INDEX_FILE are stripped before git runs 117ms
   ✓ context › a failed context lookup falls back to chat in a feature worktree 73ms
   ✓ retry log › a retry from a linked worktree appends one 0600 line under the git common dir 74ms
   ✓ retry log › an active manage run gets the line in its inbox.jsonl 75ms
   ✓ retry log › a failed write leaves the retry running 74ms
   ✓ retry log › an unusable hold-once store lets the call run and records store-error 74ms
   ✓ retry log › two processes appending at once never interleave lines 99ms
   ✓ retry log › a refusal and its retry change no tracked file 89ms
   ✓ lost work › reset --hard over uncommitted work is a hard deny 166ms
   ✓ lost work › reset --hard on a clean feature worktree is allowed 85ms
   ✓ lost work › reset --hard on a clean main checkout is refused once 86ms
   ✓ lost work › a failed or timed-out git status check counts as at risk 8267ms
   ✓ lost work › branch -D is hard unless merged or pushed, then refused once 169ms
   ✓ lost work › single-file restore of a modified path is a hard deny 94ms
   ✓ lost work › a single-file restore or checkout counts as at risk when git status fails or times out 8251ms
   ✓ lost work › a forced git clean -x or -X counts as at risk on a clean tree 126ms
   ✓ feature worktree › plain git reset with nothing to lose runs 103ms
   ✓ feature worktree › git restore with nothing to lose runs 80ms
   ✓ feature worktree › git clean with nothing to lose runs 80ms
   ✓ feature worktree › git stash push with nothing to lose runs 92ms
   ✓ main checkout › a branch switch, stash push and plain reset, restore and clean are refused once 144ms
   ✓ context › decisions apply --by=owner is a hard deny in a managed run only 85ms
   ✓ lost work › worktree remove --force of a dirty linked worktree is a hard deny from a clean main checkout 105ms
   ✓ lost work › git -C into a dirty worktree keeps reset --hard a hard deny 170ms
   ✓ production › a push of HEAD or a remote-only push from the default branch is production 111ms
   ✓ lost work › checkout without --, a forced switch and a forced branch delete keep their lost-work tier 348ms
   × lost work › checkout or restore --theirs/--ours of a conflicted path is not denied 167ms
   × context › decisions apply --by owner in the space form is a hard deny in a managed run 90ms
   × context › a worktree named for a Linear, Jira or issue-less FID with a live lock is workflow context 95ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts > lost work › checkout or restore --theirs/--ours of a conflicted path is not denied
AssertionError: expected { …(2) } to not deeply equal { …(2) }

Compared values have no visual difference.

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:702:71
    700|   ];
    701|   for (const command of conflicted) {
    702|     expect({ command, tier: verdictAt(worktree, command)?.tier }).not.…
       |                                                                       ^
    703|       command,
    704|       tier: "deny",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts > context › decisions apply --by owner in the space form is a hard deny in a managed run
AssertionError: expected { …(2) } to match object { …(2) }

- Expected
+ Received

  {
    "command": "bkit decisions apply --file=d.md --by owner --answer=Q1=A",
-   "verdict": {
-     "table": "hard",
-     "tier": "deny",
-   },
+   "verdict": null,
  }

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:731:64
    729|   writeActiveMarker();
    730|   for (const command of commands) {
    731|     expect({ command, verdict: verdictAt(worktree, command) }).toMatch…
       |                                                                ^
    732|       command,
    733|       verdict: { tier: "deny", table: "hard" },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts > context › a worktree named for a Linear, Jira or issue-less FID with a live lock is workflow context
AssertionError: expected { fid: 'eng-12-login', …(1) } to match object { fid: 'eng-12-login', …(1) }
(2 matching properties omitted from actual)

- Expected
+ Received

  {
    "fid": "eng-12-login",
    "verdict": {
-     "table": "hard",
-     "tier": "deny",
+     "tier": "ask",
    },
  }

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:746:63
    744|     const dir = addWorktree(fid, `feat/${fid}`);
    745|     writeLiveLock(fid);
    746|     expect({ fid, verdict: verdictAt(dir, "gh pr merge 1") }).toMatchO…
       |                                                               ^
    747|       fid,
    748|       verdict: { tier: "deny", table: "hard" },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 32 passed (35)
   Start at  08:37:06
   Duration  20.17s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-RmmDxY/junit.xml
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

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (35 tests | 2 failed) 183ms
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
   ✓ production tier › no verdict is ask unless production, chat and a prompting host 22ms
   ✓ consumer rules › bkit.guard production and refuseOnce join their tiers and the stricter tier wins 10ms
   ✓ consumer rules › a malformed bkit.guard falls back to the shipped tiers 26ms
   ✓ edit tiers › a shell redirect into a ledger file is a hard deny 1ms
   ✓ production › matching, wildcard and tag-glob refspecs and --follow-tags are production 3ms
   ✓ chained forms › a ledger shell write chained after a refused-once command stays a hard deny 4ms
   ✓ chained forms › an exported HUSKY=0 or a GIT_CONFIG_* hooksPath before git commit is a hard deny 1ms
   × production tier › gh release create and gh api writes to refs, merges or releases are production 4ms
   × edit tiers › a shell write to a live hook or permission file is a hard deny 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > production tier › gh release create and gh api writes to refs, merges or releases are production
AssertionError: expected [ { …(3) }, { …(3) }, { …(3) }, …(3) ] to deeply equal [ { …(3) }, { …(3) }, { …(3) }, …(3) ]

- Expected
+ Received

  [
    {
      "command": "gh release create v1.2.3",
      "table": undefined,
-     "tier": "ask",
+     "tier": null,
    },
    {
      "command": "gh api -X PUT repos/o/r/pulls/1/merge",
      "table": undefined,
-     "tier": "ask",
+     "tier": null,
    },
    {
      "command": "gh api --method POST repos/o/r/merges",
      "table": undefined,
-     "tier": "ask",
+     "tier": null,
    },
    {
      "command": "gh api repos/o/r/git/refs -f ref=refs/tags/v1.2.3 -f sha=abc",
      "table": undefined,
-     "tier": "ask",
+     "tier": null,
    },
    {
      "command": "gh api repos/o/r/git/tags --raw-field tag=v1.2.3",
      "table": undefined,
-     "tier": "ask",
+     "tier": null,
    },
    {
      "command": "gh api repos/o/r/releases --input body.json",
      "table": undefined,
-     "tier": "ask",
+     "tier": null,
    },
  ]

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:735:54
    733| it("production tier › gh release create and gh api writes to refs, mer…
    734|   for (const host of PROMPTING) {
    735|     expect(productionTiers(GH_WRITES, host, "chat")).toEqual(
       |                                                      ^
    736|       GH_WRITES.map((command) => ({ command, tier: "ask", table: undef…
    737|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > edit tiers › a shell write to a live hook or permission file is a hard deny
AssertionError: expected { host: 'claude', mode: 'chat', …(3) } to deeply equal { host: 'claude', mode: 'chat', …(3) }

- Expected
+ Received

  {
    "command": "sed -i '' 's/a/b/' .claude/settings.json",
    "host": "claude",
    "mode": "chat",
-   "table": "hard",
-   "tier": "deny",
+   "table": undefined,
+   "tier": "edit",
  }

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:768:85
    766|       for (const command of LIVE_FILE_WRITES) {
    767|         const verdict = classifyShell(command, host, ctx);
    768|         expect({ host, mode, command, tier: verdict?.tier, table: verd…
       |                                                                                     ^
    769|           host,
    770|           mode,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 33 passed (35)
   Start at  08:37:27
   Duration  278ms (tests 87%, setup 9%, transform 2%, import 1%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-RhHFPh/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
