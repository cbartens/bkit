diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 1cb52e180..b567571f5 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1363,7 +1363,7 @@ All phase workflows run in `.worktrees/{FID}` (gitignored), with one worktree pe

<!-- prettier-ignore -->
 | Mode | When | Does |
 | --- | --- | --- |
 | `created` | `--worktrees`, no `.worktrees/{FID}` | `git worktree prune`; adds the existing local `feat/{FID}`, else tracks `origin/feat/{FID}`, else cuts `feat/{FID}` off the base: a freshly fetched `origin/dev` (explicit refspec — a clone whose fetch refspec skips `dev` still gets a current base; origin unreachable → exit 4, nothing minted), or local `dev` when it is a fast-forward of `origin/dev` — dev pushes wait for a human, so local `dev` routinely holds commits `origin/dev` lacks; push `dev` before the feature PR. Local `dev` diverged from `origin/dev` → `origin/dev`, narrated. Writes the `.worktree-owned` marker in `{OUTBOX}` |
-| `resumed` | `--worktrees`, `.worktrees/{FID}` registered | `git fetch origin dev` + `git rebase` onto the same base (ship: no fetch, no rebase). An uncommitted tree (a failed ship's flush lands its record on dev and leaves the worktree as it was) is committed first as `chore({FID}): carry … bkit` (`carriedSha`), so any workflow can start after any failed one: an untracked log of the FID that the base already holds is dropped first (dev's copy wins, `carriedDropped`; one whose content differs, or a symlink, kept as the link itself, is moved to the outbox's `{FID}/dropped-logs/` first), and the `bkit.workflows.worktree.copy` entries (the main checkout's and the worktree's lists) are never committed and alone do not count as uncommitted; a tracked one setup copied over is set aside for the rebase (`--autostash`) once nothing else is left. `engine-call` rows appended to the end of the tracked `status.jsonl` and `friction` rows appended to the end of the tracked `.bkit/friction.jsonl` after that commit are cut from those files before the rebase and appended again after it, not stashed, so a dev that appended to the same file cannot leave conflict markers or a stash entry behind; a rebase that stops part-way keeps them out of the tree. Setup writes nothing into the tree while it leaves a rebase in progress, because `git rebase --continue` refuses while a tracked file has unstaged changes and the run's `rebase-resolve-log.md` is tracked once a run commits it: the rows and setup's stopped note go to `bkit-rebase-note.md` in the worktree's git dir, and `bkit branches rebase --log-file` writes them ahead of its own lines once the rebase finishes or aborts. Conflict → exit 3, rebase left in progress (§ Rebase Conflict Tiering); a rebase that still cannot start (that commit refused) → exit 9. A plain directory at the path → exit 10, never rebases the main checkout |
+| `resumed` | `--worktrees`, `.worktrees/{FID}` registered | `git fetch origin dev` + `git rebase` onto the same base (ship: no fetch, no rebase). Leftovers (a failed ship's flush lands its record on dev and leaves the worktree as it was) are split first: the run's record (its log folder, plan and design files, ledger files) is committed as `chore({FID}): carry … bkit` (`carriedSha`), and every other leftover goes to `set-aside/{time}/leftovers.patch` in the outbox (`carriedAside`, `asidePatch`) and out of the tree, so any workflow can start after any failed one and a refused edit never moves `HEAD`: an untracked log of the FID that the base already holds is dropped first (dev's copy wins, `carriedDropped`; one whose content differs, or a symlink, kept as the link itself, is moved to the outbox's `{FID}/dropped-logs/` first), and the `bkit.workflows.worktree.copy` entries (the main checkout's and the worktree's lists) are never committed and alone do not count as uncommitted; a tracked one setup copied over is set aside for the rebase (`--autostash`) once nothing else is left. `engine-call` rows appended to the end of the tracked `status.jsonl` and `friction` rows appended to the end of the tracked `.bkit/friction.jsonl` after that commit are cut from those files before the rebase and appended again after it, not stashed, so a dev that appended to the same file cannot leave conflict markers or a stash entry behind; a rebase that stops part-way keeps them out of the tree. Setup writes nothing into the tree while it leaves a rebase in progress, because `git rebase --continue` refuses while a tracked file has unstaged changes and the run's `rebase-resolve-log.md` is tracked once a run commits it: the rows and setup's stopped note go to `bkit-rebase-note.md` in the worktree's git dir, and `bkit branches rebase --log-file` writes them ahead of its own lines once the rebase finishes or aborts. Conflict → exit 3, rebase left in progress (§ Rebase Conflict Tiering); a rebase that still cannot start (that commit refused, or the patch unwritable) → exit 9. A refused fix step (Step 9 or the holistic fix) is re-reached through the verify before it, and that re-run counts as one verify round. A plain directory at the path → exit 10, never rebases the main checkout |
 | `adopted` | no `--worktrees` (cloud), or the session already sits on the target `feat/{FID}` in a linked worktree (so a host-made worktree is used, never added twice), or ship / debug sits on it in the main checkout. Under `--worktrees` (or `--detect` resolving to worktrees), design / plan / build in the main checkout on `feat/{FID}` are refused (exit 7) | works in place on the current branch; `worktreePath` = the session's own checkout (a linked worktree when the session runs in one, else the repo root); no copy, no install |
 
 Then, for `created` / `resumed` worktrees only:
diff --git a/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts b/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
index bb758b964..a6164adc6 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
@@ -48,6 +48,13 @@ vi.mock("node:fs", async (importOriginal) => {
 
 const FID = "42-thing";
 const MONTH = "202610";
+/** A path the carry commit keeps: the run's plan file is part of its record. */
+const RECORD_PLAN = `docs/plans/${MONTH}/${FID}-plan.md`;
+function writeRecordPlan(wt: string, text: string): void {
+  const p = path.join(wt, RECORD_PLAN);
+  fs.mkdirSync(path.dirname(p), { recursive: true });
+  fs.writeFileSync(p, text);
+}
 const dirs: string[] = [];
 let stubLog = "";
 let direnvLog = "";
@@ -835,7 +842,10 @@ describe("bkit worktrees setup — mint (resume)", () => {
         mode: "resumed",
         sentinel: null,
         carriedDropped: [`${rel}/ship-summary.md`],
+        carriedAside: ["a.txt"],
       });
+      expect(r.json.asidePatch).toMatch(/set-aside\/[^/]+\/leftovers\.patch$/);
+      expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).not.toContain("a.txt");
       expect(r.err).toContain("committed the failed ship record left uncommitted");
       expect(git(wtOf(f), "log", "-1", "--format=%s")).toBe(
         `chore(${FID}): carry the failed ship record left uncommitted bkit`,
@@ -848,10 +858,214 @@ describe("bkit worktrees setup — mint (resume)", () => {
         '"action":"rebase"',
       );
       expect(fs.readFileSync(path.join(logDir, "ship-summary.md"), "utf-8")).toBe("landed copy\n");
-      expect(fs.readFileSync(path.join(wtOf(f), "a.txt"), "utf-8")).toBe("ship doc edit\n");
+      expect(fs.readFileSync(path.join(wtOf(f), "a.txt"), "utf-8")).toBe("base\n");
+      expect(fs.readFileSync(r.json.asidePatch, "utf-8")).toContain("ship doc edit");
     },
   );
 
+  /** Commit `files` (path -> content) in the worktree: the tracked state a failed run started from. */
+  function commitTracked(f: Fixture, files: Record<string, string | Buffer>) {
+    for (const [rel, body] of Object.entries(files)) {
+      fs.mkdirSync(path.dirname(path.join(wtOf(f), rel)), { recursive: true });
+      fs.writeFileSync(path.join(wtOf(f), rel), body);
+    }
+    git(wtOf(f), "add", "--", ...Object.keys(files));
+    git(wtOf(f), "commit", "-q", "-m", "tracked");
+  }
+  const recordRel = `docs/plans/${MONTH}/logs/${FID}`;
+  const outboxOf = (f: Fixture) => path.join(f.repo, ".git", "bkit-outbox", FID);
+  /** Status lines other than the copied .env and the rebase's own status row. */
+  const strayStatus = (f: Fixture) =>
+    git(wtOf(f), "status", "--porcelain")
+      .split("\n")
+      .filter((l) => l !== "" && !l.endsWith(" .env") && !l.endsWith("status.jsonl"));
+  /** The patch applied on a detached checkout of `before` (HEAD ahead of the carry commit); returns that folder. */
+  function applyOn(f: Fixture, before: string, patch: string) {
+    const scratch = path.join(
+      path.dirname(f.repo),
+      `scratch-${path.basename(patch)}-${dirs.length}`,
+    );
+    expect(g(f.repo, "worktree", "add", "--detach", scratch, before).status).toBe(0);
+    const applied = g(scratch, "apply", patch);
+    expect(applied.stderr).toBe("");
+    expect(applied.status).toBe(0);
+    return scratch;
+  }
+
+  it("build: a resume after a refused step commits the run record only and sets the source edits aside", async () => {
+    const f = await minted();
+    commitTracked(f, { "src/app.ts": "export const a = 1;\n", "src/app.test.ts": "test one\n" });
+    fs.writeFileSync(path.join(wtOf(f), "src/app.ts"), "export const a = 2;\n");
+    fs.writeFileSync(path.join(wtOf(f), "src/app.test.ts"), "test two\n");
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+    const before = git(wtOf(f), "rev-parse", "HEAD");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(0);
+    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).toBe(
+      `${recordRel}/build-notes.md`,
+    );
+    expect(r.json.carriedAside.slice().sort()).toEqual(["src/app.test.ts", "src/app.ts"]);
+    expect(r.json.asidePatch.startsWith(path.join(outboxOf(f), "set-aside"))).toBe(true);
+    expect(path.basename(r.json.asidePatch)).toBe("leftovers.patch");
+    expect(fs.statSync(r.json.asidePatch).mode & 0o777).toBe(0o600);
+    expect(r.err).toContain("src/app.ts");
+    expect(fs.readFileSync(path.join(wtOf(f), "src/app.ts"), "utf-8")).toBe(
+      "export const a = 1;\n",
+    );
+    expect(fs.readFileSync(path.join(wtOf(f), "src/app.test.ts"), "utf-8")).toBe("test one\n");
+    expect(strayStatus(f)).toEqual([]);
+    const scratch = applyOn(f, before, r.json.asidePatch);
+    expect(fs.readFileSync(path.join(scratch, "src/app.ts"), "utf-8")).toBe(
+      "export const a = 2;\n",
+    );
+  });
+
+  it("build: an untracked source file left by a failed run is set aside and removed from the tree", async () => {
+    const f = await minted();
+    fs.writeFileSync(path.join(wtOf(f), "fresh.ts"), "export {};\n");
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(0);
+    expect(r.json.carriedAside).toEqual(["fresh.ts"]);
+    expect(fs.existsSync(path.join(wtOf(f), "fresh.ts"))).toBe(false);
+    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).not.toContain("fresh.ts");
+    expect(git(wtOf(f), "ls-files", "fresh.ts")).toBe("");
+    expect(fs.readFileSync(r.json.asidePatch, "utf-8")).toContain("export {};");
+    expect(strayStatus(f)).toEqual([]);
+  });
+
+  it("build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree", async () => {
+    const f = await minted();
+    commitTracked(f, { "src/keep.ts": "keep\n", "src/gone.ts": "gone\n", "src/edit.ts": "v1\n" });
+    fs.writeFileSync(path.join(wtOf(f), "src/edit.ts"), "v2\n");
+    fs.rmSync(path.join(wtOf(f), "src/gone.ts"));
+    fs.writeFileSync(path.join(wtOf(f), "src/new.ts"), "new file\n");
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+    const before = git(wtOf(f), "rev-parse", "HEAD");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(0);
+    expect(fs.existsSync(r.json.asidePatch)).toBe(true);
+    // The deletion is undone in the tree as well.
+    expect(fs.readFileSync(path.join(wtOf(f), "src/gone.ts"), "utf-8")).toBe("gone\n");
+    const scratch = applyOn(f, before, r.json.asidePatch);
+    expect(fs.readFileSync(path.join(scratch, "src/edit.ts"), "utf-8")).toBe("v2\n");
+    expect(fs.existsSync(path.join(scratch, "src/gone.ts"))).toBe(false);
+    expect(fs.readFileSync(path.join(scratch, "src/new.ts"), "utf-8")).toBe("new file\n");
+    expect(fs.readFileSync(path.join(scratch, "src/keep.ts"), "utf-8")).toBe("keep\n");
+  });
+
+  it("build: a leftover binary file is held byte for byte in the patch and restored", async () => {
+    const f = await minted();
+    const original = Buffer.from([0, 1, 2, 3, 255, 254, 0, 9]);
+    const edited = Buffer.from([0, 255, 128, 0, 7, 7, 0, 1, 2]);
+    const fresh = Buffer.from([0, 0, 255, 1, 0, 200, 13, 10, 0]);
+    commitTracked(f, { "assets/tracked.bin": original });
+    fs.writeFileSync(path.join(wtOf(f), "assets/tracked.bin"), edited);
+    fs.writeFileSync(path.join(wtOf(f), "assets/fresh.bin"), fresh);
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+    const before = git(wtOf(f), "rev-parse", "HEAD");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(0);
+    expect(r.json.carriedAside.slice().sort()).toEqual(["assets/fresh.bin", "assets/tracked.bin"]);
+    expect(fs.readFileSync(path.join(wtOf(f), "assets/tracked.bin")).equals(original)).toBe(true);
+    expect(fs.existsSync(path.join(wtOf(f), "assets/fresh.bin"))).toBe(false);
+    const scratch = applyOn(f, before, r.json.asidePatch);
+    expect(fs.readFileSync(path.join(scratch, "assets/tracked.bin")).equals(edited)).toBe(true);
+    expect(fs.readFileSync(path.join(scratch, "assets/fresh.bin")).equals(fresh)).toBe(true);
+  });
+
+  it("build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed", async () => {
+    const f = await minted();
+    fs.mkdirSync(path.join(wtOf(f), "newdir/sub"), { recursive: true });
+    fs.writeFileSync(path.join(wtOf(f), "newdir/sub/file.ts"), "deep\n");
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(0);
+    expect(r.json.carriedAside).toEqual(["newdir/sub/file.ts"]);
+    expect(fs.existsSync(path.join(wtOf(f), "newdir/sub/file.ts"))).toBe(false);
+    expect(fs.existsSync(path.join(wtOf(f), "newdir"))).toBe(false);
+    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).not.toContain("newdir");
+    expect(fs.readFileSync(r.json.asidePatch, "utf-8")).toContain("deep");
+  });
+
+  it("build: a leftover in a path with a space is set aside", async () => {
+    const f = await minted();
+    commitTracked(f, { "src/other file.ts": "one\n" });
+    fs.writeFileSync(path.join(wtOf(f), "src/other file.ts"), "two\n");
+    fs.writeFileSync(path.join(wtOf(f), "src/my file.ts"), "spaced\n");
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+    const before = git(wtOf(f), "rev-parse", "HEAD");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(0);
+    expect(r.json.carriedAside.slice().sort()).toEqual(["src/my file.ts", "src/other file.ts"]);
+    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).toBe(
+      `${recordRel}/build-notes.md`,
+    );
+    expect(fs.existsSync(path.join(wtOf(f), "src/my file.ts"))).toBe(false);
+    expect(fs.readFileSync(path.join(wtOf(f), "src/other file.ts"), "utf-8")).toBe("one\n");
+    const scratch = applyOn(f, before, r.json.asidePatch);
+    expect(fs.readFileSync(path.join(scratch, "src/my file.ts"), "utf-8")).toBe("spaced\n");
+    expect(fs.readFileSync(path.join(scratch, "src/other file.ts"), "utf-8")).toBe("two\n");
+  });
+
+  it("build: a resume with no leftover outside the record writes no patch and says so", async () => {
+    const f = await minted();
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(0);
+    expect(r.json.carriedAside).toEqual([]);
+    expect(r.json.asidePatch).toBeNull();
+    expect(r.json.carriedSha).toBe(git(wtOf(f), "rev-parse", "HEAD"));
+    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).toBe(
+      `${recordRel}/build-notes.md`,
+    );
+    expect(fs.existsSync(path.join(outboxOf(f), "set-aside"))).toBe(false);
+  });
+
+  it("build: a patch that cannot be written stops the resume with the tree as it found it", async () => {
+    const f = await minted();
+    commitTracked(f, { "src/app.ts": "one\n" });
+    fs.writeFileSync(path.join(wtOf(f), "src/app.ts"), "two\n");
+    fs.writeFileSync(path.join(wtOf(f), "src/fresh.ts"), "fresh\n");
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+    fs.mkdirSync(outboxOf(f), { recursive: true });
+    fs.writeFileSync(path.join(outboxOf(f), "set-aside"), "in the way\n");
+    const head = git(wtOf(f), "rev-parse", "HEAD");
+    const snapshot = () =>
+      git(wtOf(f), "status", "--porcelain")
+        .split("\n")
+        .filter((l) => !l.includes(".rebase-failed"))
+        .join("\n");
+    const statusBefore = snapshot();
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(9);
+    expect(r.json.carriedSha).toBeNull();
+    expect(r.err).toMatch(/set-aside/);
+    expect(git(wtOf(f), "rev-parse", "HEAD")).toBe(head);
+    expect(fs.readFileSync(path.join(wtOf(f), "src/app.ts"), "utf-8")).toBe("two\n");
+    expect(fs.readFileSync(path.join(wtOf(f), "src/fresh.ts"), "utf-8")).toBe("fresh\n");
+    expect(fs.readFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "utf-8")).toBe(
+      "record\n",
+    );
+    expect(snapshot()).toBe(statusBefore);
+  });
+
   it("keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one", async () => {
     const f = await minted();
     const rel = `docs/plans/${MONTH}/logs/${FID}`;
@@ -934,14 +1148,14 @@ describe("bkit worktrees setup — mint (resume)", () => {
     fs.writeFileSync(path.join(f.repo, ".env"), "SECRET=1\n");
     expect((await setup(f.repo, "build", "--worktrees")).code).toBe(0);
     expect(git(wtOf(f), "status", "--porcelain")).toBe("M .env");
-    fs.writeFileSync(path.join(wtOf(f), "a.txt"), "left behind\n");
+    writeRecordPlan(wtOf(f), "left behind\n");
     const tip = advanceDev(f, "b.txt", "new\n");
 
     const r = await setup(f.repo, "build", "--worktrees");
     expect(r.code).toBe(0);
     expect(r.json).toMatchObject({ mode: "resumed", sentinel: null });
     expect(git(wtOf(f), "rev-parse", "HEAD~1")).toBe(tip);
-    expect(git(wtOf(f), "log", "--format=", "--name-only", `${tip}..HEAD`)).toBe("a.txt");
+    expect(git(wtOf(f), "log", "--format=", "--name-only", `${tip}..HEAD`)).toBe(RECORD_PLAN);
     expect(fs.readFileSync(path.join(wtOf(f), ".env"), "utf-8")).toBe("SECRET=1\n");
   });
 
@@ -951,24 +1165,24 @@ describe("bkit worktrees setup — mint (resume)", () => {
       path.join(f.repo, "package.json"),
       JSON.stringify({ bkit: { workflows: { worktree: { copy: ["../shared/.env", ".env"] } } } }),
     );
-    fs.writeFileSync(path.join(wtOf(f), "a.txt"), "left behind\n");
+    writeRecordPlan(wtOf(f), "left behind\n");
     advanceDev(f, "b.txt", "new\n");
 
     const r = await setup(f.repo, "build", "--worktrees");
     expect(r.code).toBe(0);
     expect(r.json.carriedSha).not.toBeNull();
-    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).toBe("a.txt");
+    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).toBe(RECORD_PLAN);
   });
 
   it("never commits the entries setup copies in from the main checkout", async () => {
     const f = await minted();
     expect(fs.readFileSync(path.join(wtOf(f), ".env"), "utf-8")).toBe("SECRET=1\n");
-    fs.writeFileSync(path.join(wtOf(f), "a.txt"), "left behind\n");
+    writeRecordPlan(wtOf(f), "left behind\n");
     advanceDev(f, "b.txt", "new\n");
 
     const r = await setup(f.repo, "build", "--worktrees");
     expect(r.code).toBe(0);
-    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).toBe("a.txt");
+    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).toBe(RECORD_PLAN);
   });
 
   it("never commits bkit's own .bkit/.env, even where .gitignore lost its line", async () => {
@@ -976,12 +1190,12 @@ describe("bkit worktrees setup — mint (resume)", () => {
     fs.mkdirSync(path.join(f.repo, ".bkit"), { recursive: true });
     fs.writeFileSync(path.join(f.repo, ".bkit/.env"), "BKIT_GH_TOKEN=tok\n");
     expect((await setup(f.repo, "build", "--worktrees")).code).toBe(0);
-    fs.writeFileSync(path.join(wtOf(f), "a.txt"), "left behind\n");
+    writeRecordPlan(wtOf(f), "left behind\n");
     advanceDev(f, "b.txt", "new\n");
 
     const r = await setup(f.repo, "build", "--worktrees");
     expect(r.code).toBe(0);
-    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).toBe("a.txt");
+    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).toBe(RECORD_PLAN);
     expect(git(wtOf(f), "ls-files", ".bkit")).toBe("");
     expect(fs.lstatSync(path.join(wtOf(f), ".bkit/.env")).isSymbolicLink()).toBe(true);
   });
