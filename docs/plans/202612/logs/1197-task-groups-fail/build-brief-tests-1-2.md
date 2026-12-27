# Brief: group 1 — Fix working-tree generation, finish failures and changed-file checks (tests)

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

- Group 1: Fix working-tree generation, finish failures and changed-file checks — this group
  - TASK 1: Add worktree graph refresh and ceiling lowering — done
  - TASK 2: Correct generation ordering and refuse failed or stale finish output — done
  - TASK 3: Add the omitted changed-file checks — done
  - TASK 7: Correct the staged-blob check in Task 1's worktree-lowering test — open
- Group 2: Carry documentation rows, allow planned fixtures and clarify verify wording — next
  - TASK 4: Include matching Documentation Updates in group briefs — open
  - TASK 5: Permit exact planned test fixtures in the tests step — open
  - TASK 6: Add the verify Threat-model wording and its shape assertion — open

## The work

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Correct the staged-blob check in Task 1's worktree-lowering test
  - **READ:** `docs/testing.md`: test-first contracts for a planned test the build takes over.
  - **UPDATE:** `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`: in `lower --worktree updates ceilings from unstaged prompt edits without git add`, make the last assertion compare the staged `p1.md` blob with the text the fixture staged, including its trailing newline (compare with `words(5)`, or trim the `git show` output). Keep every other assertion unchanged.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** The test fails only while its staged-blob assertion is wrong and passes once it compares the staged text exactly; the ceiling, record, index and staged-default assertions are unchanged, and no source file changes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `lower --worktree updates ceilings from unstaged prompt edits without git add` fails on the staged `p1.md` blob compared with trimmed text that drops its trailing newline.

<!-- bkit:task 7 end -->

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Add worktree graph refresh and ceiling lowering — `scripts/graphify/bkit-graphify.sh`, `.bkit/templates/scripts/graphify/bkit-graphify.sh`, `scripts/gate/bkit-text-ceiling.mjs`, `tests/shell/bkit-graphify-refresh.bats`, `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`, `docs/capabilities.md`, `DETAILS.md`, `docs/testing.md`, `.bkit/core/.bkit/templates.md`, `.bkit/templates.md`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `lower --worktree` lowers ceilings from unstaged text without git add | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | TASK 1 |
| Worktree ceiling mode preserves plain staged behavior and refuses increases | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | TASK 1 |
| lower --worktree updates ceilings from unstaged prompt edits without git add | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | TASK 7 |

### Planned tests taken over from earlier tasks

- TASK 7 `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `lower --worktree updates ceilings from unstaged prompt edits without git add` — taken over from TASK 1; rewrite that test case so it fails until this task's code exists
