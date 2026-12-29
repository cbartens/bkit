## Session Prompt — this run's, newer than everything below

Run bkit-plan #1180 publish=false. The owner approved the size-L plan and its twelve tasks. Cover the shared handoffs, the record of who decided, the recommendation and Stop behavior, and removal of divergent decision rules. This run ends after planning. Preserve the issue’s stated exclusions.

## Issue description — oldest

### Narrative

Agents choose between options at many points between design and ship. Nothing tells them all to choose the same way, or to write the choice down the same way:

- subagents are told to "break ties by its `Project Goals`" (the `rules-leaf` clause in `.bkit/instructions.md`);
- orchestrators are told to "pick the option you recommend" (`Auto-apply`), with no rule for how the recommendation is picked;
- build's Decision Pause, the design grill, the debug loop and ship each have their own recommendation wording, and two of them take a different option when nobody is asked than the one they recommend when somebody is;
- `docs/decisions.jsonl` cannot tell an owner's decision from an agent's recommendation, and nothing written down says how it relates to the per-run `decision-answer` rows;
- the #260 manager design names a third list (usability / speed / cost / security / maintainability).

So the same question can get a different answer depending on which agent meets it, and the owner cannot always see who decided.

This change gives bkit one way to decide, and wires every point that makes or reads a decision to it:

1. **`Decision order`** (Universal Rules › Basic Principles, every agent): how to rank options, in seven steps. Floors first. Earlier decisions are strong pointers but are decided again each time. Then facts, then established practice, then a fixed ladder that never picks against a project goal, and the `Project Goals` for trade-offs and ties.
2. **`Recommend, do not decide`** stays universal: a subagent recommends, names the deciding step, and leaves a choice that belongs to the owner open. Only an orchestrator settles one.
3. **`Decide or ask`** (Orchestrator Rules, workflow orchestrators and the manager): ask when the point asks and the owner is there. Otherwise take the option the order picks and record it as a `decision-answer` row. Choices a rule reserves to the owner are never taken.
4. **Every record names how it was decided:** pause files, grill answers, design `Decisions`, plan `Alternative Approaches & Recommendations` and `decision-answer` rows name the deciding step, and the goal when a goal decided. `docs/decisions.jsonl` rows say whether the owner or an agent decided.

This is the follow-up to #1011 — Feature: Add Project Goals to the rules and agent prompts, which added the goals section but used it only as a subagent tie-breaker.

### Decision points map

Mapped on 2026-12-07 across design, plan, build, debug, ship, auto, the planned manager and the ledger. Every point that makes or reads a decision, what it does today, and the task that wires it to `Decision order`:

