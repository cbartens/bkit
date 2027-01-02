Enforced: true
Red: 5
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202701/1009-plan-runs-without-design-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/fids.test.ts` "fids design returns its own design from origin/dev when local dev is behind" | red | failure: expected { code: 1, …(2) } to match object { code: +0, json: { …(9) } } (3 matching properties omitted from actual) |
| 1 | `.bkit/core/engine/commands/workflow/fids.test.ts` "fids design returns a linked design and a named audit path from origin/dev" | red | failure: expected { code: 7, json: undefined, …(1) } to match object { code: +0, json: { fid: null, …(6) } } (1 matching property omitted from actual) |
| 1 | `.bkit/core/engine/commands/workflow/fids.test.ts` "fids design keeps exit 1 and exit 7 when the file is nowhere, and reads dev without origin/dev" | red | failure: expected { code: 1, …(2) } to match object { code: +0, json: { …(4) } } (8 matching properties omitted from actual) |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start for plan takes the design from origin/dev when local dev is behind" | red | failure: expected { route: 'go', askKind: null, …(75) } to match object { route: 'go', …(5) } (94 matching properties omitted from actual) |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start for plan prints one line only when no design was found" | red | failure: expected [] to deeply equal [ Array(1) ] |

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

 ❯ .bkit/core/engine/commands/workflow/fids.test.ts (217 tests | 3 failed) 3081ms
   ✓ readIssueTracker (5)
     ✓ reads bkit.tracker.default github 8ms
     ✓ reads bkit.tracker.default linear 5ms
     ✓ reads bkit.tracker.default jira 4ms
     ✓ missing, invalid or unparseable falls back to none 10ms
     ✓ reads the main checkout's package.json from inside a linked worktree 33ms
   ✓ bkit fids check (33)
     ✓ tracker github, FID "341-three-runtimes" -> valid true, issueId "341" 3ms
     ✓ tracker github, FID "12-34-x" -> valid true, issueId "12" 1ms
     ✓ tracker linear, FID "abc-123-slug" -> valid true, issueId "ABC-123" 1ms
     ✓ tracker linear, FID "ABC-123-slug" -> valid true, issueId "ABC-123" 1ms
     ✓ tracker jira, FID "mba-7-slug" -> valid true, issueId "MBA-7" 1ms
     ✓ tracker jira, FID "MBA-7-slug" -> valid true, issueId "MBA-7" 0ms
     ✓ tracker jira, FID "ab2-7-slug" -> valid true, issueId "AB2-7" 0ms
     ✓ tracker none, FID "my-feature" -> valid true, issueId null 0ms
     ✓ tracker none, FID "a" -> valid true, issueId null 0ms
     ✓ tracker none, FID "341" -> valid true, issueId null 1ms
     ✓ tracker any, FID "341-x" -> valid true, issueId "341" 1ms
     ✓ tracker any, FID "abc-123-x" -> valid true, issueId "ABC-123" 1ms
     ✓ tracker any, FID "ab2-7-x" -> valid true, issueId "AB2-7" 0ms
     ✓ tracker github, FID "341" -> valid false, issueId null 1ms
     ✓ tracker github, FID "abc-1-x" -> valid false, issueId null 1ms
     ✓ tracker github, FID "341-Upper" -> valid false, issueId null 0ms
     ✓ tracker github, FID "x_y" -> valid false, issueId null 0ms
     ✓ tracker linear, FID "341-slug" -> valid false, issueId null 0ms
     ✓ tracker linear, FID "abc-x" -> valid false, issueId null 0ms
     ✓ tracker linear, FID "ab2-1-x" -> valid false, issueId null 0ms
     ✓ tracker jira, FID "m-7-slug" -> valid false, issueId null 0ms
     ✓ tracker jira, FID "2ab-7-slug" -> valid false, issueId null 0ms
     ✓ tracker jira, FID "341-slug" -> valid false, issueId null 1ms
     ✓ tracker none, FID "-leading-dash" -> valid false, issueId null 0ms
     ✓ tracker none, FID "has/slash" -> valid false, issueId null 0ms
     ✓ tracker none, FID "x_y" -> valid false, issueId null 1ms
     ✓ tracker any, FID "plain-slug" -> valid false, issueId null 0ms
     ✓ lowercases a linear FID in its output 1ms
     ✓ lowercases a jira FID in its output 0ms
     ✓ takes the tracker from package.json when --tracker is absent 7ms
     ✓ takes linear from package.json, lowercasing the key 3ms
     ✓ takes jira from package.json, lowercasing the key 3ms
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
     ✓ check --issue=650 requires the github shape and a github issue id 2ms
     ✓ check under none ignores --issue 1ms
     ✓ check takes the tracker from package.json with --issue="" 9ms
     ✓ fidProblem with --issue absent matches today 0ms
     ✓ fidProblem holds an issue-less FID to the slug rule and an issue's FID to its id 0ms
     ✓ ISSUE_LESS_FID is a slug with no all-digit word 1ms
     ✓ ISSUE_ID_PATTERNS match each tracker's issue id 0ms
   ✓ bkit fids parse (39)
     ✓ github: the marker wins over the branch 4ms
     ✓ linear: marker issue id and lowercased FID 3ms
     ✓ jira: marker issue key and lowercased FID 3ms
     ✓ none: the fid-only marker 3ms
     ✓ github: a malformed marker falls through to the branch 7ms
     ✓ linear: a malformed marker falls through to the branch 7ms
     ✓ jira: a malformed marker falls through to the branch 6ms
     ✓ none: a marker for another tracker is not this tracker's marker 3ms
     ✓ jira: a marker for another tracker is not this tracker's marker 4ms
     ✓ github: a marker for another tracker is not this tracker's marker 3ms
     ✓ linear: a marker for another tracker is not this tracker's marker 3ms
     ✓ github branch feat/341-three-runtimes with a feature row for its issue -> FID 341-three-runtimes, issueId "341" (linked) 6ms
     ✓ github branch feat/341 with a feature row for its issue -> FID 341, issueId "341" (linked) 6ms
     ✓ linear branch feat/abc-123-slug with a feature row for its issue -> FID abc-123-slug, issueId "ABC-123" (linked) 6ms
     ✓ jira branch feat/mba-7-slug with a feature row for its issue -> FID mba-7-slug, issueId "MBA-7" (linked) 6ms
     ✓ jira branch feat/ab2-7-slug with a feature row for its issue -> FID ab2-7-slug, issueId "AB2-7" (linked) 6ms
     ✓ github branch feat/341-three-runtimes with no feature row for its issue -> issue-less, FID 341-three-runtimes verbatim 7ms
     ✓ github branch feat/341 with no feature row for its issue -> issue-less, FID 341 verbatim 7ms
     ✓ linear branch feat/abc-123-slug with no feature row for its issue -> issue-less, FID abc-123-slug verbatim 7ms
     ✓ jira branch feat/mba-7-slug with no feature row for its issue -> issue-less, FID mba-7-slug verbatim 6ms
     ✓ github branch feat/upgrade-react-19 with no feature row for its issue -> issue-less, FID upgrade-react-19 verbatim 6ms
     ✓ linear branch feat/upgrade-react-19 with no feature row for its issue -> issue-less, FID upgrade-react-19 verbatim 7ms
     ✓ jira branch feat/upgrade-react-19 with no feature row for its issue -> issue-less, FID upgrade-react-19 verbatim 7ms
     ✓ none branch feat/anything-goes with no feature row for its issue -> issue-less, FID anything-goes verbatim 6ms
     ✓ github branch feat/abc-x with no feature row for its issue -> issue-less, FID abc-x verbatim 6ms
     ✓ github branch feat/dev-ci-failures with no feature row for its issue -> issue-less, FID dev-ci-failures verbatim 6ms
     ✓ linear branch feat/dev-ci-failures with no feature row for its issue -> issue-less, FID dev-ci-failures verbatim 6ms
     ✓ jira branch feat/dev-ci-failures with no feature row for its issue -> issue-less, FID dev-ci-failures verbatim 5ms
     ✓ a branch with no issues.jsonl at all is issue-less 6ms
     ✓ a feature row for another issue does not link, and a row for the same issue links any FID with it 11ms
     ✓ github branch "dev" -> exit 3 (is not feat/{FID}) 6ms
     ✓ github branch "feat/" -> exit 3 (is not a slug) 6ms
     ✓ github branch "feat/Upper-case" -> exit 3 (is not a slug) 6ms
     ✓ github branch "feat/Fix_CI" -> exit 3 (is not a slug) 7ms
     ✓ linear branch "feat/Fix_CI" -> exit 3 (is not a slug) 6ms
     ✓ jira branch "feat/fix_ci" -> exit 3 (is not a slug) 6ms
     ✓ none branch "feat/Fix_CI" -> exit 3 (is not a slug) 6ms
     ✓ needs --marker or --branch 1ms
     ✓ marker absent and no branch -> exit 3 3ms
   ✓ issue-less FID recovery (11)
     ✓ fromMarker returns issueId null for a FID-only marker under github 1ms
     ✓ fromMarker returns issueId null for a FID-only marker under linear 0ms
     ✓ fromMarker returns issueId null for a FID-only marker under jira 0ms
     ✓ fromMarker returns issueId null for a FID-only marker under none 0ms
     ✓ fromBranch returns issueId null for feat/dev-ci-failures under linear 0ms
     ✓ fromBranch returns issueId null for feat/dev-ci-failures under github 0ms
     ✓ fromBranch returns issueId null for feat/dev-ci-failures under jira 0ms
     ✓ a tracker-shaped marker or branch still parses as its issue 0ms
     ✓ a FID-only marker holding an all-digit word is not issue-less 0ms
     ✓ a malformed tracker marker does not fall back to the FID-only shape 0ms
     ✓ fids parse recovers an issue-less FID from the marker and from the branch 9ms
   ✓ fromBranch with the repo's known issue ids (4)
     ✓ links an embedded issue id the repo knows 1ms
     ✓ takes any slug verbatim as an issue-less FID when the id is not known 0ms
     ✓ refuses a non-slug suffix and a non-feat branch 0ms
     ✓ without known, a shape-less FID with an all-digit word is still refused (the auto path) 0ms
   ✓ featureIssueIds (2)
     ✓ collects the issue ids feature rows carry, per the tracker shape 1ms
     ✓ is empty with no issues.jsonl 1ms
   ✓ issueIdOf (1)
     ✓ matches auto's CI_DEV derivation (first numeric or team-number prefix, uppercased) 0ms
   ✓ bkit fids find (6)
     ✓ names the one feature logged for the issue (exit 0), never a longer issue number 14ms
     ✓ matches a Linear issue case-insensitively 8ms
     ✓ matches a Jira issue case-insensitively 8ms
     ✓ lists every feature when several are logged (exit 4) 9ms
     ✓ exits 1 when nothing is logged, or docs/plans does not exist 16ms
     ✓ ignores a non-month folder and a file named like a feature 10ms
   ❯ bkit fids design (8)
     ✓ finds the feature's design doc in the given bucket (exit 0) 10ms
     ✓ falls back to the newest bucket holding it when the given bucket has none 14ms
     ✓ falls back to the highest unpromoted design draft in logs when no promoted doc exists 11ms
     ✓ prefers a promoted design doc over an unpromoted draft and falls back to the newest draft bucket 18ms
     ✓ exits 1 for no design doc, another feature's doc, a plan only, or no docs/plans 18ms
     × fids design returns its own design from origin/dev when local dev is behind 52ms
     × fids design returns a linked design and a named audit path from origin/dev 46ms
     × fids design keeps exit 1 and exit 7 when the file is nowhere, and reads dev without origin/dev 38ms
   ✓ bkit fids parse --prompt-file (68)
     ✓ github reads "please do #12 today" as issue 12 26ms
     ✓ github reads "<id>12</id>" as issue 12 24ms
     ✓ github reads "<github_issue>12</github_issue>" as issue 12 26ms
     ✓ github reads "GitHub issue: #12" as issue 12 24ms
     ✓ github reads "ISSUE-12 needs work" as issue 12 28ms
     ✓ github reads "see o/r#12" as issue 12 25ms
     ✓ github reads "https://github.com/o/r/issues/12" as issue 12 25ms
     ✓ github reads "(#12)" as issue 12 24ms
     ✓ linear reads "<id>ABC-12</id>" as ABC-12 25ms
     ✓ linear reads "<linear_issue>ABC-12</linear_issue>" as ABC-12 24ms
     ✓ linear reads "Linear issue: ABC-12" as ABC-12 23ms
     ✓ linear reads "issue ABC-12" as ABC-12 27ms
     ✓ linear reads "ISSUE-ABC-12" as ABC-12 24ms
     ✓ linear reads "https://linear.app/acme/issue/ABC-12/some-title" as ABC-12 24ms
     ✓ linear reads "https://linear.app/acme/issue/abc-12/some-title" as ABC-12 25ms
     ✓ jira reads "issue PROJ2-7" as PROJ2-7 24ms
     ✓ jira reads "<id>PROJ2-7</id>" as PROJ2-7 25ms
     ✓ jira reads "<jira_issue>PROJ2-7</jira_issue>" as PROJ2-7 24ms
     ✓ jira reads "Jira issue: PROJ2-7" as PROJ2-7 25ms
     ✓ jira reads "ISSUE-PROJ2-7" as PROJ2-7 26ms
     ✓ jira reads "https://acme.atlassian.net/browse/PROJ2-7" as PROJ2-7 27ms
     ✓ github: "12" names no issue (source none) 24ms
     ✓ github: "fix it in 12 steps" names no issue (source none) 24ms
     ✓ github: "fix ABC-12" names no issue (source none) 24ms
     ✓ linear: "#12" names no issue (source none) 24ms
     ✓ jira: "https://github.com/o/r/issues/12" names no issue (source none) 25ms
     ✓ none: "#12 and ABC-12" names no issue (source none) 21ms
     ✓ an explicit form wins over a bare mention, with a warning naming the other 26ms
     ✓ github: "priority #1, then GitHub issue: #677" reads as issue 677 24ms
     ✓ github: "priority #1, then issue #677" reads as issue 677 24ms
     ✓ github: "priority #1, then <id>677</id>" reads as issue 677 26ms
     ✓ github: "priority #1, then https://github.com/o/r/issues/677" reads as issue 677 27ms
     ✓ github: "set color: #123456 for the header, see #677" reads as issue 677 24ms
     ✓ github: "header { background-color: #333; } and fix #677" reads as issue 677 24ms
     ✓ github: "fix #677 (UTF-8 output)" reads as issue 677 25ms
     ✓ github: a 3- or 6-digit #N outside a colour context stays an issue 26ms
     ✓ two bare mentions of different issues exit 8 and print them as ambiguous 19ms
     ✓ two explicit forms naming different issues exit 8 19ms
     ✓ linear with key ABC configured: "Migrate hashing to SHA-256 for ABC-12" reads as ABC-12 25ms
     ✓ linear with key abc configured: "fix ABC-12 (UTF-8 output)" reads as ABC-12 24ms
     ✓ jira with key PROJ2 configured: "Migrate hashing to SHA-256 for PROJ2-7" reads as PROJ2-7 24ms
     ✓ jira with key PROJ2 configured: "Linear issue: nope, Jira issue: PROJ2-7, UTF-8" reads as PROJ2-7 24ms
     ✓ linear with a team configured: a bare key of another prefix names no issue 24ms
     ✓ linear with an explicit form: the tag wins whatever the configured team 25ms
     ✓ linear with no key configured: a bare key names no issue, with a hint naming bkit.tracker.linear.team 48ms
     ✓ jira with no key configured: a bare key names no issue, with a hint naming bkit.tracker.jira.project 47ms
     ✓ linear with no key configured: a labelled key still counts 24ms
     ✓ jira with no key configured: a labelled key still counts 26ms
     ✓ github with origin O/r: "see https://github.com/other/repo/issues/9 and fix #677" reads as "677" 30ms
     ✓ github with origin O/r: "see https://github.com/Other/Repo/issues/9" reads as "" 29ms
     ✓ github with origin O/r: "see https://github.com/o/r/issues/9 and fix #677" reads as "9" 28ms
     ✓ github with origin O/r: "see https://github.com/O/R/issues/9 and fix #677" reads as "9" 28ms
     ✓ github with origin O/r: "see other/repo#9 and fix #677" reads as "677" 27ms
     ✓ github with origin O/r: "see other/repo#9" reads as "" 26ms
     ✓ github with origin O/r: "see o/r#9 and fix #677" reads as "9" 26ms
     ✓ github with origin O/r: "see O/R#9" reads as "9" 27ms
     ✓ linear with team ABC: "see https://linear.app/acme/issue/OPS-4/x and fix ABC-12" reads as "ABC-12" 25ms
     ✓ linear with team ABC: "see https://linear.app/acme/issue/OPS-4/x" reads as "" 28ms
     ✓ linear with team ABC: "see https://linear.app/acme/issue/abc-9/x and fix ABC-12" reads as "ABC-9" 24ms
     ✓ jira with {"site":"https://acme.atlassian.net/","project":"PROJ2"}: "see https://other.atlassian.net/browse/PROJ2-9 and fix PROJ2-7" reads as "PROJ2-7" 25ms
     ✓ jira with {"site":"https://acme.atlassian.net","project":"PROJ2"}: "see https://acme.atlassian.net/browse/OPS-9 and fix PROJ2-7" reads as "PROJ2-7" 27ms
     ✓ jira with {"site":"https://ACME.atlassian.net","project":"PROJ2"}: "see https://acme.atlassian.net/browse/PROJ2-9 and fix PROJ2-7" reads as "PROJ2-9" 25ms
     ✓ jira with {"site":"https://acme.atlassian.net"}: "see https://other.atlassian.net/browse/PROJ2-9" reads as "" 25ms
     ✓ jira with {"site":"https://acme.atlassian.net"}: "see https://acme.atlassian.net/browse/OPS-9" reads as "OPS-9" 24ms
     ✓ jira with {"project":"PROJ2"}: "see https://any.atlassian.net/browse/PROJ2-9 and fix PROJ2-7" reads as "PROJ2-9" 24ms
     ✓ a bare number with no issue prints a hint to write #N 25ms
     ✓ fidNamed: feat/ and docs/plans paths always count; a bare word only with a log folder 147ms
     ✓ a missing prompt file exits 7; --prompt-file with --branch is a usage error 15ms
   ✓ slugWords and mintFid (5)
     ✓ drops stopwords and all-digit words, keeps the first three in text order 1ms
     ✓ folds non-ASCII letters to ASCII and drops what cannot fold 0ms
     ✓ ignores URLs, tags and slash commands 0ms
     ✓ mints {issue}-{slug} from the title, else the prompt, else the workflow 0ms
     ✓ issue-less: the branch's last segment leads and does not count toward three words 0ms
   ✓ bkit fids resolve (12)
     ✓ 1. a FID the prompt names wins 24ms
     ✓ 2. the current feat/ branch, when it embeds the issue 43ms
     ✓ 2. an issue-less run takes any feat/ slug 23ms
     ✓ 3. a FID logged for the issue on origin/dev, even when the working tree lacks it 39ms
     ✓ 3. several FIDs logged for the issue exit 4 and list them 32ms
     ✓ 4. mints from the title file; a JSON file with a title key also works 43ms
     ✓ 4. a stopword-only title falls back to the prompt; non-ASCII titles fold 47ms
     ✓ 5. an issue-less mint a finished run used takes the next free suffix 25ms
     ✓ refuses (exit 9) to mint from the workflow name when the prompt holds only a bare number 26ms
     ✓ a bare number beside words still mints from the words; tracker none mints from the workflow 48ms
     ✓ 6. a FID that fails the format check exits 1 24ms
     ✓ a missing title or prompt file exits 7 18ms
   ✓ bkit fids plans (2)
     ✓ none: no plan file at all 19ms
     ✓ single: the plan; numbered files beside it are not plans 20ms
   ✓ bkit fids design --description-file --prompt-file (6)
     ✓ the issue's Parent design link wins; audit paths are listed in order 19ms
     ✓ a Parent design link can point to an unpromoted draft in logs 35ms
     ✓ a plan issue's Workstreams line lists the workstreams the plan covers 35ms
     ✓ no link: the feature's own design doc or highest unpromoted draft 35ms
     ✓ none: no link and no own design doc (exit 1, nulls); a named audit path must exist 34ms
     ✓ a missing description file exits 7 16ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/fids.test.ts > bkit fids design > fids design returns its own design from origin/dev when local dev is behind
AssertionError: expected { code: 1, …(2) } to match object { code: +0, json: { …(9) } }
(3 matching properties omitted from actual)

- Expected
+ Received

  {
-   "code": 0,
+   "code": 1,
    "json": {
-     "fid": "50-sync",
-     "month": "202609",
-     "parentFid": "50-sync",
-     "parentMonth": "202609",
-     "parentPath": "docs/plans/202609/50-sync-design.md",
-     "parentPromoted": true,
-     "parentSource": "fid",
-     "path": "docs/plans/202609/50-sync-design.md",
-     "promoted": true,
+     "fid": null,
+     "month": null,
+     "parentFid": null,
+     "parentMonth": null,
+     "parentPath": null,
+     "parentPromoted": null,
+     "parentSource": null,
+     "path": null,
+     "promoted": null,
    },
  }

 ❯ .bkit/core/engine/commands/workflow/fids.test.ts:791:73
    789|     const { d } = behindRepo({ [own]: "# own\n" });
    790|     expect(fs.existsSync(path.join(d, "docs", "plans"))).toBe(false);
    791|     expect(await run(d, ["design", "--fid=50-sync", "--month=202610"])…
       |                                                                         ^
    792|       code: 0,
    793|       json: {

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/fids.test.ts > bkit fids design > fids design returns a linked design and a named audit path from origin/dev
AssertionError: expected { code: 7, json: undefined, …(1) } to match object { code: +0, json: { fid: null, …(6) } }
(1 matching property omitted from actual)

- Expected
+ Received

  {
-   "code": 0,
-   "json": {
-     "auditPaths": [
-       "docs/audits/202609/a.md",
-     ],
-     "fid": null,
-     "parentFid": "40-parent",
-     "parentMonth": "202609",
-     "parentPath": "docs/plans/202609/40-parent-design.md",
-     "parentPromoted": true,
-     "parentSource": "link",
-   },
+   "code": 7,
+   "json": undefined,
  }

 ❯ .bkit/core/engine/commands/workflow/fids.test.ts:871:7
    869|         `--description-file=${description}`,
    870|       ]),
    871|     ).toMatchObject({
       |       ^
    872|       code: 0,
    873|       json: {

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/fids.test.ts > bkit fids design > fids design keeps exit 1 and exit 7 when the file is nowhere, and reads dev without origin/dev
AssertionError: expected { code: 1, …(2) } to match object { code: +0, json: { …(4) } }
(8 matching properties omitted from actual)

- Expected
+ Received

  {
-   "code": 0,
+   "code": 1,
    "json": {
-     "month": "202609",
-     "parentSource": "fid",
-     "path": "docs/plans/202609/50-sync-design.md",
-     "promoted": true,
+     "month": null,
+     "parentSource": null,
+     "path": null,
+     "promoted": null,
    },
  }

 ❯ .bkit/core/engine/commands/workflow/fids.test.ts:900:73
    898|     expect(fs.existsSync(path.join(d, "docs"))).toBe(false);
    899|
    900|     expect(await run(d, ["design", "--fid=50-sync", "--month=202610"])…
       |                                                                         ^
    901|       code: 0,
    902|       json: { month: "202609", path: own, promoted: true, parentSource…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 214 passed (217)
   Start at  09:03:35
   Duration  3.46s (tests 93%, transform 5%, import 2%, setup 1%)

JUNIT report written to /tmp/bkit-test-report-jKlpD7/junit.xml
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

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (500 tests | 2 failed) 263230ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 90ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 265ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 49ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 90ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 47ms
     ✓ writes no limits for a workflow with no ask point 46ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 41ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 65ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 90ms
       ✓ a new run in the same chat gets its own session row 74ms
       ✓ names the host with no session field when the host sets no chat-id variable 51ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 64ms
       ✓ workflows start writes a session row with platform unknown when no host is found 65ms
       ✓ a run resumed in another host gets a second session row naming that host 67ms
     ✓ opens the next run after a finished one, and after another workflow's run 56ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 53ms
     ✓ design / plan / build / debug book in the current worktree 55ms
     ✓ refuses when the lock is live, writing no row 584ms
     ✓ the same session gets its own lock back; --lock-held and --token are refused 869ms
     ✓ rejects an unknown workflow 72ms
     ✓ --branch is refused as an unknown flag (exit 2), taking no lock and making no worktree 77ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 102ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 47ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 44ms
     ✓ an OPEN decision of an earlier run never resurfaces 65ms
     ✓ an OPEN decision mid-build prints its header fields 44ms
     ✓ openDecision carries the Gate header 44ms
     ✓ openDecision carries the Source changed header 46ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 47ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 88ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 43ms
     ✓ openDecision gate is null without the header 44ms
     ✓ openDecision gate ignores a Gate line below the header 44ms
     ✓ reads Test attempt from a tests pause 49ms
   ✓ waiting question handovers (10)
     ✓ handover --post --question sets bkit:question and prints label transition 130ms
     ✓ handover --post without --question leaves bkit:question unset 79ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 110ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 71ms
     ✓ fail --post drops bkit:question when adding bkit:failed 77ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 266ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 112ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 155ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 723ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 220ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 57ms
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 101ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 229ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 536ms
     ✓ waiting locates the feature build from main for ship and debug 239ms
     ✓ waiting exits 0 for a completed or failed run 90ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 57ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 160ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 150ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 232ms
     ✓ waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again 51ms
     ✓ waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker 51ms
     ✓ waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid 71ms
     ✓ waiting keeps a later headless stop open after an earlier answered owner-pause in the same step 50ms
     ✓ waiting keeps a lowercase stop owner-answer open instead of treating it as answered 102ms
     ✓ waiting ignores broken symlinks and regular files in .worktrees while discovering sibling worktrees 70ms
     ✓ waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop 117ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 201ms
     ✓ waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing 51ms
     ✓ waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file 102ms
     ✓ waiting scrubs secrets and credential shapes from question output and summary file 52ms
     ✓ waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2 155ms
     ✓ waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak 82ms
     ✓ waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover 51ms
     ✓ waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak 133ms
     ✓ waiting detects and resumes question-handover pauses when the handover markdown file is absent 132ms
   ✓ bkit workflows handover (74)
     ✓ --push commits and pushes the record on the feature branch without a handover 126ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 124ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 132ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 130ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 99ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 55ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 50ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, and local dev follows 416ms
     ✓ --flush with nothing to record commits and pushes nothing 160ms
     ✓ --flush carries the named worktree's logs into the dev commit 406ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 358ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 392ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 393ms
     ✓ closePr titles the PR by the record it carries 377ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 10892ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 612ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 676ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 421ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 368ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 414ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 398ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 433ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 588ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 10676ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 437ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 443ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 622ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 448ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 423ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 474ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 477ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 480ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 451ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 467ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 422ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 631ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 632ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 689ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 436ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 401ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 586ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 420ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 412ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 121ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 91ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 113ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 118ms
       ✓ --ref, no push → route stop, no message 70ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 88ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 455ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 508ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 373ms
     ✓ --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing 700ms
     ✓ --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0 388ms
     ✓ --flush from a feature worktree emits localDev with the plain wording 375ms
     ✓ --flush via merged ship-failed PR emits localDev fast-forwarded 628ms
     ✓ --flush via unmerged ship-failed PR emits localDev pending and fetches nothing 410ms
     ✓ --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched 430ms
     ✓ abort-mode --push on a feature branch emits localDev null 198ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 402ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 383ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 392ms
     ✓ --push on dev never carries a row whose references name another feature 408ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 407ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 811ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 313ms
     ✓ --push commits in the named worktree, not the checkout it runs from 155ms
     ✓ rejects --push with --flush, and --flush outside ship 35ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 1001ms
     ✓ a failed run's new handover gets one failure-handover row 510ms
     ✓ a stale handover gets no failure-handover row and a new text gets one 361ms
     ✓ a new handover gets its failure-handover row when Git hides untracked files 109ms
     ✓ the push and the flush save the failure-handover row 1089ms
     ✓ a question-handover row carries the blob of its handover 112ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 27ms
     ✓ exits 12 when there is no versioned draft 27ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 27ms
     ✓ stamps the anchor from the runtime-resolved base commit 36ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 43ms
     ✓ promote copies the plan only 28ms
     ✓ rejects a workflow other than design or plan 23ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 48ms
     ✓ names the branch, not the remote-tracking ref, in each URL 43ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 127ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 62ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 54ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 50ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 199ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 68ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 216ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 86ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 78ms
     ✓ a second run's record does not let this FID's close commit 98ms
     ✓ record is present after workflows close and before the push 204ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 397ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 391ms
       ✓ a run closed by workflow-failed keeps no parked copy 408ms
       ✓ a run closed by workflow-done keeps no parked copy 387ms
       ✓ a FAILED run gets no row 392ms
       ✓ a DONE run gets no row 394ms
     ✓ failed handover from dev removes the record and keeps recorded paths 387ms
   ✓ bkit workflows input (68)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 50ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 48ms
     ✓ a run with no issue holds the prompt alone 48ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 113ms
     ✓ --plan is appended when the file exists and skipped when it does not 70ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 98ms
     ✓ workflows input keeps the text a conversion read 1137ms
     ✓ a comment newer than the converted plan keeps the earlier plan text and prints no converted key 132ms
     ✓ the kept plan section holds the plan's own Design and Audit Report headings 136ms
     ✓ a plan converted from the issue alone leaves the input without a plan section 112ms
     ✓ a deleted comment that quotes the plan heading does not come back as the plan section 112ms
     ✓ a plan that quotes its own input heading keeps its whole section 144ms
     ✓ a plan that quotes the plan heading below its criteria loses none of them in the plan check 115ms
     ✓ a missing prompt file exits 13 47ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 74ms
     ✓ a grill file that was never appended is appended once, after a blank line 56ms
     ✓ a workflow with no grill file writes exactly the sections 54ms
     ✓ the next input holds the failed run's handover word for word under a dated heading 120ms
     ✓ the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one 483ms
     ✓ the next input takes a ship handover that is only on origin/dev 92ms
     ✓ without a handover every input stays the same 250ms
     ✓ a build started again after a failed build gets the handover start moved aside 355ms
     ✓ a moved handover path through a file counts as missing 71ms
     ✓ the next input keeps the failed run's handover after a later stop that wrote none 345ms
     ✓ the next input leaves out the handover of a stop that the failed run resumed from 176ms
     ✓ a build input keeps the earlier plan section and picks its own handover 377ms
     ✓ the plan check of an input that holds handovers (5)
       ✓ takes no condition from a handover that quotes a Success Criteria section 149ms
       ✓ takes no condition from a handover that repeats an owner decision 149ms
       ✓ takes no condition from a handover that leaves a code block open 142ms
       ✓ still counts the conditions below a handover heading that a comment quotes 76ms
       ✓ names the input's own line number for an unreadable line below a handover 66ms
     ✓ the next input leaves out an earlier run's handover that was committed during the failed run 199ms
     ✓ the next input leaves out a handover when the failed run has no start row of its own 193ms
     ✓ the next input leaves out a stop's text that was copied to dev after the run failed 103ms
     ✓ the next input takes the failed run's own handover from origin/dev 129ms
     ✓ the next input holds the handover that workflows handover recorded 518ms
     ✓ the next input leaves out a handover that is a link out of the checkout 144ms
     ✓ the handover section says its quoted output is untrusted and does not override the owner 61ms
     ✓ the next input holds the handover of a run that failed before its start row 226ms
     ✓ the handover heading prints its row's time in one fixed form 192ms
     ✓ the next input keeps a failed run's handover when the runs after it never opened 408ms
     ✓ the next input obeys no Git settings from the feature's log folder 218ms
     ✓ reads and writes only files of the checkout (26)
       ✓ refuses a --plan that is a link 51ms
       ✓ refuses a --design that is a link 51ms
       ✓ refuses a --audit that is a link 53ms
       ✓ refuses a --plan that is a link to a missing file 52ms
       ✓ refuses a --plan in a linked folder outside the checkout 50ms
       ✓ refuses a --design in a linked folder outside the checkout 46ms
       ✓ refuses a --audit in a linked folder outside the checkout 46ms
       ✓ refuses a grill file that is a link 48ms
       ✓ refuses an earlier run's input file that is a link 176ms
       ✓ writes no input file through a link at its own path 47ms
       ✓ writes no input file into a log folder outside the checkout: the run folder 34ms
       ✓ writes no input file into a log folder outside the checkout: the logs folder 33ms
       ✓ writes no input file into a log folder outside the checkout: a missing target 31ms
       ✓ --fid without --file follows no linked run folder 66ms
       ✓ keeps linked folders that stay inside the checkout 50ms
       ✓ keeps a checkout that lies below a linked path 105ms
       ✓ keeps a worktree, and a log in another checkout than the working directory 71ms
       ✓ keeps a first run without a log folder and a plan that does not exist yet 92ms
       ✓ a --design path through a file does not exist 50ms
       ✓ a --audit path through a file does not exist 49ms
       ✓ a --plan path through a file is left out 50ms
       ✓ an earlier run's input path through a file counts as missing 194ms
       ✓ refuses a log folder path through a file: the run folder 78ms
       ✓ refuses a log folder path through a file: the logs folder 76ms
       ✓ refuses a log folder path through a file: the docs folder 73ms
       ✓ keeps Windows line ends as they are 58ms
   ✓ bkit workflows close --final-return (14)
     ✓ a build close re-observes local dev and adds its line to finalReturn 313ms
     ✓ a debug close re-observes local dev and adds its line to finalReturn 303ms
     ✓ a debug run in place on dev leaves the localDev report to its push 436ms
     ✓ a build close on a feature branch keeps its localDev line beside a left-over dev record 295ms
     ✓ a debug close on a feature branch keeps its localDev line beside a left-over dev record 298ms
     ✓ a held local-only build close skips syncLocalDev and emits localDev null 473ms
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 210ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 163ms
     ✓ puts each --line after the summary, in flag order 171ms
     ✓ refuses --final-return without --summary-file 30ms
     ✓ --summary prints the file and keeps a copy in --outbox 167ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 162ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 32ms
     ✓ a missing summary file exits 13 before anything is written 31ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 43ms
     ✓ a folder outside the outbox sessions folder is kept 38ms
     ✓ without --session-dir prints no sessionRemoved 35ms
   ✓ bkit workflows summary (17)
     ✓ passes publish into the summary input 17ms
     ✓ lists ship-failure rows from a run started before their removal 5ms
     ✓ counts an assumed item in an engine file once 14ms
     ✓ summary is FAIL when a plan task is not done 5ms
     ✓ summary is CONCERNS when a deferral was written 5ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 7ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 7ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 8ms
     ✓ summary recommends /bkit-debug on FAIL 10ms
     ✓ summary reports the last attempt 5ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 5ms
     ✓ a design summary carries the organised design's open questions 6ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 6ms
     ✓ ship rolls up choice rows written after a resumed ship run started 7ms
     ✓ ship rolls up the settled-question rows of an earlier plan run 6ms
     ✓ refuses a status file with no run of the workflow, and a missing one 2ms
     ✓ workflows summary marks a build from an unreviewed plan as CONCERNS 5ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 55ms
     ✓ a resumed start with another session keeps the run's first link 82ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 64ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 290ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 97ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 202ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 91ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 254ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 78ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 52ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 95ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 76ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 91ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 112ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 46ms
   ❯ bkit workflows start from the session prompt: design, plan and build (9)
     ✓ workflows start routes design across go ask and stop with held values and start comment 960ms
     ✓ workflows start routes plan across go ask and stop with parent design audits and workstreams 720ms
     × workflows start for plan takes the design from origin/dev when local dev is behind 459ms
     × workflows start for plan prints one line only when no design was found 403ms
     ✓ workflows start routes build across go ask and stop and exits 14 on open blockers 1758ms
     ✓ workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none 690ms
     ✓ workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid 725ms
     ✓ workflows start exits 80 with mcpStep on unavailable tracker reads and resumes from session files with add labels 569ms
     ✓ workflows start logs bkit-workflows diagnostics omits null behindDev advisories and recovers from corrupt start-state 702ms
   ✓ bkit workflows start from the session prompt: debug and ship (5)
     ✓ workflows start routes debug across go ask and stop for branch selection and start modes 1968ms
     ✓ workflows start skips PR probe for debug on dev or main emits lockToken on exit 80 and reuses lockToken on open-pr 1292ms
     ✓ workflows start routes ship across go ask and stop creates outbox sets branch to shipBranch and releases lock on dev 2431ms
     ✓ workflows start chains two sequential ask turns in start-state and releases lockToken on post-lock fatal errors 1214ms
     ✓ workflows start emits uniform held-value keys in text and json across all five workflows 4391ms
   ✓ bkit workflows start prepares the worktree and opens the run (5)
     ✓ workflows start prepares the worktree and opens the run for every phase workflow 2132ms
     ✓ workflows start resolves a rebase conflict itself and exits 3 when the resolver refuses 1445ms
     ✓ workflows start releases the lock before the run opens and keeps it with its token after 1092ms
     ✓ workflows start resumes the open run and prints the step to continue at 1138ms
     ✓ workflows start commits dirty core ledgers before the worktree and pushes nothing 1479ms
   ✓ bkit workflows start — what the prepared run prints and keeps (15)
     ✓ workflows start sets debug on dev or main to LOCAL without a PR probe 860ms
     ✓ workflows start takes debug's PR push mode and number from the probe 416ms
     ✓ workflows start prints the open decision of a resumed build 845ms
     ✓ workflows start checks the language server and books in the prepared worktree 1872ms
     ✓ workflows start exits 3 with its reason outside a repository or without owner/repo 105ms
     ✓ workflows start commits dirty core ledgers before it makes the worktree 1403ms
     ✓ workflows start saves its lock token before the worktree and reuses it after an interruption 1149ms
     ✓ workflows start prints exactly its declared output keys in text and json 4389ms
     ✓ workflows start resumes a second call for every phase workflow without a second run 3831ms
     ✓ workflows start resumes a second call of an issue-less run under its first name and lock 2017ms
     ✓ workflows start keeps an issue-less debug run's name and lock across the --open-pr re-run 409ms
     ✓ workflows start names an issue-less run of its own for another prompt or another session 1106ms
     ✓ workflows start warns about a ship branch named for neither the FID nor the issue 1004ms
     ✓ workflows start warns and ships on when the Actions permissions cannot be read 943ms
     ✓ workflows start judges a session blocker with no open field by its state 155ms
   ✓ bkit workflows start — the ship Step 1 comment (1)
     ✓ is posted once per run, also when a new session resumes it 1152ms
   ✓ bkit workflows start — the labels after a failed read (1)
     ✓ prints the fetched labels with the phase transition applied 373ms
   ✓ bkit workflows start — output contract and failures (9)
     ✓ prints parentFid and parentMonth as "" for a plan with no parent design 400ms
     ✓ tells the owner who holds the lock and since when on a held design start 263ms
     ✓ tells the owner who holds the lock and since when on a held plan start 248ms
     ✓ tells the owner who holds the lock and since when on a held build start 295ms
     ✓ tells the owner who holds the lock and since when on a held debug start 258ms
     ✓ tells the owner who holds the lock and since when on a held ship start 255ms
     ✓ tags a diagnostic line with the verb's prefix once 321ms
     ✓ refuses an invalid --open-pr before it takes the lock 74ms
     ✓ prints no route when the start fails 811ms
   ✓ bkit workflows start — a refused worktree setup exits with the setup code (2)
     ✓ exits 3, not 7, when the setup refuses a main checkout already on feat/{fid} 271ms
     ✓ exits 3, not 13, while another setup holds the shared checkout 312ms
   ✓ bkit workflows start — answered branches and issue replies (24)
     ✓ workflows start ships the picked branch under its own feature and issue 820ms
     ✓ workflows start ships the picked branch when the other branch of the issue has a worktree 737ms
     ✓ workflows start takes the feature id from the answered branch when the prompt names a missing feature 1139ms
     ✓ workflows start opens the run of the answered branch, not of the missing one the prompt names 494ms
     ✓ workflows start refuses to ship a named branch when the feature's worktree is on another branch 489ms
     ✓ workflows start reads an option's own text and letter forms as that branch option 3861ms
     ✓ workflows start stops on the full Stop option of the branch question 309ms
     ✓ workflows start ships after a mistyped branch answer is corrected in the same session 750ms
     ✓ workflows start asks again when a Linear or Jira reply is a bare number 993ms
     ✓ workflows start takes a corrected issue answer after the first could not be read 612ms
     ✓ workflows start asks again when the issue reply names two issues 442ms
     ✓ workflows start reads no issue from a branch the answer did not pick, whatever its prefix 608ms
     ✓ workflows start takes the name given with the letter of Name another branch 1827ms
     ✓ workflows start reads an option letter in bold 1908ms
     ✓ workflows start reads a new answer after the picked branch belonged to another issue 745ms
     ✓ workflows start reads a new answer after the worktree setup refused the picked branch 939ms
     ✓ workflows start drops an unread Linear issue on a new reply that picks none 367ms
     ✓ workflows start drops an unread GitHub issue on a new reply that names two 316ms
     ✓ workflows start reads the linear issue from the picked branch, whatever its prefix 3427ms
     ✓ workflows start reads the jira issue from the picked branch, whatever its prefix 3478ms
     ✓ workflows start reads the github issue from the picked branch, whatever its prefix 3420ms
     ✓ workflows start keeps a valid branch answer across an exit 80 and its re-run 694ms
     ✓ workflows start reads a new answer when an exit 80 came before the other issue's branch was refused 806ms
     ✓ workflows start reads a new answer when an exit 80 came before the worktree setup refused 1037ms
   ✓ bkit workflows start — branch words and ruled-out issue replies (4)
     ✓ workflows start stops ship when the prompt names dev or main without branch= 1744ms
     ✓ workflows start ships an existing branch the prompt names without a slash 2400ms
     ✓ workflows start asks again when the answer names more than one issue 2786ms
     ✓ workflows start does not take the issue an answer rules out 686ms
   ✓ bkit workflows start — words that only name the merge target (4)
     ✓ workflows start ships the feature branch for `into main` 539ms
     ✓ workflows start ships the feature branch for `onto dev` 531ms
     ✓ workflows start ships the feature branch for `into the dev branch` 532ms
     ✓ workflows start ships the feature branch for `and merge to main.` 523ms
   ✓ bkit workflows start — key-named branches and the edges of an issue reply (12)
     ✓ workflows start keeps the linear issue of the prompt when a branch has its key as its name 1180ms
     ✓ workflows start keeps the jira issue of the prompt when a branch has its key as its name 1161ms
     ✓ workflows start reads a reference followed only by `continue` 2203ms
     ✓ workflows start does not take a reference from inside the word `#101/#102` 245ms
     ✓ workflows start does not take a reference from inside the word `not:#101` 248ms
     ✓ workflows start does not take a reference from inside the word `!#101` 247ms
     ✓ workflows start does not take a reference from inside the word `!ENG-101` 249ms
     ✓ workflows start takes one whole reference in its wrapping and end punctuation 4762ms
     ✓ workflows start keeps the issue `/bkit-ship issue ENG-101 release-2` names on linear after a branch answer 548ms
     ✓ workflows start keeps the issue `/bkit-ship issue ENG-101 release-2` names on jira after a branch answer 561ms
     ✓ workflows start keeps the issue `/bkit-ship GitHub issue: 101 release-2` names on github after a branch answer 558ms
     ✓ workflows start keeps the issue `/bkit-ship ENG-101 release-2 fix/ENG-101` names on linear after a branch answer 619ms
   ✓ bkit workflows start — which branch an answer or a ship prompt picks (45)
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B, not feat/101-one` 744ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `not feat/101-one` 765ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B feat/101-one` 785ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B) feat/101-one` 793ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B. Use branch feat/101-one` 790ms
     ✓ workflows start does not take the branch an answer rules out: debug `/bkit-debug #101 feat/101-one feat/101-two` answered `B, not feat/101-one` 645ms
     ✓ workflows start does not take the branch an answer rules out: debug `/bkit-debug #101 feat/101-one feat/101-two` answered `not feat/101-one` 638ms
     ✓ workflows start picks the branch for the answer `branch=feat/101-two` 666ms
     ✓ workflows start picks the branch for the answer `use `feat/101-two`.` 698ms
     ✓ workflows start picks the branch for the answer `Use branch feat/101-two — ship ships feat/101-two` 679ms
     ✓ workflows start picks the branch for the answer `B) Use branch feat/101-two — ship ships feat/101-two` 673ms
     ✓ workflows start ships after the refused answer dev is corrected in the same session 892ms
     ✓ workflows start picks option B of plan `#101 #102` for the answer `B. continue` 574ms
     ✓ workflows start picks option B of ship `#101 feat/101-one feat/101-two` for the answer `B. continue` 686ms
     ✓ workflows start ignores a merge target that is not dev or main: `to staging` 586ms
     ✓ workflows start ignores a merge target that is not dev or main: `into staging` 563ms
     ✓ workflows start ignores a merge target that is not dev or main: `to the `staging` branch` 574ms
     ✓ workflows start ignores a merge target that is not dev or main: `and merge to production` 539ms
     ✓ workflows start ignores a merge target that is not dev or main: `feat/101-export-csv-report to staging` 566ms
     ✓ workflows start ships the feature branch when the prompt names only the issue key on linear 472ms
     ✓ workflows start ships the feature branch when the prompt names only the issue key on jira 483ms
     ✓ workflows start asks when a branch word stands in a sentence: `#101 not hotfix-login` 641ms
     ✓ workflows start asks when a branch word stands in a sentence: `#101, fix the docs first` 654ms
     ✓ workflows start ships `hotfix-login.` as the branch hotfix-login 558ms
     ✓ workflows start stops ship on `main.` 363ms
     ✓ workflows start ships the branch word next to the GitHub reference `issue #101` 560ms
     ✓ workflows start ships the branch word next to the GitHub reference `issue: #101` 547ms
     ✓ workflows start ships the branch word next to the GitHub reference `GitHub issue: 101` 592ms
     ✓ workflows start ships the branch word next to the GitHub reference `(GitHub issue: #101),` 566ms
     ✓ workflows start ships the branch word next to the GitHub reference `<id> 101 </id>` 566ms
     ✓ workflows start ships the branch word next to the GitHub reference `<github_issue>101</github_issue>` 556ms
     ✓ workflows start ships the branch word next to the GitHub reference `<github_issue> 101 </github_issue>` 560ms
     ✓ workflows start ships the branch word next to the linear reference `issue ENG-101` 507ms
     ✓ workflows start ships the branch word next to the linear reference `issue: ENG-101` 538ms
     ✓ workflows start ships the branch word next to the linear reference `Linear issue: ENG-101` 525ms
     ✓ workflows start ships the branch word next to the linear reference `<id>ENG-101</id>` 507ms
     ✓ workflows start ships the branch word next to the linear reference `<linear_issue> ENG-101 </linear_issue>` 508ms
     ✓ workflows start ships the branch word next to the jira reference `issue ENG-101` 543ms
     ✓ workflows start ships the branch word next to the jira reference `Jira issue: ENG-101` 529ms
     ✓ workflows start ships the branch word next to the jira reference `<id>ENG-101</id>` 553ms
     ✓ workflows start ships the branch word next to the jira reference `<jira_issue> ENG-101 </jira_issue>` 593ms
     ✓ workflows start asks when a sentence holds a longer reference or a bare label: `GitHub issue: 101 fix the docs first` 285ms
     ✓ workflows start asks when a sentence holds a longer reference or a bare label: `#101 issue hotfix-login` 256ms
     ✓ workflows start asks when a sentence holds a longer linear reference 264ms
     ✓ workflows start asks when a sentence holds a longer jira reference 282ms
   ✓ bkit workflows start — one rule for the branch words of a prompt (10)
     ✓ workflows start ships the picked branch outside the feature of the session's checkout 723ms
     ✓ workflows start ships a branch the prompt names outside the feature of the session's checkout 1600ms
     ✓ workflows start ships a wrapped or punctuated branch name with a slash 3608ms
     ✓ workflows start ignores a merge target with a slash 2900ms
     ✓ workflows start asks about a branch word after switch, change or set 1928ms
     ✓ workflows start ships a branch word next to a merge target 3694ms
     ✓ workflows start ignores a merge target with a slash in its name 2820ms
     ✓ workflows start asks when the prompt rules out a branch with a slash in its name 3338ms
     ✓ workflows start ships a branch with a slash named in quotes or with end punctuation 3900ms
     ✓ workflows start reads origin/ before a branch name as that branch 2741ms
   ✓ bkit workflows start — switch, change and set as nouns (3)
     ✓ workflows start keeps the merge target in `#101 ship the change to dev` 548ms
     ✓ workflows start keeps the merge target in `#101 merge this change to main` 539ms
     ✓ workflows start keeps the merge target in `#101 ship the change set to dev` 548ms
   ✓ bkit workflows start — the words around a merge target (32)
     ✓ workflows start ships the branch `claude/change-login to dev` names 525ms
     ✓ workflows start ships the branch `#101 claude/change-login to dev` names 598ms
     ✓ workflows start ships the branch `#101 claude/switch-db to main` names 563ms
     ✓ workflows start ships the branch `feat/102-set-password to dev` names 513ms
     ✓ workflows start ships the branch `#101 branch=claude/change-login to dev` names 590ms
     ✓ workflows start ships the branch `#101 claude/change-login to staging` names 590ms
     ✓ workflows start ships the branch `#101 change-password to dev` names 588ms
     ✓ workflows start ships the branch `#101 fix/login-(v2)` names 578ms
     ✓ workflows start ships the branch `#101 branch=fix/login-(v2)` names 591ms
     ✓ workflows start ships the branch `#101 claude/done!` names 578ms
     ✓ workflows start reads a merge target after `to` in `#101 https://x.io/change-log to dev` 582ms
     ✓ workflows start reads a merge target after `to` in `#101 ship the CSV change to dev` 577ms
     ✓ workflows start reads a merge target after `to` in `#101 merge the login change to main` 580ms
     ✓ workflows start reads a merge target after `to` in `#101 ship the full set to main` 573ms
     ✓ workflows start reads a merge target after `to` in `#101 ship the config switch to dev` 553ms
     ✓ workflows start reads a merge target after `to` in `#101 ship all change to dev` 563ms
     ✓ workflows start reads a merge target after `to` in `#101 set auto-merge and ship to dev` 583ms
     ✓ workflows start reads a merge target after `to` in `#101 set auto-merge
and ship to dev` 576ms
     ✓ workflows start reads a merge target after `to` in `#101 the login change is approved and goes to dev` 585ms
     ✓ workflows start reads a merge target after `to` in `#101 ship the change-set to release/2.0` 564ms
     ✓ workflows start asks about the name after `to` in `#101 merge the last change to staging` 281ms
     ✓ workflows start asks about the name after `to` in `#101 ship the CSV change to release/2.0` 269ms
     ✓ workflows start asks about the name after `to` in `#101 ship the feature switch to release/2.0` 263ms
     ✓ workflows start asks about the name after `to` in `#101 set auto-merge and ship to release/2.0` 271ms
     ✓ workflows start asks about the branch in `#101 please switch it over to hotfix-login` 268ms
     ✓ workflows start asks about the branch in `#101 ship this, then change back to hotfix-login` 249ms
     ✓ workflows start asks about the branch in `#101 ship this
set this branch to hotfix-login` 246ms
     ✓ workflows start asks about the branch in `#101 and switch to the hotfix-login` 238ms
     ✓ workflows start asks about a name joined to a merge target: `#101 to release/1.0 and release/2.0` 247ms
     ✓ workflows start asks about a name joined to a merge target: `#101 to release/1.0 or release/2.0` 248ms
     ✓ workflows start asks about a name joined to a merge target: `#101 into release/1.0, release/2.0` 259ms
     ✓ workflows start asks about a name joined to a merge target: `#101 to release/1.0, and release/2.0` 266ms
   ✓ bkit workflows start — switch, change and set as verbs (23)
     ✓ workflows start asks about the name with a slash after the verb in `#101 set branch to claude/fix-login` 247ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 change branch to claude/fix-login` 251ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 now switch to claude/fix-login` 251ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 can you switch to claude/fix-login` 247ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 but switch to claude/fix-login` 254ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 ship it but change the branch to claude/fix-login` 250ms
     ✓ workflows start asks about the name with a slash after the verb in `now switch to claude/fix-login` 255ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 switch branches to claude/fix-login` 245ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 first switch to claude/fix-login` 256ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 change this to claude/fix-login` 253ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 set the ship branch to claude/fix-login` 248ms
     ✓ workflows start offers a name with a slash after set, and ships the one picked 648ms
     ✓ workflows start asks about a switch in the middle of a sentence 238ms
     ✓ workflows start asks about the branch after the verb in `#101 switch from feat/101-export-csv-report to claude/fix-login` 267ms
     ✓ workflows start asks about the branch after the verb in `#101 set branch to hotfix-login` 265ms
     ✓ workflows start asks about the branch after the verb in `#101 change branch to hotfix-login` 262ms
     ✓ workflows start asks about the branch after the verb in `#101 now switch to hotfix-login` 284ms
     ✓ workflows start asks about the branch after the verb in `#101 can you switch to hotfix-login` 287ms
     ✓ workflows start asks about the branch after the verb in `#101 (switch to hotfix-login)` 278ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 & release/2.0` 260ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 / release/2.0` 255ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 + release/2.0` 273ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 plus release/2.0` 274ms
   ✓ bkit workflows start — the checkout's feature branch without an issue (2)
     ✓ workflows start offers the checkout's feature branch for `ship the CSV change to staging` 252ms
     ✓ workflows start offers the checkout's feature branch for `switch to hotfix-login` 248ms
   ✓ bkit workflows start — a second issue read through MCP (1)
     ✓ workflows start reads the files of the newly picked issue after an exit 80 when an earlier issue was read 1140ms
   ✓ bkit workflows start — the word branch before a merge target (1)
     ✓ workflows start reads `branch` between `to` and a merge target 1645ms
   ✓ bkit workflows start — ship from the checkout of another issue (4)
     ✓ workflows start asks for the ship branch when the checkout belongs to another issue 736ms
     ✓ workflows start offers no ship branch when the run's issue has none 267ms
     ✓ workflows start ships without a question from any other checkout 1545ms
     ✓ workflows start takes a hand-made ship branch for no issue of a keyed tracker 820ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start from the session prompt: design, plan and build > workflows start for plan takes the design from origin/dev when local dev is behind
