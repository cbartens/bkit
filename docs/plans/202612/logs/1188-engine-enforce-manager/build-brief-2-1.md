# Brief: group 2 — Run summary, outcome telemetry, `bkit stats`, docs, and generated mirrors

Plan: Engine Enforcement of Manager Unstick Limits (`maxEscalate`) Implementation Plan

## Why and what

### Context

In a managed run (`/bkit-manage`), workers run at `medium` effort and the manager unsticks stuck workers by raising effort (`high`, then `xhigh`, then owner; model never switched), directing a freehand fix recorded as a `directed-fix` (`by: manager`) status row, and re-entering the workflow at the stopped check. Today, nothing in the engine backs that unstick workflow: the per-issue cap lives only as prose in the manager prompt's journal, nothing prevents a stuck worker from tearing down its lock and session via the Failure Path while unstick episodes remain, and neither `bkit stats` nor `bkit workflows summary` counts unstick episodes or reports effort/model transitions. Issue [#1193](https://github.com/cbartens/bkit/issues/1193) already landed the `directed-fix` status row contract (`DIRECTED_ROW_TYPES` and `directedRowProblems` in `.bkit/core/engine/ledgers/status.ts`, commit `b49b9400d`). This plan adds engine-side enforcement for the `maxEscalate` cap, the managed-run Failure Path hand-off, owner-only allowance grants at the cap, and episode accounting in run summaries, outcome telemetry, and `bkit stats`.

**Related Issues:**

- #1188 — Engine enforcement of manager unstick limits (`maxEscalate`) (open) — https://github.com/cbartens/bkit/issues/1188
- #1193 — Status rows: one set of types for owner and manager directions (closed) — https://github.com/cbartens/bkit/issues/1193
- #260 — Feature: Coordinate milestone workstreams with `/bkit-manage` (open) — https://github.com/cbartens/bkit/issues/260
- #1192 — Feature: Fix loops raise model or effort when a round does not help (open) — https://github.com/cbartens/bkit/issues/1192
- #1177 — Build challenge: judge each finding against the plan's goal (closed) — https://github.com/cbartens/bkit/issues/1177
- #1153 — Who may answer each ask-the-human rule in a managed run (open) — https://github.com/cbartens/bkit/issues/1153
- #1136 — Run all orchestrators on top tier and default non-grill ask to false (closed) — https://github.com/cbartens/bkit/issues/1136

---

### Narrative

In a managed run, a manager checks a stuck worker's unstick budget through a `bkit` command before starting each episode, and any workflow about to enter the Failure Path stops first and hands the worker to the manager while episodes remain. Once the configured `maxEscalate` cap for that workflow run is reached, the engine refuses further manager episodes and routes to the owner with a ready allowance-grant command (or enters the Failure Path when `ask` is `false` or the manager declines), while run summaries and `bkit stats` report every unstick episode with its before-and-after effort and model.

### Success Criteria

