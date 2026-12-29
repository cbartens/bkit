diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 7057ffe4a..46faeed2d 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -5607,4 +5607,56 @@ describe("From: plan Decision Pause routing and deferral", () => {
     expect(after.code).toBe(0);
     expect(after.json.count).toBe(0);
   });
+
+  it("refuses to route a From: plan pause answered Stop", async () => {
+    const { root, out } = planReviewPause();
+    expect((await run(["decisions", "counts", `--decision=${out}`], root)).code).toBe(0);
+    expect(
+      (await run(["decisions", "apply", "--by=owner", `--file=${out}`, "--answer=Q1=B"], root))
+        .code,
+    ).toBe(0);
+
+    const routed = await run(["decisions", "route", `--file=${out}`], root);
+    expect(routed.code).toBe(6);
+    expect(routed.json.route).toBeNull();
+    expect(routed.json.problem).toMatch(/stop/i);
+  });
+
+  it("decisions pending clears earlier assumed PLAN_REVIEW pauses once owner confirms the latest PLAN_REVIEW pause", async () => {
+    const { root, logs, out: firstOut } = planReviewPause();
+    expect((await run(["decisions", "counts", `--decision=${firstOut}`], root)).code).toBe(0);
+    expect(
+      (
+        await run(
+          ["decisions", "apply", "--by=headless", "--point=build.plan", `--file=${firstOut}`],
+          root,
+        )
+      ).code,
+    ).toBe(0);
+
+    const secondOut = path.join(logs, "build-decision-2-1.md");
+    fs.writeFileSync(secondOut, fs.readFileSync(firstOut, "utf-8"), "utf-8");
+    expect((await run(["decisions", "counts", `--decision=${secondOut}`], root)).code).toBe(0);
+    expect(
+      (
+        await run(
+          ["decisions", "apply", "--by=owner", `--file=${secondOut}`, "--answer=Q1=A"],
+          root,
+        )
+      ).code,
+    ).toBe(0);
+
+    const pending = await run(["decisions", "pending", "--fid=7-x", "--month=202610"], root);
+    expect(pending.code).toBe(0);
+    expect(pending.json.count).toBe(0);
+    expect(pending.json.items).toEqual([]);
+
+    const deferred = await run(
+      ["decisions", "pending", "--fid=7-x", "--month=202610", "--defer"],
+      root,
+    );
+    expect(deferred.code).toBe(0);
+    expect(deferred.json.deferred).toEqual([]);
+    expect(fs.existsSync(path.join(root, "docs/deferrals.jsonl"))).toBe(false);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index b4010ac84..c4eed6317 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -54,6 +54,7 @@ import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { type FixLoop, LOOPS, loopGateStep } from "./loops.js";
 import {
   checkProblem,
+  checkoutOf,
   decisionFileHeader,
   decisionItems,
   decisionRows,
@@ -77,6 +78,7 @@ import {
   runPlanPath,
   skipProblem,
   splitReason,
+  suppressedPlanReviewFiles,
   tickCarriedVerifyTasks,
   tickDecisionTasks,
   undecidedBesidesLoop,
@@ -353,9 +355,12 @@ function appendRow(
   cwd: string,
   row: { type: string } & Record<string, unknown>,
 ): void {
-  const top = git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
-  appendStatusRows(path.join(path.dirname(file), "status.jsonl"), [
-    { workflow: "build", at: statusTimestamp(), file: path.relative(top, file), ...row },
+  const abs = path.resolve(cwd, file);
+  const gitTop = git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
+  const top = checkoutOf(abs, gitTop);
+  const rel = path.relative(top, abs).replace(/\\/g, "/");
+  appendStatusRows(path.join(path.dirname(abs), "status.jsonl"), [
+    { workflow: "build", at: statusTimestamp(), file: rel, ...row },
   ]);
 }
 
@@ -1648,13 +1653,20 @@ export const decisionsCommand: CommandSpec = {
         const top = root(ctx.cwd, ctx.flags.root);
         const { month, fid } = monthAndFid(ctx);
         const logDir = path.join(top, "docs", "plans", month, "logs", fid);
+        const files = decisionFiles(logDir);
+        const suppressedPlan = suppressedPlanReviewFiles(
+          readIf,
+          path.join(logDir, "status.jsonl"),
+          files,
+        );
         const items: Record<string, unknown>[] = [];
         const rows: Record<string, unknown>[] = [];
-        for (const abs of decisionFiles(logDir)) {
+        for (const abs of files) {
           const rel = path.relative(top, abs);
           const merged = decisionItems(readIf, abs);
           for (const it of merged) {
             if (!it.assumed || it.deferred) continue;
+            if (it.n === 1 && suppressedPlan.has(abs)) continue;
             items.push({
               file: rel,
               q: it.n,
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index bae8b5d74..be5474a49 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -1102,4 +1102,62 @@ describe("hasOwnerPlanReview", () => {
     ]);
     expect(hasOwnerPlanReview(shipDir.read, "logs/status.jsonl", [shipDir.rel])).toBe(true);
   });
+
+  it("hasOwnerPlanReview returns false when owner picks a non-Accept option on Q1", () => {
+    const rejectPlanFile = [
+      "Question: PLAN_REVIEW",
+      "From: plan",
+      "",
+      "**Q1 — Plan review:** Review the plan summary before proceeding?",
+      "A) Accept — I have reviewed the plan",
+      "B) Reject — revise the plan before building",
+      "Recommended: A) Accept — step 2: owner decisions allow build to proceed",
+      "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+      "",
+    ].join("\n");
+    const { read, rel } = rowDir(rejectPlanFile, [
+      startRow(true),
+      planCountsRow(),
+      answerRow(1, "B", { workflow: "build", by: "owner", assumed: false }),
+    ]);
+    expect(hasOwnerPlanReview(read, "logs/status.jsonl", [rel])).toBe(false);
+  });
+
+  it("hasOwnerPlanReview returns false for mismatched headers such as From verify with Question PLAN_REVIEW", () => {
+    const verifyMismatch = [
+      "Question: PLAN_REVIEW",
+      "From: verify",
+      "",
+      "**Q1 — Plan review:** Continue?",
+      "A) Accept — proceed",
+      "B) Stop — halt",
+      "Recommended: A) Accept — step 2: owner decisions allow build to proceed",
+      "Default if unanswered: the run waits for you",
+      "",
+    ].join("\n");
+    const first = rowDir(verifyMismatch, [
+      startRow(true),
+      planCountsRow(),
+      answerRow(1, "A", { workflow: "build", by: "owner", assumed: false }),
+    ]);
+    expect(hasOwnerPlanReview(first.read, "logs/status.jsonl", [first.rel])).toBe(false);
+
+    const questionMismatch = [
+      "Question: CHALLENGE",
+      "From: plan",
+      "",
+      "**Q1 — Plan review:** Continue?",
+      "A) Accept — proceed",
+      "B) Stop — halt",
+      "Recommended: A) Accept — step 2: owner decisions allow build to proceed",
+      "Default if unanswered: the run waits for you",
+      "",
+    ].join("\n");
+    const second = rowDir(questionMismatch, [
+      startRow(true),
+      planCountsRow(),
+      answerRow(1, "A", { workflow: "build", by: "owner", assumed: false }),
+    ]);
+    expect(hasOwnerPlanReview(second.read, "logs/status.jsonl", [second.rel])).toBe(false);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 3cfd4fc48..5375a95a7 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -722,7 +722,9 @@ export function routeProblem(read: ReadText, rel: string): string | null {
   if (bare !== undefined) return `Q${bare.n} has no lettered options`;
   if (items.length === 0) return "the file holds no question";
   const status = foldedStatus(read, rel);
-  return status === "OPEN" ? "the pause still has unanswered questions" : null;
+  if (status === "OPEN") return "the pause still has unanswered questions";
+  const stopped = items.find((i) => /^Stop\b/i.test((i.decision ?? "").trim()));
+  return stopped === undefined ? null : `Q${stopped.n} was answered Stop`;
 }
 
 /** Paths a code change is judged on: everything but plan logs and ledgers. */
@@ -1157,7 +1159,7 @@ export const BARE_COUNT_QUESTIONS = ["CHALLENGE", "CHANGED_TESTS", "UNPROVEN", "
 
 /** Whether a decision file header belongs to a `PLAN_REVIEW` pause. */
 export const isPlanReviewHeader = (header: Record<string, string>): boolean =>
-  header.From === "plan" || header.Question === "PLAN_REVIEW";
+  header.From === "plan" && header.Question === "PLAN_REVIEW";
 
 /** Drops malformed JSONL lines from `status.jsonl` text so read-only checks never throw. */
 function sanitizeStatusText(text: string): string {
@@ -1200,10 +1202,11 @@ export function hasOwnerPlanReview(
     if (
       q1 !== undefined &&
       q1.decision !== null &&
-      !/^Stop\b/i.test(q1.decision) &&
+      /^Accept(?:$|[ \t]+—)/.test(q1.decision) &&
       q1.by === "owner" &&
       !q1.assumed &&
-      !q1.rejected
+      !q1.rejected &&
+      !q1.deferred
     ) {
       return true;
     }
@@ -1211,6 +1214,30 @@ export function hasOwnerPlanReview(
   return false;
 }
 
+/**
+ * `PLAN_REVIEW` decision files whose `Q1` should be suppressed from pending / unconfirmed lists:
+ * all of them once `hasOwnerPlanReview` holds, else every assumed `PLAN_REVIEW` file before the
+ * latest assumed one so at most the latest unreviewed `PLAN_REVIEW` pause is emitted.
+ */
+export function suppressedPlanReviewFiles(
+  read: ReadText,
+  statusRel: string,
+  files: readonly string[],
+): Set<string> {
+  const planFiles = files
+    .filter((f) => {
+      const text = read(f);
+      return text !== null && isPlanReviewHeader(decisionHeader(text));
+    })
+    .sort((a, b) => path.basename(a).localeCompare(path.basename(b), undefined, { numeric: true }));
+  if (planFiles.length === 0) return new Set();
+  if (hasOwnerPlanReview(read, statusRel, planFiles)) return new Set(planFiles);
+  const assumedPlanFiles = planFiles.filter((f) =>
+    decisionItems(read, f).some((i) => i.n === 1 && i.assumed),
+  );
+  return new Set(assumedPlanFiles.slice(0, -1));
+}
+
 /**
  * Whether the pause file `rel` reads as never written: no `decision-counts` row names it, it
  * holds no question a resume reads (`pauseProblem` refuses it, or an old file has none), and its
diff --git a/.bkit/core/engine/commands/workflow/plans.test.ts b/.bkit/core/engine/commands/workflow/plans.test.ts
index 48073eb12..84163c291 100644
--- a/.bkit/core/engine/commands/workflow/plans.test.ts
+++ b/.bkit/core/engine/commands/workflow/plans.test.ts
@@ -542,4 +542,101 @@ describe("plan review summary and unreviewed listing", () => {
     const pending = pendingPlanReviews(dir);
     expect(pending.some((p) => p.fid === "302-valid")).toBe(true);
   });
+
+  it("pendingPlanReviews skips non-slug fid directories and safely quotes shell metacharacters in worktree command paths", () => {
+    const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-sec-")));
+    dirs.push(base);
+    const repo = path.join(base, "repo");
+    const wt = path.join(base, 'wt-$(echo PWN)-"q"');
+    fs.mkdirSync(repo, { recursive: true });
+    const git = (args: string[], cwd = repo) => {
+      const r = spawnSync("git", args, { cwd, encoding: "utf-8" });
+      expect(r.status).toBe(0);
+    };
+    git(["init", "-q", "-b", "main"]);
+    git(["config", "user.email", "test@example.com"]);
+    git(["config", "user.name", "Test"]);
+    fs.writeFileSync(path.join(repo, "README.md"), "# repo\n");
+    git(["add", "README.md"]);
+    git(["commit", "-q", "-m", "init"]);
+    git(["worktree", "add", "-q", "-b", "feat/sec-wt", wt]);
+
+    writePlanReviewLog(
+      repo,
+      "202612",
+      "909-$(echo PWN)",
+      reviewRows("202612", "909-$(echo PWN)", [
+        {
+          type: "decision-answer",
+          workflow: "build",
+          at: "2026-12-15T00:02:00Z",
+          q: 1,
+          answer: "A",
+          by: "headless",
+          assumed: true,
+        },
+      ]),
+    );
+
+    writePlanReviewLog(
+      wt,
+      "202612",
+      "909-valid-wt",
+      reviewRows("202612", "909-valid-wt", [
+        {
+          type: "decision-answer",
+          workflow: "build",
+          at: "2026-12-15T00:02:00Z",
+          q: 1,
+          answer: "A",
+          by: "headless",
+          assumed: true,
+        },
+      ]),
+    );
+
+    const pending = pendingPlanReviews(repo);
+    expect(pending.map((p) => p.fid)).toEqual(["909-valid-wt"]);
+
+    const parsed = spawnSync("sh", ["-c", `set -- ${pending[0]!.command}; printf '%s\\n' "$@"`], {
+      encoding: "utf-8",
+    });
+    expect(parsed.status).toBe(0);
+    const argv = parsed.stdout.trimEnd().split("\n");
+    expect(argv.slice(0, 4)).toEqual(["bkit", "decisions", "apply", "--by=owner"]);
+    expect(argv[5]).toBe("--answer=Q1=A");
+    expect(argv[4]).toContain('wt-$(echo PWN)-"q"');
+    expect(argv[4]).not.toContain("wt-PWN-");
+  });
+
+  it("extractPlanSummary safely quotes shell metacharacters and markdown backticks in decisionFile", () => {
+    const decisionFile = 'docs/plans/202612/logs/909-x/a-$(echo PWN)-`echo BT`-"q".md';
+    const summary = extractPlanSummary("## Narrative\n\nShort summary.\n", {
+      decisionFile,
+      reviewed: false,
+    });
+
+    const recordLine = summary.comment
+      .split("\n")
+      .find((line) => line.startsWith("**Record your review:**"));
+    expect(recordLine).toBeDefined();
+
+    const fenceMatch = /^\*\*Record your review:\*\* (`{2,})(.+)\1$/.exec(recordLine!);
+    expect(fenceMatch).not.toBeNull();
+    const cmd = fenceMatch![2]!.trim();
+
+    const parsed = spawnSync("sh", ["-c", `set -- ${cmd}; printf '%s\\n' "$@"`], {
+      encoding: "utf-8",
+    });
+    expect(parsed.status).toBe(0);
+    const argv = parsed.stdout.trimEnd().split("\n");
+    expect(argv).toEqual([
+      "bkit",
+      "decisions",
+      "apply",
+      "--by=owner",
+      `--file=${decisionFile}`,
+      "--answer=Q1=A",
+    ]);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/plans.ts b/.bkit/core/engine/commands/workflow/plans.ts
index 9c3942f99..e411622c3 100644
--- a/.bkit/core/engine/commands/workflow/plans.ts
+++ b/.bkit/core/engine/commands/workflow/plans.ts
@@ -19,6 +19,7 @@ import {
   type FlagSpec,
   type RunContext,
 } from "../lib.js";
+import { FID_PATTERNS } from "./fids.js";
 import {
   decisionHeader,
   hasOwnerPlanReview,
@@ -260,6 +261,39 @@ function extractSectionSnippet(planText: string, matcher: RegExp, maxLines: numb
   return collected.length > 0 ? collected.join(" ") : null;
 }
 
+const SAFE_SHELL_PATH = /^[A-Za-z0-9._/@:+-]+$/;
+
+function hasControlChar(value: string): boolean {
+  for (let i = 0; i < value.length; i += 1) {
+    const code = value.charCodeAt(i);
+    if (code <= 0x1f || code === 0x7f) return true;
+  }
+  return false;
+}
+
+function formatReviewCommand(target: string): string {
+  if (hasControlChar(target)) {
+    throw new CommandError(
+      EXIT.USAGE,
+      "decision file path must not contain control characters or newlines",
+    );
+  }
+  const quoted = SAFE_SHELL_PATH.test(target)
+    ? `"${target}"`
+    : `'${target.replace(/'/g, "'\\''")}'`;
+  return `bkit decisions apply --by=owner --file=${quoted} --answer=Q1=A`;
+}
+
+function markdownCodeSpan(code: string): string {
+  let maxRun = 0;
+  for (const m of code.matchAll(/`+/g)) {
+    if (m[0].length > maxRun) maxRun = m[0].length;
+  }
+  const fence = "`".repeat(maxRun + 1);
+  const pad = code.startsWith("`") || code.endsWith("`") ? " " : "";
+  return `${fence}${pad}${code}${pad}${fence}`;
+}
+
 /**
  * Extracts a concise (~15-line) plan summary comment from `planText`, scanning the full text
  * for up to two `[check this first]` points, filling missing sections with `"not in this plan"`,
@@ -299,7 +333,7 @@ export function extractPlanSummary(
   ];
   if (!opts.reviewed && opts.decisionFile) {
     lines.push(
-      `**Record your review:** \`bkit decisions apply --by=owner --file="${opts.decisionFile}" --answer=Q1=A\``,
+      `**Record your review:** ${markdownCodeSpan(formatReviewCommand(opts.decisionFile))}`,
     );
   }
   return { comment: lines.join("\n"), checkFirst };
@@ -375,7 +409,10 @@ export function pendingPlanReviews(root: string): PendingPlanReview[] {
       if (!fs.existsSync(logsDir)) continue;
       let fids: string[];
       try {
-        fids = fs.readdirSync(logsDir).sort();
+        fids = fs
+          .readdirSync(logsDir)
+          .filter((d) => FID_PATTERNS.none.test(d))
+          .sort();
       } catch {
         continue;
       }
@@ -437,13 +474,14 @@ export function pendingPlanReviews(root: string): PendingPlanReview[] {
         const latestRel = decisionRels.at(-1)!;
         const isWorktree = tree !== primary;
         const commandTarget = isWorktree ? path.join(tree, latestRel) : latestRel;
+        if (hasControlChar(commandTarget)) continue;
         pendingByKey.set(key, {
           month,
           fid,
           statusFile: statusRel,
           decisionFile: latestRel,
           worktree: isWorktree ? tree : null,
-          command: `bkit decisions apply --by=owner --file="${commandTarget}" --answer=Q1=A`,
+          command: formatReviewCommand(commandTarget),
         });
       }
     }
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index 0e405616f..63034a4a7 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -3083,5 +3083,65 @@ describe("buildSummary", () => {
       expect(section.trim()).not.toBe("None");
       expect(section).toMatch(/haven't reviewed|unreviewed|plan review/i);
     });
+
+    it("ship summary does not flag an earlier assumed PLAN_REVIEW pause when a later PLAN_REVIEW pause is owner-confirmed", () => {
+      const secondDec = `${PLAN_LOG}/build-decision-2-1.md`;
+      const rows = [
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
+          by: "headless",
+          assumed: true,
+        },
+        {
+          type: "decision-counts",
+          workflow: "build",
+          at: "2026-12-15T00:03:00Z",
+          file: secondDec,
+          provenance: 1,
+        },
+        {
+          type: "decision-answer",
+          workflow: "build",
+          at: "2026-12-15T00:04:00Z",
+          file: secondDec,
+          q: 1,
+          answer: "A",
+          by: "owner",
+          assumed: false,
+        },
+      ];
+      const s = buildSummary(
+        input({
+          workflow: "ship",
+          decisionFiles: [PLAN_DEC, secondDec],
+          read: reader({
+            [PLAN_DEC]: PLAN_DEC_TEXT,
+            [secondDec]: PLAN_DEC_TEXT,
+            [`${PLAN_LOG}/status.jsonl`]: rows.map((r) => JSON.stringify(r)).join("\n") + "\n",
+          }),
+        }),
+      );
+      expect(s.verdict).toBe("PASS");
+      expect(s.reasons).toEqual([]);
+      expect(s.markdown).not.toContain("assumed item(s) the owner did not confirm");
+    });
   });
 });
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index a90e240e3..6a8e0617d 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -12,6 +12,7 @@ import {
   gateRerunAtCounts,
   isPlanReviewHeader,
   settledPause,
+  suppressedPlanReviewFiles,
   unwrittenPause,
   type RerunFrom,
 } from "./open-decision.js";
@@ -674,11 +675,15 @@ export function buildSummary(input: SummaryInput): Summary {
       `${assumed.length} item(s) accepted without the owner (assumed; ship asks to confirm)`,
     );
   // Ship: assumed Accepts the owner rejected or never confirmed; ship merged anyway.
+  const suppressedPlan =
+    workflow === "ship"
+      ? suppressedPlanReviewFiles(read, "", input.decisionFiles)
+      : new Set<string>();
   const unconfirmedItems =
     workflow === "ship"
       ? input.decisionFiles.flatMap((rel) =>
           decisionItems(read, rel)
-            .filter((i) => i.assumed)
+            .filter((i) => i.assumed && !(i.n === 1 && suppressedPlan.has(rel)))
             .map((i) => ({ rel, item: i })),
         )
       : [];
diff --git a/.bkit/core/engine/commands/workflow/workflows.integration.test.ts b/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
index 6875c5d9d..f1a9336d5 100644
--- a/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
@@ -571,4 +571,61 @@ describe("plan review reminders real-CLI integration", () => {
     expect(tipsAfter.code, tipsAfter.stderr).toBe(0);
     expect(tipsAfter.stdout).not.toContain("Plans waiting for your review:");
   });
+
+  it("running the worktree command from bkit plans unreviewed in the main checkout records a checkout-relative file path in status.jsonl", () => {
+    const { cwd, home, git } = gitRepo("bkit-plans-wt-rel-");
+    const wtRel = ".worktrees/909-wt";
+    const wtAbs = path.join(cwd, wtRel);
+    git("worktree", "add", "-q", "-b", "feat/909-wt-rel", wtRel);
+
+    const fid = "909-wt";
+    const month = "202612";
+    const logDir = `docs/plans/${month}/logs/${fid}`;
+    const statusFile = `${logDir}/status.jsonl`;
+    const decisionFile = `${logDir}/build-decision-1-1.md`;
+
+    write(
+      wtAbs,
+      statusFile,
+      jsonl([{ type: "workflow-started", workflow: "build", at: at(), limits: {} }]),
+    );
+    write(wtAbs, decisionFile, planReviewPauseMarkdown());
+
+    const counted = runCliJson(wtAbs, home, ["decisions", "counts", `--decision=${decisionFile}`]);
+    expect(counted.code, counted.stderr).toBe(0);
+
+    const applied = runCliJson(wtAbs, home, [
+      "decisions",
+      "apply",
+      "--by=headless",
+      "--point=build.plan",
+      `--file=${decisionFile}`,
+    ]);
+    expect(applied.code, applied.stderr).toBe(0);
+
+    const unreviewed = runCliJson(cwd, home, ["plans", "unreviewed"]);
+    expect(unreviewed.code, unreviewed.stderr).toBe(0);
+    const listed = unreviewed.json?.plans as Array<{ fid: string; command: string }>;
+    expect(listed).toHaveLength(1);
+
+    const parsed = spawnSync("sh", ["-c", `set -- ${listed[0]!.command}; printf '%s\\n' "$@"`], {
+      encoding: "utf-8",
+    });
+    expect(parsed.status).toBe(0);
+    const argv = parsed.stdout.trimEnd().split("\n");
+    expect(argv[0]).toBe("bkit");
+
+    const confirmed = runCliJson(cwd, home, argv.slice(1));
+    expect(confirmed.code, confirmed.stderr).toBe(0);
+
+    const rows = read(wtAbs, statusFile)
+      .trim()
+      .split("\n")
+      .map((line) => JSON.parse(line) as { type?: string; by?: string; file?: string });
+    expect(rows.at(-1)).toMatchObject({
+      type: "decision-answer",
+      by: "owner",
+      file: decisionFile,
+    });
+  });
 });
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index b4fc80615..2a7ac43e9 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -36,7 +36,7 @@ import { CommandError, EXIT, git } from "../lib.js";
 import { askPoint, askSetting, frozenAskSetting, grantLoopAllowance, loopProgress, } from "./counters.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { LOOPS, loopGateStep } from "./loops.js";
-import { checkProblem, decisionFileHeader, decisionItems, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, readRunPlan, routeProblem, runPlanPath, skipProblem, splitReason, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, } from "./open-decision.js";
+import { checkProblem, checkoutOf, decisionFileHeader, decisionItems, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, readRunPlan, routeProblem, runPlanPath, skipProblem, splitReason, suppressedPlanReviewFiles, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, } from "./open-decision.js";
 import { classifyAt, headlessRun } from "./runtime.js";
 import { positiveInt, readRuns, str } from "./status.js";
 import { nextChallengeState, resolveDecisionTarget, resumePoint, WORKFLOW_STEPS, recoveryTarget, } from "./step-table.js";
@@ -237,9 +237,12 @@ function appendStatusRows(status, rows) {
 }
 /** Appends one engine row to the sibling status log; exit 3 leaves a missing or malformed log alone. */
 function appendRow(file, cwd, row) {
-    const top = git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
-    appendStatusRows(path.join(path.dirname(file), "status.jsonl"), [
-        { workflow: "build", at: statusTimestamp(), file: path.relative(top, file), ...row },
+    const abs = path.resolve(cwd, file);
+    const gitTop = git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
+    const top = checkoutOf(abs, gitTop);
+    const rel = path.relative(top, abs).replace(/\\/g, "/");
+    appendStatusRows(path.join(path.dirname(abs), "status.jsonl"), [
+        { workflow: "build", at: statusTimestamp(), file: rel, ...row },
     ]);
 }
 /**
@@ -1342,14 +1345,18 @@ export const decisionsCommand = {
                 const top = root(ctx.cwd, ctx.flags.root);
                 const { month, fid } = monthAndFid(ctx);
                 const logDir = path.join(top, "docs", "plans", month, "logs", fid);
+                const files = decisionFiles(logDir);
+                const suppressedPlan = suppressedPlanReviewFiles(readIf, path.join(logDir, "status.jsonl"), files);
                 const items = [];
                 const rows = [];
-                for (const abs of decisionFiles(logDir)) {
+                for (const abs of files) {
                     const rel = path.relative(top, abs);
                     const merged = decisionItems(readIf, abs);
                     for (const it of merged) {
                         if (!it.assumed || it.deferred)
                             continue;
+                        if (it.n === 1 && suppressedPlan.has(abs))
+                            continue;
                         items.push({
                             file: rel,
                             q: it.n,
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index 296983537..d60d62207 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -605,7 +605,10 @@ export function routeProblem(read, rel) {
     if (items.length === 0)
         return "the file holds no question";
     const status = foldedStatus(read, rel);
-    return status === "OPEN" ? "the pause still has unanswered questions" : null;
+    if (status === "OPEN")
+        return "the pause still has unanswered questions";
+    const stopped = items.find((i) => /^Stop\b/i.test((i.decision ?? "").trim()));
+    return stopped === undefined ? null : `Q${stopped.n} was answered Stop`;
 }
 /** Paths a code change is judged on: everything but plan logs and ledgers. */
 export const SOURCE_PATHS = [
@@ -997,7 +1000,7 @@ export function tickCarriedVerifyTasks(planFile, read, rel, group) {
 /** The pauses whose `decisions counts` takes no flags, so a resume can write their row. */
 export const BARE_COUNT_QUESTIONS = ["CHALLENGE", "CHANGED_TESTS", "UNPROVEN", "PLAN_REVIEW"];
 /** Whether a decision file header belongs to a `PLAN_REVIEW` pause. */
-export const isPlanReviewHeader = (header) => header.From === "plan" || header.Question === "PLAN_REVIEW";
+export const isPlanReviewHeader = (header) => header.From === "plan" && header.Question === "PLAN_REVIEW";
 /** Drops malformed JSONL lines from `status.jsonl` text so read-only checks never throw. */
 function sanitizeStatusText(text) {
     const valid = [];
@@ -1037,15 +1040,35 @@ export function hasOwnerPlanReview(read, statusRel, decisionFiles) {
         const q1 = items.find((i) => i.n === 1);
         if (q1 !== undefined &&
             q1.decision !== null &&
-            !/^Stop\b/i.test(q1.decision) &&
+            /^Accept(?:$|[ \t]+—)/.test(q1.decision) &&
             q1.by === "owner" &&
             !q1.assumed &&
-            !q1.rejected) {
+            !q1.rejected &&
+            !q1.deferred) {
             return true;
         }
     }
     return false;
 }
+/**
+ * `PLAN_REVIEW` decision files whose `Q1` should be suppressed from pending / unconfirmed lists:
+ * all of them once `hasOwnerPlanReview` holds, else every assumed `PLAN_REVIEW` file before the
+ * latest assumed one so at most the latest unreviewed `PLAN_REVIEW` pause is emitted.
+ */
+export function suppressedPlanReviewFiles(read, statusRel, files) {
+    const planFiles = files
+        .filter((f) => {
+        const text = read(f);
+        return text !== null && isPlanReviewHeader(decisionHeader(text));
+    })
+        .sort((a, b) => path.basename(a).localeCompare(path.basename(b), undefined, { numeric: true }));
+    if (planFiles.length === 0)
+        return new Set();
+    if (hasOwnerPlanReview(read, statusRel, planFiles))
+        return new Set(planFiles);
+    const assumedPlanFiles = planFiles.filter((f) => decisionItems(read, f).some((i) => i.n === 1 && i.assumed));
+    return new Set(assumedPlanFiles.slice(0, -1));
+}
 /**
  * Whether the pause file `rel` reads as never written: no `decision-counts` row names it, it
  * holds no question a resume reads (`pauseProblem` refuses it, or an old file has none), and its
diff --git a/dist/commands/workflow/plans.js b/dist/commands/workflow/plans.js
index 3d771a6ca..a392b577b 100644
--- a/dist/commands/workflow/plans.js
+++ b/dist/commands/workflow/plans.js
@@ -10,6 +10,7 @@
 import * as fs from "node:fs";
 import * as path from "node:path";
 import { CommandError, EXIT, runGit, } from "../lib.js";
+import { FID_PATTERNS } from "./fids.js";
 import { decisionHeader, hasOwnerPlanReview, isPlanReviewHeader, } from "./open-decision.js";
 import { parseStatusLines } from "../../ledgers/status.js";
 import { COMMENT_FILE_OUTPUT, GENERATED_MARKER, commentFileOf, stampMarker } from "./tracker.js";
@@ -190,6 +191,34 @@ function extractSectionSnippet(planText, matcher, maxLines) {
     }
     return collected.length > 0 ? collected.join(" ") : null;
 }
+const SAFE_SHELL_PATH = /^[A-Za-z0-9._/@:+-]+$/;
+function hasControlChar(value) {
+    for (let i = 0; i < value.length; i += 1) {
+        const code = value.charCodeAt(i);
+        if (code <= 0x1f || code === 0x7f)
+            return true;
+    }
+    return false;
+}
+function formatReviewCommand(target) {
+    if (hasControlChar(target)) {
+        throw new CommandError(EXIT.USAGE, "decision file path must not contain control characters or newlines");
+    }
+    const quoted = SAFE_SHELL_PATH.test(target)
+        ? `"${target}"`
+        : `'${target.replace(/'/g, "'\\''")}'`;
+    return `bkit decisions apply --by=owner --file=${quoted} --answer=Q1=A`;
+}
+function markdownCodeSpan(code) {
+    let maxRun = 0;
+    for (const m of code.matchAll(/`+/g)) {
+        if (m[0].length > maxRun)
+            maxRun = m[0].length;
+    }
+    const fence = "`".repeat(maxRun + 1);
+    const pad = code.startsWith("`") || code.endsWith("`") ? " " : "";
+    return `${fence}${pad}${code}${pad}${fence}`;
+}
 /**
  * Extracts a concise (~15-line) plan summary comment from `planText`, scanning the full text
  * for up to two `[check this first]` points, filling missing sections with `"not in this plan"`,
@@ -226,7 +255,7 @@ export function extractPlanSummary(planText, opts = {}) {
             : ["- None marked (no risky assumptions tagged `[check this first]` in this plan)."]),
     ];
     if (!opts.reviewed && opts.decisionFile) {
-        lines.push(`**Record your review:** \`bkit decisions apply --by=owner --file="${opts.decisionFile}" --answer=Q1=A\``);
+        lines.push(`**Record your review:** ${markdownCodeSpan(formatReviewCommand(opts.decisionFile))}`);
     }
     return { comment: lines.join("\n"), checkFirst };
 }
@@ -303,7 +332,10 @@ export function pendingPlanReviews(root) {
                 continue;
             let fids;
             try {
-                fids = fs.readdirSync(logsDir).sort();
+                fids = fs
+                    .readdirSync(logsDir)
+                    .filter((d) => FID_PATTERNS.none.test(d))
+                    .sort();
             }
             catch {
                 continue;
@@ -369,13 +401,15 @@ export function pendingPlanReviews(root) {
                 const latestRel = decisionRels.at(-1);
                 const isWorktree = tree !== primary;
                 const commandTarget = isWorktree ? path.join(tree, latestRel) : latestRel;
+                if (hasControlChar(commandTarget))
+                    continue;
                 pendingByKey.set(key, {
                     month,
                     fid,
                     statusFile: statusRel,
                     decisionFile: latestRel,
                     worktree: isWorktree ? tree : null,
-                    command: `bkit decisions apply --by=owner --file="${commandTarget}" --answer=Q1=A`,
+                    command: formatReviewCommand(commandTarget),
                 });
             }
         }
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index e3df70001..38af7d91e 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -4,7 +4,7 @@
 // disk and passes `read` for the log files.
 import { coversList } from "./plans.js";
 import { issueIdOf } from "./fids.js";
-import { decisionFileHeader, decisionHeader, decisionItems, gateRerunAtCounts, isPlanReviewHeader, settledPause, unwrittenPause, } from "./open-decision.js";
+import { decisionFileHeader, decisionHeader, decisionItems, gateRerunAtCounts, isPlanReviewHeader, settledPause, suppressedPlanReviewFiles, unwrittenPause, } from "./open-decision.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
 import { oneLine } from "../../shared/text.js";
 import { challengeResolution, taskVerified } from "./summary-findings.js";
@@ -532,9 +532,12 @@ export function buildSummary(input) {
     if (assumed.length > 0)
         concerns.push(`${assumed.length} item(s) accepted without the owner (assumed; ship asks to confirm)`);
     // Ship: assumed Accepts the owner rejected or never confirmed; ship merged anyway.
+    const suppressedPlan = workflow === "ship"
+        ? suppressedPlanReviewFiles(read, "", input.decisionFiles)
+        : new Set();
     const unconfirmedItems = workflow === "ship"
         ? input.decisionFiles.flatMap((rel) => decisionItems(read, rel)
-            .filter((i) => i.assumed)
+            .filter((i) => i.assumed && !(i.n === 1 && suppressedPlan.has(rel)))
             .map((i) => ({ rel, item: i })))
         : [];
     if (unconfirmedItems.length > 0)
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index a09507d84..f3516a8fe 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -761,3 +761,5 @@
 {"schema":3,"ts":1797337430252,"firstTs":1797337430252,"updates":1,"kind":"deferral","key":"1153-runtime-typescript-ask-policy-registry","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["#1153","#260","#1164","489-no-code-without-a-production-caller","docs/plans/202612/1153-may-answer-each-design.md § Out of Scope","docs/plans/202612/1153-may-answer-each-plan.md § Out of Scope"],"type":"feature","category":"architecture","severity":"LOW","reason":"scope-declared","summary":"Creating a runtime TypeScript ask-policy registry in .bkit/core/engine/shared/ is out of #1153 scope until a production caller exists in #260 WS-5/WS-7 or #1164.","description":"Building a compiled TypeScript policy module in .bkit/core/engine/shared/ before WS-5, WS-7, or #1164 exist would introduce dead production runtime code with zero callers (violating 489-no-code-without-a-production-caller and No speculative scope).","remediation":"Graduate the stable Point keys from .bkit/core/.bkit/workflows.md into a shared runtime module when #260 WS-5, WS-7, or #1164 introduces a production caller.","status":"OPEN"}
 {"schema":3,"ts":1797337430253,"firstTs":1797337430253,"updates":1,"kind":"deferral","key":"1153-in-flight-sibling-ask-points-1155-1188","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["#1153","#1155","#1188","docs/plans/202612/1153-may-answer-each-design.md § Out of Scope","docs/plans/202612/1153-may-answer-each-plan.md § Out of Scope"],"type":"issue","category":"agentic","severity":"LOW","reason":"scope-declared","summary":"Classifying in-flight sibling ask points from #1155 (configured protected files) and #1188 (escalate cap) is out of #1153 scope because neither has landed on this branch.","description":"Neither #1155 nor #1188 has landed its workflow ask-point wording in .bkit/core/workflows/*.md on this branch yet. Once either lands, ask-point-authority.test.ts will require its Group 4 row in .bkit/core/.bkit/workflows.md automatically.","remediation":"Add the Group 4 rows for #1155 and #1188 to .bkit/core/.bkit/workflows.md § Managed-run ask-point authority when those issues land.","status":"OPEN"}
 {"schema":3,"ts":1797337430254,"firstTs":1797301794011,"updates":2,"kind":"deferral","key":"1188-guardrails-hard-deny-owner-answer-in-managed-run","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["#1188","#1153","#260",".bkit/core/hooks/guardrails-tiers.js","1143-decisions-apply-by-owner-hard-deny-only-in-managed-run","docs/plans/202612/logs/1188-engine-enforce-manager/plan-v2-reviewed.md § Out of Scope","docs/plans/202612/1153-may-answer-each-plan.md § Out of Scope"],"type":"issue","category":"security","severity":"LOW","reason":"scope-declared","summary":"Hard-denying bkit status row --type=owner-answer --field=by=owner in managed-run guardrails hooks is out of #1153 zero-runtime-code policy scope and belongs in #260 WS-7.","description":"Original deferral from #1188 pointed this .bkit/core/hooks/guardrails-tiers.js hard-deny evaluation at #1153. Because #1153 introduces zero hook or runtime code and explicitly defers all managed-run guardrails-tier additions to #260 WS-7 and #1073, re-pointing this deferral keeps it tracked after #1153 closes.","remediation":"Evaluate and add any managed-run guardrails hard-deny rule for bkit status row --type=owner-answer --field=by=owner in .bkit/core/hooks/guardrails-tiers.js when implementing #260 WS-7.","status":"OPEN"}
+{"schema":3,"ts":1797384624694,"firstTs":1797384624694,"updates":1,"kind":"deferral","key":"909-build-ignores-plan-challenge-low-bkit-core-workflows-bkit-build-md-599-b305a6b1","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["909-build-ignores-plan"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`bkit-build.md` Step 4 sub-step 5 runs `counters max` and `counters derive` in one bash block while both print `value`, making `Hold value as DECISION.` ambiguous when `build.plan.maxAttempts != 1`","description":"LOW build challenge finding at .bkit/core/workflows/bkit-build.md:599: `bkit-build.md` Step 4 sub-step 5 runs `counters max` and `counters derive` in one bash block while both print `value`, making `Hold value as DECISION.` ambiguous when `build.plan.maxAttempts != 1`. Done when: `.bkit/core/workflows/bkit-build.md` Step 4 sub-step 5 separates `counters max --point=build.plan` from `counters derive --step=build-decision --position=next` (or binds `DECISION` explicitly to `counters derive`'s `value`) with host mirrors, `.bkit/instructions.md`, render snapshots, and text ceilings synced so `plans summary` always names the exact decision file Decision Pause creates (`.bkit/core/.bkit/cli.md`).","source":".bkit/core/workflows/bkit-build.md:599","status":"OPEN"}
+{"schema":3,"ts":1797384624696,"firstTs":1797384624696,"updates":1,"kind":"deferral","key":"909-build-ignores-plan-challenge-low-bkit-core-engine-commands-workflow-plans-ts-568-92740147","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["909-build-ignores-plan"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Cross-feature `--decision-file` outside `--status`'s log directory can borrow another feature's owner review in `bkit plans summary`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:568: Cross-feature `--decision-file` outside `--status`'s log directory can borrow another feature's owner review in `bkit plans summary`. Done when: `plans summary` (`plans.ts:567-569`) only adds `--decision-file` to `decisionSet` when it sits inside `--status`'s own `logDir` (or refuses a cross-directory `--decision-file` with `EXIT.USAGE`), and `hasOwnerPlanReview` (`open-decision.ts:1193`) does not fall back to another directory's `status.jsonl` when `statusRel` is absent, preventing another feature's `PLAN_REVIEW` row from marking an unreviewed feature as `reviewed: true`","source":".bkit/core/engine/commands/workflow/plans.ts:568","status":"OPEN"}
