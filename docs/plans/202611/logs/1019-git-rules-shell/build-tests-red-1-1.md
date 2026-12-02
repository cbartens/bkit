Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202611/1019-git-rules-shell-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` "the open-PR block names bkit branches push, not a raw git push" | red | failure: expected '[pre-push] Add a clean trigger commit…' to contain 'pnpm bkit branches push --mode=feature' |
| 1 | `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` "the full-page PR lookup block names bkit branches push, not a raw git push" | red | failure: expected '[pre-push] Add a clean trigger commit…' to contain 'pnpm bkit branches push --mode=feature' |
| 1 | `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` "the dev-push block names bkit branches push, not a raw git push" | red | failure: expected '[pre-push] Add a clean trigger commit…' to contain 'pnpm bkit branches push --mode=feature' |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1019-git-rules-shell
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1019-git-rules-shell
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1019-git-rules-shell

 ❯ .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts (156 tests | 6 failed) 277709ms
   ✓ .husky/pre-push delete-only push (6)
     ✓ .bkit/templates/.husky/pre-push: every ref deleted → exits 0 without running a gate 126ms
     ✓ .bkit/templates/.husky/pre-push: a delete mixed with an update → gates still run 548ms
     ✓ .bkit/templates/.husky/pre-push: empty stdin → gates still run 534ms
     ✓ .husky/pre-push: every ref deleted → exits 0 without running a gate 120ms
     ✓ .husky/pre-push: a delete mixed with an update → gates still run 1169ms
     ✓ .husky/pre-push: empty stdin → gates still run 698ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 917ms
     ✓ .bkit/templates/.husky/pre-push: delete-only push → the early exit is logged, exit 0 60ms
     ✓ .bkit/templates/.husky/pre-push: first and last lines name the log 656ms
     ✓ .bkit/templates/.husky/pre-push: the hook body runs once 287ms
     ✓ .husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 356ms
     ✓ .husky/pre-push: delete-only push → the early exit is logged, exit 0 109ms
     ✓ .husky/pre-push: first and last lines name the log 841ms
     ✓ .husky/pre-push: the hook body runs once 721ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ annotated tag on a commit origin holds → exits 0 without running a gate 403ms
     ✓ tag delete alongside that tag → still skipped 490ms
     ✓ tag on a commit no origin branch holds → gates run 922ms
     ✓ tag pushed with a branch → gates run 1015ms
     ✓ release branch with the files of origin/dev → exits 0 without running a gate 488ms
     ✓ release branch and a tag, both already tested → still skipped 557ms
     ✓ branch with files no origin dev / main tip has → gates run 1142ms
     ✓ dev push with the files origin/dev already has → gates run 1296ms
     ✓ main push with the files origin/main already has → gates run 1087ms
     ✓ no origin dev / main ref fetched → a branch push gates 1110ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a release branch push 1570ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a tag-only push 1145ms
   ❯ .husky/pre-push CI-suppressor guard (16)
     ✓ .bkit/templates/.husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 2522ms
     × .bkit/templates/.husky/pre-push: the open-PR block names bkit branches push, not a raw git push 1692ms
     × .bkit/templates/.husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push 2430ms
     ✓ .bkit/templates/.husky/pre-push: HEAD without a token → the gates run 1751ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 2797ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 2296ms
     ✓ .bkit/templates/.husky/pre-push: no integration gate declared → the unit gate runs 1219ms
     ✓ .bkit/templates/.husky/pre-push: integration gate declared → it runs in place of the unit gate 1048ms
     ✓ .husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 1238ms
     × .husky/pre-push: the open-PR block names bkit branches push, not a raw git push 1984ms
     × .husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push 1189ms
     ✓ .husky/pre-push: HEAD without a token → the gates run 1220ms
     ✓ .husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 2450ms
     ✓ .husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 2062ms
     ✓ .husky/pre-push: no integration gate declared → the unit gate runs 1236ms
     ✓ .husky/pre-push: integration gate declared → it runs in place of the unit gate 1736ms
   ✓ .husky/pre-push tmp/ prune (6)
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 934ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 877ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 798ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 1125ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 868ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 1194ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 1732ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 1289ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 1574ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 1097ms
     ✓ .husky/pre-push: a gate fails → no disk prune 853ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 1946ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 926ms
     ✓ a stale register stops the push before any gate runs 1107ms
     ✓ bkit check fails → the push stops before any gate runs 727ms
     ✓ the dependency audit runs before any gate, when its script is present 1075ms
     ✓ no dependency-audit script → skipped, the gates still run 645ms
     ✓ no register script → skipped, the gates still run 510ms
   ✓ .husky/pre-push slop base (8)
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 817ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 1072ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 806ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 765ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 1162ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 900ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 922ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 798ms
   ✓ graphify register pre-push gate (18)
     ✓ push to dev, register stale → blocked, check-at ran on the pushed commit 28ms
     ✓ push to dev, register current → push goes on 26ms
     ✓ push to dev, graphify not installed → loud NOT-checked warning, push goes on 22ms
     ✓ push to another branch → no check, push goes on 515ms
     ✓ revert push to dev → no check, push goes on 322ms
     ✓ graphify not adopted → nothing runs 15ms
     ✓ branch with an open PR into dev, register stale → blocked, check-at on the pushed commit 422ms
     ✓ branch with an open PR into dev, register current → push goes on 407ms
     ✓ branch with no open PR → no check, push goes on 724ms
     ✓ branch push, gh not installed → loud NOT-checked warning, push goes on 248ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 786ms
     ✓ branch with an open PR, graphify not installed → loud NOT-checked warning naming the PR 702ms
     ✓ a push that does not update the checked-out branch → no PR lookup, no check 253ms
     ✓ revert push of a branch with an open PR → no check 245ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 1036ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 956ms
     ✓ .husky/pre-push: push to a feature branch → the register gate does not run 912ms
     ✓ .husky/pre-push: push of the checked-out branch with an open PR → the gate checks the pushed commit 1880ms
   ❯ .husky/pre-push min push (42)
     ✓ .bkit/templates/.husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 4930ms
     ✓ .bkit/templates/.husky/pre-push: a checked empty trigger uses minimum validation 3936ms
     ✓ .bkit/templates/.husky/pre-push: a remote code head without checked evidence still runs the full gate 2435ms
     ✓ .bkit/templates/.husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 4837ms
     ✓ .bkit/templates/.husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 2530ms
     ✓ .bkit/templates/.husky/pre-push: a code file in the push → the full gate 2967ms
     ✓ .bkit/templates/.husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 2511ms
     × .bkit/templates/.husky/pre-push: the dev-push block names bkit branches push, not a raw git push 2457ms
     ✓ .bkit/templates/.husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 3595ms
     ✓ .bkit/templates/.husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 3180ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 3249ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 2467ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 3021ms
     ✓ .bkit/templates/.husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 2621ms
     ✓ .bkit/templates/.husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 2422ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 2269ms
     ✓ .bkit/templates/.husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 2346ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 2895ms
     ✓ .bkit/templates/.husky/pre-push: code to dev with a clean head → not blocked, full gate 2524ms
     ✓ .husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 4103ms
     ✓ .husky/pre-push: a checked empty trigger uses minimum validation 3700ms
     ✓ .husky/pre-push: a remote code head without checked evidence still runs the full gate 2474ms
     ✓ .husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 3885ms
     ✓ .husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 2341ms
     ✓ .husky/pre-push: a code file in the push → the full gate 2285ms
     ✓ .husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 2568ms
     × .husky/pre-push: the dev-push block names bkit branches push, not a raw git push 2593ms
     ✓ .husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 2780ms
     ✓ .husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 2611ms
     ✓ .husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 3092ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 2278ms
     ✓ .husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 4353ms
     ✓ .husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 3410ms
     ✓ .husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 3184ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 2913ms
     ✓ .husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 2889ms
     ✓ .husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 2316ms
     ✓ .husky/pre-push: code to dev with a clean head → not blocked, full gate 2590ms
     ✓ .husky/pre-push: a min push skips bkit's dist and actionlint checks 2323ms
     ✓ .husky/pre-push: a code push still runs them 3178ms
     ✓ .husky/pre-push: a push to dev checks the commit pushed to dev, which wins over the branch commit 2525ms
     ✓ .husky/pre-push: a push with no dev or branch commit runs the dist check with no argument 2420ms
   ✓ .husky/pre-push direnv (11)
     ✓ trusted .envrc → the gate sees its variables 1542ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 635ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 453ms
     ✓ untrusted .envrc still prints the direnv allow line 715ms
     ✓ no .envrc → no direnv call 1172ms
     ✓ direnv not on PATH → gates run, no warning 1566ms
     ✓ CI set → no direnv call 672ms
     ✓ delete-only push through direnv exec → exit 0, no gate 597ms
     ✓ trusted .envrc → .bkit/.env tooling keys do not reach the gate 1667ms
     ✓ trusted .envrc → spaced and colon .bkit/.env keys do not reach the gate 2236ms
     ✓ no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it 2170ms
   ✓ the gate's vitest run (1)
     ✓ the gate's vitest run does not inherit BKIT_PRE_PUSH_LOGGED 3982ms
   ✓ .husky/pre-push PR conflict (16)
     ✓ open PR whose base conflicts → blocked before bkit check, names the file 4284ms
     ✓ open PR that merges cleanly → gates run, no message 4186ms
     ✓ no open PR → no fetch, gates run 3518ms
     ✓ gh not on PATH → warns, gates run 2303ms
     ✓ gh not on PATH → warns, gates run for both hook copies 2548ms
     ✓ base fetch fails → warns, gates run 3043ms
     ✓ dev push → no PR lookup 1936ms
     ✓ min push of a conflicting PR → blocked 3787ms
     ✓ BKIT_PR_CONFLICT_CHECK=false on a conflicting PR → no fetch, off line, gates run 3360ms
     ✓ open PR whose only conflict is a merge=union ledger → blocked 4489ms
     ✓ single-branch fetch refspec → checks the fetched base, no false block 3691ms
     ✓ fork PR with the same head branch name → ignored, gates run 3605ms
     ✓ shallow clone → no base fetch, warns, gates run 3561ms
     ✓ fork contributor's own PR with a skip-ci head → blocked by the CI-suppressor guard 3410ms
     ✓ full page of fork PRs with a skip-ci head → CI-suppressor guard does not read it as no open PR 2337ms
     ✓ fork PRs past gh's page limit → same-repo PR still found, conflict blocked 2975ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 6 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts > .husky/pre-push CI-suppressor guard > .bkit/templates/.husky/pre-push: the open-PR block names bkit branches push, not a raw git push
 FAIL  .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts > .husky/pre-push CI-suppressor guard > .husky/pre-push: the open-PR block names bkit branches push, not a raw git push
AssertionError: expected '[pre-push] Add a clean trigger commit…' to contain 'pnpm bkit branches push --mode=feature'

Expected: "pnpm bkit branches push --mode=feature"
Received: "[pre-push] Add a clean trigger commit and re-push:  git commit --allow-empty -m "chore: trigger CI" && git push"

 ❯ .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts:369:20
    367|       expect(r.status).toBe(1);
    368|       const hint = hintLine(r.stderr);
    369|       expect(hint).toContain("pnpm bkit branches push --mode=feature");
       |                    ^
    370|       expect(hint).not.toMatch(/&& git push/);
    371|     });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/6]⎯

 FAIL  .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts > .husky/pre-push CI-suppressor guard > .bkit/templates/.husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push
 FAIL  .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts > .husky/pre-push CI-suppressor guard > .husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push
AssertionError: expected '[pre-push] Add a clean trigger commit…' to contain 'pnpm bkit branches push --mode=feature'

Expected: "pnpm bkit branches push --mode=feature"
Received: "[pre-push] Add a clean trigger commit and re-push:  git commit --allow-empty -m "chore: trigger CI" && git push"

 ❯ .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts:379:20
    377|       expect(r.stderr).toContain("1000 open PRs share this head branch…
    378|       const hint = hintLine(r.stderr);
    379|       expect(hint).toContain("pnpm bkit branches push --mode=feature");
       |                    ^
    380|       expect(hint).not.toMatch(/&& git push/);
    381|     });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/6]⎯

 FAIL  .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts > .husky/pre-push min push > .bkit/templates/.husky/pre-push: the dev-push block names bkit branches push, not a raw git push
 FAIL  .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts > .husky/pre-push min push > .husky/pre-push: the dev-push block names bkit branches push, not a raw git push
AssertionError: expected '[pre-push] Add a clean trigger commit…' to contain 'pnpm bkit branches push --mode=feature'

Expected: "pnpm bkit branches push --mode=feature"
Received: "[pre-push] Add a clean trigger commit and re-push:  git commit --allow-empty -m "chore: trigger CI" && git push"

 ❯ .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts:1241:20
    1239|       expect(r.status).toBe(1);
    1240|       const hint = hintLine(r.stderr);
    1241|       expect(hint).toContain("pnpm bkit branches push --mode=feature");
       |                    ^
    1242|       expect(hint).not.toMatch(/&& git push/);
    1243|     });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/6]⎯


 Test Files  1 failed (1)
      Tests  6 failed | 150 passed (156)
   Start at  05:20:24
   Duration  278.18s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Tea43F/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
