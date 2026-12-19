#!/usr/bin/env bash
# Rotates BKIT_GH_TOKEN on this Mac: every local copy, launchd, and each repo's GitHub Actions secret.
#
#   scripts/secrets/bkit-rotate-gh-token.sh [--root DIR]
#
# 1. Reads the new token from the clipboard and checks GitHub accepts it. Nothing is written before that.
# 2. Replaces the BKIT_GH_TOKEN line in DIR/*/.bkit/.env (DIR defaults to the folder holding this
#    checkout) and in the launchd env file (BKIT_LAUNCHD_ENV, else ~/.config/bkit/launchd.env).
#    Only files that already have the line are touched; file modes are kept.
# 3. Waits for the launchd job (scripts/launchd/bkit-launchd-env.sh) to load the new value.
# 4. In each repo whose scripts/secrets/bkit-secrets.mjs sends BKIT_GH_TOKEN to the github store, runs
#    `sync --store github`, then `drift --store github`. A repo whose preview would also write or delete
#    another secret is left unsynced and reported: run its sync by hand after reviewing the preview.
# 5. Clears the clipboard.
#
# Prints file paths, secret names and 12-char SHA-256 fingerprints only, never the token.
# Needs macOS (pbpaste), curl, python3, node, and gh logged in (the github store uses gh's stored login).
# Exit: 0 all done · 1 a step failed or a repo was left unsynced.
set -euo pipefail

KEY="BKIT_GH_TOKEN"
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$SCRIPT_DIR/../../.." && pwd)"
LAUNCHD_ENV="${BKIT_LAUNCHD_ENV:-$HOME/.config/bkit/launchd.env}"

while [ $# -gt 0 ]; do
  case "$1" in
    --root)
      ROOT="$(cd "${2:?--root needs a folder}" && pwd)"
      shift 2
      ;;
    -h | --help)
      sed -n '2,18p' "$0" | sed 's/^# \{0,1\}//'
      exit 0
      ;;
    *)
      echo "unknown argument: $1 (see --help)" >&2
      exit 1
      ;;
  esac
done

fp() { printf %s "$1" | shasum -a 256 | cut -c1-12; }

# Value of KEY in an env file, one pair of surrounding quotes stripped; empty when absent.
current_value() {
  sed -nE "s/^(export )?$KEY=//p" "$1" | head -1 | sed -E 's/^"(.*)"$/\1/; s/^'"'"'(.*)'"'"'$/\1/'
}

has_key() { grep -qE "^(export )?$KEY=" "$1"; }

failed=0

# --- 1. New token -----------------------------------------------------------------------------
command -v pbpaste >/dev/null || { echo "pbpaste missing: this script needs macOS" >&2; exit 1; }
NEW="$(pbpaste | tr -d '[:space:]')"
if ! [[ "$NEW" =~ ^(github_pat_[A-Za-z0-9_]{40,}|ghp_[A-Za-z0-9]{36})$ ]]; then
  echo "clipboard does not hold a GitHub token (github_pat_... or ghp_...): nothing changed" >&2
  exit 1
fi
NEW_FP="$(fp "$NEW")"

resp="$(printf 'header = "Authorization: Bearer %s"\n' "$NEW" |
  curl -sS -K - -w '\n%{http_code}' https://api.github.com/user)"
code="${resp##*$'\n'}"
if [ "$code" != "200" ]; then
  echo "GitHub rejected the new token (HTTP $code): nothing changed" >&2
  exit 1
fi
login="$(printf %s "${resp%$'\n'*}" | python3 -c 'import json,sys;print(json.load(sys.stdin)["login"])')"
echo "new token accepted by GitHub: user $login, fp $NEW_FP"

# --- 2. Local copies --------------------------------------------------------------------------
files=()
for d in "$ROOT"/*/; do
  f="${d}.bkit/.env"
  [ -f "$f" ] && has_key "$f" && files+=("$f")
done
[ -f "$LAUNCHD_ENV" ] && has_key "$LAUNCHD_ENV" && files+=("$LAUNCHD_ENV")
if [ ${#files[@]} -eq 0 ]; then
  echo "no file under $ROOT/*/.bkit/.env or $LAUNCHD_ENV has a $KEY line: nothing changed" >&2
  exit 1
fi

