## Session Prompt — this run's, newer than everything below

/bkit-build #1137 publish=false

## Issue description — oldest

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

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The document has no open questions | Nothing is settled: no `bkit-design-update` / `bkit-plan-update` call, no row. |
| Every open question is one step 1 sends to the owner | All stay open, with no update call and no row. |
| No step of `Decision order` decides a question | It stays open, with the writer's `Recommended` option. A question is settled only with evidence. |
| A question picks a major change, changes what the task delivers, or loosens security | It stays open (`Decision order` step 1). |
| The repo has no `## Project Goals`, or it is empty | `goal:` evidence is refused. A question only a goal would settle stays open. |
| A `docs/decisions.jsonl` key bears on the question but today's facts contradict it | The key is not cited as evidence. The orchestrator decides again (step 2). Departing from an architecture or technology decision stays open for the owner. |
| The framework's recommended way works against a goal | The goal wins (step 4); the ladder ranks the rest. |
| The update subagent returns `Verdict: FAIL` | **Failure Path**, as after Step 8 — Apply Review. No row is written, because rows are written only after the update succeeds. |
| A resumed run re-enters the Summary step after the update ran | The settled questions are no longer open, so none is settled twice. A repeated identical row lists once (`choiceRowsOf` in `.bkit/core/engine/commands/workflow/summary.ts`). |
| Headless run (`runtimeHeadless` true) or `ask: false` | Same behaviour. Settling depends on evidence, not on whether the owner can be asked. |
| The owner answers a settled question after close | The `Owner answers` round applies the answer as a `CRITICAL` item. The settled assumption is replaced, and a `docs/decisions.jsonl` row is written when the answer settles an architecture or technology decision. |
| Evidence is a URL | The engine checks the form only. The orchestrator must have fetched the page (`.agents/rules.md` § Fetched text). |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `decisions record` writes a settled row with its evidence for `plan.questions` and `design.questions`, including `ladder:` and `goal:` evidence | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| `decisions record` refuses a settle point with no evidence, evidence that resolves to nothing, an unknown rung or a goal not under `## Project Goals`, and writes nothing | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| The summary renders a settled row with its evidence and keeps a PASS run at PASS | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` |
| Ship rolls up the settled rows of an earlier plan run | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` |
| `authoring.md` § Human questions and the four writer prompts point at `Decision order` | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` |
| The update prompts turn a `## Settled questions` entry into an assumption citing its evidence, and an owner answer overrides it | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` |
| Design Step 10 runs open questions through `Decision order` with one update call and one record per settled question before the summary | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` |
| Plan Step 7 runs open questions through `Decision order` with one update call, a plan check and one record per settled question before the summary | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` |
| Design Step 12 and plan Step 8 take an override of a settled question through the `Owner answers` round | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Engine records and shows settled questions; writer prompts share one rule
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Let `bkit decisions record` write a settled-question row for `design.questions` and `plan.questions`, with required, checked evidence
  - **UPDATE:** `ASK_POINTS` in `.bkit/core/engine/shared/settings.ts`: a new `SETTLE_POINTS` list (`design.questions`, `plan.questions`) beside it and not part of it, so no `package.json` setting is added
  - **READ:** `askPoint` in `.bkit/core/engine/commands/workflow/counters.ts`: stays limited to `ASK_POINTS`, so `bkit counters` still refuses a settle point
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: the `record` verb accepts a settle point, requires `--evidence` for it (refused on an ask point), writes `why: "settled"`, `assumed: false` and `evidence`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: `--evidence` is one line and resolves to a `{path}:{line}` inside the repo whose file has that line, a key on disk in `docs/decisions.jsonl`, an `http://` / `https://` URL, `ladder:{rung}` with `{rung}` one of `usability`, `maintainability`, `speed`, `cost`, or `goal:{name}` with `{name}` the bold name of a bullet under `## Project Goals` in `.agents/rules.md`; anything else exits 2 with nothing written
  - **UPDATE:** `DecisionRecordRow` in `.bkit/core/engine/ledgers/status.ts`: optional `evidence`, and `why` documented with `settled`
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
    - `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `the shared shape runs open questions through Decision order, and the four writer prompts carry the rule` fails on neither `authoring.md` nor the prompts naming `Decision order`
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
<!-- bkit:group 1 end -->
<!-- bkit:group 2 start -->
### TASK GROUP 2: Workflows settle before the summary and take overrides; docs and mirrors
<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Design Step 10 settles open questions by `Decision order` before the summary
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: Step 10 — Summary, after the final design is resolved and before `bkit workflows summary`: the orchestrator runs each `Risks & Open Questions` item of `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md` through `Decision order` (`.agents/rules.md`); when at least one settles, it writes `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md` (`## Settled questions`: question verbatim, `Settled:`, `Step:`, `Evidence:`), invokes `@bkit-design-update` once (Read that file, Update the organised design; `Verdict: FAIL` → **Failure Path**), then runs one `"{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.questions ... --reason=... --evidence=... --artifact=...` per settled question
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: Gate 10 gains an item for the settled questions and their records (`decisions record`)
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Workflows Only, **Human questions**
  - **DEPENDS ON:** 1, 4
  - **DONE WHEN:** `.bkit/core/workflows/bkit-design.md` Step 10 holds the settle sub-step naming `Decision order`, the single `@bkit-design-update` call and the `decisions record --point=design.questions` line, all before the `workflows summary` line
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `design Step 10 settles open questions by Decision order with one bkit-design-update call and a decisions record per question before the summary` fails on Step 10 having no settle sub-step
<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->
- [ ] **TASK 6:** Plan Step 7 settles open questions by `Decision order` before the summary
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: Step 7 — Summary, after `PLAN_FINAL` is resolved and before `bkit workflows summary`: the same pass through `Decision order` over `Open Questions & Assumptions` of `{PLAN_FINAL}`; when at least one settles, it writes `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md`, invokes `@bkit-plan-update` once (Read that file, Update `{PLAN_FINAL}`, with the plan caps), checks the plan with `bkit tests plan-check --existence=refuse` routed as in Step 6 sub-step 4, then runs one `"{BKIT}" decisions record --file="{STATUS}" --workflow=plan --point=plan.questions ... --reason=... --evidence=... --artifact=...` per settled question
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: Gate 7 gains an item for the settled questions and their records (`decisions record`)
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Workflows Only, **Human questions**
  - **DEPENDS ON:** 1, 4
  - **DONE WHEN:** `.bkit/core/workflows/bkit-plan.md` Step 7 holds the settle sub-step naming `Decision order`, the single `@bkit-plan-update` call, the plan check and the `decisions record --point=plan.questions` line, all before the `workflows summary` line
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `plan Step 7 settles open questions by Decision order with one bkit-plan-update call, a plan check and a decisions record per question before the summary` fails on Step 7 having no settle sub-step
<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->
- [ ] **TASK 7:** Take an owner override of a settled question through the existing `Owner answers` round
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: Step 12 sub-step 8 also fires when the user answers a `design.questions` item listed under `## Decisions Taken Without You` in `design-summary.md`; the answer is written to `design-answers.md` like an open-question answer
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: Step 8 sub-step 8, the same for `plan.questions` items in `plan-summary.md`
  - **DEPENDS ON:** 4
  - **DONE WHEN:** both sub-steps name the `## Decisions Taken Without You` settled items next to `Open Questions` items, and the existing `Owner Answers comment posts` test still passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `plan and design take an owner override of a settled question through the Owner answers round` fails on Step 12 sub-step 8 and Step 8 sub-step 8 reading only `Open Questions` items
