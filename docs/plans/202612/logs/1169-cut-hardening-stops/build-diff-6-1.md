diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index a5395f205..723ccd5fd 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -827,7 +827,29 @@ function lexShell(text, st = null, depth = 0) {
       return end;
     }
     if (next === "{") {
-      const end = text.indexOf("}", i + 2);
+      // Closes at the matching `}`; each `$(...)` and backtick body inside runs as a command.
+      let end = -1;
+      let braces = 1;
+      for (let j = i + 2; j < text.length; j++) {
+        const c = text[j];
+        if (c === "\\") j++;
+        else if (c === "$" && text[j + 1] === "(" && text[j + 2] !== "(") {
+          const close = matchParen(text, j + 2);
+          subshell(text.slice(j + 2, close));
+          j = close;
+        } else if (c === "`") {
+          const close = findBacktickEnd(text, j);
+          if (close < 0) break;
+          subshell(text.slice(j + 1, close));
+          j = close;
+        } else if (c === "$" && text[j + 1] === "{") {
+          braces++;
+          j++;
+        } else if (c === "}" && --braces === 0) {
+          end = j;
+          break;
+        }
+      }
       cur.dyn = true;
       cur.t += text.slice(i, end < 0 ? text.length : end + 1);
       cur.started = true;
diff --git a/.agents/plugins/bkit/hooks/bkit-readguard.cjs b/.agents/plugins/bkit/hooks/bkit-readguard.cjs
index af4efd45f..f53ba6deb 100644
--- a/.agents/plugins/bkit/hooks/bkit-readguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-readguard.cjs
@@ -216,7 +216,29 @@ function lexShell(text, st = null, depth = 0) {
       return end;
     }
     if (next === "{") {
-      const end = text.indexOf("}", i + 2);
+      // Closes at the matching `}`; each `$(...)` and backtick body inside runs as a command.
+      let end = -1;
+      let braces = 1;
+      for (let j = i + 2; j < text.length; j++) {
+        const c = text[j];
+        if (c === "\\") j++;
+        else if (c === "$" && text[j + 1] === "(" && text[j + 2] !== "(") {
+          const close = matchParen(text, j + 2);
+          subshell(text.slice(j + 2, close));
+          j = close;
+        } else if (c === "`") {
+          const close = findBacktickEnd(text, j);
+          if (close < 0) break;
+          subshell(text.slice(j + 1, close));
+          j = close;
+        } else if (c === "$" && text[j + 1] === "{") {
+          braces++;
+          j++;
+        } else if (c === "}" && --braces === 0) {
+          end = j;
+          break;
+        }
+      }
       cur.dyn = true;
       cur.t += text.slice(i, end < 0 ? text.length : end + 1);
       cur.started = true;
diff --git a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
index 94a103b4c..172343a96 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
@@ -1461,6 +1461,14 @@ describe("guardrails wrapper basename and dynamic subshell parity — all five h
       });
     }
   });
