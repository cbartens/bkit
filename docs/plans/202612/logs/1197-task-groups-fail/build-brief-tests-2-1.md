# Brief: group 2 — Carry documentation rows, allow planned fixtures and clarify verify wording (tests)

Plan: Mechanical First-Verify Failures Implementation Plan

## Why and what

### Context

Issue #1197, v6.4, `publish=false`. Convert `docs/plans/202612/logs/1197-task-groups-fail/build-input-1.md`, applying its Q23 A scope, decision `1197-mechanical-verification-boundaries` and the [Q118 A](https://github.com/cbartens/bkit/issues/1197#issuecomment-8033382464) revision.
Keep six tasks in the issue's two groups. `bkit.workflows.plan.tasks` caps: 5 tasks and 25 `TEST FIRST` tests per group; 10 tests across 3 test files per task.

### Narrative

Fix the six direct causes of mechanical first-verify failures: staged-only generation, swallowed generation failures, omitted changed-file checks, missing documentation brief rows, unavailable planned fixtures and the verifier's missing Threat-model wording. Reuse current checks and locks. Workflow routing and narrower verification remain separate issues.

### Success Criteria

- `refresh --worktree` and `lower --worktree` read unstaged files without `git add`; plain commands retain staged-index behavior. The shipped graph script carries the same option.
- `bkit:generate` formats before upgrade, refreshes mirrors and render snapshots despite instruction-registration findings, then returns non-zero for any failed stage. Missing Graphify produces a notice and skips its stage.
- `steps finish` refuses generation failure, timeout and malformed post-generation `package.json` before committing; failures use the existing `steps-finish-generate` record. Existing workflow and test locks remain effective.
- After the existing source and test locks pass, affected test steps, including takeovers, refresh the graph only when Graphify is available and the consumer declares `bkit:graph:refresh`. Unaffected steps skip the refresh.
- A refresh may change only `docs/capabilities.md` and `DETAILS.md`. Any other output stops the step before commit, even when the script exits successfully.
- The changed-file gate schedules slop, instruction, mirror, graph and Markdown-table checks for their matching inputs, preserving existing lock settings.
- Briefs include matching `Documentation Updates` rows for open tasks. Missing or unmatched sections produce no empty subsection.
- Tests steps accept only the planned `tests/fixtures/` paths named on the current group's open tasks' `CREATE` / `UPDATE` lines; unlisted source or fixture edits still return exit 15.
- Verify wording sends adversarial-only spellings outside `DONE WHEN` / `TEST FIRST` to `Notes`; explicitly named requirements still block when unmet. Task 6 changes wording and its shape assertion only, with required register/catalog generation.

### Out of Scope

- Changing `bkit-build.md` multi-step workflow routing (short-circuiting Step 7 `FAIL` / Step 8 pre-verify checks before Opus verify, and running `build-holistic-gate` before Step 10 Opus holistic verify) — split into [#1271 — Route mechanical build failures to fix before Opus verify](https://github.com/cbartens/bkit/issues/1271) (`v6.5`, `next:plan`).
- Narrowing verify scope on post-fix re-checks or post-challenge holistic verifies — tracked in [#1236 — Build verify: narrower re-checks and post-challenge holistic checks](https://github.com/cbartens/bkit/issues/1236) (`v6.5`, `next:design`).
- Model or effort changes for verify helpers — tracked in [#1202 — Investigate lower effort and cheaper models in workflow loops](https://github.com/cbartens/bkit/issues/1202).

### Sensitive-file changes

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

## Where it fits

- Group 1: Fix working-tree generation, finish failures and changed-file checks — done
  - TASK 1: Add worktree graph refresh and ceiling lowering — done
  - TASK 2: Correct generation ordering and refuse failed or stale finish output — done
  - TASK 3: Add the omitted changed-file checks — done
  - TASK 7: Correct the staged-blob check in Task 1's worktree-lowering test — done
- Group 2: Carry documentation rows, allow planned fixtures and clarify verify wording — this group
  - TASK 4: Include matching Documentation Updates in group briefs — open
  - TASK 5: Permit exact planned test fixtures in the tests step — open
  - TASK 6: Add the verify Threat-model wording and its shape assertion — open

## The work

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Include matching Documentation Updates in group briefs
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

- [ ] **TASK 5:** Permit exact planned test fixtures in the tests step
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

- [ ] **TASK 6:** Add the verify Threat-model wording and its shape assertion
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

### Earlier tasks this group depends on

- TASK 2 (group 1, done): Correct generation ordering and refuse failed or stale finish output — `package.json`, `.bkit/core/engine/commands/workflow/steps.ts`, `.bkit/core/engine/commands/workflow/steps.test.ts`, `.bkit/core/engine/audits/repo/package-json.test.ts`, `docs/deferrals.jsonl`, `docs/failures.jsonl`
- TASK 3 (group 1, done): Add the omitted changed-file checks — `scripts/gate/bkit-gate-changed.mjs`, `scripts/gate/bkit-gate-changed.test.mjs`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Failed generation leaves finish uncommitted with its existing failure record | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| FAIL (5766) — Replace success and a committed row with refusal. Retain `verdict=FAIL` and the blocked artifact. After repair, record FAIL once for remediation. | Existing unit case | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| HANDOVER (5771) — Refuse without advancing. Preserve `verdict=HANDOVER` and the artifact. After repair, record HANDOVER once for continuation. | Existing unit case | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| PASS (5776) — Replace the immediate commit and status entry with refusal. Keep `verdict=PASS`, friction kind and build/step attribution. Only a repaired finish records `build-plan-tasks`. | Existing unit case | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Signal (5788) — Replace success and changed HEAD with refusal. Keep the real signalled child, `generate=failed`, `SIGKILL`, no `undefined` and one friction record. | Existing unit case | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Exit 3 (5812) — Replace exit zero and changed HEAD/status with refusal. Retain the exclusion of exit 16, `generate-boom`, child exit 3 and one friction record. | Existing unit case | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Friction (6059) — Replace exit zero with refusal. Keep the earlier test-lock row first and generation failure last, with distinct keys, both exact summaries and at least two rows. | Existing unit case | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Malformed post-generation package metadata refuses with a parse diagnostic for both HEAD workflow shapes | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Generation timeout uses the same refusal and friction path without a commit | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Affected normal and takeover test steps refresh after current locks, with exactly two graph outputs; unaffected steps do not refresh | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| A successful refresh that writes a third file stops the step before commit | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| With Graphify available, an affected test step runs only a declared refresh script and succeeds without one | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Test-step refresh skips absent Graphify and reports refresh failure before a stale commit | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Briefs include matching Documentation Updates rows for open tasks or their referenced docs | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | TASK 4 |
| Missing or unmatched documentation tables omit the subsection | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | TASK 4 |
| Documentation rows belonging only to closed tasks or other groups stay out of the brief | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | TASK 4 |
| Tests finish accepts current-group open-task CREATE/UPDATE fixtures and keeps exit 15 for other source or fixture edits | Unit with real temporary Git/filesystem boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 5 |
| Verify prompt sends unnamed adversarial-only spellings to Notes while retaining explicitly named requirements | Unit, prompt shape only | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | TASK 6 |
