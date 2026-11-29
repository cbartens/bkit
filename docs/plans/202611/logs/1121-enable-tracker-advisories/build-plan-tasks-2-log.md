Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 4: `buildGithubProjectAdvisory` permanently false-positives on configured non-Claude installs without root `.mcp.json` — treat `toolset === "unknown"` as satisfied when `!hosts.has("claude")` and rebuilt dist (.bkit/core/engine/checks/after/github.ts, dist/checks/after/github.js)
DONE — TASK 5: `readAgentModelPins` crashes `bkit status` with unhandled `EISDIR`/`ENOENT`/`ENOTDIR` on non-file `.md` entries or non-directory `agents` path — guard directory and file checks plus safe `readDirNames`/`readTextFile` reads and rebuilt dist (.bkit/core/engine/commands/install/doctor.ts, dist/commands/install/doctor.js)
