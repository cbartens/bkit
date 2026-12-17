# Orchestrators settle open questions by Decision order before close Implementation Plan

## Context

`/bkit-design` and `/bkit-plan` currently close with open questions written by their document-writing subagents without running them through `.agents/rules.md` § `Decision order` (`#1180`), leaving questions that facts, established practice, the quality ladder or `Project Goals` already settle for the owner to answer manually. This plan makes the design and plan orchestrators settle `Decision order` steps 3–6 open questions with checked evidence before writing the summary, record each settled call as a `decision-answer` row surfaced under `## Decisions Taken Without You` (and rolled up into ship), and let the owner override any settled call through the existing post-close `Owner answers` round.

**Related Issues:**

- #1180 — Rules: one decision order for all agents, Project Goals break ties (closed) — https://github.com/cbartens/bkit/issues/1180
- #902 — Show every choice made without asking in each workflow's summary — https://github.com/cbartens/bkit/issues/902
- #904 — Question advisor: a fresh top-tier agent behind every owner question (superseded for the design and plan open-questions slice) — https://github.com/cbartens/bkit/issues/904
- #260 — Feature: Coordinate milestone workstreams with /bkit-manage — https://github.com/cbartens/bkit/issues/260

## Narrative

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

## Success Criteria

- Before the summary in `/bkit-design` and `/bkit-plan`, each open question that `Decision order` steps 3 to 6 decide is settled with its evidence and removed from the open questions; a question step 1 sends to the owner, or no step decides, stays open.
- `.bkit/core/.bkit/authoring.md` § Workflows Only, **Human questions** points at `Decision order`, and the four writer prompts carry the shared clause from `.bkit/instructions.md`: answer facts with their source, give every other question a `Recommended` option naming its step, and leave it open.
- Each settled question has exactly one `decision-answer` row with its evidence in the run's `status.jsonl`, and is listed with that evidence under `## Decisions Taken Without You` in the design or plan summary and in the later ship summary.
- `bkit decisions record` refuses a settled question that has no evidence, or whose evidence is none of a repo `{path}:{line}` that exists, a `docs/decisions.jsonl` key on disk, an `http(s)://` URL, `ladder:{rung}` naming one of the four rungs, or `goal:{name}` naming a goal under `## Project Goals` in `.agents/rules.md`, and writes nothing.
- The owner overrides a settled question after close through the existing `Owner answers` round, and the answer replaces the settled assumption in the canonical design or plan.

## Edge Cases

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

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `decisions record` writes a settled row with its evidence for `plan.questions` and `design.questions`, including `ladder:` and `goal:` evidence | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| `decisions record` refuses a settle point with no evidence, evidence that resolves to nothing, an unknown rung or a goal not under `## Project Goals`, and writes nothing | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| The summary renders a settled row with its evidence and keeps a PASS run at PASS | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 2 |
| Ship rolls up the settled rows of an earlier plan run | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `authoring.md` § Human questions and the four writer prompts point at `Decision order` | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | 3 |
| The update prompts turn a `## Settled questions` entry into an assumption citing its evidence, and an owner answer overrides it | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | 4 |
| the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | 9 |
| Design Step 10 runs open questions through `Decision order` with one update call and one record per settled question before the summary | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| Plan Step 7 runs open questions through `Decision order` with one update call, a plan check and one record per settled question before the summary | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |
| Design Step 12 and plan Step 8 take an override of a settled question through the `Owner answers` round | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |
| design Step 10 settles open questions by Decision order with one bkit-design-update call and a decisions record per question before the summary | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 12 |
| plan Step 7 settles open questions by Decision order with one bkit-plan-update call, a plan check and a decisions record per question before the summary | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 12 |
| design Step 10 and plan Step 7 pass settled questions to decisions record via a file rather than double-quoted shell placeholders | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 10 |
| records settled rows from a settled-questions file holding backticks, dollar expansions and double quotes without shell interpolation | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 10 |
| refuses http(s):// --evidence URLs with embedded credentials or whitespace and redacts credentials from the error | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 11 |
| refuses settled-questions files with subheadings or an empty section instead of silently exiting 0 | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 13 |
| refuses SUPERSEDED docs/decisions.jsonl keys as settle-point evidence after folding | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 14 |
| redacts embedded credentials on triple-slash http(s):// --evidence URLs and refuses empty userinfo | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 15 |
| refuses empty or directory --from-settled paths with exit 2 instead of throwing EISDIR | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 16 |
| refuses http(s):// --evidence URLs with credential query or fragment parameters and redacts their values from errors | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 17 |

