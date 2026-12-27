// Throwaway probe: an unreadable chat must never read as 0. Fixtures live in a temp HOME that is
// deleted at the end; no real chat is touched.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import { count } from "./count.mjs";

const chats = await import(new URL("../../../../../../dist/shared/chats.js", import.meta.url));
const home = fs.mkdtempSync(path.join(os.tmpdir(), "spike-1301-"));
const cl = path.join(home, ".claude/projects/p");
const cx = path.join(home, ".codex/sessions/2026/12/27");
fs.mkdirSync(cl, { recursive: true });
fs.mkdirSync(cx, { recursive: true });
const mark = JSON.stringify({ type: "system", subtype: "compact_boundary" }) + "\n";
const text = JSON.stringify({ type: "user", message: { content: "x".repeat(1024 * 1024) } }) + "\n";
const show = (name, r) => console.log(name.padEnd(28), JSON.stringify(r));
try {
  show("missing file", await count("claude-code", "nope", home));
  show("malformed id", await count("claude-code", "../../etc/passwd", home));
  fs.writeFileSync(path.join(cl, "empty.jsonl"), "");
  show("empty file", await count("claude-code", "empty", home));
  fs.writeFileSync(path.join(cl, "junk.jsonl"), "not json\n".repeat(5));
  show("no parseable line", await count("claude-code", "junk", home));
  fs.writeFileSync(path.join(cl, "half.jsonl"), mark + mark + mark.slice(0, 20));
  show("half-written last line", await count("claude-code", "half", home));
  fs.writeFileSync(path.join(cl, "locked.jsonl"), mark, { mode: 0o000 });
  show("no read permission", await count("claude-code", "locked", home));
  const z = zlib.zstdCompressSync(Buffer.from(JSON.stringify({ type: "session_meta", payload: { id: "z" } }) + "\n" + (JSON.stringify({ type: "compacted", payload: {} }) + "\n").repeat(3)));
  fs.writeFileSync(path.join(cx, "rollout-2026-12-27T00-00-00-zgood.jsonl.zst"), z);
  show("zst, whole", await count("codex", "zgood", home));
  fs.writeFileSync(path.join(cx, "rollout-2026-12-27T00-00-00-zcut.jsonl.zst"), z.subarray(0, z.length - 12));
  show("zst, cut short", await count("codex", "zcut", home));
  // over Node's longest string (536,870,888 characters)
  const big = path.join(cl, "big.jsonl");
  const fd = fs.openSync(big, "w");
  for (let i = 0; i < 560; i++) {
    if (i % 80 === 0) fs.writeSync(fd, mark);
    fs.writeSync(fd, text);
  }
  fs.closeSync(fd);
  show("587 MB file, streamed", await count("claude-code", "big", home));
  show("587 MB file, today's reader", { records: chats.jsonLines(big).length });
} finally {
  fs.rmSync(home, { recursive: true, force: true });
}
