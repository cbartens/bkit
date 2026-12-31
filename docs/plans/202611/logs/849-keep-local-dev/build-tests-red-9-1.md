Enforced: true
Red: 1
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 9, attempt 1

Plan: `docs/plans/202611/849-keep-local-dev-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 19 | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` "a second run of the land line after its landing reports the landing and exits 0" | red | failure: expected '\n[bkit-branches] gh-preflight: runti…' not to contain 'nothing landed' |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/close-squash.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/close-squash.integration.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/audits/workflows/close-squash.integration.test.ts (21 tests | 2 failed) 31236ms
   ❯ bkit-design.md local close squash (9)
     ✓ lands past another session's uncommitted edit to a file the close changes, and keeps the edit 1241ms
     ✓ the close JSON reports localDev blocked: edited-files and exits 0 1383ms
     ✓ a close that moves local dev under the main checkout runs one frozen install 1466ms
     ✓ lands without pushing local dev's own commits, and leaves local dev where it was 1369ms
     ✓ leaves the main checkout on its branch and moves only the dev pointer 1438ms
     ✓ keeps feat/{FID} and pushes nothing when the squash does not carry this run's doc 872ms
     ✓ commits only the squash and bookkeeping, never another session's staged doc 1412ms
     ✓ lands this run's doc and then removes the branch, leaving unrelated edits alone 1492ms
     × a second run of the land line after its landing reports the landing and exits 0 2352ms
   ❯ bkit-plan.md local close squash (9)
     ✓ lands past another session's uncommitted edit to a file the close changes, and keeps the edit 1435ms
     ✓ the close JSON reports localDev blocked: edited-files and exits 0 1440ms
     ✓ a close that moves local dev under the main checkout runs one frozen install 1479ms
     ✓ lands without pushing local dev's own commits, and leaves local dev where it was 1507ms
     ✓ leaves the main checkout on its branch and moves only the dev pointer 1379ms
     ✓ keeps feat/{FID} and pushes nothing when the squash does not carry this run's doc 923ms
     ✓ commits only the squash and bookkeeping, never another session's staged doc 1424ms
     ✓ lands this run's doc and then removes the branch, leaving unrelated edits alone 1803ms
     × a second run of the land line after its landing reports the landing and exits 0 2089ms
   ✓ bkit-design.md close with no issue (1)
     ✓ lands an issue-less run with a FID-only marker 889ms
   ✓ bkit-build.md held close (2)
     ✓ held close leaves origin refs unchanged, keeps the branch and worktree, releases the lock 1971ms
     ✓ held close records the rows, summary and worktree-only roadmap row 1869ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/close-squash.integration.test.ts > bkit-design.md local close squash > a second run of the land line after its landing reports the landing and exits 0
 FAIL  .bkit/core/engine/audits/workflows/close-squash.integration.test.ts > bkit-plan.md local close squash > a second run of the land line after its landing reports the landing and exits 0
AssertionError: expected '\n[bkit-branches] gh-preflight: runti…' not to contain 'nothing landed'

- Expected
+ Received

- nothing landed
+
+ [bkit-branches] gh-preflight: runtimeGithubCli=false (exit=1 err='  - The token in GH_TOKEN is invalid.')
+ [bkit-branches] git hooks skipped in the throwaway dev checkout — its declared minimum or full gate runs explicitly
+ [bkit-branches] squash of feat/999-close-squash onto origin/dev failed — nothing landed; feat/999-close-squash and its worktree kept: merge: feat/999-close-squash - not something we can merge
+

 ❯ .bkit/core/engine/audits/workflows/close-squash.integration.test.ts:311:48
    309|     const res = runClose(workflow, fx.repo, { json: true, cwd: fx.repo…
    310|
    311|     expect(`${res.stdout}\n${res.stderr}`).not.toContain("nothing land…
       |                                                ^
    312|     expect(res.status, res.stderr).toBe(0);
    313|     expect(JSON.parse(res.stdout)).toMatchObject({ canonicalRef: "orig…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 19 passed (21)
   Start at  18:24:46
   Duration  31.48s (tests 100%)

JUNIT report written to /tmp/bkit-test-report-bfHukY/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
