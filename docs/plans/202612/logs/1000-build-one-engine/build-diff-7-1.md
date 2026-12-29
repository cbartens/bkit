diff --git a/.agents/plugins/bkit/skills/bkit-auto/SKILL.md b/.agents/plugins/bkit/skills/bkit-auto/SKILL.md
index 61f559546..8e1db05bc 100644
--- a/.agents/plugins/bkit/skills/bkit-auto/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-auto/SKILL.md
@@ -35,7 +35,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase (Antigravity)"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{PHASE}`, `{ARG}`, `{FID}`, `{ISSUE_ID}`, `{OWNER_REPO}`, `{OWNER}`, `{REPO}`, `{BRANCH}`, `{PR_NUMBER}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` only when tracker wired — empty under `none`). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included, unless the block's **Route** names its own exit 81 route. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included, unless the block's **Route** names its own exit 81 route. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.agents/skills/bkit-auto/SKILL.md b/.agents/skills/bkit-auto/SKILL.md
index 701ce10a8..324aca50e 100644
--- a/.agents/skills/bkit-auto/SKILL.md
+++ b/.agents/skills/bkit-auto/SKILL.md
@@ -37,7 +37,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase (Codex)"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{PHASE}`, `{ARG}`, `{FID}`, `{ISSUE_ID}`, `{OWNER_REPO}`, `{OWNER}`, `{REPO}`, `{BRANCH}`, `{PR_NUMBER}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` only when tracker wired — empty under `none`). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included, unless the block's **Route** names its own exit 81 route. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included, unless the block's **Route** names its own exit 81 route. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts b/.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts
index 82f04bb40..790f99b88 100644
--- a/.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts
+++ b/.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts
@@ -129,6 +129,28 @@ describe("bkit-runtime-prose-audit (presence, NOT behaviour)", () => {
       expect(auto).toMatch(/^- \*\*External tools:\*\* [^\n]*exit 80\) → \*\*Failure Path\*\*/m);
     });
 