trap 'printf "" | pbcopy' EXIT
launchd_changed=0
echo
echo "local copies:"
for f in "${files[@]}"; do
  if [ "$(fp "$(current_value "$f")")" = "$NEW_FP" ]; then
    echo "  = $f (already current)"
    continue
  fi
  if BKIT_NEW_TOKEN="$NEW" BKIT_KEY="$KEY" python3 - "$f" <<'PY'
import os, re, sys, tempfile
path, key, new = sys.argv[1], os.environ["BKIT_KEY"], os.environ["BKIT_NEW_TOKEN"]
mode = os.stat(path).st_mode & 0o7777
with open(path, encoding="utf-8") as fh:
    lines = fh.read().split("\n")
hits = 0
for i, line in enumerate(lines):
    m = re.match(rf"^(export )?{key}=", line)
    if m:
        lines[i] = f'{m.group(1) or ""}{key}="{new}"'
        hits += 1
if hits != 1:
    sys.exit(f"  ! {path}: {hits} {key} lines, expected 1: file left unchanged")
fd, tmp = tempfile.mkstemp(dir=os.path.dirname(path), prefix=".rotate-")
with os.fdopen(fd, "w", encoding="utf-8") as fh:
    fh.write("\n".join(lines))
os.chmod(tmp, mode)
os.replace(tmp, path)
PY
  then
    echo "  ✓ $f ($(fp "$(current_value "$f")"))"
    [ "$f" = "$LAUNCHD_ENV" ] && launchd_changed=1
  else
    failed=1
  fi
done

# --- 3. launchd -------------------------------------------------------------------------------
if [ "$launchd_changed" -eq 1 ] && command -v launchctl >/dev/null; then
  echo
  loaded=""
  for _ in 1 2 3 4 5 6 7 8 9 10; do
    loaded="$(fp "$(launchctl getenv "$KEY" | tr -d '\n')")"
    [ "$loaded" = "$NEW_FP" ] && break
    sleep 1
  done
  if [ "$loaded" = "$NEW_FP" ]; then
    echo "launchd: $KEY loaded (apps already open keep the old value until restarted)"
  else
    echo "launchd: $KEY not loaded after 10s (fp $loaded): check ~/Library/Logs/bkit-launchd.log"
    failed=1
  fi
fi

# --- 4. GitHub Actions secrets ----------------------------------------------------------------
echo
echo "GitHub Actions secrets:"
for d in "$ROOT"/*/; do
  repo="${d%/}"
  name="$(basename "$repo")"
  [ -f "$repo/scripts/secrets/bkit-secrets.mjs" ] || continue
  if ! (cd "$repo" && node scripts/secrets/bkit-secrets.mjs list --store github 2>/dev/null) |
    grep -qx "$KEY"; then
    continue
  fi
  if ! preview="$(cd "$repo" && node scripts/secrets/bkit-secrets.mjs sync --store github --dry-run 2>&1)"; then
    echo "  ! $name: preview failed:"
    printf '%s\n' "$preview" | grep -E '❌' | sed 's/^/      /'
    failed=1
    continue
  fi
  changes="$(printf '%s\n' "$preview" |
    sed -nE 's/^ *[^ ]+ +([A-Za-z_][A-Za-z0-9_]*) — would (write|delete).*/\1 \2/p')"
  others="$(printf '%s\n' "$changes" | grep -vE "^$KEY write$" | grep -v '^$' || true)"
  if [ -n "$others" ]; then
    echo "  ! $name: left unsynced, the sync would also change: $(printf '%s' "$others" | tr '\n' ',' | sed 's/,/, /g')"
    failed=1
    continue
  fi
  if ! printf '%s\n' "$changes" | grep -qE "^$KEY write$"; then
    echo "  = $name (already current)"
    continue
  fi
  if (cd "$repo" && node scripts/secrets/bkit-secrets.mjs sync --store github >/dev/null 2>&1) &&
    (cd "$repo" && node scripts/secrets/bkit-secrets.mjs drift --store github >/dev/null 2>&1); then
    echo "  ✓ $name (synced, drift clean)"
  else
    echo "  ! $name: sync or drift failed: run node scripts/secrets/bkit-secrets.mjs drift --store github there"
    failed=1
  fi
done

echo
if [ "$failed" -eq 0 ]; then
  echo "done: clipboard cleared"
else
  echo "finished with problems (see ! lines): clipboard cleared"
fi
exit "$failed"
