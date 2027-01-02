# Build Skills Installed

## Technologies Identified

- Serena MCP server (contexts, `project.yml`, `activate_project`)
- YAML templates
- JSON host configs (Claude, OpenCode, Cursor, Antigravity plugin)
- TOML host config (Codex)
- Bash (`/bin/bash -c` lookups, launcher script)
- Antigravity workspace plugins
- TypeScript (engine `catalogue.ts`)
- Vitest (unit tests)
- Markdown docs and shared instruction clauses

## Already Installed

- `setup-serena-mcp` (Serena)
- `bash-scripting`, `bats-testing-patterns` (bash)
- `vitest`, `test-driven-development`, `property-based-testing` (tests)
- `typescript-advanced-types` (TypeScript)
- `mcp-builder` (MCP)
- `writing-plans`, `executing-plans`, `verification-before-completion`, `systematic-debugging` and the other permanent skills

## Newly Installed

None

## Not Found

- Antigravity plugin authoring: the only hits were `salavender/antigravity-compound-engineering-plugin@*` and `google-deepmind/robotics-antigravity-plugin@*`. Skipped: 3-4 installs each, below the 1000-install bar, and the robotics ones are unrelated to MCP plugins.
- TOML: the hits (`davidlee/doctrine@plan`, `dalestudy/skills@cloudflare` and others) are unrelated to TOML editing and have 143 installs or fewer. Skipped.
- YAML: the top hit, `jnmetacode/superpowers-zh@workflow-runner`, has 978 installs and is unrelated personal-repo content. The other hits (`gitbookio`, `akin-ozer` Helm, `floci-io`) are not YAML-generic and not relevant to Serena context files. Skipped.
