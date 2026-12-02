diff --git a/.agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md b/.agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
index 8d3b9eb76..3bb90666a 100644
--- a/.agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
+++ b/.agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
@@ -61,7 +61,7 @@ tools:
      - Set `Verdict` = `FAIL` with `Edit`.
      - Go straight to setting `Verdict`.
    - Append a log entry.
-6. Run the auto-resolver before any hand-classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (a doc the register's script copies that block into) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge still in progress when a conflict needs judgement. `{STATUS}` is the `status.jsonl` path the Read list names:
+6. Run the auto-resolver before classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (where the register's script copies that block) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge in progress when a conflict needs judgement. `{STATUS}` is the Read list's `status.jsonl` path:
    ```bash
    BKIT="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"
    [ -x "$BKIT" ] || BKIT="$(command -v bkit || echo "$BKIT")"
@@ -98,7 +98,7 @@ tools:
      - Go straight to setting `Verdict`.
 8. Resolve the `Allowed resolutions` files:
    - For each file:
-     - Replace each conflict-marker hunk in it with the merged result, using `Edit`.
+     - Replace each conflict-marker hunk with the merged result, using `Edit`.
      - Run `git add <file>`.
      - Append a log entry.
    - Run the auto-resolver again. With no conflicted path left it commits the merge and runs `bkit:generate`. Repeat the auto-resolver, classification and resolution until it prints `MERGE_COMPLETE` or `Verdict` = `FAIL`.
@@ -115,7 +115,10 @@ tools:
       - Run `git merge --abort`.
       - **If** it exits non-zero → append its error to the log word for word.
     - Confirm that the working tree is clean with `git status --short`.
-    - Leave the `.rebase-failed` sentinel file in place.
+    - Write the `.rebase-failed` sentinel file:
+      ```bash
+      mkdir -p "$(dirname "{STATUS}")" && touch "$(dirname "{STATUS}")/.rebase-failed"
+      ```
     - Append the log entry `ABORTED — clean tree restored`.
 
 **Output format:**
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index a0b5529f5..791ca76dc 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -849,7 +849,7 @@ Every command has a `🤖 Failure Path` section before Step 1. Any step, tool or
 | --- | --- | --- | --- |
 | 1 | Append-only ledgers (`docs/knowledge.jsonl`, `docs/decisions.jsonl`, `docs/deferrals.jsonl`, `docs/failures.jsonl`, `.bkit/issues.jsonl`, `docs/roadmap.md`, `.bkit/stats.jsonl`) + per-FID `status.jsonl` (`docs/plans/**/status.jsonl`) | `merge=union` — git auto-concatenates both sides | `.gitattributes` (template at `.bkit/shared/.gitattributes`, installed to consumer roots by `bkit install`); conflict never reaches the workflow |
 | 2 | Any combination of the Tier-1 ledgers, `.bkit/friction.jsonl`, the dependency lockfile (pnpm, npm, yarn, bun, cargo, go, uv), a generated register (`docs/capabilities.md`, `REGISTERS` in `.bkit/core/engine/commands/workflow/branches.ts`), an embedding doc (a doc the register's script copies a generated block into, listed by `GRAPH_EMBED_DOCS` in the repo's `scripts/graphify/bkit-graphify.sh`; the shipped template lists none), the install record (`.bkit/version`), and this feature's own plan files (`docs/plans/{YYYYMM}/logs/{FID}/` and `docs/plans/{YYYYMM}/{FID}-plan.md`, on a branch named `feat/{FID}`; a plan-closed branch left on the remote holds the same files `dev` does) | `bkit branches rebase` — union-resolves each ledger (`git merge-file --union` over the three index stages), takes the rebase target's lockfile and regenerates it (`LOCKFILE_REGENERATE`, `.bkit/core/engine/shared/package-manager.ts`), takes the rebase target's copy of a register and carries the branch's edit to its hand-written region (the overrides block) onto it, takes the rebase target's copy of an embedding doc's generated block and merges the rest of that doc as git would, merges the install record entry by entry (each entry takes the side that changed it, and the rebase target's value when both did), takes the rebase target's copy of this feature's own plan files (`RESOLVED {path} — took the rebase target's copy`; a branch copy that differs from the target's is first kept under the outbox's `{FID}/dropped-logs/{time}/{path}`, one `{time}` folder per rebase and `{time}/round-{N}/{path}` for a later round's copy of a path already kept, and that path is named on the `RESOLVED` line; a commit emptied by taking the target's copy over a branch side that changed or deleted the file is skipped with `SKIPPED a commit emptied by taking the rebase target's copy of {paths}`; when that copy cannot be kept aside the rebase refuses with `REFUSE {path} — the branch's differing copy could not be kept aside ({error}); routing to Failure Path`; another feature's plan logs and a plan file on a branch not named `feat/{FID}` still refuse, where `{FID}` is a slug of lowercase letters, digits and dashes, so `feat/logs/995-y/x` gets no plan-file rule), then drives `--continue` / `--skip` to completion. Once the rebase completes it runs the register's rebuild script (`scripts/graphify/bkit-graphify.sh refresh`) when that script exists, and commits only the paths the rebuild changed. The install record needs no rebuild: `bkit upgrade` refreshes a fingerprint left at the target's value once the file matches what bkit writes, and until then treats that file as edited by hand. When both sides changed the hand-written region, an embedding doc still conflicts outside its generated block, or a side deleted the install record, the rebase refuses, as in Tier 3. A rebuild that fails, or a missing script, leaves the target's copy and does not fail the rebase: the pre-push gate, CI and ship's `bkit:generate` still judge the register | `bkit worktrees setup` exits 3 on a conflicted resume rebase and leaves it in progress → Step 2 runs `bkit branches rebase --sentinel= --log-file= --file=` → re-runs `setup`; non-zero → Failure Path. A completed rebase writes one `engine-action` row (`action: rebase`, key `rebase/<old HEAD>`, ref the new HEAD) to `status.jsonl`, from `setup` itself or from `--file=`, so a rewritten branch history is on the record |
-| 3 | Code, configs, anything else | `bkit branches rebase` refuses (exit 3), aborts the rebase, and writes sentinel `docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed` → Failure Path → conditional handover (`bkit workflows fail` reports `handoverNeeded`) | Sentinel-file pattern. In `/bkit-ship`, `bkit branches sync` (`--reconcile-feature` in Steps 2 and 3, `--merge` in Step 4 and `@bkit-ship-conflict-resolve`) removes `.rebase-failed` on entry and writes it on both `pending` (exit 24) and `refused` outcomes. On `pending`, `sync` resolves the merge's ledgers, lockfile, generated register, embedding docs and install record itself, leaves the other paths conflicted with the merge in progress, writes `.rebase-failed` and exits 24 (`pending`). Step 4 then invokes `@bkit-ship-conflict-resolve`, which resolves mechanical conflicts and runs `sync --merge` again, deleting `.rebase-failed` when the merge completes cleanly, or aborts on `FAIL` with `.rebase-failed` left in place for the Failure Path handover. A ledger, lockfile, register, embedding-doc, install-record or pre-merge check that refuses also leaves `.rebase-failed` in place |
+| 3 | Code, configs, anything else | `bkit branches rebase` refuses (exit 3), aborts the rebase, and writes sentinel `docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed` → Failure Path → conditional handover (`bkit workflows fail` reports `handoverNeeded`) | Sentinel-file pattern. In `/bkit-ship`, `bkit branches sync` (`--reconcile-feature` in Steps 2 and 3, `--merge` in Step 4 and `@bkit-ship-conflict-resolve`) clears `.rebase-failed` once preflight and fetch pass and writes it on `pending` (exit 24), `refused` and failed-generate (exit 25) outcomes. On `pending`, `sync` resolves the merge's ledgers, lockfile, generated register, embedding docs and install record itself, leaves the other paths conflicted with the merge in progress, writes `.rebase-failed` and exits 24 (`pending`). Step 4 then invokes `@bkit-ship-conflict-resolve`, which resolves mechanical conflicts and runs `sync --merge` again, deleting `.rebase-failed` when the merge completes cleanly, or aborts on `FAIL` and writes `.rebase-failed` for the Failure Path handover. A ledger, lockfile, register, embedding-doc, install-record, `bkit:generate` or pre-merge eligibility check that fails or refuses also writes `.rebase-failed` |
 
 **Why Tier 1 `merge=union` not workflow step:** the trade-off is interleaved or duplicated rows when both sides append. Readers de-dupe on an identity tuple (`(kind, repo, key)`), so that is not a regression. `.gitattributes` is the standard git mechanism and pre-empts the conflict for all callers. It excludes `.bkit/friction.jsonl`, because same-`key` updates break the strict-append union safety.
 
diff --git a/.bkit/core/engine/audits/workflows/ship-invariants.test.ts b/.bkit/core/engine/audits/workflows/ship-invariants.test.ts
index 2e14474d5..2575c1932 100644
--- a/.bkit/core/engine/audits/workflows/ship-invariants.test.ts
+++ b/.bkit/core/engine/audits/workflows/ship-invariants.test.ts
@@ -1186,4 +1186,21 @@ describe("ship conflict sentinel coverage", () => {
       expect(line).toContain('--sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"');
     }
   });
