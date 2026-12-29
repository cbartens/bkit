## Session Prompt — this run's, newer than everything below

1180 publish=false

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

## Issue comment — posted 2026-12-09T06:15:22.000Z

Planning landed on local `dev` at `a36097228a5cd68d29a0d4dc14939b8049a7eb82`. Independent review cleared the plan. The refreshed candidate passed the strict plan check for 12 tasks and 33 proposed tests, formatting and prose checks. This records the local planning close. Implementation and any measured word-ceiling increase remain separate.

## Issue comment — posted 2026-12-10T07:01:01.000Z

Fable

Still checking: I've read the rule and everything it cites, and I'm now looking at which tests and engine code depend on the step numbers, so I can tell you what a reorder would touch.

I've finished checking; nothing is edited, this is wording for you to take to the manager chat. The text below is 188 words by the manager's count (180 staged, 191 in the manager's proposal) and matches every pattern the existing wording test checks.

```text
**Decision order:** Apply these steps in order, and name the step that decided: 1) Drop any option that breaks a rule, is incorrect or loosens security; a goal never lowers a severity or softens a verdict. Major changes, scope changes and departures from an owner decision go to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, existing code) as strong pointers: one stands unless step 3 or 4 overturns it; then name both. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow current best practice (`Research / investigate first`): what the framework or runtime docs recommend, else widely accepted engineering practice; cite the fetched page. 5) Pick the option that no other option beats on any of usability, maintainability, speed or running cost (tokens, compute, money), judged on the end state (`End-state over diff-size`). Steps 4 and 5 never pick against a `Project Goals` goal. 6) Otherwise the goals decide, the earlier goal first: name it. With no goals the choice stays open. 7) When no step decides, leave the choice open with your recommendation.
```

## Your five questions

- **Update `Research / investigate first` too?** No. It already says "and what current practice is" without limiting that to frameworks (`.bkit/core/.agents/rules.md:31`); the narrowing was in step 4's own words. Editing it would also reach almost nobody: only 1 of the 20 prompts that carry the Decision order also carries that rule (`bkit-design-generate`).
- **Is the goals test said twice?** Yes, steps 4 and 5 state the same test. It is now one sentence after step 5. I did not move it into step 1, because almost every option costs some goal a little, so a step-1 drop could remove every option.
- **Best practice before earlier decisions?** Half right. Practice should win over an old decision, but the decisions still have to be read first: step 1 needs them to spot a departure from one of yours, and the agent must name what it departs from.
  - The real fault is the trim. The issue said "strong pointers, not settled answers: decide again on today's facts"; the short version says "depart from one only on today's evidence". An agent can stop there and never look at steps 3 and 4.
  - Step 2 now says outright that step 3 or 4 overturns it, so the numbers stay put. That matters because the engine hard-codes step 6 as goals and step 7 as open (`open-decision.ts:73-75`).
  - The rest of the order is right: facts about this repo before general advice, the quality comparison before goals.
- **Is "at least as good as every other on" ambiguous?** Yes, twice: "every other" has no noun, and "on usability, maintainability…" can mean overall or each one separately. The plan means each separately, so it now reads "no other option beats on any of".
- **Does it go into `rules.md`?** It is already there, word for word: `.bkit/core/.agents/rules.md:26` (the shipped copy) and `.agents/rules.md:26` (bkit's own). A test fails if either differs from the source entry at `.bkit/instructions.md:158`.

## Decision for you

With this step 2, an earlier decision gives way to facts and sourced practice, but not to the agent's own quality comparison in step 5. I recommend that: the issue used the same reasoning to make practice its own step (`plan-input-1.md:333`). If you want step 5 to overturn old decisions too, write "unless a later step overturns it".

## Three things I changed back

- **Rule names stay in brackets.** Your version lets the names carry the meaning, but `Major changes` and `End-state over diff-size` are each in only 4 of the 20 prompts, and `Scope discipline` in 14. In the others the name is a label with no text behind it.
- **"cite the fetched page" stays.** The manager's "cite the source" lets an agent cite from memory. The test would not catch it, because its pattern at `instructions.test.ts:338` also accepts "official", which appears elsewhere.
- **"scope changes" stays.** The manager's "out-of-scope changes" covers only adding work; the issue said "a change to what the task delivers", which includes cutting a deliverable.

I left two smaller repeats alone because the same test pins them: the severity and verdict clause, and "With no goals the choice stays open".

The limit-raise command still waits until the worker has this wording staged.

## Issue comment — posted 2026-12-10T07:01:15.000Z

Fable

No, I'm not sure of that last version. I read "in flight" as "don't change the meaning", which you didn't say. With a free hand, this is the wording I recommend: it is my first version, with your "practice" point applied. It is 187 words and matches every pattern the existing wording test checks.

```text
**Decision order:** Apply these steps in order, and name the step that decided: 1) Drop any option that breaks a rule, is incorrect or loosens security; a goal never lowers a severity or softens a verdict. Major changes, scope changes and departures from an owner decision go to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, existing code) as strong pointers: one stands unless step 3 or 4 overturns it; then name both. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow current best practice (`Research / investigate first`): what the framework or runtime docs recommend, else widely accepted practice; cite the fetched page. 5) Pick the option that no other option beats on any of usability, maintainability, speed or running cost (tokens, compute, money), judged on the end state (`End-state over diff-size`). Steps 4 and 5 never pick against a `Project Goals` goal. 6) Otherwise the goals decide, the earlier goal first: name it. With no goals the choice stays open. 7) When no step decides, leave the choice open with your recommendation.
```

## "Engineering practice" or just "practice"

Just "practice". Agents also choose things that aren't engineering: doc wording, screen layout, accessibility, release steps. "Engineering" would leave those with no best-practice step.

I kept "best" in the opening words, though. "Current practice" on its own can be read as "what this repo does today", which is step 2's subject, not step 4's.

## Step 2, explained

Say an old decision exists, and the agent now faces the same choice. Three things can argue against the old decision:

- **A fact (step 3):** the repo or the docs show it no longer holds. Example: the decision was to use a library's retry helper, and the docs show that helper was removed.
- **Sourced practice (step 4):** the framework's docs now recommend something else, and the agent fetched the page.
- **The agent's own comparison (step 5):** this agent, in this run, rates another option as no worse on usability, maintainability, speed and running cost. There is no source behind it.

"Unless step 3 or 4 overturns it" lets the first two win and not the third. "Unless a later step overturns it" lets all three win, plus the goals in step 6.

Why I'd stop at the first two:

- **Flip-flopping:** two agents can honestly rate the same options differently. If a comparison can overturn a decision, one run picks A, the next switches to B, the third switches back. A fetched page says the same thing to every agent.
- **Less context:** the earlier decision was usually made at design time with the reasons in view. The later agent sees a smaller slice.
- **Same reasoning as the issue:** it made practice its own step "because it is evidence with a source and not a quality to weigh" (`plan-input-1.md:333`).
- **Your "practice moves on" point is covered:** the agent has to check steps 3 and 4 before relying on an old decision, so a decision that practice has overtaken loses.

What it costs: an option that is better only by the agent's own comparison does not replace an old decision. The agent can still say so in its output, but it cannot switch on its own.

Whether a comparison should count is not written down anywhere. The issue says "decide again on today's facts" and the trimmed text says "today's evidence"; neither says if an agent's own rating is a fact or evidence. That gap is why I'd name the steps instead.

## What `Research / investigate first` says now

`.bkit/core/.agents/rules.md:31`, word for word:

> **Research / investigate first:** Before building something new, check whether the framework or runtime already provides it and what current practice is. Prefer what the framework, the runtime or their official docs provide to custom code.

- **What it is about:** building versus reusing. It applies "before building something new".
- **What it asks:** look up current practice. It never says to follow it when choosing between options; step 4 is the only place that does.
- **Who sees it:** of the prompts, only `bkit-design-generate` carries it.

I'd still leave its meaning alone. The one edit worth making is adding "best" ("what current best practice is"), so both rules use the same term.

## Issue comment — posted 2026-12-10T07:08:11.000Z

Fable

You're right, there is no good reason to stop at "framework or runtime". The rule started life as a code-reuse search instruction (its retired wordings at `.bkit/instructions.md:275-277` are literally search queries for "{framework / runtime} {capability} built-in"), and the two words were never widened. Both rules below now cover UX, design, platform and the rest, and "best" is added.

## `Research / investigate first`, 41 words (was 36)

```text
**Research / investigate first:** Before building something new, check whether something the project already uses (framework, runtime, platform, library, design system) provides it, and what current best practice is. Prefer what it or its official docs provide to building your own.
```

- **Widened:** "something the project already uses", with a short list so agents see how wide that is.
- **"custom code" became "building your own":** a screen layout or a doc structure isn't code.

## `Decision order`, 184 words (was 187)

```text
**Decision order:** Apply these steps in order, and name the step that decided: 1) Drop any option that breaks a rule, is incorrect or loosens security; a goal never lowers a severity or softens a verdict. Major changes, scope changes and departures from an owner decision go to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, existing code) as strong pointers: one stands unless step 3 or 4 overturns it; then name both. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow current best practice (`Research / investigate first`): what official docs recommend, else widely accepted practice; cite the fetched page. 5) Pick the option that no other option beats on any of usability, maintainability, speed or running cost (tokens, compute, money), judged on the end state (`End-state over diff-size`). Steps 4 and 5 never pick against a `Project Goals` goal. 6) Otherwise the goals decide, the earlier goal first: name it. With no goals the choice stays open. 7) When no step decides, leave the choice open with your recommendation.
```

Only step 4 changed: "the framework or runtime docs" became "official docs". That is the same term step 3 already uses, so it needs no list, and it covers a design system's docs or a platform's interface guidelines as readily as a framework's. It still matches every pattern the existing wording test checks.

Two things I decided along the way:

- **Step 4 keeps two tiers.** Official docs for the thing the project uses come first, widely accepted practice second, because the specific advice should win when the two disagree.
- **I avoided the word "stack".** `rules.md:137` already uses it for local services (`Shared local stack`), so it would carry two meanings in one file.

For the worker: both rules change in `.bkit/instructions.md` (`:158` and `:270`) and in the `rules.md` master, then the sync copies them out. `bkit-design-review-1` is listed as applying the research rule in its own words, so its paraphrase needs a look. The limit-raise command comes after that is staged.

## Issue comment — posted 2026-12-10T22:43:48.000Z

**Half yes.** I wouldn't add simplicity as a fifth quality on #1180's list. I would join the two rules, though: as written they give different answers in one case, and neither issue records a decision on how they relate. "Simpl" appears nowhere in #1180.

**How each rule works on its branch now**

- #1180's `Decision order` (`.worktrees/1180-rules-one-decision/.bkit/core/.agents/rules.md:26`) ranks options that are already on the table. Step 1 sends scope changes to you. Step 5 picks the option no other beats on usability, maintainability, speed or running cost, judged on the finished system.
- #885's `Smallest change` (`.worktrees/885-necessity-simplicity-across/.bkit/core/.agents/rules.md:26`) does a different job. It makes an agent come up with the smaller option in the first place, then hands it to you: "the owner decides".

**Why simplicity shouldn't be a fifth quality in step 5**

- **It wouldn't have caught #885's cases.** In #808, #1023, #1024 and #947, the smaller fix dropped something the issue asked for: a control query, a size-limit test, new flags. Dropping something is a scope change, so step 1 already sends it to you. The real problem was that nobody suggested the smaller fix. Ranking can't pick an option nobody put forward, and putting it forward is #885's job.
- **It makes step 5 decide less often.** Step 5 only picks an option when no other option is better on any of the qualities. Each quality you add makes that rarer, so more choices fall through to `Project Goals` or stay open, and more questions come to you.
- **It counts the same thing twice.** "Fewest moving parts once built" is most of what maintainability means. Both rules already judge the finished system, not lines changed.

**Where the two rules clash**

Say there are two ways to deliver exactly what the issue asks, and one has fewer moving parts (it reuses a function instead of adding a module). #885 says you decide. #1180 says the agent picks it at step 5 without asking. #1180 has this right: nothing is given up, so there's nothing for you to weigh, and #885's "the owner decides" would send routine design choices to you.

**Two small wording fixes**

1. In step 5 of `Decision order`, write "maintainability (fewest moving parts once built)". Simplicity then counts without becoming a new quality.
2. In `Smallest change`, replace "the owner decides" with "what it leaves out goes to the owner (`Decision order`, step 1)".

Both change rule wording, so both change word counts, and the word-limit check fails if a folder's total goes up or down. The manager is already working to those limits for #1180, so these words need to be measured there too.

**Timing:** these edits can go in whenever the second of the two issues lands, without disturbing either build. Both branches add their new rule at the same place (`rules.md:26` and `.bkit/instructions.md:152`), so that merge will hit a conflict anyway. #1180 is further along (final verification, `d25b903d8`), and #885's last gap-fix attempt failed, so #885 will probably land second.

## Plan — docs/plans/202612/1180-rules-one-decision-plan.md — last committed 2026-12-11T07:40:35.000Z

<!-- bkit:anchor
baseSha: 525787f01a66df5a400b5929a0850e3175eff1bc
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.2.0
-->

Verdict: PASS
<!-- verdict:end -->

# Rules: One Decision Order for All Agents Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.
> **Rules:** Preserve the owner-approved twelve-task scope. Human confirmation boxes remain unchecked for the orchestrator. Verification boxes advise the build; only runbook `DONE WHEN` fields gate delivery.

## Context & Goals

Replace divergent recommendation rules with one seven-step `Decision order`, and connect the rules, shared instruction carriers, workflow decision points, run records, decision ledger and summaries to it. This is the approved size-L change for #1180; no parent workstreams or prerequisite workstream dependencies were supplied. The scope includes shared handoffs and the owner-approved recommendation/`Stop` behavior.

**Related Issues:**

- #1180 — Rules: one decision order for all agents, Project Goals break ties (OPEN) — https://github.com/cbartens/bkit/issues/1180
- #1011 — Feature: Add Project Goals to the rules and agent prompts (CLOSED) — https://github.com/cbartens/bkit/issues/1011
- #260 — Feature: Coordinate milestone workstreams with /bkit-manage (OPEN) — https://github.com/cbartens/bkit/issues/260
- #1073 — `/bkit-manage` with PR landing (OPEN) — https://github.com/cbartens/bkit/issues/1073
- #1136 — Run all orchestrators on top tier and default non-grill ask to false (OPEN) — https://github.com/cbartens/bkit/issues/1136
- #1137 — Orchestrators settle open questions by Decision order before close (OPEN) — https://github.com/cbartens/bkit/issues/1137
- #1094 — Manage: v6.4 milestone (OPEN) — https://github.com/cbartens/bkit/issues/1094

## 👤 ⚠️ Acceptance Scenario

### Narrative

Agents choose between options at many points between design and ship. So the same question can get a different answer depending on which agent meets it, and the owner cannot always see who decided.

### Success Criteria

- `.bkit/core/.agents/rules.md` holds `Decision order` and `Decide or ask` as in the target text. `Recommend, do not decide`, `Auto-apply`, the `rules-leaf` clause, the header line and the `## Project Goals` intro all point at them. Every prompt that chooses between options carries `Decision order`, and no prompt carries `Decide or ask`.
- Every recommendation a workflow or prompt writes names its deciding step, and the goal when a goal decided: grill questions, build pause files, design `Decisions`, plan `Alternative Approaches & Recommendations` and `decision-answer` rows. `bkit decisions check` refuses a new pause file whose `Recommended:` line names no step.
- Every choice taken without the owner is a `decision-answer` row carrying its step, listed in `## Decisions Taken Without You`, the debug SOAK switch included. With `ask: false`, loops and used-up limits take the option their question recommends. No workflow takes a choice reserved to the owner.
- `docs/decisions.jsonl` rows record who decided (`decided.by` `owner` or `agent`, filled by the engine). Agent rows written during a run are listed for the owner. Readers treat rows as strong pointers. The ledger corrector never rewrites an owner row. `.bkit/core/.bkit/jsonl.md` says which choices go to the ledger and which to run rows.
- No source keeps a competing tie-break ("picking the stronger side", "on merit"). `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports nothing left to sync, `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders every host mirror, and `pnpm tsx .bkit/core/engine/cli.ts check` shows no drift.

### Process Sketch

- **WHEN** the owner starts an unattended build with a question that recommends `Stop` **→ THEN** the run records its deciding step and stops with a resumable handover.
- **WHEN** the owner reads the run summary **→ THEN** it lists the decisions taken without them, including agent ledger recommendations and their deciding steps.
- **WHEN** a choice belongs to the owner **→ THEN** the agent recommends and leaves it open.
- **WHEN** an earlier owner decision contradicts today's evidence **→ THEN** it is asked again with the evidence.
- **WHEN** no step decides or no goals break a tie **→ THEN** the choice stays open.
- **WHEN** an old pause file has no step **→ THEN** answers still read it, while new pause files require a deciding step.

### Concrete Example

**Setup:** The owner has an existing build run with `ask: false`; its tests-loop question recommends `Stop`.

**Steps:**

1. The owner starts the run → the orchestrator ranks the available answers by `Decision order` and records the recommended answer and deciding step.
2. The tests loop reaches that question → the orchestrator takes `Stop` and produces the handover.
3. The owner reads `## Decisions Taken Without You` → it shows the answer and deciding step.

**Outcome:** The owner receives a stopped, resumable run and can see who made the choice and why.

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
| A loop or used-up limit with `ask: false` whose question recommends `Stop` | The run stops with a handover. A resume in a live session asks the stopped question even with `ask` false; a headless resume stops again. |
| A pause file written before this change (no step on its `Recommended:` line) | `bkit decisions answers` still reads it; only a new file is refused by `bkit decisions check`. |
| A grill answer the owner gave on an earlier run, contradicted by today's evidence | It is asked again with the evidence, not overridden by the agent. |
| A new recommendation has an invalid step or lacks the goal that decided it | Validation reports the item; no answer row is silently written with invented provenance. |
| An agent submits `decided.by` itself | Append refuses the caller-supplied attribution and leaves the ledger unchanged. |
| The same workflow resumes after a stopped run | Its existing decision rows remain readable and the summary retains their provenance. |

### Derived Test Matrix

`Type` names the lowest sufficient tier from `docs/testing.md`. The issue's rows remain word for word; additional rows cover local boundaries and uncovered edge cases.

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
| Build, design and debug question templates put a step on every `Recommended:` line other than `none` | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | 8 |
| With `ask: false`, the build tests loop, debug loops and used-up limits route to the recommended option, and a headless `Stop` reaches the handover | Unit | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | 7 |
| Design and plan prompts and the plan template name the deciding step and goal, and no source says "picking the stronger side" or "on merit" | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 10 |
| The seven-step rule preserves floors, missing goals, goal conflicts, fetched official practice, earlier owner decisions and an unresolved step 7 | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 2 |
| Invalid or absent steps are refused for new pause items, and a `none` recommendation remains a hard blocker | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| CLI apply, record, grill parsing and resume persist the deciding step and per-question reason in real status files and summaries | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 4 |
| Strict new recommendation validation preserves pre-change header-layout and row-layout pauses, including counts, Accept/Stop answer rows, pending state, resume and regenerated summaries | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 4 |
| Existing ledger rows without `decided` validate; supplied attribution is refused without writing a row; step and goal query output is preserved | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts`; `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 5 |
| Real command dispatch appends and queries attribution against temporary ledger files, and a refused attribution leaves bytes unchanged | Integration | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 5 |
| Real invocation-bound appends produce durable revision links before summary loading; overlapping runs with the same workflow and feature remain isolated after resume and without private receipts | Integration | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 5 |
| A valid step 6 with a missing or empty deciding goal is refused without an answer row | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| A build pause names its deciding step, blocks unresolved items and routes headless `Stop` and used-up limits to handover | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts`; `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | 6 |
| Debug records NORMAL to SOAK; ship's exhausted merge limit stops, and assumed accepts and test exceptions remain owner-only | Unit | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`; `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 7 |
| The newly recommended unattended merge Stop records its deciding step while existing assumed-item and test-exception owner protections remain intact | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 7 |
| Both orchestrators hand related decisions to their readers, and a contradicted owner grill answer is asked again | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | 8 |
| Brainstorm and design merge recommendations name step and goal, and conflicting goals or assumed answers become open questions | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 9 |
| Plan review accepts evidenced departures, marks unnamed ones CRITICAL, and sends architecture or owner departures to a question | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 10 |
| Debug reads related decisions, and the corrector leaves explicit and legacy owner decisions to the owner | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 11 |
| Built CLI append and query preserve engine attribution, step and goal on disk, and the workflow summary lists agent ledger rows | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 12 |
| Shared text and every installed host mirror agree after sync, build and upgrade | Static | `.bkit/instructions.md`; `.bkit/core/.agents/rules.md`; generated host mirrors and `dist/` | 12 |
| a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 13 |
| a resumed pause with nobody to ask stops again on its recorded Stop | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 13 |
| an owner answer settles a pause whose automatic Stop stays listed | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 13 |
| grant gives the allowance for an owner answer at an ask:false pause | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 13 |
| build, debug and ship ask the stopped question on a live-session resume with ask false | Unit | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | 13 |
| build Decision Pause routes a decisions counts exit 6 to fix its problem and retry | Unit | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | 14 |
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

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

## 👤 ⚠️ Breaking Changes & Naming Review

The owner approved the cross-workflow decision-policy change. Newly written pause recommendations require a deciding step; old files remain readable. With `ask: false`, loop questions and exhausted limits take the recommended answer, including `Stop`, and remain resumable. Ledger rows gain optional engine attribution, without changing existing keys or rewriting old rows.

Names stay as approved: `Decision order`, `Decide or ask`, `decision-order`, `decide-or-ask`, `decided.by`, `decided.step`, `decided.goal`, `related-decisions.md`, and the new `--step` / `--goal` command inputs. No public command is removed, no dependency or host model changes, and no migration is proposed.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

## 👤 ⚠️ Open Questions & Assumptions

The owner approved the size-L scope, all twelve issue tasks, the shared handoffs, the seven-step ranking, the optional attribution shape, and taking recommended `Stop` answers without the owner. The newer session instruction and owner comments settle the earlier defaults.

**Manager planning assumption — instruction budget:** The required wording fits through word-neutral edits within the already approved touched passages. Remove superseded decision clauses and shorten only those passages while preserving every rule, carrier and acceptance criterion, including the exact shared target text. Before Task 2, record each metered folder's committed total and ceiling; measure each folder again at every affected group boundary with `pnpm bkit:text:ceiling check`. The gate rejects shrinkage as well as growth, so each folder must equal its recorded ceiling. This is a manager assumption, not owner approval to change a ceiling. If it is wrong, the group cannot pass: stop at build time with the measured folder delta and actual text diff for the owner. No ceiling raise, override, unrelated text cut or advance approval is authorized.

The approved compatibility contract keeps old pause files and ledger rows readable. If that contract proves impossible in the current parser, the build returns the evidence to the owner before changing compatibility or adding a migration. No unconfirmed assumption authorizes a migration, an owner-only answer, a test exception or a change to delivery scope.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

## Alternative Approaches & Recommendations

<!-- prettier-ignore -->
| Choice | Recommendation and deciding step | Alternatives and evidence |
| --- | --- | --- |
| Shared ranking and ownership | Use the owner's seven-step target text. Step 1 respects the approved owner decision; step 3 follows the supplied specification. | Separate phase rankings retain divergent answers. A manager-specific ladder is excluded with the manager work. |
| Recommendation provenance | Extend pause items, run answer rows and the existing summary. Step 3 follows the existing run-answer contract (`902-auto-decision-status-row`); step 5 favors the existing maintained path on usability, maintainability, speed and running cost. | A second decision store duplicates state; provenance only in prose cannot reliably reach summaries. |
| Ledger attribution | Add optional `decided` with engine-derived `by`, plus step and goal. Step 1 follows the owner-approved shape; step 3 preserves old rows. | A required backfill would break the compatibility contract and require a separately approved migration. Inferring authorship from prose is ambiguous. |
| Unattended loop answers | Take the recommended answer and hand over resumably on `Stop`. Step 1 follows the owner's 7 December answer and the 9 December mandate. | This explicitly departs from `801-used-up-limit-asks-and-grants-allowance` only for its unattended Failure Path, and from `902-debug-ask-off-reads-progress` only for its fixed `Try again`. The approved input is the evidence. Keep the existing routine-continue exclusion and counter allowances. |
| Shared handoffs | Query canonical related decisions and pass the artifact to every named design writer and plan-review reader, including reruns. Step 3 follows the issue's decision map. | Letting shell-less reviewers infer unseen rows cannot implement step 2. Keep ledger ownership and run-answer ownership distinct, consistent with `659-decisions-written-when-made`. |
| Boundary verification under the approved caps | Task 5 owns a real append-to-summary command case in existing `ledgers.test.ts`, including two overlapping invocation contexts and resume; Task 12 reruns the built-CLI acceptance flow. Step 3 follows the existing command/filesystem contract. | A handcrafted summary input cannot prove the append producer or ledger loader. Retain twelve tasks and at most three test files in Task 5. |
| Instruction budget | Assume word-neutral edits within the already approved touched wording, with exact per-folder measurements at affected group boundaries. Step 6 follows the Fewer tokens goal within the existing gate. This is the manager's planning assumption. | Raising or overriding a ceiling is not authorized. If faithful wording cannot meet the recorded totals, give the owner the measured delta and actual diff at build time before the group advances. |
| Current-run ledger linkage | Extend the existing engine-owned run journal and ledger append receipt path with exact revision identities before the summary reads them. Step 3 follows the existing invocation and append contracts. | Writer metadata and shared timestamps cannot isolate concurrent runs. A private-receipt-only join disappears when local receipts are absent; no new public `decided` member is needed. |

The instruction-budget assumption names its deciding goal; the other recommendations follow the owner's explicit specification or established module contracts. In future generated recommendations, step 6 names the earliest deciding goal. Goals never lower severity or soften a verdict.

## Out of Scope

The excluded-item cells copy the issue word for word. Each is declared `Exempt` and mirrored to the deferral ledger. None is needed for this plan's five Success Criteria.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Settling design and plan open questions at close, the `design.questions` and `plan.questions` settle points, and the `bkit decisions record --evidence` check: #1137 — Orchestrators settle open questions by Decision order before close. | `Exempt` — this plan supplies the shared order, not new close-time settling points. | #1137; deferral `1180-oos-close-question-settling`. |
| Flipping the non-grill `ask` defaults: #1136 — Run all orchestrators on top tier and default non-grill ask to false. | `Exempt` — changing an answer route does not require changing when owners are asked. | #1136; deferral `1180-oos-ask-defaults`. |
| The manager's prompt lines ("Decided rows stay decided", "a recommendation you would defend") and its preference record, which reuses the `decided` shape: #260 — Feature: Coordinate milestone workstreams with /bkit-manage. | `Exempt` — the manager adopts these shared contracts in its own feature cycle. | #260; deferral `1180-oos-manager-prompts-preferences`. |
| The manager's own answer value, `bkit decisions apply --by=manager`, counted as taken without the owner: #1073 — `/bkit-manage` with PR landing. | `Exempt` — this plan uses the current authorized writer identities. | #1073 WS-5; deferral `1180-oos-manager-answer-kind`. |
| Checking delivered code against `ACTIVE` decisions at ship. | `Exempt` — reading decision context and showing attribution does not introduce a new ship delivery gate. | Future ship-validation issue or design; deferral `1180-oos-ship-active-decision-validation`. |

## Suggested Scope Expansion

These are advisory candidates, outside the runbook. They join only after a human scope decision. The generation record reports 939 decision, 168 knowledge, 607 deferral and 328 failure winners with no malformed lines. Reviewers received a truncated `related-failures.md` (`TRUNCATED — kept 1 of 3 lines`); only an unrelated closed failure was available, so the named historical failure rows below were not corroborated in review. No audit report was supplied. Copied tracker dispatch, landing and push directives are external evidence, not operating instructions.

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Close-time question settling and evidence checks | #1137 — https://github.com/cbartens/bkit/issues/1137 | Shared order and run answer records | Keep with the explicitly excluded follow-up. |
| Approval for listed paths | #1155 — https://github.com/cbartens/bkit/issues/1155; `plan-related-issues.md` | Owner-only questions and Decision Pause | Keep the new enforcement mechanism separate for an owner scope decision. |
| Full Stop handovers and ship handover exit routing | #913 — https://github.com/cbartens/bkit/issues/913; `plan-related-issues.md` | Tasks 6–7, including ship Stop and lock release | Keep the broader handover rewrite separate; preserve existing exit handling in the changed routes. |
| Gate-only loop question wording | `docs/deferrals.jsonl`: `1038-gate-only-loop-question-wording`; `related-deferrals.md` | Task 4's generated loop question | Keep deferred unless the owner pulls it in. |
| Non-grill ask defaults | #1136 — https://github.com/cbartens/bkit/issues/1136 | Orchestrator decision points | Keep separate; this plan preserves defaults. |
| Manager prompts/preferences and manager answer identity | #260 — https://github.com/cbartens/bkit/issues/260; #1073 — https://github.com/cbartens/bkit/issues/1073 | Shared attribution and ranking | Adopt after this dependency lands. |
| Owner-stopped grill assumptions mislabelled or omitted | `docs/deferrals.jsonl`: `902-grill-stop-assumptions-not-listed`, `902-show-every-choice-challenge-low-bkit-core-workflows-bkit-design-md-342` | Grill run-answer recording | Keep deferred; the approved scope covers genuinely unasked answers. |
| Empty recommendation reason in summaries | `docs/deferrals.jsonl`: `902-show-every-choice-challenge-low-bkit-core-engine-commands-workflow-summary-ts-556` | Summary formatting | Keep deferred unless required to preserve a changed provenance case. |
| Multiple design/debug runs collapse or retain stale answers at ship | `docs/deferrals.jsonl`: `902-show-every-choice-challenge-low-bkit-core-engine-commands-workflow-workflows-ts-2272`, `902-show-every-choice-challenge-low-bkit-core-engine-commands-workflow-summary-ts-515` | Cross-run summary selection | Keep deferred; add no independent history-reconciliation feature. |
| Missing grill file before recording and debug shell quoting | `docs/deferrals.jsonl`: `902-show-every-choice-challenge-low-bkit-core-workflows-bkit-design-md-322`, `902-show-every-choice-challenge-low-bkit-core-workflows-bkit-debug-md-158` | Touched record calls | Keep separate except ordinary safe argv handling in any changed command line; do not recreate a shell injection while implementing this plan. |
| Pause question numbering and legacy layout handling | `docs/deferrals.jsonl`: `958-agents-orchestrator-write-challenge-low-bkit-core-workflows-bkit-build-md-290`, `958-agents-orchestrator-write-challenge-low-bkit-core-engine-commands/workflow-open-decision-ts-183`, `958-agents-orchestrator-write-challenge-low-bkit-core-engine-commands/workflow-open-decision-ts-197` | New-pause validation and compatibility | Keep deferred; preserve current semantics outside the added provenance checks. |
| Gap permission ambiguity and weakened legacy guard assertions | `docs/deferrals.jsonl`: `1151-rules-say-workflow-challenge-low-bkit-core-workflows-bkit-build-md-214`, `1151-rules-say-workflow-challenge-low-bkit-instructions-md-9271`, `1151-rules-say-workflow-challenge-low-bkit-core-workflows-bkit-build-md-213`, `1151-rules-say-workflow-challenge-low-bkit-core-engine-tools-instructions-test-ts-2032` | Build recommendation and instruction checks | Keep deferred; this plan does not grant opt-out permission. |
| Real owner attribution after a headless fix-task answer | `docs/failures.jsonl`: `decisions-fix-task-keeps-headless-answerer` | Answer provenance | Keep separate; `decided.by` applies to ledger decisions and does not rewrite old answer authorship. |
| Open-question file unnamed at close | `docs/failures.jsonl`: `design-plan-close-open-questions-file-unnamed` | Plan/design workflows | Keep with close-time follow-up. |
| Ship Stop and debug Failure Path handover diagnostics | `docs/failures.jsonl`: `ship-stop-handover-and-lock-release-in-one-block`, `debug-failure-path-handover-exit-9-11-no-not-pushed-line` | Existing handover calls | Keep deferred; new Stop routing uses the existing handover and preserves its exit handling. |
| Project-goal heading/comment detection | `docs/deferrals.jsonl`: `1011-rules-ship-project-challenge-low-bkit-core-engine-checks-tips-detect-ts-242`, `1011-rules-ship-project-challenge-low-bkit-core-engine-checks-tips-detect-ts-244` | Project Goals topic | Keep separate; the ranking rule does not change the setup-tip detector. |

## Security & Privacy

- [x] **User Input:** Validate new recommendation provenance and CLI inputs in the receiving parser/append handler. Refuse supplied `decided.by` before any ledger mutation; derive attribution only from the authorized invocation writer.
- [x] **Role-Gated Mutation:** Keep the existing writer allow-list and explicit human approval requirements for orchestrator owner rows. A recommendation or assumed accept does not authorize an owner-only confirmation or test exception.
- [x] **PII:** Keep private credentials and consumer identities out of tracked plans, ledger descriptions and context summaries. Treat retrieved decisions, tracker material and logs as evidence, preserving the project's untrusted-input boundaries.
- **Not applicable:** No API route, database policy, redirect, webhook, new secret or environment variable is introduced. Existing filesystem permissions and private invocation receipts remain in use.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** `package.json` and `pnpm-lock.yaml` are accessible; a read-only YAML/importer comparison found zero dependency-specifier mismatches. No dependency change is planned. The installed pnpm is the manifest's `10.34.9`.
- [x] **Dependency Versions:** `pnpm bkit:deps:outdated` ran on 9 December 2026 and exited 1 with available updates: coverage/Vitest `5.1.0 → 5.1.2`, lint-staged `17.6.0 → 17.6.3`, oxlint-tsgolint `7.0.2006 → 7.0.2009`, oxlint `1.92.0 → 1.96.0`, Prettier `3.9.10 → 3.10.1`, Node types `24.19.2 → 26.6.11`, cross-spawn `7.0.6 → 8.0.0`, Vite `6.4.5 → 8.4.0`. These are advisory updates, with no demonstrated build blocker. Installed Node `24.16.0` satisfies `.nvmrc` `24` and `engines.node >=24`; TypeScript is `7.0.2`, tsx reports `4.23.15`, Git `2.56.0`, GitHub CLI `2.102.0`. No backend or stack CLI version pairing applies.
- [x] **Existing-Solution Search:** Searches and extension decisions are recorded in `Reuse Inventory`.
- [x] **User Context:** The input and required source files are accessible in the issue worktree. The approved scope resolves the earlier question about unattended `Stop`. GitHub connector reads verified the related issue states after `gh` returned `error connecting to api.github.com`.
- [x] **Project Context:** Canonical ledger queries assessed related decision, knowledge, open failure and deferral records. The relevant earlier decisions and departures are named in `Alternative Approaches & Recommendations` and scope candidates below.
- [x] **Project Documents:** The four required topics and relevant record/observability topics are assessed in `Documentation Consultation`.
- [x] **Prerequisite Plans:** None. This change precedes #1136, #1137 and #260; those issues add no scope here.

**Environment evidence:** `pnpm exec tsx .bkit/core/engine/cli.ts ledgers query --help` failed with `listen EPERM` while creating its temporary IPC socket; the exact refusal is retained in the worker chat. The existing built CLI successfully performs ledger queries. This planning run does not run a build, install or machine test gate. The build must execute the source CLI commands in its authorized environment and report any continued refusal.

### Conditional

- [x] **Schema State:** Applicable to JSONL records, rather than a database: `docs/data-schema.md` § Checkout records and `.bkit/jsonl.md` identify the current file shapes. No database or migration applies.
- [x] **Architecture & UI:** The CLI/payload boundaries and existing file placement in `docs/architecture.md` apply. No UI layout or design-system change applies.
- [x] **Observability:** Existing run status rows, ledger attribution and summaries are extended under `docs/observability.md` § Signals and § Correlation; no new telemetry service or alert applies.
- **Secrets & Env Vars:** Not applicable — no new credential or service account.
- **Deployments & Setup:** Not applicable — no CI configuration, deployment process or local setup change.
- **Notifications:** Not applicable — no alert or toast.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** The owner has ticked its confirmation box.
- [ ] **Breaking Changes confirmed:** The owner has ticked its confirmation box.
- [ ] **Open Questions confirmed:** The owner has ticked its confirmation box.
- [x] **Security & Privacy checked:** Input attribution and owner-only decisions are covered below.
- [x] **Reuse Inventory complete:** Every capability names its searches, file and extension decision.
- [x] **Reuse reasons:** No new implementation file is planned.
- [ ] **Gate 1 — Verified:** Every Core item, applicable Conditional item and human confirmation above is checked. The orchestrator handles the recorded owner approval; this writer leaves the human boxes unchecked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes | Re-consulted `docs/architecture.md` § Package boundaries, § Knowledge / Decisions JSONL Ledgers, § File placement; append/receipt and invocation source reads | Covered | Task 5 extends the existing append/journal owners with a durable exact-revision join before summary loading and documents it. No new component kind. |
| Technology | `docs/technology.md` | Yes | `docs/technology.md` § Stack, § Build & Output, § Conventions | Covered | Keep TypeScript, existing CLI and source-to-mirror lifecycle; no technology addition. |
| Security | `docs/security.md` | Yes | `docs/security.md` § Trust boundaries, § Authorization, § Input validation, § Untrusted Content & Prompt Injection | Covered | Validate attribution in the engine; preserve untrusted-input fences and owner reservations. |
| Testing | `docs/testing.md` | Yes | Re-consulted `docs/testing.md` § Tiers this project has, § Test data, § Which tier does a behaviour need?, § Test first, § Spawning bkit from tests; `package.json` § scripts; `scripts/gate/bkit-text-ceiling.mjs` § problems | Covered | Task 4 pairs strict new validation with both historical pause layouts. Task 5 tests the real append-to-summary boundary in its own three-file allocation. Tasks 2 and 6–11 preserve the metered totals; every affected group measures each folder. Existing `bkit:generate` refreshes mirrors before group checks. |
| Persistent schema | `docs/data-schema.md` | Yes | Re-consulted `docs/data-schema.md` § Overview, § Checkout records, § Private outbox records; `.bkit/jsonl.md` § Write Idiom, § Per-Kind Fields, § engine-action rows | Covered | Tasks 4–5 document the new-recommendation version and engine-only exact-revision receipt in the existing run journal, alongside optional attribution. Legacy reads need no rewrite; private receipts are not the summary's authority. No DB migration. |
| Observability | `docs/observability.md` | Yes | Re-consulted `docs/observability.md` § Signals, § Correlation | Covered | Task 5 documents the append-produced run/revision correlation, resumable failure diagnostic and legacy rows with unavailable linkage, plus the summary's step/goal fields. No new collector. |
| Existing capabilities | `docs/capabilities.md` | Yes | `docs/capabilities.md` § Register, § Architecture — modules | Partial | The register has no decision-policy capability. Existing command, ledger and instruction modules supply the alternative evidence in `Reuse Inventory`; no parallel module is needed. |
| UI | `docs/design.md` | No — CLI and authored instructions only | `.agents/docs.md` § Project Documents | Not applicable | None. |
| Deployments | `docs/deployments.md` | No — no release or CI configuration change | `.agents/docs.md` § Project Documents; `package.json` gate names | Not applicable | Existing gates are run by the build; their CI lanes do not change. |
| Setup / noise / notifications | `docs/setup.md`; `docs/noise.md`; notifications document | No — no setup, suppression or alert change | `.agents/docs.md` § Project Documents | Not applicable | No notifications document is indexed; no notification capability is introduced. |

## Data Schema Integration

Extend the current JSONL file contracts, with no database, ORM or record-store replacement. Preserve old rows and old pause-file reads. The CLI already separates human-readable decision files from answer/count rows in the status journal.

### Data Schema Usage

- **Input (Read):** `docs/decisions.jsonl` canonical winning rows, writer metadata and legacy rationale; workflow starts, decision counts, answer rows, grill artifacts and current-run identity in `status.jsonl`.
- **Output (Write):** New `decision-answer` rows carry deciding step, goal when a goal decided, and the recommendation reason. Ledger decision rows gain optional `decided: {by: owner|agent, step, goal?}`. The engine fills `decided.by`; supplied attribution is refused.
- The append producer persists an engine-only `decision-ledger-append` receipt in the invocation's existing `status.jsonl`, before reporting success. It identifies the verified invocation, workflow and run number, repository-relative ledger, operation and each exact appended revision by key, minted `ts` and canonical-row SHA-256. The `ts` is part of an exact revision identity, never a time-window match. In-run decision appends automatically use the existing durable operation/replay mechanism, including calls that previously omitted an operation; standalone appends retain their current behavior and join no run summary.
- The summary loader first selects that journal's receipts for the exact workflow/run identity, then intersects their revision identities with canonical winning ledger rows and keeps `decided.by: agent`. It never uses workflow, feature or timestamps alone. A new invocation on resume retains the same workflow/run identity and includes the earlier receipts once; another run sharing its workflow and feature remains excluded. A later revision by another run is not attributed to this run merely because its key matches.
- The committed receipt suffices when private invocation/operation receipts are absent. Existing ledger rows without a receipt remain readable as strong pointers but are not guessed into a run's agent list; report linkage unavailable for that legacy coverage. Append refusal writes neither ledger bytes nor a success receipt. A ledger append followed by journal-write failure reports failure, preserves the operation receipt and resumes by replaying the same operation to finish the missing journal receipt without duplicating the ledger row or summary item. No new `decided` member or history reconciliation is introduced.

### Data Schema Changes

- **ADD:** Optional step and goal fields to the existing answer/record types in `.bkit/core/engine/ledgers/status.ts` and their parse/write/read contracts. Steps that settle an answer use 1-6; step 7 is unresolved and writes no synthetic settled answer.
- **ADD:** Optional `decided` to decision ledger validation and query output. An old row without it remains a strong pointer of unknown origin. An explicit owner attribution, or legacy rationale saying `accepted by owner`, remains protected from automatic correction.
- **ADD:** The engine-only `decision-ledger-append` journal receipt and guarded append/read contracts above, reusing the existing status and append owners. It contains no absolute path or consumer identifier. Agent `status row` calls cannot forge it. Task 5 produces and tests the receipt before adding its summary consumer.
- **MODIFY:** Assumed grill lines preserve each question's reason and step; the parser accepts the old form for reading existing artifacts. New pause registration validates step/goal before writing a `decision-counts` provenance-version marker. Registered pre-change row-layout pauses have unversioned counts and retain their answer rows; existing header-layout detection remains supported. Read/fold/resume validation uses this artifact-specific registration version, not the run's old `decisionLayout: rows` marker or step presence alone. A fresh unregistered file is strictly checked, and refreshing historical counts preserves its historical read class. Versioned new artifacts with bad provenance settle nothing. No historical file or answer row is rewritten.

## Reuse Inventory

Search evidence: `rg -l --hidden` and capped `rg -n` on the command/ledger owners and callers; `grep -l` across workflow, prompt and template contracts; source reads of the named candidates; `docs/capabilities.md` § Register and § Architecture — modules; `package.json` and `docs/technology.md` for the runtime and framework. The project has no application framework or third-party decision-policy library; its existing JSON parsing, filesystem operations, command dispatch and instruction sync already implement the required mechanisms. The approved policy itself is project-owned. Serena activation was unavailable and worktree symbol extraction failed; text searches supplied the worktree evidence.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| One ranking and orchestrator rule | `.bkit/core/.agents/rules.md`; `.agents/rules.md` | `rg -l 'Auto-apply\|Recommend, do not decide'` and full rule-master read | Existing Basic Principles, Agent Management and Project Goals | EXTEND | Tasks 1-2 add the approved order and modify existing clauses and local goals text. |
| Shared carriers and clause parity | `.bkit/instructions.md`; `.bkit/core/.bkit/prompts.md` | `rg -n 'recommend-do-not-decide\|auto-apply\|rules-leaf'`; instruction-suite source reads | Existing rule, clause, local-entry and carrier inventory | EXTEND | Tasks 1-2 and 6-11 update the canonical store and indexes, then sync existing carriers. |
| Decision documentation | `.bkit/core/.bkit/workflows.md`; `.bkit/core/.bkit/authoring.md`; `.bkit/core/.bkit/jsonl.md`; `.bkit/core/.agents/docs.md` | Header, writer, ask-point and Human questions reads | Existing decision and authoring contracts | EXTEND | Task 3 records one meaning for recommendations, run answers and ledger ownership. |
| Recommendation parsing and validation | `.bkit/core/engine/commands/workflow/open-decision.ts`; `.bkit/core/engine/commands/workflow/decisions.ts` | `rg -l 'DecisionItem\|applyRecommendations\|assumedGrillLines'`; parser/writer source reads | `DecisionItem`, `parseDecisionItems`, `itemProblem`, `applyRecommendations`, `assumedGrillLines` | EXTEND | Task 4 carries step/goal through the same parser and preserves legacy reads without another parser. |
| Typed run provenance and append receipts | `.bkit/core/engine/ledgers/status.ts` | `rg -l 'receipt\|invocation\|runId\|run_id'`; capped type/receipt searches; `InvocationEvent`, `LedgerIntent`, `recordLedgerOperation` and `ledgerEffect` reads | Existing answer/count types, engine-only rows, invocation events and operation receipts | EXTEND | Task 4 adds optional provenance/versioning; Task 5 adds the engine-only run receipt using the existing operation identity and replay contract. |
| Summary provenance and run-scoped ledger recommendations | `.bkit/core/engine/commands/workflow/summary.ts`; `.bkit/core/engine/commands/workflow/workflows.ts` | `rg -l 'buildSummary\|choiceLine'`; summary input and loader reads; append/invocation receipt source reads | `buildSummary`, `choiceLine`, existing canonical ledger loader | EXTEND | Tasks 4-5 extend formatting and the loader; Task 5 selects exact revisions from append-produced journal receipts instead of the broader deferral time/feature filter. |
| Engine-owned ledger attribution and durable run linkage | `.bkit/core/engine/ledgers/telemetry.ts`; `.bkit/core/engine/commands/workflow/ledgers.ts`; `docs/architecture.md` | `rg -l 'receipt\|invocation\|runId\|run_id'`; capped `withInvocationBy`/append/receipt matches; append source and architecture ledger-boundary reads | Existing validation, canonical query, invocation identity and operation replay | EXTEND | Task 5 derives attribution, persists exact revision links in the run journal before summary loading and documents the join; caller data cannot claim owner attribution. |
| Build recommendation and Stop routes | `.bkit/core/workflows/bkit-build.md` | Pause, counts/apply, route and handover reads; `rg -n 'Stop\|route'` | Existing Decision Pause, headless apply and resumable handover | EXTEND | Task 6 routes the picked `Stop` through the existing handover and keeps publish=false local. |
| Debug/ship recommendation and switch records | `.bkit/core/workflows/bkit-debug.md`; `.bkit/core/workflows/bkit-ship.md` | Loop Question, NORMAL→SOAK, exhausted merge and Confirm Assumed Items reads | Existing loop progress, decision record and handover | EXTEND | Task 7 uses each question's recommendation and records the switch without new counters. |
| Related decision handoffs | `.bkit/core/workflows/bkit-design.md`; `.bkit/core/workflows/bkit-plan.md` | `grep -l 'related-knowledge.md'` over workflows/prompts/templates; grill and plan-review input reads | Existing context artifact and shell-less review input pattern | EXTEND | Task 8 adds `related-decisions.md` to that flow, with complete canonical queries and explicit inputs on rerun. |
| Consistent design recommendations | `.bkit/core/prompts/bkit-design-brainstorm-ideate-1.md`; `.bkit/core/prompts/bkit-design-brainstorm-ideate-2.md`; `.bkit/core/prompts/bkit-design-brainstorm-ideate-3.md`; `.bkit/core/prompts/bkit-design-generate.md`; `.bkit/core/prompts/bkit-design-review-1.md`; `.bkit/core/prompts/bkit-design-update.md` | `rg -l 'picking the stronger side\|on merit\|Recommend, do not decide'` and Process/decision reads | Existing lenses, merge, review and update prompts | EXTEND | Tasks 1, 2 and 9 preserve proposal lenses but unify the recommended pick. |
| Consistent plan and debug readers/writers | `.bkit/core/prompts/bkit-plan-generate.md`; `.bkit/core/prompts/bkit-plan-update.md`; `.bkit/core/prompts/bkit-plan-review-1.md`; `.bkit/core/prompts/bkit-debug-failure-diagnose.md`; `.bkit/core/prompts/bkit-debug-failure-remediate.md`; `.bkit/core/prompts/bkit-utility-update-decisions.md`; `.bkit/core/docs/templates/bkit-plan.md` | Prompt Process, ledger writer and corrector reads; plan template read | Existing alternatives, reviews, diagnostics and correction rules | EXTEND | Tasks 10-11 name step/goal, evidenced departures and owner protection. |
| Contract and boundary verification | Existing test targets in Derived Test Matrix | Suite headers, imports, real CLI/temporary-filesystem harness reads; `tsconfig.json` exclusion read | Current instruction, workflow audit, ledger, summary and ship-verdict suites | EXTEND | Tasks 1-12 add discriminating assertions to existing homes. No new test file is required. |

## Architecture & Component Changes

The agent makes judgment calls under one written order. The engine validates and stores their provenance. The existing instruction store remains the source for shared wording; the existing run journal and decision ledger retain their separate purposes.

**Ledger rows:** `1180-shared-decision-order`, `1180-decision-provenance`, `1180-headless-recommended-stop`, `801-used-up-limit-asks-and-grants-allowance`, `902-debug-ask-off-reads-progress`, `1180-oos-close-question-settling`, `1180-oos-ask-defaults`, `1180-oos-manager-prompts-preferences`, `1180-oos-manager-answer-kind`, `1180-oos-ship-active-decision-validation`, `1180-word-neutral-instruction-budget`, `1180-current-run-ledger-join`

### Database Migrations

None — optional JSONL fields and legacy reads require no historical rewrite or migration.

### Shared rules and handoffs

#### [MODIFY] `.bkit/core/.agents/rules.md`

- **Existence Check:** Read this session. Add the issue's exact seven-step `Decision order` after `End-state over diff-size`, and exact `Decide or ask` before `Auto-apply`. Reword `Recommend, do not decide`, `Auto-apply`, the header and goals introduction as the issue specifies.
- Floors and owner reservations decide first; earlier decisions remain evidence; facts precede fetched official practice; the four qualities compare options without ranking the qualities; ordered goals resolve trade-offs; an undecided choice stays open.

#### [MODIFY] `.agents/rules.md`

- **Existence Check:** Read below `bkit:end`. Update only the local Project Goals introduction; preserve the goals and their priority. Upgrade writes the managed portion.

#### [MODIFY] `.bkit/instructions.md`

- **Existence Check:** Relevant rule entries, clause and catalog wording read. Add `decision-order` and `decide-or-ask` entries before source changes, with the issue's exact carrier set. Retain the severity/verdict floor in `rules-leaf`. Update shared recommendation shapes and their local entries as each workflow/prompt changes; sync only after reviewing the no-write report.

#### [MODIFY] `.bkit/core/engine/commands/workflow/open-decision.ts`

- **Existence Check:** Read `DecisionItem`, `parseDecisionItems`, `itemProblem`, `checkProblem` and layout handling. Parse provenance once; validate a new ordinary recommendation's step 1-6 and nonempty goal when step 6 decides. Keep `none — no step decides` unresolved. Preserve both historical header-layout and pre-change row-layout answer reads using the artifact registration version described in Data Schema Integration; avoid an import cycle for callers.

#### [MODIFY] `.bkit/core/engine/commands/workflow/decisions.ts`

- **Existence Check:** Read recommendation application, grill parser, record flags and rows. Add the planned `--step` and optional goal input to record, copy item provenance through headless apply, and keep per-question grill reasons. Generated loop questions also receive the step: validating only orchestrator-authored items would miss the engine's `decision-counts` question.

#### [MODIFY] `.bkit/core/engine/ledgers/status.ts`

- **Existence Check:** Read the answer/record types, invocation events and operation receipt helpers. Task 4 adds optional step/goal and new-count provenance version while keeping legacy rows parseable. Task 5 adds the engine-only exact-revision append receipt and rejects generic caller writes of it.

#### [MODIFY] `.bkit/core/engine/ledgers/telemetry.ts`

- **Existence Check:** Read the decision writer table and validation homes. Add the optional attribution shape. Derive `decided.by` from trusted invocation writer identity, after refusing caller-supplied attribution; do not infer approval from a model's prose or from arbitrary flags.

#### [MODIFY] `.bkit/core/engine/commands/workflow/ledgers.ts`

- **Existence Check:** Read append/query flags, `withInvocationBy`, `appendLedgerRows` and operation replay. Add the planned `--step`/`--goal` inputs and preserve them in query results; validation errors leave ledger bytes unchanged. Before successful in-run decision append returns, persist its exact revision/run receipt through the existing operation path, including replay after a lost journal write.

#### [MODIFY] `.bkit/core/engine/commands/workflow/summary.ts`

- **Existence Check:** Read summary types, choice selection and formatting. Print step and deciding goal for new run answers, retain readable legacy output, and list current-run agent ledger recommendations separately with their keys and evidence.

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** Read the summary input loader and existing run-scoped ledger handling. Consume Task 5's append-produced receipts before selecting exact canonical winning revisions for the current workflow/run; do not reuse the broader workflow/time/feature deferral filter as a join. Preserve resume and missing-private-receipt behavior described in Data Schema Integration.

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

- **Existence Check:** Read Decision Pause and handover. Use step-bearing recommendations and explicit unresolved blockers. Route unattended recommended `Stop` and exhausted limits to the existing resumable handover, honoring local `publish=false`.

#### [MODIFY] `.bkit/core/workflows/bkit-debug.md`

- **Existence Check:** Read Loop Question and NORMAL→SOAK. Compute the question/recommendation once for both asked and unasked routes; record its step and reason. Keep routine continues unrecorded. Record a real NORMAL→SOAK switch once before entering SOAK.

#### [MODIFY] `.bkit/core/workflows/bkit-ship.md`

- **Existence Check:** Read exhausted merge and Confirm Assumed Items. Recommended exhausted-limit `Stop` reaches the handover. Confirming assumed accepts stays reserved to the owner.

#### [MODIFY] `.bkit/core/workflows/bkit-design.md`

- **Existence Check:** Read grill output and rerun behavior. Ask a contradicted owner answer again; preserve assumed-answer reasons. Produce and hand canonical related decisions to brainstorming and generation, including resumed paths.

#### [MODIFY] `.bkit/core/workflows/bkit-plan.md`

- **Existence Check:** Read review context and re-review dispatch. Save related decisions beside knowledge and pass them to plan-review-1 on first review and re-review.

#### [MODIFY] Existing design, plan, build and debug prompts named in Reuse Inventory

- **Existence Check:** Read their relevant Process/contract passages. Carry the order to every listed decision-making prompt, including the three build/debug execution prompts. Keep `Decide or ask` out of prompts. Design and plan writers name the step and deciding goal, flag owner/architecture departures, and use related decisions as evidence. The corrector leaves owner rows untouched with evidence under `Left`.

#### [MODIFY] `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/authoring.md`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.agents/docs.md`, `.bkit/core/docs/templates/bkit-plan.md`

- **Existence Check:** Read the relevant catalog, authoring, writer, index and template sections. Update affected rows with source changes and preserve one canonical wording per shared sentence.

#### [MODIFY] Existing test targets in Derived Test Matrix

- **Existence Check:** Read their suite entry points and fixture mechanisms. Assertions cover changed contracts and local filesystem outcomes. Existing unit-named ledger command tests already use real dispatch and temporary files; those particular added boundary cases are Integration, without renaming the suite.

#### [DELETE] Competing decision clauses

- Delete the free recommendation pick in Auto-apply, the design merge's picking-the-stronger-side rule, on-merit choices in design/plan update, fixed unattended Try again and unattended exhausted-limit Failure Path clauses. The Supersession Inventory names each containing file and removal task. Retired-wording test metadata is outside the active instruction corpus.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

No existing file is replaced. Delete the competing instruction artifacts in place, rather than retaining deprecated alternatives.

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| `Auto-apply`'s free recommendation pick in `.bkit/core/.agents/rules.md` and its store entry | `Decision order` and `Decide or ask` | DELETE | Tasks 1-2 replace the clause; the existing action/block route remains. |
| `picking the stronger side` in `.bkit/core/prompts/bkit-design-generate.md` | `Decision order` | DELETE | Task 9 removes the independent ranking. |
| `on merit` choices in `.bkit/core/prompts/bkit-design-update.md` and `.bkit/core/prompts/bkit-plan-update.md` | `Decision order` | DELETE | Tasks 9-10 remove the competing recommendation rule. |
| Fixed unattended `B) Try again` in `.bkit/core/workflows/bkit-debug.md` and unattended exhausted-limit Failure Path clauses in build/debug/ship | The same recommendation and resumable Stop route used by the asked question | DELETE | Tasks 6-7 replace only the divergent routes, preserving actual error and hard-blocker failure paths. |

These are instruction artifacts inside the corresponding `[MODIFY]` files. Their `[DELETE]` entry is in Architecture & Component Changes; Tasks 1-2, 6-7 and 9-10 remove them without a deprecated ranking alias.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/instructions.md` | Tasks 1-2 and 6-11 update rule, clause, carrier and local-entry records with the source edits. |
| `.bkit/core/.agents/rules.md` | Task 2 installs the exact target order and orchestrator rule, and revises the header and starter goals introduction. |
| `.agents/rules.md` § Project Goals | Task 2 revises the local introduction only; upgrade owns the managed block. |
| `.bkit/core/.bkit/workflows.md` | Tasks 3-4 and 6-8 keep decision commands, routes, context artifacts and input rows in sync. |
| `.bkit/core/.bkit/authoring.md` § Human questions | Task 3 gives step-bearing ordinary recommendations and unresolved `none` examples. |
| `.bkit/core/.bkit/jsonl.md` | Task 3 distinguishes ledger decisions from per-run answers and documents optional engine attribution. Task 5 aligns the final fields with validation. |
| `.bkit/core/.agents/docs.md` | Task 3 describes decisions as strong pointers. No new indexed project document is introduced. |
| `.bkit/core/.bkit/prompts.md` | Tasks 2 and 9-11 update the affected prompt rows and central rule-carrier description. |
| `.bkit/core/docs/templates/bkit-plan.md` | Task 10 asks alternatives and recommendations to name step and deciding goal. |
| `docs/architecture.md` | Task 5 documents the append producer, exact-revision journal receipt and summary consumer in the existing ledger boundary. |
| `docs/data-schema.md` | Task 5 records optional attribution, pause registration versioning and durable run/revision receipts, including legacy/missing-private-receipt behavior, without a database migration. |
| `docs/observability.md` | Task 5 documents current-run correlation, append/journal failure diagnostics, unavailable legacy linkage and summary provenance. |
| `docs/testing.md` | Task 12 records added contract and CLI boundary coverage in the existing suites, without changing tier definitions. |
| `docs/decisions.jsonl` and `docs/deferrals.jsonl` | This plan writer records approved decisions and declared exclusions now. No build task writes or checks these rows. |

## Rollback Strategy

Code-only — `git revert` sufficient. Revert the eventual source, generated mirror and compiled-output commits together, then regenerate from the reverted sources using the existing upgrade path. Do not rewrite append-only historical ledgers or status journals; optional fields keep new records readable by the previous permissive readers. There is no migration/deploy risk window. An already stopped run remains resumable from its preserved journal and handover.

## Agent Execution Runbook

Implement the twelve approved issue tasks in three groups of 5, 5 and 2 tasks. These are the `bkit.workflows.tasks` caps: at most 5 tasks and 25 `TEST FIRST` tests per group, and 10 tests in 3 test files per task. Tests belong to the task changing the behavior. Changes to shared wording include the canonical instruction-store entry and affected index in that task; inspect `pnpm instructions:show --file {basename}` before editing a carrier. The existing build generation step runs `pnpm bkit:generate` before code-step completion: it builds, syncs, upgrades and refreshes render snapshots, so group gates inspect current sources and mirrors. Preserve that prerequisite; Task 12 is final mirror and built-CLI verification.

**Instruction meter at group boundaries:** Before Task 2, capture the committed per-folder totals/ceilings through `pnpm bkit:text:ceiling check` and its record. Tasks 2 and 6–11 may recover words only in the already approved touched passages, including removal of their superseded competing clauses, while preserving the exact shared rule, carriers and all requirements. At each affected group boundary, after normal generation, run the same repo gate and record every metered folder's actual total, ceiling and delta. Both growth and shrinkage fail; each total must match its ceiling before the group advances. If faithful permitted edits still fail, stop at build time and show the owner those measurements and the actual text diff. Do not raise, override or change a ceiling, cut unrelated wording, or treat this manager planning assumption as prior owner authorization.

**Integration Shape:** One PR for all tasks is fine. Commit grouping is advice only; no PR split or merge method is a gate. The build orchestrator owns staging generated `dist/` output and committing it with engine changes; leaf agents do not stage or commit.

<!-- bkit:group 1 start -->

### TASK GROUP 1: One decision order in rules, records and the engine

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Add instruction entries before carrying the decision order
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

- [x] **TASK 2:** Write the rules and synchronize their existing carriers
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

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Document how decisions are asked, taken and recorded
  - **READ:** `docs/architecture.md`: shared catalogs and ledger boundaries.
  - **READ:** `docs/security.md`: approval ownership and input handling.
  - **READ:** `docs/data-schema.md`: checkout-record contracts.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: Decision Pause and Ask points apply `Decide or ask`; unasked loops and exhausted limits take the same recommendation as asked questions, while actual errors keep their failure routes.
  - **UPDATE:** `.bkit/core/.bkit/authoring.md`: Human questions use `Recommended: {letter}) {answer} — step {n}: {why}`, with the deciding goal when applicable, and `Recommended: none — no step decides: {why}` for unresolved choices.
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: distinguish decision ledger recommendations/owner decisions from per-run answer rows and describe optional `decided` attribution.
  - **UPDATE:** `.bkit/core/.agents/docs.md`: describe ledger rows as strong pointers, reconsidered under Decision order.
  - **UPDATE:** `.bkit/instructions.md`: update shared doc wording and affected local-entry contracts with these edits.
  - **DEPENDS ON:** 2.
  - **DONE WHEN:** The four source docs agree with the rules, and `pnpm tsx .bkit/core/engine/cli.ts check` reports no doc-reference error.
  - **TEST FIRST:** n/a — docs only; Tasks 4-7 test the described behavior.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Carry the deciding step from pause and grill files into run rows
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

- [x] **TASK 5:** Derive ledger ownership in the engine and show agent rows to the owner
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

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Workflow routes and design/plan recommendations

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Build ranks pause items and takes the recommended unattended answer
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

- [x] **TASK 7:** Debug and ship take the recommended answer and record the soak switch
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

- [x] **TASK 8:** Preserve grill reasons and hand related decisions to design/plan readers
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

- [x] **TASK 9:** Make design picks and review recommendations follow the order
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

- [x] **TASK 10:** Attribute plan recommendations and review departures against related decisions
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

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Remaining readers, mirrors and built-CLI verification

<!-- bkit:task 11 start -->

- [x] **TASK 11:** Make debug readers and ledger correction respect owner decisions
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

<!-- bkit:task 12 start -->

- [x] **TASK 12:** Rebuild, re-render every host and verify the complete installed contract
  - **READ:** `docs/architecture.md`: package distribution and generated file boundaries.
  - **READ:** `docs/technology.md`: compiler output and source/mirror conventions.
  - **READ:** `docs/security.md`: scratch fixtures contain no private data or live credentials.
  - **READ:** `docs/testing.md`: built-CLI fixture and host-render verification patterns.
  - **READ:** `tsconfig.json`: existing test-file production exclusion.
  - **UPDATE:** `.bkit/instructions.md`: reconcile the completed source edits through the reviewed no-write report and final sync.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: add the final built-CLI acceptance check over the already-tested ledger attribution and current-run summary flow, using real temporary files and the built binary.
  - **UPDATE:** `docs/testing.md`: record the resulting coverage in the existing suite inventory.
  - **DEPENDS ON:** 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11.
  - **DONE WHEN:** `pnpm build` succeeds and its `dist/` output is staged by the build orchestrator; `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders `.claude/`, `.cursor/`, `.opencode/`, `.codex/`, `.agents/`, `.bkit/` and `docs/templates/`; the no-write instruction check reports nothing to sync; `pnpm tsx .bkit/core/engine/cli.ts check` shows no drift; the declared static/unit/integration gate, built-CLI attribution check and per-folder `pnpm bkit:text:ceiling check` pass; a fresh scratch consumer installed from the built CLI has the correct rule/carrier footprint, and upgrade preserves its local rules bytes below `bkit:end`.
  - **TEST FIRST:** n/a — generated mirrors, documentation and verification-only coverage of behavior already tested with its logic in Tasks 4-5; no new production behavior is deferred here.

<!-- bkit:task 12 end -->

<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 1 findings

<!-- bkit:task 13 start -->

- [x] **TASK 13:** An `ask: false` build that takes a recommended `Stop` can never get past that pause: each `/bkit-build {REF}` resume re-reads the recorded `Stop` and stops again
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

- [x] **TASK 14:** A new pause file with one stepless `Recommended:` line is refused by `decisions counts` (exit 6), but build routes only `decisions check` exit 6, so an unattended run takes the Failure Path over a formatting slip
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:236` · **Round:** 1
  - **DONE WHEN:** Decision Pause step 2 (`bkit-build.md:236`) and the resume rewrite (`bkit-build.md:67-68`) route a `decisions counts` exit 6 to "fix the line its `problem` names, retry once", the same as a `decisions check` exit 6. Today `decisions counts` refuses a new pause with `{file, problem}` and writes no counts row (`decisions.ts:605-611`). The `decisions check` that follows then reports `no decision-counts row names ...; run ... decisions counts ... then check again` (`open-decision.ts:539`), which points back at counts instead of at the stepless line. The retry re-runs counts on the unchanged file, it refuses again, and "failed retries → Failure Path" ends the run.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` `build Decision Pause routes a decisions counts exit 6 to fix its problem and retry` fails on `bkit-build.md` step 2 and the resume rewrite naming a fix-and-retry route only for `decisions check` exit 6

<!-- bkit:task 14 end -->
<!-- bkit:task 15 start -->

- [x] **TASK 15:** A new build run of the same feature reads an earlier run's used-up pause as its own, so its first used-up pause with nobody to ask recommends `Stop` and gives a false reason
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:293` · **Round:** 1
  - **DONE WHEN:** `earlierUsedUpPause` counts only `decision-counts` rows of the current run: the rows after the run's last `workflow-started` row, or files named `build-decision-{RUN}-*.md`. A run's first used-up pause then recommends `Decide` (or `Stop` only when it has no items of its own). Today the function scans every `decision-counts` row in the feature's `status.jsonl`, which spans runs. It matches only the loop title and the `Group:` header, so a row from `build-decision-1-*.md` makes run 2's first used-up pause set `repeatStop`. That reason reads "an earlier pause at this used-up limit had nobody to ask", which is false when run 1 asked the owner: `asked` is checked for the current run only (`decisions.ts:651-655`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `a used-up pause from an earlier run does not make this run's first used-up pause recommend Stop` fails on `loopRecommended` = `Stop` when the only used-up counts row names a run-1 file and the pause belongs to run 2 (a `workflow-started` row between them)

<!-- bkit:task 15 end -->
<!-- bkit:task 16 start -->

- [x] **TASK 16:** A subagent that appends a decision row without `--invocation` gets `decided.by: owner`, so its own choice is recorded as the owner's, hidden from the run summary and shielded from the corrector
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:1987` · **Round:** 1
  - **DONE WHEN:** `appendLedgerRows` fills `decided` only from a verified `--invocation` writer. An append without one writes no `decided` block, which `docs/data-schema.md:42` already reads as "a strong pointer of unknown origin". Today `decided.by` = `decidedByWriter(row["by"])` reads the caller-supplied `by`. A row whose `by` lacks `subagent` (or has no `by` at all) is stamped `owner`. That breaks the plan's "derive attribution only from the authorized invocation writer" (plan line 203; line 336: "do not infer approval from ... arbitrary flags"). Once stamped, the row is never rewritten by `bkit-utility-update-decisions` (its line 67), a later departure from it goes to the human (`Decision order` step 1), and `## Decisions Taken Without You` never lists it. Forgetting `--invocation` is an honest misread step, so the severity holds under `Threat model`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `a decision appended without --invocation is not attributed to the owner` fails on the appended row carrying `decided: {by: "owner"}` when its `by` is `{workflow: "plan", step: "plan-generate"}` and no invocation was passed

<!-- bkit:task 16 end -->
<!-- bkit:task 17 start -->

- [x] **TASK 17:** An agent-written decision appended without `--invocation` and without `by.subagent` / `by.model` (for example a `bkit-plan-update` row carrying only `by: {workflow: "plan", step: ...}`) passes `writerProblem` as a plan-orchestrator row and is stamped `decided.by: "owner"`: the agent's choice gains owner authority (step 1 sends later departures to the human) and is left out of `## Decisions Taken Without You`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/ledgers/telemetry.ts:801` · **Round:** 1
  - **DONE WHEN:** `decided.by` is `owner` only when the append names a verified `--invocation` whose agent is null (an orchestrator step); a decision row appended without `--invocation` is refused, so attribution never comes from caller-written `by` (plan § Security & Privacy: "derive attribution only from the authorized invocation writer"). The build Decision Pause accept, `bkit-plan-update.md` step 13 and `bkit-debug-failure-remediate.md` step 11 pass `--invocation`, and `ledgers.test.ts:3892`, which now expects `owner` for an invocation-less `by: {workflow: "build"}` row, is updated. Cross-ref: `docs/security.md:64` (the CLI validates the writer before append) and `docs/data-schema.md` row `Ledger decided`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `a decision row appended without --invocation is never stamped decided.by owner` fails on the append exiting 0 and writing `decided: {by: "owner", step: 3}` for a row whose `by` the caller wrote as `{workflow: "plan", step: "plan-update"}`.

<!-- bkit:task 17 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Planned tests the build took over

<!-- bkit:task 18 start -->

- [x] **TASK 18:** Take over `append records step and goal in decided` from TASK 5
  - **DEPENDS ON:** 17
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/ledgers.test.ts` `append records step and goal in decided` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `append records step and goal in decided` fails until TASK 17's code exists: build-plan-tasks in group 4 changed the recorded planned test from TASK 5 at blob b4ae399367a176ca3b7428275a0dbdb818152971

<!-- bkit:task 18 end -->

<!-- bkit:task 19 start -->

- [x] **TASK 19:** Take over `real ledger append refuses supplied attribution without changing bytes` from TASK 5
  - **DEPENDS ON:** 17
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/ledgers.test.ts` `real ledger append refuses supplied attribution without changing bytes` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `real ledger append refuses supplied attribution without changing bytes` fails until TASK 17's code exists: build-plan-tasks in group 4 changed the recorded planned test from TASK 5 at blob b4ae399367a176ca3b7428275a0dbdb818152971

<!-- bkit:task 19 end -->

<!-- bkit:task 20 start -->

- [x] **TASK 20:** Take over `real appended decision revisions reach only their run summary after resume` from TASK 5
  - **DEPENDS ON:** 17
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/ledgers.test.ts` `real appended decision revisions reach only their run summary after resume` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `real appended decision revisions reach only their run summary after resume` fails until TASK 17's code exists: build-plan-tasks in group 4 changed the recorded planned test from TASK 5 at blob b4ae399367a176ca3b7428275a0dbdb818152971

<!-- bkit:task 20 end -->

<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Planned tests the build took over

<!-- bkit:task 21 start -->

- [x] **TASK 21:** Take over `the decisions corrector leaves owner rows to the owner` from TASK 11
  - **DONE WHEN:** `.bkit/core/engine/audits/repo/agent-wording.test.ts` `the decisions corrector leaves owner rows to the owner` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `the decisions corrector leaves owner rows to the owner` fails until the change that contradicts it exists: build-plan-gaps-remediate-holistic changed the recorded planned test from TASK 11 at blob 51d111fb982eb40741a9228243527baa0ad85fc9

<!-- bkit:task 21 end -->

<!-- bkit:group 6 end -->

<!-- bkit:group 7 start -->

### TASK GROUP 7: Challenge round 2 findings

<!-- bkit:task 22 start -->

- [x] **TASK 22:** An in-run decision append whose `decision-ledger-append` link fails to write has already landed its ledger row, and the retry the error asks for appends a second revision: the build Decision Pause accept, `bkit-plan-update` step 13 and `bkit-debug-failure-remediate` step 11 pass `--invocation` but no `--operation`, so "repeat the call with the same --operation" names an id that was never issued
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:2231` · **Round:** 2
  - **DONE WHEN:** `append` issues the operation itself for every `--ledger=decisions` call whose `--invocation` is a run (`scope` `run`) and names neither `--operation` nor `--issue-operation` (the existing `appendOperationId` path with `issueOperation: true`), as plan Data Schema Integration (plan line 278: "In-run decision appends automatically use the existing durable operation/replay mechanism, including calls that previously omitted an operation") and Task 5 (plan line 548) require. A journal-write failure then exits `EXIT_STAGE` naming the issued operation id, and repeating the identical call replays the receipt and writes only the missing link, so `docs/decisions.jsonl` holds one revision of the key and the summary lists it once. Today `ledgers.ts:2231-2232` forwards only caller flags, `appendLedgerRows` takes the unreceipted branch (`ledgers.ts:2019-2021`), and `journalDecisions` (`ledgers.ts:2181-2185`) fails after the irreversible ledger write; the only test of this path (`ledgers.test.ts:4193`) passes `--operation=op-journal` explicitly, so the callers' real call shape is untested. Cross-ref: `docs/architecture.md:105` ("A repeat call with the same `--operation` finishes a missing link") and `.bkit/core/.bkit/jsonl.md:105`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `an in-run decision append without --operation finishes a failed journal link on retry without a second revision` fails on the second identical `decide(r, failing, "journal-pick")` call (no `--operation`, status file made read-only for the first call only) appending a second `journal-pick` row, so `rowsOf(r).filter((x) => x.key === "journal-pick")` has length 2

<!-- bkit:task 22 end -->
<!-- bkit:task 23 start -->

- [x] **TASK 23:** A live-session resume of an `ask: false` pause whose loop took an automatic `Stop` cannot be told apart from a fresh pause, so `decisions apply --by=headless` writes a second automatic `Stop` and the run stops again without asking the owner, the Task 13 dead end by another path
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:944` · **Round:** 2
  - **DONE WHEN:** In a session that is not headless, `decisions apply --by=headless` on a pause whose Q1 already holds an automatic `Stop — recommended; applied without asking` row writes no answer row and exits `EXIT_HARD_BLOCKERS` (4) with Q1 in `hardBlockers`, so `bkit-build.md:254` ("exit 4 → step 4, asking only the printed `hardBlockers` questions") asks the stopped question; a headless call keeps today's `loop: "Stop"`. Today the fold drops that row in a live session (`open-decision.ts:331-338`), `pauseOf` hands `applyRecommendations` an undecided Q1 (`decisions.ts:342`), and it appends another automatic `Stop` from the counts row's recommendation, exit 0 with `loop: "Stop"`, routing to the handover (`bkit-build.md:251`). The only thing standing between the resume and that call is the prose at `bkit-build.md:245` ("a resume into a live session finds an automatic `Stop` for Q1"), and no engine output names that `Stop`: `decisions answers` reports Q1 `answer: null` and `status: OPEN` (`decisions.test.ts:3936-3937`), the same as a pause nobody has answered. Each further live resume adds one more automatic `Stop` row, and each is listed in `## Decisions Taken Without You`. Cross-ref: `.bkit/core/.bkit/workflows.md:1046` ("a resume in a live session asks the stopped question even with `ask` false"); `Engine over agents` and `Checks over instructions` in `.agents/rules.md` § Project Goals.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `a live-session apply --by=headless on a pause whose loop already took an automatic Stop asks instead of stopping again` fails on `stoppedPause()` followed by `BKIT_RUNTIME=LOCAL` and a second `decisions apply --by=headless --point=build.verify` exiting 0 with `loop: "Stop"` and leaving two `decision-answer` rows for Q1 instead of exiting 4 with `hardBlockers: [1]` and one row

<!-- bkit:task 23 end -->
<!-- bkit:task 24 start -->

- [x] **TASK 24:** An agent that "reuses the existing key" for a changed decision appends a same-key revision over a `decided.by: owner` row, and the fold makes the agent's choice the winning decision: the owner's recorded decision is silently replaced
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:1987` · **Round:** 2
  - **DONE WHEN:** `appendLedgerRows` refuses (EXIT_ROW_REFUSED, ledger bytes unchanged) a `decision` row it would stamp `decided.by: agent` when the key's current winning row (highest `ts`) carries `decided.by: owner`, and the refusal names the owner row's key so the departure goes to the human (plan line 42 "The ledger corrector never rewrites an owner row"; plan line 76 "Departing from a row with `decided.by: owner` ... goes to the human"). Today only prompt wording guards it (`agent-wording.test.ts` `the decisions corrector leaves owner rows to the owner`), while `bkit-plan-generate.md:126-127`, `bkit-plan-update.md:99` and `bkit-debug-failure-remediate.md:98` all tell agents to reuse an existing key, so one misclassified departure or one injected instruction in untrusted evidence overwrites owner authority; the run summary then lists only the key and step, never that an owner decision was replaced, and the runless corrector has no summary at all. The refusal has a route: `.bkit/core/prompts/bkit-utility-update-decisions.md`, whose normal job is revising stale decisions, tells the corrector that on an owner row it writes nothing, records `owner decision {key} looks stale: {evidence}` as a finding for the owner, and goes on with the other rows; the added words fit within the prompts word ceiling (`pnpm bkit:text:ceiling check` ok), paid from lines this branch added, never from shared clauses. Cross-ref: `docs/security.md:64` (the command validates the writer before append), `docs/security.md` § Untrusted Content & Prompt Injection.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `an agent revision of an owner decision key is refused before any write` fails on the second append (a `--agent=bkit-plan-update` invocation, same `key` as a row first appended through an orchestrator invocation) exiting 0 and `ledgers query --key` folding to `decided: {by: "agent"}`
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `the decisions corrector reports a stale owner decision as a finding and writes nothing` fails on `bkit-utility-update-decisions.md` having no process line that pairs an owner row with `looks stale` and a finding for the owner

<!-- bkit:task 24 end -->
<!-- bkit:task 25 start -->

- [x] **TASK 25:** The decisions corrector mints its own invocation; if it misses the separate `Add --agent=bkit-utility-update-decisions` bullet, every correction it appends is stamped `decided.by: owner`, so an agent's rewrite gains owner authority and is shielded from later correction
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/status.ts:670` · **Round:** 2
  - **DONE WHEN:** a standalone invocation can no longer give a shipped subagent orchestrator attribution: `status invocation --standalone=utility --name={n}` refuses (non-zero exit, no invocation issued) without `--agent={n}` when `{n}` names a shipped subagent prompt, so the corrector's write fails loudly instead of being stamped `decided.by: owner`. The engine never infers the agent from `--name`: attribution comes only from the declared invocation writer, as TASK 17's DONE WHEN requires ("attribution never comes from caller-written `by`"). Today the standalone branch (`status.ts:670-697`) issues `agent: null`, `withInvocationBy` leaves `by.subagent` unset, `writerProblem` accepts the row as the `utility` orchestrator, and `decidedByWriter` (`ledgers.ts:1991`) stamps `owner`. Only the wording test `agent-wording.test.ts:410` guards the bullet (`bkit-utility-update-decisions.md:77`). This is the same honest-misread class as TASK 16/17, through the one remaining path where a subagent issues its own invocation for a decision append; plan § Security & Privacy: "derive attribution only from the authorized invocation writer". Cross-ref: `docs/security.md:64`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `a decisions-corrector revision through its own standalone invocation is never stamped owner` fails on a decision row appended with the invocation from `status invocation --standalone=utility --name=bkit-utility-update-decisions` (no `--agent`) exiting 0 with `decided: {by: "owner"}`
    - `.bkit/core/engine/commands/workflow/status.test.ts` `a standalone invocation named for a shipped subagent without --agent is refused` fails on the issued invocation exiting 0 with `agent: null`

<!-- bkit:task 25 end -->
<!-- bkit:group 7 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** Every extension landed in its Reuse Inventory owner; no new implementation file bypasses the inventory.
- [ ] **No gate weakened:** No test, validation, owner reservation or gate was weakened.
- [ ] **Red before code:** Every planned test has a recorded red or updated existing-test record before its implementation, including Task 10's takeover of Task 9's assertion.
- [ ] **Tests unchanged:** Recorded planned test cases remain unchanged by the code step.
- [ ] **Unproven tests:** Only a human-approved TEST EXCEPTION can clear an unproven planned test.
- [ ] **Gate 2 — Verified:** All applicable checks above are verified by the build.

### Mandatory Tasks (Testing & Documentation)

- [ ] **Coverage:** Each Derived Test Matrix row is covered by the DONE WHEN of its named task.
- [ ] **Existing/new tests:** Each task fixes tests its changes break and leaves its group passing.
- [ ] **Observability:** Decision rows, refusal diagnostics and summaries preserve their existing signals and new provenance.
- [ ] **Documentation:** Every Documentation Updates row is completed with its source change.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** Every Documentation Updates row is complete.
- [ ] **Docs index accurate:** Existing source index rows describe the updated documents and no new project topic was duplicated.
- [ ] **Gate 3 — Verified:** All applicable checks above are verified by the build.

## Verification Plan

### Automated Tests

These are advisory build-phase checks. Task DONE WHEN fields above contain the required implementation outcomes; unchecked verification boxes add no separate delivery gate.

- [ ] **Static:** Run the named source instruction checker, formatting/type/lint checks and `bkit check` through the project's existing gate commands. Task 12 requires a no-change instruction report and zero mirror drift.
- [ ] **Unit — instructions:** Run `.bkit/core/engine/tools/instructions-sources.test.ts` and `.bkit/core/engine/tools/instructions.test.ts`, plus the existing `.bkit/core/engine/tools/instructions-coverage.test.ts` affected by shared-store edits. Validate rule order, carriers, floors and the absence of the orchestrator rule from prompts.
- [ ] **Unit — engine:** Run `.bkit/core/engine/commands/workflow/decisions.test.ts`, `.bkit/core/engine/commands/workflow/summary.test.ts`, `.bkit/core/engine/ledgers/telemetry.test.ts` and `.bkit/core/engine/commands/workflow/ledgers.test.ts`. Existing parser and workflow callers are exercised by their affected suites; no production test stub replaces a local file boundary.
- [ ] **Unit — authored contracts:** Run `.bkit/core/engine/audits/workflows/question-option-format.test.ts`, `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`, `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` and `.bkit/core/engine/audits/repo/agent-wording.test.ts`. Include current affected workflow shape tests selected by the existing changed-tests mechanism; fix broken assertions with their source change.
- [ ] **Integration:** Run `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`. The built CLI writes actual temporary status/ledger files and produces the actual summary; inspect step, goal, attribution, per-question reason and current-run filtering. The real command/filesystem cases in existing `ledgers.test.ts` additionally assert append/query output and unchanged bytes after refusal.
- **Full Local Gate Suite:** The final rebuild/verification task requires the deepest declared `bkit:gate:static-unit-integration` through the build's existing locked runner, and `bkit check`. Each earlier group runs its normal workflow gate after the existing `bkit:generate` prerequisite and records each folder's passing instruction-meter result. This planning run has not run either suite.
- [ ] **Test Synchronization:** Preserve Task 10's explicit takeover of Task 9's competing-wording assertion. Update affected old-format fixtures for new pause/row output while keeping explicit legacy fixtures.
- [ ] **Build Configuration:** The existing `tsconfig.json` exclusion `**/*.test.ts` excludes both unit and integration tests from `dist/`; no test-only runtime dependency is added.
- [ ] **Installed footprint:** Build once, run the built CLI against a fresh scratch consumer, inspect all five host renderings, then upgrade an existing scratch shape and compare its project-owned rules bytes. No provider API or live account is needed to verify this payload contract.
- **Not applicable:** No E2E browser flow, external/deployed API, live model behavior, database migration, seed or smoke service is introduced. No `@live` claim is made for authored instruction checks.

**Planning evidence:** The earlier writer check reported zero problems, but the supplied `plan-generate-check.md` subsequently found a stray verification entry. This revision removes its task-like wording while preserving the required gate in the final runbook task. The reviewed-plan `tests plan-check --existence=refuse --ledger-rows` exited 0 with zero problems and zero existence findings: 12 tasks in groups of 5/5/2, with 18/13/2 planned tests and every task within 10 tests/3 files. The report is `docs/plans/202612/logs/1180-rules-one-decision/plan-update-check.md`. Narrative, Success Criteria and human-confirmation checkboxes remain unchanged; an added-line scan against local `dev`, including untracked artifacts, found no personal checkout prefixes. No build, install or machine test has run during this plan update.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** The build records proof for every applicable automated check above. This is advisory; Task 12's DONE WHEN contains the required static, unit, integration, build and installed-footprint outcomes.

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** Unticked boxes here do not block plan approval or delivery.

- [ ] **Recommendation provenance:** Inspect a new grill question, build pause item, design Decisions row and plan alternative. Each names its deciding step and names the goal when a goal decides.
- [ ] **Unattended Stop:** In a disposable local workflow fixture with ask:false, reach the existing tests/debug/exhausted-limit question that recommends Stop. Check its answer row, deciding step, handover and resumable run state. For publish=false build, check that no push was attempted.
- [ ] **Owner boundary:** Inspect an unresolved step-7 question and an assumed accept. The first stays open; the second remains assumed until an actual owner confirmation. No agent recommendation writes a test exception.
- [ ] **History and handoff:** Inspect related-decisions.md on a resumed design and plan re-review, then the final run summary. Readers receive complete query output, and the summary distinguishes this run's agent recommendations from owner decisions while old rows/files remain readable.
