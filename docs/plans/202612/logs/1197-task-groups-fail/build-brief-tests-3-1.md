# Brief: group 3 — Challenge round 1 findings (tests)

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
- Group 2: Carry documentation rows, allow planned fixtures and clarify verify wording — done
  - TASK 4: Include matching Documentation Updates in group briefs — done
  - TASK 5: Permit exact planned test fixtures in the tests step — done
  - TASK 6: Add the verify Threat-model wording and its shape assertion — done
  - TASK 8: Restore the prompt wording cut to fit the prompts ceiling — done
- Group 3: Challenge round 1 findings — this group
  - TASK 9: `bkit:generate` runs `pnpm build` before `prettier --write .bkit/core`, so any Prettier reformat of an engine `.ts` file leaves `dist/` stale and causes `.husky/pre-commit`'s `pnpm bkit:check:dist` to refuse the code step commit (exit 8) — open
  - TASK 10: `steps finish --step=build-plan-tests` leaves `docs/capabilities.md` and `DETAILS.md` modified on disk after a stray-output refusal, failed refresh, or post-refresh commit/hook refusal (exit 8), so retrying `steps finish` fails immediately with exit 15 (`EXIT_SOURCE_TOUCHED`) on the engine's own generated graph outputs — open
  - TASK 11: `packageParseProblem` returns `null` when `bkit:generate` overwrites `package.json` with a non-object JSON value (`null`, `[]`, `"text"`) or deletes `package.json` and exits 0, letting `steps finish` commit the broken/deleted manifest (when HEAD lacks `bkit.workflows`) or misreport a `bkit.workflows` key change (exit 13, when HEAD has `bkit.workflows`) — open
  - TASK 12: `bkit-text-ceiling.mjs lower --worktree` skips `unmergedText` validation, counting git conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`) and both sides of an unresolved workflow/prompt/rules conflict on disk and writing the corrupted total into `scripts/gate/bkit-text-ceiling.json` — open
  - TASK 13: `planChanged` selects every tracked Markdown file outside `docs/plans/`, `docs/audits/`, and `skills/` for the `tables` stage instead of scoping to `package.json`'s `format:tables:check` targets, causing `bkit:gate:changed` to fail on valid tracked Markdown files outside `format:tables:check` (including `.claude/commands/manage.md`, `.bkit/templates/tracker/bkit-tracker-guide.md`, `.github/SECURITY.md`, and harvest fixtures) — open
- Group 4: Challenge round 1 findings — next
  - TASK 14: `planChanged` omits `.bkit/core/AGENTS.md` and the 16 host hook drivers under `.bkit/core/{.claude,.codex,.cursor,.opencode}/` from `isAgentSource`, so edits to those hook and entry sources skip both the `instructions` dry-run and `bkit check` (`mirror`) — open
  - TASK 15: `briefText` pushes `documentationRows` unconditionally ahead of `planEntries` with no `BRIEF_WORK_WARN_BYTES` check, letting large `Documentation Updates` tables overflow the 8 KB work budget and evict `Reuse Inventory` rows and `Architecture` entries — open
  - TASK 16: `documentationRows`'s task-number regex stops before `, and <N>` / `, & <N>` in Oxford-comma task lists (`Tasks 1, 2, and 3` or `Tasks 1–3, and 5`), silently dropping the trailing task and blocking the file-path fallback so the group's brief omits its required documentation row — open
  - TASK 17: Under `set -euo pipefail`, a snapshot failure in `bkit-graphify.sh refresh --worktree` aborts immediately on `staged=$(...)`, skipping `rm -f "$scratch_index"` (leaking the temporary git index file in `TMPDIR`) and suppressing `[graph] could not snapshot the working tree` in both the repo script and the shipped template — open
  - TASK 18: `bkit-text-ceiling.mjs lower --worktree` skips the unmerged-file refusal, counts conflict markers and both conflicted sides as words, and can settle a conflicted ceiling record above the resolved word count without owner approval — open
- Group 5: Challenge round 1 findings — later
  - TASK 19: A `bkit:generate` script that deletes `package.json` or writes non-object JSON (`null`, `[]`, string or number) and exits 0 bypasses `packageParseProblem`, letting `bkit steps finish` commit a destroyed manifest when `HEAD` lacks `bkit.workflows` or misreport a workflows-key change without restoring `package.json` when `HEAD` has one — open

### Skills to read

None.

## The work

<!-- bkit:task 9 start -->
- [ ] **TASK 9:** `bkit:generate` runs `pnpm build` before `prettier --write .bkit/core`, so any Prettier reformat of an engine `.ts` file leaves `dist/` stale and causes `.husky/pre-commit`'s `pnpm bkit:check:dist` to refuse the code step commit (exit 8)
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `package.json:67` · **Round:** 1
  - **DONE WHEN:** `bkit:generate` in `package.json` formats `.bkit/core` (and `.bkit/shared`, `.bkit/templates`, `.bkit/instructions.md`) before `pnpm build` compiles `.bkit/core/engine/**/*.ts` into `dist/` (or re-runs `pnpm build` after Prettier formats `.bkit/core`), while keeping `prettier --write` before `pnpm bkit upgrade` and `cli:sync` output formatted before `bkit upgrade`; `docs/deployments.md:622` matches the pipeline order, and all existing `package-json.test.ts` tests plus the new ordering test pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/package-json.test.ts` `bkit:generate runs build after prettier formats .bkit/core so dist stays fresh for bkit:check:dist` fails on `calls.lastIndexOf("build")` preceding the `prettier --write` call.