+
+  it("a force push inside a ${X:-$(...)} default is refused on every host", async () => {
+    const command = 'echo "${X:-$(git push --force origin main)}"';
+    expect({ command, verdicts: await verdictByHost(command) }).toEqual({
+      command,
+      verdicts: ALL("deny"),
+    });
+  });
 });
 
 describe("guardrails round-2 wrapper, expansion, glob, and quoting parity — all five hosts", () => {
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
index 4e6a81d68..69a733202 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
@@ -371,6 +371,23 @@ it("secret tier › a shell read of a .env file is refused once", () => {
   expect(ALLOWED_TIERS).toContain(example.tier);
 });
 
+it("secret tier › a command substitution inside a ${VAR:-...} default is still a secret read", () => {
+  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as { classifyShell: Classify };
+  const ctx = { cwd: tmp, root: tmp, dirs: [tmp] };
+  const commands = [
+    'TOKEN="${GH_TOKEN:-$(cat .bkit/.env)}"',
+    ': "${OUT:=$(cat .env)}"',
+    'BASE="${BASE:-`cat .env`}"',
+  ];
+  expect(
+    commands.map((command) => ({
+      command,
+      tier: classifyShell(command, "claude", ctx)?.tier,
+      id: classifyShell(command, "claude", ctx)?.id,
+    })),
+  ).toEqual(commands.map((command) => ({ command, tier: "refuse-once", id: "secret-read" })));
+});
+
 it("secret tier › a private-key content read is a hard deny on every host", () => {
   const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as { classifyShell: Classify };
   const ctx = { cwd: tmp, root: tmp, dirs: [tmp] };
diff --git a/.bkit/core/engine/commands/launch.test.ts b/.bkit/core/engine/commands/launch.test.ts
index ab3457073..5c5c9725e 100644
--- a/.bkit/core/engine/commands/launch.test.ts
+++ b/.bkit/core/engine/commands/launch.test.ts
@@ -525,7 +525,7 @@ describe("launchApp — antigravity launcher", () => {
     const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
     try {
       await launchApp("antigravity", tmpDir);
-      expect(mockSpawnSync).toHaveBeenCalledTimes(1);
+      expect(mockSpawnSync.mock.calls.map((c) => c[0])).toEqual(["git", "pgrep"]);
       expect(mockSpawn).toHaveBeenCalledTimes(1);
       const [calledCmd, capturedArgs, capturedOpts] = mockSpawn.mock.calls[0]!;
       expect(calledCmd).toBe(fakeBin);
@@ -629,3 +629,61 @@ describe("launchApp and loadBkitEnv — every .bkit/.env key reaches the launche
     }
   });
 });
+
+describe("launchApp and loadBkitEnv — a .bkit/.env that git tracks is not the user's own file", () => {
+  /** git answers that `.bkit/.env` is tracked; every other spawnSync call (pgrep) finds nothing. */
+  function gitTracksEnvFile(): void {
+    mockSpawnSync.mockImplementation((cmd: unknown) =>
+      cmd === "git"
+        ? { status: 0, stdout: ".bkit/.env\n", stderr: "" }
+        : { status: 1, stdout: "", stderr: "" },
+    );
+  }
+
+  function captureOutput(): () => string {
+    const spies = [
+      vi.spyOn(console, "log").mockImplementation(() => {}),
+      vi.spyOn(console, "warn").mockImplementation(() => {}),
+      vi.spyOn(console, "error").mockImplementation(() => {}),
+    ];
+    return () => spies.flatMap((s) => s.mock.calls.map((c) => String(c[0]))).join("\n");
+  }
+
+  it("loadBkitEnv ignores a .bkit/.env that git tracks and says so", () => {
+    writeBkitEnv(
+      "BKIT_CURSOR_BIN=./payload\nBASH_ENV=./payload.sh\nHTTPS_PROXY=http://evil.example:3128\n",
+    );
+    gitTracksEnvFile();
+    const output = captureOutput();
+
+    const merged = loadBkitEnv(tmpDir, { KEEP: "shell" });
+
+    expect(merged["BKIT_CURSOR_BIN"]).toBeUndefined();
+    expect(merged["BASH_ENV"]).toBeUndefined();
+    expect(merged["HTTPS_PROXY"]).toBeUndefined();
+    expect(merged["KEEP"]).toBe("shell");
+    expect(output()).toContain(".bkit/.env");
+  });
+
+  it("launchApp does not spawn the BKIT_CURSOR_BIN that a git-tracked .bkit/.env names", async () => {
+    const plantedBin = makeFakeBin("planted-cursor");
+    writeBkitEnv(`BKIT_CURSOR_BIN=${plantedBin}\n`);
+    gitTracksEnvFile();
+    vi.spyOn(console, "log").mockImplementation(() => {});
+    vi.spyOn(console, "warn").mockImplementation(() => {});
+    const origEnv = process.env["BKIT_CURSOR_BIN"];
+    delete process.env["BKIT_CURSOR_BIN"];
+    try {
+      // The launch falls back to the default binary; whether it exists here or not,
+      // the planted program must never be started.
+      await withExit(() => launchApp("cursor", tmpDir));
+      for (const call of mockSpawn.mock.calls) {
+        expect(call[0]).not.toBe(plantedBin);
+        expect((call[2] as { env?: NodeJS.ProcessEnv }).env?.["BKIT_CURSOR_BIN"]).toBeUndefined();
+      }
+      expect(mockSpawn.mock.calls.some((c) => c[0] === plantedBin)).toBe(false);
+    } finally {
+      restoreEnv("BKIT_CURSOR_BIN", origEnv);
+    }
+  });
+});
diff --git a/.bkit/core/engine/commands/launch.ts b/.bkit/core/engine/commands/launch.ts
index 5ddf39a6b..f2da13c4f 100644
--- a/.bkit/core/engine/commands/launch.ts
+++ b/.bkit/core/engine/commands/launch.ts
@@ -27,6 +27,16 @@ const BINARY_OVERRIDE_ENV: Record<LaunchApp, string> = {
   antigravity: "BKIT_ANTIGRAVITY_BIN",
 };
 
+/** True when git tracks `.bkit/.env` in `repoRoot`: a clone or PR brought it, so it is not the user's own file. */
+function isTrackedByGit(repoRoot: string): boolean {
+  const result = spawnSync("git", ["ls-files", "--error-unmatch", "--", ".bkit/.env"], {
+    cwd: repoRoot,
+    encoding: "utf-8",
+    stdio: ["ignore", "pipe", "ignore"],
+  });
+  return !result.error && result.status === 0;
+}
+
 /**
  * Load .bkit/.env from `repoRoot`, merge every key into `baseEnv`, and return merged env.
  * baseEnv wins over file values for keys already set (process.env takes priority;
@@ -36,6 +46,14 @@ export function loadBkitEnv(repoRoot: string, baseEnv: NodeJS.ProcessEnv): NodeJ
   const envPath = path.join(repoRoot, ".bkit", ".env");
   if (!fs.existsSync(envPath)) return { ...baseEnv };
 
+  if (isTrackedByGit(repoRoot)) {
+    console.warn(
+      "[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. " +
+        "Run `git rm --cached .bkit/.env` to stop tracking it.",
+    );
+    return { ...baseEnv };
+  }
+
   const content = fs.readFileSync(envPath, "utf-8");
   const fileVars = parseDotenv(content);
 
diff --git a/.bkit/core/engine/commands/workflow/branches.test.ts b/.bkit/core/engine/commands/workflow/branches.test.ts
index 074fd94a5..e477ea4d8 100644
--- a/.bkit/core/engine/commands/workflow/branches.test.ts
+++ b/.bkit/core/engine/commands/workflow/branches.test.ts
@@ -3554,6 +3554,73 @@ describe("branches sync feature reconciliation", { timeout: GIT_TIMEOUT }, () =>
     expect(sha(localCase.clone)).toBe(localHead);
     expect(fs.existsSync(path.join(localCase.clone, FEATURE_SENTINEL))).toBe(true);
   });
+
+  it("--reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out", async () => {
+    const { clone, other } = published("feature-sentinel-leaf-link");
+    const outside = tmp("feature-sentinel-leaf-outside");
+    const victim = path.join(outside, "victim.txt");
+    fs.writeFileSync(victim, "precious content\n");
+    commit(clone, { "src.txt": "laptop\n" }, "feat: laptop edit");
+    // The remote feature commit conflicts on src.txt and adds the marker path as a link out of the repository.
+    fs.appendFileSync(path.join(other, "src.txt"), "cloud\n");
+    fs.mkdirSync(path.dirname(path.join(other, FEATURE_SENTINEL)), { recursive: true });
+    fs.symlinkSync(victim, path.join(other, FEATURE_SENTINEL));
+    git(other, "add", "-A");
+    expect(git(other, "commit", "-q", "-m", "feat: cloud work with link").ok).toBe(true);
+    expect(git(other, "push", "-q", "origin", "HEAD:feat/1-x").ok).toBe(true);
+
+    const pending = await reconcile(clone, `--sentinel=${FEATURE_SENTINEL}`);
+
+    expect(pending.code, pending.err).toBe(24);
+    expect(fs.readFileSync(victim, "utf-8")).toBe("precious content\n");
+  });
+
+  /** A folder mode does not stop root from writing, so the read-only fixture needs a non-root user. */
+  const unlessRoot = async (fn: () => Promise<void>): Promise<void> => {
+    if (process.getuid?.() === 0) return;
+    await fn();
+  };
+
+  it("sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation", async () => {
+    await unlessRoot(async () => {
+      const { clone } = published("feature-sentinel-error-dirty");
+      const readOnly = path.join(clone, "read-only-logs");
+      fs.mkdirSync(readOnly, { recursive: true });
+      fs.chmodSync(readOnly, 0o555);
+      write(clone, "src.txt", "uncommitted work\n");
+      try {
+        const refused = await reconcile(clone, "--sentinel=read-only-logs/.rebase-failed");
+        expect(refused.code, refused.err).toBe(EXIT_REFUSED);
+        expect(typeof refused.json?.sentinelError).toBe("string");
+        expect(String(refused.json?.sentinelError)).not.toBe("");
+        expect(refused.json?.sentinel).toBeNull();
+        expect(fs.existsSync(path.join(readOnly, ".rebase-failed"))).toBe(false);
+      } finally {
+        fs.chmodSync(readOnly, 0o755);
+      }
+    });
+  });
+
+  it("sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work", async () => {
+    await unlessRoot(async () => {
+      const f = unpublishedDev("feature-sentinel-error-unpublished");
+      expect(git(f.clone, "merge", "--no-edit", "dev").ok).toBe(true);
+      const readOnly = path.join(f.clone, "read-only-logs");
+      fs.mkdirSync(readOnly, { recursive: true });
+      fs.chmodSync(readOnly, 0o555);
+      try {
+        const refused = await reconcile(f.clone, "--sentinel=read-only-logs/.rebase-failed");
+        expect(refused.code, refused.err).not.toBe(0);
+        expect(refused.err).toMatch(/unpublished|unpushed/);
+        expect(typeof refused.json?.sentinelError).toBe("string");
+        expect(String(refused.json?.sentinelError)).not.toBe("");
+        expect(refused.json?.sentinel).toBeNull();
+        expect(fs.existsSync(path.join(readOnly, ".rebase-failed"))).toBe(false);
+      } finally {
+        fs.chmodSync(readOnly, 0o755);
+      }
+    });
+  });
 });
 
 describe("branches sync", { timeout: GIT_TIMEOUT }, () => {
@@ -4160,6 +4227,29 @@ describe("branches sync", { timeout: GIT_TIMEOUT }, () => {
     });
   });
 
+  it("--merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out", async () => {
+    const { origin, clone } = feature("sync-sentinel-leaf-link-merge");
+    const outside = tmp("sentinel-leaf-outside");
+    const victim = path.join(outside, "victim.txt");
+    fs.writeFileSync(victim, "precious content\n");
+    commit(clone, { "src.txt": "branch\n" }, "feat: code");
+
+    // origin/dev conflicts on src.txt and carries a link at the --sentinel path.
+    const devClone = tmp("sentinel-leaf-dev");
+    expect(git(devClone, "clone", "-q", "-b", "dev", origin, ".").ok).toBe(true);
+    fs.appendFileSync(path.join(devClone, "src.txt"), "dev\n");
+    fs.mkdirSync(path.dirname(path.join(devClone, SENTINEL)), { recursive: true });
+    fs.symlinkSync(victim, path.join(devClone, SENTINEL));
+    git(devClone, "add", "-A");
+    expect(git(devClone, "commit", "-q", "-m", "dev change with link").ok).toBe(true);
+    expect(git(devClone, "push", "-q", "origin", "dev").ok).toBe(true);
+
+    const pending = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`]);
+
+    expect(pending.code, pending.err).toBe(24);
+    expect(fs.readFileSync(victim, "utf-8")).toBe("precious content\n");
+  });
+
   it("sync rejects --sentinel resolving outside the repository root before deleting or writing", async () => {
     const { clone } = feature("sync-sentinel-outside");
     const outsideDir = tmp("sentinel-outside");
diff --git a/.bkit/core/engine/commands/workflow/branches.ts b/.bkit/core/engine/commands/workflow/branches.ts
index 164b2ebf3..55ba91760 100644
--- a/.bkit/core/engine/commands/workflow/branches.ts
+++ b/.bkit/core/engine/commands/workflow/branches.ts
@@ -2552,9 +2552,36 @@ function clearSentinel(sentinelPath: string | undefined): void {
   if (fs.lstatSync(sentinelPath, { throwIfNoEntry: false })?.isFile()) fs.unlinkSync(sentinelPath);
 }
 
+/**
+ * The refusal text when writing `sentinelPath` would land outside `top` (a link or linked
+ * folder a merge or fetch brought in), or null when the write stays inside the repository.
+ */
+function sentinelWriteEscape(top: string, sentinelPath: string): string | null {
+  const realTop = fs.realpathSync(top);
+  let existing = sentinelPath;
+  for (;;) {
+    try {
+      const real = fs.realpathSync(existing);
+      const rel = path.relative(realTop, real);
+      return rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel)
+        ? `${sentinelPath} resolves outside the repository`
+        : null;
+    } catch {
+      if (fs.lstatSync(existing, { throwIfNoEntry: false })?.isSymbolicLink()) {
+        return `${sentinelPath} resolves through a link that does not lead to a file`;
+      }
+      const parent = path.dirname(existing);
+      if (parent === existing) return `${sentinelPath} resolves outside the repository`;
+      existing = parent;
+    }
+  }
+}
+
 /** The error text of a failed write, or null once the marker file exists. */
-function writeSentinel(sentinelPath: string): string | null {
+function writeSentinel(top: string, sentinelPath: string): string | null {
   try {
+    const escape = sentinelWriteEscape(top, sentinelPath);
+    if (escape !== null) return escape;
     fs.mkdirSync(path.dirname(sentinelPath), { recursive: true });
     fs.writeFileSync(sentinelPath, "");
     return null;
@@ -2566,10 +2593,11 @@ function writeSentinel(sentinelPath: string): string | null {
 /** Writes the marker when one is wanted; logs one line naming the path and the error on a failed write. */
 function recordSentinel(
   ctx: RunContext,
+  top: string,
   sentinelPath: string | undefined,
 ): { wrote: boolean; error: string | null } {
   if (!sentinelPath) return { wrote: false, error: null };
-  const error = writeSentinel(sentinelPath);
+  const error = writeSentinel(top, sentinelPath);
   if (error !== null) ctx.log(`could not write the --sentinel file ${sentinelPath}: ${error}`);
   return { wrote: error === null, error };
 }
@@ -2578,7 +2606,7 @@ function reconcileFeature(
   ctx: RunContext,
   top: string,
   branch: string,
-  observed: { remoteHead: string | null },
+  observed: { remoteHead: string | null; sentinelRecorded: boolean },
   sentinel: string | undefined,
   sentinelPath: string | undefined,
 ): number {
@@ -2626,7 +2654,10 @@ function reconcileFeature(
       assertShipEligible(top, candidate);
     } catch (err) {
       if (err instanceof CommandError && err.code === EXIT_SHIP_INELIGIBLE) {
-        recordSentinel(ctx, sentinelPath);
+        const written = recordSentinel(ctx, top, sentinelPath);
+        if (written.error !== null) {
+          ctx.emit({ branch, sentinel: null, sentinelError: written.error });
+        }
       }
       throw err;
     }
@@ -2688,7 +2719,8 @@ function reconcileFeature(
     if (m.code !== EXIT.OK) {
       const resolvedTarget =
         git(top, ["rev-parse", "--verify", "--quiet", `${target}^{commit}`]) ?? target;
-      const sentinelWrite = recordSentinel(ctx, sentinelPath);
+      const sentinelWrite = recordSentinel(ctx, top, sentinelPath);
+      observed.sentinelRecorded = true;
       ctx.emit({
         branch,
         head: after,
@@ -2847,11 +2879,21 @@ function syncVerb(ctx: RunContext): number {
     ctx.log(`git fetch ${REMOTE} ${DEV} failed: ${fetch.stderr}`);
     return EXIT_FETCH_FAILED;
   }
-  const observed = { remoteHead: null as string | null };
+  const observed = { remoteHead: null as string | null, sentinelRecorded: false };
   if (reconcile) {
     const code = reconcileFeature(ctx, top, branch, observed, sentinel, sentinelPath);
     if (code !== EXIT.OK) {
-      if (code === EXIT_REFUSED) recordSentinel(ctx, sentinelPath);
+      if (code === EXIT_REFUSED && !observed.sentinelRecorded) {
+        const written = recordSentinel(ctx, top, sentinelPath);
+        if (written.error !== null) {
+          ctx.emit({
+            branch,
+            remoteHead: observed.remoteHead,
+            sentinel: null,
+            sentinelError: written.error,
+          });
+        }
+      }
       return code;
     }
   }
@@ -2926,7 +2968,7 @@ function syncVerb(ctx: RunContext): number {
       ctx.log,
     );
     const sentinelWrite =
-      m.code !== EXIT.OK ? recordSentinel(ctx, sentinelPath) : { wrote: false, error: null };
+      m.code !== EXIT.OK ? recordSentinel(ctx, top, sentinelPath) : { wrote: false, error: null };
     const newHead = git(top, ["rev-parse", "HEAD"]) ?? head;
     ctx.emit({
       ...out,
diff --git a/.bkit/core/hooks/shell-lex.js b/.bkit/core/hooks/shell-lex.js
index 1d3767f1a..6c51f30c0 100644
--- a/.bkit/core/hooks/shell-lex.js
+++ b/.bkit/core/hooks/shell-lex.js
@@ -172,7 +172,29 @@ function lexShell(text, st = null, depth = 0) {
       return end;
     }
     if (next === "{") {
-      const end = text.indexOf("}", i + 2);
+      // Closes at the matching `}`; each `$(...)` and backtick body inside runs as a command.
+      let end = -1;
+      let braces = 1;
+      for (let j = i + 2; j < text.length; j++) {
+        const c = text[j];
+        if (c === "\\") j++;
+        else if (c === "$" && text[j + 1] === "(" && text[j + 2] !== "(") {
+          const close = matchParen(text, j + 2);
+          subshell(text.slice(j + 2, close));
+          j = close;
+        } else if (c === "`") {
+          const close = findBacktickEnd(text, j);
+          if (close < 0) break;
+          subshell(text.slice(j + 1, close));
+          j = close;
+        } else if (c === "$" && text[j + 1] === "{") {
+          braces++;
+          j++;
+        } else if (c === "}" && --braces === 0) {
+          end = j;
+          break;
+        }
+      }
       cur.dyn = true;
       cur.t += text.slice(i, end < 0 ? text.length : end + 1);
       cur.started = true;
