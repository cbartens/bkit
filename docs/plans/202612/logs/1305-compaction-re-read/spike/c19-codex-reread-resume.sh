#!/bin/bash
# C19 + C20 probe (live Codex CLI): after an automatic compaction whose `SessionStart`
# (`source: "compact"`) hook returns the composed re-read message, does the agent read the
# 1,533-line workflow file to its last line with its shell (C19)? Does a later `exec resume`
# fire `SessionStart` with a source other than `compact` (C20)?
# Usage: c19-codex-reread-resume.sh <scratch-base>
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../../../../../.." && pwd)"
P="$(mktemp -d "$1/c19.XXXXXX")"
mkdir -p "$P/logs" "$P/wf" "$P/.agents"
cp "$ROOT/.claude/commands/bkit-build.md" "$P/wf/bkit-build.md"
cp "$ROOT/docs/plans/202612/logs/1305-compaction-re-read/design-v1-draft.md" "$P/wf/build-input-2.md"
cat "$ROOT/.bkit/core/.bkit/providers.md" "$ROOT/.bkit/core/.bkit/providers.md" >"$P/wf/background.md"
printf '# Rules\n\n- Answer in English.\n- Before you run any shell command, say so.\n' >"$P/.agents/rules.md"
WFL=$(wc -l <"$P/wf/bkit-build.md" | tr -d ' ')
INL=$(wc -l <"$P/wf/build-input-2.md" | tr -d ' ')
BGL=$(wc -l <"$P/wf/background.md" | tr -d ' ')
MSG="[bkit] Your context was just summarised, so your earlier reads are gone. Before your next action, read these files again, each to its last line, and follow them: \`.agents/rules.md\`; the workflow you are running, build run 2 of 1305-x, \`$P/wf/bkit-build.md\` ($WFL lines); and its input, \`$P/wf/build-input-2.md\` ($INL lines). Where one read stops before the last line, continue from where it stopped."
LOG="$P/logs/hooks.log"
cat >"$P/logs/log.sh" <<EOF
#!/bin/bash
INPUT=\$(cat)
printf '%s %s\n' "\$(date +%H:%M:%S)" "\$INPUT" >>"$LOG"
case "\$INPUT" in
  *'"source":"compact"'*) printf '{"hookSpecificOutput":{"hookEventName":"SessionStart","additionalContext":"%s"}}' '$MSG' ;;
esac
exit 0
EOF
chmod +x "$P/logs/log.sh"
H="{type=\"command\",command=\"$P/logs/log.sh\"}"
cd "$P"
git init -q .
echo "project=$P workflow_lines=$WFL input_lines=$INL background_lines=$BGL codex=$(codex --version)"
COMMON=(--json --dangerously-bypass-hook-trust --skip-git-repo-check
  -c 'approval_policy="never"' -c "model_auto_compact_token_limit=${COMPACT_LIMIT:-80000}"
  -c "hooks.SessionStart=[{hooks=[$H]}]" -c "hooks.PreCompact=[{hooks=[$H]}]")
codex exec "${COMMON[@]}" -s read-only -C "$P" </dev/null \
  "You are running a build workflow. Step 1: read wf/background.md completely, one plain shell command per chunk, sed -n in 250-line chunks (1,250p then 251,500p and so on) until you pass line $BGL, reading every chunk's output yourself. Do not store chunks in variables or scripts instead of reading them. Step 2: reply DONE." \
  >"$P/logs/t1.jsonl" 2>"$P/logs/t1.err" || echo "t1 exit=$?"
TID=$(grep -o '"thread_id":"[^"]*"' "$P/logs/t1.jsonl" | head -1 | cut -d'"' -f4)
echo "thread=$TID"
codex exec resume "${COMMON[@]}" "$TID" </dev/null "Reply with the single word OK. Do not run any command." \
  >"$P/logs/t2.jsonl" 2>"$P/logs/t2.err" || echo "t2 exit=$?"
echo "== hook log (time, event, source/trigger)"
sed -E 's/^([0-9:]+) .*"hook_event_name":"([A-Za-z]+)".*"(source|trigger)":"([a-z]+)".*/\1 \2 \3=\4/' "$LOG" | cut -c1-120
echo "== rollout after the last compaction: shell commands in order"
R=$(find "$HOME/.codex/sessions" -name "*$TID*.jsonl" | head -1)
echo "rollout=$R"
node -e '
const ls=require("fs").readFileSync(process.argv[1],"utf-8").split("\n").filter(Boolean).map(l=>{try{return JSON.parse(l)}catch{return null}}).filter(Boolean);
let lastCompact=-1; ls.forEach((j,i)=>{ if (j.type==="compacted" || (j.payload&&j.payload.type==="context_compacted")) lastCompact=i; });
console.log("compaction records at lines: "+ls.map((j,i)=>(j.type==="compacted"||(j.payload&&j.payload.type==="context_compacted"))?i:-1).filter(i=>i>=0).join(","));
for (let i=lastCompact+1;i<ls.length;i++) { const p=ls[i].payload||{};
  if (p.type==="function_call"||p.type==="local_shell_call"||p.type==="custom_tool_call") { let a=p.arguments||p.input||JSON.stringify(p.action||""); try{a=JSON.parse(a)}catch{}; console.log("call@"+i+" "+JSON.stringify(a.cmd||a.command||a).slice(0,160)); }
  if (p.type==="message"&&p.role==="assistant") console.log("assistant@"+i+" "+JSON.stringify(p.content).slice(0,300));
}' "$R"
echo "== t2"
grep '"type":"agent_message"' "$P/logs/t2.jsonl" | cut -c1-200
tail -3 "$P/logs/t1.err"
