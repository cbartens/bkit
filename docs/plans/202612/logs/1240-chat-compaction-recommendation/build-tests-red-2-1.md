Enforced: true
Red: 18
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1240-chat-compaction-recommendation-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/ledgers/telemetry.test.ts` "validate accepts outcome context with opencode host and compaction advice counts, keeps legacy rows valid, and rejects unknown host" | red | failure: host="cursor": expected true to be false // Object.is equality |
| 4 | `.bkit/core/engine/ledgers/telemetry.test.ts` "validate rejects negative or non-integer compaction advice counts on outcome context" | red | failure: windowCrossedAdvised=-1: expected true to be false // Object.is equality |
| 4 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "contextSource populates opencodeSessionId only for opencode hostChat and sets overrideSet only when override env is non-empty" | red | failure: expected { sessionId: undefined, …(1) } to deeply equal { sessionId: undefined, …(2) } |
| 4 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "agentContextBlock reads opencode session peaks using input plus cacheRead only and counts advised, unadvised, and unreadable per chat fingerprint" | red | failure: expected undefined to deeply equal { host: 'opencode', …(4) } |
| 4 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "agentContextBlock evaluates per-fingerprint peaks across multiple antigravity chats and dual-counts a recovered unreadable chat" | red | failure: expected { host: 'antigravity', …(1) } to deeply equal { host: 'antigravity', …(4) } |
| 4 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "agentContextBlock emits context with sizeUnreadable on unreadable or tokenless recommend-once chats while preserving cross-host fallback" | red | failure: expected { host: 'antigravity', …(1) } to deeply equal { host: 'antigravity', …(4) } |
| 4 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "agentContextBlock emits recommend-once counts when AGY_CLI_AUTO_COMPACT_OVERRIDE is unset and omits them when set" | red | failure: expected { host: 'antigravity', …(1) } to deeply equal { host: 'antigravity', …(4) } |
| 4 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr" | red | failure: expected { host: 'antigravity', …(1) } to deeply equal { host: 'antigravity', …(4) } |
| 4 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row" | red | failure: expected [] to have a length of 1 but got +0 |
| 5 | `.bkit/core/engine/commands/analysis.test.ts` "computeCompactionAdvice sums advised, unadvised, and unreadable counts across outcome rows and surfaces runFigureLines" | red | failure: computeCompactionAdvice is not a function |
| 5 | `.bkit/core/engine/commands/analysis.test.ts` "computeCompactionAdvice flags midStepDecisionNeeded only when more than 1 in 5 crossing chats went unadvised over the last 20 runs" | red | failure: computeCompactionAdvice is not a function |
| 5 | `.bkit/core/engine/commands/analysis.test.ts` "computeCompactionAdvice ignores runs older than the last 20 recommend-once runs for the mid-step flag" | red | failure: computeCompactionAdvice is not a function |
| 5 | `.bkit/core/engine/commands/analysis.test.ts` "computeAgentContext skips unreadable-only empty byAgent runs when counting recorded agent context runs" | red | failure: expected 2 to be 1 // Object.is equality |
| 5 | `.bkit/core/engine/commands/stats.test.ts` "renderStatsMarkdown prints advised, unadvised, and unreadable compaction counts together and omits section when runs is zero" | red | failure: expected '# bkit stats\n\nheader\n\n## Rows\n\n…' to contain '### Compaction recommendations' |
| 5 | `.bkit/core/engine/commands/stats.test.ts` "renderStatsMarkdown prints the mid-step decision flag when more than 1 in 5 crossing chats went unadvised" | red | failure: expected '# bkit stats\n\nheader\n\n## Rows\n\n…' to contain '### Compaction recommendations' |
| 6 | `.bkit/core/engine/audits/templates/compaction-parity.test.ts` "core and mirror providers.md Context compaction tables match and parse cleanly" | red | failure: .bkit/core/.bkit/providers.md missing section: expected '' not to be '' // Object.is equality |
| 6 | `.bkit/core/engine/audits/templates/compaction-parity.test.ts` "every host surface row in providers.md agrees with compactionStateFor" | red | failure: .bkit/core/.bkit/providers.md table missing or unparseable: expected null not to be null |
| 6 | `.bkit/core/engine/audits/templates/compaction-parity.test.ts` "every COMPACTION_HOST_TABLE key is documented in providers.md Context compaction" | red | failure: .bkit/core/.bkit/providers.md table missing or unparseable: expected null not to be null |

## Gaps

None.

## Lint output — `.bkit/core/engine/ledgers/telemetry.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/ledgers/telemetry.test.ts

