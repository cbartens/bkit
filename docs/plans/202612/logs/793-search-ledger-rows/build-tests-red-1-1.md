Enforced: true
Red: 20
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/793-search-ledger-rows-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/ledgers/telemetry.test.ts` "ranks current rows by how many search words they hold, newest first on a tie" | red | failure: expected [ 'two-old', 'none', 'three', …(2) ] to deeply equal [ 'three', 'two-new', 'two-old' ] |
| 1 | `.bkit/core/engine/ledgers/telemetry.test.ts` "needs two of several search words, or the sole word" | red | failure: expected [ 'one-of-three', 'two-of-three' ] to deeply equal [ 'two-of-three' ] |
| 1 | `.bkit/core/engine/ledgers/telemetry.test.ts` "finds a key by the words of an older version and returns only its current row" | red | failure: expected [ { schema: 3, ts: 2000, …(6) }, …(1) ] to have a length of 1 but got 2 |
| 1 | `.bkit/core/engine/ledgers/telemetry.test.ts` "judges status on the current row of a matched key" | red | failure: expected [ 'unmatched', 'revived' ] to deeply equal [ 'revived' ] |
| 2 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "query --terms returns the strongest 40 rows with a notice naming the total" | red | failure: [bkit-ledgers] unknown flag --terms : expected 2 to be +0 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "query --terms searches the knowledge, decisions, deferrals and failures ledgers" | red | failure: [bkit-ledgers] unknown flag --terms : expected 2 to be +0 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "query --terms pages on and refuses a cursor cut with other words" | red | failure: [bkit-ledgers] unknown flag --terms : expected 2 to be +0 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "query --terms without a word says it needs one" | red | failure: expected '[bkit-ledgers] unknown flag --terms\n' to match /\bword\b/i |
| 3 | `.bkit/core/engine/commands/workflow/context.test.ts` "writes every matching key once as its current row, words in an older version included" | red | failure: expected '{"schema":3,"ts":2044,"kind":"deferra…' to be '{"schema":3,"ts":2044,"kind":"deferra…' // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/context.test.ts` "ledger-scan --status=ACTIVE leaves out a key whose current row is replaced" | red | failure: expected 2 to be +0 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/context.test.ts` "ledger-scan --plan lists the open deferrals that name the plan's issue or a file its tasks change" | red | failure: expected 2 to be +0 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/context.test.ts` "ledger-scan --plan leaves out closed rows and rows naming only a file a task reads" | red | failure: expected 2 to be +0 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/context.test.ts` "ledger-scan --plan cuts its list with a notice and keeps the issue's rows first" | red | failure: expected 2 to be +0 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/context.test.ts` "ledger-scan --plan keeps its whole list when the word matches exceed the 50 KB cut" | red | failure: expected 2 to be +0 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/context.test.ts` "ledger-scan --plan writes a row that also matches by words once, whole" | red | failure: expected 2 to be +0 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/context.test.ts` "ledger-scan --plan refuses a missing plan file or a missing --fid and writes nothing" | red | failure: expected '[bkit-context] unknown flag --plan\n' not to contain 'unknown flag' |
| 3 | `.bkit/core/engine/commands/workflow/context.test.ts` "ledger-scan reports a malformed matching line and does not write it, and still writes a row with a bad timestamp" | red | failure: expected [ '["clamp artifact"]', …(3) ] to deeply equal [ …(2) ] |
| 3 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "the shipped pending-items line writes each deferral of the feature once, as its current row" | red | failure: expected [ …(3) ] to deeply equal [ …(2) ] |
| 4 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "decision context reaches design and plan readers on every dispatch" | red | failure: plan searches the decisions ledger: expected '' to contain '--status=ACTIVE' |
| 4 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "the shipped plan Step 4 searches write the four related files with only matching rows" | red | failure: Step 4 writes related-knowledge.md: expected false to be true // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/ledgers/telemetry.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/ledgers/telemetry.test.ts

```

## Runner output — `.bkit/core/engine/ledgers/telemetry.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/ledgers/telemetry.test.ts


 RUN  v5.1.2 /home/user/bkit

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts (333 tests | 4 failed) 307ms
   ✓ test-run status row validation (2)
     ✓ accepts bounded CI evidence rows while preserving local exit validation 3ms
     ✓ accepts a counted CI evidence round and refuses 0 1ms
   ✓ identity — per-kind composite tuples (7)
     ✓ compliance: keyed by (repo, by.workflow, run.parentSha, rule.id) 1ms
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
     ✓ accepts severity CRITICAL 2ms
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
     ✓ a later same-key row wins the fold; the earlier one stays as history 1ms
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
     ✓ every full example row is a valid event 6ms
     ✓ every example field is a Generic Field or listed in its kind's Per-Kind Fields row 3ms
     ✓ every kind has a worked example 2ms
     ✓ no example puts an agent name in by.step 1ms
     ✓ by.model appears exactly where by.subagent does — never on an orchestrator row 2ms
     ✓ the triaged kinds' examples carry severity and references 3ms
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
     ✓ resolves the slug from a repo's origin remote 18ms
     ✓ returns empty for a git repo with no origin remote 11ms
     ✓ returns empty for a directory that is not a git repo 3ms
   ✓ resolveGitSha — parentSha must be a real SHA before it reaches a row (7)
     ✓ resolves a rev to a hex SHA the grader's guard accepts 5ms
     ✓ never returns the rev it was given 4ms
     ✓ gives DIFFERENT SHAs for different revs — so identity cannot collapse runs 8ms
     ✓ returns empty for unresolvable "no-such-rev" 3ms
     ✓ returns empty for unresolvable "HEAD~99999" 3ms
     ✓ returns empty for unresolvable "" 4ms
     ✓ returns empty outside a git repo rather than throwing 4ms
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
     ✓ validate accepts firstTs <= ts and a positive-integer updates on every aged kind 1ms
     ✓ validate rejects a firstTs later than ts, or not a number 0ms
     ✓ validate rejects updates that is zero, negative or fractional 0ms
     ✓ validate rejects firstTs / updates on kinds outside AGED_KINDS 0ms
     ✓ lineage counts rows and takes the earliest ts 0ms
     ✓ lineage continues a stamped row's count and keeps its firstTs 0ms
     ✓ lineage counts same-ts rows once, keeping the larger stamped count 0ms
     ✓ lineage leaves firstTs out when no row carries a numeric ts 0ms
     ✓ placeLineage puts firstTs + updates right after ts, replacing stale values 1ms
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
     ✓ NEVER throws on any input (fuzz) 2ms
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
     ✓ emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP 38ms
     ✓ surfaces malformedLineCount from hot file 1ms
   ✓ workflowTelemetry — per-workflow summary signals (2)
     ✓ produces lines with rowCount, malformed, and per-version counts 1ms
     ✓ emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded 31ms
   ✓ workflowTelemetry — this-run vs med·5 baseline (7)
     ✓ shows THIS run's values against med·5 of the previous same-workflow runs 2ms
     ✓ workflowTelemetry splits the baseline on converted 2ms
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
     ✓ compliance: rule / result / evidence / parentSha move into run and rule; phase is dropped 1ms
     ✓ counter: counterName / Value / Source and parentSha move into counter and run 0ms
     ✓ outcome: run fields move into their blocks; the fields with no place are dropped 0ms
     ✓ chat: every schema-1 field lands in its block, and the totals hold 3ms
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
     ✓ lines.total.added = code + tests + docs 2ms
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
   ❯ queryLedger — word search over current rows (4)
     × ranks current rows by how many search words they hold, newest first on a tie 11ms
     × needs two of several search words, or the sole word 2ms
     × finds a key by the words of an older version and returns only its current row 3ms
     × judges status on the current row of a matched key 1ms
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
     ✓ older rows without summary remain readable through parse fold and queryLedger 3ms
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
     ✓ optional decided provenance validates its new fields without requiring a legacy backfill 1ms
   ✓ outcome rows: build.planReviewed (1)
     ✓ validate accepts boolean build.planReviewed, rejects non-boolean values, and accepts legacy rows omitting planReviewed 0ms
   ✓ failed outcome rows (5)
     ✓ validates failed outcome cause against FAILURE_CAUSES 1ms
     ✓ keys failed outcome identity on time.start without changing done restatement 0ms
     ✓ workflowTelemetry excludes failed outcome rows from close baseline and current close row 0ms
     ✓ enforces time.split, activeSpans and steps.split totals against totalMinutes and accepts idle null 1ms
     ✓ validate rejects outcome testsLock.slots equal to 0 0ms
   ✓ validate — outcome context host and compaction advice counts (2)
     ✓ validate accepts outcome context with opencode host and compaction advice counts, keeps legacy rows valid, and rejects unknown host 1ms
     ✓ validate rejects negative or non-integer compaction advice counts on outcome context 0ms
   ✓ outcome.unsticks (3)
     ✓ validates outcome.unsticks totals and rejects mismatched episode or commit row counts 1ms
     ✓ workflowTelemetry includes manager unstick count when outcome carries unsticks 2ms
     ✓ validates outcome.build.testProof counters and rejects unknown replaySkippedByReason keys 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/ledgers/telemetry.test.ts > queryLedger — word search over current rows > ranks current rows by how many search words they hold, newest first on a tie
