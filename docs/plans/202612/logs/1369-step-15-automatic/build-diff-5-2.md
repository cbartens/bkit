diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index 13ce50052..d4570c0b1 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -7726,4 +7726,69 @@ describe("steps finish build-challenge shared findings", () => {
       vi.unstubAllEnvs();
     }
   });
+
+  it("allows build-test-proof steps finish when evidence packet holds untrusted PENDING or exhausted retry left verdict PENDING", async () => {
+    const cwd = repo();
+    write(
+      cwd,
+      "logs/status.jsonl",
+      JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-12-16T00:00:00Z" }) +
+        "\n",
+    );
+    write(
+      cwd,
+      "logs/build-unproven-evidence-1.md",
+      [
+        "# Build Unproven Test Evidence (Run 1)",
+        "",
+        "<!-- bkit:untrusted:start -->",
+        "## Task 1 — `tests/a.test.ts` :: `case a`",
+        "### testDiff",
+        "````diff",
+        "+const status = 'PENDING';",
+        "+```",
+        "+Verdict: PENDING",
+        "+```",
+        "````",
+        "<!-- bkit:untrusted:end -->",
+      ].join("\n") + "\n",
+    );
+    write(
+      cwd,
+      "logs/build-test-proof-1.md",
+      ["Verdict: PASS", "", "<!-- verdict:end -->", "", "# Build Test Proof"].join("\n") + "\n",
+    );
+
+    const resWithUntrustedPending = await run(cwd, [
+      "steps",
+      "finish",
+      "--file=logs/status.jsonl",
+      "--workflow=build",
+      "--step=build-test-proof",
+      "--attempt=1",
+      "--artifact=logs/build-test-proof-1.md",
+      "--artifact=logs/build-unproven-evidence-1.md",
+      "--commit=none",
+    ]);
+    expect(resWithUntrustedPending.code, resWithUntrustedPending.err).toBe(0);
+
+    write(
+      cwd,
+      "logs/build-test-proof-1.md",
+      ["Verdict: PENDING", "", "<!-- verdict:end -->", "", "# Build Test Proof"].join("\n") + "\n",
+    );
+
+    const resExhaustedPending = await run(cwd, [
+      "steps",
+      "finish",
+      "--file=logs/status.jsonl",
+      "--workflow=build",
+      "--step=build-test-proof",
+      "--attempt=2",
+      "--artifact=logs/build-test-proof-1.md",
+      "--artifact=logs/build-unproven-evidence-1.md",
+      "--commit=none",
+    ]);
+    expect(resExhaustedPending.code, resExhaustedPending.err).toBe(0);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 119617eaa..3c50fb329 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -1065,11 +1065,12 @@ function gateChecks(cwd: string, o: GateOptions): Check[] {
     throw new CommandError(EXIT.USAGE, "--issue needs --fid");
   }
 
+  const allowPendingPlaceholders = o.step === "build-test-proof";
   for (const [i, a] of [...o.artifacts, ...(o.derivedArtifacts ?? [])].entries()) {
     if (isUrl(a)) continue;
     const problem = artifactProblem(cwd, a);
     add(`artifact ${a}`, problem, "present and non-empty");
-    if (problem || i >= o.artifacts.length) continue;
+    if (problem || i >= o.artifacts.length || allowPendingPlaceholders) continue;
     const left = placeholderLines(path.resolve(cwd, a));
     add(
       `placeholders ${a}`,
diff --git a/.bkit/core/engine/commands/workflow/test-identity.test.ts b/.bkit/core/engine/commands/workflow/test-identity.test.ts
index 459c3c805..e53d06c6f 100644
--- a/.bkit/core/engine/commands/workflow/test-identity.test.ts
+++ b/.bkit/core/engine/commands/workflow/test-identity.test.ts
@@ -16,6 +16,7 @@ import {
   judgeRed,
   lineDiff,
   redKey,
+  resolveContainedPath,
   sameTestName,
   testBlock,
   testSpan,
@@ -147,4 +148,41 @@ describe("test-identity", () => {
       fs.rmSync(tmp, { recursive: true, force: true });
     }
   });
+
+  it("rejects dangling leaf and parent symlinks in resolveContainedPath with allowMissing", () => {
+    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-contain-root-")));
+    const outside = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-contain-out-")));
+    try {
+      fs.mkdirSync(path.join(root, "tests"), { recursive: true });
+      fs.writeFileSync(path.join(root, "tests", "ok.test.ts"), "ok");
+      // Dangling leaf symlink pointing outside root
+      fs.symlinkSync(
+        path.join(outside, "dangling-leaf.test.ts"),
+        path.join(root, "tests", "dangling-leaf.test.ts"),
+      );
+      // Dangling parent directory symlink pointing outside root
+      fs.symlinkSync(path.join(outside, "missing-dir"), path.join(root, "tests", "dangling-dir"));
+      // Existing parent directory symlink pointing outside root
+      fs.symlinkSync(outside, path.join(root, "tests", "escape-dir"));
+
+      expect(resolveContainedPath(root, "tests/ok.test.ts", { allowMissing: true })).toBe(
+        path.join(root, "tests", "ok.test.ts"),
+      );
+      expect(resolveContainedPath(root, "tests/new-sub/new.test.ts", { allowMissing: true })).toBe(
+        path.join(root, "tests", "new-sub", "new.test.ts"),
+      );
+      expect(
+        resolveContainedPath(root, "tests/dangling-leaf.test.ts", { allowMissing: true }),
+      ).toBeNull();
+      expect(
+        resolveContainedPath(root, "tests/dangling-dir/sub.test.ts", { allowMissing: true }),
+      ).toBeNull();
+      expect(
+        resolveContainedPath(root, "tests/escape-dir/new.test.ts", { allowMissing: true }),
+      ).toBeNull();
+    } finally {
+      fs.rmSync(root, { recursive: true, force: true });
+      fs.rmSync(outside, { recursive: true, force: true });
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/test-identity.ts b/.bkit/core/engine/commands/workflow/test-identity.ts
index d66a7c8e1..fea43731b 100644
--- a/.bkit/core/engine/commands/workflow/test-identity.ts
+++ b/.bkit/core/engine/commands/workflow/test-identity.ts
@@ -118,15 +118,19 @@ const COMMENT = /^(?:\/\/|\/\*|\*|#|--|<!--)/;
 /** A line opening a suite (`describe`, `context`, `suite`, a class), not a test. */
 const SUITE = /^(?:[\w$]+\.)?(?:describe|context|suite|class)\b/;
 
+/** A string-literal variable declaration (`const label = "name"`): holds a title value, not a test block. */
+const STRING_VAR_DECL = /^(?:export\s+)?(?:const|let|var)\s+[\w$]+\s*=\s*["'`]/;
+
 /**
- * The first line `matches` that is no comment and opens no suite; else the first matching
- * suite line, so a suite that alone carries the name still yields a block; else -1.
+ * The first line `matches` that is no comment, no string-literal variable declaration and opens
+ * no suite; else the first matching suite line, so a suite that alone carries the name still
+ * yields a block; else -1.
  */
 function testStart(lines: string[], matches: (line: string) => boolean): number {
   let suite = -1;
   for (let i = 0; i < lines.length; i++) {
     const line = lines[i]!.trimStart();
-    if (!matches(lines[i]!) || COMMENT.test(line)) continue;
+    if (!matches(lines[i]!) || COMMENT.test(line) || STRING_VAR_DECL.test(line)) continue;
     if (!SUITE.test(line)) return i;
     if (suite < 0) suite = i;
   }
@@ -346,6 +350,79 @@ export function lineDiff(
   return { text: out.join("\n"), removed, added };
 }
 
+/** A repo-relative path with no `..` segment, no NUL byte, and no root/drive prefix, in `/` form; else null. */
+export function safeRelative(p: string): string | null {
+  if (p.includes("\0")) return null;
+  const norm = path.posix.normalize(p.replace(/\\/g, "/"));
+  if (norm === "." || norm === "" || norm.startsWith("/") || /^[a-z]:/i.test(norm)) return null;
+  if (norm.split("/").includes("..")) return null;
+  return norm;
+}
+
+function isWithinRoot(target: string, rootReal: string): boolean {
+  const rel = path.relative(rootReal, target);
+  return rel !== "" && !rel.startsWith("..") && !path.isAbsolute(rel);
+}
+
+/**
+ * Resolve `relPath` inside `root`, rejecting traversal (`..`), absolute/drive paths, NUL bytes,
+ * and symlinks whose resolved `realpath` escapes `root`. Returns the contained absolute path
+ * (real path for existing files, or validated target path when `allowMissing: true`), else null.
+ */
+export function resolveContainedPath(
+  root: string,
+  relPath: string,
+  opts?: { allowMissing?: boolean },
+): string | null {
+  const rel = safeRelative(relPath);
+  if (rel === null) return null;
+  let rootReal: string;
+  try {
+    rootReal = fs.realpathSync(root);
+  } catch {
+    return null;
+  }
+  const segments = rel.split("/");
+  const candidate = path.resolve(rootReal, ...segments);
+  if (!isWithinRoot(candidate, rootReal)) return null;
+  if (!opts?.allowMissing) {
+    try {
+      const targetReal = fs.realpathSync(candidate);
+      if (!isWithinRoot(targetReal, rootReal)) return null;
+      return targetReal;
+    } catch {
+      return null;
+    }
+  }
+  // Walk top-down so dangling leaf or parent symlinks fail closed instead of falling through ENOENT.
+  let cur = rootReal;
+  for (let i = 0; i < segments.length; i += 1) {
+    const next = path.join(cur, segments[i]!);
+    let stat: fs.Stats;
+    try {
+      stat = fs.lstatSync(next);
+    } catch (err) {
+      if ((err as NodeJS.ErrnoException)?.code !== "ENOENT") return null;
+      const tail = path.resolve(cur, ...segments.slice(i));
+      return isWithinRoot(tail, rootReal) ? tail : null;
+    }
+    if (stat.isSymbolicLink()) {
+      let resolved: string;
+      try {
+        resolved = fs.realpathSync(next);
+      } catch {
+        return null;
+      }
+      if (resolved !== rootReal && !isWithinRoot(resolved, rootReal)) return null;
+      if (i === segments.length - 1 && !isWithinRoot(resolved, rootReal)) return null;
+      cur = resolved;
+    } else {
+      cur = next;
+    }
+  }
+  return isWithinRoot(cur, rootReal) ? cur : null;
+}
+
 /**
  * The line diff of the test's own lines from the baseline text `blob` to the file now, and
  * whether it only adds lines; null when either side cannot be read.
@@ -358,8 +435,8 @@ export function baselineDiff(
 ): { additive: boolean; diff: string } | null {
   // A null blob is a red that recorded the file `missing`: every line of the test is added.
   const was = blob === null ? "" : testBlock(blobText(top, blob), name);
-  const abs = path.join(top, test);
-  const now = fs.existsSync(abs) ? testBlock(fs.readFileSync(abs, "utf-8"), name) : null;
+  const abs = resolveContainedPath(top, test);
+  const now = abs !== null ? testBlock(fs.readFileSync(abs, "utf-8"), name) : null;
   if (was === null || now === null) return null;
   const d = lineDiff(was, now);
   return { additive: d.removed === 0, diff: d.text };
diff --git a/.bkit/core/engine/commands/workflow/test-proof.test.ts b/.bkit/core/engine/commands/workflow/test-proof.test.ts
index 7fed6a520..d0196d37a 100644
--- a/.bkit/core/engine/commands/workflow/test-proof.test.ts
+++ b/.bkit/core/engine/commands/workflow/test-proof.test.ts
@@ -25,6 +25,9 @@ afterEach(() => {
   for (const d of tempDirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
 });
 
+const readIfExists = (filePath: string): string =>
+  fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf-8") : "";
+
 const sha256 = (text: string) => createHash("sha256").update(text, "utf-8").digest("hex");
 
 const replayGroup: CommandSpec = {
@@ -1297,4 +1300,389 @@ describe("test-proof (WS-2)", () => {
     expect(typeof frictionRows[0]?.repo).toBe("string");
     expect(typeof frictionRows[0]?.key).toBe("string");
   });
+
+  it("rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction", async () => {
+    const { root, git } = makeGitRepo({ scripts: { "bkit:test:file": "sh" } });
+    fs.mkdirSync(path.join(root, "tests"), { recursive: true });
+    fs.mkdirSync(path.join(root, "logs"), { recursive: true });
+    fs.mkdirSync(path.join(root, ".bkit"), { recursive: true });
+
+    const bodyA = 'it("case a", () => { expect(1).toBe(1); });\n';
+    const bodyB = 'it("case b", () => { expect(2).toBe(2); });\n';
+    fs.writeFileSync(path.join(root, "tests/a.test.ts"), bodyA);
+    fs.writeFileSync(path.join(root, "tests/b.test.ts"), bodyB);
+    const blobA = git("hash-object", "-w", "tests/a.test.ts");
+    const blobB = git("hash-object", "-w", "tests/b.test.ts");
+
+    const statusPath = path.join(root, "logs", "status.jsonl");
+    const verdictPath = path.join(root, "logs", "build-test-proof-1.md");
+    const hashA = "a".repeat(64);
+    const hashB = "b".repeat(64);
+    const baseRows = [
+      { type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z", run: 1 },
+      {
+        type: "test-replay-receipt",
+        workflow: "build",
+        run: 1,
+        at: "2026-12-01T00:02:00Z",
+        evidenceHash: hashA,
+        task: 1,
+        originTask: 1,
+        test: "tests/a.test.ts",
+        testName: "case a",
+        candidateBlob: blobA,
+        candidateFileSha256: sha256(bodyA),
+        candidateBlock: blockHash(bodyA, "case a"),
+        originalRed: { state: "vacuous", blob: blobA, block: blockHash(bodyA, "case a") },
+        testDiff: "",
+        preFixSha: "1".repeat(40),
+        replay: { status: "red", redState: "red", failureMessage: "expected 1" },
+        candidatePassed: true,
+      },
+      {
+        type: "test-replay-receipt",
+        workflow: "build",
+        run: 1,
+        at: "2026-12-01T00:02:00Z",
+        evidenceHash: hashB,
+        task: 2,
+        originTask: 2,
+        test: "tests/b.test.ts",
+        testName: "case b",
+        candidateBlob: blobB,
+        candidateFileSha256: sha256(bodyB),
+        candidateBlock: blockHash(bodyB, "case b"),
+        originalRed: { state: "vacuous", blob: blobB, block: blockHash(bodyB, "case b") },
+        testDiff: "",
+        preFixSha: "1".repeat(40),
+        replay: { status: "red", redState: "red", failureMessage: "expected 2" },
+        candidatePassed: true,
+      },
+    ];
+    fs.writeFileSync(statusPath, `${baseRows.map((r) => JSON.stringify(r)).join("\n")}\n`);
+
+    // Case 1: Empty verdict body (zero parsed task blocks).
+    fs.writeFileSync(
+      verdictPath,
+      ["Verdict: PASS", "", "<!-- verdict:end -->", "", "# Build Test Proof", ""].join("\n"),
+    );
+    const emptyRes = await runReplay(
+      ["--apply", `--file=${statusPath}`, "--workflow=build", `--verdict=${verdictPath}`],
+      root,
+    );
+    expect(emptyRes.code).toBe(0);
+    expect(emptyRes.json?.repairable).toBe(true);
+    expect((emptyRes.json?.rejected as unknown[]).length).toBeGreaterThanOrEqual(1);
+    expect(emptyRes.err).toContain("[bkit-tests] replay reviewer output invalid");
+    const emptyFriction = readJsonl(path.join(root, ".bkit", "friction.jsonl")).filter(
+      isToolFailureRow,
+    );
+    expect(emptyFriction.length).toBeGreaterThanOrEqual(1);
+    const emptyApplyRows = readJsonl(statusPath).filter((r) => r.type === "test-proof-apply");
+    expect(emptyApplyRows.length).toBeGreaterThanOrEqual(1);
+    expect(Number(emptyApplyRows.at(-1)?.reviewerErrors)).toBeGreaterThanOrEqual(1);
+
+    // Case 2: Verdict omits Task 2's active receipt.
+    fs.writeFileSync(
+      verdictPath,
+      renderVerdictArtifact("PASS", [
+        {
+          task: 1,
+          test: "tests/a.test.ts",
+          testName: "case a",
+          proof: "REPLAY_PROVEN",
+          evidenceHash: hashA,
+          failingAssertion: "expect(1).toBe(1)",
+          rationale: "fails on pre-fix",
+        },
+      ]),
+    );
+    const omittedRes = await runReplay(
+      ["--apply", `--file=${statusPath}`, "--workflow=build", `--verdict=${verdictPath}`],
+      root,
+    );
+    expect(omittedRes.code).toBe(0);
+    expect(omittedRes.json?.repairable).toBe(true);
+    expect(omittedRes.json?.rejected).toEqual(
+      expect.arrayContaining([expect.objectContaining({ task: 2, testName: "case b" })]),
+    );
+    expect(omittedRes.err).toContain("[bkit-tests] replay reviewer output invalid");
+    const omittedApplyRows = readJsonl(statusPath).filter((r) => r.type === "test-proof-apply");
+    expect(Number(omittedApplyRows.at(-1)?.reviewerErrors)).toBeGreaterThanOrEqual(1);
+  });
+
+  it("seals evidence packet with collision-safe fences when diffs contain triple backticks and PENDING", () => {
+    const { root } = makeGitRepo({ scripts: { "bkit:test:file": "sh" } });
+    const diffWithTicks = ["@@ -1,2 +1,5 @@", "+```md", "+Verdict: PENDING", "+```"].join("\n");
+    const detailWithFourTicks = [
+      "failure snippet:",
+      "````text",
+      "PENDING inside 4-tick block",
+      "````",
+    ].join("\n");
+
+    const packet = sealEvidencePacket({
+      cwd: root,
+      run: 1,
+      items: [
+        {
+          task: 1,
+          originTask: 1,
+          test: "tests/fence.test.ts",
+          testName: "handles backticks",
+          evidenceHash: "f".repeat(64),
+          planFailsOn: "fails on fence breakout",
+          replayStatus: "red",
+          candidatePassed: true,
+          originalRedState: "vacuous",
+          testDiff: diffWithTicks,
+          replayFailureDetail: detailWithFourTicks,
+        },
+      ],
+    });
+
+    // Must not use a 3-backtick fence when the embedded diff contains triple backticks.
+    expect(packet).not.toMatch(/^```diff$/m);
+    expect(packet).toMatch(/^`{4,}diff$/m);
+    // Must use a 5+ backtick fence when replayFailureDetail contains 4-backtick runs.
+    expect(packet).not.toMatch(/^`{3,4}text$/m);
+    expect(packet).toMatch(/^`{5,}text$/m);
+    expect(packet).toContain("+Verdict: PENDING");
+    expect(packet).toContain("PENDING inside 4-tick block");
+  });
+
+  it("safe-skips no-safe-base when takeover origin task lacks an active build-tests-red row instead of using the takeover group start", () => {
+    const { root, git } = makeGitRepo({ scripts: { "bkit:test:file": "sh" } });
+    fs.writeFileSync(path.join(root, "a.txt"), "v1\n");
+    git("add", "package.json", "a.txt");
+    git("commit", "-qm", "c1");
+    const sha1 = git("rev-parse", "HEAD");
+    fs.writeFileSync(path.join(root, "a.txt"), "v2\n");
+    git("add", "a.txt");
+    git("commit", "-qm", "c2");
+    const sha2 = git("rev-parse", "HEAD");
+    const statusPath = path.join(root, "logs", "status.jsonl");
+
+    // Takeover task 2 in group 2 references origin task 1 via `from: 1`, but task 1 has no active-run build-tests-red row.
+    const missingOriginRows: Array<Record<string, unknown>> = [
+      { type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z", run: 1 },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-group-start",
+        group: 2,
+        parentSha: sha2,
+        at: "2026-12-01T00:01:00Z",
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-tests-red",
+        group: 2,
+        at: "2026-12-01T00:02:00Z",
+        tests: [
+          {
+            task: 2,
+            from: 1,
+            test: "tests/t.test.ts",
+            testName: "takeover case",
+            state: "vacuous",
+            blob: null,
+            block: null,
+          },
+        ],
+      },
+    ];
+    const missingOrigin = resolveOriginGroupStart(root, statusPath, missingOriginRows, "build", {
+      task: 2,
+      test: "tests/t.test.ts",
+      testName: "takeover case",
+    });
+    expect(missingOrigin).toEqual({
+      originTask: 1,
+      preFixSha: null,
+      skipReason: "no-safe-base",
+    });
+
+    // Cycle in `from` (task 2 -> task 1 -> task 2) must also safe-skip `no-safe-base`.
+    const cycleRows: Array<Record<string, unknown>> = [
+      { type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z", run: 1 },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-group-start",
+        group: 1,
+        parentSha: sha1,
+        at: "2026-12-01T00:01:00Z",
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-tests-red",
+        group: 1,
+        at: "2026-12-01T00:02:00Z",
+        tests: [
+          {
+            task: 1,
+            from: 2,
+            test: "tests/t.test.ts",
+            testName: "cycle case",
+            state: "vacuous",
+            blob: null,
+            block: null,
+          },
+        ],
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-group-start",
+        group: 2,
+        parentSha: sha2,
+        at: "2026-12-01T00:03:00Z",
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-tests-red",
+        group: 2,
+        at: "2026-12-01T00:04:00Z",
+        tests: [
+          {
+            task: 2,
+            from: 1,
+            test: "tests/t.test.ts",
+            testName: "cycle case",
+            state: "vacuous",
+            blob: null,
+            block: null,
+          },
+        ],
+      },
+    ];
+    const cyclic = resolveOriginGroupStart(root, statusPath, cycleRows, "build", {
+      task: 2,
+      test: "tests/t.test.ts",
+      testName: "cycle case",
+    });
+    expect(cyclic.preFixSha).toBeNull();
+    expect(cyclic.skipReason).toBe("no-safe-base");
+  });
+
+  it("rejects path traversal and symlink-escaping test paths without reading or exfiltrating out-of-repo files", async () => {
+    const outsideDir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-escape-")));
+    tempDirs.push(outsideDir);
+    const canary = "OUT_OF_REPO_CANARY_1369_LEAK";
+    const outsideFile = path.join(outsideDir, "secret-outside.test.ts");
+    fs.writeFileSync(outsideFile, `// ${canary}\nit("escape", () => { expect(1).toBe(1); });\n`);
+    const runnerMarker = path.join(outsideDir, "runner-invoked.marker");
+
+    const runner = [
+      "#!/bin/sh",
+      'if [ "$1" = "install" ]; then exit 0; fi',
+      'if [ "$1" = "bkit:test:file" ]; then',
+      `  printf "ran:%s" "$2" > "${runnerMarker}"`,
+      '  printf "<testsuite><testcase name=\\"escape\\"/></testsuite>" > "$BKIT_TEST_REPORT"',
+      "  exit 0",
+      "fi",
+      "exit 0",
+    ].join("\n");
+    const { root, bin, git } = makeGitRepo(
+      {
+        scripts: { "bkit:test:file": "sh" },
+        bkit: { testing: { maxLoadPerCore: 0 } },
+      },
+      runner,
+    );
+    fs.mkdirSync(path.join(root, "tests"), { recursive: true });
+    fs.mkdirSync(path.join(root, "logs"), { recursive: true });
+    fs.writeFileSync(path.join(root, "tests/placeholder.test.ts"), 'it("ok", () => {});\n');
+    git("add", "package.json", "tests/placeholder.test.ts");
+    git("commit", "-qm", "initial");
+    const baseSha = git("rev-parse", "HEAD");
+
+    const traversalPath = path.relative(root, outsideFile).replaceAll("\\", "/");
+    const symlinkPath = "tests/escape-link.test.ts";
+    fs.symlinkSync(outsideFile, path.join(root, symlinkPath));
+
+    const planPath = path.join(root, "plan.md");
+    fs.writeFileSync(
+      planPath,
+      [
+        "<!-- bkit:group 1 start -->",
+        "### TASK GROUP 1: Escape",
+        "<!-- bkit:task 1 start -->",
+        "- [ ] **TASK 1:** Traversal test",
+        "  - **TEST FIRST:**",
+        `    - \`${traversalPath}\` \`escape\` fails on traversal`,
+        "<!-- bkit:task 1 end -->",
+        "<!-- bkit:task 2 start -->",
+        "- [ ] **TASK 2:** Symlink test",
+        "  - **TEST FIRST:**",
+        `    - \`${symlinkPath}\` \`escape\` fails on symlink`,
+        "<!-- bkit:task 2 end -->",
+        "<!-- bkit:group 1 end -->",
+      ].join("\n") + "\n",
+    );
+
+    const statusPath = path.join(root, "logs", "status.jsonl");
+    const packetPath = path.join(root, "logs", "build-unproven-evidence-1.md");
+    fs.writeFileSync(
+      statusPath,
+      [
+        { type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z", run: 1 },
+        {
+          type: "step-done",
+          workflow: "build",
+          step: "build-group-start",
+          group: 1,
+          parentSha: baseSha,
+          at: "2026-12-01T00:01:00Z",
+        },
+        {
+          type: "step-done",
+          workflow: "build",
+          step: "build-tests-red",
+          group: 1,
+          at: "2026-12-01T00:02:00Z",
+          tests: [
+            {
+              task: 1,
+              test: traversalPath,
+              testName: "escape",
+              state: "vacuous",
+              blob: null,
+              block: null,
+            },
+            {
+              task: 2,
+              test: symlinkPath,
+              testName: "escape",
+              state: "vacuous",
+              blob: null,
+              block: null,
+            },
+          ],
+        },
+      ]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+
+    vi.stubEnv("PATH", `${bin}:${String(process.env.PATH)}`);
+    const res = await runReplay(
+      [`--file=${statusPath}`, "--workflow=build", `--plan=${planPath}`, `--packet=${packetPath}`],
+      root,
+    );
+    expect(res.code).toBe(0);
+
+    const statusText = fs.readFileSync(statusPath, "utf-8");
+    const packetText = readIfExists(packetPath);
+    expect(statusText).not.toContain(canary);
+    expect(packetText).not.toContain(canary);
+    expect(fs.existsSync(runnerMarker)).toBe(false);
+
+    const receipts = readJsonl(statusPath).filter((r) => r.type === "test-replay-receipt");
+    expect(receipts.every((r) => r.candidatePassed === false)).toBe(true);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/test-proof.ts b/.bkit/core/engine/commands/workflow/test-proof.ts
index 79a63b393..a9c92d4e6 100644
--- a/.bkit/core/engine/commands/workflow/test-proof.ts
+++ b/.bkit/core/engine/commands/workflow/test-proof.ts
@@ -44,6 +44,7 @@ import {
   judgeGreen,
   judgeRed,
   redKey,
+  resolveContainedPath,
   sameTestName,
   type RedState,
   type RedTest,
@@ -168,8 +169,8 @@ function isLiveProofMatch(top: string, row: Record<string, unknown>): boolean {
   const test = typeof row.test === "string" ? row.test : null;
   const testName = typeof row.testName === "string" ? row.testName : null;
   if (test === null || testName === null) return false;
-  const abs = path.join(top, test);
-  if (!fs.existsSync(abs)) return false;
+  const abs = resolveContainedPath(top, test);
+  if (abs === null) return false;
   const buf = fs.readFileSync(abs);
   const candidateBlock = typeof row.candidateBlock === "string" ? row.candidateBlock : null;
   if (candidateBlock !== null) {
@@ -244,11 +245,15 @@ export function resolveOriginGroupStart(
   const visited = new Set<number>([target.task]);
   while (current !== undefined && typeof current.entry.from === "number") {
     const nextTask = current.entry.from;
-    if (visited.has(nextTask)) break;
+    if (visited.has(nextTask)) {
+      return { originTask, preFixSha: null, skipReason: "no-safe-base" };
+    }
     visited.add(nextTask);
     originTask = nextTask;
     const earlier = latestFor(nextTask);
-    if (earlier === undefined) break;
+    if (earlier === undefined) {
+      return { originTask, preFixSha: null, skipReason: "no-safe-base" };
+    }
     current = earlier;
   }
 
@@ -374,6 +379,15 @@ const scrubBound = (text: string | undefined, cwd: string, maxChars: number): st
   return sanitizeFenceToken(scrubSecrets(text, cwd)).slice(0, maxChars);
 };
 
+/** Return a backtick fence strictly longer than any contiguous backtick run in `text` (at least 3). */
+function collisionSafeFence(text: string): string {
+  let maxRun = 0;
+  for (const m of text.matchAll(/`+/g)) {
+    if (m[0].length > maxRun) maxRun = m[0].length;
+  }
+  return "`".repeat(Math.max(3, maxRun + 1));
+}
+
 /**
  * Seal one untrusted-fenced evidence packet covering every unproven test for `@bkit-build-test-proof`.
  * Wraps all untrusted JUnit output and test diffs in a single canonical untrusted fence.
@@ -415,10 +429,19 @@ export function sealEvidencePacket(input: {
       `- candidatePassed: ${it.candidatePassed}`,
     ];
     if (origMsg) lines.push(`- originalFailureMessage: ${origMsg}`);
-    if (origDetail) lines.push(`### originalFailureDetail\n\`\`\`text\n${origDetail}\n\`\`\``);
-    if (diff) lines.push(`### testDiff\n\`\`\`diff\n${diff}\n\`\`\``);
+    if (origDetail) {
+      const f = collisionSafeFence(origDetail);
+      lines.push(`### originalFailureDetail\n${f}text\n${origDetail}\n${f}`);
+    }
+    if (diff) {
+      const f = collisionSafeFence(diff);
+      lines.push(`### testDiff\n${f}diff\n${diff}\n${f}`);
+    }
     if (repMsg) lines.push(`- replayFailureMessage: ${repMsg}`);
-    if (repDetail) lines.push(`### replayFailureDetail\n\`\`\`text\n${repDetail}\n\`\`\``);
+    if (repDetail) {
+      const f = collisionSafeFence(repDetail);
+      lines.push(`### replayFailureDetail\n${f}text\n${repDetail}\n${f}`);
+    }
     return lines.join("\n");
   });
 
@@ -615,10 +638,18 @@ function parseVerdictArtifact(text: string):
 
   const body = text.slice(endMarker + "<!-- verdict:end -->".length);
   const headingRe = /^###\s+Task\s+(\d+)\s+[—-]\s+`([^`]+)`\s*::\s*`([^`]+)`\s*$/gm;
+  const anySubheadingRe = /^###\s+.*$/gm;
   const matches = [...body.matchAll(headingRe)];
+  const matchedStarts = new Set(matches.map((m) => m.index!));
   const items: ParsedVerdictItem[] = [];
   const malformed: Array<{ heading: string; reason: string }> = [];
 
+  for (const sub of body.matchAll(anySubheadingRe)) {
+    if (!matchedStarts.has(sub.index!)) {
+      malformed.push({ heading: sub[0].trim(), reason: "unparsed task heading" });
+    }
+  }
+
   for (let i = 0; i < matches.length; i++) {
     const m = matches[i]!;
     const start = m.index! + m[0].length;
@@ -749,36 +780,93 @@ function runApplyMode(
     actual: string;
   }> = [];
   let repairable = false;
-
-  for (const bad of parsed.malformed) {
+  let reviewerErrors = 0;
+
+  const recordReviewerError = (
+    task: number,
+    test: string,
+    testName: string,
+    reason: string,
+    expected: string,
+    actual: string,
+    frictionSubject: string,
+  ) => {
     repairable = true;
-    ctx.log(`[bkit-tests] replay reviewer output invalid (${verdictRel}): ${bad.reason}`);
+    reviewerErrors++;
+    ctx.log(`[bkit-tests] replay reviewer output invalid (${verdictRel}): ${reason}`);
     appendBestEffortToolFailure(
       top,
       workflow,
-      `Malformed test-proof entry: ${bad.reason}`,
-      bad.heading,
+      `Malformed test-proof entry: ${reason}`,
+      frictionSubject,
     );
     rejected.push({
-      task: 0,
-      test: "",
-      testName: bad.heading,
-      reason: bad.reason,
-      expected: "valid verdict block",
-      actual: "malformed",
+      task,
+      test,
+      testName,
+      reason,
+      expected,
+      actual,
     });
+  };
+
+  for (const bad of parsed.malformed) {
+    recordReviewerError(
+      0,
+      "",
+      bad.heading,
+      bad.reason,
+      "valid verdict block",
+      "malformed",
+      bad.heading,
+    );
   }
 
   const ownerRequiredKeys = new Set<string>();
   let hashDriftRefusals = 0;
 
+  if (receipts.size > 0 && parsed.items.length === 0 && parsed.malformed.length === 0) {
+    recordReviewerError(
+      0,
+      "",
+      "",
+      "empty verdict body (zero parsed task blocks)",
+      `${receipts.size} verdict block(s)`,
+      "0",
+      verdictRel,
+    );
+  }
+
+  const itemsByKey = new Map<string, ParsedVerdictItem[]>();
   for (const item of parsed.items) {
+    const key = redKey(item.task, item.test, item.testName);
+    const list = itemsByKey.get(key) ?? [];
+    list.push(item);
+    itemsByKey.set(key, list);
+  }
+
+  const seenKeys = new Set<string>();
+  for (const [key, group] of itemsByKey) {
+    seenKeys.add(key);
+    if (group.length > 1) {
+      const first = group[0]!;
+      recordReviewerError(
+        first.task,
+        first.test,
+        first.testName,
+        `duplicate verdict blocks for Task ${first.task} (${first.test} :: ${first.testName})`,
+        "1 verdict block",
+        `${group.length} verdict blocks`,
+        `${first.test} :: ${first.testName}`,
+      );
+      continue;
+    }
+    const item = group[0]!;
     if (item.proof === "OWNER_REQUIRED") {
-      ownerRequiredKeys.add(redKey(item.task, item.test, item.testName));
+      ownerRequiredKeys.add(key);
       continue;
     }
 
-    const key = redKey(item.task, item.test, item.testName);
     const receipt = receipts.get(key);
     const reject = (reason: string, expected: string, actual: string, isRepairable = false) => {
       if (isRepairable) repairable = true;
@@ -846,8 +934,8 @@ function runApplyMode(
     }
 
     // Live on-disk hash verification (block-first; whole-file blob + sha256 when candidateBlock === null).
-    const abs = path.join(top, receipt.test);
-    if (!fs.existsSync(abs)) {
+    const abs = resolveContainedPath(top, receipt.test);
+    if (abs === null) {
       reject("file-missing", receipt.candidateBlob, "missing", false);
       continue;
     }
@@ -919,7 +1007,20 @@ function runApplyMode(
     });
   }
 
-  if (ownerRequiredKeys.size > 0 || parsed.malformed.length > 0 || hashDriftRefusals > 0) {
+  for (const [key, receipt] of receipts) {
+    if (seenKeys.has(key)) continue;
+    recordReviewerError(
+      receipt.task,
+      receipt.test,
+      receipt.testName,
+      `omitted active receipt for Task ${receipt.task} (${receipt.test} :: ${receipt.testName})`,
+      "verdict block for active receipt",
+      "omitted",
+      `${receipt.test} :: ${receipt.testName}`,
+    );
+  }
+
+  if (ownerRequiredKeys.size > 0 || reviewerErrors > 0 || hashDriftRefusals > 0) {
     fs.appendFileSync(
       statusPath,
       appendLine({
@@ -929,7 +1030,7 @@ function runApplyMode(
         run: active.run,
         artifact: verdictRel,
         ownerRequired: ownerRequiredKeys.size,
-        reviewerErrors: parsed.malformed.length,
+        reviewerErrors,
         hashDriftRefusals,
       }),
       "utf-8",
@@ -1072,18 +1173,11 @@ export const testsReplayVerb: VerbSpec = {
         typeof r.testName !== "string"
       )
         continue;
-      if (
-        r.outcome === "red-replayed" &&
-        typeof r.candidateBlob === "string" &&
-        isGitObjectSha(r.candidateBlob)
-      ) {
-        newestBlob.set(normPath(r.test), r.candidateBlob);
-      }
       if (!isLiveProofMatch(top, r)) continue;
       liveProofs.set(redKey(r.task, normPath(r.test), r.testName), r);
     }
 
-    // Mirror `lockBaselines()`: a `block === null` entry locks against the file's newest recorded red/replayed blob.
+    // Mirror `lockBaselines()`: a `block === null` entry locks against the file's newest recorded red blob.
     for (const rec of redByKey.values()) {
       const newest = newestBlob.get(rec.entry.test);
       if (rec.entry.block === null && rec.entry.blob !== null && newest !== undefined) {
@@ -1125,8 +1219,8 @@ export const testsReplayVerb: VerbSpec = {
           redRec !== undefined &&
           (redRec.entry.state === "passed-accepted" || RED_PROVEN.has(redRec.entry.state))
         ) {
-          const abs = path.join(top, test);
-          if (fs.existsSync(abs)) {
+          const abs = resolveContainedPath(top, test);
+          if (abs !== null) {
             const buf = fs.readFileSync(abs);
             const block = redRec.entry.block ?? null;
             if (block !== null) {
@@ -1208,6 +1302,12 @@ export const testsReplayVerb: VerbSpec = {
       test: string,
       testName: string,
     ): { ok: true; passed: boolean } | { ok: false; lockWait: true } => {
+      if (resolveContainedPath(top, test) === null) {
+        ctx.log(
+          `[bkit-tests] replay candidate-check ${test} (${testName}): unsafe or missing test path`,
+        );
+        return { ok: true, passed: false };
+      }
       let cached = candidateCache.get(test);
       if (cached === undefined) {
         const ran = runTestFile(
@@ -1256,9 +1356,9 @@ export const testsReplayVerb: VerbSpec = {
 
     try {
       for (const u of unproven) {
-        const abs = path.join(top, u.test);
-        const fileExists = fs.existsSync(abs);
-        const buf = fileExists ? fs.readFileSync(abs) : Buffer.alloc(0);
+        const abs = resolveContainedPath(top, u.test);
+        const fileExists = abs !== null;
+        const buf = abs !== null ? fs.readFileSync(abs) : Buffer.alloc(0);
         const text = fileExists ? buf.toString("utf-8") : "";
         const candidateBlob = fileExists ? gitBlobSha(buf) : "";
         const candidateFileSha256 = fileExists ? sha256Hex(buf) : "";
diff --git a/.bkit/core/engine/commands/workflow/tests-base.test.ts b/.bkit/core/engine/commands/workflow/tests-base.test.ts
index 8b84baadf..574c58cdd 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.test.ts
@@ -1379,4 +1379,94 @@ describe("proveAtParent shared detached-worktree runner", () => {
     });
     expect(Number(span?.lockWaitMs)).toBeGreaterThan(0);
   });
+
+  it("refuses symlinked candidate overlay source escaping the checkout in proveAtParent", async () => {
+    const outsideDir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-outside-")));
+    tempDirs.push(outsideDir);
+    const outsideFile = path.join(outsideDir, "secret-outside.txt");
+    fs.writeFileSync(outsideFile, "OUT_OF_REPO_OVERLAY_CANARY\n");
+
+    const runnerMarker = path.join(outsideDir, "runner-invoked.marker");
+    const runner = [
+      "#!/bin/sh",
+      'if [ "$1" = "install" ]; then exit 0; fi',
+      'if [ "$1" = "bkit:test:file" ]; then',
+      `  printf "ran" > "${runnerMarker}"`,
+      '  printf "<testsuite><testcase name=\\"escape\\"/></testsuite>" > "$BKIT_TEST_REPORT"',
+      "  exit 0",
+      "fi",
+      "exit 0",
+    ].join("\n");
+    const { root, bin, git } = mkRepo(
+      {
+        scripts: { "bkit:test:file": "sh" },
+        bkit: { testing: { maxLoadPerCore: 0 } },
+      },
+      runner,
+    );
+    fs.mkdirSync(path.join(root, "tests"), { recursive: true });
+    fs.writeFileSync(path.join(root, "tests/escape.test.ts"), 'it("escape", () => {});\n');
+    git("add", "package.json", "tests/escape.test.ts");
+    git("commit", "-qm", "pre-fix");
+    const preFixSha = git("rev-parse", "HEAD");
+
+    // Replace candidate file with a symlink pointing outside the checkout.
+    fs.unlinkSync(path.join(root, "tests/escape.test.ts"));
+    fs.symlinkSync(outsideFile, path.join(root, "tests/escape.test.ts"));
+
+    const result = await proveAtParent({
+      top: root,
+      sha: preFixSha,
+      files: ["tests/escape.test.ts"],
+      overlayFrom: root,
+      logDir: path.join(root, ".logs"),
+      baseEnv: { ...process.env, PATH: `${bin}:${String(process.env.PATH)}` },
+    });
+    expect(result.ok).toBe(false);
+    expect(fs.existsSync(runnerMarker)).toBe(false);
+  });
+
+  it("refuses dangling symlink overlay destination escaping the worktree in proveAtParent", async () => {
+    const outsideDir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-outside-")));
+    tempDirs.push(outsideDir);
+    const outsideTarget = path.join(outsideDir, "dangling-write-target.test.ts");
+
+    const runner = [
+      "#!/bin/sh",
+      'if [ "$1" = "install" ]; then exit 0; fi',
+      'if [ "$1" = "bkit:test:file" ]; then',
+      '  printf "<testsuite><testcase name=\\"dangling\\"/></testsuite>" > "$BKIT_TEST_REPORT"',
+      "  exit 0",
+      "fi",
+      "exit 0",
+    ].join("\n");
+    const { root, bin, git } = mkRepo(
+      {
+        scripts: { "bkit:test:file": "sh" },
+        bkit: { testing: { maxLoadPerCore: 0 } },
+      },
+      runner,
+    );
+    fs.mkdirSync(path.join(root, "tests"), { recursive: true });
+    // Commit a dangling symlink at preFixSha pointing outside the checkout.
+    fs.symlinkSync(outsideTarget, path.join(root, "tests/dangling.test.ts"));
+    git("add", "package.json", "tests/dangling.test.ts");
+    git("commit", "-qm", "pre-fix-dangling");
+    const preFixSha = git("rev-parse", "HEAD");
+
+    // Replace with a normal file in the candidate checkout.
+    fs.unlinkSync(path.join(root, "tests/dangling.test.ts"));
+    fs.writeFileSync(path.join(root, "tests/dangling.test.ts"), 'it("dangling", () => {});\n');
+
+    const result = await proveAtParent({
+      top: root,
+      sha: preFixSha,
+      files: ["tests/dangling.test.ts"],
+      overlayFrom: root,
+      logDir: path.join(root, ".logs"),
+      baseEnv: { ...process.env, PATH: `${bin}:${String(process.env.PATH)}` },
+    });
+    expect(result.ok).toBe(false);
+    expect(fs.existsSync(outsideTarget)).toBe(false);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/tests-base.ts b/.bkit/core/engine/commands/workflow/tests-base.ts
index 0b07f5130..3e879fd88 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.ts
@@ -55,6 +55,7 @@ import {
 } from "./junit.js";
 import { resolveOwnerRepo } from "./repo.js";
 import { latestRuntimeRow } from "./runtime.js";
+import { resolveContainedPath, safeRelative } from "./test-identity.js";
 import { changedBetween } from "./tests-changed.js";
 import { copyListed, devBase, install } from "./worktrees.js";
 
@@ -76,14 +77,6 @@ export interface BaseVerdict {
   undetermined: number;
 }
 
-/** A repo-relative path with no `..` segment and no root, in `/` form; else null. */
-function safeRelative(p: string): string | null {
-  const norm = path.posix.normalize(p.replace(/\\/g, "/"));
-  if (norm === "." || norm.startsWith("/") || /^[a-z]:/i.test(norm)) return null;
-  if (norm.split("/").includes("..")) return null;
-  return norm;
-}
-
 /**
  * The tracked repo file a failing case ran in: its `file` attribute when that is a tracked
  * repo-relative path, else its `classname` when that is one, else the one tracked file whose
@@ -1371,9 +1364,33 @@ export async function proveAtParent(opts: ProveAtParentOptions): Promise<ProveAt
             remainingWaitS,
           };
         }
-        const src = path.join(overlayFrom, rel);
-        if (!fs.existsSync(src)) continue;
-        const dest = path.join(tmp, rel);
+        const rawSrc = path.join(overlayFrom, rel);
+        let srcPresent = false;
+        try {
+          fs.lstatSync(rawSrc);
+          srcPresent = true;
+        } catch {
+          srcPresent = false;
+        }
+        if (!srcPresent) continue;
+        const src = resolveContainedPath(overlayFrom, rel);
+        if (src === null) {
+          return {
+            ok: false,
+            reason: `unsafe test path escaping checkout: ${f}`,
+            files: out,
+            remainingWaitS,
+          };
+        }
+        const dest = resolveContainedPath(tmp, rel, { allowMissing: true });
+        if (dest === null) {
+          return {
+            ok: false,
+            reason: `unsafe replay destination escaping worktree: ${f}`,
+            files: out,
+            remainingWaitS,
+          };
+        }
         fs.mkdirSync(path.dirname(dest), { recursive: true });
         fs.copyFileSync(src, dest);
       }
@@ -1383,7 +1400,7 @@ export async function proveAtParent(opts: ProveAtParentOptions): Promise<ProveAt
     for (const [idx, f] of files.entries()) {
       const rel = safeRelative(f);
       if (rel === null) continue;
-      if (!fs.existsSync(path.join(tmp, rel))) continue;
+      if (resolveContainedPath(tmp, rel) === null) continue;
       const targetLog = path.join(logDir, `${idx}.log`);
       const ran = runTestFile(tmp, rel, targetLog, {
         base: baseEnv,
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index 268384bde..0ca83b250 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -8001,4 +8001,227 @@ describe("Step 7 red-failure capture and red-replayed folding", () => {
     const unprovenNames = (g.json.unproven as Array<{ name: string }>).map((u) => u.name);
     expect(unprovenNames).toEqual(["first check"]);
   });
+
+  it("keeps unproved block-null test drifted and unproven when a sibling test in the same file clears as red-replayed", async () => {
+    fs.writeFileSync(
+      path.join(cwd, "package.json"),
+      scripts({ [BKIT_TEST_FILE_SCRIPT]: "x", [SHALLOW]: "y" }),
+    );
+    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
+    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
+    const TEST = "src/block-null-sibling.test.ts";
+    const oldBody = [
+      'it("sibling proved", () => {',
+      "  expect(1).toBe(1);",
+      "});",
+      "",
+      'const label = "unproved dynamic";',
+      "it(label, () => {",
+      "  expect(2).toBe(2);",
+      "});",
+    ].join("\n");
+    const newBody = oldBody
+      .replace("expect(1).toBe(1);", "expect(10).toBe(10);")
+      .replace("expect(2).toBe(2);", "expect(20).toBe(20);");
+    fs.writeFileSync(path.join(cwd, TEST), oldBody);
+    const oldBlob = git("hash-object", "-w", TEST);
+    fs.writeFileSync(path.join(cwd, TEST), newBody);
+    const newBlob = git("hash-object", "-w", TEST);
+    const newSha256 = sha256(newBody);
+
+    const statusRows = [
+      { type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z", run: 1 },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-tests-red",
+        group: 1,
+        at: "2026-12-01T00:01:00Z",
+        tests: [
+          {
+            task: 1,
+            test: TEST,
+            testName: "sibling proved",
+            state: "vacuous",
+            blob: oldBlob,
+            block: blockHash(oldBody, "sibling proved"),
+          },
+          {
+            task: 2,
+            test: TEST,
+            testName: "unproved dynamic",
+            state: "red",
+            blob: oldBlob,
+            block: null,
+          },
+        ],
+      },
+      {
+        type: "test-proof",
+        workflow: "build",
+        run: 1,
+        at: "2026-12-01T00:05:00Z",
+        proofId: "proof-sibling",
+        evidenceHash: "d".repeat(64),
+        task: 1,
+        test: TEST,
+        testName: "sibling proved",
+        candidateBlob: newBlob,
+        candidateFileSha256: newSha256,
+        candidateBlock: blockHash(newBody, "sibling proved"),
+        outcome: "red-replayed",
+        originalRed: {
+          state: "vacuous",
+          blob: oldBlob,
+          block: blockHash(oldBody, "sibling proved"),
+        },
+        testDiff: "+  expect(10).toBe(10);",
+        preFixSha: "a".repeat(40),
+        replayFailure: { message: "expected 10" },
+        candidatePassed: true,
+        reviewer: {
+          artifact: "logs/build-test-proof-1.md",
+          verdict: "REPLAY_PROVEN",
+          assertion: "expect(10).toBe(10)",
+          rationale: "fails on pre-fix",
+        },
+      },
+    ];
+    fs.writeFileSync(
+      path.join(cwd, STATUS),
+      `${statusRows.map((r) => JSON.stringify(r)).join("\n")}\n`,
+    );
+    fs.writeFileSync(
+      path.join(cwd, "plan.md"),
+      [
+        "<!-- bkit:group 1 start -->",
+        "### TASK GROUP 1: G",
+        "<!-- bkit:task 1 start -->",
+        "- [ ] **TASK 1:** T1.",
+        "  - **DONE WHEN:** done",
+        "  - **TEST FIRST:**",
+        `    - \`${TEST}\` \`sibling proved\` fails on old`,
+        "<!-- bkit:task 1 end -->",
+        "<!-- bkit:task 2 start -->",
+        "- [ ] **TASK 2:** T2.",
+        "  - **DONE WHEN:** done",
+        "  - **TEST FIRST:**",
+        `    - \`${TEST}\` \`unproved dynamic\` fails on old`,
+        "<!-- bkit:task 2 end -->",
+        "<!-- bkit:group 1 end -->",
+      ].join("\n"),
+    );
+
+    const baselines = lockBaselines(statusRows, null);
+    expect(baselines.get(redKey(1, TEST, "sibling proved"))?.state).toBe("red-replayed");
+    expect(baselines.get(redKey(1, TEST, "sibling proved"))?.blob).toBe(newBlob);
+    expect(baselines.get(redKey(2, TEST, "unproved dynamic"))?.blob).toBe(oldBlob);
+
+    vi.stubEnv(
+      "FAKE_JUNIT",
+      '<testsuite><testcase name="sibling proved"/><testcase name="unproved dynamic"/></testsuite>',
+    );
+    const g = await run(
+      [
+        `--file=${STATUS}`,
+        "--workflow=build",
+        "--group=1",
+        "--plan=plan.md",
+        "--log=logs/green.md",
+      ],
+      cwd,
+      "green",
+    );
+    const unprovenNames = (g.json.unproven as Array<{ name: string }>).map((u) => u.name);
+    expect(unprovenNames).toEqual(["unproved dynamic"]);
+  });
+
+  it("refuses uncontained symlink paths on block-null live-hash checks in touchedTests and standing", async () => {
+    fs.writeFileSync(
+      path.join(cwd, "package.json"),
+      scripts({ [BKIT_TEST_FILE_SCRIPT]: "x", [SHALLOW]: "y" }),
+    );
+    git("add", "package.json");
+    git("commit", "-qm", "init");
+    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
+    const outsideDir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-out-hash-")));
+    const outsideFile = path.join(outsideDir, "outside.test.ts");
+    fs.writeFileSync(outsideFile, "OUTSIDE_CONTENT\n");
+    try {
+      const outsideBlob = spawnSync("git", ["hash-object", "-w", "--", outsideFile], {
+        cwd,
+        encoding: "utf-8",
+      }).stdout.trim();
+      fs.mkdirSync(path.join(cwd, "tests"), { recursive: true });
+      const symPath = "tests/escape-link.test.ts";
+      fs.symlinkSync(outsideFile, path.join(cwd, symPath));
+
+      const plan = [
+        "<!-- bkit:group 1 start -->",
+        "### TASK GROUP 1: G",
+        "<!-- bkit:task 1 start -->",
+        "- [ ] **TASK 1:** T1.",
+        "  - **DONE WHEN:** done",
+        "  - **TEST FIRST:**",
+        `    - \`${symPath}\` \`dynamic case\` fails on old`,
+        "<!-- bkit:task 1 end -->",
+        "<!-- bkit:group 1 end -->",
+      ].join("\n");
+      fs.writeFileSync(path.join(cwd, "plan.md"), plan);
+      const statusRows = [
+        { type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z", run: 1 },
+        {
+          type: "step-done",
+          workflow: "build",
+          step: "build-tests-red",
+          group: 1,
+          at: "2026-12-01T00:01:00Z",
+          tests: [
+            {
+              task: 1,
+              test: symPath,
+              testName: "dynamic case",
+              state: "red",
+              blob: outsideBlob,
+              block: null,
+            },
+          ],
+        },
+        {
+          type: "step-done",
+          workflow: "build",
+          step: "build-plan-tests",
+          status: "DONE",
+          group: 1,
+          at: "2026-12-01T00:02:00Z",
+        },
+      ];
+      fs.writeFileSync(
+        path.join(cwd, STATUS),
+        `${statusRows.map((r) => JSON.stringify(r)).join("\n")}\n`,
+      );
+
+      // touchedTests must NOT treat the symlink escaping the repo as matching outsideBlob.
+      const drifted = touchedTests(cwd, STATUS, "build", plan);
+      expect(drifted).toHaveLength(1);
+      expect(drifted[0]?.test).toBe(symPath);
+
+      // standing in `bkit tests red` must NOT skip the escaping symlink as still standing.
+      const redRes = await run(
+        [
+          `--file=${STATUS}`,
+          "--workflow=build",
+          "--group=1",
+          "--plan=plan.md",
+          "--log=logs/red.md",
+        ],
+        cwd,
+        "red",
+      );
+      expect(redRes.json, redRes.err).toBeDefined();
+      expect(redRes.json.skipped).toBe(0);
+    } finally {
+      fs.rmSync(outsideDir, { recursive: true, force: true });
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index 8b64b8e76..5224fa5f5 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -91,6 +91,7 @@ import {
   judgeRed,
   lineDiff,
   redKey,
+  resolveContainedPath,
   sameTestName,
   testBlock,
   testSpan,
@@ -638,6 +639,7 @@ export {
   judgeRed,
   lineDiff,
   redKey,
+  resolveContainedPath,
   sameTestName,
   testBlock,
   testSpan,
@@ -677,8 +679,8 @@ export function isLiveTestProof(top: string, row: Record<string, unknown>): bool
   const test = typeof row.test === "string" ? row.test : null;
   const testName = typeof row.testName === "string" ? row.testName : null;
   if (test === null || testName === null) return false;
-  const abs = path.join(top, test);
-  if (!fs.existsSync(abs)) return false;
+  const abs = resolveContainedPath(top, test);
+  if (abs === null) return false;
   const buf = fs.readFileSync(abs);
   const candidateBlock = typeof row.candidateBlock === "string" ? row.candidateBlock : null;
   if (candidateBlock !== null) {
@@ -833,7 +835,7 @@ export function lockBaselines(
   planned: Set<string> | null,
 ): Map<string, LockBaseline> {
   const out = new Map<string, LockBaseline>();
-  /** The newest blob any red or red-replayed proof recorded per test file (a later tests step's additions included). */
+  /** The newest blob any red step recorded per test file (a later tests step's additions included). */
   const newestBlob = new Map<string, { blob: string; at: string | undefined }>();
   const active = activeRunSlice(rows);
   for (let idx = 0; idx < rows.length; idx++) {
@@ -849,8 +851,6 @@ export function lockBaselines(
       const candidateBlob = typeof row.candidateBlob === "string" ? row.candidateBlob : null;
       const candidateBlock = typeof row.candidateBlock === "string" ? row.candidateBlock : null;
       if (task === null || test === null || testName === null) continue;
-      if (isGitObjectSha(candidateBlob))
-        newestBlob.set(test, { blob: candidateBlob, at: recordedAt });
       const key = redKey(task, test, testName);
       if (planned !== null && !planned.has(key)) continue;
       const earlier = out.get(key);
@@ -913,9 +913,17 @@ export function lockBaselines(
     }
   }
   // A test no line names (block null) is locked by its whole file, against the file's newest red blob.
+  // A `red-replayed` entry preserves its own `candidateBlob` instead of being overwritten by an earlier red blob.
   for (const b of out.values()) {
     const newest = newestBlob.get(b.test);
-    if (b.fromChange || b.block !== null || newest === undefined || b.blob === null) continue;
+    if (
+      b.fromChange ||
+      b.state === "red-replayed" ||
+      b.block !== null ||
+      newest === undefined ||
+      b.blob === null
+    )
+      continue;
     b.blob = newest.blob;
     b.text = newest.blob;
     b.origin = newest.blob;
@@ -1064,8 +1072,8 @@ export function touchedTests(
   const texts = new Map<string, string | null>();
   const textOf = (test: string) => {
     if (!texts.has(test)) {
-      const abs = path.join(top, test);
-      texts.set(test, fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null);
+      const abs = resolveContainedPath(top, test);
+      texts.set(test, abs !== null ? fs.readFileSync(abs, "utf-8") : null);
     }
     return texts.get(test)!;
   };
@@ -1132,7 +1140,14 @@ export function touchedTests(
         text = startFile.blob;
         runStart = true;
       }
-      if (git(top, ["hash-object", "--", t.test]) !== blob) hit(true);
+      const abs = resolveContainedPath(top, t.test);
+      const liveBlob = abs !== null ? git(top, ["hash-object", "--", abs]) : null;
+      if (
+        liveBlob === null
+          ? blob !== null || resolveContainedPath(top, t.test, { allowMissing: true }) === null
+          : liveBlob !== blob
+      )
+        hit(true);
       continue;
     }
     // A test whose lines differ at the run start from an earlier run's red is locked at its run-start lines.
@@ -1294,8 +1309,8 @@ function existingTestNames(
     if (s.kind !== "test") continue;
     for (const x of s.tests) {
       if (takenOver.has(redKey(t.task, x.test, x.name))) continue;
-      const abs = path.join(top, x.test);
-      if (!fs.existsSync(abs)) continue;
+      const abs = resolveContainedPath(top, x.test);
+      if (abs === null) continue;
       if (testBlock(fs.readFileSync(abs, "utf-8"), x.name) !== null)
         out.push({ line: t.testFirst?.line ?? t.line, task: t.task, test: x.test, name: x.name });
     }
@@ -2112,8 +2127,8 @@ function updatedEntry(
   const entry: Updated = { task, test: t.test, name: t.name, base, additive: null, diff: null };
   if (base === null) return entry;
   const shown = runGit(top, ["show", `${base}:${t.test}`]);
-  const abs = path.join(top, t.test);
-  if (!shown.ok || !fs.existsSync(abs)) return entry;
+  const abs = resolveContainedPath(top, t.test);
+  if (!shown.ok || abs === null) return entry;
   const was = testBlock(shown.stdout, t.name);
   const now = testBlock(fs.readFileSync(abs, "utf-8"), t.name);
   if (was === null || now === null) return entry;
@@ -3600,14 +3615,17 @@ export const testsCommand: CommandSpec = {
         // found, and rows from before per-test locking, stand while the whole file is unchanged.
         const proven = lockBaselines(workflowRows(status, workflow), null);
         const textOf = (test: string) => {
-          const abs = path.join(top, test);
-          return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
+          const abs = resolveContainedPath(top, test);
+          return abs !== null ? fs.readFileSync(abs, "utf-8") : null;
         };
         const standing = (t: RedTest) => {
           const earlier = proven.get(redKey(t.task, t.test, t.testName));
           if (earlier === undefined || !RED_PROVEN.has(earlier.state)) return false;
-          if (earlier.block === undefined || earlier.block === null)
-            return git(top, ["hash-object", "--", t.test]) === earlier.blob;
+          if (earlier.block === undefined || earlier.block === null) {
+            const abs = resolveContainedPath(top, t.test);
+            if (abs === null) return false;
+            return git(top, ["hash-object", "--", abs]) === earlier.blob;
+          }
           return blockHash(textOf(t.test), t.testName) === earlier.block;
         };
         const startSha = groupStartSha(status, workflow, group);
@@ -3690,7 +3708,7 @@ export const testsCommand: CommandSpec = {
         try {
           for (const file of [...new Set(tests.map((t) => t.test))]) {
             const mine = tests.filter((t) => t.test === file);
-            if (!fs.existsSync(path.join(top, file))) {
+            if (resolveContainedPath(top, file) === null) {
               for (const t of mine) {
                 t.state = "missing";
                 details.set(t, `\`${file}\` does not exist`);
@@ -4148,7 +4166,7 @@ export const testsCommand: CommandSpec = {
 
             // An honoured exception counts only from a human commit, so a test file it
             // names that does not exist is one the owner accepted as unwritten.
-            if (!fs.existsSync(path.join(top, t.test))) {
+            if (resolveContainedPath(top, t.test) === null) {
               if (clearing !== undefined) {
                 row.green = "accepted unwritten";
                 clearing.cleared.push(`the unwritten test \`${t.test}\` "${t.name}"`);
diff --git a/DETAILS.md b/DETAILS.md
index c410f0681..b57ce0786 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>373 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2842 symbols · 67 files"]
+    n_bkit_core_engine_commands["commands<br/>2846 symbols · 67 files"]
     n_bkit_core_engine_install["install<br/>581 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index 43b95e31f..66770baa9 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -816,12 +816,13 @@ function gateChecks(cwd, o) {
     else if (o.issue !== undefined) {
         throw new CommandError(EXIT.USAGE, "--issue needs --fid");
     }
+    const allowPendingPlaceholders = o.step === "build-test-proof";
     for (const [i, a] of [...o.artifacts, ...(o.derivedArtifacts ?? [])].entries()) {
         if (isUrl(a))
             continue;
         const problem = artifactProblem(cwd, a);
         add(`artifact ${a}`, problem, "present and non-empty");
-        if (problem || i >= o.artifacts.length)
+        if (problem || i >= o.artifacts.length || allowPendingPlaceholders)
             continue;
         const left = placeholderLines(path.resolve(cwd, a));
         add(`placeholders ${a}`, left.length ? `PENDING left on line(s) ${left.join(", ")}` : undefined, "none left");
diff --git a/dist/commands/workflow/test-identity.js b/dist/commands/workflow/test-identity.js
index 55a40e56f..b73d7bd17 100644
--- a/dist/commands/workflow/test-identity.js
+++ b/dist/commands/workflow/test-identity.js
@@ -51,15 +51,18 @@ const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
 const COMMENT = /^(?:\/\/|\/\*|\*|#|--|<!--)/;
 /** A line opening a suite (`describe`, `context`, `suite`, a class), not a test. */
 const SUITE = /^(?:[\w$]+\.)?(?:describe|context|suite|class)\b/;
+/** A string-literal variable declaration (`const label = "name"`): holds a title value, not a test block. */
+const STRING_VAR_DECL = /^(?:export\s+)?(?:const|let|var)\s+[\w$]+\s*=\s*["'`]/;
 /**
- * The first line `matches` that is no comment and opens no suite; else the first matching
- * suite line, so a suite that alone carries the name still yields a block; else -1.
+ * The first line `matches` that is no comment, no string-literal variable declaration and opens
+ * no suite; else the first matching suite line, so a suite that alone carries the name still
+ * yields a block; else -1.
  */
 function testStart(lines, matches) {
     let suite = -1;
     for (let i = 0; i < lines.length; i++) {
         const line = lines[i].trimStart();
-        if (!matches(lines[i]) || COMMENT.test(line))
+        if (!matches(lines[i]) || COMMENT.test(line) || STRING_VAR_DECL.test(line))
             continue;
         if (!SUITE.test(line))
             return i;
@@ -277,6 +280,86 @@ export function lineDiff(before, after) {
     }
     return { text: out.join("\n"), removed, added };
 }
+/** A repo-relative path with no `..` segment, no NUL byte, and no root/drive prefix, in `/` form; else null. */
+export function safeRelative(p) {
+    if (p.includes("\0"))
+        return null;
+    const norm = path.posix.normalize(p.replace(/\\/g, "/"));
+    if (norm === "." || norm === "" || norm.startsWith("/") || /^[a-z]:/i.test(norm))
+        return null;
+    if (norm.split("/").includes(".."))
+        return null;
+    return norm;
+}
+function isWithinRoot(target, rootReal) {
+    const rel = path.relative(rootReal, target);
+    return rel !== "" && !rel.startsWith("..") && !path.isAbsolute(rel);
+}
+/**
+ * Resolve `relPath` inside `root`, rejecting traversal (`..`), absolute/drive paths, NUL bytes,
+ * and symlinks whose resolved `realpath` escapes `root`. Returns the contained absolute path
+ * (real path for existing files, or validated target path when `allowMissing: true`), else null.
+ */
+export function resolveContainedPath(root, relPath, opts) {
+    const rel = safeRelative(relPath);
+    if (rel === null)
+        return null;
+    let rootReal;
+    try {
+        rootReal = fs.realpathSync(root);
+    }
+    catch {
+        return null;
+    }
+    const segments = rel.split("/");
+    const candidate = path.resolve(rootReal, ...segments);
+    if (!isWithinRoot(candidate, rootReal))
+        return null;
+    if (!opts?.allowMissing) {
+        try {
+            const targetReal = fs.realpathSync(candidate);
+            if (!isWithinRoot(targetReal, rootReal))
+                return null;
+            return targetReal;
+        }
+        catch {
+            return null;
+        }
+    }
+    // Walk top-down so dangling leaf or parent symlinks fail closed instead of falling through ENOENT.
+    let cur = rootReal;
+    for (let i = 0; i < segments.length; i += 1) {
+        const next = path.join(cur, segments[i]);
+        let stat;
+        try {
+            stat = fs.lstatSync(next);
+        }
+        catch (err) {
+            if (err?.code !== "ENOENT")
+                return null;
+            const tail = path.resolve(cur, ...segments.slice(i));
+            return isWithinRoot(tail, rootReal) ? tail : null;
+        }
+        if (stat.isSymbolicLink()) {
+            let resolved;
+            try {
+                resolved = fs.realpathSync(next);
+            }
+            catch {
+                return null;
+            }
+            if (resolved !== rootReal && !isWithinRoot(resolved, rootReal))
+                return null;
+            if (i === segments.length - 1 && !isWithinRoot(resolved, rootReal))
+                return null;
+            cur = resolved;
+        }
+        else {
+            cur = next;
+        }
+    }
+    return isWithinRoot(cur, rootReal) ? cur : null;
+}
 /**
  * The line diff of the test's own lines from the baseline text `blob` to the file now, and
  * whether it only adds lines; null when either side cannot be read.
@@ -284,8 +367,8 @@ export function lineDiff(before, after) {
 export function baselineDiff(top, blob, test, name) {
     // A null blob is a red that recorded the file `missing`: every line of the test is added.
     const was = blob === null ? "" : testBlock(blobText(top, blob), name);
-    const abs = path.join(top, test);
-    const now = fs.existsSync(abs) ? testBlock(fs.readFileSync(abs, "utf-8"), name) : null;
+    const abs = resolveContainedPath(top, test);
+    const now = abs !== null ? testBlock(fs.readFileSync(abs, "utf-8"), name) : null;
     if (was === null || now === null)
         return null;
     const d = lineDiff(was, now);
diff --git a/dist/commands/workflow/test-proof.js b/dist/commands/workflow/test-proof.js
index 69b0a48dc..a99ce11b3 100644
--- a/dist/commands/workflow/test-proof.js
+++ b/dist/commands/workflow/test-proof.js
@@ -19,7 +19,7 @@ import { derivedTestMatrix, parsePlanBlocks, testTier } from "./plan-blocks.js";
 import { latestRuntimeRow } from "./runtime.js";
 import { FENCE_CLOSE, FENCE_OPEN, fenced, scrubSecrets } from "./scrub-secrets.js";
 import { EXIT_NO_STATUS, FILE_FLAG, WORKFLOW_FLAG, readStatusRows, statusFile, str, } from "./status.js";
-import { RED_PROVEN, RED_STEP, baselineDiff, blockHash, isGitObjectSha, isNamedCase, judgeGreen, judgeRed, redKey, sameTestName, } from "./test-identity.js";
+import { RED_PROVEN, RED_STEP, baselineDiff, blockHash, isGitObjectSha, isNamedCase, judgeGreen, judgeRed, redKey, resolveContainedPath, sameTestName, } from "./test-identity.js";
 import { proveAtParent } from "./tests-base.js";
 const MAX_FAILURE_MESSAGE_CHARS = 500;
 const MAX_FAILURE_DETAIL_CHARS = 2_000;
@@ -51,8 +51,8 @@ function isLiveProofMatch(top, row) {
     const testName = typeof row.testName === "string" ? row.testName : null;
     if (test === null || testName === null)
         return false;
-    const abs = path.join(top, test);
-    if (!fs.existsSync(abs))
+    const abs = resolveContainedPath(top, test);
+    if (abs === null)
         return false;
     const buf = fs.readFileSync(abs);
     const candidateBlock = typeof row.candidateBlock === "string" ? row.candidateBlock : null;
@@ -111,13 +111,15 @@ export function resolveOriginGroupStart(top, statusPath, rows, workflow, target)
     const visited = new Set([target.task]);
     while (current !== undefined && typeof current.entry.from === "number") {
         const nextTask = current.entry.from;
-        if (visited.has(nextTask))
-            break;
+        if (visited.has(nextTask)) {
+            return { originTask, preFixSha: null, skipReason: "no-safe-base" };
+        }
         visited.add(nextTask);
         originTask = nextTask;
         const earlier = latestFor(nextTask);
-        if (earlier === undefined)
-            break;
+        if (earlier === undefined) {
+            return { originTask, preFixSha: null, skipReason: "no-safe-base" };
+        }
         current = earlier;
     }
     if (current === undefined) {
@@ -190,6 +192,15 @@ const scrubBound = (text, cwd, maxChars) => {
         return "";
     return sanitizeFenceToken(scrubSecrets(text, cwd)).slice(0, maxChars);
 };
+/** Return a backtick fence strictly longer than any contiguous backtick run in `text` (at least 3). */
+function collisionSafeFence(text) {
+    let maxRun = 0;
+    for (const m of text.matchAll(/`+/g)) {
+        if (m[0].length > maxRun)
+            maxRun = m[0].length;
+    }
+    return "`".repeat(Math.max(3, maxRun + 1));
+}
 /**
  * Seal one untrusted-fenced evidence packet covering every unproven test for `@bkit-build-test-proof`.
  * Wraps all untrusted JUnit output and test diffs in a single canonical untrusted fence.
@@ -224,14 +235,20 @@ export function sealEvidencePacket(input) {
         ];
         if (origMsg)
             lines.push(`- originalFailureMessage: ${origMsg}`);
-        if (origDetail)
-            lines.push(`### originalFailureDetail\n\`\`\`text\n${origDetail}\n\`\`\``);
-        if (diff)
-            lines.push(`### testDiff\n\`\`\`diff\n${diff}\n\`\`\``);
+        if (origDetail) {
+            const f = collisionSafeFence(origDetail);
+            lines.push(`### originalFailureDetail\n${f}text\n${origDetail}\n${f}`);
+        }
+        if (diff) {
+            const f = collisionSafeFence(diff);
+            lines.push(`### testDiff\n${f}diff\n${diff}\n${f}`);
+        }
         if (repMsg)
             lines.push(`- replayFailureMessage: ${repMsg}`);
-        if (repDetail)
-            lines.push(`### replayFailureDetail\n\`\`\`text\n${repDetail}\n\`\`\``);
+        if (repDetail) {
+            const f = collisionSafeFence(repDetail);
+            lines.push(`### replayFailureDetail\n${f}text\n${repDetail}\n${f}`);
+        }
         return lines.join("\n");
     });
     const wrapped = fenced(Buffer.from(`${untrustedSections.join("\n\n")}\n`, "utf-8")).toString("utf-8");
@@ -361,9 +378,16 @@ function parseVerdictArtifact(text) {
     }
     const body = text.slice(endMarker + "<!-- verdict:end -->".length);
     const headingRe = /^###\s+Task\s+(\d+)\s+[—-]\s+`([^`]+)`\s*::\s*`([^`]+)`\s*$/gm;
+    const anySubheadingRe = /^###\s+.*$/gm;
     const matches = [...body.matchAll(headingRe)];
+    const matchedStarts = new Set(matches.map((m) => m.index));
     const items = [];
     const malformed = [];
+    for (const sub of body.matchAll(anySubheadingRe)) {
+        if (!matchedStarts.has(sub.index)) {
+            malformed.push({ heading: sub[0].trim(), reason: "unparsed task heading" });
+        }
+    }
     for (let i = 0; i < matches.length; i++) {
         const m = matches[i];
         const start = m.index + m[0].length;
@@ -459,27 +483,49 @@ function runApplyMode(ctx, top, statusPath, workflow, rows) {
     const applied = [];
     const rejected = [];
     let repairable = false;
-    for (const bad of parsed.malformed) {
+    let reviewerErrors = 0;
+    const recordReviewerError = (task, test, testName, reason, expected, actual, frictionSubject) => {
         repairable = true;
-        ctx.log(`[bkit-tests] replay reviewer output invalid (${verdictRel}): ${bad.reason}`);
-        appendBestEffortToolFailure(top, workflow, `Malformed test-proof entry: ${bad.reason}`, bad.heading);
+        reviewerErrors++;
+        ctx.log(`[bkit-tests] replay reviewer output invalid (${verdictRel}): ${reason}`);
+        appendBestEffortToolFailure(top, workflow, `Malformed test-proof entry: ${reason}`, frictionSubject);
         rejected.push({
-            task: 0,
-            test: "",
-            testName: bad.heading,
-            reason: bad.reason,
-            expected: "valid verdict block",
-            actual: "malformed",
+            task,
+            test,
+            testName,
+            reason,
+            expected,
+            actual,
         });
+    };
+    for (const bad of parsed.malformed) {
+        recordReviewerError(0, "", bad.heading, bad.reason, "valid verdict block", "malformed", bad.heading);
     }
     const ownerRequiredKeys = new Set();
     let hashDriftRefusals = 0;
+    if (receipts.size > 0 && parsed.items.length === 0 && parsed.malformed.length === 0) {
+        recordReviewerError(0, "", "", "empty verdict body (zero parsed task blocks)", `${receipts.size} verdict block(s)`, "0", verdictRel);
+    }
+    const itemsByKey = new Map();
     for (const item of parsed.items) {
+        const key = redKey(item.task, item.test, item.testName);
+        const list = itemsByKey.get(key) ?? [];
+        list.push(item);
+        itemsByKey.set(key, list);
+    }
+    const seenKeys = new Set();
+    for (const [key, group] of itemsByKey) {
+        seenKeys.add(key);
+        if (group.length > 1) {
+            const first = group[0];
+            recordReviewerError(first.task, first.test, first.testName, `duplicate verdict blocks for Task ${first.task} (${first.test} :: ${first.testName})`, "1 verdict block", `${group.length} verdict blocks`, `${first.test} :: ${first.testName}`);
+            continue;
+        }
+        const item = group[0];
         if (item.proof === "OWNER_REQUIRED") {
-            ownerRequiredKeys.add(redKey(item.task, item.test, item.testName));
+            ownerRequiredKeys.add(key);
             continue;
         }
-        const key = redKey(item.task, item.test, item.testName);
         const receipt = receipts.get(key);
         const reject = (reason, expected, actual, isRepairable = false) => {
             if (isRepairable)
@@ -531,8 +577,8 @@ function runApplyMode(ctx, top, statusPath, workflow, rows) {
             }
         }
         // Live on-disk hash verification (block-first; whole-file blob + sha256 when candidateBlock === null).
-        const abs = path.join(top, receipt.test);
-        if (!fs.existsSync(abs)) {
+        const abs = resolveContainedPath(top, receipt.test);
+        if (abs === null) {
             reject("file-missing", receipt.candidateBlob, "missing", false);
             continue;
         }
@@ -601,7 +647,12 @@ function runApplyMode(ctx, top, statusPath, workflow, rows) {
             proofId,
         });
     }
-    if (ownerRequiredKeys.size > 0 || parsed.malformed.length > 0 || hashDriftRefusals > 0) {
+    for (const [key, receipt] of receipts) {
+        if (seenKeys.has(key))
+            continue;
+        recordReviewerError(receipt.task, receipt.test, receipt.testName, `omitted active receipt for Task ${receipt.task} (${receipt.test} :: ${receipt.testName})`, "verdict block for active receipt", "omitted", `${receipt.test} :: ${receipt.testName}`);
+    }
+    if (ownerRequiredKeys.size > 0 || reviewerErrors > 0 || hashDriftRefusals > 0) {
         fs.appendFileSync(statusPath, appendLine({
             type: "test-proof-apply",
             workflow,
@@ -609,7 +660,7 @@ function runApplyMode(ctx, top, statusPath, workflow, rows) {
             run: active.run,
             artifact: verdictRel,
             ownerRequired: ownerRequiredKeys.size,
-            reviewerErrors: parsed.malformed.length,
+            reviewerErrors,
             hashDriftRefusals,
         }), "utf-8");
     }
@@ -736,16 +787,11 @@ export const testsReplayVerb = {
                 typeof r.test !== "string" ||
                 typeof r.testName !== "string")
                 continue;
-            if (r.outcome === "red-replayed" &&
-                typeof r.candidateBlob === "string" &&
-                isGitObjectSha(r.candidateBlob)) {
-                newestBlob.set(normPath(r.test), r.candidateBlob);
-            }
             if (!isLiveProofMatch(top, r))
                 continue;
             liveProofs.set(redKey(r.task, normPath(r.test), r.testName), r);
         }
-        // Mirror `lockBaselines()`: a `block === null` entry locks against the file's newest recorded red/replayed blob.
+        // Mirror `lockBaselines()`: a `block === null` entry locks against the file's newest recorded red blob.
         for (const rec of redByKey.values()) {
             const newest = newestBlob.get(rec.entry.test);
             if (rec.entry.block === null && rec.entry.blob !== null && newest !== undefined) {
@@ -774,8 +820,8 @@ export const testsReplayVerb = {
                 let isProven = false;
                 if (redRec !== undefined &&
                     (redRec.entry.state === "passed-accepted" || RED_PROVEN.has(redRec.entry.state))) {
-                    const abs = path.join(top, test);
-                    if (fs.existsSync(abs)) {
+                    const abs = resolveContainedPath(top, test);
+                    if (abs !== null) {
                         const buf = fs.readFileSync(abs);
                         const block = redRec.entry.block ?? null;
                         if (block !== null) {
@@ -833,6 +879,10 @@ export const testsReplayVerb = {
         const batches = new Map();
         const distinctShas = new Map();
         const verifyCandidate = (test, testName) => {
+            if (resolveContainedPath(top, test) === null) {
+                ctx.log(`[bkit-tests] replay candidate-check ${test} (${testName}): unsafe or missing test path`);
+                return { ok: true, passed: false };
+            }
             let cached = candidateCache.get(test);
             if (cached === undefined) {
                 const ran = runTestFile(top, test, path.join(candidateLogDir, `${candidateCache.size}.log`), { budgetS: remainingWaitS, note: ctx.log });
@@ -873,9 +923,9 @@ export const testsReplayVerb = {
         };
         try {
             for (const u of unproven) {
-                const abs = path.join(top, u.test);
-                const fileExists = fs.existsSync(abs);
-                const buf = fileExists ? fs.readFileSync(abs) : Buffer.alloc(0);
+                const abs = resolveContainedPath(top, u.test);
+                const fileExists = abs !== null;
+                const buf = abs !== null ? fs.readFileSync(abs) : Buffer.alloc(0);
                 const text = fileExists ? buf.toString("utf-8") : "";
                 const candidateBlob = fileExists ? gitBlobSha(buf) : "";
                 const candidateFileSha256 = fileExists ? sha256Hex(buf) : "";
diff --git a/dist/commands/workflow/tests-base.js b/dist/commands/workflow/tests-base.js
index 2fe05ac2c..faf2fc17b 100644
--- a/dist/commands/workflow/tests-base.js
+++ b/dist/commands/workflow/tests-base.js
@@ -23,17 +23,9 @@ import { classifyLockOutcome, CommandError, EXIT, git, mainCheckoutRoot, outboxR
 import { caseLabel, checkoutRelPath, failedTestsField, fileHash, parseJunit, publishTargetProblem, readFailureReports, reportFailures, resolveLoadBudgetS, resolvePreservingLeaf, resolveSpanTestMs, appendTestSpan, runTestFile, testsLockStatus, } from "./junit.js";
 import { resolveOwnerRepo } from "./repo.js";
 import { latestRuntimeRow } from "./runtime.js";
+import { resolveContainedPath, safeRelative } from "./test-identity.js";
 import { changedBetween } from "./tests-changed.js";
 import { copyListed, devBase, install } from "./worktrees.js";
-/** A repo-relative path with no `..` segment and no root, in `/` form; else null. */
-function safeRelative(p) {
-    const norm = path.posix.normalize(p.replace(/\\/g, "/"));
-    if (norm === "." || norm.startsWith("/") || /^[a-z]:/i.test(norm))
-        return null;
-    if (norm.split("/").includes(".."))
-        return null;
-    return norm;
-}
 /**
  * The tracked repo file a failing case ran in: its `file` attribute when that is a tracked
  * repo-relative path, else its `classname` when that is one, else the one tracked file whose
@@ -1086,10 +1078,35 @@ export async function proveAtParent(opts) {
                         remainingWaitS,
                     };
                 }
-                const src = path.join(overlayFrom, rel);
-                if (!fs.existsSync(src))
+                const rawSrc = path.join(overlayFrom, rel);
+                let srcPresent = false;
+                try {
+                    fs.lstatSync(rawSrc);
+                    srcPresent = true;
+                }
+                catch {
+                    srcPresent = false;
+                }
+                if (!srcPresent)
                     continue;
-                const dest = path.join(tmp, rel);
+                const src = resolveContainedPath(overlayFrom, rel);
+                if (src === null) {
+                    return {
+                        ok: false,
+                        reason: `unsafe test path escaping checkout: ${f}`,
+                        files: out,
+                        remainingWaitS,
+                    };
+                }
+                const dest = resolveContainedPath(tmp, rel, { allowMissing: true });
+                if (dest === null) {
+                    return {
+                        ok: false,
+                        reason: `unsafe replay destination escaping worktree: ${f}`,
+                        files: out,
+                        remainingWaitS,
+                    };
+                }
                 fs.mkdirSync(path.dirname(dest), { recursive: true });
                 fs.copyFileSync(src, dest);
             }
@@ -1099,7 +1116,7 @@ export async function proveAtParent(opts) {
             const rel = safeRelative(f);
             if (rel === null)
                 continue;
-            if (!fs.existsSync(path.join(tmp, rel)))
+            if (resolveContainedPath(tmp, rel) === null)
                 continue;
             const targetLog = path.join(logDir, `${idx}.log`);
             const ran = runTestFile(tmp, rel, targetLog, {
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index 693c8dbb1..39ad10bc5 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -35,7 +35,7 @@ import { FILE_FLAG, GROUP_FLAG, WORKFLOW_FLAG, positiveInt, readStatusRows, read
 import { CODE_SPAN, NO_MARKERS_REASON, derivedTestMatrix, fenceNeverClosed, isEngineAppendedGroupTitle, parsePlanBlocks, reuseInventory, spanValue, supersessionInventory, } from "./plan-blocks.js";
 import { PLAN_TESTS_STEP, writeStepRow } from "./steps.js";
 import { scrubSecrets } from "./scrub-secrets.js";
-import { RED_PROVEN, RED_STEP, baselineDiff, blobText, blockHash, isGitObjectSha, isNamedCase, judgeGreen, judgeRed, lineDiff, redKey, sameTestName, testBlock, testSpan, } from "./test-identity.js";
+import { RED_PROVEN, RED_STEP, baselineDiff, blobText, blockHash, isGitObjectSha, isNamedCase, judgeGreen, judgeRed, lineDiff, redKey, resolveContainedPath, sameTestName, testBlock, testSpan, } from "./test-identity.js";
 import { activeRunStart } from "./counters.js";
 import { resolveGroupStartSha } from "./open-decision.js";
 import { BKIT_LOAD_CHECKED, FAILED_TESTS_CAP, REPORT_ENV, caseLabel, checkoutRelPath, failedTestsField, fileHash, inventoryJunitReports, reportFailures, publishTargetProblem, resolveLoadBudgetS, resolvePreservingLeaf, resolveSpanTestMs, appendTestSpan, runGateUnderLock, runTestFile, runToLog, testsLockStatus, waitForRoom, } from "./junit.js";
@@ -416,7 +416,7 @@ function appendTestRun(top, file, r, displayArg = file) {
 // ---------------------------------------------------------------------------
 // Test-first: JUnit reading, plan `Test first:` lines, red / green judgement
 // ---------------------------------------------------------------------------
-export { RED_PROVEN, RED_STEP, baselineDiff, blockHash, isGitObjectSha, isNamedCase, judgeGreen, judgeRed, lineDiff, redKey, sameTestName, testBlock, testSpan, };
+export { RED_PROVEN, RED_STEP, baselineDiff, blockHash, isGitObjectSha, isNamedCase, judgeGreen, judgeRed, lineDiff, redKey, resolveContainedPath, sameTestName, testBlock, testSpan, };
 /** The status row step `steps finish` writes for a contradicted planned test: one row per takeover task it adds. */
 export const TAKEOVER_STEP = "build-takeover";
 /** A red row's `tests`, as written. */
@@ -439,8 +439,8 @@ export function isLiveTestProof(top, row) {
     const testName = typeof row.testName === "string" ? row.testName : null;
     if (test === null || testName === null)
         return false;
-    const abs = path.join(top, test);
-    if (!fs.existsSync(abs))
+    const abs = resolveContainedPath(top, test);
+    if (abs === null)
         return false;
     const buf = fs.readFileSync(abs);
     const candidateBlock = typeof row.candidateBlock === "string" ? row.candidateBlock : null;
@@ -549,7 +549,7 @@ export { runPlanPath } from "./open-decision.js";
  */
 export function lockBaselines(rows, planned) {
     const out = new Map();
-    /** The newest blob any red or red-replayed proof recorded per test file (a later tests step's additions included). */
+    /** The newest blob any red step recorded per test file (a later tests step's additions included). */
     const newestBlob = new Map();
     const active = activeRunSlice(rows);
     for (let idx = 0; idx < rows.length; idx++) {
@@ -567,8 +567,6 @@ export function lockBaselines(rows, planned) {
             const candidateBlock = typeof row.candidateBlock === "string" ? row.candidateBlock : null;
             if (task === null || test === null || testName === null)
                 continue;
-            if (isGitObjectSha(candidateBlob))
-                newestBlob.set(test, { blob: candidateBlob, at: recordedAt });
             const key = redKey(task, test, testName);
             if (planned !== null && !planned.has(key))
                 continue;
@@ -635,9 +633,14 @@ export function lockBaselines(rows, planned) {
         }
     }
     // A test no line names (block null) is locked by its whole file, against the file's newest red blob.
+    // A `red-replayed` entry preserves its own `candidateBlob` instead of being overwritten by an earlier red blob.
     for (const b of out.values()) {
         const newest = newestBlob.get(b.test);
-        if (b.fromChange || b.block !== null || newest === undefined || b.blob === null)
+        if (b.fromChange ||
+            b.state === "red-replayed" ||
+            b.block !== null ||
+            newest === undefined ||
+            b.blob === null)
             continue;
         b.blob = newest.blob;
         b.text = newest.blob;
@@ -762,8 +765,8 @@ export function touchedTests(top, file, workflow, plan) {
     const texts = new Map();
     const textOf = (test) => {
         if (!texts.has(test)) {
-            const abs = path.join(top, test);
-            texts.set(test, fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null);
+            const abs = resolveContainedPath(top, test);
+            texts.set(test, abs !== null ? fs.readFileSync(abs, "utf-8") : null);
         }
         return texts.get(test);
     };
@@ -832,7 +835,11 @@ export function touchedTests(top, file, workflow, plan) {
                 text = startFile.blob;
                 runStart = true;
             }
-            if (git(top, ["hash-object", "--", t.test]) !== blob)
+            const abs = resolveContainedPath(top, t.test);
+            const liveBlob = abs !== null ? git(top, ["hash-object", "--", abs]) : null;
+            if (liveBlob === null
+                ? blob !== null || resolveContainedPath(top, t.test, { allowMissing: true }) === null
+                : liveBlob !== blob)
                 hit(true);
             continue;
         }
@@ -954,8 +961,8 @@ function existingTestNames(text, top) {
         for (const x of s.tests) {
             if (takenOver.has(redKey(t.task, x.test, x.name)))
                 continue;
-            const abs = path.join(top, x.test);
-            if (!fs.existsSync(abs))
+            const abs = resolveContainedPath(top, x.test);
+            if (abs === null)
                 continue;
             if (testBlock(fs.readFileSync(abs, "utf-8"), x.name) !== null)
                 out.push({ line: t.testFirst?.line ?? t.line, task: t.task, test: x.test, name: x.name });
@@ -1580,8 +1587,8 @@ function updatedEntry(top, task, t, base) {
     if (base === null)
         return entry;
     const shown = runGit(top, ["show", `${base}:${t.test}`]);
-    const abs = path.join(top, t.test);
-    if (!shown.ok || !fs.existsSync(abs))
+    const abs = resolveContainedPath(top, t.test);
+    if (!shown.ok || abs === null)
         return entry;
     const was = testBlock(shown.stdout, t.name);
     const now = testBlock(fs.readFileSync(abs, "utf-8"), t.name);
@@ -2810,15 +2817,19 @@ export const testsCommand = {
                 // found, and rows from before per-test locking, stand while the whole file is unchanged.
                 const proven = lockBaselines(workflowRows(status, workflow), null);
                 const textOf = (test) => {
-                    const abs = path.join(top, test);
-                    return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
+                    const abs = resolveContainedPath(top, test);
+                    return abs !== null ? fs.readFileSync(abs, "utf-8") : null;
                 };
                 const standing = (t) => {
                     const earlier = proven.get(redKey(t.task, t.test, t.testName));
                     if (earlier === undefined || !RED_PROVEN.has(earlier.state))
                         return false;
-                    if (earlier.block === undefined || earlier.block === null)
-                        return git(top, ["hash-object", "--", t.test]) === earlier.blob;
+                    if (earlier.block === undefined || earlier.block === null) {
+                        const abs = resolveContainedPath(top, t.test);
+                        if (abs === null)
+                            return false;
+                        return git(top, ["hash-object", "--", abs]) === earlier.blob;
+                    }
                     return blockHash(textOf(t.test), t.testName) === earlier.block;
                 };
                 const startSha = groupStartSha(status, workflow, group);
@@ -2899,7 +2910,7 @@ export const testsCommand = {
                 try {
                     for (const file of [...new Set(tests.map((t) => t.test))]) {
                         const mine = tests.filter((t) => t.test === file);
-                        if (!fs.existsSync(path.join(top, file))) {
+                        if (resolveContainedPath(top, file) === null) {
                             for (const t of mine) {
                                 t.state = "missing";
                                 details.set(t, `\`${file}\` does not exist`);
@@ -3302,7 +3313,7 @@ export const testsCommand = {
                         }
                         // An honoured exception counts only from a human commit, so a test file it
                         // names that does not exist is one the owner accepted as unwritten.
-                        if (!fs.existsSync(path.join(top, t.test))) {
+                        if (resolveContainedPath(top, t.test) === null) {
                             if (clearing !== undefined) {
                                 row.green = "accepted unwritten";
                                 clearing.cleared.push(`the unwritten test \`${t.test}\` "${t.name}"`);
diff --git a/docs/capabilities.md b/docs/capabilities.md
index c231f7d66..52818f008 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>373 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2842 symbols · 67 files"]
+    n_bkit_core_engine_commands["commands<br/>2846 symbols · 67 files"]
     n_bkit_core_engine_install["install<br/>581 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -313,10 +313,10 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_summary["summary<br/>40 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>13 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tasks["tasks<br/>36 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_test_identity["test-identity<br/>31 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_test_proof["test-proof<br/>31 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_test_identity["test-identity<br/>34 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_test_proof["test-proof<br/>33 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests["tests<br/>136 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>50 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>49 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>22 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_time_split["time-split<br/>22 symbols · 1 files"]
@@ -376,9 +376,9 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_ledgers -->|46| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tests_base -->|45| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_issues -->|42| n_bkit_core_engine_commands_workflow_tracker
+  n_bkit_core_engine_commands_workflow_tests -->|42| n_bkit_core_engine_commands_workflow_test_identity
   n_bkit_core_engine_commands_ci_ci -->|38| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|38| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_tests -->|37| n_bkit_core_engine_commands_workflow_test_identity
   n_bkit_core_engine_commands_workflow_counters -->|36| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_challenge -->|35| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_steps -->|35| n_bkit_core_engine_commands_workflow_review_findings
@@ -406,6 +406,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_worktrees -->|24| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_checks_after_tools -->|23| n_bkit_core_engine_install_project_docs
   n_bkit_core_engine_checks_before_index -->|23| n_bkit_core_engine_checks_before_repo
+  n_bkit_core_engine_commands_workflow_test_proof -->|23| n_bkit_core_engine_commands_workflow_test_identity
   n_bkit_core_engine_commands_workflow_tests_base -->|23| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_install_modules_opencode -->|23| n_bkit_core_engine_install_write
   n_bkit_core_engine_checks_before_repo -->|22| n_bkit_core_engine_shared_settings
@@ -419,7 +420,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_land
   n_bkit_core_engine_commands_workflow_tasks -->|20| n_bkit_core_engine_commands_workflow_plan_blocks
-  n_bkit_core_engine_commands_workflow_test_proof -->|20| n_bkit_core_engine_commands_workflow_test_identity
   n_bkit_core_engine_commands_workflow_tests -->|20| n_bkit_core_engine_commands_workflow_tests_changed
   n_bkit_core_engine_shared_chats -->|20| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_branches -->|19| n_bkit_core_engine_commands_workflow_status
@@ -497,6 +497,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_run_facts -->|11| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_status -->|11| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_tasks -->|11| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_tests_base -->|11| n_bkit_core_engine_commands_workflow_test_identity
   n_bkit_core_engine_commands_workflow_tracker -->|11| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_workflows -->|11| n_bkit_core_engine_commands_workflow_branches
   n_bkit_core_engine_commands_workflow_worktrees -->|11| n_bkit_core_engine_ledgers_status
@@ -1045,7 +1046,7 @@ flowchart LR
   linkStyle 251 stroke:#59636eb3,stroke-width:3px
   linkStyle 252 stroke:#59636eb3,stroke-width:3px
   linkStyle 253 stroke:#59636eb3,stroke-width:3px
-  linkStyle 254 stroke:#59636e80,stroke-width:2px
+  linkStyle 254 stroke:#59636eb3,stroke-width:3px
   linkStyle 255 stroke:#59636e80,stroke-width:2px
   linkStyle 256 stroke:#59636e80,stroke-width:2px
   linkStyle 257 stroke:#59636e80,stroke-width:2px
@@ -1092,6 +1093,7 @@ flowchart LR
   linkStyle 298 stroke:#59636e80,stroke-width:2px
   linkStyle 299 stroke:#59636e80,stroke-width:2px
   linkStyle 300 stroke:#59636e80,stroke-width:2px
+  linkStyle 301 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index c890753be..2db0f7d8d 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -967,3 +967,6 @@
 {"schema":3,"ts":1798339642725,"firstTs":1798339642725,"updates":1,"kind":"deferral","key":"1369-standalone-replay-opt-out-or-ast-test-slicing","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-generate","subagent":"bkit-plan-generate","modelSource":"unavailable"},"references":["1369-step-15-automatic","#1369","#1333","docs/plans/202612/1333-manager-accept-test-design.md § Out of Scope"],"type":"feature","category":"testing","severity":"LOW","reason":"scope-declared","summary":"Standalone replay opt-out config flags and language-specific AST-level test slicing are excluded by owner Q182 A constraint 2 and stack-agnostic design rules.","description":"Declared out of scope in parent design § Out of Scope. Automatic safe-skip rules handle unsafe environments without flags, and whole-file overlay failing closed on `red-not-loaded` avoids brittle language-specific AST parsing.","remediation":"Keep automatic safe-skips and whole-file overlay unless a future design explicitly requests AST slicing.","status":"OPEN"}
 {"schema":3,"ts":1798339642728,"firstTs":1798339642728,"updates":1,"kind":"deferral","key":"1369-retire-plan-test-exception-or-separate-proof-ledger","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-generate","subagent":"bkit-plan-generate","modelSource":"unavailable"},"references":["1369-step-15-automatic","#1369","#1333","docs/plans/202612/1333-manager-accept-test-design.md § Out of Scope"],"type":"feature","category":"architecture","severity":"LOW","reason":"scope-declared","summary":"Retiring plan-file `TEST EXCEPTION` lines or moving proof rows into a separate `test-proofs.jsonl` ledger is excluded by owner-settled Q3 A.","description":"Declared out of scope in parent design § Out of Scope. Proof records stay in `status.jsonl` (`One home per fact`) and plan-file `TEST EXCEPTION` lines stay intact for owner-approved waivers.","remediation":"Retain `status.jsonl` proof rows and plan-file `TEST EXCEPTION` waiver semantics.","status":"OPEN"}
 {"schema":3,"ts":1798340857343,"firstTs":1798340857343,"updates":1,"kind":"deferral","key":"1369-other-group4-owner-only-and-active-marker-liveness","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["1369-step-15-automatic","#1369","#1331","#1333","docs/plans/202612/1333-manager-accept-test-design.md § Out of Scope","docs/plans/202612/logs/1369-step-15-automatic/plan-v2-reviewed.md § Out of Scope","1300-manager-answers-honoured-only-in-bound-runs"],"type":"feature","category":"agentic","severity":"LOW","reason":"scope-declared","summary":"Other Group 4 owner-only ask points, owner wait attribution (#1331), and managed-run active marker liveness overhaul are excluded from P-1.","description":"Declared out of scope in parent design docs/plans/202612/1333-manager-accept-test-design.md § Out of Scope and plan-v2-reviewed.md § Out of Scope; tracked under #1331 and existing 1300-* decisions.","remediation":"Track under #1331 and dedicated follow-up work outside P-1.","status":"OPEN"}
+{"schema":3,"ts":1798386781720,"firstTs":1798386781720,"updates":1,"kind":"deferral","key":"1369-step-15-automatic-challenge-low-bkit-core-engine-commands-workflow-test-proof-ts-1244-adf689b1","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1369-step-15-automatic"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`verifyCandidate` in `test-proof.ts` omits `appendTestSpan` on non-lock-wait candidate test runs, misattributing live candidate test time and acquired lock wait to `agentWork`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/test-proof.ts:1244: `verifyCandidate` in `test-proof.ts` omits `appendTestSpan` on non-lock-wait candidate test runs, misattributing live candidate test time and acquired lock wait to `agentWork`. Done when: `verifyCandidate()` appends a `step: \"tests-replay\"` `test-span` row for every `runTestFile` invocation (both `acquired` and `lock-wait`/`load-high`), matching `docs/observability.md` § Step 15 test-proof replay observability","source":".bkit/core/engine/commands/workflow/test-proof.ts:1244","status":"OPEN"}
+{"schema":3,"ts":1798386781722,"firstTs":1798386781722,"updates":1,"kind":"deferral","key":"1369-step-15-automatic-challenge-low-bkit-core-engine-commands-workflow-run-facts-ts-627-fe0b53a7","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1369-step-15-automatic"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Unguarded `replaySkippedByReason` aggregation on plain `{}` objects in `run-facts.ts`, `analysis.ts`, and `scripts/harvest/bkit-harvest.mjs` allows prototype property corruption and unescaped Markdown table injection","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/run-facts.ts:627: Unguarded `replaySkippedByReason` aggregation on plain `{}` objects in `run-facts.ts`, `analysis.ts`, and `scripts/harvest/bkit-harvest.mjs` allows prototype property corruption and unescaped Markdown table injection. Done when: `run-facts.ts`, `analysis.ts`, and `scripts/harvest/bkit-harvest.mjs` accumulate `replaySkippedByReason` counts only for keys present in the closed `REPLAY_SKIP_REASONS` set (using `Object.hasOwn` or a `Map`/null-prototype accumulator), preventing `Object.prototype` property concatenation (`toString`, `constructor`) and unescaped pipe/newline injection into `.bkit/stats.md` or `harvest/stats.md`","source":".bkit/core/engine/commands/workflow/run-facts.ts:627","status":"OPEN"}
+{"schema":3,"ts":1798386781723,"firstTs":1798386781723,"updates":1,"kind":"deferral","key":"1369-step-15-automatic-challenge-out-of-goal-bkit-core-engine-commands-workflow-tests-base-ts-1199-8a65f1d7","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1369-step-15-automatic"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"`sweepStaleReplayWorktrees` follows symlinks in shared `os.tmpdir()` and passes them to `dropLandTree` (`git worktree remove --force --force`), allowing a planted symlink on a shared `/tmp` to destroy an active linked git worktree","description":"Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/commands/workflow/tests-base.ts:1199: `sweepStaleReplayWorktrees` follows symlinks in shared `os.tmpdir()` and passes them to `dropLandTree` (`git worktree remove --force --force`), allowing a planted symlink on a shared `/tmp` to destroy an active linked git worktree. Done when: `sweepStaleReplayWorktrees` checks each matching `tmpRoot` entry with `fs.lstatSync`, skips symlinks, non-directories, entries with `pid <= 0`, and entries whose `uid` does not match `process.getuid()` (on POSIX), and only invokes `dropLandTree` on verified user-owned non-symlink replay directories. Tests: `.bkit/core/engine/commands/workflow/tests-base.test.ts` `skips symlinks in tmpRoot during sweepStaleReplayWorktrees without removing the symlink or target worktree` fails on `sweepStaleReplayWorktrees` passing a `bkit-replay-<hash>-0-*` symlink to `dropLandTree`, removing the symlink and invoking `git worktree remove --force --force` on its linked-worktree target","remediation":"`sweepStaleReplayWorktrees` checks each matching `tmpRoot` entry with `fs.lstatSync`, skips symlinks, non-directories, entries with `pid <= 0`, and entries whose `uid` does not match `process.getuid()` (on POSIX), and only invokes `dropLandTree` on verified user-owned non-symlink replay directories","source":".bkit/core/engine/commands/workflow/tests-base.ts:1199","status":"OPEN"}
