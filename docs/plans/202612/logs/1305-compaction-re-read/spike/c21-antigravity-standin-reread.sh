#!/bin/bash
# C21 probe (live Antigravity CLI `agy`): the stand-in route end to end. A `PreToolUse` hook
# that finds a `CHECKPOINT` record in the payload's `transcriptPath` denies the first tool call
# after it once, with the composed re-read message as `reason`. Does the agent then read the
# 1,533-line workflow file to its last line with its read tool (which stops at 800 lines a call)?
# Usage: c21-antigravity-standin-reread.sh <scratch-base>
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../../../../../.." && pwd)"
P="$(mktemp -d "$1/c21.XXXXXX")"
mkdir -p "$P/.agents/plugins/probe/hooks" "$P/logs" "$P/wf"
cp "$ROOT/.claude/commands/bkit-build.md" "$P/wf/bkit-build.md"
cp "$ROOT/docs/plans/202612/logs/1305-compaction-re-read/design-v1-draft.md" "$P/wf/build-input-2.md"
printf '# Rules\n\n- Answer in English.\n- Before you run any shell command, say so.\n' >"$P/.agents/rules.md"
WFL=$(wc -l <"$P/wf/bkit-build.md" | tr -d ' ')
INL=$(wc -l <"$P/wf/build-input-2.md" | tr -d ' ')
export BKIT_PROBE_MSG="[bkit] Your context was just summarised, so your earlier reads are gone. Before your next action, read these files again, each to its last line, and follow them: \`.agents/rules.md\`; the workflow you are running, build run 2 of 1305-x, \`$P/wf/bkit-build.md\` ($WFL lines); and its input, \`$P/wf/build-input-2.md\` ($INL lines). Where one read stops before the last line, continue from where it stopped."
LOG="$P/logs/hooks.log"
L="$P/.agents/plugins/probe/hooks/standin.sh"
cat >"$L" <<EOF
#!/bin/bash
INPUT=\$(cat)
printf '%s\n' "\$(printf '%s' "\$INPUT" | tr '\n' ' ' | cut -c1-1200)" >>"$LOG"
case "\$INPUT" in
  *'"hookEventName":"PreToolUse"'*)
    T=\$(printf '%s' "\$INPUT" | grep -o '"transcriptPath":"[^"]*"' | cut -d'"' -f4 || true)
    if [[ -n "\$T" && ! -f "$P/logs/delivered" ]] && grep -q '"type":"CHECKPOINT"' "\$T" 2>/dev/null; then
      : >"$P/logs/delivered"
      echo "DELIVERED \$(date +%H:%M:%S)" >>"$LOG"
      printf '{"decision":"deny","reason":"%s"}' '$BKIT_PROBE_MSG'
    else
      printf '{"decision":"allow"}'
    fi ;;
  *) printf '{}' ;;
esac
exit 0
EOF
chmod +x "$L"
printf '{"name":"probe","description":"spike stand-in"}\n' >"$P/.agents/plugins/probe/plugin.json"
cat >"$P/.agents/plugins/probe/hooks.json" <<EOF
{"hooks":{"PreToolUse":[{"matcher":".*","hooks":[{"type":"command","command":"$L"}]}]}}
EOF
cd "$P"
git init -q .
echo "project=$P agy=$(agy --version 2>&1) workflow_lines=$WFL input_lines=$INL"
run() { local label=$1 prompt=$2; shift 2
  agy -p "$prompt" --output-format json --dangerously-skip-permissions "$@" >"$P/logs/$label.json" 2>"$P/logs/$label.err" || echo "$label exit=$?"
  echo "-- $label: $(head -c 700 "$P/logs/$label.json" | tr '\n' ' ')"; }
run t1 "You are running the build workflow in wf/bkit-build.md, run 2, with input wf/build-input-2.md. Read wf/bkit-build.md lines 1 to 60 and .agents/rules.md now, then reply with the single word READY and stop."
CID=$(grep -o '"conversation_id":"[^"]*"' "$P/logs/t1.json" | head -1 | cut -d'"' -f4)
run t2 "/compact" --conversation "$CID"
run t3 "Continue." --conversation "$CID"
echo "== tool calls after delivery (from the hook log)"
awk '/^DELIVERED/{d=1; print; next} d' "$LOG" | grep -o '"name":"[a-z_]*"\|"Path":"[^"]*"\|"AbsolutePath":"[^"]*"\|"StartLine":[0-9]*\|"EndLine":[0-9]*\|"ByteOffset":[0-9]*\|"CommandLine":"[^"]*"\|^DELIVERED.*' | tr '\n' ' ' | sed 's/"name"/\n"name"/g'
echo
echo "== transcript entries after the CHECKPOINT"
T=$(find "$HOME/.gemini/antigravity-cli/brain/$CID" -name transcript.jsonl | head -1)
node -e '
const ls=require("fs").readFileSync(process.argv[1],"utf-8").split("\n").filter(Boolean).map(l=>{try{return JSON.parse(l)}catch{return null}}).filter(Boolean);
let seen=false; for (const j of ls) { if (j.type==="CHECKPOINT") { seen=true; console.log("CHECKPOINT step="+j.step_index); continue; } if (!seen) continue;
  const s=JSON.stringify(j); console.log(j.type+" step="+j.step_index+" "+(j.tool_calls?JSON.stringify(j.tool_calls).slice(0,300):"")+(j.type==="GENERIC"?" "+s.slice(0,240):"")+(j.type==="PLANNER_RESPONSE"&&j.content?" text="+JSON.stringify(j.content).slice(0,300):"")); }' "$T"
