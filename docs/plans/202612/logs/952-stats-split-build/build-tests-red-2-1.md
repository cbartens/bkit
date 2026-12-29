Enforced: true
Red: 11
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/952-stats-split-build-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/commands/workflow/time-split.test.ts` "partitions run and step windows into five parts and removes owner-pause from build-decision work" | red-not-loaded | `.bkit/core/engine/commands/workflow/time-split.test.ts` did not load: Cannot find module './time-split' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build/.bkit/core/engine/commands/workflow/time-split.test.ts |
| 4 | `.bkit/core/engine/commands/workflow/time-split.test.ts` "keeps long test and lock-wait spans out of idle and sets idle null when unmeasured" | red-not-loaded | `.bkit/core/engine/commands/workflow/time-split.test.ts` did not load: Cannot find module './time-split' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build/.bkit/core/engine/commands/workflow/time-split.test.ts |
| 4 | `.bkit/core/engine/ledgers/telemetry.test.ts` "enforces time.split, activeSpans and steps.split totals against totalMinutes and accepts idle null" | red | failure: expected true to be false // Object.is equality |
| 5 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "reads Claude main and subagent chat timestamps for idle and records null on other hosts" | red | failure: claudeChatTimestamps is not a function |
| 5 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "populates run and per-step five-way splits, activeSpans and testsLock when split options are supplied" | red | failure: expected undefined to deeply equal { agentWork: 9, tests: 2, …(3) } |
| 5 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows" | red | failure: expected { start: 1577836800000, …(2) } to match object { …(2) } (3 matching properties omitted from actual) |
| 5 | `scripts/harvest/bkit-harvest.test.mjs` "shares IDLE_GAP_MS, MARK_ROWS, ownerStops and splitTimeWindow with the engine time-split module" | red | failure: Cannot find module '/Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build/.bkit/core/engine/commands/workflow/time-split.ts' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build/scripts/harvest/bkit-harvest.test.mjs |
| 5 | `scripts/harvest/bkit-harvest.test.mjs` "latestOutcomes, outcomeBySha and runCheck join failed outcome rows by time.start without overwriting closed runs" | red | failure: closed run and both failed runs at same parentSha stay distinct 1 !== 3 |
| 6 | `.bkit/core/engine/commands/analysis.test.ts` "computes build five-way p50/p90, idle coverage, tests-lock busy share and concurrency advice" | red | failure: expected undefined to be defined |
| 6 | `.bkit/core/engine/commands/analysis.test.ts` "guards testsLockBusy against null slots and zero testShare and scopes buildTimeSplit to non-failed runs" | red | failure: expected undefined to match object { runs: 1, slots: null, …(2) } |
| 6 | `.bkit/core/engine/commands/stats.test.ts` "renders Build time split medians/p90s and Tests lock concurrency advice in .bkit/stats.md" | red | failure: expected '\n\nRows a workflow close wrote at th…' to contain '### Build time split' |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/time-split.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/time-split.test.ts

Found 0 warnings and 0 errors.
Finished in 108ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/time-split.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/time-split.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build

 ❯ .bkit/core/engine/commands/workflow/time-split.test.ts (0 test)

⎯⎯⎯⎯⎯⎯ Failed Suites 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/time-split.test.ts [ .bkit/core/engine/commands/workflow/time-split.test.ts ]
Error: Cannot find module './time-split' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build/.bkit/core/engine/commands/workflow/time-split.test.ts
 ❯ .bkit/core/engine/commands/workflow/time-split.test.ts:3:1
      1| import { describe, expect, it } from "vitest";
      2|
      3| import {
       | ^
      4|   IDLE_GAP_MS,
      5|   MARK_ROWS,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  no tests
   Start at  23:41:11
   Duration  103ms (setup 75%, transform 17%, worker 8%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-5JCqs7/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/ledgers/telemetry.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/ledgers/telemetry.test.ts

Found 0 warnings and 0 errors.
Finished in 85ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/ledgers/telemetry.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/ledgers/telemetry.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts (322 tests | 1 failed) 177ms
   ✓ test-run status row validation (2)
     ✓ accepts bounded CI evidence rows while preserving local exit validation 1ms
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
     ✓ accepts severity CRITICAL 0ms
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
     ✓ parse still reads legacy free-text status rows 0ms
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
     ✓ every full example row is a valid event 2ms
     ✓ every example field is a Generic Field or listed in its kind's Per-Kind Fields row 1ms
     ✓ every kind has a worked example 1ms
     ✓ no example puts an agent name in by.step 0ms
     ✓ by.model appears exactly where by.subagent does — never on an orchestrator row 0ms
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
     ✓ resolves the slug from a repo's origin remote 21ms
     ✓ returns empty for a git repo with no origin remote 15ms
     ✓ returns empty for a directory that is not a git repo 4ms
   ✓ resolveGitSha — parentSha must be a real SHA before it reaches a row (7)
     ✓ resolves a rev to a hex SHA the grader's guard accepts 6ms
     ✓ never returns the rev it was given 5ms
     ✓ gives DIFFERENT SHAs for different revs — so identity cannot collapse runs 9ms
     ✓ returns empty for unresolvable "no-such-rev" 4ms
     ✓ returns empty for unresolvable "HEAD~99999" 5ms
     ✓ returns empty for unresolvable "" 5ms
     ✓ returns empty outside a git repo rather than throwing 4ms
   ✓ workflowTelemetry — ledger-health readout (no workflow) (5)
     ✓ names the unknown-version bucket instead of leaving it empty 1ms
     ✓ reports 0 malformed as a single 0 when nothing is malformed 0ms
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
     ✓ reads hot file and returns rowCount 0ms
     ✓ folds two files together 0ms
     ✓ missing paths are silently skipped 0ms
     ✓ emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP 14ms
     ✓ surfaces malformedLineCount from hot file 0ms
   ✓ workflowTelemetry — per-workflow summary signals (2)
     ✓ produces lines with rowCount, malformed, and per-version counts 0ms
     ✓ emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded 11ms
   ✓ workflowTelemetry — this-run vs med·5 baseline (7)
     ✓ shows THIS run's values against med·5 of the previous same-workflow runs 1ms
     ✓ workflowTelemetry splits the baseline on converted 1ms
     ✓ shows an ending row for a held close 0ms
     ✓ prints — for the baseline until at least 3 prior runs exist 0ms
     ✓ omits absent conditional metrics but shows ledgers.friction.added even at 0 0ms
     ✓ adds a this-run compliance line matched by run.parentSha 0ms
     ✓ adds the run's *_ATTEMPT counter matched by run.parentSha 0ms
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
     ✓ bkitVersion "none" becomes bkit.version null 1ms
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
     ✓ agents.total.n = the sum of byAgent 0ms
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
     ✓ folds numeric timestamps and equal timestamp ties before filtering 0ms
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
   ❯ failed outcome rows (4)
     ✓ validates failed outcome cause against FAILURE_CAUSES 0ms
     ✓ keys failed outcome identity on time.start without changing done restatement 0ms
     ✓ workflowTelemetry excludes failed outcome rows from close baseline and current close row 0ms
     × enforces time.split, activeSpans and steps.split totals against totalMinutes and accepts idle null 4ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/ledgers/telemetry.test.ts > failed outcome rows > enforces time.split, activeSpans and steps.split totals against totalMinutes and accepts idle null
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts:3907:39
    3905|       },
    3906|     });
    3907|     expect(validate(badTimeSplit).ok).toBe(false);
       |                                       ^
    3908|     expect(totalsProblem(badTimeSplit as unknown as Record<string, unk…
    3909|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 321 passed (322)
   Start at  23:41:12
   Duration  290ms (tests 81%, import 7%, setup 7%, transform 4%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-jO92Ii/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/run-facts.test.ts

Found 0 warnings and 0 errors.
Finished in 94ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/run-facts.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts (87 tests | 2 failed) 2395ms
   ✓ lineClass (1)
     ✓ splits changed files into code, tests and docs 1ms
   ✓ timeBlock / minutesOf (1)
     ✓ is start to end in minutes, to one decimal 0ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 89ms
     ✓ counts deleted lines into changed 102ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 175ms
     ✓ is null when first is not an ancestor of last, or either is missing 126ms
     ✓ is all zero for an empty range 54ms
   ✓ runStatusRows / stepsBlock / ciList (13)
     ✓ takes the workflow's rows from its start on, in time order 0ms
     ✓ leaves out engine-action rows (they carry no workflow) 1ms
     ✓ counts each step's rows and the minutes since the row before each; total = sum of byStep 1ms
     ✓ leaves a run's step minutes unchanged when journal rows land between step rows 0ms
     ✓ leaves a run's step minutes unchanged when a run-commits row lands between step rows 0ms
     ✓ starts a step clock at the previous step row, not at an invocation row 0ms
     ✓ starts a step clock at the previous step row, not at a ci-handoff row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-rejected row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-candidate row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-succeeded row 0ms
     ✓ is empty when the run has only its start row 0ms
     ✓ lists every close step's CI dispatch, in order, with outcome as status 0ms
     ✓ stepsBlock skips auto-decision rows in step minutes 0ms
   ✓ planBlock (6)
     ✓ counts task headings, not every `- [` line: sub-step checkboxes are not tasks 2ms
     ✓ planBlock reports converted when a convert row exists 1ms
     ✓ planBlock reads groups from the plan 2ms
     ✓ reads per task its Test first tests and distinct test files; null for a task without the field 2ms
     ✓ planTasks counts tasks per group 0ms
     ✓ is undefined when the feature has no plan file 1ms
   ✓ buildBlock (6)
     ✓ reads every verify and gaps-remediate round, the last holistic and challenge, and the red-test runs 2ms
     ✓ buildBlock keys verify attempts by group 0ms
     ✓ its totals match their parts: findings total = the four severities, redTests = the build-tests-red rows 1ms
     ✓ carries the latest challenge size gate on the challenge block 1ms
     ✓ counts challenge findings from appended tasks 0ms
     ✓ counts findings once the merge ran; empty without the build's steps 1ms
   ✓ restateOutcome (5)
     ✓ appends the run's outcome again with the dispatch added to ci; it supersedes the close's 40ms
     ✓ ending is close-failed when the dispatch is unresolved 33ms
     ✓ is logged and returns false with no workflow-done row carrying parentSha, or no outcome row for it 15ms
     ✓ restateOutcome writes an updated summary and handles older summaryless outcome rows 46ms
     ✓ restateOutcome ignores failed outcome rows sharing parentSha with a closed run 29ms
   ✓ agentContextBlock (18)
     ✓ per agent type: the largest context of any of its subagents and how many ran 3ms
     ✓ leaves out model calls outside the run, synthetic messages and malformed lines 2ms
     ✓ context block counts calls by their own time across the run's chats 3ms
     ✓ a chat fingerprint is fp: and the first 12 hex of sha256 of `<platform>:<id>` 0ms
     ✓ runChats: the run's session fingerprints, each once, in row order 0ms
     ✓ stepsBlock skips session and owner rows when timing a step 0ms
     ✓ stepsBlock times a gate step across its test-run rows 0ms
     ✓ a subagent without a meta file counts as `unknown` 1ms
     ✓ undefined, never a throw, without a session id, a transcript or a subagent in the run 3ms
     ✓ undefined, never a throw, when a folder cannot be read 3ms
     ✓ the block passes outcome-row validation 1ms
     ✓ hostChat identifies antigravity conversation from ANTIGRAVITY_CONVERSATION_ID 0ms
     ✓ agentContextBlock reads peak tokens from antigravity 2.0 transcript.jsonl 4ms
     ✓ antigravity transcripts handle partial fields, missing files and invalid brain entries 2ms
     ✓ agentContextBlock falls back to recorded session rows on cross-host close when closing host has no calls 6ms
     ✓ agentContextBlock returns undefined instead of throwing when an Antigravity conversation database has a steps table without step_type 3ms
     ✓ agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host 7ms
     ✓ agentContextBlock for a Claude Code-only run opens no Antigravity conversation database 3ms
   ✓ claudeTranscripts (1)
     ✓ reads the session id from CLAUDE_CODE_SESSION_ID 0ms
   ✓ contextSource (2)
     ✓ names the closing chat only for the host hostChat names 0ms
     ✓ drops a Claude Code chat id inherited by a Codex chat 0ms
   ✓ antigravityTranscripts (2)
     ✓ reads ANTIGRAVITY_CONVERSATION_ID and names a folder only when ANTIGRAVITY_APP_DATA_DIR is set 0ms
     ✓ agentContextBlock reads an agy CLI chat when ANTIGRAVITY_APP_DATA_DIR is unset 1ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 1270ms
   ✓ planFiles (2)
     ✓ a single plan is the plan file 1ms
     ✓ reads only the plan file, never {FID}-plan-N.md files; none without it 2ms
   ✓ hostChat — host detection (11)
     ✓ a Codex run started from a Claude Code shell is codex: the nearest host process wins and the inherited CLAUDE_CODE_SESSION_ID is ignored 0ms
     ✓ a Cursor or OpenCode run launched by bkit cursor or bkit opencode from a Claude Code shell is recorded as that host with its own chat id 0ms
     ✓ each host's chat id comes from its own variable 0ms
     ✓ one hook-confirmed variable decides the host, and two confirmed fall back to the parent-process walk 0ms
     ✓ a Codex run from a Claude Code shell is codex even when only the inherited Claude Code chat has a hook record 0ms
     ✓ a Cursor run launched by bkit cursor from a Claude Code shell is cursor when only the Claude Code hook record exists 0ms
     ✓ no hook record, no host program and no variable gives platform unknown 0ms
     ✓ a hook record confirms only the chat-id variable of the host and id it names 3ms
     ✓ readHostHooks reads no record from a state dir other users can write, or one reached through a symbolic link 2ms
     ✓ readHostHooks skips a record file that is a symbolic link and still reads the others 1ms
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 201ms
   ✓ modelsBlock (11)
     ✓ modelsBlock gives one main entry and one entry per subagent prompt with host, model, effort, agent and source read 4ms
     ✓ a chat found only by repo, issue and time is marked matched 29ms
     ✓ a chat that ran /bkit-plan for the issue before the run and was active during it is not matched to the build 23ms
     ✓ a subagent prompt whose chat cannot be read gets a separate configured entry when its agent is known, and no entry when it is not 3ms
     ✓ modelsBlock records no agent name from a Task call that is not a plain agent identifier or names no installed agent file, and logs each one dropped without its value 4ms
     ✓ Antigravity entries carry the effort and agent read, a brief naming no or several bkit agents gives a read entry with the agent empty, and an unreadable main chat leaves model and effort empty 21ms
     ✓ an empty Cursor CLI store.db does not blank the Claude Code chat's model and effort 3ms
     ✓ a Cursor subagent transcript last written before the run gets no subagent entry 4ms
     ✓ a Claude Code run's models block copies no other host's chat database 4ms
     ✓ a run naming no host copies no host's chat database at close 2ms
     ✓ a run naming no host still reports its Codex chat as matched at close 38ms
   ❯ five-way time split helpers in run-facts (2)
     × reads Claude main and subagent chat timestamps for idle and records null on other hosts 5ms
     × populates run and per-step five-way splits, activeSpans and testsLock when split options are supplied 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > reads Claude main and subagent chat timestamps for idle and records null on other hosts
TypeError: claudeChatTimestamps is not a function
 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:2527:20
    2525|     );
    2526|
    2527|     const stamps = claudeChatTimestamps(T0, T0 + 20 * MIN, { sessionId…
       |                    ^
    2528|     expect(stamps).not.toBeNull();
    2529|     expect(stamps).toEqual(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > populates run and per-step five-way splits, activeSpans and testsLock when split options are supplied
AssertionError: expected undefined to deeply equal { agentWork: 9, tests: 2, …(3) }

- Expected:
{
  "agentWork": 9,
  "idle": 0,
  "lockWait": 3,
  "ownerWait": 4,
  "tests": 2,
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:2603:22
    2601|     const tb = timeBlock(T0, T0 + 18 * MIN, { rows, chatTimestamps });
    2602|     expect(tb.totalMinutes).toBe(18);
    2603|     expect(tb.split).toEqual({
       |                      ^
    2604|       agentWork: 9,
    2605|       tests: 2,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 85 passed (87)
   Start at  23:41:13
   Duration  2.69s (tests 92%, transform 4%, import 4%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-xd5se0/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

Found 0 warnings and 0 errors.
Finished in 149ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (270 tests | 1 failed) 203083ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 147ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 517ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 133ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 302ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 133ms
     ✓ writes no limits for a workflow with no ask point 141ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 129ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 162ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 396ms
       ✓ a new run in the same chat gets its own session row 209ms
       ✓ names the host with no session field when the host sets no chat-id variable 170ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 374ms
       ✓ workflows start writes a session row with platform unknown when no host is found 364ms
       ✓ a run resumed in another host gets a second session row naming that host 562ms
     ✓ opens the next run after a finished one, and after another workflow's run 114ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 121ms
     ✓ design / plan / build / debug book in the current worktree 120ms
     ✓ refuses when the lock is live, writing no row 62ms
     ✓ --lock-held checks the lock is ours 116ms
     ✓ rejects an unknown workflow 48ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 101ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 165ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 89ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 88ms
     ✓ an OPEN decision of an earlier run never resurfaces 110ms
     ✓ an OPEN decision mid-build prints its header fields 91ms
     ✓ openDecision carries the Gate header 91ms
     ✓ openDecision carries the Source changed header 89ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 92ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 180ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 88ms
     ✓ openDecision gate is null without the header 86ms
     ✓ openDecision gate ignores a Gate line below the header 91ms
     ✓ reads Test attempt from a tests pause 88ms
   ✓ bkit workflows fail (54)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 521ms
     ✓ workflows fail before the lock keeps the waiting next label 62ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 288ms
     ✓ merged ship failure preserves label order while replacing stale next labels 94ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 207ms
     ✓ writes no row when status.jsonl does not exist 102ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 106ms
     ✓ aborts a rebase only when one is in progress 239ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 196ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 257ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 142ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 475ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 135ms
     ✓ --max-exceeded says a handover is due without any sentinel 112ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 119ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 124ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 131ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 66ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 68ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 67ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 64ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 65ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 104ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 103ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 101ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 101ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 104ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 87ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 118ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 100ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 499ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 500ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 257ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 235ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 228ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 244ms
     ✓ skips an error file in the log folder that is a directory 238ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 233ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 236ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 237ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 87ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 104ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 104ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 103ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 84ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 96ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 82ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 103ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 221ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 116ms
     ✓ bkit workflows fail treats an empty --next-step as absent 121ms
     ✓ a debug run in SOAK mode always needs a handover 209ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 433ms
     ✓ workflows fail derives every closed-list cause and validates --cause 1903ms
   ❯ bkit workflows close (32)
     ❯ context peaks (7)
       ✓ records each agent type's peak from the closing Claude Code session 259ms
       ✓ counts subagents of an earlier chat the run's session rows name 250ms
       × workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 257ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 262ms
       ✓ records no context block, and still closes, outside a Claude Code session 239ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 259ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 261ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 393ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 265ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 251ms
     ✓ records ending held and publish false on the workflow-done row 256ms
     ✓ defaults the close row to ending done 248ms
     ✓ refuses an unknown ending 87ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 271ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 254ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 258ms
     ✓ always writes the telemetry, whatever the runtime 239ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 189ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 226ms
     ✓ an unwritable stats path is logged and never fails the close 220ms
     ✓ appends the completeness row before the workflow-done row 260ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 253ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 252ms
     ✓ writes one completeness row per close 402ms
     ✓ leaves out the previous run's rows that share a second with this run's start 240ms
     ✓ still closes when the completeness check throws 243ms
     ✓ still closes when the completeness row write throws 246ms
     ✓ refuses without status.jsonl and writes nothing 62ms
     ✓ ship: run.pr, size of the squash commit, and coverage 271ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 399ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 250ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 232ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 296ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 297ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 323ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 282ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 307ms
     ✓ --record-step writes the close step's row before workflow-done 236ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 240ms
     ✓ --number without --outbox is a usage error 220ms
     ✓ --flush is ship only 83ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 274ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 267ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 282ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 265ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 204ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 101ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 94ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 689ms
     ✓ --flush with nothing to record commits and pushes nothing 355ms
     ✓ --flush carries the named worktree's logs into the dev commit 642ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 736ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 986ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 994ms
     ✓ closePr titles the PR by the record it carries 1487ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13231ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2475ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2750ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1707ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1588ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1622ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1654ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1768ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2525ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12567ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1677ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1763ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2400ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1742ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1804ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1906ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1819ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1786ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1590ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1777ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1644ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2502ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3642ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3211ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2041ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1797ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2686ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1855ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1805ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 515ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 387ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 520ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 485ms
       ✓ --ref, no push → route stop, no message 312ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 417ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1346ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1534ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1255ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1490ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1326ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1292ms
     ✓ --push on dev never carries a row whose references name another feature 1251ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1224ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2509ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1306ms
     ✓ --push commits in the named worktree, not the checkout it runs from 645ms
     ✓ rejects --push with --flush, and --flush outside ship 123ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 3306ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1737ms
     ✓ preserves unlanded file deletions and ledger additions on close 3328ms
     ✓ preserves dirty work and uncertain branch evidence during close 3137ms
     ✓ preserves a local feature ref changed after its cleanup proof 3162ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1902ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1330ms
     ✓ a close that landed releases the lock 1664ms
     ✓ removes the worktree before it releases the lock 1625ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 1940ms
       ✓ a second refused close for one FID reuses the open ship-close PR 12858ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3728ms
       ✓ closePr refuses when the PR base is unknown 2011ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1461ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 123ms
     ✓ exits 12 when there is no versioned draft 122ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 123ms
     ✓ stamps the anchor from the runtime-resolved base commit 184ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 177ms
     ✓ promote copies the plan only 120ms
     ✓ rejects a workflow other than design or plan 97ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 203ms
     ✓ names the branch, not the remote-tracking ref, in each URL 191ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 505ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 248ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 195ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 177ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 771ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 262ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 777ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 331ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 303ms
     ✓ a second run's record does not let this FID's close commit 365ms
     ✓ record is present after workflows close and before the push 798ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1601ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1498ms
       ✓ a run closed by workflow-failed keeps no parked copy 1480ms
       ✓ a run closed by workflow-done keeps no parked copy 1480ms
       ✓ a FAILED run gets no row 1535ms
       ✓ a DONE run gets no row 1519ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1527ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 163ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 157ms
     ✓ a run with no issue holds the prompt alone 204ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 479ms
     ✓ --plan is appended when the file exists and skipped when it does not 366ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 629ms
     ✓ a missing prompt file exits 13 225ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 294ms
     ✓ a grill file that was never appended is appended once, after a blank line 190ms
     ✓ a workflow with no grill file writes exactly the sections 214ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 909ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 723ms
     ✓ puts each --line after the summary, in flag order 777ms
     ✓ refuses --final-return without --summary-file 166ms
     ✓ --summary prints the file and keeps a copy in --outbox 642ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 665ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 154ms
     ✓ a missing summary file exits 13 before anything is written 156ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 201ms
     ✓ a folder outside the outbox sessions folder is kept 158ms
     ✓ without --session-dir prints no sessionRemoved 153ms
   ✓ bkit workflows summary (15)
     ✓ passes publish into the summary input 53ms
     ✓ lists ship-failure rows from a run started before their removal 32ms
     ✓ counts an assumed item in an engine file once 60ms
     ✓ summary is FAIL when a plan task is not done 22ms
     ✓ summary is CONCERNS when a deferral was written 23ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 20ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 25ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 24ms
     ✓ summary recommends /bkit-debug on FAIL 35ms
     ✓ summary reports the last attempt 20ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 18ms
     ✓ a design summary carries the organised design's open questions 17ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 17ms
     ✓ ship rolls up choice rows written after a resumed ship run started 23ms
     ✓ refuses a status file with no run of the workflow, and a missing one 4ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 316ms
     ✓ a resumed start with another session keeps the run's first link 567ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 386ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > context peaks > workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows
AssertionError: expected { start: 1577836800000, …(2) } to match object { …(2) }
(3 matching properties omitted from actual)

- Expected
+ Received

  {
-   "activeSpans": Any<Array>,
-   "split": {
-     "agentWork": Any<Number>,
-     "idle": null,
-     "lockWait": 1,
-     "ownerWait": 4,
-     "tests": 2,
-   },
+   "end": 1797342094000,
+   "start": 1577836800000,
+   "totalMinutes": 3658421.6,
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:2348:34
    2346|       expect(closeOutcome?.time).toMatchObject({
    2347|         split: {
    2348|           agentWork: expect.any(Number),
       |                                  ^
    2349|           tests: 2,
    2350|           lockWait: 1,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 269 passed (270)
   Start at  23:41:17
   Duration  203.40s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-5y9xxP/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `scripts/harvest/bkit-harvest.test.mjs`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern scripts/harvest/bkit-harvest.test.mjs

Found 0 warnings and 0 errors.
Finished in 193ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `scripts/harvest/bkit-harvest.test.mjs`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs scripts/harvest/bkit-harvest.test.mjs

bkit-harvest
▶ bkit-harvest
  ✔ slugFromRemote reads ssh and https remotes (0.925458ms)
  ✔ bkitCalls finds real bkit commands, direct and through a B=…/bkit variable, and skips prose (1.712875ms)
  ✔ expandedCommand reads opencode's anchor and Cursor's command block (1.247792ms)
  ✔ modelFamily gives one name per model across hosts (0.532791ms)
  ✔ versionAt is null before the first recorded version (0.2565ms)
  ✔ isoWeek puts a Sunday in the week that started the Monday before (18.029791ms)
  ✔ claude-code: one folded row per chat, with fingerprints and no prose (84.27ms)
  ✔ a second scan appends nothing when the chats are unchanged (1.788541ms)
  ✔ a stored chat row without the split across runs is read again (4.993292ms)
  ✔ a resumed chat gets a new row with the same key; nothing is rewritten (3.988041ms)
  ✔ a chat changed inside the settle window is written as open, then again once settled (5.8885ms)
  ✔ codex: $bkit-build, parentSha, failed command, duplicate token event, subagent folded in (5.267375ms)
  ✔ codex: a zstd-compressed rollout is read like a plain one (4.809333ms)
  ✔ rescan re-reads a counted chat and appends a row only when the result changed (5.597583ms)
  ✔ codex: a guardian reviewer subagent is named codex-guardian and its tokens count (3.155792ms)
  ✔ chatClass leaves host reviewer agents out of the bkit-or-other agent count (0.485541ms)
  ✔ opencode: expanded command, exit code, subagent, fork counts only its own messages (24.528083ms)
  ✔ cursor: no token counts, command block, MCP naming, rejected call, subagent, archived transcript (28.411791ms)
  ✔ antigravity: tokens per model call, exit code, and the host folder is left untouched (26.654125ms)
  ✔ the report resolves names, links the chat to its outcome row exactly, and breaks down by platform and model (7.414667ms)
  ✔ toolMix counts each host's tool names and the shell commands by what they did (0.249917ms)
  ✔ a workflow named only in the host's summary keeps the issue but is not a workflow run (0.407667ms)
  ✔ planTasks reads both task shapes, `;` and bulleted Test first, and n/a (1.336875ms)
  ✔ splitRuns keeps a close step written after the end row in its run (5.757208ms)
  ✔ endingOf: a failure only at close is close-failed; a later close that starts CI is done (0.53525ms)
  ✔ derives held from a workflow-done row ending held (2.60625ms)
  ✔ keeps a normal done run as done (0.132625ms)
  ✔ counts held runs in the workflow report (3.4785ms)
  ✔ scan appends one run row per finished run, with fingerprints and no FID text (22.438583ms)
  ✔ a run without an end row is written as open, then settles as stopped or paused (70.919875ms)
  ✔ the report shows token types, agents, features, the verify loop, plan shape and step minutes (3.190708ms)
  ✔ the plan shape report reads a group plan (1.999459ms)
  ✔ active spans end at a gap over 5 minutes, and subagent events fill the main chat's wait (0.664916ms)
  ✔ a run's active minutes come from its issue's chats, per step, and a newly counted chat re-counts it (74.693ms)
  ✔ a run's parentSha is its last workflow-done row's, else its last close step's, else null (1.138375ms)
  ✔ runLines counts the run's own commits by code, tests and docs, leaving out merged-in work and plans (613.964708ms)
  ✔ testOrderGaps reads the current and the older report format, and only the round's own gaps (0.132167ms)
  ✔ plan shape stores every task's numbers and judges none; the reason is the check's own (2.554084ms)
  ✔ plan marker and fence regexes are the TS parser's (0.573417ms)
  ✔ buildFacts keys verify rounds by group (1.300416ms)
  ✔ buildFacts still reads an old subPlan run (1.143292ms)
  ✔ the build verify report groups rounds by group, and an old run's by sub-plan (2.605417ms)
  ✔ planShape reads groups (3.126417ms)
  ✔ planShape still reads an old sub-plan run (1.564833ms)
  ✔ the report lists open runs, marked, and leaves them out of the medians (2.890167ms)
  ✔ validateTotals accepts every row the scans wrote (0.771958ms)
  ✔ validateTotals refuses each kind of mismatched total (17.069667ms)
  ✔ the writer skips a row that fails validateTotals and says why (0.925959ms)
  ✔ normalize maps a schema-1 chat row into the schema-3 shape (1.153ms)
  ✔ a schema-2 chat row reads with context names (0.370375ms)
  ✔ normalize maps a schema-1 run row, its plan and build facts (0.705708ms)
  ✔ normalize puts an opencode chat's bash categories on its lowercase bash tool (0.181833ms)
  ✔ normalize sums a chat's total tokens from its models, as a fresh scan writes them (0.160208ms)
  ✔ normalize leaves null by fields out and always gives an outcome its ledgers (0.143ms)
  ✔ normalize maps schema-1 outcome, counter and compliance rows (0.366209ms)
  ✔ the report renders a ledger that mixes schema-1 and schema-2 rows of every kind (3.480875ms)
  ✔ outcome readers keep only the newest row per repo, workflow and parentSha (0.750542ms)
  ✔ the run check pairs outcome rows with run rows on parentSha, per repo (0.839417ms)
  ✔ outcome readers keep a direct chat's outcome rows apart from workflow rows (0.375583ms)
  ✔ workflow starts: a Claude slash command names its issue as #N, N, URL or branch (0.584916ms)
  ✔ workflow starts: a start that names a PR, a CI run or nothing is a run with no issue (0.443ms)
  ✔ workflow starts: a Codex skill link anywhere in the prompt, one entry per link (0.286166ms)
  ✔ workflow starts: a typed command anywhere in the prompt, with $ or / (0.648125ms)
  ✔ workflow starts: prose that names a workflow is not a start (0.164166ms)
  ✔ workflow starts: a Skill tool call names a workflow, with or without a plugin prefix (0.345791ms)
  ✔ a chat that started a workflow with no issue still counts as running it (0.557792ms)
  ✔ run usage splits one chat by turn time (1.34275ms)
  ✔ agent instance records context at turn 10 (0.325583ms)
  ✔ plan reads count full and partial (0.855917ms)
  ✔ run row records owner waits and stops (2.163166ms)
  ✔ MARK_ROWS is the engine's (0.428333ms)
  ✔ report shows per-run tokens and owner waits (2.107958ms)
  ✔ chatRow and runRows stamp privacy-safe one-sentence summaries (16.18825ms)
  ✔ writableRows skips a chat or run row missing a summary (1.240542ms)
  ✔ counts post-compaction .agents/rules.md re-reads beside compactions (0.86675ms)
  ✔ ignores non-read shell commands mentioning .agents/rules.md after compaction (0.567042ms)
  ✔ tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave (33.883459ms)
  ✔ the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them (54.453333ms)
  ✔ harvest/stats.md from a five-host fixture home matches the pre-move snapshot apart from the listed fixes (136.842916ms)
  ✔ the five-host fixture's Cursor and Antigravity reports change from the snapshot only by the subagent fold (149.709875ms)
  ✔ the harvest counts each Codex chat and model call once across sessions, its .zst copy and archived_sessions, with subagents under their parent (37.820583ms)
  ✖ shares IDLE_GAP_MS, MARK_ROWS, ownerStops and splitTimeWindow with the engine time-split module (1.468959ms)
  ✖ latestOutcomes, outcomeBySha and runCheck join failed outcome rows by time.start without overwriting closed runs (22.185208ms)
✖ bkit-harvest (1741.768875ms)
ℹ tests 84
ℹ suites 0
ℹ pass 81
ℹ fail 3
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 2015.506791

✖ failing tests:

test at scripts/harvest/bkit-harvest.test.mjs:103:8
✖ shares IDLE_GAP_MS, MARK_ROWS, ownerStops and splitTimeWindow with the engine time-split module (1.468959ms)
  Error [ERR_MODULE_NOT_FOUND]: Cannot find module '/Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build/.bkit/core/engine/commands/workflow/time-split.ts' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build/scripts/harvest/bkit-harvest.test.mjs
      at finalizeResolution (node:internal/modules/esm/resolve:272:11)
      at moduleResolve (node:internal/modules/esm/resolve:879:10)
      at defaultResolve (node:internal/modules/esm/resolve:1006:11)
      at #cachedDefaultResolve (node:internal/modules/esm/loader:705:20)
      at #resolveAndMaybeBlockOnLoaderThread (node:internal/modules/esm/loader:725:38)
      at nextStep (node:internal/modules/customization_hooks:189:26)
      at resolveBaseSync (file:///Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build/node_modules/.pnpm/tsx@4.23.15/node_modules/tsx/dist/register-nyXW-TH3.mjs:2:11092)
      at resolveDirectorySync (file:///Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build/node_modules/.pnpm/tsx@4.23.15/node_modules/tsx/dist/register-nyXW-TH3.mjs:2:12398)
      at resolveTsPathsSync (file:///Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build/node_modules/.pnpm/tsx@4.23.15/node_modules/tsx/dist/register-nyXW-TH3.mjs:2:13605)
      at resolve (file:///Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build/node_modules/.pnpm/tsx@4.23.15/node_modules/tsx/dist/register-nyXW-TH3.mjs:2:16832) {
    code: 'ERR_MODULE_NOT_FOUND',
    url: 'file:///Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build/.bkit/core/engine/commands/workflow/time-split.ts'
  }

test at scripts/harvest/bkit-harvest.test.mjs:103:8
✖ latestOutcomes, outcomeBySha and runCheck join failed outcome rows by time.start without overwriting closed runs (22.185208ms)
  AssertionError [ERR_ASSERTION]: closed run and both failed runs at same parentSha stay distinct
  
  1 !== 3
  
      at TestContext.<anonymous> (/Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build/scripts/harvest/bkit-harvest.test.mjs:3950:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.start (node:internal/test_runner/test:1262:17)
      at TestContext.test (node:internal/test_runner/test:400:20)
      at test (/Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build/scripts/harvest/bkit-harvest.test.mjs:103:8)
      at <anonymous> (/Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build/scripts/harvest/bkit-harvest.test.mjs:3864:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: 1,
    expected: 3,
    operator: 'strictEqual',
    diff: 'simple'
  }
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/analysis.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/analysis.test.ts

Found 0 warnings and 0 errors.
Finished in 182ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/analysis.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/analysis.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build

 ❯ .bkit/core/engine/commands/analysis.test.ts (43 tests | 2 failed) 78ms
   ✓ newFailuresThisRun — per-run delta over cumulative totals (5)
     ✓ a flat cumulative total is NOT a new failure each run 4ms
     ✓ a rising total marks exactly the run that raised it 1ms
     ✓ deltas are per-repo — another repo's ledger must not leak in 1ms
     ✓ a falling total is not an error run — triage folding duplicates away 1ms
     ✓ uses the newest prior row, not file order 1ms
   ✓ computeRegression — #183 size↔outcome (WS4-T3) (9)
     ✓ computes error rate per size bucket 1ms
     ✓ dispatch-size threshold is the first bucket with errorRate > 50% 1ms
     ✓ defaults dispatch-size threshold to 1000 when no bucket exceeds 50% 1ms
     ✓ counts an outcome row as trusted when a shell-bus counter row shares its repo, workflow and parentSha 1ms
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
     ✓ computes per-bkit.version compliance trend 12ms
   ✓ computeDeferralDiscipline (6)
     ✓ rates unjustified deferrals per (subagent, model) 2ms
     ✓ splits one subagent across the models that ran it 1ms
     ✓ attributes orchestrator-written rows to the workflow 1ms
     ✓ buckets a missing reason as unspecified, not as a justification 1ms
     ✓ ranks the worst offender first 1ms
     ✓ returns nothing when no deferrals exist 1ms
   ✓ computeElapsedStats (3)
     ✓ computes mean/p50/min/max over time.totalMinutes 1ms
     ✓ leaves out rows whose time is null (start unknown) 1ms
     ✓ handles empty input 1ms
   ✓ computeChallengeGate (1)
     ✓ counts build runs by challenge size, leaving out runs with no gate 2ms
   ✓ computeRunFigures — hosts (1)
     ✓ computeRunFigures lists one host row per run from outcome.models and none when no row has models 2ms
   ✓ computeCounts (2)
     ✓ counts by kind, by.workflow, repo 1ms
     ✓ counts a direct chat's rows of a kind apart from workflow rows 1ms
   ✓ runAnalysis — full report (WS4-T3) (9)
     ✓ produces a report from JSONL files on disk 2ms
     ✓ matches counter rows to outcome rows by parentSha on rows written without schema 2ms
     ✓ reports a direct chat's outcome, counter and compliance rows apart from workflow rows 3ms
     ✓ handles missing files gracefully 1ms
     ✓ folds deferral rows from a ledger path into the discipline rate 2ms
     ✓ aggregates post-compaction rules re-read counts and rate and handles zero-compaction runs 2ms
     ✓ ignores unmeasured legacy compaction rows and keeps outcome and context compaction pairs coherent 2ms
     ✓ resolves outcome compaction pairs from one scope and ignores non-integer compaction values 1ms
     ✓ counts harvested chat rows with empty, object-map, and null usage.byRun 1ms
   ❯ computeRunFigures — failed-run aggregation (3)
     ✓ computes failed-run rate and cause breakdown separately from completed-run elapsed stats 2ms
     × computes build five-way p50/p90, idle coverage, tests-lock busy share and concurrency advice 7ms
     × guards testsLockBusy against null slots and zero testShare and scopes buildTimeSplit to non-failed runs 6ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/analysis.test.ts > computeRunFigures — failed-run aggregation > computes build five-way p50/p90, idle coverage, tests-lock busy share and concurrency advice
AssertionError: expected undefined to be defined
 ❯ .bkit/core/engine/commands/analysis.test.ts:1420:19
    1418|     const split = Reflect.get(report.runs.workflow, "buildTimeSplit") …
    1419|       Record<string, unknown> | undefined;
    1420|     expect(split).toBeDefined();
       |                   ^
    1421|     expect(split).toMatchObject({
    1422|       runs: 3,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/analysis.test.ts > computeRunFigures — failed-run aggregation > guards testsLockBusy against null slots and zero testShare and scopes buildTimeSplit to non-failed runs
AssertionError: expected undefined to match object { runs: 1, slots: null, …(2) }

- Expected:
{
  "busyShare": null,
  "queueingStartsAtBuilds": null,
  "runs": 1,
  "slots": null,
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/analysis.test.ts:1462:27
    1460|     const nullSlotsBusy = Reflect.get(nullSlotsReport.runs.workflow, "…
    1461|       Record<string, unknown> | undefined;
    1462|     expect(nullSlotsBusy).toMatchObject({
       |                           ^
    1463|       runs: 1,
    1464|       slots: null,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 41 passed (43)
   Start at  23:44:46
   Duration  466ms (transform 42%, tests 31%, setup 17%, import 8%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-AkOftE/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/stats.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/stats.test.ts

Found 0 warnings and 0 errors.
Finished in 269ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/stats.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/stats.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build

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

 ❯ .bkit/core/engine/commands/stats.test.ts (16 tests | 1 failed) 69ms
   ❯ bkit stats (16)
     ✓ reports close-time rows and leaves chat / run rows out 8ms
     ✓ counts a held outcome row in its kind total 3ms
     ✓ prints each table unpadded under a prettier-ignore marker 3ms
     ✓ counts build challenges by size, small ones having skipped challenge-1 2ms
     ✓ shows each agent type's context peak against the 160000-token cap 2ms
     ✓ renderStatsMarkdown shows host, model and effort per run 16ms
     ✓ says there is no context data when no outcome row records any 2ms
     ✓ renders post-compaction rules re-reads counts and rate when compactions are recorded 2ms
     ✓ reports a direct chat's outcome rows in their own section, never in the workflow figures 4ms
     ✓ says a direct chat wrote no run rows when none exist 2ms
     ✓ says there are no rows yet when the ledger is missing 2ms
     ✓ never reads harvest/ 2ms
     ✓ writes .bkit/stats.md, and the same ledgers give the same file 5ms
     ✓ opens with a rules box that marks the file generated 1ms
     ✓ renders Failed runs rate and cause table in .bkit/stats.md 2ms
     × renders Build time split medians/p90s and Tests lock concurrency advice in .bkit/stats.md 11ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/stats.test.ts > bkit stats > renders Build time split medians/p90s and Tests lock concurrency advice in .bkit/stats.md
AssertionError: expected '\n\nRows a workflow close wrote at th…' to contain '### Build time split'

- Expected
+ Received

- ### Build time split
+
+
+ Rows a workflow close wrote at the end of a design, plan, build, debug or ship run.
+
+ ### Run durations
+
+ <!-- prettier-ignore -->
+ | Runs | Mean (min) | Median (min) | Min (min) | Max (min) |
+ | --- | --- | --- | --- | --- |
+ | 2 | 20.0 | 20.0 | 20 | 20 |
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
+

 ❯ .bkit/core/engine/commands/stats.test.ts:441:22
    439|     const [, workflow] = md.split(/^## (?:Workflow runs|Direct chats \…
    440|
    441|     expect(workflow).toContain("### Build time split");
       |                      ^
    442|     expect(workflow).toContain("| Kind | Median (min) | p90 (min) |");
    443|     expect(workflow).toContain("Idle measured on 1 of 2 split build ru…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 15 passed (16)
   Start at  23:44:48
   Duration  992ms (import 43%, transform 42%, tests 9%, setup 6%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-oYcy6u/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
