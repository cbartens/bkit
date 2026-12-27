diff --git a/.bkit/core/engine/commands/workflow/context.ts b/.bkit/core/engine/commands/workflow/context.ts
index fbc76f3c7..9a93f7209 100644
--- a/.bkit/core/engine/commands/workflow/context.ts
+++ b/.bkit/core/engine/commands/workflow/context.ts
@@ -436,10 +436,11 @@ export function candidateUnresolvedGapProblems(
   return problems;
 }
 
-function candidateFullIdentity(value: unknown): value is CandidateFullReview {
+type SerializedCandidateFullReview = Omit<CandidateFullReview, "cwd">;
+
+function candidateFullIdentity(value: unknown): value is SerializedCandidateFullReview {
   if (!candidateRecord(value)) return false;
   for (const field of [
-    "cwd",
     "invocation",
     "plan",
     "planRevision",
@@ -478,7 +479,7 @@ export function persistCandidateFullReview(
   input: CandidateFullReview,
   log?: (message: string) => void,
 ): void {
-  if (!candidateFullIdentity(input))
+  if (typeof input.cwd !== "string" || !input.cwd || !candidateFullIdentity(input))
     throw new CommandError(EXIT.USAGE, "pending full review identity is incomplete");
   requireContainedCandidatePath(input.cwd, input.status, "pending full review status");
   const sourceFile = requireContainedCandidatePath(
@@ -500,14 +501,20 @@ export function persistCandidateFullReview(
   requireContainedCandidatePath(input.cwd, input.plan, "pending full review plan");
   for (const pending of pendingCandidateFullReviews(input.cwd, input.status)) {
     if (
-      pending.input !== null &&
-      (pending.input.run !== input.run ||
-        pending.input.attempt !== input.attempt ||
-        pending.input.invocation !== input.invocation ||
-        pending.input.currentRevision !== input.currentRevision ||
-        pending.input.plan !== input.plan ||
-        pending.input.group !== input.group ||
-        pending.input.mode !== input.mode)
+      pending.input === null ||
+      pending.input.run !== input.run ||
+      pending.input.attempt !== input.attempt ||
+      pending.input.invocation !== input.invocation ||
+      pending.input.plan !== input.plan ||
+      pending.input.planRevision !== input.planRevision ||
+      pending.input.reviewedRevision !== input.reviewedRevision ||
+      pending.input.currentRevision !== input.currentRevision ||
+      pending.input.sourceReport !== input.sourceReport ||
+      pending.input.destinationReport !== input.destinationReport ||
+      pending.input.artifact !== input.artifact ||
+      pending.input.group !== input.group ||
+      pending.input.mode !== input.mode ||
+      pending.input.requiredScope !== input.requiredScope
     )
       throw new CommandError(
         EXIT.USAGE,
@@ -530,13 +537,14 @@ export function persistCandidateFullReview(
   const source = readTextFile(sourceFile);
   if (!source.ok)
     throw new CommandError(EXIT.USAGE, "pending full review source report is missing");
-  const context = readTextFile(artifact);
+  const { cwd: _cwd, ...persistedInput } = input;
   const obligation = {
-    ...input,
+    ...persistedInput,
     range: `${input.reviewedRevision}...${input.currentRevision}`,
     selectedSources: [input.status, input.sourceReport],
   };
   writeCandidateSection(sourceFile, source.text, "Full Review Handover", obligation);
+  const context = readTextFile(artifact);
   writeCandidateSection(
     artifact,
     context.ok ? context.text : "# Selected context\n",
@@ -584,7 +592,7 @@ export function pendingCandidateFullReviews(
       ? candidateSection(context.text, "Pending Full Review")
       : null;
     const value = candidateFullIdentity(handover) ? handover : contextIdentity;
-    const identityFields: Array<keyof CandidateFullReview> = [
+    const identityFields: Array<keyof SerializedCandidateFullReview> = [
       "run",
       "attempt",
       "invocation",
@@ -936,9 +944,42 @@ export function candidateCompletionProblem(text: string): string | null {
   const coverage = readCandidateCoverage(text);
   if (coverage === null)
     return "invalid candidate review coverage cannot complete production verification";
-  return coverage.scope !== "full" || coverage.observational || coverage.retained.length > 0
-    ? "observational candidate coverage cannot tick tasks or complete production verification"
-    : null;
+  if (coverage.scope !== "full" || coverage.observational || coverage.retained.length > 0)
+    return "observational candidate coverage cannot tick tasks or complete production verification";
+  if (
+    coverage.partial === true ||
+    coverage.fresh.length === 0 ||
+    new Set(coverage.fresh.map((item) => item.task)).size !== coverage.fresh.length
+  )
+    return "partial, empty or duplicate review coverage cannot tick tasks or complete production verification";
+  return null;
+}
+
+function candidateDecisionQuestionBlock(text: string, q: number): string | null {
+  const lines = text.split(/\r?\n/);
+  const startRe = new RegExp(`^\\*\\*Q${q}\\b`);
+  let codeFence: string | null = null;
+  let start = -1;
+  for (let i = 0; i < lines.length; i++) {
+    const line = lines[i]!;
+    if (codeFence === null && startRe.test(line)) {
+      start = i;
+      break;
+    }
+    codeFence = nextFence(line, codeFence);
+  }
+  if (start === -1) return null;
+  let end = lines.length;
+  codeFence = null;
+  for (let j = start + 1; j < lines.length; j++) {
+    const line = lines[j]!;
+    if (codeFence === null && (/^\*\*Q\d+\b/.test(line) || /^#{1,6}\s/.test(line))) {
+      end = j;
+      break;
+    }
+    codeFence = nextFence(line, codeFence);
+  }
+  return lines.slice(start, end).join("\n");
 }
 
 function candidateAdditionBacked(
@@ -946,9 +987,21 @@ function candidateAdditionBacked(
   task: PlanTaskBlock,
   rows: Record<string, unknown>[],
 ): boolean {
+  const foldedAnswers = new Map<string, Record<string, unknown>>();
   for (const row of rows) {
     if (
       row.type !== "decision-answer" ||
+      typeof row.file !== "string" ||
+      typeof row.q !== "number" ||
+      !Number.isSafeInteger(row.q) ||
+      row.q < 1
+    )
+      continue;
+    const resolved = resolveContainedCandidatePath(input.cwd, row.file);
+    foldedAnswers.set(`${resolved ?? row.file}\0${row.q}`, row);
+  }
+  for (const row of foldedAnswers.values()) {
+    if (
       row.assumed !== false ||
       row.by !== "owner" ||
       typeof row.file !== "string" ||
@@ -962,9 +1015,11 @@ function candidateAdditionBacked(
     const decisionFile = resolveContainedCandidatePath(input.cwd, row.file);
     if (decisionFile === null) continue;
     const decision = readTextFile(decisionFile);
-    if (!decision.ok || !new RegExp(`^Fix task: ${task.task}$`, "m").test(decision.text)) continue;
-    const question = decision.text.match(new RegExp(`\\*\\*Q${row.q}[^\\n]*`))?.[0];
-    const finding = question?.match(/\bC\d+-\d+\b/)?.[0];
+    if (!decision.ok) continue;
+    const block = candidateDecisionQuestionBlock(decision.text, row.q);
+    if (block === null || !new RegExp(`^Fix task: ${task.task}$`, "m").test(block)) continue;
+    const headerLine = block.split("\n")[0] ?? "";
+    const finding = headerLine.match(/\bC\d+-\d+\b/)?.[0] ?? block.match(/\bC\d+-\d+\b/)?.[0];
     if (finding === undefined || !task.text.includes(finding)) continue;
     if (
       rows.some(
diff --git a/.bkit/core/engine/commands/workflow/review.integration.test.ts b/.bkit/core/engine/commands/workflow/review.integration.test.ts
index 56213c27b..b0982d4e9 100644
--- a/.bkit/core/engine/commands/workflow/review.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/review.integration.test.ts
@@ -1911,6 +1911,489 @@ describe("disabled candidate challenge round 1 findings (group 5)", () => {
   });
 });
 
+describe("disabled candidate challenge round 1 findings (group 6)", () => {
+  it("challenge addition requires folded Fix now answer on its own question block", () => {
+    const { input, reviewed, current } = candidateFixture();
+    const baseRows = readStatusRows();
+    const baseChallengeRow = {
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
+          key: findingKey("src/c.ts:1", "HIGH", "Binding repair"),
+          severity: "HIGH",
+          location: "src/c.ts:1",
+          title: "Binding repair",
+          goal: "in",
+          confidence: "likely",
+          confidenceMarked: true,
+        },
+        {
+          id: "C1-2",
+          key: findingKey("src/d.ts:1", "MEDIUM", "Secondary follow-up"),
+          severity: "MEDIUM",
+          location: "src/d.ts:1",
+          title: "Secondary follow-up",
+          goal: "in",
+          confidence: "likely",
+          confidenceMarked: true,
+        },
+      ],
+    };
+
+    const planWithChallengeTasks = (
+      tasks: Array<{
+        n: number;
+        finding: string;
+        file: string;
+        testFile: string;
+        testName: string;
+      }>,
+    ): string => {
+      const groupBlock = [
+        "<!-- bkit:group 2 start -->",
+        "### TASK GROUP 2: Challenge fix",
+        "",
+        ...tasks.flatMap((t) => [
+          `<!-- bkit:task ${t.n} start -->`,
+          `- [ ] **TASK ${t.n}:** Repair ${t.finding}`,
+          `  - **UPDATE:** \`${t.file}\`: Repair ${t.finding}.`,
+          `  - **DONE WHEN:** ${t.finding} is fixed.`,
+          `  - **TEST FIRST:** \`${t.testFile}\` \`${t.testName}\``,
+          `<!-- bkit:task ${t.n} end -->`,
+          "",
+        ]),
+        "<!-- bkit:group 2 end -->",
+      ].join("\n");
+      const matrixRows = tasks
+        .map((t) => `| ${t.testName} | Unit | \`${t.testFile}\` | ${t.n} |`)
+        .join("\n");
+      return (
+        candidatePlan().replace(
+          "<!-- bkit:group 1 end -->",
+          `<!-- bkit:group 1 end -->\n\n${groupBlock}`,
+        ) + `${matrixRows}\n`
+      );
+    };
+
+    // Case 1: multi-question decision answers Q1 (C1-1, Fix task: 3) Fix now and Q2 (C1-2, Fix task: 4) Accept,
+    // while Task 4 references C1-1 — Fix task: 4 from Q2 must not back Task 4 via Q1's Fix now answer.
+    git("checkout", "-q", "-b", "task20-cross-question", current);
+    write(
+      CANDIDATE_PLAN,
+      planWithChallengeTasks([
+        {
+          n: 3,
+          finding: "C1-1",
+          file: "src/c.ts",
+          testFile: "src/c.test.ts",
+          testName: "repairs C1-1",
+        },
+        {
+          n: 4,
+          finding: "C1-1",
+          file: "src/d.ts",
+          testFile: "src/d.test.ts",
+          testName: "repairs C1-1 follow-up",
+        },
+      ]),
+    );
+    write("src/c.ts", "export const c = 1;\n");
+    write(
+      "src/c.test.ts",
+      "import { expect, it } from 'vitest';\nimport { c } from './c';\nit('repairs C1-1', () => expect(c).toBe(1));\n",
+    );
+    write("src/d.ts", "export const d = 1;\n");
+    write(
+      "src/d.test.ts",
+      "import { expect, it } from 'vitest';\nimport { d } from './d';\nit('repairs C1-1 follow-up', () => expect(d).toBe(1));\n",
+    );
+    const crossDecision = `${LOG_DIR}/build-decision-challenge-cross.md`;
+    write(
+      crossDecision,
+      [
+        "Question: CHALLENGE",
+        "From: challenge",
+        "",
+        "**Q1 — C1-1 Binding repair:** fix it?",
+        "A) Fix now — TASK 3 repairs C1-1",
+        "B) Stop — stop",
+        "Recommended: A) Fix now — TASK 3 repairs C1-1",
+        "Fix task: 3",
+        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+        "",
+        "**Q2 — C1-2 Secondary follow-up:** accept or fix?",
+        "A) Accept — accept C1-2",
+        "B) Fix now — TASK 4 repairs C1-2",
+        "Recommended: A) Accept — accept C1-2",
+        "Fix task: 4",
+        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+        "",
+      ].join("\n"),
+    );
+    writeStatusRows([
+      ...baseRows,
+      baseChallengeRow,
+      {
+        type: "decision-counts",
+        workflow: "build",
+        at: "2026-12-14T10:06:30Z",
+        file: crossDecision,
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-14T10:07:00Z",
+        file: crossDecision,
+        q: 1,
+        answer: "Fix now — TASK 3 repairs C1-1",
+        by: "owner",
+        assumed: false,
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-14T10:07:30Z",
+        file: crossDecision,
+        q: 2,
+        answer: "Accept — accept C1-2",
+        by: "owner",
+        assumed: false,
+      },
+    ]);
+    git(
+      "add",
+      CANDIDATE_PLAN,
+      STATUS,
+      crossDecision,
+      "src/c.ts",
+      "src/c.test.ts",
+      "src/d.ts",
+      "src/d.test.ts",
+    );
+    git("commit", "-q", "-m", "cross-question challenge addition");
+    const revCross = git("rev-parse", "HEAD");
+    expect(bkit("context", "diff", `--base=${reviewed}`, `--artifact=${input.diff}`).status).toBe(
+      0,
+    );
+    const selectedCross = selectCandidateReview({ ...input, currentRevision: revCross });
+    expect(selectedCross.scope).toBe("full");
+    expect(selectedCross.reasons.join(" ")).toMatch(/task 4.*challenge decision/i);
+
+    // Case 2: an earlier Q1 Fix now row superseded by a later Q1 Stop row must not back Task 3.
+    git("checkout", "-q", "-b", "task20-superseded", current);
+    write(
+      CANDIDATE_PLAN,
+      planWithChallengeTasks([
+        {
+          n: 3,
+          finding: "C1-1",
+          file: "src/c.ts",
+          testFile: "src/c.test.ts",
+          testName: "repairs C1-1",
+        },
+      ]),
+    );
+    write("src/c.ts", "export const c = 1;\n");
+    write(
+      "src/c.test.ts",
+      "import { expect, it } from 'vitest';\nimport { c } from './c';\nit('repairs C1-1', () => expect(c).toBe(1));\n",
+    );
+    const supersededDecision = `${LOG_DIR}/build-decision-challenge-superseded.md`;
+    write(
+      supersededDecision,
+      [
+        "Question: CHALLENGE",
+        "From: challenge",
+        "",
+        "**Q1 — C1-1 Binding repair:** fix it?",
+        "A) Fix now — TASK 3 repairs C1-1",
+        "B) Stop — stop",
+        "Recommended: A) Fix now — TASK 3 repairs C1-1",
+        "Fix task: 3",
+        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+        "",
+      ].join("\n"),
+    );
+    writeStatusRows([
+      ...baseRows,
+      baseChallengeRow,
+      {
+        type: "decision-counts",
+        workflow: "build",
+        at: "2026-12-14T10:06:30Z",
+        file: supersededDecision,
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-14T10:07:00Z",
+        file: supersededDecision,
+        q: 1,
+        answer: "Fix now — TASK 3 repairs C1-1",
+        by: "owner",
+        assumed: false,
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-14T10:08:00Z",
+        file: supersededDecision,
+        q: 1,
+        answer: "Stop — stop",
+        by: "owner",
+        assumed: false,
+      },
+    ]);
+    git("add", CANDIDATE_PLAN, STATUS, supersededDecision, "src/c.ts", "src/c.test.ts");
+    git("commit", "-q", "-m", "superseded challenge addition");
+    const revSuperseded = git("rev-parse", "HEAD");
+    expect(bkit("context", "diff", `--base=${reviewed}`, `--artifact=${input.diff}`).status).toBe(
+      0,
+    );
+    const selectedSuperseded = selectCandidateReview({ ...input, currentRevision: revSuperseded });
+    expect(selectedSuperseded.scope).toBe("full");
+    expect(selectedSuperseded.reasons.join(" ")).toMatch(/task 3.*challenge decision/i);
+
+    // Case 3: Q1 answer must not collide with a Q10 question heading.
+    git("checkout", "-q", "-b", "task20-q1-q10", current);
+    write(
+      CANDIDATE_PLAN,
+      planWithChallengeTasks([
+        {
+          n: 3,
+          finding: "C1-1",
+          file: "src/c.ts",
+          testFile: "src/c.test.ts",
+          testName: "repairs C1-1",
+        },
+      ]),
+    );
+    write("src/c.ts", "export const c = 1;\n");
+    write(
+      "src/c.test.ts",
+      "import { expect, it } from 'vitest';\nimport { c } from './c';\nit('repairs C1-1', () => expect(c).toBe(1));\n",
+    );
+    const q10Decision = `${LOG_DIR}/build-decision-challenge-q10.md`;
+    write(
+      q10Decision,
+      [
+        "Question: CHALLENGE",
+        "From: challenge",
+        "",
+        "**Q10 — C1-1 Binding repair:** fix it?",
+        "A) Fix now — TASK 3 repairs C1-1",
+        "B) Stop — stop",
+        "Recommended: A) Fix now — TASK 3 repairs C1-1",
+        "Fix task: 3",
+        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+        "",
+      ].join("\n"),
+    );
+    writeStatusRows([
+      ...baseRows,
+      baseChallengeRow,
+      { type: "decision-counts", workflow: "build", at: "2026-12-14T10:06:30Z", file: q10Decision },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-14T10:07:00Z",
+        file: q10Decision,
+        q: 1,
+        answer: "Fix now — TASK 3 repairs C1-1",
+        by: "owner",
+        assumed: false,
+      },
+    ]);
+    git("add", CANDIDATE_PLAN, STATUS, q10Decision, "src/c.ts", "src/c.test.ts");
+    git("commit", "-q", "-m", "q1 vs q10 collision");
+    const revQ10 = git("rev-parse", "HEAD");
+    expect(bkit("context", "diff", `--base=${reviewed}`, `--artifact=${input.diff}`).status).toBe(
+      0,
+    );
+    const selectedQ10 = selectCandidateReview({ ...input, currentRevision: revQ10 });
+    expect(selectedQ10.scope).toBe("full");
+    expect(selectedQ10.reasons.join(" ")).toMatch(/task 3.*challenge decision/i);
+  });
+
+  it("persistCandidateFullReview preserves handover when artifact equals sourceReport, omits cwd, and rejects destination retargeting", () => {
+    const { input } = candidateFixture();
+    const sameFileInput = {
+      ...input,
+      artifact: CANDIDATE_SOURCE,
+      reason: "same-file handover persistence",
+      requiredScope: "full",
+    };
+    persistCandidateFullReview(sameFileInput);
+
+    const persistedText = fs.readFileSync(path.join(cwd, CANDIDATE_SOURCE), "utf-8");
+    expect(persistedText).toContain("## Full Review Handover");
+    expect(persistedText).toContain("## Pending Full Review");
+    expect(persistedText).not.toContain(cwd);
+    expect(persistedText).not.toMatch(/"cwd"\s*:/);
+
+    const pending = candidateContext.pendingCandidateFullReviews(cwd, STATUS);
+    expect(pending).toHaveLength(1);
+    expect(pending[0]).toMatchObject({
+      artifact: CANDIDATE_SOURCE,
+      sourceReport: CANDIDATE_SOURCE,
+      input: expect.objectContaining({
+        cwd,
+        destinationReport: CANDIDATE_DEST,
+      }),
+    });
+
+    // A second persist call mutating destinationReport must be rejected instead of silently overwriting.
+    expect(() =>
+      persistCandidateFullReview({
+        ...sameFileInput,
+        destinationReport: `${LOG_DIR}/build-plan-verify-1-99.md`,
+      }),
+    ).toThrow(/reset|identity|pending full review/i);
+
+    // Overwriting while an uncertain (input === null) handover is pending must also be rejected.
+    const baseWithoutHandover = persistedText
+      .replace(/## Full Review Handover[\s\S]*?(?=## Pending Full Review|$)/, "")
+      .replace(/## Pending Full Review[\s\S]*$/, "");
+    write(
+      CANDIDATE_SOURCE,
+      `${baseWithoutHandover.trimEnd()}\n\n## Full Review Handover\n\n\`\`\`json\n{"requiredScope":"full","group":1,"artifact":"${CANDIDATE_SOURCE}"}\n\`\`\`\n`,
+    );
+    expect(candidateContext.pendingCandidateFullReviews(cwd, STATUS)[0]?.input).toBeNull();
+    expect(() => persistCandidateFullReview(sameFileInput)).toThrow(
+      /reset|identity|uncertain|pending full review/i,
+    );
+  });
+
+  it("candidate coverage and handover sections handle CRLF and preserve subsequent headings when cleared", () => {
+    const { input } = candidateFixture();
+    persistCandidateFullReview({
+      ...input,
+      reason: "crlf handover handling",
+      requiredScope: "full",
+    });
+
+    const sourceText = fs.readFileSync(path.join(cwd, CANDIDATE_SOURCE), "utf-8");
+    const handoverStart = sourceText.indexOf("## Full Review Handover");
+    expect(handoverStart).toBeGreaterThan(-1);
+    const handoverBlock = sourceText.slice(handoverStart).trimEnd();
+    const withoutHandover = sourceText.slice(0, handoverStart).trimEnd();
+    const gapsIndex = withoutHandover.indexOf("## Identified Gaps Log");
+    expect(gapsIndex).toBeGreaterThan(-1);
+    const nonTerminalSource = [
+      withoutHandover.slice(0, gapsIndex).trimEnd(),
+      "",
+      handoverBlock,
+      "",
+      withoutHandover.slice(gapsIndex).trimEnd(),
+      "",
+    ].join("\r\n");
+    write(CANDIDATE_SOURCE, nonTerminalSource);
+
+    const contextText = fs.readFileSync(path.join(cwd, CANDIDATE_CONTEXT), "utf-8");
+    write(CANDIDATE_CONTEXT, contextText.replace(/\r?\n/g, "\r\n"));
+
+    const parsedCoverage = candidateContext.readCandidateCoverage(nonTerminalSource);
+    expect(parsedCoverage).not.toBeNull();
+    expect(parsedCoverage).toMatchObject({ scope: "full", run: 1, attempt: 1 });
+
+    const pending = candidateContext.pendingCandidateFullReviews(cwd, STATUS);
+    expect(pending).toHaveLength(1);
+    expect(pending[0]?.input).not.toBeNull();
+
+    candidateContext.clearCandidateFullReview(cwd, pending[0]!);
+
+    const clearedSource = fs.readFileSync(path.join(cwd, CANDIDATE_SOURCE), "utf-8");
+    expect(clearedSource).not.toContain("## Full Review Handover");
+    expect(clearedSource).toMatch(/\n\n## Identified Gaps Log\b/);
+    expect(candidateContext.readCandidateCoverage(clearedSource)).not.toBeNull();
+
+    const clearedContext = fs.readFileSync(path.join(cwd, CANDIDATE_CONTEXT), "utf-8");
+    expect(clearedContext).not.toContain("## Pending Full Review");
+    expect(candidateContext.pendingCandidateFullReviews(cwd, STATUS)).toEqual([]);
+  });
+
+  it("pending full review persistence omits local cwd path from tracked reports", () => {
+    const { input } = candidateFixture();
+    persistCandidateFullReview({
+      ...input,
+      reason: "omit local cwd from tracked artifacts",
+      requiredScope: "full",
+    });
+
+    const sourceText = fs.readFileSync(path.join(cwd, CANDIDATE_SOURCE), "utf-8");
+    const contextText = fs.readFileSync(path.join(cwd, CANDIDATE_CONTEXT), "utf-8");
+    expect(sourceText).toContain("## Full Review Handover");
+    expect(contextText).toContain("## Pending Full Review");
+    expect(sourceText).not.toContain(input.cwd);
+    expect(sourceText).not.toMatch(/"cwd"\s*:/);
+    expect(contextText).not.toContain(input.cwd);
+    expect(contextText).not.toMatch(/"cwd"\s*:/);
+
+    const pending = candidateContext.pendingCandidateFullReviews(cwd, STATUS);
+    expect(pending).toHaveLength(1);
+    expect(pending[0]?.input).toMatchObject({
+      cwd,
+      destinationReport: CANDIDATE_DEST,
+      sourceReport: CANDIDATE_SOURCE,
+      artifact: CANDIDATE_CONTEXT,
+    });
+  });
+
+  it("production verification and task ticking refuse partial or empty review coverage blocks", () => {
+    const { coverage, current } = candidateFixture();
+    const beforePlan = fs.readFileSync(path.join(cwd, CANDIDATE_PLAN), "utf-8");
+    const beforeStatus = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
+    const fullBase = {
+      ...coverage,
+      scope: "full" as const,
+      observational: false,
+      retained: [],
+      fresh: [1, 2].map((task) => ({ task, revision: current, source: CANDIDATE_DEST })),
+    };
+
+    const invalidCases = [
+      { ...fullBase, partial: true },
+      { ...fullBase, fresh: [] },
+      {
+        ...fullBase,
+        fresh: [
+          { task: 1, revision: current, source: CANDIDATE_DEST },
+          { task: 1, revision: current, source: CANDIDATE_DEST },
+        ],
+      },
+    ];
+
+    for (const invalidCoverage of invalidCases) {
+      const report = reviewBody(invalidCoverage);
+      write(CANDIDATE_DEST, report);
+      expect(candidateContext.candidateCompletionProblem(report)).not.toBeNull();
+
+      const tick = bkit(
+        "tasks",
+        "tick",
+        `--plan=${CANDIDATE_PLAN}`,
+        "--group=1",
+        `--green=${CANDIDATE_DEST}`,
+      );
+      expect(tick.status).not.toBe(0);
+      expect(fs.readFileSync(path.join(cwd, CANDIDATE_PLAN), "utf-8")).toBe(beforePlan);
+
+      const finish = candidateFinish("build-plan-verify", CANDIDATE_DEST);
+      expect(finish.status).not.toBe(0);
+      expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(beforeStatus);
+    }
+  });
+});
+
 beforeEach(() => {
   cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-review-int-")));
   env = {
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 3e06c16fe..c44bd8432 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -439,3 +439,4 @@
 {"schema":3,"ts":1798353730227,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":34,"lastConfirmed":1798353730227}
 {"schema":3,"ts":1798356753249,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":35,"lastConfirmed":1798356753249}
 {"schema":3,"ts":1798356914197,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":36,"lastConfirmed":1798356914197}
+{"schema":3,"ts":1798362798234,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":37,"lastConfirmed":1798362798234}
diff --git a/dist/commands/workflow/context.js b/dist/commands/workflow/context.js
index 17c2b216d..3da5d1817 100644
--- a/dist/commands/workflow/context.js
+++ b/dist/commands/workflow/context.js
@@ -334,7 +334,6 @@ function candidateFullIdentity(value) {
     if (!candidateRecord(value))
         return false;
     for (const field of [
-        "cwd",
         "invocation",
         "plan",
         "planRevision",
@@ -368,7 +367,7 @@ function candidateFullIdentity(value) {
 }
 /** The source report preserves the full obligation before the context copy is written. */
 export function persistCandidateFullReview(input, log) {
-    if (!candidateFullIdentity(input))
+    if (typeof input.cwd !== "string" || !input.cwd || !candidateFullIdentity(input))
         throw new CommandError(EXIT.USAGE, "pending full review identity is incomplete");
     requireContainedCandidatePath(input.cwd, input.status, "pending full review status");
     const sourceFile = requireContainedCandidatePath(input.cwd, input.sourceReport, "pending full review source report");
@@ -377,14 +376,20 @@ export function persistCandidateFullReview(input, log) {
     requireContainedCandidatePath(input.cwd, input.diff, "pending full review diff");
     requireContainedCandidatePath(input.cwd, input.plan, "pending full review plan");
     for (const pending of pendingCandidateFullReviews(input.cwd, input.status)) {
-        if (pending.input !== null &&
-            (pending.input.run !== input.run ||
-                pending.input.attempt !== input.attempt ||
-                pending.input.invocation !== input.invocation ||
-                pending.input.currentRevision !== input.currentRevision ||
-                pending.input.plan !== input.plan ||
-                pending.input.group !== input.group ||
-                pending.input.mode !== input.mode))
+        if (pending.input === null ||
+            pending.input.run !== input.run ||
+            pending.input.attempt !== input.attempt ||
+            pending.input.invocation !== input.invocation ||
+            pending.input.plan !== input.plan ||
+            pending.input.planRevision !== input.planRevision ||
+            pending.input.reviewedRevision !== input.reviewedRevision ||
+            pending.input.currentRevision !== input.currentRevision ||
+            pending.input.sourceReport !== input.sourceReport ||
+            pending.input.destinationReport !== input.destinationReport ||
+            pending.input.artifact !== input.artifact ||
+            pending.input.group !== input.group ||
+            pending.input.mode !== input.mode ||
+            pending.input.requiredScope !== input.requiredScope)
             throw new CommandError(EXIT.USAGE, "pending full review cannot reset its identity or attempt allowance");
     }
     const rows = candidateStatus(input);
@@ -398,13 +403,14 @@ export function persistCandidateFullReview(input, log) {
     const source = readTextFile(sourceFile);
     if (!source.ok)
         throw new CommandError(EXIT.USAGE, "pending full review source report is missing");
-    const context = readTextFile(artifact);
+    const { cwd: _cwd, ...persistedInput } = input;
     const obligation = {
-        ...input,
+        ...persistedInput,
         range: `${input.reviewedRevision}...${input.currentRevision}`,
         selectedSources: [input.status, input.sourceReport],
     };
     writeCandidateSection(sourceFile, source.text, "Full Review Handover", obligation);
+    const context = readTextFile(artifact);
     writeCandidateSection(artifact, context.ok ? context.text : "# Selected context\n", "Pending Full Review", obligation);
     log?.(`pending full review: run ${input.run} attempt ${input.attempt} ${input.invocation}: ${input.reason}`);
 }
@@ -743,14 +749,55 @@ export function candidateCompletionProblem(text) {
     const coverage = readCandidateCoverage(text);
     if (coverage === null)
         return "invalid candidate review coverage cannot complete production verification";
-    return coverage.scope !== "full" || coverage.observational || coverage.retained.length > 0
-        ? "observational candidate coverage cannot tick tasks or complete production verification"
-        : null;
+    if (coverage.scope !== "full" || coverage.observational || coverage.retained.length > 0)
+        return "observational candidate coverage cannot tick tasks or complete production verification";
+    if (coverage.partial === true ||
+        coverage.fresh.length === 0 ||
+        new Set(coverage.fresh.map((item) => item.task)).size !== coverage.fresh.length)
+        return "partial, empty or duplicate review coverage cannot tick tasks or complete production verification";
+    return null;
+}
+function candidateDecisionQuestionBlock(text, q) {
+    const lines = text.split(/\r?\n/);
+    const startRe = new RegExp(`^\\*\\*Q${q}\\b`);
+    let codeFence = null;
+    let start = -1;
+    for (let i = 0; i < lines.length; i++) {
+        const line = lines[i];
+        if (codeFence === null && startRe.test(line)) {
+            start = i;
+            break;
+        }
+        codeFence = nextFence(line, codeFence);
+    }
+    if (start === -1)
+        return null;
+    let end = lines.length;
+    codeFence = null;
+    for (let j = start + 1; j < lines.length; j++) {
+        const line = lines[j];
+        if (codeFence === null && (/^\*\*Q\d+\b/.test(line) || /^#{1,6}\s/.test(line))) {
+            end = j;
+            break;
+        }
+        codeFence = nextFence(line, codeFence);
+    }
+    return lines.slice(start, end).join("\n");
 }
 function candidateAdditionBacked(input, task, rows) {
+    const foldedAnswers = new Map();
     for (const row of rows) {
         if (row.type !== "decision-answer" ||
-            row.assumed !== false ||
+            typeof row.file !== "string" ||
+            typeof row.q !== "number" ||
+            !Number.isSafeInteger(row.q) ||
+            row.q < 1)
+            continue;
+        const resolved = resolveContainedCandidatePath(input.cwd, row.file);
+        foldedAnswers.set(`${resolved ?? row.file}\0${row.q}`, row);
+    }
+    for (const row of foldedAnswers.values()) {
+        if (row.assumed !== false ||
             row.by !== "owner" ||
             typeof row.file !== "string" ||
             typeof row.q !== "number" ||
@@ -763,10 +810,13 @@ function candidateAdditionBacked(input, task, rows) {
         if (decisionFile === null)
             continue;
         const decision = readTextFile(decisionFile);
-        if (!decision.ok || !new RegExp(`^Fix task: ${task.task}$`, "m").test(decision.text))
+        if (!decision.ok)
+            continue;
+        const block = candidateDecisionQuestionBlock(decision.text, row.q);
+        if (block === null || !new RegExp(`^Fix task: ${task.task}$`, "m").test(block))
             continue;
-        const question = decision.text.match(new RegExp(`\\*\\*Q${row.q}[^\\n]*`))?.[0];
-        const finding = question?.match(/\bC\d+-\d+\b/)?.[0];
+        const headerLine = block.split("\n")[0] ?? "";
+        const finding = headerLine.match(/\bC\d+-\d+\b/)?.[0] ?? block.match(/\bC\d+-\d+\b/)?.[0];
         if (finding === undefined || !task.text.includes(finding))
             continue;
         if (rows.some((entry) => entry.type === "step-done" &&
