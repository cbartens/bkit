#!/bin/bash
# C4 probe (live Claude Code): when a subagent's own context compacts, does `SessionStart` fire
# for it, and does that payload carry `agent_id`? Forces the compaction with the smallest
# allowed window (CLAUDE_CODE_AUTO_COMPACT_WINDOW=100000) and a subagent that reads a
# 127,710-character file repeatedly. Usage: c4-claude-subagent-compact.sh <scratch-base>
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../../../../../.." && pwd)"
P="$(mktemp -d "$1/c4.XXXXXX")"
mkdir -p "$P/.claude/hooks" "$P/wf" "$P/logs"
cp "$ROOT/.claude/commands/bkit-build.md" "$P/wf/bkit-build.md"
export BKIT_PROBE_LOG="$P/logs/hooks.ndjson"
cat >"$P/.claude/hooks/log.sh" <<'EOF'
#!/bin/bash
INPUT=$(cat)
printf '%s\n' "$INPUT" | cut -c1-600 >>"$BKIT_PROBE_LOG"
exit 0
EOF
chmod +x "$P/.claude/hooks/log.sh"
H="{\"hooks\":[{\"type\":\"command\",\"command\":\"$P/.claude/hooks/log.sh\"}]}"
cat >"$P/.claude/settings.json" <<EOF
{"hooks":{"SessionStart":[$H],"PreCompact":[$H],"SubagentStart":[$H],"SubagentStop":[$H]}}
EOF
cd "$P"
git init -q .
AGENTS='{"reader":{"description":"Reads a file repeatedly and reports its last line.","prompt":"You read files exactly as instructed, using the Read tool with no offset and no limit unless a read stops early, in which case you continue from where it stopped. Never summarise instead of reading.","model":"haiku","tools":["Read"]}}'
export CLAUDE_CODE_AUTO_COMPACT_WINDOW=100000
claude -p --model haiku --setting-sources project --strict-mcp-config --allowedTools "Read,Agent,Task" \
  --agents "$AGENTS" --output-format stream-json --verbose -- \
  "Launch the reader subagent exactly once with this task: 'Read $P/wf/bkit-build.md in full, from line 1 to its last line, six separate times in a row (six complete passes, each pass continuing until the last line). After the sixth pass, reply with the text of the last non-empty line.' Then report what it returned." \
  >"$P/logs/run.ndjson" 2>"$P/logs/run.err" || echo "claude exit=$?"
echo "== hook payloads (event, source/trigger, agent_id, agent_type, session_id)"
node -e '
for (const l of require("fs").readFileSync(process.argv[1],"utf-8").split("\n").filter(Boolean)) {
  const m=l.match(/"hook_event_name":"([^"]+)"/), s=l.match(/"(source|trigger)":"([^"]+)"/), a=l.match(/"agent_id":"([^"]+)"/), t=l.match(/"agent_type":"([^"]+)"/), sid=l.match(/"session_id":"([^"]+)"/);
  console.log([m&&m[1], s&&(s[1]+"="+s[2]), "agent_id="+(a?a[1]:"none"), "agent_type="+(t?t[1]:"none"), "session_id="+(sid?sid[1]:"none")].join(" "));
}' "$BKIT_PROBE_LOG"
echo "== compaction markers in the subagent transcripts"
SID=$(grep -o '"session_id":"[^"]*"' "$BKIT_PROBE_LOG" | head -1 | cut -d'"' -f4)
for f in "$HOME/.claude/projects/"*"/$SID/subagents/"*.jsonl; do
  [[ -f "$f" ]] || continue
  echo "$f compact_boundary=$(grep -c '"subtype":"compact_boundary"' "$f")"
done
echo "== result"
grep '"type":"result"' "$P/logs/run.ndjson" | cut -c1-400
tail -3 "$P/logs/run.err"
