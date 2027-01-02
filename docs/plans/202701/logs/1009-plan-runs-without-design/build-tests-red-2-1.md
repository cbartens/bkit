Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202701/1009-plan-runs-without-design-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 3 | `.bkit/core/engine/commands/workflow/fids.test.ts` "fids design takes a finished design on origin/dev before a draft on disk" | red | failure: expected { code: +0, json: { …(11) }, err: '' } to match object { code: +0, json: { …(6) } } (6 matching properties omitted from actual) |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start for plan takes the design from origin/dev when local dev is behind" | red | failure: expected { route: 'go', askKind: null, …(75) } to match object { route: 'go', …(6) } (93 matching properties omitted from actual) |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/fids.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/fids.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/fids.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/fids.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/fids.test.ts (218 tests | 1 failed) 4598ms
   ✓ readIssueTracker (5)
     ✓ reads bkit.tracker.default github 10ms
     ✓ reads bkit.tracker.default linear 6ms
     ✓ reads bkit.tracker.default jira 5ms
     ✓ missing, invalid or unparseable falls back to none 15ms
     ✓ reads the main checkout's package.json from inside a linked worktree 36ms
   ✓ bkit fids check (33)
     ✓ tracker github, FID "341-three-runtimes" -> valid true, issueId "341" 3ms
     ✓ tracker github, FID "12-34-x" -> valid true, issueId "12" 1ms
     ✓ tracker linear, FID "abc-123-slug" -> valid true, issueId "ABC-123" 1ms
     ✓ tracker linear, FID "ABC-123-slug" -> valid true, issueId "ABC-123" 1ms
     ✓ tracker jira, FID "mba-7-slug" -> valid true, issueId "MBA-7" 1ms
     ✓ tracker jira, FID "MBA-7-slug" -> valid true, issueId "MBA-7" 1ms
     ✓ tracker jira, FID "ab2-7-slug" -> valid true, issueId "AB2-7" 1ms
     ✓ tracker none, FID "my-feature" -> valid true, issueId null 1ms
     ✓ tracker none, FID "a" -> valid true, issueId null 1ms
     ✓ tracker none, FID "341" -> valid true, issueId null 1ms
     ✓ tracker any, FID "341-x" -> valid true, issueId "341" 1ms
     ✓ tracker any, FID "abc-123-x" -> valid true, issueId "ABC-123" 1ms
     ✓ tracker any, FID "ab2-7-x" -> valid true, issueId "AB2-7" 1ms
     ✓ tracker github, FID "341" -> valid false, issueId null 1ms
     ✓ tracker github, FID "abc-1-x" -> valid false, issueId null 1ms
     ✓ tracker github, FID "341-Upper" -> valid false, issueId null 1ms
     ✓ tracker github, FID "x_y" -> valid false, issueId null 0ms
     ✓ tracker linear, FID "341-slug" -> valid false, issueId null 1ms
     ✓ tracker linear, FID "abc-x" -> valid false, issueId null 1ms
     ✓ tracker linear, FID "ab2-1-x" -> valid false, issueId null 1ms
     ✓ tracker jira, FID "m-7-slug" -> valid false, issueId null 0ms
     ✓ tracker jira, FID "2ab-7-slug" -> valid false, issueId null 1ms
     ✓ tracker jira, FID "341-slug" -> valid false, issueId null 1ms
     ✓ tracker none, FID "-leading-dash" -> valid false, issueId null 1ms
     ✓ tracker none, FID "has/slash" -> valid false, issueId null 1ms
     ✓ tracker none, FID "x_y" -> valid false, issueId null 1ms
     ✓ tracker any, FID "plain-slug" -> valid false, issueId null 1ms
     ✓ lowercases a linear FID in its output 1ms
     ✓ lowercases a jira FID in its output 0ms
     ✓ takes the tracker from package.json when --tracker is absent 10ms
     ✓ takes linear from package.json, lowercasing the key 5ms
     ✓ takes jira from package.json, lowercasing the key 4ms
     ✓ an unknown --tracker is a usage error 1ms
   ✓ bkit fids check --issue (15)
     ✓ check --issue="" accepts dev-ci-failures under github 1ms
     ✓ check --issue="" accepts dev-ci-failures under linear 1ms
     ✓ check --issue="" accepts dev-ci-failures under jira 1ms
     ✓ check --issue="" accepts any slug under every wired tracker, all-digit words included 2ms
     ✓ check --issue="" rejects a non-slug under every wired tracker 2ms
     ✓ check --tracker=any --issue="" applies the slug rule 1ms
     ✓ check --issue="#677" strips the # like find and resolve 1ms
     ✓ check --issue=N requires the FID to embed that same issue 1ms
     ✓ check --issue=650 requires the github shape and a github issue id 1ms
     ✓ check under none ignores --issue 1ms
     ✓ check takes the tracker from package.json with --issue="" 12ms
     ✓ fidProblem with --issue absent matches today 0ms
     ✓ fidProblem holds an issue-less FID to the slug rule and an issue's FID to its id 0ms
     ✓ ISSUE_LESS_FID is a slug with no all-digit word 1ms
     ✓ ISSUE_ID_PATTERNS match each tracker's issue id 0ms
   ✓ bkit fids parse (39)
     ✓ github: the marker wins over the branch 5ms
     ✓ linear: marker issue id and lowercased FID 4ms
     ✓ jira: marker issue key and lowercased FID 4ms
     ✓ none: the fid-only marker 4ms
     ✓ github: a malformed marker falls through to the branch 9ms
     ✓ linear: a malformed marker falls through to the branch 9ms
     ✓ jira: a malformed marker falls through to the branch 7ms
     ✓ none: a marker for another tracker is not this tracker's marker 3ms
     ✓ jira: a marker for another tracker is not this tracker's marker 3ms
     ✓ github: a marker for another tracker is not this tracker's marker 3ms
     ✓ linear: a marker for another tracker is not this tracker's marker 4ms
     ✓ github branch feat/341-three-runtimes with a feature row for its issue -> FID 341-three-runtimes, issueId "341" (linked) 8ms
     ✓ github branch feat/341 with a feature row for its issue -> FID 341, issueId "341" (linked) 8ms
     ✓ linear branch feat/abc-123-slug with a feature row for its issue -> FID abc-123-slug, issueId "ABC-123" (linked) 8ms
     ✓ jira branch feat/mba-7-slug with a feature row for its issue -> FID mba-7-slug, issueId "MBA-7" (linked) 8ms
     ✓ jira branch feat/ab2-7-slug with a feature row for its issue -> FID ab2-7-slug, issueId "AB2-7" (linked) 9ms
     ✓ github branch feat/341-three-runtimes with no feature row for its issue -> issue-less, FID 341-three-runtimes verbatim 7ms
     ✓ github branch feat/341 with no feature row for its issue -> issue-less, FID 341 verbatim 7ms
     ✓ linear branch feat/abc-123-slug with no feature row for its issue -> issue-less, FID abc-123-slug verbatim 8ms
     ✓ jira branch feat/mba-7-slug with no feature row for its issue -> issue-less, FID mba-7-slug verbatim 7ms
     ✓ github branch feat/upgrade-react-19 with no feature row for its issue -> issue-less, FID upgrade-react-19 verbatim 7ms
     ✓ linear branch feat/upgrade-react-19 with no feature row for its issue -> issue-less, FID upgrade-react-19 verbatim 8ms
     ✓ jira branch feat/upgrade-react-19 with no feature row for its issue -> issue-less, FID upgrade-react-19 verbatim 6ms
     ✓ none branch feat/anything-goes with no feature row for its issue -> issue-less, FID anything-goes verbatim 6ms
     ✓ github branch feat/abc-x with no feature row for its issue -> issue-less, FID abc-x verbatim 6ms
     ✓ github branch feat/dev-ci-failures with no feature row for its issue -> issue-less, FID dev-ci-failures verbatim 8ms
     ✓ linear branch feat/dev-ci-failures with no feature row for its issue -> issue-less, FID dev-ci-failures verbatim 8ms
     ✓ jira branch feat/dev-ci-failures with no feature row for its issue -> issue-less, FID dev-ci-failures verbatim 8ms
     ✓ a branch with no issues.jsonl at all is issue-less 8ms
     ✓ a feature row for another issue does not link, and a row for the same issue links any FID with it 14ms
     ✓ github branch "dev" -> exit 3 (is not feat/{FID}) 8ms
     ✓ github branch "feat/" -> exit 3 (is not a slug) 8ms
     ✓ github branch "feat/Upper-case" -> exit 3 (is not a slug) 8ms
     ✓ github branch "feat/Fix_CI" -> exit 3 (is not a slug) 7ms
     ✓ linear branch "feat/Fix_CI" -> exit 3 (is not a slug) 7ms
     ✓ jira branch "feat/fix_ci" -> exit 3 (is not a slug) 6ms
     ✓ none branch "feat/Fix_CI" -> exit 3 (is not a slug) 7ms
     ✓ needs --marker or --branch 1ms
     ✓ marker absent and no branch -> exit 3 4ms
   ✓ issue-less FID recovery (11)
     ✓ fromMarker returns issueId null for a FID-only marker under github 0ms
     ✓ fromMarker returns issueId null for a FID-only marker under linear 0ms
     ✓ fromMarker returns issueId null for a FID-only marker under jira 0ms
     ✓ fromMarker returns issueId null for a FID-only marker under none 0ms
     ✓ fromBranch returns issueId null for feat/dev-ci-failures under linear 0ms
     ✓ fromBranch returns issueId null for feat/dev-ci-failures under github 0ms
     ✓ fromBranch returns issueId null for feat/dev-ci-failures under jira 0ms
     ✓ a tracker-shaped marker or branch still parses as its issue 0ms
     ✓ a FID-only marker holding an all-digit word is not issue-less 0ms
     ✓ a malformed tracker marker does not fall back to the FID-only shape 0ms
     ✓ fids parse recovers an issue-less FID from the marker and from the branch 12ms
   ✓ fromBranch with the repo's known issue ids (4)
     ✓ links an embedded issue id the repo knows 0ms
     ✓ takes any slug verbatim as an issue-less FID when the id is not known 0ms
     ✓ refuses a non-slug suffix and a non-feat branch 0ms
     ✓ without known, a shape-less FID with an all-digit word is still refused (the auto path) 0ms
   ✓ featureIssueIds (2)
     ✓ collects the issue ids feature rows carry, per the tracker shape 1ms
     ✓ is empty with no issues.jsonl 0ms
   ✓ issueIdOf (1)
     ✓ matches auto's CI_DEV derivation (first numeric or team-number prefix, uppercased) 0ms
   ✓ bkit fids find (6)
     ✓ names the one feature logged for the issue (exit 0), never a longer issue number 15ms
     ✓ matches a Linear issue case-insensitively 10ms
     ✓ matches a Jira issue case-insensitively 10ms
     ✓ lists every feature when several are logged (exit 4) 10ms
     ✓ exits 1 when nothing is logged, or docs/plans does not exist 18ms
     ✓ ignores a non-month folder and a file named like a feature 10ms
   ❯ bkit fids design (9)
     ✓ finds the feature's design doc in the given bucket (exit 0) 11ms
     ✓ falls back to the newest bucket holding it when the given bucket has none 16ms
     ✓ falls back to the highest unpromoted design draft in logs when no promoted doc exists 12ms
     ✓ prefers a promoted design doc over an unpromoted draft and falls back to the newest draft bucket 21ms
     ✓ exits 1 for no design doc, another feature's doc, a plan only, or no docs/plans 34ms
     ✓ fids design returns its own design from origin/dev when local dev is behind 316ms
     ✓ fids design returns a linked design and a named audit path from origin/dev 81ms
     ✓ fids design keeps exit 1 and exit 7 when the file is nowhere, and reads dev without origin/dev 175ms
     × fids design takes a finished design on origin/dev before a draft on disk 80ms
   ✓ bkit fids parse --prompt-file (68)
     ✓ github reads "please do #12 today" as issue 12 37ms
     ✓ github reads "<id>12</id>" as issue 12 31ms
     ✓ github reads "<github_issue>12</github_issue>" as issue 12 29ms
     ✓ github reads "GitHub issue: #12" as issue 12 30ms
     ✓ github reads "ISSUE-12 needs work" as issue 12 28ms
     ✓ github reads "see o/r#12" as issue 12 33ms
     ✓ github reads "https://github.com/o/r/issues/12" as issue 12 28ms
     ✓ github reads "(#12)" as issue 12 30ms
     ✓ linear reads "<id>ABC-12</id>" as ABC-12 29ms
     ✓ linear reads "<linear_issue>ABC-12</linear_issue>" as ABC-12 29ms
     ✓ linear reads "Linear issue: ABC-12" as ABC-12 37ms
     ✓ linear reads "issue ABC-12" as ABC-12 31ms
     ✓ linear reads "ISSUE-ABC-12" as ABC-12 40ms
     ✓ linear reads "https://linear.app/acme/issue/ABC-12/some-title" as ABC-12 33ms
     ✓ linear reads "https://linear.app/acme/issue/abc-12/some-title" as ABC-12 35ms
     ✓ jira reads "issue PROJ2-7" as PROJ2-7 36ms
     ✓ jira reads "<id>PROJ2-7</id>" as PROJ2-7 32ms
     ✓ jira reads "<jira_issue>PROJ2-7</jira_issue>" as PROJ2-7 32ms
     ✓ jira reads "Jira issue: PROJ2-7" as PROJ2-7 30ms
     ✓ jira reads "ISSUE-PROJ2-7" as PROJ2-7 34ms
     ✓ jira reads "https://acme.atlassian.net/browse/PROJ2-7" as PROJ2-7 34ms
     ✓ github: "12" names no issue (source none) 28ms
     ✓ github: "fix it in 12 steps" names no issue (source none) 33ms
     ✓ github: "fix ABC-12" names no issue (source none) 28ms
     ✓ linear: "#12" names no issue (source none) 35ms
     ✓ jira: "https://github.com/o/r/issues/12" names no issue (source none) 29ms
     ✓ none: "#12 and ABC-12" names no issue (source none) 25ms
     ✓ an explicit form wins over a bare mention, with a warning naming the other 30ms
     ✓ github: "priority #1, then GitHub issue: #677" reads as issue 677 33ms
     ✓ github: "priority #1, then issue #677" reads as issue 677 34ms
     ✓ github: "priority #1, then <id>677</id>" reads as issue 677 35ms
     ✓ github: "priority #1, then https://github.com/o/r/issues/677" reads as issue 677 33ms
     ✓ github: "set color: #123456 for the header, see #677" reads as issue 677 35ms
     ✓ github: "header { background-color: #333; } and fix #677" reads as issue 677 29ms
     ✓ github: "fix #677 (UTF-8 output)" reads as issue 677 31ms
     ✓ github: a 3- or 6-digit #N outside a colour context stays an issue 49ms
     ✓ two bare mentions of different issues exit 8 and print them as ambiguous 32ms
     ✓ two explicit forms naming different issues exit 8 26ms
     ✓ linear with key ABC configured: "Migrate hashing to SHA-256 for ABC-12" reads as ABC-12 28ms
     ✓ linear with key abc configured: "fix ABC-12 (UTF-8 output)" reads as ABC-12 27ms
     ✓ jira with key PROJ2 configured: "Migrate hashing to SHA-256 for PROJ2-7" reads as PROJ2-7 33ms
     ✓ jira with key PROJ2 configured: "Linear issue: nope, Jira issue: PROJ2-7, UTF-8" reads as PROJ2-7 35ms
     ✓ linear with a team configured: a bare key of another prefix names no issue 34ms
     ✓ linear with an explicit form: the tag wins whatever the configured team 30ms
     ✓ linear with no key configured: a bare key names no issue, with a hint naming bkit.tracker.linear.team 56ms
     ✓ jira with no key configured: a bare key names no issue, with a hint naming bkit.tracker.jira.project 62ms
     ✓ linear with no key configured: a labelled key still counts 30ms
     ✓ jira with no key configured: a labelled key still counts 30ms
     ✓ github with origin O/r: "see https://github.com/other/repo/issues/9 and fix #677" reads as "677" 49ms
     ✓ github with origin O/r: "see https://github.com/Other/Repo/issues/9" reads as "" 43ms
     ✓ github with origin O/r: "see https://github.com/o/r/issues/9 and fix #677" reads as "9" 37ms
     ✓ github with origin O/r: "see https://github.com/O/R/issues/9 and fix #677" reads as "9" 31ms
     ✓ github with origin O/r: "see other/repo#9 and fix #677" reads as "677" 35ms
     ✓ github with origin O/r: "see other/repo#9" reads as "" 39ms
     ✓ github with origin O/r: "see o/r#9 and fix #677" reads as "9" 37ms
     ✓ github with origin O/r: "see O/R#9" reads as "9" 38ms
     ✓ linear with team ABC: "see https://linear.app/acme/issue/OPS-4/x and fix ABC-12" reads as "ABC-12" 33ms
     ✓ linear with team ABC: "see https://linear.app/acme/issue/OPS-4/x" reads as "" 32ms
     ✓ linear with team ABC: "see https://linear.app/acme/issue/abc-9/x and fix ABC-12" reads as "ABC-9" 31ms
     ✓ jira with {"site":"https://acme.atlassian.net/","project":"PROJ2"}: "see https://other.atlassian.net/browse/PROJ2-9 and fix PROJ2-7" reads as "PROJ2-7" 35ms
     ✓ jira with {"site":"https://acme.atlassian.net","project":"PROJ2"}: "see https://acme.atlassian.net/browse/OPS-9 and fix PROJ2-7" reads as "PROJ2-7" 33ms
     ✓ jira with {"site":"https://ACME.atlassian.net","project":"PROJ2"}: "see https://acme.atlassian.net/browse/PROJ2-9 and fix PROJ2-7" reads as "PROJ2-9" 32ms
     ✓ jira with {"site":"https://acme.atlassian.net"}: "see https://other.atlassian.net/browse/PROJ2-9" reads as "" 33ms
     ✓ jira with {"site":"https://acme.atlassian.net"}: "see https://acme.atlassian.net/browse/OPS-9" reads as "OPS-9" 35ms
     ✓ jira with {"project":"PROJ2"}: "see https://any.atlassian.net/browse/PROJ2-9 and fix PROJ2-7" reads as "PROJ2-9" 32ms
     ✓ a bare number with no issue prints a hint to write #N 32ms
     ✓ fidNamed: feat/ and docs/plans paths always count; a bare word only with a log folder 193ms
     ✓ a missing prompt file exits 7; --prompt-file with --branch is a usage error 18ms
   ✓ slugWords and mintFid (5)
     ✓ drops stopwords and all-digit words, keeps the first three in text order 1ms
     ✓ folds non-ASCII letters to ASCII and drops what cannot fold 0ms
     ✓ ignores URLs, tags and slash commands 0ms
     ✓ mints {issue}-{slug} from the title, else the prompt, else the workflow 0ms
     ✓ issue-less: the branch's last segment leads and does not count toward three words 0ms
   ✓ bkit fids resolve (12)
     ✓ 1. a FID the prompt names wins 36ms
     ✓ 2. the current feat/ branch, when it embeds the issue 60ms
     ✓ 2. an issue-less run takes any feat/ slug 35ms
     ✓ 3. a FID logged for the issue on origin/dev, even when the working tree lacks it 54ms
     ✓ 3. several FIDs logged for the issue exit 4 and list them 48ms
     ✓ 4. mints from the title file; a JSON file with a title key also works 61ms
     ✓ 4. a stopword-only title falls back to the prompt; non-ASCII titles fold 62ms
     ✓ 5. an issue-less mint a finished run used takes the next free suffix 46ms
     ✓ refuses (exit 9) to mint from the workflow name when the prompt holds only a bare number 35ms
     ✓ a bare number beside words still mints from the words; tracker none mints from the workflow 63ms
     ✓ 6. a FID that fails the format check exits 1 32ms
     ✓ a missing title or prompt file exits 7 19ms
   ✓ bkit fids plans (2)
     ✓ none: no plan file at all 22ms
     ✓ single: the plan; numbered files beside it are not plans 26ms
   ✓ bkit fids design --description-file --prompt-file (6)
     ✓ the issue's Parent design link wins; audit paths are listed in order 30ms
     ✓ a Parent design link can point to an unpromoted draft in logs 68ms
     ✓ a plan issue's Workstreams line lists the workstreams the plan covers 57ms
     ✓ no link: the feature's own design doc or highest unpromoted draft 46ms
     ✓ none: no link and no own design doc (exit 1, nulls); a named audit path must exist 86ms
     ✓ a missing description file exits 7 23ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/fids.test.ts > bkit fids design > fids design takes a finished design on origin/dev before a draft on disk
