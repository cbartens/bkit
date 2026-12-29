Verdict: PASS
Fixed: 3

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: TASK 22 live-check record missing — `build-live-checks.md` records results for live check (a) Claude auto mode and (b) OpenCode order (and (c)); no edit made (7cff15e26)
DONE — Gap 2: stale JSDoc above `BKIT_OWNER_ASK_ROW` — comment now names the four standard-form rows from `askGlobs` and states that the regex is wider (any program text ending in `bkit` or `cli.js` / `cli.ts`, an optional `* `, the quoted, variable and `--by owner` spellings); regex unchanged, since it matches all four current rows; `host-permissions.test.ts` passes; `dist/checks/after/host-permissions.js` changed (the comment is emitted) and is not staged (.bkit/core/engine/checks/after/host-permissions.ts)
DONE — Gap 3: `opencode-permission` entry named only the shared file — `- source:` now names `.bkit/shared/.opencode/opencode.json` `permission` with its `bash` map extended by `buildOpencodeShellPermissions` in `.bkit/core/engine/install/shell-permissions.ts`; no parser reads `- source:` under `## Permissions` (`parseLocal` reads only `## Local Instructions`, `checkPermissions` reads only `- tier:`, `- count:` and the fenced blocks); `instructions.ts` exit 0, `instructions-sources.test.ts` passes (.bkit/instructions.md)

