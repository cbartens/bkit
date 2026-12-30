Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202611/849-keep-local-dev-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 13 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an index lock in the main checkout logs git's own error text and reports blocked: git-refused" | red | failure: expected '' to match /local dev sync: git refused the fast-…/ |
| 13 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an edit in the way logs git's error text with the file name and reports blocked: edited-files" | red | failure: expected '' to match /local dev sync: git refused the fast-…/ |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/local-dev.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/local-dev.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/local-dev.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/local-dev.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/local-dev.test.ts (28 tests | 2 failed) 4632ms
   ❯ syncLocalDev (28)
     ✓ equal: local dev matches origin/dev, nothing moves 93ms
     ✓ behind with the main checkout on another branch moves only the dev ref 166ms
     ✓ behind with the main checkout on dev fast-forwards and runs the frozen install 152ms
     ✓ ahead: reports the count and a manual step, keeps local commits 109ms
     ✓ divergent: reports both counts and never moves 164ms
     ✓ a failed fetch reports unavailable: fetch-failed 82ms
     ✓ an open close PR reports pending and fetches nothing 112ms
     ✓ not-applicable for a runtime that cannot push dev and for a clone without local dev 192ms
     ✓ targets the fetched origin/dev tip, not the landed SHA, and says the work landed 206ms
     ✓ dev checked out in another worktree reports blocked: occupied 175ms
     ✓ an edit to a file the update changes reports blocked: edited-files and keeps the edit and index 170ms
     ✓ an ignored file at a path the update adds reports blocked: edited-files and stays byte for byte 173ms
     ✓ merge.autoStash=true with an edit in the way reports blocked: edited-files and stashes nothing 162ms
     ✓ merge.autoStash=true with an unrelated staged and unstaged file fast-forwards and keeps both texts 164ms
     ✓ the occupied line says to put that checkout on another branch first 161ms
     ✓ the edited-files lines say to move the file aside, never to commit it 195ms
     ✓ an untracked file at a path the update adds reports blocked: edited-files 160ms
     ✓ an ignored file where the update needs a folder reports blocked: edited-files 161ms
     ✓ an untracked file where the update needs a folder reports blocked: edited-files 164ms
     ✓ an edit to an unrelated file still fast-forwards and keeps the edit 151ms
     ✓ a staged change to an unrelated file still fast-forwards and keeps the index 155ms
     ✓ a failed frozen install keeps fast-forwarded and names the re-run 145ms
     ✓ an exception inside the sync reports unavailable: internal and does not throw 134ms
     ✓ the routine debug-on-dev wording counts the run's replayed commits 177ms
     ✓ the routine failure-handover wording for edited-files 145ms
     ✓ two concurrent syncs in one clone end level and never move dev backwards 443ms
     × an index lock in the main checkout logs git's own error text and reports blocked: git-refused 164ms
     × an edit in the way logs git's error text with the file name and reports blocked: edited-files 154ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/local-dev.test.ts > syncLocalDev > an index lock in the main checkout logs git's own error text and reports blocked: git-refused
AssertionError: expected '' to match /local dev sync: git refused the fast-…/

- Expected:
/local dev sync: git refused the fast-forward: [\s\S]*index\.lock/

+ Received:
""

 ❯ .bkit/core/engine/commands/workflow/local-dev.test.ts:535:20
    533|     );
    534|     expect(devTip(clone)).toBe(before);
    535|     expect(r.logs).toMatch(/local dev sync: git refused the fast-forwa…
       |                    ^
    536|   });
    537|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/local-dev.test.ts > syncLocalDev > an edit in the way logs git's error text with the file name and reports blocked: edited-files
AssertionError: expected '' to match /local dev sync: git refused the fast-…/

- Expected:
/local dev sync: git refused the fast-forward: [\s\S]*src\.txt/

+ Received:
""

 ❯ .bkit/core/engine/commands/workflow/local-dev.test.ts:554:20
    552|     expect(devTip(clone)).toBe(before);
    553|     expect(read(clone, "src.txt")).toBe("my edit\n");
    554|     expect(r.logs).toMatch(/local dev sync: git refused the fast-forwa…
       |                    ^
    555|   });
    556| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 26 passed (28)
   Start at  05:54:32
   Duration  5.03s (tests 95%, import 3%, transform 2%)

JUNIT report written to /tmp/bkit-test-report-G2bpA8/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
