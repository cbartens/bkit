Enforced: true
Red: 7
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1169-cut-hardening-stops-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "shell-lex reads $'...' as one quoted word and does not decode its escapes" | red | failure: expected 'git' not to be 'git' // Object.is equality |
| 7 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › an exported GIT_DIR is not followed: reset --hard is judged by the clean folder it starts in" | red | failure: expected { …(2) } to match object { …(2) } |
| 8 | `.bkit/core/engine/commands/workflow/runs.test.ts` "accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow" | red | failure: [bkit-runs] PR 7 resolved in example/example [bkit-runs] workflow runs query failed for example/example/bkit-ci.yml at head 34ebffdcd30326818e0e3f88b4b81eda6d073c19 [bkit-runs] API error — rate_limit query also failed; auth / network / unknown API blip (distinct from 'no run') [bkit-runs] required head: 34ebffdcd30326818e0e3f88b4b81eda6d073c19 : expected 20 to be +0 // Object.is equality |
| 8 | `.bkit/core/engine/commands/workflow/status.test.ts` "issues an invocation for a status file that is a link inside the checkout, and the invocation resolves" | red | failure: expected '[bkit-status] --file docs/plans/20261…' not to contain 'is a symbolic link' |
| 9 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown" | red | failure: expected 'unknown' not to be 'unknown' // Object.is equality |
| 9 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "rejects source edits and unsafe generated output claims" | red | failure: expected { verdict: 'unknown', …(7) } to match object { verdict: 'PASS', …(1) } (6 matching properties omitted from actual) |
| 9 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "keeps source verified after a prior checkout-relative diagnostic output is removed" | red | failure: expected { verdict: 'unknown', …(7) } to match object { sourceStatus: 'verified' } (7 matching properties omitted from actual) |
| 10 | `.bkit/core/engine/commands/workflow/tests.test.ts` "a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task" | taken-over | taken over from TASK 5 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (56 tests | 1 failed) 238ms
   ✓ hold-once › an identical retry in the same session is allowed and marked retried 4ms
   ✓ hold-once › a different command or another session is refused again 2ms
   ✓ redactCommand › replaces tokens, KEY=value values and URL credentials 1ms
   ✓ hard tier › a --force-with-lease push is refused on every call 4ms
   ✓ hard tier › a --force-if-includes push is refused on every call 1ms
   ✓ hard tier › HUSKY=0, core.hooksPath, --no-verify and commit -n are refused 2ms
   ✓ hard tier › sudo and doas are refused 1ms
   ✓ hard tier › publish, gh repo delete, text ceiling raise and manage end are refused 1ms
   ✓ hard tier › root deletes and root chmod are refused 1ms
   ✓ refuse-once tier › recoverable git commands are refused once 2ms
   ✓ refuse-once tier › global installs, global git config, shared-stack commands and broad kills are refused once 1ms
   ✓ allow tier › git stash list and show are allowed anywhere 4ms
   ✓ allow tier › a bkit [skip ci] commit is not refused 2ms
   ✓ chained and wrapped forms keep their tier 2ms
   ✓ a command past the analysis limit is a hard deny with split advice 15ms
   ✓ a command past the parse deadline is refused once 1ms
   ✓ fetch tier › curl to an off-allowlist host is refused once 4ms
   ✓ secret tier › sending a .env file off the machine is a hard deny 2ms
   ✓ secret tier › a shell read of a .env file is refused once 7ms
   ✓ secret tier › a private-key content read is a hard deny on every host 1ms
   ✓ secret tier › an inline script or a grep pattern is not a file read; real reads still are 2ms
   ✓ secret tier › fixture commands that send .env values off the machine are hard denies 2ms
   ✓ lost-work tier › plain git restore and git clean are refused once, a forced clean is denied 1ms
   ✓ lost-work tier › one call checks each checkout once, however many places a cd leaves 1ms
   ✓ production tier › default-branch pushes, v* tags, gh pr merge and gh release delete are production 1ms
   ✓ production tier › a bare push with an unresolved branch and --all, --mirror or --tags are production 1ms
   ✓ production tier › a push to a feature branch that tracks main is refused once 60ms
   ✓ production tier › an empty DEFAULT_BRANCH render reads as main 4ms
   ✓ production tier › no verdict is ask unless production, chat and a prompting host 37ms
   ✓ edit tiers › a shell redirect into a ledger file is a hard deny 2ms
   ✓ edit tiers › a numbered-descriptor redirect into a ledger file is a hard deny 1ms
   ✓ chained forms › a ledger or live-file write after a refused-once or production command is a hard deny 8ms
   ✓ production › matching, wildcard and tag-glob refspecs and --follow-tags are production 5ms
   ✓ production tier › gh release create is production 3ms
   ✓ edit tiers › a shell write to a live hook or permission file is a hard deny 6ms
   ✓ chained forms › a shell write into a live hook or permission file is a hard deny 3ms
   ✓ edit tiers › a ledger or live-file write from a subfolder resolves against the checkout's top folder 3ms
   ✓ edit tiers › rm, unlink, truncate, shred, mv, cp, tee and dd of a ledger or live file are hard denies 13ms
   ✓ edit tiers › an in-place edit under an unreadable folder keeps the push and refuse-once verdicts 2ms
   ✓ edit tiers › the live-file pattern lists of gateguard-engine.js and guardrails-tiers.js are identical 1ms
   ✓ production tier › the fixture lists of gh writes and reads keep their tiers 0ms
   ✓ scratch › isScratchPath is true for a path under the repo-root tmp/, from the root and from a subfolder 1ms
   ✓ scratch › isScratchPath is true for a path outside the repository 1ms
   ✓ scratch › isScratchPath is false for src/tmp/, a root file named tmp-notes.md, and any path with no repository above the working directory 1ms
   ✓ scratch › isScratchPath compares real paths, so a symlinked spelling of the repository is not outside it 1ms
   ✓ scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout 2ms
   ✓ scratch › a shell write naming a repo file and a tmp/ file lists only the repo file 1ms
   ✓ scratch › a computed target beside a tmp/ target keeps the edit verdict with the unresolved-target reason and no tmp/ target 1ms
   ✓ scratch › a shell write from a linked worktree into the main checkout keeps the edit verdict 2ms
   ✓ scratch › isScratchPath from a linked worktree is false for a main-checkout file and for the main checkout's tmp/ 2ms
   ✓ scratch › a shell write from a scratch repository under tmp/ into the enclosing repository keeps the edit verdict 2ms
   ✓ scratch › isScratchPath from a scratch repository under tmp/ is false for a file of the enclosing repository 1ms
   ✓ scratch › isScratchPath is false for a path outside the repository that is not in a system temp folder 1ms
   ✓ scratch › a shell write outside the repository and outside the system temp folders keeps the edit verdict 3ms
   ✓ scratch › a shell move from tmp/ into an existing repo folder keeps the edit verdict and names the moved file 2ms
   × shell-lex reads $'...' as one quoted word and does not decode its escapes 3ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > shell-lex reads $'...' as one quoted word and does not decode its escapes