<!-- prettier-ignore -->
| # | Point | Today | Change |
| --- | --- | --- | --- |
| 1 | Rules: `Recommend, do not decide`, `Auto-apply`, `rules-leaf` (`.bkit/core/.agents/rules.md:32`, `:162`; `.bkit/instructions.md` `rules-leaf`) | Three wordings, no ranking rule | One order and one orchestrator rule; `rules-leaf` points goals at it (Tasks 1, 2) |
| 2 | Design grill questions (`bkit-design.md:274-283`, `:304`; `.bkit/core/.bkit/authoring.md` § Human questions) | `Recommended: A) {answer} — {why}`, free-text why | The why names the deciding step (Tasks 3, 8) |
| 3 | Grill answers taken without the owner (`bkit-design.md:316-323`; `decisions.ts:705`) | The engine writes one fixed reason; each question's why is lost | The grill's assumed line keeps the why, and the row carries it (Tasks 4, 8) |
| 4 | Earlier grill answers on a re-run (`bkit-design.md:271`) | "Settled entries stay settled" | Owner answers stay settled unless today's evidence contradicts one; that one is asked again (Task 8) |
| 5 | Brainstorm approaches (`bkit-design-brainstorm-ideate-{1,2,3}.md`) | Each lens recommends by its own criteria; no ledger read | Recommended pick and `Decisions` why follow the order; they read related decisions (Tasks 8, 9) |
| 6 | Design merge (`bkit-design-generate.md:63-70`, `:76`, `:138`) | "picking the stronger side"; a subagent may override an assumed grill answer | Conflicts resolved by the order; why names step and goal; a pick against a goal, or overriding an assumed answer, becomes an open question (Task 9) |
| 7 | Design review and update (`bkit-design-review-1.md:68-72`; `bkit-design-update.md:66-67`) | Prior-art rule outside the order; "on merit" | Both carry the order; "on merit" becomes "by `Decision order`" (Tasks 1, 9) |
| 8 | Plan alternatives and open questions (`bkit-plan-generate.md:48`, `:118-119`; `.bkit/core/docs/templates/bkit-plan.md:121`) | "The paths rejected and why", free prose | Each names step and goal; a pick against a goal becomes an open question (Task 10) |
| 9 | Plan writers' ledger rows (`bkit-plan-generate.md:123`; `bkit-plan-update.md:98`) | Agent recommendations written as `ACTIVE` decisions with no mark | Rows carry `decided.by: agent`; the run summary lists them for the owner (Task 5) |
| 10 | Plan review against the ledger (`bkit-plan-review-1.md:73`; `bkit-plan.md:363`) | No rule for a departure; the reviewer has no shell and gets no decisions dump | A departure naming the row and evidence is not a finding; an unnamed one is `CRITICAL`; the orchestrator writes `related-decisions.md` (Tasks 8, 10) |
| 11 | Build Decision Pause items (`bkit-build.md:203-222`) | "a recommendation per item", no ranking; headless takes it | `Recommended:` names the step; `bkit decisions check` refuses a new file without one; an item no step decides is a hard blocker (Tasks 4, 6) |
| 12 | Headless `Accept` (`.bkit/core/.bkit/workflows.md:1021`) | `Accept (assumed)`; ship asks the owner to confirm | Unchanged; `Decide or ask` words it the same way (Task 2) |
| 13 | Build tests loop taken `Stop` headless (`bkit-build.md:249`, `:391-402`) | No `Stop` route; Step 12 repeats until the limit | Routes to the handover (Task 6) |
| 14 | Used-up limits with `ask: false` (`.bkit/core/.bkit/workflows.md:1045` vs `:1049`; `bkit-ship.md:681-682`) | Failure Path, while the asked question recommends `Stop` | Takes the recommended option (Tasks 3, 6, 7) |
| 15 | Debug fix and soak loop with `ask: false` (`bkit-debug.md:158` vs `:173-175`) | Records "B) Try again" while the asked form recommends "A) Stop" | Takes the recommended option (Task 7) |
| 16 | Debug NORMAL to SOAK switch (`bkit-debug.md:616-621`) | Taken unasked, recorded only by `status meta` | Recorded with `bkit decisions record`, so the summary lists it (Task 7) |
| 17 | Debug diagnose and remediate (`bkit-debug-failure-diagnose.md:81`; `bkit-debug-failure-remediate.md:97`) | Diagnose never reads decisions; remediate writes architecture rows unmarked | Diagnose reads matching rows; remediate rows carry `decided.by: agent` and the step (Tasks 5, 11) |
| 18 | Build and debug subagents' own choices (`bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-soak`) | `rules-leaf` only | Carry `Decision order` (Task 1) |
| 19 | Ship Confirm Assumed Items (`bkit-ship.md:374-424`) | Owner only, `Recommended: none` | Unchanged: reserved to the owner under `Decide or ask` (Task 2) |
| 20 | Ledger correction (`bkit-utility-update-decisions.md:63`) | Rewrites any contradicted row, owner rows included | A contradicted owner row goes under `Left` with the evidence (Task 11) |
| 21 | Ledger readers and the two records (`.bkit/core/.agents/docs.md:36`; `.bkit/core/.bkit/jsonl.md`; `decisions.ts:25-27`) | "what was decided"; the link between ledger rows and run rows is written only piecemeal | Rows are strong pointers; one paragraph says which choice goes where (Task 3) |
| 22 | Ledger row shape (`.bkit/core/engine/ledgers/telemetry.ts:437-450`) | `by` names the writer only; ownership lives in prose (39 rows "accepted by owner") | Optional `decided` block: `by` (`owner` or `agent`, filled by the engine), `step`, `goal` (Task 5) |
| 23 | Auto routing (`bkit-auto.md:118-171`) | Routes phases, chooses nothing | None |
| 24 | Manager (#260 body § 2; manager prompt comments) | The #260 body adopts the order (2026-12-07); the manager prompt still says "Decided rows stay decided", and answers are logged as `headless` | Prompt lines change in #260 once this lands; `--by=manager` answers in #1073 WS-5 (Out of Scope) |
| 25 | Open-question settling (#1137); `ask` defaults (#1136) | Wait for this issue | Adopt the order (Out of Scope) |

**Target text** in `.bkit/core/.agents/rules.md`, final form per `.bkit/authoring.md`:

```markdown
- **Decision order:** Choose between options by these steps, in order, and say which step decided:
  1. Drop any option that breaks a rule, is not correct, or loosens security. A major change, a change to what the task delivers, or a departure from a decision the human made goes to the human (`Major changes`, `Scope discipline`).
  2. Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it.
  3. Settle what the repo, its docs or official docs answer, and cite the source.
  4. Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the page, never against a `Project Goals` goal.
  5. Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal.
  6. When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal.
  7. When no step decides, the choice stays open, with your recommendation.
- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
```

Orchestrator Rules › Agent Management:

```markdown
- **Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Otherwise** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), never as a `docs/decisions.jsonl` row; an `Accept` taken this way stays assumed until the human confirms it. A manager that runs workflows is an orchestrator.
```

`rules-leaf` clause in `.bkit/instructions.md`, intent: subagents weigh the `Project Goals` as `Decision order` says (never pick against a goal; the earlier goal breaks a tie), and goals still never lower a severity or soften a verdict.

### Success Criteria

- `.bkit/core/.agents/rules.md` holds `Decision order` and `Decide or ask` as in the target text. `Recommend, do not decide`, `Auto-apply`, the `rules-leaf` clause, the header line and the `## Project Goals` intro all point at them. Every prompt that chooses between options carries `Decision order`, and no prompt carries `Decide or ask`.
- Every recommendation a workflow or prompt writes names its deciding step, and the goal when a goal decided: grill questions, build pause files, design `Decisions`, plan `Alternative Approaches & Recommendations` and `decision-answer` rows. `bkit decisions check` refuses a new pause file whose `Recommended:` line names no step.
- Every choice taken without the owner is a `decision-answer` row carrying its step, listed in `## Decisions Taken Without You`, the debug SOAK switch included. With `ask: false`, loops and used-up limits take the option their question recommends. No workflow takes a choice reserved to the owner.
- `docs/decisions.jsonl` rows record who decided (`decided.by` `owner` or `agent`, filled by the engine). Agent rows written during a run are listed for the owner. Readers treat rows as strong pointers. The ledger corrector never rewrites an owner row. `.bkit/core/.bkit/jsonl.md` says which choices go to the ledger and which to run rows.
- No source keeps a competing tie-break ("picking the stronger side", "on merit"). `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports nothing left to sync, `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders every host mirror, and `pnpm tsx .bkit/core/engine/cli.ts check` shows no drift.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The repo has no `## Project Goals`, or it is empty | Steps 4 and 5 have no goal to check against and step 6 none to break ties with. A tie stays open (step 7). |
| The ladder's best option works against a goal | It is dropped. The best remaining option that works with the goals wins. If none is left, the choice stays open. |
| The framework's recommended way works against a goal | The goal wins: that option is dropped and the ladder (step 5) ranks the rest. |
| No official page covers the case, or two sources disagree | Step 4 does not decide; the ladder (step 5) does. A practice is cited only from a page the agent fetched (`Fetched text`). |
| Two goals point different ways | The goal listed earlier wins, since the section lists goals most important first. |
| A `docs/decisions.jsonl` row contradicts today's evidence | The agent decides again and names the row's key and the evidence. Departing from a row with `decided.by: owner`, or from an architecture or technology decision, goes to the human (step 1). |
| A row has no `decided` block (written before this change) | It is read as a strong pointer of unknown origin. Departing from it goes to the human only when it records an architecture or technology decision. |
| A subagent meets a choice that belongs to the owner while `ask` is `false` | It still recommends and leaves the choice open. The orchestrator decides it under `Decide or ask`. |
| A build pause item that no step decides, in a run with `ask: false` | It is a hard blocker (`Recommended: none — no step decides: {why}`): asked in a session, Failure Path when headless. |
| A loop or used-up limit with `ask: false` whose question recommends `Stop` | The run stops with a handover and stays resumable, as the owner's `Stop` answer would. |
| A pause file written before this change (no step on its `Recommended:` line) | `bkit decisions answers` still reads it; only a new file is refused by `bkit decisions check`. |
| A grill answer the owner gave on an earlier run, contradicted by today's evidence | It is asked again with the evidence, not overridden by the agent. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `.bkit/instructions.md` entries for `Decision order` and `Decide or ask` match the rule text and section in `.bkit/core/.agents/rules.md` | Unit | `.bkit/core/engine/tools/instructions-sources.test.ts` |
| Every listed carrier prompt holds `Decision order` word for word, no prompt holds `Decide or ask`, and the `rules-leaf` clause names `Decision order` | Unit | `.bkit/core/engine/tools/instructions.test.ts` |
| `bkit decisions check` refuses a new pause file whose `Recommended:` line names no step, and still reads an old one | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| `bkit decisions record` and `apply --by=headless` rows carry the deciding step; assumed grill rows carry each question's own reason | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| `## Decisions Taken Without You` prints each row's step and lists the run's `decided.by: agent` ledger rows | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` |
| A `decision` row's `decided.by` is `agent` for a subagent writer and `owner` for an orchestrator writer, and a hand-written `decided.by` is refused | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` |
| `bkit ledgers append --ledger=decisions` accepts `decided.step` and `decided.goal`, and `query` prints them | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` |
| Build, design and debug question templates put a step on every `Recommended:` line other than `none` | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` |
| With `ask: false`, the build tests loop, debug loops and used-up limits route to the recommended option, and a headless `Stop` reaches the handover | Unit | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` |
| Design and plan prompts and the plan template name the deciding step and goal, and no source says "picking the stronger side" or "on merit" | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: One decision order in the rules, the docs and the engine

<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Add the instructions entries first, and carry `Decision order` to every prompt that chooses
  - **READ:** `.bkit/instructions.md`: § Format and the `recommend-do-not-decide`, `auto-apply` and `rules-leaf` entries
  - **UPDATE:** `.bkit/instructions.md`: add `decision-order` (Universal Rules › Basic Principles) carried by every `recommend-do-not-decide` carrier plus `bkit-plan-generate`, `bkit-design-brainstorm-ideate-1`, `-2`, `-3`, `bkit-design-review-1`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-diagnose`, `bkit-debug-failure-remediate` and `bkit-debug-failure-soak`; add `decide-or-ask` (Orchestrator Rules › Agent Management) with no prompt carrier
  - **UPDATE:** `.bkit/instructions.md`: the `recommend-do-not-decide` and `auto-apply` rule text to the new wording, `bkit-plan-generate` added to the `recommend-do-not-decide` carriers, and the `rules-leaf` clause to the intent in the Narrative
  - **DONE WHEN:** `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (the no-write check) reports only the expected changes
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions-sources.test.ts` `decision-order and decide-or-ask match their rules.md master` fails on no `Decision order` bullet in `.bkit/core/.agents/rules.md`
<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Write the two rules and point the existing rules and the goals text at them
  - **UPDATE:** `.bkit/core/.agents/rules.md`: add `Decision order` after `End-state over diff-size` and `Decide or ask` before `Auto-apply`, per the target text; reword `Recommend, do not decide` per the target text, and the `Auto-apply` choice clause to "take the option `Decision order` picks"
  - **UPDATE:** `.bkit/core/.agents/rules.md`: the header line and the `## Project Goals` intro say goals break ties and no option is picked against one (`Decision order`)
  - **UPDATE:** `.agents/rules.md`: the `## Project Goals` intro below `bkit:end` says the same
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `pnpm instructions:sync` writes `Decision order` into each carrier prompt and the new `rules-leaf` wording into every prompt, and `instructions.test.ts` and `instructions-sources.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `every decision-order carrier holds the rule and no prompt holds decide-or-ask` fails on the carriers missing `Decision order`
    - `.bkit/core/engine/tools/instructions.test.ts` `rules-leaf names Decision order` fails on the clause still saying only "break ties"
<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Say in the docs how decisions are asked, taken and recorded
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Decision Pause and § Ask points name `Decide or ask` as the rule they apply; the used-up-limit line (`:1045`) and the `ask: false` line (`:1049`) agree that `ask: false` takes the recommended option
  - **UPDATE:** `.bkit/core/.bkit/authoring.md`: § Human questions: `Recommended: {letter}) {answer} — step {n}: {why}`, and `Recommended: none — {why}` when no step decides
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: § Ledgers & Writers gets one paragraph on which choices go to `docs/decisions.jsonl` and which to `decision-answer` rows, and the `decision` row fields gain the `decided` block
  - **UPDATE:** `.bkit/core/.agents/docs.md`: the `docs/decisions.jsonl` row says rows are strong pointers, decided again each time (`Decision order`)
  - **DEPENDS ON:** 2
  - **DONE WHEN:** the four docs say the same as the rules, and `pnpm tsx .bkit/core/engine/cli.ts check` reports no doc-reference error
  - **TEST FIRST:** n/a — docs only; the behaviour they describe is tested in Tasks 4 to 7
<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Pause files and run rows carry the deciding step
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: `check` refuses a new pause file whose `Recommended:` line names no `step {n}` (`none` stays allowed); `record` takes `--step=`; `apply --by=headless` copies each item's step onto its row; `assumedGrillLines` reads `- Q{n} {title}: {answer} — {why}` and writes the why as the row's `reason`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.ts`: `## Decisions Taken Without You` prints each row's step
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the lines that describe `bkit decisions record`, `apply` and `check` name `--step` and the step on the `Recommended:` line
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `decisions.test.ts` and `summary.test.ts` pass, and `pnpm build` output in `dist/` is staged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `check refuses a new Recommended line without a step` fails on the file being accepted
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `check still reads an old pause file` fails if the old layout is refused
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `headless apply and record carry the step` fails on rows with no `step`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `assumed grill rows keep each question's reason` fails on the fixed reason text
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `decisions taken without you print the step` fails on lines with no step
<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Ledger rows say who decided, and agent rows reach the owner
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.ts`: `decision` rows take an optional `decided` block (`by`, `step`, `goal`); the engine fills `decided.by` from the writer (a subagent → `agent`, an orchestrator → `owner`) and refuses a hand-written `decided.by`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/ledgers.ts`: `append --ledger=decisions` passes `--step=` and `--goal=` into the block; `query` prints it
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.ts`: `## Decisions Taken Without You` lists the run's `decided.by: agent` ledger rows
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `telemetry.test.ts`, `ledgers.test.ts` and `summary.test.ts` pass, `pnpm build` output in `dist/` is staged, and existing rows without the block still validate
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `decided.by follows the writer kind` fails on rows with no `decided` block
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `a hand-written decided.by is refused` fails on the row being written
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `append records step and goal in decided` fails on the flags being rejected
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `agent-written decision rows are listed for the owner` fails on the section leaving them out
<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->
### TASK GROUP 2: Workflows, design and plan prompts decide by the order

<!-- bkit:task 6 start -->
- [ ] **TASK 6:** Build ranks pause items by the order and takes the recommended option when nobody is asked
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the `Recommended:` line format (`:203-206`) names the step; an item no step decides is a hard blocker (`Recommended: none — no step decides: {why}`); a headless or `ask: false` `Stop` on the tests loop routes to the handover (`:249`, `:391-402`); a used-up limit with `ask: false` takes the recommended option instead of the Failure Path
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § `/bkit-build` lines that describe these routes
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `question-option-format.test.ts` and `counter-prose-audit.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `build pause Recommended lines name a step` fails on the current format line
    - `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` `a headless tests-loop Stop reaches the handover` fails on no `Stop` route in step 7
<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->
- [ ] **TASK 7:** Debug and ship take the recommended option with `ask: false`, and debug records its soak switch
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: with `ask: false` the loop records and takes the option its question recommends (`:158` vs `:173-175`), with the step on the `--reason`; the NORMAL to SOAK switch (`:616-621`) runs `bkit decisions record --point=debug.fix`
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: a used-up `ship.merge` limit with `ask: false` takes the recommended `Stop` (handover) instead of the Failure Path (`:681-682`); Confirm Assumed Items stays owner-only
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the `/bkit-debug` and `/bkit-ship` lines for these routes
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `counter-prose-audit.test.ts` and `ship-invariants.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` `debug ask:false takes the recommended loop option` fails on the hard-coded `B) Try again`
    - `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` `the soak switch is recorded as a decision` fails on no `decisions record` in the switch step
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `a used-up merge limit with ask false stops with a handover` fails on the Failure Path route
<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->
- [ ] **TASK 8:** Design and plan orchestrators name the step in grill questions and hand writers the related decisions
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: grill `Recommended:` lines (`:277`, `:304`) name the step; the assumed line format keeps each question's why; a `Settled` answer contradicted by today's evidence is asked again (`:271`); before the brainstorm, write `related-decisions.md` from `bkit ledgers query --ledger=decisions` for the touched surfaces and pass it to the brainstorm and generate steps
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: write `related-decisions.md` next to `related-knowledge.md` (`:363`) and pass it to `@bkit-plan-review-1`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the `/bkit-design` and `/bkit-plan` lines for these inputs
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `question-option-format.test.ts` passes and both workflows name `related-decisions.md` as an input
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `grill Recommended lines name a step` fails on the current `— {why}` line
<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->
- [ ] **TASK 9:** Design prompts decide by the order and name step and goal
  - **UPDATE:** `.bkit/core/prompts/bkit-design-brainstorm-ideate-1.md`: read `related-decisions.md`; the `⭐ Recommended` pick follows `Decision order`; the `Decisions` why names the step
  - **UPDATE:** `.bkit/core/prompts/bkit-design-brainstorm-ideate-2.md`: the same, and its lens applies to proposing approaches only, not to the recommended pick
  - **UPDATE:** `.bkit/core/prompts/bkit-design-brainstorm-ideate-3.md`: the same as ideate-1
  - **UPDATE:** `.bkit/core/prompts/bkit-design-generate.md`: read `Project Goals` and `related-decisions.md` before `## Decisions`; resolve conflicts by `Decision order` (`:76`); each `Decisions` why names the step and the goal when a goal decided (`:138`); a pick against a goal, or overriding an `Assumed` grill answer (`:69`), goes to `Risks & Open Questions`
  - **UPDATE:** `.bkit/core/prompts/bkit-design-update.md`: "on merit" and conflict picks go by `Decision order`
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the rows of these prompts
  - **DEPENDS ON:** 2, 8
  - **DONE WHEN:** `agent-wording.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `design prompts name the Decision order step and goal` fails on no prompt naming `Decision order`
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `no source keeps a competing tie-break` fails on "picking the stronger side" and "on merit"
<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->
- [ ] **TASK 10:** Plan prompts and the plan template name step and goal, and judge ledger departures
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-generate.md`: `Alternative Approaches & Recommendations` and open-question recommendations name the step and goal; a pick against a goal goes to `Open Questions & Assumptions`; ledger rows pass `--step` and `--goal`
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-update.md`: "on merit" goes by `Decision order`; changed decision rows pass `--step` and `--goal`
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-review-1.md`: read `related-decisions.md`; a departure naming the row's key and the evidence is not a finding, an unnamed one is `CRITICAL`, and an architecture or technology departure needs an open question
  - **UPDATE:** `.bkit/core/docs/templates/bkit-plan.md`: the `## Alternative Approaches & Recommendations` placeholder asks for the step and goal
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the rows of these prompts
  - **DEPENDS ON:** 5, 8
  - **DONE WHEN:** `agent-wording.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `plan prompts and template name the Decision order step and goal` fails on the template's current placeholder
<!-- bkit:task 10 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->
### TASK GROUP 3: Debug and utility prompts, then rebuild

<!-- bkit:task 11 start -->
- [ ] **TASK 11:** Debug and utility prompts read and correct decisions by the order
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-diagnose.md`: query `docs/decisions.jsonl` for the failing surfaces next to `docs/knowledge.jsonl` (`:81`)
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-remediate.md`: decision rows (`:97`) pass `--step` and `--goal`
  - **UPDATE:** `.bkit/core/prompts/bkit-utility-update-decisions.md`: a `CONTRADICTED` row with `decided.by: owner`, or with an "accepted by owner" rationale, goes under `Left` with the evidence (`:63`)
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the rows of these prompts
  - **DEPENDS ON:** 5
  - **DONE WHEN:** `agent-wording.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `the decisions corrector leaves owner rows to the owner` fails on the current `CONTRADICTED` rule
