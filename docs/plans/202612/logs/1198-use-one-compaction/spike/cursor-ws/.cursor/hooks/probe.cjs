// Throwaway spike hook (#1198). Logs hook input SHAPE only: keys, numbers, booleans, enum-like
// status strings and byte counts. Never logs prompt text, transcript text or e-mail values.
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const LOG = path.join(__dirname, "..", "..", "hook-log.jsonl");
const STATE = path.join(__dirname, "..", "..", "followup-sent");
let raw = "";
process.stdin.on("data", (c) => (raw += c));
process.stdin.on("end", () => {
  let d = {};
  try { d = JSON.parse(raw); } catch { d = {}; }
  const rec = { t: Date.now(), event: d.hook_event_name, keys: Object.keys(d).sort() };
  for (const [k, v] of Object.entries(d)) {
    if (typeof v === "number" || typeof v === "boolean") rec[k] = v;
  }
  if (typeof d.status === "string") rec.status = d.status;
  if (typeof d.trigger === "string") rec.trigger = d.trigger;
  if (typeof d.conversation_id === "string")
    rec.conversationSha12 = crypto.createHash("sha256").update(d.conversation_id).digest("hex").slice(0, 12);
  if (typeof d.prompt === "string") {
    rec.promptIsSlashSummarize = d.prompt.trim() === "/summarize";
    rec.promptChars = d.prompt.length;
  }
  if (typeof d.command === "string") rec.commandChars = d.command.length;
  rec.transcriptPathType = d.transcript_path === null ? "null" : typeof d.transcript_path;
  if (typeof d.transcript_path === "string") {
    rec.transcriptExists = fs.existsSync(d.transcript_path);
    if (rec.transcriptExists) rec.transcriptBytes = fs.statSync(d.transcript_path).size;
    rec.transcriptExt = path.extname(d.transcript_path);
    fs.writeFileSync(path.join(__dirname, "..", "..", "transcript-path.txt"), d.transcript_path);
  }
  fs.appendFileSync(LOG, JSON.stringify(rec) + "\n");

  let out = {};
  if (d.hook_event_name === "stop" && !fs.existsSync(STATE)) {
    fs.writeFileSync(STATE, String(Date.now()));
    out = { followup_message: "/summarize" };
  }
  process.stdout.write(JSON.stringify(out));
});
