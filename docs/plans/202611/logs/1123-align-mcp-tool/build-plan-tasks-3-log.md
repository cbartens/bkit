Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 5: Check every installed host in the `serena` setup tip and resolve missing-host and missing-`project.yml` `ask` instructions — updated `serena.fires` to `missingMcpHosts(cwd, "serena")` and added per-host + copy-only `resolve` (`.bkit/core/engine/checks/tips/catalogue.ts`)
DONE — TASK 6: Add `codex-mcp-approval` after `context-fetch` and widen `mcp-scope` and `launchd` tips across hosts in `catalogue.ts` — added `codex-mcp-approval` with per-server `resolve`, widened `mcp-scope` with per-file `resolve`, and widened macOS `launchd` to `hosts(cwd).size > 0` (`.bkit/core/engine/checks/tips/catalogue.ts`)
