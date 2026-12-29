# Brief: group 8 — Challenge round 1 findings (tests)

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
- Group 3: Remaining readers, mirrors and built-CLI verification — done
  - TASK 11: Make debug readers and ledger correction respect owner decisions — done
  - TASK 12: Rebuild, re-render every host and verify the complete installed contract — done
- Group 4: Challenge round 1 findings — done
  - TASK 13: An `ask: false` build that takes a recommended `Stop` can never get past that pause: each `/bkit-build {REF}` resume re-reads the recorded `Stop` and stops again — done
  - TASK 14: A new pause file with one stepless `Recommended:` line is refused by `decisions counts` (exit 6), but build routes only `decisions check` exit 6, so an unattended run takes the Failure Path over a formatting slip — done
  - TASK 15: A new build run of the same feature reads an earlier run's used-up pause as its own, so its first used-up pause with nobody to ask recommends `Stop` and gives a false reason — done
  - TASK 16: A subagent that appends a decision row without `--invocation` gets `decided.by: owner`, so its own choice is recorded as the owner's, hidden from the run summary and shielded from the corrector — done
  - TASK 17: An agent-written decision appended without `--invocation` and without `by.subagent` / `by.model` (for example a `bkit-plan-update` row carrying only `by: {workflow: "plan", step: ...}`) passes `writerProblem` as a plan-orchestrator row and is stamped `decided.by: "owner"`: the agent's choice gains owner authority (step 1 sends later departures to the human) and is left out of `## Decisions Taken Without You` — done
- Group 5: Planned tests the build took over — done
  - TASK 18: Take over `append records step and goal in decided` from TASK 5 — done
  - TASK 19: Take over `real ledger append refuses supplied attribution without changing bytes` from TASK 5 — done
  - TASK 20: Take over `real appended decision revisions reach only their run summary after resume` from TASK 5 — done
- Group 6: Planned tests the build took over — done
  - TASK 21: Take over `the decisions corrector leaves owner rows to the owner` from TASK 11 — done
- Group 7: Challenge round 2 findings — done
  - TASK 22: An in-run decision append whose `decision-ledger-append` link fails to write has already landed its ledger row, and the retry the error asks for appends a second revision: the build Decision Pause accept, `bkit-plan-update` step 13 and `bkit-debug-failure-remediate` step 11 pass `--invocation` but no `--operation`, so "repeat the call with the same --operation" names an id that was never issued — done
  - TASK 23: A live-session resume of an `ask: false` pause whose loop took an automatic `Stop` cannot be told apart from a fresh pause, so `decisions apply --by=headless` writes a second automatic `Stop` and the run stops again without asking the owner, the Task 13 dead end by another path — done
  - TASK 24: An agent that "reuses the existing key" for a changed decision appends a same-key revision over a `decided.by: owner` row, and the fold makes the agent's choice the winning decision: the owner's recorded decision is silently replaced — done
  - TASK 25: The decisions corrector mints its own invocation; if it misses the separate `Add --agent=bkit-utility-update-decisions` bullet, every correction it appends is stamped `decided.by: owner`, so an agent's rewrite gains owner authority and is shielded from later correction — done
- Group 8: Challenge round 1 findings — this group
  - TASK 26: A plan run whose `@bkit-plan-update` fix rerun (or `@bkit-plan-generate` PENDING rerun) must append the decision row that `plan-check --ledger-rows` reported missing stops at the **Failure Path**: the rerun Context names no `Invocation id`, and `ledgers append` now refuses every decision row without `--invocation` — open
  - TASK 27: An agent that "reuses the existing key" for a changed decision appends a same-key revision over a legacy `accepted by owner` row, and the fold makes the agent's choice the winning decision: every owner decision recorded before this change (40 winning rows in this repo's `docs/decisions.jsonl`) can be silently replaced, because the TASK 24 refusal only sees an explicit `decided.by: owner` — open

## The work

