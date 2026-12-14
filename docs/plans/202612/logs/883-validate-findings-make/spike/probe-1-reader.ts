// Throwaway probe for claim 1: one leaf item reader over every committed review report.
// Run from the repo root: pnpm exec tsx docs/plans/202612/logs/883-validate-findings-make/spike/probe-1-reader.ts
import { execFileSync } from "node:child_process";
import * as fs from "node:fs";

// Loaded first, as the engine's tests do: entering at challenge.ts hits the existing import cycle.
import "../../../../../../.bkit/core/engine/commands/registry.ts";
import {
  parseFindings,
  reportSection,
  findingKey,
} from "../../../../../../.bkit/core/engine/commands/workflow/challenge.ts";
import {
  ANY_SPAN,
  nextFence,
  parsePlanBlocks,
  TASK_HEAD,
} from "../../../../../../.bkit/core/engine/commands/workflow/plan-blocks.ts";

const cwd = process.cwd();

// ---- copied verbatim from steps.ts (not exported): today's items rule ----
const REVIEW_SPAN_OR_COMMENT = new RegExp(`${ANY_SPAN.source}|<!--.*?(?:-->|$)`, "g");
function reviewSectionText(report: string, keepFenced = false) {
  let fence: string | null = null;
  let openComment = false;
  const lines = report.split(/\r?\n/).map((line) => {
    if (openComment) {
      const end = line.indexOf("-->");
      if (end < 0) return "";
      openComment = false;
      line = line.slice(end + 3);
    } else {
      const previous = fence;
      fence = nextFence(line, fence);
      if (previous !== null || fence !== null) return keepFenced ? line : "";
    }
    return line.replace(REVIEW_SPAN_OR_COMMENT, (token) => {
      if (!token.startsWith("<!--")) return token;
      openComment = token.indexOf("-->", 4) < 0;
      return "";
    });
  });
  return { text: lines.join("\n"), openComment };
}
interface ReportLine {
  line: number;
  text: string;
}
function sectionLines(report: string, heading: string): ReportLine[] {
  const section = reportSection(reviewSectionText(report).text, heading);
  return section.body
    .split("\n")
    .map((text, i) => ({ line: section.line + i, text }))
    .filter((l) => l.text.trim() !== "");
}
const LIST_ITEM = /^(?:[-*+]|\d+[.)])\s/;
const NONE_LINE = /^(?:(?:[-*+]|\d+[.)])\s+)?None\.?\s*$/;
function countedItems(report: string, heading: string): { items: number; odd?: ReportLine } {
  const lines = sectionLines(report, heading).filter(
    (l) => !/^\s/.test(l.text) && !NONE_LINE.test(l.text),
  );
  return { items: lines.length, odd: lines.find((l) => !LIST_ITEM.test(l.text)) };
}
const headerValue = (text: string, name: string) =>
  new RegExp(`^${name}:\\s*(\\S+)`, "m").exec(text.split("<!-- verdict:end -->")[0]!)?.[1];