## Breaking Changes & Naming

- New points `design.questions` and `plan.questions`; new `bkit decisions record --evidence` flag with the `ladder:` and `goal:` forms; new `why` value `settled`; new optional `evidence` field on `decision-answer` rows.
- New clause `open-questions-decision-order`.
- New log artifacts `design-settled-{RUN}.md` and `plan-settled-{RUN}.md`.
- No migration. Old rows have no `evidence` and keep rendering as they do today, and no plan run wrote choice rows before this change.

## Open Questions & Assumptions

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

## Out of Scope

- The `Decision order` and `Decide or ask` rules themselves: #1180 — Rules: one decision order for all agents, Project Goals break ties.
- Build, debug and ship pauses. Top-tier orchestrators, `ask: false`, `Decide or ask` and the engine loop rules handle them.
- Design Step 3 — Grill.
- Cross-repo preference storage, and the `/bkit-manage` reader of settled rows. Both belong to #260 — Feature: Coordinate milestone workstreams with /bkit-manage.

## Alternative Approaches & Recommendations

1. **Smallest approach (taken — settled by earlier owner decisions `1109-1135-1137-bounded-defaults-skip-plan` on 2026-12-01 and 2026-12-07; Decision order step 2):** Have the design and plan orchestrators run open questions through `Decision order` themselves right before `bkit workflows summary`, reuse the existing `bkit decisions record` command and `decision-answer` row (adding `SETTLE_POINTS` and `--evidence` validation), reuse `bkit-design-update` / `bkit-plan-update` once per run to rewrite settled questions into assumptions, and reuse the existing post-close `Owner answers` round for overrides. Leaves out a separate question-advisor subagent, any new `bkit` verb, and any `package.json` `bkit.workflows` setting, giving up per-point `ask` toggles in exchange for zero new moving parts and always-on evidence-backed settling.
2. **Dedicated question-advisor subagent (rejected — Decision order step 2, superseded #904 by owner decision on 2026-12-01):** Spawn a separate top-tier subagent behind every owner question. Rejected because all five orchestrators already run on the top model class and adding a subagent adds latency, token overhead, and another prompt surface without better judgement.
3. **Facts-only settling without `Decision order` (rejected — Decision order step 2, owner decision on 2026-12-07):** Settle only factual questions (step 3) and leave established practice, quality-ladder and `Project Goals` calls open. Rejected because #1180 defines one unified `Decision order` for all agents and steps 3–6 all produce verifiable evidence or named rule steps that the owner can override after close.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § File placement, § Knowledge / Decisions JSONL Ledgers | covered | None. Follow existing command/ledger boundaries and mirror/dist placement (`READ` in Tasks 1 and 8). |
| technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None. Follow TypeScript ESM, Vitest naming, canonical-source-to-mirror and `dist/` build conventions (`READ` in Tasks 1 and 8). |
| security | `docs/security.md` | yes | `docs/security.md` § Input validation, § Untrusted Content & Prompt Injection | covered | None. Validate `--evidence` repo-relative paths inside the repo boundary and single-line CLI flags (`READ` in Task 1). |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Stack, § Where tests live, § Test data, § Key test files (lines 802, 978) | covered | Update `commands/workflow/decisions.test.ts` and `commands/workflow/summary.test.ts` scope rows to cover settled-question rows (`READ` in Task 1, `UPDATE` in Task 8). |
| data-schema | `docs/data-schema.md` | yes | `docs/data-schema.md` § Checkout records (line 43) | partial | `Status decision-answer` documents `step` and `goal`, not optional `evidence` or `why: "settled"`. `READ` in Task 1 and `UPDATE` in Task 8. |
| capabilities | `docs/capabilities.md` | yes | `docs/capabilities.md` § Register, § Architecture — modules | covered | None. Confirmed existing owners (`settings.ts`, `decisions.ts`, `summary.ts`, `workflows.ts`, `status.ts`) for `Reuse Inventory`. |
| design | `docs/design.md` | no — CLI, engine and markdown workflow change with no UI | none | none | None. |
| observability | `docs/observability.md` | no — no new log streams, traces, metrics or alerts; settled choices are `decision-answer` rows in `status.jsonl` | none | none | None. |
| deployments | `docs/deployments.md` | no — no CI lane, release workflow or branch-policy change | none | none | None. |
| setup | `docs/setup.md` | no — no local setup, environment variable or developer onboarding change | none | none | None. |
| noise | `docs/noise.md` | no — no signal downgrade, mute or alert threshold change | none | none | None. |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Settle point identifiers (`design.questions`, `plan.questions`) | `.bkit/core/engine/shared/settings.ts` | `git grep -n ASK_POINTS` across `.bkit/core/engine/`, `docs/capabilities.md` | `.bkit/core/engine/shared/settings.ts` (`ASK_POINTS`) — defines workflow ask points; `counters.ts` (`askPoint`) enforces `ASK_POINTS` | EXTEND | Add `SETTLE_POINTS` beside `ASK_POINTS` (not inside it) so `bkit.workflows` config and `bkit counters` stay limited to `ASK_POINTS`. |
| Record settled-question rows with validated `--evidence` | `.bkit/core/engine/commands/workflow/decisions.ts` | `git grep -n "record:"` and `git grep -n -E "stepFlags\|Project Goals"` across `.bkit/core/engine/`, `docs/capabilities.md` | `.bkit/core/engine/commands/workflow/decisions.ts` (`record`), `.bkit/core/engine/ledgers/status.ts` (`DecisionRecordRow`), `.bkit/core/engine/checks/tips/detect.ts` (`hasNoProjectGoals`) | EXTEND | Extend `decisions record` to accept `SETTLE_POINTS`, require and validate `--evidence` (checking `.agents/rules.md` `## Project Goals` below `<!-- bkit:end -->` as in `detect.ts`), and write `why: "settled"`, `assumed: false`, and `evidence` on `DecisionRecordRow`. |
| Render settled rows in summaries and roll up plan rows at ship | `.bkit/core/engine/commands/workflow/summary.ts` | `git grep -n -E "choiceLine\|buildSummary\|featureRows"` across `.bkit/core/engine/` | `.bkit/core/engine/commands/workflow/summary.ts` (`choiceLine`, `buildSummary`), `.bkit/core/engine/commands/workflow/workflows.ts` (`summaryVerb`) | EXTEND | Extend `choiceLine` for settle-point rendering with evidence and override note, and include `"plan"` in `summaryVerb`'s ship `featureRows` filter. |
| Shared writer open-question rule pointing at `Decision order` | `.bkit/instructions.md` | `git grep -n -E "## Clauses\|Human questions"` across `.bkit/core/.bkit/authoring.md` and `.bkit/instructions.md` | `.bkit/core/.bkit/authoring.md` § Workflows Only (`Human questions`), `.bkit/instructions.md` § Clauses, four writer prompts | EXTEND | Add the writer-vs-orchestrator open-question rule to `authoring.md` and register `open-questions-decision-order` as a shared clause carried by all four writer prompts. |
| Apply `## Settled questions` and override settled assumptions | `.bkit/core/prompts/bkit-design-update.md` | Read `.bkit/core/prompts/bkit-design-update.md` (step 9) and `.bkit/core/prompts/bkit-plan-update.md` (step 16) | `bkit-design-update.md` (`## Owner answers`), `bkit-plan-update.md` (`## Owner answers`) | EXTEND | Add `## Settled questions` handling beside the existing `## Owner answers` step in both update prompts and extend `## Owner answers` to replace settled assumptions. |
| Settle open questions before summary and accept post-close overrides | `.bkit/core/workflows/bkit-design.md` | Read `bkit-design.md` Steps 10 and 12, `bkit-plan.md` Steps 7 and 8 | `bkit-design.md` (Step 10, Step 12 sub-step 8), `bkit-plan.md` (Step 7, Step 8 sub-step 8) | EXTEND | Add the `Decision order` settle sub-step before `workflows summary` in design Step 10 and plan Step 7, and extend the existing post-close `Owner answers` sub-steps to cover `design.questions` / `plan.questions` items under `## Decisions Taken Without You`. |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Engine records and shows settled questions; writer prompts share one rule

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Let `bkit decisions record` write a settled-question row for `design.questions` and `plan.questions`, with required, checked evidence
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

- [x] **TASK 2:** List settled rows in `## Decisions Taken Without You`, and roll the plan run's rows up into the ship summary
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

- [x] **TASK 3:** Point the question rule at `Decision order`, and make the four writer prompts carry it as a shared clause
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

- [x] **TASK 4:** Teach both update prompts a `## Settled questions` input and an owner override of a settled answer
  - **UPDATE:** `.bkit/core/prompts/bkit-design-update.md`: a Process step beside step 9 (`## Owner answers`) makes each `## Settled questions` entry one `CRITICAL` item: remove the question from `Risks & Open Questions` and add a plain assumption bullet there with the answer, its `Step:`, its `Evidence:` and "an owner answer overrides it"; step 9 also replaces such an assumption when an owner answer targets it
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-update.md`: the same beside step 16, under `Open Questions & Assumptions`
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the `bkit-design-update` and `bkit-plan-update` rows name the `## Settled questions` input and the override
  - **DEPENDS ON:** 3
  - **DONE WHEN:** both prompts hold a `## Settled questions` step and an override clause in their `## Owner answers` step, and `.bkit/core/.bkit/prompts.md` names both
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it` fails on neither prompt reading a `## Settled questions` input

<!-- bkit:task 4 end -->

<!-- bkit:task 9 start -->

- [x] **TASK 9:** Rewrite Task 4's `prompts.md` scope-row selector in `question-option-format.test.ts` so it checks the 2-column Scope rows instead of the trailing model-fallback rows
  - **UPDATE:** `.bkit/core/engine/audits/workflows/question-option-format.test.ts`: select the 2-column Scope rows for `bkit-design-update` and `bkit-plan-update` in `.bkit/core/.bkit/prompts.md` (instead of `.filter((l) => l.startsWith(...)).at(-1)`, which matches the trailing 4-column model-fallback rows)
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it` checks the Scope rows of `.bkit/core/.bkit/prompts.md` for `## Settled questions` and override wording and passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it` fails on `.at(-1)` selecting the trailing model-fallback row in `.bkit/core/.bkit/prompts.md` instead of the 2-column Scope row

<!-- bkit:task 9 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Workflows settle before the summary and take overrides; docs and mirrors

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Design Step 10 settles open questions by `Decision order` before the summary
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: Step 10 — Summary, after the final design is resolved and before `bkit workflows summary`: the orchestrator runs each `Risks & Open Questions` item of `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md` through `Decision order` (`.agents/rules.md`); when at least one settles, it writes `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md` (`## Settled questions`: question verbatim, `Settled:`, `Step:`, `Evidence:`), invokes `@bkit-design-update` once (Read that file, Update the organised design; `Verdict: FAIL` → **Failure Path**), then runs one `"{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.questions ... --reason=... --evidence=... --artifact=...` per settled question
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: Gate 10 gains an item for the settled questions and their records (`decisions record`)
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Workflows Only, **Human questions**
  - **DEPENDS ON:** 1, 4
  - **DONE WHEN:** `.bkit/core/workflows/bkit-design.md` Step 10 holds the settle sub-step naming `Decision order`, the single `@bkit-design-update` call and the `decisions record --point=design.questions` line, all before the `workflows summary` line
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `design Step 10 settles open questions by Decision order with one bkit-design-update call and a decisions record per question before the summary` fails on Step 10 having no settle sub-step

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Plan Step 7 settles open questions by `Decision order` before the summary
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: Step 7 — Summary, after `PLAN_FINAL` is resolved and before `bkit workflows summary`: the same pass through `Decision order` over `Open Questions & Assumptions` of `{PLAN_FINAL}`; when at least one settles, it writes `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md`, invokes `@bkit-plan-update` once (Read that file, Update `{PLAN_FINAL}`, with the plan caps), checks the plan with `bkit tests plan-check --existence=refuse` routed as in Step 6 sub-step 4, then runs one `"{BKIT}" decisions record --file="{STATUS}" --workflow=plan --point=plan.questions ... --reason=... --evidence=... --artifact=...` per settled question
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: Gate 7 gains an item for the settled questions and their records (`decisions record`)
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Workflows Only, **Human questions**
  - **DEPENDS ON:** 1, 4
  - **DONE WHEN:** `.bkit/core/workflows/bkit-plan.md` Step 7 holds the settle sub-step naming `Decision order`, the single `@bkit-plan-update` call, the plan check and the `decisions record --point=plan.questions` line, all before the `workflows summary` line
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `plan Step 7 settles open questions by Decision order with one bkit-plan-update call, a plan check and a decisions record per question before the summary` fails on Step 7 having no settle sub-step

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Take an owner override of a settled question through the existing `Owner answers` round
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: Step 12 sub-step 8 also fires when the user answers a `design.questions` item listed under `## Decisions Taken Without You` in `design-summary.md`; the answer is written to `design-answers.md` like an open-question answer
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: Step 8 sub-step 8, the same for `plan.questions` items in `plan-summary.md`
  - **DEPENDS ON:** 4
  - **DONE WHEN:** both sub-steps name the `## Decisions Taken Without You` settled items next to `Open Questions` items, and the existing `Owner Answers comment posts` test still passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `plan and design take an owner override of a settled question through the Owner answers round` fails on Step 12 sub-step 8 and Step 8 sub-step 8 reading only `Open Questions` items

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Update the docs, regenerate the CLI doc and render baselines, re-render every host's mirror, and rebuild `dist/`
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

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 10 start -->

- [x] **TASK 10:** Double-quoted settled-question placeholders in design Step 10 and plan Step 7 allow shell command injection and environment secret expansion
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-design.md:533` · **Round:** 1
  - **DONE WHEN:** `.bkit/core/workflows/bkit-design.md:533` (Step 10) and `.bkit/core/workflows/bkit-plan.md:479` (Step 7) no longer interpolate freeform `{question}`, `{chose}`, `{reason}`, `{evidence}` or `{goal}` inside double-quoted bash commands where Markdown backticks, `$(...)`, `"` or `$VAR` from open questions, tracker text or fetched URLs execute shell commands or expand live env secrets into committed `status.jsonl` and public tracker summaries (`docs/security.md` § Trust boundaries, § Input validation, § Shell Injection, § Public repo content); instead `bkit decisions record` reads settled entries from `{phase}-settled-{RUN}.md` via a file flag (paralleling `--from-grill` in `bkit-design.md:324` and `--reason-file` in `bkit-ship.md:407`) while keeping direct CLI flags working for existing callers, the two `workflow-shape.test.ts` planned tests are updated via a takeover task, host mirrors are re-rendered, and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `design Step 10 and plan Step 7 pass settled questions to decisions record via a file rather than double-quoted shell placeholders` fails on `bkit-design.md:533` and `bkit-plan.md:479` interpolating `--question="{question}"`, `--chose="{chose}"`, `--reason="{reason}"`, `--evidence="{evidence}"` and `--goal="{goal}"` inside double-quoted bash commands
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `records settled rows from a settled-questions file holding backticks, dollar expansions and double quotes without shell interpolation` fails on `decisions record` rejecting `--from-settled` instead of parsing and validating settled entries from the file

<!-- bkit:task 10 end -->
<!-- bkit:task 11 start -->

- [x] **TASK 11:** `validateEvidence` accepts `http(s)://` URLs with embedded credentials and raw whitespace, persisting live secrets into committed `status.jsonl` and public summaries
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:589` · **Round:** 1
  - **DONE WHEN:** `validateEvidence` in `.bkit/core/engine/commands/workflow/decisions.ts:589-597` rejects any `http(s)://` URL containing embedded credentials (`u.username !== ""` or `u.password !== ""`, including empty-username `:token@host`) or whitespace/control characters (`/\s|[\u0000-\u001f\u007f]/`), exits 2 with nothing written to `status.jsonl`, redacts URL credentials from its usage error message rather than echoing raw `--evidence` (`docs/security.md` § Input validation, § Public repo content; `.agents/rules.md` § Secrets in output), and `dist/commands/workflow/decisions.js` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `refuses http(s):// --evidence URLs with embedded credentials or whitespace and redacts credentials from the error` fails on `decisions record` exiting 0 and writing `https://user:secret@example.com/docs`, `https://:token@github.com/org/repo`, and `https://example.com/docs extra text` to `status.jsonl`, and echoing raw credentials in invalid-URL errors

<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->

- [x] **TASK 12:** Rewrite the two Group 2 `workflow-shape.test.ts` planned tests (Tasks 5 and 6) to assert `--from-settled=` instead of inline `--reason=`, `--evidence=`, `--artifact=` flags
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: update the two tests `design Step 10 settles open questions by Decision order with one bkit-design-update call and a decisions record per question before the summary` and `plan Step 7 settles open questions by Decision order with one bkit-plan-update call, a plan check and a decisions record per question before the summary` so they assert `--from-settled=` (matching Task 10's file-based `decisions record` call) instead of inline `--reason=`, `--evidence=`, `--artifact=`
  - **DEPENDS ON:** 10
  - **DONE WHEN:** both rewritten tests in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` assert `--from-settled=` for Design Step 10 and Plan Step 7 and pass alongside all other `workflow-shape.test.ts` tests
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `design Step 10 settles open questions by Decision order with one bkit-design-update call and a decisions record per question before the summary` fails on asserting inline `--reason=`, `--evidence=`, `--artifact=` after Task 10 switched Design Step 10 to `--from-settled=`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `plan Step 7 settles open questions by Decision order with one bkit-plan-update call, a plan check and a decisions record per question before the summary` fails on asserting inline `--reason=`, `--evidence=`, `--artifact=` after Task 10 switched Plan Step 7 to `--from-settled=`

<!-- bkit:task 12 end -->

<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 2 findings

<!-- bkit:task 13 start -->

- [x] **TASK 13:** `settledQuestionEntries` silently truncates `### ` subheadings and empty `## Settled questions` sections, exiting 0 with zero recorded rows
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:761` · **Round:** 2
  - **DONE WHEN:** `settledQuestionEntries` in `.bkit/core/engine/commands/workflow/decisions.ts:755-765` stops the `## Settled questions` section scan only at a level 1 or 2 heading (`/^#{1,2}\s/`) rather than `/^#{1,6}\s/` so `### `–`###### ` subheadings under `## Settled questions` fail closed with `CommandError(EXIT.USAGE)` instead of silently truncating entries, refuses an empty `## Settled questions` section (no entries and no `None.`) with `CommandError(EXIT.USAGE)` instead of silently returning `[]` and exiting `0` (preserving `None.` as the explicit empty sentinel), and `dist/commands/workflow/decisions.js` is rebuilt (cross-referenced with `docs/data-schema.md` § Checkout records and Plan Success Criterion 3).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `refuses settled-questions files with subheadings or an empty section instead of silently exiting 0` fails on `decisions record --from-settled` exiting 0 with 0 recorded rows (or dropping trailing entries) when `## Settled questions` contains `### ` subheadings or is empty without `None.`

<!-- bkit:task 13 end -->
<!-- bkit:task 14 start -->

- [x] **TASK 14:** `hasDecisionKey` accepts `SUPERSEDED` `docs/decisions.jsonl` keys as settle-point evidence without folding the ledger
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:567` · **Round:** 2
  - **DONE WHEN:** `hasDecisionKey` in `.bkit/core/engine/commands/workflow/decisions.ts:567-584` folds `docs/decisions.jsonl` through `.bkit/core/engine/ledgers/telemetry.ts` (`queryLedger` / `fold`, treating absent `status` as `ACTIVE` per `.bkit/jsonl.md` § Filters and § Status, `docs/architecture.md` § Knowledge / Decisions JSONL Ledgers, and `docs/data-schema.md` § Checkout records) and returns `true` only when a folded `kind: "decision"` winner with `key === target` has status `ACTIVE`, refusing both compacted `SUPERSEDED` rows and `ACTIVE` rows overturned by a later `SUPERSEDED` row with exit 2 and nothing written, and `dist/commands/workflow/decisions.js` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `refuses SUPERSEDED docs/decisions.jsonl keys as settle-point evidence after folding` fails on `decisions record --point=plan.questions` exiting 0 and writing a settled row when `--evidence` names a compacted `SUPERSEDED` key or an `ACTIVE` key followed by a newer `SUPERSEDED` row

<!-- bkit:task 14 end -->
<!-- bkit:task 15 start -->

- [x] **TASK 15:** `redactUrlCredentials` leaks raw URL credentials into stderr when an `http(s)://` `--evidence` URL has three or more leading slashes
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:588` · **Round:** 2
  - **DONE WHEN:** `redactUrlCredentials` (`decisions.ts:587-589`) and the authority-`@` check in `validateEvidence` (`decisions.ts:607`) match two or more leading slashes (`/^https?:\/\/+([^/?#]*)@/i`, matching WHATWG `new URL()` authority parsing) so URLs such as `https:///user:secret@example.com/docs`, `https:///user:secret@example.com/docs extra`, and `https:///@example.com` are rejected with exit 2 and nothing written while redacting credentials from stderr error messages (cross-referenced with `docs/security.md` § Input validation, § Public repo content and `.agents/rules.md` § Secrets in output), and `dist/commands/workflow/decisions.js` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `redacts embedded credentials on triple-slash http(s):// --evidence URLs and refuses empty userinfo` fails on `decisions record` echoing raw credentials in stderr for `https:///user:secret@example.com/docs` and `https:///user:secret@example.com/docs extra` and accepting `https:///@example.com`

<!-- bkit:task 15 end -->
<!-- bkit:task 16 start -->

- [x] **TASK 16:** `decisions record --from-settled` crashes with uncaught `EISDIR` on an empty value or directory path and misreports missing files under symlinked checkouts
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1202` · **Round:** 2
  - **DONE WHEN:** the `--from-settled` branch in `.bkit/core/engine/commands/workflow/decisions.ts:1201-1212` validates `--from-settled` as a non-empty single-line path (`lineFlag`) and confirms `settled` exists and is a regular file (`fs.statSync(settled).isFile()`), throwing `CommandError(EXIT.USAGE)` with nothing written before `relArtifact` / `readText` runs so empty `--from-settled=`, directory paths, and missing files under symlinked checkouts exit 2 cleanly instead of throwing uncaught `EISDIR` or a misleading `--artifact` error (cross-referenced with `docs/security.md` § Input validation), and `dist/commands/workflow/decisions.js` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `refuses empty or directory --from-settled paths with exit 2 instead of throwing EISDIR` fails on `decisions record` throwing an uncaught `EISDIR` error when `--from-settled=` or a directory path is passed

<!-- bkit:task 16 end -->
<!-- bkit:task 17 start -->

- [x] **TASK 17:** `validateEvidence` accepts `http(s)://` URLs with credential query or fragment parameters, persisting live tokens into committed `status.jsonl` and public summaries
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:612` · **Round:** 2
  - **DONE WHEN:** `validateEvidence` in `.bkit/core/engine/commands/workflow/decisions.ts:592-614` rejects any `http(s)://` URL whose query parameters (`u.searchParams`) or hash fragment (`u.hash`) carry a non-empty credential parameter (`token`, `access_token`, `id_token`, `refresh_token`, `auth_token`, `private_token`, `api_key`, `apikey`, `secret`, `client_secret`, `password`, `passwd`, `x-amz-signature`, `x-amz-security-token`, `x-amz-credential`, `x-goog-signature`, `x-goog-credential`, matched case-insensitively), exits 2 with nothing written to `status.jsonl`, redacts those credential parameter values from its usage error message while still accepting benign query/fragment URLs like `?v=1#top` (`docs/security.md` § Input validation, § Public repo content; `.agents/rules.md` § Secrets in output), and `dist/commands/workflow/decisions.js` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `refuses http(s):// --evidence URLs with credential query or fragment parameters and redacts their values from errors` fails on `decisions record` exiting 0 and writing `?token=`, `?api_key=`, `?access_token=`, `?X-Amz-Signature=`/`?X-Amz-Security-Token=` and `#access_token=` URLs verbatim to `status.jsonl`

<!-- bkit:task 17 end -->
<!-- bkit:group 4 end -->
