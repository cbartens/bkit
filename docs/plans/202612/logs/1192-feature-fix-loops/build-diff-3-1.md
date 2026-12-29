diff --git a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
index b436431d5..c52cfe91c 100644
--- a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
@@ -138,7 +138,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
    "{BKIT}" decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attempt={LOOP_ATTEMPT} --max={LOOP_MAX}
    ```
 
-   Clear `LOOP_ROUTINE`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
+   Clear `LOOP_ROUTINE` and `LOOP_RECOMMENDED`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
    - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
    - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND` = `LOOP_TREND_LINE` = `progress could not be read` → step 2.
 
@@ -147,7 +147,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
 
 2. Route — first match wins:
    - **If** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND})` → return to the calling step.
-   - **If** `LOOP_ASK` = false **and** `LOOP_RECOMMENDED` = `Try again` → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taking raised round without asking ({LOOP_TREND})` → return to the calling step.
+   - **If** `LOOP_ASK` = false **and** `LOOP_POINT` = `fix` **and** `LOOP_LIMIT` ≠ true **and** `LOOP_RECOMMENDED` = `Try again` → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taking raised round without asking ({LOOP_TREND})` → return to the calling step.
    - **If** `LOOP_ASK` = false **and** a resume in a live session finds an automatic `Stop` → step 3 asks the stopped question. A resume with nobody to ask (headless) stops again.
    - **If** `LOOP_ASK` = false → take step 3's recommendation, `LOOP_CHOSE` = `A) Stop`, `LOOP_STEP` = 3 when `LOOP_LIMIT` = true, else 5, and record it → step 5:
    ```bash
diff --git a/.agents/skills/bkit-debug/SKILL.md b/.agents/skills/bkit-debug/SKILL.md
index afe6bb510..b768d4d28 100644
--- a/.agents/skills/bkit-debug/SKILL.md
+++ b/.agents/skills/bkit-debug/SKILL.md
@@ -139,7 +139,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
    "{BKIT}" decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attempt={LOOP_ATTEMPT} --max={LOOP_MAX}
    ```
 
-   Clear `LOOP_ROUTINE`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
+   Clear `LOOP_ROUTINE` and `LOOP_RECOMMENDED`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
    - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
    - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND` = `LOOP_TREND_LINE` = `progress could not be read` → step 2.
 
@@ -148,7 +148,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
 
 2. Route — first match wins:
    - **If** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND})` → return to the calling step.
-   - **If** `LOOP_ASK` = false **and** `LOOP_RECOMMENDED` = `Try again` → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taking raised round without asking ({LOOP_TREND})` → return to the calling step.
+   - **If** `LOOP_ASK` = false **and** `LOOP_POINT` = `fix` **and** `LOOP_LIMIT` ≠ true **and** `LOOP_RECOMMENDED` = `Try again` → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taking raised round without asking ({LOOP_TREND})` → return to the calling step.
    - **If** `LOOP_ASK` = false **and** a resume in a live session finds an automatic `Stop` → step 3 asks the stopped question. A resume with nobody to ask (headless) stops again.
    - **If** `LOOP_ASK` = false → take step 3's recommendation, `LOOP_CHOSE` = `A) Stop`, `LOOP_STEP` = 3 when `LOOP_LIMIT` = true, else 5, and record it → step 5:
    ```bash
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 2fc60babc..98128affe 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -5803,4 +5803,19 @@ describe("fix-loop tier raising and trend recording (#1192)", () => {
     expect(step8).not.toContain("-raised");
     expect(commandLines(step8, "counters progress")).toEqual([]);
   });
+
+  it("debug Loop Question clears LOOP_RECOMMENDED before decisions counts so non-zero exit fails closed to Stop", () => {
+    const loop = section(workflow("debug"), /Loop Question/);
+    const step2Idx = loop.indexOf("\n2. Route");
+    expect(step2Idx).toBeGreaterThan(0);
+    const step1 = loop.slice(0, step2Idx);
+    const nonZeroIdx = step1.indexOf("exit non-zero");
+    expect(nonZeroIdx).toBeGreaterThan(0);
+    const beforeError = step1.slice(0, nonZeroIdx);
+    expect(beforeError).toMatch(/Clear[^\n]*`LOOP_ROUTINE`/i);
+    expect(beforeError).toMatch(/Clear[^\n]*`LOOP_RECOMMENDED`/i);
+    expect(step1).toMatch(/exit non-zero[^\n]*`LOOP_ASK`\s*=\s*false[^\n]*step 2/i);
+    const step2 = loop.slice(step2Idx);
+    expect(step2).toContain("`LOOP_CHOSE` = `A) Stop`");
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/counters.test.ts b/.bkit/core/engine/commands/workflow/counters.test.ts
index 56b257839..afc187410 100644
--- a/.bkit/core/engine/commands/workflow/counters.test.ts
+++ b/.bkit/core/engine/commands/workflow/counters.test.ts
@@ -883,6 +883,184 @@ describe("fix-loop tier selection", () => {
       agent: `${holistic.agent}-raised`,
     });
   });