AssertionError: expected [ 'two-old', 'none', 'three', …(2) ] to deeply equal [ 'three', 'two-new', 'two-old' ]

- Expected
+ Received

  [
+   "two-old",
+   "none",
    "three",
    "two-new",
-   "two-old",
+   "one",
  ]

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts:3292:58
    3290|     ].join("\n");
    3291|
    3292|     expect(keysOf(raw, { terms: "zebra walrus otter" })).toEqual(["thr…
       |                                                          ^
    3293|   });
    3294|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/ledgers/telemetry.test.ts > queryLedger — word search over current rows > needs two of several search words, or the sole word
AssertionError: expected [ 'one-of-three', 'two-of-three' ] to deeply equal [ 'two-of-three' ]

- Expected
+ Received

  [
+   "one-of-three",
    "two-of-three",
  ]

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts:3301:58
    3299|     ].join("\n");
    3300|
    3301|     expect(keysOf(raw, { terms: "zebra walrus otter" })).toEqual(["two…
       |                                                          ^
    3302|     expect(keysOf(raw, { terms: "ZEBRA" })).toEqual(["two-of-three", "…
    3303|     // A repeated word is one word, so it still matches on its own.

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/ledgers/telemetry.test.ts > queryLedger — word search over current rows > finds a key by the words of an older version and returns only its current row
AssertionError: expected [ { schema: 3, ts: 2000, …(6) }, …(1) ] to have a length of 1 but got 2

- Expected
+ Received

- 1
+ 2

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts:3315:24
    3313|
    3314|     const found = queryLedger(raw, { terms: "zebra walrus" });
    3315|     expect(found.rows).toHaveLength(1);
       |                        ^
    3316|     expect(found.rows[0]).toMatchObject({ key: "renamed", ts: 3000, su…
    3317|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/ledgers/telemetry.test.ts > queryLedger — word search over current rows > judges status on the current row of a matched key
AssertionError: expected [ 'unmatched', 'revived' ] to deeply equal [ 'revived' ]

- Expected
+ Received

  [
+   "unmatched",
    "revived",
  ]

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts:3328:70
    3326|     ].join("\n");
    3327|
    3328|     expect(keysOf(raw, { terms: "zebra walrus", status: "ACTIVE" })).t…
       |                                                                      ^
    3329|     expect(keysOf(raw, { terms: "zebra walrus", status: "SUPERSEDED" }…
    3330|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 329 passed (333)
   Start at  03:37:05
   Duration  565ms (tests 75%, import 10%, transform 8%, setup 6%, worker 1%)

JUNIT report written to /tmp/bkit-test-report-Gnz6Hx/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/ledgers.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/ledgers.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/ledgers.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/ledgers.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts (173 tests | 4 failed) 8664ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 93ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 75ms
     ✓ brand-new untracked ledger is staged and committed 69ms
     ✓ unmatched plan-logs glob does not abort the sweep of other ledgers 64ms
     ✓ path containing a space is staged and committed 69ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 59ms
     ✓ staging failure: exit 4 and no commit is created, no false success 55ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 73ms
     ✓ a --fid that climbs out of the log folder is refused and commits nothing 42ms
     ✓ a --month that is not six digits is refused and commits nothing 41ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 74ms
     ✓ empty pathspec list: exit 6, and an unrelated staged file is not swept into a commit 56ms
     ✓ empty pathspec list under commit-allow-empty also exits 6, no commit created 48ms
     ✓ --mode=stage stages the sweep but creates no commit 62ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 186ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 87ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 78ms
     ✓ scope=pr refuses to commit on main (exit 12) with nothing committed 46ms
     ✓ scope=pr refuses to commit on dev (exit 12) with nothing committed 45ms
     ✓ scope=pr refuses to commit on a detached HEAD (exit 12) with nothing committed 45ms
     ✓ usage error ["--scope=wide","--mode=commit","--message=m"] exits 2 17ms
     ✓ usage error ["--scope=core","--mode=push","--message=m"] exits 2 15ms
     ✓ usage error ["--scope=core","--mode=commit"] exits 2 14ms
     ✓ root that is not a directory or not a repo exits 3 4ms
     ✓ --root defaults to the working directory 53ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 86ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 77ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 74ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 108ms
     ✓ commits a deleted literal file and a filename beginning with two dots 126ms
     ✓ commits a new dangling symlink as one file 114ms
     ✓ refuses removed directories and staged directory replacements without changing the index 64ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 84ms
     ✓ refuses --path with --mode=stage or --stage-tracked-updates 27ms
     ✓ a path outside the checkout exits 6 with nothing committed 39ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 69ms
   ✓ commitOwnSet (1)
     ✓ refuses a gitignored path in the set instead of letting git fail opaquely 33ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 115ms
     ✓ --path records its commit on the run's record, like every other commit mode 151ms
     ✓ a recorded ledger commits only the rows the run appended 158ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 189ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 156ms
     ✓ commitBookkeeping refuses when a recorded path changed 88ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 106ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 106ms
     ✓ under --mode=commit counts the squashed paths as something to commit 104ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 66ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ does nothing when only untracked files are present 46ms
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 67ms
     ✓ a dirty tree with no bookkeeping at all is nothing to commit, not exit 6 52ms
   ✓ bkit ledgers union (union-ledgers) (6)
     ✓ merges rows append-only without duplicating existing ones 38ms
     ✓ an unmatched glob in src does not abort; exits 0 with nothing unioned 30ms
     ✓ never carries .bkit/issues.jsonl (a pre-merge SHIPPED row must not reach dev) 34ms
     ✓ carries untracked ledgers too 31ms
     ✓ keeps rows on separate lines when the destination has no final newline 36ms
     ✓ src that is not a git repo exits 3 4ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 69ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 89ms
     ✓ a source file in the range: exit 7, path listed 64ms
     ✓ only-bookkeeping refuses a wildcard or climbing --fid instead of passing a source change 45ms
     ✓ only-bookkeeping refuses --month=* from the command line 42ms
     ✓ another FID's plan file in the range: exit 7 64ms
     ✓ from not an ancestor of to: exit 7 58ms
     ✓ unknown commit exits 3; a missing flag exits 2 43ms
   ✓ bookPathspecs (2)
     ✓ grows core -> full -> pr 1ms
     ✓ appends the repo's extra bookkeeping paths as :(glob) pathspecs under pr only 1ms
   ✓ bookPathspecs — frozen bookkeeping allow-list (1)
     ✓ scope=pr reaches every frozen entry, the FID log dir, and the docs/*.jsonl ledger glob 1ms
   ✓ bkit ledgers append (25)
     ✓ append mints ts and fills the top section: schema, repo and bkit.version 31ms
     ✓ append keeps a row's own repo 23ms
     ✓ append refuses a supplied ts 18ms
     ✓ append refuses a supplied schema or bkit 26ms
     ✓ append refuses a flat top-level field the top section moved into by 21ms
     ✓ append writes nothing when one row is invalid 22ms
     ✓ append refuses a row whose kind is not the ledger's 19ms
     ✓ append --ledger=stats takes compliance, counter and outcome rows 23ms
     ✓ append --ledger=stats refuses another kind, a non-closing writer, and a total that does not match its parts 32ms
     ✓ append bumps a round-second mint 28ms
     ✓ append refuses an empty rows file 14ms
     ✓ append refuses an unknown or issues ledger 15ms
     ✓ append refuses a writer not listed for the kind 62ms
     ✓ append starts a new line when the ledger lacks its final newline 24ms
     ✓ append creates the ledger and its directory 24ms
     ✓ append stamps a keyed row's first write firstTs = ts, updates = 1 24ms
     ✓ append carries firstTs forward and counts updates, across calls and within one batch 32ms
     ✓ append replaces a supplied firstTs / updates with the computed values 24ms
     ✓ append continues the count from a compacted winner 22ms
     ✓ append leaves rows outside the five keyed-ledger kinds without firstTs / updates 22ms
     ✓ append writes status OPEN on a friction row given none 22ms
     ✓ append writes status OPEN on a deferral row given none 24ms
     ✓ append writes status OPEN on a failure row given none 23ms
     ✓ append keeps a given status next to a defaulted one 28ms
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 885ms
   ✓ bkit ledgers compact (5)
     ✓ compacts every keyed ledger by default and reports per-ledger counts 23ms
     ✓ --ledger narrows the run to one ledger 6ms
     ✓ --dry-run counts without writing 5ms
     ✓ a second run changes nothing 11ms
     ✓ refuses an unknown --ledger with a usage error 1ms
   ✓ bkit ledgers findings (7)
     ✓ prints the totals and the ledger rows from a report 10ms
     ✓ prints zero totals and no ledger rows for a report with no findings 1ms
     ✓ lands a finding on an open row another workflow wrote, keeping that row's fields 1ms
     ✓ keeps the other row's severity when the audit rates the finding lower 1ms
     ✓ replaces its own earlier note on another workflow's row, never stacking a second one 1ms
     ✓ refuses a Key that names no row of the failures ledger, naming the finding's ID 1ms
     ✓ refuses a Key that names a closed row 1ms
   ✓ bkit ledgers check (12)
     ✓ passes when every key on the Ledger rows line has a decision or deferral row 1ms
     ✓ names the keys no row carries and exits EXIT_ROWS_MISSING 1ms
     ✓ passes on None 1ms
     ✓ refuses a plan with no Ledger rows line or an unfilled one 1ms
     ✓ reads bare keys, and a trailing full stop is not part of a key 1ms
     ✓ names a bare key no row carries and exits EXIT_ROWS_MISSING 1ms
     ✓ reads every entry of a line that mixes backticked and bare keys 1ms
     ✓ keeps PENDING, an empty value and the template's bracketed text unfilled 1ms
     ✓ keeps a line unfilled when a prose entry sits next to a backticked key 1ms
     ✓ keeps a line unfilled when an entry holds a backtick but no backticked key 1ms
     ✓ reads a backticked key with a note in round brackets in the same entry 1ms
     ✓ keeps a sentence of prose unfilled 1ms
   ✓ bkit ledgers triage (15)
     ✓ triage keeps a low-severity deferral exempt 33ms
     ✓ triage keeps an out-of-goal deferral exempt 42ms
     ✓ triage keeps an out-of-goal row exempt after a same-key update by another step 31ms
     ✓ triage keeps an own-cycle deferral exempt 28ms
     ✓ triage does not count a pulled in Out of Scope row as a declaration 49ms
     ✓ triage marks an unjustified deferral lazy 36ms
     ✓ triage writes an unjustified row with a minted ts 36ms
     ✓ triage writes no row for a closed deferral 29ms
     ✓ triage reports an adjudicated unjustified row outside exempt 30ms
     ✓ triage ignores another feature's deferral rows 36ms
     ✓ triage writes nothing when the FID has no deferral row 26ms
     ✓ triage refuses a plan with no task blocks 40ms
     ✓ triage refuses a plan whose task blocks do not parse 43ms
     ✓ triage marks a scope-declared row whose only declaration is itself lazy 39ms
     ✓ triage backfills summary when adjudicating an older summaryless deferral row 37ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 129ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 78ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 106ms
     ✓ lands a standalone corrected candidate and reports the spend 66ms
     ✓ the correction-events file has mode 0600 59ms
     ✓ a correction-events file left at 0644 is 0600 after a corrected append 66ms
     ✓ issues the same operation for rows whose keys are reordered 74ms
   ✓ bkit ledgers query (8)
     ✓ pages canonical winners with diagnostics and rejects stale cursors 19ms
     ✓ query --brief lists each winner as key, status and summary only; --key still prints the whole row 19ms
     ✓ query --brief leaves out a field the stored row does not carry 17ms
     ✓ query --brief lists a row that has no summary by the start of its description, never blank 21ms
     ✓ query --status=OPEN returns a deferral winner that has no status, printed as stored 19ms
     ✓ a negative --cursor offset is refused 18ms
     ✓ marks a page with a next cursor as not clean 19ms
     ✓ query brief lists issues and stats ledgers including older summaryless rows and opens stats rows by key 18ms
   ❯ bkit ledgers query --terms (4)
     × query --terms returns the strongest 40 rows with a notice naming the total 28ms
     × query --terms searches the knowledge, decisions, deferrals and failures ledgers 20ms
     × query --terms pages on and refuses a cursor cut with other words 17ms
     × query --terms without a word says it needs one 17ms
   ✓ bkit ledgers append --operation (6)
     ✓ returns durable append receipt and permits a deliberate same-key update 43ms
     ✓ a replayed operation whose rows are gone is not reported as recorded 31ms
     ✓ a replayed operation whose rows a rebase moved is still reported as recorded 32ms
     ✓ a replayed operation whose rows are gone says it was recorded and must not be retried under a new id 30ms
     ✓ keeps ledger operation intents and receipts out of committed book paths 89ms
     ✓ refuses --issue-operation without an invocation or beside --operation, writing nothing 22ms
   ✓ parked run commits (3)
     ✓ round-trips the record's start, commits and pushed list for its workflow 48ms
     ✓ reads null for a missing file, another workflow, an unreadable file and a bad fid 55ms
     ✓ is invisible to the record listing and removes by fid 63ms
   ✓ the bookkeeping sinks check month and fid for every caller (2)
     ✓ checkOnlyBookkeeping refuses a climbing fid from any caller 43ms
     ✓ commitBookkeeping refuses a climbing fid from any caller 36ms
   ✓ bkit ledgers query --brief stats fallback and composite key edge cases (2)
     ✓ query brief synthesizes clean single-line fallback summaries for schema-1 null ordinals and blank or multiline stats fields 17ms
     ✓ query brief and key filter resolve null or empty key on composite stats rows to composite identity 17ms
   ✓ bkit ledgers query --brief — linear-time stats fallback sanitization (1)
     ✓ query brief synthesizes stats fallback summaries for large whitespace-padded fields in linear time without ReDoS 16ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 147ms
     ✓ real ledger append refuses supplied attribution without changing bytes 120ms
     ✓ a decision appended without --invocation is not attributed to the owner 21ms
     ✓ a decision row appended without --invocation is never stamped decided.by owner 22ms
     ✓ an agent revision of an owner decision key is refused before any write 79ms
     ✓ a decisions-corrector revision through its own standalone invocation is never stamped owner 23ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 83ms
       ✓ a status-file error raised while linking a decision keeps its own exit code and message 53ms
       ✓ real appended decision revisions reach only their run summary after resume 231ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/ledgers.test.ts > bkit ledgers query --terms > query --terms returns the strongest 40 rows with a notice naming the total
AssertionError: [bkit-ledgers] unknown flag --terms
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts:3461:31
    3459|     const r = decisions();
    3460|     const res = await q(r, "--terms=zebra walrus otter");
    3461|     expect(res.code, res.err).toBe(0);
       |                               ^
    3462|     expect(res.json.rows).toHaveLength(40);
    3463|     expect(keys(res.json.rows).slice(0, 4)).toEqual([

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/ledgers.test.ts > bkit ledgers query --terms > query --terms searches the knowledge, decisions, deferrals and failures ledgers
AssertionError: [bkit-ledgers] unknown flag --terms
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts:3504:33
    3502|         "--terms=zebra walrus",
    3503|       ]);
    3504|       expect(res.code, res.err).toBe(0);
       |                                 ^
    3505|       expect(keys(res.json.rows)).toEqual([`${ledger}-hit`]);
    3506|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/ledgers.test.ts > bkit ledgers query --terms > query --terms pages on and refuses a cursor cut with other words
AssertionError: [bkit-ledgers] unknown flag --terms
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts:3512:35
    3510|     const r = decisions();
    3511|     const first = await q(r, "--terms=zebra walrus");
    3512|     expect(first.code, first.err).toBe(0);
       |                                   ^
    3513|     expect(first.json.rows).toHaveLength(40);
    3514|     expect(first.json.nextCursor).not.toBeNull();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/ledgers.test.ts > bkit ledgers query --terms > query --terms without a word says it needs one
AssertionError: expected '[bkit-ledgers] unknown flag --terms\n' to match /\bword\b/i

- Expected:
/\bword\b/i

+ Received:
"[bkit-ledgers] unknown flag --terms
"

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts:3534:21
    3532|     expect(res.code).toBe(2);
    3533|     expect(res.err).toContain("--terms");
    3534|     expect(res.err).toMatch(/\bword\b/i);
       |                     ^
    3535|     expect(res.err).not.toContain("unknown flag");
    3536|     expect(res.json).toBeUndefined();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 169 passed (173)
   Start at  03:37:08
   Duration  9.31s (tests 94%, import 3%, transform 3%)

JUNIT report written to /tmp/bkit-test-report-S2dmag/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/context.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/context.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/context.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/context.test.ts


 RUN  v5.1.2 /home/user/bkit

pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ❯ .bkit/core/engine/commands/workflow/context.test.ts (149 tests | 9 failed) 4618ms
   ✓ bkit context clamp (#427 T1) (22)
     ✓ leaves a file exactly at its cap byte-identical, with no footer 10ms
     ✓ clamps a file one line over its cap and footers it, keeping the FIRST lines 5ms
     ✓ counts a final line with no trailing newline 5ms
     ✓ fires the byte cap independently of the line cap 5ms
     ✓ reports counts that match the clamped file, and the artifact as given 5ms
     ✓ keeps both ends of a long failing run under debug-evidence 29ms
     ✓ never drops a signal line buried in the middle 25ms
     ✓ keeps every signal line when they are scattered throughout 32ms
     ✓ matches the multibyte signal glyphs too 17ms
     ✓ shortens an over-long line in place instead of evicting readable ones 18ms
     ✓ keeps a line whose signal text sits past the per-line cap 14ms
     ✓ marks every removal in place, not just in the footer 23ms
     ✓ bounds a file where nearly every line matches, and says the ceiling fired 38ms
     ✓ leaves a debug-evidence file under the threshold byte-identical 5ms
     ✓ an unreadable file exits 4; an unknown profile exits 2; neither rewrites 11ms
     ✓ the byte cap keeps the longest prefix that fits, and footers human sizes 5ms
     ✓ a ledger over its cap with no final newline is cut whole-line, sized as on disk 6ms
     ✓ shortens an over-long line by bytes, not characters 11ms
     ✓ over the threshold but every line kept by signal context: untouched, not clamped 30ms
     ✓ a gap no larger than its own marker is kept instead of marked 27ms
     ✓ debug-evidence with no final newline ends the kept tail with one 13ms
     ✓ keeps carriage returns verbatim and counts them as bytes 14ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ names the ledger, base and per-context profiles 0ms
     ✓ keeps each context's own section header and drops every other context's 322ms
     ✓ keeps each context's own section banner and drops every other context's 786ms
     ✓ a ci artifact keeps a section header that carries none of the base signal words 24ms
     ✓ every evidence profile keeps a buried ===== TRUNCATED: … ===== line 121ms
   ✓ bkit context clamp — per-context saving (#697) (2)
     ✓ totals artifacts, lines, bytes and table / raw per context 1ms
     ✓ counts a record whose render is absent, and skips a record naming no context-fetch context 0ms
   ✓ untouched originals (keepRaw) (4)
     ✓ keepRaw copies the original byte-identical to {name}.raw.{ext} in the folder given 8ms
     ✓ clamp keeps the original in the outbox, never under logs/, and the record names it with its source 26ms
     ✓ a file left whole keeps no copy: raw is null 15ms
     ✓ outside a git repo the original has nowhere to go: clamped, raw null, and it says so 4ms
   ✓ bkit context clamp-log (#427 T1) (4)
     ✓ collects records across calls and survives a repeated read 10ms
     ✓ reports an empty array when a step clamped nothing, or the log is absent 1ms
     ✓ derives tmp/bkit-clamp-{fid}-{step}[-{attempt}].jsonl under the repo top 11ms
     ✓ needs a log 0ms
   ✓ humanBytes (9)
     ✓ 1023 -> 1023 B 0ms
     ✓ 1024 -> 1 KB 0ms
     ✓ 1535 -> 1 KB 0ms
     ✓ 1536 -> 2 KB 0ms
     ✓ 1048576 -> 1.0 MB 0ms
     ✓ 1310720 -> 1.2 MB 0ms
     ✓ 1835008 -> 1.8 MB 0ms
     ✓ 1415577 -> 1.3 MB 0ms
     ✓ 1415578 -> 1.4 MB 0ms
   ❯ bkit context ledger-scan (#427 T3) (19)
     ✓ keeps the top 40 by term overlap and footers the total 6ms
     ✓ ties break newest-line first 5ms
     ✓ emits no footer, and drops no line, below the cap 4ms
     ✓ writes None. when nothing matches and when the ledger is absent 8ms
     ✓ a sole term matches on its own; matching is case-insensitive 4ms
     ✓ counts distinct terms, ignoring repeats and stray spaces 12ms
     ✓ applies the same shape to the failures ledger and records the clamp 5ms
     ✓ blank lines in the ledger never match and still count toward newest-first 5ms
     ✓ --reset-log empties the log; without it records accumulate 9ms
     ✓ ledger-scan help states why whole matching ledger lines are written 1ms
     × writes every matching key once as its current row, words in an older version included 20ms
     × ledger-scan --status=ACTIVE leaves out a key whose current row is replaced 2ms
     × ledger-scan --plan lists the open deferrals that name the plan's issue or a file its tasks change 1ms
     × ledger-scan --plan leaves out closed rows and rows naming only a file a task reads 1ms
     × ledger-scan --plan cuts its list with a notice and keeps the issue's rows first 2ms
     × ledger-scan --plan keeps its whole list when the word matches exceed the 50 KB cut 2ms
     × ledger-scan --plan writes a row that also matches by words once, whole 2ms
     × ledger-scan --plan refuses a missing plan file or a missing --fid and writes nothing 2ms
     × ledger-scan reports a malformed matching line and does not write it, and still writes a row with a bad timestamp 8ms
   ✓ context-fetch block parsing (4)
     ✓ parses name and context, last token winning, context defaulting to runtime 1ms
     ✓ lists only blocks after <!-- bkit:end -->, with ordinal, body and artifact stem 1ms
     ✓ joins every fenced range in one block 0ms
     ✓ no bkit:end line means no consumer blocks 0ms
   ✓ bkit context list-blocks (3)
     ✓ emits blocks, coverage and configured contexts, and narrates coverage 2ms
     ✓ says loudly when nothing is configured 0ms
     ✓ emits each provision block's bash body below bkit:end, in file order, and no fetch body 1ms
   ✓ bkit context provision (3)
     ✓ runs every recipe, lists each failed one with its last error line, and keeps going 42ms
     ✓ removes a stale failure file once every recipe succeeds 25ms
     ✓ with no recipes, runs nothing and removes a stale failure file 5ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ a clamped artifact ends at END UNTRUSTED, with the truncation footer inside the fence 58ms
     ✓ a clamped fetch keeps the whole payload in the outbox; the record carries the block body as its source 75ms
     ✓ an unclamped payload is wrapped whole; the block sees its context variables 25ms
     ✓ no stdout but a skip line writes the breadcrumb and says NOT CHECKED 14ms
     ✓ neither data nor a skip line writes nothing and says so 18ms
     ✓ block 4 is not run 7ms
     ✓ block 5 is not run 8ms
     ✓ block 9 is not run 7ms
     ✓ reads the attempt from status.jsonl, and refuses a run without one 23ms
     ✓ clamps a ci block with the ci profile and a runtime block without it 120ms
     ✓ finalise derives verdict, artifacts, configured contexts and clamp records 45ms
     ✓ finalise totals a rendered fetch per context (table vs raw) 34ms
     ✓ finalise totals a rendered fetch's origBytes as the bytes the block printed 30ms
     ✓ finalise with no artifacts is FAIL 10ms
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 106ms
     ✓ finalise --record needs --file 10ms
   ✓ bkit context diff (10)
     ✓ writes origin/dev...HEAD without docs/plans/** and prints the numstat numbers 77ms
     ✓ --base narrows the range to the commits after a group's start sha 74ms
     ✓ diff from a group start covers only the group's commits 99ms
     ✓ a base that is not a commit exits 5 and writes nothing 30ms
     ✓ an empty range writes a one-line note and zero numbers 79ms
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 137ms
     ✓ --reset-log empties the step's clamp log before the record lands 161ms
     ✓ partial: prints and writes the files not shown whole, and keeps the whole diff in the outbox 64ms
     ✓ whole: nothing omitted and no copy kept 75ms
     ✓ the budget honours topFiles and totalLines and says when the ceiling cut a file 57ms
   ✓ featureBase (#960) (7)
     ✓ featureBase picks the local dev meeting point when the branch was cut from a local dev ahead of origin/dev 77ms
     ✓ featureBase picks the origin/dev meeting point when local dev equals origin/dev 52ms
     ✓ featureBase picks the origin/dev meeting point when the branch was cut from origin/dev and local dev diverged 70ms
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 140ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 148ms
     ✓ featureBase uses the origin/dev meeting point when there is no local dev 63ms
     ✓ context diff without --base leaves out an unpushed local dev commit 97ms
   ✓ bkit context brief (41)
     ✓ parses Skills by Group from build-install-skills.md into code and tests briefs and emits skills 36ms
     ✓ drops missing files, traversal paths, non-skill paths and bkit-* skills from Skills by Group 8ms
     ✓ accepts mixed bare and quoted dotted group paths while rejecting traversal 14ms
     ✓ keeps skill paths from a titled group line and warns when Skills by Group has no parseable line 17ms
     ✓ warns when a group line maps entries that are not valid skill paths 36ms
     ✓ brief lists the linked skill files each skill path allows 12ms
     ✓ drops planning and orchestration skills from Skills by Group 11ms
     ✓ writes None. under Skills to read when a group maps to None or is unmapped, and omits the section without build-install-skills.md 22ms
     ✓ brief --next picks the first group with an open task 11ms
     ✓ brief carries the plan's Context section 5ms
     ✓ brief --next reads a build-plan-execute-*-log.md written before the step rename 6ms
     ✓ brief --next with every task done writes nothing and reports no group 4ms
     ✓ brief leaves out tasks with a DONE line 5ms
     ✓ brief carries DEPENDS ON summaries from earlier groups 5ms
     ✓ brief includes the note file under deviations 9ms
     ✓ brief prints path and sizes only 5ms
     ✓ brief carries the Reuse Inventory rows and Architecture entries for the group's files 5ms
     ✓ brief leaves out entries past the 8KB work cap and says how many and where 6ms
     ✓ briefText includes matching Documentation Updates rows for the group's open tasks 6ms
     ✓ briefText omits missing or unmatched Documentation Updates 11ms
     ✓ briefText excludes documentation belonging only to closed tasks or other groups 5ms
     ✓ briefText reads task ranges and keeps task-numbered rows off the file match 5ms
     ✓ briefText budgets Documentation Updates within BRIEF_WORK_WARN_BYTES without starving Reuse Inventory 7ms
     ✓ briefText matches trailing tasks in Oxford-comma Documentation Updates lists 5ms
     ✓ --tests-only writes build-brief-tests-{group}-{n}.md with the open task blocks and no Reuse Inventory or Architecture entries 14ms
     ✓ --tests-only adds the Derived Test Matrix rows whose Target file a TEST FIRST line of the group names 6ms
     ✓ --tests-only keeps a matrix row whose description holds one backtick 6ms
     ✓ --tests-only writes an existing test's name holding backticks so a PASSES line copied from it reads back 8ms
     ✓ --tests-only lists each planned test its file already holds, with the line it starts on, and leaves the section out when none exists 10ms
     ✓ the tests brief lists a taken-over test under its own section 40ms
     ✓ the tests brief writes a taken-over name holding backticks escaped, as the plan does 39ms
     ✓ a taken-over test that existed before the run keeps the add-only wording 40ms
     ✓ --tests-only --file leaves out a test a build-tests-red row of the group proved red, and a task with no test left 17ms
     ✓ --tests-only labels an open task with no planned tests as skipped rather than done, including as a dependency 7ms
     ✓ --tests-only --file labels an open task whose tests are already red as skipped rather than done 7ms
     ✓ --tests-only prints tests: 0 for a group with no planned test, and writes nothing 6ms
     ✓ brief carries the plan's Sensitive-file changes list from Breaking Changes 12ms
     ✓ brief carries bulleted Sensitive-file changes from Breaking Changes 26ms
     ✓ brief omits Sensitive-file changes when Breaking Changes confirmed is unticked 16ms
     ✓ briefText withholds unconfirmed non-None Sensitive-file changes when Breaking Changes confirmed is unticked 9ms
     ✓ brief refuses a group the plan does not have 5ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 9 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/context.test.ts > bkit context ledger-scan (#427 T3) > writes every matching key once as its current row, words in an older version included
AssertionError: expected '{"schema":3,"ts":2044,"kind":"deferra…' to be '{"schema":3,"ts":2044,"kind":"deferra…' // Object.is equality

- Expected
+ Received

  {"schema":3,"ts":2044,"kind":"deferral","key":"DE-1","note":"clamp artifact version 44"}
- {"schema":3,"ts":3000,"kind":"deferral","key":"DE-2","note":"renamed since"}
- {"schema":3,"ts":1003,"kind":"deferral","key":"DE-3","note":"clamp artifact single"}
+ {"schema":3,"ts":2043,"kind":"deferral","key":"DE-1","note":"clamp artifact version 43"}
+ {"schema":3,"ts":2042,"kind":"deferral","key":"DE-1","note":"clamp artifact version 42"}
+ {"schema":3,"ts":2041,"kind":"deferral","key":"DE-1","note":"clamp artifact version 41"}
+ {"schema":3,"ts":2040,"kind":"deferral","key":"DE-1","note":"clamp artifact version 40"}
+ {"schema":3,"ts":2039,"kind":"deferral","key":"DE-1","note":"clamp artifact version 39"}
+ {"schema":3,"ts":2038,"kind":"deferral","key":"DE-1","note":"clamp artifact version 38"}
+ {"schema":3,"ts":2037,"kind":"deferral","key":"DE-1","note":"clamp artifact version 37"}
+ {"schema":3,"ts":2036,"kind":"deferral","key":"DE-1","note":"clamp artifact version 36"}
+ {"schema":3,"ts":2035,"kind":"deferral","key":"DE-1","note":"clamp artifact version 35"}
+ {"schema":3,"ts":2034,"kind":"deferral","key":"DE-1","note":"clamp artifact version 34"}
+ {"schema":3,"ts":2033,"kind":"deferral","key":"DE-1","note":"clamp artifact version 33"}
+ {"schema":3,"ts":2032,"kind":"deferral","key":"DE-1","note":"clamp artifact version 32"}
+ {"schema":3,"ts":2031,"kind":"deferral","key":"DE-1","note":"clamp artifact version 31"}
+ {"schema":3,"ts":2030,"kind":"deferral","key":"DE-1","note":"clamp artifact version 30"}
+ {"schema":3,"ts":2029,"kind":"deferral","key":"DE-1","note":"clamp artifact version 29"}
+ {"schema":3,"ts":2028,"kind":"deferral","key":"DE-1","note":"clamp artifact version 28"}
+ {"schema":3,"ts":2027,"kind":"deferral","key":"DE-1","note":"clamp artifact version 27"}
+ {"schema":3,"ts":2026,"kind":"deferral","key":"DE-1","note":"clamp artifact version 26"}
+ {"schema":3,"ts":2025,"kind":"deferral","key":"DE-1","note":"clamp artifact version 25"}
+ {"schema":3,"ts":2024,"kind":"deferral","key":"DE-1","note":"clamp artifact version 24"}
+ {"schema":3,"ts":2023,"kind":"deferral","key":"DE-1","note":"clamp artifact version 23"}
+ {"schema":3,"ts":2022,"kind":"deferral","key":"DE-1","note":"clamp artifact version 22"}
+ {"schema":3,"ts":2021,"kind":"deferral","key":"DE-1","note":"clamp artifact version 21"}
+ {"schema":3,"ts":2020,"kind":"deferral","key":"DE-1","note":"clamp artifact version 20"}
+ {"schema":3,"ts":2019,"kind":"deferral","key":"DE-1","note":"clamp artifact version 19"}
+ {"schema":3,"ts":2018,"kind":"deferral","key":"DE-1","note":"clamp artifact version 18"}
+ {"schema":3,"ts":2017,"kind":"deferral","key":"DE-1","note":"clamp artifact version 17"}
+ {"schema":3,"ts":2016,"kind":"deferral","key":"DE-1","note":"clamp artifact version 16"}
+ {"schema":3,"ts":2015,"kind":"deferral","key":"DE-1","note":"clamp artifact version 15"}
+ {"schema":3,"ts":2014,"kind":"deferral","key":"DE-1","note":"clamp artifact version 14"}
+ {"schema":3,"ts":2013,"kind":"deferral","key":"DE-1","note":"clamp artifact version 13"}
+ {"schema":3,"ts":2012,"kind":"deferral","key":"DE-1","note":"clamp artifact version 12"}
+ {"schema":3,"ts":2011,"kind":"deferral","key":"DE-1","note":"clamp artifact version 11"}
+ {"schema":3,"ts":2010,"kind":"deferral","key":"DE-1","note":"clamp artifact version 10"}
+ {"schema":3,"ts":2009,"kind":"deferral","key":"DE-1","note":"clamp artifact version 9"}
+ {"schema":3,"ts":2008,"kind":"deferral","key":"DE-1","note":"clamp artifact version 8"}
+ {"schema":3,"ts":2007,"kind":"deferral","key":"DE-1","note":"clamp artifact version 7"}
+ {"schema":3,"ts":2006,"kind":"deferral","key":"DE-1","note":"clamp artifact version 6"}
+ {"schema":3,"ts":2005,"kind":"deferral","key":"DE-1","note":"clamp artifact version 5"}
+ > [bkit] TRUNCATED — kept 40 of 47 matching lines, strongest term-overlap first.
+ > Dropped content was NOT read. Its absence is not evidence.


 ❯ .bkit/core/engine/commands/workflow/context.test.ts:861:17
    859|       renamed,
    860|     ]);
    861|     expect(out).toBe(`${versions[44]}\n${renamed}\n${single}\n`);
       |                 ^
    862|     expect(json).toMatchObject({ total: 3, kept: 3 });
    863|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/9]⎯

 FAIL  .bkit/core/engine/commands/workflow/context.test.ts > bkit context ledger-scan (#427 T3) > ledger-scan --status=ACTIVE leaves out a key whose current row is replaced
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ scan .bkit/core/engine/commands/workflow/context.test.ts:681:20
    679|       dir,
    680|     );
    681|     expect(r.code).toBe(0);
       |                    ^
    682|     return { ...r, out: read(path.join(dir, "out/related.md")), dir };
    683|   }
 ❯ .bkit/core/engine/commands/workflow/context.test.ts:870:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/9]⎯

 FAIL  .bkit/core/engine/commands/workflow/context.test.ts > bkit context ledger-scan (#427 T3) > ledger-scan --plan lists the open deferrals that name the plan's issue or a file its tasks change
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ scan .bkit/core/engine/commands/workflow/context.test.ts:681:20
    679|       dir,
    680|     );
    681|     expect(r.code).toBe(0);
       |                    ^
    682|     return { ...r, out: read(path.join(dir, "out/related.md")), dir };
    683|   }
 ❯ .bkit/core/engine/commands/workflow/context.test.ts:890:27

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/9]⎯

 FAIL  .bkit/core/engine/commands/workflow/context.test.ts > bkit context ledger-scan (#427 T3) > ledger-scan --plan leaves out closed rows and rows naming only a file a task reads
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ scan .bkit/core/engine/commands/workflow/context.test.ts:681:20
    679|       dir,
    680|     );
    681|     expect(r.code).toBe(0);
       |                    ^
    682|     return { ...r, out: read(path.join(dir, "out/related.md")), dir };
    683|   }
 ❯ .bkit/core/engine/commands/workflow/context.test.ts:934:27

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/9]⎯

 FAIL  .bkit/core/engine/commands/workflow/context.test.ts > bkit context ledger-scan (#427 T3) > ledger-scan --plan cuts its list with a notice and keeps the issue's rows first
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ scan .bkit/core/engine/commands/workflow/context.test.ts:681:20
    679|       dir,
    680|     );
    681|     expect(r.code).toBe(0);
       |                    ^
    682|     return { ...r, out: read(path.join(dir, "out/related.md")), dir };
    683|   }
 ❯ .bkit/core/engine/commands/workflow/context.test.ts:958:27

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/9]⎯

 FAIL  .bkit/core/engine/commands/workflow/context.test.ts > bkit context ledger-scan (#427 T3) > ledger-scan --plan keeps its whole list when the word matches exceed the 50 KB cut
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ scan .bkit/core/engine/commands/workflow/context.test.ts:681:20
    679|       dir,
    680|     );
    681|     expect(r.code).toBe(0);
       |                    ^
    682|     return { ...r, out: read(path.join(dir, "out/related.md")), dir };
    683|   }
 ❯ .bkit/core/engine/commands/workflow/context.test.ts:975:27

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/9]⎯

 FAIL  .bkit/core/engine/commands/workflow/context.test.ts > bkit context ledger-scan (#427 T3) > ledger-scan --plan writes a row that also matches by words once, whole
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ scan .bkit/core/engine/commands/workflow/context.test.ts:681:20
    679|       dir,
    680|     );
    681|     expect(r.code).toBe(0);
       |                    ^
    682|     return { ...r, out: read(path.join(dir, "out/related.md")), dir };
    683|   }
 ❯ .bkit/core/engine/commands/workflow/context.test.ts:1001:27

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/9]⎯

 FAIL  .bkit/core/engine/commands/workflow/context.test.ts > bkit context ledger-scan (#427 T3) > ledger-scan --plan refuses a missing plan file or a missing --fid and writes nothing
AssertionError: expected '[bkit-context] unknown flag --plan\n' not to contain 'unknown flag'

- Expected
+ Received

- unknown flag
+ [bkit-context] unknown flag --plan
+

 ❯ refused .bkit/core/engine/commands/workflow/context.test.ts:1030:25
    1028|       );
    1029|       expect(r.code).toBe(2);
    1030|       expect(r.err).not.toContain("unknown flag");
       |                         ^
    1031|       expect(read(path.join(dir, "related.md"))).toBe("previous\n");
    1032|       expect(read(path.join(dir, "clamp.jsonl"))).toBe('{"stale":true}…
 ❯ .bkit/core/engine/commands/workflow/context.test.ts:1035:12

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/9]⎯

 FAIL  .bkit/core/engine/commands/workflow/context.test.ts > bkit context ledger-scan (#427 T3) > ledger-scan reports a malformed matching line and does not write it, and still writes a row with a bad timestamp
AssertionError: expected [ '["clamp artifact"]', …(3) ] to deeply equal [ …(2) ]

- Expected
+ Received

  [
+   "[\"clamp artifact\"]",
+   "{\"key\":\"DE-9\",\"note\":\"clamp	artifact	split\"}",
    "{\"schema\":3,\"ts\":\"yesterday\",\"kind\":\"deferral\",\"key\":\"DE-4\",\"note\":\"clamp artifact\"}",
    "{\"schema\":3,\"ts\":1001,\"kind\":\"deferral\",\"key\":\"DE-1\",\"note\":\"clamp artifact\"}",
  ]

 ❯ .bkit/core/engine/commands/workflow/context.test.ts:1048:52
    1046|       badTime,
    1047|     ]);
    1048|     expect(out.split("\n").filter(Boolean).sort()).toEqual([good, badT…
       |                                                    ^
    1049|     for (const line of [2, 3, 4]) expect(err).toMatch(new RegExp(`(?:l…
    1050|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/9]⎯


 Test Files  1 failed (1)
      Tests  9 failed | 140 passed (149)
   Start at  03:37:19
   Duration  5.34s (tests 89%, transform 5%, import 5%, setup 1%)

JUNIT report written to /tmp/bkit-test-report-OdOShW/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts (18 tests | 2 failed) 26479ms
   ✓ Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) (3)
     ✓ exits 0, and the SHIPPED row lands in the worktree ledger (not the cwd) 219ms
     ✓ stops the step when the ledger could not be written (fail-open append, appended=false) 200ms
     ✓ stops the step when the command crashed or was misused 19ms
   ✓ deferred landing of a held build (ship, matrix: held → landed) (2)
     ✓ ship pushes the held branch and opens a dev PR 897ms
     ✓ ship gates on CI and merges the pinned head 1816ms
   ✓ choices taken without the owner reach the summary (headless, built CLI) (11)
     ✓ the build, debug and design lines end in summaries listing every choice 2435ms
     ✓ the comment body and the final message carry the same section 1518ms
     ✓ ship rolls up a design grill assumption and a build assumed accept 3062ms
     ✓ session ship lists and defers an unreviewed plan without owner pause 2510ms
     ✓ non-plan assumed items defer without owner acceptance and replay with stable keys 2879ms
     ✓ empty pending items skip writes and deferral errors retain the failure route 1252ms
     ✓ a failed deferral keeps every item listed for the retry 2677ms
     ✓ the local landing deferral command runs as documented 2271ms
     ✓ CLI decision provenance survives persistence and resume 2773ms
     ✓ an agent decision row is attributed by the built CLI and listed in its own run summary 1085ms
     ✓ a status file written before the change still produces a summary 240ms
   ❯ shipped ledger search lines (built CLI) (2)
     × the shipped pending-items line writes each deferral of the feature once, as its current row 217ms
     × the shipped plan Step 4 searches write the four related files with only matching rows 405ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts > shipped ledger search lines (built CLI) > the shipped pending-items line writes each deferral of the feature once, as its current row
AssertionError: expected [ …(3) ] to deeply equal [ …(2) ]

- Expected
+ Received

  [
+   "{\"schema\":3,\"ts\":1001,\"kind\":\"deferral\",\"key\":\"twice-written\",\"repo\":\"o/r\",\"bkit\":{\"version\":\"6.0.0\"},\"by\":{\"workflow\":\"build\",\"step\":\"manual\"},\"summary\":\"Summary of twice-written.\",\"references\":[\"412-export-csv\"],\"status\":\"OPEN\"}",
    "{\"schema\":3,\"ts\":1002,\"kind\":\"deferral\",\"key\":\"once-written\",\"repo\":\"o/r\",\"bkit\":{\"version\":\"6.0.0\"},\"by\":{\"workflow\":\"build\",\"step\":\"manual\"},\"summary\":\"Summary of once-written.\",\"references\":[\"412-export-csv\"],\"status\":\"OPEN\"}",
    "{\"schema\":3,\"ts\":1003,\"kind\":\"deferral\",\"key\":\"twice-written\",\"repo\":\"o/r\",\"bkit\":{\"version\":\"6.0.0\"},\"by\":{\"workflow\":\"build\",\"step\":\"manual\"},\"summary\":\"Summary of twice-written.\",\"references\":[\"412-export-csv\"],\"status\":\"TRIAGED\"}",
  ]

 ❯ .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts:1088:28
    1086|       .split("\n")
    1087|       .filter(Boolean);
    1088|     expect(written.sort()).toEqual([current, single].sort());
       |                            ^
    1089|   });
    1090|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts > shipped ledger search lines (built CLI) > the shipped plan Step 4 searches write the four related files with only matching rows
AssertionError: Step 4 writes related-knowledge.md: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts:1145:60
    1143|     for (const [name, keys] of Object.entries(expected)) {
    1144|       const file = path.join(worktree, LOGDIR, name);
    1145|       expect(fs.existsSync(file), `Step 4 writes ${name}`).toBe(true);
       |                                                            ^
    1146|       const text = fs.readFileSync(file, "utf-8");
    1147|       for (const key of keys) expect(text, name).toContain(key);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 16 passed (18)
   Start at  03:37:26
   Duration  26.67s (tests 100%)

JUNIT report written to /tmp/bkit-test-report-LlaZYZ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/question-option-format.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/question-option-format.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/question-option-format.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/question-option-format.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/audits/workflows/question-option-format.test.ts (75 tests | 1 failed) 348ms
   ✓ question option format: one layout across the corpus (12)
     ✓ counts the option lines found per directory 162ms
     ✓ the canonical layout letters every option and recommendation 2ms
     ✓ every option line in the workflows letters every entry 7ms
     ✓ every option line in the prompts, the templates and the authoring docs letters every entry 29ms
     ✓ every recommendation line in the workflows names a letter 4ms
     ✓ every recommendation line in the templates and the prompts names a letter 17ms
     ✓ every answer branch after a lettered question accepts the option letter 5ms
     ✓ every answer-routing step maps a lettered reply to its option name 3ms
     ✓ every open-question rule in the prompts names the lettered option form 6ms
     ✓ every open-question rule in the prompts index names the lettered option form 2ms
     ✓ the design review names every part the design prompts require 2ms
     ✓ the plan template letters every option of its Open Questions placeholder 1ms
   ✓ question option format: the rules fire on a synthetic list (10)
     ✓ RED-PROOF: a synthetic `Options: A / B` line fires the option rule 0ms
     ✓ RED-PROOF: a synthetic `Options: Accept / Fix now` line fires the option rule 0ms
     ✓ RED-PROOF: a synthetic letterless `Recommended:` line fires the recommendation rule 0ms
     ✓ RED-PROOF: a letter only inside a trailing parenthesis does not satisfy the recommendation rule 0ms
     ✓ RED-PROOF: a second letterless Recommended: on one line fires 0ms
     ✓ RED-PROOF: an answer branch with no lettered-reply clause in its step fires 0ms
     ✓ RED-PROOF: an owner-confirm step defaulting to --confirm fires 0ms
     ✓ RED-PROOF: a second Options: list on one line still fires the option rule 0ms
     ✓ an option list whose entries span code spans letters every entry 0ms
     ✓ a lettered list of named options passes both rules 0ms
   ✓ question option format: the shared shape in § Human questions (7)
     ✓ the canonical shape puts each option on its own line with its effect 1ms
     ✓ the canonical shape carries a Default if unanswered line from the fixed set 1ms
     ✓ the canonical shape gives a hard blocker Recommended: none 0ms
     ✓ the canonical shape ends a message with the reply line and the one-by-one offer 0ms
     ✓ the canonical shape keeps the plain-English rule for the question, each option and the recommendation's reason 0ms
     ✓ the Question layout bullet points to § Human questions 2ms
     ✓ RED-PROOF: an option line with no effect fires the option-line rule 0ms
   ✓ question option format: the reply-line clauses reach the workflows (3)
     ✓ no workflow carries the retired reply wording 2ms
     ✓ bkit-build: the Decision Pause yes line uses the shared reply wording 1ms
     ✓ every workflow that asks the owner states the question, each option and the recommendation's reason in plain English 2ms
   ✓ question option format: the build Decision Pause in the shared shape (4)
     ✓ bkit-build: every decision item option carries an effect 1ms
     ✓ bkit-build: the pause message shows the default line and Recommended: none 1ms
     ✓ bkit-build: a one-by-one reply asks the questions one at a time 1ms
     ✓ bkit-build: the one-by-one offer follows the asked count 1ms
   ✓ question option format: the debug questions in the shared shape (8)
     ✓ bkit-debug: the loop question gives each option its effect and the recommendation a reason 4ms
     ✓ bkit-debug: the loop question's recommendation reason matches its trigger 3ms
     ✓ bkit-debug: the branch check asks a formatted question 1ms
     ✓ bkit-debug: the CI-run stop asks a formatted question 1ms
     ✓ bkit-debug: the branch check and CI-run question show a Default if unanswered line 1ms
     ✓ bkit-debug: the CI-run question releases the lock only on Stop 1ms
     ✓ bkit-debug: the foreign-path stop shows the Action needed line 0ms
     ✓ bkit-debug: every question message ends with the reply line its point uses 2ms
   ✓ question option format: the ship questions in the shared shape (3)
     ✓ ship reports and defers assumed items without confirm reject or reply instructions 1ms
     ✓ bkit-ship: the merge question gives each option its effect 1ms
     ✓ bkit-ship: every question message ends with the reply line its point uses 0ms
   ✓ question option format: the design questions in the shared shape (9)
     ✓ bkit-design: the grill question gives each option its effect 1ms
     ✓ the Grill's smaller-change question defaults to the issue as written 1ms
     ✓ the Grill's smaller-change question never offers a cut of a safeguard, test or observability part 1ms
     ✓ the Grill records an unanswered question with its Default if unanswered 1ms
     ✓ bkit-design: the draft-scenario question gives each option its effect 0ms
     ✓ bkit-design: every question shows a Default if unanswered line 0ms
     ✓ bkit-design: the grill message ends with the reply line and the one-by-one offer 0ms
     ✓ bkit-design: a one-by-one grill round counts as one grill turn 1ms
     ✓ one-by-one owner questions preserve the options recommendation default and wait on either surface 1ms
   ✓ question option format: tool-first presentation, fallback and overflow rules (2)
     ✓ all owner question points use the available host tool and preserve the plain-text fallback 10ms
     ✓ question rounds split between whole questions and an oversized question keeps all options in text 7ms
   ✓ question option format: the Step 1 issue-and-branch stops in the shared shape (4)
     ✓ every workflow's Step 1 ambiguous-issue stop asks a formatted question 2ms
     ✓ every workflow's Step 1 issue question shows Recommended: none and a Default if unanswered line 2ms
     ✓ every workflow's Step 1 slug and bare-number stops show the Action needed line 2ms
     ✓ the Step 1 issue question re-runs fids parse on the owner's answer file 2ms
   ✓ question option format: open questions one option per line, in plain English (6)
     ✓ the plan template puts each open-question option on its own line 1ms
     ✓ every open-question rule in the prompts asks for one option per line 3ms
     ✓ the design review flags an open question whose options share one line 0ms
     ✓ the prompts index describes one option per line 1ms
     ✓ no workflow, prompt, template or authoring doc carries an inline Options: list 16ms
     ✓ every open-question writer asks for plain English 1ms
   ❯ question option format: recommendations name their deciding step (3)
     ✓ build pause Recommended lines name a step 1ms
     ✓ build design and debug Recommended lines name a step 5ms
     × decision context reaches design and plan readers on every dispatch 8ms
   ✓ question option format: host question-tool matrix in providers.md (2)
     ✓ the provider guide describes question-tool availability and limits on all five hosts 2ms
     ✓ RED-PROOF: a host row missing its limits or unattended behavior fails the provider check 1ms
   ✓ question option format: Decision order and settled questions in writer prompts (2)
     ✓ the shared shape runs open questions through Decision order, and the four writer prompts carry the rule 5ms
     ✓ the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/question-option-format.test.ts > question option format: recommendations name their deciding step > decision context reaches design and plan readers on every dispatch
AssertionError: plan searches the decisions ledger: expected '' to contain '--status=ACTIVE'

- Expected
+ Received

- --status=ACTIVE

 ❯ .bkit/core/engine/audits/workflows/question-option-format.test.ts:1298:66
    1296|       .filter((l) => l.includes("--source=docs/decisions.jsonl"))
    1297|       .join("\n");
    1298|     expect(decisionSearch, "plan searches the decisions ledger").toCon…
       |                                                                  ^
    1299|     expect(decisionSearch, "plan writes the file").toContain(
    1300|       `--artifact=docs/plans/{YYYYMM}/logs/{FID}/${RELATED}`,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 74 passed (75)
   Start at  03:37:55
   Duration  947ms (tests 42%, import 27%, transform 27%, setup 2%)

JUNIT report written to /tmp/bkit-test-report-pfpDas/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
