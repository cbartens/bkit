# Brief: group 5 — Challenge round 1 findings (tests)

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
- Group 3: Challenge round 1 findings — done
  - TASK 9: `bkit:generate` runs `pnpm build` before `prettier --write .bkit/core`, so any Prettier reformat of an engine `.ts` file leaves `dist/` stale and causes `.husky/pre-commit`'s `pnpm bkit:check:dist` to refuse the code step commit (exit 8) — gaps carried by TASK 20 — done
  - TASK 10: `steps finish --step=build-plan-tests` leaves `docs/capabilities.md` and `DETAILS.md` modified on disk after a stray-output refusal, failed refresh, or post-refresh commit/hook refusal (exit 8), so retrying `steps finish` fails immediately with exit 15 (`EXIT_SOURCE_TOUCHED`) on the engine's own generated graph outputs — done
  - TASK 11: `packageParseProblem` returns `null` when `bkit:generate` overwrites `package.json` with a non-object JSON value (`null`, `[]`, `"text"`) or deletes `package.json` and exits 0, letting `steps finish` commit the broken/deleted manifest (when HEAD lacks `bkit.workflows`) or misreport a `bkit.workflows` key change (exit 13, when HEAD has `bkit.workflows`) — done
  - TASK 12: `bkit-text-ceiling.mjs lower --worktree` skips `unmergedText` validation, counting git conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`) and both sides of an unresolved workflow/prompt/rules conflict on disk and writing the corrupted total into `scripts/gate/bkit-text-ceiling.json` — done
  - TASK 13: `planChanged` selects every tracked Markdown file outside `docs/plans/`, `docs/audits/`, and `skills/` for the `tables` stage instead of scoping to `package.json`'s `format:tables:check` targets, causing `bkit:gate:changed` to fail on valid tracked Markdown files outside `format:tables:check` (including `.claude/commands/manage.md`, `.bkit/templates/tracker/bkit-tracker-guide.md`, `.github/SECURITY.md`, and harvest fixtures) — done
- Group 4: Takeover rewrite of Task 9's test for ES2022 typecheck — done
  - TASK 20: Replace `findLastIndex` in Task 9's planned test so `pnpm bkit:typecheck:tests` passes under ES2022 — done
- Group 5: Challenge round 1 findings — this group
  - TASK 14: `planChanged` omits `.bkit/core/AGENTS.md` and the 16 host hook drivers under `.bkit/core/{.claude,.codex,.cursor,.opencode}/` from `isAgentSource`, so edits to those hook and entry sources skip both the `instructions` dry-run and `bkit check` (`mirror`) — open
  - TASK 15: `briefText` pushes `documentationRows` unconditionally ahead of `planEntries` with no `BRIEF_WORK_WARN_BYTES` check, letting large `Documentation Updates` tables overflow the 8 KB work budget and evict `Reuse Inventory` rows and `Architecture` entries — open
  - TASK 16: `documentationRows`'s task-number regex stops before `, and <N>` / `, & <N>` in Oxford-comma task lists (`Tasks 1, 2, and 3` or `Tasks 1–3, and 5`), silently dropping the trailing task and blocking the file-path fallback so the group's brief omits its required documentation row — open
  - TASK 17: Under `set -euo pipefail`, a snapshot failure in `bkit-graphify.sh refresh --worktree` aborts immediately on `staged=$(...)`, skipping `rm -f "$scratch_index"` (leaking the temporary git index file in `TMPDIR`) and suppressing `[graph] could not snapshot the working tree` in both the repo script and the shipped template — open
  - TASK 18: `bkit-text-ceiling.mjs lower --worktree` skips the unmerged-file refusal, counts conflict markers and both conflicted sides as words, and can settle a conflicted ceiling record above the resolved word count without owner approval — open
- Group 6: Challenge round 1 findings — next
  - TASK 19: A `bkit:generate` script that deletes `package.json` or writes non-object JSON (`null`, `[]`, string or number) and exits 0 bypasses `packageParseProblem`, letting `bkit steps finish` commit a destroyed manifest when `HEAD` lacks `bkit.workflows` or misreport a workflows-key change without restoring `package.json` when `HEAD` has one — open

### Skills to read

None.

## The work

<!-- bkit:task 14 start -->

- [ ] **TASK 14:** `planChanged` omits `.bkit/core/AGENTS.md` and the 16 host hook drivers under `.bkit/core/{.claude,.codex,.cursor,.opencode}/` from `isAgentSource`, so edits to those hook and entry sources skip both the `instructions` dry-run and `bkit check` (`mirror`)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-gate-changed.mjs:84` · **Round:** 1
  - **DONE WHEN:** `AGENT_SOURCE_PREFIXES` includes `.bkit/core/.claude/`, `.bkit/core/.codex/`, `.bkit/core/.cursor/`, and `.bkit/core/.opencode/`, and `AGENT_SOURCE_FILES` includes `.bkit/core/AGENTS.md`, so edits to any host hook driver or `.bkit/core/AGENTS.md` schedule both `instructions` and `bkitCheck` in `planChanged`.
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md` fails on `planChanged` returning `instructions: false` and `bkitCheck: false` for `.bkit/core/.claude/hooks/bkit-guardrails.cjs`, `.bkit/core/.codex/hooks/bkit-guardrails.cjs`, `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`, `.bkit/core/.opencode/plugin/bkit-guardrails.js`, and `.bkit/core/AGENTS.md`.

<!-- bkit:task 14 end -->

<!-- bkit:task 15 start -->

- [ ] **TASK 15:** `briefText` pushes `documentationRows` unconditionally ahead of `planEntries` with no `BRIEF_WORK_WARN_BYTES` check, letting large `Documentation Updates` tables overflow the 8 KB work budget and evict `Reuse Inventory` rows and `Architecture` entries
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:1347` · **Round:** 1
  - **DONE WHEN:** `planEntries` budgets `Documentation Updates` rows alongside `Reuse Inventory` rows and `Architecture` entries under `BRIEF_WORK_WARN_BYTES` (keeping `Reuse Inventory` / `Architecture` from being starved by uncapped documentation rows, and reporting any left-out `Documentation Updates` rows in the closing pointer naming `§ Documentation Updates` in `planFile`), while keeping all existing `context.test.ts` brief tests green.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `briefText budgets Documentation Updates within BRIEF_WORK_WARN_BYTES without starving Reuse Inventory` fails on `workBytes` exceeding `BRIEF_WORK_WARN_BYTES` (`8192`) and dropping `Reuse Inventory` rows while emitting all 20 oversized documentation rows uncapped.

