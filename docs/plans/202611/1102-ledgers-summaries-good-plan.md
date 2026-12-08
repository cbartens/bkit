# Ledger Summaries Across All Kinds and Brief-First Reads Implementation Plan

## Context & Goals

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

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Search-term or file-path filtering on `bkit ledgers query` | Issue non-goal; brief listing + `--key=` covers this issue | [#546 — Feature: Knowledge store ledger upgrade bkit brain](https://github.com/cbartens/bkit/issues/546) |
| Hard character-length rejection in `bkit ledgers append` | Owner settled no hard character cap on write so runs never fail over wording length | Settled product decision on [#1102 — Ledgers: make summaries good enough to judge from, and read by summary everywhere](https://github.com/cbartens/bkit/issues/1102) |
| Upgrade migration to backfill consumer ledgers automatically | Commit `07a30efcf` + fallback summaries keep older rows readable in `--brief` without gating upgrades | Settled comment on [#1102 — Ledgers: make summaries good enough to judge from, and read by summary everywhere](https://github.com/cbartens/bkit/issues/1102) |
| Editing `steps.ts`, `tasks.ts`, `tests.ts`, `bkit-build.md` or `scripts/ci/bkit-test-awake.mjs` | Explicitly marked off-limits in the session prompt (`steps.ts` and `bkit-build.md` already stamp valid summaries) | Session prompt constraints |

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — ledger codec, command dispatcher, roadmap fold, compliance grader, canonical `.bkit/core/` sources and `dist/` output | `docs/architecture.md` § Package boundaries, § Knowledge / Decisions JSONL Ledgers, § Roadmap Ledger & Board, § Compliance Grader Subsystem and § File placement | covered | None. |
| technology | `docs/technology.md` | yes — TypeScript `dist/` build, Vitest unit tier (`*.test.ts`), Node test runner (`*.test.mjs`), Prettier table checks and Vale prose lint | `docs/technology.md` § Stack, § Build & Output and § Conventions | covered | None. |
| security | `docs/security.md` | yes — CLI row validation in `telemetry.ts` and PII / fingerprint boundaries on harvest records | `docs/security.md` § Input validation and § Untrusted Content & Prompt Injection | covered | None. |
| testing | `docs/testing.md` | yes — colocated Vitest unit tests, `bkit-harvest.test.mjs` runner, `pnpm bkit:test:file` and `bkit:gate:changed` | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live, § Test data and § Running locally | covered | None. |
| capabilities | `docs/capabilities.md` | yes — module boundaries between `commands` and `ledgers` and avoiding `ledgers -> tests -> steps` cycles | `docs/capabilities.md` § Register and § Architecture — packages | covered | None. |
| data-schema | `docs/data-schema.md` | yes — checkout and harvest JSONL record overview, delegating per-kind field contracts to `.bkit/jsonl.md` | `docs/data-schema.md` § Checkout records and § Maintainer harvest records | covered | None (`docs/data-schema.md` delegates per-kind fields to `.bkit/jsonl.md`). |
| observability | `docs/observability.md` | yes — `[bkit-telemetry]`, `[bkit-comply]`, `[bkit-roadmap]` and `[bkit-harvest]` diagnostic prefixes and fail-open telemetry contracts | `docs/observability.md` § Signals, § Tracker reporting diagnostics, § Bookkeeping effects and receipts and § Log Format | covered | None. |
| jsonl | `.bkit/jsonl.md` | yes — canonical ledger schema, per-kind fields, `--brief` read idiom, summary rules and worked examples | `.bkit/core/.bkit/jsonl.md` § Read Idiom, § Per-Kind Fields, § Summary vs Description, § Updating a Row and § Examples | partial | Marks `summary?` optional on 4 kinds and omits `summary` on `compliance`, `outcome`, `counter`, `chat` and `run`; update in TASK 1 and TASK 5, then mirror in TASK 6. |
| workflows | `.bkit/workflows.md` | yes — telemetry ledger overview and append/query conventions | `.bkit/core/.bkit/workflows.md` § Telemetry Ledgers | partial | Note required one-sentence `summary` across ledger kinds and `--ledger=issues` query support in TASK 5, then mirror in TASK 6. |
| cli | `.bkit/cli.md` | yes — generated CLI flag/help reference for `bkit ledgers` and `bkit context ledger-scan` | `.bkit/core/.bkit/cli.md` § `ledgers` | partial | Regenerate via `pnpm cli:sync` in TASK 6 after `ledgers.ts` and `context.ts` spec updates. |
| instructions | `.bkit/instructions.md` | yes — shared ledger clauses (`ledger-fold`, `ledger-query-each`), new summary-check utility clause and `## Local Instructions` | `.bkit/instructions.md` § `ledger-fold`, § `ledger-query-each` and `## Local Instructions` | partial | Add utility summary-check clause, update `ledger-query-each` whole-row rationale and sync local entries in TASK 4 and TASK 5. |
| authoring | `.bkit/authoring.md` | yes — authoring rules for prompts, workflows and shipped `.bkit/` docs (complete sentences, capitals only for invariants, no internal issue numbers or ledger keys) | `.bkit/core/.bkit/authoring.md` § Which Sections Apply, § All Agent-Read Files and § Docs | covered | None. |
| design | `docs/design.md` | no — CLI, JSONL ledger and markdown prompt/doc changes with no UI surface | `none` | none | Not applicable — no UI surface. |
| deployments | `docs/deployments.md` | no — no CI workflow, branch protection or release pipeline change | `none` | none | Not applicable — no CI or release change. |
| setup | `docs/setup.md` | no — local developer setup and environment variables do not change | `none` | none | Not applicable — no setup change. |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Write-time `summary` validation across all 11 ledger kinds and tolerant reading of older rows | `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/engine/ledgers/telemetry.test.ts` | `git grep -n "export function validate\|export function queryLedger\|summary" .bkit/core/engine/ledgers/telemetry.ts`, `docs/capabilities.md` | `validate()`, payload interfaces, `identity()` and `queryLedger()` in `.bkit/core/engine/ledgers/telemetry.ts` plus `.bkit/core/.bkit/jsonl.md` | EXTEND | Require single-line non-empty `summary` across all 11 kinds in `validate()` (with no length cap), keep `parse` / `fold` / `queryLedger` tolerant, allow composite `identity()` lookup in `queryLedger` when `e.key` is absent, and update `.bkit/core/.bkit/jsonl.md` `§ Per-Kind Fields`, `§ Summary vs Description` and `§ Examples`. |
| Machine-generated stats rows (`compliance`, `counter`, `outcome`) and CI dispatch outcome restatement | `.bkit/core/engine/commands/comply.ts`, `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/engine/commands/workflow/run-facts.ts`, `.bkit/core/engine/commands/comply.test.ts`, `.bkit/core/engine/commands/workflow/run-facts.test.ts`, `.bkit/core/engine/commands/workflow/runs.test.ts` | `git grep -n "appendLedgerRows" .bkit/core/engine/commands/` | `buildComplianceRows()` in `comply.ts`, `counterRow` / `outcomeRow` in `workflows.ts`, and `restateOutcome()` in `run-facts.ts` | EXTEND | Stamp deterministic one-sentence `summary` strings on `compliance`, `counter` and `outcome` rows and refresh `summary` in `restateOutcome()`. |
| `bkit ledgers append` refusal, `triage` / `audit` carry-forward summary backfill, `roadmap feature` writer and `--brief` on every ledger | `.bkit/core/engine/commands/workflow/ledgers.ts`, `.bkit/core/engine/commands/workflow/audit-report.ts`, `.bkit/core/engine/commands/workflow/roadmap.ts`, `.bkit/core/engine/commands/workflow/ledgers.test.ts`, `.bkit/core/engine/commands/workflow/audit-report.test.ts`, `.bkit/core/engine/commands/workflow/roadmap.test.ts` | `git grep -n "briefRow\|unjustifiedRow\|appendLedgerRows" .bkit/core/engine/commands/workflow/ledgers.ts`, `git grep -n "featureRow\|appendFeature" .bkit/core/engine/commands/workflow/roadmap.ts` | `appendLedgerRows()`, `unjustifiedRow()`, `briefRow()` and `query()` in `ledgers.ts`, `carriedRow()` in `audit-report.ts`, and `featureRow()` in `roadmap.ts` | EXTEND | Add `--ledger=issues` to `query()`, synthesize fallback `summary` and composite `key` on older `stats` rows in `briefRow()`, backfill missing `summary` in `unjustifiedRow()` and `carriedRow()`, and stamp `summary` in `featureRow()`. |
| Friction recurrence and harvest `chat` / `run` writers outside `bkit ledgers append` | `.bkit/core/engine/ledgers/journal.ts`, `scripts/harvest/bkit-harvest.mjs`, `.bkit/core/engine/ledgers/journal.test.ts`, `scripts/harvest/bkit-harvest.test.mjs` | `git grep -n "appendFrictionRow\|recurrence" .bkit/core/engine/ledgers/journal.ts`, `git grep -n "writableRows\|kind: \"chat\"\|kind: \"run\"" scripts/harvest/bkit-harvest.mjs` | `appendFrictionRow()` / `recurrence()` in `journal.ts` and `chatRow()`, `runRows()` and `writableRows()` in `scripts/harvest/bkit-harvest.mjs` | EXTEND | Backfill `summary` from `row` when recurring on an older summaryless `friction` row, stamp fingerprint-only one-sentence summaries in `chatRow()` and `runRows()`, and reject missing or blank `summary` in `writableRows()`. |
| Summary checks in the four ledger update utilities, `--brief` switch in `bkit-debug-failure-diagnose`, and whole-row rationales across reads | `.bkit/instructions.md`, `.bkit/core/prompts/bkit-utility-update-knowledge.md`, `.bkit/core/prompts/bkit-utility-update-decisions.md`, `.bkit/core/prompts/bkit-utility-update-deferrals.md`, `.bkit/core/prompts/bkit-utility-update-failures.md`, `.bkit/core/prompts/bkit-debug-failure-diagnose.md`, `.bkit/core/prompts/bkit-ship-deferred-sweep.md`, `.bkit/core/prompts/bkit-audit-generate.md`, `.bkit/core/prompts/bkit-utility-update-roadmap.md`, `.bkit/core/workflows/bkit-plan.md`, `.bkit/core/workflows/bkit-ship.md`, `.bkit/core/engine/commands/workflow/context.ts`, `.bkit/core/engine/commands/stats.ts`, `.bkit/core/engine/commands/analysis.ts`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/commands/workflow/context.test.ts` | `git grep -n "ledgers query\|ledger-scan" .bkit/core/prompts/ .bkit/core/workflows/ .bkit/instructions.md` | Existing utility prompts, `.bkit/instructions.md` `ledger-*` clauses, prompt/workflow read steps and `ledgerScan` in `context.ts` | EXTEND | Add shared summary-check instruction to `.bkit/instructions.md` and the four utility prompts, switch `bkit-debug-failure-diagnose` to `--brief` + `--key=`, and state whole-row reasons in place on the remaining prompt, workflow and engine reads while keeping word ceilings exact. |
| Compiled `dist/`, CLI doc sync, render snapshots and installed mirrors | `dist/ledgers/telemetry.js`, `dist/ledgers/journal.js`, `dist/commands/comply.js`, `dist/commands/workflow/ledgers.js`, `dist/commands/workflow/roadmap.js`, `dist/commands/workflow/workflows.js`, `dist/commands/workflow/run-facts.js`, `dist/commands/workflow/audit-report.js`, `dist/commands/workflow/context.js`, `.bkit/core/.bkit/cli.md`, `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`, `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`, `.bkit/version` | `package.json` `bkit:generate`, `build`, `cli:sync`, `instructions:sync` | `pnpm build`, `pnpm cli:sync`, `pnpm instructions:sync`, `vitest run .bkit/core/engine/render -u`, and `pnpm tsx .bkit/core/engine/cli.ts upgrade` | EXTEND | Rebuild compiled `dist/` outputs, sync `.bkit/core/.bkit/cli.md`, refresh workflow render snapshots, and re-render `.bkit/` and host mirrors. |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Write-time summary validation, engine/harvest writers and brief listing across all 11 kinds

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Enforce required one-sentence `summary` across all 11 kinds in `telemetry.ts`, `.bkit/core/.bkit/jsonl.md`, and stats/close writers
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

- [x] **TASK 2:** Update `ledgers.ts`, `audit-report.ts` and `roadmap.ts` so `append` refuses missing summaries, updates backfill `summary`, and `--brief` covers every ledger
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

- [x] **TASK 3:** Update friction recurrence in `journal.ts` and `chat` / `run` writers in `scripts/harvest/bkit-harvest.mjs`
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

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Ledger maintenance utilities, brief-first reads, docs and mirror sync

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Add summary checks and same-`key` repairs to the four `bkit-utility-update-*` prompts and `.bkit/instructions.md`
  - **READ:** `.bkit/core/.bkit/authoring.md`: `§ Which Sections Apply` and `§ All Agent-Read Files` (one instruction per bullet, capitals only for invariants, shared wording in `.bkit/instructions.md`)
  - **READ:** `SHARED_MIN` in `.bkit/core/engine/tools/instructions.ts`: shared prompt sentences (`>= 2` prompt carriers) must live in `.bkit/instructions.md` `## Clauses`
  - **READ:** `agent-text-ceiling.test.ts` in `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`: unstaged prompt edits must keep exact word count parity with `scripts/gate/bkit-text-ceiling.json` (`pnpm bkit:text:ceiling check`)
  - **UPDATE:** `§ ledger-query-each` in `.bkit/instructions.md`: retire the old wording and state in place that cross-ledger impact queries whole rows (without `--brief`) because `references`, `description` and field locators are omitted by `--brief`, and add shared `## Clauses` entries for the four ledger utilities' Step 3 whole-row rationale and summary-check / rewrite step
  - **UPDATE:** `.bkit/core/prompts/bkit-utility-update-knowledge.md`: state in Step 3 why it reads whole rows (it checks every active row's full claims, locators and `summary`), check each remaining row's `summary` against `.bkit/jsonl.md` `§ Summary vs Description` and `§ Updating a Row` (rewriting `summary` as one sentence when missing, vague, multi-sentence / overly long or out of date after an edit, without changing `status` on a summary-only fix), include summary fixes in Step 6 appends and `Updated` / report output, and keep prompt word count exact (`pnpm bkit:text:ceiling check`)
  - **UPDATE:** `.bkit/core/prompts/bkit-utility-update-decisions.md`: add the matching Step 3 whole-row rationale and `summary` check / same-`key` append repair, keeping prompt word count exact
  - **UPDATE:** `.bkit/core/prompts/bkit-utility-update-deferrals.md`: add the matching Step 3 whole-row rationale and `summary` check / same-`key` append repair across open/triaged rows, keeping prompt word count exact
  - **UPDATE:** `.bkit/core/prompts/bkit-utility-update-failures.md`: add the matching Step 3 whole-row rationale and `summary` check / same-`key` append repair across open/triaged rows, keeping prompt word count exact
  - **UPDATE:** `## Local Instructions` in `.bkit/instructions.md`: sync `bkit-utility-update-knowledge`, `bkit-utility-update-decisions`, `bkit-utility-update-deferrals` and `bkit-utility-update-failures` local instruction entries
  - **UPDATE:** `.bkit/core/engine/tools/instructions.test.ts`: add unit tests asserting all four `bkit-utility-update-*` prompts carry the summary-check instruction and that `ledger-query-each` states why cross-ledger impact queries whole rows
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 0, `pnpm bkit:text:ceiling check` exits 0, and `instructions.test.ts`, `instructions-coverage.test.ts` and `instructions-sources.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `ledger update utilities check and repair row summaries across all four ledgers` fails on missing summary-check clause and carrier coverage across the four `bkit-utility-update-*` prompts
    - `.bkit/core/engine/tools/instructions.test.ts` `ledger-query-each states why cross-ledger impact queries whole rows` fails on `ledger-query-each` not stating why cross-ledger impact search omits `--brief`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Switch `bkit-debug-failure-diagnose` to `--brief` + `--key=` and state whole-row reasons across remaining reads and docs
  - **READ:** `.bkit/core/.bkit/authoring.md`: `§ Docs`, `§ Prompts and Workflows` and `§ Workflows Only`
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-diagnose.md`: switch Step 6 (`Read the historical gotchas`) to list active winners with `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, match candidate rows from `summary` by symptom, error class or workflow step, and open only matching candidates in full with `bkit ledgers query --ledger=knowledge --key=<key>` before recording confirmed matches in `Prior Knowledge`
  - **UPDATE:** `.bkit/core/prompts/bkit-ship-deferred-sweep.md`: state in place in Step 7 why `bkit ledgers query --ledger=deferrals` reads whole rows (matching existing FID deferrals inspects `references`, `reason` and `description`, which `--brief` omits)
  - **UPDATE:** `.bkit/core/prompts/bkit-audit-generate.md`: state in place in Step 9 why `bkit ledgers query --ledger=failures` reads whole rows (deduplicating findings by `file:line`, test title or error signature inspects `references` and `description`, which `--brief` omits)
  - **UPDATE:** `.bkit/core/prompts/bkit-utility-update-roadmap.md`: state in place in Step 5 why `bkit ledgers query --ledger=deferrals` and `--ledger=failures` read whole rows (ranking and domain grouping require `severity`, `firstTs`/`ts`, `category`, `references` and `description`, which `--brief` omits), keeping total `.bkit/core/prompts/*.md` words exact against `scripts/gate/bkit-text-ceiling.json`
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: state in place in Step 4 sub-step 3 why `bkit context ledger-scan` writes whole matching `deferrals` / `failures` rows (downstream shell-less plan reviewers and generator inspect full row fields), keeping total `.bkit/core/workflows/*.md` words exact against `scripts/gate/bkit-text-ceiling.json`
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: state in place in Step 5 `Read:` and Step 6 sub-step 1 why whole deferral lines are supplied (`@bkit-ship-deferred-sweep` and `@bkit-ship-update-docs` inspect full `reason`, `references` and `description` fields), keeping total `.bkit/core/workflows/*.md` words exact against `scripts/gate/bkit-text-ceiling.json`
  - **UPDATE:** `## Local Instructions` in `.bkit/instructions.md`: refresh local entries for `bkit-debug-failure-diagnose`, `bkit-ship-deferred-sweep`, `bkit-audit-generate`, `bkit-utility-update-roadmap`, `bkit-plan` and `bkit-ship`
  - **UPDATE:** `ledgerScan` in `.bkit/core/engine/commands/workflow/context.ts`: state in `ledgerScan` doc comment and `"ledger-scan"` verb `summary` why whole matching JSONL lines are written into derived artifacts instead of `--brief`
  - **UPDATE:** `STATS_SOURCES` in `.bkit/core/engine/commands/stats.ts`: note in comments why repository stats reporting reads whole ledger rows in memory (aggregating numeric `lines`, `steps`, `time`, `rule`, `counter` and `reason` blocks absent from `--brief`)
  - **UPDATE:** `runAnalysis` in `.bkit/core/engine/commands/analysis.ts`: note in comments why repository stats analysis folds whole rows in memory rather than querying `--brief`
  - **UPDATE:** `§ Read Idiom` in `.bkit/core/.bkit/jsonl.md`: document `--ledger=issues` and `--ledger=stats` brief-listing and `--key=` behaviour (including composite keys and fallback summaries on older rows)
  - **UPDATE:** `§ Telemetry Ledgers` in `.bkit/core/.bkit/workflows.md`: document `--brief` + `--key=` across all 6 ledgers and the universal one-sentence `summary` requirement
  - **UPDATE:** `.bkit/core/engine/tools/instructions.test.ts`: add unit test asserting `bkit-debug-failure-diagnose` uses `--brief` + `--key=` and whole-row reads in `bkit-ship-deferred-sweep`, `bkit-audit-generate`, `bkit-utility-update-roadmap`, `bkit-plan` and `bkit-ship` state their reasons in place with clean instruction sync
  - **UPDATE:** `.bkit/core/engine/commands/workflow/context.test.ts`: add unit test asserting `bkit context ledger-scan --help` states why whole matching ledger lines are written
  - **DEPENDS ON:** 2, 4
  - **DONE WHEN:** `bkit-debug-failure-diagnose` uses `--brief` + `--key=`, every remaining whole-row read in prompts, workflows and engine readers states why in place, `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and `pnpm bkit:text:ceiling check` exit 0, and `instructions.test.ts`, `context.test.ts` and `bkit:lint:prose` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `prompt and workflow ledger reads use brief with key or state why whole rows are needed` fails on `bkit-debug-failure-diagnose` omitting `--brief` and `--key=` and on whole-row prompt and workflow reads omitting an in-place reason
    - `.bkit/core/engine/commands/workflow/context.test.ts` `ledger-scan help states why whole matching ledger lines are written` fails on `bkit context ledger-scan --help` not stating why whole rows are written instead of `--brief`

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Rebuild `dist/`, sync CLI docs and render snapshots, and re-render installed mirrors
  - **READ:** `docs/architecture.md`: `§ Host mirrors`, `§ Consumer Integration Model` and `dist/` compiler output
  - **READ:** `docs/technology.md`: `§ Build & Output` and `§ Conventions` (`bkit:check:dist`, `cli:sync`, render snapshots and `bkit check`)
  - **UPDATE:** `dist/ledgers/telemetry.js`: rebuild compiled engine output via `pnpm build` (along with `dist/ledgers/journal.js`, `dist/commands/comply.js`, `dist/commands/stats.js`, `dist/commands/analysis.js` and `dist/commands/workflow/{ledgers,roadmap,workflows,run-facts,audit-report,context}.js`)
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: sync CLI command documentation from updated `ledgers` and `context` specs via `pnpm cli:sync`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: refresh render snapshot for the `bkit-plan.md` Step 4 wording update via `vitest run .bkit/core/engine/render -u`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: refresh render snapshot for the `bkit-ship.md` Step 5/6 wording update via `vitest run .bkit/core/engine/render -u`
  - **UPDATE:** `.bkit/version`: re-render installed `.bkit/*.md` and host workflow/prompt mirrors and update canonical hashes via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **DEPENDS ON:** 1, 2, 3, 4, 5
  - **DONE WHEN:** `pnpm build` and `pnpm bkit:check:dist` exit 0, `node dist/cli.js help` exits 0 (confirming no ESM cycle), `pnpm cli:sync` and `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exit 0 with no pending writes, `pnpm tsx .bkit/core/engine/cli.ts upgrade` and `node dist/cli.js check` exit 0 with 0 drift writes, and render and dogfood parity tests pass
  - **TEST FIRST:** n/a — compiled `dist/` build, generated CLI doc sync, render snapshot refresh and mirror regeneration

<!-- bkit:task 6 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 7 start -->

- [x] **TASK 7:** `carriedRow` in `audit-report.ts` preserves multiline legacy `summary` and unsanitized finding titles, causing `bkit ledgers append` to reject the entire audit batch with exit 8
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/audit-report.ts:127` · **Round:** 1
  - **DONE WHEN:** `carriedRow` checks `!/[\r\n]/.test(prior["summary"])` before keeping a prior `summary` (falling back to a single-line `e.title`, matching `unjustifiedRow` and `recurrence`), both `carriedRow` and `auditLedgerRows` collapse `/\s*[\r\n]+\s*/g` in `e.title` so every emitted `failure` row clears `validate()` (`.bkit/core/.bkit/jsonl.md` § Write Idiom, § Summary vs Description), and `dist/commands/workflow/audit-report.js` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/audit-report.test.ts` `auditLedgerRows replaces multiline prior summary and sanitizes title newlines so rows pass validate` fails on `carriedRow` preserving `prior["summary"]` containing a newline verbatim and `auditLedgerRows` emitting multiline `summary` values that `validate()` rejects

<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->

- [x] **TASK 8:** `statsFallbackSummary` emits `#null` on normalized schema-1 `run` rows, `=null` on null counters, leading whitespace on blank fields, and multiline text on embedded newlines
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:2230` · **Round:** 1
  - **DONE WHEN:** `statsFallbackSummary` treats `null` as absent on `run.n` (which `oldRun` in `telemetry.ts:1266` emits) and `counter.value`, falls back on blank or whitespace-only values for `by.workflow`, `rule.id`, `rule.verdict`, `counter.name`, `ending` and `session.platform`, collapses `/\s*[\r\n]+\s*/g` on all interpolated fields so every fallback summary is single-line with no `#null`, `=null` or leading whitespace (`.bkit/core/.bkit/jsonl.md` § Read Idiom, § Summary vs Description), and `dist/commands/workflow/ledgers.js` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `query brief synthesizes clean single-line fallback summaries for schema-1 null ordinals and blank or multiline stats fields` fails on `statsFallbackSummary` emitting `#null` for a schema-1 `run` row without `run`, `=null` for `counter.value: null`, a leading space for `session.platform: ""`, and embedded newlines from legacy fields

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** `briefRow` and `queryLedger` diverge on `null` or empty-string `key` fields on composite-key `stats` rows, breaking `--brief` to `--key=` round-trip lookups
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:2276` · **Round:** 1
  - **DONE WHEN:** `briefRow` (`.bkit/core/engine/commands/workflow/ledgers.ts:2276`) and `queryLedger` (`.bkit/core/engine/ledgers/telemetry.ts:2052`) both treat `null`, empty or whitespace-only `key` values on composite-key rows (`compliance`, `counter`, `outcome`) as absent and resolve them identically to `identity(norm)` so `--brief` always prints the composite identity and `--key=<brief.key>` always reopens the whole row (`.bkit/core/.bkit/jsonl.md` § Read Idiom), with `dist/commands/workflow/ledgers.js` and `dist/ledgers/telemetry.js` rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `query brief and key filter resolve null or empty key on composite stats rows to composite identity` fails on `briefRow` emitting `key: null` or `key: ""` instead of the composite identity and `query --key` returning zero rows for those entries
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `queryLedger matches composite identity when a stats row carries an empty string key` fails on `queryLedger` evaluating `"" ?? identity(e)` to `""` and returning zero rows for the composite identity

<!-- bkit:task 9 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 2 findings

<!-- bkit:task 10 start -->

- [x] **TASK 10:** Polynomial ReDoS (CWE-1333) in `/\s*[\r\n]+\s*/g` lets a whitespace-padded commit subject, stats field, audit title, or dispatch reason stall CLI summary sanitization in quadratic time
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/comply.ts:233` · **Round:** 2
  - **DONE WHEN:** All five newly introduced `/\s*[\r\n]+\s*/g` single-line sanitizers (`.bkit/core/engine/commands/comply.ts:233`, `.bkit/core/engine/commands/workflow/audit-report.ts:54`, `.bkit/core/engine/commands/workflow/ledgers.ts:2230`, `.bkit/core/engine/commands/workflow/run-facts.ts:596` and `:598`, and `scripts/harvest/bkit-harvest.mjs:904`) replace the backtracking regex with a linear-time sanitizer (such as `value.split(/[\r\n]+/).map((part) => part.trim()).filter(Boolean).join(" ")`) so untrusted commit subjects, stats fields, audit finding titles, and CI dispatch messages collapse newlines in O(n) time (`docs/security.md` § Input validation, § Untrusted Content & Prompt Injection), and the rebuilt `dist/commands/comply.js`, `dist/commands/workflow/audit-report.js`, `dist/commands/workflow/ledgers.js`, and `dist/commands/workflow/run-facts.js` match
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/comply.test.ts` `buildComplianceRows sanitizes large whitespace-padded evidence in linear time without ReDoS` fails on `buildComplianceRows` stalling past 500 ms (~3.4 s measured in V8 on 50,000 spaces) when `evidence` holds a long horizontal-whitespace run due to quadratic backtracking in `/\s*[\r\n]+\s*/g`
    - `.bkit/core/engine/commands/workflow/audit-report.test.ts` `auditLedgerRows sanitizes large whitespace-padded finding titles in linear time without ReDoS` fails on `auditLedgerRows` stalling past 500 ms (~8.5 s measured in V8 on 60,000 spaces) when a finding `title` holds a long horizontal-whitespace run due to quadratic backtracking in `singleLine`
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `query brief synthesizes stats fallback summaries for large whitespace-padded fields in linear time without ReDoS` fails on `bkit ledgers query --ledger=stats --brief` stalling past 500 ms when a legacy `stats` row's `rule.id` holds a 60,000-space horizontal-whitespace run due to quadratic backtracking in `cleanScalar`

<!-- bkit:task 10 end -->
<!-- bkit:group 4 end -->
