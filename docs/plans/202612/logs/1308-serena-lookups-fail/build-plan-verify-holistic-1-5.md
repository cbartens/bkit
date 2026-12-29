Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

6 of 6 (the plan has 6 groups, Tasks 1–24).

## Integration Gaps

0. Checked across Groups 1–6 (Tasks 1–24):

- **Contexts, launcher, and templates (Tasks 1, 2, 3, 9, 10, 11, 12, 13, 14, 18, 20, 21):** Both `.bkit/templates/scripts/serena/bkit-serena.context.yml` and `bkit-serena.locked.context.yml` set `single_project: false` and exclude all editing, shell, memory, file-reading, and `get_current_config` tools; the locked context also excludes `activate_project`. `bkit-serena-mcp.sh` defaults to the locked context for Cursor, OpenCode, and Antigravity, accepts `--verified-desktop-chat` for Claude Code and Codex, rejects unsafe `project.yml` / `project.local.yml` overrides (`fixed_tools`, `included_optional_tools`, `default_modes`, non-`no-memories` `added_modes`, `language_backend: JetBrains`), guards unset `HOME` (`${HOME:+...}`), and requires `node`/`npm` only for Node-backed language servers (`typescript`, `typescript_vts`, `angular`, `svelte`). Direct `cmp -s` confirmed all seven adopted `scripts/serena/*` files and `.agents/plugins/bkit-serena/plugin.json` are byte-identical to their templates; `bkit-serena.antigravity.json` is deleted in both template and repo copies; `.agents/plugins/bkit-serena/mcp_config.json` differs from its template solely by the Task 11–approved `serena` → `serena_ws` key substitution. Live `.mcp.json`, `.cursor/mcp.json`, `.codex/config.toml`, `.opencode/opencode.json`, and `.serena/project.yml` match the shipped launcher and exclusions (including `get_current_config` and no `activate_project` ban).
- **Engine checks and setup guidance (Tasks 2, 5, 6, 7, 14, 15, 17, 19):** `serenaWorktreeCheck` in `.bkit/core/engine/commands/workflow/worktrees.ts` (matching built `dist/commands/workflow/worktrees.js`) emits `{ canSwitch, reason, searchRoot }` consumed by all five workflows, verifies repository/worktree containment via `git rev-parse --path-format=absolute --git-common-dir` and `fs.realpathSync`, and refuses `activate_project` exclusion, `project.local.yml` overrides, `activation_command`, `ls_specific_settings` command keys (`ls_path`, `ls_base_cmd`, `ls_args`, `ls_extra_args`, including inline and indentless block sequences), non-empty `initial_prompt`, and unsafe mode overrides. `.bkit/core/engine/checks/tips/catalogue.ts` (matching `dist/checks/tips/catalogue.js`) directs Antigravity to `.agents/plugins/bkit-serena/` and `.bkit/templates.md § Serena` without contradicting Task 14's global `--context ide` removal/lock warning, and treats an enabled workspace-alias plugin (`serena_ws`) as wired (`node dist/cli.js check` raises no `serena` tip).
- **Workflows, shared clauses, host mirrors, and text ceiling (Tasks 4, 8, 9, 16, 20, 22, 23, 24):** All 46 subagent dispatch carriers (`bkit-build` 16, `bkit-debug` 6, `bkit-design` 11, `bkit-plan` 8, `bkit-ship` 5) carry `Use only text search there.` across the five workflow sources and all 25 installed host mirrors (`.claude`, `.cursor`, `.opencode`, `.agents/skills`, `.agents/plugins/bkit/skills`). All five workflows invoke `worktrees serena-check --target="{WORKTREE_PATH}"`, require verified desktop-parent isolation plus `canSwitch` before switching, restore `{REPO_ROOT}` conditionally across close, `Failure Path`, handover, and stop exits (including `bkit-build` Decision Pause step 7, `bkit-debug` Loop Question step 5 and Step 2 sub-step 4 Stop, and `bkit-ship` Merge Question step 3 and pre-flush close), and forbid quoting Serena's `Existing project names` list or other checkouts' paths on activation or restoration failure. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 0 with no drift, `node dist/cli.js check` exits 0 with `0 write(s) would occur.`, `pnpm bkit:check:dist` exits 0, and `pnpm bkit:text:ceiling check` exits 0 at `rules 5591, prompts 86042, workflows 59412`.

## Previously Attempted