+    it("bkit-auto Commands bullet omits gh MCP fallback and exit 80 routing", () => {
+      const auto = readWorkflow("bkit-auto.md");
+      const commands = auto.split("\n").find((line) => line.startsWith("- **Commands:**"));
+      expect(commands).toBeDefined();
+      expect(commands).not.toContain("gh MCP fallback");
+      expect(commands).not.toMatch(/\bexit 80\b/);
+      expect(commands).toContain(
+        "exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included, unless the block's **Route** names its own exit 81 route",
+      );
+      expect(auto).not.toContain("gh MCP fallback");
+    });
+
+    it("bkit-auto Commands bullet routes no exit 80 to gh MCP fallback", () => {
+      const auto = readWorkflow("bkit-auto.md");
+      const commands = auto.split("\n").find((line) => line.startsWith("- **Commands:**"));
+      expect(commands).toBeDefined();
+      expect(commands).not.toMatch(/exit 80\s*→/);
+      expect(commands).not.toContain("gh MCP fallback");
+      expect(auto).not.toContain("gh MCP fallback");
+      expect(auto).toMatch(/^- \*\*External tools:\*\* [^\n]*exit 80\) → \*\*Failure Path\*\*/m);
+    });
+
     it("every phase workflow carries the same gh MCP fallback line, and its transport-row call passes --file", () => {
       const phases = WORKFLOW_FILES.filter((f) => f !== "bkit-auto.md");
       const lines = phases.map((f) =>
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 40622c0b6..7c2193dc4 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -63,6 +63,7 @@ import {
   EXIT_NO_STATUS,
   gateRerun,
   gateRerunAtCounts,
+  isAutomaticStop,
   hasOpenTakeover,
   letterAt,
   loopAutoStopped,
@@ -430,7 +431,7 @@ function interruptedGateRerun(file: string): ReturnType<typeof gateRerunAtCounts
   if (counts === undefined) return null;
   const answers = active
     .slice(active.indexOf(counts) + 1)
-    .filter((r) => r.type === "decision-answer" && sameFile(r));
+    .filter((r) => r.type === "decision-answer" && sameFile(r) && !isAutomaticStop(r));
   const [only] = answers;
   if (answers.length !== 1 || only.by !== "rerun" || only.q !== 1) return null;
   const named = active.some(
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 5ba3622ae..dde8d2089 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -282,7 +282,7 @@ const lastOf = <T>(rows: StatusRow[], type: string): T | null =>
   (rows.filter((r) => r.type === type).at(-1) as T | undefined) ?? null;
 
 /** A loop question's automatic `Stop` row: Q1 answered `Stop` by a headless apply. */
-const isAutomaticStop = (r: StatusRow): boolean =>
+export const isAutomaticStop = (r: StatusRow): boolean =>
   r.type === "decision-answer" &&
   Number(r.q) === 1 &&
   r.by === "headless" &&
diff --git a/.bkit/core/engine/commands/workflow/status.test.ts b/.bkit/core/engine/commands/workflow/status.test.ts
index f2420b3c9..e8bd60bfc 100644
--- a/.bkit/core/engine/commands/workflow/status.test.ts
+++ b/.bkit/core/engine/commands/workflow/status.test.ts
@@ -167,6 +167,197 @@ it("decisions route --rerun repeated after an interrupted gate rerun routes to t
   }
 });
 
+const restoreRuntime = (prev: string | undefined) => {
+  if (prev === undefined) delete process.env.BKIT_RUNTIME;
+  else process.env.BKIT_RUNTIME = prev;
+};
+
+it("status resume and repeated decisions route --rerun recover an interrupted gate rerun after a headless automatic Stop", async () => {
+  const cases: Array<{
+    from: "verify" | "holistic" | "tests";
+    step: string;
+    subStep: number;
+    verdict: string;
+    failures: number;
+    addGate: (f: ReturnType<typeof loopFixture>) => void;
+  }> = [
+    {
+      from: "verify",
+      step: "build-plan-verify",
+      subStep: 7,
+      verdict: "PASS",
+      failures: 0,
+      addGate: (f) => f.gate("verify", "FAIL"),
+    },
+    {
+      from: "holistic",
+      step: "build-plan-verify-holistic",
+      subStep: 4,
+      verdict: "PASS",
+      failures: 0,
+      addGate: (f) => f.gate("holistic", "FAIL"),
+    },
+    {
+      from: "tests",
+      step: "build-run-tests",
+      subStep: 1,
+      verdict: "FAIL",
+      failures: 1,
+      addGate: () => {},
+    },
+  ];
+  const prevRuntime = process.env.BKIT_RUNTIME;
+  try {
+    for (const { from, step, subStep, verdict, failures, addGate } of cases) {
+      const f = loopFixture(false, 2);
+      dirs.push(f.root);
+      f.check(from, verdict, failures);
+      addGate(f);
+      const decision = f.report("build-decision-1-1.md", recoveryPause(from));
+      f.row("decision-counts", {
+        file: decision,
+        sourceChanged: false,
+        gate: "FAIL",
+        loop: {
+          title: "Verify",
+          options: ["Try again", "Stop"],
+          recommended: "Stop",
+          reason: "step 3: the limit is used up and nobody can be asked",
+          step: 3,
+          attempt: "2",
+          max: "2",
+        },
+      });
+      f.git("add", ".");
+      f.git(
+        "-c",
+        "user.name=test",
+        "-c",
+        "user.email=test@example.invalid",
+        "commit",
+        "-qm",
+        "verify",
+      );
+      const decisionPath = path.join(f.root, decision);
+      process.env.BKIT_RUNTIME = "GITHUB_ACTION";
+      const applied = await f.command([
+        "decisions",
+        "apply",
+        "--by=headless",
+        `--file=${decisionPath}`,
+        `--point=build.${from}`,
+      ]);
+      expect(applied.code, applied.err).toBe(0);
+      expect(fs.readFileSync(f.file, "utf8")).toContain('"by":"headless"');
+      process.env.BKIT_RUNTIME = "LOCAL";
+      const args = ["decisions", "route", `--file=${decisionPath}`, "--rerun"];
+      const first = await f.command(args);
+      expect(first.code, first.err).toBe(0);
+      const answersAfterFirst = fs.readFileSync(f.file, "utf8").split('"decision-answer"').length;
+      const resumed = await f.command(["status", "resume", "--workflow=build", `--file=${f.file}`]);
+      expect(resumed.code, resumed.err).toBe(0);
+      expect(resumed.json).toMatchObject({ gateRerun: true, rerunFrom: from });
+      const second = await f.command(args);
+      expect(second.code, second.err).toBe(0);
+      expect(second.json).toMatchObject({
+        route: from,
+        record: from,
+        step,
+        subStep,
+        gateRerun: true,
+      });
+      const persisted = fs.readFileSync(f.file, "utf8");
+      expect(persisted.split('"decision-answer"').length).toBe(answersAfterFirst);
+      expect(persisted).not.toContain('"step":"build-decision"');
+      expect(persisted).not.toContain('"type":"allowance-granted"');
+    }
+  } finally {
+    restoreRuntime(prevRuntime);
+  }
+});
+
+it("status resume ignores an unfinished rerun answer from a superseded pause when no pause or a newer pause is open", async () => {
+  const f = loopFixture();
+  dirs.push(f.root);
+  f.check("verify", "PASS", 0);
+  f.gate("verify", "FAIL");
+  const oldDecision = f.report("build-decision-1-1.md", recoveryPause("verify"));
+  f.row("decision-counts", {
+    file: oldDecision,
+    sourceChanged: false,
+    gate: "FAIL",
+    loop: {
+      title: "Verify",
+      options: ["Try again", "Stop"],
+      recommended: "Try again",
+      reason: "step 3: progress",
+    },
+  });
+  f.git("add", ".");
+  f.git("-c", "user.name=test", "-c", "user.email=test@example.invalid", "commit", "-qm", "verify");
+  const first = await f.command([
+    "decisions",
+    "route",
+    `--file=${path.join(f.root, oldDecision)}`,
+    "--rerun",
+  ]);
+  expect(first.code, first.err).toBe(0);
+  expect(fs.readFileSync(f.file, "utf8")).toContain('"by":"rerun"');
+  expect(fs.readFileSync(f.file, "utf8")).not.toContain('"step":"build-decision"');
+
+  // Supersede build-decision-1-1.md with a higher-attempt group-1 verification row without overwriting the rerun answer.
+  fs.appendFileSync(
+    f.file,
+    `${JSON.stringify({
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-verify",
+      status: "DONE",
+      at: new Date().toISOString(),
+      parentSha: f.sha,
+      artifacts: [],
+      verdict: "PASS",
+      failures: 0,
+      attempt: 2,
+      group: 1,
+    })}\n`,
+  );
+  expect(fs.readFileSync(f.file, "utf8")).toContain('"by":"rerun"');
+
+  const resumedNoOpen = await f.command([
+    "status",
+    "resume",
+    "--workflow=build",
+    `--file=${f.file}`,
+  ]);
+  expect(resumedNoOpen.code, resumedNoOpen.err).toBe(0);
+  expect(resumedNoOpen.json).toMatchObject({ gateRerun: false, rerunFrom: null });
+
+  const newerDecision = f.report(
+    "build-decision-1-2.md",
+    "Question: CHALLENGE\nFrom: challenge\nPause step: 11\n\n**Q1 — Challenge finding:** Fix it?\nA) Accept\nB) Fix now\nRecommended: B) Fix now\n",
+  );
+  fs.appendFileSync(
+    f.file,
+    `${JSON.stringify({
+      type: "decision-counts",
+      workflow: "build",
+      at: new Date().toISOString(),
+      file: newerDecision,
+      sourceChanged: false,
+    })}\n`,
+  );
+
+  const resumedNewerOpen = await f.command([
+    "status",
+    "resume",
+    "--workflow=build",
+    `--file=${f.file}`,
+  ]);
+  expect(resumedNewerOpen.code, resumedNewerOpen.err).toBe(0);
+  expect(resumedNewerOpen.json).toMatchObject({ gateRerun: false, rerunFrom: null });
+});
+
 const dirs: string[] = [];
 afterEach(() => {
   for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
diff --git a/.bkit/core/engine/commands/workflow/status.ts b/.bkit/core/engine/commands/workflow/status.ts
index d980aa39d..424fa0c7e 100644
--- a/.bkit/core/engine/commands/workflow/status.ts
+++ b/.bkit/core/engine/commands/workflow/status.ts
@@ -59,6 +59,7 @@ import {
   gateRerunAtCounts,
   groupHandoverClosed,
   hasOpenTakeover,
+  isAutomaticStop,
   type OpenDecision,
   openDecision,
   readRunPlan,
@@ -1168,35 +1169,35 @@ export const statusCommand: CommandSpec = {
             ? verificationRecovery(runs, resumed, open, file, root)
             : null;
         if (recovery !== null) rerun = { gateRerun: false, rerunFrom: null };
-        else if (workflow === "build" && resumed.active && !rerun.gateRerun) {
+        else if (workflow === "build" && resumed.active && open !== null && !rerun.gateRerun) {
           const rows = readStatusRows(file);
           const start = rows
             .map((r) => r.type === "workflow-started" && r.workflow === "build")
             .lastIndexOf(true);
           const active = rows.slice(start + 1);
-          const answer = active
-            .filter((r) => r.type === "decision-answer" && r.by === "rerun" && r.q === 1)
-            .at(-1);
-          if (answer !== undefined && typeof answer.file === "string") {
-            const after = active.slice(active.indexOf(answer) + 1);
-            const named = after.some(
+          const openBase = path.basename(open.file);
+          const openPath = path.resolve(root, open.file);
+          const sameFile = (r: StatusRow) =>
+            typeof r.file === "string" &&
+            (path.resolve(root, r.file) === openPath || path.basename(r.file) === openBase);
+          const counts = active.filter((r) => r.type === "decision-counts" && sameFile(r)).at(-1);
+          if (counts !== undefined) {
+            const answers = active
+              .slice(active.indexOf(counts) + 1)
+              .filter((r) => r.type === "decision-answer" && sameFile(r) && !isAutomaticStop(r));
+            const [only] = answers;
+            const named = active.some(
               (r) =>
                 r.type === "step-done" &&
                 r.step === "build-decision" &&
                 Array.isArray(r.artifacts) &&
-                r.artifacts.includes(answer.file),
+                r.artifacts.some((a) => typeof a === "string" && path.basename(a) === openBase),
             );
-            const counts = active
-              .filter((r) => r.type === "decision-counts" && r.file === answer.file)
-              .at(-1);
-            const answers = active
-              .slice(counts === undefined ? 0 : active.indexOf(counts) + 1)
-              .filter((r) => r.file === answer.file && r.type === "decision-answer");
-            if (!named && counts !== undefined && answers.length === 1)
+            if (!named && answers.length === 1 && only?.by === "rerun" && only.q === 1)
               rerun = gateRerunAtCounts((rel) => {
                 const abs = path.resolve(root, rel);
                 return fs.existsSync(abs) ? fs.readFileSync(abs, "utf8") : null;
-              }, answer.file);
+              }, open.file);
           }
         }
         let point = resumed;
diff --git a/.bkit/core/workflows/bkit-auto.md b/.bkit/core/workflows/bkit-auto.md
index 8a30cb5b3..d733f9df3 100644
--- a/.bkit/core/workflows/bkit-auto.md
+++ b/.bkit/core/workflows/bkit-auto.md
@@ -33,7 +33,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{PHASE}`, `{ARG}`, `{FID}`, `{ISSUE_ID}`, `{OWNER_REPO}`, `{OWNER}`, `{REPO}`, `{BRANCH}`, `{PR_NUMBER}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` only when tracker wired — empty under `none`). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included, unless the block's **Route** names its own exit 81 route. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included, unless the block's **Route** names its own exit 81 route. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index a44f8a39f..3d83e527f 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -434,3 +434,4 @@
 {"schema":3,"ts":1798276894572,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/install/project-docs.test.ts` \"keeps conflicting boundaries and anchor collisions for owner resolution\", `.bkit/core/engine/install/project-docs.test.ts` \"area migration dry run and completed rerun write nothing\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"77dc390db816f8539a6fbfd028801057b45d2491"},"recurrenceCount":14,"lastConfirmed":1798276894572}
 {"schema":3,"ts":1798282859198,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":29,"lastConfirmed":1798282859198}
 {"schema":3,"ts":1798334547226,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate-holistic","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate-holistic"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate-holistic and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"c72b69473883f632e24f3a2fd3922364fd0e47aa"},"recurrenceCount":7,"lastConfirmed":1798334547226}
+{"schema":3,"ts":1798340494280,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":30,"lastConfirmed":1798340494280}
diff --git a/.bkit/version b/.bkit/version
index d7167eb03..059088f90 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -11,7 +11,7 @@
     ".mcp.json": "65b29f1bb28dd6296d1dc8ea34aca4826d9ca072d7cef9d2971a7045280505d9",
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "8a58cdd2723e4453510ea39181b92c979ad6198cc547fe62726800007e2f0c42",
-    ".claude/commands/bkit-auto.md": "7e10a9c2e26bc61ccc26f54f2cf30eff4e6717b0be05951a9a722f6968a606ed",
+    ".claude/commands/bkit-auto.md": "5034905257c72e76f7ff64b423810c0152d5217e9dc564a56a6a3c0439c6eaf3",
     ".claude/commands/bkit-build.md": "94c1446f290810dddca6ad733de3f979aabec85958d1349546a5dd7347d7c61a",
     ".claude/commands/bkit-debug.md": "1b202dd56da7723281cb06d3719976598ced39f780dcee90a9754b149654eb3d",
     ".claude/commands/bkit-design.md": "1948235fd29025fc0877fe9ea5ede518e1940bb5ce813e71d20762fa612e6d59",
@@ -43,7 +43,7 @@
     ".claude/agents/bkit-ship-update-docs.md": "ca520d3337260b6c10ccf391c1f690f3e90af89ddf0bde71ef20de90b337e280",
     ".claude/agents/bkit-utility-compress-markdown.md": "a53c397f883656f7aa16cff3a1d3b7adf0dc6371c6bbf488616563a355d310fe",
     ".claude/agents/bkit-utility-update-documentation.md": "1afa9cb394d640819d19bdc2245ff527c526fdbfe1cdfb038865fc497a27afd3",
-    ".cursor/commands/bkit-auto.md": "6415bb723e07745142d1aa14aa1ffc1d25b3bcf8b52c59f0f75f59db930a532f",
+    ".cursor/commands/bkit-auto.md": "59f50f4ffcd13d04cb81b34a7ea6cd4b6468df5f91d2c37e7e8a11ea9b6428f6",
     ".cursor/commands/bkit-build.md": "8ced3a4fc941f8972c06200be054d04ec2ce2f13710a6140dea574096e8e9e1d",
     ".cursor/commands/bkit-debug.md": "9ab0b5940221a9854c7313e54bf2ff40ab990018319bd28403c6aa47f8064f1a",
     ".cursor/commands/bkit-design.md": "ab214b662e96b14ffbc30230531b2332155a61485fd0fc8168b0e6ec0ad89166",
@@ -101,7 +101,7 @@
     ".opencode/agents/bkit-ship-update-docs.md": "70073412c32361400b1a0f0016fcbb7c68fc83929c9914eaa370f53e25ae794d",
     ".opencode/agents/bkit-utility-compress-markdown.md": "fb1329299b3de7b3353cbb35b9ead7d838fb9446b62efbeb8b9f6b07df443352",
     ".opencode/agents/bkit-utility-update-documentation.md": "55ec66e332e6b3a2d4081ba473a6b1226afdf3141899f043a3a87b069614086f",
-    ".opencode/commands/bkit-auto.md": "12770ceeb74c271d36b951ea9c57b1cde0379a71e1d7a58bd53a1d14dc0e6b47",
+    ".opencode/commands/bkit-auto.md": "8a139f1e2dfc23b3505b30d992b366e5a0681292454eda7295b942d021b0071d",
     ".opencode/commands/bkit-build.md": "c7f37d8d3a0c0d09542e70260da21bff83936a6051d169c9de7738feee99afc6",
     ".opencode/commands/bkit-debug.md": "694908b283f7f7edd19b77eeefba2c427b141f785527e0de696ef20ae9ebb955",
     ".opencode/commands/bkit-design.md": "9f0b615a0b12e0b4090cb4702c873dc1d98068c30ac0909d3d70f3d141176e8f",
diff --git a/.claude/commands/bkit-auto.md b/.claude/commands/bkit-auto.md
index 04cef862a..41e318b0f 100644
--- a/.claude/commands/bkit-auto.md
+++ b/.claude/commands/bkit-auto.md
@@ -34,7 +34,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{PHASE}`, `{ARG}`, `{FID}`, `{ISSUE_ID}`, `{OWNER_REPO}`, `{OWNER}`, `{REPO}`, `{BRANCH}`, `{PR_NUMBER}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` only when tracker wired — empty under `none`). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included, unless the block's **Route** names its own exit 81 route. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included, unless the block's **Route** names its own exit 81 route. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.cursor/commands/bkit-auto.md b/.cursor/commands/bkit-auto.md
index e73b18a13..ba20e17d7 100644
--- a/.cursor/commands/bkit-auto.md
+++ b/.cursor/commands/bkit-auto.md
@@ -33,7 +33,7 @@ Auto — Phase-routed dispatch of any bkit phase
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{PHASE}`, `{ARG}`, `{FID}`, `{ISSUE_ID}`, `{OWNER_REPO}`, `{OWNER}`, `{REPO}`, `{BRANCH}`, `{PR_NUMBER}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` only when tracker wired — empty under `none`). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included, unless the block's **Route** names its own exit 81 route. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included, unless the block's **Route** names its own exit 81 route. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.opencode/commands/bkit-auto.md b/.opencode/commands/bkit-auto.md
index b84c00900..a68d67082 100644
--- a/.opencode/commands/bkit-auto.md
+++ b/.opencode/commands/bkit-auto.md
@@ -37,7 +37,7 @@ $ARGUMENTS
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{PHASE}`, `{ARG}`, `{FID}`, `{ISSUE_ID}`, `{OWNER_REPO}`, `{OWNER}`, `{REPO}`, `{BRANCH}`, `{PR_NUMBER}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` only when tracker wired — empty under `none`). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included, unless the block's **Route** names its own exit 81 route. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included, unless the block's **Route** names its own exit 81 route. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 348740c3b..c6b9d44f8 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -37,7 +37,7 @@ import { CommandError, EXIT, git } from "../lib.js";
 import { askPoint, askSetting, frozenAskSetting, grantCount, grantLoopAllowance, loopProgress, } from "./counters.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { LOOPS, loopGateStep } from "./loop-defs.js";
-import { checkProblem, checkoutOf, decisionFileHeader, decisionItems, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, readRunPlan, routeProblem, runPlanPath, skipProblem, splitReason, suppressedPlanReviewFiles, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, } from "./open-decision.js";
+import { checkProblem, checkoutOf, decisionFileHeader, decisionItems, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, isAutomaticStop, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, readRunPlan, routeProblem, runPlanPath, skipProblem, splitReason, suppressedPlanReviewFiles, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, } from "./open-decision.js";
 import { classifyAt, headlessRun } from "./runtime.js";
 import { positiveInt, readRuns, str } from "./status.js";
 import { nextChallengeState, resolveDecisionTarget, resumePoint, WORKFLOW_STEPS, recoveryTarget, } from "./step-table.js";
@@ -304,7 +304,7 @@ function interruptedGateRerun(file) {
         return null;
     const answers = active
         .slice(active.indexOf(counts) + 1)
-        .filter((r) => r.type === "decision-answer" && sameFile(r));
+        .filter((r) => r.type === "decision-answer" && sameFile(r) && !isAutomaticStop(r));
     const [only] = answers;
     if (answers.length !== 1 || only.by !== "rerun" || only.q !== 1)
         return null;
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index 097e2b224..488596743 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -195,7 +195,7 @@ const isOldLayout = (read, rel, header, rows) => "Status" in header &&
 /** The last row of a type, in file order. */
 const lastOf = (rows, type) => rows.filter((r) => r.type === type).at(-1) ?? null;
 /** A loop question's automatic `Stop` row: Q1 answered `Stop` by a headless apply. */
-const isAutomaticStop = (r) => r.type === "decision-answer" &&
+export const isAutomaticStop = (r) => r.type === "decision-answer" &&
     Number(r.q) === 1 &&
     r.by === "headless" &&
     /^Stop — recommended; applied without asking/.test(String(r.answer));
diff --git a/dist/commands/workflow/status.js b/dist/commands/workflow/status.js
index 49e87c1ad..2f371d2ef 100644
--- a/dist/commands/workflow/status.js
+++ b/dist/commands/workflow/status.js
@@ -11,7 +11,7 @@ import { activeCheckRows, checkoutRoot, deriveFindingStatuses, evaluateStaleReje
 import { activeDoneSteps, validateCiSelection, ciSelectionIdentity, appendLine, DIRECTED_ROW_TYPES, directedRowProblems, ENGINE_ROW_TYPES, fold, lastRun, parseStatusLines, repeatTests, runNumber, runOrStepField, statusTimestamp, tsCompare, } from "../../ledgers/status.js";
 import { CommandError, EXIT, git, parseJson, resolveActiveRun, statusLocation, worktreeFingerprint, writeInvocation, } from "../lib.js";
 import { fixTestStep, gatedCheckStep } from "./loop-defs.js";
-import { gateRerun, gateRerunAtCounts, groupHandoverClosed, hasOpenTakeover, openDecision, readRunPlan, resolveGroupStartSha, sourceChangedSinceVerify, } from "./open-decision.js";
+import { gateRerun, gateRerunAtCounts, groupHandoverClosed, hasOpenTakeover, isAutomaticStop, openDecision, readRunPlan, resolveGroupStartSha, sourceChangedSinceVerify, } from "./open-decision.js";
 import { WORKFLOW_STEPS, isResumable, recoveryTarget, resumePoint, } from "./step-table.js";
 // ---------------------------------------------------------------------------
 // Shared with counters / steps
@@ -926,32 +926,31 @@ export const statusCommand = {
                     : null;
                 if (recovery !== null)
                     rerun = { gateRerun: false, rerunFrom: null };
-                else if (workflow === "build" && resumed.active && !rerun.gateRerun) {
+                else if (workflow === "build" && resumed.active && open !== null && !rerun.gateRerun) {
                     const rows = readStatusRows(file);
                     const start = rows
                         .map((r) => r.type === "workflow-started" && r.workflow === "build")
                         .lastIndexOf(true);
                     const active = rows.slice(start + 1);
-                    const answer = active
-                        .filter((r) => r.type === "decision-answer" && r.by === "rerun" && r.q === 1)
-                        .at(-1);
-                    if (answer !== undefined && typeof answer.file === "string") {
-                        const after = active.slice(active.indexOf(answer) + 1);
-                        const named = after.some((r) => r.type === "step-done" &&
+                    const openBase = path.basename(open.file);
+                    const openPath = path.resolve(root, open.file);
+                    const sameFile = (r) => typeof r.file === "string" &&
+                        (path.resolve(root, r.file) === openPath || path.basename(r.file) === openBase);
+                    const counts = active.filter((r) => r.type === "decision-counts" && sameFile(r)).at(-1);
+                    if (counts !== undefined) {
+                        const answers = active
+                            .slice(active.indexOf(counts) + 1)
+                            .filter((r) => r.type === "decision-answer" && sameFile(r) && !isAutomaticStop(r));
+                        const [only] = answers;
+                        const named = active.some((r) => r.type === "step-done" &&
                             r.step === "build-decision" &&
                             Array.isArray(r.artifacts) &&
-                            r.artifacts.includes(answer.file));
-                        const counts = active
-                            .filter((r) => r.type === "decision-counts" && r.file === answer.file)
-                            .at(-1);
-                        const answers = active
-                            .slice(counts === undefined ? 0 : active.indexOf(counts) + 1)
-                            .filter((r) => r.file === answer.file && r.type === "decision-answer");
-                        if (!named && counts !== undefined && answers.length === 1)
+                            r.artifacts.some((a) => typeof a === "string" && path.basename(a) === openBase));
+                        if (!named && answers.length === 1 && only?.by === "rerun" && only.q === 1)
                             rerun = gateRerunAtCounts((rel) => {
                                 const abs = path.resolve(root, rel);
                                 return fs.existsSync(abs) ? fs.readFileSync(abs, "utf8") : null;
-                            }, answer.file);
+                            }, open.file);
                     }
                 }
                 let point = resumed;
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index bc4e9eabb..a849e767d 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -8,7 +8,7 @@
     "reason": "Restore manager and worker rules lost in the 18 Dec prompt restructure (1304)"
   },
   "workflows": {
-    "ceiling": 57555,
+    "ceiling": 57546,
     "reason": "Q180 A exit-81 precedence sentence across 6 workflows"
   }
 }
