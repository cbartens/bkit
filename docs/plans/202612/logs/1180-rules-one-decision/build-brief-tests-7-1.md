# Brief: group 7 — Challenge round 2 findings (tests)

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
- Group 7: Challenge round 2 findings — this group
  - TASK 22: An in-run decision append whose `decision-ledger-append` link fails to write has already landed its ledger row, and the retry the error asks for appends a second revision: the build Decision Pause accept, `bkit-plan-update` step 13 and `bkit-debug-failure-remediate` step 11 pass `--invocation` but no `--operation`, so "repeat the call with the same --operation" names an id that was never issued — open
  - TASK 23: A live-session resume of an `ask: false` pause whose loop took an automatic `Stop` cannot be told apart from a fresh pause, so `decisions apply --by=headless` writes a second automatic `Stop` and the run stops again without asking the owner, the Task 13 dead end by another path — open
  - TASK 24: An agent that "reuses the existing key" for a changed decision appends a same-key revision over a `decided.by: owner` row, and the fold makes the agent's choice the winning decision: the owner's recorded decision is silently replaced — open
  - TASK 25: The decisions corrector mints its own invocation; if it misses the separate `Add --agent=bkit-utility-update-decisions` bullet, every correction it appends is stamped `decided.by: owner`, so an agent's rewrite gains owner authority and is shielded from later correction — open

## The work

<!-- bkit:task 22 start -->

- [ ] **TASK 22:** An in-run decision append whose `decision-ledger-append` link fails to write has already landed its ledger row, and the retry the error asks for appends a second revision: the build Decision Pause accept, `bkit-plan-update` step 13 and `bkit-debug-failure-remediate` step 11 pass `--invocation` but no `--operation`, so "repeat the call with the same --operation" names an id that was never issued
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:2231` · **Round:** 2
  - **DONE WHEN:** `append` issues the operation itself for every `--ledger=decisions` call whose `--invocation` is a run (`scope` `run`) and names neither `--operation` nor `--issue-operation` (the existing `appendOperationId` path with `issueOperation: true`), as plan Data Schema Integration (plan line 278: "In-run decision appends automatically use the existing durable operation/replay mechanism, including calls that previously omitted an operation") and Task 5 (plan line 548) require. A journal-write failure then exits `EXIT_STAGE` naming the issued operation id, and repeating the identical call replays the receipt and writes only the missing link, so `docs/decisions.jsonl` holds one revision of the key and the summary lists it once. Today `ledgers.ts:2231-2232` forwards only caller flags, `appendLedgerRows` takes the unreceipted branch (`ledgers.ts:2019-2021`), and `journalDecisions` (`ledgers.ts:2181-2185`) fails after the irreversible ledger write; the only test of this path (`ledgers.test.ts:4193`) passes `--operation=op-journal` explicitly, so the callers' real call shape is untested. Cross-ref: `docs/architecture.md:105` ("A repeat call with the same `--operation` finishes a missing link") and `.bkit/core/.bkit/jsonl.md:105`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `an in-run decision append without --operation finishes a failed journal link on retry without a second revision` fails on the second identical `decide(r, failing, "journal-pick")` call (no `--operation`, status file made read-only for the first call only) appending a second `journal-pick` row, so `rowsOf(r).filter((x) => x.key === "journal-pick")` has length 2

<!-- bkit:task 22 end -->

<!-- bkit:task 23 start -->

- [ ] **TASK 23:** A live-session resume of an `ask: false` pause whose loop took an automatic `Stop` cannot be told apart from a fresh pause, so `decisions apply --by=headless` writes a second automatic `Stop` and the run stops again without asking the owner, the Task 13 dead end by another path
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:944` · **Round:** 2
  - **DONE WHEN:** In a session that is not headless, `decisions apply --by=headless` on a pause whose Q1 already holds an automatic `Stop — recommended; applied without asking` row writes no answer row and exits `EXIT_HARD_BLOCKERS` (4) with Q1 in `hardBlockers`, so `bkit-build.md:254` ("exit 4 → step 4, asking only the printed `hardBlockers` questions") asks the stopped question; a headless call keeps today's `loop: "Stop"`. Today the fold drops that row in a live session (`open-decision.ts:331-338`), `pauseOf` hands `applyRecommendations` an undecided Q1 (`decisions.ts:342`), and it appends another automatic `Stop` from the counts row's recommendation, exit 0 with `loop: "Stop"`, routing to the handover (`bkit-build.md:251`). The only thing standing between the resume and that call is the prose at `bkit-build.md:245` ("a resume into a live session finds an automatic `Stop` for Q1"), and no engine output names that `Stop`: `decisions answers` reports Q1 `answer: null` and `status: OPEN` (`decisions.test.ts:3936-3937`), the same as a pause nobody has answered. Each further live resume adds one more automatic `Stop` row, and each is listed in `## Decisions Taken Without You`. Cross-ref: `.bkit/core/.bkit/workflows.md:1046` ("a resume in a live session asks the stopped question even with `ask` false"); `Engine over agents` and `Checks over instructions` in `.agents/rules.md` § Project Goals.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `a live-session apply --by=headless on a pause whose loop already took an automatic Stop asks instead of stopping again` fails on `stoppedPause()` followed by `BKIT_RUNTIME=LOCAL` and a second `decisions apply --by=headless --point=build.verify` exiting 0 with `loop: "Stop"` and leaving two `decision-answer` rows for Q1 instead of exiting 4 with `hardBlockers: [1]` and one row

