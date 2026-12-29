#!/bin/bash
# C7 probe (live Codex CLI): when a subagent's own context compacts, does `SessionStart` fire
# with `source: "compact"`, and does that payload carry `agent_id` (or any field apart from the
# parent's `session_id`)? Forces compaction with a low `model_auto_compact_token_limit`, which
# subagents copy from the parent. Usage: c7-codex-subagent-compact.sh <scratch-base>
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../../../../../.." && pwd)"
P="$(mktemp -d "$1/c7.XXXXXX")"
mkdir -p "$P/logs" "$P/wf"
cp "$ROOT/.claude/commands/bkit-build.md" "$P/wf/bkit-build.md"
LOG="$P/logs/hooks.log"
cat >"$P/logs/log.sh" <<EOF
#!/bin/bash
{ printf 'EVENT '; cat; printf '\n'; } >>"$LOG"
exit 0
EOF
chmod +x "$P/logs/log.sh"
H="{type=\"command\",command=\"$P/logs/log.sh\"}"
cd "$P"
git init -q .
codex exec --json --dangerously-bypass-hook-trust --skip-git-repo-check -s read-only -C "$P" \
  -c 'approval_policy="never"' -c "model_auto_compact_token_limit=${COMPACT_LIMIT:-40000}" \
  -c "hooks.SessionStart=[{hooks=[$H]}]" \
  -c "hooks.PreCompact=[{hooks=[$H]}]" \
  -c "hooks.PostCompact=[{hooks=[$H]}]" \
  -c "hooks.SubagentStart=[{hooks=[$H]}]" </dev/null \
  "${PROMPT:-Use the spawn_agent tool to start exactly one subagent with this task: 'Read the file wf/bkit-build.md with shell commands in 150-line chunks, using sed -n with ranges 1,150p then 151,300p and so on, one command per chunk, until you pass line 1533. Then do the whole chunked read a second time from line 1. Then reply with the text of line 1529.' Wait for the subagent to finish, then reply with its answer. Do not read the file yourself.}" \
  >"$P/logs/run.jsonl" 2>"$P/logs/run.err" || echo "codex exit=$?"
echo "== hook events"
node -e '
const t=require("fs").readFileSync(process.argv[1],"utf-8");
for (const b of t.split("EVENT ").filter(Boolean)) {
  let p; try { p=JSON.parse(b); } catch { console.log("unparsed: "+b.slice(0,200)); continue; }
  console.log(p.hook_event_name+" source="+(p.source??p.trigger??"-")+" session_id="+p.session_id+" agent_id="+(p.agent_id??"none")+" agent_type="+(p.agent_type??"none")+" keys="+Object.keys(p).join(","));
}' "$LOG"
echo "== stream: compaction items and final message"
grep -o '"type":"[a-z_.]*compact[a-z_.]*"' "$P/logs/run.jsonl" | sort | uniq -c || true
grep '"type":"agent_message"' "$P/logs/run.jsonl" | tail -1 | cut -c1-400
tail -3 "$P/logs/run.err"
