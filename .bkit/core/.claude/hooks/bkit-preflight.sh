#!/usr/bin/env bash
# bkit-preflight.sh — Claude Code SessionStart hook
#
# Validates tracker issue state before any issue-carrying session does bkit
# work. Refuses the session if the issue isn't approved for automation.
#
# Trigger:  LINEAR_ISSUE_ID or GITHUB_ISSUE_ID env var present.
# Guards:   `bkit:auto` label present; issue state not terminal by category.
# Setup:    See `.bkit/README.md` for the configured tracker.
#
# IMPORTANT — Claude Code SessionStart hooks CANNOT block the session: any
# non-zero exit is treated as non-blocking (docs.claude.com/docs/en/hooks.md).
# Failures are surfaced via `additionalContext` (the agent reads + obeys the
# HARD STOP instruction) AND `stderr` (visible to the user). Exit code is
# informational only.
#
# bkit generates the managed block at install: the tracker guard and the rules-read
# advisory are shared with the Cursor hook (bkit's `hooks/preflight-tracker.sh` and
# `hooks/preflight-rules.sh`); the trigger, the brew check and the output shape below
# are Claude's own.

# <!-- bkit:start -->

# {{BKIT_MANAGED_MARKER}}

set -euo pipefail

# Consume stdin so the writing process doesn't block.
# Claude SessionStart payload: { session_id, transcript_path, cwd, permission_mode, source } —
# the rules-read advisory reads `source` (`compact` after a context compaction).
INPUT=$(cat)

# emit_context — Claude SessionStart expects ONE JSON document
# { hookSpecificOutput: { hookEventName, additionalContext } } on stdout. Each call
# accumulates its string; the EXIT trap writes the document once, so the advisory and
# the tracker guard result ride one document (two documents are unparseable).
# (Cursor variant: emits { additional_context: ... } directly.)
BKIT_CONTEXT=""
emit_context() {
  [[ -z "$BKIT_CONTEXT" ]] || BKIT_CONTEXT+=$'\n\n'
  BKIT_CONTEXT+="$1"
}

# JSON-escape one string, so a context carrying a quote or a backslash cannot break the
# document. No python3 on this path: a python3-less IDE session must still get the
# advisory (Claude cannot block, so a lost advisory would be silent).
bkit_json_escape() {
  local s=$1 i oct ch esc
  s=${s//\\/\\\\}
  s=${s//\"/\\\"}
  s=${s//$'\n'/\\n}
  s=${s//$'\r'/\\r}
  s=${s//$'\t'/\\t}
  # The rest of the C0 range (U+0000–U+001F) — bash cannot hold NUL, so 1–31 minus the
  # three above. A raw control byte makes the whole document unparseable and the host
  # discards it, taking the advisory and the tracker guard result with it.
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
  printf '{"hookSpecificOutput":{"hookEventName":"SessionStart","additionalContext":"%s"}}\n' \
    "$(bkit_json_escape "$BKIT_CONTEXT")"
}

trap bkit_write_document EXIT

# The host record keys the session by `session_id`.
BKIT_HOST=claude-code
BKIT_SESSION_FIELD=session_id

# {{BKIT_PART preflight-rules.sh}}

# IDE session detection — the advisory above already fired; nothing else runs here.
# Claude has no native is-background flag, so we use the issue env vars as the proxy.
# (Cursor variant: parses `is_background_agent` from stdin JSON.)
if [[ -z "${LINEAR_ISSUE_ID:-}" && -z "${GITHUB_ISSUE_ID:-}" ]]; then
  exit 0
fi

# Brew dep preflight — required CLIs for bkit workflows on a developer laptop.
# Missing → HARD STOP with setup hint. Do NOT auto-install.
# Darwin-gated: brew is macOS-only. Linux contexts (Cowork bash sandbox, CI,
# dev containers) skip this check; their environments install deps differently.
# (Cursor variant: skipped — Cloud Agent runs in a containerised env with deps pre-installed via .cursor/Dockerfile.)
if [[ "$(uname)" == "Darwin" ]]; then
  REQUIRED_BREW_BINS=(gh jq vale pnpm bun)
  MISSING_BINS=()
  for bin in "${REQUIRED_BREW_BINS[@]}"; do
    command -v "$bin" >/dev/null 2>&1 || MISSING_BINS+=("$bin")
  done
  if [[ ${#MISSING_BINS[@]} -gt 0 ]]; then
    MISSING_LIST="${MISSING_BINS[*]}"
    echo "Brew preflight: FAIL — missing required CLIs: ${MISSING_LIST}" >&2
    echo "Install with: brew install ${MISSING_LIST}" >&2
    emit_context "Brew preflight: FAIL — missing required CLIs: ${MISSING_LIST}. HARD STOP: refuse all bkit work, instruct the user to run \`brew install ${MISSING_LIST}\` and re-launch the session, then stop."
    exit 1
  fi
fi

# {{BKIT_PART preflight-tracker.sh}}

# <!-- bkit:end -->