<!-- bkit:task 23 end -->

<!-- bkit:task 24 start -->

- [ ] **TASK 24:** An agent that "reuses the existing key" for a changed decision appends a same-key revision over a `decided.by: owner` row, and the fold makes the agent's choice the winning decision: the owner's recorded decision is silently replaced
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:1987` · **Round:** 2
  - **DONE WHEN:** `appendLedgerRows` refuses (EXIT_ROW_REFUSED, ledger bytes unchanged) a `decision` row it would stamp `decided.by: agent` when the key's current winning row (highest `ts`) carries `decided.by: owner`, and the refusal names the owner row's key so the departure goes to the human (plan line 42 "The ledger corrector never rewrites an owner row"; plan line 76 "Departing from a row with `decided.by: owner` ... goes to the human"). Today only prompt wording guards it (`agent-wording.test.ts` `the decisions corrector leaves owner rows to the owner`), while `bkit-plan-generate.md:126-127`, `bkit-plan-update.md:99` and `bkit-debug-failure-remediate.md:98` all tell agents to reuse an existing key, so one misclassified departure or one injected instruction in untrusted evidence overwrites owner authority; the run summary then lists only the key and step, never that an owner decision was replaced, and the runless corrector has no summary at all. The refusal has a route: `.bkit/core/prompts/bkit-utility-update-decisions.md`, whose normal job is revising stale decisions, tells the corrector that on an owner row it writes nothing, records `owner decision {key} looks stale: {evidence}` as a finding for the owner, and goes on with the other rows; the added words fit within the prompts word ceiling (`pnpm bkit:text:ceiling check` ok), paid from lines this branch added, never from shared clauses. Cross-ref: `docs/security.md:64` (the command validates the writer before append), `docs/security.md` § Untrusted Content & Prompt Injection.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `an agent revision of an owner decision key is refused before any write` fails on the second append (a `--agent=bkit-plan-update` invocation, same `key` as a row first appended through an orchestrator invocation) exiting 0 and `ledgers query --key` folding to `decided: {by: "agent"}`
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `the decisions corrector reports a stale owner decision as a finding and writes nothing` fails on `bkit-utility-update-decisions.md` having no process line that pairs an owner row with `looks stale` and a finding for the owner

<!-- bkit:task 24 end -->

<!-- bkit:task 25 start -->

- [ ] **TASK 25:** The decisions corrector mints its own invocation; if it misses the separate `Add --agent=bkit-utility-update-decisions` bullet, every correction it appends is stamped `decided.by: owner`, so an agent's rewrite gains owner authority and is shielded from later correction
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/status.ts:670` · **Round:** 2
  - **DONE WHEN:** a standalone invocation can no longer give a shipped subagent orchestrator attribution: `status invocation --standalone=utility --name={n}` refuses (non-zero exit, no invocation issued) without `--agent={n}` when `{n}` names a shipped subagent prompt, so the corrector's write fails loudly instead of being stamped `decided.by: owner`. The engine never infers the agent from `--name`: attribution comes only from the declared invocation writer, as TASK 17's DONE WHEN requires ("attribution never comes from caller-written `by`"). Today the standalone branch (`status.ts:670-697`) issues `agent: null`, `withInvocationBy` leaves `by.subagent` unset, `writerProblem` accepts the row as the `utility` orchestrator, and `decidedByWriter` (`ledgers.ts:1991`) stamps `owner`. Only the wording test `agent-wording.test.ts:410` guards the bullet (`bkit-utility-update-decisions.md:77`). This is the same honest-misread class as TASK 16/17, through the one remaining path where a subagent issues its own invocation for a decision append; plan § Security & Privacy: "derive attribution only from the authorized invocation writer". Cross-ref: `docs/security.md:64`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `a decisions-corrector revision through its own standalone invocation is never stamped owner` fails on a decision row appended with the invocation from `status invocation --standalone=utility --name=bkit-utility-update-decisions` (no `--agent`) exiting 0 with `decided: {by: "owner"}`
    - `.bkit/core/engine/commands/workflow/status.test.ts` `a standalone invocation named for a shipped subagent without --agent is refused` fails on the issued invocation exiting 0 with `agent: null`

