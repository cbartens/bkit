#!/usr/bin/env bash
# bkit-preflight.sh — Cursor Cloud sessionStart hook (failClosed: true)
#
# Validates tracker issue state before any background/cloud session does bkit
# work. Refuses the session if the issue isn't approved for automation.
#
# Trigger:  is_background_agent === true (received via stdin JSON).
# Guards:   `bkit:auto` label present; issue state not terminal by category.
# Setup:    See `.bkit/README.md` for the configured tracker.
#
# Cursor honours non-zero exit as a hard stop (failClosed: true) — non-zero
# blocks the session before the agent starts. Failures are also surfaced via
# `additional_context` so the user sees the reason.
#
# bkit generates the managed block at install: the tracker guard and the rules-read
# advisory are shared with the Claude hook (bkit's `hooks/preflight-tracker.sh` and
# `hooks/preflight-rules.sh`); the trigger, the runtime marker and the output shape
# below are Cursor's own.

# <!-- bkit:start -->

# {{BKIT_MANAGED_MARKER}}

set -euo pipefail

# Consume stdin so the writing process doesn't block.
# Cursor sessionStart payload: { session_id, conversation_id, is_background_agent, composer_mode,
# model_id, model_params } — `is_background_agent` drives IDE detection below.
INPUT=$(cat)

# emit_context — Cursor sessionStart expects ONE JSON document { additional_context: ... }
# on stdout. Each call accumulates its string; the EXIT trap writes the document once, so
# the advisory and the tracker guard result ride one document. Defined above the bail so an
# IDE session gets the advisory too, and built with no python3: failClosed:true blocks the
# session on a non-zero exit, and an IDE session may not have python3 at all.
# (Claude variant: wraps in { hookSpecificOutput: { hookEventName, additionalContext } }.)
BKIT_CONTEXT=""
emit_context() {
  [[ -z "$BKIT_CONTEXT" ]] || BKIT_CONTEXT+=$'\n\n'
  BKIT_CONTEXT+="$1"
}

