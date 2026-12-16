Enforced: true
Red: 9
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/952-stats-split-build-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/ledgers/telemetry.test.ts` "validates failed outcome cause against FAILURE_CAUSES" | red | failure: expected false to be true // Object.is equality |
| 1 | `.bkit/core/engine/ledgers/telemetry.test.ts` "keys failed outcome identity on time.start without changing done restatement" | red | failure: expected 'outcome cbartens/bkit build aaaaaaaaa…' to be 'outcome cbartens/bkit build failed:17…' // Object.is equality |
| 1 | `.bkit/core/engine/ledgers/telemetry.test.ts` "workflowTelemetry excludes failed outcome rows from close baseline and current close row" | red | failure: expected '\| time.totalMinutes \| 5 (5m) \| 30 (30…' to contain '\| 40 (' |
| 1 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "restateOutcome ignores failed outcome rows sharing parentSha with a closed run" | red | failure: expected { schema: 3, ts: 1797329715634, …(12) } to match object { ending: 'done', …(2) } (20 matching properties omitted from actual) |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail writes cause and step on workflow-failed and appends a failed outcome row" | red | failure: expected { type: 'workflow-failed', …(2) } to match object { type: 'workflow-failed', …(7) } (1 matching property omitted from actual) |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail derives every closed-list cause and validates --cause" | red | failure: expected false to be true // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows handover carries the failed outcome row from a shared checkout" | red | failure: expected 2 to be +0 // Object.is equality |
| 3 | `.bkit/core/engine/commands/analysis.test.ts` "computes failed-run rate and cause breakdown separately from completed-run elapsed stats" | red | failure: expected { count: 5, totalMinutes: 109, …(4) } to match object { count: 2, meanMinutes: 50, …(2) } (2 matching properties omitted from actual) |
| 3 | `.bkit/core/engine/commands/stats.test.ts` "renders Failed runs rate and cause table in .bkit/stats.md" | red | failure: expected '\n\nRows a workflow close wrote at th…' to contain '### Failed runs' |

## Gaps

None.

## Lint output — `.bkit/core/engine/ledgers/telemetry.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/ledgers/telemetry.test.ts

