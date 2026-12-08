Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 15, attempt 1

Plan: `docs/plans/202612/1143-guard-refuse-instead-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 48 | `.bkit/core/engine/install/local-asks.test.ts` "migrateLocalAsks › moves a git or curl ask the tiers do not decide" | red | failure: expected 'dropped' to be 'moved' // Object.is equality |
| 49 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "context › a shell delete of a manage active marker is a hard deny" | red | failure: expected { …(3) } to match object { …(3) } |
| 49 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "retry log › a shell truncate of retries.jsonl is a hard deny" | red | failure: expected { …(3) } to match object { …(3) } |
| 49 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "retry log › an edit-tool write to the manage marker or retries.jsonl is a hard deny, and a read is not" | red | failure: expected { …(2) } to deeply equal { …(2) } |

## Gaps

None.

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

 ❯ .bkit/core/engine/install/local-asks.test.ts (8 tests | 1 failed) 15ms
   ❯ migrateLocalAsks (8)
     ✓ migrateLocalAsks › drops git asks the tiers cover from .claude/settings.local.json 3ms
     ✓ migrateLocalAsks › moves stack-specific shell asks to bkit.guard.production 1ms
     ✓ migrateLocalAsks › rewrites Codex prompt rules and OpenCode local asks 2ms
     ✓ migrateLocalAsks › a second run changes nothing 2ms
     ✓ migrateLocalAsks › a failed package.json write leaves the local ask rows in place 1ms
     ✓ migrateLocalAsks › finds prompt rules in every .codex/rules/*.rules file and with extra keyword arguments 2ms
     ✓ migrateLocalAsks › a dry run writes nothing and returns every moved and kept entry 1ms
     × migrateLocalAsks › moves a git or curl ask the tiers do not decide 3ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/install/local-asks.test.ts > migrateLocalAsks > migrateLocalAsks › moves a git or curl ask the tiers do not decide
AssertionError: expected 'dropped' to be 'moved' // Object.is equality

Expected: "moved"
Received: "dropped"

 ❯ .bkit/core/engine/install/local-asks.test.ts:250:58
    248|     const action = (entry: string): string | undefined =>
    249|       result.moved.find((m) => m.entry === entry)?.action;
    250|     expect(action("Bash(git push origin production:*)")).toBe("moved");
       |                                                          ^
    251|     expect(action("Bash(curl -X POST https://deploy.example.com:*)")).…
    252|     expect(action("Bash(git reset:*)")).toBe("dropped");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  10:30:54
   Duration  107ms (setup 44%, tests 40%, transform 7%, import 5%, worker 4%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-UdcHKC/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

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

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts (39 tests | 3 failed) 20979ms
   ✓ context › a linked worktree whose FID holds a workflow lock is workflow context 79ms
   ✓ context › a live lock whose FID has no worktree makes the main checkout workflow context 74ms
   ✓ context › a live lock whose FID has a worktree leaves the main checkout a chat 73ms
   ✓ context › any manage active marker makes every checkout a managed run 84ms
   ✓ context › an unreadable manage active marker counts as a managed run 80ms
   ✓ context › a path segment that is not a canonical FID slug yields no FID 94ms
   ✓ context › inherited GIT_DIR, GIT_WORK_TREE and GIT_INDEX_FILE are stripped before git runs 115ms
   ✓ context › a failed context lookup falls back to chat in a feature worktree 73ms
   ✓ retry log › a retry from a linked worktree appends one 0600 line under the git common dir 75ms
   ✓ retry log › an active manage run gets the line in its inbox.jsonl 74ms
   ✓ retry log › a failed write leaves the retry running 74ms
   ✓ retry log › an unusable hold-once store lets the call run and records store-error 74ms
   ✓ retry log › two processes appending at once never interleave lines 100ms
   ✓ retry log › a refusal and its retry change no tracked file 89ms
   ✓ lost work › reset --hard over uncommitted work is a hard deny 165ms
   ✓ lost work › reset --hard on a clean feature worktree is allowed 87ms
   ✓ lost work › reset --hard on a clean main checkout is refused once 88ms
   ✓ lost work › a failed or timed-out git status check counts as at risk 8351ms
   ✓ lost work › branch -D is hard unless merged or pushed, then refused once 170ms
   ✓ lost work › single-file restore of a modified path is a hard deny 93ms
   ✓ lost work › a single-file restore or checkout counts as at risk when git status fails or times out 8246ms
   ✓ lost work › a forced git clean -x or -X counts as at risk on a clean tree 129ms
   ✓ feature worktree › plain git reset with nothing to lose runs 94ms
   ✓ feature worktree › git restore with nothing to lose runs 80ms
   ✓ feature worktree › git clean with nothing to lose runs 81ms
   ✓ feature worktree › git stash push with nothing to lose runs 93ms
   ✓ main checkout › a branch switch, stash push and plain reset, restore and clean are refused once 144ms
   ✓ context › decisions apply --by=owner is a hard deny in a managed run only 79ms
   ✓ lost work › worktree remove --force of a dirty linked worktree is a hard deny from a clean main checkout 106ms
   ✓ lost work › git -C into a dirty worktree keeps reset --hard a hard deny 179ms
   ✓ production › a push of HEAD or a remote-only push from the default branch is production 115ms
   ✓ lost work › checkout without --, a forced switch and a forced branch delete keep their lost-work tier 349ms
   ✓ lost work › checkout or restore --theirs/--ours of a conflicted path is not denied 293ms
   ✓ lost work › fixture rows for --theirs/--ours split on the unmerged state of every path under them 347ms
   ✓ context › decisions apply --by owner in the space form is a hard deny in a managed run 99ms
   ✓ context › a worktree named for a Linear, Jira or issue-less FID with a live lock is workflow context 135ms
   × context › a shell delete of a manage active marker is a hard deny 78ms
   × retry log › a shell truncate of retries.jsonl is a hard deny 81ms
   × retry log › an edit-tool write to the manage marker or retries.jsonl is a hard deny, and a read is not 138ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts > context › a shell delete of a manage active marker is a hard deny
AssertionError: expected { …(3) } to match object { …(3) }

- Expected
+ Received

  {
    "command": "rm /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-hooks-tmp-HC1kyz/bkit-guard-tiers-int-Gim2xm/repo/.git/bkit-outbox/manage/1100-parent/active",
    "cwd": "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-hooks-tmp-HC1kyz/bkit-guard-tiers-int-Gim2xm/repo/.worktrees/1143-demo",
-   "verdict": {
-     "id": "control-file-write",
-     "table": "hard",
-     "tier": "deny",
-   },
+   "verdict": null,
  }

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:855:66
    853|   for (const cwd of [worktree, repo]) {
    854|     for (const command of controlWrites(marker)) {
    855|       expect({ cwd, command, verdict: verdictAt(cwd, command) }).toMat…
       |                                                                  ^
    856|         cwd,
    857|         command,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts > retry log › a shell truncate of retries.jsonl is a hard deny
AssertionError: expected { …(3) } to match object { …(3) }

- Expected
+ Received

  {
    "command": "rm /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-hooks-tmp-HC1kyz/bkit-guard-tiers-int-VHFhVY/repo/.git/bkit-outbox/guard/retries.jsonl",
    "cwd": "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-hooks-tmp-HC1kyz/bkit-guard-tiers-int-VHFhVY/repo/.worktrees/1143-demo",
-   "verdict": {
-     "id": "control-file-write",
-     "table": "hard",
-     "tier": "deny",
-   },
+   "verdict": null,
  }

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:888:66
    886|   for (const cwd of [worktree, repo]) {
    887|     for (const command of controlWrites(retriesFile())) {
    888|       expect({ cwd, command, verdict: verdictAt(cwd, command) }).toMat…
       |                                                                  ^
    889|         cwd,
    890|         command,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts > retry log › an edit-tool write to the manage marker or retries.jsonl is a hard deny, and a read is not
AssertionError: expected { …(2) } to deeply equal { …(2) }

- Expected
+ Received

  {
    "blocked": [
      true,
-     true,
+     false,
    ],
    "file": "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-hooks-tmp-HC1kyz/bkit-guard-tiers-int-y6WrUW/repo/.git/bkit-outbox/manage/1100-parent/active",
  }

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:917:60
    915|   for (const file of [marker, retriesFile()]) {
    916|     // a hard deny holds on the identical retry
    917|     expect({ file, blocked: editBlocked(worktree, file) }).toEqual({
       |                                                            ^
    918|       file,
    919|       blocked: [true, true],

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 36 passed (39)
   Start at  10:30:54
   Duration  21.07s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-OLf1lF/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