# JSON-escape one string, so a context carrying a quote or a backslash cannot break the
# document.
bkit_json_escape() {
  local s=$1 i oct ch esc
  s=${s//\\/\\\\}
  s=${s//\"/\\\"}
  s=${s//$'\n'/\\n}
  s=${s//$'\r'/\\r}
  s=${s//$'\t'/\\t}
  # The rest of the C0 range (U+0000–U+001F) — bash cannot hold NUL, so 1–31 minus the
  # three above. A raw control byte makes the whole document unparseable and the host
  # discards it, taking the advisory and the Linear guard result with it.
  for (( i = 1; i < 32; i++ )); do
    case $i in 9 | 10 | 13) continue ;; esac
    printf -v oct '%03o' "$i"
    printf -v ch "\\$oct"
    printf -v esc '\\u%04x' "$i"
    s=${s//$ch/$esc}
  done
  printf '%s' "$s"
}

bkit_write_document() {
  [[ -n "$BKIT_CONTEXT" ]] || return 0
  printf '{"additional_context":"%s"}\n' "$(bkit_json_escape "$BKIT_CONTEXT")"
}

trap bkit_write_document EXIT

# The host record keys the session by `conversation_id` (the composer id), not `session_id`.
BKIT_HOST=cursor
BKIT_SESSION_FIELD=conversation_id

# {{BKIT_PART preflight-rules.sh}}

# IDE session bailout — grep only, no python3 on the skip path (failClosed:true in
# .cursor/hooks.json blocks the session if this exits non-zero). Background-agent
# sessions run inside the bkit Dockerfile, where python3 is present for the code below.
# (Claude variant: uses the issue env vars as the proxy.)
if ! printf '%s' "$INPUT" | grep -q '"is_background_agent"[[:space:]]*:[[:space:]]*true'; then
  exit 0
fi

# Runtime bridge — `is_background_agent` arrives ONLY on this hook's stdin JSON,
# so a workflow shell has no way to see it. Drop a marker `bkit runtime detect`
# reads back as RUNTIME=CLOUD_CURSOR. Gitignored, and a Cursor Cloud Agent gets
# a fresh clone per session, so it cannot go stale. Best-effort: a failure here
# degrades detection to LOCAL, it must never block the session.
if BKIT_REPO_ROOT=$(git rev-parse --show-toplevel 2>/dev/null) && [[ -d "$BKIT_REPO_ROOT/.bkit" ]]; then
  printf 'CLOUD_CURSOR\n' > "$BKIT_REPO_ROOT/.bkit/.runtime-cursor" 2>/dev/null \
    || echo "[bkit-runtime] could not write .bkit/.runtime-cursor — runtime will resolve as LOCAL" >&2
fi

# Allowlist fingerprint compare — compares BKIT_CLOUD_ALLOWLIST_FINGERPRINT with
# `widenedFingerprint` in .bkit/allowlist.json. Warns on stderr and carries on;
# never exits non-zero because .cursor/hooks.json runs this hook failClosed: true.
BKIT_ALLOWLIST_FILE="${BKIT_REPO_ROOT:+$BKIT_REPO_ROOT/.bkit/allowlist.json}"
if [[ -n "$BKIT_ALLOWLIST_FILE" && -f "$BKIT_ALLOWLIST_FILE" ]]; then
  if ! command -v jq >/dev/null 2>&1; then
    echo "[bkit-allowlist] jq is not on PATH — skipping allowlist fingerprint check" >&2
  else
    BKIT_EXPECTED_FP=$(jq -r '.widenedFingerprint // empty' "$BKIT_ALLOWLIST_FILE" 2>/dev/null || printf '')
    if [[ "$BKIT_EXPECTED_FP" =~ ^[0-9a-f]{8}$ ]]; then
      BKIT_FP_REFRESH="Refresh: run 'bkit upgrade', re-paste the list from .cursor/bkit-cloud.md § Network access into the Cursor dashboard, then set BKIT_CLOUD_ALLOWLIST_FINGERPRINT to the fingerprint printed there."
      if [[ -z "${BKIT_CLOUD_ALLOWLIST_FINGERPRINT:-}" ]]; then
        echo "[bkit-allowlist] WARNING: BKIT_CLOUD_ALLOWLIST_FINGERPRINT is not set — set it to $BKIT_EXPECTED_FP from .cursor/bkit-cloud.md § Network access so stale dashboard lists are caught. $BKIT_FP_REFRESH" >&2
      elif ! [[ "$BKIT_CLOUD_ALLOWLIST_FINGERPRINT" =~ ^[0-9a-f]{8}$ ]]; then
        echo "[bkit-allowlist] WARNING: BKIT_CLOUD_ALLOWLIST_FINGERPRINT is not an 8-hex fingerprint (value not shown); the dashboard list may be stale (repo expects $BKIT_EXPECTED_FP). $BKIT_FP_REFRESH" >&2
      elif [[ "$BKIT_CLOUD_ALLOWLIST_FINGERPRINT" != "$BKIT_EXPECTED_FP" ]]; then
        echo "[bkit-allowlist] WARNING: the dashboard network allowlist is stale: BKIT_CLOUD_ALLOWLIST_FINGERPRINT is $BKIT_CLOUD_ALLOWLIST_FINGERPRINT, repo expects $BKIT_EXPECTED_FP. $BKIT_FP_REFRESH" >&2
      fi
    fi
  fi
fi

# Brew dep preflight — N/A on Cursor Cloud.
# Cursor Cloud runs in a containerised env where required CLIs (gh, jq, vale, pnpm, bun) are
# pre-installed via .cursor/Dockerfile, so the laptop-side brew check makes no sense here.
# (Claude variant: validates required CLIs are on PATH; missing → HARD STOP with brew install hint.)

# {{BKIT_PART preflight-tracker.sh}}

# <!-- bkit:end -->
