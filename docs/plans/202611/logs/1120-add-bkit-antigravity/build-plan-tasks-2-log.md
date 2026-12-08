Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 4: Repository-local `.bkit/.env` can hijack `bkit antigravity` (and `cursor`/`opencode`) binary execution via `BKIT_ANTIGRAVITY_BIN` and inject code-execution env vars into spawned subprocesses — resolved binary overrides exclusively from `process.env`, stripped binary-override and runtime/loader/shell/git hijack vars in `loadBkitEnv`, rebuilt `dist/`, and verified 42 tests green in `launch.test.ts` (.bkit/core/engine/commands/launch.ts, dist/commands/launch.js)
DONE — TASK 5: Documented `agy mcp add --header "Authorization: Bearer $BKIT_GH_TOKEN"` exposes the write PAT in process `argv` and persists it in plaintext across all Antigravity workspaces without permission, empty-token, scope, or rotation safeguards — preferred Marketplace plugin account sign-in, guarded `agy mcp add` with `${BKIT_GH_TOKEN:?}` and `chmod 600 ~/.gemini/config/mcp_config.json`, added `argv`, plaintext cross-workspace untrusted-repo, and token-rotation warnings in `providers.md`, synced mirror via `bkit upgrade`, and verified `mcp-toolsets.test.ts` green (.bkit/core/.bkit/providers.md, .bkit/providers.md, .bkit/version)