Found 0 warnings and 0 errors.
Finished in 256ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/ledgers/telemetry.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/ledgers/telemetry.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts (320 tests | 2 failed) 445ms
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
     ✓ leaves a workflow's telemetry report unchanged 1ms
   ✓ run kind — .bkit/stats.jsonl run rows (6)
     ✓ is a valid kind keyed by kind + repo + key 0ms
     ✓ rejects a row without the join keys readers depend on 0ms
     ✓ takes only the five endings 0ms
     ✓ carries no severity or status 0ms
     ✓ a grown run log's new row folds over the first one 0ms
     ✓ leaves the telemetry report of the same workflow unchanged 0ms
   ✓ jsonl.md examples — validated against the codec (6)
     ✓ every full example row is a valid event 4ms
     ✓ every example field is a Generic Field or listed in its kind's Per-Kind Fields row 3ms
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
     ✓ resolves the slug from a repo's origin remote 45ms
     ✓ returns empty for a git repo with no origin remote 36ms
     ✓ returns empty for a directory that is not a git repo 10ms
   ✓ resolveGitSha — parentSha must be a real SHA before it reaches a row (7)
     ✓ resolves a rev to a hex SHA the grader's guard accepts 12ms
     ✓ never returns the rev it was given 12ms
     ✓ gives DIFFERENT SHAs for different revs — so identity cannot collapse runs 24ms
     ✓ returns empty for unresolvable "no-such-rev" 10ms
     ✓ returns empty for unresolvable "HEAD~99999" 13ms
     ✓ returns empty for unresolvable "" 14ms
     ✓ returns empty outside a git repo rather than throwing 12ms
   ✓ workflowTelemetry — ledger-health readout (no workflow) (5)
     ✓ names the unknown-version bucket instead of leaving it empty 1ms
     ✓ reports 0 malformed as a single 0 when nothing is malformed 1ms
     ✓ counts malformed lines by parsing, not by regex 1ms
     ✓ counts per-workflow ENTITIES, so an updated row is not counted twice 1ms
     ✓ omits the chain line when no workflow is given 2ms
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
     ✓ validate refuses plan.source brief on write 0ms
     ✓ accepts held in outcome and run endings 0ms
     ✓ validate accepts outcome.models entries and refuses an unknown role or source 1ms
     ✓ validate refuses an outcome models entry whose agent is over 128 characters or holds a control character, without echoing it 1ms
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
     ✓ emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP 39ms
     ✓ surfaces malformedLineCount from hot file 1ms
   ✓ workflowTelemetry — per-workflow summary signals (2)
     ✓ produces lines with rowCount, malformed, and per-version counts 1ms
     ✓ emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded 30ms
   ✓ workflowTelemetry — this-run vs med·5 baseline (7)
     ✓ shows THIS run's values against med·5 of the previous same-workflow runs 2ms
     ✓ workflowTelemetry splits the baseline on converted 2ms
     ✓ shows an ending row for a held close 1ms
     ✓ prints — for the baseline until at least 3 prior runs exist 1ms
     ✓ omits absent conditional metrics but shows ledgers.friction.added even at 0 2ms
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
     ✓ decisions / decision: the doc row names docs/decisions.jsonl and the same writers 1ms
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
     ✓ chat: every schema-1 field lands in its block, and the totals hold 2ms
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
     ✓ a friction, deferral or failure winner with no status matches the OPEN filter 1ms
     ✓ a status-less winner whose newer row is CLOSED does not match OPEN 0ms
     ✓ defaultStatus gives OPEN for severity kinds, ACTIVE for decision and knowledge, none otherwise 1ms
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
     ✓ queryLedger matches composite identity when a stats row carries an empty string key 1ms
   ✓ validate — compactionRulesRereads requires compactions (2)
     ✓ rejects compactionRulesRereads when compactions is omitted 0ms
     ✓ rejects compactionRulesRereads when compactions is omitted on outcome and chat rows 0ms
   ✓ validate — chat usage.byRun object maps and sub-blocks (1)
     ✓ rejects malformed compaction fields inside chat usage.byRun object maps and sub-blocks 0ms
   ✓ decision rows: decided provenance (3)
     ✓ decided.by follows the writer kind 0ms
     ✓ a hand-written decided.by is refused 0ms
     ✓ optional decided provenance validates its new fields without requiring a legacy backfill 0ms
   ❯ validate — outcome context host and compaction advice counts (2)
     × validate accepts outcome context with opencode host and compaction advice counts, keeps legacy rows valid, and rejects unknown host 10ms
     × validate rejects negative or non-integer compaction advice counts on outcome context 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/ledgers/telemetry.test.ts > validate — outcome context host and compaction advice counts > validate accepts outcome context with opencode host and compaction advice counts, keeps legacy rows valid, and rejects unknown host
AssertionError: host="cursor": expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts:3719:54
    3717|         }),
    3718|       );
    3719|       expect(res.ok, `host=${JSON.stringify(host)}`).toBe(false);
       |                                                      ^
    3720|     }
    3721|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/ledgers/telemetry.test.ts > validate — outcome context host and compaction advice counts > validate rejects negative or non-integer compaction advice counts on outcome context
