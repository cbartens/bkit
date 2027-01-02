#!/bin/bash
# C24 + C25 probe (live OpenCode 2.6.5): a plugin re-arms on `session.compaction.ended` and
# appends the composed re-read message to the next completed tool result, as `bkit-rules.js`
# does. After a compaction (`POST /api/session/{id}/compact`), does the agent read the
# 1,533-line workflow file to its last line (C24)? Does continuing the session with
# `opencode run -s` fire no compaction event (C25)?
# Usage: c24-opencode-reread-resume.sh <scratch-base> [model]
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../../../../../.." && pwd)"
MODEL=${2:-openrouter/~z-ai/glm-latest}
P="$(mktemp -d "$1/c24.XXXXXX")"
mkdir -p "$P/.opencode/plugin" "$P/wf" "$P/.agents" "$P/logs"
cp "$ROOT/.claude/commands/bkit-build.md" "$P/wf/bkit-build.md"
cp "$ROOT/docs/plans/202612/logs/1305-compaction-re-read/design-v1-draft.md" "$P/wf/build-input-2.md"
printf '# Rules\n\n- Answer in English.\n- Before you run any shell command, say so.\n' >"$P/.agents/rules.md"
WFL=$(wc -l <"$P/wf/bkit-build.md" | tr -d ' ')
INL=$(wc -l <"$P/wf/build-input-2.md" | tr -d ' ')
MSG="[bkit] Your context was just summarised, so your earlier reads are gone. Before your next action, read these files again, each to its last line, and follow them: \`.agents/rules.md\`; the workflow you are running, build run 2 of 1305-x, \`$P/wf/bkit-build.md\` ($WFL lines); and its input, \`$P/wf/build-input-2.md\` ($INL lines). Where one read stops before the last line, continue from where it stopped."
LOG="$P/logs/plugin.log"
printf '{"$schema":"https://opencode.ai/config.json","plugin":["./plugin/probe.js"]}\n' >"$P/.opencode/opencode.json"
cat >"$P/.opencode/plugin/probe.js" <<EOF
import fs from "node:fs";
const LOG = $(node -e 'process.stdout.write(JSON.stringify(process.argv[1]))' "$LOG");
const MSG = $(node -e 'process.stdout.write(JSON.stringify(process.argv[1]))' "$MSG");
const armed = new Set();
const log = (s) => { try { fs.appendFileSync(LOG, new Date().toISOString().slice(11, 19) + " " + s + "\n"); } catch {} };
async function after(event) {
  try {
    log("after tool=" + event?.tool + " status=" + event?.status + " input=" + JSON.stringify(event?.input ?? event?.args ?? null).slice(0, 200));
    if (!event || event.status !== "completed" || !event.result) return;
    if (!armed.delete(event.sessionID)) return;
    const content = Array.isArray(event.result.content) ? event.result.content : [];
    event.result.content = [...content, { type: "text", text: MSG }];
    log("DELIVERED session=" + event.sessionID);
  } catch (e) { log("after error " + e); }
}
async function stream(s) {
  try { for await (const ev of s) { log("event " + ev?.type + " session=" + ev?.data?.sessionID); if (ev?.type === "session.compaction.ended") armed.add(ev?.data?.sessionID); } }
  catch (e) { log("stream error " + e); }
}
export default {
  id: "probe",
  async setup(ctx) {
    log("setup");
    await ctx.tool.hook("execute.after", after);
    if (typeof ctx?.event?.subscribe === "function") void stream(await ctx.event.subscribe({ types: ["session.compaction.ended", "session.compacted"] }));
  },
};
EOF
cd "$P"
git init -q .
echo "project=$P model=$MODEL $(opencode --version)"
opencode run --auto --format json -m "$MODEL" \
  "You are running the build workflow in wf/bkit-build.md, run 2, with input wf/build-input-2.md. Read wf/bkit-build.md lines 1 to 60 and .agents/rules.md now, then reply with the single word READY and stop." \
  >"$P/logs/t1.json" 2>"$P/logs/t1.err" || echo "t1 exit=$?"
SID=$(grep -o '"sessionID":"[^"]*"' "$P/logs/t1.json" | head -1 | cut -d'"' -f4)
echo "session=$SID"
opencode api POST "/api/session/$SID/compact" -H "x-opencode-directory:$P" -d '{}' >"$P/logs/compact.json" 2>&1 || echo "compact exit=$?"
echo "compact response: $(head -c 300 "$P/logs/compact.json")"
sleep 5
opencode run --auto --format json -m "$MODEL" -s "$SID" "Continue." >"$P/logs/t3.json" 2>"$P/logs/t3.err" || echo "t3 exit=$?"
echo "== plugin log"
cat "$LOG" | cut -c1-260
echo "== t3 final text"
grep -o '"text":"[^"]*"' "$P/logs/t3.json" | tail -3 | cut -c1-600
tail -3 "$P/logs/t1.err" "$P/logs/t3.err"
