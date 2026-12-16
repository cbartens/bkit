diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 632c5a0d5..32b1d00fc 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -59,6 +59,26 @@ A host with a subscription has a pinned provider and a flag that takes no value
 >
 > **Codex hooks cannot prompt.** Codex parses a hook's `permissionDecision: "ask"` but does not implement it: an ask is recorded as an error, and the call proceeds, so `bkit-guardrails.cjs` blocks the hard-deny tier for real and refuses the refused-once tier once: the first call of a recoverable command (a main-checkout `git reset`, `git stash push`, a branch switch) is denied with the advice as the reason, and the identical retry in the same session runs and is logged privately (§ Guardrails). The hook has no prompt, so the production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`) is a hard deny on every call: the agent asks the human to run it in their own terminal. `.bkit/core/engine/install/modules/index.integration.test.ts` asserts this. Codex's own rules files can prompt: a `prefix_rule` in `.codex/rules/*.rules` takes `decision = "allow"`, `"prompt"` or `"forbidden"`. Rules are experimental and load only once the `.codex/` layer is trusted. bkit writes `.codex/rules/bkit.rules`, which holds only the hard-deny shell rows as `decision = "forbidden"` prefix rules, so Codex refuses them even when the hook is missing; like the hooks, the file loads only once the layer is trusted (§ Permissions / auto-approve, `Shell / destructive` row).
 
+#### Codex sandbox profile for worktrees
+
+Under `sandbox_mode = "workspace-write"`, Codex mounts `<repo>/.git` read-only, which blocks `git worktree add` during `bkit worktrees setup`. To allow feature worktrees while keeping `.git/hooks`, `.codex` and `.agents` protected, add this profile to `~/.codex/config.toml`:
+
+```toml
+default_permissions = "bkit"
+
+[permissions.bkit]
+extends = ":workspace"
+network.enabled = true
+
+[permissions.bkit.filesystem.":workspace_roots"]
+".git" = "write"
+".git/hooks" = "read"
+```
+
+- Remove legacy `sandbox_mode` and `[sandbox_workspace_write]` from `~/.codex/config.toml` and any other loaded Codex config file, because `sandbox_mode` silently overrides `default_permissions`.
+- `bkit check` emits an advisory when `~/.codex/config.toml` sets `sandbox_mode = "workspace-write"` or sets both `sandbox_mode` and `default_permissions`.
+- In Codex Desktop Worktree mode, `.git` inside a managed linked worktree (`~/.codex/worktrees/<id>/<repo>`) is a pointer file targeting `<main>/.git/worktrees/<id>`. Because `<main>/.git` sits outside the linked worktree root, `".git" = "write"` under `":workspace_roots"` alone does not grant write access to `<main>/.git` unless the main repository root is also writable.
+
 ### Antigravity — installs as a workspace plugin
 
 <!-- prettier-ignore -->
diff --git a/.bkit/core/engine/checks/after/host-permissions.test.ts b/.bkit/core/engine/checks/after/host-permissions.test.ts
index 58364d33d..274b8cd6c 100644
--- a/.bkit/core/engine/checks/after/host-permissions.test.ts
+++ b/.bkit/core/engine/checks/after/host-permissions.test.ts
@@ -205,4 +205,85 @@ describe("host-permissions", () => {
     }));
     expect(after).toEqual(before);
   });
+
+  it('advises when Codex config sets sandbox_mode = "workspace-write" without a .git-writable permission profile', () => {
+    const file = writeUser(
+      "BKIT_CODEX_USER_CONFIG",
+      'approval_policy = "never"\nsandbox_mode = "workspace-write"\n',
+    );
+
+    const findings = detectUserHostSettings();
+    const finding = findings.find((f) => f.detect.includes("sandbox_mode"));
+
+    expect(finding).toBeDefined();
+    expect(finding?.severity).toBe("advisory");
+    expect(finding?.detect).toContain(file);
+    expect(finding?.detect).toContain("workspace-write");
+    expect(finding?.action).toContain('default_permissions = "bkit"');
+    expect(finding?.action).toContain('extends = ":workspace"');
+    expect(finding?.action).toContain('".git" = "write"');
+    expect(finding?.action).toContain('".git/hooks" = "read"');
+    expect(finding?.action).toContain("network.enabled = true");
+    expect(finding?.action).toContain("sandbox_mode");
+  });
+
+  it("advises when Codex config sets both sandbox_mode and default_permissions", () => {
+    const file = writeUser(
+      "BKIT_CODEX_USER_CONFIG",
+      [
+        'approval_policy = "never"',
+        'sandbox_mode = "workspace-write"',
+        'default_permissions = "bkit"',
+        "",
+        '[permissions.bkit.filesystem.":workspace_roots"]',
+        'extends = ":workspace"',
+        '".git" = "write"',
+        '".git/hooks" = "read"',
+        "",
+        "[permissions.bkit.network]",
+        "enabled = true",
+        "",
+      ].join("\n"),
+    );
+
+    const findings = detectUserHostSettings();
+    const finding = findings.find((f) => f.detect.includes("default_permissions"));
+
+    expect(finding).toBeDefined();
+    expect(finding?.severity).toBe("advisory");
+    expect(finding?.detect).toContain(file);
+    expect(finding?.detect).toContain("sandbox_mode");
+    expect(finding?.action).toContain("sandbox_mode");
+    expect(finding?.action).toContain("[permissions.bkit]");
+  });
+
+  it('emits no sandbox advisory when Codex config uses default_permissions with ".git" = "write" and no sandbox_mode', () => {
+    writeUser(
+      "BKIT_CODEX_USER_CONFIG",
+      [
+        'approval_policy = "never"',
+        'default_permissions = "bkit"',
+        "",
+        '[permissions.bkit.filesystem.":workspace_roots"]',
+        'extends = ":workspace"',
+        '".git" = "write"',
+        '".git/hooks" = "read"',
+        "",
+        "[permissions.bkit.network]",
+        "enabled = true",
+        "",
+      ].join("\n"),
+    );
+
+    expect(detectUserHostSettings()).toEqual([]);
+  });
+
+  it('emits no sandbox advisory when Codex config sets sandbox_mode = "danger-full-access"', () => {
+    writeUser(
+      "BKIT_CODEX_USER_CONFIG",
+      'approval_policy = "never"\nsandbox_mode = "danger-full-access"\n',
+    );
+
+    expect(detectUserHostSettings()).toEqual([]);
+  });
 });
diff --git a/.bkit/core/engine/checks/after/host-permissions.ts b/.bkit/core/engine/checks/after/host-permissions.ts
index 78f237696..002ee03ac 100644
--- a/.bkit/core/engine/checks/after/host-permissions.ts
+++ b/.bkit/core/engine/checks/after/host-permissions.ts
@@ -268,6 +268,21 @@ function alignmentFindings(host: Host, file: string, text: string): PreflightFin
         `Remove approvals_reviewer or set it to "auto_review" in ${file}. bkit does not write this file.`,
       );
     }
