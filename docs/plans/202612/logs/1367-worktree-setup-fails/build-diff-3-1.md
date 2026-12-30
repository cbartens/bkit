diff --git a/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts b/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
index 43349d18c..e754a9747 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
@@ -14,13 +14,7 @@ import { runCommand } from "../lib";
 import { PACKAGE_RUNNER } from "../../shared/package-manager";
 import { branchesCommand } from "./branches";
 import { workflowsCommand } from "./workflows";
-import {
-  install,
-  ownershipMarker,
-  purgedFolders,
-  rebaseNoteFile,
-  worktreesCommand,
-} from "./worktrees";
+import { install, ownershipMarker, rebaseNoteFile, worktreesCommand } from "./worktrees";
 import { localLimit } from "../../../../../vitest.timeout-budget";
 
 /**
@@ -591,26 +585,30 @@ describe("bkit worktrees setup — mint (create)", () => {
 
   /**
    * Replace the shared package-manager stub with `body`, after it records each
-   * call with the `CI` it was given. `CI` is unset for the test, because a CI
-   * runner already sets it.
+   * call with the `CI` it was given and whether `node_modules` is there. `CI` is
+   * unset for the test, because a CI runner already sets it.
    */
   function stubPnpmRecordingCi(body: string): void {
     vi.stubEnv("CI", undefined);
+    const modules = "$([ -e node_modules ] && echo present || echo absent)";
     fs.writeFileSync(
       path.join(path.dirname(stubLog), PACKAGE_RUNNER),
-      `#!/bin/sh\necho "$PWD $* CI=\${CI-unset}" >> "${stubLog}"\n${body}\n`,
+      `#!/bin/sh\necho "$PWD $* CI=\${CI-unset} node_modules=${modules}" >> "${stubLog}"\n${body}\n`,
     );
   }
   const noTty = "echo ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY";
+  /** Shell test that holds from the second call of the stub on. */
+  const repeated = () => `[ $(wc -l < "${stubLog}") -gt 1 ]`;
+  /** What the stub records for a call with no `CI` and no `node_modules`. */
+  const cleanCall = (wt: string) => `${wt} install --frozen-lockfile CI=unset node_modules=absent`;
 
