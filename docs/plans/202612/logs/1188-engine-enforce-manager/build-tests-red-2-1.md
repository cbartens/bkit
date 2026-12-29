Enforced: true
Red: 8
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1188-engine-enforce-manager-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/summary.test.ts` "renders Manager Unsticks section with episode count, effort/model before and after, files, and why, and omits it when none exist" | red | failure: expected 'Verdict: PASS\nFailures: 0\n<!-- verd…' to contain '## Manager Unsticks' |
| 6 | `.bkit/core/engine/commands/workflow/summary.test.ts` "groups multi-commit episodes once and excludes owner-directed fixes from Manager Unsticks" | red | failure: expected 'Verdict: PASS\nFailures: 0\n<!-- verd…' to contain '## Manager Unsticks' |
| 7 | `.bkit/core/engine/ledgers/telemetry.test.ts` "validates outcome.unsticks totals and rejects mismatched episode or commit row counts" | red | failure: expected true to be false // Object.is equality |
| 7 | `.bkit/core/engine/ledgers/telemetry.test.ts` "workflowTelemetry includes manager unstick count when outcome carries unsticks" | red | failure: expected undefined to be defined |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome" | red | failure: expected undefined to be defined |
| 8 | `.bkit/core/engine/commands/analysis.test.ts` "computeUnstickStats aggregates episodes, runs, rows, and effort/model transitions" | red | failure: computeUnstickStats is not a function |
| 8 | `.bkit/core/engine/commands/analysis.test.ts` "computeUnstickStats ignores outcomes without unsticks and keeps workflow and utility apart" | red | failure: computeUnstickStats is not a function |
| 8 | `.bkit/core/engine/commands/stats.test.ts` "renderStatsMarkdown renders Manager unsticks table with effort and model before and after and omits it when zero episodes recorded" | red | failure: expected '# bkit stats\n\nheader\n\n## Rows\n\n…' to contain '### Manager unsticks' |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/summary.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/summary.test.ts

Found 0 warnings and 0 errors.
Finished in 249ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/summary.test.ts`

````

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/summary.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts (113 tests | 2 failed) 97ms
   ✓ refOf (3)
     ✓ gives #N for a numeric issue segment 2ms
     ✓ gives the uppercase key for a prefixed issue segment 0ms
     ✓ gives no ref for a FID with no issue segment, or under no tracker 0ms
   ❯ buildSummary (90)
     ✓ writes the header every reader expects, and the next step with the ref 3ms
     ✓ the summary lists tests that changed hands 2ms
     ✓ writes Publish: held when publish is false 0ms
     ✓ writes Publish: pr by default 1ms
     ✓ writes Docs: not synced on a held summary 1ms
     ✓ keeps the verdict and next step unchanged by publish 1ms
     ✓ a plan review resolved by its passing apply step leaves a passing summary and history 1ms
     ✓ a group check whose fix moved to a new group is resolved by the later whole-run checks 1ms
     ✓ a group check's CONCERNS is not cleared by the whole-run checks 1ms
     ✓ a build challenge cannot be cleared by unrelated fix tasks or a decision 1ms
     ✓ design clears only the review covered by a passing update 0ms
     ✓ plan clears only the review covered by a passing update 0ms
     ✓ does not inherit a previous summary verdict when recomputing resolved work 0ms
     ✓ retains unrelated concerns after resolving a review 0ms
     ✓ an update that applies critical review findings leaves only its optional concerns 0ms
     ✓ a spike's disproven claims can be addressed without hiding unsettled claims 1ms
     ✓ retains remediation warnings and unrelated group failures after a verification PASS 0ms
     ✓ uses the latest verification and preserves earlier attempts in history 1ms
     ✓ resolves two challenge findings at one line through their own verified tasks 2ms
     ✓ a closed LOW deferral resolves its finding under the title key or a location-only key 2ms
     ✓ resolves challenge findings only through their matching round's verified tasks 5ms
     ✓ a later verification covering the complete plan resolves its currency findings 0ms
     ✓ a group's failed execution stays unresolved when verification still has concerns 1ms
     ✓ a group's gaps fix FAIL resolved by that group's later PASS verify is historical 1ms
     ✓ a holistic gaps fix FAIL resolved by a later PASS holistic verify is historical 1ms
     ✓ a red holistic gate (2)
       ✓ a red holistic gate is resolved by a later passing Step 12 run 0ms
       ✓ a red holistic gate with no later passing Step 12 run stays a finding 0ms
     ✓ a fix round answered by the gate re-run (9)
       ✓ a gate-only Try again by owner clears the no-code fixer's FAIL when its gate passes directly 4ms
       ✓ a gate-only Try again by headless clears the no-code fixer's FAIL when its gate passes directly 1ms
       ✓ keeps a fix round red when a retry lacks a qualifying pause or a direct passing gate for that attempt 9ms
       ✓ a holistic fix round FAIL is answered by the holistic gate passing on the re-run 1ms
       ✓ a group fix round FAIL with no passing holistic verify after it is answered by that group's gate passing on the re-run 1ms
       ✓ a fix round FAIL whose pause saw source change, or recorded no source-changed fact, stays FAIL 1ms
       ✓ a pause for the other loop, a gate whose last run is not a clean PASS, or a re-run before the fix round leaves the FAIL 1ms
       ✓ a fix round FAIL with no later passing gate, or a pause not closed by the re-run, stays FAIL 1ms
       ✓ a group fix round FAIL followed by another group's passing gate stays FAIL 1ms
     ✓ a holistic pause (5)
       ✓ an all-Accept holistic pause settles the holistic FAIL before it 1ms
       ✓ an all-Accept holistic pause with a Decide loop question settles the holistic FAIL 1ms
       ✓ a holistic pause with a Fix now item settles nothing 0ms
       ✓ buildSummary delegates pause resolution to settledPause and refuses all-Accept pauses missing Source changed, carrying Gate FAIL, or holding rejected items 1ms
       ✓ a holistic pause settled by an accepted pause resolves the whole-run failed rows before it 1ms
     ✓ a later PASS whole-plan verify resolves a group's failed execution and gaps fix 0ms
     ✓ a later passing test run resolves a failed test-failure fix 0ms
     ✓ a test-fix FAIL resolved by a later passing test run on the same scope is historical 0ms
     ✓ a debug fix FAIL resolved by a later passing debug test run is historical 0ms
     ✓ a build-failure-diagnose FAIL resolved by a later passing test run on the same scope is historical 0ms
     ✓ a debug-failure-diagnose FAIL resolved by a later passing test run on the same scope is historical 0ms
     ✓ a debug-failure-diagnose FAIL answered by a later same-scope pass still holds the debug summary at FAIL 0ms
     ✓ a diagnose FAIL with no later passing same-scope test run is still a FAIL 0ms
     ✓ a diagnose FAIL followed by a passing run on a different scope still counts 0ms
     ✓ a diagnose FAIL followed by a passing run with no scope still counts 0ms
     ✓ a debug-failure-soak FAIL followed by a passing same-scope run still counts 0ms
     ✓ a debug fix FAIL after a CI-sourced round is not resolved by a local pass 0ms
     ✓ the Challenge section says when challenge-1 was skipped for a small change 0ms
     ✓ the Challenge section lists out-of-goal deferrals apart from LOW ones 0ms
     ✓ debug with Reproduced: NO recommends a repro re-run, not FAIL 0ms
     ✓ ship PASS says no further command; FAIL goes back to /bkit-ship 0ms
     ✓ prints plans with covered workstreams 0ms
     ✓ a one-workstream design shows one plan and /bkit-plan on its own ref 0ms
     ✓ two plans ask to file plan issues first 0ms
     ✓ copies the organised design's Risks & Open Questions under ## Open Questions 0ms
     ✓ a design with no organised design says None under ## Open Questions 0ms
     ✓ copies the plan's Acceptance Scenario and Open Questions word for word 1ms
     ✓ a build with no plan file fails, even when every step passed 0ms
     ✓ a missing plan file fails only the build summary 0ms
     ✓ a build's last unanswered verify FAIL fails it 0ms
     ✓ lists open BLOCKED lines, accepted gaps, undecided pauses and TEST EXCEPTION fields 1ms
     ✓ keeps a repaired Task blocker in history rather than current action items 0ms
     ✓ keeps a repaired Step blocker in history rather than current action items 0ms
     ✓ keeps a repaired Gap blocker in history rather than current action items 0ms
     ✓ lists each sub-bullet of a nested TEST EXCEPTION field with its task and reason 0ms
     ✓ renders unfilled project docs with path, state, and templates action line and omits section when empty 1ms
     ✓ counts a lettered Accept decision as accepted at the Decision Pause 1ms
     ✓ an uncounted VERIFY_GAPS pause from verify in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q2 0ms
     ✓ an uncounted TESTS_LOOP pause from tests in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q2 0ms
     ✓ an uncounted CHALLENGE pause from challenge in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q1 0ms
     ✓ buildSummary reads a lettered decision in a per-line file as Accept 0ms
     ✓ a verify pause's group (11)
       ✓ a verify pause's Fix now group is resolved once each fix task is verified 1ms
       ✓ a verify pause before the round limit resolves its Fix now group the same way 0ms
       ✓ a verify pause clears its group's FAIL only when every item is answered 1ms
       ✓ a Fix now item clears its group's FAIL only through a ticked task its own group verified after the pause 2ms
       ✓ a verify pause clears only the group its Group header names 1ms
       ✓ a Fix now item without a Fix task line or naming a missing task keeps its group's FAIL 1ms
       ✓ a paused group's CONCERNS rows stay concerns after its Fix now task is verified 0ms
       ✓ a holistic or challenge decision file clears no group rows 1ms
       ✓ a group that paused more than once is settled by its latest qualifying decision 1ms
       ✓ an Accept-only verify pause resolves its group's FAIL rows before the pause 1ms
       ✓ a verify pause settled by an accepted pause resolves the same failed rows as the two blocks it replaces 1ms
     × renders Manager Unsticks section with episode count, effort/model before and after, files, and why, and omits it when none exist 10ms
     × groups multi-commit episodes once and excludes owner-directed fixes from Manager Unsticks 2ms
   ✓ buildSummary (20)
     ✓ puts Decisions Taken Without You right after the Verdict block in every workflow 1ms
     ✓ reads None when the run took no choice without the owner 0ms
     ✓ renders a build row with its point, choice, reason, why, runtime and file 0ms
     ✓ marks a build row that needs confirmation 0ms
     ✓ renders a grill row as the design assumes 0ms
     ✓ decisions taken without you print the step 1ms
     ✓ agent-written decision rows are listed for the owner 0ms
     ✓ reports unavailable linkage for unlinked agent ledger rows without listing them 0ms
     ✓ lists automatic Fix now and Try again rows and keeps the verdict PASS 0ms
     ✓ lists a headless Fix now once after its fix task is recorded 0ms
     ✓ makes a design CONCERNS for assumed grill answers 0ms
     ✓ lists build's assumed accepts once, not under Risks and Action Items 1ms
     ✓ lists legacy assumed accepts when no row covers them 0ms
     ✓ lists a union-merged duplicate row once 0ms
     ✓ ship lists the feature's earlier design, build and debug rows 0ms
     ✓ ship gives each rolled-up assumed accept its state at ship 2ms
     ✓ ship lists unconfirmed items in the section with no separate heading 1ms
     ✓ lists a rolled-up grill row and keeps a PASS ship at PASS 0ms
     ✓ ship reports state unknown, not confirmed, for an assumed accept no answer row settles 1ms
     ✓ ship renders state unknown for a rolled-up build row whose decision file is gone 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > renders Manager Unsticks section with episode count, effort/model before and after, files, and why, and omits it when none exist
