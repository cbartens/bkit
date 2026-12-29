# Brief: group 1 — Engine records and shows settled questions; writer prompts share one rule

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
  - TASK 1: Let `bkit decisions record` write a settled-question row for `design.questions` and `plan.questions`, with required, checked evidence — done
  - TASK 2: List settled rows in `## Decisions Taken Without You`, and roll the plan run's rows up into the ship summary — done
  - TASK 3: Point the question rule at `Decision order`, and make the four writer prompts carry it as a shared clause — done
  - TASK 4: Teach both update prompts a `## Settled questions` input and an owner override of a settled answer — open
  - TASK 9: Rewrite Task 4's `prompts.md` scope-row selector in `question-option-format.test.ts` so it checks the 2-column Scope rows instead of the trailing model-fallback rows — open
- Group 2: Workflows settle before the summary and take overrides; docs and mirrors — next
  - TASK 5: Design Step 10 settles open questions by `Decision order` before the summary — open
  - TASK 6: Plan Step 7 settles open questions by `Decision order` before the summary — open
  - TASK 7: Take an owner override of a settled question through the existing `Owner answers` round — open
  - TASK 8: Update the docs, regenerate the CLI doc and render baselines, re-render every host's mirror, and rebuild `dist/` — open

## The work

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

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Rewrite Task 4's `prompts.md` scope-row selector in `question-option-format.test.ts` so it checks the 2-column Scope rows instead of the trailing model-fallback rows
  - **UPDATE:** `.bkit/core/engine/audits/workflows/question-option-format.test.ts`: select the 2-column Scope rows for `bkit-design-update` and `bkit-plan-update` in `.bkit/core/.bkit/prompts.md` (instead of `.filter((l) => l.startsWith(...)).at(-1)`, which matches the trailing 4-column model-fallback rows)
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it` checks the Scope rows of `.bkit/core/.bkit/prompts.md` for `## Settled questions` and override wording and passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it` fails on `.at(-1)` selecting the trailing model-fallback row in `.bkit/core/.bkit/prompts.md` instead of the 2-column Scope row

<!-- bkit:task 9 end -->

### Earlier tasks this group depends on

- TASK 3 (group 1, done): Point the question rule at `Decision order`, and make the four writer prompts carry it as a shared clause — `.bkit/core/.bkit/authoring.md`, `.bkit/instructions.md`, `.bkit/core/prompts/bkit-design-generate.md`, `.bkit/core/prompts/bkit-design-update.md`, `.bkit/core/prompts/bkit-plan-generate.md`, `.bkit/core/prompts/bkit-plan-update.md`

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Apply `## Settled questions` and override settled assumptions | `.bkit/core/prompts/bkit-design-update.md` | Read `.bkit/core/prompts/bkit-design-update.md` (step 9) and `.bkit/core/prompts/bkit-plan-update.md` (step 16) | `bkit-design-update.md` (`## Owner answers`), `bkit-plan-update.md` (`## Owner answers`) | EXTEND | Add `## Settled questions` handling beside the existing `## Owner answers` step in both update prompts and extend `## Owner answers` to replace settled assumptions. |