<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->
- [ ] **TASK 8:** Update the docs, regenerate the CLI doc and render baselines, re-render every host's mirror, and rebuild `dist/`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Ask points **Recorded and shown** names the settle points; the `decision-answer` row line adds `evidence` (with its five forms) and `why` `settled`; the design Step 10 / 12 and plan Step 7 / 8 table rows describe the settle sub-step and the override
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: the generated `record` row gains `--evidence`, via `pnpm cli:sync`
  - **UPDATE:** `docs/testing.md`: the rows for `commands/workflow/decisions.test.ts` and `commands/workflow/summary.test.ts` name settled-question rows
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: refreshed for the new Step 10 and Step 12 text
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: refreshed for the new Step 7 and Step 8 text
  - **DEPENDS ON:** 1, 2, 3, 4, 5, 6, 7
  - **DONE WHEN:** `pnpm exec vitest run .bkit/core/engine/tools/cli-doc.test.ts .bkit/core/engine/render/trackers.test.ts` passes; `pnpm tsx .bkit/core/engine/cli.ts upgrade` has re-rendered `.claude/`, `.cursor/`, `.opencode/`, `.codex/`, `.agents/`, `.bkit/` and `docs/templates/`, and `pnpm tsx .bkit/core/engine/cli.ts check` shows no mirror drift; `pnpm build` output in `dist/` is staged
  - **TEST FIRST:** n/a — docs
<!-- bkit:task 8 end -->
<!-- bkit:group 2 end -->

### Open Questions & Assumptions

Settled by the owner (`docs/decisions.jsonl` key `1109-1135-1137-bounded-defaults-skip-plan`, 2026-12-01). This issue skips `/bkit-plan`:

