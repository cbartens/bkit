diff --git a/.bkit/core/engine/commands/workflow/context.ts b/.bkit/core/engine/commands/workflow/context.ts
index ba96e7c94..2d292a9e8 100644
--- a/.bkit/core/engine/commands/workflow/context.ts
+++ b/.bkit/core/engine/commands/workflow/context.ts
@@ -349,11 +349,13 @@ function writeCandidateSection(file: string, text: string, heading: string, valu
   writeCandidateText(file, `${prefix}\n\n${block}\n`);
 }
 
-const FORBIDDEN_CANDIDATE_PATH_RE = /(?:^|\/)(?:\.env(?:\.|$)|bkit-cloud\.md$)|^\.git(?:\/|$)/;
+const FORBIDDEN_CANDIDATE_PATH_RE =
+  /(?:^|\/)(?:\.env(?:\.|$)|\.envrc(?:\.|$)|bkit-cloud\.md$)|^(?:\.git|harvest)(?:\/|$)/i;
 
 /**
  * Resolve `target` inside the canonical `cwd` root with no symlinked parent or leaf component
- * and no secret files (`.bkit/.env`, `bkit-cloud.md`, `.git/**`). Returns null on any violation.
+ * and no secret or consumer-data files (`.env`, `.env.*`, `.envrc`, `bkit-cloud.md`, `.git/**`,
+ * `harvest/**`, matched case-insensitively). Returns null on any violation.
  */
 export function resolveContainedCandidatePath(cwd: string, target: string): string | null {
   if (!target || target.includes("\0")) return null;
@@ -655,9 +657,23 @@ export function pendingCandidateFullReviews(
         step.status === "DONE" &&
         (step.step === "build-plan-verify" || step.step === "build-plan-verify-holistic"),
     )
-    .flatMap((step) => (Array.isArray(step.artifacts) ? step.artifacts : []))
-    .filter((item): item is string => typeof item === "string" && item.length > 0);
-  for (const sourceReport of verificationReports) {
+    .flatMap((step) =>
+      (Array.isArray(step.artifacts) ? step.artifacts : [])
+        .filter((item): item is string => typeof item === "string" && item.length > 0)
+        .map((sourceReport) => ({
+          sourceReport,
+          stepMode:
+            step.step === "build-plan-verify-holistic" ? ("holistic" as const) : ("group" as const),
+          stepGroup:
+            step.step === "build-plan-verify" &&
+            typeof step.group === "number" &&
+            Number.isSafeInteger(step.group) &&
+            step.group > 0
+              ? step.group
+              : null,
+        })),
+    );
+  for (const { sourceReport, stepMode, stepGroup } of verificationReports) {
     if (seen.has(sourceReport)) continue;
     seen.add(sourceReport);
     const sourceFile = resolveContainedCandidatePath(cwd, sourceReport);
@@ -709,16 +725,22 @@ export function pendingCandidateFullReviews(
       value.run === link.run
         ? { ...value, cwd }
         : null;
+    const fallbackMode = link.mode === "holistic" || link.mode === "group" ? link.mode : stepMode;
+    const mode = input?.mode ?? fallbackMode;
+    const fallbackGroup =
+      mode === "holistic"
+        ? null
+        : link.group !== undefined
+          ? typeof link.group === "number" && Number.isSafeInteger(link.group) && link.group > 0
+            ? link.group
+            : null
+          : stepGroup;
     pending.push({
       artifact,
       sourceReport,
       input,
-      group:
-        input?.group ??
-        (typeof link.group === "number" && Number.isSafeInteger(link.group) && link.group > 0
-          ? link.group
-          : null),
-      mode: input?.mode ?? (link.mode === "holistic" ? "holistic" : "group"),
+      group: input?.group ?? fallbackGroup,
+      mode,
       run: activeRun,
       plan: activePlan,
     });
@@ -901,6 +923,7 @@ function candidateObligation(value: unknown): value is CandidateObligation {
     typeof value.task === "number" &&
     value.task > 0 &&
     typeof value.revision === "string" &&
+    isGitObjectSha(value.revision) &&
     (value.source === undefined || typeof value.source === "string") &&
     (value.reason === undefined || typeof value.reason === "string") &&
     (value.group === undefined || typeof value.group === "number") &&
@@ -923,6 +946,7 @@ export function readCandidateCoverage(text: string): CandidateCoverage | null {
     typeof value.invocation !== "string" ||
     !value.invocation ||
     typeof value.plan !== "string" ||
+    !value.plan.trim() ||
     typeof value.planRevision !== "string" ||
     !isGitObjectSha(value.planRevision) ||
     typeof value.reviewedRevision !== "string" ||
@@ -1056,6 +1080,8 @@ export function candidateCompletionProblem(text: string): string | null {
     new Set(coverage.fresh.map((item) => item.task)).size !== coverage.fresh.length
   )
     return "partial, empty or duplicate review coverage cannot tick tasks or complete production verification";
+  if (coverage.fresh.some((item) => item.revision !== coverage.currentRevision))
+    return "stale fresh review coverage cannot tick tasks or complete production verification";
   return null;
 }
 
@@ -1347,12 +1373,14 @@ export function selectCandidateReview(
   const planSnapshots = validRevisions
     ? [
         ...new Set([
+          input.planRevision,
           ...(planCommits ?? "").split("\n").filter(Boolean),
           input.reviewedRevision,
           input.currentRevision,
         ]),
       ]
     : [];
+  const prevDone = new Map<number, boolean>(originalTasks.map((task) => [task.task, task.done]));
   for (const revision of planSnapshots) {
     const text = git(input.cwd, ["show", `${revision}:${input.plan}`]);
     const snapshot = parsePlanBlocks(text ?? "");
@@ -1366,6 +1394,7 @@ export function selectCandidateReview(
     }
     for (const task of originalTasks) {
       const next = snapshot.tasks.find((item) => item.task === task.task);
+      const wasDone = prevDone.get(task.task) ?? task.done;
       if (
         next === undefined ||
         next.group !== task.group ||
@@ -1375,12 +1404,15 @@ export function selectCandidateReview(
       ) {
         reasons.push(`intermediate earlier obligation changed for task ${task.task}`);
       }
-      if (next !== undefined && !next.done && task.done) {
+      if (next !== undefined && !next.done && wasDone) {
         reasons.push(`task ${task.task} unticked without backing`);
       }
-      if (next?.done && !task.done && !verifiedTasks.has(task.task)) {
+      if (next?.done && !wasDone && !verifiedTasks.has(task.task)) {
         reasons.push(`task ${task.task} tick lacks matching active-run evidence`);
       }
+      if (next !== undefined) {
+        prevDone.set(task.task, next.done);
+      }
     }
     if (
       candidatePlanRemainder(text, originalTasks) !==
diff --git a/.bkit/core/engine/commands/workflow/review.integration.test.ts b/.bkit/core/engine/commands/workflow/review.integration.test.ts
index c5565464a..a8dce9c29 100644
--- a/.bkit/core/engine/commands/workflow/review.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/review.integration.test.ts
@@ -3533,6 +3533,429 @@ describe("disabled candidate challenge round 2 findings (group 9)", () => {
   });
 });
 
+describe("disabled candidate challenge round 2 findings (group 11)", () => {
+  it("candidate path containment rejects case-varied secret files, envrc, and harvest paths", () => {
+    const { input } = candidateFixture();
+    write(".bkit/.env", "API_SECRET=top-secret-case-value\n");
+    write(".envrc", "export ENVRC_SECRET=envrc-secret-value\n");
+    write("harvest/consumers.md", "CONSUMER_PATH=/private/consumer-secret\n");
+    write(".bkit/bkit-cloud.md", "CLOUD_TOKEN=cloud-secret-value\n");
+
+    const forbiddenPaths = [
+      ".bkit/.ENV",
+      ".bkit/.Env.local",
+      ".ENV",
+      "BKIT-CLOUD.MD",
+      ".bkit/Bkit-Cloud.md",
+      ".GIT/config",
+      ".envrc",
+      ".ENVRC",
+      "sub/.envrc",
+      "harvest/consumers.md",
+      "HARVEST/Consumers.md",
+      "harvest/stats.jsonl",
+    ];
+    for (const target of forbiddenPaths) {
+      expect(candidateContext.resolveContainedCandidatePath(cwd, target), target).toBeNull();
+    }
+
+    const secretCases: Array<{ sourceReport: string; secret: string }> = [
+      { sourceReport: ".bkit/.ENV", secret: "top-secret-case-value" },
+      { sourceReport: ".envrc", secret: "envrc-secret-value" },
+      { sourceReport: "harvest/consumers.md", secret: "consumer-secret" },
+    ];
+    for (const { sourceReport, secret } of secretCases) {
+      const result = selectCandidateReview({ ...input, sourceReport });
+      expect(result.scope).toBe("full");
+      expect(result.reasons).toContain("uncontained or forbidden candidate path");
+      const artifactText = fs.readFileSync(path.join(cwd, CANDIDATE_CONTEXT), "utf-8");
+      expect(artifactText).not.toContain(secret);
+    }
+
+    for (const target of [".bkit/.ENV", ".envrc", "harvest/consumers.md"]) {
+      expect(() =>
+        persistCandidateFullReview({
+          ...input,
+          artifact: target,
+          reason: "forbidden overwrite",
+          requiredScope: "full",
+        }),
+      ).toThrow();
+      expect(() =>
+        candidateContext.clearCandidateFullReview(cwd, {
+          artifact: target,
+          sourceReport: CANDIDATE_SOURCE,
+          input: null,
+          group: 1,
+          mode: "group",
+          run: 1,
+          plan: CANDIDATE_PLAN,
+        }),
+      ).toThrow();
+    }
+    expect(fs.readFileSync(path.join(cwd, ".bkit/.env"), "utf-8")).toBe(
+      "API_SECRET=top-secret-case-value\n",
+    );
+    expect(fs.readFileSync(path.join(cwd, ".envrc"), "utf-8")).toBe(
+      "export ENVRC_SECRET=envrc-secret-value\n",
+    );
+    expect(fs.readFileSync(path.join(cwd, "harvest/consumers.md"), "utf-8")).toBe(
+      "CONSUMER_PATH=/private/consumer-secret\n",
+    );
+  });
+
+  it("uncertain handover preserves holistic or group scope and requires active-run plan and run match", () => {
+    const { input, reviewed } = candidateFixture();
+
+    const decoyPlan = "docs/plans/202612/decoy-plan-36.md";
+    write(
+      decoyPlan,
+      [
+        "# Decoy plan 36",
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
+    git("commit", "-q", "-m", "add decoy plan for task 36");
+    const head = git("rev-parse", "HEAD");
+
+    // Part 1: Truncated holistic handover must stay mode: "holistic" and not clear on a Group 1 report.
+    const holisticSource = `${LOG_DIR}/build-plan-verify-holistic-1.md`;
+    const originalSource = fs.readFileSync(path.join(cwd, CANDIDATE_SOURCE), "utf-8");
+    write(
+      holisticSource,
+      `${originalSource.trimEnd()}\n\n## Full Review Handover\n\n\`\`\`json\n{"mode": "holistic", "run": 1\n\`\`\`\n`,
+    );
+    writeStatusRows([
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-verify-holistic",
+        status: "DONE",
+        at: "2026-12-14T10:05:00Z",
+        attempt: 1,
+        parentSha: reviewed,
+        verdict: "FAIL",
+        failures: 1,
+        artifacts: [holisticSource],
+      },
+    ]);
+
+    const holisticPending = candidateContext.pendingCandidateFullReviews(cwd, STATUS);
+    expect(holisticPending).toHaveLength(1);
+    expect(holisticPending[0]!.input).toBeNull();
+    expect(holisticPending[0]!.mode).toBe("holistic");
+    expect(holisticPending[0]!.group).toBeNull();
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
+    const groupFinishOnHolistic = candidateFinish("build-plan-verify", CANDIDATE_DEST);
+    expect(groupFinishOnHolistic.status).not.toBe(0);
+    expect(candidateContext.pendingCandidateFullReviews(cwd, STATUS)).toHaveLength(1);
+
+    // Part 2: Uncertain holistic handover must reject a different plan in HEAD and a mismatched coverage.run.
+    write(
+      CANDIDATE_DEST,
+      reviewBody({
+        run: 1,
+        attempt: 2,
+        invocation: "decoy-holistic-2",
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
+    const decoyHolisticFinish = candidateFinish("build-plan-verify-holistic", CANDIDATE_DEST);
+    expect(decoyHolisticFinish.status).not.toBe(0);
+    expect(candidateContext.pendingCandidateFullReviews(cwd, STATUS)).toHaveLength(1);
+
+    write(
+      CANDIDATE_DEST,
+      reviewBody({
+        run: 2,
+        attempt: 2,
+        invocation: "wrong-run-holistic-2",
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
+    const wrongRunHolisticFinish = candidateFinish("build-plan-verify-holistic", CANDIDATE_DEST);
+    expect(wrongRunHolisticFinish.status).not.toBe(0);
+    expect(candidateContext.pendingCandidateFullReviews(cwd, STATUS)).toHaveLength(1);
+
+    // Part 3: Truncated Group 2 handover must preserve group: 2 from its owning step-done row.
+    const group2Source = `${LOG_DIR}/build-plan-verify-2-1.md`;
+    write(
+      group2Source,
+      `${originalSource.trimEnd()}\n\n## Full Review Handover\n\n\`\`\`json\n{"mode": "group", "group": 2\n\`\`\`\n`,
+    );
+    writeStatusRows([
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-verify",
+        status: "DONE",
+        at: "2026-12-14T10:05:00Z",
+        group: 2,
+        attempt: 1,
+        parentSha: reviewed,
+        verdict: "FAIL",
+        failures: 1,
+        artifacts: [group2Source],
+      },
+    ]);
+    const group2Pending = candidateContext.pendingCandidateFullReviews(cwd, STATUS);
+    expect(group2Pending).toHaveLength(1);
+    expect(group2Pending[0]!.input).toBeNull();
+    expect(group2Pending[0]!.mode).toBe("group");
+    expect(group2Pending[0]!.group).toBe(2);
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
+    const group1FinishOnGroup2 = candidateFinish("build-plan-verify", CANDIDATE_DEST);
+    expect(group1FinishOnGroup2.status).not.toBe(0);
+    expect(candidateContext.pendingCandidateFullReviews(cwd, STATUS)).toHaveLength(1);
+  });
+
+  it("production verification and task ticking refuse stale or non-SHA fresh revisions and empty plan in review coverage", () => {
+    const { input, reviewed, current } = candidateFixture();
+    expect(reviewed).not.toBe(current);
+
+    const staleFreshReport = reviewBody({
+      run: 1,
+      attempt: 2,
+      invocation: input.invocation,
+      plan: CANDIDATE_PLAN,
+      planRevision: input.planRevision,
+      reviewedRevision: reviewed,
+      currentRevision: current,
+      scope: "full",
+      observational: false,
+      fresh: [
+        { task: 1, revision: reviewed, source: CANDIDATE_DEST },
+        { task: 2, revision: current, source: CANDIDATE_DEST },
+      ],
+      retained: [],
+      unresolved: [],
+    });
+
+    const emptyFreshRevReport = reviewBody({
+      run: 1,
+      attempt: 2,
+      invocation: input.invocation,
+      plan: CANDIDATE_PLAN,
+      planRevision: input.planRevision,
+      reviewedRevision: reviewed,
+      currentRevision: current,
+      scope: "full",
+      observational: false,
+      fresh: [
+        { task: 1, revision: "", source: CANDIDATE_DEST },
+        { task: 2, revision: current, source: CANDIDATE_DEST },
+      ],
+      retained: [],
+      unresolved: [],
+    });
+
+    const emptyPlanReport = reviewBody({
+      run: 1,
+      attempt: 2,
+      invocation: input.invocation,
+      plan: "",
+      planRevision: input.planRevision,
+      reviewedRevision: reviewed,
+      currentRevision: current,
+      scope: "full",
+      observational: false,
+      fresh: [
+        { task: 1, revision: current, source: CANDIDATE_DEST },
+        { task: 2, revision: current, source: CANDIDATE_DEST },
+      ],
+      retained: [],
+      unresolved: [],
+    });
+
+    expect(candidateContext.readCandidateCoverage(emptyFreshRevReport)).toBeNull();
+    expect(candidateContext.readCandidateCoverage(emptyPlanReport)).toBeNull();
+
+    for (const [label, report] of [
+      ["stale fresh revision", staleFreshReport],
+      ["empty fresh revision", emptyFreshRevReport],
+      ["empty plan", emptyPlanReport],
+    ] as const) {
+      expect(candidateContext.candidateCompletionProblem(report), label).not.toBeNull();
+      write(CANDIDATE_DEST, report);
+      const finishRes = candidateFinish("build-plan-verify", CANDIDATE_DEST);
+      expect(finishRes.status, label).not.toBe(0);
+      const tickRes = bkit(
+        "tasks",
+        "tick",
+        `--plan=${CANDIDATE_PLAN}`,
+        "--group=1",
+        `--green=${CANDIDATE_DEST}`,
+      );
+      expect(tickRes.status, label).not.toBe(0);
+    }
+  });
+
+  it("selectCandidateReview rejects an intermediate tick followed by an unbacked untick in chronological order", () => {
+    const { input, reviewed } = candidateFixture();
+
+    // Start from a clean workflow-started row and run real `steps finish` to tick Task 1 [x].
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
+    git("add", CANDIDATE_PLAN, STATUS, CANDIDATE_SOURCE);
+    git("commit", "-q", "-m", "tick task 1 via real steps finish");
+
+    // Next commit unticks Task 1 back to [ ] without backing.
+    write(CANDIDATE_PLAN, candidatePlan(false));
+    git("add", CANDIDATE_PLAN);
+    git("commit", "-q", "-m", "untick task 1 back to unchecked");
+    const afterUntick = git("rev-parse", "HEAD");
+
+    const diffRes = bkit("context", "diff", `--base=${reviewed}`, `--artifact=${input.diff}`);
+    expect(diffRes.status, diffRes.stderr).toBe(0);
+
+    const result = selectCandidateReview({
+      ...input,
+      planRevision: reviewed,
+      reviewedRevision: reviewed,
+      currentRevision: afterUntick,
+    });
+    expect(result.scope).toBe("full");
+    expect(result.retained).toEqual([]);
+    expect(result.reasons.some((reason) => /untick/i.test(reason))).toBe(true);
+  });
+
+  it("steps finish enforces pending full review when invoked from a checkout subdirectory", () => {
+    const { input, current } = candidateFixture();
+    persistCandidateFullReview({
+      ...input,
+      reason: "obligations changed",
+      requiredScope: "full",
+    });
+    expect(candidateContext.pendingCandidateFullReviews(cwd, STATUS)).toHaveLength(1);
+
+    const subRes = spawnSync(
+      requireTsx(),
+      [
+        CLI,
+        "steps",
+        "finish",
+        "--step=build-group-gate",
+        `--file=../${STATUS}`,
+        "--workflow=build",
+        "--group=1",
+        "--attempt=2",
+        "--verdict=PASS",
+        "--field=scope=changed",
+        `--parent-sha=${current}`,
+        "--commit=none",
+        "--json",
+      ],
+      {
+        cwd: path.join(cwd, "src"),
+        env,
+        encoding: "utf-8",
+        timeout: BUDGET.testTimeout,
+      },
+    );
+    expect(subRes.status).not.toBe(0);
+    expect(subRes.stderr + subRes.stdout).toMatch(/pending full review/i);
+    expect(readStatusRows()).not.toEqual(
+      expect.arrayContaining([
+        expect.objectContaining({
+          type: "step-done",
+          step: "build-group-gate",
+          group: 1,
+          attempt: 2,
+        }),
+      ]),
+    );
+    expect(candidateContext.pendingCandidateFullReviews(cwd, STATUS)).toHaveLength(1);
+  });
+});
+
 beforeEach(() => {
   cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-review-int-")));
   env = {
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 4d6f058c8..68e636bcb 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -1726,7 +1726,8 @@ async function finish(ctx: RunContext): Promise<number> {
     }
   }
 
-  const pendingFull = workflow === "build" ? pendingCandidateFullReviews(ctx.cwd, file) : [];
+  const pendingRoot = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+  const pendingFull = workflow === "build" ? pendingCandidateFullReviews(pendingRoot, file) : [];
   const takeoverAllowedSteps = new Set([
     "build-plan-tests",
     "build-plan-tasks",
@@ -1746,7 +1747,14 @@ async function finish(ctx: RunContext): Promise<number> {
     const problems = artifacts
       .filter((artifact) => !isUrl(artifact))
       .map((artifact) =>
-        candidateFullCompletionProblem(ctx.cwd, pending, artifact, step, group, attempt),
+        candidateFullCompletionProblem(
+          pendingRoot,
+          pending,
+          path.resolve(ctx.cwd, artifact),
+          step,
+          group,
+          attempt,
+        ),
       );
     if (problems.includes(null)) {
       satisfiedPendingFull.push(pending);
@@ -2613,14 +2621,14 @@ async function finish(ctx: RunContext): Promise<number> {
   if (shouldClearPendingFull) {
     for (const pending of satisfiedPendingFull) {
       for (const rel of [pending.artifact, pending.sourceReport]) {
-        const abs = path.resolve(ctx.cwd, rel);
+        const abs = path.resolve(pendingRoot, rel);
         if (!clearedPendingBackups.has(abs) && fs.existsSync(abs)) {
           clearedPendingBackups.set(abs, fs.readFileSync(abs, "utf-8"));
         }
       }
     }
     try {
-      for (const pending of satisfiedPendingFull) clearCandidateFullReview(ctx.cwd, pending);
+      for (const pending of satisfiedPendingFull) clearCandidateFullReview(pendingRoot, pending);
     } catch (err) {
       restorePendingFull();
       throw err;
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index d281839d2..8617dd08d 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -447,3 +447,4 @@
 {"schema":3,"ts":1798381197223,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":40,"lastConfirmed":1798381197223}
 {"schema":3,"ts":1798381808261,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":22,"lastConfirmed":1798381808261}
 {"schema":3,"ts":1798382630189,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":41,"lastConfirmed":1798382630189}
+{"schema":3,"ts":1798385320264,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":42,"lastConfirmed":1798385320264}
diff --git a/dist/commands/workflow/context.js b/dist/commands/workflow/context.js
index 60b293553..4ccbb59d5 100644
--- a/dist/commands/workflow/context.js
+++ b/dist/commands/workflow/context.js
@@ -236,10 +236,11 @@ function writeCandidateSection(file, text, heading, value) {
         prefix = `${prefix}\n${openFence}`;
     writeCandidateText(file, `${prefix}\n\n${block}\n`);
 }
-const FORBIDDEN_CANDIDATE_PATH_RE = /(?:^|\/)(?:\.env(?:\.|$)|bkit-cloud\.md$)|^\.git(?:\/|$)/;
+const FORBIDDEN_CANDIDATE_PATH_RE = /(?:^|\/)(?:\.env(?:\.|$)|\.envrc(?:\.|$)|bkit-cloud\.md$)|^(?:\.git|harvest)(?:\/|$)/i;
 /**
  * Resolve `target` inside the canonical `cwd` root with no symlinked parent or leaf component
- * and no secret files (`.bkit/.env`, `bkit-cloud.md`, `.git/**`). Returns null on any violation.
+ * and no secret or consumer-data files (`.env`, `.env.*`, `.envrc`, `bkit-cloud.md`, `.git/**`,
+ * `harvest/**`, matched case-insensitively). Returns null on any violation.
  */
 export function resolveContainedCandidatePath(cwd, target) {
     if (!target || target.includes("\0"))
@@ -496,9 +497,19 @@ export function pendingCandidateFullReviews(cwd, status) {
     const verificationReports = active.steps
         .filter((step) => step.status === "DONE" &&
         (step.step === "build-plan-verify" || step.step === "build-plan-verify-holistic"))
-        .flatMap((step) => (Array.isArray(step.artifacts) ? step.artifacts : []))
-        .filter((item) => typeof item === "string" && item.length > 0);
-    for (const sourceReport of verificationReports) {
+        .flatMap((step) => (Array.isArray(step.artifacts) ? step.artifacts : [])
+        .filter((item) => typeof item === "string" && item.length > 0)
+        .map((sourceReport) => ({
+        sourceReport,
+        stepMode: step.step === "build-plan-verify-holistic" ? "holistic" : "group",
+        stepGroup: step.step === "build-plan-verify" &&
+            typeof step.group === "number" &&
+            Number.isSafeInteger(step.group) &&
+            step.group > 0
+            ? step.group
+            : null,
+    })));
+    for (const { sourceReport, stepMode, stepGroup } of verificationReports) {
         if (seen.has(sourceReport))
             continue;
         seen.add(sourceReport);
@@ -551,15 +562,21 @@ export function pendingCandidateFullReviews(cwd, status) {
             value.run === link.run
             ? { ...value, cwd }
             : null;
+        const fallbackMode = link.mode === "holistic" || link.mode === "group" ? link.mode : stepMode;
+        const mode = input?.mode ?? fallbackMode;
+        const fallbackGroup = mode === "holistic"
+            ? null
+            : link.group !== undefined
+                ? typeof link.group === "number" && Number.isSafeInteger(link.group) && link.group > 0
+                    ? link.group
+                    : null
+                : stepGroup;
         pending.push({
             artifact,
             sourceReport,
             input,
-            group: input?.group ??
-                (typeof link.group === "number" && Number.isSafeInteger(link.group) && link.group > 0
-                    ? link.group
-                    : null),
-            mode: input?.mode ?? (link.mode === "holistic" ? "holistic" : "group"),
+            group: input?.group ?? fallbackGroup,
+            mode,
             run: activeRun,
             plan: activePlan,
         });
@@ -698,6 +715,7 @@ function candidateObligation(value) {
         typeof value.task === "number" &&
         value.task > 0 &&
         typeof value.revision === "string" &&
+        isGitObjectSha(value.revision) &&
         (value.source === undefined || typeof value.source === "string") &&
         (value.reason === undefined || typeof value.reason === "string") &&
         (value.group === undefined || typeof value.group === "number") &&
@@ -718,6 +736,7 @@ export function readCandidateCoverage(text) {
         typeof value.invocation !== "string" ||
         !value.invocation ||
         typeof value.plan !== "string" ||
+        !value.plan.trim() ||
         typeof value.planRevision !== "string" ||
         !isGitObjectSha(value.planRevision) ||
         typeof value.reviewedRevision !== "string" ||
@@ -845,6 +864,8 @@ export function candidateCompletionProblem(text) {
         coverage.fresh.length === 0 ||
         new Set(coverage.fresh.map((item) => item.task)).size !== coverage.fresh.length)
         return "partial, empty or duplicate review coverage cannot tick tasks or complete production verification";
+    if (coverage.fresh.some((item) => item.revision !== coverage.currentRevision))
+        return "stale fresh review coverage cannot tick tasks or complete production verification";
     return null;
 }
 function candidateDecisionQuestionBlock(text, q) {
@@ -1093,12 +1114,14 @@ export function selectCandidateReview(input, log) {
     const planSnapshots = validRevisions
         ? [
             ...new Set([
+                input.planRevision,
                 ...(planCommits ?? "").split("\n").filter(Boolean),
                 input.reviewedRevision,
                 input.currentRevision,
             ]),
         ]
         : [];
+    const prevDone = new Map(originalTasks.map((task) => [task.task, task.done]));
     for (const revision of planSnapshots) {
         const text = git(input.cwd, ["show", `${revision}:${input.plan}`]);
         const snapshot = parsePlanBlocks(text ?? "");
@@ -1110,6 +1133,7 @@ export function selectCandidateReview(input, log) {
         }
         for (const task of originalTasks) {
             const next = snapshot.tasks.find((item) => item.task === task.task);
+            const wasDone = prevDone.get(task.task) ?? task.done;
             if (next === undefined ||
                 next.group !== task.group ||
                 candidateTaskIdentity(next) !== candidateTaskIdentity(task) ||
@@ -1117,12 +1141,15 @@ export function selectCandidateReview(input, log) {
                     JSON.stringify(candidateMatrixRows(original ?? "", task.task))) {
                 reasons.push(`intermediate earlier obligation changed for task ${task.task}`);
             }
-            if (next !== undefined && !next.done && task.done) {
+            if (next !== undefined && !next.done && wasDone) {
                 reasons.push(`task ${task.task} unticked without backing`);
             }
-            if (next?.done && !task.done && !verifiedTasks.has(task.task)) {
+            if (next?.done && !wasDone && !verifiedTasks.has(task.task)) {
                 reasons.push(`task ${task.task} tick lacks matching active-run evidence`);
             }
+            if (next !== undefined) {
+                prevDone.set(task.task, next.done);
+            }
         }
         if (candidatePlanRemainder(text, originalTasks) !==
             candidatePlanRemainder(original ?? "", originalTasks))
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index ad68b18cf..980d54836 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -1384,7 +1384,8 @@ async function finish(ctx) {
             }
         }
     }
-    const pendingFull = workflow === "build" ? pendingCandidateFullReviews(ctx.cwd, file) : [];
+    const pendingRoot = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+    const pendingFull = workflow === "build" ? pendingCandidateFullReviews(pendingRoot, file) : [];
     const takeoverAllowedSteps = new Set([
         "build-plan-tests",
         "build-plan-tasks",
@@ -1402,7 +1403,7 @@ async function finish(ctx) {
     for (const pending of pendingFull) {
         const problems = artifacts
             .filter((artifact) => !isUrl(artifact))
-            .map((artifact) => candidateFullCompletionProblem(ctx.cwd, pending, artifact, step, group, attempt));
+            .map((artifact) => candidateFullCompletionProblem(pendingRoot, pending, path.resolve(ctx.cwd, artifact), step, group, attempt));
         if (problems.includes(null)) {
             satisfiedPendingFull.push(pending);
             continue;
@@ -2173,7 +2174,7 @@ async function finish(ctx) {
     if (shouldClearPendingFull) {
         for (const pending of satisfiedPendingFull) {
             for (const rel of [pending.artifact, pending.sourceReport]) {
-                const abs = path.resolve(ctx.cwd, rel);
+                const abs = path.resolve(pendingRoot, rel);
                 if (!clearedPendingBackups.has(abs) && fs.existsSync(abs)) {
                     clearedPendingBackups.set(abs, fs.readFileSync(abs, "utf-8"));
                 }
@@ -2181,7 +2182,7 @@ async function finish(ctx) {
         }
         try {
             for (const pending of satisfiedPendingFull)
-                clearCandidateFullReview(ctx.cwd, pending);
+                clearCandidateFullReview(pendingRoot, pending);
         }
         catch (err) {
             restorePendingFull();
