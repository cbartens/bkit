diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 32b1d00fc..3de7fd86a 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -61,7 +61,7 @@ A host with a subscription has a pinned provider and a flag that takes no value
 
 #### Codex sandbox profile for worktrees
 
-Under `sandbox_mode = "workspace-write"`, Codex mounts `<repo>/.git` read-only, which blocks `git worktree add` during `bkit worktrees setup`. To allow feature worktrees while keeping `.git/hooks`, `.codex` and `.agents` protected, add this profile to `~/.codex/config.toml`:
+Under `sandbox_mode = "workspace-write"`, Codex mounts `<repo>/.git` read-only, which blocks `git worktree add` during `bkit worktrees setup`. To allow feature worktrees while keeping `.codex` and `.agents` read-only, add this profile to `~/.codex/config.toml`:
 
 ```toml
 default_permissions = "bkit"
@@ -76,6 +76,8 @@ network.enabled = true
 ```
 
 - Remove legacy `sandbox_mode` and `[sandbox_workspace_write]` from `~/.codex/config.toml` and any other loaded Codex config file, because `sandbox_mode` silently overrides `default_permissions`.
+- Keep `.git/config` writable so Git can record branch tracking config during worktree and push operations.
+- Setting `.git/hooks` read-only blocks direct hook edits but does not stop Git config directives such as `core.hooksPath`, `core.fsmonitor`, `core.sshCommand`, `credential.helper`, or `diff.external` inside `.git/config`. Rely on `bkit-guardrails.cjs` and trusted repositories rather than OS-sandbox isolation for `.git/config`.
 - `bkit check` emits an advisory when `~/.codex/config.toml` sets `sandbox_mode = "workspace-write"` or sets both `sandbox_mode` and `default_permissions`.
 - In Codex Desktop Worktree mode, `.git` inside a managed linked worktree (`~/.codex/worktrees/<id>/<repo>`) is a pointer file targeting `<main>/.git/worktrees/<id>`. Because `<main>/.git` sits outside the linked worktree root, `".git" = "write"` under `":workspace_roots"` alone does not grant write access to `<main>/.git` unless the main repository root is also writable.
 
diff --git a/.bkit/core/engine/checks/after/host-permissions.test.ts b/.bkit/core/engine/checks/after/host-permissions.test.ts
index 274b8cd6c..392c3ec27 100644
--- a/.bkit/core/engine/checks/after/host-permissions.test.ts
+++ b/.bkit/core/engine/checks/after/host-permissions.test.ts
@@ -286,4 +286,19 @@ describe("host-permissions", () => {
 
     expect(detectUserHostSettings()).toEqual([]);
   });
+
+  it("advisory for Codex workspace-write keeps .git/config writable and notes the .git/config caveat", () => {
+    writeUser(
+      "BKIT_CODEX_USER_CONFIG",
+      'approval_policy = "never"\nsandbox_mode = "workspace-write"\n',
+    );
+
+    const findings = detectUserHostSettings();
+    const finding = findings.find((f) => f.detect.includes("sandbox_mode"));
+
+    expect(finding).toBeDefined();
+    expect(finding?.action).toContain('".git" = "write"');
+    expect(finding?.action).not.toContain('".git/config" = "read"');
+    expect(finding?.action).toContain(".git/config");
+  });
 });
diff --git a/.bkit/core/engine/checks/after/host-permissions.ts b/.bkit/core/engine/checks/after/host-permissions.ts
index 002ee03ac..911feac7e 100644
--- a/.bkit/core/engine/checks/after/host-permissions.ts
+++ b/.bkit/core/engine/checks/after/host-permissions.ts
@@ -274,13 +274,13 @@ function alignmentFindings(host: Host, file: string, text: string): PreflightFin
       push(
         "sandbox-override",
         `sandbox_mode = "${sandboxMode}" silently overrides default_permissions = "${defaultPermissions}", so the permission profile does not take effect.`,
-        `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} so default_permissions = "${defaultPermissions}" (for example [permissions.bkit] with extends = ":workspace", ".git" = "write", ".git/hooks" = "read", and network.enabled = true) takes effect. bkit does not write this file.`,
+        `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} so default_permissions = "${defaultPermissions}" (for example [permissions.bkit] with extends = ":workspace", ".git" = "write", ".git/hooks" = "read", and network.enabled = true) takes effect. Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives; rely on bkit guardrails and trusted repos. bkit does not write this file.`,
       );
     } else if (sandboxMode === "workspace-write") {
       push(
         "sandbox-mode",
         `sandbox_mode = "workspace-write" keeps .git read-only, which blocks git worktree add during bkit worktrees setup.`,
-        `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} and add default_permissions = "bkit" with [permissions.bkit] (extends = ":workspace", network.enabled = true) and [permissions.bkit.filesystem.":workspace_roots"] (".git" = "write", ".git/hooks" = "read"). bkit does not write this file.`,
+        `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} and add default_permissions = "bkit" with [permissions.bkit] (extends = ":workspace", network.enabled = true) and [permissions.bkit.filesystem.":workspace_roots"] (".git" = "write", ".git/hooks" = "read"). Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives; rely on bkit guardrails and trusted repos. bkit does not write this file.`,
       );
     }
     return out;
diff --git a/.bkit/core/engine/commands/workflow/runtime.test.ts b/.bkit/core/engine/commands/workflow/runtime.test.ts
index 17d61c472..b36e085f6 100644
--- a/.bkit/core/engine/commands/workflow/runtime.test.ts
+++ b/.bkit/core/engine/commands/workflow/runtime.test.ts
@@ -6,7 +6,7 @@ import * as path from "node:path";
 import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
 
 import { runCommand } from "../lib";
