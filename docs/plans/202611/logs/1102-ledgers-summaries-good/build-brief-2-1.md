# Brief: group 2 — Ledger maintenance utilities, brief-first reads, docs and mirror sync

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

- Group 1: Write-time summary validation, engine/harvest writers and brief listing across all 11 kinds — done
  - TASK 1: Enforce required one-sentence `summary` across all 11 kinds in `telemetry.ts`, `.bkit/core/.bkit/jsonl.md`, and stats/close writers — done
  - TASK 2: Update `ledgers.ts`, `audit-report.ts` and `roadmap.ts` so `append` refuses missing summaries, updates backfill `summary`, and `--brief` covers every ledger — done
  - TASK 3: Update friction recurrence in `journal.ts` and `chat` / `run` writers in `scripts/harvest/bkit-harvest.mjs` — done
- Group 2: Ledger maintenance utilities, brief-first reads, docs and mirror sync — this group
  - TASK 4: Add summary checks and same-`key` repairs to the four `bkit-utility-update-*` prompts and `.bkit/instructions.md` — open
  - TASK 5: Switch `bkit-debug-failure-diagnose` to `--brief` + `--key=` and state whole-row reasons across remaining reads and docs — open
  - TASK 6: Rebuild `dist/`, sync CLI docs and render snapshots, and re-render installed mirrors — open

## The work

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Add summary checks and same-`key` repairs to the four `bkit-utility-update-*` prompts and `.bkit/instructions.md`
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

- [ ] **TASK 5:** Switch `bkit-debug-failure-diagnose` to `--brief` + `--key=` and state whole-row reasons across remaining reads and docs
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

- [ ] **TASK 6:** Rebuild `dist/`, sync CLI docs and render snapshots, and re-render installed mirrors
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

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Enforce required one-sentence `summary` across all 11 kinds in `telemetry.ts`, `.bkit/core/.bkit/jsonl.md`, and stats/close writers — `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/engine/commands/comply.ts`, `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/engine/commands/workflow/run-facts.ts`, `.bkit/core/engine/ledgers/telemetry.test.ts`, `.bkit/core/engine/commands/comply.test.ts`, `.bkit/core/engine/commands/workflow/run-facts.test.ts`, `.bkit/core/engine/commands/workflow/runs.test.ts`
- TASK 2 (group 1, done): Update `ledgers.ts`, `audit-report.ts` and `roadmap.ts` so `append` refuses missing summaries, updates backfill `summary`, and `--brief` covers every ledger — `.bkit/core/engine/commands/workflow/ledgers.ts`, `.bkit/core/engine/commands/workflow/audit-report.ts`, `.bkit/core/engine/commands/workflow/roadmap.ts`, `.bkit/core/engine/commands/workflow/ledgers.test.ts`, `.bkit/core/engine/commands/workflow/audit-report.test.ts`, `.bkit/core/engine/commands/workflow/roadmap.test.ts`
- TASK 3 (group 1, done): Update friction recurrence in `journal.ts` and `chat` / `run` writers in `scripts/harvest/bkit-harvest.mjs` — `.bkit/core/engine/ledgers/journal.ts`, `scripts/harvest/bkit-harvest.mjs`, `.bkit/core/engine/ledgers/journal.test.ts`, `scripts/harvest/bkit-harvest.test.mjs`

Reuse Inventory rows left out: 3; Architecture entries left out: 0 — read them in docs/plans/202611/1102-ledgers-summaries-good-plan.md § Reuse Inventory and § Architecture & Component Changes.

## Deviations

Direct /bkit-build and full L scope are explicitly approved by the owner.
Product decisions: New entries across ALL 11 ledger kinds require a one-sentence summary with no hard character cap. Older rows remain readable. Cover ledgers.ts, roadmap and harvest writers (including the 2 writers outside the shared append path), the 4 ledger utilities, affected reads, and docs.
Off-limits files unless strictly required by a ledger callsite: steps.ts, tasks.ts, tests.ts, bkit-build.md, scripts/ci/bkit-test-awake.mjs.
Removes: missing/optional summary gaps across the 11 ledger kinds so --brief works on every ledger.
