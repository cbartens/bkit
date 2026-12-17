# Brief: group 4 — Challenge round 2 findings (tests)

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
- Group 2: Workflows settle before the summary and take overrides; docs and mirrors — done
  - TASK 5: Design Step 10 settles open questions by `Decision order` before the summary — done
  - TASK 6: Plan Step 7 settles open questions by `Decision order` before the summary — done
  - TASK 7: Take an owner override of a settled question through the existing `Owner answers` round — done
  - TASK 8: Update the docs, regenerate the CLI doc and render baselines, re-render every host's mirror, and rebuild `dist/` — done
- Group 3: Challenge round 1 findings — done
  - TASK 10: Double-quoted settled-question placeholders in design Step 10 and plan Step 7 allow shell command injection and environment secret expansion — done
  - TASK 11: `validateEvidence` accepts `http(s)://` URLs with embedded credentials and raw whitespace, persisting live secrets into committed `status.jsonl` and public summaries — done
  - TASK 12: Rewrite the two Group 2 `workflow-shape.test.ts` planned tests (Tasks 5 and 6) to assert `--from-settled=` instead of inline `--reason=`, `--evidence=`, `--artifact=` flags — done
- Group 4: Challenge round 2 findings — this group
  - TASK 13: `settledQuestionEntries` silently truncates `### ` subheadings and empty `## Settled questions` sections, exiting 0 with zero recorded rows — open
  - TASK 14: `hasDecisionKey` accepts `SUPERSEDED` `docs/decisions.jsonl` keys as settle-point evidence without folding the ledger — open
  - TASK 15: `redactUrlCredentials` leaks raw URL credentials into stderr when an `http(s)://` `--evidence` URL has three or more leading slashes — open
  - TASK 16: `decisions record --from-settled` crashes with uncaught `EISDIR` on an empty value or directory path and misreports missing files under symlinked checkouts — open
  - TASK 17: `validateEvidence` accepts `http(s)://` URLs with credential query or fragment parameters, persisting live tokens into committed `status.jsonl` and public summaries — open

## The work

<!-- bkit:task 13 start -->

- [ ] **TASK 13:** `settledQuestionEntries` silently truncates `### ` subheadings and empty `## Settled questions` sections, exiting 0 with zero recorded rows
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:761` · **Round:** 2
  - **DONE WHEN:** `settledQuestionEntries` in `.bkit/core/engine/commands/workflow/decisions.ts:755-765` stops the `## Settled questions` section scan only at a level 1 or 2 heading (`/^#{1,2}\s/`) rather than `/^#{1,6}\s/` so `### `–`###### ` subheadings under `## Settled questions` fail closed with `CommandError(EXIT.USAGE)` instead of silently truncating entries, refuses an empty `## Settled questions` section (no entries and no `None.`) with `CommandError(EXIT.USAGE)` instead of silently returning `[]` and exiting `0` (preserving `None.` as the explicit empty sentinel), and `dist/commands/workflow/decisions.js` is rebuilt (cross-referenced with `docs/data-schema.md` § Checkout records and Plan Success Criterion 3).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `refuses settled-questions files with subheadings or an empty section instead of silently exiting 0` fails on `decisions record --from-settled` exiting 0 with 0 recorded rows (or dropping trailing entries) when `## Settled questions` contains `### ` subheadings or is empty without `None.`

<!-- bkit:task 13 end -->

<!-- bkit:task 14 start -->

