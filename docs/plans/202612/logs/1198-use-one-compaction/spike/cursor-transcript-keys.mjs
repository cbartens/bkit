// Throwaway spike probe (#1198): across every local Cursor agent transcript, which JSON key paths
// exist, and do any hold token / context / usage numbers? Prints counts and key paths only.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const root = path.join(os.homedir(), ".cursor", "projects");
let files = 0, lines = 0, bad = 0;
const keyPaths = new Map();
const tokenPaths = new Map();
const visit = (o, pre) => {
  if (Array.isArray(o)) { for (const v of o) visit(v, pre + "[]."); return; }
  if (!o || typeof o !== "object") return;
  for (const [k, v] of Object.entries(o)) {
    const p = pre + k;
    if (v && typeof v === "object") visit(v, p + ".");
    else {
      keyPaths.set(p, (keyPaths.get(p) ?? 0) + 1);
      if (typeof v === "number" && /token|context|usage/i.test(p)) tokenPaths.set(p, (tokenPaths.get(p) ?? 0) + 1);
    }
  }
};
for (const proj of fs.readdirSync(root)) {
  const dir = path.join(root, proj, "agent-transcripts");
  if (!fs.existsSync(dir)) continue;
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name.endsWith(".jsonl")) {
        files++;
        for (const l of fs.readFileSync(p, "utf8").split("\n")) {
          if (!l.trim()) continue;
          lines++;
          try { visit(JSON.parse(l), ""); } catch { bad++; }
        }
      }
    }
  };
  walk(dir);
}
console.log(JSON.stringify({ files, lines, unparsable: bad, keyPaths: Object.fromEntries([...keyPaths].sort()), tokenPaths: Object.fromEntries(tokenPaths) }, null, 1));
