# Brief: group 1 — Escalation settings, preflight, episode counter, cap check, and Failure Path hand-off (tests)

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

- Group 1: Escalation settings, preflight, episode counter, cap check, and Failure Path hand-off — this group
  - TASK 1: Add strict `bkit.workflows.<workflow>.escalate` settings reader and install seeding — open
  - TASK 2: Add `detectInvalidEscalateSettings` preflight advisory and wire it into `runPreflight` — open
  - TASK 3: Add manager unstick episode extractor, `bkit counters escalate`, owner-only `counters grant`, and start-time limit freezing — open
  - TASK 4: Enforce managed-run Failure Path hand-off inside `bkit workflows fail` and sync CLI docs — open
  - TASK 5: Wire Failure Path exit 8 and exit 17 hand-off routes into all five workflow sources, update `.bkit/instructions.md`, render snapshots, and audit tests — open
- Group 2: Run summary, outcome telemetry, `bkit stats`, docs, and generated mirrors — next
  - TASK 6: Render `## Manager Unsticks` in `bkit workflows summary` — open
  - TASK 7: Add `outcome.unsticks` schema/validation and persist it in `bkit workflows close` — open
  - TASK 8: Aggregate and render manager unstick episodes and before/after transitions in `bkit stats` — open
  - TASK 9: Update canonical docs and regenerate `package.json`, `dist/`, mirrors, and capability register — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add strict `bkit.workflows.<workflow>.escalate` settings reader and install seeding
  - **READ:** `docs/architecture.md`: package boundaries and file placement
  - **READ:** `docs/technology.md`: TypeScript and ESM build conventions
  - **READ:** `docs/security.md`: input validation rules
  - **READ:** `docs/testing.md`: unit and integration naming and fixture conventions
  - **READ:** `.bkit/core/engine/commands/install/uninstall.ts`: confirm uninstall cleans newly seeded `bkit.workflows.plan` and `<workflow>.escalate` keys
  - **UPDATE:** `invalidAskSettings` in `.bkit/core/engine/shared/settings.ts`: add `ESCALATE_WORKFLOWS`, `EscalateWorkflow`, `EscalatePoint`, `EscalateSetting`, `SEEDED_ESCALATE_DEFAULTS`, strict `readEscalateSetting(root, workflow)` (no hidden fallback default; accepts `maxEscalate >= 0`), and `invalidEscalateSettings(workflows)`
  - **UPDATE:** `SEEDED_BKIT_DEFAULTS` in `.bkit/core/engine/install/modules/core.ts`: seed `escalate: { ask: true, maxEscalate: 2 }` under `design`, `plan`, `build`, `debug`, and `ship` in `package.json` while preserving existing consumer values
  - **UPDATE:** `.bkit/core/engine/install/modules/core.integration.test.ts`: update the four existing exact `.toEqual` assertions (`1296-1302`, `1309, 1317-1318`, `1339-1341`, and `1643`) to include the newly seeded `escalate` blocks
  - **DONE WHEN:** `readEscalateSetting` reads valid `bkit.workflows.<workflow>.escalate` settings (including `maxEscalate: 0`), fails loudly with no default when missing or invalid, `seedBkitDefaults` seeds all five workflows without overwriting existing values, `bkit uninstall` cleanly handles the newly seeded keys, the four updated `core.integration.test.ts` assertions pass, and all four Task 1 tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/settings.test.ts` `readEscalateSetting returns ok with ask and maxEscalate when configured` fails on missing `readEscalateSetting` export returning configured `ask` and `maxEscalate`
    - `.bkit/core/engine/shared/settings.test.ts` `readEscalateSetting fails loudly with no fallback default when missing or invalid` fails on missing setting returning a fallback default instead of `{ ok: false }` naming `bkit.workflows`
    - `.bkit/core/engine/shared/settings.test.ts` `readEscalateSetting accepts maxEscalate 0 to disable episodes` fails on `maxEscalate: 0` being rejected as invalid
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `seeds bkit.workflows.<workflow>.escalate for all five workflows while preserving existing values` fails on install/upgrade not seeding `escalate` across `design`, `plan`, `build`, `debug`, and `ship` or uninstall failing to clean newly seeded keys

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Add `detectInvalidEscalateSettings` preflight advisory and wire it into `runPreflight`
  - **READ:** `docs/security.md`: input validation rules
  - **READ:** `docs/testing.md`: unit test conventions
  - **UPDATE:** `detectInvalidAskSettings` in `.bkit/core/engine/checks/before/repo.ts`: add `detectInvalidEscalateSettings(cwd)` emitting advisory `bkit-escalate-settings-invalid` with inline fix instructions
  - **UPDATE:** `runPreflight` in `.bkit/core/engine/checks/before/index.ts`: invoke `detectInvalidEscalateSettings(cwd)` alongside `detectInvalidAskSettings(cwd)`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `detectInvalidEscalateSettings` flags invalid `bkit.workflows.<workflow>.escalate` configs with `bkit-escalate-settings-invalid`, `runPreflight` emits it on invalid configs, and both Task 2 tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/before/repo.test.ts` `detectInvalidEscalateSettings flags invalid escalate ask or maxEscalate values` fails on invalid `bkit.workflows.<workflow>.escalate` values producing no `bkit-escalate-settings-invalid` finding
    - `.bkit/core/engine/checks/before/index.test.ts` `runPreflight emits bkit-escalate-settings-invalid when escalate setting is invalid` fails on `runPreflight` not wiring `detectInvalidEscalateSettings` into preflight findings

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Add manager unstick episode extractor, `bkit counters escalate`, owner-only `counters grant`, and start-time limit freezing
  - **READ:** `docs/data-schema.md`: checkout `status.jsonl` record shapes
  - **READ:** `docs/security.md`: role-gated mutation and input validation rules
  - **READ:** `docs/testing.md`: unit test conventions
  - **UPDATE:** `DIRECTED_ROW_TYPES` in `.bkit/core/engine/ledgers/status.ts`: add `UnstickEpisode` and `managerUnstickEpisodes(rows, opts)` counting distinct non-empty `episode` ids of `directed-fix` rows with `by: "manager"`, excluding `by: "owner"`, aggregating `commits`, deduped `files` (tolerating both `string[]` and single `string` values), first `effortBefore`/`modelBefore`, and last `effortAfter`/`modelAfter`, and throwing in `strict: true` mode on missing/empty `episode`
  - **UPDATE:** `countersCommand` in `.bkit/core/engine/commands/workflow/counters.ts`: add `EXIT_MISSING_ESCALATE_SETTING = 5`, `frozenEscalateSetting`, `checkEscalateCap` (scoping active-run `directed-fix` and `allowance-granted` rows by `at >= started.at` matching `runStatusRows` for `merge=union` logs), `formatEscalateOwnerQuestion` (conforming to `question-option-format.test.ts`), and `counters escalate` (`--file`, `--workflow` → exit 0 allowed / exit 1 cap reached with `ask-owner` question + `grantCommand` or `fail` / exit 3 bad status or missing `episode` / exit 5 missing setting)
  - **UPDATE:** `grantLoopAllowance` in `.bkit/core/engine/commands/workflow/counters.ts`: extend `counters grant` for `--point=<workflow>.escalate` (keeping `askPoint` strict on `counters route` / `counters max` and declaring `EXIT_MISSING_ESCALATE_SETTING` in `grant.exitCodes`), bypassing the `build.` decision-file branch, always enforcing an owner `owner-answer` (`by === "owner"` or omitted, never `by === "manager"`) regardless of `limit.ask` strictly after an `owner-pause` (`reason === "escalate"`) AND strictly after any prior `allowance-granted` row for `<workflow>.escalate`, and adding `allowance > 0 ? allowance : 1`
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: in `start`, freeze valid `bkit.workflows.<workflow>.escalate` into `workflow-started.limits["<workflow>.escalate"]` when present in `package.json`, omitting it when absent
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `managerUnstickEpisodes`, `bkit counters escalate`, owner-only `bkit counters grant --point=<workflow>.escalate`, and `workflows start` limit freezing work end to end and all nine Task 3 tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/status.test.ts` `managerUnstickEpisodes groups multiple directed-fix commits by episode, ignores owner rows, and throws in strict mode on missing episode` fails on missing `managerUnstickEpisodes` collapsing same-episode commits, excluding `by: owner`, or throwing on missing `episode` under `strict: true`
    - `.bkit/core/engine/ledgers/status.test.ts` `managerUnstickEpisodes captures first effortBefore/modelBefore, last effortAfter/modelAfter, and string or array files across commits` fails on multi-commit episodes not preserving initial before-values, final after-values, and deduped string/array `files`
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters escalate exits 0 while distinct manager episodes remain under maxEscalate` fails on unknown `escalate` verb or refusing an allowed episode
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters escalate scopes episodes by active run, prefers frozen limits over later package.json edits, and exits 3 on missing episode` fails on earlier-run episodes leaking, frozen limits being ignored after a `package.json` edit, or missing `episode` not exiting 3
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters escalate exits 1 at cap with ask-owner question and grantCommand when ask is true` fails on reaching the cap not exiting 1 or omitting `route: "ask-owner"`, formatted `question`, and `grantCommand`
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters escalate exits 1 with route fail when ask is false or headless` fails on `ask: false` or headless runs not returning `route: "fail"`
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters escalate exits 5 loudly when maxEscalate setting is missing from package.json` fails on missing setting falling back to a default instead of exiting 5 loudly
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters grant for escalate enforces owner-only escalate pause order on build and non-build workflows and raises maxEscalate 0 by 1` fails on `counters grant` rejecting `build.escalate` or non-build `<workflow>.escalate`, permitting `by: manager`, accepting a non-escalate pause or replayed answer, or failing to raise a `maxEscalate: 0` cap by 1
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent` fails on `workflows start` not freezing valid `escalate` settings into `workflow-started.limits["<workflow>.escalate"]` or synthesizing a default when absent

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Enforce managed-run Failure Path hand-off inside `bkit workflows fail` and sync CLI docs
  - **READ:** `docs/architecture.md`: outbox and command package boundaries
  - **READ:** `docs/security.md`: trust boundaries and input validation
  - **READ:** `docs/observability.md`: `[bkit-workflows]` stderr and stdout contracts
  - **READ:** `docs/testing.md`: unit and CLI integration test fixtures
  - **READ:** `guardManaged` in `.bkit/core/hooks/guardrails-context.js`: canonical manage `active` marker detection semantics
  - **UPDATE:** `outboxRoot` in `.bkit/core/engine/commands/lib.ts`: export `isManagedRun(cwd)` checking `<outboxRoot>/manage/*/active` with `lstatSync` matching `guardManaged` fail-closed semantics without throwing on unreadable entries
  - **UPDATE:** `failVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: add `--escalate-declined`, `EXIT_ESCALATE_HANDOFF = 8`, `EXIT_MISSING_ESCALATE_SETTING = 17`, and all camelCase hand-off output keys (`handoff`, `route`, `used`, `max`, `remaining`, `allowance`, `grants`, `ask`, `limitsFrom`, `question`, `grantCommand`, `message`) on `workflowsCommand.verbs.fail`; immediately after flag validation (`workflow`, `fid`, `token`, `nextStep` at `workflows.ts:565`) and **before** `scrubFailureFiles`, `failState`, `probePr`, tracker writes, and `sessionRemoval`, in managed runs with an active `IN_PROGRESS` locked run (`lastRun(fold(readStatusEvents(status)), workflow)?.status === "IN_PROGRESS"`) and without `--escalate-declined`, pass the run's `tree` (feature worktree if present, else checkout top) to `checkEscalateCap`, exiting 17 on missing/invalid setting, exiting 8 with `handoff: "manager"` and concise self-contained `message` while episodes remain, exiting 8 with `handoff: "owner"` + `question` + `grantCommand` + `message` at cap when `ask` is true, and entering the normal Failure Path when cap is used up with `ask: false`, when `--escalate-declined` is passed, on pre-lock failures, or when unmanaged
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: run `pnpm cli:sync` so `cli-doc.test.ts` passes at the Group 1 gate
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `bkit workflows fail` enforces managed-run hand-off before `scrubFailureFiles` and every other Failure Path side effect while keeping unmanaged and pre-lock runs unchanged, `.bkit/core/.bkit/cli.md` is synced (`cli-doc.test.ts` passes), and all five Task 4 tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged` fails on managed `workflows fail` tearing down the run instead of exiting 8 with `handoff: "manager"`, or altering unmanaged or pre-lock failure behavior
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail stops with handoff owner and question at cap when ask is true` fails on cap-reached managed `workflows fail` not exiting 8 with `handoff: "owner"`, `question`, and `grantCommand`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail enters Failure Path when manager declined or cap used up with ask false` fails on `--escalate-declined` or `ask: false` at cap being blocked from normal Failure Path
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail exits 17 loudly in managed run when escalate setting is missing` fails on managed run with missing setting silently defaulting or failing without exit 17
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation` fails on real CLI invocation removing the lock, deleting the session dir, appending `workflow-failed`, or mutating `--error-file`/`--stderr-file` bytes on exit 8 or exit 17

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Wire Failure Path exit 8 and exit 17 hand-off routes into all five workflow sources, update `.bkit/instructions.md`, render snapshots, and audit tests
  - **READ:** `.bkit/authoring.md`: workflow authoring rules
  - **READ:** `.bkit/core/.bkit/workflows.md`: Failure Path and owner-pause contracts
  - **READ:** `docs/security.md`: § Word ceiling update
  - **READ:** `docs/testing.md`: shape-guard rules
  - **READ:** `.bkit/instructions.md`: `## Clauses`, `#### bkit-ship`, and `workflow-failure-held` entries (`instructions-store-clause-text-and-local-entries-need-hand-edits`)
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: add compact Failure Path step 1 `exit 8` (`handoff: manager` → stop and hand to manager / `--escalate-declined` on decline; `handoff: owner` → ask `question` verbatim before `→ record the wait with "{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=escalate → end turn → wait for the answer`, then `owner-answer --field=by=owner`, run `grantCommand` or re-run with `--escalate-declined`) and `exit 17` loud-stop route while keeping one fenced `workflows fail` command, keeping `--point=design.escalate` out of fenced bash blocks, and keeping edits word-neutral within touched passages
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: add the same compact Failure Path `exit 8` and `exit 17` hand-off routes (with `--workflow=plan`) while keeping one fenced `workflows fail` command and word-neutral touched passages
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: add the same compact Failure Path `exit 8` and `exit 17` hand-off routes (with `--workflow=build`) while keeping one fenced `workflows fail` command and word-neutral touched passages
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: add the same compact Failure Path `exit 8` and `exit 17` hand-off routes (with `--workflow=debug`) while keeping one fenced `workflows fail` command and word-neutral touched passages
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: add the same compact Failure Path `exit 8` and `exit 17` hand-off routes (with `--workflow=ship`) ordered **before** line 103 and narrow line 103 to `**Else if** exit non-zero → log Lock removal failed with the printed lock to stderr, then continue` while preserving `ship-invariants.test.ts:836-845` and keeping one fenced `workflows fail` command and word-neutral touched passages
  - **UPDATE:** `.bkit/instructions.md`: add shared Failure Path hand-off clause(s) under `## Clauses` and update `#### bkit-ship` / `workflow-failure-held` entries, then run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: regenerate all five workflow render snapshots via `pnpm vitest run .bkit/core/engine/render -u` so `render/trackers.test.ts` passes at the Group 1 gate
  - **UPDATE:** `REASONS` in `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`: include `"escalate"` in `REASONS` and `"bkit-plan.md"` in expected wait-carrying workflows
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: in the `Failure Path` suite, assert every phase workflow handles `workflows fail` exit 8 hand-off, `--escalate-declined`, and exit 17 loud stop
  - **DEPENDS ON:** 4
  - **DONE WHEN:** all five workflow sources carry consistent Failure Path hand-off routes (including `bkit-ship.md` ordering before line 103), `.bkit/instructions.md` and render snapshots are updated, `pnpm bkit:text:ceiling check` passes (or stops for owner decision with measured deltas per `1180-word-neutral-instruction-budget` / Q3), `instructions.test.ts`, `instructions-coverage.test.ts`, `question-option-format.test.ts`, `counter-prose-audit.test.ts`, `ship-invariants.test.ts`, `render/trackers.test.ts`, and both Task 5 tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every phase workflow Failure Path routes workflows fail exit 8 handoff, --escalate-declined, and exit 17` fails on any of the five phase workflow Failure Path sections missing exit 8 hand-off, `--escalate-declined`, or exit 17 loud-stop routing
    - `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `recognizes escalate owner-pause reason across all five phase workflows` fails on `reason=escalate`, intervening arrows before `→ end turn`, or `bkit-plan.md` owner wait failing `owner-wait-rows.test.ts`

