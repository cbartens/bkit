# Brief: group 1 — One decision order in rules, records and the engine (tests)

Plan: Rules: One Decision Order for All Agents Implementation Plan

## Why and what

### Context & Goals

Replace divergent recommendation rules with one seven-step `Decision order`, and connect the rules, shared instruction carriers, workflow decision points, run records, decision ledger and summaries to it. This is the approved size-L change for #1180; no parent workstreams or prerequisite workstream dependencies were supplied. The scope includes shared handoffs and the owner-approved recommendation/`Stop` behavior.

**Related Issues:**

- #1180 — Rules: one decision order for all agents, Project Goals break ties (OPEN) — https://github.com/cbartens/bkit/issues/1180
- #1011 — Feature: Add Project Goals to the rules and agent prompts (CLOSED) — https://github.com/cbartens/bkit/issues/1011
- #260 — Feature: Coordinate milestone workstreams with /bkit-manage (OPEN) — https://github.com/cbartens/bkit/issues/260
- #1073 — `/bkit-manage` with PR landing (OPEN) — https://github.com/cbartens/bkit/issues/1073
- #1136 — Run all orchestrators on top tier and default non-grill ask to false (OPEN) — https://github.com/cbartens/bkit/issues/1136
- #1137 — Orchestrators settle open questions by Decision order before close (OPEN) — https://github.com/cbartens/bkit/issues/1137
- #1094 — Manage: v6.4 milestone (OPEN) — https://github.com/cbartens/bkit/issues/1094

### Narrative

Agents choose between options at many points between design and ship. So the same question can get a different answer depending on which agent meets it, and the owner cannot always see who decided.

### Success Criteria

- `.bkit/core/.agents/rules.md` holds `Decision order` and `Decide or ask` as in the target text. `Recommend, do not decide`, `Auto-apply`, the `rules-leaf` clause, the header line and the `## Project Goals` intro all point at them. Every prompt that chooses between options carries `Decision order`, and no prompt carries `Decide or ask`.
- Every recommendation a workflow or prompt writes names its deciding step, and the goal when a goal decided: grill questions, build pause files, design `Decisions`, plan `Alternative Approaches & Recommendations` and `decision-answer` rows. `bkit decisions check` refuses a new pause file whose `Recommended:` line names no step.
- Every choice taken without the owner is a `decision-answer` row carrying its step, listed in `## Decisions Taken Without You`, the debug SOAK switch included. With `ask: false`, loops and used-up limits take the option their question recommends. No workflow takes a choice reserved to the owner.
- `docs/decisions.jsonl` rows record who decided (`decided.by` `owner` or `agent`, filled by the engine). Agent rows written during a run are listed for the owner. Readers treat rows as strong pointers. The ledger corrector never rewrites an owner row. `.bkit/core/.bkit/jsonl.md` says which choices go to the ledger and which to run rows.
- No source keeps a competing tie-break ("picking the stronger side", "on merit"). `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports nothing left to sync, `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders every host mirror, and `pnpm tsx .bkit/core/engine/cli.ts check` shows no drift.

### Out of Scope

The excluded-item cells copy the issue word for word. Each is declared `Exempt` and mirrored to the deferral ledger. None is needed for this plan's five Success Criteria.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Settling design and plan open questions at close, the `design.questions` and `plan.questions` settle points, and the `bkit decisions record --evidence` check: #1137 — Orchestrators settle open questions by Decision order before close. | `Exempt` — this plan supplies the shared order, not new close-time settling points. | #1137; deferral `1180-oos-close-question-settling`. |
| Flipping the non-grill `ask` defaults: #1136 — Run all orchestrators on top tier and default non-grill ask to false. | `Exempt` — changing an answer route does not require changing when owners are asked. | #1136; deferral `1180-oos-ask-defaults`. |
| The manager's prompt lines ("Decided rows stay decided", "a recommendation you would defend") and its preference record, which reuses the `decided` shape: #260 — Feature: Coordinate milestone workstreams with /bkit-manage. | `Exempt` — the manager adopts these shared contracts in its own feature cycle. | #260; deferral `1180-oos-manager-prompts-preferences`. |
| The manager's own answer value, `bkit decisions apply --by=manager`, counted as taken without the owner: #1073 — `/bkit-manage` with PR landing. | `Exempt` — this plan uses the current authorized writer identities. | #1073 WS-5; deferral `1180-oos-manager-answer-kind`. |
| Checking delivered code against `ACTIVE` decisions at ship. | `Exempt` — reading decision context and showing attribution does not introduce a new ship delivery gate. | Future ship-validation issue or design; deferral `1180-oos-ship-active-decision-validation`. |

## Where it fits

