# Brief: group 1 — Engine records and shows settled questions; writer prompts share one rule (tests)

Plan: Orchestrators settle open questions by Decision order before close Implementation Plan

## Why and what

### Context

`/bkit-design` and `/bkit-plan` currently close with open questions written by their document-writing subagents without running them through `.agents/rules.md` § `Decision order` (`#1180`), leaving questions that facts, established practice, the quality ladder or `Project Goals` already settle for the owner to answer manually. This plan makes the design and plan orchestrators settle `Decision order` steps 3–6 open questions with checked evidence before writing the summary, record each settled call as a `decision-answer` row surfaced under `## Decisions Taken Without You` (and rolled up into ship), and let the owner override any settled call through the existing post-close `Owner answers` round.

**Related Issues:**

- #1180 — Rules: one decision order for all agents, Project Goals break ties (closed) — https://github.com/cbartens/bkit/issues/1180
- #902 — Show every choice made without asking in each workflow's summary — https://github.com/cbartens/bkit/issues/902
- #904 — Question advisor: a fresh top-tier agent behind every owner question (superseded for the design and plan open-questions slice) — https://github.com/cbartens/bkit/issues/904
- #260 — Feature: Coordinate milestone workstreams with /bkit-manage — https://github.com/cbartens/bkit/issues/260

### Narrative

`/bkit-design` and `/bkit-plan` end with open questions that the document-writing subagents (`bkit-design-generate`, `bkit-design-update`, `bkit-plan-generate`, `bkit-plan-update`) write at the end of a long writing job. Many of those questions can be answered from the codebase, the project docs, the ledgers or official docs, and many more can be decided by best practice or the project's goals, yet nothing checks them before the run closes. `ask: false` does not reach them either, because closing open questions are not in `ASK_POINTS` (`.bkit/core/engine/shared/settings.ts:88-97`).

#1180 — Rules: one decision order for all agents, Project Goals break ties adds `Decision order` to `.agents/rules.md`. It is the one way every agent ranks options:

1. floors;
2. earlier decisions, as pointers that are checked again;
3. facts;
4. established practice;
5. the usability / maintainability / speed / cost ladder;
6. `Project Goals`;
7. otherwise open.

It also says only orchestrators decide. This issue applies that order to the open questions at the end of a design or plan run.

All five orchestrators run on the top model class (`claude-opus-5-5`, `gpt-6-astra`, `gemini-4-neon`, `cursor-grok-4.5-high`), so the design and plan orchestrators can do this themselves, with no extra question-advisor subagent.

After this change, the design orchestrator (in Step 10 — Summary) and the plan orchestrator (in Step 7 — Summary) run every open question through `Decision order` before `bkit workflows summary` writes the summary that the close step shows:

- A question that steps 3 to 6 decide is settled with its evidence. That is a fact (`file:line`, a `docs/decisions.jsonl` key that still holds today, or a fetched URL), established practice (a fetched URL of the framework's, runtime's or official docs), the ladder (`ladder:{rung}`) or a goal (`goal:{name}`). It leaves the open questions and becomes an assumption in the document, through one `bkit-design-update` / `bkit-plan-update` call per run.
- A question stays open when step 1 sends it to the owner (a major change, a change to what the task delivers, or anything that loosens security), or when no step decides it. It keeps the shared question shape with options, `Recommended` and `Default if unanswered`.
- Every settled question is written as one `decision-answer` row in the run's `status.jsonl` by `bkit decisions record` (the row type #902 added), and the summary lists it under `## Decisions Taken Without You`. Milestone coordination is moving to #260 — Feature: Coordinate milestone workstreams with /bkit-manage, so `/bkit-manage` and the owner read the settled calls from those rows and can override any of them.
- The owner overrides a settled call by answering it after close, through the same `Owner answers` round that already handles open-question answers (`bkit-design.md` Step 12 sub-step 8, `bkit-plan.md` Step 8 sub-step 8).

The writer subagents do not decide (`Recommend, do not decide`). `.bkit/core/.bkit/authoring.md` § Workflows Only, **Human questions** points at `Decision order`, and the four writer prompts carry it as a shared clause:

- a writer answers a question that a fact settles itself, citing the source;
- for every other question it gives the option the order picks as `Recommended`, names the step and the goal, and leaves it open for the orchestrator.

### Success Criteria

