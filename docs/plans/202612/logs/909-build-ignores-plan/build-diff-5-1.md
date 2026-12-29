diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 51da0da0f..d67c0278f 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -5721,4 +5721,47 @@ describe("From: plan Decision Pause routing and deferral", () => {
     expect(ownerRow?.file).not.toContain("..");
     expect(ownerRow?.file).not.toContain("external-wt");
   });
+
+  it("decisions pending keeps an assumed PLAN_REVIEW item listed after owner answers Q1=B Stop", async () => {
+    const { root, out } = planReviewPause();
+    expect((await run(["decisions", "counts", `--decision=${out}`], root)).code).toBe(0);
+    expect(
+      (
+        await run(
+          ["decisions", "apply", "--by=headless", "--point=build.plan", `--file=${out}`],
+          root,
+        )
+      ).code,
+    ).toBe(0);
+    expect(
+      (await run(["decisions", "apply", "--by=owner", `--file=${out}`, "--answer=Q1=B"], root))
+        .code,
+    ).toBe(0);
+
+    const pending = await run(["decisions", "pending", "--fid=7-x", "--month=202610"], root);
+    expect(pending.code).toBe(0);
+    expect(pending.json.count).toBe(1);
+    expect(pending.json.items[0]).toMatchObject({
+      q: 1,
+      title: "Plan review",
+    });
+
+    const deferred = await run(
+      ["decisions", "pending", "--fid=7-x", "--month=202610", "--defer"],
+      root,
+    );
+    expect(deferred.code).toBe(0);
+    expect(deferred.json.deferred).toHaveLength(1);
+    const rows = fs
+      .readFileSync(path.join(root, "docs/deferrals.jsonl"), "utf-8")
+      .trim()
+      .split("\n")
+      .map((line) => JSON.parse(line) as { kind: string; reason: string; status: string });
+    expect(rows).toHaveLength(1);
+    expect(rows[0]).toMatchObject({
+      kind: "deferral",
+      reason: "needs-decision",
+      status: "OPEN",
+    });
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index ef39acf41..5f28f110a 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -1212,7 +1212,9 @@ export const decisionsCommand: CommandSpec = {
               );
             tasks.set(q, task);
           }
-          for (const [q, option] of picked)
+          for (const [q, option] of picked) {
+            const prev = pause.items.find((i) => i.n === q);
+            const rejectedAssumed = prev?.assumed === true && !/^Accept(?:$|[ \t]+—)/.test(option);
             answerRow(
               file,
               ctx.cwd,
@@ -1221,8 +1223,10 @@ export const decisionsCommand: CommandSpec = {
               "owner",
               {
                 ...(tasks.has(q) ? { fixTask: tasks.get(q) } : {}),
+                ...(rejectedAssumed ? { assumed: true, rejected: true } : {}),
               },
             );
+          }
           ctx.emit({ status: statusNow(), decisionKey: null });
           return EXIT.OK;
         }
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index be5474a49..5170ec012 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -20,6 +20,7 @@ import {
   skipProblem,
   sourceChangedSinceVerify,
   statusOf,
+  suppressedPlanReviewFiles,
   undecidedBesidesLoop,
 } from "./open-decision.js";
 
@@ -1160,4 +1161,28 @@ describe("hasOwnerPlanReview", () => {
     ]);
     expect(hasOwnerPlanReview(second.read, "logs/status.jsonl", [second.rel])).toBe(false);
   });