- Group 1: One decision order in rules, records and the engine — this group
  - TASK 1: Add instruction entries before carrying the decision order — open
  - TASK 2: Write the rules and synchronize their existing carriers — open
  - TASK 3: Document how decisions are asked, taken and recorded — done
  - TASK 4: Carry the deciding step from pause and grill files into run rows — open
  - TASK 5: Derive ledger ownership in the engine and show agent rows to the owner — open
- Group 2: Workflow routes and design/plan recommendations — next
  - TASK 6: Build ranks pause items and takes the recommended unattended answer — open
  - TASK 7: Debug and ship take the recommended answer and record the soak switch — open
  - TASK 8: Preserve grill reasons and hand related decisions to design/plan readers — open
  - TASK 9: Make design picks and review recommendations follow the order — open
  - TASK 10: Attribute plan recommendations and review departures against related decisions — open
- Group 3: Remaining readers, mirrors and built-CLI verification — later
  - TASK 11: Make debug readers and ledger correction respect owner decisions — open
  - TASK 12: Rebuild, re-render every host and verify the complete installed contract — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add instruction entries before carrying the decision order
  - **READ:** `docs/architecture.md`: canonical payload and file placement.
  - **READ:** `docs/technology.md`: shared source and mirror conventions.
  - **READ:** `docs/testing.md`: instruction contract test tier and red-first rules.
  - **READ:** `.bkit/authoring.md`: All Agent-Read Files and Docs.
  - **UPDATE:** `.bkit/instructions.md`: add `decision-order` under Universal Rules › Basic Principles for every `recommend-do-not-decide` carrier plus plan-generate, the three design brainstorms, design-review-1, build-plan-tasks, build-plan-gaps-remediate, debug-failure-diagnose, debug-failure-remediate and debug-failure-soak; add orchestrator-only `decide-or-ask` with no prompt carrier. Reword the existing recommendation, auto-apply and rules-leaf entries, preserving severity/verdict floors, and add plan-generate to recommendation carriers.
  - **UPDATE:** `.bkit/core/engine/tools/instructions-sources.test.ts`: exact rule text and group parity for both entries.
  - **DEPENDS ON:** None.
  - **DONE WHEN:** The no-write `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` report contains only the expected rule/carrier changes. Task 2 supplies the rule master and closes the parity test in this group.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions-sources.test.ts` `decision-order and decide-or-ask match their rules.md master` fails on no `Decision order` bullet in `.bkit/core/.agents/rules.md`.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Write the rules and synchronize their existing carriers
  - **READ:** `docs/architecture.md`: source/mirror ownership.
  - **READ:** `docs/technology.md`: canonical authoring conventions.
  - **READ:** `docs/security.md`: owner approval and external input boundaries.
  - **READ:** `docs/testing.md`: source-contract assertions.
  - **READ:** `scripts/gate/bkit-text-ceiling.mjs`: the per-folder equality gate; capture committed totals and ceilings before editing the carriers.
  - **UPDATE:** `.bkit/core/.agents/rules.md`: copy the issue's target `Decision order`, `Recommend, do not decide` and `Decide or ask` word for word in the specified groups and positions. Change Auto-apply's choice clause to `take the option Decision order picks`, and point the header and Project Goals introduction at the new rule.
  - **UPDATE:** `.agents/rules.md`: revise only the Project Goals introduction below `bkit:end` to the same meaning, preserving goal order.
  - **UPDATE:** `.bkit/instructions.md`: reconcile exact source text, references, carrier order and retired wordings after reviewing the no-write report; run `pnpm instructions:sync`. Recover the carriers' word budget only within their already approved touched passages under the runbook's instruction-meter procedure; preserve exact rules and do not cut unrelated wording or change ceilings.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: align the central-rules description with the new carried rule and orchestrator-only rule.
  - **UPDATE:** `.bkit/core/engine/tools/instructions.test.ts`: carrier parity and independent seven-step invariants, including empty goals, goal vetoes, fetched practice, ordered goal conflicts, earlier owner decisions and unresolved choices.
  - **DEPENDS ON:** 1.
  - **DONE WHEN:** `pnpm instructions:sync` writes the exact rule and rules-leaf text to each declared carrier, no prompt holds `Decide or ask`, and instruction source/carrier tests pass; Group 1 records a passing per-folder instruction meter after normal generation before advancing.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `every decision-order carrier holds the rule and no prompt holds decide-or-ask` fails on missing rule copies and a rules-leaf clause that names no order.
    - `.bkit/core/engine/tools/instructions.test.ts` `Decision order preserves floors and ordered goal decisions` fails on missing seven-step floors, goal vetoes, evidence rules and unresolved-choice behavior.

<!-- bkit:task 2 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Carry the deciding step from pause and grill files into run rows
  - **READ:** `docs/architecture.md`: cycle-free parser and command ownership.
  - **READ:** `docs/technology.md`: TypeScript and generated output conventions.
  - **READ:** `docs/security.md`: receiving-handler validation and owner reservations.
  - **READ:** `docs/testing.md`: real CLI/filesystem boundary tests and fixture isolation.
  - **READ:** `docs/data-schema.md`: existing status rows.
  - **READ:** `docs/observability.md`: run status and summary correlation.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.ts`: parse optional step/goal once and validate newly registered recommendations strictly, including valid step 6 with a missing or empty goal. Preserve historical header-layout and unversioned pre-change row-layout pauses, their counts, Accept/Stop answers, pending state, resume and summary reads; use the artifact registration version, not the existing run-level rows marker. An unresolved `none` stays a blocker.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: validate a fresh unregistered file before writing versioned counts; preserve the historical class when refreshing old counts. Add the planned record provenance inputs, carry item provenance through apply, include it on generated loop questions, and parse new assumed-grill lines with each question's own reason while reading the legacy form.
  - **UPDATE:** `.bkit/core/engine/ledgers/status.ts`: add optional provenance to answer/record types and the new-count provenance-version field; absent version remains historical and needs no rewrite.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.ts`: print step and deciding goal on run answer lines while keeping legacy rows readable.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: document the new record input and pause recommendation contract.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: validation, generated loops, legacy reads, headless apply/record and grill reasons.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: step/goal formatting and legacy output.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: real CLI/status persistence and resume assertions with no filesystem mocks.
  - **DEPENDS ON:** 3.
  - **DONE WHEN:** The named decisions/summary unit tests and CLI persistence integration test pass; new steps and nonempty step-6 goals validate, both historical layouts retain their Accept/Stop answer rows through pending reads, resume and regenerated summaries without rewriting historical files, and `pnpm build` output in `dist/` is staged by the build orchestrator with the engine changes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `check refuses a new Recommended line without a step` fails on the file being accepted.
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `strict new recommendation checks preserve both historical pause layouts` fails on a fresh file without a deciding step being accepted; alongside that new refusal, historical header-layout and unversioned row-layout fixtures retain their existing answers.
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `headless apply and record carry the step` fails on rows with no step or deciding goal.
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `assumed grill rows keep each question's reason` fails on the fixed reason replacing each question's explanation.
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `decisions taken without you print the step` fails on answer lines omitting provenance.
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `new recommendations reject invalid steps and preserve unresolved blockers` fails on invalid step numbers, a valid step 6 with a missing or empty deciding goal, or an unresolved item receiving an answer row.
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `generated loop recommendations carry a deciding step` fails on counts-generated questions omitting the step that picked their answer.
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `CLI decision provenance survives persistence and resume` fails on real status rows or the regenerated summary losing the new recorded step and per-question reason; pair the strict new-file refusal with real pre-change header-layout and row-layout fixtures, including counts and Accept/Stop answer rows, and assert retained pending state, answers, resume and summary output after strict validation is enabled.

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Derive ledger ownership in the engine and show agent rows to the owner
  - **READ:** `docs/architecture.md`: ledger and summary boundaries.
  - **READ:** `docs/technology.md`: existing CLI and build conventions.
  - **READ:** `docs/security.md`: authorized writers and input validation.
  - **READ:** `docs/testing.md`: temporary real-filesystem command tests.
  - **READ:** `docs/data-schema.md`: checkout records and invocation receipts.
  - **READ:** `docs/observability.md`: existing summary signal.
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.ts`: optional decided block validation and engine-derived writer attribution; reject supplied decided.by before writing.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/ledgers.ts`: planned --step/--goal append inputs and query visibility; first produce the durable run/revision receipt specified in Data Schema Integration from real append results, automatically using the existing operation/replay path for in-run decision appends. Report journal-write failure and finish its missing receipt on same-operation replay before returning success.
  - **UPDATE:** `.bkit/core/engine/ledgers/status.ts`: type and protect `decision-ledger-append` receipts, validate exact invocation/workflow/run and revision identities, and reject generic caller writes.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: after the append producer exists, load exact canonical winning revisions linked by the current workflow/run's durable receipts; preserve earlier invocation receipts on resume, exclude concurrent runs even with matching workflow/feature, and report unavailable legacy linkage without guessing. Do not require private receipts to read persisted links.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.ts`: list those rows with their keys, step and deciding goal without mixing another concurrent run's rows.
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: align final optional fields and engine-owned attribution with validation.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: document the engine-only append receipt in the existing status-journal contract and its append-before-summary order.
  - **UPDATE:** `docs/architecture.md`: document the append-to-journal-to-summary join within existing package boundaries.
  - **UPDATE:** `docs/data-schema.md`: document ledger/status provenance, artifact versioning, durable revision receipts and behavior without legacy links or private receipts.
  - **UPDATE:** `docs/observability.md`: document exact run/revision correlation, append/journal failure diagnostics, unavailable legacy linkage and summary provenance.
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.test.ts`: writer-derived attribution, supplied-attribution refusal and valid legacy rows.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/ledgers.test.ts`: real command append/query and unchanged bytes on refusal; real temporary-ledger-to-summary dispatch through two actual invocation contexts sharing workflow/feature, then resume, without mocks at append, journal or load boundaries. Retain this existing mixed suite's path and label its boundary case Integration.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: run-scoped agent ledger rows and provenance.
  - **DEPENDS ON:** 4.
  - **DONE WHEN:** telemetry.test.ts, ledgers.test.ts and summary.test.ts pass, including real append/query/refusal assertions and the invocation-bound temporary-ledger-to-summary command test. The latter proves producer-backed links, same-workflow/feature concurrent-run exclusion, resume deduplication, summary reads after private receipts are absent, and same-operation recovery after a journal-write failure. Existing legacy rows without decided still validate as a regression check; unlinked legacy rows remain readable with unavailable linkage, and the run summary receives only its linked canonical agent revisions. `pnpm build` output in `dist/` is staged by the build orchestrator with the engine changes.
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `decided.by follows the writer kind` fails on missing or incorrectly attributed decided blocks.
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `a hand-written decided.by is refused` fails on supplied ownership being accepted.
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `append records step and goal in decided` fails on the flags being rejected or query output losing the fields.
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `agent-written decision rows are listed for the owner` fails on current-run agent ledger rows being omitted.
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `optional decided provenance validates its new fields without requiring a legacy backfill` fails on malformed new decided provenance being accepted; the same fixture set retains successful validation of legacy rows without decided as a regression check.
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `real ledger append refuses supplied attribution without changing bytes` fails on a real ledger gaining a caller-attributed row or losing provenance on canonical query.
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `real appended decision revisions reach only their run summary after resume` fails on missing append-produced links or omitted current-run recommendations; append through two real invocation contexts with the same workflow/feature, dispatch the actual summary command before and after resume, and assert the other run's row is absent, each own row appears once, missing private receipts do not lose persisted links, and a failed journal write replays without a duplicate ledger revision. Include an unlinked legacy row and a later other-run revision of the same key to prove no guessed ownership; no handcrafted SummaryInput substitutes for this boundary.

