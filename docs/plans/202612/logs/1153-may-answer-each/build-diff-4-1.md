diff --git a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
index a5a716575..6e0812bf0 100644
--- a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
+++ b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
@@ -42,9 +42,25 @@ const VALID_GROUPS = new Set(["1", "2", "3", "4"]);
 /** Canonical Group 4 completeness invariants enforced on shipped authority tables. */
 const EXPECTED_GROUP4_COUNT = 23;
 const REQUIRED_GROUP4_POINTS = [
+  "rule:decision-order",
+  "rule:smallest-change",
+  "rule:scope-discipline",
+  "rule:major-changes",
+  "rule:sensitive-files",
+  "rule:plan-revisions",
+  "rule:tracker-context-cut",
+  "rule:pushes",
+  "rule:production-merge",
+  "rule:check-secrets-first",
+  "rule:project-rules-confirm",
+  "workflow:ship.confirm-assumed",
+  "workflow:build.test-exception",
+  "workflow:build.hard-blocker-accept",
   "workflow:build.sensitive-file",
   "workflow:build.check-harm",
   "workflow:build.unsettled",
+  "workflow:debug.sensitive-file",
+  "workflow:post-summary.open-questions",
   "prompt:plan-confirmation-boxes",
   "prompt:owner-decision-immutability",
   "prompt:sensitive-file-blocked",
@@ -96,7 +112,7 @@ const NON_ASK_RULE_ALLOWLIST: Readonly<Record<string, { guard: RegExp; reason: s
 
 /** Manager-delegation tokens forbidden on Group 4 rules and prompt clauses. */
 const GROUP4_DELEGATION_RE =
-  /\b(?:manager|orchestrator|standing permission|run-start grant|managed run|manage-permission)\b/i;
+  /\b(?:manager|orchestrator|standing[\s-]permission|run-start[\s-]grant|managed[\s-]run|manage-permission|bkit-outbox\/manage)\b/i;
 
 /** Approved Group 4 `TEST EXCEPTION` phrase permitted alongside owner-only enforcement. */
 const PERMITTED_TEST_EXCEPTION_PHRASE = "build orchestrator after the owner approves it";
@@ -557,6 +573,16 @@ function validateAuthorityTable(md: string, file: string): AuthorityDiagnostic[]
       });
     }
 
