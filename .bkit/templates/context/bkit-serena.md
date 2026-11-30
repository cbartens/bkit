<!-- Example. Copy into the repo and own it. -->
<!-- bkit install does not write this file and does not overwrite a copy. -->

# Serena — MCP server in cloud sessions

Fits: repos that wire the Serena MCP server (`.bkit/templates.md` § Serena). This template has no fetch block. A provision block on its own installs the `serena` binary in cloud sessions (Claude, Cursor and Codex cloud setup scripts), so the MCP server starts there too. The `mcp-servers` entry grants tool permissions for Claude, Cursor CLI and OpenCode; pair it with `default_tools_approval_mode = "approve"` on `[mcp_servers.serena]` in `.codex/config.toml` for Codex and UI Permission Grants for Antigravity.

- Secret: none.
- CLI: `uv`, which is pre-installed on the Claude cloud image. When `uv` is absent on another cloud image, the block prints `serena unavailable: uv not installed` to stderr and exits 1 so setup records the gap in `.bkit/.unavailable`. The setup script runs as root, so the block pins uv's tool venv and bin dir to world-readable paths. Under root's `$HOME` (mode 0700), the session user could not run the binary.
- Pin: replace `serena-agent==1.7.0` with the version you run locally, and bump it deliberately.
- Domains: none to declare, because PyPI comes with the cloud allowlist's default package-manager list.

Copy the blocks below into `.agents/context.md`, below `<!-- bkit:end -->`.

<!-- context-fetch:provision serena -->

```bash
# Install the Serena MCP server in cloud if it is absent. The block guards itself and does nothing
# when serena is present.
# The setup script runs as root, so uv's default $HOME-relative paths land in /root (mode 0700),
# which the session user cannot read. Pin the tool venv and its bin dir to world-readable paths.
command -v serena >/dev/null 2>&1 || {
  command -v uv >/dev/null 2>&1 || { echo "serena unavailable: uv not installed" >&2; exit 1; }
  UV_TOOL_DIR=/opt/uv-tools UV_TOOL_BIN_DIR=/usr/local/bin \
    uv tool install serena-agent==1.7.0 && chmod -R a+rX /opt/uv-tools
}
```

<!-- context-fetch:end -->

<!-- mcp-servers:start -->

serena

<!-- mcp-servers:end -->
