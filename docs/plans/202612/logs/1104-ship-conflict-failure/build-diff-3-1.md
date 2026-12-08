diff --git a/.agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md b/.agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
index 3bb90666a..0ff1ae9e6 100644
--- a/.agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
+++ b/.agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
@@ -57,11 +57,11 @@ tools:
    - Run `git rev-parse -q --verify MERGE_HEAD`.
    - Resolve the caller's engine-recorded `{MERGE_TARGET}` with `git rev-parse --verify "{MERGE_TARGET}^{commit}"` and compare it with `MERGE_HEAD`.
    - **If** either value is unreadable or the values differ → set `Verdict` = `FAIL` with `Edit`, name the target mismatch in the log and go straight to setting `Verdict`.
-   - **If** it prints nothing → no merge of the recorded target is in progress, so there is no conflict here to resolve:
+   - **If** it prints nothing → no merge of the recorded target is in progress, so nothing here is conflicted:
      - Set `Verdict` = `FAIL` with `Edit`.
      - Go straight to setting `Verdict`.
    - Append a log entry.
-6. Run the auto-resolver before classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (where the register's script copies that block) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge in progress when a conflict needs judgement. `{STATUS}` is the Read list's `status.jsonl` path:
+6. Run the auto-resolver before classification. It resolves the auto-managed files, commits the merge and runs `bkit:generate`, or pauses when a conflict needs judgement (`{STATUS}` is the Read list's `status.jsonl` path):
    ```bash
    BKIT="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"
    [ -x "$BKIT" ] || BKIT="$(command -v bkit || echo "$BKIT")"
@@ -74,8 +74,8 @@ tools:
    ```
    - Append a log entry with what it printed and its `resolved` and `pending` paths.
    - **If** it printed `MERGE_COMPLETE` → the merge is committed. Skip to the verify gate.
-   - **If** it printed `HAND_RESOLVE` → the merge is still in progress, and the paths in its `pending` list are still conflicted. Continue to classification.
-   - **Else** → the resolver could not go on. Either it aborted the merge, because a ledger, lockfile, register, embedding-doc or install-record resolution, the merge commit or `bkit:generate` failed, or it found no merge in progress. Name which in the log entry:
+   - **If** it printed `HAND_RESOLVE` → the `pending` paths remain conflicted. Continue to classification.
+   - **Else** → the resolver aborted the merge or found no merge in progress. Name which in the log entry:
      - Set `Verdict` = `FAIL` with `Edit`.
      - Go straight to setting `Verdict`.
 7. Classify the conflicts:
@@ -88,7 +88,7 @@ tools:
        - A dependency manifest bump on one side only (`package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`) → take the bump.
        - Additive JSON array entries or object property additions with no key or position overlap → concatenate them.
      - `Refused resolutions`:
-       - An append-only ledger, the dependency lockfile, a generated register, an embedding doc or the install record that is still conflicted. The auto-resolver resolves those, so one left conflicted is a resolution that failed.
+       - An append-only ledger, the dependency lockfile, a generated register, an embedding doc or `.bkit/version` still conflicted after the auto-resolver ran.
        - The same function or method body edited on both sides.
        - The same JSON key with different values, except the one-sided bumps above.
        - The same line edited on both sides with different content.
@@ -101,7 +101,7 @@ tools:
      - Replace each conflict-marker hunk with the merged result, using `Edit`.
      - Run `git add <file>`.
      - Append a log entry.
-   - Run the auto-resolver again. With no conflicted path left it commits the merge and runs `bkit:generate`. Repeat the auto-resolver, classification and resolution until it prints `MERGE_COMPLETE` or `Verdict` = `FAIL`.
+   - Run the auto-resolver again to commit the merge and run `bkit:generate`, repeating until it prints `MERGE_COMPLETE` or `Verdict` = `FAIL`.
 9. **If** `Verdict` != `FAIL` → run the verify gate:
    - Run `pnpm bkit:gate:install-static-unit-build`.
    - Append a log entry with its exit code.
@@ -117,7 +117,21 @@ tools:
     - Confirm that the working tree is clean with `git status --short`.
     - Write the `.rebase-failed` sentinel file:
       ```bash
-      mkdir -p "$(dirname "{STATUS}")" && touch "$(dirname "{STATUS}")/.rebase-failed"
+      top="$(cd "$(git rev-parse --show-toplevel)" && pwd -P)" || exit 1
+      dir="$(dirname "{STATUS}")"
+      case "$dir" in /*) ;; *) dir="$(pwd -P)/$dir" ;; esac
+      case "$dir/" in "$top/"*) rel="${dir%/}/"; rel="${rel#"$top/"}" ;; *) exit 1 ;; esac
+      case "/$rel" in */../*|*/.[gG][iI][tT]/*) exit 1 ;; esac
+      cur="$top"
+      while [ -n "$rel" ]; do
+        seg="${rel%%/*}"; rel="${rel#*/}"
+        case "$seg" in ""|.) continue ;; esac
+        cur="$cur/$seg"
+        [ ! -L "$cur" ] || exit 1
+        [ -d "$cur" ] || mkdir "$cur" || exit 1
+      done
+      f="$(dirname "{STATUS}")/.rebase-failed"
+      [ ! -L "$f" ] && { [ ! -e "$f" ] || [ -f "$f" ]; } && touch "$(dirname "{STATUS}")/.rebase-failed"
       ```
     - Append the log entry `ABORTED — clean tree restored`.
 
diff --git a/.bkit/core/engine/audits/workflows/ship-invariants.test.ts b/.bkit/core/engine/audits/workflows/ship-invariants.test.ts
index 2575c1932..8ca52b389 100644
--- a/.bkit/core/engine/audits/workflows/ship-invariants.test.ts
+++ b/.bkit/core/engine/audits/workflows/ship-invariants.test.ts
@@ -1203,4 +1203,100 @@ describe("ship conflict sentinel coverage", () => {
     expect(bash).toContain('"$(dirname "{STATUS}")/.rebase-failed"');
     expect(bash).toMatch(/(?:\btouch\b|>)\s*"\$\(dirname "\{STATUS\}"\)\/\.rebase-failed"/);
   });
+
+  it("bkit-ship-conflict-resolve Step 11 refuses to follow a symlink at .rebase-failed outside the repository", async () => {
+    const { spawnSync } = await import("node:child_process");
+    const os = await import("node:os");
+    const resolver = fs.readFileSync(
+      path.join(REPO_ROOT, ".bkit/core/prompts/bkit-ship-conflict-resolve.md"),
+      "utf-8",
+    );
+    const step11 = section(
+      resolver,
+      /^11\. \*\*If\*\* `Verdict` = `FAIL`:/,
+      /^\*\*Output format:\*\*/,
+    );
+    const rawBlocks = [...step11.matchAll(/^([ \t]*)```bash\n([\s\S]*?)^[ \t]*```/gm)].map((m) =>
+      m[2]!.replace(new RegExp(`^ {0,${m[1]!.length}}`, "gm"), ""),
+    );
+    expect(rawBlocks.length).toBeGreaterThan(0);
+    const template = rawBlocks.join("\n");
+
+    const repoDir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-step11-repo-")));
+    const outsideDir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-step11-out-")));
+    try {
+      expect(spawnSync("git", ["init", "-q", "-b", "feat/1-x"], { cwd: repoDir }).status).toBe(0);
+      const binDir = path.join(repoDir, "node_modules/.bin");
+      fs.mkdirSync(binDir, { recursive: true });
+      const bkitBin = path.join(binDir, "bkit");
+      const tsxBin = path.join(REPO_ROOT, "node_modules/.bin/tsx");
+      const cliEntry = path.join(REPO_ROOT, ".bkit/core/engine/cli.ts");
+      fs.writeFileSync(bkitBin, `#!/bin/sh\nexec "${tsxBin}" "${cliEntry}" "$@"\n`, {
+        mode: 0o755,
+      });
+
+      const execStep11 = (statusPath: string) => {
+        const script = template.replaceAll("{STATUS}", statusPath).replaceAll("{BKIT}", bkitBin);
+        return spawnSync("sh", ["-c", script], {
+          cwd: repoDir,
+          encoding: "utf-8",
+          env: {
+            ...process.env,
+            BKIT: bkitBin,
+            PATH: [binDir, process.env.PATH].filter(Boolean).join(path.delimiter),
+          },
+        });
+      };
+
+      // (a) Valid in-repo {STATUS} creates .rebase-failed inside repoDir.
+      const validStatus = "docs/plans/202612/logs/1-x/status.jsonl";
+      const validSentinel = path.join(repoDir, "docs/plans/202612/logs/1-x/.rebase-failed");
+      const okRes = execStep11(validStatus);
+      expect(okRes.status, okRes.stderr).toBe(0);
+      expect(fs.lstatSync(validSentinel).isFile()).toBe(true);
+      fs.rmSync(path.join(repoDir, "docs"), { recursive: true, force: true });
+
+      // (b) Dangling or live symlink at .rebase-failed pointing outside repoDir must not touch target.
+      const externalMissing = path.join(outsideDir, "dangling-target");
+      const logDir = path.join(repoDir, "docs/plans/202612/logs/1-x");
+      fs.mkdirSync(logDir, { recursive: true });
+      fs.symlinkSync(externalMissing, path.join(logDir, ".rebase-failed"));
+      execStep11(validStatus);
+      expect(fs.existsSync(externalMissing)).toBe(false);
+      expect(fs.lstatSync(path.join(logDir, ".rebase-failed")).isSymbolicLink()).toBe(true);
+
+      const externalExisting = path.join(outsideDir, "existing-target");
+      fs.writeFileSync(externalExisting, "keep\n");
+      const fixedSec = 1_700_000_000;
+      fs.utimesSync(externalExisting, fixedSec, fixedSec);
+      fs.unlinkSync(path.join(logDir, ".rebase-failed"));
+      fs.symlinkSync(externalExisting, path.join(logDir, ".rebase-failed"));
+      execStep11(validStatus);
+      expect(fs.readFileSync(externalExisting, "utf-8")).toBe("keep\n");
+      expect(Math.trunc(fs.statSync(externalExisting).mtimeMs / 1000)).toBe(fixedSec);
+      fs.rmSync(path.join(repoDir, "docs"), { recursive: true, force: true });
+
+      // (c) Symlinked ancestor directory under repoDir pointing outside repoDir must not write outside.
+      const externalAncestor = path.join(outsideDir, "ancestor-dir");
+      fs.mkdirSync(externalAncestor, { recursive: true });
+      fs.mkdirSync(path.join(repoDir, "docs/plans/202612"), { recursive: true });
+      fs.symlinkSync(externalAncestor, path.join(repoDir, "docs/plans/202612/logs"));
+      execStep11(validStatus);
+      expect(fs.existsSync(path.join(externalAncestor, "1-x/.rebase-failed"))).toBe(false);
+      expect(fs.existsSync(path.join(externalAncestor, "1-x"))).toBe(false);
+      fs.rmSync(path.join(repoDir, "docs"), { recursive: true, force: true });
+
+      // (d) Out-of-repo {STATUS} (absolute and relative ..) must not create .rebase-failed outside.
+      const absEscape = path.join(outsideDir, "abs-escape/status.jsonl");
+      execStep11(absEscape);
+      expect(fs.existsSync(path.join(outsideDir, "abs-escape/.rebase-failed"))).toBe(false);
+
+      const relEscape = path.relative(repoDir, path.join(outsideDir, "rel-escape/status.jsonl"));
+      execStep11(relEscape);
+      expect(fs.existsSync(path.join(outsideDir, "rel-escape/.rebase-failed"))).toBe(false);
+    } finally {
+      fs.rmSync(repoDir, { recursive: true, force: true });
+      fs.rmSync(outsideDir, { recursive: true, force: true });
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/branches.test.ts b/.bkit/core/engine/commands/workflow/branches.test.ts
index 4af95b999..761bd7568 100644
--- a/.bkit/core/engine/commands/workflow/branches.test.ts
+++ b/.bkit/core/engine/commands/workflow/branches.test.ts
@@ -4194,6 +4194,93 @@ describe("branches sync", { timeout: GIT_TIMEOUT }, () => {
     }
     expect(fs.lstatSync(path.join(clone, "docs/plans/leaf-link")).isSymbolicLink()).toBe(true);
   });
+
+  it("sync rejects --sentinel traversing a regular-file ancestor or symlink loop with usage exit 2", async () => {
+    const { clone } = feature("sync-sentinel-enotdir-eloop");
+    fs.mkdirSync(path.join(clone, "docs/plans"), { recursive: true });
+    fs.symlinkSync(path.join(clone, "src.txt"), path.join(clone, "docs/plans/file-link"));
+    fs.symlinkSync("self-loop", path.join(clone, "docs/plans/self-loop"));
+    fs.symlinkSync("loop-b", path.join(clone, "docs/plans/loop-a"));
+    fs.symlinkSync("loop-a", path.join(clone, "docs/plans/loop-b"));
+
+    for (const bad of [
+      "src.txt/.rebase-failed",
+      "src.txt/nested/.rebase-failed",
+      path.join(clone, "src.txt/.rebase-failed"),
+      "docs/plans/file-link/.rebase-failed",
+      "docs/plans/self-loop",
+      "docs/plans/self-loop/.rebase-failed",
+      path.join(clone, "docs/plans/self-loop/.rebase-failed"),
+      "docs/plans/loop-a/.rebase-failed",
+    ]) {
+      const mergeAttempt = await run(clone, ["sync", "--merge", `--sentinel=${bad}`]);
+      expect(mergeAttempt.code, `merge sentinel=${bad}`).toBe(2);
+      expect(mergeAttempt.err).toContain("--sentinel");
+
+      const reconcileAttempt = await run(clone, [
+        "sync",
+        "--reconcile-feature",
+        "--fid=1-x",
+        `--sentinel=${bad}`,
+      ]);
+      expect(reconcileAttempt.code, `reconcile sentinel=${bad}`).toBe(2);
+      expect(reconcileAttempt.err).toContain("--sentinel");
+    }
+    expect(read(clone, "src.txt")).toBe("code v0\n");
+  });
+
+  it("sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root", async () => {
+    const { origin, clone } = feature("sync-sentinel-symlink-root");
+    const alias = path.join(tmp("sync-symlink-holder"), "checkout");
+    fs.symlinkSync(clone, alias);
+    fs.mkdirSync(path.join(clone, "sub"), { recursive: true });
+    const subAlias = path.join(alias, "sub");
+    const subSentinel = `../${SENTINEL}`;
+
+    commit(clone, { "src.txt": "branch\n" }, "feat: code");
+    landOnDev(origin, { "src.txt": "dev\n" });
+
+    const pending = await run(alias, ["sync", "--merge", `--sentinel=${SENTINEL}`]);
+    expect(pending.code, pending.err).toBe(24);
+    expect(pending.json).toMatchObject({ outcome: "pending", sentinel: SENTINEL });
+    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);
+
+    write(clone, "src.txt", "code v0\nbranch\ndev\n");
+    git(clone, "add", "src.txt");
+    const merged = await run(subAlias, ["sync", "--merge", `--sentinel=${subSentinel}`]);
+    expect(merged.code, merged.err).toBe(0);
+    expect(merged.json).toMatchObject({ outcome: "merged", sentinel: null });
+    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(false);
+
+    expect(git(clone, "push", "-q", "origin", "HEAD:feat/1-x").ok).toBe(true);
+    const other = tmp("sync-symlink-cloud");
+    expect(git(other, "clone", "-q", "-b", "feat/1-x", origin, ".").ok).toBe(true);
+    commit(other, { "src.txt": "cloud\n" }, "feat: cloud");
+    expect(git(other, "push", "-q", "origin", "HEAD:feat/1-x").ok).toBe(true);
+    commit(clone, { "src.txt": "local\n" }, "feat: local");
+
+    const recPending = await run(alias, [
+      "sync",
+      "--reconcile-feature",
+      "--fid=1-x",
+      `--sentinel=${SENTINEL}`,
+    ]);
+    expect(recPending.code, recPending.err).toBe(24);
+    expect(recPending.json).toMatchObject({ outcome: "pending", sentinel: SENTINEL });
+    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);
+
+    write(clone, "src.txt", "code v0\nbranch\ndev\nlocal\ncloud\n");
+    git(clone, "add", "src.txt");
+    const recClean = await run(subAlias, [
+      "sync",
+      "--reconcile-feature",
+      "--fid=1-x",
+      `--sentinel=${subSentinel}`,
+    ]);
+    expect(recClean.code, recClean.err).toBe(0);
+    expect(recClean.json).toMatchObject({ sentinel: null });
+    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(false);
+  });
 });
 
 // ---------------------------------------------------------------------------