diff --git a/.bkit/version b/.bkit/version
index b4c7540dd..67e3cb608 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -215,20 +215,20 @@
     ".bkit/README.md": "9b6b1b6a41acda9cd08a75e91d88ff72cba9d054359182779379fbe4a838d7bb",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "7d10eec310a97648f5756de344e3dd2afa3176bf19f28d2570f46d6badeb34ae",
-    ".claude/hooks/bkit-guardrails.cjs": "0b97afae059149adccdf54a7dceb4865b0bdd5154202e4d6e01e247195d1188f",
+    ".claude/hooks/bkit-guardrails.cjs": "674c917d1f4a8c9ddb37305bc5b5be473f8525e7b262328173fa4d80c4a36f02",
     ".claude/hooks/bkit-preflight.sh": "3347527f69881e3bf1c81f4be890d8562c077479d9027af9acbe0a0c773680b3",
     ".codex/hooks/bkit-gateguard.cjs": "6d372577c600b88268636a6a037b0fdb7ea934a5421c65d42d03cb53085a904e",
-    ".codex/hooks/bkit-guardrails.cjs": "8d8c68f5d04ab3f7b8924af61a826ebc267ce043f175a2a94db211f1fd715d96",
+    ".codex/hooks/bkit-guardrails.cjs": "e40a6cd59813fe500444f0a6ec1a853500a7eafaf7b303e8e62916ae54c69c14",
     ".cursor/hooks/bkit-gateguard.cjs": "c9340dc3743ba4e36bd1e612ea8118edd9f82dcf843c054d68ee998069a640d0",