<!-- bkit:task 5 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `.bkit/instructions.md` entries for `Decision order` and `Decide or ask` match the rule text and section in `.bkit/core/.agents/rules.md` | Unit | `.bkit/core/engine/tools/instructions-sources.test.ts` | 1 |
| Every listed carrier prompt holds `Decision order` word for word, no prompt holds `Decide or ask`, and the `rules-leaf` clause names `Decision order` | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 2 |
| `bkit decisions check` refuses a new pause file whose `Recommended:` line names no step, and still reads an old one | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| `bkit decisions record` and `apply --by=headless` rows carry the deciding step; assumed grill rows carry each question's own reason | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| `## Decisions Taken Without You` prints each row's step and lists the run's `decided.by: agent` ledger rows | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 5 |
| A `decision` row's `decided.by` is `agent` for a subagent writer and `owner` for an orchestrator writer, and a hand-written `decided.by` is refused | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 5 |
| `bkit ledgers append --ledger=decisions` accepts `decided.step` and `decided.goal`, and `query` prints them | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 5 |
| The seven-step rule preserves floors, missing goals, goal conflicts, fetched official practice, earlier owner decisions and an unresolved step 7 | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 2 |
| Invalid or absent steps are refused for new pause items, and a `none` recommendation remains a hard blocker | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| CLI apply, record, grill parsing and resume persist the deciding step and per-question reason in real status files and summaries | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 4 |
| Strict new recommendation validation preserves pre-change header-layout and row-layout pauses, including counts, Accept/Stop answer rows, pending state, resume and regenerated summaries | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 4 |
| Existing ledger rows without `decided` validate; supplied attribution is refused without writing a row; step and goal query output is preserved | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts`; `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 5 |
| Real command dispatch appends and queries attribution against temporary ledger files, and a refused attribution leaves bytes unchanged | Integration | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 5 |
| Real invocation-bound appends produce durable revision links before summary loading; overlapping runs with the same workflow and feature remain isolated after resume and without private receipts | Integration | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 5 |
| A valid step 6 with a missing or empty deciding goal is refused without an answer row | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| Built CLI append and query preserve engine attribution, step and goal on disk, and the workflow summary lists agent ledger rows | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 12 |