+
+  it("bkit-ship-conflict-resolve restores .rebase-failed on FAIL after verify-gate failure", () => {
+    const resolver = fs.readFileSync(
+      path.join(REPO_ROOT, ".bkit/core/prompts/bkit-ship-conflict-resolve.md"),
+      "utf-8",
+    );
+    const step11 = section(
+      resolver,
+      /^11\. \*\*If\*\* `Verdict` = `FAIL`:/,
+      /^\*\*Output format:\*\*/,
+    );
+    expect(step11).not.toBe("");
+    expect(step11).not.toContain("Leave the `.rebase-failed` sentinel file in place");
+    const bash = fences(step11).join("\n");
+    expect(bash).toContain('"$(dirname "{STATUS}")/.rebase-failed"');
+    expect(bash).toMatch(/(?:\btouch\b|>)\s*"\$\(dirname "\{STATUS\}"\)\/\.rebase-failed"/);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/branches.test.ts b/.bkit/core/engine/commands/workflow/branches.test.ts
index 61f197c0f..4af95b999 100644
--- a/.bkit/core/engine/commands/workflow/branches.test.ts
+++ b/.bkit/core/engine/commands/workflow/branches.test.ts
@@ -3506,6 +3506,76 @@ describe("branches sync feature reconciliation", { timeout: GIT_TIMEOUT }, () =>
     expect(fs.existsSync(path.join(clone, FEATURE_SENTINEL))).toBe(false);
     expect(git(clone, "status", "--porcelain").out).toBe("");
   });
+
+  it("--reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25)", async () => {
+    const { clone, other } = published("feature-sentinel-generate-fail");
+    commit(
+      clone,
+      {
+        "package.json": JSON.stringify({
+          name: "x",
+          scripts: { "bkit:generate": 'node -e "process.exit(1)"' },
+        }),
+      },
+      "chore: failing generate script",
+    );
+    const remote = cloudCommit(other, { "cloud.txt": "cloud work\n" });
+    const r = await reconcile(clone, `--sentinel=${FEATURE_SENTINEL}`);
+    expect(r.code).toBe(25);
+    expect(r.json).toMatchObject({
+      outcome: "merged",
+      merged: true,
+      generated: false,
+      remoteHead: remote,
+      target: remote,
+      sentinel: FEATURE_SENTINEL,
+    });
+    expect(fs.existsSync(path.join(clone, FEATURE_SENTINEL))).toBe(true);
+  });
+
+  it("--reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry", async () => {
+    const remoteCase = unpublishedDev("remote-inherited-sentinel");
+    const remoteHead = remoteCase.importDev();
+    const remoteRefused = await reconcile(remoteCase.clone, `--sentinel=${FEATURE_SENTINEL}`);
+    expect(remoteRefused.code).toBe(7);
+    expect(remoteRefused.err).toContain(remoteCase.inherited.slice(0, 7));
+    expect(remoteRefused.err).toMatch(/unpublished|unpushed/);
+    expect(sha(remoteCase.clone)).toBe(remoteCase.local);
+    expect(sha(remoteCase.origin, "refs/heads/feat/1-x")).toBe(remoteHead);
+    expect(fs.existsSync(path.join(remoteCase.clone, FEATURE_SENTINEL))).toBe(true);
+
+    const localCase = unpublishedDev("local-inherited-sentinel");
+    expect(git(localCase.clone, "merge", "--no-edit", "dev").ok).toBe(true);
+    const localHead = sha(localCase.clone);
+    const localRefused = await reconcile(localCase.clone, `--sentinel=${FEATURE_SENTINEL}`);
+    expect(localRefused.code).toBe(7);
+    expect(localRefused.err).toContain(localCase.inherited.slice(0, 7));
+    expect(localRefused.err).toMatch(/unpublished|unpushed/);
+    expect(sha(localCase.clone)).toBe(localHead);
+    expect(fs.existsSync(path.join(localCase.clone, FEATURE_SENTINEL))).toBe(true);
+  });
+
+  it("--reconcile-feature refuses to follow a symlink at --sentinel checked out from the remote feature branch on pending conflict", async () => {
+    const { clone, other } = published("feature-sentinel-symlink");
+    const outsideDir = tmp("feature-sentinel-victim");
+    const victim = path.join(outsideDir, "victim.txt");
+    fs.writeFileSync(victim, "precious content\n");
+    commit(clone, { "src.txt": "laptop\n" }, "feat: laptop edit");
+    write(other, "src.txt", "code v0\ncloud\n");
+    fs.mkdirSync(path.dirname(path.join(other, FEATURE_SENTINEL)), { recursive: true });
+    fs.symlinkSync(victim, path.join(other, FEATURE_SENTINEL));
+    expect(git(other, "add", "-A").ok).toBe(true);
+    expect(git(other, "commit", "-q", "-m", "feat: cloud work with sentinel symlink").ok).toBe(
+      true,
+    );
+    expect(git(other, "push", "-q", "origin", "HEAD:feat/1-x").ok).toBe(true);
+
+    const r = await reconcile(clone, `--sentinel=${FEATURE_SENTINEL}`);
+    expect(r.code).not.toBe(0);
+    expect(fs.readFileSync(victim, "utf-8")).toBe("precious content\n");
+    expect(fs.lstatSync(path.join(clone, FEATURE_SENTINEL)).isSymbolicLink()).toBe(true);
+    expect(r.json?.sentinel).toBeFalsy();
+  });
 });
 
 describe("branches sync", { timeout: GIT_TIMEOUT }, () => {
@@ -4005,6 +4075,125 @@ describe("branches sync", { timeout: GIT_TIMEOUT }, () => {
     expect((await run(clone, ["sync", "--merge-docs", "--head=HEAD"])).code).toBe(2);
     expect((await run(clone, ["sync", "--head=nope"])).code).toBe(2);
   });
+
+  it("--merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25)", async () => {
+    const { origin, clone } = feature("merge-generate-fail");
+    commit(
+      clone,
+      {
+        "package.json": JSON.stringify({
+          name: "x",
+          scripts: { "bkit:generate": 'node -e "process.exit(1)"' },
+        }),
+      },
+      "chore: failing generate script",
+    );
+    landOnDev(origin, { "src.txt": "moved\n" });
+    const r = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`]);
+    expect(r.code).toBe(25);
+    expect(r.json).toMatchObject({
+      outcome: "merged",
+      merged: true,
+      generated: false,
+      sentinel: SENTINEL,
+    });
+    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);
+  });
+
+  it("--merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge", async () => {
+    const { origin, clone } = feature("merge-preserve-sentinel");
+    commit(clone, { "src.txt": "branch\n" }, "feat: code");
+    landOnDev(origin, { "src.txt": "dev\n" });
+    const first = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`]);
+    expect(first.code).toBe(24);
+    expect(inMerge(clone)).toBe(true);
+    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);
+
+    const badTarget = await run(clone, [
+      "sync",
+      "--merge",
+      "--target=not-a-commit",
+      `--sentinel=${SENTINEL}`,
+    ]);
+    expect(badTarget.code).toBe(2);
+    expect(inMerge(clone)).toBe(true);
+    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);
+
+    const emptyTarget = await run(clone, [
+      "sync",
+      "--merge",
+      "--target=",
+      `--sentinel=${SENTINEL}`,
+    ]);
+    expect(emptyTarget.code).toBe(2);
+    expect(inMerge(clone)).toBe(true);
+    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);
+
+    git(clone, "remote", "set-url", "origin", path.join(tmp("gone"), "missing"));
+    const fetchFailed = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`]);
+    expect(fetchFailed.code).toBe(10);
+    expect(inMerge(clone)).toBe(true);
+    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);
+  });
+
+  it("--merge refuses to follow a symlink at --sentinel checked out from the merge target on pending conflict", async () => {
+    const { origin, clone } = feature("merge-sentinel-symlink");
+    const outsideDir = tmp("merge-sentinel-victim");
+    const victim = path.join(outsideDir, "victim.txt");
+    fs.writeFileSync(victim, "precious content\n");
+    commit(clone, { "src.txt": "branch\n" }, "feat: code");
+    const devClone = tmp("merge-sentinel-dev");
+    git(devClone, "clone", "-q", "-b", "dev", origin, ".");
+    write(devClone, "src.txt", "code v0\ndev\n");
+    fs.mkdirSync(path.dirname(path.join(devClone, SENTINEL)), { recursive: true });
+    fs.symlinkSync(victim, path.join(devClone, SENTINEL));
+    git(devClone, "add", "-A");
+    git(devClone, "commit", "-q", "-m", "dev change with sentinel symlink");
+    git(devClone, "push", "-q", "origin", "dev");
+
+    const r = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`]);
+    expect(r.code).not.toBe(0);
+    expect(fs.readFileSync(victim, "utf-8")).toBe("precious content\n");
+    expect(fs.lstatSync(path.join(clone, SENTINEL)).isSymbolicLink()).toBe(true);
+    expect(r.json?.sentinel).toBeFalsy();
+  });
+
+  it("sync rejects --sentinel resolving outside the repository root before deleting or writing", async () => {
+    const { clone } = feature("sync-sentinel-outside");
+    const outsideDir = tmp("sentinel-outside");
+    const externalFile = path.join(outsideDir, "keep.txt");
+    fs.writeFileSync(externalFile, "must survive\n");
+    const relOutside = path.relative(clone, externalFile);
+    fs.mkdirSync(path.join(clone, "docs/plans"), { recursive: true });
+    fs.symlinkSync(outsideDir, path.join(clone, "docs/plans/escape"));
+    fs.symlinkSync(externalFile, path.join(clone, "docs/plans/leaf-link"));
+
+    for (const bad of [
+      externalFile,
+      relOutside,
+      "",
+      ".",
+      clone,
+      "docs/plans/escape/keep.txt",
+      "docs/plans/leaf-link",
+    ]) {
+      const mergeAttempt = await run(clone, ["sync", "--merge", `--sentinel=${bad}`]);
+      expect(mergeAttempt.code, `merge sentinel=${bad}`).toBe(2);
+      expect(fs.existsSync(externalFile)).toBe(true);
+      expect(fs.readFileSync(externalFile, "utf-8")).toBe("must survive\n");
+
+      const reconcileAttempt = await run(clone, [
+        "sync",
+        "--reconcile-feature",
+        "--fid=1-x",
+        `--sentinel=${bad}`,
+      ]);
+      expect(reconcileAttempt.code, `reconcile sentinel=${bad}`).toBe(2);
+      expect(fs.existsSync(externalFile)).toBe(true);
+      expect(fs.readFileSync(externalFile, "utf-8")).toBe("must survive\n");
+    }
+    expect(fs.lstatSync(path.join(clone, "docs/plans/leaf-link")).isSymbolicLink()).toBe(true);
+  });
 });
 
 // ---------------------------------------------------------------------------
