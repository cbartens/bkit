diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index 33251da92..d43862ffe 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -5841,6 +5841,51 @@ describe("bkit steps finish — a build code step makes the generated output cur
     }
   });
 
+  it("steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes", async () => {
+    const cases: Array<[string, string]> = [
+      ["deleted", "rm -f package.json"],
+      ["null", "printf 'null\\n' > package.json"],
+      ["array", "printf '[]\\n' > package.json"],
+      ["string", "printf '\"text\"\\n' > package.json"],
+      ["number", "printf '42\\n' > package.json"],
+    ];
+    const shapes: Array<[string, Record<string, unknown>]> = [
+      ["no-workflows", {}],
+      ["with-workflows", { bkit: { workflows: { plan: { tasks: 5 } } } }],
+    ];
+    for (const [kind, cmd] of cases) {
+      for (const [shapeName, bkit] of shapes) {
+        const label = `${kind}/${shapeName}`;
+        const cwd = stale(cmd, "#!/bin/sh\nexit 0\n");
+        const pkg = JSON.parse(fs.readFileSync(path.join(cwd, "package.json"), "utf-8"));
+        Object.assign(pkg, bkit);
+        write(cwd, "package.json", JSON.stringify(pkg) + "\n");
+        git(cwd, "add", "package.json");
+        git(cwd, "commit", "-qm", "package shape");
+        const beforeBytes = fs.readFileSync(path.join(cwd, "package.json"), "utf-8");
+        const head = git(cwd, "rev-parse", "HEAD");
+        vi.stubEnv("BKIT_ENGINE_JOURNAL", "on");
+        let result: Awaited<ReturnType<typeof run>>;
+        try {
+          result = await run(cwd, EXECUTE);
+        } finally {
+          vi.unstubAllEnvs();
+        }
+        expect(result.code, `${label}: ${result.err}`).toBe(1);
+        expect(result.err, label).not.toContain("changed bkit.workflows");
+        expect(result.err, label).toMatch(
+          /package\.json.*(malformed|deleted|object|invalid|JSON)|(malformed|deleted).*package\.json/i,
+        );
+        expect(git(cwd, "rev-parse", "HEAD"), label).toBe(head);
+        expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8"), label).toBe(SEED);
+        expect(fs.readFileSync(path.join(cwd, "package.json"), "utf-8"), label).toBe(beforeBytes);
+        expect(frictionRows(cwd), label).toEqual([
+          expect.objectContaining({ key: "steps-finish-generate/build-plan-tasks" }),
+        ]);
+      }
+    }
+  });
+
   function shortGenerationTimeout() {
     const realSpawn = originalChildProcess.spawnSync;
     const bounds: Array<number | undefined> = [];