AssertionError: windowCrossedAdvised=-1: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts:3740:53
    3738|           }),
    3739|         );
    3740|         expect(res.ok, `${field}=${String(value)}`).toBe(false);
       |                                                     ^
    3741|       }
    3742|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 318 passed (320)
   Start at  23:03:40
   Duration  777ms (tests 75%, transform 11%, import 7%, setup 6%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-95LbcF/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/run-facts.test.ts

Found 0 warnings and 0 errors.
Finished in 230ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/run-facts.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts (91 tests | 5 failed) 5242ms
   ✓ lineClass (1)
     ✓ splits changed files into code, tests and docs 3ms
   ✓ timeBlock / minutesOf (1)
     ✓ is start to end in minutes, to one decimal 1ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 192ms
     ✓ counts deleted lines into changed 242ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 382ms
     ✓ is null when first is not an ancestor of last, or either is missing 334ms
     ✓ is all zero for an empty range 118ms
   ✓ runStatusRows / stepsBlock / ciList (14)
     ✓ takes the workflow's rows from its start on, in time order 0ms
     ✓ leaves out engine-action rows (they carry no workflow) 2ms
     ✓ counts each step's rows and the minutes since the row before each; total = sum of byStep 1ms
     ✓ leaves a run's step minutes unchanged when journal rows land between step rows 0ms
     ✓ leaves a run's step minutes unchanged when a run-commits row lands between step rows 0ms
     ✓ starts a step clock at the previous step row, not at an invocation row 0ms
     ✓ starts a step clock at the previous step row, not at a ci-handoff row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-rejected row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-candidate row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-succeeded row 0ms
     ✓ is empty when the run has only its start row 0ms
     ✓ lists every close step's CI dispatch, in order, with outcome as status 1ms
     ✓ stepsBlock skips auto-decision rows in step minutes 0ms
     ✓ stepsBlock skips compaction-advice moment rows 0ms
   ✓ planBlock (6)
     ✓ counts task headings, not every `- [` line: sub-step checkboxes are not tasks 6ms
     ✓ planBlock reports converted when a convert row exists 2ms
     ✓ planBlock reads groups from the plan 3ms
     ✓ reads per task its Test first tests and distinct test files; null for a task without the field 3ms
     ✓ planTasks counts tasks per group 0ms
     ✓ is undefined when the feature has no plan file 1ms
   ✓ buildBlock (6)
     ✓ reads every verify and gaps-remediate round, the last holistic and challenge, and the red-test runs 2ms
     ✓ buildBlock keys verify attempts by group 0ms
     ✓ its totals match their parts: findings total = the four severities, redTests = the build-tests-red rows 1ms
     ✓ carries the latest challenge size gate on the challenge block 2ms
     ✓ counts challenge findings from appended tasks 3ms
     ✓ counts findings once the merge ran; empty without the build's steps 2ms
   ✓ restateOutcome (4)
     ✓ appends the run's outcome again with the dispatch added to ci; it supersedes the close's 77ms
     ✓ ending is close-failed when the dispatch is unresolved 55ms
     ✓ is logged and returns false with no workflow-done row carrying parentSha, or no outcome row for it 31ms
     ✓ restateOutcome writes an updated summary and handles older summaryless outcome rows 82ms
   ❯ agentContextBlock (22)
     ✓ per agent type: the largest context of any of its subagents and how many ran 6ms
     ✓ leaves out model calls outside the run, synthetic messages and malformed lines 4ms
     ✓ context block counts calls by their own time across the run's chats 6ms
     ✓ a chat fingerprint is fp: and the first 12 hex of sha256 of `<platform>:<id>` 1ms
     ✓ runChats: the run's session fingerprints, each once, in row order 0ms
     ✓ stepsBlock skips session and owner rows when timing a step 0ms
     ✓ stepsBlock times a gate step across its test-run rows 0ms
     ✓ a subagent without a meta file counts as `unknown` 4ms
     ✓ undefined, never a throw, without a session id, a transcript or a subagent in the run 6ms
     ✓ undefined, never a throw, when a folder cannot be read 6ms
     ✓ the block passes outcome-row validation 3ms
     ✓ hostChat identifies antigravity conversation from ANTIGRAVITY_CONVERSATION_ID 0ms
     ✓ agentContextBlock reads peak tokens from antigravity 2.0 transcript.jsonl 9ms
     ✓ antigravity transcripts handle partial fields, missing files and invalid brain entries 6ms
     ✓ agentContextBlock falls back to recorded session rows on cross-host close when closing host has no calls 15ms
     ✓ agentContextBlock returns undefined instead of throwing when an Antigravity conversation database has a steps table without step_type 5ms
     ✓ agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host 20ms
     ✓ agentContextBlock for a Claude Code-only run opens no Antigravity conversation database 10ms
     × agentContextBlock reads opencode session peaks using input plus cacheRead only and counts advised, unadvised, and unreadable per chat fingerprint 19ms
     × agentContextBlock evaluates per-fingerprint peaks across multiple antigravity chats and dual-counts a recovered unreadable chat 7ms
     × agentContextBlock emits context with sizeUnreadable on unreadable or tokenless recommend-once chats while preserving cross-host fallback 6ms
     × agentContextBlock emits recommend-once counts when AGY_CLI_AUTO_COMPACT_OVERRIDE is unset and omits them when set 4ms
   ✓ claudeTranscripts (1)
     ✓ reads the session id from CLAUDE_CODE_SESSION_ID 1ms
   ❯ contextSource (3)
     ✓ names the closing chat only for the host hostChat names 0ms
     ✓ drops a Claude Code chat id inherited by a Codex chat 0ms
     × contextSource populates opencodeSessionId only for opencode hostChat and sets overrideSet only when override env is non-empty 1ms
   ✓ antigravityTranscripts (2)
     ✓ reads ANTIGRAVITY_CONVERSATION_ID and names a folder only when ANTIGRAVITY_APP_DATA_DIR is set 0ms
     ✓ agentContextBlock reads an agy CLI chat when ANTIGRAVITY_APP_DATA_DIR is unset 3ms
   ✓ vitest.setup.ts host session isolation (2)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 2283ms
     ✓ vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars 640ms
   ✓ planFiles (2)
     ✓ a single plan is the plan file 2ms
     ✓ reads only the plan file, never {FID}-plan-N.md files; none without it 5ms
   ✓ hostChat — host detection (11)
     ✓ a Codex run started from a Claude Code shell is codex: the nearest host process wins and the inherited CLAUDE_CODE_SESSION_ID is ignored 0ms
     ✓ a Cursor or OpenCode run launched by bkit cursor or bkit opencode from a Claude Code shell is recorded as that host with its own chat id 0ms
     ✓ each host's chat id comes from its own variable 0ms
     ✓ one hook-confirmed variable decides the host, and two confirmed fall back to the parent-process walk 0ms
     ✓ a Codex run from a Claude Code shell is codex even when only the inherited Claude Code chat has a hook record 0ms
     ✓ a Cursor run launched by bkit cursor from a Claude Code shell is cursor when only the Claude Code hook record exists 0ms
     ✓ no hook record, no host program and no variable gives platform unknown 0ms
     ✓ a hook record confirms only the chat-id variable of the host and id it names 6ms
     ✓ readHostHooks reads no record from a state dir other users can write, or one reached through a symbolic link 5ms
     ✓ readHostHooks skips a record file that is a symbolic link and still reads the others 3ms
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 355ms
   ✓ modelsBlock (11)
     ✓ modelsBlock gives one main entry and one entry per subagent prompt with host, model, effort, agent and source read 11ms
     ✓ a chat found only by repo, issue and time is marked matched 54ms
     ✓ a chat that ran /bkit-plan for the issue before the run and was active during it is not matched to the build 39ms
     ✓ a subagent prompt whose chat cannot be read gets a separate configured entry when its agent is known, and no entry when it is not 9ms
     ✓ modelsBlock records no agent name from a Task call that is not a plain agent identifier or names no installed agent file, and logs each one dropped without its value 7ms
     ✓ Antigravity entries carry the effort and agent read, a brief naming no or several bkit agents gives a read entry with the agent empty, and an unreadable main chat leaves model and effort empty 51ms
     ✓ an empty Cursor CLI store.db does not blank the Claude Code chat's model and effort 6ms
     ✓ a Cursor subagent transcript last written before the run gets no subagent entry 7ms
     ✓ a Claude Code run's models block copies no other host's chat database 6ms
     ✓ a run naming no host copies no host's chat database at close 5ms
     ✓ a run naming no host still reports its Codex chat as matched at close 53ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock reads opencode session peaks using input plus cacheRead only and counts advised, unadvised, and unreadable per chat fingerprint
AssertionError: expected undefined to deeply equal { host: 'opencode', …(4) }

- Expected:
{
  "byAgent": {
    "orchestrator": {
      "peak": 320000,
      "runs": 2,
    },
  },
  "host": "opencode",
  "sizeUnreadable": 1,
  "windowCrossedAdvised": 1,
  "windowCrossedUnadvised": 1,
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:1506:19
    1504|     );
    1505|
    1506|     expect(block).toEqual({
       |                   ^
    1507|       host: "opencode",
    1508|       byAgent: { orchestrator: { peak: 320_000, runs: 2 } },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock evaluates per-fingerprint peaks across multiple antigravity chats and dual-counts a recovered unreadable chat
AssertionError: expected { host: 'antigravity', …(1) } to deeply equal { host: 'antigravity', …(4) }

- Expected
+ Received

@@ -4,9 +4,6 @@
        "peak": 350000,
        "runs": 2,
      },
    },
    "host": "antigravity",
-   "sizeUnreadable": 1,
-   "windowCrossedAdvised": 1,
-   "windowCrossedUnadvised": 1,
  }

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:1557:19
    1555|     );
    1556|
    1557|     expect(block).toEqual({
       |                   ^
    1558|       host: "antigravity",
    1559|       byAgent: { orchestrator: { peak: 350_000, runs: 2 } },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock emits context with sizeUnreadable on unreadable or tokenless recommend-once chats while preserving cross-host fallback
AssertionError: expected { host: 'antigravity', …(1) } to deeply equal { host: 'antigravity', …(4) }

- Expected
+ Received

  {
-   "byAgent": {},
+   "byAgent": {
+     "orchestrator": {
+       "peak": 0,
+       "runs": 1,
+     },
+   },
    "host": "antigravity",
-   "sizeUnreadable": 1,
-   "windowCrossedAdvised": 0,
-   "windowCrossedUnadvised": 0,
  }

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:1587:7
    1585|         { rows: [], window: 300_000, overrideSet: false },
    1586|       ),
    1587|     ).toEqual({
       |       ^
    1588|       host: "antigravity",
    1589|       byAgent: {},

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock emits recommend-once counts when AGY_CLI_AUTO_COMPACT_OVERRIDE is unset and omits them when set
AssertionError: expected { host: 'antigravity', …(1) } to deeply equal { host: 'antigravity', …(4) }

- Expected
+ Received

@@ -4,9 +4,6 @@
        "peak": 350000,
        "runs": 1,
      },
    },
    "host": "antigravity",
