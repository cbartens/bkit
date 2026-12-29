diff --git a/.bkit/core/engine/commands/workflow/context.ts b/.bkit/core/engine/commands/workflow/context.ts
index 623252244..ba96e7c94 100644
--- a/.bkit/core/engine/commands/workflow/context.ts
+++ b/.bkit/core/engine/commands/workflow/context.ts
@@ -69,6 +69,7 @@ import {
   type PlanTaskBlock,
 } from "./plan-blocks.js";
 import { COMMENT_FILE_OUTPUT, commentFileOf } from "./tracker.js";
+import { readRunPlan } from "./open-decision.js";
 import { EXIT_NO_STATUS, FILE_FLAG, positiveInt, readRuns, str } from "./status.js";
 import { EXIT_COMMIT, writeStepRow } from "./steps.js";
 import { activeRunStart } from "./counters.js";
@@ -142,6 +143,8 @@ export interface PendingCandidateFullReview {
   group: number | null;
   mode: "group" | "holistic";
   input: CandidateFullReview | null;
+  run?: number;
+  plan?: string | null;
 }
 
 function isUntrustedFenceHeader(lines: string[], index: number): boolean {
@@ -153,36 +156,80 @@ function isUntrustedFenceHeader(lines: string[], index: number): boolean {
 }
 
 function untrustedFenceStartLine(lines: string[]): number {
-  let codeFence: string | null = null;
+  const { inCodeFence, untrustedOpen } = classifyCandidateLines(lines);
   for (let i = 0; i < lines.length; i++) {
-    const line = lines[i]!;
-    if (codeFence === null) {
-      if (isUntrustedFenceHeader(lines, i) || line === FENCE_OPEN) return i;
+    if (!inCodeFence[i] && isUntrustedFenceHeader(lines, i)) {
+      const openIndex = i + FENCE_INSTRUCTION_LINES.length;
+      if (untrustedOpen[openIndex]) return i;
     }
-    codeFence = nextFence(line, codeFence);
+    if (untrustedOpen[i]) return i;
   }
   return -1;
 }
 
-/** True for lines inside a markdown code fence or an untrusted-content fence block. */
-function ignoredCandidateLines(lines: string[]): boolean[] {
+const CODE_FENCE_MARK_RE = /^\s*(`{3,}|~{3,})/;
+const CODE_FENCE_CLOSE_RE = /^\s*(`{3,}|~{3,})\s*$/;
+
+interface CandidateLineMasks {
+  inCodeFence: boolean[];
+  inUntrusted: boolean[];
+  untrustedOpen: boolean[];
+  ignored: boolean[];
+}
+
+/** Classify lines inside closed markdown code fences separately from closed untrusted-content fences. */
+function classifyCandidateLines(lines: string[]): CandidateLineMasks {
   const lastUntrustedClose = lines.lastIndexOf(FENCE_CLOSE);
-  let codeFence: string | null = null;
-  let inUntrusted = false;
-  return lines.map((line, index) => {
-    if (inUntrusted) {
-      if (index === lastUntrustedClose) inUntrusted = false;
-      return true;
+  const inCodeFence = lines.map(() => false);
+  const inUntrusted = lines.map(() => false);
+  const untrustedOpen = lines.map(() => false);
+  const ignored = lines.map(() => false);
+  for (let index = 0; index < lines.length; index++) {
+    const line = lines[index]!;
+    if (line === FENCE_OPEN) {
+      if (lastUntrustedClose > index) {
+        untrustedOpen[index] = true;
+        for (let k = index; k <= lastUntrustedClose; k++) {
+          inUntrusted[k] = true;
+          ignored[k] = true;
+        }
+        index = lastUntrustedClose;
+      }
+      continue;
     }
-    if (codeFence === null && line === FENCE_OPEN) {
-      inUntrusted = true;
-      return true;
+    const opened = nextFence(line, null);
+    if (opened !== null) {
+      let closeIndex = -1;
+      for (let j = index + 1; j < lines.length; j++) {
+        const candidate = lines[j]!;
+        if (nextFence(candidate, opened) === null) {
+          closeIndex = j;
+          break;
+        }
+        const innerMark = CODE_FENCE_MARK_RE.exec(candidate)?.[1];
+        if (
+          innerMark !== undefined &&
+          innerMark.startsWith(opened) &&
+          !CODE_FENCE_CLOSE_RE.test(candidate)
+        ) {
+          break;
+        }
+      }
+      if (closeIndex > index) {
+        for (let k = index; k <= closeIndex; k++) {
+          inCodeFence[k] = true;
+          ignored[k] = true;
+        }
+        index = closeIndex;
+      }
     }
-    const next = nextFence(line, codeFence);
-    const fenced = codeFence !== null || next !== null;
-    codeFence = next;
-    return fenced;
-  });
+  }
+  return { inCodeFence, inUntrusted, untrustedOpen, ignored };
+}
+
+/** True for lines inside a closed markdown code fence or a closed untrusted-content fence block. */
+function ignoredCandidateLines(lines: string[]): boolean[] {
+  return classifyCandidateLines(lines).ignored;
 }
 
 function candidateHeadingSections(
@@ -190,24 +237,20 @@ function candidateHeadingSections(
   heading: string,
 ): Array<{ start: number; end: number; json: string | null }> {
   const lines = text.split(/\r?\n/);
-  const ignored = ignoredCandidateLines(lines);
-  const headingRe = new RegExp(`^## ${heading}\\b`);
+  const { ignored, untrustedOpen } = classifyCandidateLines(lines);
+  const headingRe = new RegExp(`^## ${heading}[ \\t]*$`);
   const sections: Array<{ start: number; end: number; json: string | null }> = [];
   for (let i = 0; i < lines.length; i++) {
     if (ignored[i] || !headingRe.test(lines[i]!)) continue;
     let end = lines.length;
     for (let j = i + 1; j < lines.length; j++) {
       if (
-        !ignored[j] &&
-        (/^## /.test(lines[j]!) || isUntrustedFenceHeader(lines, j) || lines[j] === FENCE_OPEN)
+        (!ignored[j] && (/^## /.test(lines[j]!) || isUntrustedFenceHeader(lines, j))) ||
+        untrustedOpen[j]
       ) {
         end = j;
         break;
       }
-      if (ignored[j] && lines[j] === FENCE_OPEN) {
-        end = j;
-        break;
-      }
     }
     let k = i + 1;
     while (k < end && lines[k]!.trim() === "") k++;
@@ -278,18 +321,32 @@ function writeCandidateText(file: string, text: string): void {
   }
 }
 
+function openCodeFenceAtEnd(lines: string[]): string | null {
+  let codeFence: string | null = null;
+  for (const line of lines) {
+    codeFence = nextFence(line, codeFence);
+  }
+  return codeFence;
+}
+
 function writeCandidateSection(file: string, text: string, heading: string, value: object): void {
   const cleaned = withoutCandidateSection(text, heading);
   const block = [`## ${heading}`, "", "```json", JSON.stringify(value, null, 2), "```"].join("\n");
   const cleanedLines = cleaned.split(/\r?\n/);
   const fenceStart = untrustedFenceStartLine(cleanedLines);
   if (fenceStart >= 0) {
-    const before = cleanedLines.slice(0, fenceStart).join("\n").trimEnd();
+    const beforeLines = cleanedLines.slice(0, fenceStart);
+    const openFence = openCodeFenceAtEnd(beforeLines);
+    let before = beforeLines.join("\n").trimEnd();
+    if (openFence !== null) before = `${before}\n${openFence}`;
     const after = cleanedLines.slice(fenceStart).join("\n").trimEnd();
     writeCandidateText(file, `${before ? `${before}\n\n` : ""}${block}\n\n${after}\n`);
     return;
   }
-  writeCandidateText(file, `${cleaned.trimEnd()}\n\n${block}\n`);
+  const openFence = openCodeFenceAtEnd(cleanedLines);
+  let prefix = cleaned.trimEnd();
+  if (openFence !== null) prefix = `${prefix}\n${openFence}`;
+  writeCandidateText(file, `${prefix}\n\n${block}\n`);
 }
 
 const FORBIDDEN_CANDIDATE_PATH_RE = /(?:^|\/)(?:\.env(?:\.|$)|bkit-cloud\.md$)|^\.git(?:\/|$)/;
@@ -371,15 +428,27 @@ function requireContainedCandidatePath(cwd: string, target: string, label: strin
   return resolved;
 }
 
+/** Matches the prompt-permitted leading gap-count line in `## Identified Gaps Log` (same as `steps.ts`). */
+const CANDIDATE_GAP_COUNT_LINE = /^(?:\d+ (?:[\w-]+ ){0,3}gaps?\b|gaps?(?: count)?:\s*\d)/i;
+
 function candidateIdentifiedGaps(text: string): string[] | null {
   const sections = candidateHeadingSections(text, "Identified Gaps Log");
   if (sections.length !== 1) return null;
   const lines = text.split(/\r?\n/);
+  const ignored = ignoredCandidateLines(lines);
   const section = sections[0]!;
-  const body = lines
-    .slice(section.start + 1, section.end)
-    .map((line) => line.trim())
-    .filter(Boolean);
+  const body: string[] = [];
+  let seenFirst = false;
+  for (let i = section.start + 1; i < section.end; i++) {
+    if (ignored[i]) continue;
+    const trimmed = lines[i]!.trim();
+    if (!trimmed) continue;
+    if (!seenFirst) {
+      seenFirst = true;
+      if (CANDIDATE_GAP_COUNT_LINE.test(trimmed.replace(/[*`]/g, "").trim())) continue;
+    }
+    body.push(trimmed);
+  }
   if (body.length === 0) return [];
   if (body.length === 1 && /^(?:-\s*)?none\.?$/i.test(body[0]!)) return [];
   return body;
@@ -574,6 +643,10 @@ export function pendingCandidateFullReviews(
   const runs = readRuns(file);
   const active = lastRun(runs, "build");
   if (active === undefined) return [];
+  const activeRun = runs.filter((run) => run.workflow === "build").length;
+  const activePlanPath = readRunPlan(file)?.file ?? null;
+  const activePlan =
+    activePlanPath !== null ? resolveContainedCandidatePath(cwd, activePlanPath) : null;
   const pending: PendingCandidateFullReview[] = [];
   const seen = new Set<string>();
   const verificationReports = active.steps
@@ -632,7 +705,7 @@ export function pendingCandidateFullReviews(
       value.artifact === artifact &&
       valueStatusFile === file &&
       valueSourceFile === sourceFile &&
-      value.run === runs.filter((run) => run.workflow === "build").length &&
+      value.run === activeRun &&
       value.run === link.run
         ? { ...value, cwd }
         : null;
@@ -640,8 +713,14 @@ export function pendingCandidateFullReviews(
       artifact,
       sourceReport,
       input,
-      group: input?.group ?? (typeof link.group === "number" ? link.group : null),
+      group:
+        input?.group ??
+        (typeof link.group === "number" && Number.isSafeInteger(link.group) && link.group > 0
+          ? link.group
+          : null),
       mode: input?.mode ?? (link.mode === "holistic" ? "holistic" : "group"),
+      run: activeRun,
+      plan: activePlan,
     });
   }
   return pending;
@@ -675,18 +754,32 @@ export function candidateFullCompletionProblem(
       return "pending full review provenance is uncertain; restart full review within the existing allowance";
     const read = readTextFile(reportFile);
     const coverage = read.ok ? readCandidateCoverage(read.text) : null;
+    const expectedPlanFile =
+      typeof pending.plan === "string" ? resolveContainedCandidatePath(cwd, pending.plan) : null;
+    const coveragePlanFile =
+      coverage !== null ? resolveContainedCandidatePath(cwd, coverage.plan) : null;
     if (
       !isGitObjectSha(head) ||
+      !read.ok ||
       coverage === null ||
       coverage.scope !== "full" ||
       coverage.observational ||
       coverage.partial ||
       coverage.retained.length > 0 ||
+      pending.run === undefined ||
+      coverage.run !== pending.run ||
+      expectedPlanFile === null ||
+      coveragePlanFile === null ||
+      coveragePlanFile !== expectedPlanFile ||
       coverage.currentRevision !== head ||
       (attempt !== undefined && coverage.attempt !== attempt)
     )
       return "pending full review provenance is uncertain; restart full review within the existing allowance";
-    const plan = git(cwd, ["show", `${head}:${coverage.plan}`]);
+    const gapProblems = candidateUnresolvedGapProblems(read.text, coverage.unresolved);
+    if (gapProblems.length > 0) return gapProblems[0]!;
+    const realRoot = fs.realpathSync(cwd);
+    const planRel = path.relative(realRoot, expectedPlanFile).split(path.sep).join("/");
+    const plan = git(cwd, ["show", `${head}:${planRel}`]);
     const parsed = parsePlanBlocks(plan ?? "");
     const tasks = parsed.tasks.filter(
       (task) => pending.mode === "holistic" || task.group === targetGroup,
@@ -729,6 +822,7 @@ export function candidateFullCompletionProblem(
       git(cwd, ["merge-base", input.currentRevision, head]) === input.currentRevision);
   if (
     !revisionMatchesHead ||
+    !read.ok ||
     coverage === null ||
     coverage.scope !== "full" ||
     coverage.observational ||
@@ -743,6 +837,8 @@ export function candidateFullCompletionProblem(
     coverage.currentRevision !== head
   )
     return "pending full review coverage identity or revision does not match";
+  const gapProblems = candidateUnresolvedGapProblems(read.text, coverage.unresolved);
+  if (gapProblems.length > 0) return gapProblems[0]!;
   const plan = git(cwd, ["show", `${head}:${input.plan}`]);
   const parsed = parsePlanBlocks(plan ?? "");
   const tasks = parsed.tasks.filter(
@@ -990,13 +1086,32 @@ function candidateDecisionQuestionBlock(text: string, q: number): string | null
   return lines.slice(start, end).join("\n");
 }
 
+function isChallengeDecisionFile(text: string): boolean {
+  const headerLines: string[] = [];
+  for (const line of text.split(/\r?\n/)) {
+    if (line.trim() === "" || /^\*\*Q\d+\b/.test(line)) break;
+    headerLines.push(line.trim());
+  }
+  return headerLines.includes("Question: CHALLENGE") && headerLines.includes("From: challenge");
+}
+
 function candidateAdditionBacked(
   input: CandidateReviewInput,
   task: PlanTaskBlock,
   rows: Record<string, unknown>[],
 ): boolean {
-  const foldedAnswers = new Map<string, Record<string, unknown>>();
-  for (const row of rows) {
+  const firstCountsIndex = new Map<string, number>();
+  for (let i = 0; i < rows.length; i++) {
+    const entry = rows[i]!;
+    if (entry.type !== "decision-counts" || typeof entry.file !== "string") continue;
+    const resolved = resolveContainedCandidatePath(input.cwd, entry.file);
+    if (resolved !== null && !firstCountsIndex.has(resolved)) {
+      firstCountsIndex.set(resolved, i);
+    }
+  }
+  const foldedAnswers = new Map<string, { row: Record<string, unknown>; decisionFile: string }>();
+  for (let i = 0; i < rows.length; i++) {
+    const row = rows[i]!;
     if (
       row.type !== "decision-answer" ||
       typeof row.file !== "string" ||
@@ -1006,26 +1121,29 @@ function candidateAdditionBacked(
     )
       continue;
     const resolved = resolveContainedCandidatePath(input.cwd, row.file);
-    foldedAnswers.set(`${resolved ?? row.file}\0${row.q}`, row);
+    if (resolved === null) continue;
+    const countsIndex = firstCountsIndex.get(resolved);
+    if (countsIndex === undefined || i < countsIndex) continue;
+    foldedAnswers.set(`${resolved}\0${row.q}`, { row, decisionFile: resolved });
   }
-  for (const row of foldedAnswers.values()) {
+  for (const { row, decisionFile } of foldedAnswers.values()) {
+    const validAssumed = row.assumed === undefined || row.assumed === false;
     if (
-      row.assumed !== false ||
+      !validAssumed ||
+      row.rejected === true ||
       row.by !== "owner" ||
-      typeof row.file !== "string" ||
       typeof row.q !== "number" ||
       typeof row.answer !== "string" ||
       !/^Fix now\b/.test(row.answer)
     )
       continue;
-    if (!rows.some((entry) => entry.type === "decision-counts" && entry.file === row.file))
-      continue;
-    const decisionFile = resolveContainedCandidatePath(input.cwd, row.file);
-    if (decisionFile === null) continue;
+    if (row.fixTask !== undefined && row.fixTask !== task.task) continue;
     const decision = readTextFile(decisionFile);
-    if (!decision.ok) continue;
+    if (!decision.ok || !isChallengeDecisionFile(decision.text)) continue;
     const block = candidateDecisionQuestionBlock(decision.text, row.q);
-    if (block === null || !new RegExp(`^Fix task: ${task.task}$`, "m").test(block)) continue;
+    if (block === null) continue;
+    if (row.fixTask === undefined && !new RegExp(`^Fix task: ${task.task}$`, "m").test(block))
+      continue;
     const headerLine = block.split("\n")[0] ?? "";
     const finding = headerLine.match(/\bC\d+-\d+\b/)?.[0] ?? block.match(/\bC\d+-\d+\b/)?.[0];
     if (finding === undefined || !task.text.includes(finding)) continue;
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 590c0ca61..b2dd4775d 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -1005,10 +1005,19 @@ export function readRunPlan(statusFile: string): { file: string; text: string }
   return null;
 }
 
+/** Groups holding an unticked takeover task named by a `build-takeover` row. */
+export function openTakeoverGroups(text: string, statusPath: string): Set<number> {
+  const { named } = takeoverState(statusPath);
+  return new Set(
+    parsePlanBlocks(text)
+      .tasks.filter((t) => !t.done && named.has(t.task))
+      .map((t) => t.group),
+  );
+}
+
 /** Whether any takeover task a `build-takeover` row names is still unticked. */
 export function hasOpenTakeover(text: string, statusPath: string): boolean {
-  const { named } = takeoverState(statusPath);
-  return parsePlanBlocks(text).tasks.some((t) => !t.done && named.has(t.task));
+  return openTakeoverGroups(text, statusPath).size > 0;
 }
 
 /**
diff --git a/.bkit/core/engine/commands/workflow/review.integration.test.ts b/.bkit/core/engine/commands/workflow/review.integration.test.ts
index 0260936a2..4101686a3 100644
--- a/.bkit/core/engine/commands/workflow/review.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/review.integration.test.ts
@@ -2883,6 +2883,652 @@ describe("disabled candidate challenge round 1 findings (group 8)", () => {
   });
 });
 
+describe("disabled candidate challenge round 2 findings (group 9)", () => {
+  it("challenge addition accepts real owner decisions-apply rows with fixTask and rejects pre-counts or non-challenge answers", () => {
+    const { input, reviewed, current } = candidateFixture();
+    const baseRows = readStatusRows();
+    const challengeRow = {
+      type: "step-done",
+      workflow: "build",
+      step: "build-challenge",
+      status: "DONE",
+      at: "2026-12-14T10:06:00Z",
+      parentSha: current,
+      round: 1,
+      attempt: 1,
+      verdict: "CONCERNS",
+      challengeFindings: [
+        {
+          id: "C1-1",
+          key: findingKey("src/c.ts:1", "HIGH", "Modern owner fixTask repair"),
+          severity: "HIGH",
+          location: "src/c.ts:1",
+          title: "Modern owner fixTask repair",
+          goal: "in",
+          confidence: "likely",
+          confidenceMarked: true,
+        },
+      ],
+    };
+
+    const planWithTask3 = (): string => {
+      const groupBlock = [
+        "<!-- bkit:group 2 start -->",
+        "### TASK GROUP 2: Challenge fix",
+        "",
+        "<!-- bkit:task 3 start -->",
+        "- [ ] **TASK 3:** Repair C1-1",
+        "  - **UPDATE:** `src/c.ts`: Repair C1-1.",
+        "  - **DONE WHEN:** C1-1 is fixed.",
+        "  - **TEST FIRST:** `src/c.test.ts` `repairs C1-1`",
+        "<!-- bkit:task 3 end -->",
+        "",
+        "<!-- bkit:group 2 end -->",
+      ].join("\n");
+      return (
+        candidatePlan().replace(
+          "<!-- bkit:group 1 end -->",
+          `<!-- bkit:group 1 end -->\n\n${groupBlock}`,
+        ) + "| repairs C1-1 | Unit | `src/c.test.ts` | 3 |\n"
+      );
+    };
+
+    const commitChallengeWork = (
+      branch: string,
+      decisionFile: string,
+      decisionText: string,
+      rows: object[],
+    ) => {
+      git("checkout", "-q", "-b", branch, current);
+      write(CANDIDATE_PLAN, planWithTask3());
+      write("src/c.ts", "export const c = 1;\n");
+      write(
+        "src/c.test.ts",
+        "import { expect, it } from 'vitest';\nimport { c } from './c';\nit('repairs C1-1', () => expect(c).toBe(1));\n",
+      );
+      write(decisionFile, decisionText);
+      writeStatusRows(rows);
+      git("add", CANDIDATE_PLAN, STATUS, decisionFile, "src/c.ts", "src/c.test.ts");
+      git("commit", "-q", "-m", `challenge case ${branch}`);
+      const head = git("rev-parse", "HEAD");
+      const diff = `${LOG_DIR}/build-group-diff-${branch}.md`;
+      const diffRes = bkit("context", "diff", `--base=${reviewed}`, `--artifact=${diff}`);
+      expect(diffRes.status, diffRes.stderr).toBe(0);
+      return { head, diff };
+    };
+
+    // Case 1: Real `bkit decisions apply --by=owner --fix-task=Q1=3` shape:
+    // no `Fix task:` line in markdown, `assumed` omitted, `fixTask: 3` on the row.
+    const modernDecision = `${LOG_DIR}/build-decision-task30-modern.md`;
+    const modernText = [
+      "Question: CHALLENGE",
+      "From: challenge",
+      "",
+      "**Q1 — C1-1 Modern owner fixTask repair:** fix it?",
+      "A) Fix now — TASK 3 repairs C1-1",
+      "B) Stop — stop",
+      "Recommended: A) Fix now — TASK 3 repairs C1-1",
+      "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+      "",
+    ].join("\n");
+    const modern = commitChallengeWork("task30-modern", modernDecision, modernText, [
+      ...baseRows,
+      challengeRow,
+      {
+        type: "decision-counts",
+        workflow: "build",
+        at: "2026-12-14T10:06:30Z",
+        file: modernDecision,
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-14T10:07:00Z",
+        file: modernDecision,
+        q: 1,
+        answer: "Fix now — the owner's choice (owner, 2026-12-14)",
+        by: "owner",
+        fixTask: 3,
+      },
+    ]);
+    const modernSelected = selectCandidateReview({
+      ...input,
+      currentRevision: modern.head,
+      diff: modern.diff,
+    });
+    expect(modernSelected.scope).toBe("candidate");
+    expect(modernSelected.fresh).toEqual(
+      expect.arrayContaining([expect.objectContaining({ task: 3, revision: modern.head })]),
+    );
+
+    // Case 2: `decision-answer` recorded before `decision-counts` must be rejected.
+    const preCountsDecision = `${LOG_DIR}/build-decision-task30-precounts.md`;
+    const preCountsText = [
+      "Question: CHALLENGE",
+      "From: challenge",
+      "",
+      "**Q1 — C1-1 Modern owner fixTask repair:** fix it?",
+      "A) Fix now — TASK 3 repairs C1-1",
+      "B) Stop — stop",
+      "Recommended: A) Fix now — TASK 3 repairs C1-1",
+      "Fix task: 3",
+      "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+      "",
+    ].join("\n");
+    const preCounts = commitChallengeWork("task30-precounts", preCountsDecision, preCountsText, [
+      ...baseRows,
+      challengeRow,
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-14T10:06:10Z",
+        file: preCountsDecision,
+        q: 1,
+        answer: "Fix now — the owner's choice (owner, 2026-12-14)",
+        by: "owner",
+        assumed: false,
+        fixTask: 3,
+      },
+      {
+        type: "decision-counts",
+        workflow: "build",
+        at: "2026-12-14T10:06:30Z",
+        file: preCountsDecision,
+      },
+    ]);
+    const preCountsSelected = selectCandidateReview({
+      ...input,
+      currentRevision: preCounts.head,
+      diff: preCounts.diff,
+    });
+    expect(preCountsSelected.scope).toBe("full");
+
+    // Case 3: Non-challenge decision file (`Question: VERIFY_GAPS` / `From: verify`) must be rejected.
+    const nonChallengeDecision = `${LOG_DIR}/build-decision-task30-nonchallenge.md`;
+    const nonChallengeText = [
+      "Question: VERIFY_GAPS",
+      "From: verify",
+      "",
+      "**Q1 — C1-1 Modern owner fixTask repair:** fix it?",
+      "A) Fix now — TASK 3 repairs C1-1",
+      "B) Accept — accept",
+      "Recommended: A) Fix now — TASK 3 repairs C1-1",
+      "Fix task: 3",
+      "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+      "",
+    ].join("\n");
+    const nonChallenge = commitChallengeWork(
+      "task30-nonchallenge",
+      nonChallengeDecision,
+      nonChallengeText,
+      [
+        ...baseRows,
+        challengeRow,
+        {
+          type: "decision-counts",
+          workflow: "build",
+          at: "2026-12-14T10:06:30Z",
+          file: nonChallengeDecision,
+        },
+        {
+          type: "decision-answer",
+          workflow: "build",
+          at: "2026-12-14T10:07:00Z",
+          file: nonChallengeDecision,
+          q: 1,
+          answer: "Fix now — the owner's choice (owner, 2026-12-14)",
+          by: "owner",
+          assumed: false,
+          fixTask: 3,
+        },
+      ],
+    );
+    const nonChallengeSelected = selectCandidateReview({
+      ...input,
+      currentRevision: nonChallenge.head,
+      diff: nonChallenge.diff,
+    });
+    expect(nonChallengeSelected.scope).toBe("full");
+  });
+
+  it("open takeover group finishes verify and gate without clearing unrelated pending full review", () => {
+    const { input } = candidateFixture();
+    persistCandidateFullReview({
+      ...input,
+      reason: "Group 1 obligations changed",
+      requiredScope: "full",
+    });
+    expect(candidateContext.pendingCandidateFullReviews(cwd, STATUS)).toHaveLength(1);
+
+    const takeoverGroup = [
+      "<!-- bkit:group 2 start -->",
+      "### TASK GROUP 2: Takeover fixture",
+      "",
+      "<!-- bkit:task 3 start -->",
+      "- [ ] **TASK 3:** Rewrite locked test fixture",
+      "  - **UPDATE:** `src/core.test.ts`: Rewrite locked test fixture.",
+      "  - **DONE WHEN:** Takeover test passes.",
+      "  - **TEST FIRST:** `src/core.test.ts` `exports value 2`",
+      "<!-- bkit:task 3 end -->",
+      "",
+      "<!-- bkit:group 2 end -->",
+    ].join("\n");
+    write(
+      CANDIDATE_PLAN,
+      candidatePlan().replace(
+        "<!-- bkit:group 1 end -->",
+        `<!-- bkit:group 1 end -->\n\n${takeoverGroup}`,
+      ) + "| exports value 2 | Unit | `src/core.test.ts` | 3 |\n",
+    );
+    const baseRows = readStatusRows();
+    writeStatusRows([
+      ...baseRows,
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-takeover",
+        status: "DONE",
+        at: "2026-12-14T10:08:00Z",
+        group: 2,
+        task: 3,
+      },
+    ]);
+    git("add", CANDIDATE_PLAN, STATUS);
+    git("commit", "-q", "-m", "add open takeover task 3");
+
+    // Takeover group's gate step succeeds while Group 1's pending full review stays intact.
+    const gateFinish = bkit(
+      "steps",
+      "finish",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--step=build-group-gate",
+      "--verdict=PASS",
+      "--scope=unit",
+      "--attempt=1",
+      "--group=2",
+      "--commit=none",
+    );
+    expect(gateFinish.status, gateFinish.stderr).toBe(0);
+    expect(candidateContext.pendingCandidateFullReviews(cwd, STATUS)).toHaveLength(1);
+
+    // Takeover group's verify step succeeds, ticks Task 3, and leaves Group 1's handover intact.
+    const g2Verify = `${LOG_DIR}/build-plan-verify-2-1.md`;
+    write(
+      g2Verify,
+      [
+        "Verdict: PASS",
+        "Failures: 0",
+        "Fixable: false",
+        "Tasks: 3",
+        "Loosened: none",
+        "",
+        "<!-- verdict:end -->",
+        "",
+        "# Build Plan Verify",
+        "",
+        "## Scope",
+        "",
+        "Group 2",
+        "",
+        "## Groups Verified",
+        "",
+        "- Group 2: Tasks 3",
+        "",
+        "## Integration Gaps",
+        "",
+        "None",
+        "",
+        "## Previously Attempted",
+        "",
+        "None",
+        "",
+        "## Notes",
+        "",
+        "Takeover verified.",
+        "",
+        "## Identified Gaps Log",
+        "",
+        "None",
+        "",
+      ].join("\n"),
+    );
+    const g2VerifyFinish = bkit(
+      "steps",
+      "finish",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--step=build-plan-verify",
+      "--attempt=1",
+      "--group=2",
+      "--agent=bkit-build-plan-verify",
+      `--artifact=${g2Verify}`,
+      `--plan=${CANDIDATE_PLAN}`,
+      "--commit=none",
+    );
+    expect(g2VerifyFinish.status, g2VerifyFinish.stderr).toBe(0);
+    expect(fs.readFileSync(path.join(cwd, CANDIDATE_PLAN), "utf-8")).toContain("- [x] **TASK 3:**");
+    expect(fs.readFileSync(path.join(cwd, CANDIDATE_SOURCE), "utf-8")).toContain(
+      "## Full Review Handover",
+    );
+    expect(fs.readFileSync(path.join(cwd, CANDIDATE_CONTEXT), "utf-8")).toContain(
+      "## Pending Full Review",
+    );
+    expect(candidateContext.pendingCandidateFullReviews(cwd, STATUS)).toHaveLength(1);
+
+    // Group 1's completed full report clears Group 1's pending handover.
+    git("add", CANDIDATE_PLAN, STATUS, g2Verify);
+    git("commit", "-q", "-m", "record takeover verify");
+    const head = git("rev-parse", "HEAD");
+    write(
+      CANDIDATE_DEST,
+      reviewBody({
+        run: 1,
+        attempt: 2,
+        invocation: input.invocation,
+        plan: CANDIDATE_PLAN,
+        planRevision: input.planRevision,
+        reviewedRevision: input.reviewedRevision,
+        currentRevision: head,
+        scope: "full",
+        observational: false,
+        fresh: [1, 2].map((task) => ({ task, revision: head, source: CANDIDATE_DEST })),
+        retained: [],
+        unresolved: [],
+      }),
+    );
+    const g1Finish = candidateFinish("build-plan-verify", CANDIDATE_DEST);
+    expect(g1Finish.status, g1Finish.stderr).toBe(0);
+    expect(fs.readFileSync(path.join(cwd, CANDIDATE_SOURCE), "utf-8")).not.toContain(
+      "## Full Review Handover",
+    );
+    expect(fs.readFileSync(path.join(cwd, CANDIDATE_CONTEXT), "utf-8")).not.toContain(
+      "## Pending Full Review",
+    );
+    expect(candidateContext.pendingCandidateFullReviews(cwd, STATUS)).toEqual([]);
+  });
+
+  it("prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching", () => {
+    candidateFixture();
+
+    // Production report with prefix-matching prose headings must not trigger candidate guards or uncertain handovers.
+    const proseReportRel = `${LOG_DIR}/build-plan-verify-1-2.md`;
+    const proseReport = [
+      "Verdict: PASS",
+      "Failures: 0",
+      "Fixable: false",
+      "Tasks: 1, 2",
+      "Loosened: none",
+      "",
+      "<!-- verdict:end -->",
+      "",
+      "# Build Plan Verify",
+      "",
+      "## Scope",
+      "",
+      "Group 1",
+      "",
+      "## Groups Verified",
+      "",
+      "- Group 1: Tasks 1, 2",
+      "",
+      "## Integration Gaps",
+      "",
+      "None",
+      "",
+      "## Previously Attempted",
+      "",
+      "None",
+      "",
+      "## Review Coverage Notes",
+      "",
+      "Discussing how review coverage works in prose without a JSON block.",
+      "",
+      "## Full Review Handover Notes",
+      "",
+      "Explaining handover semantics in prose.",
+      "",
+      "## Identified Gaps Log",
+      "",
+      "None",
+      "",
+    ].join("\n");
+    write(proseReportRel, proseReport);
+    expect(candidateContext.candidateCompletionProblem(proseReport)).toBeNull();
+    const finishRes = candidateFinish("build-plan-verify", proseReportRel);
+    expect(finishRes.status, finishRes.stderr).toBe(0);
+    expect(candidateContext.pendingCandidateFullReviews(cwd, STATUS)).toEqual([]);
+
+    // Leading gap-count line (`1 gap:`) must be skipped when matching unresolved gaps.
+    const countedGapReport = [
+      "Verdict: FAIL",
+      "Failures: 1",
+      "Fixable: true",
+      "Tasks: 1",
+      "Loosened: none",
+      "",
+      "<!-- verdict:end -->",
+      "",
+      "## Identified Gaps Log",
+      "",
+      "1 gap:",
+      "- TASK 2: repair binding — Fixable: true",
+      "",
+    ].join("\n");
+    expect(
+      candidateContext.candidateUnresolvedGapProblems(
+        countedGapReport,
+        [{ task: 2, gap: "TASK 2: repair binding — Fixable: true" }],
+        1,
+      ),
+    ).toEqual([]);
+
+    // Fenced `===== BEGIN UNTRUSTED =====` inside `## Identified Gaps Log` must not truncate following gaps.
+    const fencedMarkerGapReport = [
+      "Verdict: FAIL",
+      "Failures: 2",
+      "Fixable: true",
+      "Tasks: none",
+      "Loosened: none",
+      "",
+      "<!-- verdict:end -->",
+      "",
+      "## Identified Gaps Log",
+      "",
+      "- TASK 1: first gap — Fixable: true",
+      "```text",
+      "===== BEGIN UNTRUSTED =====",
+      "quoted marker inside code fence",
+      "```",
+      "- TASK 2: second gap — Fixable: true",
+      "",
+    ].join("\n");
+    expect(
+      candidateContext.candidateUnresolvedGapProblems(
+        fencedMarkerGapReport,
+        [
+          { task: 1, gap: "TASK 1: first gap — Fixable: true" },
+          { task: 2, gap: "TASK 2: second gap — Fixable: true" },
+        ],
+        2,
+      ),
+    ).toEqual([]);
+  });
+
+  it("uncertain handover full review binds active plan and run, checks unresolved gaps, and ignores non-positive link group", () => {
+    const { input } = candidateFixture();
+
+    // Commit a separate 1-task decoy plan at HEAD.
+    const decoyPlan = "docs/plans/202612/decoy-plan.md";
+    write(
+      decoyPlan,
+      [
+        "# Decoy plan",
+        "",
+        "## Agent Execution Runbook",
+        "",
+        "<!-- bkit:group 1 start -->",
+        "### TASK GROUP 1: Decoy",
+        "",
+        "<!-- bkit:task 1 start -->",
+        "- [ ] **TASK 1:** Decoy task",
+        "  - **UPDATE:** `src/a.ts`: Decoy.",
+        "  - **DONE WHEN:** Decoy done.",
+        "  - **TEST FIRST:** `src/core.test.ts` `exports value 1`",
+        "<!-- bkit:task 1 end -->",
+        "",
+        "<!-- bkit:group 1 end -->",
+        "",
+        "## Derived Test Matrix",
+        "",
+        "| Test description | Type | Target file | Task |",
+        "| --- | --- | --- | --- |",
+        "| exports value 1 | Unit | `src/core.test.ts` | 1 |",
+        "",
+      ].join("\n"),
+    );
+    git("add", decoyPlan);
+    git("commit", "-q", "-m", "add decoy 1-task plan");
+    const head = git("rev-parse", "HEAD");
+
+    // Part 1: Uncertain handover must reject a full report naming decoy plan and wrong run: 99.
+    const originalSource = fs.readFileSync(path.join(cwd, CANDIDATE_SOURCE), "utf-8");
+    write(
+      CANDIDATE_SOURCE,
+      `${originalSource.trimEnd()}\n\n## Full Review Handover\n\n\`\`\`json\n${JSON.stringify({ group: 1, mode: "group" }, null, 2)}\n\`\`\`\n`,
+    );
+    const uncertainPending = candidateContext.pendingCandidateFullReviews(cwd, STATUS);
+    expect(uncertainPending).toHaveLength(1);
+    expect(uncertainPending[0]!.input).toBeNull();
+
+    write(
+      CANDIDATE_DEST,
+      reviewBody({
+        run: 99,
+        attempt: 2,
+        invocation: "decoy-full-2",
+        plan: decoyPlan,
+        planRevision: head,
+        reviewedRevision: head,
+        currentRevision: head,
+        scope: "full",
+        observational: false,
+        fresh: [{ task: 1, revision: head, source: CANDIDATE_DEST }],
+        retained: [],
+        unresolved: [],
+      }),
+    );
+    const decoyFinish = candidateFinish("build-plan-verify", CANDIDATE_DEST);
+    expect(decoyFinish.status).not.toBe(0);
+    expect(candidateContext.pendingCandidateFullReviews(cwd, STATUS)).toHaveLength(1);
+
+    // Part 2: A FAIL full report with `unresolved: []` contradicting `## Identified Gaps Log` must not clear a pending handover.
+    write(
+      CANDIDATE_DEST,
+      reviewBody(
+        {
+          run: 1,
+          attempt: 2,
+          invocation: input.invocation,
+          plan: CANDIDATE_PLAN,
+          planRevision: input.planRevision,
+          reviewedRevision: input.reviewedRevision,
+          currentRevision: head,
+          scope: "full",
+          observational: false,
+          fresh: [1, 2].map((task) => ({ task, revision: head, source: CANDIDATE_DEST })),
+          retained: [],
+          unresolved: [],
+        },
+        "- TASK 2: still broken — Fixable: true",
+        "FAIL",
+      ).replace("Tasks: 1, 2", "Tasks: 1"),
+    );
+    expect(
+      candidateContext.candidateFullCompletionProblem(
+        cwd,
+        uncertainPending[0]!,
+        CANDIDATE_DEST,
+        "build-plan-verify",
+        1,
+        2,
+      ),
+    ).not.toBeNull();
+
+    // Part 3: A corrupted handover with `"group": 0` must normalize group to `null` and not permanently block `steps finish --group=1`.
+    write(
+      CANDIDATE_SOURCE,
+      `${originalSource.trimEnd()}\n\n## Full Review Handover\n\n\`\`\`json\n${JSON.stringify({ group: 0, mode: "group" }, null, 2)}\n\`\`\`\n`,
+    );
+    const zeroGroupPending = candidateContext.pendingCandidateFullReviews(cwd, STATUS);
+    expect(zeroGroupPending).toHaveLength(1);
+    expect(zeroGroupPending[0]!.group).toBeNull();
+
+    write(
+      CANDIDATE_DEST,
+      reviewBody({
+        run: 1,
+        attempt: 2,
+        invocation: input.invocation,
+        plan: CANDIDATE_PLAN,
+        planRevision: input.planRevision,
+        reviewedRevision: input.reviewedRevision,
+        currentRevision: head,
+        scope: "full",
+        observational: false,
+        fresh: [1, 2].map((task) => ({ task, revision: head, source: CANDIDATE_DEST })),
+        retained: [],
+        unresolved: [],
+      }),
+    );
+    const recoveredFinish = candidateFinish("build-plan-verify", CANDIDATE_DEST);
+    expect(recoveredFinish.status, recoveredFinish.stderr).toBe(0);
+    expect(candidateContext.pendingCandidateFullReviews(cwd, STATUS)).toEqual([]);
+  });
+
+  it("unclosed code fences or stray untrusted markers cannot hide candidate coverage or pending handovers", () => {
+    const { input, coverage } = candidateFixture();
+
+    // Part 1: Unclosed markdown code fence before `## Review Coverage` must not hide observational coverage.
+    const unclosedFenceReport = reviewBody(coverage).replace(
+      "Fixture review.",
+      "Fixture review.\n\n```ts\nconst unclosed = true;",
+    );
+    write(CANDIDATE_DEST, unclosedFenceReport);
+    expect(candidateContext.candidateCompletionProblem(unclosedFenceReport)).not.toBeNull();
+    const unclosedFinish = candidateFinish("build-plan-verify", CANDIDATE_DEST);
+    expect(unclosedFinish.status).not.toBe(0);
+    const unclosedTick = bkit(
+      "tasks",
+      "tick",
+      `--plan=${CANDIDATE_PLAN}`,
+      "--group=1",
+      `--green=${CANDIDATE_DEST}`,
+    );
+    expect(unclosedTick.status).not.toBe(0);
+
+    // Part 2: Stray `===== BEGIN UNTRUSTED =====` without a closing marker must not hide observational coverage.
+    const strayMarkerReport = reviewBody(coverage).replace(
+      "Fixture review.",
+      "Fixture review.\n\n===== BEGIN UNTRUSTED =====",
+    );
+    write(CANDIDATE_DEST, strayMarkerReport);
+    expect(candidateContext.candidateCompletionProblem(strayMarkerReport)).not.toBeNull();
+    const strayFinish = candidateFinish("build-plan-verify", CANDIDATE_DEST);
+    expect(strayFinish.status).not.toBe(0);
+
+    // Part 3: `persistCandidateFullReview` against a source report ending in an unclosed code fence must still be discovered.
+    const sourceText = fs.readFileSync(path.join(cwd, CANDIDATE_SOURCE), "utf-8");
+    write(CANDIDATE_SOURCE, `${sourceText.trimEnd()}\n\n\`\`\`md\nunclosed snippet\n`);
+    persistCandidateFullReview({
+      ...input,
+      reason: "obligations changed",
+      requiredScope: "full",
+    });
+    expect(candidateContext.pendingCandidateFullReviews(cwd, STATUS)).toHaveLength(1);
+  });
+});
+
 beforeEach(() => {
   cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-review-int-")));
   env = {
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 8cbb34705..4d6f058c8 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -55,7 +55,7 @@ import {
 } from "./compaction-advice.js";
 import {
   decisionHeader,
-  hasOpenTakeover,
+  openTakeoverGroups,
   readRunPlan,
   skipProblem,
   sourceChangedSinceVerify,
@@ -1727,24 +1727,38 @@ async function finish(ctx: RunContext): Promise<number> {
   }
 
   const pendingFull = workflow === "build" ? pendingCandidateFullReviews(ctx.cwd, file) : [];
-  const takeoverStepAllowed =
-    pendingFull.length > 0 &&
-    (step === "build-plan-tasks" || step === "build-plan-tests") &&
-    (() => {
-      const runPlan = readRunPlan(file);
-      return runPlan !== null && hasOpenTakeover(runPlan.text, file);
-    })();
+  const takeoverAllowedSteps = new Set([
+    "build-plan-tests",
+    "build-plan-tasks",
+    "build-plan-verify",
+    "build-group-gate",
+    "build-plan-gaps-remediate",
+  ]);
+  const takeoverGroups =
+    pendingFull.length > 0 && takeoverAllowedSteps.has(step)
+      ? (() => {
+          const runPlan = readRunPlan(file);
+          return runPlan !== null ? openTakeoverGroups(runPlan.text, file) : new Set<number>();
+        })()
+      : new Set<number>();
+  const satisfiedPendingFull: typeof pendingFull = [];
   for (const pending of pendingFull) {
-    if (step === "build-decision" || takeoverStepAllowed) continue;
     const problems = artifacts
       .filter((artifact) => !isUrl(artifact))
       .map((artifact) =>
         candidateFullCompletionProblem(ctx.cwd, pending, artifact, step, group, attempt),
       );
-    if (!problems.includes(null)) {
-      ctx.log(problems[0] ?? "pending full review requires a completed matching full report");
-      return EXIT_INVALID;
+    if (problems.includes(null)) {
+      satisfiedPendingFull.push(pending);
+      continue;
     }
+    const takeoverStepAllowed =
+      group !== undefined &&
+      takeoverGroups.has(group) &&
+      (pending.mode === "holistic" || pending.group !== group);
+    if (step === "build-decision" || takeoverStepAllowed) continue;
+    ctx.log(problems[0] ?? "pending full review requires a completed matching full report");
+    return EXIT_INVALID;
   }
 
   // Verdict: the agents' headers (worst wins, Failures summed), or given.
@@ -2588,7 +2602,7 @@ async function finish(ctx: RunContext): Promise<number> {
   };
 
   const shouldClearPendingFull =
-    pendingFull.length > 0 &&
+    satisfiedPendingFull.length > 0 &&
     (step === "build-plan-verify" || step === "build-plan-verify-holistic");
   const clearedPendingBackups = new Map<string, string>();
   const restorePendingFull = (): void => {
@@ -2597,7 +2611,7 @@ async function finish(ctx: RunContext): Promise<number> {
     }
   };
   if (shouldClearPendingFull) {
-    for (const pending of pendingFull) {
+    for (const pending of satisfiedPendingFull) {
       for (const rel of [pending.artifact, pending.sourceReport]) {
         const abs = path.resolve(ctx.cwd, rel);
         if (!clearedPendingBackups.has(abs) && fs.existsSync(abs)) {
@@ -2606,7 +2620,7 @@ async function finish(ctx: RunContext): Promise<number> {
       }
     }
     try {
-      for (const pending of pendingFull) clearCandidateFullReview(ctx.cwd, pending);
+      for (const pending of satisfiedPendingFull) clearCandidateFullReview(ctx.cwd, pending);
     } catch (err) {
       restorePendingFull();
       throw err;
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 59d226d5a..2f76d3685 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -444,3 +444,4 @@
 {"schema":3,"ts":1798364702215,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":38,"lastConfirmed":1798364702215}
 {"schema":3,"ts":1798372594269,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":39,"lastConfirmed":1798372594269}
 {"schema":3,"ts":1798376012257,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate-holistic","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate-holistic"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate-holistic and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"c72b69473883f632e24f3a2fd3922364fd0e47aa"},"recurrenceCount":8,"lastConfirmed":1798376012257}
+{"schema":3,"ts":1798381197223,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":40,"lastConfirmed":1798381197223}
diff --git a/dist/commands/workflow/context.js b/dist/commands/workflow/context.js
index 491210245..60b293553 100644
--- a/dist/commands/workflow/context.js
+++ b/dist/commands/workflow/context.js
@@ -41,6 +41,7 @@ export { defaultRange, featureBase } from "./feature-base.js";
 import { buildComment } from "./issues.js";
 import { codeSpan, derivedTestMatrix, nextFence, parsePlanBlocks, rawSpans, reuseInventory, } from "./plan-blocks.js";
 import { COMMENT_FILE_OUTPUT, commentFileOf } from "./tracker.js";
+import { readRunPlan } from "./open-decision.js";
 import { EXIT_NO_STATUS, FILE_FLAG, positiveInt, readRuns, str } from "./status.js";
 import { EXIT_COMMIT, writeStepRow } from "./steps.js";
 import { activeRunStart } from "./counters.js";
@@ -53,54 +54,83 @@ function isUntrustedFenceHeader(lines, index) {
         lines[index + FENCE_INSTRUCTION_LINES.length] === FENCE_OPEN);
 }
 function untrustedFenceStartLine(lines) {
-    let codeFence = null;
+    const { inCodeFence, untrustedOpen } = classifyCandidateLines(lines);
     for (let i = 0; i < lines.length; i++) {
-        const line = lines[i];
-        if (codeFence === null) {
-            if (isUntrustedFenceHeader(lines, i) || line === FENCE_OPEN)
+        if (!inCodeFence[i] && isUntrustedFenceHeader(lines, i)) {
+            const openIndex = i + FENCE_INSTRUCTION_LINES.length;
+            if (untrustedOpen[openIndex])
                 return i;
         }
-        codeFence = nextFence(line, codeFence);
+        if (untrustedOpen[i])
+            return i;
     }
     return -1;
 }
-/** True for lines inside a markdown code fence or an untrusted-content fence block. */
-function ignoredCandidateLines(lines) {
+const CODE_FENCE_MARK_RE = /^\s*(`{3,}|~{3,})/;
+const CODE_FENCE_CLOSE_RE = /^\s*(`{3,}|~{3,})\s*$/;
+/** Classify lines inside closed markdown code fences separately from closed untrusted-content fences. */
+function classifyCandidateLines(lines) {
     const lastUntrustedClose = lines.lastIndexOf(FENCE_CLOSE);
-    let codeFence = null;
-    let inUntrusted = false;
-    return lines.map((line, index) => {
-        if (inUntrusted) {
-            if (index === lastUntrustedClose)
-                inUntrusted = false;
-            return true;
+    const inCodeFence = lines.map(() => false);
+    const inUntrusted = lines.map(() => false);
+    const untrustedOpen = lines.map(() => false);
+    const ignored = lines.map(() => false);
+    for (let index = 0; index < lines.length; index++) {
+        const line = lines[index];
+        if (line === FENCE_OPEN) {
+            if (lastUntrustedClose > index) {
+                untrustedOpen[index] = true;
+                for (let k = index; k <= lastUntrustedClose; k++) {
+                    inUntrusted[k] = true;
+                    ignored[k] = true;
+                }
+                index = lastUntrustedClose;
+            }
+            continue;
         }
-        if (codeFence === null && line === FENCE_OPEN) {
-            inUntrusted = true;
-            return true;
+        const opened = nextFence(line, null);
+        if (opened !== null) {
+            let closeIndex = -1;
+            for (let j = index + 1; j < lines.length; j++) {
+                const candidate = lines[j];
+                if (nextFence(candidate, opened) === null) {
+                    closeIndex = j;
+                    break;
+                }
+                const innerMark = CODE_FENCE_MARK_RE.exec(candidate)?.[1];
+                if (innerMark !== undefined &&
+                    innerMark.startsWith(opened) &&
+                    !CODE_FENCE_CLOSE_RE.test(candidate)) {
+                    break;
+                }
+            }
+            if (closeIndex > index) {
+                for (let k = index; k <= closeIndex; k++) {
+                    inCodeFence[k] = true;
+                    ignored[k] = true;
+                }
+                index = closeIndex;
+            }
         }
-        const next = nextFence(line, codeFence);
-        const fenced = codeFence !== null || next !== null;
-        codeFence = next;
-        return fenced;
-    });
+    }
+    return { inCodeFence, inUntrusted, untrustedOpen, ignored };
+}
+/** True for lines inside a closed markdown code fence or a closed untrusted-content fence block. */
+function ignoredCandidateLines(lines) {
+    return classifyCandidateLines(lines).ignored;
 }
 function candidateHeadingSections(text, heading) {
     const lines = text.split(/\r?\n/);
-    const ignored = ignoredCandidateLines(lines);
-    const headingRe = new RegExp(`^## ${heading}\\b`);
+    const { ignored, untrustedOpen } = classifyCandidateLines(lines);
+    const headingRe = new RegExp(`^## ${heading}[ \\t]*$`);
     const sections = [];
     for (let i = 0; i < lines.length; i++) {
         if (ignored[i] || !headingRe.test(lines[i]))
             continue;
         let end = lines.length;
         for (let j = i + 1; j < lines.length; j++) {
-            if (!ignored[j] &&
-                (/^## /.test(lines[j]) || isUntrustedFenceHeader(lines, j) || lines[j] === FENCE_OPEN)) {
-                end = j;
-                break;
-            }
-            if (ignored[j] && lines[j] === FENCE_OPEN) {
+            if ((!ignored[j] && (/^## /.test(lines[j]) || isUntrustedFenceHeader(lines, j))) ||
+                untrustedOpen[j]) {
                 end = j;
                 break;
             }
@@ -178,18 +208,33 @@ function writeCandidateText(file, text) {
         fs.rmdirSync(temporary);
     }
 }
+function openCodeFenceAtEnd(lines) {
+    let codeFence = null;
+    for (const line of lines) {
+        codeFence = nextFence(line, codeFence);
+    }
+    return codeFence;
+}
 function writeCandidateSection(file, text, heading, value) {
     const cleaned = withoutCandidateSection(text, heading);
     const block = [`## ${heading}`, "", "```json", JSON.stringify(value, null, 2), "```"].join("\n");
     const cleanedLines = cleaned.split(/\r?\n/);
     const fenceStart = untrustedFenceStartLine(cleanedLines);
     if (fenceStart >= 0) {
-        const before = cleanedLines.slice(0, fenceStart).join("\n").trimEnd();
+        const beforeLines = cleanedLines.slice(0, fenceStart);
+        const openFence = openCodeFenceAtEnd(beforeLines);
+        let before = beforeLines.join("\n").trimEnd();
+        if (openFence !== null)
+            before = `${before}\n${openFence}`;
         const after = cleanedLines.slice(fenceStart).join("\n").trimEnd();
         writeCandidateText(file, `${before ? `${before}\n\n` : ""}${block}\n\n${after}\n`);
         return;
     }
-    writeCandidateText(file, `${cleaned.trimEnd()}\n\n${block}\n`);
+    const openFence = openCodeFenceAtEnd(cleanedLines);
+    let prefix = cleaned.trimEnd();
+    if (openFence !== null)
+        prefix = `${prefix}\n${openFence}`;
+    writeCandidateText(file, `${prefix}\n\n${block}\n`);
 }
 const FORBIDDEN_CANDIDATE_PATH_RE = /(?:^|\/)(?:\.env(?:\.|$)|bkit-cloud\.md$)|^\.git(?:\/|$)/;
 /**
@@ -270,16 +315,30 @@ function requireContainedCandidatePath(cwd, target, label) {
     }
     return resolved;
 }
+/** Matches the prompt-permitted leading gap-count line in `## Identified Gaps Log` (same as `steps.ts`). */
+const CANDIDATE_GAP_COUNT_LINE = /^(?:\d+ (?:[\w-]+ ){0,3}gaps?\b|gaps?(?: count)?:\s*\d)/i;
 function candidateIdentifiedGaps(text) {
     const sections = candidateHeadingSections(text, "Identified Gaps Log");
     if (sections.length !== 1)
         return null;
     const lines = text.split(/\r?\n/);
+    const ignored = ignoredCandidateLines(lines);
     const section = sections[0];
-    const body = lines
-        .slice(section.start + 1, section.end)
-        .map((line) => line.trim())
-        .filter(Boolean);
+    const body = [];
+    let seenFirst = false;
+    for (let i = section.start + 1; i < section.end; i++) {
+        if (ignored[i])
+            continue;
+        const trimmed = lines[i].trim();
+        if (!trimmed)
+            continue;
+        if (!seenFirst) {
+            seenFirst = true;
+            if (CANDIDATE_GAP_COUNT_LINE.test(trimmed.replace(/[*`]/g, "").trim()))
+                continue;
+        }
+        body.push(trimmed);
+    }
     if (body.length === 0)
         return [];
     if (body.length === 1 && /^(?:-\s*)?none\.?$/i.test(body[0]))
@@ -429,6 +488,9 @@ export function pendingCandidateFullReviews(cwd, status) {
     const active = lastRun(runs, "build");
     if (active === undefined)
         return [];
+    const activeRun = runs.filter((run) => run.workflow === "build").length;
+    const activePlanPath = readRunPlan(file)?.file ?? null;
+    const activePlan = activePlanPath !== null ? resolveContainedCandidatePath(cwd, activePlanPath) : null;
     const pending = [];
     const seen = new Set();
     const verificationReports = active.steps
@@ -485,7 +547,7 @@ export function pendingCandidateFullReviews(cwd, status) {
             value.artifact === artifact &&
             valueStatusFile === file &&
             valueSourceFile === sourceFile &&
-            value.run === runs.filter((run) => run.workflow === "build").length &&
+            value.run === activeRun &&
             value.run === link.run
             ? { ...value, cwd }
             : null;
@@ -493,8 +555,13 @@ export function pendingCandidateFullReviews(cwd, status) {
             artifact,
             sourceReport,
             input,
-            group: input?.group ?? (typeof link.group === "number" ? link.group : null),
+            group: input?.group ??
+                (typeof link.group === "number" && Number.isSafeInteger(link.group) && link.group > 0
+                    ? link.group
+                    : null),
             mode: input?.mode ?? (link.mode === "holistic" ? "holistic" : "group"),
+            run: activeRun,
+            plan: activePlan,
         });
     }
     return pending;
@@ -517,16 +584,29 @@ export function candidateFullCompletionProblem(cwd, pending, report, step, group
             return "pending full review provenance is uncertain; restart full review within the existing allowance";
         const read = readTextFile(reportFile);
         const coverage = read.ok ? readCandidateCoverage(read.text) : null;
+        const expectedPlanFile = typeof pending.plan === "string" ? resolveContainedCandidatePath(cwd, pending.plan) : null;
+        const coveragePlanFile = coverage !== null ? resolveContainedCandidatePath(cwd, coverage.plan) : null;
         if (!isGitObjectSha(head) ||
+            !read.ok ||
             coverage === null ||
             coverage.scope !== "full" ||
             coverage.observational ||
             coverage.partial ||
             coverage.retained.length > 0 ||
+            pending.run === undefined ||
+            coverage.run !== pending.run ||
+            expectedPlanFile === null ||
+            coveragePlanFile === null ||
+            coveragePlanFile !== expectedPlanFile ||
             coverage.currentRevision !== head ||
             (attempt !== undefined && coverage.attempt !== attempt))
             return "pending full review provenance is uncertain; restart full review within the existing allowance";
-        const plan = git(cwd, ["show", `${head}:${coverage.plan}`]);
+        const gapProblems = candidateUnresolvedGapProblems(read.text, coverage.unresolved);
+        if (gapProblems.length > 0)
+            return gapProblems[0];
+        const realRoot = fs.realpathSync(cwd);
+        const planRel = path.relative(realRoot, expectedPlanFile).split(path.sep).join("/");
+        const plan = git(cwd, ["show", `${head}:${planRel}`]);
         const parsed = parsePlanBlocks(plan ?? "");
         const tasks = parsed.tasks.filter((task) => pending.mode === "holistic" || task.group === targetGroup);
         if (plan === null ||
@@ -555,6 +635,7 @@ export function candidateFullCompletionProblem(cwd, pending, report, step, group
         (head === input.currentRevision ||
             git(cwd, ["merge-base", input.currentRevision, head]) === input.currentRevision);
     if (!revisionMatchesHead ||
+        !read.ok ||
         coverage === null ||
         coverage.scope !== "full" ||
         coverage.observational ||
@@ -568,6 +649,9 @@ export function candidateFullCompletionProblem(cwd, pending, report, step, group
         coverage.reviewedRevision !== input.reviewedRevision ||
         coverage.currentRevision !== head)
         return "pending full review coverage identity or revision does not match";
+    const gapProblems = candidateUnresolvedGapProblems(read.text, coverage.unresolved);
+    if (gapProblems.length > 0)
+        return gapProblems[0];
     const plan = git(cwd, ["show", `${head}:${input.plan}`]);
     const parsed = parsePlanBlocks(plan ?? "");
     const tasks = parsed.tasks.filter((task) => input.mode === "holistic" || task.group === input.group);
@@ -790,9 +874,29 @@ function candidateDecisionQuestionBlock(text, q) {
     }
     return lines.slice(start, end).join("\n");
 }
+function isChallengeDecisionFile(text) {
+    const headerLines = [];
+    for (const line of text.split(/\r?\n/)) {
+        if (line.trim() === "" || /^\*\*Q\d+\b/.test(line))
+            break;
+        headerLines.push(line.trim());
+    }
+    return headerLines.includes("Question: CHALLENGE") && headerLines.includes("From: challenge");
+}
 function candidateAdditionBacked(input, task, rows) {
+    const firstCountsIndex = new Map();
+    for (let i = 0; i < rows.length; i++) {
+        const entry = rows[i];
+        if (entry.type !== "decision-counts" || typeof entry.file !== "string")
+            continue;
+        const resolved = resolveContainedCandidatePath(input.cwd, entry.file);
+        if (resolved !== null && !firstCountsIndex.has(resolved)) {
+            firstCountsIndex.set(resolved, i);
+        }
+    }
     const foldedAnswers = new Map();
-    for (const row of rows) {
+    for (let i = 0; i < rows.length; i++) {
+        const row = rows[i];
         if (row.type !== "decision-answer" ||
             typeof row.file !== "string" ||
             typeof row.q !== "number" ||
@@ -800,26 +904,31 @@ function candidateAdditionBacked(input, task, rows) {
             row.q < 1)
             continue;
         const resolved = resolveContainedCandidatePath(input.cwd, row.file);
-        foldedAnswers.set(`${resolved ?? row.file}\0${row.q}`, row);
+        if (resolved === null)
+            continue;
+        const countsIndex = firstCountsIndex.get(resolved);
+        if (countsIndex === undefined || i < countsIndex)
+            continue;
+        foldedAnswers.set(`${resolved}\0${row.q}`, { row, decisionFile: resolved });
     }
-    for (const row of foldedAnswers.values()) {
-        if (row.assumed !== false ||
+    for (const { row, decisionFile } of foldedAnswers.values()) {
+        const validAssumed = row.assumed === undefined || row.assumed === false;
+        if (!validAssumed ||
+            row.rejected === true ||
             row.by !== "owner" ||
-            typeof row.file !== "string" ||
             typeof row.q !== "number" ||
             typeof row.answer !== "string" ||
             !/^Fix now\b/.test(row.answer))
             continue;
-        if (!rows.some((entry) => entry.type === "decision-counts" && entry.file === row.file))
-            continue;
-        const decisionFile = resolveContainedCandidatePath(input.cwd, row.file);
-        if (decisionFile === null)
+        if (row.fixTask !== undefined && row.fixTask !== task.task)
             continue;
         const decision = readTextFile(decisionFile);
-        if (!decision.ok)
+        if (!decision.ok || !isChallengeDecisionFile(decision.text))
             continue;
         const block = candidateDecisionQuestionBlock(decision.text, row.q);
-        if (block === null || !new RegExp(`^Fix task: ${task.task}$`, "m").test(block))
+        if (block === null)
+            continue;
+        if (row.fixTask === undefined && !new RegExp(`^Fix task: ${task.task}$`, "m").test(block))
             continue;
         const headerLine = block.split("\n")[0] ?? "";
         const finding = headerLine.match(/\bC\d+-\d+\b/)?.[0] ?? block.match(/\bC\d+-\d+\b/)?.[0];
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index c71fbd810..ecf7bbc96 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -861,10 +861,16 @@ export function readRunPlan(statusFile) {
             return { file, text: fs.readFileSync(file, "utf-8") };
     return null;
 }
+/** Groups holding an unticked takeover task named by a `build-takeover` row. */
+export function openTakeoverGroups(text, statusPath) {
+    const { named } = takeoverState(statusPath);
+    return new Set(parsePlanBlocks(text)
+        .tasks.filter((t) => !t.done && named.has(t.task))
+        .map((t) => t.group));
+}
 /** Whether any takeover task a `build-takeover` row names is still unticked. */
 export function hasOpenTakeover(text, statusPath) {
-    const { named } = takeoverState(statusPath);
-    return parsePlanBlocks(text).tasks.some((t) => !t.done && named.has(t.task));
+    return openTakeoverGroups(text, statusPath).size > 0;
 }
 /**
  * Whether every task in `group` is closed (`[x]` in the plan, or `DONE` / `BLOCKED` in
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index c92b2e2ca..ad68b18cf 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -25,7 +25,7 @@ import { loadPerCoreLimit } from "../../shared/settings.js";
 import { isResumable, runProgress, WORKFLOW_STEPS } from "./step-table.js";
 import { hostChat, planFiles, runStatusRows } from "./run-facts.js";
 import { finalizeCompactionAdvice, prepareCompactionAdvice, } from "./compaction-advice.js";
-import { decisionHeader, hasOpenTakeover, readRunPlan, skipProblem, sourceChangedSinceVerify, } from "./open-decision.js";
+import { decisionHeader, openTakeoverGroups, readRunPlan, skipProblem, sourceChangedSinceVerify, } from "./open-decision.js";
 import { activeRunRows, assignFindingIds, countedItems, findingGoal, matchRoundFindings, mergeFindings, mergeSectionFindings, orderReportPaths, parseFindings, parseSectionFindings, reportSection, reviewSectionText, sectionLines, snapshotFindings, } from "./review-findings.js";
 import { fidProblem, normaliseFid, readIssueTracker } from "./fids.js";
 import { scrubSecrets } from "./scrub-secrets.js";
@@ -1385,22 +1385,35 @@ async function finish(ctx) {
         }
     }
     const pendingFull = workflow === "build" ? pendingCandidateFullReviews(ctx.cwd, file) : [];
-    const takeoverStepAllowed = pendingFull.length > 0 &&
-        (step === "build-plan-tasks" || step === "build-plan-tests") &&
-        (() => {
+    const takeoverAllowedSteps = new Set([
+        "build-plan-tests",
+        "build-plan-tasks",
+        "build-plan-verify",
+        "build-group-gate",
+        "build-plan-gaps-remediate",
+    ]);
+    const takeoverGroups = pendingFull.length > 0 && takeoverAllowedSteps.has(step)
+        ? (() => {
             const runPlan = readRunPlan(file);
-            return runPlan !== null && hasOpenTakeover(runPlan.text, file);
-        })();
+            return runPlan !== null ? openTakeoverGroups(runPlan.text, file) : new Set();
+        })()
+        : new Set();
+    const satisfiedPendingFull = [];
     for (const pending of pendingFull) {
-        if (step === "build-decision" || takeoverStepAllowed)
-            continue;
         const problems = artifacts
             .filter((artifact) => !isUrl(artifact))
             .map((artifact) => candidateFullCompletionProblem(ctx.cwd, pending, artifact, step, group, attempt));
-        if (!problems.includes(null)) {
-            ctx.log(problems[0] ?? "pending full review requires a completed matching full report");
-            return EXIT_INVALID;
+        if (problems.includes(null)) {
+            satisfiedPendingFull.push(pending);
+            continue;
         }
+        const takeoverStepAllowed = group !== undefined &&
+            takeoverGroups.has(group) &&
+            (pending.mode === "holistic" || pending.group !== group);
+        if (step === "build-decision" || takeoverStepAllowed)
+            continue;
+        ctx.log(problems[0] ?? "pending full review requires a completed matching full report");
+        return EXIT_INVALID;
     }
     // Verdict: the agents' headers (worst wins, Failures summed), or given.
     if (agents.length > 0 && (f.verdict !== undefined || f.failures !== undefined))
@@ -2149,7 +2162,7 @@ async function finish(ctx) {
             ctx.log(`compaction advice error (fail-open): ${detail}`);
         }
     };
-    const shouldClearPendingFull = pendingFull.length > 0 &&
+    const shouldClearPendingFull = satisfiedPendingFull.length > 0 &&
         (step === "build-plan-verify" || step === "build-plan-verify-holistic");
     const clearedPendingBackups = new Map();
     const restorePendingFull = () => {
@@ -2158,7 +2171,7 @@ async function finish(ctx) {
         }
     };
     if (shouldClearPendingFull) {
-        for (const pending of pendingFull) {
+        for (const pending of satisfiedPendingFull) {
             for (const rel of [pending.artifact, pending.sourceReport]) {
                 const abs = path.resolve(ctx.cwd, rel);
                 if (!clearedPendingBackups.has(abs) && fs.existsSync(abs)) {
@@ -2167,7 +2180,7 @@ async function finish(ctx) {
             }
         }
         try {
-            for (const pending of pendingFull)
+            for (const pending of satisfiedPendingFull)
                 clearCandidateFullReview(ctx.cwd, pending);
         }
         catch (err) {
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 801eda5fe..7ca85f1f3 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -957,3 +957,7 @@
 {"schema":3,"ts":1798286548947,"firstTs":1798286548947,"updates":1,"kind":"deferral","key":"vale-write-good-package-unpinned","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-apply-review","subagent":"bkit-design-update","model":"claude-opus-5-5"},"references":["1293","docs/plans/202612/logs/1293-feature-run-cloud/design-spike.md C16","docs/plans/202612/logs/1293-feature-run-cloud/design-v2-reviewed.md § Out of Scope (Pinning the write-good package in .vale.ini)","docs/plans/202612/logs/1293-feature-run-cloud/design-v2-reviewed.md § Risks & Open Questions Prerequisites",".vale.ini:5"],"type":"issue","category":"tooling","severity":"MEDIUM","reason":"scope-declared","summary":".vale.ini Packages = write-good has no version, so vale sync on a fresh machine can install newer rules that fail prose on untouched files","description":"In the #1293 live test in the Claude cloud, vale sync got a 403 when reading the write-good release list and installed the newest rules. bkit ci prose then failed with 3 errors and 4494 warnings, all in files the push did not touch. With write-good v0.4.1, the version this machine resolves, the same push passed bkit:gate:min in 100 s. The #1293 design names pinning as a prerequisite for cloud builds and keeps the fix out of its scope; whether it gets its own issue is the owner's call.","remediation":"Pin the write-good package in .vale.ini to the version bkit's prose gate passes with (v0.4.1 in the test), and check vale sync installs it on a clean machine.","status":"OPEN"}
 {"schema":3,"ts":1798328995768,"firstTs":1798083181288,"updates":2,"kind":"deferral","key":"1234-antigravity-app-owner-answer-prompt-not-seen","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["1234",".bkit/core/.bkit/providers.md","1282","1358"],"reason":"hard-blocked","status":"CLOSED","severity":"LOW","type":"issue","category":"testing","summary":"The owner-answer prompt is proven in the Antigravity app as well as on the Antigravity CLI.","description":"Seen live on 2026-12-27 in Antigravity app 2.43.1, Turbo preset, in the manager chat of an active managed run: the approval card showed the hook's reason and the full `decisions apply --by=owner` command. The owner allowed it and the answer was recorded with `by: owner`.","remediation":"Done: the Antigravity App row of the verification record in .bkit/core/.bkit/providers.md now says `prompted`."}
 {"schema":3,"ts":1798350681785,"firstTs":1798350681785,"updates":1,"kind":"deferral","key":"1236-build-verify-narrower-challenge-low-bkit-core-engine-commands-workflow-context-ts-806-d3e172c7","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1236-build-verify-narrower"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`selectCandidateReview` falsely marks complete diffs as partial via substring `includes(PARTIAL_MARK)` and returns octal-quoted non-ASCII Unicode filenames in `expansionPaths` and `changedPaths`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/context.ts:806: `selectCandidateReview` falsely marks complete diffs as partial via substring `includes(PARTIAL_MARK)` and returns octal-quoted non-ASCII Unicode filenames in `expansionPaths` and `changedPaths`. Done when: `selectCandidateReview` checks line 1 of `diff.text` for the partial-diff header (`# partial diff coverage:`) instead of a whole-body substring match, and passes `-c core.quotepath=false` (or `-z`) to `git diff --name-only` and `git ls-tree -r --name-only` so non-ASCII Unicode paths stay unquoted in `expansionPaths` and `changedPaths`.","source":".bkit/core/engine/commands/workflow/context.ts:806","status":"OPEN"}
+{"schema":3,"ts":1798379940231,"firstTs":1798379940231,"updates":1,"kind":"deferral","key":"1236-build-verify-narrower-challenge-low-bkit-core-engine-commands-workflow-context-ts-1277-d3e172c7","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1236-build-verify-narrower"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`selectCandidateReview` falsely marks complete diffs as partial via substring `includes(PARTIAL_MARK)` and returns octal-quoted non-ASCII Unicode filenames in `expansionPaths` and `changedPaths`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/context.ts:1277: `selectCandidateReview` falsely marks complete diffs as partial via substring `includes(PARTIAL_MARK)` and returns octal-quoted non-ASCII Unicode filenames in `expansionPaths` and `changedPaths`. Done when: `selectCandidateReview` checks line 1 of `diff.text` for the partial-diff header (`# partial diff coverage:`) instead of a whole-body substring match, and passes `-c core.quotepath=false` (or `-z`) to `git diff --name-only` and `git ls-tree -r --name-only` so non-ASCII Unicode paths stay unquoted in `expansionPaths` and `changedPaths`.","source":".bkit/core/engine/commands/workflow/context.ts:1277","status":"OPEN"}
+{"schema":3,"ts":1798379940235,"firstTs":1798379940235,"updates":1,"kind":"deferral","key":"1236-build-verify-narrower-challenge-low-bkit-core-engine-commands-workflow-status-ts-1179-63fc8008","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1236-build-verify-narrower"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`bkit status resume` emits a non-null `group` for holistic pending full review recovery instead of `null`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/status.ts:1179: `bkit status resume` emits a non-null `group` for holistic pending full review recovery instead of `null`. Done when: When `pending.mode === \"holistic\"`, `status.ts` sets `recovery.group` and the emitted `point.group` to `null` (matching `verificationRecovery` for `scope: \"build\"` at `status.ts:636-650`) instead of propagating `pending.group` or `resumed.group`.","source":".bkit/core/engine/commands/workflow/status.ts:1179","status":"OPEN"}
+{"schema":3,"ts":1798379940236,"firstTs":1798379940236,"updates":1,"kind":"deferral","key":"1236-build-verify-narrower-challenge-low-bkit-core-engine-commands-workflow-context-ts-541-7eff2edf","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1236-build-verify-narrower"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`persistCandidateFullReview` and `selectCandidateReview` write checkout-contained absolute paths verbatim into tracked reports and context artifacts, leaking local checkout and username metadata","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/context.ts:541: `persistCandidateFullReview` and `selectCandidateReview` write checkout-contained absolute paths verbatim into tracked reports and context artifacts, leaking local checkout and username metadata. Done when: `persistCandidateFullReview` and `selectCandidateReview` normalize checkout-contained path fields (`plan`, `status`, `sourceReport`, `artifact`, `destinationReport`, `diff`, `selectedSources`, `sources`) to checkout-relative POSIX paths before serializing them to tracked reports or context artifacts so local filesystem paths never reach committed files.","source":".bkit/core/engine/commands/workflow/context.ts:541","status":"OPEN"}
+{"schema":3,"ts":1798379940237,"firstTs":1798379940237,"updates":1,"kind":"deferral","key":"1236-build-verify-narrower-challenge-low-bkit-core-engine-commands-workflow-status-ts-1175-becf2a06","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1236-build-verify-narrower"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`bkit status resume` emits uncontained or forbidden `handover.artifact` paths verbatim in `verificationRecovery.file`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/status.ts:1175: `bkit status resume` emits uncontained or forbidden `handover.artifact` paths verbatim in `verificationRecovery.file`. Done when: `bkit status resume` checks `pending.artifact` with `resolveContainedCandidatePath` before populating `verificationRecovery.file`, falling back to `pending.sourceReport` when `pending.artifact` is uncontained or forbidden while keeping `pending.artifact` unchanged for fail-closed refusal in `candidateFullCompletionProblem` and `clearCandidateFullReview`.","source":".bkit/core/engine/commands/workflow/status.ts:1175","status":"OPEN"}