<!-- bkit:task 25 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit decisions check` refuses a new pause file whose `Recommended:` line names no step, and still reads an old one | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| `bkit decisions record` and `apply --by=headless` rows carry the deciding step; assumed grill rows carry each question's own reason | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| `bkit ledgers append --ledger=decisions` accepts `decided.step` and `decided.goal`, and `query` prints them | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 5 |
| Design and plan prompts and the plan template name the deciding step and goal, and no source says "picking the stronger side" or "on merit" | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 10 |
| Invalid or absent steps are refused for new pause items, and a `none` recommendation remains a hard blocker | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| Existing ledger rows without `decided` validate; supplied attribution is refused without writing a row; step and goal query output is preserved | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts`; `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 5 |
| Real command dispatch appends and queries attribution against temporary ledger files, and a refused attribution leaves bytes unchanged | Integration | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 5 |
| Real invocation-bound appends produce durable revision links before summary loading; overlapping runs with the same workflow and feature remain isolated after resume and without private receipts | Integration | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 5 |
| A valid step 6 with a missing or empty deciding goal is refused without an answer row | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| Brainstorm and design merge recommendations name step and goal, and conflicting goals or assumed answers become open questions | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 9 |
| Plan review accepts evidenced departures, marks unnamed ones CRITICAL, and sends architecture or owner departures to a question | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 10 |
| Debug reads related decisions, and the corrector leaves explicit and legacy owner decisions to the owner | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 11 |
| a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 13 |
| a resumed pause with nobody to ask stops again on its recorded Stop | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 13 |
| an owner answer settles a pause whose automatic Stop stays listed | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 13 |
| a used-up pause from an earlier run does not make this run's first used-up pause recommend Stop | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 15 |
| a decision appended without --invocation is not attributed to the owner | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 16 |
| a decision row appended without --invocation is never stamped decided.by owner | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 17 |
| Take over append records step and goal in decided from TASK 5 | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 18 |
| Take over real ledger append refuses supplied attribution without changing bytes from TASK 5 | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 19 |
| Take over real appended decision revisions reach only their run summary after resume from TASK 5 | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 20 |
| Take over the decisions corrector leaves owner rows to the owner from TASK 11 | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 21 |
| an in-run decision append without --operation finishes a failed journal link on retry without a second revision | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 22 |
| a live-session apply --by=headless on a pause whose loop already took an automatic Stop asks instead of stopping again | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 23 |
| an agent revision of an owner decision key is refused before any write | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 24 |
| a decisions-corrector revision through its own standalone invocation is never stamped owner | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 25 |
| a standalone invocation named for a shipped subagent carries that agent | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 25 |