<!-- bkit:task 5 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `readEscalateSetting` returns `{ ok: true, ask, maxEscalate }` when `bkit.workflows.<workflow>.escalate` is valid | Unit | `.bkit/core/engine/shared/settings.test.ts` | 1 |
| `readEscalateSetting` fails loudly with no fallback default when the setting is missing or invalid | Unit | `.bkit/core/engine/shared/settings.test.ts` | 1 |
| `readEscalateSetting` accepts `maxEscalate: 0` to explicitly disable manager unsticks | Unit | `.bkit/core/engine/shared/settings.test.ts` | 1 |
| `bkit install` / `seedBkitDefaults` seeds `bkit.workflows.<workflow>.escalate` for all five workflows while preserving existing values (and `bkit uninstall` handles the seeded keys cleanly) | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 1 |
| `detectInvalidEscalateSettings` reports `bkit-escalate-settings-invalid` for invalid `ask` or `maxEscalate` values | Unit | `.bkit/core/engine/checks/before/repo.test.ts` | 2 |
| `runPreflight` emits `bkit-escalate-settings-invalid` when `package.json` holds an invalid `bkit.workflows.<workflow>.escalate` block | Unit | `.bkit/core/engine/checks/before/index.test.ts` | 2 |
| `managerUnstickEpisodes` groups multi-commit `directed-fix` rows by distinct `episode`, ignores `by: owner` rows, and throws in strict mode on missing `episode` | Unit | `.bkit/core/engine/ledgers/status.test.ts` | 3 |
| `managerUnstickEpisodes` records first `effortBefore`/`modelBefore`, last `effortAfter`/`modelAfter`, and deduped `files` (both array and string forms) across commits in one episode | Unit | `.bkit/core/engine/ledgers/status.test.ts` | 3 |
| `bkit counters escalate` exits 0 with `allowed: true` and remaining count while distinct episodes are below `maxEscalate` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `bkit counters escalate` scopes episode count to the active workflow run (`at >= started.at`), prefers frozen limits over later `package.json` edits, resets across workflows and runs, and exits 3 on missing `episode` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `bkit counters escalate` exits 1 at the cap with `route: "ask-owner"`, formatted question, and ready `grantCommand` when `ask` is true | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `bkit counters escalate` exits 1 with `route: "fail"` at the cap when `ask` is false or headless | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `bkit counters escalate` exits 5 loudly when `bkit.workflows.<workflow>.escalate` is missing from `package.json` and not frozen | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `bkit counters grant --point=<workflow>.escalate` enforces owner `owner-answer` strictly after `owner-pause` (`reason: "escalate"`) and any prior grant on both `build.escalate` and non-build workflows, raises `maxEscalate: 0` to 1, and refuses `by: manager`, non-escalate pauses, or replayed answers | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `bkit workflows start` freezes valid `bkit.workflows.<workflow>.escalate` into `workflow-started.limits["<workflow>.escalate"]` and omits it when absent | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `bkit workflows fail` stops before Failure Path (exit 8, `handoff: "manager"`) in a managed run while episodes remain, while keeping unmanaged runs and pre-lock managed failures unchanged | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| `bkit workflows fail` stops before Failure Path (exit 8, `handoff: "owner"`, question + `grantCommand`) at cap when `ask` is true | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| `bkit workflows fail` enters normal Failure Path when `--escalate-declined` is passed or when cap is used up with `ask: false` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| `bkit workflows fail` exits 17 loudly in a managed run when `escalate` setting is missing | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| Real CLI invocation of managed `bkit workflows fail` preserves the lock file, session directory, `status.jsonl`, and `--error-file`/`--stderr-file` bytes across exit 8 and exit 17 | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 4 |
| All five phase workflows (`design`, `plan`, `build`, `debug`, `ship`) route `workflows fail` exit 8 hand-off, `--escalate-declined`, and exit 17 loud stop in their Failure Path | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `owner-wait-rows.test.ts` validates `reason=escalate` `owner-pause` and `owner-answer` rows across all five phase workflows | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 5 |
| `bkit workflows close` writes sanitized `outcome.unsticks` with distinct episodes and effort/model transitions from `status.jsonl`, omits it when none exist, and preserves it across `restateOutcome` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