diff --git a/.bkit/core/engine/commands/workflow/branches.ts b/.bkit/core/engine/commands/workflow/branches.ts
index 0ca8f0489..27b07bc93 100644
--- a/.bkit/core/engine/commands/workflow/branches.ts
+++ b/.bkit/core/engine/commands/workflow/branches.ts
@@ -84,6 +84,7 @@ import { stepBase } from "./step-base.js";
 import { readRuns, readStatusRows, readStatusRowsAt } from "./status.js";
 import { declaredName, testSource } from "./test-blocks.js";
 import {
+  EXIT_REFUSED as EXIT_SHIP_INELIGIBLE,
   addAllButCopied,
   assertShipEligible,
   copyExcludes,
@@ -2467,13 +2468,113 @@ function recordMerge(statusFile: string, before: string | null, after: string |
   });
 }
 
-function writeSentinel(sentinelPath: string | undefined): boolean {
-  if (!sentinelPath) return false;
-  fs.mkdirSync(path.dirname(sentinelPath), { recursive: true });
-  fs.writeFileSync(sentinelPath, "");
+function sentinelSafeParent(realTop: string, sentinelPath: string): boolean {
+  const rel = path.relative(realTop, sentinelPath);
+  if (rel === "" || rel.startsWith("..") || path.isAbsolute(rel)) return false;
+  const parts = rel.split(path.sep);
+  let walk = realTop;
+  for (let i = 0; i < parts.length - 1; i++) {
+    walk = path.join(walk, parts[i]!);
+    const st = fs.lstatSync(walk, { throwIfNoEntry: false });
+    if (st !== undefined && (st.isSymbolicLink() || !st.isDirectory())) return false;
+  }
   return true;
 }
 
+function resolveSentinelPath(cwd: string, top: string, raw: string): string {
+  if (raw === "" || raw.includes("\0")) {
+    throw new CommandError(EXIT.USAGE, "--sentinel needs a file path inside the repository");
+  }
+  const realTop = fs.realpathSync(top);
+  const candidate = path.resolve(cwd, raw);
+  const segments: string[] = [];
+  let cur = candidate;
+  for (;;) {
+    const st = fs.lstatSync(cur, { throwIfNoEntry: false });
+    if (st !== undefined && !st.isSymbolicLink() && st.isDirectory()) {
+      if (fs.realpathSync(cur) === realTop) break;
+    }
+    const parent = path.dirname(cur);
+    if (parent === cur) {
+      throw new CommandError(EXIT.USAGE, `--sentinel must resolve inside ${top}`);
+    }
+    segments.unshift(path.basename(cur));
+    cur = parent;
+  }
+  if (segments.length === 0) {
+    throw new CommandError(EXIT.USAGE, `--sentinel must name a file inside ${top}`);
+  }
+  let walk = realTop;
+  for (let i = 0; i < segments.length; i++) {
+    walk = path.join(walk, segments[i]!);
+    const st = fs.lstatSync(walk, { throwIfNoEntry: false });
+    if (st === undefined) continue;
+    const isLeaf = i === segments.length - 1;
+    if (st.isSymbolicLink() || (isLeaf ? !st.isFile() : !st.isDirectory())) {
+      throw new CommandError(
+        EXIT.USAGE,
+        `--sentinel ${raw} must not traverse a symlink or non-file target`,
+      );
+    }
+  }
+  return walk;
+}
+
+function clearSentinel(top: string, sentinelPath: string | undefined): void {
+  if (!sentinelPath) return;
+  const realTop = fs.realpathSync(top);
+  if (!sentinelSafeParent(realTop, sentinelPath)) return;
+  const st = fs.lstatSync(sentinelPath, { throwIfNoEntry: false });
+  if (st === undefined || st.isSymbolicLink() || !st.isFile()) return;
+  fs.unlinkSync(sentinelPath);
+}
+
+function writeSentinel(top: string, sentinelPath: string | undefined): boolean {
+  if (!sentinelPath) return false;
+  let realTop: string;
+  try {
+    realTop = fs.realpathSync(top);
+  } catch {
+    return false;
+  }
+  if (!sentinelSafeParent(realTop, sentinelPath)) return false;
+  const existing = fs.lstatSync(sentinelPath, { throwIfNoEntry: false });
+  if (existing !== undefined && (existing.isSymbolicLink() || !existing.isFile())) {
+    return false;
+  }
+  const dir = path.dirname(sentinelPath);
+  try {
+    fs.mkdirSync(dir, { recursive: true });
+    const realDir = fs.realpathSync(dir);
+    const relDir = path.relative(realTop, realDir);
+    if (
+      relDir.startsWith("..") ||
+      path.isAbsolute(relDir) ||
+      !sentinelSafeParent(realTop, sentinelPath)
+    ) {
+      return false;
+    }
+    const fd = fs.openSync(
+      sentinelPath,
+      fs.constants.O_WRONLY |
+        fs.constants.O_CREAT |
+        fs.constants.O_NOFOLLOW |
+        fs.constants.O_NONBLOCK,
+      0o666,
+    );
+    try {
+      const st = fs.fstatSync(fd);
+      if (!st.isFile() || st.nlink !== 1) return false;
+      fs.ftruncateSync(fd, 0);
+    } finally {
+      fs.closeSync(fd);
+    }
+    return true;
+  } catch {
+    return false;
+  }
+}
+
 function reconcileFeature(
   ctx: RunContext,
   top: string,
@@ -2513,8 +2614,6 @@ function reconcileFeature(
       return EXIT_FETCH_FAILED;
     }
   }
-  assertShipEligible(top, "HEAD");
-  if (probe.ok) assertShipEligible(top, remote);
   const headFlag = str(ctx.flags.head);
   if (
     headFlag !== undefined &&
@@ -2522,6 +2621,19 @@ function reconcileFeature(
   ) {
     throw new CommandError(EXIT.USAGE, `--head ${headFlag} does not name a commit`);
   }
+  clearSentinel(top, sentinelPath);
+  const checkEligible = (candidate: string) => {
+    try {
+      assertShipEligible(top, candidate);
+    } catch (err) {
+      if (err instanceof CommandError && err.code === EXIT_SHIP_INELIGIBLE) {
+        writeSentinel(top, sentinelPath);
+      }
+      throw err;
+    }
+  };
+  checkEligible("HEAD");
+  if (probe.ok) checkEligible(remote);
   if (!mergeInProgress(top) && hasLeftovers(top)) {
     const statusFile = str(ctx.flags.file);
     const relative =
@@ -2577,8 +2689,7 @@ function reconcileFeature(
     if (m.code !== EXIT.OK) {
       const resolvedTarget =
         git(top, ["rev-parse", "--verify", "--quiet", `${target}^{commit}`]) ?? target;
-      const wroteSentinel =
-        (m.outcome === "pending" || m.outcome === "refused") && writeSentinel(sentinelPath);
+      const wroteSentinel = writeSentinel(top, sentinelPath);
       ctx.emit({
         branch,
         head: after,
@@ -2630,7 +2741,7 @@ function reconcileFeature(
       if (code !== EXIT.OK) return code;
     }
   }
-  assertShipEligible(top, "HEAD");
+  checkEligible("HEAD");
   const unpublished = !probe.ok || commitsAhead(top, remote) > 0;
   if (unpublished && SKIP_CI_TOKEN.test(git(top, ["log", "-1", "--format=%B"]) ?? "")) {
     const trigger = quietGit(top, [
@@ -2708,27 +2819,39 @@ function syncVerb(ctx: RunContext): number {
   }
   if (mergeDocs && merge)
     throw new CommandError(EXIT.USAGE, "give --merge or --merge-docs, not both");
-  const sentinel = str(ctx.flags.sentinel);
-  const sentinelPath = sentinel === undefined ? undefined : path.resolve(ctx.cwd, sentinel);
-  if ((merge || reconcile) && sentinelPath) fs.rmSync(sentinelPath, { force: true });
   const top = topLevel(ctx.cwd);
+  const sentinel = str(ctx.flags.sentinel);
+  const sentinelPath =
+    sentinel === undefined ? undefined : resolveSentinelPath(ctx.cwd, top, sentinel);
   const target =
     targetFlag === undefined
       ? undefined
       : git(top, ["rev-parse", "--verify", "--quiet", `${targetFlag}^{commit}`]);
   if (targetFlag !== undefined && !target)
     throw new CommandError(EXIT.USAGE, `--target ${targetFlag} does not name a commit`);
+  const branch = currentBranch(top);
+  if (merge) {
+    if (branch === "") {
+      ctx.log(`no branch checked out (detached HEAD) — cannot merge ${UPSTREAM}`);
+      return EXIT_DETACHED;
+    }
+    if (isSharedBranch(branch)) {
+      throw new CommandError(
+        EXIT.USAGE,
+        `--merge merges ${UPSTREAM} into a feature branch, never into ${branch}`,
+      );
+    }
+  }
   const fetch = fetchDev(top);
   if (!fetch.ok) {
     ctx.log(`git fetch ${REMOTE} ${DEV} failed: ${fetch.stderr}`);
     return EXIT_FETCH_FAILED;
   }
-  const branch = currentBranch(top);
   const observed = { remoteHead: null as string | null };
   if (reconcile) {
     const code = reconcileFeature(ctx, top, branch, observed, sentinel, sentinelPath);
     if (code !== EXIT.OK) {
-      if (code === EXIT_REFUSED) writeSentinel(sentinelPath);
+      if (code === EXIT_REFUSED) writeSentinel(top, sentinelPath);
       return code;
     }
   }
@@ -2786,16 +2909,7 @@ function syncVerb(ctx: RunContext): number {
     return m.code;
   }
   if (merge) {
-    if (branch === "") {
-      ctx.log(`no branch checked out (detached HEAD) — cannot merge ${UPSTREAM}`);
-      return EXIT_DETACHED;
-    }
-    if (isSharedBranch(branch)) {
-      throw new CommandError(
-        EXIT.USAGE,
-        `--merge merges ${UPSTREAM} into a feature branch, never into ${branch}`,
-      );
-    }
+    clearSentinel(top, sentinelPath);
     const fid = str(ctx.flags.fid) || branch.replace(/^feat\//, "");
     const m = mergeDev(
       top,
@@ -2811,8 +2925,7 @@ function syncVerb(ctx: RunContext): number {
       },
       ctx.log,
     );
-    const wroteSentinel =
-      (m.outcome === "refused" || m.outcome === "pending") && writeSentinel(sentinelPath);
+    const wroteSentinel = m.code !== EXIT.OK && writeSentinel(top, sentinelPath);
     const newHead = git(top, ["rev-parse", "HEAD"]) ?? head;
     ctx.emit({
       ...out,
@@ -3660,7 +3773,7 @@ export const branchesCommand: CommandSpec = {
         {
           name: "sentinel",
           type: "string",
-          help: "--merge / --reconcile-feature: file removed at start and created on pending or refused outcomes, e.g. logs/{FID}/.rebase-failed",
+          help: "--merge / --reconcile-feature: in-repo file cleared once preflight and fetch pass and created on pending, refused, or failed-generate outcomes, e.g. logs/{FID}/.rebase-failed",
         },
       ],
       output: {
@@ -3689,7 +3802,7 @@ export const branchesCommand: CommandSpec = {
         pending: "--merge: the paths left conflicted for a hand resolution (empty otherwise)",
         aborted: "--merge: a refused merge was aborted",
         sentinel:
-          "--merge / --reconcile-feature: the sentinel written on pending or refused outcomes (null otherwise)",
+          "--merge / --reconcile-feature: the sentinel written on pending, refused, or failed-generate outcomes (null otherwise)",
       },
       exitCodes: {
         [EXIT_DIFF_FAILED]:
diff --git a/.bkit/core/prompts/bkit-ship-conflict-resolve.md b/.bkit/core/prompts/bkit-ship-conflict-resolve.md
index 5af46efad..99fa30d4b 100644
--- a/.bkit/core/prompts/bkit-ship-conflict-resolve.md
+++ b/.bkit/core/prompts/bkit-ship-conflict-resolve.md
@@ -63,7 +63,7 @@ autoCompactWindow: 300000
      - Set `Verdict` = `FAIL` with `Edit`.
      - Go straight to setting `Verdict`.
    - Append a log entry.
-6. Run the auto-resolver before any hand-classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (a doc the register's script copies that block into) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge still in progress when a conflict needs judgement. `{STATUS}` is the `status.jsonl` path the Read list names:
+6. Run the auto-resolver before classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (where the register's script copies that block) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge in progress when a conflict needs judgement. `{STATUS}` is the Read list's `status.jsonl` path:
    ```bash
    BKIT="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"
    [ -x "$BKIT" ] || BKIT="$(command -v bkit || echo "$BKIT")"
@@ -100,7 +100,7 @@ autoCompactWindow: 300000
      - Go straight to setting `Verdict`.
 8. Resolve the `Allowed resolutions` files:
    - For each file:
-     - Replace each conflict-marker hunk in it with the merged result, using `Edit`.
+     - Replace each conflict-marker hunk with the merged result, using `Edit`.
      - Run `git add <file>`.
      - Append a log entry.
    - Run the auto-resolver again. With no conflicted path left it commits the merge and runs `bkit:generate`. Repeat the auto-resolver, classification and resolution until it prints `MERGE_COMPLETE` or `Verdict` = `FAIL`.
@@ -117,7 +117,10 @@ autoCompactWindow: 300000
       - Run `git merge --abort`.
       - **If** it exits non-zero → append its error to the log word for word.
     - Confirm that the working tree is clean with `git status --short`.
-    - Leave the `.rebase-failed` sentinel file in place.
+    - Write the `.rebase-failed` sentinel file:
+      ```bash
+      mkdir -p "$(dirname "{STATUS}")" && touch "$(dirname "{STATUS}")/.rebase-failed"
+      ```
     - Append the log entry `ABORTED — clean tree restored`.
 
 **Output format:**
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 225e8fe28..f60082618 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -19,3 +19,4 @@
 {"schema":3,"ts":1796040079723,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":1}
 {"schema":3,"ts":1796112892182,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate-holistic","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate-holistic"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate-holistic and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"3baa012d6760e41f2d7d1edff77f0aa989f2675a"},"recurrenceCount":1}
 {"schema":3,"ts":1796130631666,"kind":"friction","key":"swarm-helper-pending-stall/build-plan-convert","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-convert"},"references":["1104-ship-conflict-failure","#1104"],"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"Step 4 bkit-build-plan-convert swarm helper on gemini-4-carbon-high stalled with no plan written at the 20-minute fallback timer","description":"During Step 4 Plan Convert for 1104-ship-conflict-failure, helper plan-convert-1104 (gemini-4-carbon-high) stayed in working state for 20 minutes without writing docs/plans/202612/1104-ship-conflict-failure-plan.md. Killed at the 20-minute fallback timer and retried once as plan-convert-1104-r1 (gemini-4-carbon-medium) with batched initial file-range pointers.","remediation":"Provide exact file-range pointers and batch-read instructions in bkit-build-plan-convert swarm briefs.","source":"orchestrator","status":"OPEN"}
+{"schema":3,"ts":1796165677259,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":3,"lastConfirmed":1796165677259}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index d9299443b..21f73e3b5 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -12108,7 +12108,7 @@ Record the branch head with `git rev-parse HEAD`, and append a log entry naming
 Run `git rev-parse -q --verify MERGE_HEAD`.
 Go straight to setting `Verdict`.
 Append a log entry.
-Run the auto-resolver before any hand-classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (a doc the register's script copies that block into) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge still in progress when a conflict needs judgement. `{STATUS}` is the `status.jsonl` path the Read list names:
+Run the auto-resolver before classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (where the register's script copies that block) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge in progress when a conflict needs judgement. `{STATUS}` is the Read list's `status.jsonl` path:
 Append a log entry with what it printed and its `resolved` and `pending` paths.
 **If** it printed `MERGE_COMPLETE` → the merge is committed. Skip to the verify gate.
 **If** it printed `HAND_RESOLVE` → the merge is still in progress, and the paths in its `pending` list are still conflicted. Continue to classification.
@@ -12133,7 +12133,7 @@ Set `Verdict` = `FAIL` with `Edit`.
 Go straight to setting `Verdict`.
 Resolve the `Allowed resolutions` files:
 For each file:
-Replace each conflict-marker hunk in it with the merged result, using `Edit`.
+Replace each conflict-marker hunk with the merged result, using `Edit`.
 Run `git add <file>`.
 Run the auto-resolver again. With no conflicted path left it commits the merge and runs `bkit:generate`. Repeat the auto-resolver, classification and resolution until it prints `MERGE_COMPLETE` or `Verdict` = `FAIL`.
 **If** `Verdict` != `FAIL` → run the verify gate:
@@ -12145,7 +12145,7 @@ Append a log entry with its exit code.
 Run `git merge --abort`.
 **If** it exits non-zero → append its error to the log word for word.
 Confirm that the working tree is clean with `git status --short`.
-Leave the `.rebase-failed` sentinel file in place.
+Write the `.rebase-failed` sentinel file:
 Append the log entry `ABORTED — clean tree restored`.
 Resolve the caller's engine-recorded `{MERGE_TARGET}` with `git rev-parse --verify "{MERGE_TARGET}^{commit}"` and compare it with `MERGE_HEAD`.
 **If** either value is unreadable or the values differ → set `Verdict` = `FAIL` with `Edit`, name the target mismatch in the log and go straight to setting `Verdict`.
diff --git a/.bkit/version b/.bkit/version
index c70eb20f2..95ad33a8f 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -38,7 +38,7 @@
     ".claude/agents/bkit-plan-review-1.md": "56f5f64628a9931e7fe4f13d5874fd89ac5ed7128c7d7e2b5e7c6e8b5fc61867",
     ".claude/agents/bkit-plan-review-2.md": "2a5ca6a4bac1025893c66d1509fbe387f00a11288e089dbd330998781ac97b71",
     ".claude/agents/bkit-plan-update.md": "d93ac6562a60bc94615598c7b4aa6b750d150845725b5f245bab7c7c66a72f62",
-    ".claude/agents/bkit-ship-conflict-resolve.md": "c943e967c8bcb49c1b71471f11c41198fb5705849cd4d38806041ef536b055e0",
+    ".claude/agents/bkit-ship-conflict-resolve.md": "4343ecfc15822063f8ee70d50f932ae952c84e5fd263631555136f4c15aa02df",
     ".claude/agents/bkit-ship-deferred-sweep.md": "404edc2e241c103094c59affa4d2a33c0a7e764b1100510551bad4695ed906fb",
     ".claude/agents/bkit-ship-update-docs.md": "ea126c6a5337d2e480b73b9713da817cfe9a02eb73ee391414bb4aabcd33f0ef",
     ".claude/agents/bkit-utility-compress-markdown.md": "ad5534deab3f5dd139c643650eff44e92a241f6dadadb6a59ce937d67eec12fa",
@@ -70,7 +70,7 @@
     ".cursor/agents/bkit-plan-review-1.md": "7d221cc7754d65ae17b75bbdbaed54fda1c68202c269f552306309a39d82e10c",
     ".cursor/agents/bkit-plan-review-2.md": "77c38574923ffd34af05a00e0ad69764824d25c66132654fea4cb1dfb7599632",
     ".cursor/agents/bkit-plan-update.md": "dd9d491b312b00416201a1e96544957b067e918f05aebf0f12a5d62aedee4457",
-    ".cursor/agents/bkit-ship-conflict-resolve.md": "3d58ec148116432940bf48b9301364e65dd5cb731055f87023cbab6da79ec463",
+    ".cursor/agents/bkit-ship-conflict-resolve.md": "2fbb8f91ae535f4dbfa3d4833b608613e3e9e4bed9d12657c6767083454e7962",
     ".cursor/agents/bkit-ship-deferred-sweep.md": "5fb8ecb2919420450d2fa7264d20429681f5dc0485afc7afff142faabac73f04",
     ".cursor/agents/bkit-ship-update-docs.md": "fa4e00a8cdc8ecf887c876f2fe11f59c79e19e72ee81af38c3f4bc4120a6bfe4",
     ".cursor/agents/bkit-utility-compress-markdown.md": "c7ea3d8e82a2619fa0330430f48e865a15a9c7e5b0b8e9503546627e9e822dcb",
@@ -96,7 +96,7 @@
     ".opencode/agents/bkit-plan-review-1.md": "4f652f569d81ef1ea868f4a13a75c087e9d17d9fded7a2240bc94ef4f3cd6790",
     ".opencode/agents/bkit-plan-review-2.md": "da0abb6a8b04cfbbcfe1c6e40d737ff3122bd8f714a212197dd27ad8bffe9077",
     ".opencode/agents/bkit-plan-update.md": "b3c49590042525bbecf119ea7dfc2d6307f0f435e79a504cda9122cdf4d1475b",
-    ".opencode/agents/bkit-ship-conflict-resolve.md": "08095ffeb02695e424fac9391b14c7b08de7b65f8912d7fcdef46b2fce18bb1d",
+    ".opencode/agents/bkit-ship-conflict-resolve.md": "76b28dafb446e5c65455f996b314dfd30abfb251b019e52414094769f3daccad",
     ".opencode/agents/bkit-ship-deferred-sweep.md": "30ca5b39930ba7cfa780476dd55c5cf3d0c525c87331bed7113ff0bda0cd5edd",
     ".opencode/agents/bkit-ship-update-docs.md": "efeae12dd3c7122dc17d204dab233970a9f07c04cfca7dd80ffe7ee7e2579866",
     ".opencode/agents/bkit-utility-compress-markdown.md": "8861ee911b542e657505c38c08737783ed532b804d262bd410e002dc7121379d",
@@ -137,7 +137,7 @@
     ".codex/agents/bkit-plan-review-1.toml": "d0ce4301397ec55b2328ade902524ba42c9268e5048ee1dcdb00d138c0d10337",
     ".codex/agents/bkit-plan-review-2.toml": "1bd8bad79731b5b75bfcc4e2dae037e925f2543711605fabde2d129e1ee60c15",
     ".codex/agents/bkit-plan-update.toml": "711c25f67fddb4eda0f09f681456dd058ee40c6e55bba64b8a160f4ef5aba187",
-    ".codex/agents/bkit-ship-conflict-resolve.toml": "b08a5df80f92a18647bf9376636082ac0d62d48eb8b91115aa74f6b5a3cb563e",
+    ".codex/agents/bkit-ship-conflict-resolve.toml": "2bb60eb59cbf87d99d22bc2a134ad656c9d58e5a326bce9939c7acb3ea269dcf",
     ".codex/agents/bkit-ship-deferred-sweep.toml": "d61f5bc4cabca94768291b34797249dd84123b3d3102d450b70d5e64ec8f6d08",
     ".codex/agents/bkit-ship-update-docs.toml": "0ea4eb99deb41c220845e1d35576c5a38a50b5a747b8b0685098be388e830d6d",
     ".codex/agents/bkit-utility-compress-markdown.toml": "f143e2e2f737d278b62efe295da946ee83c585808e8c92c8b4971d33d1580f42",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "2434def313378c0bd9e7a59a44f93e48f4db031547357c7a3fb44bbe14dd71d5",
     ".bkit/prompts.md": "50f193998512b8b71d053694228b33b0223d152aff87d3ad7fd586dd0a94d649",
     ".bkit/trackers.md": "e8101d0a97298b4af159736ae6e78ca33846c0f6951bd712e163302446b2bddf",
-    ".bkit/workflows.md": "88ec3e0323014a6aa556772d1677ac0bf6be55b2e019b9431325f070ea7ad19b",
+    ".bkit/workflows.md": "41f6f2d446a3d24b18b214f22fb736b979b85b5e56f1543de475c1e64bdec1fc",
     ".bkit/README.md": "d2877766eb1978622a516248122c9f61aa78d76e631df71180cfa0b480a038e8",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "ae6358523d8033cf3ccdb6bb306e91f3feaa702effd8b73ecd838c1ace04fa87",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index bd34ffcda..c7914cc00 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -849,7 +849,7 @@ Every command has a `🤖 Failure Path` section before Step 1. Any step, tool or
 | --- | --- | --- | --- |
 | 1 | Append-only ledgers (`docs/knowledge.jsonl`, `docs/decisions.jsonl`, `docs/deferrals.jsonl`, `docs/failures.jsonl`, `.bkit/issues.jsonl`, `docs/roadmap.md`, `.bkit/stats.jsonl`) + per-FID `status.jsonl` (`docs/plans/**/status.jsonl`) | `merge=union` — git auto-concatenates both sides | `.gitattributes` (template at `.bkit/shared/.gitattributes`, installed to consumer roots by `bkit install`); conflict never reaches the workflow |
 | 2 | Any combination of the Tier-1 ledgers, `.bkit/friction.jsonl`, the dependency lockfile (pnpm, npm, yarn, bun, cargo, go, uv), a generated register (`docs/capabilities.md`, `REGISTERS` in `.bkit/core/engine/commands/workflow/branches.ts`), an embedding doc (a doc the register's script copies a generated block into, listed by `GRAPH_EMBED_DOCS` in the repo's `scripts/graphify/bkit-graphify.sh`; the shipped template lists none), the install record (`.bkit/version`), and this feature's own plan files (`docs/plans/{YYYYMM}/logs/{FID}/` and `docs/plans/{YYYYMM}/{FID}-plan.md`, on a branch named `feat/{FID}`; a plan-closed branch left on the remote holds the same files `dev` does) | `bkit branches rebase` — union-resolves each ledger (`git merge-file --union` over the three index stages), takes the rebase target's lockfile and regenerates it (`LOCKFILE_REGENERATE`, `.bkit/core/engine/shared/package-manager.ts`), takes the rebase target's copy of a register and carries the branch's edit to its hand-written region (the overrides block) onto it, takes the rebase target's copy of an embedding doc's generated block and merges the rest of that doc as git would, merges the install record entry by entry (each entry takes the side that changed it, and the rebase target's value when both did), takes the rebase target's copy of this feature's own plan files (`RESOLVED {path} — took the rebase target's copy`; a branch copy that differs from the target's is first kept under the outbox's `{FID}/dropped-logs/{time}/{path}`, one `{time}` folder per rebase and `{time}/round-{N}/{path}` for a later round's copy of a path already kept, and that path is named on the `RESOLVED` line; a commit emptied by taking the target's copy over a branch side that changed or deleted the file is skipped with `SKIPPED a commit emptied by taking the rebase target's copy of {paths}`; when that copy cannot be kept aside the rebase refuses with `REFUSE {path} — the branch's differing copy could not be kept aside ({error}); routing to Failure Path`; another feature's plan logs and a plan file on a branch not named `feat/{FID}` still refuse, where `{FID}` is a slug of lowercase letters, digits and dashes, so `feat/logs/995-y/x` gets no plan-file rule), then drives `--continue` / `--skip` to completion. Once the rebase completes it runs the register's rebuild script (`scripts/graphify/bkit-graphify.sh refresh`) when that script exists, and commits only the paths the rebuild changed. The install record needs no rebuild: `bkit upgrade` refreshes a fingerprint left at the target's value once the file matches what bkit writes, and until then treats that file as edited by hand. When both sides changed the hand-written region, an embedding doc still conflicts outside its generated block, or a side deleted the install record, the rebase refuses, as in Tier 3. A rebuild that fails, or a missing script, leaves the target's copy and does not fail the rebase: the pre-push gate, CI and ship's `bkit:generate` still judge the register | `bkit worktrees setup` exits 3 on a conflicted resume rebase and leaves it in progress → Step 2 runs `bkit branches rebase --sentinel= --log-file= --file=` → re-runs `setup`; non-zero → Failure Path. A completed rebase writes one `engine-action` row (`action: rebase`, key `rebase/<old HEAD>`, ref the new HEAD) to `status.jsonl`, from `setup` itself or from `--file=`, so a rewritten branch history is on the record |
-| 3 | Code, configs, anything else | `bkit branches rebase` refuses (exit 3), aborts the rebase, and writes sentinel `docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed` → Failure Path → conditional handover (`bkit workflows fail` reports `handoverNeeded`) | Sentinel-file pattern. In `/bkit-ship`, `bkit branches sync` (`--reconcile-feature` in Steps 2 and 3, `--merge` in Step 4 and `@bkit-ship-conflict-resolve`) removes `.rebase-failed` on entry and writes it on both `pending` (exit 24) and `refused` outcomes. On `pending`, `sync` resolves the merge's ledgers, lockfile, generated register, embedding docs and install record itself, leaves the other paths conflicted with the merge in progress, writes `.rebase-failed` and exits 24 (`pending`). Step 4 then invokes `@bkit-ship-conflict-resolve`, which resolves mechanical conflicts and runs `sync --merge` again, deleting `.rebase-failed` when the merge completes cleanly, or aborts on `FAIL` with `.rebase-failed` left in place for the Failure Path handover. A ledger, lockfile, register, embedding-doc, install-record or pre-merge check that refuses also leaves `.rebase-failed` in place |
+| 3 | Code, configs, anything else | `bkit branches rebase` refuses (exit 3), aborts the rebase, and writes sentinel `docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed` → Failure Path → conditional handover (`bkit workflows fail` reports `handoverNeeded`) | Sentinel-file pattern. In `/bkit-ship`, `bkit branches sync` (`--reconcile-feature` in Steps 2 and 3, `--merge` in Step 4 and `@bkit-ship-conflict-resolve`) clears `.rebase-failed` once preflight and fetch pass and writes it on `pending` (exit 24), `refused` and failed-generate (exit 25) outcomes. On `pending`, `sync` resolves the merge's ledgers, lockfile, generated register, embedding docs and install record itself, leaves the other paths conflicted with the merge in progress, writes `.rebase-failed` and exits 24 (`pending`). Step 4 then invokes `@bkit-ship-conflict-resolve`, which resolves mechanical conflicts and runs `sync --merge` again, deleting `.rebase-failed` when the merge completes cleanly, or aborts on `FAIL` and writes `.rebase-failed` for the Failure Path handover. A ledger, lockfile, register, embedding-doc, install-record, `bkit:generate` or pre-merge eligibility check that fails or refuses also writes `.rebase-failed` |
 
 **Why Tier 1 `merge=union` not workflow step:** the trade-off is interleaved or duplicated rows when both sides append. Readers de-dupe on an identity tuple (`(kind, repo, key)`), so that is not a regression. `.gitattributes` is the standard git mechanism and pre-empts the conflict for all callers. It excludes `.bkit/friction.jsonl`, because same-`key` updates break the strict-append union safety.
 
diff --git a/.claude/agents/bkit-ship-conflict-resolve.md b/.claude/agents/bkit-ship-conflict-resolve.md
index 64b997f4f..54e83b2e3 100644
--- a/.claude/agents/bkit-ship-conflict-resolve.md
+++ b/.claude/agents/bkit-ship-conflict-resolve.md
@@ -64,7 +64,7 @@ autoCompactWindow: 300000
      - Set `Verdict` = `FAIL` with `Edit`.
      - Go straight to setting `Verdict`.
    - Append a log entry.
-6. Run the auto-resolver before any hand-classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (a doc the register's script copies that block into) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge still in progress when a conflict needs judgement. `{STATUS}` is the `status.jsonl` path the Read list names:
+6. Run the auto-resolver before classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (where the register's script copies that block) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge in progress when a conflict needs judgement. `{STATUS}` is the Read list's `status.jsonl` path:
    ```bash
    BKIT="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"
    [ -x "$BKIT" ] || BKIT="$(command -v bkit || echo "$BKIT")"
@@ -101,7 +101,7 @@ autoCompactWindow: 300000
      - Go straight to setting `Verdict`.
 8. Resolve the `Allowed resolutions` files:
    - For each file:
-     - Replace each conflict-marker hunk in it with the merged result, using `Edit`.
+     - Replace each conflict-marker hunk with the merged result, using `Edit`.
      - Run `git add <file>`.
      - Append a log entry.
    - Run the auto-resolver again. With no conflicted path left it commits the merge and runs `bkit:generate`. Repeat the auto-resolver, classification and resolution until it prints `MERGE_COMPLETE` or `Verdict` = `FAIL`.
@@ -118,7 +118,10 @@ autoCompactWindow: 300000
       - Run `git merge --abort`.
       - **If** it exits non-zero → append its error to the log word for word.
     - Confirm that the working tree is clean with `git status --short`.
-    - Leave the `.rebase-failed` sentinel file in place.
+    - Write the `.rebase-failed` sentinel file:
+      ```bash
+      mkdir -p "$(dirname "{STATUS}")" && touch "$(dirname "{STATUS}")/.rebase-failed"
+      ```
     - Append the log entry `ABORTED — clean tree restored`.
 
 **Output format:**
diff --git a/.codex/agents/bkit-ship-conflict-resolve.toml b/.codex/agents/bkit-ship-conflict-resolve.toml
index e8e8de033..40e41a9e1 100644
--- a/.codex/agents/bkit-ship-conflict-resolve.toml
+++ b/.codex/agents/bkit-ship-conflict-resolve.toml
@@ -51,7 +51,7 @@ developer_instructions = """
      - Set `Verdict` = `FAIL` with `Edit`.
      - Go straight to setting `Verdict`.
    - Append a log entry.
-6. Run the auto-resolver before any hand-classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (a doc the register's script copies that block into) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge still in progress when a conflict needs judgement. `{STATUS}` is the `status.jsonl` path the Read list names:
+6. Run the auto-resolver before classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (where the register's script copies that block) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge in progress when a conflict needs judgement. `{STATUS}` is the Read list's `status.jsonl` path:
    ```bash
    BKIT="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"
    [ -x "$BKIT" ] || BKIT="$(command -v bkit || echo "$BKIT")"
@@ -88,7 +88,7 @@ developer_instructions = """
      - Go straight to setting `Verdict`.
 8. Resolve the `Allowed resolutions` files:
    - For each file:
-     - Replace each conflict-marker hunk in it with the merged result, using `Edit`.
+     - Replace each conflict-marker hunk with the merged result, using `Edit`.
      - Run `git add <file>`.
      - Append a log entry.
    - Run the auto-resolver again. With no conflicted path left it commits the merge and runs `bkit:generate`. Repeat the auto-resolver, classification and resolution until it prints `MERGE_COMPLETE` or `Verdict` = `FAIL`.
@@ -105,7 +105,10 @@ developer_instructions = """
       - Run `git merge --abort`.
       - **If** it exits non-zero → append its error to the log word for word.
     - Confirm that the working tree is clean with `git status --short`.
-    - Leave the `.rebase-failed` sentinel file in place.
+    - Write the `.rebase-failed` sentinel file:
+      ```bash
+      mkdir -p "$(dirname "{STATUS}")" && touch "$(dirname "{STATUS}")/.rebase-failed"
+      ```
     - Append the log entry `ABORTED — clean tree restored`.
 
 **Output format:**
diff --git a/.cursor/agents/bkit-ship-conflict-resolve.md b/.cursor/agents/bkit-ship-conflict-resolve.md
index 12e7e5358..445fc5b36 100644
--- a/.cursor/agents/bkit-ship-conflict-resolve.md
+++ b/.cursor/agents/bkit-ship-conflict-resolve.md
@@ -61,7 +61,7 @@ tools:
      - Set `Verdict` = `FAIL` with `Edit`.
      - Go straight to setting `Verdict`.
    - Append a log entry.
-6. Run the auto-resolver before any hand-classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (a doc the register's script copies that block into) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge still in progress when a conflict needs judgement. `{STATUS}` is the `status.jsonl` path the Read list names:
+6. Run the auto-resolver before classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (where the register's script copies that block) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge in progress when a conflict needs judgement. `{STATUS}` is the Read list's `status.jsonl` path:
    ```bash
    BKIT="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"
    [ -x "$BKIT" ] || BKIT="$(command -v bkit || echo "$BKIT")"
@@ -98,7 +98,7 @@ tools:
      - Go straight to setting `Verdict`.
 8. Resolve the `Allowed resolutions` files:
    - For each file:
-     - Replace each conflict-marker hunk in it with the merged result, using `Edit`.
+     - Replace each conflict-marker hunk with the merged result, using `Edit`.
      - Run `git add <file>`.
      - Append a log entry.
    - Run the auto-resolver again. With no conflicted path left it commits the merge and runs `bkit:generate`. Repeat the auto-resolver, classification and resolution until it prints `MERGE_COMPLETE` or `Verdict` = `FAIL`.
@@ -115,7 +115,10 @@ tools:
       - Run `git merge --abort`.
       - **If** it exits non-zero → append its error to the log word for word.
     - Confirm that the working tree is clean with `git status --short`.
-    - Leave the `.rebase-failed` sentinel file in place.
+    - Write the `.rebase-failed` sentinel file:
+      ```bash
+      mkdir -p "$(dirname "{STATUS}")" && touch "$(dirname "{STATUS}")/.rebase-failed"
+      ```
     - Append the log entry `ABORTED — clean tree restored`.
 
 **Output format:**
diff --git a/.opencode/agents/bkit-ship-conflict-resolve.md b/.opencode/agents/bkit-ship-conflict-resolve.md
index 90abbba22..e7ddb7f46 100644
--- a/.opencode/agents/bkit-ship-conflict-resolve.md
+++ b/.opencode/agents/bkit-ship-conflict-resolve.md
@@ -62,7 +62,7 @@ tools:
      - Set `Verdict` = `FAIL` with `Edit`.
      - Go straight to setting `Verdict`.
    - Append a log entry.
-6. Run the auto-resolver before any hand-classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (a doc the register's script copies that block into) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge still in progress when a conflict needs judgement. `{STATUS}` is the `status.jsonl` path the Read list names:
+6. Run the auto-resolver before classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (where the register's script copies that block) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge in progress when a conflict needs judgement. `{STATUS}` is the Read list's `status.jsonl` path:
    ```bash
    BKIT="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"
    [ -x "$BKIT" ] || BKIT="$(command -v bkit || echo "$BKIT")"
@@ -99,7 +99,7 @@ tools:
      - Go straight to setting `Verdict`.
 8. Resolve the `Allowed resolutions` files:
    - For each file:
-     - Replace each conflict-marker hunk in it with the merged result, using `Edit`.
+     - Replace each conflict-marker hunk with the merged result, using `Edit`.
      - Run `git add <file>`.
      - Append a log entry.
    - Run the auto-resolver again. With no conflicted path left it commits the merge and runs `bkit:generate`. Repeat the auto-resolver, classification and resolution until it prints `MERGE_COMPLETE` or `Verdict` = `FAIL`.
@@ -116,7 +116,10 @@ tools:
       - Run `git merge --abort`.
       - **If** it exits non-zero → append its error to the log word for word.
     - Confirm that the working tree is clean with `git status --short`.
-    - Leave the `.rebase-failed` sentinel file in place.
+    - Write the `.rebase-failed` sentinel file:
+      ```bash
+      mkdir -p "$(dirname "{STATUS}")" && touch "$(dirname "{STATUS}")/.rebase-failed"
+      ```
     - Append the log entry `ABORTED — clean tree restored`.
 
 **Output format:**
diff --git a/DETAILS.md b/DETAILS.md
index a24c041cf..abb7e635a 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>302 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2091 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2095 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>384 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>248 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>66 symbols · 4 files"]
diff --git a/dist/commands/workflow/branches.js b/dist/commands/workflow/branches.js
index 1a489808d..1025b48e9 100644
--- a/dist/commands/workflow/branches.js
+++ b/dist/commands/workflow/branches.js
@@ -35,7 +35,7 @@ import { defaultRange } from "./feature-base.js";
 import { stepBase } from "./step-base.js";
 import { readRuns, readStatusRows, readStatusRowsAt } from "./status.js";
 import { declaredName, testSource } from "./test-blocks.js";
-import { addAllButCopied, assertShipEligible, copyExcludes, droppedLogsDir, hasLeftovers, keepAside, notOnDev, rebaseNoteFile, recordRebase, removeWorktree, worktreeDir, } from "./worktrees.js";
+import { EXIT_REFUSED as EXIT_SHIP_INELIGIBLE, addAllButCopied, assertShipEligible, copyExcludes, droppedLogsDir, hasLeftovers, keepAside, notOnDev, rebaseNoteFile, recordRebase, removeWorktree, worktreeDir, } from "./worktrees.js";
 import { COULD_NOT_RUN_EXIT_CODES, LOCKFILE_REGENERATE, installCommand, scriptCommand, } from "../../shared/package-manager.js";
 import { readPackageJson } from "../../shared/package-json.js";
 import { str } from "./status.js";
@@ -2024,13 +2024,113 @@ function recordMerge(statusFile, before, after) {
         ref: after,
     });
 }
-function writeSentinel(sentinelPath) {
-    if (!sentinelPath)
+function sentinelSafeParent(realTop, sentinelPath) {
+    const rel = path.relative(realTop, sentinelPath);
+    if (rel === "" || rel.startsWith("..") || path.isAbsolute(rel))
         return false;
-    fs.mkdirSync(path.dirname(sentinelPath), { recursive: true });
-    fs.writeFileSync(sentinelPath, "");
+    const parts = rel.split(path.sep);
+    let walk = realTop;
+    for (let i = 0; i < parts.length - 1; i++) {
+        walk = path.join(walk, parts[i]);
+        const st = fs.lstatSync(walk, { throwIfNoEntry: false });
+        if (st !== undefined && (st.isSymbolicLink() || !st.isDirectory()))
+            return false;
+    }
     return true;
 }
+function resolveSentinelPath(cwd, top, raw) {
+    if (raw === "" || raw.includes("\0")) {
+        throw new CommandError(EXIT.USAGE, "--sentinel needs a file path inside the repository");
+    }
+    const realTop = fs.realpathSync(top);
+    const candidate = path.resolve(cwd, raw);
+    const segments = [];
+    let cur = candidate;
+    for (;;) {
+        const st = fs.lstatSync(cur, { throwIfNoEntry: false });
+        if (st !== undefined && !st.isSymbolicLink() && st.isDirectory()) {
+            if (fs.realpathSync(cur) === realTop)
+                break;
+        }
+        const parent = path.dirname(cur);
+        if (parent === cur) {
+            throw new CommandError(EXIT.USAGE, `--sentinel must resolve inside ${top}`);
+        }
+        segments.unshift(path.basename(cur));
+        cur = parent;
+    }
+    if (segments.length === 0) {
+        throw new CommandError(EXIT.USAGE, `--sentinel must name a file inside ${top}`);
+    }
+    let walk = realTop;
+    for (let i = 0; i < segments.length; i++) {
+        walk = path.join(walk, segments[i]);
+        const st = fs.lstatSync(walk, { throwIfNoEntry: false });
+        if (st === undefined)
+            continue;
+        const isLeaf = i === segments.length - 1;
+        if (st.isSymbolicLink() || (isLeaf ? !st.isFile() : !st.isDirectory())) {
+            throw new CommandError(EXIT.USAGE, `--sentinel ${raw} must not traverse a symlink or non-file target`);
+        }
+    }
+    return walk;
+}
+function clearSentinel(top, sentinelPath) {
+    if (!sentinelPath)
+        return;
+    const realTop = fs.realpathSync(top);
+    if (!sentinelSafeParent(realTop, sentinelPath))
+        return;
+    const st = fs.lstatSync(sentinelPath, { throwIfNoEntry: false });
+    if (st === undefined || st.isSymbolicLink() || !st.isFile())
+        return;
+    fs.unlinkSync(sentinelPath);
+}
+function writeSentinel(top, sentinelPath) {
+    if (!sentinelPath)
+        return false;
+    let realTop;
+    try {
+        realTop = fs.realpathSync(top);
+    }
+    catch {
+        return false;
+    }
+    if (!sentinelSafeParent(realTop, sentinelPath))
+        return false;
+    const existing = fs.lstatSync(sentinelPath, { throwIfNoEntry: false });
+    if (existing !== undefined && (existing.isSymbolicLink() || !existing.isFile())) {
+        return false;
+    }
+    const dir = path.dirname(sentinelPath);
+    try {
+        fs.mkdirSync(dir, { recursive: true });
+        const realDir = fs.realpathSync(dir);
+        const relDir = path.relative(realTop, realDir);
+        if (relDir.startsWith("..") ||
+            path.isAbsolute(relDir) ||
+            !sentinelSafeParent(realTop, sentinelPath)) {
+            return false;
+        }
+        const fd = fs.openSync(sentinelPath, fs.constants.O_WRONLY |
+            fs.constants.O_CREAT |
+            fs.constants.O_NOFOLLOW |
+            fs.constants.O_NONBLOCK, 0o666);
+        try {
+            const st = fs.fstatSync(fd);
+            if (!st.isFile() || st.nlink !== 1)
+                return false;
+            fs.ftruncateSync(fd, 0);
+        }
+        finally {
+            fs.closeSync(fd);
+        }
+        return true;
+    }
+    catch {
+        return false;
+    }
+}
 function reconcileFeature(ctx, top, branch, observed, sentinel, sentinelPath) {
     if (branch === "" || isSharedBranch(branch)) {
         throw new CommandError(EXIT.USAGE, "feature reconciliation needs a checked-out feature branch");
@@ -2063,14 +2163,26 @@ function reconcileFeature(ctx, top, branch, observed, sentinel, sentinelPath) {
             return EXIT_FETCH_FAILED;
         }
     }
-    assertShipEligible(top, "HEAD");
-    if (probe.ok)
-        assertShipEligible(top, remote);
     const headFlag = str(ctx.flags.head);
     if (headFlag !== undefined &&
         git(top, ["rev-parse", "--verify", "--quiet", `${headFlag}^{commit}`]) === null) {
         throw new CommandError(EXIT.USAGE, `--head ${headFlag} does not name a commit`);
     }
+    clearSentinel(top, sentinelPath);
+    const checkEligible = (candidate) => {
+        try {
+            assertShipEligible(top, candidate);
+        }
+        catch (err) {
+            if (err instanceof CommandError && err.code === EXIT_SHIP_INELIGIBLE) {
+                writeSentinel(top, sentinelPath);
+            }
+            throw err;
+        }
+    };
+    checkEligible("HEAD");
+    if (probe.ok)
+        checkEligible(remote);
     if (!mergeInProgress(top) && hasLeftovers(top)) {
         const statusFile = str(ctx.flags.file);
         const relative = statusFile && path.relative(top, path.resolve(ctx.cwd, statusFile)).split(path.sep).join("/");
@@ -2116,7 +2228,7 @@ function reconcileFeature(ctx, top, branch, observed, sentinel, sentinelPath) {
             recordMerge(path.resolve(ctx.cwd, file), m.before, after);
         if (m.code !== EXIT.OK) {
             const resolvedTarget = git(top, ["rev-parse", "--verify", "--quiet", `${target}^{commit}`]) ?? target;
-            const wroteSentinel = (m.outcome === "pending" || m.outcome === "refused") && writeSentinel(sentinelPath);
+            const wroteSentinel = writeSentinel(top, sentinelPath);
             ctx.emit({
                 branch,
                 head: after,
@@ -2167,7 +2279,7 @@ function reconcileFeature(ctx, top, branch, observed, sentinel, sentinelPath) {
                 return code;
         }
     }
-    assertShipEligible(top, "HEAD");
+    checkEligible("HEAD");
     const unpublished = !probe.ok || commitsAhead(top, remote) > 0;
     if (unpublished && SKIP_CI_TOKEN.test(git(top, ["log", "-1", "--format=%B"]) ?? "")) {
         const trigger = quietGit(top, [
@@ -2232,28 +2344,35 @@ function syncVerb(ctx) {
     }
     if (mergeDocs && merge)
         throw new CommandError(EXIT.USAGE, "give --merge or --merge-docs, not both");
-    const sentinel = str(ctx.flags.sentinel);
-    const sentinelPath = sentinel === undefined ? undefined : path.resolve(ctx.cwd, sentinel);
-    if ((merge || reconcile) && sentinelPath)
-        fs.rmSync(sentinelPath, { force: true });
     const top = topLevel(ctx.cwd);
+    const sentinel = str(ctx.flags.sentinel);
+    const sentinelPath = sentinel === undefined ? undefined : resolveSentinelPath(ctx.cwd, top, sentinel);
     const target = targetFlag === undefined
         ? undefined
         : git(top, ["rev-parse", "--verify", "--quiet", `${targetFlag}^{commit}`]);
     if (targetFlag !== undefined && !target)
         throw new CommandError(EXIT.USAGE, `--target ${targetFlag} does not name a commit`);
+    const branch = currentBranch(top);
+    if (merge) {
+        if (branch === "") {
+            ctx.log(`no branch checked out (detached HEAD) — cannot merge ${UPSTREAM}`);
+            return EXIT_DETACHED;
+        }
+        if (isSharedBranch(branch)) {
+            throw new CommandError(EXIT.USAGE, `--merge merges ${UPSTREAM} into a feature branch, never into ${branch}`);
+        }
+    }
     const fetch = fetchDev(top);
     if (!fetch.ok) {
         ctx.log(`git fetch ${REMOTE} ${DEV} failed: ${fetch.stderr}`);
         return EXIT_FETCH_FAILED;
     }
-    const branch = currentBranch(top);
     const observed = { remoteHead: null };
     if (reconcile) {
         const code = reconcileFeature(ctx, top, branch, observed, sentinel, sentinelPath);
         if (code !== EXIT.OK) {
             if (code === EXIT_REFUSED)
-                writeSentinel(sentinelPath);
+                writeSentinel(top, sentinelPath);
             return code;
         }
     }
@@ -2308,13 +2427,7 @@ function syncVerb(ctx) {
         return m.code;
     }
     if (merge) {
-        if (branch === "") {
-            ctx.log(`no branch checked out (detached HEAD) — cannot merge ${UPSTREAM}`);
-            return EXIT_DETACHED;
-        }
-        if (isSharedBranch(branch)) {
-            throw new CommandError(EXIT.USAGE, `--merge merges ${UPSTREAM} into a feature branch, never into ${branch}`);
-        }
+        clearSentinel(top, sentinelPath);
         const fid = str(ctx.flags.fid) || branch.replace(/^feat\//, "");
         const m = mergeDev(top, {
             branch,
@@ -2326,7 +2439,7 @@ function syncVerb(ctx) {
                 ? runGit(top, ["merge-base", "--is-ancestor", target, "HEAD"]).ok
                 : out.basePath === "A",
         }, ctx.log);
-        const wroteSentinel = (m.outcome === "refused" || m.outcome === "pending") && writeSentinel(sentinelPath);
+        const wroteSentinel = m.code !== EXIT.OK && writeSentinel(top, sentinelPath);
         const newHead = git(top, ["rev-parse", "HEAD"]) ?? head;
         ctx.emit({
             ...out,
@@ -3029,7 +3142,7 @@ export const branchesCommand = {
                 {
                     name: "sentinel",
                     type: "string",
-                    help: "--merge / --reconcile-feature: file removed at start and created on pending or refused outcomes, e.g. logs/{FID}/.rebase-failed",
+                    help: "--merge / --reconcile-feature: in-repo file cleared once preflight and fetch pass and created on pending, refused, or failed-generate outcomes, e.g. logs/{FID}/.rebase-failed",
                 },
             ],
             output: {
@@ -3050,7 +3163,7 @@ export const branchesCommand = {
                 carried: "--merge: the commit that carried the uncommitted work before the merge (null when the tree was clean)",
                 pending: "--merge: the paths left conflicted for a hand resolution (empty otherwise)",
                 aborted: "--merge: a refused merge was aborted",
-                sentinel: "--merge / --reconcile-feature: the sentinel written on pending or refused outcomes (null otherwise)",
+                sentinel: "--merge / --reconcile-feature: the sentinel written on pending, refused, or failed-generate outcomes (null otherwise)",
             },
             exitCodes: {
                 [EXIT_DIFF_FAILED]: "--feature-state: commit ancestry or bookkeeping classification could not be read",
diff --git a/docs/capabilities.md b/docs/capabilities.md
index f2eb2962a..756ae2cdf 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>302 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2091 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2095 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>384 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>248 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>66 symbols · 4 files"]
@@ -270,7 +270,7 @@ flowchart LR
       n_bkit_core_engine_commands_setup_setup[".bkit/core/engine/commands/setup/setup<br/>11 symbols · 1 files"]
       subgraph gn_bkit_core_engine_commands_workflow[".bkit/core/engine/commands/workflow"]
         n_bkit_core_engine_commands_workflow_audit_report["audit-report<br/>24 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_branches["branches<br/>136 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_branches["branches<br/>140 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_challenge["challenge<br/>37 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>4 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_context["context<br/>92 symbols · 1 files"]
@@ -342,7 +342,7 @@ flowchart LR
     end
   end
   nscripts_harvest["scripts/harvest<br/>212 symbols · 2 files"]
-  n_bkit_core_engine_commands_workflow_branches -->|127| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_branches -->|128| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|81| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|76| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|55| n_bkit_core_engine_commands_lib
@@ -359,8 +359,8 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_ledgers -->|32| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_status -->|32| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|30| n_bkit_core_engine_commands_workflow_status
+  n_bkit_core_engine_commands_workflow_branches -->|28| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_runs -->|28| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_branches -->|27| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_status -->|27| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_counters -->|26| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tests -->|26| n_bkit_core_engine_commands_workflow_plan_blocks
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index d72e038bf..0d15756f0 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -510,3 +510,4 @@
 {"schema":3,"ts":1796119943702,"firstTs":1796119943702,"updates":1,"kind":"deferral","key":"927-mutation-testing-for-always-existed-code","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"plan-generate","subagent":"bkit-plan-generate","modelSource":"unavailable"},"references":["927-build-debug-prove","#927 § Constraints and non-goals","https://github.com/cbartens/bkit/issues/927"],"type":"feature","category":"testing","severity":"LOW","reason":"scope-declared","summary":"Proving a passing planned test by mutating or breaking current code on purpose when the guarded behaviour has always existed and has no pre-code commit","description":"Issue #927 § Constraints and non-goals and the owner's 2026-11-12 decision explicitly exclude breaking code on purpose (even in a throwaway checkout) to prove a test whose behaviour has always existed; those tests have no older commit to check against and remain owner questions at Build Step 15.","remediation":"Keep always-existed guard tests with no pre-code commit on the Step 15 UNPROVEN owner confirmation path unless a future mutation-testing design is explicitly requested.","source":"docs/plans/202612/logs/927-build-debug-prove/plan-input-1.md:41","status":"OPEN"}
 {"schema":3,"ts":1796127385242,"firstTs":1796127385242,"updates":1,"kind":"deferral","key":"927-debug-engine-runner-for-normal-reproductions","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","model":"gemini-4-carbon"},"references":["927-build-debug-prove","https://github.com/cbartens/bkit/issues/927","docs/plans/202612/logs/927-build-debug-prove/plan-v2-reviewed.md"],"type":"feature","category":"testing","severity":"LOW","reason":"own-cycle","summary":"Moving normal failing Debug reproductions under an engine single-file JUnit test runner instead of the declared gate run","description":"Normal failing Debug reproductions span end-to-end, shell and soak suites as well as repositories that do not declare bkit:test:file, whereas older-commit proof runs single-file JUnit assertions; unifying normal Debug reproductions under an engine runner is plan-sized because it requires a tier-aware reproduction runner contract across unit, integration, shell, end-to-end and soak suites without breaking repositories lacking bkit:test:file.","remediation":"Keep normal failing Debug reproductions on the declared gate run while bkit tests prove verifies already-fixed candidates; design a multi-tier engine reproduction runner in a dedicated cycle if unified Debug red recording is later needed.","source":"docs/plans/202612/logs/927-build-debug-prove/plan-review-1.md:28","status":"OPEN"}
 {"schema":3,"ts":1796127385243,"firstTs":1796127385243,"updates":1,"kind":"deferral","key":"927-auto-copy-sibling-test-helpers-to-parent-worktree","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","model":"gemini-4-carbon"},"references":["927-build-debug-prove","https://github.com/cbartens/bkit/issues/927","docs/plans/202612/logs/927-build-debug-prove/plan-v2-reviewed.md"],"type":"feature","category":"testing","severity":"LOW","reason":"own-cycle","summary":"Automatically discovering and copying newly created sibling test-helper files alongside named test files into a parent commit's throwaway worktree","description":"proveAtParent copies only the named test files into the parent commit's throwaway checkout, and missing newly created helper files cleanly fail to load and fall back without false proof; automatic helper discovery is plan-sized because it requires either stack-agnostic import-graph resolution across languages or a new plan and brief manifest contract that distinguishes test-only helpers from branch production modules.","remediation":"Keep passing tests self-contained or rely on the load-error fallback when a new helper file did not exist at the parent commit; design explicit helper-file manifest or import-resolution support in its own cycle if multi-file test fixtures become common.","source":"docs/plans/202612/logs/927-build-debug-prove/plan-review-1.md:29","status":"OPEN"}
+{"schema":3,"ts":1796137911197,"firstTs":1796137911197,"updates":1,"kind":"deferral","key":"1104-ship-conflict-failure-challenge-low-bkit-core-engine-commands-workflow-branches-ts-2711","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1104-ship-conflict-failure"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Empty `--sentinel=\"\"` on `bkit branches sync` (`--merge` or `--reconcile-feature`) resolves to `ctx.cwd` and crashes with an unhandled `EISDIR` error from `fs.rmSync`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/branches.ts:2711: Empty `--sentinel=\"\"` on `bkit branches sync` (`--merge` or `--reconcile-feature`) resolves to `ctx.cwd` and crashes with an unhandled `EISDIR` error from `fs.rmSync`. Done when: `syncVerb` rejects `--sentinel=\"\"` (empty string) with `CommandError(EXIT.USAGE, ...)` before touching the filesystem, `dist/commands/workflow/branches.js` is rebuilt, and `branches.test.ts` passes","source":".bkit/core/engine/commands/workflow/branches.ts:2711","status":"OPEN"}