- Before the summary in `/bkit-design` and `/bkit-plan`, each open question that `Decision order` steps 3 to 6 decide is settled with its evidence and removed from the open questions; a question step 1 sends to the owner, or no step decides, stays open.
- `.bkit/core/.bkit/authoring.md` § Workflows Only, **Human questions** points at `Decision order`, and the four writer prompts carry the shared clause from `.bkit/instructions.md`: answer facts with their source, give every other question a `Recommended` option naming its step, and leave it open.
- Each settled question has exactly one `decision-answer` row with its evidence in the run's `status.jsonl`, and is listed with that evidence under `## Decisions Taken Without You` in the design or plan summary and in the later ship summary.
- `bkit decisions record` refuses a settled question that has no evidence, or whose evidence is none of a repo `{path}:{line}` that exists, a `docs/decisions.jsonl` key on disk, an `http(s)://` URL, `ladder:{rung}` naming one of the four rungs, or `goal:{name}` naming a goal under `## Project Goals` in `.agents/rules.md`, and writes nothing.
- The owner overrides a settled question after close through the existing `Owner answers` round, and the answer replaces the settled assumption in the canonical design or plan.

### Out of Scope

- The `Decision order` and `Decide or ask` rules themselves: #1180 — Rules: one decision order for all agents, Project Goals break ties.
- Build, debug and ship pauses. Top-tier orchestrators, `ask: false`, `Decide or ask` and the engine loop rules handle them.
- Design Step 3 — Grill.
- Cross-repo preference storage, and the `/bkit-manage` reader of settled rows. Both belong to #260 — Feature: Coordinate milestone workstreams with /bkit-manage.

## Where it fits

- Group 1: Engine records and shows settled questions; writer prompts share one rule — this group
  - TASK 1: Let `bkit decisions record` write a settled-question row for `design.questions` and `plan.questions`, with required, checked evidence — open
  - TASK 2: List settled rows in `## Decisions Taken Without You`, and roll the plan run's rows up into the ship summary — open
  - TASK 3: Point the question rule at `Decision order`, and make the four writer prompts carry it as a shared clause — open
  - TASK 4: Teach both update prompts a `## Settled questions` input and an owner override of a settled answer — open
