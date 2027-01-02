diff --git a/.bkit/README.md b/.bkit/README.md
index b945a3d46..9eb5b95b5 100644
--- a/.bkit/README.md
+++ b/.bkit/README.md
@@ -28,6 +28,7 @@ Here is a typical cycle for `ISSUE-123` "Add feature X":
    - Links `.bkit/.env` (bkit's own token file) to the main checkout's copy, so the worktree can sign in.
    - Runs `direnv allow` when the worktree's `.envrc` matches the main checkout's.
    - Runs `pnpm install --frozen-lockfile`, unless `bkit.workflows.worktrees.install: false`.
+   - Runs the `package.json` script `bkit:worktree:setup`, when the project declares it. A failing script fails the setup.
 5. **Phase steps** — the workflow dispatches subagents: `@bkit-plan-generate`, then `@bkit-plan-review-1`, `-2` and `@bkit-plan-scope-check` in parallel, and so on. Each one writes to `docs/plans/{YYYYMM}/logs/{FID}/`. The orchestrator posts each completed step as a new tracker comment. `{YYYYMM}` is the canonical month bucket, taken at design start.
 6. **Phase summary** — `bkit workflows summary` writes the summary from the run's status rows, with a verdict (`PASS` / `CONCERNS` / `FAIL`). The workflow commits it as `chore(issue-123-…): summary bkit [skip ci]` for design / plan, or as `chore(issue-123-…): summary` for build/debug/ship. Build and debug push it in the same step, ship pushes it with its bookkeeping, and design and plan land it when the run closes.
 7. **Close Workflow** — the tracker issue moves to `In Review`, and the phase label stays. `/bkit-design` / `/bkit-plan` prune the worktree and delete `feat/issue-123-…`, which is merged into `dev`. `/bkit-build` / `/bkit-debug` keep the worktree.
diff --git a/.bkit/core/.bkit/README.md b/.bkit/core/.bkit/README.md
index 855d66d2d..79d5db706 100644
--- a/.bkit/core/.bkit/README.md
+++ b/.bkit/core/.bkit/README.md
@@ -28,6 +28,7 @@ Here is a typical cycle for `ISSUE-123` "Add feature X":
    - Links `.bkit/.env` (bkit's own token file) to the main checkout's copy, so the worktree can sign in.
    - Runs `direnv allow` when the worktree's `.envrc` matches the main checkout's.
    - Runs `pnpm install --frozen-lockfile`, unless `bkit.workflows.worktrees.install: false`.
+   - Runs the `package.json` script `bkit:worktree:setup`, when the project declares it. A failing script fails the setup.
 5. **Phase steps** — the workflow dispatches subagents: `@bkit-plan-generate`, then `@bkit-plan-review-1`, `-2` and `@bkit-plan-scope-check` in parallel, and so on. Each one writes to `docs/plans/{YYYYMM}/logs/{FID}/`. The orchestrator posts each completed step as a new tracker comment. `{YYYYMM}` is the canonical month bucket, taken at design start.
 6. **Phase summary** — `bkit workflows summary` writes the summary from the run's status rows, with a verdict (`PASS` / `CONCERNS` / `FAIL`). The workflow commits it as `chore(issue-123-…): summary bkit [skip ci]` for design / plan, or as `chore(issue-123-…): summary` for build/debug/ship. Build and debug push it in the same step, ship pushes it with its bookkeeping, and design and plan land it when the run closes.
 7. **Close Workflow** — the tracker issue moves to `In Review`, and the phase label stays. `/bkit-design` / `/bkit-plan` prune the worktree and delete `feat/issue-123-…`, which is merged into `dev`. `/bkit-build` / `/bkit-debug` keep the worktree.
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 3bc98aaad..161d58fe6 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1443,7 +1443,7 @@ All phase workflows run in `.worktrees/{FID}` (gitignored), with one worktree pe
 | --- | --- | --- |
 | `created` | `--worktrees`, no `.worktrees/{FID}` | `git worktree prune`; adds the existing local `feat/{FID}`, else tracks `origin/feat/{FID}`, else cuts `feat/{FID}` off the base: a freshly fetched `origin/dev` (explicit refspec — a clone whose fetch refspec skips `dev` still gets a current base; origin unreachable → exit 4, nothing minted), or local `dev` when it is a fast-forward of `origin/dev` — dev pushes wait for a human, so local `dev` routinely holds commits `origin/dev` lacks; push `dev` before the feature PR. Local `dev` diverged from `origin/dev` → `origin/dev`, narrated. Writes the `.worktree-owned` marker in `{OUTBOX}` |
 | `resumed` | `--worktrees`, `.worktrees/{FID}` registered | Design, plan and build fetch `origin/dev`, handle leftovers as described below, then rebase onto the same base as a new worktree. Debug preserves the branch history. Ship skips this rebase. `engine-call` rows appended to the end of the tracked `status.jsonl` and `friction` rows appended to the end of the tracked `.bkit/friction.jsonl` after the carry commit are cut from those files before the rebase and appended again after it, not stashed, so a dev that appended to the same file cannot leave conflict markers or a stash entry behind; a rebase that stops part-way keeps them out of the tree. Setup writes nothing into the tree while it leaves a rebase in progress, because `git rebase --continue` refuses while a tracked file has unstaged changes and the run's `rebase-resolve-log.md` is tracked once a run commits it: the rows and setup's stopped note go to `bkit-rebase-note.md` in the worktree's git dir, and `bkit branches rebase --log-file` writes them ahead of its own lines once the rebase finishes or aborts. A conflict leaves the rebase in progress and returns exit 3 (§ Rebase Conflict Tiering). Setup returns exit 9 if it cannot set aside the leftovers or start the rebase. A refused fix step (Step 9 or the holistic fix) is re-reached through the verify before it, and that re-run counts as one verify round. A plain directory at the path → exit 10, never rebases the main checkout |
-| `adopted` | no `--worktrees` (cloud), or the session already sits on the target `feat/{FID}` in a linked worktree (so a host-made worktree is used, never added twice), or ship / debug sits on it in the main checkout. Under `--worktrees` (or `--detect` resolving to worktrees), design / plan / build in the main checkout on `feat/{FID}` are refused (exit 7) | works in place on the current branch; `worktreePath` = the session's own checkout (a linked worktree when the session runs in one, else the repo root); no copy, no install. Design, plan and build on a clean `dev` first switch to `feat/{FID}`: the local one, else `origin`'s, else a new one off the base, freshly fetched |
+| `adopted` | no `--worktrees` (cloud), or the session already sits on the target `feat/{FID}` in a linked worktree (so a host-made worktree is used, never added twice), or ship / debug sits on it in the main checkout. Under `--worktrees` (or `--detect` resolving to worktrees), design / plan / build in the main checkout on `feat/{FID}` are refused (exit 7) | works in place on the current branch; `worktreePath` = the session's own checkout (a linked worktree when the session runs in one, else the repo root); no copy, no install. Design, plan and build on a clean `dev` first switch to `feat/{FID}`: the local one, else `origin`'s, else a new one off the base, freshly fetched. Untracked `tmp/bkit-comment-*.md` files and an untracked `.bkit/friction.jsonl`, which bkit's own Step 1 writes, do not make `dev` unclean |
 
 Before a resume rebase, setup checks which untracked `.gitignore` files the carry commit needs. It keeps a rule file if removing it would expose a file Git already ignores, accounting for nested rules, the configured excludes file and the tracked rules that cleanup restores. If cleanup would hide a selected rule from a retry, or setup cannot verify that `core.excludesFile` names the same regular file before and after cleanup, it preserves user files and the index. The failure handler may still write its sentinel and diagnostic log. The check accepts ordinary repository-relative paths, including alternate case spellings on case-insensitive filesystems, and refuses paths through symbolic links or `..` components. The ignored files stay on disk through later resumes.
 
diff --git a/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts b/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
index 808e13b8d..3041ff89e 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
@@ -9,6 +9,7 @@ import * as path from "node:path";
 
 import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
 import { gatePackage, useGateRunner } from "../../../../../vitest.gate-fixture";
+import { requireTsx } from "../../../../../vitest.tsx-bin";
 
 import { runCommand } from "../lib";
 import { PACKAGE_RUNNER } from "../../shared/package-manager";
@@ -2759,4 +2760,103 @@ describe("bkit worktrees setup — no worktrees, starting on dev", () => {
     expect(head(f.repo)).toBe(tip);
     expect(fs.existsSync(path.join(f.repo, "held.txt"))).toBe(false);
   });
+
+  const untrackedFiles = (f: Fixture) =>
+    git(f.repo, "ls-files", "--others", "--exclude-standard").split("\n").filter(Boolean);
+
+  it(
+    "a run without worktrees leaves a dev that holds only the files of its own first step",
+    async () => {
+      const f = cleanOnDev();
+      advanceDev(f, ".gitignore", ".worktrees/\n");
+      advanceDev(f, "package.json", '{"private":true,"bkit":{"tracker":{"default":"github"}}}\n');
+      git(f.repo, "pull", "-q", "origin", "dev");
+      // The tracker is unavailable: this `gh` answers first on PATH and fails every call.
+      const ghCalls = path.join(path.dirname(stubLog), "gh.log");
+      const gh = path.join(path.dirname(stubLog), "gh");
+      fs.writeFileSync(
+        gh,
+        `#!/bin/sh\necho "$*" >> "${ghCalls}"\necho "HTTP 503: unavailable" >&2\nexit 1\n`,
+      );
+      fs.chmodSync(gh, 0o755);
+      const cli = (...args: string[]) => {
+        const res = spawnSync(
+          requireTsx(),
+          [path.resolve(".bkit/core/engine/cli.ts"), ...args, "--json"],
+          {
+            cwd: f.repo,
+            encoding: "utf-8",
+            env: {
+              ...process.env,
+              BKIT_ENGINE_JOURNAL: "off",
+              BKIT_NO_UPDATE_CHECK: "1",
+              BKIT_GH_TOKEN: "disposable-fixture-token",
+            },
+          },
+        );
+        expect(res.status, res.stderr).toBe(0);
+        return JSON.parse(res.stdout);
+      };
+      const { sessionDir } = cli("repo", "info");
+
+      const comment = cli(
+        "issues",
+        "comment",
+        "--post",
+        "--issue=42",
+        "--workflow=build",
+        "--step-number=1",
+        "--step-title=Start Workflow",
+        `--session-dir=${sessionDir}`,
+      );
+      expect(comment.tracker).toMatchObject({ done: false });
+      expect(fs.readFileSync(ghCalls, "utf-8")).not.toBe("");
+      const commentFile = path.relative(f.repo, comment.commentFile);
+      expect(commentFile).toMatch(/^tmp\/bkit-comment-[0-9a-f]+\.md$/);
+      expect(untrackedFiles(f).sort()).toEqual([".bkit/friction.jsonl", commentFile].sort());
+
+      const r = await setup(f.repo, "build");
+      expect(r.code, r.err).toBe(0);
+      expect(r.json).toMatchObject({ mode: "adopted", branch: BRANCH, worktreePath: f.repo });
+      expect(current(f)).toBe(BRANCH);
+    },
+    localLimit(60_000),
+  );
+
+  it(
+    "a run without worktrees refuses one more untracked file in tmp and names only that file",
+    async () => {
+      const f = cleanOnDev();
+      const own = "tmp/bkit-comment-0123456789ab.md";
+      const friction = ".bkit/friction.jsonl";
+      const write = (file: string, body: string) => {
+        fs.mkdirSync(path.dirname(path.join(f.repo, file)), { recursive: true });
+        fs.writeFileSync(path.join(f.repo, file), body);
+      };
+      write(own, "comment\n");
+      write(friction, "{}\n");
+      write("tmp/other-note.md", "mine\n");
+
+      const r = await setup(f.repo, "build");
+      expect(r.code, r.err).toBe(7);
+      expect(r.err).toContain("tmp/other-note.md");
+      expect(r.err).not.toContain(own);
+      expect(r.err).not.toContain(friction);
+      expect(current(f)).toBe("dev");
+
+      // A tracked friction.jsonl with changes is the project's own work.
+      fs.rmSync(path.join(f.repo, "tmp/other-note.md"));
+      git(f.repo, "add", friction);
+      git(f.repo, "commit", "-q", "-m", "track friction");
+      write(friction, '{"changed":true}\n');
+      expect(untrackedFiles(f)).toEqual([own]);
+
+      const tracked = await setup(f.repo, "build");
+      expect(tracked.code, tracked.err).toBe(7);
+      expect(tracked.err).toContain(friction);
+      expect(tracked.err).not.toContain(own);
+      expect(current(f)).toBe("dev");
+    },
+    localLimit(60_000),
+  );
 });
