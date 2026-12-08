#!/usr/bin/env bash
# Example. Copy into the repo and own it.
# bkit install does not write this file and does not overwrite a copy.
# Locates the serena binary without relying on an inherited PATH.
#
# Claude (`.mcp.json`, via `bkit-serena.mcp.json`) invokes this wrapper, while
# Codex (`bkit-serena.codex.toml`), OpenCode (`bkit-serena.opencode.json`), and
# Antigravity (`bkit-serena.antigravity.json`, reusable in Cursor `.cursor/mcp.json`)
# inline the same lookup via `/bin/bash -c`. macOS GUI apps launched from the
# Dock/Finder run under launchd, which does not inherit login-shell PATH —
# `~/.local/bin` (local's uv-tool-install target) is invisible there
# (.bkit/templates.md § Serena; .bkit/providers.md § macOS GUI-isolation covers
# the same root cause across Claude, Codex, Antigravity, Cursor, and OpenCode).
# Checked in the order each environment actually installs it: local (uv tool
# install default) first, then cloud (.agents/context.md's
# `context-fetch:provision serena` — root-run setup script, world-readable
# override), then PATH as a last resort for any other install location.
set -euo pipefail

for candidate in "$HOME/.local/bin/serena" /usr/local/bin/serena; do
  if [ -x "$candidate" ]; then
    exec "$candidate" "$@"
  fi
done

if command -v serena >/dev/null 2>&1; then
  exec serena "$@"
fi

echo "bkit-serena-mcp.sh: serena not found in \$HOME/.local/bin, /usr/local/bin, or PATH" >&2
exit 127