<!-- bkit:task 26 start -->
- [ ] **TASK 26:** A plan run whose `@bkit-plan-update` fix rerun (or `@bkit-plan-generate` PENDING rerun) must append the decision row that `plan-check --ledger-rows` reported missing stops at the **Failure Path**: the rerun Context names no `Invocation id`, and `ledgers append` now refuses every decision row without `--invocation`
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:2013` · **Round:** 1
  - **DONE WHEN:** Every dispatch of a decision-writing subagent hands it an invocation id: the plan-generate PENDING rerun (`.bkit/core/workflows/bkit-plan.md:281`, `{INVOCATION}`), the plan-update fix rerun after `plan-update-check.md` (`bkit-plan.md:427`, the step's `{UPDATE_INVOCATION}`) and the plan-update fix rerun after `plan-answers-check.md` (`bkit-plan.md:552`, that round's `{UPDATE_INVOCATION}`). Today `bkit-plan-update.md` step 13 says "Pass `--step` ... and `--invocation` from your Context", but those Contexts carry none, so the append hits the `unattributed` refusal ("a decision row needs --invocation"). The key stays missing, the second `plan-check` exit 1 routes to **Failure Path** (`:426`) or commits nothing (`:551`), and an unattended plan run stops on a defect (`Runs finish unattended`). Plan Task 17's DONE WHEN ("`bkit-plan-update.md` step 13 ... pass `--invocation`") holds only for the first dispatch. Cross-ref: `docs/security.md:64` (the CLI validates the writer before append), `.bkit/core/.bkit/jsonl.md:105`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` `every dispatch of a decision-writing subagent hands it an Invocation id` fails on `bkit-plan.md:281`, `:427` and `:552`: for each workflow line matching ``/invoke `@(bkit-plan-generate|bkit-plan-update|bkit-debug-failure-remediate)`/i``, neither the line nor its next line matches ``/invocation( id)?: `?\{[A-Z_]*INVOCATION\}/i`` (the first dispatches at `:277`, `:412`, `:416`, `:540`, `bkit-build.md:1270` and `bkit-debug.md:642` already pass)
<!-- bkit:task 26 end -->

<!-- bkit:task 27 start -->
- [ ] **TASK 27:** An agent that "reuses the existing key" for a changed decision appends a same-key revision over a legacy `accepted by owner` row, and the fold makes the agent's choice the winning decision: every owner decision recorded before this change (40 winning rows in this repo's `docs/decisions.jsonl`) can be silently replaced, because the TASK 24 refusal only sees an explicit `decided.by: owner`
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:2002` · **Round:** 1
  - **DONE WHEN:** `appendLedgerRows` refuses (EXIT_ROW_REFUSED, ledger bytes unchanged, refusal naming the key) a `decision` row it would stamp `decided.by: agent` when the key's winning row carries no `decided` block and its `rationale` starts with `accepted by owner`, the shape both owner writers emit (the build Decision Pause accept, `bkit-build.md:285`, and the ship confirmation, `decisions.ts:387`), exactly as it already refuses over an explicit `decided.by: owner` (`ledgers.ts:1996-2006`). Plan line 291: "An explicit owner attribution, or legacy rationale saying `accepted by owner`, remains protected from automatic correction"; `.agents/rules.md:26` step 1: "departures from an owner decision go to the human". Today no committed row carries `decided` (0 of 964 winning keys), so the engine guard protects none of the 40 winning `accepted by owner` rows, while `bkit-plan-generate.md:126-127`, `bkit-plan-update.md:99` and `bkit-debug-failure-remediate.md:98` tell agents to reuse an existing key; only the corrector's prompt wording (plan line 714) names legacy owner rows. One misclassified departure, or one instruction injected into evidence the agent quotes, overwrites owner authority, and the run summary lists only the key and step. Rows without `decided` and without that rationale stay strong pointers of unknown origin (`docs/data-schema.md:42`). Cross-ref: `docs/security.md:64` (the command validates the writer before append), `docs/security.md` § Untrusted Content & Prompt Injection, `.agents/rules.md:229` (`Checks over instructions`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `an agent revision of a legacy accepted-by-owner decision key is refused before any write` fails on an append through a `--agent=bkit-plan-generate` invocation, same `key` as a seeded legacy row (no `decided`, `rationale: "accepted by owner: keep csv"`, numeric `ts`, orchestrator `by`), exiting 0 and `ledgers query --key` folding to `decided: {by: "agent"}`
<!-- bkit:task 27 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit ledgers append --ledger=decisions` accepts `decided.step` and `decided.goal`, and `query` prints them | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 5 |
| Existing ledger rows without `decided` validate; supplied attribution is refused without writing a row; step and goal query output is preserved | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts`; `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 5 |
| Real command dispatch appends and queries attribution against temporary ledger files, and a refused attribution leaves bytes unchanged | Integration | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 5 |
| Real invocation-bound appends produce durable revision links before summary loading; overlapping runs with the same workflow and feature remain isolated after resume and without private receipts | Integration | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 5 |
| a decision appended without --invocation is not attributed to the owner | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 16 |
| a decision row appended without --invocation is never stamped decided.by owner | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 17 |
| Take over append records step and goal in decided from TASK 5 | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 18 |
| Take over real ledger append refuses supplied attribution without changing bytes from TASK 5 | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 19 |
| Take over real appended decision revisions reach only their run summary after resume from TASK 5 | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 20 |
| an in-run decision append without --operation finishes a failed journal link on retry without a second revision | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 22 |
| an agent revision of an owner decision key is refused before any write | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 24 |
| a decisions-corrector revision through its own standalone invocation is never stamped owner | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 25 |
| every dispatch of a decision-writing subagent hands it an Invocation id | Unit | `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` | 26 |
| an agent revision of a legacy accepted-by-owner decision key is refused before any write | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 27 |