1. In a managed run, a workflow that would enter the Failure Path stops before failing, releasing its lock, or deleting its session folder, and hands the worker to the manager while unstick episodes remain; it enters the Failure Path only when the manager declines, or when the cap is used up and `ask` is `false` (or headless).
2. At the `maxEscalate` cap, `bkit counters escalate` refuses a further episode (exit 1), counts distinct `episode` values among `directed-fix` (`by: manager`) rows in the active workflow run (excluding `by: owner` rows and resetting on a new workflow or new run), and emits an owner question with a ready `bkit counters grant` command when `ask` is `true` — where only an `owner-answer` from the owner (never `by: manager`) can grant another allowance.
3. The cap is read from `package.json` (`bkit.workflows.<workflow>.escalate`, frozen into `workflow-started.limits` when present) with no hidden fallback default in runtime code, and a missing or invalid setting fails loudly.
4. Each run's `bkit workflows summary`, close `outcome` telemetry row, and `bkit stats` report count distinct manager unstick episodes alongside the effort and model before and after (and files changed / why in the run summary).
5. Unmanaged runs (no active manage marker) keep existing Failure Path and owner routes unchanged, and all five phase workflows (`design`, `plan`, `build`, `debug`, `ship`) share the same hand-off contract across every host.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Updating the `#260` manager prompt to drop prompt-journal unstick counting, call `bkit counters escalate`, and remove its `#1188` § Known gaps entry | `Exempt` — the manager prompt currently lives in a GitHub issue comment on `#260`, not in this repository tree; excluded by the plan session prompt (`docs/deferrals.jsonl` key `1188-manager-prompt-update-on-260`). | Post-landing manual follow-up comment on `#260` |
| Internal fix-loop subagent model/effort raising on `stuck` or `worse` trends (`build.verify`, `build.holistic`, `build.tests`, `debug.fix`) | `Exempt` — separate AWX-style feature explicitly split out of `#1188` § How this differs from the AWX paper and the plan session prompt (`docs/deferrals.jsonl` key `1188-fix-loop-tier-raising-1192`). | Separate issue [#1192](https://github.com/cbartens/bkit/issues/1192) |
| Hard-denying `bkit status row --type=owner-answer --field=by=owner` in managed-run guardrails hooks (`.bkit/core/hooks/guardrails-tiers.js`) | `Exempt` — `#1188` enforces `by !== "manager"` in `counters grant` under `Agents mean well`; mirroring `1143-decisions-apply-by-owner-hard-deny-only-in-managed-run` on `status row --type=owner-answer --field=by=owner` belongs with `#1153`'s managed-run answer-authority matrix (`docs/deferrals.jsonl` key `1188-guardrails-hard-deny-owner-answer-in-managed-run`). | Separate issue [#1153](https://github.com/cbartens/bkit/issues/1153) |
| Adding `unsticks` fields to harvest `run` rows (`scripts/harvest/bkit-harvest.mjs`) | `Exempt` — `harvest/stats.md` already invokes `renderStatsMarkdown` over `outcome` rows carrying `outcome.unsticks`, so duplicating unstick parsing inside `bkit-harvest.mjs`'s raw `run` scanner is unnecessary for `#1188` (`docs/deferrals.jsonl` key `1188-harvest-run-row-unsticks-fields`). | Future harvest query enhancement if per-run scanner needs it |

## Where it fits

- Group 1: Escalation settings, preflight, episode counter, cap check, and Failure Path hand-off — done
  - TASK 1: Add strict `bkit.workflows.<workflow>.escalate` settings reader and install seeding — done
  - TASK 2: Add `detectInvalidEscalateSettings` preflight advisory and wire it into `runPreflight` — done
  - TASK 3: Add manager unstick episode extractor, `bkit counters escalate`, owner-only `counters grant`, and start-time limit freezing — done
  - TASK 4: Enforce managed-run Failure Path hand-off inside `bkit workflows fail` and sync CLI docs — done
  - TASK 5: Wire Failure Path exit 8 and exit 17 hand-off routes into all five workflow sources, update `.bkit/instructions.md`, render snapshots, and audit tests — done
- Group 2: Run summary, outcome telemetry, `bkit stats`, docs, and generated mirrors — this group
  - TASK 6: Render `## Manager Unsticks` in `bkit workflows summary` — open
  - TASK 7: Add `outcome.unsticks` schema/validation and persist it in `bkit workflows close` — open
  - TASK 8: Aggregate and render manager unstick episodes and before/after transitions in `bkit stats` — open
  - TASK 9: Update canonical docs and regenerate `package.json`, `dist/`, mirrors, and capability register — open

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Render `## Manager Unsticks` in `bkit workflows summary`
  - **READ:** `docs/observability.md`: run summary signals
  - **READ:** `docs/testing.md`: unit test conventions
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: call `managerUnstickEpisodes(input.rows)` and emit `## Manager Unsticks` (episode count, commit row count, and per-episode table with step, effort before → after, model before → after, commits, files, and why) when episodes > 0, leaving verdict unaffected when checks passed
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `bkit workflows summary` reports distinct manager unstick episodes with effort/model before and after, files, and why while excluding `by: owner` rows and omitting the section when zero episodes exist, and both Task 6 tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `renders Manager Unsticks section with episode count, effort/model before and after, files, and why, and omits it when none exist` fails on `buildSummary` omitting `## Manager Unsticks` or its effort/model/files/why details when episodes exist, or printing it when none exist
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `groups multi-commit episodes once and excludes owner-directed fixes from Manager Unsticks` fails on multi-commit episodes being double-counted or `by: owner` rows appearing in `## Manager Unsticks`

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Add `outcome.unsticks` schema/validation and persist it in `bkit workflows close`
  - **READ:** `.bkit/core/.bkit/jsonl.md`: outcome row field and totals-match-parts rules
  - **READ:** `docs/data-schema.md`: checkout telemetry record shapes
  - **READ:** `docs/observability.md`: `[bkit-telemetry]` close report format
  - **READ:** `docs/testing.md`: unit test conventions
  - **UPDATE:** `OutcomePayload` in `.bkit/core/engine/ledgers/telemetry.ts`: add `UnstickEpisodeStat`, `UnsticksBlock`, and optional `unsticks?: UnsticksBlock` on `OutcomePayload`
  - **UPDATE:** `workflowTelemetry` in `.bkit/core/engine/ledgers/telemetry.ts`: validate `outcome.unsticks` totals and bounded strings in `validate()` and emit an `unsticks.episodes` row in `workflowTelemetry()` when present
  - **UPDATE:** `closeWorkflow` in `.bkit/core/engine/commands/workflow/workflows.ts`: build `unsticks` from `managerUnstickEpisodes(runRowsOf)`, sanitize/clamp `episode`, `effortBefore`, `effortAfter`, `modelBefore`, and `modelAfter` mirroring `plainEntry` (`run-facts.ts:789-803`) so non-ASCII or >128-char fields never drop `outcome`, attach `unsticks` to `outcomeRow` when episodes > 0 (omit when 0), and place new `closeWorkflow` tests inside a block inheriting `workflows.test.ts:72`'s `HOME` stub (`close-reads-every-host-chat-under-home-isolate-home-in-tests`)
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `telemetry.ts` validates `outcome.unsticks`, `workflowTelemetry` prints the count when present, `closeWorkflow` writes sanitized `outcome.unsticks` for runs with manager unsticks, omits it otherwise, preserves it across `restateOutcome`, and all three Task 7 tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `validates outcome.unsticks totals and rejects mismatched episode or commit row counts` fails on `validate()` accepting mismatched `episodes`/`rows` totals or rejecting a valid `outcome.unsticks` block
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `workflowTelemetry includes manager unstick count when outcome carries unsticks` fails on `workflowTelemetry` omitting the `unsticks.episodes` line
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome` fails on `closeWorkflow` omitting `outcome.unsticks`, failing validation on long/non-ASCII fields, counting owner fixes, emitting an empty block when zero episodes exist, or losing `unsticks` during `restateOutcome`

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Aggregate and render manager unstick episodes and before/after transitions in `bkit stats`
  - **READ:** `docs/observability.md`: `[bkit-stats]` report conventions
  - **READ:** `docs/testing.md`: unit test conventions
  - **UPDATE:** `computeRunFigures` in `.bkit/core/engine/commands/analysis.ts`: add `UnstickTransition`, `UnstickStats`, and `computeUnstickStats(outcomeRows)` to `RunFigures`, `computeRunFigures`, and `runFigureLines` aggregating runs, distinct episodes, commit rows, and before/after effort+model transitions per `RowSource` (`workflow` vs `utility`)
  - **UPDATE:** `runFigureSections` in `.bkit/core/engine/commands/stats.ts`: render `### Manager unsticks` with summary counts and before/after effort and model table when `f.unsticks.episodes > 0`
  - **DEPENDS ON:** 7
  - **DONE WHEN:** `computeUnstickStats` and `renderStatsMarkdown` accurately count episodes and effort/model transitions while separating `workflow` and `utility` rows and omitting empty sections, and all three Task 8 tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/analysis.test.ts` `computeUnstickStats aggregates episodes, runs, rows, and effort/model transitions` fails on missing `unsticks` aggregation or wrong transition counts
    - `.bkit/core/engine/commands/analysis.test.ts` `computeUnstickStats ignores outcomes without unsticks and keeps workflow and utility apart` fails on outcomes without `unsticks` crashing or mixing `workflow` and `utility` sources
    - `.bkit/core/engine/commands/stats.test.ts` `renderStatsMarkdown renders Manager unsticks table with effort and model before and after and omits it when zero episodes recorded` fails on `renderStatsMarkdown` omitting `### Manager unsticks` or effort/model before and after columns when episodes exist, or printing an empty section when zero episodes exist

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Update canonical docs and regenerate `package.json`, `dist/`, mirrors, and capability register
  - **READ:** `.bkit/authoring.md`: docs authoring rules
  - **READ:** `.bkit/core/.bkit/prompts.md`: verify § Orchestrators **Raising a stuck workflow orchestrator** table remains canonical and unchanged
  - **READ:** `docs/architecture.md`: mirror and dist rules
  - **READ:** `docs/testing.md`: static and drift gate commands
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: document `bkit.workflows.<workflow>.escalate`, `bkit counters escalate`, owner-only `counters grant`, `workflows fail` exit 8/17 hand-off and `--escalate-declined`, and `owner-pause` `reason: escalate`
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: document optional `outcome.unsticks` block in § Per-Kind Fields
  - **UPDATE:** `docs/data-schema.md`: document `outcome.unsticks` and frozen `workflow-started.limits["<workflow>.escalate"]`
  - **UPDATE:** `docs/observability.md`: document `## Manager Unsticks`, `### Manager unsticks`, `workflowTelemetry` unsticks row, and `workflows fail` hand-off exit codes
  - **UPDATE:** `package.json`: seed `bkit.workflows.<workflow>.escalate` via `pnpm bkit:generate` and regenerate `dist/`, `.bkit/cli.md`, and host mirrors (`.bkit/core/.bkit/cli.md` and render snapshots were already synced in Tasks 4–5)
  - **UPDATE:** `docs/capabilities.md`: after `pnpm bkit:generate` in this unstaged subagent step, run `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register` so working-tree `docs/capabilities.md` and `DETAILS.md` stay current before `bkit steps finish` commits them (`bkit-generate-graph-refresh-reads-index-not-worktree`); post-commit `pnpm bkit:graph:refresh && pnpm bkit:graph:check` (`build-takeover-tests-leave-capability-graph-stale`) and `pnpm bkit:check:dist` run against the committed tree at Gate 4
  - **DEPENDS ON:** 5, 6, 8
  - **DONE WHEN:** all canonical docs are updated, `pnpm bkit:generate` plus `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register` complete cleanly, and `pnpm bkit:gate:static` and `pnpm bkit check` exit 0
  - **TEST FIRST:** n/a — documentation updates and generated artifacts (`pnpm bkit:generate` and working-tree graph build/register), verified by `pnpm bkit:gate:static` and `pnpm bkit check` (plus post-commit `pnpm bkit:graph:refresh`, `pnpm bkit:graph:check`, and `pnpm bkit:check:dist` at Gate 4)

<!-- bkit:task 9 end -->

### Earlier tasks this group depends on

- TASK 3 (group 1, done): Add manager unstick episode extractor, `bkit counters escalate`, owner-only `counters grant`, and start-time limit freezing — `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/commands/workflow/counters.ts`, `.bkit/core/engine/commands/workflow/workflows.ts`
- TASK 5 (group 1, done): Wire Failure Path exit 8 and exit 17 hand-off routes into all five workflow sources, update `.bkit/instructions.md`, render snapshots, and audit tests — `.bkit/core/workflows/bkit-design.md`, `.bkit/core/workflows/bkit-plan.md`, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/workflows/bkit-ship.md`, `.bkit/instructions.md`, `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`, `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

Reuse Inventory rows left out: 4; Architecture entries left out: 4 — read them in docs/plans/202612/1188-engine-enforce-manager-plan.md § Reuse Inventory and § Architecture & Component Changes.