<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->

- [ ] **TASK 16:** `documentationRows`'s task-number regex stops before `, and <N>` / `, & <N>` in Oxford-comma task lists (`Tasks 1, 2, and 3` or `Tasks 1–3, and 5`), silently dropping the trailing task and blocking the file-path fallback so the group's brief omits its required documentation row
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:1386` · **Round:** 1
  - **DONE WHEN:** The task-list separator regex in `documentationRows` accepts `, and` and `, &` (Oxford-comma lists and mixed range/list spellings such as `Tasks 1, 2, and 3`, `Tasks 1, 2, & 3`, and `Tasks 1–3, and 5`) so every task number in the list is parsed and matched against open tasks.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `briefText matches trailing tasks in Oxford-comma Documentation Updates lists` fails on `Documentation Updates` rows naming `Tasks 1, 2, and 3` or `Tasks 1–2, and 5` being omitted from Group 2's brief (open tasks 3 and 5).

<!-- bkit:task 16 end -->

<!-- bkit:task 17 start -->

- [ ] **TASK 17:** Under `set -euo pipefail`, a snapshot failure in `bkit-graphify.sh refresh --worktree` aborts immediately on `staged=$(...)`, skipping `rm -f "$scratch_index"` (leaking the temporary git index file in `TMPDIR`) and suppressing `[graph] could not snapshot the working tree` in both the repo script and the shipped template
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/graphify/bkit-graphify.sh:470` · **Round:** 1
  - **DONE WHEN:** Both `scripts/graphify/bkit-graphify.sh` and `.bkit/templates/scripts/graphify/bkit-graphify.sh` capture the snapshot subshell exit code safely under `set -euo pipefail` (`rc=0; staged=$(...) || rc=$?`), always remove `"$scratch_index"`, and print `[graph] could not snapshot the working tree` to stderr before exiting 1 on failure.
  - **TEST FIRST:**
    - `tests/shell/bkit-graphify-refresh.bats` `refresh --worktree cleans up its scratch index and prints its error when snapshotting fails` fails on `stderr` missing `could not snapshot the working tree` and `graph-index-*` remaining in `TMPDIR` after `git add -A` fails on an unreadable file.

