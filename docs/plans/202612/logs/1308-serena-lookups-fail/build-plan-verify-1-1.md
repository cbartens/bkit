Verdict: FAIL
Failures: 1
Fixable: false
Tasks: 1, 2, 4, 5
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Affected test files run in this worktree: `templates-content.test.ts`, `mcp-toolsets.test.ts`, `catalogue.test.ts`, `dogfood-templates.test.ts`, `instructions.test.ts`, `render/trackers.test.ts` → 604 pass, 1 fails: `mcp-toolsets.test.ts` `live .opencode/opencode.json mcp.serena matches the bkit-serena.opencode.json fallback command` (the Task 3 gap). All eight `TEST FIRST` tests pass.
- Task 1: context `excluded_tools` = template `.serena/project.yml` list plus `find_file`, `list_dir`, `read_file`, `search_for_pattern`; `activate_project` absent from both. Real Serena (`~/.local/bin/serena`) started with the context in an empty scratch folder lists only `activate_project`, `find_declaration`, `find_implementations`, `find_referencing_symbols`, `find_symbol`, `get_current_config`, `get_diagnostics_for_file`, `get_symbols_overview`, `initial_instructions`, `list_memories`, `read_memory`; `activate_project` on this worktree then answers `serenaHostTarget` with the worktree-only `bkit-serena.cursor.json` text.
- Task 2: `dist/checks/tips/catalogue.js` carries the same two new strings as `catalogue.ts` (not rebuilt here; compared from the diff).
- Task 3: every adopted copy is byte-equal to its template (`cmp`); `.mcp.json`, `.cursor/mcp.json`, `.serena/project.yml` updated. Real Serena started inside this worktree with the live `.mcp.json` arguments lists the same 11 lookup tools, no editing tool. Not satisfied because of the two live files in the gap below.
- Task 4: no-flag `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` prints nothing, exit 0; all 46 carrier lines (build 16, debug 6, design 11, plan 8, ship 5) carry the sentence. Deviation from the UPDATE field: the three old lines were not moved to `retired`; the execute log gives the reason (each is a prefix of its new line, so sync would re-append). Accepted because the `DONE WHEN` holds. `scripts/gate/bkit-text-ceiling.mjs check`: workflows 59018 words, over the 58512 ceiling by 506; `bkit-text-ceiling.json` unchanged in the group diff. The `DONE WHEN` names this red state until the owner raises the ceiling (plan Q1, accepted in `build-decision-1-1.md`).
- Task 5: no tracked file outside `docs/plans/` names `--context claude-code|codex|ide` (search corroborated on a known hit in the plan). Rendered `.bkit/templates.md`, `.bkit/prompts.md`, `.bkit/providers.md` match their sources in the changed sections; `.agents/plugins/bkit-serena/` is in place. The execute log says the docs were not measured on live hosts. The `.bkit/trackers.md` change is a mirror catch-up of a source line already on the base commit.
- Test-first audit (`build-tests-green-1-1.md`): `Enforced: true`, `Unproven: 0`. Both `delete-still-referenced` gaps (Tasks 2 and 3) are no gap: the only hits outside `docs/plans/` are absence assertions (`dogfood-templates.test.ts:1121`, `:1124`, `catalogue.test.ts:488`), and the rest are archived plan logs.
- Derived Test Matrix: all six rows have their test in a task's `DONE WHEN` / `TEST FIRST`. Documentation Updates: all four rows done.
- Gap routing: the Task 3 gap needs the owner. The edit guard hard-refuses agent edits to `.opencode/opencode.json` and `.codex/config.toml`, and the plan recorded no sensitive-file change, so either the owner merges the new `serena` entries from `scripts/serena/bkit-serena.opencode.json` and `scripts/serena/bkit-serena.codex.toml` himself, or Task 3 drops them.

## Identified Gaps Log

TASK 3: UPDATE `.opencode/opencode.json` and `.codex/config.toml` not done — both `serena` entries still pass `--context ide` / `--context codex` with the old lookup (`.opencode/opencode.json:128-139`, `.codex/config.toml:31-41`); the edit guard's hard tier (`EDIT_LIVE_PATTERNS` in `.claude/hooks/bkit-guardrails.cjs:569-575`) refuses every agent edit to these live files, and the plan's `Sensitive-file changes: None` means the owner has not chosen to edit them himself or to drop them from Task 3; `mcp-toolsets.test.ts` `live .opencode/opencode.json mcp.serena matches the bkit-serena.opencode.json fallback command` fails on it — Fixable: false
