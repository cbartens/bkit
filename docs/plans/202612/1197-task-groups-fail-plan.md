# Mechanical First-Verify Failures Implementation Plan

## Context

Issue #1197, v6.4, `publish=false`. Convert `docs/plans/202612/logs/1197-task-groups-fail/build-input-1.md`, applying its Q23 A scope, decision `1197-mechanical-verification-boundaries` and the [Q118 A](https://github.com/cbartens/bkit/issues/1197#issuecomment-8033382464) revision.
Keep six tasks in the issue's two groups. `bkit.workflows.plan.tasks` caps: 5 tasks and 25 `TEST FIRST` tests per group; 10 tests across 3 test files per task.

## Narrative

Fix the six direct causes of mechanical first-verify failures: staged-only generation, swallowed generation failures, omitted changed-file checks, missing documentation brief rows, unavailable planned fixtures and the verifier's missing Threat-model wording. Reuse current checks and locks. Workflow routing and narrower verification remain separate issues.

## Success Criteria

- `refresh --worktree` and `lower --worktree` read unstaged files without `git add`; plain commands retain staged-index behavior. The shipped graph script carries the same option.
- `bkit:generate` formats before upgrade, refreshes mirrors and render snapshots despite instruction-registration findings, then returns non-zero for any failed stage. Missing Graphify produces a notice and skips its stage.
- `steps finish` refuses generation failure, timeout and malformed post-generation `package.json` before committing; failures use the existing `steps-finish-generate` record. Existing workflow and test locks remain effective.
- After the existing source and test locks pass, affected test steps, including takeovers, refresh the graph only when Graphify is available and the consumer declares `bkit:graph:refresh`. Unaffected steps skip the refresh.
- A refresh may change only `docs/capabilities.md` and `DETAILS.md`. Any other output stops the step before commit, even when the script exits successfully.
- The changed-file gate schedules slop, instruction, mirror, graph and Markdown-table checks for their matching inputs, preserving existing lock settings.
- Briefs include matching `Documentation Updates` rows for open tasks. Missing or unmatched sections produce no empty subsection.
- Tests steps accept only the planned `tests/fixtures/` paths named on the current group's open tasks' `CREATE` / `UPDATE` lines; unlisted source or fixture edits still return exit 15.
- Verify wording sends adversarial-only spellings outside `DONE WHEN` / `TEST FIRST` to `Notes`; explicitly named requirements still block when unmet. Task 6 changes wording and its shape assertion only, with required register/catalog generation.

## Out of Scope

