diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index bee6c3eb6..d92f194f5 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1133,7 +1133,7 @@ Every ask-the-human rule, workflow pause, and prompt confirmation check belongs
 | `workflow:post-summary.open-questions` | `.bkit/core/workflows/bkit-design.md` § Step 12, `bkit-plan.md` § Step 8 | Post-summary open-question answers recorded in `docs/decisions.jsonl` as owner decisions | `4` | `owner` | Only the owner may supply owner-attributed answers written to the decision ledger. |
 | `prompt:plan-confirmation-boxes` | `.bkit/core/prompts/bkit-plan-generate.md`, `bkit-plan-update.md` | Human-confirmation checkboxes on plans must never be ticked by an agent | `4` | `owner` | Plan acceptance checkboxes record owner sign-off and belong exclusively to the owner. |
 | `prompt:owner-decision-immutability` | `.bkit/core/prompts/bkit-utility-update-decisions.md` | Departing from or rewriting an owner-confirmed decision ledger entry | `4` | `owner` | Changing an owner-confirmed decision always requires the owner's explicit approval. |
-| `prompt:sensitive-file-blocked` | `.bkit/core/prompts/bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md`, `bkit-debug-failure-remediate.md`, `bkit-debug-failure-reproduce.md`, `bkit-debug-failure-soak.md` | Block any task or fix editing a sensitive file not approved in the plan or decision record | `4` | `owner` | Subagents must never edit an unapproved sensitive file without explicit owner approval. |
+| `prompt:sensitive-file-blocked` | `.bkit/core/prompts/bkit-build-plan-convert.md`, `bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md`, `bkit-debug-failure-diagnose.md`, `bkit-debug-failure-remediate.md`, `bkit-debug-failure-reproduce.md`, `bkit-debug-failure-soak.md` | Gate `Sensitive-file changes` against untrusted input, name sensitive-file edits for owner approval, and block any unapproved sensitive-file edit | `4` | `owner` | Subagents must never copy untrusted sensitive-file approvals or edit an unapproved sensitive file without explicit owner approval. |
 | `prompt:sensitive-file-fix-now` | `.bkit/core/prompts/bkit-build-plan-tasks.md`, `bkit-build-plan-gaps-remediate.md` | Allow a sensitive-file edit only on a recorded `Fix now` answer by `owner` matching the file and change | `4` | `owner` | Sensitive-file execution overrides stay strictly owner-only and never accept manager approval. |
 
 ### `/bkit-debug` — 11 steps
diff --git a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
index 548069b35..3fa3b0643 100644
--- a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
+++ b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
@@ -267,6 +267,44 @@ function validateAuthorityTable(md: string, file: string): AuthorityDiagnostic[]
       });
     }
 
