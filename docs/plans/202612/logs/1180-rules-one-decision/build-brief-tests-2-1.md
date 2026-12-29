# Brief: group 2 — Workflow routes and design/plan recommendations (tests)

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
- Group 2: Workflow routes and design/plan recommendations — this group
  - TASK 6: Build ranks pause items and takes the recommended unattended answer — open
  - TASK 7: Debug and ship take the recommended answer and record the soak switch — open
  - TASK 8: Preserve grill reasons and hand related decisions to design/plan readers — open
  - TASK 9: Make design picks and review recommendations follow the order — open
  - TASK 10: Attribute plan recommendations and review departures against related decisions — open
- Group 3: Remaining readers, mirrors and built-CLI verification — next
  - TASK 11: Make debug readers and ledger correction respect owner decisions — open
  - TASK 12: Rebuild, re-render every host and verify the complete installed contract — open

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Build ranks pause items and takes the recommended unattended answer
  - **READ:** `docs/architecture.md`: existing workflow/engine split.
  - **READ:** `docs/security.md`: owner-only choices and safe command arguments.
  - **READ:** `docs/testing.md`: workflow contract and boundary test tiers.
  - **READ:** `scripts/gate/bkit-text-ceiling.mjs`: apply the runbook's word-neutral procedure to already approved touched wording and measure each folder at this group boundary.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: name step/goal on recommendations, retain no-step hard blockers, route headless or ask:false Stop on the tests loop to handover, and use the recommended answer for exhausted limits. Do not synthesize an owner exception or confirmation. Preserve resume and publish=false routes.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: align build routes and pause descriptions.
  - **UPDATE:** `.bkit/instructions.md`: shared build recommendation clauses and local entries; keep touched workflow wording within the recorded per-folder budget without changing any rule or acceptance criterion.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/question-option-format.test.ts`: build recommendation shape and unresolved form.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`: tests-loop and exhausted-limit Stop routes.
  - **DEPENDS ON:** 4, 5.
  - **DONE WHEN:** question-option-format.test.ts and counter-prose-audit.test.ts pass for build, including no-step blockers, exhausted-limit recommendations and resumable local Stop routing.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `build pause Recommended lines name a step` fails on the old recommendation format and unresolved items lacking the explicit no-step form.
    - `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` `a headless tests-loop Stop reaches the handover` fails on the missing Stop branch falling through to another test round.
    - `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` `build exhausted limits take their recommendation without asking` fails on the unconditional unattended Failure Path.

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Debug and ship take the recommended answer and record the soak switch
  - **READ:** `docs/architecture.md`: existing workflow record and handover boundaries.
  - **READ:** `docs/security.md`: owner confirmations and command-input handling.
  - **READ:** `docs/testing.md`: workflow contract tiers.
  - **READ:** `docs/observability.md`: decision status rows and summary signal.
  - **READ:** `.bkit/core/workflows/bkit-build.md`: Task 6's completed routes for this task's combined issue-row verification.
  - **READ:** `scripts/gate/bkit-text-ceiling.mjs`: apply the runbook's word-neutral procedure to already approved touched wording and measure each folder at this group boundary.
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: use one recommendation for both loop routes, record its step/reason, take Stop with resumable handover, preserve routine continues, and record NORMAL→SOAK via decisions record --point=debug.fix before changing mode; every new recommendation names its step/deciding goal.
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: exhausted merge limits take recommended Stop and record that answer's deciding step/reason before handover; preserve the owner-only Confirm Assumed Items route and existing test-exception protection.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: align both route descriptions.
  - **UPDATE:** `.bkit/instructions.md`: shared recommendation/limit clauses and changed local entries; recover words only in already approved touched passages, preserving every requirement and recorded per-folder total.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`: debug recommendation parity, soak record and a combined build/debug/used-up-limit route test owned by this task for its issue matrix row; Task 6's separate build-only cases remain unchanged.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: merge Stop and owner-only boundaries.
  - **DEPENDS ON:** 4, 5, 6.
  - **DONE WHEN:** counter-prose-audit.test.ts and ship-invariants.test.ts pass, including this task's combined build/debug/used-up-limit test; unasked loop/limit answers match their recommendation, the soak switch and newly recommended merge Stop have run records with deciding step/reason, and existing assumed-accept/test-exception protections remain owner-only regression checks.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` `build and debug unattended loops and used-up limits take their recommendation` fails on debug's hard-coded B) Try again or unconditional unattended Failure Path instead of the recommended answer; it also asserts the completed build route from Task 6 in this task's combined matrix test without rewriting that task's separate tests.
    - `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` `the soak switch is recorded as a decision` fails on no decisions record in the switch step.
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `a used-up merge limit with ask false stops with a handover` fails on the Failure Path route.
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `recommended merge Stop records its deciding step without confirming assumed items` fails on the newly selected unattended Stop omitting its decision record or step; the same case retains the existing owner-only assumed-accept and test-exception checks as regression assertions.

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Preserve grill reasons and hand related decisions to design/plan readers
  - **READ:** `docs/architecture.md`: context artifact and source boundaries.
  - **READ:** `docs/security.md`: external text as evidence and owner approval.
  - **READ:** `docs/testing.md`: source-contract assertions.
  - **READ:** `.bkit/core/workflows/bkit-build.md`: Task 6's completed recommendation format for combined verification.
  - **READ:** `.bkit/core/workflows/bkit-debug.md`: Task 7's completed recommendation format for combined verification.
  - **READ:** `scripts/gate/bkit-text-ceiling.mjs`: apply the runbook's word-neutral procedure to already approved touched wording and measure each folder at this group boundary.
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: grill recommendations name step/goal; new assumed lines keep the reason; contradicted owner answers are asked again; canonical related-decisions.md reaches all three brainstorms and generation on first dispatch and resume.
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: save canonical related-decisions.md beside knowledge and pass it to plan-review-1 on both review rounds. Follow pagination until nextCursor is null and handle incomplete/unreadable evidence explicitly.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: index the new handoff inputs.
  - **UPDATE:** `.bkit/instructions.md`: shared grill recommendation/assumed-answer clauses and changed local entries; preserve exact shared rules and recorded folder totals through only already approved touched wording.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/question-option-format.test.ts`: own the combined build/design/debug Recommended-line test for the issue matrix row, plus contradicted-answer reopening and both workflow input handoffs. Keep Task 6's separate build-only case unchanged.
  - **DEPENDS ON:** 4, 5, 6, 7.
  - **DONE WHEN:** question-option-format.test.ts passes, including this task's combined build/design/debug Recommended-line test, and both workflows name complete related-decisions.md as the required input for every named reader on ordinary and resumed/re-review paths.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `build design and debug Recommended lines name a step` fails on design's current free-text why losing step/goal provenance; this task's combined case also checks every build/debug recommendation completed by Tasks 6–7 and permits only the explicit unresolved none form.
    - `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `decision context reaches design and plan readers on every dispatch` fails on omitted related-decisions inputs or a contradicted settled owner answer staying automatically settled.

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Make design picks and review recommendations follow the order
  - **READ:** `docs/architecture.md`: prompt and catalog placement.
  - **READ:** `docs/security.md`: owner departures and untrusted evidence.
  - **READ:** `docs/testing.md`: independent contract assertions.
  - **READ:** `scripts/gate/bkit-text-ceiling.mjs`: apply the runbook's word-neutral procedure to already approved touched wording and measure each folder at this group boundary.
  - **UPDATE:** `.bkit/core/prompts/bkit-design-brainstorm-ideate-1.md`: read related decisions and recommend by the order with step/goal.
  - **UPDATE:** `.bkit/core/prompts/bkit-design-brainstorm-ideate-2.md`: preserve its proposal lens while applying the shared order to its recommended pick.
  - **UPDATE:** `.bkit/core/prompts/bkit-design-brainstorm-ideate-3.md`: read related decisions and attribute the recommended pick.
  - **UPDATE:** `.bkit/core/prompts/bkit-design-generate.md`: read goals and related decisions, resolve conflicts by the order, name step/goal in Decisions, and put a contrary-goal pick or assumed-answer override in Risks & Open Questions for the orchestrator.
  - **UPDATE:** `.bkit/core/prompts/bkit-design-review-1.md`: prior-art preference stays inside the order and cannot decide against goals.
  - **UPDATE:** `.bkit/core/prompts/bkit-design-update.md`: remove on-merit/conflict tie-breaks in favor of the order.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: align affected prompt rows.
  - **UPDATE:** `.bkit/instructions.md`: shared prompt wording and changed local entries; use only already approved touched passages to recover words, preserving exact shared rules and folder totals.
  - **UPDATE:** `.bkit/core/engine/audits/repo/agent-wording.test.ts`: design recommendation provenance, protected departures and competing wording assertions on design sources.
  - **DEPENDS ON:** 2, 8.
  - **DONE WHEN:** agent-wording.test.ts passes for the design scope, with step/goal-bearing recommendations, related-decision reads and no competing design tie-break.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `design prompts name the Decision order step and goal` fails on Process recommendations naming neither the deciding step nor goal, even after the carried rule exists.
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `no source keeps a competing tie-break` fails on picking the stronger side and on merit in design sources; Task 10 extends this same case to plan sources.

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Attribute plan recommendations and review departures against related decisions
  - **READ:** `docs/architecture.md`: existing prompt and template ownership.
  - **READ:** `docs/security.md`: owner and architecture approval boundaries.
  - **READ:** `docs/testing.md`: source-contract assertions and takeover tests.
  - **READ:** `scripts/gate/bkit-text-ceiling.mjs`: apply the runbook's word-neutral procedure to already approved touched wording and measure each folder at this group boundary.
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-generate.md`: alternatives and open-question recommendations name step/goal; contrary-goal choices stay open; future workflow ledger commands pass the provenance inputs created in Task 5.
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-update.md`: use the order for optional/conflicting choices and carry changed-decision provenance.
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-review-1.md`: read related-decisions; an evidenced departure naming its key is not itself a finding, an unnamed departure is CRITICAL, and owner/architecture/technology departures require an open question unless already explicitly approved.
  - **UPDATE:** `.bkit/core/docs/templates/bkit-plan.md`: alternatives placeholder names the deciding step and goal.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: align affected prompt rows.
  - **UPDATE:** `.bkit/instructions.md`: shared contract/template wording and affected local entries; preserve exact rules, acceptance criteria and recorded folder totals through only already approved touched wording.
  - **UPDATE:** `.bkit/core/engine/audits/repo/agent-wording.test.ts`: plan provenance/departure contracts and expand Task 9's competing-wording assertion to all in-scope active sources, excluding historical retired metadata.
  - **DEPENDS ON:** 5, 8, 9.
  - **DONE WHEN:** agent-wording.test.ts passes for plan recommendations, review departures and the complete in-scope competing-wording scan.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `plan prompts and template name the Decision order step and goal` fails on the free-prose alternatives placeholder and absent departure handling.
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `no source keeps a competing tie-break` fails on on merit in plan-update after expanding Task 9's existing assertion to plan sources; this task takes that test over before changing its code.

<!-- bkit:task 10 end -->

### Earlier tasks this group depends on

- TASK 2 (group 1, done): Write the rules and synchronize their existing carriers — `.bkit/core/.agents/rules.md`, `.agents/rules.md`, `.bkit/instructions.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/engine/tools/instructions.test.ts`
- TASK 4 (group 1, done): Carry the deciding step from pause and grill files into run rows — `.bkit/core/engine/commands/workflow/open-decision.ts`, `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/commands/workflow/summary.ts`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/engine/commands/workflow/decisions.test.ts`, `.bkit/core/engine/commands/workflow/summary.test.ts`, `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`
- TASK 5 (group 1, done): Derive ledger ownership in the engine and show agent rows to the owner — `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/engine/commands/workflow/ledgers.ts`, `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/engine/commands/workflow/summary.ts`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/workflows.md`, `docs/architecture.md`, `docs/data-schema.md`, `docs/observability.md`, `.bkit/core/engine/ledgers/telemetry.test.ts`, `.bkit/core/engine/commands/workflow/ledgers.test.ts`, `.bkit/core/engine/commands/workflow/summary.test.ts`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Build, design and debug question templates put a step on every `Recommended:` line other than `none` | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | 8 |
| With `ask: false`, the build tests loop, debug loops and used-up limits route to the recommended option, and a headless `Stop` reaches the handover | Unit | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | 7 |
| Design and plan prompts and the plan template name the deciding step and goal, and no source says "picking the stronger side" or "on merit" | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 10 |
| A build pause names its deciding step, blocks unresolved items and routes headless `Stop` and used-up limits to handover | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts`; `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | 6 |
| Debug records NORMAL to SOAK; ship's exhausted merge limit stops, and assumed accepts and test exceptions remain owner-only | Unit | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`; `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 7 |
| The newly recommended unattended merge Stop records its deciding step while existing assumed-item and test-exception owner protections remain intact | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 7 |
| Both orchestrators hand related decisions to their readers, and a contradicted owner grill answer is asked again | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | 8 |
| Brainstorm and design merge recommendations name step and goal, and conflicting goals or assumed answers become open questions | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 9 |
| Plan review accepts evidenced departures, marks unnamed ones CRITICAL, and sends architecture or owner departures to a question | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 10 |
| Debug reads related decisions, and the corrector leaves explicit and legacy owner decisions to the owner | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 11 |

### Planned tests taken over from earlier tasks

- TASK 10 `.bkit/core/engine/audits/repo/agent-wording.test.ts` `no source keeps a competing tie-break` — taken over from TASK 9; rewrite that test case so it fails until this task's code exists
