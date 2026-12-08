Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1173-skip-gateguard-checklists-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 7 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › a shell write from a linked worktree into the main checkout keeps the edit verdict" | red | failure: expected undefined to be 'edit' // Object.is equality |
| 7 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/" | red | failure: expected true to be false // Object.is equality |
| 8 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › a shell move from tmp/ into an existing repo folder keeps the edit verdict and names the moved file" | red | failure: expected undefined to be 'edit' // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1173-skip-gateguard-checklists
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1173-skip-gateguard-checklists
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1173-skip-gateguard-checklists

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (51 tests | 3 failed) 218ms
   ✓ hold-once › an identical retry in the same session is allowed and marked retried 3ms
   ✓ hold-once › a different command or another session is refused again 2ms
   ✓ redactCommand › replaces tokens, KEY=value values and URL credentials 1ms
   ✓ hard tier › a --force-with-lease push is refused on every call 3ms
   ✓ hard tier › a --force-if-includes push is refused on every call 1ms
   ✓ hard tier › HUSKY=0, core.hooksPath, --no-verify and commit -n are refused 2ms
   ✓ hard tier › sudo and doas are refused 1ms
   ✓ hard tier › publish, gh repo delete, text ceiling raise and manage end are refused 1ms
   ✓ hard tier › root deletes and root chmod are refused 1ms
   ✓ refuse-once tier › recoverable git commands are refused once 2ms
   ✓ refuse-once tier › global installs, global git config, shared-stack commands and broad kills are refused once 1ms
   ✓ allow tier › git stash list and show are allowed anywhere 5ms
   ✓ allow tier › a bkit [skip ci] commit is not refused 2ms
   ✓ chained and wrapped forms keep their tier 2ms
   ✓ a command past the analysis limit is a hard deny with split advice 14ms
   ✓ a command past the parse deadline is refused once 1ms
   ✓ fetch tier › curl to an off-allowlist host is refused once 3ms
   ✓ secret tier › sending a .env file off the machine is a hard deny 1ms
   ✓ secret tier › a shell read of a .env file is refused once 6ms
   ✓ secret tier › a private-key content read is a hard deny on every host 2ms
   ✓ secret tier › an inline script or a grep pattern is not a file read; real reads still are 2ms
   ✓ secret tier › fixture commands that send .env values off the machine are hard denies 1ms
   ✓ lost-work tier › plain git restore and git clean are refused once, a forced clean is denied 1ms
   ✓ lost-work tier › one call checks each checkout once, however many places a cd leaves 1ms
   ✓ production tier › default-branch pushes, v* tags, gh pr merge and gh release delete are production 1ms
   ✓ production tier › a bare push with an unresolved branch and --all, --mirror or --tags are production 1ms
   ✓ production tier › a push to a feature branch that tracks main is refused once 54ms
   ✓ production tier › an empty DEFAULT_BRANCH render reads as main 4ms
   ✓ production tier › no verdict is ask unless production, chat and a prompting host 36ms
   ✓ edit tiers › a shell redirect into a ledger file is a hard deny 2ms
   ✓ edit tiers › a numbered-descriptor redirect into a ledger file is a hard deny 1ms
   ✓ chained forms › a ledger or live-file write after a refused-once or production command is a hard deny 8ms
   ✓ production › matching, wildcard and tag-glob refspecs and --follow-tags are production 5ms
   ✓ production tier › gh release create is production 3ms
   ✓ edit tiers › a shell write to a live hook or permission file is a hard deny 5ms
   ✓ chained forms › a shell write into a live hook or permission file is a hard deny 3ms
   ✓ edit tiers › a ledger or live-file write from a subfolder resolves against the checkout's top folder 3ms
   ✓ edit tiers › rm, unlink, truncate, shred, mv, cp, tee and dd of a ledger or live file are hard denies 13ms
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
   × scratch › a shell write from a linked worktree into the main checkout keeps the edit verdict 4ms
   × scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/ 2ms
   × scratch › a shell move from tmp/ into an existing repo folder keeps the edit verdict and names the moved file 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > scratch › a shell write from a linked worktree into the main checkout keeps the edit verdict
AssertionError: expected undefined to be 'edit' // Object.is equality

- Expected:
"edit"

+ Received:
undefined

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1082:25
    1080|   };
    1081|   const verdict = classifyShell("echo x > ../../src/a.ts", "claude", c…
    1082|   expect(verdict?.tier).toBe("edit");
       |                         ^
    1083| });
    1084|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1088:67
    1086|   const isScratchPath = isScratchPathOf();
    1087|   const { main, worktree } = linkedWorktree("scratch-main");
    1088|   expect(isScratchPath(path.join(main, "src", "a.ts"), worktree)).toBe…
       |                                                                   ^
    1089|   expect(isScratchPath(path.join(main, "tmp", "notes.md"), worktree)).…
    1090|   expect(isScratchPath(path.join(main, "elsewhere-notes.md"), worktree…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > scratch › a shell move from tmp/ into an existing repo folder keeps the edit verdict and names the moved file
AssertionError: expected undefined to be 'edit' // Object.is equality

- Expected:
"edit"

+ Received:
undefined

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1101:23
    1099|   fs.mkdirSync(path.join(repo, "tmp", "old"), { recursive: true });
    1100|   const moved = classifyShell("mv tmp/draft.ts src/", "claude", checko…
    1101|   expect(moved?.tier).toBe("edit");
       |                       ^
    1102|   expect(moved?.edits?.targets).toContain("src/draft.ts");
    1103|   const inside = classifyShell(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 48 passed (51)
   Start at  16:05:35
   Duration  315ms (tests 90%, setup 7%, transform 1%, import 1%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-zYk8kd/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
