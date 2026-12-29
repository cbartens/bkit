Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 1: excluded_tools list, read_only, added_modes from .bkit/templates/.serena/project.yml:170
WROTE — TASK 1: `.bkit/core/engine/audits/templates/templates-content.test.ts` `the shipped Serena context bans every editing tool and allows project switching`
WROTE — TASK 1: `.bkit/core/engine/audits/templates/templates-content.test.ts` `the template project.yml does not ban activate_project`
SOURCE — TASK 2: old snippet args (claude-code/codex/ide) from .bkit/templates/scripts/serena/bkit-serena.*.json:1
WROTE — TASK 2: `.bkit/core/engine/audits/templates/templates-content.test.ts` `ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary`
SOURCE — TASK 2: plugin discovery (.agents/plugins/<name>/plugin.json + mcp_config.json) from .bkit/core/engine/checks/tips/detect.ts:550
SOURCE — TASK 2: serenaHostTarget old cursor/antigravity text from .bkit/core/engine/checks/tips/catalogue.ts:113
WROTE — TASK 2: `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` `Antigravity Serena ships as a workspace plugin`
WROTE — TASK 2: `.bkit/core/engine/checks/tips/catalogue.test.ts` `serena tip names the Cursor snippet and the Antigravity workspace plugin`
SOURCE — TASK 3: ADOPTED map and adoption list from .bkit/core/engine/audits/repo/dogfood-templates.test.ts:857
WROTE — TASK 3: `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies`
WROTE — TASK 3: `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `every template has an entry, and every entry is a template`
WROTE — TASK 3: `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` `live .cursor/mcp.json mcpServers.serena matches the bkit-serena.cursor.json fallback command`