- Group 2: Workflows settle before the summary and take overrides; docs and mirrors — next
  - TASK 5: Design Step 10 settles open questions by `Decision order` before the summary — open
  - TASK 6: Plan Step 7 settles open questions by `Decision order` before the summary — open
  - TASK 7: Take an owner override of a settled question through the existing `Owner answers` round — open
  - TASK 8: Update the docs, regenerate the CLI doc and render baselines, re-render every host's mirror, and rebuild `dist/` — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Let `bkit decisions record` write a settled-question row for `design.questions` and `plan.questions`, with required, checked evidence
  - **UPDATE:** `ASK_POINTS` in `.bkit/core/engine/shared/settings.ts`: a new `SETTLE_POINTS` list (`design.questions`, `plan.questions`) beside it and not part of it, so no `package.json` setting is added
  - **READ:** `askPoint` in `.bkit/core/engine/commands/workflow/counters.ts`: stays limited to `ASK_POINTS`, so `bkit counters` still refuses a settle point
  - **READ:** `hasNoProjectGoals` in `.bkit/core/engine/checks/tips/detect.ts`: how `## Project Goals` below `<!-- bkit:end -->` in `.agents/rules.md` strips HTML comments
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: the `record` verb accepts a settle point, requires `--evidence` for it (refused on an ask point), writes `why: "settled"`, `assumed: false` and `evidence`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: `--evidence` is one line and resolves to a `{path}:{line}` inside the repo whose file has that line, a key on disk in `docs/decisions.jsonl`, an `http://` / `https://` URL, `ladder:{rung}` with `{rung}` one of `usability`, `maintainability`, `speed`, `cost`, or `goal:{name}` with `{name}` the bold name of a bullet under `## Project Goals` in `.agents/rules.md`; anything else exits 2 with nothing written
  - **UPDATE:** `DecisionRecordRow` in `.bkit/core/engine/ledgers/status.ts`: optional `evidence`, and `why` documented with `settled`
  - **READ:** `docs/architecture.md`: § Package boundaries and § Knowledge / Decisions JSONL Ledgers
  - **READ:** `docs/technology.md`: § Stack and § Conventions
  - **READ:** `docs/security.md`: § Input validation (CLI flags and repo-relative path boundaries)
  - **READ:** `docs/data-schema.md`: § Checkout records (`Status decision-answer` contract)
  - **READ:** `docs/testing.md`: § Where tests live and § Test data
  - **DEPENDS ON:** none
  - **DONE WHEN:** `bkit decisions record --workflow=plan --point=plan.questions --question=... --chose=... --reason=... --evidence=...` appends one row with `why` `settled` and `evidence`; the same call without `--evidence`, or with `goal:` naming no goal, exits 2 and writes nothing; `bkit counters max --point=plan.questions` still exits 2
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `writes a settled row with its evidence for plan.questions and design.questions` fails on `unknown point plan.questions`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `refuses a settle point with no --evidence, or evidence naming no repo line, decision key, URL, rung or goal, and writes nothing` fails on the point being refused before the evidence is checked
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `accepts goal: evidence only for a goal under Project Goals` fails on `goal:` evidence being refused as an unknown form

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** List settled rows in `## Decisions Taken Without You`, and roll the plan run's rows up into the ship summary
  - **UPDATE:** `choiceLine` in `.bkit/core/engine/commands/workflow/summary.ts`: a settle-point row reads `settled as {chose} — {reason}; evidence {evidence} (settled, {runtime}).` and says that an answer after close overrides it
  - **READ:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: a settled row adds no `CONCERNS` reason
  - **UPDATE:** `summaryVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: ship's `featureRows` filter takes `plan` rows beside `design`, `build` and `debug`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** a design or plan summary with a settled row lists it with its evidence and keeps a PASS verdict; a ship summary lists an earlier plan run's settled row
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `renders a settled-question row with its evidence and keeps a PASS run at PASS` fails on the row rendering as `taken as` with no evidence
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `ship rolls up the settled-question rows of an earlier plan run` fails on the plan row being left out of `## Decisions Taken Without You`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Point the question rule at `Decision order`, and make the four writer prompts carry it as a shared clause
  - **UPDATE:** `.bkit/core/.bkit/authoring.md`: § Workflows Only, **Human questions** gains a sub-bullet: run each open question through `Decision order` (`.agents/rules.md`); a writer answers one a fact settles (step 3) itself and cites the source; for every other question it gives the option the order picks as `Recommended`, naming the step and the goal, and leaves the question open, because only the orchestrator settles it
  - **UPDATE:** `.bkit/instructions.md`: § Clauses gains the clause `open-questions-decision-order` (`prompt: where-used`) with that rule's sentence
  - **UPDATE:** `.bkit/core/prompts/bkit-design-generate.md`: carries the clause next to the plain-English open-question line
  - **UPDATE:** `.bkit/core/prompts/bkit-design-update.md`: carries the clause next to the plain-English open-question line
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-generate.md`: carries the clause next to the plain-English open-question line
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-update.md`: carries the clause next to the plain-English open-question line
  - **DEPENDS ON:** none
  - **DONE WHEN:** `pnpm instructions:show open-questions-decision-order` names the four prompts as carriers; `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports no change left to sync; `.bkit/core/engine/tools/instructions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `the shared shape runs open questions through Decision order, and the four writer prompts carry the rule` fails on neither `authoring.md` nor the four writer prompts carrying the writer-vs-orchestrator `Decision order` open-question settling rule

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Teach both update prompts a `## Settled questions` input and an owner override of a settled answer
  - **UPDATE:** `.bkit/core/prompts/bkit-design-update.md`: a Process step beside step 9 (`## Owner answers`) makes each `## Settled questions` entry one `CRITICAL` item: remove the question from `Risks & Open Questions` and add a plain assumption bullet there with the answer, its `Step:`, its `Evidence:` and "an owner answer overrides it"; step 9 also replaces such an assumption when an owner answer targets it
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-update.md`: the same beside step 16, under `Open Questions & Assumptions`
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the `bkit-design-update` and `bkit-plan-update` rows name the `## Settled questions` input and the override
  - **DEPENDS ON:** 3
  - **DONE WHEN:** both prompts hold a `## Settled questions` step and an override clause in their `## Owner answers` step, and `.bkit/core/.bkit/prompts.md` names both
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it` fails on neither prompt reading a `## Settled questions` input

<!-- bkit:task 4 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `decisions record` writes a settled row with its evidence for `plan.questions` and `design.questions`, including `ladder:` and `goal:` evidence | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| `decisions record` refuses a settle point with no evidence, evidence that resolves to nothing, an unknown rung or a goal not under `## Project Goals`, and writes nothing | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| The summary renders a settled row with its evidence and keeps a PASS run at PASS | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 2 |
| Ship rolls up the settled rows of an earlier plan run | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `authoring.md` § Human questions and the four writer prompts point at `Decision order` | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | 3 |
| The update prompts turn a `## Settled questions` entry into an assumption citing its evidence, and an owner answer overrides it | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | 4 |