-   "sizeUnreadable": 0,
-   "windowCrossedAdvised": 0,
-   "windowCrossedUnadvised": 1,
  }

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:1659:7
    1657|         { rows: [], window: 300_000, overrideSet: false },
    1658|       ),
    1659|     ).toEqual({
       |       ^
    1660|       host: "antigravity",
    1661|       byAgent: { orchestrator: { peak: 350_000, runs: 1 } },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > contextSource > contextSource populates opencodeSessionId only for opencode hostChat and sets overrideSet only when override env is non-empty
AssertionError: expected { sessionId: undefined, …(1) } to deeply equal { sessionId: undefined, …(2) }

- Expected
+ Received

  {
    "conversationId": undefined,
-   "opencodeSessionId": "ses_1",
    "sessionId": undefined,
  }

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:1727:7
    1725|     expect(
    1726|       contextSource({ OPENCODE_SESSION_ID: "ses_1" }, { platform: "ope…
    1727|     ).toEqual({
       |       ^
    1728|       sessionId: undefined,
    1729|       conversationId: undefined,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  1 failed (1)
      Tests  5 failed | 86 passed (91)
   Start at  23:03:48
   Duration  5.92s (tests 91%, transform 4%, import 4%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-jaHWPl/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

Found 0 warnings and 0 errors.
Finished in 244ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (268 tests | 2 failed) 248423ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 272ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 968ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 204ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 415ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 203ms
     ✓ writes no limits for a workflow with no ask point 217ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 213ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 217ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 468ms
       ✓ a new run in the same chat gets its own session row 248ms
       ✓ names the host with no session field when the host sets no chat-id variable 202ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 422ms
       ✓ workflows start writes a session row with platform unknown when no host is found 401ms
       ✓ a run resumed in another host gets a second session row naming that host 634ms
     ✓ opens the next run after a finished one, and after another workflow's run 210ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 270ms
     ✓ design / plan / build / debug book in the current worktree 258ms
     ✓ refuses when the lock is live, writing no row 147ms
     ✓ --lock-held checks the lock is ours 275ms
     ✓ rejects an unknown workflow 115ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 229ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 383ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 207ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 220ms
     ✓ an OPEN decision of an earlier run never resurfaces 239ms
     ✓ an OPEN decision mid-build prints its header fields 207ms
     ✓ openDecision carries the Gate header 207ms
     ✓ openDecision carries the Source changed header 244ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 314ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 632ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 281ms
     ✓ openDecision gate is null without the header 251ms
     ✓ openDecision gate ignores a Gate line below the header 231ms
     ✓ reads Test attempt from a tests pause 233ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1105ms
     ✓ workflows fail before the lock keeps the waiting next label 137ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 408ms
     ✓ merged ship failure preserves label order while replacing stale next labels 186ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 358ms
     ✓ writes no row when status.jsonl does not exist 224ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 235ms
     ✓ aborts a rebase only when one is in progress 524ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 442ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 450ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 290ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1043ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 279ms
     ✓ --max-exceeded says a handover is due without any sentinel 223ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 264ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 272ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 279ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 136ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 115ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 116ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 114ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 108ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 157ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 156ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 137ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 135ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 164ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 146ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 208ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 180ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 682ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 682ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 377ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 350ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 328ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 331ms
     ✓ skips an error file in the log folder that is a directory 325ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 313ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 317ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 333ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 157ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 194ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 186ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 181ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 161ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 208ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 154ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 196ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 306ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 195ms
     ✓ bkit workflows fail treats an empty --next-step as absent 190ms
     ✓ a debug run in SOAK mode always needs a handover 218ms
   ❯ bkit workflows close (33)
     ❯ context peaks (8)
       ✓ records each agent type's peak from the closing Claude Code session 552ms
       ✓ counts subagents of an earlier chat the run's session rows name 525ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 618ms
       ✓ records no context block, and still closes, outside a Claude Code session 629ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 536ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 511ms
       × closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 515ms
       × closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 499ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 804ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 566ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 543ms
     ✓ records ending held and publish false on the workflow-done row 499ms
     ✓ defaults the close row to ending done 472ms
     ✓ refuses an unknown ending 182ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 483ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 471ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 476ms
     ✓ always writes the telemetry, whatever the runtime 441ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 359ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 460ms
     ✓ an unwritable stats path is logged and never fails the close 441ms
     ✓ appends the completeness row before the workflow-done row 494ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 491ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 501ms
     ✓ writes one completeness row per close 758ms
     ✓ leaves out the previous run's rows that share a second with this run's start 435ms
     ✓ still closes when the completeness check throws 509ms
     ✓ still closes when the completeness row write throws 485ms
     ✓ refuses without status.jsonl and writes nothing 114ms
     ✓ ship: run.pr, size of the squash commit, and coverage 520ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 802ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 511ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 448ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 601ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 618ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 716ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 674ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 635ms
     ✓ --record-step writes the close step's row before workflow-done 676ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 631ms
     ✓ --number without --outbox is a usage error 701ms
     ✓ --flush is ship only 223ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 844ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 615ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 680ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 626ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 454ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 246ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 176ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1387ms
     ✓ --flush with nothing to record commits and pushes nothing 736ms
     ✓ --flush carries the named worktree's logs into the dev commit 1466ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1962ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2246ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2389ms
     ✓ closePr titles the PR by the record it carries 2202ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14157ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 4304ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 4571ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2921ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2673ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2606ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2384ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1920ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2654ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13183ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1831ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1817ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2211ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1565ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1566ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1682ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1951ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1788ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1765ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1950ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1806ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 3035ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3148ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3065ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2159ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2000ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2739ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1901ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1783ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 529ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 388ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 503ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 509ms
       ✓ --ref, no push → route stop, no message 354ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 647ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1373ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1671ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1325ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1630ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1370ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1771ms
     ✓ --push on dev never carries a row whose references name another feature 1982ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1933ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 3466ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1617ms
     ✓ --push commits in the named worktree, not the checkout it runs from 777ms
     ✓ rejects --push with --flush, and --flush outside ship 160ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2150ms
     ✓ preserves unlanded file deletions and ledger additions on close 4413ms
     ✓ preserves dirty work and uncertain branch evidence during close 4425ms
     ✓ preserves a local feature ref changed after its cleanup proof 4798ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2962ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2343ms
     ✓ a close that landed releases the lock 2924ms
     ✓ removes the worktree before it releases the lock 2906ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 3384ms
       ✓ a second refused close for one FID reuses the open ship-close PR 14004ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 4448ms
       ✓ closePr refuses when the PR base is unknown 2214ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1599ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 127ms
     ✓ exits 12 when there is no versioned draft 139ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 138ms
     ✓ stamps the anchor from the runtime-resolved base commit 174ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 196ms
     ✓ promote copies the plan only 133ms
     ✓ rejects a workflow other than design or plan 117ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 240ms
     ✓ names the branch, not the remote-tracking ref, in each URL 198ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 460ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 210ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 167ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 176ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 455ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 213ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 577ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 251ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 234ms
     ✓ a second run's record does not let this FID's close commit 292ms
     ✓ record is present after workflows close and before the push 559ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1451ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1432ms
       ✓ a run closed by workflow-failed keeps no parked copy 1428ms
       ✓ a run closed by workflow-done keeps no parked copy 1202ms
       ✓ a FAILED run gets no row 1125ms
       ✓ a DONE run gets no row 1123ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1158ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 128ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 125ms
     ✓ a run with no issue holds the prompt alone 116ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 277ms
     ✓ --plan is appended when the file exists and skipped when it does not 184ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 300ms
     ✓ a missing prompt file exits 13 143ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 186ms
     ✓ a grill file that was never appended is appended once, after a blank line 148ms
     ✓ a workflow with no grill file writes exactly the sections 133ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 437ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 384ms
     ✓ puts each --line after the summary, in flag order 408ms
     ✓ refuses --final-return without --summary-file 109ms
     ✓ --summary prints the file and keeps a copy in --outbox 424ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 406ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 99ms
     ✓ a missing summary file exits 13 before anything is written 103ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 122ms
     ✓ a folder outside the outbox sessions folder is kept 110ms
     ✓ without --session-dir prints no sessionRemoved 108ms
   ✓ bkit workflows summary (15)
     ✓ passes publish into the summary input 36ms
     ✓ lists ship-failure rows from a run started before their removal 12ms
     ✓ counts an assumed item in an engine file once 29ms
     ✓ summary is FAIL when a plan task is not done 17ms
     ✓ summary is CONCERNS when a deferral was written 13ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 13ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 12ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 13ms
     ✓ summary recommends /bkit-debug on FAIL 22ms
     ✓ summary reports the last attempt 11ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 11ms
     ✓ a design summary carries the organised design's open questions 11ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 11ms
     ✓ ship rolls up choice rows written after a resumed ship run started 12ms
     ✓ refuses a status file with no run of the workflow, and a missing one 3ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 181ms
     ✓ a resumed start with another session keeps the run's first link 287ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 213ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > context peaks > closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr
AssertionError: expected { host: 'antigravity', …(1) } to deeply equal { host: 'antigravity', …(4) }

- Expected
+ Received

@@ -4,9 +4,6 @@
        "peak": 350000,
        "runs": 1,
      },
    },
    "host": "antigravity",
-   "sizeUnreadable": 0,
-   "windowCrossedAdvised": 1,
-   "windowCrossedUnadvised": 0,
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:2291:32
    2289|       expect(outcome?.context).toEqual({
    2290|         host: "antigravity",
    2291|         byAgent: { orchestrator: { peak: 350_000, runs: 1 } },
       |                                ^
    2292|         windowCrossedAdvised: 1,
    2293|         windowCrossedUnadvised: 0,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > context peaks > closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row
AssertionError: expected [] to have a length of 1 but got +0

- Expected
+ Received

- 1
+ 0

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:2390:32
    2388|       expect(undeliveredLines).toHaveLength(1);
    2389|       expect(undeliveredLines[0]).toContain(fpUnclosed);
    2390|       expect(undeliveredLines[0]).not.toContain(fpDelivered);
       |                                ^
    2391|     });
    2392|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 266 passed (268)
   Start at  23:03:56
   Duration  249.02s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-UfXXDZ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/analysis.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/analysis.test.ts

Found 0 warnings and 0 errors.
Finished in 137ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/analysis.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/analysis.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation

 ❯ .bkit/core/engine/commands/analysis.test.ts (44 tests | 4 failed) 59ms
   ✓ newFailuresThisRun — per-run delta over cumulative totals (5)
     ✓ a flat cumulative total is NOT a new failure each run 3ms
     ✓ a rising total marks exactly the run that raised it 1ms
     ✓ deltas are per-repo — another repo's ledger must not leak in 1ms
     ✓ a falling total is not an error run — triage folding duplicates away 1ms
     ✓ uses the newest prior row, not file order 1ms
   ✓ computeRegression — #183 size↔outcome (WS4-T3) (9)
     ✓ computes error rate per size bucket 1ms
     ✓ dispatch-size threshold is the first bucket with errorRate > 50% 0ms
     ✓ defaults dispatch-size threshold to 1000 when no bucket exceeds 50% 0ms
     ✓ counts an outcome row as trusted when a shell-bus counter row shares its repo, workflow and parentSha 1ms
     ✓ counts an outcome row with no counter row as untrusted 0ms
     ✓ counts an outcome row as untrusted when its matching counter row is model-self-report 0ms
     ✓ does not trust an outcome row because of a shell-bus counter from another parentSha, workflow or repo 0ms
     ✓ counts an outcome row without a parentSha as untrusted 0ms
     ✓ handles empty input 0ms
   ✓ computeComplianceRates — per-rule compliance (WS4-T3, WS-2→WS-4 edge) (3)
     ✓ computes pass rate per rule from kind:compliance rows 1ms
     ✓ returns empty array for no compliance rows 1ms
     ✓ handles all-fail rule 0ms
   ✓ computeVersionCompliance (1)
     ✓ computes per-bkit.version compliance trend 9ms
   ✓ computeDeferralDiscipline (6)
     ✓ rates unjustified deferrals per (subagent, model) 1ms
     ✓ splits one subagent across the models that ran it 1ms
     ✓ attributes orchestrator-written rows to the workflow 1ms
     ✓ buckets a missing reason as unspecified, not as a justification 1ms
     ✓ ranks the worst offender first 1ms
     ✓ returns nothing when no deferrals exist 0ms
   ✓ computeElapsedStats (3)
     ✓ computes mean/p50/min/max over time.totalMinutes 1ms
     ✓ leaves out rows whose time is null (start unknown) 0ms
     ✓ handles empty input 1ms
   ✓ computeChallengeGate (1)
     ✓ counts build runs by challenge size, leaving out runs with no gate 1ms
   ✓ computeRunFigures — hosts (1)
     ✓ computeRunFigures lists one host row per run from outcome.models and none when no row has models 1ms
   ✓ computeCounts (2)
     ✓ counts by kind, by.workflow, repo 1ms
     ✓ counts a direct chat's rows of a kind apart from workflow rows 1ms
   ✓ runAnalysis — full report (WS4-T3) (9)
     ✓ produces a report from JSONL files on disk 2ms
     ✓ matches counter rows to outcome rows by parentSha on rows written without schema 2ms
     ✓ reports a direct chat's outcome, counter and compliance rows apart from workflow rows 3ms
     ✓ handles missing files gracefully 1ms
     ✓ folds deferral rows from a ledger path into the discipline rate 1ms
     ✓ aggregates post-compaction rules re-read counts and rate and handles zero-compaction runs 1ms
     ✓ ignores unmeasured legacy compaction rows and keeps outcome and context compaction pairs coherent 3ms
     ✓ resolves outcome compaction pairs from one scope and ignores non-integer compaction values 2ms
     ✓ counts harvested chat rows with empty, object-map, and null usage.byRun 2ms
   ❯ computeCompactionAdvice and computeAgentContext empty-byAgent guard (4)
     × computeCompactionAdvice sums advised, unadvised, and unreadable counts across outcome rows and surfaces runFigureLines 5ms
     × computeCompactionAdvice flags midStepDecisionNeeded only when more than 1 in 5 crossing chats went unadvised over the last 20 runs 1ms
     × computeCompactionAdvice ignores runs older than the last 20 recommend-once runs for the mid-step flag 1ms
     × computeAgentContext skips unreadable-only empty byAgent runs when counting recorded agent context runs 3ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/analysis.test.ts > computeCompactionAdvice and computeAgentContext empty-byAgent guard > computeCompactionAdvice sums advised, unadvised, and unreadable counts across outcome rows and surfaces runFigureLines
TypeError: computeCompactionAdvice is not a function
 ❯ .bkit/core/engine/commands/analysis.test.ts:1214:23
    1212|       ];
    1213|
    1214|       const summary = computeCompactionAdvice(rows);
       |                       ^
    1215|       expect(summary).toMatchObject({
    1216|         runs: 2,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/commands/analysis.test.ts > computeCompactionAdvice and computeAgentContext empty-byAgent guard > computeCompactionAdvice flags midStepDecisionNeeded only when more than 1 in 5 crossing chats went unadvised over the last 20 runs
TypeError: computeCompactionAdvice is not a function
 ❯ .bkit/core/engine/commands/analysis.test.ts:1244:27
    1242|
    1243|   it("computeCompactionAdvice flags midStepDecisionNeeded only when mo…
    1244|     const exactBoundary = computeCompactionAdvice([
       |                           ^
    1245|       compactionOutcome(1_700_000_010_000, {
    1246|         host: "antigravity",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/commands/analysis.test.ts > computeCompactionAdvice and computeAgentContext empty-byAgent guard > computeCompactionAdvice ignores runs older than the last 20 recommend-once runs for the mid-step flag
TypeError: computeCompactionAdvice is not a function
 ❯ .bkit/core/engine/commands/analysis.test.ts:1303:21
    1301|     }
    1302|
    1303|     const summary = computeCompactionAdvice(rows);
       |                     ^
    1304|     expect(summary).toMatchObject({
    1305|       runs: 25,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/commands/analysis.test.ts > computeCompactionAdvice and computeAgentContext empty-byAgent guard > computeAgentContext skips unreadable-only empty byAgent runs when counting recorded agent context runs
AssertionError: expected 2 to be 1 // Object.is equality

- Expected
+ Received

- 1
+ 2

 ❯ .bkit/core/engine/commands/analysis.test.ts:1333:29
    1331|     const report = computeAgentContext(rows);
    1332|     expect(report.outcomes).toBe(2);
    1333|     expect(report.recorded).toBe(1);
       |                             ^
    1334|     expect(report.byAgent).toEqual([
    1335|       { agent: "orchestrator", subagents: 1, runs: 1, peak: 120_000, o…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 40 passed (44)
   Start at  23:08:36
   Duration  333ms (transform 38%, tests 34%, setup 17%, import 8%, worker 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-hkValR/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/stats.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/stats.test.ts

Found 0 warnings and 0 errors.
Finished in 172ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/stats.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/stats.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation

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

 ❯ .bkit/core/engine/commands/stats.test.ts (16 tests | 2 failed) 51ms
   ❯ bkit stats (16)
     ✓ reports close-time rows and leaves chat / run rows out 5ms
     ✓ counts a held outcome row in its kind total 2ms
     ✓ prints each table unpadded under a prettier-ignore marker 2ms
     ✓ counts build challenges by size, small ones having skipped challenge-1 2ms
     ✓ shows each agent type's context peak against the 160000-token cap 2ms
     ✓ renderStatsMarkdown shows host, model and effort per run 12ms
     ✓ says there is no context data when no outcome row records any 2ms
     ✓ renders post-compaction rules re-reads counts and rate when compactions are recorded 2ms
     ✓ reports a direct chat's outcome rows in their own section, never in the workflow figures 2ms
     ✓ says a direct chat wrote no run rows when none exist 1ms
     ✓ says there are no rows yet when the ledger is missing 1ms
     ✓ never reads harvest/ 1ms
     ✓ writes .bkit/stats.md, and the same ledgers give the same file 2ms
     ✓ opens with a rules box that marks the file generated 1ms
     × renderStatsMarkdown prints advised, unadvised, and unreadable compaction counts together and omits section when runs is zero 9ms
     × renderStatsMarkdown prints the mid-step decision flag when more than 1 in 5 crossing chats went unadvised 4ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/stats.test.ts > bkit stats > renderStatsMarkdown prints advised, unadvised, and unreadable compaction counts together and omits section when runs is zero
AssertionError: expected '# bkit stats\n\nheader\n\n## Rows\n\n…' to contain '### Compaction recommendations'

- Expected
+ Received

- ### Compaction recommendations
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
+ Cap: 160000 tokens per agent. 2 of 2 runs recorded context.
+
+ <!-- prettier-ignore -->
+ | Agent type | Subagents | Runs | Peak (tokens) | Runs over cap |
+ | --- | --- | --- | --- | --- |
+ | orchestrator | 1 | 1 | 350000 | 1 |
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

 ❯ .bkit/core/engine/commands/stats.test.ts:366:22
    364|     );
    365|     const mdAdvice = renderStatsMarkdown(runAnalysis([adviceFile]), "b…
    366|     expect(mdAdvice).toContain("### Compaction recommendations");
       |                      ^
    367|     expect(mdAdvice).toContain("| Runs | Advised | Unadvised | Unreada…
    368|     expect(mdAdvice).toContain("| 2 | 3 | 0 | 3 |");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/stats.test.ts > bkit stats > renderStatsMarkdown prints the mid-step decision flag when more than 1 in 5 crossing chats went unadvised
AssertionError: expected '# bkit stats\n\nheader\n\n## Rows\n\n…' to contain '### Compaction recommendations'

- Expected
+ Received

- ### Compaction recommendations
+ # bkit stats
+
+ header
+
+ ## Rows
+
+ <!-- prettier-ignore -->
+ | Kind | Workflow rows | Direct-chat rows |
+ | --- | --- | --- |
+ | outcome | 1 | 0 |
+
+ <!-- prettier-ignore -->
+ | Workflow | Rows |
+ | --- | --- |
+ | build | 1 |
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
+ | XS (0–49) | 1 | 0 | 0.0% |
+
+ Attempt counters: 0 counted by the shell (trusted), 1 reported by the model (untrusted).
+
+ ### Agent context peaks
+
+ Cap: 160000 tokens per agent. 1 of 1 runs recorded context.
+
+ <!-- prettier-ignore -->
+ | Agent type | Subagents | Runs | Peak (tokens) | Runs over cap |
+ | --- | --- | --- | --- | --- |
+ | orchestrator | 3 | 1 | 360000 | 1 |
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

 ❯ .bkit/core/engine/commands/stats.test.ts:387:16
    385|     );
    386|     const md = renderStatsMarkdown(runAnalysis([flagFile]), "bkit stat…
    387|     expect(md).toContain("### Compaction recommendations");
       |                ^
    388|     expect(md).toContain("| 1 | 1 | 2 | 0 |");
    389|     expect(md).toMatch(/mid-step/i);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 14 passed (16)
   Start at  23:08:38
   Duration  584ms (import 48%, transform 32%, tests 12%, setup 7%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-bVR3uw/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/templates/compaction-parity.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/templates/compaction-parity.test.ts

Found 0 warnings and 0 errors.
Finished in 163ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/templates/compaction-parity.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/templates/compaction-parity.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation

 ❯ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests | 3 failed) 11ms
   ❯ providers.md Context compaction parity (3)
     × core and mirror providers.md Context compaction tables match and parse cleanly 7ms
     × every host surface row in providers.md agrees with compactionStateFor 1ms
     × every COMPACTION_HOST_TABLE key is documented in providers.md Context compaction 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/templates/compaction-parity.test.ts > providers.md Context compaction parity > core and mirror providers.md Context compaction tables match and parse cleanly
AssertionError: .bkit/core/.bkit/providers.md missing section: expected '' not to be '' // Object.is equality
 ❯ .bkit/core/engine/audits/templates/compaction-parity.test.ts:96:79
     94|     const mirror = parsePerSurfaceTable(MIRROR_PROVIDERS_MD);
     95|
     96|     expect(core.section, ".bkit/core/.bkit/providers.md missing sectio…
       |                                                                               ^
     97|     expect(mirror.section, ".bkit/providers.md missing section").not.t…
     98|     expect(core.parsed, ".bkit/core/.bkit/providers.md table failed to…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/audits/templates/compaction-parity.test.ts > providers.md Context compaction parity > every host surface row in providers.md agrees with compactionStateFor
AssertionError: .bkit/core/.bkit/providers.md table missing or unparseable: expected null not to be null
 ❯ .bkit/core/engine/audits/templates/compaction-parity.test.ts:109:86
    107|   it("every host surface row in providers.md agrees with compactionSta…
    108|     const { parsed } = parsePerSurfaceTable(CORE_PROVIDERS_MD);
    109|     expect(parsed, ".bkit/core/.bkit/providers.md table missing or unp…
       |                                                                                      ^
    110|     const rows = parsed!.rows;
    111|     expect(rows.length).toBeGreaterThan(0);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/audits/templates/compaction-parity.test.ts > providers.md Context compaction parity > every COMPACTION_HOST_TABLE key is documented in providers.md Context compaction
AssertionError: .bkit/core/.bkit/providers.md table missing or unparseable: expected null not to be null
 ❯ .bkit/core/engine/audits/templates/compaction-parity.test.ts:130:86
    128|   it("every COMPACTION_HOST_TABLE key is documented in providers.md Co…
    129|     const { parsed } = parsePerSurfaceTable(CORE_PROVIDERS_MD);
    130|     expect(parsed, ".bkit/core/.bkit/providers.md table missing or unp…
       |                                                                                      ^
    131|
    132|     const documentedKeys = new Set(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed (3)
   Start at  23:08:40
   Duration  269ms (import 32%, setup 28%, transform 26%, tests 10%, worker 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-zMkDVy/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
