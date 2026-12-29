# Brief: group 3 — Remaining readers, mirrors and built-CLI verification (tests)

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

- Group 1: One decision order in rules, records and the engine — done
  - TASK 1: Add instruction entries before carrying the decision order — done
  - TASK 2: Write the rules and synchronize their existing carriers — done
  - TASK 3: Document how decisions are asked, taken and recorded — done
  - TASK 4: Carry the deciding step from pause and grill files into run rows — done
  - TASK 5: Derive ledger ownership in the engine and show agent rows to the owner — done
- Group 2: Workflow routes and design/plan recommendations — done
  - TASK 6: Build ranks pause items and takes the recommended unattended answer — done
  - TASK 7: Debug and ship take the recommended answer and record the soak switch — done
  - TASK 8: Preserve grill reasons and hand related decisions to design/plan readers — done
  - TASK 9: Make design picks and review recommendations follow the order — done
  - TASK 10: Attribute plan recommendations and review departures against related decisions — done
- Group 3: Remaining readers, mirrors and built-CLI verification — this group
  - TASK 11: Make debug readers and ledger correction respect owner decisions — open
  - TASK 12: Rebuild, re-render every host and verify the complete installed contract — done

## The work

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** Make debug readers and ledger correction respect owner decisions
  - **READ:** `docs/architecture.md`: existing diagnostic and ledger ownership.
  - **READ:** `docs/security.md`: owner authorization boundaries.
  - **READ:** `docs/testing.md`: prompt contract tests.
  - **READ:** `scripts/gate/bkit-text-ceiling.mjs`: apply the runbook's word-neutral procedure to already approved touched wording and measure each folder at this group boundary.
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-diagnose.md`: query matching decisions alongside knowledge and use them as pointers with explicit evidence for departures.
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-remediate.md`: future forced-decision append commands carry step/goal and keep owner departures open.
  - **UPDATE:** `.bkit/core/prompts/bkit-utility-update-decisions.md`: a contradicted owner row, including legacy accepted-by-owner rationale, goes under Left with evidence; automatic status, summary and locator correction does not rewrite any owner row.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: align affected prompt rows.
  - **UPDATE:** `.bkit/instructions.md`: shared rule references and changed local entries; preserve exact shared rules and recorded folder totals through only already approved touched wording.
  - **UPDATE:** `.bkit/core/engine/audits/repo/agent-wording.test.ts`: diagnostic reads/provenance and explicit/legacy owner protection.
  - **DEPENDS ON:** 5, 10.
  - **DONE WHEN:** agent-wording.test.ts passes for debug decision reads, remediation provenance and explicit/legacy owner rows left for the owner.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `the decisions corrector leaves owner rows to the owner` fails on the current unconditional contradicted-row correction, including legacy owner rationale.
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `debug diagnosis reads decisions and remediation names decision provenance` fails on absent related-decision reads and step/goal append inputs.

<!-- bkit:task 11 end -->

### Earlier tasks this group depends on

- TASK 5 (group 1, done): Derive ledger ownership in the engine and show agent rows to the owner — `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/engine/commands/workflow/ledgers.ts`, `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/engine/commands/workflow/summary.ts`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/workflows.md`, `docs/architecture.md`, `docs/data-schema.md`, `docs/observability.md`, `.bkit/core/engine/ledgers/telemetry.test.ts`, `.bkit/core/engine/commands/workflow/ledgers.test.ts`, `.bkit/core/engine/commands/workflow/summary.test.ts`
- TASK 10 (group 2, done): Attribute plan recommendations and review departures against related decisions — `.bkit/core/prompts/bkit-plan-generate.md`, `.bkit/core/prompts/bkit-plan-update.md`, `.bkit/core/prompts/bkit-plan-review-1.md`, `.bkit/core/docs/templates/bkit-plan.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/instructions.md`, `.bkit/core/engine/audits/repo/agent-wording.test.ts`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Design and plan prompts and the plan template name the deciding step and goal, and no source says "picking the stronger side" or "on merit" | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 10 |
| Brainstorm and design merge recommendations name step and goal, and conflicting goals or assumed answers become open questions | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 9 |
| Plan review accepts evidenced departures, marks unnamed ones CRITICAL, and sends architecture or owner departures to a question | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 10 |
| Debug reads related decisions, and the corrector leaves explicit and legacy owner decisions to the owner | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 11 |