- [ ] **TASK 14:** `hasDecisionKey` accepts `SUPERSEDED` `docs/decisions.jsonl` keys as settle-point evidence without folding the ledger
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:567` · **Round:** 2
  - **DONE WHEN:** `hasDecisionKey` in `.bkit/core/engine/commands/workflow/decisions.ts:567-584` folds `docs/decisions.jsonl` through `.bkit/core/engine/ledgers/telemetry.ts` (`queryLedger` / `fold`, treating absent `status` as `ACTIVE` per `.bkit/jsonl.md` § Filters and § Status, `docs/architecture.md` § Knowledge / Decisions JSONL Ledgers, and `docs/data-schema.md` § Checkout records) and returns `true` only when a folded `kind: "decision"` winner with `key === target` has status `ACTIVE`, refusing both compacted `SUPERSEDED` rows and `ACTIVE` rows overturned by a later `SUPERSEDED` row with exit 2 and nothing written, and `dist/commands/workflow/decisions.js` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `refuses SUPERSEDED docs/decisions.jsonl keys as settle-point evidence after folding` fails on `decisions record --point=plan.questions` exiting 0 and writing a settled row when `--evidence` names a compacted `SUPERSEDED` key or an `ACTIVE` key followed by a newer `SUPERSEDED` row

<!-- bkit:task 14 end -->

<!-- bkit:task 15 start -->

- [ ] **TASK 15:** `redactUrlCredentials` leaks raw URL credentials into stderr when an `http(s)://` `--evidence` URL has three or more leading slashes
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:588` · **Round:** 2
  - **DONE WHEN:** `redactUrlCredentials` (`decisions.ts:587-589`) and the authority-`@` check in `validateEvidence` (`decisions.ts:607`) match two or more leading slashes (`/^https?:\/\/+([^/?#]*)@/i`, matching WHATWG `new URL()` authority parsing) so URLs such as `https:///user:secret@example.com/docs`, `https:///user:secret@example.com/docs extra`, and `https:///@example.com` are rejected with exit 2 and nothing written while redacting credentials from stderr error messages (cross-referenced with `docs/security.md` § Input validation, § Public repo content and `.agents/rules.md` § Secrets in output), and `dist/commands/workflow/decisions.js` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `redacts embedded credentials on triple-slash http(s):// --evidence URLs and refuses empty userinfo` fails on `decisions record` echoing raw credentials in stderr for `https:///user:secret@example.com/docs` and `https:///user:secret@example.com/docs extra` and accepting `https:///@example.com`

<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->

- [ ] **TASK 16:** `decisions record --from-settled` crashes with uncaught `EISDIR` on an empty value or directory path and misreports missing files under symlinked checkouts
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1202` · **Round:** 2
  - **DONE WHEN:** the `--from-settled` branch in `.bkit/core/engine/commands/workflow/decisions.ts:1201-1212` validates `--from-settled` as a non-empty single-line path (`lineFlag`) and confirms `settled` exists and is a regular file (`fs.statSync(settled).isFile()`), throwing `CommandError(EXIT.USAGE)` with nothing written before `relArtifact` / `readText` runs so empty `--from-settled=`, directory paths, and missing files under symlinked checkouts exit 2 cleanly instead of throwing uncaught `EISDIR` or a misleading `--artifact` error (cross-referenced with `docs/security.md` § Input validation), and `dist/commands/workflow/decisions.js` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `refuses empty or directory --from-settled paths with exit 2 instead of throwing EISDIR` fails on `decisions record` throwing an uncaught `EISDIR` error when `--from-settled=` or a directory path is passed

<!-- bkit:task 16 end -->

<!-- bkit:task 17 start -->

- [ ] **TASK 17:** `validateEvidence` accepts `http(s)://` URLs with credential query or fragment parameters, persisting live tokens into committed `status.jsonl` and public summaries
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:612` · **Round:** 2
  - **DONE WHEN:** `validateEvidence` in `.bkit/core/engine/commands/workflow/decisions.ts:592-614` rejects any `http(s)://` URL whose query parameters (`u.searchParams`) or hash fragment (`u.hash`) carry a non-empty credential parameter (`token`, `access_token`, `id_token`, `refresh_token`, `auth_token`, `private_token`, `api_key`, `apikey`, `secret`, `client_secret`, `password`, `passwd`, `x-amz-signature`, `x-amz-security-token`, `x-amz-credential`, `x-goog-signature`, `x-goog-credential`, matched case-insensitively), exits 2 with nothing written to `status.jsonl`, redacts those credential parameter values from its usage error message while still accepting benign query/fragment URLs like `?v=1#top` (`docs/security.md` § Input validation, § Public repo content; `.agents/rules.md` § Secrets in output), and `dist/commands/workflow/decisions.js` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `refuses http(s):// --evidence URLs with credential query or fragment parameters and redacts their values from errors` fails on `decisions record` exiting 0 and writing `?token=`, `?api_key=`, `?access_token=`, `?X-Amz-Signature=`/`?X-Amz-Security-Token=` and `#access_token=` URLs verbatim to `status.jsonl`

<!-- bkit:task 17 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `decisions record` writes a settled row with its evidence for `plan.questions` and `design.questions`, including `ladder:` and `goal:` evidence | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| `decisions record` refuses a settle point with no evidence, evidence that resolves to nothing, an unknown rung or a goal not under `## Project Goals`, and writes nothing | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| records settled rows from a settled-questions file holding backticks, dollar expansions and double quotes without shell interpolation | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 10 |
| refuses http(s):// --evidence URLs with embedded credentials or whitespace and redacts credentials from the error | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 11 |
| refuses settled-questions files with subheadings or an empty section instead of silently exiting 0 | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 13 |
| refuses SUPERSEDED docs/decisions.jsonl keys as settle-point evidence after folding | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 14 |
| redacts embedded credentials on triple-slash http(s):// --evidence URLs and refuses empty userinfo | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 15 |
| refuses empty or directory --from-settled paths with exit 2 instead of throwing EISDIR | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 16 |
| refuses http(s):// --evidence URLs with credential query or fragment parameters and redacts their values from errors | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 17 |
