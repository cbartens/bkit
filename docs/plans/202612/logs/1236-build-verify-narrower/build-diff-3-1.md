diff --git a/.bkit/core/engine/commands/workflow/context.ts b/.bkit/core/engine/commands/workflow/context.ts
index dc24eeab3..651bd9956 100644
--- a/.bkit/core/engine/commands/workflow/context.ts
+++ b/.bkit/core/engine/commands/workflow/context.ts
@@ -60,6 +60,7 @@ import { buildComment } from "./issues.js";
 import {
   codeSpan,
   derivedTestMatrix,
+  nextFence,
   parsePlanBlocks,
   rawSpans,
   reuseInventory,
@@ -141,20 +142,120 @@ export interface PendingCandidateFullReview {
   input: CandidateFullReview | null;
 }
 
+function isUntrustedFenceHeader(lines: string[], index: number): boolean {
+  return (
+    lines[index] === FENCE_INSTRUCTION_LINES[0] &&
+    FENCE_INSTRUCTION_LINES.every((expected, offset) => lines[index + offset] === expected) &&
+    lines[index + FENCE_INSTRUCTION_LINES.length] === FENCE_OPEN
+  );
+}
+
+function untrustedFenceStartLine(lines: string[]): number {
+  let codeFence: string | null = null;
+  for (let i = 0; i < lines.length; i++) {
+    const line = lines[i]!;
+    if (codeFence === null) {
+      if (isUntrustedFenceHeader(lines, i) || line === FENCE_OPEN) return i;
+    }
+    codeFence = nextFence(line, codeFence);
+  }
+  return -1;
+}
+
+/** True for lines inside a markdown code fence or an untrusted-content fence block. */
+function ignoredCandidateLines(lines: string[]): boolean[] {
+  const lastUntrustedClose = lines.lastIndexOf(FENCE_CLOSE);
+  let codeFence: string | null = null;
+  let inUntrusted = false;
+  return lines.map((line, index) => {
+    if (inUntrusted) {
+      if (index === lastUntrustedClose) inUntrusted = false;
+      return true;
+    }
+    if (codeFence === null && line === FENCE_OPEN) {
+      inUntrusted = true;
+      return true;
+    }
+    const next = nextFence(line, codeFence);
+    const fenced = codeFence !== null || next !== null;
+    codeFence = next;
+    return fenced;
+  });
+}
+
+function candidateHeadingSections(
+  text: string,
+  heading: string,
+): Array<{ start: number; end: number; json: string | null }> {
+  const lines = text.split(/\r?\n/);
+  const ignored = ignoredCandidateLines(lines);
+  const headingRe = new RegExp(`^## ${heading}\\b`);
+  const sections: Array<{ start: number; end: number; json: string | null }> = [];
+  for (let i = 0; i < lines.length; i++) {
+    if (ignored[i] || !headingRe.test(lines[i]!)) continue;
+    let end = lines.length;
+    for (let j = i + 1; j < lines.length; j++) {
+      if (
+        !ignored[j] &&
+        (/^## /.test(lines[j]!) || isUntrustedFenceHeader(lines, j) || lines[j] === FENCE_OPEN)
+      ) {
+        end = j;
+        break;
+      }
+      if (ignored[j] && lines[j] === FENCE_OPEN) {
+        end = j;
+        break;
+      }
+    }
+    let k = i + 1;
+    while (k < end && lines[k]!.trim() === "") k++;
+    let json: string | null = null;
+    if (k < end && /^\s*```json\s*$/.test(lines[k]!)) {
+      let close = -1;
+      for (let m = k + 1; m < end; m++) {
+        if (/^\s*```\s*$/.test(lines[m]!)) {
+          close = m;
+          break;
+        }
+      }
+      if (close > k) {
+        json = lines.slice(k + 1, close).join("\n");
+      }
+    }
+    sections.push({ start: i, end, json });
+  }
+  return sections;
+}
+
+function hasCandidateHeading(text: string, heading: string): boolean {
+  return candidateHeadingSections(text, heading).length > 0;
+}
+
 function candidateSection(text: string, heading: string): unknown {
-  const matches = [
-    ...text.matchAll(new RegExp(`^## ${heading}\\n+` + "```json\\n([\\s\\S]*?)\\n```", "gm")),
-  ];
-  if (matches.length !== 1) return null;
-  const parsed = parseJson(matches[0]![1]!);
+  const sections = candidateHeadingSections(text, heading);
+  if (sections.length !== 1 || sections[0]!.json === null) return null;
+  const parsed = parseJson(sections[0]!.json);
   return parsed.ok ? parsed.value : null;
 }
 
 function withoutCandidateSection(text: string, heading: string): string {
-  return text.replace(
-    new RegExp(`\\n*^## ${heading}\\n[\\s\\S]*?(?=^## |$(?![\\s\\S]))`, "gm"),
-    "",
-  );
+  const sections = candidateHeadingSections(text, heading);
+  if (sections.length === 0) return text;
+  const lines = text.split(/\r?\n/);
+  const kept: string[] = [];
+  let cursor = 0;
+  for (const section of sections) {
+    const chunk = lines.slice(cursor, section.start);
+    while (chunk.length > 0 && chunk[chunk.length - 1]!.trim() === "") chunk.pop();
+    if (kept.length > 0 && chunk.length > 0) kept.push("");
+    kept.push(...chunk);
+    cursor = section.end;
+  }
+  const tail = lines.slice(cursor);
+  while (tail.length > 0 && tail[0]!.trim() === "") tail.shift();
+  if (kept.length > 0 && tail.length > 0) kept.push("");
+  kept.push(...tail);
+  return kept.join("\n");
 }
 
 function writeCandidateText(file: string, text: string): void {
@@ -176,19 +277,17 @@ function writeCandidateText(file: string, text: string): void {
 }
 
 function writeCandidateSection(file: string, text: string, heading: string, value: object): void {
-  writeCandidateText(
-    file,
-    [
-      withoutCandidateSection(text, heading).trimEnd(),
-      "",
-      `## ${heading}`,
-      "",
-      "```json",
-      JSON.stringify(value, null, 2),
-      "```",
-      "",
-    ].join("\n"),
-  );
+  const cleaned = withoutCandidateSection(text, heading);
+  const block = [`## ${heading}`, "", "```json", JSON.stringify(value, null, 2), "```"].join("\n");
+  const cleanedLines = cleaned.split(/\r?\n/);
+  const fenceStart = untrustedFenceStartLine(cleanedLines);
+  if (fenceStart >= 0) {
+    const before = cleanedLines.slice(0, fenceStart).join("\n").trimEnd();
+    const after = cleanedLines.slice(fenceStart).join("\n").trimEnd();
+    writeCandidateText(file, `${before ? `${before}\n\n` : ""}${block}\n\n${after}\n`);
+    return;
+  }
+  writeCandidateText(file, `${cleaned.trimEnd()}\n\n${block}\n`);
 }
 
 function candidateFullIdentity(value: unknown): value is CandidateFullReview {
@@ -308,7 +407,7 @@ export function pendingCandidateFullReviews(
     if (seen.has(sourceReport)) continue;
     seen.add(sourceReport);
     const source = readTextFile(path.resolve(cwd, sourceReport));
-    if (!source.ok || !/^## Full Review Handover\b/m.test(source.text)) continue;
+    if (!source.ok || !hasCandidateHeading(source.text, "Full Review Handover")) continue;
     const handover = candidateSection(source.text, "Full Review Handover");
     const link = candidateRecord(handover) ? handover : {};
     const artifact = typeof link.artifact === "string" ? link.artifact : sourceReport;
@@ -366,8 +465,56 @@ export function candidateFullCompletionProblem(
   attempt: number | undefined,
 ): string | null {
   const input = pending.input;
-  if (input === null)
-    return "pending full review provenance is uncertain; restart full review within the existing allowance";
+  const head = git(cwd, ["rev-parse", "HEAD"]);
+  if (input === null) {
+    const expectedStep =
+      pending.mode === "holistic" ? "build-plan-verify-holistic" : "build-plan-verify";
+    const targetGroup = pending.group ?? group;
+    if (
+      step !== expectedStep ||
+      (pending.mode === "group" &&
+        ((pending.group !== null && group !== pending.group) || targetGroup === undefined))
+    )
+      return "pending full review provenance is uncertain; restart full review within the existing allowance";
+    const read = readTextFile(path.resolve(cwd, report));
+    const coverage = read.ok ? readCandidateCoverage(read.text) : null;
+    if (
+      head === null ||
+      coverage === null ||
+      coverage.scope !== "full" ||
+      coverage.observational ||
+      coverage.partial ||
+      coverage.retained.length > 0 ||
+      coverage.currentRevision !== head ||
+      (attempt !== undefined && coverage.attempt !== attempt)
+    )
+      return "pending full review provenance is uncertain; restart full review within the existing allowance";
+    const plan = git(cwd, ["show", `${head}:${coverage.plan}`]);
+    const parsed = parsePlanBlocks(plan ?? "");
+    const tasks = parsed.tasks.filter(
+      (task) => pending.mode === "holistic" || task.group === targetGroup,
+    );
+    const resolvedReport = path.resolve(cwd, report);
+    if (
+      plan === null ||
+      parsed.errors.length ||
+      !tasks.length ||
+      coverage.fresh.length !== tasks.length ||
+      new Set(coverage.fresh.map((item) => item.task)).size !== tasks.length ||
+      tasks.some(
+        (task) =>
+          !coverage.fresh.some(
+            (item) =>
+              item.task === task.task &&
+              item.revision === head &&
+              item.source !== undefined &&
+              path.resolve(cwd, item.source) === resolvedReport,
+          ),
+      )
+    )
+      return "pending full review is missing complete fresh coverage";
+    return null;
+  }
   if (
     step !== (input.mode === "group" ? "build-plan-verify" : "build-plan-verify-holistic") ||
     (input.mode === "group" && group !== input.group) ||
@@ -377,7 +524,12 @@ export function candidateFullCompletionProblem(
     return "pending full review requires its matching step, attempt and destination report";
   const read = readTextFile(path.resolve(cwd, report));
   const coverage = read.ok ? readCandidateCoverage(read.text) : null;
+  const revisionMatchesHead =
+    head !== null &&
+    (head === input.currentRevision ||
+      git(cwd, ["merge-base", input.currentRevision, head]) === input.currentRevision);
   if (
+    !revisionMatchesHead ||
     coverage === null ||
     coverage.scope !== "full" ||
     coverage.observational ||
@@ -389,11 +541,10 @@ export function candidateFullCompletionProblem(
     coverage.plan !== input.plan ||
     coverage.planRevision !== input.planRevision ||
     coverage.reviewedRevision !== input.reviewedRevision ||
-    coverage.currentRevision !== input.currentRevision ||
-    git(cwd, ["rev-parse", "HEAD"]) !== input.currentRevision
+    coverage.currentRevision !== head
   )
     return "pending full review coverage identity or revision does not match";
-  const plan = git(cwd, ["show", `${input.currentRevision}:${input.plan}`]);
+  const plan = git(cwd, ["show", `${head}:${input.plan}`]);
   const parsed = parsePlanBlocks(plan ?? "");
   const tasks = parsed.tasks.filter(
     (task) => input.mode === "holistic" || task.group === input.group,
@@ -409,7 +560,7 @@ export function candidateFullCompletionProblem(
         !coverage.fresh.some(
           (item) =>
             item.task === task.task &&
-            item.revision === input.currentRevision &&
+            item.revision === head &&
             item.source === input.destinationReport,
         ),
     )
@@ -457,11 +608,9 @@ function candidateObligation(value: unknown): value is CandidateObligation {
 
 /** Read revision-bound evidence from the existing report body, never its verdict alone. */
 export function readCandidateCoverage(text: string): CandidateCoverage | null {
-  const sections = [...text.matchAll(/^## Review Coverage\s*\n+```json\n([\s\S]*?)\n```/gm)];
-  if (sections.length !== 1) return null;
-  const parsed = parseJson(sections[0]![1]!);
-  if (!parsed.ok || !candidateRecord(parsed.value)) return null;
-  const value = parsed.value;
+  const raw = candidateSection(text, "Review Coverage");
+  if (!candidateRecord(raw)) return null;
+  const value = raw;
   if (
     typeof value.run !== "number" ||
     !Number.isSafeInteger(value.run) ||
@@ -530,7 +679,20 @@ function candidateStatus(input: CandidateReviewInput): Record<string, unknown>[]
 }
 
 function candidateTaskIdentity(task: PlanTaskBlock): string {
-  return task.text.replace(/- \[[ x]\] \*\*TASK /g, "- [ ] **TASK ");
+  return task.text.replace(/- \[[ xX]\] \*\*TASK /g, "- [ ] **TASK ");
+}
+
+function candidateSourceVerifiedTasks(text: string): Set<number> {
+  const header = text.split("<!-- verdict:end -->")[0] ?? "";
+  const match = /^Tasks:\s*(.+)$/m.exec(header);
+  if (!match) return new Set();
+  const tasks = new Set<number>();
+  for (const token of match[1]!.split(/[\s,]+/).filter(Boolean)) {
+    if (token.toLowerCase() === "none") continue;
+    if (!/^[1-9][0-9]*$/.test(token)) return new Set();
+    tasks.add(Number(token));
+  }
+  return tasks;
 }
 
 function candidateMatrixRows(text: string, task: number): string[] {
@@ -575,7 +737,7 @@ function candidatePlanRemainder(text: string, originalTasks: PlanTaskBlock[]): s
 
 /** Candidate coverage never supplies production completion, even with a clean verdict. */
 export function candidateCompletionProblem(text: string): string | null {
-  if (!/^## Review Coverage\b/m.test(text)) return null;
+  if (!hasCandidateHeading(text, "Review Coverage")) return null;
   const coverage = readCandidateCoverage(text);
   if (coverage === null)
     return "invalid candidate review coverage cannot complete production verification";
@@ -671,6 +833,11 @@ export function selectCandidateReview(
     new Set(originalTasks.map((task) => task.task)).size !== originalTasks.length
   )
     reasons.push("missing or invalid plan revision evidence");
+  if (
+    git(input.cwd, ["merge-base", input.planRevision, input.reviewedRevision]) !==
+    input.planRevision
+  )
+    reasons.push("plan revision is not an ancestor of reviewed history");
   if (
     git(input.cwd, ["merge-base", input.reviewedRevision, input.currentRevision]) !==
     input.reviewedRevision
@@ -681,12 +848,17 @@ export function selectCandidateReview(
     "--reverse",
     `${input.reviewedRevision}..${input.currentRevision}`,
   ]);
+  const planCommits = git(input.cwd, [
+    "rev-list",
+    "--reverse",
+    `${input.planRevision}..${input.currentRevision}`,
+  ]);
   const merges = git(input.cwd, [
     "rev-list",
     "--min-parents=2",
-    `${input.reviewedRevision}..${input.currentRevision}`,
+    `${input.planRevision}..${input.currentRevision}`,
   ]);
-  if (commits === null || merges === null || merges.trim())
+  if (commits === null || planCommits === null || merges === null || merges.trim())
     reasons.push("merged or unavailable comparison history");
   if (baseline !== null) {
     const union = [...baseline.fresh, ...baseline.retained];
@@ -742,7 +914,28 @@ export function selectCandidateReview(
       reasons.push("source report lacks matching active-run completion evidence");
     }
   }
-  for (const revision of (commits ?? "").split("\n").filter(Boolean)) {
+  const hasVerifiedSourceRow =
+    rows?.some(
+      (row) =>
+        row.type === "step-done" &&
+        row.step === "build-plan-verify" &&
+        row.status === "DONE" &&
+        row.parentSha === input.reviewedRevision &&
+        Array.isArray(row.artifacts) &&
+        row.artifacts.includes(input.sourceReport),
+    ) ?? false;
+  const verifiedTasks =
+    hasVerifiedSourceRow && source.ok
+      ? candidateSourceVerifiedTasks(source.text)
+      : new Set<number>();
+  const planSnapshots = [
+    ...new Set([
+      ...(planCommits ?? "").split("\n").filter(Boolean),
+      input.reviewedRevision,
+      input.currentRevision,
+    ]),
+  ];
+  for (const revision of planSnapshots) {
     const text = git(input.cwd, ["show", `${revision}:${input.plan}`]);
     const snapshot = parsePlanBlocks(text ?? "");
     if (
@@ -764,21 +957,10 @@ export function selectCandidateReview(
       ) {
         reasons.push(`intermediate earlier obligation changed for task ${task.task}`);
       }
-      if (
-        next?.done &&
-        !task.done &&
-        !rows?.some(
-          (row) =>
-            row.type === "step-done" &&
-            row.step === "build-plan-verify" &&
-            row.status === "DONE" &&
-            row.parentSha === input.reviewedRevision &&
-            typeof row.tasks === "string" &&
-            row.tasks.split(/[,\s]+/).includes(String(task.task)) &&
-            Array.isArray(row.artifacts) &&
-            row.artifacts.includes(input.sourceReport),
-        )
-      ) {
+      if (next !== undefined && !next.done && task.done) {
+        reasons.push(`task ${task.task} unticked without backing`);
+      }
+      if (next?.done && !task.done && !verifiedTasks.has(task.task)) {
         reasons.push(`task ${task.task} tick lacks matching active-run evidence`);
       }
     }
@@ -809,13 +991,21 @@ export function selectCandidateReview(
     `${input.reviewedRevision}...${input.currentRevision}`,
     ...excludeSpec(),
   ]);
-  if (
-    diff.ok &&
-    expectedDiff !== null &&
-    expectedDiff.trim() &&
-    diff.text.trim() !== expectedDiff.trim()
-  )
-    reasons.push("comparison artifact does not cover the complete current range");
+  if (diff.ok && expectedDiff !== null) {
+    if (expectedDiff.trim()) {
+      if (diff.text.trim() !== expectedDiff.trim())
+        reasons.push("comparison artifact does not cover the complete current range");
+    } else {
+      const suffix = `outside ${DIFF_EXCLUDES.join(", ")}.`;
+      const exactEmpty = `No changes in ${input.reviewedRevision}...${input.currentRevision} ${suffix}`;
+      const headEmpty = `No changes in ${input.reviewedRevision}...HEAD ${suffix}`;
+      const actual = diff.text.trim();
+      const matchesHeadEmpty =
+        actual === headEmpty && git(input.cwd, ["rev-parse", "HEAD"]) === input.currentRevision;
+      if (actual !== exactEmpty && !matchesHeadEmpty)
+        reasons.push("comparison artifact does not cover the complete current range");
+    }
+  }
   if (changed === null || completeDiff === null || expectedDiff === null)
     reasons.push("complete comparison paths or diff unavailable");
   const fresh: CandidateObligation[] = [];
diff --git a/.bkit/core/engine/commands/workflow/review.integration.test.ts b/.bkit/core/engine/commands/workflow/review.integration.test.ts
index 35d84e32c..515248662 100644
--- a/.bkit/core/engine/commands/workflow/review.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/review.integration.test.ts
@@ -892,6 +892,549 @@ describe("disabled candidate compatibility", () => {
   });
 });
 
+describe("disabled candidate challenge round 1 findings (group 3)", () => {
+  it("completed full report with commit=auto commits cleared handover and leaves working tree clean", () => {
+    const { input, coverage, current } = candidateFixture();
+    persistCandidateFullReview({
+      ...input,
+      reason: "commit order check",
+      requiredScope: "full",
+    });
+    write(
+      CANDIDATE_DEST,
+      reviewBody({
+        ...coverage,
+        scope: "full",
+        observational: false,
+        retained: [],
+        fresh: [1, 2].map((task) => ({ task, revision: current, source: CANDIDATE_DEST })),
+      }),
+    );
+    const completed = bkit(
+      "steps",
+      "finish",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--step=build-plan-verify",
+      "--attempt=2",
+      "--group=1",
+      "--agent=bkit-build-plan-verify",
+      `--artifact=${CANDIDATE_DEST}`,
+      `--plan=${CANDIDATE_PLAN}`,
+      "--commit=auto",
+      "--message=chore(1237-review-int): complete full verify",
+    );
+    expect(completed.status, completed.stderr).toBe(0);
+    expect(git("show", `HEAD:${CANDIDATE_SOURCE}`)).not.toContain("## Full Review Handover");
+    expect(git("show", `HEAD:${CANDIDATE_CONTEXT}`)).not.toContain("## Pending Full Review");
+    expect(git("status", "--porcelain")).toBe("");
+    expect(fs.readFileSync(path.join(cwd, CANDIDATE_SOURCE), "utf-8")).not.toContain(
+      "## Full Review Handover",
+    );
+    expect(fs.readFileSync(path.join(cwd, CANDIDATE_CONTEXT), "utf-8")).not.toContain(
+      "## Pending Full Review",
+    );
+  });
+
+  it("restarted full review clears uncertain handover and survives build-decision commit", () => {
+    const { input, coverage, current } = candidateFixture();
+    persistCandidateFullReview({
+      ...input,
+      reason: "uncertain handover recovery",
+      requiredScope: "full",
+    });
+    // Truncate both handover sections so pending.input === null while group/artifact stay linked.
+    const sourceWithoutHandover = fs
+      .readFileSync(path.join(cwd, CANDIDATE_SOURCE), "utf-8")
+      .replace(/## Full Review Handover[\s\S]*$/, "");
+    write(
+      CANDIDATE_SOURCE,
+      `${sourceWithoutHandover.trimEnd()}\n\n## Full Review Handover\n\n\`\`\`json\n${JSON.stringify({ requiredScope: "full", group: 1, artifact: CANDIDATE_CONTEXT })}\n\`\`\`\n`,
+    );
+    write(
+      CANDIDATE_CONTEXT,
+      '# Selected context\n\n## Pending Full Review\n\n```json\n{"requiredScope":"full"}\n```\n',
+    );
+    // Candidate report must still be refused against uncertain handover.
+    write(CANDIDATE_DEST, reviewBody(coverage));
+    const refusedCandidate = candidateFinish();
+    expect(refusedCandidate.status).not.toBe(0);
+    // Completed full report at HEAD clears the uncertain handover.
+    write(
+      CANDIDATE_DEST,
+      reviewBody({
+        ...coverage,
+        scope: "full",
+        observational: false,
+        retained: [],
+        fresh: [1, 2].map((task) => ({ task, revision: current, source: CANDIDATE_DEST })),
+      }),
+    );
+    const clearedUncertain = candidateFinish();
+    expect(clearedUncertain.status, clearedUncertain.stderr).toBe(0);
+    expect(fs.readFileSync(path.join(cwd, CANDIDATE_SOURCE), "utf-8")).not.toContain(
+      "## Full Review Handover",
+    );
+    expect(fs.readFileSync(path.join(cwd, CANDIDATE_CONTEXT), "utf-8")).not.toContain(
+      "## Pending Full Review",
+    );
+
+    // Intervening committed build-decision advances HEAD past input.currentRevision.
+    const dest3 = `${LOG_DIR}/build-plan-verify-1-3.md`;
+    persistCandidateFullReview({
+      ...input,
+      attempt: 3,
+      invocation: "review-fixture-3",
+      destinationReport: dest3,
+      reason: "decision commit advance check",
+      requiredScope: "full",
+    });
+    const decisionFile = `${LOG_DIR}/build-decision-1-2.md`;
+    write(
+      decisionFile,
+      [
+        "Question: VERIFY_GAPS",
+        "From: verify",
+        "Group: 1",
+        "",
+        "**Q1 — Verify recovery:** continue full verify?",
+        "A) Fix now — continue",
+        "B) Stop — stop",
+        "Recommended: A) Fix now — continue",
+        "Default if unanswered: wait",
+        "",
+      ].join("\n"),
+    );
+    const decisionDone = bkit(
+      "steps",
+      "finish",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--step=build-decision",
+      "--attempt=1",
+      `--artifact=${decisionFile}`,
+      "--field=route=continue",
+      "--commit=auto",
+      "--message=chore(1237-review-int): record build-decision",
+    );
+    expect(decisionDone.status, decisionDone.stderr).toBe(0);
+    const afterDecision = git("rev-parse", "HEAD");
+    expect(afterDecision).not.toBe(current);
+    write(
+      dest3,
+      reviewBody({
+        ...coverage,
+        attempt: 3,
+        invocation: "review-fixture-3",
+        currentRevision: afterDecision,
+        scope: "full",
+        observational: false,
+        retained: [],
+        fresh: [1, 2].map((task) => ({ task, revision: afterDecision, source: dest3 })),
+      }),
+    );
+    const clearedAfterDecision = bkit(
+      "steps",
+      "finish",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--step=build-plan-verify",
+      "--attempt=3",
+      "--group=1",
+      "--agent=bkit-build-plan-verify",
+      `--artifact=${dest3}`,
+      `--plan=${CANDIDATE_PLAN}`,
+      "--commit=none",
+    );
+    expect(clearedAfterDecision.status, clearedAfterDecision.stderr).toBe(0);
+    expect(fs.readFileSync(path.join(cwd, CANDIDATE_SOURCE), "utf-8")).not.toContain(
+      "## Full Review Handover",
+    );
+  });
+
+  it("fenced headings in production reports and untrusted diffs do not trigger candidate guards", () => {
+    const { input, reviewed } = candidateFixture();
+    // Normal production report quoting candidate headings inside a fenced block in ## Notes.
+    write(
+      CANDIDATE_DEST,
+      [
+        "Verdict: PASS",
+        "Failures: 0",
+        "Fixable: false",
+        "Tasks: 1, 2",
+        "Loosened: none",
+        "",
+        "<!-- verdict:end -->",
+        "",
+        "# Build Plan Verify",
+        "",
+        "## Scope",
+        "",
+        "Group 1",
+        "",
+        "## Groups Verified",
+        "",
+        "- Group 1: Tasks 1, 2",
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
+        "Quoted documentation example:",
+        "",
+        "````markdown",
+        "## Review Coverage",
+        "",
+        "```json",
+        '{"scope":"candidate","observational":true}',
+        "```",
+        "",
+        "## Full Review Handover",
+        "",
+        "```json",
+        '{"requiredScope":"full"}',
+        "```",
+        "````",
+        "",
+        "## Identified Gaps Log",
+        "",
+        "None",
+        "",
+      ].join("\n"),
+    );
+    const prodFinish = candidateFinish("build-plan-verify", CANDIDATE_DEST);
+    expect(prodFinish.status, prodFinish.stderr).toBe(0);
+    expect(candidateContext.pendingCandidateFullReviews(cwd, STATUS)).toEqual([]);
+
+    // Untrusted diff block containing ## Pending Full Review must not break handover parsing or fence ordering.
+    write(
+      "src/b.ts",
+      [
+        "export const b = 3;",
+        "export const docExample = `",
+        "## Pending Full Review",
+        "",
+        "\\`\\`\\`json",
+        '{"requiredScope":"full","run":99}',
+        "\\`\\`\\`",
+        "`;",
+        "",
+      ].join("\n"),
+    );
+    git("add", "src/b.ts");
+    git("commit", "-q", "-m", "add heading text in source");
+    const head2 = git("rev-parse", "HEAD");
+    const diffRes = bkit("context", "diff", `--base=${reviewed}`, `--artifact=${input.diff}`);
+    expect(diffRes.status, diffRes.stderr).toBe(0);
+    const updatedInput = {
+      ...input,
+      currentRevision: head2,
+      attempt: 3,
+      invocation: "review-fixture-3",
+    };
+    selectCandidateReview(updatedInput);
+    persistCandidateFullReview({
+      ...updatedInput,
+      reason: "fenced diff handover check",
+      requiredScope: "full",
+    });
+    const contextText = fs.readFileSync(path.join(cwd, CANDIDATE_CONTEXT), "utf-8");
+    expect(contextText.trimEnd().endsWith("===== END UNTRUSTED =====")).toBe(true);
+    expect(contextText.indexOf("## Pending Full Review")).toBeGreaterThan(-1);
+    expect(contextText.indexOf("## Pending Full Review")).toBeLessThan(
+      contextText.indexOf("===== BEGIN UNTRUSTED ====="),
+    );
+    const pending = candidateContext.pendingCandidateFullReviews(cwd, STATUS);
+    expect(pending).toHaveLength(1);
+    expect(pending[0]?.input).not.toBeNull();
+    expect(pending[0]?.input?.invocation).toBe("review-fixture-3");
+  });
+
+  it("steps-finish tick is accepted while unbacked untick forces full", () => {
+    const { input, reviewed } = candidateFixture();
+    // Replace the synthetic status.jsonl row with a real `bkit steps finish` run that ticks Task 1 (no row.tasks field).
+    writeStatusRows([{ type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" }]);
+    const realFinish = bkit(
+      "steps",
+      "finish",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--step=build-plan-verify",
+      "--attempt=1",
+      "--group=1",
+      "--agent=bkit-build-plan-verify",
+      `--artifact=${CANDIDATE_SOURCE}`,
+      `--plan=${CANDIDATE_PLAN}`,
+      `--parent-sha=${reviewed}`,
+      "--commit=none",
+    );
+    expect(realFinish.status, realFinish.stderr).toBe(0);
+    expect(fs.readFileSync(path.join(cwd, CANDIDATE_PLAN), "utf-8")).toContain("- [x] **TASK 1:**");
+    const verifyRow = readStatusRows()
+      .filter((row) => row.type === "step-done")
+      .filter((row) => row.step === "build-plan-verify")[0];
+    expect(verifyRow).toBeDefined();
+    expect(verifyRow?.tasks).toBeUndefined();
+    git("add", CANDIDATE_PLAN, STATUS, CANDIDATE_SOURCE);
+    git("commit", "-q", "-m", "commit real steps-finish tick");
+    const afterTick = git("rev-parse", "HEAD");
+    expect(bkit("context", "diff", `--base=${reviewed}`, `--artifact=${input.diff}`).status).toBe(
+      0,
+    );
+    const accepted = selectCandidateReview({ ...input, currentRevision: afterTick });
+    expect(accepted.scope).toBe("candidate");
+    expect(accepted.retained).toEqual([
+      expect.objectContaining({ task: 1, revision: reviewed, source: CANDIDATE_SOURCE }),
+    ]);
+
+    // Unbacked untick ([x] back to [ ]) from a ticked baseline must force full review.
+    const tickedBaselineRev = afterTick;
+    const tickedBaseline = {
+      run: 1,
+      attempt: 1,
+      invocation: "review-fixture-ticked-1",
+      plan: CANDIDATE_PLAN,
+      planRevision: tickedBaselineRev,
+      reviewedRevision: tickedBaselineRev,
+      currentRevision: tickedBaselineRev,
+      scope: "full",
+      observational: false,
+      fresh: [1, 2].map((task) => ({
+        task,
+        revision: tickedBaselineRev,
+        source: CANDIDATE_SOURCE,
+      })),
+      retained: [],
+      unresolved: [{ task: 2, gap: "TASK 2: repair binding — Fixable: true" }],
+    };
+    write(
+      CANDIDATE_SOURCE,
+      reviewBody(tickedBaseline, "TASK 2: repair binding — Fixable: true", "FAIL").replace(
+        "Tasks: 1, 2",
+        "Tasks: 1",
+      ),
+    );
+    writeStatusRows([
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-verify",
+        status: "DONE",
+        at: "2026-12-14T10:05:00Z",
+        group: 1,
+        attempt: 1,
+        parentSha: tickedBaselineRev,
+        verdict: "FAIL",
+        failures: 1,
+        artifacts: [CANDIDATE_SOURCE],
+      },
+    ]);
+    write(CANDIDATE_PLAN, candidatePlan(false));
+    write("src/b.ts", "export const b = 4;\n");
+    git("add", ".");
+    git("commit", "-q", "-m", "untick task 1 without backing");
+    const afterUntick = git("rev-parse", "HEAD");
+    expect(
+      bkit("context", "diff", `--base=${tickedBaselineRev}`, `--artifact=${input.diff}`).status,
+    ).toBe(0);
+    const unticked = selectCandidateReview({
+      ...input,
+      planRevision: tickedBaselineRev,
+      reviewedRevision: tickedBaselineRev,
+      currentRevision: afterUntick,
+    });
+    expect(unticked.scope).toBe("full");
+    expect(unticked.retained).toEqual([]);
+  });
+
+  it("planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full", () => {
+    // 1. Task 1's DONE WHEN changes between planRevision and reviewedRevision, then reverts at currentRevision;
+    //    and 2. same-revision repeat (reviewedRevision === currentRevision) with that planRevision..reviewedRevision edit.
+    write(CANDIDATE_PLAN, candidatePlan());
+    write(
+      "src/core.test.ts",
+      "import { expect, it } from 'vitest';\nimport { a } from './a';\nimport { b } from './b';\nit('exports value 1', () => expect(a).toBe(1));\nit('exports value 2', () => expect(b).toBe(3));\n",
+    );
+    git("add", ".");
+    git("commit", "-q", "-m", "original plan revision");
+    const planRev = git("rev-parse", "HEAD");
+
+    write(
+      CANDIDATE_PLAN,
+      candidatePlan().replace("The exported value is 1.", "The exported value is 9."),
+    );
+    git("add", CANDIDATE_PLAN);
+    git("commit", "-q", "-m", "mutate task 1 done-when at reviewed revision");
+    const reviewedRev = git("rev-parse", "HEAD");
+
+    const baselineAtReviewed = {
+      run: 1,
+      attempt: 1,
+      invocation: "review-fixture-1",
+      plan: CANDIDATE_PLAN,
+      planRevision: planRev,
+      reviewedRevision: reviewedRev,
+      currentRevision: reviewedRev,
+      scope: "full",
+      observational: false,
+      fresh: [1, 2].map((task) => ({ task, revision: reviewedRev, source: CANDIDATE_SOURCE })),
+      retained: [],
+      unresolved: [{ task: 2, gap: "TASK 2: repair binding — Fixable: true" }],
+    };
+    write(
+      CANDIDATE_SOURCE,
+      reviewBody(baselineAtReviewed, "TASK 2: repair binding — Fixable: true", "FAIL").replace(
+        "Tasks: 1, 2",
+        "Tasks: 1",
+      ),
+    );
+    writeStatusRows([
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-verify",
+        status: "DONE",
+        at: "2026-12-14T10:05:00Z",
+        group: 1,
+        attempt: 1,
+        parentSha: reviewedRev,
+        verdict: "FAIL",
+        failures: 1,
+        artifacts: [CANDIDATE_SOURCE],
+      },
+    ]);
+
+    const diff = `${LOG_DIR}/build-group-diff.md`;
+    expect(bkit("context", "diff", `--base=${reviewedRev}`, `--artifact=${diff}`).status).toBe(0);
+    const sameRev = selectCandidateReview({
+      cwd,
+      run: 1,
+      attempt: 2,
+      invocation: "review-fixture-2",
+      plan: CANDIDATE_PLAN,
+      planRevision: planRev,
+      reviewedRevision: reviewedRev,
+      currentRevision: reviewedRev,
+      group: 1,
+      mode: "group",
+      requestedScope: "candidate",
+      status: STATUS,
+      sourceReport: CANDIDATE_SOURCE,
+      artifact: CANDIDATE_CONTEXT,
+      destinationReport: CANDIDATE_DEST,
+      diff,
+    });
+    expect(sameRev.scope).toBe("full");
+    expect(sameRev.retained).toEqual([]);
+
+    write(CANDIDATE_PLAN, candidatePlan());
+    write("src/b.ts", "export const b = 3;\n");
+    git("add", ".");
+    git("commit", "-q", "-m", "revert plan at current and fix task 2");
+    const currentRev = git("rev-parse", "HEAD");
+    expect(bkit("context", "diff", `--base=${reviewedRev}`, `--artifact=${diff}`).status).toBe(0);
+    const revertedPlan = selectCandidateReview({
+      cwd,
+      run: 1,
+      attempt: 2,
+      invocation: "review-fixture-2",
+      plan: CANDIDATE_PLAN,
+      planRevision: planRev,
+      reviewedRevision: reviewedRev,
+      currentRevision: currentRev,
+      group: 1,
+      mode: "group",
+      requestedScope: "candidate",
+      status: STATUS,
+      sourceReport: CANDIDATE_SOURCE,
+      artifact: CANDIDATE_CONTEXT,
+      destinationReport: CANDIDATE_DEST,
+      diff,
+    });
+    expect(revertedPlan.scope).toBe("full");
+    expect(revertedPlan.retained).toEqual([]);
+
+    // 3. planRevision on a non-ancestor branch forces full review.
+    const clean = candidateFixture();
+    git("checkout", "-q", "-b", "other-plan-branch", "dev");
+    write(CANDIDATE_PLAN, candidatePlan());
+    git("add", CANDIDATE_PLAN);
+    git("commit", "-q", "-m", "unrelated plan branch");
+    const nonAncestorPlanRev = git("rev-parse", "HEAD");
+    git("checkout", "-q", "feat/1237-review-int");
+    write(
+      CANDIDATE_SOURCE,
+      reviewBody(
+        { ...clean.baseline, planRevision: nonAncestorPlanRev },
+        "TASK 2: repair binding — Fixable: true",
+        "FAIL",
+      ).replace("Tasks: 1, 2", "Tasks: 1"),
+    );
+    const nonAncestor = selectCandidateReview({
+      ...clean.input,
+      planRevision: nonAncestorPlanRev,
+    });
+    expect(nonAncestor.scope).toBe("full");
+    expect(nonAncestor.retained).toEqual([]);
+
+    // 4. Docs-only (docs/plans/**) range with stale input.diff containing code hunks forces full review.
+    const docsBase = clean.current;
+    write(
+      CANDIDATE_SOURCE,
+      reviewBody(
+        {
+          ...clean.baseline,
+          planRevision: docsBase,
+          reviewedRevision: docsBase,
+          currentRevision: docsBase,
+          fresh: [1, 2].map((task) => ({ task, revision: docsBase, source: CANDIDATE_SOURCE })),
+        },
+        "TASK 2: repair binding — Fixable: true",
+        "FAIL",
+      ).replace("Tasks: 1, 2", "Tasks: 1"),
+    );
+    writeStatusRows([
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-verify",
+        status: "DONE",
+        at: "2026-12-14T10:05:00Z",
+        group: 1,
+        attempt: 1,
+        parentSha: docsBase,
+        verdict: "FAIL",
+        failures: 1,
+        artifacts: [CANDIDATE_SOURCE],
+      },
+    ]);
+    git("add", CANDIDATE_SOURCE, STATUS);
+    git("commit", "-q", "-m", "docs-only update under docs/plans");
+    const docsOnlyCurrent = git("rev-parse", "HEAD");
+    // clean.input.diff still holds the stale code hunk "+export const b = 3;" from the prior range.
+    expect(fs.readFileSync(path.join(cwd, clean.input.diff), "utf-8")).toContain(
+      "+export const b = 3;",
+    );
+    const staleEmptyDiff = selectCandidateReview({
+      ...clean.input,
+      planRevision: docsBase,
+      reviewedRevision: docsBase,
+      currentRevision: docsOnlyCurrent,
+    });
+    expect(staleEmptyDiff.scope).toBe("full");
+    expect(staleEmptyDiff.retained).toEqual([]);
+  });
+});
+
 beforeEach(() => {
   cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-review-int-")));
   env = {
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 7f306f049..41553382c 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -53,7 +53,13 @@ import {
   prepareCompactionAdvice,
   type PendingCompactionAdvice,
 } from "./compaction-advice.js";
-import { decisionHeader, skipProblem, sourceChangedSinceVerify } from "./open-decision.js";
+import {
+  decisionHeader,
+  hasOpenTakeover,
+  readRunPlan,
+  skipProblem,
+  sourceChangedSinceVerify,
+} from "./open-decision.js";
 import {
   activeRunRows,
   assignFindingIds,
@@ -1714,8 +1720,15 @@ async function finish(ctx: RunContext): Promise<number> {
   }
 
   const pendingFull = workflow === "build" ? pendingCandidateFullReviews(ctx.cwd, file) : [];
+  const takeoverStepAllowed =
+    pendingFull.length > 0 &&
+    (step === "build-plan-tasks" || step === "build-plan-tests") &&
+    (() => {
+      const runPlan = readRunPlan(file);
+      return runPlan !== null && hasOpenTakeover(runPlan.text, file);
+    })();
   for (const pending of pendingFull) {
-    if (step === "build-decision") continue;
+    if (step === "build-decision" || takeoverStepAllowed) continue;
     const problems = artifacts
       .filter((artifact) => !isUrl(artifact))
       .map((artifact) =>
@@ -2567,6 +2580,32 @@ async function finish(ctx: RunContext): Promise<number> {
     }
   };
 
+  const shouldClearPendingFull =
+    pendingFull.length > 0 &&
+    (step === "build-plan-verify" || step === "build-plan-verify-holistic");
+  const clearedPendingBackups = new Map<string, string>();
+  const restorePendingFull = (): void => {
+    for (const [absPath, original] of clearedPendingBackups) {
+      fs.writeFileSync(absPath, original);
+    }
+  };
+  if (shouldClearPendingFull) {
+    for (const pending of pendingFull) {
+      for (const rel of [pending.artifact, pending.sourceReport]) {
+        const abs = path.resolve(ctx.cwd, rel);
+        if (!clearedPendingBackups.has(abs) && fs.existsSync(abs)) {
+          clearedPendingBackups.set(abs, fs.readFileSync(abs, "utf-8"));
+        }
+      }
+    }
+    try {
+      for (const pending of pendingFull) clearCandidateFullReview(ctx.cwd, pending);
+    } catch (err) {
+      restorePendingFull();
+      throw err;
+    }
+  }
+
   if (planTick !== undefined && planTick.ticked.length > 0)
     fs.writeFileSync(planTick.planFile, planTick.nextText);
   let written: ReturnType<typeof writeStepRow>;
@@ -2591,13 +2630,17 @@ async function finish(ctx: RunContext): Promise<number> {
     );
   } catch (err) {
     rollbackAdviceRow();
+    restorePendingFull();
     if (planTick !== undefined && planTick.ticked.length > 0)
       fs.writeFileSync(planTick.planFile, planTick.originalText);
     throw err;
   }
   if (written.code !== EXIT.OK && written.code !== EXIT.NEEDS_HUMAN) rollbackAdviceRow();
-  if (written.code !== EXIT.OK && planTick !== undefined && planTick.ticked.length > 0)
-    fs.writeFileSync(planTick.planFile, planTick.originalText);
+  if (written.code !== EXIT.OK) {
+    restorePendingFull();
+    if (planTick !== undefined && planTick.ticked.length > 0)
+      fs.writeFileSync(planTick.planFile, planTick.originalText);
+  }
   if (written.code === EXIT.OK && planTick !== undefined) {
     for (const n of planTick.ticked) ctx.log(`ticked TASK ${n}`);
   }
@@ -2621,9 +2664,6 @@ async function finish(ctx: RunContext): Promise<number> {
   });
 
   const pass = checks.every((c) => c.ok);
-  if (pass && written.code === EXIT.OK && step !== "build-decision") {
-    for (const pending of pendingFull) clearCandidateFullReview(ctx.cwd, pending);
-  }
   for (const c of checks.filter((x) => !x.ok)) ctx.log(`${c.check}: ${c.detail}`);
   ctx.emit({
     verdict: verdict ?? null,
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index b4ad14a64..38129b4dd 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -434,3 +434,4 @@
 {"schema":3,"ts":1798336821293,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":19,"lastConfirmed":1798336821293}
 {"schema":3,"ts":1798337486249,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":36,"lastConfirmed":1798337486249}
 {"schema":3,"ts":1798344400192,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":32,"lastConfirmed":1798344400192}
+{"schema":3,"ts":1798351785337,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":33,"lastConfirmed":1798351785337}
diff --git a/dist/commands/workflow/context.js b/dist/commands/workflow/context.js
index 7304c92ce..263086c6b 100644
--- a/dist/commands/workflow/context.js
+++ b/dist/commands/workflow/context.js
@@ -38,7 +38,7 @@ import { checkedTable } from "../../shared/text.js";
 import { defaultRange } from "./feature-base.js";
 export { defaultRange, featureBase } from "./feature-base.js";
 import { buildComment } from "./issues.js";
-import { codeSpan, derivedTestMatrix, parsePlanBlocks, rawSpans, reuseInventory, } from "./plan-blocks.js";
+import { codeSpan, derivedTestMatrix, nextFence, parsePlanBlocks, rawSpans, reuseInventory, } from "./plan-blocks.js";
 import { COMMENT_FILE_OUTPUT, commentFileOf } from "./tracker.js";
 import { EXIT_NO_STATUS, FILE_FLAG, positiveInt, readRuns, str } from "./status.js";
 import { EXIT_COMMIT, writeStepRow } from "./steps.js";
@@ -46,17 +46,117 @@ import { activeRunStart } from "./counters.js";
 import { RED_PROVEN, doneTasks, planTakeovers, redEntries, redKey, testBlock, testSpan, } from "./tests.js";
 /** Exit code: the artifact to clamp is missing, unreadable, or could not be replaced. */
 export const EXIT_ARTIFACT = 4;
+function isUntrustedFenceHeader(lines, index) {
+    return (lines[index] === FENCE_INSTRUCTION_LINES[0] &&
+        FENCE_INSTRUCTION_LINES.every((expected, offset) => lines[index + offset] === expected) &&
+        lines[index + FENCE_INSTRUCTION_LINES.length] === FENCE_OPEN);
+}
+function untrustedFenceStartLine(lines) {
+    let codeFence = null;
+    for (let i = 0; i < lines.length; i++) {
+        const line = lines[i];
+        if (codeFence === null) {
+            if (isUntrustedFenceHeader(lines, i) || line === FENCE_OPEN)
+                return i;
+        }
+        codeFence = nextFence(line, codeFence);
+    }
+    return -1;
+}
+/** True for lines inside a markdown code fence or an untrusted-content fence block. */
+function ignoredCandidateLines(lines) {
+    const lastUntrustedClose = lines.lastIndexOf(FENCE_CLOSE);
+    let codeFence = null;
+    let inUntrusted = false;
+    return lines.map((line, index) => {
+        if (inUntrusted) {
+            if (index === lastUntrustedClose)
+                inUntrusted = false;
+            return true;
+        }
+        if (codeFence === null && line === FENCE_OPEN) {
+            inUntrusted = true;
+            return true;
+        }
+        const next = nextFence(line, codeFence);
+        const fenced = codeFence !== null || next !== null;
+        codeFence = next;
+        return fenced;
+    });
+}
+function candidateHeadingSections(text, heading) {
+    const lines = text.split(/\r?\n/);
+    const ignored = ignoredCandidateLines(lines);
+    const headingRe = new RegExp(`^## ${heading}\\b`);
+    const sections = [];
+    for (let i = 0; i < lines.length; i++) {
+        if (ignored[i] || !headingRe.test(lines[i]))
+            continue;
+        let end = lines.length;
+        for (let j = i + 1; j < lines.length; j++) {
+            if (!ignored[j] &&
+                (/^## /.test(lines[j]) || isUntrustedFenceHeader(lines, j) || lines[j] === FENCE_OPEN)) {
+                end = j;
+                break;
+            }
+            if (ignored[j] && lines[j] === FENCE_OPEN) {
+                end = j;
+                break;
+            }
+        }
+        let k = i + 1;
+        while (k < end && lines[k].trim() === "")
+            k++;
+        let json = null;
+        if (k < end && /^\s*```json\s*$/.test(lines[k])) {
+            let close = -1;
+            for (let m = k + 1; m < end; m++) {
+                if (/^\s*```\s*$/.test(lines[m])) {
+                    close = m;
+                    break;
+                }
+            }
+            if (close > k) {
+                json = lines.slice(k + 1, close).join("\n");
+            }
+        }
+        sections.push({ start: i, end, json });
+    }
+    return sections;
+}
+function hasCandidateHeading(text, heading) {
+    return candidateHeadingSections(text, heading).length > 0;
+}
 function candidateSection(text, heading) {
-    const matches = [
-        ...text.matchAll(new RegExp(`^## ${heading}\\n+` + "```json\\n([\\s\\S]*?)\\n```", "gm")),
-    ];
-    if (matches.length !== 1)
+    const sections = candidateHeadingSections(text, heading);
+    if (sections.length !== 1 || sections[0].json === null)
         return null;
-    const parsed = parseJson(matches[0][1]);
+    const parsed = parseJson(sections[0].json);
     return parsed.ok ? parsed.value : null;
 }
 function withoutCandidateSection(text, heading) {
-    return text.replace(new RegExp(`\\n*^## ${heading}\\n[\\s\\S]*?(?=^## |$(?![\\s\\S]))`, "gm"), "");
+    const sections = candidateHeadingSections(text, heading);
+    if (sections.length === 0)
+        return text;
+    const lines = text.split(/\r?\n/);
+    const kept = [];
+    let cursor = 0;
+    for (const section of sections) {
+        const chunk = lines.slice(cursor, section.start);
+        while (chunk.length > 0 && chunk[chunk.length - 1].trim() === "")
+            chunk.pop();
+        if (kept.length > 0 && chunk.length > 0)
+            kept.push("");
+        kept.push(...chunk);
+        cursor = section.end;
+    }
+    const tail = lines.slice(cursor);
+    while (tail.length > 0 && tail[0].trim() === "")
+        tail.shift();
+    if (kept.length > 0 && tail.length > 0)
+        kept.push("");
+    kept.push(...tail);
+    return kept.join("\n");
 }
 function writeCandidateText(file, text) {
     fs.mkdirSync(path.dirname(file), { recursive: true });
@@ -78,16 +178,17 @@ function writeCandidateText(file, text) {
     }
 }
 function writeCandidateSection(file, text, heading, value) {
-    writeCandidateText(file, [
-        withoutCandidateSection(text, heading).trimEnd(),
-        "",
-        `## ${heading}`,
-        "",
-        "```json",
-        JSON.stringify(value, null, 2),
-        "```",
-        "",
-    ].join("\n"));
+    const cleaned = withoutCandidateSection(text, heading);
+    const block = [`## ${heading}`, "", "```json", JSON.stringify(value, null, 2), "```"].join("\n");
+    const cleanedLines = cleaned.split(/\r?\n/);
+    const fenceStart = untrustedFenceStartLine(cleanedLines);
+    if (fenceStart >= 0) {
+        const before = cleanedLines.slice(0, fenceStart).join("\n").trimEnd();
+        const after = cleanedLines.slice(fenceStart).join("\n").trimEnd();
+        writeCandidateText(file, `${before ? `${before}\n\n` : ""}${block}\n\n${after}\n`);
+        return;
+    }
+    writeCandidateText(file, `${cleaned.trimEnd()}\n\n${block}\n`);
 }
 function candidateFullIdentity(value) {
     if (!candidateRecord(value))
@@ -181,7 +282,7 @@ export function pendingCandidateFullReviews(cwd, status) {
             continue;
         seen.add(sourceReport);
         const source = readTextFile(path.resolve(cwd, sourceReport));
-        if (!source.ok || !/^## Full Review Handover\b/m.test(source.text))
+        if (!source.ok || !hasCandidateHeading(source.text, "Full Review Handover"))
             continue;
         const handover = candidateSection(source.text, "Full Review Handover");
         const link = candidateRecord(handover) ? handover : {};
@@ -230,8 +331,41 @@ export function pendingCandidateFullReviews(cwd, status) {
 }
 export function candidateFullCompletionProblem(cwd, pending, report, step, group, attempt) {
     const input = pending.input;
-    if (input === null)
-        return "pending full review provenance is uncertain; restart full review within the existing allowance";
+    const head = git(cwd, ["rev-parse", "HEAD"]);
+    if (input === null) {
+        const expectedStep = pending.mode === "holistic" ? "build-plan-verify-holistic" : "build-plan-verify";
+        const targetGroup = pending.group ?? group;
+        if (step !== expectedStep ||
+            (pending.mode === "group" &&
+                ((pending.group !== null && group !== pending.group) || targetGroup === undefined)))
+            return "pending full review provenance is uncertain; restart full review within the existing allowance";
+        const read = readTextFile(path.resolve(cwd, report));
+        const coverage = read.ok ? readCandidateCoverage(read.text) : null;
+        if (head === null ||
+            coverage === null ||
+            coverage.scope !== "full" ||
+            coverage.observational ||
+            coverage.partial ||
+            coverage.retained.length > 0 ||
+            coverage.currentRevision !== head ||
+            (attempt !== undefined && coverage.attempt !== attempt))
+            return "pending full review provenance is uncertain; restart full review within the existing allowance";
+        const plan = git(cwd, ["show", `${head}:${coverage.plan}`]);
+        const parsed = parsePlanBlocks(plan ?? "");
+        const tasks = parsed.tasks.filter((task) => pending.mode === "holistic" || task.group === targetGroup);
+        const resolvedReport = path.resolve(cwd, report);
+        if (plan === null ||
+            parsed.errors.length ||
+            !tasks.length ||
+            coverage.fresh.length !== tasks.length ||
+            new Set(coverage.fresh.map((item) => item.task)).size !== tasks.length ||
+            tasks.some((task) => !coverage.fresh.some((item) => item.task === task.task &&
+                item.revision === head &&
+                item.source !== undefined &&
+                path.resolve(cwd, item.source) === resolvedReport)))
+            return "pending full review is missing complete fresh coverage";
+        return null;
+    }
     if (step !== (input.mode === "group" ? "build-plan-verify" : "build-plan-verify-holistic") ||
         (input.mode === "group" && group !== input.group) ||
         attempt !== input.attempt ||
@@ -239,7 +373,11 @@ export function candidateFullCompletionProblem(cwd, pending, report, step, group
         return "pending full review requires its matching step, attempt and destination report";
     const read = readTextFile(path.resolve(cwd, report));
     const coverage = read.ok ? readCandidateCoverage(read.text) : null;
-    if (coverage === null ||
+    const revisionMatchesHead = head !== null &&
+        (head === input.currentRevision ||
+            git(cwd, ["merge-base", input.currentRevision, head]) === input.currentRevision);
+    if (!revisionMatchesHead ||
+        coverage === null ||
         coverage.scope !== "full" ||
         coverage.observational ||
         coverage.partial ||
@@ -250,10 +388,9 @@ export function candidateFullCompletionProblem(cwd, pending, report, step, group
         coverage.plan !== input.plan ||
         coverage.planRevision !== input.planRevision ||
         coverage.reviewedRevision !== input.reviewedRevision ||
-        coverage.currentRevision !== input.currentRevision ||
-        git(cwd, ["rev-parse", "HEAD"]) !== input.currentRevision)
+        coverage.currentRevision !== head)
         return "pending full review coverage identity or revision does not match";
-    const plan = git(cwd, ["show", `${input.currentRevision}:${input.plan}`]);
+    const plan = git(cwd, ["show", `${head}:${input.plan}`]);
     const parsed = parsePlanBlocks(plan ?? "");
     const tasks = parsed.tasks.filter((task) => input.mode === "holistic" || task.group === input.group);
     if (plan === null ||
@@ -262,7 +399,7 @@ export function candidateFullCompletionProblem(cwd, pending, report, step, group
         coverage.fresh.length !== tasks.length ||
         new Set(coverage.fresh.map((item) => item.task)).size !== tasks.length ||
         tasks.some((task) => !coverage.fresh.some((item) => item.task === task.task &&
-            item.revision === input.currentRevision &&
+            item.revision === head &&
             item.source === input.destinationReport)))
         return "pending full review is missing complete fresh coverage";
     return null;
@@ -299,13 +436,10 @@ function candidateObligation(value) {
 }
 /** Read revision-bound evidence from the existing report body, never its verdict alone. */
 export function readCandidateCoverage(text) {
-    const sections = [...text.matchAll(/^## Review Coverage\s*\n+```json\n([\s\S]*?)\n```/gm)];
-    if (sections.length !== 1)
-        return null;
-    const parsed = parseJson(sections[0][1]);
-    if (!parsed.ok || !candidateRecord(parsed.value))
+    const raw = candidateSection(text, "Review Coverage");
+    if (!candidateRecord(raw))
         return null;
-    const value = parsed.value;
+    const value = raw;
     if (typeof value.run !== "number" ||
         !Number.isSafeInteger(value.run) ||
         value.run < 1 ||
@@ -372,7 +506,22 @@ function candidateStatus(input) {
     return start === undefined ? null : rows.slice(rows.indexOf(start));
 }
 function candidateTaskIdentity(task) {
-    return task.text.replace(/- \[[ x]\] \*\*TASK /g, "- [ ] **TASK ");
+    return task.text.replace(/- \[[ xX]\] \*\*TASK /g, "- [ ] **TASK ");
+}
+function candidateSourceVerifiedTasks(text) {
+    const header = text.split("<!-- verdict:end -->")[0] ?? "";
+    const match = /^Tasks:\s*(.+)$/m.exec(header);
+    if (!match)
+        return new Set();
+    const tasks = new Set();
+    for (const token of match[1].split(/[\s,]+/).filter(Boolean)) {
+        if (token.toLowerCase() === "none")
+            continue;
+        if (!/^[1-9][0-9]*$/.test(token))
+            return new Set();
+        tasks.add(Number(token));
+    }
+    return tasks;
 }
 function candidateMatrixRows(text, task) {
     return (derivedTestMatrix(text)?.rows ?? [])
@@ -410,7 +559,7 @@ function candidatePlanRemainder(text, originalTasks) {
 }
 /** Candidate coverage never supplies production completion, even with a clean verdict. */
 export function candidateCompletionProblem(text) {
-    if (!/^## Review Coverage\b/m.test(text))
+    if (!hasCandidateHeading(text, "Review Coverage"))
         return null;
     const coverage = readCandidateCoverage(text);
     if (coverage === null)
@@ -490,6 +639,9 @@ export function selectCandidateReview(input, log) {
         !originalTasks.length ||
         new Set(originalTasks.map((task) => task.task)).size !== originalTasks.length)
         reasons.push("missing or invalid plan revision evidence");
+    if (git(input.cwd, ["merge-base", input.planRevision, input.reviewedRevision]) !==
+        input.planRevision)
+        reasons.push("plan revision is not an ancestor of reviewed history");
     if (git(input.cwd, ["merge-base", input.reviewedRevision, input.currentRevision]) !==
         input.reviewedRevision)
         reasons.push("reviewed revision is not an ancestor of current history");
@@ -498,12 +650,17 @@ export function selectCandidateReview(input, log) {
         "--reverse",
         `${input.reviewedRevision}..${input.currentRevision}`,
     ]);
+    const planCommits = git(input.cwd, [
+        "rev-list",
+        "--reverse",
+        `${input.planRevision}..${input.currentRevision}`,
+    ]);
     const merges = git(input.cwd, [
         "rev-list",
         "--min-parents=2",
-        `${input.reviewedRevision}..${input.currentRevision}`,
+        `${input.planRevision}..${input.currentRevision}`,
     ]);
-    if (commits === null || merges === null || merges.trim())
+    if (commits === null || planCommits === null || merges === null || merges.trim())
         reasons.push("merged or unavailable comparison history");
     if (baseline !== null) {
         const union = [...baseline.fresh, ...baseline.retained];
@@ -541,7 +698,23 @@ export function selectCandidateReview(input, log) {
             reasons.push("source report lacks matching active-run completion evidence");
         }
     }
-    for (const revision of (commits ?? "").split("\n").filter(Boolean)) {
+    const hasVerifiedSourceRow = rows?.some((row) => row.type === "step-done" &&
+        row.step === "build-plan-verify" &&
+        row.status === "DONE" &&
+        row.parentSha === input.reviewedRevision &&
+        Array.isArray(row.artifacts) &&
+        row.artifacts.includes(input.sourceReport)) ?? false;
+    const verifiedTasks = hasVerifiedSourceRow && source.ok
+        ? candidateSourceVerifiedTasks(source.text)
+        : new Set();
+    const planSnapshots = [
+        ...new Set([
+            ...(planCommits ?? "").split("\n").filter(Boolean),
+            input.reviewedRevision,
+            input.currentRevision,
+        ]),
+    ];
+    for (const revision of planSnapshots) {
         const text = git(input.cwd, ["show", `${revision}:${input.plan}`]);
         const snapshot = parsePlanBlocks(text ?? "");
         if (text === null ||
@@ -559,16 +732,10 @@ export function selectCandidateReview(input, log) {
                     JSON.stringify(candidateMatrixRows(original ?? "", task.task))) {
                 reasons.push(`intermediate earlier obligation changed for task ${task.task}`);
             }
-            if (next?.done &&
-                !task.done &&
-                !rows?.some((row) => row.type === "step-done" &&
-                    row.step === "build-plan-verify" &&
-                    row.status === "DONE" &&
-                    row.parentSha === input.reviewedRevision &&
-                    typeof row.tasks === "string" &&
-                    row.tasks.split(/[,\s]+/).includes(String(task.task)) &&
-                    Array.isArray(row.artifacts) &&
-                    row.artifacts.includes(input.sourceReport))) {
+            if (next !== undefined && !next.done && task.done) {
+                reasons.push(`task ${task.task} unticked without backing`);
+            }
+            if (next?.done && !task.done && !verifiedTasks.has(task.task)) {
                 reasons.push(`task ${task.task} tick lacks matching active-run evidence`);
             }
         }
@@ -591,11 +758,21 @@ export function selectCandidateReview(input, log) {
         `${input.reviewedRevision}...${input.currentRevision}`,
         ...excludeSpec(),
     ]);
-    if (diff.ok &&
-        expectedDiff !== null &&
-        expectedDiff.trim() &&
-        diff.text.trim() !== expectedDiff.trim())
-        reasons.push("comparison artifact does not cover the complete current range");
+    if (diff.ok && expectedDiff !== null) {
+        if (expectedDiff.trim()) {
+            if (diff.text.trim() !== expectedDiff.trim())
+                reasons.push("comparison artifact does not cover the complete current range");
+        }
+        else {
+            const suffix = `outside ${DIFF_EXCLUDES.join(", ")}.`;
+            const exactEmpty = `No changes in ${input.reviewedRevision}...${input.currentRevision} ${suffix}`;
+            const headEmpty = `No changes in ${input.reviewedRevision}...HEAD ${suffix}`;
+            const actual = diff.text.trim();
+            const matchesHeadEmpty = actual === headEmpty && git(input.cwd, ["rev-parse", "HEAD"]) === input.currentRevision;
+            if (actual !== exactEmpty && !matchesHeadEmpty)
+                reasons.push("comparison artifact does not cover the complete current range");
+        }
+    }
     if (changed === null || completeDiff === null || expectedDiff === null)
         reasons.push("complete comparison paths or diff unavailable");
     const fresh = [];
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index 5299d2389..9bfa87530 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -25,7 +25,7 @@ import { loadPerCoreLimit } from "../../shared/settings.js";
 import { isResumable, runProgress, WORKFLOW_STEPS } from "./step-table.js";
 import { hostChat, planFiles, runStatusRows } from "./run-facts.js";
 import { finalizeCompactionAdvice, prepareCompactionAdvice, } from "./compaction-advice.js";
-import { decisionHeader, skipProblem, sourceChangedSinceVerify } from "./open-decision.js";
+import { decisionHeader, hasOpenTakeover, readRunPlan, skipProblem, sourceChangedSinceVerify, } from "./open-decision.js";
 import { activeRunRows, assignFindingIds, countedItems, findingGoal, matchRoundFindings, mergeFindings, mergeSectionFindings, orderReportPaths, parseFindings, parseSectionFindings, reportSection, reviewSectionText, sectionLines, snapshotFindings, } from "./review-findings.js";
 import { fidProblem, normaliseFid, readIssueTracker } from "./fids.js";
 import { scrubSecrets } from "./scrub-secrets.js";
@@ -1376,8 +1376,14 @@ async function finish(ctx) {
         }
     }
     const pendingFull = workflow === "build" ? pendingCandidateFullReviews(ctx.cwd, file) : [];
+    const takeoverStepAllowed = pendingFull.length > 0 &&
+        (step === "build-plan-tasks" || step === "build-plan-tests") &&
+        (() => {
+            const runPlan = readRunPlan(file);
+            return runPlan !== null && hasOpenTakeover(runPlan.text, file);
+        })();
     for (const pending of pendingFull) {
-        if (step === "build-decision")
+        if (step === "build-decision" || takeoverStepAllowed)
             continue;
         const problems = artifacts
             .filter((artifact) => !isUrl(artifact))
@@ -2134,6 +2140,32 @@ async function finish(ctx) {
             ctx.log(`compaction advice error (fail-open): ${detail}`);
         }
     };
+    const shouldClearPendingFull = pendingFull.length > 0 &&
+        (step === "build-plan-verify" || step === "build-plan-verify-holistic");
+    const clearedPendingBackups = new Map();
+    const restorePendingFull = () => {
+        for (const [absPath, original] of clearedPendingBackups) {
+            fs.writeFileSync(absPath, original);
+        }
+    };
+    if (shouldClearPendingFull) {
+        for (const pending of pendingFull) {
+            for (const rel of [pending.artifact, pending.sourceReport]) {
+                const abs = path.resolve(ctx.cwd, rel);
+                if (!clearedPendingBackups.has(abs) && fs.existsSync(abs)) {
+                    clearedPendingBackups.set(abs, fs.readFileSync(abs, "utf-8"));
+                }
+            }
+        }
+        try {
+            for (const pending of pendingFull)
+                clearCandidateFullReview(ctx.cwd, pending);
+        }
+        catch (err) {
+            restorePendingFull();
+            throw err;
+        }
+    }
     if (planTick !== undefined && planTick.ticked.length > 0)
         fs.writeFileSync(planTick.planFile, planTick.nextText);
     let written;
@@ -2155,14 +2187,18 @@ async function finish(ctx) {
     }
     catch (err) {
         rollbackAdviceRow();
+        restorePendingFull();
         if (planTick !== undefined && planTick.ticked.length > 0)
             fs.writeFileSync(planTick.planFile, planTick.originalText);
         throw err;
     }
     if (written.code !== EXIT.OK && written.code !== EXIT.NEEDS_HUMAN)
         rollbackAdviceRow();
-    if (written.code !== EXIT.OK && planTick !== undefined && planTick.ticked.length > 0)
-        fs.writeFileSync(planTick.planFile, planTick.originalText);
+    if (written.code !== EXIT.OK) {
+        restorePendingFull();
+        if (planTick !== undefined && planTick.ticked.length > 0)
+            fs.writeFileSync(planTick.planFile, planTick.originalText);
+    }
     if (written.code === EXIT.OK && planTick !== undefined) {
         for (const n of planTick.ticked)
             ctx.log(`ticked TASK ${n}`);
@@ -2185,10 +2221,6 @@ async function finish(ctx) {
         placeholders: [],
     });
     const pass = checks.every((c) => c.ok);
-    if (pass && written.code === EXIT.OK && step !== "build-decision") {
-        for (const pending of pendingFull)
-            clearCandidateFullReview(ctx.cwd, pending);
-    }
     for (const c of checks.filter((x) => !x.ok))
         ctx.log(`${c.check}: ${c.detail}`);
     ctx.emit({
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 9543e64f5..801eda5fe 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -956,3 +956,4 @@
 {"schema":3,"ts":1798286548946,"firstTs":1798282044379,"updates":2,"kind":"deferral","key":"1293-codex-antigravity-cloud-workers","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-apply-review","subagent":"bkit-design-update","model":"claude-opus-5-5"},"references":["1293","docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md § Out of Scope","docs/plans/202612/logs/1293-feature-run-cloud/design-v2-reviewed.md § Out of Scope (Codex Cloud and Antigravity remote agents as cloud workers)","docs/plans/202612/logs/1293-feature-run-cloud/design-v2-reviewed.md § Risks & Open Questions Q-G","docs/plans/202612/logs/1293-feature-run-cloud/design-review-2.md § OUT OF SCOPE","docs/plans/202612/logs/1293-feature-run-cloud/design-spike.md C12","719-codex-cloud-no-session-guard",".bkit/core/.bkit/cloud.md:31"],"type":"feature","category":"agentic","severity":"MEDIUM","reason":"hard-blocked","summary":"Codex Cloud and Antigravity remote agents cannot be managed cloud workers until a push to the feat branch and hook execution are proven","description":"Codex: in the 2026-12-26 live test, codex exec --cloud --json started a session with no --env and printed a thread id, the session started on a branch named work and had to be told to fetch the feat branch, and codex exec resume --cloud continued it. Its push was refused with a 403 (Permission denied), which may come from how Codex's GitHub access was set up; the test did not establish which. Whether bkit's hooks run there is unknown. Antigravity: its remote-agent page lists print mode and conversation paths among features not yet available in --remote-agent sessions, and no probe ran. A worker whose guard may not run, landing code on local dev with no PR review, would loosen security, so both hosts warn once and run local workers only (grill Q9). The operability review of both hosts waits for the same probes.","remediation":"Give Codex's GitHub connection push rights, then probe each host live: start a session on a pushed feat branch, send it a message from outside, push to that branch, and confirm a bkit hook and the pre-push hook fire; then add the host row as supported.","status":"OPEN"}
 {"schema":3,"ts":1798286548947,"firstTs":1798286548947,"updates":1,"kind":"deferral","key":"vale-write-good-package-unpinned","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-apply-review","subagent":"bkit-design-update","model":"claude-opus-5-5"},"references":["1293","docs/plans/202612/logs/1293-feature-run-cloud/design-spike.md C16","docs/plans/202612/logs/1293-feature-run-cloud/design-v2-reviewed.md § Out of Scope (Pinning the write-good package in .vale.ini)","docs/plans/202612/logs/1293-feature-run-cloud/design-v2-reviewed.md § Risks & Open Questions Prerequisites",".vale.ini:5"],"type":"issue","category":"tooling","severity":"MEDIUM","reason":"scope-declared","summary":".vale.ini Packages = write-good has no version, so vale sync on a fresh machine can install newer rules that fail prose on untouched files","description":"In the #1293 live test in the Claude cloud, vale sync got a 403 when reading the write-good release list and installed the newest rules. bkit ci prose then failed with 3 errors and 4494 warnings, all in files the push did not touch. With write-good v0.4.1, the version this machine resolves, the same push passed bkit:gate:min in 100 s. The #1293 design names pinning as a prerequisite for cloud builds and keeps the fix out of its scope; whether it gets its own issue is the owner's call.","remediation":"Pin the write-good package in .vale.ini to the version bkit's prose gate passes with (v0.4.1 in the test), and check vale sync installs it on a clean machine.","status":"OPEN"}
 {"schema":3,"ts":1798328995768,"firstTs":1798083181288,"updates":2,"kind":"deferral","key":"1234-antigravity-app-owner-answer-prompt-not-seen","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["1234",".bkit/core/.bkit/providers.md","1282","1358"],"reason":"hard-blocked","status":"CLOSED","severity":"LOW","type":"issue","category":"testing","summary":"The owner-answer prompt is proven in the Antigravity app as well as on the Antigravity CLI.","description":"Seen live on 2026-12-27 in Antigravity app 2.43.1, Turbo preset, in the manager chat of an active managed run: the approval card showed the hook's reason and the full `decisions apply --by=owner` command. The owner allowed it and the answer was recorded with `by: owner`.","remediation":"Done: the Antigravity App row of the verification record in .bkit/core/.bkit/providers.md now says `prompted`."}
+{"schema":3,"ts":1798350681785,"firstTs":1798350681785,"updates":1,"kind":"deferral","key":"1236-build-verify-narrower-challenge-low-bkit-core-engine-commands-workflow-context-ts-806-d3e172c7","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1236-build-verify-narrower"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`selectCandidateReview` falsely marks complete diffs as partial via substring `includes(PARTIAL_MARK)` and returns octal-quoted non-ASCII Unicode filenames in `expansionPaths` and `changedPaths`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/context.ts:806: `selectCandidateReview` falsely marks complete diffs as partial via substring `includes(PARTIAL_MARK)` and returns octal-quoted non-ASCII Unicode filenames in `expansionPaths` and `changedPaths`. Done when: `selectCandidateReview` checks line 1 of `diff.text` for the partial-diff header (`# partial diff coverage:`) instead of a whole-body substring match, and passes `-c core.quotepath=false` (or `-z`) to `git diff --name-only` and `git ls-tree -r --name-only` so non-ASCII Unicode paths stay unquoted in `expansionPaths` and `changedPaths`.","source":".bkit/core/engine/commands/workflow/context.ts:806","status":"OPEN"}