AssertionError: expected 'git' not to be 'git' // Object.is equality
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1226:27
    1224|   expect(hex).toHaveLength(1);
    1225|   expect(hex[0]).toHaveLength(2);
    1226|   expect(hex[0]?.[1]).not.toBe("git");
       |                           ^
    1227|   expect(hex[0]?.[1]).toContain("x67it");
    1228|   const newline = wordsOf("echo $'a\\nb'");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 55 passed (56)
   Start at  23:15:15
   Duration  397ms (tests 89%, setup 7%, transform 2%, import 1%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-BUHFcs/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts (55 tests | 1 failed) 24420ms
   ✓ context › a linked worktree whose FID holds a workflow lock is workflow context 84ms
   ✓ context › a live lock whose FID has no worktree makes the main checkout workflow context 81ms
   ✓ context › a live lock whose FID has a worktree leaves the main checkout a chat 77ms
   ✓ context › any manage active marker makes every checkout a managed run 83ms
   ✓ context › an unreadable manage active marker counts as a managed run 76ms
   ✓ context › a path segment that is not a canonical FID slug yields no FID 104ms
   ✓ context › inherited GIT_DIR, GIT_WORK_TREE and GIT_INDEX_FILE are stripped before git runs 125ms
   ✓ context › a failed context lookup falls back to chat in a feature worktree 82ms
   ✓ retry log › a retry from a linked worktree appends one 0600 line under the git common dir 78ms
   ✓ retry log › an active manage run gets the line in its inbox.jsonl 80ms
   ✓ retry log › a failed write leaves the retry running 80ms
   ✓ retry log › an unusable hold-once store lets the call run and records store-error 79ms
   ✓ retry log › two processes appending at once never interleave lines 105ms
   ✓ retry log › a refusal and its retry change no tracked file 94ms
   ✓ lost work › reset --hard over uncommitted work is a hard deny 181ms
   ✓ lost work › reset --hard on a clean feature worktree is allowed 93ms
   ✓ lost work › reset --hard on a clean main checkout is refused once 94ms
   ✓ lost work › a failed or timed-out git status check counts as at risk 8338ms
   ✓ lost work › branch -D is hard unless merged or pushed, then refused once 180ms
   ✓ lost work › single-file restore of a modified path is a hard deny 99ms
   ✓ lost work › a single-file restore or checkout counts as at risk when git status fails or times out 8252ms
   ✓ lost work › a forced git clean -x or -X counts as at risk on a clean tree 135ms
   ✓ feature worktree › plain git reset with nothing to lose runs 102ms
   ✓ feature worktree › git restore with nothing to lose runs 86ms
   ✓ feature worktree › git clean with nothing to lose runs 85ms
   ✓ feature worktree › git stash push with nothing to lose runs 101ms
   ✓ main checkout › a branch switch, stash push and plain reset, restore and clean are refused once 160ms
   ✓ context › decisions apply --by=owner is a hard deny in a managed run only 89ms
   ✓ lost work › worktree remove --force of a dirty linked worktree is a hard deny from a clean main checkout 113ms
   ✓ lost work › git -C into a dirty worktree keeps reset --hard a hard deny 183ms
   ✓ lost work › a cd, pushd or GIT_DIR into a dirty main checkout keeps reset --hard and restore . a hard deny 172ms
   ✓ lost work › a cd into a target the guard cannot resolve counts as at risk 107ms
   ✓ lost work › a cd into a clean worktree checks that worktree, not the call's own 168ms
   ✓ lost work › a cd that may not take effect checks the folder before it as well as its target 941ms
   ✓ lost work › a cd into a folder that does not exist also checks the checkout that would hold it 115ms
   ✓ lost work › a command chained by && after a cd runs only in the cd's folder 240ms
   ✓ lost work › cd - and popd go back to a folder the command moved from 205ms
   ✓ lost work › a TMPDIR the command sets decides where mktemp makes its folder 145ms
   ✓ lost work › a git command in a folder the command makes is judged by the checkout that holds it 118ms
   ✓ lost work › a cd to ~ or ~/x resolves with the home folder 110ms
   ✓ edit tiers › a cd that may not take effect keeps a ledger or live-file write a hard deny 96ms
   ✓ edit tiers › a ledger or live-file write through a symlinked folder is a hard deny 129ms
   ✓ edit tiers › a project in a subfolder of a bigger repository keeps its own ledgers and live files 106ms
   ✓ lost work › a cd to the checkout's own top folder resolves; an unresolved target says how to name it 215ms
   ✓ edit tiers › deleting a folder is a hard deny only when it holds a ledger or live file 175ms
   ✓ edit tiers › a write chained by && after a cd is judged in the cd's folder 102ms
   ✓ edit tiers › from a worktree or a nested project the protected files stay protected 120ms
   ✓ edit tiers › a cwd that is a symlink to a subfolder keeps the checkout's top folder 92ms
   ✓ production › a push of HEAD or a remote-only push from the default branch is production 134ms
   ✓ lost work › checkout without --, a forced switch and a forced branch delete keep their lost-work tier 375ms
   ✓ lost work › checkout or restore --theirs/--ours of a conflicted path is not denied 320ms
   ✓ lost work › fixture rows for --theirs/--ours split on the unmerged state of every path under them 374ms
   ✓ context › decisions apply --by owner in the space form is a hard deny in a managed run 106ms
   ✓ context › a worktree named for a Linear, Jira or issue-less FID with a live lock is workflow context 145ms
   × lost work › an exported GIT_DIR is not followed: reset --hard is judged by the clean folder it starts in 92ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts > lost work › an exported GIT_DIR is not followed: reset --hard is judged by the clean folder it starts in
AssertionError: expected { …(2) } to match object { …(2) }

- Expected
+ Received

  {
    "command": "export GIT_DIR=/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-hooks-tmp-hR0Nm9/bkit-guard-tiers-int-NKqPPq/repo/.git; git reset --hard",
-   "tier": StringNotMatching /^deny$/,
+   "tier": "deny",
  }

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:1189:58
    1187|     "GIT_DIR={main}/.git; export GIT_DIR; git reset --hard",
    1188|   ].map(fill)) {
    1189|     expect({ command, tier: tierAt(worktree, command) }).toMatchObject…
       |                                                          ^
    1190|       command,
    1191|       tier: expect.not.stringMatching(/^deny$/),

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 54 passed (55)
   Start at  23:15:16
   Duration  24.53s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-zD8Iyr/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/runs.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/runs.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/runs.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/runs.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops

 ❯ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests | 1 failed) 41605ms
   ✓ Markdown CI references (5)
     ✓ preserves the identity of actions/runs/123 2ms
     ✓ preserves the identity of actions/runs/123/attempts/2 0ms
     ✓ preserves the identity of pull/456 0ms
     ✓ still rejects distinct run references in Markdown 1ms
     ✓ still rejects malformed IDs and attempts inside links 0ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 713ms
   ✓ preserves the requested event for selected-workflow verification 578ms
   ✓ requires selected other-workflow success at the exact pushed head 870ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 946ms
     ✓ saves the failed job count without the capstone job 280ms
     ✓ a CI selection keeps the failed job names, capstone left out 514ms
     ✓ counts the capstone job when it is the only failed job 256ms
     ✓ saves no failed job count when no job failed 259ms
     ✓ counts fallback evidence jobs without the capstone job 77ms
     ✓ rejects ambiguous cross-repository and malformed attempt references 82ms
     ✓ filters branch and PR discovery by configured workflow and exact head 357ms
     ✓ freezes explicit workflow run attempt and all failed job pages 275ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 568ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 743ms
     ✓ rejects malformed empty workflow result count -1 without selecting local 245ms
     ✓ rejects malformed empty workflow result count 0.5 without selecting local 220ms
     ✓ rejects malformed empty workflow result count 1 without selecting local 214ms
     ✓ rejects a workflow result count smaller than its returned records 217ms
     ✓ validates normalized fallback evidence against the requested identity 116ms
   ✓ fixture gh stub (10)
     ✓ runs?head_sha=green-capstone returns the captured workflow_runs list 15ms
     ✓ runs/<id>/jobs returns the captured jobs list, --paginate is accepted 14ms
     ✓ runs?head_sha=<unknown> returns total_count 0 (no-run shape) 10ms
     ✓ BKIT_FAKE_GH_API_ERROR=1: every api call exits 1 with stderr 10ms
     ✓ rate_limit returns the requested fixture state 12ms
     ✓ non-api argv exits non-zero (loud on an unmocked boundary) 9ms
     ✓ BKIT_FAKE_RATELIMITED=1: the run list fails rate-limit-shaped, rate_limit still answers 21ms
     ✓ --paginate emits one document per page; --slurp collapses them into an array 31ms
     ✓ rejects a '../'-laden SHA (no path traversal out of the runs dir) 10ms
     ✓ pr view is keyed by --repo; without it the checkout fixture is read 27ms
   ❯ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 497ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 598ms
     ✓ checks the named repository base and fails closed on missing evidence 350ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 298ms
     ✓ rejects MCP green runs from another repository or workflow at the same head 363ms
     ✓ rejects MCP capstone jobs belonging to another run 438ms
     × accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 214ms
     ✓ accepts a green capstone at the head (exit 0) and says so 34ms
     ✓ rejects a failed run (12) 33ms
     ✓ rejects no run at the head (10) 18ms
     ✓ rejects runs that have not completed (11) 18ms
     ✓ rejects a green run at a superseded head (14), given --branch 27ms
     ✓ --fetch refreshes origin/<branch> before gating 196ms
     ✓ --fetch needs --branch (2) 1ms
     ✓ without --branch a superseded head is 10, not 14 (no invented attribution) 16ms
     ✓ rejects a run without the capstone job (13) 32ms
     ✓ rejects a cancelled run (15) 18ms
     ✓ rejects a green run whose capstone concluded 'cancelled' (12) 34ms
     ✓ rejects a green run whose capstone concluded 'skipped' (12) 33ms
     ✓ rejects a green run whose capstone concluded 'timed_out' (12) 33ms
     ✓ rejects a green run whose capstone concluded 'neutral' (12) 32ms
     ✓ rejects a green run whose capstone concluded 'action_required' (12) 34ms
     ✓ rejects a green run whose capstone concluded 'stale' (12) 33ms
     ✓ rejects a green run whose capstone concluded 'startup_failure' (12) 33ms
     ✓ exit 12 failed steps (10)
       ✓ a stale register alone is regenerable; the capstone is left out 33ms
       ✓ both floor steps failing is regenerable 33ms
       ✓ any failed step off the list makes the whole result unregenerable 34ms
       ✓ a job that concluded 'failure' with no failed step is {job}/ and unregenerable 34ms
       ✓ a job that concluded 'timed_out' with no failed step is {job}/ and unregenerable 34ms
       ✓ a job that concluded 'cancelled' with no failed step is {job}/ and unregenerable 33ms
       ✓ a timed-out step counts as failed 33ms
       ✓ bkit.testing.ciGenerated adds steps to the floor 62ms
       ✓ a step name alone does not match a {job}/{step} entry in another job 33ms
       ✓ refusals other than a failed run carry no failed steps 19ms
     ✓ --repo scopes --pr resolution (2)
       ✓ reads the head from the named repo, not the checkout's own PR 46ms
       ✓ logs the disagreement when the resolved repo differs from --repo 30ms
     ✓ skipped lanes (16 is opt-in) (5)
       ✓ a skipped lane alone does not refuse — the capstone's green settles it — but is reported 32ms
       ✓ refuses a skipped lane named in bkit.testing.ciRequired (16) 33ms
       ✓ a required lane naming a different lane does not refuse 32ms
       ✓ refuses when any of several required lanes was skipped 33ms
       ✓ sees a skipped lane on page 2 of a paginated jobs list, and the capstone on page 1 32ms
     ✓ a newer in-flight re-dispatch does not mask a completed green at the head 33ms
     ✓ tells an API error (20) from no run (10) 67ms
     ✓ shapes a rate-limit refusal from rate_limit (20) 28ms
     ✓ stderr noise on a successful gh call does not corrupt the JSON read 32ms
     ✓ an unparseable jobs response is an API error (20), not a missing capstone (13) 33ms
     ✓ gh missing from PATH exits 80 (use the MCP fallback), not an API error 1ms
     ✓ BKIT_SHIP_GATE_OVERRIDE (4)
       ✓ pinned to the refused head turns the refusal into 0 and appends the audit row 32ms
       ✓ a different SHA is ignored — the refusal stands 32ms
       ✓ honoured with no status file (no crash), the row goes to stderr 31ms
       ✓ an unwritable status file still exits 0 and emits the row to stderr (never invisible) 32ms
     ✓ config (5)
       ✓ capstone and CI workflow resolve from package.json when not passed 63ms
       ✓ bkit.testing.ciRequired resolves from package.json 32ms
       ✓ absent ciRequired means no refusal 32ms
       ✓ a malformed ciRequired falls back to none, never crashes 32ms
       ✓ a configured capstone that is a job in the run passes; one that is not is absent (13) 65ms
     ✓ missing --head is a usage error (2) 1ms
     ✓ an empty --head= is a usage error (2), not a gate refusal 7ms
     ✓ --event (5)
       ✓ --event push ignores a pull_request run: no push run is 10, not 11 17ms
       ✓ without --event the in-flight pull_request run reads as in progress (11) 18ms
       ✓ --event push selects the green push run beside an in-flight pull_request run 33ms
       ✓ --event push reds on a failed push run even when a newer pull_request run is green 31ms
       ✓ without --event the newer green pull_request run masks the failed push run 33ms
     ✓ --capstone-only (ship post-merge) (6)
       ✓ a failed run whose capstone passed passes: other jobs do not count 62ms
       ✓ a run still in progress whose capstone already passed passes 49ms
       ✓ a capstone still running is in progress (11) 34ms
       ✓ a failed capstone fails (12) even when every other job passed 33ms
       ✓ a cancelled capstone is 15; a completed run without the capstone is 13 66ms
       ✓ a required lane that was skipped does not refuse: the capstone alone decides 65ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 202ms
       ✓ a source change past the validated head refuses (17) and names the path 154ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 194ms
       ✓ --validated equal to --head is the plain head check 34ms
       ✓ --validated without --month / --fid is a usage error (2) 124ms
       ✓ a validated sha that is not an ancestor refuses (17) 144ms
   ✓ bkit runs mirror (18)
     ✓ green push run capstone -> 0 1ms
     ✓ waits through in-progress polls, then mirrors green 0ms
     ✓ waits through in-progress polls, then mirrors red (1) 0ms
     ✓ gate 12 (red) -> 1 with the gate's reason 0ms
     ✓ gate 15 (cancelled) -> 1 with the gate's reason 0ms
     ✓ gate 13 (capstone absent) -> 1 with the gate's reason 0ms
     ✓ gate 16 (required lane skipped) -> 1 with the gate's reason 0ms
     ✓ gate 7 (unknown gate exit (never a pass)) -> 1 with the gate's reason 0ms
     ✓ no push run past the absent window -> 3 naming [skip ci]; a superseded answer (14) counts as absent 0ms
     ✓ no push run yet inside the absent window keeps waiting 0ms
     ✓ still in progress at --max-minutes -> 4 0ms
     ✓ two API errors are retried; the third in a row -> 20 0ms
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 427ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 408ms
     ✓ e2e: green push run beside the PR's own in-flight run -> 0 43ms
     ✓ e2e: a red push run is not masked by a newer green PR run -> 1 32ms
     ✓ e2e: only the PR's own run exists -> absent, not in progress (3) 28ms
     ✓ usage: missing --head or a non-numeric minute value exits 2 1ms
   ✓ bkit runs wait (10)
     ✓ the dispatch probe matches the capstone's lane namespace, case-insensitive, by name or context 0ms
     ✓ is bounded: ceil(budget / interval) attempts, no sleep after the last 0ms
     ✓ found stops polling; every poll erroring is err with allErrored 0ms
     ✓ a sleep that overruns its window is blocked: hand the poll to the agent 0ms
     ✓ PR completed = no open checks; run targets are head-anchored 0ms
     ✓ CLI: found exits 0; --once not found exits 81 (end the turn, call again) 46ms
     ✓ CLI: the run probe reads the configured CI workflow, and --dispatch-if-absent triggers it 36ms
     ✓ CLI: a failed gh workflow run exits 5 37ms
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1051ms
     ✓ CLI: usage errors exit 2 12ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 204ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 381ms
     ✓ a failed re-trigger push names the cause in the log 608ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 600ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 663ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 355ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 155ms
     ✓ gh-error: every poll errored 144ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 346ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 428ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 343ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 540ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 504ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 181ms
     ✓ CLI: verdict JSON, body scan, exit codes 422ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 275ms
     ✓ CLI: dispatch without a run's invocation is refused, and nothing is polled or committed 156ms
     ✓ CLI: --poll-result=found is not a dispatch flag: a turn loop records what it saw with runs handoff 197ms
     ✓ CLI: --attempts=3 is not a dispatch flag: a turn loop records what it saw with runs handoff 190ms
     ✓ CLI: --all-errored is not a dispatch flag: a turn loop records what it saw with runs handoff 178ms
     ✓ CLI: --retriggered is not a dispatch flag: a turn loop records what it saw with runs handoff 162ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 561ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 640ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 620ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 608ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 273ms
     ✓ re-trigger on dev only uses the record of its own FID 301ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 448ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 330ms
   ✓ bkit runs declared (2)
     ✓ exit 0 when .github/workflows/<bkit.testing.ciWorkflow> exists, 1 when not 23ms
     ✓ the default bkit-ci.yml counts when no bkit.testing.ciWorkflow is configured 9ms
   ✓ scanBody (8)
     ✓ flags [skip ci] inherited into the landed commit body 40ms
     ✓ flags [ci skip] inherited into the landed commit body 37ms
     ✓ flags [no ci] inherited into the landed commit body 39ms
     ✓ flags [skip actions] inherited into the landed commit body 37ms
     ✓ flags [actions skip] inherited into the landed commit body 39ms
     ✓ flags [SKIP CI] inherited into the landed commit body 37ms
     ✓ passes a clean body, and a deliberate token in the SUBJECT (docs-only close) 73ms
     ✓ an empty or unreadable sha is an error, not a clean result 38ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --pr gates the PR's current head 73ms
     ✓ --pr refuses a title carrying a skip token (18) and --record writes the refusal row 21ms
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 174ms
     ✓ --snapshot scopes its run list and dev lookups to --repo 125ms
     ✓ --snapshot without --repo leaves its run list unscoped 71ms
     ✓ --squash-of gates the PR's squash commit; --capstone-only --record writes ship-merge-ci 76ms
     ✓ a refused capstone records FAIL with its reason 75ms
     ✓ --capstone-only --record writes no ship-merge-ci row while CI still running: exit in-progress is not a verdict 68ms
     ✓ --capstone-only --record writes no ship-merge-ci row while no run yet: exit no-run-at-this-head is not a verdict 43ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1127ms
       ✓ a wait that runs out exits 11 and writes no ship-merge-ci row 100ms
       ✓ an unreadable squash commit is an API error (20) before any wait 21ms
       ✓ needs --squash-of 1ms
     ✓ an unreadable PR is an API error (20) with no head 19ms
     ✓ takes exactly one of --head, --pr, --squash-of 8ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 159ms
       ✓ without --repo no call gains a --repo flag 201ms
       ✓ repoScopedGh appends --repo to workflow run, leaves gh api alone, and is a no-op without a repo 0ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 845ms
     ✓ an unmoved head needs no CI wait: validated at the code head, nothing dispatched 146ms
     ✓ exits 1 when the PR head cannot be read, 80 when gh needs auth 161ms
     ✓ refuses an unknown --reason 94ms
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 114ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 180ms
     ✓ ref uppercases a Linear or Jira key 0ms
     ✓ CI_DEV: a slug argument is the FID, on dev at origin/dev 107ms
     ✓ CI_DEV refuses the slug "../../etc" (exit 9) 65ms
     ✓ CI_DEV refuses the slug "12;rm -rf" (exit 9) 63ms
     ✓ CI_DEV refuses the slug "a/b" (exit 9) 70ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 134ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 133ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 145ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 463ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 491ms
     ✓ debug: a failure test run is a failed run 492ms
     ✓ debug: a timed_out test run is a failed run 476ms
     ✓ debug: a startup_failure test run is a failed run 486ms
     ✓ debug: a test run still in progress or cancelled is not returned 460ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 479ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 468ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 953ms
     ✓ an unknown phase exits 3; gh needing auth exits 80 128ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 238ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 406ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 504ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 314ms
     ✓ --file and --step go together 272ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1257ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 222ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 223ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 223ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 279ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 272ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 265ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 272ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 264ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 263ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/runs.test.ts > bkit runs gate > accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow
