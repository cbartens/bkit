<!-- Example. Copy into the repo and own it. -->
<!-- bkit install does not write this file and does not overwrite a copy. -->

# Serena — MCP server in cloud sessions

Use this template after wiring the Serena MCP server in `.bkit/templates.md` § Serena. The provision block installs the `serena` binary in Claude, Cursor and Codex cloud sessions. This template provides no fetch block.

- Provide Node and npm on the server PATH for the TypeScript launcher. The provision block installs neither dependency.
- Verify startup as the session user. After indexing, call `get_symbols_overview` on a known relative file and check the actual symbol.
- Keep Serena on the opened checkout. Desktop trials do not establish cloud isolation. For another worktree or an unavailable server, search the intended absolute path with `rg` or `grep`. See `.bkit/providers.md` § Serena worktree isolation.
- Review the server's tools before granting permissions. The `mcp-servers` entry grants tools for Claude, Cursor CLI and OpenCode. For Codex, pair it with `default_tools_approval_mode = "approve"` on `[mcp_servers.serena]` in `.codex/config.toml`. Antigravity uses UI Permission Grants.

- Secret: none.
- CLI: `uv`, which is pre-installed on the Claude cloud image. When `uv` is absent on another cloud image, the block prints `serena unavailable: uv not installed` to stderr and exits 1 so setup records the gap in `.bkit/.unavailable`. Where the setup script runs as root (Claude cloud), the block pins uv's tool venv and bin dir to world-readable paths, because the session user could not run a binary under root's `$HOME` (mode 0700). Where it runs as the session user (Codex cloud), uv's default paths under `$HOME` work.
- Pin: replace `serena-agent==1.7.0` with the version you run locally, and bump it deliberately.
- Domains: none to declare, because PyPI comes with the cloud allowlist's default package-manager list.

Copy the blocks below into `.agents/context.md`, below `<!-- bkit:end -->`.

<!-- context-fetch:provision serena -->

```bash
# Install the Serena MCP server in cloud if it is absent. The block guards itself and does nothing
# when serena is present.
# A setup script that runs as root would put uv's default paths in /root (mode 0700), which the
# session user cannot read, so root pins the tool venv and its bin dir to world-readable paths.
# Any other user is the session user, so uv's defaults under $HOME work.
command -v serena >/dev/null 2>&1 || {
  command -v uv >/dev/null 2>&1 || { echo "serena unavailable: uv not installed" >&2; exit 1; }
  if [ "$(id -u)" -eq 0 ]; then
    UV_TOOL_DIR=/opt/uv-tools UV_TOOL_BIN_DIR=/usr/local/bin \
      uv tool install serena-agent==1.7.0 && chmod -R a+rX /opt/uv-tools
  else
    uv tool install serena-agent==1.7.0
  fi
}
```

<!-- context-fetch:end -->

<!-- mcp-servers:start -->

serena

<!-- mcp-servers:end -->
