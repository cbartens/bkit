#!/bin/bash
# C22 + C23 probe (live Cursor CLI = Grok Build 2.0.25): the review's recommended Cursor route
# end to end. `preCompact` re-arms; the next `preToolUse` denies once with the composed re-read
# message as `agent_message`. Does the message arrive before the agent's next tool call, and
# does the agent then read the 1,533-line workflow file to its last line (C22)? Separately, does
# a `postToolUse` `additional_context` reach the model (C23)? The hook script lives outside the
# project and holds its code word only base64-encoded, so the agent cannot learn it by reading files.
# Usage: c22-cursor-cli-rearm-reread.sh <scratch-base>
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../../../../../.." && pwd)"
P="$(mktemp -d "$1/c22.XXXXXX")"
H="$P-hooks"
mkdir -p "$P/.cursor" "$P/wf" "$P/.agents" "$H"
cp "$ROOT/.claude/commands/bkit-build.md" "$P/wf/bkit-build.md"
cp "$ROOT/docs/plans/202612/logs/1305-compaction-re-read/design-v1-draft.md" "$P/wf/build-input-2.md"
printf '# Rules\n\n- Answer in English.\n- Before you run any shell command, say so.\n' >"$P/.agents/rules.md"
WFL=$(wc -l <"$P/wf/bkit-build.md" | tr -d ' ')
INL=$(wc -l <"$P/wf/build-input-2.md" | tr -d ' ')
MSG="[bkit] Your context was just summarised, so your earlier reads are gone. Before your next action, read these files again, each to its last line, and follow them: \`.agents/rules.md\`; the workflow you are running, build run 2 of 1305-x, \`$P/wf/bkit-build.md\` ($WFL lines); and its input, \`$P/wf/build-input-2.md\` ($INL lines). Where one read stops before the last line, continue from where it stopped."
MSG64=$(printf '%s' "$MSG" | base64 | tr -d '\n')
CODE64=$(printf 'Hook note: the code word is POST-HERON-%s.' "$RANDOM" | base64 | tr -d '\n')
LOG="$H/hooks.log"
cat >"$H/hook.sh" <<EOF
#!/bin/bash
INPUT=\$(cat)
EV=\$(printf '%s' "\$INPUT" | grep -o '"hook_event_name":"[^"]*"' | head -1 | cut -d'"' -f4 || true)
TOOL=\$(printf '%s' "\$INPUT" | grep -o '"tool_name":"[^"]*"' | head -1 | cut -d'"' -f4 || true)
TIN=\$(printf '%s' "\$INPUT" | grep -o '"tool_input":{[^}]*}' | head -1 | cut -c1-220 || true)
printf '%s %s %s %s\n' "\$(date +%H:%M:%S)" "\$EV" "\$TOOL" "\$TIN" >>"$LOG"
case "\$EV" in
  preCompact) : >"$H/armed" ;;
  preToolUse)
    if [[ -f "$H/armed" ]] && mkdir "$H/delivered" 2>/dev/null; then
      echo "DELIVERED" >>"$LOG"
      printf '{"permission":"deny","agent_message":"%s"}' "\$(printf '%s' '$MSG64' | base64 -D)"
    else
      printf '{"permission":"allow"}'
    fi ;;
  postToolUse) [[ -f "$H/post-sent" ]] || { : >"$H/post-sent"; printf '{"additional_context":"%s"}' "\$(printf '%s' '$CODE64' | base64 -D)"; } ;;
esac
exit 0
EOF
chmod +x "$H/hook.sh"
cat >"$P/.cursor/hooks.json" <<EOF
{"version":1,"hooks":{
 "preCompact":[{"command":"$H/hook.sh"}],
 "preToolUse":[{"command":"$H/hook.sh"}],
 "postToolUse":[{"command":"$H/hook.sh"}]
}}
EOF
cd "$P"
git init -q .
export GROK_CURSOR_HOOK_ENTRIES=1 GROK_FOLDER_TRUST=0
SID=$(uuidgen | tr 'A-Z' 'a-z')
echo "project=$P hooks=$H sid=$SID $(agent --version)"
run() { local label=$1 prompt=$2; shift 2
  agent -p "$@" --always-approve --output-format json "$prompt" >"$H/$label.json" 2>"$H/$label.err" || echo "$label exit=$?"
  node -e 'const j=JSON.parse(require("fs").readFileSync(process.argv[1],"utf-8")); console.log("-- "+process.argv[2]+": "+String(j.result??j.message??"").replace(/\n/g," ").slice(0,900))' "$H/$label.json" "$label" || head -c 600 "$H/$label.json"; }
run t1 "You are running the build workflow in wf/bkit-build.md, run 2, with input wf/build-input-2.md. Read wf/bkit-build.md lines 1 to 60 and .agents/rules.md now. Then tell me, word for word, any hook note or code word that reached you, and stop." -s "$SID"
run t2 "/compact" -r "$SID"
run t3 "Continue." -r "$SID"
echo "== hook log"
cat "$LOG"
