# Brief: group 4 — Challenge round 2 findings (tests)

Plan: Ledger Summaries Across All Kinds and Brief-First Reads Implementation Plan

## Why and what

### Context & Goals

Require a single-line, one-sentence `summary` (with no hard character cap) on every new write across all 11 bkit ledger kinds while keeping older rows without `summary` readable across `parse`, `fold`, `queryLedger`, `bkit roadmap fold`, `bkit stats` and `pnpm harvest`. Update all engine and harvest row writers (including the two writers outside `bkit ledgers append`: `bkit roadmap feature` in `roadmap.ts` and `bkit-harvest.mjs`, plus friction recurrence in `journal.ts`), extend `bkit ledgers query --brief` to cover `--ledger=issues` and synthesize brief text and keys for older summaryless `stats` rows, add summary checks and same-`key` repairs to the four `bkit-utility-update-*` ledger utilities, switch `bkit-debug-failure-diagnose` to `--brief` + `--key=` while stating whole-row reasons in place on the remaining reads, and sync docs, snapshots, `dist/` and mirrors.

**Related Issues:**

- [#1102 — Ledgers: make summaries good enough to judge from, and read by summary everywhere](https://github.com/cbartens/bkit/issues/1102)
- [#1024 — Ledger query: filter the knowledge ledger, do not print it all](https://github.com/cbartens/bkit/issues/1024)
- [#546 — Feature: Knowledge store ledger upgrade bkit brain](https://github.com/cbartens/bkit/issues/546)
- [#840 — Ship deferred sweep: keep, slim, or drop after build verify?](https://github.com/cbartens/bkit/issues/840)
- [#1012 — Project Goals audit: where bkit falls short, and what to change](https://github.com/cbartens/bkit/issues/1012)

**Ledger rows:** `1102-all-ledger-kinds-require-a-summary`, `1102-large-build-scope-approved`

### Narrative

Every new entry written to any of bkit's 11 ledger kinds (`compliance`, `outcome`, `counter`, `friction`, `deferral`, `failure`, `knowledge`, `decision`, `feature`, `chat`, `run`) carries a one-sentence `summary` with no character cap, enforced at write time, while older entries remain readable and list cleanly under `bkit ledgers query --brief`. Every ledger read either lists by `--brief` first and opens relevant entries with `--key=`, or states in place why it requires whole rows, and the four ledger update utilities check and repair missing, vague, multi-sentence or stale summaries.

### Success Criteria

- `.bkit/core/.bkit/jsonl.md` `§ Per-Kind Fields`, `§ Summary vs Description`, `§ Updating a Row` and `§ Examples` require a one-sentence `summary` with no hard character cap on every new entry across all 11 ledger kinds and document `summary` rewrites when a row's meaning changes.
- `validate()` in `.bkit/core/engine/ledgers/telemetry.ts` (used by `bkit ledgers append`, `bkit roadmap feature` and `appendFrictionRow`) and `writableRows()` in `scripts/harvest/bkit-harvest.mjs` refuse any new row across all 11 kinds whose `summary` is missing, non-string, blank or multiline, while accepting long one-sentence summaries and leaving `parse()`, `fold()`, `foldFrom()` and `queryLedger()` tolerant of older summaryless rows.
- Every machine-generated and update-carry writer (`buildComplianceRows`, `workflows close` `counterRow` / `outcomeRow`, `restateOutcome`, `unjustifiedRow`, `auditLedgerRows` / `carriedRow`, `appendFrictionRow` recurrence, `featureRow` and `bkit-harvest.mjs` `chatRow` / `runRows`) stamps a valid one-sentence `summary` without leaking fingerprinted harvest fields.
- `bkit ledgers query` accepts `--ledger=issues` alongside `APPEND_LEDGERS`, and `--brief` lists every winner across all 11 kinds with non-empty text (exposing composite `identity` as `key` and supporting `--key=` on `compliance`, `counter` and `outcome` rows, and synthesizing fallback summaries on older summaryless `stats` rows).
- `bkit-utility-update-knowledge`, `bkit-utility-update-decisions`, `bkit-utility-update-deferrals` and `bkit-utility-update-failures` check every current row's `summary` and append a same-`key` correction where `summary` is missing, vague, multi-sentence / overly long or stale, and every ledger read in prompts, workflows, `.bkit/instructions.md` clauses and engine readers uses `--brief` + `--key=` or states in place why it needs whole rows.

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `validate` requires a single-line non-empty `summary` across all 11 ledger kinds with no character cap | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 1 |
| `parse`, `fold` and `queryLedger` keep older rows without `summary` readable while `validate` rejects new summaryless writes | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 1 |
| `buildComplianceRows` stamps a one-sentence `summary` naming workflow, rule id and verdict on each `compliance` row | Unit | `.bkit/core/engine/commands/comply.test.ts` | 1 |
| `restateOutcome` writes an updated one-sentence `summary` reflecting CI dispatch and `ending`, including when restating an older summaryless `outcome` row | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 1 |
| `bkit ledgers append` refuses missing or blank `summary` across all 6 append ledgers with exit 8 and accepts long one-sentence summaries | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 2 |
| `bkit ledgers triage` (`unjustifiedRow`) backfills a one-sentence `summary` when adjudicating an older summaryless `deferral` row | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 2 |
| `bkit ledgers query --brief` supports `--ledger=issues` and `--ledger=stats`, synthesizes fallback summaries and composite keys on older `stats` rows, and opens `stats` rows with `--key=` | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 2 |
| `auditLedgerRows` backfills `summary` from the finding title when carrying forward an older summaryless `failure` row | Unit | `.bkit/core/engine/commands/workflow/audit-report.test.ts` | 2 |
| `bkit roadmap feature` stamps a one-sentence `summary` on new `feature` rows and refuses summaryless `--row` JSON | Unit | `.bkit/core/engine/commands/workflow/roadmap.test.ts` | 2 |
| `appendFrictionRow` recurrence backfills `summary` while preserving `TRIAGED` fields on an older summaryless `friction` winner | Unit | `.bkit/core/engine/ledgers/journal.test.ts` | 3 |
| `chatRow` and `runRows` stamp privacy-preserving one-sentence summaries with no repo slug, raw issue number, FID text, path or branch leak | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 3 |
| `writableRows` skips and logs `chat` or `run` rows whose `summary` is missing or blank | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 3 |
| Four `bkit-utility-update-*` prompts and `.bkit/instructions.md` require checking and repairing missing, vague, multi-sentence or stale row summaries | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 4 |
| `ledger-query-each` clause states why cross-ledger impact search queries whole rows instead of `--brief` | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 4 |
| `bkit-debug-failure-diagnose` switches to `--brief` + `--key=` and whole-row reads in prompts and workflows state their reason in place | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 5 |
| `bkit context ledger-scan --help` states why whole matching ledger lines are written for downstream readers | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 5 |
| auditLedgerRows replaces multiline prior summary and sanitizes title newlines so rows pass validate | Unit | `.bkit/core/engine/commands/workflow/audit-report.test.ts` | 7 |
| query brief synthesizes clean single-line fallback summaries for schema-1 null ordinals and blank or multiline stats fields | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 8 |
| query brief and key filter resolve null or empty key on composite stats rows to composite identity | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 9 |
| queryLedger matches composite identity when a stats row carries an empty string key | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 9 |
| buildComplianceRows sanitizes large whitespace-padded evidence in linear time without ReDoS | Unit | `.bkit/core/engine/commands/comply.test.ts` | 10 |
| auditLedgerRows sanitizes large whitespace-padded finding titles in linear time without ReDoS | Unit | `.bkit/core/engine/commands/workflow/audit-report.test.ts` | 10 |
| query brief synthesizes stats fallback summaries for large whitespace-padded fields in linear time without ReDoS | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 10 |

### Narrative

Every new entry written to any of bkit's 11 ledger kinds (`compliance`, `outcome`, `counter`, `friction`, `deferral`, `failure`, `knowledge`, `decision`, `feature`, `chat`, `run`) carries a one-sentence `summary` with no character cap, enforced at write time, while older entries remain readable and list cleanly under `bkit ledgers query --brief`. Every ledger read either lists by `--brief` first and opens relevant entries with `--key=`, or states in place why it requires whole rows, and the four ledger update utilities check and repair missing, vague, multi-sentence or stale summaries.

### Success Criteria

- `.bkit/core/.bkit/jsonl.md` `§ Per-Kind Fields`, `§ Summary vs Description`, `§ Updating a Row` and `§ Examples` require a one-sentence `summary` with no hard character cap on every new entry across all 11 ledger kinds and document `summary` rewrites when a row's meaning changes.
- `validate()` in `.bkit/core/engine/ledgers/telemetry.ts` (used by `bkit ledgers append`, `bkit roadmap feature` and `appendFrictionRow`) and `writableRows()` in `scripts/harvest/bkit-harvest.mjs` refuse any new row across all 11 kinds whose `summary` is missing, non-string, blank or multiline, while accepting long one-sentence summaries and leaving `parse()`, `fold()`, `foldFrom()` and `queryLedger()` tolerant of older summaryless rows.
- Every machine-generated and update-carry writer (`buildComplianceRows`, `workflows close` `counterRow` / `outcomeRow`, `restateOutcome`, `unjustifiedRow`, `auditLedgerRows` / `carriedRow`, `appendFrictionRow` recurrence, `featureRow` and `bkit-harvest.mjs` `chatRow` / `runRows`) stamps a valid one-sentence `summary` without leaking fingerprinted harvest fields.
- `bkit ledgers query` accepts `--ledger=issues` alongside `APPEND_LEDGERS`, and `--brief` lists every winner across all 11 kinds with non-empty text (exposing composite `identity` as `key` and supporting `--key=` on `compliance`, `counter` and `outcome` rows, and synthesizing fallback summaries on older summaryless `stats` rows).
- `bkit-utility-update-knowledge`, `bkit-utility-update-decisions`, `bkit-utility-update-deferrals` and `bkit-utility-update-failures` check every current row's `summary` and append a same-`key` correction where `summary` is missing, vague, multi-sentence / overly long or stale, and every ledger read in prompts, workflows, `.bkit/instructions.md` clauses and engine readers uses `--brief` + `--key=` or states in place why it needs whole rows.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Search-term or file-path filtering on `bkit ledgers query` | Issue non-goal; brief listing + `--key=` covers this issue | [#546 — Feature: Knowledge store ledger upgrade bkit brain](https://github.com/cbartens/bkit/issues/546) |
| Hard character-length rejection in `bkit ledgers append` | Owner settled no hard character cap on write so runs never fail over wording length | Settled product decision on [#1102 — Ledgers: make summaries good enough to judge from, and read by summary everywhere](https://github.com/cbartens/bkit/issues/1102) |
| Upgrade migration to backfill consumer ledgers automatically | Commit `07a30efcf` + fallback summaries keep older rows readable in `--brief` without gating upgrades | Settled comment on [#1102 — Ledgers: make summaries good enough to judge from, and read by summary everywhere](https://github.com/cbartens/bkit/issues/1102) |
| Editing `steps.ts`, `tasks.ts`, `tests.ts`, `bkit-build.md` or `scripts/ci/bkit-test-awake.mjs` | Explicitly marked off-limits in the session prompt (`steps.ts` and `bkit-build.md` already stamp valid summaries) | Session prompt constraints |

## Where it fits

- Group 1: Write-time summary validation, engine/harvest writers and brief listing across all 11 kinds — done
  - TASK 1: Enforce required one-sentence `summary` across all 11 kinds in `telemetry.ts`, `.bkit/core/.bkit/jsonl.md`, and stats/close writers — done
  - TASK 2: Update `ledgers.ts`, `audit-report.ts` and `roadmap.ts` so `append` refuses missing summaries, updates backfill `summary`, and `--brief` covers every ledger — done
  - TASK 3: Update friction recurrence in `journal.ts` and `chat` / `run` writers in `scripts/harvest/bkit-harvest.mjs` — done
- Group 2: Ledger maintenance utilities, brief-first reads, docs and mirror sync — done
  - TASK 4: Add summary checks and same-`key` repairs to the four `bkit-utility-update-*` prompts and `.bkit/instructions.md` — done
  - TASK 5: Switch `bkit-debug-failure-diagnose` to `--brief` + `--key=` and state whole-row reasons across remaining reads and docs — done
  - TASK 6: Rebuild `dist/`, sync CLI docs and render snapshots, and re-render installed mirrors — done
- Group 3: Challenge round 1 findings — done
  - TASK 7: `carriedRow` in `audit-report.ts` preserves multiline legacy `summary` and unsanitized finding titles, causing `bkit ledgers append` to reject the entire audit batch with exit 8 — done
  - TASK 8: `statsFallbackSummary` emits `#null` on normalized schema-1 `run` rows, `=null` on null counters, leading whitespace on blank fields, and multiline text on embedded newlines — done
  - TASK 9: `briefRow` and `queryLedger` diverge on `null` or empty-string `key` fields on composite-key `stats` rows, breaking `--brief` to `--key=` round-trip lookups — done
- Group 4: Challenge round 2 findings — this group
  - TASK 10: Polynomial ReDoS (CWE-1333) in `/\s*[\r\n]+\s*/g` lets a whitespace-padded commit subject, stats field, audit title, or dispatch reason stall CLI summary sanitization in quadratic time — open

## The work

<!-- bkit:task 10 start -->
- [ ] **TASK 10:** Polynomial ReDoS (CWE-1333) in `/\s*[\r\n]+\s*/g` lets a whitespace-padded commit subject, stats field, audit title, or dispatch reason stall CLI summary sanitization in quadratic time
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/comply.ts:233` · **Round:** 2
  - **DONE WHEN:** All five newly introduced `/\s*[\r\n]+\s*/g` single-line sanitizers (`.bkit/core/engine/commands/comply.ts:233`, `.bkit/core/engine/commands/workflow/audit-report.ts:54`, `.bkit/core/engine/commands/workflow/ledgers.ts:2230`, `.bkit/core/engine/commands/workflow/run-facts.ts:596` and `:598`, and `scripts/harvest/bkit-harvest.mjs:904`) replace the backtracking regex with a linear-time sanitizer (such as `value.split(/[\r\n]+/).map((part) => part.trim()).filter(Boolean).join(" ")`) so untrusted commit subjects, stats fields, audit finding titles, and CI dispatch messages collapse newlines in O(n) time (`docs/security.md` § Input validation, § Untrusted Content & Prompt Injection), and the rebuilt `dist/commands/comply.js`, `dist/commands/workflow/audit-report.js`, `dist/commands/workflow/ledgers.js`, and `dist/commands/workflow/run-facts.js` match
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/comply.test.ts` `buildComplianceRows sanitizes large whitespace-padded evidence in linear time without ReDoS` fails on `buildComplianceRows` stalling past 500 ms (~3.4 s measured in V8 on 50,000 spaces) when `evidence` holds a long horizontal-whitespace run due to quadratic backtracking in `/\s*[\r\n]+\s*/g`
    - `.bkit/core/engine/commands/workflow/audit-report.test.ts` `auditLedgerRows sanitizes large whitespace-padded finding titles in linear time without ReDoS` fails on `auditLedgerRows` stalling past 500 ms (~8.5 s measured in V8 on 60,000 spaces) when a finding `title` holds a long horizontal-whitespace run due to quadratic backtracking in `singleLine`
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `query brief synthesizes stats fallback summaries for large whitespace-padded fields in linear time without ReDoS` fails on `bkit ledgers query --ledger=stats --brief` stalling past 500 ms when a legacy `stats` row's `rule.id` holds a 60,000-space horizontal-whitespace run due to quadratic backtracking in `cleanScalar`
<!-- bkit:task 10 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `buildComplianceRows` stamps a one-sentence `summary` naming workflow, rule id and verdict on each `compliance` row | Unit | `.bkit/core/engine/commands/comply.test.ts` | 1 |
| `bkit ledgers append` refuses missing or blank `summary` across all 6 append ledgers with exit 8 and accepts long one-sentence summaries | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 2 |
| `bkit ledgers triage` (`unjustifiedRow`) backfills a one-sentence `summary` when adjudicating an older summaryless `deferral` row | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 2 |
| `bkit ledgers query --brief` supports `--ledger=issues` and `--ledger=stats`, synthesizes fallback summaries and composite keys on older `stats` rows, and opens `stats` rows with `--key=` | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 2 |
| `auditLedgerRows` backfills `summary` from the finding title when carrying forward an older summaryless `failure` row | Unit | `.bkit/core/engine/commands/workflow/audit-report.test.ts` | 2 |
| auditLedgerRows replaces multiline prior summary and sanitizes title newlines so rows pass validate | Unit | `.bkit/core/engine/commands/workflow/audit-report.test.ts` | 7 |
| query brief synthesizes clean single-line fallback summaries for schema-1 null ordinals and blank or multiline stats fields | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 8 |
| query brief and key filter resolve null or empty key on composite stats rows to composite identity | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 9 |
| buildComplianceRows sanitizes large whitespace-padded evidence in linear time without ReDoS | Unit | `.bkit/core/engine/commands/comply.test.ts` | 10 |
| auditLedgerRows sanitizes large whitespace-padded finding titles in linear time without ReDoS | Unit | `.bkit/core/engine/commands/workflow/audit-report.test.ts` | 10 |
| query brief synthesizes stats fallback summaries for large whitespace-padded fields in linear time without ReDoS | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 10 |

## Deviations

Direct /bkit-build and full L scope are explicitly approved by the owner.
Product decisions: New entries across ALL 11 ledger kinds require a one-sentence summary with no hard character cap. Older rows remain readable. Cover ledgers.ts, roadmap and harvest writers (including the 2 writers outside the shared append path), the 4 ledger utilities, affected reads, and docs.
Off-limits files unless strictly required by a ledger callsite: steps.ts, tasks.ts, tests.ts, bkit-build.md, scripts/ci/bkit-test-awake.mjs.
Removes: missing/optional summary gaps across the 11 ledger kinds so --brief works on every ledger.
