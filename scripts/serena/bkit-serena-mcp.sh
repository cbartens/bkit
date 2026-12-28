#!/usr/bin/env bash
# Example. Copy into the repo and own it. bkit install does not write this file.
# Claude starts this file directly. Codex (bkit-serena.codex.toml), Cursor,
# OpenCode and Antigravity locate it from Git, including from a plugin folder.
set -euo pipefail

root=$(cd "$(dirname "$0")/../.." && pwd -P)
context="$root/scripts/serena/bkit-serena.locked.context.yml"
if [ "${1:-}" = "--verified-desktop-chat" ]; then
  context="$root/scripts/serena/bkit-serena.context.yml"
  shift
fi
if [ ! -f "$context" ] || [ ! -f "$root/.serena/project.yml" ]; then
  echo "Serena needs the checkout's lookup context and .serena/project.yml" >&2
  exit 1
fi

check_project_yaml() {
  awk '
    function trim(s) {
      sub(/^[[:space:]]+/, "", s)
      sub(/[[:space:]]+$/, "", s)
      return s
    }
    function unquote(s) {
      s = trim(s)
      if ((substr(s, 1, 1) == "\"" && substr(s, length(s), 1) == "\"") ||
          (substr(s, 1, 1) == "\047" && substr(s, length(s), 1) == "\047")) {
        s = substr(s, 2, length(s) - 2)
      }
      return s
    }
    {
      sub(/\r$/, "")
      line = $0
      sub(/[[:space:]]+#.*$/, "", line)
      if (line ~ /^[[:space:]]*$/ || line ~ /^[[:space:]]*#/) next
      if (block_key != "" && (line ~ /^[[:space:]]/ || line ~ /^-([[:space:]]|$)/)) {
        if (block_key == "added_modes") {
          item = trim(line)
          if (item !~ /^-[[:space:]]+/ || unquote(substr(item, 2)) != "no-memories") {
            bad = "added_modes"
            exit 1
          }
        } else if (block_key == "language_backend") {
          if (line ~ /^-([[:space:]]|$)/) {
            if (tolower(unquote(trim(substr(line, 2)))) == "jetbrains") {
              bad = "language_backend"
              exit 1
            }
          } else {
            v = tolower(unquote(line))
            if (v == "jetbrains" || v ~ /^jetbrains([[:space:]]|$)/) {
              bad = "language_backend"
              exit 1
            }
            lb_acc = (lb_acc == "" ? v : lb_acc v)
            if (lb_acc == "jetbrains") {
              bad = "language_backend"
              exit 1
            }
          }
        } else {
          bad = block_key
          exit 1
        }
        next
      }
      if (line ~ /^[^[:space:]]/) {
        block_key = ""
        lb_acc = ""
        key = ""
        val = ""
        if (line ~ /^"[^"]*"[[:space:]]*:([[:space:]]|$)/) {
          rest = substr(line, 2)
          qpos = index(rest, "\"")
          key = substr(rest, 1, qpos - 1)
          val = substr(rest, qpos + 1)
          sub(/^[[:space:]]*:/, "", val)
        } else if (line ~ /^\047[^\047]*\047[[:space:]]*:([[:space:]]|$)/) {
          rest = substr(line, 2)
          qpos = index(rest, "\047")
          key = substr(rest, 1, qpos - 1)
          val = substr(rest, qpos + 1)
          sub(/^[[:space:]]*:/, "", val)
        } else if (line ~ /^[^[:space:]:]+[[:space:]]*:([[:space:]]|$)/) {
          cpos = index(line, ":")
          key = trim(substr(line, 1, cpos - 1))
          val = substr(line, cpos + 1)
        }
        val = trim(val)
        if (key == "fixed_tools" || key == "included_optional_tools" || key == "default_modes") {
          if (val == "") {
            block_key = key
          } else if (val !~ /^\[[[:space:]]*\]$/ && tolower(val) != "null" && val != "~") {
            bad = key
            exit 1
          }
        } else if (key == "added_modes") {
          if (val == "") {
            block_key = "added_modes"
          } else if (val ~ /^\[[[:space:]]*\]$/ || tolower(val) == "null" || val == "~") {
            next
          } else if (substr(val, 1, 1) == "[" && substr(val, length(val), 1) == "]") {
            inner = trim(substr(val, 2, length(val) - 2))
            if (inner != "") {
              n = split(inner, items, ",")
              for (i = 1; i <= n; i++) {
                if (unquote(items[i]) != "no-memories") {
                  bad = "added_modes"
                  exit 1
                }
              }
            }
          } else {
            bad = "added_modes"
            exit 1
          }
        } else if (key == "language_backend") {
          if (val == "" || val ~ /^[|>][+-]?[0-9]*$/) {
            block_key = "language_backend"
          } else if (tolower(unquote(val)) == "jetbrains") {
            bad = "language_backend"
            exit 1
          }
        }
      }
    }
    END {
      if (bad != "") {
        printf "Serena refused unsafe %s override in %s\n", bad, FILENAME > "/dev/stderr"
        exit 1
      }
    }
  ' "$1"
}

check_project_yaml "$root/.serena/project.yml"
if [ -e "$root/.serena/project.local.yml" ]; then
  if [ ! -f "$root/.serena/project.local.yml" ]; then
    echo "Serena refused unreadable .serena/project.local.yml" >&2
    exit 1
  fi
  check_project_yaml "$root/.serena/project.local.yml"
fi

project_needs_node() {
  awk '
    function trim(s) {
      sub(/^[[:space:]]+/, "", s)
      sub(/[[:space:]]+$/, "", s)
      return s
    }
    function unquote(s) {
      s = trim(s)
      if ((substr(s, 1, 1) == "\"" && substr(s, length(s), 1) == "\"") ||
          (substr(s, 1, 1) == "\047" && substr(s, length(s), 1) == "\047")) {
        s = substr(s, 2, length(s) - 2)
      }
      return s
    }
    function is_node_ls(v) {
      v = tolower(unquote(v))
      return (v == "typescript" || v == "typescript_vts" || v == "angular" || v == "svelte")
    }
    {
      sub(/\r$/, "")
      line = $0
      sub(/[[:space:]]+#.*$/, "", line)
      if (line ~ /^[[:space:]]*$/ || line ~ /^[[:space:]]*#/) next
      if (in_ls && (line ~ /^[[:space:]]/ || line ~ /^-([[:space:]]|$)/)) {
        item = trim(line)
        if (item ~ /^-[[:space:]]+/) {
          if (is_node_ls(substr(item, 2))) {
            found = 1
            exit 0
          }
        }
        next
      }
      if (line ~ /^[^[:space:]]/) {
        in_ls = 0
        key = ""
        val = ""
        if (line ~ /^"[^"]*"[[:space:]]*:([[:space:]]|$)/) {
          rest = substr(line, 2)
          qpos = index(rest, "\"")
          key = substr(rest, 1, qpos - 1)
          val = substr(rest, qpos + 1)
          sub(/^[[:space:]]*:/, "", val)
        } else if (line ~ /^\047[^\047]*\047[[:space:]]*:([[:space:]]|$)/) {
          rest = substr(line, 2)
          qpos = index(rest, "\047")
          key = substr(rest, 1, qpos - 1)
          val = substr(rest, qpos + 1)
          sub(/^[[:space:]]*:/, "", val)
        } else if (line ~ /^[^[:space:]:]+[[:space:]]*:([[:space:]]|$)/) {
          cpos = index(line, ":")
          key = trim(substr(line, 1, cpos - 1))
          val = substr(line, cpos + 1)
        }
        val = trim(val)
        if (key == "language_servers" || key == "languages") {
          if (val == "") {
            in_ls = 1
          } else if (substr(val, 1, 1) == "[" && substr(val, length(val), 1) == "]") {
            inner = trim(substr(val, 2, length(val) - 2))
            if (inner != "") {
              n = split(inner, items, ",")
              for (i = 1; i <= n; i++) {
                if (is_node_ls(items[i])) {
                  found = 1
                  exit 0
                }
              }
            }
          } else if (is_node_ls(val)) {
            found = 1
            exit 0
          }
        }
      }
    }
    END { exit(found ? 0 : 1) }
  ' "$1"
}

# Dock launches may find Serena but lack the Node/npm runtime commands.
if ! command -v node >/dev/null || ! command -v npm >/dev/null; then
  for bin in "${HOME:+$HOME/.local/share/fnm/aliases/default/bin}" /opt/homebrew/bin /usr/local/bin; do
    if [ -n "$bin" ] && [ -x "$bin/node" ] && [ -x "$bin/npm" ]; then
      export PATH="$bin:$PATH"
      break
    fi
  done
fi
if ! command -v node >/dev/null || ! command -v npm >/dev/null; then
  if project_needs_node "$root/.serena/project.yml" || { [ -f "$root/.serena/project.local.yml" ] && project_needs_node "$root/.serena/project.local.yml"; }; then
    echo "Serena TypeScript lookups require node and npm on the server PATH" >&2
    exit 127
  fi
fi

set -- start-mcp-server --context "$context" --project "$root"
for candidate in "${HOME:+$HOME/.local/bin/serena}" /usr/local/bin/serena; do
  if [ -n "$candidate" ] && [ -x "$candidate" ]; then
    exec "$candidate" "$@"
  fi
done
if command -v serena >/dev/null 2>&1; then
  exec serena "$@"
fi
echo "Serena not found. Install serena-agent with uv tool install." >&2
exit 127