@@ -1128,7 +1342,7 @@ describe("bkit worktrees setup — mint (resume)", () => {
     fs.writeFileSync(path.join(hooks, "pre-commit"), "#!/bin/sh\nexit 1\n");
     fs.chmodSync(path.join(hooks, "pre-commit"), 0o755);
     git(f.repo, "config", "core.hooksPath", hooks);
-    fs.writeFileSync(path.join(wtOf(f), "a.txt"), "uncommitted\n");
+    writeRecordPlan(wtOf(f), "uncommitted\n");
     advanceDev(f, "b.txt", "new\n");
     const r = await setup(f.repo, "build", "--worktrees");
     expect(r.code).toBe(9);
@@ -1164,7 +1378,7 @@ describe("bkit worktrees setup — mint (resume)", () => {
     );
     fs.chmodSync(path.join(hooks, "pre-commit"), 0o755);
     git(f.repo, "config", "core.hooksPath", hooks);
-    fs.writeFileSync(path.join(wtOf(f), "left.txt"), "uncommitted\n");
+    writeRecordPlan(wtOf(f), "uncommitted\n");
     const tip = advanceDev(f, "b.txt", "new\n");
     return { f, status, row, tip, r: await setup(f.repo, "build", "--worktrees") };
   }
@@ -1211,7 +1425,7 @@ describe("bkit worktrees setup — mint (resume)", () => {
     );
     fs.chmodSync(path.join(hooks, "pre-commit"), 0o755);
     git(f.repo, "config", "core.hooksPath", hooks);
-    fs.writeFileSync(path.join(wtOf(f), "left.txt"), "uncommitted\n");
+    writeRecordPlan(wtOf(f), "uncommitted\n");
     const tip = advanceDev(f, "b.txt", "new\n");
     return { f, friction, row, tip, r: await setup(f.repo, "build", "--worktrees") };
   }
@@ -1241,7 +1455,7 @@ describe("bkit worktrees setup — mint (resume)", () => {
     );
     fs.chmodSync(path.join(hooks, "pre-commit"), 0o755);
     git(f.repo, "config", "core.hooksPath", hooks);
-    fs.writeFileSync(path.join(wtOf(f), "left.txt"), "uncommitted\n");
+    writeRecordPlan(wtOf(f), "uncommitted\n");
     const onDev = JSON.stringify({ kind: "friction", key: "on-dev" });
     const tip = advanceDev(f, ".bkit/friction.jsonl", `${earlier}\n${onDev}\n`);
 
diff --git a/.bkit/core/engine/commands/workflow/worktrees.test.ts b/.bkit/core/engine/commands/workflow/worktrees.test.ts
index 5d6fea611..67d2282f4 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.test.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.test.ts
@@ -134,6 +134,8 @@ describe("bkit worktrees setup — adopt in place", () => {
       baseSha: null,
       carriedSha: null,
       carriedDropped: [],
+      carriedAside: [],
+      asidePatch: null,
       copied: [],
       copyMissing: [],
       bkitEnv: null,
diff --git a/.bkit/core/engine/commands/workflow/worktrees.ts b/.bkit/core/engine/commands/workflow/worktrees.ts
index 8a5de0d2d..804a46f61 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.ts
@@ -17,6 +17,7 @@
 import { spawnSync } from "node:child_process";
 import { createHash } from "node:crypto";
 import * as fs from "node:fs";
+import * as os from "node:os";
 import * as path from "node:path";
 
 import {
@@ -506,7 +507,7 @@ export function copyExcludes(tree: string, copied: string[] = worktreeCopyLists(
   return [...copied, ...BKIT_OWN_COPY]
     .map((e) => path.normalize(e))
     .filter((e) => insideCheckout(e) && !isIgnoredPath(tree, e))
-    .map((e) => `:(exclude)${e}`);
+    .map((e) => `:(exclude)${e.replace(/\\/g, "/")}`);
 }
 
 /**
@@ -618,6 +619,125 @@ export function droppedLogsDir(root: string, fid: string): string {
   );
 }
 
+/** The feature's outbox folder for edits set aside on a resume: `set-aside/{time}/`. */
+export function setAsideDir(root: string, fid: string): string {
+  return path.join(
+    path.dirname(ownershipMarker(root, fid)),
+    "set-aside",
+    new Date().toISOString().replace(/[:.]/g, "-"),
+  );
+}
+
+/** `git --literal-pathspecs <args>` in `cwd`, raw stdout bytes; `input` goes to stdin, `env` adds vars. */
+function gitRaw(
+  cwd: string,
+  args: string[],
+  input?: Buffer | string,
+  env: Record<string, string> = {},
+) {
+  const res = spawnSync("git", ["--literal-pathspecs", ...args], {
+    cwd,
+    env: { ...gitEnv(), ...env },
+    input,
+    maxBuffer: 1 << 29,
+  });
+  return {
+    ok: !res.error && res.status === 0,
+    stdout: res.stdout ?? Buffer.alloc(0),
+    stderr: `${res.error ? `${res.error.message} ` : ""}${(res.stderr ?? "").toString().trim()}`,
+  };
+}
+
+/** Whether `rel` belongs to the run's record: its log folder, plan, design or a ledger file. */
+function isRunRecord(rel: string, fid: string): boolean {
+  const id = fid.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
+  return (
+    new RegExp(`^docs/plans/[^/]+/(logs/${id}/|${id}-(plan|design)\\.md$)`).test(rel) ||
+    Object.values(APPEND_LEDGERS).some((l) => l.file === rel)
+  );
+}
+
+/**
+ * Save `paths` (changed tracked files, deletions and untracked files) as one binary patch
+ * `{dir}/leftovers.patch` (mode 0600), check it applies on `HEAD`, then put each path
+ * back: tracked ones at `HEAD`, untracked ones removed by path. A failure before the
+ * tree is touched returns the reason and leaves the tree as found.
+ */
+function setAside(wt: string, paths: string[], dir: string): { patch: string } | { error: string } {
+  const list = Buffer.from(paths.map((p) => `${p}\0`).join(""));
+  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-aside-"));
+  const env = { GIT_INDEX_FILE: path.join(scratch, "index") };
+  try {
+    const read = gitRaw(wt, ["read-tree", "HEAD"], undefined, env);
+    if (!read.ok) return { error: `could not read HEAD: ${read.stderr}` };
+    const added = gitRaw(
+      wt,
+      ["add", "-A", "--pathspec-from-file=-", "--pathspec-file-nul"],
+      list,
+      env,
+    );
+    if (!added.ok) return { error: `could not stage the edits: ${added.stderr}` };
+    const diff = gitRaw(
+      wt,
+      ["diff", "--cached", "--binary", "--no-renames", "HEAD"],
+      undefined,
+      env,
+    );
+    if (!diff.ok) return { error: `could not build the patch: ${diff.stderr}` };
+    const patch = path.join(dir, "leftovers.patch");
+    try {
+      fs.mkdirSync(dir, { recursive: true });
+      fs.writeFileSync(patch, diff.stdout, { mode: 0o600 });
+      if (!fs.readFileSync(patch).equals(diff.stdout))
+        return { error: `${patch} reads back differently` };
+    } catch (e) {
+      return { error: `could not write ${patch}: ${(e as Error).message}` };
+    }
+    const reset = gitRaw(wt, ["read-tree", "HEAD"], undefined, env);
+    const check = reset.ok
+      ? gitRaw(wt, ["apply", "--cached", "--check", patch], undefined, env)
+      : reset;
+    if (!check.ok) return { error: `${patch} does not apply on HEAD: ${check.stderr}` };
+    const inHead = new Set(
+      gitRaw(wt, ["ls-tree", "-r", "-z", "--name-only", "HEAD"], undefined, env)
+        .stdout.toString()
+        .split("\0"),
+    );
+    const tracked = paths.filter((p) => inHead.has(p));
+    if (tracked.length > 0) {
+      const back = gitRaw(
+        wt,
+        [
+          "restore",
+          "--source=HEAD",
+          "--staged",
+          "--worktree",
+          "--pathspec-from-file=-",
+          "--pathspec-file-nul",
+        ],
+        Buffer.from(tracked.map((p) => `${p}\0`).join("")),
+      );
+      if (!back.ok)
+        return { error: `${patch} is written but the tree could not be restored: ${back.stderr}` };
+    }
+    for (const rel of paths.filter((p) => !inHead.has(p))) {
+      gitRaw(wt, ["rm", "--cached", "-q", "--ignore-unmatch", "--", rel]);
+      fs.rmSync(path.join(wt, rel), { force: true });
+      for (
+        let d = path.dirname(path.join(wt, rel));
+        d !== wt && d.startsWith(wt);
+        d = path.dirname(d)
+      ) {
+        if (!fs.existsSync(d) || fs.readdirSync(d).length > 0) break;
+        fs.rmdirSync(d);
+      }
+    }
+    return { patch };
+  } finally {
+    fs.rmSync(scratch, { recursive: true, force: true });
+  }
+}
+
 /** Write `content` to `{keepDir}/{rel}`, never deleted by bkit; returns the kept path. */
 export function keepAside(keepDir: string, rel: string, content: Buffer): string {
   const kept = path.join(keepDir, rel);
@@ -641,7 +761,7 @@ function carryLeftovers(
   wt: string,
   o: { fid: string; onto: string; statusFile: string },
   log: (m: string) => void,
-): { sha: string | null; dropped: string[] } | null {
+): { sha: string | null; dropped: string[]; aside: string[]; patch: string | null } | null {
   if (!hasLeftovers(wt)) return null;
   const logs = new RegExp(`^docs/plans/[^/]+/logs/${o.fid.replace(/\./g, "\\.")}/`);
   const dropped = (git(wt, ["ls-files", "--others", "--exclude-standard"]) ?? "")
@@ -666,21 +786,47 @@ function carryLeftovers(
     log(
       `dropped ${dropped.length} untracked log(s) ${o.onto} already holds: ${dropped.join(", ")}`,
     );
-  if (!hasLeftovers(wt)) return { sha: null, dropped };
+  if (!hasLeftovers(wt)) return { sha: null, dropped, aside: [], patch: null };
 
   const prior = fs.existsSync(o.statusFile) ? readRuns(o.statusFile).at(-1) : undefined;
   const what =
     prior === undefined
       ? "uncommitted work left in the worktree"
       : `the ${prior.status === "FAILED" ? "failed " : ""}${prior.workflow} record left uncommitted`;
-  addAllButCopied(wt);
+  // Only the run's record is committed; every other leftover goes into one patch in the
+  // outbox and out of the tree, so HEAD stays where the last finished step left it.
+  const excludes = copyExcludes(wt);
+  const rawList = (args: string[]) =>
+    runGit(wt, [...args, "--", ".", ...excludes])
+      .stdout.split("\0")
+      .filter((x) => x !== "");
+  const changed = [
+    ...new Set([
+      ...rawList(["diff", "-z", "--name-only", "--no-renames", "HEAD"]),
+      ...rawList(["ls-files", "-z", "--others", "--exclude-standard"]),
+    ]),
+  ];
+  const record = changed.filter((f) => isRunRecord(f, o.fid));
+  const rest = changed.filter((f) => !isRunRecord(f, o.fid));
+  let patch: string | null = null;
+  if (rest.length > 0) {
+    const saved = setAside(wt, rest, setAsideDir(wt, o.fid));
+    if ("error" in saved) {
+      log(`could not set aside the edits outside the run's record (set-aside): ${saved.error}`);
+      return { sha: null, dropped, aside: [], patch: null };
+    }
+    patch = saved.patch;
+    log(`set aside ${rest.join(", ")} in ${patch}`);
+  }
+  if (record.length > 0) runGit(wt, ["--literal-pathspecs", "add", "-A", "--", ...record]);
+  if (record.length === 0) return { sha: null, dropped, aside: rest, patch };
   const made = runGit(wt, ["commit", "-m", `chore(${o.fid}): carry ${what} bkit`]);
   if (!made.ok) {
     log(`could not commit what an earlier run left in ${wt}: ${made.stderr || made.stdout}`);
-    return { sha: null, dropped };
+    return { sha: null, dropped, aside: rest, patch };
   }
   log(`committed ${what} before the resume rebase`);
-  return { sha: git(wt, ["rev-parse", "HEAD"]), dropped };
+  return { sha: git(wt, ["rev-parse", "HEAD"]), dropped, aside: rest, patch };
 }
 
 // ---------------------------------------------------------------------------
@@ -1219,6 +1365,10 @@ export const worktreesCommand: CommandSpec = {
           "resume: the commit holding what an earlier run left uncommitted (a failed ship's record), made before the rebase; else null",
         carriedDropped:
           "resume: untracked logs of this feature dropped because baseRef already holds them (dev's copy wins); one whose content differs is first moved to the feature's outbox folder (dropped-logs/), named in the log",
+        carriedAside:
+          "resume: the leftover paths outside the run's record, set aside in asidePatch and put back at HEAD (or removed, when untracked), not committed",
+        asidePatch:
+          "resume: the patch holding carriedAside, .git/bkit-outbox/{fid}/set-aside/{time}/leftovers.patch, else null",
         copied: "worktree copy entries copied from the main checkout",
         copyMissing: "worktree copy entries absent from the main checkout",
         bkitEnv:
@@ -1562,6 +1712,8 @@ export const worktreesCommand: CommandSpec = {
           baseSha: git(wt, ["merge-base", baseRef, "HEAD"]),
           carriedSha: carried?.sha ?? null,
           carriedDropped: carried?.dropped ?? [],
+          carriedAside: carried?.aside ?? [],
+          asidePatch: carried?.patch ?? null,
           copied,
           copyMissing,
           bkitEnv,
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index b15e09617..ea6f3a13f 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -335,3 +335,6 @@
 {"schema":3,"ts":1795100433761,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.0.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/commands/workflow/tracker.test.ts` \"edits by verified comment id through each existing transport\", `.bkit/core/engine/commands/workflow/tracker.test.ts` \"seals unavailable or unstable representation evidence\", `.bkit/core/engine/commands/workflow/tracker.test.ts` \"uses accepted final preflight eligibility without provider atomicity\", `.bkit/core/engine/commands/workflow/tracker.test.ts` \"refuses aggregation with an unverified provider budget\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"5834934f4a050b24979f75e161c9017d284733a2"},"recurrenceCount":6,"lastConfirmed":1795100433761}
 {"schema":3,"ts":1795100490086,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.0.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/commands/workflow/tracker.test.ts` \"edits by verified comment id through each existing transport\", `.bkit/core/engine/commands/workflow/tracker.test.ts` \"seals unavailable or unstable representation evidence\", `.bkit/core/engine/commands/workflow/tracker.test.ts` \"uses accepted final preflight eligibility without provider atomicity\", `.bkit/core/engine/commands/workflow/tracker.test.ts` \"refuses aggregation with an unverified provider budget\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"5834934f4a050b24979f75e161c9017d284733a2"},"recurrenceCount":7,"lastConfirmed":1795100490086}
 {"schema":3,"ts":1795100638979,"kind":"friction","key":"985-install-settings-merge-exit-11-two-stage-reask","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["985","985-install-settings-merge","1036",".claude/commands/bkit-build.md"],"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"exit 11 route allows one re-ask, but a BLOCKED answer to an earlier task's test needs two","description":"Build 985 group 4 (Task 8) had to change five tests owned by ticked Tasks 1-3. First exit 11: the re-ask kept the edits with BLOCKED lines. Second exit 11: the engine refused the BLOCKED answer, added takeover Tasks 9-13 in group 5 and asked for the five tests back. The workflow text routes a second non-zero to the Failure Path and does not name this second stage; the v6.3 orchestrator chose one more re-ask (not the owner's answer).","status":"OPEN"}
+{"schema":3,"ts":1795128474467,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.0.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/commands/workflow/tracker.test.ts` \"edits by verified comment id through each existing transport\", `.bkit/core/engine/commands/workflow/tracker.test.ts` \"seals unavailable or unstable representation evidence\", `.bkit/core/engine/commands/workflow/tracker.test.ts` \"uses accepted final preflight eligibility without provider atomicity\", `.bkit/core/engine/commands/workflow/tracker.test.ts` \"refuses aggregation with an unverified provider budget\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"5834934f4a050b24979f75e161c9017d284733a2"},"recurrenceCount":8,"lastConfirmed":1795128474467}
+{"schema":3,"ts":1795128608836,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.0.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/commands/workflow/tracker.test.ts` \"edits by verified comment id through each existing transport\", `.bkit/core/engine/commands/workflow/tracker.test.ts` \"seals unavailable or unstable representation evidence\", `.bkit/core/engine/commands/workflow/tracker.test.ts` \"uses accepted final preflight eligibility without provider atomicity\", `.bkit/core/engine/commands/workflow/tracker.test.ts` \"refuses aggregation with an unverified provider budget\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"5834934f4a050b24979f75e161c9017d284733a2"},"recurrenceCount":9,"lastConfirmed":1795128608836}
+{"schema":3,"ts":1795138144168,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"build comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","recurrenceCount":1}
diff --git a/.bkit/version b/.bkit/version
index 171f64aa2..b2e1b5809 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "cd84350a719e69837d96a698fe5597f98c79785d3e4079cb1867fbcf4901430e",
     ".bkit/prompts.md": "194175488cbeed73d3d8a92bc6d2b50efa6ad2c8cda691213056fdbbdcecf4ab",
     ".bkit/trackers.md": "489175623dcfeb76714039dd334024797f1a3a22fd57be1ea2ca7c06f32f9623",
-    ".bkit/workflows.md": "89e1cc239e30cff64a58a38ace0ac872346805ac76d3363ecee1c6f5fa8a2ac5",
+    ".bkit/workflows.md": "72d910e7843f1dfb813bcfafd6f8f1f8dd339423b408b9a10bbc15140e5509aa",
     ".bkit/README.md": "76da76193945362dbf7908c9ede6ffc456f783218c110e6ad98d0e737475d98a",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "ae6358523d8033cf3ccdb6bb306e91f3feaa702effd8b73ecd838c1ace04fa87",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index be161ff2d..8a72317ab 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1363,7 +1363,7 @@ All phase workflows run in `.worktrees/{FID}` (gitignored), with one worktree pe

<!-- prettier-ignore -->
 | Mode | When | Does |
 | --- | --- | --- |
 | `created` | `--worktrees`, no `.worktrees/{FID}` | `git worktree prune`; adds the existing local `feat/{FID}`, else tracks `origin/feat/{FID}`, else cuts `feat/{FID}` off the base: a freshly fetched `origin/dev` (explicit refspec — a clone whose fetch refspec skips `dev` still gets a current base; origin unreachable → exit 4, nothing minted), or local `dev` when it is a fast-forward of `origin/dev` — dev pushes wait for a human, so local `dev` routinely holds commits `origin/dev` lacks; push `dev` before the feature PR. Local `dev` diverged from `origin/dev` → `origin/dev`, narrated. Writes the `.worktree-owned` marker in `{OUTBOX}` |
-| `resumed` | `--worktrees`, `.worktrees/{FID}` registered | `git fetch origin dev` + `git rebase` onto the same base (ship: no fetch, no rebase). An uncommitted tree (a failed ship's flush lands its record on dev and leaves the worktree as it was) is committed first as `chore({FID}): carry … bkit` (`carriedSha`), so any workflow can start after any failed one: an untracked log of the FID that the base already holds is dropped first (dev's copy wins, `carriedDropped`; one whose content differs, or a symlink, kept as the link itself, is moved to the outbox's `{FID}/dropped-logs/` first), and the `bkit.workflows.worktree.copy` entries (the main checkout's and the worktree's lists) are never committed and alone do not count as uncommitted; a tracked one setup copied over is set aside for the rebase (`--autostash`) once nothing else is left. `engine-call` rows appended to the end of the tracked `status.jsonl` and `friction` rows appended to the end of the tracked `.bkit/friction.jsonl` after that commit are cut from those files before the rebase and appended again after it, not stashed, so a dev that appended to the same file cannot leave conflict markers or a stash entry behind; a rebase that stops part-way keeps them out of the tree. Setup writes nothing into the tree while it leaves a rebase in progress, because `git rebase --continue` refuses while a tracked file has unstaged changes and the run's `rebase-resolve-log.md` is tracked once a run commits it: the rows and setup's stopped note go to `bkit-rebase-note.md` in the worktree's git dir, and `bkit branches rebase --log-file` writes them ahead of its own lines once the rebase finishes or aborts. Conflict → exit 3, rebase left in progress (§ Rebase Conflict Tiering); a rebase that still cannot start (that commit refused) → exit 9. A plain directory at the path → exit 10, never rebases the main checkout |
+| `resumed` | `--worktrees`, `.worktrees/{FID}` registered | `git fetch origin dev` + `git rebase` onto the same base (ship: no fetch, no rebase). Leftovers (a failed ship's flush lands its record on dev and leaves the worktree as it was) are split first: the run's record (its log folder, plan and design files, ledger files) is committed as `chore({FID}): carry … bkit` (`carriedSha`), and every other leftover goes to `set-aside/{time}/leftovers.patch` in the outbox (`carriedAside`, `asidePatch`) and out of the tree, so any workflow can start after any failed one and a refused edit never moves `HEAD`: an untracked log of the FID that the base already holds is dropped first (dev's copy wins, `carriedDropped`; one whose content differs, or a symlink, kept as the link itself, is moved to the outbox's `{FID}/dropped-logs/` first), and the `bkit.workflows.worktree.copy` entries (the main checkout's and the worktree's lists) are never committed and alone do not count as uncommitted; a tracked one setup copied over is set aside for the rebase (`--autostash`) once nothing else is left. `engine-call` rows appended to the end of the tracked `status.jsonl` and `friction` rows appended to the end of the tracked `.bkit/friction.jsonl` after that commit are cut from those files before the rebase and appended again after it, not stashed, so a dev that appended to the same file cannot leave conflict markers or a stash entry behind; a rebase that stops part-way keeps them out of the tree. Setup writes nothing into the tree while it leaves a rebase in progress, because `git rebase --continue` refuses while a tracked file has unstaged changes and the run's `rebase-resolve-log.md` is tracked once a run commits it: the rows and setup's stopped note go to `bkit-rebase-note.md` in the worktree's git dir, and `bkit branches rebase --log-file` writes them ahead of its own lines once the rebase finishes or aborts. Conflict → exit 3, rebase left in progress (§ Rebase Conflict Tiering); a rebase that still cannot start (that commit refused, or the patch unwritable) → exit 9. A refused fix step (Step 9 or the holistic fix) is re-reached through the verify before it, and that re-run counts as one verify round. A plain directory at the path → exit 10, never rebases the main checkout |
 | `adopted` | no `--worktrees` (cloud), or the session already sits on the target `feat/{FID}` in a linked worktree (so a host-made worktree is used, never added twice), or ship / debug sits on it in the main checkout. Under `--worktrees` (or `--detect` resolving to worktrees), design / plan / build in the main checkout on `feat/{FID}` are refused (exit 7) | works in place on the current branch; `worktreePath` = the session's own checkout (a linked worktree when the session runs in one, else the repo root); no copy, no install |
 
 Then, for `created` / `resumed` worktrees only:
diff --git a/dist/commands/workflow/worktrees.js b/dist/commands/workflow/worktrees.js
index b8b71d0c0..dd71e28fa 100644
--- a/dist/commands/workflow/worktrees.js
+++ b/dist/commands/workflow/worktrees.js
@@ -16,6 +16,7 @@
 import { spawnSync } from "node:child_process";
 import { createHash } from "node:crypto";
 import * as fs from "node:fs";
+import * as os from "node:os";
 import * as path from "node:path";
 import { actionHash, actionKey, lastRun, recordAction, withTargetLock, } from "../../ledgers/status.js";
 import { APPEND_LEDGERS, gitEnv } from "../../ledgers/telemetry.js";
@@ -401,7 +402,7 @@ export function copyExcludes(tree, copied = worktreeCopyLists(tree)) {
     return [...copied, ...BKIT_OWN_COPY]
         .map((e) => path.normalize(e))
         .filter((e) => insideCheckout(e) && !isIgnoredPath(tree, e))
-        .map((e) => `:(exclude)${e}`);
+        .map((e) => `:(exclude)${e.replace(/\\/g, "/")}`);
 }
 /**
  * `git add -A` in `tree`, leaving out the entries setup copies in from the main
@@ -490,6 +491,97 @@ function putJournalRowsBack(wt, journal) {
 export function droppedLogsDir(root, fid) {
     return path.join(path.dirname(ownershipMarker(root, fid)), "dropped-logs", new Date().toISOString().replace(/[:.]/g, "-"));
 }
+/** The feature's outbox folder for edits set aside on a resume: `set-aside/{time}/`. */
+export function setAsideDir(root, fid) {
+    return path.join(path.dirname(ownershipMarker(root, fid)), "set-aside", new Date().toISOString().replace(/[:.]/g, "-"));
+}
+/** `git --literal-pathspecs <args>` in `cwd`, raw stdout bytes; `input` goes to stdin, `env` adds vars. */
+function gitRaw(cwd, args, input, env = {}) {
+    const res = spawnSync("git", ["--literal-pathspecs", ...args], {
+        cwd,
+        env: { ...gitEnv(), ...env },
+        input,
+        maxBuffer: 1 << 29,
+    });
+    return {
+        ok: !res.error && res.status === 0,
+        stdout: res.stdout ?? Buffer.alloc(0),
+        stderr: `${res.error ? `${res.error.message} ` : ""}${(res.stderr ?? "").toString().trim()}`,
+    };
+}
+/** Whether `rel` belongs to the run's record: its log folder, plan, design or a ledger file. */
+function isRunRecord(rel, fid) {
+    const id = fid.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
+    return (new RegExp(`^docs/plans/[^/]+/(logs/${id}/|${id}-(plan|design)\\.md$)`).test(rel) ||
+        Object.values(APPEND_LEDGERS).some((l) => l.file === rel));
+}
+/**
+ * Save `paths` (changed tracked files, deletions and untracked files) as one binary patch
+ * `{dir}/leftovers.patch` (mode 0600), check it applies on `HEAD`, then put each path
+ * back: tracked ones at `HEAD`, untracked ones removed by path. A failure before the
+ * tree is touched returns the reason and leaves the tree as found.
+ */
+function setAside(wt, paths, dir) {
+    const list = Buffer.from(paths.map((p) => `${p}\0`).join(""));
+    const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-aside-"));
+    const env = { GIT_INDEX_FILE: path.join(scratch, "index") };
+    try {
+        const read = gitRaw(wt, ["read-tree", "HEAD"], undefined, env);
+        if (!read.ok)
+            return { error: `could not read HEAD: ${read.stderr}` };
+        const added = gitRaw(wt, ["add", "-A", "--pathspec-from-file=-", "--pathspec-file-nul"], list, env);
+        if (!added.ok)
+            return { error: `could not stage the edits: ${added.stderr}` };
+        const diff = gitRaw(wt, ["diff", "--cached", "--binary", "--no-renames", "HEAD"], undefined, env);
+        if (!diff.ok)
+            return { error: `could not build the patch: ${diff.stderr}` };
+        const patch = path.join(dir, "leftovers.patch");
+        try {
+            fs.mkdirSync(dir, { recursive: true });
+            fs.writeFileSync(patch, diff.stdout, { mode: 0o600 });
+            if (!fs.readFileSync(patch).equals(diff.stdout))
+                return { error: `${patch} reads back differently` };
+        }
+        catch (e) {
+            return { error: `could not write ${patch}: ${e.message}` };
+        }
+        const reset = gitRaw(wt, ["read-tree", "HEAD"], undefined, env);
+        const check = reset.ok
+            ? gitRaw(wt, ["apply", "--cached", "--check", patch], undefined, env)
+            : reset;
+        if (!check.ok)
+            return { error: `${patch} does not apply on HEAD: ${check.stderr}` };
+        const inHead = new Set(gitRaw(wt, ["ls-tree", "-r", "-z", "--name-only", "HEAD"], undefined, env)
+            .stdout.toString()
+            .split("\0"));
+        const tracked = paths.filter((p) => inHead.has(p));
+        if (tracked.length > 0) {
+            const back = gitRaw(wt, [
+                "restore",
+                "--source=HEAD",
+                "--staged",
+                "--worktree",
+                "--pathspec-from-file=-",
+                "--pathspec-file-nul",
+            ], Buffer.from(tracked.map((p) => `${p}\0`).join("")));
+            if (!back.ok)
+                return { error: `${patch} is written but the tree could not be restored: ${back.stderr}` };
+        }
+        for (const rel of paths.filter((p) => !inHead.has(p))) {
+            gitRaw(wt, ["rm", "--cached", "-q", "--ignore-unmatch", "--", rel]);
+            fs.rmSync(path.join(wt, rel), { force: true });
+            for (let d = path.dirname(path.join(wt, rel)); d !== wt && d.startsWith(wt); d = path.dirname(d)) {
+                if (!fs.existsSync(d) || fs.readdirSync(d).length > 0)
+                    break;
+                fs.rmdirSync(d);
+            }
+        }
+        return { patch };
+    }
+    finally {
+        fs.rmSync(scratch, { recursive: true, force: true });
+    }
+}
 /** Write `content` to `{keepDir}/{rel}`, never deleted by bkit; returns the kept path. */
 export function keepAside(keepDir, rel, content) {
     const kept = path.join(keepDir, rel);
@@ -534,19 +626,46 @@ function carryLeftovers(wt, o, log) {
     if (dropped.length > 0)
         log(`dropped ${dropped.length} untracked log(s) ${o.onto} already holds: ${dropped.join(", ")}`);
     if (!hasLeftovers(wt))
-        return { sha: null, dropped };
+        return { sha: null, dropped, aside: [], patch: null };
     const prior = fs.existsSync(o.statusFile) ? readRuns(o.statusFile).at(-1) : undefined;
     const what = prior === undefined
         ? "uncommitted work left in the worktree"
         : `the ${prior.status === "FAILED" ? "failed " : ""}${prior.workflow} record left uncommitted`;
-    addAllButCopied(wt);
+    // Only the run's record is committed; every other leftover goes into one patch in the
+    // outbox and out of the tree, so HEAD stays where the last finished step left it.
+    const excludes = copyExcludes(wt);
+    const rawList = (args) => runGit(wt, [...args, "--", ".", ...excludes])
+        .stdout.split("\0")
+        .filter((x) => x !== "");
+    const changed = [
+        ...new Set([
+            ...rawList(["diff", "-z", "--name-only", "--no-renames", "HEAD"]),
+            ...rawList(["ls-files", "-z", "--others", "--exclude-standard"]),
+        ]),
+    ];
+    const record = changed.filter((f) => isRunRecord(f, o.fid));
+    const rest = changed.filter((f) => !isRunRecord(f, o.fid));
+    let patch = null;
+    if (rest.length > 0) {
+        const saved = setAside(wt, rest, setAsideDir(wt, o.fid));
+        if ("error" in saved) {
+            log(`could not set aside the edits outside the run's record (set-aside): ${saved.error}`);
+            return { sha: null, dropped, aside: [], patch: null };
+        }
+        patch = saved.patch;
+        log(`set aside ${rest.join(", ")} in ${patch}`);
+    }
+    if (record.length > 0)
+        runGit(wt, ["--literal-pathspecs", "add", "-A", "--", ...record]);
+    if (record.length === 0)
+        return { sha: null, dropped, aside: rest, patch };
     const made = runGit(wt, ["commit", "-m", `chore(${o.fid}): carry ${what} bkit`]);
     if (!made.ok) {
         log(`could not commit what an earlier run left in ${wt}: ${made.stderr || made.stdout}`);
-        return { sha: null, dropped };
+        return { sha: null, dropped, aside: rest, patch };
     }
     log(`committed ${what} before the resume rebase`);
-    return { sha: git(wt, ["rev-parse", "HEAD"]), dropped };
+    return { sha: git(wt, ["rev-parse", "HEAD"]), dropped, aside: rest, patch };
 }
 // ---------------------------------------------------------------------------
 // Copy and install
@@ -1031,6 +1150,8 @@ export const worktreesCommand = {
                 baseSha: "git merge-base baseRef HEAD at worktreePath, or null",
                 carriedSha: "resume: the commit holding what an earlier run left uncommitted (a failed ship's record), made before the rebase; else null",
                 carriedDropped: "resume: untracked logs of this feature dropped because baseRef already holds them (dev's copy wins); one whose content differs is first moved to the feature's outbox folder (dropped-logs/), named in the log",
+                carriedAside: "resume: the leftover paths outside the run's record, set aside in asidePatch and put back at HEAD (or removed, when untracked), not committed",
+                asidePatch: "resume: the patch holding carriedAside, .git/bkit-outbox/{fid}/set-aside/{time}/leftovers.patch, else null",
                 copied: "worktree copy entries copied from the main checkout",
                 copyMissing: "worktree copy entries absent from the main checkout",
                 bkitEnv: "bkit's own .bkit/.env: linked to the main checkout's copy, or copied where a symlink is refused (a copy bkit made is refreshed on the next setup); unchanged when already linked, differs when a differing file was left to read, none when the main checkout holds none, failed when neither the link nor the copy could be written, null in adopt mode",
@@ -1307,6 +1428,8 @@ export const worktreesCommand = {
                     baseSha: git(wt, ["merge-base", baseRef, "HEAD"]),
                     carriedSha: carried?.sha ?? null,
                     carriedDropped: carried?.dropped ?? [],
+                    carriedAside: carried?.aside ?? [],
+                    asidePatch: carried?.patch ?? null,
                     copied,
                     copyMissing,
                     bkitEnv,
diff --git a/docs/testing.md b/docs/testing.md
index ce319c476..4a0a7c63a 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -963,7 +963,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `commands/workflow/challenge.test.ts` | Unit (boundary: real temp git repo) | `bkit challenge merge`: findings appended as task blocks in new last groups within the caps (7 findings → groups of 3, 3 and 1), one `Derived Test Matrix` row per appended task, dedupe by `path:line`, an open earlier task reopened vs a done one getting a new task, `LOW` → a `low-severity` deferral row (a failed append leaves the plan unchanged), overflow → `pause` writing nothing, exit 23 for a block that fails `plan-check`; a structured finding whose `title`, `cls`, `doneWhen` or a `tests` entry holds a line break refused naming the finding and field. `bkit challenge gate`: sizes the diff, fetches `origin/dev` first, writes a `challenge-gate` row. |
 | `commands/workflow/locks.test.ts` | Unit (boundary: real temp git repo + linked worktree) | `bkit locks acquire / release`: month bucket (existing, UTC new, split refused); live vs reclaimable holder (a step in the last 30 minutes is live and refused with exit 8 and `heldBy`, a taken lock prints `heldBy` null; an idle, finished or log-less holder is reclaimed whatever the lock file's age; worktree copy first); ship's lock in the main checkout from its worktree; only the workflow kind; release by token, never another owner's; `acquire` prints `route` `go` with an empty `message` when it takes the lock, `route` `stop` with a `message` naming the holder on a live one, and nothing on stdout when the month bucket is split. |
 | `commands/workflow/workflows.test.ts` | Unit (boundary: real temp git repos + bare remote) | `bkit workflows start / fail / handover / close / promote / links`: run opened vs resumed (a run still resumes after another workflow's run), `--lock-held`, `lastDoneStep` and, as `openDecision` with its `status` and `sourceChanged` (the `Source changed` header) on a resume, the run's own `OPEN` decision or a `DECIDED` / `ASSUMED` one that no `build-decision` row names; failed row, own-lock release, rebase or merge abort only when in progress, sentinel clearing, `handoverNeeded` (incl. debug `SOAK`), nothing changed without `--token` (empty values count as absent), labels, failure comment from `--error-file`; handover `--push` (the record committed and pushed on the feature branch with or without a handover, open PR → 9 with no link, pushed → linked comment, the named worktree committed in, and from `dev` only the logs and ledgers landed through a throwaway checkout with the checkout's code untouched, then the landed copies handed back so local `dev` fast-forwards onto them while a staged ledger stays and is named, a refusal → 10 with the record kept) and ship `--flush` (one FAILED commit landed on `dev` from a throwaway checkout with the main checkout untouched, nothing-to-commit, the named worktree's logs carried, a refused flush published through a `ship-failed/{FID}` PR, exit 10 only when the PR path fails too); ship `close --flush` (one DONE commit on `dev` carrying the book, then the owned worktree and branch removed; an unowned worktree and its branch left in place); compliance rows before counter + outcome rows, one `run.parentSha` on all three, a `build-plan-convert` row → `plan.source` `converted` with groups, plan tasks counted from task headings, unwritable stats never failing the close, ship size + coverage, artifact links, `--message` commit with the exact-match auto-route marker and `--verbose-ci-local`, `--record-step`, `--outbox` + `--number` comment; promote (`--resolve`, exit 12, archive of a changed canonical, anchor from the base commit, bkit release and outdated warning in the anchor, the plan copied alone, a stray `{FID}-plan-N.md` neither copied nor archived); links (comment, branch name in URLs); `close --ending=held --publish=false` writing `ending: held` and `publish: false` on the `workflow-done` row (default `done`, an unknown ending refused) and passing `publish` into the summary; `handover` prints `route` `stop` on every exit it reaches (0, 9 with ship's push skipped on an open PR, 10, 11, `--ref`) and the not-pushed line as `message` on each non-zero one; the run's summary counts an assumed item once; the error and stderr files a failure commits have tokens, home paths and database passwords scrubbed; an `--error-file` / `--stderr-file` that is outside the run's log folder (a symbolic link followed; a linked worktree outside the main checkout counts as the run's), another log-folder file, a directory, a FIFO, a second hard link or a file it cannot rewrite is skipped before any write, named in `refusedFiles` and on the comment's Error line with the reason, and the failure is still recorded. |
-| `commands/workflow/worktrees.test.ts`, `worktrees.integration.test.ts` | Unit and Integration (real git remote) | `bkit worktrees setup / remove`: adopt in place, adopt the linked worktree a host already made on `feat/{FID}` for every workflow (no second `git worktree add`; `worktreePath` and `logDir` point into it; a session on another branch still mints; design / plan / build run in place in the main checkout on `feat/{FID}` under `--worktrees` exit 7 with no log directory), debug / ship branch rules, mint off a freshly fetched `origin/dev` — always for design / plan, and off local `dev` when it is ahead for build / debug (diverged → `origin/dev`, narrated) —, a resumed design / plan branch carrying unpushed `dev` commits refused (7) while the same worktree resumes for build, resume rebase onto the same base + sentinel, a failed ship's uncommitted leftovers committed before that rebase (logs dev already holds dropped, a differing one, a dangling symlink or a symlink to a folder kept under `dropped-logs/`, a symlink as a link with its target untouched, copied entries never committed; a refused commit → exit 9), `direnv allow` only for a `.envrc` identical to the main checkout's (direnv stubbed on PATH), `bkit.workflows.worktree.copy` list with missing entries narrated, install in every workflow (design / plan included), install failure vs could-not-run exits, `--detect` taking mint vs adopt from the runtime (exclusive with `--worktrees`), ownership marker, removal only of a marked worktree, `--branch` deleting the local and remote branch unless another worktree holds it (`branchBlockedBy`); debug in place on `dev` writes the shared-checkout record (`startSha`, `aheadAtStart`) and exits 13 when another feature's live run holds the checkout; a ship of `dev` / `main` and `main` for design / plan / build exit 7. `remove --branch` still removes the worktree and deletes the local and remote branch when a later `dev` commit changed the branch's file. A plan-closed branch left on the remote: the resume rebase keeps `dev`'s copy of the feature's plan logs and the build starts, while a code conflict beside them still stops it (`worktrees.integration.test.ts`). |
+| `commands/workflow/worktrees.test.ts`, `worktrees.integration.test.ts` | Unit and Integration (real git remote) | `bkit worktrees setup / remove`: adopt in place, adopt the linked worktree a host already made on `feat/{FID}` for every workflow (no second `git worktree add`; `worktreePath` and `logDir` point into it; a session on another branch still mints; design / plan / build run in place in the main checkout on `feat/{FID}` under `--worktrees` exit 7 with no log directory), debug / ship branch rules, mint off a freshly fetched `origin/dev` — always for design / plan, and off local `dev` when it is ahead for build / debug (diverged → `origin/dev`, narrated) —, a resumed design / plan branch carrying unpushed `dev` commits refused (7) while the same worktree resumes for build, resume rebase onto the same base + sentinel, a failed run's record (log folder, plan and design files, ledger files) committed before that rebase while every other uncommitted leftover, untracked, binary or with a space in its path, is set aside in `set-aside/{time}/leftovers.patch` and taken out of the tree (`carriedAside`, `asidePatch`; an unwritable patch → exit 9, tree unchanged; a record-only resume writes no patch) (logs dev already holds dropped, a differing one, a dangling symlink or a symlink to a folder kept under `dropped-logs/`, a symlink as a link with its target untouched, copied entries never committed; a refused commit → exit 9), `direnv allow` only for a `.envrc` identical to the main checkout's (direnv stubbed on PATH), `bkit.workflows.worktree.copy` list with missing entries narrated, install in every workflow (design / plan included), install failure vs could-not-run exits, `--detect` taking mint vs adopt from the runtime (exclusive with `--worktrees`), ownership marker, removal only of a marked worktree, `--branch` deleting the local and remote branch unless another worktree holds it (`branchBlockedBy`); debug in place on `dev` writes the shared-checkout record (`startSha`, `aheadAtStart`) and exits 13 when another feature's live run holds the checkout; a ship of `dev` / `main` and `main` for design / plan / build exit 7. `remove --branch` still removes the worktree and deletes the local and remote branch when a later `dev` commit changed the branch's file. A plan-closed branch left on the remote: the resume rebase keeps `dev`'s copy of the feature's plan logs and the build starts, while a code conflict beside them still stops it (`worktrees.integration.test.ts`). |
 | `commands/workflow/shared-checkout.integration.test.ts` | Integration (real git, real bare `origin`) | A debug run in place on `dev` with foreign work in flight (a modified file, an untracked one, a staged one, a pre-existing ledger row, a local commit): the push sends only the run's commits (replayed as copies onto `origin/dev` when local `dev` is ahead or `origin/dev` moved, a plain push when level, a foreign commit never; with the run's record gone, or another run's newer record present, the push refuses with exit 20 or selects its own `--fid` record), and the run's commits, close commit and roadmap mirror row carry only its own paths and rows, leaving foreign staged, untracked and `.bkit/issues.jsonl` changes behind. |
 | `commands/workflow/branches.test.ts` | Unit (boundary: real temp git repos) | `bkit branches rebase / anchor-stamp / anchor-read / push / sync / sync-dev`: ledger union byte-identical to `merge=union`, lockfile from the rebase target then regenerated, the feature's own plan logs and `{FID}-plan.md` taking the rebase target's copy (each round with each round's branch copy kept, an emptied commit, beside `status.jsonl`, a branch edit kept under the outbox's `{FID}/dropped-logs/{time}/` and named on the `RESOLVED` line when `dev` changed an adjacent line, every kept copy of one rebase in one `{time}/` folder, the `SKIPPED` line naming the plan log whose target copy emptied the commit, also when the branch deleted it, a glob-named log `dev` deleted removed, or one `dev` changed taken, as a literal path with the other logs and the ledger its name matches kept, a copy that cannot be kept aside refusing with the rebase aborted, sentinel and log written) while another feature's plan log, a plan file on a branch not named `feat/{FID}` or whose `feat/` suffix is not a FID slug, and a code conflict beside them still refuse with the rule named, refuse-before-mutate; idempotent anchor stamp, `--base-ref` override, `bkitVersion` / `bkitLatest` stamped and the visible outdated line written then dropped after an upgrade, the outdated stamp prettier-clean and stable on re-stamp, empty `bkitLatest` when unknown; `--against` skip exits; one `git push`, lease only off `dev`/`main`, `--require-ci`, abort guard + `--open-pr`; a `--require-ci` feature push merging `origin/dev`'s ledger rows first (`mergedDev: true`), pushing as-is when `dev` has not moved or without `--require-ci`, and exiting 11 with nothing pushed on a code conflict; docs-from-dev merge committed as `chore({FID}): merge dev` with no skip token, also when only a ledger outside `docs/` moved, a declared `bkit:generate` run and committed after it (25 when it fails); `sync --merge` (ship Step 4) merging `origin/dev` into the checked-out branch: a clean merge committed with the branch as first parent, `current` when `dev` has not moved with a stale sentinel cleared, uncommitted work carried in its own commit first, a conflicted lockfile taken from `dev`, conflicts outside the ledgers and lockfile left in progress with exit 24 until `git add` and a re-run complete the merge, a failed ledger resolution aborting the merge with the sentinel written (11), `bkit:generate` committed after the merge, `--file` writing one `engine-action` merge row, usage (2) and detached (5) refusals; `regenerate` (ship Steps 3 and 10) committing only the paths `bkit:generate` changed while the run's own uncommitted files stay uncommitted, a rewrite and a delete committed, `--attempt` giving the `fix({FID}): regenerate attempt {N}` subject, `--file` writing one `engine-action` regenerate row, `unchanged` when nothing changed, `undeclared` with no or an empty script, 25 when `bkit:generate` fails or rewrites a file that was already uncommitted, usage (2) for `--attempt=0` and on `dev`; `rebase --file` writing one `engine-action` rebase row for a completed rebase and none for a refused one; `sync-dev` fast-forwarding local `dev` without a checkout, moving the checkout and installing only when on `dev` and `dev` moved (16 on a failed install), listing local-only `dev` commits with the publish command and pushing none (10 on a failed fetch); a refused rebase whose `--abort` fails reports `aborted: false` and `ABORT FAILED`. `bkit branches land`: workflow refusal, stray main-checkout artifacts (17), squash off `origin/dev` → `design DONE` commit pushed + audited + local `dev` fast-forwarded, staged files in the main checkout left staged, local-only `dev` commits left unpushed (`localDev: skipped`), another checked-out branch kept with only the `dev` pointer moved, `dev` moving under the push rebuilt and retried (`pushAttempts: 2`) or exhausted (8, branch kept, throwaway worktree gone), non-doc files refused (17) — a branch carrying unpushed `dev` commits additionally named as such, with the unpushed count and `git push origin dev` —, refused `dev` push → PR shape handing the PR to MCP (80, stage `open`) after pushing the roadmap commit (cloud, and on a laptop from the worktree holding the branch), refused PR merge → `origin/dev` merged into the branch locally and pushed (no server-side update-branch) then merged, a CLOSED PR stopping at once (17), uncommitted files in the feature worktree keeping the worktree and branch (`worktree.reason: uncommitted`), branch work missing from `origin/dev` stopping (18) with branch and worktree kept; `landBackoffMs` schedule (2s doubling, 30s cap, jitter, 3min total); the full local close is also run from the workflow in `close-squash.integration.test.ts`. `scan-diff --since-step=<step> --file --code`: exit 0 whether the subagent committed its fix before `steps finish` or left it for the finish commit, exit 1 when the step changed only logs, and skipping a `build-takeover` row a refused finish wrote after the subagent committed. `scan-diff --disabled-tests`: added disabling markers exit 1 with each hit's `file:line` and test name; no unmatched candidates exits 0 with an empty `disabled`. Exact assertion moves consume each added occurrence once and require unchanged test context across files; rewrites pair only within the same file and test. Unchanged duplicates and unrelated additions cannot conceal removals. Removed assertions retain their original test names; deleted files use old line numbers. Comments, non-assertion deletions and quoted markers in docs or source files are excluded. `notOnDev` keeps a landed branch landed after a later `dev` commit on its file, names only the file whose branch version never reached `dev`, and counts a file the branch deleted as landed when `dev` deleted it and a later commit re-added it. |
 | `commands/land.test.ts` | Unit (boundary: real temp git repos + bare remote) | `pushToDev`, the one routine every `dev` write goes through: commit built in a throwaway `origin/dev` checkout and pushed as `dev`, the main checkout untouched, local-only `dev` commits never pushed, `dev` moving under the push rebuilt and retried or exhausted, any other refusal handed to the caller's `refused` hook with the throwaway checkout still there, fetch failure, a throwing build; the throwaway checkout gone on every path; `landBackoffMs` schedule. |
