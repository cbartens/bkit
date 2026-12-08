Enforced: true
Red: 12
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202611/1102-ledgers-summaries-good-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/ledgers/telemetry.test.ts` "validate requires a single-line non-empty summary across all 11 kinds with no length cap" | red | failure: expected { ok: true } to deeply equal { ok: false, …(1) } |
| 1 | `.bkit/core/engine/ledgers/telemetry.test.ts` "older rows without summary remain readable through parse fold and queryLedger" | red | failure: expected { ok: true } to deeply equal { ok: false, …(1) } |
| 1 | `.bkit/core/engine/commands/comply.test.ts` "buildComplianceRows writes a one-sentence summary per rule row" | red | failure: expected { kind: 'compliance', …(3) } to match object { summary: StringMatching{…} } (10 matching properties omitted from actual) |
| 1 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "restateOutcome writes an updated summary and handles older summaryless outcome rows" | red | failure: expected 'Initial build close outcome before CI…' not to be 'Initial build close outcome before CI…' // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "append refuses missing or blank summary across all append ledgers and accepts long summaries" | red | failure: expected +0 to be 8 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "triage backfills summary when adjudicating an older summaryless deferral row" | red | failure: expected { schema: 3, ts: 1796096438256, …(15) } to match object { key: '701-legacy-guard', …(3) } (17 matching properties omitted from actual) |
| 2 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "query brief lists issues and stats ledgers including older summaryless rows and opens stats rows by key" | red | failure: expected 2 to be +0 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/audit-report.test.ts` "auditLedgerRows backfills summary when carrying an older summaryless failure row" | red | failure: expected { kind: 'failure', …(5) } to match object { kind: 'failure', …(4) } (2 matching properties omitted from actual) |
| 2 | `.bkit/core/engine/commands/workflow/roadmap.test.ts` "roadmap feature stamps summary on new feature rows and refuses summaryless row input" | red | failure: expected { schema: 3, ts: 1796096441405, …(10) } to match object { kind: 'feature', …(3) } (12 matching properties omitted from actual) |
| 3 | `.bkit/core/engine/ledgers/journal.test.ts` "appendFrictionRow backfills summary while preserving triaged fields on an older summaryless winner" | red | failure: expected { schema: 3, ts: 1796096445502, …(16) } to match object { …(7) } (16 matching properties omitted from actual) |
| 3 | `scripts/harvest/bkit-harvest.test.mjs` "chatRow and runRows stamp privacy-safe one-sentence summaries" | red | failure: Expected values to be strictly equal: + actual - expected + 'undefined' - 'string' |
| 3 | `scripts/harvest/bkit-harvest.test.mjs` "writableRows skips a chat or run row missing a summary" | red | failure: Expected values to be strictly deep-equal: + actual - expected ... Skipped lines [ { agents: { byAgent: { 'bkit-plan-generate': { ... { + agents: { + byAgent: { + 'bkit-plan-generate': { + errors: 0, + instances: [ + { + contextAt10: null, + contextPeak: 2000, + turns: 1 + } + ], + mix: { + edit: 0, + grep: 0, + read: 1, + serena: 0, + shellList: 0, + shellRead: 0, + tests: 0 + }, + n: 1, + planReads: { + full: 0, + partial: 0 + }, + usage: { + compactions: 0, + context: { + peak: 2000 + }, + tokens: { + cacheRead: 1990, + cacheWrite: 0, + input: 10, + output: 5, + outputEst: 7, + read: 2000 + }, + turns: 1 + } + } + }, + total: { + errors: 0, + n: 1 + } + }, bkit: { + cli: { + byVerb: { + 'workflows close': 1 + }, + total: 1 + }, + prompts: [ + 'plan' + ], version: '5.5.1', + versionSource: 'repo-history', + via: [ + 'command', + 'subagent' + ], + workflows: [ + 'plan' + ] }, + by: { + step: 'scan', + workflow: 'chat-stats' + }, + effort: { + '?': 4 + }, + issue: { + all: [ + 'fp:c1d6837387db' + ], + id: 'fp:c1d6837387db', + mentioned: [ + 'fp:178107b0b864' + ], + source: 'command' + }, + key: 'claude-code:11111111-2222-3333-4444-555555555555', + kind: 'chat', + repo: 'fp:b9d71e86eeaf', + run: { + parentShas: [ + 'd3187b9daa21f7652a4d85f3c89aae040280b72b' + ] + }, + scan: { + bytes: 2408, + files: 2, + settled: true, + tokensRecorded: true + }, + schema: 3, + session: { + entrypoint: null, + hostVersion: '2.1.0', + id: '11111111-2222-3333-4444-555555555555', + platform: 'claude-code', + prompts: 1 + }, + time: { + activeMinutes: 6, + end: 1792373400000, + lastActivity: 1795837246164, + spans: [ + [ + 1792371600000, + 1792371960000 + ] + ], + start: 1792371600000, + totalMinutes: 30 + }, + tools: { + byTool: { + Bash: { + byCategory: { + 'bkit cli': 1 + }, + calls: 1, + errors: 0 + }, + Read: { + calls: 1, + errors: 0 + }, + mcp__github: { + calls: 1, + errors: 1 + } + }, + filesRead: 1, + total: { + calls: 3, + errors: 1 + } + }, + ts: 1792373400000, + usage: { + byModel: { + 'claude-opus-5-5': { + tokens: { + cacheRead: 4470, + cacheWrite: 0, + input: 30, + output: 15, + outputEst: 20, + read: 4500 + }, + turns: 3 + }, + 'claude-sonnet-5-5': { + tokens: { + cacheRead: 1990, + cacheWrite: 0, + input: 10, + output: 5, + outputEst: 7, + read: 2000 + }, + turns: 1 + } + }, + byRun: {}, + main: { + compactions: 1, + context: { + peak: 3000 + }, + mix: { + edit: 0, + grep: 0, + read: 0, + serena: 0, + shellList: 0, + shellRead: 0, + tests: 0 + }, + tokens: { + cacheRead: 4470, + cacheWrite: 0, + input: 30, + output: 15, + outputEst: 20, + read: 4500 + }, + turns: 3 + }, + total: { + compactions: 1, + context: { + peak: 3000, + start: 1000 + }, + tokens: { + cacheRead: 6460, + cacheWrite: 0, + input: 40, + output: 20, + outputEst: 27, + read: 6500 + }, + turns: 4 + } + } + }, + { + agents: { + byAgent: { + 'bkit-plan-generate': { + errors: 0, + instances: [ + { + contextAt10: null, + contextPeak: 2000, + turns: 1 + } + ], + mix: { + edit: 0, + grep: 0, + read: 1, + serena: 0, + shellList: 0, + shellRead: 0, + tests: 0 + }, + n: 1, + planReads: { + full: 0, + partial: 0 + }, + usage: { + compactions: 0, + context: { + peak: 2000 + }, + tokens: { + cacheRead: 1990, + cacheWrite: 0, + input: 10, + output: 5, + outputEst: 7, + read: 2000 + }, + turns: 1 + } + } + }, + total: { + errors: 0, + n: 1 + } + }, + bkit: { + cli: { + byVerb: { + 'workflows close': 1 + }, + total: 1 + }, + prompts: [ + 'plan' + ], + version: '5.5.1', + versionSource: 'repo-history', + via: [ + 'command', + 'subagent' + ], + workflows: [ + 'plan' + ] + }, + by: { + step: 'scan', + workflow: 'chat-stats' + }, + effort: { + '?': 4 + }, + issue: { + all: [ + 'fp:c1d6837387db' + ], + id: 'fp:c1d6837387db', + mentioned: [ + 'fp:178107b0b864' + ], + source: 'command' + }, + key: 'claude-code:11111111-2222-3333-4444-555555555555', + kind: 'chat', + repo: 'fp:b9d71e86eeaf', + run: { + parentShas: [ + 'd3187b9daa21f7652a4d85f3c89aae040280b72b' + ] + }, + scan: { + bytes: 2408, + files: 2, + settled: true, + tokensRecorded: true + }, + schema: 3, + session: { + entrypoint: null, + hostVersion: '2.1.0', + id: '11111111-2222-3333-4444-555555555555', + platform: 'claude-code', + prompts: 1 + }, + summary: ' ', + time: { + activeMinutes: 6, + end: 1792373400000, + lastActivity: 1795837246164, + spans: [ + [ + 1792371600000, + 1792371960000 + ] + ], + start: 1792371600000, + totalMinutes: 30 + }, + tools: { + byTool: { + Bash: { + byCategory: { + 'bkit cli': 1 + }, + calls: 1, + errors: 0 + }, + Read: { + calls: 1, + errors: 0 + }, + mcp__github: { + calls: 1, + errors: 1 + } + }, + filesRead: 1, + total: { + calls: 3, + errors: 1 + } + }, + ts: 1792373400000, + usage: { + byModel: { + 'claude-opus-5-5': { + tokens: { + cacheRead: 4470, + cacheWrite: 0, + input: 30, + output: 15, + outputEst: 20, + read: 4500 + }, + turns: 3 + }, + 'claude-sonnet-5-5': { + tokens: { + cacheRead: 1990, + cacheWrite: 0, + input: 10, + output: 5, + outputEst: 7, + read: 2000 + }, + turns: 1 + } + }, + byRun: {}, + main: { + compactions: 1, + context: { + peak: 3000 + }, + mix: { + edit: 0, + grep: 0, + read: 0, + serena: 0, + shellList: 0, + shellRead: 0, + tests: 0 + }, + tokens: { + cacheRead: 4470, + cacheWrite: 0, + input: 30, + output: 15, + outputEst: 20, + read: 4500 + }, + turns: 3 + }, + total: { + compactions: 1, + context: { + peak: 3000, + start: 1000 + }, + tokens: { + cacheRead: 6460, + cacheWrite: 0, + input: 40, + output: 20, + outputEst: 27, + read: 6500 + }, + turns: 4 + } + } + }, + { + agents: { + byAgent: { + 'bkit-plan-generate': { + errors: 0, + instances: [ + { + contextAt10: null, + contextPeak: 2000, + turns: 1 + } + ], + mix: { + edit: 0, + grep: 0, + read: 1, + serena: 0, + shellList: 0, + shellRead: 0, + tests: 0 + }, + n: 1, + planReads: { + full: 0, + partial: 0 + }, + usage: { + compactions: 0, + context: { + peak: 2000 + }, + tokens: { + cacheRead: 1990, + cacheWrite: 0, + input: 10, + output: 5, + outputEst: 7, + read: 2000 + }, + turns: 1 + } + } + }, + total: { + errors: 0, + n: 1 + } + }, + bkit: { + cli: { + byVerb: { + 'workflows close': 1 + }, + total: 1 + }, + prompts: [ + 'plan' + ], + version: '5.5.1', + versionSource: 'repo-history', + via: [ + 'command', + 'subagent' + ], + workflows: [ + 'plan' + ] + }, + by: { + step: 'scan', + workflow: 'chat-stats' + }, + effort: { + '?': 4 + }, + issue: { + all: [ + 'fp:c1d6837387db' + ], + id: 'fp:c1d6837387db', + mentioned: [ + 'fp:178107b0b864' + ], + source: 'command' + }, + key: 'claude-code:11111111-2222-3333-4444-555555555555', + kind: 'chat', + repo: 'fp:b9d71e86eeaf', + run: { + parentShas: [ + 'd3187b9daa21f7652a4d85f3c89aae040280b72b' + ] + }, + scan: { + bytes: 2408, + files: 2, + settled: true, + tokensRecorded: true + }, + schema: 3, + session: { + entrypoint: null, + hostVersion: '2.1.0', + id: '11111111-2222-3333-4444-555555555555', + platform: 'claude-code', + prompts: 1 + }, + summary: 'First sentence.\nSecond line.', + time: { + activeMinutes: 6, + end: 1792373400000, + lastActivity: 1795837246164, + spans: [ + [ + 1792371600000, + 1792371960000 + ] + ], + start: 1792371600000, + totalMinutes: 30 + }, + tools: { + byTool: { + Bash: { + byCategory: { + 'bkit cli': 1 + }, + calls: 1, + errors: 0 + }, + Read: { + calls: 1, + errors: 0 + }, + mcp__github: { + calls: 1, + errors: 1 + } + }, + filesRead: 1, + total: { + calls: 3, + errors: 1 + } + }, + ts: 1792373400000, + usage: { + byModel: { + 'claude-opus-5-5': { + tokens: { + cacheRead: 4470, + cacheWrite: 0, + input: 30, + output: 15, + outputEst: 20, + read: 4500 + }, + turns: 3 + }, + 'claude-sonnet-5-5': { + tokens: { + cacheRead: 1990, + cacheWrite: 0, + input: 10, + output: 5, + outputEst: 7, + read: 2000 + }, + turns: 1 + } + }, + byRun: {}, + main: { + compactions: 1, + context: { + peak: 3000 + }, + mix: { + edit: 0, + grep: 0, + read: 0, + serena: 0, + shellList: 0, + shellRead: 0, + tests: 0 + }, + tokens: { + cacheRead: 4470, + cacheWrite: 0, + input: 30, + output: 15, + outputEst: 20, + read: 4500 + }, + turns: 3 + }, + total: { + compactions: 1, + context: { + peak: 3000, + start: 1000 + }, + tokens: { + cacheRead: 6460, + cacheWrite: 0, + input: 40, + output: 20, + outputEst: 27, + read: 6500 + }, + turns: 4 + } + } + }, + { + bkit: { + version: '5.5.1' + }, build: { challenge: { findings: { CRITICAL: 0, HIGH: 1, ... }, + { + bkit: { + version: '5.5.1' + }, + build: { + challenge: { + findings: { + CRITICAL: 0, + HIGH: 1, + LOW: 1, + MEDIUM: 1, + total: 3 + }, + verdict: 'CONCERNS' + }, + gapsRemediate: [ + { + attempt: 1, + strategy: 'STANDARD', + subPlan: 1, + verdict: 'PASS' + } + ], + redTests: 0, + verify: [ + { + attempt: 1, + failures: 2, + subPlan: 1, + testOrderGaps: 1, + verdict: 'FAIL' + }, + { + attempt: 2, + failures: 0, + subPlan: 1, + testOrderGaps: null, + verdict: 'PASS' + } + ] + }, + by: { + step: 'scan', + workflow: 'build' + }, + ci: [], + ending: 'done', + key: 'fp:09f1bde5b92e:build:1792389600000', + kind: 'run', + lines: null, + owner: { + stops: [], + total: { + minutes: 0, + stops: 0 + }, + waitBeforeMinutes: 75 + }, + repo: 'fp:b9d71e86eeaf', + run: { + fid: 'fp:09f1bde5b92e', + issue: 'fp:c1d6837387db', + n: 2, + parentSha: 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb', + parentShas: [ + '0123456789abcdef0123456789abcdef01234567', + 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb' + ] + }, + scan: { + afterEnd: 0, + rows: 8, + settled: true + }, + schema: 3, + steps: { + byStep: { + 'build-challenge': { + activeMinutes: null, + n: 1, + totalMinutes: 10 + }, + 'build-challenge-reconcile': { + activeMinutes: null, + n: 1, + totalMinutes: 5 + }, + 'build-close-workflow': { + activeMinutes: null, + n: 1, + totalMinutes: 2 + }, + 'build-plan-gaps-remediate': { + activeMinutes: null, + n: 1, + totalMinutes: 10 + }, + 'build-plan-verify': { + activeMinutes: null, + n: 2, + totalMinutes: 20 + } + }, + total: { + activeMinutes: null, + n: 6, + totalMinutes: 47 + } + }, + time: { + activeFrom: null, + activeMinutes: null, + end: 1792392720000, + lastActivity: 1792392720000, + start: 1792389600000, + totalMinutes: 52 + }, + ts: 1796096446192, + usage: null + }, + { + bkit: { + version: '5.5.1' + }, + build: { + challenge: { + findings: { + CRITICAL: 0, + HIGH: 1, + LOW: 1, + MEDIUM: 1, + total: 3 + }, + verdict: 'CONCERNS' + }, + gapsRemediate: [ + { + attempt: 1, + strategy: 'STANDARD', + subPlan: 1, + verdict: 'PASS' + } + ], + redTests: 0, + verify: [ + { + attempt: 1, + failures: 2, + subPlan: 1, + testOrderGaps: 1, + verdict: 'FAIL' + }, + { + attempt: 2, + failures: 0, + subPlan: 1, + testOrderGaps: null, + verdict: 'PASS' + } + ] + }, + by: { + step: 'scan', + workflow: 'build' + }, + ci: [], + ending: 'done', + key: 'fp:09f1bde5b92e:build:1792389600000', + kind: 'run', + lines: null, + owner: { + stops: [], + total: { + minutes: 0, + stops: 0 + }, + waitBeforeMinutes: 75 + }, + repo: 'fp:b9d71e86eeaf', + run: { + fid: 'fp:09f1bde5b92e', + issue: 'fp:c1d6837387db', + n: 2, + parentSha: 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb', + parentShas: [ + '0123456789abcdef0123456789abcdef01234567', + 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb' + ] + }, + scan: { + afterEnd: 0, + rows: 8, + settled: true + }, + schema: 3, + steps: { + byStep: { + 'build-challenge': { + activeMinutes: null, + n: 1, + totalMinutes: 10 + }, + 'build-challenge-reconcile': { + activeMinutes: null, + n: 1, + totalMinutes: 5 + }, + 'build-close-workflow': { + activeMinutes: null, + n: 1, + totalMinutes: 2 + }, + 'build-plan-gaps-remediate': { + activeMinutes: null, + n: 1, + totalMinutes: 10 + }, + 'build-plan-verify': { + activeMinutes: null, + n: 2, + totalMinutes: 20 + } + }, + total: { + activeMinutes: null, + n: 6, + totalMinutes: 47 + } + }, + summary: '', + time: { + activeFrom: null, + activeMinutes: null, + end: 1792392720000, + lastActivity: 1792392720000, + start: 1792389600000, + totalMinutes: 52 + }, + ts: 1796096446192, + usage: null + }, + { + bkit: { + version: '5.5.1' + }, + build: { + challenge: { + findings: { + CRITICAL: 0, + HIGH: 1, + LOW: 1, + MEDIUM: 1, + total: 3 + }, + verdict: 'CONCERNS' + }, + gapsRemediate: [ + { + attempt: 1, + strategy: 'STANDARD', + subPlan: 1, + verdict: 'PASS' + } + ], + redTests: 0, + verify: [ + { + attempt: 1, + failures: 2, + subPlan: 1, + testOrderGaps: 1, + verdict: 'FAIL' + }, + { + attempt: 2, + failures: 0, + subPlan: 1, + testOrderGaps: null, + verdict: 'PASS' + } + ] + }, + by: { + step: 'scan', + workflow: 'build' + }, + ci: [], + ending: 'done', + key: 'fp:09f1bde5b92e:build:1792389600000', + kind: 'run', + lines: null, + owner: { + stops: [], + total: { + minutes: 0, + stops: 0 + }, + waitBeforeMinutes: 75 + }, + repo: 'fp:b9d71e86eeaf', + run: { + fid: 'fp:09f1bde5b92e', + issue: 'fp:c1d6837387db', + n: 2, + parentSha: 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb', + parentShas: [ + '0123456789abcdef0123456789abcdef01234567', + 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb' + ] + }, + scan: { + afterEnd: 0, + rows: 8, + settled: true + }, + schema: 3, + steps: { + byStep: { + 'build-challenge': { + activeMinutes: null, + n: 1, + totalMinutes: 10 + }, + 'build-challenge-reconcile': { + activeMinutes: null, + n: 1, + totalMinutes: 5 + }, + 'build-close-workflow': { + activeMinutes: null, + n: 1, + totalMinutes: 2 + }, + 'build-plan-gaps-remediate': { + activeMinutes: null, + n: 1, + totalMinutes: 10 + }, + 'build-plan-verify': { + activeMinutes: null, + n: 2, + totalMinutes: 20 + } + }, + total: { + activeMinutes: null, + n: 6, + totalMinutes: 47 + } + }, + summary: 'First sentence.\rSecond line.', + time: { + activeFrom: null, + activeMinutes: null, + end: 1792392720000, + lastActivity: 1792392720000, + start: 1792389600000, + totalMinutes: 52 + }, + ts: 1796096446192, + usage: null + } ] |

## Gaps

None.

## Lint output — `.bkit/core/engine/ledgers/telemetry.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/ledgers/telemetry.test.ts

Found 0 warnings and 0 errors.
Finished in 175ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/ledgers/telemetry.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/ledgers/telemetry.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts (307 tests | 2 failed) 171ms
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
   ✓ severity — per-kind requirement + closed enum (61)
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
     ✓ DEFERRAL_REASONS is exactly the four justifications, low-severity and the adjudicator verdict 0ms
     ✓ accepts deferral reason "scope-declared" 0ms
     ✓ accepts deferral reason "hard-blocked" 0ms
     ✓ accepts deferral reason "needs-decision" 0ms
     ✓ accepts deferral reason "own-cycle" 0ms
     ✓ accepts deferral reason "low-severity" 0ms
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
     ✓ the triaged kinds' examples carry severity and references 0ms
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
     ✓ resolves the slug from a repo's origin remote 26ms
     ✓ returns empty for a git repo with no origin remote 13ms
     ✓ returns empty for a directory that is not a git repo 4ms
   ✓ resolveGitSha — parentSha must be a real SHA before it reaches a row (7)
     ✓ resolves a rev to a hex SHA the grader's guard accepts 5ms
     ✓ never returns the rev it was given 5ms
     ✓ gives DIFFERENT SHAs for different revs — so identity cannot collapse runs 9ms
     ✓ returns empty for unresolvable "no-such-rev" 4ms
     ✓ returns empty for unresolvable "HEAD~99999" 4ms
     ✓ returns empty for unresolvable "" 4ms
     ✓ returns empty outside a git repo rather than throwing 4ms
   ✓ workflowTelemetry — ledger-health readout (no workflow) (5)
     ✓ names the unknown-version bucket instead of leaving it empty 1ms
     ✓ reports 0 malformed as a single 0 when nothing is malformed 1ms
     ✓ counts malformed lines by parsing, not by regex 1ms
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
   ✓ outcome — shape and inline-jq parity (7)
     ✓ close-gate-shaped outcome validates successfully 0ms
     ✓ validate refuses plan.source brief on write 0ms
     ✓ accepts held in outcome and run endings 0ms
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
     ✓ emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP 13ms
     ✓ surfaces malformedLineCount from hot file 1ms
   ✓ workflowTelemetry — per-workflow summary signals (2)
     ✓ produces lines with rowCount, malformed, and per-version counts 0ms
     ✓ emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded 11ms
   ✓ workflowTelemetry — this-run vs med·5 baseline (7)
     ✓ shows THIS run's values against med·5 of the previous same-workflow runs 1ms
     ✓ workflowTelemetry splits the baseline on converted 1ms
     ✓ shows an ending row for a held close 1ms
     ✓ prints — for the baseline until at least 3 prior runs exist 1ms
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
     ✓ run: every schema-1 field lands in its block, and the totals hold 0ms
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
   ✓ totals — validate refuses a total that does not match its parts (22)
     ✓ lines.total.added = code + tests + docs 0ms
     ✓ lines.total.deleted = code + tests + docs 0ms
     ✓ lines.total.files = code + tests + docs 0ms
     ✓ lines.total.changed = added + deleted 0ms
     ✓ time.totalMinutes = end - start, within 0.1 0ms
     ✓ chat time.activeMinutes = the sum of time.spans 0ms
     ✓ usage.*.tokens.read = input + cacheWrite + cacheRead 0ms
     ✓ usage.total.turns / tokens = the sum of usage.byModel 0ms
     ✓ usage.total.compactions = usage.main + every agent's usage 0ms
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
   ❯ summary validation across all 11 kinds and legacy read tolerance (2)
     × validate requires a single-line non-empty summary across all 11 kinds with no length cap 5ms
     × older rows without summary remain readable through parse fold and queryLedger 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/ledgers/telemetry.test.ts > summary validation across all 11 kinds and legacy read tolerance > validate requires a single-line non-empty summary across all 11 kinds with no length cap
AssertionError: expected { ok: true } to deeply equal { ok: false, …(1) }

- Expected
+ Received

  {
-   "ok": false,
-   "reason": StringContaining "summary",
+   "ok": true,
  }

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts:3231:45
    3229|       });
    3230|
    3231|       expect(validate(withoutSummary(row))).toEqual({
       |                                             ^
    3232|         ok: false,
    3233|         reason: expect.stringContaining("summary"),

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/ledgers/telemetry.test.ts > summary validation across all 11 kinds and legacy read tolerance > older rows without summary remain readable through parse fold and queryLedger
AssertionError: expected { ok: true } to deeply equal { ok: false, …(1) }

- Expected
+ Received

  {
-   "ok": false,
-   "reason": StringContaining "summary",
+   "ok": true,
  }

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts:3297:32
    3295|
    3296|     for (const legacy of legacyRows) {
    3297|       expect(validate(legacy)).toEqual({
       |                                ^
    3298|         ok: false,
    3299|         reason: expect.stringContaining("summary"),

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 305 passed (307)
   Start at  13:40:26
   Duration  275ms (tests 81%, import 7%, setup 7%, transform 4%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-FXaoQf/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/comply.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/comply.test.ts

Found 0 warnings and 0 errors.
Finished in 93ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/comply.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/comply.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good

 ❯ .bkit/core/engine/commands/comply.test.ts (45 tests | 1 failed) 680ms
   ✓ ruleNoMirrorEdit (9)
     ✓ returns null when no mirror paths are in the diff 1ms
     ✓ flags a .claude/agents/ edit 0ms
     ✓ flags a .cursor/commands/ edit 0ms
     ✓ flags a .opencode/agents/ edit 0ms
     ✓ does NOT flag .claude/hooks/ (not a mirror dir) 0ms
     ✓ does NOT flag .claude/settings.json 0ms
     ✓ returns null on empty diff 0ms
     ✓ is deterministic — same inputs yield same output 0ms
     ✓ includes ALL mirrored paths in evidence 0ms
   ✓ ruleSkipCiNotHead (5)
     ✓ returns null for non-ship phases (design) 0ms
     ✓ returns null for non-ship phases (build) 0ms
     ✓ returns null for ship phase when HEAD has no [skip ci] 0ms
     ✓ flags ship phase when HEAD carries [skip ci] 0ms
     ✓ is deterministic — same inputs yield same output 0ms
   ✓ runGrader (6)
     ✓ returns empty violations when all rules pass 0ms
     ✓ flags no-mirror-edit when a mirror path is in the diff 0ms
     ✓ flags skip-ci-not-head for ship phase with [skip ci] HEAD 0ms
     ✓ can return multiple violations in one run 0ms
     ✓ is deterministic — same inputs always yield same violations 0ms
     ✓ returns empty array on grader internal error (fail-open) 0ms
   ❯ buildComplianceRows (9)
     ✓ emits one row per rule (no-mirror-edit + skip-ci-not-head = 2) 0ms
     ✓ every row carries kind:'compliance' 0ms
     ✓ rows leave the top section ledgers append fills (schema, ts, repo, bkit) unset 0ms
     ✓ failing violation produces verdict:'fail' row for that rule 0ms
     ✓ passing rule produces verdict:'pass' row with no evidence 0ms
     ✓ rows carry the workflow and step in by 0ms
     ✓ rows carry run.parentSha 0ms
     ✓ JSON.stringify of each row is valid NDJSON line (no newlines inside) 0ms
     × buildComplianceRows writes a one-sentence summary per rule row 4ms
   ✓ formatComplianceSummary (4)
     ✓ returns empty string when no violations 0ms
     ✓ contains rule ID in the summary text 0ms
     ✓ marks the summary as advisory (never blocks) 0ms
     ✓ contains Compliance Violations header 0ms
   ✓ appendComplianceRows (5)
     ✓ appends one NDJSON line per row to .bkit/stats.jsonl, with the top section filled 23ms
     ✓ appends to an existing file rather than truncating it 14ms
     ✓ writes nothing and returns false when rows is empty 1ms
     ✓ fails open: logs and does not throw when the write target is invalid 1ms
     ✓ fails open on a row ledgers append refuses, writing nothing 9ms
   ✓ gradeCompliance — the grade bkit workflows close runs before its report (7)
     ✓ appends one compliance row per rule and returns the violations 66ms
     ✓ stamps HEAD as run.parentSha and close-gate as by.step by default 63ms
     ✓ stamps the given run's parentSha and step, so the rows join the close's other rows 57ms
     ✓ with a squash sha, grades from the squash's parent so earlier feature commits count 162ms
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 147ms
     ✓ passes every rule on a clean head 63ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 66ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/comply.test.ts > buildComplianceRows > buildComplianceRows writes a one-sentence summary per rule row
AssertionError: expected { kind: 'compliance', …(3) } to match object { summary: StringMatching{…} }
(10 matching properties omitted from actual)

- Expected
+ Received

  {
-   "summary": StringMatching /^\S[^\r\n]*$/,
+   "by": {
+     "step": "build-close-workflow",
+     "workflow": "build",
+   },
+   "kind": "compliance",
+   "rule": {
+     "evidence": ".claude/agents/bkit-design.md",
+     "id": "no-mirror-edit",
+     "verdict": "fail",
+   },
+   "run": {
+     "parentSha": "abc1234",
+   },
  }

 ❯ .bkit/core/engine/commands/comply.test.ts:316:23
    314|     const skipCiRow = rows.find((r) => r.rule.id === "skip-ci-not-head…
    315|
    316|     expect(mirrorRow).toMatchObject({
       |                       ^
    317|       summary: expect.stringMatching(/^\S[^\r\n]*$/),
    318|     });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 44 passed (45)
   Start at  13:40:27
   Duration  795ms (tests 92%, import 3%, transform 3%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-eiWenp/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/run-facts.test.ts

Found 0 warnings and 0 errors.
Finished in 79ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/run-facts.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts (55 tests | 1 failed) 1479ms
   ✓ lineClass (1)
     ✓ splits changed files into code, tests and docs 1ms
   ✓ timeBlock / minutesOf (1)
     ✓ is start to end in minutes, to one decimal 0ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 74ms
     ✓ counts deleted lines into changed 84ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 147ms
     ✓ is null when first is not an ancestor of last, or either is missing 111ms
     ✓ is all zero for an empty range 40ms
   ✓ runStatusRows / stepsBlock / ciList (12)
     ✓ takes the workflow's rows from its start on, in time order 0ms
     ✓ leaves out engine-action rows (they carry no workflow) 1ms
     ✓ counts each step's rows and the minutes since the row before each; total = sum of byStep 0ms
     ✓ leaves a run's step minutes unchanged when journal rows land between step rows 0ms
     ✓ leaves a run's step minutes unchanged when a run-commits row lands between step rows 0ms
     ✓ starts a step clock at the previous step row, not at an invocation row 0ms
     ✓ starts a step clock at the previous step row, not at a ci-handoff row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-rejected row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-candidate row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-succeeded row 0ms
     ✓ is empty when the run has only its start row 0ms
     ✓ lists every close step's CI dispatch, in order, with outcome as status 0ms
   ✓ planBlock (6)
     ✓ counts task headings, not every `- [` line: sub-step checkboxes are not tasks 2ms
     ✓ planBlock reports converted when a convert row exists 1ms
     ✓ planBlock reads groups from the plan 1ms
     ✓ reads per task its Test first tests and distinct test files; null for a task without the field 1ms
     ✓ planTasks counts tasks per group 0ms
     ✓ is undefined when the feature has no plan file 1ms
   ✓ buildBlock (6)
     ✓ reads every verify and gaps-remediate round, the last holistic and challenge, and the red-test runs 1ms
     ✓ buildBlock keys verify attempts by group 0ms
     ✓ its totals match their parts: findings total = the four severities, redTests = the build-tests-red rows 1ms
     ✓ carries the latest challenge size gate on the challenge block 0ms
     ✓ counts challenge findings from appended tasks 0ms
     ✓ counts findings once the merge ran; empty without the build's steps 1ms
   ❯ restateOutcome (4)
     ✓ appends the run's outcome again with the dispatch added to ci; it supersedes the close's 28ms
     ✓ ending is close-failed when the dispatch is unresolved 26ms
     ✓ is logged and returns false with no workflow-done row carrying parentSha, or no outcome row for it 14ms
     × restateOutcome writes an updated summary and handles older summaryless outcome rows 26ms
   ✓ agentContextBlock (15)
     ✓ per agent type: the largest context of any of its subagents and how many ran 2ms
     ✓ leaves out model calls outside the run, synthetic messages and malformed lines 2ms
     ✓ context block counts calls by their own time across the run's chats 2ms
     ✓ a chat fingerprint is fp: and the first 12 hex of sha256 of `<platform>:<id>` 0ms
     ✓ runChats: the run's session fingerprints, each once, in row order 0ms
     ✓ stepsBlock skips session and owner rows when timing a step 0ms
     ✓ stepsBlock times a gate step across its test-run rows 0ms
     ✓ a subagent without a meta file counts as `unknown` 1ms
     ✓ undefined, never a throw, without a session id, a transcript or a subagent in the run 2ms
     ✓ undefined, never a throw, when a folder cannot be read 1ms
     ✓ the block passes outcome-row validation 1ms
     ✓ hostChat identifies antigravity conversation from ANTIGRAVITY_CONVERSATION_ID 0ms
     ✓ agentContextBlock reads peak tokens from antigravity 2.0 transcript.jsonl 3ms
     ✓ antigravity transcripts handle partial fields, missing files and invalid brain entries 1ms
     ✓ agentContextBlock falls back to recorded session rows on cross-host close when closing host has no calls 5ms
   ✓ claudeTranscripts (1)
     ✓ reads the session id from CLAUDE_CODE_SESSION_ID and the dir from CLAUDE_CONFIG_DIR 0ms
   ✓ antigravityTranscripts (1)
     ✓ reads ANTIGRAVITY_CONVERSATION_ID and falls back to ~/.gemini/antigravity 0ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 893ms
   ✓ planFiles (2)
     ✓ a single plan is the plan file 1ms
     ✓ reads only the plan file, never {FID}-plan-N.md files; none without it 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > restateOutcome > restateOutcome writes an updated summary and handles older summaryless outcome rows
AssertionError: expected 'Initial build close outcome before CI…' not to be 'Initial build close outcome before CI…' // Object.is equality
 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:712:38
    710|     expect(logA).toEqual([]);
    711|     const restatedA = readRows(statsA).at(-1)!;
    712|     expect(restatedA["summary"]).not.toBe(initialSummary);
       |                                      ^
    713|     expect(restatedA).toMatchObject({
    714|       ending: "close-failed",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 54 passed (55)
   Start at  13:40:28
   Duration  1.68s (tests 91%, import 4%, transform 3%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-XgtknB/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/ledgers.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/ledgers.test.ts

Found 0 warnings and 0 errors.
Finished in 77ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/ledgers.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/ledgers.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts (151 tests | 3 failed) 8308ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 108ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 96ms
     ✓ brand-new untracked ledger is staged and committed 86ms
     ✓ unmatched plan-logs glob does not abort the sweep of other ledgers 85ms
     ✓ path containing a space is staged and committed 88ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 81ms
     ✓ staging failure: exit 4 and no commit is created, no false success 68ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 94ms
     ✓ a --fid that climbs out of the log folder is refused and commits nothing 50ms
     ✓ a --month that is not six digits is refused and commits nothing 48ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 100ms
     ✓ empty pathspec list: exit 6, and an unrelated staged file is not swept into a commit 71ms
     ✓ empty pathspec list under commit-allow-empty also exits 6, no commit created 63ms
     ✓ --mode=stage stages the sweep but creates no commit 73ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 217ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 124ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 122ms
     ✓ scope=pr refuses to commit on main (exit 12) with nothing committed 67ms
     ✓ scope=pr refuses to commit on dev (exit 12) with nothing committed 67ms
     ✓ scope=pr refuses to commit on a detached HEAD (exit 12) with nothing committed 68ms
     ✓ usage error ["--scope=wide","--mode=commit","--message=m"] exits 2 20ms
     ✓ usage error ["--scope=core","--mode=push","--message=m"] exits 2 18ms
     ✓ usage error ["--scope=core","--mode=commit"] exits 2 19ms
     ✓ root that is not a directory or not a repo exits 3 4ms
     ✓ --root defaults to the working directory 76ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 113ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 107ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 105ms
   ✓ bkit ledgers commit --path (5)
     ✓ commits the named path alone, leaving every other change in the tree 96ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 68ms
     ✓ refuses --path with --mode=stage or --stage-tracked-updates 38ms
     ✓ a path outside the checkout exits 6 with nothing committed 58ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 104ms
   ✓ commitOwnSet (1)
     ✓ refuses a gitignored path in the set instead of letting git fail opaquely 51ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 160ms
     ✓ --path records its commit on the run's record, like every other commit mode 134ms
     ✓ a recorded ledger commits only the rows the run appended 197ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 231ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 201ms
     ✓ commitBookkeeping refuses when a recorded path changed 115ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 146ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 160ms
     ✓ under --mode=commit counts the squashed paths as something to commit 146ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 90ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ does nothing when only untracked files are present 60ms
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 93ms
     ✓ a dirty tree with no bookkeeping at all is nothing to commit, not exit 6 70ms
   ✓ bkit ledgers union (union-ledgers) (6)
     ✓ merges rows append-only without duplicating existing ones 53ms
     ✓ an unmatched glob in src does not abort; exits 0 with nothing unioned 41ms
     ✓ never carries .bkit/issues.jsonl (a pre-merge SHIPPED row must not reach dev) 45ms
     ✓ carries untracked ledgers too 43ms
     ✓ keeps rows on separate lines when the destination has no final newline 46ms
     ✓ src that is not a git repo exits 3 4ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 91ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 117ms
     ✓ a source file in the range: exit 7, path listed 87ms
     ✓ only-bookkeeping refuses a wildcard or climbing --fid instead of passing a source change 62ms
     ✓ only-bookkeeping refuses --month=* from the command line 62ms
     ✓ another FID's plan file in the range: exit 7 84ms
     ✓ from not an ancestor of to: exit 7 74ms
     ✓ unknown commit exits 3; a missing flag exits 2 50ms
   ✓ bookPathspecs (2)
     ✓ grows core -> full -> pr 0ms
     ✓ appends the repo's extra bookkeeping paths as :(glob) pathspecs under pr only 0ms
   ✓ bookPathspecs — frozen bookkeeping allow-list (1)
     ✓ scope=pr reaches every frozen entry, the FID log dir, and the docs/*.jsonl ledger glob 0ms
   ❯ bkit ledgers append (25)
     ✓ append mints ts and fills the top section: schema, repo and bkit.version 48ms
     ✓ append keeps a row's own repo 33ms
     ✓ append refuses a supplied ts 26ms
     ✓ append refuses a supplied schema or bkit 31ms
     ✓ append refuses a flat top-level field the top section moved into by 24ms
     ✓ append writes nothing when one row is invalid 26ms
     ✓ append refuses a row whose kind is not the ledger's 22ms
     ✓ append --ledger=stats takes compliance, counter and outcome rows 50ms
     ✓ append --ledger=stats refuses another kind, a non-closing writer, and a total that does not match its parts 38ms
     ✓ append bumps a round-second mint 34ms
     ✓ append refuses an empty rows file 18ms
     ✓ append refuses an unknown or issues ledger 17ms
     ✓ append refuses a writer not listed for the kind 48ms
     ✓ append starts a new line when the ledger lacks its final newline 32ms
     ✓ append creates the ledger and its directory 36ms
     ✓ append stamps a keyed row's first write firstTs = ts, updates = 1 31ms
     ✓ append carries firstTs forward and counts updates, across calls and within one batch 48ms
     ✓ append replaces a supplied firstTs / updates with the computed values 34ms
     ✓ append continues the count from a compacted winner 34ms
     ✓ append leaves rows outside the five keyed-ledger kinds without firstTs / updates 34ms
     ✓ append writes status OPEN on a friction row given none 33ms
     ✓ append writes status OPEN on a deferral row given none 33ms
     ✓ append writes status OPEN on a failure row given none 32ms
     ✓ append keeps a given status next to a defaulted one 33ms
     × append refuses missing or blank summary across all append ledgers and accepts long summaries 66ms
   ✓ bkit ledgers compact (5)
     ✓ compacts every keyed ledger by default and reports per-ledger counts 21ms
     ✓ --ledger narrows the run to one ledger 5ms
     ✓ --dry-run counts without writing 4ms
     ✓ a second run changes nothing 9ms
     ✓ refuses an unknown --ledger with a usage error 0ms
   ✓ bkit ledgers findings (7)
     ✓ prints the totals and the ledger rows from a report 6ms
     ✓ prints zero totals and no ledger rows for a report with no findings 0ms
     ✓ lands a finding on an open row another workflow wrote, keeping that row's fields 1ms
     ✓ keeps the other row's severity when the audit rates the finding lower 1ms
     ✓ replaces its own earlier note on another workflow's row, never stacking a second one 0ms
     ✓ refuses a Key that names no row of the failures ledger, naming the finding's ID 0ms
     ✓ refuses a Key that names a closed row 1ms
   ✓ bkit ledgers check (12)
     ✓ passes when every key on the Ledger rows line has a decision or deferral row 1ms
     ✓ names the keys no row carries and exits EXIT_ROWS_MISSING 1ms
     ✓ passes on None 1ms
     ✓ refuses a plan with no Ledger rows line or an unfilled one 1ms
     ✓ reads bare keys, and a trailing full stop is not part of a key 1ms
     ✓ names a bare key no row carries and exits EXIT_ROWS_MISSING 0ms
     ✓ reads every entry of a line that mixes backticked and bare keys 1ms
     ✓ keeps PENDING, an empty value and the template's bracketed text unfilled 1ms
     ✓ keeps a line unfilled when a prose entry sits next to a backticked key 1ms
     ✓ keeps a line unfilled when an entry holds a backtick but no backticked key 1ms
     ✓ reads a backticked key with a note in round brackets in the same entry 1ms
     ✓ keeps a sentence of prose unfilled 1ms
   ❯ bkit ledgers triage (12)
     ✓ triage keeps a low-severity deferral exempt 41ms
     ✓ triage keeps an own-cycle deferral exempt 39ms
     ✓ triage marks an unjustified deferral lazy 56ms
     ✓ triage writes an unjustified row with a minted ts 54ms
     ✓ triage writes no row for a closed deferral 39ms
     ✓ triage reports an adjudicated unjustified row outside exempt 39ms
     ✓ triage ignores another feature's deferral rows 58ms
     ✓ triage writes nothing when the FID has no deferral row 38ms
     ✓ triage refuses a plan with no task blocks 57ms
     ✓ triage refuses a plan whose task blocks do not parse 57ms
     ✓ triage marks a scope-declared row whose only declaration is itself lazy 51ms
     × triage backfills summary when adjudicating an older summaryless deferral row 54ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 152ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 99ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 186ms
     ✓ lands a standalone corrected candidate and reports the spend 78ms
     ✓ the correction-events file has mode 0600 81ms
     ✓ a correction-events file left at 0644 is 0600 after a corrected append 78ms
     ✓ issues the same operation for rows whose keys are reordered 77ms
   ❯ bkit ledgers query (8)
     ✓ pages canonical winners with diagnostics and rejects stale cursors 19ms
     ✓ query --brief lists each winner as key, status and summary only; --key still prints the whole row 19ms
     ✓ query --brief leaves out a field the stored row does not carry 18ms
     ✓ query --brief lists a row that has no summary by the start of its description, never blank 17ms
     ✓ query --status=OPEN returns a deferral winner that has no status, printed as stored 18ms
     ✓ a negative --cursor offset is refused 18ms
     ✓ marks a page with a next cursor as not clean 19ms
     × query brief lists issues and stats ledgers including older summaryless rows and opens stats rows by key 17ms
   ✓ bkit ledgers append --operation (6)
     ✓ returns durable append receipt and permits a deliberate same-key update 54ms
     ✓ a replayed operation whose rows are gone is not reported as recorded 38ms
     ✓ a replayed operation whose rows a rebase moved is still reported as recorded 38ms
     ✓ a replayed operation whose rows are gone says it was recorded and must not be retried under a new id 41ms
     ✓ keeps ledger operation intents and receipts out of committed book paths 118ms
     ✓ refuses --issue-operation without an invocation or beside --operation, writing nothing 28ms
   ✓ parked run commits (3)
     ✓ round-trips the record's start, commits and pushed list for its workflow 51ms
     ✓ reads null for a missing file, another workflow, an unreadable file and a bad fid 61ms
     ✓ is invisible to the record listing and removes by fid 63ms
   ✓ the bookkeeping sinks check month and fid for every caller (2)
     ✓ checkOnlyBookkeeping refuses a climbing fid from any caller 58ms
     ✓ commitBookkeeping refuses a climbing fid from any caller 48ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/ledgers.test.ts > bkit ledgers append > append refuses missing or blank summary across all append ledgers and accepts long summaries
AssertionError: expected +0 to be 8 // Object.is equality

- Expected
+ Received

- 8
+ 0

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts:1699:28
    1697|       const missingRepo = repo();
    1698|       const missing = await append(missingRepo, c.ledger, [c.row]);
    1699|       expect(missing.code).toBe(EXIT_ROW_REFUSED);
       |                            ^
    1700|       expect(missing.err).toContain("summary");
    1701|       expect(fs.existsSync(path.join(missingRepo, c.file))).toBe(false…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/ledgers.test.ts > bkit ledgers triage > triage backfills summary when adjudicating an older summaryless deferral row
AssertionError: expected { schema: 3, ts: 1796096438256, …(15) } to match object { key: '701-legacy-guard', …(3) }
(17 matching properties omitted from actual)

- Expected
+ Received

  {
    "key": "701-legacy-guard",
    "reason": "unjustified",
    "status": "TRIAGED",
-   "summary": StringMatching /^\S[^\r\n]*$/,
  }

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts:2432:22
    2430|     expect(wrote).toHaveLength(3);
    2431|
    2432|     expect(wrote[0]).toMatchObject({
       |                      ^
    2433|       key: "701-legacy-guard",
    2434|       reason: "unjustified",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/ledgers.test.ts > bkit ledgers query > query brief lists issues and stats ledgers including older summaryless rows and opens stats rows by key
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts:3105:30
    3103|
    3104|     const issuesBrief = await run(r, ["query", `--root=${r}`, "--ledge…
    3105|     expect(issuesBrief.code).toBe(0);
       |                              ^
    3106|     expect(issuesBrief.json.file).toBe(".bkit/issues.jsonl");
    3107|     expect(issuesBrief.json.rows).toEqual([

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 148 passed (151)
   Start at  13:40:31
   Duration  8.51s (tests 98%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-OR4VPY/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/audit-report.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/audit-report.test.ts

Found 0 warnings and 0 errors.
Finished in 60ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/audit-report.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/audit-report.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good

 ❯ .bkit/core/engine/commands/workflow/audit-report.test.ts (8 tests | 1 failed) 7ms
   ✓ parseAuditReport (7)
     ✓ reads IDs, severities, titles and keys from the Findings table 2ms
     ✓ reads the key of a row another workflow wrote 0ms
     ✓ refuses a row with an empty key, naming its ID 0ms
     ✓ refuses a row with an empty severity, naming its ID 0ms
     ✓ reads a row whose Evidence cell holds a backslash 0ms
     ✓ reads a lone short None row as no finding 0ms
     ✓ refuses a row whose Location is not path:line, naming its ID 1ms
   ❯ auditLedgerRows (1)
     × auditLedgerRows backfills summary when carrying an older summaryless failure row 3ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/audit-report.test.ts > auditLedgerRows > auditLedgerRows backfills summary when carrying an older summaryless failure row
AssertionError: expected { kind: 'failure', …(5) } to match object { kind: 'failure', …(4) }
(2 matching properties omitted from actual)

- Expected
+ Received

  {
    "key": "1338-token",
    "kind": "failure",
    "severity": "HIGH",
    "status": "OPEN",
-   "summary": "Token logged in debug output",
  }

 ❯ .bkit/core/engine/commands/workflow/audit-report.test.ts:193:28
    191|     const carriedKept = rows.find((r) => r["key"] === "1340-kept")!;
    192|
    193|     expect(carriedMissing).toMatchObject({
       |                            ^
    194|       kind: "failure",
    195|       key: "1338-token",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  13:40:40
   Duration  93ms (setup 34%, import 22%, transform 22%, tests 19%, worker 4%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-SuSd3j/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/roadmap.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/roadmap.test.ts

Found 0 warnings and 0 errors.
Finished in 75ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/roadmap.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/roadmap.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good

 ❯ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests | 1 failed) 3248ms
   ✓ bkit roadmap fold (tests/roadmap-fold.bats) (27)
     ✓ row 5: bootstrap creates docs/roadmap.md with every marker block; notes-post is last 3ms
     ✓ row 1: projects each FID under its folded latest status 1ms
     ✓ row 2: deterministic, idempotent regenerate; a BUILT row survives a later fold 2ms
     ✓ row 3: SHIPPED moves to Shipped; ABANDONED hidden everywhere; a same-key append moves sections 1ms
     ✓ row 4: a malformed ledger is fail-open — exit 0, logged, board never blank 1ms
     ✓ row 4 (fixed): one malformed line skips only that row 1ms
     ✓ row 4b: absent ledger exits 0 and bootstraps the board, saying so 1ms
     ✓ row 6: consumer text above and below the marker blocks survives a regenerate 1ms
     ✓ notes: bootstrap brackets bkit and analysis with two notes blocks 1ms
     ✓ notes: a stray docs/tracker.jsonl renders no tracker block 1ms
     ✓ notes: user text in both notes blocks survives a regenerate exactly once 1ms
     ✓ notes: a board without notes markers gains them, keeping head, analysis and tail 2ms
     ✓ row 19: duplicate ledger lines fold to one row; a deleted board rebuilds identically 1ms
     ✓ row 23: Shipped caps at 10, newest first; a mid-ship FID stays in its active section 1ms
     ✓ Shipped ranks on shippedAt with a ts fallback; a backfill does not evict a recent ship 1ms
     ✓ row 25: self-heals a mangled marker pair without swallowing consumer text 1ms
     ✓ row 26: first fold over a hand-authored board keeps it in notes-post 1ms
     ✓ row 27: a board that already carries markers is NOT re-bootstrapped 1ms
     ✓ an unwritable board is fail-open: exit 0, written false 1ms
     ✓ --root points the fold at another checkout 1ms
     ✓ DEBUGGED rows land under Debug; a null summary falls back to the FID, an empty one stays empty 1ms
     ✓ whitespace-only notes and analysis bodies are re-seeded, not carried as blanks 1ms
     ✓ carries notes and analysis verbatim, keeps a custom title, and folds the tail under an existing notes-post body 1ms
     ✓ an empty board file and an empty ledger file still fold to a full board 1ms
     ✓ an end marker above its start marker loses no consumer line 1ms
     ✓ text after the last marker with no final newline is folded into notes-post 1ms
     ✓ a union merge's second refresh line is gone after the next fold 1ms
   ✓ project (2)
     ✓ orders legacy ISO-string ts rows instead of failing 0ms
     ✓ buckets in key order, the last row of equal ts winning 0ms
   ❯ bkit roadmap feature (7)
     ✓ appends the workflow's feature row and re-renders the board 7ms
     ✓ takes --status and --step, and re-appends a printed row verbatim with --row 6ms
     ✓ carries firstTs forward and counts updates from the feature's earlier rows 6ms
     ✓ refuses a missing fid, an unknown workflow without --status, and an invalid row 1ms
     ✓ is fail-open: an unwritable ledger is logged and the command still exits 0 5ms
     ✓ --strict exits 1 when the row did not land, 0 when it did 10ms
     × roadmap feature stamps summary on new feature rows and refuses summaryless row input 9ms
   ✓ bkit roadmap mirror (8)
     ✓ writes the row in the worktree, then commits and pushes the same row on dev 416ms
     ✓ lands the same docs/roadmap.md bytes on dev as it writes on the branch, a second apart 398ms
     ✓ appends the branch's row byte for byte on dev when dev lacks the feature's earlier rows 410ms
     ✓ never touches the main checkout and never pushes its local dev commits 433ms
     ✓ run from a checkout on dev writes the row once and mirrors nothing 131ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 420ms
     ✓ a refused dev push is logged, never fails the close 818ms
     ✓ an unreachable remote is logged, never fails the close 145ms
   ✓ related utilities line (1)
     ✓ roadmap header and audit-generate final message use the same words 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/roadmap.test.ts > bkit roadmap feature > roadmap feature stamps summary on new feature rows and refuses summaryless row input
AssertionError: expected { schema: 3, ts: 1796096441405, …(10) } to match object { kind: 'feature', …(3) }
(12 matching properties omitted from actual)

- Expected
+ Received

  {
    "key": "1102-summaries",
    "kind": "feature",
    "status": "BUILT",
-   "summary": StringMatching /^\S[^\r\n]*$/,
  }

 ❯ .bkit/core/engine/commands/workflow/roadmap.test.ts:660:30
    658|     const created = await feat(r, "--workflow=build", "--fid=1102-summ…
    659|     expect(created.code).toBe(0);
    660|     expect(created.json.row).toMatchObject({
       |                              ^
    661|       kind: "feature",
    662|       key: "1102-summaries",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 44 passed (45)
   Start at  13:40:41
   Duration  3.37s (tests 98%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-KbiIpU/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/ledgers/journal.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/ledgers/journal.test.ts

Found 0 warnings and 0 errors.
Finished in 64ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/ledgers/journal.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/ledgers/journal.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good

 ❯ .bkit/core/engine/ledgers/journal.test.ts (19 tests | 1 failed) 185ms
   ✓ shouldRecordFriction (1)
     ✓ writes no friction row for a declared routing exit 1ms
   ✓ frictionRow (3)
     ✓ never leaves by.step empty 14ms
     ✓ keeps the key under the identity-gated prune's truncation bound 0ms
     ✓ writes a friction row with no run object when parentSha is unresolvable 24ms
   ✓ pauseFrictionRow (2)
     ✓ pauseFrictionRow builds a valid human-confirm row keyed owner-pause/{workflow}.{reason} 9ms
     ✓ pauseFrictionRow keys a reasonless pause owner-pause/{workflow} and clips long keys 12ms
   ❯ appendFrictionRow (6)
     ✓ records a recurrence as an appended same-key row, and folds to the raised count 32ms
     ✓ reopens a CLOSED row that recurs, and keeps a TRIAGED one triaged 37ms
     ✓ finds the same-key row whatever the spacing of its key field 15ms
     ✓ keeps a row another writer appends while a recurrence is recorded, and reports the refusal 19ms
     ✓ returns a failed result instead of throwing when the row is refused 4ms
     × appendFrictionRow backfills summary while preserving triaged fields on an older summaryless winner 13ms
   ✓ engineCallRow (1)
     ✓ journals flag names only 0ms
   ✓ appendJournalRow (1)
     ✓ appends one status line and reports a failed write instead of throwing 0ms
   ✓ journalEnabled (1)
     ✓ writes no row when BKIT_ENGINE_JOURNAL is off 0ms
   ✓ launchedByGit (1)
     ✓ is true only when git exported GIT_EXEC_PATH 0ms
   ✓ rebasePaused (3)
     ✓ is true only while the git dir of the repo holding the path has a rebase in progress 1ms
     ✓ follows a worktree's .git file to its own git dir, absolute or relative 1ms
     ✓ is false outside any repo 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/ledgers/journal.test.ts > appendFrictionRow > appendFrictionRow backfills summary while preserving triaged fields on an older summaryless winner
AssertionError: expected { schema: 3, ts: 1796096445502, …(16) } to match object { …(7) }
(16 matching properties omitted from actual)

- Expected
+ Received

@@ -5,7 +5,6 @@
      "1102",
    ],
    "remediation": "Keep lock order in journal.ts.",
    "severity": "HIGH",
    "status": "TRIAGED",
-   "summary": "bkit workflows summary exited 9",
  }

 ❯ .bkit/core/engine/ledgers/journal.test.ts:253:18
    251|     expect(appendFrictionRow(root, incoming)).toMatchObject({ ok: true…
    252|     const last = JSON.parse(lines(root).at(-1)!) as Record<string, unk…
    253|     expect(last).toMatchObject({
       |                  ^
    254|       key: incoming["key"],
    255|       status: "TRIAGED",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 18 passed (19)
   Start at  13:40:45
   Duration  270ms (tests 87%, setup 7%, import 4%, transform 2%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-YRi1iE/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `scripts/harvest/bkit-harvest.test.mjs`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern scripts/harvest/bkit-harvest.test.mjs

Found 0 warnings and 0 errors.
Finished in 72ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `scripts/harvest/bkit-harvest.test.mjs`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs scripts/harvest/bkit-harvest.test.mjs

bkit-harvest
▶ bkit-harvest
  ✔ slugFromRemote reads ssh and https remotes (0.33625ms)
  ✔ bkitCalls finds real bkit commands, direct and through a B=…/bkit variable, and skips prose (0.523209ms)
  ✔ expandedCommand reads opencode's anchor and Cursor's command block (0.276ms)
  ✔ modelFamily gives one name per model across hosts (0.128792ms)
  ✔ versionAt is null before the first recorded version (0.058667ms)
  ✔ isoWeek puts a Sunday in the week that started the Monday before (6.834542ms)
  ✔ claude-code: one folded row per chat, with fingerprints and no prose (28.741375ms)
  ✔ a second scan appends nothing when the chats are unchanged (0.611709ms)
  ✔ a stored chat row without the split across runs is read again (1.814167ms)
  ✔ a resumed chat gets a new row with the same key; nothing is rewritten (1.251917ms)
  ✔ a chat changed inside the settle window is written as open, then again once settled (2.555125ms)
  ✔ codex: $bkit-build, parentSha, failed command, duplicate token event, subagent folded in (2.284042ms)
  ✔ codex: a zstd-compressed rollout is read like a plain one (2.125542ms)
  ✔ rescan re-reads a counted chat and appends a row only when the result changed (2.345625ms)
  ✔ codex: a guardian reviewer subagent is named codex-guardian and its tokens count (1.649708ms)
  ✔ chatClass leaves host reviewer agents out of the bkit-or-other agent count (0.102583ms)
  ✔ opencode: expanded command, exit code, subagent, fork counts only its own messages (4.399541ms)
  ✔ cursor: no token counts, command block, MCP naming, rejected call, subagent, archived transcript (5.303375ms)
  ✔ antigravity: tokens per model call, exit code, and the host folder is left untouched (2.515042ms)
  ✔ the report resolves names, links the chat to its outcome row exactly, and breaks down by platform and model (2.477667ms)
  ✔ toolMix counts each host's tool names and the shell commands by what they did (0.07275ms)
  ✔ a workflow named only in the host's summary keeps the issue but is not a workflow run (0.123291ms)
  ✔ planTasks reads both task shapes, `;` and bulleted Test first, and n/a (0.238459ms)
  ✔ splitRuns keeps a close step written after the end row in its run (1.39ms)
  ✔ endingOf: a failure only at close is close-failed; a later close that starts CI is done (0.105125ms)
  ✔ derives held from a workflow-done row ending held (0.0275ms)
  ✔ keeps a normal done run as done (0.027459ms)
  ✔ counts held runs in the workflow report (1.231917ms)
  ✔ scan appends one run row per finished run, with fingerprints and no FID text (8.115167ms)
  ✔ a run without an end row is written as open, then settles as stopped or paused (23.546666ms)
  ✔ the report shows token types, agents, features, the verify loop, plan shape and step minutes (1.349208ms)
  ✔ the plan shape report reads a group plan (0.636041ms)
  ✔ active spans end at a gap over 5 minutes, and subagent events fill the main chat's wait (0.142792ms)
  ✔ a run's active minutes come from its issue's chats, per step, and a newly counted chat re-counts it (20.803542ms)
  ✔ a run's parentSha is its last workflow-done row's, else its last close step's, else null (0.357792ms)
  ✔ runLines counts the run's own commits by code, tests and docs, leaving out merged-in work and plans (179.352208ms)
  ✔ testOrderGaps reads the current and the older report format, and only the round's own gaps (0.071875ms)
  ✔ plan shape stores every task's numbers and judges none; the reason is the check's own (0.751292ms)
  ✔ plan marker and fence regexes are the TS parser's (0.147125ms)
  ✔ buildFacts keys verify rounds by group (0.198333ms)
  ✔ buildFacts still reads an old subPlan run (0.154959ms)
  ✔ the build verify report groups rounds by group, and an old run's by sub-plan (0.783292ms)
  ✔ planShape reads groups (0.453292ms)
  ✔ planShape still reads an old sub-plan run (0.460375ms)
  ✔ the report lists open runs, marked, and leaves them out of the medians (0.579709ms)
  ✔ validateTotals accepts every row the scans wrote (0.21775ms)
  ✔ validateTotals refuses each kind of mismatched total (3.019916ms)
  ✔ the writer skips a row that fails validateTotals and says why (0.297167ms)
  ✔ normalize maps a schema-1 chat row into the schema-3 shape (0.262292ms)
  ✔ a schema-2 chat row reads with context names (0.070375ms)
  ✔ normalize maps a schema-1 run row, its plan and build facts (0.227542ms)
  ✔ normalize puts an opencode chat's bash categories on its lowercase bash tool (0.058208ms)
  ✔ normalize sums a chat's total tokens from its models, as a fresh scan writes them (0.05425ms)
  ✔ normalize leaves null by fields out and always gives an outcome its ledgers (0.03875ms)
  ✔ normalize maps schema-1 outcome, counter and compliance rows (0.124ms)
  ✔ the report renders a ledger that mixes schema-1 and schema-2 rows of every kind (0.774875ms)
  ✔ outcome readers keep only the newest row per repo, workflow and parentSha (0.185917ms)
  ✔ the run check pairs outcome rows with run rows on parentSha, per repo (0.223917ms)
  ✔ outcome readers keep a direct chat's outcome rows apart from workflow rows (0.08775ms)
  ✔ workflow starts: a Claude slash command names its issue as #N, N, URL or branch (0.177791ms)
  ✔ workflow starts: a start that names a PR, a CI run or nothing is a run with no issue (0.097209ms)
  ✔ workflow starts: a Codex skill link anywhere in the prompt, one entry per link (0.076875ms)
  ✔ workflow starts: a typed command anywhere in the prompt, with $ or / (0.235958ms)
  ✔ workflow starts: prose that names a workflow is not a start (0.03075ms)
  ✔ workflow starts: a Skill tool call names a workflow, with or without a plugin prefix (0.1155ms)
  ✔ a chat that started a workflow with no issue still counts as running it (0.107ms)
  ✔ run usage splits one chat by turn time (0.312375ms)
  ✔ agent instance records context at turn 10 (0.084792ms)
  ✔ plan reads count full and partial (0.255208ms)
  ✔ run row records owner waits and stops (0.575334ms)
  ✔ MARK_ROWS is the engine's (0.127792ms)
  ✔ report shows per-run tokens and owner waits (0.557833ms)
  ✖ chatRow and runRows stamp privacy-safe one-sentence summaries (0.473209ms)
  ✖ writableRows skips a chat or run row missing a summary (6.56275ms)
✖ bkit-harvest (371.105125ms)
ℹ tests 75
ℹ suites 0
ℹ pass 72
ℹ fail 3
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 407.625042

✖ failing tests:

test at scripts/harvest/bkit-harvest.test.mjs:95:8
✖ chatRow and runRows stamp privacy-safe one-sentence summaries (0.473209ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  + actual - expected
  
  + 'undefined'
  - 'string'
  
      at TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good/scripts/harvest/bkit-harvest.test.mjs:3306:12)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at TestContext.test (node:internal/test_runner/test:380:20)
      at test (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good/scripts/harvest/bkit-harvest.test.mjs:95:8)
      at file:///Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good/scripts/harvest/bkit-harvest.test.mjs:3269:7
      at process.processTicksAndRejections (node:internal/process/task_queues:104:5) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: 'undefined',
    expected: 'string',
    operator: 'strictEqual',
    diff: 'simple'
  }

test at scripts/harvest/bkit-harvest.test.mjs:95:8
✖ writableRows skips a chat or run row missing a summary (6.56275ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal:
  + actual - expected
  ... Skipped lines
  
    [
      {
        agents: {
          byAgent: {
            'bkit-plan-generate': {
  ...
      {
  +     agents: {
  +       byAgent: {
  +         'bkit-plan-generate': {
  +           errors: 0,
  +           instances: [
  +             {
  +               contextAt10: null,
  +               contextPeak: 2000,
  +               turns: 1
  +             }
  +           ],
  +           mix: {
  +             edit: 0,
  +             grep: 0,
  +             read: 1,
  +             serena: 0,
  +             shellList: 0,
  +             shellRead: 0,
  +             tests: 0
  +           },
  +           n: 1,
  +           planReads: {
  +             full: 0,
  +             partial: 0
  +           },
  +           usage: {
  +             compactions: 0,
  +             context: {
  +               peak: 2000
  +             },
  +             tokens: {
  +               cacheRead: 1990,
  +               cacheWrite: 0,
  +               input: 10,
  +               output: 5,
  +               outputEst: 7,
  +               read: 2000
  +             },
  +             turns: 1
  +           }
  +         }
  +       },
  +       total: {
  +         errors: 0,
  +         n: 1
  +       }
  +     },
        bkit: {
  +       cli: {
  +         byVerb: {
  +           'workflows close': 1
  +         },
  +         total: 1
  +       },
  +       prompts: [
  +         'plan'
  +       ],
          version: '5.5.1',
  +       versionSource: 'repo-history',
  +       via: [
  +         'command',
  +         'subagent'
  +       ],
  +       workflows: [
  +         'plan'
  +       ]
        },
  +     by: {
  +       step: 'scan',
  +       workflow: 'chat-stats'
  +     },
  +     effort: {
  +       '?': 4
  +     },
  +     issue: {
  +       all: [
  +         'fp:c1d6837387db'
  +       ],
  +       id: 'fp:c1d6837387db',
  +       mentioned: [
  +         'fp:178107b0b864'
  +       ],
  +       source: 'command'
  +     },
  +     key: 'claude-code:11111111-2222-3333-4444-555555555555',
  +     kind: 'chat',
  +     repo: 'fp:b9d71e86eeaf',
  +     run: {
  +       parentShas: [
  +         'd3187b9daa21f7652a4d85f3c89aae040280b72b'
  +       ]
  +     },
  +     scan: {
  +       bytes: 2408,
  +       files: 2,
  +       settled: true,
  +       tokensRecorded: true
  +     },
  +     schema: 3,
  +     session: {
  +       entrypoint: null,
  +       hostVersion: '2.1.0',
  +       id: '11111111-2222-3333-4444-555555555555',
  +       platform: 'claude-code',
  +       prompts: 1
  +     },
  +     time: {
  +       activeMinutes: 6,
  +       end: 1792373400000,
  +       lastActivity: 1795837246164,
  +       spans: [
  +         [
  +           1792371600000,
  +           1792371960000
  +         ]
  +       ],
  +       start: 1792371600000,
  +       totalMinutes: 30
  +     },
  +     tools: {
  +       byTool: {
  +         Bash: {
  +           byCategory: {
  +             'bkit cli': 1
  +           },
  +           calls: 1,
  +           errors: 0
  +         },
  +         Read: {
  +           calls: 1,
  +           errors: 0
  +         },
  +         mcp__github: {
  +           calls: 1,
  +           errors: 1
  +         }
  +       },
  +       filesRead: 1,
  +       total: {
  +         calls: 3,
  +         errors: 1
  +       }
  +     },
  +     ts: 1792373400000,
  +     usage: {
  +       byModel: {
  +         'claude-opus-5-5': {
  +           tokens: {
  +             cacheRead: 4470,
  +             cacheWrite: 0,
  +             input: 30,
  +             output: 15,
  +             outputEst: 20,
  +             read: 4500
  +           },
  +           turns: 3
  +         },
  +         'claude-sonnet-5-5': {
  +           tokens: {
  +             cacheRead: 1990,
  +             cacheWrite: 0,
  +             input: 10,
  +             output: 5,
  +             outputEst: 7,
  +             read: 2000
  +           },
  +           turns: 1
  +         }
  +       },
  +       byRun: {},
  +       main: {
  +         compactions: 1,
  +         context: {
  +           peak: 3000
  +         },
  +         mix: {
  +           edit: 0,
  +           grep: 0,
  +           read: 0,
  +           serena: 0,
  +           shellList: 0,
  +           shellRead: 0,
  +           tests: 0
  +         },
  +         tokens: {
  +           cacheRead: 4470,
  +           cacheWrite: 0,
  +           input: 30,
  +           output: 15,
  +           outputEst: 20,
  +           read: 4500
  +         },
  +         turns: 3
  +       },
  +       total: {
  +         compactions: 1,
  +         context: {
  +           peak: 3000,
  +           start: 1000
  +         },
  +         tokens: {
  +           cacheRead: 6460,
  +           cacheWrite: 0,
  +           input: 40,
  +           output: 20,
  +           outputEst: 27,
  +           read: 6500
  +         },
  +         turns: 4
  +       }
  +     }
  +   },
  +   {
  +     agents: {
  +       byAgent: {
  +         'bkit-plan-generate': {
  +           errors: 0,
  +           instances: [
  +             {
  +               contextAt10: null,
  +               contextPeak: 2000,
  +               turns: 1
  +             }
  +           ],
  +           mix: {
  +             edit: 0,
  +             grep: 0,
  +             read: 1,
  +             serena: 0,
  +             shellList: 0,
  +             shellRead: 0,
  +             tests: 0
  +           },
  +           n: 1,
  +           planReads: {
  +             full: 0,
  +             partial: 0
  +           },
  +           usage: {
  +             compactions: 0,
  +             context: {
  +               peak: 2000
  +             },
  +             tokens: {
  +               cacheRead: 1990,
  +               cacheWrite: 0,
  +               input: 10,
  +               output: 5,
  +               outputEst: 7,
  +               read: 2000
  +             },
  +             turns: 1
  +           }
  +         }
  +       },
  +       total: {
  +         errors: 0,
  +         n: 1
  +       }
  +     },
  +     bkit: {
  +       cli: {
  +         byVerb: {
  +           'workflows close': 1
  +         },
  +         total: 1
  +       },
  +       prompts: [
  +         'plan'
  +       ],
  +       version: '5.5.1',
  +       versionSource: 'repo-history',
  +       via: [
  +         'command',
  +         'subagent'
  +       ],
  +       workflows: [
  +         'plan'
  +       ]
  +     },
  +     by: {
  +       step: 'scan',
  +       workflow: 'chat-stats'
  +     },
  +     effort: {
  +       '?': 4
  +     },
  +     issue: {
  +       all: [
  +         'fp:c1d6837387db'
  +       ],
  +       id: 'fp:c1d6837387db',
  +       mentioned: [
  +         'fp:178107b0b864'
  +       ],
  +       source: 'command'
  +     },
  +     key: 'claude-code:11111111-2222-3333-4444-555555555555',
  +     kind: 'chat',
  +     repo: 'fp:b9d71e86eeaf',
  +     run: {
  +       parentShas: [
  +         'd3187b9daa21f7652a4d85f3c89aae040280b72b'
  +       ]
  +     },
  +     scan: {
  +       bytes: 2408,
  +       files: 2,
  +       settled: true,
  +       tokensRecorded: true
  +     },
  +     schema: 3,
  +     session: {
  +       entrypoint: null,
  +       hostVersion: '2.1.0',
  +       id: '11111111-2222-3333-4444-555555555555',
  +       platform: 'claude-code',
  +       prompts: 1
  +     },
  +     summary: '   ',
  +     time: {
  +       activeMinutes: 6,
  +       end: 1792373400000,
  +       lastActivity: 1795837246164,
  +       spans: [
  +         [
  +           1792371600000,
  +           1792371960000
  +         ]
  +       ],
  +       start: 1792371600000,
  +       totalMinutes: 30
  +     },
  +     tools: {
  +       byTool: {
  +         Bash: {
  +           byCategory: {
  +             'bkit cli': 1
  +           },
  +           calls: 1,
  +           errors: 0
  +         },
  +         Read: {
  +           calls: 1,
  +           errors: 0
  +         },
  +         mcp__github: {
  +           calls: 1,
  +           errors: 1
  +         }
  +       },
  +       filesRead: 1,
  +       total: {
  +         calls: 3,
  +         errors: 1
  +       }
  +     },
  +     ts: 1792373400000,
  +     usage: {
  +       byModel: {
  +         'claude-opus-5-5': {
  +           tokens: {
  +             cacheRead: 4470,
  +             cacheWrite: 0,
  +             input: 30,
  +             output: 15,
  +             outputEst: 20,
  +             read: 4500
  +           },
  +           turns: 3
  +         },
  +         'claude-sonnet-5-5': {
  +           tokens: {
  +             cacheRead: 1990,
  +             cacheWrite: 0,
  +             input: 10,
  +             output: 5,
  +             outputEst: 7,
  +             read: 2000
  +           },
  +           turns: 1
  +         }
  +       },
  +       byRun: {},
  +       main: {
  +         compactions: 1,
  +         context: {
  +           peak: 3000
  +         },
  +         mix: {
  +           edit: 0,
  +           grep: 0,
  +           read: 0,
  +           serena: 0,
  +           shellList: 0,
  +           shellRead: 0,
  +           tests: 0
  +         },
  +         tokens: {
  +           cacheRead: 4470,
  +           cacheWrite: 0,
  +           input: 30,
  +           output: 15,
  +           outputEst: 20,
  +           read: 4500
  +         },
  +         turns: 3
  +       },
  +       total: {
  +         compactions: 1,
  +         context: {
  +           peak: 3000,
  +           start: 1000
  +         },
  +         tokens: {
  +           cacheRead: 6460,
  +           cacheWrite: 0,
  +           input: 40,
  +           output: 20,
  +           outputEst: 27,
  +           read: 6500
  +         },
  +         turns: 4
  +       }
  +     }
  +   },
  +   {
  +     agents: {
  +       byAgent: {
  +         'bkit-plan-generate': {
  +           errors: 0,
  +           instances: [
  +             {
  +               contextAt10: null,
  +               contextPeak: 2000,
  +               turns: 1
  +             }
  +           ],
  +           mix: {
  +             edit: 0,
  +             grep: 0,
  +             read: 1,
  +             serena: 0,
  +             shellList: 0,
  +             shellRead: 0,
  +             tests: 0
  +           },
  +           n: 1,
  +           planReads: {
  +             full: 0,
  +             partial: 0
  +           },
  +           usage: {
  +             compactions: 0,
  +             context: {
  +               peak: 2000
  +             },
  +             tokens: {
  +               cacheRead: 1990,
  +               cacheWrite: 0,
  +               input: 10,
  +               output: 5,
  +               outputEst: 7,
  +               read: 2000
  +             },
  +             turns: 1
  +           }
  +         }
  +       },
  +       total: {
  +         errors: 0,
  +         n: 1
  +       }
  +     },
  +     bkit: {
  +       cli: {
  +         byVerb: {
  +           'workflows close': 1
  +         },
  +         total: 1
  +       },
  +       prompts: [
  +         'plan'
  +       ],
  +       version: '5.5.1',
  +       versionSource: 'repo-history',
  +       via: [
  +         'command',
  +         'subagent'
  +       ],
  +       workflows: [
  +         'plan'
  +       ]
  +     },
  +     by: {
  +       step: 'scan',
  +       workflow: 'chat-stats'
  +     },
  +     effort: {
  +       '?': 4
  +     },
  +     issue: {
  +       all: [
  +         'fp:c1d6837387db'
  +       ],
  +       id: 'fp:c1d6837387db',
  +       mentioned: [
  +         'fp:178107b0b864'
  +       ],
  +       source: 'command'
  +     },
  +     key: 'claude-code:11111111-2222-3333-4444-555555555555',
  +     kind: 'chat',
  +     repo: 'fp:b9d71e86eeaf',
  +     run: {
  +       parentShas: [
  +         'd3187b9daa21f7652a4d85f3c89aae040280b72b'
  +       ]
  +     },
  +     scan: {
  +       bytes: 2408,
  +       files: 2,
  +       settled: true,
  +       tokensRecorded: true
  +     },
  +     schema: 3,
  +     session: {
  +       entrypoint: null,
  +       hostVersion: '2.1.0',
  +       id: '11111111-2222-3333-4444-555555555555',
  +       platform: 'claude-code',
  +       prompts: 1
  +     },
  +     summary: 'First sentence.\nSecond line.',
  +     time: {
  +       activeMinutes: 6,
  +       end: 1792373400000,
  +       lastActivity: 1795837246164,
  +       spans: [
  +         [
  +           1792371600000,
  +           1792371960000
  +         ]
  +       ],
  +       start: 1792371600000,
  +       totalMinutes: 30
  +     },
  +     tools: {
  +       byTool: {
  +         Bash: {
  +           byCategory: {
  +             'bkit cli': 1
  +           },
  +           calls: 1,
  +           errors: 0
  +         },
  +         Read: {
  +           calls: 1,
  +           errors: 0
  +         },
  +         mcp__github: {
  +           calls: 1,
  +           errors: 1
  +         }
  +       },
  +       filesRead: 1,
  +       total: {
  +         calls: 3,
  +         errors: 1
  +       }
  +     },
  +     ts: 1792373400000,
  +     usage: {
  +       byModel: {
  +         'claude-opus-5-5': {
  +           tokens: {
  +             cacheRead: 4470,
  +             cacheWrite: 0,
  +             input: 30,
  +             output: 15,
  +             outputEst: 20,
  +             read: 4500
  +           },
  +           turns: 3
  +         },
  +         'claude-sonnet-5-5': {
  +           tokens: {
  +             cacheRead: 1990,
  +             cacheWrite: 0,
  +             input: 10,
  +             output: 5,
  +             outputEst: 7,
  +             read: 2000
  +           },
  +           turns: 1
  +         }
  +       },
  +       byRun: {},
  +       main: {
  +         compactions: 1,
  +         context: {
  +           peak: 3000
  +         },
  +         mix: {
  +           edit: 0,
  +           grep: 0,
  +           read: 0,
  +           serena: 0,
  +           shellList: 0,
  +           shellRead: 0,
  +           tests: 0
  +         },
  +         tokens: {
  +           cacheRead: 4470,
  +           cacheWrite: 0,
  +           input: 30,
  +           output: 15,
  +           outputEst: 20,
  +           read: 4500
  +         },
  +         turns: 3
  +       },
  +       total: {
  +         compactions: 1,
  +         context: {
  +           peak: 3000,
  +           start: 1000
  +         },
  +         tokens: {
  +           cacheRead: 6460,
  +           cacheWrite: 0,
  +           input: 40,
  +           output: 20,
  +           outputEst: 27,
  +           read: 6500
  +         },
  +         turns: 4
  +       }
  +     }
  +   },
  +   {
  +     bkit: {
  +       version: '5.5.1'
  +     },
        build: {
          challenge: {
            findings: {
              CRITICAL: 0,
              HIGH: 1,
  ...
      },
  +   {
  +     bkit: {
  +       version: '5.5.1'
  +     },
  +     build: {
  +       challenge: {
  +         findings: {
  +           CRITICAL: 0,
  +           HIGH: 1,
  +           LOW: 1,
  +           MEDIUM: 1,
  +           total: 3
  +         },
  +         verdict: 'CONCERNS'
  +       },
  +       gapsRemediate: [
  +         {
  +           attempt: 1,
  +           strategy: 'STANDARD',
  +           subPlan: 1,
  +           verdict: 'PASS'
  +         }
  +       ],
  +       redTests: 0,
  +       verify: [
  +         {
  +           attempt: 1,
  +           failures: 2,
  +           subPlan: 1,
  +           testOrderGaps: 1,
  +           verdict: 'FAIL'
  +         },
  +         {
  +           attempt: 2,
  +           failures: 0,
  +           subPlan: 1,
  +           testOrderGaps: null,
  +           verdict: 'PASS'
  +         }
  +       ]
  +     },
  +     by: {
  +       step: 'scan',
  +       workflow: 'build'
  +     },
  +     ci: [],
  +     ending: 'done',
  +     key: 'fp:09f1bde5b92e:build:1792389600000',
  +     kind: 'run',
  +     lines: null,
  +     owner: {
  +       stops: [],
  +       total: {
  +         minutes: 0,
  +         stops: 0
  +       },
  +       waitBeforeMinutes: 75
  +     },
  +     repo: 'fp:b9d71e86eeaf',
  +     run: {
  +       fid: 'fp:09f1bde5b92e',
  +       issue: 'fp:c1d6837387db',
  +       n: 2,
  +       parentSha: 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
  +       parentShas: [
  +         '0123456789abcdef0123456789abcdef01234567',
  +         'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb'
  +       ]
  +     },
  +     scan: {
  +       afterEnd: 0,
  +       rows: 8,
  +       settled: true
  +     },
  +     schema: 3,
  +     steps: {
  +       byStep: {
  +         'build-challenge': {
  +           activeMinutes: null,
  +           n: 1,
  +           totalMinutes: 10
  +         },
  +         'build-challenge-reconcile': {
  +           activeMinutes: null,
  +           n: 1,
  +           totalMinutes: 5
  +         },
  +         'build-close-workflow': {
  +           activeMinutes: null,
  +           n: 1,
  +           totalMinutes: 2
  +         },
  +         'build-plan-gaps-remediate': {
  +           activeMinutes: null,
  +           n: 1,
  +           totalMinutes: 10
  +         },
  +         'build-plan-verify': {
  +           activeMinutes: null,
  +           n: 2,
  +           totalMinutes: 20
  +         }
  +       },
  +       total: {
  +         activeMinutes: null,
  +         n: 6,
  +         totalMinutes: 47
  +       }
  +     },
  +     time: {
  +       activeFrom: null,
  +       activeMinutes: null,
  +       end: 1792392720000,
  +       lastActivity: 1792392720000,
  +       start: 1792389600000,
  +       totalMinutes: 52
  +     },
  +     ts: 1796096446192,
  +     usage: null
  +   },
  +   {
  +     bkit: {
  +       version: '5.5.1'
  +     },
  +     build: {
  +       challenge: {
  +         findings: {
  +           CRITICAL: 0,
  +           HIGH: 1,
  +           LOW: 1,
  +           MEDIUM: 1,
  +           total: 3
  +         },
  +         verdict: 'CONCERNS'
  +       },
  +       gapsRemediate: [
  +         {
  +           attempt: 1,
  +           strategy: 'STANDARD',
  +           subPlan: 1,
  +           verdict: 'PASS'
  +         }
  +       ],
  +       redTests: 0,
  +       verify: [
  +         {
  +           attempt: 1,
  +           failures: 2,
  +           subPlan: 1,
  +           testOrderGaps: 1,
  +           verdict: 'FAIL'
  +         },
  +         {
  +           attempt: 2,
  +           failures: 0,
  +           subPlan: 1,
  +           testOrderGaps: null,
  +           verdict: 'PASS'
  +         }
  +       ]
  +     },
  +     by: {
  +       step: 'scan',
  +       workflow: 'build'
  +     },
  +     ci: [],
  +     ending: 'done',
  +     key: 'fp:09f1bde5b92e:build:1792389600000',
  +     kind: 'run',
  +     lines: null,
  +     owner: {
  +       stops: [],
  +       total: {
  +         minutes: 0,
  +         stops: 0
  +       },
  +       waitBeforeMinutes: 75
  +     },
  +     repo: 'fp:b9d71e86eeaf',
  +     run: {
  +       fid: 'fp:09f1bde5b92e',
  +       issue: 'fp:c1d6837387db',
  +       n: 2,
  +       parentSha: 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
  +       parentShas: [
  +         '0123456789abcdef0123456789abcdef01234567',
  +         'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb'
  +       ]
  +     },
  +     scan: {
  +       afterEnd: 0,
  +       rows: 8,
  +       settled: true
  +     },
  +     schema: 3,
  +     steps: {
  +       byStep: {
  +         'build-challenge': {
  +           activeMinutes: null,
  +           n: 1,
  +           totalMinutes: 10
  +         },
  +         'build-challenge-reconcile': {
  +           activeMinutes: null,
  +           n: 1,
  +           totalMinutes: 5
  +         },
  +         'build-close-workflow': {
  +           activeMinutes: null,
  +           n: 1,
  +           totalMinutes: 2
  +         },
  +         'build-plan-gaps-remediate': {
  +           activeMinutes: null,
  +           n: 1,
  +           totalMinutes: 10
  +         },
  +         'build-plan-verify': {
  +           activeMinutes: null,
  +           n: 2,
  +           totalMinutes: 20
  +         }
  +       },
  +       total: {
  +         activeMinutes: null,
  +         n: 6,
  +         totalMinutes: 47
  +       }
  +     },
  +     summary: '',
  +     time: {
  +       activeFrom: null,
  +       activeMinutes: null,
  +       end: 1792392720000,
  +       lastActivity: 1792392720000,
  +       start: 1792389600000,
  +       totalMinutes: 52
  +     },
  +     ts: 1796096446192,
  +     usage: null
  +   },
  +   {
  +     bkit: {
  +       version: '5.5.1'
  +     },
  +     build: {
  +       challenge: {
  +         findings: {
  +           CRITICAL: 0,
  +           HIGH: 1,
  +           LOW: 1,
  +           MEDIUM: 1,
  +           total: 3
  +         },
  +         verdict: 'CONCERNS'
  +       },
  +       gapsRemediate: [
  +         {
  +           attempt: 1,
  +           strategy: 'STANDARD',
  +           subPlan: 1,
  +           verdict: 'PASS'
  +         }
  +       ],
  +       redTests: 0,
  +       verify: [
  +         {
  +           attempt: 1,
  +           failures: 2,
  +           subPlan: 1,
  +           testOrderGaps: 1,
  +           verdict: 'FAIL'
  +         },
  +         {
  +           attempt: 2,
  +           failures: 0,
  +           subPlan: 1,
  +           testOrderGaps: null,
  +           verdict: 'PASS'
  +         }
  +       ]
  +     },
  +     by: {
  +       step: 'scan',
  +       workflow: 'build'
  +     },
  +     ci: [],
  +     ending: 'done',
  +     key: 'fp:09f1bde5b92e:build:1792389600000',
  +     kind: 'run',
  +     lines: null,
  +     owner: {
  +       stops: [],
  +       total: {
  +         minutes: 0,
  +         stops: 0
  +       },
  +       waitBeforeMinutes: 75
  +     },
  +     repo: 'fp:b9d71e86eeaf',
  +     run: {
  +       fid: 'fp:09f1bde5b92e',
  +       issue: 'fp:c1d6837387db',
  +       n: 2,
  +       parentSha: 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
  +       parentShas: [
  +         '0123456789abcdef0123456789abcdef01234567',
  +         'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb'
  +       ]
  +     },
  +     scan: {
  +       afterEnd: 0,
  +       rows: 8,
  +       settled: true
  +     },
  +     schema: 3,
  +     steps: {
  +       byStep: {
  +         'build-challenge': {
  +           activeMinutes: null,
  +           n: 1,
  +           totalMinutes: 10
  +         },
  +         'build-challenge-reconcile': {
  +           activeMinutes: null,
  +           n: 1,
  +           totalMinutes: 5
  +         },
  +         'build-close-workflow': {
  +           activeMinutes: null,
  +           n: 1,
  +           totalMinutes: 2
  +         },
  +         'build-plan-gaps-remediate': {
  +           activeMinutes: null,
  +           n: 1,
  +           totalMinutes: 10
  +         },
  +         'build-plan-verify': {
  +           activeMinutes: null,
  +           n: 2,
  +           totalMinutes: 20
  +         }
  +       },
  +       total: {
  +         activeMinutes: null,
  +         n: 6,
  +         totalMinutes: 47
  +       }
  +     },
  +     summary: 'First sentence.\rSecond line.',
  +     time: {
  +       activeFrom: null,
  +       activeMinutes: null,
  +       end: 1792392720000,
  +       lastActivity: 1792392720000,
  +       start: 1792389600000,
  +       totalMinutes: 52
  +     },
  +     ts: 1796096446192,
  +     usage: null
  +   }
    ]
  
      at TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good/scripts/harvest/bkit-harvest.test.mjs:3383:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at TestContext.test (node:internal/test_runner/test:380:20)
      at test (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good/scripts/harvest/bkit-harvest.test.mjs:95:8)
      at file:///Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good/scripts/harvest/bkit-harvest.test.mjs:3349:7
      at process.processTicksAndRejections (node:internal/process/task_queues:104:5) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: [ { schema: 3, ts: 1792373400000, kind: 'chat', key: 'claude-code:11111111-2222-3333-4444-555555555555', repo: 'fp:b9d71e86eeaf', bkit: [Object], by: [Object], session: [Object], time: [Object], issue: [Object], run: [Object], effort: [Object], usage: [Object], agents: [Object], tools: [Object], scan: [Object], summary: 'Claude-code chat with 2 turns on build (settled).' }, { schema: 3, ts: 1792373400000, kind: 'chat', key: 'claude-code:11111111-2222-3333-4444-555555555555', repo: 'fp:b9d71e86eeaf', bkit: [Object], by: [Object], session: [Object], time: [Object], issue: [Object], run: [Object], effort: [Object], usage: [Object], agents: [Object], tools: [Object], scan: [Object] }, { schema: 3, ts: 1792373400000, kind: 'chat', key: 'claude-code:11111111-2222-3333-4444-555555555555', repo: 'fp:b9d71e86eeaf', bkit: [Object], by: [Object], session: [Object], time: [Object], issue: [Object], run: [Object], effort: [Object], usage: [Object], agents: [Object], tools: [Object], scan: [Object], summary: '   ' }, { schema: 3, ts: 1792373400000, kind: 'chat', key: 'claude-code:11111111-2222-3333-4444-555555555555', repo: 'fp:b9d71e86eeaf', bkit: [Object], by: [Object], session: [Object], time: [Object], issue: [Object], run: [Object], effort: [Object], usage: [Object], agents: [Object], tools: [Object], scan: [Object], summary: 'First sentence.\nSecond line.' }, { schema: 3, ts: 1796096446192, kind: 'run', key: 'fp:09f1bde5b92e:build:1792389600000', repo: 'fp:b9d71e86eeaf', bkit: [Object], by: [Object], run: [Object], time: [Object], ending: 'done', ci: [], steps: [Object], owner: [Object], usage: null, lines: null, build: [Object], scan: [Object], summary: 'Build run #2 for fp:000000000000 ended done.' }, { schema: 3, ts: 1796096446192, kind: 'run', key: 'fp:09f1bde5b92e:build:1792389600000', repo: 'fp:b9d71e86eeaf', bkit: [Object], by: [Object], run: [Object], time: [Object], ending: 'done', ci: [], steps: [Object], owner: [Object], usage: null, lines: null, build: [Object], scan: [Object] }, { schema: 3, ts: 1796096446192, kind: 'run', key: 'fp:09f1bde5b92e:build:1792389600000', repo: 'fp:b9d71e86eeaf', bkit: [Object], by: [Object], run: [Object], time: [Object], ending: 'done', ci: [], steps: [Object], owner: [Object], usage: null, lines: null, build: [Object], scan: [Object], summary: '' }, { schema: 3, ts: 1796096446192, kind: 'run', key: 'fp:09f1bde5b92e:build:1792389600000', repo: 'fp:b9d71e86eeaf', bkit: [Object], by: [Object], run: [Object], time: [Object], ending: 'done', ci: [], steps: [Object], owner: [Object], usage: null, lines: null, build: [Object], scan: [Object], summary: 'First sentence.\rSecond line.' } ],
    expected: [ { schema: 3, ts: 1792373400000, kind: 'chat', key: 'claude-code:11111111-2222-3333-4444-555555555555', repo: 'fp:b9d71e86eeaf', bkit: [Object], by: [Object], session: [Object], time: [Object], issue: [Object], run: [Object], effort: [Object], usage: [Object], agents: [Object], tools: [Object], scan: [Object], summary: 'Claude-code chat with 2 turns on build (settled).' }, { schema: 3, ts: 1796096446192, kind: 'run', key: 'fp:09f1bde5b92e:build:1792389600000', repo: 'fp:b9d71e86eeaf', bkit: [Object], by: [Object], run: [Object], time: [Object], ending: 'done', ci: [], steps: [Object], owner: [Object], usage: null, lines: null, build: [Object], scan: [Object], summary: 'Build run #2 for fp:000000000000 ended done.' } ],
    operator: 'deepStrictEqual',
    diff: 'simple'
  }
 ELIFECYCLE  Command failed with exit code 1.
```
