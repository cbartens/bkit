# Brief: group 4 — Challenge round 1 findings (tests)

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
- Group 4: Challenge round 1 findings — this group
  - TASK 13: An `ask: false` build that takes a recommended `Stop` can never get past that pause: each `/bkit-build {REF}` resume re-reads the recorded `Stop` and stops again — open
  - TASK 14: A new pause file with one stepless `Recommended:` line is refused by `decisions counts` (exit 6), but build routes only `decisions check` exit 6, so an unattended run takes the Failure Path over a formatting slip — open
  - TASK 15: A new build run of the same feature reads an earlier run's used-up pause as its own, so its first used-up pause with nobody to ask recommends `Stop` and gives a false reason — open
  - TASK 16: A subagent that appends a decision row without `--invocation` gets `decided.by: owner`, so its own choice is recorded as the owner's, hidden from the run summary and shielded from the corrector — open
  - TASK 17: An agent-written decision appended without `--invocation` and without `by.subagent` / `by.model` (for example a `bkit-plan-update` row carrying only `by: {workflow: "plan", step: ...}`) passes `writerProblem` as a plan-orchestrator row and is stamped `decided.by: "owner"`: the agent's choice gains owner authority (step 1 sends later departures to the human) and is left out of `## Decisions Taken Without You` — open

## The work

<!-- bkit:task 13 start -->

