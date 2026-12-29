diff --git a/.bkit/cli.md b/.bkit/cli.md
index 7a208f8a3..f8e4ecf6d 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -106,7 +106,7 @@ Size the build challenge (gate) and fold its reports into the plan (merge): in-g

<!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
 | `gate` | workflow | **`--file`** `--base` | Size the run's diff ({base}...HEAD, docs/plans/** excluded) and name the reviewers: small runs challenge-2 alone, large runs both. Writes a challenge-gate status row. |
-| `merge` | workflow | **`--report`** **`--plan`** **`--log`** **`--round`** | Merge the challenge reports' findings into the plan as tasks (LOW and out-of-goal findings → deferral rows); prints the route: fix \| pause \| none. |
+| `merge` | workflow | **`--report`** **`--plan`** **`--log`** **`--round`** | Merge the challenge reports' findings into the plan as tasks (LOW and out-of-goal findings → deferral rows); prints the route: validate \| fix \| pause \| none. |
 
 ### `ci`
 
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index bd28198fd..dc6b30d80 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -106,7 +106,7 @@ Size the build challenge (gate) and fold its reports into the plan (merge): in-g

<!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
 | `gate` | workflow | **`--file`** `--base` | Size the run's diff ({base}...HEAD, docs/plans/** excluded) and name the reviewers: small runs challenge-2 alone, large runs both. Writes a challenge-gate status row. |
-| `merge` | workflow | **`--report`** **`--plan`** **`--log`** **`--round`** | Merge the challenge reports' findings into the plan as tasks (LOW and out-of-goal findings → deferral rows); prints the route: fix \| pause \| none. |
+| `merge` | workflow | **`--report`** **`--plan`** **`--log`** **`--round`** | Merge the challenge reports' findings into the plan as tasks (LOW and out-of-goal findings → deferral rows); prints the route: validate \| fix \| pause \| none. |
 
 ### `ci`
 
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index a43d6fb20..818231576 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -3791,6 +3791,7 @@ describe("Decision Pause routing and Debug loop questions live in the engine", (
     expect(conditionLines(pause)).toBeLessThan(76);
     // The engine's table holds every route the prose used to list.
     expect(Object.keys(DECISION_ROUTES.build!.routes).sort()).toEqual([
+      "challenge",
       "continue",
       "fix",
       "holistic",
diff --git a/.bkit/core/engine/commands/workflow/challenge.test.ts b/.bkit/core/engine/commands/workflow/challenge.test.ts
index 3497c0d70..7b5fa2e6d 100644
--- a/.bkit/core/engine/commands/workflow/challenge.test.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.test.ts
@@ -1789,3 +1789,823 @@ describe("bkit challenge gate", () => {
     expect(rows()).toEqual([]);
   });
 });
+
+describe("bkit challenge merge — shared findings integration", () => {
+  interface RichFinding extends F {
+    confidence?: "proven" | "likely" | "possible";
+    evidence?: string;
+    prior?: string;
+  }
+
+  const richBlock = (f: RichFinding, n: number) => {
+    const parts = [
+      `**Severity:** ${f.sev}`,
+      "**Class:** mechanical",
+      `**Fixable:** ${f.fixable === false ? "false" : "true"}`,
+      `**Location:** \`${f.loc}\``,
+    ];
+    if (f.goal !== undefined) parts.push(`**Goal:** ${f.goal}`);
+    if (f.confidence !== undefined) parts.push(`**Confidence:** ${f.confidence}`);
+    if (f.evidence !== undefined) parts.push(`**Evidence:** ${f.evidence}`);
+    if (f.prior !== undefined) parts.push(`**Prior:** ${f.prior}`);
+    return [
+      `<!-- bkit:task ${n} start -->`,
+      `- [ ] **TASK ${n}:** ${f.title ?? `Fix ${f.loc}`}`,
+      `  ${parts.join(" · ")}`,
+      `  - **DONE WHEN:** the bug at ${f.loc} is gone`,
+      "  - **TEST FIRST:**",
+      ...(f.tests ?? [`\`src/a.test.ts\` \`guards ${f.loc}\` fails on the bug at ${f.loc}`]).map(
+        (t) => `    - ${t}`,
+      ),
+      `<!-- bkit:task ${n} end -->`,
+    ].join("\n");
+  };
+
+  const richReport = (...findings: RichFinding[]) => {
+    const worst = findings.some((f) => f.sev === "CRITICAL")
+      ? "FAIL"
+      : findings.length > 0
+        ? "CONCERNS"
+        : "PASS";
+    return [
+      `Verdict: ${worst}`,
+      `Failures: ${findings.filter((f) => f.sev === "CRITICAL").length}`,
+      "",
+      "<!-- verdict:end -->",
+      "",
+      "# Build Challenge",
+      "",
+      "## Findings Log",
+      "",
+      ...findings.map((f, i) => richBlock(f, i + 1)),
+      "",
+      "## Notes",
+      "",
+      "None.",
+      "",
+    ].join("\n");
+  };
+
+  const writeStatus = (entries: Array<Record<string, unknown>>) =>
+    write(`${LOG}/status.jsonl`, entries.map((e) => JSON.stringify(e)).join("\n") + "\n");
+
+  const findIdsInAdditiveFields = (json: Record<string, unknown>): string[] => {
+    const base = new Set(["route", "fixTasks", "overflowLocations", "plan", "reopened", "trend"]);
+    const found: string[] = [];
+    for (const [k, v] of Object.entries(json)) {
+      if (base.has(k)) continue;
+      const matches = JSON.stringify(v).match(/\bC\d+-\d+\b/g);
+      if (matches) found.push(...matches);
+    }
+    return [...new Set(found)];
+  };
+
+  it("challenge merge routes validate for unchecked possible HIGH or CRITICAL without modifying plan", async () => {
+    write(PLAN, plan(2));
+    writeStatus([{ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" }]);
+    const before = read(PLAN);
+
+    write(
+      R1,
+      richReport(
+        { sev: "HIGH", loc: "src/h.ts:10", title: "Possible high bug", confidence: "possible" },
+        { sev: "MEDIUM", loc: "src/m.ts:20", title: "Likely medium bug", confidence: "likely" },
+      ),
+    );
+    const highRes = await merge(...args([R1], 1));
+    expect(highRes.code, highRes.err).toBe(0);
+    expect(highRes.json).toMatchObject({
+      route: "validate",
+      needsValidation: 1,
+      appended: 0,
+      fixTasks: "",
+    });
+    expect(read(PLAN)).toBe(before);
+
+    write(
+      R1,
+      richReport({
+        sev: "CRITICAL",
+        loc: "src/c.ts:5",
+        title: "Possible critical bug",
+        confidence: "possible",
+      }),
+    );
+    const critRes = await merge(...args([R1], 1));
+    expect(critRes.code, critRes.err).toBe(0);
+    expect(critRes.json).toMatchObject({
+      route: "validate",
+      needsValidation: 1,
+      appended: 0,
+      fixTasks: "",
+    });
+    expect(read(PLAN)).toBe(before);
+  });
+
+  it("challenge merge excludes rejected findings from plan and builds confirmed and unsettled findings", async () => {
+    write(PLAN, plan(2));
+    write(
+      R1,
+      richReport(
+        { sev: "HIGH", loc: "src/rej.ts:10", title: "False positive", confidence: "possible" },
+        { sev: "HIGH", loc: "src/conf.ts:20", title: "Real null deref", confidence: "possible" },
+        { sev: "HIGH", loc: "src/uns.ts:30", title: "Unsettled race", confidence: "possible" },
+      ),
+    );
+    writeStatus([
+      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-10-01T00:01:00Z",
+        id: "C1-1",
+        key: "src/rej.ts:10|HIGH|False positive",
+        step: "build-challenge",
+        round: 1,
+        attempt: 1,
+        result: "rejected",
+        basis: "ran",
+        why: "guard handles null",
+        evidence: { run: "pnpm test", files: ["src/rej.ts"] },
+        sha: "",
+      },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-10-01T00:02:00Z",
+        id: "C1-2",
+        key: "src/conf.ts:20|HIGH|Real null deref",
+        step: "build-challenge",
+        round: 1,
+        attempt: 1,
+        result: "confirmed",
+        basis: "ran",
+        why: "reproduced TypeError",
+        evidence: { run: "pnpm test", files: ["src/conf.ts"] },
+        sha: "",
+      },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-10-01T00:03:00Z",
+        id: "C1-3",
+        key: "src/uns.ts:30|HIGH|Unsettled race",
+        step: "build-challenge",
+        round: 1,
+        attempt: 1,
+        result: "unsettled",
+        basis: "ran",
+        why: "timing could not be forced",
+        evidence: { run: "pnpm test", files: ["src/uns.ts"] },
+        sha: "",
+      },
+    ]);
+
+    const r = await merge(...args([R1], 1));
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({
+      route: "fix",
+      rejected: 1,
+      needsValidation: 0,
+      appended: 2,
+    });
+    const updatedPlan = read(PLAN);
+    expect(updatedPlan).not.toContain("False positive");
+    expect(updatedPlan).not.toContain("src/rej.ts:10");
+    expect(updatedPlan).toContain("Real null deref");
+    expect(updatedPlan).toContain("Unsettled race");
+  });
+
+  it("challenge merge keeps a second distinct finding on the same line when one is accepted by id and key", async () => {
+    write(PLAN, plan(2));
+    write(
+      R1,
+      richReport(
+        {
+          sev: "HIGH",
+          loc: "src/same.ts:10",
+          title: "First bug on line 10",
+          confidence: "likely",
+        },
+        {
+          sev: "HIGH",
+          loc: "src/same.ts:10",
+          title: "Second bug on line 10",
+          confidence: "likely",
+        },
+        {
+          sev: "HIGH",
+          loc: "src/legacy.ts:5",
+          title: "Legacy accepted bug",
+          confidence: "likely",
+        },
+      ),
+    );
+    writeStatus([
+      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        at: "2026-10-01T00:01:00Z",
+        attempt: 1,
+        round: 1,
+        verdict: "CONCERNS",
+        failures: 0,
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: "src/same.ts:10|HIGH|First bug on line 10",
+            severity: "HIGH",
+            location: "src/same.ts:10",
+            title: "First bug on line 10",
+            goal: "in",
+            confidence: "likely",
+            confidenceMarked: true,
+          },
+          {
+            id: "C1-2",
+            key: "src/same.ts:10|HIGH|Second bug on line 10",
+            severity: "HIGH",
+            location: "src/same.ts:10",
+            title: "Second bug on line 10",
+            goal: "in",
+            confidence: "likely",
+            confidenceMarked: true,
+          },
+          {
+            id: "C1-3",
+            key: "src/legacy.ts:5|HIGH|Legacy accepted bug",
+            severity: "HIGH",
+            location: "src/legacy.ts:5",
+            title: "Legacy accepted bug",
+            goal: "in",
+            confidence: "likely",
+            confidenceMarked: true,
+          },
+        ],
+      },
+    ]);
+    write(
+      `${LOG}/build-decision-1-1.md`,
+      [
+        "Status: DECIDED",
+        "Question: CHALLENGE",
+        "Run: 2026-10-01T00:00:00Z",
+        "",
+        "**Q1 — Task 3 C1-1 [src/same.ts:10]:** First bug on line 10.",
+        "Options: A) Accept / B) Fix now",
+        "Decision: A) Accept — acceptable risk",
+        "",
+        "**Q2 — Legacy bug in `src/legacy.ts:5`:** pre-P-1 item without finding id.",
+        "Options: A) Accept / B) Fix now",
+        "Decision: A) Accept — legacy accept",
+        "",
+      ].join("\n"),
+    );
+
+    const r = await merge(...args([R1], 1));
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({
+      route: "fix",
+      dropped: 2,
+      appended: 1,
+    });
+    const updatedPlan = read(PLAN);
+    expect(updatedPlan).toContain("Second bug on line 10");
+    expect(updatedPlan).not.toContain("First bug on line 10");
+    expect(updatedPlan).not.toContain("Legacy accepted bug");
+  });
+
+  it("challenge merge derives stable ids across resume, exposes task and overflow ids, and prints all new counts in JSON and stderr", async () => {
+    write(PLAN, plan(2));
+    writeStatus([
+      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        at: "2026-10-01T00:01:00Z",
+        attempt: 1,
+        round: 1,
+        verdict: "CONCERNS",
+        failures: 0,
+        artifacts: [R1],
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: "src/a.ts:10|HIGH|Alpha bug",
+            severity: "HIGH",
+            location: "src/a.ts:10",
+            title: "Alpha bug",
+            goal: "in",
+            confidence: "likely",
+            confidenceMarked: true,
+          },
+          {
+            id: "C1-2",
+            key: "src/b.ts:20|HIGH|Beta bug",
+            severity: "HIGH",
+            location: "src/b.ts:20",
+            title: "Beta bug",
+            goal: "in",
+            confidence: "likely",
+            confidenceMarked: true,
+          },
+        ],
+      },
+    ]);
+    write(
+      R1,
+      richReport(
+        {
+          sev: "HIGH",
+          loc: "src/a.ts:10",
+          title: "Alpha bug",
+          confidence: "likely",
+          prior: "C1-1",
+        },
+        {
+          sev: "HIGH",
+          loc: "src/c.ts:30",
+          title: "Gamma bug",
+          prior: "C9-9",
+        },
+      ),
+    );
+
+    const first = await merge(...args([R1], 2));
+    expect(first.code, first.err).toBe(0);
+    expect(first.json).toMatchObject({
+      needsValidation: 0,
+      rejected: 0,
+      cameBack: 1,
+      new: 1,
+      matchedByText: 0,
+      matchedBySeverity: 0,
+      unknownPrior: 1,
+      unmarkedConfidence: 1,
+      overBudget: 0,
+      widened: 0,
+    });
+    for (const label of [
+      "needsValidation",
+      "rejected",
+      "cameBack",
+      "new",
+      "matchedByText",
+      "matchedBySeverity",
+      "unknownPrior",
+      "unmarkedConfidence",
+      "overBudget",
+      "widened",
+    ]) {
+      expect(first.err).toContain(label);
+    }
+    const firstIds = findIdsInAdditiveFields(first.json as Record<string, unknown>);
+    expect(firstIds).toContain("C1-1");
+    expect(firstIds).toContain("C2-2");
+
+    // Re-running on resume yields identical finding ids.
+    const resumed = await merge(...args([R1], 2));
+    expect(resumed.code, resumed.err).toBe(0);
+    expect(findIdsInAdditiveFields(resumed.json as Record<string, unknown>)).toEqual(firstIds);
+
+    // Overflow exposes finding ids additively alongside overflowLocations.
+    write(PLAN, plan(11));
+    writeStatus([{ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" }]);
+    const overflowFindings: RichFinding[] = Array.from({ length: 13 }, (_, k) => ({
+      sev: "HIGH",
+      loc: `src/ov.ts:${k + 1}`,
+      title: `Overflow bug ${k + 1}`,
+      confidence: "likely",
+    }));
+    write(R1, richReport(...overflowFindings));
+    const ov = await merge(...args([R1], 1));
+    expect(ov.code, ov.err).toBe(0);
+    expect(ov.json.overflow).toBe(13);
+    const ovIds = findIdsInAdditiveFields(ov.json as Record<string, unknown>);
+    expect(ovIds).toContain("C1-1");
+    expect(ovIds).toContain("C1-13");
+  });
+
+  it("challenge merge keeps severity pairs and settles both with one finding-check row", async () => {
+    write(PLAN, plan(2));
+    write(
+      R1,
+      richReport({
+        sev: "HIGH",
+        loc: "src/dup.ts:10",
+        title: "Missing auth check",
+        confidence: "possible",
+      }),
+    );
+    write(
+      R2,
+      richReport({
+        sev: "CRITICAL",
+        loc: "src/dup.ts:10",
+        title: "Missing auth check",
+        confidence: "possible",
+      }),
+    );
+    writeStatus([{ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" }]);
+
+    const beforeCheck = await merge(...args([R1, R2], 1));
+    expect(beforeCheck.code, beforeCheck.err).toBe(0);
+    expect(beforeCheck.json).toMatchObject({
+      route: "validate",
+      needsValidation: 2,
+      matchedBySeverity: 1,
+    });
+
+    writeStatus([
+      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-10-01T00:01:00Z",
+        id: "C1-1",
+        key: "src/dup.ts:10|HIGH|Missing auth check",
+        step: "build-challenge",
+        round: 1,
+        attempt: 1,
+        result: "rejected",
+        basis: "ran",
+        why: "auth middleware covers this route",
+        evidence: { run: "pnpm test", files: ["src/dup.ts"] },
+        sha: "",
+      },
+    ]);
+
+    const afterCheck = await merge(...args([R1, R2], 1));
+    expect(afterCheck.code, afterCheck.err).toBe(0);
+    expect(afterCheck.json).toMatchObject({
+      route: "none",
+      needsValidation: 0,
+      rejected: 2,
+      matchedBySeverity: 1,
+      appended: 0,
+    });
+  });
+
+  it("roundTrend inGoalCount filters accepted findings by key instead of bare location", async () => {
+    write(PLAN, plan(2));
+    writeStatus([
+      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        at: "2026-10-01T00:01:00Z",
+        attempt: 1,
+        round: 1,
+        verdict: "CONCERNS",
+        failures: 0,
+        artifacts: [R1],
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: "src/same.ts:10|HIGH|First bug",
+            severity: "HIGH",
+            location: "src/same.ts:10",
+            title: "First bug",
+            goal: "in",
+            confidence: "likely",
+            confidenceMarked: true,
+          },
+          {
+            id: "C1-2",
+            key: "src/same.ts:10|HIGH|Second bug",
+            severity: "HIGH",
+            location: "src/same.ts:10",
+            title: "Second bug",
+            goal: "in",
+            confidence: "likely",
+            confidenceMarked: true,
+          },
+        ],
+      },
+    ]);
+    write(
+      `${LOG}/build-decision-1-1.md`,
+      [
+        "Status: DECIDED",
+        "Question: CHALLENGE",
+        "Run: 2026-10-01T00:00:00Z",
+        "",
+        "**Q1 — Task 3 C1-1 [src/same.ts:10]:** First bug.",
+        "Options: A) Accept / B) Fix now",
+        "Decision: A) Accept — acceptable",
+        "",
+      ].join("\n"),
+    );
+    write(
+      R1,
+      richReport({
+        sev: "HIGH",
+        loc: "src/same.ts:10",
+        title: "Second bug",
+        confidence: "likely",
+        prior: "C1-2",
+      }),
+    );
+
+    const r = await merge(...args([R1], 2));
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({
+      route: "pause",
+      trend: "stuck",
+      inGoalCounts: "1->1",
+      appended: 1,
+    });
+  });
+
+  it("challenge merge proceeds to build over-budget unsettled findings once maxPerGroup checks are spent", async () => {
+    write(PLAN, plan(2));
+    write("package.json", JSON.stringify({ bkit: { workflows: { tasks: { maxPerGroup: 1 } } } }));
+    write(
+      R1,
+      richReport(
+        {
+          sev: "HIGH",
+          loc: "src/budget.ts:10",
+          title: "First suspect bug",
+          confidence: "possible",
+        },
+        {
+          sev: "HIGH",
+          loc: "src/budget.ts:20",
+          title: "Second suspect bug",
+          confidence: "possible",
+        },
+      ),
+    );
+    writeStatus([
+      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-10-01T00:01:00Z",
+        id: "C1-1",
+        key: "src/budget.ts:10|HIGH|First suspect bug",
+        step: "build-challenge",
+        round: 1,
+        attempt: 1,
+        result: "rejected",
+        basis: "ran",
+        why: "repro disproved",
+        evidence: { run: "pnpm test", files: ["src/budget.ts"] },
+        sha: "",
+      },
+    ]);
+
+    const r = await merge(...args([R1], 1));
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({
+      route: "fix",
+      needsValidation: 0,
+      rejected: 1,
+      overBudget: 1,
+      appended: 1,
+    });
+  });
+
+  it("challenge merge resets round-1 checked finding to needs-validation in round 2 when evidence.files were touched", async () => {
+    write(PLAN, plan(2));
+    write("src/stale.ts", "export const v = 1;\n");
+    const git = (gitArgs: string[]) =>
+      spawnSync("git", gitArgs, {
+        cwd,
+        encoding: "utf-8",
+        env: {
+          ...process.env,
+          GIT_AUTHOR_NAME: "Test",
+          GIT_AUTHOR_EMAIL: "test@example.com",
+          GIT_COMMITTER_NAME: "Test",
+          GIT_COMMITTER_EMAIL: "test@example.com",
+        },
+      });
+    git(["init"]);
+    git(["add", "src/stale.ts"]);
+    git(["commit", "-m", "initial"]);
+    const sha1 = git(["rev-parse", "HEAD"]).stdout.trim();
+
+    // Touch evidence file after round-1 check.
+    write("src/stale.ts", "export const v = 2;\n");
+
+    write(
+      R1,
+      richReport({
+        sev: "HIGH",
+        loc: "src/stale.ts:1",
+        title: "Stale suspect bug",
+        confidence: "possible",
+        prior: "C1-1",
+      }),
+    );
+    const baseRows = [
+      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        at: "2026-10-01T00:01:00Z",
+        attempt: 1,
+        round: 1,
+        verdict: "CONCERNS",
+        failures: 0,
+        artifacts: [R1],
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: "src/stale.ts:1|HIGH|Stale suspect bug",
+            severity: "HIGH",
+            location: "src/stale.ts:1",
+            title: "Stale suspect bug",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-10-01T00:02:00Z",
+        id: "C1-1",
+        key: "src/stale.ts:1|HIGH|Stale suspect bug",
+        step: "build-challenge",
+        round: 1,
+        attempt: 1,
+        result: "rejected",
+        basis: "ran",
+        why: "not reproducible in round 1",
+        evidence: { run: "pnpm test", files: ["src/stale.ts"] },
+        sha: sha1,
+      },
+    ];
+    writeStatus(baseRows);
+
+    const staleRes = await merge(...args([R1], 2));
+    expect(staleRes.code, staleRes.err).toBe(0);
+    expect(staleRes.json).toMatchObject({
+      route: "validate",
+      needsValidation: 1,
+      rejected: 0,
+      widened: 1,
+    });
+
+    // Re-checking in round 2 settles the finding again.
+    writeStatus([
+      ...baseRows,
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-10-01T00:03:00Z",
+        id: "C1-1",
+        key: "src/stale.ts:1|HIGH|Stale suspect bug",
+        step: "build-challenge",
+        round: 2,
+        attempt: 2,
+        result: "rejected",
+        basis: "ran",
+        why: "still not reproducible in round 2",
+        evidence: { run: "pnpm test", files: ["src/stale.ts"] },
+        sha: sha1,
+      },
+    ]);
+    const settledRes = await merge(...args([R1], 2));
+    expect(settledRes.code, settledRes.err).toBe(0);
+    expect(settledRes.json).toMatchObject({
+      route: "none",
+      needsValidation: 0,
+      rejected: 1,
+      widened: 1,
+    });
+  });
+
+  it("resolveAcceptedFindings resolves renumbered ids against the build-challenge row preceding decision-counts", async () => {
+    write(PLAN, plan(2));
+    const decisionPath = `${LOG}/build-decision-1-1.md`;
+    writeStatus([
+      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        at: "2026-10-01T00:01:00Z",
+        attempt: 1,
+        round: 1,
+        verdict: "CONCERNS",
+        failures: 0,
+        artifacts: [R1],
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: "src/renum.ts:10|HIGH|Original accepted bug",
+            severity: "HIGH",
+            location: "src/renum.ts:10",
+            title: "Original accepted bug",
+            goal: "in",
+            confidence: "likely",
+            confidenceMarked: true,
+          },
+        ],
+      },
+      {
+        type: "decision-counts",
+        workflow: "build",
+        at: "2026-10-01T00:02:00Z",
+        file: decisionPath,
+        questions: 1,
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-10-01T00:02:10Z",
+        file: decisionPath,
+        q: 1,
+        answer: "A",
+        by: "owner",
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        at: "2026-10-01T00:03:00Z",
+        attempt: 2,
+        round: 1,
+        verdict: "CONCERNS",
+        failures: 0,
+        artifacts: [R1],
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: "src/renum.ts:10|HIGH|Renumbered new bug",
+            severity: "HIGH",
+            location: "src/renum.ts:10",
+            title: "Renumbered new bug",
+            goal: "in",
+            confidence: "likely",
+            confidenceMarked: true,
+          },
+          {
+            id: "C1-2",
+            key: "src/renum.ts:10|HIGH|Original accepted bug",
+            severity: "HIGH",
+            location: "src/renum.ts:10",
+            title: "Original accepted bug",
+            goal: "in",
+            confidence: "likely",
+            confidenceMarked: true,
+          },
+        ],
+      },
+    ]);
+    // No Attempt: header — pause attempt must be resolved from the build-challenge row preceding decision-counts.
+    write(
+      decisionPath,
+      [
+        "Question: CHALLENGE",
+        "From: challenge",
+        "Run: 2026-10-01T00:00:00Z",
+        "",
+        "**Q1 — Task 3 C1-1 [src/renum.ts:10]:** Original accepted bug.",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: A) Accept — acceptable (step 5)",
+        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+        "",
+      ].join("\n"),
+    );
+    write(
+      R1,
+      richReport(
+        {
+          sev: "HIGH",
+          loc: "src/renum.ts:10",
+          title: "Renumbered new bug",
+          confidence: "likely",
+        },
+        {
+          sev: "HIGH",
+          loc: "src/renum.ts:10",
+          title: "Original accepted bug",
+          confidence: "likely",
+        },
+      ),
+    );
+
+    const r = await merge(...args([R1], 1));
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({
+      route: "fix",
+      dropped: 1,
+      appended: 1,
+    });
+    const planText = fs.readFileSync(path.join(cwd, PLAN), "utf-8");
+    expect(planText).toContain("Renumbered new bug");
+    expect(planText).not.toContain("Original accepted bug");
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/challenge.ts b/.bkit/core/engine/commands/workflow/challenge.ts
index 8a43c7069..27d07962f 100644
--- a/.bkit/core/engine/commands/workflow/challenge.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.ts
@@ -25,7 +25,7 @@ import * as fs from "node:fs";
 import { createHash } from "node:crypto";
 import * as path from "node:path";
 
-import { appendLine, statusTimestamp } from "../../ledgers/status.js";
+import { appendLine, statusTimestamp, type StatusRow } from "../../ledgers/status.js";
 import { CommandError, DEV, EXIT, git, runGit, type CommandSpec } from "../lib.js";
 import { EXIT_BASE, diffNumstat, type DiffStat } from "./context.js";
 import { defaultRange } from "./feature-base.js";