<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->
- [ ] **TASK 10:** `steps finish --step=build-plan-tests` leaves `docs/capabilities.md` and `DETAILS.md` modified on disk after a stray-output refusal, failed refresh, or post-refresh commit/hook refusal (exit 8), so retrying `steps finish` fails immediately with exit 15 (`EXIT_SOURCE_TOUCHED`) on the engine's own generated graph outputs
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1585` · **Round:** 1
  - **DONE WHEN:** `finish` snapshots the pre-refresh state of `GRAPH_OUTPUTS` (`docs/capabilities.md` and `DETAILS.md`) before invoking `bkit:graph:refresh --worktree` and restores them (and removes newly created ones) whenever `refreshGraph` fails/refuses OR any later pre-commit/commit check in `finish` exits non-zero before committing; `sourceTouched` keeps refusing hand edits to `docs/capabilities.md` and `DETAILS.md` (exit 15), and retrying `steps finish --step=build-plan-tests` after removing a stray file or fixing a failing pre-commit hook commits cleanly with exit 0.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15` fails on the second `finish` call exiting `15` with `source: ["DETAILS.md", "docs/capabilities.md"]` after a stray-file refusal or a once-failing pre-commit hook (exit 8).
<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->
- [ ] **TASK 11:** `packageParseProblem` returns `null` when `bkit:generate` overwrites `package.json` with a non-object JSON value (`null`, `[]`, `"text"`) or deletes `package.json` and exits 0, letting `steps finish` commit the broken/deleted manifest (when HEAD lacks `bkit.workflows`) or misreport a `bkit.workflows` key change (exit 13, when HEAD has `bkit.workflows`)
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1352` · **Round:** 1
  - **DONE WHEN:** `packageParseProblem` rejects a deleted `package.json` (when `package.json` existed before generation) and any parsed value failing `isRecord(parsed.value)` (such as `null`, arrays, or primitives), reporting a manifest-malformed/missing failure, restoring `bytesBefore`, recording `steps-finish-generate/<step>` friction, and exiting 1 without committing for both HEAD workflow shapes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes` fails on `steps finish` exiting `0` and committing `null` or a deleted `package.json` when HEAD has no `bkit.workflows`, and exiting `13` (`changed bkit.workflows`) when HEAD has `bkit.workflows`.
<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->
- [ ] **TASK 12:** `bkit-text-ceiling.mjs lower --worktree` skips `unmergedText` validation, counting git conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`) and both sides of an unresolved workflow/prompt/rules conflict on disk and writing the corrupted total into `scripts/gate/bkit-text-ceiling.json`
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-text-ceiling.mjs:579` · **Round:** 1
  - **DONE WHEN:** Inside a git work tree, `lower --worktree` runs the same `unmergedText(root)` check before counting files on disk as plain `lower`, refusing with exit 1 (`still unmerged`) and leaving `scripts/gate/bkit-text-ceiling.json` byte-identical whenever any counted workflow, prompt, or rules file is unmerged (whether or not the record itself is in conflict).
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `lower --worktree refuses before counting while a prompt file is unmerged` fails on `lower --worktree` exiting `0` and rewriting `bkit-text-ceiling.json` with the conflict-marker word count instead of exiting `1` with `still unmerged`.
<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->
- [ ] **TASK 13:** `planChanged` selects every tracked Markdown file outside `docs/plans/`, `docs/audits/`, and `skills/` for the `tables` stage instead of scoping to `package.json`'s `format:tables:check` targets, causing `bkit:gate:changed` to fail on valid tracked Markdown files outside `format:tables:check` (including `.claude/commands/manage.md`, `.bkit/templates/tracker/bkit-tracker-guide.md`, `.github/SECURITY.md`, and harvest fixtures)
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-gate-changed.mjs:235` · **Round:** 1
  - **DONE WHEN:** `planChanged` derives `tableFiles` from the path arguments declared in `package.json`'s `scripts["format:tables:check"]` (excluding `docs/plans/`, `docs/audits/`, and `skills/`, matching `bkit-insert-ignore.mjs` directory walks, and omitting `tableFiles` when no `format:tables:check` script is declared), so `bkit:gate:changed` checks the exact same Markdown scope as `pnpm format:tables:check` and does not fail on host mirrors, templates, or fixtures outside it (updating `mechanicalGateFixture` via takeover if needed so its `format:tables:check` script includes `.bkit/core/.agents`).
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it` fails on `planChanged([".claude/commands/manage.md", ".bkit/templates/tracker/bkit-tracker-guide.md", "docs/testing.md"], root).tableFiles` containing `.claude/commands/manage.md` and `.bkit/templates/tracker/bkit-tracker-guide.md`.
<!-- bkit:task 13 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `lower --worktree` lowers ceilings from unstaged text without git add | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | TASK 1 |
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
| Tests finish accepts current-group open-task CREATE/UPDATE fixtures and keeps exit 15 for other source or fixture edits | Unit with real temporary Git/filesystem boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 5 |
| bkit:generate runs build after prettier formats .bkit/core so dist stays fresh for bkit:check:dist | Unit | `.bkit/core/engine/audits/repo/package-json.test.ts` | 9 |
| steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 10 |
| steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 11 |
| lower --worktree refuses before counting while a prompt file is unmerged | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | 12 |
| planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 13 |
| planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 14 |
| lower --worktree refuses before counting while a prompt file is unmerged | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | 18 |
| steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 19 |