AssertionError: expected { route: 'go', askKind: null, …(75) } to match object { route: 'go', …(5) }
(94 matching properties omitted from actual)

- Expected
+ Received

  {
    "fid": "101-export-csv-report",
-   "parentFid": "101-export-csv-report",
-   "parentMonth": "202607",
-   "parentPath": "docs/plans/202607/101-export-csv-report-design.md",
-   "parentPromoted": true,
+   "parentFid": "",
+   "parentMonth": "",
+   "parentPath": null,
+   "parentPromoted": null,
    "route": "go",
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:8680:21
    8678|
    8679|     expect(go.code, go.err).toBe(0);
    8680|     expect(go.json).toMatchObject({
       |                     ^
    8681|       route: "go",
    8682|       fid: CSV_FID,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start from the session prompt: design, plan and build > workflows start for plan prints one line only when no design was found
AssertionError: expected [] to deeply equal [ Array(1) ]

- Expected
+ Received

- [
-   "[bkit-plan] no parent design found: this plan is written without one",
- ]
+ []

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:8698:77
    8696|     expect(without.code, without.err).toBe(0);
    8697|     expect(without.json).toMatchObject({ route: "go", parentFid: "" });
    8698|     expect((without.json.advisories as string[]).filter((a) => a === l…
       |                                                                             ^
    8699|
    8700|     const found = startRepo({

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 498 passed (500)
   Start at  09:03:40
   Duration  263.78s (tests 100%)

JUNIT report written to /tmp/bkit-test-report-96XMXZ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