- [ ] **TASK 13:** An `ask: false` build that takes a recommended `Stop` can never get past that pause: each `/bkit-build {REF}` resume re-reads the recorded `Stop` and stops again
      **Severity:** HIGH · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:334` · **Round:** 1
  - **DONE WHEN:** Owner direction (`build-decision-1-4.md`, design 1) holds in build, debug and ship:
    - A resume in a live session (not headless) asks the stopped question even when the run's `ask` is false. Build: the Decision Pause at `bkit-build.md:249`. Debug: the loop question with `LOOP_ASK` = false (`bkit-debug.md`, `decisions record --workflow=debug`). Ship: the Merge Question with `MERGE_ASK` = false (`bkit-ship.md:817`).
    - The automatic `Stop` row (`Stop — recommended; applied without asking`, `decisions.ts:334`, and the debug and ship `decisions record` rows) stays listed in `## Decisions Taken Without You`, but it does not settle the question. Only an owner or manager answer does.
    - `counters grant` accepts that answer with `ask` false and grants the loop's allowance instead of refusing `ask-off` (`counters.ts:769`).
    - A resume with nobody to ask (headless) stops again at the same pause with the same handover.
    - `.bkit/core/.bkit/workflows.md:1046` and the plan Edge Case (plan line 80) describe this resume.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner` fails on a resumed pause in a non-headless session reading `loop: "Stop"` back from the headless answer row instead of leaving the question open for the owner
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `a resumed pause with nobody to ask stops again on its recorded Stop` fails on a headless resume leaving the question open or routing anywhere but `loop: "Stop"`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `an owner answer settles a pause whose automatic Stop stays listed` fails on the owner answer being refused or the automatic `Stop` row being dropped from the rows the summary lists
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `grant gives the allowance for an owner answer at an ask:false pause` fails on `counters grant` exiting 1 with `ask-off` after an owner answer row at a used-up `ask: false` pause
    - `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` `build, debug and ship ask the stopped question on a live-session resume with ask false` fails on any of `bkit-build.md`, `bkit-debug.md` or `bkit-ship.md` routing a resumed recommended `Stop` straight to its handover without asking in a non-headless session

<!-- bkit:task 13 end -->

<!-- bkit:task 14 start -->

- [ ] **TASK 14:** A new pause file with one stepless `Recommended:` line is refused by `decisions counts` (exit 6), but build routes only `decisions check` exit 6, so an unattended run takes the Failure Path over a formatting slip
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:236` · **Round:** 1
  - **DONE WHEN:** Decision Pause step 2 (`bkit-build.md:236`) and the resume rewrite (`bkit-build.md:67-68`) route a `decisions counts` exit 6 to "fix the line its `problem` names, retry once", the same as a `decisions check` exit 6. Today `decisions counts` refuses a new pause with `{file, problem}` and writes no counts row (`decisions.ts:605-611`). The `decisions check` that follows then reports `no decision-counts row names ...; run ... decisions counts ... then check again` (`open-decision.ts:539`), which points back at counts instead of at the stepless line. The retry re-runs counts on the unchanged file, it refuses again, and "failed retries → Failure Path" ends the run.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` `build Decision Pause routes a decisions counts exit 6 to fix its problem and retry` fails on `bkit-build.md` step 2 and the resume rewrite naming a fix-and-retry route only for `decisions check` exit 6

<!-- bkit:task 14 end -->

<!-- bkit:task 15 start -->

- [ ] **TASK 15:** A new build run of the same feature reads an earlier run's used-up pause as its own, so its first used-up pause with nobody to ask recommends `Stop` and gives a false reason
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:293` · **Round:** 1
  - **DONE WHEN:** `earlierUsedUpPause` counts only `decision-counts` rows of the current run: the rows after the run's last `workflow-started` row, or files named `build-decision-{RUN}-*.md`. A run's first used-up pause then recommends `Decide` (or `Stop` only when it has no items of its own). Today the function scans every `decision-counts` row in the feature's `status.jsonl`, which spans runs. It matches only the loop title and the `Group:` header, so a row from `build-decision-1-*.md` makes run 2's first used-up pause set `repeatStop`. That reason reads "an earlier pause at this used-up limit had nobody to ask", which is false when run 1 asked the owner: `asked` is checked for the current run only (`decisions.ts:651-655`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `a used-up pause from an earlier run does not make this run's first used-up pause recommend Stop` fails on `loopRecommended` = `Stop` when the only used-up counts row names a run-1 file and the pause belongs to run 2 (a `workflow-started` row between them)

<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->

- [ ] **TASK 16:** A subagent that appends a decision row without `--invocation` gets `decided.by: owner`, so its own choice is recorded as the owner's, hidden from the run summary and shielded from the corrector
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:1987` · **Round:** 1
  - **DONE WHEN:** `appendLedgerRows` fills `decided` only from a verified `--invocation` writer. An append without one writes no `decided` block, which `docs/data-schema.md:42` already reads as "a strong pointer of unknown origin". Today `decided.by` = `decidedByWriter(row["by"])` reads the caller-supplied `by`. A row whose `by` lacks `subagent` (or has no `by` at all) is stamped `owner`. That breaks the plan's "derive attribution only from the authorized invocation writer" (plan line 203; line 336: "do not infer approval from ... arbitrary flags"). Once stamped, the row is never rewritten by `bkit-utility-update-decisions` (its line 67), a later departure from it goes to the human (`Decision order` step 1), and `## Decisions Taken Without You` never lists it. Forgetting `--invocation` is an honest misread step, so the severity holds under `Threat model`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `a decision appended without --invocation is not attributed to the owner` fails on the appended row carrying `decided: {by: "owner"}` when its `by` is `{workflow: "plan", step: "plan-generate"}` and no invocation was passed

<!-- bkit:task 16 end -->

<!-- bkit:task 17 start -->

- [ ] **TASK 17:** An agent-written decision appended without `--invocation` and without `by.subagent` / `by.model` (for example a `bkit-plan-update` row carrying only `by: {workflow: "plan", step: ...}`) passes `writerProblem` as a plan-orchestrator row and is stamped `decided.by: "owner"`: the agent's choice gains owner authority (step 1 sends later departures to the human) and is left out of `## Decisions Taken Without You`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/ledgers/telemetry.ts:801` · **Round:** 1
  - **DONE WHEN:** `decided.by` is `owner` only when the append names a verified `--invocation` whose agent is null (an orchestrator step); a decision row appended without `--invocation` is refused, so attribution never comes from caller-written `by` (plan § Security & Privacy: "derive attribution only from the authorized invocation writer"). The build Decision Pause accept, `bkit-plan-update.md` step 13 and `bkit-debug-failure-remediate.md` step 11 pass `--invocation`, and `ledgers.test.ts:3892`, which now expects `owner` for an invocation-less `by: {workflow: "build"}` row, is updated. Cross-ref: `docs/security.md:64` (the CLI validates the writer before append) and `docs/data-schema.md` row `Ledger decided`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `a decision row appended without --invocation is never stamped decided.by owner` fails on the append exiting 0 and writing `decided: {by: "owner", step: 3}` for a row whose `by` the caller wrote as `{workflow: "plan", step: "plan-update"}`.

<!-- bkit:task 17 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit decisions check` refuses a new pause file whose `Recommended:` line names no step, and still reads an old one | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| `bkit decisions record` and `apply --by=headless` rows carry the deciding step; assumed grill rows carry each question's own reason | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| `bkit ledgers append --ledger=decisions` accepts `decided.step` and `decided.goal`, and `query` prints them | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 5 |
| With `ask: false`, the build tests loop, debug loops and used-up limits route to the recommended option, and a headless `Stop` reaches the handover | Unit | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | 7 |
| Invalid or absent steps are refused for new pause items, and a `none` recommendation remains a hard blocker | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| Existing ledger rows without `decided` validate; supplied attribution is refused without writing a row; step and goal query output is preserved | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts`; `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 5 |
| Real command dispatch appends and queries attribution against temporary ledger files, and a refused attribution leaves bytes unchanged | Integration | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 5 |
| Real invocation-bound appends produce durable revision links before summary loading; overlapping runs with the same workflow and feature remain isolated after resume and without private receipts | Integration | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 5 |
| A valid step 6 with a missing or empty deciding goal is refused without an answer row | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| A build pause names its deciding step, blocks unresolved items and routes headless `Stop` and used-up limits to handover | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts`; `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | 6 |
| Debug records NORMAL to SOAK; ship's exhausted merge limit stops, and assumed accepts and test exceptions remain owner-only | Unit | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`; `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 7 |
| a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 13 |
| a resumed pause with nobody to ask stops again on its recorded Stop | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 13 |
| an owner answer settles a pause whose automatic Stop stays listed | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 13 |
| grant gives the allowance for an owner answer at an ask:false pause | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 13 |
| build, debug and ship ask the stopped question on a live-session resume with ask false | Unit | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | 13 |
| build Decision Pause routes a decisions counts exit 6 to fix its problem and retry | Unit | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | 14 |
| a used-up pause from an earlier run does not make this run's first used-up pause recommend Stop | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 15 |
| a decision appended without --invocation is not attributed to the owner | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 16 |
| a decision row appended without --invocation is never stamped decided.by owner | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 17 |
