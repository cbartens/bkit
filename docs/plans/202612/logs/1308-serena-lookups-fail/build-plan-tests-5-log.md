Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 21: single_project: false and activate_project excluded from .bkit/templates/scripts/serena/bkit-serena.locked.context.yml:48
SOURCE — TASK 21: single_project: false from .bkit/templates/scripts/serena/bkit-serena.context.yml:57
SOURCE — TASK 22: Failure Path restore clause from .bkit/core/workflows/bkit-build.md:146
SOURCE — TASK 22: Failure Path restore clause from .bkit/core/workflows/bkit-debug.md:118
SOURCE — TASK 22: Failure Path restore clause from .bkit/core/workflows/bkit-ship.md:102
SOURCE — TASK 23: workflows ceiling 59325 from scripts/gate/bkit-text-ceiling.json:11
PASSES — TASK 21: `.bkit/core/engine/audits/templates/templates-content.test.ts` `ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary`: `.bkit/templates/scripts/serena/bkit-serena.locked.context.yml` already sets `single_project: false` and excludes `activate_project` (landed in Tasks 12/13)
PASSES — TASK 22: `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` `every workflow handover and stop exit after switching restores the language server to the repo root`: `## 🤖 Failure Path` in `.bkit/core/workflows/bkit-build.md`, `bkit-debug.md`, and `bkit-ship.md` already contains `**If** this chat switched projects → **Restore \`{REPO_ROOT}\`**.` (landed in Task 16)
WROTE — TASK 23: `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `bkit's own workflow, prompt and rules text sits exactly at the committed ceilings`
WROTE — TASK 23: `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `bkit's own workflow, prompt and rules text sits exactly at the committed ceilings`
