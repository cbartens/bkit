diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 46faeed2d..51da0da0f 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -5659,4 +5659,66 @@ describe("From: plan Decision Pause routing and deferral", () => {
     expect(deferred.json.deferred).toEqual([]);
     expect(fs.existsSync(path.join(root, "docs/deferrals.jsonl"))).toBe(false);
   });
+
+  it("decisions apply --by=owner from main checkout on an external worktree decision file records a worktree-relative file path in status.jsonl", async () => {
+    const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-decisions-wt-")));
+    dirs.push(base);
+    const repo = path.join(base, "main-repo");
+    const wt = path.join(base, "external-wt");
+    fs.mkdirSync(repo, { recursive: true });
+    const gitExec = (args: string[], cwd = repo) => {
+      const r = spawnSync("git", args, { cwd, encoding: "utf-8" });
+      expect(r.status).toBe(0);
+    };
+    gitExec(["init", "-q", "-b", "main"]);
+    gitExec(["config", "user.email", "test@example.com"]);
+    gitExec(["config", "user.name", "Test"]);
+    fs.writeFileSync(path.join(repo, "README.md"), "# repo\n");
+    gitExec(["add", "README.md"]);
+    gitExec(["commit", "-q", "-m", "init"]);
+    gitExec(["worktree", "add", "-q", "-b", "feat/ext-wt", wt]);
+
+    const relDir = "docs/plans/202612/logs/909-ext-wt";
+    const wtLogs = path.join(wt, relDir);
+    fs.mkdirSync(wtLogs, { recursive: true });
+    const wtDecision = path.join(wtLogs, "build-decision-1-1.md");
+    fs.writeFileSync(
+      wtDecision,
+      [
+        "Question: PLAN_REVIEW",
+        "From: plan",
+        "",
+        "**Q1 — Plan review:** Review the implementation plan before building?",
+        "A) Accept — build from this plan",
+        "B) Stop — pause so you can edit the plan first",
+        "Recommended: A) Accept — step 5: build never blocks on a plan review",
+        "Default if unanswered: Accept (assumed) and continue",
+        "",
+      ].join("\n"),
+      "utf-8",
+    );
+    seedStatus(wtLogs);
+    expect((await run(["decisions", "counts", `--decision=${wtDecision}`], wt)).code).toBe(0);
+
+    // Run from the main checkout targeting the external worktree decision file.
+    const applied = await run(
+      ["decisions", "apply", "--by=owner", `--file=${wtDecision}`, "--answer=Q1=A"],
+      repo,
+    );
+    expect(applied.code).toBe(0);
+
+    const rows = fs
+      .readFileSync(path.join(wtLogs, "status.jsonl"), "utf-8")
+      .trim()
+      .split("\n")
+      .map((line) => JSON.parse(line) as { type: string; by?: string; file?: string });
+    const ownerRow = rows.at(-1);
+    expect(ownerRow).toMatchObject({
+      type: "decision-answer",
+      by: "owner",
+      file: `${relDir}/build-decision-1-1.md`,
+    });
+    expect(ownerRow?.file).not.toContain("..");
+    expect(ownerRow?.file).not.toContain("external-wt");
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index c4eed6317..ef39acf41 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -356,7 +356,10 @@ function appendRow(
   row: { type: string } & Record<string, unknown>,
 ): void {
   const abs = path.resolve(cwd, file);
-  const gitTop = git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
+  const gitTop =
+    git(path.dirname(abs), ["rev-parse", "--show-toplevel"]) ??
+    git(cwd, ["rev-parse", "--show-toplevel"]) ??
+    cwd;
   const top = checkoutOf(abs, gitTop);
   const rel = path.relative(top, abs).replace(/\\/g, "/");
   appendStatusRows(path.join(path.dirname(abs), "status.jsonl"), [
diff --git a/.bkit/core/engine/commands/workflow/plans.test.ts b/.bkit/core/engine/commands/workflow/plans.test.ts
index 84163c291..29e0cc0c2 100644
--- a/.bkit/core/engine/commands/workflow/plans.test.ts
+++ b/.bkit/core/engine/commands/workflow/plans.test.ts
@@ -639,4 +639,85 @@ describe("plan review summary and unreviewed listing", () => {
       "--answer=Q1=A",
     ]);
   });
+
+  it("extractPlanSummary ignores headings and check-this-first tags inside fenced code blocks, HTML comments, and inline code spans, and skips nested subheadings", () => {
+    const plan = [
+      "# Feature Plan",
+      "",
+      "```markdown",
+      "## Narrative",
+      "Fake fenced narrative.",
+      "- Fake fenced item [check this first]",
+      "```",
+      "",
+      "~~~",
+      "- Fake tilde fenced item [check this first]",
+      "~~~",
+      "",
+      "<!--",
+      "## Success Criteria",
+      "Fake commented criteria.",
+      "- Fake commented item [check this first]",
+      "-->",
+      "",
+      "## Narrative",
+      "### Implementation Details",
+      "Real narrative summary.",
+      "",
+      "## Success Criteria",
+      "Real success criterion.",
+      "",
+      "## Open Questions & Assumptions",
+      "- Authors tag items with `[check this first]` in markdown.",
+      "- First real assumption [check this first]",
+      "- Second real assumption [check this first]",
+    ].join("\n");
+
+    const summary = extractPlanSummary(plan);
+
+    expect(summary.comment).toContain("- **What it does:** Real narrative summary.");
+    expect(summary.comment).not.toContain("Fake fenced narrative.");
+    expect(summary.comment).not.toContain("### Implementation Details");
+    expect(summary.comment).toContain("- **Done means:** Real success criterion.");
+    expect(summary.comment).not.toContain("Fake commented criteria.");
+    expect(summary.checkFirst).toEqual(["First real assumption", "Second real assumption"]);
+  });
+
+  it("bkit plans summary normalizes an absolute --decision-file path to repo-relative in the summary comment", async () => {
+    const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-abs-")));
+    dirs.push(dir);
+    const planRel = "docs/plans/202612/909-abs-plan.md";
+    const planAbs = path.join(dir, planRel);
+    fs.mkdirSync(path.dirname(planAbs), { recursive: true });
+    fs.writeFileSync(planAbs, "## Narrative\n\nNormalize absolute decision file paths.\n");
+
+    const relDecision = "docs/plans/202612/logs/909-abs/build-decision-1-1.md";
+    const absDecision = path.join(dir, relDecision);
+    writePlanReviewLog(dir, "202612", "909-abs", reviewRows("202612", "909-abs"));
+    const statusRel = "docs/plans/202612/logs/909-abs/status.jsonl";
+
+    const out: string[] = [];
+    const err: string[] = [];
+    const code = await runCommand(
+      [
+        "plans",
+        "summary",
+        `--plan=${planRel}`,
+        `--status=${statusRel}`,
+        `--decision-file=${absDecision}`,
+        "--json",
+      ],
+      [plansCommand],
+      {
+        classicVerbs: new Set(),
+        cwd: dir,
+        io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+      },
+    );
+    expect(code).toBe(0);
+    const json = JSON.parse(out.join("")) as { comment: string; reviewed: boolean };
+    expect(json.reviewed).toBe(false);
+    expect(json.comment).toContain(`--file="${relDecision}"`);
+    expect(json.comment).not.toContain(dir);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/plans.ts b/.bkit/core/engine/commands/workflow/plans.ts
index e411622c3..6a86e1f7d 100644
--- a/.bkit/core/engine/commands/workflow/plans.ts
+++ b/.bkit/core/engine/commands/workflow/plans.ts
@@ -209,8 +209,126 @@ export interface PendingPlanReview {
 }
 
 const CHECK_FIRST_TAG = /\[check this first\]/i;
+const CHECK_FIRST_TAG_GLOBAL = /\[check this first\]/gi;
 const SUMMARY_MISSING = "not in this plan";
 
+interface MarkdownLine {
+  /** Line with fenced code blocks and HTML comments removed (inline code spans preserved). */
+  text: string;
+  /** Line with inline code spans also removed for marker matching. */
+  plain: string;
+  /** Line with `[check this first]` markers removed outside inline code spans. */
+  withoutCheckFirst: string;
+}
+
+/**
+ * Splits markdown into visible lines, skipping fenced code blocks and HTML comments,
+ * and separating inline code spans so marker scans ignore backticked text.
+ */
+function parseMarkdownLines(markdown: string): MarkdownLine[] {
+  const out: MarkdownLine[] = [];
+  let fenceChar: "`" | "~" | null = null;
+  let fenceLen = 0;
+  let inComment = false;
+
+  for (const raw of markdown.split(/\r?\n/)) {
+    if (fenceChar !== null) {
+      const close = /^[ \t]{0,3}(`{3,}|~{3,})[ \t]*$/.exec(raw);
+      if (close !== null && close[1]![0] === fenceChar && close[1]!.length >= fenceLen) {
+        fenceChar = null;
+        fenceLen = 0;
+      }
+      continue;
+    }
+
+    if (!inComment) {
+      const openBacktick = /^[ \t]{0,3}(`{3,})[^`]*$/.exec(raw);
+      if (openBacktick !== null) {
+        fenceChar = "`";
+        fenceLen = openBacktick[1]!.length;
+        continue;
+      }
+      const openTilde = /^[ \t]{0,3}(~{3,})/.exec(raw);
+      if (openTilde !== null) {
+        fenceChar = "~";
+        fenceLen = openTilde[1]!.length;
+        continue;
+      }
+    }
+
+    let text = "";
+    let plain = "";
+    let withoutCheckFirst = "";
+    let i = 0;
+    while (i < raw.length) {
+      if (inComment) {
+        const end = raw.indexOf("-->", i);
+        if (end === -1) {
+          i = raw.length;
+        } else {
+          inComment = false;
+          i = end + 3;
+        }
+        continue;
+      }
+
+      if (raw.startsWith("<!--", i)) {
+        inComment = true;
+        i += 4;
+        continue;
+      }
+
+      if (raw[i] === "`") {
+        let len = 1;
+        while (i + len < raw.length && raw[i + len] === "`") len += 1;
+        let close = -1;
+        let j = i + len;
+        while (j < raw.length) {
+          if (raw[j] === "`") {
+            let run = 1;
+            while (j + run < raw.length && raw[j + run] === "`") run += 1;
+            if (run === len) {
+              close = j;
+              break;
+            }
+            j += run;
+          } else {
+            j += 1;
+          }
+        }
+        if (close !== -1) {
+          const span = raw.slice(i, close + len);
+          text += span;
+          withoutCheckFirst += span;
+          i = close + len;
+          continue;
+        }
+        const ticks = raw.slice(i, i + len);
+        text += ticks;
+        plain += ticks;
+        withoutCheckFirst += ticks;
+        i += len;
+        continue;
+      }
+
+      let next = raw.length;
+      const nextComment = raw.indexOf("<!--", i);
+      if (nextComment !== -1 && nextComment < next) next = nextComment;
+      const nextTick = raw.indexOf("`", i);
+      if (nextTick !== -1 && nextTick < next) next = nextTick;
+      const chunk = raw.slice(i, next);
+      text += chunk;
+      plain += chunk;
+      withoutCheckFirst += chunk.replace(CHECK_FIRST_TAG_GLOBAL, "");
+      i = next;
+    }
+
+    out.push({ text, plain, withoutCheckFirst });
+  }
+
+  return out;
+}
+
 /** Strips leading emoji / non-alphanumeric prefix from a markdown heading title. */
 function normalizeHeadingTitle(raw: string): string {
   return raw
@@ -220,12 +338,15 @@ function normalizeHeadingTitle(raw: string): string {
 }
 
 /** Collects concise substantive lines under the first heading matching `matcher`. */
-function extractSectionSnippet(planText: string, matcher: RegExp, maxLines: number): string | null {
-  const lines = planText.split(/\r?\n/);
+function extractSectionSnippet(
+  lines: readonly MarkdownLine[],
+  matcher: RegExp,
+  maxLines: number,
+): string | null {
   let start = -1;
   let level = 0;
   for (let i = 0; i < lines.length; i++) {
-    const m = /^(#{2,3})\s+(.*?)\s*$/.exec(lines[i]!);
+    const m = /^(#{2,3})\s+(.*?)\s*$/.exec(lines[i]!.text);
     if (m === null) continue;
     if (matcher.test(normalizeHeadingTitle(m[2]!))) {
       start = i;
@@ -235,11 +356,12 @@ function extractSectionSnippet(planText: string, matcher: RegExp, maxLines: numb
   }
   if (start === -1) return null;
   const collected: string[] = [];
-  for (const raw of lines.slice(start + 1)) {
-    const h = /^(#{1,6})\s+/.exec(raw);
+  for (const line of lines.slice(start + 1)) {
+    const h = /^(#{1,6})\s+/.exec(line.text);
     if (h !== null && h[1]!.length <= level) break;
-    if (h !== null && /human confirmation/i.test(raw)) break;
-    const trimmed = raw.trim();
+    if (h !== null && /human confirmation/i.test(line.text)) break;
+    if (h !== null) continue;
+    const trimmed = line.text.trim();
     if (
       trimmed === "" ||
       trimmed === "---" ||
@@ -250,9 +372,9 @@ function extractSectionSnippet(planText: string, matcher: RegExp, maxLines: numb
     ) {
       continue;
     }
-    const clean = trimmed
+    const clean = line.withoutCheckFirst
+      .trim()
       .replace(/^[-*]\s+/, "")
-      .replace(CHECK_FIRST_TAG, "")
       .trim();
     if (clean === "") continue;
     collected.push(clean);
@@ -303,22 +425,22 @@ export function extractPlanSummary(
   planText: string,
   opts: { decisionFile?: string; reviewed?: boolean } = {},
 ): PlanSummary {
+  const parsed = parseMarkdownLines(planText);
   const checkFirst: string[] = [];
-  for (const line of planText.split(/\r?\n/)) {
-    if (!CHECK_FIRST_TAG.test(line)) continue;
-    const clean = line
+  for (const line of parsed) {
+    if (!CHECK_FIRST_TAG.test(line.plain)) continue;
+    const clean = line.withoutCheckFirst
       .trim()
       .replace(/^(?:[-*]|\d+\.)\s+/, "")
-      .replace(CHECK_FIRST_TAG, "")
       .trim();
     if (clean !== "") checkFirst.push(clean);
     if (checkFirst.length >= 2) break;
   }
 
-  const narrative = extractSectionSnippet(planText, /^narrative\b/, 2) ?? SUMMARY_MISSING;
-  const criteria = extractSectionSnippet(planText, /^success criteria\b/, 3) ?? SUMMARY_MISSING;
-  const breaking = extractSectionSnippet(planText, /^breaking changes\b/, 2) ?? SUMMARY_MISSING;
-  const assumptions = extractSectionSnippet(planText, /^open questions\b/, 2) ?? SUMMARY_MISSING;
+  const narrative = extractSectionSnippet(parsed, /^narrative\b/, 2) ?? SUMMARY_MISSING;
+  const criteria = extractSectionSnippet(parsed, /^success criteria\b/, 3) ?? SUMMARY_MISSING;
+  const breaking = extractSectionSnippet(parsed, /^breaking changes\b/, 2) ?? SUMMARY_MISSING;
+  const assumptions = extractSectionSnippet(parsed, /^open questions\b/, 2) ?? SUMMARY_MISSING;
 
   const lines = [
     "### Plan Summary",
@@ -602,8 +724,23 @@ export const plansCommand: CommandSpec = {
           ctx.flags.decisionFile !== undefined ? String(ctx.flags.decisionFile) : undefined;
         const logDir = path.dirname(statusAbs);
         const decisionSet = new Set<string>();
+        let decisionForSummary = decisionFlag;
         if (decisionFlag !== undefined) {
-          decisionSet.add(path.relative(ctx.cwd, path.resolve(ctx.cwd, decisionFlag)));
+          const decisionAbs = path.resolve(ctx.cwd, decisionFlag);
+          decisionSet.add(path.relative(ctx.cwd, decisionAbs));
+          if (path.isAbsolute(decisionFlag)) {
+            const gitTopRes = runGit(ctx.cwd, ["rev-parse", "--show-toplevel"]);
+            const repoRoot = safeRealpath(
+              gitTopRes.ok && gitTopRes.stdout.trim() !== "" ? gitTopRes.stdout.trim() : ctx.cwd,
+            );
+            const targetReal = fs.existsSync(decisionAbs)
+              ? safeRealpath(decisionAbs)
+              : path.join(safeRealpath(path.dirname(decisionAbs)), path.basename(decisionAbs));
+            const rel = path.relative(repoRoot, targetReal).replace(/\\/g, "/");
+            if (rel !== "" && !rel.startsWith("..") && !path.isAbsolute(rel)) {
+              decisionForSummary = rel;
+            }
+          }
         }
         if (fs.existsSync(logDir)) {
           for (const f of fs.readdirSync(logDir)) {
@@ -618,7 +755,7 @@ export const plansCommand: CommandSpec = {
         };
         const reviewed = hasOwnerPlanReview(read, statusRel, [...decisionSet]);
         const { comment, checkFirst } = extractPlanSummary(planText, {
-          decisionFile: decisionFlag,
+          decisionFile: decisionForSummary,
           reviewed,
         });
         ctx.emit({
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index 63034a4a7..d4a6d7230 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -3143,5 +3143,130 @@ describe("buildSummary", () => {
       expect(s.reasons).toEqual([]);
       expect(s.markdown).not.toContain("assumed item(s) the owner did not confirm");
     });
+
+    it("does not claim ship asks for confirmation in build summary once owner confirmed an assumed build.plan review", () => {
+      const headlessChoice = {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-15T00:02:00Z",
+        file: PLAN_DEC,
+        q: 1,
+        answer: "Accept (assumed)",
+        by: "headless",
+        assumed: true,
+        runtime: "GITHUB_ACTION",
+        point: "build.plan",
+        why: "headless",
+        question: "Plan review",
+        chose: "A) Accept",
+        reason: "build never blocks on a plan review",
+      };
+      const ownerConfirm = {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-15T00:05:00Z",
+        file: PLAN_DEC,
+        q: 1,
+        answer: "A",
+        by: "owner",
+        assumed: false,
+      };
+      const statusRows = [
+        {
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-12-15T00:00:00Z",
+          decisionLayout: "rows",
+        },
+        {
+          type: "decision-counts",
+          workflow: "build",
+          at: "2026-12-15T00:01:00Z",
+          file: PLAN_DEC,
+          provenance: 1,
+        },
+        headlessChoice,
+        ownerConfirm,
+      ];
+      const s = buildSummary(
+        input({
+          planReviewed: true,
+          rows: [decisionStepRow, headlessChoice, ownerConfirm],
+          decisionFiles: [PLAN_DEC],
+          read: reader({
+            [PLAN_DEC]: PLAN_DEC_TEXT,
+            [`${PLAN_LOG}/status.jsonl`]:
+              statusRows.map((r) => JSON.stringify(r)).join("\n") + "\n",
+          }),
+        }),
+      );
+      const section = decisionsSection(s.markdown);
+      expect(section).not.toContain("Needs your confirmation: ship asks.");
+      expect(section).toMatch(/confirmed/i);
+    });
+
+    it("buildSummary preserves Q2 assumed or accepted items on a PLAN_REVIEW decision file", () => {
+      const multiQDec = [
+        PLAN_DEC_TEXT.trimEnd(),
+        "",
+        "**Q2 — Remaining gap:** Accept the remaining gap before shipping?",
+        "A) Accept — ship with the gap",
+        "B) Fix now — address the gap first",
+        "Recommended: A) Accept — step 5: low risk",
+        "Default if unanswered: taken as A when nobody can be asked",
+        "",
+      ].join("\n");
+      const statusRows = [
+        {
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-12-15T00:00:00Z",
+          decisionLayout: "rows",
+        },
+        {
+          type: "decision-counts",
+          workflow: "build",
+          at: "2026-12-15T00:01:00Z",
+          file: PLAN_DEC,
+          provenance: 1,
+        },
+        {
+          type: "decision-answer",
+          workflow: "build",
+          at: "2026-12-15T00:02:00Z",
+          file: PLAN_DEC,
+          q: 1,
+          answer: "A",
+          by: "owner",
+          assumed: false,
+        },
+        {
+          type: "decision-answer",
+          workflow: "build",
+          at: "2026-12-15T00:02:00Z",
+          file: PLAN_DEC,
+          q: 2,
+          answer: "A",
+          by: "headless",
+          assumed: true,
+        },
+      ];
+      const s = buildSummary(
+        input({
+          planReviewed: true,
+          rows: [decisionStepRow],
+          decisionFiles: [PLAN_DEC],
+          read: reader({
+            [PLAN_DEC]: multiQDec,
+            [`${PLAN_LOG}/status.jsonl`]:
+              statusRows.map((r) => JSON.stringify(r)).join("\n") + "\n",
+          }),
+        }),
+      );
+      expect(s.verdict).toBe("CONCERNS");
+      expect(s.reasons.join("\n")).toContain("1 item(s) accepted without the owner");
+      const section = decisionsSection(s.markdown);
+      expect(section).toContain("Remaining gap");
+    });
   });
 });
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index 6a8e0617d..cc875d855 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -430,6 +430,17 @@ function decidedBy(row: Row): string {
   return `step ${row.step}${goal === undefined ? "" : `, goal: ${goal}`}`;
 }
 
+/** Confirmation status for an assumed `build.*` choice row when `build-summary.md` is built. */
+function stateAtBuild(row: Row, read: (rel: string) => string | null): string {
+  const file = str(row.file) ?? str(row.artifact) ?? "";
+  if (file === "" || read(file) === null) return "Needs your confirmation: ship asks.";
+  const item = decisionItems(read, file).find((i) => i.n === row.q);
+  if (item === undefined) return "Needs your confirmation: ship asks.";
+  if (item.rejected) return "Rejected by you.";
+  if (!item.assumed && item.by === "owner") return "Confirmed by you.";
+  return "Needs your confirmation: ship asks.";
+}
+
 /** One line of `## Decisions Taken Without You` for a choice row. */
 function choiceLine(
   row: Row,
@@ -455,7 +466,13 @@ function choiceLine(
   const reason = str(row.reason) === undefined ? "" : ` — ${str(row.reason)}`;
   const base = `${head} taken as ${String(row.chose)}${reason} ${who}.${note}`;
   if (row.assumed !== true || !point.startsWith("build.")) return `${base}${tail}`;
-  return `${base} ${workflow === "ship" ? stateAtShip(row, read) : "Needs your confirmation: ship asks."}${tail}`;
+  const state =
+    workflow === "ship"
+      ? stateAtShip(row, read)
+      : workflow === "build"
+        ? stateAtBuild(row, read)
+        : "Needs your confirmation: ship asks.";
+  return `${base} ${state}${tail}`;
 }
 
 export function buildSummary(input: SummaryInput): Summary {
@@ -650,20 +667,19 @@ export function buildSummary(input: SummaryInput): Summary {
   const decided = groups
     .filter((g) => g.step === "build-decision")
     .flatMap((g) => g.rows.flatMap(({ row }) => artifactsOf(row)));
-  const acceptItems = decided
-    .filter((rel) => !isPlanReviewHeader(decisionHeader(read(rel) ?? "")))
-    .flatMap((rel) =>
-      decisionItems(read, rel, "build")
-        .filter((i) => /^Accept\b/.test(i.decision ?? ""))
-        .map((i) => ({
-          assumed: i.assumed,
-          line: `${rel}: Decision: ${i.decision}`,
-          rel,
-          n: i.n,
-          title: i.title,
-          decision: i.decision ?? "",
-        })),
-    );
+  const acceptItems = decided.flatMap((rel) => {
+    const isPlanReview = isPlanReviewHeader(decisionHeader(read(rel) ?? ""));
+    return decisionItems(read, rel, "build")
+      .filter((i) => !(isPlanReview && i.n === 1) && /^Accept\b/.test(i.decision ?? ""))
+      .map((i) => ({
+        assumed: i.assumed,
+        line: `${rel}: Decision: ${i.decision}`,
+        rel,
+        n: i.n,
+        title: i.title,
+        decision: i.decision ?? "",
+      }));
+  });
   // `Accept (assumed)`: taken without the owner (`ask: false` or headless); ship asks to confirm.
   const assumedItems = acceptItems.filter((a) => a.assumed);
   const assumed = assumedItems.map((a) => a.line);
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 2a7ac43e9..17c6e7eed 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -238,7 +238,9 @@ function appendStatusRows(status, rows) {
 /** Appends one engine row to the sibling status log; exit 3 leaves a missing or malformed log alone. */
 function appendRow(file, cwd, row) {
     const abs = path.resolve(cwd, file);
-    const gitTop = git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
+    const gitTop = git(path.dirname(abs), ["rev-parse", "--show-toplevel"]) ??
+        git(cwd, ["rev-parse", "--show-toplevel"]) ??
+        cwd;
     const top = checkoutOf(abs, gitTop);
     const rel = path.relative(top, abs).replace(/\\/g, "/");
     appendStatusRows(path.join(path.dirname(abs), "status.jsonl"), [
diff --git a/dist/commands/workflow/plans.js b/dist/commands/workflow/plans.js
index a392b577b..728e24021 100644
--- a/dist/commands/workflow/plans.js
+++ b/dist/commands/workflow/plans.js
@@ -138,7 +138,113 @@ export function commentBody(plans, ws, opts) {
     return stampMarker(lines.join("\n"));
 }
 const CHECK_FIRST_TAG = /\[check this first\]/i;
+const CHECK_FIRST_TAG_GLOBAL = /\[check this first\]/gi;
 const SUMMARY_MISSING = "not in this plan";
+/**
+ * Splits markdown into visible lines, skipping fenced code blocks and HTML comments,
+ * and separating inline code spans so marker scans ignore backticked text.
+ */
+function parseMarkdownLines(markdown) {
+    const out = [];
+    let fenceChar = null;
+    let fenceLen = 0;
+    let inComment = false;
+    for (const raw of markdown.split(/\r?\n/)) {
+        if (fenceChar !== null) {
+            const close = /^[ \t]{0,3}(`{3,}|~{3,})[ \t]*$/.exec(raw);
+            if (close !== null && close[1][0] === fenceChar && close[1].length >= fenceLen) {
+                fenceChar = null;
+                fenceLen = 0;
+            }
+            continue;
+        }
+        if (!inComment) {
+            const openBacktick = /^[ \t]{0,3}(`{3,})[^`]*$/.exec(raw);
+            if (openBacktick !== null) {
+                fenceChar = "`";
+                fenceLen = openBacktick[1].length;
+                continue;
+            }
+            const openTilde = /^[ \t]{0,3}(~{3,})/.exec(raw);
+            if (openTilde !== null) {
+                fenceChar = "~";
+                fenceLen = openTilde[1].length;
+                continue;
+            }
+        }
+        let text = "";
+        let plain = "";
+        let withoutCheckFirst = "";
+        let i = 0;
+        while (i < raw.length) {
+            if (inComment) {
+                const end = raw.indexOf("-->", i);
+                if (end === -1) {
+                    i = raw.length;
+                }
+                else {
+                    inComment = false;
+                    i = end + 3;
+                }
+                continue;
+            }
+            if (raw.startsWith("<!--", i)) {
+                inComment = true;
+                i += 4;
+                continue;
+            }
+            if (raw[i] === "`") {
+                let len = 1;
+                while (i + len < raw.length && raw[i + len] === "`")
+                    len += 1;
+                let close = -1;
+                let j = i + len;
+                while (j < raw.length) {
+                    if (raw[j] === "`") {
+                        let run = 1;
+                        while (j + run < raw.length && raw[j + run] === "`")
+                            run += 1;
+                        if (run === len) {
+                            close = j;
+                            break;
+                        }
+                        j += run;
+                    }
+                    else {
+                        j += 1;
+                    }
+                }
+                if (close !== -1) {
+                    const span = raw.slice(i, close + len);
+                    text += span;
+                    withoutCheckFirst += span;
+                    i = close + len;
+                    continue;
+                }
+                const ticks = raw.slice(i, i + len);
+                text += ticks;
+                plain += ticks;
+                withoutCheckFirst += ticks;
+                i += len;
+                continue;
+            }
+            let next = raw.length;
+            const nextComment = raw.indexOf("<!--", i);
+            if (nextComment !== -1 && nextComment < next)
+                next = nextComment;
+            const nextTick = raw.indexOf("`", i);
+            if (nextTick !== -1 && nextTick < next)
+                next = nextTick;
+            const chunk = raw.slice(i, next);
+            text += chunk;
+            plain += chunk;
+            withoutCheckFirst += chunk.replace(CHECK_FIRST_TAG_GLOBAL, "");
+            i = next;
+        }
+        out.push({ text, plain, withoutCheckFirst });
+    }
+    return out;
+}
 /** Strips leading emoji / non-alphanumeric prefix from a markdown heading title. */
 function normalizeHeadingTitle(raw) {
     return raw
@@ -147,12 +253,11 @@ function normalizeHeadingTitle(raw) {
         .toLowerCase();
 }
 /** Collects concise substantive lines under the first heading matching `matcher`. */
-function extractSectionSnippet(planText, matcher, maxLines) {
-    const lines = planText.split(/\r?\n/);
+function extractSectionSnippet(lines, matcher, maxLines) {
     let start = -1;
     let level = 0;
     for (let i = 0; i < lines.length; i++) {
-        const m = /^(#{2,3})\s+(.*?)\s*$/.exec(lines[i]);
+        const m = /^(#{2,3})\s+(.*?)\s*$/.exec(lines[i].text);
         if (m === null)
             continue;
         if (matcher.test(normalizeHeadingTitle(m[2]))) {
@@ -164,13 +269,15 @@ function extractSectionSnippet(planText, matcher, maxLines) {
     if (start === -1)
         return null;
     const collected = [];
-    for (const raw of lines.slice(start + 1)) {
-        const h = /^(#{1,6})\s+/.exec(raw);
+    for (const line of lines.slice(start + 1)) {
+        const h = /^(#{1,6})\s+/.exec(line.text);
         if (h !== null && h[1].length <= level)
             break;
-        if (h !== null && /human confirmation/i.test(raw))
+        if (h !== null && /human confirmation/i.test(line.text))
             break;
-        const trimmed = raw.trim();
+        if (h !== null)
+            continue;
+        const trimmed = line.text.trim();
         if (trimmed === "" ||
             trimmed === "---" ||
             trimmed.startsWith("<!--") ||
@@ -179,9 +286,9 @@ function extractSectionSnippet(planText, matcher, maxLines) {
             trimmed.startsWith(">")) {
             continue;
         }
-        const clean = trimmed
+        const clean = line.withoutCheckFirst
+            .trim()
             .replace(/^[-*]\s+/, "")
-            .replace(CHECK_FIRST_TAG, "")
             .trim();
         if (clean === "")
             continue;
@@ -225,24 +332,24 @@ function markdownCodeSpan(code) {
  * and appending the one-line owner review command when unreviewed.
  */
 export function extractPlanSummary(planText, opts = {}) {
+    const parsed = parseMarkdownLines(planText);
     const checkFirst = [];
-    for (const line of planText.split(/\r?\n/)) {
-        if (!CHECK_FIRST_TAG.test(line))
+    for (const line of parsed) {
+        if (!CHECK_FIRST_TAG.test(line.plain))
             continue;
-        const clean = line
+        const clean = line.withoutCheckFirst
             .trim()
             .replace(/^(?:[-*]|\d+\.)\s+/, "")
-            .replace(CHECK_FIRST_TAG, "")
             .trim();
         if (clean !== "")
             checkFirst.push(clean);
         if (checkFirst.length >= 2)
             break;
     }
-    const narrative = extractSectionSnippet(planText, /^narrative\b/, 2) ?? SUMMARY_MISSING;
-    const criteria = extractSectionSnippet(planText, /^success criteria\b/, 3) ?? SUMMARY_MISSING;
-    const breaking = extractSectionSnippet(planText, /^breaking changes\b/, 2) ?? SUMMARY_MISSING;
-    const assumptions = extractSectionSnippet(planText, /^open questions\b/, 2) ?? SUMMARY_MISSING;
+    const narrative = extractSectionSnippet(parsed, /^narrative\b/, 2) ?? SUMMARY_MISSING;
+    const criteria = extractSectionSnippet(parsed, /^success criteria\b/, 3) ?? SUMMARY_MISSING;
+    const breaking = extractSectionSnippet(parsed, /^breaking changes\b/, 2) ?? SUMMARY_MISSING;
+    const assumptions = extractSectionSnippet(parsed, /^open questions\b/, 2) ?? SUMMARY_MISSING;
     const lines = [
         "### Plan Summary",
         `- **What it does:** ${narrative}`,
@@ -517,8 +624,21 @@ export const plansCommand = {
                 const decisionFlag = ctx.flags.decisionFile !== undefined ? String(ctx.flags.decisionFile) : undefined;
                 const logDir = path.dirname(statusAbs);
                 const decisionSet = new Set();
+                let decisionForSummary = decisionFlag;
                 if (decisionFlag !== undefined) {
-                    decisionSet.add(path.relative(ctx.cwd, path.resolve(ctx.cwd, decisionFlag)));
+                    const decisionAbs = path.resolve(ctx.cwd, decisionFlag);
+                    decisionSet.add(path.relative(ctx.cwd, decisionAbs));
+                    if (path.isAbsolute(decisionFlag)) {
+                        const gitTopRes = runGit(ctx.cwd, ["rev-parse", "--show-toplevel"]);
+                        const repoRoot = safeRealpath(gitTopRes.ok && gitTopRes.stdout.trim() !== "" ? gitTopRes.stdout.trim() : ctx.cwd);
+                        const targetReal = fs.existsSync(decisionAbs)
+                            ? safeRealpath(decisionAbs)
+                            : path.join(safeRealpath(path.dirname(decisionAbs)), path.basename(decisionAbs));
+                        const rel = path.relative(repoRoot, targetReal).replace(/\\/g, "/");
+                        if (rel !== "" && !rel.startsWith("..") && !path.isAbsolute(rel)) {
+                            decisionForSummary = rel;
+                        }
+                    }
                 }
                 if (fs.existsSync(logDir)) {
                     for (const f of fs.readdirSync(logDir)) {
@@ -533,7 +653,7 @@ export const plansCommand = {
                 };
                 const reviewed = hasOwnerPlanReview(read, statusRel, [...decisionSet]);
                 const { comment, checkFirst } = extractPlanSummary(planText, {
-                    decisionFile: decisionFlag,
+                    decisionFile: decisionForSummary,
                     reviewed,
                 });
                 ctx.emit({
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index 38af7d91e..66ac734e0 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -319,6 +319,20 @@ function decidedBy(row) {
     const goal = str(row.goal);
     return `step ${row.step}${goal === undefined ? "" : `, goal: ${goal}`}`;
 }
+/** Confirmation status for an assumed `build.*` choice row when `build-summary.md` is built. */
+function stateAtBuild(row, read) {
+    const file = str(row.file) ?? str(row.artifact) ?? "";
+    if (file === "" || read(file) === null)
+        return "Needs your confirmation: ship asks.";
+    const item = decisionItems(read, file).find((i) => i.n === row.q);
+    if (item === undefined)
+        return "Needs your confirmation: ship asks.";
+    if (item.rejected)
+        return "Rejected by you.";
+    if (!item.assumed && item.by === "owner")
+        return "Confirmed by you.";
+    return "Needs your confirmation: ship asks.";
+}
 /** One line of `## Decisions Taken Without You` for a choice row. */
 function choiceLine(row, workflow, read) {
     const point = String(row.point);
@@ -336,7 +350,12 @@ function choiceLine(row, workflow, read) {
     const base = `${head} taken as ${String(row.chose)}${reason} ${who}.${note}`;
     if (row.assumed !== true || !point.startsWith("build."))
         return `${base}${tail}`;
-    return `${base} ${workflow === "ship" ? stateAtShip(row, read) : "Needs your confirmation: ship asks."}${tail}`;
+    const state = workflow === "ship"
+        ? stateAtShip(row, read)
+        : workflow === "build"
+            ? stateAtBuild(row, read)
+            : "Needs your confirmation: ship asks.";
+    return `${base} ${state}${tail}`;
 }
 export function buildSummary(input) {
     const { workflow } = input;
@@ -511,18 +530,19 @@ export function buildSummary(input) {
     const decided = groups
         .filter((g) => g.step === "build-decision")
         .flatMap((g) => g.rows.flatMap(({ row }) => artifactsOf(row)));
-    const acceptItems = decided
-        .filter((rel) => !isPlanReviewHeader(decisionHeader(read(rel) ?? "")))
-        .flatMap((rel) => decisionItems(read, rel, "build")
-        .filter((i) => /^Accept\b/.test(i.decision ?? ""))
-        .map((i) => ({
-        assumed: i.assumed,
-        line: `${rel}: Decision: ${i.decision}`,
-        rel,
-        n: i.n,
-        title: i.title,
-        decision: i.decision ?? "",
-    })));
+    const acceptItems = decided.flatMap((rel) => {
+        const isPlanReview = isPlanReviewHeader(decisionHeader(read(rel) ?? ""));
+        return decisionItems(read, rel, "build")
+            .filter((i) => !(isPlanReview && i.n === 1) && /^Accept\b/.test(i.decision ?? ""))
+            .map((i) => ({
+            assumed: i.assumed,
+            line: `${rel}: Decision: ${i.decision}`,
+            rel,
+            n: i.n,
+            title: i.title,
+            decision: i.decision ?? "",
+        }));
+    });
     // `Accept (assumed)`: taken without the owner (`ask: false` or headless); ship asks to confirm.
     const assumedItems = acceptItems.filter((a) => a.assumed);
     const assumed = assumedItems.map((a) => a.line);