diff --git a/.bkit/core/engine/commands/workflow/worktrees.ts b/.bkit/core/engine/commands/workflow/worktrees.ts
index b14539ee7..24a4084a1 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.ts
@@ -2600,12 +2600,28 @@ export const worktreesCommand: CommandSpec = {
           // Design, plan and build leave a clean dev for the feature branch.
           const leavesDev = checkedOut === DEV && workflow !== "ship" && workflow !== "debug";
           if (leavesDev) {
-            const dirty = runGit(adoptRoot, ["status", "--porcelain"]);
-            if (!dirty.ok || dirty.stdout.trim() !== "") {
+            // `--no-renames` keeps each NUL-separated entry to one status and one file name.
+            const dirty = cleanupRead(adoptRoot, [
+              "status",
+              "--porcelain",
+              "-z",
+              "--no-renames",
+              "--untracked-files=all",
+            ]);
+            // bkit's own first step writes the comment body file and, on a failure, the friction ledger.
+            const blocking = dirty.stdout
+              .split("\0")
+              .filter(
+                (entry) =>
+                  entry !== "" &&
+                  entry !== `?? ${APPEND_LEDGERS.friction.file}` &&
+                  !/^\?\? tmp\/bkit-comment-[^/]*\.md$/.test(entry),
+              );
+            if (!dirty.ok || blocking.length > 0) {
               throw new CommandError(
                 EXIT_REFUSED,
                 dirty.ok
-                  ? `adopt mode: ${DEV} has uncommitted changes — commit, stash, or discard them first:\n${dirty.stdout}`
+                  ? `adopt mode: ${DEV} has uncommitted changes — commit, stash, or discard them first:\n${blocking.join("\n")}`
                   : `adopt mode: cannot read the status of ${DEV}: ${dirty.stderr}`,
               );
             }
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index b2e659b26..9644c9220 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -76,3 +76,5 @@
 {"schema":3,"ts":1798896273998,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":18,"lastConfirmed":1798896273998}
 {"schema":3,"ts":1798896684194,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":19,"lastConfirmed":1798896684194}
 {"schema":3,"ts":1798897779637,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":20,"lastConfirmed":1798897779637}
+{"schema":3,"ts":1798898072545,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":21,"lastConfirmed":1798898072545}
+{"schema":3,"ts":1798898473592,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":22,"lastConfirmed":1798898473592}
diff --git a/.bkit/version b/.bkit/version
index be2efe768..0c5a9616f 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,8 +211,8 @@
     ".bkit/providers.md": "28535b8b9d7c23e02bbe2e0a916ce5174cfdfb5532dc75e6ab3d8894c58d792b",
     ".bkit/prompts.md": "f1cbf27b2c1e21e6c207c659a6df99338767008f8501d40ea88f3ca4a025231c",
     ".bkit/trackers.md": "f501a3a345e46aeefda36b5938843d2ac1bb765cb8f1ded3c77e30ae964f5d4d",
-    ".bkit/workflows.md": "a99c38decbecf6d53c7381bea1af5733ea3badbf8d0d992655267de31451bc4d",
-    ".bkit/README.md": "88f61d2b4b8f2f99d113e30c2e4c8edcfe3b648682c81eb4755f5c6ca8998c65",
+    ".bkit/workflows.md": "4288d97389ad8630d79740040f32f6ca04920e16bc5d572f337dd72eb447cc66",
+    ".bkit/README.md": "24f27d079f9a56a1a7f62f9dd6310be4a9c69977193c971fcc20ead64ff143d4",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "57e18cf28b0ed950aea428eaad77ba5879e46c465d82be7fa3c7386996b9df77",
     ".claude/hooks/bkit-guardrails.cjs": "3046e977f749d6ba84dfccc41e806a7fc5e00dba9344f576d796340338e5d746",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index ef454d7aa..83cbfbd05 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1443,7 +1443,7 @@ All phase workflows run in `.worktrees/{FID}` (gitignored), with one worktree pe
 | --- | --- | --- |
 | `created` | `--worktrees`, no `.worktrees/{FID}` | `git worktree prune`; adds the existing local `feat/{FID}`, else tracks `origin/feat/{FID}`, else cuts `feat/{FID}` off the base: a freshly fetched `origin/dev` (explicit refspec — a clone whose fetch refspec skips `dev` still gets a current base; origin unreachable → exit 4, nothing minted), or local `dev` when it is a fast-forward of `origin/dev` — dev pushes wait for a human, so local `dev` routinely holds commits `origin/dev` lacks; push `dev` before the feature PR. Local `dev` diverged from `origin/dev` → `origin/dev`, narrated. Writes the `.worktree-owned` marker in `{OUTBOX}` |
 | `resumed` | `--worktrees`, `.worktrees/{FID}` registered | Design, plan and build fetch `origin/dev`, handle leftovers as described below, then rebase onto the same base as a new worktree. Debug preserves the branch history. Ship skips this rebase. `engine-call` rows appended to the end of the tracked `status.jsonl` and `friction` rows appended to the end of the tracked `.bkit/friction.jsonl` after the carry commit are cut from those files before the rebase and appended again after it, not stashed, so a dev that appended to the same file cannot leave conflict markers or a stash entry behind; a rebase that stops part-way keeps them out of the tree. Setup writes nothing into the tree while it leaves a rebase in progress, because `git rebase --continue` refuses while a tracked file has unstaged changes and the run's `rebase-resolve-log.md` is tracked once a run commits it: the rows and setup's stopped note go to `bkit-rebase-note.md` in the worktree's git dir, and `bkit branches rebase --log-file` writes them ahead of its own lines once the rebase finishes or aborts. A conflict leaves the rebase in progress and returns exit 3 (§ Rebase Conflict Tiering). Setup returns exit 9 if it cannot set aside the leftovers or start the rebase. A refused fix step (Step 9 or the holistic fix) is re-reached through the verify before it, and that re-run counts as one verify round. A plain directory at the path → exit 10, never rebases the main checkout |
-| `adopted` | no `--worktrees` (cloud), or the session already sits on the target `feat/{FID}` in a linked worktree (so a host-made worktree is used, never added twice), or ship / debug sits on it in the main checkout. Under `--worktrees` (or `--detect` resolving to worktrees), design / plan / build in the main checkout on `feat/{FID}` are refused (exit 7) | works in place on the current branch; `worktreePath` = the session's own checkout (a linked worktree when the session runs in one, else the repo root); no copy, no install. Design, plan and build on a clean `dev` first switch to `feat/{FID}`: the local one, else `origin`'s, else a new one off the base, freshly fetched |
+| `adopted` | no `--worktrees` (cloud), or the session already sits on the target `feat/{FID}` in a linked worktree (so a host-made worktree is used, never added twice), or ship / debug sits on it in the main checkout. Under `--worktrees` (or `--detect` resolving to worktrees), design / plan / build in the main checkout on `feat/{FID}` are refused (exit 7) | works in place on the current branch; `worktreePath` = the session's own checkout (a linked worktree when the session runs in one, else the repo root); no copy, no install. Design, plan and build on a clean `dev` first switch to `feat/{FID}`: the local one, else `origin`'s, else a new one off the base, freshly fetched. Untracked `tmp/bkit-comment-*.md` files and an untracked `.bkit/friction.jsonl`, which bkit's own Step 1 writes, do not make `dev` unclean |
 
 Before a resume rebase, setup checks which untracked `.gitignore` files the carry commit needs. It keeps a rule file if removing it would expose a file Git already ignores, accounting for nested rules, the configured excludes file and the tracked rules that cleanup restores. If cleanup would hide a selected rule from a retry, or setup cannot verify that `core.excludesFile` names the same regular file before and after cleanup, it preserves user files and the index. The failure handler may still write its sentinel and diagnostic log. The check accepts ordinary repository-relative paths, including alternate case spellings on case-insensitive filesystems, and refuses paths through symbolic links or `..` components. The ignored files stay on disk through later resumes.
 
diff --git a/dist/commands/workflow/worktrees.js b/dist/commands/workflow/worktrees.js
index d6ccd869e..6123bf35f 100644
--- a/dist/commands/workflow/worktrees.js
+++ b/dist/commands/workflow/worktrees.js
@@ -2243,10 +2243,23 @@ export const worktreesCommand = {
                     // Design, plan and build leave a clean dev for the feature branch.
                     const leavesDev = checkedOut === DEV && workflow !== "ship" && workflow !== "debug";
                     if (leavesDev) {
-                        const dirty = runGit(adoptRoot, ["status", "--porcelain"]);
-                        if (!dirty.ok || dirty.stdout.trim() !== "") {
+                        // `--no-renames` keeps each NUL-separated entry to one status and one file name.
+                        const dirty = cleanupRead(adoptRoot, [
+                            "status",
+                            "--porcelain",
+                            "-z",
+                            "--no-renames",
+                            "--untracked-files=all",
+                        ]);
+                        // bkit's own first step writes the comment body file and, on a failure, the friction ledger.
+                        const blocking = dirty.stdout
+                            .split("\0")
+                            .filter((entry) => entry !== "" &&
+                            entry !== `?? ${APPEND_LEDGERS.friction.file}` &&
+                            !/^\?\? tmp\/bkit-comment-[^/]*\.md$/.test(entry));
+                        if (!dirty.ok || blocking.length > 0) {
                             throw new CommandError(EXIT_REFUSED, dirty.ok
-                                ? `adopt mode: ${DEV} has uncommitted changes — commit, stash, or discard them first:\n${dirty.stdout}`
+                                ? `adopt mode: ${DEV} has uncommitted changes — commit, stash, or discard them first:\n${blocking.join("\n")}`
                                 : `adopt mode: cannot read the status of ${DEV}: ${dirty.stderr}`);
                         }
                     }
