Enforced: true
Red: 1
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1148-local-build-quality-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/commands/ci/ci.test.ts` "run-start gates reject an uncommitted feature finding while HEAD still equals the start" | red | failure: expected [ +0, +0 ] to deeply equal [ 1, 1 ] |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/ci/ci.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/ci/ci.test.ts

```

## Runner output — `.bkit/core/engine/commands/ci/ci.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/ci/ci.test.ts


 RUN  v5.1.0 .

 ❯ .bkit/core/engine/commands/ci/ci.test.ts (105 tests | 1 failed) 14966ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 497ms
     ✓ names each net-new and worsened finding in the log and the JSON 218ms
     ✓ fails on a net score rise with no net count change 219ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 216ms
     ✓ treats a net score at or below 0.001 as float noise 213ms
     ✓ passes when the change only resolves findings 211ms
     ✓ compares the base commit's tree against the working-tree top, even when run from a subdirectory 212ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ skips (exit 0) when the base ref is not present locally, without running slop-scan 57ms
     ✓ skips (exit 0) when the base resolves to HEAD 59ms
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 256ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 100ms
     ✓ falls back to HEAD on a single-commit repo, which then skips as base-is-head 47ms
     ✓ is a usage error outside a git repository 3ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 244ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 225ms
     ✓ exits 4 on a dropped net field instead of silently passing 216ms
     ✓ exits 4 on no summary instead of silently passing 213ms
     ✓ exits 4 on output that is not JSON instead of silently passing 216ms
     ✓ exits 5 when the base worktree cannot be created 78ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 462ms
   ✓ slop-scan resolution and summary reading (2)
     ✓ uses slop-scan from PATH, else npx --no-install 7ms
     ✓ gates on the net figures only 0ms
   ✓ netNewFindings (4)
     ✓ drops a line shift: one added and one resolved for the same file and rule 0ms
     ✓ cancels the shifted finding by message and keeps the new one 0ms
     ✓ reads repo-scoped changes, which have no path 0ms
     ✓ is empty for a report with no change lists, or not JSON 0ms
   ❯ bkit ci slop — real slop-scan (6)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 1786ms
     × run-start gates reject an uncommitted feature finding while HEAD still equals the start 825ms
     ✓ a genuinely new finding fails the gate 266ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 261ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 267ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 260ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 638ms
   ✓ bkit ci prose — file selection (7)
     ✓ keeps tracked ignored prose and unusual filenames, skipping deleted tracked files 43ms
     ✓ walks standalone consumers without entering nested repositories 1ms
     ✓ walks standalone consumers even when git is unavailable 1ms
     ✓ does not follow a directory symlink replacing tracked prose 35ms
     ✓ defaults to every markdown file outside node_modules 30ms
     ✓ a one-level glob does not descend; ** does; each file once across globs 31ms
     ✓ globToRegExp: * and ? stay within one folder, **/ spans zero or more 0ms
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 205ms
     ✓ explicit globs can select ignored prose and nested checkout files 166ms
     ✓ fails closed when the git index cannot be read 44ms
     ✓ fails closed when a selected prose source cannot be read 38ms
     ✓ fails when vale is not installed 34ms
     ✓ runs vale on exactly the selected files and passes on its exit 0 163ms
     ✓ fails (exit 1) when vale reports alerts 147ms
     ✓ exits 6 on a vale runtime error 153ms
     ✓ skips with exit 0 when no file matches 41ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 166ms
     ✓ falls back to vale sync when the main worktree has none 152ms
     ✓ fails when vale sync cannot restore the required styles 151ms
   ✓ bkit ci skip-token (3)
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 90ms
     ✓ exits 1 with a null token when the message carries none; --ref reads another commit 61ms
     ✓ is a usage error when the commit cannot be read 48ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 0 when the push adds docs, the FID's logs in any month and ledgers only 75ms
     ✓ exits 1 naming the code file, whatever the commit message says 71ms
     ✓ exits 1 when the remote head is not an ancestor (a rewritten PR head) 81ms
     ✓ exits 1 on an all-zero remote head and on a branch that is not feat/{FID} 59ms
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 140ms
     ✓ exits 7 when a commit cannot be read 54ms
   ✓ bkit ci min-push (44)
     ✓ exits 0 when every changed file is a plan log or a ledger 74ms
     ✓ exits 1 naming the files outside, whatever the commit message says 74ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 133ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 90ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 76ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 145ms
     ✓ a top-level glob in the setting does not reach into folders 71ms
     ✓ a push that changes no files is not proven a min push 68ms
     ✓ exits 7 when a commit or its base cannot be read 71ms
     ✓ exits 0 when every changed file is an audit report under docs/audits 72ms
     ✓ exits 0 when an audit template changes only below its bkit:end, and says why 81ms
     ✓ refuses an audit template that changes a line above its bkit:end, beside one changed only below its bkit:end 89ms
     ✓ refuses an audit template that changes lines on both sides of its bkit:end, beside one changed only below its bkit:end 88ms
     ✓ refuses an audit template whose bkit:end line itself changes, beside one changed only below its bkit:end 90ms
     ✓ refuses an audit template that is new at the pushed commit, beside one changed only below its bkit:end 84ms
     ✓ refuses an audit template that is deleted at the pushed commit, beside one changed only below its bkit:end 87ms
     ✓ refuses an audit template renamed at the pushed commit, beside one changed only below its bkit:end 91ms
     ✓ refuses an audit template that gains a second bkit:end line, beside one changed only below its bkit:end 90ms
     ✓ refuses docs/templates/bkit-plan.md changed only below its bkit:end, beside an audit template changed only below 80ms
     ✓ refuses docs/templates/sub/bkit-audit-x.md changed only below its bkit:end, beside an audit template changed only below 82ms
     ✓ --update exits 0 when the update changes only an audit template's project section, and logs the template once 102ms
     ✓ --update exits 1 and lists only the code file when a project-section edit ships beside a code file 103ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 109ms
     ✓ --target=main refuses a change to an audit template's project section only 131ms
     ✓ --target=main accepts a plans-only range 89ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 128ms
     ✓ --target=main accepts a range that looks empty against origin/dev and adds no audit file 110ms
     ✓ --target=main is not proven a min push when origin/main does not resolve 77ms
     ✓ without --target, an audit-only range is still a min push 81ms
     ✓ --target=main refuses an audit template's project section even when minPushPaths matches docs/** 105ms
     ✓ --target=main refuses a docs/audits file whose name has non-ASCII characters 99ms
     ✓ --target=main refuses an audit template project section already on origin/dev when its managed block also changed since origin/main 126ms
     ✓ --target=main refuses an audit template new to main whose project section was edited on origin/dev 131ms
     ✓ --target=main refuses a new audit template with no bkit markers even when minPushPaths matches docs/** 102ms
     ✓ --target=main refuses an audit template edit when a second end marker sits in its project section 102ms
     ✓ --target=main refuses a CRLF audit template edit even when minPushPaths matches docs/** 108ms
     ✓ --target=main refuses an audit template new to main whose project section sits below a duplicated bkit:end marker 125ms
     ✓ --target=main still compares only the project section of a template whose block parses at both sides 103ms
     ✓ --target=main is not proven a min push when a changed audit template cannot be read at the pushed commit 135ms
     ✓ --target=main refuses a docs/audits change when a local branch named origin/main shadows the remote-tracking ref 94ms
     ✓ --target=main refuses a docs/audits change when a local tag named origin/main shadows the remote-tracking ref 94ms
     ✓ --target=main is not proven a min push when only a local branch named origin/main exists 77ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 171ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 174ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/ci/ci.test.ts > bkit ci slop — real slop-scan > run-start gates reject an uncommitted feature finding while HEAD still equals the start
AssertionError: expected [ +0, +0 ] to deeply equal [ 1, 1 ]

- Expected
+ Received

  [
-   1,
-   1,
+   0,
+   0,
  ]

 ❯ .bkit/core/engine/commands/ci/ci.test.ts:688:53
    686|         { ...changed, output: changed.err },
    687|       ];
    688|       expect(outcomes.map((result) => result.code)).toEqual([1, 1]);
       |                                                     ^
    689|       for (const outcome of outcomes) {
    690|         expect(outcome.result).toMatchObject({ verdict: "FAIL", exitCo…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 104 passed (105)
   Start at  22:34:52
   Duration  15.20s (tests 99%, import 1%)

JUNIT report written to <temp>/bkit-test-report-jV7QBy/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