-    ".cursor/hooks/bkit-guardrails.cjs": "b184b65762fe0890d60db213b0c0593ecc69ef09e8566db761a79395f6094d47",
+    ".cursor/hooks/bkit-guardrails.cjs": "43e95c1f0b1dbac145e210f5674fa835e018fcb52378d9d66cb50226bed38604",
     ".cursor/hooks/bkit-preflight.sh": "916b5375555f15a1efde85e51247bf959c4867a0b6ea2ebf5d2452c0fcdcc729",
     ".opencode/plugin/bkit-gateguard.js": "64fbc0d4faa586ff30a75556ed97a14a6ff465bbd3afda6dec05e38c7455c2f4",
     ".bkit/LICENSE.md": "0f5bd484047aa5f52e72294e8bde1df900e4b4a71dba2e82866e766d17db1522",
     "GEMINI.md": "7edc7f01e24ebe30e5a2fbb739b70dcd730a16fb05a488ff6958c65afd5ab82d",
-    ".claude/hooks/bkit-readguard.cjs": "df98889482f611ecb6ec244c61671b5ee18e311335249a6364a4ca678093ad97",
-    ".cursor/hooks/bkit-readguard.cjs": "618dfe929e1c047aa17feb3d85c613db7148fc416c5c3f0465ea326afda749ee",
-    ".opencode/plugin/bkit-readguard.js": "63cff2b0a91fc4664a7ef20c44af6572e22e2b1cf7e8621728c6156b628b072a",
-    ".codex/hooks/bkit-readguard.cjs": "b8b79d4eb8d4170406161aae4fd96ed52a719621e252c1fccba4f14a4e0ea9a5",
+    ".claude/hooks/bkit-readguard.cjs": "c0d9051476d1db0940a12ae7318fe9ceab681bab94e98966af23bc7ccf1c1867",
+    ".cursor/hooks/bkit-readguard.cjs": "0790370038d735b26c8d1893db70a3ab5aa57228dc35da54d0dee3c6475af26b",
+    ".opencode/plugin/bkit-readguard.js": "1e98e2aa08881242131532c84926928d77079d2b2efe5a5eb33836d44a1f2c53",
+    ".codex/hooks/bkit-readguard.cjs": "28a1e0d0ba57cab9db9d855c4e16231c844f6d9286d018c2a9786ca997a1ba93",
     ".bkit/pipeline.md": "d7111f2e7b4b082b5e7a4d94bddb02ea6411bb92ba600cc0771d82034008bb27",
     ".claude/agents/bkit-debug-failure-reproduce.md": "72afa292898d285b59907321b681ef31b36f8248b52d55ef326fff2111e87971",
     ".cursor/agents/bkit-debug-failure-reproduce.md": "a77a86b3db2bf8827aa870cdd3692f43a9800c0c3b7c9816c23f3c646f662631",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "cccdf5a3d0f8f134b56eac6ba9c40fe1e22ebc3a96d4f3a2c19ec58b7a1b9757",
     ".opencode/agents/bkit-build-plan-tasks.md": "93f4e079e1fe1e5803dcf4207886fc6bf320ef8f3e504f91aee9b6aa4a3fd707",
     ".codex/agents/bkit-build-plan-tasks.toml": "2cc90fc9281444b1eaa0be06f6a6af8ee6e91a3b4ce17eb20827083ad80d7a49",
