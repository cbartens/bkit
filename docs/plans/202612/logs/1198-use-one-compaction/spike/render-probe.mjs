// Throwaway spike probe (#1198): if the `autoCompactWindow: 300000` line leaves every
// .bkit/core/prompts/bkit-*.md source and the Claude renderer inserts it as the LAST frontmatter
// key, is every .claude/agents/bkit-*.md byte-identical to today's mirror?
// Uses the built engine's own transform steps (the same three `renderClaudeAgentsCommands` runs).
import fs from "node:fs";
import path from "node:path";

const root = new URL("../../../../../../", import.meta.url).pathname;
const d = (p) => new URL(p, "file://" + root).href;
await import(d("dist/commands/registry.js")); // load order avoids an import cycle
const { substituteWorkflow } = await import(d("dist/render/trackers.js"));
const { applyEffortRemap } = await import(d("dist/render/hosts.js"));
const { parseEffortMap } = await import(d("dist/render/models.js"));
const { stampManagedVersion } = await import(d("dist/install/version-file.js"));
const { readInstallingVersion } = await import(d("dist/shared/package-json.js"));
const { getBkitDocsRoot, getPromptsRoot } = await import(d("dist/shared/package-roots.js"));

const tracker = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8")).bkit.tracker.default;
const effortMap = parseEffortMap(path.join(getBkitDocsRoot(), "prompts.md"));
const version = readInstallingVersion();
const transform = (c) => stampManagedVersion(applyEffortRemap(substituteWorkflow(c, tracker).output, effortMap, "claude"), version);
const LINE = "autoCompactWindow: 300000";
const insertLast = (c, line) => {
  const m = c.match(/^---\n[\s\S]*?\n---\n/);
  if (!m) return null;
  const close = m[0].length - "---\n".length;
  return c.slice(0, close) + line + "\n" + c.slice(close);
};

const srcDir = getPromptsRoot();
const files = fs.readdirSync(srcDir).filter((f) => f.startsWith("bkit-") && f.endsWith(".md")).sort();
const res = { tracker, version, sources: files.length, todayReproduced: 0, designIdentical: 0, lineCountNot1: [], lineNotLastInSource: [], todayMismatch: [], designMismatch: [] };
for (const f of files) {
  const src = fs.readFileSync(path.join(srcDir, f), "utf8");
  const mirror = fs.readFileSync(path.join(root, ".claude", "agents", f), "utf8");
  const hits = src.split("\n").filter((l) => l === LINE).length;
  if (hits !== 1) res.lineCountNot1.push(`${f}:${hits}`);
  const fm = src.match(/^---\n[\s\S]*?\n---\n/)?.[0] ?? "";
  if (!fm.endsWith(`\n${LINE}\n---\n`)) res.lineNotLastInSource.push(f);
  if (transform(src) === mirror) res.todayReproduced++; else res.todayMismatch.push(f);
  const stripped = src.split("\n").filter((l) => l !== LINE).join("\n");
  const design = insertLast(transform(stripped), LINE);
  if (design === mirror) res.designIdentical++; else res.designMismatch.push(f);
}
console.log(JSON.stringify(res, null, 1));
