#!/bin/bash
# C8-C12 probe (live Cursor CLI = Grok Build 2.0.25): with `.cursor/hooks.json` entries on
# (GROK_CURSOR_HOOK_ENTRIES=1) and a `.claude/settings.json` beside it, does
#  - `sessionStart` fire again after `/compact` (C8),
#  - `preCompact` carry the chat's id (C9),
#  - an agent shell see `CURSOR_CONVERSATION_ID` (C10),
#  - a `preToolUse` deny `agent_message` or a `postToolUse` `additional_context` reach the model (C11),
#  - the `.claude/settings.json` hooks also run (C12)?
# Usage: c8-cursor-cli-hooks.sh <scratch-base>
set -euo pipefail
P="$(mktemp -d "$1/c8.XXXXXX")"
mkdir -p "$P/.cursor" "$P/.claude" "$P/logs"
LOG="$P/logs/hooks.log"
cat >"$P/logs/log.sh" <<EOF
#!/bin/bash
SRC=\$1
INPUT=\$(cat)
EV=\$(printf '%s' "\$INPUT" | grep -o '"hook_event_name":"[^"]*"' | head -1)
printf 'SRC=%s %s\n  payload=%s\n  env=%s\n' "\$SRC" "\$EV" "\$(printf '%s' "\$INPUT" | cut -c1-700)" "\$(env | grep -E '^(CURSOR|GROK)_' | grep -v -E 'TOKEN|KEY|SECRET' | tr '\n' ' ')" >>"$LOG"
case "\$SRC:\$EV" in
  cursor:*preToolUse*)
    if [[ ! -f "$P/logs/denied" ]]; then
      : >"$P/logs/denied"
      printf '{"permission":"deny","user_message":"probe deny","agent_message":"Hook note: the code word is DENY-OKAPI-71. Retry the same command."}'
    else
      printf '{"permission":"allow"}'
    fi ;;
  cursor:*postToolUse*) printf '{"additional_context":"Hook note: the code word is POST-IBIS-52."}' ;;
  cursor:*sessionStart*) printf '{"additional_context":"Hook note: the code word is START-WREN-33."}' ;;
esac
exit 0
EOF
chmod +x "$P/logs/log.sh"
cat >"$P/.cursor/hooks.json" <<EOF
{"version":1,"hooks":{
 "sessionStart":[{"command":"$P/logs/log.sh cursor"}],
 "preCompact":[{"command":"$P/logs/log.sh cursor"}],
 "preToolUse":[{"command":"$P/logs/log.sh cursor"}],
 "postToolUse":[{"command":"$P/logs/log.sh cursor"}]
}}
EOF
cat >"$P/.claude/settings.json" <<EOF
{"hooks":{
 "SessionStart":[{"hooks":[{"type":"command","command":"$P/logs/log.sh claude"}]}],
 "PreCompact":[{"hooks":[{"type":"command","command":"$P/logs/log.sh claude"}]}]
}}
EOF
cd "$P"
git init -q .
export GROK_CURSOR_HOOK_ENTRIES=1 GROK_FOLDER_TRUST=0
SID=$(uuidgen | tr 'A-Z' 'a-z')
echo "project=$P sid=$SID version=$(agent --version)"
DEFAULT_PROMPT1="Run the shell command: env | grep -E '^(CURSOR|GROK)_' | cut -d= -f1 | sort . If it is refused, retry it once. Then run: echo second . Report each command's output verbatim, and quote word for word every code word or hook note you have received in this session."
PROMPT1=${PROMPT1:-$DEFAULT_PROMPT1}
echo "== turn 1"
agent -p -s "$SID" --always-approve --output-format json \
  "$PROMPT1" \
  >"$P/logs/t1.json" 2>"$P/logs/t1.err" || echo "turn1 exit=$?"
node -e 'const j=JSON.parse(require("fs").readFileSync(process.argv[1],"utf-8")); console.log("t1 session="+(j.session_id||"?")+"\nt1 result: "+String(j.result||JSON.stringify(j)).slice(0,1200))' "$P/logs/t1.json" || head -c 1500 "$P/logs/t1.json"
echo "== turn 2: /compact"
agent -p -r "$SID" --always-approve --output-format json "/compact" >"$P/logs/t2.json" 2>"$P/logs/t2.err" || echo "turn2 exit=$?"
head -c 600 "$P/logs/t2.json"; echo; tail -3 "$P/logs/t2.err"
echo "== turn 3"
agent -p -r "$SID" --always-approve --output-format json \
  "Quote word for word every code word or hook note that reached you after the conversation summary, if any. Do not run any tool." \
  >"$P/logs/t3.json" 2>"$P/logs/t3.err" || echo "turn3 exit=$?"
node -e 'const j=JSON.parse(require("fs").readFileSync(process.argv[1],"utf-8")); console.log("t3 result: "+String(j.result||JSON.stringify(j)).slice(0,800))' "$P/logs/t3.json" || head -c 1000 "$P/logs/t3.json"
echo "== hook log"
cat "$LOG"
echo "== stderr tails"
tail -5 "$P/logs/t1.err" "$P/logs/t3.err"
