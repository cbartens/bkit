diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index d92f194f5..69d49498d 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1082,6 +1082,8 @@ Every ask-the-human rule, workflow pause, and prompt confirmation check belongs
 - Standalone `/bkit-*` runs, unrelated ad hoc chats, and stale `active` files never activate Group `2` or Group `3` exceptions.
 - **If** no active managed run covers the session → apply the base rules unchanged.
 - **Else** → look up the point in the table below and apply its group (`1` existing workflow rule, `2` manager answers by `Decision order`, `3` manager checks run-start `manage-permission`, `4` owner only).
+- Any unclassified point fails closed to Group `4`.
+- Group `4` overrides Group `2` and Group `3` whenever an action intersects both, such as a `Fix code not gates` opt-out that edits a sensitive file.
 
 <!-- prettier-ignore -->
 | Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |
@@ -1116,7 +1118,7 @@ Every ask-the-human rule, workflow pause, and prompt confirmation check belongs
 | `rule:smallest-change` | `.agents/rules.md` § Basic Principles | Anything a smallest-change cut leaves out goes to the owner | `4` | `owner` | Dropping requested behaviour or scope requires the owner's explicit decision. |
 | `rule:scope-discipline` | `.agents/rules.md` § Basic Principles | Propose out-of-scope work separately instead of expanding or cutting scope | `4` | `owner` | Scope expansions and scope cuts always belong to the owner. |
 | `rule:major-changes` | `.agents/rules.md` § Basic Principles | Architecture, technology, process, UI/UX, and repo-wide changes always need human confirmation | `4` | `owner` | Major product or architectural changes always require owner approval. |
-| `rule:sensitive-files` | `.agents/rules.md` § Code Changes | Changing CI workflows, release, deploy, infrastructure, access, secrets, or agent guard files requires owner approval | `4` | `owner` | Sensitive files govern security, automation, and guard boundaries and always require concrete owner approval. |
+| `rule:sensitive-files` | `.agents/rules.md` § Code Changes | Changing a file that governs how the project is checked, built, released, or deployed, or who may act on it (CI workflows, release, deploy, infrastructure, access, secrets, or agent guards), requires owner approval, and if unsure, treat the file as sensitive | `4` | `owner` | Sensitive files govern security, automation, and guard boundaries and always require concrete owner approval. |
 | `rule:plan-revisions` | `.agents/rules.md` § Workflows & Process | Ask the human to review any revision to tasks, approach, success criteria, test matrix, or scope | `4` | `owner` | Plan contract revisions require the owner to review the revised scope. |
 | `rule:tracker-context-cut` | `.agents/rules.md` § Workflows & Process | Add the context-cut marker only with human confirmation | `4` | `owner` | Dropping prior issue history requires explicit owner approval. |
 | `rule:pushes` | `.agents/rules.md` § Git, CI & Merges | A `main` push asks the owner | `4` | `owner` | Pushing directly to the production branch always belongs to the owner. |
diff --git a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
index 3fa3b0643..a5a716575 100644
--- a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
+++ b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
@@ -13,7 +13,7 @@ import * as path from "node:path";
 import { describe, expect, it } from "vitest";
 
 import { ASK_POINTS } from "../../shared/settings";
-import { catalogSection, parseRuleEntries, ruleBullets } from "../../tools/instructions-sources";
+import { parseRuleEntries, ruleBullets } from "../../tools/instructions-sources";
 
 const REPO_ROOT = path.resolve(__dirname, "../../../../..");
 const CORE_WORKFLOWS_DOC = ".bkit/core/.bkit/workflows.md";