<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->
- [ ] **TASK 12:** Re-render the mirrors and rebuild
  - **DEPENDS ON:** 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11
  - **DONE WHEN:** `pnpm build` output in `dist/` is staged, `pnpm tsx .bkit/core/engine/cli.ts upgrade` has re-rendered `.claude/`, `.cursor/`, `.opencode/`, `.codex/`, `.agents/`, `.bkit/` and `docs/templates/`, and `pnpm tsx .bkit/core/engine/cli.ts check` shows no mirror drift
  - **TEST FIRST:** n/a — mirror refresh, verified by `bkit check`
<!-- bkit:task 12 end -->

<!-- bkit:group 3 end -->

### Open Questions & Assumptions

Decided by the owner (2026-12-07):

- Every agent ranks options the same way, by one rule in `.agents/rules.md`.
- Only orchestrators decide, and the `/bkit-manage` manager is an orchestrator. Subagents recommend.
- `docs/decisions.jsonl` rows can be wrong: they are strong pointers, and each choice is decided again.
- The ladder never picks an option against a project goal, and the goals also break ties.
- Design and plan generation use the goals more visibly.
- Best practice is part of the order, as `Research / investigate first` already asks agents to look it up.
- This issue covers every point that makes or reads a decision, across design, plan, build, debug and ship, and how `docs/decisions.jsonl` is written and read, so that nothing conflicts when it lands.
- With `ask: false`, every loop and used-up limit takes the option its question recommends, as `.bkit/core/.bkit/workflows.md:1049` already says for loops. When that is `Stop`, the run stops with a handover and stays resumable, instead of trying again to the limit (debug) or taking the Failure Path (used-up limits).
- This issue blocks #1136, #1137 and #260.