-  it("setup repeats the install with CI=true when pnpm has no terminal", async () => {
+  it("setup removes its own node_modules and repeats the install without CI when pnpm has no terminal", async () => {
     const f = fixture();
-    stubPnpmRecordingCi(`[ "\${CI-unset}" = "true" ] && exit 0\n${noTty}\nexit 1`);
+    stubPnpmRecordingCi(`${repeated()} && exit 0\nmkdir -p node_modules/pkg\n${noTty}\nexit 1`);
     const r = await setup(f.repo, "build", "--worktrees");
+    expect(installCalls().split("\n")).toEqual([cleanCall(wtOf(f)), cleanCall(wtOf(f))]);
     expect(r.code).toBe(0);
     expect(r.json).toMatchObject({ mode: "created", installed: true });
-    const call = `${wtOf(f)} install --frozen-lockfile`;
-    expect(installCalls().split("\n")).toEqual([`${call} CI=unset`, `${call} CI=true`]);
     expect(process.env.CI).toBeUndefined();
     const notice = r.err
       .split("\n")
@@ -621,12 +619,11 @@ describe("bkit worktrees setup — mint (create)", () => {
 
   it("setup exits 5 when the repeated install fails too", async () => {
     const f = fixture();
-    stubPnpmRecordingCi(`${noTty} >&2\nexit 1`);
+    stubPnpmRecordingCi(`mkdir -p node_modules\n${noTty} >&2\nexit 1`);
     const r = await setup(f.repo, "build", "--worktrees");
     expect(r.code).toBe(5);
     expect(r.json).toMatchObject({ mode: "created", installed: false });
-    const call = `${wtOf(f)} install --frozen-lockfile`;
-    expect(installCalls().split("\n")).toEqual([`${call} CI=unset`, `${call} CI=true`]);
+    expect(installCalls().split("\n")).toEqual([cleanCall(wtOf(f)), cleanCall(wtOf(f))]);
     expect(r.err).toContain("ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY");
   });
 
@@ -636,12 +633,11 @@ describe("bkit worktrees setup — mint (create)", () => {
     // The first try uses 2s of the 5s limit; the second needs 4s: more than is
     // left, less than the whole limit.
     stubPnpmRecordingCi(
-      `[ "\${CI-unset}" = "true" ] && { sleep 4; exit 0; }\nsleep 2\n${noTty}\nexit 1`,
+      `${repeated()} && { sleep 4; exit 0; }\nmkdir -p node_modules\nsleep 2\n${noTty}\nexit 1`,
     );
     const status = install(wt, () => {}, { timeoutMs: 5000 });
     expect(status).toBe(124);
-    const call = `${wt} install --frozen-lockfile`;
-    expect(installCalls().split("\n")).toEqual([`${call} CI=unset`, `${call} CI=true`]);
+    expect(installCalls().split("\n")).toEqual([cleanCall(wt), cleanCall(wt)]);
     expect(process.env.CI).toBeUndefined();
   });
 
@@ -653,73 +649,76 @@ describe("bkit worktrees setup — mint (create)", () => {
     expect(r.err).toContain("could not run");
   });
 
-  it("setup does not repeat the install when the workspace file is only in the main checkout", async () => {
+  /** A fresh folder under the system temp directory, removed after the test. */
+  function scratchDir(prefix: string): string {
+    const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), prefix)));
+    dirs.push(dir);
+    return dir;
+  }
+
+  it("an install does not repeat when the worktree has no node_modules", () => {
+    const wt = scratchDir("bkit-wt-bare-");
+    stubPnpmRecordingCi(`${noTty}\nexit 1`);
+    const logged: string[] = [];
+    const status = install(wt, (m) => logged.push(m));
+    expect(installCalls().split("\n")).toEqual([cleanCall(wt)]);
+    expect(status).toBe(1);
+    const notice = logged.filter((line) => /node_modules/.test(line)).join("\n");
+    expect(notice).toMatch(/not exist|missing|no node_modules|absent/i);
+  });
+
+  it("setup does not repeat the install when node_modules is a link", async () => {
     const f = fixture();
-    // Untracked, so the worktree has none and pnpm would search upwards to this one.
-    const workspaceFile = path.join(f.repo, "pnpm-workspace.yaml");
-    fs.writeFileSync(workspaceFile, "packages:\n  - .\n");
-    stubPnpmRecordingCi(`[ "\${CI-unset}" = "true" ] && exit 0\n${noTty}\nexit 1`);
+    const outside = scratchDir("bkit-wt-outside-");
+    fs.writeFileSync(path.join(outside, "keep.txt"), "keep\n");
+    stubPnpmRecordingCi(`ln -s "${outside}" node_modules\n${noTty}\nexit 1`);
     const r = await setup(f.repo, "build", "--worktrees");
-    expect(fs.existsSync(path.join(wtOf(f), "pnpm-workspace.yaml"))).toBe(false);
-    expect(installCalls().split("\n")).toEqual([`${wtOf(f)} install --frozen-lockfile CI=unset`]);
+    expect(installCalls().split("\n")).toEqual([cleanCall(wtOf(f))]);
     expect(r.code).toBe(5);
     expect(r.json).toMatchObject({ mode: "created", installed: false });
-    expect(r.err).toContain("ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY");
-    expect(r.err).toContain(workspaceFile);
-  });
-
-  /** A scratch worktree folder with a lockfile naming the root and `importers`. */
-  function workspaceWorktree(importers: string[]): string {
-    const wt = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wt-purge-")));
-    dirs.push(wt);
-    fs.writeFileSync(path.join(wt, "package.json"), '{"private":true}\n');
-    fs.writeFileSync(
-      path.join(wt, "pnpm-workspace.yaml"),
-      `packages:\n${importers.map((dir) => `  - ${dir}\n`).join("")}`,
-    );
-    fs.writeFileSync(
-      path.join(wt, "pnpm-lock.yaml"),
+    const notice = r.err
+      .split("\n")
+      .filter((line) => /node_modules/.test(line))
+      .join("\n");
+    expect(notice).toMatch(/\blink\b|symlink/i);
+    expect(fs.lstatSync(path.join(wtOf(f), "node_modules")).isSymbolicLink()).toBe(true);
+    expect(fs.readFileSync(path.join(outside, "keep.txt"), "utf-8")).toBe("keep\n");
+  });
+
+  it("removing node_modules keeps a file outside the worktree that a link inside it points to", () => {
+    const wt = scratchDir("bkit-wt-inner-");
+    const outside = scratchDir("bkit-wt-outside-");
+    const file = path.join(outside, "single.txt");
+    const nested = path.join(outside, "folder", "nested.txt");
+    fs.writeFileSync(file, "single\n");
+    fs.mkdirSync(path.dirname(nested));
+    fs.writeFileSync(nested, "nested\n");
+    stubPnpmRecordingCi(
       [
-        "lockfileVersion: '9.0'",
-        "",
-        "settings:",
-        "  autoInstallPeers: true",
-        "",
-        "importers:",
-        "",
-        "  .: {}",
-        "",
-        ...importers.flatMap((dir) => [`  ${dir}: {}`, ""]),
+        `${repeated()} && exit 0`,
+        "mkdir node_modules",
+        `ln -s "${file}" node_modules/file-link`,
+        `ln -s "${path.dirname(nested)}" node_modules/folder-link`,
+        noTty,
+        "exit 1",
       ].join("\n"),
     );
-    return wt;
-  }
+    const status = install(wt, () => {});
+    expect(installCalls().split("\n")).toEqual([cleanCall(wt), cleanCall(wt)]);
+    expect(status).toBe(0);
+    expect(fs.readFileSync(file, "utf-8")).toBe("single\n");
+    expect(fs.readFileSync(nested, "utf-8")).toBe("nested\n");
+  });
 
-  it("an install does not repeat when a workspace package folder links outside the worktree", () => {
-    const wt = workspaceWorktree(["packages/app"]);
-    const outside = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wt-outside-")));
-    dirs.push(outside);
-    // The whole package folder is the link. Its installed packages do not exist
-    // yet, so where they would land is read from the folder above them.
-    fs.mkdirSync(path.join(wt, "packages"));
-    fs.symlinkSync(outside, path.join(wt, "packages", "app"), "dir");
-    stubPnpmRecordingCi(`[ "\${CI-unset}" = "true" ] && exit 0\n${noTty}\nexit 1`);
+  it("an install does not repeat when node_modules cannot be removed", () => {
+    const wt = scratchDir("bkit-wt-stuck-");
+    fsFaults.refuseRemove = path.join(wt, "node_modules");
+    stubPnpmRecordingCi(`mkdir -p node_modules\n${noTty}\nexit 1`);
     const logged: string[] = [];
     const status = install(wt, (m) => logged.push(m));
-    expect(installCalls().split("\n")).toEqual([`${wt} install --frozen-lockfile CI=unset`]);
+    expect(installCalls().split("\n")).toEqual([cleanCall(wt)]);
     expect(status).toBe(1);
-    expect(logged.join("\n")).toContain(path.join("packages", "app"));
-  });
-
-  it("the folders pnpm would empty are the worktree's own node_modules and each workspace package's", () => {
-    const wt = workspaceWorktree(["packages/app", "packages/lib"]);
-    expect(purgedFolders(wt)).toEqual([
-      path.join(wt, "node_modules"),
-      path.join(wt, "packages", "app", "node_modules"),
-      path.join(wt, "packages", "lib", "node_modules"),
-    ]);
-    fs.rmSync(path.join(wt, "pnpm-lock.yaml"));
-    expect(purgedFolders(wt)).toEqual([path.join(wt, "node_modules")]);
+    expect(logged.join("\n")).toContain("EPERM: operation not permitted, remove");
   });
 });
 
diff --git a/.bkit/core/engine/commands/workflow/worktrees.ts b/.bkit/core/engine/commands/workflow/worktrees.ts
index f1392aae3..c749b76ef 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.ts
@@ -1745,55 +1745,11 @@ function allowDirenv(root: string, wt: string, log: (m: string) => void): boolea
 /** pnpm's error when it must remove `node_modules` and has no terminal to ask in. */
 const PNPM_NO_TTY_PURGE = "ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY";
 
-/**
- * The folders pnpm empties when it rebuilds `node_modules` in `wt`: the root one, then one for each
- * workspace package under `importers` in `pnpm-lock.yaml`.
- */
-export function purgedFolders(wt: string): string[] {
-  const lockfile = path.join(wt, "pnpm-lock.yaml");
-  const lines = fs.existsSync(lockfile) ? fs.readFileSync(lockfile, "utf-8").split(/\r?\n/) : [];
-  const importers = new Set(["."]);
-  let inImporters = false;
-  for (const line of lines) {
-    if (/^\S/.test(line)) inImporters = line === "importers:";
-    else if (inImporters) {
-      const key = /^ {2}(\S.*?):(?: \{\})?$/.exec(line)?.[1];
-      if (key) importers.add(key.replace(/^(['"])(.*)\1$/, "$2"));
-    }
-  }
-  return [...importers].map((dir) => path.join(wt, dir, "node_modules"));
-}
-
-/**
- * Why a rebuild of `node_modules` would reach outside `wt`, or null when it stays inside: pnpm takes
- * the nearest `pnpm-workspace.yaml` at or above `wt` as the root, and follows links to each folder it empties.
- */
-function rebuildLeaves(wt: string): string | null {
-  const root = fs.realpathSync(wt);
-  for (let dir = root; ; dir = path.dirname(dir)) {
-    const file = path.join(dir, "pnpm-workspace.yaml");
-    if (fs.existsSync(file)) {
-      if (dir !== root) return `${file} lies outside the worktree`;
-      break;
-    }
-    if (dir === path.dirname(dir)) break;
-  }
-  for (const folder of purgedFolders(wt)) {
-    let existing = folder;
-    while (!fs.lstatSync(existing, { throwIfNoEntry: false })) existing = path.dirname(existing);
-    // A dangling link resolves nowhere, so it counts as outside.
-    const rel = fs.existsSync(existing) ? path.relative(root, fs.realpathSync(existing)) : null;
-    if (rel === null || rel.startsWith("..") || path.isAbsolute(rel)) {
-      return `${folder} points outside the worktree`;
-    }
-  }
-  return null;
-}
-
 /**
  * Run the frozen install in `wt`; the exit status, with a spawn failure read as "could not run" and timeout as 124.
- * A run that pnpm stops for lack of a terminal is repeated once with `CI=true` in the child's environment,
- * within what is left of `timeoutMs`, unless the rebuild would reach outside `wt`.
+ * When pnpm stops for lack of a terminal, `wt`'s own `node_modules` is removed and the same command runs
+ * once more with the same environment, within what is left of `timeoutMs`. Nothing but that folder is
+ * removed, and only when it is a real folder; a link or a missing folder ends with the first status.
  */
 export function install(
   wt: string,
@@ -1842,17 +1798,26 @@ export function install(
   const env = opts.env ?? process.env;
   const first = run(env, limit);
   if (first.status === 0 || !first.output.includes(PNPM_NO_TTY_PURGE)) return first.status;
-  const outside = rebuildLeaves(wt);
-  if (outside !== null) {
-    log(`install not repeated: ${outside}, and the repeat would empty folders there`);
+  const modules = path.join(wt, "node_modules");
+  try {
+    const stat = fs.lstatSync(modules, { throwIfNoEntry: false });
+    if (!stat?.isDirectory()) {
+      let why = "does not exist";
+      if (stat) why = stat.isSymbolicLink() ? "is a link" : "is not a folder";
+      log(`install not repeated: ${modules} ${why}`);
+      return first.status;
+    }
+    log(
+      "rebuilding node_modules: pnpm has to remove and reinstall it and had no terminal to confirm that in, so bkit removes it and runs the install once more",
+    );
+    fs.rmSync(modules, { recursive: true, force: true });
+  } catch (err) {
+    log(`install not repeated: could not remove ${modules} (${(err as Error).message})`);
     return first.status;
   }
   const left = deadline === null ? null : deadline - Date.now();
   if (left !== null && left <= 0) return 124;
-  log(
-    "rebuilding node_modules: pnpm has to remove and reinstall it and had no terminal to confirm that in, so the install runs once more with CI=true",
-  );
-  return run({ ...env, CI: "true" }, left).status;
+  return run(env, left).status;
 }
 
 // ---------------------------------------------------------------------------
diff --git a/DETAILS.md b/DETAILS.md
index 7e286619e..ebd4adb21 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>376 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3020 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3018 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>549 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>306 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/dist/commands/workflow/worktrees.js b/dist/commands/workflow/worktrees.js
index 3971d517d..fbffd2094 100644
--- a/dist/commands/workflow/worktrees.js
+++ b/dist/commands/workflow/worktrees.js
@@ -1508,58 +1508,11 @@ function allowDirenv(root, wt, log) {
 }
 /** pnpm's error when it must remove `node_modules` and has no terminal to ask in. */
 const PNPM_NO_TTY_PURGE = "ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY";
-/**
- * The folders pnpm empties when it rebuilds `node_modules` in `wt`: the root one, then one for each
- * workspace package under `importers` in `pnpm-lock.yaml`.
- */
-export function purgedFolders(wt) {
-    const lockfile = path.join(wt, "pnpm-lock.yaml");
-    const lines = fs.existsSync(lockfile) ? fs.readFileSync(lockfile, "utf-8").split(/\r?\n/) : [];
-    const importers = new Set(["."]);
-    let inImporters = false;
-    for (const line of lines) {
-        if (/^\S/.test(line))
-            inImporters = line === "importers:";
-        else if (inImporters) {
-            const key = /^ {2}(\S.*?):(?: \{\})?$/.exec(line)?.[1];
-            if (key)
-                importers.add(key.replace(/^(['"])(.*)\1$/, "$2"));
-        }
-    }
-    return [...importers].map((dir) => path.join(wt, dir, "node_modules"));
-}
-/**
- * Why a rebuild of `node_modules` would reach outside `wt`, or null when it stays inside: pnpm takes
- * the nearest `pnpm-workspace.yaml` at or above `wt` as the root, and follows links to each folder it empties.
- */
-function rebuildLeaves(wt) {
-    const root = fs.realpathSync(wt);
-    for (let dir = root;; dir = path.dirname(dir)) {
-        const file = path.join(dir, "pnpm-workspace.yaml");
-        if (fs.existsSync(file)) {
-            if (dir !== root)
-                return `${file} lies outside the worktree`;
-            break;
-        }
-        if (dir === path.dirname(dir))
-            break;
-    }
-    for (const folder of purgedFolders(wt)) {
-        let existing = folder;
-        while (!fs.lstatSync(existing, { throwIfNoEntry: false }))
-            existing = path.dirname(existing);
-        // A dangling link resolves nowhere, so it counts as outside.
-        const rel = fs.existsSync(existing) ? path.relative(root, fs.realpathSync(existing)) : null;
-        if (rel === null || rel.startsWith("..") || path.isAbsolute(rel)) {
-            return `${folder} points outside the worktree`;
-        }
-    }
-    return null;
-}
 /**
  * Run the frozen install in `wt`; the exit status, with a spawn failure read as "could not run" and timeout as 124.
- * A run that pnpm stops for lack of a terminal is repeated once with `CI=true` in the child's environment,
- * within what is left of `timeoutMs`, unless the rebuild would reach outside `wt`.
+ * When pnpm stops for lack of a terminal, `wt`'s own `node_modules` is removed and the same command runs
+ * once more with the same environment, within what is left of `timeoutMs`. Nothing but that folder is
+ * removed, and only when it is a real folder; a link or a missing folder ends with the first status.
  */
 export function install(wt, log, opts = {}) {
     const [cmd, ...args] = installCommand({ frozen: true, preferOffline: opts.preferOffline });
@@ -1602,16 +1555,27 @@ export function install(wt, log, opts = {}) {
     const first = run(env, limit);
     if (first.status === 0 || !first.output.includes(PNPM_NO_TTY_PURGE))
         return first.status;
-    const outside = rebuildLeaves(wt);
-    if (outside !== null) {
-        log(`install not repeated: ${outside}, and the repeat would empty folders there`);
+    const modules = path.join(wt, "node_modules");
+    try {
+        const stat = fs.lstatSync(modules, { throwIfNoEntry: false });
+        if (!stat?.isDirectory()) {
+            let why = "does not exist";
+            if (stat)
+                why = stat.isSymbolicLink() ? "is a link" : "is not a folder";
+            log(`install not repeated: ${modules} ${why}`);
+            return first.status;
+        }
+        log("rebuilding node_modules: pnpm has to remove and reinstall it and had no terminal to confirm that in, so bkit removes it and runs the install once more");
+        fs.rmSync(modules, { recursive: true, force: true });
+    }
+    catch (err) {
+        log(`install not repeated: could not remove ${modules} (${err.message})`);
         return first.status;
     }
     const left = deadline === null ? null : deadline - Date.now();
     if (left !== null && left <= 0)
         return 124;
-    log("rebuilding node_modules: pnpm has to remove and reinstall it and had no terminal to confirm that in, so the install runs once more with CI=true");
-    return run({ ...env, CI: "true" }, left).status;
+    return run(env, left).status;
 }
 // ---------------------------------------------------------------------------
 // Branch cleanup
diff --git a/docs/capabilities.md b/docs/capabilities.md
index f37b44a99..a8b7e00a9 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>376 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3020 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3018 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>549 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>306 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -324,7 +324,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_time_split["time-split<br/>22 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>91 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_workflows["workflows<br/>139 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>99 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>97 symbols · 1 files"]
       end
     end
     subgraph gn_bkit_core_engine_install[".bkit/core/engine/install"]
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 72fecb3c9..9e04898b3 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1050,3 +1050,9 @@
 {"schema":3,"ts":1798554618915,"firstTs":1798554618915,"updates":1,"kind":"deferral","key":"1367-worktree-setup-fails-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-1805-20a616e1","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1367-worktree-setup-fails"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"In a repo with `enableGlobalVirtualStore: true`, setup passes but leaves a `node_modules` that every later `pnpm install` without `CI` wants to delete again, so an agent's own install stops with the same error","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:1805: In a repo with `enableGlobalVirtualStore: true`, setup passes but leaves a `node_modules` that every later `pnpm install` without `CI` wants to delete again, so an agent's own install stops with the same error. Done when: the repeated install keeps the repo's own `node_modules` layout, or the owner has accepted this limit. No agent can settle it, because the approved plan names `CI=true` as the mechanism. The owner decides between keeping `CI=true` and passing `--config.confirmModulesPurge=false` on the repeated call, which by pnpm's code (`pnpm.cjs:212887`, `:19018`, `:175136`) skips only the question and also keeps `CI` away from the project's install scripts; that flag still needs a real run.","source":".bkit/core/engine/commands/workflow/worktrees.ts:1805","status":"OPEN"}
 {"schema":3,"ts":1798557515778,"firstTs":1798557515778,"updates":1,"kind":"deferral","key":"1367-worktree-setup-fails-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-1855-20a616e1","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1367-worktree-setup-fails"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"In a repo with `enableGlobalVirtualStore: true`, setup passes but leaves a `node_modules` that every later `pnpm install` without `CI` wants to delete again, so an agent's own install stops with the same error","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:1855: In a repo with `enableGlobalVirtualStore: true`, setup passes but leaves a `node_modules` that every later `pnpm install` without `CI` wants to delete again, so an agent's own install stops with the same error. Done when: the repeated install keeps the repo's own `node_modules` layout, or the owner has accepted this limit. No agent can settle it, because the approved plan names `CI=true` as the mechanism. The owner decides between keeping `CI=true` and passing `--config.confirmModulesPurge=false` on the repeated call, which by pnpm's code (`dist/pnpm.cjs:212887`, `:19018`, `:175136`) skips only the question; that flag still needs a real run.","source":".bkit/core/engine/commands/workflow/worktrees.ts:1855","status":"OPEN"}
 {"schema":3,"ts":1798557515779,"firstTs":1798557515779,"updates":1,"kind":"deferral","key":"1367-worktree-setup-fails-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-1773-bc74a759","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1367-worktree-setup-fails"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"With `NPM_CONFIG_WORKSPACE_DIR` set to the main checkout, or `modulesDir` naming a linked folder, the check looks at the wrong folders and the repeated install empties the ones outside the worktree","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:1773: With `NPM_CONFIG_WORKSPACE_DIR` set to the main checkout, or `modulesDir` naming a linked folder, the check looks at the wrong folders and the repeated install empties the ones outside the worktree. Done when: `rebuildLeaves` takes the workspace folder from `NPM_CONFIG_WORKSPACE_DIR` in the environment that the install gets, when it is set, and `purgedFolders` uses the folder name from pnpm's `modulesDir` setting, so `install` does not repeat when either one leads outside `wt`.","source":".bkit/core/engine/commands/workflow/worktrees.ts:1773","status":"OPEN"}
+{"schema":3,"ts":1798580125353,"firstTs":1798554618915,"updates":2,"kind":"deferral","key":"1367-worktree-setup-fails-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-1805-20a616e1","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-execute"},"references":["1367-worktree-setup-fails"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"With `enableGlobalVirtualStore: true`, a setup that rebuilds `node_modules` leaves a folder that later `pnpm install` runs without `CI` accept","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:1805: In a repo with `enableGlobalVirtualStore: true`, setup passes but leaves a `node_modules` that every later `pnpm install` without `CI` wants to delete again, so an agent's own install stops with the same error. Done when: the repeated install keeps the repo's own `node_modules` layout, or the owner has accepted this limit. No agent can settle it, because the approved plan names `CI=true` as the mechanism. The owner decides between keeping `CI=true` and passing `--config.confirmModulesPurge=false` on the repeated call, which by pnpm's code (`pnpm.cjs:212887`, `:19018`, `:175136`) skips only the question and also keeps `CI` away from the project's install scripts; that flag still needs a real run.","source":".bkit/core/engine/commands/workflow/worktrees.ts:1805","status":"CLOSED","remediation":"Closed: the repeated install runs without `CI`, so it keeps the repo's own layout. Checked with pnpm 10.34.9 and this branch's `dist/cli.js`, `CI` unset, scratch stores: setup exited 0 after the no-terminal error, `node_modules/is-number` linked into the store's `links` folder, and later `pnpm install --frozen-lockfile` and `pnpm install` both exited 0 with no no-terminal error."}
+{"schema":3,"ts":1798580125356,"firstTs":1798557515778,"updates":2,"kind":"deferral","key":"1367-worktree-setup-fails-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-1855-20a616e1","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-execute"},"references":["1367-worktree-setup-fails"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"With `enableGlobalVirtualStore: true`, a setup that rebuilds `node_modules` leaves a folder that later `pnpm install` runs without `CI` accept","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:1855: In a repo with `enableGlobalVirtualStore: true`, setup passes but leaves a `node_modules` that every later `pnpm install` without `CI` wants to delete again, so an agent's own install stops with the same error. Done when: the repeated install keeps the repo's own `node_modules` layout, or the owner has accepted this limit. No agent can settle it, because the approved plan names `CI=true` as the mechanism. The owner decides between keeping `CI=true` and passing `--config.confirmModulesPurge=false` on the repeated call, which by pnpm's code (`dist/pnpm.cjs:212887`, `:19018`, `:175136`) skips only the question; that flag still needs a real run.","source":".bkit/core/engine/commands/workflow/worktrees.ts:1855","status":"CLOSED","remediation":"Closed: the repeated install runs without `CI`, so it keeps the repo's own layout. Checked with pnpm 10.34.9 and this branch's `dist/cli.js`, `CI` unset, scratch stores: setup exited 0 after the no-terminal error, `node_modules/is-number` linked into the store's `links` folder, and later `pnpm install --frozen-lockfile` and `pnpm install` both exited 0 with no no-terminal error."}
+{"schema":3,"ts":1798580125357,"firstTs":1798557515779,"updates":2,"kind":"deferral","key":"1367-worktree-setup-fails-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-1773-bc74a759","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-execute"},"references":["1367-worktree-setup-fails"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The repeated install removes only the worktree's own real `node_modules` and adds no `CI`, so with `NPM_CONFIG_WORKSPACE_DIR` naming the main checkout, or a `modules-dir` outside the worktree, pnpm stops and the files outside stay","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:1773: With `NPM_CONFIG_WORKSPACE_DIR` set to the main checkout, or `modulesDir` naming a linked folder, the check looks at the wrong folders and the repeated install empties the ones outside the worktree. Done when: `rebuildLeaves` takes the workspace folder from `NPM_CONFIG_WORKSPACE_DIR` in the environment that the install gets, when it is set, and `purgedFolders` uses the folder name from pnpm's `modulesDir` setting, so `install` does not repeat when either one leads outside `wt`.","source":".bkit/core/engine/commands/workflow/worktrees.ts:1773","status":"CLOSED","remediation":"Closed: `install` no longer predicts pnpm's folders; pnpm asks before it empties any other folder, and without a terminal it stops. Checked with pnpm 10.34.9 and this branch's `dist/cli.js`, `CI` unset, scratch stores: both cases ended `bkit worktrees setup` with exit 5 after the second no-terminal error, with every file outside the worktree still there. A linked folder named by `modulesDir` is covered by the same rule, not staged separately."}
+{"schema":3,"ts":1798580137419,"firstTs":1798554618915,"updates":3,"kind":"deferral","key":"1367-worktree-setup-fails-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-1805-20a616e1","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-execute"},"references":["1367-worktree-setup-fails"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"With `enableGlobalVirtualStore: true`, a setup that rebuilds `node_modules` leaves a folder that later `pnpm install` runs without `CI` accept","description":"LOW build challenge finding in `install` (.bkit/core/engine/commands/workflow/worktrees.ts): In a repo with `enableGlobalVirtualStore: true`, setup passes but leaves a `node_modules` that every later `pnpm install` without `CI` wants to delete again, so an agent's own install stops with the same error. Done when: a later `pnpm install` without `CI` succeeds after setup, or the owner has accepted this limit.","source":".bkit/core/engine/commands/workflow/worktrees.ts:1805","status":"CLOSED","remediation":"Closed: the repeated install runs without `CI`, so it keeps the repo's own layout. Checked with pnpm 10.34.9 and this branch's `dist/cli.js`, `CI` unset, scratch stores: setup exited 0 after the no-terminal error, `node_modules/is-number` linked into the store's `links` folder, and later `pnpm install --frozen-lockfile` and `pnpm install` both exited 0 with no no-terminal error."}
+{"schema":3,"ts":1798580137421,"firstTs":1798557515778,"updates":3,"kind":"deferral","key":"1367-worktree-setup-fails-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-1855-20a616e1","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-execute"},"references":["1367-worktree-setup-fails"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"With `enableGlobalVirtualStore: true`, a setup that rebuilds `node_modules` leaves a folder that later `pnpm install` runs without `CI` accept","description":"LOW build challenge finding in `install` (.bkit/core/engine/commands/workflow/worktrees.ts): In a repo with `enableGlobalVirtualStore: true`, setup passes but leaves a `node_modules` that every later `pnpm install` without `CI` wants to delete again, so an agent's own install stops with the same error. Done when: a later `pnpm install` without `CI` succeeds after setup, or the owner has accepted this limit.","source":".bkit/core/engine/commands/workflow/worktrees.ts:1855","status":"CLOSED","remediation":"Closed: the repeated install runs without `CI`, so it keeps the repo's own layout. Checked with pnpm 10.34.9 and this branch's `dist/cli.js`, `CI` unset, scratch stores: setup exited 0 after the no-terminal error, `node_modules/is-number` linked into the store's `links` folder, and later `pnpm install --frozen-lockfile` and `pnpm install` both exited 0 with no no-terminal error."}
+{"schema":3,"ts":1798580137422,"firstTs":1798557515779,"updates":3,"kind":"deferral","key":"1367-worktree-setup-fails-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-1773-bc74a759","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-execute"},"references":["1367-worktree-setup-fails"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The repeated install removes only the worktree's own real `node_modules` and adds no `CI`, so with `NPM_CONFIG_WORKSPACE_DIR` naming the main checkout, or a `modules-dir` outside the worktree, pnpm stops and the files outside stay","description":"LOW build challenge finding in `install` (.bkit/core/engine/commands/workflow/worktrees.ts): With `NPM_CONFIG_WORKSPACE_DIR` set to the main checkout, or `modulesDir` naming a linked folder, the check looks at the wrong folders and the repeated install empties the ones outside the worktree. Done when: nothing outside the worktree is emptied in either case.","source":".bkit/core/engine/commands/workflow/worktrees.ts:1773","status":"CLOSED","remediation":"Closed: `install` no longer predicts pnpm's folders; pnpm asks before it empties any other folder, and without a terminal it stops. Checked with pnpm 10.34.9 and this branch's `dist/cli.js`, `CI` unset, scratch stores: both cases ended `bkit worktrees setup` with exit 5 after the second no-terminal error, with every file outside the worktree still there. A linked folder named by `modulesDir` is covered by the same rule, not staged separately."}
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index f3ad6ca70..1a256b0d7 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -513,3 +513,4 @@
 {"schema":3,"ts":1798550906991,"firstTs":1798550906991,"updates":1,"kind":"failure","key":"debug-pass-with-no-tests-run","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md","https://github.com/cbartens/bkit/issues/980",".bkit/core/engine/commands/workflow/tests.ts",".bkit/core/workflows/bkit-debug.md"],"category":"agentic","severity":"HIGH","status":"TRIAGED","summary":"A debug run reads exit 0 as PASS even when the gate ran no tests, so a failure can be reported as fixed","description":".bkit/core/engine/commands/workflow/tests.ts:3182 turns exit 0 into PASS with no count of tests that ran, and .bkit/core/workflows/bkit-debug.md:487 and :507 then route PASS to Step 10. .bkit/templates/.husky/pre-push:12 still recommends a changed-packages filter for the gate scripts, which can select nothing. #980 covers a debug run ending as PASS without a fix, but does not mention zero tests, so it is a partial home.","remediation":"Report how many tests ran in bkit tests run, and do not route a debug run to PASS on zero."}
 {"schema":3,"ts":1798550906993,"firstTs":1798550906993,"updates":1,"kind":"failure","key":"no-worktree-run-refuses-to-start-on-dev","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/worktrees.ts"],"category":"agentic","severity":"MEDIUM","status":"TRIAGED","summary":"A design, plan or build run without worktrees refuses to start on dev and does not switch to the feature branch","description":".bkit/core/engine/commands/workflow/worktrees.ts:2553-2559 still refuses to work in place on dev for design, plan and build, with no switch to the feature branch. Only ship switches (:2531). Affects cloud sessions that run without worktrees and start on dev.","remediation":"Switch to the feature branch first in worktrees setup, as it already does for ship."}
 {"schema":3,"ts":1798550906994,"firstTs":1798550906994,"updates":1,"kind":"failure","key":"ship-handover-posted-with-pending-text","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/workflows.ts",".bkit/core/workflows/bkit-ship.md"],"category":"agentic","severity":"LOW","status":"TRIAGED","summary":"Ship can post a failure handover that still holds PENDING placeholders","description":".bkit/core/engine/commands/workflow/workflows.ts:1464-1466 accepts a handover that exists and is not empty, and .bkit/core/workflows/bkit-ship.md:133-142 has no check for leftover PENDING text before posting it.","remediation":"Refuse a handover with PENDING text in bkit workflows fail."}
+{"schema":3,"ts":1798580125898,"firstTs":1798108181668,"updates":3,"kind":"failure","key":"worktree-pnpm-store-flips-between-hosts-purge-no-tty","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-execute"},"references":["1143-guard-refuse-instead",".codex/config.toml:16-20",".bkit/core/engine/commands/workflow/worktrees.ts:1538-1550",".bkit/core/engine/shared/package-manager.ts:23-28","docs/plans/202612/logs/1143-guard-refuse-instead/manager-diagnose-2.md"],"category":"tooling","severity":"MEDIUM","status":"CLOSED","summary":"When pnpm stops with ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY, bkit worktrees setup removes the worktree's own real node_modules and repeats its install once, so a worktree whose node_modules came from another store finishes setup","description":"pnpm 10.34.9 picks its default store by creating _tmp_* in the pnpm home dir (~/Library/pnpm); .codex/config.toml grants only ~/Library/pnpm/store, so the probe fails and pnpm falls back to the topmost writable dir, the main checkout (.pnpm-store/v10). On a cross-host resume the storeDir in node_modules/.modules.yaml no longer matches, checkCompatibility throws UnexpectedStoreError, and purgeModulesDirsOfImporters throws ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY because the engine's spawnSync install has no TTY and CI is unset. npm_config_confirm_modules_purge is ignored: confirm-modules-purge is not a declared pnpm config key. Worktrees 1287-opencode-subagents-override and 1192-feature-fix-loops are also registered in the in-repo store.","remediation":"install() in .bkit/core/engine/commands/workflow/worktrees.ts removes only the worktree's own node_modules, when it is a real folder, and repeats once with the same environment on that error only; a link or a missing folder ends setup with exit 5; the install in the main checkout does not repeat"}
diff --git a/docs/testing.md b/docs/testing.md
index 9fe635fb0..9fa9773c9 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -1008,7 +1008,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `commands/workflow/challenge.test.ts` | Unit (boundary: real temp git repo) | `bkit challenge merge`: findings appended as task blocks in new last groups within the caps (7 findings → groups of 3, 3 and 1), one `Derived Test Matrix` row per appended task, repeats deduped by `path:line`, severity and normalized title, two distinct findings at one line kept, an open earlier task reopened vs a done one getting a new task, `LOW` → a `low-severity` deferral row (a failed append leaves the plan unchanged), overflow → `pause` writing only the deferral rows, the `**Goal:**` mark (`in`, `out`, `unnamed-attacker`) resolved by `findingGoal` (out-of-goal findings → `out-of-goal` deferral rows, never tasks; an unmarked finding counts as in goal; a mark outside the set → exit 22), the round trend (`stuck` / `worse` → `pause`, `closing` → `fix`, `first-round`, `unknown`, accepted locations dropped, round 3 against the first recorded round, overflow merges), exit 23 for a block that fails `plan-check` with `packing` excluded, round-2 findings appending without exit 23 while a round-1 challenge group stays open; a structured finding whose `title`, `cls`, `doneWhen` or a `tests` entry holds a line break refused naming the finding and field. `bkit challenge merge` appends one `challenge-merge` row, and none when `status.jsonl` is absent. `bkit challenge gate`: sizes the diff, fetches `origin/dev` first, writes a `challenge-gate` row. |
 | `commands/workflow/locks.test.ts` | Unit (boundary: real temp git repo + linked worktree) | `bkit locks acquire / release`: month bucket (existing, UTC new, split refused); live vs reclaimable holder (a step in the last 30 minutes is live and refused with exit 8 and `heldBy`, a taken lock prints `heldBy` null; an idle, finished or log-less holder is reclaimed whatever the lock file's age; worktree copy first); ship's lock in the main checkout from its worktree; only the workflow kind; release by token, never another owner's; `acquire` prints `route` `go` with an empty `message` when it takes the lock, `route` `stop` with a `message` naming the holder on a live one, and nothing on stdout when the month bucket is split. |
 | `commands/workflow/workflows.test.ts`, `workflows-close.test.ts` (`fail`, `close` and `close --flush`) | Unit (boundary: real temp git repos + bare remote) | `bkit workflows start / fail / handover / close / promote / links`: run opened vs resumed (a run still resumes after another workflow's run), `--lock-held`, `lastDoneStep` and, as `openDecision` with its `status`, `sourceChanged` (the `Source changed` header) and `holisticAttempt` (the `Holistic attempt` header) on a resume, the run's own `OPEN` decision or a `DECIDED` / `ASSUMED` one that no `build-decision` row names; failed row, own-lock release, rebase or merge abort only when in progress, sentinel clearing, `handoverNeeded` (incl. debug `SOAK`), nothing changed without `--token` (empty values count as absent), labels, failure comment from `--error-file`; handover `--push` (the record committed and pushed on the feature branch with or without a handover, open PR → 9 with no link, pushed → linked comment, the named worktree committed in, and from `dev` only the logs and ledgers landed through a throwaway checkout with the checkout's code untouched, then the landed copies handed back so local `dev` fast-forwards onto them while a staged ledger stays and is named, a refusal → 10 with the record kept) and ship `--flush` (one FAILED commit landed on `dev` from a throwaway checkout with the main checkout untouched, nothing-to-commit, the named worktree's logs carried, a refused flush published through a `ship-failed/{FID}` PR, also when an earlier attempt left that branch (merged into the new record, its open PR reused; a leftover tip refused, its paths named JSON-quoted, when it changes code or another feature's log folder, deletes ledger rows or turns a ledger binary, adds a path that differs from another path on `dev` or on the tip only in letter case or Unicode normal form, or names a log file outside `[A-Za-z0-9._-]`; a shared-ledger line the tip adds lands only when the same ledger in the run's checkout holds it byte for byte, so a blank line or a forged row is left out while the rest of the tip merges), an unmerged flush's handover link at the pushed commit, exit 10 only when the PR path fails too); ship `close --flush` (one DONE commit on `dev` carrying the book, a refused close published through a `ship-close/{FID}` PR that reuses an open one, then the owned worktree and branch removed; an unowned worktree and its branch left in place); compliance rows before counter + outcome rows, one `run.parentSha` on all three, a `build-plan-convert` row → `plan.source` `converted` with groups, plan tasks counted from task headings, unwritable stats never failing the close, ship size + coverage, artifact links, `--message` commit with the exact-match auto-route marker and `--verbose-ci-local`, `--record-step`, `--outbox` + `--number` comment; promote (`--resolve`, exit 12, archive of a changed canonical, anchor from the base commit, bkit release and outdated warning in the anchor, the plan copied alone, a stray `{FID}-plan-N.md` neither copied nor archived); links (comment, branch name in URLs); `close --ending=held --publish=false` writing `ending: held` and `publish: false` on the `workflow-done` row (default `done`, an unknown ending refused) and passing `publish` into the summary; `handover` prints `route` `stop` on every exit it reaches (0, 9 with ship's push skipped on an open PR, 10, 11, `--ref`) and the not-pushed line as `message` on each non-zero one; the run's summary counts an assumed item once; the error and stderr files a failure commits have tokens, home paths and database passwords scrubbed; an `--error-file` / `--stderr-file` that is outside the run's log folder (a symbolic link followed; a linked worktree outside the main checkout counts as the run's), another log-folder file, a directory, a FIFO, a second hard link or a file it cannot rewrite is skipped before any write, named in `refusedFiles` and on the comment's Error line with the reason, and the failure is still recorded. |
-| `commands/workflow/worktrees.test.ts`, `worktrees.integration.test.ts` | Unit and Integration (real git remote) | `bkit worktrees setup / remove`: adopt in place, adopt the linked worktree a host already made on `feat/{FID}` for every workflow (no second `git worktree add`; `worktreePath` and `logDir` point into it; a session on another branch still mints; design / plan / build run in place in the main checkout on `feat/{FID}` under `--worktrees` exit 7 with no log directory), debug / ship branch rules, mint off a freshly fetched `origin/dev` — always for design / plan, and off local `dev` when it is ahead for build / debug (diverged → `origin/dev`, narrated) —, a resumed design / plan branch carrying unpushed `dev` commits refused (7) while the same worktree resumes for build, resume rebase onto the same base + sentinel, a failed run's record (log folder, plan and design files, ledger files) committed before that rebase while every other uncommitted leftover, untracked, binary or with a space in its path, is set aside in `set-aside/{time}/leftovers.patch` and taken out of the tree (`carriedAside`, `asidePatch`; an unwritable patch → exit 9, tree unchanged; a record-only resume writes no patch; the repo's diff config and textconv ignored; a staged index-only leftover set aside and kept out of the carry commit; a nested git repository folder left in place and logged, the rebase still passing hook-appended `engine-call` rows; a failed HEAD or index listing → exit 9, tree and unstaged edits untouched; a staged-then-deleted leftover puts only itself in the patch, never the record or a copied entry; a `.worktrees/{FID}` symlink to the main checkout refused with exit 10 before any set-aside) (logs dev already holds dropped, a differing one, a dangling symlink or a symlink to a folder kept under `dropped-logs/`, a symlink as a link with its target untouched, copied entries never committed; a refused commit → exit 9), `direnv allow` only for a `.envrc` identical to the main checkout's (direnv stubbed on PATH), `bkit.workflows.worktrees.copy` list with missing entries narrated, install in every workflow (design / plan included), install failure vs could-not-run exits, a single repeat of the install with `CI=true` in the child only on pnpm's no-terminal error (inside the same time limit; bkit's own `CI` untouched), no repeat when the nearest `pnpm-workspace.yaml` or a `node_modules` pnpm would empty (`purgedFolders`) lies outside the worktree, `--detect` taking mint vs adopt from the runtime (exclusive with `--worktrees`), ownership marker, removal only of a marked worktree, `--branch` deleting the local and remote branch unless another worktree holds it (`branchBlockedBy`); debug in place on `dev` writes the shared-checkout record (`startSha`, `aheadAtStart`) and exits 13 when another feature's live run holds the checkout; a ship of `dev` / `main` and `main` for design / plan / build exit 7. `remove --branch` still removes the worktree and deletes the local and remote branch when a later `dev` commit changed the branch's file. A plan-closed branch left on the remote: the resume rebase keeps `dev`'s copy of the feature's plan logs and the build starts, while a code conflict beside them still stops it (`worktrees.integration.test.ts`). |
+| `commands/workflow/worktrees.test.ts`, `worktrees.integration.test.ts` | Unit and Integration (real git remote) | `bkit worktrees setup / remove`: adopt in place, adopt the linked worktree a host already made on `feat/{FID}` for every workflow (no second `git worktree add`; `worktreePath` and `logDir` point into it; a session on another branch still mints; design / plan / build run in place in the main checkout on `feat/{FID}` under `--worktrees` exit 7 with no log directory), debug / ship branch rules, mint off a freshly fetched `origin/dev` — always for design / plan, and off local `dev` when it is ahead for build / debug (diverged → `origin/dev`, narrated) —, a resumed design / plan branch carrying unpushed `dev` commits refused (7) while the same worktree resumes for build, resume rebase onto the same base + sentinel, a failed run's record (log folder, plan and design files, ledger files) committed before that rebase while every other uncommitted leftover, untracked, binary or with a space in its path, is set aside in `set-aside/{time}/leftovers.patch` and taken out of the tree (`carriedAside`, `asidePatch`; an unwritable patch → exit 9, tree unchanged; a record-only resume writes no patch; the repo's diff config and textconv ignored; a staged index-only leftover set aside and kept out of the carry commit; a nested git repository folder left in place and logged, the rebase still passing hook-appended `engine-call` rows; a failed HEAD or index listing → exit 9, tree and unstaged edits untouched; a staged-then-deleted leftover puts only itself in the patch, never the record or a copied entry; a `.worktrees/{FID}` symlink to the main checkout refused with exit 10 before any set-aside) (logs dev already holds dropped, a differing one, a dangling symlink or a symlink to a folder kept under `dropped-logs/`, a symlink as a link with its target untouched, copied entries never committed; a refused commit → exit 9), `direnv allow` only for a `.envrc` identical to the main checkout's (direnv stubbed on PATH), `bkit.workflows.worktrees.copy` list with missing entries narrated, install in every workflow (design / plan included), install failure vs could-not-run exits, on pnpm's no-terminal error the worktree's own real `node_modules` removed and the install repeated once with the same environment (no `CI` added; inside the same time limit; a file outside the worktree that a link inside `node_modules` points to is kept), no repeat when `node_modules` is a link, does not exist or cannot be removed, `--detect` taking mint vs adopt from the runtime (exclusive with `--worktrees`), ownership marker, removal only of a marked worktree, `--branch` deleting the local and remote branch unless another worktree holds it (`branchBlockedBy`); debug in place on `dev` writes the shared-checkout record (`startSha`, `aheadAtStart`) and exits 13 when another feature's live run holds the checkout; a ship of `dev` / `main` and `main` for design / plan / build exit 7. `remove --branch` still removes the worktree and deletes the local and remote branch when a later `dev` commit changed the branch's file. A plan-closed branch left on the remote: the resume rebase keeps `dev`'s copy of the feature's plan logs and the build starts, while a code conflict beside them still stops it (`worktrees.integration.test.ts`). |
 | `commands/workflow/shared-checkout.integration.test.ts` | Integration (real git, real bare `origin`) | A debug run in place on `dev` with foreign work in flight (a modified file, an untracked one, a staged one, a pre-existing ledger row, a local commit): the push sends only the run's commits (replayed as copies onto `origin/dev` when local `dev` is ahead or `origin/dev` moved, a plain push when level, a foreign commit never; with the run's record gone, or another run's newer record present, the push refuses with exit 20 or selects its own `--fid` record), and the run's commits, close commit and roadmap mirror row carry only its own paths and rows, leaving foreign staged, untracked and `.bkit/issues.jsonl` changes behind. |
 | `commands/workflow/branches.test.ts`, `branches-sync.test.ts` (`sync`, `sync-dev` and `land`) | Unit (boundary: real temp git repos) | `bkit branches rebase / anchor-stamp / anchor-read / push / sync / sync-dev`: ledger union byte-identical to `merge=union`, lockfile from the rebase target then regenerated, the feature's own plan logs and `{FID}-plan.md` taking the rebase target's copy (each round with each round's branch copy kept, an emptied commit, beside `status.jsonl`, a branch edit kept under the outbox's `{FID}/dropped-logs/{time}/` and named on the `RESOLVED` line when `dev` changed an adjacent line, every kept copy of one rebase in one `{time}/` folder, the `SKIPPED` line naming the plan log whose target copy emptied the commit, also when the branch deleted it, a glob-named log `dev` deleted removed, or one `dev` changed taken, as a literal path with the other logs and the ledger its name matches kept, a copy that cannot be kept aside refusing with the rebase aborted, sentinel and log written) while another feature's plan log, a plan file on a branch not named `feat/{FID}` or whose `feat/` suffix is not a FID slug, and a code conflict beside them still refuse with the rule named, refuse-before-mutate; idempotent anchor stamp, `--base-ref` override, `bkitVersion` / `bkitLatest` stamped and the visible outdated line written then dropped after an upgrade, the outdated stamp prettier-clean and stable on re-stamp, empty `bkitLatest` when unknown; `--against` skip exits; one `git push`, lease only off `dev`/`main`, `--require-ci`, abort guard + `--open-pr`; a `--require-ci` feature push merging `origin/dev`'s ledger rows first (`mergedDev: true`), pushing as-is when `dev` has not moved or without `--require-ci`, and exiting 11 with nothing pushed on a code conflict; docs-from-dev merge committed as `chore({FID}): merge dev` with no skip token, also when only a ledger outside `docs/` moved, a declared `bkit:generate` run and committed after it (25 when it fails); `sync --merge` (ship Step 4) merging `origin/dev` into the checked-out branch: a clean merge committed with the branch as first parent, `current` when `dev` has not moved with a stale sentinel cleared, uncommitted work carried in its own commit first, a conflicted lockfile taken from `dev`, conflicts outside the ledgers and lockfile left in progress with exit 24 until `git add` and a re-run complete the merge, a failed ledger resolution aborting the merge with the sentinel written (11), `bkit:generate` committed after the merge, `--file` writing one `engine-action` merge row, usage (2) and detached (5) refusals; `regenerate` (ship Steps 3 and 10) committing only the paths `bkit:generate` changed while the run's own uncommitted files stay uncommitted, a rewrite and a delete committed, `--attempt` giving the `fix({FID}): regenerate attempt {N}` subject, `--file` writing one `engine-action` regenerate row, `unchanged` when nothing changed, `undeclared` with no or an empty script, 25 when `bkit:generate` fails or rewrites a file that was already uncommitted, usage (2) for `--attempt=0` and on `dev`; `rebase --file` writing one `engine-action` rebase row for a completed rebase and none for a refused one; `sync-dev` fast-forwarding local `dev` without a checkout, moving the checkout and installing only when on `dev` and `dev` moved (16 on a failed install), listing local-only `dev` commits with the publish command and pushing none (10 on a failed fetch); a refused rebase whose `--abort` fails reports `aborted: false` and `ABORT FAILED`. `bkit branches land`: workflow refusal, stray main-checkout artifacts (17), squash off `origin/dev` → `design DONE` commit pushed + audited + local `dev` fast-forwarded, staged files in the main checkout left staged, local-only `dev` commits left unpushed (`localDev: skipped`), another checked-out branch kept with only the `dev` pointer moved, `dev` moving under the push rebuilt and retried (`pushAttempts: 2`) or exhausted (8, branch kept, throwaway worktree gone), non-doc files refused (17) — a branch carrying unpushed `dev` commits additionally named as such, with the unpushed count and `git push origin dev` —, refused `dev` push → PR shape handing the PR to MCP (80, stage `open`) after pushing the roadmap commit (cloud, and on a laptop from the worktree holding the branch), refused PR merge → `origin/dev` merged into the branch locally and pushed (no server-side update-branch) then merged, a CLOSED PR stopping at once (17), uncommitted files in the feature worktree keeping the worktree and branch (`worktree.reason: uncommitted`), branch work missing from `origin/dev` stopping (18) with branch and worktree kept; `landBackoffMs` schedule (2s doubling, 30s cap, jitter, 3min total); the full local close is also run from the workflow in `close-squash.integration.test.ts`. `scan-diff --since-step=<step> --file --code`: exit 0 whether the subagent committed its fix before `steps finish` or left it for the finish commit, exit 1 when the step changed only logs, and skipping a `build-takeover` row a refused finish wrote after the subagent committed. `scan-diff --disabled-tests`: added disabling markers exit 1 with each hit's `file:line` and test name; no unmatched candidates exits 0 with an empty `disabled`. Exact assertion moves consume each added occurrence once and require unchanged test context across files; rewrites pair only within the same file and test. Unchanged duplicates and unrelated additions cannot conceal removals. Removed assertions retain their original test names; deleted files use old line numbers. Comments, non-assertion deletions and quoted markers in docs or source files are excluded. `notOnDev` keeps a landed branch landed after a later `dev` commit on its file, names only the file whose branch version never reached `dev`, and counts a file the branch deleted as landed when `dev` deleted it and a later commit re-added it. |
 | `commands/land.test.ts` | Unit (boundary: real temp git repos + bare remote) | `pushToDev`, the one routine every `dev` write goes through: commit built in a throwaway `origin/dev` checkout and pushed as `dev`, the main checkout untouched, local-only `dev` commits never pushed, `dev` moving under the push rebuilt and retried or exhausted, any other refusal handed to the caller's `refused` hook with the throwaway checkout still there, fetch failure, a throwing build; the throwaway checkout gone on every path; `landBackoffMs` schedule. |