diff --git a/.bkit/core/engine/commands/workflow/branches.ts b/.bkit/core/engine/commands/workflow/branches.ts
index 27b07bc93..302a3ee70 100644
--- a/.bkit/core/engine/commands/workflow/branches.ts
+++ b/.bkit/core/engine/commands/workflow/branches.ts
@@ -2474,9 +2474,11 @@ function sentinelSafeParent(realTop: string, sentinelPath: string): boolean {
   const parts = rel.split(path.sep);
   let walk = realTop;
   for (let i = 0; i < parts.length - 1; i++) {
+    if (parts[i]!.toLowerCase() === ".git") return false;
     walk = path.join(walk, parts[i]!);
     const st = fs.lstatSync(walk, { throwIfNoEntry: false });
-    if (st !== undefined && (st.isSymbolicLink() || !st.isDirectory())) return false;
+    if (st === undefined) break;
+    if (st.isSymbolicLink() || !st.isDirectory()) return false;
   }
   return true;
 }
@@ -2486,30 +2488,52 @@ function resolveSentinelPath(cwd: string, top: string, raw: string): string {
     throw new CommandError(EXIT.USAGE, "--sentinel needs a file path inside the repository");
   }
   const realTop = fs.realpathSync(top);
-  const candidate = path.resolve(cwd, raw);
-  const segments: string[] = [];
-  let cur = candidate;
-  for (;;) {
-    const st = fs.lstatSync(cur, { throwIfNoEntry: false });
-    if (st !== undefined && !st.isSymbolicLink() && st.isDirectory()) {
-      if (fs.realpathSync(cur) === realTop) break;
-    }
-    const parent = path.dirname(cur);
-    if (parent === cur) {
-      throw new CommandError(EXIT.USAGE, `--sentinel must resolve inside ${top}`);
+  const realCwd = fs.realpathSync(cwd);
+  let candidate: string;
+  if (path.isAbsolute(raw)) {
+    const abs = path.resolve(raw);
+    let mapped: string | undefined;
+    for (const start of [top, cwd]) {
+      let prefix = path.resolve(start);
+      for (;;) {
+        if (
+          (abs === prefix || abs.startsWith(prefix + path.sep)) &&
+          fs.realpathSync(prefix) === realTop
+        ) {
+          mapped = abs === prefix ? realTop : path.join(realTop, abs.slice(prefix.length + 1));
+          break;
+        }
+        const parent = path.dirname(prefix);
+        if (parent === prefix) break;
+        prefix = parent;
+      }
+      if (mapped !== undefined) break;
     }
-    segments.unshift(path.basename(cur));
-    cur = parent;
+    candidate = mapped ?? abs;
+  } else {
+    candidate = path.resolve(realCwd, raw);
   }
-  if (segments.length === 0) {
+  if (candidate === realTop) {
     throw new CommandError(EXIT.USAGE, `--sentinel must name a file inside ${top}`);
   }
+  const rel = path.relative(realTop, candidate);
+  if (rel === "" || rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel)) {
+    throw new CommandError(EXIT.USAGE, `--sentinel must resolve inside ${top}`);
+  }
+  const parts = rel.split(path.sep);
   let walk = realTop;
-  for (let i = 0; i < segments.length; i++) {
-    walk = path.join(walk, segments[i]!);
+  for (let i = 0; i < parts.length; i++) {
+    const part = parts[i]!;
+    if (part.toLowerCase() === ".git") {
+      throw new CommandError(
+        EXIT.USAGE,
+        `--sentinel ${raw} must not traverse a symlink or non-file target`,
+      );
+    }
+    walk = path.join(walk, part);
     const st = fs.lstatSync(walk, { throwIfNoEntry: false });
-    if (st === undefined) continue;
-    const isLeaf = i === segments.length - 1;
+    if (st === undefined) break;
+    const isLeaf = i === parts.length - 1;
     if (st.isSymbolicLink() || (isLeaf ? !st.isFile() : !st.isDirectory())) {
       throw new CommandError(
         EXIT.USAGE,
@@ -2517,7 +2541,7 @@ function resolveSentinelPath(cwd: string, top: string, raw: string): string {
       );
     }
   }
-  return walk;
+  return candidate;
 }
 
 function clearSentinel(top: string, sentinelPath: string | undefined): void {
diff --git a/.bkit/core/prompts/bkit-ship-conflict-resolve.md b/.bkit/core/prompts/bkit-ship-conflict-resolve.md
index 99fa30d4b..d06280b7f 100644
--- a/.bkit/core/prompts/bkit-ship-conflict-resolve.md
+++ b/.bkit/core/prompts/bkit-ship-conflict-resolve.md
@@ -59,11 +59,11 @@ autoCompactWindow: 300000
    - Run `git rev-parse -q --verify MERGE_HEAD`.
    - Resolve the caller's engine-recorded `{MERGE_TARGET}` with `git rev-parse --verify "{MERGE_TARGET}^{commit}"` and compare it with `MERGE_HEAD`.
    - **If** either value is unreadable or the values differ → set `Verdict` = `FAIL` with `Edit`, name the target mismatch in the log and go straight to setting `Verdict`.
-   - **If** it prints nothing → no merge of the recorded target is in progress, so there is no conflict here to resolve:
+   - **If** it prints nothing → no merge of the recorded target is in progress, so nothing here is conflicted:
      - Set `Verdict` = `FAIL` with `Edit`.
      - Go straight to setting `Verdict`.
    - Append a log entry.
-6. Run the auto-resolver before classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (where the register's script copies that block) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge in progress when a conflict needs judgement. `{STATUS}` is the Read list's `status.jsonl` path:
+6. Run the auto-resolver before classification. It resolves the auto-managed files, commits the merge and runs `bkit:generate`, or pauses when a conflict needs judgement (`{STATUS}` is the Read list's `status.jsonl` path):
    ```bash
    BKIT="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"
    [ -x "$BKIT" ] || BKIT="$(command -v bkit || echo "$BKIT")"
@@ -76,8 +76,8 @@ autoCompactWindow: 300000
    ```
    - Append a log entry with what it printed and its `resolved` and `pending` paths.
    - **If** it printed `MERGE_COMPLETE` → the merge is committed. Skip to the verify gate.
-   - **If** it printed `HAND_RESOLVE` → the merge is still in progress, and the paths in its `pending` list are still conflicted. Continue to classification.
-   - **Else** → the resolver could not go on. Either it aborted the merge, because a ledger, lockfile, register, embedding-doc or install-record resolution, the merge commit or `bkit:generate` failed, or it found no merge in progress. Name which in the log entry:
+   - **If** it printed `HAND_RESOLVE` → the `pending` paths remain conflicted. Continue to classification.
+   - **Else** → the resolver aborted the merge or found no merge in progress. Name which in the log entry:
      - Set `Verdict` = `FAIL` with `Edit`.
      - Go straight to setting `Verdict`.
 7. Classify the conflicts:
@@ -90,7 +90,7 @@ autoCompactWindow: 300000
        - A dependency manifest bump on one side only (`package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`) → take the bump.
        - Additive JSON array entries or object property additions with no key or position overlap → concatenate them.
      - `Refused resolutions`:
-       - An append-only ledger, the dependency lockfile, a generated register, an embedding doc or the install record that is still conflicted. The auto-resolver resolves those, so one left conflicted is a resolution that failed.
+       - An append-only ledger, the dependency lockfile, a generated register, an embedding doc or `.bkit/version` still conflicted after the auto-resolver ran.
        - The same function or method body edited on both sides.
        - The same JSON key with different values, except the one-sided bumps above.
        - The same line edited on both sides with different content.
@@ -103,7 +103,7 @@ autoCompactWindow: 300000
      - Replace each conflict-marker hunk with the merged result, using `Edit`.
      - Run `git add <file>`.
      - Append a log entry.
-   - Run the auto-resolver again. With no conflicted path left it commits the merge and runs `bkit:generate`. Repeat the auto-resolver, classification and resolution until it prints `MERGE_COMPLETE` or `Verdict` = `FAIL`.
+   - Run the auto-resolver again to commit the merge and run `bkit:generate`, repeating until it prints `MERGE_COMPLETE` or `Verdict` = `FAIL`.
 9. **If** `Verdict` != `FAIL` → run the verify gate:
    - Run `pnpm bkit:gate:install-static-unit-build`.
    - Append a log entry with its exit code.
@@ -119,7 +119,21 @@ autoCompactWindow: 300000
     - Confirm that the working tree is clean with `git status --short`.
     - Write the `.rebase-failed` sentinel file:
       ```bash
-      mkdir -p "$(dirname "{STATUS}")" && touch "$(dirname "{STATUS}")/.rebase-failed"
+      top="$(cd "$(git rev-parse --show-toplevel)" && pwd -P)" || exit 1
+      dir="$(dirname "{STATUS}")"
+      case "$dir" in /*) ;; *) dir="$(pwd -P)/$dir" ;; esac
+      case "$dir/" in "$top/"*) rel="${dir%/}/"; rel="${rel#"$top/"}" ;; *) exit 1 ;; esac
+      case "/$rel" in */../*|*/.[gG][iI][tT]/*) exit 1 ;; esac
+      cur="$top"
+      while [ -n "$rel" ]; do
+        seg="${rel%%/*}"; rel="${rel#*/}"
+        case "$seg" in ""|.) continue ;; esac
+        cur="$cur/$seg"
+        [ ! -L "$cur" ] || exit 1
+        [ -d "$cur" ] || mkdir "$cur" || exit 1
+      done
+      f="$(dirname "{STATUS}")/.rebase-failed"
+      [ ! -L "$f" ] && { [ ! -e "$f" ] || [ -f "$f" ]; } && touch "$(dirname "{STATUS}")/.rebase-failed"
       ```
     - Append the log entry `ABORTED — clean tree restored`.
 
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 21f73e3b5..36632bf24 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -12108,11 +12108,11 @@ Record the branch head with `git rev-parse HEAD`, and append a log entry naming
 Run `git rev-parse -q --verify MERGE_HEAD`.
 Go straight to setting `Verdict`.
 Append a log entry.
-Run the auto-resolver before classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (where the register's script copies that block) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge in progress when a conflict needs judgement. `{STATUS}` is the Read list's `status.jsonl` path:
+Run the auto-resolver before classification. It resolves the auto-managed files, commits the merge and runs `bkit:generate`, or pauses when a conflict needs judgement (`{STATUS}` is the Read list's `status.jsonl` path):
 Append a log entry with what it printed and its `resolved` and `pending` paths.
 **If** it printed `MERGE_COMPLETE` → the merge is committed. Skip to the verify gate.
-**If** it printed `HAND_RESOLVE` → the merge is still in progress, and the paths in its `pending` list are still conflicted. Continue to classification.
-**Else** → the resolver could not go on. Either it aborted the merge, because a ledger, lockfile, register, embedding-doc or install-record resolution, the merge commit or `bkit:generate` failed, or it found no merge in progress. Name which in the log entry:
+**If** it printed `HAND_RESOLVE` → the `pending` paths remain conflicted. Continue to classification.
+**Else** → the resolver aborted the merge or found no merge in progress. Name which in the log entry:
 Set `Verdict` = `FAIL` with `Edit`.
 Go straight to setting `Verdict`.
 Classify the conflicts:
@@ -12123,7 +12123,7 @@ Non-overlapping additive edits to the same file → concatenate them, keeping bo
 A dependency manifest bump on one side only (`package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`) → take the bump.
 Additive JSON array entries or object property additions with no key or position overlap → concatenate them.
 `Refused resolutions`:
-An append-only ledger, the dependency lockfile, a generated register, an embedding doc or the install record that is still conflicted. The auto-resolver resolves those, so one left conflicted is a resolution that failed.
+An append-only ledger, the dependency lockfile, a generated register, an embedding doc or `.bkit/version` still conflicted after the auto-resolver ran.
 The same function or method body edited on both sides.
 The same JSON key with different values, except the one-sided bumps above.
 The same line edited on both sides with different content.
@@ -12135,7 +12135,7 @@ Resolve the `Allowed resolutions` files:
 For each file:
 Replace each conflict-marker hunk with the merged result, using `Edit`.
 Run `git add <file>`.
-Run the auto-resolver again. With no conflicted path left it commits the merge and runs `bkit:generate`. Repeat the auto-resolver, classification and resolution until it prints `MERGE_COMPLETE` or `Verdict` = `FAIL`.
+Run the auto-resolver again to commit the merge and run `bkit:generate`, repeating until it prints `MERGE_COMPLETE` or `Verdict` = `FAIL`.
 **If** `Verdict` != `FAIL` → run the verify gate:
 Run `pnpm bkit:gate:install-static-unit-build`.
 Append a log entry with its exit code.
@@ -12149,7 +12149,7 @@ Write the `.rebase-failed` sentinel file:
 Append the log entry `ABORTED — clean tree restored`.
 Resolve the caller's engine-recorded `{MERGE_TARGET}` with `git rev-parse --verify "{MERGE_TARGET}^{commit}"` and compare it with `MERGE_HEAD`.
 **If** either value is unreadable or the values differ → set `Verdict` = `FAIL` with `Edit`, name the target mismatch in the log and go straight to setting `Verdict`.
-**If** it prints nothing → no merge of the recorded target is in progress, so there is no conflict here to resolve:
+**If** it prints nothing → no merge of the recorded target is in progress, so nothing here is conflicted:
 List each side's recent commits with `git log -5 --oneline HEAD` and `git log -5 --oneline "{MERGE_TARGET}"`, then append a log entry.
 Formatting-only drift (whitespace, trailing newline, prettier output) → take the recorded target's format.
 [honest-reporting] `PASS` = a merge of the recorded target was in progress, every conflicted file was resolved by the auto-resolver or classified `Allowed resolutions` and resolved, the merge is committed, and `pnpm bkit:gate:install-static-unit-build` exited 0.
diff --git a/.bkit/version b/.bkit/version
index 95ad33a8f..e96d39a8c 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -38,7 +38,7 @@
     ".claude/agents/bkit-plan-review-1.md": "56f5f64628a9931e7fe4f13d5874fd89ac5ed7128c7d7e2b5e7c6e8b5fc61867",
     ".claude/agents/bkit-plan-review-2.md": "2a5ca6a4bac1025893c66d1509fbe387f00a11288e089dbd330998781ac97b71",
     ".claude/agents/bkit-plan-update.md": "d93ac6562a60bc94615598c7b4aa6b750d150845725b5f245bab7c7c66a72f62",
-    ".claude/agents/bkit-ship-conflict-resolve.md": "4343ecfc15822063f8ee70d50f932ae952c84e5fd263631555136f4c15aa02df",
+    ".claude/agents/bkit-ship-conflict-resolve.md": "2806066d3ad6a40cfd8cb2afec516662c498286f5c3820f0bada23096e54285b",
     ".claude/agents/bkit-ship-deferred-sweep.md": "404edc2e241c103094c59affa4d2a33c0a7e764b1100510551bad4695ed906fb",
     ".claude/agents/bkit-ship-update-docs.md": "ea126c6a5337d2e480b73b9713da817cfe9a02eb73ee391414bb4aabcd33f0ef",
     ".claude/agents/bkit-utility-compress-markdown.md": "ad5534deab3f5dd139c643650eff44e92a241f6dadadb6a59ce937d67eec12fa",
@@ -70,7 +70,7 @@
     ".cursor/agents/bkit-plan-review-1.md": "7d221cc7754d65ae17b75bbdbaed54fda1c68202c269f552306309a39d82e10c",
     ".cursor/agents/bkit-plan-review-2.md": "77c38574923ffd34af05a00e0ad69764824d25c66132654fea4cb1dfb7599632",
     ".cursor/agents/bkit-plan-update.md": "dd9d491b312b00416201a1e96544957b067e918f05aebf0f12a5d62aedee4457",
-    ".cursor/agents/bkit-ship-conflict-resolve.md": "2fbb8f91ae535f4dbfa3d4833b608613e3e9e4bed9d12657c6767083454e7962",
+    ".cursor/agents/bkit-ship-conflict-resolve.md": "b858f02cd38d0f11b166224144515203ea0f38b061a79cc7cc502e41518c84d9",
     ".cursor/agents/bkit-ship-deferred-sweep.md": "5fb8ecb2919420450d2fa7264d20429681f5dc0485afc7afff142faabac73f04",
     ".cursor/agents/bkit-ship-update-docs.md": "fa4e00a8cdc8ecf887c876f2fe11f59c79e19e72ee81af38c3f4bc4120a6bfe4",
     ".cursor/agents/bkit-utility-compress-markdown.md": "c7ea3d8e82a2619fa0330430f48e865a15a9c7e5b0b8e9503546627e9e822dcb",
@@ -96,7 +96,7 @@
     ".opencode/agents/bkit-plan-review-1.md": "4f652f569d81ef1ea868f4a13a75c087e9d17d9fded7a2240bc94ef4f3cd6790",
     ".opencode/agents/bkit-plan-review-2.md": "da0abb6a8b04cfbbcfe1c6e40d737ff3122bd8f714a212197dd27ad8bffe9077",
     ".opencode/agents/bkit-plan-update.md": "b3c49590042525bbecf119ea7dfc2d6307f0f435e79a504cda9122cdf4d1475b",
-    ".opencode/agents/bkit-ship-conflict-resolve.md": "76b28dafb446e5c65455f996b314dfd30abfb251b019e52414094769f3daccad",
+    ".opencode/agents/bkit-ship-conflict-resolve.md": "8e08e7ed19aab38a0c58b77e79050756a3807e9e8beb8fe554b884745e065d40",
     ".opencode/agents/bkit-ship-deferred-sweep.md": "30ca5b39930ba7cfa780476dd55c5cf3d0c525c87331bed7113ff0bda0cd5edd",
     ".opencode/agents/bkit-ship-update-docs.md": "efeae12dd3c7122dc17d204dab233970a9f07c04cfca7dd80ffe7ee7e2579866",
     ".opencode/agents/bkit-utility-compress-markdown.md": "8861ee911b542e657505c38c08737783ed532b804d262bd410e002dc7121379d",
@@ -137,7 +137,7 @@
     ".codex/agents/bkit-plan-review-1.toml": "d0ce4301397ec55b2328ade902524ba42c9268e5048ee1dcdb00d138c0d10337",
     ".codex/agents/bkit-plan-review-2.toml": "1bd8bad79731b5b75bfcc4e2dae037e925f2543711605fabde2d129e1ee60c15",
     ".codex/agents/bkit-plan-update.toml": "711c25f67fddb4eda0f09f681456dd058ee40c6e55bba64b8a160f4ef5aba187",
-    ".codex/agents/bkit-ship-conflict-resolve.toml": "2bb60eb59cbf87d99d22bc2a134ad656c9d58e5a326bce9939c7acb3ea269dcf",
+    ".codex/agents/bkit-ship-conflict-resolve.toml": "a4cbc6a7a883ac3d110d9046147b71203112cf4a2e54cc1bd3e86b7ccf0e47ca",
     ".codex/agents/bkit-ship-deferred-sweep.toml": "d61f5bc4cabca94768291b34797249dd84123b3d3102d450b70d5e64ec8f6d08",
     ".codex/agents/bkit-ship-update-docs.toml": "0ea4eb99deb41c220845e1d35576c5a38a50b5a747b8b0685098be388e830d6d",
     ".codex/agents/bkit-utility-compress-markdown.toml": "f143e2e2f737d278b62efe295da946ee83c585808e8c92c8b4971d33d1580f42",
diff --git a/.claude/agents/bkit-ship-conflict-resolve.md b/.claude/agents/bkit-ship-conflict-resolve.md
index 54e83b2e3..d7d5e8efa 100644
--- a/.claude/agents/bkit-ship-conflict-resolve.md
+++ b/.claude/agents/bkit-ship-conflict-resolve.md
@@ -60,11 +60,11 @@ autoCompactWindow: 300000
    - Run `git rev-parse -q --verify MERGE_HEAD`.
    - Resolve the caller's engine-recorded `{MERGE_TARGET}` with `git rev-parse --verify "{MERGE_TARGET}^{commit}"` and compare it with `MERGE_HEAD`.
    - **If** either value is unreadable or the values differ → set `Verdict` = `FAIL` with `Edit`, name the target mismatch in the log and go straight to setting `Verdict`.
-   - **If** it prints nothing → no merge of the recorded target is in progress, so there is no conflict here to resolve:
+   - **If** it prints nothing → no merge of the recorded target is in progress, so nothing here is conflicted:
      - Set `Verdict` = `FAIL` with `Edit`.
      - Go straight to setting `Verdict`.
    - Append a log entry.
-6. Run the auto-resolver before classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (where the register's script copies that block) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge in progress when a conflict needs judgement. `{STATUS}` is the Read list's `status.jsonl` path:
+6. Run the auto-resolver before classification. It resolves the auto-managed files, commits the merge and runs `bkit:generate`, or pauses when a conflict needs judgement (`{STATUS}` is the Read list's `status.jsonl` path):
    ```bash
    BKIT="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"
    [ -x "$BKIT" ] || BKIT="$(command -v bkit || echo "$BKIT")"
@@ -77,8 +77,8 @@ autoCompactWindow: 300000
    ```
    - Append a log entry with what it printed and its `resolved` and `pending` paths.
    - **If** it printed `MERGE_COMPLETE` → the merge is committed. Skip to the verify gate.
-   - **If** it printed `HAND_RESOLVE` → the merge is still in progress, and the paths in its `pending` list are still conflicted. Continue to classification.
-   - **Else** → the resolver could not go on. Either it aborted the merge, because a ledger, lockfile, register, embedding-doc or install-record resolution, the merge commit or `bkit:generate` failed, or it found no merge in progress. Name which in the log entry:
+   - **If** it printed `HAND_RESOLVE` → the `pending` paths remain conflicted. Continue to classification.
+   - **Else** → the resolver aborted the merge or found no merge in progress. Name which in the log entry:
      - Set `Verdict` = `FAIL` with `Edit`.
      - Go straight to setting `Verdict`.
 7. Classify the conflicts:
@@ -91,7 +91,7 @@ autoCompactWindow: 300000
        - A dependency manifest bump on one side only (`package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`) → take the bump.
        - Additive JSON array entries or object property additions with no key or position overlap → concatenate them.
      - `Refused resolutions`:
-       - An append-only ledger, the dependency lockfile, a generated register, an embedding doc or the install record that is still conflicted. The auto-resolver resolves those, so one left conflicted is a resolution that failed.
+       - An append-only ledger, the dependency lockfile, a generated register, an embedding doc or `.bkit/version` still conflicted after the auto-resolver ran.
        - The same function or method body edited on both sides.
        - The same JSON key with different values, except the one-sided bumps above.
        - The same line edited on both sides with different content.
@@ -104,7 +104,7 @@ autoCompactWindow: 300000
      - Replace each conflict-marker hunk with the merged result, using `Edit`.
      - Run `git add <file>`.
      - Append a log entry.
-   - Run the auto-resolver again. With no conflicted path left it commits the merge and runs `bkit:generate`. Repeat the auto-resolver, classification and resolution until it prints `MERGE_COMPLETE` or `Verdict` = `FAIL`.
+   - Run the auto-resolver again to commit the merge and run `bkit:generate`, repeating until it prints `MERGE_COMPLETE` or `Verdict` = `FAIL`.
 9. **If** `Verdict` != `FAIL` → run the verify gate:
    - Run `pnpm bkit:gate:install-static-unit-build`.
    - Append a log entry with its exit code.
@@ -120,7 +120,21 @@ autoCompactWindow: 300000
     - Confirm that the working tree is clean with `git status --short`.
     - Write the `.rebase-failed` sentinel file:
       ```bash
-      mkdir -p "$(dirname "{STATUS}")" && touch "$(dirname "{STATUS}")/.rebase-failed"
+      top="$(cd "$(git rev-parse --show-toplevel)" && pwd -P)" || exit 1
+      dir="$(dirname "{STATUS}")"
+      case "$dir" in /*) ;; *) dir="$(pwd -P)/$dir" ;; esac
+      case "$dir/" in "$top/"*) rel="${dir%/}/"; rel="${rel#"$top/"}" ;; *) exit 1 ;; esac
+      case "/$rel" in */../*|*/.[gG][iI][tT]/*) exit 1 ;; esac
+      cur="$top"
+      while [ -n "$rel" ]; do
+        seg="${rel%%/*}"; rel="${rel#*/}"
+        case "$seg" in ""|.) continue ;; esac
+        cur="$cur/$seg"
+        [ ! -L "$cur" ] || exit 1
+        [ -d "$cur" ] || mkdir "$cur" || exit 1
+      done
+      f="$(dirname "{STATUS}")/.rebase-failed"
+      [ ! -L "$f" ] && { [ ! -e "$f" ] || [ -f "$f" ]; } && touch "$(dirname "{STATUS}")/.rebase-failed"
       ```
     - Append the log entry `ABORTED — clean tree restored`.
 
diff --git a/.codex/agents/bkit-ship-conflict-resolve.toml b/.codex/agents/bkit-ship-conflict-resolve.toml
index 40e41a9e1..366cf6ec1 100644
--- a/.codex/agents/bkit-ship-conflict-resolve.toml
+++ b/.codex/agents/bkit-ship-conflict-resolve.toml
@@ -47,11 +47,11 @@ developer_instructions = """
    - Run `git rev-parse -q --verify MERGE_HEAD`.
    - Resolve the caller's engine-recorded `{MERGE_TARGET}` with `git rev-parse --verify "{MERGE_TARGET}^{commit}"` and compare it with `MERGE_HEAD`.
    - **If** either value is unreadable or the values differ → set `Verdict` = `FAIL` with `Edit`, name the target mismatch in the log and go straight to setting `Verdict`.
-   - **If** it prints nothing → no merge of the recorded target is in progress, so there is no conflict here to resolve:
+   - **If** it prints nothing → no merge of the recorded target is in progress, so nothing here is conflicted:
      - Set `Verdict` = `FAIL` with `Edit`.
      - Go straight to setting `Verdict`.
    - Append a log entry.
-6. Run the auto-resolver before classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (where the register's script copies that block) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge in progress when a conflict needs judgement. `{STATUS}` is the Read list's `status.jsonl` path:
+6. Run the auto-resolver before classification. It resolves the auto-managed files, commits the merge and runs `bkit:generate`, or pauses when a conflict needs judgement (`{STATUS}` is the Read list's `status.jsonl` path):
    ```bash
    BKIT="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"
    [ -x "$BKIT" ] || BKIT="$(command -v bkit || echo "$BKIT")"
@@ -64,8 +64,8 @@ developer_instructions = """
    ```
    - Append a log entry with what it printed and its `resolved` and `pending` paths.
    - **If** it printed `MERGE_COMPLETE` → the merge is committed. Skip to the verify gate.
-   - **If** it printed `HAND_RESOLVE` → the merge is still in progress, and the paths in its `pending` list are still conflicted. Continue to classification.
-   - **Else** → the resolver could not go on. Either it aborted the merge, because a ledger, lockfile, register, embedding-doc or install-record resolution, the merge commit or `bkit:generate` failed, or it found no merge in progress. Name which in the log entry:
+   - **If** it printed `HAND_RESOLVE` → the `pending` paths remain conflicted. Continue to classification.
+   - **Else** → the resolver aborted the merge or found no merge in progress. Name which in the log entry:
      - Set `Verdict` = `FAIL` with `Edit`.
      - Go straight to setting `Verdict`.
 7. Classify the conflicts:
@@ -78,7 +78,7 @@ developer_instructions = """
        - A dependency manifest bump on one side only (`package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`) → take the bump.
        - Additive JSON array entries or object property additions with no key or position overlap → concatenate them.
      - `Refused resolutions`:
-       - An append-only ledger, the dependency lockfile, a generated register, an embedding doc or the install record that is still conflicted. The auto-resolver resolves those, so one left conflicted is a resolution that failed.
+       - An append-only ledger, the dependency lockfile, a generated register, an embedding doc or `.bkit/version` still conflicted after the auto-resolver ran.
        - The same function or method body edited on both sides.
        - The same JSON key with different values, except the one-sided bumps above.
        - The same line edited on both sides with different content.
@@ -91,7 +91,7 @@ developer_instructions = """
      - Replace each conflict-marker hunk with the merged result, using `Edit`.
      - Run `git add <file>`.
      - Append a log entry.
-   - Run the auto-resolver again. With no conflicted path left it commits the merge and runs `bkit:generate`. Repeat the auto-resolver, classification and resolution until it prints `MERGE_COMPLETE` or `Verdict` = `FAIL`.
+   - Run the auto-resolver again to commit the merge and run `bkit:generate`, repeating until it prints `MERGE_COMPLETE` or `Verdict` = `FAIL`.
 9. **If** `Verdict` != `FAIL` → run the verify gate:
    - Run `pnpm bkit:gate:install-static-unit-build`.
    - Append a log entry with its exit code.
@@ -107,7 +107,21 @@ developer_instructions = """
     - Confirm that the working tree is clean with `git status --short`.
     - Write the `.rebase-failed` sentinel file:
       ```bash
-      mkdir -p "$(dirname "{STATUS}")" && touch "$(dirname "{STATUS}")/.rebase-failed"
+      top="$(cd "$(git rev-parse --show-toplevel)" && pwd -P)" || exit 1
+      dir="$(dirname "{STATUS}")"
+      case "$dir" in /*) ;; *) dir="$(pwd -P)/$dir" ;; esac
+      case "$dir/" in "$top/"*) rel="${dir%/}/"; rel="${rel#"$top/"}" ;; *) exit 1 ;; esac
+      case "/$rel" in */../*|*/.[gG][iI][tT]/*) exit 1 ;; esac
+      cur="$top"
+      while [ -n "$rel" ]; do
+        seg="${rel%%/*}"; rel="${rel#*/}"
+        case "$seg" in ""|.) continue ;; esac
+        cur="$cur/$seg"
+        [ ! -L "$cur" ] || exit 1
+        [ -d "$cur" ] || mkdir "$cur" || exit 1
+      done
+      f="$(dirname "{STATUS}")/.rebase-failed"
+      [ ! -L "$f" ] && { [ ! -e "$f" ] || [ -f "$f" ]; } && touch "$(dirname "{STATUS}")/.rebase-failed"
       ```
     - Append the log entry `ABORTED — clean tree restored`.
 
diff --git a/.cursor/agents/bkit-ship-conflict-resolve.md b/.cursor/agents/bkit-ship-conflict-resolve.md
index 445fc5b36..68ce15f69 100644
--- a/.cursor/agents/bkit-ship-conflict-resolve.md
+++ b/.cursor/agents/bkit-ship-conflict-resolve.md
@@ -57,11 +57,11 @@ tools:
    - Run `git rev-parse -q --verify MERGE_HEAD`.
    - Resolve the caller's engine-recorded `{MERGE_TARGET}` with `git rev-parse --verify "{MERGE_TARGET}^{commit}"` and compare it with `MERGE_HEAD`.
    - **If** either value is unreadable or the values differ → set `Verdict` = `FAIL` with `Edit`, name the target mismatch in the log and go straight to setting `Verdict`.
-   - **If** it prints nothing → no merge of the recorded target is in progress, so there is no conflict here to resolve:
+   - **If** it prints nothing → no merge of the recorded target is in progress, so nothing here is conflicted:
      - Set `Verdict` = `FAIL` with `Edit`.
      - Go straight to setting `Verdict`.
    - Append a log entry.
-6. Run the auto-resolver before classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (where the register's script copies that block) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge in progress when a conflict needs judgement. `{STATUS}` is the Read list's `status.jsonl` path:
+6. Run the auto-resolver before classification. It resolves the auto-managed files, commits the merge and runs `bkit:generate`, or pauses when a conflict needs judgement (`{STATUS}` is the Read list's `status.jsonl` path):
    ```bash
    BKIT="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"
    [ -x "$BKIT" ] || BKIT="$(command -v bkit || echo "$BKIT")"
@@ -74,8 +74,8 @@ tools:
    ```
    - Append a log entry with what it printed and its `resolved` and `pending` paths.
    - **If** it printed `MERGE_COMPLETE` → the merge is committed. Skip to the verify gate.
-   - **If** it printed `HAND_RESOLVE` → the merge is still in progress, and the paths in its `pending` list are still conflicted. Continue to classification.
-   - **Else** → the resolver could not go on. Either it aborted the merge, because a ledger, lockfile, register, embedding-doc or install-record resolution, the merge commit or `bkit:generate` failed, or it found no merge in progress. Name which in the log entry:
+   - **If** it printed `HAND_RESOLVE` → the `pending` paths remain conflicted. Continue to classification.
+   - **Else** → the resolver aborted the merge or found no merge in progress. Name which in the log entry:
      - Set `Verdict` = `FAIL` with `Edit`.
      - Go straight to setting `Verdict`.
 7. Classify the conflicts:
@@ -88,7 +88,7 @@ tools:
        - A dependency manifest bump on one side only (`package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`) → take the bump.
        - Additive JSON array entries or object property additions with no key or position overlap → concatenate them.
      - `Refused resolutions`:
-       - An append-only ledger, the dependency lockfile, a generated register, an embedding doc or the install record that is still conflicted. The auto-resolver resolves those, so one left conflicted is a resolution that failed.
+       - An append-only ledger, the dependency lockfile, a generated register, an embedding doc or `.bkit/version` still conflicted after the auto-resolver ran.
        - The same function or method body edited on both sides.
        - The same JSON key with different values, except the one-sided bumps above.
        - The same line edited on both sides with different content.
@@ -101,7 +101,7 @@ tools:
      - Replace each conflict-marker hunk with the merged result, using `Edit`.
      - Run `git add <file>`.
      - Append a log entry.
-   - Run the auto-resolver again. With no conflicted path left it commits the merge and runs `bkit:generate`. Repeat the auto-resolver, classification and resolution until it prints `MERGE_COMPLETE` or `Verdict` = `FAIL`.
+   - Run the auto-resolver again to commit the merge and run `bkit:generate`, repeating until it prints `MERGE_COMPLETE` or `Verdict` = `FAIL`.
 9. **If** `Verdict` != `FAIL` → run the verify gate:
    - Run `pnpm bkit:gate:install-static-unit-build`.
    - Append a log entry with its exit code.
@@ -117,7 +117,21 @@ tools:
     - Confirm that the working tree is clean with `git status --short`.
     - Write the `.rebase-failed` sentinel file:
       ```bash
-      mkdir -p "$(dirname "{STATUS}")" && touch "$(dirname "{STATUS}")/.rebase-failed"
+      top="$(cd "$(git rev-parse --show-toplevel)" && pwd -P)" || exit 1
+      dir="$(dirname "{STATUS}")"
+      case "$dir" in /*) ;; *) dir="$(pwd -P)/$dir" ;; esac
+      case "$dir/" in "$top/"*) rel="${dir%/}/"; rel="${rel#"$top/"}" ;; *) exit 1 ;; esac
+      case "/$rel" in */../*|*/.[gG][iI][tT]/*) exit 1 ;; esac
+      cur="$top"
+      while [ -n "$rel" ]; do
+        seg="${rel%%/*}"; rel="${rel#*/}"
+        case "$seg" in ""|.) continue ;; esac
+        cur="$cur/$seg"
+        [ ! -L "$cur" ] || exit 1
+        [ -d "$cur" ] || mkdir "$cur" || exit 1
+      done
+      f="$(dirname "{STATUS}")/.rebase-failed"
+      [ ! -L "$f" ] && { [ ! -e "$f" ] || [ -f "$f" ]; } && touch "$(dirname "{STATUS}")/.rebase-failed"
       ```
     - Append the log entry `ABORTED — clean tree restored`.
 
diff --git a/.opencode/agents/bkit-ship-conflict-resolve.md b/.opencode/agents/bkit-ship-conflict-resolve.md
index e7ddb7f46..5c2748f77 100644
--- a/.opencode/agents/bkit-ship-conflict-resolve.md
+++ b/.opencode/agents/bkit-ship-conflict-resolve.md
@@ -58,11 +58,11 @@ tools:
    - Run `git rev-parse -q --verify MERGE_HEAD`.
    - Resolve the caller's engine-recorded `{MERGE_TARGET}` with `git rev-parse --verify "{MERGE_TARGET}^{commit}"` and compare it with `MERGE_HEAD`.
    - **If** either value is unreadable or the values differ → set `Verdict` = `FAIL` with `Edit`, name the target mismatch in the log and go straight to setting `Verdict`.
-   - **If** it prints nothing → no merge of the recorded target is in progress, so there is no conflict here to resolve:
+   - **If** it prints nothing → no merge of the recorded target is in progress, so nothing here is conflicted:
      - Set `Verdict` = `FAIL` with `Edit`.
      - Go straight to setting `Verdict`.
    - Append a log entry.
-6. Run the auto-resolver before classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (where the register's script copies that block) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge in progress when a conflict needs judgement. `{STATUS}` is the Read list's `status.jsonl` path:
+6. Run the auto-resolver before classification. It resolves the auto-managed files, commits the merge and runs `bkit:generate`, or pauses when a conflict needs judgement (`{STATUS}` is the Read list's `status.jsonl` path):
    ```bash
    BKIT="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"
    [ -x "$BKIT" ] || BKIT="$(command -v bkit || echo "$BKIT")"
@@ -75,8 +75,8 @@ tools:
    ```
    - Append a log entry with what it printed and its `resolved` and `pending` paths.
    - **If** it printed `MERGE_COMPLETE` → the merge is committed. Skip to the verify gate.
-   - **If** it printed `HAND_RESOLVE` → the merge is still in progress, and the paths in its `pending` list are still conflicted. Continue to classification.
-   - **Else** → the resolver could not go on. Either it aborted the merge, because a ledger, lockfile, register, embedding-doc or install-record resolution, the merge commit or `bkit:generate` failed, or it found no merge in progress. Name which in the log entry:
+   - **If** it printed `HAND_RESOLVE` → the `pending` paths remain conflicted. Continue to classification.
+   - **Else** → the resolver aborted the merge or found no merge in progress. Name which in the log entry:
      - Set `Verdict` = `FAIL` with `Edit`.
      - Go straight to setting `Verdict`.
 7. Classify the conflicts:
@@ -89,7 +89,7 @@ tools:
        - A dependency manifest bump on one side only (`package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`) → take the bump.
        - Additive JSON array entries or object property additions with no key or position overlap → concatenate them.
      - `Refused resolutions`:
-       - An append-only ledger, the dependency lockfile, a generated register, an embedding doc or the install record that is still conflicted. The auto-resolver resolves those, so one left conflicted is a resolution that failed.
+       - An append-only ledger, the dependency lockfile, a generated register, an embedding doc or `.bkit/version` still conflicted after the auto-resolver ran.
        - The same function or method body edited on both sides.
        - The same JSON key with different values, except the one-sided bumps above.
        - The same line edited on both sides with different content.
@@ -102,7 +102,7 @@ tools:
      - Replace each conflict-marker hunk with the merged result, using `Edit`.
      - Run `git add <file>`.
      - Append a log entry.
-   - Run the auto-resolver again. With no conflicted path left it commits the merge and runs `bkit:generate`. Repeat the auto-resolver, classification and resolution until it prints `MERGE_COMPLETE` or `Verdict` = `FAIL`.
+   - Run the auto-resolver again to commit the merge and run `bkit:generate`, repeating until it prints `MERGE_COMPLETE` or `Verdict` = `FAIL`.
 9. **If** `Verdict` != `FAIL` → run the verify gate:
    - Run `pnpm bkit:gate:install-static-unit-build`.
    - Append a log entry with its exit code.
@@ -118,7 +118,21 @@ tools:
     - Confirm that the working tree is clean with `git status --short`.
     - Write the `.rebase-failed` sentinel file:
       ```bash
-      mkdir -p "$(dirname "{STATUS}")" && touch "$(dirname "{STATUS}")/.rebase-failed"
+      top="$(cd "$(git rev-parse --show-toplevel)" && pwd -P)" || exit 1
+      dir="$(dirname "{STATUS}")"
+      case "$dir" in /*) ;; *) dir="$(pwd -P)/$dir" ;; esac
+      case "$dir/" in "$top/"*) rel="${dir%/}/"; rel="${rel#"$top/"}" ;; *) exit 1 ;; esac
+      case "/$rel" in */../*|*/.[gG][iI][tT]/*) exit 1 ;; esac
+      cur="$top"
+      while [ -n "$rel" ]; do
+        seg="${rel%%/*}"; rel="${rel#*/}"
+        case "$seg" in ""|.) continue ;; esac
+        cur="$cur/$seg"
+        [ ! -L "$cur" ] || exit 1
+        [ -d "$cur" ] || mkdir "$cur" || exit 1
+      done
+      f="$(dirname "{STATUS}")/.rebase-failed"
+      [ ! -L "$f" ] && { [ ! -e "$f" ] || [ -f "$f" ]; } && touch "$(dirname "{STATUS}")/.rebase-failed"
       ```
     - Append the log entry `ABORTED — clean tree restored`.
 
diff --git a/dist/commands/workflow/branches.js b/dist/commands/workflow/branches.js
index 1025b48e9..f5f86e76a 100644
--- a/dist/commands/workflow/branches.js
+++ b/dist/commands/workflow/branches.js
@@ -2031,9 +2031,13 @@ function sentinelSafeParent(realTop, sentinelPath) {
     const parts = rel.split(path.sep);
     let walk = realTop;
     for (let i = 0; i < parts.length - 1; i++) {
+        if (parts[i].toLowerCase() === ".git")
+            return false;
         walk = path.join(walk, parts[i]);
         const st = fs.lstatSync(walk, { throwIfNoEntry: false });
-        if (st !== undefined && (st.isSymbolicLink() || !st.isDirectory()))
+        if (st === undefined)
+            break;
+        if (st.isSymbolicLink() || !st.isDirectory())
             return false;
     }
     return true;
@@ -2043,37 +2047,56 @@ function resolveSentinelPath(cwd, top, raw) {
         throw new CommandError(EXIT.USAGE, "--sentinel needs a file path inside the repository");
     }
     const realTop = fs.realpathSync(top);
-    const candidate = path.resolve(cwd, raw);
-    const segments = [];
-    let cur = candidate;
-    for (;;) {
-        const st = fs.lstatSync(cur, { throwIfNoEntry: false });
-        if (st !== undefined && !st.isSymbolicLink() && st.isDirectory()) {
-            if (fs.realpathSync(cur) === realTop)
+    const realCwd = fs.realpathSync(cwd);
+    let candidate;
+    if (path.isAbsolute(raw)) {
+        const abs = path.resolve(raw);
+        let mapped;
+        for (const start of [top, cwd]) {
+            let prefix = path.resolve(start);
+            for (;;) {
+                if ((abs === prefix || abs.startsWith(prefix + path.sep)) &&
+                    fs.realpathSync(prefix) === realTop) {
+                    mapped = abs === prefix ? realTop : path.join(realTop, abs.slice(prefix.length + 1));
+                    break;
+                }
+                const parent = path.dirname(prefix);
+                if (parent === prefix)
+                    break;
+                prefix = parent;
+            }
+            if (mapped !== undefined)
                 break;
         }
-        const parent = path.dirname(cur);
-        if (parent === cur) {
-            throw new CommandError(EXIT.USAGE, `--sentinel must resolve inside ${top}`);
-        }
-        segments.unshift(path.basename(cur));
-        cur = parent;
+        candidate = mapped ?? abs;
+    }
+    else {
+        candidate = path.resolve(realCwd, raw);
     }
-    if (segments.length === 0) {
+    if (candidate === realTop) {
         throw new CommandError(EXIT.USAGE, `--sentinel must name a file inside ${top}`);
     }
+    const rel = path.relative(realTop, candidate);
+    if (rel === "" || rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel)) {
+        throw new CommandError(EXIT.USAGE, `--sentinel must resolve inside ${top}`);
+    }
+    const parts = rel.split(path.sep);
     let walk = realTop;
-    for (let i = 0; i < segments.length; i++) {
-        walk = path.join(walk, segments[i]);
+    for (let i = 0; i < parts.length; i++) {
+        const part = parts[i];
+        if (part.toLowerCase() === ".git") {
+            throw new CommandError(EXIT.USAGE, `--sentinel ${raw} must not traverse a symlink or non-file target`);
+        }
+        walk = path.join(walk, part);
         const st = fs.lstatSync(walk, { throwIfNoEntry: false });
         if (st === undefined)
-            continue;
-        const isLeaf = i === segments.length - 1;
+            break;
+        const isLeaf = i === parts.length - 1;
         if (st.isSymbolicLink() || (isLeaf ? !st.isFile() : !st.isDirectory())) {
             throw new CommandError(EXIT.USAGE, `--sentinel ${raw} must not traverse a symlink or non-file target`);
         }
     }
-    return walk;
+    return candidate;
 }
 function clearSentinel(top, sentinelPath) {
     if (!sentinelPath)
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 0d15756f0..142458021 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -511,3 +511,4 @@
 {"schema":3,"ts":1796127385242,"firstTs":1796127385242,"updates":1,"kind":"deferral","key":"927-debug-engine-runner-for-normal-reproductions","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","model":"gemini-4-carbon"},"references":["927-build-debug-prove","https://github.com/cbartens/bkit/issues/927","docs/plans/202612/logs/927-build-debug-prove/plan-v2-reviewed.md"],"type":"feature","category":"testing","severity":"LOW","reason":"own-cycle","summary":"Moving normal failing Debug reproductions under an engine single-file JUnit test runner instead of the declared gate run","description":"Normal failing Debug reproductions span end-to-end, shell and soak suites as well as repositories that do not declare bkit:test:file, whereas older-commit proof runs single-file JUnit assertions; unifying normal Debug reproductions under an engine runner is plan-sized because it requires a tier-aware reproduction runner contract across unit, integration, shell, end-to-end and soak suites without breaking repositories lacking bkit:test:file.","remediation":"Keep normal failing Debug reproductions on the declared gate run while bkit tests prove verifies already-fixed candidates; design a multi-tier engine reproduction runner in a dedicated cycle if unified Debug red recording is later needed.","source":"docs/plans/202612/logs/927-build-debug-prove/plan-review-1.md:28","status":"OPEN"}
 {"schema":3,"ts":1796127385243,"firstTs":1796127385243,"updates":1,"kind":"deferral","key":"927-auto-copy-sibling-test-helpers-to-parent-worktree","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","model":"gemini-4-carbon"},"references":["927-build-debug-prove","https://github.com/cbartens/bkit/issues/927","docs/plans/202612/logs/927-build-debug-prove/plan-v2-reviewed.md"],"type":"feature","category":"testing","severity":"LOW","reason":"own-cycle","summary":"Automatically discovering and copying newly created sibling test-helper files alongside named test files into a parent commit's throwaway worktree","description":"proveAtParent copies only the named test files into the parent commit's throwaway checkout, and missing newly created helper files cleanly fail to load and fall back without false proof; automatic helper discovery is plan-sized because it requires either stack-agnostic import-graph resolution across languages or a new plan and brief manifest contract that distinguishes test-only helpers from branch production modules.","remediation":"Keep passing tests self-contained or rely on the load-error fallback when a new helper file did not exist at the parent commit; design explicit helper-file manifest or import-resolution support in its own cycle if multi-file test fixtures become common.","source":"docs/plans/202612/logs/927-build-debug-prove/plan-review-1.md:29","status":"OPEN"}
 {"schema":3,"ts":1796137911197,"firstTs":1796137911197,"updates":1,"kind":"deferral","key":"1104-ship-conflict-failure-challenge-low-bkit-core-engine-commands-workflow-branches-ts-2711","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1104-ship-conflict-failure"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Empty `--sentinel=\"\"` on `bkit branches sync` (`--merge` or `--reconcile-feature`) resolves to `ctx.cwd` and crashes with an unhandled `EISDIR` error from `fs.rmSync`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/branches.ts:2711: Empty `--sentinel=\"\"` on `bkit branches sync` (`--merge` or `--reconcile-feature`) resolves to `ctx.cwd` and crashes with an unhandled `EISDIR` error from `fs.rmSync`. Done when: `syncVerb` rejects `--sentinel=\"\"` (empty string) with `CommandError(EXIT.USAGE, ...)` before touching the filesystem, `dist/commands/workflow/branches.js` is rebuilt, and `branches.test.ts` passes","source":".bkit/core/engine/commands/workflow/branches.ts:2711","status":"OPEN"}
+{"schema":3,"ts":1796168400504,"firstTs":1796168400504,"updates":1,"kind":"deferral","key":"1104-ship-conflict-failure-challenge-low-bkit-core-engine-commands-workflow-branches-ts-2507","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1104-ship-conflict-failure"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`resolveSentinelPath` accepts `--sentinel` paths targeting `.git` or files under `.git/`, letting `bkit branches sync` (`--merge` or `--reconcile-feature`) delete or truncate `.git/config`, `.git/hooks/*`, `.git/HEAD`, or a linked worktree's `.git` file","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/branches.ts:2507: `resolveSentinelPath` accepts `--sentinel` paths targeting `.git` or files under `.git/`, letting `bkit branches sync` (`--merge` or `--reconcile-feature`) delete or truncate `.git/config`, `.git/hooks/*`, `.git/HEAD`, or a linked worktree's `.git` file. Done when: Both `resolveSentinelPath` (`branches.ts:2484-2521`) and `sentinelSafeParent` (`branches.ts:2471-2482`) reject any `--sentinel` path containing a `.git` path segment (case-insensitively, blocking both `.git/**` in a standard checkout and `.git` as a regular file in a linked worktree, aligning with `docs/security.md` § Trust boundaries / § Input validation and § Secrets / § Supply-Chain pre-push hook integrity) with `CommandError(EXIT.USAGE, ...)` before `clearSentinel` or `writeSentinel` touches disk, `dist/commands/workflow/branches.js` is rebuilt, and `branches.test.ts` passes","source":".bkit/core/engine/commands/workflow/branches.ts:2507","status":"OPEN"}