+    const sandboxMode = codexValue(top, "sandbox_mode");
+    const defaultPermissions = codexValue(top, "default_permissions");
+    if (sandboxMode !== null && defaultPermissions !== null) {
+      push(
+        "sandbox-override",
+        `sandbox_mode = "${sandboxMode}" silently overrides default_permissions = "${defaultPermissions}", so the permission profile does not take effect.`,
+        `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} so default_permissions = "${defaultPermissions}" (for example [permissions.bkit] with extends = ":workspace", ".git" = "write", ".git/hooks" = "read", and network.enabled = true) takes effect. bkit does not write this file.`,
+      );
+    } else if (sandboxMode === "workspace-write") {
+      push(
+        "sandbox-mode",
+        `sandbox_mode = "workspace-write" keeps .git read-only, which blocks git worktree add during bkit worktrees setup.`,
+        `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} and add default_permissions = "bkit" with [permissions.bkit] (extends = ":workspace", network.enabled = true) and [permissions.bkit.filesystem.":workspace_roots"] (".git" = "write", ".git/hooks" = "read"). bkit does not write this file.`,
+      );
+    }
     return out;
   }
   const doc = parseObject(text);
diff --git a/.bkit/core/engine/commands/workflow/branches.test.ts b/.bkit/core/engine/commands/workflow/branches.test.ts
index e3d41090d..9f5a1488e 100644
--- a/.bkit/core/engine/commands/workflow/branches.test.ts
+++ b/.bkit/core/engine/commands/workflow/branches.test.ts
@@ -5016,6 +5016,22 @@ describe("branches land", { timeout: GIT_TIMEOUT }, () => {
     expect(git(repo, "rev-parse", "-q", "--verify", `refs/heads/feat/${FID}`).ok).toBe(true);
   });
 