-import { classifyAt, normFlag, runtimeCommand } from "./runtime";
+import { classifyAt, normFlag, resolveFeatureWorktree, runtimeCommand } from "./runtime";
 
 const dirs: string[] = [];
 const tmp = (prefix: string) => {
@@ -232,6 +232,29 @@ describe("bkit runtime detect — the table", () => {
     expect(fromWt.code).toBe(0);
     expect(fromWt.json.worktreePath).toBe(expected);
   });
+
+  it("resolveFeatureWorktree ignores a prunable or replaced linked worktree belonging to another repository", () => {
+    spawnSync(
+      "git",
+      ["-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "--allow-empty", "-m", "i"],
+      { cwd },
+    );
+    const stale = path.join(tmp("bkit-runtime-stale-"), "42-x");
+    spawnSync("git", ["worktree", "add", "-q", "-b", "feat/42-x", stale], { cwd });
+    fs.rmSync(stale, { recursive: true, force: true });
+
+    const fallback = path.join(cwd, ".worktrees", "42-x");
+    expect(resolveFeatureWorktree(cwd, "42-x")).toBe(fallback);
+
+    fs.mkdirSync(stale, { recursive: true });
+    spawnSync("git", ["init", "-q", stale]);
+    spawnSync(
+      "git",
+      ["-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "--allow-empty", "-m", "other"],
+      { cwd: stale },
+    );
+    expect(resolveFeatureWorktree(cwd, "42-x")).toBe(fallback);
+  });
 });
 
 describe("bkit runtime detect — the gh probe", () => {
diff --git a/.bkit/core/engine/commands/workflow/runtime.ts b/.bkit/core/engine/commands/workflow/runtime.ts
index 2de691772..96e1ad43a 100644
--- a/.bkit/core/engine/commands/workflow/runtime.ts
+++ b/.bkit/core/engine/commands/workflow/runtime.ts
@@ -177,22 +177,100 @@ export function detect(cwd: string, root: string, log: (m: string) => void): Run
 
 const realPath = (p: string) => (fs.existsSync(p) ? fs.realpathSync(p) : path.resolve(p));
 
-/** Parse `git worktree list --porcelain` output and return the worktree holding `branch` (attached or mid-rebase), else null. */
-export function parseWorktreeHolding(list: string, branch: string): string | null {
-  let current: string | null = null;
-  for (const line of list.split("\n")) {
-    if (line.startsWith("worktree ")) current = line.slice("worktree ".length);
-    else if (line === `branch refs/heads/${branch}` && current !== null) return current;
-    else if (line === "detached" && current !== null) {
-      const gitDir = git(current, ["rev-parse", "--path-format=absolute", "--git-dir"]);
+interface WorktreeStanza {
+  worktree: string;
+  branch: string | null;
+  detached: boolean;
+  prunable: boolean;
+}
+
+function parseWorktreeStanzas(list: string): WorktreeStanza[] {
+  const stanzas: WorktreeStanza[] = [];
+  let current: WorktreeStanza | null = null;
+  for (const rawLine of list.split("\n")) {
+    const line = rawLine.replace(/\r$/, "");
+    if (line === "") {
+      if (current !== null) {
+        stanzas.push(current);
+        current = null;
+      }
+      continue;
+    }
+    if (line.startsWith("worktree ")) {
+      if (current !== null) stanzas.push(current);
+      current = {
+        worktree: line.slice("worktree ".length),
+        branch: null,
+        detached: false,
+        prunable: false,
+      };
+    } else if (current !== null) {
+      if (line.startsWith("branch ")) current.branch = line.slice("branch ".length);
+      else if (line === "detached") current.detached = true;
+      else if (line === "prunable" || line.startsWith("prunable ")) current.prunable = true;
+    }
+  }
+  if (current !== null) stanzas.push(current);
+  return stanzas;
+}
+
+function linkedWorktreeGitDir(wt: string, rootCommon: string): string | null {
+  if (!fs.existsSync(wt) || fs.lstatSync(wt).isSymbolicLink()) return null;
+  const dotGit = path.join(wt, ".git");
+  if (!fs.existsSync(dotGit) || !fs.lstatSync(dotGit).isFile()) return null;
+  const match = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(dotGit, "utf-8"));
+  if (!match?.[1]) return null;
+  const pointed = path.resolve(wt, match[1].trim());
+  if (!fs.existsSync(pointed)) return null;
+  const commonReal = realPath(rootCommon);
+  const pointedReal = realPath(pointed);
+  if (pointedReal !== commonReal && !pointedReal.startsWith(`${commonReal}${path.sep}`)) {
+    return null;
+  }
+  return pointedReal;
+}
+
+function isRegisteredLinkedWorktree(wt: string, rootCommon: string): boolean {
+  if (linkedWorktreeGitDir(wt, rootCommon) === null) return false;
+  const top = git(wt, ["rev-parse", "--show-toplevel"]);
+  const gitDir = git(wt, ["rev-parse", "--path-format=absolute", "--git-dir"]);
+  const common = git(wt, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+  if (!top || !gitDir || !common) return false;
+  return (
+    realPath(top) === realPath(wt) &&
+    realPath(gitDir) !== realPath(common) &&
+    realPath(common) === realPath(rootCommon)
+  );
+}
+
+/** Parse `git worktree list --porcelain` output and return the live worktree holding `branch` (attached or mid-rebase), else null. */
+export function parseWorktreeHolding(
+  list: string,
+  branch: string,
+  rootCommon?: string,
+): string | null {
+  const ref = `refs/heads/${branch}`;
+  for (const stanza of parseWorktreeStanzas(list)) {
+    if (stanza.prunable) continue;
+    if (stanza.branch === ref) {
+      if (rootCommon !== undefined && !isRegisteredLinkedWorktree(stanza.worktree, rootCommon)) {
+        continue;
+      }
+      return stanza.worktree;
+    }
+    if (stanza.detached) {
+      if (!fs.existsSync(stanza.worktree) || fs.lstatSync(stanza.worktree).isSymbolicLink()) {
+        continue;
+      }
+      if (rootCommon !== undefined && !isRegisteredLinkedWorktree(stanza.worktree, rootCommon)) {
+        continue;
+      }
+      const gitDir = git(stanza.worktree, ["rev-parse", "--path-format=absolute", "--git-dir"]);
       if (gitDir !== null) {
         for (const dir of ["rebase-merge", "rebase-apply"]) {
           const headName = path.join(gitDir, dir, "head-name");
-          if (
-            fs.existsSync(headName) &&
-            fs.readFileSync(headName, "utf-8").trim() === `refs/heads/${branch}`
-          ) {
-            return current;
+          if (fs.existsSync(headName) && fs.readFileSync(headName, "utf-8").trim() === ref) {
+            return stanza.worktree;
           }
         }
       }
@@ -206,10 +284,11 @@ export function parseWorktreeHolding(list: string, branch: string): string | nul
  * `root`), or the default `<root>/.worktrees/<fid>` path when none holds it.
  */
 export function resolveFeatureWorktree(root: string, fid: string, branch = `feat/${fid}`): string {
-  if (git(root, ["rev-parse", "--git-dir"]) !== null) {
+  const rootCommon = git(root, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+  if (rootCommon !== null) {
     const result = runGit(root, ["worktree", "list", "--porcelain"]);
     if (result.ok) {
-      const holder = parseWorktreeHolding(result.stdout, branch);
+      const holder = parseWorktreeHolding(result.stdout, branch, rootCommon);
       if (holder !== null && realPath(holder) !== realPath(root)) return holder;
     }
   }
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 3c9496394..dedb94d39 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -1064,6 +1064,73 @@ describe("bkit workflows fail", () => {
     expect(rebaseInProgress(wtGitDir)).toBe(false);
   });
 
+  it("failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main", async () => {
+    const cwd = repo();
+    write(
+      cwd,
+      `${REL}/status.jsonl`,
+      jsonl([{ type: "workflow-started", workflow: "design", at: "2026-10-01T00:00:00Z" }]),
+    );
+    git(cwd, "add", "-A");
+    git(cwd, "commit", "-qm", "seed status on dev");
+
+    const parent = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wf-host-")));
+    dirs.push(parent);
+    const wt = path.join(parent, FID);
+    git(cwd, "worktree", "add", "-q", "-b", `feat/${FID}`, wt);
+    write(
+      wt,
+      `${REL}/status.jsonl`,
+      jsonl([
+        { type: "workflow-started", workflow: "design", at: "2026-10-01T00:00:00Z" },
+        { type: "workflow-started", workflow: "build", at: "2026-10-02T00:00:00Z" },
+      ]),
+    );
+
+    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
+    expect(r.code, r.err).toBe(0);
+    expect(r.json.row).toMatchObject({ type: "workflow-failed", workflow: "build" });
+
+    const wtRows = rows(path.join(wt, REL, "status.jsonl"));
+    expect(wtRows).toContainEqual(
+      expect.objectContaining({ type: "workflow-failed", workflow: "build" }),
+    );
+    const mainRows = rows(path.join(cwd, REL, "status.jsonl"));
+    expect(mainRows.some((row) => row.type === "workflow-failed")).toBe(false);
+    expect(git(cwd, "status", "--porcelain")).toBe("");
+  });
+
+  it("failState does not abort a rebase in an unrelated repository at a stale worktree path", async () => {
+    const cwd = repo();
+    const parent = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wf-stale-")));
+    dirs.push(parent);
+    const stale = path.join(parent, FID);
+    git(cwd, "worktree", "add", "-q", "-b", `feat/${FID}`, stale);
+    fs.rmSync(stale, { recursive: true, force: true });
+
+    fs.mkdirSync(stale, { recursive: true });
+    git(stale, "init", "-q", "-b", "main");
+    write(stale, "x.txt", "base\n");
+    git(stale, "add", "x.txt");
+    git(stale, "commit", "-qm", "base");
+    git(stale, "checkout", "-q", "-b", "other");
+    write(stale, "x.txt", "ours\n");
+    git(stale, "commit", "-qam", "ours");
+    git(stale, "checkout", "-q", "main");
+    write(stale, "x.txt", "theirs\n");
+    git(stale, "commit", "-qam", "theirs");
+    git(stale, "checkout", "-q", "other");
+    git(stale, "rebase", "main");
+
+    const unrelatedGitDir = git(stale, "rev-parse", "--absolute-git-dir");
+    expect(rebaseInProgress(unrelatedGitDir)).toBe(true);
+
+    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
+    expect(r.code, r.err).toBe(0);
+    expect(r.json.rebaseAborted).toBe(false);
+    expect(rebaseInProgress(unrelatedGitDir)).toBe(true);
+  });
+
   it("aborts a merge left in progress (ship Step 4's hand-resolution state)", async () => {
     const cwd = repo();
     git(cwd, "checkout", "-q", "-b", "other");
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index c99ebd14f..8c11fa7ab 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -322,13 +322,16 @@ function failState(ctx: RunContext, workflow: string, fid: string) {
   const root = repoRoot(ctx.cwd);
   const month = resolveMonth(root, fid, str(ctx.flags.month) || undefined);
   const file = str(ctx.flags.file) || undefined;
-  const status = file
-    ? path.resolve(ctx.cwd, file)
-    : statusLocation({ cwd: ctx.cwd, workflow, fid, month }).path;
-
   // The run's own tree: the feature worktree when there is one, else this checkout.
   // Never the main checkout behind a worktree, where a rebase would be a human's.
   const worktree = resolveFeatureWorktree(root, fid);
+  const worktreeStatus = path.join(worktree, statusRelPath(month, fid));
+  const status = file
+    ? path.resolve(ctx.cwd, file)
+    : workflow !== "ship" && fs.existsSync(worktreeStatus)
+      ? worktreeStatus
+      : statusLocation({ cwd: ctx.cwd, workflow, fid, month }).path;
+
   const tree = fs.existsSync(worktree)
     ? worktree
     : (git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root);
diff --git a/.bkit/core/engine/commands/workflow/worktrees.test.ts b/.bkit/core/engine/commands/workflow/worktrees.test.ts
index 5b562e8f4..8bb6080dc 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.test.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.test.ts
@@ -14,6 +14,7 @@ import { COMMANDS } from "../registry";
 import { newRecord, writeParkedCommits, writeRecord } from "./ledgers";
 import {
   addAllButCopied,
+  EXIT_REBASE_CONFLICT,
   EXIT_REFUSED,
   EXIT_WORKTREE_ADD,
   ownershipMarker,
@@ -1716,4 +1717,80 @@ describe("bkit worktrees setup — detached-HEAD linked worktree and read-only .
       fs.chmodSync(gitDir, 0o755);
     }
   });
+
+  it("setup does not hijack a clean detached linked worktree inside .worktrees for another feature", async () => {
+    const cwd = repo("dev");
+    git(cwd, "branch", `feat/${FID}`);
+    const otherWt = worktreeDir(cwd, "99-other");
+    git(cwd, "worktree", "add", "-q", "--detach", otherWt, "HEAD");
+
+    const r = await setup(otherWt, "build", "--worktrees");
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({
+      mode: "created",
+      branch: `feat/${FID}`,
+      worktreePath: worktreeDir(cwd, FID),
+    });
+    expect(git(otherWt, "branch", "--show-current")).toBe("");
+    expect(fs.existsSync(worktreeDir(cwd, FID))).toBe(true);
+  });
+
+  it("setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED", async () => {
+    const cwd = repo("dev");
+    fs.writeFileSync(path.join(cwd, "a.txt"), "base\n");
+    git(cwd, "add", "a.txt");
+    git(cwd, "commit", "-qm", "base");
+    const wt = linked(cwd, FID);
+    fs.writeFileSync(path.join(wt, "a.txt"), "ours\n");
+    git(wt, "commit", "-qam", "ours");
+    fs.writeFileSync(path.join(cwd, "a.txt"), "theirs\n");
+    git(cwd, "commit", "-qam", "theirs");
+    git(wt, "rebase", "dev");
+
+    const r = await setup(wt, "build", "--worktrees");
+    expect(r.code).toBe(EXIT_REBASE_CONFLICT);
+    expect(r.json).toMatchObject({
+      mode: "resumed",
+      rebaseConflict: true,
+      worktreePath: wt,
+    });
+  });
+
+  it("setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees", async () => {
+    const cwd = repo("dev");
+    const origin = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wt-origin-")));
+    dirs.push(origin);
+    git(origin, "init", "-q", "--bare");
+    git(cwd, "remote", "add", "origin", origin);
+    git(cwd, "push", "-q", "-u", "origin", "dev");
+    const wt = hostWorktree(cwd, FID);
+
+    const r = await setup(cwd, "build", "--worktrees");
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({
+      mode: "resumed",
+      branch: `feat/${FID}`,
+      worktreePath: wt,
+    });
+    expect(fs.existsSync(worktreeDir(cwd, FID))).toBe(false);
+  });
+
+  it("addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation", async () => {
+    const cwd = repo("dev");
+    git(cwd, "branch", `feat/${FID}`);
+    const gitDir = path.join(cwd, ".git");
+    fs.chmodSync(gitDir, 0o555);
+    try {
+      const r = await setup(cwd, "build", "--worktrees");
+      expect(r.code).toBe(EXIT_WORKTREE_ADD);
+      expect(r.err).toContain('".git" = "write"');
+      expect(r.err).not.toContain('".git/config" = "read"');
+      expect(r.err).toContain(".git/config");
+      expect(r.err).not.toMatch(
+        /\.git\/hooks[^.\n]*(?:isolated|protected|prevents?.*escape|sandboxed)/i,
+      );
+    } finally {
+      fs.chmodSync(gitDir, 0o755);
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/worktrees.ts b/.bkit/core/engine/commands/workflow/worktrees.ts
index d39a341d7..fdb8c21de 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.ts
@@ -416,6 +416,7 @@ const CODEX_WORKTREE_GUIDANCE = [
   '[permissions.bkit.filesystem.":workspace_roots"]',
   '".git" = "write"',
   '".git/hooks" = "read"',
+  "Note: `.git/config` stays writable so Git can update branch tracking config, so setting `.git/hooks` read-only does not stop Git config directives (such as `core.hooksPath` or `core.fsmonitor`). Rely on bkit guardrails and trusted repos for `.git/config`.",
 ].join("\n");
 
 function isReadOnlyGitError(stderr: string): boolean {
@@ -2105,13 +2106,22 @@ export const worktreesCommand: CommandSpec = {
           f.detect === true
             ? detect(ctx.cwd, root, ctx.log).runtimeWorktrees
             : f.worktrees === true;
-        const detachedLinked =
+        const candidateDetached =
+          worktrees &&
           (workflow === "design" || workflow === "plan" || workflow === "build") &&
           inLinkedWorktree(ctx.cwd) &&
           session === "";
+        const checkout = candidateDetached ? sessionCheckout(ctx.cwd) : "";
+        const relToWorktrees = candidateDetached
+          ? path.relative(real(path.join(root, ".worktrees")), real(checkout))
+          : "";
+        const outsideWorktrees =
+          relToWorktrees === ".." ||
+          relToWorktrees.startsWith(`..${path.sep}`) ||
+          path.isAbsolute(relToWorktrees);
+        const detachedLinked = candidateDetached && outsideWorktrees && !rebaseInProgress(checkout);
         let adoptDetached = false;
-        if (detachedLinked) {
-          const checkout = sessionCheckout(ctx.cwd);
+        if (detachedLinked && worktreeHolding(root, target) === null) {
           const dirty = runGit(checkout, ["status", "--porcelain"]);
           if (!dirty.ok || dirty.stdout.trim() !== "") {
             throw new CommandError(
@@ -2119,9 +2129,7 @@ export const worktreesCommand: CommandSpec = {
               "adopt mode: detached-HEAD linked worktree has uncommitted changes — commit, stash, or discard them first",
             );
           }
-          if (worktreeHolding(root, target) === null) {
-            adoptDetached = true;
-          }
+          adoptDetached = true;
         }
         const mint = worktrees && session !== target && !adoptDetached;
         if (
@@ -2135,7 +2143,7 @@ export const worktreesCommand: CommandSpec = {
             `refusing to run ${workflow} in place in the main checkout on ${target}: its abort and pause handover commits every uncommitted file there. Switch the main checkout off ${target}, or run from the feature's worktree.`,
           );
         }
-        const wtDir = worktreeDir(root, fid);
+        let wtDir = worktreeDir(root, fid);
         let mode: "created" | "resumed" | "adopted" = "adopted";
         if (mint) {
           const full = await ensureDiskSpace({
@@ -2145,6 +2153,7 @@ export const worktreesCommand: CommandSpec = {
           });
           if (full !== null) throw new CommandError(EXIT_DISK_FULL, full);
           runGit(root, ["worktree", "prune"]);
+          wtDir = resolveFeatureWorktree(root, fid, target);
           if (fs.existsSync(wtDir)) {
             // A plain directory there would resolve to the main checkout's repo,
             // and the rebase below would rewrite the main checkout's branch.
@@ -2361,6 +2370,7 @@ export const worktreesCommand: CommandSpec = {
               fs.mkdirSync(logDir, { recursive: true });
               fs.appendFileSync(path.join(logDir, "rebase-resolve-log.md"), note);
             }
+            fs.mkdirSync(path.dirname(sentinelPath), { recursive: true });
             fs.writeFileSync(sentinelPath, "");
             ctx.log(
               `rebase onto ${failure.onto} failed in ${wt}: ${failure.detail.split("\n")[0]}`,
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 90a866bed..b08e117d4 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -61,7 +61,7 @@ A host with a subscription has a pinned provider and a flag that takes no value
 
 #### Codex sandbox profile for worktrees
 
-Under `sandbox_mode = "workspace-write"`, Codex mounts `<repo>/.git` read-only, which blocks `git worktree add` during `bkit worktrees setup`. To allow feature worktrees while keeping `.git/hooks`, `.codex` and `.agents` protected, add this profile to `~/.codex/config.toml`:
+Under `sandbox_mode = "workspace-write"`, Codex mounts `<repo>/.git` read-only, which blocks `git worktree add` during `bkit worktrees setup`. To allow feature worktrees while keeping `.codex` and `.agents` read-only, add this profile to `~/.codex/config.toml`:
 
 ```toml
 default_permissions = "bkit"
@@ -76,6 +76,8 @@ network.enabled = true
 ```
 
 - Remove legacy `sandbox_mode` and `[sandbox_workspace_write]` from `~/.codex/config.toml` and any other loaded Codex config file, because `sandbox_mode` silently overrides `default_permissions`.
+- Keep `.git/config` writable so Git can record branch tracking config during worktree and push operations.
+- Setting `.git/hooks` read-only blocks direct hook edits but does not stop Git config directives such as `core.hooksPath`, `core.fsmonitor`, `core.sshCommand`, `credential.helper`, or `diff.external` inside `.git/config`. Rely on `bkit-guardrails.cjs` and trusted repositories rather than OS-sandbox isolation for `.git/config`.
 - `bkit check` emits an advisory when `~/.codex/config.toml` sets `sandbox_mode = "workspace-write"` or sets both `sandbox_mode` and `default_permissions`.
 - In Codex Desktop Worktree mode, `.git` inside a managed linked worktree (`~/.codex/worktrees/<id>/<repo>`) is a pointer file targeting `<main>/.git/worktrees/<id>`. Because `<main>/.git` sits outside the linked worktree root, `".git" = "write"` under `":workspace_roots"` alone does not grant write access to `<main>/.git` unless the main repository root is also writable.
 
diff --git a/.bkit/version b/.bkit/version
index 8ee12ba9a..37dd300bd 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,7 +208,7 @@
     ".bkit/comparison.md": "149345a19264864aa9b214f72591bfefba730d3d1ef2745a70354032a16e43ac",
     ".bkit/install.md": "03111b13ce5931717f85be756d4882dd9cc417fc529d4dbdc20c850ebedefde4",
     ".bkit/jsonl.md": "cbe1dd2ad68910ef2bb9ca9b090ee2fd3678720125b96c1574aea75d872d95a0",
-    ".bkit/providers.md": "74f04c63c0cb380bd5407e6f4f9cc978bd47e53223321aef544c250ef7191c8f",
+    ".bkit/providers.md": "96e606047eba2c89c77a3d5543c9223f294410c0d2bad964d79d9a6e96898ee8",
     ".bkit/prompts.md": "e2ed4c51ea16b2665ca77b1890420ad8251f0e842cdde0ff123029bc877c7e0d",
     ".bkit/trackers.md": "fc5e4dfd2328c855ee14f9608c7f09110accd4308fbf4ed8139ccab8f5922ee4",
     ".bkit/workflows.md": "84cd7545b8c9834394b9c3593cb23e2eb88b508ba2210baaf82ae01e952ecc63",
diff --git a/DETAILS.md b/DETAILS.md
index 862b4f6e4..befe12256 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2617 symbols · 63 files"]
+    n_bkit_core_engine_commands["commands<br/>2624 symbols · 63 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>281 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -357,7 +357,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|602| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|604| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|500| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|200| n_bkit_core_engine_shared
diff --git a/dist/checks/after/host-permissions.js b/dist/checks/after/host-permissions.js
index e3e63a44b..72f6994ec 100644
--- a/dist/checks/after/host-permissions.js
+++ b/dist/checks/after/host-permissions.js
@@ -247,10 +247,10 @@ function alignmentFindings(host, file, text) {
         const sandboxMode = codexValue(top, "sandbox_mode");
         const defaultPermissions = codexValue(top, "default_permissions");
         if (sandboxMode !== null && defaultPermissions !== null) {
-            push("sandbox-override", `sandbox_mode = "${sandboxMode}" silently overrides default_permissions = "${defaultPermissions}", so the permission profile does not take effect.`, `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} so default_permissions = "${defaultPermissions}" (for example [permissions.bkit] with extends = ":workspace", ".git" = "write", ".git/hooks" = "read", and network.enabled = true) takes effect. bkit does not write this file.`);
+            push("sandbox-override", `sandbox_mode = "${sandboxMode}" silently overrides default_permissions = "${defaultPermissions}", so the permission profile does not take effect.`, `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} so default_permissions = "${defaultPermissions}" (for example [permissions.bkit] with extends = ":workspace", ".git" = "write", ".git/hooks" = "read", and network.enabled = true) takes effect. Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives; rely on bkit guardrails and trusted repos. bkit does not write this file.`);
         }
         else if (sandboxMode === "workspace-write") {
-            push("sandbox-mode", `sandbox_mode = "workspace-write" keeps .git read-only, which blocks git worktree add during bkit worktrees setup.`, `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} and add default_permissions = "bkit" with [permissions.bkit] (extends = ":workspace", network.enabled = true) and [permissions.bkit.filesystem.":workspace_roots"] (".git" = "write", ".git/hooks" = "read"). bkit does not write this file.`);
+            push("sandbox-mode", `sandbox_mode = "workspace-write" keeps .git read-only, which blocks git worktree add during bkit worktrees setup.`, `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} and add default_permissions = "bkit" with [permissions.bkit] (extends = ":workspace", network.enabled = true) and [permissions.bkit.filesystem.":workspace_roots"] (".git" = "write", ".git/hooks" = "read"). Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives; rely on bkit guardrails and trusted repos. bkit does not write this file.`);
         }
         return out;
     }
diff --git a/dist/commands/workflow/runtime.js b/dist/commands/workflow/runtime.js
index 1d228289b..14f8a1542 100644
--- a/dist/commands/workflow/runtime.js
+++ b/dist/commands/workflow/runtime.js
@@ -141,22 +141,97 @@ export function detect(cwd, root, log) {
     };
 }
 const realPath = (p) => (fs.existsSync(p) ? fs.realpathSync(p) : path.resolve(p));
-/** Parse `git worktree list --porcelain` output and return the worktree holding `branch` (attached or mid-rebase), else null. */
-export function parseWorktreeHolding(list, branch) {
+function parseWorktreeStanzas(list) {
+    const stanzas = [];
     let current = null;
-    for (const line of list.split("\n")) {
-        if (line.startsWith("worktree "))
-            current = line.slice("worktree ".length);
-        else if (line === `branch refs/heads/${branch}` && current !== null)
-            return current;
-        else if (line === "detached" && current !== null) {
-            const gitDir = git(current, ["rev-parse", "--path-format=absolute", "--git-dir"]);
+    for (const rawLine of list.split("\n")) {
+        const line = rawLine.replace(/\r$/, "");
+        if (line === "") {
+            if (current !== null) {
+                stanzas.push(current);
+                current = null;
+            }
+            continue;
+        }
+        if (line.startsWith("worktree ")) {
+            if (current !== null)
+                stanzas.push(current);
+            current = {
+                worktree: line.slice("worktree ".length),
+                branch: null,
+                detached: false,
+                prunable: false,
+            };
+        }
+        else if (current !== null) {
+            if (line.startsWith("branch "))
+                current.branch = line.slice("branch ".length);
+            else if (line === "detached")
+                current.detached = true;
+            else if (line === "prunable" || line.startsWith("prunable "))
+                current.prunable = true;
+        }
+    }
+    if (current !== null)
+        stanzas.push(current);
+    return stanzas;
+}
+function linkedWorktreeGitDir(wt, rootCommon) {
+    if (!fs.existsSync(wt) || fs.lstatSync(wt).isSymbolicLink())
+        return null;
+    const dotGit = path.join(wt, ".git");
+    if (!fs.existsSync(dotGit) || !fs.lstatSync(dotGit).isFile())
+        return null;
+    const match = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(dotGit, "utf-8"));
+    if (!match?.[1])
+        return null;
+    const pointed = path.resolve(wt, match[1].trim());
+    if (!fs.existsSync(pointed))
+        return null;
+    const commonReal = realPath(rootCommon);
+    const pointedReal = realPath(pointed);
+    if (pointedReal !== commonReal && !pointedReal.startsWith(`${commonReal}${path.sep}`)) {
+        return null;
+    }
+    return pointedReal;
+}
+function isRegisteredLinkedWorktree(wt, rootCommon) {
+    if (linkedWorktreeGitDir(wt, rootCommon) === null)
+        return false;
+    const top = git(wt, ["rev-parse", "--show-toplevel"]);
+    const gitDir = git(wt, ["rev-parse", "--path-format=absolute", "--git-dir"]);
+    const common = git(wt, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+    if (!top || !gitDir || !common)
+        return false;
+    return (realPath(top) === realPath(wt) &&
+        realPath(gitDir) !== realPath(common) &&
+        realPath(common) === realPath(rootCommon));
+}
+/** Parse `git worktree list --porcelain` output and return the live worktree holding `branch` (attached or mid-rebase), else null. */
+export function parseWorktreeHolding(list, branch, rootCommon) {
+    const ref = `refs/heads/${branch}`;
+    for (const stanza of parseWorktreeStanzas(list)) {
+        if (stanza.prunable)
+            continue;
+        if (stanza.branch === ref) {
+            if (rootCommon !== undefined && !isRegisteredLinkedWorktree(stanza.worktree, rootCommon)) {
+                continue;
+            }
+            return stanza.worktree;
+        }
+        if (stanza.detached) {
+            if (!fs.existsSync(stanza.worktree) || fs.lstatSync(stanza.worktree).isSymbolicLink()) {
+                continue;
+            }
+            if (rootCommon !== undefined && !isRegisteredLinkedWorktree(stanza.worktree, rootCommon)) {
+                continue;
+            }
+            const gitDir = git(stanza.worktree, ["rev-parse", "--path-format=absolute", "--git-dir"]);
             if (gitDir !== null) {
                 for (const dir of ["rebase-merge", "rebase-apply"]) {
                     const headName = path.join(gitDir, dir, "head-name");
-                    if (fs.existsSync(headName) &&
-                        fs.readFileSync(headName, "utf-8").trim() === `refs/heads/${branch}`) {
-                        return current;
+                    if (fs.existsSync(headName) && fs.readFileSync(headName, "utf-8").trim() === ref) {
+                        return stanza.worktree;
                     }
                 }
             }
@@ -169,10 +244,11 @@ export function parseWorktreeHolding(list, branch) {
  * `root`), or the default `<root>/.worktrees/<fid>` path when none holds it.
  */
 export function resolveFeatureWorktree(root, fid, branch = `feat/${fid}`) {
-    if (git(root, ["rev-parse", "--git-dir"]) !== null) {
+    const rootCommon = git(root, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+    if (rootCommon !== null) {
         const result = runGit(root, ["worktree", "list", "--porcelain"]);
         if (result.ok) {
-            const holder = parseWorktreeHolding(result.stdout, branch);
+            const holder = parseWorktreeHolding(result.stdout, branch, rootCommon);
             if (holder !== null && realPath(holder) !== realPath(root))
                 return holder;
         }
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 811e83177..4a603f4d6 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -154,12 +154,15 @@ function failState(ctx, workflow, fid) {
     const root = repoRoot(ctx.cwd);
     const month = resolveMonth(root, fid, str(ctx.flags.month) || undefined);
     const file = str(ctx.flags.file) || undefined;
-    const status = file
-        ? path.resolve(ctx.cwd, file)
-        : statusLocation({ cwd: ctx.cwd, workflow, fid, month }).path;
     // The run's own tree: the feature worktree when there is one, else this checkout.
     // Never the main checkout behind a worktree, where a rebase would be a human's.
     const worktree = resolveFeatureWorktree(root, fid);
+    const worktreeStatus = path.join(worktree, statusRelPath(month, fid));
+    const status = file
+        ? path.resolve(ctx.cwd, file)
+        : workflow !== "ship" && fs.existsSync(worktreeStatus)
+            ? worktreeStatus
+            : statusLocation({ cwd: ctx.cwd, workflow, fid, month }).path;
     const tree = fs.existsSync(worktree)
         ? worktree
         : (git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root);
diff --git a/dist/commands/workflow/worktrees.js b/dist/commands/workflow/worktrees.js
index 3b45a395b..76ffc47d6 100644
--- a/dist/commands/workflow/worktrees.js
+++ b/dist/commands/workflow/worktrees.js
@@ -325,6 +325,7 @@ const CODEX_WORKTREE_GUIDANCE = [
     '[permissions.bkit.filesystem.":workspace_roots"]',
     '".git" = "write"',
     '".git/hooks" = "read"',
+    "Note: `.git/config` stays writable so Git can update branch tracking config, so setting `.git/hooks` read-only does not stop Git config directives (such as `core.hooksPath` or `core.fsmonitor`). Rely on bkit guardrails and trusted repos for `.git/config`.",
 ].join("\n");
 function isReadOnlyGitError(stderr) {
     return (/\.git\b/i.test(stderr) &&
@@ -1802,19 +1803,25 @@ export const worktreesCommand = {
                 const worktrees = f.detect === true
                     ? detect(ctx.cwd, root, ctx.log).runtimeWorktrees
                     : f.worktrees === true;
-                const detachedLinked = (workflow === "design" || workflow === "plan" || workflow === "build") &&
+                const candidateDetached = worktrees &&
+                    (workflow === "design" || workflow === "plan" || workflow === "build") &&
                     inLinkedWorktree(ctx.cwd) &&
                     session === "";
+                const checkout = candidateDetached ? sessionCheckout(ctx.cwd) : "";
+                const relToWorktrees = candidateDetached
+                    ? path.relative(real(path.join(root, ".worktrees")), real(checkout))
+                    : "";
+                const outsideWorktrees = relToWorktrees === ".." ||
+                    relToWorktrees.startsWith(`..${path.sep}`) ||
+                    path.isAbsolute(relToWorktrees);
+                const detachedLinked = candidateDetached && outsideWorktrees && !rebaseInProgress(checkout);
                 let adoptDetached = false;
-                if (detachedLinked) {
-                    const checkout = sessionCheckout(ctx.cwd);
+                if (detachedLinked && worktreeHolding(root, target) === null) {
                     const dirty = runGit(checkout, ["status", "--porcelain"]);
                     if (!dirty.ok || dirty.stdout.trim() !== "") {
                         throw new CommandError(EXIT_REFUSED, "adopt mode: detached-HEAD linked worktree has uncommitted changes — commit, stash, or discard them first");
                     }
-                    if (worktreeHolding(root, target) === null) {
-                        adoptDetached = true;
-                    }
+                    adoptDetached = true;
                 }
                 const mint = worktrees && session !== target && !adoptDetached;
                 if (worktrees &&
@@ -1823,7 +1830,7 @@ export const worktreesCommand = {
                     !inLinkedWorktree(ctx.cwd)) {
                     throw new CommandError(EXIT_REFUSED, `refusing to run ${workflow} in place in the main checkout on ${target}: its abort and pause handover commits every uncommitted file there. Switch the main checkout off ${target}, or run from the feature's worktree.`);
                 }
-                const wtDir = worktreeDir(root, fid);
+                let wtDir = worktreeDir(root, fid);
                 let mode = "adopted";
                 if (mint) {
                     const full = await ensureDiskSpace({
@@ -1834,6 +1841,7 @@ export const worktreesCommand = {
                     if (full !== null)
                         throw new CommandError(EXIT_DISK_FULL, full);
                     runGit(root, ["worktree", "prune"]);
+                    wtDir = resolveFeatureWorktree(root, fid, target);
                     if (fs.existsSync(wtDir)) {
                         // A plain directory there would resolve to the main checkout's repo,
                         // and the rebase below would rewrite the main checkout's branch.
@@ -2015,6 +2023,7 @@ export const worktreesCommand = {
                             fs.mkdirSync(logDir, { recursive: true });
                             fs.appendFileSync(path.join(logDir, "rebase-resolve-log.md"), note);
                         }
+                        fs.mkdirSync(path.dirname(sentinelPath), { recursive: true });
                         fs.writeFileSync(sentinelPath, "");
                         ctx.log(`rebase onto ${failure.onto} failed in ${wt}: ${failure.detail.split("\n")[0]}`);
                         rebaseConflict = failure.conflict;
diff --git a/docs/capabilities.md b/docs/capabilities.md
index e4b32c2da..e74a17d7f 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -95,10 +95,10 @@ Not scanned; run the rollup with `--reachability`.

<!-- prettier-ignore -->
 | File | Evaluates at import | Downstream files | of which tests |
 | --- | --- | --- | --- |
 | `.bkit/core/engine/shared/text.ts` | `Symbol` | 252 | 156 |
-| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 233 | 145 |
-| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 233 | 145 |
-| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 233 | 145 |
-| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 233 | 145 |
+| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 229 | 143 |
+| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 229 | 143 |
+| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 229 | 143 |
+| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 229 | 143 |
 
 1 further file nothing imports, though an entrypoint is supposed to do work when it loads. In the JSON report only.
 
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2617 symbols · 63 files"]
+    n_bkit_core_engine_commands["commands<br/>2624 symbols · 63 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>281 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -134,7 +134,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|602| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|604| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|500| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|200| n_bkit_core_engine_shared
@@ -301,7 +301,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>64 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runs["runs<br/>114 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_runtime["runtime<br/>20 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_runtime["runtime<br/>28 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_status["status<br/>44 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_base["step-base<br/>8 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_table["step-table<br/>21 symbols · 1 files"]
@@ -315,7 +315,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>91 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_workflows["workflows<br/>118 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>94 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>93 symbols · 1 files"]
       end
     end
     subgraph gn_bkit_core_engine_install[".bkit/core/engine/install"]
@@ -360,7 +360,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|84| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|82| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|59| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_worktrees -->|58| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_worktrees -->|56| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_prs -->|52| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|46| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_issues -->|42| n_bkit_core_engine_commands_workflow_tracker
@@ -375,9 +375,9 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_status -->|33| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tests_base -->|33| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_commands_workflow_tracker
-  n_bkit_core_engine_commands_workflow_branches -->|32| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_issues -->|32| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|31| n_bkit_core_engine_commands_workflow_status
+  n_bkit_core_engine_commands_workflow_branches -->|30| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_runs -->|30| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_counters -->|28| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_counters -->|28| n_bkit_core_engine_ledgers_status
@@ -422,6 +422,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|17| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_counters -->|17| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_run_facts -->|17| n_bkit_core_engine_shared_chats
+  n_bkit_core_engine_commands_workflow_runtime -->|17| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_ledgers_journal -->|17| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_land -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_run_facts -->|16| n_bkit_core_engine_ledgers_telemetry
@@ -497,7 +498,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_review_findings -->|10| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_runs -->|10| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_commands_workflow_runs -->|10| n_bkit_core_engine_commands_workflow_tracker
-  n_bkit_core_engine_commands_workflow_runtime -->|10| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_summary -->|10| n_bkit_core_engine_commands_workflow_summary_findings
   n_bkit_core_engine_commands_workflow_tasks -->|10| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_workflows -->|10| n_bkit_core_engine_checks_status_holes
@@ -522,7 +522,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_tracker -->|9| n_bkit_core_engine_commands_workflow_fids
-  n_bkit_core_engine_commands_workflow_workflows -->|9| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_install_modules_antigravity -->|9| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_install_modules_claude -->|9| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_install_modules_codex -->|9| n_bkit_core_engine_shared_package_roots
@@ -586,6 +585,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_summary -->|7| n_bkit_core_engine_commands_workflow_plans
   n_bkit_core_engine_commands_workflow_tests -->|7| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_tests -->|7| n_bkit_core_engine_shared_settings
+  n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_summary
   n_bkit_core_engine_commands_workflow_worktrees -->|7| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_install_modules_codex -->|7| n_bkit_core_engine_render_hosts
@@ -594,7 +594,6 @@ flowchart LR
   n_bkit_core_engine_install_network_allowlist -->|7| n_bkit_core_engine_install_cloud_env
   n_bkit_core_engine_commands_workflow_completeness -->|7| n_bkit_core_engine_checks_status_holes
   n_bkit_core_engine_commands_workflow_decisions -->|7| n_bkit_core_engine_commands_workflow_step_table
-  n_bkit_core_engine_commands_workflow_runtime -->|7| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_checks_before_files -->|6| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_checks_before_repo -->|6| n_bkit_core_engine_shared_json
   n_bkit_core_engine_checks_tips_index -->|6| n_bkit_core_engine_commands_lib
@@ -853,18 +852,18 @@ flowchart LR
   linkStyle 91 stroke:#59636e,stroke-width:6px
   linkStyle 92 stroke:#59636e,stroke-width:6px
   linkStyle 93 stroke:#59636e,stroke-width:6px
-  linkStyle 94 stroke:#59636e,stroke-width:6px
-  linkStyle 95 stroke:#59636e,stroke-width:6px
-  linkStyle 96 stroke:#59636e,stroke-width:6px
-  linkStyle 97 stroke:#59636e,stroke-width:6px
-  linkStyle 98 stroke:#59636e,stroke-width:6px
-  linkStyle 99 stroke:#59636e,stroke-width:6px
-  linkStyle 100 stroke:#59636e,stroke-width:6px
-  linkStyle 101 stroke:#59636e,stroke-width:6px
-  linkStyle 102 stroke:#59636e,stroke-width:6px
-  linkStyle 103 stroke:#59636e,stroke-width:6px
-  linkStyle 104 stroke:#59636e,stroke-width:6px
-  linkStyle 105 stroke:#59636e,stroke-width:6px
+  linkStyle 94 stroke:#59636eb3,stroke-width:3px
+  linkStyle 95 stroke:#59636eb3,stroke-width:3px
+  linkStyle 96 stroke:#59636eb3,stroke-width:3px
+  linkStyle 97 stroke:#59636eb3,stroke-width:3px
+  linkStyle 98 stroke:#59636eb3,stroke-width:3px
+  linkStyle 99 stroke:#59636eb3,stroke-width:3px
+  linkStyle 100 stroke:#59636eb3,stroke-width:3px
+  linkStyle 101 stroke:#59636eb3,stroke-width:3px
+  linkStyle 102 stroke:#59636eb3,stroke-width:3px
+  linkStyle 103 stroke:#59636eb3,stroke-width:3px
+  linkStyle 104 stroke:#59636eb3,stroke-width:3px
+  linkStyle 105 stroke:#59636eb3,stroke-width:3px
   linkStyle 106 stroke:#59636eb3,stroke-width:3px
   linkStyle 107 stroke:#59636eb3,stroke-width:3px
   linkStyle 108 stroke:#59636eb3,stroke-width:3px
@@ -947,56 +946,56 @@ flowchart LR
   linkStyle 185 stroke:#59636eb3,stroke-width:3px
   linkStyle 186 stroke:#59636eb3,stroke-width:3px
   linkStyle 187 stroke:#59636eb3,stroke-width:3px
-  linkStyle 188 stroke:#59636e80,stroke-width:2px
-  linkStyle 189 stroke:#59636e80,stroke-width:2px
-  linkStyle 190 stroke:#59636e80,stroke-width:2px
-  linkStyle 191 stroke:#59636e80,stroke-width:2px
-  linkStyle 192 stroke:#59636e80,stroke-width:2px
-  linkStyle 193 stroke:#59636e80,stroke-width:2px
-  linkStyle 194 stroke:#59636e80,stroke-width:2px
-  linkStyle 195 stroke:#59636e80,stroke-width:2px
-  linkStyle 196 stroke:#59636e80,stroke-width:2px
-  linkStyle 197 stroke:#59636e80,stroke-width:2px
-  linkStyle 198 stroke:#59636e80,stroke-width:2px
-  linkStyle 199 stroke:#59636e80,stroke-width:2px
-  linkStyle 200 stroke:#59636e80,stroke-width:2px
-  linkStyle 201 stroke:#59636e80,stroke-width:2px
-  linkStyle 202 stroke:#59636e80,stroke-width:2px
-  linkStyle 203 stroke:#59636e80,stroke-width:2px
-  linkStyle 204 stroke:#59636e80,stroke-width:2px
-  linkStyle 205 stroke:#59636e80,stroke-width:2px
-  linkStyle 206 stroke:#59636e80,stroke-width:2px
-  linkStyle 207 stroke:#59636e80,stroke-width:2px
-  linkStyle 208 stroke:#59636e80,stroke-width:2px
-  linkStyle 209 stroke:#59636e80,stroke-width:2px
-  linkStyle 210 stroke:#59636e80,stroke-width:2px
-  linkStyle 211 stroke:#59636e80,stroke-width:2px
-  linkStyle 212 stroke:#59636e80,stroke-width:2px
-  linkStyle 213 stroke:#59636e80,stroke-width:2px
-  linkStyle 214 stroke:#59636e80,stroke-width:2px
-  linkStyle 215 stroke:#59636e80,stroke-width:2px
-  linkStyle 216 stroke:#59636e80,stroke-width:2px
-  linkStyle 217 stroke:#59636e80,stroke-width:2px
-  linkStyle 218 stroke:#59636e80,stroke-width:2px
-  linkStyle 219 stroke:#59636e80,stroke-width:2px
-  linkStyle 220 stroke:#59636e80,stroke-width:2px
-  linkStyle 221 stroke:#59636e80,stroke-width:2px
-  linkStyle 222 stroke:#59636e80,stroke-width:2px
-  linkStyle 223 stroke:#59636e80,stroke-width:2px
-  linkStyle 224 stroke:#59636e80,stroke-width:2px
-  linkStyle 225 stroke:#59636e80,stroke-width:2px
-  linkStyle 226 stroke:#59636e80,stroke-width:2px
-  linkStyle 227 stroke:#59636e80,stroke-width:2px
-  linkStyle 228 stroke:#59636e80,stroke-width:2px
-  linkStyle 229 stroke:#59636e80,stroke-width:2px
-  linkStyle 230 stroke:#59636e80,stroke-width:2px
-  linkStyle 231 stroke:#59636e80,stroke-width:2px
-  linkStyle 232 stroke:#59636e80,stroke-width:2px
-  linkStyle 233 stroke:#59636e80,stroke-width:2px
-  linkStyle 234 stroke:#59636e80,stroke-width:2px
-  linkStyle 235 stroke:#59636e80,stroke-width:2px
-  linkStyle 236 stroke:#59636e80,stroke-width:2px
-  linkStyle 237 stroke:#59636e80,stroke-width:2px
+  linkStyle 188 stroke:#59636eb3,stroke-width:3px
+  linkStyle 189 stroke:#59636eb3,stroke-width:3px
+  linkStyle 190 stroke:#59636eb3,stroke-width:3px
+  linkStyle 191 stroke:#59636eb3,stroke-width:3px
+  linkStyle 192 stroke:#59636eb3,stroke-width:3px
+  linkStyle 193 stroke:#59636eb3,stroke-width:3px
+  linkStyle 194 stroke:#59636eb3,stroke-width:3px
+  linkStyle 195 stroke:#59636eb3,stroke-width:3px
+  linkStyle 196 stroke:#59636eb3,stroke-width:3px
+  linkStyle 197 stroke:#59636eb3,stroke-width:3px
+  linkStyle 198 stroke:#59636eb3,stroke-width:3px
+  linkStyle 199 stroke:#59636eb3,stroke-width:3px
+  linkStyle 200 stroke:#59636eb3,stroke-width:3px
+  linkStyle 201 stroke:#59636eb3,stroke-width:3px
+  linkStyle 202 stroke:#59636eb3,stroke-width:3px
+  linkStyle 203 stroke:#59636eb3,stroke-width:3px
+  linkStyle 204 stroke:#59636eb3,stroke-width:3px
+  linkStyle 205 stroke:#59636eb3,stroke-width:3px
+  linkStyle 206 stroke:#59636eb3,stroke-width:3px
+  linkStyle 207 stroke:#59636eb3,stroke-width:3px
+  linkStyle 208 stroke:#59636eb3,stroke-width:3px
+  linkStyle 209 stroke:#59636eb3,stroke-width:3px
+  linkStyle 210 stroke:#59636eb3,stroke-width:3px
+  linkStyle 211 stroke:#59636eb3,stroke-width:3px
+  linkStyle 212 stroke:#59636eb3,stroke-width:3px
+  linkStyle 213 stroke:#59636eb3,stroke-width:3px
+  linkStyle 214 stroke:#59636eb3,stroke-width:3px
+  linkStyle 215 stroke:#59636eb3,stroke-width:3px
+  linkStyle 216 stroke:#59636eb3,stroke-width:3px
+  linkStyle 217 stroke:#59636eb3,stroke-width:3px
+  linkStyle 218 stroke:#59636eb3,stroke-width:3px
+  linkStyle 219 stroke:#59636eb3,stroke-width:3px
+  linkStyle 220 stroke:#59636eb3,stroke-width:3px
+  linkStyle 221 stroke:#59636eb3,stroke-width:3px
+  linkStyle 222 stroke:#59636eb3,stroke-width:3px
+  linkStyle 223 stroke:#59636eb3,stroke-width:3px
+  linkStyle 224 stroke:#59636eb3,stroke-width:3px
+  linkStyle 225 stroke:#59636eb3,stroke-width:3px
+  linkStyle 226 stroke:#59636eb3,stroke-width:3px
+  linkStyle 227 stroke:#59636eb3,stroke-width:3px
+  linkStyle 228 stroke:#59636eb3,stroke-width:3px
+  linkStyle 229 stroke:#59636eb3,stroke-width:3px
+  linkStyle 230 stroke:#59636eb3,stroke-width:3px
+  linkStyle 231 stroke:#59636eb3,stroke-width:3px
+  linkStyle 232 stroke:#59636eb3,stroke-width:3px
+  linkStyle 233 stroke:#59636eb3,stroke-width:3px
+  linkStyle 234 stroke:#59636eb3,stroke-width:3px
+  linkStyle 235 stroke:#59636eb3,stroke-width:3px
+  linkStyle 236 stroke:#59636eb3,stroke-width:3px
+  linkStyle 237 stroke:#59636eb3,stroke-width:3px
   linkStyle 238 stroke:#59636e80,stroke-width:2px
   linkStyle 239 stroke:#59636e80,stroke-width:2px
   linkStyle 240 stroke:#59636e80,stroke-width:2px
@@ -1040,7 +1039,6 @@ flowchart LR
   linkStyle 278 stroke:#59636e80,stroke-width:2px
   linkStyle 279 stroke:#59636e80,stroke-width:2px
   linkStyle 280 stroke:#59636e80,stroke-width:2px
-  linkStyle 281 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
