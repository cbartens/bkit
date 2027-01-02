#!/bin/bash
# C6 probe (live Codex CLI): does a subagent's hook process see a marker of its own (its own
# CODEX_THREAD_ID, an agent id, a different session_id) that tells it apart from the parent?
# Usage: c6-codex-subagent-marker.sh <scratch-base>
set -euo pipefail
P="$(mktemp -d "$1/c6.XXXXXX")"
mkdir -p "$P/logs"
LOG="$P/logs/hooks.log"
# Hooks go in through `-c` (a session-only config layer): the project-local `.codex/` layer of an
# untrusted scratch folder is not loaded by `codex exec`.
cat >"$P/logs/log.sh" <<EOF
#!/bin/bash
{ printf 'EVENT '; cat; printf '\nENV '; env | grep -E '^CODEX_' | tr '\n' ' '; printf '\n'; } >>"$LOG"
exit 0
EOF
chmod +x "$P/logs/log.sh"
H="{type=\"command\",command=\"$P/logs/log.sh\"}"
cd "$P"
git init -q .
codex exec --json --dangerously-bypass-hook-trust --skip-git-repo-check -s read-only -C "$P" \
  -c 'approval_policy="never"' \
  -c "hooks.SessionStart=[{hooks=[$H]}]" \
  -c "hooks.PreToolUse=[{matcher=\"Bash\",hooks=[$H]}]" \
  -c "hooks.SubagentStart=[{hooks=[$H]}]" \
  -c "hooks.PreCompact=[{hooks=[$H]}]" </dev/null \
  "First run the shell command 'echo parent-call'. Then use the spawn_agent tool to start one subagent whose task is: run the shell command 'echo child-call' and reply with its output. Wait for the subagent to finish, then reply with its answer." \
  >"$P/logs/run.jsonl" 2>"$P/logs/run.err" || echo "codex exit=$?"
echo "== thread ids in the exec stream"
grep -o '"thread_id":"[^"]*"' "$P/logs/run.jsonl" | sort | uniq -c
grep -o '"type":"[a-z_.]*"' "$P/logs/run.jsonl" | sort | uniq -c | head -20
echo "== hook log (payload keys, session_id, agent fields, CODEX_ env)"
node -e '
const t=require("fs").readFileSync(process.argv[1],"utf-8");
for (const block of t.split("EVENT ").filter(Boolean)) {
  const [payload, env] = block.split("\nENV ");
  let p; try { p=JSON.parse(payload); } catch { console.log("unparsed: "+payload.slice(0,200)); continue; }
  const cmd = p.tool_input ? JSON.stringify(p.tool_input).slice(0,60) : "";
  console.log(p.hook_event_name+" keys="+Object.keys(p).join(",")+" session_id="+p.session_id+" agent_id="+(p.agent_id??"none")+" "+cmd);
  console.log("   env: "+(env||"").trim().replace(/(TOKEN|KEY|SECRET)=[^ ]*/g,"$1=<redacted>"));
}' "$LOG"
tail -5 "$P/logs/run.err"
