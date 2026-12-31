Enforced: true
Red: 6
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202611/849-keep-local-dev-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 12 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an ignored file at a path the update adds reports blocked: edited-files and stays byte for byte" | red | failure: expected 'from dev\n' to be 'mine\n' // Object.is equality |
| 12 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > merge.autoStash=true with an edit in the way reports blocked: edited-files and stashes nothing" | red | failure: expected 'fast-forwarded' to be 'blocked' // Object.is equality |
| 12 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > merge.autoStash=true with an unrelated staged and unstaged file fast-forwards and keeps both texts" | red | failure: expected 'testing v0' to be 'my staged text' // Object.is equality |
| 12 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > the occupied line says to put that checkout on another branch first" | red | failure: expected 'Local dev: not moved — 1 behind; dev …' to be 'Local dev: not moved — 1 behind; dev …' // Object.is equality |
| 12 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > the edited-files lines say to move the file aside, never to commit it" | red | failure: expected 'Local dev: not moved — 1 behind; an u…' to be 'Local dev: not moved — 1 behind; an u…' // Object.is equality |
| 12 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an edit to a file the update changes reports blocked: edited-files and keeps the edit and index" | red | failure: expected 'Local dev: not moved — 1 behind; an u…' to contain 'an uncommitted or ignored file is in …' |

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

 ❯ .bkit/core/engine/commands/workflow/local-dev.test.ts (24 tests | 6 failed) 4402ms
   ❯ syncLocalDev (24)
     ✓ equal: local dev matches origin/dev, nothing moves 104ms
     ✓ behind with the main checkout on another branch moves only the dev ref 181ms
     ✓ behind with the main checkout on dev fast-forwards and runs the frozen install 165ms
     ✓ ahead: reports the count and a manual step, keeps local commits 118ms
     ✓ divergent: reports both counts and never moves 156ms
     ✓ a failed fetch reports unavailable: fetch-failed 79ms
     ✓ an open close PR reports pending and fetches nothing 119ms
     ✓ not-applicable for a runtime that cannot push dev and for a clone without local dev 202ms
     ✓ targets the fetched origin/dev tip, not the landed SHA, and says the work landed 205ms
     ✓ dev checked out in another worktree reports blocked: occupied 175ms
     × an edit to a file the update changes reports blocked: edited-files and keeps the edit and index 175ms
     × an ignored file at a path the update adds reports blocked: edited-files and stays byte for byte 169ms
     × merge.autoStash=true with an edit in the way reports blocked: edited-files and stashes nothing 212ms
     × merge.autoStash=true with an unrelated staged and unstaged file fast-forwards and keeps both texts 228ms
     × the occupied line says to put that checkout on another branch first 198ms
     × the edited-files lines say to move the file aside, never to commit it 221ms
     ✓ an untracked file at a path the update adds reports blocked: edited-files 188ms
     ✓ an edit to an unrelated file still fast-forwards and keeps the edit 171ms
     ✓ a staged change to an unrelated file still fast-forwards and keeps the index 176ms
     ✓ a failed frozen install keeps fast-forwarded and names the re-run 170ms
     ✓ an exception inside the sync reports unavailable: internal and does not throw 135ms
     ✓ the routine debug-on-dev wording counts the run's replayed commits 181ms
     ✓ the routine failure-handover wording for edited-files 170ms
     ✓ two concurrent syncs in one clone end level and never move dev backwards 499ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 6 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/local-dev.test.ts > syncLocalDev > an edit to a file the update changes reports blocked: edited-files and keeps the edit and index
AssertionError: expected 'Local dev: not moved — 1 behind; an u…' to contain 'an uncommitted or ignored file is in …'