@@ -48,15 +48,23 @@ import { ledgerRows } from "./workflows.js";
 import {
   EXIT_OLD_FORMAT,
   SEVERITY_ORDER,
+  activeCheckRows,
+  activeRunRows,
+  assignFindingIds,
+  checkStaleEvidence,
+  deriveFindingStatuses,
   fencedLines,
   findingGoal,
   findingKey,
+  matchRoundFindings,
   mergeFindings,
   metaFields,
   normalizeLocation,
   normalizedTitle,
+  orderReportPaths,
   parseFindings,
   reportSection,
+  severityPairKey,
   snapshotFindings,
   type Finding,
   type GoalMark,
@@ -118,6 +126,106 @@ export function challengeGate(
 
 const rank = (s: Severity) => SEVERITY_ORDER.indexOf(s);
 
+export interface AcceptedFindings {
+  keys: Set<string>;
+  locations: Set<string>;
+}
+
+const FINDING_ID_RE = /\b([A-Z]\d+-\d+)\b/g;
+
+/**
+ * Resolve accepted findings from `build-decision-*.md` files scoped to the active run.
+ * Items carrying a finding id (`Task {N} {id} [{loc}]` / `{id} [{loc}]`) resolve to exact
+ * finding keys against the pause attempt's snapshot (never matching a sibling finding on the
+ * same line); pre-P-1 items lacking an id fall back to bare locations.
+ */
+export function resolveAcceptedFindings(opts: {
+  decisionFiles: readonly string[];
+  read: (rel: string) => string | null;
+  cwd: string;
+  rows?: readonly StatusRow[];
+  workflow?: string;
+  fallbackFindings?: readonly Pick<SnapshotFinding, "id" | "key">[];
+}): AcceptedFindings {
+  const keys = new Set<string>();
+  const locations = new Set<string>();
+  const workflow = opts.workflow ?? "build";
+  const starts = (opts.rows ?? []).filter(
+    (r) => r.type === "workflow-started" && r.workflow === workflow,
+  );
+  const activeRunNum = starts.length;
+  const activeRunAt =
+    starts.length > 0 && typeof starts.at(-1)?.at === "string"
+      ? String(starts.at(-1)!.at)
+      : undefined;
+
+  const byAttempt = new Map<number, Map<string, string>>();
+  const byDecisionFile = new Map<string, Map<string, string>>();
+  const byId = new Map<string, string>();
+  for (const f of opts.fallbackFindings ?? []) byId.set(f.id, f.key);
+  let latestChallengeSnap: Map<string, string> | undefined;
+  for (const r of activeRunRows(opts.rows ?? [], workflow)) {
+    if (r.type === "step-done" && r.step === "build-challenge") {
+      const snap = snapshotFindings(r.challengeFindings, {
+        prefix: "C",
+        round: typeof r.round === "number" ? r.round : 1,
+      });
+      if (!snap) continue;
+      const snapMap = new Map<string, string>();
+      const attempt = typeof r.attempt === "number" ? r.attempt : undefined;
+      const attemptMap = attempt !== undefined ? (byAttempt.get(attempt) ?? new Map()) : undefined;
+      for (const f of snap) {
+        byId.set(f.id, f.key);
+        snapMap.set(f.id, f.key);
+        attemptMap?.set(f.id, f.key);
+      }
+      latestChallengeSnap = snapMap;
+      if (attempt !== undefined && attemptMap !== undefined) byAttempt.set(attempt, attemptMap);
+    } else if (
+      r.type === "decision-counts" &&
+      typeof r.file === "string" &&
+      latestChallengeSnap !== undefined &&
+      !byDecisionFile.has(path.basename(r.file))
+    ) {
+      byDecisionFile.set(path.basename(r.file), latestChallengeSnap);
+    }
+  }
+
+  for (const file of opts.decisionFiles) {
+    if (activeRunNum > 0) {
+      const m = /^build-decision-(\d+)-/.exec(path.basename(file));
+      if (m !== null && Number(m[1]) !== activeRunNum) continue;
+    }
+    const text = opts.read(file);
+    if (text === null) continue;
+    if (activeRunAt !== undefined) {
+      const runHeader = /^Run:[ \t]*(\S+)/m.exec(text)?.[1];
+      if (runHeader !== undefined && runHeader.includes("T") && runHeader !== activeRunAt) continue;
+    }
+    const attemptHeader = /^Attempt:[ \t]*(\d+)/m.exec(text)?.[1];
+    const attemptMap =
+      byDecisionFile.get(path.basename(file)) ??
+      (attemptHeader !== undefined ? byAttempt.get(Number(attemptHeader)) : undefined);
+    const items = decisionItems(opts.read, file);
+    for (const item of items) {
+      if (!/^Accept\b/.test(item.decision ?? "")) continue;
+      const ids = [...item.text.matchAll(FINDING_ID_RE)].map((x) => x[1]!);
+      if (ids.length > 0) {
+        for (const id of ids) {
+          const key = attemptMap?.get(id) ?? byId.get(id);
+          if (key !== undefined) keys.add(key);
+        }
+      } else {
+        for (const m of item.text.matchAll(/(?<![\w@./-])[\w@./-]*[A-Za-z_][\w@./-]*:\d+/g)) {
+          const loc = normalizeLocation(m[0], opts.cwd);
+          if (loc !== null) locations.add(loc);
+        }
+      }
+    }
+  }
+  return { keys, locations };
+}
+
 /**
  * Locations named in a `Decision: Accept` item of any `build-decision-*.md` in `logDir`, the
  * decision read by `parseDecisionItems` (so `Decision: A) Accept …` counts). An
@@ -309,11 +417,42 @@ function planProblems(text: string, written: Written, added: number[], caps: Tas
 
 /** In-goal, non-`LOW` findings outside `accepted`: what the round trend counts. */
 const inGoalCount = (
-  findings: Array<{ severity: Severity; location: string; goal: "in" | "out" }>,
-  accepted: ReadonlySet<string>,
+  findings: Array<{
+    severity: Severity;
+    location: string;
+    title: string;
+    goal: "in" | "out";
+    key?: string;
+  }>,
+  accepted: AcceptedFindings,
 ): number =>
-  findings.filter((f) => f.goal === "in" && f.severity !== "LOW" && !accepted.has(f.location))
-    .length;
+  findings.filter(
+    (f) =>
+      f.goal === "in" &&
+      f.severity !== "LOW" &&
+      !accepted.keys.has(f.key ?? findingKey(f.location, f.severity, f.title)) &&
+      !accepted.locations.has(f.location),
+  ).length;
+
+function countSeverityPairs(
+  findings: readonly Pick<Finding, "location" | "severity" | "title">[],
+): number {
+  const byLocTitle = new Map<string, Pick<Finding, "location" | "severity" | "title">[]>();
+  for (const f of findings) {
+    const k = severityPairKey(f.location, f.title);
+    byLocTitle.set(k, [...(byLocTitle.get(k) ?? []), f]);
+  }
+  let pairs = 0;
+  for (const group of byLocTitle.values()) {
+    if (group.length < 2) continue;
+    for (let i = 0; i < group.length; i++) {
+      for (let j = i + 1; j < group.length; j++) {
+        if (group[i]!.severity !== group[j]!.severity) pairs++;
+      }
+    }
+  }
+  return pairs;
+}
 
 /**
  * The trend of the in-goal counts between the run's first recorded round (before `round`)
@@ -324,7 +463,7 @@ function roundTrend(
   statusFile: string,
   roundN: number,
   now: number,
-  accepted: ReadonlySet<string>,
+  accepted: AcceptedFindings,
   reportPaths: string[],
   log: (m: string) => void,
 ): { trend: LoopTrend; inGoalCounts?: string } {
@@ -553,7 +692,7 @@ export const challengeCommand: CommandSpec = {
     },
     merge: {
       summary:
-        "Merge the challenge reports' findings into the plan as tasks (LOW and out-of-goal findings → deferral rows); prints the route: fix | pause | none.",
+        "Merge the challenge reports' findings into the plan as tasks (LOW and out-of-goal findings → deferral rows); prints the route: validate | fix | pause | none.",
       use: "workflow",
       flags: [
         {
@@ -584,9 +723,11 @@ export const challengeCommand: CommandSpec = {
       ],
       output: {
         route:
-          "fix (tasks to run, every one fixable), pause (a task is not fixable, or more than 4 x `bkit.workflows.tasks.maxPerGroup` new tasks) or none (nothing to run)",
+          "validate (unchecked possible HIGH/CRITICAL findings remain; plan unchanged), fix (tasks to run, every one fixable), pause (a task is not fixable, or more than 4 x `bkit.workflows.tasks.maxPerGroup` new tasks) or none (nothing to run)",
         fixTasks:
           "comma-separated task numbers in `plan` this round runs: every task reopened, then every task appended; empty when none",
+        fixTaskIds:
+          "comma-separated `{task}:{id}` pairs mapping each task in `fixTasks` to its finding id; empty when none",
         appended: "how many tasks this run wrote",
         reopened:
           "comma-separated numbers of open earlier tasks a finding reported again (same location and severity); this round is added to their **Round:** value; empty when none",
@@ -595,15 +736,29 @@ export const challengeCommand: CommandSpec = {
         outOfGoal:
           "`docs/deferrals.jsonl` `out-of-goal` rows this run wrote (one per out-of-goal MEDIUM finding not already deferred and not reported again as an open task)",
         unmarked: "findings that carried no **Goal:** mark; each was read as in goal",
-        dropped: "findings at a location a Decision Pause accepted",
+        dropped: "findings accepted by a Decision Pause in the active run",
+        needsValidation:
+          "possible HIGH/CRITICAL findings lacking a valid finding-check row in this round",
+        rejected: "findings excluded from plan tasks because a finding-check row rejected them",
+        cameBack: "round-2+ findings matched to an earlier round by Prior id or finding key",
+        new: "findings not matched to an earlier round",
+        matchedByText: "round-2+ findings matched only by file and normalized title",
+        matchedBySeverity:
+          "severity pairs kept side by side (same location and title, different severity)",
+        unknownPrior: "findings whose Prior id did not match any earlier round id",
+        unmarkedConfidence: "findings that omitted Confidence and defaulted to likely",
+        overBudget:
+          "possible HIGH/CRITICAL findings left unchecked after spending the per-round check budget",
+        widened: "stale-evidence files widened into round-2 review scope",
         trend:
           "first-round (round 1), closing, stuck, worse or unknown (no first-round snapshot, or a first round run with a different reviewer set): the in-goal count against the run's first recorded round, as `loopTrend` judges it; stuck or worse routes pause",
         inGoalCounts:
-          "set from round 2 when the first round's snapshot was read: `{first}->{now}` in-goal CRITICAL / HIGH / MEDIUM findings, accepted locations dropped from both",
+          "set from round 2 when the first round's snapshot was read: `{first}->{now}` in-goal CRITICAL / HIGH / MEDIUM findings, accepted findings dropped from both",
         plan: "the plan file the tasks are in (repo-relative as given)",
         round: "the round, as given",
         overflow: `set only when the in-goal findings would add more than 4 x \`bkit.workflows.tasks.maxPerGroup\` tasks: how many new CRITICAL / HIGH / MEDIUM findings the Decision Pause must choose from; the plan was not changed, the deferral rows were written`,
         overflowLocations: "set with overflow: the in-goal findings' locations, comma-separated",
+        overflowIds: "set with overflow: the in-goal findings' ids, comma-separated",
         problems: "on exit 23: why the merged plan failed the plan check",
       },
       exitCodes: {
@@ -638,42 +793,201 @@ export const challengeCommand: CommandSpec = {
         const roundN = Number(round);
         const fid = path.basename(logDir);
 
-        const reports = (ctx.flags.report as string[]).map((r) => {
+        const statusFile = path.join(logDir, "status.jsonl");
+        const allStatusRows = fs.existsSync(statusFile) ? readStatusEvents(statusFile) : [];
+        const activeRows = activeRunRows(allStatusRows, "build");
+        const priorRows = activeRows.filter(
+          (r) =>
+            r.type === "step-done" &&
+            r.step === "build-challenge" &&
+            typeof r.round === "number" &&
+            r.round < roundN,
+        );
+        const priorIds = new Set<string>();
+        const priorById = new Map<string, SnapshotFinding>();
+        for (const r of priorRows) {
+          const snap = snapshotFindings(r.challengeFindings, {
+            prefix: "C",
+            round: typeof r.round === "number" ? r.round : 1,
+          });
+          if (!snap) continue;
+          for (const item of snap) {
+            priorIds.add(item.id);
+            priorById.set(item.id, item);
+          }
+        }
+        const priorRoundFindings = [...priorById.values()];
+
+        const orderedReports = orderReportPaths(ctx.flags.report as string[]);
+        const reports = orderedReports.map((r) => {
           if (!fs.existsSync(abs(r)))
             throw new CommandError(EXIT_NO_REPORT, `--report ${r} does not exist`);
           return parseFindings(fs.readFileSync(abs(r), "utf-8"), r, ctx.cwd);
         });
-        const acceptedAt = acceptedLocations(logDir, ctx.cwd);
-        const { findings, dropped } = mergeFindings(reports, acceptedAt);
-        const unmarked = findings.filter((f) => f.goal === undefined).length;
-        const low = findings.filter((f) => f.severity === "LOW");
-        const notLow = findings
+        const preAccept = mergeFindings(reports, new Set());
+        const { findings: allWithIds, unknownPrior } = assignFindingIds(preAccept.findings, {
+          prefix: "C",
+          round: roundN,
+          priorIds,
+        });
+
+        const decisionFiles = fs.existsSync(logDir)
+          ? fs.readdirSync(logDir).filter((f) => /^build-decision-.*\.md$/.test(f))
+          : [];
+        const accepted = resolveAcceptedFindings({
+          decisionFiles,
+          read: (relFile) => {
+            const p = path.join(logDir, relFile);
+            return fs.existsSync(p) ? fs.readFileSync(p, "utf-8") : null;
+          },
+          cwd: ctx.cwd,
+          rows: allStatusRows,
+          workflow: "build",
+          fallbackFindings: allWithIds,
+        });
+
+        const kept = allWithIds.filter(
+          (f) => !accepted.keys.has(f.key) && !accepted.locations.has(f.location),
+        );
+        const dropped = allWithIds.length - kept.length;
+        const unmarked = kept.filter((f) => f.goal === undefined).length;
+        const unmarkedConfidence = kept.filter((f) => !f.confidenceMarked).length;
+        const matchedBySeverity = countSeverityPairs(kept);
+
+        const planAbs = abs(planArg);
+        if (!fs.existsSync(planAbs))
+          throw new CommandError(EXIT.USAGE, `--plan ${planArg} does not exist`);
+        const before = fs.readFileSync(planAbs, "utf-8");
+        const planBlocks = parsePlanBlocks(before);
+        const caps = planCaps(ctx.cwd);
+
+        const keptAsSnapshots: SnapshotFinding[] = kept.map((f) => ({
+          id: f.id,
+          key: f.key,
+          severity: f.severity,
+          location: f.location,
+          title: f.title,
+          goal: findingGoal(f),
+          confidence: f.confidence,
+          confidenceMarked: f.confidenceMarked,
+          ...(f.prior !== undefined ? { prior: f.prior } : {}),
+        }));
+
+        const allChecks = activeCheckRows(allStatusRows, "build", "build-challenge");
+        const priorChecks = allChecks.filter((c) => c.round < roundN);
+        const currentRoundCheckIds = new Set(
+          allChecks.filter((c) => c.round === roundN).map((c) => c.id),
+        );
+        let staleIds: Set<string> | undefined;
+        let widened = 0;
+        if (roundN >= 2 && priorChecks.length > 0) {
+          const stale = checkStaleEvidence(priorChecks, ctx.cwd, ctx.log);
+          widened = stale.staleFiles.length;
+          staleIds = new Set([...stale.staleIds].filter((id) => !currentRoundCheckIds.has(id)));
+        }
+
+        const derivedResult = deriveFindingStatuses({
+          findings: keptAsSnapshots,
+          rows: allStatusRows,
+          workflow: "build",
+          step: "build-challenge",
+          round: roundN,
+          planTasks: planBlocks.tasks,
+          maxChecksPerRound: caps.maxPerGroup,
+          acceptedKeys: accepted.keys,
+          acceptedLocations: accepted.locations,
+          ...(staleIds !== undefined ? { staleIds } : {}),
+          cwd: ctx.cwd,
+          warn: ctx.log,
+        });
+        const derivedById = new Map(derivedResult.findings.map((d) => [d.id, d]));
+        const needsValidation = derivedResult.findings.filter(
+          (d) => d.status === "needs-validation" && !d.overBudget,
+        ).length;
+        const rejected = derivedResult.findings.filter((d) => d.status === "rejected").length;
+        const overBudget = derivedResult.overBudget;
+
+        let cameBack = 0;
+        let matchedByText = 0;
+        let newCount = kept.length;
+        if (roundN >= 2 && priorRoundFindings.length > 0) {
+          const matched = matchRoundFindings(keptAsSnapshots, priorRoundFindings);
+          cameBack = matched.cameBack;
+          matchedByText = matched.matchedByText;
+          newCount = matched.newCount;
+        }
+
+        const statsOut = {
+          needsValidation,
+          rejected,
+          cameBack,
+          new: newCount,
+          matchedByText,
+          matchedBySeverity,
+          unknownPrior,
+          unmarkedConfidence,
+          overBudget,
+          widened,
+        };
+        const statsSummary = `needsValidation=${needsValidation} rejected=${rejected} cameBack=${cameBack} new=${newCount} matchedByText=${matchedByText} matchedBySeverity=${matchedBySeverity} unknownPrior=${unknownPrior} unmarkedConfidence=${unmarkedConfidence} overBudget=${overBudget} widened=${widened}`;
+
+        if (needsValidation > 0) {
+          const { trend, inGoalCounts } = roundTrend(
+            statusFile,
+            roundN,
+            kept.filter((f) => f.severity !== "LOW" && findingGoal(f) === "in").length,
+            accepted,
+            ctx.flags.report as string[],
+            ctx.log,
+          );
+          const trendOut = { trend, ...(inGoalCounts ? { inGoalCounts } : {}) };
+          ctx.emit({
+            route: "validate",
+            fixTasks: "",
+            fixTaskIds: "",
+            appended: 0,
+            reopened: "",
+            deferred: 0,
+            outOfGoal: 0,
+            unmarked,
+            dropped,
+            ...statsOut,
+            ...trendOut,
+            plan: rel(planAbs),
+            round: roundN,
+          });
+          ctx.log(
+            `challenge merge: validate — ${needsValidation} finding(s) need validation; plan unchanged; ${statsSummary}`,
+          );
+          return EXIT.OK;
+        }
+
+        const activeFindings = kept.filter((f) => derivedById.get(f.id)?.status !== "rejected");
+        const low = activeFindings.filter((f) => f.severity === "LOW");
+        const notLow = activeFindings
           .filter((f) => f.severity !== "LOW")
           .sort((a, b) => rank(a.severity) - rank(b.severity));
         const tasks = notLow.filter((f) => findingGoal(f) === "in");
         const outOfGoal = notLow.filter((f) => findingGoal(f) === "out");
         const { trend, inGoalCounts } = roundTrend(
-          path.join(logDir, "status.jsonl"),
+          statusFile,
           roundN,
           tasks.length,
-          acceptedAt,
+          accepted,
           ctx.flags.report as string[],
           ctx.log,
         );
         const trendOut = { trend, ...(inGoalCounts ? { inGoalCounts } : {}) };
 
-        const planAbs = abs(planArg);
-        if (!fs.existsSync(planAbs))
-          throw new CommandError(EXIT.USAGE, `--plan ${planArg} does not exist`);
-        const before = fs.readFileSync(planAbs, "utf-8");
         // Each finding against earlier tasks with its location, severity and normalized title: an open one
         // runs again; a done one from this round is this round's re-run and is left alone;
         // otherwise (none, or every match done in an earlier round: the fix did not hold)
         // the finding is a new task.
         const merged = mergedTasks(before, ctx.cwd);
-        const fresh: Finding[] = [];
-        const open: Array<{ f: Finding; at: MergedTask }> = [];
-        const deferred: Finding[] = [...low];
+        type IdentifiedFinding = (typeof activeFindings)[number];
+        const fresh: IdentifiedFinding[] = [];
+        const open: Array<{ f: IdentifiedFinding; at: MergedTask }> = [];
+        const deferred: IdentifiedFinding[] = [...low];
         for (const f of outOfGoal) {
           const at = (merged.get(findingKey(f.location, f.severity, f.title)) ?? []).find(
             (t) => !t.done,
@@ -700,42 +1014,48 @@ export const challengeCommand: CommandSpec = {
         const outRows = rows.length - lowRows;
 
         // More findings than one merge may add: no plan change, the owner picks at the pause.
-        const caps = planCaps(ctx.cwd);
         const most = maxChallengeTasks(caps);
         if (fresh.length > most) {
           if (rows.length > 0) appendLedgerRows(top, "deferrals", rows);
           ctx.emit({
             route: "pause",
             fixTasks: "",
+            fixTaskIds: "",
             appended: 0,
             reopened: "",
             deferred: lowRows,
             outOfGoal: outRows,
             unmarked,
             dropped,
+            ...statsOut,
             overflow: fresh.length,
             overflowLocations: fresh.map((f) => f.location).join(","),
+            overflowIds: fresh.map((f) => f.id).join(","),
             ...trendOut,
             plan: rel(planAbs),
             round: roundN,
           });
           ctx.log(
-            `challenge merge: pause — ${fresh.length} task(s) exceed what one merge adds (${most}); plan unchanged, ${lowRows} LOW and ${outRows} out-of-goal deferral row(s) written`,
+            `challenge merge: pause — ${fresh.length} task(s) exceed what one merge adds (${most}); plan unchanged, ${lowRows} LOW and ${outRows} out-of-goal deferral row(s) written; ${statsSummary}`,
           );
           return EXIT.OK;
         }
 
         // Reopened tasks carry this round in their Round value; the plan's lines keep their count.
         const reopened = [...new Map(open.map((x) => [x.at.task, x.at])).values()];
+        const reopenedIdByTask = new Map(open.map((x) => [x.at.task, x.f.id]));
         const stamped = stampRound(
           before,
           reopened.filter((t) => !t.rounds.includes(roundN)),
           roundN,
         );
         let fixTasks = reopened.map((t) => t.task);
+        const fixTaskIdPairs: string[] = reopened.map(
+          (t) => `${t.task}:${reopenedIdByTask.get(t.task) ?? ""}`,
+        );
         let after = stamped;
         if (fresh.length > 0) {
-          const firstTask = Math.max(0, ...parsePlanBlocks(before).tasks.map((t) => t.task)) + 1;
+          const firstTask = Math.max(0, ...planBlocks.tasks.map((t) => t.task)) + 1;
           const {
             text,
             tasks: added,
@@ -749,6 +1069,9 @@ export const challengeCommand: CommandSpec = {
           }
           after = text;
           fixTasks = [...fixTasks, ...added];
+          for (let i = 0; i < added.length; i++) {
+            fixTaskIdPairs.push(`${added[i]}:${fresh[i]!.id}`);
+          }
         }
 
         // Deferrals before the plan: a refused or failed append changes nothing, and a re-run
@@ -766,18 +1089,20 @@ export const challengeCommand: CommandSpec = {
         ctx.emit({
           route,
           fixTasks: fixTasks.join(","),
+          fixTaskIds: fixTaskIdPairs.join(","),
           appended: fresh.length,
           reopened: reopened.map((t) => t.task).join(","),
           deferred: lowRows,
           outOfGoal: outRows,
           unmarked,
           dropped,
+          ...statsOut,
           ...trendOut,
           plan: rel(planAbs),
           round: roundN,
         });
         ctx.log(
-          `challenge merge: ${route} — ${fresh.length} task(s) appended to ${rel(planAbs)}, ${reopened.length} open task(s) reported again, ${lowRows} LOW and ${outRows} out-of-goal deferral row(s) written, ${dropped} accepted`,
+          `challenge merge: ${route} — ${fresh.length} task(s) appended to ${rel(planAbs)}, ${reopened.length} open task(s) reported again, ${lowRows} LOW and ${outRows} out-of-goal deferral row(s) written, ${dropped} accepted; ${statsSummary}`,
         );
         return EXIT.OK;
       },
diff --git a/.bkit/core/engine/commands/workflow/counters.test.ts b/.bkit/core/engine/commands/workflow/counters.test.ts
index 10a02d397..91f2ed918 100644
--- a/.bkit/core/engine/commands/workflow/counters.test.ts
+++ b/.bkit/core/engine/commands/workflow/counters.test.ts
@@ -8,7 +8,7 @@ import { afterEach, describe, expect, it, vi } from "vitest";
 import { runCommand } from "../lib";
 import { COMMANDS } from "../registry";
 import type { Step } from "../../ledgers/status";
-import { loopProgress, loopTrend } from "./counters";
+import { continuedByOwner, loopProgress, loopTrend } from "./counters";
 import { ASK_POINTS } from "../../shared/settings";
 
 const dirs: string[] = [];
@@ -1835,3 +1835,145 @@ describe("bkit counters --since-clean retired from route and grant", () => {
     expect(r.err).toContain("unknown flag --since-clean");
   });
 });
+
+describe("continuedByOwner — build.challenge UNSETTLED", () => {
+  const writeUnsettled = (rows: object[], question = "UNSETTLED") => {
+    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-counters-unsettled-"));
+    dirs.push(dir);
+    fs.writeFileSync(
+      path.join(dir, "build-decision-1-1.md"),
+      `Question: ${question}\nFrom: summary\n`,
+      "utf-8",
+    );
+    const file = path.join(dir, "status.jsonl");
+    fs.writeFileSync(file, `${rows.map((r) => JSON.stringify(r)).join("\n")}\n`, "utf-8");
+    return file;
+  };
+
+  it("requires owner Try again on every UNSETTLED item, rejects manager/partial/missing-questions, and respects lastGrant", () => {
+    const baseStart = started("build", "2026-10-01T00:00:00Z");
+    const counts = {
+      type: "decision-counts",
+      workflow: "build",
+      at: "2026-10-01T00:01:00Z",
+      file: "build-decision-1-1.md",
+      questions: 2,
+    };
+    const q1Owner = {
+      type: "decision-answer",
+      workflow: "build",
+      at: "2026-10-01T00:02:00Z",
+      file: "build-decision-1-1.md",
+      q: 1,
+      by: "owner",
+      answer: "Try again",
+    };
+    const q2Owner = {
+      type: "decision-answer",
+      workflow: "build",
+      at: "2026-10-01T00:02:01Z",
+      file: "build-decision-1-1.md",
+      q: 2,
+      by: "owner",
+      answer: "Try again",
+    };
+
+    // All items answered Try again by owner -> true.
+    expect(
+      continuedByOwner(
+        writeUnsettled([baseStart, counts, q1Owner, q2Owner]),
+        "build",
+        "build.challenge",
+      ),
+    ).toBe(true);
+
+    // Only Q1 Try again, Q2 Stop -> false (must not short-circuit on loop === undefined).
+    expect(
+      continuedByOwner(
+        writeUnsettled([baseStart, counts, q1Owner, { ...q2Owner, answer: "Stop" }]),
+        "build",
+        "build.challenge",
+      ),
+    ).toBe(false);
+
+    // Manager Try again -> false (D34: owner only).
+    expect(
+      continuedByOwner(
+        writeUnsettled([
+          baseStart,
+          counts,
+          { ...q1Owner, by: "manager" },
+          { ...q2Owner, by: "manager" },
+        ]),
+        "build",
+        "build.challenge",
+      ),
+    ).toBe(false);
+
+    // Non-UNSETTLED pause -> false.
+    expect(
+      continuedByOwner(
+        writeUnsettled([baseStart, counts, q1Owner, q2Owner], "CHALLENGE"),
+        "build",
+        "build.challenge",
+      ),
+    ).toBe(false);
+
+    // Bare decision-counts row (no questions field) with 0 items in file -> false.
+    expect(
+      continuedByOwner(
+        writeUnsettled([
+          baseStart,
+          {
+            type: "decision-counts",
+            workflow: "build",
+            at: "2026-10-01T00:01:00Z",
+            file: "build-decision-1-1.md",
+          },
+          q1Owner,
+        ]),
+        "build",
+        "build.challenge",
+      ),
+    ).toBe(false);
+
+    // Invalid non-integer questions count -> false.
+    expect(
+      continuedByOwner(
+        writeUnsettled([
+          baseStart,
+          {
+            type: "decision-counts",
+            workflow: "build",
+            at: "2026-10-01T00:01:00Z",
+            file: "build-decision-1-1.md",
+            questions: "bad",
+          },
+          q1Owner,
+        ]),
+        "build",
+        "build.challenge",
+      ),
+    ).toBe(false);
+
+    // Already granted after that UNSETTLED pause -> false (respects lastGrant).
+    expect(
+      continuedByOwner(
+        writeUnsettled([
+          baseStart,
+          counts,
+          q1Owner,
+          q2Owner,
+          {
+            type: "allowance-granted",
+            workflow: "build",
+            at: "2026-10-01T00:03:00Z",
+            point: "build.challenge",
+          },
+        ]),
+        "build",
+        "build.challenge",
+      ),
+    ).toBe(false);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/counters.ts b/.bkit/core/engine/commands/workflow/counters.ts
index 506ae2ba1..cbc810485 100644
--- a/.bkit/core/engine/commands/workflow/counters.ts
+++ b/.bkit/core/engine/commands/workflow/counters.ts
@@ -33,6 +33,7 @@ import {
 } from "../../shared/settings.js";
 import { oneLine } from "../../shared/text.js";
 import { fixTestStep, gatedCheckStep, LOOPS } from "./loops.js";
+import { parseDecisionItems } from "./open-decision.js";
 import { checkoutOf, SOURCE_PATHS, supersededDecisionNumber } from "./open-decision.js";
 import { headlessRun } from "./runtime.js";
 import {
@@ -306,7 +307,7 @@ function lastIndex<T>(items: readonly T[], test: (item: T) => boolean): number {
  * `Try again` on the last `decision-counts` row (build), or an `owner-answer` row after the last
  * `owner-pause` row. An automatic `Stop` row does not count.
  */
-function continuedByOwner(file: string, workflow: string, point: AskPoint): boolean {
+export function continuedByOwner(file: string, workflow: string, point: AskPoint): boolean {
   const rows = readStatusRows(file);
   let start = -1;
   rows.forEach((r, i) => {
@@ -324,26 +325,72 @@ function continuedByOwner(file: string, workflow: string, point: AskPoint): bool
       answered > lastIndex(run, (r) => r.type === ALLOWANCE_ROW && r.point === point)
     );
   }
-  const counts = lastIndex(
-    run,
-    (r) =>
-      r.type === "decision-counts" &&
-      r.workflow === workflow &&
-      (r.loop as { title?: unknown } | undefined)?.title === title,
-  );
-  if (counts < 0) return false;
-  const pause = path.basename(String(run[counts]!.file));
-  return run
-    .slice(counts + 1)
-    .some(
+  if (title !== undefined) {
+    const counts = lastIndex(
+      run,
       (r) =>
-        r.type === "decision-answer" &&
+        r.type === "decision-counts" &&
         r.workflow === workflow &&
-        path.basename(String(r.file)) === pause &&
-        Number(r.q) === 1 &&
-        (r.by === "owner" || r.by === "manager") &&
-        /^Try again\b/.test(String(r.answer)),
+        (r.loop as { title?: unknown } | undefined)?.title === title,
+    );
+    if (counts >= 0) {
+      const pause = path.basename(String(run[counts]!.file));
+      return run
+        .slice(counts + 1)
+        .some(
+          (r) =>
+            r.type === "decision-answer" &&
+            r.workflow === workflow &&
+            path.basename(String(r.file)) === pause &&
+            Number(r.q) === 1 &&
+            (r.by === "owner" || r.by === "manager") &&
+            /^Try again\b/.test(String(r.answer)),
+        );
+    }
+  }
+  if (point === "build.challenge") {
+    const lastGrant = lastIndex(
+      run,
+      (r) => r.type === ALLOWANCE_ROW && r.workflow === workflow && r.point === point,
     );
+    const afterGrant = run.slice(lastGrant + 1);
+    const relIdx = lastIndex(afterGrant, (r) => {
+      if (r.type !== "decision-counts" || r.workflow !== workflow) return false;
+      if (typeof r.file !== "string") return false;
+      const abs = path.join(path.dirname(file), path.basename(r.file));
+      if (!fs.existsSync(abs)) return false;
+      const text = fs.readFileSync(abs, "utf-8");
+      if (!/^Question:[ \t]*UNSETTLED\b/m.test(text)) return false;
+      const qCount =
+        r.questions !== undefined ? Number(r.questions) : parseDecisionItems(text).length;
+      return Number.isInteger(qCount) && qCount >= 1;
+    });
+    if (relIdx < 0) return false;
+    const unsettledIdx = lastGrant + 1 + relIdx;
+    const countsRow = run[unsettledIdx]!;
+    const pause = path.basename(String(countsRow.file));
+    const pauseText = fs.readFileSync(path.join(path.dirname(file), pause), "utf-8");
+    const total =
+      countsRow.questions !== undefined
+        ? Number(countsRow.questions)
+        : parseDecisionItems(pauseText).length;
+    const latestByQ = new Map<number, { by: string; answer: string }>();
+    for (const r of run.slice(unsettledIdx + 1)) {
+      if (
+        r.type === "decision-answer" &&
+        r.workflow === workflow &&
+        path.basename(String(r.file)) === pause
+      ) {
+        latestByQ.set(Number(r.q), { by: String(r.by ?? ""), answer: String(r.answer ?? "") });
+      }
+    }
+    for (let q = 1; q <= total; q++) {
+      const ans = latestByQ.get(q);
+      if (ans === undefined || ans.by !== "owner" || !/^Try again\b/.test(ans.answer)) return false;
+    }
+    return true;
+  }
+  return false;
 }
 
 /** A loop's frozen allowance, including the owner's saved grants; absent for legacy runs. */
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 7407e552b..3739e2cb2 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -5423,3 +5423,279 @@ describe("bkit decisions counts --loop for the debug fix and soak loops", () =>
     );
   });
 });
