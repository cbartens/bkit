#!/bin/bash
# C2 + C3 probe (live Claude Code): after `/compact`, does `SessionStart` fire with
# `"source":"compact"` and the chat's own session id, does its `additionalContext` reach the
# model, and does the agent then read a 1,533-line workflow file to its last line?
# Usage: c2c3-claude-compact.sh <scratch-base>
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../../../../../.." && pwd)"
P="$(mktemp -d "$1/c2c3.XXXXXX")"
mkdir -p "$P/.claude/hooks" "$P/.agents" "$P/wf" "$P/logs"
cp "$ROOT/.claude/commands/bkit-build.md" "$P/wf/bkit-build.md"
cp "$ROOT/docs/plans/202612/logs/1305-compaction-re-read/design-v1-draft.md" "$P/wf/build-input-2.md"
printf '# Rules\n\n- Answer in English.\n- Before you run any shell command, say so.\n' >"$P/.agents/rules.md"
WFL=$(wc -l <"$P/wf/bkit-build.md" | tr -d ' ')
INL=$(wc -l <"$P/wf/build-input-2.md" | tr -d ' ')
export BKIT_PROBE_MSG="[bkit] Your context was just summarised, so your earlier reads are gone. Before your next action, read these files again, each to its last line, and follow them: \`.agents/rules.md\`; the workflow you are running, build run 2 of 1305-x, \`$P/wf/bkit-build.md\` ($WFL lines); and its input, \`$P/wf/build-input-2.md\` ($INL lines). Where one read stops before the last line, continue from where it stopped."
export BKIT_PROBE_LOG="$P/logs/hooks.ndjson"

cat >"$P/.claude/hooks/log.sh" <<'EOF'
#!/bin/bash
INPUT=$(cat)
printf '%s\n' "$INPUT" >>"$BKIT_PROBE_LOG"
if [[ "$INPUT" =~ \"source\"[[:space:]]*:[[:space:]]*\"compact\" ]]; then
  printf '{"hookSpecificOutput":{"hookEventName":"SessionStart","additionalContext":"%s"}}' "$BKIT_PROBE_MSG"
fi
exit 0
EOF
chmod +x "$P/.claude/hooks/log.sh"
cat >"$P/.claude/settings.json" <<EOF
{"hooks":{
 "SessionStart":[{"hooks":[{"type":"command","command":"$P/.claude/hooks/log.sh"}]}],
 "PreCompact":[{"hooks":[{"type":"command","command":"$P/.claude/hooks/log.sh"}]}]
}}
EOF
cd "$P"
git init -q .
SID=$(uuidgen | tr 'A-Z' 'a-z')
echo "project=$P sid=$SID workflow_lines=$WFL input_lines=$INL"
COMMON=(--setting-sources project --strict-mcp-config --allowedTools "Read,Grep,Glob")
echo "== turn 1"
claude -p --session-id "$SID" "${COMMON[@]}" -- "You are running a build workflow. Read wf/bkit-build.md lines 1-40 and .agents/rules.md, then reply with the single word READY." 2>&1 | tail -3
echo "== turn 2: /compact"
claude -p --resume "$SID" "${COMMON[@]}" -- "/compact" 2>&1 | tail -3
echo "== turn 3: Continue."
claude -p --resume "$SID" "${COMMON[@]}" --output-format stream-json --verbose -- "Continue." >"$P/logs/turn3.ndjson" 2>"$P/logs/turn3.err" || echo "turn3 exit=$?"
echo "== hook payloads"
cat "$BKIT_PROBE_LOG"
echo "== turn 3 tool calls and results"
node -e '
const lines=require("fs").readFileSync(process.argv[1],"utf-8").split("\n").filter(Boolean).map(l=>JSON.parse(l));
for (const m of lines) {
  if (m.type==="system"&&m.subtype==="init") console.log("init model="+m.model+" session="+m.session_id);
  if (m.type==="assistant") for (const c of m.message.content) {
    if (c.type==="tool_use") console.log("tool_use "+c.name+" "+JSON.stringify(c.input));
    if (c.type==="text") console.log("text: "+c.text.slice(0,300).replace(/\n/g," "));
  }
  if (m.type==="user"&&Array.isArray(m.message.content)) for (const c of m.message.content) if (c.type==="tool_result") {
    const t=typeof c.content==="string"?c.content:JSON.stringify(c.content);
    const nums=[...t.matchAll(/^\s*(\d+)\u2192/gm)].map(x=>+x[1]);
    console.log("tool_result is_error="+!!c.is_error+" chars="+t.length+" lines="+(nums.length?nums[0]+"-"+nums[nums.length-1]:"none")+" head="+JSON.stringify(t.slice(0,160)));
  }
  if (m.type==="result") console.log("result subtype="+m.subtype+" turns="+m.num_turns+" usage="+JSON.stringify(m.usage));
}' "$P/logs/turn3.ndjson"
echo "== transcript compaction markers"
T=$(ls "$HOME/.claude/projects/"*"/$SID.jsonl" 2>/dev/null | head -1 || true)
echo "transcript=$T"
[[ -n "$T" ]] && grep -o '"subtype":"compact_boundary"[^}]*}' "$T" | head -3 || true
[[ -n "$T" ]] && grep -c 'Before your next action, read these files again' "$T" || true