- Changing `bkit-build.md` multi-step workflow routing (short-circuiting Step 7 `FAIL` / Step 8 pre-verify checks before Opus verify, and running `build-holistic-gate` before Step 10 Opus holistic verify) — split into [#1271 — Route mechanical build failures to fix before Opus verify](https://github.com/cbartens/bkit/issues/1271) (`v6.5`, `next:plan`).
- Narrowing verify scope on post-fix re-checks or post-challenge holistic verifies — tracked in [#1236 — Build verify: narrower re-checks and post-challenge holistic checks](https://github.com/cbartens/bkit/issues/1236) (`v6.5`, `next:design`).
- Model or effort changes for verify helpers — tracked in [#1202 — Investigate lower effort and cheaper models in workflow loops](https://github.com/cbartens/bkit/issues/1202).

## Breaking Changes & Naming Review

The [five original changes](https://github.com/cbartens/bkit/issues/1197#issuecomment-7840569131) and [Q23 A](https://github.com/cbartens/bkit/issues/1197#issuecomment-7934551750) cover the first six entries only. Q118 A adds the four `workflows.md` and `templates.md` entries and the two hash keys they move. This plan reverses [#1051 — Build: the code step leaves dist/ stale and its commit is refused once](https://github.com/cbartens/bkit/issues/1051) Task 3 (`docs/plans/202611/1051-build-code-step-plan.md:142`, which lets a code step land when `bkit:generate` fails) under Q23 A, decided at Decision order step 2 and recorded as decision `1197-mechanical-verification-boundaries` (see Alternative Approaches). The cost: until [#1271 — Route mechanical build failures to fix before Opus verify](https://github.com/cbartens/bkit/issues/1271) lands, a refused `steps finish` (a failed, timed-out or broken `bkit:generate`) sends the whole build to the Failure Path, because no workflow routes that exit. Keep current locks, checks and workflow routes. Add no reviewer or full test pass per task.

**Sensitive-file changes:**

- `scripts/graphify/bkit-graphify.sh` — Add `refresh --worktree` for unstaged edits. Keep plain `refresh` staged. Update only `docs/capabilities.md` and `DETAILS.md`.
- `.bkit/templates/scripts/graphify/bkit-graphify.sh` — Mirror that refresh option and its limits.
- `scripts/gate/bkit-text-ceiling.mjs` — Add `lower --worktree` for working-tree counts. Keep plain `lower` staged and preserve refusal of increases.
- `package.json` — In `bkit:generate`, format sources before `pnpm bkit upgrade`. Run upgrade and refresh render snapshots even after `instructions:sync` findings. Use `refresh --worktree` when Graphify is installed. Return nonzero for any failed stage.
- `.bkit/core/engine/commands/workflow/steps.ts` — Bound code-step generation. Record failure, timeout or malformed post-generation `package.json` under `steps-finish-generate` and stop before commit. After source and test locks pass, refresh only test steps that change graph inputs, including takeovers, through a declared `bkit:graph:refresh` with Graphify available. Refuse failed refreshes or changes outside the two graph outputs. In `sourceTouched`, allow `build-plan-tests` to create or update only the exact `tests/fixtures/` paths on current-group open tasks’ `CREATE` / `UPDATE` lines alongside planned tests. Keep exit 15 for unlisted edits.
- `scripts/gate/bkit-gate-changed.mjs` — Have `planChanged` schedule `bkit:slop:delta` for code, the instructions dry-run and `bkit check` for agent sources, templates or hooks, `bkit:graph:check` for engine TypeScript and `format:tables:check` for changed tracked Markdown. Have `runCli` execute those checks and propagate failures. Skip the graph check with a notice when Graphify is absent.
- `.bkit/core/engine/commands/workflow/steps.test.ts` — Pending confirmation. Task 2 updates only the six existing cases and shared helper mapped in the matrix, and adds only its seven planned `steps.test.ts` cases named in its `TEST FIRST` and the Derived Test Matrix. Task 5 adds only its planned fixture case.
- `.bkit/core/engine/commands/workflow/context.ts` — Pending confirmation. Select documentation rows for open tasks and referenced docs within the existing brief budget. Omit empty sections.
- `.bkit/core/engine/commands/workflow/context.test.ts` — Pending confirmation. Add only Task 4’s three selection and omission cases.
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` — Pending confirmation. Assert only Task 6’s wording and explicit limits.
- `dist/commands/workflow/steps.js` — Pending confirmation. Compile only the Task 2 and 5 changes to `steps.ts`.
- `dist/commands/workflow/context.js` — Pending confirmation. Compile only Task 4’s brief change.
- `.bkit/core/prompts/bkit-build-plan-tests.md` — Pending confirmation. Describe only the exact Task 5 fixture allowance.
- `.bkit/core/prompts/bkit-build-plan-verify.md` — Pending confirmation. Apply Task 6’s `Notes` rule only outside explicit `DONE WHEN` / `TEST FIRST` requirements.
- `.bkit/core/.bkit/prompts.md` — Pending confirmation. Update only those two catalog entries.
- `.bkit/instructions.md` — Pending confirmation. Register only their changed lines. Preserve shared clauses.
- `.bkit/prompts.md` — Pending confirmation. Regenerate only the catalog changes and refresh this path’s existing hash.
- `scripts/gate/bkit-text-ceiling.json` — Pending confirmation. Lower only `prompts` through the prescribed command when the staged total falls. Keep reasons and other ceilings unchanged.
- `.claude/agents/bkit-build-plan-tests.md` — Pending confirmation. Regenerate only this prompt copy and refresh this path’s existing hash.
- `.claude/agents/bkit-build-plan-verify.md` — Pending confirmation. Regenerate only this prompt copy and refresh this path’s existing hash.
- `.cursor/agents/bkit-build-plan-tests.md` — Pending confirmation. Regenerate only this prompt copy and refresh this path’s existing hash.
- `.cursor/agents/bkit-build-plan-verify.md` — Pending confirmation. Regenerate only this prompt copy and refresh this path’s existing hash.
- `.opencode/agents/bkit-build-plan-tests.md` — Pending confirmation. Regenerate only this prompt copy and refresh this path’s existing hash.
- `.opencode/agents/bkit-build-plan-verify.md` — Pending confirmation. Regenerate only this prompt copy and refresh this path’s existing hash.
- `.codex/agents/bkit-build-plan-tests.toml` — Pending confirmation. Regenerate only this prompt copy and refresh this path’s existing hash.
- `.codex/agents/bkit-build-plan-verify.toml` — Pending confirmation. Regenerate only this prompt copy and refresh this path’s existing hash.
- `.agents/plugins/bkit/agents/bkit-build-plan-tests.md` — Pending confirmation. Regenerate only this prompt copy.
- `.agents/plugins/bkit/agents/bkit-build-plan-verify.md` — Pending confirmation. Regenerate only this prompt copy.
- `.bkit/core/.bkit/workflows.md` — Pending confirmation. Task 5 only: in the § Test-first `Write (Step 7, per group)` row, say that `steps finish --step=build-plan-tests` accepts the exact `tests/fixtures/` files the group's open tasks name on `CREATE` / `UPDATE` lines. Keep exit 15 for every other file.
- `.bkit/workflows.md` — Pending confirmation. Regenerate only Task 5's sentence from `.bkit/core/.bkit/workflows.md` and refresh this path's existing hash.
- `.bkit/core/.bkit/templates.md` — Pending confirmation. Task 1 only: in the `pnpm bkit:graph:refresh` row, add the explicit `refresh --worktree` mode. Keep the staged default.
- `.bkit/templates.md` — Pending confirmation. Regenerate only Task 1's row from `.bkit/core/.bkit/templates.md` and refresh this path's existing hash.
- `.bkit/version` — Pending confirmation. Update only eleven existing `canonicalHashes` keys: the catalog, the eight hashed prompt paths above, `.bkit/workflows.md` and `.bkit/templates.md`. Take every value from the tree rebased onto `dev`. Four of the nine keys moved on `dev` at `f483e8207`: `.bkit/prompts.md`, `.opencode/agents/bkit-build-plan-verify.md`, `.codex/agents/bkit-build-plan-tests.toml` and `.codex/agents/bkit-build-plan-verify.toml`. Add no plugin or template hashes. Preserve all other fields.

### Owner review

- [x] **Breaking Changes confirmed:** owner confirmation is not recorded by this converter.

Stop before any unconfirmed protected edit or unexpected generated change. Preserve all 16 recorded Group 1 cases and their locks. Keep graph writes within the two listed outputs. Two workflow-facing changes are proposed. Task 5 changes the exit-15 lock on the tests step: it lets through only the exact planned `tests/fixtures/` paths, and every other file still gets exit 15. Q118 fix 1 edits the Test-first sentence in both `workflows.md` copies to match. No workflow route, guard, snapshot or permission changes.

## Alternative Approaches & Recommendations

Suggested smallest fix, verbatim:

> Fix `bkit:generate` (formatting order, `instructions:sync` non-abort, working-tree `graph:refresh` / `text:ceiling lower`) and `steps finish` failure handling, then add the missing checks to `bkit:gate:changed`, `Documentation Updates` to `bkit context brief`, planned `tests/fixtures/` to `plan-tests`, and the Threat-model note rule to `bkit-build-plan-verify.md`. Leaves Step 7/8/10 workflow routing to [#1271 — Route mechanical build failures to fix before Opus verify](https://github.com/cbartens/bkit/issues/1271).

How it was found, verbatim:

> Seen on real builds (2–9 Dec and 10–16 Dec 2026) and traced in engine code; full evidence in [comment 7762597491](https://github.com/cbartens/bkit/issues/1197#issuecomment-7762597491).

Keep staged defaults and use explicit worktree options. Extend existing checks without adding a review or full test pass per task. Q23 A sets the limits recorded in `docs/decisions.jsonl` under `1197-mechanical-verification-boundaries`.

[check this first] The original generator output was not captured. Refusing a stale commit protects the tree but does not explain the exit. Keep the failure `TRIAGED` until a deterministic fix for its cause lands.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes | `docs/architecture.md` § Package boundaries, Consumer Integration Model, File placement | Covered | Extend producer tooling and engine commands in place; no new boundary or placement rule. Read in Tasks 1, 2, 4 and 5. |
| Technology | `docs/technology.md` | Yes | `docs/technology.md` § Stack, Build & Output, Conventions | Covered | Use existing Node, shell, pnpm, Vitest and Bats tools; no dependency changes. Read in Tasks 1–3. |
| Security | `docs/security.md` | Yes | `docs/security.md` § Trust boundaries, Authorization, Input validation, Word ceiling update; `.agents/rules.md` § Threat model | Covered | Retain approval, lock and fixture boundaries. Read in Tasks 2, 5 and 6. No bypass investigation or demonstrations. |
| Testing | `docs/testing.md` | Yes | `docs/testing.md` § Stack, Where tests live, Test data, Which tier does a behaviour need?, Test first, Authoring rule test coverage | Covered | Extend existing test files; real temporary Git/filesystem boundaries for generation and finish cases. Read in every task. |
| Observability | `docs/observability.md` | Yes | `docs/observability.md` § `[bkit-steps]` prefix; `steps.ts` § generateFailure and recordGenerateFriction | Partial | The doc has no generation-failure detail. Existing code establishes the record contract; Task 2 retains its key and fixes stale-success wording without adding a telemetry schema. |
| Data schema | `docs/data-schema.md` | No — existing record shapes only | `steps.ts` § recordGenerateFriction | Covered for scope | No new persisted fields or database change. |
| Design | `docs/design.md` | No — no UI | None | Not applicable | None. |
| Deployments | `docs/deployments.md` | No — no release, CI or deployment routing change | None | Not applicable | None. |

The document index `.agents/docs.md` and `docs/areas.md` § Area map were consulted. Required authoring reads for implementation remain in the owning prompt tasks.

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `refresh --worktree` rebuilds capabilities and DETAILS from unstaged edits instead of HEAD | Integration | `tests/shell/bkit-graphify-refresh.bats` | TASK 1 |
| `lower --worktree` lowers ceilings from unstaged text without git add | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | TASK 1 |
| Worktree graph refresh preserves plain staged behavior and changes only the two graph documents | Integration | `tests/shell/bkit-graphify-refresh.bats` | TASK 1 |
| Worktree ceiling mode preserves plain staged behavior and refuses increases | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | TASK 1 |
| Failed generation leaves finish uncommitted with its existing failure record | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| FAIL (5766) — Replace success and a committed row with refusal. Retain `verdict=FAIL` and the blocked artifact. After repair, record FAIL once for remediation. | Existing unit case | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| HANDOVER (5771) — Refuse without advancing. Preserve `verdict=HANDOVER` and the artifact. After repair, record HANDOVER once for continuation. | Existing unit case | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| PASS (5776) — Replace the immediate commit and status entry with refusal. Keep `verdict=PASS`, friction kind and build/step attribution. Only a repaired finish records `build-plan-tasks`. | Existing unit case | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Signal (5788) — Replace success and changed HEAD with refusal. Keep the real signalled child, `generate=failed`, `SIGKILL`, no `undefined` and one friction record. | Existing unit case | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Exit 3 (5812) — Replace exit zero and changed HEAD/status with refusal. Retain the exclusion of exit 16, `generate-boom`, child exit 3 and one friction record. | Existing unit case | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Friction (6059) — Replace exit zero with refusal. Keep the earlier test-lock row first and generation failure last, with distinct keys, both exact summaries and at least two rows. | Existing unit case | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Generation formats before upgrade and continues upgrade/snapshots after instruction-sync findings, returning failure overall | Unit with real temporary shell/filesystem boundary | `.bkit/core/engine/audits/repo/package-json.test.ts` | TASK 2 |
| Malformed post-generation package metadata refuses with a parse diagnostic for both HEAD workflow shapes | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Generation timeout uses the same refusal and friction path without a commit | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Affected normal and takeover test steps refresh after current locks, with exactly two graph outputs; unaffected steps do not refresh | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| A successful refresh that writes a third file stops the step before commit | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| With Graphify available, an affected test step runs only a declared refresh script and succeeds without one | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Test-step refresh skips absent Graphify and reports refresh failure before a stale commit | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Generate preserves current lock environment and skips absent Graphify with a notice | Unit with real temporary shell/filesystem boundary | `.bkit/core/engine/audits/repo/package-json.test.ts` | TASK 2 |
| Matching changed files schedule instructions, mirror, graph, slop and Markdown table checks | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | TASK 3 |
| Gate CLI executes selected stages and reports their failures | Unit with real temporary subprocess/filesystem boundary | `scripts/gate/bkit-gate-changed.test.mjs` | TASK 3 |
| Gate skips graph check with a notice when Graphify is absent and avoids checks for unrelated files | Unit with real temporary subprocess/filesystem boundary | `scripts/gate/bkit-gate-changed.test.mjs` | TASK 3 |
| lower --worktree updates ceilings from unstaged prompt edits without git add | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | TASK 7 |
| Briefs include matching Documentation Updates rows for open tasks or their referenced docs | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | TASK 4 |
| Missing or unmatched documentation tables omit the subsection | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | TASK 4 |
| Documentation rows belonging only to closed tasks or other groups stay out of the brief | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | TASK 4 |
| Tests finish accepts current-group open-task CREATE/UPDATE fixtures and keeps exit 15 for other source or fixture edits | Unit with real temporary Git/filesystem boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 5 |
| Verify prompt sends unnamed adversarial-only spellings to Notes while retaining explicitly named requirements | Unit, prompt shape only | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | TASK 6 |
| plan-verify and plan-tests prompts keep the Fixable entry line and the wording restored after Task 6 | Unit, prompt shape only | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | TASK 8 |
| bkit:generate runs build after prettier formats .bkit/core so dist stays fresh for bkit:check:dist | Unit | `.bkit/core/engine/audits/repo/package-json.test.ts` | 9 |
| steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 10 |
| steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 11 |
| lower --worktree refuses before counting while a prompt file is unmerged | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | 12 |
| planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 13 |
| planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 14 |
| briefText budgets Documentation Updates within BRIEF_WORK_WARN_BYTES without starving Reuse Inventory | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 15 |
| briefText matches trailing tasks in Oxford-comma Documentation Updates lists | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 16 |
| refresh --worktree cleans up its scratch index and prints its error when snapshotting fails | Unit | `tests/shell/bkit-graphify-refresh.bats` | 17 |
| lower --worktree refuses before counting while a prompt file is unmerged | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | 18 |
| steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 19 |
| bkit:generate runs build after prettier formats .bkit/core so dist stays fresh for bkit:check:dist | Unit | `.bkit/core/engine/audits/repo/package-json.test.ts` | 20 |
| steps finish refuses a third output from a successful graph refresh | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 21 |
| refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched | Unit | `tests/shell/bkit-graphify-refresh.bats` | 22 |
| planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 23 |
| planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 24 |

## Reuse Inventory

Searches used scoped `rg -l` followed by capped `rg -n` symbol/text matches and relevant source ranges. `docs/capabilities.md` § Register has no matching capability row; existing modules below provide the candidates. Framework practice comes from `docs/technology.md` and `docs/testing.md`: shell/Node process and filesystem primitives, existing script dispatch, temporary Git fixtures and existing Markdown parsing; no framework provides these repository contracts.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Worktree graph generation | `scripts/graphify/bkit-graphify.sh` | `rg -n -m 20 'refresh\|write-tree\|worktree\|staged'`; read refresh and at_commit | Existing staged refresh and register | EXTEND | Add an explicit mode while keeping plain refresh staged; TASK 1. |
| Shipped graph script parity | `.bkit/templates/scripts/graphify/bkit-graphify.sh` | Scoped `rg -l 'graph'`; read refresh usage | Copy-and-own graph template | EXTEND | Carry the authorized worktree option in its existing home; TASK 1. |
| Worktree ceiling lowering | `scripts/gate/bkit-text-ceiling.mjs` | Scoped `rg -n 'stagedLister'`; read lister, CLI and lower | Existing staged lister and lower | EXTEND | Add disk selection without changing owner-only raising; TASK 1. |
| Generation ordering | `package.json` | Scoped `rg -n 'bkit:generate\|format:tables\|bkit:graph'`; read pre-commit | Existing bkit:generate pipeline | EXTEND | Reorder formatting and preserve failure status through required render stages; TASK 2. |
| Failed generation and affected test graph refresh | `.bkit/core/engine/commands/workflow/steps.ts` | Scoped `rg -n 'function finish\|sourceTouched\|bkit:generate'`; read generation/lock blocks | finish, generateFailure, recordGenerateFriction, current locks | EXTEND | Reuse failure and script dispatch paths; TASK 2. |
| Changed-file checks | `scripts/gate/bkit-gate-changed.mjs` | Scoped `rg -n 'planChanged\|runCli'`; read stage selection and dispatch | planChanged and runCli | EXTEND | Add omitted stages to the existing gate; TASK 3. |
| Documentation brief rows | `.bkit/core/engine/commands/workflow/context.ts` | Scoped `rg -n 'planEntries\|briefText\|BRIEF_SECTIONS'`; read planEntries | Existing plan row selection and brief budget | EXTEND | Extend current table selection rather than another brief generator; TASK 4. |
| Planned fixture ownership | `.bkit/core/engine/commands/workflow/steps.ts` | Scoped sourceTouched search; read task parsing and staged file classification | Existing current-group test ownership check | EXTEND | Permit only exact planned fixture files; TASK 5. |
| Fixture instruction | `.bkit/core/prompts/bkit-build-plan-tests.md` | Scoped `rg -l 'fixtures'`; read Mandate | Existing tests-only contract | EXTEND | Clarify the authorized exception without widening other files; TASK 5. |
| Verify Threat-model wording | `.bkit/core/prompts/bkit-build-plan-verify.md` | Scoped `rg -l 'plan-verify'`; read task checks and current threat rule | Existing task verification and Notes | EXTEND | Add the issue's wording only; TASK 6. |
| Prompt catalog and instruction registration | `.bkit/core/.bkit/prompts.md` | Scoped prompt-name search; `.bkit/instructions.md` § Format | Existing catalog and instruction register | EXTEND | Maintain the required descriptions/register, using canonical sources and sync; Tasks 5–6. |

## Architecture & Component Changes

No new components, dependencies, persisted schemas or files. Every task extends the files named in its reuse rows and existing tests. Generated compiler output and host mirrors come from this worktree's sources/build/executable through the prescribed commands, rendered from the tree rebased onto `dev`, never from the pre-rebase worktree state. The rendered host copies keep `dev`'s model pins from `f483e8207`: `bkit-build-plan-tests` on `gpt-6.2-sol`, and `bkit-build-plan-verify` on `gpt-6.3-astra` (Codex) and `gpt-6.2-sol` (OpenCode); inspect scoped deltas and stop on unexpected protected changes. Do not render using another checkout's executable.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `scripts/graphify/bkit-graphify.sh` | Task 1: describe staged default and explicit worktree mode; keep template usage aligned. |
| `scripts/gate/bkit-text-ceiling.mjs` | Task 1: describe explicit worktree lowering and unchanged staged default. |
| `docs/testing.md` | Task 1: in the `Text ceiling` bullet, add `lower --worktree` beside the staged default. |
| `.bkit/core/.bkit/templates.md` | Task 1: in the `pnpm bkit:graph:refresh` row, add `refresh --worktree` beside the staged default; regenerate `.bkit/templates.md`. |
| `.bkit/core/prompts/bkit-build-plan-tests.md` | Task 5: document exact current-group planned fixture allowance. |
| `.bkit/core/.bkit/workflows.md` | Task 5: in the § Test-first `Write (Step 7, per group)` row, accept the planned `tests/fixtures/` files; regenerate `.bkit/workflows.md`. |
| `.bkit/core/prompts/bkit-build-plan-verify.md` | Task 6: add Threat-model Notes wording and keep explicit requirements binding. |
| `.bkit/core/.bkit/prompts.md` | Tasks 5–6: update the corresponding catalog entries alongside source edits. |
| `.bkit/instructions.md` | Tasks 5–6: register changed instructions through the prescribed sync process. |
| `docs/capabilities.md` | Tasks 1–6: regenerate when graph inputs change, including tests steps. |
| `DETAILS.md` | Tasks 1–6: regenerate only the graph embed from the same tree. |
| `docs/deferrals.jsonl` | Task 2: close the four scoped rows after verified fixes. |
| `docs/failures.jsonl` | Task 2 verifies the takeover fix separately from the unexplained generator exit. |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Fix working-tree generation, finish failures and changed-file checks

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Add worktree graph refresh and ceiling lowering
  - **READ:** `docs/architecture.md`: package and generated-output boundaries.
  - **READ:** `docs/technology.md`: shell, Node and package-script conventions.
  - **READ:** `docs/testing.md`: temporary repositories, runners and test-first contracts.
  - **UPDATE:** `scripts/graphify/bkit-graphify.sh`: add `refresh --worktree`, preserving staged default, existing non-generated document text and exactly `docs/capabilities.md` / `DETAILS.md` as generated graph outputs.
  - **UPDATE:** `.bkit/templates/scripts/graphify/bkit-graphify.sh`: mirror the authorized worktree refresh option and usage.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.mjs`: add `lower --worktree`; keep staged default, current refusal rules and owner-only ceiling raises.
  - **UPDATE:** `tests/shell/bkit-graphify-refresh.bats`: add worktree regressions using real temporary Git/filesystem operations; retain staged cases.
  - **UPDATE:** `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`: cover unstaged lowering, default staged selection and refusal of growth using the existing fixture runner.
  - **UPDATE:** `docs/capabilities.md`: regenerate its existing generated region when graph inputs change.
  - **UPDATE:** `DETAILS.md`: regenerate its graph embed from the same tree.
  - **UPDATE:** `docs/testing.md`: in the `Text ceiling` bullet, where it says `lower` and `update` count the files as staged in the index, add the explicit `lower --worktree` mode that counts the files on disk. Keep the staged default for plain `lower`.
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: in the `pnpm bkit:graph:refresh` row, which says the refresh reads the staged files, add the explicit `refresh --worktree` mode. Keep the staged default.
  - **UPDATE:** `.bkit/templates.md`: regenerate the installed copy from `.bkit/core/.bkit/templates.md` and refresh its `.bkit/version` hash.
  - **DONE WHEN:** Both worktree commands update outputs from unstaged edits without git add; defaults remain staged, growth still refuses, only the two graph documents change, and all four TEST FIRST cases plus affected existing tests pass. `docs/testing.md` and both `templates.md` copies describe the worktree modes beside the staged defaults.
  - **TEST FIRST:**
    - `tests/shell/bkit-graphify-refresh.bats` `refresh --worktree reflects unstaged code edits instead of reverting to HEAD` fails on the generated register retaining the staged code instead of the unstaged edit.
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `lower --worktree updates ceilings from unstaged prompt edits without git add` fails on the saved ceiling retaining the staged word count.
    - `tests/shell/bkit-graphify-refresh.bats` `worktree refresh preserves staged defaults and writes only graph documents` fails on worktree output using staged input instead of updating capabilities and DETAILS from disk.
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `worktree lower preserves staged defaults and refuses increases` fails on the explicit mode ignoring the lower disk count while the staged default stays unchanged.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Correct generation ordering and refuse failed or stale finish output
  - **READ:** `.husky/pre-commit`: align source formatting before rendering with lint-staged.
  - **READ:** `docs/architecture.md`: keep producer tooling behind package scripts.
  - **READ:** `docs/technology.md`: build/output conventions and current lock wrappers.
  - **READ:** `docs/security.md`: preserve current workflow, source and test locks.
  - **READ:** `docs/observability.md`: retain existing step diagnostics and friction reporting.
  - **READ:** `docs/testing.md`: real temporary Git/process fixtures and test-first ownership.
  - **UPDATE:** `package.json`: format sources before upgrade; continue upgrade and render snapshot refresh after instruction-sync findings while retaining non-zero overall status; use graph refresh worktree mode only when Graphify is available and preserve current lock settings.
  - **UPDATE:** `finish` in `.bkit/core/engine/commands/workflow/steps.ts`: stop before committing failed generation; bound generation time; explicitly reject malformed working package.json after generation for both HEAD workflow shapes; use the existing failure record and retain workflow restoration and locks.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: after the existing locks pass, run `bkit:graph:refresh` only for normal or takeover test steps that change graph inputs when Graphify is available and the consumer declares the script.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: compare the tree immediately before and after refresh to distinguish generated changes from the planned test edits. Refuse a failed refresh or any change outside `docs/capabilities.md` and `DETAILS.md` before committing.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: reconcile the six existing matrix cases in place (line numbers at `c9707f208`). Rename misleading titles and `landsDespiteFailedGenerate` to describe refusal. Keep all nine planned tests intact.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: report `generate=failed`, the original verdict, the child exit / signal / error and the last 20 output lines. Preserve one `steps-finish-generate/<step>` record per failure with journaling enabled. Correct the stale landing claim in diagnostics, friction detail and command help.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: for each refusal assert nonzero finish, unchanged HEAD and byte-identical status, no completion row or commit, retained source edits and failure evidence. Keep `generate-boom` and one friction row in the shared helper. Use real temporary Git and subprocesses. Repair generation in the fixture and finish the same attempt once, checking current output, one commit and one completion with the original verdict. Keep existing routing and attempt limits.
  - **READ:** `.bkit/core/engine/commands/workflow/steps.ts`: preserve package restoration before returning. Keep exit 13 and original bytes or structured restoration where applicable, including explicit `EISDIR` / `EACCES` write failures. Preserve parse diagnostics, independent hook exit 8, source and test locks and their existing assertions. Use the existing failure path for ordinary generation refusals without adding an exit code or automatic retry.
  - **UPDATE:** `.bkit/core/engine/audits/repo/package-json.test.ts`: assert pipeline order and execute the declared command in isolated fixtures with controlled external commands, retaining real shell/filesystem effects.
  - **UPDATE:** `docs/deferrals.jsonl`: close `1051-build-code-step-challenge-low-bkit-core-engine-commands-workflow-steps-ts-1426`, `1140-graph-refresh-worktree-vs-staged-index-in-bkit-generate`, `1051-build-code-step-review-low-bkit-core-engine-commands-workflow-steps-ts-1861` and `1051-build-code-step-review-low-bkit-core-engine-commands-workflow-steps-ts-1592` through existing ledger tooling after verification.
  - **UPDATE:** `docs/failures.jsonl`: close `build-takeover-tests-leave-capability-graph-stale` with evidence that takeover edits refresh the graph.
  - **READ:** `docs/failures.jsonl`: check the evidence for `steps-finish-bkit-generate-exit-1-flaky` and report whether instruction sync caused the exit. Leave the row `TRIAGED` unless a regression test reproduces the cause and a deterministic fix lands. A successful retry or a refusal to commit is insufficient.
  - **READ:** `.agents/rules.md`: follow § Verify before complete. Run `pnpm build` in this worktree. From a fresh scratch consumer with Graphify available and no refresh script, run `node` with the absolute path to this worktree's `dist/cli.js` and the `TESTS` arguments from `steps.test.ts`. Check the commit and working tree for the planned test edit and no graph changes.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit check` passes after commit formatting. Sync findings allow the required renders and still fail generation. Finish refuses failed, timed-out or malformed generation before commit, records the existing friction key and identifies an unparseable package for both HEAD shapes. Affected normal and takeover steps refresh after locks and reject unexpected outputs. Unaffected steps skip refresh. All nine TEST FIRST cases, the six existing refusal and recovery cases, other affected tests and the scratch consumer check pass. The four deferrals and takeover failure have verified fixes. The generator exit has an evidence-based assessment and may remain `TRIAGED`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish refuses failing bkit:generate instead of silently landing stale outputs` fails on finish committing stale output after generation exits 1.
    - `.bkit/core/engine/audits/repo/package-json.test.ts` `bkit:generate formats before upgrade and keeps running upgrade when instructions:sync exits non-zero` fails on rendering being skipped after sync findings or reading sources before formatting.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish rejects malformed post-generation package for both HEAD workflow shapes` fails on a broken package being committed or reported as a workflow-key change instead of a parse failure.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish bounds generation and records timeout without committing` fails on an unbounded generation call or a timed-out generation reaching commit without its failure record.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `affected normal and takeover tests refresh exactly two graph outputs after existing locks` fails on changed test inputs leaving the graph stale or an unaffected step causing an extra refresh.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish refuses a third output from a successful graph refresh` fails unless the refresh runs, writes both graph documents and an extra file, exits zero and finish returns non-zero with HEAD unchanged.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish skips an undeclared graph refresh script with Graphify available` fails unless two otherwise identical affected steps both commit the planned test edit. Assert one refresh and updated graph files with the script, and no invocation attempt or graph changes without it.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `test graph refresh skips missing Graphify and refuses failed refresh` fails on absent Graphify breaking finish or failed refresh allowing a stale commit.
    - `.bkit/core/engine/audits/repo/package-json.test.ts` `generate retains lock settings and skips missing Graphify with a notice` fails on the generated pipeline dropping lock settings or treating absent Graphify as a failing stage.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Add the omitted changed-file checks
  - **READ:** `docs/technology.md`: existing script names and tool ownership.
  - **READ:** `docs/testing.md`: affected checks, existing locks and script-runner fixtures.
  - **UPDATE:** `planChanged` in `scripts/gate/bkit-gate-changed.mjs`: schedule slop delta for changed code, instructions dry-run and bkit check for agent sources/templates/hooks, graph check for engine TypeScript and table formatting for changed tracked Markdown.
  - **UPDATE:** `runCli` in `scripts/gate/bkit-gate-changed.mjs`: execute selected stages through current checks and locks, propagate failures, and skip graph check cleanly with a notice when Graphify is absent.
  - **UPDATE:** `scripts/gate/bkit-gate-changed.test.mjs`: extend stage selection and CLI regressions using real temporary subprocess/filesystem fixtures with controlled external commands.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** Matching changes trigger the five checks and expose slop, mirror, instruction, graph and table drift before verify; unrelated changes avoid extra stages, missing Graphify skips cleanly, and all three TEST FIRST cases plus affected existing tests pass.
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files` fails on the matching stage being absent from the selected plan.
    - `scripts/gate/bkit-gate-changed.test.mjs` `changed gate executes selected checks and propagates failures` fails on selected mechanical checks not running or their failure being reported as success.
    - `scripts/gate/bkit-gate-changed.test.mjs` `changed gate skips missing Graphify and avoids unrelated stages` fails on missing Graphify failing the gate or unrelated files triggering extra checks.

<!-- bkit:task 3 end -->

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Correct the staged-blob check in Task 1's worktree-lowering test
  - **READ:** `docs/testing.md`: test-first contracts for a planned test the build takes over.
  - **UPDATE:** `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`: in `lower --worktree updates ceilings from unstaged prompt edits without git add`, make the last assertion compare the staged `p1.md` blob with the text the fixture staged, including its trailing newline (compare with `words(5)`, or trim the `git show` output). Keep every other assertion unchanged.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** The test fails only while its staged-blob assertion is wrong and passes once it compares the staged text exactly; the ceiling, record, index and staged-default assertions are unchanged, and no source file changes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `lower --worktree updates ceilings from unstaged prompt edits without git add` fails on the staged `p1.md` blob compared with trimmed text that drops its trailing newline.

<!-- bkit:task 7 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Carry documentation rows, allow planned fixtures and clarify verify wording

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Include matching Documentation Updates in group briefs
  - **READ:** `docs/architecture.md`: extend the existing context command.
  - **READ:** `docs/testing.md`: brief selection and omission regressions.
  - **UPDATE:** `planEntries` in `.bkit/core/engine/commands/workflow/context.ts`: include a `### Documentation Updates` subsection for rows matching open tasks or their referenced docs, using existing parsing, ordering and brief-budget behavior; omit missing or unmatched sections.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/context.test.ts`: exercise matching rows, empty sections and closed/other-group exclusion through existing brief fixtures.
  - **DEPENDS ON:** 3
  - **DONE WHEN:** Every brief whose open tasks reference documented changes includes matching rows; missing/unmatched sections are omitted, closed/other-group-only rows are excluded, and all three TEST FIRST cases plus affected existing tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `briefText includes matching Documentation Updates rows for the group's open tasks` fails on matching documentation work being absent from the brief.
    - `.bkit/core/engine/commands/workflow/context.test.ts` `briefText omits missing or unmatched Documentation Updates` fails on an empty documentation subsection being emitted or a valid plan without the table being rejected.
    - `.bkit/core/engine/commands/workflow/context.test.ts` `briefText excludes documentation belonging only to closed tasks or other groups` fails on unrelated documentation work entering the current group's brief.

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Permit exact planned test fixtures in the tests step
  - **READ:** `docs/architecture.md`: existing engine/test fixture placement.
  - **READ:** `docs/security.md`: keep source/test ownership boundaries.
  - **READ:** `docs/testing.md`: planned tests, fixture ownership and existing-test locks.
  - **READ:** `.bkit/authoring.md`: applicable All Agent-Read Files, Prompts and Workflows, Output Formatting, Prompts Only and Before You Save sections before editing the prompt.
  - **READ:** `.bkit/instructions.md`: inspect the prompt's shared clauses with instructions:show before wording changes.
  - **UPDATE:** `sourceTouched` in `.bkit/core/engine/commands/workflow/steps.ts`: allow only exact `tests/fixtures/` files named on current-group open tasks' CREATE/UPDATE lines; preserve exit 15 for other fixture/source edits and existing locks.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: state this exact fixture allowance alongside planned tests, keeping all other tests-only restrictions.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: align the tests-helper catalog entry with the source change.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: in the § Test-first `Write (Step 7, per group)` row, which says `steps finish --step=build-plan-tests` refuses adding a file a plan `CREATE` line names (exit 15), state that the exact `tests/fixtures/` files named on the current group's open tasks' `CREATE` / `UPDATE` lines are accepted. Keep exit 15 for every other file.
  - **UPDATE:** `.bkit/workflows.md`: regenerate the installed copy from `.bkit/core/.bkit/workflows.md` and refresh its `.bkit/version` hash.
  - **UPDATE:** `.bkit/instructions.md`: register changed wording through the prescribed preview/sync process.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: lower reduced text totals through the prescribed lower command; retain ceilings and reasons otherwise, without raising them.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: test CREATE and UPDATE fixtures in the current open group and refusal of unlisted, closed-task, other-group and ordinary source edits using real temporary Git state.
  - **DEPENDS ON:** 2, 4
  - **DONE WHEN:** Planned current-group CREATE/UPDATE fixture files are accepted and other source/fixture edits still exit 15; the TEST FIRST case and affected existing tests pass; prompt, catalog, both `workflows.md` copies, instruction registration, ceilings and generated host mirrors match this worktree's canonical sources, and the host copies keep `dev`'s model pins.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits` fails on an exact planned fixture being refused with exit 15.

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Add the verify Threat-model wording and its shape assertion
  - **READ:** `docs/security.md`: trust boundaries and existing owner-only controls.
  - **READ:** `.agents/rules.md`: apply the existing Threat-model rule without changing guard behavior.
  - **READ:** `docs/testing.md`: prompt-shape assertions and authoring coverage.
  - **READ:** `.bkit/authoring.md`: applicable All Agent-Read Files, Prompts and Workflows, Output Formatting, Prompts Only and Before You Save sections before editing the prompt.
  - **READ:** `.bkit/instructions.md`: inspect applicable shared clauses with instructions:show.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-verify.md`: put adversarial-only spellings requiring intentional guard circumvention in Notes unless DONE WHEN or TEST FIRST explicitly names them; retain blocking checks for explicitly named requirements. Write no examples or probes.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: assert the wording's Notes rule and explicit-requirement limit only.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: align the verifier catalog entry with the wording.
  - **UPDATE:** `.bkit/instructions.md`: register changed prompt wording through preview/sync; retain exact shared contracts.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: lower reduced totals through the prescribed command without raising any ceiling.
  - **DEPENDS ON:** 2, 5
  - **DONE WHEN:** The planned shape test, instructions.test.ts, instructions-coverage.test.ts, text ceiling check, bkit check and available graph check pass; canonical prompt/catalog/register changes have scoped generated mirrors and graph outputs, with token savings reported. This task contains wording and its shape assertion only, with no bypass investigation, demonstrations or guard changes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build-plan-verify notes adversarial-only bypass spellings outside DONE WHEN instead of blocking` fails on the prompt lacking the Notes rule or its DONE WHEN / TEST FIRST limit.

<!-- bkit:task 6 end -->

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Restore the prompt wording cut to fit the prompts ceiling
  - **READ:** `.bkit/authoring.md`: applicable All Agent-Read Files, Prompts and Workflows and Before You Save sections before editing the prompts.
  - **READ:** `.bkit/instructions.md`: inspect applicable shared clauses with instructions:show.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-verify.md`: restore, word for word as on `dev`, the Step 4 line "Each entry ends `— Fixable: true` or `— Fixable: false`." and the full Step 6 group-gate bullet ("…names it, because the workflow routes that gate. The holistic gate and the final run cover it after the last group."). Keep Task 6's added Notes line.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: restore, word for word as on `dev`, "; the rest of each block says what the test is for", "as the state says" and the Mandate sentence "A test that imports a module not on disk yet is the normal shape of your work; the code step writes that module after you, and the engine proves each test red before it starts." Keep Task 5's `tests/fixtures/` allowance clause.
  - **UPDATE:** `.bkit/instructions.md`: register the restored wording through preview/sync, so it matches both prompts.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: set the `prompts` ceiling back to `dev`'s 86042 and keep its `reason`; never raise it, because only the owner raises a ceiling.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: assert the restored verify and tests prompt wording only.
  - **DEPENDS ON:** 5, 6
  - **DONE WHEN:** `git diff dev...HEAD` on `.bkit/core/prompts/bkit-build-plan-verify.md` shows only Task 6's added Notes line, and on `.bkit/core/prompts/bkit-build-plan-tests.md` only Task 5's `tests/fixtures/` allowance clause; the `prompts` ceiling is 86042; the planned shape test, instructions.test.ts, instructions-coverage.test.ts and bkit check pass, with generated mirrors re-rendered. The text ceiling check may stay over 86042 until the owner runs `pnpm bkit:text:ceiling update`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `plan-verify and plan-tests prompts keep the Fixable entry line and the wording restored after Task 6` fails on the verify prompt lacking "Each entry ends `— Fixable: true` or `— Fixable: false`." and the tests prompt lacking "the engine proves each test red before it starts".

<!-- bkit:task 8 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 9 start -->

- [x] **TASK 9:** `bkit:generate` runs `pnpm build` before `prettier --write .bkit/core`, so any Prettier reformat of an engine `.ts` file leaves `dist/` stale and causes `.husky/pre-commit`'s `pnpm bkit:check:dist` to refuse the code step commit (exit 8) — gaps carried by TASK 20
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `package.json:67` · **Round:** 1
  - **DONE WHEN:** `bkit:generate` in `package.json` formats `.bkit/core` (and `.bkit/shared`, `.bkit/templates`, `.bkit/instructions.md`) before `pnpm build` compiles `.bkit/core/engine/**/*.ts` into `dist/` (or re-runs `pnpm build` after Prettier formats `.bkit/core`), while keeping `prettier --write` before `pnpm bkit upgrade` and `cli:sync` output formatted before `bkit upgrade`; `docs/deployments.md:622` matches the pipeline order, and all existing `package-json.test.ts` tests plus the new ordering test pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/package-json.test.ts` `bkit:generate runs build after prettier formats .bkit/core so dist stays fresh for bkit:check:dist` fails on `calls.lastIndexOf("build")` preceding the `prettier --write` call.

<!-- bkit:task 9 end -->
<!-- bkit:task 10 start -->

- [x] **TASK 10:** `steps finish --step=build-plan-tests` leaves `docs/capabilities.md` and `DETAILS.md` modified on disk after a stray-output refusal, failed refresh, or post-refresh commit/hook refusal (exit 8), so retrying `steps finish` fails immediately with exit 15 (`EXIT_SOURCE_TOUCHED`) on the engine's own generated graph outputs
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1585` · **Round:** 1
  - **DONE WHEN:** `finish` snapshots the pre-refresh state of `GRAPH_OUTPUTS` (`docs/capabilities.md` and `DETAILS.md`) before invoking `bkit:graph:refresh --worktree` and restores them (and removes newly created ones) whenever `refreshGraph` fails/refuses OR any later pre-commit/commit check in `finish` exits non-zero before committing; `sourceTouched` keeps refusing hand edits to `docs/capabilities.md` and `DETAILS.md` (exit 15), and retrying `steps finish --step=build-plan-tests` after removing a stray file or fixing a failing pre-commit hook commits cleanly with exit 0.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15` fails on the second `finish` call exiting `15` with `source: ["DETAILS.md", "docs/capabilities.md"]` after a stray-file refusal or a once-failing pre-commit hook (exit 8).

<!-- bkit:task 10 end -->
<!-- bkit:task 11 start -->

- [x] **TASK 11:** `packageParseProblem` returns `null` when `bkit:generate` overwrites `package.json` with a non-object JSON value (`null`, `[]`, `"text"`) or deletes `package.json` and exits 0, letting `steps finish` commit the broken/deleted manifest (when HEAD lacks `bkit.workflows`) or misreport a `bkit.workflows` key change (exit 13, when HEAD has `bkit.workflows`)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1352` · **Round:** 1
  - **DONE WHEN:** `packageParseProblem` rejects a deleted `package.json` (when `package.json` existed before generation) and any parsed value failing `isRecord(parsed.value)` (such as `null`, arrays, or primitives), reporting a manifest-malformed/missing failure, restoring `bytesBefore`, recording `steps-finish-generate/<step>` friction, and exiting 1 without committing for both HEAD workflow shapes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes` fails on `steps finish` exiting `0` and committing `null` or a deleted `package.json` when HEAD has no `bkit.workflows`, and exiting `13` (`changed bkit.workflows`) when HEAD has `bkit.workflows`.

<!-- bkit:task 11 end -->
<!-- bkit:task 12 start -->

- [x] **TASK 12:** `bkit-text-ceiling.mjs lower --worktree` skips `unmergedText` validation, counting git conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`) and both sides of an unresolved workflow/prompt/rules conflict on disk and writing the corrupted total into `scripts/gate/bkit-text-ceiling.json`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-text-ceiling.mjs:579` · **Round:** 1
  - **DONE WHEN:** Inside a git work tree, `lower --worktree` runs the same `unmergedText(root)` check before counting files on disk as plain `lower`, refusing with exit 1 (`still unmerged`) and leaving `scripts/gate/bkit-text-ceiling.json` byte-identical whenever any counted workflow, prompt, or rules file is unmerged (whether or not the record itself is in conflict).
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `lower --worktree refuses before counting while a prompt file is unmerged` fails on `lower --worktree` exiting `0` and rewriting `bkit-text-ceiling.json` with the conflict-marker word count instead of exiting `1` with `still unmerged`.

<!-- bkit:task 12 end -->
<!-- bkit:task 13 start -->

- [x] **TASK 13:** `planChanged` selects every tracked Markdown file outside `docs/plans/`, `docs/audits/`, and `skills/` for the `tables` stage instead of scoping to `package.json`'s `format:tables:check` targets, causing `bkit:gate:changed` to fail on valid tracked Markdown files outside `format:tables:check` (including `.claude/commands/manage.md`, `.bkit/templates/tracker/bkit-tracker-guide.md`, `.github/SECURITY.md`, and harvest fixtures)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-gate-changed.mjs:235` · **Round:** 1
  - **DONE WHEN:** `planChanged` derives `tableFiles` from the path arguments declared in `package.json`'s `scripts["format:tables:check"]` (excluding `docs/plans/`, `docs/audits/`, and `skills/`, matching `bkit-insert-ignore.mjs` directory walks, and omitting `tableFiles` when no `format:tables:check` script is declared), so `bkit:gate:changed` checks the exact same Markdown scope as `pnpm format:tables:check` and does not fail on host mirrors, templates, or fixtures outside it (updating `mechanicalGateFixture` via takeover if needed so its `format:tables:check` script includes `.bkit/core/.agents`).
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it` fails on `planChanged([".claude/commands/manage.md", ".bkit/templates/tracker/bkit-tracker-guide.md", "docs/testing.md"], root).tableFiles` containing `.claude/commands/manage.md` and `.bkit/templates/tracker/bkit-tracker-guide.md`.

<!-- bkit:task 13 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Takeover rewrite of Task 9's test for ES2022 typecheck

<!-- bkit:task 20 start -->

- [x] **TASK 20:** Replace `findLastIndex` in Task 9's planned test so `pnpm bkit:typecheck:tests` passes under ES2022
  - **READ:** `docs/testing.md`: test-first contracts for a planned test the build takes over.
  - **UPDATE:** `.bkit/core/engine/audits/repo/package-json.test.ts`: in `bkit:generate runs build after prettier formats .bkit/core so dist stays fresh for bkit:check:dist`, replace `calls.findLastIndex(...)` with an ES2022-compatible reverse lookup (e.g., scanning `calls` from the end or using typed index lookup without `findLastIndex`) so `tsc -p tsconfig.test.json` passes with zero `TS2550` / `TS7006` errors while keeping the exact ordering assertion (`build` after `prettier --write` on `.bkit/core`).
  - **DEPENDS ON:** 9
  - **DONE WHEN:** `pnpm bkit:typecheck:tests` (`tsc -p tsconfig.test.json`) exits 0 with no `TS2550` or `TS7006` errors on `.bkit/core/engine/audits/repo/package-json.test.ts`, the ordering assertion in `bkit:generate runs build after prettier formats .bkit/core so dist stays fresh for bkit:check:dist` still passes in Vitest, and no source file changes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/package-json.test.ts` `bkit:generate runs build after prettier formats .bkit/core so dist stays fresh for bkit:check:dist` fails on `calls.findLastIndex` failing `tsc -p tsconfig.test.json` (`TS2550` / `TS7006`) under ES2022.

<!-- bkit:task 20 end -->

<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 1 findings

<!-- bkit:task 14 start -->

- [x] **TASK 14:** `planChanged` omits `.bkit/core/AGENTS.md` and the 16 host hook drivers under `.bkit/core/{.claude,.codex,.cursor,.opencode}/` from `isAgentSource`, so edits to those hook and entry sources skip both the `instructions` dry-run and `bkit check` (`mirror`)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-gate-changed.mjs:84` · **Round:** 1
  - **DONE WHEN:** `AGENT_SOURCE_PREFIXES` includes `.bkit/core/.claude/`, `.bkit/core/.codex/`, `.bkit/core/.cursor/`, and `.bkit/core/.opencode/`, and `AGENT_SOURCE_FILES` includes `.bkit/core/AGENTS.md`, so edits to any host hook driver or `.bkit/core/AGENTS.md` schedule both `instructions` and `bkitCheck` in `planChanged`.
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md` fails on `planChanged` returning `instructions: false` and `bkitCheck: false` for `.bkit/core/.claude/hooks/bkit-guardrails.cjs`, `.bkit/core/.codex/hooks/bkit-guardrails.cjs`, `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`, `.bkit/core/.opencode/plugin/bkit-guardrails.js`, and `.bkit/core/AGENTS.md`.

<!-- bkit:task 14 end -->
<!-- bkit:task 15 start -->

- [x] **TASK 15:** `briefText` pushes `documentationRows` unconditionally ahead of `planEntries` with no `BRIEF_WORK_WARN_BYTES` check, letting large `Documentation Updates` tables overflow the 8 KB work budget and evict `Reuse Inventory` rows and `Architecture` entries
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:1347` · **Round:** 1
  - **DONE WHEN:** `planEntries` budgets `Documentation Updates` rows alongside `Reuse Inventory` rows and `Architecture` entries under `BRIEF_WORK_WARN_BYTES` (keeping `Reuse Inventory` / `Architecture` from being starved by uncapped documentation rows, and reporting any left-out `Documentation Updates` rows in the closing pointer naming `§ Documentation Updates` in `planFile`), while keeping all existing `context.test.ts` brief tests green.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `briefText budgets Documentation Updates within BRIEF_WORK_WARN_BYTES without starving Reuse Inventory` fails on `workBytes` exceeding `BRIEF_WORK_WARN_BYTES` (`8192`) and dropping `Reuse Inventory` rows while emitting all 20 oversized documentation rows uncapped.

<!-- bkit:task 15 end -->
<!-- bkit:task 16 start -->

- [x] **TASK 16:** `documentationRows`'s task-number regex stops before `, and <N>` / `, & <N>` in Oxford-comma task lists (`Tasks 1, 2, and 3` or `Tasks 1–3, and 5`), silently dropping the trailing task and blocking the file-path fallback so the group's brief omits its required documentation row
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:1386` · **Round:** 1
  - **DONE WHEN:** The task-list separator regex in `documentationRows` accepts `, and` and `, &` (Oxford-comma lists and mixed range/list spellings such as `Tasks 1, 2, and 3`, `Tasks 1, 2, & 3`, and `Tasks 1–3, and 5`) so every task number in the list is parsed and matched against open tasks.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `briefText matches trailing tasks in Oxford-comma Documentation Updates lists` fails on `Documentation Updates` rows naming `Tasks 1, 2, and 3` or `Tasks 1–2, and 5` being omitted from Group 2's brief (open tasks 3 and 5).

<!-- bkit:task 16 end -->
<!-- bkit:task 17 start -->

- [x] **TASK 17:** Under `set -euo pipefail`, a snapshot failure in `bkit-graphify.sh refresh --worktree` aborts immediately on `staged=$(...)`, skipping `rm -f "$scratch_index"` (leaking the temporary git index file in `TMPDIR`) and suppressing `[graph] could not snapshot the working tree` in both the repo script and the shipped template
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/graphify/bkit-graphify.sh:470` · **Round:** 1
  - **DONE WHEN:** Both `scripts/graphify/bkit-graphify.sh` and `.bkit/templates/scripts/graphify/bkit-graphify.sh` capture the snapshot subshell exit code safely under `set -euo pipefail` (`rc=0; staged=$(...) || rc=$?`), always remove `"$scratch_index"`, and print `[graph] could not snapshot the working tree` to stderr before exiting 1 on failure.
  - **TEST FIRST:**
    - `tests/shell/bkit-graphify-refresh.bats` `refresh --worktree cleans up its scratch index and prints its error when snapshotting fails` fails on `stderr` missing `could not snapshot the working tree` and `graph-index-*` remaining in `TMPDIR` after `git add -A` fails on an unreadable file.

<!-- bkit:task 17 end -->
<!-- bkit:task 18 start -->

- [x] **TASK 18:** `bkit-text-ceiling.mjs lower --worktree` skips the unmerged-file refusal, counts conflict markers and both conflicted sides as words, and can settle a conflicted ceiling record above the resolved word count without owner approval
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-text-ceiling.mjs:580` · **Round:** 1
  - **DONE WHEN:** Inside a git work tree, `lower --worktree` checks `unmergedText(root)` before counting disk files and refuses with exit 1 (`still unmerged`) and an unchanged `scripts/gate/bkit-text-ceiling.json` whenever any counted workflow, prompt or rules file is unmerged, whether or not the ceiling record is in conflict; plain `lower`, `lower --worktree` on resolved files and all existing `agent-text-ceiling.test.ts` cases still pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `lower --worktree refuses before counting while a prompt file is unmerged` fails on `lower --worktree` exiting 0 and rewriting the ceiling record from conflict-marked disk text instead of refusing with `still unmerged` and leaving the record unchanged.

<!-- bkit:task 18 end -->
<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Takeover update of Task 2's stray-output test for Task 10's rollback contract

<!-- bkit:task 21 start -->

- [x] **TASK 21:** Update Task 2's stray-output graph refresh test to match Task 10's rollback contract
  - **READ:** `docs/testing.md`: test-first contracts for a planned test the build takes over.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: in `steps finish refuses a third output from a successful graph refresh`, update the post-refusal disk assertions for `docs/capabilities.md` and `DETAILS.md` from `"new capabilities\n"` / `"new details\n"` to `"old capabilities\n"` / `"old details\n"`, matching Group 3 Task 10's `restoreGraphOutputs` rollback contract (`steps.ts:1646`) while keeping every other refusal, HEAD, status, and stray-file assertion unchanged.
  - **DEPENDS ON:** 2, 10
  - **DONE WHEN:** `steps finish refuses a third output from a successful graph refresh` passes in `.bkit/core/engine/commands/workflow/steps.test.ts` asserting `docs/capabilities.md` and `DETAILS.md` are restored to `"old capabilities\n"` and `"old details\n"` on stray-output refusal, every other assertion in the test is preserved, and no source file changes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish refuses a third output from a successful graph refresh` fails on asserting `docs/capabilities.md` and `DETAILS.md` still hold `"new capabilities\n"` and `"new details\n"` after stray-output refusal despite Task 10's `restoreGraphOutputs` rollback.

<!-- bkit:task 21 end -->

<!-- bkit:group 6 end -->

<!-- bkit:group 7 start -->

### TASK GROUP 7: Challenge round 1 findings

<!-- bkit:task 19 start -->

- [x] **TASK 19:** A `bkit:generate` script that deletes `package.json` or writes non-object JSON (`null`, `[]`, string or number) and exits 0 bypasses `packageParseProblem`, letting `bkit steps finish` commit a destroyed manifest when `HEAD` lacks `bkit.workflows` or misreport a workflows-key change without restoring `package.json` when `HEAD` has one
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1351` · **Round:** 1
  - **DONE WHEN:** When `package.json` existed before `bkit:generate` ran, `packageParseProblem` refuses a missing `package.json` and any parsed JSON value that is not a plain object (`!isRecord(parsed.value)`), so `steps finish` restores the pre-generation `package.json` bytes, records the `steps-finish-generate/<step>` friction row, logs a `package.json` parse diagnostic (never `changed bkit.workflows`) and exits 1 with `HEAD` and `status.jsonl` unchanged for both HEAD workflow shapes; `dist/commands/workflow/steps.js` is rebuilt to match and existing `steps.test.ts` cases still pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes` fails on `bkit:generate` writing `null` to `package.json` or removing `package.json` and exiting 0 causing `steps finish` to commit the broken or deleted manifest when HEAD has no `bkit.workflows`, or to report `changed bkit.workflows` without restoring `package.json` when HEAD has `bkit.workflows`.

<!-- bkit:task 19 end -->
<!-- bkit:group 7 end -->

<!-- bkit:group 8 start -->

### TASK GROUP 8: Challenge round 2 findings

<!-- bkit:task 22 start -->

- [x] **TASK 22:** `bkit-graphify.sh refresh --worktree` skips the unmerged-paths check that plain `refresh` enforces, snapshotting git conflict markers into the throwaway build and overwriting `docs/capabilities.md` and `DETAILS.md` with corrupted conflict-marked output (and wiping hand-edited sections if a conflict duplicates the `graphify:start` / `graphify:end` markers)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/graphify/bkit-graphify.sh:468` · **Round:** 2
  - **DONE WHEN:** Both `scripts/graphify/bkit-graphify.sh` and `.bkit/templates/scripts/graphify/bkit-graphify.sh` refuse `refresh --worktree` before snapshotting whenever `git ls-files -u` reports unmerged paths, printing `[graph] the index has unmerged paths — resolve them first` to stderr, exiting 1, and leaving `docs/capabilities.md` and `DETAILS.md` unchanged; all existing `tests/shell/bkit-graphify-refresh.bats` cases still pass.
  - **TEST FIRST:**
    - `tests/shell/bkit-graphify-refresh.bats` `refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched` fails on `bash "$GRAPHIFY" refresh --worktree` exiting `0` and writing conflict markers (`<<<<<<<`) into `docs/capabilities.md` and `DETAILS.md` instead of exiting `1` with `unmerged paths` and keeping both files unchanged.

<!-- bkit:task 22 end -->
<!-- bkit:task 23 start -->

- [x] **TASK 23:** `planChanged` omits 59 `canonicalHashes`-tracked mirrors (installed `.bkit/*` catalog/config mirrors, `.bkit/version`, `docs/templates/*`, and root managed entry files `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`) from `bkitCheck` and omits 36 `instructions.ts` corpus files (`docs/templates/bkit-audit-*.md` and `.agents/rules.md`) from `instructions`, so direct edits or stale mirrors on those paths skip `bkit check` and the instructions dry-run in `bkit:gate:changed`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-gate-changed.mjs:103` · **Round:** 2
  - **DONE WHEN:** `planChanged` schedules `bkitCheck` for every installed mirror directory and file checked by `bkit check` (`docs/templates/`, installed `.bkit/*` mirrors and `.bkit/version` excluding `.bkit/*.jsonl` ledgers and `.bkit/stats.md`, plus `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`) and schedules `instructions` for `docs/templates/bkit-audit-*.md` and `.agents/rules.md` (matching `instructions.ts`'s `loadCorpus`), while keeping unrelated files out of both stages and keeping all existing `scripts/gate/bkit-gate-changed.test.mjs` cases green.
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md` fails on `planChanged` returning `bkitCheck: false` for `.bkit/workflows.md`, `.bkit/version`, `docs/templates/bkit-plan.md`, `docs/templates/bkit-audit-security.md`, `AGENTS.md`, `CLAUDE.md`, and `GEMINI.md`, and `instructions: false` for `docs/templates/bkit-audit-security.md` and `.agents/rules.md`.

<!-- bkit:task 23 end -->
<!-- bkit:task 24 start -->

- [x] **TASK 24:** `planChanged` restricts `graphCheck` to `.bkit/core/engine/**/*.ts`, omitting `scripts/harvest/*.mjs`, `scripts/graphify/bkit-graph-*-rules.json`, `docs/capabilities.md`, and `DETAILS.md` even though all of them directly drive `pnpm bkit:graph:check`, so edits to those files skip the graph stage in `bkit:gate:changed` and fail pre-push or CI later
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-gate-changed.mjs:264` · **Round:** 2
  - **DONE WHEN:** `planChanged` sets `graphCheck: true` for `.bkit/core/engine/**/*.ts`, `scripts/harvest/*.{mjs,js,ts}`, `scripts/graphify/bkit-graph-*-rules.json`, `docs/capabilities.md`, and `DETAILS.md`, `docs/testing.md:730` matches the updated `graph` trigger scope, unrelated files still return `graphCheck: false`, and all existing `scripts/gate/bkit-gate-changed.test.mjs` cases still pass.
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs` fails on `planChanged` returning `graphCheck: false` for `scripts/harvest/bkit-harvest.mjs`, `scripts/graphify/bkit-graph-drift-rules.json`, `docs/capabilities.md`, and `DETAILS.md`.

<!-- bkit:task 24 end -->
<!-- bkit:group 8 end -->
