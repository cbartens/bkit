# Brief: group 1 — Write-time summary validation, engine/harvest writers and brief listing across all 11 kinds (tests)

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

- Group 1: Write-time summary validation, engine/harvest writers and brief listing across all 11 kinds — this group
  - TASK 1: Enforce required one-sentence `summary` across all 11 kinds in `telemetry.ts`, `.bkit/core/.bkit/jsonl.md`, and stats/close writers — open
  - TASK 2: Update `ledgers.ts`, `audit-report.ts` and `roadmap.ts` so `append` refuses missing summaries, updates backfill `summary`, and `--brief` covers every ledger — open
  - TASK 3: Update friction recurrence in `journal.ts` and `chat` / `run` writers in `scripts/harvest/bkit-harvest.mjs` — open
- Group 2: Ledger maintenance utilities, brief-first reads, docs and mirror sync — next
  - TASK 4: Add summary checks and same-`key` repairs to the four `bkit-utility-update-*` prompts and `.bkit/instructions.md` — open
  - TASK 5: Switch `bkit-debug-failure-diagnose` to `--brief` + `--key=` and state whole-row reasons across remaining reads and docs — open
  - TASK 6: Rebuild `dist/`, sync CLI docs and render snapshots, and re-render installed mirrors — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Enforce required one-sentence `summary` across all 11 kinds in `telemetry.ts`, `.bkit/core/.bkit/jsonl.md`, and stats/close writers
  - **READ:** `docs/architecture.md`: `§ Knowledge / Decisions JSONL Ledgers` and `§ Compliance Grader Subsystem` boundaries
  - **READ:** `docs/security.md`: `§ Input validation` rules for `telemetry.ts` row checks
  - **READ:** `docs/testing.md`: Vitest unit tier (`*.test.ts`) and `pnpm bkit:test:file`
  - **READ:** `docs/data-schema.md`: `§ Checkout records` and delegation of per-kind fields to `.bkit/jsonl.md`
  - **UPDATE:** `validate` in `.bkit/core/engine/ledgers/telemetry.ts`: make `summary: string` required in all 11 payload interfaces (`CompliancePayload`, `OutcomePayload`, `CounterPayload`, `FrictionPayload`, `DeferralPayload`, `FailurePayload`, `KnowledgePayload`, `DecisionPayload`, `FeaturePayload`, `ChatPayload`, `RunPayload`), reject in `validate()` any row across all 11 kinds whose `summary` is missing, not a string, blank (`summary.trim() === ""`) or multiline (`/[\r\n]/`), enforce no character length cap, keep `parse`, `normalize`, `fold` and `foldFrom` tolerant of older summaryless rows, and allow `queryLedger` `filter.key` to match `identity(e)` when `e.key === undefined`
  - **UPDATE:** `§ Per-Kind Fields` in `.bkit/core/.bkit/jsonl.md`: mark `summary` required (no `?`) across all 11 kinds (`counter`, `outcome`, `compliance`, `friction`, `deferral`, `failure`, `knowledge`, `decision`, `chat`, `run`, `feature`)
  - **UPDATE:** `§ Summary vs Description` in `.bkit/core/.bkit/jsonl.md`: state that every new entry across all 11 ledger kinds requires a one-sentence `summary` with no hard character cap while older rows without `summary` remain readable, and add `summary` to the `compliance`, `outcome`, `counter`, `chat` and `run` worked rows in `§ Examples` (keeping no internal tracker issue numbers or ledger keys in shipped prose)
  - **UPDATE:** `buildComplianceRows` in `.bkit/core/engine/commands/comply.ts`: stamp a single-line one-sentence `summary` on each `compliance` row naming `workflow`, `ruleId` and `verdict` (plus `evidence` when failing)
  - **UPDATE:** `workflows.ts` in `.bkit/core/engine/commands/workflow/workflows.ts`: stamp single-line one-sentence `summary` fields on `counterRow` (naming `workflow`, `counter.name` and `value`) and `outcomeRow` (naming `workflow`, `ending` and `parentSha` / `pr`) in `close`
  - **UPDATE:** `restateOutcome` in `.bkit/core/engine/commands/workflow/run-facts.ts`: compute and set an updated single-line one-sentence `summary` reflecting the restated `ending` and CI dispatch outcome, including when restating an older `outcome` row that lacked `summary`
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.test.ts`: add `summary` defaults to the 8 fixture builders that lacked one (`complianceEvent`, `outcomeEvent`, `counterEvent`, `frictionEvent`, `deferralEvent`, `failureEvent`, `chatEvent`, `runEvent`) and add unit tests for 11-kind `validate()` enforcement, long summaries, and tolerant `parse` / `fold` / `queryLedger` reads on older summaryless rows
  - **UPDATE:** `.bkit/core/engine/commands/comply.test.ts`: add `summary` to `makeRow` and assert `buildComplianceRows` emits a single-line one-sentence `summary` per rule
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: add `summary` to literal `outcome` fixtures and assert `restateOutcome` refreshes `summary` and handles older summaryless `outcome` rows
  - **UPDATE:** `.bkit/core/engine/commands/workflow/runs.test.ts`: add `summary` to the `closedRun` `outcome` fixture so close-dispatch tests pass `validate()`
  - **DONE WHEN:** `validate()` rejects missing, blank or multiline `summary` across all 11 kinds with no character cap, `.bkit/core/.bkit/jsonl.md` examples and field tables pass `telemetry.test.ts`, `comply.ts` / `workflows.ts` / `run-facts.ts` stamp one-sentence summaries, and `telemetry.test.ts`, `comply.test.ts`, `run-facts.test.ts`, `runs.test.ts` and `workflows.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `validate requires a single-line non-empty summary across all 11 kinds with no length cap` fails on `validate` accepting rows with missing, blank or multiline `summary` across the 11 ledger kinds
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `older rows without summary remain readable through parse fold and queryLedger` fails on `validate` accepting a summaryless write alongside older summaryless rows read through `parse`, `fold` and `queryLedger`
    - `.bkit/core/engine/commands/comply.test.ts` `buildComplianceRows writes a one-sentence summary per rule row` fails on `buildComplianceRows` omitting `summary` from `compliance` rows
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `restateOutcome writes an updated summary and handles older summaryless outcome rows` fails on `restateOutcome` omitting or failing to update `summary` when restating an `outcome` row

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Update `ledgers.ts`, `audit-report.ts` and `roadmap.ts` so `append` refuses missing summaries, updates backfill `summary`, and `--brief` covers every ledger
  - **READ:** `docs/capabilities.md`: `§ Register` and `§ Architecture — packages` (keep `ledgers.ts` free of imports from `tests.ts`, `steps.ts` or `context.ts`)
  - **READ:** `COMPACT_LEDGERS` in `.bkit/core/engine/ledgers/compact.ts`: confirm `issues` maps to `.bkit/issues.jsonl`
  - **UPDATE:** `unjustifiedRow` in `.bkit/core/engine/commands/workflow/ledgers.ts`: preserve a non-blank prior `summary` or synthesize a one-sentence `summary` naming `fid` and the adjudicated deferral `key` when `row` lacks `summary` so `triageDeferrals` passes `appendLedgerRows` on older summaryless deferrals
  - **UPDATE:** `briefRow` in `.bkit/core/engine/commands/workflow/ledgers.ts`: expose `identity(normalize(stored))` as `brief.key` on composite-identity rows (`compliance`, `counter`, `outcome`) that carry no `key`, synthesize a one-sentence fallback `summary` for older `compliance`, `counter`, `outcome`, `chat` and `run` rows that carry neither `summary` nor `description` (keeping existing `description` truncation and keyless/descriptionless `deferral` behaviour intact), and allow `--ledger=issues` (`.bkit/issues.jsonl`) in `query` and `ledgersCommand.verbs.query`
  - **UPDATE:** `auditLedgerRows` in `.bkit/core/engine/commands/workflow/audit-report.ts`: in `carriedRow`, backfill `summary: e.title` when `prior["summary"]` is missing or blank so carrying forward an older `failure` row clears `bkit ledgers append`, and note in `ledgerKeys` why it reads whole rows
  - **UPDATE:** `featureRow` in `.bkit/core/engine/commands/workflow/roadmap.ts`: stamp a single-line one-sentence `summary` on every `feature` row produced by `bkit roadmap feature` / `bkit roadmap mirror` while keeping `foldRoadmap` tolerant of older `.bkit/issues.jsonl` rows without `summary`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/ledgers.test.ts`: add `summary` to literal `outcome`, `compliance` and `counter` fixtures in existing `append` tests, and add unit tests for `append` refusing missing/blank `summary` across all 6 append ledgers while accepting >200-char summaries, `triage` backfilling `summary` on older summaryless deferrals, and `query --brief` / `--key=` working across `--ledger=issues` and `--ledger=stats` (including older summaryless rows)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/audit-report.test.ts`: add unit test verifying `auditLedgerRows` backfills `summary` when carrying forward an older summaryless `failure` row
  - **UPDATE:** `.bkit/core/engine/commands/workflow/roadmap.test.ts`: assert `bkit roadmap feature` writes a non-empty one-sentence `summary` and rejects `--row` inputs missing `summary` while `fold` still renders older rows with `summary: null` or `""`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit ledgers append` exits 8 on missing/blank `summary` across all 6 append ledgers and accepts long summaries, `bkit ledgers query --brief` and `--key=` work on `--ledger=issues` and `--ledger=stats` (including older summaryless rows), `unjustifiedRow`, `carriedRow` and `featureRow` stamp valid summaries, and `ledgers.test.ts`, `audit-report.test.ts` and `roadmap.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `append refuses missing or blank summary across all append ledgers and accepts long summaries` fails on `bkit ledgers append` accepting rows missing or blanking `summary`
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `triage backfills summary when adjudicating an older summaryless deferral row` fails on `unjustifiedRow` omitting `summary` when adjudicating a summaryless deferral row
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `query brief lists issues and stats ledgers including older summaryless rows and opens stats rows by key` fails on `bkit ledgers query` refusing `--ledger=issues` and emitting empty `{}` brief rows on older summaryless `stats` entries
    - `.bkit/core/engine/commands/workflow/audit-report.test.ts` `auditLedgerRows backfills summary when carrying an older summaryless failure row` fails on `auditLedgerRows` omitting `summary` when `prior` has no `summary`
    - `.bkit/core/engine/commands/workflow/roadmap.test.ts` `roadmap feature stamps summary on new feature rows and refuses summaryless row input` fails on `bkit roadmap feature` omitting `summary` on newly created `.bkit/issues.jsonl` rows

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Update friction recurrence in `journal.ts` and `chat` / `run` writers in `scripts/harvest/bkit-harvest.mjs`
  - **READ:** `docs/observability.md`: `§ Signals`, `§ Tracker reporting diagnostics` and `§ Log Format` (`[bkit-telemetry]` and `[bkit-harvest]` prefixes)
  - **READ:** `docs/technology.md`: `§ Stack` (Node test runner `pnpm test:harvest` executes `bkit-harvest.test.mjs` directly without `tsx`)
  - **READ:** `docs/security.md`: privacy / non-leakage boundaries on fingerprinted harvest records
  - **READ:** `harvestConsumer` in `scripts/harvest/ledgers.ts`: confirm copied `.bkit/stats.jsonl` and `.bkit/friction.jsonl` rows use tolerant `parse()` so older consumer rows remain readable
  - **UPDATE:** `appendFrictionRow` in `.bkit/core/engine/ledgers/journal.ts`: in `recurrence`, backfill `summary: row["summary"]` when `prior["summary"]` is missing or blank before running `validate(carried)` so an older `TRIAGED` friction winner preserves its `status` and fields while gaining a valid one-sentence `summary`
  - **UPDATE:** `writableRows` in `scripts/harvest/bkit-harvest.mjs`: stamp privacy-preserving single-line one-sentence `summary` strings in `chatRow` (using `platform`, `usage.total.turns`, `workflows` and `scan.settled`, never repo slugs, raw issue numbers, FID text, paths, branch names or prompt text) and `runRows` (using `run.workflow`, ordinal `n`, `ending` and `fidFp`, never FID text, paths or branch names), update the top-of-file schema comment, and reject rows with missing, blank or multiline `summary` in `writableRows()` with `[bkit-telemetry] ${r.kind} row ${r.key} not written: ...`
  - **UPDATE:** `.bkit/core/engine/ledgers/journal.test.ts`: add unit test verifying `appendFrictionRow` backfills `summary` from the new occurrence while keeping `TRIAGED` status and fields on an older summaryless `friction` row
  - **UPDATE:** `scripts/harvest/bkit-harvest.test.mjs`: add unit tests verifying `chatRow` and `runRows` stamp privacy-safe one-sentence `summary` strings (passing existing no-leak checks) and `writableRows` skips and logs `chat` / `run` rows with missing or blank `summary`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `appendFrictionRow` preserves `TRIAGED` state while backfilling `summary` on older summaryless friction rows, `chatRow` and `runRows` stamp leak-free one-sentence summaries, `writableRows` rejects summaryless rows, and `journal.test.ts`, `journal.integration.test.ts` and `pnpm test:harvest` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/journal.test.ts` `appendFrictionRow backfills summary while preserving triaged fields on an older summaryless winner` fails on `appendFrictionRow` losing `TRIAGED` status or failing validation when recurring on a summaryless `friction` row
    - `scripts/harvest/bkit-harvest.test.mjs` `chatRow and runRows stamp privacy-safe one-sentence summaries` fails on `chatRow` and `runRows` omitting `summary` from scanned `chat` and `run` rows
    - `scripts/harvest/bkit-harvest.test.mjs` `writableRows skips a chat or run row missing a summary` fails on `writableRows` accepting a `chat` or `run` row with a missing or blank `summary`

<!-- bkit:task 3 end -->

### Derived Test Matrix rows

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

## Deviations

Direct /bkit-build and full L scope are explicitly approved by the owner.
Product decisions: New entries across ALL 11 ledger kinds require a one-sentence summary with no hard character cap. Older rows remain readable. Cover ledgers.ts, roadmap and harvest writers (including the 2 writers outside the shared append path), the 4 ledger utilities, affected reads, and docs.
Off-limits files unless strictly required by a ledger callsite: steps.ts, tasks.ts, tests.ts, bkit-build.md, scripts/ci/bkit-test-awake.mjs.
Removes: missing/optional summary gaps across the 11 ledger kinds so --brief works on every ledger.
