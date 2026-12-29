// Throwaway probe for claim 4: words the drafted workflow additions add, counted as the ceiling counts them.
// Run from the repo root: node docs/plans/202612/logs/883-validate-findings-make/spike/probe-4-count.mjs
import fs from "node:fs";
import path from "node:path";

// Same rule as scripts/gate/bkit-text-ceiling.mjs countWords.
const countWords = (text) => text.split(/\s+/).filter(Boolean).length;
const record = JSON.parse(fs.readFileSync("scripts/gate/bkit-text-ceiling.json", "utf-8"));
const dir = ".bkit/core/workflows";
const total = fs
  .readdirSync(dir)
  .filter((n) => n.endsWith(".md"))
  .reduce((a, n) => a + countWords(fs.readFileSync(path.join(dir, n), "utf-8")), 0);
const draft = fs.readFileSync(path.join(path.dirname(new URL(import.meta.url).pathname), "probe-4-draft.md"), "utf-8");
const parts = draft.split(/^<!-- draft:(.+?) -->$/m).slice(1);
const byPart = {};
for (let i = 0; i < parts.length; i += 2) byPart[parts[i]] = countWords(parts[i + 1]);
const added = Object.values(byPart).reduce((a, n) => a + n, 0);
console.log(
  JSON.stringify(
    {
      workflowsTotalNow: total,
      workflowsCeiling: record.workflows.ceiling,
      slack: record.workflows.ceiling - total,
      draftWordsByPart: byPart,
      draftWordsAdded: added,
      totalWithDraft: total + added,
      overCeilingBy: total + added - record.workflows.ceiling,
    },
    null,
    2,
  ),
);