Expected: "an uncommitted or ignored file is in the way of the update"
Received: "Local dev: not moved — 1 behind; an uncommitted edit touches a file the update changes. Commit or move it, then run bkit branches sync-dev."

 ❯ .bkit/core/engine/commands/workflow/local-dev.test.ts:252:20
    250|     expect(r.state).toBe("blocked");
    251|     expect(r.reason).toBe("edited-files");
    252|     expect(r.line).toContain("an uncommitted or ignored file is in the…
       |                    ^
    253|     expect(devTip(clone)).toBe(before);
    254|     expect(read(clone, "src.txt")).toBe("working edit\n");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/local-dev.test.ts > syncLocalDev > an ignored file at a path the update adds reports blocked: edited-files and stays byte for byte
AssertionError: expected 'from dev\n' to be 'mine\n' // Object.is equality

- Expected
+ Received

- mine
+ from dev


 ❯ .bkit/core/engine/commands/workflow/local-dev.test.ts:268:36
    266|     const r = await sync(clone);
    267|
    268|     expect(read(clone, "new.txt")).toBe("mine\n");
       |                                    ^
    269|     expect(devTip(clone)).toBe(before);
    270|     expect(r.state).toBe("blocked");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/local-dev.test.ts > syncLocalDev > merge.autoStash=true with an edit in the way reports blocked: edited-files and stashes nothing
AssertionError: expected 'fast-forwarded' to be 'blocked' // Object.is equality

Expected: "blocked"
Received: "fast-forwarded"

 ❯ .bkit/core/engine/commands/workflow/local-dev.test.ts:284:21
    282|     const r = await sync(clone);
    283|
    284|     expect(r.state).toBe("blocked");
       |                     ^
    285|     expect(r.reason).toBe("edited-files");
    286|     expect(read(clone, "src.txt")).toBe("my edit\n");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/local-dev.test.ts > syncLocalDev > merge.autoStash=true with an unrelated staged and unstaged file fast-forwards and keeps both texts
AssertionError: expected 'testing v0' to be 'my staged text' // Object.is equality

Expected: "my staged text"
Received: "testing v0"

 ❯ .bkit/core/engine/commands/workflow/local-dev.test.ts:305:56
    303|     expect(sha(clone)).toBe(devTip(origin));
    304|     expect(read(clone, "src.txt")).toBe("code v0\nlanded\n");
    305|     expect(git(clone, "show", ":docs/testing.md").out).toBe("my staged…
       |                                                        ^
    306|     expect(read(clone, "docs/testing.md")).toBe("my unstaged text\n");
    307|     expect(git(clone, "stash", "list").out).toBe("");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/local-dev.test.ts > syncLocalDev > the occupied line says to put that checkout on another branch first
AssertionError: expected 'Local dev: not moved — 1 behind; dev …' to be 'Local dev: not moved — 1 behind; dev …' // Object.is equality

Expected: "Local dev: not moved — 1 behind; dev is checked out in /tmp/bkit-branches-local-occupied-line-wt-h1BXCj/wt. Run bkit branches sync-dev once that checkout is on another branch."
Received: "Local dev: not moved — 1 behind; dev is checked out in /tmp/bkit-branches-local-occupied-line-wt-h1BXCj/wt. Run bkit branches sync-dev there or after it is free."

 ❯ .bkit/core/engine/commands/workflow/local-dev.test.ts:319:20
    317|
    318|     expect(r.reason).toBe("occupied");
    319|     expect(r.line).toBe(
       |                    ^
    320|       `Local dev: not moved — 1 behind; dev is checked out in ${other}…
    321|         "Run bkit branches sync-dev once that checkout is on another b…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/local-dev.test.ts > syncLocalDev > the edited-files lines say to move the file aside, never to commit it
AssertionError: expected 'Local dev: not moved — 1 behind; an u…' to be 'Local dev: not moved — 1 behind; an u…' // Object.is equality

Expected: "Local dev: not moved — 1 behind; an uncommitted or ignored file is in the way of the update. Move it aside, then run bkit branches sync-dev."
Received: "Local dev: not moved — 1 behind; an uncommitted edit touches a file the update changes. Commit or move it, then run bkit branches sync-dev."

 ❯ .bkit/core/engine/commands/workflow/local-dev.test.ts:334:24
    332|
    333|     expect(plain.reason).toBe("edited-files");
    334|     expect(plain.line).toBe(
       |                        ^
    335|       "Local dev: not moved — 1 behind; an uncommitted or ignored file…
    336|         "Move it aside, then run bkit branches sync-dev.",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯


 Test Files  1 failed (1)
      Tests  6 failed | 18 passed (24)
   Start at  05:20:58
   Duration  4.86s (tests 93%, import 3%, transform 3%, setup 1%)

JUNIT report written to /tmp/bkit-test-report-JWSM5Z/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
