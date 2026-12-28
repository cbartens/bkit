Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 1: Ship the lookup-only context and allow project switching — context file created, activate_project unbanned; both tests pass (.bkit/templates/scripts/serena/bkit-serena.context.yml)
DONE — TASK 2: Point every host and the setup tip at the context, and ship Antigravity plugin — snippets, plugin, tip text, tests updated, dist rebuilt (.bkit/templates/.agents/plugins/bkit-serena/)
BLOCKED — TASK 3: Adopt the change in bkit own checkout — the edit guard refuses edits to live files `.opencode/opencode.json` and `.codex/config.toml` (serena entry needs the new context lookup); all other adopted copies done, so test `mcp-toolsets.test.ts` "live .opencode/opencode.json mcp.serena matches..." stays red until the owner changes those two files
DONE — TASK 4: Have every workflow subagent point the language server at its folder — clause extended in 46 carrier lines, no-flag instructions check clean, snapshots regenerated, render and instructions tests pass; the three old lines are not in `retired` because each is a prefix of its new line and sync would re-append the sentence on every run; the text-ceiling test needs the owner to raise the ceiling (Q1) (.bkit/instructions.md)
DONE — TASK 5: Document each host as measured and re-render the mirrors — templates.md, prompts.md, providers.md, SKILL.md pointer and docs/testing.md updated; `upgrade` re-rendered and kept .agents/plugins/bkit-serena/; no shipped doc names the old contexts; not measured on live hosts (docs describe the shipped design) (.bkit/core/.bkit/templates.md)
BLOCKED — bkit tests changed: machine load stayed above its limit (12 to 30 against 10) for 6 minutes, so the gate had not started; ran oxlint and prettier on the changed files instead (clean) and the affected vitest files (1974 pass, 1 fails: the live .opencode check blocked in Task 3)
DONE — TASK 3: Adopt the change in bkit's own checkout — all adopted copies byte-equal, owner applied .opencode/.codex entries; dogfood-templates, mcp-toolsets, templates-content, catalogue tests pass (345); live serena start-mcp-server from the worktree lists lookup tools only (scripts/serena/)
