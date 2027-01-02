#!/bin/bash
# C13-C15 probe (live Antigravity CLI `agy`): around a `/compact`,
#  - does the transcript or any hook payload carry a compaction record (C13),
#  - does the PLANNER_RESPONSE context size drop after `/compact` and never across normal turns (C14),
#  - do the other hooks still fire with a `PreInvocation` entry present, and does `initialNumSteps`
#    drop after `/compact` (C15)?
# Usage: c13-antigravity-compaction.sh <scratch-base> [with-preinvocation|without-preinvocation]
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../../../../../.." && pwd)"
MODE=${2:-with-preinvocation}
P="$(mktemp -d "$1/c13.XXXXXX")"
mkdir -p "$P/.agents/plugins/probe/hooks" "$P/logs" "$P/wf"
cp "$ROOT/.claude/commands/bkit-build.md" "$P/wf/bkit-build.md"
LOG="$P/logs/hooks.log"
cat >"$P/.agents/plugins/probe/hooks/log.sh" <<EOF
#!/bin/bash
INPUT=\$(cat)
printf '%s\n' "\$(printf '%s' "\$INPUT" | tr '\n' ' ' | cut -c1-900)" >>"$LOG"
case "\$INPUT" in
  *PreToolUse*|*preToolUse*) printf '{"decision":"allow"}' ;;
  *) printf '{}' ;;
esac
exit 0
EOF
chmod +x "$P/.agents/plugins/probe/hooks/log.sh"
printf '{"name":"probe","description":"spike hook logger"}\n' >"$P/.agents/plugins/probe/plugin.json"
L="$P/.agents/plugins/probe/hooks/log.sh"
PREINV=""
[[ "$MODE" == with-preinvocation ]] && PREINV=",\"PreInvocation\":[{\"type\":\"command\",\"command\":\"$L\"}]"
cat >"$P/.agents/plugins/probe/hooks.json" <<EOF
{"hooks":{
 "SessionStart":[{"type":"command","command":"$L"}],
 "PreToolUse":[{"matcher":".*","hooks":[{"type":"command","command":"$L"}]}],
 "Stop":[{"type":"command","command":"$L"}]$PREINV
}}
EOF
cd "$P"
git init -q .
echo "project=$P mode=$MODE agy=$(agy --version 2>&1)"
run() { # $1 label, $2 prompt, rest: extra flags
  local label=$1 prompt=$2; shift 2
  agy -p "$prompt" --output-format json --dangerously-skip-permissions "$@" >"$P/logs/$label.json" 2>"$P/logs/$label.err" || echo "$label exit=$?"
  echo "-- $label: $(head -c 400 "$P/logs/$label.json" | tr '\n' ' ')"
}
run t1 "Read wf/bkit-build.md lines 1 to 120 with your file tool, then reply with the single word READY."
CID=$(grep -o '"conversation[_A-Za-z]*[Ii]d"[[:space:]]*:[[:space:]]*"[^"]*"' "$P/logs/t1.json" "$LOG" | head -1 | sed 's/.*"\([^"]*\)"$/\1/')
echo "conversation=$CID"
run t2 "Read wf/bkit-build.md lines 121 to 240, then reply with the single word READY." --conversation "$CID"
run t3 "${T3_PROMPT:-/compact}" --conversation "$CID"
run t4 "Reply with the single word READY. Do not use any tool." --conversation "$CID"
run t5 "Read wf/bkit-build.md lines 241 to 300, then reply with the single word READY." --conversation "$CID"
echo "== hook events (event name, initialNumSteps, conversation id)"
while IFS= read -r l; do
  ev=$(printf '%s' "$l" | grep -o '"hookEventName":"[^"]*"' | head -1 || true)
  st=$(printf '%s' "$l" | grep -o '"initialNumSteps":[0-9]*\|"stepIdx":[0-9]*' | head -1 || true)
  echo "$ev $st | keys: $(printf '%s' "$l" | grep -o '"[A-Za-z_]*":' | tr -d '":' | sort -u | tr '\n' ',' | cut -c1-300 || true)"
done < <(cat "$LOG" 2>/dev/null || true)
echo "== transcript"
T=$(find "$HOME/.gemini" "$HOME/Library/Application Support" -path "*$CID*" -name transcript.jsonl 2>/dev/null | head -1 || true)
echo "transcript=$T"
if [[ -n "$T" ]]; then
  echo "entry types:"; grep -o '"type"[[:space:]]*:[[:space:]]*"[A-Z_]*"' "$T" | sort | uniq -c
  echo "compaction-like records:"; grep -n -i -o '.\{0,80\}compact.\{0,120\}' "$T" | head -10
  echo "PLANNER_RESPONSE sizes in order (input_tokens + cache_read_tokens):"
  node -e '
  for (const l of require("fs").readFileSync(process.argv[1],"utf-8").split("\n").filter(Boolean)) {
    let j; try { j=JSON.parse(l); } catch { continue; }
    if (!JSON.stringify(j).includes("PLANNER_RESPONSE")) continue;
    const s=JSON.stringify(j); const i=s.match(/"input_tokens":"?(\d+)/), c=s.match(/"cache_read_tokens":"?(\d+)/), t=s.match(/"created_at":"([^"]+)"/);
    console.log((t?t[1]:"?")+" size="+((i?+i[1]:0)+(c?+c[1]:0))+" input="+(i?i[1]:"-")+" cache_read="+(c?c[1]:"-"));
  }' "$T"
fi
