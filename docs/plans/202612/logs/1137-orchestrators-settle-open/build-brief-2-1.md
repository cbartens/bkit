# Brief: group 2 — Workflows settle before the summary and take overrides; docs and mirrors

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

- Group 1: Engine records and shows settled questions; writer prompts share one rule — done
  - TASK 1: Let `bkit decisions record` write a settled-question row for `design.questions` and `plan.questions`, with required, checked evidence — done
  - TASK 2: List settled rows in `## Decisions Taken Without You`, and roll the plan run's rows up into the ship summary — done
  - TASK 3: Point the question rule at `Decision order`, and make the four writer prompts carry it as a shared clause — done
  - TASK 4: Teach both update prompts a `## Settled questions` input and an owner override of a settled answer — done
  - TASK 9: Rewrite Task 4's `prompts.md` scope-row selector in `question-option-format.test.ts` so it checks the 2-column Scope rows instead of the trailing model-fallback rows — done
- Group 2: Workflows settle before the summary and take overrides; docs and mirrors — this group
  - TASK 5: Design Step 10 settles open questions by `Decision order` before the summary — open
  - TASK 6: Plan Step 7 settles open questions by `Decision order` before the summary — open
  - TASK 7: Take an owner override of a settled question through the existing `Owner answers` round — open
  - TASK 8: Update the docs, regenerate the CLI doc and render baselines, re-render every host's mirror, and rebuild `dist/` — open

## The work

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
  - **READ:** `docs/architecture.md`: § File placement (canonical sources, host mirrors and compiled `dist/`)
  - **READ:** `docs/technology.md`: § Build & Output and § Conventions
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Ask points **Recorded and shown** names the settle points; the `decision-answer` row line adds `evidence` (with its five forms) and `why` `settled`; the design Step 10 / 12 and plan Step 7 / 8 table rows describe the settle sub-step and the override
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: the generated `record` row gains `--evidence`, via `pnpm cli:sync`
  - **UPDATE:** `docs/data-schema.md`: § Checkout records documents optional `evidence` and `why` `settled` on `Status decision-answer` rows
  - **UPDATE:** `docs/testing.md`: the rows for `commands/workflow/decisions.test.ts` and `commands/workflow/summary.test.ts` name settled-question rows
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: refreshed for the new Step 10 and Step 12 text
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: refreshed for the new Step 7 and Step 8 text
  - **DEPENDS ON:** 1, 2, 3, 4, 5, 6, 7
  - **DONE WHEN:** `pnpm exec vitest run .bkit/core/engine/tools/cli-doc.test.ts .bkit/core/engine/render/trackers.test.ts` passes; `pnpm tsx .bkit/core/engine/cli.ts upgrade` has re-rendered `.claude/`, `.cursor/`, `.opencode/`, `.codex/`, `.agents/`, `.bkit/` and `docs/templates/`, and `pnpm tsx .bkit/core/engine/cli.ts check` shows no mirror drift; `pnpm build` output in `dist/` is staged
  - **TEST FIRST:** n/a — docs

<!-- bkit:task 8 end -->

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Let `bkit decisions record` write a settled-question row for `design.questions` and `plan.questions`, with required, checked evidence — `.bkit/core/engine/shared/settings.ts`, `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/engine/ledgers/status.ts`
- TASK 2 (group 1, done): List settled rows in `## Decisions Taken Without You`, and roll the plan run's rows up into the ship summary — `.bkit/core/engine/commands/workflow/summary.ts`, `.bkit/core/engine/commands/workflow/workflows.ts`
- TASK 3 (group 1, done): Point the question rule at `Decision order`, and make the four writer prompts carry it as a shared clause — `.bkit/core/.bkit/authoring.md`, `.bkit/instructions.md`, `.bkit/core/prompts/bkit-design-generate.md`, `.bkit/core/prompts/bkit-design-update.md`, `.bkit/core/prompts/bkit-plan-generate.md`, `.bkit/core/prompts/bkit-plan-update.md`
- TASK 4 (group 1, done): Teach both update prompts a `## Settled questions` input and an owner override of a settled answer — `.bkit/core/prompts/bkit-design-update.md`, `.bkit/core/prompts/bkit-plan-update.md`, `.bkit/core/.bkit/prompts.md`

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Settle open questions before summary and accept post-close overrides | `.bkit/core/workflows/bkit-design.md` | Read `bkit-design.md` Steps 10 and 12, `bkit-plan.md` Steps 7 and 8 | `bkit-design.md` (Step 10, Step 12 sub-step 8), `bkit-plan.md` (Step 7, Step 8 sub-step 8) | EXTEND | Add the `Decision order` settle sub-step before `workflows summary` in design Step 10 and plan Step 7, and extend the existing post-close `Owner answers` sub-steps to cover `design.questions` / `plan.questions` items under `## Decisions Taken Without You`. |