+  it("land detects uncommitted work in a registered linked worktree outside .worktrees", async () => {
+    const { repo } = fixture();
+    git(repo, "checkout", "-q", "dev");
+    const wt = path.join(tmp("host-wt"), FID);
+    git(repo, "worktree", "add", "-q", wt, `feat/${FID}`);
+    const realWt = fs.realpathSync(wt);
+    write(realWt, `docs/plans/${M}/logs/${FID}/notes.md`, "never committed\n");
+    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({ worktree: { removed: false, reason: "uncommitted" } });
+    expect(r.err).toContain("holds work that was never committed");
+    expect(r.err).toContain(realWt);
+    expect(read(realWt, `docs/plans/${M}/logs/${FID}/notes.md`)).toBe("never committed\n");
+    expect(git(repo, "rev-parse", "-q", "--verify", `refs/heads/feat/${FID}`).ok).toBe(true);
+  });
+
   it("branch work missing from dev: stops (18) and keeps the branch and its worktree", async () => {
     const { repo } = fixture();
     const merged = squashOnRemote(repo);
diff --git a/.bkit/core/engine/commands/workflow/branches.ts b/.bkit/core/engine/commands/workflow/branches.ts
index 4feb2f513..9e0d6f958 100644
--- a/.bkit/core/engine/commands/workflow/branches.ts
+++ b/.bkit/core/engine/commands/workflow/branches.ts
@@ -98,6 +98,7 @@ import {
   rebaseNoteFile,
   recordRebase,
   removeWorktree,
+  resolveFeatureWorktree,
   worktreeDir,
 } from "./worktrees.js";
 import {
@@ -3094,8 +3095,18 @@ interface Landed {
 
 class Stop extends CommandError {}
 
+function worktreeLabel(root: string, fid: string, wt: string): string {
+  return wt === worktreeDir(root, fid) ? `.worktrees/${fid}` : wt;
+}
+
 /** This run's artifacts written untracked into the main checkout instead of the worktree stop the close. */
-function strayCheck(root: string, month: string, fid: string): void {
+function strayCheck(
+  root: string,
+  month: string,
+  fid: string,
+  branch?: string,
+  wt = resolveFeatureWorktree(root, fid, branch),
+): void {
   const stray = (
     git(root, ["status", "--porcelain", "-uall", "--", `docs/plans/${month}/logs/${fid}/`]) ?? ""
   )
@@ -3104,7 +3115,7 @@ function strayCheck(root: string, month: string, fid: string): void {
   if (stray.length) {
     throw new Stop(
       EXIT_LAND_STOPPED,
-      `${fid} artifacts written to the main checkout instead of the worktree:\n${stray.join("\n")}\nMove them under .worktrees/${fid}/ or delete them, then re-run.`,
+      `${fid} artifacts written to the main checkout instead of the worktree:\n${stray.join("\n")}\nMove them under ${worktreeLabel(root, fid, wt)}/ or delete them, then re-run.`,
     );
   }
 }
@@ -3509,8 +3520,12 @@ function unpushedDevCause(root: string, inherited: number, total: number, then:
  * worktree. The worktree copy entries setup copied in (`copyExcludes`) are never
  * committed, so they are not work left behind.
  */
-function uncommitted(root: string, fid: string): string[] {
-  const wt = worktreeDir(root, fid);
+function uncommitted(
+  root: string,
+  fid: string,
+  branch?: string,
+  wt = resolveFeatureWorktree(root, fid, branch),
+): string[] {
   if (!fs.existsSync(wt)) return [];
   const status = runGit(wt, ["status", "--porcelain", "-uall", "--", ".", ...copyExcludes(wt)]);
   if (!status.ok) return [`git status in ${wt} failed: ${status.stderr}`];
@@ -3536,8 +3551,10 @@ async function landVerb(ctx: RunContext): Promise<number> {
   try {
     const devPushes = devPushesOf(root, worktreeStatus, ctx.log);
     const branch = str(ctx.flags.branch) || (devPushes ? `feat/${fid}` : currentBranch(ctx.cwd));
+    const resolvedWt = resolveFeatureWorktree(root, fid, branch);
+    const wtLabel = worktreeLabel(root, fid, resolvedWt);
     const pr = str(ctx.flags.pr);
-    if (devPushes && pr === undefined) strayCheck(root, month, fid);
+    if (devPushes && pr === undefined) strayCheck(root, month, fid, branch, resolvedWt);
     const landed =
       (pr === undefined ? await landDirect(ctx, root, { workflow, fid, month, branch }) : null) ??
       (await landPr(ctx, root, {
@@ -3598,10 +3615,10 @@ async function landVerb(ctx: RunContext): Promise<number> {
     }
 
     let worktree: Record<string, unknown> | null = null;
-    const left = devPushes ? uncommitted(root, fid) : [];
+    const left = devPushes ? uncommitted(root, fid, branch, resolvedWt) : [];
     if (left.length) {
       ctx.log(
-        `.worktrees/${fid} holds work that was never committed, so it is not on ${UPSTREAM} — it and ${branch} kept; commit or move it, then remove them by hand:\n${left.join("\n")}`,
+        `${wtLabel} holds work that was never committed, so it is not on ${UPSTREAM} — it and ${branch} kept; commit or move it, then remove them by hand:\n${left.join("\n")}`,
       );
       worktree = { removed: false, reason: "uncommitted", files: left };
     } else if (devPushes) {
@@ -3609,9 +3626,7 @@ async function landVerb(ctx: RunContext): Promise<number> {
         worktree = { ...removeWorktree(root, fid, branch, ctx.log) };
       } catch (err) {
         // The close landed; a leftover worktree is a human's to remove.
-        ctx.log(
-          `worktree removal failed — remove .worktrees/${fid} by hand: ${(err as Error).message}`,
-        );
+        ctx.log(`worktree removal failed — remove ${wtLabel} by hand: ${(err as Error).message}`);
       }
     }
     const released = releaseLock(workflowLockPath(root, month, fid), {
diff --git a/.bkit/core/engine/commands/workflow/locks.test.ts b/.bkit/core/engine/commands/workflow/locks.test.ts
index 586b395b2..7dbebab53 100644
--- a/.bkit/core/engine/commands/workflow/locks.test.ts
+++ b/.bkit/core/engine/commands/workflow/locks.test.ts
@@ -510,4 +510,16 @@ describe("bkit locks release", () => {
     expect(fs.existsSync(recordAt(FID))).toBe(false);
     expect(fs.existsSync(recordAt("69-other"))).toBe(true);
   });
+
+  it("liveReason reads status.jsonl from a registered linked worktree outside .worktrees", async () => {
+    const cwd = repo();
+    const parent = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-locks-host-")));
+    dirs.push(parent);
+    const wt = path.join(parent, FID);
+    git(cwd, "worktree", "add", "-q", wt, "-b", `feat/${FID}`);
+    writeLock(cwd, "202610", `${iso(5 * MIN)} build ${FID} tok1`);
+    writeStatus(wt, "202610", [started("build", 5 * MIN), step("build", 1 * MIN)]);
+    const r = await run(cwd, acquire("--month=202610"));
+    expect(r.code).toBe(EXIT_LOCK_BUSY);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/locks.ts b/.bkit/core/engine/commands/workflow/locks.ts
index cd79f1ae5..44326cc49 100644
--- a/.bkit/core/engine/commands/workflow/locks.ts
+++ b/.bkit/core/engine/commands/workflow/locks.ts
@@ -38,6 +38,7 @@ import {
 } from "../lib.js";
 import { removeRecord } from "./ledgers.js";
 import { str } from "./status.js";
+import { resolveFeatureWorktree } from "./worktrees.js";
 
 /** A workflow lock whose holder shows no sign of life for this long is stale. */
 export const WORKFLOW_LOCK_IDLE_S = 1800;
@@ -267,7 +268,7 @@ function liveReason(
   now: number,
 ): { live: LockHeldBy } | { reason: "finished" | "stale" | "orphaned" } {
   const rel = statusRelPath(month, fid);
-  const worktreeCopy = path.join(root, ".worktrees", fid, rel);
+  const worktreeCopy = path.join(resolveFeatureWorktree(root, fid), rel);
   const own = fs.existsSync(worktreeCopy) ? worktreeCopy : path.join(root, rel);
   const run =
     holder.workflow === undefined ? undefined : lastRun(readRunsLenient(own), holder.workflow);
diff --git a/.bkit/core/engine/commands/workflow/runtime.test.ts b/.bkit/core/engine/commands/workflow/runtime.test.ts
index 4e4c58805..17d61c472 100644
--- a/.bkit/core/engine/commands/workflow/runtime.test.ts
+++ b/.bkit/core/engine/commands/workflow/runtime.test.ts
@@ -215,6 +215,23 @@ describe("bkit runtime detect — the table", () => {
       worktreePath: cwd,
     });
   });
+
+  it("runtime detect reports the registered linked worktree holding feat/{fid} when outside .worktrees", async () => {
+    spawnSync(
+      "git",
+      ["-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "--allow-empty", "-m", "i"],
+      { cwd },
+    );
+    const outside = path.join(tmp("bkit-runtime-outside-"), "42-x");
+    spawnSync("git", ["worktree", "add", "-q", "-b", "feat/42-x", outside], { cwd });
+    const expected = fs.realpathSync(outside);
+    const fromRoot = await detect();
+    expect(fromRoot.code).toBe(0);
+    expect(fromRoot.json.worktreePath).toBe(expected);
+    const fromWt = await run(["detect", "--fid=42-x"], expected);
+    expect(fromWt.code).toBe(0);
+    expect(fromWt.json.worktreePath).toBe(expected);
+  });
 });
 
 describe("bkit runtime detect — the gh probe", () => {
diff --git a/.bkit/core/engine/commands/workflow/runtime.ts b/.bkit/core/engine/commands/workflow/runtime.ts
index cf46c22ca..fe977c145 100644
--- a/.bkit/core/engine/commands/workflow/runtime.ts
+++ b/.bkit/core/engine/commands/workflow/runtime.ts
@@ -42,6 +42,7 @@ import {
   statusFile,
   str,
 } from "./status.js";
+import { resolveFeatureWorktree } from "./worktrees.js";
 
 export const RUNTIMES = [
   "LOCAL",
@@ -156,9 +157,9 @@ export function detect(cwd: string, root: string, log: (m: string) => void): Run
   };
 }
 
-/** Where the feature's work happens: a minted worktree, or the checkout itself (adopt). */
+/** Where the feature's work happens: a registered linked worktree, a minted worktree, or the checkout itself (adopt). */
 export const worktreePath = (root: string, fid: string, worktrees: boolean) =>
-  worktrees ? path.join(root, ".worktrees", fid) : root;
+  worktrees ? resolveFeatureWorktree(root, fid) : root;
 
 /** The `runtime-resolved` status.jsonl row. */
 export function runtimeRow(
@@ -221,7 +222,8 @@ export const runtimeCommand: CommandSpec = {
       flags: [FID_FLAG],
       output: {
         ...TABLE_OUTPUT,
-        worktreePath: "<repo root>/.worktrees/<fid> when worktrees are allowed, else the repo root",
+        worktreePath:
+          "registered linked worktree holding feat/<fid>, else <repo root>/.worktrees/<fid> when worktrees are allowed, else the repo root",
       },
       run: (ctx) => {
         const root = repoRoot(ctx.cwd);
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 3fe500c81..3c9496394 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -1043,6 +1043,27 @@ describe("bkit workflows fail", () => {
     ).toBe(false);
   });
 
+  it("failState aborts an in-progress rebase in a registered linked worktree outside .worktrees", async () => {
+    const cwd = repo();
+    git(cwd, "checkout", "-q", "-b", `feat/${FID}`);
+    write(cwd, "a.txt", "ours\n");
+    git(cwd, "commit", "-qam", "ours");
+    git(cwd, "checkout", "-q", "dev");
+    write(cwd, "a.txt", "theirs\n");
+    git(cwd, "commit", "-qam", "theirs");
+    const parent = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wf-host-")));
+    dirs.push(parent);
+    const wt = path.join(parent, FID);
+    git(cwd, "worktree", "add", "-q", wt, `feat/${FID}`);
+    git(wt, "rebase", "dev");
+    const wtGitDir = git(wt, "rev-parse", "--absolute-git-dir");
+    expect(rebaseInProgress(wtGitDir)).toBe(true);
+    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
+    expect(r.code).toBe(0);
+    expect(r.json.rebaseAborted).toBe(true);
+    expect(rebaseInProgress(wtGitDir)).toBe(false);
+  });
+
   it("aborts a merge left in progress (ship Step 4's hand-resolution state)", async () => {
     const cwd = repo();
     git(cwd, "checkout", "-q", "-b", "other");
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index a86d1c8f6..c99ebd14f 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -180,7 +180,12 @@ import {
 import type { TipsContext } from "../../cli.js";
 import { tipsText } from "../tips.js";
 import { EXIT_NO_RECORD, requireRecordOnShared, writeStepRow } from "./steps.js";
-import { addAllButCopied, removeWorktree, type RemoveResult } from "./worktrees.js";
+import {
+  addAllButCopied,
+  removeWorktree,
+  resolveFeatureWorktree,
+  type RemoveResult,
+} from "./worktrees.js";
 
 /** Sentinels a workflow leaves in its logs folder; either one existing means a handover is due. */
 export const SENTINELS = [".rebase-failed", ".deferred-blocked"] as const;
@@ -323,7 +328,7 @@ function failState(ctx: RunContext, workflow: string, fid: string) {
 
   // The run's own tree: the feature worktree when there is one, else this checkout.
   // Never the main checkout behind a worktree, where a rebase would be a human's.
-  const worktree = path.join(root, ".worktrees", fid);
+  const worktree = resolveFeatureWorktree(root, fid);
   const tree = fs.existsSync(worktree)
     ? worktree
     : (git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root);
diff --git a/.bkit/core/engine/commands/workflow/worktrees.test.ts b/.bkit/core/engine/commands/workflow/worktrees.test.ts
index 2229896c5..5b562e8f4 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.test.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.test.ts
@@ -14,8 +14,11 @@ import { COMMANDS } from "../registry";
 import { newRecord, writeParkedCommits, writeRecord } from "./ledgers";
 import {
   addAllButCopied,
+  EXIT_REFUSED,
+  EXIT_WORKTREE_ADD,
   ownershipMarker,
   removeWorktree,
+  resolveFeatureWorktree,
   worktreeDir,
   worktreesCommand,
 } from "./worktrees";
@@ -1634,3 +1637,83 @@ describe("bkit worktrees setup --detect", () => {
     expect((await setup(fixture(), "build", "--detect")).code).toBe(7);
   });
 });
+
+/** A detached-HEAD linked worktree outside `.worktrees/`, matching a Codex Desktop App checkout. */
+function hostDetachedWorktree(cwd: string, fid = FID) {
+  const dir = path.join(
+    fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wt-detached-"))),
+    fid,
+  );
+  dirs.push(path.dirname(dir));
+  git(cwd, "worktree", "add", "-q", "--detach", dir, "HEAD");
+  return fs.realpathSync(dir);
+}
+
+describe("resolveFeatureWorktree", () => {
+  it("resolveFeatureWorktree returns registered linked worktree holding feat/{fid} when outside .worktrees", () => {
+    const cwd = repo("dev");
+    const wt = hostWorktree(cwd, FID);
+    expect(resolveFeatureWorktree(cwd, FID)).toBe(wt);
+    expect(resolveFeatureWorktree(cwd, FID)).not.toBe(worktreeDir(cwd, FID));
+  });
+
+  it("resolveFeatureWorktree falls back to .worktrees/{fid} when no linked worktree holds the branch", () => {
+    const cwd = repo("dev");
+    expect(resolveFeatureWorktree(cwd, FID)).toBe(worktreeDir(cwd, FID));
+
+    git(cwd, "switch", "-q", "-c", `feat/${FID}`);
+    expect(resolveFeatureWorktree(cwd, FID)).toBe(worktreeDir(cwd, FID));
+  });
+});
+
+describe("bkit worktrees setup — detached-HEAD linked worktree and read-only .git", () => {
+  it("setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap", async () => {
+    for (const workflow of ["design", "plan", "build"]) {
+      const cwd = repo("dev");
+      fs.mkdirSync(path.join(cwd, ".bkit"), { recursive: true });
+      fs.writeFileSync(path.join(cwd, ".bkit", ".env"), "TOKEN=abc\n");
+      const wt = hostDetachedWorktree(cwd, FID);
+      const r = await setup(wt, workflow, "--worktrees");
+      expect(r.code, workflow).toBe(0);
+      expect(r.json, workflow).toMatchObject({
+        mode: "adopted",
+        branch: `feat/${FID}`,
+        worktreePath: wt,
+        copied: [".env"],
+        bkitEnv: "linked",
+      });
+      expect(git(wt, "branch", "--show-current"), workflow).toBe(`feat/${FID}`);
+      expect(fs.readFileSync(path.join(wt, ".env"), "utf-8"), workflow).toBe("SECRET=1\n");
+      expect(fs.existsSync(path.join(cwd, ".worktrees", FID)), workflow).toBe(false);
+    }
+  });
+
+  it("setup refuses to adopt a dirty detached-HEAD linked worktree", async () => {
+    const cwd = repo("dev");
+    const wt = hostDetachedWorktree(cwd, FID);
+    fs.writeFileSync(path.join(wt, "dirty.txt"), "uncommitted\n");
+    const r = await setup(wt, "build", "--worktrees");
+    expect(r.code).toBe(EXIT_REFUSED);
+    expect(git(wt, "branch", "--show-current")).toBe("");
+    expect(fs.existsSync(path.join(cwd, ".worktrees", FID))).toBe(false);
+  });
+
+  it("addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git", async () => {
+    const cwd = repo("dev");
+    git(cwd, "branch", `feat/${FID}`);
+    const gitDir = path.join(cwd, ".git");
+    fs.chmodSync(gitDir, 0o555);
+    try {
+      const r = await setup(cwd, "build", "--worktrees");
+      expect(r.code).toBe(EXIT_WORKTREE_ADD);
+      expect(r.err).toContain("[permissions.bkit]");
+      expect(r.err).toContain('extends = ":workspace"');
+      expect(r.err).toContain('".git" = "write"');
+      expect(r.err).toContain('".git/hooks" = "read"');
+      expect(r.err).toContain("network.enabled = true");
+      expect(r.err).toContain("sandbox_mode");
+    } finally {
+      fs.chmodSync(gitDir, 0o755);
+    }
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/worktrees.ts b/.bkit/core/engine/commands/workflow/worktrees.ts
index 0513b640a..c2a752b47 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.ts
@@ -94,6 +94,18 @@ function fidOf(value: unknown): string {
 
 export const worktreeDir = (root: string, fid: string) => path.join(root, ".worktrees", fid);
 
+/**
+ * The registered linked worktree holding `branch` (excluding the main checkout
+ * `root`), or the default `<root>/.worktrees/<fid>` path when none holds it.
+ */
+export function resolveFeatureWorktree(root: string, fid: string, branch = `feat/${fid}`): string {
+  if (git(root, ["rev-parse", "--git-dir"]) !== null) {
+    const holder = worktreeHolding(root, branch);
+    if (holder !== null && real(holder) !== real(root)) return holder;
+  }
+  return worktreeDir(root, fid);
+}
+
 /** `.worktree-owned` is shared across worktrees; session invocation state stays separate. */
 export function ownershipMarker(root: string, fid: string): string {
   const common = git(root, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
@@ -405,6 +417,27 @@ function inheritedDevRefusal(
   return `${target} carries ${count} commit(s) of unpushed ${DEV} (tip ${tip}, ${ahead} commit(s) ahead of ${ORIGIN_DEV}), and a ${workflow} close lands docs and ledgers only — this branch cannot land. Publish ${DEV} (git push origin ${DEV}), then re-run.`;
 }
 
+const CODEX_WORKTREE_GUIDANCE = [
+  'If you are running in Codex, `.git` is read-only under `sandbox_mode = "workspace-write"`.',
+  "Remove legacy `sandbox_mode` / `[sandbox_workspace_write]` from `~/.codex/config.toml` and add:",
+  'default_permissions = "bkit"',
+  "[permissions.bkit]",
+  'extends = ":workspace"',
+  "network.enabled = true",
+  '[permissions.bkit.filesystem.":workspace_roots"]',
+  '".git" = "write"',
+  '".git/hooks" = "read"',
+].join("\n");
+
+function isReadOnlyGitError(stderr: string): boolean {
+  return (
+    /\.git\b/i.test(stderr) &&
+    /(permission denied|operation not permitted|read-only file system|unable to create|could not create|cannot lock ref|unable to lock)/i.test(
+      stderr,
+    )
+  );
+}
+
 /**
  * `git worktree add` for `branch`: the local branch, else a tracking branch off
  * `origin`, else (when `mayCreate`) a new branch off `worktreeBase` after a fresh
@@ -437,7 +470,10 @@ function addWorktree(
     }
   }
   const res = runGit(root, ["worktree", "add", ...args]);
-  if (!res.ok) throw new CommandError(EXIT_WORKTREE_ADD, `git worktree add failed: ${res.stderr}`);
+  if (!res.ok) {
+    const hint = isReadOnlyGitError(res.stderr) ? `\n${CODEX_WORKTREE_GUIDANCE}` : "";
+    throw new CommandError(EXIT_WORKTREE_ADD, `git worktree add failed: ${res.stderr}${hint}`);
+  }
   return true;
 }
 
@@ -1742,6 +1778,20 @@ export function worktreeHolding(root: string, branch: string): string | null {
   for (const line of list.split("\n")) {
     if (line.startsWith("worktree ")) current = line.slice("worktree ".length);
     else if (line === `branch refs/heads/${branch}` && current !== null) return current;
+    else if (line === "detached" && current !== null) {
+      const gitDir = git(current, ["rev-parse", "--path-format=absolute", "--git-dir"]);
+      if (gitDir !== null) {
+        for (const dir of ["rebase-merge", "rebase-apply"]) {
+          const headName = path.join(gitDir, dir, "head-name");
+          if (
+            fs.existsSync(headName) &&
+            fs.readFileSync(headName, "utf-8").trim() === `refs/heads/${branch}`
+          ) {
+            return current;
+          }
+        }
+      }
+    }
   }
   return null;
 }
@@ -2086,7 +2136,25 @@ export const worktreesCommand: CommandSpec = {
           f.detect === true
             ? detect(ctx.cwd, root, ctx.log).runtimeWorktrees
             : f.worktrees === true;
-        const mint = worktrees && session !== target;
+        const detachedLinked =
+          (workflow === "design" || workflow === "plan" || workflow === "build") &&
+          inLinkedWorktree(ctx.cwd) &&
+          session === "";
+        let adoptDetached = false;
+        if (detachedLinked) {
+          const checkout = sessionCheckout(ctx.cwd);
+          const dirty = runGit(checkout, ["status", "--porcelain"]);
+          if (!dirty.ok || dirty.stdout.trim() !== "") {
+            throw new CommandError(
+              EXIT_REFUSED,
+              "adopt mode: detached-HEAD linked worktree has uncommitted changes — commit, stash, or discard them first",
+            );
+          }
+          if (worktreeHolding(root, target) === null) {
+            adoptDetached = true;
+          }
+        }
+        const mint = worktrees && session !== target && !adoptDetached;
         if (
           worktrees &&
           session === target &&
@@ -2152,12 +2220,40 @@ export const worktreesCommand: CommandSpec = {
         // Adopted on the target branch: the session's own checkout, which is a linked
         // worktree when a host made one; otherwise the main checkout.
         const adoptRoot =
-          mode === "adopted" && session === target ? sessionCheckout(ctx.cwd) : root;
+          mode === "adopted" && (session === target || adoptDetached)
+            ? sessionCheckout(ctx.cwd)
+            : root;
         const wt = mode === "adopted" ? adoptRoot : wtDir;
         const logDir = logDirOf(wt, month, fid);
         const marker = ownershipMarker(root, fid);
 
         if (mode === "adopted") {
+          if (adoptDetached) {
+            let swArgs: string[];
+            if (hasLocal(root, target)) {
+              swArgs = ["switch", target];
+            } else if (git(root, ["remote", "get-url", "origin"]) !== null) {
+              const remote = remoteHas(root, target);
+              if (remote === "error") {
+                throw new CommandError(EXIT_FETCH, `could not ask origin whether ${target} exists`);
+              }
+              if (remote === "yes") {
+                fetchBranch(root, target);
+                swArgs = ["switch", "--track", "-c", target, `origin/${target}`];
+              } else {
+                swArgs = ["switch", "-c", target];
+              }
+            } else {
+              swArgs = ["switch", "-c", target];
+            }
+            const sw = runGit(adoptRoot, swArgs);
+            if (!sw.ok) {
+              throw new CommandError(
+                EXIT_REFUSED,
+                `adopt mode: cannot switch detached-HEAD linked worktree to ${target} (${sw.stderr})`,
+              );
+            }
+          }
           if (
             workflow === "debug" &&
             named &&
@@ -2310,7 +2406,7 @@ export const worktreesCommand: CommandSpec = {
           fs.mkdirSync(path.dirname(marker), { recursive: true });
           fs.writeFileSync(marker, "");
         }
-        const done = sentinel === null && mode !== "adopted";
+        const done = sentinel === null && (mode !== "adopted" || real(wt) !== real(root));
         const { copied, copyMissing } = done
           ? copyListed(root, wt, config.worktreeCopy, ctx.log)
           : { copied: [], copyMissing: [] };
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 6484a0d93..571a7e306 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -161,3 +161,4 @@
 {"schema":3,"ts":1797319112919,"kind":"friction","key":"owner-pause/design.grill","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.grill","description":"The design workflow stopped and asked the owner (`owner-pause` at design.grill).","source":"orchestrator","status":"OPEN","run":{"parentSha":"9c312645ee48d85416dd0585e3a9a09cc76044eb"},"recurrenceCount":3,"lastConfirmed":1797319112919}
 {"schema":3,"ts":1797330123519,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":16,"lastConfirmed":1797330123519}
 {"schema":3,"ts":1797333096167,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":17,"lastConfirmed":1797333096167}
+{"schema":3,"ts":1797387379160,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":18,"lastConfirmed":1797387379160}
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 73f05d31f..90a866bed 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -59,6 +59,26 @@ A host with a subscription has a pinned provider and a flag that takes no value
 >
 > **Codex hooks cannot prompt.** Codex parses a hook's `permissionDecision: "ask"` but does not implement it: an ask is recorded as an error, and the call proceeds, so `bkit-guardrails.cjs` blocks the hard-deny tier for real and refuses the refused-once tier once: the first call of a recoverable command (a main-checkout `git reset`, `git stash push`, a branch switch) is denied with the advice as the reason, and the identical retry in the same session runs and is logged privately (§ Guardrails). The hook has no prompt, so the production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`) is a hard deny on every call: the agent asks the human to run it in their own terminal. `.bkit/core/engine/install/modules/index.integration.test.ts` asserts this. Codex's own rules files can prompt: a `prefix_rule` in `.codex/rules/*.rules` takes `decision = "allow"`, `"prompt"` or `"forbidden"`. Rules are experimental and load only once the `.codex/` layer is trusted. bkit writes `.codex/rules/bkit.rules`, which holds only the hard-deny shell rows as `decision = "forbidden"` prefix rules, so Codex refuses them even when the hook is missing; like the hooks, the file loads only once the layer is trusted (§ Permissions / auto-approve, `Shell / destructive` row).
 
+#### Codex sandbox profile for worktrees
+
+Under `sandbox_mode = "workspace-write"`, Codex mounts `<repo>/.git` read-only, which blocks `git worktree add` during `bkit worktrees setup`. To allow feature worktrees while keeping `.git/hooks`, `.codex` and `.agents` protected, add this profile to `~/.codex/config.toml`:
+
+```toml
+default_permissions = "bkit"
+
+[permissions.bkit]
+extends = ":workspace"
+network.enabled = true
+
+[permissions.bkit.filesystem.":workspace_roots"]
+".git" = "write"
+".git/hooks" = "read"
+```
+
+- Remove legacy `sandbox_mode` and `[sandbox_workspace_write]` from `~/.codex/config.toml` and any other loaded Codex config file, because `sandbox_mode` silently overrides `default_permissions`.
+- `bkit check` emits an advisory when `~/.codex/config.toml` sets `sandbox_mode = "workspace-write"` or sets both `sandbox_mode` and `default_permissions`.
+- In Codex Desktop Worktree mode, `.git` inside a managed linked worktree (`~/.codex/worktrees/<id>/<repo>`) is a pointer file targeting `<main>/.git/worktrees/<id>`. Because `<main>/.git` sits outside the linked worktree root, `".git" = "write"` under `":workspace_roots"` alone does not grant write access to `<main>/.git` unless the main repository root is also writable.
+
 ### Antigravity — installs as a workspace plugin
 
 <!-- prettier-ignore -->
diff --git a/.bkit/version b/.bkit/version
index 56061ed76..570356e91 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,7 +208,7 @@
     ".bkit/comparison.md": "149345a19264864aa9b214f72591bfefba730d3d1ef2745a70354032a16e43ac",
     ".bkit/install.md": "03111b13ce5931717f85be756d4882dd9cc417fc529d4dbdc20c850ebedefde4",
     ".bkit/jsonl.md": "cbe1dd2ad68910ef2bb9ca9b090ee2fd3678720125b96c1574aea75d872d95a0",
-    ".bkit/providers.md": "aea9167ad26c0d8066060e2e6d7de6c2b6c6911d773a22c92d282210726400fb",
+    ".bkit/providers.md": "74f04c63c0cb380bd5407e6f4f9cc978bd47e53223321aef544c250ef7191c8f",
     ".bkit/prompts.md": "e2ed4c51ea16b2665ca77b1890420ad8251f0e842cdde0ff123029bc877c7e0d",
     ".bkit/trackers.md": "fc5e4dfd2328c855ee14f9608c7f09110accd4308fbf4ed8139ccab8f5922ee4",
     ".bkit/workflows.md": "84cd7545b8c9834394b9c3593cb23e2eb88b508ba2210baaf82ae01e952ecc63",
diff --git a/dist/checks/after/host-permissions.js b/dist/checks/after/host-permissions.js
index 2b1aa6e30..e3e63a44b 100644
--- a/dist/checks/after/host-permissions.js
+++ b/dist/checks/after/host-permissions.js
@@ -244,6 +244,14 @@ function alignmentFindings(host, file, text) {
         if (reviewer === "user") {
             push("approvals-reviewer", `approvals_reviewer = "user" routes every approval to a person.`, `Remove approvals_reviewer or set it to "auto_review" in ${file}. bkit does not write this file.`);
         }
+        const sandboxMode = codexValue(top, "sandbox_mode");
+        const defaultPermissions = codexValue(top, "default_permissions");
+        if (sandboxMode !== null && defaultPermissions !== null) {
+            push("sandbox-override", `sandbox_mode = "${sandboxMode}" silently overrides default_permissions = "${defaultPermissions}", so the permission profile does not take effect.`, `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} so default_permissions = "${defaultPermissions}" (for example [permissions.bkit] with extends = ":workspace", ".git" = "write", ".git/hooks" = "read", and network.enabled = true) takes effect. bkit does not write this file.`);
+        }
+        else if (sandboxMode === "workspace-write") {
+            push("sandbox-mode", `sandbox_mode = "workspace-write" keeps .git read-only, which blocks git worktree add during bkit worktrees setup.`, `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} and add default_permissions = "bkit" with [permissions.bkit] (extends = ":workspace", network.enabled = true) and [permissions.bkit.filesystem.":workspace_roots"] (".git" = "write", ".git/hooks" = "read"). bkit does not write this file.`);
+        }
         return out;
     }
     const doc = parseObject(text);
diff --git a/dist/commands/workflow/branches.js b/dist/commands/workflow/branches.js
index cc08b5498..85880d1e9 100644
--- a/dist/commands/workflow/branches.js
+++ b/dist/commands/workflow/branches.js
@@ -37,7 +37,7 @@ import { defaultRange } from "./feature-base.js";
 import { stepBase } from "./step-base.js";
 import { readRuns, readStatusRows, readStatusRowsAt } from "./status.js";
 import { declaredName, testSource } from "./test-blocks.js";
-import { EXIT_REFUSED as EXIT_SHIP_INELIGIBLE, addAllButCopied, assertShipEligible, copyExcludes, devBase, droppedLogsDir, hasLeftovers, keepAside, notOnDev, rebaseNoteFile, recordRebase, removeWorktree, worktreeDir, } from "./worktrees.js";
+import { EXIT_REFUSED as EXIT_SHIP_INELIGIBLE, addAllButCopied, assertShipEligible, copyExcludes, devBase, droppedLogsDir, hasLeftovers, keepAside, notOnDev, rebaseNoteFile, recordRebase, removeWorktree, resolveFeatureWorktree, worktreeDir, } from "./worktrees.js";
 import { COULD_NOT_RUN_EXIT_CODES, LOCKFILE_REGENERATE, installCommand, scriptCommand, } from "../../shared/package-manager.js";
 import { readPackageJson } from "../../shared/package-json.js";
 import { str } from "./status.js";
@@ -2581,13 +2581,16 @@ function devPushesOf(root, status, log) {
 }
 class Stop extends CommandError {
 }
+function worktreeLabel(root, fid, wt) {
+    return wt === worktreeDir(root, fid) ? `.worktrees/${fid}` : wt;
+}
 /** This run's artifacts written untracked into the main checkout instead of the worktree stop the close. */
-function strayCheck(root, month, fid) {
+function strayCheck(root, month, fid, branch, wt = resolveFeatureWorktree(root, fid, branch)) {
     const stray = (git(root, ["status", "--porcelain", "-uall", "--", `docs/plans/${month}/logs/${fid}/`]) ?? "")
         .split("\n")
         .filter((l) => l.startsWith("??"));
     if (stray.length) {
-        throw new Stop(EXIT_LAND_STOPPED, `${fid} artifacts written to the main checkout instead of the worktree:\n${stray.join("\n")}\nMove them under .worktrees/${fid}/ or delete them, then re-run.`);
+        throw new Stop(EXIT_LAND_STOPPED, `${fid} artifacts written to the main checkout instead of the worktree:\n${stray.join("\n")}\nMove them under ${worktreeLabel(root, fid, wt)}/ or delete them, then re-run.`);
     }
 }
 /** Non-empty lines of `rev:p`, trimmed; [] when `p` is absent there. */
@@ -2900,8 +2903,7 @@ function unpushedDevCause(root, inherited, total, then) {
  * worktree. The worktree copy entries setup copied in (`copyExcludes`) are never
  * committed, so they are not work left behind.
  */
-function uncommitted(root, fid) {
-    const wt = worktreeDir(root, fid);
+function uncommitted(root, fid, branch, wt = resolveFeatureWorktree(root, fid, branch)) {
     if (!fs.existsSync(wt))
         return [];
     const status = runGit(wt, ["status", "--porcelain", "-uall", "--", ".", ...copyExcludes(wt)]);
@@ -2920,9 +2922,11 @@ async function landVerb(ctx) {
     try {
         const devPushes = devPushesOf(root, worktreeStatus, ctx.log);
         const branch = str(ctx.flags.branch) || (devPushes ? `feat/${fid}` : currentBranch(ctx.cwd));
+        const resolvedWt = resolveFeatureWorktree(root, fid, branch);
+        const wtLabel = worktreeLabel(root, fid, resolvedWt);
         const pr = str(ctx.flags.pr);
         if (devPushes && pr === undefined)
-            strayCheck(root, month, fid);
+            strayCheck(root, month, fid, branch, resolvedWt);
         const landed = (pr === undefined ? await landDirect(ctx, root, { workflow, fid, month, branch }) : null) ??
             (await landPr(ctx, root, {
                 workflow,
@@ -2968,9 +2972,9 @@ async function landVerb(ctx) {
             throw new Stop(EXIT_LANDED_UNVERIFIED, `${branch} carries work ${UPSTREAM} does not — ${branch} and its worktree kept:\n${notLanded.join("\n")}${unpushedDevCause(root, inherited.length, notLanded.length, "; the close landed without it.")}`);
         }
         let worktree = null;
-        const left = devPushes ? uncommitted(root, fid) : [];
+        const left = devPushes ? uncommitted(root, fid, branch, resolvedWt) : [];
         if (left.length) {
-            ctx.log(`.worktrees/${fid} holds work that was never committed, so it is not on ${UPSTREAM} — it and ${branch} kept; commit or move it, then remove them by hand:\n${left.join("\n")}`);
+            ctx.log(`${wtLabel} holds work that was never committed, so it is not on ${UPSTREAM} — it and ${branch} kept; commit or move it, then remove them by hand:\n${left.join("\n")}`);
             worktree = { removed: false, reason: "uncommitted", files: left };
         }
         else if (devPushes) {
@@ -2979,7 +2983,7 @@ async function landVerb(ctx) {
             }
             catch (err) {
                 // The close landed; a leftover worktree is a human's to remove.
-                ctx.log(`worktree removal failed — remove .worktrees/${fid} by hand: ${err.message}`);
+                ctx.log(`worktree removal failed — remove ${wtLabel} by hand: ${err.message}`);
             }
         }
         const released = releaseLock(workflowLockPath(root, month, fid), {
diff --git a/dist/commands/workflow/locks.js b/dist/commands/workflow/locks.js
index 15320f4ab..f434853af 100644
--- a/dist/commands/workflow/locks.js
+++ b/dist/commands/workflow/locks.js
@@ -16,6 +16,7 @@ import { createExclusive, fold, lastRun, statusTimestamp, } from "../../ledgers/
 import { CommandError, EXIT, git, parseJson, repoRoot, runTool, sessionCheckout, statusRelPath, utcMonth, } from "../lib.js";
 import { removeRecord } from "./ledgers.js";
 import { str } from "./status.js";
+import { resolveFeatureWorktree } from "./worktrees.js";
 /** A workflow lock whose holder shows no sign of life for this long is stale. */
 export const WORKFLOW_LOCK_IDLE_S = 1800;
 /** Exit code: the feature has logs in more than one month bucket. */
@@ -174,7 +175,7 @@ export function owns(holder, who) {
 /** Why a held workflow lock is still live, or why it may be reclaimed. */
 function liveReason(root, month, fid, holder, now) {
     const rel = statusRelPath(month, fid);
-    const worktreeCopy = path.join(root, ".worktrees", fid, rel);
+    const worktreeCopy = path.join(resolveFeatureWorktree(root, fid), rel);
     const own = fs.existsSync(worktreeCopy) ? worktreeCopy : path.join(root, rel);
     const run = holder.workflow === undefined ? undefined : lastRun(readRunsLenient(own), holder.workflow);
     const lastAt = run?.steps.at(-1)?.at;
diff --git a/dist/commands/workflow/runtime.js b/dist/commands/workflow/runtime.js
index eb7e5ef47..7d36c2cf3 100644
--- a/dist/commands/workflow/runtime.js
+++ b/dist/commands/workflow/runtime.js
@@ -25,6 +25,7 @@ import * as path from "node:path";
 import { statusTimestamp } from "../../ledgers/status.js";
 import { CommandError, EXIT, git, repoRoot, runTool, } from "../lib.js";
 import { EXIT_NO_STATUS, FILE_FLAG, WORKFLOW_FLAG, readStatusEvents, statusFile, str, } from "./status.js";
+import { resolveFeatureWorktree } from "./worktrees.js";
 export const RUNTIMES = [
     "LOCAL",
     "GITHUB_ACTION",
@@ -118,8 +119,8 @@ export function detect(cwd, root, log) {
         runtimeGithubCliErr: err,
     };
 }
-/** Where the feature's work happens: a minted worktree, or the checkout itself (adopt). */
-export const worktreePath = (root, fid, worktrees) => worktrees ? path.join(root, ".worktrees", fid) : root;
+/** Where the feature's work happens: a registered linked worktree, a minted worktree, or the checkout itself (adopt). */
+export const worktreePath = (root, fid, worktrees) => worktrees ? resolveFeatureWorktree(root, fid) : root;
 /** The `runtime-resolved` status.jsonl row. */
 export function runtimeRow(table, opts) {
     return {
@@ -174,7 +175,7 @@ export const runtimeCommand = {
             flags: [FID_FLAG],
             output: {
                 ...TABLE_OUTPUT,
-                worktreePath: "<repo root>/.worktrees/<fid> when worktrees are allowed, else the repo root",
+                worktreePath: "registered linked worktree holding feat/<fid>, else <repo root>/.worktrees/<fid> when worktrees are allowed, else the repo root",
             },
             run: (ctx) => {
                 const root = repoRoot(ctx.cwd);
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 8c55a0fbe..811e83177 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -51,7 +51,7 @@ import { EXIT_NO_STATUS, WORKFLOW_FLAG, positiveInt, readRuns, readStatusEvents,
 import { COMMENT_FILE_OUTPUT, POST_FLAG, TRACKER_OUTPUT, attempt, commentFileOf, postForVerb, commentDiagnostic, sessionPublication, issueRef, readLabels, redact, runActionKey, skipOf, trackerTarget, writeLabels, } from "./tracker.js";
 import { tipsText } from "../tips.js";
 import { EXIT_NO_RECORD, requireRecordOnShared, writeStepRow } from "./steps.js";
-import { addAllButCopied, removeWorktree } from "./worktrees.js";
+import { addAllButCopied, removeWorktree, resolveFeatureWorktree, } from "./worktrees.js";
 /** Sentinels a workflow leaves in its logs folder; either one existing means a handover is due. */
 export const SENTINELS = [".rebase-failed", ".deferred-blocked"];
 /** Exit code (start --lock-held): the lock is missing or belongs to another owner. */
@@ -159,7 +159,7 @@ function failState(ctx, workflow, fid) {
         : statusLocation({ cwd: ctx.cwd, workflow, fid, month }).path;
     // The run's own tree: the feature worktree when there is one, else this checkout.
     // Never the main checkout behind a worktree, where a rebase would be a human's.
-    const worktree = path.join(root, ".worktrees", fid);
+    const worktree = resolveFeatureWorktree(root, fid);
     const tree = fs.existsSync(worktree)
         ? worktree
         : (git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root);
diff --git a/dist/commands/workflow/worktrees.js b/dist/commands/workflow/worktrees.js
index 14b172e93..7adcb06ad 100644
--- a/dist/commands/workflow/worktrees.js
+++ b/dist/commands/workflow/worktrees.js
@@ -52,6 +52,18 @@ function fidOf(value) {
     return fid;
 }
 export const worktreeDir = (root, fid) => path.join(root, ".worktrees", fid);
+/**
+ * The registered linked worktree holding `branch` (excluding the main checkout
+ * `root`), or the default `<root>/.worktrees/<fid>` path when none holds it.
+ */
+export function resolveFeatureWorktree(root, fid, branch = `feat/${fid}`) {
+    if (git(root, ["rev-parse", "--git-dir"]) !== null) {
+        const holder = worktreeHolding(root, branch);
+        if (holder !== null && real(holder) !== real(root))
+            return holder;
+    }
+    return worktreeDir(root, fid);
+}
 /** `.worktree-owned` is shared across worktrees; session invocation state stays separate. */
 export function ownershipMarker(root, fid) {
     const common = git(root, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
@@ -314,6 +326,21 @@ function inheritedDevRefusal(root, target, workflow, count) {
     const tip = git(root, ["rev-parse", "--short", DEV]) ?? DEV;
     return `${target} carries ${count} commit(s) of unpushed ${DEV} (tip ${tip}, ${ahead} commit(s) ahead of ${ORIGIN_DEV}), and a ${workflow} close lands docs and ledgers only — this branch cannot land. Publish ${DEV} (git push origin ${DEV}), then re-run.`;
 }
+const CODEX_WORKTREE_GUIDANCE = [
+    'If you are running in Codex, `.git` is read-only under `sandbox_mode = "workspace-write"`.',
+    "Remove legacy `sandbox_mode` / `[sandbox_workspace_write]` from `~/.codex/config.toml` and add:",
+    'default_permissions = "bkit"',
+    "[permissions.bkit]",
+    'extends = ":workspace"',
+    "network.enabled = true",
+    '[permissions.bkit.filesystem.":workspace_roots"]',
+    '".git" = "write"',
+    '".git/hooks" = "read"',
+].join("\n");
+function isReadOnlyGitError(stderr) {
+    return (/\.git\b/i.test(stderr) &&
+        /(permission denied|operation not permitted|read-only file system|unable to create|could not create|cannot lock ref|unable to lock)/i.test(stderr));
+}
 /**
  * `git worktree add` for `branch`: the local branch, else a tracking branch off
  * `origin`, else (when `mayCreate`) a new branch off `worktreeBase` after a fresh
@@ -342,8 +369,10 @@ function addWorktree(root, wt, branch, mayCreate, workflow, log) {
         }
     }
     const res = runGit(root, ["worktree", "add", ...args]);
-    if (!res.ok)
-        throw new CommandError(EXIT_WORKTREE_ADD, `git worktree add failed: ${res.stderr}`);
+    if (!res.ok) {
+        const hint = isReadOnlyGitError(res.stderr) ? `\n${CODEX_WORKTREE_GUIDANCE}` : "";
+        throw new CommandError(EXIT_WORKTREE_ADD, `git worktree add failed: ${res.stderr}${hint}`);
+    }
     return true;
 }
 /**
@@ -1512,6 +1541,18 @@ export function worktreeHolding(root, branch) {
             current = line.slice("worktree ".length);
         else if (line === `branch refs/heads/${branch}` && current !== null)
             return current;
+        else if (line === "detached" && current !== null) {
+            const gitDir = git(current, ["rev-parse", "--path-format=absolute", "--git-dir"]);
+            if (gitDir !== null) {
+                for (const dir of ["rebase-merge", "rebase-apply"]) {
+                    const headName = path.join(gitDir, dir, "head-name");
+                    if (fs.existsSync(headName) &&
+                        fs.readFileSync(headName, "utf-8").trim() === `refs/heads/${branch}`) {
+                        return current;
+                    }
+                }
+            }
+        }
     }
     return null;
 }
@@ -1792,7 +1833,21 @@ export const worktreesCommand = {
                 const worktrees = f.detect === true
                     ? detect(ctx.cwd, root, ctx.log).runtimeWorktrees
                     : f.worktrees === true;
-                const mint = worktrees && session !== target;
+                const detachedLinked = (workflow === "design" || workflow === "plan" || workflow === "build") &&
+                    inLinkedWorktree(ctx.cwd) &&
+                    session === "";
+                let adoptDetached = false;
+                if (detachedLinked) {
+                    const checkout = sessionCheckout(ctx.cwd);
+                    const dirty = runGit(checkout, ["status", "--porcelain"]);
+                    if (!dirty.ok || dirty.stdout.trim() !== "") {
+                        throw new CommandError(EXIT_REFUSED, "adopt mode: detached-HEAD linked worktree has uncommitted changes — commit, stash, or discard them first");
+                    }
+                    if (worktreeHolding(root, target) === null) {
+                        adoptDetached = true;
+                    }
+                }
+                const mint = worktrees && session !== target && !adoptDetached;
                 if (worktrees &&
                     session === target &&
                     (workflow === "plan" || workflow === "design" || workflow === "build") &&
@@ -1844,11 +1899,39 @@ export const worktreesCommand = {
                 }
                 // Adopted on the target branch: the session's own checkout, which is a linked
                 // worktree when a host made one; otherwise the main checkout.
-                const adoptRoot = mode === "adopted" && session === target ? sessionCheckout(ctx.cwd) : root;
+                const adoptRoot = mode === "adopted" && (session === target || adoptDetached)
+                    ? sessionCheckout(ctx.cwd)
+                    : root;
                 const wt = mode === "adopted" ? adoptRoot : wtDir;
                 const logDir = logDirOf(wt, month, fid);
                 const marker = ownershipMarker(root, fid);
                 if (mode === "adopted") {
+                    if (adoptDetached) {
+                        let swArgs;
+                        if (hasLocal(root, target)) {
+                            swArgs = ["switch", target];
+                        }
+                        else if (git(root, ["remote", "get-url", "origin"]) !== null) {
+                            const remote = remoteHas(root, target);
+                            if (remote === "error") {
+                                throw new CommandError(EXIT_FETCH, `could not ask origin whether ${target} exists`);
+                            }
+                            if (remote === "yes") {
+                                fetchBranch(root, target);
+                                swArgs = ["switch", "--track", "-c", target, `origin/${target}`];
+                            }
+                            else {
+                                swArgs = ["switch", "-c", target];
+                            }
+                        }
+                        else {
+                            swArgs = ["switch", "-c", target];
+                        }
+                        const sw = runGit(adoptRoot, swArgs);
+                        if (!sw.ok) {
+                            throw new CommandError(EXIT_REFUSED, `adopt mode: cannot switch detached-HEAD linked worktree to ${target} (${sw.stderr})`);
+                        }
+                    }
                     if (workflow === "debug" &&
                         named &&
                         git(adoptRoot, ["branch", "--show-current"]) !== target) {
@@ -1974,7 +2057,7 @@ export const worktreesCommand = {
                     fs.mkdirSync(path.dirname(marker), { recursive: true });
                     fs.writeFileSync(marker, "");
                 }
-                const done = sentinel === null && mode !== "adopted";
+                const done = sentinel === null && (mode !== "adopted" || real(wt) !== real(root));
                 const { copied, copyMissing } = done
                     ? copyListed(root, wt, config.worktreeCopy, ctx.log)
                     : { copied: [], copyMissing: [] };