Defaults chosen by the agent, owner may override:

- Ledger rows get an optional `decided` block, with `by` filled by the engine from the writer kind, rather than banning agents from writing rows. Existing rows stay valid without it, so no migration is needed.
- Ladder rungs: usability, maintainability, speed, running cost. An option wins only when it is at least as good on all four, so the rungs are not ranked against each other. Ranking them in a trade-off is the goals' job (step 6). "Cost" never means the cost of making the change (`End-state over diff-size`).
- Best practice is its own step (4), before the ladder, not a rung. It is cited evidence of which option is best, and it decides only when a fetched official page covers the case.
- Security and correctness are floors (step 1), not rungs. A change to what the task delivers, and a departure from a decision the human made, also go to the human there.
- An owner's grill answer stays settled on a re-run unless today's evidence contradicts it; then it is asked again, never overridden by an agent.
- The plan writer records the decision row for this change at plan time and lists its key on the plan's `**Ledger rows:**` line; no runbook task writes a ledger row (`bkit-plan-generate.md:54`).
- Rule names `Decision order` and `Decide or ask`. The test targets above are the closest existing suites; the plan confirms them.

### Out of Scope

- Settling design and plan open questions at close, the `design.questions` and `plan.questions` settle points, and the `bkit decisions record --evidence` check: #1137 — Orchestrators settle open questions by Decision order before close.
- Flipping the non-grill `ask` defaults: #1136 — Run all orchestrators on top tier and default non-grill ask to false.
- The manager's prompt lines ("Decided rows stay decided", "a recommendation you would defend") and its preference record, which reuses the `decided` shape: #260 — Feature: Coordinate milestone workstreams with /bkit-manage.
- The manager's own answer value, `bkit decisions apply --by=manager`, counted as taken without the owner: #1073 — `/bkit-manage` with PR landing.
- Checking delivered code against `ACTIVE` decisions at ship.

