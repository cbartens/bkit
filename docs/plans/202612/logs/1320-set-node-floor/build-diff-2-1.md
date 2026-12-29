diff --git a/.bkit/core/engine/audits/templates/templates-content.test.ts b/.bkit/core/engine/audits/templates/templates-content.test.ts
index a462029b2..d3598cec8 100644
--- a/.bkit/core/engine/audits/templates/templates-content.test.ts
+++ b/.bkit/core/engine/audits/templates/templates-content.test.ts
@@ -643,6 +643,52 @@ describe("cursor cloud agent Dockerfile template (.bkit/templates/.cursor/Docker
   });
 });
 
+describe("cursor cloud agent environment (.bkit/templates/.cursor/environment.json)", () => {
+  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-cursor-env-"));
+  afterAll(() => fs.rmSync(scratch, { recursive: true, force: true }));
+
+  it("the Cursor install command runs pnpm on the pinned Node when another Node comes first on PATH", () => {
+    const template = fs.readFileSync(".bkit/templates/.cursor/environment.json", "utf-8");
+    expect(fs.readFileSync(".cursor/environment.json", "utf-8")).toBe(template);
+    const { install } = JSON.parse(template) as { install: string };
+    // Without this text the command cannot be pointed at the stand-in folder below.
+    expect(install, "the install command puts no /usr/local/bin on PATH").toContain(
+      "/usr/local/bin",
+    );
+
+    const pinned = path.join(scratch, "pinned");
+    const cursorOwn = path.join(scratch, "cursor-own");
+    const started = path.join(scratch, "started.log");
+    for (const [dir, label] of [
+      [pinned, "pinned"],
+      [cursorOwn, "cursor-own"],
+    ] as const) {
+      fs.mkdirSync(dir);
+      // $1 is the pnpm script this Node was started on; the rest are pnpm's arguments.
+      fs.writeFileSync(
+        path.join(dir, "node"),
+        `#!/bin/sh\nshift\necho "${label} $*" >> "${started}"\n`,
+        { mode: 0o755 },
+      );
+    }
+    // Like the real pnpm, the stand-in runs on whichever `node` comes first on PATH.
+    fs.writeFileSync(path.join(pinned, "pnpm"), "#!/usr/bin/env node\n", { mode: 0o755 });
+    fs.mkdirSync(path.join(scratch, ".bkit"));
+
+    const run = spawnSync("bash", ["-c", install.replaceAll("/usr/local/bin", pinned)], {
+      cwd: scratch,
+      env: { HOME: scratch, PATH: `${cursorOwn}:${pinned}:/usr/bin:/bin` },
+      encoding: "utf-8",
+    });
+
+    expect(run.status, run.stderr).toBe(0);
+    expect(fs.readFileSync(started, "utf-8").trim().split("\n")).toEqual([
+      "pinned install --frozen-lockfile",
+      "pinned exec bkit context provision",
+    ]);
+  });
+});
+
 /** A step's `run:` body, empty for a `uses:` step. */
 const stepRun = (step: { run?: string }): string => step.run ?? "";
 
diff --git a/.bkit/core/engine/commands/workflow/runtime.test.ts b/.bkit/core/engine/commands/workflow/runtime.test.ts
index f1acca1ee..ad5642096 100644
--- a/.bkit/core/engine/commands/workflow/runtime.test.ts
+++ b/.bkit/core/engine/commands/workflow/runtime.test.ts
@@ -147,7 +147,12 @@ describe("bkit runtime detect — the table", () => {
     fs.mkdirSync(path.join(cwd, ".bkit"));
     fs.writeFileSync(path.join(bin, "pnpm"), "#!/bin/sh\nexit 0\n", { mode: 0o755 });
     expect((await detect()).json.runtime).toBe("LOCAL");
-    const ran = spawnSync("bash", ["-c", install], { cwd, encoding: "utf-8" });
+    // The command puts /usr/local/bin first on PATH, so it is pointed at the stub's folder.
+    expect(install, "no /usr/local/bin to point at the pnpm stub").toContain("/usr/local/bin");
+    const ran = spawnSync("bash", ["-c", install.replaceAll("/usr/local/bin", bin)], {
+      cwd,
+      encoding: "utf-8",
+    });
     expect(ran.status, ran.stderr).toBe(0);
     expect((await detect()).json.runtime).toBe("CLOUD_CURSOR");
   });
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 81fe2eb16..42a50027e 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -9,3 +9,4 @@
 {"schema":3,"ts":1798554201750,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1320#issuecomment-8187455146"],"recurrenceCount":8,"lastConfirmed":1798554201750}
 {"schema":3,"ts":1798554552276,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1320#issuecomment-8187455146"],"recurrenceCount":9,"lastConfirmed":1798554552276}
 {"schema":3,"ts":1798555013044,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1320#issuecomment-8187455146"],"recurrenceCount":10,"lastConfirmed":1798555013044}
+{"schema":3,"ts":1798580177547,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1320#issuecomment-8187455146"],"recurrenceCount":11,"lastConfirmed":1798580177547}
diff --git a/.bkit/templates/.cursor/environment.json b/.bkit/templates/.cursor/environment.json
index b20a9c02a..5ff9f42bb 100644
--- a/.bkit/templates/.cursor/environment.json
+++ b/.bkit/templates/.cursor/environment.json
@@ -2,5 +2,5 @@
   "build": {
     "dockerfile": "Dockerfile"
   },
-  "install": "printf 'CLOUD_CURSOR\\n' > .bkit/.runtime-cursor && pnpm install --frozen-lockfile && ([ ! -f .vale.ini ] || vale sync) && pnpm exec bkit context provision"
+  "install": "export PATH=\"/usr/local/bin:$PATH\" && printf 'CLOUD_CURSOR\\n' > .bkit/.runtime-cursor && pnpm install --frozen-lockfile && ([ ! -f .vale.ini ] || vale sync) && pnpm exec bkit context provision"
 }
diff --git a/.cursor/environment.json b/.cursor/environment.json
index b20a9c02a..5ff9f42bb 100644
--- a/.cursor/environment.json
+++ b/.cursor/environment.json
@@ -2,5 +2,5 @@
   "build": {
     "dockerfile": "Dockerfile"
   },
-  "install": "printf 'CLOUD_CURSOR\\n' > .bkit/.runtime-cursor && pnpm install --frozen-lockfile && ([ ! -f .vale.ini ] || vale sync) && pnpm exec bkit context provision"
+  "install": "export PATH=\"/usr/local/bin:$PATH\" && printf 'CLOUD_CURSOR\\n' > .bkit/.runtime-cursor && pnpm install --frozen-lockfile && ([ ! -f .vale.ini ] || vale sync) && pnpm exec bkit context provision"
 }
