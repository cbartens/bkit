#!/bin/bash
# C9b probe: feed the rendered `.claude/hooks/bkit-preflight.sh` the exact Claude-compat
# `SessionStart` payload shape Grok Build sent on a resume (c8, `"source":"load"`), with a
# Cursor chat's state file already holding `run` and `compactAdvice`. What does the file hold
# afterwards, and what does the hook print? Also: does a reader without the closing-brace check
# misread a torn prefix as "no run"? Usage: c9b-claude-preflight-under-grok.sh <scratch-base>
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../../../../../.." && pwd)"
S="$(mktemp -d "$1/c9b.XXXXXX")"
export TMPDIR="$S/"
D="$S/bkit-rules-advisory-$(id -u)"
mkdir -m 700 "$D"
ID=d2a6393a-4dd6-4c03-a284-6f0f52255965
printf '{"at":1,"host":"cursor","run":{"workflow":"build","fid":"1305-x","run":2},"compactAdvice":"[bkit] probe advice"}' >"$D/$ID.json"
echo "before: $(cat "$D/$ID.json")"
PAYLOAD="{\"hookEventName\":\"session_start\",\"sessionId\":\"$ID\",\"cwd\":\"$S\",\"source\":\"load\",\"modelId\":\"grok-4.7\",\"hook_event_name\":\"SessionStart\",\"session_id\":\"$ID\",\"permission_mode\":\"default\"}"
cd "$S"
OUT=$(printf '%s' "$PAYLOAD" | env -u LINEAR_ISSUE_ID -u GITHUB_ISSUE_ID -u JIRA_ISSUE_KEY GROK_SESSION_ID="$ID" CLAUDE_PROJECT_DIR="$S" /bin/bash "$ROOT/.claude/hooks/bkit-preflight.sh" 2>"$S/err.txt"; echo "exit=$?")
echo "hook stdout+exit: $OUT"
echo "after: $(cat "$D/$ID.json")"
echo "stderr tail: $(tail -2 "$S/err.txt")"
# Torn-prefix check without the closing-brace test: a prefix cut before "run".
PREFIX='{"at":1798215387320,"host":"claude-code"'
if [[ "$PREFIX" != *'"run":{'* ]]; then echo "reader without brace check on prefix [$PREFIX] -> RULES_ONLY"; fi
if [[ "$PREFIX" != *'}' ]]; then echo "reader with brace check on prefix [$PREFIX] -> FIXED"; fi
rm -rf "$S"
