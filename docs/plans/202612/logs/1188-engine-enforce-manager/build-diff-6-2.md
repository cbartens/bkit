diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 033ea5586..551b57e98 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -300,7 +300,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | --- | --- | --- |
 | `workflow-started` | `{type, workflow, at, parentSha, limits?, progress?, decisionLayout?}` | Opens a new run of a phase workflow. `progress` is the run's comment link, written by `workflows start` from the session's random id; every post that names the run's status file reads it. `limits` holds the workflow's ask point settings and optional `<workflow>.escalate` setting as `package.json` gave them when the run started; `counters route` and `counters escalate` read them for the whole run (§ Ask points). `decisionLayout` = `rows` (build) marks a run whose pause answers are rows, so none of its decision files is read as an old file (§ Decision Pause, Record). |
 | `step-done` | `{type, workflow, step, status, at, parentSha, artifacts, verdict?, attempt?, group?, failures?, strategy?, scope?, round?, clamped?, challengeFindings?, uncommitted?}` | One completed step (the bulk). Challenge snapshots are described under § Summary / handover step. |
-| `allowance-granted` | `{type, workflow, at, point, group?, value}` | The owner chose to go on at a used-up limit: one more full allowance of `maxAttempts` for that ask point (and group), or one more manager unstick allowance for `<workflow>.escalate`. Written by Build's `bkit decisions route` and by `bkit counters grant`; counted by `counters route` / `counters max`, `counters escalate` and `challenge merge --round` (§ Ask points). Not folded. |
+| `allowance-granted` | `{type, workflow, at, point, group?, value}` | The owner chose to go on at a used-up limit: one more full allowance of `maxAttempts` for that ask point (and group), or one more manager unstick allowance for `<workflow>.escalate`. Written only by Build's `bkit decisions route` and by `bkit counters grant` (`bkit status row` refuses the type); counted by `counters route` / `counters max`, `counters escalate` and `challenge merge --round` (§ Ask points). Not folded. |
 | `workflow-meta` | `{type, workflow, at, …fields}` | Workflow-level metadata merged onto the run (e.g. `debugAttempt`). |
 | `workflow-done` | `{type, workflow, at}` | Terminal — sets the run's `status` to `DONE`. |
 | `workflow-failed` | `{type, workflow, at}` | Terminal — sets the run's `status` to `FAILED`. |
diff --git a/.bkit/core/engine/commands/workflow/counters.test.ts b/.bkit/core/engine/commands/workflow/counters.test.ts
index 87a2536ce..05cb7f722 100644
--- a/.bkit/core/engine/commands/workflow/counters.test.ts
+++ b/.bkit/core/engine/commands/workflow/counters.test.ts
@@ -2396,4 +2396,83 @@ describe("bkit counters escalate and escalate grant", () => {
       `--file='${outsideFile.replace(/'/g, "'\\''")}'`,
     );
   });
+
+  it("counters escalate emits a cwd-relative --file path in grantCommand that succeeds when run from a checkout subdirectory", async () => {
+    const root = fs.realpathSync(
+      pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } }),
+    );
+    expect(spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: root }).status).toBe(0);
+    const relStatus = "docs/plans/202612/logs/1188-subdir/status.jsonl";
+    const statusFile = path.join(root, ...relStatus.split("/"));
+    fs.mkdirSync(path.dirname(statusFile), { recursive: true });
+    fs.writeFileSync(
+      statusFile,
+      [
+        started("build", "2026-12-08T10:00:00Z"),
+        managerFix("build", "2026-12-08T10:01:00Z", "ep-1"),
+        { type: "owner-pause", workflow: "build", at: "2026-12-08T10:02:00Z", reason: "escalate" },
+        {
+          type: "owner-answer",
+          workflow: "build",
+          at: "2026-12-08T10:03:00Z",
+          by: "owner",
+          answer: "Grant",
+        },
+      ]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+
+    const sub = path.join(root, "packages");
+    fs.mkdirSync(sub, { recursive: true });
+
+    const r = await escalate(statusFile, "build", sub);
+    expect(r.code).toBe(1);
+    expect(r.json).toMatchObject({ allowed: false, route: "ask-owner" });
+
+    const grantCommand = String(r.json.grantCommand);
+    expect(grantCommand).toContain(`--file='../${relStatus}'`);
+    expect(grantCommand).not.toContain(root);
+
+    const parsed = spawnSync("/bin/sh", ["-c", `printf '%s\\0' ${grantCommand}`], {
+      encoding: "utf-8",
+    });
+    expect(parsed.status).toBe(0);
+    const argv = parsed.stdout.split("\0").filter((t) => t !== "");
+    expect(argv[0]).toBe("bkit");
+    const granted = await run(argv.slice(1), sub);
+    expect(granted.code, granted.err).toBe(0);
+    expect(granted.json).toMatchObject({ granted: true, grants: 1, max: 2 });
+  });
+
+  it("counters grant for escalate rejects out-of-order owner-answer even when a row without at sits between pause and answer", async () => {
+    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } });
+    const file = log([
+      started("build", "2026-12-08T10:00:00Z"),
+      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:05:00Z", reason: "escalate" },
+      { type: "note", workflow: "build" },
+      {
+        type: "owner-answer",
+        workflow: "build",
+        at: "2026-12-08T10:02:00Z",
+        by: "owner",
+        answer: "Grant",
+      },
+    ]);
+
+    const r = await run(
+      [
+        "counters",
+        "grant",
+        "--name=ESCALATE",
+        "--value=1",
+        `--file=${file}`,
+        "--workflow=build",
+        "--point=build.escalate",
+      ],
+      cwd,
+    );
+    expect(r.code).toBe(1);
+    expect(r.json).toMatchObject({ granted: false, reason: "owner-answer-required" });
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/counters.ts b/.bkit/core/engine/commands/workflow/counters.ts
index d35686f29..86e26db61 100644
--- a/.bkit/core/engine/commands/workflow/counters.ts
+++ b/.bkit/core/engine/commands/workflow/counters.ts
@@ -257,19 +257,35 @@ function inlineCodeSpan(value: string): string {
   return `${fence}${pad}${sanitized}${pad}${fence}`;
 }
 