AssertionError: expected 'Verdict: PASS\nFailures: 0\n<!-- verd…' to contain '## Manager Unsticks'

- Expected
+ Received

- ## Manager Unsticks
+ Verdict: PASS
+ Failures: 0
+ <!-- verdict:end -->
+
+ # Build Summary
+
+ ## Verdict
+
+ PASS
+
+ - No unresolved finding, failing check, open task, accepted limitation or open deferral.
+
+ Plan tasks: 1 of 1 ticked in `docs/plans/p-plan.md`.
+
+ Publish: pr
+
+ ## Decisions Taken Without You
+
+ None
+
+ ## Steps
+
+ | Step | Verdict | Failures | Attempts | Artifact |
+ | --- | --- | --- | --- | --- |
+
+ ## Resolved Findings
+
+ None
+
+ ## Assessment History
+
+ | Step | Verdict | Attempt | Artifact |
+ | --- | --- | --- | --- |
+
+ ## Challenge
+
+ None
+
+ ## Tests
+
+ None recorded.
+
+ ## Risks and Action Items
+
+ None
+
+ ## Recommended Next Step
+
+ ```text
+ /bkit-ship #682
+ ```
+

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:2557:24
    2555|     const s = buildSummary(input({ rows }));
    2556|     expect(s.verdict).toBe("PASS");
    2557|     expect(s.markdown).toContain("## Manager Unsticks");
       |                        ^
    2558|     const section = s.markdown.split("## Manager Unsticks")[1]!.split(…
    2559|     expect(section).toMatch(/\b2\b/);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > groups multi-commit episodes once and excludes owner-directed fixes from Manager Unsticks
AssertionError: expected 'Verdict: PASS\nFailures: 0\n<!-- verd…' to contain '## Manager Unsticks'

- Expected
+ Received

- ## Manager Unsticks
+ Verdict: PASS
+ Failures: 0
+ <!-- verdict:end -->
+
+ # Build Summary
+
+ ## Verdict
+
+ PASS
+
+ - No unresolved finding, failing check, open task, accepted limitation or open deferral.
+
+ Plan tasks: 1 of 1 ticked in `docs/plans/p-plan.md`.
+
+ Publish: pr
+
+ ## Decisions Taken Without You
+
+ None
+
+ ## Steps
+
+ | Step | Verdict | Failures | Attempts | Artifact |
+ | --- | --- | --- | --- | --- |
+
+ ## Resolved Findings
+
+ None
+
+ ## Assessment History
+
+ | Step | Verdict | Attempt | Artifact |
+ | --- | --- | --- | --- |
+
+ ## Challenge
+
+ None
+
+ ## Tests
+
+ None recorded.
+
+ ## Risks and Action Items
+
+ None
+
+ ## Recommended Next Step
+
+ ```text
+ /bkit-ship #682
+ ```
+

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:2636:24
    2634|     const s = buildSummary(input({ rows }));
    2635|     expect(s.verdict).toBe("PASS");
    2636|     expect(s.markdown).toContain("## Manager Unsticks");
       |                        ^
    2637|     const section = s.markdown.split("## Manager Unsticks")[1]!.split(…
    2638|     const tableDataRows = section

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 111 passed (113)
   Start at  10:42:06
   Duration  689ms (import 41%, transform 33%, tests 19%, setup 7%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-iZAMl9/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````

## Lint output — `.bkit/core/engine/ledgers/telemetry.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/ledgers/telemetry.test.ts

Found 0 warnings and 0 errors.
Finished in 173ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/ledgers/telemetry.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/ledgers/telemetry.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts (320 tests | 2 failed) 277ms
   ✓ test-run status row validation (2)
     ✓ accepts bounded CI evidence rows while preserving local exit validation 2ms
     ✓ accepts a counted CI evidence round and refuses 0 0ms
   ✓ identity — per-kind composite tuples (7)
     ✓ compliance: keyed by (repo, by.workflow, run.parentSha, rule.id) 0ms
     ✓ outcome: keyed by (repo, by.workflow, run.parentSha) — run.pr fallback when no parentSha 0ms
     ✓ counter: keyed by (repo, by.workflow, run.parentSha, counter.name) 0ms
     ✓ friction: keyed by (kind, repo, key) 0ms
     ✓ deferral: keyed by (kind, repo, key) 0ms
     ✓ failure: keyed by (kind, repo, key) 0ms
     ✓ composite tuple is DISTINCT from bare ts — same ts, different key → different identity 0ms
   ✓ severity — per-kind requirement + closed enum (62)
     ✓ friction carries severity 0ms
     ✓ deferral carries severity 0ms
     ✓ failure carries severity 0ms
     ✓ compliance does NOT carry severity 0ms
     ✓ outcome does NOT carry severity 0ms
     ✓ counter does NOT carry severity 0ms
     ✓ knowledge does NOT carry severity 0ms
     ✓ decision does NOT carry severity 0ms
     ✓ VALID_SEVERITIES is exactly CRITICAL|HIGH|MEDIUM|LOW 0ms
     ✓ accepts severity CRITICAL 1ms
     ✓ accepts severity HIGH 0ms
     ✓ accepts severity MEDIUM 0ms
     ✓ accepts severity LOW 0ms
     ✓ rejects a friction row with severity missing 0ms
     ✓ rejects a deferral row with severity missing 0ms
     ✓ rejects a failure row with severity missing 0ms
     ✓ rejects off-enum severity "low" 0ms
     ✓ rejects off-enum severity "normal" 0ms
     ✓ rejects off-enum severity "critical" 0ms
     ✓ rejects off-enum severity "blocker" 0ms
     ✓ rejects off-enum severity "advisory" 0ms
     ✓ rejects off-enum severity "Critical" 0ms
     ✓ rejects off-enum severity "" 0ms
     ✓ rejects severity on a kind that must not carry it 0ms
     ✓ accepts triage status "OPEN" on the severity kinds 0ms
     ✓ accepts triage status "TRIAGED" on the severity kinds 0ms
     ✓ accepts triage status "CLOSED" on the severity kinds 0ms
     ✓ rejects off-ladder status "WORKED_AROUND" on a severity kind 0ms
     ✓ rejects off-ladder status "Resolving" on a severity kind 0ms
     ✓ rejects off-ladder status "resolved" on a severity kind 0ms
     ✓ rejects off-ladder status "open" on a severity kind 0ms
     ✓ rejects off-ladder status "ACTIVE" on a severity kind 0ms
     ✓ rejects off-ladder status "" on a severity kind 0ms
     ✓ accepts decision status "ACTIVE" 0ms
     ✓ accepts decision status "SUPERSEDED" 0ms
     ✓ rejects triage status "OPEN" on a decision 0ms
     ✓ rejects triage status "CLOSED" on a decision 0ms
     ✓ rejects triage status "TRIAGED" on a decision 0ms
     ✓ accepts knowledge status "ACTIVE" 0ms
     ✓ accepts knowledge status "SUPERSEDED" 0ms
     ✓ accepts a knowledge row with status absent 0ms
     ✓ rejects triage status "OPEN" on knowledge 0ms
     ✓ rejects triage status "CLOSED" on knowledge 0ms
     ✓ rejects triage status "TRIAGED" on knowledge 0ms
     ✓ rejects status on a kind that must not carry it 0ms
     ✓ DEFERRAL_REASONS is exactly the four justifications, the two challenge reasons and the adjudicator verdict 0ms
     ✓ accepts deferral reason "scope-declared" 0ms
     ✓ accepts deferral reason "hard-blocked" 0ms
     ✓ accepts deferral reason "needs-decision" 0ms
     ✓ accepts deferral reason "own-cycle" 0ms
     ✓ accepts deferral reason "low-severity" 0ms
     ✓ accepts deferral reason "out-of-goal" 0ms
     ✓ accepts deferral reason "unjustified" 0ms
     ✓ rejects a deferral row with reason missing 0ms
     ✓ rejects off-enum deferral reason "blocked" 0ms
     ✓ rejects off-enum deferral reason "out of scope" 0ms
     ✓ rejects off-enum deferral reason "no time" 0ms
     ✓ rejects off-enum deferral reason "SCOPE-DECLARED" 0ms
     ✓ rejects off-enum deferral reason "" 0ms
     ✓ rejects reason on a kind that must not carry it 0ms
     ✓ parse still reads legacy free-text status rows 1ms
     ✓ parse still reads pre-severity rows 0ms
   ✓ updating a row — supersede by same-key append (4)
     ✓ a later same-key row wins the fold; the earlier one stays as history 0ms
     ✓ fold is last-wins by ts, not by file order 0ms
     ✓ fold orders ISO-string and missing ts deterministically, whatever the file order 0ms
     ✓ a reworded key forks the entry instead of updating it 0ms
   ✓ triage ladder — OPEN -> TRIAGED -> CLOSED (3)
     ✓ TRIAGE_STATUSES is exactly OPEN|TRIAGED|CLOSED 0ms
     ✓ the triaged kinds are exactly the severity-carrying kinds 0ms
     ✓ a triage sweep appends TRIAGED, and the entry stays open 0ms
   ✓ feature kind — .bkit/issues.jsonl (#380) (13)
     ✓ is a valid kind, keyed by (kind, repo, key) 0ms
     ✓ FEATURE_STATUSES is exactly the six-value phase ladder 0ms
     ✓ accepts status DESIGNED 0ms
     ✓ accepts status PLANNED 0ms
     ✓ accepts status BUILT 0ms
     ✓ accepts status DEBUGGED 0ms
     ✓ accepts status SHIPPED 0ms
     ✓ accepts status ABANDONED 0ms
     ✓ rejects a missing status — the roadmap has no phase to project without it 0ms
     ✓ rejects an off-ladder status 0ms
     ✓ does not carry severity — feature is not in SEVERITY_KINDS 0ms
     ✓ requires key, category, and description 0ms
     ✓ a same-key append folds last-wins to the latest phase 0ms
   ✓ chat kind — .bkit/stats.jsonl chat rows (5)
     ✓ is a valid kind keyed by kind + repo + key 0ms
     ✓ rejects a row without the join keys readers depend on 0ms
     ✓ carries no severity or status 0ms
     ✓ a resumed chat's new row folds over the first one 0ms
     ✓ leaves a workflow's telemetry report unchanged 0ms
   ✓ run kind — .bkit/stats.jsonl run rows (6)
     ✓ is a valid kind keyed by kind + repo + key 0ms
     ✓ rejects a row without the join keys readers depend on 0ms
     ✓ takes only the five endings 0ms
     ✓ carries no severity or status 0ms
     ✓ a grown run log's new row folds over the first one 0ms
     ✓ leaves the telemetry report of the same workflow unchanged 0ms
   ✓ jsonl.md examples — validated against the codec (6)
     ✓ every full example row is a valid event 3ms
     ✓ every example field is a Generic Field or listed in its kind's Per-Kind Fields row 2ms
     ✓ every kind has a worked example 1ms
     ✓ no example puts an agent name in by.step 1ms
     ✓ by.model appears exactly where by.subagent does — never on an orchestrator row 1ms
     ✓ the triaged kinds' examples carry severity and references 1ms
   ✓ repo slug — one resolver, from the git remote (13)
     ✓ parses "https://github.com/owner/repo.git" -> "owner/repo" 0ms
     ✓ parses "https://github.com/owner/repo" -> "owner/repo" 0ms
     ✓ parses "git@github.com:owner/repo.git" -> "owner/repo" 0ms
     ✓ parses "ssh://git@github.com/owner/repo.git" -> "owner/repo" 0ms
     ✓ parses "  https://github.com/owner/repo.git\n" -> "owner/repo" 0ms
     ✓ returns empty rather than guessing for "" 0ms
     ✓ returns empty rather than guessing for "not-a-url" 0ms
     ✓ returns empty rather than guessing for "https://github.com/" 0ms
     ✓ returns empty rather than guessing for "reponame" 0ms
     ✓ a scoped npm package name must NEVER become the slug 0ms
     ✓ resolves the slug from a repo's origin remote 32ms
     ✓ returns empty for a git repo with no origin remote 22ms
     ✓ returns empty for a directory that is not a git repo 7ms
   ✓ resolveGitSha — parentSha must be a real SHA before it reaches a row (7)
     ✓ resolves a rev to a hex SHA the grader's guard accepts 9ms
     ✓ never returns the rev it was given 8ms
     ✓ gives DIFFERENT SHAs for different revs — so identity cannot collapse runs 16ms
     ✓ returns empty for unresolvable "no-such-rev" 7ms
     ✓ returns empty for unresolvable "HEAD~99999" 7ms
     ✓ returns empty for unresolvable "" 7ms
     ✓ returns empty outside a git repo rather than throwing 6ms
   ✓ workflowTelemetry — ledger-health readout (no workflow) (5)
     ✓ names the unknown-version bucket instead of leaving it empty 1ms
     ✓ reports 0 malformed as a single 0 when nothing is malformed 1ms
     ✓ counts malformed lines by parsing, not by regex 0ms
     ✓ counts per-workflow ENTITIES, so an updated row is not counted twice 0ms
     ✓ omits the chain line when no workflow is given 0ms
   ✓ validate — A2-mandatory envelope fields (19)
     ✓ accepts a valid compliance event 0ms
     ✓ accepts a valid outcome event 0ms
     ✓ accepts an outcome event with valid per-tier ship.coverage 0ms
     ✓ rejects an outcome event with non-object ship.coverage 0ms
     ✓ rejects an outcome event with a non-numeric coverage metric 0ms
     ✓ accepts a valid counter event 0ms
     ✓ accepts a valid friction event 0ms
     ✓ accepts a valid deferral event 0ms
     ✓ accepts a valid failure event 0ms
     ✓ rejects event missing mandatory field: ts 0ms
     ✓ rejects event missing mandatory field: kind 0ms
     ✓ rejects event missing mandatory field: repo 0ms
     ✓ rejects event missing mandatory field: bkit 0ms
     ✓ rejects event missing mandatory field: by 0ms
     ✓ rejects event missing by.step 0ms
     ✓ rejects event missing bkit.version 0ms
     ✓ rejects unknown kind 0ms
     ✓ rejects non-object input 0ms
     ✓ rejects counter with invalid counter.source 0ms
   ✓ fold — composite-identity dedup (6)
     ✓ folds same-key compliance rows to latest (higher ts) 0ms
     ✓ two same-ts same-key rows (merge=union duplicate) fold to ONE via composite identity 0ms
     ✓ two same-ts DIFFERENT-key rows (same ts, different rule) → TWO entries 0ms
     ✓ folds outcome rows by (repo, run.pr) 0ms
     ✓ folds friction rows by (kind, repo, key) 0ms
     ✓ empty events → empty state 0ms
   ✓ lineage — firstTs / updates on keyed rows (14)
     ✓ AGED_KINDS names the five keyed ledger kinds 0ms
     ✓ validate accepts firstTs <= ts and a positive-integer updates on every aged kind 0ms
     ✓ validate rejects a firstTs later than ts, or not a number 0ms
     ✓ validate rejects updates that is zero, negative or fractional 0ms
     ✓ validate rejects firstTs / updates on kinds outside AGED_KINDS 0ms
     ✓ lineage counts rows and takes the earliest ts 0ms
     ✓ lineage continues a stamped row's count and keeps its firstTs 0ms
     ✓ lineage counts same-ts rows once, keeping the larger stamped count 0ms
     ✓ lineage leaves firstTs out when no row carries a numeric ts 0ms
     ✓ placeLineage puts firstTs + updates right after ts, replacing stale values 0ms
     ✓ withLineage stamps a first row firstTs = ts, updates = 1 0ms
     ✓ withLineage carries forward from same-identity prior rows only 0ms
     ✓ withLineage replaces caller-supplied firstTs / updates 0ms
     ✓ withLineage passes keyless and non-aged rows through untouched 0ms
   ✓ parse — tolerant reader (8)
     ✓ parses valid NDJSON lines 0ms
     ✓ skips blank lines, does NOT count them as malformed 0ms
     ✓ counts a malformed (truncated trailing) line via malformedLineCount, does NOT throw 0ms
     ✓ counts a malformed line in the MIDDLE of the file, does NOT throw 0ms
     ✓ parses empty string → zero events, zero malformed 0ms
     ✓ NEVER throws on any input (fuzz) 0ms
     ✓ keeps ALL well-formed rows regardless of bkitVersion (no version gating) 0ms
     ✓ parse keeps an old row with subPlans 0ms
   ✓ outcome — shape and inline-jq parity (9)
     ✓ close-gate-shaped outcome validates successfully 0ms
     ✓ validate refuses plan.source brief on write 0ms
     ✓ accepts held in outcome and run endings 0ms
     ✓ validate accepts outcome.models entries and refuses an unknown role or source 0ms
     ✓ validate refuses an outcome models entry whose agent is over 128 characters or holds a control character, without echoing it 0ms
     ✓ keeps publish false on the outcome row 0ms
     ✓ rejects a non-boolean publish 0ms
     ✓ folds outcome by (repo, run.pr) 0ms
     ✓ inline-jq parity: jq-shaped row parses identically under parse() 0ms
   ✓ appendLine (1)
     ✓ serializes event to JSON string parseable back to same shape 0ms
   ✓ constants (1)
     ✓ MAX_ROWS_BEFORE_ROLLUP is a concrete number (not TODO) 0ms
   ✓ foldFrom — several ledger files (5)
     ✓ reads hot file and returns rowCount 1ms
     ✓ folds two files together 1ms
     ✓ missing paths are silently skipped 0ms
     ✓ emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP 20ms
     ✓ surfaces malformedLineCount from hot file 1ms
   ✓ workflowTelemetry — per-workflow summary signals (2)
     ✓ produces lines with rowCount, malformed, and per-version counts 1ms
     ✓ emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded 17ms
   ✓ workflowTelemetry — this-run vs med·5 baseline (7)
     ✓ shows THIS run's values against med·5 of the previous same-workflow runs 1ms
     ✓ workflowTelemetry splits the baseline on converted 1ms
     ✓ shows an ending row for a held close 0ms
     ✓ prints — for the baseline until at least 3 prior runs exist 0ms
     ✓ omits absent conditional metrics but shows ledgers.friction.added even at 0 1ms
     ✓ adds a this-run compliance line matched by run.parentSha 0ms
     ✓ adds the run's *_ATTEMPT counter matched by run.parentSha 1ms
   ✓ humanizeDuration (5)
     ✓ formats 45 seconds as 45s 0ms
     ✓ formats 480 seconds as 8m 0ms
     ✓ formats 1980 seconds as 33m 0ms
     ✓ formats 3600 seconds as 1h 0ms
     ✓ formats 7860 seconds as 2h11m 0ms
   ✓ telemetry-invariant (7)
     ✓ WS3-T4: bkit-telemetry-invariant — counters.verifyAttempt == count of plan-verify rows (7)
       ✓ invariant passes when verifyAttempt count matches plan-verify step count (1 attempt) 0ms
       ✓ invariant passes when verifyAttempt count matches plan-verify step count (3 attempts) 0ms
       ✓ fold deduplicates verifyAttempt counter by (repo, by.workflow, run.parentSha, counter.name) identity 0ms
       ✓ non-verifyAttempt counter rows do not count toward the invariant 0ms
       ✓ malformed JSONL lines are tolerated; invariant still passes over valid rows 0ms
       ✓ verifyAttempt counter.source must be shell-bus post-WS3 (structural trust tier) 0ms
       ✓ invariant holds with empty log (zero attempts == zero verify steps) 0ms
   ✓ mintTs (2)
     ✓ moves a whole-second clock reading 1 ms on 1ms
     ✓ follows `after` when the clock has not passed it, never landing on a whole second 0ms
   ✓ writerProblem (16)
     ✓ admits a listed subagent and the listed orchestrator 0ms
     ✓ admits a direct chat (utility) on decision rows 0ms
     ✓ admits a direct chat (utility) on deferral rows 0ms
     ✓ accepts a deferral row written by bkit-design-update 0ms
     ✓ admits a direct chat (utility) on knowledge rows 0ms
     ✓ accepts a knowledge row written by bkit-build-plan-tests 0ms
     ✓ admits any agent on knowledge rows, as a discovered gotcha 0ms
     ✓ admits a direct chat (utility) on friction rows 0ms
     ✓ admits a direct chat (utility) on compliance rows 0ms
     ✓ admits a direct chat (utility) on counter rows 0ms
     ✓ admits a direct chat (utility) on outcome rows 0ms
     ✓ refuses an unlisted subagent or orchestrator 0ms
     ✓ admits the auto orchestrator on friction rows 0ms
     ✓ holds model to subagent rows 0ms
     ✓ admits any author on an any-agent kind 0ms
     ✓ admits each closing workflow on the stats kinds, and refuses audit and any subagent 0ms
   ✓ writer sets in telemetry.ts match the jsonl.md table (9)
     ✓ every kind appears in exactly one ledger 0ms
     ✓ decisions / decision: the doc row names docs/decisions.jsonl and the same writers 0ms
     ✓ deferrals / deferral: the doc row names docs/deferrals.jsonl and the same writers 0ms
     ✓ failures / failure: the doc row names docs/failures.jsonl and the same writers 0ms
     ✓ knowledge / knowledge: the doc row names docs/knowledge.jsonl and the same writers 0ms
     ✓ friction / friction: the doc row names .bkit/friction.jsonl and the same writers 0ms
     ✓ stats / compliance: the doc row names .bkit/stats.jsonl, a close-step writer and no subagent 0ms
     ✓ stats / counter: the doc row names .bkit/stats.jsonl, a close-step writer and no subagent 0ms
     ✓ stats / outcome: the doc row names .bkit/stats.jsonl, a close-step writer and no subagent 0ms
   ✓ normalize — schema-1 rows to schema 2 (13)
     ✓ compliance: rule / result / evidence / parentSha move into run and rule; phase is dropped 0ms
     ✓ counter: counterName / Value / Source and parentSha move into counter and run 0ms
     ✓ outcome: run fields move into their blocks; the fields with no place are dropped 0ms
     ✓ chat: every schema-1 field lands in its block, and the totals hold 1ms
     ✓ run: every schema-1 field lands in its block, and the totals hold 1ms
     ✓ a keyed kind (deferral) moves its top fields into bkit / by and keeps its payload 0ms
     ✓ a row carrying schema passes through unchanged 0ms
     ✓ bkitVersion "none" becomes bkit.version null 0ms
     ✓ a non-object reads as an empty row 0ms
     ✓ phase is dropped, outcome redTests moves into build, any kind's parentSha into run 0ms
     ✓ chat: an opencode row's bash categories land on its lowercase bash tool 0ms
     ✓ chat: usage.total.tokens is the sum of its models, as a fresh scan writes it 0ms
     ✓ null or empty workflow / subagent / model are left out of by 0ms
   ✓ fold — schema-1 and schema-2 rows of one identity (1)
     ✓ fold the two into one entry; the newer ts wins whichever shape it has 0ms
   ✓ totals — validate refuses a total that does not match its parts (23)
     ✓ lines.total.added = code + tests + docs 0ms
     ✓ lines.total.deleted = code + tests + docs 0ms
     ✓ lines.total.files = code + tests + docs 0ms
     ✓ lines.total.changed = added + deleted 0ms
     ✓ time.totalMinutes = end - start, within 0.1 0ms
     ✓ chat time.activeMinutes = the sum of time.spans 0ms
     ✓ usage.*.tokens.read = input + cacheWrite + cacheRead 0ms
     ✓ usage.total.turns / tokens = the sum of usage.byModel 0ms
     ✓ usage.total.compactions = usage.main + every agent's usage 0ms
     ✓ accepts additive compactionRulesRereads and rejects mismatched totals while keeping older rows valid 0ms
     ✓ usage.total.context.peak = the max of usage.main and every agent instance 0ms
     ✓ agents.total.n = the sum of byAgent 2ms
     ✓ agents.total.errors = the sum of byAgent 0ms
     ✓ agents.byAgent.*.n = the length of its instances 0ms
     ✓ tools.total.calls = the sum of byTool 0ms
     ✓ tools.total.errors = the sum of byTool 0ms
     ✓ bkit.cli.total = the sum of byVerb 0ms
     ✓ steps.total.n = the sum of byStep 0ms
     ✓ steps.total.totalMinutes = the sum of byStep, within 0.1 per part 0ms
     ✓ steps.total.activeMinutes = the sum of byStep, within 0.1 per part 0ms
     ✓ totalsProblem sums groups 0ms
     ✓ build.redTests = steps.byStep["build-tests-red"].n 0ms
     ✓ build.challenge.findings.total = the sum of the four severities 0ms
   ✓ validate — schema-2 top section (18)
     ✓ refuses a row without schema: 3 0ms
     ✓ refuses a top-level bkitVersion 0ms
     ✓ refuses a top-level workflow 0ms
     ✓ refuses a top-level step 0ms
     ✓ refuses a top-level subagent 0ms
     ✓ refuses a top-level model 0ms
     ✓ refuses by.model without by.subagent 0ms
     ✓ accepts an outcome with time: null 0ms
     ✓ accepts bkit.version null on chat and run rows 0ms
     ✓ refuses bkit.version null on a compliance row 0ms
     ✓ refuses bkit.version null on a counter row 0ms
     ✓ refuses bkit.version null on a outcome row 0ms
     ✓ refuses bkit.version null on a friction row 0ms
     ✓ refuses bkit.version null on a deferral row 0ms
     ✓ refuses bkit.version null on a failure row 0ms
     ✓ refuses bkit.version null on a knowledge row 0ms
     ✓ refuses bkit.version null on a decision row 0ms
     ✓ refuses bkit.version null on a feature row 0ms
   ✓ verified model attribution (1)
     ✓ accepts verified unavailable model without confusing configured and observed models 0ms
   ✓ queryLedger — canonical winners before filtering (1)
     ✓ folds numeric timestamps and equal timestamp ties before filtering 1ms
   ✓ queryLedger — status default for rows with no status (3)
     ✓ a friction, deferral or failure winner with no status matches the OPEN filter 0ms
     ✓ a status-less winner whose newer row is CLOSED does not match OPEN 0ms
     ✓ defaultStatus gives OPEN for severity kinds, ACTIVE for decision and knowledge, none otherwise 0ms
   ✓ provenance compatibility through the ledger read paths (5)
     ✓ keeps a old row with no provenance row intact through validate, normalize, fold and compact 0ms
     ✓ keeps a observed model row intact through validate, normalize, fold and compact 0ms
     ✓ keeps a unavailable model row intact through validate, normalize, fold and compact 0ms
     ✓ keeps a unknown optional field row intact through validate, normalize, fold and compact 0ms
     ✓ diagnoses a row with no timestamp or no key instead of reading it as clean 0ms
   ✓ summary validation across all 11 kinds and legacy read tolerance (2)
     ✓ validate requires a single-line non-empty summary across all 11 kinds with no length cap 1ms
     ✓ older rows without summary remain readable through parse fold and queryLedger 1ms
   ✓ queryLedger — composite stats identity on empty or blank key fields (1)
     ✓ queryLedger matches composite identity when a stats row carries an empty string key 0ms
   ✓ validate — compactionRulesRereads requires compactions (2)
     ✓ rejects compactionRulesRereads when compactions is omitted 0ms
     ✓ rejects compactionRulesRereads when compactions is omitted on outcome and chat rows 0ms
   ✓ validate — chat usage.byRun object maps and sub-blocks (1)
     ✓ rejects malformed compaction fields inside chat usage.byRun object maps and sub-blocks 0ms
   ✓ decision rows: decided provenance (3)
     ✓ decided.by follows the writer kind 0ms
     ✓ a hand-written decided.by is refused 0ms
     ✓ optional decided provenance validates its new fields without requiring a legacy backfill 0ms
   ❯ outcome.unsticks (2)
     × validates outcome.unsticks totals and rejects mismatched episode or commit row counts 7ms
     × workflowTelemetry includes manager unstick count when outcome carries unsticks 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/ledgers/telemetry.test.ts > outcome.unsticks > validates outcome.unsticks totals and rejects mismatched episode or commit row counts
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts:3698:28
    3696|       }),
    3697|     );
    3698|     expect(badEpisodes.ok).toBe(false);
       |                            ^
    3699|     expect(badEpisodes.reason).toContain("unsticks");
    3700|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/ledgers/telemetry.test.ts > outcome.unsticks > workflowTelemetry includes manager unstick count when outcome carries unsticks
AssertionError: expected undefined to be defined
 ❯ .bkit/core/engine/ledgers/telemetry.test.ts:3755:28
    3753|       const withSummary = workflowTelemetry(foldFrom([withPath]), "bui…
    3754|       const unsticksLine = withSummary.lines.find((l) => l.startsWith(…
    3755|       expect(unsticksLine).toBeDefined();
       |                            ^
    3756|       expect(unsticksLine).toContain("| 2 |");
    3757|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 318 passed (320)
   Start at  10:42:09
   Duration  485ms (tests 80%, import 8%, setup 8%, transform 4%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-jriv16/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

Found 0 warnings and 0 errors.
Finished in 147ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (272 tests | 1 failed) 246728ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 126ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 419ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 96ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 176ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 89ms
     ✓ writes no limits for a workflow with no ask point 89ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 91ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 102ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 365ms
       ✓ a new run in the same chat gets its own session row 127ms
       ✓ names the host with no session field when the host sets no chat-id variable 110ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 318ms
       ✓ workflows start writes a session row with platform unknown when no host is found 320ms
       ✓ a run resumed in another host gets a second session row naming that host 621ms
     ✓ opens the next run after a finished one, and after another workflow's run 103ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 109ms
     ✓ design / plan / build / debug book in the current worktree 108ms
     ✓ refuses when the lock is live, writing no row 58ms
     ✓ --lock-held checks the lock is ours 109ms
     ✓ rejects an unknown workflow 65ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 105ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 173ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 108ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 102ms
     ✓ an OPEN decision of an earlier run never resurfaces 120ms
     ✓ an OPEN decision mid-build prints its header fields 110ms
     ✓ openDecision carries the Gate header 144ms
     ✓ openDecision carries the Source changed header 172ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 177ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 378ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 169ms
     ✓ openDecision gate is null without the header 165ms
     ✓ openDecision gate ignores a Gate line below the header 151ms
     ✓ reads Test attempt from a tests pause 140ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 743ms
     ✓ workflows fail before the lock keeps the waiting next label 68ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 314ms
     ✓ merged ship failure preserves label order while replacing stale next labels 148ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 234ms
     ✓ writes no row when status.jsonl does not exist 151ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 132ms
     ✓ aborts a rebase only when one is in progress 257ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 194ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 230ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 134ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 468ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 138ms
     ✓ --max-exceeded says a handover is due without any sentinel 124ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 137ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 130ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 143ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 71ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 75ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 77ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 77ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 79ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 130ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 119ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 117ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 115ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 112ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 104ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 198ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 131ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 422ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 381ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 185ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 173ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 200ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 207ms
     ✓ skips an error file in the log folder that is a directory 232ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 205ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 196ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 203ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 92ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 114ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 111ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 106ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 92ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 107ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 89ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 105ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 181ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 133ms
     ✓ bkit workflows fail treats an empty --next-step as absent 105ms
     ✓ a debug run in SOAK mode always needs a handover 121ms
   ❯ bkit workflows close (32)
     ✓ context peaks (6)
       ✓ records each agent type's peak from the closing Claude Code session 294ms
       ✓ counts subagents of an earlier chat the run's session rows name 259ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 260ms
       ✓ records no context block, and still closes, outside a Claude Code session 238ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 250ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 286ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 404ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 290ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 245ms
     ✓ records ending held and publish false on the workflow-done row 243ms
     ✓ defaults the close row to ending done 243ms
     ✓ refuses an unknown ending 89ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 273ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 257ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 257ms
     ✓ always writes the telemetry, whatever the runtime 227ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 190ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 231ms
     ✓ an unwritable stats path is logged and never fails the close 224ms
     ✓ appends the completeness row before the workflow-done row 277ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 273ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 351ms
     ✓ writes one completeness row per close 742ms
     ✓ leaves out the previous run's rows that share a second with this run's start 380ms
     ✓ still closes when the completeness check throws 455ms
     ✓ still closes when the completeness row write throws 586ms
     ✓ refuses without status.jsonl and writes nothing 159ms
     ✓ ship: run.pr, size of the squash commit, and coverage 713ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 900ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 486ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 453ms
     × workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 519ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 582ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 593ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 662ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 768ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 743ms
     ✓ --record-step writes the close step's row before workflow-done 457ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 497ms
     ✓ --number without --outbox is a usage error 576ms
     ✓ --flush is ship only 196ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 646ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 696ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 783ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 805ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 657ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 412ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 347ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2311ms
     ✓ --flush with nothing to record commits and pushes nothing 1238ms
     ✓ --flush carries the named worktree's logs into the dev commit 2249ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2489ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2881ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2980ms
     ✓ closePr titles the PR by the record it carries 2893ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 15280ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 4664ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 5221ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3542ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2898ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2901ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 3007ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3410ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3289ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 14716ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2068ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2259ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2897ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1865ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1834ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1936ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1915ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1888ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1819ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2364ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2489ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 3426ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2705ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3075ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1796ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1768ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2711ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2074ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1835ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 518ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 385ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 520ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 506ms
       ✓ --ref, no push → route stop, no message 385ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 429ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1668ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2157ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1462ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1875ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1552ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1547ms
     ✓ --push on dev never carries a row whose references name another feature 1440ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1458ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2663ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1352ms
     ✓ --push commits in the named worktree, not the checkout it runs from 656ms
     ✓ rejects --push with --flush, and --flush outside ship 109ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1725ms
     ✓ preserves unlanded file deletions and ledger additions on close 3699ms
     ✓ preserves dirty work and uncertain branch evidence during close 4252ms
     ✓ preserves a local feature ref changed after its cleanup proof 4388ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2361ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1531ms
     ✓ a close that landed releases the lock 1965ms
     ✓ removes the worktree before it releases the lock 1766ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2482ms
       ✓ a second refused close for one FID reuses the open ship-close PR 13390ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3947ms
       ✓ closePr refuses when the PR base is unknown 1990ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1560ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 128ms
     ✓ exits 12 when there is no versioned draft 129ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 132ms
     ✓ stamps the anchor from the runtime-resolved base commit 159ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 179ms
     ✓ promote copies the plan only 121ms
     ✓ rejects a workflow other than design or plan 109ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 223ms
     ✓ names the branch, not the remote-tracking ref, in each URL 200ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 522ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 240ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 199ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 201ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 569ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 298ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 994ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 417ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 423ms
     ✓ a second run's record does not let this FID's close commit 422ms
     ✓ record is present after workflows close and before the push 875ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1716ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1907ms
       ✓ a run closed by workflow-failed keeps no parked copy 1763ms
       ✓ a run closed by workflow-done keeps no parked copy 1563ms
       ✓ a FAILED run gets no row 1566ms
       ✓ a DONE run gets no row 1541ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1435ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 150ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 141ms
     ✓ a run with no issue holds the prompt alone 147ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 344ms
     ✓ --plan is appended when the file exists and skipped when it does not 203ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 327ms
     ✓ a missing prompt file exits 13 142ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 181ms
     ✓ a grill file that was never appended is appended once, after a blank line 158ms
     ✓ a workflow with no grill file writes exactly the sections 148ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 625ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 533ms
     ✓ puts each --line after the summary, in flag order 482ms
     ✓ refuses --final-return without --summary-file 120ms
     ✓ --summary prints the file and keeps a copy in --outbox 503ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 494ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 115ms
     ✓ a missing summary file exits 13 before anything is written 116ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 174ms
     ✓ a folder outside the outbox sessions folder is kept 155ms
     ✓ without --session-dir prints no sessionRemoved 146ms
   ✓ bkit workflows summary (15)
     ✓ passes publish into the summary input 39ms
     ✓ lists ship-failure rows from a run started before their removal 14ms
     ✓ counts an assumed item in an engine file once 35ms
     ✓ summary is FAIL when a plan task is not done 16ms
     ✓ summary is CONCERNS when a deferral was written 20ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 17ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 14ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 18ms
     ✓ summary recommends /bkit-debug on FAIL 27ms
     ✓ summary reports the last attempt 16ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 15ms
     ✓ a design summary carries the organised design's open questions 15ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 14ms
     ✓ ship rolls up choice rows written after a resumed ship run started 14ms
     ✓ refuses a status file with no run of the workflow, and a missing one 6ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 265ms
     ✓ a resumed start with another session keeps the run's first link 392ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 295ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (5)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 400ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 670ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 350ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 724ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 289ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome
AssertionError: expected undefined to be defined
 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:2977:22
    2975|     expect(unsticks).toBeDefined();
    2976|     expect(unsticks!.episodes).toBe(2);
    2977|     expect(unsticks!.rows).toBe(3);
       |                      ^
    2978|     expect(unsticks!.list).toHaveLength(2);
    2979|     expect(unsticks!.list[0]).toEqual({

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 271 passed (272)
   Start at  10:42:10
   Duration  246.98s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-ZHOinH/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/analysis.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/analysis.test.ts

Found 0 warnings and 0 errors.
Finished in 222ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/analysis.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/analysis.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager

 ❯ .bkit/core/engine/commands/analysis.test.ts (42 tests | 2 failed) 108ms
   ✓ newFailuresThisRun — per-run delta over cumulative totals (5)
     ✓ a flat cumulative total is NOT a new failure each run 3ms
     ✓ a rising total marks exactly the run that raised it 1ms
     ✓ deltas are per-repo — another repo's ledger must not leak in 1ms
     ✓ a falling total is not an error run — triage folding duplicates away 1ms
     ✓ uses the newest prior row, not file order 1ms
   ✓ computeRegression — #183 size↔outcome (WS4-T3) (9)
     ✓ computes error rate per size bucket 1ms
     ✓ dispatch-size threshold is the first bucket with errorRate > 50% 1ms
     ✓ defaults dispatch-size threshold to 1000 when no bucket exceeds 50% 1ms
     ✓ counts an outcome row as trusted when a shell-bus counter row shares its repo, workflow and parentSha 3ms
     ✓ counts an outcome row with no counter row as untrusted 1ms
     ✓ counts an outcome row as untrusted when its matching counter row is model-self-report 1ms
     ✓ does not trust an outcome row because of a shell-bus counter from another parentSha, workflow or repo 1ms
     ✓ counts an outcome row without a parentSha as untrusted 1ms
     ✓ handles empty input 1ms
   ✓ computeComplianceRates — per-rule compliance (WS4-T3, WS-2→WS-4 edge) (3)
     ✓ computes pass rate per rule from kind:compliance rows 1ms
     ✓ returns empty array for no compliance rows 1ms
     ✓ handles all-fail rule 1ms
   ✓ computeVersionCompliance (1)
     ✓ computes per-bkit.version compliance trend 14ms
   ✓ computeDeferralDiscipline (6)
     ✓ rates unjustified deferrals per (subagent, model) 2ms
     ✓ splits one subagent across the models that ran it 1ms
     ✓ attributes orchestrator-written rows to the workflow 1ms
     ✓ buckets a missing reason as unspecified, not as a justification 3ms
     ✓ ranks the worst offender first 1ms
     ✓ returns nothing when no deferrals exist 0ms
   ✓ computeElapsedStats (3)
     ✓ computes mean/p50/min/max over time.totalMinutes 1ms
     ✓ leaves out rows whose time is null (start unknown) 1ms
     ✓ handles empty input 5ms
   ✓ computeChallengeGate (1)
     ✓ counts build runs by challenge size, leaving out runs with no gate 1ms
   ✓ computeRunFigures — hosts (1)
     ✓ computeRunFigures lists one host row per run from outcome.models and none when no row has models 10ms
   ✓ computeCounts (2)
     ✓ counts by kind, by.workflow, repo 1ms
     ✓ counts a direct chat's rows of a kind apart from workflow rows 1ms
   ✓ runAnalysis — full report (WS4-T3) (9)
     ✓ produces a report from JSONL files on disk 2ms
     ✓ matches counter rows to outcome rows by parentSha on rows written without schema 4ms
     ✓ reports a direct chat's outcome, counter and compliance rows apart from workflow rows 6ms
     ✓ handles missing files gracefully 1ms
     ✓ folds deferral rows from a ledger path into the discipline rate 1ms
     ✓ aggregates post-compaction rules re-read counts and rate and handles zero-compaction runs 2ms
     ✓ ignores unmeasured legacy compaction rows and keeps outcome and context compaction pairs coherent 3ms
     ✓ resolves outcome compaction pairs from one scope and ignores non-integer compaction values 3ms
     ✓ counts harvested chat rows with empty, object-map, and null usage.byRun 2ms
   ❯ computeUnstickStats (2)
     × computeUnstickStats aggregates episodes, runs, rows, and effort/model transitions 16ms
     × computeUnstickStats ignores outcomes without unsticks and keeps workflow and utility apart 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/analysis.test.ts > computeUnstickStats > computeUnstickStats aggregates episodes, runs, rows, and effort/model transitions
TypeError: computeUnstickStats is not a function
 ❯ .bkit/core/engine/commands/analysis.test.ts:1238:19
    1236|     const r3 = outcomeRow(1_700_000_030_000, 40, 1);
    1237|
    1238|     const stats = computeUnstickStats([r1, r2, r3]);
       |                   ^
    1239|     expect(stats.runs).toBe(2);
    1240|     expect(stats.episodes).toBe(3);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/analysis.test.ts > computeUnstickStats > computeUnstickStats ignores outcomes without unsticks and keeps workflow and utility apart
TypeError: computeUnstickStats is not a function
 ❯ .bkit/core/engine/commands/analysis.test.ts:1267:19
    1265|
    1266|   it("computeUnstickStats ignores outcomes without unsticks and keeps …
    1267|     const empty = computeUnstickStats([outcomeRow(1_700_000_000_001, 1…
       |                   ^
    1268|     expect(empty).toEqual({ runs: 0, episodes: 0, rows: 0, transitions…
    1269|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 40 passed (42)
   Start at  10:46:19
   Duration  481ms (tests 53%, setup 23%, import 11%, transform 10%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-bYkraP/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/stats.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/stats.test.ts

Found 0 warnings and 0 errors.
Finished in 284ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/stats.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/stats.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager

stdout | .bkit/core/engine/commands/stats.test.ts > bkit stats > writes .bkit/stats.md, and the same ledgers give the same file
# bkit stats

> [!CAUTION]
> **Purpose:** This repo's workflow statistics, computed from `.bkit/stats.jsonl`, `.bkit/friction.jsonl`, `docs/deferrals.jsonl`. Workflow closes append the rows; rows a direct chat wrote (`utility`) are reported apart.
>
> **Rules:**
>
> - Generated — do not edit. `bkit stats` rewrites this file.

## Rows

<!-- prettier-ignore -->
| Kind | Workflow rows | Direct-chat rows |
| --- | --- | --- |
| outcome | 1 | 0 |

<!-- prettier-ignore -->
| Workflow | Rows |
| --- | --- |
| build | 1 |

## Workflow runs

Rows a workflow close wrote at the end of a design, plan, build, debug or ship run.

### Run durations

No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |

Attempt counters: 0 counted by the shell (trusted), 1 reported by the model (untrusted).

### Agent context peaks

No context data. A close records it from the Claude Code session that ran the workflow.

### Post-compaction rules re-reads

No compactions recorded (0/0, n/a).

## Direct chats (`utility`)

Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.

No outcome or compliance rows from direct chats.

# bkit stats

> [!CAUTION]
> **Purpose:** This repo's workflow statistics, computed from `.bkit/stats.jsonl`, `.bkit/friction.jsonl`, `docs/deferrals.jsonl`. Workflow closes append the rows; rows a direct chat wrote (`utility`) are reported apart.
>
> **Rules:**
>
> - Generated — do not edit. `bkit stats` rewrites this file.

## Rows

<!-- prettier-ignore -->
| Kind | Workflow rows | Direct-chat rows |
| --- | --- | --- |
| outcome | 1 | 0 |

<!-- prettier-ignore -->
| Workflow | Rows |
| --- | --- |
| build | 1 |

## Workflow runs

Rows a workflow close wrote at the end of a design, plan, build, debug or ship run.

### Run durations

No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |

Attempt counters: 0 counted by the shell (trusted), 1 reported by the model (untrusted).

### Agent context peaks

No context data. A close records it from the Claude Code session that ran the workflow.

### Post-compaction rules re-reads

No compactions recorded (0/0, n/a).

## Direct chats (`utility`)

Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.

No outcome or compliance rows from direct chats.


stderr | .bkit/core/engine/commands/stats.test.ts > bkit stats > writes .bkit/stats.md, and the same ledgers give the same file
[bkit-stats] wrote .bkit/stats.md
[bkit-stats] wrote .bkit/stats.md

 ❯ .bkit/core/engine/commands/stats.test.ts (15 tests | 1 failed) 53ms
   ❯ bkit stats (15)
     ✓ reports close-time rows and leaves chat / run rows out 6ms
     ✓ counts a held outcome row in its kind total 2ms
     ✓ prints each table unpadded under a prettier-ignore marker 2ms
     ✓ counts build challenges by size, small ones having skipped challenge-1 2ms
     ✓ shows each agent type's context peak against the 160000-token cap 2ms
     ✓ renderStatsMarkdown shows host, model and effort per run 12ms
     ✓ says there is no context data when no outcome row records any 2ms
     ✓ renders post-compaction rules re-reads counts and rate when compactions are recorded 2ms
     ✓ reports a direct chat's outcome rows in their own section, never in the workflow figures 2ms
     ✓ says a direct chat wrote no run rows when none exist 2ms
     ✓ says there are no rows yet when the ledger is missing 1ms
     ✓ never reads harvest/ 2ms
     ✓ writes .bkit/stats.md, and the same ledgers give the same file 3ms
     ✓ opens with a rules box that marks the file generated 1ms
     × renderStatsMarkdown renders Manager unsticks table with effort and model before and after and omits it when zero episodes recorded 9ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/stats.test.ts > bkit stats > renderStatsMarkdown renders Manager unsticks table with effort and model before and after and omits it when zero episodes recorded
AssertionError: expected '# bkit stats\n\nheader\n\n## Rows\n\n…' to contain '### Manager unsticks'

- Expected
+ Received

- ### Manager unsticks
+ # bkit stats
+
+ header
+
+ ## Rows
+
+ <!-- prettier-ignore -->
+ | Kind | Workflow rows | Direct-chat rows |
+ | --- | --- | --- |
+ | outcome | 2 | 0 |
+
+ <!-- prettier-ignore -->
+ | Workflow | Rows |
+ | --- | --- |
+ | build | 2 |
+
+ ## Workflow runs
+
+ Rows a workflow close wrote at the end of a design, plan, build, debug or ship run.
+
+ ### Run durations
+
+ No outcome row records a duration.
+
+ ### Change size vs failures
+
+ A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.
+
+ <!-- prettier-ignore -->
+ | Lines added | Runs | Errors | Error rate |
+ | --- | --- | --- | --- |
+ | XS (0–49) | 2 | 0 | 0.0% |
+
+ Attempt counters: 0 counted by the shell (trusted), 2 reported by the model (untrusted).
+
+ ### Agent context peaks
+
+ No context data. A close records it from the Claude Code session that ran the workflow.
+
+ ### Post-compaction rules re-reads
+
+ No compactions recorded (0/0, n/a).
+
+ ## Direct chats (`utility`)
+
+ Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.
+
+ No outcome or compliance rows from direct chats.
+

 ❯ .bkit/core/engine/commands/stats.test.ts:388:16
    386|
    387|     const md = renderStatsMarkdown(runAnalysis([statsPath]), "bkit sta…
    388|     expect(md).toContain("### Manager unsticks");
       |                ^
    389|     const section = md.split("### Manager unsticks")[1]!.split(/\n##/)…
    390|     expect(section).toContain(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 14 passed (15)
   Start at  10:47:07
   Duration  644ms (import 44%, transform 37%, tests 11%, setup 6%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-5yNqzD/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
