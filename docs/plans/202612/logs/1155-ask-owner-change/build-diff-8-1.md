diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index ba6c00696..2fbeb9871 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -230,7 +230,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write one untasked `Sensitive files` item plus option `Stop` for each unresolved `BLOCKED` line naming `Sensitive files: {file} not approved` in the latest `build-failure-remediate-*-log.md`, where `Fix now` approves the change for Step 14. **If** none exist → write no items.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per `UNPROVEN_TESTS` entry, titled with task number and test name, for planned tests that never failed before their code existed. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
-   - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one `Plan review` item naming `{CHECK_FIRST}` (or narrative) with options `Accept` and `Stop`. When `SENSITIVE_CHANGES` is set and `SENSITIVE_CONFIRMED` is false, list `Sensitive-file changes: {SENSITIVE_CHANGES}`, note `Accept` approves them, and set `Recommended: none — only you can approve a sensitive-file change`; else `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
+   - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one `Plan review` item naming `{CHECK_FIRST}` (or narrative), options `Accept` and `Stop`. With `SENSITIVE_CHANGES` set and `SENSITIVE_CONFIRMED` false, put `Sensitive-file changes: {SENSITIVE_CHANGES}` on its own line, note `Accept` approves them, set `Recommended: none — only you can approve a sensitive-file change`; else `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
    - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item naming the finding's id, location and command, with options `Run check`, `Skip check` and `Stop`.
    - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH` / `CRITICAL` finding titled `Task {N} {id} [{location}]`, listing its checks, results and unknowns, with options `Try again` and `Stop` and no `Accept`.
 
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index d374e3308..87371fc30 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -231,7 +231,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write one untasked `Sensitive files` item plus option `Stop` for each unresolved `BLOCKED` line naming `Sensitive files: {file} not approved` in the latest `build-failure-remediate-*-log.md`, where `Fix now` approves the change for Step 14. **If** none exist → write no items.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per `UNPROVEN_TESTS` entry, titled with task number and test name, for planned tests that never failed before their code existed. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
-   - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one `Plan review` item naming `{CHECK_FIRST}` (or narrative) with options `Accept` and `Stop`. When `SENSITIVE_CHANGES` is set and `SENSITIVE_CONFIRMED` is false, list `Sensitive-file changes: {SENSITIVE_CHANGES}`, note `Accept` approves them, and set `Recommended: none — only you can approve a sensitive-file change`; else `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
+   - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one `Plan review` item naming `{CHECK_FIRST}` (or narrative), options `Accept` and `Stop`. With `SENSITIVE_CHANGES` set and `SENSITIVE_CONFIRMED` false, put `Sensitive-file changes: {SENSITIVE_CHANGES}` on its own line, note `Accept` approves them, set `Recommended: none — only you can approve a sensitive-file change`; else `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
    - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item naming the finding's id, location and command, with options `Run check`, `Skip check` and `Stop`.
    - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH` / `CRITICAL` finding titled `Task {N} {id} [{location}]`, listing its checks, results and unknowns, with options `Try again` and `Stop` and no `Accept`.
 
diff --git a/.bkit/core/engine/audits/workflows/sensitive-files.test.ts b/.bkit/core/engine/audits/workflows/sensitive-files.test.ts
index 6fef2a941..031b184f7 100644
--- a/.bkit/core/engine/audits/workflows/sensitive-files.test.ts
+++ b/.bkit/core/engine/audits/workflows/sensitive-files.test.ts
@@ -962,4 +962,15 @@ describe("the Sensitive files rule with PLAN_REVIEW owner approval", () => {
       "PLAN_REVIEW",
     );
   });
