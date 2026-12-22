#!/usr/bin/env bash
# Example. Copy into the repo and own it. bkit install does not write this file.
# Claude starts this file directly. Codex (bkit-serena.codex.toml), Cursor,
# OpenCode and Antigravity locate it from Git, including from a plugin folder.
set -euo pipefail

root=$(cd "$(dirname "$0")/../.." && pwd -P)
context="$root/scripts/serena/bkit-serena.context.yml"
if [ ! -f "$context" ] || [ ! -f "$root/.serena/project.yml" ]; then
  echo "Serena needs the checkout's lookup context and .serena/project.yml" >&2
  exit 1
fi

# Dock launches may find Serena but lack the two TypeScript runtime commands.
if ! command -v node >/dev/null || ! command -v npm >/dev/null; then
  for bin in "$HOME/.local/share/fnm/aliases/default/bin" /opt/homebrew/bin /usr/local/bin; do
    if [ -x "$bin/node" ] && [ -x "$bin/npm" ]; then
      export PATH="$bin:$PATH"
      break
    fi
  done
fi
if ! command -v node >/dev/null || ! command -v npm >/dev/null; then
  echo "Serena TypeScript lookups require node and npm on the server PATH" >&2
  exit 127
fi

set -- start-mcp-server --context "$context" --project "$root"
for candidate in "$HOME/.local/bin/serena" /usr/local/bin/serena; do
  if [ -x "$candidate" ]; then
    exec "$candidate" "$@"
  fi
done
if command -v serena >/dev/null 2>&1; then
  exec serena "$@"
fi
echo "Serena not found. Install serena-agent with uv tool install." >&2
exit 127