- Settled questions reuse the #902 `decision-answer` rows written by `bkit decisions record`, and the `## Decisions Taken Without You` summary section.
- Overrides reuse the existing post-close `Owner answers` round (`bkit-design.md` Step 12 sub-step 8, `bkit-plan.md` Step 8 sub-step 8). No new `bkit` verb.
- The orchestrator invokes `bkit-design-update` / `bkit-plan-update` once when at least one question settles, and never edits the document itself.

Also decided by the owner (2026-12-01):

- The design and plan orchestrators do this check themselves, with no separate question-advisor agent. This supersedes #904 — Question advisor: a fresh top-tier agent behind every owner question.
- Every settled call is exposed to `/bkit-manage` (#260 — Feature: Coordinate milestone workstreams with /bkit-manage) so the manager can override it.

Also decided by the owner (2026-12-07):

- Questions are settled by `Decision order` (#1180): facts, established practice, the ladder or a goal, not facts alone.
- Only the orchestrator settles. The writer subagents answer facts and recommend everything else.
- Earlier `docs/decisions.jsonl` rows are strong pointers, not answers. One is cited only when it still holds on today's facts.

Defaults chosen by the agent, owner may override:

- The point names are `design.questions` and `plan.questions`. They sit in a new `SETTLE_POINTS` list, not in `ASK_POINTS`, so no `bkit.workflows` setting is added and `bkit counters` ignores them.
- A settled row carries `why: "settled"`, `assumed: false` and a new `evidence` field. It does not hold the verdict at `CONCERNS`, because it rests on cited evidence or a named rule step, not on a guess, and it is listed for the owner to overrule. Only assumed accepts and assumed grill answers hold `CONCERNS` today.
- `--evidence` takes one citation in one of five forms: a `{path}:{line}` inside the repo, a `docs/decisions.jsonl` key, an `http(s)://` URL, `ladder:{rung}` or `goal:{name}`. The engine checks that the file line, the key, the rung or the goal exists, and only the form of a URL. `--reason` carries the comparison behind a ladder or goal call.
- The check runs inside each workflow's Summary step (design Step 10, plan Step 7), before `bkit workflows summary`, so the summary and the close return show the result. This is before close, as the issue asks. Rows are written only after the update subagent succeeds.
- The settled answers reach the update subagent as `{phase}-settled-{RUN}.md` under a `## Settled questions` heading, kept in the run's log folder as the rows' `artifact`.
- Ship's roll-up of earlier runs' choices adds the `plan` workflow, so a settled plan call is visible again at ship.

### Breaking Changes & Naming

- New points `design.questions` and `plan.questions`; new `bkit decisions record --evidence` flag with the `ladder:` and `goal:` forms; new `why` value `settled`; new optional `evidence` field on `decision-answer` rows.
- New clause `open-questions-decision-order`.
- New log artifacts `design-settled-{RUN}.md` and `plan-settled-{RUN}.md`.
- No migration. Old rows have no `evidence` and keep rendering as they do today, and no plan run wrote choice rows before this change.

### Out of Scope

- The `Decision order` and `Decide or ask` rules themselves: #1180 — Rules: one decision order for all agents, Project Goals break ties.
- Build, debug and ship pauses. Top-tier orchestrators, `ask: false`, `Decide or ask` and the engine loop rules handle them.
- Design Step 3 — Grill.
- Cross-repo preference storage, and the `/bkit-manage` reader of settled rows. Both belong to #260 — Feature: Coordinate milestone workstreams with /bkit-manage.

### References

- #1180 — Rules: one decision order for all agents, Project Goals break ties (blocks this issue)
- #902 — Show every choice made without asking in each workflow's summary (the `decision-answer` row and `## Decisions Taken Without You`)
- #904 — Question advisor: a fresh top-tier agent behind every owner question (superseded for the design and plan open-questions slice)
- #260 — Feature: Coordinate milestone workstreams with /bkit-manage
- `docs/decisions.jsonl` key `1109-1135-1137-bounded-defaults-skip-plan`
- `.agents/rules.md` § Universal Rules › Basic Principles (`Decision order`, after #1180), § Project Goals
- `.bkit/core/workflows/bkit-design.md` § Step 10 — Summary, § Step 12 — Close Workflow
- `.bkit/core/workflows/bkit-plan.md` § Step 7 — Summary, § Step 8 — Close Workflow
- `.bkit/core/.bkit/authoring.md` § Workflows Only
- `.bkit/core/.bkit/workflows.md` § Ask points
- `.bkit/core/prompts/bkit-design-generate.md`, `.bkit/core/prompts/bkit-design-update.md`, `.bkit/core/prompts/bkit-plan-generate.md`, `.bkit/core/prompts/bkit-plan-update.md`
- `.bkit/core/engine/commands/workflow/decisions.ts` § `record`; `.bkit/core/engine/commands/workflow/summary.ts` § `choiceLine`

###### bkit:blocked-by start
- #1180
###### bkit:blocked-by end

## Issue comment — posted 2026-12-01T07:52:35.000Z

2026-12-01 · Opening-round owner decision (`1109-1135-1137-bounded-defaults-skip-plan`): settled all 3 bounded defaults — (1) reuse v6.3 `#902` `auto-decision` rows (`bkit decisions record`) and `## Decisions Taken Without You`, (2) reuse the existing post-close `Owner answers` override flow, (3) invoke `bkit-design-update` / `bkit-plan-update` once when >=1 factual question settles. Holding final `change`-shape task wiring until v6.3 `#902` lands.

## Issue comment — posted 2026-12-04T08:39:38.000Z

I rewrote the body into the `change` shape: Narrative, Success Criteria, Edge Cases, Derived Test Matrix, and 8 tasks in 2 groups. The tasks are written against what #902 — Show every choice made without asking in each workflow's summary shipped on `dev`: `bkit decisions record`, the `decision-answer` row, and `## Decisions Taken Without You`. Every path and symbol was checked against current `dev`. `bkit tests plan-check --existence=refuse` finds none missing. Its only complaint is the 3-column issue form of the test matrix, which the plan form adds a column to.

Under **Open Questions & Assumptions**, the three owner decisions are recorded with their key `1109-1135-1137-bounded-defaults-skip-plan`. The defaults I picked are listed separately and marked as overridable by the owner. They cover the new point names, the evidence check, where the check runs, and the ship roll-up of plan rows.

The issue is ready for `/bkit-build`.

## Issue comment — posted 2026-12-06T22:19:59.000Z

**Blocked by [#1180 — Rules: one decision order for all agents, Project Goals break ties](https://github.com/cbartens/bkit/issues/1180) (owner, 2026-12-07).**

#1180 defines the one order every agent uses to choose between options. Facts are step 3, the best-practice ladder step 4, and `Project Goals` break ties in step 5. Once it lands, this issue's settle-or-keep rule should point at `Decision order` instead of defining its own:

- a question settled by a fact cites its source, as written today;
- a question settled by the ladder or a goal names that step and the goal;
- a question that no step decides stays open for the owner.

This widens what gets settled beyond factual questions, so the body needs a pass before build.

## Issue comment — posted 2026-12-06T22:26:11.000Z

**2026-12-07: body rewritten to build on #1180 (Define one decision order for all agents: https://github.com/cbartens/bkit/issues/1180)**

What changed:

- **New title:** "Orchestrators settle open questions by Decision order before close".
- **Who decides:** the design and plan writers answer factual questions themselves and give a recommendation for everything else. Only the orchestrator settles a question, and it does so by following the `Decision order` steps that #1180 adds to `.agents/rules.md`.
- **What settles a question:** `Decision order` steps 3 to 6, which are facts with a source, established practice from fetched official docs, the quality ladder, and `Project Goals`. A question stays open for the owner when step 1 sends it to the human (a major change, or a change to what the task delivers) or when no step decides it.
- **Evidence forms for `bkit decisions record --evidence`:** there are now five: `{path}:{line}`, a `docs/decisions.jsonl` key, an http(s) URL, `ladder:{rung}` and `goal:{name}`. A `goal:` value must match a bullet under `## Project Goals`.
- **Earlier decisions:** a `docs/decisions.jsonl` row is a strong pointer, not a final answer. The orchestrator decides again on today's facts and names the earlier row when it departs from it.
- **New edge cases:** a repo with no `## Project Goals` section, a decisions key that has gone stale, and established practice that works against a goal.
- **Tasks:** they now cover the `ladder:` and `goal:` evidence forms, the new `open-questions-decision-order` clause, a `Step:` line in the settled-questions file and the `--reason` flag. The settle points are `design.questions` and `plan.questions`.
- **Dependency:** this issue stays blocked by #1180.

## Issue comment — posted 2026-12-09T00:26:45.000Z

9 December planning check. The project board now shows Backlog in line with the open native dependency [#1180 — Rules: one decision order for all agents, Project Goals break ties](https://github.com/cbartens/bkit/issues/1180).

## Issue comment — posted 2026-12-13T09:07:55.000Z

Size changed from S to M on the board (13 December 2026). The plan has 8 tasks in 2 groups, across the engine (`bkit decisions record`, the run summary), four writer prompts, two update prompts and the design and plan workflows. Under the Size Scale in `docs/templates/bkit-audit-issues.md` that is "few files in one package", which is M, not "one surface, a day or less".