+
+  const makeDiskReader =
+    (tree: string, calls: string[]) =>
+    (target: string): string | null => {
+      calls.push(target);
+      const abs = path.join(tree, target);
+      return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
+    };
+
+  it("suppressedPlanReviewFiles and hasOwnerPlanReview do not call read with empty string when statusRel is empty", () => {
+    const { tree, rel } = rowDir(PLAN_REVIEW_FILE, [
+      startRow(true),
+      planCountsRow(),
+      answerRow(1, "A", { workflow: "build", by: "owner", assumed: false }),
+    ]);
+    const calls: string[] = [];
+    const diskRead = makeDiskReader(tree, calls);
+
+    expect(() => hasOwnerPlanReview(diskRead, "", [rel])).not.toThrow();
+    expect(hasOwnerPlanReview(diskRead, "", [rel])).toBe(true);
+    expect(() => suppressedPlanReviewFiles(diskRead, "", [rel])).not.toThrow();
+    expect(suppressedPlanReviewFiles(diskRead, "", [rel])).toEqual(new Set([rel]));
+    expect(calls).not.toContain("");
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 5375a95a7..ac0b332f2 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -1191,8 +1191,8 @@ export function hasOwnerPlanReview(
     if (!isPlanReviewHeader(header)) continue;
     const besideRel = path.join(path.dirname(rel), "status.jsonl");
     const safeRead: ReadText = (target) => {
-      if (target === besideRel || target === statusRel) {
-        const raw = read(statusRel) ?? read(target);
+      if (target === besideRel || (statusRel !== "" && target === statusRel)) {
+        const raw = (statusRel !== "" ? read(statusRel) : null) ?? read(target);
         return raw === null ? null : sanitizeStatusText(raw);
       }
       return read(target);
diff --git a/.bkit/core/engine/commands/workflow/plans.test.ts b/.bkit/core/engine/commands/workflow/plans.test.ts
index 29e0cc0c2..5f03e6b95 100644
--- a/.bkit/core/engine/commands/workflow/plans.test.ts
+++ b/.bkit/core/engine/commands/workflow/plans.test.ts
@@ -720,4 +720,162 @@ describe("plan review summary and unreviewed listing", () => {
     expect(json.comment).toContain(`--file="${relDecision}"`);
     expect(json.comment).not.toContain(dir);
   });
+
+  it("plans summary normalizes external worktree, symlinked uncreated logDir, and subdirectory-relative --decision-file paths to repo-relative", async () => {
+    const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-norm-")));
+    dirs.push(base);
+    const repo = path.join(base, "repo");
+    const wt = path.join(base, "ext-wt");
+    const symRepo = path.join(base, "sym-repo");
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
+    git(["worktree", "add", "-q", "-b", "feat/ext-sum", wt]);
+    fs.symlinkSync(repo, symRepo);
+
+    const planRel = "docs/plans/202612/909-norm-plan.md";
+    const planAbs = path.join(repo, planRel);
+    fs.mkdirSync(path.dirname(planAbs), { recursive: true });
+    fs.writeFileSync(planAbs, "## Narrative\n\nNormalize decision file paths.\n");
+
+    const runSummary = async (cwd: string, args: string[]) => {
+      const out: string[] = [];
+      const err: string[] = [];
+      const code = await runCommand(["plans", "summary", ...args, "--json"], [plansCommand], {
+        classicVerbs: new Set(),
+        cwd,
+        io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+      });
+      expect(code, err.join("")).toBe(0);
+      return JSON.parse(out.join("")) as { comment: string; reviewed: boolean };
+    };
+
+    // 1. External git worktree absolute --decision-file
+    const wtRelDecision = "docs/plans/202612/logs/909-ext/build-decision-1-1.md";
+    const wtAbsDecision = path.join(wt, wtRelDecision);
+    writePlanReviewLog(wt, "202612", "909-ext", reviewRows("202612", "909-ext"));
+    const extRes = await runSummary(repo, [
+      `--plan=${planRel}`,
+      `--status=${path.join(wt, "docs/plans/202612/logs/909-ext/status.jsonl")}`,
+      `--decision-file=${wtAbsDecision}`,
+    ]);
+    expect(extRes.comment).toContain(`--file="${wtRelDecision}"`);
+    expect(extRes.comment).not.toContain(wt);
+    expect(extRes.comment).not.toContain(base);
+
+    // 2. Symlinked checkout with an uncreated logDir
+    const uncreatedRel = "docs/plans/202612/logs/909-uncreated/build-decision-1-1.md";
+    const uncreatedSymAbs = path.join(symRepo, uncreatedRel);
+    const symRes = await runSummary(repo, [
+      `--plan=${planRel}`,
+      "--status=docs/plans/202612/logs/909-uncreated/status.jsonl",
+      `--decision-file=${uncreatedSymAbs}`,
+    ]);
+    expect(symRes.comment).toContain(`--file="${uncreatedRel}"`);
+    expect(symRes.comment).not.toContain(symRepo);
+    expect(symRes.comment).not.toContain(base);
+
+    // 3. Subdirectory-relative (..) --decision-file
+    const subRelDecision = "docs/plans/202612/logs/909-sub/build-decision-1-1.md";
+    writePlanReviewLog(repo, "202612", "909-sub", reviewRows("202612", "909-sub"));
+    const subDir = path.join(repo, "sub");
+    fs.mkdirSync(subDir, { recursive: true });
+    const subRes = await runSummary(subDir, [
+      `--plan=../${planRel}`,
+      "--status=../docs/plans/202612/logs/909-sub/status.jsonl",
+      `--decision-file=../${subRelDecision}`,
+    ]);
+    expect(subRes.comment).toContain(`--file="${subRelDecision}"`);
+    expect(subRes.comment).not.toContain(`../${subRelDecision}`);
+  });
+
+  it("pendingPlanReviews prefers a worktree's newer unreviewed PLAN_REVIEW pause over an older pause in the main checkout", () => {
+    const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-newer-")));
+    dirs.push(base);
+    const repo = path.join(base, "repo");
+    const wt = path.join(base, "wt-newer");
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
+    git(["worktree", "add", "-q", "-b", "feat/909-newer", wt]);
+
+    // Older unreviewed pause in main checkout (build-decision-1-1.md)
+    writePlanReviewLog(
+      repo,
+      "202612",
+      "909-shared",
+      reviewRows("202612", "909-shared", [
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
+    // Newer unreviewed pause in active worktree (build-decision-2-1.md)
+    const wtLogDir = path.join(wt, "docs", "plans", "202612", "logs", "909-shared");
+    fs.mkdirSync(wtLogDir, { recursive: true });
+    const newerRel = "docs/plans/202612/logs/909-shared/build-decision-2-1.md";
+    fs.writeFileSync(path.join(wtLogDir, "build-decision-2-1.md"), PLAN_REVIEW_DECISION);
+    const newerRows = [
+      {
+        type: "workflow-started",
+        workflow: "build",
+        at: "2026-12-16T00:00:00Z",
+        decisionLayout: "rows",
+      },
+      {
+        type: "decision-counts",
+        workflow: "build",
+        at: "2026-12-16T00:01:00Z",
+        file: newerRel,
+        provenance: 1,
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-16T00:02:00Z",
+        file: newerRel,
+        q: 1,
+        answer: "A",
+        by: "headless",
+        assumed: true,
+      },
+    ];
+    fs.writeFileSync(
+      path.join(wtLogDir, "status.jsonl"),
+      newerRows.map((r) => JSON.stringify(r)).join("\n") + "\n",
+    );
+
+    const pending = pendingPlanReviews(repo);
+    expect(pending).toHaveLength(1);
+    expect(pending[0]).toMatchObject({
+      month: "202612",
+      fid: "909-shared",
+      decisionFile: newerRel,
+      worktree: wt,
+    });
+    expect(pending[0]!.command).toContain(path.join(wt, newerRel));
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/plans.ts b/.bkit/core/engine/commands/workflow/plans.ts
index 6a86e1f7d..bd4ee7808 100644
--- a/.bkit/core/engine/commands/workflow/plans.ts
+++ b/.bkit/core/engine/commands/workflow/plans.ts
@@ -474,6 +474,27 @@ function safeRealpath(dir: string): string {
   }
 }
 
+/** Real path of `p` via its nearest existing ancestor, plus that ancestor directory. */
+function canonicalPathWithAncestor(p: string): { real: string; ancestor: string } {
+  const abs = path.resolve(p);
+  const tail: string[] = [];
+  let head = abs;
+  while (!fs.existsSync(head)) {
+    const parent = path.dirname(head);
+    if (parent === head) return { real: abs, ancestor: abs };
+    tail.unshift(path.basename(head));
+    head = parent;
+  }
+  const realHead = safeRealpath(head);
+  let ancestor = realHead;
+  try {
+    if (!fs.statSync(realHead).isDirectory()) ancestor = path.dirname(realHead);
+  } catch {
+    ancestor = path.dirname(realHead);
+  }
+  return { real: path.join(realHead, ...tail), ancestor };
+}
+
 function activeRoots(root: string): string[] {
   const primary = safeRealpath(root);
   const seen = new Set<string>([primary]);
@@ -591,9 +612,15 @@ export function pendingPlanReviews(root: string): PendingPlanReview[] {
           pendingByKey.delete(key);
           continue;
         }
-        if (reviewedKeys.has(key) || pendingByKey.has(key)) continue;
+        if (reviewedKeys.has(key)) continue;
 
         const latestRel = decisionRels.at(-1)!;
+        const existing = pendingByKey.get(key);
+        if (existing !== undefined) {
+          const [er, ed] = decisionSortKey(path.basename(existing.decisionFile));
+          const [nr, nd] = decisionSortKey(path.basename(latestRel));
+          if (nr < er || (nr === er && nd <= ed)) continue;
+        }
         const isWorktree = tree !== primary;
         const commandTarget = isWorktree ? path.join(tree, latestRel) : latestRel;
         if (hasControlChar(commandTarget)) continue;
@@ -728,18 +755,18 @@ export const plansCommand: CommandSpec = {
         if (decisionFlag !== undefined) {
           const decisionAbs = path.resolve(ctx.cwd, decisionFlag);
           decisionSet.add(path.relative(ctx.cwd, decisionAbs));
-          if (path.isAbsolute(decisionFlag)) {
-            const gitTopRes = runGit(ctx.cwd, ["rev-parse", "--show-toplevel"]);
-            const repoRoot = safeRealpath(
-              gitTopRes.ok && gitTopRes.stdout.trim() !== "" ? gitTopRes.stdout.trim() : ctx.cwd,
-            );
-            const targetReal = fs.existsSync(decisionAbs)
-              ? safeRealpath(decisionAbs)
-              : path.join(safeRealpath(path.dirname(decisionAbs)), path.basename(decisionAbs));
-            const rel = path.relative(repoRoot, targetReal).replace(/\\/g, "/");
-            if (rel !== "" && !rel.startsWith("..") && !path.isAbsolute(rel)) {
-              decisionForSummary = rel;
-            }
+          const { real: targetReal, ancestor } = canonicalPathWithAncestor(decisionAbs);
+          const targetTopRes = runGit(ancestor, ["rev-parse", "--show-toplevel"]);
+          const topRes =
+            targetTopRes.ok && targetTopRes.stdout.trim() !== ""
+              ? targetTopRes
+              : runGit(ctx.cwd, ["rev-parse", "--show-toplevel"]);
+          const repoRoot = safeRealpath(
+            topRes.ok && topRes.stdout.trim() !== "" ? topRes.stdout.trim() : ctx.cwd,
+          );
+          const rel = path.relative(repoRoot, targetReal).replace(/\\/g, "/");
+          if (rel !== "" && !rel.startsWith("..") && !path.isAbsolute(rel)) {
+            decisionForSummary = rel;
           }
         }
         if (fs.existsSync(logDir)) {
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index d4a6d7230..e3935c3ad 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -3268,5 +3268,220 @@ describe("buildSummary", () => {
       const section = decisionsSection(s.markdown);
       expect(section).toContain("Remaining gap");
     });
+
+    it("stateAtBuild and stateAtShip do not claim owner confirmation when owner answered Stop over an assumed PLAN_REVIEW", () => {
+      const headlessChoice = {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-16T00:02:00Z",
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
+      const ownerStop = {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-16T00:05:00Z",
+        file: PLAN_DEC,
+        q: 1,
+        answer: "Stop — the owner's choice (owner, 2026-12-16)",
+        by: "owner",
+        assumed: false,
+      };
+      const statusRows = [
+        {
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-12-16T00:00:00Z",
+          decisionLayout: "rows",
+        },
+        {
+          type: "decision-counts",
+          workflow: "build",
+          at: "2026-12-16T00:01:00Z",
+          file: PLAN_DEC,
+          provenance: 1,
+        },
+        headlessChoice,
+        ownerStop,
+      ];
+      const read = reader({
+        [PLAN_DEC]: PLAN_DEC_TEXT,
+        [`${PLAN_LOG}/status.jsonl`]: statusRows.map((r) => JSON.stringify(r)).join("\n") + "\n",
+      });
+
+      const buildRes = buildSummary(
+        input({
+          planReviewed: false,
+          rows: [decisionStepRow, headlessChoice, ownerStop],
+          decisionFiles: [PLAN_DEC],
+          read,
+        }),
+      );
+      expect(buildRes.verdict).toBe("CONCERNS");
+      expect(buildRes.reasons[0]).toContain("Built from a plan you haven't reviewed");
+      const buildSection = decisionsSection(buildRes.markdown);
+      expect(buildSection).not.toContain("Confirmed by you.");
+
+      const shipRes = buildSummary(
+        input({
+          workflow: "ship",
+          featureRows: [headlessChoice],
+          decisionFiles: [PLAN_DEC],
+          read,
+        }),
+      );
+      expect(shipRes.verdict).toBe("CONCERNS");
+      const shipSection = decisionsSection(shipRes.markdown);
+      expect(shipSection).not.toContain("Confirmed by you at ship.");
+    });
+
+    it("ship summary does not print Not confirmed at ship for an earlier suppressed PLAN_REVIEW choice row when a later PLAN_REVIEW is owner-confirmed", () => {
+      const secondDec = `${PLAN_LOG}/build-decision-2-1.md`;
+      const headlessChoice = {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-16T00:02:00Z",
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
+      const statusRows = [
+        {
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-12-16T00:00:00Z",
+          decisionLayout: "rows",
+        },
+        {
+          type: "decision-counts",
+          workflow: "build",
+          at: "2026-12-16T00:01:00Z",
+          file: PLAN_DEC,
+          provenance: 1,
+        },
+        headlessChoice,
+        {
+          type: "decision-counts",
+          workflow: "build",
+          at: "2026-12-16T00:03:00Z",
+          file: secondDec,
+          provenance: 1,
+        },
+        {
+          type: "decision-answer",
+          workflow: "build",
+          at: "2026-12-16T00:04:00Z",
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
+          featureRows: [headlessChoice],
+          decisionFiles: [PLAN_DEC, secondDec],
+          read: reader({
+            [PLAN_DEC]: PLAN_DEC_TEXT,
+            [secondDec]: PLAN_DEC_TEXT,
+            [`${PLAN_LOG}/status.jsonl`]:
+              statusRows.map((r) => JSON.stringify(r)).join("\n") + "\n",
+          }),
+        }),
+      );
+      expect(s.verdict).toBe("PASS");
+      expect(s.reasons).toEqual([]);
+      const section = decisionsSection(s.markdown);
+      expect(section).not.toContain("Not confirmed at ship.");
+    });
+
+    it("build summary does not print ship asks for an earlier assumed PLAN_REVIEW choice row when a later PLAN_REVIEW pause is owner-confirmed", () => {
+      const secondDec = `${PLAN_LOG}/build-decision-2-1.md`;
+      const headlessChoice = {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-16T00:02:00Z",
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
+        at: "2026-12-16T00:04:00Z",
+        file: secondDec,
+        q: 1,
+        answer: "A",
+        by: "owner",
+        assumed: false,
+      };
+      const statusRows = [
+        {
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-12-16T00:00:00Z",
+          decisionLayout: "rows",
+        },
+        {
+          type: "decision-counts",
+          workflow: "build",
+          at: "2026-12-16T00:01:00Z",
+          file: PLAN_DEC,
+          provenance: 1,
+        },
+        headlessChoice,
+        {
+          type: "decision-counts",
+          workflow: "build",
+          at: "2026-12-16T00:03:00Z",
+          file: secondDec,
+          provenance: 1,
+        },
+        ownerConfirm,
+      ];
+      const s = buildSummary(
+        input({
+          planReviewed: true,
+          rows: [decisionStepRow, headlessChoice, ownerConfirm],
+          decisionFiles: [PLAN_DEC, secondDec],
+          read: reader({
+            [PLAN_DEC]: PLAN_DEC_TEXT,
+            [secondDec]: PLAN_DEC_TEXT,
+            [`${PLAN_LOG}/status.jsonl`]:
+              statusRows.map((r) => JSON.stringify(r)).join("\n") + "\n",
+          }),
+        }),
+      );
+      expect(s.verdict).toBe("PASS");
+      const section = decisionsSection(s.markdown);
+      expect(section).not.toContain("Needs your confirmation: ship asks.");
+    });
   });
 });
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index cc875d855..d0ead7674 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -9,11 +9,14 @@ import {
   decisionFileHeader,
   decisionHeader,
   decisionItems,
+  decisionRows,
   gateRerunAtCounts,
+  hasOwnerPlanReview,
   isPlanReviewHeader,
   settledPause,
   suppressedPlanReviewFiles,
   unwrittenPause,
+  type DecisionItem,
   type RerunFrom,
 } from "./open-decision.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
@@ -404,9 +407,43 @@ function choiceRowsOf(rows: Row[]): Row[] {
   });
 }
 
+interface PlanReviewState {
+  ownerConfirmed: boolean;
+  suppressed: ReadonlySet<string>;
+  latestAssumedFile?: string;
+}
+
+/** Whether a folded decision item carries an owner Accept confirmation. */
+const isOwnerAccepted = (item: DecisionItem): boolean =>
+  !item.assumed &&
+  !item.rejected &&
+  !item.deferred &&
+  item.by === "owner" &&
+  item.decision !== null &&
+  /^Accept(?:$|[ \t]+—)/.test(item.decision);
+
 /** The state a rolled-up build row's item reached at ship, from the decision file's folded rows. */
-function stateAtShip(row: Row, read: (rel: string) => string | null): string {
+function stateAtShip(
+  row: Row,
+  read: (rel: string) => string | null,
+  planReview: PlanReviewState,
+): string {
   const file = str(row.file) ?? str(row.artifact) ?? "";
+  if (row.point === "build.plan" && row.q === 1 && planReview.suppressed.has(file)) {
+    if (planReview.ownerConfirmed) return "Confirmed by you in a later plan review.";
+    if (planReview.latestAssumedFile !== undefined && planReview.latestAssumedFile !== file) {
+      const latest = decisionItems(read, planReview.latestAssumedFile).find((i) => i.n === 1);
+      if (latest !== undefined) {
+        if (latest.rejected)
+          return latest.deferred
+            ? "Rejected by you at ship, written as a needs-decision deferral."
+            : "Rejected by you at ship.";
+        return latest.deferred
+          ? "Not confirmed at ship, written as a needs-decision deferral."
+          : "Not confirmed at ship.";
+      }
+    }
+  }
   if (read(file) === null) return `state unknown (${file} not found)`;
   const item = decisionItems(read, file).find((i) => i.n === row.q);
   if (item === undefined) return `state unknown (Q${String(row.q)} not found in ${file})`;
@@ -416,7 +453,11 @@ function stateAtShip(row: Row, read: (rel: string) => string | null): string {
       : "Rejected by you at ship.";
   if (item.decision === null)
     return `state unknown (no answer settles Q${String(row.q)} in ${file})`;
-  if (!item.assumed && item.by === "owner") return "Confirmed by you at ship.";
+  if (isOwnerAccepted(item)) return "Confirmed by you at ship.";
+  if (!item.assumed && item.by === "owner")
+    return item.deferred
+      ? "Not confirmed at ship, written as a needs-decision deferral."
+      : `Not confirmed at ship (owner answered ${item.decision}).`;
   if (!item.assumed) return `state unknown (Q${String(row.q)} in ${file} has no owner answer)`;
   return item.deferred
     ? "Not confirmed at ship, written as a needs-decision deferral."
@@ -431,13 +472,21 @@ function decidedBy(row: Row): string {
 }
 
 /** Confirmation status for an assumed `build.*` choice row when `build-summary.md` is built. */
-function stateAtBuild(row: Row, read: (rel: string) => string | null): string {
+function stateAtBuild(
+  row: Row,
+  read: (rel: string) => string | null,
+  planReview: PlanReviewState,
+): string {
   const file = str(row.file) ?? str(row.artifact) ?? "";
   if (file === "" || read(file) === null) return "Needs your confirmation: ship asks.";
   const item = decisionItems(read, file).find((i) => i.n === row.q);
   if (item === undefined) return "Needs your confirmation: ship asks.";
+  if (isOwnerAccepted(item)) return "Confirmed by you.";
+  if (row.point === "build.plan" && row.q === 1 && planReview.ownerConfirmed)
+    return "Confirmed by you in a later plan review.";
   if (item.rejected) return "Rejected by you.";
-  if (!item.assumed && item.by === "owner") return "Confirmed by you.";
+  if (!item.assumed && item.by === "owner" && item.decision !== null)
+    return `Answered by you (${item.decision}); not confirmed.`;
   return "Needs your confirmation: ship asks.";
 }
 
@@ -446,6 +495,7 @@ function choiceLine(
   row: Row,
   workflow: SummaryWorkflow,
   read: (rel: string) => string | null,
+  planReview: PlanReviewState,
 ): string {
   const point = String(row.point);
   const artifact = str(row.artifact) ?? str(row.file);
@@ -468,9 +518,9 @@ function choiceLine(
   if (row.assumed !== true || !point.startsWith("build.")) return `${base}${tail}`;
   const state =
     workflow === "ship"
-      ? stateAtShip(row, read)
+      ? stateAtShip(row, read, planReview)
       : workflow === "build"
-        ? stateAtBuild(row, read)
+        ? stateAtBuild(row, read, planReview)
         : "Needs your confirmation: ship asks.";
   return `${base} ${state}${tail}`;
 }
@@ -692,16 +742,52 @@ export function buildSummary(input: SummaryInput): Summary {
     );
   // Ship: assumed Accepts the owner rejected or never confirmed; ship merged anyway.
   const suppressedPlan =
-    workflow === "ship"
+    workflow === "ship" || workflow === "build"
       ? suppressedPlanReviewFiles(read, "", input.decisionFiles)
       : new Set<string>();
+  const ownerConfirmedPlan =
+    input.planReviewed === true ||
+    ((workflow === "ship" || workflow === "build") &&
+      hasOwnerPlanReview(read, "", input.decisionFiles));
+  const latestAssumedPlanFile =
+    workflow === "ship" && !ownerConfirmedPlan
+      ? input.decisionFiles
+          .filter((f) => {
+            const text = read(f);
+            return (
+              text !== null &&
+              isPlanReviewHeader(decisionHeader(text)) &&
+              decisionItems(read, f).some((i) => i.n === 1 && i.assumed)
+            );
+          })
+          .sort((a, b) =>
+            a
+              .slice(a.lastIndexOf("/") + 1)
+              .localeCompare(b.slice(b.lastIndexOf("/") + 1), undefined, { numeric: true }),
+          )
+          .at(-1)
+      : undefined;
+  const planReviewState: PlanReviewState = {
+    ownerConfirmed: ownerConfirmedPlan,
+    suppressed: suppressedPlan,
+    ...(latestAssumedPlanFile === undefined ? {} : { latestAssumedFile: latestAssumedPlanFile }),
+  };
   const unconfirmedItems =
     workflow === "ship"
-      ? input.decisionFiles.flatMap((rel) =>
-          decisionItems(read, rel)
-            .filter((i) => i.assumed && !(i.n === 1 && suppressedPlan.has(rel)))
-            .map((i) => ({ rel, item: i })),
-        )
+      ? input.decisionFiles.flatMap((rel) => {
+          const hadAssumed = new Set(
+            decisionRows(read, rel)
+              .filter((r) => r.type === "decision-answer" && r.assumed === true)
+              .map((r) => Number(r.q)),
+          );
+          return decisionItems(read, rel)
+            .filter(
+              (i) =>
+                (i.assumed || (hadAssumed.has(i.n) && !isOwnerAccepted(i))) &&
+                !(i.n === 1 && suppressedPlan.has(rel)),
+            )
+            .map((i) => ({ rel, item: i }));
+        })
       : [];
   if (unconfirmedItems.length > 0)
     concerns.push(
@@ -801,7 +887,7 @@ export function buildSummary(input: SummaryInput): Summary {
       : [];
   const taken = [
     ...planReviewLines,
-    ...choices.map((r) => choiceLine(r, workflow, read)),
+    ...choices.map((r) => choiceLine(r, workflow, read, planReviewState)),
     ...agentLines,
     ...unlinkedLines,
     ...legacy,
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 17c6e7eed..918b60785 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -967,10 +967,14 @@ export const decisionsCommand = {
                             throw new CommandError(EXIT.USAGE, `--fix-task=${f}: Q${q} is not answered Fix now in this call`);
                         tasks.set(q, task);
                     }
-                    for (const [q, option] of picked)
+                    for (const [q, option] of picked) {
+                        const prev = pause.items.find((i) => i.n === q);
+                        const rejectedAssumed = prev?.assumed === true && !/^Accept(?:$|[ \t]+—)/.test(option);
                         answerRow(file, ctx.cwd, q, `${option} \u2014 the owner's choice (owner, ${today()})`, "owner", {
                             ...(tasks.has(q) ? { fixTask: tasks.get(q) } : {}),
+                            ...(rejectedAssumed ? { assumed: true, rejected: true } : {}),
                         });
+                    }
                     ctx.emit({ status: statusNow(), decisionKey: null });
                     return EXIT.OK;
                 }
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index d60d62207..056af26dc 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -1030,8 +1030,8 @@ export function hasOwnerPlanReview(read, statusRel, decisionFiles) {
             continue;
         const besideRel = path.join(path.dirname(rel), "status.jsonl");
         const safeRead = (target) => {
-            if (target === besideRel || target === statusRel) {
-                const raw = read(statusRel) ?? read(target);
+            if (target === besideRel || (statusRel !== "" && target === statusRel)) {
+                const raw = (statusRel !== "" ? read(statusRel) : null) ?? read(target);
                 return raw === null ? null : sanitizeStatusText(raw);
             }
             return read(target);
diff --git a/dist/commands/workflow/plans.js b/dist/commands/workflow/plans.js
index 728e24021..3879c3110 100644
--- a/dist/commands/workflow/plans.js
+++ b/dist/commands/workflow/plans.js
@@ -378,6 +378,29 @@ function safeRealpath(dir) {
         return path.resolve(dir);
     }
 }
+/** Real path of `p` via its nearest existing ancestor, plus that ancestor directory. */
+function canonicalPathWithAncestor(p) {
+    const abs = path.resolve(p);
+    const tail = [];
+    let head = abs;
+    while (!fs.existsSync(head)) {
+        const parent = path.dirname(head);
+        if (parent === head)
+            return { real: abs, ancestor: abs };
+        tail.unshift(path.basename(head));
+        head = parent;
+    }
+    const realHead = safeRealpath(head);
+    let ancestor = realHead;
+    try {
+        if (!fs.statSync(realHead).isDirectory())
+            ancestor = path.dirname(realHead);
+    }
+    catch {
+        ancestor = path.dirname(realHead);
+    }
+    return { real: path.join(realHead, ...tail), ancestor };
+}
 function activeRoots(root) {
     const primary = safeRealpath(root);
     const seen = new Set([primary]);
@@ -503,9 +526,16 @@ export function pendingPlanReviews(root) {
                     pendingByKey.delete(key);
                     continue;
                 }
-                if (reviewedKeys.has(key) || pendingByKey.has(key))
+                if (reviewedKeys.has(key))
                     continue;
                 const latestRel = decisionRels.at(-1);
+                const existing = pendingByKey.get(key);
+                if (existing !== undefined) {
+                    const [er, ed] = decisionSortKey(path.basename(existing.decisionFile));
+                    const [nr, nd] = decisionSortKey(path.basename(latestRel));
+                    if (nr < er || (nr === er && nd <= ed))
+                        continue;
+                }
                 const isWorktree = tree !== primary;
                 const commandTarget = isWorktree ? path.join(tree, latestRel) : latestRel;
                 if (hasControlChar(commandTarget))
@@ -628,16 +658,15 @@ export const plansCommand = {
                 if (decisionFlag !== undefined) {
                     const decisionAbs = path.resolve(ctx.cwd, decisionFlag);
                     decisionSet.add(path.relative(ctx.cwd, decisionAbs));
-                    if (path.isAbsolute(decisionFlag)) {
-                        const gitTopRes = runGit(ctx.cwd, ["rev-parse", "--show-toplevel"]);
-                        const repoRoot = safeRealpath(gitTopRes.ok && gitTopRes.stdout.trim() !== "" ? gitTopRes.stdout.trim() : ctx.cwd);
-                        const targetReal = fs.existsSync(decisionAbs)
-                            ? safeRealpath(decisionAbs)
-                            : path.join(safeRealpath(path.dirname(decisionAbs)), path.basename(decisionAbs));
-                        const rel = path.relative(repoRoot, targetReal).replace(/\\/g, "/");
-                        if (rel !== "" && !rel.startsWith("..") && !path.isAbsolute(rel)) {
-                            decisionForSummary = rel;
-                        }
+                    const { real: targetReal, ancestor } = canonicalPathWithAncestor(decisionAbs);
+                    const targetTopRes = runGit(ancestor, ["rev-parse", "--show-toplevel"]);
+                    const topRes = targetTopRes.ok && targetTopRes.stdout.trim() !== ""
+                        ? targetTopRes
+                        : runGit(ctx.cwd, ["rev-parse", "--show-toplevel"]);
+                    const repoRoot = safeRealpath(topRes.ok && topRes.stdout.trim() !== "" ? topRes.stdout.trim() : ctx.cwd);
+                    const rel = path.relative(repoRoot, targetReal).replace(/\\/g, "/");
+                    if (rel !== "" && !rel.startsWith("..") && !path.isAbsolute(rel)) {
+                        decisionForSummary = rel;
                     }
                 }
                 if (fs.existsSync(logDir)) {
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index 66ac734e0..05efcfc51 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -4,7 +4,7 @@
 // disk and passes `read` for the log files.
 import { coversList } from "./plans.js";
 import { issueIdOf } from "./fids.js";
-import { decisionFileHeader, decisionHeader, decisionItems, gateRerunAtCounts, isPlanReviewHeader, settledPause, suppressedPlanReviewFiles, unwrittenPause, } from "./open-decision.js";
+import { decisionFileHeader, decisionHeader, decisionItems, decisionRows, gateRerunAtCounts, hasOwnerPlanReview, isPlanReviewHeader, settledPause, suppressedPlanReviewFiles, unwrittenPause, } from "./open-decision.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
 import { oneLine } from "../../shared/text.js";
 import { challengeResolution, taskVerified } from "./summary-findings.js";
@@ -290,9 +290,32 @@ function choiceRowsOf(rows) {
         return true;
     });
 }
+/** Whether a folded decision item carries an owner Accept confirmation. */
+const isOwnerAccepted = (item) => !item.assumed &&
+    !item.rejected &&
+    !item.deferred &&
+    item.by === "owner" &&
+    item.decision !== null &&
+    /^Accept(?:$|[ \t]+—)/.test(item.decision);
 /** The state a rolled-up build row's item reached at ship, from the decision file's folded rows. */
-function stateAtShip(row, read) {
+function stateAtShip(row, read, planReview) {
     const file = str(row.file) ?? str(row.artifact) ?? "";
+    if (row.point === "build.plan" && row.q === 1 && planReview.suppressed.has(file)) {
+        if (planReview.ownerConfirmed)
+            return "Confirmed by you in a later plan review.";
+        if (planReview.latestAssumedFile !== undefined && planReview.latestAssumedFile !== file) {
+            const latest = decisionItems(read, planReview.latestAssumedFile).find((i) => i.n === 1);
+            if (latest !== undefined) {
+                if (latest.rejected)
+                    return latest.deferred
+                        ? "Rejected by you at ship, written as a needs-decision deferral."
+                        : "Rejected by you at ship.";
+                return latest.deferred
+                    ? "Not confirmed at ship, written as a needs-decision deferral."
+                    : "Not confirmed at ship.";
+            }
+        }
+    }
     if (read(file) === null)
         return `state unknown (${file} not found)`;
     const item = decisionItems(read, file).find((i) => i.n === row.q);
@@ -304,8 +327,12 @@ function stateAtShip(row, read) {
             : "Rejected by you at ship.";
     if (item.decision === null)
         return `state unknown (no answer settles Q${String(row.q)} in ${file})`;
-    if (!item.assumed && item.by === "owner")
+    if (isOwnerAccepted(item))
         return "Confirmed by you at ship.";
+    if (!item.assumed && item.by === "owner")
+        return item.deferred
+            ? "Not confirmed at ship, written as a needs-decision deferral."
+            : `Not confirmed at ship (owner answered ${item.decision}).`;
     if (!item.assumed)
         return `state unknown (Q${String(row.q)} in ${file} has no owner answer)`;
     return item.deferred
@@ -320,21 +347,25 @@ function decidedBy(row) {
     return `step ${row.step}${goal === undefined ? "" : `, goal: ${goal}`}`;
 }
 /** Confirmation status for an assumed `build.*` choice row when `build-summary.md` is built. */
-function stateAtBuild(row, read) {
+function stateAtBuild(row, read, planReview) {
     const file = str(row.file) ?? str(row.artifact) ?? "";
     if (file === "" || read(file) === null)
         return "Needs your confirmation: ship asks.";
     const item = decisionItems(read, file).find((i) => i.n === row.q);
     if (item === undefined)
         return "Needs your confirmation: ship asks.";
+    if (isOwnerAccepted(item))
+        return "Confirmed by you.";
+    if (row.point === "build.plan" && row.q === 1 && planReview.ownerConfirmed)
+        return "Confirmed by you in a later plan review.";
     if (item.rejected)
         return "Rejected by you.";
-    if (!item.assumed && item.by === "owner")
-        return "Confirmed by you.";
+    if (!item.assumed && item.by === "owner" && item.decision !== null)
+        return `Answered by you (${item.decision}); not confirmed.`;
     return "Needs your confirmation: ship asks.";
 }
 /** One line of `## Decisions Taken Without You` for a choice row. */
-function choiceLine(row, workflow, read) {
+function choiceLine(row, workflow, read, planReview) {
     const point = String(row.point);
     const artifact = str(row.artifact) ?? str(row.file);
     const tail = artifact === undefined ? "" : ` (\`${artifact}\`)`;
@@ -351,9 +382,9 @@ function choiceLine(row, workflow, read) {
     if (row.assumed !== true || !point.startsWith("build."))
         return `${base}${tail}`;
     const state = workflow === "ship"
-        ? stateAtShip(row, read)
+        ? stateAtShip(row, read, planReview)
         : workflow === "build"
-            ? stateAtBuild(row, read)
+            ? stateAtBuild(row, read, planReview)
             : "Needs your confirmation: ship asks.";
     return `${base} ${state}${tail}`;
 }
@@ -552,13 +583,40 @@ export function buildSummary(input) {
     if (assumed.length > 0)
         concerns.push(`${assumed.length} item(s) accepted without the owner (assumed; ship asks to confirm)`);
     // Ship: assumed Accepts the owner rejected or never confirmed; ship merged anyway.
-    const suppressedPlan = workflow === "ship"
+    const suppressedPlan = workflow === "ship" || workflow === "build"
         ? suppressedPlanReviewFiles(read, "", input.decisionFiles)
         : new Set();
+    const ownerConfirmedPlan = input.planReviewed === true ||
+        ((workflow === "ship" || workflow === "build") &&
+            hasOwnerPlanReview(read, "", input.decisionFiles));
+    const latestAssumedPlanFile = workflow === "ship" && !ownerConfirmedPlan
+        ? input.decisionFiles
+            .filter((f) => {
+            const text = read(f);
+            return (text !== null &&
+                isPlanReviewHeader(decisionHeader(text)) &&
+                decisionItems(read, f).some((i) => i.n === 1 && i.assumed));
+        })
+            .sort((a, b) => a
+            .slice(a.lastIndexOf("/") + 1)
+            .localeCompare(b.slice(b.lastIndexOf("/") + 1), undefined, { numeric: true }))
+            .at(-1)
+        : undefined;
+    const planReviewState = {
+        ownerConfirmed: ownerConfirmedPlan,
+        suppressed: suppressedPlan,
+        ...(latestAssumedPlanFile === undefined ? {} : { latestAssumedFile: latestAssumedPlanFile }),
+    };
     const unconfirmedItems = workflow === "ship"
-        ? input.decisionFiles.flatMap((rel) => decisionItems(read, rel)
-            .filter((i) => i.assumed && !(i.n === 1 && suppressedPlan.has(rel)))
-            .map((i) => ({ rel, item: i })))
+        ? input.decisionFiles.flatMap((rel) => {
+            const hadAssumed = new Set(decisionRows(read, rel)
+                .filter((r) => r.type === "decision-answer" && r.assumed === true)
+                .map((r) => Number(r.q)));
+            return decisionItems(read, rel)
+                .filter((i) => (i.assumed || (hadAssumed.has(i.n) && !isOwnerAccepted(i))) &&
+                !(i.n === 1 && suppressedPlan.has(rel)))
+                .map((i) => ({ rel, item: i }));
+        })
         : [];
     if (unconfirmedItems.length > 0)
         concerns.push(`shipped with ${unconfirmedItems.length} assumed item(s) the owner did not confirm`);
@@ -635,7 +693,7 @@ export function buildSummary(input) {
         : [];
     const taken = [
         ...planReviewLines,
-        ...choices.map((r) => choiceLine(r, workflow, read)),
+        ...choices.map((r) => choiceLine(r, workflow, read, planReviewState)),
         ...agentLines,
         ...unlinkedLines,
         ...legacy,
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index f3516a8fe..7d018dc83 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -763,3 +763,4 @@
 {"schema":3,"ts":1797337430254,"firstTs":1797301794011,"updates":2,"kind":"deferral","key":"1188-guardrails-hard-deny-owner-answer-in-managed-run","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["#1188","#1153","#260",".bkit/core/hooks/guardrails-tiers.js","1143-decisions-apply-by-owner-hard-deny-only-in-managed-run","docs/plans/202612/logs/1188-engine-enforce-manager/plan-v2-reviewed.md § Out of Scope","docs/plans/202612/1153-may-answer-each-plan.md § Out of Scope"],"type":"issue","category":"security","severity":"LOW","reason":"scope-declared","summary":"Hard-denying bkit status row --type=owner-answer --field=by=owner in managed-run guardrails hooks is out of #1153 zero-runtime-code policy scope and belongs in #260 WS-7.","description":"Original deferral from #1188 pointed this .bkit/core/hooks/guardrails-tiers.js hard-deny evaluation at #1153. Because #1153 introduces zero hook or runtime code and explicitly defers all managed-run guardrails-tier additions to #260 WS-7 and #1073, re-pointing this deferral keeps it tracked after #1153 closes.","remediation":"Evaluate and add any managed-run guardrails hard-deny rule for bkit status row --type=owner-answer --field=by=owner in .bkit/core/hooks/guardrails-tiers.js when implementing #260 WS-7.","status":"OPEN"}
 {"schema":3,"ts":1797384624694,"firstTs":1797384624694,"updates":1,"kind":"deferral","key":"909-build-ignores-plan-challenge-low-bkit-core-workflows-bkit-build-md-599-b305a6b1","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["909-build-ignores-plan"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`bkit-build.md` Step 4 sub-step 5 runs `counters max` and `counters derive` in one bash block while both print `value`, making `Hold value as DECISION.` ambiguous when `build.plan.maxAttempts != 1`","description":"LOW build challenge finding at .bkit/core/workflows/bkit-build.md:599: `bkit-build.md` Step 4 sub-step 5 runs `counters max` and `counters derive` in one bash block while both print `value`, making `Hold value as DECISION.` ambiguous when `build.plan.maxAttempts != 1`. Done when: `.bkit/core/workflows/bkit-build.md` Step 4 sub-step 5 separates `counters max --point=build.plan` from `counters derive --step=build-decision --position=next` (or binds `DECISION` explicitly to `counters derive`'s `value`) with host mirrors, `.bkit/instructions.md`, render snapshots, and text ceilings synced so `plans summary` always names the exact decision file Decision Pause creates (`.bkit/core/.bkit/cli.md`).","source":".bkit/core/workflows/bkit-build.md:599","status":"OPEN"}
 {"schema":3,"ts":1797384624696,"firstTs":1797384624696,"updates":1,"kind":"deferral","key":"909-build-ignores-plan-challenge-low-bkit-core-engine-commands-workflow-plans-ts-568-92740147","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["909-build-ignores-plan"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Cross-feature `--decision-file` outside `--status`'s log directory can borrow another feature's owner review in `bkit plans summary`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:568: Cross-feature `--decision-file` outside `--status`'s log directory can borrow another feature's owner review in `bkit plans summary`. Done when: `plans summary` (`plans.ts:567-569`) only adds `--decision-file` to `decisionSet` when it sits inside `--status`'s own `logDir` (or refuses a cross-directory `--decision-file` with `EXIT.USAGE`), and `hasOwnerPlanReview` (`open-decision.ts:1193`) does not fall back to another directory's `status.jsonl` when `statusRel` is absent, preventing another feature's `PLAN_REVIEW` row from marking an unreviewed feature as `reviewed: true`","source":".bkit/core/engine/commands/workflow/plans.ts:568","status":"OPEN"}
+{"schema":3,"ts":1797412213001,"firstTs":1797412213001,"updates":1,"kind":"deferral","key":"909-build-ignores-plan-challenge-low-bkit-core-engine-commands-workflow-plans-ts-478-e6e0cf3b","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["909-build-ignores-plan"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`pendingPlanReviews` / `bkit plans unreviewed` invoked from a repository subdirectory sets `primary = ctx.cwd` instead of the checkout's git top-level, misclassifying the main checkout as an external worktree (`worktree !== null`)","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:478: `pendingPlanReviews` / `bkit plans unreviewed` invoked from a repository subdirectory sets `primary = ctx.cwd` instead of the checkout's git top-level, misclassifying the main checkout as an external worktree (`worktree !== null`). Done when: `activeRoots` (`.bkit/core/engine/commands/workflow/plans.ts:477-495`, called by `plans unreviewed` at `plans.ts:780`) resolves `primary` from `git rev-parse --show-toplevel` on `root` (falling back to `root` outside git) so running `bkit plans unreviewed` from any subdirectory of a checkout reports `worktree: null` for the current checkout (`.bkit/core/.bkit/cli.md`).","source":".bkit/core/engine/commands/workflow/plans.ts:478","status":"OPEN"}