- Holistic attempts 1–4: `build-plan-verify-holistic-1-1.md` (PASS, Group 1), `build-plan-verify-holistic-1-2.md` (PASS, Groups 1–3; followed by `build-plan-gaps-remediate-holistic-1-2-log.md` for workflow ceiling and holistic gate), `build-plan-verify-holistic-1-3.md` (CONCERNS, 1 fixable setup-tip integration gap; closed by `build-plan-gaps-remediate-holistic-1-3-log.md`), and `build-plan-verify-holistic-1-4.md` (PASS, Groups 1–3).
- Group verifies: Group 1 (`1-1` FAIL → `1-2` PASS, Tasks 1–5), Group 2 (`2-1` CONCERNS → `2-2` CONCERNS, Tasks 6–8, 10; Task 9 alias test carried to Group 3), Group 3 (`3-1` PASS, Task 11), Group 4 (`4-1` FAIL → `build-plan-gaps-remediate-4-1-log.md` → `4-2` FAIL, Tasks 14–15; test takeovers and ceiling raise carried to Group 5), Group 5 (`5-1` PASS, Tasks 21–23 closing Group 4's gaps), and Group 6 (`6-1` FAIL on Task 20 ceiling → `6-2` PASS, Tasks 17–20, 24).

## Notes

- **Checkout verified:** `feat/1308-serena-lookups-fail` at HEAD `263cca822e5ae9ec1387ad23273847be09a1531c`. Read the full plan, all six `build-plan-tasks-*-log.md` files, all ten group and four prior holistic `build-plan-verify-*.md` reports, all three `build-plan-gaps-remediate-*-log.md` logs, all seven `build-decision-1-*.md` records, and the full 9,097-line feature diff `tmp/bkit-diff-1308-serena-lookups-fail.md` (no `partial diff coverage` / `not shown whole` markers). No source, test, or config files were edited; no commits were made.
- **Direct checks run in this verification:**
  - Vitest unit suite across all 10 affected test files (`templates-content.test.ts` 149, `mcp-toolsets.test.ts` 14, `catalogue.test.ts` 102, `dogfood-templates.test.ts` 90, `worktrees.test.ts` 136, `language-server-switch.test.ts` 4, `instructions.test.ts` 150, `trackers.test.ts` 110, `agent-text-ceiling.test.ts` 65, `branding.test.ts` 6): **10/10 files passed, 826/826 tests passed** (0 failed, 0 skipped; existing YAML fixture `mapAsMap` warning unchanged).
  - Static and parity checks: `pnpm bkit:text:ceiling check` exited 0 (`rules 5591, prompts 86042, workflows 59412`); `pnpm bkit:check:dist` exited 0; `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exited 0 (no output / zero drift); `node dist/cli.js check` exited 0 (`0 write(s) would occur.`, no `serena` tip).
  - Real-Serena live-server checks (Tasks 1 and 3) and five-host desktop isolation measurements (Task 9) were not repeated in this verifier; their passing evidence is preserved in Group 1 (`build-plan-verify-1-1.md`, `1-2.md`) and Group 2 (`build-plan-verify-2-1.md`, `2-2.md`) records.
- **Decisions and `bkit-text-ceiling.json` audit:**
  - `build-decision-1-1.md` (`owner`, plan accept), `build-decision-1-2.md` (`owner`, Group 1 Task 3 live config repair), `build-decision-1-3.md` (`owner`, `1B-a, 2B-a, 3B-b`), `build-decision-1-4.md` (`headless`, `assumed: false`, `fixTask: 11`), `build-decision-1-5.md` (`Fix now` for Challenge Round 2 Tasks 12–20).
  - `node dist/cli.js decisions answers` confirmed `build-decision-1-6.md` Q5 (`Fix now`, `by: owner`, `assumed: false`, `fixTask: 23`, approving `workflows=59357`) and `build-decision-1-7.md` Q1 (`Fix now`, `by: owner`, `assumed: false`, `fixTask: 24`, approving `workflows=59412`). No gap was accepted with `assumed: true`, and `scripts/gate/bkit-text-ceiling.json` carries the owner-approved `workflows.ceiling: 59412` with an updated `reason` (`"1308: Task 20 workflow-lookup-return-failure prohibition across 5 workflows (+55)"`), so no ceiling gap exists.
- **Test-first audits and takeovers:** Across all six groups (`build-tests-green-1-2.md`, `2-2.md`, `3-1.md`, `4-2.md`, `5-1.md`, `6-2.md`), every audit reports `Enforced: true`, `Verdict: PASS`, `Unproven: 0`, and zero unresolved gaps (Group 1's two `delete-still-referenced` hits are absence assertions in `dogfood-templates.test.ts` and `catalogue.test.ts`, confirmed via `git grep`). All authorized takeovers — Task 9 (launcher/plugin/Cursor), Task 11 (`dogfood-templates.test.ts` `serena_ws` alias), Task 21 (`templates-content.test.ts:1180` `single_project: false`), Task 22 (`language-server-switch.test.ts` `Failure Path`), and Task 24 (`agent-text-ceiling.test.ts`) — preserve all required assertions with zero test-loosened gaps.
- **Mandatory plan checks:** Every one of the 25 unique `TEST FIRST` test names covering all 30 `Derived Test Matrix` rows exists verbatim in its named test file and passed in the Vitest unit run above. All four `Documentation Updates` rows (`.bkit/core/.bkit/templates.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/providers.md`, `docs/testing.md`) plus the `.agents/skills/setup-serena-mcp/SKILL.md` pointer are complete and mirrored (`templates.md:634`'s `--context ide` mention is Task 14's warning to remove/lock global `--context ide` entries). All six groups satisfy the `bkit.workflows.tasks` plan caps (5, 5, 1, 5, 3, 5 tasks; 8, 8, 1, 7, 3, 5 `TEST FIRST` tests; at most 4 tests across 3 files per task). Error reporting (`bkit-serena-mcp.sh` stderr diagnostics and `serenaWorktreeCheck` structured reasons) conforms to `docs/observability.md`.

## Identified Gaps Log

None