@@ -39,12 +39,24 @@ const EXPECTED_HEADERS = [
 
 const VALID_GROUPS = new Set(["1", "2", "3", "4"]);
 
+/** Canonical Group 4 completeness invariants enforced on shipped authority tables. */
+const EXPECTED_GROUP4_COUNT = 23;
+const REQUIRED_GROUP4_POINTS = [
+  "workflow:build.sensitive-file",
+  "workflow:build.check-harm",
+  "workflow:build.unsettled",
+  "prompt:plan-confirmation-boxes",
+  "prompt:owner-decision-immutability",
+  "prompt:sensitive-file-blocked",
+  "prompt:sensitive-file-fix-now",
+] as const;
+
 /** Consumer-clean prose guards for the shipped canonical table. */
-const ISSUE_REF_RE = /(^|[^A-Za-z0-9`{])#[0-9]{2,}/;
+const ISSUE_REF_RE = /(^|[^A-Za-z0-9{])#[0-9]{2,}/;
 const LEGACY_LEDGER_RE = /\b(?:KN|DE|EC|SP)-[0-9]+\b/;
-const INTERNAL_LEDGER_KEY_RE = /\b1153-[a-z0-9-]+\b/;
+const INTERNAL_LEDGER_KEY_RE = /\b[0-9]{2,}-[a-z][a-z0-9-]*\b/;
 const REPO_ONLY_REF_RE = /\bbkit migrations\b|\bbkit:text:ceiling\b/;
-const BARE_RECOMMENDED_NONE_RE = /\bRecommended:\s*none\s*$/;
+const BARE_RECOMMENDED_NONE_RE = /\bRecommended:\s*none(?!\s+—\s)/;
 
 /** Synthetic consumer fail-closed key exempt from `.bkit/instructions.md` `## Rules` lookup. */
 const SYNTHETIC_RULE_KEY = "rule:project-rules-confirm";
@@ -113,21 +125,44 @@ const readRepo = (rel: string): string => fs.readFileSync(path.join(REPO_ROOT, r
 
 const stripBackticks = (cell: string): string => cell.trim().replace(/^`+|`+$/g, "");
 
+function hasClosingUnescapedPipe(line: string): boolean {
+  const trimmed = line.trim();
+  if (trimmed.length < 2 || !trimmed.startsWith("|") || !trimmed.endsWith("|")) return false;
+  let backslashes = 0;
+  for (let i = trimmed.length - 2; i >= 0 && trimmed[i] === "\\"; i--) {
+    backslashes++;
+  }
+  return backslashes % 2 === 0;
+}
+
 /**
  * Split one markdown table line into cells on unescaped `|` characters,
- * unescaping `\|` to `|` and preserving literal `—`.
+ * unescaping `\|` to `|` and `\\` to `\`, while preserving literal `—`.
  */
 function splitEscapedPipeRow(line: string): string[] {
   const trimmed = line.trim();
-  const inner = trimmed.replace(/^\|/, "").replace(/(?<!\\)\|$/, "");
+  let inner = trimmed.startsWith("|") ? trimmed.slice(1) : trimmed;
+  if (hasClosingUnescapedPipe(trimmed)) {
+    inner = inner.slice(0, -1);
+  }
   const cells: string[] = [];
   let current = "";
   for (let i = 0; i < inner.length; i++) {
     const ch = inner[i]!;
-    if (ch === "\\" && inner[i + 1] === "|") {
-      current += "|";
-      i++;
-    } else if (ch === "|") {
+    if (ch === "\\" && i + 1 < inner.length) {
+      const next = inner[i + 1]!;
+      if (next === "|") {
+        current += "|";
+        i++;
+        continue;
+      }
+      if (next === "\\") {
+        current += "\\";
+        i++;
+        continue;
+      }
+    }
+    if (ch === "|") {
       cells.push(current.trim());
       current = "";
     } else {
@@ -152,50 +187,197 @@ function parseAuthorityTable(
   diagnostics: AuthorityDiagnostic[];
 } {
   const diagnostics: AuthorityDiagnostic[] = [];
-  const section = catalogSection(md, AUTHORITY_HEADING);
-  if (section === undefined) {
+  const allLines = md.split("\n");
+
+  let headingIndex = -1;
+  let headingLevel = 0;
+  let fenceChar: string | null = null;
+  let fenceLen = 0;
+
+  for (let i = 0; i < allLines.length; i++) {
+    const raw = allLines[i]!;
+    if (fenceChar !== null) {
+      if (new RegExp(`^\\s*${fenceChar}{${fenceLen},}\\s*$`).test(raw)) {
+        fenceChar = null;
+        fenceLen = 0;
+      }
+      continue;
+    }
+    const fenceMatch = /^\s*(`{3,}|~{3,})/.exec(raw);
+    if (fenceMatch) {
+      fenceChar = fenceMatch[1]![0]!;
+      fenceLen = fenceMatch[1]!.length;
+      continue;
+    }
+    const headingMatch = /^(#{1,6}) (.+)$/.exec(raw);
+    if (headingMatch && headingMatch[2]!.trim() === AUTHORITY_HEADING) {
+      headingIndex = i;
+      headingLevel = headingMatch[1]!.length;
+      break;
+    }
+  }
+
+  if (headingIndex < 0) {
     diagnostics.push({
       file,
       point: "<section>",
       invariant: `missing heading "#### ${AUTHORITY_HEADING}"`,
       recovery: `Add "#### ${AUTHORITY_HEADING}" with the canonical six-column table to ${file}.`,
     });
-    return { section, header: [], rows: [], diagnostics };
+    return { section: undefined, header: [], rows: [], diagnostics };
   }
 
-  const allLines = md.split("\n");
-  const headingIndex = allLines.findIndex(
-    (l) => /^#{1,6} /.test(l) && l.replace(/^#+ /, "") === AUTHORITY_HEADING,
-  );
-  let bodyStartIdx = headingIndex >= 0 ? headingIndex + 1 : 0;
-  while (bodyStartIdx < allLines.length && allLines[bodyStartIdx]!.trim() === "") {
-    bodyStartIdx++;
+  let sectionEnd = allLines.length;
+  fenceChar = null;
+  fenceLen = 0;
+  for (let i = headingIndex + 1; i < allLines.length; i++) {
+    const raw = allLines[i]!;
+    if (fenceChar !== null) {
+      if (new RegExp(`^\\s*${fenceChar}{${fenceLen},}\\s*$`).test(raw)) {
+        fenceChar = null;
+        fenceLen = 0;
+      }
+      continue;
+    }
+    const fenceMatch = /^\s*(`{3,}|~{3,})/.exec(raw);
+    if (fenceMatch) {
+      fenceChar = fenceMatch[1]![0]!;
+      fenceLen = fenceMatch[1]!.length;
+      continue;
+    }
+    const headingMatch = /^(#{1,6}) /.exec(raw);
+    if (headingMatch && headingMatch[1]!.length <= headingLevel) {
+      sectionEnd = i;
+      break;
+    }
   }
-  const sectionLines = section.split("\n");
-  const firstBodyLine = bodyStartIdx + 1;
-
-  const tableLines: { line: number; cells: string[] }[] = [];
-  for (let i = 0; i < sectionLines.length; i++) {
-    const raw = sectionLines[i]!;
-    if (!raw.trim().startsWith("|")) continue;
-    const cells = splitEscapedPipeRow(raw);
-    if (cells.every((c) => /^:?-{3,}:?$/.test(c))) continue;
-    tableLines.push({ line: firstBodyLine + i, cells });
+
+  const section = allLines
+    .slice(headingIndex + 1, sectionEnd)
+    .join("\n")
+    .trim();
+
+  let header: string[] = [];
+  const tableRows: { line: number; cells: string[] }[] = [];
+  let state: "before-table" | "expect-separator" | "in-table" | "after-table" = "before-table";
+  fenceChar = null;
+  fenceLen = 0;
+
+  for (let i = headingIndex + 1; i < sectionEnd; i++) {
+    const raw = allLines[i]!;
+    const lineNum = i + 1;
+    if (fenceChar !== null) {
+      if (new RegExp(`^\\s*${fenceChar}{${fenceLen},}\\s*$`).test(raw)) {
+        fenceChar = null;
+        fenceLen = 0;
+      }
+      continue;
+    }
+    const fenceMatch = /^\s*(`{3,}|~{3,})/.exec(raw);
+    if (fenceMatch) {
+      fenceChar = fenceMatch[1]![0]!;
+      fenceLen = fenceMatch[1]!.length;
+      if (state === "expect-separator") {
+        diagnostics.push({
+          file,
+          point: "<table-separator>",
+          line: lineNum,
+          invariant: `missing markdown separator row after header under "#### ${AUTHORITY_HEADING}"`,
+          recovery: `Add a valid "| --- | ... |" separator row immediately after the table header in ${file}.`,
+        });
+        state = "after-table";
+      } else if (state === "in-table") {
+        state = "after-table";
+      }
+      continue;
+    }
+
+    const isPipeLine = raw.trim().startsWith("|");
+    if (state === "before-table") {
+      if (!isPipeLine) continue;
+      if (!hasClosingUnescapedPipe(raw)) {
+        diagnostics.push({
+          file,
+          point: "<header>",
+          line: lineNum,
+          invariant: `table header missing closing unescaped "|"`,
+          detail: raw.trim().slice(0, 160),
+          recovery: `Add a closing unescaped "|" to the table header on line ${lineNum} of ${file}.`,
+        });
+      }
+      header = splitEscapedPipeRow(raw);
+      state = "expect-separator";
+    } else if (state === "expect-separator") {
+      const cells = isPipeLine ? splitEscapedPipeRow(raw) : [];
+      const validSep =
+        isPipeLine &&
+        hasClosingUnescapedPipe(raw) &&
+        cells.length > 0 &&
+        cells.every((c) => /^:?-{3,}:?$/.test(c));
+      if (!validSep) {
+        diagnostics.push({
+          file,
+          point: "<table-separator>",
+          line: lineNum,
+          invariant: `missing or malformed markdown separator row after header under "#### ${AUTHORITY_HEADING}"`,
+          detail: raw.trim().slice(0, 160),
+          recovery: `Add a valid "| --- | ... |" separator row immediately after the table header in ${file}.`,
+        });
+        return { section, header, rows: [], diagnostics };
+      }
+      state = "in-table";
+    } else if (state === "in-table") {
+      if (!isPipeLine) {
+        state = "after-table";
+        continue;
+      }
+      const cells = splitEscapedPipeRow(raw);
+      if (!hasClosingUnescapedPipe(raw)) {
+        diagnostics.push({
+          file,
+          point: stripBackticks(cells[0] ?? "") || "<row>",
+          line: lineNum,
+          invariant: `table row missing closing unescaped "|"`,
+          detail: raw.trim().slice(0, 160),
+          recovery: `Add a closing unescaped "|" to the table row on line ${lineNum} of ${file}.`,
+        });
+      }
+      tableRows.push({ line: lineNum, cells });
+    } else if (state === "after-table" && isPipeLine) {
+      diagnostics.push({
+        file,
+        point: "<second-table>",
+        line: lineNum,
+        invariant: `unexpected second markdown table under "#### ${AUTHORITY_HEADING}"`,
+        recovery: `Keep only the single canonical ask-point authority table under "#### ${AUTHORITY_HEADING}" in ${file}.`,
+      });
+      break;
+    }
+  }
+
+  if (state === "expect-separator") {
+    diagnostics.push({
+      file,
+      point: "<table-separator>",
+      line: headingIndex + 1,
+      invariant: `missing markdown separator row after header under "#### ${AUTHORITY_HEADING}"`,
+      recovery: `Add a valid "| --- | ... |" separator row immediately after the table header in ${file}.`,
+    });
+    return { section, header, rows: [], diagnostics };
   }
 
-  if (tableLines.length < 2) {
+  if (tableRows.length === 0 && diagnostics.length === 0) {
     diagnostics.push({
       file,
       point: "<table-missing>",
       invariant: `no markdown table rows found under "#### ${AUTHORITY_HEADING}"`,
-      line: headingIndex >= 0 ? headingIndex + 1 : undefined,
+      line: headingIndex + 1,
       recovery: `Add the six-column canonical ask-point authority table under "#### ${AUTHORITY_HEADING}" in ${file}.`,
     });
-    return { section, header: tableLines[0]?.cells ?? [], rows: [], diagnostics };
+    return { section, header, rows: [], diagnostics };
   }
 
-  const header = tableLines[0]!.cells;
-  const rows: AuthorityRow[] = tableLines.slice(1).map(({ line, cells }) => ({
+  const rows: AuthorityRow[] = tableRows.map(({ line, cells }) => ({
     line,
     point: stripBackticks(cells[0] ?? ""),
     location: cells[1] ?? "",
@@ -209,11 +391,91 @@ function parseAuthorityTable(
   return { section, header, rows, diagnostics };
 }
 
+/** Check a prose line or table cell for leaked internal references or bare recommendations. */
+function checkConsumerCleanProse(
+  text: string,
+  ctx: {
+    file: string;
+    point: string;
+    line?: number;
+    label: string;
+    diagnostics: AuthorityDiagnostic[];
+  },
+): void {
+  if (ISSUE_REF_RE.test(text)) {
+    ctx.diagnostics.push({
+      file: ctx.file,
+      point: ctx.point,
+      line: ctx.line,
+      invariant: `leaked tracker issue reference in ${ctx.label}`,
+      detail: text,
+      recovery: `Remove #NNNN references from shipped ${ctx.point} in ${ctx.file}.`,
+    });
+  }
+  if (LEGACY_LEDGER_RE.test(text) || INTERNAL_LEDGER_KEY_RE.test(text)) {
+    ctx.diagnostics.push({
+      file: ctx.file,
+      point: ctx.point,
+      line: ctx.line,
+      invariant: `leaked internal ledger key in ${ctx.label}`,
+      detail: text,
+      recovery: `Remove internal ledger keys from shipped ${ctx.point} in ${ctx.file}.`,
+    });
+  }
+  if (REPO_ONLY_REF_RE.test(text)) {
+    ctx.diagnostics.push({
+      file: ctx.file,
+      point: ctx.point,
+      line: ctx.line,
+      invariant: `leaked bkit-repo-only rule or script in ${ctx.label}`,
+      detail: text,
+      recovery: `Move repo-only classifications out of shipped ${ctx.file} into docs/decisions.jsonl.`,
+    });
+  }
+  if (BARE_RECOMMENDED_NONE_RE.test(text)) {
+    ctx.diagnostics.push({
+      file: ctx.file,
+      point: ctx.point,
+      line: ctx.line,
+      invariant: `bare "Recommended: none" in ${ctx.label}`,
+      detail: text,
+      recovery: `Rephrase ${ctx.label} for ${ctx.point} without a bare "Recommended: none".`,
+    });
+  }
+}
+
 /** Validate table structure, unique keys, valid groups, and consumer-clean prose. */
 function validateAuthorityTable(md: string, file: string): AuthorityDiagnostic[] {
-  const { header, rows, diagnostics } = parseAuthorityTable(md, file);
+  const { section, header, rows, diagnostics } = parseAuthorityTable(md, file);
   if (diagnostics.length > 0) return diagnostics;
 
+  if (section !== undefined) {
+    let fenceChar: string | null = null;
+    let fenceLen = 0;
+    for (const raw of section.split("\n")) {
+      const fenceMatch = /^\s*(`{3,}|~{3,})/.exec(raw);
+      if (fenceChar !== null) {
+        if (new RegExp(`^\\s*${fenceChar}{${fenceLen},}\\s*$`).test(raw)) {
+          fenceChar = null;
+          fenceLen = 0;
+        }
+        continue;
+      }
+      if (fenceMatch) {
+        fenceChar = fenceMatch[1]![0]!;
+        fenceLen = fenceMatch[1]!.length;
+        continue;
+      }
+      if (raw.trim().startsWith("|")) break;
+      checkConsumerCleanProse(raw, {
+        file,
+        point: "<prose-header>",
+        label: "prose header",
+        diagnostics,
+      });
+    }
+  }
+
   if (
     header.length !== EXPECTED_HEADERS.length ||
     EXPECTED_HEADERS.some((h, i) => header[i] !== h)
@@ -307,47 +569,37 @@ function validateAuthorityTable(md: string, file: string): AuthorityDiagnostic[]
 
     for (const [colIdx, cell] of row.cells.entries()) {
       const colName = EXPECTED_HEADERS[colIdx] ?? `col#${colIdx + 1}`;
-      if (ISSUE_REF_RE.test(cell)) {
-        diagnostics.push({
-          file,
-          point: row.point,
-          line: row.line,
-          invariant: `leaked tracker issue reference in ${colName}`,
-          detail: cell,
-          recovery: `Remove #NNNN references from shipped table row ${row.point} in ${file}.`,
-        });
-      }
-      if (LEGACY_LEDGER_RE.test(cell) || INTERNAL_LEDGER_KEY_RE.test(cell)) {
-        diagnostics.push({
-          file,
-          point: row.point,
-          line: row.line,
-          invariant: `leaked internal ledger key in ${colName}`,
-          detail: cell,
-          recovery: `Remove internal ledger keys from shipped table row ${row.point} in ${file}.`,
-        });
-      }
-      if (REPO_ONLY_REF_RE.test(cell)) {
-        diagnostics.push({
-          file,
-          point: row.point,
-          line: row.line,
-          invariant: `leaked bkit-repo-only rule or script in ${colName}`,
-          detail: cell,
-          recovery: `Move repo-only classifications out of shipped ${file} into docs/decisions.jsonl.`,
-        });
-      }
-      if (BARE_RECOMMENDED_NONE_RE.test(cell)) {
+      checkConsumerCleanProse(cell, {
+        file,
+        point: row.point,
+        line: row.line,
+        label: colName,
+        diagnostics,
+      });
+    }
+  }
+
+  if (file === CORE_WORKFLOWS_DOC || file === RENDERED_WORKFLOWS_DOC) {
+    const byPoint = new Map(rows.map((r) => [r.point, r]));
+    for (const point of REQUIRED_GROUP4_POINTS) {
+      if (byPoint.get(point)?.group !== "4") {
         diagnostics.push({
           file,
-          point: row.point,
-          line: row.line,
-          invariant: `bare "Recommended: none" tail in ${colName}`,
-          detail: cell,
-          recovery: `Rephrase ${colName} for ${row.point} without a bare "Recommended: none" tail.`,
+          point,
+          invariant: `missing or misclassified required Group 4 row "${point}"`,
+          recovery: `Restore "${point}" as a Group 4 ("owner") row under "#### ${AUTHORITY_HEADING}" in ${file}.`,
         });
       }
     }
+    const group4Count = rows.filter((r) => r.group === "4").length;
+    if (group4Count !== EXPECTED_GROUP4_COUNT) {
+      diagnostics.push({
+        file,
+        point: "<group-4-count>",
+        invariant: `expected exactly ${EXPECTED_GROUP4_COUNT} Group 4 rows, got ${group4Count}`,
+        recovery: `Restore the exact ${EXPECTED_GROUP4_COUNT} Group 4 rows under "#### ${AUTHORITY_HEADING}" in ${file}.`,
+      });
+    }
   }
 
   return diagnostics;
@@ -386,12 +638,7 @@ function rulesById(rulesMd: string): Map<string, string> {
 }
 
 function hasBuildSensitiveFileRow(rows: readonly AuthorityRow[]): boolean {
-  return rows.some(
-    (r) =>
-      r.group === "4" &&
-      /bkit-build\.md/i.test(r.location) &&
-      /sensitive[- ]files?/i.test(`${r.point} ${r.trigger}`),
-  );
+  return rows.some((r) => r.point === "workflow:build.sensitive-file" && r.group === "4");
 }
 
 function hasSensitiveFilePromptRow(rows: readonly AuthorityRow[]): boolean {
@@ -721,7 +968,7 @@ describe("managed-run ask-point authority", () => {
     expect(byGroup["1"]).toHaveLength(8);
     expect(byGroup["2"]).toHaveLength(17);
     expect(byGroup["3"]).toHaveLength(1);
-    expect(byGroup["4"].length).toBeGreaterThanOrEqual(20);
+    expect(byGroup["4"]).toHaveLength(EXPECTED_GROUP4_COUNT);
 
     const byPoint = new Map(rows.map((r) => [r.point, r]));
     expect(byPoint.has("rule:ci-edits")).toBe(false);
@@ -785,18 +1032,16 @@ describe("managed-run ask-point authority", () => {
     expect(byPoint.get("workflow:debug.sensitive-file")?.group).toBe("4");
 
     // Verify landed build sensitive-file, CHECK_HARM, UNSETTLED, and sensitive-file prompt clauses are classified Group 4.
-    const group4Rows = rows.filter((r) => r.group === "4");
-    const hasGroup4Row = (predicate: (r: AuthorityRow) => boolean) => group4Rows.some(predicate);
     expect(
       hasBuildSensitiveFileRow(rows),
       "bkit-build.md Sensitive files Decision Pause items must have a Group 4 row",
     ).toBe(true);
     expect(
-      hasGroup4Row((r) => /CHECK_HARM/i.test(`${r.point} ${r.location} ${r.trigger}`)),
+      byPoint.get("workflow:build.check-harm")?.group === "4",
       "bkit-build.md CHECK_HARM hard-blocker pause must have a Group 4 row",
     ).toBe(true);
     expect(
-      hasGroup4Row((r) => /UNSETTLED/i.test(`${r.point} ${r.location} ${r.trigger}`)),
+      byPoint.get("workflow:build.unsettled")?.group === "4",
       "bkit-build.md UNSETTLED hard-blocker pause must have a Group 4 row",
     ).toBe(true);
     expect(
@@ -1371,4 +1616,205 @@ describe("managed-run ask-point authority", () => {
     expect(reorderedPlanDecisionDiags.length).toBeGreaterThanOrEqual(1);
     expect(JSON.stringify(reorderedPlanDecisionDiags)).toContain("decision");
   });
+
+  it("authority table completeness check rejects deletion of Group 4 prompt rows including prompt:sensitive-file-fix-now", () => {
+    const coreMd = readRepo(CORE_WORKFLOWS_DOC);
+    const { rows } = parseAuthorityTable(coreMd, CORE_WORKFLOWS_DOC);
+    expect(rows.filter((r) => r.group === "4")).toHaveLength(23);
+
+    const byPoint = new Map(rows.map((r) => [r.point, r]));
+    const requiredGroup4Points = [
+      "workflow:build.sensitive-file",
+      "workflow:build.check-harm",
+      "workflow:build.unsettled",
+      "prompt:plan-confirmation-boxes",
+      "prompt:owner-decision-immutability",
+      "prompt:sensitive-file-blocked",
+      "prompt:sensitive-file-fix-now",
+    ] as const;
+
+    for (const point of requiredGroup4Points) {
+      expect(byPoint.get(point)?.group, `expected ${point} in Group 4`).toBe("4");
+    }
+
+    const removedPromptPoints = [
+      "prompt:sensitive-file-fix-now",
+      "prompt:plan-confirmation-boxes",
+      "prompt:owner-decision-immutability",
+    ] as const;
+
+    for (const point of removedPromptPoints) {
+      const mutatedMd = coreMd
+        .split("\n")
+        .filter((line) => !line.startsWith(`| \`${point}\` |`))
+        .join("\n");
+      const diags = validateAuthorityTable(mutatedMd, CORE_WORKFLOWS_DOC);
+      expect(
+        diags.length,
+        `deleting ${point} must produce structured completeness diagnostics`,
+      ).toBeGreaterThanOrEqual(1);
+      expect(diags).toEqual(
+        expect.arrayContaining([
+          expect.objectContaining({
+            file: CORE_WORKFLOWS_DOC,
+            point,
+            invariant: expect.any(String),
+            recovery: expect.any(String),
+          }),
+        ]),
+      );
+    }
+
+    const withoutAllThreeMd = coreMd
+      .split("\n")
+      .filter((line) => !removedPromptPoints.some((point) => line.startsWith(`| \`${point}\` |`)))
+      .join("\n");
+    const combinedDiags = validateAuthorityTable(withoutAllThreeMd, CORE_WORKFLOWS_DOC);
+    expect(combinedDiags.map((d) => d.point)).toEqual(
+      expect.arrayContaining([...removedPromptPoints]),
+    );
+  });
+
+  it("validateAuthorityTable rejects prose-header leaks, backticked issue refs, non-1153 ledger keys, and mid-cell bare Recommended: none", () => {
+    const proseLeakMd = [
+      `#### ${AUTHORITY_HEADING}`,
+      "",
+      "Tracked under #1164 and checked against `bkit:text:ceiling`.",
+      "",
+      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
+      "| --- | --- | --- | --- | --- | --- |",
+      "| `rule:good` | `.agents/rules.md` | Clean trigger | `1` | — | Clean prose. |",
+    ].join("\n");
+
+    const proseDiags = validateAuthorityTable(proseLeakMd, "synthetic-prose-leak.md");
+    expect(proseDiags.length).toBeGreaterThanOrEqual(2);
+    expect(proseDiags.map((d) => d.invariant)).toEqual(
+      expect.arrayContaining([
+        expect.stringContaining("leaked tracker issue reference"),
+        expect.stringContaining("leaked bkit-repo-only rule or script"),
+      ]),
+    );
+
+    const cellLeakMd = [
+      `#### ${AUTHORITY_HEADING}`,
+      "",
+      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
+      "| --- | --- | --- | --- | --- | --- |",
+      "| `rule:leaky` | `.agents/rules.md` | Refers to `#1164` and 1180-word-neutral-instruction-budget | `4` | `owner` | Recommended: none. |",
+    ].join("\n");
+
+    const cellDiags = validateAuthorityTable(cellLeakMd, "synthetic-cell-leak.md");
+    expect(cellDiags.length).toBeGreaterThanOrEqual(3);
+    expect(cellDiags.map((d) => d.invariant)).toEqual(
+      expect.arrayContaining([
+        expect.stringContaining("leaked tracker issue reference"),
+        expect.stringContaining("leaked internal ledger key"),
+        expect.stringContaining('bare "Recommended: none"'),
+      ]),
+    );
+
+    const qualifiedRecommendedNoneMd = [
+      `#### ${AUTHORITY_HEADING}`,
+      "",
+      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
+      "| --- | --- | --- | --- | --- | --- |",
+      "| `rule:qualified` | `.agents/rules.md` | Clean trigger | `4` | `owner` | Recommended: none — owner decides. |",
+    ].join("\n");
+
+    expect(validateAuthorityTable(qualifiedRecommendedNoneMd, "synthetic-qualified.md")).toEqual(
+      [],
+    );
+  });
+
+  it("parseAuthorityTable and splitEscapedPipeRow handle fenced blocks, missing separators, missing closing pipes, and escaped backslashes", () => {
+    const fencedHeadingMd = [
+      "```markdown",
+      `#### ${AUTHORITY_HEADING}`,
+      "```",
+      "",
+      `#### ${AUTHORITY_HEADING}`,
+      "",
+      "```markdown",
+      "| `fake:fenced` | `.agents/rules.md` | Fenced example | `1` | — | Not a real row. |",
+      "```",
+      "",
+      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
+      "| --- | --- | --- | --- | --- | --- |",
+      "| `rule:real` | `.agents/rules.md` | Real trigger | `1` | — | Real row. |",
+    ].join("\n");
+
+    const parsedFenced = parseAuthorityTable(fencedHeadingMd, "synthetic-fenced.md");
+    expect(parsedFenced.diagnostics).toEqual([]);
+    expect(parsedFenced.rows).toHaveLength(1);
+    expect(parsedFenced.rows[0]?.point).toBe("rule:real");
+    expect(parsedFenced.rows[0]?.line).toBe(13);
+
+    const missingSeparatorMd = [
+      `#### ${AUTHORITY_HEADING}`,
+      "",
+      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
+      "| `rule:no-sep` | `.agents/rules.md` | Missing separator | `1` | — | Should fail. |",
+    ].join("\n");
+
+    const parsedNoSep = parseAuthorityTable(missingSeparatorMd, "synthetic-no-sep.md");
+    expect(parsedNoSep.diagnostics.length).toBeGreaterThanOrEqual(1);
+
+    const missingClosingPipeMd = [
+      `#### ${AUTHORITY_HEADING}`,
+      "",
+      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
+      "| --- | --- | --- | --- | --- | --- |",
+      "| `rule:open-pipe` | `.agents/rules.md` | Missing closing pipe | `1` | — | Unterminated row",
+    ].join("\n");
+
+    const parsedOpenPipe = parseAuthorityTable(missingClosingPipeMd, "synthetic-open-pipe.md");
+    expect(parsedOpenPipe.diagnostics.length).toBeGreaterThanOrEqual(1);
+
+    const cells = splitEscapedPipeRow("| a \\\\| b | c |");
+    expect(cells).toHaveLength(3);
+    expect(cells[1]).toBe("b");
+    expect(cells[2]).toBe("c");
+  });
+
+  it("authority section enforces fail-closed unclassified default, Group 4 precedence over Group 2 and Group 3, and full Sensitive files scope", () => {
+    for (const docPath of [CORE_WORKFLOWS_DOC, RENDERED_WORKFLOWS_DOC]) {
+      const parsed = parseAuthorityTable(readRepo(docPath), docPath);
+      expect(parsed.diagnostics, JSON.stringify(parsed.diagnostics, null, 2)).toEqual([]);
+      expect(parsed.section).toBeDefined();
+
+      const proseHeader = parsed.section!.split("\n| Point |")[0]!;
+      expect(
+        proseHeader,
+        `${docPath} must state that unclassified points fail closed to Group 4`,
+      ).toMatch(/unclassified/i);
+      expect(proseHeader, `${docPath} must state fail-closed resolution to Group 4`).toMatch(
+        /fail[s]?\s+closed/i,
+      );
+      expect(
+        proseHeader,
+        `${docPath} must state Group 4 precedence over Group 2 and Group 3`,
+      ).toMatch(
+        /Group\s*`?4`?[^\n]*(?:overrides?|precedence)[^\n]*Group\s*`?2`?[^\n]*Group\s*`?3`?/i,
+      );
+      expect(
+        proseHeader,
+        `${docPath} must name Fix code not gates intersecting a sensitive file under Group 4 precedence`,
+      ).toMatch(/Fix code not gates/i);
+
+      const sensitiveRow = parsed.rows.find((r) => r.point === "rule:sensitive-files");
+      expect(sensitiveRow?.group, `${docPath} rule:sensitive-files must be Group 4`).toBe("4");
+      expect(
+        sensitiveRow?.trigger,
+        `${docPath} rule:sensitive-files trigger must cover checked files`,
+      ).toMatch(/\bchecked\b/i);
+      expect(
+        sensitiveRow?.trigger,
+        `${docPath} rule:sensitive-files trigger must cover built files`,
+      ).toMatch(/\bbuilt\b/i);
+      expect(
+        sensitiveRow?.trigger,
+        `${docPath} rule:sensitive-files trigger must include the fail-closed default when unsure`,
+      ).toMatch(/\bunsure\b/i);
+    }
+  });
 });
diff --git a/.bkit/version b/.bkit/version
index fee0fee02..36c3aa932 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "aea9167ad26c0d8066060e2e6d7de6c2b6c6911d773a22c92d282210726400fb",
     ".bkit/prompts.md": "12f05b6653bba37c0f8fe9d68b5c6fd95bd025dfba8f4a00c98c85d141913e75",
     ".bkit/trackers.md": "fc5e4dfd2328c855ee14f9608c7f09110accd4308fbf4ed8139ccab8f5922ee4",
-    ".bkit/workflows.md": "911a668e80b3502d4fe6960cb9423b45f0306203bd79d36bf4c508cc169ed5a2",
+    ".bkit/workflows.md": "628589263e271e507f18ba50c97aad9e7240decfda745d53cc2eacbf0ee4a948",
     ".bkit/README.md": "c8c8be03352cc02bda3c79ba521791bc99489decc01d2eb6761f1407188cb626",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "5978964cd303076f8ae49e8be4cb0f19084159cf70a5b555925d247cd9d0372f",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 5f3723f07..e5335906e 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1082,6 +1082,8 @@ Every ask-the-human rule, workflow pause, and prompt confirmation check belongs
 - Standalone `/bkit-*` runs, unrelated ad hoc chats, and stale `active` files never activate Group `2` or Group `3` exceptions.
 - **If** no active managed run covers the session → apply the base rules unchanged.
 - **Else** → look up the point in the table below and apply its group (`1` existing workflow rule, `2` manager answers by `Decision order`, `3` manager checks run-start `manage-permission`, `4` owner only).
+- Any unclassified point fails closed to Group `4`.
+- Group `4` overrides Group `2` and Group `3` whenever an action intersects both, such as a `Fix code not gates` opt-out that edits a sensitive file.
 
 <!-- prettier-ignore -->
 | Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |
@@ -1116,7 +1118,7 @@ Every ask-the-human rule, workflow pause, and prompt confirmation check belongs
 | `rule:smallest-change` | `.agents/rules.md` § Basic Principles | Anything a smallest-change cut leaves out goes to the owner | `4` | `owner` | Dropping requested behaviour or scope requires the owner's explicit decision. |
 | `rule:scope-discipline` | `.agents/rules.md` § Basic Principles | Propose out-of-scope work separately instead of expanding or cutting scope | `4` | `owner` | Scope expansions and scope cuts always belong to the owner. |
 | `rule:major-changes` | `.agents/rules.md` § Basic Principles | Architecture, technology, process, UI/UX, and repo-wide changes always need human confirmation | `4` | `owner` | Major product or architectural changes always require owner approval. |
-| `rule:sensitive-files` | `.agents/rules.md` § Code Changes | Changing CI workflows, release, deploy, infrastructure, access, secrets, or agent guard files requires owner approval | `4` | `owner` | Sensitive files govern security, automation, and guard boundaries and always require concrete owner approval. |
+| `rule:sensitive-files` | `.agents/rules.md` § Code Changes | Changing a file that governs how the project is checked, built, released, or deployed, or who may act on it (CI workflows, release, deploy, infrastructure, access, secrets, or agent guards), requires owner approval, and if unsure, treat the file as sensitive | `4` | `owner` | Sensitive files govern security, automation, and guard boundaries and always require concrete owner approval. |
 | `rule:plan-revisions` | `.agents/rules.md` § Workflows & Process | Ask the human to review any revision to tasks, approach, success criteria, test matrix, or scope | `4` | `owner` | Plan contract revisions require the owner to review the revised scope. |
 | `rule:tracker-context-cut` | `.agents/rules.md` § Workflows & Process | Add the context-cut marker only with human confirmation | `4` | `owner` | Dropping prior issue history requires explicit owner approval. |
 | `rule:pushes` | `.agents/rules.md` § Git, CI & Merges | A `main` push asks the owner | `4` | `owner` | Pushing directly to the production branch always belongs to the owner. |