Found 0 warnings and 0 errors.
Finished in 358ms on 1 file with 5 rules using 10 threads.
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

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts (321 tests | 3 failed) 467ms
   ✓ test-run status row validation (2)
     ✓ accepts bounded CI evidence rows while preserving local exit validation 3ms
     ✓ accepts a counted CI evidence round and refuses 0 1ms
   ✓ identity — per-kind composite tuples (7)
     ✓ compliance: keyed by (repo, by.workflow, run.parentSha, rule.id) 0ms
     ✓ outcome: keyed by (repo, by.workflow, run.parentSha) — run.pr fallback when no parentSha 0ms
     ✓ counter: keyed by (repo, by.workflow, run.parentSha, counter.name) 0ms
     ✓ friction: keyed by (kind, repo, key) 0ms
     ✓ deferral: keyed by (kind, repo, key) 0ms
     ✓ failure: keyed by (kind, repo, key) 0ms
     ✓ composite tuple is DISTINCT from bare ts — same ts, different key → different identity 1ms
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
     ✓ fold orders ISO-string and missing ts deterministically, whatever the file order 1ms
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
     ✓ leaves a workflow's telemetry report unchanged 1ms
   ✓ run kind — .bkit/stats.jsonl run rows (6)
     ✓ is a valid kind keyed by kind + repo + key 0ms
     ✓ rejects a row without the join keys readers depend on 0ms
     ✓ takes only the five endings 0ms
     ✓ carries no severity or status 0ms
     ✓ a grown run log's new row folds over the first one 0ms
     ✓ leaves the telemetry report of the same workflow unchanged 1ms
   ✓ jsonl.md examples — validated against the codec (6)
     ✓ every full example row is a valid event 5ms
     ✓ every example field is a Generic Field or listed in its kind's Per-Kind Fields row 3ms
     ✓ every kind has a worked example 2ms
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
     ✓ resolves the slug from a repo's origin remote 53ms
     ✓ returns empty for a git repo with no origin remote 36ms
     ✓ returns empty for a directory that is not a git repo 9ms
   ✓ resolveGitSha — parentSha must be a real SHA before it reaches a row (7)
     ✓ resolves a rev to a hex SHA the grader's guard accepts 11ms
     ✓ never returns the rev it was given 12ms
     ✓ gives DIFFERENT SHAs for different revs — so identity cannot collapse runs 23ms
     ✓ returns empty for unresolvable "no-such-rev" 9ms
     ✓ returns empty for unresolvable "HEAD~99999" 12ms
     ✓ returns empty for unresolvable "" 10ms
     ✓ returns empty outside a git repo rather than throwing 12ms
   ✓ workflowTelemetry — ledger-health readout (no workflow) (5)
     ✓ names the unknown-version bucket instead of leaving it empty 1ms
     ✓ reports 0 malformed as a single 0 when nothing is malformed 1ms
     ✓ counts malformed lines by parsing, not by regex 1ms
     ✓ counts per-workflow ENTITIES, so an updated row is not counted twice 1ms
     ✓ omits the chain line when no workflow is given 1ms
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
     ✓ withLineage stamps a first row firstTs = ts, updates = 1 1ms
     ✓ withLineage carries forward from same-identity prior rows only 0ms
     ✓ withLineage replaces caller-supplied firstTs / updates 0ms
     ✓ withLineage passes keyless and non-aged rows through untouched 0ms
   ✓ parse — tolerant reader (8)
     ✓ parses valid NDJSON lines 0ms
     ✓ skips blank lines, does NOT count them as malformed 0ms
     ✓ counts a malformed (truncated trailing) line via malformedLineCount, does NOT throw 0ms
     ✓ counts a malformed line in the MIDDLE of the file, does NOT throw 0ms
     ✓ parses empty string → zero events, zero malformed 0ms
     ✓ NEVER throws on any input (fuzz) 1ms
     ✓ keeps ALL well-formed rows regardless of bkitVersion (no version gating) 0ms
     ✓ parse keeps an old row with subPlans 1ms
   ✓ outcome — shape and inline-jq parity (9)
     ✓ close-gate-shaped outcome validates successfully 0ms
     ✓ validate refuses plan.source brief on write 1ms
     ✓ accepts held in outcome and run endings 0ms
     ✓ validate accepts outcome.models entries and refuses an unknown role or source 1ms
     ✓ validate refuses an outcome models entry whose agent is over 128 characters or holds a control character, without echoing it 1ms
     ✓ keeps publish false on the outcome row 1ms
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
     ✓ missing paths are silently skipped 1ms
     ✓ emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP 37ms
     ✓ surfaces malformedLineCount from hot file 1ms
   ✓ workflowTelemetry — per-workflow summary signals (2)
     ✓ produces lines with rowCount, malformed, and per-version counts 3ms
     ✓ emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded 32ms
   ✓ workflowTelemetry — this-run vs med·5 baseline (7)
     ✓ shows THIS run's values against med·5 of the previous same-workflow runs 1ms
     ✓ workflowTelemetry splits the baseline on converted 3ms
     ✓ shows an ending row for a held close 1ms
     ✓ prints — for the baseline until at least 3 prior runs exist 1ms
     ✓ omits absent conditional metrics but shows ledgers.friction.added even at 0 1ms
     ✓ adds a this-run compliance line matched by run.parentSha 1ms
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
     ✓ moves a whole-second clock reading 1 ms on 2ms
     ✓ follows `after` when the clock has not passed it, never landing on a whole second 0ms
   ✓ writerProblem (16)
     ✓ admits a listed subagent and the listed orchestrator 0ms
     ✓ admits a direct chat (utility) on decision rows 2ms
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
     ✓ every kind appears in exactly one ledger 1ms
     ✓ decisions / decision: the doc row names docs/decisions.jsonl and the same writers 1ms
     ✓ deferrals / deferral: the doc row names docs/deferrals.jsonl and the same writers 1ms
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
     ✓ chat: every schema-1 field lands in its block, and the totals hold 2ms
     ✓ run: every schema-1 field lands in its block, and the totals hold 2ms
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
     ✓ accepts additive compactionRulesRereads and rejects mismatched totals while keeping older rows valid 1ms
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
     ✓ folds numeric timestamps and equal timestamp ties before filtering 1ms
   ✓ queryLedger — status default for rows with no status (3)
     ✓ a friction, deferral or failure winner with no status matches the OPEN filter 0ms
     ✓ a status-less winner whose newer row is CLOSED does not match OPEN 0ms
     ✓ defaultStatus gives OPEN for severity kinds, ACTIVE for decision and knowledge, none otherwise 0ms
   ✓ provenance compatibility through the ledger read paths (5)
     ✓ keeps a old row with no provenance row intact through validate, normalize, fold and compact 1ms
     ✓ keeps a observed model row intact through validate, normalize, fold and compact 0ms
     ✓ keeps a unavailable model row intact through validate, normalize, fold and compact 0ms
     ✓ keeps a unknown optional field row intact through validate, normalize, fold and compact 0ms
     ✓ diagnoses a row with no timestamp or no key instead of reading it as clean 0ms
   ✓ summary validation across all 11 kinds and legacy read tolerance (2)
     ✓ validate requires a single-line non-empty summary across all 11 kinds with no length cap 2ms
     ✓ older rows without summary remain readable through parse fold and queryLedger 2ms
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
   ❯ failed outcome rows (3)
     × validates failed outcome cause against FAILURE_CAUSES 11ms
     × keys failed outcome identity on time.start without changing done restatement 4ms
     × workflowTelemetry excludes failed outcome rows from close baseline and current close row 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/ledgers/telemetry.test.ts > failed outcome rows > validates failed outcome cause against FAILURE_CAUSES
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts:3675:43
    3673|       "step-error",
    3674|     ];
    3675|     expect(OUTCOME_ENDINGS.has("failed")).toBe(true);
       |                                           ^
    3676|     expect([...FAILURE_CAUSES].sort()).toEqual([...expectedCauses].sor…
    3677|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/ledgers/telemetry.test.ts > failed outcome rows > keys failed outcome identity on time.start without changing done restatement
AssertionError: expected 'outcome cbartens/bkit build aaaaaaaaa…' to be 'outcome cbartens/bkit build failed:17…' // Object.is equality

Expected: "outcome cbartens/bkit build failed:1700000000000"
Received: "outcome cbartens/bkit build aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts:3742:29
    3740|     });
    3741|
    3742|     expect(identity(failA)).toBe(`outcome ${failA.repo} build failed:1…
       |                             ^
    3743|     expect(identity(failB)).toBe(`outcome ${failB.repo} build failed:1…
    3744|     expect(identity(failNoTime)).toBe(`outcome ${failNoTime.repo} buil…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/ledgers/telemetry.test.ts > failed outcome rows > workflowTelemetry excludes failed outcome rows from close baseline and current close row
AssertionError: expected '| time.totalMinutes | 5 (5m) | 30 (30…' to contain '| 40 ('

Expected: "| 40 ("
Received: "| time.totalMinutes | 5 (5m) | 30 (30m) |"

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts:3821:22
    3819|     const timeLine = summary.lines.find((line) => line.startsWith("| t…
    3820|     expect(timeLine).toBeDefined();
    3821|     expect(timeLine).toContain("| 40 (");
       |                      ^
    3822|     expect(timeLine).toContain("| 30 (");
    3823|     expect(timeLine).not.toContain("| 5 (");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 318 passed (321)
   Start at  20:15:09
   Duration  800ms (tests 79%, import 8%, setup 7%, transform 6%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-UjXkGE/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/run-facts.test.ts

Found 0 warnings and 0 errors.
Finished in 228ms on 1 file with 5 rules using 10 threads.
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

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts (85 tests | 1 failed) 5755ms
   ✓ lineClass (1)
     ✓ splits changed files into code, tests and docs 3ms
   ✓ timeBlock / minutesOf (1)
     ✓ is start to end in minutes, to one decimal 1ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 239ms
     ✓ counts deleted lines into changed 271ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 530ms
     ✓ is null when first is not an ancestor of last, or either is missing 380ms
     ✓ is all zero for an empty range 231ms
   ✓ runStatusRows / stepsBlock / ciList (13)
     ✓ takes the workflow's rows from its start on, in time order 1ms
     ✓ leaves out engine-action rows (they carry no workflow) 3ms
     ✓ counts each step's rows and the minutes since the row before each; total = sum of byStep 3ms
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
     ✓ counts task headings, not every `- [` line: sub-step checkboxes are not tasks 10ms
     ✓ planBlock reports converted when a convert row exists 7ms
     ✓ planBlock reads groups from the plan 4ms
     ✓ reads per task its Test first tests and distinct test files; null for a task without the field 4ms
     ✓ planTasks counts tasks per group 0ms
     ✓ is undefined when the feature has no plan file 2ms
   ✓ buildBlock (6)
     ✓ reads every verify and gaps-remediate round, the last holistic and challenge, and the red-test runs 2ms
     ✓ buildBlock keys verify attempts by group 4ms
     ✓ its totals match their parts: findings total = the four severities, redTests = the build-tests-red rows 1ms
     ✓ carries the latest challenge size gate on the challenge block 1ms
     ✓ counts challenge findings from appended tasks 1ms
     ✓ counts findings once the merge ran; empty without the build's steps 2ms
   ❯ restateOutcome (5)
     ✓ appends the run's outcome again with the dispatch added to ci; it supersedes the close's 94ms
     ✓ ending is close-failed when the dispatch is unresolved 78ms
     ✓ is logged and returns false with no workflow-done row carrying parentSha, or no outcome row for it 41ms
     ✓ restateOutcome writes an updated summary and handles older summaryless outcome rows 161ms
     × restateOutcome ignores failed outcome rows sharing parentSha with a closed run 152ms
   ✓ agentContextBlock (18)
     ✓ per agent type: the largest context of any of its subagents and how many ran 17ms
     ✓ leaves out model calls outside the run, synthetic messages and malformed lines 13ms
     ✓ context block counts calls by their own time across the run's chats 8ms
     ✓ a chat fingerprint is fp: and the first 12 hex of sha256 of `<platform>:<id>` 1ms
     ✓ runChats: the run's session fingerprints, each once, in row order 0ms
     ✓ stepsBlock skips session and owner rows when timing a step 0ms
     ✓ stepsBlock times a gate step across its test-run rows 0ms
     ✓ a subagent without a meta file counts as `unknown` 6ms
     ✓ undefined, never a throw, without a session id, a transcript or a subagent in the run 26ms
     ✓ undefined, never a throw, when a folder cannot be read 6ms
     ✓ the block passes outcome-row validation 4ms
     ✓ hostChat identifies antigravity conversation from ANTIGRAVITY_CONVERSATION_ID 1ms
     ✓ agentContextBlock reads peak tokens from antigravity 2.0 transcript.jsonl 9ms
     ✓ antigravity transcripts handle partial fields, missing files and invalid brain entries 16ms
     ✓ agentContextBlock falls back to recorded session rows on cross-host close when closing host has no calls 42ms
     ✓ agentContextBlock returns undefined instead of throwing when an Antigravity conversation database has a steps table without step_type 8ms
     ✓ agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host 16ms
     ✓ agentContextBlock for a Claude Code-only run opens no Antigravity conversation database 6ms
   ✓ claudeTranscripts (1)
     ✓ reads the session id from CLAUDE_CODE_SESSION_ID 0ms
   ✓ contextSource (2)
     ✓ names the closing chat only for the host hostChat names 0ms
     ✓ drops a Claude Code chat id inherited by a Codex chat 0ms
   ✓ antigravityTranscripts (2)
     ✓ reads ANTIGRAVITY_CONVERSATION_ID and names a folder only when ANTIGRAVITY_APP_DATA_DIR is set 0ms
     ✓ agentContextBlock reads an agy CLI chat when ANTIGRAVITY_APP_DATA_DIR is unset 3ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 2597ms
   ✓ planFiles (2)
     ✓ a single plan is the plan file 2ms
     ✓ reads only the plan file, never {FID}-plan-N.md files; none without it 5ms
   ✓ hostChat — host detection (11)
     ✓ a Codex run started from a Claude Code shell is codex: the nearest host process wins and the inherited CLAUDE_CODE_SESSION_ID is ignored 1ms
     ✓ a Cursor or OpenCode run launched by bkit cursor or bkit opencode from a Claude Code shell is recorded as that host with its own chat id 0ms
     ✓ each host's chat id comes from its own variable 1ms
     ✓ one hook-confirmed variable decides the host, and two confirmed fall back to the parent-process walk 0ms
     ✓ a Codex run from a Claude Code shell is codex even when only the inherited Claude Code chat has a hook record 0ms
     ✓ a Cursor run launched by bkit cursor from a Claude Code shell is cursor when only the Claude Code hook record exists 0ms
     ✓ no hook record, no host program and no variable gives platform unknown 0ms
     ✓ a hook record confirms only the chat-id variable of the host and id it names 6ms
     ✓ readHostHooks reads no record from a state dir other users can write, or one reached through a symbolic link 5ms
     ✓ readHostHooks skips a record file that is a symbolic link and still reads the others 3ms
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 416ms
   ✓ modelsBlock (11)
     ✓ modelsBlock gives one main entry and one entry per subagent prompt with host, model, effort, agent and source read 9ms
     ✓ a chat found only by repo, issue and time is marked matched 73ms
     ✓ a chat that ran /bkit-plan for the issue before the run and was active during it is not matched to the build 48ms
     ✓ a subagent prompt whose chat cannot be read gets a separate configured entry when its agent is known, and no entry when it is not 7ms
     ✓ modelsBlock records no agent name from a Task call that is not a plain agent identifier or names no installed agent file, and logs each one dropped without its value 7ms
     ✓ Antigravity entries carry the effort and agent read, a brief naming no or several bkit agents gives a read entry with the agent empty, and an unreadable main chat leaves model and effort empty 48ms
     ✓ an empty Cursor CLI store.db does not blank the Claude Code chat's model and effort 7ms
     ✓ a Cursor subagent transcript last written before the run gets no subagent entry 10ms
     ✓ a Claude Code run's models block copies no other host's chat database 10ms
     ✓ a run naming no host copies no host's chat database at close 8ms
     ✓ a run naming no host still reports its Codex chat as matched at close 78ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > restateOutcome > restateOutcome ignores failed outcome rows sharing parentSha with a closed run
AssertionError: expected { schema: 3, ts: 1797329715634, …(12) } to match object { ending: 'done', …(2) }
(20 matching properties omitted from actual)

- Expected
+ Received

@@ -1,13 +1,8 @@
  {
    "ci": [
      {
-       "attempts": 3,
-       "reason": "gh-error",
-       "status": "unresolved",
-     },
-     {
        "attempts": 1,
        "reason": null,
        "status": "dispatched",
      },
    ],

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:808:22
    806|     expect(log).toEqual([]);
    807|     const restated = readRows(stats).at(-1)!;
    808|     expect(restated).toMatchObject({
       |                      ^
    809|       ending: "done",
    810|       run: { parentSha: SHA },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 84 passed (85)
   Start at  20:15:12
   Duration  6.53s (tests 91%, import 4%, transform 4%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-rHyyRZ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

Found 0 warnings and 0 errors.
Finished in 291ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (269 tests | 3 failed) 223488ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 334ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 912ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 225ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 505ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 242ms
     ✓ writes no limits for a workflow with no ask point 226ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 235ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 245ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 466ms
       ✓ a new run in the same chat gets its own session row 240ms
       ✓ names the host with no session field when the host sets no chat-id variable 184ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 414ms
       ✓ workflows start writes a session row with platform unknown when no host is found 415ms
       ✓ a run resumed in another host gets a second session row naming that host 670ms
     ✓ opens the next run after a finished one, and after another workflow's run 246ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 292ms
     ✓ design / plan / build / debug book in the current worktree 274ms
     ✓ refuses when the lock is live, writing no row 159ms
     ✓ --lock-held checks the lock is ours 316ms
     ✓ rejects an unknown workflow 133ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 334ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 641ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 371ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 380ms
     ✓ an OPEN decision of an earlier run never resurfaces 368ms
     ✓ an OPEN decision mid-build prints its header fields 410ms
     ✓ openDecision carries the Gate header 397ms
     ✓ openDecision carries the Source changed header 391ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 321ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 633ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 314ms
     ✓ openDecision gate is null without the header 267ms
     ✓ openDecision gate ignores a Gate line below the header 279ms
     ✓ reads Test attempt from a tests pause 264ms
   ❯ bkit workflows fail (54)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1270ms
     ✓ workflows fail before the lock keeps the waiting next label 155ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 363ms
     ✓ merged ship failure preserves label order while replacing stale next labels 172ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 300ms
     ✓ writes no row when status.jsonl does not exist 183ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 180ms
     ✓ aborts a rebase only when one is in progress 386ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 312ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 348ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 249ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 781ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 168ms
     ✓ --max-exceeded says a handover is due without any sentinel 135ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 151ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 140ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 145ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 70ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 71ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 71ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 71ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 70ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 111ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 102ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 107ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 104ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 106ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 93ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 123ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 107ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 414ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 402ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 203ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 193ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 181ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 200ms
     ✓ skips an error file in the log folder that is a directory 196ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 201ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 222ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 271ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 130ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 155ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 179ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 176ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 159ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 175ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 170ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 191ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 279ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 203ms
     ✓ bkit workflows fail treats an empty --next-step as absent 151ms
     ✓ a debug run in SOAK mode always needs a handover 184ms
     × workflows fail writes cause and step on workflow-failed and appends a failed outcome row 296ms
     × workflows fail derives every closed-list cause and validates --cause 245ms
   ✓ bkit workflows close (31)
     ✓ context peaks (6)
       ✓ records each agent type's peak from the closing Claude Code session 398ms
       ✓ counts subagents of an earlier chat the run's session rows name 384ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 427ms
       ✓ records no context block, and still closes, outside a Claude Code session 404ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 493ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 464ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 586ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 391ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 460ms
     ✓ records ending held and publish false on the workflow-done row 462ms
     ✓ defaults the close row to ending done 600ms
     ✓ refuses an unknown ending 202ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 543ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 457ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 469ms
     ✓ always writes the telemetry, whatever the runtime 413ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 294ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 394ms
     ✓ an unwritable stats path is logged and never fails the close 387ms
     ✓ appends the completeness row before the workflow-done row 493ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 460ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 463ms
     ✓ writes one completeness row per close 729ms
     ✓ leaves out the previous run's rows that share a second with this run's start 396ms
     ✓ still closes when the completeness check throws 430ms
     ✓ still closes when the completeness row write throws 400ms
     ✓ refuses without status.jsonl and writes nothing 108ms
     ✓ ship: run.pr, size of the squash commit, and coverage 472ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 899ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 618ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 478ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 596ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 889ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 871ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 531ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 585ms
     ✓ --record-step writes the close step's row before workflow-done 483ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 547ms
     ✓ --number without --outbox is a usage error 571ms
     ✓ --flush is ship only 214ms
   ❯ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 703ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 775ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 1047ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 979ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 635ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 324ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 260ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1758ms
     ✓ --flush with nothing to record commits and pushes nothing 769ms
     ✓ --flush carries the named worktree's logs into the dev commit 1825ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1918ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2014ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1831ms
     ✓ closePr titles the PR by the record it carries 1753ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13828ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3135ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3151ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1817ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1627ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1753ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1743ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1764ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2530ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12607ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1667ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1711ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2531ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1729ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1627ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2277ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2022ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2357ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1612ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1871ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1790ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2572ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2341ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 2207ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1541ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1225ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2367ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1350ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1232ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 465ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 376ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 421ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 361ms
       ✓ --ref, no push → route stop, no message 274ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 636ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1144ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1496ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1421ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1369ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1343ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1497ms
     ✓ --push on dev never carries a row whose references name another feature 1471ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1096ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2516ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 977ms
     ✓ --push commits in the named worktree, not the checkout it runs from 504ms
     ✓ rejects --push with --flush, and --flush outside ship 136ms
     × workflows handover carries the failed outcome row from a shared checkout 536ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1875ms
     ✓ preserves unlanded file deletions and ledger additions on close 2493ms
     ✓ preserves dirty work and uncertain branch evidence during close 2728ms
     ✓ preserves a local feature ref changed after its cleanup proof 2675ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1277ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1191ms
     ✓ a close that landed releases the lock 1357ms
     ✓ removes the worktree before it releases the lock 1851ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2368ms
       ✓ a second refused close for one FID reuses the open ship-close PR 12833ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 6453ms
       ✓ closePr refuses when the PR base is unknown 3121ms
     ✓ leaves a worktree no workflow created, and its branch, in place 3096ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 246ms
     ✓ exits 12 when there is no versioned draft 276ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 264ms
     ✓ stamps the anchor from the runtime-resolved base commit 385ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 359ms
     ✓ promote copies the plan only 232ms
     ✓ rejects a workflow other than design or plan 232ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 399ms
     ✓ names the branch, not the remote-tracking ref, in each URL 403ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 532ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 317ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 173ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 218ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1334ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 969ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1035ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 317ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 283ms
     ✓ a second run's record does not let this FID's close commit 294ms
     ✓ record is present after workflows close and before the push 547ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1081ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1061ms
       ✓ a run closed by workflow-failed keeps no parked copy 1241ms
       ✓ a run closed by workflow-done keeps no parked copy 1272ms
       ✓ a FAILED run gets no row 1504ms
       ✓ a DONE run gets no row 1189ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1052ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 171ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 140ms
     ✓ a run with no issue holds the prompt alone 130ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 371ms
     ✓ --plan is appended when the file exists and skipped when it does not 265ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 289ms
     ✓ a missing prompt file exits 13 115ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 148ms
     ✓ a grill file that was never appended is appended once, after a blank line 117ms
     ✓ a workflow with no grill file writes exactly the sections 100ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 413ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 348ms
     ✓ puts each --line after the summary, in flag order 335ms
     ✓ refuses --final-return without --summary-file 78ms
     ✓ --summary prints the file and keeps a copy in --outbox 333ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 332ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 84ms
     ✓ a missing summary file exits 13 before anything is written 82ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 109ms
     ✓ a folder outside the outbox sessions folder is kept 113ms
     ✓ without --session-dir prints no sessionRemoved 99ms
   ✓ bkit workflows summary (15)
     ✓ passes publish into the summary input 29ms
     ✓ lists ship-failure rows from a run started before their removal 10ms
     ✓ counts an assumed item in an engine file once 24ms
     ✓ summary is FAIL when a plan task is not done 12ms
     ✓ summary is CONCERNS when a deferral was written 11ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 10ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 11ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 15ms
     ✓ summary recommends /bkit-debug on FAIL 18ms
     ✓ summary reports the last attempt 10ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 11ms
     ✓ a design summary carries the organised design's open questions 10ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 10ms
     ✓ ship rolls up choice rows written after a resumed ship run started 11ms
     ✓ refuses a status file with no run of the workflow, and a missing one 3ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 167ms
     ✓ a resumed start with another session keeps the run's first link 235ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 176ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows fail > workflows fail writes cause and step on workflow-failed and appends a failed outcome row
AssertionError: expected { type: 'workflow-failed', …(2) } to match object { type: 'workflow-failed', …(7) }
(1 matching property omitted from actual)

- Expected
+ Received

  {
-   "cause": "step-error",
-   "lastStep": "build-plan-tests",
-   "parentSha": "7e7b7655d0f86d95dccff3f42538f0f4ec6251ab",
-   "stepNumber": "3",
-   "stepTitle": "Verify",
-   "subStep": "build-verify",
    "type": "workflow-failed",
    "workflow": "build",
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:2042:40
    2041|       type: "workflow-failed",
    2042|       workflow: "build",
    2043|       parentSha: head,
       |               ^
    2044|       cause: "step-error",
    2045|       stepNumber: "3",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows fail > workflows fail derives every closed-list cause and validates --cause
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ runValid .bkit/core/engine/commands/workflow/workflows.test.ts:2100:40
    2100|     };
    2101|
    2102|     const maxAttempts = await runValid(() => {}, ["--max-exceeded"]);
       |                                ^
    2103|     expect(maxAttempts.r.json.row).toMatchObject({ cause: "max-attempt…
    2104|     expect(maxAttempts.outcome).toMatchObject({ ending: "failed", caus…
 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:2104:25

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows handover > workflows handover carries the failed outcome row from a shared checkout
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:4466:30
    4464|     expect(debugFailed.code).toBe(0);
    4465|     const pushed = await run(pushCase.cwd, wf("handover", "debug", `--…
    4466|     expect(pushed.code).toBe(0);
       |                              ^
    4467|     expect(pushed.json).toMatchObject({ pushed: true, ref: "dev" });
    4468|     const pushedStats = git(pushCase.remote, "show", "dev:.bkit/stats.…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 266 passed (269)
   Start at  20:15:21
   Duration  224.22s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-GW9gFO/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/analysis.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/analysis.test.ts

Found 0 warnings and 0 errors.
Finished in 110ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/analysis.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/analysis.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build

 ❯ .bkit/core/engine/commands/analysis.test.ts (41 tests | 1 failed) 23ms
   ✓ newFailuresThisRun — per-run delta over cumulative totals (5)
     ✓ a flat cumulative total is NOT a new failure each run 1ms
     ✓ a rising total marks exactly the run that raised it 0ms
     ✓ deltas are per-repo — another repo's ledger must not leak in 0ms
     ✓ a falling total is not an error run — triage folding duplicates away 0ms
     ✓ uses the newest prior row, not file order 0ms
   ✓ computeRegression — #183 size↔outcome (WS4-T3) (9)
     ✓ computes error rate per size bucket 0ms
     ✓ dispatch-size threshold is the first bucket with errorRate > 50% 0ms
     ✓ defaults dispatch-size threshold to 1000 when no bucket exceeds 50% 0ms
     ✓ counts an outcome row as trusted when a shell-bus counter row shares its repo, workflow and parentSha 0ms
     ✓ counts an outcome row with no counter row as untrusted 0ms
     ✓ counts an outcome row as untrusted when its matching counter row is model-self-report 0ms
     ✓ does not trust an outcome row because of a shell-bus counter from another parentSha, workflow or repo 0ms
     ✓ counts an outcome row without a parentSha as untrusted 0ms
     ✓ handles empty input 0ms
   ✓ computeComplianceRates — per-rule compliance (WS4-T3, WS-2→WS-4 edge) (3)
     ✓ computes pass rate per rule from kind:compliance rows 0ms
     ✓ returns empty array for no compliance rows 0ms
     ✓ handles all-fail rule 0ms
   ✓ computeVersionCompliance (1)
     ✓ computes per-bkit.version compliance trend 4ms
   ✓ computeDeferralDiscipline (6)
     ✓ rates unjustified deferrals per (subagent, model) 0ms
     ✓ splits one subagent across the models that ran it 0ms
     ✓ attributes orchestrator-written rows to the workflow 1ms
     ✓ buckets a missing reason as unspecified, not as a justification 0ms
     ✓ ranks the worst offender first 0ms
     ✓ returns nothing when no deferrals exist 0ms
   ✓ computeElapsedStats (3)
     ✓ computes mean/p50/min/max over time.totalMinutes 0ms
     ✓ leaves out rows whose time is null (start unknown) 0ms
     ✓ handles empty input 0ms
   ✓ computeChallengeGate (1)
     ✓ counts build runs by challenge size, leaving out runs with no gate 1ms
   ✓ computeRunFigures — hosts (1)
     ✓ computeRunFigures lists one host row per run from outcome.models and none when no row has models 0ms
   ✓ computeCounts (2)
     ✓ counts by kind, by.workflow, repo 0ms
     ✓ counts a direct chat's rows of a kind apart from workflow rows 0ms
   ✓ runAnalysis — full report (WS4-T3) (9)
     ✓ produces a report from JSONL files on disk 1ms
     ✓ matches counter rows to outcome rows by parentSha on rows written without schema 1ms
     ✓ reports a direct chat's outcome, counter and compliance rows apart from workflow rows 1ms
     ✓ handles missing files gracefully 0ms
     ✓ folds deferral rows from a ledger path into the discipline rate 0ms
     ✓ aggregates post-compaction rules re-read counts and rate and handles zero-compaction runs 1ms
     ✓ ignores unmeasured legacy compaction rows and keeps outcome and context compaction pairs coherent 1ms
     ✓ resolves outcome compaction pairs from one scope and ignores non-integer compaction values 0ms
     ✓ counts harvested chat rows with empty, object-map, and null usage.byRun 0ms
   ❯ computeRunFigures — failed-run aggregation (1)
     × computes failed-run rate and cause breakdown separately from completed-run elapsed stats 4ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/analysis.test.ts > computeRunFigures — failed-run aggregation > computes failed-run rate and cause breakdown separately from completed-run elapsed stats
AssertionError: expected { count: 5, totalMinutes: 109, …(4) } to match object { count: 2, meanMinutes: 50, …(2) }
(2 matching properties omitted from actual)

- Expected
+ Received

  {
-   "count": 2,
+   "count": 5,
    "maxMinutes": 60,
-   "meanMinutes": 50,
-   "minMinutes": 40,
+   "meanMinutes": 21.8,
+   "minMinutes": 2,
  }

 ❯ .bkit/core/engine/commands/analysis.test.ts:1244:42
    1242|
    1243|     // Completed-run elapsed stats exclude failed runs (only 40 and 60…
    1244|     expect(report.runs.workflow.elapsed).toMatchObject({
       |                                          ^
    1245|       count: 2,
    1246|       meanMinutes: 50,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 40 passed (41)
   Start at  20:19:26
   Duration  147ms (transform 40%, tests 30%, setup 19%, import 9%, worker 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-KQEOgZ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/stats.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/stats.test.ts

Found 0 warnings and 0 errors.
Finished in 81ms on 1 file with 5 rules using 10 threads.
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

 ❯ .bkit/core/engine/commands/stats.test.ts (15 tests | 1 failed) 19ms
   ❯ bkit stats (15)
     ✓ reports close-time rows and leaves chat / run rows out 2ms
     ✓ counts a held outcome row in its kind total 1ms
     ✓ prints each table unpadded under a prettier-ignore marker 1ms
     ✓ counts build challenges by size, small ones having skipped challenge-1 1ms
     ✓ shows each agent type's context peak against the 160000-token cap 1ms
     ✓ renderStatsMarkdown shows host, model and effort per run 5ms
     ✓ says there is no context data when no outcome row records any 1ms
     ✓ renders post-compaction rules re-reads counts and rate when compactions are recorded 1ms
     ✓ reports a direct chat's outcome rows in their own section, never in the workflow figures 1ms
     ✓ says a direct chat wrote no run rows when none exist 1ms
     ✓ says there are no rows yet when the ledger is missing 0ms
     ✓ never reads harvest/ 1ms
     ✓ writes .bkit/stats.md, and the same ledgers give the same file 1ms
     ✓ opens with a rules box that marks the file generated 0ms
     × renders Failed runs rate and cause table in .bkit/stats.md 3ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/stats.test.ts > bkit stats > renders Failed runs rate and cause table in .bkit/stats.md
AssertionError: expected '\n\nRows a workflow close wrote at th…' to contain '### Failed runs'

- Expected
+ Received

- ### Failed runs
+
+
+ Rows a workflow close wrote at the end of a design, plan, build, debug or ship run.
+
+ ### Run durations
+
+ <!-- prettier-ignore -->
+ | Runs | Mean (min) | Median (min) | Min (min) | Max (min) |
+ | --- | --- | --- | --- | --- |
+ | 3 | 10.7 | 4.0 | 3 | 25 |
+
+ ### Change size vs failures
+
+ A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.
+
+ <!-- prettier-ignore -->
+ | Lines added | Runs | Errors | Error rate |
+ | --- | --- | --- | --- |
+ | XS (0–49) | 3 | 0 | 0.0% |
+
+ Attempt counters: 0 counted by the shell (trusted), 3 reported by the model (untrusted).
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

 ❯ .bkit/core/engine/commands/stats.test.ts:383:22
    381|     const [, workflow, chats] = md.split(/^## (?:Workflow runs|Direct …
    382|
    383|     expect(workflow).toContain("### Failed runs");
       |                      ^
    384|     expect(workflow).toContain("75.0%");
    385|     expect(workflow).toContain("| Cause | Failed runs |");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 14 passed (15)
   Start at  20:19:27
   Duration  244ms (import 46%, transform 34%, tests 10%, setup 8%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-gLr7nb/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