-/** Format `--file` for `grantCommand` as checkout-relative POSIX when inside the checkout, else `file`. */
-function grantCommandFilePath(file: string, cwd: string): string {
-  const root = checkoutRoot(cwd);
-  const canonical = (p: string): string => {
-    try {
-      return fs.realpathSync(p);
-    } catch {
-      return path.resolve(p);
-    }
+/** Format `--file` for `grantCommand` relative to `displayCwd` (POSIX) when inside the repo or active worktree, else `file`. */
+function grantCommandFilePath(file: string, cwd: string, displayCwd: string = cwd): string {
+  const canonical = (p: string): string =>
+    fs.existsSync(p) ? fs.realpathSync(p) : path.resolve(p);
+  const resolvedFile = canonical(path.resolve(displayCwd, file));
+  const isInside = (base: string): boolean => {
+    const rel = path.relative(canonical(base), resolvedFile);
+    return (
+      rel !== "" &&
+      rel !== ".." &&
+      !rel.startsWith("../") &&
+      !rel.startsWith("..\\") &&
+      !path.isAbsolute(rel)
+    );
   };
-  const rel = path.relative(canonical(root), canonical(path.resolve(cwd, file)));
-  if (rel !== "" && !rel.startsWith("..") && !path.isAbsolute(rel)) {
-    return rel.split(path.sep).join("/");
+  const mainCheckout = (dir: string): string | null => {
+    const common = git(dir, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+    return common === null ? null : path.dirname(common);
+  };
+  const roots = [checkoutRoot(cwd), checkoutRoot(displayCwd)];
+  const mainDisplay = mainCheckout(displayCwd);
+  if (mainDisplay !== null) roots.push(mainDisplay);
+  const mainCwd = mainCheckout(cwd);
+  if (mainCwd !== null) roots.push(mainCwd);
+  if (roots.some(isInside)) {
+    const rel = path.relative(canonical(displayCwd), resolvedFile);
+    if (rel !== "" && !path.isAbsolute(rel)) {
+      return rel.split(path.sep).join("/");
+    }
   }
   return file;
 }
@@ -312,6 +328,7 @@ export interface EscalateCapResult {
  */
 export function checkEscalateCap(o: {
   cwd: string;
+  displayCwd?: string;
   file: string;
   workflow: EscalateWorkflow;
 }): EscalateCapResult {
@@ -365,7 +382,7 @@ export function checkEscalateCap(o: {
       ? "ask-owner"
       : "fail";
   if (route === "ask-owner") {
-    const fileArg = grantCommandFilePath(o.file, o.cwd);
+    const fileArg = grantCommandFilePath(o.file, o.cwd, o.displayCwd ?? o.cwd);
     const grantCommand = `bkit counters grant --name=ESCALATE --file=${posixSingleQuote(fileArg)} --workflow=${o.workflow} --point=${point} --value=${used}`;
     return {
       allowed,
diff --git a/.bkit/core/engine/commands/workflow/status.test.ts b/.bkit/core/engine/commands/workflow/status.test.ts
index b8874b3c5..b635f689b 100644
--- a/.bkit/core/engine/commands/workflow/status.test.ts
+++ b/.bkit/core/engine/commands/workflow/status.test.ts
@@ -1756,6 +1756,23 @@ describe("bkit status row", () => {
     }
   });
 
+  it("refuses engine-only allowance-granted row type via status row", async () => {
+    const file = log([started("build", "2026-10-01T00:00:00Z")]);
+    const before = fs.readFileSync(file, "utf-8");
+    const r = await run([
+      "status",
+      "row",
+      `--file=${file}`,
+      "--workflow=build",
+      "--type=allowance-granted",
+      "--field=point=build.escalate",
+      "--field=value=2",
+    ]);
+    expect(r.code).toBe(2);
+    expect(`${JSON.stringify(r.json)}${r.err}`).toMatch(/counters grant|decisions route/i);
+    expect(fs.readFileSync(file, "utf-8")).toBe(before);
+  });
+
   it("refuses --type=auto-decision and names bkit decisions record", async () => {
     const file = log([started("design", "2026-10-01T00:00:00Z")]);
     const before = fs.readFileSync(file, "utf-8");
diff --git a/.bkit/core/engine/commands/workflow/status.ts b/.bkit/core/engine/commands/workflow/status.ts
index f9f006988..615b9f95f 100644
--- a/.bkit/core/engine/commands/workflow/status.ts
+++ b/.bkit/core/engine/commands/workflow/status.ts
@@ -1218,7 +1218,7 @@ export const statusCommand: CommandSpec = {
         if (ENGINE_ROW_TYPES.has(type))
           throw new CommandError(
             EXIT.USAGE,
-            `--type ${type} is written by the engine; use ${type === "decision-counts" ? "`decisions counts`" : type === "decision-ledger-append" ? "`ledgers append --ledger=decisions`" : "`decisions apply` or `decisions record`"}`,
+            `--type ${type} is written by the engine; use ${type === "allowance-granted" ? "`counters grant` or `decisions route`" : type === "decision-counts" ? "`decisions counts`" : type === "decision-ledger-append" ? "`ledgers append --ledger=decisions`" : "`decisions apply` or `decisions record`"}`,
           );
         const fields = Object.fromEntries(
           ((ctx.flags.field as string[] | undefined) ?? []).map(extraField),
diff --git a/.bkit/core/engine/commands/workflow/workflows.integration.test.ts b/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
index 9e1d83df7..92ac92d29 100644
--- a/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
@@ -257,7 +257,11 @@ describe("workflows summary documentation warnings", () => {
   };
 
   it("managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation", () => {
-    // Case 1: exit 8 handoff preserves lock, session dir, status.jsonl, and error/stderr files byte-for-byte.
+    const home = os.homedir();
+    const errToken = "synth-handoff-token-1234567890";
+    const stderrToken = "synth-handoff-stderr-67890";
+
+    // Case 1: exit 8 handoff scrubs error/stderr files in place while preserving lock, session dir, and status.jsonl byte-for-byte.
     const cwd8 = repo();
     expect(spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: cwd8 }).status).toBe(0);
     write(
@@ -297,10 +301,14 @@ describe("workflows summary documentation warnings", () => {
 
     const errFile8 = path.join(cwd8, LOG, "build-error.md");
     const stderrFile8 = path.join(cwd8, LOG, "build-stderr.md");
-    const errBytes = "secret-token=ghp_1234567890abcdef1234567890abcdef1234\nraw error\n";
-    const stderrBytes = "raw stderr line\n";
-    fs.writeFileSync(errFile8, errBytes);
-    fs.writeFileSync(stderrFile8, stderrBytes);
+    fs.writeFileSync(
+      errFile8,
+      `Authorization: Bearer ${errToken}\nfailed at ${cwd8}/src/fail.ts and ${home}/secret.txt\nraw error\n`,
+    );
+    fs.writeFileSync(
+      stderrFile8,
+      `access_token=${stderrToken}\nat ${cwd8}/src/err.ts\nraw stderr line\n`,
+    );
     const statusBefore8 = fs.readFileSync(path.join(cwd8, STATUS));
     const lockBefore8 = fs.readFileSync(lock8.path);
 
@@ -322,10 +330,22 @@ describe("workflows summary documentation warnings", () => {
     expect(fs.readFileSync(lock8.path).equals(lockBefore8)).toBe(true);
     expect(fs.existsSync(path.join(sessionDir8, "marker"))).toBe(true);
     expect(fs.readFileSync(path.join(cwd8, STATUS)).equals(statusBefore8)).toBe(true);
-    expect(fs.readFileSync(errFile8, "utf-8")).toBe(errBytes);
-    expect(fs.readFileSync(stderrFile8, "utf-8")).toBe(stderrBytes);
+    const scrubbedErr8 = fs.readFileSync(errFile8, "utf-8");
+    const scrubbedStderr8 = fs.readFileSync(stderrFile8, "utf-8");
+    expect(scrubbedErr8).not.toContain(errToken);
+    expect(scrubbedErr8).not.toContain(cwd8);
+    expect(scrubbedErr8).not.toContain(home);
+    expect(scrubbedErr8).toContain("<redacted>");
+    expect(scrubbedErr8).toContain("src/fail.ts");
+    expect(scrubbedErr8).toContain("~/secret.txt");
+    expect(scrubbedErr8).toContain("raw error");
+    expect(scrubbedStderr8).not.toContain(stderrToken);
+    expect(scrubbedStderr8).not.toContain(cwd8);
+    expect(scrubbedStderr8).toContain("<redacted>");
+    expect(scrubbedStderr8).toContain("src/err.ts");
+    expect(scrubbedStderr8).toContain("raw stderr line");
 
-    // Case 2: exit 17 missing escalate setting also preserves lock, session dir, status.jsonl, and error/stderr bytes.
+    // Case 2: exit 17 missing escalate setting also scrubs error/stderr files in place while preserving lock, session dir, and status.jsonl byte-for-byte.
     const cwd17 = repo();
     expect(spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: cwd17 }).status).toBe(0);
     const common17 = spawnSync("git", ["rev-parse", "--path-format=absolute", "--git-common-dir"], {
@@ -358,8 +378,14 @@ describe("workflows summary documentation warnings", () => {
 
     const errFile17 = path.join(cwd17, LOG, "build-error.md");
     const stderrFile17 = path.join(cwd17, LOG, "build-stderr.md");
-    fs.writeFileSync(errFile17, errBytes);
-    fs.writeFileSync(stderrFile17, stderrBytes);
+    fs.writeFileSync(
+      errFile17,
+      `Authorization: Bearer ${errToken}\nfailed at ${cwd17}/src/fail.ts and ${home}/secret.txt\nraw error\n`,
+    );
+    fs.writeFileSync(
+      stderrFile17,
+      `access_token=${stderrToken}\nat ${cwd17}/src/err.ts\nraw stderr line\n`,
+    );
     const statusBefore17 = fs.readFileSync(path.join(cwd17, STATUS));
     const lockBefore17 = fs.readFileSync(lock17.path);
 
@@ -380,7 +406,184 @@ describe("workflows summary documentation warnings", () => {
     expect(fs.readFileSync(lock17.path).equals(lockBefore17)).toBe(true);
     expect(fs.existsSync(path.join(sessionDir17, "marker"))).toBe(true);
     expect(fs.readFileSync(path.join(cwd17, STATUS)).equals(statusBefore17)).toBe(true);
-    expect(fs.readFileSync(errFile17, "utf-8")).toBe(errBytes);
-    expect(fs.readFileSync(stderrFile17, "utf-8")).toBe(stderrBytes);
+    const scrubbedErr17 = fs.readFileSync(errFile17, "utf-8");
+    const scrubbedStderr17 = fs.readFileSync(stderrFile17, "utf-8");
+    expect(scrubbedErr17).not.toContain(errToken);
+    expect(scrubbedErr17).not.toContain(cwd17);
+    expect(scrubbedErr17).not.toContain(home);
+    expect(scrubbedErr17).toContain("<redacted>");
+    expect(scrubbedErr17).toContain("src/fail.ts");
+    expect(scrubbedErr17).toContain("~/secret.txt");
+    expect(scrubbedErr17).toContain("raw error");
+    expect(scrubbedStderr17).not.toContain(stderrToken);
+    expect(scrubbedStderr17).not.toContain(cwd17);
+    expect(scrubbedStderr17).toContain("<redacted>");
+    expect(scrubbedStderr17).toContain("src/err.ts");
+    expect(scrubbedStderr17).toContain("raw stderr line");
+  });
+
+  it("managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log", () => {
+    const home = os.homedir();
+    const bearerSecret = "synth-bearer-token-9876543210";
+    const urlPassSecret = "synth-url-pass-55555";
+    const stderrTokenSecret = "synth-stderr-tok-44444";
+
+    // Case 1: exit 8 handoff scrubs credentials and local paths in place while preserving lock, session dir, and status.jsonl.
+    const cwd8 = repo();
+    expect(spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: cwd8 }).status).toBe(0);
+    write(
+      cwd8,
+      "package.json",
+      JSON.stringify({
+        name: "handoff-scrub-fixture",
+        private: true,
+        bkit: {
+          tracker: { default: "none" },
+          workflows: { build: { escalate: { ask: true, maxEscalate: 2 } } },
+        },
+      }),
+    );
+    const common8 = spawnSync("git", ["rev-parse", "--path-format=absolute", "--git-common-dir"], {
+      cwd: cwd8,
+      encoding: "utf-8",
+    }).stdout.trim();
+    const sessionDir8 = path.join(common8, "bkit-outbox", "sessions", "20261216T000000Z-cccc3333");
+    fs.mkdirSync(sessionDir8, { recursive: true });
+    fs.writeFileSync(path.join(sessionDir8, "marker"), "keep-session\n");
+
+    const start8 = invokeCli(cwd8, [
+      "workflows",
+      "start",
+      "--workflow=build",
+      `--fid=${FID}`,
+      `--month=${MONTH}`,
+      `--session-dir=${sessionDir8}`,
+    ]);
+    expect(start8.code, start8.err).toBe(0);
+    const lock8 = JSON.parse(start8.out).lock as { token: string; path: string };
+
+    const manageMarker8 = path.join(common8, "bkit-outbox", "manage", "run-scrub-1", "active");
+    fs.mkdirSync(path.dirname(manageMarker8), { recursive: true });
+    fs.writeFileSync(manageMarker8, "active\n");
+
+    const errFile8 = path.join(cwd8, LOG, "build-error.md");
+    const stderrFile8 = path.join(cwd8, LOG, "build-stderr.md");
+    fs.writeFileSync(
+      errFile8,
+      [
+        `Authorization: Bearer ${bearerSecret}`,
+        `https://ci:${urlPassSecret}@example.com/repo`,
+        `failed at ${cwd8}/src/app.ts and ${home}/private.txt`,
+        "",
+      ].join("\n"),
+    );
+    fs.writeFileSync(stderrFile8, `access_token=${stderrTokenSecret}\nat ${cwd8}/src/stderr.ts\n`);
+    const statusBefore8 = fs.readFileSync(path.join(cwd8, STATUS));
+    const lockBefore8 = fs.readFileSync(lock8.path);
+
+    const fail8 = invokeCli(cwd8, [
+      "workflows",
+      "fail",
+      "--workflow=build",
+      `--fid=${FID}`,
+      `--month=${MONTH}`,
+      `--token=${lock8.token}`,
+      `--session-dir=${sessionDir8}`,
+      `--error-file=${errFile8}`,
+      `--stderr-file=${stderrFile8}`,
+      "--next-step=/bkit-debug 864",
+    ]);
+    expect(fail8.code, fail8.err).toBe(8);
+    expect(JSON.parse(fail8.out)).toMatchObject({ handoff: "manager" });
+    expect(fs.existsSync(lock8.path)).toBe(true);
+    expect(fs.readFileSync(lock8.path).equals(lockBefore8)).toBe(true);
+    expect(fs.existsSync(path.join(sessionDir8, "marker"))).toBe(true);
+    expect(fs.readFileSync(path.join(cwd8, STATUS)).equals(statusBefore8)).toBe(true);
+
+    const scrubbedErr8 = fs.readFileSync(errFile8, "utf-8");
+    const scrubbedStderr8 = fs.readFileSync(stderrFile8, "utf-8");
+    expect(scrubbedErr8).not.toContain(bearerSecret);
+    expect(scrubbedErr8).not.toContain(urlPassSecret);
+    expect(scrubbedErr8).not.toContain(cwd8);
+    expect(scrubbedErr8).not.toContain(home);
+    expect(scrubbedErr8).toContain("<redacted>");
+    expect(scrubbedErr8).toContain("src/app.ts");
+    expect(scrubbedErr8).toContain("~/private.txt");
+    expect(scrubbedStderr8).not.toContain(stderrTokenSecret);
+    expect(scrubbedStderr8).not.toContain(cwd8);
+    expect(scrubbedStderr8).toContain("<redacted>");
+    expect(scrubbedStderr8).toContain("src/stderr.ts");
+
+    // Case 2: exit 17 missing escalate setting also scrubs error/stderr files while preserving lock, session dir, and status.jsonl.
+    const cwd17 = repo();
+    expect(spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: cwd17 }).status).toBe(0);
+    const common17 = spawnSync("git", ["rev-parse", "--path-format=absolute", "--git-common-dir"], {
+      cwd: cwd17,
+      encoding: "utf-8",
+    }).stdout.trim();
+    const sessionDir17 = path.join(
+      common17,
+      "bkit-outbox",
+      "sessions",
+      "20261216T000001Z-dddd4444",
+    );
+    fs.mkdirSync(sessionDir17, { recursive: true });
+    fs.writeFileSync(path.join(sessionDir17, "marker"), "keep-session\n");
+
+    const start17 = invokeCli(cwd17, [
+      "workflows",
+      "start",
+      "--workflow=build",
+      `--fid=${FID}`,
+      `--month=${MONTH}`,
+      `--session-dir=${sessionDir17}`,
+    ]);
+    expect(start17.code, start17.err).toBe(0);
+    const lock17 = JSON.parse(start17.out).lock as { token: string; path: string };
+
+    const manageMarker17 = path.join(common17, "bkit-outbox", "manage", "run-scrub-2", "active");
+    fs.mkdirSync(path.dirname(manageMarker17), { recursive: true });
+    fs.writeFileSync(manageMarker17, "active\n");
+
+    const errFile17 = path.join(cwd17, LOG, "build-error.md");
+    const stderrFile17 = path.join(cwd17, LOG, "build-stderr.md");
+    fs.writeFileSync(
+      errFile17,
+      `Authorization: Bearer ${bearerSecret}\nfailed at ${cwd17}/src/app.ts and ${home}/private.txt\n`,
+    );
+    fs.writeFileSync(
+      stderrFile17,
+      `access_token=${stderrTokenSecret}\nat ${cwd17}/src/stderr.ts\n`,
+    );
+    const statusBefore17 = fs.readFileSync(path.join(cwd17, STATUS));
+    const lockBefore17 = fs.readFileSync(lock17.path);
+
+    const fail17 = invokeCli(cwd17, [
+      "workflows",
+      "fail",
+      "--workflow=build",
+      `--fid=${FID}`,
+      `--month=${MONTH}`,
+      `--token=${lock17.token}`,
+      `--session-dir=${sessionDir17}`,
+      `--error-file=${errFile17}`,
+      `--stderr-file=${stderrFile17}`,
+      "--next-step=/bkit-debug 864",
+    ]);
+    expect(fail17.code, fail17.err).toBe(17);
+    expect(fs.existsSync(lock17.path)).toBe(true);
+    expect(fs.readFileSync(lock17.path).equals(lockBefore17)).toBe(true);
+    expect(fs.existsSync(path.join(sessionDir17, "marker"))).toBe(true);
+    expect(fs.readFileSync(path.join(cwd17, STATUS)).equals(statusBefore17)).toBe(true);
+
+    const scrubbedErr17 = fs.readFileSync(errFile17, "utf-8");
+    const scrubbedStderr17 = fs.readFileSync(stderrFile17, "utf-8");
+    expect(scrubbedErr17).not.toContain(bearerSecret);
+    expect(scrubbedErr17).not.toContain(cwd17);
+    expect(scrubbedErr17).not.toContain(home);
+    expect(scrubbedErr17).toContain("<redacted>");
+    expect(scrubbedStderr17).not.toContain(stderrTokenSecret);
+    expect(scrubbedStderr17).not.toContain(cwd17);
+    expect(scrubbedStderr17).toContain("<redacted>");
   });
 });
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 7795b7171..ffcc72e4b 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -14,6 +14,7 @@ import { isManagedRun, runCommand } from "../lib";
 import { tipsText } from "../tips";
 import { newRecord, writeRecord } from "./ledgers";
 import { branchesCommand } from "./branches";
+import { countersCommand } from "./counters";
 import { EXIT_LOCK_BUSY, locksCommand } from "./locks";
 import { chatFingerprint, restateOutcome } from "./run-facts";
 import { sessionPublication } from "./tracker";
@@ -6712,4 +6713,107 @@ describe("bkit workflows start & fail — manager escalate limits and Failure Pa
       fs.chmodSync(managePerm, 0o755);
     }
   });
+
+  const runCounters = async (cwd: string, argv: string[]) => {
+    const out: string[] = [];
+    const err: string[] = [];
+    const code = await runCommand([...argv, "--json"], [countersCommand], {
+      classicVerbs: new Set(),
+      cwd,
+      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+    });
+    return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
+  };
+
+  it("workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree", async () => {
+    const cwd = repo();
+    const wt = path.join(cwd, ".worktrees", FID);
+    git(cwd, "worktree", "add", "-q", wt, "-b", `feat/${FID}`);
+    setEscalate(cwd, "ship", { ask: true, maxEscalate: 2 });
+    setEscalate(wt, "ship", { ask: true, maxEscalate: 2 });
+
+    const started = await run(wt, wf("start", "ship", `--month=${M}`));
+    expect(started.code, started.err).toBe(0);
+    expect(started.json.file).toBe(statusOf(wt));
+    expect(fs.existsSync(statusOf(cwd))).toBe(false);
+    const lock = started.json.lock as { token: string; path: string };
+
+    markManaged(cwd);
+
+    // Invoked from the main checkout without --file, matching bkit-ship.md Failure Path step 1.
+    const handoff = await run(
+      cwd,
+      wf("fail", "ship", `--month=${M}`, `--token=${lock.token}`, "--next-step=/bkit-debug 12"),
+    );
+    expect(handoff.code, handoff.err).toBe(8);
+    expect(handoff.json).toMatchObject({
+      handoff: "manager",
+      route: "manager-handoff",
+      used: 0,
+      max: 2,
+      remaining: 2,
+    });
+    expect(fs.existsSync(lock.path)).toBe(true);
+    expect(rows(statusOf(wt)).some((r) => r.type === "workflow-failed")).toBe(false);
+  });
+
+  it("workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree", async () => {
+    const cwd = repo();
+    const wt = path.join(cwd, ".worktrees", FID);
+    git(cwd, "worktree", "add", "-q", wt, "-b", `feat/${FID}`);
+    setEscalate(cwd, "build", { ask: true, maxEscalate: 1 });
+    setEscalate(wt, "build", { ask: true, maxEscalate: 1 });
+
+    const started = await run(wt, wf("start", "build", `--month=${M}`));
+    expect(started.code, started.err).toBe(0);
+    const lock = started.json.lock as { token: string; path: string };
+    appendManagerFix(wt, "build", "ep-1");
+    markManaged(cwd);
+
+    const atCap = await run(
+      cwd,
+      wf(
+        "fail",
+        "build",
+        `--file=${statusOf(wt)}`,
+        `--month=${M}`,
+        `--token=${lock.token}`,
+        "--next-step=/bkit-debug 12",
+      ),
+    );
+    expect(atCap.code, atCap.err).toBe(8);
+    expect(atCap.json).toMatchObject({
+      handoff: "owner",
+      route: "ask-owner",
+      used: 1,
+      max: 1,
+      remaining: 0,
+    });
+
+    const grantCommand = String(atCap.json.grantCommand);
+    const expectedRel = `.worktrees/${FID}/${REL}/status.jsonl`;
+    expect(grantCommand).toContain(`--file='${expectedRel}'`);
+    expect(grantCommand).not.toContain(cwd);
+
+    // Record owner-pause (escalate) and owner-answer (by=owner) after workflow-started, then execute grantCommand from cwd.
+    const tPause = new Date(Date.now() + 2_000).toISOString();
+    const tAnswer = new Date(Date.now() + 3_000).toISOString();
+    fs.appendFileSync(
+      statusOf(wt),
+      `${JSON.stringify({ type: "owner-pause", workflow: "build", at: tPause, reason: "escalate" })}\n${JSON.stringify({ type: "owner-answer", workflow: "build", at: tAnswer, by: "owner", answer: "Grant" })}\n`,
+    );
+
+    const parsed = spawnSync("/bin/sh", ["-c", `printf '%s\\0' ${grantCommand}`], {
+      encoding: "utf-8",
+    });
+    expect(parsed.status).toBe(0);
+    const argv = parsed.stdout.split("\0").filter((t) => t !== "");
+    expect(argv[0]).toBe("bkit");
+    const granted = await runCounters(cwd, argv.slice(1));
+    expect(granted.code, granted.err).toBe(0);
+    expect(granted.json).toMatchObject({ granted: true, grants: 1, max: 2 });
+    expect(rows(statusOf(wt))).toContainEqual(
+      expect.objectContaining({ type: "allowance-granted", point: "build.escalate" }),
+    );
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 4e27ba37f..309b55ad4 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -586,8 +586,20 @@ async function failVerb(ctx: RunContext): Promise<number> {
   if (nextStep !== undefined && !NEXT_STEP_SHAPE.test(nextStep))
     throw new CommandError(EXIT_NEXT_STEP_REFUSED, "--next-step must be one /bkit-* command line");
 
-  // Managed-run Failure Path hand-off gate: runs before scrubFailureFiles, failState,
-  // probePr, tracker writes, and session removal so exit 8 / 17 leave everything untouched.
+  // A refused file is skipped, so the failure below (or managed-run hand-off) still proceeds.
+  // Scrub error/stderr files in place before the managed-run hand-off gate (exit 8, 17, or 3)
+  // while keeping EXIT_NEXT_STEP_REFUSED above before any write.
+  const { text, refused } = scrubFailureFiles(
+    ctx.cwd,
+    workflow,
+    { fid, month: str(ctx.flags.month) || undefined },
+    { errorFile: str(ctx.flags.errorFile), stderrFile: str(ctx.flags.stderrFile) },
+  );
+  for (const { file, reason } of refused)
+    ctx.log(`${file}: ${reason}; skipped, not read or quoted`);
+
+  // Managed-run Failure Path hand-off gate: runs before failState, probePr, tracker writes,
+  // and session removal so exit 8 / 17 leave lock, session dir, and status.jsonl untouched.
   if (
     isManagedRun(ctx.cwd) &&
     ctx.flags.escalateDeclined !== true &&
@@ -597,21 +609,30 @@ async function failVerb(ctx: RunContext): Promise<number> {
   ) {
     const root = repoRoot(ctx.cwd);
     const month = resolveMonth(root, fid, str(ctx.flags.month) || undefined);
+    const worktree = path.join(root, ".worktrees", fid);
     const fileFlag = str(ctx.flags.file) || undefined;
+    const shipWorktreeStatus =
+      workflow === "ship" ? path.join(worktree, statusRelPath(month, fid)) : undefined;
     const status = fileFlag
       ? path.resolve(ctx.cwd, fileFlag)
-      : statusLocation({ cwd: ctx.cwd, workflow, fid, month }).path;
+      : shipWorktreeStatus !== undefined && fs.existsSync(shipWorktreeStatus)
+        ? shipWorktreeStatus
+        : statusLocation({ cwd: ctx.cwd, workflow, fid, month }).path;
     if (
       fs.existsSync(status) &&
       lastRun(fold(readStatusEvents(status)), workflow)?.status === "IN_PROGRESS"
     ) {
-      const worktree = path.join(root, ".worktrees", fid);
       const tree = fs.existsSync(worktree)
         ? worktree
         : (git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root);
       let cap: ReturnType<typeof checkEscalateCap>;
       try {
-        cap = checkEscalateCap({ cwd: tree, file: status, workflow: workflow as EscalateWorkflow });
+        cap = checkEscalateCap({
+          cwd: tree,
+          displayCwd: ctx.cwd,
+          file: status,
+          workflow: workflow as EscalateWorkflow,
+        });
       } catch (err) {
         if (err instanceof CommandError && err.code === EXIT_COUNTERS_MISSING_ESCALATE) {
           throw new CommandError(EXIT_MISSING_ESCALATE_SETTING, err.message);
@@ -657,16 +678,6 @@ async function failVerb(ctx: RunContext): Promise<number> {
     }
   }
 
-  // A refused file is skipped, so the failure below is still recorded and the lock released.
-  const { text, refused } = scrubFailureFiles(
-    ctx.cwd,
-    workflow,
-    { fid, month: str(ctx.flags.month) || undefined },
-    { errorFile: str(ctx.flags.errorFile), stderrFile: str(ctx.flags.stderrFile) },
-  );
-  for (const { file, reason } of refused)
-    ctx.log(`${file}: ${reason}; skipped, not read or quoted`);
-
   // State only for a run that took the lock: without the token the failure came
   // before Step 1 locked, and nothing here is this run's to change.
   const state =
diff --git a/.bkit/core/engine/ledgers/status.test.ts b/.bkit/core/engine/ledgers/status.test.ts
index 681221def..f0287a057 100644
--- a/.bkit/core/engine/ledgers/status.test.ts
+++ b/.bkit/core/engine/ledgers/status.test.ts
@@ -11,6 +11,7 @@ import {
   actionHistory,
   actionKey,
   activeDoneSteps,
+  activeRunStatusRows,
   alreadyDone,
   appendLine,
   DIRECTED_ROW_TYPES,
@@ -1179,4 +1180,64 @@ describe("directed status rows", () => {
       ),
     ).toThrow(/episode/i);
   });
+
+  it("activeRunStatusRows and managerUnstickEpisodes keep chronological order across rows lacking or carrying unparseable timestamps", () => {
+    const laterFix = {
+      type: "directed-fix",
+      workflow: "build",
+      at: "2026-12-08T10:02:00Z",
+      ...validManagerFix,
+      episode: "ep-order",
+      commit: "bbb2222",
+      effortBefore: "high",
+      effortAfter: "xhigh",
+    };
+    const noAtRow = {
+      type: "note",
+      workflow: "build",
+    };
+    const earlierFix = {
+      type: "directed-fix",
+      workflow: "build",
+      at: "2026-12-08T10:01:00Z",
+      ...validManagerFix,
+      episode: "ep-order",
+      commit: "aaa1111",
+      effortBefore: "medium",
+      effortAfter: "high",
+    };
+
+    // managerUnstickEpisodes must sort timestamped rows chronologically even when a row without `at` sits between them.
+    const episodes = managerUnstickEpisodes([laterFix, noAtRow, earlierFix]);
+    expect(episodes).toHaveLength(1);
+    expect(episodes[0]).toMatchObject({
+      episode: "ep-order",
+      commits: ["aaa1111", "bbb2222"],
+      effortBefore: "medium",
+      effortAfter: "xhigh",
+    });
+
+    // activeRunStatusRows must exclude a prior-run row carrying an unparseable `at` string
+    // and sort active timestamped rows chronologically across a row lacking `at`.
+    const priorUnparseable = {
+      type: "directed-fix",
+      workflow: "build",
+      at: "not-a-timestamp",
+      ...validManagerFix,
+      episode: "ep-prior-bad-at",
+    };
+    const active = activeRunStatusRows(
+      [
+        priorUnparseable,
+        { type: "workflow-started", workflow: "build", at: "2026-12-08T10:00:00Z" },
+        laterFix,
+        noAtRow,
+        earlierFix,
+      ],
+      "build",
+    );
+    expect(active.some((r) => r.episode === "ep-prior-bad-at")).toBe(false);
+    const fixCommits = active.filter((r) => r.type === "directed-fix").map((r) => r.commit);
+    expect(fixCommits).toEqual(["aaa1111", "bbb2222"]);
+  });
 });
diff --git a/.bkit/core/engine/ledgers/status.ts b/.bkit/core/engine/ledgers/status.ts
index 51a13b885..5be4ff716 100644
--- a/.bkit/core/engine/ledgers/status.ts
+++ b/.bkit/core/engine/ledgers/status.ts
@@ -549,14 +549,21 @@ const rowFiles = (v: unknown): string[] => {
   return single !== "" ? [single] : [];
 };
 
-/** Compare two ISO-8601 timestamps chronologically via `Date.parse`, falling back to lexical order. */
+/**
+ * Strict weak ordering for status timestamps: missing or unparseable values partition before
+ * finite `Date.parse` timestamps, with finite values ordered chronologically and unparseable
+ * strings ordered lexicographically by code unit.
+ */
 export function tsCompare(a: unknown, b: unknown): number {
-  const sa = String(a ?? "");
-  const sb = String(b ?? "");
-  const ma = Date.parse(sa);
-  const mb = Date.parse(sb);
-  if (!Number.isNaN(ma) && !Number.isNaN(mb)) return ma - mb;
-  return sa.localeCompare(sb);
+  const ma = typeof a === "string" ? Date.parse(a) : Number.NaN;
+  const mb = typeof b === "string" ? Date.parse(b) : Number.NaN;
+  const validA = Number.isFinite(ma);
+  const validB = Number.isFinite(mb);
+  if (validA && validB) return ma - mb;
+  if (validA !== validB) return validA ? 1 : -1;
+  const sa = typeof a === "string" ? a : "";
+  const sb = typeof b === "string" ? b : "";
+  return sa < sb ? -1 : sa > sb ? 1 : 0;
 }
 
 function canonicalJson(value: unknown): string {
@@ -613,20 +620,17 @@ export function activeRunStatusRows(
   }
   const matchesWorkflow = (r: StatusRow) =>
     r.workflow === workflow || (includeWorkflowless && r.workflow === undefined);
+  const startMs = typeof startAt === "string" ? Date.parse(startAt) : Number.NaN;
   const scoped =
     typeof startAt !== "string"
       ? rows.filter(matchesWorkflow)
       : rows.filter((r, idx) => {
           if (!matchesWorkflow(r)) return false;
-          if (typeof r.at === "string") return tsCompare(r.at, startAt) >= 0;
+          const rowMs = typeof r.at === "string" ? Date.parse(r.at) : Number.NaN;
+          if (Number.isFinite(rowMs) && Number.isFinite(startMs)) return rowMs >= startMs;
           return startedIdx >= 0 && idx > startedIdx;
         });
-  return dedupeStatusRows(
-    scoped.sort((a, b) => {
-      if (typeof a.at === "string" && typeof b.at === "string") return tsCompare(a.at, b.at);
-      return 0;
-    }),
-  );
+  return dedupeStatusRows(scoped.sort((a, b) => tsCompare(a.at, b.at)));
 }
 
 /**
@@ -640,12 +644,7 @@ export function managerUnstickEpisodes(
   rows: readonly StatusRow[],
   opts?: { strict?: boolean },
 ): UnstickEpisode[] {
-  const ordered = dedupeStatusRows(
-    [...rows].sort((a, b) => {
-      if (typeof a.at === "string" && typeof b.at === "string") return tsCompare(a.at, b.at);
-      return 0;
-    }),
-  );
+  const ordered = dedupeStatusRows([...rows].sort((a, b) => tsCompare(a.at, b.at)));
   const byEpisode = new Map<string, UnstickEpisode>();
   for (const row of ordered) {
     if (row.type !== "directed-fix" || row.by !== "manager") continue;
@@ -692,8 +691,9 @@ export function managerUnstickEpisodes(
   return [...byEpisode.values()];
 }
 
-/** Row types only the engine appends: `decisions counts`, `decisions apply` and `decisions record`; `status row` refuses them. */
+/** Row types only the engine appends: `decisions counts`, `decisions apply`, `decisions record`, `decisions route` and `counters grant`; `status row` refuses them. */
 export const ENGINE_ROW_TYPES: ReadonlySet<string> = new Set([
+  "allowance-granted",
   "decision-counts",
   "decision-answer",
   "decision-ledger-append",
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 35f659691..fba957da4 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -159,3 +159,4 @@
 {"schema":3,"ts":1797371736125,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":16,"lastConfirmed":1797371736125}
 {"schema":3,"ts":1797390057595,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":23,"lastConfirmed":1797390057595}
 {"schema":3,"ts":1797420331145,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":17,"lastConfirmed":1797420331145}
+{"schema":3,"ts":1797432295619,"kind":"friction","key":"steps-finish/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-gaps-remediate with exit 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"674d55940ec3c21ee0ae0c1f68a5d050efaaef90"},"recurrenceCount":11,"lastConfirmed":1797432295619}
diff --git a/.bkit/version b/.bkit/version
index 77dfeaa4e..6a836b496 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "ac2dc8d820a7bef5e9738a2b8e6ca9e1dc53b9e32c5b3fc057c4118703ee5778",
     ".bkit/prompts.md": "e2ed4c51ea16b2665ca77b1890420ad8251f0e842cdde0ff123029bc877c7e0d",
     ".bkit/trackers.md": "fc5e4dfd2328c855ee14f9608c7f09110accd4308fbf4ed8139ccab8f5922ee4",
-    ".bkit/workflows.md": "d88c900967a31e49e3f44624b35cfddce4b88b433cff020a374996006a0c37e8",
+    ".bkit/workflows.md": "6d9baa3758a60404724e6585ce9133f4a5359a85ab1698d682c9c381a7e791c9",
     ".bkit/README.md": "c8c8be03352cc02bda3c79ba521791bc99489decc01d2eb6761f1407188cb626",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "5978964cd303076f8ae49e8be4cb0f19084159cf70a5b555925d247cd9d0372f",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index dd398e7e0..7fc689a47 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -300,7 +300,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | --- | --- | --- |
 | `workflow-started` | `{type, workflow, at, parentSha, limits?, progress?, decisionLayout?}` | Opens a new run of a phase workflow. `progress` is the run's comment link, written by `workflows start` from the session's random id; every post that names the run's status file reads it. `limits` holds the workflow's ask point settings and optional `<workflow>.escalate` setting as `package.json` gave them when the run started; `counters route` and `counters escalate` read them for the whole run (§ Ask points). `decisionLayout` = `rows` (build) marks a run whose pause answers are rows, so none of its decision files is read as an old file (§ Decision Pause, Record). |
 | `step-done` | `{type, workflow, step, status, at, parentSha, artifacts, verdict?, attempt?, group?, failures?, strategy?, scope?, round?, clamped?, challengeFindings?, uncommitted?}` | One completed step (the bulk). Challenge snapshots are described under § Summary / handover step. |
-| `allowance-granted` | `{type, workflow, at, point, group?, value}` | The owner chose to go on at a used-up limit: one more full allowance of `maxAttempts` for that ask point (and group), or one more manager unstick allowance for `<workflow>.escalate`. Written by Build's `bkit decisions route` and by `bkit counters grant`; counted by `counters route` / `counters max`, `counters escalate` and `challenge merge --round` (§ Ask points). Not folded. |
+| `allowance-granted` | `{type, workflow, at, point, group?, value}` | The owner chose to go on at a used-up limit: one more full allowance of `maxAttempts` for that ask point (and group), or one more manager unstick allowance for `<workflow>.escalate`. Written only by Build's `bkit decisions route` and by `bkit counters grant` (`bkit status row` refuses the type); counted by `counters route` / `counters max`, `counters escalate` and `challenge merge --round` (§ Ask points). Not folded. |
 | `workflow-meta` | `{type, workflow, at, …fields}` | Workflow-level metadata merged onto the run (e.g. `debugAttempt`). |
 | `workflow-done` | `{type, workflow, at}` | Terminal — sets the run's `status` to `DONE`. |
 | `workflow-failed` | `{type, workflow, at}` | Terminal — sets the run's `status` to `FAILED`. |
diff --git a/DETAILS.md b/DETAILS.md
index 772108f66..16e20c4fd 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>364 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2533 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2535 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>289 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/dist/commands/workflow/counters.js b/dist/commands/workflow/counters.js
index 1663f59c8..a21f7e561 100644
--- a/dist/commands/workflow/counters.js
+++ b/dist/commands/workflow/counters.js
@@ -157,20 +157,34 @@ function inlineCodeSpan(value) {
     const pad = sanitized.startsWith("`") || sanitized.endsWith("`") ? " " : "";
     return `${fence}${pad}${sanitized}${pad}${fence}`;
 }
-/** Format `--file` for `grantCommand` as checkout-relative POSIX when inside the checkout, else `file`. */
-function grantCommandFilePath(file, cwd) {
-    const root = checkoutRoot(cwd);
-    const canonical = (p) => {
-        try {
-            return fs.realpathSync(p);
-        }
-        catch {
-            return path.resolve(p);
-        }
+/** Format `--file` for `grantCommand` relative to `displayCwd` (POSIX) when inside the repo or active worktree, else `file`. */
+function grantCommandFilePath(file, cwd, displayCwd = cwd) {
+    const canonical = (p) => fs.existsSync(p) ? fs.realpathSync(p) : path.resolve(p);
+    const resolvedFile = canonical(path.resolve(displayCwd, file));
+    const isInside = (base) => {
+        const rel = path.relative(canonical(base), resolvedFile);
+        return (rel !== "" &&
+            rel !== ".." &&
+            !rel.startsWith("../") &&
+            !rel.startsWith("..\\") &&
+            !path.isAbsolute(rel));
     };
-    const rel = path.relative(canonical(root), canonical(path.resolve(cwd, file)));
-    if (rel !== "" && !rel.startsWith("..") && !path.isAbsolute(rel)) {
-        return rel.split(path.sep).join("/");
+    const mainCheckout = (dir) => {
+        const common = git(dir, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+        return common === null ? null : path.dirname(common);
+    };
+    const roots = [checkoutRoot(cwd), checkoutRoot(displayCwd)];
+    const mainDisplay = mainCheckout(displayCwd);
+    if (mainDisplay !== null)
+        roots.push(mainDisplay);
+    const mainCwd = mainCheckout(cwd);
+    if (mainCwd !== null)
+        roots.push(mainCwd);
+    if (roots.some(isInside)) {
+        const rel = path.relative(canonical(displayCwd), resolvedFile);
+        if (rel !== "" && !path.isAbsolute(rel)) {
+            return rel.split(path.sep).join("/");
+        }
     }
     return file;
 }
@@ -232,7 +246,7 @@ export function checkEscalateCap(o) {
             ? "ask-owner"
             : "fail";
     if (route === "ask-owner") {
-        const fileArg = grantCommandFilePath(o.file, o.cwd);
+        const fileArg = grantCommandFilePath(o.file, o.cwd, o.displayCwd ?? o.cwd);
         const grantCommand = `bkit counters grant --name=ESCALATE --file=${posixSingleQuote(fileArg)} --workflow=${o.workflow} --point=${point} --value=${used}`;
         return {
             allowed,
diff --git a/dist/commands/workflow/status.js b/dist/commands/workflow/status.js
index 0228e790a..4185c4d27 100644
--- a/dist/commands/workflow/status.js
+++ b/dist/commands/workflow/status.js
@@ -987,7 +987,7 @@ export const statusCommand = {
                 if (FOLDED_TYPES.has(type))
                     throw new CommandError(EXIT.USAGE, `--type ${type} is folded; write it with its own verb`);
                 if (ENGINE_ROW_TYPES.has(type))
-                    throw new CommandError(EXIT.USAGE, `--type ${type} is written by the engine; use ${type === "decision-counts" ? "`decisions counts`" : type === "decision-ledger-append" ? "`ledgers append --ledger=decisions`" : "`decisions apply` or `decisions record`"}`);
+                    throw new CommandError(EXIT.USAGE, `--type ${type} is written by the engine; use ${type === "allowance-granted" ? "`counters grant` or `decisions route`" : type === "decision-counts" ? "`decisions counts`" : type === "decision-ledger-append" ? "`ledgers append --ledger=decisions`" : "`decisions apply` or `decisions record`"}`);
                 const fields = Object.fromEntries((ctx.flags.field ?? []).map(extraField));
                 const clash = ["type", "workflow", "at"].filter((k) => k in fields);
                 if (clash.length > 0)
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index aebec58eb..ede98e732 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -397,8 +397,14 @@ async function failVerb(ctx) {
     const nextStep = str(ctx.flags.nextStep) || undefined;
     if (nextStep !== undefined && !NEXT_STEP_SHAPE.test(nextStep))
         throw new CommandError(EXIT_NEXT_STEP_REFUSED, "--next-step must be one /bkit-* command line");
-    // Managed-run Failure Path hand-off gate: runs before scrubFailureFiles, failState,
-    // probePr, tracker writes, and session removal so exit 8 / 17 leave everything untouched.
+    // A refused file is skipped, so the failure below (or managed-run hand-off) still proceeds.
+    // Scrub error/stderr files in place before the managed-run hand-off gate (exit 8, 17, or 3)
+    // while keeping EXIT_NEXT_STEP_REFUSED above before any write.
+    const { text, refused } = scrubFailureFiles(ctx.cwd, workflow, { fid, month: str(ctx.flags.month) || undefined }, { errorFile: str(ctx.flags.errorFile), stderrFile: str(ctx.flags.stderrFile) });
+    for (const { file, reason } of refused)
+        ctx.log(`${file}: ${reason}; skipped, not read or quoted`);
+    // Managed-run Failure Path hand-off gate: runs before failState, probePr, tracker writes,
+    // and session removal so exit 8 / 17 leave lock, session dir, and status.jsonl untouched.
     if (isManagedRun(ctx.cwd) &&
         ctx.flags.escalateDeclined !== true &&
         token !== undefined &&
@@ -406,19 +412,27 @@ async function failVerb(ctx) {
         ESCALATE_WORKFLOWS.includes(workflow)) {
         const root = repoRoot(ctx.cwd);
         const month = resolveMonth(root, fid, str(ctx.flags.month) || undefined);
+        const worktree = path.join(root, ".worktrees", fid);
         const fileFlag = str(ctx.flags.file) || undefined;
+        const shipWorktreeStatus = workflow === "ship" ? path.join(worktree, statusRelPath(month, fid)) : undefined;
         const status = fileFlag
             ? path.resolve(ctx.cwd, fileFlag)
-            : statusLocation({ cwd: ctx.cwd, workflow, fid, month }).path;
+            : shipWorktreeStatus !== undefined && fs.existsSync(shipWorktreeStatus)
+                ? shipWorktreeStatus
+                : statusLocation({ cwd: ctx.cwd, workflow, fid, month }).path;
         if (fs.existsSync(status) &&
             lastRun(fold(readStatusEvents(status)), workflow)?.status === "IN_PROGRESS") {
-            const worktree = path.join(root, ".worktrees", fid);
             const tree = fs.existsSync(worktree)
                 ? worktree
                 : (git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root);
             let cap;
             try {
-                cap = checkEscalateCap({ cwd: tree, file: status, workflow: workflow });
+                cap = checkEscalateCap({
+                    cwd: tree,
+                    displayCwd: ctx.cwd,
+                    file: status,
+                    workflow: workflow,
+                });
             }
             catch (err) {
                 if (err instanceof CommandError && err.code === EXIT_COUNTERS_MISSING_ESCALATE) {
@@ -464,10 +478,6 @@ async function failVerb(ctx) {
             }
         }
     }
-    // A refused file is skipped, so the failure below is still recorded and the lock released.
-    const { text, refused } = scrubFailureFiles(ctx.cwd, workflow, { fid, month: str(ctx.flags.month) || undefined }, { errorFile: str(ctx.flags.errorFile), stderrFile: str(ctx.flags.stderrFile) });
-    for (const { file, reason } of refused)
-        ctx.log(`${file}: ${reason}; skipped, not read or quoted`);
     // State only for a run that took the lock: without the token the failure came
     // before Step 1 locked, and nothing here is this run's to change.
     const state = token === undefined || fid === undefined
diff --git a/dist/ledgers/status.js b/dist/ledgers/status.js
index add3b8d1e..a86892c07 100644
--- a/dist/ledgers/status.js
+++ b/dist/ledgers/status.js
@@ -398,15 +398,23 @@ const rowFiles = (v) => {
     const single = trimmedString(v);
     return single !== "" ? [single] : [];
 };
-/** Compare two ISO-8601 timestamps chronologically via `Date.parse`, falling back to lexical order. */
+/**
+ * Strict weak ordering for status timestamps: missing or unparseable values partition before
+ * finite `Date.parse` timestamps, with finite values ordered chronologically and unparseable
+ * strings ordered lexicographically by code unit.
+ */
 export function tsCompare(a, b) {
-    const sa = String(a ?? "");
-    const sb = String(b ?? "");
-    const ma = Date.parse(sa);
-    const mb = Date.parse(sb);
-    if (!Number.isNaN(ma) && !Number.isNaN(mb))
+    const ma = typeof a === "string" ? Date.parse(a) : Number.NaN;
+    const mb = typeof b === "string" ? Date.parse(b) : Number.NaN;
+    const validA = Number.isFinite(ma);
+    const validB = Number.isFinite(mb);
+    if (validA && validB)
         return ma - mb;
-    return sa.localeCompare(sb);
+    if (validA !== validB)
+        return validA ? 1 : -1;
+    const sa = typeof a === "string" ? a : "";
+    const sb = typeof b === "string" ? b : "";
+    return sa < sb ? -1 : sa > sb ? 1 : 0;
 }
 function canonicalJson(value) {
     if (value === null || typeof value !== "object")
@@ -457,20 +465,18 @@ export function activeRunStatusRows(rows, workflow, opts) {
         }
     }
     const matchesWorkflow = (r) => r.workflow === workflow || (includeWorkflowless && r.workflow === undefined);
+    const startMs = typeof startAt === "string" ? Date.parse(startAt) : Number.NaN;
     const scoped = typeof startAt !== "string"
         ? rows.filter(matchesWorkflow)
         : rows.filter((r, idx) => {
             if (!matchesWorkflow(r))
                 return false;
-            if (typeof r.at === "string")
-                return tsCompare(r.at, startAt) >= 0;
+            const rowMs = typeof r.at === "string" ? Date.parse(r.at) : Number.NaN;
+            if (Number.isFinite(rowMs) && Number.isFinite(startMs))
+                return rowMs >= startMs;
             return startedIdx >= 0 && idx > startedIdx;
         });
-    return dedupeStatusRows(scoped.sort((a, b) => {
-        if (typeof a.at === "string" && typeof b.at === "string")
-            return tsCompare(a.at, b.at);
-        return 0;
-    }));
+    return dedupeStatusRows(scoped.sort((a, b) => tsCompare(a.at, b.at)));
 }
 /**
  * Extract distinct manager unstick episodes from `directed-fix` (`by: "manager"`) rows.
@@ -480,11 +486,7 @@ export function activeRunStatusRows(rows, workflow, opts) {
  * a manager `directed-fix` row lacks a non-empty `episode`.
  */
 export function managerUnstickEpisodes(rows, opts) {
-    const ordered = dedupeStatusRows([...rows].sort((a, b) => {
-        if (typeof a.at === "string" && typeof b.at === "string")
-            return tsCompare(a.at, b.at);
-        return 0;
-    }));
+    const ordered = dedupeStatusRows([...rows].sort((a, b) => tsCompare(a.at, b.at)));
     const byEpisode = new Map();
     for (const row of ordered) {
         if (row.type !== "directed-fix" || row.by !== "manager")
@@ -537,8 +539,9 @@ export function managerUnstickEpisodes(rows, opts) {
     }
     return [...byEpisode.values()];
 }
-/** Row types only the engine appends: `decisions counts`, `decisions apply` and `decisions record`; `status row` refuses them. */
+/** Row types only the engine appends: `decisions counts`, `decisions apply`, `decisions record`, `decisions route` and `counters grant`; `status row` refuses them. */
 export const ENGINE_ROW_TYPES = new Set([
+    "allowance-granted",
     "decision-counts",
     "decision-answer",
     "decision-ledger-append",
diff --git a/docs/capabilities.md b/docs/capabilities.md
index f49b9af3c..074a9aa08 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>364 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2533 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2535 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>289 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -281,7 +281,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_challenge["challenge<br/>54 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_context["context<br/>102 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_counters["counters<br/>53 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_counters["counters<br/>55 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_decisions["decisions<br/>38 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_fids["fids<br/>63 symbols · 1 files"]
@@ -355,7 +355,7 @@ flowchart LR
   end
   nscripts_harvest["scripts/harvest<br/>182 symbols · 3 files"]
   n_bkit_core_engine_commands_workflow_branches -->|132| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_workflows -->|88| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_workflows -->|89| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|82| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|59| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_worktrees -->|56| n_bkit_core_engine_commands_lib
@@ -390,10 +390,10 @@ flowchart LR
   n_bkit_core_engine_checks_tips_catalogue -->|23| n_bkit_core_engine_checks_tips_detect
   n_bkit_core_engine_commands_workflow_summary_findings -->|23| n_bkit_core_engine_commands_workflow_challenge
   n_bkit_core_engine_checks_before_repo -->|22| n_bkit_core_engine_shared_settings
+  n_bkit_core_engine_commands_workflow_counters -->|22| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tests -->|22| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_tools_instructions -->|22| n_bkit_core_engine_tools_instructions_sources
   n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
-  n_bkit_core_engine_commands_workflow_counters -->|21| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_land
   n_bkit_core_engine_commands_workflow_locks -->|20| n_bkit_core_engine_commands_lib
