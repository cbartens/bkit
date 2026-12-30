diff --git a/.bkit/core/engine/commands/workflow/counters.test.ts b/.bkit/core/engine/commands/workflow/counters.test.ts
index 4ad919587..0a300a37b 100644
--- a/.bkit/core/engine/commands/workflow/counters.test.ts
+++ b/.bkit/core/engine/commands/workflow/counters.test.ts
@@ -3633,6 +3633,81 @@ describe("bkit counters escalate and escalate grant", () => {
     }
   });
 
+  const grantBuildEscalate = (file: string, cwd: string) =>
+    run(
+      [
+        "counters",
+        "grant",
+        "--name=ESCALATE",
+        "--value=1",
+        `--file=${file}`,
+        "--workflow=build",
+        "--point=build.escalate",
+      ],
+      cwd,
+    );
+
+  /** A build at its unstick cap of 1 whose owner allowed another attempt on the recorded rows. */
+  const ownerAllowedAtCap = () =>
+    log([
+      started("build", "2026-12-08T10:00:00Z"),
+      managerFix("build", "2026-12-08T10:01:00Z", "ep-1"),
+      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:02:00Z", reason: "escalate" },
+      { type: "owner-answer", workflow: "build", at: "2026-12-08T10:03:00Z", by: "owner" },
+    ]);
+
+  it("a repeated escalate grant does not tell the agent to ask the owner again", async () => {
+    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } });
+    const file = ownerAllowedAtCap();
+    const first = await grantBuildEscalate(file, cwd);
+    expect(first.code, first.err).toBe(0);
+
+    const repeat = await grantBuildEscalate(file, cwd);
+    expect(repeat.code).toBe(1);
+    expect(repeat.json).toMatchObject({ granted: false, reason: "owner-answer-required" });
+    expect(repeat.err).not.toMatch(/owner-pause\b/);
+    expect(repeat.err).not.toMatch(/owner-answer(?!-required)/);
+    expect(repeat.err).toMatch(/allowance\b.*\bin place\b/);
+  });
+
+  it("a headless escalate grant refusal names no rows to record", async () => {
+    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } });
+    const file = ownerAllowedAtCap();
+    vi.stubEnv("BKIT_RUNTIME", "GITHUB_ACTION");
+    try {
+      const refused = await grantBuildEscalate(file, cwd);
+      expect(refused.code).toBe(1);
+      expect(refused.json).toMatchObject({ granted: false, reason: "owner-answer-required" });
+      expect(refused.err).not.toMatch(/owner-pause\b/);
+      expect(refused.err).not.toMatch(/owner-answer(?!-required)/);
+    } finally {
+      vi.unstubAllEnvs();
+    }
+  });
+
+  it("counters escalate and a refused escalate grant name the stop route beside the grant", async () => {
+    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } });
+    const file = log([
+      started("build", "2026-12-08T10:00:00Z"),
+      managerFix("build", "2026-12-08T10:01:00Z", "ep-1"),
+    ]);
+    const atCap = await escalate(file, "build", cwd);
+    expect(atCap.code).toBe(1);
+    expect(atCap.json).toMatchObject({ allowed: false, route: "ask-owner" });
+    const refused = await grantBuildEscalate(file, cwd);
+    expect(refused.code).toBe(1);
+    expect(refused.json).toMatchObject({ granted: false, reason: "owner-answer-required" });
+
+    // The logged text only: the JSON on stdout is the question, not the instruction.
+    for (const told of [atCap.err, refused.err]) {
+      expect(told).toContain("bkit workflows fail");
+      expect(told).toContain("--escalate-declined");
+      expect(told).toMatch(/\bgrant/);
+      expect(told).toMatch(/owner-pause\b.*reason=escalate\b/s);
+      expect(told).toMatch(/owner-answer(?!-required).*by=owner\b/s);
+    }
+  });
+
   it("counters grant for escalate enforces owner-only escalate pause order on build and non-build workflows and raises maxEscalate 0 by 1", async () => {
     const cwd = pkgDir({
       workflows: {
diff --git a/.bkit/core/engine/commands/workflow/counters.ts b/.bkit/core/engine/commands/workflow/counters.ts
index 0a5073891..941c9b8ef 100644
--- a/.bkit/core/engine/commands/workflow/counters.ts
+++ b/.bkit/core/engine/commands/workflow/counters.ts
@@ -1458,9 +1458,13 @@ export const countersCommand: CommandSpec = {
         if (!result.granted) {
           ctx.log(`counter ${String(ctx.flags.name)}: no allowance granted (${result.reason})`);
           if (result.reason === "owner-answer-required") {
-            ctx.log(
-              "record owner-pause (reason=escalate) before asking the owner and owner-answer (by=owner) after the reply, then run this grant again.",
-            );
+            if (result.grants > 0 && value < result.max) {
+              ctx.log("an earlier grant's allowance is in place.");
+            } else if (value >= result.max && !headlessRun(ctx.cwd)) {
+              ctx.log(
+                "record owner-pause (reason=escalate) before asking the owner and owner-answer (by=owner) after the reply. Run this grant again only if the owner allows another attempt; if the owner stops, re-run `bkit workflows fail` with --escalate-declined.",
+              );
+            }
           }
           ctx.emit({
             granted: false,
@@ -1519,7 +1523,7 @@ export const countersCommand: CommandSpec = {
         }
         if (res.route === "ask-owner") {
           ctx.log(
-            "record owner-pause (reason=escalate) before asking the owner the printed question and owner-answer (by=owner) after the reply, then run grantCommand.",
+            "record owner-pause (reason=escalate) before asking the owner the printed question and owner-answer (by=owner) after the reply. Run grantCommand only if the owner allows another attempt; if the owner stops, re-run `bkit workflows fail` with --escalate-declined.",
           );
         }
         ctx.emit({ ...res });
diff --git a/dist/commands/workflow/counters.js b/dist/commands/workflow/counters.js
index f4cdbfce0..71ac0ec90 100644
--- a/dist/commands/workflow/counters.js
+++ b/dist/commands/workflow/counters.js
@@ -1120,7 +1120,12 @@ export const countersCommand = {
                 if (!result.granted) {
                     ctx.log(`counter ${String(ctx.flags.name)}: no allowance granted (${result.reason})`);
                     if (result.reason === "owner-answer-required") {
-                        ctx.log("record owner-pause (reason=escalate) before asking the owner and owner-answer (by=owner) after the reply, then run this grant again.");
+                        if (result.grants > 0 && value < result.max) {
+                            ctx.log("an earlier grant's allowance is in place.");
+                        }
+                        else if (value >= result.max && !headlessRun(ctx.cwd)) {
+                            ctx.log("record owner-pause (reason=escalate) before asking the owner and owner-answer (by=owner) after the reply. Run this grant again only if the owner allows another attempt; if the owner stops, re-run `bkit workflows fail` with --escalate-declined.");
+                        }
                     }
                     ctx.emit({
                         granted: false,
@@ -1171,7 +1176,7 @@ export const countersCommand = {
                     ctx.log(`escalate cap reached for ${workflow} (${res.used}/${res.max}); route=${res.route}`);
                 }
                 if (res.route === "ask-owner") {
-                    ctx.log("record owner-pause (reason=escalate) before asking the owner the printed question and owner-answer (by=owner) after the reply, then run grantCommand.");
+                    ctx.log("record owner-pause (reason=escalate) before asking the owner the printed question and owner-answer (by=owner) after the reply. Run grantCommand only if the owner allows another attempt; if the owner stops, re-run `bkit workflows fail` with --escalate-declined.");
                 }
                 ctx.emit({ ...res });
                 return res.allowed ? EXIT.OK : EXIT.NO;
