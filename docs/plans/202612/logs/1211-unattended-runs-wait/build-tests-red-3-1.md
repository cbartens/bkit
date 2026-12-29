Enforced: true
Red: 7
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1211-unattended-runs-wait-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 9 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "bkit_gate fails closed with waiting when bkit:question is on the issue without a pushed pause or answer" | red | failure: success: expected 'false' to be 'true' // Object.is equality |
| 10 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean" | red | failure: expected 'M docs/plans/202607/logs/eng-4-export…' to be '' // Object.is equality |
| 10 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting detects a headless debug Step 2 question handover even when tracker comment posting fails" | red | failure: expected +0 to be 1 // Object.is equality |
| 11 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again" | red | failure: expected { Object (waiting, answered, ...) } to match object { Object (waiting, answered, ...) } (3 matching properties omitted from actual) |
| 11 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker" | red | failure: expected { Object (waiting, answered, ...) } to match object { Object (waiting, answered, ...) } (3 matching properties omitted from actual) |
| 12 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "active build with a recent decision answer but no handover still blocks dispatch within 30 minutes" | red | failure: success: expected 'false' to be 'true' // Object.is equality |
| 13 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid" | red | failure: expected +0 to be 1 // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 205ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait

 ❯ .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts (78 tests | 2 failed) 193360ms
   ✓ bkit-cloud.yml ctx step — extracted bash (#363) (47)
     ✓ dev path — FID recovery + success/failure routing (T3, T4) (3)
       ✓ dev CI failure dispatches debug with FID recovered from the squash-merge commit scope 3244ms
       ✓ dev CI success is a no-op — skip=true, no dispatch, no counter write 469ms
       ✓ a non-conventional squash subject (no scope) fails safe — no-op, no dispatch, no crash 2198ms
     ✓ T16: a Linear-shaped commit scope (bar-123-slug) under the linear tracker dispatches 2659ms
     ✓ T16: a Jira-shaped commit scope under the github tracker has no issue — no dispatch 1858ms
     ✓ feat/** path — bkit_gate outcomes (10)
       ✓ github feat run passes the gate through the real bkit and stub gh 2360ms
       ✓ label removed gives label-absent, skip and a summary row 2033ms
       ✓ %s recorded fetch reply carrying bkit:auto passes the gate 2268ms
       ✓ jira marker AB2-12 dispatches 1342ms
       ✓ exit 80 reason=auth with BKIT_JIRA_API_KEY empty warns naming the secret and exits green 1171ms
       ✓ exit 80 reason=auth with BKIT_JIRA_API_KEY set names the secret but never prints its value 1343ms
       ✓ exit 80 reason=%s is unreadable with that reason and exits green 2023ms
       ✓ %s fetch output is unreadable reason=output-unparseable 2084ms
       ✓ absent node_modules/.bin/bkit warns bkit unavailable and exits green 526ms
       ✓ feat branch with no marker and no feature row gives no-issue 1196ms
     ✓ dev path — engine parse of the squash subject and merged-PR body (7)
       ✓ dev subject feat(<fid>): resolves the FID via --prompt-file and the issue via the feature row 3735ms
       ✓ linear-shaped FID under the github tracker gives no-issue and no dispatch 1831ms
       ✓ dev subject naming several issues is a no-FID no-op 1810ms
       ✓ dev arm with absent node_modules/.bin/bkit warns bkit unavailable and exits green 348ms
       ✓ dev arm passes the gate for a closed issue that still carries bkit:auto 2562ms
       ✓ dev subject feat(ab2-12-login-retry) under jira passes bkit_dev_dispatch_guard and dispatches 2484ms
       ✓ traversal FID from the subject or the merged-PR body is a no-FID no-op that writes nothing outside docs/plans/ 5172ms
     ✓ a github tracker in package.json passes the tracker gate and dispatches 3105ms
     ✓ dev path — cross-session loop cap (T5) (4)
       ✓ refuses to dispatch uncounted when package.json cannot be read 1001ms
       ✓ 4 dev-dispatch rows with the SAME headSha count as ONE cycle — cap not tripped 2457ms
       ✓ 4 DISTINCT failed headShas exhaust the default cap (2 + 2) — 5th dispatch no-ops with an operator-review notice 2469ms
       ✓ the set debug limits size the cap; an invalid limit takes its default of 2 4135ms
     ✓ fix/** is not a routed surface (3)
       ✓ the workflow_run trigger filter covers feat/** and dev only 362ms
       ✓ a fix/ branch reaching the ctx step (CI success) no-ops — no dispatch, no counter row 1274ms
       ✓ a fix/ branch reaching the ctx step (CI failure) no-ops — no dispatch, no counter row 1230ms
     ✓ feat/** path — FID recovery + cap exemption (T13, H1 regression) (6)
       ✓ T13/H1: a marker-less feat/** PR recovers the FULL FID slug from the branch (not truncated to '363') 2114ms
       ✓ F3: a non-FID-shaped branch (feat/add-oauth) no-ops cleanly instead of aborting the step 1239ms
       ✓ F3: a non-FID-shaped branch (feat/hotfix-login) no-ops cleanly instead of aborting the step 1334ms
       ✓ F3: a non-FID-shaped branch (feat/renovate-bump) no-ops cleanly instead of aborting the step 1398ms
       ✓ an issue-less marker resolves no issue — the step no-ops (/bkit-auto stays issue-only) 1331ms
       ✓ feat/** failure dispatches debug and is NOT subject to the dispatch cap 2059ms
     ✓ feat/** path — build-still-running guard (5)
       ✓ a build started minutes ago with no workflow-done no-ops the failure dispatch 2877ms
       ✓ a build started minutes ago with no workflow-done no-ops the success dispatch 2734ms
       ✓ a build whose newest row is over 30 min old is abandoned — dispatch proceeds 2626ms
       ✓ a finished build (workflow-done after workflow-started) does not block dispatch 2450ms
       ✓ a branch with no status.jsonl dispatches as before 2152ms
     ✓ M1 regression: an unparseable status.jsonl fails CLOSED (refuses to dispatch), not open 3062ms
     ✓ T17: a counter write that cannot land on origin/dev fails closed — skip=true, no phase/arg emitted 3433ms
     ✓ kill switch: bkit:auto revoked on the issue halts the dev dispatch even with cap budget remaining 2773ms
     ✓ stale-run guard: a dev CI run whose head_sha is not the latest completed CI head no-ops 3124ms
     ✓ kill switch precedes the stale-run guard: a revoked FID writes no drop telemetry 2599ms
     ✓ FID recovery reads the commit SUBJECT, not a scoped line in the body 1865ms
   ✓ bkit-cloud.yml summary row — jobs field from the Select hand-off (2)
     ✓ pass row's jobs field names codex:BKIT_OPENAI_API_KEY and the ignored claude job with its reason 2136ms
     ✓ no-agent row's jobs field names the recorded agent's missing BKIT_ secret and the ignored secrets 2175ms
   ✓ bkit-cloud.yml Select agent job — routing config source (1)
     ✓ Select agent job dispatches the agent recorded on dev for a feat branch that predates the recording 43ms
   ✓ bkit-cloud.yml gate step — per-job credential detection (21)
     ✓ BKIT_ANTHROPIC_API_KEY alone enables the run 28ms
     ✓ both federation variables, no key, enable the run 32ms
     ✓ only ANTHROPIC_FEDERATION_RULE_ID set: claude job no-ops with a notice naming ANTHROPIC_ORGANIZATION_ID 20ms
     ✓ only ANTHROPIC_ORGANIZATION_ID set: claude job no-ops with a notice naming ANTHROPIC_FEDERATION_RULE_ID 25ms
     ✓ no claude credential: notice names both the secret and the federation variables 33ms
     ✓ BKIT_ANTHROPIC_API_KEY alone sets enabled true 30ms
     ✓ BKIT_OPENCODE_API_KEY alone sets enabled true 25ms
     ✓ BKIT_OPENROUTER_API_KEY alone sets enabled true 19ms
     ✓ BKIT_OLLAMA_API_KEY alone sets enabled true 22ms
     ✓ BKIT_OPENAI_API_KEY alone sets enabled true 27ms
     ✓ enabled is true when any agent BKIT_ secret is set and false when none is 148ms
     ✓ absent bkit.cloud.agent selects no job and the notice names bkit install --auto= 32ms
     ✓ recorded claude with BKIT_ANTHROPIC_API_KEY selects only the claude job 34ms
     ✓ recorded claude with both federation variables and no API key selects the claude job 60ms
     ✓ recorded opencode with BKIT_OPENCODE_API_KEY selects only the opencode job 71ms
     ✓ recorded opencode with BKIT_OPENROUTER_API_KEY selects only the opencode job 41ms
     ✓ recorded opencode with BKIT_OLLAMA_API_KEY selects only the opencode job 42ms
     ✓ recorded codex selects only codex while BKIT_ANTHROPIC_API_KEY is also set 40ms
     ✓ recorded agent without its secret selects no job and names the missing secret 39ms
     ✓ recorded cursor selects no router job 35ms
     ✓ recorded none selects no router job 37ms
   ❯ bkit-cloud.yml waiting-question gate and build resume (7)
     ✓ both CI triggers skip an unanswered build and report waiting 6783ms
     ✓ CI success routes ship to the answered build 10503ms
     ✓ CI failure routes debug to the answered build 10751ms
     ✓ neither trigger accepts a stale, unrelated or unauthorized answer 37354ms
     ✓ recent activity permits only a released and answered build to resume 14069ms
     × bkit_gate fails closed with waiting when bkit:question is on the issue without a pushed pause or answer 4325ms
     × active build with a recent decision answer but no handover still blocks dispatch within 30 minutes 4459ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts > bkit-cloud.yml waiting-question gate and build resume > bkit_gate fails closed with waiting when bkit:question is on the issue without a pushed pause or answer
AssertionError: success: expected 'false' to be 'true' // Object.is equality

Expected: "true"
Received: "false"

 ❯ .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts:2141:47
    2139|       const result = runWaitingCtx(conclusion, headSha);
    2140|       expect(result.status, `${conclusion}: ${result.stderr}`).toBe(0);
    2141|       expect(result.outputs.skip, conclusion).toBe("true");
       |                                               ^
    2142|       expect(result.outputs.phase, conclusion).toBeUndefined();
    2143|       expect(result.outputs.arg, conclusion).toBeUndefined();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts > bkit-cloud.yml waiting-question gate and build resume > active build with a recent decision answer but no handover still blocks dispatch within 30 minutes
AssertionError: success: expected 'false' to be 'true' // Object.is equality

Expected: "true"
Received: "false"

 ❯ .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts:2191:47
    2189|       const result = runWaitingCtx(conclusion, headSha);
    2190|       expect(result.status, `${conclusion}: ${result.stderr}`).toBe(0);
    2191|       expect(result.outputs.skip, conclusion).toBe("true");
       |                                               ^
    2192|       expect(result.outputs.phase, conclusion).toBeUndefined();
    2193|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 76 passed (78)
   Start at  18:02:35
   Duration  193.94s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-qc8yGY/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

Found 0 warnings and 0 errors.
Finished in 319ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (196 tests | 5 failed) 285077ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 531ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1850ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 422ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 683ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 397ms
     ✓ writes no limits for a workflow with no ask point 380ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 346ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 520ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 725ms
       ✓ a new run in the same chat gets its own session row 461ms
       ✓ names the host with no session field when the host sets no chat-id variable 364ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 720ms
       ✓ workflows start writes a session row with platform unknown when no host is found 713ms
       ✓ a run resumed in another host gets a second session row naming that host 1054ms
     ✓ opens the next run after a finished one, and after another workflow's run 503ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 459ms
     ✓ design / plan / build / debug book in the current worktree 461ms
     ✓ refuses when the lock is live, writing no row 298ms
     ✓ --lock-held checks the lock is ours 495ms
     ✓ rejects an unknown workflow 164ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 389ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 719ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 441ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 341ms
     ✓ an OPEN decision of an earlier run never resurfaces 387ms
     ✓ an OPEN decision mid-build prints its header fields 337ms
     ✓ openDecision carries the Gate header 357ms
     ✓ openDecision carries the Source changed header 355ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 384ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 733ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 341ms
     ✓ openDecision gate is null without the header 384ms
     ✓ openDecision gate ignores a Gate line below the header 473ms
     ✓ reads Test attempt from a tests pause 421ms
   ❯ waiting question handovers (7)
     ✓ handover --post --question sets bkit:question and prints label transition 1004ms
     ✓ handover --post without --question leaves bkit:question unset 733ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 939ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 618ms
     ✓ fail --post drops bkit:question when adding bkit:failed 603ms
     × handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 1582ms
     × waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 902ms
   ❯ unattended workflow waiting (13)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 378ms
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 678ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 1529ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 3706ms
     ✓ waiting locates the feature build from main for ship and debug 1358ms
     ✓ waiting exits 0 for a completed or failed run 707ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 330ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 979ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 911ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 1407ms
     × waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again 290ms
     × waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker 257ms
     × waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid 431ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 968ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 991ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 1237ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 1238ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 795ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 512ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 372ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2582ms
     ✓ --flush with nothing to record commits and pushes nothing 1517ms
     ✓ --flush carries the named worktree's logs into the dev commit 2677ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2764ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3202ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3151ms
     ✓ closePr titles the PR by the record it carries 3211ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 16044ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 5029ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 5511ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3363ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2789ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2654ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2685ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3089ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 4528ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 14159ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2699ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2752ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 4066ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 2796ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 2755ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 3517ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 3545ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 3495ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 3016ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 3404ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 3160ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 4643ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 4924ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 5025ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 3453ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2661ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 3983ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2410ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2952ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 817ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 618ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 1212ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 1001ms
       ✓ --ref, no push → route stop, no message 591ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 871ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 2490ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 3044ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1942ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 2329ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 2748ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 2348ms
     ✓ --push on dev never carries a row whose references name another feature 2635ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 2193ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 4700ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2073ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1476ms
     ✓ rejects --push with --flush, and --flush outside ship 190ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 5219ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 174ms
     ✓ exits 12 when there is no versioned draft 178ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 179ms
     ✓ stamps the anchor from the runtime-resolved base commit 229ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 308ms
     ✓ promote copies the plan only 198ms
     ✓ rejects a workflow other than design or plan 170ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 325ms
     ✓ names the branch, not the remote-tracking ref, in each URL 343ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 793ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 372ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 358ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 372ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1549ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 484ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1480ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 500ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 548ms
     ✓ a second run's record does not let this FID's close commit 592ms
     ✓ record is present after workflows close and before the push 1205ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2641ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 3002ms
       ✓ a run closed by workflow-failed keeps no parked copy 3075ms
       ✓ a run closed by workflow-done keeps no parked copy 2793ms
       ✓ a FAILED run gets no row 2821ms
       ✓ a DONE run gets no row 2945ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2907ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 328ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 397ms
     ✓ a run with no issue holds the prompt alone 342ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 780ms
     ✓ --plan is appended when the file exists and skipped when it does not 504ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 880ms
     ✓ a missing prompt file exits 13 384ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 529ms
     ✓ a grill file that was never appended is appended once, after a blank line 472ms
     ✓ a workflow with no grill file writes exactly the sections 368ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 1707ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 1080ms
     ✓ puts each --line after the summary, in flag order 1140ms
     ✓ refuses --final-return without --summary-file 262ms
     ✓ --summary prints the file and keeps a copy in --outbox 1380ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 1235ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 253ms
     ✓ a missing summary file exits 13 before anything is written 287ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 343ms
     ✓ a folder outside the outbox sessions folder is kept 301ms
     ✓ without --session-dir prints no sessionRemoved 292ms
   ✓ bkit workflows summary (17)
     ✓ passes publish into the summary input 79ms
     ✓ lists ship-failure rows from a run started before their removal 31ms
     ✓ counts an assumed item in an engine file once 79ms
     ✓ summary is FAIL when a plan task is not done 40ms
     ✓ summary is CONCERNS when a deferral was written 34ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 29ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 39ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 29ms
     ✓ summary recommends /bkit-debug on FAIL 57ms
     ✓ summary reports the last attempt 22ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 31ms
     ✓ a design summary carries the organised design's open questions 29ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 32ms
     ✓ ship rolls up choice rows written after a resumed ship run started 31ms
     ✓ ship rolls up the settled-question rows of an earlier plan run 31ms
     ✓ refuses a status file with no run of the workflow, and a missing one 6ms
     ✓ workflows summary marks a build from an unreviewed plan as CONCERNS 42ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 578ms
     ✓ a resumed start with another session keeps the run's first link 829ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 560ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 2257ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 957ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1913ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 777ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 2574ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 663ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 449ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 781ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 576ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 721ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 896ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 317ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > waiting question handovers > handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean
AssertionError: expected 'M docs/plans/202607/logs/eng-4-export…' to be '' // Object.is equality

- Expected
+ Received

+ M docs/plans/202607/logs/eng-4-export-csv/status.jsonl

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:959:47
    957|     expect(handover.json).toMatchObject({ pushed: true, route: "stop" …
    958|     expect(tracker.labels).toEqual(["customer", "bkit:debug", "bkit:qu…
    959|     expect(git(cwd, "status", "--porcelain")).toBe("");
       |                                               ^
    960|
    961|     const cloneDir = fs.realpathSync(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > waiting question handovers > waiting detects a headless debug Step 2 question handover even when tracker comment posting fails
AssertionError: expected +0 to be 1 // Object.is equality

- Expected
+ Received

- 1
+ 0

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:1040:39
    1038|       "--issue=ENG-4",
    1039|     ]);
    1040|     expect(waiting.code, waiting.err).toBe(1);
       |                                       ^
    1041|     expect(waiting.json).toMatchObject({
    1042|       waiting: true,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > unattended workflow waiting > waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again
AssertionError: expected { Object (waiting, answered, ...) } to match object { Object (waiting, answered, ...) }
(3 matching properties omitted from actual)

- Expected
+ Received

  {
-   "answered": true,
+   "answered": false,
    "fid": "12-export-csv",
-   "waiting": false,
+   "waiting": true,
    "workflow": "build",
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:1640:25
    1638|     const result = await inspectWaiting(cwd, "build", "--check-answere…
    1639|     expect(result.code, result.err).toBe(0);
    1640|     expect(result.json).toMatchObject({
       |                         ^
    1641|       waiting: false,
    1642|       answered: true,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > unattended workflow waiting > waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker
AssertionError: expected { Object (waiting, answered, ...) } to match object { Object (waiting, answered, ...) }
(3 matching properties omitted from actual)

- Expected
+ Received

  {
-   "answered": true,
+   "answered": false,
    "fid": "12-export-csv",
-   "waiting": false,
+   "waiting": true,
    "workflow": "build",
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:1718:25
    1716|     const result = await inspectWaiting(cwd, "build", "--check-answere…
    1717|     expect(result.code, result.err).toBe(0);
    1718|     expect(result.json).toMatchObject({
       |                         ^
    1719|       waiting: false,
    1720|       answered: true,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > unattended workflow waiting > waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid
AssertionError: expected +0 to be 1 // Object.is equality

- Expected
+ Received

- 1
+ 0

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:1793:37
    1791|       "--issue=12",
    1792|     ]);
    1793|     expect(result.code, result.err).toBe(1);
       |                                     ^
    1794|     expect(result.json).toMatchObject({
    1795|       waiting: true,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  1 failed (1)
      Tests  5 failed | 191 passed (196)
   Start at  18:05:53
   Duration  286.49s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-jhUEBO/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