+
+  it("counters progress keeps fix round one normal with null rowTrend when prior checks ran without a fix round", async () => {
+    const debugFix = tierFixture(tierLoops.find((item) => item.loop === "fix")!);
+    debugFix.check(0, []);
+    debugFix.check(1, ["repro.test.ts::reproduces bug"]);
+    const debugRes = await debugFix.progress();
+    expect(debugRes.code, debugRes.err).toBe(0);
+    expect(debugRes.json).toMatchObject({
+      rowTrend: null,
+      tier: "normal",
+      agent: "bkit-debug-failure-diagnose",
+      alreadyRaised: false,
+    });
+
+    const verify = tierFixture(tierLoops.find((item) => item.loop === "verify")!);
+    verify.check(2, ["verify.test.ts::restored case"]);
+    verify.check(2, ["verify.test.ts::restored case"]);
+    const verifyRes = await verify.progress();
+    expect(verifyRes.code, verifyRes.err).toBe(0);
+    expect(verifyRes.json).toMatchObject({
+      rowTrend: null,
+      tier: "normal",
+      agent: "bkit-build-plan-gaps-remediate",
+      alreadyRaised: false,
+    });
+  });
+
+  it("counters progress resets repeatTests after a clean holistic PASS and honours explicit --gate in loopTier", async () => {
+    const holistic = tierLoops.find((item) => item.loop === "holistic")!;
+    const h = tierFixture(holistic);
+    h.check(2, ["pre-clean-shared-test", "pre-clean-other"]);
+    h.fixed("normal");
+    h.rows.push(
+      {
+        type: "test-run",
+        workflow: "build",
+        step: "build-holistic-gate",
+        at: h.at(),
+        attempt: 99,
+        verdict: "PASS",
+        exitCode: 0,
+        failures: 0,
+        scope: "unit",
+        log: "fixture.log",
+        failedTests: [],
+      },
+      done("build", "build-plan-verify-holistic", h.at(), {
+        attempt: 99,
+        verdict: "PASS",
+        failures: 0,
+      }),
+    );
+    h.save();
+    h.check(3, ["post-clean-a", "post-clean-b", "post-clean-c"]);
+    h.fixed("normal");
+    h.check(1, ["pre-clean-shared-test"]);
+    const holisticRes = await h.progress();
+    expect(holisticRes.code, holisticRes.err).toBe(0);
+    expect(holisticRes.json).toMatchObject({
+      rowTrend: "closing",
+      repeatTests: [],
+      tier: "normal",
+      agent: holistic.agent,
+    });
+
+    // Explicit --gate=custom-group-gate must drive repeatTests in loopTier.
+    const verify = tierLoops.find((item) => item.loop === "verify")!;
+    const explicitGate = tierFixture(verify);
+    const pushCustomGate = (attempt: number, failures: number, failedTests: string[]) => {
+      explicitGate.rows.push(
+        {
+          type: "test-run",
+          workflow: "build",
+          step: "custom-group-gate-1",
+          at: explicitGate.at(),
+          attempt,
+          run: 1,
+          verdict: "FAIL",
+          exitCode: 1,
+          failures,
+          scope: "unit",
+          log: "fixture.log",
+          failedTests,
+        },
+        done("build", "build-plan-verify", explicitGate.at(), {
+          attempt,
+          group: 1,
+          failures: 0,
+          verdict: "CONCERNS",
+        }),
+      );
+      explicitGate.save();
+    };
+    pushCustomGate(1, 3, ["custom-repeat", "custom-a", "custom-b"]);
+    explicitGate.rows.push(
+      done("build", "build-plan-gaps-remediate", explicitGate.at(), {
+        attempt: 1,
+        group: 1,
+        tier: "normal",
+      }),
+    );
+    pushCustomGate(2, 1, ["custom-repeat"]);
+    const explicitRes = await run(
+      [
+        "counters",
+        "progress",
+        `--file=${explicitGate.file}`,
+        "--workflow=build",
+        "--loop=verify",
+        "--group=1",
+        "--gate=custom-group-gate",
+      ],
+      explicitGate.cwd,
+    );
+    expect(explicitRes.code, explicitRes.err).toBe(0);
+    expect(explicitRes.json).toMatchObject({
+      rowTrend: "closing",
+      repeatTests: ["custom-repeat"],
+      tier: "raised",
+      agent: `${verify.agent}-raised`,
+    });
+
+    // Legacy --check/--fix without --gate must not read build-group-gate-1 repeatTests.
+    const omittedGate = tierFixture(verify);
+    const pushVerifyOnly = (attempt: number, failures: number) => {
+      omittedGate.rows.push(
+        {
+          type: "test-run",
+          workflow: "build",
+          step: "build-group-gate-1",
+          at: omittedGate.at(),
+          attempt,
+          run: 1,
+          verdict: "FAIL",
+          exitCode: 1,
+          failures: 1,
+          scope: "unit",
+          log: "fixture.log",
+          failedTests: ["stale-gate-repeat"],
+        },
+        done("build", "build-plan-verify", omittedGate.at(), {
+          attempt,
+          group: 1,
+          failures,
+          verdict: "CONCERNS",
+        }),
+      );
+      omittedGate.save();
+    };
+    pushVerifyOnly(1, 3);
+    omittedGate.rows.push(
+      done("build", "build-plan-gaps-remediate", omittedGate.at(), {
+        attempt: 1,
+        group: 1,
+        tier: "normal",
+      }),
+    );
+    pushVerifyOnly(2, 1);
+    const omittedRes = await run(
+      [
+        "counters",
+        "progress",
+        `--file=${omittedGate.file}`,
+        "--workflow=build",
+        "--check=build-plan-verify",
+        "--fix=build-plan-gaps-remediate",
+        "--group=1",
+      ],
+      omittedGate.cwd,
+    );
+    expect(omittedRes.code, omittedRes.err).toBe(0);
+    expect(omittedRes.json).toMatchObject({
+      rowTrend: "closing",
+      repeatTests: [],
+      tier: "normal",
+      agent: verify.agent,
+    });
+  });
 });
 
 describe("bkit counters derive", () => {
diff --git a/.bkit/core/engine/commands/workflow/counters.ts b/.bkit/core/engine/commands/workflow/counters.ts
index 09f873bfc..e36c4345f 100644
--- a/.bkit/core/engine/commands/workflow/counters.ts
+++ b/.bkit/core/engine/commands/workflow/counters.ts
@@ -20,6 +20,7 @@ import {
   appendLine,
   cleanRound,
   CORRECTION_CANDIDATE_ROW,
+  lastCleanRound,
   managerUnstickEpisodes,
   repeatTests,
   runNumber,
@@ -40,7 +41,7 @@ import {
   type EscalateWorkflow,
 } from "../../shared/settings.js";
 import { oneLine } from "../../shared/text.js";
-import { findLoopByCheckFix, LOOPS, loopGateStep, type FixLoop } from "./loop-defs.js";
+import { findLoopByCheckFix, LOOPS, type FixLoop } from "./loop-defs.js";
 import {
   checkoutOf,
   decisionHeader,
@@ -1012,16 +1013,42 @@ export function loopTier(
   const allowance = Number(limit.out.allowance ?? limit.max);
   const grantedRound = nextFixNumber > allowance && nextFixNumber <= limit.max;
 
+  const isFirstFixRound = priorTierSteps.length === 0 && done(roundStep).length === 0;
   const rowTrend: Exclude<LoopTrend, "first-round"> | null =
-    progress.trend === "first-round" ? null : progress.trend;
+    isFirstFixRound || progress.trend === "first-round" ? null : progress.trend;
 
-  const testStep = loopGateStep(loop, group) ?? loop.check;
-  const currentAttempt = loop.gate !== undefined ? progress.rounds.at(-1)?.attempt : undefined;
+  const testStep = gateStep ?? loop.check;
+  const currentAttempt = gateStep !== undefined ? progress.rounds.at(-1)?.attempt : undefined;
   const activeRows = activeRunStatusRows(readStatusRows(file), loop.workflow);
+  let repeatRows = activeRows;
+  if (sinceClean) {
+    const lastClean = lastCleanRound(runs, loop.workflow, loop.check, clean);
+    if (lastClean !== undefined) {
+      let cleanIdx = -1;
+      for (let i = activeRows.length - 1; i >= 0; i -= 1) {
+        const r = activeRows[i];
+        if (
+          r &&
+          r.type === "step-done" &&
+          r.step === lastClean.step &&
+          (r.workflow === undefined || r.workflow === loop.workflow) &&
+          r.at === lastClean.at &&
+          r.attempt === lastClean.attempt &&
+          (lastClean.group === undefined || (r.group ?? r.subPlan) === lastClean.group)
+        ) {
+          cleanIdx = i;
+          break;
+        }
+      }
+      if (cleanIdx >= 0) {
+        repeatRows = activeRows.slice(cleanIdx + 1);
+      }
+    }
+  }
   const repeats =
     progress.rounds.length === 0
       ? []
-      : repeatTests(activeRows, loop.workflow, testStep, currentAttempt ?? undefined);
+      : repeatTests(repeatRows, loop.workflow, testStep, currentAttempt ?? undefined);
 
   const shouldRaise =
     rowTrend !== null &&
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index 54d9a70f6..fbdcd2507 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -7609,6 +7609,112 @@ describe("bkit steps finish — compaction advice", () => {
       window: 150_000,
     });
   });
+
+  it("steps finish fails before posting tracker comments or appending compaction-advice when installed raised pin is missing", async () => {
+    setupAgyEnv("conv-missing-raised-pin", { input: 12480, cacheRead: 300000 });
+    const cwd = compactionRepo();
+    fs.mkdirSync(path.join(cwd, ".codex/agents"), { recursive: true });
+    write(
+      cwd,
+      ".codex/agents/bkit-build-plan-gaps-remediate.toml",
+      'model = "gpt-5.3-codex"\nmodel_reasoning_effort = "medium"\n',
+    );
+    write(
+      cwd,
+      `${LOG}/remediate-1-log.md`,
+      "Verdict: PASS\nFixed: 1\n\n<!-- verdict:end -->\n\n# Plan Gaps\n\n## Remediation Log\n\nDONE — Gap 1: the fixture gap — fixed (src/a.ts)\n",
+    );
+    git(
+      cwd,
+      "add",
+      ".codex/agents/bkit-build-plan-gaps-remediate.toml",
+      `${LOG}/remediate-1-log.md`,
+    );
+    git(cwd, "commit", "-q", "-m", "seed remediate");
+
+    const sent = stubLinear(true);
+    const r = await run(cwd, [
+      "steps",
+      "finish",
+      `--file=${LOG}/status.jsonl`,
+      "--workflow=build",
+      "--step=build-plan-gaps-remediate",
+      "--group=1",
+      "--attempt=2",
+      "--agent=bkit-build-plan-gaps-remediate",
+      `--artifact=${LOG}/remediate-1-log.md`,
+      "--tier=raised",
+      "--trend=stuck",
+      "--host=codex",
+      "--number=9",
+      "--title=Remediate Gaps",
+      "--post",
+      "--commit=none",
+    ]);
+
+    expect(r.code).toBe(1);
+    expect(r.err).toContain("[bkit-steps]");
+    expect(r.err).toContain("bkit-build-plan-gaps-remediate-raised");
+    expect(sent).toEqual([]);
+    expect(readStatus(cwd).filter((row) => row.type === "compaction-advice")).toEqual([]);
+    expect(readStatus(cwd).filter((row) => row.type === "step-done")).toEqual([]);
+  });
+
+  it("steps finish converts missing prompts.md raised section into CommandError EXIT.NO instead of uncaught throw", async () => {
+    const fakePkg = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-pkg-")));
+    dirs.push(fakePkg);
+    fs.mkdirSync(path.join(fakePkg, ".bkit/core/.bkit"), { recursive: true });
+    fs.mkdirSync(path.join(fakePkg, ".bkit/core/prompts"), { recursive: true });
+    fs.copyFileSync(
+      path.join(REPO_ROOT, ".bkit/core/prompts/bkit-build-plan-gaps-remediate.md"),
+      path.join(fakePkg, ".bkit/core/prompts/bkit-build-plan-gaps-remediate.md"),
+    );
+    fs.writeFileSync(
+      path.join(fakePkg, ".bkit/core/.bkit/prompts.md"),
+      "# Prompts\n\nNo raised section.\n",
+      "utf8",
+    );
+    pkgRootOverride.dir = fakePkg;
+
+    const cwd = repo();
+    fs.mkdirSync(path.join(cwd, ".codex/agents"), { recursive: true });
+    write(
+      cwd,
+      ".codex/agents/bkit-build-plan-gaps-remediate.toml",
+      'model = "gpt-5.3-codex"\nmodel_reasoning_effort = "medium"\n',
+    );
+    write(
+      cwd,
+      ".codex/agents/bkit-build-plan-gaps-remediate-raised.toml",
+      'model = "gpt-5.4"\nmodel_reasoning_effort = "medium"\n',
+    );
+    write(
+      cwd,
+      "logs/remediate-1-log.md",
+      "Verdict: PASS\nFixed: 1\n\n<!-- verdict:end -->\n\n# Plan Gaps\n\n## Remediation Log\n\nDONE — Gap 1: the fixture gap — fixed (src/a.ts)\n",
+    );
+
+    const r = await run(cwd, [
+      "steps",
+      "finish",
+      "--file=logs/status.jsonl",
+      "--workflow=build",
+      "--step=build-plan-gaps-remediate",
+      "--group=1",
+      "--attempt=2",
+      "--agent=bkit-build-plan-gaps-remediate",
+      "--artifact=logs/remediate-1-log.md",
+      "--tier=raised",
+      "--trend=stuck",
+      "--host=codex",
+      "--commit=none",
+    ]);
+
+    expect(r.code).toBe(1);
+    expect(r.err).toContain("[bkit-steps]");
+    expect(r.err).toMatch(/raised subagent/i);
+    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
+  });
 });
 
 describe("steps finish build-challenge shared findings", () => {
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 5042ce224..f43c42b52 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -1692,7 +1692,15 @@ async function finish(ctx: RunContext): Promise<number> {
 
   const resolveRaisedAgent = (base: string): string => {
     const promptsMd = path.join(getBkitDocsRoot(), "prompts.md");
-    const specs = parseRaisedSubagents(promptsMd);
+    let specs: ReturnType<typeof parseRaisedSubagents>;
+    try {
+      specs = parseRaisedSubagents(promptsMd);
+    } catch (err) {
+      throw new CommandError(
+        EXIT.NO,
+        err instanceof Error ? err.message : `Failed to read raised subagent pins: ${String(err)}`,
+      );
+    }
     const spec = specs.find((s) => s.base === base);
     if (!spec) {
       throw new CommandError(
@@ -2078,6 +2086,83 @@ async function finish(ctx: RunContext): Promise<number> {
   if (!["auto", "none"].includes(commit))
     throw new CommandError(EXIT.USAGE, "--commit must be auto or none");
 
+  // Resolve tier / trend / model / effort telemetry before bkit:generate, tracker --post,
+  // and compaction-advice writes so a missing raised pin or malformed prompts.md fails closed
+  // with no side effects.
+  let rowTier: "normal" | "raised" | undefined = tierFlag;
+  let rowTrend: "closing" | "stuck" | "worse" | "unknown" | undefined = trendFlag;
+  let rowModel: string | null | undefined;
+  let rowEffort: string | null | undefined;
+
+  if (
+    workflow === "build" &&
+    (step === "build-plan-tests" || step === "build-plan-tasks") &&
+    group !== undefined
+  ) {
+    const planCandidate = str(f.plan) ?? (fs.existsSync(file) ? runPlanPath(file) : undefined);
+    const planAbs = planCandidate !== undefined ? path.resolve(ctx.cwd, planCandidate) : undefined;
+    if (planAbs !== undefined && fs.existsSync(planAbs)) {
+      const blocks = parsePlanBlocks(fs.readFileSync(planAbs, "utf-8"));
+      const grp = blocks.groups.find((g) => g.group === group);
+      const challengeRound = grp ? challengeGroupRound(grp.title) : null;
+      if (challengeRound !== null) {
+        rowTier = "normal";
+        if (rowTrend === undefined && challengeRound >= 2 && fs.existsSync(file)) {
+          const startAt = activeRunStart(file, "build")?.at;
+          const active =
+            typeof startAt === "string"
+              ? runStatusRows(readStatusEvents(file), "build", startAt)
+              : readStatusRows(file);
+          const mergeRow = active
+            .filter(
+              (r) =>
+                r.type === "challenge-merge" &&
+                (r.workflow === undefined || r.workflow === "build") &&
+                r.round === challengeRound,
+            )
+            .at(-1);
+          const mergeTrend = mergeRow?.trend;
+          if (
+            typeof mergeTrend === "string" &&
+            VALID_STEP_TRENDS.has(mergeTrend as "closing" | "stuck" | "worse" | "unknown")
+          ) {
+            rowTrend = mergeTrend as "closing" | "stuck" | "worse" | "unknown";
+          }
+        }
+      } else if (tierFlag === undefined && trendFlag === undefined) {
+        rowTier = undefined;
+        rowTrend = undefined;
+      }
+    }
+  }
+
+  if (rowTier !== undefined) {
+    const platform = rawHost ?? hostChat(process.env, undefined, ctx.log).platform;
+    const targetAgent =
+      agents.length > 0
+        ? rowTier === "raised"
+          ? resolveRaisedAgent(agents[0]!)
+          : agents[0]!
+        : undefined;
+    if (platform === "unknown" || targetAgent === undefined) {
+      rowModel = null;
+      rowEffort = null;
+    } else {
+      const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+      const pin =
+        configuredModel(top, platform, targetAgent) ??
+        (top !== ctx.cwd ? configuredModel(ctx.cwd, platform, targetAgent) : null);
+      if (pin === null) {
+        throw new CommandError(
+          EXIT.NO,
+          `Missing installed host agent file or model pin for "${targetAgent}" on ${platform}`,
+        );
+      }
+      rowModel = pin.model;
+      rowEffort = pin.effort;
+    }
+  }
+
   // A code step never edits a planned test case: each one's own lines must still be the
   // lines the group's tests step recorded at its red. Every other edit to the file is
   // ordinary code-step work the verifier reads in the diff. The holistic fix spans every group.
@@ -2551,81 +2636,6 @@ async function finish(ctx: RunContext): Promise<number> {
     }
   };
 
-  // Resolve tier / trend / model / effort telemetry for fix steps and challenge fix groups.
-  let rowTier: "normal" | "raised" | undefined = tierFlag;
-  let rowTrend: "closing" | "stuck" | "worse" | "unknown" | undefined = trendFlag;
-  let rowModel: string | null | undefined;
-  let rowEffort: string | null | undefined;
-
-  if (
-    workflow === "build" &&
-    (step === "build-plan-tests" || step === "build-plan-tasks") &&
-    group !== undefined
-  ) {
-    const planCandidate = str(f.plan) ?? (fs.existsSync(file) ? runPlanPath(file) : undefined);
-    const planAbs = planCandidate !== undefined ? path.resolve(ctx.cwd, planCandidate) : undefined;
-    if (planAbs !== undefined && fs.existsSync(planAbs)) {
-      const blocks = parsePlanBlocks(fs.readFileSync(planAbs, "utf-8"));
-      const grp = blocks.groups.find((g) => g.group === group);
-      const challengeRound = grp ? challengeGroupRound(grp.title) : null;
-      if (challengeRound !== null) {
-        rowTier = "normal";
-        if (rowTrend === undefined && challengeRound >= 2 && fs.existsSync(file)) {
-          const startAt = activeRunStart(file, "build")?.at;
-          const active =
-            typeof startAt === "string"
-              ? runStatusRows(readStatusEvents(file), "build", startAt)
-              : readStatusRows(file);
-          const mergeRow = active
-            .filter(
-              (r) =>
-                r.type === "challenge-merge" &&
-                (r.workflow === undefined || r.workflow === "build") &&
-                r.round === challengeRound,
-            )
-            .at(-1);
-          const mergeTrend = mergeRow?.trend;
-          if (
-            typeof mergeTrend === "string" &&
-            VALID_STEP_TRENDS.has(mergeTrend as "closing" | "stuck" | "worse" | "unknown")
-          ) {
-            rowTrend = mergeTrend as "closing" | "stuck" | "worse" | "unknown";
-          }
-        }
-      } else if (tierFlag === undefined && trendFlag === undefined) {
-        rowTier = undefined;
-        rowTrend = undefined;
-      }
-    }
-  }
-
-  if (rowTier !== undefined) {
-    const platform = rawHost ?? hostChat(process.env, undefined, ctx.log).platform;
-    const targetAgent =
-      agents.length > 0
-        ? rowTier === "raised"
-          ? resolveRaisedAgent(agents[0]!)
-          : agents[0]!
-        : undefined;
-    if (platform === "unknown" || targetAgent === undefined) {
-      rowModel = null;
-      rowEffort = null;
-    } else {
-      const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
-      const pin =
-        configuredModel(top, platform, targetAgent) ??
-        (top !== ctx.cwd ? configuredModel(ctx.cwd, platform, targetAgent) : null);
-      if (pin === null) {
-        throw new CommandError(
-          EXIT.NO,
-          `Missing installed host agent file or model pin for "${targetAgent}" on ${platform}`,
-        );
-      }
-      rowModel = pin.model;
-      rowEffort = pin.effort;
-    }
-  }
-
   if (planTick !== undefined && planTick.ticked.length > 0)
     fs.writeFileSync(planTick.planFile, planTick.nextText);
   let written: ReturnType<typeof writeStepRow>;
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
index e503fb7d4..445e2612c 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
@@ -126,7 +126,7 @@ _No tracker connected, skip step._
    "{BKIT}" decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attempt={LOOP_ATTEMPT} --max={LOOP_MAX}
    ```
 
-   Clear `LOOP_ROUTINE`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
+   Clear `LOOP_ROUTINE` and `LOOP_RECOMMENDED`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
    - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
    - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND` = `LOOP_TREND_LINE` = `progress could not be read` → step 2.
 
@@ -135,7 +135,7 @@ _No tracker connected, skip step._
 
 2. Route — first match wins:
    - **If** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND})` → return to the calling step.
-   - **If** `LOOP_ASK` = false **and** `LOOP_RECOMMENDED` = `Try again` → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taking raised round without asking ({LOOP_TREND})` → return to the calling step.
+   - **If** `LOOP_ASK` = false **and** `LOOP_POINT` = `fix` **and** `LOOP_LIMIT` ≠ true **and** `LOOP_RECOMMENDED` = `Try again` → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taking raised round without asking ({LOOP_TREND})` → return to the calling step.
    - **If** `LOOP_ASK` = false **and** a resume in a live session finds an automatic `Stop` → step 3 asks the stopped question. A resume with nobody to ask (headless) stops again.
    - **If** `LOOP_ASK` = false → take step 3's recommendation, `LOOP_CHOSE` = `A) Stop`, `LOOP_STEP` = 3 when `LOOP_LIMIT` = true, else 5, and record it → step 5:
    ```bash
diff --git a/.bkit/core/engine/render/models.test.ts b/.bkit/core/engine/render/models.test.ts
index 38da53a1a..5d1986844 100644
--- a/.bkit/core/engine/render/models.test.ts
+++ b/.bkit/core/engine/render/models.test.ts
@@ -247,6 +247,74 @@ it("extendLookupsWithRaised writes no variant for ollama raised twins", () => {
   }
 });
 
+it("extendLookupsWithRaised resolves effort and clamping against direct raised Model Overrides", () => {
+  const prompts = path.join(getBkitDocsRoot(), "prompts.md");
+  const sourceEfforts = parseModelLookupForColumn(prompts, "Effort");
+  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "raised-overrides-"));
+  try {
+    const overridesPath = path.join(dir, "prompts.md");
+    fs.writeFileSync(
+      overridesPath,
+      [
+        "<!-- bkit:start -->",
+        "<!-- bkit:end -->",
+        "",
+        "## Model Overrides",
+        "",
+        "| Prompt | Provider | Model |",
+        "| --- | --- | --- |",
+        "| `bkit-debug-failure-diagnose-raised` | Google | `gemini-4-neon` |",
+        "| `bkit-build-plan-gaps-remediate-raised` | OpenRouter | `openai/gpt-6.2-sol` |",
+        "| `bkit-debug-failure-diagnose-raised` | OpenRouter | `openai/gpt-6.2-sol` |",
+        "",
+      ].join("\n"),
+      "utf-8",
+    );
+
+    // 1. Google/Antigravity: normal diagnose overridden to high-cap gemini-4-carbon,
+    // raised twin overridden to xhigh-cap gemini-4-neon -> must resolve xhigh, not high.
+    const googleModels = parseModelLookupForColumn(prompts, "Google");
+    googleModels.set("bkit-debug-failure-diagnose", "gemini-4-carbon");
+    const googleResolved = extendLookupsWithRaised(prompts, {
+      program: "antigravity",
+      provider: "google",
+      modelLookup: googleModels,
+      effortLookup: new Map(sourceEfforts),
+      overridesPath,
+    });
+    expect(googleResolved.modelLookup.get("bkit-debug-failure-diagnose-raised")).toBe(
+      "gemini-4-neon",
+    );
+    expect(googleResolved.effortLookup.get("bkit-debug-failure-diagnose-raised")).toBe("xhigh");
+
+    // 2. OpenRouter: verify overridden to off-bar deepseek (max ladder) and diagnose to
+    // variant-less mimo-v2.6-pro (null), while both raised twins override to at-bar gpt-6.2-sol.
+    const openrouterModels = parseModelLookupForColumn(prompts, "OpenRouter");
+    openrouterModels.set("bkit-build-plan-gaps-remediate", "deepseek/deepseek-v4.1-flash-1214");
+    openrouterModels.set("bkit-build-plan-verify", "deepseek/deepseek-v4.1-flash-1214");
+    openrouterModels.set("bkit-debug-failure-diagnose", "xiaomi/mimo-v2.6-pro");
+    const openrouterResolved = extendLookupsWithRaised(prompts, {
+      program: "opencode",
+      provider: "openrouter",
+      modelLookup: openrouterModels,
+      effortLookup: new Map(sourceEfforts),
+      overridesPath,
+    });
+    expect(openrouterResolved.modelLookup.get("bkit-build-plan-gaps-remediate-raised")).toBe(
+      "openai/gpt-6.2-sol",
+    );
+    expect(openrouterResolved.effortLookup.get("bkit-build-plan-gaps-remediate-raised")).toBe(
+      "medium",
+    );
+    expect(openrouterResolved.modelLookup.get("bkit-debug-failure-diagnose-raised")).toBe(
+      "openai/gpt-6.2-sol",
+    );
+    expect(openrouterResolved.effortLookup.get("bkit-debug-failure-diagnose-raised")).toBe("xhigh");
+  } finally {
+    fs.rmSync(dir, { recursive: true, force: true });
+  }
+});
+
 describe("parseModelLookup", () => {
   it("pairs all 27 Opus roles with Astra and all 13 Sonnet roles with Sol", () => {
     const file = path.join(getBkitDocsRoot(), "prompts.md");
diff --git a/.bkit/core/engine/render/models.ts b/.bkit/core/engine/render/models.ts
index 8f47da54b..888647f55 100644
--- a/.bkit/core/engine/render/models.ts
+++ b/.bkit/core/engine/render/models.ts
@@ -355,10 +355,21 @@ export function extendLookupsWithRaised(
   const modelLookup = new Map(options.modelLookup);
   const effortLookup = new Map<string, string | null>(options.effortLookup);
 
+  const directRaisedOverrides = new Map<string, string>();
+  if (options.overridesPath && options.provider.toLowerCase() !== "anthropic") {
+    const raisedSet = new Set(specs.map((s) => s.raised));
+    for (const o of parseModelOverrides(options.overridesPath)) {
+      if (o.provider.toLowerCase() === options.provider.toLowerCase() && raisedSet.has(o.prompt)) {
+        directRaisedOverrides.set(o.prompt, o.model);
+      }
+    }
+  }
+
   for (const spec of specs) {
     const baseModel = modelLookup.get(spec.base);
     const baseSourceEffort = options.effortLookup.get(spec.base);
-    const raisedModelRaw = modelLookup.get(spec.modelFrom);
+    const directOverride = directRaisedOverrides.get(spec.raised);
+    const raisedModelRaw = directOverride ?? modelLookup.get(spec.modelFrom);
     const raisedSourceEffort = options.effortLookup.get(spec.effortFrom);
     if (!baseModel || !baseSourceEffort || !raisedModelRaw || !raisedSourceEffort) {
       throw new Error(
@@ -387,7 +398,7 @@ export function extendLookupsWithRaised(
       effortMap,
     );
     let raisedModel =
-      options.program === "cursor" && raisedEffort
+      options.program === "cursor" && directOverride === undefined && raisedEffort
         ? raisedModelRaw.replace(/-(low|medium|high|xhigh)$/, `-${raisedEffort}`)
         : raisedModelRaw;
 
@@ -400,7 +411,7 @@ export function extendLookupsWithRaised(
           raisedModel,
           EFFORT_LADDER[idx + 1]!,
         );
-        if (options.program === "cursor" && raisedEffort) {
+        if (options.program === "cursor" && directOverride === undefined && raisedEffort) {
           raisedModel = raisedModel.replace(/-(low|medium|high|xhigh)$/, `-${raisedEffort}`);
         }
       }
@@ -410,15 +421,6 @@ export function extendLookupsWithRaised(
     effortLookup.set(spec.raised, raisedEffort);
   }
 
-  if (options.overridesPath && options.provider.toLowerCase() !== "anthropic") {
-    const raisedSet = new Set(specs.map((s) => s.raised));
-    for (const o of parseModelOverrides(options.overridesPath)) {
-      if (o.provider.toLowerCase() === options.provider.toLowerCase() && raisedSet.has(o.prompt)) {
-        modelLookup.set(o.prompt, o.model);
-      }
-    }
-  }
-
   return { specs, modelLookup, effortLookup };
 }
 
diff --git a/.bkit/core/workflows/bkit-debug.md b/.bkit/core/workflows/bkit-debug.md
index c5b727529..9c3b48426 100644
--- a/.bkit/core/workflows/bkit-debug.md
+++ b/.bkit/core/workflows/bkit-debug.md
@@ -154,7 +154,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    "{BKIT}" decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attempt={LOOP_ATTEMPT} --max={LOOP_MAX}
    ```
 
-   Clear `LOOP_ROUTINE`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
+   Clear `LOOP_ROUTINE` and `LOOP_RECOMMENDED`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
    - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
    - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND` = `LOOP_TREND_LINE` = `progress could not be read` → step 2.
 
@@ -163,7 +163,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 
 2. Route — first match wins:
    - **If** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND})` → return to the calling step.
-   - **If** `LOOP_ASK` = false **and** `LOOP_RECOMMENDED` = `Try again` → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taking raised round without asking ({LOOP_TREND})` → return to the calling step.
+   - **If** `LOOP_ASK` = false **and** `LOOP_POINT` = `fix` **and** `LOOP_LIMIT` ≠ true **and** `LOOP_RECOMMENDED` = `Try again` → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taking raised round without asking ({LOOP_TREND})` → return to the calling step.
    - **If** `LOOP_ASK` = false **and** a resume in a live session finds an automatic `Stop` → step 3 asks the stopped question. A resume with nobody to ask (headless) stops again.
    - **If** `LOOP_ASK` = false → take step 3's recommendation, `LOOP_CHOSE` = `A) Stop`, `LOOP_STEP` = 3 when `LOOP_LIMIT` = true, else 5, and record it → step 5:
    ```bash
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 7bfac4a67..b3b6dd15e 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -11571,7 +11571,7 @@ PR created or adopted
 Compose the loop question (writes nothing):
 **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND` = `LOOP_TREND_LINE` = `progress could not be read` → step 2.
 **If** `LOOP_ASK_NOW` = false → `LOOP_ROUTINE` = true → step 2.
-**If** `LOOP_ASK` = false **and** `LOOP_RECOMMENDED` = `Try again` → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taking raised round without asking ({LOOP_TREND})` → return to the calling step.
+**If** `LOOP_ASK` = false **and** `LOOP_POINT` = `fix` **and** `LOOP_LIMIT` ≠ true **and** `LOOP_RECOMMENDED` = `Try again` → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taking raised round without asking ({LOOP_TREND})` → return to the calling step.
 `LOOP_SHOW` word for word (attempt line, failure counts, Q1, options, recommendation and default).
 `LOOP_ARTIFACT` in one line.
 Asked only with `ask` = true and not headless, when `askNow` is true (`decisions counts --loop`): trend stuck or worse, or the soak limit used up
diff --git a/.bkit/version b/.bkit/version
index eb3b96795..0f452d94f 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -13,7 +13,7 @@
     ".opencode/opencode.json": "f88f7d9b018d44d34d4f86952dd1db6a048f576a3a1a4e34ea88ab320f8e116f",
     ".claude/commands/bkit-auto.md": "5034905257c72e76f7ff64b423810c0152d5217e9dc564a56a6a3c0439c6eaf3",
     ".claude/commands/bkit-build.md": "ec7fa7379dbfc7d854f359d6f84029357b9618eafe7f1ad5ed747b2e86c9f2b4",
-    ".claude/commands/bkit-debug.md": "53c5907bee64af39204c667b98744e678e00a090ff18e0d94bdf2331c3bc99e8",
+    ".claude/commands/bkit-debug.md": "631ab447de45f057f3cd8a63d9f30e613065ea43864a51d2a9acd889d9404e7e",
     ".claude/commands/bkit-design.md": "1948235fd29025fc0877fe9ea5ede518e1940bb5ce813e71d20762fa612e6d59",
     ".claude/commands/bkit-plan.md": "74103f7a6548fd0d58bb33e57975e99fc9b026d57bece12dba4411201ef63e3c",
     ".claude/commands/bkit-ship.md": "2708d4761cdcf93a11b8d61ed86da852a5d1edb96871302ac34a907a2163ba20",
@@ -45,7 +45,7 @@
     ".claude/agents/bkit-utility-update-documentation.md": "89b1e4fb5801c9cca20d7e9ddb2f773d46a78e0144bbdbc1953423058a4cf541",
     ".cursor/commands/bkit-auto.md": "59f50f4ffcd13d04cb81b34a7ea6cd4b6468df5f91d2c37e7e8a11ea9b6428f6",
     ".cursor/commands/bkit-build.md": "c06e706bd68087adbd441103e28f98c6baeb148c6f40c017addf8dbe138076e4",
-    ".cursor/commands/bkit-debug.md": "bce80d40e80047c78fd35ff05ed0a4a8c643207bb5fc2c15d8859ee32c9de746",
+    ".cursor/commands/bkit-debug.md": "ed60b4ff329f0a17cbb20e0cd3db5dd32c5c624074a8417b37d3247334fb8ee8",
     ".cursor/commands/bkit-design.md": "ab214b662e96b14ffbc30230531b2332155a61485fd0fc8168b0e6ec0ad89166",
     ".cursor/commands/bkit-plan.md": "a0e22594232e494955873d7d82c09511b7c43ca3796a2d9892b2ef2f36bd8237",
     ".cursor/commands/bkit-ship.md": "3488b3900019f9865b345ade650511f58433d3c9662dfd6a743bda2015ed9219",
@@ -103,7 +103,7 @@
     ".opencode/agents/bkit-utility-update-documentation.md": "55ec66e332e6b3a2d4081ba473a6b1226afdf3141899f043a3a87b069614086f",
     ".opencode/commands/bkit-auto.md": "8a139f1e2dfc23b3505b30d992b366e5a0681292454eda7295b942d021b0071d",
     ".opencode/commands/bkit-build.md": "07ac02fcc890577bcfe3582d7cf96bc006e02ebdcdbc98c8f54693632adef3fb",
-    ".opencode/commands/bkit-debug.md": "93ad766bdbaaf6e15d872b68411cfa4f5c6a94192151695aa52ea7aa1875a85f",
+    ".opencode/commands/bkit-debug.md": "416093e67dff92bdca8ba21f42ecd870fcd0fc2a737e82e34e887c48db4b4d3f",
     ".opencode/commands/bkit-design.md": "9f0b615a0b12e0b4090cb4702c873dc1d98068c30ac0909d3d70f3d141176e8f",
     ".opencode/commands/bkit-plan.md": "fa86dbf2feef69dbdc729917b36e5c204e8755edc0cca4aebd210a366b13bd97",
     ".opencode/commands/bkit-ship.md": "f1d24a229510fd31c6abd1aea1f84bda398bbf93ec60418e8bf683ace1c891b6",
diff --git a/.claude/commands/bkit-debug.md b/.claude/commands/bkit-debug.md
index 4676b20dd..963442d90 100644
--- a/.claude/commands/bkit-debug.md
+++ b/.claude/commands/bkit-debug.md
@@ -135,7 +135,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    "{BKIT}" decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attempt={LOOP_ATTEMPT} --max={LOOP_MAX}
    ```
 
-   Clear `LOOP_ROUTINE`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
+   Clear `LOOP_ROUTINE` and `LOOP_RECOMMENDED`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
    - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
    - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND` = `LOOP_TREND_LINE` = `progress could not be read` → step 2.
 
@@ -144,7 +144,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 
 2. Route — first match wins:
    - **If** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND})` → return to the calling step.
-   - **If** `LOOP_ASK` = false **and** `LOOP_RECOMMENDED` = `Try again` → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taking raised round without asking ({LOOP_TREND})` → return to the calling step.
+   - **If** `LOOP_ASK` = false **and** `LOOP_POINT` = `fix` **and** `LOOP_LIMIT` ≠ true **and** `LOOP_RECOMMENDED` = `Try again` → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taking raised round without asking ({LOOP_TREND})` → return to the calling step.
    - **If** `LOOP_ASK` = false **and** a resume in a live session finds an automatic `Stop` → step 3 asks the stopped question. A resume with nobody to ask (headless) stops again.
    - **If** `LOOP_ASK` = false → take step 3's recommendation, `LOOP_CHOSE` = `A) Stop`, `LOOP_STEP` = 3 when `LOOP_LIMIT` = true, else 5, and record it → step 5:
    ```bash
diff --git a/.cursor/commands/bkit-debug.md b/.cursor/commands/bkit-debug.md
index 181f01a23..0ab4c9316 100644
--- a/.cursor/commands/bkit-debug.md
+++ b/.cursor/commands/bkit-debug.md
@@ -134,7 +134,7 @@ Debug Feature — Autonomous diagnosis and remediation
    "{BKIT}" decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attempt={LOOP_ATTEMPT} --max={LOOP_MAX}
    ```
 
-   Clear `LOOP_ROUTINE`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
+   Clear `LOOP_ROUTINE` and `LOOP_RECOMMENDED`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
    - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
    - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND` = `LOOP_TREND_LINE` = `progress could not be read` → step 2.
 
@@ -143,7 +143,7 @@ Debug Feature — Autonomous diagnosis and remediation
 
 2. Route — first match wins:
    - **If** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND})` → return to the calling step.
-   - **If** `LOOP_ASK` = false **and** `LOOP_RECOMMENDED` = `Try again` → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taking raised round without asking ({LOOP_TREND})` → return to the calling step.
+   - **If** `LOOP_ASK` = false **and** `LOOP_POINT` = `fix` **and** `LOOP_LIMIT` ≠ true **and** `LOOP_RECOMMENDED` = `Try again` → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taking raised round without asking ({LOOP_TREND})` → return to the calling step.
    - **If** `LOOP_ASK` = false **and** a resume in a live session finds an automatic `Stop` → step 3 asks the stopped question. A resume with nobody to ask (headless) stops again.
    - **If** `LOOP_ASK` = false → take step 3's recommendation, `LOOP_CHOSE` = `A) Stop`, `LOOP_STEP` = 3 when `LOOP_LIMIT` = true, else 5, and record it → step 5:
    ```bash
diff --git a/.opencode/commands/bkit-debug.md b/.opencode/commands/bkit-debug.md
index 5fc25d9e6..1868c65e8 100644
--- a/.opencode/commands/bkit-debug.md
+++ b/.opencode/commands/bkit-debug.md
@@ -138,7 +138,7 @@ $ARGUMENTS
    "{BKIT}" decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attempt={LOOP_ATTEMPT} --max={LOOP_MAX}
    ```
 
-   Clear `LOOP_ROUTINE`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
+   Clear `LOOP_ROUTINE` and `LOOP_RECOMMENDED`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
    - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
    - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND` = `LOOP_TREND_LINE` = `progress could not be read` → step 2.
 
@@ -147,7 +147,7 @@ $ARGUMENTS
 
 2. Route — first match wins:
    - **If** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND})` → return to the calling step.
-   - **If** `LOOP_ASK` = false **and** `LOOP_RECOMMENDED` = `Try again` → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taking raised round without asking ({LOOP_TREND})` → return to the calling step.
+   - **If** `LOOP_ASK` = false **and** `LOOP_POINT` = `fix` **and** `LOOP_LIMIT` ≠ true **and** `LOOP_RECOMMENDED` = `Try again` → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taking raised round without asking ({LOOP_TREND})` → return to the calling step.
    - **If** `LOOP_ASK` = false **and** a resume in a live session finds an automatic `Stop` → step 3 asks the stopped question. A resume with nobody to ask (headless) stops again.
    - **If** `LOOP_ASK` = false → take step 3's recommendation, `LOOP_CHOSE` = `A) Stop`, `LOOP_STEP` = 3 when `LOOP_LIMIT` = true, else 5, and record it → step 5:
    ```bash
diff --git a/dist/commands/workflow/counters.js b/dist/commands/workflow/counters.js
index a92b6149f..292e1b4ec 100644
--- a/dist/commands/workflow/counters.js
+++ b/dist/commands/workflow/counters.js
@@ -10,12 +10,12 @@
 //            0 is a legal answer (that step simply has not run).
 import * as fs from "node:fs";
 import * as path from "node:path";
-import { activeDoneSteps, activeDoneStepsSinceClean, activeRunStatusRows, allRunsDoneSteps, appendLine, cleanRound, CORRECTION_CANDIDATE_ROW, managerUnstickEpisodes, repeatTests, runNumber, statusTimestamp, } from "../../ledgers/status.js";
+import { activeDoneSteps, activeDoneStepsSinceClean, activeRunStatusRows, allRunsDoneSteps, appendLine, cleanRound, CORRECTION_CANDIDATE_ROW, lastCleanRound, managerUnstickEpisodes, repeatTests, runNumber, statusTimestamp, } from "../../ledgers/status.js";
 import * as packageRoots from "../../shared/package-roots.js";
 import { parseRaisedSubagents } from "../../render/models.js";
 import { ASK_POINTS, ESCALATE_WORKFLOWS, readBkitConfig, readEscalateSetting, } from "../../shared/settings.js";
 import { oneLine } from "../../shared/text.js";
-import { findLoopByCheckFix, LOOPS, loopGateStep } from "./loop-defs.js";
+import { findLoopByCheckFix, LOOPS } from "./loop-defs.js";
 import { checkoutOf, decisionHeader, parseDecisionItems, runPlanPath, SOURCE_PATHS, supersededDecisionNumber, } from "./open-decision.js";
 import { headlessRun } from "./runtime.js";
 import { CommandError, EXIT, git, runGit, wholeNumber, } from "../lib.js";
@@ -741,13 +741,37 @@ export function loopTier(file, cwd, loop, progress, group, sinceClean, gate) {
     });
     const allowance = Number(limit.out.allowance ?? limit.max);
     const grantedRound = nextFixNumber > allowance && nextFixNumber <= limit.max;
-    const rowTrend = progress.trend === "first-round" ? null : progress.trend;
-    const testStep = loopGateStep(loop, group) ?? loop.check;
-    const currentAttempt = loop.gate !== undefined ? progress.rounds.at(-1)?.attempt : undefined;
+    const isFirstFixRound = priorTierSteps.length === 0 && done(roundStep).length === 0;
+    const rowTrend = isFirstFixRound || progress.trend === "first-round" ? null : progress.trend;
+    const testStep = gateStep ?? loop.check;
+    const currentAttempt = gateStep !== undefined ? progress.rounds.at(-1)?.attempt : undefined;
     const activeRows = activeRunStatusRows(readStatusRows(file), loop.workflow);
+    let repeatRows = activeRows;
+    if (sinceClean) {
+        const lastClean = lastCleanRound(runs, loop.workflow, loop.check, clean);
+        if (lastClean !== undefined) {
+            let cleanIdx = -1;
+            for (let i = activeRows.length - 1; i >= 0; i -= 1) {
+                const r = activeRows[i];
+                if (r &&
+                    r.type === "step-done" &&
+                    r.step === lastClean.step &&
+                    (r.workflow === undefined || r.workflow === loop.workflow) &&
+                    r.at === lastClean.at &&
+                    r.attempt === lastClean.attempt &&
+                    (lastClean.group === undefined || (r.group ?? r.subPlan) === lastClean.group)) {
+                    cleanIdx = i;
+                    break;
+                }
+            }
+            if (cleanIdx >= 0) {
+                repeatRows = activeRows.slice(cleanIdx + 1);
+            }
+        }
+    }
     const repeats = progress.rounds.length === 0
         ? []
-        : repeatTests(activeRows, loop.workflow, testStep, currentAttempt ?? undefined);
+        : repeatTests(repeatRows, loop.workflow, testStep, currentAttempt ?? undefined);
     const shouldRaise = rowTrend !== null &&
         (rowTrend === "stuck" ||
             rowTrend === "worse" ||
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index c33d158e3..9821ee1b4 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -1361,7 +1361,13 @@ async function finish(ctx) {
     }
     const resolveRaisedAgent = (base) => {
         const promptsMd = path.join(getBkitDocsRoot(), "prompts.md");
-        const specs = parseRaisedSubagents(promptsMd);
+        let specs;
+        try {
+            specs = parseRaisedSubagents(promptsMd);
+        }
+        catch (err) {
+            throw new CommandError(EXIT.NO, err instanceof Error ? err.message : `Failed to read raised subagent pins: ${String(err)}`);
+        }
         const spec = specs.find((s) => s.base === base);
         if (!spec) {
             throw new CommandError(EXIT.NO, `Missing raised subagent entry for "${base}" in ${promptsMd}`);
@@ -1692,6 +1698,69 @@ async function finish(ctx) {
     const commit = str(f.commit) ?? "auto";
     if (!["auto", "none"].includes(commit))
         throw new CommandError(EXIT.USAGE, "--commit must be auto or none");
+    // Resolve tier / trend / model / effort telemetry before bkit:generate, tracker --post,
+    // and compaction-advice writes so a missing raised pin or malformed prompts.md fails closed
+    // with no side effects.
+    let rowTier = tierFlag;
+    let rowTrend = trendFlag;
+    let rowModel;
+    let rowEffort;
+    if (workflow === "build" &&
+        (step === "build-plan-tests" || step === "build-plan-tasks") &&
+        group !== undefined) {
+        const planCandidate = str(f.plan) ?? (fs.existsSync(file) ? runPlanPath(file) : undefined);
+        const planAbs = planCandidate !== undefined ? path.resolve(ctx.cwd, planCandidate) : undefined;
+        if (planAbs !== undefined && fs.existsSync(planAbs)) {
+            const blocks = parsePlanBlocks(fs.readFileSync(planAbs, "utf-8"));
+            const grp = blocks.groups.find((g) => g.group === group);
+            const challengeRound = grp ? challengeGroupRound(grp.title) : null;
+            if (challengeRound !== null) {
+                rowTier = "normal";
+                if (rowTrend === undefined && challengeRound >= 2 && fs.existsSync(file)) {
+                    const startAt = activeRunStart(file, "build")?.at;
+                    const active = typeof startAt === "string"
+                        ? runStatusRows(readStatusEvents(file), "build", startAt)
+                        : readStatusRows(file);
+                    const mergeRow = active
+                        .filter((r) => r.type === "challenge-merge" &&
+                        (r.workflow === undefined || r.workflow === "build") &&
+                        r.round === challengeRound)
+                        .at(-1);
+                    const mergeTrend = mergeRow?.trend;
+                    if (typeof mergeTrend === "string" &&
+                        VALID_STEP_TRENDS.has(mergeTrend)) {
+                        rowTrend = mergeTrend;
+                    }
+                }
+            }
+            else if (tierFlag === undefined && trendFlag === undefined) {
+                rowTier = undefined;
+                rowTrend = undefined;
+            }
+        }
+    }
+    if (rowTier !== undefined) {
+        const platform = rawHost ?? hostChat(process.env, undefined, ctx.log).platform;
+        const targetAgent = agents.length > 0
+            ? rowTier === "raised"
+                ? resolveRaisedAgent(agents[0])
+                : agents[0]
+            : undefined;
+        if (platform === "unknown" || targetAgent === undefined) {
+            rowModel = null;
+            rowEffort = null;
+        }
+        else {
+            const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+            const pin = configuredModel(top, platform, targetAgent) ??
+                (top !== ctx.cwd ? configuredModel(ctx.cwd, platform, targetAgent) : null);
+            if (pin === null) {
+                throw new CommandError(EXIT.NO, `Missing installed host agent file or model pin for "${targetAgent}" on ${platform}`);
+            }
+            rowModel = pin.model;
+            rowEffort = pin.effort;
+        }
+    }
     // A code step never edits a planned test case: each one's own lines must still be the
     // lines the group's tests step recorded at its red. Every other edit to the file is
     // ordinary code-step work the verifier reads in the diff. The holistic fix spans every group.
@@ -2118,67 +2187,6 @@ async function finish(ctx) {
             ctx.log(`compaction advice error (fail-open): ${detail}`);
         }
     };
-    // Resolve tier / trend / model / effort telemetry for fix steps and challenge fix groups.
-    let rowTier = tierFlag;
-    let rowTrend = trendFlag;
-    let rowModel;
-    let rowEffort;
-    if (workflow === "build" &&
-        (step === "build-plan-tests" || step === "build-plan-tasks") &&
-        group !== undefined) {
-        const planCandidate = str(f.plan) ?? (fs.existsSync(file) ? runPlanPath(file) : undefined);
-        const planAbs = planCandidate !== undefined ? path.resolve(ctx.cwd, planCandidate) : undefined;
-        if (planAbs !== undefined && fs.existsSync(planAbs)) {
-            const blocks = parsePlanBlocks(fs.readFileSync(planAbs, "utf-8"));
-            const grp = blocks.groups.find((g) => g.group === group);
-            const challengeRound = grp ? challengeGroupRound(grp.title) : null;
-            if (challengeRound !== null) {
-                rowTier = "normal";
-                if (rowTrend === undefined && challengeRound >= 2 && fs.existsSync(file)) {
-                    const startAt = activeRunStart(file, "build")?.at;
-                    const active = typeof startAt === "string"
-                        ? runStatusRows(readStatusEvents(file), "build", startAt)
-                        : readStatusRows(file);
-                    const mergeRow = active
-                        .filter((r) => r.type === "challenge-merge" &&
-                        (r.workflow === undefined || r.workflow === "build") &&
-                        r.round === challengeRound)
-                        .at(-1);
-                    const mergeTrend = mergeRow?.trend;
-                    if (typeof mergeTrend === "string" &&
-                        VALID_STEP_TRENDS.has(mergeTrend)) {
-                        rowTrend = mergeTrend;
-                    }
-                }
-            }
-            else if (tierFlag === undefined && trendFlag === undefined) {
-                rowTier = undefined;
-                rowTrend = undefined;
-            }
-        }
-    }
-    if (rowTier !== undefined) {
-        const platform = rawHost ?? hostChat(process.env, undefined, ctx.log).platform;
-        const targetAgent = agents.length > 0
-            ? rowTier === "raised"
-                ? resolveRaisedAgent(agents[0])
-                : agents[0]
-            : undefined;
-        if (platform === "unknown" || targetAgent === undefined) {
-            rowModel = null;
-            rowEffort = null;
-        }
-        else {
-            const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
-            const pin = configuredModel(top, platform, targetAgent) ??
-                (top !== ctx.cwd ? configuredModel(ctx.cwd, platform, targetAgent) : null);
-            if (pin === null) {
-                throw new CommandError(EXIT.NO, `Missing installed host agent file or model pin for "${targetAgent}" on ${platform}`);
-            }
-            rowModel = pin.model;
-            rowEffort = pin.effort;
-        }
-    }
     if (planTick !== undefined && planTick.ticked.length > 0)
         fs.writeFileSync(planTick.planFile, planTick.nextText);
     let written;
diff --git a/dist/render/models.js b/dist/render/models.js
index 0f84b40ce..afb470380 100644
--- a/dist/render/models.js
+++ b/dist/render/models.js
@@ -267,10 +267,20 @@ export function extendLookupsWithRaised(promptsMdPath, options) {
     const effortMap = parseEffortMap(promptsMdPath);
     const modelLookup = new Map(options.modelLookup);
     const effortLookup = new Map(options.effortLookup);
+    const directRaisedOverrides = new Map();
+    if (options.overridesPath && options.provider.toLowerCase() !== "anthropic") {
+        const raisedSet = new Set(specs.map((s) => s.raised));
+        for (const o of parseModelOverrides(options.overridesPath)) {
+            if (o.provider.toLowerCase() === options.provider.toLowerCase() && raisedSet.has(o.prompt)) {
+                directRaisedOverrides.set(o.prompt, o.model);
+            }
+        }
+    }
     for (const spec of specs) {
         const baseModel = modelLookup.get(spec.base);
         const baseSourceEffort = options.effortLookup.get(spec.base);
-        const raisedModelRaw = modelLookup.get(spec.modelFrom);
+        const directOverride = directRaisedOverrides.get(spec.raised);
+        const raisedModelRaw = directOverride ?? modelLookup.get(spec.modelFrom);
         const raisedSourceEffort = options.effortLookup.get(spec.effortFrom);
         if (!baseModel || !baseSourceEffort || !raisedModelRaw || !raisedSourceEffort) {
             throw new Error(`${LOG_PREFIX} Missing base/source pin for raised subagent "${spec.raised}" (${spec.base})`);
@@ -282,14 +292,14 @@ export function extendLookupsWithRaised(promptsMdPath, options) {
         }
         const normalEffort = resolveHostEffort(options.program, options.provider, baseModel, baseSourceEffort, effortMap);
         let raisedEffort = resolveHostEffort(options.program, options.provider, raisedModelRaw, raisedSourceEffort, effortMap);
-        let raisedModel = options.program === "cursor" && raisedEffort
+        let raisedModel = options.program === "cursor" && directOverride === undefined && raisedEffort
             ? raisedModelRaw.replace(/-(low|medium|high|xhigh)$/, `-${raisedEffort}`)
             : raisedModelRaw;
         if (raisedModel === baseModel && raisedEffort !== null && raisedEffort === normalEffort) {
             const idx = EFFORT_LADDER.indexOf(raisedEffort);
             if (idx !== -1 && idx < EFFORT_LADDER.length - 1) {
                 raisedEffort = clampSteppedEffort(options.program, options.provider, raisedModel, EFFORT_LADDER[idx + 1]);
-                if (options.program === "cursor" && raisedEffort) {
+                if (options.program === "cursor" && directOverride === undefined && raisedEffort) {
                     raisedModel = raisedModel.replace(/-(low|medium|high|xhigh)$/, `-${raisedEffort}`);
                 }
             }
@@ -297,14 +307,6 @@ export function extendLookupsWithRaised(promptsMdPath, options) {
         modelLookup.set(spec.raised, raisedModel);
         effortLookup.set(spec.raised, raisedEffort);
     }
-    if (options.overridesPath && options.provider.toLowerCase() !== "anthropic") {
-        const raisedSet = new Set(specs.map((s) => s.raised));
-        for (const o of parseModelOverrides(options.overridesPath)) {
-            if (o.provider.toLowerCase() === options.provider.toLowerCase() && raisedSet.has(o.prompt)) {
-                modelLookup.set(o.prompt, o.model);
-            }
-        }
-    }
     return { specs, modelLookup, effortLookup };
 }
 /**
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 6cd7b00fc..f34f7dd60 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -980,3 +980,5 @@
 {"schema":3,"ts":1798340857343,"firstTs":1798340857343,"updates":1,"kind":"deferral","key":"1369-other-group4-owner-only-and-active-marker-liveness","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["1369-step-15-automatic","#1369","#1331","#1333","docs/plans/202612/1333-manager-accept-test-design.md § Out of Scope","docs/plans/202612/logs/1369-step-15-automatic/plan-v2-reviewed.md § Out of Scope","1300-manager-answers-honoured-only-in-bound-runs"],"type":"feature","category":"agentic","severity":"LOW","reason":"scope-declared","summary":"Other Group 4 owner-only ask points, owner wait attribution (#1331), and managed-run active marker liveness overhaul are excluded from P-1.","description":"Declared out of scope in parent design docs/plans/202612/1333-manager-accept-test-design.md § Out of Scope and plan-v2-reviewed.md § Out of Scope; tracked under #1331 and existing 1300-* decisions.","remediation":"Track under #1331 and dedicated follow-up work outside P-1.","status":"OPEN"}
 {"schema":3,"ts":1798362122793,"firstTs":1797686900054,"updates":3,"kind":"deferral","key":"1143-cursor-grok-config-permission-mode-check","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["1143","1339","https://github.com/cbartens/bkit/issues/1339"],"status":"CLOSED","reason":"needs-decision","category":"tooling","severity":"MEDIUM","summary":"`bkit check` does not read the user-level mode of the newer unified Cursor CLI, `[ui] permission_mode` in `~/.grok/config.toml`, so a Cursor CLI set to ask before every tool call gets no advisory","description":"Closed without a change: the owner dropped the advisory on 2026-12-27 and closed #1339 as not planned."}
 {"schema":3,"ts":1798362122798,"firstTs":1797462491380,"updates":2,"kind":"deferral","key":"1156-oos-plan-update-stub-verdict-header","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["1156","https://github.com/cbartens/bkit/issues/1156","docs/plans/202612/1156-update-step-engine-plan.md","plan-update-stub-keeps-prior-verdict-header"],"status":"TRIAGED","reason":"scope-declared","category":"agentic","severity":"LOW","summary":"The open failure where bkit-plan-update seeds a later plan copy with the prior verdict header still in the body is in scope of #1156","description":"Task 7 of the #1156 plan adds --strip-header to the command that starts a new plan version."}
+{"schema":3,"ts":1798445458870,"firstTs":1798445458870,"updates":1,"kind":"deferral","key":"1192-feature-fix-loops-challenge-low-bkit-core-engine-commands-workflow-counters-ts-1565-5f2e170c","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1192-feature-fix-loops"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`counters progress --loop=verify` accepts missing `--group` and ungrouped `--loop` values accept extraneous `--group`, silently mixing groups or dropping all rounds","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/counters.ts:1565: `counters progress --loop=verify` accepts missing `--group` and ungrouped `--loop` values accept extraneous `--group`, silently mixing groups or dropping all rounds. Done when: `countersCommand.verbs.progress` in `.bkit/core/engine/commands/workflow/counters.ts` rejects `(loop.grouped === true) !== (group !== undefined)` with `EXIT.USAGE` (exit 2, matching `loops.ts:66`) whenever `--loop` is supplied.","source":".bkit/core/engine/commands/workflow/counters.ts:1565","status":"OPEN"}
+{"schema":3,"ts":1798445458871,"firstTs":1798445458871,"updates":1,"kind":"deferral","key":"1192-feature-fix-loops-challenge-low-bkit-core-engine-ledgers-status-ts-762-d8098c13","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1192-feature-fix-loops"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`bkit status row` accepts engine-owned `challenge-merge` rows, allowing spoofed or accidental writes to control `steps finish` resume trend telemetry","description":"LOW build challenge finding at .bkit/core/engine/ledgers/status.ts:762: `bkit status row` accepts engine-owned `challenge-merge` rows, allowing spoofed or accidental writes to control `steps finish` resume trend telemetry. Done when: `ENGINE_ROW_TYPES` in `.bkit/core/engine/ledgers/status.ts` includes `\"challenge-merge\"` and `.bkit/core/engine/commands/workflow/status.ts` maps it to `` `challenge merge` `` so `bkit status row --type=challenge-merge` exits 2 without modifying `status.jsonl`.","source":".bkit/core/engine/ledgers/status.ts:762","status":"OPEN"}
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 0de05f0af..c4c535953 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -8,7 +8,7 @@
     "reason": "1127: Q170 B.2 newest gap-group brief; Q171 B.1 writers open only brief-listed linked files; merged dev design-update spike FAIL (+13)"
   },
   "workflows": {
-    "ceiling": 57805,
-    "reason": "1192: fix-loop trend/tier dispatch and Q5 A routing in bkit-build.md (+109) and bkit-debug.md (+67)"
+    "ceiling": 57815,
+    "reason": "1192: Challenge Round 1 Task 14 fail-closed LOOP_RECOMMENDED guard in bkit-debug.md (+10)"
   }
 }