AssertionError: expected { code: +0, json: { …(11) }, err: '' } to match object { code: +0, json: { …(6) } }
(6 matching properties omitted from actual)

- Expected
+ Received

  {
    "code": 0,
    "json": {
      "month": "202607",
-     "parentPath": "docs/plans/202607/50-sync-design.md",
-     "parentPromoted": true,
+     "parentPath": "docs/plans/202607/logs/50-sync/design-v2-reviewed.md",
+     "parentPromoted": false,
      "parentSource": "fid",
-     "path": "docs/plans/202607/50-sync-design.md",
-     "promoted": true,
+     "path": "docs/plans/202607/logs/50-sync/design-v2-reviewed.md",
+     "promoted": false,
    },
  }

 ❯ .bkit/core/engine/commands/workflow/fids.test.ts:928:66
    926|     const { d } = behindRepo({ [finished]: "# ref\n" }, { [draft]: "# …
    927|     for (const argv of [[], ["--month=202607"]]) {
    928|       expect(await run(d, ["design", "--fid=50-sync", ...argv])).toMat…
       |                                                                  ^
    929|         code: 0,
    930|         json: {

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 217 passed (218)
   Start at  12:15:08
   Duration  4.95s (tests 96%, transform 2%, import 2%)

JUNIT report written to /tmp/bkit-test-report-0pvYzi/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (500 tests | 1 failed) 368534ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 110ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 328ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 60ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 115ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 61ms
     ✓ writes no limits for a workflow with no ask point 66ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 60ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 87ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 137ms
       ✓ a new run in the same chat gets its own session row 110ms
       ✓ names the host with no session field when the host sets no chat-id variable 65ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 85ms
       ✓ workflows start writes a session row with platform unknown when no host is found 88ms
       ✓ a run resumed in another host gets a second session row naming that host 97ms
     ✓ opens the next run after a finished one, and after another workflow's run 83ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 84ms
     ✓ design / plan / build / debug book in the current worktree 76ms
     ✓ refuses when the lock is live, writing no row 807ms
     ✓ the same session gets its own lock back; --lock-held and --token are refused 1240ms
     ✓ rejects an unknown workflow 93ms
     ✓ --branch is refused as an unknown flag (exit 2), taking no lock and making no worktree 114ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 129ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 57ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 53ms
     ✓ an OPEN decision of an earlier run never resurfaces 75ms
     ✓ an OPEN decision mid-build prints its header fields 53ms
     ✓ openDecision carries the Gate header 48ms
     ✓ openDecision carries the Source changed header 79ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 70ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 102ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 56ms
     ✓ openDecision gate is null without the header 59ms
     ✓ openDecision gate ignores a Gate line below the header 58ms
     ✓ reads Test attempt from a tests pause 60ms
   ✓ waiting question handovers (10)
     ✓ handover --post --question sets bkit:question and prints label transition 171ms
     ✓ handover --post without --question leaves bkit:question unset 106ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 135ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 98ms
     ✓ fail --post drops bkit:question when adding bkit:failed 112ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 365ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 146ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 228ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 998ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 282ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 72ms
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 138ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 286ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 728ms
     ✓ waiting locates the feature build from main for ship and debug 273ms
     ✓ waiting exits 0 for a completed or failed run 110ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 69ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 245ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 214ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 380ms
     ✓ waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again 79ms
     ✓ waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker 71ms
     ✓ waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid 95ms
     ✓ waiting keeps a later headless stop open after an earlier answered owner-pause in the same step 71ms
     ✓ waiting keeps a lowercase stop owner-answer open instead of treating it as answered 149ms
     ✓ waiting ignores broken symlinks and regular files in .worktrees while discovering sibling worktrees 92ms
     ✓ waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop 173ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 262ms
     ✓ waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing 60ms
     ✓ waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file 134ms
     ✓ waiting scrubs secrets and credential shapes from question output and summary file 69ms
     ✓ waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2 195ms
     ✓ waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak 100ms
     ✓ waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover 65ms
     ✓ waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak 160ms
     ✓ waiting detects and resumes question-handover pauses when the handover markdown file is absent 152ms
   ✓ bkit workflows handover (74)
     ✓ --push commits and pushes the record on the feature branch without a handover 162ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 182ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 179ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 167ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 134ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 63ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 77ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, and local dev follows 505ms
     ✓ --flush with nothing to record commits and pushes nothing 189ms
     ✓ --flush carries the named worktree's logs into the dev commit 496ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 397ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 520ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 484ms
     ✓ closePr titles the PR by the record it carries 505ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 11128ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1030ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1151ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 591ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 646ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 640ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 552ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 593ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 866ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11022ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 610ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 557ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 761ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 594ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 651ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 826ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 635ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 631ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 601ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 612ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 679ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 996ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 1131ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 1155ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 640ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 586ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 804ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 625ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 658ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 180ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 127ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 176ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 199ms
       ✓ --ref, no push → route stop, no message 123ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 183ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 678ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 944ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 605ms
     ✓ --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing 1058ms
     ✓ --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0 560ms
     ✓ --flush from a feature worktree emits localDev with the plain wording 512ms
     ✓ --flush via merged ship-failed PR emits localDev fast-forwarded 821ms
     ✓ --flush via unmerged ship-failed PR emits localDev pending and fetches nothing 544ms
     ✓ --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched 618ms
     ✓ abort-mode --push on a feature branch emits localDev null 252ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 595ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 559ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 599ms
     ✓ --push on dev never carries a row whose references name another feature 535ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 574ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1111ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 460ms
     ✓ --push commits in the named worktree, not the checkout it runs from 217ms
     ✓ rejects --push with --flush, and --flush outside ship 43ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 1286ms
     ✓ a failed run's new handover gets one failure-handover row 773ms
     ✓ a stale handover gets no failure-handover row and a new text gets one 611ms
     ✓ a new handover gets its failure-handover row when Git hides untracked files 180ms
     ✓ the push and the flush save the failure-handover row 1871ms
     ✓ a question-handover row carries the blob of its handover 191ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 56ms
     ✓ exits 12 when there is no versioned draft 75ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 76ms
     ✓ stamps the anchor from the runtime-resolved base commit 62ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 70ms
     ✓ promote copies the plan only 52ms
     ✓ rejects a workflow other than design or plan 38ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 95ms
     ✓ names the branch, not the remote-tracking ref, in each URL 89ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 283ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 129ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 91ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 95ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 346ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 107ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 346ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 164ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 116ms
     ✓ a second run's record does not let this FID's close commit 189ms
     ✓ record is present after workflows close and before the push 319ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 620ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 605ms
       ✓ a run closed by workflow-failed keeps no parked copy 560ms
       ✓ a run closed by workflow-done keeps no parked copy 588ms
       ✓ a FAILED run gets no row 605ms
       ✓ a DONE run gets no row 621ms
     ✓ failed handover from dev removes the record and keeps recorded paths 580ms
   ✓ bkit workflows input (68)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 71ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 95ms
     ✓ a run with no issue holds the prompt alone 69ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 168ms
     ✓ --plan is appended when the file exists and skipped when it does not 94ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 144ms
     ✓ workflows input keeps the text a conversion read 1802ms
     ✓ a comment newer than the converted plan keeps the earlier plan text and prints no converted key 206ms
     ✓ the kept plan section holds the plan's own Design and Audit Report headings 237ms
     ✓ a plan converted from the issue alone leaves the input without a plan section 191ms
     ✓ a deleted comment that quotes the plan heading does not come back as the plan section 165ms
     ✓ a plan that quotes its own input heading keeps its whole section 210ms
     ✓ a plan that quotes the plan heading below its criteria loses none of them in the plan check 153ms
     ✓ a missing prompt file exits 13 73ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 176ms
     ✓ a grill file that was never appended is appended once, after a blank line 90ms
     ✓ a workflow with no grill file writes exactly the sections 76ms
     ✓ the next input holds the failed run's handover word for word under a dated heading 168ms
     ✓ the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one 751ms
     ✓ the next input takes a ship handover that is only on origin/dev 172ms
     ✓ without a handover every input stays the same 396ms
     ✓ a build started again after a failed build gets the handover start moved aside 475ms
     ✓ a moved handover path through a file counts as missing 111ms
     ✓ the next input keeps the failed run's handover after a later stop that wrote none 489ms
     ✓ the next input leaves out the handover of a stop that the failed run resumed from 298ms
     ✓ a build input keeps the earlier plan section and picks its own handover 564ms
     ✓ the plan check of an input that holds handovers (5)
       ✓ takes no condition from a handover that quotes a Success Criteria section 223ms
       ✓ takes no condition from a handover that repeats an owner decision 251ms
       ✓ takes no condition from a handover that leaves a code block open 262ms
       ✓ still counts the conditions below a handover heading that a comment quotes 121ms
       ✓ names the input's own line number for an unreadable line below a handover 107ms
     ✓ the next input leaves out an earlier run's handover that was committed during the failed run 326ms
     ✓ the next input leaves out a handover when the failed run has no start row of its own 287ms
     ✓ the next input leaves out a stop's text that was copied to dev after the run failed 149ms
     ✓ the next input takes the failed run's own handover from origin/dev 202ms
     ✓ the next input holds the handover that workflows handover recorded 785ms
     ✓ the next input leaves out a handover that is a link out of the checkout 204ms
     ✓ the handover section says its quoted output is untrusted and does not override the owner 98ms
     ✓ the next input holds the handover of a run that failed before its start row 333ms
     ✓ the handover heading prints its row's time in one fixed form 282ms
     ✓ the next input keeps a failed run's handover when the runs after it never opened 599ms
     ✓ the next input obeys no Git settings from the feature's log folder 296ms
     ✓ reads and writes only files of the checkout (26)
       ✓ refuses a --plan that is a link 67ms
       ✓ refuses a --design that is a link 61ms
       ✓ refuses a --audit that is a link 62ms
       ✓ refuses a --plan that is a link to a missing file 76ms
       ✓ refuses a --plan in a linked folder outside the checkout 76ms
       ✓ refuses a --design in a linked folder outside the checkout 83ms
       ✓ refuses a --audit in a linked folder outside the checkout 83ms
       ✓ refuses a grill file that is a link 92ms
       ✓ refuses an earlier run's input file that is a link 264ms
       ✓ writes no input file through a link at its own path 59ms
       ✓ writes no input file into a log folder outside the checkout: the run folder 51ms
       ✓ writes no input file into a log folder outside the checkout: the logs folder 43ms
       ✓ writes no input file into a log folder outside the checkout: a missing target 47ms
       ✓ --fid without --file follows no linked run folder 102ms
       ✓ keeps linked folders that stay inside the checkout 73ms
       ✓ keeps a checkout that lies below a linked path 142ms
       ✓ keeps a worktree, and a log in another checkout than the working directory 91ms
       ✓ keeps a first run without a log folder and a plan that does not exist yet 123ms
       ✓ a --design path through a file does not exist 70ms
       ✓ a --audit path through a file does not exist 61ms
       ✓ a --plan path through a file is left out 76ms
       ✓ an earlier run's input path through a file counts as missing 281ms
       ✓ refuses a log folder path through a file: the run folder 115ms
       ✓ refuses a log folder path through a file: the logs folder 119ms
       ✓ refuses a log folder path through a file: the docs folder 131ms
       ✓ keeps Windows line ends as they are 95ms
   ✓ bkit workflows close --final-return (14)
     ✓ a build close re-observes local dev and adds its line to finalReturn 458ms
     ✓ a debug close re-observes local dev and adds its line to finalReturn 434ms
     ✓ a debug run in place on dev leaves the localDev report to its push 615ms
     ✓ a build close on a feature branch keeps its localDev line beside a left-over dev record 457ms
     ✓ a debug close on a feature branch keeps its localDev line beside a left-over dev record 409ms
     ✓ a held local-only build close skips syncLocalDev and emits localDev null 634ms
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 302ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 239ms
     ✓ puts each --line after the summary, in flag order 235ms
     ✓ refuses --final-return without --summary-file 42ms
     ✓ --summary prints the file and keeps a copy in --outbox 211ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 218ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 43ms
     ✓ a missing summary file exits 13 before anything is written 44ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 59ms
     ✓ a folder outside the outbox sessions folder is kept 50ms
     ✓ without --session-dir prints no sessionRemoved 47ms
   ✓ bkit workflows summary (17)
     ✓ passes publish into the summary input 26ms
     ✓ lists ship-failure rows from a run started before their removal 7ms
     ✓ counts an assumed item in an engine file once 17ms
     ✓ summary is FAIL when a plan task is not done 7ms
     ✓ summary is CONCERNS when a deferral was written 6ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 10ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 7ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 8ms
     ✓ summary recommends /bkit-debug on FAIL 11ms
     ✓ summary reports the last attempt 5ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 5ms
     ✓ a design summary carries the organised design's open questions 7ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 6ms
     ✓ ship rolls up choice rows written after a resumed ship run started 5ms
     ✓ ship rolls up the settled-question rows of an earlier plan run 5ms
     ✓ refuses a status file with no run of the workflow, and a missing one 1ms
     ✓ workflows summary marks a build from an unreviewed plan as CONCERNS 5ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 59ms
     ✓ a resumed start with another session keeps the run's first link 94ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 81ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 385ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 144ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 311ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 137ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 362ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 117ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 74ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 125ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 100ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 129ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 160ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 73ms
   ❯ bkit workflows start from the session prompt: design, plan and build (9)
     ✓ workflows start routes design across go ask and stop with held values and start comment 1514ms
     ✓ workflows start routes plan across go ask and stop with parent design audits and workstreams 1134ms
     × workflows start for plan takes the design from origin/dev when local dev is behind 721ms
     ✓ workflows start for plan prints one line only when no design was found 1185ms
     ✓ workflows start routes build across go ask and stop and exits 14 on open blockers 2443ms
     ✓ workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none 880ms
     ✓ workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid 928ms
     ✓ workflows start exits 80 with mcpStep on unavailable tracker reads and resumes from session files with add labels 676ms
     ✓ workflows start logs bkit-workflows diagnostics omits null behindDev advisories and recovers from corrupt start-state 1003ms
   ✓ bkit workflows start from the session prompt: debug and ship (5)
     ✓ workflows start routes debug across go ask and stop for branch selection and start modes 2778ms
     ✓ workflows start skips PR probe for debug on dev or main emits lockToken on exit 80 and reuses lockToken on open-pr 1768ms
     ✓ workflows start routes ship across go ask and stop creates outbox sets branch to shipBranch and releases lock on dev 3255ms
     ✓ workflows start chains two sequential ask turns in start-state and releases lockToken on post-lock fatal errors 1703ms
     ✓ workflows start emits uniform held-value keys in text and json across all five workflows 6537ms
   ✓ bkit workflows start prepares the worktree and opens the run (5)
     ✓ workflows start prepares the worktree and opens the run for every phase workflow 3250ms
     ✓ workflows start resolves a rebase conflict itself and exits 3 when the resolver refuses 2602ms
     ✓ workflows start releases the lock before the run opens and keeps it with its token after 1786ms
     ✓ workflows start resumes the open run and prints the step to continue at 1839ms
     ✓ workflows start commits dirty core ledgers before the worktree and pushes nothing 2487ms
   ✓ bkit workflows start — what the prepared run prints and keeps (15)
     ✓ workflows start sets debug on dev or main to LOCAL without a PR probe 1504ms
     ✓ workflows start takes debug's PR push mode and number from the probe 631ms
     ✓ workflows start prints the open decision of a resumed build 1186ms
     ✓ workflows start checks the language server and books in the prepared worktree 2940ms
     ✓ workflows start exits 3 with its reason outside a repository or without owner/repo 155ms
     ✓ workflows start commits dirty core ledgers before it makes the worktree 1979ms
     ✓ workflows start saves its lock token before the worktree and reuses it after an interruption 1574ms
     ✓ workflows start prints exactly its declared output keys in text and json 6152ms
     ✓ workflows start resumes a second call for every phase workflow without a second run 5691ms
     ✓ workflows start resumes a second call of an issue-less run under its first name and lock 3055ms
     ✓ workflows start keeps an issue-less debug run's name and lock across the --open-pr re-run 615ms
     ✓ workflows start names an issue-less run of its own for another prompt or another session 1620ms
     ✓ workflows start warns about a ship branch named for neither the FID nor the issue 1488ms
     ✓ workflows start warns and ships on when the Actions permissions cannot be read 1306ms
     ✓ workflows start judges a session blocker with no open field by its state 265ms
   ✓ bkit workflows start — the ship Step 1 comment (1)
     ✓ is posted once per run, also when a new session resumes it 1808ms
   ✓ bkit workflows start — the labels after a failed read (1)
     ✓ prints the fetched labels with the phase transition applied 594ms
   ✓ bkit workflows start — output contract and failures (9)
     ✓ prints parentFid and parentMonth as "" for a plan with no parent design 560ms
     ✓ tells the owner who holds the lock and since when on a held design start 381ms
     ✓ tells the owner who holds the lock and since when on a held plan start 347ms
     ✓ tells the owner who holds the lock and since when on a held build start 396ms
     ✓ tells the owner who holds the lock and since when on a held debug start 357ms
     ✓ tells the owner who holds the lock and since when on a held ship start 386ms
     ✓ tags a diagnostic line with the verb's prefix once 445ms
     ✓ refuses an invalid --open-pr before it takes the lock 99ms
     ✓ prints no route when the start fails 1061ms
   ✓ bkit workflows start — a refused worktree setup exits with the setup code (2)
     ✓ exits 3, not 7, when the setup refuses a main checkout already on feat/{fid} 437ms
     ✓ exits 3, not 13, while another setup holds the shared checkout 417ms
   ✓ bkit workflows start — answered branches and issue replies (24)
     ✓ workflows start ships the picked branch under its own feature and issue 969ms
     ✓ workflows start ships the picked branch when the other branch of the issue has a worktree 854ms
     ✓ workflows start takes the feature id from the answered branch when the prompt names a missing feature 1469ms
     ✓ workflows start opens the run of the answered branch, not of the missing one the prompt names 711ms
     ✓ workflows start refuses to ship a named branch when the feature's worktree is on another branch 654ms
     ✓ workflows start reads an option's own text and letter forms as that branch option 5148ms
     ✓ workflows start stops on the full Stop option of the branch question 462ms
     ✓ workflows start ships after a mistyped branch answer is corrected in the same session 1062ms
     ✓ workflows start asks again when a Linear or Jira reply is a bare number 1453ms
     ✓ workflows start takes a corrected issue answer after the first could not be read 844ms
     ✓ workflows start asks again when the issue reply names two issues 642ms
     ✓ workflows start reads no issue from a branch the answer did not pick, whatever its prefix 849ms
     ✓ workflows start takes the name given with the letter of Name another branch 2470ms
     ✓ workflows start reads an option letter in bold 2430ms
     ✓ workflows start reads a new answer after the picked branch belonged to another issue 958ms
     ✓ workflows start reads a new answer after the worktree setup refused the picked branch 1249ms
     ✓ workflows start drops an unread Linear issue on a new reply that picks none 540ms
     ✓ workflows start drops an unread GitHub issue on a new reply that names two 444ms
     ✓ workflows start reads the linear issue from the picked branch, whatever its prefix 4565ms
     ✓ workflows start reads the jira issue from the picked branch, whatever its prefix 4271ms
     ✓ workflows start reads the github issue from the picked branch, whatever its prefix 4740ms
     ✓ workflows start keeps a valid branch answer across an exit 80 and its re-run 1063ms
     ✓ workflows start reads a new answer when an exit 80 came before the other issue's branch was refused 1088ms
     ✓ workflows start reads a new answer when an exit 80 came before the worktree setup refused 1572ms
   ✓ bkit workflows start — branch words and ruled-out issue replies (4)
     ✓ workflows start stops ship when the prompt names dev or main without branch= 2679ms
     ✓ workflows start ships an existing branch the prompt names without a slash 3791ms
     ✓ workflows start asks again when the answer names more than one issue 4168ms
     ✓ workflows start does not take the issue an answer rules out 889ms
   ✓ bkit workflows start — words that only name the merge target (4)
     ✓ workflows start ships the feature branch for `into main` 680ms
     ✓ workflows start ships the feature branch for `onto dev` 778ms
     ✓ workflows start ships the feature branch for `into the dev branch` 724ms
     ✓ workflows start ships the feature branch for `and merge to main.` 788ms
   ✓ bkit workflows start — key-named branches and the edges of an issue reply (12)
     ✓ workflows start keeps the linear issue of the prompt when a branch has its key as its name 1915ms
     ✓ workflows start keeps the jira issue of the prompt when a branch has its key as its name 1886ms
     ✓ workflows start reads a reference followed only by `continue` 3749ms
     ✓ workflows start does not take a reference from inside the word `#101/#102` 385ms
     ✓ workflows start does not take a reference from inside the word `not:#101` 354ms
     ✓ workflows start does not take a reference from inside the word `!#101` 357ms
     ✓ workflows start does not take a reference from inside the word `!ENG-101` 385ms
     ✓ workflows start takes one whole reference in its wrapping and end punctuation 7024ms
     ✓ workflows start keeps the issue `/bkit-ship issue ENG-101 release-2` names on linear after a branch answer 828ms
     ✓ workflows start keeps the issue `/bkit-ship issue ENG-101 release-2` names on jira after a branch answer 784ms
     ✓ workflows start keeps the issue `/bkit-ship GitHub issue: 101 release-2` names on github after a branch answer 836ms
     ✓ workflows start keeps the issue `/bkit-ship ENG-101 release-2 fix/ENG-101` names on linear after a branch answer 898ms
   ✓ bkit workflows start — which branch an answer or a ship prompt picks (45)
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B, not feat/101-one` 1116ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `not feat/101-one` 1152ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B feat/101-one` 950ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B) feat/101-one` 981ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B. Use branch feat/101-one` 1047ms
     ✓ workflows start does not take the branch an answer rules out: debug `/bkit-debug #101 feat/101-one feat/101-two` answered `B, not feat/101-one` 832ms
     ✓ workflows start does not take the branch an answer rules out: debug `/bkit-debug #101 feat/101-one feat/101-two` answered `not feat/101-one` 886ms
     ✓ workflows start picks the branch for the answer `branch=feat/101-two` 839ms
     ✓ workflows start picks the branch for the answer `use `feat/101-two`.` 827ms
     ✓ workflows start picks the branch for the answer `Use branch feat/101-two — ship ships feat/101-two` 796ms
     ✓ workflows start picks the branch for the answer `B) Use branch feat/101-two — ship ships feat/101-two` 790ms
     ✓ workflows start ships after the refused answer dev is corrected in the same session 1080ms
     ✓ workflows start picks option B of plan `#101 #102` for the answer `B. continue` 734ms
     ✓ workflows start picks option B of ship `#101 feat/101-one feat/101-two` for the answer `B. continue` 858ms
     ✓ workflows start ignores a merge target that is not dev or main: `to staging` 740ms
     ✓ workflows start ignores a merge target that is not dev or main: `into staging` 795ms
     ✓ workflows start ignores a merge target that is not dev or main: `to the `staging` branch` 788ms
     ✓ workflows start ignores a merge target that is not dev or main: `and merge to production` 825ms
     ✓ workflows start ignores a merge target that is not dev or main: `feat/101-export-csv-report to staging` 811ms
     ✓ workflows start ships the feature branch when the prompt names only the issue key on linear 670ms
     ✓ workflows start ships the feature branch when the prompt names only the issue key on jira 629ms
     ✓ workflows start asks when a branch word stands in a sentence: `#101 not hotfix-login` 891ms
     ✓ workflows start asks when a branch word stands in a sentence: `#101, fix the docs first` 813ms
     ✓ workflows start ships `hotfix-login.` as the branch hotfix-login 769ms
     ✓ workflows start stops ship on `main.` 456ms
     ✓ workflows start ships the branch word next to the GitHub reference `issue #101` 726ms
     ✓ workflows start ships the branch word next to the GitHub reference `issue: #101` 740ms
     ✓ workflows start ships the branch word next to the GitHub reference `GitHub issue: 101` 734ms
     ✓ workflows start ships the branch word next to the GitHub reference `(GitHub issue: #101),` 721ms
     ✓ workflows start ships the branch word next to the GitHub reference `<id> 101 </id>` 784ms
     ✓ workflows start ships the branch word next to the GitHub reference `<github_issue>101</github_issue>` 788ms
     ✓ workflows start ships the branch word next to the GitHub reference `<github_issue> 101 </github_issue>` 785ms
     ✓ workflows start ships the branch word next to the linear reference `issue ENG-101` 724ms
     ✓ workflows start ships the branch word next to the linear reference `issue: ENG-101` 792ms
     ✓ workflows start ships the branch word next to the linear reference `Linear issue: ENG-101` 727ms
     ✓ workflows start ships the branch word next to the linear reference `<id>ENG-101</id>` 694ms
     ✓ workflows start ships the branch word next to the linear reference `<linear_issue> ENG-101 </linear_issue>` 808ms
     ✓ workflows start ships the branch word next to the jira reference `issue ENG-101` 808ms
     ✓ workflows start ships the branch word next to the jira reference `Jira issue: ENG-101` 838ms
     ✓ workflows start ships the branch word next to the jira reference `<id>ENG-101</id>` 876ms
     ✓ workflows start ships the branch word next to the jira reference `<jira_issue> ENG-101 </jira_issue>` 725ms
     ✓ workflows start asks when a sentence holds a longer reference or a bare label: `GitHub issue: 101 fix the docs first` 391ms
     ✓ workflows start asks when a sentence holds a longer reference or a bare label: `#101 issue hotfix-login` 424ms
     ✓ workflows start asks when a sentence holds a longer linear reference 374ms
     ✓ workflows start asks when a sentence holds a longer jira reference 342ms
   ✓ bkit workflows start — one rule for the branch words of a prompt (10)
     ✓ workflows start ships the picked branch outside the feature of the session's checkout 886ms
     ✓ workflows start ships a branch the prompt names outside the feature of the session's checkout 2120ms
     ✓ workflows start ships a wrapped or punctuated branch name with a slash 4434ms
     ✓ workflows start ignores a merge target with a slash 3626ms
     ✓ workflows start asks about a branch word after switch, change or set 2315ms
     ✓ workflows start ships a branch word next to a merge target 4793ms
     ✓ workflows start ignores a merge target with a slash in its name 3608ms
     ✓ workflows start asks when the prompt rules out a branch with a slash in its name 4538ms
     ✓ workflows start ships a branch with a slash named in quotes or with end punctuation 5441ms
     ✓ workflows start reads origin/ before a branch name as that branch 3821ms
   ✓ bkit workflows start — switch, change and set as nouns (3)
     ✓ workflows start keeps the merge target in `#101 ship the change to dev` 796ms
     ✓ workflows start keeps the merge target in `#101 merge this change to main` 978ms
     ✓ workflows start keeps the merge target in `#101 ship the change set to dev` 828ms
   ✓ bkit workflows start — the words around a merge target (32)
     ✓ workflows start ships the branch `claude/change-login to dev` names 779ms
     ✓ workflows start ships the branch `#101 claude/change-login to dev` names 929ms
     ✓ workflows start ships the branch `#101 claude/switch-db to main` names 904ms
     ✓ workflows start ships the branch `feat/102-set-password to dev` names 839ms
     ✓ workflows start ships the branch `#101 branch=claude/change-login to dev` names 875ms
     ✓ workflows start ships the branch `#101 claude/change-login to staging` names 872ms
     ✓ workflows start ships the branch `#101 change-password to dev` names 926ms
     ✓ workflows start ships the branch `#101 fix/login-(v2)` names 884ms
     ✓ workflows start ships the branch `#101 branch=fix/login-(v2)` names 1087ms
     ✓ workflows start ships the branch `#101 claude/done!` names 1036ms
     ✓ workflows start reads a merge target after `to` in `#101 https://x.io/change-log to dev` 1192ms
     ✓ workflows start reads a merge target after `to` in `#101 ship the CSV change to dev` 992ms
     ✓ workflows start reads a merge target after `to` in `#101 merge the login change to main` 954ms
     ✓ workflows start reads a merge target after `to` in `#101 ship the full set to main` 931ms
     ✓ workflows start reads a merge target after `to` in `#101 ship the config switch to dev` 904ms
     ✓ workflows start reads a merge target after `to` in `#101 ship all change to dev` 934ms
     ✓ workflows start reads a merge target after `to` in `#101 set auto-merge and ship to dev` 906ms
     ✓ workflows start reads a merge target after `to` in `#101 set auto-merge
and ship to dev` 914ms
     ✓ workflows start reads a merge target after `to` in `#101 the login change is approved and goes to dev` 1017ms
     ✓ workflows start reads a merge target after `to` in `#101 ship the change-set to release/2.0` 866ms
     ✓ workflows start asks about the name after `to` in `#101 merge the last change to staging` 445ms
     ✓ workflows start asks about the name after `to` in `#101 ship the CSV change to release/2.0` 462ms
     ✓ workflows start asks about the name after `to` in `#101 ship the feature switch to release/2.0` 397ms
     ✓ workflows start asks about the name after `to` in `#101 set auto-merge and ship to release/2.0` 412ms
     ✓ workflows start asks about the branch in `#101 please switch it over to hotfix-login` 443ms
     ✓ workflows start asks about the branch in `#101 ship this, then change back to hotfix-login` 407ms
     ✓ workflows start asks about the branch in `#101 ship this
set this branch to hotfix-login` 350ms
     ✓ workflows start asks about the branch in `#101 and switch to the hotfix-login` 407ms
     ✓ workflows start asks about a name joined to a merge target: `#101 to release/1.0 and release/2.0` 408ms
     ✓ workflows start asks about a name joined to a merge target: `#101 to release/1.0 or release/2.0` 398ms
     ✓ workflows start asks about a name joined to a merge target: `#101 into release/1.0, release/2.0` 375ms
     ✓ workflows start asks about a name joined to a merge target: `#101 to release/1.0, and release/2.0` 400ms
   ✓ bkit workflows start — switch, change and set as verbs (23)
     ✓ workflows start asks about the name with a slash after the verb in `#101 set branch to claude/fix-login` 371ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 change branch to claude/fix-login` 372ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 now switch to claude/fix-login` 358ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 can you switch to claude/fix-login` 378ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 but switch to claude/fix-login` 411ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 ship it but change the branch to claude/fix-login` 402ms
     ✓ workflows start asks about the name with a slash after the verb in `now switch to claude/fix-login` 436ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 switch branches to claude/fix-login` 362ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 first switch to claude/fix-login` 386ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 change this to claude/fix-login` 336ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 set the ship branch to claude/fix-login` 333ms
     ✓ workflows start offers a name with a slash after set, and ships the one picked 998ms
     ✓ workflows start asks about a switch in the middle of a sentence 354ms
     ✓ workflows start asks about the branch after the verb in `#101 switch from feat/101-export-csv-report to claude/fix-login` 426ms
     ✓ workflows start asks about the branch after the verb in `#101 set branch to hotfix-login` 363ms
     ✓ workflows start asks about the branch after the verb in `#101 change branch to hotfix-login` 364ms
     ✓ workflows start asks about the branch after the verb in `#101 now switch to hotfix-login` 368ms
     ✓ workflows start asks about the branch after the verb in `#101 can you switch to hotfix-login` 361ms
     ✓ workflows start asks about the branch after the verb in `#101 (switch to hotfix-login)` 335ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 & release/2.0` 337ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 / release/2.0` 347ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 + release/2.0` 357ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 plus release/2.0` 335ms
   ✓ bkit workflows start — the checkout's feature branch without an issue (2)
     ✓ workflows start offers the checkout's feature branch for `ship the CSV change to staging` 322ms
     ✓ workflows start offers the checkout's feature branch for `switch to hotfix-login` 328ms
   ✓ bkit workflows start — a second issue read through MCP (1)
     ✓ workflows start reads the files of the newly picked issue after an exit 80 when an earlier issue was read 1510ms
   ✓ bkit workflows start — the word branch before a merge target (1)
     ✓ workflows start reads `branch` between `to` and a merge target 2126ms
   ✓ bkit workflows start — ship from the checkout of another issue (4)
     ✓ workflows start asks for the ship branch when the checkout belongs to another issue 888ms
     ✓ workflows start offers no ship branch when the run's issue has none 347ms
     ✓ workflows start ships without a question from any other checkout 2061ms
     ✓ workflows start takes a hand-made ship branch for no issue of a keyed tracker 1165ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start from the session prompt: design, plan and build > workflows start for plan takes the design from origin/dev when local dev is behind
AssertionError: expected { route: 'go', askKind: null, …(75) } to match object { route: 'go', …(6) }
(93 matching properties omitted from actual)

- Expected
+ Received

@@ -1,8 +1,8 @@
  {
    "fid": "101-export-csv-report",
-   "month": "202607",
+   "month": "202701",
    "parentFid": "101-export-csv-report",
    "parentMonth": "202607",
    "parentPath": "docs/plans/202607/101-export-csv-report-design.md",
    "parentPromoted": true,
    "route": "go",

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:8686:21
    8684|
    8685|     expect(go.code, go.err).toBe(0);
    8686|     expect(go.json).toMatchObject({
       |                     ^
    8687|       route: "go",
    8688|       fid: CSV_FID,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 499 passed (500)
   Start at  12:15:15
   Duration  369.23s (tests 100%)

JUNIT report written to /tmp/bkit-test-report-OcLzfI/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