AssertionError: [bkit-runs] PR 7 resolved in example/example
[bkit-runs] workflow runs query failed for example/example/bkit-ci.yml at head 34ebffdcd30326818e0e3f88b4b81eda6d073c19
[bkit-runs] API error — rate_limit query also failed; auth / network / unknown API blip (distinct from 'no run')
[bkit-runs] required head:  34ebffdcd30326818e0e3f88b4b81eda6d073c19
: expected 20 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 20

 ❯ .bkit/core/engine/commands/workflow/runs.test.ts:1316:41
    1314|     f.write([bareRun], { total_count: 1, jobs: [bareJob] });
    1315|     const accepted = await f.gate();
    1316|     expect(accepted.code, accepted.err).toBe(0);
       |                                         ^
    1317|     expect(accepted.json).toMatchObject({ passed: true, runId: 1900 });
    1318|     for (const run of [

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 232 passed (233)
   Start at  23:15:41
   Duration  41.87s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Y4jVeF/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/status.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/status.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops

 ❯ .bkit/core/engine/commands/workflow/status.test.ts (113 tests | 1 failed) 1226ms
   ✓ debug evidence state (5)
     ✓ persists atomic selections and preserves identical evidence generations 5ms
     ✓ resumes saved evidence and replaces it only on explicit new selection 34ms
     ✓ clears saved CI routing immediately for explicit local selection 15ms
     ✓ counts reproduction and fixes only in the active generation 21ms
     ✓ orders covering gates for red tiers and preserves live off 28ms
   ✓ bkit status path (2)
     ✓ returns the main checkout's path outside a worktree, and whether it exists 31ms
     ✓ rejects a month that is not YYYYMM 0ms
   ✓ the status fold (4)
     ✓ skips a row it does not model (no type, an unknown type) and folds the rest 1ms
     ✓ ignores a row type it does not know 1ms
     ✓ refuses a line that is not JSON rather than folding around it (exit 3) 0ms
     ✓ a command reading the log reports the malformed line with exit 3 0ms
   ✓ bkit status route (21)
     ✓ reads the last verdict and failures of a step in the active run, per group 0ms
     ✓ reads a build-plan-execute row written before the step rename as build-plan-tasks 0ms
     ✓ prints the parentSha of the step's last row in the active run, per group 0ms
     ✓ prints the source of the step's last row in the active run, else null 0ms
     ✓ counts absent failures as 0 when a verdict is present 0ms
     ✓ reads an absent failures count on FAIL as null: the count is unknown, not 0 0ms
     ✓ does not leak a completed run's verdict into a fresh run 0ms
     ✓ reads strategy across ALL runs; the previous label does not move the next one 0ms
     ✓ gives STANDARD when no strategy is recorded 0ms
     ✓ prefers the run-level debugMode over an older step value, and reads pushMode and debugAttempt 0ms
     ✓ fails a --require'd mode that is missing or invalid 0ms
     ✓ is a usage error to require a step field without --step 0ms
     ✓ exits 3 when status.jsonl is missing 0ms
     ✓ falls back to the last step carrying debugMode / pushMode when no workflow-meta sets it 0ms
     ✓ reports an invalid mode as null, never as a mode 0ms
     ✓ a previous PIVOT label alone gives STANDARD: no failing test repeats 0ms
     ✓ a previous FINAL label alone gives STANDARD: no failing test repeats 0ms
     ✓ fails a --require'd strategy outside the ladder 0ms
     ✓ fails a --require'd verdict when the last DONE row carries none 0ms
     ✓ reads strategy per group, from the step's last DONE row, within its own workflow 0ms
     ✓ a non-numeric debugAttempt reads as 0 0ms
   ✓ bkit status route fix label from repeated failing tests (11)
     ✓ nextStrategy is STANDARD when no failing test failed in an earlier attempt 0ms
     ✓ nextStrategy is STANDARD for a round with no failing tests after an earlier PIVOT round 0ms
     ✓ nextStrategy is PIVOT when a failing test failed in one earlier attempt 0ms
     ✓ nextStrategy is FINAL when a failing test failed in two earlier attempts 0ms
     ✓ repeats count distinct earlier attempts, not re-runs under one attempt 0ms
     ✓ repeats read the rows of earlier runs of the workflow 0ms
     ✓ a row without failedTests counts as no repeat 1ms
     ✓ a group's repeats read only that group's gate rows 0ms
     ✓ route prints repeatTests with the repeated tests only 0ms
     ✓ a group gate row from an older attempt gives STANDARD and no repeat tests 0ms
     ✓ a gate row from an earlier run gives STANDARD when the active run has no gate row 0ms
   ✓ bkit status resume gate re-run (11)
     ✓ status resume prints gateRerun true for an open red-gate pause with only the loop question undecided 11ms
     ✓ re-runs the gate of a red-gate pause laid out in two files 20ms
     ✓ status resume prints gateRerun false when another question is undecided 8ms
     ✓ status resume prints gateRerun false for a closed pause 8ms
     ✓ status resume prints rerunFrom holistic for a red holistic pause 8ms
     ✓ a pause after build-plan-verify written before decisions counts ran resumes where a run with no file does: Step 8, decision 1 again 14ms
     ✓ a pause after build-holistic-gate written before decisions counts ran resumes where a run with no file does: Step 10, decision 1 again 14ms
     ✓ a pause after build-run-tests written before decisions counts ran resumes where a run with no file does: Step 12, decision 1 again 14ms
     ✓ a pause after build-plan-gaps-remediate written before decisions counts ran resumes where a run with no file does: Step 8, decision 1 again 14ms
     ✓ a pause after build-plan-gaps-remediate-holistic written before decisions counts ran resumes where a run with no file does: Step 7, decision 1 again 14ms
     ✓ status resume prints gateRerun false with no active run 7ms
   ✓ bkit status resume debug test round (4)
     ✓ a debug run stopped after Step 3 prints what counters derive and status route print for Step 3's round 7ms
     ✓ a debug run that resumes at Step 3 prints its last round, and one with no round prints null 13ms
     ✓ a debug run past Step 3 with no readable test round exits 4 7ms
     ✓ another workflow prints null test round fields 7ms
   ✓ bkit status route step fields (1)
     ✓ status route no longer prints cleanBase 1ms
   ✓ bkit status route --prompt-file (debug Step 1) (12)
     ✓ a fresh run: attempt 1, NORMAL, no repro, every gate 7ms
     ✓ a resumed run keeps its attempt number 7ms
     ✓ fix rounds used up across runs (debug.fix.maxAttempts) enter SOAK 7ms
     ✓ the fix limit comes from bkit.workflows.debug.fix.maxAttempts 13ms
     ✓ [soak] and [repro] in the prompt 7ms
     ✓ a resumed run that soaked continues in SOAK 7ms
     ✓ soak rows of a finished run do not force SOAK on the next run 7ms
     ✓ an escalation recorded only in workflow-meta survives a resume 7ms
     ✓ [live=off] in the prompt drops the live gate; the issue body is not read 14ms
     ✓ finds status.jsonl from --fid and --month 61ms
     ✓ refuses --prompt-file for another workflow, and a missing --file without --fid 1ms
     ✓ a missing prompt file is a usage error 0ms
   ✓ bkit status route --workflow=build publish (7)
     ✓ lets the publish token override publish.local 14ms
     ✓ reads publish.local on LOCAL without a token 7ms
     ✓ coerces publish false to true on a non-LOCAL runtime 6ms
     ✓ accepts --prompt-file with --workflow=build 6ms
     ✓ ignores publish=maybe and falls through to config 7ms
     ✓ refuses publish without a runtime-resolved row 7ms
     ✓ prints publishSource for token, local, remote and coerced 31ms
   ✓ bkit status route --expect (4)
     ✓ passes when every field holds the expected value 6ms
     ✓ exits 4 naming a field that holds another value 3ms
     ✓ an expected field is also required: missing exits 4 3ms
     ✓ checks a step field with --step, and refuses an unknown field 1ms
   ✓ bkit status meta (9)
     ✓ appends a workflow-meta row the route read then sees 0ms
     ✓ records openedPr, and refuses the removed --soak-entry and --decision 0ms
     ✓ --debug-attempt=run records the active run's number 0ms
     ✓ meta refuses --plan-source 0ms
     ✓ rejects ["--debug-mode=TURBO"] 0ms
     ✓ rejects ["--push-mode=REMOTE"] 0ms
     ✓ rejects ["--debug-attempt=0"] 0ms
     ✓ rejects [] 0ms
     ✓ never starts a log 0ms
   ✓ bkit status row (8)
     ✓ appends a typed row with fields parsed as JSON where they are JSON 1ms
     ✓ refuses the engine-only types decision-counts and decision-answer 0ms
     ✓ refuses --type=auto-decision and names bkit decisions record 0ms
     ✓ refuses ["--type=step-done"] 0ms
     ✓ refuses ["--type=Ship_Gate"] 0ms
     ✓ refuses ["--type=x","--field=at=now"] 0ms
     ✓ refuses ["--type=x","--field=Bad=1"] 0ms
     ✓ never starts a log (exit 3) 0ms
   ✓ bkit status row owner-pause friction (6)
     ✓ status row owner-pause appends one human-confirm friction row 36ms
     ✓ status row owner-pause skips the friction row when no step-done follows the last owner-pause with the same reason 31ms
     ✓ status row owner-pause with a new reason appends its own row with no step-done in between 49ms
     ✓ status row owner-pause in a later pause appends a same-key recurrence 47ms
     ✓ status row writes no friction row for other types or with BKIT_ENGINE_JOURNAL=off 12ms
     ✓ status row owner-pause keeps the status row and exits 4 when the friction row cannot be written 26ms
   ❯ bkit status invocation (8)
     ✓ issues invocation metadata from an explicit run and registered step 67ms
     ✓ refuses to issue an invocation into a status file outside the issuing checkout 50ms
     ✓ refuses to issue an invocation through a status file symlinked out of the checkout 31ms
     × issues an invocation for a status file that is a link inside the checkout, and the invocation resolves 22ms
     ✓ writes no absolute checkout path into the run's committed invocation event 71ms
     ✓ records the issued invocation in the run status log and rebuilds a deleted receipt 89ms
     ✓ binds group and attempt and registers setup, remediation and ship steps 116ms
     ✓ registers the no-plan conversion step 31ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/status.test.ts > bkit status invocation > issues an invocation for a status file that is a link inside the checkout, and the invocation resolves
AssertionError: expected '[bkit-status] --file docs/plans/20261…' not to contain 'is a symbolic link'

- Expected
+ Received

- is a symbolic link
+ [bkit-status] --file docs/plans/202611/logs/860-x/status.jsonl is a symbolic link; issue the invocation for the status file itself
+

 ❯ .bkit/core/engine/commands/workflow/status.test.ts:1853:23
    1851|       root,
    1852|     );
    1853|     expect(r.err).not.toContain("is a symbolic link");
       |                       ^
    1854|     expect(r.code).toBe(0);
    1855|     expect(typeof r.json.invocation).toBe("string");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 112 passed (113)
   Start at  23:16:24
   Duration  1.51s (tests 86%, import 7%, transform 6%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-GuaTgu/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests-base.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests-base.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops

 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests | 3 failed) 67641ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 619ms
     ✓ isolates two overlapping executed gates sharing requested output paths 1103ms
     ✓ keeps a queue-only contender from changing another gate's evidence 930ms
   ❯ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 1349ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 2874ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 1609ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 797ms
     ✓ uses tested on a local formal row with no source discriminator 1968ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 4876ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 3031ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 3679ms
     ✓ diagnostic comparison runs each unchanged failed file once 849ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 724ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 481ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 800ms
     ✓ cannot verify a comparison when the runner edits the tracked source 735ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 1261ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 666ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 2490ms
     ✓ does not attribute a later report generation to the original suite 1255ms
     ✓ compares distinct classes in one file with one runner invocation 1126ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 3067ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1211ms
     ✓ keeps gate generations separate across resume and reused log retries 2158ms
     ✓ recognizes passing reports and custom logs by captured provenance 989ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 2779ms
     × rejects source edits and unsafe generated output claims 2304ms
     ✓ invalidates passing observations when source or capture changes during comparison 2452ms
     × reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 634ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 397ms
     ✓ a failing file absent at the base commit is the branch's 236ms
     ✓ no JUnit report reads unknown 103ms
     ✓ an undeclared bkit:test:file reads unknown 222ms
     ✓ a failed base install reads unknown and removes the worktree 239ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 299ms
     ✓ copies the worktreeCopy entries into the base checkout 331ms
     ✓ no origin/dev ref reads unknown 129ms
     ✓ a base file run that writes no report reads unknown 317ms
     ✓ a missing required flag is a usage error 88ms
     ✓ a passing CI run at the exact base sha settles none without a local run 188ms
     ✓ a CI run that cannot settle the base falls back to the local run 1769ms
     ✓ a pull_request-event CI run at the base sha does not settle none 339ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 335ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 319ms
     ✓ the base test run does not inherit the hooks-off git config 315ms
     ✓ adopt follows the run's runtimeWorktrees 623ms
     ✓ worktreeInstall off reads unknown 147ms
     ✓ preserves pinned plain base numbers and nested-report case order 1449ms
   ❯ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 1344ms
     × keeps source verified after a prior checkout-relative diagnostic output is removed 2559ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 2020ms
     ✓ refuses to overwrite a symlink target at --out 1480ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 971ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 2607ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > unchanged failed-file diagnosis > rejects source edits and unsafe generated output claims
AssertionError: expected { verdict: 'unknown', …(7) } to match object { verdict: 'PASS', …(1) }
(6 matching properties omitted from actual)

- Expected
+ Received

  {
-   "sourceStatus": "verified",
-   "verdict": "PASS",
+   "sourceStatus": "changed",
+   "verdict": "unknown",
  }

 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:2219:47
    2217|     // 4. Executable bit on a generated output with unchanged bytes is…
    2218|     fs.chmodSync(logFull, 0o755);
    2219|     expect((await runDiag()).json.diagnostic).toMatchObject({
       |                                               ^
    2220|       verdict: "PASS",
    2221|       sourceStatus: "verified",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > unchanged failed-file diagnosis > reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown
AssertionError: expected 'unknown' not to be 'unknown' // Object.is equality
 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:2457:52
    2455|     const asRecorded = await diagnoseCapture(same);
    2456|     expect(asRecorded.code, asRecorded.err).toBe(0);
    2457|     expect(asRecorded.json.diagnostic.verdict).not.toBe("unknown");
       |                                                    ^
    2458|     expect(asRecorded.json.diagnostic).toMatchObject({
    2459|       verdict: "PASS",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > group 2 output containment and removed diagnostic receipts > keeps source verified after a prior checkout-relative diagnostic output is removed
AssertionError: expected { verdict: 'unknown', …(7) } to match object { sourceStatus: 'verified' }
(7 matching properties omitted from actual)

- Expected
+ Received

  {
-   "sourceStatus": "verified",
+   "sourceStatus": "changed",
  }

 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:3137:52
    3135|     fs.writeFileSync(path.join(f.cwd, relOut1), savedOut1Bytes);
    3136|     fs.chmodSync(path.join(f.cwd, relOut1), 0o755);
    3137|     expect((await runDiag(f.out)).json.diagnostic).toMatchObject({
       |                                                    ^
    3138|       sourceStatus: "verified",
    3139|     });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 51 passed (54)
   Start at  23:16:26
   Duration  67.87s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-kVlnsg/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops

 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (272 tests) 39137ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1179ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1039ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 386ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 313ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 371ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 494ms
     ✓ numbers runs within the workflow's active run and per step 494ms
     ✓ a PASS test-run row records no failed tests 535ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 308ms
     ✓ preserves the formal result when local evidence capture is unavailable 651ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 393ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 379ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 672ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 599ms
     ✓ --since-pass-of skips failing runs and steps it does not name 861ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 573ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 397ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 374ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 384ms
     ✓ a failed importer search runs the whole check 386ms
     ✓ --changed-since=feature-base starts at the feature's start commit 422ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 353ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 429ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ uncommitted code blocks the receipt until it is committed 382ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 312ms
     ✓ only the required push gate records a receipt 315ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 363ms
   ✓ bkit tests red / green (48)
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 359ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 410ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 309ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 375ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 309ms
     ✓ takeover (8)
       ✓ tests red records a passing pre-run takeover as updated against the run start 396ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 325ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 326ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 436ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 315ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 339ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 359ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 308ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 434ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 309ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 538ms

 Test Files  1 passed (1)
      Tests  272 passed (272)
   Start at  23:17:35
   Duration  39.51s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-TumSGa/junit.xml
```