// ---- the proposed leaf item reader (plan and design reports) ----
const CONFIDENCE = ["proven", "likely", "possible"];
const FIELD_LINE = /^\s+(?:[-*+]\s+)?\*\*(Confidence|Evidence|Location|Prior):\*\*\s*(.*)$/;
const INLINE_FIELD = /\*\*(Confidence|Evidence|Prior):\*\*/;
interface Item {
  section: string;
  line: number;
  title: string;
  boldLead: boolean;
  fields: Record<string, string>;
  inlineFieldInTopLine: boolean;
}
class Refusal extends Error {}
function titleOf(top: string): { title: string; boldLead: boolean } {
  const content = top.replace(/^(?:[-*+]|\d+[.)])\s+/, "").trim();
  const bold = /^\*\*(.+?)\*\*/.exec(content);
  if (bold) return { title: bold[1]!.replace(/[:.]\s*$/, "").trim(), boldLead: true };
  const sentence = /^(.+?[.!?])(?:\s|$)/.exec(content)?.[1] ?? content;
  return { title: sentence.trim(), boldLead: false };
}
function readItems(report: string, source: string): Item[] {
  const out: Item[] = [];
  for (const section of ["## CRITICAL", "## OPTIONAL"]) {
    let current: Item | undefined;
    for (const l of sectionLines(report, section)) {
      if (!/^\s/.test(l.text)) {
        if (NONE_LINE.test(l.text) || !LIST_ITEM.test(l.text)) {
          current = undefined;
          continue;
        }
        const { title, boldLead } = titleOf(l.text);
        current = {
          section,
          line: l.line,
          title,
          boldLead,
          fields: {},
          inlineFieldInTopLine: INLINE_FIELD.test(l.text),
        };
        out.push(current);
        continue;
      }
      const m = FIELD_LINE.exec(l.text);
      if (current && m) current.fields[m[1]!] = m[2]!.trim();
    }
  }
  for (const it of out) {
    const c = it.fields.Confidence?.split(/\s/)[0];
    if (c !== undefined && !CONFIDENCE.includes(c))
      throw new Refusal(`${source}:${it.line}: Confidence "${c}" is not proven|likely|possible`);
    const p = it.fields.Prior;
    if (p !== undefined && !/^[CPD]\d+-\d+$/.test(p.replace(/`/g, "")))
      throw new Refusal(`${source}:${it.line}: Prior "${p}" is not an id`);
  }
  return out;
}

// ---- corpus ----
const files = execFileSync("git", ["ls-files", "docs/plans/**"], { cwd, encoding: "utf-8" })
  .split("\n")
  .filter(Boolean);
const itemFiles = files.filter((f) =>
  /\/(plan-review|plan-scope-check|design-review)[^/]*\.md$/.test(f),
);
const buildFiles = files.filter((f) => /\/build-challenge-\d+\.md$/.test(f));

// Part A: plan / design reports.
let passToday = 0,
  failToday = 0,
  newRefusedOnPassing = 0,
  newRefusedOnFailing = 0,
  items = 0,
  emptyTitles = 0,
  boldLeads = 0,
  dupWithin = 0,
  reportsWithDup = 0,
  oldFieldLines = 0,
  inlineFieldTop = 0,
  countsMismatchNewVsToday = 0,
  nondeterministic = 0;
const titleLens: number[] = [];
const dupExamples: string[] = [];
const refusalExamples: string[] = [];
const fieldExamples: string[] = [];
const passingWithH3Findings: string[] = [];
const passingWithDup: string[] = [];
let dupWithinPassing = 0;
const shortTitles: string[] = [];
const inlineExamples: string[] = [];
for (const f of itemFiles) {
  const text = fs.readFileSync(f, "utf-8");
  // Today: items rule on ## CRITICAL where the prompt declares Failures (plan reviews, scope check).
  const declaresFailures = headerValue(text, "Failures") !== undefined;
  const crit = countedItems(text, "## CRITICAL");
  const opt = countedItems(text, "## OPTIONAL");
  const today =
    !declaresFailures || (crit.odd === undefined && crit.items === Number(headerValue(text, "Failures")));
  if (today) passToday++;
  else failToday++;
  let parsed: Item[] | undefined;
  try {
    parsed = readItems(text, f);
  } catch (e) {
    if (today) newRefusedOnPassing++;
    else newRefusedOnFailing++;
    if (refusalExamples.length < 5) refusalExamples.push(String((e as Error).message));
    continue;
  }
  const again = JSON.stringify(readItems(text, f));
  if (again !== JSON.stringify(parsed)) nondeterministic++;
  // The new reader's item counts equal today's countedItems counts (same item boundaries).
  const nCrit = parsed.filter((i) => i.section === "## CRITICAL").length;
  const nOpt = parsed.filter((i) => i.section === "## OPTIONAL").length;
  if (crit.odd === undefined && opt.odd === undefined && (nCrit !== crit.items || nOpt !== opt.items))
    countsMismatchNewVsToday++;
  items += parsed.length;
  const keys = new Map<string, number>();
  for (const it of parsed) {
    if (it.title === "") emptyTitles++;
    if (it.boldLead) boldLeads++;
    titleLens.push(it.title.length);
    if (Object.keys(it.fields).length > 0) {
      oldFieldLines++;
      if (fieldExamples.length < 5) fieldExamples.push(`${f}:${it.line} ${JSON.stringify(it.fields)}`);
    }
    if (it.inlineFieldInTopLine) inlineFieldTop++;
    const key = findingKey(it.fields.Location ?? "", it.section.slice(3), it.title);
    keys.set(key, (keys.get(key) ?? 0) + 1);
  }
  const dups = [...keys.entries()].filter(([, n]) => n > 1);
  const h3 = ["## CRITICAL", "## OPTIONAL"].some((s) =>
    sectionLines(text, s).some((l) => /^###\s/.test(l.text)),
  );
  if (today && h3) passingWithH3Findings.push(f);
  if (today && dups.length) {
    passingWithDup.push(f);
    dupWithinPassing += dups.reduce((a, [, n]) => a + n - 1, 0);
  }
  for (const it of parsed) {
    if (it.title.length < 6 && shortTitles.length < 8) shortTitles.push(`${f}:${it.line} "${it.title}"`);
    if (it.inlineFieldInTopLine && inlineExamples.length < 4) inlineExamples.push(`${f}:${it.line}`);
  }
  if (dups.length) {
    reportsWithDup++;
    dupWithin += dups.reduce((a, [, n]) => a + n - 1, 0);
    for (const [k] of dups) if (dupExamples.length < 8) dupExamples.push(`${f}: ${k.slice(0, 120)}`);
  }
}
titleLens.sort((a, b) => a - b);
const q = (p: number) => titleLens[Math.min(titleLens.length - 1, Math.floor(p * titleLens.length))];
console.log("== Part A: plan-review / scope-check / design-review reports");
console.log(
  JSON.stringify(
    {
      reports: itemFiles.length,
      passItemsRuleToday: passToday,
      failItemsRuleToday: failToday,
      newReaderRefusedOnPassingReport: newRefusedOnPassing,
      newReaderRefusedOnFailingReport: newRefusedOnFailing,
      itemsRead: items,
      emptyTitles,
      boldLeadTitles: boldLeads,
      firstSentenceTitles: items - boldLeads,
      titleLengthChars: { min: titleLens[0], p50: q(0.5), p95: q(0.95), max: titleLens.at(-1) },
      itemCountDiffersFromCountedItems: countsMismatchNewVsToday,
      nondeterministicReads: nondeterministic,
      oldItemsWithAFieldSubLine: oldFieldLines,
      oldItemsWithInlineConfidenceEvidencePrior: inlineFieldTop,
      duplicateKeysWithinOneReport: dupWithin,
      reportsWithDuplicateKeys: reportsWithDup,
    },
    null,
    2,
  ),
);
console.log("refusal examples:", refusalExamples);
console.log("duplicate-key examples:", dupExamples);
console.log("old field sub-line examples:", fieldExamples);
console.log(
  JSON.stringify(
    {
      passingTodayWithH3HeadedFindings: passingWithH3Findings,
      passingTodayWithDuplicateKeys: passingWithDup,
      duplicateKeysInPassingReports: dupWithinPassing,
      shortTitleExamples: shortTitles,
      inlineFieldExamples: inlineExamples,
    },
    null,
    2,
  ),
);

// Part A1b: alternative title rules, duplicate keys within reports that pass today.
const RULES: Record<string, (top: string) => string> = {
  boldLeadElseFirstSentence: (top) => titleOf(top).title,
  boldLeadPlusNextSentence: (top) => {
    const content = top.replace(/^(?:[-*+]|\d+[.)])\s+/, "").trim();
    const bold = /^\*\*(.+?)\*\*\s*(.*)$/.exec(content);
    if (!bold) return titleOf(top).title;
    const next = /^(.+?[.!?])(?:\s|$)/.exec(bold[2]!)?.[1] ?? bold[2]!;
    return `${bold[1]!.trim()} ${next.trim()}`.trim();
  },
  wholeTopLine: (top) => top.replace(/^(?:[-*+]|\d+[.)])\s+/, "").trim(),
};
const ruleResults: Record<string, { dupKeys: number; reports: number; p95Len: number }> = {};
for (const [name, rule] of Object.entries(RULES)) {
  let dupKeys = 0;
  let reports = 0;
  const lens: number[] = [];
  for (const f of itemFiles) {
    const text = fs.readFileSync(f, "utf-8");
    const declaresFailures = headerValue(text, "Failures") !== undefined;
    const crit = countedItems(text, "## CRITICAL");
    const today =
      !declaresFailures ||
      (crit.odd === undefined && crit.items === Number(headerValue(text, "Failures")));
    if (!today) continue;
    const keys = new Map<string, number>();
    for (const section of ["## CRITICAL", "## OPTIONAL"])
      for (const l of sectionLines(text, section)) {
        if (/^\s/.test(l.text) || NONE_LINE.test(l.text) || !LIST_ITEM.test(l.text)) continue;
        const t = rule(l.text);
        lens.push(t.length);
        const k = findingKey("", section.slice(3), t);
        keys.set(k, (keys.get(k) ?? 0) + 1);
      }
    const d = [...keys.values()].filter((n) => n > 1).reduce((a, n) => a + n - 1, 0);
    if (d > 0) reports++;
    dupKeys += d;
  }
  lens.sort((a, b) => a - b);
  ruleResults[name] = {
    dupKeys,
    reports,
    p95Len: lens[Math.floor(0.95 * lens.length)]!,
  };
}
console.log("== Part A1b: title rules on reports that pass today (duplicate keys = collapsed items)");
console.log(JSON.stringify(ruleResults, null, 2));

// Part A2: the new field lines on a real item, as indented sub-lines and inline.
const sample = itemFiles.find((f) => /981-design-stop-between\/plan-review-1\.md$/.test(f))!;
const sampleText = fs.readFileSync(sample, "utf-8");
const firstCrit = sectionLines(sampleText, "## CRITICAL").find((l) => !/^\s/.test(l.text))!;
const lines = sampleText.split("\n");
const withSub = [...lines];
withSub.splice(
  firstCrit.line,
  0,
  "  **Confidence:** possible",
  "  **Evidence:** `.bkit/core/engine/commands/land.ts:40`",
  "  **Location:** `.bkit/core/engine/commands/land.ts:40`",
);
const subText = withSub.join("\n");
const subItems = readItems(subText, "sub-line variant");
const before = countedItems(sampleText, "## CRITICAL").items;
const after = countedItems(subText, "## CRITICAL");
const withInline = [...lines];
withInline[firstCrit.line - 1] = `${withInline[firstCrit.line - 1]} **Confidence:** possible · **Evidence:** \`land.ts:40\``;
const inlineItems = readItems(withInline.join("\n"), "inline variant");
const badConf = [...lines];
badConf.splice(firstCrit.line, 0, "  **Confidence:** high");
let badConfResult = "accepted";
try {
  readItems(badConf.join("\n"), "out-of-set variant");
} catch (e) {
  badConfResult = `refused: ${(e as Error).message}`;
}
console.log("== Part A2: new field lines on", sample);
console.log(
  JSON.stringify(
    {
      subLineFields: subItems[0]!.fields,
      subLineTitle: subItems[0]!.title,
      countedItemsBefore: before,
      countedItemsAfterSubLines: after.items,
      countedItemsOddAfterSubLines: after.odd ?? null,
      inlineFields: inlineItems[0]!.fields,
      inlineFlagged: inlineItems[0]!.inlineFieldInTopLine,
      outOfSetConfidence: badConfResult,
    },
    null,
    2,
  ),
);

// Part B: build challenge reports, real parseFindings vs the same with the new meta fields.
const META2 = /\*\*(Severity|Class|Fixable|Location|Round|Goal|Confidence|Prior):\*\*/g;
function metaFields2(text: string): Map<string, string> {
  const values = new Map<string, string>();
  const ls = text.split("\n");
  const title = ls.findIndex((line) => TASK_HEAD.test(line));
  for (const line of ls.slice(title + 1)) {
    const hits = [...line.matchAll(META2)];
    if (hits.length === 0) continue;
    hits.forEach((h, i) => {
      const value = line.slice(h.index + h[0].length, hits[i + 1]?.index);
      values.set(h[1]!, value.trim().replace(/[\s·]+$/, ""));
    });
    break;
  }
  return values;
}
/** Evidence on its own line: the first `**Evidence:**` line in the block. */
const evidenceOf = (text: string) => /^\s*\*\*Evidence:\*\*\s*(.+)$/m.exec(text)?.[1];
function blocksOf(text: string) {
  const log = reportSection(text, "## Findings Log");
  const wrapped = !/<!--\s*bkit:group\s/.test(log.body);
  const body = wrapped
    ? ["<!-- bkit:group 1 start -->", "### TASK GROUP 1: Findings", log.body, "<!-- bkit:group 1 end -->"].join("\n")
    : log.body;
  return parsePlanBlocks(body);
}
let bOk = 0,
  bRefused = 0,
  bNewRefused = 0,
  bFindings = 0,
  bConfidenceSeen = 0,
  bEvidenceSeen = 0,
  bPriorSeen = 0,
  bLocationChanged = 0;
let okFile: string | undefined;
const bRefusals = new Map<string, number>();
for (const f of buildFiles) {
  const text = fs.readFileSync(f, "utf-8");
  let today;
  try {
    today = parseFindings(text, f, cwd);
    bOk++;
  } catch (e) {
    bRefused++;
    const msg = String((e as Error).message).replace(/^.*?: /, "").replace(/TASK \d+/, "TASK N").replace(/line \d+/, "line N");
    bRefusals.set(msg.slice(0, 90), (bRefusals.get(msg.slice(0, 90)) ?? 0) + 1);
    continue;
  }
  bFindings += today.length;
  if (okFile === undefined && today.length > 0) okFile = f;
  const blocks = blocksOf(text).tasks;
  for (const b of blocks) {
    const v = metaFields2(b.text);
    const c = v.get("Confidence")?.split(/\s/)[0];
    if (c !== undefined) {
      bConfidenceSeen++;
      if (!CONFIDENCE.includes(c)) bNewRefused++;
    }
    if (v.has("Prior")) bPriorSeen++;
    if (evidenceOf(b.text) !== undefined) bEvidenceSeen++;
    // Location value with the extra names in META: unchanged when neither is on the line.
    const loc1 = /\*\*Location:\*\*\s*([^·\n]+)/.exec(b.text)?.[1]?.trim();
    const loc2 = v.get("Location");
    if (loc1 !== undefined && loc2 !== undefined && loc1.replace(/[\s·]+$/, "") !== loc2) bLocationChanged++;
  }
}
console.log("== Part B: build-challenge-N.md reports");
console.log(
  JSON.stringify(
    {
      reports: buildFiles.length,
      parseFindingsOkToday: bOk,
      parseFindingsRefusedToday: bRefused,
      findingsToday: bFindings,
      newRefusalsOnReportsThatParseToday: bNewRefused,
      oldBlocksWithConfidence: bConfidenceSeen,
      oldBlocksWithEvidenceLine: bEvidenceSeen,
      oldBlocksWithPrior: bPriorSeen,
      locationValueChangedByWiderMeta: bLocationChanged,
    },
    null,
    2,
  ),
);
console.log("today's refusal kinds:", Object.fromEntries(bRefusals));

// Part B2: a real parsing report with the new fields written into its first block.
if (okFile === undefined) throw new Error("no parseable build-challenge report found for Part B2");
const okText = fs.readFileSync(okFile, "utf-8");
const okLines = okText.split("\n");
const metaAt = okLines.findIndex((l) => /\*\*Severity:\*\*/.test(l) && /\*\*Location:\*\*/.test(l));
const v2 = [...okLines];
v2[metaAt] = `${v2[metaAt]} · **Confidence:** possible · **Prior:** C1-2`;
v2.splice(metaAt + 1, 0, "  **Evidence:** `src/a.ts:10` quoted line");
const v2Text = v2.join("\n");
const parsedBefore = parseFindings(okText, okFile, cwd);
let parsedAfter: unknown;
try {
  parsedAfter = parseFindings(v2Text, okFile, cwd);
} catch (e) {
  parsedAfter = `REFUSED: ${(e as Error).message}`;
}
const v2Blocks = blocksOf(v2Text);
const firstV2 = v2Blocks.tasks[0]!;
console.log("== Part B2: new fields in", okFile, "meta line", metaAt + 1);
console.log(
  JSON.stringify(
    {
      planBlockErrors: v2Blocks.errors,
      parseFindingsSameAsBefore: JSON.stringify(parsedAfter) === JSON.stringify(parsedBefore),
      firstFindingAfter: Array.isArray(parsedAfter) ? parsedAfter[0] : parsedAfter,
      widerMetaFields: Object.fromEntries(metaFields2(firstV2.text)),
      evidenceOwnLine: evidenceOf(firstV2.text) ?? null,
    },
    null,
    2,
  ),
);