Each of these adopts `Decision order` once this lands.

### References

- #1011 — Feature: Add Project Goals to the rules and agent prompts (this is its follow-up)
- `.agents/rules.md` § Universal Rules › Basic Principles, § Orchestrator Rules › Agent Management, § Project Goals
- `.bkit/instructions.md` § Rules, `rules-leaf` clause
- `.bkit/core/.bkit/workflows.md` § Decision Pause, § Ask points
- `.bkit/core/.bkit/jsonl.md` § Ledgers & Writers; `.bkit/core/engine/ledgers/telemetry.ts` `KIND_WRITERS`
- `.bkit/core/engine/commands/workflow/decisions.ts`, `summary.ts`

## Issue comment — posted 2026-12-06T22:26:14.000Z

**2026-12-07: `Decision order` updated after owner review**

- **New step 4, established practice:** where the framework, the runtime or their official docs recommend something for the case at hand, agents follow it and cite the page. This is what `Research / investigate first` already asks agents to look up. It is a step of its own, before the quality ladder (usability, maintainability, speed, cost), because it is evidence with a source and not a quality to weigh. It decides only when a fetched official page covers the case, and it never wins against a `Project Goals` goal.
- **Step 1 widened:** besides a major change, a change to what the task delivers now goes to the human too (`Scope discipline`).
- **Seven steps now:** floors, earlier decisions as strong pointers, facts, established practice, the ladder, `Project Goals` for trade-offs and ties, and otherwise left open with a recommendation.
- **New edge cases:** established practice that works against a goal, and a case with no official page.

