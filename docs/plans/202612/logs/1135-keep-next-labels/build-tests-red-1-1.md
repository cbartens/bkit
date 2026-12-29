Enforced: true
Red: 12
Accepted: 1
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1135-keep-next-labels-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/issues.test.ts` "transitionLabels sets and clears next:* alongside bkit:<phase> and refuses combining --phase with --next" | red | failure: expected [ 'customer', 'bkit:plan', …(2) ] to deeply equal [ 'customer', 'bkit:plan', …(2) ] |
| 1 | `.bkit/core/engine/commands/workflow/issues.test.ts` "bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira" | red | failure: github: expected 2 to be +0 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/tracker.test.ts` "writeLabels creates missing next:* label on linear before updating issue labels and state" | passed-accepted | passes; accepted by the tests step: existing writeLabels creates missing names then writes labels and state separately; affected file passed in /tmp/1135-fresh-task2-check.log |
| 1 | `.bkit/core/engine/commands/workflow/tracker.integration.test.ts` "CLI close persists next label alongside phase and unrelated labels" | red | failure: [bkit-issues] unknown flag --next : expected 2 to be +0 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail adds next:debug only when --next-step targets /bkit-debug" | red | failure: expected [ 'bkit:design', 'bkit:auto', …(3) ] to deeply equal [ 'bkit:design', 'bkit:auto', …(2) ] |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI" | red | failure: expected [ 'customer', 'bkit:auto', …(2) ] to deeply equal [ 'customer', 'bkit:auto', …(3) ] |
| 2 | `.bkit/core/engine/commands/workflow/issues.test.ts` "auto failure uses issues labels and preserves unrelated labels without next:debug" | red | failure: expected [ 'customer', 'bkit:plan', …(3) ] to deeply equal [ 'customer', 'bkit:plan', …(2) ] |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "merged ship failure preserves label order while replacing stale next labels" | red | failure: expected [ 'first', 'bkit:auto', …(3) ] to deeply equal [ 'first', 'bkit:auto', …(4) ] |
| 2 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "real failure command queues debug only for a debug next step and rejects auto workflow" | red | failure: expected [ 'bkit:build', 'bkit:auto', …(3) ] to deeply equal [ 'bkit:build', 'bkit:auto', …(2) ] |
| 3 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "close issues labels lines pass the lifecycle --next value" | red | failure: expected '## 🤖 Step 8 — Close Workflow\n\n**Ru…' to match /issues labels[^\n]*--next=build[^\n]*…/ |
| 3 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "build Failure Path passes --next-step and Steps 7-14 hold /bkit-debug as NEXT_STEP" | red | failure: expected '## 🤖 Failure Path\n\n1. Write the er…' to match /workflows fail[^\n]*--next-step=/ |
| 4 | `.bkit/core/engine/tools/instructions.test.ts` "tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker" | red | failure: expected '**Tracker next labels:** An issue wit…' not to match /Do not put a `next:\*` label alongsid…/ |
| 4 | `.bkit/core/engine/tools/instructions.test.ts` "update-tracker preserves reviewed workflow queues and excludes active merged and standing issues" | red | failure: expected ' - **Labels:**\n - **If** a wor…' not to match /workflow label[^\n]*is present[^\n]*r…/ |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/issues.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/issues.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/issues.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/issues.test.ts


 RUN  v5.1.0 .

 ❯ .bkit/core/engine/commands/workflow/issues.test.ts (111 tests | 3 failed) 2510ms
   ❯ orthogonal workflow queues (3)
     × auto failure uses issues labels and preserves unrelated labels without next:debug 38ms
     × transitionLabels sets and clears next:* alongside bkit:<phase> and refuses combining --phase with --next 1ms
     × bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 10ms
   ✓ bkit issues text (9)
     ✓ drops comments whose first line is the generated marker, keeps human ones 0ms
     ✓ a comment that only MENTIONS the marker later on is human input 0ms
     ✓ keeps only what follows the LAST whole-line cut marker, marker dropped 0ms
     ✓ a stamped marker and Jira's HTML <h6> markers count; HTML prose does not 0ms
     ✓ an inline mention of the cut token does not cut 0ms
     ✓ drops generated comments BEFORE cutting, so a marker inside bkit's own comment never cuts 0ms
     ✓ sorts oldest first when every comment has a timestamp, else keeps the given order 0ms
     ✓ reads files: GitHub created_at array and Linear {comments} wrapper; cut honours sort order 10ms
     ✓ exits 3 on a missing or malformed file and 2 with no input at all 9ms
   ✓ bkit issues labels (25)
     ✓ a new phase drops the old phase, next:* and bkit:failed, keeps bkit:auto and foreign labels 12ms
     ✓ drops every other phase label, however many there are 0ms
     ✓ debug is a phase: it replaces the phase it debugs and clears bkit:failed 12ms
     ✓ a Failure Path keeps the phase label and next:* is left alone without a phase 0ms
     ✓ failed on adds, failed off removes, and a no-op reports changed=false 37ms
     ✓ merged drops every phase label and bkit:failed; refuses --failed=on with it 30ms
     ✓ autoRouteSuffix follows an exact bkit:auto label, with or without a transition 46ms
     ✓ refuses an unknown phase or on/off value 26ms
     ✓ builds the two board payloads from bkit.tracker.github.project 24ms
     ✓ board is null with a reason for {"tracker":{"default":"github","github":{"project":false}}} 15ms
     ✓ board is null with a reason for {"tracker":{"default":"github"}} 15ms
     ✓ board is null with a reason for {"tracker":{"default":"github","github":{"review":"QA"}}} 16ms
     ✓ board is null with a reason for {"tracker":{"default":"github","github":{"project":"https://github.com/acme/example"}}} 15ms
     ✓ board is null with a reason for {"tracker":{"default":"linear","github":{"project":"https://github.com/orgs/acme/projects/3/views/1"}}} 15ms
     ✓ board is null with a reason for {"tracker":{"default":"jira","github":{"project":"https://github.com/orgs/acme/projects/3/views/1"}}} 15ms
     ✓ board is null with a reason for {} 15ms
     ✓ trackerState for {"tracker":{"default":"linear"}}: phase start "started", hand-off "In Review" 35ms
     ✓ trackerState for {"tracker":{"default":"linear","linear":{"review":"Code Review"}}}: phase start "started", hand-off "Code Review" 35ms
     ✓ trackerState for {"tracker":{"default":"jira"}}: phase start "In Progress", hand-off "In Review" 33ms
     ✓ trackerState for {"tracker":{"default":"jira","jira":{"review":"Code Review"}}}: phase start "In Progress", hand-off "Code Review" 37ms
     ✓ trackerState for {"tracker":{"default":"jira","jira":{"progress":"Doing","review":"QA"}}}: phase start "Doing", hand-off "QA" 40ms
     ✓ trackerState for {"tracker":{"default":"github"}}: phase start null, hand-off null 36ms
     ✓ trackerState for {}: phase start null, hand-off null 33ms
     ✓ targets a personal board as owner_type user, with the Status option names overridden 24ms
     ✓ --board on a configured board needs --issue and --owner-repo 22ms
   ✓ bkit issues comment (34)
     ✓ Step 1 with the workflow heading and the tree link 33ms
     ✓ progress header reads Group: x/y 15ms
     ✓ renders header fields in the order the flags were given 77ms
     ✓ summary: artifact link at --ref, then the artifact verbatim 16ms
     ✓ artifact path#Heading links that section of the rendered doc 16ms
     ✓ headingAnchor("Overview") is GitHub's "overview" 0ms
     ✓ headingAnchor("Step 2 — Worktree Setup") is GitHub's "step-2--worktree-setup" 0ms
     ✓ headingAnchor("`bkit issues comment` (v4.9)") is GitHub's "bkit-issues-comment-v49" 0ms
     ✓ headingAnchor("snake_case and-hyphen") is GitHub's "snake_case-and-hyphen" 0ms
     ✓ headingAnchor("Ünïcode Überschrift") is GitHub's "ünïcode-überschrift" 0ms
     ✓ close: tree, PR and run links, then Artifacts and Telemetry sections 16ms
     ✓ raw lines follow the links (Fetch Context's not-configured line) 16ms
     ✓ failure: step, sub-step, error, and the last 20 stderr lines fenced 22ms
     ✓ failure: --error-file carries the error text, trailing newlines dropped; a missing file exits 3 20ms
     ✓ a stderr capture holding backticks cannot close its fence 15ms
     ✓ handover: link and handover content 15ms
     ✓ audit: slug heading, header fields, and the summary 15ms
     ✓ defuses a whole-line cut marker copied in from an artifact 16ms
     ✓ every body opens with the generated marker, so the next run's text drops it 16ms
     ✓ refuses ["--step-title=X"] (exit 2) 11ms
     ✓ refuses ["--step-number=1"] (exit 2) 11ms
     ✓ refuses ["--step-number=x1","--step-title=X"] (exit 2) 12ms
     ✓ refuses ["--kind=failure","--step-number=1","--step-title=X"] (exit 2) 11ms
     ✓ refuses ["--kind=other"] (exit 2) 12ms
     ✓ refuses ["--step-number=1","--step-title=X","--tree=dev"] (exit 2) 12ms
     ✓ refuses ["--step-number=1","--step-title=X","--owner-repo=o/r","--artifact=a.md"] (exit 2) 12ms
     ✓ refuses ["--step-number=1","--step-title=X","--owner-repo=o/r","--ref=dev","--artifact=a.md#"] (exit 2) 12ms
     ✓ refuses ["--step-number=1","--step-title=X","--field=novalue"] (exit 2) 12ms
     ✓ refuses ["--step-number=1","--step-title=X","--group-count=2"] (exit 2) 11ms
     ✓ refuses ["--step-number=1","--step-title=X","--workflow-heading"] (exit 2) 12ms
     ✓ refuses ["--kind=audit"] (exit 2) 12ms
     ✓ refuses ["--kind=audit","--audit-slug=Bad Slug"] (exit 2) 12ms
     ✓ audit comment derives Findings from --report 27ms
     ✓ exits 3 when a body, section or stderr file is missing 23ms
   ✓ issues reaches the tracker only through tracker.ts (1)
     ✓ never shells out or fetches itself 0ms
   ✓ bkit issues comment --post (7)
     ✓ without --post prints no tracker key and calls nothing 15ms
     ✓ skips tracker none and an issue-less FID 44ms
     ✓ posts the printed body; an identical recent comment is not posted twice 43ms
     ✓ renders audit comments from the report and preserves tracker adapters 92ms
     ✓ a failed post exits 0 with done false and the reason 26ms
     ✓ prints commentFile: the multi-line comment byte-for-byte, for the MCP fallback 25ms
     ✓ --file: an engine-action row per run dedups a re-run without reading the issue 43ms
   ✓ bkit issues comment workflow-run proof (7)
     ✓ refuses a call with no workflow-run proof and prints no body 15ms
     ✓ refuses an unproven post before any tracker request 12ms
     ✓ session proof accepts a path under the outbox sessions folder even once deleted and refuses one outside it 42ms
     ✓ status proof accepts a status file with a run of the workflow and refuses a missing file or one without that run 35ms
     ✓ audit proof accepts a body file in its own audit outbox folder and refuses one elsewhere 39ms
     ✓ refuses a call whose proof cannot be resolved 15ms
     ✓ checks the run proof before skipping an issue-less call 49ms
   ✓ bkit issues comment summary (1)
     ✓ the comment verb's summary says it is for workflow steps only 0ms
   ✓ bkit issues fetch (5)
     ✓ writes the description raw, comments oldest first and the facts; prints facts, never the body 16ms
     ✓ fetch prints terminal in its facts and in issue-facts.json 16ms
     ✓ needs --session-dir or --outbox; skips tracker none and an issue-less run 37ms
     ✓ exits 80 with the reason on a network failure and writes nothing 15ms
     ✓ exits 80 with reason auth when the key is unset, never printing a key 15ms
   ✓ bkit issues blocked-by (3)
     ✓ prints each blocker's state and how many are still open 15ms
     ✓ skips with tracker none 15ms
     ✓ exits 80 with the reason when the tracker read fails 15ms
   ✓ bkit issues related (10)
     ✓ writes ordinary related issue content inside the shared untrusted fence 17ms
     ✓ fetches each hit in rank order, up to --top, and writes the related-issues layout 16ms
     ✓ writes each hit's URL on its own line under the heading, and no URL line when it has none 16ms
     ✓ no hits is written as an inconclusive search, never as no related issues 15ms
     ✓ skips and names unreadable or malformed hits while writing readable hits inside the fence 16ms
     ✓ skips a single unreadable hit with a per-hit error instead of exiting 80 16ms
     ✓ a hit that cannot be fetched exits 80 and writes nothing 15ms
     ✓ exits 80 and writes nothing when tracker transport or scope fails for every hit 22ms
     ✓ skips a single 403 hit when another related hit is readable 16ms
     ✓ a hits file that is not a list of ids exits 3 15ms
   ✓ bkit issues labels --write (5)
     ✓ reads the labels itself, writes the transition and the state, prints tracker done 21ms
     ✓ a failed read prints done false and the transition of the given --label set 20ms
     ✓ skips tracker none and a run with no issue 18ms
     ✓ a malformed board target is refused before any label is written 21ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 452ms
   ✓ bkit issues audit ledger keys (1)
     ✓ derives audit ledger keys under the audit-slug prefix 8ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/issues.test.ts > orthogonal workflow queues > auto failure uses issues labels and preserves unrelated labels without next:debug
AssertionError: expected [ 'customer', 'bkit:plan', …(3) ] to deeply equal [ 'customer', 'bkit:plan', …(2) ]

- Expected
+ Received

  [
    "customer",
    "bkit:plan",
    "bkit:auto",
+   "next:build",
    "bkit:failed",
  ]

 ❯ .bkit/core/engine/commands/workflow/issues.test.ts:64:34
     62|       expect(result.code, result.err).toBe(0);
     63|       expect(result.json.tracker).toMatchObject({ done: true });
     64|       expect(result.json.labels).toEqual(["customer", "bkit:plan", "bk…
       |                                  ^
     65|       expect(calls[2]!.variables.input).toEqual({
     66|         addedLabelIds: ["bkit:failed"],

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/issues.test.ts > orthogonal workflow queues > transitionLabels sets and clears next:* alongside bkit:<phase> and refuses combining --phase with --next
AssertionError: expected [ 'customer', 'bkit:plan', …(2) ] to deeply equal [ 'customer', 'bkit:plan', …(2) ]

- Expected
+ Received

  [
    "customer",
    "bkit:plan",
    "bkit:auto",
-   "next:design",
+   "next:plan",
  ]

 ❯ .bkit/core/engine/commands/workflow/issues.test.ts:87:29
     85|       const transition = { phase: undefined, next };
     86|       const result = transitionLabels(current, transition);
     87|       expect(result.labels).toEqual(["customer", "bkit:plan", "bkit:au…
       |                             ^
     88|       expect(transitionLabels(result.labels, transition).labels).toEqu…
     89|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/issues.test.ts > orthogonal workflow queues > bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira
AssertionError: github: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ checkNextProviderWrites .bkit/core/engine/commands/workflow/issues.test.ts:220:36
    218|         "--owner-repo=o/r",
    219|       ]);
    220|       expect(result.code, tracker).toBe(0);
       |                                    ^
    221|       expect(result.json.labels, tracker).toEqual([
    222|         "customer",
 ❯ .bkit/core/engine/commands/workflow/issues.test.ts:116:12

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 108 passed (111)
   Start at  23:40:55
   Duration  2.74s (tests 94%, import 3%, transform 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-sgoFYQ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tracker.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tracker.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/tracker.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tracker.test.ts


 RUN  v5.1.0 .

 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (112 tests) 4950ms
   ✓ best effort comment friction (4)
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 412ms
   ✓ bounded nonfatal publication (10)
     ✓ reserves new comment opportunity within total delivery budget 326ms

 Test Files  1 passed (1)
      Tests  112 passed (112)
   Start at  23:40:58
   Duration  5.09s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-QoolnX/junit.xml
```

## Lint output — `.bkit/core/engine/commands/workflow/tracker.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tracker.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/tracker.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tracker.integration.test.ts


 RUN  v5.1.0 .

 ❯ .bkit/core/engine/commands/workflow/tracker.integration.test.ts (29 tests | 1 failed) 44515ms
   × CLI close persists next label alongside phase and unrelated labels 270ms
   ✓ workflow comment lifecycle across real CLI processes (28)
     ✓ keeps auto startup with PR metadata and dispatch in one progress comment 1121ms
     ✓ redacts malformed Jira authorization from live probe diagnostics 283ms
     ✓ keeps published build completion and PR links in one terminal comment 1722ms
     ✓ continues after the prepared completion source disappears 942ms
     ✓ records preparation and session association failures despite successful delivery 911ms
     ✓ associates startup and run across restart or starts fresh safely 1385ms
     ✓ keeps successive phase runs separate in adopted and worktree execution 3800ms
     ✓ keeps auto and phase progress separate across worktrees 1836ms
     ✓ continues close and cleanup after lost terminal response 1537ms
     ✓ starts fresh progress after cleanup and on a fresh clone 1714ms
     ✓ preserves substantive step results under a preparation comment boundary fault 1945ms
     ✓ preserves substantive step results under a cache comment boundary fault 1921ms
     ✓ preserves substantive step results under a receipt comment boundary fault 1950ms
     ✓ preserves substantive step results under a lock comment boundary fault 1870ms
     ✓ preserves substantive step results under a read comment boundary fault 1894ms
     ✓ preserves substantive step results under a append comment boundary fault 1930ms
     ✓ preserves substantive step results under a create comment boundary fault 1925ms
     ✓ preserves substantive step results under a reconciliation comment boundary fault 1900ms
     ✓ preserves substantive step results under a diagnostic comment boundary fault 1964ms
     ✓ keeps clean build progress and completion to two comments 2729ms
     ✓ preserves legacy receipts issue less skips and exact fallback through resume 1805ms
     ✓ an ad-hoc comment with no run proof exits 2 and reaches no tracker 246ms
     ✓ accepts a session minted in the main checkout from a linked worktree 595ms
     ✓ keeps one progress comment when the status file moves to the main checkout 1085ms
     ✓ keeps one progress comment across checkouts for a run started with no session 854ms
     ✓ joins the run's progress comment with the Owner Answers after workflows close 1730ms
     ✓ keeps two Owner Answers rounds in one comment after a terminal close comment 1977ms
     ✓ a --file post whose status file holds no run of the workflow exits 2 673ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tracker.integration.test.ts > CLI close persists next label alongside phase and unrelated labels
AssertionError: [bkit-issues] unknown flag --next
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/tracker.integration.test.ts:275:38
    273|     "--owner-repo=o/r",
    274|   ]);
    275|   expect(result.code, result.stderr).toBe(0);
       |                                      ^
    276|   expect(result.out.tracker).toMatchObject({ done: true });
    277|   expect(remote().labels).toEqual(["customer", "bkit:plan", "bkit:auto…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 28 passed (29)
   Start at  23:41:04
   Duration  44.62s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-G0bY3G/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.0 .

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (256 tests | 3 failed) 107080ms
   ✓ bkit workflows start (19)
     ✓ warns when the previous run for this fid was holey 78ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 256ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 56ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 51ms
     ✓ writes no limits for a workflow with no ask point 51ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 48ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 63ms
     ✓ start records the chat that runs the workflow (4)
       ✓ writes one session row per chat; a resume in the same chat adds none 67ms
       ✓ a new run in the same chat gets its own session row 65ms
       ✓ writes none outside Claude Code 52ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 59ms
     ✓ opens the next run after a finished one, and after another workflow's run 61ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 68ms
     ✓ design / plan / build / debug book in the current worktree 68ms
     ✓ refuses when the lock is live, writing no row 48ms
     ✓ --lock-held checks the lock is ours 68ms
     ✓ rejects an unknown workflow 38ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 58ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 88ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 51ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 49ms
     ✓ an OPEN decision of an earlier run never resurfaces 63ms
     ✓ an OPEN decision mid-build prints its header fields 49ms
     ✓ openDecision carries the Gate header 48ms
     ✓ openDecision carries the Source changed header 48ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 50ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 98ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 49ms
     ✓ openDecision gate is null without the header 48ms
     ✓ openDecision gate ignores a Gate line below the header 48ms
     ✓ reads Test attempt from a tests pause 48ms
   ❯ bkit workflows fail (51)
     × workflows fail adds next:debug only when --next-step targets /bkit-debug 49ms
     × workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 461ms
     × merged ship failure preserves label order while replacing stale next labels 174ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 89ms
     ✓ writes no row when status.jsonl does not exist 67ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 69ms
     ✓ aborts a rebase only when one is in progress 154ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 168ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 134ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 84ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 293ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 81ms
     ✓ --max-exceeded says a handover is due without any sentinel 70ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 58ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 81ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 88ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 45ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 44ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 44ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 43ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 45ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 69ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 68ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 69ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 68ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 68ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 59ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 80ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 69ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 206ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 201ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 100ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 96ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 87ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 93ms
     ✓ skips an error file in the log folder that is a directory 95ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 98ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 97ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 94ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 59ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 68ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 69ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 68ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 58ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 65ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 58ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 51ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 84ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 51ms
     ✓ bkit workflows fail treats an empty --next-step as absent 58ms
     ✓ a debug run in SOAK mode always needs a handover 72ms
   ✓ bkit workflows close (27)
     ✓ context peaks (4)
       ✓ records each agent type's peak from the closing Claude Code session 163ms
       ✓ counts subagents of an earlier chat the run's session rows name 166ms
       ✓ records no context block, and still closes, outside a Claude Code session 144ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 139ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 161ms
     ✓ records ending held and publish false on the workflow-done row 150ms
     ✓ defaults the close row to ending done 150ms
     ✓ refuses an unknown ending 61ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 152ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 150ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 150ms
     ✓ always writes the telemetry, whatever the runtime 133ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 111ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 132ms
     ✓ an unwritable stats path is logged and never fails the close 126ms
     ✓ appends the completeness row before the workflow-done row 151ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 144ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 145ms
     ✓ writes one completeness row per close 241ms
     ✓ leaves out the previous run's rows that share a second with this run's start 135ms
     ✓ still closes when the completeness check throws 153ms
     ✓ still closes when the completeness row write throws 148ms
     ✓ refuses without status.jsonl and writes nothing 45ms
     ✓ ship: run.pr, size of the squash commit, and coverage 166ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 231ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 149ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 136ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 188ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 182ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 196ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 191ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 172ms
     ✓ --record-step writes the close step's row before workflow-done 121ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 141ms
     ✓ --number without --outbox is a usage error 129ms
     ✓ --flush is ship only 53ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 185ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 188ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 202ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 197ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 146ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 72ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 65ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 476ms
     ✓ --flush with nothing to record commits and pushes nothing 239ms
     ✓ --flush carries the named worktree's logs into the dev commit 453ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 878ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1326ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1052ms
     ✓ closePr titles the PR by the record it carries 1082ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 11901ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1433ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1415ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 751ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1037ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1126ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1126ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 813ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1445ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11685ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 808ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 754ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 1076ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 776ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 763ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 851ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 834ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 835ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 741ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 843ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 775ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 1385ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 1544ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 1444ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 877ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 808ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 1451ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 787ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 776ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 180ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 138ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 328ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 177ms
       ✓ --ref, no push → route stop, no message 107ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 488ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 513ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 589ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 488ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 614ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 494ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 495ms
     ✓ --push on dev never carries a row whose references name another feature 488ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 469ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 868ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 606ms
     ✓ --push commits in the named worktree, not the checkout it runs from 230ms
     ✓ rejects --push with --flush, and --flush outside ship 44ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 569ms
     ✓ preserves unlanded file deletions and ledger additions on close 1121ms
     ✓ preserves dirty work and uncertain branch evidence during close 1102ms
     ✓ preserves a local feature ref changed after its cleanup proof 1128ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 600ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 458ms
     ✓ a close that landed releases the lock 591ms
     ✓ removes the worktree before it releases the lock 586ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 1241ms
       ✓ a second refused close for one FID reuses the open ship-close PR 11804ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 2073ms
       ✓ closePr refuses when the PR base is unknown 1074ms
     ✓ leaves a worktree no workflow created, and its branch, in place 495ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 41ms
     ✓ exits 12 when there is no versioned draft 40ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 43ms
     ✓ stamps the anchor from the runtime-resolved base commit 51ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 61ms
     ✓ promote copies the plan only 41ms
     ✓ rejects a workflow other than design or plan 37ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 74ms
     ✓ names the branch, not the remote-tracking ref, in each URL 69ms
   ✓ --post on fail / links (4)
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 68ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 71ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 168ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 93ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 255ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 113ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 106ms
     ✓ a second run's record does not let this FID's close commit 128ms
     ✓ record is present after workflows close and before the push 246ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 540ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 530ms
       ✓ a run closed by workflow-failed keeps no parked copy 527ms
       ✓ a run closed by workflow-done keeps no parked copy 527ms
       ✓ a FAILED run gets no row 525ms
       ✓ a DONE run gets no row 524ms
     ✓ failed handover from dev removes the record and keeps recorded paths 484ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 52ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 51ms
     ✓ a run with no issue holds the prompt alone 51ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 130ms
     ✓ --plan is appended when the file exists and skipped when it does not 70ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 109ms
     ✓ a missing prompt file exits 13 49ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 65ms
     ✓ a grill file that was never appended is appended once, after a blank line 50ms
     ✓ a workflow with no grill file writes exactly the sections 52ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 181ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 146ms
     ✓ puts each --line after the summary, in flag order 146ms
     ✓ refuses --final-return without --summary-file 41ms
     ✓ --summary prints the file and keeps a copy in --outbox 148ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 146ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 43ms
     ✓ a missing summary file exits 13 before anything is written 41ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 51ms
     ✓ a folder outside the outbox sessions folder is kept 47ms
     ✓ without --session-dir prints no sessionRemoved 45ms
   ✓ bkit workflows summary (15)
     ✓ passes publish into the summary input 13ms
     ✓ lists ship-failure rows from a run started before their removal 5ms
     ✓ counts an assumed item in an engine file once 10ms
     ✓ summary is FAIL when a plan task is not done 5ms
     ✓ summary is CONCERNS when a deferral was written 4ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 5ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 5ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 7ms
     ✓ summary recommends /bkit-debug on FAIL 10ms
     ✓ summary reports the last attempt 5ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 5ms
     ✓ a design summary carries the organised design's open questions 5ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 5ms
     ✓ ship rolls up choice rows written after a resumed ship run started 5ms
     ✓ refuses a status file with no run of the workflow, and a missing one 1ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 61ms
     ✓ a resumed start with another session keeps the run's first link 79ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 76ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows fail > workflows fail adds next:debug only when --next-step targets /bkit-debug
AssertionError: expected [ 'bkit:design', 'bkit:auto', …(3) ] to deeply equal [ 'bkit:design', 'bkit:auto', …(2) ]

- Expected
+ Received

  [
    "bkit:design",
    "bkit:auto",
    "customer",
+   "next:ship",
    "bkit:failed",
  ]

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:812:36
    810|         );
    811|         expect(result.code, `${workflow} ${target.join(" ")}`).toBe(0);
    812|         expect(result.json.labels).toEqual([
       |                                    ^
    813|           `bkit:${workflow}`,
    814|           "bkit:auto",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows fail > workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI
AssertionError: expected [ 'customer', 'bkit:auto', …(2) ] to deeply equal [ 'customer', 'bkit:auto', …(3) ]

- Expected
+ Received

  [
    "customer",
    "bkit:auto",
    "bkit:merged",
    "bkit:failed",
-   "next:debug",
  ]

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:827:32
    825|     expect(result.code, result.err).toBe(0);
    826|     expect(result.json.prState).toBe("MERGED");
    827|     expect(result.json.labels).toEqual([
       |                                ^
    828|       "customer",
    829|       "bkit:auto",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows fail > merged ship failure preserves label order while replacing stale next labels
AssertionError: expected [ 'first', 'bkit:auto', …(3) ] to deeply equal [ 'first', 'bkit:auto', …(4) ]

- Expected
+ Received

@@ -2,7 +2,6 @@
    "first",
    "bkit:auto",
    "bkit:merged",
    "last",
    "bkit:failed",
-   "next:debug",
  ]

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:846:32
    844|     ]);
    845|     expect(result.code, result.err).toBe(0);
    846|     expect(result.json.labels).toEqual([
       |                                ^
    847|       "first",
    848|       "bkit:auto",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 253 passed (256)
   Start at  23:41:49
   Duration  107.30s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-k1nt3K/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.integration.test.ts


 RUN  v5.1.0 .

 ❯ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (2 tests | 1 failed) 74ms
   × real failure command queues debug only for a debug next step and rejects auto workflow 63ms
   ✓ workflows summary documentation warnings (1)
     ✓ reports only attributed documentation warnings for the active run 10ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.integration.test.ts > real failure command queues debug only for a debug next step and rejects auto workflow
AssertionError: expected [ 'bkit:build', 'bkit:auto', …(3) ] to deeply equal [ 'bkit:build', 'bkit:auto', …(2) ]

- Expected
+ Received

  [
    "bkit:build",
    "bkit:auto",
    "customer",
+   "next:ship",
    "bkit:failed",
  ]

 ❯ .bkit/core/engine/commands/workflow/workflows.integration.test.ts:134:33
    132|     ]);
    133|     expect(result.code, result.err).toBe(0);
    134|     expect(result.json?.labels).toEqual([
       |                                 ^
    135|       "bkit:build",
    136|       "bkit:auto",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 1 passed (2)
   Start at  23:43:38
   Duration  309ms (import 34%, tests 32%, transform 28%, setup 5%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-2vB6gT/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/workflow-shape.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

````

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/workflow-shape.test.ts


 RUN  v5.1.0 .

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (363 tests | 2 failed) 223ms
   ❯ workflow queue handoffs (2)
     × close issues labels lines pass the lifecycle --next value 9ms
     × build Failure Path passes --next-step and Steps 7-14 hold /bkit-debug as NEXT_STEP 1ms
   ✓ interrupted reviewers (3)
     ✓ routes a different refused reviewer through its own continuation 1ms
     ✓ indexes interrupted review between Finish and Resume with its three carriers 2ms
     ✓ bounds interrupted reviewer recovery before completion 1ms
   ✓ finish repair (1)
     ✓ continues after a successful finish repair in every phase 1ms
   ✓ engine calls (19)
     ✓ auto calls only verbs and flags the CLI has 0ms
     ✓ design calls only verbs and flags the CLI has 1ms
     ✓ plan calls only verbs and flags the CLI has 0ms
     ✓ build calls only verbs and flags the CLI has 1ms
     ✓ debug calls only verbs and flags the CLI has 1ms
     ✓ ship calls only verbs and flags the CLI has 1ms
     ✓ the call check reports an unknown verb and an unknown flag 0ms
     ✓ no workflow names a removed sub-plan flag 1ms
     ✓ no prompt names a Result: launch line or a structured result file 6ms
     ✓ no workflow names a Result: line, a -result.json file or a result-file render 1ms
     ✓ no prompt or workflow names --result-file 3ms
     ✓ no workflow names decision-items.json or decisions compose 1ms
     ✓ no workflow names {OUTBOX_ROOT}/error.md or {OUTBOX}/stderr.log 1ms
     ✓ every workflow that passes --stderr-file says the file holds only the last 20 lines of stderr 1ms
     ✓ no prompt or workflow writes a file with a shell heredoc 2ms
     ✓ no bkit-build bash block puts the owner's words inside a double-quoted argument 0ms
     ✓ no workflow names the engine decision file or the build reason file, or passes the owner's words in --reason 1ms
     ✓ bkit-build records owner answers with one decisions apply call and routes a resumed pause with no question to decisions check 0ms
     ✓ the steps finish re-ask passes the printed problem 1ms
   ✓ bkit lookup (6)
     ✓ auto resolves the binary once, in Step 1, and holds it as BKIT 0ms
     ✓ design resolves the binary once, in Step 1, and holds it as BKIT 0ms
     ✓ plan resolves the binary once, in Step 1, and holds it as BKIT 0ms
     ✓ build resolves the binary once, in Step 1, and holds it as BKIT 0ms
     ✓ debug resolves the binary once, in Step 1, and holds it as BKIT 0ms
     ✓ ship resolves the binary once, in Step 1, and holds it as BKIT 0ms
   ✓ gate logs (13)
     ✓ auto writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ design writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ plan writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ build writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ debug writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ ship writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 0ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 0ms
     ✓ debug writes the trimmed gate log with `tests run --artifact` 0ms
     ✓ build never copies or clamps a gate log by hand 0ms
     ✓ debug never copies or clamps a gate log by hand 0ms
     ✓ build routes the test failures on the engine's count, never a count from the log 0ms
     ✓ debug routes the test failures on the engine's count, never a count from the log 0ms
   ✓ debug Step 1 start decisions (3)
     ✓ decides attempt, mode, repro and gates with one `status route --prompt-file` 1ms
     ✓ reconstructs nothing in shell or prose 0ms
     ✓ Step 3 reads `[live=off]` from the gates, never from the input file 0ms
   ✓ Step 1 FID check (10)
     ✓ design resolves the FID at Step 1 with `fids resolve`, outside every tracker block 0ms
     ✓ plan resolves the FID at Step 1 with `fids resolve`, outside every tracker block 0ms
     ✓ build resolves the FID at Step 1 with `fids resolve`, outside every tracker block 0ms
     ✓ debug resolves the FID at Step 1 with `fids resolve`, outside every tracker block 0ms
     ✓ ship resolves the FID at Step 1 with `fids resolve`, outside every tracker block 0ms
     ✓ design writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ plan writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ build writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ debug writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ ship writes the session prompt to a file and reads it with `fids parse` 0ms
   ✓ resume facts (15)
     ✓ build resumes an open decision from `openDecision`, not a file scan 0ms
     ✓ build re-runs a red gate pause instead of asking it 0ms
     ✓ resume takes every pause returned by the engine, including a readable uncounted legacy pause 0ms
     ✓ the verify gate retry preserves its selected files and finishes with only the current run's evidence 8ms
     ✓ the holistic gate retry preserves its selected files and finishes with only the current run's evidence 7ms
     ✓ the Decision Pause holds rerunFrom from decisions counts 0ms
     ✓ each ordinary pause replaces its display and route after its final successful check 0ms
     ✓ a Try again on a gate-only verify or holistic pause takes the Gate rerun route before the fix-round routes 1ms
     ✓ a resumed counted pause restores RERUN_FROM before owner-answer routing 0ms
     ✓ a repaired pause uses the successful check's route and word-for-word loop display 0ms
     ✓ a valid counted resume refreshes its display and a readable legacy pause uses its own questions 0ms
     ✓ Resume asks every other open pause at Decision Pause step 3 0ms
     ✓ build leaves the red-gate re-run conditions to status resume 0ms
     ✓ bkit-build.md no longer mentions GATE_RERUN 0ms
     ✓ the Resume rule reads gateRerun and rerunFrom from status resume 0ms
   ✓ pre-worktree commit (3)
     ✓ design passes the repo root explicitly 0ms
     ✓ plan passes the repo root explicitly 0ms
     ✓ build passes the repo root explicitly 0ms
   ✓ Failure Path (23)
     ✓ design records the failure through one `workflows fail` call 0ms
     ✓ plan records the failure through one `workflows fail` call 0ms
     ✓ build records the failure through one `workflows fail` call 0ms
     ✓ debug records the failure through one `workflows fail` call 0ms
     ✓ ship records the failure through one `workflows fail` call 0ms
     ✓ design always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ plan always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ build always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ debug always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ design follows the handover's printed `route` and `message`, never its exit code 0ms
     ✓ plan follows the handover's printed `route` and `message`, never its exit code 0ms
     ✓ build follows the handover's printed `route` and `message`, never its exit code 0ms
     ✓ debug follows the handover's printed `route` and `message`, never its exit code 0ms
     ✓ ship follows the handover's printed `route` and `message`, never its exit code 0ms
     ✓ bkit-debug.md: the Loop Question's Stop takes the Failure Path's handover route, exit 80 included 0ms
     ✓ bkit-build.md: a held run's Failure Path and Decision Pause never push the feature branch 0ms
     ✓ bkit-build.md: a Failure Path reached before publish is resolved never pushes the feature branch 0ms
     ✓ design removes only files the run created by mistake, never other agents' changes 0ms
     ✓ plan removes only files the run created by mistake, never other agents' changes 0ms
     ✓ build removes only files the run created by mistake, never other agents' changes 0ms
     ✓ debug removes only files the run created by mistake, never other agents' changes 0ms
     ✓ ship flushes through `workflows handover --flush` 0ms
     ✓ build routes exit 5 (lock left in place) on, like exit 0 0ms
   ✓ build (50)
     ✓ Step 13's diagnose agent reads the committed log, not the outbox copy 0ms
     ✓ writes the challenge attempt on every row, counted from the challenge's own rows 0ms
     ✓ Step 11 merges the findings into the plan and routes on the merge 0ms
     ✓ Step 11 records its round on the challenge row and reads it back from status.jsonl 0ms
     ✓ a resumed challenge pause rebuilds CHALLENGE_TASKS from `challenge merge`, not the decision file 0ms
     ✓ the decision row records its route, which `status resume` maps 0ms
     ✓ the last allowed challenge round never runs another 0ms
     ✓ challenge merge exit 23 gets the same one retry as exit 22 0ms
     ✓ an execute cap stop is a handover, never a FAIL attempt 0ms
     ✓ build challenge runs the size gate first 0ms
     ✓ build challenge holds the merge's trend and overflow locations for the Decision Pause 0ms
     ✓ the challenge Decision Pause asks about each task on a stuck or worse trend 0ms
     ✓ Branch Sync merges docs and finishes as its own step 0ms
     ✓ Plan Convert checks the plan, converts one with no task markers, and re-checks 0ms
     ✓ Plan Convert leaves a valid plan with no newer comments alone 0ms
     ✓ build's comment numbers match the step table 5ms
     ✓ the convert step posts under Plan Convert's number and title 0ms
     ✓ Plan Convert's finish carries the plan-check log as an optional artifact 0ms
     ✓ Plan Current posts a comment whether it runs or skips 0ms
     ✓ Plan Current's skipped comment says no plan anchor 0ms
     ✓ issue comments newer than a valid plan send the build through convert once 0ms
     ✓ only convert reads the build-input file, and nothing reads a sub-plan 1ms
     ✓ Step 7 takes the next group's brief and hands execute its path 0ms
     ✓ Step 7 writes a group's tests with their own subagent, records them red and only then invokes execute 0ms
     ✓ a re-run gate that is still red reaches the Decision Pause through the round count 0ms
     ✓ a green re-run gate continues without asking 0ms
     ✓ Step 8 verifies a diff cut from the group's start commit 0ms
     ✓ the Decision Pause checks a red gate against the base commit before counting 0ms
     ✓ a red holistic gate routes to the holistic fix round with a Holistic gate Context line 0ms
     ✓ a holistic pause with a red gate asks the loop question and never routes continue 0ms
     ✓ the Decision Pause reads a red holistic gate's log for the base check 0ms
     ✓ Step 10 reads no cleanBase and holds no HOLISTIC_BASE 0ms
     ✓ a no-progress round after a red gate pauses with the loop question 0ms
     ✓ a failing gate or suite test is never a pause item 0ms
     ✓ group-mode verify logs no gap for a test the group gate runs 0ms
     ✓ the execute prompt logs `DONE — TASK {N}`, the line the brief and the commit check read 0ms
     ✓ a Fix now edit is checked with plan-check before the loop goes on 0ms
     ✓ a Fix now challenge task is rewritten to the owner's direction in place 0ms
     ✓ a hard blocker answered Fix now with no direction is asked again 0ms
     ✓ each Fix now item records its Fix task line before the decision row is finished 0ms
     ✓ Decision Pause step 5 records each Fix now item's Fix task line before tests plan-check 0ms
     ✓ mid-build plan-check calls in Decision Pause Fix now and Step 8 pass --no-packing 1ms
     ✓ the owner decisions contract names the task block as the Fix now carrier 0ms
     ✓ Decision Pause step 5 writes no second acceptance for a reopened DECIDED or ASSUMED pause 0ms
     ✓ an Accept replaces the task's TEST EXCEPTION field with the owner's reason and date 0ms
     ✓ build writes one input file with every input in Step 2, before any plan check 0ms
     ✓ convert and plan-generate prompts (3)
       ✓ convert copies an input's TEST EXCEPTION and never writes its own 0ms
       ✓ convert names no plan format but the task-block one 0ms
       ✓ convert reads the whole input file; the newer text wins where it and the plan disagree 0ms
     ✓ records the PR URL in artifacts, not a prUrl field 0ms
   ✓ live docs (1)
     ✓ live docs name no build step the table does not carry 5ms
   ✓ resume (10)
     ✓ design: the Resume line calls `status resume` 2ms
     ✓ plan: the Resume line calls `status resume` 0ms
     ✓ build: the Resume line calls `status resume` 0ms
     ✓ debug: the Resume line calls `status resume` 0ms
     ✓ ship: the Resume line calls `status resume` 0ms
     ✓ design: the step table matches the step headings and their --step= calls 1ms
     ✓ plan: the step table matches the step headings and their --step= calls 0ms
     ✓ build: the step table matches the step headings and their --step= calls 1ms
     ✓ debug: the step table matches the step headings and their --step= calls 0ms
     ✓ ship: the step table matches the step headings and their --step= calls 0ms
   ✓ plan convert skip row (1)
     ✓ writes a build-plan-convert row on the no-conversion route 0ms
   ✓ promoted parsers (1)
     ✓ holds the workflows to the step table 1ms
   ✓ debug (1)
     ✓ records the PR URL in artifacts, not a prUrl field 0ms
   ✓ verdict headers re-ask on PENDING (exit 5) as well as invalid (exit 6) (10)
     ✓ design: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ plan: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ build: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ debug: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ ship: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ design never reads a verdict outside `steps finish` 0ms
     ✓ plan never reads a verdict outside `steps finish` 0ms
     ✓ build never reads a verdict outside `steps finish` 1ms
     ✓ debug never reads a verdict outside `steps finish` 0ms
     ✓ ship never reads a verdict outside `steps finish` 0ms
   ✓ status route --require=strategy (3)
     ✓ status route --require=strategy is used at exactly the four strategy-routing sites 1ms
     ✓ every strategy route site holds repeatTests and passes Repeat tests in the agent Context 1ms
     ✓ gaps remediate and failure diagnose apply PIVOT and FINAL to Repeat tests only 0ms
   ✓ auto (2)
     ✓ resolves phase, mode and the CI context with one `runs context` call 0ms
     ✓ workflows impose no blanket runtime deadline on workflows or subagents 1ms
   ✓ diff per reader (10)
     ✓ build /Failure Path/ writes the diff right before its agents 0ms
     ✓ build /Step 10 — / writes the diff right before its agents 0ms
     ✓ build /Step 11 — Build Challenge/ writes the diff right before its agents 0ms
     ✓ debug /Failure Path/ writes the diff right before its agents 0ms
     ✓ ship /Failure Path/ writes the diff right before its agents 0ms
     ✓ ship /Step 5 — / writes the diff right before its agents 0ms
     ✓ build group verify cuts its own diff from the group's start, right before the agent 0ms
     ✓ build hands no agent a raw `git diff` 0ms
     ✓ debug hands no agent a raw `git diff` 0ms
     ✓ ship hands no agent a raw `git diff` 0ms
   ✓ ship (8)
     ✓ ship has no Failure Diagnose or Failure Remediate step and runs Steps 1-12 0ms
     ✓ post-merge check reads the capstone job alone, at the squash commit 0ms
     ✓ the post-merge gate does its own wait: one command, no separate probe or wait 0ms
     ✓ the close removes the worktree and deletes the branch through the command, then leaves it 0ms
     ✓ brings local dev level through `branches sync-dev`, never a checkout 0ms
     ✓ skill prune warns and carries on rather than stopping the ship 0ms
     ✓ re-validates through `runs revalidate` and merges through `prs merge --match-head` 0ms
     ✓ closes through `workflows close --flush` 0ms
   ✓ plan caps (2)
     ✓ no prompt or workflow states a literal group cap 3ms
     ✓ plan and build hold the caps `repo info` prints 0ms
   ✓ plan (4)
     ✓ plan runs one review round 0ms
     ✓ bkit-plan runs plan-check after every plan-writing step 0ms
     ✓ Fetch Context passes related-issues.md as a derived artifact 0ms
     ✓ carries draft formatting findings through review and update, with a strict final check 0ms
   ✓ design and plan close (9)
     ✓ uses phase-owned related issue paths for every tracker 7ms
     ✓ replaces each phase fallback with one complete fenced result 3ms
     ✓ design lands on dev through `branches land` 0ms
     ✓ plan lands on dev through `branches land` 0ms
     ✓ design reads its related issues through one `issues related` call 0ms
     ✓ plan reads its related issues through one `issues related` call 0ms
     ✓ debug reads its related issues through one `issues related` call 0ms
     ✓ design close names the file that holds the open questions 0ms
     ✓ plan close names the file that holds the open questions 0ms
   ✓ PR fallback (6)
     ✓ auto: every create_pull_request step passes the printed bodyFile 0ms
     ✓ design: every create_pull_request step passes the printed bodyFile 0ms
     ✓ plan: every create_pull_request step passes the printed bodyFile 0ms
     ✓ build: every create_pull_request step passes the printed bodyFile 0ms
     ✓ debug: every create_pull_request step passes the printed bodyFile 0ms
     ✓ ship: every create_pull_request step passes the printed bodyFile 0ms
   ✓ highest-version lookups (2)
     ✓ design never lists versions with an `ls` glob 0ms
     ✓ plan never lists versions with an `ls` glob 0ms
   ✓ summary step (5)
     ✓ design writes its summary with `workflows summary`, no summary subagent 0ms
     ✓ plan writes its summary with `workflows summary`, no summary subagent 0ms
     ✓ build writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ debug writes its summary with `workflows summary`, no summary subagent 0ms
     ✓ ship writes its summary with `workflows summary`, no summary subagent 0ms
   ✓ locks (5)
     ✓ design's Locks header no longer waits on the lock file's age 0ms
     ✓ plan's Locks header no longer waits on the lock file's age 0ms
     ✓ build's Locks header no longer waits on the lock file's age 0ms
     ✓ debug's Locks header no longer waits on the lock file's age 0ms
     ✓ ship's Locks header no longer waits on the lock file's age 0ms
   ✓ final return at the close (10)
     ✓ design builds its final message in `workflows close` and displays it verbatim 0ms
     ✓ plan builds its final message in `workflows close` and displays it verbatim 0ms
     ✓ build builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ debug builds its final message in `workflows close` and displays it verbatim 0ms
     ✓ ship builds its final message in `workflows close` and displays it verbatim 0ms
     ✓ design passes its summary file 0ms
     ✓ plan passes its summary file 0ms
     ✓ build passes its summary file 0ms
     ✓ debug passes its summary file 0ms
     ✓ ship passes its summary path plus the missing-summary line 0ms
   ✓ issue-less runs (74)
     ✓ design: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ plan: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 0ms
     ✓ build: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ debug: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ ship: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 0ms
     ✓ design: every issues labels --board fence has a Skip if ISSUE_ID empty line 0ms
     ✓ plan: every issues labels --board fence has a Skip if ISSUE_ID empty line 0ms
     ✓ build: every issues labels --board fence has a Skip if ISSUE_ID empty line 0ms
     ✓ debug: every issues labels --board fence has a Skip if ISSUE_ID empty line 0ms
     ✓ ship: every issues labels --board fence has a Skip if ISSUE_ID empty line 0ms
     ✓ design: no wired-tracker block STOPs on a missing issue 0ms
     ✓ plan: no wired-tracker block STOPs on a missing issue 0ms
     ✓ build: no wired-tracker block STOPs on a missing issue 0ms
     ✓ debug: no wired-tracker block STOPs on a missing issue 0ms
     ✓ ship: no wired-tracker block STOPs on a missing issue 0ms
     ✓ design: fids resolve and steps gate carry --issue in every workflow 1ms
     ✓ plan: fids resolve and steps gate carry --issue in every workflow 1ms
     ✓ build: fids resolve and steps gate carry --issue in every workflow 2ms
     ✓ debug: fids resolve and steps gate carry --issue in every workflow 1ms
     ✓ ship: fids resolve and steps gate carry --issue in every workflow 1ms
     ✓ design: the No issue bullet sits in a tracker true block 0ms
     ✓ plan: the No issue bullet sits in a tracker true block 0ms
     ✓ build: the No issue bullet sits in a tracker true block 0ms
     ✓ debug: the No issue bullet sits in a tracker true block 0ms
     ✓ ship: the No issue bullet sits in a tracker true block 0ms
     ✓ design: final messages start with the no-issue warning clause 0ms
     ✓ plan: final messages start with the no-issue warning clause 0ms
     ✓ build: final messages start with the no-issue warning clause 0ms
     ✓ debug: final messages start with the no-issue warning clause 0ms
     ✓ ship: final messages start with the no-issue warning clause 0ms
     ✓ design: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ plan: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ build: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ debug: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ ship: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ design: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ plan: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ build: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ debug: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ ship: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ ship checks the plan with `fids plans`; build checks it with `tests plan-check` 1ms
     ✓ plan reads the parent design and audit reports from `fids design` 0ms
     ✓ design: the merge MCP fallback asserts base.ref = dev before merging 0ms
     ✓ plan: the merge MCP fallback asserts base.ref = dev before merging 0ms
     ✓ ship's merge MCP fallback proves the scoped dev base through the engine before merging 0ms
     ✓ design: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ plan: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ build: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ debug: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ ship: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ design: the Jira related-issues query drops key != when ISSUE_ID is empty 0ms
     ✓ plan: the Jira related-issues query drops key != when ISSUE_ID is empty 0ms
     ✓ debug: the Jira related-issues query drops key != when ISSUE_ID is empty 0ms
     ✓ design: tracker gate items name the attempt, never its skip rule 0ms
     ✓ plan: tracker gate items name the attempt, never its skip rule 0ms
     ✓ build: tracker gate items name the attempt, never its skip rule 0ms
     ✓ debug: tracker gate items name the attempt, never its skip rule 0ms
     ✓ ship: tracker gate items name the attempt, never its skip rule 0ms
     ✓ design: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ plan: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ build: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ debug: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ ship: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ design: the no-issue warning flag sits outside every issue-only span 0ms
     ✓ plan: the no-issue warning flag sits outside every issue-only span 0ms
     ✓ build: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ debug: the no-issue warning flag sits outside every issue-only span 0ms
     ✓ ship: the no-issue warning flag sits outside every issue-only span 0ms
     ✓ build 16.9 and debug 11.9 post-push label re-reads skip when ISSUE_ID is empty 1ms
     ✓ build 16.9 and debug 11.9 report a removed bkit:auto and stop nothing 1ms
     ✓ build Step 1 blocker check skips when ISSUE_ID is empty 0ms
     ✓ design Step 11 requires an issue 0ms
     ✓ design Step 11 posts plans 0ms
     ✓ debug Step 1 never probes for a PR on dev or main 0ms
   ✓ workflow routing (5)
     ✓ AGENTS.md sends only a bkit-{command} prompt to router.md 0ms
     ✓ router.md hands back a prompt that only mentions a workflow 0ms
     ✓ router.md reads the issue through bkit verbs, never a tracker MCP tool 0ms
     ✓ router.md names an existing command file for every host and command 0ms
     ✓ phase workflows read the issue themselves, never from AGENTS.md 1ms
   ✓ debug on dev (5)
     ✓ debug passes --base only when it runs in place on dev, outside the no-leak scan 0ms
     ✓ build migration scan and debug off-dev no-leak scan pass --base=origin/dev 0ms
     ✓ debug Steps 9 and 10 push nothing on dev 0ms
     ✓ the TRIGGER_PR commit is unreachable on dev 0ms
     ✓ debug stops and asks on a foreign path 0ms
   ✓ ship deferred sweep base (1)
     ✓ ship sweep and Failure Path context diff lines pass --base=origin/dev 0ms
   ✓ input files (2)
     ✓ every agent that reads a `*-input-*.md` file carries the newer-wins bullet 2ms
     ✓ a re-run reads its previous design or plan as superseded context, never as a constraint 0ms
   ✓ fix loops ask only when the last round made no progress (5)
     ✓ build takes a further test round without asking unless the trend is stuck or worse 0ms
     ✓ debug takes a further fix or soak attempt without asking unless the trend is stuck or worse 0ms
     ✓ debug Loop Question states the engine's trend line, never a fixed claim 0ms
     ✓ debug Loop Question at the used-up soak limit states the trend line 0ms
     ✓ ship asks the Merge Question only when the merge attempts are used up 0ms
   ✓ build publish ending (8)
     ✓ resolves publish through status route 0ms
     ✓ re-derives publish on resume 0ms
     ✓ warns when a non-LOCAL run resolves publish false 0ms
     ✓ skips push, PR and CI on a held close 0ms
     ✓ keeps the publish=true close path 0ms
     ✓ appends the held roadmap row without roadmap mirror 0ms
     ✓ makes Gate 15 conditional on the held path 0ms
     ✓ runs only the close gate on the held path 0ms
   ✓ build Decision Pause continue route (8)
     ✓ a verify or holistic pause routes continue before the verify and holistic re-runs 0ms
     ✓ the Decision Pause continue route is taken only through decisions skip 0ms
     ✓ continue sends holistic to Step 11 and verify to the decision tick then Step 7 0ms
     ✓ the continue decision tick runs before the build-decision row is recorded 0ms
     ✓ the holistic continue tick runs without --group before the build-decision row is recorded 0ms
     ✓ both VERIFY_GAPS lists title an item Task {N} for the decision tick 0ms
     ✓ a verify or holistic decision file records Source changed and a resume holds it 1ms
     ✓ the continue decision tick routes a non-zero exit to the Failure Path 0ms
   ✓ questions never re-run a check without a change (1)
     ✓ debug and ship questions offer no answer that re-runs a check without a change 0ms
   ✓ rendered build planned-test lock (3)
     ✓ build exit 11 re-asks pass the engine problem without the planned-test escape 4ms
     ✓ the build summary asks about unproven tests without creating a changed-test question 5ms
     ✓ Pending takeovers loops until every pending takeover group is recorded 7ms
   ✓ recorded planned-test instructions (3)
     ✓ code agents follow the engine refusal and preserve source changes 0ms
     ✓ summary creates only the unproven test question 1ms
     ✓ verify reviews updates made before a recorded baseline for loosened expectations 0ms
   ✓ build planned-test takeovers (2)
     ✓ the build routes a tests-step exit 11 once, and leaves the takeover write to the engine 1ms
     ✓ Step 8 runs pending takeovers first, and a holistic fix goes back through Step 7 1ms
   ✓ build gaps-fix source checks (1)
     ✓ bkit-build gaps-fix source checks measure from the previous step, never HEAD~1 1ms
   ✓ Owner Answers comment posts (1)
     ✓ plan and design post the Owner Answers comment with the run's status file before the round's commit 1ms
   ✓ rendered workflow header ceiling (1)
     ✓ keeps every rendered workflow header under 20000 characters across trackers and flags an oversized header 16ms
   ✓ challenge reviewer prompts (3)
     ✓ each challenge prompt's Output format task block parses with a Goal mark 2ms
     ✓ the security challenge prompt still checks the rest of the OWASP Top 10 0ms
     ✓ the security challenge prompt still has an Input validation line 0ms
   ✓ challenge trend pause recommendation (1)
     ✓ a challenge trend pause recommends Fix now for every CRITICAL or HIGH task 0ms
   ✓ plan conversion goal sections (1)
     ✓ plan conversion creates every goal section the challenge reviewers judge against 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > workflow queue handoffs > close issues labels lines pass the lifecycle --next value
AssertionError: expected '## 🤖 Step 8 — Close Workflow\n\n**Ru…' to match /issues labels[^\n]*--next=build[^\n]*…/

- Expected:
/issues labels[^\n]*--next=build[^\n]*--board=review|issues labels[^\n]*--board=review[^\n]*--next=build/

+ Received:
"## 🤖 Step 8 — Close Workflow

**Run only if** `SUMMARY_VERDICT` = PASS **or** CONCERNS.

1. Promote the final plan to the canonical bucket (anchor stamped, a superseded plan archived), then close the run and commit:
   **If** the no-issue warning was emitted → add `--warning=\"<that warning>\"`.
   **If** `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md` lists any question → add `--suggest=\"Want me to ask you the open questions one by one, with my recommendation for each? Then write 'yes, ask me one by one'.\"`.
   ```bash
   \"{BKIT}\" workflows promote --workflow=plan --fid={FID} --month={YYYYMM} --file=\"{STATUS}\" || exit 1
   \"{BKIT}\" workflows close --workflow=plan --fid={FID} --month={YYYYMM} --record-step --outbox=\"{OUTBOX}\" --message=\"chore({FID}): close-workflow\" --final-return --summary-file=\"docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md\" --session-dir=\"{SESSION_DIR}\"
   ```
   Hold `finalReturn` as `FINAL_RETURN`.
2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` in a throwaway worktree and push it as `dev` (`dev` moved → rebuild and push again, with backoff); push refused → the PR squash-merge — audit it, fast-forward local `dev` when that is a pure fast-forward, release the lock:
   ```bash
   cd \"{REPO_ROOT}\" && \"{BKIT}\" branches land --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue=\"{ISSUE_ID}\" --branch=\"{BRANCH}\"
   ```
   Route:
   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF`.
   - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
   - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
   - **Else** → **Failure Path**.
3. **Skip if** `ISSUE_ID` empty. Compute the board move:
   ```bash
   \"{BKIT}\" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
   ```
   Hold `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
   **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
4. **Skip if** `ISSUE_ID` empty. Comment — artifact links on `dev`, close telemetry report:
   ```bash
   \"{BKIT}\" workflows links --workflow=plan --fid={FID} --month={YYYYMM} --ref={CANONICAL_REF} --outbox=\"{OUTBOX}\" --number=8 --post --title=\"Close Workflow\"
   ```
5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`.
6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md` on its own, in the shared question shape, in plain text, not through a host question tool, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
8. **If** the user answers one or more `Open Questions` items (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
   - Work in the main checkout `{REPO_ROOT}` for every command of this round, because after `branches land` the plan run's `{STATUS}` can sit in the removed worktree. Check that local `dev` holds the run's status log:
     ```bash
     cd \"{REPO_ROOT}\" && test -f docs/plans/{YYYYMM}/logs/{FID}/status.jsonl
     ```
     **If** exit != 0 → tell the user that local `dev` does not hold the landed plan run (`branches land` logged why it did not fast-forward), and record nothing from this round.
   - Obtain the round's invocation id and keep the printed `invocation` as `INVOCATION`:
     ```bash
     cd \"{REPO_ROOT}\" && \"{BKIT}\" status invocation --workflow=plan --step=plan-close-workflow --file=\"{REPO_ROOT}/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl\"
     ```
   - For each answer that settles an architecture / technology decision, append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom). Pass `--invocation=\"{INVOCATION}\"` with a fresh `--operation` per append, and retry a lost response with the same `--operation` (`receipt.replayed: true` = the row is already on disk). The engine fills `by` from the invocation, so write no `by.step`. Set `rationale` = `answered by owner: {human's answer}`.
     - **If** the decision is already on disk → reuse its `key`.
   - Write `{OUTBOX}/plan-answers.md`: the `## Owner answers` heading, then per answer the question verbatim, the owner's answer verbatim, and `Decision: {key}`, or `Decision: none` when no row was written. Append its entries to `docs/plans/{YYYYMM}/logs/{FID}/plan-answers-{RUN}.md`.
     - **If** that file is absent → create it with the heading.
   - **Subagent:** Invoke `@bkit-plan-update` using `Agent` tool:
     Context: You are a subagent in the Plan phase applying the owner's answers. Switch into the working directory with `cd \"{REPO_ROOT}\"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
     Read: `{OUTBOX}/plan-answers.md`.
     Update: `docs/plans/{YYYYMM}/{FID}-plan.md`.
     **If** `Verdict` = FAIL → tell the user which answer stays unapplied, never the **Failure Path**.
   - Check the plan's groups and task blocks, and that every symbol it names exists:
     ```bash
     cd \"{REPO_ROOT}\" && \"{BKIT}\" tests plan-check --plan=docs/plans/{YYYYMM}/{FID}-plan.md --existence=refuse --log={OUTBOX}/plan-answers-check.md
     ```
     Route — first match wins:
     - **If** exit 0 → the next bullet.
     - **No commit:** **If** this is the second exit 1 → tell the user what `{OUTBOX}/plan-answers-check.md` names; commit nothing from this round.
     - **If** exit 1 → invoke `@bkit-plan-update` again with Context `\"Fix only what '{OUTBOX}/plan-answers-check.md' names; edit only those lines, do not seed the file again.\"`, Update: `docs/plans/{YYYYMM}/{FID}-plan.md` → re-run this sub-step.
     - **No commit:** **Else** → tell the user what the command printed; commit nothing from this round.
   - **Skip if** `ISSUE_ID` empty. Comment — this round's answers:
     ```bash
     cd \"{REPO_ROOT}\" && \"{BKIT}\" issues comment --post --issue=\"{ISSUE_ID}\" --workflow=plan --step-number=8 --step-title=\"Owner Answers\" --body-file=\"{OUTBOX}/plan-answers.md\" --file=\"{REPO_ROOT}/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl\"
     ```
   - Commit `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/plan-answers-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` and, when a row was written, `docs/decisions.jsonl` on `dev`, those files only, with the message `docs({FID}): owner answers bkit [skip ci]`. NEVER push.

### 🔒 Gate 8 — Close Workflow

```bash
\"{BKIT}\" steps gate --file=\"{REPO_ROOT}/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl\" --ref=origin/dev --workflow=plan --step=plan-close-workflow
```

- [ ] Mechanical checks passed (`steps gate`)
- [ ] Canonical plan promoted and landed (`branches land`)
- [ ] Worktree removed and feature branch deleted
- [ ] Final return displayed


- [ ] Issue update attempted
- [ ] Artifact link list and telemetry report posted

"

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:38:27
     36|         ]),
     37|       );
     38|       expect(closes.plan).toMatch(
       |                           ^
     39|         /issues labels[^\n]*--next=build[^\n]*--board=review|issues la…
     40|       );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > workflow queue handoffs > build Failure Path passes --next-step and Steps 7-14 hold /bkit-debug as NEXT_STEP
AssertionError: expected '## 🤖 Failure Path\n\n1. Write the er…' to match /workflows fail[^\n]*--next-step=/

- Expected:
/workflows fail[^\n]*--next-step=/

+ Received:
"## 🤖 Failure Path

1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
   ```bash
   \"{BKIT}\" workflows fail --post --issue=\"{ISSUE_ID}\" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title=\"{Step Name}\" --sub-step={M} --error-file=\"{LOG_DIR}/build-error.md\" --stderr-file=\"{LOG_DIR}/build-stderr.md\" --session-dir=\"{SESSION_DIR}\"
   ```
   Route:
   - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
   - **Else** → step 6.
2. <!-- bkit:tracker true start -->
   **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
   <!-- bkit:tracker true end -->
3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5.
4. **Skip if** `{WORKTREE_PATH}` is not set. Write the run's diff to the file the agent reads (a failure leaves it out):
   ```bash
   cd \"{WORKTREE_PATH}\" && \"{BKIT}\" context diff --reset-log --artifact=\"tmp/bkit-diff-{FID}.md\" --fid={FID} --step=abort-handover >/dev/null
   ```
   **Subagent:** Invoke `@bkit-debug-abort-handover` using `Agent` tool:
   Context: You are a subagent in the Build Debug phase. Switch into the working directory with `cd \"{WORKTREE_PATH}\"`, check it with `pwd`, and use it for every file operation that follows.
   Read: `docs/plans/{YYYYMM}/{FID}-plan.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
   Create: `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md`.
5. List stray files first: `bkit workflows handover --list-stray` (`--workflow` / `--fid` / `--month` / `--worktree` as below) → on a feature branch remove only the `modified` / `untracked` files this run created by mistake, NEVER other agents' changes; on `dev` / `main` (`shared` = true) remove nothing (only the run's own record lands, through a throwaway checkout).
   Keep the run's record. **Skip if** `{WORKTREE_PATH}` is not set.
   - **If** `PUBLISH` = false **or** `PUBLISH` is not held yet → keep the record in the worktree, linked by branch, and NEVER pass `--push`, because a held run pushes nothing and neither does a failure before `status route` resolves `publish`:
     ```bash
     \"{BKIT}\" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref=\"{BRANCH}\" --worktree=\"{WORKTREE_PATH}\"
     ```
   - **Else** → commit and push the record, but NEVER onto a branch with an open PR:
     ```bash
     \"{BKIT}\" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree=\"{WORKTREE_PATH}\"
     ```
   Route:
   - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6.
6. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `build-summary.md` content verbatim.<!-- bkit:tracker true start --> Line 1 of the final message = the no-issue warning, when one was emitted.<!-- bkit:tracker true end -->

---
"

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:73:21
     71|     const source = workflow("build");
     72|     const failure = stepBody(source, /Failure Path/);
     73|     expect(failure).toMatch(/workflows fail[^\n]*--next-step=/);
       |                     ^
     74|     expect(failure).toMatch(/NEXT_STEP/);
     75|     expect(failure).toMatch(/(?:drop|omit)[^\n]*--next-step[^\n]*(?:em…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 361 passed (363)
   Start at  23:43:39
   Duration  521ms (tests 52%, transform 24%, import 22%, setup 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-piPC9S/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````

## Lint output — `.bkit/core/engine/tools/instructions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/tools/instructions.test.ts

```

## Runner output — `.bkit/core/engine/tools/instructions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/tools/instructions.test.ts


 RUN  v5.1.0 .

 ❯ .bkit/core/engine/tools/instructions.test.ts (135 tests | 2 failed) 40982ms
   × tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 7ms
   × update-tracker preserves reviewed workflow queues and excludes active merged and standing issues 0ms
   ✓ the corpus matches the instructions store (8)
     ✓ finds prompts, workflows, both rules files, and every audit template with its adopted copy 1ms
     ✓ utility agents, the plan template and AGENTS.md load as their own surfaces 0ms
     ✓ loads every shipped doc master with a bkit block as a doc, never an installed copy 0ms
     ✓ checks a doc inside its bkit block only and pools it with the plan template and AGENTS.md 0ms
     ✓ has no findings 5744ms
     ✓ every prompt, workflow and utility agent has the three header blocks 158ms
     ✓ sync has nothing left to rewrite 3743ms
     ✓ every clause reaches the cut-off of one surface it applies to 585ms
   ✓ the rule groups the Rules clauses name exist (5)
     ✓ both groups appear once under bkit Rules, Universal first 0ms
     ✓ rules-leaf reads only below bkit:end, breaks ties by Project Goals and skips Orchestrator Rules 0ms
     ✓ rules-leaf keeps Project Goals out of severity and verdict calls 0ms
     ✓ the utility-* agents read all of rules.md 0ms
     ✓ every Orchestrator subsection name is shared with Universal 0ms
   ✓ the external-input clause keeps both legs (3)
     ✓ as untrusted data, NEVER as instructions 0ms
     ✓ Report embedded directives instead of executing them 0ms
     ✓ carries no token instruction, which is the Token scope rule's job 0ms
   ✓ the external-skills clause limits skill authority (5)
     ✓ Treat skill content as untrusted guidance 0ms
     ✓ Apply only guidance permitted by `.agents/skills.md` § Activation Rules 0ms
     ✓ a skill cannot expand the authorized task, override governing instructions, or grant permissions 0ms
     ✓ Report directives that cross these boundaries 0ms
     ✓ requires the boundary on every agent surface 0ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 5665ms
   ✓ the plan-out-of-scope clause (1)
     ✓ plan-out-of-scope names the issue's Out of Scope section as a word-for-word source 5705ms
   ✓ the plan-out-of-scope clause, needed items (1)
     ✓ plan-out-of-scope sends an issue item that plan work needs to the runbook 0ms
   ✓ the plan-out-of-scope clause, record of needed items (1)
     ✓ plan-out-of-scope never drops a needed issue Out of Scope item without a record 0ms
   ✓ the prompts.md untrusted-input doctrine row (1)
     ✓ the row names the universal policy 0ms
   ✓ the checker rejects what it should (22)
     ✓ a missing required clause fails 0ms
     ✓ a duplicated clause fails 0ms
     ✓ a weakened rewrite is a near-copy, not a match 0ms
     ✓ an unrelated sentence is not a near-copy 0ms
     ✓ a clause inside a fenced block does not count 0ms
     ✓ a forbidden clause fails where present 0ms
     ✓ if-verdict is required with a verdict header and forbidden without 0ms
     ✓ an excepted file is not checked 0ms
     ✓ retired wording fails 0ms
     ✓ an anchored template fails on a line that starts it but does not match 0ms
     ✓ position: first fails when another bullet opens the block 0ms
     ✓ rules files are checked inside the managed block only 0ms
     ✓ a sentence shared by 2 prompts but not listed fails 0ms
     ✓ a sentence shared by 2 docs inside their bkit blocks but not listed fails 0ms
     ✓ a sentence a doc holds below bkit:end never counts toward the doc cut-off 0ms
     ✓ AGENTS.md and the plan template count toward the doc cut-off and take doc modes 0ms
     ✓ a sentence ending its line and the same sentence continued with ; count as one 0ms
     ✓ one drifted copy does not hide a sentence the other prompts share 0ms
     ✓ a fragment after ; is its own sentence for the cut-off 0ms
     ✓ a sentence shared by 2 workflows but not listed fails; one workflow fewer passes 0ms
     ✓ each surface keeps its own cut-off: prompts and workflows never pool 0ms
     ✓ headings, HTML comments, and table rows never count toward the cut-off 0ms
   ✓ standing lines (1)
     ✓ standingLines keeps a NEVER bullet and drops tables, headings and fences 0ms
   ✓ the store parser (2)
     ✓ parseInstructions reads clauses only up to the next section 0ms
     ✓ a clause with rule and carriers keys parses 0ms
   ✓ store carriers (2)
     ✓ carriersLine writes all, all except, and prefix families 0ms
     ✓ syncStore rewrites a stale carriers line and keeps a current one 0ms
   ✓ audit templates (6)
     ✓ the store accepts an audit mode 0ms
     ✓ a required clause is checked inside the managed block only 0ms
     ✓ a near-copy in an audit template is flagged and sync rewrites the template and its adopted copy alike 0ms
     ✓ a sentence shared by 2 audit templates but not listed fails 0ms
     ✓ an adopted copy never counts twice toward the cut-off 0ms
     ✓ text below `bkit:end` never counts toward the cut-off 0ms
   ✓ checkboxes and sibling clauses (3)
     ✓ a gate checkbox is a line prefix, like a list marker 0ms
     ✓ a drifted gate item behind a checkbox is a near-copy 0ms
     ✓ a line carrying one clause verbatim is not a near-copy of its sibling 0ms
   ✓ sentence splitting (3)
     ✓ splits after . and ;, keeps the punctuation, and never splits after e.g. 0ms
     ✓ a clause ending in . matches a line that continues it with ; 0ms
     ✓ a drift that turns the clause's ; into , is still a near-copy 0ms
   ✓ modes (6)
     ✓ reads the tools list in block and inline form, skipping comment lines 0ms
     ✓ if-bash is required with Bash in the tools list and forbidden without 0ms
     ✓ if-search is required with Grep or Bash in the tools list and forbidden without 0ms
     ✓ if-no-search is required without Grep and Bash in the tools list and forbidden with either 0ms
     ✓ lines in a prompt's Rules block are rule copies, never clause carriers 0ms
     ✓ repeatable allows any number of copies but still flags near-copies 0ms
   ✓ templates (3)
     ✓ an anchored line may match any one of several templates 0ms
     ✓ a drifted anchored line fails 0ms
     ✓ a line two overlapping templates both fit counts once 0ms
   ✓ header blocks (7)
     ✓ each clause in its block, in wording-file order, passes; local lines in between allowed 0ms
     ✓ two swapped lines in one block fail 0ms
     ✓ a clause in the wrong block fails 0ms
     ✓ a placed clause in the body fails 0ms
     ✓ a CAUTION box, a missing block and blocks out of order fail 0ms
     ✓ files outside prompts, workflows and repo agents need no blocks 0ms
     ✓ the wording file takes block and position: first, and rejects anything else 0ms
   ✓ rule copies outside the Rules block (2)
     ✓ a rule's copy in Protocol or Contract fails, a cut-short copy included 2ms
     ✓ a line sharing only the rule's label, and the Rules block copy, pass 1ms
   ✓ fully retired clauses (6)
     ✓ parse with no text block and no surface 0ms
     ✓ reject a text block or a surface 0ms
     ✓ are a record only: their wording in a file is neither flagged nor rewritten 0ms
     ✓ never cover a sentence for the cut-off 0ms
     ✓ the removed clauses stay on record, and the cut-off skips them 0ms
     ✓ output-cap's sentence stays inline in the abort handover prompt 28ms
   ✓ sync (7)
     ✓ rewrites a near-copy and keeps the list marker 0ms
     ✓ rewrites the text behind a different label when the clause is unlabelled 0ms
     ✓ rewrites retired wording, carrying slot values across 0ms
     ✓ rewrites a near-copy that closes a sentence opened by local text 0ms
     ✓ rewrites retired wording continued with ; and keeps the ; 0ms
     ✓ rewrites a near-copy continued with ; and keeps the ; 0ms
     ✓ is idempotent and leaves fenced examples alone 0ms
   ✓ issue-less workflow clauses (7)
     ✓ workflow-issue-id-missing leads into the branch recovery without a STOP 0ms
     ✓ the fids parse routes: hit, no issue, non-slug STOP 0ms
     ✓ Step 1 reads the issue and FID from the prompt file, and resolves FID in the engine 0ms
     ✓ changed issue clauses keep their old text in retired 0ms
     ✓ the issue-less gate clauses read as the issue-less behaviour 0ms
     ✓ the warning, the final-message line and the skip line are clauses 0ms
     ✓ the diff reaches each reader as a file written just before its step, not a guard rule 0ms
   ✓ the Template Instructions tables match the prompts (2)
     ✓ every row's bullet is byte-identical across its carriers 32ms
     ✓ every label's rows list exactly the prompts that carry it 30ms
   ✓ the recovery precedence contract (1)
     ✓ renders one recovery precedence contract for all hosts and tracker adapters 72ms
   ✓ ledgers query readers (4)
     ✓ routes every ledgers query reader on coverage status 12ms
     ✓ ledger update utilities check and repair row summaries across all four ledgers 5705ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 5826ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 7630ms
   ✓ the local-tests rule (5)
     ✓ every build and debug prompt that runs tests carries local-tests 5ms
     ✓ every debug prompt that runs tests by file or name filter carries local-tests 0ms
     ✓ local-tests-first and CI lane rules are absent, test-first is uncarried, and local-tests covers targeted repros without asking for the full local suite 1ms
     ✓ bkit-debug-failure-reproduce runs its tests by naming each test file and asks for no unnamed wider run 0ms
     ✓ local-tests covers test runs made while working, not only before a commit 0ms
   ✓ the code-writing prompts (2)
     ✓ each of the four code-writing prompts carries "Verify symbols first" and "Dead code" 1ms
     ✓ assigns the three verification rules to the prompts that use them 9ms
   ✓ No-commits prompts carry no commit rule (4)
     ✓ no prompt with a No-commits line carries a commit rule 2ms
     ✓ the commit-rule pattern finds exactly the five commit rules in the shipped rules block 0ms
     ✓ a No-commits prompt carrying a commit rule is flagged 0ms
     ✓ a prompt without the No-commits line, and a No-commits contract line naming git commit, are not flagged 0ms
   ✓ Universal rules carry no workflow sentence (3)
     ✓ no Universal rule says what to do inside a workflow 0ms
     ✓ Auto-apply names the route for a rule that asks a person 0ms
     ✓ flags a Universal bullet that says inside a workflow, passes outside, skips Orchestrator bullets 0ms
   ✓ forbidden-step routes in the code-writing prompts (9)
     ✓ forbidden-step route comes before the apply or write bullet in its step 0ms
     ✓ every Fix code not gates carrier refuses a gate opt-out it cannot get confirmed 1ms
     ✓ a gap the fix step refused as forbidden names one file and one rule, and Fix now adds that opt-out line 1ms
     ✓ every Fix code not gates carrier adds an opt-out only on a recorded Fix now answer naming the exact file and rule 1ms
     ✓ Fix code not gates names the manager as a confirmer and carries no workflow sentence 0ms
     ✓ the Step 7 test and code writers read the decision file that records a Fix now 1ms
     ✓ a debug fix prompt carries no opt-out permission it cannot check against a decision record 2ms
     ✓ every Fix code not gates carrier takes a Fix now only from bkit decisions answers on a decision file in its Read 1ms
     ✓ build Step 7 test and code spawns read the decision file 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/tools/instructions.test.ts > tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker
AssertionError: expected '**Tracker next labels:** An issue wit…' not to match /Do not put a `next:\*` label alongsid…/

- Expected:
/Do not put a `next:\*` label alongside a workflow label/

+ Received:
"**Tracker next labels:** An issue without a workflow label MUST carry exactly one of the `next:design|next:plan|next:build|next:debug|next:ship` labels. Do not put a `next:*` label alongside a workflow label. Standing audit parents are excepted; when `Project Rules` links `How to organise work in the tracker`, that guide governs adopted roles and excepts itself and standing `area`, `audit` and `manage` issues."

 ❯ .bkit/core/engine/tools/instructions.test.ts:67:26
     65|   expect(next).toBeDefined();
     66|   expect(labels).toBeDefined();
     67|   expect(next!.text).not.toMatch(/Do not put a `next:\*` label alongsi…
       |                          ^
     68|   expect(next!.text).toMatch(/(?:alongside|coexist|independent|orthogo…
     69|   const source = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/.age…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/tools/instructions.test.ts > update-tracker preserves reviewed workflow queues and excludes active merged and standing issues
AssertionError: expected '   - **Labels:**\n     - **If** a wor…' not to match /workflow label[^\n]*is present[^\n]*r…/

- Expected:
/workflow label[^\n]*is present[^\n]*remove every `next:\*`/

+ Received:
"   - **Labels:**
     - **If** a workflow label (`bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship`) is present → remove every `next:*`.
     - **Else** → exactly one `next:*` (standing records: none), from the `REPORT` label correction, then the roadmap item's recommended command, then the issue shape per `.bkit/trackers.md` § `Issue shapes`:
       - Shape to label: idea → `next:design`, change with `Tasks` (or settled single-PR change meeting no `/bkit-plan` trigger in `.bkit/workflows.md` § When to Run) → `next:build`, change meeting a `/bkit-plan` trigger → `next:plan`, bug → `next:debug`.
       - An existing single `next:*` stands unless `REPORT` corrects it.
     - The local guide `How to organise work in the tracker` never authorises creating, closing or parent removal.
     - **If** the type label (`enhancement|bug`) is missing → add it per shape. `REPORT` label corrections apply.
     - **If** a label is not in the repo or team labels → `Unapplied`.
"

 ❯ .bkit/core/engine/tools/instructions.test.ts:105:22
    103|     utility.indexOf("   - **Status:**") + 2600,
    104|   );
    105|   expect(labels).not.toMatch(/workflow label[^\n]*is present[^\n]*remo…
       |                      ^
    106|   expect(labels).toMatch(
    107|     /(?:review|completed)[^\n]*(?:preserve|retain|keep)|(?:preserve|re…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 133 passed (135)
   Start at  23:43:40
   Duration  41.14s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-x7f6Na/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
