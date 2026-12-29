diff --git a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
index 6e0812bf0..6e6702a45 100644
--- a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
+++ b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
@@ -68,7 +68,8 @@ const REQUIRED_GROUP4_POINTS = [
 ] as const;
 
 /** Consumer-clean prose guards for the shipped canonical table. */
-const ISSUE_REF_RE = /(^|[^A-Za-z0-9{])#[0-9]{2,}/;
+const ISSUE_REF_RE =
+  /(?:^|[^A-Za-z0-9{])#[0-9]{2,}|\b[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+#[0-9]+\b|\/issues\/[0-9]+\b/;
 const LEGACY_LEDGER_RE = /\b(?:KN|DE|EC|SP)-[0-9]+\b/;
 const INTERNAL_LEDGER_KEY_RE = /\b[0-9]{2,}-[a-z][a-z0-9-]*\b/;
 const REPO_ONLY_REF_RE = /\bbkit migrations\b|\bbkit:text:ceiling\b/;
@@ -189,6 +190,20 @@ function splitEscapedPipeRow(line: string): string[] {
   return cells;
 }
 
+function matchOpeningFence(raw: string): { char: string; len: number } | null {
+  const match = /^\s*(`{3,}|~{3,})(.*)$/.exec(raw);
+  if (!match) return null;
+  const marker = match[1]!;
+  const info = match[2]!;
+  const char = marker[0]!;
+  if (char === "`" && info.includes("`")) return null;
+  return { char, len: marker.length };
+}
+
+function isClosingFence(raw: string, fence: { char: string; len: number }): boolean {
+  return new RegExp(`^\\s*${fence.char}{${fence.len},}\\s*$`).test(raw);
+}
+
 /**
  * Parse the markdown table inside `#### Managed-run ask-point authority` of `md`.
  * Returns exact heading/line diagnostics when the section or table is missing or malformed.
@@ -198,6 +213,8 @@ function parseAuthorityTable(
   file: string,
 ): {
   section: string | undefined;
+  sectionLines: { line: number; text: string }[];
+  tableLineNumbers: ReadonlySet<number>;
   header: string[];
   rows: AuthorityRow[];
   diagnostics: AuthorityDiagnostic[];
@@ -207,22 +224,19 @@ function parseAuthorityTable(
 
   let headingIndex = -1;
   let headingLevel = 0;
-  let fenceChar: string | null = null;
-  let fenceLen = 0;
+  let activeFence: { char: string; len: number } | null = null;
 
   for (let i = 0; i < allLines.length; i++) {
     const raw = allLines[i]!;
-    if (fenceChar !== null) {
-      if (new RegExp(`^\\s*${fenceChar}{${fenceLen},}\\s*$`).test(raw)) {
-        fenceChar = null;
-        fenceLen = 0;
+    if (activeFence !== null) {
+      if (isClosingFence(raw, activeFence)) {
+        activeFence = null;
       }
       continue;
     }
-    const fenceMatch = /^\s*(`{3,}|~{3,})/.exec(raw);
-    if (fenceMatch) {
-      fenceChar = fenceMatch[1]![0]!;
-      fenceLen = fenceMatch[1]!.length;
+    const fence = matchOpeningFence(raw);
+    if (fence) {
+      activeFence = fence;
       continue;
     }
     const headingMatch = /^(#{1,6}) (.+)$/.exec(raw);
@@ -240,25 +254,29 @@ function parseAuthorityTable(
       invariant: `missing heading "#### ${AUTHORITY_HEADING}"`,
       recovery: `Add "#### ${AUTHORITY_HEADING}" with the canonical six-column table to ${file}.`,
     });
-    return { section: undefined, header: [], rows: [], diagnostics };
+    return {
+      section: undefined,
+      sectionLines: [],
+      tableLineNumbers: new Set(),
+      header: [],
+      rows: [],
+      diagnostics,
+    };
   }
 
   let sectionEnd = allLines.length;
-  fenceChar = null;
-  fenceLen = 0;
+  activeFence = null;
   for (let i = headingIndex + 1; i < allLines.length; i++) {
     const raw = allLines[i]!;
-    if (fenceChar !== null) {
-      if (new RegExp(`^\\s*${fenceChar}{${fenceLen},}\\s*$`).test(raw)) {
-        fenceChar = null;
-        fenceLen = 0;
+    if (activeFence !== null) {
+      if (isClosingFence(raw, activeFence)) {
+        activeFence = null;
       }
       continue;
     }
-    const fenceMatch = /^\s*(`{3,}|~{3,})/.exec(raw);
-    if (fenceMatch) {
-      fenceChar = fenceMatch[1]![0]!;
-      fenceLen = fenceMatch[1]!.length;
+    const fence = matchOpeningFence(raw);
+    if (fence) {
+      activeFence = fence;
       continue;
     }
     const headingMatch = /^(#{1,6}) /.exec(raw);
@@ -268,31 +286,33 @@ function parseAuthorityTable(
     }
   }
 
-  const section = allLines
-    .slice(headingIndex + 1, sectionEnd)
+  const sectionLines: { line: number; text: string }[] = [];
+  for (let i = headingIndex + 1; i < sectionEnd; i++) {
+    sectionLines.push({ line: i + 1, text: allLines[i]! });
+  }
+  const section = sectionLines
+    .map((l) => l.text)
     .join("\n")
     .trim();
 
   let header: string[] = [];
   const tableRows: { line: number; cells: string[] }[] = [];
+  const tableLineNumbers = new Set<number>();
   let state: "before-table" | "expect-separator" | "in-table" | "after-table" = "before-table";
-  fenceChar = null;
-  fenceLen = 0;
+  activeFence = null;
 
   for (let i = headingIndex + 1; i < sectionEnd; i++) {
     const raw = allLines[i]!;
     const lineNum = i + 1;
-    if (fenceChar !== null) {
-      if (new RegExp(`^\\s*${fenceChar}{${fenceLen},}\\s*$`).test(raw)) {
-        fenceChar = null;
-        fenceLen = 0;
+    if (activeFence !== null) {
+      if (isClosingFence(raw, activeFence)) {
+        activeFence = null;
       }
       continue;
     }
-    const fenceMatch = /^\s*(`{3,}|~{3,})/.exec(raw);
-    if (fenceMatch) {
-      fenceChar = fenceMatch[1]![0]!;
-      fenceLen = fenceMatch[1]!.length;
+    const fence = matchOpeningFence(raw);
+    if (fence) {
+      activeFence = fence;
       if (state === "expect-separator") {
         diagnostics.push({
           file,
@@ -322,6 +342,7 @@ function parseAuthorityTable(
         });
       }
       header = splitEscapedPipeRow(raw);
+      tableLineNumbers.add(lineNum);
       state = "expect-separator";
     } else if (state === "expect-separator") {
       const cells = isPipeLine ? splitEscapedPipeRow(raw) : [];
@@ -329,6 +350,7 @@ function parseAuthorityTable(
         isPipeLine &&
         hasClosingUnescapedPipe(raw) &&
         cells.length > 0 &&
+        cells.length === header.length &&
         cells.every((c) => /^:?-{3,}:?$/.test(c));
       if (!validSep) {
         diagnostics.push({
@@ -339,8 +361,9 @@ function parseAuthorityTable(
           detail: raw.trim().slice(0, 160),
           recovery: `Add a valid "| --- | ... |" separator row immediately after the table header in ${file}.`,
         });
-        return { section, header, rows: [], diagnostics };
+        return { section, sectionLines, tableLineNumbers, header, rows: [], diagnostics };
       }
+      tableLineNumbers.add(lineNum);
       state = "in-table";
     } else if (state === "in-table") {
       if (!isPipeLine) {
@@ -358,6 +381,7 @@ function parseAuthorityTable(
           recovery: `Add a closing unescaped "|" to the table row on line ${lineNum} of ${file}.`,
         });
       }
+      tableLineNumbers.add(lineNum);
       tableRows.push({ line: lineNum, cells });
     } else if (state === "after-table" && isPipeLine) {
       diagnostics.push({
@@ -379,7 +403,7 @@ function parseAuthorityTable(
       invariant: `missing markdown separator row after header under "#### ${AUTHORITY_HEADING}"`,
       recovery: `Add a valid "| --- | ... |" separator row immediately after the table header in ${file}.`,
     });
-    return { section, header, rows: [], diagnostics };
+    return { section, sectionLines, tableLineNumbers, header, rows: [], diagnostics };
   }
 
   if (tableRows.length === 0 && diagnostics.length === 0) {
@@ -390,7 +414,7 @@ function parseAuthorityTable(
       line: headingIndex + 1,
       recovery: `Add the six-column canonical ask-point authority table under "#### ${AUTHORITY_HEADING}" in ${file}.`,
     });
-    return { section, header, rows: [], diagnostics };
+    return { section, sectionLines, tableLineNumbers, header, rows: [], diagnostics };
   }
 
   const rows: AuthorityRow[] = tableRows.map(({ line, cells }) => ({
@@ -404,7 +428,7 @@ function parseAuthorityTable(
     cells,
   }));
 
-  return { section, header, rows, diagnostics };
+  return { section, sectionLines, tableLineNumbers, header, rows, diagnostics };
 }
 
 /** Check a prose line or table cell for leaked internal references or bare recommendations. */
@@ -462,34 +486,25 @@ function checkConsumerCleanProse(
 
 /** Validate table structure, unique keys, valid groups, and consumer-clean prose. */
 function validateAuthorityTable(md: string, file: string): AuthorityDiagnostic[] {
-  const { section, header, rows, diagnostics } = parseAuthorityTable(md, file);
+  const { sectionLines, tableLineNumbers, header, rows, diagnostics } = parseAuthorityTable(
+    md,
+    file,
+  );
   if (diagnostics.length > 0) return diagnostics;
 
-  if (section !== undefined) {
-    let fenceChar: string | null = null;
-    let fenceLen = 0;
-    for (const raw of section.split("\n")) {
-      const fenceMatch = /^\s*(`{3,}|~{3,})/.exec(raw);
-      if (fenceChar !== null) {
-        if (new RegExp(`^\\s*${fenceChar}{${fenceLen},}\\s*$`).test(raw)) {
-          fenceChar = null;
-          fenceLen = 0;
-        }
-        continue;
-      }
-      if (fenceMatch) {
-        fenceChar = fenceMatch[1]![0]!;
-        fenceLen = fenceMatch[1]!.length;
-        continue;
-      }
-      if (raw.trim().startsWith("|")) break;
-      checkConsumerCleanProse(raw, {
-        file,
-        point: "<prose-header>",
-        label: "prose header",
-        diagnostics,
-      });
+  let seenTable = false;
+  for (const { line, text } of sectionLines) {
+    if (tableLineNumbers.has(line)) {
+      seenTable = true;
+      continue;
     }
+    checkConsumerCleanProse(text, {
+      file,
+      point: seenTable ? "<section-prose>" : "<prose-header>",
+      line,
+      label: seenTable ? "section prose" : "prose header",
+      diagnostics,
+    });
   }
 
   if (
@@ -787,6 +802,7 @@ const KNOWN_QUESTION_HEADING_POINTS: Readonly<Record<string, string>> = {
   "CI run": "workflow:debug.ci-run",
   "Sensitive file": "workflow:debug.sensitive-file",
   Merge: "ask:ship.merge",
+  "Draft acceptance scenario": "ask:design.grill",
 };
 
 const KNOWN_ACTION_NEEDED_POINTS: Readonly<Record<string, string>> = {
@@ -825,7 +841,7 @@ function hasRowForPauseQuestion(
   if (hasRowForWorkflowPoint(rows, basename, mappedPoint)) return true;
   const escaped = escapeRegExp(value);
   const explicitPauseRe = new RegExp(
-    `(?:\`?PAUSE_QUESTION\`?\\s*=\\s*\`?${escaped}\`?|\`${escaped}\`\\s+(?:hard-blocker\\s+)?pause\\b)`,
+    `(?:\`?PAUSE_QUESTION\`?\\s*=\\s*\`${escaped}\`|\`${escaped}\`\\s+(?:hard-blocker\\s+)?pause\\b)`,
   );
   return rows.some((r) => r.location.includes(basename) && explicitPauseRe.test(r.trigger));
 }
@@ -880,15 +896,16 @@ function findUnclassifiedWorkflowPauses(
   for (const workflow of workflows) {
     const basename = path.posix.basename(workflow.file);
     for (const { lineNum, text: line } of joinContinuedLines(workflow.content)) {
-      for (const match of line.matchAll(/`?PAUSE_QUESTION`?\s*=\s*`?([A-Z][A-Z0-9_]+)`?/g)) {
+      for (const match of line.matchAll(/`?PAUSE_QUESTION`?\s*=\s*`?([A-Z][A-Z0-9_]*)`?/g)) {
         const value = match[1]!;
         if (!hasRowForPauseQuestion(rows, basename, value)) {
           recordUnclassified(workflow.file, lineNum, "PAUSE_QUESTION", value, line);
         }
       }
 
-      for (const match of line.matchAll(/\*\*Q\d+\s*—\s*([^:*]+):\*\*/g)) {
+      for (const match of line.matchAll(/\*\*Q(?:\d+|\{n\})\s*—\s*([^:*]+):\*\*/g)) {
         const label = match[1]!.trim();
+        if (/[{}]/.test(label)) continue;
         const mappedPoint = KNOWN_QUESTION_HEADING_POINTS[label];
         if (!hasRowForWorkflowPoint(rows, basename, mappedPoint)) {
           recordUnclassified(workflow.file, lineNum, "question-heading", label, line);
@@ -903,14 +920,18 @@ function findUnclassifiedWorkflowPauses(
         }
       }
 
+      let matchedOwnerPauseReason = false;
       if (OWNER_PAUSE_TYPE_RE.test(line)) {
         for (const match of line.matchAll(OWNER_PAUSE_REASON_RE)) {
+          matchedOwnerPauseReason = true;
           const reason = match[1] ?? match[2] ?? match[3] ?? match[4] ?? match[5]!;
           if (!hasRowForWorkflowReason(rows, basename, reason)) {
             recordUnclassified(workflow.file, lineNum, "owner-pause", reason, line);
           }
         }
-      } else if (
+      }
+      if (
+        !matchedOwnerPauseReason &&
         /\breason=(?:"[\w-]+"|'[\w-]+'|[\w-]+)/.test(line) &&
         /\b(?:wait|end turn|pause)\b/i.test(line)
       ) {
@@ -2216,4 +2237,241 @@ describe("managed-run ask-point authority", () => {
     expect(lineContinuedDiags.length).toBeGreaterThanOrEqual(1);
     expect(JSON.stringify(lineContinuedDiags)).toContain("decision");
   });
+
+  it("validateAuthorityTable rejects leaks in post-table prose and fenced blocks under Managed-run ask-point authority", () => {
+    const postTableLeakMd = [
+      `#### ${AUTHORITY_HEADING}`,
+      "",
+      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
+      "| --- | --- | --- | --- | --- | --- |",
+      "| `rule:good` | `.agents/rules.md` | Clean trigger | `1` | — | Clean prose. |",
+      "",
+      "Footnote: follow-up tracked in #1164 under 1153-managed-run-ask-point-authority and `bkit:text:ceiling`.",
+    ].join("\n");
+
+    const postTableDiags = validateAuthorityTable(postTableLeakMd, "synthetic-post-table.md");
+    expect(postTableDiags.length).toBeGreaterThanOrEqual(3);
+    expect(postTableDiags.map((d) => d.invariant)).toEqual(
+      expect.arrayContaining([
+        expect.stringContaining("leaked tracker issue reference"),
+        expect.stringContaining("leaked internal ledger key"),
+        expect.stringContaining("leaked bkit-repo-only rule or script"),
+      ]),
+    );
+    for (const diag of postTableDiags) {
+      expect(diag).toMatchObject({
+        file: "synthetic-post-table.md",
+        point: expect.any(String),
+        line: expect.any(Number),
+        invariant: expect.any(String),
+        recovery: expect.any(String),
+      });
+    }
+
+    const fencedLeakMd = [
+      `#### ${AUTHORITY_HEADING}`,
+      "",
+      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
+      "| --- | --- | --- | --- | --- | --- |",
+      "| `rule:good` | `.agents/rules.md` | Clean trigger | `1` | — | Clean prose. |",
+      "",
+      "```markdown",
+      "Example note referencing #1188 inside a shipped fenced block.",
+      "```",
+    ].join("\n");
+
+    const fencedDiags = validateAuthorityTable(fencedLeakMd, "synthetic-fenced-leak.md");
+    expect(fencedDiags.length).toBeGreaterThanOrEqual(1);
+    expect(fencedDiags.map((d) => d.invariant)).toEqual(
+      expect.arrayContaining([expect.stringContaining("leaked tracker issue reference")]),
+    );
+    expect(fencedDiags[0]).toMatchObject({
+      file: "synthetic-fenced-leak.md",
+      point: expect.any(String),
+      line: expect.any(Number),
+      invariant: expect.any(String),
+      recovery: expect.any(String),
+    });
+  });
+
+  it("parseAuthorityTable rejects separator column-count mismatches and ignores single-line inline triple-backtick spans", () => {
+    const sepMismatchMd = [
+      `#### ${AUTHORITY_HEADING}`,
+      "",
+      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
+      "| --- | --- | --- |",
+      "| `rule:good` | `.agents/rules.md` | Clean trigger | `1` | — | Clean prose. |",
+    ].join("\n");
+
+    const parsedMismatch = parseAuthorityTable(sepMismatchMd, "synthetic-sep-mismatch.md");
+    expect(parsedMismatch.diagnostics.length).toBeGreaterThanOrEqual(1);
+    expect(parsedMismatch.diagnostics[0]).toMatchObject({
+      file: "synthetic-sep-mismatch.md",
+      point: "<table-separator>",
+      invariant: expect.any(String),
+      recovery: expect.any(String),
+    });
+
+    const inlineBackticksMd = [
+      "```inline``` code span before the authority heading.",
+      "",
+      `#### ${AUTHORITY_HEADING}`,
+      "",
+      "```inline-inside``` code span before the table.",
+      "",
+      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
+      "| --- | --- | --- | --- | --- | --- |",
+      "| `rule:real` | `.agents/rules.md` | Real trigger | `1` | — | Real row. |",
+    ].join("\n");
+
+    const parsedInline = parseAuthorityTable(inlineBackticksMd, "synthetic-inline-backticks.md");
+    expect(parsedInline.diagnostics).toEqual([]);
+    expect(parsedInline.rows).toHaveLength(1);
+    expect(parsedInline.rows[0]?.point).toBe("rule:real");
+  });
+
+  it("findUnclassifiedWorkflowPauses rejects quoted owner-pause reasons, Q{n} headings, digit-bearing PAUSE_QUESTION, combined prose waits, and prose-word collisions", () => {
+    const { rows } = parseAuthorityTable(readRepo(CORE_WORKFLOWS_DOC), CORE_WORKFLOWS_DOC);
+
+    const quotedReasonDiags = findUnclassifiedWorkflowPauses(
+      [
+        {
+          file: `${WORKFLOWS_DIR}/bkit-plan.md`,
+          content: [
+            '"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field=reason="quoted-gate"',
+            '"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field="reason=wrapped-gate"',
+          ].join("\n"),
+        },
+      ],
+      rows,
+    );
+    expect(quotedReasonDiags.length).toBeGreaterThanOrEqual(2);
+    expect(JSON.stringify(quotedReasonDiags)).toContain("quoted-gate");
+    expect(JSON.stringify(quotedReasonDiags)).toContain("wrapped-gate");
+
+    const qnHeadingDiags = findUnclassifiedWorkflowPauses(
+      [
+        {
+          file: `${WORKFLOWS_DIR}/bkit-debug.md`,
+          content: "**Q{n} — Protected file:** Allow modifying this protected file?",
+        },
+      ],
+      rows,
+    );
+    expect(qnHeadingDiags.length).toBeGreaterThanOrEqual(1);
+    expect(JSON.stringify(qnHeadingDiags)).toContain("Protected file");
+    expect(qnHeadingDiags[0]).toMatchObject({
+      file: expect.stringContaining("bkit-debug.md"),
+      point: expect.any(String),
+      invariant: expect.any(String),
+      recovery: expect.any(String),
+    });
+
+    const digitPauseDiags = findUnclassifiedWorkflowPauses(
+      [
+        {
+          file: `${WORKFLOWS_DIR}/bkit-build.md`,
+          content: "Set `PAUSE_QUESTION` = `GATE_2` before pausing.",
+        },
+      ],
+      rows,
+    );
+    expect(digitPauseDiags.length).toBeGreaterThanOrEqual(1);
+    expect(JSON.stringify(digitPauseDiags)).toContain("GATE_2");
+
+    const proseCollisionDiags = findUnclassifiedWorkflowPauses(
+      [
+        {
+          file: `${WORKFLOWS_DIR}/bkit-build.md`,
+          content: "Set `PAUSE_QUESTION` = `HIGH` before pausing.",
+        },
+      ],
+      rows,
+    );
+    expect(proseCollisionDiags.length).toBeGreaterThanOrEqual(1);
+    expect(JSON.stringify(proseCollisionDiags)).toContain("HIGH");
+
+    const combinedProseWaitDiags = findUnclassifiedWorkflowPauses(
+      [
+        {
+          file: `${WORKFLOWS_DIR}/bkit-design.md`,
+          content:
+            "Record the `--type=owner-pause` wait with `reason=new-wait` → end turn → wait for answers.",
+        },
+      ],
+      rows,
+    );
+    expect(combinedProseWaitDiags.length).toBeGreaterThanOrEqual(1);
+    expect(JSON.stringify(combinedProseWaitDiags)).toContain("new-wait");
+  });
+
+  it("validateAuthorityTable rejects consumer-unclean leaks in post-table prose, fenced blocks, and repo-qualified issue references", () => {
+    const postTableAndRepoRefMd = [
+      `#### ${AUTHORITY_HEADING}`,
+      "",
+      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
+      "| --- | --- | --- | --- | --- | --- |",
+      "| `rule:good` | `.agents/rules.md` | Clean trigger | `1` | — | Clean prose. |",
+      "",
+      "Post-table note: see #1164, owner/repo#1164, 1153-managed-run-ask-point-authority, and `bkit:text:ceiling`. Recommended: none.",
+    ].join("\n");
+
+    const postTableDiags = validateAuthorityTable(
+      postTableAndRepoRefMd,
+      "synthetic-post-table-clean.md",
+    );
+    expect(postTableDiags.length).toBeGreaterThanOrEqual(4);
+    expect(postTableDiags.map((d) => d.invariant)).toEqual(
+      expect.arrayContaining([
+        expect.stringContaining("leaked tracker issue reference"),
+        expect.stringContaining("leaked internal ledger key"),
+        expect.stringContaining("leaked bkit-repo-only rule or script"),
+        expect.stringContaining('bare "Recommended: none"'),
+      ]),
+    );
+
+    const fencedBlockMd = [
+      `#### ${AUTHORITY_HEADING}`,
+      "",
+      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
+      "| --- | --- | --- | --- | --- | --- |",
+      "| `rule:good` | `.agents/rules.md` | Clean trigger | `1` | — | Clean prose. |",
+      "",
+      "```markdown",
+      "See owner/repo#1164 and bkit:text:ceiling in this fenced example.",
+      "```",
+    ].join("\n");
+
+    const fencedDiags = validateAuthorityTable(fencedBlockMd, "synthetic-fenced-clean.md");
+    expect(fencedDiags.length).toBeGreaterThanOrEqual(2);
+    expect(fencedDiags.map((d) => d.invariant)).toEqual(
+      expect.arrayContaining([
+        expect.stringContaining("leaked tracker issue reference"),
+        expect.stringContaining("leaked bkit-repo-only rule or script"),
+      ]),
+    );
+
+    const repoQualifiedOnlyMd = [
+      `#### ${AUTHORITY_HEADING}`,
+      "",
+      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
+      "| --- | --- | --- | --- | --- | --- |",
+      "| `rule:ref` | `.agents/rules.md` | Tracked in owner/repo#1164 | `1` | — | See https://example.com/owner/repo/issues/1164 for details. |",
+    ].join("\n");
+
+    const repoRefDiags = validateAuthorityTable(repoQualifiedOnlyMd, "synthetic-repo-ref.md");
+    expect(repoRefDiags.length).toBeGreaterThanOrEqual(2);
+    expect(repoRefDiags.map((d) => d.invariant)).toEqual(
+      expect.arrayContaining([expect.stringContaining("leaked tracker issue reference")]),
+    );
+    for (const diag of repoRefDiags) {
+      expect(diag).toMatchObject({
+        file: "synthetic-repo-ref.md",
+        point: "rule:ref",
+        line: expect.any(Number),
+        invariant: expect.any(String),
+        recovery: expect.any(String),
+      });
+    }
+  });
 });
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 314cc233c..4d1d9d676 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -170,3 +170,4 @@
 {"schema":3,"ts":1797408990268,"kind":"friction","key":"steps-finish-unmarked-confidence/build-challenge","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"all build-challenge findings omitted Confidence","description":"`bkit steps finish` saw 9 finding(s) in build-challenge with no **Confidence:** field; all defaulted to likely.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2c02fe0a5392f60016d383bde5e2372082eedad0"},"recurrenceCount":4,"lastConfirmed":1797408990268}
 {"schema":3,"ts":1797412200604,"kind":"friction","key":"steps-finish-unmarked-confidence/build-challenge","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"all build-challenge findings omitted Confidence","description":"`bkit steps finish` saw 9 finding(s) in build-challenge with no **Confidence:** field; all defaulted to likely.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2c02fe0a5392f60016d383bde5e2372082eedad0"},"recurrenceCount":5,"lastConfirmed":1797412200604}
 {"schema":3,"ts":1797417288214,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":18,"lastConfirmed":1797417288214}
+{"schema":3,"ts":1797465973435,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":19,"lastConfirmed":1797465973435}
