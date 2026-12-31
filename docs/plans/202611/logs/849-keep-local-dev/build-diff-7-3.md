diff --git a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
index 044758101..0615a4b31 100644
--- a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
@@ -841,9 +841,9 @@ Clear `SENSITIVE_APPROVED` on entry.
      ```bash
      "{BKIT}" branches push --mode=dev --require-ci --fid={FID}
      ```
+     Hold a non-null `localDev.line` as `LOCAL_DEV_LINE`.
      Route:
      - **If** exit 81 → end turn, re-run this block.
-     - **If** exit 0 → hold `localDev.line` as `LOCAL_DEV_LINE`.
      - **If** exit 0 **and** `skipped` null → hold `sha` as `DEV_SHA` (never the local HEAD); `BRANCH` = `dev` → `{CLOSE_PARENT}` = `{DEV_SHA}`; `DEV_PUSHED` = true.
      - **If** exit 0 **and** `skipped` = `no-run-commits` → narrate `[bkit-debug] dev push: every run commit is already on origin/dev; nothing pushed, no CI run to gate` → `DEV_PUSHED` = false. With a saved CI selection and no held pushed SHA, take **Failure Path** with the missing verification reference.
      - **If** exit 8 (push failed or refused), exit 10 (fetch failed), exit 11 (replay conflict, the conflicting paths printed) or exit 20 (the run's record is gone, nothing pushed) → **Failure Path**.
diff --git a/.agents/skills/bkit-debug/SKILL.md b/.agents/skills/bkit-debug/SKILL.md
index b7e496c3d..f471cf501 100644
--- a/.agents/skills/bkit-debug/SKILL.md
+++ b/.agents/skills/bkit-debug/SKILL.md
@@ -840,9 +840,9 @@ Clear `SENSITIVE_APPROVED` on entry.
      ```bash
      "{BKIT}" branches push --mode=dev --require-ci --fid={FID}
      ```
+     Hold a non-null `localDev.line` as `LOCAL_DEV_LINE`.
      Route:
      - **If** exit 81 → end turn, re-run this block.
-     - **If** exit 0 → hold `localDev.line` as `LOCAL_DEV_LINE`.
      - **If** exit 0 **and** `skipped` null → hold `sha` as `DEV_SHA` (never the local HEAD); `BRANCH` = `dev` → `{CLOSE_PARENT}` = `{DEV_SHA}`; `DEV_PUSHED` = true.
      - **If** exit 0 **and** `skipped` = `no-run-commits` → narrate `[bkit-debug] dev push: every run commit is already on origin/dev; nothing pushed, no CI run to gate` → `DEV_PUSHED` = false. With a saved CI selection and no held pushed SHA, take **Failure Path** with the missing verification reference.
      - **If** exit 8 (push failed or refused), exit 10 (fetch failed), exit 11 (replay conflict, the conflicting paths printed) or exit 20 (the run's record is gone, nothing pushed) → **Failure Path**.
diff --git a/.bkit/core/engine/audits/repo/local-dev-reachability.test.ts b/.bkit/core/engine/audits/repo/local-dev-reachability.test.ts
index b291d6a62..4f04d5f1e 100644
--- a/.bkit/core/engine/audits/repo/local-dev-reachability.test.ts
+++ b/.bkit/core/engine/audits/repo/local-dev-reachability.test.ts
@@ -181,7 +181,7 @@ function pushes(node: AstNode): boolean {
     every(node).some(
       (n) =>
         n.type === "CallExpression" &&
-        ["runGit", "git", "spawnSync", "runPush"].includes(nameOf(n.callee) ?? ""),
+        ["runGit", "git", "gitRaw", "spawnSync", "runPush"].includes(nameOf(n.callee) ?? ""),
     )
   );
 }
diff --git a/.bkit/core/engine/commands/workflow/ledgers.test.ts b/.bkit/core/engine/commands/workflow/ledgers.test.ts
index 72beb8df2..1e18a1217 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.test.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.test.ts
@@ -18,9 +18,11 @@ import {
   ledgersCommand,
   listRecords,
   newRecord,
+  ownSet,
   readParkedCommits,
   readRecord,
   removeParkedCommits,
+  retriggerCommit,
   unionLedgers,
   writeParkedCommits,
   writeRecord,
@@ -756,6 +758,363 @@ describe("commitOwnSet", () => {
     const res = commitOwnSet(r, { plain: ["secret.env"], ledgers: [] }, "m");
     expect(res).toEqual({ ok: false, error: expect.stringContaining("gitignored") });
   });
+
+  const row = (id: string) => `${JSON.stringify({ id })}\n`;
+
+  /** A checked-out dev, and a branch `incoming` one commit ahead of it that adds z.txt. */
+  function devWithIncoming() {
+    const r = repo();
+    git(r, "switch", "-q", "-c", "dev");
+    put(r, ".bkit/issues.jsonl", row("base"));
+    commitAll(r);
+    git(r, "switch", "-q", "-c", "incoming");
+    put(r, "z.txt", "z\n");
+    commitAll(r, "feat: landed elsewhere");
+    git(r, "switch", "-q", "dev");
+    return r;
+  }
+
+  /**
+   * Run `act` with a `git` first on PATH that, just before the first `git commit`
+   * (or `commit-tree`), fast-forwards the checkout to `incoming` as the sync does,
+   * on the checkout's own index. Returns what `act` made and what that merge did.
+   */
+  function fastForwardBeforeCommit<T>(act: () => T) {
+    const bin = tmp();
+    const status = path.join(bin, "ff-status");
+    const stderr = path.join(bin, "ff-stderr");
+    const real = spawnSync("sh", ["-c", "command -v git"], { encoding: "utf-8" }).stdout.trim();
+    fs.writeFileSync(
+      path.join(bin, "git"),
+      [
+        "#!/bin/sh",
+        "subcommand() {",
+        '  while [ $# -gt 0 ]; do case "$1" in -c|-C) shift 2 ;; -*) shift ;; *) break ;; esac; done',
+        '  echo "$1"',
+        "}",
+        'case "$(subcommand "$@")" in',
+        "  commit|commit-tree)",
+        `    if [ ! -e "${status}" ]; then`,
+        `      env -u GIT_INDEX_FILE "${real}" merge --ff-only -q incoming >/dev/null 2>"${stderr}"`,
+        `      echo $? > "${status}"`,
+        "    fi ;;",
+        "esac",
+        `exec "${real}" "$@"`,
+        "",
+      ].join("\n"),
+      { mode: 0o755 },
+    );
+    vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env.PATH ?? ""}`);
+    try {
+      const made = act();
+      expect(fs.existsSync(status), "the stand-in tried the fast-forward").toBe(true);
+      const landed = fs.readFileSync(status, "utf-8").trim() === "0";
+      // The only accepted refusal is a lock the run holds on the checkout.
+      const refusal = landed ? "no lock refusal" : fs.readFileSync(stderr, "utf-8");
+      expect(refusal).toMatch(/lock|index/i);
+      return { made, landed };
+    } finally {
+      vi.unstubAllEnvs();
+    }
+  }
+
+  /** The landed file, when the fast-forward moved dev and HEAD no longer holds it. */
+  function lostFiles(r: string, landed: boolean): string[] {
+    const inHead = git(r, "ls-tree", "-r", "--name-only", "HEAD").split("\n");
+    return landed && !inHead.includes("z.txt") ? ["z.txt"] : [];
+  }
+
+  /**
+   * What is wrong with what the run made: a commit must be HEAD and change only
+   * `own` against its parent; a refusal must say why and leave HEAD where the
+   * fast-forward (or nothing) put it.
+   */
+  function wrongWith(
+    r: string,
+    made: ReturnType<typeof commitOwnSet>,
+    { landed, before, own }: { landed: boolean; before: string; own: string },
+  ): string[] {
+    if (!made.ok) {
+      const at = landed ? git(r, "rev-parse", "incoming") : before;
+      return [
+        ...(made.error.trim() === "" ? ["refused with no message"] : []),
+        ...(head(r) === at ? [] : ["refused, but HEAD moved"]),
+      ];
+    }
+    const changed = git(r, "diff", "--name-only", "HEAD~1", "HEAD");
+    return [
+      ...(made.sha === head(r) ? [] : ["HEAD is not the run's commit"]),
+      ...(changed === own ? [] : [`the commit changes: ${changed}`]),
+    ];
+  }
+
+  /** The ledger HEAD should hold: the run's row only when the commit was made. */
+  const rowsInHead = (made: ReturnType<typeof commitOwnSet>) =>
+    `${row("base")}${made.ok ? row("run") : ""}`.trimEnd();
+
+  it("a fast-forward of dev between the read and the commit keeps the landed file", () => {
+    const r = devWithIncoming();
+    add(r, ".bkit/issues.jsonl", row("foreign"));
+    writeRecord(r, newRecord(r, "849-own", "dev"));
+    add(r, ".bkit/issues.jsonl", row("run"));
+    const set = ownSet(r, readRecord(r, "849-own")!);
+    expect(set.ledgers.map((l) => l.path)).toEqual([".bkit/issues.jsonl"]);
+    const before = head(r);
+
+    const { made, landed } = fastForwardBeforeCommit(() => commitOwnSet(r, set, "chore: rows"));
+
+    expect(lostFiles(r, landed)).toEqual([]);
+    expect(wrongWith(r, made, { landed, before, own: ".bkit/issues.jsonl" })).toEqual([]);
+    // A commit holds the run's row and not the one dirty before the run; a refusal adds neither.
+    expect(git(r, "show", "HEAD:.bkit/issues.jsonl")).toBe(rowsInHead(made));
+    expect(fs.readFileSync(path.join(r, ".bkit/issues.jsonl"), "utf-8")).toBe(
+      `${row("base")}${row("foreign")}${row("run")}`,
+    );
+    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
+  });
+
+  it("a fast-forward of dev during a re-trigger commit keeps the landed file", () => {
+    const r = devWithIncoming();
+    writeRecord(r, newRecord(r, "849-own", "dev"));
+    const rec = readRecord(r, "849-own")!;
+    const before = head(r);
+
+    const { made, landed } = fastForwardBeforeCommit(() =>
+      retriggerCommit(r, rec, "chore: retrigger"),
+    );
+
+    expect(lostFiles(r, landed)).toEqual([]);
+    expect(wrongWith(r, made, { landed, before, own: "" })).toEqual([]);
+    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
+  });
+
+  /**
+   * Run `act` with a `git` first on PATH that runs the shell command `theirs`
+   * just before a `git commit` of the run: before the first one, or before every
+   * one. `theirs` stands for a commit that holds no `index.lock` at that moment,
+   * as a plain `git commit` does while its pre-commit hook runs. `$REAL` is git.
+   */
+  function headMovesBeforeCommit<T>(theirs: string, act: () => T, every = false) {
+    const bin = tmp();
+    const moved = path.join(bin, "moved");
+    const real = spawnSync("sh", ["-c", "command -v git"], { encoding: "utf-8" }).stdout.trim();
+    fs.writeFileSync(
+      path.join(bin, "git"),
+      [
+        "#!/bin/sh",
+        `REAL="${real}"`,
+        'if [ "$1" = commit ]; then',
+        `  if ${every ? "true" : `[ ! -e "${moved}" ]`}; then`,
+        `    ( unset GIT_INDEX_FILE; ${theirs} ) || exit 99`,
+        `    echo x >> "${moved}"`,
+        "  fi",
+        "fi",
+        'exec "$REAL" "$@"',
+        "",
+      ].join("\n"),
+      { mode: 0o755 },
+    );
+    vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env.PATH ?? ""}`);
+    try {
+      const made = act();
+      const moves = fs.readFileSync(moved, "utf-8").trim().split("\n").length;
+      return { made, moves };
+    } finally {
+      vi.unstubAllEnvs();
+    }
+  }
+
+  /** Move dev to `incoming`, as the last step of somebody else's commit of z.txt does. */
+  const THEIR_COMMIT = '"$REAL" update-ref refs/heads/dev incoming HEAD';
+  /** An empty commit of somebody else's on top of HEAD. */
+  const COMMIT_ON_TOP =
+    '"$REAL" update-ref HEAD "$("$REAL" commit-tree "HEAD^{tree}" -p HEAD -m theirs)" HEAD';
+
+  /**
+   * devWithIncoming with a row dirty before the run and the run's row, so that
+   * the ledger commit goes through the temporary index, and the run's own set.
+   */
+  function runRowOnDev() {
+    const r = devWithIncoming();
+    add(r, ".bkit/issues.jsonl", row("foreign"));
+    writeRecord(r, newRecord(r, "849-own", "dev"));
+    add(r, ".bkit/issues.jsonl", row("run"));
+    const set = ownSet(r, readRecord(r, "849-own")!);
+    expect(set.ledgers.map((l) => l.path)).toEqual([".bkit/issues.jsonl"]);
+    return { r, set };
+  }
+
+  it("builds the rows commit again when somebody else's commit moves dev under the lock", () => {
+    const { r, set } = runRowOnDev();
+    put(r, "theirs-staged.txt", "s\n");
+    git(r, "add", "theirs-staged.txt");
+    const before = head(r);
+
+    const { made } = headMovesBeforeCommit(THEIR_COMMIT, () => commitOwnSet(r, set, "chore: rows"));
+
+    expect(made.ok).toBe(true);
+    expect(staged(r).split("\n")).toContain("theirs-staged.txt");
+    expect(git(r, "rev-parse", "HEAD~1")).toBe(git(r, "rev-parse", "incoming"));
+    expect(lostFiles(r, true)).toEqual([]);
+    expect(wrongWith(r, made, { landed: true, before, own: ".bkit/issues.jsonl" })).toEqual([]);
+    expect(git(r, "show", "HEAD:.bkit/issues.jsonl")).toBe(rowsInHead(made));
+    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
+  });
+
+  it("builds the re-trigger commit again when somebody else's commit moves dev under the lock", () => {
+    const r = devWithIncoming();
+    writeRecord(r, newRecord(r, "849-own", "dev"));
+    const rec = readRecord(r, "849-own")!;
+    const before = head(r);
+
+    const { made } = headMovesBeforeCommit(THEIR_COMMIT, () =>
+      retriggerCommit(r, rec, "chore: retrigger"),
+    );
+
+    expect(made.ok).toBe(true);
+    expect(git(r, "rev-parse", "HEAD~1")).toBe(git(r, "rev-parse", "incoming"));
+    expect(lostFiles(r, true)).toEqual([]);
+    expect(wrongWith(r, made, { landed: true, before, own: "" })).toEqual([]);
+    expect(readRecord(r, "849-own")!.commits).toEqual([head(r)]);
+    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
+  });
+
+  it("refuses and takes its commit back when dev moves on every attempt", () => {
+    const r = devWithIncoming();
+    const before = head(r);
+
+    const { made, moves } = headMovesBeforeCommit(
+      COMMIT_ON_TOP,
+      () => commitOwnSet(r, { plain: [], ledgers: [] }, "chore: retrigger", { allowEmpty: true }),
+      true,
+    );
+
+    expect(made).toEqual({ ok: false, error: expect.stringContaining("nothing committed") });
+    expect(moves).toBe(3);
+    // Only their commits are on dev.
+    expect(git(r, "log", "--format=%s", `${before}..HEAD`)).toBe("theirs\ntheirs\ntheirs");
+    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
+  });
+
+  it("keeps a commit made on top of a wrong one and says how to restore", () => {
+    const { r, set } = runRowOnDev();
+    const hook = path.join(r, ".git/hooks/post-commit");
+    fs.writeFileSync(hook, `#!/bin/sh\nREAL=git\nunset GIT_INDEX_FILE\n${COMMIT_ON_TOP}\n`, {
+      mode: 0o755,
+    });
+
+    const { made } = headMovesBeforeCommit(THEIR_COMMIT, () => commitOwnSet(r, set, "chore: rows"));
+
+    const theirs = git(r, "rev-parse", "incoming");
+    const ours = git(r, "rev-parse", "HEAD~1");
+    expect(git(r, "log", "-1", "--format=%s")).toBe("theirs");
+    expect(git(r, "rev-parse", "HEAD~2")).toBe(theirs);
+    expect(made).toEqual({ ok: false, error: expect.stringContaining(ours) });
+    expect(made).toEqual({ ok: false, error: expect.stringContaining(theirs) });
+    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
+  });
+
+  /**
+   * Write `MERGE_HEAD` for `incoming`, as somebody else's `git merge --no-ff` does
+   * when it cannot write the index.
+   */
+  const THEIR_MERGE =
+    '"$REAL" rev-parse incoming > .git/MERGE_HEAD && printf no-ff > .git/MERGE_MODE';
+
+  /** A refusal that names the merge to run again. */
+  const mergeAgain = (r: string) => ({
+    ok: false,
+    error: expect.stringMatching(
+      new RegExp(`run your merge of ${git(r, "rev-parse", "incoming")} again`),
+    ),
+  });
+
+  it("takes back a rows commit that a merge started after the check made a merge commit", () => {
+    const { r, set } = runRowOnDev();
+    const before = head(r);
+
+    const { made } = headMovesBeforeCommit(THEIR_MERGE, () => commitOwnSet(r, set, "chore: rows"));
+
+    expect(head(r)).toBe(before);
+    expect(made).toEqual(mergeAgain(r));
+    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
+  });
+
+  it("takes back a re-trigger commit that a merge started after the check made a merge commit", () => {
+    const r = devWithIncoming();
+    writeRecord(r, newRecord(r, "849-own", "dev"));
+    const rec = readRecord(r, "849-own")!;
+    const before = head(r);
+
+    const { made } = headMovesBeforeCommit(THEIR_MERGE, () =>
+      retriggerCommit(r, rec, "chore: retrigger"),
+    );
+
+    expect(head(r)).toBe(before);
+    expect(made).toEqual(mergeAgain(r));
+    expect(readRecord(r, "849-own")!.commits).toEqual([]);
+    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
+  });
+
+  it("takes back a commit for which git dropped HEAD from the parents of a merge", () => {
+    const { r, set } = runRowOnDev();
+    const before = head(r);
+    // Without `no-ff`, git drops a parent that is an ancestor of the merged commit.
+    const theirs = '"$REAL" rev-parse incoming > .git/MERGE_HEAD && : > .git/MERGE_MODE';
+
+    const { made } = headMovesBeforeCommit(theirs, () => commitOwnSet(r, set, "chore: rows"));
+
+    expect(head(r)).toBe(before);
+    expect(made).toEqual(mergeAgain(r));
+    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
+  });
+
+  it("says how to restore when a merge commit cannot be taken back", () => {
+    const { r, set } = runRowOnDev();
+    const hook = path.join(r, ".git/hooks/post-commit");
+    fs.writeFileSync(hook, `#!/bin/sh\nREAL=git\nunset GIT_INDEX_FILE\n${COMMIT_ON_TOP}\n`, {
+      mode: 0o755,
+    });
+
+    const { made } = headMovesBeforeCommit(THEIR_MERGE, () => commitOwnSet(r, set, "chore: rows"));
+
+    const theirs = git(r, "rev-parse", "incoming");
+    expect(git(r, "log", "-1", "--format=%s")).toBe("theirs");
+    expect(made).toEqual({
+      ok: false,
+      error: expect.stringContaining(`git checkout ${theirs} -- <path>`),
+    });
+    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
+  });
+
+  it("refuses a rows commit while a cherry-pick is in progress", () => {
+    const { r, set } = runRowOnDev();
+    git(r, "update-ref", "CHERRY_PICK_HEAD", "incoming");
+    const before = head(r);
+
+    const made = commitOwnSet(r, set, "chore: rows");
+
+    expect(made).toEqual({
+      ok: false,
+      error: expect.stringContaining("cherry-pick is in progress"),
+    });
+    expect(head(r)).toBe(before);
+    expect(git(r, "rev-parse", "CHERRY_PICK_HEAD")).toBe(git(r, "rev-parse", "incoming"));
+    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
+  });
+
+  it("refuses a rows commit while a merge is in progress", () => {
+    const { r, set } = runRowOnDev();
+    git(r, "merge", "-q", "--no-ff", "--no-commit", "incoming");
+    const before = head(r);
+
+    const made = commitOwnSet(r, set, "chore: rows");
+
+    expect(made).toEqual({ ok: false, error: expect.stringContaining("merge is in progress") });
+    expect(head(r)).toBe(before);
+    expect(git(r, "rev-parse", "MERGE_HEAD")).toBe(git(r, "rev-parse", "incoming"));
+    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
+  });
 });
 
 describe("bkit ledgers commit — a run in place on dev that shares its checkout", () => {
diff --git a/.bkit/core/engine/commands/workflow/ledgers.ts b/.bkit/core/engine/commands/workflow/ledgers.ts
index 84d24749a..2a1894509 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.ts
@@ -748,11 +748,208 @@ function restageLedger(top: string, rel: string): void {
   gitRaw(top, ["update-index", "--cacheinfo", `100644,${blob.stdout.trim()},${rel}`]);
 }
 
+/** How long, and how often, a commit waits for another git process to drop `index.lock`. */
+const INDEX_LOCK_WAIT_MS = 5_000;
+const INDEX_LOCK_RETRY_MS = 100;
+const INDEX_LOCK_SIGNALS = ["SIGHUP", "SIGINT", "SIGTERM"] as const;
+
+type IndexLock = { ok: true; release: () => void } | { ok: false; error: string };
+
+/**
+ * Create the checkout's own `index.lock`, so that no other git process (a merge,
+ * a fast-forward, a commit) moves this checkout until `release`. A lock somebody
+ * else holds is waited for a short time and never removed. A hangup, interrupt or
+ * terminate signal removes this lock before it ends the process.
+ */
+function lockIndex(top: string): IndexLock {
+  const res = gitRaw(top, ["rev-parse", "--git-path", "index.lock"]);
+  if (res.status !== 0) return { ok: false, error: `'git rev-parse' failed: ${res.stderr}` };
+  const file = path.resolve(top, res.stdout.trim());
+  let held = false;
+  const drop = () => {
+    if (held) fs.rmSync(file, { force: true });
+    held = false;
+  };
+  const unlisten = () => {
+    for (const sig of INDEX_LOCK_SIGNALS) process.removeListener(sig, onSignal);
+  };
+  const onSignal = (sig: NodeJS.Signals) => {
+    drop();
+    unlisten();
+    // With no other listener, the signal ends the process as it would have.
+    if (process.listenerCount(sig) === 0) process.kill(process.pid, sig);
+  };
+  // A signal that arrives while git runs is delivered on a later turn of the
+  // event loop, so the listeners stay until that turn has passed.
+  const release = () => {
+    drop();
+    setImmediate(() => setImmediate(unlisten));
+  };
+  for (const sig of INDEX_LOCK_SIGNALS) process.on(sig, onSignal);
+  const until = Date.now() + INDEX_LOCK_WAIT_MS;
+  for (;;) {
+    try {
+      fs.closeSync(fs.openSync(file, "wx"));
+      held = true;
+      return { ok: true, release };
+    } catch (err) {
+      const busy = err instanceof Error && "code" in err && err.code === "EEXIST";
+      if (!busy || Date.now() >= until) {
+        release();
+        const why = busy
+          ? `another git process holds ${file} — nothing committed; let it finish, then re-run (if no git process is running, delete the file yourself)`
+          : `could not create ${file}: ${err instanceof Error ? err.message : String(err)}`;
+        return { ok: false, error: why };
+      }
+      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, INDEX_LOCK_RETRY_MS);
+    }
+  }
+}
+
+/** How many times a commit is built while other commits keep moving HEAD under it. */
+const OWN_COMMIT_ATTEMPTS = 3;
+
+/** The commit `rev` names, or null when there is none. */
+function commitAt(top: string, rev: string): string | null {
+  const res = gitRaw(top, ["rev-parse", "-q", "--verify", `${rev}^{commit}`]);
+  return res.status === 0 ? res.stdout.trim() : null;
+}
+
+/** The parents of commit `sha`, in order. */
+function parentsOf(top: string, sha: string): string[] {
+  return gitRaw(top, ["rev-list", "--parents", "-n", "1", sha]).stdout.trim().split(" ").slice(1);
+}
+
+/**
+ * What HEAD named before it moved to `sha`, from the reflog of its branch (or of a
+ * detached HEAD); null when the reflog does not tell.
+ */
+function headBefore(top: string, sha: string): string | null {
+  const ref = gitRaw(top, ["symbolic-ref", "-q", "HEAD"]).stdout.trim() || "HEAD";
+  return commitAt(top, `${ref}@{0}`) === sha ? commitAt(top, `${ref}@{1}`) : null;
+}
+
+/**
+ * Commit through the temporary index in `env`: HEAD, plus the plain files named in
+ * `list` and the ledger texts of `set`. The caller holds the checkout's
+ * `index.lock`. Neither a `git commit` that already wrote its index nor a
+ * `MERGE_HEAD` needs that lock, so the finished commit must have the commit that
+ * was read as its only parent. Otherwise it is taken back by compare-and-swap,
+ * then built again, or refused when a merge added a parent.
+ * `sha` is the run's commit when git committed, else empty.
+ */
+function commitFromHead(
+  top: string,
+  set: OwnSet,
+  list: string,
+  env: NodeJS.ProcessEnv,
+  tail: string[],
+  o: { allowEmpty?: boolean; skipIfEmpty?: boolean },
+): { made: GitResult; sha: string } | OwnCommit {
+  for (let attempt = 1; attempt <= OWN_COMMIT_ATTEMPTS; attempt++) {
+    // git would give this commit a merge's parent or a cherry-pick's author, and
+    // drop that state.
+    const busy = [
+      ["MERGE_HEAD", "merge"],
+      ["CHERRY_PICK_HEAD", "cherry-pick"],
+    ].find(([ref]) => commitAt(top, ref!) !== null);
+    if (busy !== undefined) {
+      return {
+        ok: false,
+        error: `a ${busy[1]} is in progress in this checkout — nothing committed; finish or abort it, then re-run`,
+      };
+    }
+    const base = commitAt(top, "HEAD");
+    const read = gitRaw(top, ["read-tree", base ?? "--empty"], env);
+    if (read.status !== 0) return { ok: false, error: `'git read-tree' failed: ${read.stderr}` };
+    if (set.plain.length > 0) {
+      const add = gitRaw(top, ["add", `--pathspec-from-file=${list}`, "--pathspec-file-nul"], env);
+      if (add.status !== 0) return { ok: false, error: `'git add' failed: ${add.stderr}` };
+    }
+    for (const l of set.ledgers) {
+      // `ownSet` built the text on the HEAD of its own time; HEAD may have moved since.
+      const onBase = base === null ? null : gitRaw(top, ["show", `${base}:${l.path}`]);
+      if (onBase?.status === 0 && !l.text.startsWith(onBase.stdout)) {
+        return {
+          ok: false,
+          error: `${l.path} changed on HEAD after the run's rows were read — nothing committed; re-run`,
+        };
+      }
+      const blob = gitRaw(top, ["hash-object", "-w", "--stdin"], env, l.text);
+      const upd = gitRaw(
+        top,
+        ["update-index", "--add", "--cacheinfo", `100644,${blob.stdout.trim()},${l.path}`],
+        env,
+      );
+      if (blob.status !== 0 || upd.status !== 0) {
+        return { ok: false, error: `'git update-index' failed: ${upd.stderr || blob.stderr}` };
+      }
+    }
+    if (o.skipIfEmpty === true && gitRaw(top, ["diff", "--cached", "--quiet"], env).status === 0)
+      return { ok: true, sha: null };
+    const made = gitRaw(
+      top,
+      ["commit", ...(o.allowEmpty === true ? ["--allow-empty"] : []), ...tail],
+      env,
+    );
+    if (made.status !== 0) return { made, sha: "" };
+    // HEAD may already hold a later commit, so take the run's own from git's summary line.
+    const summary = /^\[.*? ([0-9a-f]{4,64})\] /m.exec(made.stdout)?.[1];
+    const sha = summary === undefined ? null : commitAt(top, summary);
+    if (sha === null) {
+      return {
+        ok: false,
+        error: `git committed, but its output names no commit, so its parent is unchecked — see 'git log': ${made.stdout.trim()}`,
+      };
+    }
+    const parents = parentsOf(top, sha);
+    if (parents.join(" ") === (base ?? "")) return { made, sha };
+    // git drops the old HEAD from a merge's parents when it is an ancestor of the merged commit.
+    const was = headBefore(top, sha) ?? parents[0] ?? null;
+    const merged = parents.filter((p) => p !== was);
+    const undo = gitRaw(
+      top,
+      was === null
+        ? ["update-ref", "-d", "HEAD", sha]
+        : ["update-ref", "-m", "bkit: take back a commit with wrong parents", "HEAD", was, sha],
+    );
+    if (undo.status !== 0) {
+      const kept = `it could not be taken back (${undo.stderr}) and nothing else was changed`;
+      return {
+        ok: false,
+        error:
+          merged.length > 0
+            ? `commit ${sha} is a merge commit without the files of ${merged.join(" and ")}, so git counts them as merged; ${kept} — ${merged
+                .map(
+                  (m) =>
+                    `list what is missing with 'git diff --stat ${was ?? ""}...${m}' and restore it with 'git checkout ${m} -- <path>'`,
+                )
+                .join("; ")}`
+            : `commit ${sha} was built from ${base ?? "no commit"}, but git put it on ${was ?? "no commit"}, so it may delete files that commit holds; ${kept} — list what it changed with 'git diff --stat ${was ?? ""} ${sha}' and restore what it removed with 'git checkout ${was ?? ""} -- <path>'`,
+      };
+    }
+    // git removed MERGE_HEAD with the commit, so only its owner can start the merge again.
+    if (merged.length > 0) {
+      return {
+        ok: false,
+        error: `a merge started while the commit was being made and turned it into a merge commit without the merged files — it was taken back, nothing committed; run your merge of ${merged.join(" and ")} again, then re-run`,
+      };
+    }
+  }
+  return {
+    ok: false,
+    error: `HEAD moved ${OWN_COMMIT_ATTEMPTS} times while the commit was being made — nothing committed; let the other commits finish, then re-run`,
+  };
+}
+
 /**
  * Commit `set` and nothing else: foreign index entries stay staged and foreign
- * files stay out. Plain files go through a pathspec commit; ledger rows, or an
- * empty set, go through a temporary index read from HEAD. With `skipIfEmpty`, no
- * change against HEAD makes no commit (`sha` null). The caller records the SHA.
+ * files stay out. Plain files go through a pathspec commit, for which git itself
+ * holds this checkout's `index.lock`; ledger rows, or an empty set, go through a
+ * temporary index read from HEAD while the lock is held here. A commit whose only
+ * parent is not the commit its files were read from is taken back, or reported
+ * when git refuses that. With `skipIfEmpty`, no change against HEAD makes no commit
+ * (`sha` null). The caller records the SHA.
  */
 export function commitOwnSet(
   cwd: string,
@@ -778,6 +975,7 @@ export function commitOwnSet(
     );
     const tail = ["-m", message];
     let made: GitResult;
+    let sha: string | null = null;
     if (set.ledgers.length === 0 && set.plain.length > 0) {
       const add = gitRaw(top, ["add", `--pathspec-from-file=${list}`, "--pathspec-file-nul"]);
       if (add.status !== 0) return { ok: false, error: `'git add' failed: ${add.stderr}` };
@@ -794,38 +992,18 @@ export function commitOwnSet(
         ...tail,
       ]);
     } else {
-      const env = { GIT_INDEX_FILE: path.join(tmp, "index") };
-      if (gitRaw(top, ["rev-parse", "-q", "--verify", "HEAD"]).status === 0) {
-        const read = gitRaw(top, ["read-tree", "HEAD"], env);
-        if (read.status !== 0)
-          return { ok: false, error: `'git read-tree' failed: ${read.stderr}` };
-      }
-      if (set.plain.length > 0) {
-        const add = gitRaw(
-          top,
-          ["add", `--pathspec-from-file=${list}`, "--pathspec-file-nul"],
-          env,
-        );
-        if (add.status !== 0) return { ok: false, error: `'git add' failed: ${add.stderr}` };
+      // git takes this lock itself for a pathspec commit; a temporary index needs it taken here.
+      const lock = lockIndex(top);
+      if (!lock.ok) return lock;
+      let from: ReturnType<typeof commitFromHead>;
+      try {
+        const env = { GIT_INDEX_FILE: path.join(tmp, "index") };
+        from = commitFromHead(top, set, list, env, tail, o);
+      } finally {
+        lock.release();
       }
-      for (const l of set.ledgers) {
-        const blob = gitRaw(top, ["hash-object", "-w", "--stdin"], env, l.text);
-        const upd = gitRaw(
-          top,
-          ["update-index", "--add", "--cacheinfo", `100644,${blob.stdout.trim()},${l.path}`],
-          env,
-        );
-        if (blob.status !== 0 || upd.status !== 0) {
-          return { ok: false, error: `'git update-index' failed: ${upd.stderr || blob.stderr}` };
-        }
-      }
-      if (o.skipIfEmpty === true && gitRaw(top, ["diff", "--cached", "--quiet"], env).status === 0)
-        return { ok: true, sha: null };
-      made = gitRaw(
-        top,
-        ["commit", ...(o.allowEmpty === true ? ["--allow-empty"] : []), ...tail],
-        env,
-      );
+      if ("ok" in from) return from;
+      ({ made, sha } = from);
       if (made.status === 0 && all.length > 0) {
         // The real index still holds the pre-commit entries; bring the run's own
         // (unstaged-by-anyone-else) paths level with the new HEAD.
@@ -846,7 +1024,7 @@ export function commitOwnSet(
         gitRaw(top, ["reset", "-q", `--pathspec-from-file=${list}`, "--pathspec-file-nul"]);
       return { ok: false, error: made.stderr || made.stdout.trim() };
     }
-    return { ok: true, sha: gitRaw(top, ["rev-parse", "HEAD"]).stdout.trim() };
+    return { ok: true, sha: sha ?? gitRaw(top, ["rev-parse", "HEAD"]).stdout.trim() };
   } finally {
     fs.rmSync(tmp, { recursive: true, force: true });
   }
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 21fe77947..2eece9848 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -5372,6 +5372,88 @@ describe("bkit workflows close --final-return", () => {
     expect(order[1]).toBeLessThan(order[2]!);
   });
 
+  it("a debug run in place on dev leaves the localDev report to its push", async () => {
+    const cwd = repo();
+    write(
+      cwd,
+      `${REL}/status.jsonl`,
+      jsonl([{ type: "workflow-started", workflow: "debug", at: new Date().toISOString() }]),
+    );
+    git(cwd, "add", "-A");
+    git(cwd, "commit", "-qm", "start");
+    const remote = fs.realpathSync(
+      fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-remote-")),
+    );
+    const bin = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-git-")));
+    dirs.push(remote, bin);
+    git(remote, "init", "-q", "--bare");
+    git(cwd, "remote", "set-url", "origin", remote);
+    git(cwd, "push", "-q", "origin", "dev");
+    write(cwd, "out/build-summary.md", "# Build Summary\n\nAll green.\n");
+    writeRecord(cwd, newRecord(cwd, FID, "dev"));
+    write(cwd, "fix.txt", "fixed\n");
+    git(cwd, "add", "fix.txt");
+    git(cwd, "commit", "-qm", "fix: the run's commit");
+    appendRecordCommit(cwd, FID, git(cwd, "rev-parse", "HEAD"));
+    write(cwd, `${REL}/verify-1.md`, "Verdict: PASS\n");
+    vi.stubEnv("BKIT_RUNTIME", "LOCAL");
+
+    // A `git` first on PATH that records each call of the close.
+    const calls = path.join(bin, "calls");
+    const real = spawnSync("sh", ["-c", "command -v git"], { encoding: "utf-8" }).stdout.trim();
+    fs.writeFileSync(
+      path.join(bin, "git"),
+      `#!/bin/sh\necho "$@" >> "${calls}"\nexec "${real}" "$@"\n`,
+      { mode: 0o755 },
+    );
+    const savedPath = String(process.env.PATH);
+    vi.stubEnv("PATH", `${bin}${path.delimiter}${savedPath}`);
+    const closed = await run(
+      cwd,
+      wf(
+        "close",
+        "debug",
+        "--message=chore(12-export-csv): close-workflow",
+        "--final-return",
+        "--summary-file=out/build-summary.md",
+      ),
+    );
+    vi.stubEnv("PATH", savedPath);
+
+    expect(closed.code, closed.err).toBe(0);
+    expect(closed.json).toHaveProperty("localDev", null);
+    expect(closed.json.finalReturn).not.toContain("Local dev:");
+    const gitCalls = fs.readFileSync(calls, "utf-8").split("\n");
+    expect(gitCalls.filter((c) => /(^| )fetch( |$)/.test(c))).toEqual([]);
+
+    const pushed = await run(cwd, ["branches", "push", "--mode=dev"]);
+
+    expect(pushed.code, pushed.err).toBe(0);
+    const tip = git(remote, "rev-parse", "dev");
+    expect(git(cwd, "rev-parse", "dev")).toBe(tip);
+    expect(pushed.json.localDev).toMatchObject({ state: "equal", to: tip });
+  });
+
+  it.each(["build", "debug"] as const)(
+    "a %s close on a feature branch keeps its localDev line beside a left-over dev record",
+    async (workflow) => {
+      const { cwd, remote } = behindDev(workflow);
+      writeRecord(cwd, newRecord(cwd, FID, "dev"));
+      git(cwd, "switch", "-q", "-c", "feat/12-export-csv");
+
+      const r = await run(
+        cwd,
+        wf("close", workflow, "--final-return", "--summary-file=out/build-summary.md"),
+      );
+
+      expect(r.code, r.err).toBe(0);
+      const tip = git(remote, "rev-parse", "dev");
+      expect(r.json.localDev).toMatchObject({ state: "fast-forwarded", to: tip });
+      expect(r.json.finalReturn).toContain(`Local dev: synced to origin/dev (${tip.slice(0, 7)})`);
+      expect(git(cwd, "rev-parse", "dev")).toBe(tip);
+    },
+  );
+
   it("a held local-only build close skips syncLocalDev and emits localDev null", async () => {
     for (const flag of ["--publish=false", "--ending=held"]) {
       const { cwd } = behindDev("build");
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 48b510950..224d83774 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -3713,14 +3713,16 @@ function finalReturnText(
 
 /**
  * A published build / debug close reads local dev against origin/dev again. Other
- * closes, and a held local-only build, push and fetch nothing: null.
+ * closes, and a held local-only build, push and fetch nothing: null. So does a run
+ * in place on dev, whose own `branches push --mode=dev` reports after the close.
  */
 async function closeLocalDev(ctx: RunContext, input: CloseInput): Promise<LocalDevSync | null> {
   const workflow = workflowName(input.workflow);
   if (workflow !== "build" && workflow !== "debug") return null;
   if (input.publish === false || input.ending === "held") return null;
-  const root = repoRoot(ctx.cwd);
-  const recorded = readStatusRows(whereInTree(ctx.cwd, input).status)
+  const { root, tree, status } = whereInTree(ctx.cwd, input);
+  if (activeRecord(tree, input.fid)?.branch === DEV) return null;
+  const recorded = readStatusRows(status)
     .filter((r) => r.type === "runtime-resolved" && r.workflow === workflow)
     .at(-1)?.runtimeDevPushes;
   // With no row, this must answer as `runtime detect` does for `runtimeDevPushes`.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
index 412e25b33..01d9047c8 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
@@ -783,9 +783,9 @@ Clear `SENSITIVE_APPROVED` on entry.
      ```bash
      "{BKIT}" branches push --mode=dev --require-ci --fid={FID}
      ```
+     Hold a non-null `localDev.line` as `LOCAL_DEV_LINE`.
      Route:
      - **If** exit 81 → end turn, re-run this block.
-     - **If** exit 0 → hold `localDev.line` as `LOCAL_DEV_LINE`.
      - **If** exit 0 **and** `skipped` null → hold `sha` as `DEV_SHA` (never the local HEAD); `BRANCH` = `dev` → `{CLOSE_PARENT}` = `{DEV_SHA}`; `DEV_PUSHED` = true.
      - **If** exit 0 **and** `skipped` = `no-run-commits` → narrate `[bkit-debug] dev push: every run commit is already on origin/dev; nothing pushed, no CI run to gate` → `DEV_PUSHED` = false. With a saved CI selection and no held pushed SHA, take **Failure Path** with the missing verification reference.
      - **If** exit 8 (push failed or refused), exit 10 (fetch failed), exit 11 (replay conflict, the conflicting paths printed) or exit 20 (the run's record is gone, nothing pushed) → **Failure Path**.
diff --git a/.bkit/core/workflows/bkit-debug.md b/.bkit/core/workflows/bkit-debug.md
index 66283cbf9..b1a4fe64f 100644
--- a/.bkit/core/workflows/bkit-debug.md
+++ b/.bkit/core/workflows/bkit-debug.md
@@ -893,9 +893,9 @@ Clear `SENSITIVE_APPROVED` on entry.
      ```bash
      "{BKIT}" branches push --mode=dev --require-ci --fid={FID}
      ```
+     Hold a non-null `localDev.line` as `LOCAL_DEV_LINE`.
      Route:
      - **If** exit 81 → end turn, re-run this block.
-     - **If** exit 0 → hold `localDev.line` as `LOCAL_DEV_LINE`.
      - **If** exit 0 **and** `skipped` null → hold `sha` as `DEV_SHA` (never the local HEAD); `BRANCH` = `dev` → `{CLOSE_PARENT}` = `{DEV_SHA}`; `DEV_PUSHED` = true.
      - **If** exit 0 **and** `skipped` = `no-run-commits` → narrate `[bkit-debug] dev push: every run commit is already on origin/dev; nothing pushed, no CI run to gate` → `DEV_PUSHED` = false. With a saved CI selection and no held pushed SHA, take **Failure Path** with the missing verification reference.
      - **If** exit 8 (push failed or refused), exit 10 (fetch failed), exit 11 (replay conflict, the conflicting paths printed) or exit 20 (the run's record is gone, nothing pushed) → **Failure Path**.
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 1ea12e50d..cf3245849 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -36,3 +36,9 @@
 {"schema":3,"ts":1798624662748,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":32,"lastConfirmed":1798624662748}
 {"schema":3,"ts":1798625116885,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":33,"lastConfirmed":1798625116885}
 {"schema":3,"ts":1798626474709,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":34,"lastConfirmed":1798626474709}
+{"schema":3,"ts":1798626997815,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":35,"lastConfirmed":1798626997815}
+{"schema":3,"ts":1798629630584,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":36,"lastConfirmed":1798629630584}
+{"schema":3,"ts":1798630084887,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":37,"lastConfirmed":1798630084887}
+{"schema":3,"ts":1798631418430,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":38,"lastConfirmed":1798631418430}
+{"schema":3,"ts":1798632162979,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":39,"lastConfirmed":1798632162979}
+{"schema":3,"ts":1798633541733,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":40,"lastConfirmed":1798633541733}
diff --git a/.bkit/version b/.bkit/version
index 6cb24ea31..03086e62b 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -13,7 +13,7 @@
     ".opencode/opencode.json": "f88f7d9b018d44d34d4f86952dd1db6a048f576a3a1a4e34ea88ab320f8e116f",
     ".claude/commands/bkit-auto.md": "ef687d8f108136c52104dcc51fca5138dcd0beda7d14acdc0a72b29c49fe75a3",
     ".claude/commands/bkit-build.md": "1697d7812e8465615503caed20beccb4ad8ebea8cfca87c71333533605082a7f",
-    ".claude/commands/bkit-debug.md": "28f8ac81cf81cdbfbd3427f917d8f7c04de628558a2ea5c95d2960d57c16fc0f",
+    ".claude/commands/bkit-debug.md": "a434f16d5df0e2cb6ac19351566857355e137a151a5d9c4a1564b5b7098a6962",
     ".claude/commands/bkit-design.md": "9978dff121e4c9b726474a45e91cb1daee677ef62a65f2c8d95ddcb83e621426",
     ".claude/commands/bkit-plan.md": "82c002baeb1c9a365ccf40de0528e6c9bac5c254a5c9fb29cf1d8b3eeb4e3002",
     ".claude/commands/bkit-ship.md": "e523aca571ca591917ddae0951062dd1fa0c8f3ec35975fbb736cd0bbc70f40c",
@@ -45,7 +45,7 @@
     ".claude/agents/bkit-utility-update-documentation.md": "504d4981a2aa36e2da5028045cf67cd33ca12c06a7209cdfea1ae408fa25c24e",
     ".cursor/commands/bkit-auto.md": "3ca714babcce31ee28148f8346ad45357dc87064e3aa440398a6281a6e87f876",
     ".cursor/commands/bkit-build.md": "bd58fba35d866cd14a77e5dfa46f6920e83f6ee5c49563741eb060c47ea7722b",
-    ".cursor/commands/bkit-debug.md": "6d204db3348faefdeaf09e440b16ba015a88951edf52509ce3d24321bf1d4103",
+    ".cursor/commands/bkit-debug.md": "5a88cdfdd5e105586d2e1412602e995ebd4118228558164019d1128464f53a99",
     ".cursor/commands/bkit-design.md": "048b09f979a3fde97c48609067f7d88971642cb0cdd3050ac645f34ec73674a0",
     ".cursor/commands/bkit-plan.md": "3f15994fd8858e7b17472eb95facecaa4b471fd5d1f2c08fccbeff8884f9d0f9",
     ".cursor/commands/bkit-ship.md": "ec02a837308aaf9b8f0704fbcdcfa63f37e08ae80eb35752383f5ffdebeea298",
@@ -103,7 +103,7 @@
     ".opencode/agents/bkit-utility-update-documentation.md": "c65ee616c339011a0d05548f418ef3985cae741dac24408dff9ff7b4e048ff05",
     ".opencode/commands/bkit-auto.md": "ae41bd1b3f901ba94dee36e75cecc47411dea947f82b9f2ff8f3ead373630be9",
     ".opencode/commands/bkit-build.md": "b40770eac99ba48d65fe3df37fe1c0fbd5de115f8b2c80bf444ee4c9e379668e",
-    ".opencode/commands/bkit-debug.md": "9c7542cbed653b8cf1eb984e087dd11706a936210b98669c9f569ea81b8a9a85",
+    ".opencode/commands/bkit-debug.md": "11ad0d16b341385a6dd01a3ca50bc76738085cdf8e0bf692b4f98da834e5ac75",
     ".opencode/commands/bkit-design.md": "3cd6006d4b1d8ecf89e876e2f0083b11e02ef0818ca83fc6f1b43916df7f2dd0",
     ".opencode/commands/bkit-plan.md": "54c2b44ab0fea00bfa60dc80e45d68c9688f1acb3246a6e862a87589a5457298",
     ".opencode/commands/bkit-ship.md": "b5e505c9f316b42207b180acc9755ae4be24313fdc99ad3fb2a0e508b5ac7ca9",
diff --git a/.claude/commands/bkit-debug.md b/.claude/commands/bkit-debug.md
index cf0dbf0bf..cce3fc937 100644
--- a/.claude/commands/bkit-debug.md
+++ b/.claude/commands/bkit-debug.md
@@ -836,9 +836,9 @@ Clear `SENSITIVE_APPROVED` on entry.
      ```bash
      "{BKIT}" branches push --mode=dev --require-ci --fid={FID}
      ```
+     Hold a non-null `localDev.line` as `LOCAL_DEV_LINE`.
      Route:
      - **If** exit 81 → end turn, re-run this block.
-     - **If** exit 0 → hold `localDev.line` as `LOCAL_DEV_LINE`.
      - **If** exit 0 **and** `skipped` null → hold `sha` as `DEV_SHA` (never the local HEAD); `BRANCH` = `dev` → `{CLOSE_PARENT}` = `{DEV_SHA}`; `DEV_PUSHED` = true.
      - **If** exit 0 **and** `skipped` = `no-run-commits` → narrate `[bkit-debug] dev push: every run commit is already on origin/dev; nothing pushed, no CI run to gate` → `DEV_PUSHED` = false. With a saved CI selection and no held pushed SHA, take **Failure Path** with the missing verification reference.
      - **If** exit 8 (push failed or refused), exit 10 (fetch failed), exit 11 (replay conflict, the conflicting paths printed) or exit 20 (the run's record is gone, nothing pushed) → **Failure Path**.
diff --git a/.cursor/commands/bkit-debug.md b/.cursor/commands/bkit-debug.md
index 879c0ea0f..81e76012b 100644
--- a/.cursor/commands/bkit-debug.md
+++ b/.cursor/commands/bkit-debug.md
@@ -835,9 +835,9 @@ Clear `SENSITIVE_APPROVED` on entry.
      ```bash
      "{BKIT}" branches push --mode=dev --require-ci --fid={FID}
      ```
+     Hold a non-null `localDev.line` as `LOCAL_DEV_LINE`.
      Route:
      - **If** exit 81 → end turn, re-run this block.
-     - **If** exit 0 → hold `localDev.line` as `LOCAL_DEV_LINE`.
      - **If** exit 0 **and** `skipped` null → hold `sha` as `DEV_SHA` (never the local HEAD); `BRANCH` = `dev` → `{CLOSE_PARENT}` = `{DEV_SHA}`; `DEV_PUSHED` = true.
      - **If** exit 0 **and** `skipped` = `no-run-commits` → narrate `[bkit-debug] dev push: every run commit is already on origin/dev; nothing pushed, no CI run to gate` → `DEV_PUSHED` = false. With a saved CI selection and no held pushed SHA, take **Failure Path** with the missing verification reference.
      - **If** exit 8 (push failed or refused), exit 10 (fetch failed), exit 11 (replay conflict, the conflicting paths printed) or exit 20 (the run's record is gone, nothing pushed) → **Failure Path**.
diff --git a/.opencode/commands/bkit-debug.md b/.opencode/commands/bkit-debug.md
index a1322c697..de0d05de2 100644
--- a/.opencode/commands/bkit-debug.md
+++ b/.opencode/commands/bkit-debug.md
@@ -839,9 +839,9 @@ Clear `SENSITIVE_APPROVED` on entry.
      ```bash
      "{BKIT}" branches push --mode=dev --require-ci --fid={FID}
      ```
+     Hold a non-null `localDev.line` as `LOCAL_DEV_LINE`.
      Route:
      - **If** exit 81 → end turn, re-run this block.
-     - **If** exit 0 → hold `localDev.line` as `LOCAL_DEV_LINE`.
      - **If** exit 0 **and** `skipped` null → hold `sha` as `DEV_SHA` (never the local HEAD); `BRANCH` = `dev` → `{CLOSE_PARENT}` = `{DEV_SHA}`; `DEV_PUSHED` = true.
      - **If** exit 0 **and** `skipped` = `no-run-commits` → narrate `[bkit-debug] dev push: every run commit is already on origin/dev; nothing pushed, no CI run to gate` → `DEV_PUSHED` = false. With a saved CI selection and no held pushed SHA, take **Failure Path** with the missing verification reference.
      - **If** exit 8 (push failed or refused), exit 10 (fetch failed), exit 11 (replay conflict, the conflicting paths printed) or exit 20 (the run's record is gone, nothing pushed) → **Failure Path**.
diff --git a/dist/commands/workflow/ledgers.js b/dist/commands/workflow/ledgers.js
index d70e8916d..8e008072e 100644
--- a/dist/commands/workflow/ledgers.js
+++ b/dist/commands/workflow/ledgers.js
@@ -564,11 +564,187 @@ function restageLedger(top, rel) {
         return;
     gitRaw(top, ["update-index", "--cacheinfo", `100644,${blob.stdout.trim()},${rel}`]);
 }
+/** How long, and how often, a commit waits for another git process to drop `index.lock`. */
+const INDEX_LOCK_WAIT_MS = 5_000;
+const INDEX_LOCK_RETRY_MS = 100;
+const INDEX_LOCK_SIGNALS = ["SIGHUP", "SIGINT", "SIGTERM"];
+/**
+ * Create the checkout's own `index.lock`, so that no other git process (a merge,
+ * a fast-forward, a commit) moves this checkout until `release`. A lock somebody
+ * else holds is waited for a short time and never removed. A hangup, interrupt or
+ * terminate signal removes this lock before it ends the process.
+ */
+function lockIndex(top) {
+    const res = gitRaw(top, ["rev-parse", "--git-path", "index.lock"]);
+    if (res.status !== 0)
+        return { ok: false, error: `'git rev-parse' failed: ${res.stderr}` };
+    const file = path.resolve(top, res.stdout.trim());
+    let held = false;
+    const drop = () => {
+        if (held)
+            fs.rmSync(file, { force: true });
+        held = false;
+    };
+    const unlisten = () => {
+        for (const sig of INDEX_LOCK_SIGNALS)
+            process.removeListener(sig, onSignal);
+    };
+    const onSignal = (sig) => {
+        drop();
+        unlisten();
+        // With no other listener, the signal ends the process as it would have.
+        if (process.listenerCount(sig) === 0)
+            process.kill(process.pid, sig);
+    };
+    // A signal that arrives while git runs is delivered on a later turn of the
+    // event loop, so the listeners stay until that turn has passed.
+    const release = () => {
+        drop();
+        setImmediate(() => setImmediate(unlisten));
+    };
+    for (const sig of INDEX_LOCK_SIGNALS)
+        process.on(sig, onSignal);
+    const until = Date.now() + INDEX_LOCK_WAIT_MS;
+    for (;;) {
+        try {
+            fs.closeSync(fs.openSync(file, "wx"));
+            held = true;
+            return { ok: true, release };
+        }
+        catch (err) {
+            const busy = err instanceof Error && "code" in err && err.code === "EEXIST";
+            if (!busy || Date.now() >= until) {
+                release();
+                const why = busy
+                    ? `another git process holds ${file} — nothing committed; let it finish, then re-run (if no git process is running, delete the file yourself)`
+                    : `could not create ${file}: ${err instanceof Error ? err.message : String(err)}`;
+                return { ok: false, error: why };
+            }
+            Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, INDEX_LOCK_RETRY_MS);
+        }
+    }
+}
+/** How many times a commit is built while other commits keep moving HEAD under it. */
+const OWN_COMMIT_ATTEMPTS = 3;
+/** The commit `rev` names, or null when there is none. */
+function commitAt(top, rev) {
+    const res = gitRaw(top, ["rev-parse", "-q", "--verify", `${rev}^{commit}`]);
+    return res.status === 0 ? res.stdout.trim() : null;
+}
+/** The parents of commit `sha`, in order. */
+function parentsOf(top, sha) {
+    return gitRaw(top, ["rev-list", "--parents", "-n", "1", sha]).stdout.trim().split(" ").slice(1);
+}
+/**
+ * What HEAD named before it moved to `sha`, from the reflog of its branch (or of a
+ * detached HEAD); null when the reflog does not tell.
+ */
+function headBefore(top, sha) {
+    const ref = gitRaw(top, ["symbolic-ref", "-q", "HEAD"]).stdout.trim() || "HEAD";
+    return commitAt(top, `${ref}@{0}`) === sha ? commitAt(top, `${ref}@{1}`) : null;
+}
+/**
+ * Commit through the temporary index in `env`: HEAD, plus the plain files named in
+ * `list` and the ledger texts of `set`. The caller holds the checkout's
+ * `index.lock`. Neither a `git commit` that already wrote its index nor a
+ * `MERGE_HEAD` needs that lock, so the finished commit must have the commit that
+ * was read as its only parent. Otherwise it is taken back by compare-and-swap,
+ * then built again, or refused when a merge added a parent.
+ * `sha` is the run's commit when git committed, else empty.
+ */
+function commitFromHead(top, set, list, env, tail, o) {
+    for (let attempt = 1; attempt <= OWN_COMMIT_ATTEMPTS; attempt++) {
+        // git would give this commit a merge's parent or a cherry-pick's author, and
+        // drop that state.
+        const busy = [
+            ["MERGE_HEAD", "merge"],
+            ["CHERRY_PICK_HEAD", "cherry-pick"],
+        ].find(([ref]) => commitAt(top, ref) !== null);
+        if (busy !== undefined) {
+            return {
+                ok: false,
+                error: `a ${busy[1]} is in progress in this checkout — nothing committed; finish or abort it, then re-run`,
+            };
+        }
+        const base = commitAt(top, "HEAD");
+        const read = gitRaw(top, ["read-tree", base ?? "--empty"], env);
+        if (read.status !== 0)
+            return { ok: false, error: `'git read-tree' failed: ${read.stderr}` };
+        if (set.plain.length > 0) {
+            const add = gitRaw(top, ["add", `--pathspec-from-file=${list}`, "--pathspec-file-nul"], env);
+            if (add.status !== 0)
+                return { ok: false, error: `'git add' failed: ${add.stderr}` };
+        }
+        for (const l of set.ledgers) {
+            // `ownSet` built the text on the HEAD of its own time; HEAD may have moved since.
+            const onBase = base === null ? null : gitRaw(top, ["show", `${base}:${l.path}`]);
+            if (onBase?.status === 0 && !l.text.startsWith(onBase.stdout)) {
+                return {
+                    ok: false,
+                    error: `${l.path} changed on HEAD after the run's rows were read — nothing committed; re-run`,
+                };
+            }
+            const blob = gitRaw(top, ["hash-object", "-w", "--stdin"], env, l.text);
+            const upd = gitRaw(top, ["update-index", "--add", "--cacheinfo", `100644,${blob.stdout.trim()},${l.path}`], env);
+            if (blob.status !== 0 || upd.status !== 0) {
+                return { ok: false, error: `'git update-index' failed: ${upd.stderr || blob.stderr}` };
+            }
+        }
+        if (o.skipIfEmpty === true && gitRaw(top, ["diff", "--cached", "--quiet"], env).status === 0)
+            return { ok: true, sha: null };
+        const made = gitRaw(top, ["commit", ...(o.allowEmpty === true ? ["--allow-empty"] : []), ...tail], env);
+        if (made.status !== 0)
+            return { made, sha: "" };
+        // HEAD may already hold a later commit, so take the run's own from git's summary line.
+        const summary = /^\[.*? ([0-9a-f]{4,64})\] /m.exec(made.stdout)?.[1];
+        const sha = summary === undefined ? null : commitAt(top, summary);
+        if (sha === null) {
+            return {
+                ok: false,
+                error: `git committed, but its output names no commit, so its parent is unchecked — see 'git log': ${made.stdout.trim()}`,
+            };
+        }
+        const parents = parentsOf(top, sha);
+        if (parents.join(" ") === (base ?? ""))
+            return { made, sha };
+        // git drops the old HEAD from a merge's parents when it is an ancestor of the merged commit.
+        const was = headBefore(top, sha) ?? parents[0] ?? null;
+        const merged = parents.filter((p) => p !== was);
+        const undo = gitRaw(top, was === null
+            ? ["update-ref", "-d", "HEAD", sha]
+            : ["update-ref", "-m", "bkit: take back a commit with wrong parents", "HEAD", was, sha]);
+        if (undo.status !== 0) {
+            const kept = `it could not be taken back (${undo.stderr}) and nothing else was changed`;
+            return {
+                ok: false,
+                error: merged.length > 0
+                    ? `commit ${sha} is a merge commit without the files of ${merged.join(" and ")}, so git counts them as merged; ${kept} — ${merged
+                        .map((m) => `list what is missing with 'git diff --stat ${was ?? ""}...${m}' and restore it with 'git checkout ${m} -- <path>'`)
+                        .join("; ")}`
+                    : `commit ${sha} was built from ${base ?? "no commit"}, but git put it on ${was ?? "no commit"}, so it may delete files that commit holds; ${kept} — list what it changed with 'git diff --stat ${was ?? ""} ${sha}' and restore what it removed with 'git checkout ${was ?? ""} -- <path>'`,
+            };
+        }
+        // git removed MERGE_HEAD with the commit, so only its owner can start the merge again.
+        if (merged.length > 0) {
+            return {
+                ok: false,
+                error: `a merge started while the commit was being made and turned it into a merge commit without the merged files — it was taken back, nothing committed; run your merge of ${merged.join(" and ")} again, then re-run`,
+            };
+        }
+    }
+    return {
+        ok: false,
+        error: `HEAD moved ${OWN_COMMIT_ATTEMPTS} times while the commit was being made — nothing committed; let the other commits finish, then re-run`,
+    };
+}
 /**
  * Commit `set` and nothing else: foreign index entries stay staged and foreign
- * files stay out. Plain files go through a pathspec commit; ledger rows, or an
- * empty set, go through a temporary index read from HEAD. With `skipIfEmpty`, no
- * change against HEAD makes no commit (`sha` null). The caller records the SHA.
+ * files stay out. Plain files go through a pathspec commit, for which git itself
+ * holds this checkout's `index.lock`; ledger rows, or an empty set, go through a
+ * temporary index read from HEAD while the lock is held here. A commit whose only
+ * parent is not the commit its files were read from is taken back, or reported
+ * when git refuses that. With `skipIfEmpty`, no change against HEAD makes no commit
+ * (`sha` null). The caller records the SHA.
  */
 export function commitOwnSet(cwd, set, message, o = {}) {
     const top = topOf(cwd);
@@ -587,6 +763,7 @@ export function commitOwnSet(cwd, set, message, o = {}) {
         const stagedBefore = new Set(nulList(gitRaw(top, ["diff", "--cached", "--name-only", "-z"]).stdout));
         const tail = ["-m", message];
         let made;
+        let sha = null;
         if (set.ledgers.length === 0 && set.plain.length > 0) {
             const add = gitRaw(top, ["add", `--pathspec-from-file=${list}`, "--pathspec-file-nul"]);
             if (add.status !== 0)
@@ -603,27 +780,21 @@ export function commitOwnSet(cwd, set, message, o = {}) {
             ]);
         }
         else {
-            const env = { GIT_INDEX_FILE: path.join(tmp, "index") };
-            if (gitRaw(top, ["rev-parse", "-q", "--verify", "HEAD"]).status === 0) {
-                const read = gitRaw(top, ["read-tree", "HEAD"], env);
-                if (read.status !== 0)
-                    return { ok: false, error: `'git read-tree' failed: ${read.stderr}` };
-            }
-            if (set.plain.length > 0) {
-                const add = gitRaw(top, ["add", `--pathspec-from-file=${list}`, "--pathspec-file-nul"], env);
-                if (add.status !== 0)
-                    return { ok: false, error: `'git add' failed: ${add.stderr}` };
+            // git takes this lock itself for a pathspec commit; a temporary index needs it taken here.
+            const lock = lockIndex(top);
+            if (!lock.ok)
+                return lock;
+            let from;
+            try {
+                const env = { GIT_INDEX_FILE: path.join(tmp, "index") };
+                from = commitFromHead(top, set, list, env, tail, o);
             }
-            for (const l of set.ledgers) {
-                const blob = gitRaw(top, ["hash-object", "-w", "--stdin"], env, l.text);
-                const upd = gitRaw(top, ["update-index", "--add", "--cacheinfo", `100644,${blob.stdout.trim()},${l.path}`], env);
-                if (blob.status !== 0 || upd.status !== 0) {
-                    return { ok: false, error: `'git update-index' failed: ${upd.stderr || blob.stderr}` };
-                }
+            finally {
+                lock.release();
             }
-            if (o.skipIfEmpty === true && gitRaw(top, ["diff", "--cached", "--quiet"], env).status === 0)
-                return { ok: true, sha: null };
-            made = gitRaw(top, ["commit", ...(o.allowEmpty === true ? ["--allow-empty"] : []), ...tail], env);
+            if ("ok" in from)
+                return from;
+            ({ made, sha } = from);
             if (made.status === 0 && all.length > 0) {
                 // The real index still holds the pre-commit entries; bring the run's own
                 // (unstaged-by-anyone-else) paths level with the new HEAD.
@@ -646,7 +817,7 @@ export function commitOwnSet(cwd, set, message, o = {}) {
                 gitRaw(top, ["reset", "-q", `--pathspec-from-file=${list}`, "--pathspec-file-nul"]);
             return { ok: false, error: made.stderr || made.stdout.trim() };
         }
-        return { ok: true, sha: gitRaw(top, ["rev-parse", "HEAD"]).stdout.trim() };
+        return { ok: true, sha: sha ?? gitRaw(top, ["rev-parse", "HEAD"]).stdout.trim() };
     }
     finally {
         fs.rmSync(tmp, { recursive: true, force: true });
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 005dca391..96bce1b73 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -3037,7 +3037,8 @@ function finalReturnText(ctx, workflow, parts, localDev) {
 }
 /**
  * A published build / debug close reads local dev against origin/dev again. Other
- * closes, and a held local-only build, push and fetch nothing: null.
+ * closes, and a held local-only build, push and fetch nothing: null. So does a run
+ * in place on dev, whose own `branches push --mode=dev` reports after the close.
  */
 async function closeLocalDev(ctx, input) {
     const workflow = workflowName(input.workflow);
@@ -3045,8 +3046,10 @@ async function closeLocalDev(ctx, input) {
         return null;
     if (input.publish === false || input.ending === "held")
         return null;
-    const root = repoRoot(ctx.cwd);
-    const recorded = readStatusRows(whereInTree(ctx.cwd, input).status)
+    const { root, tree, status } = whereInTree(ctx.cwd, input);
+    if (activeRecord(tree, input.fid)?.branch === DEV)
+        return null;
+    const recorded = readStatusRows(status)
         .filter((r) => r.type === "runtime-resolved" && r.workflow === workflow)
         .at(-1)?.runtimeDevPushes;
     // With no row, this must answer as `runtime detect` does for `runtimeDevPushes`.
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index f0c66aeda..4b4baed42 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1081,3 +1081,4 @@
 {"schema":3,"ts":1798612316599,"firstTs":1798606214003,"updates":2,"kind":"deferral","key":"849-local-dev-sync-low-review-points","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["849-keep-local-dev","docs/plans/202611/849-keep-local-dev-plan.md",".bkit/core/engine/commands/workflow/local-dev.ts"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Low points of the local dev sync: no fetch time limit, wrong advice for a staged edit, and results that can name the wrong state or reason in rare cases","description":"LOW findings of three landing reviews of `syncLocalDev`. No code change was made for them. 1) The fetch of `origin/dev` has no time limit, so a silent remote blocks the calling command; `fetchDev` had none before this change either. 2) Local `dev` is read before the fetch, so a commit made on `dev` while the fetch runs is reported as level with `origin/dev`. 3) `bringLevel` reports `synced` although `dev` did not move when `branch.dev.mergeOptions=--squash` is set, or when the main checkout switches to another branch between the branch check and the merge; in that second case the merge moves the other branch. 4) `lineFor`: `Move it aside` does not unblock a staged edit (`git add a.txt`, sync, move `a.txt` away, sync again: blocked with the same sentence). Nothing is lost, and git's own text above the line is right. 5) With `refs/heads/dev.lock` or `HEAD.lock` held, git writes the new files and then cannot move `dev`: the update stays staged, and the line blames a file of the user. Another run after the lock is gone finishes it. 6) `editsInTheWay` can give the wrong reason when git refused for another cause; git's real reason is logged.","remediation":"1) Give the fetch a time limit. 2) Read local `dev` after the fetch. 3) Pass `--no-squash`, and report success only when the target is an ancestor of the new `dev`. 4) Name `git stash push -- {file}` for a staged edit. 5) Report `git-refused` when the index already equals the target. 6) Covered by the logged reason until one of the others is fixed.","source":".bkit/core/engine/commands/workflow/local-dev.ts","status":"OPEN"}
 {"schema":3,"ts":1798615458622,"firstTs":1798606214003,"updates":3,"kind":"deferral","key":"849-local-dev-sync-low-review-points","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":["849-keep-local-dev","docs/plans/202611/849-keep-local-dev-plan.md",".bkit/core/engine/commands/workflow/local-dev.ts"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Low points of the local dev sync: no fetch time limit, wrong advice for a staged edit, and results that can name the wrong state or reason in rare cases","description":"LOW findings of three landing reviews of `syncLocalDev`. No code change was made for them. 1) The fetch of `origin/dev` has no time limit, so a silent remote blocks the calling command; `fetchDev` had none before this change either. 2) Local `dev` is read before the fetch, so a commit made on `dev` while the fetch runs is reported as level with `origin/dev`. 3) `bringLevel` reports `synced` although `dev` did not move when `branch.dev.mergeOptions=--squash` is set, or when the main checkout switches to another branch between the branch check and the merge; in that second case the merge moves the other branch. 4) `lineFor`: `Move it aside` does not unblock a staged edit (`git add a.txt`, sync, move `a.txt` away, sync again: blocked with the same sentence). Nothing is lost, and the warning above the line names the file. 5) With `refs/heads/dev.lock` or `HEAD.lock` held, git writes the new files and then cannot move `dev`: the update stays staged, and the line blames a file of the user. Another run after the lock is gone finishes it. 6) `editsInTheWay` can give the wrong reason when git refused for another cause; git's real reason is logged.","remediation":"1) Give the fetch a time limit. 2) Read local `dev` after the fetch. 3) Pass `--no-squash`, and report success only when the target is an ancestor of the new `dev`. 4) Name `git stash push -- {file}` for a staged edit. 5) Report `git-refused` when the index already equals the target. 6) Covered by the logged reason until one of the others is fixed.","source":".bkit/core/engine/commands/workflow/local-dev.ts","status":"OPEN"}
 {"schema":3,"ts":1798626626281,"firstTs":1798626626281,"updates":1,"kind":"deferral","key":"849-sync-commit-race-and-dispatch-wording","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":["849-keep-local-dev","docs/plans/202611/849-keep-local-dev-plan.md",".bkit/core/engine/commands/workflow/local-dev.ts",".bkit/core/engine/commands/workflow/runs.ts"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A sync during someone else's slow pre-commit hook makes their commit on dev fail once, and a re-trigger through runs dispatch loses one wording","description":"LOW findings of the landing review of the verbs that report local `dev`. No code change was made for them. 1) When a sync fast-forwards the checked-out `dev` while another person's `git commit` waits in a slow pre-commit hook, that commit fails with `cannot lock ref 'HEAD'`. Nothing is lost, and the commit can be repeated. 2) A re-trigger through `bkit runs dispatch` reports local `dev` without the wording \"expected after a debug run on dev\".","remediation":"1) None known without a lock that git's own commit also takes before its hooks run; naming the cause in a doc is enough. 2) Pass the debug context to the sync that `runs dispatch` makes.","source":".bkit/core/engine/commands/workflow/local-dev.ts","status":"OPEN"}
+{"schema":3,"ts":1798626993241,"firstTs":1798626993241,"updates":1,"kind":"deferral","key":"849-failure-path-line-and-old-ship-log-unattributable","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":["849-keep-local-dev","docs/plans/202611/849-keep-local-dev-plan.md",".bkit/core/workflows/bkit-debug.md",".bkit/core/engine/checks/status-holes.ts"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A run that fails after its push of dev loses the local dev line, and the completeness check lists two more entries for some old ship logs","description":"LOW findings of the landing review of the workflow display of local `dev`. No change was made for them. 1) When a run fails after its push of `dev` has already succeeded, the Failure Path shows only the handover's own line, so `LOCAL_DEV_LINE` is lost: design and plan after `branches land`, debug on a feature branch after `roadmap mirror`. Nothing false is shown. 2) For some old ship logs, `completeness check --json` now lists `branches sync-dev` and `steps finish` under `unattributable`. The verdict does not change.","remediation":"1) Show a held `LOCAL_DEV_LINE` in the Failure Path when the handover prints none. 2) Attribute the commands of the retired ship step to it in old logs.","source":".bkit/core/workflows/bkit-debug.md","status":"OPEN"}
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 85ac84e3f..83a767519 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -565,3 +565,5 @@
 {"schema":3,"ts":1798586741691,"firstTs":1798550778840,"updates":2,"kind":"failure","key":"harvest-run-with-two-logs-stored-on-every-scan","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/harvest.md","scripts/harvest/bkit-harvest.mjs","#1411"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"A workflow run with two differing log copies is stored again on every harvest, and the report can show the older copy","description":"scanRuns (scripts/harvest/bkit-harvest.mjs:1771) compares each log copy with the newest stored row only, so two differing copies take turns. Five runs do this on 2026-12-29: 11 of 1,043 run rows are repeats and one run is stored 10 times.","remediation":"Compare with every stored version of the run, and prefer the copy with the most log rows."}
 {"schema":3,"ts":1798586741692,"firstTs":1798550906993,"updates":2,"kind":"failure","key":"no-worktree-run-refuses-to-start-on-dev","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/worktrees.ts","#1403"],"category":"agentic","severity":"MEDIUM","status":"TRIAGED","summary":"A design, plan or build run without worktrees refuses to start on dev and does not switch to the feature branch","description":".bkit/core/engine/commands/workflow/worktrees.ts:2553-2559 still refuses to work in place on dev for design, plan and build, with no switch to the feature branch. Only ship switches (:2531). Affects cloud sessions that run without worktrees and start on dev.","remediation":"Switch to the feature branch first in worktrees setup, as it already does for ship."}
 {"schema":3,"ts":1798589620794,"firstTs":1798550778814,"updates":3,"kind":"failure","key":"agent-decision-recorded-as-owner","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/ledgers/telemetry.ts","#1417"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"A decision row that an orchestrator appends through a manual utility invocation is stored with `decided.by: owner`, and an agent then has no command to correct it","description":".bkit/core/engine/ledgers/telemetry.ts:936 (decidedByWriter) returns owner for any row that names no subagent, and :2022 enforces it. An orchestrator's own wording is therefore stored as the owner's decision, and the engine then refuses to let the agent correct it.","remediation":"Default to agent in decidedByWriter (.bkit/core/engine/ledgers/telemetry.ts), and record owner only when the owner's words are supplied."}
+{"schema":3,"ts":1798628973422,"firstTs":1798628973422,"updates":1,"kind":"failure","key":"instructions-show-file-with-md-suffix-exits-1-silently","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/tools/instructions.ts","849-keep-local-dev"],"category":"correctness","severity":"LOW","status":"OPEN","summary":"pnpm instructions:show --file bkit-debug.md prints nothing and exits 1; only the name without .md is found","description":"showEntries compares --file with corpus file names that carry no .md suffix, so a basename with the suffix matches no entry and no message is printed.","remediation":"Strip a trailing .md from --file, and say so when no entry is found."}
+{"schema":3,"ts":1798632168934,"firstTs":1798632168934,"updates":1,"kind":"failure","key":"own-commit-of-plain-files-can-return-somebody-elses-sha","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":[".bkit/core/engine/commands/workflow/ledgers.ts","849-keep-local-dev"],"category":"correctness","severity":"LOW","status":"OPEN","summary":"commitOwnSet returns `rev-parse HEAD` for a commit of plain files, so a commit made right after it is recorded as the run's","description":"The path for plain files reads HEAD after `git commit` has ended. A commit made by another process, or by a post-commit hook, in between is returned as the run's commit and written to the run's record. Reproduced with a post-commit hook that commits. The commit itself is right.","remediation":"Find the commit from git's own summary line, as the path for ledger rows does."}
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index 0c40ffaee..e04d09686 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -186,3 +186,6 @@
 {"schema":3,"ts":1798553665564,"firstTs":1798553665564,"updates":1,"kind":"knowledge","key":"permission-tests-fail-when-the-test-run-is-root","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/lib.test.ts",".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts"],"summary":"Tests that lock a file with chmod fail in a root container unless the test run drops root's file-permission override","description":"On a Linux cloud machine whose session runs as uid 0, 20 unit tests and one bats case that expect a permission error fail whatever the change is.","rootCause":"Root holds CAP_DAC_OVERRIDE and CAP_DAC_READ_SEARCH, so file modes do not stop it.","remediation":"Prefix vitest and `bkit tests` commands with `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Never prefix a git command, because the guard does not look behind it.","status":"ACTIVE"}
 {"schema":3,"ts":1798609195629,"firstTs":1798609195629,"updates":1,"kind":"knowledge","key":"git-ff-merge-overwrites-ignored-files-and-autostashes","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/local-dev.ts"],"summary":"git merge --ff-only replaces an ignored file and, with merge.autoStash=true, stashes an edit instead of refusing","description":"An unattended fast-forward of a user's checkout with plain `git merge --ff-only` can change files the user never committed.","rootCause":"git treats ignored files as expendable by default and honours the user's merge.autoStash setting.","remediation":"Pass `--no-autostash --no-overwrite-ignore` to the merge, so git refuses instead.","status":"ACTIVE"}
 {"schema":3,"ts":1798614508351,"firstTs":1798614508351,"updates":1,"kind":"knowledge","key":"git-ff-merge-absorbs-a-staged-change-equal-to-the-target","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/local-dev.ts","849-keep-local-dev"],"summary":"git merge --ff-only goes through when a staged change equals the target, and the change is no longer staged afterwards","description":"A fast-forward does not refuse a staged file whose content equals the incoming one, so an unattended merge turns the user's staged change into committed history.","rootCause":"git's two-way merge accepts an index entry that already matches the new tree.","remediation":"Before an unattended fast-forward, refuse when `git diff --cached` names a file the move changes.","status":"ACTIVE"}
+{"schema":3,"ts":1798628972403,"firstTs":1798628972403,"updates":1,"kind":"knowledge","key":"temporary-index-commit-takes-its-parent-from-head-at-commit-time","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/ledgers.ts","849-keep-local-dev"],"summary":"A git commit from a temporary index read from HEAD deletes what a fast-forward landed between read-tree and commit","description":"With GIT_INDEX_FILE set to a temporary index, git commit takes its parent from HEAD when it starts, not from the tree read into that index, and it does not lock the checkout's own index.","rootCause":"Only the index named by GIT_INDEX_FILE is locked, so another git process can move the checked-out branch in between.","remediation":"Hold the checkout's own index.lock (git rev-parse --git-path index.lock, created exclusively) from before read-tree until after git commit; merge --ff-only then refuses.","status":"ACTIVE"}
+{"schema":3,"ts":1798631301370,"firstTs":1798628972403,"updates":2,"kind":"knowledge","key":"temporary-index-commit-takes-its-parent-from-head-at-commit-time","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/ledgers.ts","849-keep-local-dev"],"summary":"A git commit from a temporary index takes its parent from HEAD at commit time, and holding index.lock does not stop another plain commit from moving HEAD","description":"With GIT_INDEX_FILE set to a temporary index, git commit takes its parent from HEAD when it starts. A fast-forward needs index.lock, but a plain git commit that already wrote its index holds no lock while its pre-commit hook runs and can still move HEAD.","rootCause":"Only the index named by GIT_INDEX_FILE is locked, and the ref update of an earlier started commit takes no index lock.","remediation":"Hold the checkout's index.lock, compare the new commit's parent with the commit that was read into the index, and take a mismatch back with git update-ref compare-and-swap before the lock is released. Take the commit's SHA from git's summary line, not from HEAD.","status":"ACTIVE"}
+{"schema":3,"ts":1798633426547,"firstTs":1798628972403,"updates":3,"kind":"knowledge","key":"temporary-index-commit-takes-its-parent-from-head-at-commit-time","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/ledgers.ts","849-keep-local-dev"],"status":"ACTIVE","summary":"A git commit from a temporary index takes its parent from HEAD at commit time and picks up MERGE_HEAD and CHERRY_PICK_HEAD, and holding index.lock stops neither","description":"With GIT_INDEX_FILE set to a temporary index, git commit takes its parent from HEAD when it starts, and a plain git commit that already wrote its index can still move HEAD. MERGE_HEAD adds its commits as parents, and without MERGE_MODE no-ff git drops the old HEAD when it is an ancestor, so the commit has one wrong parent. CHERRY_PICK_HEAD gives the commit that commit's author. A successful commit removes these state files.","rootCause":"Only the index named by GIT_INDEX_FILE is locked. The state files and the ref update of an earlier started commit need no index lock.","remediation":"Compare the whole parent list of the finished commit with the commit that was read, and take the old HEAD from the reflog of the branch, not from the first parent."}
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 0df6d8266..919cc6bf6 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -8,7 +8,7 @@
     "reason": "manager-approves-edits-carrying-out-owner-decision (by owner, https://github.com/cbartens/bkit/issues/1360#issuecomment-8106575762): the tests and verify prompts accept the same approvals as the other build prompts"
   },
   "workflows": {
-    "ceiling": 59159,
+    "ceiling": 59156,
     "reason": "1192: merge dev + raised fix-loop tier wording (Q224 A, Q229 A, Q232 A)"
   }
 }
