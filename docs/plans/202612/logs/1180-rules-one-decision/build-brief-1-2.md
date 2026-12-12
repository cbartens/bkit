# Brief: group 1 — One decision order in rules, records and the engine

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
  - TASK 1: Add instruction entries before carrying the decision order — done
  - TASK 2: Write the rules and synchronize their existing carriers — open
  - TASK 3: Document how decisions are asked, taken and recorded — done
  - TASK 4: Carry the deciding step from pause and grill files into run rows — done
  - TASK 5: Derive ledger ownership in the engine and show agent rows to the owner — done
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

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| One ranking and orchestrator rule | `.bkit/core/.agents/rules.md`; `.agents/rules.md` | `rg -l 'Auto-apply\|Recommend, do not decide'` and full rule-master read | Existing Basic Principles, Agent Management and Project Goals | EXTEND | Tasks 1-2 add the approved order and modify existing clauses and local goals text. |
| Shared carriers and clause parity | `.bkit/instructions.md`; `.bkit/core/.bkit/prompts.md` | `rg -n 'recommend-do-not-decide\|auto-apply\|rules-leaf'`; instruction-suite source reads | Existing rule, clause, local-entry and carrier inventory | EXTEND | Tasks 1-2 and 6-11 update the canonical store and indexes, then sync existing carriers. |

### Architecture entries

#### [MODIFY] `.bkit/core/.agents/rules.md`

- **Existence Check:** Read this session. Add the issue's exact seven-step `Decision order` after `End-state over diff-size`, and exact `Decide or ask` before `Auto-apply`. Reword `Recommend, do not decide`, `Auto-apply`, the header and goals introduction as the issue specifies.
- Floors and owner reservations decide first; earlier decisions remain evidence; facts precede fetched official practice; the four qualities compare options without ranking the qualities; ordered goals resolve trade-offs; an undecided choice stays open.

#### [MODIFY] `.agents/rules.md`

- **Existence Check:** Read below `bkit:end`. Update only the local Project Goals introduction; preserve the goals and their priority. Upgrade writes the managed portion.

#### [MODIFY] `.bkit/instructions.md`

- **Existence Check:** Relevant rule entries, clause and catalog wording read. Add `decision-order` and `decide-or-ask` entries before source changes, with the issue's exact carrier set. Retain the severity/verdict floor in `rules-leaf`. Update shared recommendation shapes and their local entries as each workflow/prompt changes; sync only after reviewing the no-write report.

#### [MODIFY] `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/authoring.md`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.agents/docs.md`, `.bkit/core/docs/templates/bkit-plan.md`

- **Existence Check:** Read the relevant catalog, authoring, writer, index and template sections. Update affected rows with source changes and preserve one canonical wording per shared sentence.