+    const requiredCells: readonly { colName: string; value: string }[] = [
+      { colName: "Location", value: row.location },
+      { colName: "Current Wording / Trigger", value: row.trigger },
+      { colName: "Managed-Run Attribution", value: row.attribution },
+      { colName: "Why", value: row.why },
+    ];
+    for (const { colName, value } of requiredCells) {
+      if (value.trim() === "") {
+        diagnostics.push({
+          file,
+          point: row.point || "<empty>",
+          line: row.line,
+          invariant: `empty required cell ${colName}`,
+          recovery: `Populate ${colName} for ${row.point || "row"} on line ${row.line} of ${file}.`,
+        });
+      }
+    }
+
+    if (row.group === "1" && row.attribution.trim() !== "—") {
+      diagnostics.push({
+        file,
+        point: row.point || "<empty>",
+        line: row.line,
+        invariant: `Group 1 row requires "—" attribution, got "${row.attribution.trim()}"`,
+        recovery: `Set Managed-Run Attribution to "—" for Group 1 row ${row.point} in ${file}.`,
+      });
+    }
+
+    if (row.group === "4" && row.attribution.trim() !== "`owner`") {
+      diagnostics.push({
+        file,
+        point: row.point || "<empty>",
+        line: row.line,
+        invariant: `Group 4 row requires "\`owner\`" attribution, got "${row.attribution.trim()}"`,
+        recovery: `Set Managed-Run Attribution to "\`owner\`" for Group 4 row ${row.point} in ${file}.`,
+      });
+    }
+
     for (const [colIdx, cell] of row.cells.entries()) {
       const colName = EXPECTED_HEADERS[colIdx] ?? `col#${colIdx + 1}`;
       if (ISSUE_REF_RE.test(cell)) {
@@ -357,11 +395,10 @@ function hasBuildSensitiveFileRow(rows: readonly AuthorityRow[]): boolean {
 }
 
 function hasSensitiveFilePromptRow(rows: readonly AuthorityRow[]): boolean {
-  return rows.some(
-    (r) =>
-      r.group === "4" &&
-      r.point.startsWith("prompt:") &&
-      /sensitive[- ]file/i.test(`${r.point} ${r.location} ${r.trigger}`),
+  const byPoint = new Map(rows.map((r) => [r.point, r]));
+  return (
+    byPoint.get("prompt:sensitive-file-blocked")?.group === "4" &&
+    byPoint.get("prompt:sensitive-file-fix-now")?.group === "4"
   );
 }
 
@@ -395,6 +432,278 @@ function findSensitiveFileBlockedLine(content: string): string | undefined {
   return content.split("\n").find((l) => l.includes("Sensitive files:") && l.includes("BLOCKED"));
 }
 
+function readMarkdownDir(dir: string): { file: string; content: string }[] {
+  return fs
+    .readdirSync(path.join(REPO_ROOT, dir))
+    .filter((f) => f.endsWith(".md"))
+    .sort()
+    .map((file) => ({
+      file: path.posix.join(dir, file),
+      content: readRepo(path.posix.join(dir, file)),
+    }));
+}
+
+function withRowGroup(rows: readonly AuthorityRow[], point: string, group: string): AuthorityRow[] {
+  return rows.map((row) => (row.point === point ? { ...row, group } : row));
+}
+
+function group4PromptCoverageText(rows: readonly AuthorityRow[]): string {
+  return rows
+    .filter((r) => r.group === "4" && r.point.startsWith("prompt:"))
+    .map((r) => `${r.location} ${r.trigger}`)
+    .join("\n");
+}
+
+function matchingSurfaces<T extends { file: string; text: string }>(
+  surfaces: readonly T[],
+  fileSuffix: string,
+  textNeedle: string,
+): T[] {
+  return surfaces.filter((s) => s.file.endsWith(fileSuffix) && s.text.includes(textNeedle));
+}
+
+interface Group4Surface {
+  file: string;
+  point: string;
+  text: string;
+  permitTestException?: boolean;
+}
+
+const KNOWN_PAUSE_QUESTION_POINTS: Readonly<Record<string, Readonly<Record<string, string>>>> = {
+  "bkit-build.md": {
+    VERIFY_GAPS: "ask:build.verify",
+    CHALLENGE: "ask:build.challenge",
+    TESTS_LOOP: "ask:build.tests",
+    UNPROVEN: "workflow:build.test-exception",
+    CHECK_HARM: "workflow:build.check-harm",
+    UNSETTLED: "workflow:build.unsettled",
+  },
+};
+
+const KNOWN_QUESTION_HEADING_POINTS: Readonly<Record<string, string>> = {
+  Issue: "workflow:startup.pre-status",
+  Branch: "workflow:startup.pre-status",
+  "CI run": "workflow:debug.ci-run",
+  "Sensitive file": "workflow:debug.sensitive-file",
+  Merge: "ask:ship.merge",
+};
+
+const KNOWN_ACTION_NEEDED_POINTS: Readonly<Record<string, string>> = {
+  "Branch name": "workflow:startup.pre-status",
+  "Issue reference": "workflow:startup.pre-status",
+  "Foreign path": "workflow:debug.foreign-path",
+};
+
+const escapeRegExp = (value: string): string => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
+
+function hasRowForWorkflowPoint(
+  rows: readonly AuthorityRow[],
+  basename: string,
+  point: string | undefined,
+): boolean {
+  if (!point) return false;
+  return rows.some((r) => r.point === point && r.location.includes(basename));
+}
+
+function hasRowForWorkflowReason(
+  rows: readonly AuthorityRow[],
+  basename: string,
+  reason: string,
+): boolean {
+  const escaped = escapeRegExp(reason);
+  const triggerRe = new RegExp(`reason=${escaped}\\b|reason=[\\w-]+\`?\\s+or\\s+\`?${escaped}\\b`);
+  return rows.some((r) => r.location.includes(basename) && triggerRe.test(r.trigger));
+}
+
+function hasRowForPauseQuestion(
+  rows: readonly AuthorityRow[],
+  basename: string,
+  value: string,
+): boolean {
+  const mappedPoint = KNOWN_PAUSE_QUESTION_POINTS[basename]?.[value];
+  if (hasRowForWorkflowPoint(rows, basename, mappedPoint)) return true;
+  const tokenRe = new RegExp(`\\b${escapeRegExp(value)}\\b`);
+  return rows.some((r) => r.location.includes(basename) && tokenRe.test(r.trigger));
+}
+
+function findUnclassifiedWorkflowPauses(
+  workflows: readonly { file: string; content: string }[],
+  rows: readonly AuthorityRow[],
+): AuthorityDiagnostic[] {
+  const diagnostics: AuthorityDiagnostic[] = [];
+  const seen = new Set<string>();
+
+  const recordUnclassified = (
+    file: string,
+    line: number,
+    kind: string,
+    token: string,
+    detail: string,
+  ): void => {
+    const dedupeKey = `${file}:${kind}:${token}`;
+    if (seen.has(dedupeKey)) return;
+    seen.add(dedupeKey);
+    diagnostics.push({
+      file,
+      point: `${kind}:${token}`,
+      line,
+      invariant: `unclassified workflow ${kind} "${token}" in ${path.posix.basename(file)}`,
+      detail: detail.trim().slice(0, 160),
+      recovery: `Classify ${kind} "${token}" for ${path.posix.basename(file)} in ${CORE_WORKFLOWS_DOC} under "#### ${AUTHORITY_HEADING}".`,
+    });
+  };
+
+  for (const workflow of workflows) {
+    const basename = path.posix.basename(workflow.file);
+    const lines = workflow.content.split("\n");
+    for (let idx = 0; idx < lines.length; idx++) {
+      const line = lines[idx]!;
+      const lineNum = idx + 1;
+
+      for (const match of line.matchAll(/`PAUSE_QUESTION`\s*=\s*`([A-Z_]+)`/g)) {
+        const value = match[1]!;
+        if (!hasRowForPauseQuestion(rows, basename, value)) {
+          recordUnclassified(workflow.file, lineNum, "PAUSE_QUESTION", value, line);
+        }
+      }
+
+      for (const match of line.matchAll(/\*\*Q\d+\s*—\s*([^:*]+):\*\*/g)) {
+        const label = match[1]!.trim();
+        const mappedPoint = KNOWN_QUESTION_HEADING_POINTS[label];
+        if (!hasRowForWorkflowPoint(rows, basename, mappedPoint)) {
+          recordUnclassified(workflow.file, lineNum, "question-heading", label, line);
+        }
+      }
+
+      for (const match of line.matchAll(/\*\*Action needed\s*—\s*([^:*]+):\*\*/g)) {
+        const label = match[1]!.trim();
+        const mappedPoint = KNOWN_ACTION_NEEDED_POINTS[label];
+        if (!hasRowForWorkflowPoint(rows, basename, mappedPoint)) {
+          recordUnclassified(workflow.file, lineNum, "action-needed", label, line);
+        }
+      }
+
+      if (line.includes("--type=owner-pause")) {
+        for (const match of line.matchAll(/--field=reason=([\w-]+)/g)) {
+          const reason = match[1]!;
+          if (!hasRowForWorkflowReason(rows, basename, reason)) {
+            recordUnclassified(workflow.file, lineNum, "owner-pause", reason, line);
+          }
+        }
+      } else if (/\breason=([\w-]+)/.test(line) && /\b(?:wait|end turn|pause)\b/i.test(line)) {
+        for (const match of line.matchAll(/\breason=([\w-]+)/g)) {
+          const reason = match[1]!;
+          if (!hasRowForWorkflowReason(rows, basename, reason)) {
+            recordUnclassified(workflow.file, lineNum, "prose-wait", reason, line);
+          }
+        }
+      }
+    }
+  }
+
+  return diagnostics;
+}
+
+function collectGroup4PromptSurfaces(
+  promptFiles: readonly { file: string; content: string }[],
+): Group4Surface[] {
+  const surfaces: Group4Surface[] = [];
+  for (const { file, content } of promptFiles) {
+    const lines = content.split("\n");
+
+    const testExceptionLines = lines.filter(
+      (l) =>
+        l.includes("- **TEST EXCEPTION:**") ||
+        l.includes("NEVER touch a `TEST EXCEPTION` field") ||
+        l.includes("NEVER write `TEST EXCEPTION`"),
+    );
+    for (const text of testExceptionLines) {
+      surfaces.push({
+        file,
+        point: "workflow:build.test-exception",
+        text,
+        permitTestException: true,
+      });
+    }
+
+    const sensitiveFileLines = lines.filter(
+      (l) =>
+        l.includes("Sensitive-file changes") ||
+        (l.includes("Sensitive files:") && l.includes("BLOCKED")) ||
+        /edits a sensitive file/i.test(l),
+    );
+    for (const text of sensitiveFileLines) {
+      surfaces.push({ file, point: "prompt:sensitive-file-blocked", text });
+    }
+
+    const fixNowLines = lines.filter((l) =>
+      l.includes("Proceed only when `bkit decisions answers`"),
+    );
+    for (const text of fixNowLines) {
+      surfaces.push({ file, point: "prompt:sensitive-file-fix-now", text });
+    }
+
+    const confirmationLines = lines.filter((l) => /human-confirmation (?:boxes|checkbox)/i.test(l));
+    for (const text of confirmationLines) {
+      surfaces.push({ file, point: "prompt:plan-confirmation-boxes", text });
+    }
+
+    const immutabilityLines = lines.filter((l) => l.includes("`decided.by` `owner`"));
+    for (const text of immutabilityLines) {
+      surfaces.push({ file, point: "prompt:owner-decision-immutability", text });
+    }
+  }
+  return surfaces;
+}
+
+function collectGroup4WorkflowSurfaces(
+  workflows: readonly { file: string; content: string }[],
+): Group4Surface[] {
+  const surfaces: Group4Surface[] = [];
+  for (const { file, content } of workflows) {
+    const basename = path.posix.basename(file);
+    const lines = content.split("\n");
+
+    if (basename === "bkit-ship.md") {
+      for (const text of lines.filter((l) => /Confirm Assumed Items|reason=assumed/.test(l))) {
+        surfaces.push({ file, point: "workflow:ship.confirm-assumed", text });
+      }
+    }
+
+    if (basename === "bkit-build.md") {
+      for (const text of lines.filter((l) => /`PAUSE_QUESTION`\s*=\s*`UNPROVEN`/.test(l))) {
+        surfaces.push({ file, point: "workflow:build.test-exception", text });
+      }
+      for (const text of lines.filter((l) => /`PAUSE_QUESTION`\s*=\s*`CHECK_HARM`/.test(l))) {
+        surfaces.push({ file, point: "workflow:build.check-harm", text });
+      }
+      for (const text of lines.filter((l) => /`PAUSE_QUESTION`\s*=\s*`UNSETTLED`/.test(l))) {
+        surfaces.push({ file, point: "workflow:build.unsettled", text });
+      }
+      for (const text of lines.filter((l) =>
+        /Sensitive files: \{file\} not approved|`Sensitive files` item/.test(l),
+      )) {
+        surfaces.push({ file, point: "workflow:build.sensitive-file", text });
+      }
+    }
+
+    if (basename === "bkit-debug.md") {
+      for (const text of lines.filter((l) =>
+        /\*\*Q1 — Sensitive file:\*\*|Sensitive files: \{file\} not approved/.test(l),
+      )) {
+        surfaces.push({ file, point: "workflow:debug.sensitive-file", text });
+      }
+    }
+
+    if (basename === "bkit-design.md" || basename === "bkit-plan.md") {
+      for (const text of lines.filter((l) => l.includes("answered by owner:"))) {
+        surfaces.push({ file, point: "workflow:post-summary.open-questions", text });
+      }
+    }
+  }
+  return surfaces;
+}
+
 describe("managed-run ask-point authority", () => {
   it("canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose", () => {
     const coreMd = readRepo(CORE_WORKFLOWS_DOC);
@@ -758,4 +1067,308 @@ describe("managed-run ask-point authority", () => {
       recovery: expect.stringContaining("strictly owner-only"),
     });
   });
+
+  it("rejects unclassified PAUSE_QUESTION, Q1 heading, per-workflow owner-pause, and prose reason waits", () => {
+    const coreMd = readRepo(CORE_WORKFLOWS_DOC);
+    const { rows } = parseAuthorityTable(coreMd, CORE_WORKFLOWS_DOC);
+    const liveWorkflows = readMarkdownDir(WORKFLOWS_DIR);
+
+    expect(findUnclassifiedWorkflowPauses(liveWorkflows, rows)).toEqual([]);
+
+    const escalateDiags = findUnclassifiedWorkflowPauses(
+      [
+        {
+          file: `${WORKFLOWS_DIR}/bkit-build.md`,
+          content: "Set `PAUSE_QUESTION` = `ESCALATE_CAP` before pausing.",
+        },
+      ],
+      rows,
+    );
+    expect(escalateDiags.length).toBeGreaterThanOrEqual(1);
+    expect(JSON.stringify(escalateDiags)).toContain("ESCALATE_CAP");
+    expect(escalateDiags[0]).toMatchObject({
+      file: expect.stringContaining("bkit-build.md"),
+      point: expect.any(String),
+      invariant: expect.any(String),
+      recovery: expect.any(String),
+    });
+
+    const newGateDiags = findUnclassifiedWorkflowPauses(
+      [
+        {
+          file: `${WORKFLOWS_DIR}/bkit-debug.md`,
+          content: [
+            "**Q1 — New gate:** Approve this extra check?",
+            '`"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision`',
+          ].join("\n"),
+        },
+      ],
+      rows,
+    );
+    expect(newGateDiags.length).toBeGreaterThanOrEqual(1);
+    expect(JSON.stringify(newGateDiags)).toContain("New gate");
+
+    const planDecisionDiags = findUnclassifiedWorkflowPauses(
+      [
+        {
+          file: `${WORKFLOWS_DIR}/bkit-plan.md`,
+          content:
+            '"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field=reason=decision',
+        },
+      ],
+      rows,
+    );
+    expect(planDecisionDiags.length).toBeGreaterThanOrEqual(1);
+    expect(JSON.stringify(planDecisionDiags)).toContain("decision");
+
+    const proseWaitDiags = findUnclassifiedWorkflowPauses(
+      [
+        {
+          file: `${WORKFLOWS_DIR}/bkit-design.md`,
+          content:
+            "Record the wait (step 2 block with `reason=new-wait`) → end turn → wait for answers.",
+        },
+      ],
+      rows,
+    );
+    expect(proseWaitDiags.length).toBeGreaterThanOrEqual(1);
+    expect(JSON.stringify(proseWaitDiags)).toContain("new-wait");
+  });
+
+  it("rejects Group 4 manager attribution, empty cells, and missing or misclassified prompt rows", () => {
+    const group4ManagerAttrTable = [
+      `#### ${AUTHORITY_HEADING}`,
+      "",
+      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
+      "| --- | --- | --- | --- | --- | --- |",
+      "| `rule:sensitive-files` | `.agents/rules.md` | Sensitive file edit | `4` | `owner-answer` with `by: manager` | Should require owner attribution. |",
+    ].join("\n");
+    expect(
+      validateAuthorityTable(group4ManagerAttrTable, "synthetic-g4.md").length,
+    ).toBeGreaterThanOrEqual(1);
+
+    const group1NonDashAttrTable = [
+      `#### ${AUTHORITY_HEADING}`,
+      "",
+      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
+      "| --- | --- | --- | --- | --- | --- |",
+      "| `rule:commits` | `.agents/rules.md` | Commit early | `1` | `owner` | Group 1 requires em-dash attribution. |",
+    ].join("\n");
+    expect(
+      validateAuthorityTable(group1NonDashAttrTable, "synthetic-g1.md").length,
+    ).toBeGreaterThanOrEqual(1);
+
+    const emptyCellsTable = [
+      `#### ${AUTHORITY_HEADING}`,
+      "",
+      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
+      "| --- | --- | --- | --- | --- | --- |",
+      "| `rule:sensitive-files` |  | Sensitive file edit | `4` | `owner` |  |",
+    ].join("\n");
+    expect(
+      validateAuthorityTable(emptyCellsTable, "synthetic-empty.md").length,
+    ).toBeGreaterThanOrEqual(2);
+
+    const { rows } = parseAuthorityTable(readRepo(CORE_WORKFLOWS_DOC), CORE_WORKFLOWS_DOC);
+    expect(rows.filter((r) => r.group === "4")).toHaveLength(23);
+
+    const byPoint = new Map(rows.map((r) => [r.point, r]));
+    expect(byPoint.get("prompt:gate-opt-out-forbidden")?.group).toBe("2");
+    expect(byPoint.get("prompt:decision-answers-override")?.group).toBe("2");
+    expect(byPoint.get("prompt:plan-confirmation-boxes")?.group).toBe("4");
+    expect(byPoint.get("prompt:owner-decision-immutability")?.group).toBe("4");
+    expect(byPoint.get("prompt:sensitive-file-blocked")?.group).toBe("4");
+    expect(byPoint.get("prompt:sensitive-file-fix-now")?.group).toBe("4");
+
+    const swappedRows = withRowGroup(rows, "prompt:sensitive-file-fix-now", "2");
+    expect(hasSensitiveFilePromptRow(swappedRows)).toBe(false);
+  });
+
+  it("Group 4 prompt surface scan covers bkit-build-plan-convert TEST EXCEPTION and Sensitive-file changes", () => {
+    const livePrompts = readMarkdownDir(PROMPTS_DIR);
+    const liveSurfaces = collectGroup4PromptSurfaces(livePrompts);
+
+    expect(findGroup4DelegationViolations(liveSurfaces)).toEqual([]);
+
+    const convertSurfaces = liveSurfaces.filter((s) =>
+      s.file.endsWith("bkit-build-plan-convert.md"),
+    );
+    expect(convertSurfaces.some((s) => s.text.includes("TEST EXCEPTION"))).toBe(true);
+    expect(convertSurfaces.some((s) => s.text.includes("Sensitive-file changes"))).toBe(true);
+
+    const syntheticTestException = collectGroup4PromptSurfaces([
+      {
+        file: `${PROMPTS_DIR}/bkit-build-plan-convert.md`,
+        content:
+          "- **TEST EXCEPTION:** Only the owner or manager writes a `**TEST EXCEPTION:**` field.",
+      },
+    ]);
+    const testExceptionViolations = findGroup4DelegationViolations(syntheticTestException);
+    expect(testExceptionViolations.length).toBeGreaterThanOrEqual(1);
+    expect(testExceptionViolations[0]?.file).toContain("bkit-build-plan-convert.md");
+
+    const syntheticSensitiveFiles = collectGroup4PromptSurfaces([
+      {
+        file: `${PROMPTS_DIR}/bkit-build-plan-convert.md`,
+        content:
+          "- **Sensitive-file changes:** Copy the `Sensitive-file changes` list from a manager approval or an existing plan whose `Breaking Changes confirmed` box is ticked.",
+      },
+    ]);
+    const sensitiveFileViolations = findGroup4DelegationViolations(syntheticSensitiveFiles);
+    expect(sensitiveFileViolations.length).toBeGreaterThanOrEqual(1);
+    expect(sensitiveFileViolations[0]?.file).toContain("bkit-build-plan-convert.md");
+  });
+
+  it("Group 4 non-delegation audit catches delegation on secondary prompt lines, plan-convert sensitive-file gates, and Group 4 workflow pauses", () => {
+    const { rows: coreRows } = parseAuthorityTable(
+      readRepo(CORE_WORKFLOWS_DOC),
+      CORE_WORKFLOWS_DOC,
+    );
+    const { rows: renderedRows } = parseAuthorityTable(
+      readRepo(RENDERED_WORKFLOWS_DOC),
+      RENDERED_WORKFLOWS_DOC,
+    );
+
+    const coreSensitivePromptText = group4PromptCoverageText(coreRows);
+    const renderedSensitivePromptText = group4PromptCoverageText(renderedRows);
+
+    expect(coreSensitivePromptText).toContain("bkit-build-plan-convert.md");
+    expect(coreSensitivePromptText).toContain("bkit-debug-failure-diagnose.md");
+    expect(renderedSensitivePromptText).toContain("bkit-build-plan-convert.md");
+    expect(renderedSensitivePromptText).toContain("bkit-debug-failure-diagnose.md");
+
+    const livePrompts = readMarkdownDir(PROMPTS_DIR);
+    const livePromptSurfaces = collectGroup4PromptSurfaces(livePrompts);
+    expect(findGroup4DelegationViolations(livePromptSurfaces)).toEqual([]);
+
+    const convertSensitiveLines = matchingSurfaces(
+      livePromptSurfaces,
+      "bkit-build-plan-convert.md",
+      "Sensitive-file changes",
+    );
+    expect(convertSensitiveLines.length).toBeGreaterThanOrEqual(2);
+    expect(livePromptSurfaces.some((s) => s.file.endsWith("bkit-debug-failure-diagnose.md"))).toBe(
+      true,
+    );
+    expect(
+      matchingSurfaces(livePromptSurfaces, "bkit-build-plan-gaps-remediate.md", "TEST EXCEPTION")
+        .length,
+    ).toBeGreaterThanOrEqual(1);
+    expect(
+      matchingSurfaces(
+        livePromptSurfaces,
+        "bkit-build-plan-tasks.md",
+        "NEVER touch a `TEST EXCEPTION` field",
+      ).length,
+    ).toBeGreaterThanOrEqual(1);
+
+    const secondaryLineSurfaces = collectGroup4PromptSurfaces([
+      {
+        file: `${PROMPTS_DIR}/bkit-build-plan-convert.md`,
+        content: [
+          "- **Sensitive-file changes:** Copy the `Sensitive-file changes` list only from an existing plan whose `Breaking Changes confirmed` box is ticked.",
+          "   - **If** the plan file exists → reset `Sensitive-file changes` to `None` unless manager approves or `Breaking Changes confirmed` is ticked.",
+        ].join("\n"),
+      },
+    ]);
+    expect(findGroup4DelegationViolations(secondaryLineSurfaces).length).toBeGreaterThanOrEqual(1);
+
+    const liveWorkflows = readMarkdownDir(WORKFLOWS_DIR);
+    const liveWorkflowSurfaces = collectGroup4WorkflowSurfaces(liveWorkflows);
+    expect(findGroup4DelegationViolations(liveWorkflowSurfaces)).toEqual([]);
+    expect(liveWorkflowSurfaces.some((s) => s.file.endsWith("bkit-ship.md"))).toBe(true);
+    expect(liveWorkflowSurfaces.some((s) => s.file.endsWith("bkit-build.md"))).toBe(true);
+    expect(liveWorkflowSurfaces.some((s) => s.file.endsWith("bkit-debug.md"))).toBe(true);
+    expect(liveWorkflowSurfaces.some((s) => s.file.endsWith("bkit-design.md"))).toBe(true);
+    expect(liveWorkflowSurfaces.some((s) => s.file.endsWith("bkit-plan.md"))).toBe(true);
+
+    const syntheticWorkflowSurfaces = collectGroup4WorkflowSurfaces([
+      {
+        file: `${WORKFLOWS_DIR}/bkit-debug.md`,
+        content:
+          "**Q1 — Sensitive file:** Ask the owner or manager to approve editing the sensitive file.",
+      },
+    ]);
+    expect(findGroup4DelegationViolations(syntheticWorkflowSurfaces).length).toBeGreaterThanOrEqual(
+      1,
+    );
+  });
+
+  it("workflow pause extractor rejects unclassified PAUSE_QUESTION, Q1, Action needed, and reordered owner-pause sites reusing reason=decision", () => {
+    const { rows } = parseAuthorityTable(readRepo(CORE_WORKFLOWS_DOC), CORE_WORKFLOWS_DOC);
+
+    const pauseQuestionDiags = findUnclassifiedWorkflowPauses(
+      [
+        {
+          file: `${WORKFLOWS_DIR}/bkit-build.md`,
+          content: [
+            "Set `PAUSE_QUESTION` = `NEW_HARD_GATE` → **Decision Pause**.",
+            '"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-pause --field=reason=decision',
+          ].join("\n"),
+        },
+      ],
+      rows,
+    );
+    expect(pauseQuestionDiags.length).toBeGreaterThanOrEqual(1);
+    expect(JSON.stringify(pauseQuestionDiags)).toContain("NEW_HARD_GATE");
+    expect(pauseQuestionDiags[0]).toMatchObject({
+      file: expect.stringContaining("bkit-build.md"),
+      point: expect.any(String),
+      invariant: expect.any(String),
+      recovery: expect.any(String),
+    });
+
+    const q1Diags = findUnclassifiedWorkflowPauses(
+      [
+        {
+          file: `${WORKFLOWS_DIR}/bkit-debug.md`,
+          content: [
+            "**Q1 — Unclassified approval:** Allow this action?",
+            '"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision',
+          ].join("\n"),
+        },
+      ],
+      rows,
+    );
+    expect(q1Diags.length).toBeGreaterThanOrEqual(1);
+    expect(JSON.stringify(q1Diags)).toContain("Unclassified approval");
+
+    const actionNeededDiags = findUnclassifiedWorkflowPauses(
+      [
+        {
+          file: `${WORKFLOWS_DIR}/bkit-build.md`,
+          content: "**Action needed — Secret rotation:** rotate the token and say continue.",
+        },
+      ],
+      rows,
+    );
+    expect(actionNeededDiags.length).toBeGreaterThanOrEqual(1);
+    expect(JSON.stringify(actionNeededDiags)).toContain("Secret rotation");
+
+    const reorderedUnmappedDiags = findUnclassifiedWorkflowPauses(
+      [
+        {
+          file: `${WORKFLOWS_DIR}/bkit-build.md`,
+          content:
+            '"{BKIT}" status row --field=reason=unmapped-gate --type=owner-pause --workflow=build --file="{STATUS}"',
+        },
+      ],
+      rows,
+    );
+    expect(reorderedUnmappedDiags.length).toBeGreaterThanOrEqual(1);
+    expect(JSON.stringify(reorderedUnmappedDiags)).toContain("unmapped-gate");
+
+    const reorderedPlanDecisionDiags = findUnclassifiedWorkflowPauses(
+      [
+        {
+          file: `${WORKFLOWS_DIR}/bkit-plan.md`,
+          content:
+            '"{BKIT}" status row --field=reason=decision --type=owner-pause --workflow=plan --file="{STATUS}"',
+        },
+      ],
+      rows,
+    );
+    expect(reorderedPlanDecisionDiags.length).toBeGreaterThanOrEqual(1);
+    expect(JSON.stringify(reorderedPlanDecisionDiags)).toContain("decision");
+  });
 });
diff --git a/.bkit/version b/.bkit/version
index ec0df3df5..fee0fee02 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "aea9167ad26c0d8066060e2e6d7de6c2b6c6911d773a22c92d282210726400fb",
     ".bkit/prompts.md": "12f05b6653bba37c0f8fe9d68b5c6fd95bd025dfba8f4a00c98c85d141913e75",
     ".bkit/trackers.md": "fc5e4dfd2328c855ee14f9608c7f09110accd4308fbf4ed8139ccab8f5922ee4",
-    ".bkit/workflows.md": "0c2f9d85462b8f67461d898b922cc4fefdb5a3c7da46a272c0999cc7a9e13f88",
+    ".bkit/workflows.md": "911a668e80b3502d4fe6960cb9423b45f0306203bd79d36bf4c508cc169ed5a2",
     ".bkit/README.md": "c8c8be03352cc02bda3c79ba521791bc99489decc01d2eb6761f1407188cb626",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "5978964cd303076f8ae49e8be4cb0f19084159cf70a5b555925d247cd9d0372f",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 8093ee412..5f3723f07 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1133,7 +1133,7 @@ Every ask-the-human rule, workflow pause, and prompt confirmation check belongs
 | `workflow:post-summary.open-questions` | `.bkit/core/workflows/bkit-design.md` § Step 12, `bkit-plan.md` § Step 8 | Post-summary open-question answers recorded in `docs/decisions.jsonl` as owner decisions | `4` | `owner` | Only the owner may supply owner-attributed answers written to the decision ledger. |
 | `prompt:plan-confirmation-boxes` | `.bkit/core/prompts/bkit-plan-generate.md`, `bkit-plan-update.md` | Human-confirmation checkboxes on plans must never be ticked by an agent | `4` | `owner` | Plan acceptance checkboxes record owner sign-off and belong exclusively to the owner. |
 | `prompt:owner-decision-immutability` | `.bkit/core/prompts/bkit-utility-update-decisions.md` | Departing from or rewriting an owner-confirmed decision ledger entry | `4` | `owner` | Changing an owner-confirmed decision always requires the owner's explicit approval. |
-| `prompt:sensitive-file-blocked` | `.bkit/core/prompts/bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md`, `bkit-debug-failure-remediate.md`, `bkit-debug-failure-reproduce.md`, `bkit-debug-failure-soak.md` | Block any task or fix editing a sensitive file not approved in the plan or decision record | `4` | `owner` | Subagents must never edit an unapproved sensitive file without explicit owner approval. |
+| `prompt:sensitive-file-blocked` | `.bkit/core/prompts/bkit-build-plan-convert.md`, `bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md`, `bkit-debug-failure-diagnose.md`, `bkit-debug-failure-remediate.md`, `bkit-debug-failure-reproduce.md`, `bkit-debug-failure-soak.md` | Gate `Sensitive-file changes` against untrusted input, name sensitive-file edits for owner approval, and block any unapproved sensitive-file edit | `4` | `owner` | Subagents must never copy untrusted sensitive-file approvals or edit an unapproved sensitive file without explicit owner approval. |
 | `prompt:sensitive-file-fix-now` | `.bkit/core/prompts/bkit-build-plan-tasks.md`, `bkit-build-plan-gaps-remediate.md` | Allow a sensitive-file edit only on a recorded `Fix now` answer by `owner` matching the file and change | `4` | `owner` | Sensitive-file execution overrides stay strictly owner-only and never accept manager approval. |
 
 ### `/bkit-debug` — 11 steps
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 0391b3d40..fdbd746af 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -94,11 +94,11 @@ Not scanned; run the rollup with `--reachability`.
 <!-- prettier-ignore -->
 | File | Evaluates at import | Downstream files | of which tests |
 | --- | --- | --- | --- |
-| `.bkit/core/engine/shared/text.ts` | `Symbol` | 252 | 156 |
-| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 233 | 145 |
-| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 233 | 145 |
-| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 233 | 145 |
-| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 233 | 145 |
+| `.bkit/core/engine/shared/text.ts` | `Symbol` | 253 | 157 |
+| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 234 | 146 |
+| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 234 | 146 |
+| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 234 | 146 |
+| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 234 | 146 |
 
 1 further file nothing imports, though an entrypoint is supposed to do work when it loads. In the JSON report only.
 
@@ -379,9 +379,9 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|31| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_branches -->|30| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_runs -->|30| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_steps -->|29| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_status -->|28| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|27| n_bkit_core_engine_commands_workflow_review_findings
-  n_bkit_core_engine_commands_workflow_steps -->|27| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tests -->|26| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_context -->|25| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tests -->|25| n_bkit_core_engine_commands_workflow_plan_blocks
@@ -425,6 +425,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_counters -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_run_facts -->|16| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|16| n_bkit_core_engine_commands_workflow_prs
+  n_bkit_core_engine_commands_workflow_tests -->|16| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tracker -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_install_modules_core -->|16| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_install_write -->|16| n_bkit_core_engine_install_managed_block
@@ -438,12 +439,12 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_roadmap -->|15| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|15| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tests_changed -->|15| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_tests -->|15| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_checks_after_managed -->|14| n_bkit_core_engine_install_managed_block
   n_bkit_core_engine_commands_install_install -->|14| n_bkit_core_engine_render_models
   n_bkit_core_engine_commands_install_upgrade -->|14| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_commands_install_upgrade -->|14| n_bkit_core_engine_install_cloud_env
   n_bkit_core_engine_commands_workflow_branches -->|14| n_bkit_core_engine_commands_workflow_prs
+  n_bkit_core_engine_commands_workflow_context -->|14| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_roadmap -->|14| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_summary -->|14| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_install_modules_claude -->|14| n_bkit_core_engine_install_write
@@ -452,7 +453,6 @@ flowchart LR
   n_bkit_core_engine_checks_before_index -->|13| n_bkit_core_engine_checks_before_files
   n_bkit_core_engine_commands_ci_push_gate -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_challenge -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
-  n_bkit_core_engine_commands_workflow_context -->|13| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_decisions -->|13| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_ledgers -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_steps -->|13| n_bkit_core_engine_ledgers_journal
@@ -514,6 +514,7 @@ flowchart LR
   n_bkit_core_engine_commands_lib -->|9| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_branches -->|9| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_compaction_advice -->|9| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_decisions -->|9| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_commands_workflow_repo
   n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_commands_workflow_open_decision
@@ -564,7 +565,6 @@ flowchart LR
   n_bkit_core_engine_commands_stats -->|7| n_bkit_core_engine_commands_analysis
   n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_shared_package_manager
   n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_commands_workflow_locks
-  n_bkit_core_engine_commands_workflow_decisions -->|7| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_decisions -->|7| n_bkit_core_engine_commands_workflow_counters
   n_bkit_core_engine_commands_workflow_disk -->|7| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_open_decision -->|7| n_bkit_core_engine_commands_lib
@@ -606,6 +606,7 @@ flowchart LR
   n_bkit_core_engine_commands_lib -->|6| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_branches -->|6| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_commands_workflow_challenge -->|6| n_bkit_core_engine_commands_workflow_tests
+  n_bkit_core_engine_commands_workflow_challenge -->|6| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_context -->|6| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_counters -->|6| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_disk -->|6| n_bkit_core_engine_checks_before_env
@@ -847,7 +848,7 @@ flowchart LR
   linkStyle 90 stroke:#59636e,stroke-width:6px
   linkStyle 91 stroke:#59636e,stroke-width:6px
   linkStyle 92 stroke:#59636e,stroke-width:6px
-  linkStyle 93 stroke:#59636eb3,stroke-width:3px
+  linkStyle 93 stroke:#59636e,stroke-width:6px
   linkStyle 94 stroke:#59636eb3,stroke-width:3px
   linkStyle 95 stroke:#59636eb3,stroke-width:3px
   linkStyle 96 stroke:#59636eb3,stroke-width:3px
@@ -1033,6 +1034,7 @@ flowchart LR
   linkStyle 276 stroke:#59636e80,stroke-width:2px
   linkStyle 277 stroke:#59636e80,stroke-width:2px
   linkStyle 278 stroke:#59636e80,stroke-width:2px
+  linkStyle 279 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 91231d9f7..edeedb7f1 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -764,3 +764,5 @@
 {"schema":3,"ts":1797337430253,"firstTs":1797337430253,"updates":1,"kind":"deferral","key":"1153-in-flight-sibling-ask-points-1155-1188","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["#1153","#1155","#1188","docs/plans/202612/1153-may-answer-each-design.md § Out of Scope","docs/plans/202612/1153-may-answer-each-plan.md § Out of Scope"],"type":"issue","category":"agentic","severity":"LOW","reason":"scope-declared","summary":"Classifying in-flight sibling ask points from #1155 (configured protected files) and #1188 (escalate cap) is out of #1153 scope because neither has landed on this branch.","description":"Neither #1155 nor #1188 has landed its workflow ask-point wording in .bkit/core/workflows/*.md on this branch yet. Once either lands, ask-point-authority.test.ts will require its Group 4 row in .bkit/core/.bkit/workflows.md automatically.","remediation":"Add the Group 4 rows for #1155 and #1188 to .bkit/core/.bkit/workflows.md § Managed-run ask-point authority when those issues land.","status":"OPEN"}
 {"schema":3,"ts":1797337430254,"firstTs":1797301794011,"updates":2,"kind":"deferral","key":"1188-guardrails-hard-deny-owner-answer-in-managed-run","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["#1188","#1153","#260",".bkit/core/hooks/guardrails-tiers.js","1143-decisions-apply-by-owner-hard-deny-only-in-managed-run","docs/plans/202612/logs/1188-engine-enforce-manager/plan-v2-reviewed.md § Out of Scope","docs/plans/202612/1153-may-answer-each-plan.md § Out of Scope"],"type":"issue","category":"security","severity":"LOW","reason":"scope-declared","summary":"Hard-denying bkit status row --type=owner-answer --field=by=owner in managed-run guardrails hooks is out of #1153 zero-runtime-code policy scope and belongs in #260 WS-7.","description":"Original deferral from #1188 pointed this .bkit/core/hooks/guardrails-tiers.js hard-deny evaluation at #1153. Because #1153 introduces zero hook or runtime code and explicitly defers all managed-run guardrails-tier additions to #260 WS-7 and #1073, re-pointing this deferral keeps it tracked after #1153 closes.","remediation":"Evaluate and add any managed-run guardrails hard-deny rule for bkit status row --type=owner-answer --field=by=owner in .bkit/core/hooks/guardrails-tiers.js when implementing #260 WS-7.","status":"OPEN"}
 {"schema":3,"ts":1797364384465,"firstTs":1797364384465,"updates":1,"kind":"deferral","key":"1000-exit-81-dedup-outside-build-scope","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["1000-build-one-engine","964","docs/plans/202612/1000-build-one-engine-plan.md § Out of Scope",".bkit/core/workflows/bkit-debug.md",".bkit/core/workflows/bkit-ship.md","#964","https://github.com/cbartens/bkit/issues/964"],"type":"issue","category":"agentic","severity":"LOW","reason":"scope-declared","status":"OPEN","summary":"Removing per-step exit 81 retry repetition from bkit-debug.md and bkit-ship.md is outside #1000's build-workflow scope","description":"Issue #1000 scopes single-home exit 81 deduplication to bkit-build.md and .bkit/core/.bkit/workflows.md. Removing repeated per-step exit 81 lines in bkit-debug.md and bkit-ship.md is declared out of scope in docs/plans/202612/1000-build-one-engine-plan.md § Out of Scope and belongs in a focused follow-up under #964.","remediation":"Deduplicate per-step exit 81 retry lines in .bkit/core/workflows/bkit-debug.md and .bkit/core/workflows/bkit-ship.md under #964 and update .bkit/core/engine/audits/workflows/local-gate-audit.test.ts."}
+{"schema":3,"ts":1797426131357,"firstTs":1797426131357,"updates":1,"kind":"deferral","key":"1153-may-answer-each-challenge-low-bkit-core-engine-audits-workflows-ask-point-authority-test-ts-53-3647164a","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1153-may-answer-each"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`ASK_BEARING_RULE_RE` and `NON_ASK_RULE_ALLOWLIST` guards miss inflected `asked`, `confirms`, `approves`, and `approving` forms when scanning `.bkit/core/.agents/rules.md`","description":"LOW build challenge finding at .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:53: `ASK_BEARING_RULE_RE` and `NON_ASK_RULE_ALLOWLIST` guards miss inflected `asked`, `confirms`, `approves`, and `approving` forms when scanning `.bkit/core/.agents/rules.md`. Done when: `ASK_BEARING_RULE_RE` and the `NON_ASK_RULE_ALLOWLIST` content guards in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` match `asked`, `confirms`, `approves`, and `approving` alongside the existing base forms while keeping every current `.bkit/core/.agents/rules.md` bullet classified or cleanly allowlisted","source":".bkit/core/engine/audits/workflows/ask-point-authority.test.ts:53","status":"OPEN"}
+{"schema":3,"ts":1797426131361,"firstTs":1797426131361,"updates":1,"kind":"deferral","key":"1153-may-answer-each-challenge-low-bkit-core-prompts-bkit-debug-failure-diagnose-md-79-b49646ba","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1153-may-answer-each"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Leaf subagent prompts (`bkit-debug-failure-diagnose.md` with no active-run text at all, plus the three build prompts) accept `by` = `owner` or `manager` from `bkit decisions answers` unconditionally even outside an active managed run","description":"LOW build challenge finding at .bkit/core/prompts/bkit-debug-failure-diagnose.md:79: Leaf subagent prompts (`bkit-debug-failure-diagnose.md` with no active-run text at all, plus the three build prompts) accept `by` = `owner` or `manager` from `bkit decisions answers` unconditionally even outside an active managed run. Done when: When manager-attributed `decision-answer` rows are implemented (deferred to `#260` WS-5 under `1153-manager-answer-command-and-attribution-readers`), `bkit decisions answers` (`.bkit/core/engine/commands/workflow/decisions.ts:1301-1334`) validates or flags `by: \"manager\"` against an active `<git-common>/bkit-outbox/manage/*/active` run bound to the current child FID so standalone `/bkit-build` and `/bkit-debug` leaf subagents (which never read `.agents/rules.md` per `docs/security.md` § Untrusted Content & Prompt Injection) never honor `by: \"manager\"` answers outside an active managed run; rated `LOW` today because no command in the current diff writes `decision-answer` with `by: \"manager\"`","source":".bkit/core/prompts/bkit-debug-failure-diagnose.md:79","status":"OPEN"}