#1137 (Orchestrators settle open questions by Decision order before close: https://github.com/cbartens/bkit/issues/1137) was rewritten to build on this order.

## Issue comment — posted 2026-12-06T23:14:33.000Z

**2026-12-07: rescoped to cover every point that makes or reads a decision**

The owner asked that this issue cover the whole path from design to ship, plus how `docs/decisions.jsonl` is written and read, so that nothing conflicts when it lands. I mapped every decision point in the design, plan, build, debug, ship and auto workflows and their prompts, the planned manager (#260) and the ledger. The body now has a `Decision points map` with 25 rows: where each decision is made, what it does today, and which task changes it.

**Clashes the map found, and how the new scope handles them:**

- **Build already decides or asks, but has no ranking rule.** The Decision Pause asks when `ask` is true, and otherwise `bkit decisions apply --by=headless` takes each recommendation. Nothing says how that recommendation is picked. Now every `Recommended:` line names its `Decision order` step, and `bkit decisions check` refuses a new pause file without one (Tasks 4, 6).
- **Some workflows take a different option when nobody is asked than the one they recommend when somebody is.** With `ask: false`, debug records "B) Try again" (`bkit-debug.md:158`), while the asked question recommends "A) Stop" (`:173-175`). A used-up limit goes to the Failure Path, while its question recommends `Stop`. Build's tests loop has no route for a headless `Stop`. Now `ask: false` takes the recommended option everywhere, matching `.bkit/core/.bkit/workflows.md:1049` (Tasks 6, 7).
- **"Record it as decided without the human" named no record.** The new `Decide or ask` text says it is a `decision-answer` row, never a `docs/decisions.jsonl` row. An accept taken this way stays assumed until the owner confirms it, as build and ship already do.
- **Choices reserved to the owner.** Ship's Confirm Assumed Items and test exceptions stay owner-only. `Decide or ask` now says it never takes such a choice.
- **The ledger cannot tell who decided.** Plan and debug subagents write `ACTIVE` rows for their own recommendations, and owner approval shows up only in prose. Now rows get an optional `decided` block whose `by` value the engine fills in, agent rows are listed in the run summary for the owner, and the ledger corrector leaves owner rows to the owner (Tasks 5, 11).
- **Earlier decisions were not read where step 2 needs them.** Design never read the ledger, and plan-review-1 had no copy of it. Now the orchestrators write `related-decisions.md` for those agents (Task 8).
- **Competing tie-breaks.** "Picking the stronger side" and "on merit" are replaced by `Decision order`, and the `rules-leaf` clause now points the goals at the order (Tasks 1, 9, 10).
- **Task 4's ledger row had no allowed writer.** Now the plan writer records it at plan time.

**Rule text changes:**
- Step 1 now also sends a departure from a decision the owner made to the owner.
- Step 2 now includes earlier answers.
- Step 5's "cost" now means running cost, never the cost of making the change.

**Tracker changes:**
- 12 tasks in 3 groups.
- The label moves from `next:build` to `next:plan`, because the change alters what workflow steps pass to each other.
- Size moves from M to L.

**Owner call still open** (it is listed under Defaults): should `ask: false` take the recommended `Stop` at loops and used-up limits, or keep today's behaviour (debug keeps trying to the limit, and a used-up limit takes the Failure Path)?

## Issue comment — posted 2026-12-06T23:19:53.000Z

**2026-12-07: owner answers recorded**

- **`ask: false` takes `Stop`:** with `ask: false`, every loop and used-up limit now takes the option its question recommends. When that is `Stop`, the run stops with a handover and stays resumable. It no longer tries again to the limit (debug) or takes the Failure Path (used-up limits). This moved from "Defaults chosen by the agent" to "Decided by the owner" in the body. Tasks 6 and 7 already build it.
- **Milestone:** this issue moved from v6.3 to v6.4 and is first in v6.4's order of work, ahead of #1136 and #1137, which it blocks. It is also at the top of the board. The reasons are on [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094).

## Issue comment — posted 2026-12-06T23:35:15.000Z

**2026-12-07 · Lined up with the #260 manager design**

[#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260) now uses `Decision order` in its body ([comment](https://github.com/cbartens/bkit/issues/260#issuecomment-7467135307)). Its learning loop reads this issue's `decided` field: your answers and corrections are owner rows, and calls nobody corrected are agent rows that get shown to you again.

Two lines in this body changed to match:
- **Decision points map, row 24 (manager):** the #260 body has adopted the order. What's left is the prompt's "Decided rows stay decided" line, which changes on #260 once this lands.
- **Out of Scope:** the manager's prompt lines and its preference record stay with #260. Its own answer value, `--by=manager`, which counts as "taken without you", belongs to [#1073 — `/bkit-manage` with PR landing](https://github.com/cbartens/bkit/issues/1073) WS-5.

Nothing else in this issue changes. Task 5 already covers the manager. Its answers to you are written by an orchestrator, so the engine marks them as yours. Its own picks stay in run rows, not the ledger.

## Issue comment — posted 2026-12-09T00:32:26.000Z

9 December owner decision. The owner approved the size-L planning run for the shared decision order, including the workflow handoffs and the records of who decided. This is the first-ranked planning item.