<!-- bkit:task 17 end -->

<!-- bkit:task 18 start -->

- [ ] **TASK 18:** `bkit-text-ceiling.mjs lower --worktree` skips the unmerged-file refusal, counts conflict markers and both conflicted sides as words, and can settle a conflicted ceiling record above the resolved word count without owner approval
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-text-ceiling.mjs:580` · **Round:** 1
  - **DONE WHEN:** Inside a git work tree, `lower --worktree` checks `unmergedText(root)` before counting disk files and refuses with exit 1 (`still unmerged`) and an unchanged `scripts/gate/bkit-text-ceiling.json` whenever any counted workflow, prompt or rules file is unmerged, whether or not the ceiling record is in conflict; plain `lower`, `lower --worktree` on resolved files and all existing `agent-text-ceiling.test.ts` cases still pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `lower --worktree refuses before counting while a prompt file is unmerged` fails on `lower --worktree` exiting 0 and rewriting the ceiling record from conflict-marked disk text instead of refusing with `still unmerged` and leaving the record unchanged.

<!-- bkit:task 18 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `refresh --worktree` rebuilds capabilities and DETAILS from unstaged edits instead of HEAD | Integration | `tests/shell/bkit-graphify-refresh.bats` | TASK 1 |
| `lower --worktree` lowers ceilings from unstaged text without git add | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | TASK 1 |
| Worktree graph refresh preserves plain staged behavior and changes only the two graph documents | Integration | `tests/shell/bkit-graphify-refresh.bats` | TASK 1 |
| Worktree ceiling mode preserves plain staged behavior and refuses increases | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | TASK 1 |
| Matching changed files schedule instructions, mirror, graph, slop and Markdown table checks | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | TASK 3 |
| Gate CLI executes selected stages and reports their failures | Unit with real temporary subprocess/filesystem boundary | `scripts/gate/bkit-gate-changed.test.mjs` | TASK 3 |
| Gate skips graph check with a notice when Graphify is absent and avoids checks for unrelated files | Unit with real temporary subprocess/filesystem boundary | `scripts/gate/bkit-gate-changed.test.mjs` | TASK 3 |
| lower --worktree updates ceilings from unstaged prompt edits without git add | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | TASK 7 |
| Briefs include matching Documentation Updates rows for open tasks or their referenced docs | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | TASK 4 |
| Missing or unmatched documentation tables omit the subsection | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | TASK 4 |
| Documentation rows belonging only to closed tasks or other groups stay out of the brief | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | TASK 4 |
| lower --worktree refuses before counting while a prompt file is unmerged | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | 12 |
| planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 13 |
| planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 14 |
| briefText budgets Documentation Updates within BRIEF_WORK_WARN_BYTES without starving Reuse Inventory | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 15 |
| briefText matches trailing tasks in Oxford-comma Documentation Updates lists | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 16 |
| refresh --worktree cleans up its scratch index and prints its error when snapshotting fails | Unit | `tests/shell/bkit-graphify-refresh.bats` | 17 |
| lower --worktree refuses before counting while a prompt file is unmerged | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | 18 |

### Planned tests taken over from earlier tasks

- TASK 18 `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `lower --worktree refuses before counting while a prompt file is unmerged` — taken over from TASK 12; rewrite that test case so it fails until this task's code exists