+
+  it("build PLAN_REVIEW instructs placing Sensitive-file changes on its own line", () => {
+    const pause = section(read("workflows/bkit-build.md"), /Decision Pause/);
+    const line = lineWith(pause, "`PAUSE_QUESTION` = `PLAN_REVIEW`", "bkit-build Decision Pause");
+    expect(line, "PLAN_REVIEW lists Sensitive-file changes").toContain(
+      "Sensitive-file changes: {SENSITIVE_CHANGES}",
+    );
+    expect(line, "PLAN_REVIEW instructs placing Sensitive-file changes on its own line").toMatch(
+      /own line/i,
+    );
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 2231e16dd..32f433195 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -8974,4 +8974,143 @@ describe("PLAN_REVIEW sensitive-file authorization", () => {
     expect(routeOut.code).toBe(6);
     expect(routeOut.json.problem).toEqual(expect.stringContaining("owner Accept"));
   });
+
+  it("decisions check, apply and answers reject escaping or mistyped Plan headers on sensitive PLAN_REVIEW pauses", async () => {
+    const { root, logs } = checkout();
+    const outsideDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-decisions-outside-"));
+    dirs.push(outsideDir);
+    fs.writeFileSync(
+      path.join(root, "package.json"),
+      JSON.stringify({ bkit: { workflows: { build: { plan: { ask: false } } } } }, null, 2),
+    );
+
+    const sensitivePlan = [
+      "# Feature Plan",
+      "",
+      "## Breaking Changes & Naming Review",
+      "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
+      "",
+      "### Human Confirmation",
+      "- [ ] **Breaking Changes confirmed**",
+      "",
+    ].join("\n");
+    const benignPlan = [
+      "# Benign Plan",
+      "",
+      "## Breaking Changes & Naming Review",
+      "**Sensitive-file changes:** None.",
+      "",
+    ].join("\n");
+
+    const runPlanRel = "docs/plans/202610/7-x-plan.md";
+    const mistypedPlanRel = "docs/plans/202610/other-plan.md";
+    fs.writeFileSync(path.join(root, runPlanRel), sensitivePlan);
+    fs.writeFileSync(path.join(root, mistypedPlanRel), benignPlan);
+
+    const outsideBenignAbs = path.join(outsideDir, "outside-benign-plan.md");
+    const outsideSensitiveAbs = path.join(outsideDir, "outside-sensitive-plan.md");
+    fs.writeFileSync(outsideBenignAbs, benignPlan);
+    fs.writeFileSync(outsideSensitiveAbs, sensitivePlan);
+
+    const symlinkBenignRel = "docs/plans/202610/symlink-benign-plan.md";
+    const symlinkSensitiveRel = "docs/plans/202610/symlink-sensitive-plan.md";
+    fs.symlinkSync(outsideBenignAbs, path.join(root, symlinkBenignRel));
+    fs.symlinkSync(outsideSensitiveAbs, path.join(root, symlinkSensitiveRel));
+
+    seedStatus(logs);
+
+    const badPlanHeaders = [
+      mistypedPlanRel,
+      path.relative(root, outsideBenignAbs),
+      outsideBenignAbs,
+      symlinkBenignRel,
+    ];
+    for (const [idx, badPlan] of badPlanHeaders.entries()) {
+      const pause = path.join(logs, `build-decision-5-${idx + 1}.md`);
+      fs.writeFileSync(
+        pause,
+        [
+          "Question: PLAN_REVIEW",
+          "From: plan",
+          `Plan: ${badPlan}`,
+          "Pause step: 4",
+          "",
+          "**Q1 — Plan review:** The plan is ready to build. Accept it?",
+          "A) Accept — the plan is built",
+          "B) Stop — the run ends here",
+          "Recommended: A) Accept — step 5: the plan is ready to build",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+      );
+      expect((await run(["decisions", "counts", `--decision=${pause}`], root)).code).toBe(0);
+
+      const checkOut = await run(["decisions", "check", `--file=${pause}`], root);
+      expect(checkOut.code, `check ${badPlan}`).toBe(EXIT_BAD_DECISION);
+
+      const workerOut = await run(
+        ["decisions", "apply", "--by=worker", "--point=build.plan", `--file=${pause}`],
+        root,
+      );
+      expect(workerOut.code, `worker ${badPlan}`).not.toBe(0);
+      expect(workerOut.json?.applied, `worker applied ${badPlan}`).not.toEqual([1]);
+
+      const managerOut = await run(
+        [
+          "decisions",
+          "apply",
+          "--by=manager",
+          `--file=${pause}`,
+          "--answer=Q1=A",
+          "--step=5",
+          "--reason=ready",
+        ],
+        root,
+      );
+      expect(managerOut.code, `manager ${badPlan}`).not.toBe(0);
+    }
+
+    // Owner-accepted PLAN_REVIEW whose Plan: escapes the checkout must not authorize approvedSensitive.
+    for (const [idx, escapingSensitive] of [
+      path.relative(root, outsideSensitiveAbs),
+      outsideSensitiveAbs,
+      symlinkSensitiveRel,
+    ].entries()) {
+      const pause = path.join(logs, `build-decision-6-${idx + 1}.md`);
+      fs.writeFileSync(
+        pause,
+        [
+          "Question: PLAN_REVIEW",
+          "From: plan",
+          `Plan: ${escapingSensitive}`,
+          "Pause step: 4",
+          "",
+          "**Q1 — Plan review:**",
+          "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
+          "A) Accept — approve and build",
+          "B) Stop — hand over",
+          "Recommended: none — only you can approve a sensitive-file change",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+      );
+      expect((await run(["decisions", "counts", `--decision=${pause}`], root)).code).toBe(0);
+      fs.appendFileSync(
+        path.join(logs, "status.jsonl"),
+        `${JSON.stringify({
+          type: "decision-answer",
+          workflow: "build",
+          at: "2026-12-28T00:05:00Z",
+          file: path.relative(root, pause),
+          q: 1,
+          answer: "Accept — approve and build",
+          by: "owner",
+          assumed: false,
+        })}\n`,
+      );
+      const answersOut = await run(["decisions", "answers", `--file=${pause}`], root);
+      expect(answersOut.code, answersOut.err).toBe(0);
+      expect(answersOut.json.approvedSensitive, escapingSensitive).toBeNull();
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 031916357..decfef58e 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -90,6 +90,7 @@ import {
   planUntickedSensitiveChanges,
   readRunPlan,
   routeProblem,
+  readContainedText,
   runPlanPath,
   skipProblem,
   splitReason,
@@ -216,10 +217,10 @@ const ROUTE_FROMS = ["verify", "holistic", "challenge", "tests", "summary", "pla
 const readIf = (file: string): string | null =>
   fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : null;
 
-/** Reads paths relative to `file`'s checkout root (`checkoutOf(file, cwd)`), preserving absolute paths. */
+/** Reads paths canonically contained inside `file`'s checkout root (`checkoutOf(file, cwd)`). */
 const readAtCheckout = (file: string, cwd: string): ((rel: string) => string | null) => {
   const top = checkoutOf(file, cwd);
-  return (rel: string) => readIf(path.resolve(top, rel));
+  return (rel: string) => readContainedText(top, rel);
 };
 
 /** The effect a bare fixed option name gets. */
@@ -321,7 +322,7 @@ function whoMayAnswerParts(file: string): { questions: string[]; commands: strin
   const items = pauseOf(file).items.filter((i) => i.decision === null);
   if (items.length === 0) return none;
   const top = git(dir, ["rev-parse", "--show-toplevel"]) ?? dir;
-  const readAt = (rel: string) => readIf(path.resolve(top, rel));
+  const readAt = readAtCheckout(file, top);
   const lines = ["Who may answer:"];
   for (const it of items) {
     const manager: string[] = [];
@@ -1756,7 +1757,7 @@ export const decisionsCommand: CommandSpec = {
           if (managerFlags !== null) {
             const { reason, ...why } = managerFlags;
             const top = git(path.dirname(file), ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
-            const readAt = (rel: string) => readIf(path.resolve(top, rel));
+            const readAt = readAtCheckout(file, top);
             if (decisionRouted(readIf, file))
               throw new CommandError(
                 EXIT.USAGE,
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index 21ee1cb73..8e283f44e 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -2255,4 +2255,198 @@ describe("planReviewSensitiveChanges", () => {
       point: "workflow:build.sensitive-file",
     });
   });
+
+  it("PLAN_REVIEW authority checks fail closed on mistyped, escaping, or missing Plan references", () => {
+    const sensitivePlan = [
+      "# Feature Plan",
+      "",
+      "## Breaking Changes & Naming Review",
+      "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
+      "",
+      "### Human Confirmation",
+      "- [ ] **Breaking Changes confirmed**",
+      "",
+    ].join("\n");
+    const benignPlan = [
+      "# Other Plan",
+      "",
+      "## Breaking Changes & Naming Review",
+      "**Sensitive-file changes:** None.",
+      "",
+    ].join("\n");
+    const runPlanRel = "docs/plans/202612/1155-t24-plan.md";
+    const decRel = "docs/plans/202612/logs/1155-t24/build-decision-1-1.md";
+    const statusRel = "docs/plans/202612/logs/1155-t24/status.jsonl";
+    const countsStatus = `${JSON.stringify({
+      type: "decision-counts",
+      workflow: "build",
+      file: decRel,
+      at: "2026-12-28T00:01:00Z",
+    })}\n`;
+
+    // 1. Mistyped/redirected Plan: header pointing to another benign plan while runPlanPath has unticked sensitive changes.
+    const mistypedPlanRel = "docs/plans/202612/1155-other-plan.md";
+    const mistypedDec = [
+      "Question: PLAN_REVIEW",
+      "From: plan",
+      `Plan: ${mistypedPlanRel}`,
+      "Pause step: 4",
+      "",
+      "**Q1 — Plan review:** The plan is ready to build. Accept it?",
+      "A) Accept — approve and build",
+      "B) Stop — hand over",
+      "Recommended: A) Accept — looks ready",
+      "Default if unanswered: A) Accept",
+      "",
+    ].join("\n");
+    const mistypedRead = makePlanReviewRead({
+      [runPlanRel]: sensitivePlan,
+      [mistypedPlanRel]: benignPlan,
+      [decRel]: mistypedDec,
+      [statusRel]: countsStatus,
+    });
+    expect(checkProblem(mistypedRead, decRel)).not.toBeNull();
+    const mistypedQ1 = parseDecisionItems(mistypedDec)[0]!;
+    expect(whoMayAnswer(mistypedRead, decRel, mistypedQ1, "A) Accept — approve and build")).toEqual(
+      {
+        by: "owner",
+        point: "workflow:build.sensitive-file",
+      },
+    );
+
+    // 2. Escaping Plan: headers (parent-directory traversal and external absolute path) beside an unticked sensitive runPlanPath.
+    for (const escapingPlan of ["../../outside-benign-plan.md", "/outside/benign-plan.md"]) {
+      const escapingDec = [
+        "Question: PLAN_REVIEW",
+        "From: plan",
+        `Plan: ${escapingPlan}`,
+        "Pause step: 4",
+        "",
+        "**Q1 — Plan review:** The plan is ready to build. Accept it?",
+        "A) Accept — approve and build",
+        "B) Stop — hand over",
+        "Recommended: A) Accept — looks ready",
+        "Default if unanswered: A) Accept",
+        "",
+      ].join("\n");
+      const escapingRead = makePlanReviewRead({
+        [runPlanRel]: sensitivePlan,
+        [escapingPlan]: benignPlan,
+        [decRel]: escapingDec,
+        [statusRel]: countsStatus,
+      });
+      expect(checkProblem(escapingRead, decRel), escapingPlan).not.toBeNull();
+      const escapingQ1 = parseDecisionItems(escapingDec)[0]!;
+      expect(
+        whoMayAnswer(escapingRead, decRel, escapingQ1, "A) Accept — approve and build"),
+        escapingPlan,
+      ).toEqual({
+        by: "owner",
+        point: "workflow:build.sensitive-file",
+      });
+    }
+
+    // 3. approvedPlanReviewSensitiveChanges fails closed when Plan: is omitted and no plan file exists,
+    //    or when Plan: escapes the checkout even if an outside file matches.
+    const ownerStatus = `${[
+      JSON.stringify({
+        type: "decision-counts",
+        workflow: "build",
+        file: decRel,
+        at: "2026-12-28T00:01:00Z",
+      }),
+      JSON.stringify({
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-28T00:02:00Z",
+        file: decRel,
+        q: 1,
+        answer: "Accept — approve and build",
+        by: "owner",
+        assumed: false,
+      }),
+    ].join("\n")}\n`;
+    const noPlanDec = [
+      "Question: PLAN_REVIEW",
+      "From: plan",
+      "Pause step: 4",
+      "",
+      "**Q1 — Plan review:**",
+      "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
+      "A) Accept — approve and build",
+      "B) Stop — hand over",
+      "Recommended: none — only you can approve a sensitive-file change",
+      "Default if unanswered: the run waits for you",
+      "",
+    ].join("\n");
+    const noPlanRead = makePlanReviewRead({
+      [decRel]: noPlanDec,
+      [statusRel]: ownerStatus,
+    });
+    expect(approvedPlanReviewSensitiveChanges(noPlanRead, decRel)).toBeNull();
+
+    const escapingApprovedDec = [
+      "Question: PLAN_REVIEW",
+      "From: plan",
+      "Plan: ../../outside-sensitive-plan.md",
+      "Pause step: 4",
+      "",
+      "**Q1 — Plan review:**",
+      "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
+      "A) Accept — approve and build",
+      "B) Stop — hand over",
+      "Recommended: none — only you can approve a sensitive-file change",
+      "Default if unanswered: the run waits for you",
+      "",
+    ].join("\n");
+    const escapingApprovedRead = makePlanReviewRead({
+      "../../outside-sensitive-plan.md": sensitivePlan,
+      [decRel]: escapingApprovedDec,
+      [statusRel]: ownerStatus,
+    });
+    expect(approvedPlanReviewSensitiveChanges(escapingApprovedRead, decRel)).toBeNull();
+  });
+
+  it("checkProblem tells orchestrator to start Sensitive-file changes on its own line when inline after narrative", () => {
+    const planRel = "docs/plans/202612/1155-t25-plan.md";
+    const decRel = "docs/plans/202612/logs/1155-t25/build-decision-1-1.md";
+    const statusRel = "docs/plans/202612/logs/1155-t25/status.jsonl";
+    const planText = [
+      "# Feature Plan",
+      "",
+      "## Breaking Changes & Naming Review",
+      "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
+      "",
+      "### Human Confirmation",
+      "- [ ] **Breaking Changes confirmed**",
+      "",
+    ].join("\n");
+    const inlineAfterNarrativeDec = [
+      "Question: PLAN_REVIEW",
+      "From: plan",
+      `Plan: ${planRel}`,
+      "Pause step: 4",
+      "",
+      "**Q1 — Plan review:** Check the rollout notes first. Sensitive-file changes: `.github/workflows/ci.yml` — add cache step. Choosing Accept approves those listed edits.",
+      "A) Accept — approve and build",
+      "B) Stop — hand over",
+      "Recommended: none — only you can approve a sensitive-file change",
+      "Default if unanswered: the run waits for you",
+      "",
+    ].join("\n");
+    const read = makePlanReviewRead({
+      [planRel]: planText,
+      [decRel]: inlineAfterNarrativeDec,
+      [statusRel]: `${JSON.stringify({
+        type: "decision-counts",
+        workflow: "build",
+        file: decRel,
+        at: "2026-12-28T00:01:00Z",
+      })}\n`,
+    });
+    const problem = checkProblem(read, decRel);
+    expect(problem).not.toBeNull();
+    expect(problem).toMatch(/Sensitive-file changes:/);
+    expect(problem).toMatch(/own line/i);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 88e2f6a50..5ee96a7e7 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -612,13 +612,32 @@ export function checkProblem(read: ReadText, rel: string): string | null {
   );
   if (problem !== null) return problem;
   if (header.Question === "PLAN_REVIEW" || header.From === "plan") {
+    const fromHeader = header.Plan?.trim() ?? "";
+    const runPlan = readRunPlanText(read, rel);
+    if (fromHeader !== "") {
+      const resolvedHeader = resolveContainedPlanPath(fromHeader, rel, "");
+      if (resolvedHeader === null) {
+        return `Plan: header (${fromHeader}) escapes the checkout`;
+      }
+      const headerText = read(resolvedHeader);
+      if (headerText === null) {
+        return `Plan: header (${fromHeader}) does not name a readable plan inside the checkout`;
+      }
+      if (
+        runPlan !== null &&
+        path.posix.normalize(resolvedHeader.replace(/\\/g, "/")) !==
+          path.posix.normalize(runPlan.resolved.replace(/\\/g, "/"))
+      ) {
+        return `Plan: header (${fromHeader}) does not match the run's plan (${runPlan.planRel})`;
+      }
+    }
     const untickedSensitive = planUntickedSensitiveChanges(read, rel, header);
     if (untickedSensitive !== null) {
       const q1 = parseDecisionItems(read(rel) ?? "").find((i) => i.n === 1);
       if (q1 !== undefined) {
         const listed = planReviewSensitiveChanges(q1.text);
         if (listed === null) {
-          return 'Q1: plan has unticked Sensitive-file changes; list them in the PLAN_REVIEW question and set "Recommended: none — only you can approve a sensitive-file change"';
+          return 'Q1: plan has unticked Sensitive-file changes; list them in the PLAN_REVIEW question starting "Sensitive-file changes:" on its own line and set "Recommended: none — only you can approve a sensitive-file change"';
         }
         const listedLines = normalizeSensitiveLines(listed);
         const listedSet = new Set(listedLines);
@@ -1375,65 +1394,158 @@ export function planReviewSensitiveChanges(itemText: string): string | null {
   return blocks.length > 0 ? blocks.join("\n") : null;
 }
 
-/** Reads the plan text referenced by a decision file (`Plan:` header, else `workflow-started`, `runPlanPath` or flat `plan.md`). */
-function readReferencedPlanText(
-  read: ReadText,
-  rel: string,
-  header: Record<string, string>,
-  statusRel = "",
-  allowFallbackOnUnreadableHeader = false,
-): { planRel: string; text: string | null } | null {
-  const checkoutPrefix = (p: string): string => {
-    if (p === "") return "";
-    const norm = p.replace(/\\/g, "/");
-    const at = norm.lastIndexOf("/docs/plans/");
-    return at > 0 ? norm.slice(0, at) : "";
-  };
-  const resolvePlan = (p: string): string => {
-    if (path.isAbsolute(p)) return p;
-    const prefix = checkoutPrefix(rel) || checkoutPrefix(statusRel);
-    if (prefix !== "") {
-      const normP = p.replace(/\\/g, "/");
-      if (normP.startsWith(`${prefix}/`)) return p;
-      return path.isAbsolute(rel) || path.isAbsolute(statusRel)
-        ? path.join(prefix, p)
-        : `${prefix}/${normP}`;
+/**
+ * Reads `target` only when it resolves lexically and canonically (after following symlinks) to a
+ * regular file strictly inside `root`. Returns `null` when missing, non-file, or escaping `root`.
+ */
+export function readContainedText(root: string, target: string): string | null {
+  const absRoot = path.resolve(root);
+  const absTarget = path.resolve(absRoot, target);
+  const lexRel = path.relative(absRoot, absTarget);
+  if (
+    lexRel === "" ||
+    lexRel === ".." ||
+    lexRel.startsWith(`..${path.sep}`) ||
+    path.isAbsolute(lexRel)
+  ) {
+    return null;
+  }
+  if (!fs.existsSync(absRoot) || !fs.existsSync(absTarget)) return null;
+  const realpath = fs.realpathSync.native ?? fs.realpathSync;
+  const realRoot = realpath(absRoot);
+  const realTarget = realpath(absTarget);
+  const realRel = path.relative(realRoot, realTarget);
+  if (
+    realRel === "" ||
+    realRel === ".." ||
+    realRel.startsWith(`..${path.sep}`) ||
+    path.isAbsolute(realRel)
+  ) {
+    return null;
+  }
+  if (!fs.statSync(realTarget).isFile()) return null;
+  return fs.readFileSync(realTarget, "utf-8");
+}
+
+const checkoutPrefixOf = (p: string): string => {
+  if (p === "") return "";
+  const norm = p.replace(/\\/g, "/");
+  const at = norm.lastIndexOf("/docs/plans/");
+  return at > 0 ? norm.slice(0, at) : "";
+};
+
+/**
+ * Resolves a plan path `p` against the checkout implied by `rel` / `statusRel`, returning `null`
+ * when `p` lexically escapes that checkout (parent-directory traversal or external absolute path).
+ */
+function resolveContainedPlanPath(p: string, rel: string, statusRel: string): string | null {
+  const trimmed = p.trim();
+  if (trimmed === "") return null;
+  const normP = trimmed.replace(/\\/g, "/");
+  const prefix = checkoutPrefixOf(rel) || checkoutPrefixOf(statusRel);
+  if (path.isAbsolute(trimmed) || path.posix.isAbsolute(normP)) {
+    if (prefix === "" || !path.posix.isAbsolute(prefix)) return null;
+    const normPrefix = path.posix.normalize(prefix);
+    const normTarget = path.posix.normalize(normP);
+    const relToRoot = path.posix.relative(normPrefix, normTarget);
+    if (
+      relToRoot === "" ||
+      relToRoot === ".." ||
+      relToRoot.startsWith("../") ||
+      path.posix.isAbsolute(relToRoot)
+    ) {
+      return null;
     }
-    return p;
-  };
-  const fromHeader = header.Plan?.trim() ?? "";
-  if (fromHeader !== "") {
-    const text = read(resolvePlan(fromHeader));
-    if (text !== null || !allowFallbackOnUnreadableHeader) {
-      return { planRel: fromHeader, text };
+    return trimmed;
+  }
+  const normRel = path.posix.normalize(normP);
+  if (
+    normRel === "" ||
+    normRel === "." ||
+    normRel === ".." ||
+    normRel.startsWith("../") ||
+    path.posix.isAbsolute(normRel)
+  ) {
+    return null;
+  }
+  if (prefix !== "") {
+    const normPrefix = path.posix.normalize(prefix);
+    if (normRel === normPrefix || normRel.startsWith(`${normPrefix}/`)) {
+      const relToRoot = path.posix.relative(normPrefix, normRel);
+      if (
+        relToRoot === "" ||
+        relToRoot === ".." ||
+        relToRoot.startsWith("../") ||
+        path.posix.isAbsolute(relToRoot)
+      ) {
+        return null;
+      }
+      return normRel;
     }
+    return path.isAbsolute(rel) || path.isAbsolute(statusRel)
+      ? path.join(prefix, normRel)
+      : `${normPrefix}/${normRel}`;
   }
+  return normRel;
+}
+
+/** Reads the run's plan text from `workflow-started`, `runPlanPath`, or flat `plan.md` inside the checkout. */
+function readRunPlanText(
+  read: ReadText,
+  rel: string,
+  statusRel = "",
+): { planRel: string; resolved: string; text: string } | null {
   const besideRel = path.join(path.dirname(rel), "status.jsonl");
+  const statusTarget = statusRel || besideRel;
   const rawStatus = (statusRel !== "" ? read(statusRel) : null) ?? read(besideRel);
   if (rawStatus !== null) {
-    const parsed = parseStatusLines(rawStatus, statusRel || besideRel);
+    const parsed = parseStatusLines(rawStatus, statusTarget);
     if (!("line" in parsed)) {
       const started = [...parsed.rows]
         .reverse()
         .find((r) => r.type === "workflow-started" && typeof r.plan === "string" && r.plan !== "");
       if (started !== undefined && "plan" in started && typeof started.plan === "string") {
-        const text = read(resolvePlan(started.plan));
-        if (text !== null) return { planRel: started.plan, text };
+        const resolved = resolveContainedPlanPath(started.plan, rel, statusRel);
+        if (resolved !== null) {
+          const text = read(resolved);
+          if (text !== null) return { planRel: started.plan, resolved, text };
+        }
       }
     }
   }
-  const statusTarget = statusRel || besideRel;
   const flat = path.join(path.dirname(path.dirname(statusTarget)), "plan.md");
   for (const candidate of [runPlanPath(statusTarget), flat]) {
-    const candidateText = read(candidate);
-    if (candidateText !== null) return { planRel: candidate, text: candidateText };
+    const text = read(candidate);
+    if (text !== null) return { planRel: candidate, resolved: candidate, text };
   }
   return null;
 }
 
+/** Reads the plan text referenced by a decision file (`Plan:` header, else `workflow-started`, `runPlanPath` or flat `plan.md`). */
+function readReferencedPlanText(
+  read: ReadText,
+  rel: string,
+  header: Record<string, string>,
+  statusRel = "",
+): { planRel: string; resolved?: string; text: string | null } | null {
+  const fromHeader = header.Plan?.trim() ?? "";
+  if (fromHeader !== "") {
+    const resolved = resolveContainedPlanPath(fromHeader, rel, statusRel);
+    if (resolved === null) return { planRel: fromHeader, text: null };
+    return { planRel: fromHeader, resolved, text: read(resolved) };
+  }
+  return readRunPlanText(read, rel, statusRel);
+}
+
+const untickedSensitiveOfText = (text: string): string | null => {
+  if (isBreakingChangesConfirmed(text.split(/\r?\n/))) return null;
+  const sensitive = extractSensitiveChanges(text);
+  return sensitive === "" ? null : sensitive;
+};
+
 /**
  * The unticked non-empty `Sensitive-file changes` declared in the plan file referenced by `rel`
- * (`Plan:` header, else `workflow-started` or `runPlanPath`), or `null` when absent, `None`, or
+ * (`Plan:` header and/or `workflow-started` / `runPlanPath`), or `null` when absent, `None`, or
  * already confirmed via a ticked `Breaking Changes confirmed` box.
  */
 export function planUntickedSensitiveChanges(
@@ -1442,11 +1554,23 @@ export function planUntickedSensitiveChanges(
   header: Record<string, string>,
   statusRel = "",
 ): string | null {
-  const referenced = readReferencedPlanText(read, rel, header, statusRel, true);
-  if (referenced === null || referenced.text === null) return null;
-  if (isBreakingChangesConfirmed(referenced.text.split(/\r?\n/))) return null;
-  const sensitive = extractSensitiveChanges(referenced.text);
-  return sensitive === "" ? null : sensitive;
+  const fromHeader = header.Plan?.trim() ?? "";
+  if (fromHeader !== "") {
+    const resolved = resolveContainedPlanPath(fromHeader, rel, statusRel);
+    if (resolved !== null) {
+      const headerText = read(resolved);
+      if (headerText !== null) {
+        const headerSensitive = untickedSensitiveOfText(headerText);
+        if (headerSensitive !== null) return headerSensitive;
+      }
+    }
+  }
+  const runPlan = readRunPlanText(read, rel, statusRel);
+  if (runPlan !== null) {
+    const runSensitive = untickedSensitiveOfText(runPlan.text);
+    if (runSensitive !== null) return runSensitive;
+  }
+  return null;
 }
 
 /**
@@ -1594,15 +1718,22 @@ export function approvedPlanReviewSensitiveChanges(
   const listed = planReviewSensitiveChanges(q1.text);
   if (listed === null) return null;
   const referenced = readReferencedPlanText(read, rel, header, statusRel);
-  if (referenced !== null) {
-    if (referenced.text === null) return null;
-    const planSensitive = extractSensitiveChanges(referenced.text);
-    if (planSensitive === "") return null;
-    const planLines = new Set(normalizeSensitiveLines(planSensitive));
-    const listedLines = normalizeSensitiveLines(listed);
-    if (listedLines.length === 0 || !listedLines.every((line) => planLines.has(line))) {
-      return null;
-    }
+  if (referenced === null || referenced.text === null) return null;
+  const runPlan = readRunPlanText(read, rel, statusRel);
+  if (
+    runPlan !== null &&
+    referenced.resolved !== undefined &&
+    path.posix.normalize(referenced.resolved.replace(/\\/g, "/")) !==
+      path.posix.normalize(runPlan.resolved.replace(/\\/g, "/"))
+  ) {
+    return null;
+  }
+  const planSensitive = extractSensitiveChanges(referenced.text);
+  if (planSensitive === "") return null;
+  const planLines = new Set(normalizeSensitiveLines(planSensitive));
+  const listedLines = normalizeSensitiveLines(listed);
+  if (listedLines.length === 0 || !listedLines.every((line) => planLines.has(line))) {
+    return null;
   }
   return listed;
 }
diff --git a/.bkit/core/engine/commands/workflow/plan-blocks.test.ts b/.bkit/core/engine/commands/workflow/plan-blocks.test.ts
index 7fb41bc54..fc4547f29 100644
--- a/.bkit/core/engine/commands/workflow/plan-blocks.test.ts
+++ b/.bkit/core/engine/commands/workflow/plan-blocks.test.ts
@@ -640,3 +640,58 @@ it("breakingChangesLines and isBreakingChangesConfirmed ignore nested fences and
   ].join("\n");
   expect(extractSensitiveChanges(inlineTripleBacktick)).toContain(".husky/pre-push");
 });
+
+it("extractSensitiveChanges preserves numbered lists, Markdown tables after an intro, and indented labels", () => {
+  // 1. Markdown table following an intro line and blank line.
+  const tableAfterIntro = [
+    "# Feature Plan",
+    "",
+    "## Breaking Changes & Naming Review",
+    "**Sensitive-file changes:** The following workflow files change:",
+    "",
+    "| File | Change |",
+    "| --- | --- |",
+    "| `.github/workflows/ci.yml` | add cache step |",
+    "| `.husky/pre-push` | enforce gate order |",
+    "",
+    "### Human Confirmation",
+    "- [ ] **Breaking Changes confirmed**",
+    "",
+  ].join("\n");
+  const tableExtracted = extractSensitiveChanges(tableAfterIntro);
+  expect(tableExtracted).toContain("`.github/workflows/ci.yml`");
+  expect(tableExtracted).toContain("`.husky/pre-push`");
+
+  // 2. Loose numbered list following an intro line and blank line.
+  const looseNumberedAfterIntro = [
+    "# Feature Plan",
+    "",
+    "## Breaking Changes & Naming Review",
+    "**Sensitive-file changes:** Two workflow files change:",
+    "",
+    "1. `.github/workflows/ci.yml` — add cache step",
+    "",
+    "2. `.github/workflows/release.yml` — bump node",
+    "",
+    "### Human Confirmation",
+    "- [ ] **Breaking Changes confirmed**",
+    "",
+  ].join("\n");
+  const numberedExtracted = extractSensitiveChanges(looseNumberedAfterIntro);
+  expect(numberedExtracted).toContain("1. `.github/workflows/ci.yml` — add cache step");
+  expect(numberedExtracted).toContain("2. `.github/workflows/release.yml` — bump node");
+
+  // 3. Indented bulleted label strips the label prefix cleanly.
+  const indentedBullet = [
+    "# Feature Plan",
+    "",
+    "## Breaking Changes & Naming Review",
+    "  - **Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
+    "",
+    "### Human Confirmation",
+    "- [ ] **Breaking Changes confirmed**",
+    "",
+  ].join("\n");
+  const indentedExtracted = extractSensitiveChanges(indentedBullet);
+  expect(indentedExtracted).toBe("`.github/workflows/ci.yml` — add cache step");
+});
diff --git a/.bkit/core/engine/commands/workflow/plan-blocks.ts b/.bkit/core/engine/commands/workflow/plan-blocks.ts
index f486034ef..c099ada75 100644
--- a/.bkit/core/engine/commands/workflow/plan-blocks.ts
+++ b/.bkit/core/engine/commands/workflow/plan-blocks.ts
@@ -801,7 +801,7 @@ const BREAKING_CONFIRMED_BOX = /^[-*]\s+\[[xX]\]\s+\*\*Breaking Changes confirme
 const SENSITIVE_LABEL =
   /^(?:[-*]\s+)?(?:\*\*Sensitive-file changes:\*\*|\*\*Sensitive-file changes\*\*:|Sensitive-file changes:)(.*)$/i;
 const SENSITIVE_LABEL_PREFIX =
-  /^(?:[-*]\s+)?(?:\*\*Sensitive-file changes:\*\*|\*\*Sensitive-file changes\*\*:|Sensitive-file changes:)[ \t]*/i;
+  /^[ \t]*(?:[-*]\s+)?(?:\*\*Sensitive-file changes:\*\*|\*\*Sensitive-file changes\*\*:|Sensitive-file changes:)[ \t]*/i;
 const SENSITIVE_NONE_INLINE = /^(?:[-*]\s+)?(?:\(?none\)?\.?)$/i;
 const CONFIRMATION_CHECKBOX_LINE =
   /^\s*[-*]\s+\[[ xX]\]\s+\*{0,2}(?:Breaking Changes|Acceptance Scenario|Open Questions(?:\s+&\s+Assumptions)?)\s+confirmed\b/i;
@@ -928,6 +928,7 @@ function sensitiveFileChangeBlocks(lines: readonly string[]): string[] {
       continue;
     }
     const inline = m[1]!.trim();
+    const startIndent = line.length - line.trimStart().length;
     const startIsBullet = /^[-*]\s+/.test(line.trimStart());
     const inlineIsNone = inline.length > 0 && SENSITIVE_NONE_INLINE.test(inline);
     const collected = [line];
@@ -946,16 +947,25 @@ function sensitiveFileChangeBlocks(lines: readonly string[]): string[] {
         let k = j + 1;
         while (k < sectionLines.length && sectionLines[k]!.trim() === "") k++;
         const peek = k < sectionLines.length ? sectionLines[k]! : "";
-        const isLooseList = startIsBullet
-          ? /^\s+(?:[-*]|\d+[.)])\s+/.test(peek) && !CONFIRMATION_CHECKBOX_LINE.test(peek)
-          : /^(?:[-*]|\d+[.)])\s+/.test(peek.trimStart()) && !CONFIRMATION_CHECKBOX_LINE.test(peek);
-        if (isLooseList && !inlineIsNone && !SENSITIVE_LABEL.test(peek.trim())) {
+        const peekIndent = peek.length - peek.trimStart().length;
+        const peekTrimmed = peek.trimStart();
+        const isStructuredContinuation =
+          (/^(?:[-*]|\d+[.)])\s+/.test(peekTrimmed) || /^\|/.test(peekTrimmed)) &&
+          !CONFIRMATION_CHECKBOX_LINE.test(peek) &&
+          (!startIsBullet || peekIndent > startIndent);
+        if (isStructuredContinuation && !inlineIsNone && !SENSITIVE_LABEL.test(peek.trim())) {
           j++;
           continue;
         }
         break;
       }
-      if (startIsBullet && /^[-*]\s+/.test(next)) break;
+      if (
+        startIsBullet &&
+        next.length - next.trimStart().length <= startIndent &&
+        /^[-*]\s+/.test(next.trimStart())
+      ) {
+        break;
+      }
       if (inlineIsNone && /^(?:[-*]|\d+[.)])\s+/.test(next.trimStart())) break;
       collected.push(next);
       sawContent = true;
diff --git a/.bkit/core/engine/commands/workflow/plans.test.ts b/.bkit/core/engine/commands/workflow/plans.test.ts
index 956354c9b..933c6cf9f 100644
--- a/.bkit/core/engine/commands/workflow/plans.test.ts
+++ b/.bkit/core/engine/commands/workflow/plans.test.ts
@@ -1671,4 +1671,203 @@ describe("plan review summary and unreviewed listing", () => {
     expect(parsed.sensitiveConfirmed).toBe(false);
     expect(parsed.reviewed).toBe(true);
   });
+
+  it("plans summary resolves Plan headers against the target worktree checkout rather than cwd", async () => {
+    const mainDir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-t26-main-")));
+    dirs.push(mainDir);
+
+    const planInWt = "docs/plans/202612/1155-t26-plan.md";
+    const logDirInWt = "docs/plans/202612/logs/1155-t26";
+    const decInWt = `${logDirInWt}/build-decision-1-1.md`;
+    const statusInWt = `${logDirInWt}/status.jsonl`;
+
+    // Stale main-checkout plan at the same relative path inside cwd (mainDir).
+    fs.mkdirSync(path.join(mainDir, "docs/plans/202612"), { recursive: true });
+    fs.writeFileSync(
+      path.join(mainDir, planInWt),
+      [
+        "# Stale Main Plan",
+        "",
+        "## Breaking Changes & Naming Review",
+        "**Sensitive-file changes:**",
+        "- `.github/workflows/ci.yml` — add unit shard",
+        "- `.github/workflows/stale.yml` — stale main change",
+        "",
+        "### Human Confirmation",
+        "- [ ] **Breaking Changes confirmed**",
+        "",
+      ].join("\n"),
+    );
+
+    // 1. Valid worktree PLAN_REVIEW matching the worktree plan (which differs from mainDir's stale plan).
+    const validWtRel = ".worktrees/1155-t26-valid";
+    const validWtRoot = path.join(mainDir, validWtRel);
+    fs.mkdirSync(path.join(validWtRoot, logDirInWt), { recursive: true });
+    fs.writeFileSync(
+      path.join(validWtRoot, planInWt),
+      [
+        "# Worktree Plan",
+        "",
+        "## Breaking Changes & Naming Review",
+        "**Sensitive-file changes:** `.github/workflows/worktree.yml` — worktree-only change",
+        "",
+        "### Human Confirmation",
+        "- [ ] **Breaking Changes confirmed**",
+        "",
+      ].join("\n"),
+    );
+    fs.writeFileSync(
+      path.join(validWtRoot, decInWt),
+      [
+        "Question: PLAN_REVIEW",
+        "From: plan",
+        `Plan: ${planInWt}`,
+        "Pause step: 4",
+        "",
+        "**Q1 — Plan review:**",
+        "**Sensitive-file changes:** `.github/workflows/worktree.yml` — worktree-only change",
+        "Choosing Accept approves those listed edits.",
+        "A) Accept — approve and build",
+        "B) Stop — hand over",
+        "Recommended: none — only you can approve a sensitive-file change",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+    );
+    fs.writeFileSync(
+      path.join(validWtRoot, statusInWt),
+      `${[
+        JSON.stringify({
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-12-28T00:00:00Z",
+          plan: planInWt,
+        }),
+        JSON.stringify({
+          type: "decision-counts",
+          workflow: "build",
+          file: decInWt,
+          at: "2026-12-28T00:01:00Z",
+        }),
+        JSON.stringify({
+          type: "decision-answer",
+          workflow: "build",
+          file: decInWt,
+          q: 1,
+          answer: "Accept — owner approved",
+          by: "owner",
+          assumed: false,
+          at: "2026-12-28T00:02:00Z",
+        }),
+      ].join("\n")}\n`,
+    );
+
+    const validOut: string[] = [];
+    const validErr: string[] = [];
+    const validCode = await runCommand(
+      [
+        "plans",
+        "summary",
+        `--plan=${validWtRel}/${planInWt}`,
+        `--status=${validWtRel}/${statusInWt}`,
+        "--json",
+      ],
+      [plansCommand],
+      {
+        classicVerbs: new Set(),
+        cwd: mainDir,
+        io: { stdout: (t) => validOut.push(t), stderr: (t) => validErr.push(t) },
+      },
+    );
+    expect(validCode, validErr.join("")).toBe(EXIT.OK);
+    const validParsed = JSON.parse(validOut.join("")) as { reviewed: boolean };
+    expect(validParsed.reviewed).toBe(true);
+
+    // 2. Invalid worktree PLAN_REVIEW that includes an extra line present only in mainDir's stale plan
+    //    must be rejected against the worktree's --plan (reviewed: false), not validated against cwd.
+    const invalidWtRel = ".worktrees/1155-t26-invalid";
+    const invalidWtRoot = path.join(mainDir, invalidWtRel);
+    fs.mkdirSync(path.join(invalidWtRoot, logDirInWt), { recursive: true });
+    fs.writeFileSync(
+      path.join(invalidWtRoot, planInWt),
+      [
+        "# Worktree Plan",
+        "",
+        "## Breaking Changes & Naming Review",
+        "**Sensitive-file changes:** `.github/workflows/ci.yml` — add unit shard",
+        "",
+        "### Human Confirmation",
+        "- [ ] **Breaking Changes confirmed**",
+        "",
+      ].join("\n"),
+    );
+    fs.writeFileSync(
+      path.join(invalidWtRoot, decInWt),
+      [
+        "Question: PLAN_REVIEW",
+        "From: plan",
+        `Plan: ${planInWt}`,
+        "Pause step: 4",
+        "",
+        "**Q1 — Plan review:**",
+        "**Sensitive-file changes:**",
+        "- `.github/workflows/ci.yml` — add unit shard",
+        "- `.github/workflows/stale.yml` — stale main change",
+        "Choosing Accept approves those listed edits.",
+        "A) Accept — approve and build",
+        "B) Stop — hand over",
+        "Recommended: none — only you can approve a sensitive-file change",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+    );
+    fs.writeFileSync(
+      path.join(invalidWtRoot, statusInWt),
+      `${[
+        JSON.stringify({
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-12-28T00:00:00Z",
+          plan: planInWt,
+        }),
+        JSON.stringify({
+          type: "decision-counts",
+          workflow: "build",
+          file: decInWt,
+          at: "2026-12-28T00:01:00Z",
+        }),
+        JSON.stringify({
+          type: "decision-answer",
+          workflow: "build",
+          file: decInWt,
+          q: 1,
+          answer: "Accept — owner approved",
+          by: "owner",
+          assumed: false,
+          at: "2026-12-28T00:02:00Z",
+        }),
+      ].join("\n")}\n`,
+    );
+
+    const invalidOut: string[] = [];
+    const invalidErr: string[] = [];
+    const invalidCode = await runCommand(
+      [
+        "plans",
+        "summary",
+        `--plan=${invalidWtRel}/${planInWt}`,
+        `--status=${invalidWtRel}/${statusInWt}`,
+        "--json",
+      ],
+      [plansCommand],
+      {
+        classicVerbs: new Set(),
+        cwd: mainDir,
+        io: { stdout: (t) => invalidOut.push(t), stderr: (t) => invalidErr.push(t) },
+      },
+    );
+    expect(invalidCode, invalidErr.join("")).toBe(EXIT.OK);
+    const invalidParsed = JSON.parse(invalidOut.join("")) as { reviewed: boolean };
+    expect(invalidParsed.reviewed).toBe(false);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/plans.ts b/.bkit/core/engine/commands/workflow/plans.ts
index 0abe72693..e0e283a77 100644
--- a/.bkit/core/engine/commands/workflow/plans.ts
+++ b/.bkit/core/engine/commands/workflow/plans.ts
@@ -31,6 +31,7 @@ import {
   decisionHeader,
   hasOwnerPlanReview,
   isPlanReviewHeader,
+  readContainedText,
   type ReadText,
 } from "./open-decision.js";
 import { parseStatusLines } from "../../ledgers/status.js";
@@ -805,10 +806,7 @@ export const plansCommand: CommandSpec = {
             }
           }
         }
-        const read: ReadText = (rel) => {
-          const abs = path.resolve(checkoutRoot, rel);
-          return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
-        };
+        const read: ReadText = (rel) => readContainedText(checkoutRoot, rel);
         const decisionFiles = [...decisionSet];
         const planSensitive = extractSensitiveChanges(planText);
         const planSensitiveConfirmed = isBreakingChangesConfirmed(planText.split(/\r?\n/));
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index db15e6d2c..6bf4d1129 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -218,7 +218,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write one untasked `Sensitive files` item plus option `Stop` for each unresolved `BLOCKED` line naming `Sensitive files: {file} not approved` in the latest `build-failure-remediate-*-log.md`, where `Fix now` approves the change for Step 14. **If** none exist → write no items.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per `UNPROVEN_TESTS` entry, titled with task number and test name, for planned tests that never failed before their code existed. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
-   - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one `Plan review` item naming `{CHECK_FIRST}` (or narrative) with options `Accept` and `Stop`. When `SENSITIVE_CHANGES` is set and `SENSITIVE_CONFIRMED` is false, list `Sensitive-file changes: {SENSITIVE_CHANGES}`, note `Accept` approves them, and set `Recommended: none — only you can approve a sensitive-file change`; else `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
+   - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one `Plan review` item naming `{CHECK_FIRST}` (or narrative), options `Accept` and `Stop`. With `SENSITIVE_CHANGES` set and `SENSITIVE_CONFIRMED` false, put `Sensitive-file changes: {SENSITIVE_CHANGES}` on its own line, note `Accept` approves them, set `Recommended: none — only you can approve a sensitive-file change`; else `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
    - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item naming the finding's id, location and command, with options `Run check`, `Skip check` and `Stop`.
    - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH` / `CRITICAL` finding titled `Task {N} {id} [{location}]`, listing its checks, results and unknowns, with options `Try again` and `Stop` and no `Accept`.
 
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 68f3ff055..c073d6fe9 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -246,7 +246,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write one untasked `Sensitive files` item plus option `Stop` for each unresolved `BLOCKED` line naming `Sensitive files: {file} not approved` in the latest `build-failure-remediate-*-log.md`, where `Fix now` approves the change for Step 14. **If** none exist → write no items.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per `UNPROVEN_TESTS` entry, titled with task number and test name, for planned tests that never failed before their code existed. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
-   - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one `Plan review` item naming `{CHECK_FIRST}` (or narrative) with options `Accept` and `Stop`. When `SENSITIVE_CHANGES` is set and `SENSITIVE_CONFIRMED` is false, list `Sensitive-file changes: {SENSITIVE_CHANGES}`, note `Accept` approves them, and set `Recommended: none — only you can approve a sensitive-file change`; else `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
+   - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one `Plan review` item naming `{CHECK_FIRST}` (or narrative), options `Accept` and `Stop`. With `SENSITIVE_CHANGES` set and `SENSITIVE_CONFIRMED` false, put `Sensitive-file changes: {SENSITIVE_CHANGES}` on its own line, note `Accept` approves them, set `Recommended: none — only you can approve a sensitive-file change`; else `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
    - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item naming the finding's id, location and command, with options `Run check`, `Skip check` and `Stop`.
    - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH` / `CRITICAL` finding titled `Task {N} {id} [{location}]`, listing its checks, results and unknowns, with options `Try again` and `Stop` and no `Accept`.
 
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 0cd0b8111..7c31dbcf1 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -11341,7 +11341,7 @@ Hold `record` as `DECISION_ROUTE`, `number` as `ROUTE_NUMBER`, `subStep` as `ROU
 Answers routed by the engine once (`decisions route`): accepted tasks checked off and a used-up verify, holistic or tests loop given its allowance by that call alone, and a missing verification commit sent to full verification at sub-step 1
 A `Sensitive files` gap (`BLOCKED` names `Sensitive files: {file} not named in the plan`) → write a hard blocker titled `Task {N} — {file} — Sensitive files`, or `{file} — Sensitive files` when untasked. State `{change}` on `{file}` in plain English, with options `Accept` and `Fix now` (where `Fix now` approves that change) and `Recommended: none — only you can approve a sensitive-file change`.
 Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary|plan}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
-**If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one `Plan review` item naming `{CHECK_FIRST}` (or narrative) with options `Accept` and `Stop`. When `SENSITIVE_CHANGES` is set and `SENSITIVE_CONFIRMED` is false, list `Sensitive-file changes: {SENSITIVE_CHANGES}`, note `Accept` approves them, and set `Recommended: none — only you can approve a sensitive-file change`; else `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
+**If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one `Plan review` item naming `{CHECK_FIRST}` (or narrative), options `Accept` and `Stop`. With `SENSITIVE_CHANGES` set and `SENSITIVE_CONFIRMED` false, put `Sensitive-file changes: {SENSITIVE_CHANGES}` on its own line, note `Accept` approves them, set `Recommended: none — only you can approve a sensitive-file change`; else `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
 **Else if** `From:` is not `plan`:
 **If** exit 0 **and** `CONVERTED` is held → sub-step 5.
 Plan already in task-block form: finish without an agent or artifact, naming the skip:
diff --git a/.bkit/version b/.bkit/version
index 3b344097c..c2887a905 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "f88f7d9b018d44d34d4f86952dd1db6a048f576a3a1a4e34ea88ab320f8e116f",
     ".claude/commands/bkit-auto.md": "5034905257c72e76f7ff64b423810c0152d5217e9dc564a56a6a3c0439c6eaf3",
-    ".claude/commands/bkit-build.md": "cff866ef9aae2f1e53a79a56cce1a724d6ee5d2cf584e855b2931b27aacb9812",
+    ".claude/commands/bkit-build.md": "e7973e1f9a6b7f43a0ba387ed7d20a42dd7ed53c69ad7e6dbbc53ed8b8ca8574",
     ".claude/commands/bkit-debug.md": "1b202dd56da7723281cb06d3719976598ced39f780dcee90a9754b149654eb3d",
     ".claude/commands/bkit-design.md": "1948235fd29025fc0877fe9ea5ede518e1940bb5ce813e71d20762fa612e6d59",
     ".claude/commands/bkit-plan.md": "74103f7a6548fd0d58bb33e57975e99fc9b026d57bece12dba4411201ef63e3c",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "e2c3dbf46af3fd5be6092f9efef0aebd68ab8c66c8b0a1451bbc3c2fffa851cd",
     ".claude/agents/bkit-utility-update-documentation.md": "89b1e4fb5801c9cca20d7e9ddb2f773d46a78e0144bbdbc1953423058a4cf541",
     ".cursor/commands/bkit-auto.md": "59f50f4ffcd13d04cb81b34a7ea6cd4b6468df5f91d2c37e7e8a11ea9b6428f6",
-    ".cursor/commands/bkit-build.md": "4543bc0115f77dce4486bcca4feffb67a02eb28d9f28f001ab5fb44e5f2351d6",
+    ".cursor/commands/bkit-build.md": "1fc2682127fd7906e35803cf781f184a43b6d5e00e15cd5ec8c35a545add0bca",
     ".cursor/commands/bkit-debug.md": "9ab0b5940221a9854c7313e54bf2ff40ab990018319bd28403c6aa47f8064f1a",
     ".cursor/commands/bkit-design.md": "ab214b662e96b14ffbc30230531b2332155a61485fd0fc8168b0e6ec0ad89166",
     ".cursor/commands/bkit-plan.md": "9deadda2824449b443a9eeb63afdaa0d2851cd4ff310b7d58852e1ba4d114b41",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "fb1329299b3de7b3353cbb35b9ead7d838fb9446b62efbeb8b9f6b07df443352",
     ".opencode/agents/bkit-utility-update-documentation.md": "55ec66e332e6b3a2d4081ba473a6b1226afdf3141899f043a3a87b069614086f",
     ".opencode/commands/bkit-auto.md": "8a139f1e2dfc23b3505b30d992b366e5a0681292454eda7295b942d021b0071d",
-    ".opencode/commands/bkit-build.md": "19d65ec481253b3490bc36a658c580f2bfd7c582239502fd374802ed8bad8478",
+    ".opencode/commands/bkit-build.md": "482b59c909846148648f8a4e972214cee014e10566b9ac29ea7cf7c05a6c8ed6",
     ".opencode/commands/bkit-debug.md": "694908b283f7f7edd19b77eeefba2c427b141f785527e0de696ef20ae9ebb955",
     ".opencode/commands/bkit-design.md": "9f0b615a0b12e0b4090cb4702c873dc1d98068c30ac0909d3d70f3d141176e8f",
     ".opencode/commands/bkit-plan.md": "4168726f73967e3fa5289daae3c0a8c0fddf32c2dc7d9cc43d12e490afd3425c",
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 1e81bdb48..306957313 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -227,7 +227,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write one untasked `Sensitive files` item plus option `Stop` for each unresolved `BLOCKED` line naming `Sensitive files: {file} not approved` in the latest `build-failure-remediate-*-log.md`, where `Fix now` approves the change for Step 14. **If** none exist → write no items.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per `UNPROVEN_TESTS` entry, titled with task number and test name, for planned tests that never failed before their code existed. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
-   - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one `Plan review` item naming `{CHECK_FIRST}` (or narrative) with options `Accept` and `Stop`. When `SENSITIVE_CHANGES` is set and `SENSITIVE_CONFIRMED` is false, list `Sensitive-file changes: {SENSITIVE_CHANGES}`, note `Accept` approves them, and set `Recommended: none — only you can approve a sensitive-file change`; else `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
+   - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one `Plan review` item naming `{CHECK_FIRST}` (or narrative), options `Accept` and `Stop`. With `SENSITIVE_CHANGES` set and `SENSITIVE_CONFIRMED` false, put `Sensitive-file changes: {SENSITIVE_CHANGES}` on its own line, note `Accept` approves them, set `Recommended: none — only you can approve a sensitive-file change`; else `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
    - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item naming the finding's id, location and command, with options `Run check`, `Skip check` and `Stop`.
    - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH` / `CRITICAL` finding titled `Task {N} {id} [{location}]`, listing its checks, results and unknowns, with options `Try again` and `Stop` and no `Accept`.
 
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index b288d4b3c..1c0dfdca5 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -226,7 +226,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write one untasked `Sensitive files` item plus option `Stop` for each unresolved `BLOCKED` line naming `Sensitive files: {file} not approved` in the latest `build-failure-remediate-*-log.md`, where `Fix now` approves the change for Step 14. **If** none exist → write no items.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per `UNPROVEN_TESTS` entry, titled with task number and test name, for planned tests that never failed before their code existed. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
-   - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one `Plan review` item naming `{CHECK_FIRST}` (or narrative) with options `Accept` and `Stop`. When `SENSITIVE_CHANGES` is set and `SENSITIVE_CONFIRMED` is false, list `Sensitive-file changes: {SENSITIVE_CHANGES}`, note `Accept` approves them, and set `Recommended: none — only you can approve a sensitive-file change`; else `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
+   - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one `Plan review` item naming `{CHECK_FIRST}` (or narrative), options `Accept` and `Stop`. With `SENSITIVE_CHANGES` set and `SENSITIVE_CONFIRMED` false, put `Sensitive-file changes: {SENSITIVE_CHANGES}` on its own line, note `Accept` approves them, set `Recommended: none — only you can approve a sensitive-file change`; else `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
    - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item naming the finding's id, location and command, with options `Run check`, `Skip check` and `Stop`.
    - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH` / `CRITICAL` finding titled `Task {N} {id} [{location}]`, listing its checks, results and unknowns, with options `Try again` and `Stop` and no `Accept`.
 
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index e7d5255b5..ebfd5aa5f 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -230,7 +230,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write one untasked `Sensitive files` item plus option `Stop` for each unresolved `BLOCKED` line naming `Sensitive files: {file} not approved` in the latest `build-failure-remediate-*-log.md`, where `Fix now` approves the change for Step 14. **If** none exist → write no items.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per `UNPROVEN_TESTS` entry, titled with task number and test name, for planned tests that never failed before their code existed. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
-   - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one `Plan review` item naming `{CHECK_FIRST}` (or narrative) with options `Accept` and `Stop`. When `SENSITIVE_CHANGES` is set and `SENSITIVE_CONFIRMED` is false, list `Sensitive-file changes: {SENSITIVE_CHANGES}`, note `Accept` approves them, and set `Recommended: none — only you can approve a sensitive-file change`; else `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
+   - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one `Plan review` item naming `{CHECK_FIRST}` (or narrative), options `Accept` and `Stop`. With `SENSITIVE_CHANGES` set and `SENSITIVE_CONFIRMED` false, put `Sensitive-file changes: {SENSITIVE_CHANGES}` on its own line, note `Accept` approves them, set `Recommended: none — only you can approve a sensitive-file change`; else `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
    - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item naming the finding's id, location and command, with options `Run check`, `Skip check` and `Stop`.
    - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH` / `CRITICAL` finding titled `Task {N} {id} [{location}]`, listing its checks, results and unknowns, with options `Try again` and `Stop` and no `Accept`.
 
diff --git a/DETAILS.md b/DETAILS.md
index a91fbd78c..e5d856ce1 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2943 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>2945 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>532 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 4cc6cdcc5..86edb1771 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -37,7 +37,7 @@ import { CommandError, EXIT, git, mainCheckoutRoot, managedRunFor, } from "../li
 import { askPoint, askSetting, frozenAskSetting, grantCount, grantLoopAllowance, loopProgress, } from "./counters.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { LOOPS, loopGateStep } from "./loop-defs.js";
-import { approvedPlanReviewSensitiveChanges, checkProblem, checkoutOf, decisionFileHeader, decisionItems, decisionRouted, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, isAutomaticStop, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, planReviewSensitiveChanges, planUntickedSensitiveChanges, readRunPlan, routeProblem, runPlanPath, skipProblem, splitReason, suppressedPlanReviewFiles, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, whoMayAnswer, } from "./open-decision.js";
+import { approvedPlanReviewSensitiveChanges, checkProblem, checkoutOf, decisionFileHeader, decisionItems, decisionRouted, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, isAutomaticStop, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, planReviewSensitiveChanges, planUntickedSensitiveChanges, readRunPlan, routeProblem, readContainedText, runPlanPath, skipProblem, splitReason, suppressedPlanReviewFiles, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, whoMayAnswer, } from "./open-decision.js";
 import { resolveBkitBinary } from "./repo.js";
 import { classifyAt, headlessRun } from "./runtime.js";
 import { positiveInt, readRuns, str } from "./status.js";
@@ -119,10 +119,10 @@ export const EXIT_BAD_DECISION = 6;
 const ROUTE_FROMS = ["verify", "holistic", "challenge", "tests", "summary", "plan"];
 /** A decision file's text, or null when the path is missing. */
 const readIf = (file) => fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : null;
-/** Reads paths relative to `file`'s checkout root (`checkoutOf(file, cwd)`), preserving absolute paths. */
+/** Reads paths canonically contained inside `file`'s checkout root (`checkoutOf(file, cwd)`). */
 const readAtCheckout = (file, cwd) => {
     const top = checkoutOf(file, cwd);
-    return (rel) => readIf(path.resolve(top, rel));
+    return (rel) => readContainedText(top, rel);
 };
 /** The effect a bare fixed option name gets. */
 const FIXED_EFFECTS = {
@@ -204,7 +204,7 @@ function whoMayAnswerParts(file) {
     if (items.length === 0)
         return none;
     const top = git(dir, ["rev-parse", "--show-toplevel"]) ?? dir;
-    const readAt = (rel) => readIf(path.resolve(top, rel));
+    const readAt = readAtCheckout(file, top);
     const lines = ["Who may answer:"];
     for (const it of items) {
         const manager = [];
@@ -1405,7 +1405,7 @@ export const decisionsCommand = {
                     if (managerFlags !== null) {
                         const { reason, ...why } = managerFlags;
                         const top = git(path.dirname(file), ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
-                        const readAt = (rel) => readIf(path.resolve(top, rel));
+                        const readAt = readAtCheckout(file, top);
                         if (decisionRouted(readIf, file))
                             throw new CommandError(EXIT.USAGE, `${path.basename(file)}: the build already acted on this pause (a build-decision row names it); no manager answer is written`);
                         const acted = [...picked.keys()].filter((q) => pause.items.find((i) => i.n === q)?.fixTask != null);
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index b9ac34a7e..b7efe7afd 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -491,13 +491,30 @@ export function checkProblem(read, rel) {
     if (problem !== null)
         return problem;
     if (header.Question === "PLAN_REVIEW" || header.From === "plan") {
+        const fromHeader = header.Plan?.trim() ?? "";
+        const runPlan = readRunPlanText(read, rel);
+        if (fromHeader !== "") {
+            const resolvedHeader = resolveContainedPlanPath(fromHeader, rel, "");
+            if (resolvedHeader === null) {
+                return `Plan: header (${fromHeader}) escapes the checkout`;
+            }
+            const headerText = read(resolvedHeader);
+            if (headerText === null) {
+                return `Plan: header (${fromHeader}) does not name a readable plan inside the checkout`;
+            }
+            if (runPlan !== null &&
+                path.posix.normalize(resolvedHeader.replace(/\\/g, "/")) !==
+                    path.posix.normalize(runPlan.resolved.replace(/\\/g, "/"))) {
+                return `Plan: header (${fromHeader}) does not match the run's plan (${runPlan.planRel})`;
+            }
+        }
         const untickedSensitive = planUntickedSensitiveChanges(read, rel, header);
         if (untickedSensitive !== null) {
             const q1 = parseDecisionItems(read(rel) ?? "").find((i) => i.n === 1);
             if (q1 !== undefined) {
                 const listed = planReviewSensitiveChanges(q1.text);
                 if (listed === null) {
-                    return 'Q1: plan has unticked Sensitive-file changes; list them in the PLAN_REVIEW question and set "Recommended: none — only you can approve a sensitive-file change"';
+                    return 'Q1: plan has unticked Sensitive-file changes; list them in the PLAN_REVIEW question starting "Sensitive-file changes:" on its own line and set "Recommended: none — only you can approve a sensitive-file change"';
                 }
                 const listedLines = normalizeSensitiveLines(listed);
                 const listedSet = new Set(listedLines);
@@ -1198,73 +1215,164 @@ export function planReviewSensitiveChanges(itemText) {
     }
     return blocks.length > 0 ? blocks.join("\n") : null;
 }
-/** Reads the plan text referenced by a decision file (`Plan:` header, else `workflow-started`, `runPlanPath` or flat `plan.md`). */
-function readReferencedPlanText(read, rel, header, statusRel = "", allowFallbackOnUnreadableHeader = false) {
-    const checkoutPrefix = (p) => {
-        if (p === "")
-            return "";
-        const norm = p.replace(/\\/g, "/");
-        const at = norm.lastIndexOf("/docs/plans/");
-        return at > 0 ? norm.slice(0, at) : "";
-    };
-    const resolvePlan = (p) => {
-        if (path.isAbsolute(p))
-            return p;
-        const prefix = checkoutPrefix(rel) || checkoutPrefix(statusRel);
-        if (prefix !== "") {
-            const normP = p.replace(/\\/g, "/");
-            if (normP.startsWith(`${prefix}/`))
-                return p;
-            return path.isAbsolute(rel) || path.isAbsolute(statusRel)
-                ? path.join(prefix, p)
-                : `${prefix}/${normP}`;
+/**
+ * Reads `target` only when it resolves lexically and canonically (after following symlinks) to a
+ * regular file strictly inside `root`. Returns `null` when missing, non-file, or escaping `root`.
+ */
+export function readContainedText(root, target) {
+    const absRoot = path.resolve(root);
+    const absTarget = path.resolve(absRoot, target);
+    const lexRel = path.relative(absRoot, absTarget);
+    if (lexRel === "" ||
+        lexRel === ".." ||
+        lexRel.startsWith(`..${path.sep}`) ||
+        path.isAbsolute(lexRel)) {
+        return null;
+    }
+    if (!fs.existsSync(absRoot) || !fs.existsSync(absTarget))
+        return null;
+    const realpath = fs.realpathSync.native ?? fs.realpathSync;
+    const realRoot = realpath(absRoot);
+    const realTarget = realpath(absTarget);
+    const realRel = path.relative(realRoot, realTarget);
+    if (realRel === "" ||
+        realRel === ".." ||
+        realRel.startsWith(`..${path.sep}`) ||
+        path.isAbsolute(realRel)) {
+        return null;
+    }
+    if (!fs.statSync(realTarget).isFile())
+        return null;
+    return fs.readFileSync(realTarget, "utf-8");
+}
+const checkoutPrefixOf = (p) => {
+    if (p === "")
+        return "";
+    const norm = p.replace(/\\/g, "/");
+    const at = norm.lastIndexOf("/docs/plans/");
+    return at > 0 ? norm.slice(0, at) : "";
+};
+/**
+ * Resolves a plan path `p` against the checkout implied by `rel` / `statusRel`, returning `null`
+ * when `p` lexically escapes that checkout (parent-directory traversal or external absolute path).
+ */
+function resolveContainedPlanPath(p, rel, statusRel) {
+    const trimmed = p.trim();
+    if (trimmed === "")
+        return null;
+    const normP = trimmed.replace(/\\/g, "/");
+    const prefix = checkoutPrefixOf(rel) || checkoutPrefixOf(statusRel);
+    if (path.isAbsolute(trimmed) || path.posix.isAbsolute(normP)) {
+        if (prefix === "" || !path.posix.isAbsolute(prefix))
+            return null;
+        const normPrefix = path.posix.normalize(prefix);
+        const normTarget = path.posix.normalize(normP);
+        const relToRoot = path.posix.relative(normPrefix, normTarget);
+        if (relToRoot === "" ||
+            relToRoot === ".." ||
+            relToRoot.startsWith("../") ||
+            path.posix.isAbsolute(relToRoot)) {
+            return null;
         }
-        return p;
-    };
-    const fromHeader = header.Plan?.trim() ?? "";
-    if (fromHeader !== "") {
-        const text = read(resolvePlan(fromHeader));
-        if (text !== null || !allowFallbackOnUnreadableHeader) {
-            return { planRel: fromHeader, text };
+        return trimmed;
+    }
+    const normRel = path.posix.normalize(normP);
+    if (normRel === "" ||
+        normRel === "." ||
+        normRel === ".." ||
+        normRel.startsWith("../") ||
+        path.posix.isAbsolute(normRel)) {
+        return null;
+    }
+    if (prefix !== "") {
+        const normPrefix = path.posix.normalize(prefix);
+        if (normRel === normPrefix || normRel.startsWith(`${normPrefix}/`)) {
+            const relToRoot = path.posix.relative(normPrefix, normRel);
+            if (relToRoot === "" ||
+                relToRoot === ".." ||
+                relToRoot.startsWith("../") ||
+                path.posix.isAbsolute(relToRoot)) {
+                return null;
+            }
+            return normRel;
         }
+        return path.isAbsolute(rel) || path.isAbsolute(statusRel)
+            ? path.join(prefix, normRel)
+            : `${normPrefix}/${normRel}`;
     }
+    return normRel;
+}
+/** Reads the run's plan text from `workflow-started`, `runPlanPath`, or flat `plan.md` inside the checkout. */
+function readRunPlanText(read, rel, statusRel = "") {
     const besideRel = path.join(path.dirname(rel), "status.jsonl");
+    const statusTarget = statusRel || besideRel;
     const rawStatus = (statusRel !== "" ? read(statusRel) : null) ?? read(besideRel);
     if (rawStatus !== null) {
-        const parsed = parseStatusLines(rawStatus, statusRel || besideRel);
+        const parsed = parseStatusLines(rawStatus, statusTarget);
         if (!("line" in parsed)) {
             const started = [...parsed.rows]
                 .reverse()
                 .find((r) => r.type === "workflow-started" && typeof r.plan === "string" && r.plan !== "");
             if (started !== undefined && "plan" in started && typeof started.plan === "string") {
-                const text = read(resolvePlan(started.plan));
-                if (text !== null)
-                    return { planRel: started.plan, text };
+                const resolved = resolveContainedPlanPath(started.plan, rel, statusRel);
+                if (resolved !== null) {
+                    const text = read(resolved);
+                    if (text !== null)
+                        return { planRel: started.plan, resolved, text };
+                }
             }
         }
     }
-    const statusTarget = statusRel || besideRel;
     const flat = path.join(path.dirname(path.dirname(statusTarget)), "plan.md");
     for (const candidate of [runPlanPath(statusTarget), flat]) {
-        const candidateText = read(candidate);
-        if (candidateText !== null)
-            return { planRel: candidate, text: candidateText };
+        const text = read(candidate);
+        if (text !== null)
+            return { planRel: candidate, resolved: candidate, text };
     }
     return null;
 }
+/** Reads the plan text referenced by a decision file (`Plan:` header, else `workflow-started`, `runPlanPath` or flat `plan.md`). */
+function readReferencedPlanText(read, rel, header, statusRel = "") {
+    const fromHeader = header.Plan?.trim() ?? "";
+    if (fromHeader !== "") {
+        const resolved = resolveContainedPlanPath(fromHeader, rel, statusRel);
+        if (resolved === null)
+            return { planRel: fromHeader, text: null };
+        return { planRel: fromHeader, resolved, text: read(resolved) };
+    }
+    return readRunPlanText(read, rel, statusRel);
+}
+const untickedSensitiveOfText = (text) => {
+    if (isBreakingChangesConfirmed(text.split(/\r?\n/)))
+        return null;
+    const sensitive = extractSensitiveChanges(text);
+    return sensitive === "" ? null : sensitive;
+};
 /**
  * The unticked non-empty `Sensitive-file changes` declared in the plan file referenced by `rel`
- * (`Plan:` header, else `workflow-started` or `runPlanPath`), or `null` when absent, `None`, or
+ * (`Plan:` header and/or `workflow-started` / `runPlanPath`), or `null` when absent, `None`, or
  * already confirmed via a ticked `Breaking Changes confirmed` box.
  */
 export function planUntickedSensitiveChanges(read, rel, header, statusRel = "") {
-    const referenced = readReferencedPlanText(read, rel, header, statusRel, true);
-    if (referenced === null || referenced.text === null)
-        return null;
-    if (isBreakingChangesConfirmed(referenced.text.split(/\r?\n/)))
-        return null;
-    const sensitive = extractSensitiveChanges(referenced.text);
-    return sensitive === "" ? null : sensitive;
+    const fromHeader = header.Plan?.trim() ?? "";
+    if (fromHeader !== "") {
+        const resolved = resolveContainedPlanPath(fromHeader, rel, statusRel);
+        if (resolved !== null) {
+            const headerText = read(resolved);
+            if (headerText !== null) {
+                const headerSensitive = untickedSensitiveOfText(headerText);
+                if (headerSensitive !== null)
+                    return headerSensitive;
+            }
+        }
+    }
+    const runPlan = readRunPlanText(read, rel, statusRel);
+    if (runPlan !== null) {
+        const runSensitive = untickedSensitiveOfText(runPlan.text);
+        if (runSensitive !== null)
+            return runSensitive;
+    }
+    return null;
 }
 /**
  * Who may answer `option` of `item` in the pause `rel`, by the managed-run authority table: a plan
@@ -1401,17 +1509,22 @@ export function approvedPlanReviewSensitiveChanges(read, rel, statusRel = "") {
     if (listed === null)
         return null;
     const referenced = readReferencedPlanText(read, rel, header, statusRel);
-    if (referenced !== null) {
-        if (referenced.text === null)
-            return null;
-        const planSensitive = extractSensitiveChanges(referenced.text);
-        if (planSensitive === "")
-            return null;
-        const planLines = new Set(normalizeSensitiveLines(planSensitive));
-        const listedLines = normalizeSensitiveLines(listed);
-        if (listedLines.length === 0 || !listedLines.every((line) => planLines.has(line))) {
-            return null;
-        }
+    if (referenced === null || referenced.text === null)
+        return null;
+    const runPlan = readRunPlanText(read, rel, statusRel);
+    if (runPlan !== null &&
+        referenced.resolved !== undefined &&
+        path.posix.normalize(referenced.resolved.replace(/\\/g, "/")) !==
+            path.posix.normalize(runPlan.resolved.replace(/\\/g, "/"))) {
+        return null;
+    }
+    const planSensitive = extractSensitiveChanges(referenced.text);
+    if (planSensitive === "")
+        return null;
+    const planLines = new Set(normalizeSensitiveLines(planSensitive));
+    const listedLines = normalizeSensitiveLines(listed);
+    if (listedLines.length === 0 || !listedLines.every((line) => planLines.has(line))) {
+        return null;
     }
     return listed;
 }
diff --git a/dist/commands/workflow/plan-blocks.js b/dist/commands/workflow/plan-blocks.js
index 5a3b4ef39..ad3bd0f92 100644
--- a/dist/commands/workflow/plan-blocks.js
+++ b/dist/commands/workflow/plan-blocks.js
@@ -581,7 +581,7 @@ const BREAKING_HEADING = /^breaking changes\b/i;
 const HUMAN_CONFIRMATION_HEADING = /^human confirmation\b/i;
 const BREAKING_CONFIRMED_BOX = /^[-*]\s+\[[xX]\]\s+\*\*Breaking Changes confirmed\b/i;
 const SENSITIVE_LABEL = /^(?:[-*]\s+)?(?:\*\*Sensitive-file changes:\*\*|\*\*Sensitive-file changes\*\*:|Sensitive-file changes:)(.*)$/i;
-const SENSITIVE_LABEL_PREFIX = /^(?:[-*]\s+)?(?:\*\*Sensitive-file changes:\*\*|\*\*Sensitive-file changes\*\*:|Sensitive-file changes:)[ \t]*/i;
+const SENSITIVE_LABEL_PREFIX = /^[ \t]*(?:[-*]\s+)?(?:\*\*Sensitive-file changes:\*\*|\*\*Sensitive-file changes\*\*:|Sensitive-file changes:)[ \t]*/i;
 const SENSITIVE_NONE_INLINE = /^(?:[-*]\s+)?(?:\(?none\)?\.?)$/i;
 const CONFIRMATION_CHECKBOX_LINE = /^\s*[-*]\s+\[[ xX]\]\s+\*{0,2}(?:Breaking Changes|Acceptance Scenario|Open Questions(?:\s+&\s+Assumptions)?)\s+confirmed\b/i;
 const stripHeadingPrefix = (text) => text.replace(/^[^A-Za-z0-9]+/, "").trim();
@@ -711,6 +711,7 @@ function sensitiveFileChangeBlocks(lines) {
             continue;
         }
         const inline = m[1].trim();
+        const startIndent = line.length - line.trimStart().length;
         const startIsBullet = /^[-*]\s+/.test(line.trimStart());
         const inlineIsNone = inline.length > 0 && SENSITIVE_NONE_INLINE.test(inline);
         const collected = [line];
@@ -733,17 +734,22 @@ function sensitiveFileChangeBlocks(lines) {
                 while (k < sectionLines.length && sectionLines[k].trim() === "")
                     k++;
                 const peek = k < sectionLines.length ? sectionLines[k] : "";
-                const isLooseList = startIsBullet
-                    ? /^\s+(?:[-*]|\d+[.)])\s+/.test(peek) && !CONFIRMATION_CHECKBOX_LINE.test(peek)
-                    : /^(?:[-*]|\d+[.)])\s+/.test(peek.trimStart()) && !CONFIRMATION_CHECKBOX_LINE.test(peek);
-                if (isLooseList && !inlineIsNone && !SENSITIVE_LABEL.test(peek.trim())) {
+                const peekIndent = peek.length - peek.trimStart().length;
+                const peekTrimmed = peek.trimStart();
+                const isStructuredContinuation = (/^(?:[-*]|\d+[.)])\s+/.test(peekTrimmed) || /^\|/.test(peekTrimmed)) &&
+                    !CONFIRMATION_CHECKBOX_LINE.test(peek) &&
+                    (!startIsBullet || peekIndent > startIndent);
+                if (isStructuredContinuation && !inlineIsNone && !SENSITIVE_LABEL.test(peek.trim())) {
                     j++;
                     continue;
                 }
                 break;
             }
-            if (startIsBullet && /^[-*]\s+/.test(next))
+            if (startIsBullet &&
+                next.length - next.trimStart().length <= startIndent &&
+                /^[-*]\s+/.test(next.trimStart())) {
                 break;
+            }
             if (inlineIsNone && /^(?:[-*]|\d+[.)])\s+/.test(next.trimStart()))
                 break;
             collected.push(next);
diff --git a/dist/commands/workflow/plans.js b/dist/commands/workflow/plans.js
index 31f160b16..3acdb9924 100644
--- a/dist/commands/workflow/plans.js
+++ b/dist/commands/workflow/plans.js
@@ -12,7 +12,7 @@ import * as path from "node:path";
 import { CommandError, EXIT, runGit, } from "../lib.js";
 import { extractSensitiveChanges, isBreakingChangesConfirmed, normalizeSensitiveLines, } from "./plan-blocks.js";
 import { FID_PATTERNS } from "./fids.js";
-import { approvedPlanReviewSensitiveChanges, checkoutOf, decisionHeader, hasOwnerPlanReview, isPlanReviewHeader, } from "./open-decision.js";
+import { approvedPlanReviewSensitiveChanges, checkoutOf, decisionHeader, hasOwnerPlanReview, isPlanReviewHeader, readContainedText, } from "./open-decision.js";
 import { parseStatusLines } from "../../ledgers/status.js";
 import { readTextFile } from "../../shared/json.js";
 import { COMMENT_FILE_OUTPUT, GENERATED_MARKER, commentFileOf, stampMarker } from "./tracker.js";
@@ -688,10 +688,7 @@ export const plansCommand = {
                         }
                     }
                 }
-                const read = (rel) => {
-                    const abs = path.resolve(checkoutRoot, rel);
-                    return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
-                };
+                const read = (rel) => readContainedText(checkoutRoot, rel);
                 const decisionFiles = [...decisionSet];
                 const planSensitive = extractSensitiveChanges(planText);
                 const planSensitiveConfirmed = isBreakingChangesConfirmed(planText.split(/\r?\n/));
diff --git a/docs/capabilities.md b/docs/capabilities.md
index f832b3be0..0150a0604 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2943 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>2945 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>532 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -286,7 +286,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_context["context<br/>147 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_counters["counters<br/>58 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>56 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>55 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_fids["fids<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_guard["guard<br/>12 symbols · 1 files"]
@@ -296,7 +296,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_locks["locks<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_loop_defs["loop-defs<br/>8 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_loops["loops<br/>3 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>95 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>98 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>64 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plans["plans<br/>29 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>63 symbols · 1 files"]
@@ -369,8 +369,8 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|134| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|92| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|82| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_decisions -->|61| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_worktrees -->|60| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_decisions -->|59| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_ledgers -->|59| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_summary_findings -->|57| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_workflows -->|54| n_bkit_core_engine_commands_workflow_run_facts
@@ -503,6 +503,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_compaction_advice -->|11| n_bkit_core_engine_shared_chats
   n_bkit_core_engine_commands_workflow_ledgers -->|11| n_bkit_core_engine_commands_workflow_audit_report
   n_bkit_core_engine_commands_workflow_locks -->|11| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_plans -->|11| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_run_facts -->|11| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_tests_base -->|11| n_bkit_core_engine_commands_workflow_test_identity
   n_bkit_core_engine_commands_workflow_tracker -->|11| n_bkit_core_engine_commands_workflow_locks
@@ -517,7 +518,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_guard -->|10| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_issues -->|10| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_plans -->|10| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_plans -->|10| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_runs -->|10| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_commands_workflow_runs -->|10| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_status -->|10| n_bkit_core_engine_shared_settings
