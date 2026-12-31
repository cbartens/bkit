diff --git a/.bkit/core/engine/commands/workflow/local-dev.test.ts b/.bkit/core/engine/commands/workflow/local-dev.test.ts
index d2ff658d3..e8465d317 100644
--- a/.bkit/core/engine/commands/workflow/local-dev.test.ts
+++ b/.bkit/core/engine/commands/workflow/local-dev.test.ts
@@ -249,12 +249,99 @@ describe("syncLocalDev", { timeout: GIT_TIMEOUT }, () => {
 
     expect(r.state).toBe("blocked");
     expect(r.reason).toBe("edited-files");
-    expect(r.line).toContain("an uncommitted edit touches a file the update changes");
+    expect(r.line).toContain("an uncommitted or ignored file is in the way of the update");
     expect(devTip(clone)).toBe(before);
     expect(read(clone, "src.txt")).toBe("working edit\n");
     expect(git(clone, "ls-files", "-s").out).toBe(index);
   });
 
+  it("an ignored file at a path the update adds reports blocked: edited-files and stays byte for byte", async () => {
+    const { origin, clone } = withOrigin("local-ignored");
+    landOnDev(origin, { "new.txt": "from dev\n" });
+    write(clone, ".git/info/exclude", "new.txt\n");
+    write(clone, "new.txt", "mine\n");
+    expect(git(clone, "check-ignore", "-q", "new.txt").ok).toBe(true);
+    const before = devTip(clone);
+
+    const r = await sync(clone);
+
+    expect(read(clone, "new.txt")).toBe("mine\n");
+    expect(devTip(clone)).toBe(before);
+    expect(r.state).toBe("blocked");
+    expect(r.reason).toBe("edited-files");
+    expect(git(clone, "ls-files", "--", "new.txt").out).toBe("");
+  });
+
+  it("merge.autoStash=true with an edit in the way reports blocked: edited-files and stashes nothing", async () => {
+    const { origin, clone } = withOrigin("local-autostash-edit");
+    git(clone, "config", "merge.autoStash", "true");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    write(clone, "src.txt", "my edit\n");
+    const before = devTip(clone);
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("blocked");
+    expect(r.reason).toBe("edited-files");
+    expect(read(clone, "src.txt")).toBe("my edit\n");
+    expect(git(clone, "stash", "list").out).toBe("");
+    expect(git(clone, "ls-files", "-u").out).toBe("");
+    expect(devTip(clone)).toBe(before);
+  });
+
+  it("merge.autoStash=true with an unrelated staged and unstaged file fast-forwards and keeps both texts", async () => {
+    const { origin, clone } = withOrigin("local-autostash-unrelated");
+    git(clone, "config", "merge.autoStash", "true");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    write(clone, "docs/testing.md", "my staged text\n");
+    git(clone, "add", "docs/testing.md");
+    write(clone, "docs/testing.md", "my unstaged text\n");
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("fast-forwarded");
+    expect(sha(clone)).toBe(devTip(origin));
+    expect(read(clone, "src.txt")).toBe("code v0\nlanded\n");
+    expect(git(clone, "show", ":docs/testing.md").out).toBe("my staged text");
+    expect(read(clone, "docs/testing.md")).toBe("my unstaged text\n");
+    expect(git(clone, "stash", "list").out).toBe("");
+  });
+
+  it("the occupied line says to put that checkout on another branch first", async () => {
+    const { origin, clone } = onFeature("local-occupied-line");
+    const other = path.join(tmp("local-occupied-line-wt"), "wt");
+    expect(git(clone, "worktree", "add", "-q", other, "dev").ok).toBe(true);
+    landOnDev(origin, { "src.txt": "landed\n" });
+
+    const r = await sync(clone);
+
+    expect(r.reason).toBe("occupied");
+    expect(r.line).toBe(
+      `Local dev: not moved — 1 behind; dev is checked out in ${other}. ` +
+        "Run bkit branches sync-dev once that checkout is on another branch.",
+    );
+  });
+
+  it("the edited-files lines say to move the file aside, never to commit it", async () => {
+    const { origin, clone } = withOrigin("local-edited-lines");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    write(clone, "src.txt", "my edit\n");
+
+    const plain = await sync(clone);
+    const handover = await sync(clone, { routine: "failure-handover" });
+
+    expect(plain.reason).toBe("edited-files");
+    expect(plain.line).toBe(
+      "Local dev: not moved — 1 behind; an uncommitted or ignored file is in the way of the update. " +
+        "Move it aside, then run bkit branches sync-dev.",
+    );
+    expect(handover.reason).toBe("edited-files");
+    expect(handover.line).toBe(
+      "Local dev: not moved — the failure record's edits touch files the update changes " +
+        "(expected after a failure handover on dev). Run bkit branches sync-dev once they are moved aside.",
+    );
+  });
+
   it("an untracked file at a path the update adds reports blocked: edited-files", async () => {
     const { origin, clone } = withOrigin("local-untracked");
     landOnDev(origin, { "new.txt": "from dev\n" });
@@ -270,6 +357,27 @@ describe("syncLocalDev", { timeout: GIT_TIMEOUT }, () => {
     expect(devTip(clone)).toBe(before);
   });
 
+  it.each([
+    ["ignored", "x\n"],
+    ["untracked", ""],
+  ])(
+    "an %s file where the update needs a folder reports blocked: edited-files",
+    async (kind, excluded) => {
+      const { origin, clone } = withOrigin(`local-notdir-${kind}`);
+      landOnDev(origin, { "x/y": "from dev\n" });
+      write(clone, ".git/info/exclude", excluded);
+      write(clone, "x", "mine\n");
+      const before = devTip(clone);
+
+      const r = await sync(clone);
+
+      expect(read(clone, "x")).toBe("mine\n");
+      expect(devTip(clone)).toBe(before);
+      expect(r.state).toBe("blocked");
+      expect(r.reason).toBe("edited-files");
+    },
+  );
+
   it("an edit to an unrelated file still fast-forwards and keeps the edit", async () => {
     const { origin, clone } = withOrigin("local-unrelated-edit");
     landOnDev(origin, { "src.txt": "landed\n" });
diff --git a/.bkit/core/engine/commands/workflow/local-dev.ts b/.bkit/core/engine/commands/workflow/local-dev.ts
index 95b9b72c6..1615eea5f 100644
--- a/.bkit/core/engine/commands/workflow/local-dev.ts
+++ b/.bkit/core/engine/commands/workflow/local-dev.ts
@@ -121,12 +121,12 @@ function lineFor(r: Omit<LocalDevSync, "line">, o: LocalDevOptions, holder?: str
     case "blocked": {
       const notMoved = `Local ${DEV}: not moved — ${r.behind} behind;`;
       if (r.reason === "occupied")
-        return `${notMoved} ${DEV} is checked out in ${holder}. Run ${rerun} there or after it is free.`;
+        return `${notMoved} ${DEV} is checked out in ${holder}. Run ${rerun} once that checkout is on another branch.`;
       if (r.reason !== "edited-files")
         return `${notMoved} git refused the fast-forward. Run ${rerun} to see why.`;
       return o.routine === "failure-handover"
-        ? `Local ${DEV}: not moved — the failure record's edits touch files the update changes (expected after a failure handover on ${DEV}). Run ${rerun} once they are committed or moved.`
-        : `${notMoved} an uncommitted edit touches a file the update changes. Commit or move it, then run ${rerun}.`;
+        ? `Local ${DEV}: not moved — the failure record's edits touch files the update changes (expected after a failure handover on ${DEV}). Run ${rerun} once they are moved aside.`
+        : `${notMoved} an uncommitted or ignored file is in the way of the update. Move it aside, then run ${rerun}.`;
     }
     case "pending":
       return `Local ${DEV}: not checked — landing pending on close PR #${o.pendingPr}; run ${rerun} after it merges.`;
@@ -163,14 +163,32 @@ function report(
   return { ...r, line: `${prefix}${lineFor(r, o, holder)}` };
 }
 
-/** True when an uncommitted or untracked file of the main checkout is one the move changes. */
+/** True when `file` exists, or a file stands where one of its folders belongs. */
+function onDisk(file: string): boolean {
+  try {
+    return fs.lstatSync(file, { throwIfNoEntry: false }) !== undefined;
+  } catch (err) {
+    if (err instanceof Error && "code" in err && err.code === "ENOTDIR") return true;
+    throw err;
+  }
+}
+
+/**
+ * True when the main checkout has an uncommitted edit to a file the move changes,
+ * or anything, ignored or not, at a path the move adds.
+ */
 function editsInTheWay(root: string, from: string, target: string): boolean {
-  const paths = (args: string[]) => (git(root, args) ?? "").split("\n").filter((p) => p !== "");
-  const changed = new Set(paths(["diff", "--name-only", "--no-renames", from, target]));
-  return [
-    ...paths(["diff", "--name-only", "--no-renames", "HEAD"]),
-    ...paths(["ls-files", "--others", "--exclude-standard"]),
-  ].some((p) => changed.has(p));
+  const diff = (...args: string[]) =>
+    git(root, ["diff", "--name-only", "--no-renames", ...args]) ?? "";
+  const changed = new Set(diff(from, target).split("\n"));
+  return (
+    diff("HEAD")
+      .split("\n")
+      .some((p) => p !== "" && changed.has(p)) ||
+    diff("-z", "--diff-filter=A", from, target)
+      .split("\0")
+      .some((p) => p !== "" && onDisk(path.join(root, p)))
+  );
 }
 
 /** Fetch, count and move local `dev` from `from`. */
@@ -196,7 +214,8 @@ async function bringLevel(
 
   const onDev = git(root, ["symbolic-ref", "-q", "--short", "HEAD"]) === DEV;
   const moved = onDev
-    ? runGit(root, ["merge", "--ff-only", "-q", target])
+    ? // The flags make git refuse instead of stashing an edit or replacing an ignored file.
+      runGit(root, ["merge", "--ff-only", "--no-autostash", "--no-overwrite-ignore", "-q", target])
     : runGit(root, ["fetch", "-q", ".", `${target}:${LOCAL_REF}`]);
   const to = git(root, ["rev-parse", "-q", "--verify", LOCAL_REF]) ?? from;
   if (moved.ok) {
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index fc7558954..5f2d57832 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -14,3 +14,5 @@
 {"schema":3,"ts":1798606024570,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":10,"lastConfirmed":1798606024570}
 {"schema":3,"ts":1798606600952,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":11,"lastConfirmed":1798606600952}
 {"schema":3,"ts":1798607836088,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":12,"lastConfirmed":1798607836088}
+{"schema":3,"ts":1798608052507,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":13,"lastConfirmed":1798608052507}
+{"schema":3,"ts":1798609292318,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":14,"lastConfirmed":1798609292318}
diff --git a/dist/commands/workflow/local-dev.js b/dist/commands/workflow/local-dev.js
index c5bc8d3e1..fa7477cc3 100644
--- a/dist/commands/workflow/local-dev.js
+++ b/dist/commands/workflow/local-dev.js
@@ -64,12 +64,12 @@ function lineFor(r, o, holder) {
         case "blocked": {
             const notMoved = `Local ${DEV}: not moved — ${r.behind} behind;`;
             if (r.reason === "occupied")
-                return `${notMoved} ${DEV} is checked out in ${holder}. Run ${rerun} there or after it is free.`;
+                return `${notMoved} ${DEV} is checked out in ${holder}. Run ${rerun} once that checkout is on another branch.`;
             if (r.reason !== "edited-files")
                 return `${notMoved} git refused the fast-forward. Run ${rerun} to see why.`;
             return o.routine === "failure-handover"
-                ? `Local ${DEV}: not moved — the failure record's edits touch files the update changes (expected after a failure handover on ${DEV}). Run ${rerun} once they are committed or moved.`
-                : `${notMoved} an uncommitted edit touches a file the update changes. Commit or move it, then run ${rerun}.`;
+                ? `Local ${DEV}: not moved — the failure record's edits touch files the update changes (expected after a failure handover on ${DEV}). Run ${rerun} once they are moved aside.`
+                : `${notMoved} an uncommitted or ignored file is in the way of the update. Move it aside, then run ${rerun}.`;
         }
         case "pending":
             return `Local ${DEV}: not checked — landing pending on close PR #${o.pendingPr}; run ${rerun} after it merges.`;
@@ -98,14 +98,30 @@ function report(o, state, rest = {}, holder) {
     const prefix = o.landed === undefined ? "" : `Your work landed on ${UPSTREAM} (${short(o.landed)}). `;
     return { ...r, line: `${prefix}${lineFor(r, o, holder)}` };
 }
-/** True when an uncommitted or untracked file of the main checkout is one the move changes. */
+/** True when `file` exists, or a file stands where one of its folders belongs. */
+function onDisk(file) {
+    try {
+        return fs.lstatSync(file, { throwIfNoEntry: false }) !== undefined;
+    }
+    catch (err) {
+        if (err instanceof Error && "code" in err && err.code === "ENOTDIR")
+            return true;
+        throw err;
+    }
+}
+/**
+ * True when the main checkout has an uncommitted edit to a file the move changes,
+ * or anything, ignored or not, at a path the move adds.
+ */
 function editsInTheWay(root, from, target) {
-    const paths = (args) => (git(root, args) ?? "").split("\n").filter((p) => p !== "");
-    const changed = new Set(paths(["diff", "--name-only", "--no-renames", from, target]));
-    return [
-        ...paths(["diff", "--name-only", "--no-renames", "HEAD"]),
-        ...paths(["ls-files", "--others", "--exclude-standard"]),
-    ].some((p) => changed.has(p));
+    const diff = (...args) => git(root, ["diff", "--name-only", "--no-renames", ...args]) ?? "";
+    const changed = new Set(diff(from, target).split("\n"));
+    return (diff("HEAD")
+        .split("\n")
+        .some((p) => p !== "" && changed.has(p)) ||
+        diff("-z", "--diff-filter=A", from, target)
+            .split("\0")
+            .some((p) => p !== "" && onDisk(path.join(root, p))));
 }
 /** Fetch, count and move local `dev` from `from`. */
 async function bringLevel(root, from, o, log) {
@@ -128,7 +144,8 @@ async function bringLevel(root, from, o, log) {
         return report(o, "equal", seen);
     const onDev = git(root, ["symbolic-ref", "-q", "--short", "HEAD"]) === DEV;
     const moved = onDev
-        ? runGit(root, ["merge", "--ff-only", "-q", target])
+        ? // The flags make git refuse instead of stashing an edit or replacing an ignored file.
+            runGit(root, ["merge", "--ff-only", "--no-autostash", "--no-overwrite-ignore", "-q", target])
         : runGit(root, ["fetch", "-q", ".", `${target}:${LOCAL_REF}`]);
     const to = git(root, ["rev-parse", "-q", "--verify", LOCAL_REF]) ?? from;
     if (moved.ok) {
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index 8b890e1cf..32ee25b40 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -184,3 +184,4 @@
 {"schema":3,"ts":1798544252073,"firstTs":1798544252073,"updates":1,"kind":"knowledge","key":"cursor-cloud-agent-puts-its-own-node-and-gh-ahead-of-the-image","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1365",".cursor/Dockerfile",".cursor/environment.json",".bkit/cloud.md"],"status":"ACTIVE","summary":"On a Cursor Cloud Agent, plain node is Cursor's own copy in /exec-daemon and not the version the Dockerfile installs in /usr/local/bin, and the Dockerfile's ENV PATH does not reach the agent","rootCause":"Cursor puts /exec-daemon ahead of /usr/local/bin in PATH. Agent shells search /home/ubuntu/.local/bin before it, because ~/.profile adds that folder. Hook commands start directly from Cursor's daemon and search /exec-daemon first. Cursor also replaces /usr/local/bin/gh with a link to its own gh.","remediation":"Link a tool that must win in agent shells into /home/ubuntu/.local/bin, as the last RUN of .cursor/Dockerfile does for node, npm and npx. Hook commands still run on Cursor's Node, so keep hook scripts working on that version. No environment variable names a Cursor cloud session, so the install command in .cursor/environment.json writes .bkit/.runtime-cursor for bkit runtime detect."}
 {"schema":3,"ts":1798546671605,"firstTs":1798546671605,"updates":1,"kind":"knowledge","key":"codex-cloud-runs-no-command-hooks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1397",".bkit/core/.bkit/cloud.md",".bkit/core/.bkit/providers.md"],"status":"ACTIVE","summary":"A Codex Cloud session runs no command hooks, from the repo's .codex/hooks.json or from ~/.codex/hooks.json, so bkit's agent guards do not run there","description":"Tried live with the home file written in a running session, and with the file already in a published environment before a new session. In both, git config --get core.hooksPath was not refused and a marker hook wrote nothing. The hooks were not marked as trusted, and --dangerously-bypass-hook-trust is refused with --cloud.","remediation":"Review every change from a Codex Cloud session as unguarded. The Git pre-push hook does run there."}
 {"schema":3,"ts":1798553665564,"firstTs":1798553665564,"updates":1,"kind":"knowledge","key":"permission-tests-fail-when-the-test-run-is-root","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/lib.test.ts",".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts"],"summary":"Tests that lock a file with chmod fail in a root container unless the test run drops root's file-permission override","description":"On a Linux cloud machine whose session runs as uid 0, 20 unit tests and one bats case that expect a permission error fail whatever the change is.","rootCause":"Root holds CAP_DAC_OVERRIDE and CAP_DAC_READ_SEARCH, so file modes do not stop it.","remediation":"Prefix vitest and `bkit tests` commands with `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Never prefix a git command, because the guard does not look behind it.","status":"ACTIVE"}
+{"schema":3,"ts":1798609195629,"firstTs":1798609195629,"updates":1,"kind":"knowledge","key":"git-ff-merge-overwrites-ignored-files-and-autostashes","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/local-dev.ts"],"summary":"git merge --ff-only replaces an ignored file and, with merge.autoStash=true, stashes an edit instead of refusing","description":"An unattended fast-forward of a user's checkout with plain `git merge --ff-only` can change files the user never committed.","rootCause":"git treats ignored files as expendable by default and honours the user's merge.autoStash setting.","remediation":"Pass `--no-autostash --no-overwrite-ignore` to the merge, so git refuses instead.","status":"ACTIVE"}