+
+describe("decisions route — UNSETTLED and CHECK_HARM", () => {
+  function setupChallengePause(opts: {
+    question: "UNSETTLED" | "CHECK_HARM";
+    from: "summary" | "challenge";
+    items: Array<{ title: string; body: string; options: string[] }>;
+    answers: Array<{ q: number; by: "owner" | "headless"; answer: string }>;
+  }) {
+    const { root, logs } = checkout();
+    const sha = spawnSync("git", ["commit", "-q", "--allow-empty", "-m", "init"], { cwd: root });
+    expect(sha.status).toBe(0);
+    const head = spawnSync("git", ["rev-parse", "HEAD"], {
+      cwd: root,
+      encoding: "utf-8",
+    }).stdout.trim();
+    const status = path.join(logs, "status.jsonl");
+    const initRows = [
+      {
+        type: "workflow-started",
+        workflow: "build",
+        at: "2026-10-01T00:00:00Z",
+        limits: { "build.challenge": { ask: false, max: 2 } },
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-10-01T00:01:00Z",
+        attempt: 1,
+        round: 1,
+        verdict: "CONCERNS",
+        failures: 0,
+        parentSha: head,
+        artifacts: [],
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-tasks",
+        status: "DONE",
+        at: "2026-10-01T00:02:00Z",
+        group: 2,
+        verdict: "PASS",
+        failures: 0,
+        parentSha: head,
+        artifacts: [],
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-10-01T00:03:00Z",
+        attempt: 2,
+        round: 2,
+        verdict: "CONCERNS",
+        failures: 0,
+        parentSha: head,
+        artifacts: [],
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-run-tests",
+        status: "DONE",
+        at: "2026-10-01T00:04:00Z",
+        attempt: 1,
+        verdict: "PASS",
+        failures: 0,
+        parentSha: head,
+        artifacts: [],
+      },
+    ];
+    fs.writeFileSync(status, initRows.map((r) => JSON.stringify(r)).join("\n") + "\n");
+
+    const file = path.join(logs, "build-decision-1-1.md");
+    const lines = [
+      `Question: ${opts.question}`,
+      `From: ${opts.from}`,
+      "",
+      ...opts.items.flatMap((item, idx) => [
+        `**Q${idx + 1} — ${item.title}:** ${item.body}`,
+        ...item.options,
+        "Default if unanswered: the run waits for you",
+        "",
+      ]),
+    ];
+    fs.writeFileSync(file, lines.join("\n"));
+
+    return { root, status, file };
+  }
+
+  async function countAndAnswer(
+    root: string,
+    status: string,
+    file: string,
+    answers: Array<{ q: number; by: "owner" | "headless"; answer: string }>,
+  ) {
+    const counted = await run(["decisions", "counts", `--decision=${file}`], root);
+    expect(counted.code, counted.err).toBe(0);
+    const named = (
+      JSON.parse(fs.readFileSync(status, "utf-8").trim().split("\n").at(-1)!) as { file: string }
+    ).file;
+    for (const a of answers) {
+      fs.appendFileSync(
+        status,
+        `${JSON.stringify({
+          type: "decision-answer",
+          workflow: "build",
+          at: "2026-10-01T00:05:00Z",
+          file: named,
+          q: a.q,
+          by: a.by,
+          answer: a.answer,
+        })}\n`,
+      );
+    }
+  }
+
+  const readAllowances = (status: string) =>
+    fs
+      .readFileSync(status, "utf-8")
+      .split("\n")
+      .filter(Boolean)
+      .map((l) => JSON.parse(l) as Record<string, unknown>)
+      .filter((r) => r.type === "allowance-granted");
+
+  const unsettledItems = [
+    {
+      title: "Task 3 C1-1 [src/a.ts:10]",
+      body: "HIGH finding still unsettled after round 2.",
+      options: ["A) Try again — grant more challenge rounds", "B) Stop — end the build here"],
+    },
+    {
+      title: "Task 4 C1-2 [src/b.ts:20]",
+      body: "CRITICAL finding still unsettled after round 2.",
+      options: ["A) Try again — grant more challenge rounds", "B) Stop — end the build here"],
+    },
+  ];
+
+  it("decisions route grants build.challenge allowance, raises challenge limit, and routes to Step 11 on owner Try again for UNSETTLED", async () => {
+    const { root, status, file } = setupChallengePause({
+      question: "UNSETTLED",
+      from: "summary",
+      items: unsettledItems,
+      answers: [],
+    });
+    await countAndAnswer(root, status, file, [
+      { q: 1, by: "owner", answer: "Try again — grant more challenge rounds" },
+      { q: 2, by: "owner", answer: "Try again — grant more challenge rounds" },
+    ]);
+
+    const r = await run(["decisions", "route", `--file=${file}`], root);
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({
+      granted: true,
+      step: "build-challenge",
+      number: 11,
+      challengeRound: 3,
+      challengeDone: false,
+    });
+    const grants = readAllowances(status);
+    expect(grants).toHaveLength(1);
+    expect(grants[0]).toMatchObject({
+      type: "allowance-granted",
+      workflow: "build",
+      point: "build.challenge",
+      value: 2,
+    });
+  });
+
+  it("decisions route routes to stop on UNSETTLED Stop and grants nothing headless", async () => {
+    // Owner answers Stop on one item -> stop, no allowance granted.
+    const ownerStop = setupChallengePause({
+      question: "UNSETTLED",
+      from: "summary",
+      items: unsettledItems,
+      answers: [],
+    });
+    await countAndAnswer(ownerStop.root, ownerStop.status, ownerStop.file, [
+      { q: 1, by: "owner", answer: "Try again — grant more challenge rounds" },
+      { q: 2, by: "owner", answer: "Stop — end the build here" },
+    ]);
+    const stopRes = await run(["decisions", "route", `--file=${ownerStop.file}`], ownerStop.root);
+    expect(stopRes.code, stopRes.err).toBe(0);
+    expect(stopRes.json).toMatchObject({
+      route: "stop",
+      granted: false,
+    });
+    expect(readAllowances(ownerStop.status)).toHaveLength(0);
+
+    // Headless answers Try again on all items -> still stop, no allowance granted.
+    const headlessTry = setupChallengePause({
+      question: "UNSETTLED",
+      from: "summary",
+      items: unsettledItems,
+      answers: [],
+    });
+    await countAndAnswer(headlessTry.root, headlessTry.status, headlessTry.file, [
+      { q: 1, by: "headless", answer: "Try again — grant more challenge rounds" },
+      { q: 2, by: "headless", answer: "Try again — grant more challenge rounds" },
+    ]);
+    const headlessRes = await run(
+      ["decisions", "route", `--file=${headlessTry.file}`],
+      headlessTry.root,
+    );
+    expect(headlessRes.code, headlessRes.err).toBe(0);
+    expect(headlessRes.json).toMatchObject({
+      route: "stop",
+      granted: false,
+    });
+    expect(readAllowances(headlessTry.status)).toHaveLength(0);
+  });
+
+  it("decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop", async () => {
+    const harmItems = [
+      {
+        title: "C1-1 [src/a.ts:10]",
+        body: "Reproducing check may modify external state. Run it?",
+        options: [
+          "A) Run check — run the command",
+          "B) Skip check — leave unsettled",
+          "C) Stop — end the build here",
+        ],
+      },
+    ];
+
+    const runCheck = setupChallengePause({
+      question: "CHECK_HARM",
+      from: "challenge",
+      items: harmItems,
+      answers: [],
+    });
+    await countAndAnswer(runCheck.root, runCheck.status, runCheck.file, [
+      { q: 1, by: "owner", answer: "Run check — run the command" },
+    ]);
+    const runRes = await run(["decisions", "route", `--file=${runCheck.file}`], runCheck.root);
+    expect(runRes.code, runRes.err).toBe(0);
+    expect(runRes.json).toMatchObject({
+      step: "build-challenge",
+      number: 11,
+    });
+
+    const skipCheck = setupChallengePause({
+      question: "CHECK_HARM",
+      from: "challenge",
+      items: harmItems,
+      answers: [],
+    });
+    await countAndAnswer(skipCheck.root, skipCheck.status, skipCheck.file, [
+      { q: 1, by: "owner", answer: "Skip check — leave unsettled" },
+    ]);
+    const skipRes = await run(["decisions", "route", `--file=${skipCheck.file}`], skipCheck.root);
+    expect(skipRes.code, skipRes.err).toBe(0);
+    expect(skipRes.json).toMatchObject({
+      step: "build-challenge",
+      number: 11,
+    });
+
+    const stopCheck = setupChallengePause({
+      question: "CHECK_HARM",
+      from: "challenge",
+      items: harmItems,
+      answers: [],
+    });
+    await countAndAnswer(stopCheck.root, stopCheck.status, stopCheck.file, [
+      { q: 1, by: "owner", answer: "Stop — end the build here" },
+    ]);
+    const stopRes = await run(["decisions", "route", `--file=${stopCheck.file}`], stopCheck.root);
+    expect(stopRes.code, stopRes.err).toBe(0);
+    expect(stopRes.json).toMatchObject({
+      route: "stop",
+    });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 2fd781371..b97bc8086 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -46,7 +46,9 @@ import { CommandError, EXIT, git, type CommandSpec, type RunContext } from "../l
 import {
   askPoint,
   askSetting,
+  continuedByOwner,
   frozenAskSetting,
+  grantCount,
   grantLoopAllowance,
   loopProgress,
 } from "./counters.js";
@@ -1433,7 +1435,14 @@ export const decisionsCommand: CommandSpec = {
         const openTakeover = planText !== null && hasOpenTakeover(planText, statusFile);
         const pendingTakeovers =
           planText !== null && pendingTakeoverGroup(planText, statusFile) !== null;
-        const challengeMax = readBkitConfig(top).asks["build.challenge"].max;
+        const computeChallengeMax = () => {
+          const baseMax =
+            frozenAskSetting(statusFile, "build", "build.challenge")?.max ??
+            readBkitConfig(top).asks["build.challenge"].max;
+          const grants = grantCount(statusFile, "build", "build.challenge", undefined, false);
+          return baseMax * (1 + grants);
+        };
+        let challengeMax = computeChallengeMax();
         const runs = readRuns(statusFile);
         const rows = resumePoint(runs, "build", challengeMax);
         let state = { round: rows.challengeRound ?? 1, done: rows.challengeDone ?? false };
@@ -1503,6 +1512,117 @@ export const decisionsCommand: CommandSpec = {
         const problem = routeProblem(readIf, file);
         if (problem !== null) return refuse(problem);
         const items = decisionItems(readIf, file);
+        const question = header.Question ?? "";
+        if (question === "UNSETTLED") {
+          const allTryAgain =
+            items.length > 0 && items.every((i) => /^Try again\b/.test(i.decision ?? ""));
+          const ownerContinued =
+            allTryAgain &&
+            !headlessRun(top) &&
+            continuedByOwner(statusFile, "build", "build.challenge");
+          if (ownerContinued) {
+            const challengeValue = Math.max(
+              0,
+              ...activeDoneSteps(runs, "build", { step: "build-challenge" }).map((s) => {
+                const round = Number((s as { round?: unknown }).round);
+                return Number.isInteger(round) && round >= 1 ? round : 0;
+              }),
+            );
+            const granted = grantLoopAllowance({
+              cwd: top,
+              file: statusFile,
+              workflow: "build",
+              point: "build.challenge",
+              value: challengeValue,
+            }).granted;
+            challengeMax = computeChallengeMax();
+            const refreshed = resumePoint(readRuns(statusFile), "build", challengeMax);
+            state = {
+              round: refreshed.challengeRound ?? 1,
+              done: refreshed.challengeDone ?? false,
+            };
+            const target = resolveDecisionTarget("build", "challenge", undefined, {
+              openTakeover,
+              pendingTakeover: pendingTakeovers,
+            })!;
+            ctx.emit({
+              ...base,
+              ticked: [],
+              granted,
+              challengeRound: state.round,
+              challengeDone: state.done,
+              route: "challenge",
+              record: "challenge",
+              step: target,
+              number: stepAt(target).number,
+              subStep: 1,
+              gateRerun: false,
+              rerunFrom: null,
+              recovery: false,
+            });
+            return EXIT.OK;
+          }
+          ctx.emit({
+            ...base,
+            ticked: [],
+            granted: false,
+            challengeRound: state.round,
+            challengeDone: state.done,
+            route: "stop",
+            record: "stop",
+            step: null,
+            number: null,
+            subStep: null,
+            gateRerun: false,
+            rerunFrom: null,
+            recovery: false,
+          });
+          return EXIT.OK;
+        }
+        if (question === "CHECK_HARM") {
+          const continueCheck =
+            items.length > 0 &&
+            !headlessRun(top) &&
+            items.every((i) => /^(?:Run check|Skip check)\b/.test(i.decision ?? ""));
+          if (continueCheck) {
+            const target = resolveDecisionTarget("build", "challenge", undefined, {
+              openTakeover,
+              pendingTakeover: pendingTakeovers,
+            })!;
+            ctx.emit({
+              ...base,
+              ticked: [],
+              granted: false,
+              challengeRound: state.round,
+              challengeDone: state.done,
+              route: "challenge",
+              record: "challenge",
+              step: target,
+              number: stepAt(target).number,
+              subStep: 1,
+              gateRerun: false,
+              rerunFrom: null,
+              recovery: false,
+            });
+            return EXIT.OK;
+          }
+          ctx.emit({
+            ...base,
+            ticked: [],
+            granted: false,
+            challengeRound: state.round,
+            challengeDone: state.done,
+            route: "stop",
+            record: "stop",
+            step: null,
+            number: null,
+            subStep: null,
+            gateRerun: false,
+            rerunFrom: null,
+            recovery: false,
+          });
+          return EXIT.OK;
+        }
         const loop = loopItemOf(items, undecidedBesidesLoop(readIf, file).hasLoop);
         const gaps = items.filter((i) => i !== loop);
         const named = new Set(
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index bd1b6d122..cab96cadd 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -533,15 +533,19 @@ export function itemProblem(
         return `${q}: option ${m[1]} needs a name and an effect: "${m[1]}) {name} — {what happens}"`;
     }
     const rec = /^Recommended:[ \t]*(.+?)[ \t]*$/m.exec(part)?.[1];
-    if (rec === undefined)
-      return `${q} has no Recommended: line; write "Recommended: A) {name} — {reason}" or "Recommended: none — {why}"`;
-    const names = optionLines.map((m) => (m[2] ?? "").split(" — ")[0]!.trim());
-    const recName = (rec.split(" — ")[0] ?? "").replace(/^[A-Z]\)[ \t]*/, "").trim();
-    if (!isHardBlocker(recName, names) && !names.includes(recName))
-      return `${q}: the recommended option "${recName}" is not one of its options`;
-    if (strict) {
-      const stepless = stepProblem(part, q);
-      if (stepless !== null) return stepless;
+    const noRecAllowed = /^Question:[ \t]*(?:UNSETTLED|CHECK_HARM)\b/m.test(text);
+    if (rec === undefined) {
+      if (!noRecAllowed)
+        return `${q} has no Recommended: line; write "Recommended: A) {name} — {reason}" or "Recommended: none — {why}"`;
+    } else {
+      const names = optionLines.map((m) => (m[2] ?? "").split(" — ")[0]!.trim());
+      const recName = (rec.split(" — ")[0] ?? "").replace(/^[A-Z]\)[ \t]*/, "").trim();
+      if (!isHardBlocker(recName, names) && !names.includes(recName))
+        return `${q}: the recommended option "${recName}" is not one of its options`;
+      if (strict) {
+        const stepless = stepProblem(part, q);
+        if (stepless !== null) return stepless;
+      }
     }
     if (!/^Default if unanswered:[ \t]*\S/m.test(part))
       return `${q} has no Default if unanswered: line`;
@@ -1137,7 +1141,13 @@ export interface OpenDecision {
 }
 
 /** The pauses whose `decisions counts` takes no flags, so a resume can write their row. */
-export const BARE_COUNT_QUESTIONS = ["CHALLENGE", "CHANGED_TESTS", "UNPROVEN"];
+export const BARE_COUNT_QUESTIONS = [
+  "CHALLENGE",
+  "CHANGED_TESTS",
+  "UNPROVEN",
+  "UNSETTLED",
+  "CHECK_HARM",
+];
 
 /**
  * Whether the pause file `rel` reads as never written: no `decision-counts` row names it, it
diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index e2116e52d..9669119a8 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -2432,4 +2432,82 @@ describe("modelsBlock", TIMEOUT, () => {
     });
     expect(models).toEqual([entry("main", "codex", "gpt-5.5-codex", "high", null, "matched")]);
   });
+
+  it("build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS", () => {
+    const started: StatusEvent = {
+      type: "workflow-started",
+      workflow: "build",
+      at: "2026-10-01T00:00:00Z",
+    };
+    const uncheckedHigh: StatusEvent = {
+      type: "step-done",
+      workflow: "build",
+      step: "build-challenge",
+      status: "DONE",
+      parentSha: "",
+      artifacts: [],
+      attempt: 1,
+      round: 1,
+      verdict: "PASS",
+      failures: 0,
+      at: "2026-10-01T00:01:00Z",
+      challengeFindings: [
+        {
+          id: "C1-1",
+          key: "src/h.ts:10|HIGH|Possible high finding",
+          severity: "HIGH",
+          location: "src/h.ts:10",
+          title: "Possible high finding",
+          goal: "in",
+          confidence: "possible",
+          confidenceMarked: true,
+        },
+      ],
+    };
+    expect(buildBlock([started, uncheckedHigh], [], []).challenge?.verdict).toBe("CONCERNS");
+
+    const unsettledCrit: StatusEvent = {
+      type: "step-done",
+      workflow: "build",
+      step: "build-challenge",
+      status: "DONE",
+      parentSha: "",
+      artifacts: [],
+      attempt: 1,
+      round: 1,
+      verdict: "PASS",
+      failures: 0,
+      at: "2026-10-01T00:01:00Z",
+      challengeFindings: [
+        {
+          id: "C1-1",
+          key: "src/c.ts:5|CRITICAL|Possible critical finding",
+          severity: "CRITICAL",
+          location: "src/c.ts:5",
+          title: "Possible critical finding",
+          goal: "in",
+          confidence: "possible",
+          confidenceMarked: true,
+        },
+      ],
+    };
+    const unsettledCheck: StatusEvent = {
+      type: "finding-check",
+      workflow: "build",
+      at: "2026-10-01T00:02:00Z",
+      id: "C1-1",
+      key: "src/c.ts:5|CRITICAL|Possible critical finding",
+      step: "build-challenge",
+      round: 1,
+      attempt: 1,
+      result: "unsettled",
+      basis: "ran",
+      why: "inconclusive",
+      evidence: { run: "pnpm test", files: ["src/c.ts"] },
+      sha: "",
+    };
+    expect(buildBlock([started, unsettledCrit, unsettledCheck], [], []).challenge?.verdict).toBe(
+      "FAIL",
+    );
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index 61e6b1e41..38867b808 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -42,7 +42,8 @@ import {
 import { git, readAncestry } from "../lib.js";
 import { appendLedgerRows } from "./ledgers.js";
 import { readStatusEvents } from "./status.js";
-import { parsePlanBlocks } from "./plan-blocks.js";
+import { parsePlanBlocks, type PlanTaskBlock } from "./plan-blocks.js";
+import { deriveFindingStatuses, reviewVerdict, snapshotFindings } from "./review-findings.js";
 import { readTestFirst } from "./tests.js";
 
 type Row = StatusEvent & Record<string, unknown>;
@@ -264,10 +265,13 @@ export function buildBlock(
     .filter((r) => r.type === "challenge-gate")
     .at(-1);
   let findings: NonNullable<NonNullable<BuildBlock["challenge"]>["findings"]> | null = null;
+  let challengeVerdict: string | null = ch ? str(ch.verdict) : null;
   if (ch !== undefined) {
     const f = { CRITICAL: 0, HIGH: 0, MEDIUM: 0, LOW: 0 };
+    const allPlanTasks: PlanTaskBlock[] = [];
     for (const file of plans.filter((p) => fs.existsSync(p)))
       for (const t of parsePlanBlocks(fs.readFileSync(file, "utf-8")).tasks) {
+        allPlanTasks.push(t);
         const sev = APPENDED_SEVERITY.exec(t.text)?.[1] as keyof typeof f | undefined;
         if (sev !== undefined && sev !== "LOW") f[sev]++;
       }
@@ -282,6 +286,28 @@ export function buildBlock(
         .map((r) => String(r.key)),
     ).size;
     findings = { total: f.CRITICAL + f.HIGH + f.MEDIUM + f.LOW, ...f };
+    const round = typeof ch.round === "number" ? ch.round : 1;
+    const snap = snapshotFindings(ch.challengeFindings, { prefix: "C", round });
+    if (snap !== undefined) {
+      const derived = deriveFindingStatuses({
+        findings: snap,
+        rows,
+        workflow: "build",
+        step: "build-challenge",
+        round,
+        planTasks: allPlanTasks,
+      });
+      challengeVerdict = reviewVerdict({
+        headerVerdict: str(ch.verdict) ?? "PASS",
+        derived: derived.findings,
+      });
+    } else if (ch.challengeFindings === null) {
+      challengeVerdict = reviewVerdict({
+        headerVerdict: str(ch.verdict) ?? "PASS",
+        derived: [],
+        missingReport: true,
+      });
+    }
   }
   return {
     verify,
@@ -289,7 +315,7 @@ export function buildBlock(
     holistic: hol ? { verdict: str(hol.verdict), failures: num(hol.failures) } : null,
     challenge: ch
       ? {
-          verdict: str(ch.verdict),
+          verdict: challengeVerdict,
           findings,
           ...(gate === undefined
             ? {}
diff --git a/.bkit/core/engine/commands/workflow/status.test.ts b/.bkit/core/engine/commands/workflow/status.test.ts
index 9a5a9d732..0a676d3b1 100644
--- a/.bkit/core/engine/commands/workflow/status.test.ts
+++ b/.bkit/core/engine/commands/workflow/status.test.ts
@@ -2590,4 +2590,54 @@ describe("bkit status resume with an unticked takeover task", () => {
       verificationRecovery: { scope: "build" },
     });
   });
+
+  it("status resume computes allowance-aware challengeMax and challengeDone false after UNSETTLED Try again grant", async () => {
+    const dir = tmp();
+    fs.writeFileSync(
+      path.join(dir, "package.json"),
+      JSON.stringify({ bkit: { workflows: { build: { challenge: { maxAttempts: 2 } } } } }),
+    );
+    const file = path.join(dir, "status.jsonl");
+    const baseRows = [
+      {
+        type: "workflow-started",
+        workflow: "build",
+        at: "2026-10-01T00:00:00Z",
+        limits: { "build.challenge": { ask: false, max: 2 } },
+      },
+      done("build", "build-challenge", "2026-10-01T00:01:00Z", {
+        attempt: 1,
+        round: 1,
+        verdict: "CONCERNS",
+      }),
+      done("build", "build-plan-tasks", "2026-10-01T00:02:00Z", { group: 2, verdict: "PASS" }),
+      done("build", "build-challenge", "2026-10-01T00:03:00Z", {
+        attempt: 2,
+        round: 2,
+        verdict: "CONCERNS",
+      }),
+      done("build", "build-run-tests", "2026-10-01T00:04:00Z", { attempt: 1, verdict: "PASS" }),
+    ];
+
+    // Before the allowance grant, round 2 is the max so challengeDone is true.
+    fs.writeFileSync(file, baseRows.map((r) => JSON.stringify(r)).join("\n") + "\n");
+    const before = await run(["status", "resume", `--file=${file}`, "--workflow=build"], dir);
+    expect(before.code, before.err).toBe(0);
+    expect(before.json).toMatchObject({ challengeDone: true, challengeRound: 2 });
+
+    // After the UNSETTLED Try again allowance grant, effective challengeMax rises to 4.
+    fs.appendFileSync(
+      file,
+      `${JSON.stringify({
+        type: "allowance-granted",
+        workflow: "build",
+        at: "2026-10-01T00:05:00Z",
+        point: "build.challenge",
+        value: 2,
+      })}\n`,
+    );
+    const after = await run(["status", "resume", `--file=${file}`, "--workflow=build"], dir);
+    expect(after.code, after.err).toBe(0);
+    expect(after.json).toMatchObject({ challengeDone: false, challengeRound: 3 });
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/status.ts b/.bkit/core/engine/commands/workflow/status.ts
index c3b4c443a..ded112370 100644
--- a/.bkit/core/engine/commands/workflow/status.ts
+++ b/.bkit/core/engine/commands/workflow/status.ts
@@ -43,6 +43,7 @@ import {
   type FlagValue,
   type RunContext,
 } from "../lib.js";
+import { frozenAskSetting, grantCount } from "./counters.js";
 import { fixTestStep, gatedCheckStep } from "./loops.js";
 import {
   gateRerun,
@@ -998,7 +999,7 @@ export const statusCommand: CommandSpec = {
         questions:
           "the number of questions in the active run's open decision file (the loop question included; 0 while its text or its missing decision-counts row fails decisions check), or null when no decision is open",
         counted:
-          "whether a decision-counts row names the active run's open decision file (false only for an old file with questions, or a CHALLENGE, CHANGED_TESTS or UNPROVEN pause), or null when no decision is open",
+          "whether a decision-counts row names the active run's open decision file (false only for an old file with questions, or a CHALLENGE, CHANGED_TESTS, UNPROVEN, UNSETTLED or CHECK_HARM pause), or null when no decision is open",
         testVerdict:
           "debug: the verdict of the active run's last DONE debug-run-tests row (PASS|CONCERNS|FAIL), or null; other workflows null",
         testSource: "debug: that row's source (local|ci), or null; other workflows null",
@@ -1019,7 +1020,14 @@ export const statusCommand: CommandSpec = {
           );
         const file = statusFile(ctx);
         const root = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
-        const challengeMax = readBkitConfig(root).asks["build.challenge"].max;
+        const baseChallengeMax =
+          (fs.existsSync(file)
+            ? frozenAskSetting(file, "build", "build.challenge")?.max
+            : undefined) ?? readBkitConfig(root).asks["build.challenge"].max;
+        const challengeGrants = fs.existsSync(file)
+          ? grantCount(file, "build", "build.challenge", undefined, false)
+          : 0;
+        const challengeMax = baseChallengeMax * (1 + challengeGrants);
         const runs = fs.existsSync(file) ? readRuns(file) : [];
         const plan = workflow === "build" ? readRunPlan(file) : null;
         const openTakeover = plan !== null && hasOpenTakeover(plan.text, file);
diff --git a/.bkit/core/engine/commands/workflow/step-table.ts b/.bkit/core/engine/commands/workflow/step-table.ts
index 584168122..39b6fc628 100644
--- a/.bkit/core/engine/commands/workflow/step-table.ts
+++ b/.bkit/core/engine/commands/workflow/step-table.ts
@@ -226,6 +226,7 @@ export const DECISION_ROUTES: Readonly<
   build: {
     step: "build-decision",
     routes: {
+      challenge: "build-challenge",
       fix: "build-plan-tasks",
       verify: "build-plan-verify",
       holistic: "build-plan-verify-holistic",
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index f3caf2308..6345290c7 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -1750,7 +1750,16 @@ describe("bkit steps finish", () => {
     const r = await run(cwd, args);
     expect(r.code).toBe(0);
     expect(r.json.row.challengeFindings).toEqual([
-      { severity: "CRITICAL", location: "a.ts:10", title: "Handle missing value.", goal: "in" },
+      {
+        id: "C1-1",
+        key: "a.ts:10|CRITICAL|Handle missing value.",
+        severity: "CRITICAL",
+        location: "a.ts:10",
+        title: "Handle missing value.",
+        goal: "in",
+        confidence: "likely",
+        confidenceMarked: false,
+      },
     ]);
     write(
       cwd,
@@ -6490,3 +6499,129 @@ describe("bkit steps finish — plan tick rollback and Tasks validation", () =>
     expect(badPlan.json).toBeUndefined();
   });
 });
+
+describe("steps finish build-challenge shared findings", () => {
+  const challengeArgs = [
+    "steps",
+    "finish",
+    "--file=logs/status.jsonl",
+    "--workflow=build",
+    "--step=build-challenge",
+    "--attempt=1",
+    "--field=round=1",
+    "--agent=bkit-build-challenge-1",
+    "--artifact=logs/challenge.md",
+    "--commit=none",
+  ];
+
+  it("steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence", async () => {
+    const cwd = repo();
+    write(
+      cwd,
+      "logs/challenge.md",
+      [
+        "Verdict: FAIL",
+        "Failures: 1",
+        "<!-- verdict:end -->",
+        "## Findings Log",
+        "<!-- bkit:task 1 start -->",
+        "- [ ] **TASK 1:** Handle missing value.",
+        "  **Severity:** CRITICAL · **Fixable:** true · **Location:** `a.ts:10` · **Confidence:** possible · **Evidence:** `a.ts:10`",
+        "  - **DONE WHEN:** Missing values work.",
+        "  - **TEST FIRST:**",
+        "    - `a.test.ts` `missing value` fails on null",
+        "<!-- bkit:task 1 end -->",
+      ].join("\n"),
+    );
+
+    const ok = await run(cwd, challengeArgs);
+    expect(ok.code, ok.err).toBe(0);
+    const snapshot = ok.json.row.challengeFindings as Array<Record<string, unknown>>;
+    expect(snapshot).toHaveLength(1);
+    expect(snapshot[0]).toEqual({
+      id: "C1-1",
+      key: "a.ts:10|CRITICAL|Handle missing value.",
+      severity: "CRITICAL",
+      location: "a.ts:10",
+      title: "Handle missing value.",
+      goal: "in",
+      confidence: "possible",
+      confidenceMarked: true,
+    });
+    expect("status" in snapshot[0]!).toBe(false);
+
+    const cwdBad = repo();
+    write(
+      cwdBad,
+      "logs/challenge.md",
+      [
+        "Verdict: FAIL",
+        "Failures: 1",
+        "<!-- verdict:end -->",
+        "## Findings Log",
+        "<!-- bkit:task 1 start -->",
+        "- [ ] **TASK 1:** Handle missing value.",
+        "  **Severity:** CRITICAL · **Fixable:** true · **Location:** `a.ts:10` · **Confidence:** maybe",
+        "  - **DONE WHEN:** Missing values work.",
+        "  - **TEST FIRST:**",
+        "    - `a.test.ts` `missing value` fails on null",
+        "<!-- bkit:task 1 end -->",
+      ].join("\n"),
+    );
+
+    const bad = await run(cwdBad, challengeArgs);
+    expect(bad.code).toBe(6);
+    expect(bad.json.reask).toMatchObject({
+      agent: "bkit-build-challenge-1",
+      artifact: "logs/challenge.md",
+    });
+    expect(bad.json.problem).toContain("Confidence");
+  });
+
+  it("steps finish warns and appends best-effort friction row when all findings omit confidence", async () => {
+    const unmarkedReport = [
+      "Verdict: FAIL",
+      "Failures: 1",
+      "<!-- verdict:end -->",
+      "## Findings Log",
+      "<!-- bkit:task 1 start -->",
+      "- [ ] **TASK 1:** Handle missing value.",
+      "  **Severity:** CRITICAL · **Fixable:** true · **Location:** `a.ts:10`",
+      "  - **DONE WHEN:** Missing values work.",
+      "  - **TEST FIRST:**",
+      "    - `a.test.ts` `missing value` fails on null",
+      "<!-- bkit:task 1 end -->",
+    ].join("\n");
+
+    const cwd = repo();
+    write(cwd, "logs/challenge.md", unmarkedReport);
+    vi.stubEnv("BKIT_ENGINE_JOURNAL", "on");
+    try {
+      const r = await run(cwd, challengeArgs);
+      expect(r.code, r.err).toBe(0);
+      expect(r.err).toMatch(/omit.*Confidence|unmarked/i);
+      const frictionPath = path.join(cwd, ".bkit", "friction.jsonl");
+      expect(fs.existsSync(frictionPath)).toBe(true);
+      const rows = fs
+        .readFileSync(frictionPath, "utf-8")
+        .trim()
+        .split("\n")
+        .filter(Boolean)
+        .map((line) => JSON.parse(line) as Record<string, unknown>);
+      expect(rows.some((row) => /confidence/i.test(JSON.stringify(row)))).toBe(true);
+
+      // Failing open when .bkit/friction.jsonl cannot be written (directory blocks file append).
+      const cwdFailOpen = repo();
+      fs.mkdirSync(path.join(cwdFailOpen, ".bkit", "friction.jsonl"), { recursive: true });
+      write(cwdFailOpen, "logs/challenge.md", unmarkedReport);
+      const rFailOpen = await run(cwdFailOpen, challengeArgs);
+      expect(rFailOpen.code, rFailOpen.err).toBe(0);
+      expect(rFailOpen.err).toMatch(/omit.*Confidence|unmarked/i);
+      const snap = rFailOpen.json.row.challengeFindings as Array<Record<string, unknown>>;
+      expect(snap).toHaveLength(1);
+      expect(snap[0]?.confidenceMarked).toBe(false);
+    } finally {
+      vi.unstubAllEnvs();
+    }
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 2a051bfe1..84c77868a 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -50,13 +50,17 @@ import { isResumable, runProgress, WORKFLOW_STEPS } from "./step-table.js";
 import { planFiles } from "./run-facts.js";
 import { decisionHeader, skipProblem, sourceChangedSinceVerify } from "./open-decision.js";
 import {
+  activeRunRows,
+  assignFindingIds,
   countedItems,
   findingGoal,
   mergeFindings,
+  orderReportPaths,
   parseFindings,
   reportSection,
   reviewSectionText,
   sectionLines,
+  snapshotFindings,
   type ReportLine,
 } from "./review-findings.js";
 import { fidProblem, normaliseFid, readIssueTracker } from "./fids.js";
@@ -1651,19 +1655,72 @@ async function finish(ctx: RunContext): Promise<number> {
   delete fields.Strategy;
   if (workflow === "build" && step === "build-challenge") {
     try {
-      extras.challengeFindings = mergeFindings(
-        artifacts
-          .filter((a) => !isUrl(a))
-          .map((a) =>
-            parseFindings(fs.readFileSync(path.resolve(ctx.cwd, a), "utf-8"), a, ctx.cwd),
-          ),
+      const reportPaths = orderReportPaths(artifacts.filter((a) => !isUrl(a)));
+      const merged = mergeFindings(
+        reportPaths.map((a) =>
+          parseFindings(fs.readFileSync(path.resolve(ctx.cwd, a), "utf-8"), a, ctx.cwd),
+        ),
         new Set(),
-      ).findings.map((f) => ({
+      );
+      const roundNum =
+        typeof extras.round === "number" && Number.isInteger(extras.round) && extras.round > 0
+          ? extras.round
+          : 1;
+      const priorIds = new Set<string>();
+      if (fs.existsSync(file)) {
+        for (const r of activeRunRows(readStatusRows(file), workflow)) {
+          if (r.type !== "step-done" || r.step !== "build-challenge") continue;
+          const snap = snapshotFindings(r.challengeFindings, {
+            prefix: "C",
+            round: typeof r.round === "number" ? r.round : 1,
+          });
+          if (snap) for (const item of snap) priorIds.add(item.id);
+        }
+      }
+      const { findings: withIds } = assignFindingIds(merged.findings, {
+        prefix: "C",
+        round: roundNum,
+        priorIds,
+      });
+      extras.challengeFindings = withIds.map((f) => ({
+        id: f.id,
+        key: f.key,
         severity: f.severity,
         location: f.location,
         title: f.title,
         goal: findingGoal(f),
+        confidence: f.confidence,
+        confidenceMarked: f.confidenceMarked,
+        ...(f.prior !== undefined ? { prior: f.prior } : {}),
       }));
+      if (withIds.length > 0 && merged.unmarkedConfidence === withIds.length) {
+        ctx.log(
+          `[bkit-steps] all ${withIds.length} finding(s) omit Confidence (unmarkedConfidence=${merged.unmarkedConfidence}); defaulting to likely`,
+        );
+        if (journalEnabled()) {
+          try {
+            const top = repoRoot(ctx.cwd);
+            const row = frictionRow({
+              workflow,
+              step,
+              noun: "steps",
+              verb: "finish",
+              code: null,
+              bookRoot: top,
+              parentSha: git(top, ["rev-parse", "HEAD"]) ?? undefined,
+            });
+            row["key"] = `steps-finish-unmarked-confidence/${step}`;
+            row["category"] = "agent-rework";
+            row["severity"] = "LOW";
+            row["summary"] = "all build-challenge findings omitted Confidence";
+            row["description"] =
+              `\`bkit steps finish\` saw ${withIds.length} finding(s) in ${step} with no **Confidence:** field; all defaulted to likely.`;
+            appendFrictionRow(top, row);
+          } catch (frictionError) {
+            ctx.log(`unmarked-confidence friction row skipped: ${String(frictionError)}`);
+          }
+        }
+      }
     } catch (error) {
       extras.challengeFindings = null;
       ctx.log(
diff --git a/.bkit/core/engine/commands/workflow/summary-findings.test.ts b/.bkit/core/engine/commands/workflow/summary-findings.test.ts
index aaf9eef08..76adc90d5 100644
--- a/.bkit/core/engine/commands/workflow/summary-findings.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary-findings.test.ts
@@ -3,7 +3,7 @@ import { createHash } from "node:crypto";
 import { outOfGoalDeferralKey } from "./challenge";
 import { challengeResolution, taskVerified } from "./summary-findings";
 import { parsePlanBlocks } from "./plan-blocks";
-import type { SummaryInput } from "./summary";
+import { buildSummary, type SummaryInput } from "./summary";
 
 const readFiles = (files: Record<string, string>) => (p: string) => files[p] ?? null;
 
@@ -94,7 +94,7 @@ describe("challenge resolution evidence", () => {
     }));
     const resolve = (over: Partial<SummaryInput> = {}) =>
       challengeResolution(input({ rows: [row], deferrals, ...over }), row, 0, []);
-    expect(resolve()).toEqual({
+    expect(resolve()).toMatchObject({
       failures: [],
       concerns: [`build-challenge round 1: MEDIUM ${location}, out of goal — deferred`],
       resolved: [`build-challenge round 1: MEDIUM ${location}, resolved by closed deferral`],
@@ -246,4 +246,259 @@ describe("challenge resolution evidence", () => {
       `build-challenge round 1: MEDIUM ${location}, resolved by closed deferral`,
     ]);
   });
+
+  it("challengeResolution matches accepts by finding key so a second finding at the same line stays unresolved", () => {
+    const started = {
+      type: "workflow-started",
+      workflow: "build",
+      at: "2026-10-01T00:00:00Z",
+    };
+    const row = {
+      ...finding,
+      attempt: 1,
+      verdict: "CONCERNS",
+      challengeFindings: [
+        {
+          id: "C1-1",
+          key: "src/same.ts:10|HIGH|First bug",
+          severity: "HIGH",
+          location: "src/same.ts:10",
+          title: "First bug",
+          goal: "in",
+          confidence: "likely",
+          confidenceMarked: true,
+        },
+        {
+          id: "C1-2",
+          key: "src/same.ts:10|HIGH|Second bug",
+          severity: "HIGH",
+          location: "src/same.ts:10",
+          title: "Second bug",
+          goal: "in",
+          confidence: "likely",
+          confidenceMarked: true,
+        },
+        {
+          id: "C1-3",
+          key: "src/legacy.ts:5|HIGH|Legacy bug",
+          severity: "HIGH",
+          location: "src/legacy.ts:5",
+          title: "Legacy bug",
+          goal: "in",
+          confidence: "likely",
+          confidenceMarked: true,
+        },
+      ],
+    };
+    const dec = [
+      "Status: DECIDED",
+      "Question: CHALLENGE",
+      "Run: 2026-10-01T00:00:00Z",
+      "",
+      "**Q1 — Task 3 C1-1 [src/same.ts:10]:** First bug.",
+      "Decision: A) Accept — known tradeoff",
+      "",
+      "**Q2 — Legacy gap in `src/legacy.ts:5`:** pre-P-1 accept without finding id.",
+      "Decision: Accept — legacy accept",
+      "",
+    ].join("\n");
+    const resolved = challengeResolution(
+      input({
+        rows: [started, row],
+        decisionFiles: ["log/build-decision-1-1.md"],
+        read: readFiles({
+          "log/status.jsonl": `${JSON.stringify(started)}\n`,
+          "log/build-decision-1-1.md": dec,
+        }),
+      }),
+      row,
+      1,
+      [],
+    );
+    expect(resolved?.failures).toEqual([]);
+    expect(resolved?.concerns).toContain(
+      "build-challenge round 1: HIGH src/same.ts:10, accepted limitation",
+    );
+    expect(resolved?.concerns).toContain(
+      "build-challenge round 1: HIGH src/legacy.ts:5, accepted limitation",
+    );
+    expect(resolved?.concerns).toContain("build-challenge round 1: HIGH src/same.ts:10");
+  });
+
+  it("build summary lists rejected findings with read-based rejections apart, unsettled High or Critical findings, and unmarkedConfidence", () => {
+    const started = {
+      type: "workflow-started",
+      workflow: "build",
+      at: "2026-10-01T00:00:00Z",
+    };
+    const row = {
+      ...finding,
+      attempt: 1,
+      verdict: "CONCERNS",
+      challengeFindings: [
+        {
+          id: "C1-1",
+          key: "src/ran-rej.ts:10|HIGH|Ran rejection",
+          severity: "HIGH",
+          location: "src/ran-rej.ts:10",
+          title: "Ran rejection",
+          goal: "in",
+          confidence: "possible",
+          confidenceMarked: true,
+        },
+        {
+          id: "C1-2",
+          key: "src/read-rej.ts:20|HIGH|Read rejection",
+          severity: "HIGH",
+          location: "src/read-rej.ts:20",
+          title: "Read rejection",
+          goal: "in",
+          confidence: "possible",
+          confidenceMarked: true,
+        },
+        {
+          id: "C1-3",
+          key: "src/uns.ts:30|CRITICAL|Unsettled critical",
+          severity: "CRITICAL",
+          location: "src/uns.ts:30",
+          title: "Unsettled critical",
+          goal: "in",
+          confidence: "possible",
+          confidenceMarked: true,
+        },
+        {
+          id: "C1-4",
+          key: "src/unmarked.ts:40|MEDIUM|Unmarked medium",
+          severity: "MEDIUM",
+          location: "src/unmarked.ts:40",
+          title: "Unmarked medium",
+          goal: "in",
+          confidence: "likely",
+          confidenceMarked: false,
+        },
+      ],
+    };
+    const checks = [
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-10-01T00:01:00Z",
+        id: "C1-1",
+        key: "src/ran-rej.ts:10|HIGH|Ran rejection",
+        step: "build-challenge",
+        round: 1,
+        attempt: 1,
+        result: "rejected",
+        basis: "ran",
+        why: "repro script passed without throwing",
+        evidence: { run: "pnpm test", files: ["src/ran-rej.ts"] },
+        sha: "",
+      },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-10-01T00:02:00Z",
+        id: "C1-2",
+        key: "src/read-rej.ts:20|HIGH|Read rejection",
+        step: "build-challenge",
+        round: 1,
+        attempt: 1,
+        result: "rejected",
+        basis: "read",
+        why: "caller validates before entry",
+        evidence: { run: "read", files: ["src/read-rej.ts"] },
+        sha: "",
+      },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-10-01T00:03:00Z",
+        id: "C1-3",
+        key: "src/uns.ts:30|CRITICAL|Unsettled critical",
+        step: "build-challenge",
+        round: 1,
+        attempt: 1,
+        result: "unsettled",
+        basis: "ran",
+        why: "race could not be forced locally",
+        evidence: { run: "pnpm test", files: ["src/uns.ts"] },
+        sha: "",
+      },
+    ];
+    const summary = buildSummary(
+      input({
+        rows: [started, row, ...checks],
+        plans: [],
+      }),
+    );
+    expect(summary.markdown).toMatch(/rejected/i);
+    expect(summary.markdown).toContain("src/ran-rej.ts:10");
+    expect(summary.markdown).toContain("src/read-rej.ts:20");
+    expect(summary.markdown).toMatch(/read-based|read\b/i);
+    expect(summary.markdown).toMatch(/unsettled/i);
+    expect(summary.markdown).toContain("src/uns.ts:30");
+    expect(summary.markdown).toMatch(/unmarkedConfidence|unmarked confidence/i);
+  });
+
+  it("floors raw PASS on missing/unreadable challengeFindings null and refuses to treat a floored later row as PASS", () => {
+    const started = {
+      type: "workflow-started",
+      workflow: "build",
+      at: "2026-10-01T00:00:00Z",
+    };
+    const missingRow = {
+      ...finding,
+      verdict: "PASS",
+      challengeFindings: null,
+    };
+    const summaryMissing = buildSummary(input({ rows: [started, missingRow, verify] }));
+    expect(summaryMissing.verdict).toBe("CONCERNS");
+
+    const earlierNoSnap = {
+      ...finding,
+      attempt: 1,
+      round: 1,
+      verdict: "CONCERNS",
+      challengeFindings: undefined,
+    };
+    const laterFlooredPass = {
+      ...finding,
+      attempt: 2,
+      round: 2,
+      verdict: "PASS",
+      challengeFindings: [
+        {
+          id: "C2-1",
+          key: "src/x.ts:10|HIGH|Unchecked bug",
+          severity: "HIGH",
+          location: "src/x.ts:10",
+          title: "Unchecked bug",
+          goal: "in",
+          confidence: "possible",
+          confidenceMarked: true,
+        },
+      ],
+    };
+    const verifiedTask = {
+      ...task,
+      title: "Unchecked bug",
+      done: true,
+      text: "- [x] **TASK 3:** Unchecked bug\n  **Severity:** HIGH · **Location:** `src/x.ts:10` · **Round:** 1\n",
+    };
+    const verifyDone = {
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-verify",
+      group: 2,
+      verdict: "PASS",
+      artifacts: [],
+    };
+    const resolved = challengeResolution(
+      input({ rows: [started, earlierNoSnap, verifyDone, laterFlooredPass] }),
+      earlierNoSnap,
+      1,
+      [verifiedTask],
+    );
+    expect(resolved).toBeUndefined();
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/summary-findings.ts b/.bkit/core/engine/commands/workflow/summary-findings.ts
index d333c4cd4..0bcbbfe47 100644
--- a/.bkit/core/engine/commands/workflow/summary-findings.ts
+++ b/.bkit/core/engine/commands/workflow/summary-findings.ts
@@ -1,16 +1,21 @@
-import { matchesChallengeDeferral } from "./challenge.js";
+import { matchesChallengeDeferral, resolveAcceptedFindings } from "./challenge.js";
 import {
-  parseFindings,
+  assignFindingIds,
+  deriveFindingStatuses,
+  findingGoal,
+  findingKey,
   mergeFindings,
   normalizeLocation,
-  findingKey,
-  findingGoal,
+  parseFindings,
+  reviewVerdict,
   snapshotFindings,
-  type Finding,
+  type CheckBasis,
+  type ReviewVerdict,
+  type SnapshotFinding,
 } from "./review-findings.js";
+import type { StatusRow } from "../../ledgers/status.js";
 import type { PlanTaskBlock } from "./plan-blocks.js";
 import type { SummaryInput } from "./summary.js";
-import { decisionItems } from "./open-decision.js";
 
 type Row = Record<string, unknown>;
 type Task = PlanTaskBlock & { path: string };
@@ -59,10 +64,66 @@ export function taskVerified(input: SummaryInput, task: Task, after: number): bo
   });
 }
 
+export interface RejectedSummaryItem {
+  id: string;
+  severity: string;
+  location: string;
+  title: string;
+  basis: CheckBasis;
+  why: string;
+}
+
+export interface UnsettledSummaryItem {
+  id: string;
+  severity: string;
+  location: string;
+  title: string;
+  why?: string;
+}
+
 export interface ChallengeResolution {
   resolved: string[];
   failures: string[];
   concerns: string[];
+  rejected: RejectedSummaryItem[];
+  unsettledHigh: UnsettledSummaryItem[];
+  unmarkedConfidence: number;
+  effectiveVerdict: ReviewVerdict;
+  flooredVerdict: ReviewVerdict;
+}
+
+/** Derive the floored `reviewVerdict` for a single `build-challenge` `step-done` row. */
+export function challengeRowVerdict(input: SummaryInput, row: Row, tasks: Task[]): ReviewVerdict {
+  const header = typeof row.verdict === "string" ? row.verdict : "PASS";
+  const round = typeof row.round === "number" ? row.round : 1;
+  const snap = snapshotFindings(row.challengeFindings, { prefix: "C", round });
+  if (snap === undefined) {
+    return reviewVerdict({
+      headerVerdict: header,
+      derived: [],
+      ...(row.challengeFindings === null ? { missingReport: true } : {}),
+    });
+  }
+  const accepted = resolveAcceptedFindings({
+    decisionFiles: input.decisionFiles,
+    read: input.read,
+    cwd: input.root ?? process.cwd(),
+    rows: input.rows as StatusRow[],
+    workflow: "build",
+    fallbackFindings: snap,
+  });
+  const derived = deriveFindingStatuses({
+    findings: snap,
+    rows: input.rows as StatusRow[],
+    workflow: "build",
+    step: "build-challenge",
+    round,
+    planTasks: tasks,
+    acceptedKeys: accepted.keys,
+    acceptedLocations: accepted.locations,
+    cwd: input.root ?? process.cwd(),
+  });
+  return reviewVerdict({ headerVerdict: header, derived: derived.findings });
 }
 
 /** Unreadable or incomplete evidence leaves the recorded assessment unresolved. */
@@ -89,7 +150,7 @@ export function challengeResolution(
       ),
     );
     if (
-      latest.verdict !== "PASS" ||
+      challengeRowVerdict(input, latest, tasks) !== "PASS" ||
       !paths.every((p) => artifacts(latest).includes(p)) ||
       roundTasks.length === 0 ||
       !roundTasks.every((t) => taskVerified(input, t, index))
@@ -101,32 +162,115 @@ export function challengeResolution(
       ],
       failures: [],
       concerns: [],
+      rejected: [],
+      unsettledHigh: [],
+      unmarkedConfidence: 0,
+      effectiveVerdict: "PASS",
+      flooredVerdict: "PASS",
     };
   }
-  let findings: Array<Pick<Finding, "severity" | "location" | "title"> & { goal: "in" | "out" }>;
+  let findings: SnapshotFinding[];
   if (row.challengeFindings !== undefined) {
-    const snapshot = snapshotFindings(row.challengeFindings);
+    const snapshot = snapshotFindings(row.challengeFindings, { prefix: "C", round });
     if (snapshot === undefined) return undefined;
     findings = snapshot;
   } else {
     const reports = paths.map((p) => input.read(p));
     if (reports.some((t) => t === null)) return undefined;
     try {
-      findings = mergeFindings(
+      const merged = mergeFindings(
         reports.map((t, i) => parseFindings(t!, paths[i]!, input.root ?? process.cwd())),
         new Set(),
-      ).findings.map((f) => ({ ...f, goal: findingGoal(f) }));
+      );
+      findings = assignFindingIds(merged.findings, { prefix: "C", round }).findings.map((f) => ({
+        id: f.id,
+        key: f.key,
+        severity: f.severity,
+        location: f.location,
+        title: f.title,
+        goal: findingGoal(f),
+        confidence: f.confidence,
+        confidenceMarked: f.confidenceMarked,
+        ...(f.prior !== undefined ? { prior: f.prior } : {}),
+      }));
     } catch (error) {
+      const header = typeof row.verdict === "string" ? row.verdict : "FAIL";
       return {
         resolved: [],
         failures: row.verdict === "FAIL" ? [`build-challenge FAIL: ${String(error)}`] : [],
         concerns: row.verdict === "CONCERNS" ? [`build-challenge CONCERNS: ${String(error)}`] : [],
+        rejected: [],
+        unsettledHigh: [],
+        unmarkedConfidence: 0,
+        effectiveVerdict: header === "FAIL" ? "FAIL" : header === "CONCERNS" ? "CONCERNS" : "PASS",
+        flooredVerdict: "PASS",
       };
     }
   }
   if (findings.length === 0) return undefined;
-  const result: ChallengeResolution = { resolved: [], failures: [], concerns: [] };
-  for (const f of findings) {
+
+  const accepted = resolveAcceptedFindings({
+    decisionFiles: input.decisionFiles,
+    read: input.read,
+    cwd: input.root ?? process.cwd(),
+    rows: input.rows as StatusRow[],
+    workflow: "build",
+    fallbackFindings: findings,
+  });
+  const derivedResult = deriveFindingStatuses({
+    findings,
+    rows: input.rows as StatusRow[],
+    workflow: "build",
+    step: "build-challenge",
+    round,
+    planTasks: tasks,
+    acceptedKeys: accepted.keys,
+    acceptedLocations: accepted.locations,
+    cwd: input.root ?? process.cwd(),
+  });
+  const effectiveVerdict = reviewVerdict({
+    headerVerdict: typeof row.verdict === "string" ? row.verdict : "PASS",
+    derived: derivedResult.findings,
+  });
+  const flooredVerdict = reviewVerdict({
+    headerVerdict: "PASS",
+    derived: derivedResult.findings,
+  });
+  const unmarkedConfidence = findings.filter((f) => !f.confidenceMarked).length;
+
+  const result: ChallengeResolution = {
+    resolved: [],
+    failures: [],
+    concerns: [],
+    rejected: [],
+    unsettledHigh: [],
+    unmarkedConfidence,
+    effectiveVerdict,
+    flooredVerdict,
+  };
+  for (const d of derivedResult.findings) {
+    if (d.status === "rejected") {
+      const rejCheck = d.checks.filter((c) => c.result === "rejected").at(-1);
+      result.rejected.push({
+        id: d.id,
+        severity: d.severity,
+        location: d.location,
+        title: d.title,
+        basis: rejCheck?.basis ?? "ran",
+        why: rejCheck?.why ?? "",
+      });
+      continue;
+    }
+    if (d.unsettled && (d.severity === "HIGH" || d.severity === "CRITICAL")) {
+      const lastCheck = d.checks.at(-1);
+      result.unsettledHigh.push({
+        id: d.id,
+        severity: d.severity,
+        location: d.location,
+        title: d.title,
+        ...(lastCheck?.why ? { why: lastCheck.why } : {}),
+      });
+    }
     const matches = tasks.filter((t) => {
       const location = /\*\*Location:\*\*\s*([^\n·]+)/.exec(t.text)?.[1];
       const severity = /\*\*Severity:\*\*\s*(\w+)/.exec(t.text)?.[1];
@@ -136,39 +280,31 @@ export function challengeResolution(
         normalizedLocation !== null &&
         severity !== undefined &&
         findingKey(normalizedLocation, severity, t.title) ===
-          findingKey(f.location, f.severity, f.title) &&
+          findingKey(d.location, d.severity, d.title) &&
         rounds.includes(round)
       );
     });
-    const label = `build-challenge round ${round}: ${f.severity} ${f.location}`;
-    const accepted = input.decisionFiles.some((p) =>
-      decisionItems(input.read, p).some(
-        (item) =>
-          /^Accept\b/.test(item.decision ?? "") &&
-          [...item.text.matchAll(/(?<![\w@./-])[\w@./-]*[A-Za-z_][\w@./-]*:\d+/g)].some(
-            (m) => normalizeLocation(m[0], input.root ?? process.cwd()) === f.location,
-          ),
-      ),
-    );
-    const outOfGoal = f.severity !== "LOW" && f.goal === "out";
+    const label = `build-challenge round ${round}: ${d.severity} ${d.location}`;
+    const isAccepted = accepted.keys.has(d.key) || accepted.locations.has(d.location);
+    const outOfGoal = d.severity !== "LOW" && d.goal === "out";
     const rowFor = (status: string) =>
-      (f.severity === "LOW" || outOfGoal) &&
+      (d.severity === "LOW" || outOfGoal) &&
       input.deferrals.some(
-        (d) =>
-          d.status === status &&
-          typeof d.key === "string" &&
-          matchesChallengeDeferral(d.key, input.fid, f) &&
-          typeof d.source === "string" &&
-          normalizeLocation(d.source, input.root ?? process.cwd()) === f.location,
+        (def) =>
+          def.status === status &&
+          typeof def.key === "string" &&
+          matchesChallengeDeferral(def.key, input.fid, d) &&
+          typeof def.source === "string" &&
+          normalizeLocation(def.source, input.root ?? process.cwd()) === d.location,
       );
-    if (accepted) result.concerns.push(`${label}, accepted limitation`);
+    if (isAccepted) result.concerns.push(`${label}, accepted limitation`);
     else if (rowFor("CLOSED")) result.resolved.push(`${label}, resolved by closed deferral`);
     else if (outOfGoal && rowFor("OPEN")) result.concerns.push(`${label}, out of goal — deferred`);
     else if (matches.length === 1 && taskVerified(input, matches[0]!, index))
       result.resolved.push(
         `${label}, resolved by build-plan-verify (group ${matches[0]!.group}, task ${matches[0]!.task})`,
       );
-    else (f.severity === "CRITICAL" ? result.failures : result.concerns).push(label);
+    else (d.severity === "CRITICAL" ? result.failures : result.concerns).push(label);
   }
   return result;
 }
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index c3da1086c..6be16895a 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -2975,4 +2975,149 @@ describe("buildSummary", () => {
       expect(section).toContain(`state unknown (${gone} not found)`);
     });
   }
+
+  it("buildSummary floors a raw PASS build-challenge row via reviewVerdict when unchecked or unsettled findings remain", () => {
+    const started = {
+      type: "workflow-started",
+      workflow: "build",
+      at: "2026-10-01T00:00:00Z",
+    };
+    const uncheckedHigh = {
+      type: "step-done",
+      workflow: "build",
+      step: "build-challenge",
+      attempt: 1,
+      round: 1,
+      verdict: "PASS",
+      failures: 0,
+      artifacts: ["logs/challenge-1.md"],
+      challengeFindings: [
+        {
+          id: "C1-1",
+          key: "src/h.ts:10|HIGH|Possible high finding",
+          severity: "HIGH",
+          location: "src/h.ts:10",
+          title: "Possible high finding",
+          goal: "in",
+          confidence: "possible",
+          confidenceMarked: true,
+        },
+      ],
+    };
+    const sHigh = buildSummary(input({ rows: [started, uncheckedHigh] }));
+    expect(sHigh.verdict).toBe("CONCERNS");
+    expect(sHigh.markdown).toMatch(/\| build-challenge \| CONCERNS \|/);
+    expect(sHigh.markdown).not.toMatch(/\| build-challenge \| PASS \|/);
+
+    const unsettledCrit = {
+      type: "step-done",
+      workflow: "build",
+      step: "build-challenge",
+      attempt: 1,
+      round: 1,
+      verdict: "PASS",
+      failures: 0,
+      artifacts: ["logs/challenge-1.md"],
+      challengeFindings: [
+        {
+          id: "C1-1",
+          key: "src/c.ts:5|CRITICAL|Possible critical finding",
+          severity: "CRITICAL",
+          location: "src/c.ts:5",
+          title: "Possible critical finding",
+          goal: "in",
+          confidence: "possible",
+          confidenceMarked: true,
+        },
+      ],
+    };
+    const unsettledCheck = {
+      type: "finding-check",
+      workflow: "build",
+      at: "2026-10-01T00:01:00Z",
+      id: "C1-1",
+      key: "src/c.ts:5|CRITICAL|Possible critical finding",
+      step: "build-challenge",
+      round: 1,
+      attempt: 1,
+      result: "unsettled",
+      basis: "ran",
+      why: "inconclusive",
+      evidence: { run: "pnpm test", files: ["src/c.ts"] },
+      sha: "",
+    };
+    const sCrit = buildSummary(input({ rows: [started, unsettledCrit, unsettledCheck] }));
+    expect(sCrit.verdict).toBe("FAIL");
+    expect(sCrit.markdown).toMatch(/\| build-challenge \| FAIL \|/);
+    expect(sCrit.markdown).not.toMatch(/\| build-challenge \| PASS \|/);
+  });
+
+  it("buildSummary does not stay PASS when an unsettled HIGH or CRITICAL finding has a verified task without a red test", () => {
+    const started = {
+      type: "workflow-started",
+      workflow: "build",
+      at: "2026-10-01T00:00:00Z",
+    };
+    const planText = [
+      "### TASK GROUP 2 — Challenge Round 1",
+      "",
+      "<!-- bkit:task 3 start -->",
+      "- [x] **TASK 3:** Unsettled critical finding",
+      "  **Severity:** CRITICAL · **Location:** `src/c.ts:5` · **Round:** 1",
+      "<!-- bkit:task 3 end -->",
+      "",
+    ].join("\n");
+    const chRow = {
+      type: "step-done",
+      workflow: "build",
+      step: "build-challenge",
+      attempt: 1,
+      round: 1,
+      verdict: "PASS",
+      failures: 0,
+      artifacts: ["logs/challenge-1.md"],
+      challengeFindings: [
+        {
+          id: "C1-1",
+          key: "src/c.ts:5|CRITICAL|Unsettled critical finding",
+          severity: "CRITICAL",
+          location: "src/c.ts:5",
+          title: "Unsettled critical finding",
+          goal: "in",
+          confidence: "possible",
+          confidenceMarked: true,
+        },
+      ],
+    };
+    const checkRow = {
+      type: "finding-check",
+      workflow: "build",
+      at: "2026-10-01T00:01:00Z",
+      id: "C1-1",
+      key: "src/c.ts:5|CRITICAL|Unsettled critical finding",
+      step: "build-challenge",
+      round: 1,
+      attempt: 1,
+      result: "unsettled",
+      basis: "ran",
+      why: "inconclusive",
+      evidence: { run: "pnpm test", files: ["src/c.ts"] },
+      sha: "",
+    };
+    const verifyRow = {
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-verify",
+      group: 2,
+      verdict: "PASS",
+      artifacts: [],
+    };
+    const s = buildSummary(
+      input({
+        rows: [started, chRow, checkRow, verifyRow],
+        plans: [{ path: "docs/plans/202610/test-plan.md", text: planText }],
+      }),
+    );
+    expect(s.verdict).toBe("FAIL");
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index 69630c832..53299c7b1 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -16,7 +16,13 @@ import {
 import { parsePlanBlocks } from "./plan-blocks.js";
 import type { UnfilledProjectDoc } from "../../checks/after/tools.js";
 import { oneLine } from "../../shared/text.js";
-import { challengeResolution, taskVerified } from "./summary-findings.js";
+import {
+  challengeResolution,
+  challengeRowVerdict,
+  taskVerified,
+  type RejectedSummaryItem,
+  type UnsettledSummaryItem,
+} from "./summary-findings.js";
 import { RED_STEP, redTestsOf, TAKEOVER_STEP } from "./tests.js";
 
 /** What a taken-over test's red state proves, in the summary's words. */
@@ -460,6 +466,9 @@ export function buildSummary(input: SummaryInput): Summary {
   const concerns: string[] = [];
   const resolved = new Map<string, string>();
   const resolvedFindings: string[] = [];
+  const rejectedFindings: RejectedSummaryItem[] = [];
+  const unsettledHighFindings: UnsettledSummaryItem[] = [];
+  let totalUnmarkedConfidence = 0;
   const reassessed: string[] = [];
   const read = (rel: string) => input.read(rel);
 
@@ -551,17 +560,45 @@ export function buildSummary(input: SummaryInput): Summary {
       if (row.verdict === "FAIL") fails.push(`${g.label} FAIL`);
       continue;
     }
-    if (row.verdict !== "FAIL" && row.verdict !== "CONCERNS") continue;
-    if (g.step === "debug-failure-reproduce" && notReproduced) continue;
     if (workflow === "build" && g.step === "build-challenge") {
       const assessment = challengeResolution(input, row, index, tasks);
       if (assessment !== undefined) {
-        fails.push(...assessment.failures);
-        concerns.push(...assessment.concerns);
-        resolvedFindings.push(...assessment.resolved);
+        rejectedFindings.push(...assessment.rejected);
+        unsettledHighFindings.push(...assessment.unsettledHigh);
+        totalUnmarkedConfidence += assessment.unmarkedConfidence;
+        if (
+          assessment.effectiveVerdict === "FAIL" ||
+          assessment.effectiveVerdict === "CONCERNS" ||
+          row.verdict === "FAIL" ||
+          row.verdict === "CONCERNS"
+        ) {
+          fails.push(...assessment.failures);
+          concerns.push(...assessment.concerns);
+          resolvedFindings.push(...assessment.resolved);
+          if (assessment.flooredVerdict === "FAIL" && assessment.failures.length === 0) {
+            fails.push(`${g.label} FAIL`);
+          } else if (
+            assessment.flooredVerdict === "CONCERNS" &&
+            assessment.failures.length === 0 &&
+            assessment.concerns.length === 0
+          ) {
+            concerns.push(`${g.label} CONCERNS`);
+          }
+        }
+        continue;
+      }
+      const floored = challengeRowVerdict(input, row, tasks);
+      if (floored === "FAIL") {
+        fails.push(`${g.label} FAIL`);
+        continue;
+      }
+      if (floored === "CONCERNS") {
+        concerns.push(`${g.label} CONCERNS`);
         continue;
       }
     }
+    if (row.verdict !== "FAIL" && row.verdict !== "CONCERNS") continue;
+    if (g.step === "debug-failure-reproduce" && notReproduced) continue;
     if (
       workflow === "build" &&
       g.step === "build-plan-current" &&
@@ -786,8 +823,12 @@ export function buildSummary(input: SummaryInput): Summary {
     const artifact = artifactsOf(row)
       .map((a) => `\`${a}\``)
       .join(", ");
+    const displayVerdict =
+      workflow === "build" && g.step === "build-challenge"
+        ? challengeRowVerdict(input, row, tasks)
+        : (str(row.verdict) ?? "-");
     out.push(
-      `| ${g.label} | ${str(row.verdict) ?? "-"} | ${typeof row.failures === "number" ? row.failures : "-"} | ${g.rows.length} | ${artifact || "-"} |`,
+      `| ${g.label} | ${displayVerdict} | ${typeof row.failures === "number" ? row.failures : "-"} | ${g.rows.length} | ${artifact || "-"} |`,
     );
   }
 
@@ -811,8 +852,12 @@ export function buildSummary(input: SummaryInput): Summary {
   for (const { g, row } of groups
     .flatMap((g) => g.rows.map(({ row, index }) => ({ g, row, index })))
     .sort((a, b) => a.index - b.index)) {
+    const displayVerdict =
+      workflow === "build" && g.step === "build-challenge"
+        ? challengeRowVerdict(input, row, tasks)
+        : (str(row.verdict) ?? "-");
     out.push(
-      `| ${g.label} | ${str(row.verdict) ?? "-"} | ${String(row.attempt ?? "-")} | ${
+      `| ${g.label} | ${displayVerdict} | ${String(row.attempt ?? "-")} | ${
         artifactsOf(row)
           .map((a) => `\`${a}\``)
           .join(", ") || "-"
@@ -832,7 +877,12 @@ export function buildSummary(input: SummaryInput): Summary {
       out.push(
         `- challenge-1 skipped: small change (${String(gate.linesChanged)} lines, ${String(gate.filesChanged)} files)`,
       );
-    if (appended.length === 0 && low.length === 0 && !skipped) out.push("None");
+    const hasValidationSummary =
+      rejectedFindings.length > 0 ||
+      unsettledHighFindings.length > 0 ||
+      totalUnmarkedConfidence > 0;
+    if (appended.length === 0 && low.length === 0 && !skipped && !hasValidationSummary)
+      out.push("None");
     for (const t of appended)
       out.push(
         `- Task ${t.task} — ${SEVERITY.exec(t.text)![1]} — ${t.done ? "ticked" : "not ticked"} (\`${t.path}\`)`,
@@ -843,6 +893,29 @@ export function buildSummary(input: SummaryInput): Summary {
         r.reason === "out-of-goal" ? `Out of goal, ${String(r.severity ?? "?")}` : "LOW";
       out.push(`- ${label}, ${state}: ${String(r.key ?? "")} — ${String(r.description ?? "")}`);
     }
+    if (totalUnmarkedConfidence > 0) {
+      out.push(`- unmarkedConfidence: ${totalUnmarkedConfidence}`);
+    }
+    const ranRejected = rejectedFindings.filter((r) => r.basis !== "read");
+    const readRejected = rejectedFindings.filter((r) => r.basis === "read");
+    if (ranRejected.length > 0) {
+      out.push("", "### Rejected Findings", "");
+      for (const r of ranRejected) {
+        out.push(`- ${r.id} ${r.severity} ${r.location} — ${r.title} (${r.basis}): ${r.why}`);
+      }
+    }
+    if (readRejected.length > 0) {
+      out.push("", "### Read-Based Rejections", "");
+      for (const r of readRejected) {
+        out.push(`- ${r.id} ${r.severity} ${r.location} — ${r.title} (read-based): ${r.why}`);
+      }
+    }
+    if (unsettledHighFindings.length > 0) {
+      out.push("", "### Unsettled High/Critical Findings", "");
+      for (const u of unsettledHighFindings) {
+        out.push(`- ${u.id} ${u.severity} ${u.location} — ${u.title}${u.why ? `: ${u.why}` : ""}`);
+      }
+    }
   }
 
   if (workflow === "build" || workflow === "debug") {
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index c8707240c..f027cf8b1 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -2683,7 +2683,7 @@ export const workflowsCommand: CommandSpec = {
         run: "which run of the workflow this is (1-based)",
         lastDoneStep: "the current run's last DONE step: resume after it (null on a new run)",
         openDecision:
-          "{file, decision, question, from, pauseStep, group, verifyAttempt, testAttempt, plan, gate, sourceChanged, status, questions, counted} of the current run's highest {workflow}-decision-{run}-{N}.md holding Status: OPEN, or DECIDED / ASSUMED when no {workflow}-decision row names it, else null; a file with questions 0 that no decision-counts row names is skipped unless its Question is CHALLENGE, CHANGED_TESTS or UNPROVEN, so the gate's step writes it again",
+          "{file, decision, question, from, pauseStep, group, verifyAttempt, testAttempt, plan, gate, sourceChanged, status, questions, counted} of the current run's highest {workflow}-decision-{run}-{N}.md holding Status: OPEN, or DECIDED / ASSUMED when no {workflow}-decision row names it, else null; a file with questions 0 that no decision-counts row names is skipped unless its Question is CHALLENGE, CHANGED_TESTS, UNPROVEN, UNSETTLED or CHECK_HARM, so the gate's step writes it again",
       },
       textOmit: ["row"],
       exitCodes: {
diff --git a/.bkit/core/engine/ledgers/status.ts b/.bkit/core/engine/ledgers/status.ts
index cc21d553d..fd5680e75 100644
--- a/.bkit/core/engine/ledgers/status.ts
+++ b/.bkit/core/engine/ledgers/status.ts
@@ -293,6 +293,10 @@ export type Step = {
   reproduced?: string;
   /** Where a debug-run-tests verdict came from: `local` (a gate ran) or `ci` (selected CI evidence). */
   source?: string;
+  /** Challenge round number on `build-challenge` rows. */
+  round?: number;
+  /** Snapshot of merged findings recorded on `build-challenge` rows. */
+  challengeFindings?: unknown;
 };
 
 export interface LocalEvidenceRef {
@@ -438,7 +442,8 @@ export type StatusEvent =
       ending?: "done" | "held";
       publish?: boolean;
     }
-  | { type: "workflow-failed"; workflow: string; at: string };
+  | { type: "workflow-failed"; workflow: string; at: string }
+  | ({ type: "finding-check"; workflow: string; at: string } & Record<string, unknown>);
 
 // Identity for de-dup under union merge. `step-done` is unique per
 // (workflow, step, parentSha, at); workflow-level events per (type, workflow, at).
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 0e11e728f..c7568d998 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -133,3 +133,4 @@
 {"schema":3,"ts":1797227155267,"kind":"friction","key":"antigravity-swarm-gemini-4-carbon-404","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manual"},"category":"host-limitation","scope":"antigravity","severity":"MEDIUM","summary":"Antigravity swarm add with model gemini-4-carbon-medium fails with NOT_FOUND (code 404)","description":"When issue-1215 spawned swarm helper 1215-tasks-2 pinned to gemini-4-carbon-medium (per bkit-build-plan-tasks.md), Antigravity returned NOT_FOUND (code 404): Requested entity was not found, leaving the worker waiting on a dead member. Killed 1215-tasks-2 and fell back to invoke_subagent(Model=inherit) on gemini-4-neon-medium per worker-rules v12.","source":"orchestrator","status":"OPEN"}
 {"schema":3,"ts":1797214084425,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":13,"lastConfirmed":1797214084425}
 {"schema":3,"ts":1797244251569,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":21,"lastConfirmed":1797244251569}
+{"schema":3,"ts":1797302248907,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":22,"lastConfirmed":1797302248907}
diff --git a/.bkit/version b/.bkit/version
index a34db97db..9fb8786d6 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "b88e35c72ae6aa3a44ac1f02b8212319cbb69b6a44117107241c989c1073689c",
     ".opencode/plugin/bkit-rules.js": "7b86e2f97ae16d1e6354ae94b16bad10e65b7758148d23331c20bf053e86949c",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "b8bd2bdee65cb34dcfd41feedac05d0b6f35c59d9339712ef3c240e36e8041d4",
+    ".bkit/cli.md": "ad3e92e8c47c3056b29f1029a4dd00b4955316212ccc4579a82d502add0b549e",
     ".claude/agents/bkit-build-plan-tests.md": "bf418b62506ac6d2d1f68b70a0d684f896be36975f7aa9100a703cd42ec702ea",
     ".cursor/agents/bkit-build-plan-tests.md": "7ce5eb1625525a7559b09815757c8ff99fdf390d89282ebc9c13a772f6b43bdc",
     ".opencode/agents/bkit-build-plan-tests.md": "f4a08c8bc06a42fc80c172c4375a6d9809095e6b75971bdd609962ee8db6a005",
diff --git a/DETAILS.md b/DETAILS.md
index fe9511586..7b8d9b424 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>352 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2552 symbols · 62 files"]
+    n_bkit_core_engine_commands["commands<br/>2560 symbols · 62 files"]
     n_bkit_core_engine_install["install<br/>518 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>272 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -355,7 +355,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>194 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|578| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|586| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|474| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/challenge.js b/dist/commands/workflow/challenge.js
index e2a51c07d..cf4eb9d00 100644
--- a/dist/commands/workflow/challenge.js
+++ b/dist/commands/workflow/challenge.js
@@ -36,7 +36,7 @@ import { runStatusRows } from "./run-facts.js";
 import { readStatusEvents } from "./status.js";
 import { checkPlanText, planCaps, readTestFirst } from "./tests.js";
 import { ledgerRows } from "./workflows.js";
-import { EXIT_OLD_FORMAT, SEVERITY_ORDER, fencedLines, findingGoal, findingKey, mergeFindings, metaFields, normalizeLocation, normalizedTitle, parseFindings, reportSection, snapshotFindings, } from "./review-findings.js";
+import { EXIT_OLD_FORMAT, SEVERITY_ORDER, activeCheckRows, activeRunRows, assignFindingIds, checkStaleEvidence, deriveFindingStatuses, fencedLines, findingGoal, findingKey, matchRoundFindings, mergeFindings, metaFields, normalizeLocation, normalizedTitle, orderReportPaths, parseFindings, reportSection, severityPairKey, snapshotFindings, } from "./review-findings.js";
 export { EXIT_OLD_FORMAT, fencedLines, findingGoal, findingKey, mergeFindings, normalizeLocation, parseFindings, reportSection, snapshotFindings, };
 /**
  * The most tasks one merge writes: four full groups. More fresh findings than this write
@@ -61,6 +61,95 @@ export function challengeGate(stat, limit = CHALLENGE_SMALL) {
         };
 }
 const rank = (s) => SEVERITY_ORDER.indexOf(s);
+const FINDING_ID_RE = /\b([A-Z]\d+-\d+)\b/g;
+/**
+ * Resolve accepted findings from `build-decision-*.md` files scoped to the active run.
+ * Items carrying a finding id (`Task {N} {id} [{loc}]` / `{id} [{loc}]`) resolve to exact
+ * finding keys against the pause attempt's snapshot (never matching a sibling finding on the
+ * same line); pre-P-1 items lacking an id fall back to bare locations.
+ */
+export function resolveAcceptedFindings(opts) {
+    const keys = new Set();
+    const locations = new Set();
+    const workflow = opts.workflow ?? "build";
+    const starts = (opts.rows ?? []).filter((r) => r.type === "workflow-started" && r.workflow === workflow);
+    const activeRunNum = starts.length;
+    const activeRunAt = starts.length > 0 && typeof starts.at(-1)?.at === "string"
+        ? String(starts.at(-1).at)
+        : undefined;
+    const byAttempt = new Map();
+    const byDecisionFile = new Map();
+    const byId = new Map();
+    for (const f of opts.fallbackFindings ?? [])
+        byId.set(f.id, f.key);
+    let latestChallengeSnap;
+    for (const r of activeRunRows(opts.rows ?? [], workflow)) {
+        if (r.type === "step-done" && r.step === "build-challenge") {
+            const snap = snapshotFindings(r.challengeFindings, {
+                prefix: "C",
+                round: typeof r.round === "number" ? r.round : 1,
+            });
+            if (!snap)
+                continue;
+            const snapMap = new Map();
+            const attempt = typeof r.attempt === "number" ? r.attempt : undefined;
+            const attemptMap = attempt !== undefined ? (byAttempt.get(attempt) ?? new Map()) : undefined;
+            for (const f of snap) {
+                byId.set(f.id, f.key);
+                snapMap.set(f.id, f.key);
+                attemptMap?.set(f.id, f.key);
+            }
+            latestChallengeSnap = snapMap;
+            if (attempt !== undefined && attemptMap !== undefined)
+                byAttempt.set(attempt, attemptMap);
+        }
+        else if (r.type === "decision-counts" &&
+            typeof r.file === "string" &&
+            latestChallengeSnap !== undefined &&
+            !byDecisionFile.has(path.basename(r.file))) {
+            byDecisionFile.set(path.basename(r.file), latestChallengeSnap);
+        }
+    }
+    for (const file of opts.decisionFiles) {
+        if (activeRunNum > 0) {
+            const m = /^build-decision-(\d+)-/.exec(path.basename(file));
+            if (m !== null && Number(m[1]) !== activeRunNum)
+                continue;
+        }
+        const text = opts.read(file);
+        if (text === null)
+            continue;
+        if (activeRunAt !== undefined) {
+            const runHeader = /^Run:[ \t]*(\S+)/m.exec(text)?.[1];
+            if (runHeader !== undefined && runHeader.includes("T") && runHeader !== activeRunAt)
+                continue;
+        }
+        const attemptHeader = /^Attempt:[ \t]*(\d+)/m.exec(text)?.[1];
+        const attemptMap = byDecisionFile.get(path.basename(file)) ??
+            (attemptHeader !== undefined ? byAttempt.get(Number(attemptHeader)) : undefined);
+        const items = decisionItems(opts.read, file);
+        for (const item of items) {
+            if (!/^Accept\b/.test(item.decision ?? ""))
+                continue;
+            const ids = [...item.text.matchAll(FINDING_ID_RE)].map((x) => x[1]);
+            if (ids.length > 0) {
+                for (const id of ids) {
+                    const key = attemptMap?.get(id) ?? byId.get(id);
+                    if (key !== undefined)
+                        keys.add(key);
+                }
+            }
+            else {
+                for (const m of item.text.matchAll(/(?<![\w@./-])[\w@./-]*[A-Za-z_][\w@./-]*:\d+/g)) {
+                    const loc = normalizeLocation(m[0], opts.cwd);
+                    if (loc !== null)
+                        locations.add(loc);
+                }
+            }
+        }
+    }
+    return { keys, locations };
+}
 /**
  * Locations named in a `Decision: Accept` item of any `build-decision-*.md` in `logDir`, the
  * decision read by `parseDecisionItems` (so `Decision: A) Accept …` counts). An
@@ -215,8 +304,29 @@ function planProblems(text, written, added, caps) {
     return problems;
 }
 /** In-goal, non-`LOW` findings outside `accepted`: what the round trend counts. */
-const inGoalCount = (findings, accepted) => findings.filter((f) => f.goal === "in" && f.severity !== "LOW" && !accepted.has(f.location))
-    .length;
+const inGoalCount = (findings, accepted) => findings.filter((f) => f.goal === "in" &&
+    f.severity !== "LOW" &&
+    !accepted.keys.has(f.key ?? findingKey(f.location, f.severity, f.title)) &&
+    !accepted.locations.has(f.location)).length;
+function countSeverityPairs(findings) {
+    const byLocTitle = new Map();
+    for (const f of findings) {
+        const k = severityPairKey(f.location, f.title);
+        byLocTitle.set(k, [...(byLocTitle.get(k) ?? []), f]);
+    }
+    let pairs = 0;
+    for (const group of byLocTitle.values()) {
+        if (group.length < 2)
+            continue;
+        for (let i = 0; i < group.length; i++) {
+            for (let j = i + 1; j < group.length; j++) {
+                if (group[i].severity !== group[j].severity)
+                    pairs++;
+            }
+        }
+    }
+    return pairs;
+}
 /**
  * The trend of the in-goal counts between the run's first recorded round (before `round`)
  * and this merge: `first-round` at round 1, `unknown` when the first round left no snapshot or
@@ -399,7 +509,7 @@ export const challengeCommand = {
             },
         },
         merge: {
-            summary: "Merge the challenge reports' findings into the plan as tasks (LOW and out-of-goal findings → deferral rows); prints the route: fix | pause | none.",
+            summary: "Merge the challenge reports' findings into the plan as tasks (LOW and out-of-goal findings → deferral rows); prints the route: validate | fix | pause | none.",
             use: "workflow",
             flags: [
                 {
@@ -429,20 +539,32 @@ export const challengeCommand = {
                 },
             ],
             output: {
-                route: "fix (tasks to run, every one fixable), pause (a task is not fixable, or more than 4 x `bkit.workflows.tasks.maxPerGroup` new tasks) or none (nothing to run)",
+                route: "validate (unchecked possible HIGH/CRITICAL findings remain; plan unchanged), fix (tasks to run, every one fixable), pause (a task is not fixable, or more than 4 x `bkit.workflows.tasks.maxPerGroup` new tasks) or none (nothing to run)",
                 fixTasks: "comma-separated task numbers in `plan` this round runs: every task reopened, then every task appended; empty when none",
+                fixTaskIds: "comma-separated `{task}:{id}` pairs mapping each task in `fixTasks` to its finding id; empty when none",
                 appended: "how many tasks this run wrote",
                 reopened: "comma-separated numbers of open earlier tasks a finding reported again (same location and severity); this round is added to their **Round:** value; empty when none",
                 deferred: "`docs/deferrals.jsonl` `low-severity` rows this run wrote (one per LOW finding not already deferred)",
                 outOfGoal: "`docs/deferrals.jsonl` `out-of-goal` rows this run wrote (one per out-of-goal MEDIUM finding not already deferred and not reported again as an open task)",
                 unmarked: "findings that carried no **Goal:** mark; each was read as in goal",
-                dropped: "findings at a location a Decision Pause accepted",
+                dropped: "findings accepted by a Decision Pause in the active run",
+                needsValidation: "possible HIGH/CRITICAL findings lacking a valid finding-check row in this round",
+                rejected: "findings excluded from plan tasks because a finding-check row rejected them",
+                cameBack: "round-2+ findings matched to an earlier round by Prior id or finding key",
+                new: "findings not matched to an earlier round",
+                matchedByText: "round-2+ findings matched only by file and normalized title",
+                matchedBySeverity: "severity pairs kept side by side (same location and title, different severity)",
+                unknownPrior: "findings whose Prior id did not match any earlier round id",
+                unmarkedConfidence: "findings that omitted Confidence and defaulted to likely",
+                overBudget: "possible HIGH/CRITICAL findings left unchecked after spending the per-round check budget",
+                widened: "stale-evidence files widened into round-2 review scope",
                 trend: "first-round (round 1), closing, stuck, worse or unknown (no first-round snapshot, or a first round run with a different reviewer set): the in-goal count against the run's first recorded round, as `loopTrend` judges it; stuck or worse routes pause",
-                inGoalCounts: "set from round 2 when the first round's snapshot was read: `{first}->{now}` in-goal CRITICAL / HIGH / MEDIUM findings, accepted locations dropped from both",
+                inGoalCounts: "set from round 2 when the first round's snapshot was read: `{first}->{now}` in-goal CRITICAL / HIGH / MEDIUM findings, accepted findings dropped from both",
                 plan: "the plan file the tasks are in (repo-relative as given)",
                 round: "the round, as given",
                 overflow: `set only when the in-goal findings would add more than 4 x \`bkit.workflows.tasks.maxPerGroup\` tasks: how many new CRITICAL / HIGH / MEDIUM findings the Decision Pause must choose from; the plan was not changed, the deferral rows were written`,
                 overflowLocations: "set with overflow: the in-goal findings' locations, comma-separated",
+                overflowIds: "set with overflow: the in-goal findings' ids, comma-separated",
                 problems: "on exit 23: why the merged plan failed the plan check",
             },
             exitCodes: {
@@ -466,26 +588,156 @@ export const challengeCommand = {
                     throw new CommandError(EXIT.USAGE, `--round must be 1 to ${maxRounds} (bkit.workflows.build.challenge.maxAttempts x (1 + ${grants} allowance(s) granted)), got "${round}"`);
                 const roundN = Number(round);
                 const fid = path.basename(logDir);
-                const reports = ctx.flags.report.map((r) => {
+                const statusFile = path.join(logDir, "status.jsonl");
+                const allStatusRows = fs.existsSync(statusFile) ? readStatusEvents(statusFile) : [];
+                const activeRows = activeRunRows(allStatusRows, "build");
+                const priorRows = activeRows.filter((r) => r.type === "step-done" &&
+                    r.step === "build-challenge" &&
+                    typeof r.round === "number" &&
+                    r.round < roundN);
+                const priorIds = new Set();
+                const priorById = new Map();
+                for (const r of priorRows) {
+                    const snap = snapshotFindings(r.challengeFindings, {
+                        prefix: "C",
+                        round: typeof r.round === "number" ? r.round : 1,
+                    });
+                    if (!snap)
+                        continue;
+                    for (const item of snap) {
+                        priorIds.add(item.id);
+                        priorById.set(item.id, item);
+                    }
+                }
+                const priorRoundFindings = [...priorById.values()];
+                const orderedReports = orderReportPaths(ctx.flags.report);
+                const reports = orderedReports.map((r) => {
                     if (!fs.existsSync(abs(r)))
                         throw new CommandError(EXIT_NO_REPORT, `--report ${r} does not exist`);
                     return parseFindings(fs.readFileSync(abs(r), "utf-8"), r, ctx.cwd);
                 });
-                const acceptedAt = acceptedLocations(logDir, ctx.cwd);
-                const { findings, dropped } = mergeFindings(reports, acceptedAt);
-                const unmarked = findings.filter((f) => f.goal === undefined).length;
-                const low = findings.filter((f) => f.severity === "LOW");
-                const notLow = findings
+                const preAccept = mergeFindings(reports, new Set());
+                const { findings: allWithIds, unknownPrior } = assignFindingIds(preAccept.findings, {
+                    prefix: "C",
+                    round: roundN,
+                    priorIds,
+                });
+                const decisionFiles = fs.existsSync(logDir)
+                    ? fs.readdirSync(logDir).filter((f) => /^build-decision-.*\.md$/.test(f))
+                    : [];
+                const accepted = resolveAcceptedFindings({
+                    decisionFiles,
+                    read: (relFile) => {
+                        const p = path.join(logDir, relFile);
+                        return fs.existsSync(p) ? fs.readFileSync(p, "utf-8") : null;
+                    },
+                    cwd: ctx.cwd,
+                    rows: allStatusRows,
+                    workflow: "build",
+                    fallbackFindings: allWithIds,
+                });
+                const kept = allWithIds.filter((f) => !accepted.keys.has(f.key) && !accepted.locations.has(f.location));
+                const dropped = allWithIds.length - kept.length;
+                const unmarked = kept.filter((f) => f.goal === undefined).length;
+                const unmarkedConfidence = kept.filter((f) => !f.confidenceMarked).length;
+                const matchedBySeverity = countSeverityPairs(kept);
+                const planAbs = abs(planArg);
+                if (!fs.existsSync(planAbs))
+                    throw new CommandError(EXIT.USAGE, `--plan ${planArg} does not exist`);
+                const before = fs.readFileSync(planAbs, "utf-8");
+                const planBlocks = parsePlanBlocks(before);
+                const caps = planCaps(ctx.cwd);
+                const keptAsSnapshots = kept.map((f) => ({
+                    id: f.id,
+                    key: f.key,
+                    severity: f.severity,
+                    location: f.location,
+                    title: f.title,
+                    goal: findingGoal(f),
+                    confidence: f.confidence,
+                    confidenceMarked: f.confidenceMarked,
+                    ...(f.prior !== undefined ? { prior: f.prior } : {}),
+                }));
+                const allChecks = activeCheckRows(allStatusRows, "build", "build-challenge");
+                const priorChecks = allChecks.filter((c) => c.round < roundN);
+                const currentRoundCheckIds = new Set(allChecks.filter((c) => c.round === roundN).map((c) => c.id));
+                let staleIds;
+                let widened = 0;
+                if (roundN >= 2 && priorChecks.length > 0) {
+                    const stale = checkStaleEvidence(priorChecks, ctx.cwd, ctx.log);
+                    widened = stale.staleFiles.length;
+                    staleIds = new Set([...stale.staleIds].filter((id) => !currentRoundCheckIds.has(id)));
+                }
+                const derivedResult = deriveFindingStatuses({
+                    findings: keptAsSnapshots,
+                    rows: allStatusRows,
+                    workflow: "build",
+                    step: "build-challenge",
+                    round: roundN,
+                    planTasks: planBlocks.tasks,
+                    maxChecksPerRound: caps.maxPerGroup,
+                    acceptedKeys: accepted.keys,
+                    acceptedLocations: accepted.locations,
+                    ...(staleIds !== undefined ? { staleIds } : {}),
+                    cwd: ctx.cwd,
+                    warn: ctx.log,
+                });
+                const derivedById = new Map(derivedResult.findings.map((d) => [d.id, d]));
+                const needsValidation = derivedResult.findings.filter((d) => d.status === "needs-validation" && !d.overBudget).length;
+                const rejected = derivedResult.findings.filter((d) => d.status === "rejected").length;
+                const overBudget = derivedResult.overBudget;
+                let cameBack = 0;
+                let matchedByText = 0;
+                let newCount = kept.length;
+                if (roundN >= 2 && priorRoundFindings.length > 0) {
+                    const matched = matchRoundFindings(keptAsSnapshots, priorRoundFindings);
+                    cameBack = matched.cameBack;
+                    matchedByText = matched.matchedByText;
+                    newCount = matched.newCount;
+                }
+                const statsOut = {
+                    needsValidation,
+                    rejected,
+                    cameBack,
+                    new: newCount,
+                    matchedByText,
+                    matchedBySeverity,
+                    unknownPrior,
+                    unmarkedConfidence,
+                    overBudget,
+                    widened,
+                };
+                const statsSummary = `needsValidation=${needsValidation} rejected=${rejected} cameBack=${cameBack} new=${newCount} matchedByText=${matchedByText} matchedBySeverity=${matchedBySeverity} unknownPrior=${unknownPrior} unmarkedConfidence=${unmarkedConfidence} overBudget=${overBudget} widened=${widened}`;
+                if (needsValidation > 0) {
+                    const { trend, inGoalCounts } = roundTrend(statusFile, roundN, kept.filter((f) => f.severity !== "LOW" && findingGoal(f) === "in").length, accepted, ctx.flags.report, ctx.log);
+                    const trendOut = { trend, ...(inGoalCounts ? { inGoalCounts } : {}) };
+                    ctx.emit({
+                        route: "validate",
+                        fixTasks: "",
+                        fixTaskIds: "",
+                        appended: 0,
+                        reopened: "",
+                        deferred: 0,
+                        outOfGoal: 0,
+                        unmarked,
+                        dropped,
+                        ...statsOut,
+                        ...trendOut,
+                        plan: rel(planAbs),
+                        round: roundN,
+                    });
+                    ctx.log(`challenge merge: validate — ${needsValidation} finding(s) need validation; plan unchanged; ${statsSummary}`);
+                    return EXIT.OK;
+                }
+                const activeFindings = kept.filter((f) => derivedById.get(f.id)?.status !== "rejected");
+                const low = activeFindings.filter((f) => f.severity === "LOW");
+                const notLow = activeFindings
                     .filter((f) => f.severity !== "LOW")
                     .sort((a, b) => rank(a.severity) - rank(b.severity));
                 const tasks = notLow.filter((f) => findingGoal(f) === "in");
                 const outOfGoal = notLow.filter((f) => findingGoal(f) === "out");
-                const { trend, inGoalCounts } = roundTrend(path.join(logDir, "status.jsonl"), roundN, tasks.length, acceptedAt, ctx.flags.report, ctx.log);
+                const { trend, inGoalCounts } = roundTrend(statusFile, roundN, tasks.length, accepted, ctx.flags.report, ctx.log);
                 const trendOut = { trend, ...(inGoalCounts ? { inGoalCounts } : {}) };
-                const planAbs = abs(planArg);
-                if (!fs.existsSync(planAbs))
-                    throw new CommandError(EXIT.USAGE, `--plan ${planArg} does not exist`);
-                const before = fs.readFileSync(planAbs, "utf-8");
                 // Each finding against earlier tasks with its location, severity and normalized title: an open one
                 // runs again; a done one from this round is this round's re-run and is left alone;
                 // otherwise (none, or every match done in an earlier round: the fix did not hold)
@@ -515,7 +767,6 @@ export const challengeCommand = {
                 const lowRows = rows.filter((r) => r.reason === "low-severity").length;
                 const outRows = rows.length - lowRows;
                 // More findings than one merge may add: no plan change, the owner picks at the pause.
-                const caps = planCaps(ctx.cwd);
                 const most = maxChallengeTasks(caps);
                 if (fresh.length > most) {
                     if (rows.length > 0)
@@ -523,28 +774,33 @@ export const challengeCommand = {
                     ctx.emit({
                         route: "pause",
                         fixTasks: "",
+                        fixTaskIds: "",
                         appended: 0,
                         reopened: "",
                         deferred: lowRows,
                         outOfGoal: outRows,
                         unmarked,
                         dropped,
+                        ...statsOut,
                         overflow: fresh.length,
                         overflowLocations: fresh.map((f) => f.location).join(","),
+                        overflowIds: fresh.map((f) => f.id).join(","),
                         ...trendOut,
                         plan: rel(planAbs),
                         round: roundN,
                     });
-                    ctx.log(`challenge merge: pause — ${fresh.length} task(s) exceed what one merge adds (${most}); plan unchanged, ${lowRows} LOW and ${outRows} out-of-goal deferral row(s) written`);
+                    ctx.log(`challenge merge: pause — ${fresh.length} task(s) exceed what one merge adds (${most}); plan unchanged, ${lowRows} LOW and ${outRows} out-of-goal deferral row(s) written; ${statsSummary}`);
                     return EXIT.OK;
                 }
                 // Reopened tasks carry this round in their Round value; the plan's lines keep their count.
                 const reopened = [...new Map(open.map((x) => [x.at.task, x.at])).values()];
+                const reopenedIdByTask = new Map(open.map((x) => [x.at.task, x.f.id]));
                 const stamped = stampRound(before, reopened.filter((t) => !t.rounds.includes(roundN)), roundN);
                 let fixTasks = reopened.map((t) => t.task);
+                const fixTaskIdPairs = reopened.map((t) => `${t.task}:${reopenedIdByTask.get(t.task) ?? ""}`);
                 let after = stamped;
                 if (fresh.length > 0) {
-                    const firstTask = Math.max(0, ...parsePlanBlocks(before).tasks.map((t) => t.task)) + 1;
+                    const firstTask = Math.max(0, ...planBlocks.tasks.map((t) => t.task)) + 1;
                     const { text, tasks: added, written, } = appendTasks(stamped, fresh, roundN, firstTask, caps);
                     const problems = planProblems(text, written, added, caps);
                     if (problems.length > 0) {
@@ -554,6 +810,9 @@ export const challengeCommand = {
                     }
                     after = text;
                     fixTasks = [...fixTasks, ...added];
+                    for (let i = 0; i < added.length; i++) {
+                        fixTaskIdPairs.push(`${added[i]}:${fresh[i].id}`);
+                    }
                 }
                 // Deferrals before the plan: a refused or failed append changes nothing, and a re-run
                 // after a failed plan write skips the rows already appended (same key).
@@ -570,17 +829,19 @@ export const challengeCommand = {
                 ctx.emit({
                     route,
                     fixTasks: fixTasks.join(","),
+                    fixTaskIds: fixTaskIdPairs.join(","),
                     appended: fresh.length,
                     reopened: reopened.map((t) => t.task).join(","),
                     deferred: lowRows,
                     outOfGoal: outRows,
                     unmarked,
                     dropped,
+                    ...statsOut,
                     ...trendOut,
                     plan: rel(planAbs),
                     round: roundN,
                 });
-                ctx.log(`challenge merge: ${route} — ${fresh.length} task(s) appended to ${rel(planAbs)}, ${reopened.length} open task(s) reported again, ${lowRows} LOW and ${outRows} out-of-goal deferral row(s) written, ${dropped} accepted`);
+                ctx.log(`challenge merge: ${route} — ${fresh.length} task(s) appended to ${rel(planAbs)}, ${reopened.length} open task(s) reported again, ${lowRows} LOW and ${outRows} out-of-goal deferral row(s) written, ${dropped} accepted; ${statsSummary}`);
                 return EXIT.OK;
             },
         },
diff --git a/dist/commands/workflow/counters.js b/dist/commands/workflow/counters.js
index f7853320e..0134af856 100644
--- a/dist/commands/workflow/counters.js
+++ b/dist/commands/workflow/counters.js
@@ -14,6 +14,7 @@ import { activeDoneSteps, activeDoneStepsSinceClean, allRunsDoneSteps, appendLin
 import { ASK_POINTS, readBkitConfig, } from "../../shared/settings.js";
 import { oneLine } from "../../shared/text.js";
 import { fixTestStep, gatedCheckStep, LOOPS } from "./loops.js";
+import { parseDecisionItems } from "./open-decision.js";
 import { checkoutOf, SOURCE_PATHS, supersededDecisionNumber } from "./open-decision.js";
 import { headlessRun } from "./runtime.js";
 import { CommandError, EXIT, git, runGit, wholeNumber, } from "../lib.js";
@@ -199,7 +200,7 @@ function lastIndex(items, test) {
  * `Try again` on the last `decision-counts` row (build), or an `owner-answer` row after the last
  * `owner-pause` row. An automatic `Stop` row does not count.
  */
-function continuedByOwner(file, workflow, point) {
+export function continuedByOwner(file, workflow, point) {
     const rows = readStatusRows(file);
     let start = -1;
     rows.forEach((r, i) => {
@@ -215,20 +216,64 @@ function continuedByOwner(file, workflow, point) {
         return (answered > lastAt("owner-pause") &&
             answered > lastIndex(run, (r) => r.type === ALLOWANCE_ROW && r.point === point));
     }
-    const counts = lastIndex(run, (r) => r.type === "decision-counts" &&
-        r.workflow === workflow &&
-        r.loop?.title === title);
-    if (counts < 0)
-        return false;
-    const pause = path.basename(String(run[counts].file));
-    return run
-        .slice(counts + 1)
-        .some((r) => r.type === "decision-answer" &&
-        r.workflow === workflow &&
-        path.basename(String(r.file)) === pause &&
-        Number(r.q) === 1 &&
-        (r.by === "owner" || r.by === "manager") &&
-        /^Try again\b/.test(String(r.answer)));
+    if (title !== undefined) {
+        const counts = lastIndex(run, (r) => r.type === "decision-counts" &&
+            r.workflow === workflow &&
+            r.loop?.title === title);
+        if (counts >= 0) {
+            const pause = path.basename(String(run[counts].file));
+            return run
+                .slice(counts + 1)
+                .some((r) => r.type === "decision-answer" &&
+                r.workflow === workflow &&
+                path.basename(String(r.file)) === pause &&
+                Number(r.q) === 1 &&
+                (r.by === "owner" || r.by === "manager") &&
+                /^Try again\b/.test(String(r.answer)));
+        }
+    }
+    if (point === "build.challenge") {
+        const lastGrant = lastIndex(run, (r) => r.type === ALLOWANCE_ROW && r.workflow === workflow && r.point === point);
+        const afterGrant = run.slice(lastGrant + 1);
+        const relIdx = lastIndex(afterGrant, (r) => {
+            if (r.type !== "decision-counts" || r.workflow !== workflow)
+                return false;
+            if (typeof r.file !== "string")
+                return false;
+            const abs = path.join(path.dirname(file), path.basename(r.file));
+            if (!fs.existsSync(abs))
+                return false;
+            const text = fs.readFileSync(abs, "utf-8");
+            if (!/^Question:[ \t]*UNSETTLED\b/m.test(text))
+                return false;
+            const qCount = r.questions !== undefined ? Number(r.questions) : parseDecisionItems(text).length;
+            return Number.isInteger(qCount) && qCount >= 1;
+        });
+        if (relIdx < 0)
+            return false;
+        const unsettledIdx = lastGrant + 1 + relIdx;
+        const countsRow = run[unsettledIdx];
+        const pause = path.basename(String(countsRow.file));
+        const pauseText = fs.readFileSync(path.join(path.dirname(file), pause), "utf-8");
+        const total = countsRow.questions !== undefined
+            ? Number(countsRow.questions)
+            : parseDecisionItems(pauseText).length;
+        const latestByQ = new Map();
+        for (const r of run.slice(unsettledIdx + 1)) {
+            if (r.type === "decision-answer" &&
+                r.workflow === workflow &&
+                path.basename(String(r.file)) === pause) {
+                latestByQ.set(Number(r.q), { by: String(r.by ?? ""), answer: String(r.answer ?? "") });
+            }
+        }
+        for (let q = 1; q <= total; q++) {
+            const ans = latestByQ.get(q);
+            if (ans === undefined || ans.by !== "owner" || !/^Try again\b/.test(ans.answer))
+                return false;
+        }
+        return true;
+    }
+    return false;
 }
 /** A loop's frozen allowance, including the owner's saved grants; absent for legacy runs. */
 export function savedPointLimit(file, workflow, point, group, allRuns = false) {
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 7d8d78ca5..2aabdb99f 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -33,7 +33,7 @@ import * as path from "node:path";
 import { activeDoneSteps, appendLine, appendLocked, parseStatusLines, statusTimestamp, } from "../../ledgers/status.js";
 import { readJsonFile, readTextFile } from "../../shared/json.js";
 import { CommandError, EXIT, git } from "../lib.js";
-import { askPoint, askSetting, frozenAskSetting, grantLoopAllowance, loopProgress, } from "./counters.js";
+import { askPoint, askSetting, continuedByOwner, frozenAskSetting, grantCount, grantLoopAllowance, loopProgress, } from "./counters.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { LOOPS, loopGateStep } from "./loops.js";
 import { checkProblem, decisionFileHeader, decisionItems, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, readRunPlan, routeProblem, runPlanPath, skipProblem, splitReason, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, } from "./open-decision.js";
@@ -1145,7 +1145,13 @@ export const decisionsCommand = {
                 const planText = plan?.text ?? null;
                 const openTakeover = planText !== null && hasOpenTakeover(planText, statusFile);
                 const pendingTakeovers = planText !== null && pendingTakeoverGroup(planText, statusFile) !== null;
-                const challengeMax = readBkitConfig(top).asks["build.challenge"].max;
+                const computeChallengeMax = () => {
+                    const baseMax = frozenAskSetting(statusFile, "build", "build.challenge")?.max ??
+                        readBkitConfig(top).asks["build.challenge"].max;
+                    const grants = grantCount(statusFile, "build", "build.challenge", undefined, false);
+                    return baseMax * (1 + grants);
+                };
+                let challengeMax = computeChallengeMax();
                 const runs = readRuns(statusFile);
                 const rows = resumePoint(runs, "build", challengeMax);
                 let state = { round: rows.challengeRound ?? 1, done: rows.challengeDone ?? false };
@@ -1208,6 +1214,111 @@ export const decisionsCommand = {
                 if (problem !== null)
                     return refuse(problem);
                 const items = decisionItems(readIf, file);
+                const question = header.Question ?? "";
+                if (question === "UNSETTLED") {
+                    const allTryAgain = items.length > 0 && items.every((i) => /^Try again\b/.test(i.decision ?? ""));
+                    const ownerContinued = allTryAgain &&
+                        !headlessRun(top) &&
+                        continuedByOwner(statusFile, "build", "build.challenge");
+                    if (ownerContinued) {
+                        const challengeValue = Math.max(0, ...activeDoneSteps(runs, "build", { step: "build-challenge" }).map((s) => {
+                            const round = Number(s.round);
+                            return Number.isInteger(round) && round >= 1 ? round : 0;
+                        }));
+                        const granted = grantLoopAllowance({
+                            cwd: top,
+                            file: statusFile,
+                            workflow: "build",
+                            point: "build.challenge",
+                            value: challengeValue,
+                        }).granted;
+                        challengeMax = computeChallengeMax();
+                        const refreshed = resumePoint(readRuns(statusFile), "build", challengeMax);
+                        state = {
+                            round: refreshed.challengeRound ?? 1,
+                            done: refreshed.challengeDone ?? false,
+                        };
+                        const target = resolveDecisionTarget("build", "challenge", undefined, {
+                            openTakeover,
+                            pendingTakeover: pendingTakeovers,
+                        });
+                        ctx.emit({
+                            ...base,
+                            ticked: [],
+                            granted,
+                            challengeRound: state.round,
+                            challengeDone: state.done,
+                            route: "challenge",
+                            record: "challenge",
+                            step: target,
+                            number: stepAt(target).number,
+                            subStep: 1,
+                            gateRerun: false,
+                            rerunFrom: null,
+                            recovery: false,
+                        });
+                        return EXIT.OK;
+                    }
+                    ctx.emit({
+                        ...base,
+                        ticked: [],
+                        granted: false,
+                        challengeRound: state.round,
+                        challengeDone: state.done,
+                        route: "stop",
+                        record: "stop",
+                        step: null,
+                        number: null,
+                        subStep: null,
+                        gateRerun: false,
+                        rerunFrom: null,
+                        recovery: false,
+                    });
+                    return EXIT.OK;
+                }
+                if (question === "CHECK_HARM") {
+                    const continueCheck = items.length > 0 &&
+                        !headlessRun(top) &&
+                        items.every((i) => /^(?:Run check|Skip check)\b/.test(i.decision ?? ""));
+                    if (continueCheck) {
+                        const target = resolveDecisionTarget("build", "challenge", undefined, {
+                            openTakeover,
+                            pendingTakeover: pendingTakeovers,
+                        });
+                        ctx.emit({
+                            ...base,
+                            ticked: [],
+                            granted: false,
+                            challengeRound: state.round,
+                            challengeDone: state.done,
+                            route: "challenge",
+                            record: "challenge",
+                            step: target,
+                            number: stepAt(target).number,
+                            subStep: 1,
+                            gateRerun: false,
+                            rerunFrom: null,
+                            recovery: false,
+                        });
+                        return EXIT.OK;
+                    }
+                    ctx.emit({
+                        ...base,
+                        ticked: [],
+                        granted: false,
+                        challengeRound: state.round,
+                        challengeDone: state.done,
+                        route: "stop",
+                        record: "stop",
+                        step: null,
+                        number: null,
+                        subStep: null,
+                        gateRerun: false,
+                        rerunFrom: null,
+                        recovery: false,
+                    });
+                    return EXIT.OK;
+                }
                 const loop = loopItemOf(items, undecidedBesidesLoop(readIf, file).hasLoop);
                 const gaps = items.filter((i) => i !== loop);
                 const named = new Set(items
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index 1fd907566..8007db68f 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -430,16 +430,21 @@ export function itemProblem(text, loop, strict = false) {
                 return `${q}: option ${m[1]} needs a name and an effect: "${m[1]}) {name} — {what happens}"`;
         }
         const rec = /^Recommended:[ \t]*(.+?)[ \t]*$/m.exec(part)?.[1];
-        if (rec === undefined)
-            return `${q} has no Recommended: line; write "Recommended: A) {name} — {reason}" or "Recommended: none — {why}"`;
-        const names = optionLines.map((m) => (m[2] ?? "").split(" — ")[0].trim());
-        const recName = (rec.split(" — ")[0] ?? "").replace(/^[A-Z]\)[ \t]*/, "").trim();
-        if (!isHardBlocker(recName, names) && !names.includes(recName))
-            return `${q}: the recommended option "${recName}" is not one of its options`;
-        if (strict) {
-            const stepless = stepProblem(part, q);
-            if (stepless !== null)
-                return stepless;
+        const noRecAllowed = /^Question:[ \t]*(?:UNSETTLED|CHECK_HARM)\b/m.test(text);
+        if (rec === undefined) {
+            if (!noRecAllowed)
+                return `${q} has no Recommended: line; write "Recommended: A) {name} — {reason}" or "Recommended: none — {why}"`;
+        }
+        else {
+            const names = optionLines.map((m) => (m[2] ?? "").split(" — ")[0].trim());
+            const recName = (rec.split(" — ")[0] ?? "").replace(/^[A-Z]\)[ \t]*/, "").trim();
+            if (!isHardBlocker(recName, names) && !names.includes(recName))
+                return `${q}: the recommended option "${recName}" is not one of its options`;
+            if (strict) {
+                const stepless = stepProblem(part, q);
+                if (stepless !== null)
+                    return stepless;
+            }
         }
         if (!/^Default if unanswered:[ \t]*\S/m.test(part))
             return `${q} has no Default if unanswered: line`;
@@ -977,7 +982,13 @@ export function tickCarriedVerifyTasks(planFile, read, rel, group) {
     return ticked;
 }
 /** The pauses whose `decisions counts` takes no flags, so a resume can write their row. */
-export const BARE_COUNT_QUESTIONS = ["CHALLENGE", "CHANGED_TESTS", "UNPROVEN"];
+export const BARE_COUNT_QUESTIONS = [
+    "CHALLENGE",
+    "CHANGED_TESTS",
+    "UNPROVEN",
+    "UNSETTLED",
+    "CHECK_HARM",
+];
 /**
  * Whether the pause file `rel` reads as never written: no `decision-counts` row names it, it
  * holds no question a resume reads (`pauseProblem` refuses it, or an old file has none), and its
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index 83930e7fc..ea905e110 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -15,6 +15,7 @@ import { git, readAncestry } from "../lib.js";
 import { appendLedgerRows } from "./ledgers.js";
 import { readStatusEvents } from "./status.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
+import { deriveFindingStatuses, reviewVerdict, snapshotFindings } from "./review-findings.js";
 import { readTestFirst } from "./tests.js";
 const msOf = (iso) => (typeof iso === "string" ? Date.parse(iso) : NaN);
 /** Minutes to one decimal. */
@@ -207,10 +208,13 @@ export function buildBlock(rows, plans, deferrals) {
         .filter((r) => r.type === "challenge-gate")
         .at(-1);
     let findings = null;
+    let challengeVerdict = ch ? str(ch.verdict) : null;
     if (ch !== undefined) {
         const f = { CRITICAL: 0, HIGH: 0, MEDIUM: 0, LOW: 0 };
+        const allPlanTasks = [];
         for (const file of plans.filter((p) => fs.existsSync(p)))
             for (const t of parsePlanBlocks(fs.readFileSync(file, "utf-8")).tasks) {
+                allPlanTasks.push(t);
                 const sev = APPENDED_SEVERITY.exec(t.text)?.[1];
                 if (sev !== undefined && sev !== "LOW")
                     f[sev]++;
@@ -221,6 +225,29 @@ export function buildBlock(rows, plans, deferrals) {
             r.by?.step === "build-challenge")
             .map((r) => String(r.key))).size;
         findings = { total: f.CRITICAL + f.HIGH + f.MEDIUM + f.LOW, ...f };
+        const round = typeof ch.round === "number" ? ch.round : 1;
+        const snap = snapshotFindings(ch.challengeFindings, { prefix: "C", round });
+        if (snap !== undefined) {
+            const derived = deriveFindingStatuses({
+                findings: snap,
+                rows,
+                workflow: "build",
+                step: "build-challenge",
+                round,
+                planTasks: allPlanTasks,
+            });
+            challengeVerdict = reviewVerdict({
+                headerVerdict: str(ch.verdict) ?? "PASS",
+                derived: derived.findings,
+            });
+        }
+        else if (ch.challengeFindings === null) {
+            challengeVerdict = reviewVerdict({
+                headerVerdict: str(ch.verdict) ?? "PASS",
+                derived: [],
+                missingReport: true,
+            });
+        }
     }
     return {
         verify,
@@ -228,7 +255,7 @@ export function buildBlock(rows, plans, deferrals) {
         holistic: hol ? { verdict: str(hol.verdict), failures: num(hol.failures) } : null,
         challenge: ch
             ? {
-                verdict: str(ch.verdict),
+                verdict: challengeVerdict,
                 findings,
                 ...(gate === undefined
                     ? {}
diff --git a/dist/commands/workflow/status.js b/dist/commands/workflow/status.js
index faf033f16..1264f29e8 100644
--- a/dist/commands/workflow/status.js
+++ b/dist/commands/workflow/status.js
@@ -9,6 +9,7 @@ import { getPromptsRoot } from "../../shared/package-roots.js";
 import { readBkitConfig } from "../../shared/settings.js";
 import { activeDoneSteps, validateCiSelection, ciSelectionIdentity, appendLine, ENGINE_ROW_TYPES, fold, lastDoneStepAllRuns, lastRun, parseStatusLines, repeatStrategy, runNumber, runOrStepField, statusTimestamp, } from "../../ledgers/status.js";
 import { CommandError, EXIT, git, parseJson, resolveActiveRun, statusLocation, worktreeFingerprint, writeInvocation, } from "../lib.js";
+import { frozenAskSetting, grantCount } from "./counters.js";
 import { fixTestStep, gatedCheckStep } from "./loops.js";
 import { gateRerun, hasOpenTakeover, openDecision, readRunPlan, resolveGroupStartSha, sourceChangedSinceVerify, } from "./open-decision.js";
 import { WORKFLOW_STEPS, isResumable, recoveryTarget, resumePoint, } from "./step-table.js";
@@ -805,7 +806,7 @@ export const statusCommand = {
                 gateRerun: "true when the active run's open decision file (as `workflows start` prints it in openDecision) has a Gate: FAIL header, Status: OPEN, From verify, holistic or tests, and the loop question as its only undecided question: re-run that gate instead of asking again; else false",
                 rerunFrom: "verify | holistic | tests: the open decision file's From header, the check whose gate re-runs; null when gateRerun is false",
                 questions: "the number of questions in the active run's open decision file (the loop question included; 0 while its text or its missing decision-counts row fails decisions check), or null when no decision is open",
-                counted: "whether a decision-counts row names the active run's open decision file (false only for an old file with questions, or a CHALLENGE, CHANGED_TESTS or UNPROVEN pause), or null when no decision is open",
+                counted: "whether a decision-counts row names the active run's open decision file (false only for an old file with questions, or a CHALLENGE, CHANGED_TESTS, UNPROVEN, UNSETTLED or CHECK_HARM pause), or null when no decision is open",
                 testVerdict: "debug: the verdict of the active run's last DONE debug-run-tests row (PASS|CONCERNS|FAIL), or null; other workflows null",
                 testSource: "debug: that row's source (local|ci), or null; other workflows null",
                 normalAttempt: "debug: the active run's DONE debug-run-tests rows (the round Steps 4-11 name their artifacts by), or null when there is none; other workflows null",
@@ -820,7 +821,13 @@ export const statusCommand = {
                     throw new CommandError(EXIT.USAGE, `--workflow must be ${Object.keys(WORKFLOW_STEPS).join("|")}, got "${workflow}"`);
                 const file = statusFile(ctx);
                 const root = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
-                const challengeMax = readBkitConfig(root).asks["build.challenge"].max;
+                const baseChallengeMax = (fs.existsSync(file)
+                    ? frozenAskSetting(file, "build", "build.challenge")?.max
+                    : undefined) ?? readBkitConfig(root).asks["build.challenge"].max;
+                const challengeGrants = fs.existsSync(file)
+                    ? grantCount(file, "build", "build.challenge", undefined, false)
+                    : 0;
+                const challengeMax = baseChallengeMax * (1 + challengeGrants);
                 const runs = fs.existsSync(file) ? readRuns(file) : [];
                 const plan = workflow === "build" ? readRunPlan(file) : null;
                 const openTakeover = plan !== null && hasOpenTakeover(plan.text, file);
diff --git a/dist/commands/workflow/step-table.js b/dist/commands/workflow/step-table.js
index c78d93d01..c96f2a4b6 100644
--- a/dist/commands/workflow/step-table.js
+++ b/dist/commands/workflow/step-table.js
@@ -197,6 +197,7 @@ export const DECISION_ROUTES = {
     build: {
         step: "build-decision",
         routes: {
+            challenge: "build-challenge",
             fix: "build-plan-tasks",
             verify: "build-plan-verify",
             holistic: "build-plan-verify-holistic",
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index 04c032ad6..349a795c7 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -24,7 +24,7 @@ import { activeRunStart, nextDecisionNumber, savedPointLimit } from "./counters.
 import { isResumable, runProgress, WORKFLOW_STEPS } from "./step-table.js";
 import { planFiles } from "./run-facts.js";
 import { decisionHeader, skipProblem, sourceChangedSinceVerify } from "./open-decision.js";
-import { countedItems, findingGoal, mergeFindings, parseFindings, reportSection, reviewSectionText, sectionLines, } from "./review-findings.js";
+import { activeRunRows, assignFindingIds, countedItems, findingGoal, mergeFindings, orderReportPaths, parseFindings, reportSection, reviewSectionText, sectionLines, snapshotFindings, } from "./review-findings.js";
 import { fidProblem, normaliseFid, readIssueTracker } from "./fids.js";
 import { buildComment } from "./issues.js";
 import { EXIT_FOREIGN_PATH, activeRecord, ownPathCommit, ownSet, } from "./ledgers.js";
@@ -1341,14 +1341,68 @@ async function finish(ctx) {
     delete fields.Strategy;
     if (workflow === "build" && step === "build-challenge") {
         try {
-            extras.challengeFindings = mergeFindings(artifacts
-                .filter((a) => !isUrl(a))
-                .map((a) => parseFindings(fs.readFileSync(path.resolve(ctx.cwd, a), "utf-8"), a, ctx.cwd)), new Set()).findings.map((f) => ({
+            const reportPaths = orderReportPaths(artifacts.filter((a) => !isUrl(a)));
+            const merged = mergeFindings(reportPaths.map((a) => parseFindings(fs.readFileSync(path.resolve(ctx.cwd, a), "utf-8"), a, ctx.cwd)), new Set());
+            const roundNum = typeof extras.round === "number" && Number.isInteger(extras.round) && extras.round > 0
+                ? extras.round
+                : 1;
+            const priorIds = new Set();
+            if (fs.existsSync(file)) {
+                for (const r of activeRunRows(readStatusRows(file), workflow)) {
+                    if (r.type !== "step-done" || r.step !== "build-challenge")
+                        continue;
+                    const snap = snapshotFindings(r.challengeFindings, {
+                        prefix: "C",
+                        round: typeof r.round === "number" ? r.round : 1,
+                    });
+                    if (snap)
+                        for (const item of snap)
+                            priorIds.add(item.id);
+                }
+            }
+            const { findings: withIds } = assignFindingIds(merged.findings, {
+                prefix: "C",
+                round: roundNum,
+                priorIds,
+            });
+            extras.challengeFindings = withIds.map((f) => ({
+                id: f.id,
+                key: f.key,
                 severity: f.severity,
                 location: f.location,
                 title: f.title,
                 goal: findingGoal(f),
+                confidence: f.confidence,
+                confidenceMarked: f.confidenceMarked,
+                ...(f.prior !== undefined ? { prior: f.prior } : {}),
             }));
+            if (withIds.length > 0 && merged.unmarkedConfidence === withIds.length) {
+                ctx.log(`[bkit-steps] all ${withIds.length} finding(s) omit Confidence (unmarkedConfidence=${merged.unmarkedConfidence}); defaulting to likely`);
+                if (journalEnabled()) {
+                    try {
+                        const top = repoRoot(ctx.cwd);
+                        const row = frictionRow({
+                            workflow,
+                            step,
+                            noun: "steps",
+                            verb: "finish",
+                            code: null,
+                            bookRoot: top,
+                            parentSha: git(top, ["rev-parse", "HEAD"]) ?? undefined,
+                        });
+                        row["key"] = `steps-finish-unmarked-confidence/${step}`;
+                        row["category"] = "agent-rework";
+                        row["severity"] = "LOW";
+                        row["summary"] = "all build-challenge findings omitted Confidence";
+                        row["description"] =
+                            `\`bkit steps finish\` saw ${withIds.length} finding(s) in ${step} with no **Confidence:** field; all defaulted to likely.`;
+                        appendFrictionRow(top, row);
+                    }
+                    catch (frictionError) {
+                        ctx.log(`unmarked-confidence friction row skipped: ${String(frictionError)}`);
+                    }
+                }
+            }
         }
         catch (error) {
             extras.challengeFindings = null;
diff --git a/dist/commands/workflow/summary-findings.js b/dist/commands/workflow/summary-findings.js
index 773098020..fd23199dd 100644
--- a/dist/commands/workflow/summary-findings.js
+++ b/dist/commands/workflow/summary-findings.js
@@ -1,6 +1,5 @@
-import { matchesChallengeDeferral } from "./challenge.js";
-import { parseFindings, mergeFindings, normalizeLocation, findingKey, findingGoal, snapshotFindings, } from "./review-findings.js";
-import { decisionItems } from "./open-decision.js";
+import { matchesChallengeDeferral, resolveAcceptedFindings } from "./challenge.js";
+import { assignFindingIds, deriveFindingStatuses, findingGoal, findingKey, mergeFindings, normalizeLocation, parseFindings, reviewVerdict, snapshotFindings, } from "./review-findings.js";
 const artifacts = (row) => Array.isArray(row.artifacts)
     ? row.artifacts.filter((p) => typeof p === "string")
     : [];
@@ -31,6 +30,39 @@ export function taskVerified(input, task, after) {
         return /^Verdict:[ \t]*PASS[ \t]*$/m.test(header) && numbers.includes(task.task);
     });
 }
+/** Derive the floored `reviewVerdict` for a single `build-challenge` `step-done` row. */
+export function challengeRowVerdict(input, row, tasks) {
+    const header = typeof row.verdict === "string" ? row.verdict : "PASS";
+    const round = typeof row.round === "number" ? row.round : 1;
+    const snap = snapshotFindings(row.challengeFindings, { prefix: "C", round });
+    if (snap === undefined) {
+        return reviewVerdict({
+            headerVerdict: header,
+            derived: [],
+            ...(row.challengeFindings === null ? { missingReport: true } : {}),
+        });
+    }
+    const accepted = resolveAcceptedFindings({
+        decisionFiles: input.decisionFiles,
+        read: input.read,
+        cwd: input.root ?? process.cwd(),
+        rows: input.rows,
+        workflow: "build",
+        fallbackFindings: snap,
+    });
+    const derived = deriveFindingStatuses({
+        findings: snap,
+        rows: input.rows,
+        workflow: "build",
+        step: "build-challenge",
+        round,
+        planTasks: tasks,
+        acceptedKeys: accepted.keys,
+        acceptedLocations: accepted.locations,
+        cwd: input.root ?? process.cwd(),
+    });
+    return reviewVerdict({ headerVerdict: header, derived: derived.findings });
+}
 /** Unreadable or incomplete evidence leaves the recorded assessment unresolved. */
 export function challengeResolution(input, row, index, tasks) {
     const paths = artifacts(row);
@@ -44,7 +76,7 @@ export function challengeResolution(input, row, index, tasks) {
         later.some((r) => artifacts(r).some((p) => paths.includes(p)))) {
         const latest = later.at(-1);
         const roundTasks = tasks.filter((t) => (/\*\*Round:\*\*\s*([\d, ]+)/.exec(t.text)?.[1]?.split(",").map(Number) ?? []).includes(round));
-        if (latest.verdict !== "PASS" ||
+        if (challengeRowVerdict(input, latest, tasks) !== "PASS" ||
             !paths.every((p) => artifacts(latest).includes(p)) ||
             roundTasks.length === 0 ||
             !roundTasks.every((t) => taskVerified(input, t, index)))
@@ -55,11 +87,16 @@ export function challengeResolution(input, row, index, tasks) {
             ],
             failures: [],
             concerns: [],
+            rejected: [],
+            unsettledHigh: [],
+            unmarkedConfidence: 0,
+            effectiveVerdict: "PASS",
+            flooredVerdict: "PASS",
         };
     }
     let findings;
     if (row.challengeFindings !== undefined) {
-        const snapshot = snapshotFindings(row.challengeFindings);
+        const snapshot = snapshotFindings(row.challengeFindings, { prefix: "C", round });
         if (snapshot === undefined)
             return undefined;
         findings = snapshot;
@@ -69,20 +106,96 @@ export function challengeResolution(input, row, index, tasks) {
         if (reports.some((t) => t === null))
             return undefined;
         try {
-            findings = mergeFindings(reports.map((t, i) => parseFindings(t, paths[i], input.root ?? process.cwd())), new Set()).findings.map((f) => ({ ...f, goal: findingGoal(f) }));
+            const merged = mergeFindings(reports.map((t, i) => parseFindings(t, paths[i], input.root ?? process.cwd())), new Set());
+            findings = assignFindingIds(merged.findings, { prefix: "C", round }).findings.map((f) => ({
+                id: f.id,
+                key: f.key,
+                severity: f.severity,
+                location: f.location,
+                title: f.title,
+                goal: findingGoal(f),
+                confidence: f.confidence,
+                confidenceMarked: f.confidenceMarked,
+                ...(f.prior !== undefined ? { prior: f.prior } : {}),
+            }));
         }
         catch (error) {
+            const header = typeof row.verdict === "string" ? row.verdict : "FAIL";
             return {
                 resolved: [],
                 failures: row.verdict === "FAIL" ? [`build-challenge FAIL: ${String(error)}`] : [],
                 concerns: row.verdict === "CONCERNS" ? [`build-challenge CONCERNS: ${String(error)}`] : [],
+                rejected: [],
+                unsettledHigh: [],
+                unmarkedConfidence: 0,
+                effectiveVerdict: header === "FAIL" ? "FAIL" : header === "CONCERNS" ? "CONCERNS" : "PASS",
+                flooredVerdict: "PASS",
             };
         }
     }
     if (findings.length === 0)
         return undefined;
-    const result = { resolved: [], failures: [], concerns: [] };
-    for (const f of findings) {
+    const accepted = resolveAcceptedFindings({
+        decisionFiles: input.decisionFiles,
+        read: input.read,
+        cwd: input.root ?? process.cwd(),
+        rows: input.rows,
+        workflow: "build",
+        fallbackFindings: findings,
+    });
+    const derivedResult = deriveFindingStatuses({
+        findings,
+        rows: input.rows,
+        workflow: "build",
+        step: "build-challenge",
+        round,
+        planTasks: tasks,
+        acceptedKeys: accepted.keys,
+        acceptedLocations: accepted.locations,
+        cwd: input.root ?? process.cwd(),
+    });
+    const effectiveVerdict = reviewVerdict({
+        headerVerdict: typeof row.verdict === "string" ? row.verdict : "PASS",
+        derived: derivedResult.findings,
+    });
+    const flooredVerdict = reviewVerdict({
+        headerVerdict: "PASS",
+        derived: derivedResult.findings,
+    });
+    const unmarkedConfidence = findings.filter((f) => !f.confidenceMarked).length;
+    const result = {
+        resolved: [],
+        failures: [],
+        concerns: [],
+        rejected: [],
+        unsettledHigh: [],
+        unmarkedConfidence,
+        effectiveVerdict,
+        flooredVerdict,
+    };
+    for (const d of derivedResult.findings) {
+        if (d.status === "rejected") {
+            const rejCheck = d.checks.filter((c) => c.result === "rejected").at(-1);
+            result.rejected.push({
+                id: d.id,
+                severity: d.severity,
+                location: d.location,
+                title: d.title,
+                basis: rejCheck?.basis ?? "ran",
+                why: rejCheck?.why ?? "",
+            });
+            continue;
+        }
+        if (d.unsettled && (d.severity === "HIGH" || d.severity === "CRITICAL")) {
+            const lastCheck = d.checks.at(-1);
+            result.unsettledHigh.push({
+                id: d.id,
+                severity: d.severity,
+                location: d.location,
+                title: d.title,
+                ...(lastCheck?.why ? { why: lastCheck.why } : {}),
+            });
+        }
         const matches = tasks.filter((t) => {
             const location = /\*\*Location:\*\*\s*([^\n·]+)/.exec(t.text)?.[1];
             const severity = /\*\*Severity:\*\*\s*(\w+)/.exec(t.text)?.[1];
@@ -91,20 +204,19 @@ export function challengeResolution(input, row, index, tasks) {
             return (normalizedLocation !== null &&
                 severity !== undefined &&
                 findingKey(normalizedLocation, severity, t.title) ===
-                    findingKey(f.location, f.severity, f.title) &&
+                    findingKey(d.location, d.severity, d.title) &&
                 rounds.includes(round));
         });
-        const label = `build-challenge round ${round}: ${f.severity} ${f.location}`;
-        const accepted = input.decisionFiles.some((p) => decisionItems(input.read, p).some((item) => /^Accept\b/.test(item.decision ?? "") &&
-            [...item.text.matchAll(/(?<![\w@./-])[\w@./-]*[A-Za-z_][\w@./-]*:\d+/g)].some((m) => normalizeLocation(m[0], input.root ?? process.cwd()) === f.location)));
-        const outOfGoal = f.severity !== "LOW" && f.goal === "out";
-        const rowFor = (status) => (f.severity === "LOW" || outOfGoal) &&
-            input.deferrals.some((d) => d.status === status &&
-                typeof d.key === "string" &&
-                matchesChallengeDeferral(d.key, input.fid, f) &&
-                typeof d.source === "string" &&
-                normalizeLocation(d.source, input.root ?? process.cwd()) === f.location);
-        if (accepted)
+        const label = `build-challenge round ${round}: ${d.severity} ${d.location}`;
+        const isAccepted = accepted.keys.has(d.key) || accepted.locations.has(d.location);
+        const outOfGoal = d.severity !== "LOW" && d.goal === "out";
+        const rowFor = (status) => (d.severity === "LOW" || outOfGoal) &&
+            input.deferrals.some((def) => def.status === status &&
+                typeof def.key === "string" &&
+                matchesChallengeDeferral(def.key, input.fid, d) &&
+                typeof def.source === "string" &&
+                normalizeLocation(def.source, input.root ?? process.cwd()) === d.location);
+        if (isAccepted)
             result.concerns.push(`${label}, accepted limitation`);
         else if (rowFor("CLOSED"))
             result.resolved.push(`${label}, resolved by closed deferral`);
@@ -113,7 +225,7 @@ export function challengeResolution(input, row, index, tasks) {
         else if (matches.length === 1 && taskVerified(input, matches[0], index))
             result.resolved.push(`${label}, resolved by build-plan-verify (group ${matches[0].group}, task ${matches[0].task})`);
         else
-            (f.severity === "CRITICAL" ? result.failures : result.concerns).push(label);
+            (d.severity === "CRITICAL" ? result.failures : result.concerns).push(label);
     }
     return result;
 }
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index 1ddabdde9..5196fac77 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -7,7 +7,7 @@ import { issueIdOf } from "./fids.js";
 import { decisionFileHeader, decisionItems, gateRerunAtCounts, settledPause, unwrittenPause, } from "./open-decision.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
 import { oneLine } from "../../shared/text.js";
-import { challengeResolution, taskVerified } from "./summary-findings.js";
+import { challengeResolution, challengeRowVerdict, taskVerified, } from "./summary-findings.js";
 import { RED_STEP, redTestsOf, TAKEOVER_STEP } from "./tests.js";
 /** What a taken-over test's red state proves, in the summary's words. */
 const handedWords = (state) => {
@@ -345,6 +345,9 @@ export function buildSummary(input) {
     const concerns = [];
     const resolved = new Map();
     const resolvedFindings = [];
+    const rejectedFindings = [];
+    const unsettledHighFindings = [];
+    let totalUnmarkedConfidence = 0;
     const reassessed = [];
     const read = (rel) => input.read(rel);
     // Debug: a reproduce step that could not reproduce is a re-run, not a failure.
@@ -430,19 +433,44 @@ export function buildSummary(input) {
                 fails.push(`${g.label} FAIL`);
             continue;
         }
-        if (row.verdict !== "FAIL" && row.verdict !== "CONCERNS")
-            continue;
-        if (g.step === "debug-failure-reproduce" && notReproduced)
-            continue;
         if (workflow === "build" && g.step === "build-challenge") {
             const assessment = challengeResolution(input, row, index, tasks);
             if (assessment !== undefined) {
-                fails.push(...assessment.failures);
-                concerns.push(...assessment.concerns);
-                resolvedFindings.push(...assessment.resolved);
+                rejectedFindings.push(...assessment.rejected);
+                unsettledHighFindings.push(...assessment.unsettledHigh);
+                totalUnmarkedConfidence += assessment.unmarkedConfidence;
+                if (assessment.effectiveVerdict === "FAIL" ||
+                    assessment.effectiveVerdict === "CONCERNS" ||
+                    row.verdict === "FAIL" ||
+                    row.verdict === "CONCERNS") {
+                    fails.push(...assessment.failures);
+                    concerns.push(...assessment.concerns);
+                    resolvedFindings.push(...assessment.resolved);
+                    if (assessment.flooredVerdict === "FAIL" && assessment.failures.length === 0) {
+                        fails.push(`${g.label} FAIL`);
+                    }
+                    else if (assessment.flooredVerdict === "CONCERNS" &&
+                        assessment.failures.length === 0 &&
+                        assessment.concerns.length === 0) {
+                        concerns.push(`${g.label} CONCERNS`);
+                    }
+                }
+                continue;
+            }
+            const floored = challengeRowVerdict(input, row, tasks);
+            if (floored === "FAIL") {
+                fails.push(`${g.label} FAIL`);
+                continue;
+            }
+            if (floored === "CONCERNS") {
+                concerns.push(`${g.label} CONCERNS`);
                 continue;
             }
         }
+        if (row.verdict !== "FAIL" && row.verdict !== "CONCERNS")
+            continue;
+        if (g.step === "debug-failure-reproduce" && notReproduced)
+            continue;
         if (workflow === "build" &&
             g.step === "build-plan-current" &&
             tasks.length > 0 &&
@@ -615,7 +643,10 @@ export function buildSummary(input) {
         const artifact = artifactsOf(row)
             .map((a) => `\`${a}\``)
             .join(", ");
-        out.push(`| ${g.label} | ${str(row.verdict) ?? "-"} | ${typeof row.failures === "number" ? row.failures : "-"} | ${g.rows.length} | ${artifact || "-"} |`);
+        const displayVerdict = workflow === "build" && g.step === "build-challenge"
+            ? challengeRowVerdict(input, row, tasks)
+            : (str(row.verdict) ?? "-");
+        out.push(`| ${g.label} | ${displayVerdict} | ${typeof row.failures === "number" ? row.failures : "-"} | ${g.rows.length} | ${artifact || "-"} |`);
     }
     out.push("", "## Resolved Findings", "");
     const resolutions = groups
@@ -629,7 +660,10 @@ export function buildSummary(input) {
     for (const { g, row } of groups
         .flatMap((g) => g.rows.map(({ row, index }) => ({ g, row, index })))
         .sort((a, b) => a.index - b.index)) {
-        out.push(`| ${g.label} | ${str(row.verdict) ?? "-"} | ${String(row.attempt ?? "-")} | ${artifactsOf(row)
+        const displayVerdict = workflow === "build" && g.step === "build-challenge"
+            ? challengeRowVerdict(input, row, tasks)
+            : (str(row.verdict) ?? "-");
+        out.push(`| ${g.label} | ${displayVerdict} | ${String(row.attempt ?? "-")} | ${artifactsOf(row)
             .map((a) => `\`${a}\``)
             .join(", ") || "-"} |`);
     }
@@ -641,7 +675,10 @@ export function buildSummary(input) {
         out.push("", "## Challenge", "");
         if (skipped)
             out.push(`- challenge-1 skipped: small change (${String(gate.linesChanged)} lines, ${String(gate.filesChanged)} files)`);
-        if (appended.length === 0 && low.length === 0 && !skipped)
+        const hasValidationSummary = rejectedFindings.length > 0 ||
+            unsettledHighFindings.length > 0 ||
+            totalUnmarkedConfidence > 0;
+        if (appended.length === 0 && low.length === 0 && !skipped && !hasValidationSummary)
             out.push("None");
         for (const t of appended)
             out.push(`- Task ${t.task} — ${SEVERITY.exec(t.text)[1]} — ${t.done ? "ticked" : "not ticked"} (\`${t.path}\`)`);
@@ -650,6 +687,29 @@ export function buildSummary(input) {
             const label = r.reason === "out-of-goal" ? `Out of goal, ${String(r.severity ?? "?")}` : "LOW";
             out.push(`- ${label}, ${state}: ${String(r.key ?? "")} — ${String(r.description ?? "")}`);
         }
+        if (totalUnmarkedConfidence > 0) {
+            out.push(`- unmarkedConfidence: ${totalUnmarkedConfidence}`);
+        }
+        const ranRejected = rejectedFindings.filter((r) => r.basis !== "read");
+        const readRejected = rejectedFindings.filter((r) => r.basis === "read");
+        if (ranRejected.length > 0) {
+            out.push("", "### Rejected Findings", "");
+            for (const r of ranRejected) {
+                out.push(`- ${r.id} ${r.severity} ${r.location} — ${r.title} (${r.basis}): ${r.why}`);
+            }
+        }
+        if (readRejected.length > 0) {
+            out.push("", "### Read-Based Rejections", "");
+            for (const r of readRejected) {
+                out.push(`- ${r.id} ${r.severity} ${r.location} — ${r.title} (read-based): ${r.why}`);
+            }
+        }
+        if (unsettledHighFindings.length > 0) {
+            out.push("", "### Unsettled High/Critical Findings", "");
+            for (const u of unsettledHighFindings) {
+                out.push(`- ${u.id} ${u.severity} ${u.location} — ${u.title}${u.why ? `: ${u.why}` : ""}`);
+            }
+        }
     }
     if (workflow === "build" || workflow === "debug") {
         const runs = groups.filter((g) => RUN_TESTS.has(g.step)).flatMap((g) => g.rows);
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 41d2e6fb6..3318e2ac5 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -2208,7 +2208,7 @@ export const workflowsCommand = {
                 row: "the appended workflow-started row, with `limits` (the workflow's ask points from bkit.workflows, frozen for the run) and, for build, `decisionLayout: rows` (its pause answers are rows, so no decision file of the run is read as an old file), or null when resuming",
                 run: "which run of the workflow this is (1-based)",
                 lastDoneStep: "the current run's last DONE step: resume after it (null on a new run)",
-                openDecision: "{file, decision, question, from, pauseStep, group, verifyAttempt, testAttempt, plan, gate, sourceChanged, status, questions, counted} of the current run's highest {workflow}-decision-{run}-{N}.md holding Status: OPEN, or DECIDED / ASSUMED when no {workflow}-decision row names it, else null; a file with questions 0 that no decision-counts row names is skipped unless its Question is CHALLENGE, CHANGED_TESTS or UNPROVEN, so the gate's step writes it again",
+                openDecision: "{file, decision, question, from, pauseStep, group, verifyAttempt, testAttempt, plan, gate, sourceChanged, status, questions, counted} of the current run's highest {workflow}-decision-{run}-{N}.md holding Status: OPEN, or DECIDED / ASSUMED when no {workflow}-decision row names it, else null; a file with questions 0 that no decision-counts row names is skipped unless its Question is CHALLENGE, CHANGED_TESTS, UNPROVEN, UNSETTLED or CHECK_HARM, so the gate's step writes it again",
             },
             textOmit: ["row"],
             exitCodes: {
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 1501e5991..2eb6f6776 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>352 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2552 symbols · 62 files"]
+    n_bkit_core_engine_commands["commands<br/>2560 symbols · 62 files"]
     n_bkit_core_engine_install["install<br/>518 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>272 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -134,7 +134,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>194 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|578| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|586| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|474| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
@@ -277,7 +277,7 @@ flowchart LR
       subgraph gn_bkit_core_engine_commands_workflow[".bkit/core/engine/commands/workflow"]
         n_bkit_core_engine_commands_workflow_audit_report["audit-report<br/>27 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_branches["branches<br/>161 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_challenge["challenge<br/>30 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_challenge["challenge<br/>33 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_context["context<br/>101 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_counters["counters<br/>39 symbols · 1 files"]
@@ -295,7 +295,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_plans["plans<br/>15 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_repo["repo<br/>12 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_review["review<br/>18 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_review["review<br/>20 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_review_findings["review-findings<br/>67 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>57 symbols · 1 files"]
@@ -306,7 +306,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_step_table["step-table<br/>20 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_steps["steps<br/>102 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary["summary<br/>36 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>7 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>10 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tasks["tasks<br/>36 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests["tests<br/>163 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>39 symbols · 1 files"]
@@ -364,7 +364,9 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_issues -->|42| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_decisions -->|41| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_ci_ci -->|38| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_steps -->|37| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_steps -->|38| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_challenge -->|36| n_bkit_core_engine_commands_workflow_review_findings
+  n_bkit_core_engine_commands_workflow_summary_findings -->|36| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_workflows -->|35| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_ledgers -->|34| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_commands_workflow_tracker
@@ -378,6 +380,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_counters -->|28| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_counters -->|28| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_status -->|28| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_steps -->|27| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_context -->|25| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|25| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tests -->|24| n_bkit_core_engine_commands_workflow_plan_blocks
@@ -385,7 +388,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|24| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_worktrees -->|24| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_checks_after_tools -->|23| n_bkit_core_engine_install_project_docs
-  n_bkit_core_engine_commands_workflow_challenge -->|23| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_tests -->|23| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_tools_instructions -->|22| n_bkit_core_engine_tools_instructions_sources
   n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
@@ -395,7 +397,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_land
   n_bkit_core_engine_commands_workflow_locks -->|20| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|20| n_bkit_core_engine_commands_workflow_tests
-  n_bkit_core_engine_commands_workflow_summary_findings -->|20| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_tests -->|20| n_bkit_core_engine_commands_workflow_tests_changed
   n_bkit_core_engine_commands_workflow_branches -->|19| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_checks_before_index -->|19| n_bkit_core_engine_checks_before_repo
@@ -403,7 +404,6 @@ flowchart LR
   n_bkit_core_engine_commands_lib -->|19| n_bkit_core_engine_ledgers_journal
   n_bkit_core_engine_commands_workflow_decisions -->|19| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|19| n_bkit_core_engine_commands_workflow_ledgers
-  n_bkit_core_engine_commands_workflow_steps -->|19| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_tasks -->|19| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_tracker -->|19| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|19| n_bkit_core_engine_commands_workflow_issues
@@ -455,6 +455,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_junit -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_review -->|13| n_bkit_core_engine_commands_workflow_review_findings
+  n_bkit_core_engine_commands_workflow_steps -->|13| n_bkit_core_engine_ledgers_journal
   n_bkit_core_engine_commands_workflow_tasks -->|13| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_tracker -->|13| n_bkit_core_engine_shared_json
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_json
@@ -484,6 +485,7 @@ flowchart LR
   n_bkit_core_engine_commands_install_upgrade -->|10| n_bkit_core_engine_install_manifest
   n_bkit_core_engine_checks_before_index -->|10| n_bkit_core_engine_checks_before_context_fetch
   n_bkit_core_engine_commands_workflow_branches -->|10| n_bkit_core_engine_shared_branches
+  n_bkit_core_engine_commands_workflow_decisions -->|10| n_bkit_core_engine_commands_workflow_counters
   n_bkit_core_engine_commands_workflow_guard -->|10| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_issues -->|10| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_review_findings -->|10| n_bkit_core_engine_commands_workflow_plan_blocks
@@ -491,7 +493,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_runs -->|10| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_runtime -->|10| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_status -->|10| n_bkit_core_engine_commands_workflow_open_decision
-  n_bkit_core_engine_commands_workflow_steps -->|10| n_bkit_core_engine_ledgers_journal
+  n_bkit_core_engine_commands_workflow_summary -->|10| n_bkit_core_engine_commands_workflow_summary_findings
   n_bkit_core_engine_commands_workflow_tasks -->|10| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_workflows -->|10| n_bkit_core_engine_checks_status_holes
   n_bkit_core_engine_install_modules_antigravity -->|10| n_bkit_core_engine_install_modules_core
@@ -500,6 +502,7 @@ flowchart LR
   n_bkit_core_engine_install_modules_core -->|10| n_bkit_core_engine_install_write
   n_bkit_core_engine_install_modules_cursor -->|10| n_bkit_core_engine_install_modules_core
   n_bkit_core_engine_install_modules_opencode -->|10| n_bkit_core_engine_install_modules_core
+  n_bkit_core_engine_commands_workflow_counters -->|9| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_install_project_docs -->|9| n_bkit_core_engine_install_managed_block
   n_bkit_core_engine_checks_after_ci_yml -->|9| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_checks_after_index -->|9| n_bkit_core_engine_checks_before_env
@@ -524,10 +527,11 @@ flowchart LR
   n_bkit_core_engine_checks_tips_detect -->|8| n_bkit_core_engine_shared_package_json
   n_bkit_core_engine_commands_install_upgrade -->|8| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_commands_workflow_counters -->|8| n_bkit_core_engine_commands_workflow_loops
-  n_bkit_core_engine_commands_workflow_decisions -->|8| n_bkit_core_engine_commands_workflow_counters
   n_bkit_core_engine_commands_workflow_ledgers -->|8| n_bkit_core_engine_shared_json
+  n_bkit_core_engine_commands_workflow_run_facts -->|8| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_step_base -->|8| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|8| n_bkit_core_engine_commands_workflow_tasks
+  n_bkit_core_engine_commands_workflow_summary_findings -->|8| n_bkit_core_engine_commands_workflow_challenge
   n_bkit_core_engine_commands_workflow_tests_jump -->|8| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_install_modules_antigravity -->|8| n_bkit_core_engine_install_write
   n_bkit_core_engine_install_modules_codex -->|8| n_bkit_core_engine_install_write
@@ -558,7 +562,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_shared_package_manager
   n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_challenge -->|7| n_bkit_core_engine_commands_workflow_counters
-  n_bkit_core_engine_commands_workflow_counters -->|7| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_decisions -->|7| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_disk -->|7| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_open_decision -->|7| n_bkit_core_engine_commands_lib
@@ -607,7 +610,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_issues -->|6| n_bkit_core_engine_commands_workflow_audit_report
   n_bkit_core_engine_commands_workflow_plans -->|6| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_steps -->|6| n_bkit_core_engine_commands_workflow_step_table
-  n_bkit_core_engine_commands_workflow_summary -->|6| n_bkit_core_engine_commands_workflow_summary_findings
   n_bkit_core_engine_commands_workflow_tests_base -->|6| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tests -->|6| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_tests -->|6| n_bkit_core_engine_commands_workflow_tests_jump
@@ -926,53 +928,53 @@ flowchart LR
   linkStyle 180 stroke:#59636eb3,stroke-width:3px
   linkStyle 181 stroke:#59636eb3,stroke-width:3px
   linkStyle 182 stroke:#59636eb3,stroke-width:3px
-  linkStyle 183 stroke:#59636eb3,stroke-width:3px
-  linkStyle 184 stroke:#59636eb3,stroke-width:3px
-  linkStyle 185 stroke:#59636eb3,stroke-width:3px
-  linkStyle 186 stroke:#59636eb3,stroke-width:3px
-  linkStyle 187 stroke:#59636eb3,stroke-width:3px
-  linkStyle 188 stroke:#59636eb3,stroke-width:3px
-  linkStyle 189 stroke:#59636eb3,stroke-width:3px
-  linkStyle 190 stroke:#59636eb3,stroke-width:3px
-  linkStyle 191 stroke:#59636eb3,stroke-width:3px
-  linkStyle 192 stroke:#59636eb3,stroke-width:3px
-  linkStyle 193 stroke:#59636eb3,stroke-width:3px
-  linkStyle 194 stroke:#59636eb3,stroke-width:3px
-  linkStyle 195 stroke:#59636eb3,stroke-width:3px
-  linkStyle 196 stroke:#59636eb3,stroke-width:3px
-  linkStyle 197 stroke:#59636eb3,stroke-width:3px
-  linkStyle 198 stroke:#59636eb3,stroke-width:3px
-  linkStyle 199 stroke:#59636eb3,stroke-width:3px
-  linkStyle 200 stroke:#59636eb3,stroke-width:3px
-  linkStyle 201 stroke:#59636eb3,stroke-width:3px
-  linkStyle 202 stroke:#59636eb3,stroke-width:3px
-  linkStyle 203 stroke:#59636eb3,stroke-width:3px
-  linkStyle 204 stroke:#59636eb3,stroke-width:3px
-  linkStyle 205 stroke:#59636eb3,stroke-width:3px
-  linkStyle 206 stroke:#59636eb3,stroke-width:3px
-  linkStyle 207 stroke:#59636eb3,stroke-width:3px
-  linkStyle 208 stroke:#59636eb3,stroke-width:3px
-  linkStyle 209 stroke:#59636eb3,stroke-width:3px
-  linkStyle 210 stroke:#59636eb3,stroke-width:3px
-  linkStyle 211 stroke:#59636eb3,stroke-width:3px
-  linkStyle 212 stroke:#59636eb3,stroke-width:3px
-  linkStyle 213 stroke:#59636eb3,stroke-width:3px
-  linkStyle 214 stroke:#59636eb3,stroke-width:3px
-  linkStyle 215 stroke:#59636eb3,stroke-width:3px
-  linkStyle 216 stroke:#59636eb3,stroke-width:3px
-  linkStyle 217 stroke:#59636eb3,stroke-width:3px
-  linkStyle 218 stroke:#59636eb3,stroke-width:3px
-  linkStyle 219 stroke:#59636eb3,stroke-width:3px
-  linkStyle 220 stroke:#59636eb3,stroke-width:3px
-  linkStyle 221 stroke:#59636eb3,stroke-width:3px
-  linkStyle 222 stroke:#59636eb3,stroke-width:3px
-  linkStyle 223 stroke:#59636eb3,stroke-width:3px
-  linkStyle 224 stroke:#59636eb3,stroke-width:3px
-  linkStyle 225 stroke:#59636eb3,stroke-width:3px
-  linkStyle 226 stroke:#59636eb3,stroke-width:3px
-  linkStyle 227 stroke:#59636eb3,stroke-width:3px
-  linkStyle 228 stroke:#59636eb3,stroke-width:3px
-  linkStyle 229 stroke:#59636eb3,stroke-width:3px
+  linkStyle 183 stroke:#59636e80,stroke-width:2px
+  linkStyle 184 stroke:#59636e80,stroke-width:2px
+  linkStyle 185 stroke:#59636e80,stroke-width:2px
+  linkStyle 186 stroke:#59636e80,stroke-width:2px
+  linkStyle 187 stroke:#59636e80,stroke-width:2px
+  linkStyle 188 stroke:#59636e80,stroke-width:2px
+  linkStyle 189 stroke:#59636e80,stroke-width:2px
+  linkStyle 190 stroke:#59636e80,stroke-width:2px
+  linkStyle 191 stroke:#59636e80,stroke-width:2px
+  linkStyle 192 stroke:#59636e80,stroke-width:2px
+  linkStyle 193 stroke:#59636e80,stroke-width:2px
+  linkStyle 194 stroke:#59636e80,stroke-width:2px
+  linkStyle 195 stroke:#59636e80,stroke-width:2px
+  linkStyle 196 stroke:#59636e80,stroke-width:2px
+  linkStyle 197 stroke:#59636e80,stroke-width:2px
+  linkStyle 198 stroke:#59636e80,stroke-width:2px
+  linkStyle 199 stroke:#59636e80,stroke-width:2px
+  linkStyle 200 stroke:#59636e80,stroke-width:2px
+  linkStyle 201 stroke:#59636e80,stroke-width:2px
+  linkStyle 202 stroke:#59636e80,stroke-width:2px
+  linkStyle 203 stroke:#59636e80,stroke-width:2px
+  linkStyle 204 stroke:#59636e80,stroke-width:2px
+  linkStyle 205 stroke:#59636e80,stroke-width:2px
+  linkStyle 206 stroke:#59636e80,stroke-width:2px
+  linkStyle 207 stroke:#59636e80,stroke-width:2px
+  linkStyle 208 stroke:#59636e80,stroke-width:2px
+  linkStyle 209 stroke:#59636e80,stroke-width:2px
+  linkStyle 210 stroke:#59636e80,stroke-width:2px
+  linkStyle 211 stroke:#59636e80,stroke-width:2px
+  linkStyle 212 stroke:#59636e80,stroke-width:2px
+  linkStyle 213 stroke:#59636e80,stroke-width:2px
+  linkStyle 214 stroke:#59636e80,stroke-width:2px
+  linkStyle 215 stroke:#59636e80,stroke-width:2px
+  linkStyle 216 stroke:#59636e80,stroke-width:2px
+  linkStyle 217 stroke:#59636e80,stroke-width:2px
+  linkStyle 218 stroke:#59636e80,stroke-width:2px
+  linkStyle 219 stroke:#59636e80,stroke-width:2px
+  linkStyle 220 stroke:#59636e80,stroke-width:2px
+  linkStyle 221 stroke:#59636e80,stroke-width:2px
+  linkStyle 222 stroke:#59636e80,stroke-width:2px
+  linkStyle 223 stroke:#59636e80,stroke-width:2px
+  linkStyle 224 stroke:#59636e80,stroke-width:2px
+  linkStyle 225 stroke:#59636e80,stroke-width:2px
+  linkStyle 226 stroke:#59636e80,stroke-width:2px
+  linkStyle 227 stroke:#59636e80,stroke-width:2px
+  linkStyle 228 stroke:#59636e80,stroke-width:2px
+  linkStyle 229 stroke:#59636e80,stroke-width:2px
   linkStyle 230 stroke:#59636e80,stroke-width:2px
   linkStyle 231 stroke:#59636e80,stroke-width:2px
   linkStyle 232 stroke:#59636e80,stroke-width:2px
@@ -1013,6 +1015,8 @@ flowchart LR
   linkStyle 267 stroke:#59636e80,stroke-width:2px
   linkStyle 268 stroke:#59636e80,stroke-width:2px
   linkStyle 269 stroke:#59636e80,stroke-width:2px
+  linkStyle 270 stroke:#59636e80,stroke-width:2px
+  linkStyle 271 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