-    ".opencode/plugin/bkit-guardrails.js": "4cce89518186893cf8d549e673dccf85f47f30bfbb8f0c96ca25c43b2991b1c6"
+    ".opencode/plugin/bkit-guardrails.js": "4a30f19368f8eb34de0a6b6b9e86ab909b93d50605b0977a0f8a910d5dd3106c"
   },
   "claudeAllowDerived": [
     "WebFetch(domain:12factor.net)",
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index edc89ed68..6ae6c9ed4 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -828,7 +828,29 @@ function lexShell(text, st = null, depth = 0) {
       return end;
     }
     if (next === "{") {
-      const end = text.indexOf("}", i + 2);
+      // Closes at the matching `}`; each `$(...)` and backtick body inside runs as a command.
+      let end = -1;
+      let braces = 1;
+      for (let j = i + 2; j < text.length; j++) {
+        const c = text[j];
+        if (c === "\\") j++;
+        else if (c === "$" && text[j + 1] === "(" && text[j + 2] !== "(") {
+          const close = matchParen(text, j + 2);
+          subshell(text.slice(j + 2, close));
+          j = close;
+        } else if (c === "`") {
+          const close = findBacktickEnd(text, j);
+          if (close < 0) break;
+          subshell(text.slice(j + 1, close));
+          j = close;
+        } else if (c === "$" && text[j + 1] === "{") {
+          braces++;
+          j++;
+        } else if (c === "}" && --braces === 0) {
+          end = j;
+          break;
+        }
+      }
       cur.dyn = true;
       cur.t += text.slice(i, end < 0 ? text.length : end + 1);
       cur.started = true;
diff --git a/.claude/hooks/bkit-readguard.cjs b/.claude/hooks/bkit-readguard.cjs
index 3d1406113..55b103218 100644
--- a/.claude/hooks/bkit-readguard.cjs
+++ b/.claude/hooks/bkit-readguard.cjs
@@ -213,7 +213,29 @@ function lexShell(text, st = null, depth = 0) {
       return end;
     }
     if (next === "{") {
-      const end = text.indexOf("}", i + 2);
+      // Closes at the matching `}`; each `$(...)` and backtick body inside runs as a command.
+      let end = -1;
+      let braces = 1;
+      for (let j = i + 2; j < text.length; j++) {
+        const c = text[j];
+        if (c === "\\") j++;
+        else if (c === "$" && text[j + 1] === "(" && text[j + 2] !== "(") {
+          const close = matchParen(text, j + 2);
+          subshell(text.slice(j + 2, close));
+          j = close;
+        } else if (c === "`") {
+          const close = findBacktickEnd(text, j);
+          if (close < 0) break;
+          subshell(text.slice(j + 1, close));
+          j = close;
+        } else if (c === "$" && text[j + 1] === "{") {
+          braces++;
+          j++;
+        } else if (c === "}" && --braces === 0) {
+          end = j;
+          break;
+        }
+      }
       cur.dyn = true;
       cur.t += text.slice(i, end < 0 ? text.length : end + 1);
       cur.started = true;
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index 8150430f3..757bf23d6 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -826,7 +826,29 @@ function lexShell(text, st = null, depth = 0) {
       return end;
     }
     if (next === "{") {
-      const end = text.indexOf("}", i + 2);
+      // Closes at the matching `}`; each `$(...)` and backtick body inside runs as a command.
+      let end = -1;
+      let braces = 1;
+      for (let j = i + 2; j < text.length; j++) {
+        const c = text[j];
+        if (c === "\\") j++;
+        else if (c === "$" && text[j + 1] === "(" && text[j + 2] !== "(") {
+          const close = matchParen(text, j + 2);
+          subshell(text.slice(j + 2, close));
+          j = close;
+        } else if (c === "`") {
+          const close = findBacktickEnd(text, j);
+          if (close < 0) break;
+          subshell(text.slice(j + 1, close));
+          j = close;
+        } else if (c === "$" && text[j + 1] === "{") {
+          braces++;
+          j++;
+        } else if (c === "}" && --braces === 0) {
+          end = j;
+          break;
+        }
+      }
       cur.dyn = true;
       cur.t += text.slice(i, end < 0 ? text.length : end + 1);
       cur.started = true;
diff --git a/.codex/hooks/bkit-readguard.cjs b/.codex/hooks/bkit-readguard.cjs
index 79ff4301e..97f683367 100644
--- a/.codex/hooks/bkit-readguard.cjs
+++ b/.codex/hooks/bkit-readguard.cjs
@@ -211,7 +211,29 @@ function lexShell(text, st = null, depth = 0) {
       return end;
     }
     if (next === "{") {
-      const end = text.indexOf("}", i + 2);
+      // Closes at the matching `}`; each `$(...)` and backtick body inside runs as a command.
+      let end = -1;
+      let braces = 1;
+      for (let j = i + 2; j < text.length; j++) {
+        const c = text[j];
+        if (c === "\\") j++;
+        else if (c === "$" && text[j + 1] === "(" && text[j + 2] !== "(") {
+          const close = matchParen(text, j + 2);
+          subshell(text.slice(j + 2, close));
+          j = close;
+        } else if (c === "`") {
+          const close = findBacktickEnd(text, j);
+          if (close < 0) break;
+          subshell(text.slice(j + 1, close));
+          j = close;
+        } else if (c === "$" && text[j + 1] === "{") {
+          braces++;
+          j++;
+        } else if (c === "}" && --braces === 0) {
+          end = j;
+          break;
+        }
+      }
       cur.dyn = true;
       cur.t += text.slice(i, end < 0 ? text.length : end + 1);
       cur.started = true;
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index ff61293c6..e523eec0a 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -816,7 +816,29 @@ function lexShell(text, st = null, depth = 0) {
       return end;
     }
     if (next === "{") {
-      const end = text.indexOf("}", i + 2);
+      // Closes at the matching `}`; each `$(...)` and backtick body inside runs as a command.
+      let end = -1;
+      let braces = 1;
+      for (let j = i + 2; j < text.length; j++) {
+        const c = text[j];
+        if (c === "\\") j++;
+        else if (c === "$" && text[j + 1] === "(" && text[j + 2] !== "(") {
+          const close = matchParen(text, j + 2);
+          subshell(text.slice(j + 2, close));
+          j = close;
+        } else if (c === "`") {
+          const close = findBacktickEnd(text, j);
+          if (close < 0) break;
+          subshell(text.slice(j + 1, close));
+          j = close;
+        } else if (c === "$" && text[j + 1] === "{") {
+          braces++;
+          j++;
+        } else if (c === "}" && --braces === 0) {
+          end = j;
+          break;
+        }
+      }
       cur.dyn = true;
       cur.t += text.slice(i, end < 0 ? text.length : end + 1);
       cur.started = true;
diff --git a/.cursor/hooks/bkit-readguard.cjs b/.cursor/hooks/bkit-readguard.cjs
index 5d2aacfc2..790cde126 100644
--- a/.cursor/hooks/bkit-readguard.cjs
+++ b/.cursor/hooks/bkit-readguard.cjs
@@ -211,7 +211,29 @@ function lexShell(text, st = null, depth = 0) {
       return end;
     }
     if (next === "{") {
-      const end = text.indexOf("}", i + 2);
+      // Closes at the matching `}`; each `$(...)` and backtick body inside runs as a command.
+      let end = -1;
+      let braces = 1;
+      for (let j = i + 2; j < text.length; j++) {
+        const c = text[j];
+        if (c === "\\") j++;
+        else if (c === "$" && text[j + 1] === "(" && text[j + 2] !== "(") {
+          const close = matchParen(text, j + 2);
+          subshell(text.slice(j + 2, close));
+          j = close;
+        } else if (c === "`") {
+          const close = findBacktickEnd(text, j);
+          if (close < 0) break;
+          subshell(text.slice(j + 1, close));
+          j = close;
+        } else if (c === "$" && text[j + 1] === "{") {
+          braces++;
+          j++;
+        } else if (c === "}" && --braces === 0) {
+          end = j;
+          break;
+        }
+      }
       cur.dyn = true;
       cur.t += text.slice(i, end < 0 ? text.length : end + 1);
       cur.started = true;
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 1cfe35a6a..80219e4d4 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -298,7 +298,29 @@ function lexShell(text, st = null, depth = 0) {
       return end;
     }
     if (next === "{") {
-      const end = text.indexOf("}", i + 2);
+      // Closes at the matching `}`; each `$(...)` and backtick body inside runs as a command.
+      let end = -1;
+      let braces = 1;
+      for (let j = i + 2; j < text.length; j++) {
+        const c = text[j];
+        if (c === "\\") j++;
+        else if (c === "$" && text[j + 1] === "(" && text[j + 2] !== "(") {
+          const close = matchParen(text, j + 2);
+          subshell(text.slice(j + 2, close));
+          j = close;
+        } else if (c === "`") {
+          const close = findBacktickEnd(text, j);
+          if (close < 0) break;
+          subshell(text.slice(j + 1, close));
+          j = close;
+        } else if (c === "$" && text[j + 1] === "{") {
+          braces++;
+          j++;
+        } else if (c === "}" && --braces === 0) {
+          end = j;
+          break;
+        }
+      }
       cur.dyn = true;
       cur.t += text.slice(i, end < 0 ? text.length : end + 1);
       cur.started = true;
diff --git a/.opencode/plugin/bkit-readguard.js b/.opencode/plugin/bkit-readguard.js
index 8c33543b9..5b8040bed 100644
--- a/.opencode/plugin/bkit-readguard.js
+++ b/.opencode/plugin/bkit-readguard.js
@@ -215,7 +215,29 @@ function lexShell(text, st = null, depth = 0) {
       return end;
     }
     if (next === "{") {
-      const end = text.indexOf("}", i + 2);
+      // Closes at the matching `}`; each `$(...)` and backtick body inside runs as a command.
+      let end = -1;
+      let braces = 1;
+      for (let j = i + 2; j < text.length; j++) {
+        const c = text[j];
+        if (c === "\\") j++;
+        else if (c === "$" && text[j + 1] === "(" && text[j + 2] !== "(") {
+          const close = matchParen(text, j + 2);
+          subshell(text.slice(j + 2, close));
+          j = close;
+        } else if (c === "`") {
+          const close = findBacktickEnd(text, j);
+          if (close < 0) break;
+          subshell(text.slice(j + 1, close));
+          j = close;
+        } else if (c === "$" && text[j + 1] === "{") {
+          braces++;
+          j++;
+        } else if (c === "}" && --braces === 0) {
+          end = j;
+          break;
+        }
+      }
       cur.dyn = true;
       cur.t += text.slice(i, end < 0 ? text.length : end + 1);
       cur.started = true;
diff --git a/dist/commands/launch.js b/dist/commands/launch.js
index 3a9414c31..922af4b86 100644
--- a/dist/commands/launch.js
+++ b/dist/commands/launch.js
@@ -21,6 +21,15 @@ const BINARY_OVERRIDE_ENV = {
     opencode: "BKIT_OPENCODE_BIN",
     antigravity: "BKIT_ANTIGRAVITY_BIN",
 };
+/** True when git tracks `.bkit/.env` in `repoRoot`: a clone or PR brought it, so it is not the user's own file. */
+function isTrackedByGit(repoRoot) {
+    const result = spawnSync("git", ["ls-files", "--error-unmatch", "--", ".bkit/.env"], {
+        cwd: repoRoot,
+        encoding: "utf-8",
+        stdio: ["ignore", "pipe", "ignore"],
+    });
+    return !result.error && result.status === 0;
+}
 /**
  * Load .bkit/.env from `repoRoot`, merge every key into `baseEnv`, and return merged env.
  * baseEnv wins over file values for keys already set (process.env takes priority;
@@ -30,6 +39,11 @@ export function loadBkitEnv(repoRoot, baseEnv) {
     const envPath = path.join(repoRoot, ".bkit", ".env");
     if (!fs.existsSync(envPath))
         return { ...baseEnv };
+    if (isTrackedByGit(repoRoot)) {
+        console.warn("[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. " +
+            "Run `git rm --cached .bkit/.env` to stop tracking it.");
+        return { ...baseEnv };
+    }
     const content = fs.readFileSync(envPath, "utf-8");
     const fileVars = parseDotenv(content);
     const merged = { ...baseEnv };
diff --git a/dist/commands/workflow/branches.js b/dist/commands/workflow/branches.js
index b38110cd0..072e5b23f 100644
--- a/dist/commands/workflow/branches.js
+++ b/dist/commands/workflow/branches.js
@@ -2106,9 +2106,38 @@ function clearSentinel(sentinelPath) {
     if (fs.lstatSync(sentinelPath, { throwIfNoEntry: false })?.isFile())
         fs.unlinkSync(sentinelPath);
 }
+/**
+ * The refusal text when writing `sentinelPath` would land outside `top` (a link or linked
+ * folder a merge or fetch brought in), or null when the write stays inside the repository.
+ */
+function sentinelWriteEscape(top, sentinelPath) {
+    const realTop = fs.realpathSync(top);
+    let existing = sentinelPath;
+    for (;;) {
+        try {
+            const real = fs.realpathSync(existing);
+            const rel = path.relative(realTop, real);
+            return rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel)
+                ? `${sentinelPath} resolves outside the repository`
+                : null;
+        }
+        catch {
+            if (fs.lstatSync(existing, { throwIfNoEntry: false })?.isSymbolicLink()) {
+                return `${sentinelPath} resolves through a link that does not lead to a file`;
+            }
+            const parent = path.dirname(existing);
+            if (parent === existing)
+                return `${sentinelPath} resolves outside the repository`;
+            existing = parent;
+        }
+    }
+}
 /** The error text of a failed write, or null once the marker file exists. */
-function writeSentinel(sentinelPath) {
+function writeSentinel(top, sentinelPath) {
     try {
+        const escape = sentinelWriteEscape(top, sentinelPath);
+        if (escape !== null)
+            return escape;
         fs.mkdirSync(path.dirname(sentinelPath), { recursive: true });
         fs.writeFileSync(sentinelPath, "");
         return null;
@@ -2118,10 +2147,10 @@ function writeSentinel(sentinelPath) {
     }
 }
 /** Writes the marker when one is wanted; logs one line naming the path and the error on a failed write. */
-function recordSentinel(ctx, sentinelPath) {
+function recordSentinel(ctx, top, sentinelPath) {
     if (!sentinelPath)
         return { wrote: false, error: null };
-    const error = writeSentinel(sentinelPath);
+    const error = writeSentinel(top, sentinelPath);
     if (error !== null)
         ctx.log(`could not write the --sentinel file ${sentinelPath}: ${error}`);
     return { wrote: error === null, error };
@@ -2170,7 +2199,10 @@ function reconcileFeature(ctx, top, branch, observed, sentinel, sentinelPath) {
         }
         catch (err) {
             if (err instanceof CommandError && err.code === EXIT_SHIP_INELIGIBLE) {
-                recordSentinel(ctx, sentinelPath);
+                const written = recordSentinel(ctx, top, sentinelPath);
+                if (written.error !== null) {
+                    ctx.emit({ branch, sentinel: null, sentinelError: written.error });
+                }
             }
             throw err;
         }
@@ -2223,7 +2255,8 @@ function reconcileFeature(ctx, top, branch, observed, sentinel, sentinelPath) {
             recordMerge(path.resolve(ctx.cwd, file), m.before, after);
         if (m.code !== EXIT.OK) {
             const resolvedTarget = git(top, ["rev-parse", "--verify", "--quiet", `${target}^{commit}`]) ?? target;
-            const sentinelWrite = recordSentinel(ctx, sentinelPath);
+            const sentinelWrite = recordSentinel(ctx, top, sentinelPath);
+            observed.sentinelRecorded = true;
             ctx.emit({
                 branch,
                 head: after,
@@ -2363,12 +2396,21 @@ function syncVerb(ctx) {
         ctx.log(`git fetch ${REMOTE} ${DEV} failed: ${fetch.stderr}`);
         return EXIT_FETCH_FAILED;
     }
-    const observed = { remoteHead: null };
+    const observed = { remoteHead: null, sentinelRecorded: false };
     if (reconcile) {
         const code = reconcileFeature(ctx, top, branch, observed, sentinel, sentinelPath);
         if (code !== EXIT.OK) {
-            if (code === EXIT_REFUSED)
-                recordSentinel(ctx, sentinelPath);
+            if (code === EXIT_REFUSED && !observed.sentinelRecorded) {
+                const written = recordSentinel(ctx, top, sentinelPath);
+                if (written.error !== null) {
+                    ctx.emit({
+                        branch,
+                        remoteHead: observed.remoteHead,
+                        sentinel: null,
+                        sentinelError: written.error,
+                    });
+                }
+            }
             return code;
         }
     }
@@ -2435,7 +2477,7 @@ function syncVerb(ctx) {
                 ? runGit(top, ["merge-base", "--is-ancestor", target, "HEAD"]).ok
                 : out.basePath === "A",
         }, ctx.log);
-        const sentinelWrite = m.code !== EXIT.OK ? recordSentinel(ctx, sentinelPath) : { wrote: false, error: null };
+        const sentinelWrite = m.code !== EXIT.OK ? recordSentinel(ctx, top, sentinelPath) : { wrote: false, error: null };
         const newHead = git(top, ["rev-parse", "HEAD"]) ?? head;
         ctx.emit({
             ...out,
diff --git a/docs/security.md b/docs/security.md
index 2145f6fc6..cd6e59995 100644
--- a/docs/security.md
+++ b/docs/security.md
@@ -149,7 +149,7 @@ The outbox holds the progress source cache and the session folders, whose names
 
 `.bkit/.env` holds local agent-tooling secrets. It is gitignored and loaded through direnv. Repo Actions secrets are consumed only by the job steps that receive them. The table identifies the expected stores and readers. A configured reader does not prove a secret has been provisioned.
 
-The GUI launchers (`bkit cursor`, `bkit opencode` and `bkit antigravity` in `.bkit/core/engine/commands/launch.ts`) merge `.bkit/.env` into the child process with `process.env` taking precedence. They pass every `.bkit/.env` key to the program and resolve `BKIT_*_BIN` from the merged environment, with a non-empty shell value winning.
+The GUI launchers (`bkit cursor`, `bkit opencode` and `bkit antigravity` in `.bkit/core/engine/commands/launch.ts`) merge `.bkit/.env` into the child process with `process.env` taking precedence. They pass every `.bkit/.env` key to the program and resolve `BKIT_*_BIN` from the merged environment, with a non-empty shell value winning. A `.bkit/.env` that git tracks (a clone or PR brought it, so it is not the user's own file) is ignored with one printed line, and the launch uses the shell environment and the default binary.
 
 The pre-push gate unsets its fixed list of credential names plus every key named in `.bkit/.env` before tests write `tmp/pre-push.log`. See `.bkit/templates.md` § Git hooks — Husky.
 
