diff --git a/.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts b/.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts
index b3e0418a6..410788f0a 100644
--- a/.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts
+++ b/.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts
@@ -161,4 +161,97 @@ describe("ledger selection boundaries", () => {
     expect(() => checkOnlyBookkeeping(root, { ...allowed, fid: "INVALID" })).toThrow(/--fid/);
     expect(() => checkOnlyBookkeeping(root, { ...allowed, month: "20261" })).toThrow(/--month/);
   });
+
+  it("subdirectory root checks HEAD ancestors relative to root", () => {
+    const replacedRoot = repo();
+    put(replacedRoot, "sub/parent", "tracked ancestor\n");
+    git(replacedRoot, "add", "--", "sub/parent");
+    git(replacedRoot, "commit", "-q", "-m", "tracked ancestor");
+    git(replacedRoot, "rm", "-q", "--", "sub/parent");
+    put(replacedRoot, "sub/parent/child.md", "replacement child\n");
+    put(replacedRoot, "sub/parent/deeper/child.md", "deeper child\n");
+    const replacedSub = path.join(replacedRoot, "sub");
+    const beforeHead = git(replacedRoot, "rev-parse", "HEAD");
+    const index = path.join(replacedRoot, ".git/index");
+    const beforeIndex = fs.readFileSync(index);
+    for (const name of ["parent/child.md", "parent/deeper/child.md"]) {
+      expect(() => commitPath(replacedSub, name)).toThrow(CommandError);
+      expect(() => commitPath(replacedSub, name)).toThrow(/ancestor/);
+      expect(git(replacedRoot, "rev-parse", "HEAD")).toBe(beforeHead);
+      expect(fs.readFileSync(index)).toEqual(beforeIndex);
+    }
+    expect(git(replacedRoot, "diff", "--cached", "--name-status")).toBe("D\tsub/parent");
+
+    const nestedRoot = repo();
+    put(nestedRoot, "shared", "top-level blob\n");
+    put(nestedRoot, "sub/shared/nested.md", "initial nested\n");
+    put(nestedRoot, "sub/:(top)/nested.md", "initial magic\n");
+    git(
+      nestedRoot,
+      "--literal-pathspecs",
+      "add",
+      "--",
+      "shared",
+      "sub/shared/nested.md",
+      "sub/:(top)/nested.md",
+    );
+    git(nestedRoot, "commit", "-q", "-m", "nested fixture");
+    changes(nestedRoot);
+    put(nestedRoot, "sub/shared/nested.md", "updated nested\n");
+    put(nestedRoot, "sub/:(top)/nested.md", "updated magic\n");
+    const nestedSub = path.join(nestedRoot, "sub");
+    expect(commitPath(nestedSub, "shared/nested.md").outcome).toBe("committed");
+    expect(git(nestedRoot, "diff-tree", "--no-commit-id", "--name-only", "-r", "HEAD")).toBe(
+      "sub/shared/nested.md",
+    );
+    expect(commitPath(nestedSub, ":(top)/nested.md").outcome).toBe("committed");
+    expect(git(nestedRoot, "diff-tree", "--no-commit-id", "--name-only", "-r", "HEAD")).toBe(
+      "sub/:(top)/nested.md",
+    );
+    expect(git(nestedRoot, "diff", "--cached", "--name-only")).toBe("staged.md");
+  });
+
+  it("non-directory and symlink-loop path ancestors fail with EXIT_STAGE", async () => {
+    const { runCommand } = await import("../lib");
+    const { EXIT_STAGE, ledgersCommand } = await import("./ledgers");
+    const root = repo();
+    changes(root);
+    fs.symlinkSync("loop-b", path.join(root, "loop-a"));
+    fs.symlinkSync("loop-a", path.join(root, "loop-b"));
+    const beforeHead = git(root, "rev-parse", "HEAD");
+    const index = path.join(root, ".git/index");
+    const beforeIndex = fs.readFileSync(index);
+    for (const name of ["tracked.md/child.md", "loop-a/child.md"]) {
+      const out: string[] = [];
+      const err: string[] = [];
+      const code = await runCommand(
+        [
+          "ledgers",
+          "commit",
+          `--root=${root}`,
+          "--month=202611",
+          "--fid=1057-fixture",
+          "--mode=commit",
+          "--message=fixture literal path",
+          `--path=${name}`,
+        ],
+        [ledgersCommand],
+        {
+          classicVerbs: new Set(),
+          cwd: root,
+          io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+          journal: { call() {}, failure() {} },
+        },
+      );
+      expect(code).toBe(EXIT_STAGE);
+      expect(code).toBe(4);
+      expect(out).toEqual([]);
+      const stderr = err.join("");
+      expect(stderr).toContain("[bkit-ledgers]");
+      expect(stderr).toContain("--path");
+      expect(git(root, "rev-parse", "HEAD")).toBe(beforeHead);
+      expect(fs.readFileSync(index)).toEqual(beforeIndex);
+    }
+    expect(git(root, "diff", "--cached", "--name-only")).toBe("staged.md");
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/ledgers.ts b/.bkit/core/engine/commands/workflow/ledgers.ts
index ed029c810..c100d670f 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.ts
@@ -1218,12 +1218,30 @@ function commitOnePath(o: BookkeepingCommit, log: (m: string) => void): Bookkeep
     throw new CommandError(EXIT_EMPTY, `--path is outside the checkout: ${rel}`);
   }
   const tracked = gitRaw(root, ["--literal-pathspecs", "ls-files", "-z", "--", inside]);
-  const headEntry = gitRaw(root, ["--literal-pathspecs", "ls-tree", "-z", "HEAD", "--", inside]);
-  const stat = fs.lstatSync(abs, { throwIfNoEntry: false });
+  const hasHead = gitRaw(root, ["rev-parse", "-q", "--verify", "HEAD"]).status === 0;
+  const headEntry = hasHead
+    ? gitRaw(root, ["--literal-pathspecs", "ls-tree", "-z", "HEAD", "--", inside])
+    : undefined;
+  let stat: fs.Stats | undefined;
+  try {
+    stat = fs.lstatSync(abs, { throwIfNoEntry: false });
+  } catch (err: unknown) {
+    const code =
+      typeof err === "object" && err !== null && "code" in err && typeof err.code === "string"
+        ? err.code
+        : undefined;
+    if (code !== "ENOENT") {
+      throw new CommandError(
+        EXIT_STAGE,
+        `--path cannot be inspected${code ? ` (${code})` : ""}: ${inside}`,
+      );
+    }
+  }
   if (
     tracked.status !== 0 ||
     tracked.stdout.split("\0").some((name) => name !== "" && name !== inside) ||
-    headEntry.stdout.startsWith("040000 tree ") ||
+    (headEntry !== undefined &&
+      (headEntry.status !== 0 || headEntry.stdout.startsWith("040000 tree "))) ||
     (stat !== undefined && !stat.isFile() && !stat.isSymbolicLink()) ||
     (stat === undefined && tracked.stdout !== `${inside}\0`)
   ) {
@@ -1231,11 +1249,15 @@ function commitOnePath(o: BookkeepingCommit, log: (m: string) => void): Bookkeep
   }
   for (let parent = path.dirname(inside); parent !== "."; parent = path.dirname(parent)) {
     const indexedParent = gitRaw(root, ["--literal-pathspecs", "ls-files", "-z", "--", parent]);
-    const headParent = gitRaw(root, ["cat-file", "-t", `HEAD:${parent}`]);
+    const headParent = hasHead
+      ? gitRaw(root, ["--literal-pathspecs", "ls-tree", "-z", "HEAD", "--", parent])
+      : undefined;
     if (
       indexedParent.status !== 0 ||
       indexedParent.stdout.split("\0").includes(parent) ||
-      (headParent.status === 0 && headParent.stdout.trim() !== "tree")
+      (headParent !== undefined &&
+        (headParent.status !== 0 ||
+          (headParent.stdout !== "" && !headParent.stdout.startsWith("040000 tree "))))
     ) {
       throw new CommandError(EXIT_STAGE, `--path replaces a tracked file ancestor: ${parent}`);
     }
diff --git a/dist/commands/workflow/ledgers.js b/dist/commands/workflow/ledgers.js
index ba4242424..59a53938c 100644
--- a/dist/commands/workflow/ledgers.js
+++ b/dist/commands/workflow/ledgers.js
@@ -966,21 +966,40 @@ function commitOnePath(o, log) {
         throw new CommandError(EXIT_EMPTY, `--path is outside the checkout: ${rel}`);
     }
     const tracked = gitRaw(root, ["--literal-pathspecs", "ls-files", "-z", "--", inside]);
-    const headEntry = gitRaw(root, ["--literal-pathspecs", "ls-tree", "-z", "HEAD", "--", inside]);
-    const stat = fs.lstatSync(abs, { throwIfNoEntry: false });
+    const hasHead = gitRaw(root, ["rev-parse", "-q", "--verify", "HEAD"]).status === 0;
+    const headEntry = hasHead
+        ? gitRaw(root, ["--literal-pathspecs", "ls-tree", "-z", "HEAD", "--", inside])
+        : undefined;
+    let stat;
+    try {
+        stat = fs.lstatSync(abs, { throwIfNoEntry: false });
+    }
+    catch (err) {
+        const code = typeof err === "object" && err !== null && "code" in err && typeof err.code === "string"
+            ? err.code
+            : undefined;
+        if (code !== "ENOENT") {
+            throw new CommandError(EXIT_STAGE, `--path cannot be inspected${code ? ` (${code})` : ""}: ${inside}`);
+        }
+    }
     if (tracked.status !== 0 ||
         tracked.stdout.split("\0").some((name) => name !== "" && name !== inside) ||
-        headEntry.stdout.startsWith("040000 tree ") ||
+        (headEntry !== undefined &&
+            (headEntry.status !== 0 || headEntry.stdout.startsWith("040000 tree "))) ||
         (stat !== undefined && !stat.isFile() && !stat.isSymbolicLink()) ||
         (stat === undefined && tracked.stdout !== `${inside}\0`)) {
         throw new CommandError(EXIT_STAGE, `--path must name one file: ${inside}`);
     }
     for (let parent = path.dirname(inside); parent !== "."; parent = path.dirname(parent)) {
         const indexedParent = gitRaw(root, ["--literal-pathspecs", "ls-files", "-z", "--", parent]);
-        const headParent = gitRaw(root, ["cat-file", "-t", `HEAD:${parent}`]);
+        const headParent = hasHead
+            ? gitRaw(root, ["--literal-pathspecs", "ls-tree", "-z", "HEAD", "--", parent])
+            : undefined;
         if (indexedParent.status !== 0 ||
             indexedParent.stdout.split("\0").includes(parent) ||
-            (headParent.status === 0 && headParent.stdout.trim() !== "tree")) {
+            (headParent !== undefined &&
+                (headParent.status !== 0 ||
+                    (headParent.stdout !== "" && !headParent.stdout.startsWith("040000 tree "))))) {
             throw new CommandError(EXIT_STAGE, `--path replaces a tracked file ancestor: ${parent}`);
         }
     }
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index f1b966636..33f46899d 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -492,3 +492,5 @@
 {"schema":3,"ts":1796017991227,"firstTs":1794384383935,"updates":2,"kind":"deferral","key":"922-pre-push-load-challenge-low-bkit-core-engine-checks-tips-catalogue-ts-475","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"utility:bkit-utility-update-deferrals"},"references":["922-pre-push-load"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A repo whose hook copy predates the log block entirely (no `BKIT_PRE_PUSH_LOGGED`) gets the `pre-push-direnv` tip asking it to \"replace the log block\", a block its hook does not have, so the agent following the ask has nothing to replace","description":"LOW build challenge finding at .bkit/core/engine/checks/tips/catalogue.ts:652: A repo whose hook copy predates the log block entirely (no `BKIT_PRE_PUSH_LOGGED`) gets the `pre-push-direnv` tip asking it to \"replace the log block\", a block its hook does not have, so the agent following the ask has nothing to replace. Done when: Either `fires` requires `BKIT_PRE_PUSH_LOGGED` in the hook, or the `ask` says to add the template's log block below `set -e` when the hook has none, or replace it when it has one; `dist/checks/tips/catalogue.js` rebuilt to match.","source":".bkit/core/engine/checks/tips/catalogue.ts:652","status":"OPEN"}
 {"schema":3,"ts":1796017991228,"firstTs":1794384383934,"updates":2,"kind":"deferral","key":"922-pre-push-load-challenge-low-bkit-core-engine-checks-tips-catalogue-ts-480","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"utility:bkit-utility-update-deferrals"},"references":["922-pre-push-load"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The `pre-push-direnv` tip goes silent for any hook that mentions `direnv exec` anywhere (a comment, or a repo extra such as `direnv exec . pnpm ...`), so a stale log block that still runs `sh \"$0\" \"$@\"` never gets the tip","description":"LOW build challenge finding at .bkit/core/engine/checks/tips/catalogue.ts:659: The `pre-push-direnv` tip goes silent for any hook that mentions `direnv exec` anywhere (a comment, or a repo extra such as `direnv exec . pnpm ...`), so a stale log block that still runs `sh \"$0\" \"$@\"` never gets the tip. Done when: `fires` matches the inner-run line itself (e.g. `direnv exec . sh \"$0\"`) rather than the bare substring `direnv exec`, in `.bkit/core/engine/checks/tips/catalogue.ts` and the rebuilt `dist/checks/tips/catalogue.js`, and bkit's own repo still does not fire it.","source":".bkit/core/engine/checks/tips/catalogue.ts:659","status":"OPEN"}
 {"schema":3,"ts":1796017991229,"firstTs":1794458052291,"updates":2,"kind":"deferral","key":"922-pre-push-load-challenge-low-bkit-core-engine-checks-after-github-ts-358","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"utility:bkit-utility-update-deferrals"},"references":["922-pre-push-load"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"On every push, `bkit check` runs after the hook has unset `BKIT_GH_TOKEN`, so `ghAsEngine` falls back to the shell's `GH_TOKEN` or the `gh` keyring and `buildGithubProjectTokenScopeAdvisory` probes the wrong token: a `GH_TOKEN` without the `project` scope prints \"Give `BKIT_GH_TOKEN` Projects read & write\" into `tmp/pre-push.log` although the PAT is fine, and an agent reading the log rotates a working token. Only the `gh-mcp` advisory got the `BKIT_PRE_PUSH_LOGGED` skip","description":"LOW build challenge finding at .bkit/core/engine/checks/after/github.ts:369: On every push, `bkit check` runs after the hook has unset `BKIT_GH_TOKEN`, so `ghAsEngine` falls back to the shell's `GH_TOKEN` or the `gh` keyring and `buildGithubProjectTokenScopeAdvisory` probes the wrong token: a `GH_TOKEN` without the `project` scope prints \"Give `BKIT_GH_TOKEN` Projects read & write\" into `tmp/pre-push.log` although the PAT is fine, and an agent reading the log rotates a working token. Only the `gh-mcp` advisory got the `BKIT_PRE_PUSH_LOGGED` skip. Done when: `buildGithubProjectTokenScopeAdvisory` returns `null` when `BKIT_PRE_PUSH_LOGGED` is set (beside its `isCloudOrCi()` short-circuit), the same as `detectGhMcpToken`'s call site in `runPostInstallCheck`, and `dist/checks/after/github.js` is rebuilt; no other `bkit check` advisory names `BKIT_GH_TOKEN` while that token is unset on purpose.","source":".bkit/core/engine/checks/after/github.ts:369","status":"OPEN"}
+{"schema":3,"ts":1796120159078,"firstTs":1796120159078,"updates":1,"kind":"deferral","key":"1057-ledger-commit-leftovers-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-1250","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1057-ledger-commit-leftovers"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`commitOnePath` checks ignore status with non-literal `isIgnoredPath` (`git check-ignore`), falsely refusing a non-ignored file named `:(top)foo.md` or `:/foo.md` when `.gitignore` ignores `foo.md` and missing the gitignored guard for an ignored file named `:(top)`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/ledgers.ts:1250: `commitOnePath` checks ignore status with non-literal `isIgnoredPath` (`git check-ignore`), falsely refusing a non-ignored file named `:(top)foo.md` or `:/foo.md` when `.gitignore` ignores `foo.md` and missing the gitignored guard for an ignored file named `:(top)`. Done when: `commitOnePath` checks whether an existing on-disk file is untracked and gitignored with `--literal-pathspecs` (`gitRaw(root, [\"--literal-pathspecs\", \"ls-files\", \"-z\", \"--others\", \"--ignored\", \"--exclude-standard\", \"--\", inside])`, refusing when `status !== 0 || stdout !== \"\"`), so a real non-ignored file named `:(top)foo.md` commits alone when `.gitignore` ignores `foo.md`, an ignored file named `:(top)` is refused with `--path is gitignored` before `git add`, and `literalBoundary()` in `ledger-boundaries.test.ts` also covers ignore and listing commands (`.bkit/core/.bkit/workflows.md` § Key Decisions — Bookkeeping selection, `docs/testing.md` § Validated means executed). `dist/commands/workflow/ledgers.js` is rebuilt to match.","source":".bkit/core/engine/commands/workflow/ledgers.ts:1250","status":"OPEN"}
+{"schema":3,"ts":1796120159081,"firstTs":1796120159081,"updates":1,"kind":"deferral","key":"1057-ledger-commit-leftovers-challenge-low-bkit-core-engine-commands-lib-ts-564","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1057-ledger-commit-leftovers"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`resolveActiveRun`'s explicit `--file` branch reads any `status.jsonl` before validating its path layout and accepts paths outside the repository or conflicting with `--fid`, letting a refused CLI command append `engine-call` or `friction` rows into another repository's or feature's run books","description":"LOW build challenge finding at .bkit/core/engine/commands/lib.ts:564: `resolveActiveRun`'s explicit `--file` branch reads any `status.jsonl` before validating its path layout and accepts paths outside the repository or conflicting with `--fid`, letting a refused CLI command append `engine-call` or `friction` rows into another repository's or feature's run books. Done when: Before reading `file` with `inProgressWorkflow(file)`, `resolveActiveRun`'s explicit `opts.file` branch validates the canonical `docs/plans/<6-digit-month>/logs/<lowercase-slug>/status.jsonl` structure, requires the `<fid>` segment to match `opts.fid` when `opts.fid` is supplied, and verifies that the resolved `bookRoot` shares the same Git repository (`mainCheckoutRoot` / `--git-common-dir`) as `opts.cwd`, returning `undefined` with zero file reads on mismatch (`docs/security.md` § Input validation, `docs/observability.md` § `[bkit-telemetry]` prefix).","source":".bkit/core/engine/commands/lib.ts:564","status":"OPEN"}