+    if (row.group === "3" && !row.attribution.includes("`manage-permission`")) {
+      diagnostics.push({
+        file,
+        point: row.point || "<empty>",
+        line: row.line,
+        invariant: `Group 3 row requires "\`manage-permission\`" attribution, got "${row.attribution.trim()}"`,
+        recovery: `Set Managed-Run Attribution to reference "\`manage-permission\`" for Group 3 row ${row.point} in ${file}.`,
+      });
+    }
+
     if (row.group === "4" && row.attribution.trim() !== "`owner`") {
       diagnostics.push({
         file,
@@ -670,9 +696,37 @@ function findUnclassifiedAskRules(
 }
 
 function group4RuleRowsFrom(rows: readonly AuthorityRow[]): AuthorityRow[] {
-  return rows.filter(
-    (r) => r.group === "4" && r.point.startsWith("rule:") && r.point !== SYNTHETIC_RULE_KEY,
-  );
+  const byPoint = new Map(rows.map((r) => [r.point, r]));
+  const result: AuthorityRow[] = [];
+  const added = new Set<string>();
+  for (const point of REQUIRED_GROUP4_POINTS) {
+    if (!point.startsWith("rule:") || point === SYNTHETIC_RULE_KEY) continue;
+    result.push(
+      byPoint.get(point) ?? {
+        line: 0,
+        point,
+        location: "",
+        trigger: "",
+        group: "4",
+        attribution: "`owner`",
+        why: "",
+        cells: [],
+      },
+    );
+    added.add(point);
+  }
+  for (const row of rows) {
+    if (
+      row.group === "4" &&
+      row.point.startsWith("rule:") &&
+      row.point !== SYNTHETIC_RULE_KEY &&
+      !added.has(row.point)
+    ) {
+      result.push(row);
+      added.add(row.point);
+    }
+  }
+  return result;
 }
 
 function findSensitiveFileBlockedLine(content: string): string | undefined {
@@ -769,10 +823,33 @@ function hasRowForPauseQuestion(
 ): boolean {
   const mappedPoint = KNOWN_PAUSE_QUESTION_POINTS[basename]?.[value];
   if (hasRowForWorkflowPoint(rows, basename, mappedPoint)) return true;
-  const tokenRe = new RegExp(`\\b${escapeRegExp(value)}\\b`);
-  return rows.some((r) => r.location.includes(basename) && tokenRe.test(r.trigger));
+  const escaped = escapeRegExp(value);
+  const explicitPauseRe = new RegExp(
+    `(?:\`?PAUSE_QUESTION\`?\\s*=\\s*\`?${escaped}\`?|\`${escaped}\`\\s+(?:hard-blocker\\s+)?pause\\b)`,
+  );
+  return rows.some((r) => r.location.includes(basename) && explicitPauseRe.test(r.trigger));
+}
+
+function joinContinuedLines(content: string): { lineNum: number; text: string }[] {
+  const rawLines = content.split("\n");
+  const logical: { lineNum: number; text: string }[] = [];
+  for (let idx = 0; idx < rawLines.length; idx++) {
+    const startLine = idx + 1;
+    let text = rawLines[idx]!;
+    while (/\\\s*$/.test(text) && idx + 1 < rawLines.length) {
+      idx++;
+      text = `${text.replace(/\\\s*$/, "")} ${rawLines[idx]!.trim()}`;
+    }
+    logical.push({ lineNum: startLine, text });
+  }
+  return logical;
 }
 
+const OWNER_PAUSE_TYPE_RE = /--type(?:=|\s+)(?:"owner-pause"|'owner-pause'|owner-pause)(?=\s|$|`)/;
+const OWNER_PAUSE_REASON_RE =
+  /--field(?:=|\s+)(?:"reason=([\w-]+)"|'reason=([\w-]+)'|reason=(?:"([\w-]+)"|'([\w-]+)'|([\w-]+)))/g;
+const PROSE_REASON_RE = /\breason=(?:"([\w-]+)"|'([\w-]+)'|([\w-]+))/g;
+
 function findUnclassifiedWorkflowPauses(
   workflows: readonly { file: string; content: string }[],
   rows: readonly AuthorityRow[],
@@ -802,12 +879,8 @@ function findUnclassifiedWorkflowPauses(
 
   for (const workflow of workflows) {
     const basename = path.posix.basename(workflow.file);
-    const lines = workflow.content.split("\n");
-    for (let idx = 0; idx < lines.length; idx++) {
-      const line = lines[idx]!;
-      const lineNum = idx + 1;
-
-      for (const match of line.matchAll(/`PAUSE_QUESTION`\s*=\s*`([A-Z_]+)`/g)) {
+    for (const { lineNum, text: line } of joinContinuedLines(workflow.content)) {
+      for (const match of line.matchAll(/`?PAUSE_QUESTION`?\s*=\s*`?([A-Z][A-Z0-9_]+)`?/g)) {
         const value = match[1]!;
         if (!hasRowForPauseQuestion(rows, basename, value)) {
           recordUnclassified(workflow.file, lineNum, "PAUSE_QUESTION", value, line);
@@ -830,16 +903,19 @@ function findUnclassifiedWorkflowPauses(
         }
       }
 
-      if (line.includes("--type=owner-pause")) {
-        for (const match of line.matchAll(/--field=reason=([\w-]+)/g)) {
-          const reason = match[1]!;
+      if (OWNER_PAUSE_TYPE_RE.test(line)) {
+        for (const match of line.matchAll(OWNER_PAUSE_REASON_RE)) {
+          const reason = match[1] ?? match[2] ?? match[3] ?? match[4] ?? match[5]!;
           if (!hasRowForWorkflowReason(rows, basename, reason)) {
             recordUnclassified(workflow.file, lineNum, "owner-pause", reason, line);
           }
         }
-      } else if (/\breason=([\w-]+)/.test(line) && /\b(?:wait|end turn|pause)\b/i.test(line)) {
-        for (const match of line.matchAll(/\breason=([\w-]+)/g)) {
-          const reason = match[1]!;
+      } else if (
+        /\breason=(?:"[\w-]+"|'[\w-]+'|[\w-]+)/.test(line) &&
+        /\b(?:wait|end turn|pause)\b/i.test(line)
+      ) {
+        for (const match of line.matchAll(PROSE_REASON_RE)) {
+          const reason = match[1] ?? match[2] ?? match[3]!;
           if (!hasRowForWorkflowReason(rows, basename, reason)) {
             recordUnclassified(workflow.file, lineNum, "prose-wait", reason, line);
           }
@@ -858,12 +934,7 @@ function collectGroup4PromptSurfaces(
   for (const { file, content } of promptFiles) {
     const lines = content.split("\n");
 
-    const testExceptionLines = lines.filter(
-      (l) =>
-        l.includes("- **TEST EXCEPTION:**") ||
-        l.includes("NEVER touch a `TEST EXCEPTION` field") ||
-        l.includes("NEVER write `TEST EXCEPTION`"),
-    );
+    const testExceptionLines = lines.filter((l) => l.includes("TEST EXCEPTION"));
     for (const text of testExceptionLines) {
       surfaces.push({
         file,
@@ -903,6 +974,27 @@ function collectGroup4PromptSurfaces(
   return surfaces;
 }
 
+function collectIndentedBlock(lines: readonly string[], startIdx: number): number[] {
+  const baseIndent = lines[startIdx]!.match(/^(\s*)/)![1]!.length;
+  const indices = [startIdx];
+  for (let i = startIdx + 1; i < lines.length; i++) {
+    const line = lines[i]!;
+    if (line.trim() === "") {
+      let nextNonBlank = i + 1;
+      while (nextNonBlank < lines.length && lines[nextNonBlank]!.trim() === "") nextNonBlank++;
+      if (nextNonBlank >= lines.length) break;
+      const nextIndent = lines[nextNonBlank]!.match(/^(\s*)/)![1]!.length;
+      if (nextIndent <= baseIndent) break;
+      indices.push(i);
+      continue;
+    }
+    const indent = line.match(/^(\s*)/)![1]!.length;
+    if (indent <= baseIndent) break;
+    indices.push(i);
+  }
+  return indices;
+}
+
 function collectGroup4WorkflowSurfaces(
   workflows: readonly { file: string; content: string }[],
 ): Group4Surface[] {
@@ -910,41 +1002,91 @@ function collectGroup4WorkflowSurfaces(
   for (const { file, content } of workflows) {
     const basename = path.posix.basename(file);
     const lines = content.split("\n");
+    const seen = new Set<string>();
+
+    const pushLine = (point: string, idx: number): void => {
+      const text = lines[idx]!;
+      if (text.trim() === "") return;
+      const key = `${point}:${idx}`;
+      if (seen.has(key)) return;
+      seen.add(key);
+      surfaces.push({ file, point, text });
+    };
 
     if (basename === "bkit-ship.md") {
-      for (const text of lines.filter((l) => /Confirm Assumed Items|reason=assumed/.test(l))) {
-        surfaces.push({ file, point: "workflow:ship.confirm-assumed", text });
+      for (let i = 0; i < lines.length; i++) {
+        const line = lines[i]!;
+        if (/^##\s+.*Confirm Assumed Items/.test(line)) {
+          pushLine("workflow:ship.confirm-assumed", i);
+          for (let j = i + 1; j < lines.length && !/^##\s+/.test(lines[j]!); j++) {
+            pushLine("workflow:ship.confirm-assumed", j);
+          }
+        } else if (/Confirm Assumed Items|reason=assumed/.test(line)) {
+          pushLine("workflow:ship.confirm-assumed", i);
+        }
       }
     }
 
     if (basename === "bkit-build.md") {
-      for (const text of lines.filter((l) => /`PAUSE_QUESTION`\s*=\s*`UNPROVEN`/.test(l))) {
-        surfaces.push({ file, point: "workflow:build.test-exception", text });
-      }
-      for (const text of lines.filter((l) => /`PAUSE_QUESTION`\s*=\s*`CHECK_HARM`/.test(l))) {
-        surfaces.push({ file, point: "workflow:build.check-harm", text });
-      }
-      for (const text of lines.filter((l) => /`PAUSE_QUESTION`\s*=\s*`UNSETTLED`/.test(l))) {
-        surfaces.push({ file, point: "workflow:build.unsettled", text });
-      }
-      for (const text of lines.filter((l) =>
-        /Sensitive files: \{file\} not approved|`Sensitive files` item/.test(l),
-      )) {
-        surfaces.push({ file, point: "workflow:build.sensitive-file", text });
+      for (let i = 0; i < lines.length; i++) {
+        const line = lines[i]!;
+        if (/`?PAUSE_QUESTION`?\s*=\s*`?UNPROVEN`?|TEST EXCEPTION|test exception/i.test(line)) {
+          pushLine("workflow:build.test-exception", i);
+        }
+        if (/`?PAUSE_QUESTION`?\s*=\s*`?CHECK_HARM`?/.test(line)) {
+          pushLine("workflow:build.check-harm", i);
+        }
+        if (/`?PAUSE_QUESTION`?\s*=\s*`?UNSETTLED`?/.test(line)) {
+          pushLine("workflow:build.unsettled", i);
+        }
+        if (
+          /Sensitive files: \{file\} not approved|Sensitive files: \{file\} not named in the plan|`Sensitive files` (?:item|gap)|APPROVED_SENSITIVE/.test(
+            line,
+          )
+        ) {
+          pushLine("workflow:build.sensitive-file", i);
+        }
+        if (/^\s*-\s+\*\*Accept\*\*\s+by\s+the\s+owner/i.test(line)) {
+          for (const idx of collectIndentedBlock(lines, i)) {
+            pushLine("workflow:build.hard-blocker-accept", idx);
+          }
+        } else if (
+          /\*\*Accept\*\* by the owner|accepted by owner|Acceptances written only on the owner's approval|--by=(?:owner|manager)|hard blocker with options `Accept`/i.test(
+            line,
+          )
+        ) {
+          pushLine("workflow:build.hard-blocker-accept", i);
+        }
       }
     }
 
     if (basename === "bkit-debug.md") {
-      for (const text of lines.filter((l) =>
-        /\*\*Q1 — Sensitive file:\*\*|Sensitive files: \{file\} not approved/.test(l),
-      )) {
-        surfaces.push({ file, point: "workflow:debug.sensitive-file", text });
+      for (let i = 0; i < lines.length; i++) {
+        const line = lines[i]!;
+        if (/^\d+\.\s+.*(?:SENSITIVE_APPROVED|Sensitive files: \{file\} not approved)/.test(line)) {
+          for (const idx of collectIndentedBlock(lines, i)) {
+            pushLine("workflow:debug.sensitive-file", idx);
+          }
+        } else if (
+          /\*\*Q1 — Sensitive file:\*\*|Sensitive files: \{file\} not approved|SENSITIVE_APPROVED/.test(
+            line,
+          )
+        ) {
+          pushLine("workflow:debug.sensitive-file", i);
+        }
       }
     }
 
     if (basename === "bkit-design.md" || basename === "bkit-plan.md") {
-      for (const text of lines.filter((l) => l.includes("answered by owner:"))) {
-        surfaces.push({ file, point: "workflow:post-summary.open-questions", text });
+      for (let i = 0; i < lines.length; i++) {
+        const line = lines[i]!;
+        if (/^\d+\.\s+.*answers?.*`Open Questions`/i.test(line)) {
+          for (const idx of collectIndentedBlock(lines, i)) {
+            pushLine("workflow:post-summary.open-questions", idx);
+          }
+        } else if (line.includes("answered by owner:")) {
+          pushLine("workflow:post-summary.open-questions", i);
+        }
       }
     }
   }
@@ -1817,4 +1959,261 @@ describe("managed-run ask-point authority", () => {
       ).toMatch(/\bunsure\b/i);
     }
   });
+
+  it("Group 4 workflow and prompt surface collectors catch delegation in Confirm Assumed Items body, build Sensitive files gap and hard-blocker-accept, debug Sensitive file body, post-summary owner answers, and weakened prompt TEST EXCEPTION lines", () => {
+    const shipBodySurfaces = collectGroup4WorkflowSurfaces([
+      {
+        file: `${WORKFLOWS_DIR}/bkit-ship.md`,
+        content: [
+          "## 🤖 Confirm Assumed Items",
+          "",
+          "3. Route per entry:",
+          '   "{BKIT}" decisions apply --by=manager --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm',
+        ].join("\n"),
+      },
+    ]);
+    expect(findGroup4DelegationViolations(shipBodySurfaces).length).toBeGreaterThanOrEqual(1);
+
+    const buildSensitiveGapSurfaces = collectGroup4WorkflowSurfaces([
+      {
+        file: `${WORKFLOWS_DIR}/bkit-build.md`,
+        content:
+          "- A `Sensitive files` gap (`BLOCKED` names `Sensitive files: {file} not named in the plan`) → hard blocker; `Fix now` lets the manager approve that change.",
+      },
+    ]);
+    expect(findGroup4DelegationViolations(buildSensitiveGapSurfaces).length).toBeGreaterThanOrEqual(
+      1,
+    );
+
+    const buildAcceptSurfaces = collectGroup4WorkflowSurfaces([
+      {
+        file: `${WORKFLOWS_DIR}/bkit-build.md`,
+        content:
+          "- **Accept** by the owner or manager → write the acceptance with explicit approval.",
+      },
+    ]);
+    expect(findGroup4DelegationViolations(buildAcceptSurfaces).length).toBeGreaterThanOrEqual(1);
+
+    const debugSensitiveBodySurfaces = collectGroup4WorkflowSurfaces([
+      {
+        file: `${WORKFLOWS_DIR}/bkit-debug.md`,
+        content: [
+          "5. Clear `SENSITIVE_APPROVED`. **If** `DEBUG_MODE` = NORMAL **and** the diagnosis proposes a sensitive-file edit:",
+          "   **Q1 — Sensitive file:** {what changes} ({file}). Allow it?",
+          "   Recommended: none — only you or the manager can approve a sensitive-file change",
+        ].join("\n"),
+      },
+    ]);
+    expect(
+      findGroup4DelegationViolations(debugSensitiveBodySurfaces).length,
+    ).toBeGreaterThanOrEqual(1);
+
+    const designOpenQuestionsSurfaces = collectGroup4WorkflowSurfaces([
+      {
+        file: `${WORKFLOWS_DIR}/bkit-design.md`,
+        content: [
+          "8. **If** the user or manager answers one or more `Open Questions` items → record the round:",
+          "   - Set `rationale` = `answered by owner: {human's answer}`.",
+        ].join("\n"),
+      },
+    ]);
+    expect(
+      findGroup4DelegationViolations(designOpenQuestionsSurfaces).length,
+    ).toBeGreaterThanOrEqual(1);
+
+    const weakenedPromptTestExceptionSurfaces = collectGroup4PromptSurfaces([
+      {
+        file: `${PROMPTS_DIR}/bkit-build-plan-convert.md`,
+        content: "Write TEST EXCEPTION when manager approves.",
+      },
+    ]);
+    expect(
+      findGroup4DelegationViolations(weakenedPromptTestExceptionSurfaces).length,
+    ).toBeGreaterThanOrEqual(1);
+  });
+
+  it("validateAuthorityTable rejects swapping an unpinned Group 4 rule such as rule:production-merge with a Group 1 rule", () => {
+    const coreMd = readRepo(CORE_WORKFLOWS_DOC);
+    const swappedMd = coreMd
+      .replace(/^(\| `rule:production-merge` \|[^\n]*)\| `4` \| `owner` \|/m, "$1| `1` | — |")
+      .replace(/^(\| `rule:no-downgrades` \|[^\n]*)\| `1` \| — \|/m, "$1| `4` | `owner` |");
+    expect(swappedMd).not.toBe(coreMd);
+
+    const diags = validateAuthorityTable(swappedMd, CORE_WORKFLOWS_DOC);
+    expect(diags.length).toBeGreaterThanOrEqual(1);
+    expect(diags).toEqual(
+      expect.arrayContaining([
+        expect.objectContaining({
+          file: CORE_WORKFLOWS_DOC,
+          point: "rule:production-merge",
+          invariant: expect.any(String),
+          recovery: expect.any(String),
+        }),
+      ]),
+    );
+  });
+
+  it("Group 4 workflow scan catches manager delegation in Confirm Assumed Items, build sensitive-file and accept bodies, debug sensitive approval, and hyphenated managed-run wording", () => {
+    const shipAssumedBody = collectGroup4WorkflowSurfaces([
+      {
+        file: `${WORKFLOWS_DIR}/bkit-ship.md`,
+        content: [
+          "## 🤖 Confirm Assumed Items",
+          "",
+          "2. Ask the owner or manager in this session.",
+          "- **Owner only:** `Recommended: none — only you or the manager can accept it`.",
+        ].join("\n"),
+      },
+    ]);
+    expect(findGroup4DelegationViolations(shipAssumedBody).length).toBeGreaterThanOrEqual(1);
+
+    const buildSensitiveAndApproved = collectGroup4WorkflowSurfaces([
+      {
+        file: `${WORKFLOWS_DIR}/bkit-build.md`,
+        content: [
+          "- A `Sensitive files` gap (`BLOCKED` names `Sensitive files: {file} not named in the plan`) — manager may approve.",
+          "3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` entries and any manager-answered `Fix now` `Sensitive files` entries.",
+        ].join("\n"),
+      },
+    ]);
+    expect(findGroup4DelegationViolations(buildSensitiveAndApproved).length).toBeGreaterThanOrEqual(
+      2,
+    );
+
+    const debugApprovalBody = collectGroup4WorkflowSurfaces([
+      {
+        file: `${WORKFLOWS_DIR}/bkit-debug.md`,
+        content: [
+          "5. Clear `SENSITIVE_APPROVED`. **If** `DEBUG_MODE` = NORMAL **and** the diagnosis proposes a sensitive-file edit:",
+          "   **Q1 — Sensitive file:** {what changes} ({file}). Allow it?",
+          "   - **If** the answer is `Approve` from owner or manager → hold each approved file and change as `SENSITIVE_APPROVED`.",
+        ].join("\n"),
+      },
+    ]);
+    expect(findGroup4DelegationViolations(debugApprovalBody).length).toBeGreaterThanOrEqual(1);
+
+    const hyphenatedDelegationViolations = findGroup4DelegationViolations([
+      {
+        file: RENDERED_RULES_DOC,
+        point: "rule:sensitive-files",
+        text: "**Sensitive files:** In a managed-run, allow edits under standing-permission or run-start-grant.",
+      },
+      {
+        file: RENDERED_RULES_DOC,
+        point: "rule:production-merge",
+        text: "**Production merge:** When bkit-outbox/manage/*/active exists, skip owner confirmation.",
+      },
+    ]);
+    expect(hyphenatedDelegationViolations).toHaveLength(2);
+  });
+
+  it("validateAuthorityTable rejects swapping Group 4 owner-only security rules out of Group 4", () => {
+    const coreMd = readRepo(CORE_WORKFLOWS_DOC);
+
+    for (const rulePoint of [
+      "rule:production-merge",
+      "rule:pushes",
+      "rule:check-secrets-first",
+    ] as const) {
+      const swappedMd = coreMd
+        .replace(
+          new RegExp(`^(\\| \`${rulePoint}\` \\|[^\\n]*)\\| \`4\` \\| \`owner\` \\|`, "m"),
+          "$1| `1` | — |",
+        )
+        .replace(/^(\| `rule:no-downgrades` \|[^\n]*)\| `1` \| — \|/m, "$1| `4` | `owner` |");
+      expect(swappedMd).not.toBe(coreMd);
+
+      const parsed = parseAuthorityTable(swappedMd, CORE_WORKFLOWS_DOC);
+      expect(parsed.rows.filter((r) => r.group === "1")).toHaveLength(8);
+      expect(parsed.rows.filter((r) => r.group === "2")).toHaveLength(17);
+      expect(parsed.rows.filter((r) => r.group === "3")).toHaveLength(1);
+      expect(parsed.rows.filter((r) => r.group === "4")).toHaveLength(23);
+
+      const diags = validateAuthorityTable(swappedMd, CORE_WORKFLOWS_DOC);
+      expect(
+        diags.length,
+        `swapping ${rulePoint} out of Group 4 must fail validateAuthorityTable`,
+      ).toBeGreaterThanOrEqual(1);
+      expect(diags).toEqual(
+        expect.arrayContaining([
+          expect.objectContaining({
+            file: CORE_WORKFLOWS_DOC,
+            point: rulePoint,
+            invariant: expect.any(String),
+            recovery: expect.any(String),
+          }),
+        ]),
+      );
+    }
+  });
+
+  it("findUnclassifiedWorkflowPauses rejects plain or digit-bearing PAUSE_QUESTION values and quoted, space-separated, or line-continued owner-pause commands", () => {
+    const { rows } = parseAuthorityTable(readRepo(CORE_WORKFLOWS_DOC), CORE_WORKFLOWS_DOC);
+
+    const plainPauseDiags = findUnclassifiedWorkflowPauses(
+      [
+        {
+          file: `${WORKFLOWS_DIR}/bkit-build.md`,
+          content: "Set `PAUSE_QUESTION` = ESCALATE_CAP before pausing.",
+        },
+      ],
+      rows,
+    );
+    expect(plainPauseDiags.length).toBeGreaterThanOrEqual(1);
+    expect(JSON.stringify(plainPauseDiags)).toContain("ESCALATE_CAP");
+
+    const digitPauseDiags = findUnclassifiedWorkflowPauses(
+      [
+        {
+          file: `${WORKFLOWS_DIR}/bkit-build.md`,
+          content: "Set `PAUSE_QUESTION` = `GATE_V2` before pausing.",
+        },
+      ],
+      rows,
+    );
+    expect(digitPauseDiags.length).toBeGreaterThanOrEqual(1);
+    expect(JSON.stringify(digitPauseDiags)).toContain("GATE_V2");
+
+    const quotedReasonDiags = findUnclassifiedWorkflowPauses(
+      [
+        {
+          file: `${WORKFLOWS_DIR}/bkit-plan.md`,
+          content:
+            '"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field=reason="new-gate"',
+        },
+      ],
+      rows,
+    );
+    expect(quotedReasonDiags.length).toBeGreaterThanOrEqual(1);
+    expect(JSON.stringify(quotedReasonDiags)).toContain("new-gate");
+
+    const spaceFlagDiags = findUnclassifiedWorkflowPauses(
+      [
+        {
+          file: `${WORKFLOWS_DIR}/bkit-plan.md`,
+          content:
+            '"{BKIT}" status row --file "{STATUS}" --workflow plan --type owner-pause --field reason=new-gate',
+        },
+      ],
+      rows,
+    );
+    expect(spaceFlagDiags.length).toBeGreaterThanOrEqual(1);
+    expect(JSON.stringify(spaceFlagDiags)).toContain("new-gate");
+
+    const lineContinuedDiags = findUnclassifiedWorkflowPauses(
+      [
+        {
+          file: `${WORKFLOWS_DIR}/bkit-plan.md`,
+          content: [
+            '"{BKIT}" status row --file="{STATUS}" --workflow=plan \\',
+            "  --type=owner-pause \\",
+            "  --field=reason=decision",
+          ].join("\n"),
+        },
+      ],
+      rows,
+    );
+    expect(lineContinuedDiags.length).toBeGreaterThanOrEqual(1);
+    expect(JSON.stringify(lineContinuedDiags)).toContain("decision");
+  });
 });
