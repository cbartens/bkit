// Throwaway spike probe (#1198): do `session` status rows that live bkit runs wrote with
// platform "antigravity" name conversations whose transcript sits in the default Antigravity app
// data dir (~/.gemini/antigravity, which the CLI does not use)? And does a 256 KiB tail read of each
// matched transcript return a PLANNER_RESPONSE size? Prints counts and numbers only.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";

const repo = new URL("../../../../../../", import.meta.url).pathname;
const brain = path.join(os.homedir(), ".gemini", "antigravity", "brain");
const fp = (id) => "fp:" + createHash("sha256").update(`antigravity:${id}`).digest("hex").slice(0, 12);
const ids = fs.existsSync(brain) ? fs.readdirSync(brain) : [];
const byFp = new Map(ids.map((id) => [fp(id), id]));

const statusFiles = execFileSync("git", ["-C", repo, "ls-files", "*status.jsonl"], { encoding: "utf8" }).split("\n").filter(Boolean);
const wanted = new Set();
let agyRows = 0;
for (const f of statusFiles) {
  for (const l of fs.readFileSync(path.join(repo, f), "utf8").split("\n")) {
    if (!l.includes('"session"')) continue;
    let d; try { d = JSON.parse(l); } catch { continue; }
    if (d.type !== "session" || d.platform !== "antigravity") continue;
    agyRows++;
    for (const v of Object.values(d)) if (typeof v === "string" && v.startsWith("fp:")) wanted.add(v);
  }
}
const TAIL = 256 * 1024;
const matched = [];
for (const f of wanted) {
  const id = byFp.get(f);
  if (!id) continue;
  const file = path.join(brain, id, ".system_generated", "logs", "transcript.jsonl");
  if (!fs.existsSync(file)) { matched.push({ transcript: false }); continue; }
  const fd = fs.openSync(file, "r"); const size = fs.fstatSync(fd).size; const len = Math.min(size, TAIL);
  const buf = Buffer.alloc(len); fs.readSync(fd, buf, 0, len, size - len); fs.closeSync(fd);
  let last = null;
  for (const l of buf.toString("utf8").split("\n")) {
    let d; try { d = JSON.parse(l); } catch { continue; }
    if (d?.type === "PLANNER_RESPONSE") last = (d.input_tokens ?? 0) + (d.cache_read_tokens ?? 0);
  }
  matched.push({ transcript: true, bytes: size, lastSize: last });
}
console.log(JSON.stringify({ brainConversations: ids.length, statusFiles: statusFiles.length, antigravitySessionRows: agyRows, distinctFingerprints: wanted.size, matchedInAppDir: matched.length, withTailSize: matched.filter((m) => typeof m.lastSize === "number").length, sizes: matched.map((m) => m.lastSize) }, null, 1));
