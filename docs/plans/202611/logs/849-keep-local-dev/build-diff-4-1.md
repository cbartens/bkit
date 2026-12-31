diff --git a/.bkit/core/engine/commands/workflow/branches-sync.test.ts b/.bkit/core/engine/commands/workflow/branches-sync.test.ts
index 1bb00eeff..501517a08 100644
--- a/.bkit/core/engine/commands/workflow/branches-sync.test.ts
+++ b/.bkit/core/engine/commands/workflow/branches-sync.test.ts
@@ -1698,10 +1698,31 @@ describe("branches land", { timeout: GIT_TIMEOUT }, () => {
       '"type":"close-transport"',
     );
     expect(r.err).toContain("close-transport row not written");
+    expect(r.err).toContain("Local dev:");
     expect(fs.existsSync(path.join(repo, ".worktrees", `_land-${FID}`))).toBe(false);
     expect(git(repo, "rev-parse", "-q", "--verify", `refs/heads/feat/${FID}`).ok).toBe(false);
   });
 
+  it("a failed fetch after the landing keeps exit 0 and reports localDev unavailable: fetch-failed", async () => {
+    const { repo, remote } = fixture();
+    git(repo, "checkout", "-q", "dev");
+    const before = sha(repo, "dev");
+    // Every fetch fails once the close is pushed.
+    const pushed = path.join(tmp("fetch-after"), "pushed");
+    const bin = stubBin({
+      git: [
+        `[ "$1" = fetch ] && [ -f "${pushed}" ] && exit 1`,
+        `case "$*" in *"push origin HEAD:dev"*) "${REAL_GIT}" "$@" && : > "${pushed}"; exit ;; esac`,
+        `exec "${REAL_GIT}" "$@"`,
+      ].join("\n"),
+    });
+    const r = await land(repo, { BKIT_RUNTIME: "LOCAL", PATH: withBin(bin) });
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({ localDev: { state: "unavailable", reason: "fetch-failed" } });
+    expect(git(remote, "log", "-1", "--format=%s", "dev").out).toBe(DONE);
+    expect(sha(repo, "dev")).toBe(before);
+  });
+
   it("fast-forwards local dev to the fetched origin/dev tip and emits localDev", async () => {
     const { repo, remote } = fixture();
     git(repo, "checkout", "-q", "dev");
diff --git a/.bkit/core/engine/commands/workflow/local-dev.test.ts b/.bkit/core/engine/commands/workflow/local-dev.test.ts
index e8465d317..48761bd63 100644
--- a/.bkit/core/engine/commands/workflow/local-dev.test.ts
+++ b/.bkit/core/engine/commands/workflow/local-dev.test.ts
@@ -517,4 +517,40 @@ describe("syncLocalDev", { timeout: GIT_TIMEOUT }, () => {
     expect(devTip(clone)).toBe(second);
     expect(devTip(clone)).not.toBe(first);
   });
+
+  it("an index lock in the main checkout logs git's own error text and reports blocked: git-refused", async () => {
+    const { origin, clone } = withOrigin("local-index-lock");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    write(clone, ".git/index.lock", "");
+    const before = devTip(clone);
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("blocked");
+    expect(r.reason).toBe("git-refused");
+    expect(r.line).toBe(
+      "Local dev: not moved — 1 behind; git refused the fast-forward. Run bkit branches sync-dev to see why.",
+    );
+    expect(devTip(clone)).toBe(before);
+    expect(r.logs).toMatch(/local dev sync: git refused the fast-forward: [\s\S]*index\.lock/);
+  });
+
+  it("an edit in the way logs git's error text with the file name and reports blocked: edited-files", async () => {
+    const { origin, clone } = withOrigin("local-edit-logged");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    write(clone, "src.txt", "my edit\n");
+    const before = devTip(clone);
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("blocked");
+    expect(r.reason).toBe("edited-files");
+    expect(r.line).toBe(
+      "Local dev: not moved — 1 behind; an uncommitted or ignored file is in the way of the update. " +
+        "Move it aside, then run bkit branches sync-dev.",
+    );
+    expect(devTip(clone)).toBe(before);
+    expect(read(clone, "src.txt")).toBe("my edit\n");
+    expect(r.logs).toMatch(/local dev sync: git refused the fast-forward: [\s\S]*src\.txt/);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/local-dev.ts b/.bkit/core/engine/commands/workflow/local-dev.ts
index 1615eea5f..6dced6207 100644
--- a/.bkit/core/engine/commands/workflow/local-dev.ts
+++ b/.bkit/core/engine/commands/workflow/local-dev.ts
@@ -230,6 +230,7 @@ async function bringLevel(
     return report(o, "equal", { ...seen, ahead: 0, behind: 0, to });
   const holder = onDev ? null : branchTree(root, DEV);
   if (holder !== null) return report(o, "blocked", { ...seen, to, reason: "occupied" }, holder);
+  log(`warning: local ${DEV} sync: git refused the fast-forward: ${moved.stderr}`);
   const reason = onDev && editsInTheWay(root, from, target) ? "edited-files" : "git-refused";
   return report(o, "blocked", { ...seen, to, reason });
 }
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index a708b349c..8812cb515 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -18,3 +18,5 @@
 {"schema":3,"ts":1798609292318,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":14,"lastConfirmed":1798609292318}
 {"schema":3,"ts":1798609422194,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":15,"lastConfirmed":1798609422194}
 {"schema":3,"ts":1798609871516,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":16,"lastConfirmed":1798609871516}
+{"schema":3,"ts":1798610066696,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":17,"lastConfirmed":1798610066696}
+{"schema":3,"ts":1798610888457,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":18,"lastConfirmed":1798610888457}
diff --git a/dist/commands/workflow/local-dev.js b/dist/commands/workflow/local-dev.js
index fa7477cc3..5187f55eb 100644
--- a/dist/commands/workflow/local-dev.js
+++ b/dist/commands/workflow/local-dev.js
@@ -159,6 +159,7 @@ async function bringLevel(root, from, o, log) {
     const holder = onDev ? null : branchTree(root, DEV);
     if (holder !== null)
         return report(o, "blocked", { ...seen, to, reason: "occupied" }, holder);
+    log(`warning: local ${DEV} sync: git refused the fast-forward: ${moved.stderr}`);
     const reason = onDev && editsInTheWay(root, from, target) ? "edited-files" : "git-refused";
     return report(o, "blocked", { ...seen, to, reason });
 }
diff --git a/docs/observability.md b/docs/observability.md
index 9c868b05d..321069d52 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -119,7 +119,7 @@ One prefix per verb / subsystem, named for module, not phase: `[bkit-install]` 
 The local `dev` sync (`commands/workflow/local-dev.ts`) logs under the calling command's prefix (`[bkit-branches]`, `[bkit-workflows]`, `[bkit-roadmap]`, `[bkit-runs]`). Canonical grep patterns:
 
 - `Local dev:` — the result sentence, in the output's `localDev.line` and wherever a command logs it.
-- `local dev sync` — `warning: local dev sync hit an internal error: {stack}`, or `warning: local dev sync could not count {from}...{target}`; the command's exit code is unchanged.
+- `local dev sync` — `warning: local dev sync hit an internal error: {stack}`, `warning: local dev sync could not count {from}...{target}`, or `warning: local dev sync: git refused the fast-forward: {git's error text}`; the command's exit code is unchanged.
 - `git fetch origin dev failed` — `git fetch origin dev failed: {stderr}`, when the sync's own fetch fails.
 
 ### `[bkit-decisions]` prefix
