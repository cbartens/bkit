Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3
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

All three tasks in Group 1 satisfy their `DONE WHEN` criteria, edge cases and Derived Test Matrix rows with zero test-first audit gaps (`Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` in `build-tests-green-1-1.md`).

- **TASK 1:** `LaunchApp`, `DEFAULT_BINARY`, `BINARY_OVERRIDE_ENV` and `launchApp` in `.bkit/core/engine/commands/launch.ts`, plus `CLASSIC_VERBS`, `Verb`, `parseArgs`, `CLASSIC_VERB_HELP`, `printUsage` and `main` in `.bkit/core/engine/cli.ts`, implement `bkit antigravity` (`BKIT_ANTIGRAVITY_BIN` override, detached `args = []` spawn with `.bkit/.env` merged, `Cmd+Q` warning without `opencode serve` probe, extra-flag rejection, and updated `--antigravity` native `invoke_subagent` / `swarm` help text). Unit tests pass via `pnpm bkit:test:file` (`.bkit/core/engine/commands/launch.test.ts`: 40 passed; `.bkit/core/engine/cli.test.ts`: 153 passed).
- **TASK 2:** `runDoctor` in `.bkit/core/engine/commands/install/doctor.ts` names `bkit antigravity` alongside `bkit cursor` and `bkit opencode` in the GUI-isolation advisory, and `SETUP_TIPS` `id: "launchd"` in `.bkit/core/engine/checks/tips/catalogue.ts` includes `h.has("antigravity")`. Unit tests pass via `pnpm bkit:test:file` (`.bkit/core/engine/checks/tips/catalogue.test.ts`: 83 passed; `.bkit/core/engine/commands/install/doctor.test.ts`: 9 passed).
- **TASK 3:** `.bkit/core/.bkit/providers.md` and `.bkit/providers.md` extend `§ macOS GUI-isolation` and `§ MCP config asymmetry — GitHub tracker` for `bkit antigravity` (`BKIT_ANTIGRAVITY_BIN`) and user-scoped `agy mcp add` / `~/.gemini/config/mcp_config.json` setup with zero internal labels (corroborated across `git grep` and `command grep`), `.bkit/core/.bkit/cli.md` and `.bkit/cli.md` list `bkit antigravity`, `pnpm bkit:check:dist` exits 0, `.bkit/core/engine/tools/cli-doc.test.ts` passes (7 passed), and `./node_modules/.bin/bkit check` exits 0 with 0 pending writes.

## Identified Gaps Log

None
