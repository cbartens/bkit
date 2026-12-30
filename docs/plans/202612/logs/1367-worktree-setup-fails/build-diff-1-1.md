diff --git a/.agents/plugins/bkit/skills/manage/SKILL.md b/.agents/plugins/bkit/skills/manage/SKILL.md
index 2d9e94c62..dd730f2c0 100644
--- a/.agents/plugins/bkit/skills/manage/SKILL.md
+++ b/.agents/plugins/bkit/skills/manage/SKILL.md
@@ -498,7 +498,6 @@ Each item routes around a current engine gap:
 - **Debug under `Landing: local`:** Never start `/bkit-debug`, because it pushes the branch and opens a PR. Take the failed run to § Convergence check. This applies until [#938 — Ship and debug in local mode](https://github.com/cbartens/bkit/issues/938) lands.
 - **Shared-DB migration wipes:** On a branch adding database migrations, wrap every `bkit tests …` call in the repo's locked throwaway-database wrapper in outer-to-inner lock order (`machine lock --lock tests` → `stack lock` → `throwaway DB`), never in reverse (exits 73).
 - **Fresh-worktree workspace prebuild:** In a monorepo's fresh worktree, build workspace packages before `tests red`, and treat missing-package import errors as setup problems, not valid red baselines.
-- **Worktree setup without a terminal:** **If** `bkit worktrees setup` exits 5 with `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY` → have the worker run `CI=true pnpm install --frozen-lockfile` in that worktree, then run setup again without `CI`, because bkit reads `CI` as a cloud run. This applies until [#1367 — Worktree setup fails when pnpm asks to rebuild node_modules](https://github.com/cbartens/bkit/issues/1367) lands.
 - **Verify-limit `decisions check` exit 6:** When `decisions counts` builds a Stop-only loop question on a decision file carrying items, drop the items, record `Try again` alone, and let the gap-fix round carry the fixes and takeovers.
 - **All-ignored changed-files lint gate:** When a changed-files lint gate exits non-zero with zero findings because every changed file is linter-ignored (such as after rebasing a bkit install commit), treat it as a tool false-red, and leave the gate config alone.
 - **Takeover task missing verifier reason:** When an engine-created takeover task says only that a test changed, supply the verifier's exact gap text and refused diff to the takeover tests writer.
diff --git a/.agents/skills/manage/SKILL.md b/.agents/skills/manage/SKILL.md
index 91f089b79..ad97efe36 100644
--- a/.agents/skills/manage/SKILL.md
+++ b/.agents/skills/manage/SKILL.md
@@ -493,7 +493,6 @@ Each item routes around a current engine gap:
 - **Debug under `Landing: local`:** Never start `/bkit-debug`, because it pushes the branch and opens a PR. Take the failed run to § Convergence check. This applies until [#938 — Ship and debug in local mode](https://github.com/cbartens/bkit/issues/938) lands.
 - **Shared-DB migration wipes:** On a branch adding database migrations, wrap every `bkit tests …` call in the repo's locked throwaway-database wrapper in outer-to-inner lock order (`machine lock --lock tests` → `stack lock` → `throwaway DB`), never in reverse (exits 73).
 - **Fresh-worktree workspace prebuild:** In a monorepo's fresh worktree, build workspace packages before `tests red`, and treat missing-package import errors as setup problems, not valid red baselines.
-- **Worktree setup without a terminal:** **If** `bkit worktrees setup` exits 5 with `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY` → have the worker run `CI=true pnpm install --frozen-lockfile` in that worktree, then run setup again without `CI`, because bkit reads `CI` as a cloud run. This applies until [#1367 — Worktree setup fails when pnpm asks to rebuild node_modules](https://github.com/cbartens/bkit/issues/1367) lands.
 - **Verify-limit `decisions check` exit 6:** When `decisions counts` builds a Stop-only loop question on a decision file carrying items, drop the items, record `Try again` alone, and let the gap-fix round carry the fixes and takeovers.
 - **All-ignored changed-files lint gate:** When a changed-files lint gate exits non-zero with zero findings because every changed file is linter-ignored (such as after rebasing a bkit install commit), treat it as a tool false-red, and leave the gate config alone.
 - **Takeover task missing verifier reason:** When an engine-created takeover task says only that a test changed, supply the verifier's exact gap text and refused diff to the takeover tests writer.
diff --git a/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts b/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
index 977cf35ff..263a68214 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
@@ -14,7 +14,7 @@ import { runCommand } from "../lib";
 import { PACKAGE_RUNNER } from "../../shared/package-manager";
 import { branchesCommand } from "./branches";
 import { workflowsCommand } from "./workflows";
-import { ownershipMarker, rebaseNoteFile, worktreesCommand } from "./worktrees";
+import { install, ownershipMarker, rebaseNoteFile, worktreesCommand } from "./worktrees";
 import { localLimit } from "../../../../../vitest.timeout-budget";
 
 /**
@@ -97,6 +97,7 @@ afterEach(() => {
   fsFaults.symlink = false;
   fsFaults.bkitEnvCopy = false;
   fsFaults.refuseRemove = "";
+  vi.unstubAllEnvs();
   process.env.PATH = savedPath;
   delete process.env.STUB_EXIT;
   delete process.env.DIRENV_EXIT;
@@ -579,6 +580,63 @@ describe("bkit worktrees setup — mint (create)", () => {
     const r = await setup(f.repo, "build", "--worktrees");
     expect(r.code).toBe(5);
     expect(r.json).toMatchObject({ mode: "created", installed: false });
+    expect(installCalls()).toBe(`${wtOf(f)} install --frozen-lockfile`);
+  });
+
+  /**
+   * Replace the shared package-manager stub with `body`, after it records each
+   * call with the `CI` it was given. `CI` is unset for the test, because a CI
+   * runner already sets it.
+   */
+  function stubPnpmRecordingCi(body: string): void {
+    vi.stubEnv("CI", undefined);
+    fs.writeFileSync(
+      path.join(path.dirname(stubLog), PACKAGE_RUNNER),
+      `#!/bin/sh\necho "$PWD $* CI=\${CI-unset}" >> "${stubLog}"\n${body}\n`,
+    );
+  }
+  const noTty = "echo ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY";
+
+  it("setup repeats the install with CI=true when pnpm has no terminal", async () => {
+    const f = fixture();
+    stubPnpmRecordingCi(`[ "\${CI-unset}" = "true" ] && exit 0\n${noTty}\nexit 1`);
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({ mode: "created", installed: true });
+    const call = `${wtOf(f)} install --frozen-lockfile`;
+    expect(installCalls().split("\n")).toEqual([`${call} CI=unset`, `${call} CI=true`]);
+    expect(process.env.CI).toBeUndefined();
+    const notice = r.err
+      .split("\n")
+      .filter((line) => /node_modules/.test(line))
+      .find((line) => /rebuil/i.test(line));
+    expect(notice).toMatch(/terminal|TTY/i);
+  });
+
+  it("setup exits 5 when the repeated install fails too", async () => {
+    const f = fixture();
+    stubPnpmRecordingCi(`${noTty} >&2\nexit 1`);
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(5);
+    expect(r.json).toMatchObject({ mode: "created", installed: false });
+    const call = `${wtOf(f)} install --frozen-lockfile`;
+    expect(installCalls().split("\n")).toEqual([`${call} CI=unset`, `${call} CI=true`]);
+    expect(r.err).toContain("ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY");
+  });
+
+  it("an install with a time limit repeats once inside the same limit", () => {
+    const wt = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wt-limit-")));
+    dirs.push(wt);
+    // The first try uses 2s of the 5s limit; the second needs 4s: more than is
+    // left, less than the whole limit.
+    stubPnpmRecordingCi(
+      `[ "\${CI-unset}" = "true" ] && { sleep 4; exit 0; }\nsleep 2\n${noTty}\nexit 1`,
+    );
+    const status = install(wt, () => {}, { timeoutMs: 5000 });
+    expect(status).toBe(124);
+    const call = `${wt} install --frozen-lockfile`;
+    expect(installCalls().split("\n")).toEqual([`${call} CI=unset`, `${call} CI=true`]);
+    expect(process.env.CI).toBeUndefined();
   });
 
   it("reports a package manager that could not run (127) apart from a failed install", async () => {
diff --git a/.bkit/core/engine/commands/workflow/worktrees.ts b/.bkit/core/engine/commands/workflow/worktrees.ts
index bb1dfaa10..b42371d76 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.ts
@@ -1742,55 +1742,67 @@ function allowDirenv(root: string, wt: string, log: (m: string) => void): boolea
   return true;
 }
 
-/** Run the frozen install in `wt`; the exit status, with a spawn failure read as "could not run" and timeout as 124. */
+/** pnpm's error when it must remove `node_modules` and has no terminal to ask in. */
+const PNPM_NO_TTY_PURGE = "ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY";
+
+/**
+ * Run the frozen install in `wt`; the exit status, with a spawn failure read as "could not run" and timeout as 124.
+ * A run that pnpm stops for lack of a terminal is repeated once with `CI=true` in the child's environment,
+ * within what is left of `timeoutMs`.
+ */
 export function install(
   wt: string,
   log: (m: string) => void,
   opts: { preferOffline?: boolean; timeoutMs?: number; env?: NodeJS.ProcessEnv } = {},
 ): number {
   const [cmd, ...args] = installCommand({ frozen: true, preferOffline: opts.preferOffline });
-  if (opts.timeoutMs !== undefined && Number.isFinite(opts.timeoutMs) && opts.timeoutMs > 0) {
-    const watchdog = [
-      'const { spawn } = require("node:child_process");',
-      "const ms = Number(process.argv[1]);",
-      "const [bin, ...binArgs] = JSON.parse(process.argv[2]);",
-      'const detached = process.platform !== "win32";',
-      'const child = spawn(bin, binArgs, { detached, stdio: ["ignore", 1, 2] });',
-      "let timedOut = false;",
-      "const killGroup = (sig) => { if (child.pid === undefined) return; try { if (detached) process.kill(-child.pid, sig); else child.kill(sig); } catch {} };",
-      'const timer = setTimeout(() => { timedOut = true; killGroup("SIGTERM"); setTimeout(() => { killGroup("SIGKILL"); process.exit(124); }, 100).unref(); }, ms);',
-      'child.on("error", () => { clearTimeout(timer); process.exit(127); });',
-      'child.on("exit", (code) => { clearTimeout(timer); if (timedOut) { killGroup("SIGKILL"); process.exit(124); } process.exit(code ?? 1); });',
-    ].join("\n");
-    const res = spawnSync(
-      process.execPath,
-      ["-e", watchdog, String(opts.timeoutMs), JSON.stringify([cmd!, ...args])],
-      {
-        cwd: wt,
-        encoding: "utf-8",
-        maxBuffer: 1 << 26,
-        env: opts.env ?? process.env,
-      },
-    );
+  const limit =
+    opts.timeoutMs !== undefined && Number.isFinite(opts.timeoutMs) && opts.timeoutMs > 0
+      ? opts.timeoutMs
+      : null;
+  const deadline = limit === null ? null : Date.now() + limit;
+  const run = (env: NodeJS.ProcessEnv, ms: number | null) => {
+    const spawnOpts = { cwd: wt, encoding: "utf-8", maxBuffer: 1 << 26, env } as const;
+    let res;
+    if (ms === null) {
+      res = spawnSync(cmd!, args, spawnOpts);
+    } else {
+      const watchdog = [
+        'const { spawn } = require("node:child_process");',
+        "const ms = Number(process.argv[1]);",
+        "const [bin, ...binArgs] = JSON.parse(process.argv[2]);",
+        'const detached = process.platform !== "win32";',
+        'const child = spawn(bin, binArgs, { detached, stdio: ["ignore", 1, 2] });',
+        "let timedOut = false;",
+        "const killGroup = (sig) => { if (child.pid === undefined) return; try { if (detached) process.kill(-child.pid, sig); else child.kill(sig); } catch {} };",
+        'const timer = setTimeout(() => { timedOut = true; killGroup("SIGTERM"); setTimeout(() => { killGroup("SIGKILL"); process.exit(124); }, 100).unref(); }, ms);',
+        'child.on("error", () => { clearTimeout(timer); process.exit(127); });',
+        'child.on("exit", (code) => { clearTimeout(timer); if (timedOut) { killGroup("SIGKILL"); process.exit(124); } process.exit(code ?? 1); });',
+      ].join("\n");
+      res = spawnSync(
+        process.execPath,
+        ["-e", watchdog, String(ms), JSON.stringify([cmd!, ...args])],
+        spawnOpts,
+      );
+    }
     const status = res.error ? 127 : (res.status ?? 1);
+    const output = `${res.stdout ?? ""}${res.stderr ?? ""}`;
     if (status !== 0) {
-      const tail = `${res.stdout ?? ""}${res.stderr ?? ""}`.trim().split("\n").slice(-20);
+      const tail = output.trim().split("\n").slice(-20);
       for (const line of tail) if (line) log(line);
     }
-    return status;
-  }
-  const res = spawnSync(cmd!, args, {
-    cwd: wt,
-    encoding: "utf-8",
-    maxBuffer: 1 << 26,
-    env: opts.env ?? process.env,
-  });
-  const status = res.error ? 127 : (res.status ?? 1);
-  if (status !== 0) {
-    const tail = `${res.stdout ?? ""}${res.stderr ?? ""}`.trim().split("\n").slice(-20);
-    for (const line of tail) log(line);
-  }
-  return status;
+    return { status, output };
+  };
+
+  const env = opts.env ?? process.env;
+  const first = run(env, limit);
+  if (first.status === 0 || !first.output.includes(PNPM_NO_TTY_PURGE)) return first.status;
+  const left = deadline === null ? null : deadline - Date.now();
+  if (left !== null && left <= 0) return 124;
+  log(
+    "rebuilding node_modules: pnpm has to remove and reinstall it and had no terminal to confirm that in, so the install runs once more with CI=true",
+  );
+  return run({ ...env, CI: "true" }, left).status;
 }
 
 // ---------------------------------------------------------------------------
diff --git a/.claude/commands/manage.md b/.claude/commands/manage.md
index fac909681..3c5228a3c 100644
--- a/.claude/commands/manage.md
+++ b/.claude/commands/manage.md
@@ -502,7 +502,6 @@ Each item routes around a current engine gap:
 - **Debug under `Landing: local`:** Never start `/bkit-debug`, because it pushes the branch and opens a PR. Take the failed run to § Convergence check. This applies until [#938 — Ship and debug in local mode](https://github.com/cbartens/bkit/issues/938) lands.
 - **Shared-DB migration wipes:** On a branch adding database migrations, wrap every `bkit tests …` call in the repo's locked throwaway-database wrapper in outer-to-inner lock order (`machine lock --lock tests` → `stack lock` → `throwaway DB`), never in reverse (exits 73).
 - **Fresh-worktree workspace prebuild:** In a monorepo's fresh worktree, build workspace packages before `tests red`, and treat missing-package import errors as setup problems, not valid red baselines.
-- **Worktree setup without a terminal:** **If** `bkit worktrees setup` exits 5 with `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY` → have the worker run `CI=true pnpm install --frozen-lockfile` in that worktree, then run setup again without `CI`, because bkit reads `CI` as a cloud run. This applies until [#1367 — Worktree setup fails when pnpm asks to rebuild node_modules](https://github.com/cbartens/bkit/issues/1367) lands.
 - **Verify-limit `decisions check` exit 6:** When `decisions counts` builds a Stop-only loop question on a decision file carrying items, drop the items, record `Try again` alone, and let the gap-fix round carry the fixes and takeovers.
 - **All-ignored changed-files lint gate:** When a changed-files lint gate exits non-zero with zero findings because every changed file is linter-ignored (such as after rebasing a bkit install commit), treat it as a tool false-red, and leave the gate config alone.
 - **Takeover task missing verifier reason:** When an engine-created takeover task says only that a test changed, supply the verifier's exact gap text and refused diff to the takeover tests writer.
diff --git a/.cursor/commands/manage.md b/.cursor/commands/manage.md
index df5ec70ca..8ebf0dc72 100644
--- a/.cursor/commands/manage.md
+++ b/.cursor/commands/manage.md
@@ -487,7 +487,6 @@ Each item routes around a current engine gap:
 - **Debug under `Landing: local`:** Never start `/bkit-debug`, because it pushes the branch and opens a PR. Take the failed run to § Convergence check. This applies until [#938 — Ship and debug in local mode](https://github.com/cbartens/bkit/issues/938) lands.
 - **Shared-DB migration wipes:** On a branch adding database migrations, wrap every `bkit tests …` call in the repo's locked throwaway-database wrapper in outer-to-inner lock order (`machine lock --lock tests` → `stack lock` → `throwaway DB`), never in reverse (exits 73).
 - **Fresh-worktree workspace prebuild:** In a monorepo's fresh worktree, build workspace packages before `tests red`, and treat missing-package import errors as setup problems, not valid red baselines.
-- **Worktree setup without a terminal:** **If** `bkit worktrees setup` exits 5 with `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY` → have the worker run `CI=true pnpm install --frozen-lockfile` in that worktree, then run setup again without `CI`, because bkit reads `CI` as a cloud run. This applies until [#1367 — Worktree setup fails when pnpm asks to rebuild node_modules](https://github.com/cbartens/bkit/issues/1367) lands.
 - **Verify-limit `decisions check` exit 6:** When `decisions counts` builds a Stop-only loop question on a decision file carrying items, drop the items, record `Try again` alone, and let the gap-fix round carry the fixes and takeovers.
 - **All-ignored changed-files lint gate:** When a changed-files lint gate exits non-zero with zero findings because every changed file is linter-ignored (such as after rebasing a bkit install commit), treat it as a tool false-red, and leave the gate config alone.
 - **Takeover task missing verifier reason:** When an engine-created takeover task says only that a test changed, supply the verifier's exact gap text and refused diff to the takeover tests writer.
diff --git a/.opencode/commands/manage.md b/.opencode/commands/manage.md
index c78a7d8cf..4e1270cd0 100644
--- a/.opencode/commands/manage.md
+++ b/.opencode/commands/manage.md
@@ -486,7 +486,6 @@ Each item routes around a current engine gap:
 - **Debug under `Landing: local`:** Never start `/bkit-debug`, because it pushes the branch and opens a PR. Take the failed run to § Convergence check. This applies until [#938 — Ship and debug in local mode](https://github.com/cbartens/bkit/issues/938) lands.
 - **Shared-DB migration wipes:** On a branch adding database migrations, wrap every `bkit tests …` call in the repo's locked throwaway-database wrapper in outer-to-inner lock order (`machine lock --lock tests` → `stack lock` → `throwaway DB`), never in reverse (exits 73).
 - **Fresh-worktree workspace prebuild:** In a monorepo's fresh worktree, build workspace packages before `tests red`, and treat missing-package import errors as setup problems, not valid red baselines.
-- **Worktree setup without a terminal:** **If** `bkit worktrees setup` exits 5 with `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY` → have the worker run `CI=true pnpm install --frozen-lockfile` in that worktree, then run setup again without `CI`, because bkit reads `CI` as a cloud run. This applies until [#1367 — Worktree setup fails when pnpm asks to rebuild node_modules](https://github.com/cbartens/bkit/issues/1367) lands.
 - **Verify-limit `decisions check` exit 6:** When `decisions counts` builds a Stop-only loop question on a decision file carrying items, drop the items, record `Try again` alone, and let the gap-fix round carry the fixes and takeovers.
 - **All-ignored changed-files lint gate:** When a changed-files lint gate exits non-zero with zero findings because every changed file is linter-ignored (such as after rebasing a bkit install commit), treat it as a tool false-red, and leave the gate config alone.
 - **Takeover task missing verifier reason:** When an engine-created takeover task says only that a test changed, supply the verifier's exact gap text and refused diff to the takeover tests writer.
diff --git a/DETAILS.md b/DETAILS.md
index 85af31b6c..ebd4adb21 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>376 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3017 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3018 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>549 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>306 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/dist/commands/workflow/worktrees.js b/dist/commands/workflow/worktrees.js
index d649e7043..98ba36239 100644
--- a/dist/commands/workflow/worktrees.js
+++ b/dist/commands/workflow/worktrees.js
@@ -1506,50 +1506,59 @@ function allowDirenv(root, wt, log) {
     }
     return true;
 }
-/** Run the frozen install in `wt`; the exit status, with a spawn failure read as "could not run" and timeout as 124. */
+/** pnpm's error when it must remove `node_modules` and has no terminal to ask in. */
+const PNPM_NO_TTY_PURGE = "ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY";
+/**
+ * Run the frozen install in `wt`; the exit status, with a spawn failure read as "could not run" and timeout as 124.
+ * A run that pnpm stops for lack of a terminal is repeated once with `CI=true` in the child's environment,
+ * within what is left of `timeoutMs`.
+ */
 export function install(wt, log, opts = {}) {
     const [cmd, ...args] = installCommand({ frozen: true, preferOffline: opts.preferOffline });
-    if (opts.timeoutMs !== undefined && Number.isFinite(opts.timeoutMs) && opts.timeoutMs > 0) {
-        const watchdog = [
-            'const { spawn } = require("node:child_process");',
-            "const ms = Number(process.argv[1]);",
-            "const [bin, ...binArgs] = JSON.parse(process.argv[2]);",
-            'const detached = process.platform !== "win32";',
-            'const child = spawn(bin, binArgs, { detached, stdio: ["ignore", 1, 2] });',
-            "let timedOut = false;",
-            "const killGroup = (sig) => { if (child.pid === undefined) return; try { if (detached) process.kill(-child.pid, sig); else child.kill(sig); } catch {} };",
-            'const timer = setTimeout(() => { timedOut = true; killGroup("SIGTERM"); setTimeout(() => { killGroup("SIGKILL"); process.exit(124); }, 100).unref(); }, ms);',
-            'child.on("error", () => { clearTimeout(timer); process.exit(127); });',
-            'child.on("exit", (code) => { clearTimeout(timer); if (timedOut) { killGroup("SIGKILL"); process.exit(124); } process.exit(code ?? 1); });',
-        ].join("\n");
-        const res = spawnSync(process.execPath, ["-e", watchdog, String(opts.timeoutMs), JSON.stringify([cmd, ...args])], {
-            cwd: wt,
-            encoding: "utf-8",
-            maxBuffer: 1 << 26,
-            env: opts.env ?? process.env,
-        });
+    const limit = opts.timeoutMs !== undefined && Number.isFinite(opts.timeoutMs) && opts.timeoutMs > 0
+        ? opts.timeoutMs
+        : null;
+    const deadline = limit === null ? null : Date.now() + limit;
+    const run = (env, ms) => {
+        const spawnOpts = { cwd: wt, encoding: "utf-8", maxBuffer: 1 << 26, env };
+        let res;
+        if (ms === null) {
+            res = spawnSync(cmd, args, spawnOpts);
+        }
+        else {
+            const watchdog = [
+                'const { spawn } = require("node:child_process");',
+                "const ms = Number(process.argv[1]);",
+                "const [bin, ...binArgs] = JSON.parse(process.argv[2]);",
+                'const detached = process.platform !== "win32";',
+                'const child = spawn(bin, binArgs, { detached, stdio: ["ignore", 1, 2] });',
+                "let timedOut = false;",
+                "const killGroup = (sig) => { if (child.pid === undefined) return; try { if (detached) process.kill(-child.pid, sig); else child.kill(sig); } catch {} };",
+                'const timer = setTimeout(() => { timedOut = true; killGroup("SIGTERM"); setTimeout(() => { killGroup("SIGKILL"); process.exit(124); }, 100).unref(); }, ms);',
+                'child.on("error", () => { clearTimeout(timer); process.exit(127); });',
+                'child.on("exit", (code) => { clearTimeout(timer); if (timedOut) { killGroup("SIGKILL"); process.exit(124); } process.exit(code ?? 1); });',
+            ].join("\n");
+            res = spawnSync(process.execPath, ["-e", watchdog, String(ms), JSON.stringify([cmd, ...args])], spawnOpts);
+        }
         const status = res.error ? 127 : (res.status ?? 1);
+        const output = `${res.stdout ?? ""}${res.stderr ?? ""}`;
         if (status !== 0) {
-            const tail = `${res.stdout ?? ""}${res.stderr ?? ""}`.trim().split("\n").slice(-20);
+            const tail = output.trim().split("\n").slice(-20);
             for (const line of tail)
                 if (line)
                     log(line);
         }
-        return status;
-    }
-    const res = spawnSync(cmd, args, {
-        cwd: wt,
-        encoding: "utf-8",
-        maxBuffer: 1 << 26,
-        env: opts.env ?? process.env,
-    });
-    const status = res.error ? 127 : (res.status ?? 1);
-    if (status !== 0) {
-        const tail = `${res.stdout ?? ""}${res.stderr ?? ""}`.trim().split("\n").slice(-20);
-        for (const line of tail)
-            log(line);
-    }
-    return status;
+        return { status, output };
+    };
+    const env = opts.env ?? process.env;
+    const first = run(env, limit);
+    if (first.status === 0 || !first.output.includes(PNPM_NO_TTY_PURGE))
+        return first.status;
+    const left = deadline === null ? null : deadline - Date.now();
+    if (left !== null && left <= 0)
+        return 124;
+    log("rebuilding node_modules: pnpm has to remove and reinstall it and had no terminal to confirm that in, so the install runs once more with CI=true");
+    return run({ ...env, CI: "true" }, left).status;
 }
 // ---------------------------------------------------------------------------
 // Branch cleanup
diff --git a/docs/capabilities.md b/docs/capabilities.md
index fe5987fb7..a8b7e00a9 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>376 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3017 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3018 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>549 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>306 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -324,7 +324,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_time_split["time-split<br/>22 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>91 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_workflows["workflows<br/>139 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>96 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>97 symbols · 1 files"]
       end
     end
     subgraph gn_bkit_core_engine_install[".bkit/core/engine/install"]
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 8117b630b..ddde8aa3f 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -463,3 +463,4 @@
 {"schema":3,"ts":1798546883766,"firstTs":1798543907792,"updates":2,"kind":"failure","key":"no-color-with-pre-push-force-color-breaks-exact-stderr-tests","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1365","vitest.setup.ts",".husky/pre-push",".bkit/core/engine/audits/repo/vitest-test-lock.integration.test.ts",".bkit/core/engine/commands/workflow/review.integration.test.ts"],"category":"testing","severity":"LOW","status":"CLOSED","summary":"Two integration tests fail in the pre-push hook on a machine that sets NO_COLOR, such as Codex Cloud","description":"'testWorkers finds the lock script when the process starts in a subfolder' and 'pending full review diagnostics scrub secrets and collapse newlines within bounded length' read a child's exact stderr. Reproduced on macOS with NO_COLOR=1 FORCE_COLOR=1.","rootCause":".husky/pre-push sets FORCE_COLOR=1. With NO_COLOR set as well, every Node child prints a warning about the pair to stderr.","remediation":"vitest.setup.ts deletes NO_COLOR in every test worker. On macOS both tests pass with and without the pair set."}
 {"schema":3,"ts":1798547908432,"firstTs":1798547908432,"updates":1,"kind":"failure","key":"advance-glob-linear-test-hits-guard-deadline-on-slow-machine","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1365",".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts"],"category":"testing","severity":"LOW","status":"OPEN","summary":"'advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny' failed once in a pre-push run on Codex Cloud and stopped the push","description":"One of 11,120 unit tests failed. classifyShell answered tier refuse-once with id analysis-deadline, where the test expects tier deny with id live-file-write. The test took 2,097 ms.","rootCause":"The guard stops its analysis at a time limit and then holds the command once. The test runs a 56 KB command against the real clock, so a slow machine reaches that limit first.","remediation":"Give this test the controlled CPU clock that the neighbouring deadline tests use, so that it checks the answer and not the machine's speed."}
 {"schema":3,"ts":1798547908434,"firstTs":1798543907791,"updates":2,"kind":"failure","key":"awake-cancel-shell-misses-worker-orphaned-before-first-ps","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1365",".bkit/templates/scripts/ci/bkit-test-awake.mjs","scripts/ci/bkit-test-awake.mjs"],"category":"correctness","severity":"LOW","status":"OPEN","summary":"After Ctrl-C, bkit-test-awake.mjs --shell can end while a worker still runs, when ps is slow","description":"Reproduced on macOS with a ps that takes 350 ms longer: 'a Ctrl-C from the terminal is not sent again…' fails with 'the wrapper must wait for the worker's cleanup'. With 0 ms and 150 ms it passes. On Codex Cloud under CPU load the same test failed in 2 of 80 repeats; its message was not kept, so the same cause is likely and not proved.","rootCause":"cancelShell takes its first process list after the signal. When the command between the shell and the worker exits before ps answers, the worker already belongs to process 1 and is never tracked.","remediation":"Track the process tree before the signal arrives, as holdLimit does once a second."}
+{"schema":3,"ts":1798550649702,"firstTs":1798108181668,"updates":2,"kind":"failure","key":"worktree-pnpm-store-flips-between-hosts-purge-no-tty","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-execute"},"references":["1143-guard-refuse-instead",".codex/config.toml:16-20",".bkit/core/engine/commands/workflow/worktrees.ts:1538-1550",".bkit/core/engine/shared/package-manager.ts:23-28","docs/plans/202612/logs/1143-guard-refuse-instead/manager-diagnose-2.md"],"category":"tooling","severity":"MEDIUM","status":"CLOSED","summary":"bkit worktrees setup repeats its install once with CI=true in the child when pnpm stops with ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY, so a worktree whose node_modules came from another store finishes setup","description":"pnpm 10.34.9 picks its default store by creating _tmp_* in the pnpm home dir (~/Library/pnpm); .codex/config.toml grants only ~/Library/pnpm/store, so the probe fails and pnpm falls back to the topmost writable dir, the main checkout (.pnpm-store/v10). On a cross-host resume the storeDir in node_modules/.modules.yaml no longer matches, checkCompatibility throws UnexpectedStoreError, and purgeModulesDirsOfImporters throws ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY because the engine's spawnSync install has no TTY and CI is unset. npm_config_confirm_modules_purge is ignored: confirm-modules-purge is not a declared pnpm config key. Worktrees 1287-opencode-subagents-override and 1192-feature-fix-loops are also registered in the in-repo store.","remediation":"install() in .bkit/core/engine/commands/workflow/worktrees.ts repeats once on that error only; the install in the main checkout does not"}
diff --git a/docs/testing.md b/docs/testing.md
index da420c425..82216ba0f 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -1008,7 +1008,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `commands/workflow/challenge.test.ts` | Unit (boundary: real temp git repo) | `bkit challenge merge`: findings appended as task blocks in new last groups within the caps (7 findings → groups of 3, 3 and 1), one `Derived Test Matrix` row per appended task, repeats deduped by `path:line`, severity and normalized title, two distinct findings at one line kept, an open earlier task reopened vs a done one getting a new task, `LOW` → a `low-severity` deferral row (a failed append leaves the plan unchanged), overflow → `pause` writing only the deferral rows, the `**Goal:**` mark (`in`, `out`, `unnamed-attacker`) resolved by `findingGoal` (out-of-goal findings → `out-of-goal` deferral rows, never tasks; an unmarked finding counts as in goal; a mark outside the set → exit 22), the round trend (`stuck` / `worse` → `pause`, `closing` → `fix`, `first-round`, `unknown`, accepted locations dropped, round 3 against the first recorded round, overflow merges), exit 23 for a block that fails `plan-check` with `packing` excluded, round-2 findings appending without exit 23 while a round-1 challenge group stays open; a structured finding whose `title`, `cls`, `doneWhen` or a `tests` entry holds a line break refused naming the finding and field. `bkit challenge merge` appends one `challenge-merge` row, and none when `status.jsonl` is absent. `bkit challenge gate`: sizes the diff, fetches `origin/dev` first, writes a `challenge-gate` row. |
 | `commands/workflow/locks.test.ts` | Unit (boundary: real temp git repo + linked worktree) | `bkit locks acquire / release`: month bucket (existing, UTC new, split refused); live vs reclaimable holder (a step in the last 30 minutes is live and refused with exit 8 and `heldBy`, a taken lock prints `heldBy` null; an idle, finished or log-less holder is reclaimed whatever the lock file's age; worktree copy first); ship's lock in the main checkout from its worktree; only the workflow kind; release by token, never another owner's; `acquire` prints `route` `go` with an empty `message` when it takes the lock, `route` `stop` with a `message` naming the holder on a live one, and nothing on stdout when the month bucket is split. |
 | `commands/workflow/workflows.test.ts`, `workflows-close.test.ts` (`fail`, `close` and `close --flush`) | Unit (boundary: real temp git repos + bare remote) | `bkit workflows start / fail / handover / close / promote / links`: run opened vs resumed (a run still resumes after another workflow's run), `--lock-held`, `lastDoneStep` and, as `openDecision` with its `status`, `sourceChanged` (the `Source changed` header) and `holisticAttempt` (the `Holistic attempt` header) on a resume, the run's own `OPEN` decision or a `DECIDED` / `ASSUMED` one that no `build-decision` row names; failed row, own-lock release, rebase or merge abort only when in progress, sentinel clearing, `handoverNeeded` (incl. debug `SOAK`), nothing changed without `--token` (empty values count as absent), labels, failure comment from `--error-file`; handover `--push` (the record committed and pushed on the feature branch with or without a handover, open PR → 9 with no link, pushed → linked comment, the named worktree committed in, and from `dev` only the logs and ledgers landed through a throwaway checkout with the checkout's code untouched, then the landed copies handed back so local `dev` fast-forwards onto them while a staged ledger stays and is named, a refusal → 10 with the record kept) and ship `--flush` (one FAILED commit landed on `dev` from a throwaway checkout with the main checkout untouched, nothing-to-commit, the named worktree's logs carried, a refused flush published through a `ship-failed/{FID}` PR, also when an earlier attempt left that branch (merged into the new record, its open PR reused; a leftover tip refused, its paths named JSON-quoted, when it changes code or another feature's log folder, deletes ledger rows or turns a ledger binary, adds a path that differs from another path on `dev` or on the tip only in letter case or Unicode normal form, or names a log file outside `[A-Za-z0-9._-]`; a shared-ledger line the tip adds lands only when the same ledger in the run's checkout holds it byte for byte, so a blank line or a forged row is left out while the rest of the tip merges), an unmerged flush's handover link at the pushed commit, exit 10 only when the PR path fails too); ship `close --flush` (one DONE commit on `dev` carrying the book, a refused close published through a `ship-close/{FID}` PR that reuses an open one, then the owned worktree and branch removed; an unowned worktree and its branch left in place); compliance rows before counter + outcome rows, one `run.parentSha` on all three, a `build-plan-convert` row → `plan.source` `converted` with groups, plan tasks counted from task headings, unwritable stats never failing the close, ship size + coverage, artifact links, `--message` commit with the exact-match auto-route marker and `--verbose-ci-local`, `--record-step`, `--outbox` + `--number` comment; promote (`--resolve`, exit 12, archive of a changed canonical, anchor from the base commit, bkit release and outdated warning in the anchor, the plan copied alone, a stray `{FID}-plan-N.md` neither copied nor archived); links (comment, branch name in URLs); `close --ending=held --publish=false` writing `ending: held` and `publish: false` on the `workflow-done` row (default `done`, an unknown ending refused) and passing `publish` into the summary; `handover` prints `route` `stop` on every exit it reaches (0, 9 with ship's push skipped on an open PR, 10, 11, `--ref`) and the not-pushed line as `message` on each non-zero one; the run's summary counts an assumed item once; the error and stderr files a failure commits have tokens, home paths and database passwords scrubbed; an `--error-file` / `--stderr-file` that is outside the run's log folder (a symbolic link followed; a linked worktree outside the main checkout counts as the run's), another log-folder file, a directory, a FIFO, a second hard link or a file it cannot rewrite is skipped before any write, named in `refusedFiles` and on the comment's Error line with the reason, and the failure is still recorded. |
-| `commands/workflow/worktrees.test.ts`, `worktrees.integration.test.ts` | Unit and Integration (real git remote) | `bkit worktrees setup / remove`: adopt in place, adopt the linked worktree a host already made on `feat/{FID}` for every workflow (no second `git worktree add`; `worktreePath` and `logDir` point into it; a session on another branch still mints; design / plan / build run in place in the main checkout on `feat/{FID}` under `--worktrees` exit 7 with no log directory), debug / ship branch rules, mint off a freshly fetched `origin/dev` — always for design / plan, and off local `dev` when it is ahead for build / debug (diverged → `origin/dev`, narrated) —, a resumed design / plan branch carrying unpushed `dev` commits refused (7) while the same worktree resumes for build, resume rebase onto the same base + sentinel, a failed run's record (log folder, plan and design files, ledger files) committed before that rebase while every other uncommitted leftover, untracked, binary or with a space in its path, is set aside in `set-aside/{time}/leftovers.patch` and taken out of the tree (`carriedAside`, `asidePatch`; an unwritable patch → exit 9, tree unchanged; a record-only resume writes no patch; the repo's diff config and textconv ignored; a staged index-only leftover set aside and kept out of the carry commit; a nested git repository folder left in place and logged, the rebase still passing hook-appended `engine-call` rows; a failed HEAD or index listing → exit 9, tree and unstaged edits untouched; a staged-then-deleted leftover puts only itself in the patch, never the record or a copied entry; a `.worktrees/{FID}` symlink to the main checkout refused with exit 10 before any set-aside) (logs dev already holds dropped, a differing one, a dangling symlink or a symlink to a folder kept under `dropped-logs/`, a symlink as a link with its target untouched, copied entries never committed; a refused commit → exit 9), `direnv allow` only for a `.envrc` identical to the main checkout's (direnv stubbed on PATH), `bkit.workflows.worktrees.copy` list with missing entries narrated, install in every workflow (design / plan included), install failure vs could-not-run exits, `--detect` taking mint vs adopt from the runtime (exclusive with `--worktrees`), ownership marker, removal only of a marked worktree, `--branch` deleting the local and remote branch unless another worktree holds it (`branchBlockedBy`); debug in place on `dev` writes the shared-checkout record (`startSha`, `aheadAtStart`) and exits 13 when another feature's live run holds the checkout; a ship of `dev` / `main` and `main` for design / plan / build exit 7. `remove --branch` still removes the worktree and deletes the local and remote branch when a later `dev` commit changed the branch's file. A plan-closed branch left on the remote: the resume rebase keeps `dev`'s copy of the feature's plan logs and the build starts, while a code conflict beside them still stops it (`worktrees.integration.test.ts`). |
+| `commands/workflow/worktrees.test.ts`, `worktrees.integration.test.ts` | Unit and Integration (real git remote) | `bkit worktrees setup / remove`: adopt in place, adopt the linked worktree a host already made on `feat/{FID}` for every workflow (no second `git worktree add`; `worktreePath` and `logDir` point into it; a session on another branch still mints; design / plan / build run in place in the main checkout on `feat/{FID}` under `--worktrees` exit 7 with no log directory), debug / ship branch rules, mint off a freshly fetched `origin/dev` — always for design / plan, and off local `dev` when it is ahead for build / debug (diverged → `origin/dev`, narrated) —, a resumed design / plan branch carrying unpushed `dev` commits refused (7) while the same worktree resumes for build, resume rebase onto the same base + sentinel, a failed run's record (log folder, plan and design files, ledger files) committed before that rebase while every other uncommitted leftover, untracked, binary or with a space in its path, is set aside in `set-aside/{time}/leftovers.patch` and taken out of the tree (`carriedAside`, `asidePatch`; an unwritable patch → exit 9, tree unchanged; a record-only resume writes no patch; the repo's diff config and textconv ignored; a staged index-only leftover set aside and kept out of the carry commit; a nested git repository folder left in place and logged, the rebase still passing hook-appended `engine-call` rows; a failed HEAD or index listing → exit 9, tree and unstaged edits untouched; a staged-then-deleted leftover puts only itself in the patch, never the record or a copied entry; a `.worktrees/{FID}` symlink to the main checkout refused with exit 10 before any set-aside) (logs dev already holds dropped, a differing one, a dangling symlink or a symlink to a folder kept under `dropped-logs/`, a symlink as a link with its target untouched, copied entries never committed; a refused commit → exit 9), `direnv allow` only for a `.envrc` identical to the main checkout's (direnv stubbed on PATH), `bkit.workflows.worktrees.copy` list with missing entries narrated, install in every workflow (design / plan included), install failure vs could-not-run exits, a single repeat of the install with `CI=true` in the child only on pnpm's no-terminal error (inside the same time limit; bkit's own `CI` untouched), `--detect` taking mint vs adopt from the runtime (exclusive with `--worktrees`), ownership marker, removal only of a marked worktree, `--branch` deleting the local and remote branch unless another worktree holds it (`branchBlockedBy`); debug in place on `dev` writes the shared-checkout record (`startSha`, `aheadAtStart`) and exits 13 when another feature's live run holds the checkout; a ship of `dev` / `main` and `main` for design / plan / build exit 7. `remove --branch` still removes the worktree and deletes the local and remote branch when a later `dev` commit changed the branch's file. A plan-closed branch left on the remote: the resume rebase keeps `dev`'s copy of the feature's plan logs and the build starts, while a code conflict beside them still stops it (`worktrees.integration.test.ts`). |
 | `commands/workflow/shared-checkout.integration.test.ts` | Integration (real git, real bare `origin`) | A debug run in place on `dev` with foreign work in flight (a modified file, an untracked one, a staged one, a pre-existing ledger row, a local commit): the push sends only the run's commits (replayed as copies onto `origin/dev` when local `dev` is ahead or `origin/dev` moved, a plain push when level, a foreign commit never; with the run's record gone, or another run's newer record present, the push refuses with exit 20 or selects its own `--fid` record), and the run's commits, close commit and roadmap mirror row carry only its own paths and rows, leaving foreign staged, untracked and `.bkit/issues.jsonl` changes behind. |
 | `commands/workflow/branches.test.ts`, `branches-sync.test.ts` (`sync`, `sync-dev` and `land`) | Unit (boundary: real temp git repos) | `bkit branches rebase / anchor-stamp / anchor-read / push / sync / sync-dev`: ledger union byte-identical to `merge=union`, lockfile from the rebase target then regenerated, the feature's own plan logs and `{FID}-plan.md` taking the rebase target's copy (each round with each round's branch copy kept, an emptied commit, beside `status.jsonl`, a branch edit kept under the outbox's `{FID}/dropped-logs/{time}/` and named on the `RESOLVED` line when `dev` changed an adjacent line, every kept copy of one rebase in one `{time}/` folder, the `SKIPPED` line naming the plan log whose target copy emptied the commit, also when the branch deleted it, a glob-named log `dev` deleted removed, or one `dev` changed taken, as a literal path with the other logs and the ledger its name matches kept, a copy that cannot be kept aside refusing with the rebase aborted, sentinel and log written) while another feature's plan log, a plan file on a branch not named `feat/{FID}` or whose `feat/` suffix is not a FID slug, and a code conflict beside them still refuse with the rule named, refuse-before-mutate; idempotent anchor stamp, `--base-ref` override, `bkitVersion` / `bkitLatest` stamped and the visible outdated line written then dropped after an upgrade, the outdated stamp prettier-clean and stable on re-stamp, empty `bkitLatest` when unknown; `--against` skip exits; one `git push`, lease only off `dev`/`main`, `--require-ci`, abort guard + `--open-pr`; a `--require-ci` feature push merging `origin/dev`'s ledger rows first (`mergedDev: true`), pushing as-is when `dev` has not moved or without `--require-ci`, and exiting 11 with nothing pushed on a code conflict; docs-from-dev merge committed as `chore({FID}): merge dev` with no skip token, also when only a ledger outside `docs/` moved, a declared `bkit:generate` run and committed after it (25 when it fails); `sync --merge` (ship Step 4) merging `origin/dev` into the checked-out branch: a clean merge committed with the branch as first parent, `current` when `dev` has not moved with a stale sentinel cleared, uncommitted work carried in its own commit first, a conflicted lockfile taken from `dev`, conflicts outside the ledgers and lockfile left in progress with exit 24 until `git add` and a re-run complete the merge, a failed ledger resolution aborting the merge with the sentinel written (11), `bkit:generate` committed after the merge, `--file` writing one `engine-action` merge row, usage (2) and detached (5) refusals; `regenerate` (ship Steps 3 and 10) committing only the paths `bkit:generate` changed while the run's own uncommitted files stay uncommitted, a rewrite and a delete committed, `--attempt` giving the `fix({FID}): regenerate attempt {N}` subject, `--file` writing one `engine-action` regenerate row, `unchanged` when nothing changed, `undeclared` with no or an empty script, 25 when `bkit:generate` fails or rewrites a file that was already uncommitted, usage (2) for `--attempt=0` and on `dev`; `rebase --file` writing one `engine-action` rebase row for a completed rebase and none for a refused one; `sync-dev` fast-forwarding local `dev` without a checkout, moving the checkout and installing only when on `dev` and `dev` moved (16 on a failed install), listing local-only `dev` commits with the publish command and pushing none (10 on a failed fetch); a refused rebase whose `--abort` fails reports `aborted: false` and `ABORT FAILED`. `bkit branches land`: workflow refusal, stray main-checkout artifacts (17), squash off `origin/dev` → `design DONE` commit pushed + audited + local `dev` fast-forwarded, staged files in the main checkout left staged, local-only `dev` commits left unpushed (`localDev: skipped`), another checked-out branch kept with only the `dev` pointer moved, `dev` moving under the push rebuilt and retried (`pushAttempts: 2`) or exhausted (8, branch kept, throwaway worktree gone), non-doc files refused (17) — a branch carrying unpushed `dev` commits additionally named as such, with the unpushed count and `git push origin dev` —, refused `dev` push → PR shape handing the PR to MCP (80, stage `open`) after pushing the roadmap commit (cloud, and on a laptop from the worktree holding the branch), refused PR merge → `origin/dev` merged into the branch locally and pushed (no server-side update-branch) then merged, a CLOSED PR stopping at once (17), uncommitted files in the feature worktree keeping the worktree and branch (`worktree.reason: uncommitted`), branch work missing from `origin/dev` stopping (18) with branch and worktree kept; `landBackoffMs` schedule (2s doubling, 30s cap, jitter, 3min total); the full local close is also run from the workflow in `close-squash.integration.test.ts`. `scan-diff --since-step=<step> --file --code`: exit 0 whether the subagent committed its fix before `steps finish` or left it for the finish commit, exit 1 when the step changed only logs, and skipping a `build-takeover` row a refused finish wrote after the subagent committed. `scan-diff --disabled-tests`: added disabling markers exit 1 with each hit's `file:line` and test name; no unmatched candidates exits 0 with an empty `disabled`. Exact assertion moves consume each added occurrence once and require unchanged test context across files; rewrites pair only within the same file and test. Unchanged duplicates and unrelated additions cannot conceal removals. Removed assertions retain their original test names; deleted files use old line numbers. Comments, non-assertion deletions and quoted markers in docs or source files are excluded. `notOnDev` keeps a landed branch landed after a later `dev` commit on its file, names only the file whose branch version never reached `dev`, and counts a file the branch deleted as landed when `dev` deleted it and a later commit re-added it. |
 | `commands/land.test.ts` | Unit (boundary: real temp git repos + bare remote) | `pushToDev`, the one routine every `dev` write goes through: commit built in a throwaway `origin/dev` checkout and pushed as `dev`, the main checkout untouched, local-only `dev` commits never pushed, `dev` moving under the push rebuilt and retried or exhausted, any other refusal handed to the caller's `refused` hook with the throwaway checkout still there, fetch failure, a throwing build; the throwaway checkout gone on every path; `landBackoffMs` schedule. |
