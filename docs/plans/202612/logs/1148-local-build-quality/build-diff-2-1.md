diff --git a/.bkit/core/.bkit/templates.md b/.bkit/core/.bkit/templates.md
index 9f96c43fb..4c4e8ab20 100644
--- a/.bkit/core/.bkit/templates.md
+++ b/.bkit/core/.bkit/templates.md
@@ -395,7 +395,7 @@ vale sync
 
 ## slop-scan — `slop-scan.config.json`
 
-`lint:slop` reports. `bkit:slop:delta` (`bkit ci slop`, in `bkit:gate:static`) fails on net-new findings against the base. The base is `--base` / the bare argument, else `$SLOP_BASE_REF`, else the merge-base with `origin/dev` (else `origin/main`). `bkit tests run` and `bkit tests changed` supply the active run's start commit as `SLOP_BASE_REF` when the inherited value is unset or empty and `parentSha` is a full commit ID and an ancestor of HEAD. Explicit and inherited overrides still win. Without that default, the scanner uses the remote merge-base, then `HEAD~1`, then HEAD. CI passes its planner base, and pre-push on a `dev` push exports the same base as `SLOP_BASE_REF` (§ Git hooks), so both compare against the last green CI push run. On failure it logs each net-new / worsened finding (`path:line`, rule, message; line shifts dropped) and emits them as `findings`. Reference: https://github.com/benvinegar/slop-scan.
+`lint:slop` reports. `bkit:slop:delta` (`bkit ci slop`, in `bkit:gate:static`) fails on net-new findings against the base. The base is `--base` / the bare argument, else `$SLOP_BASE_REF`, else the merge-base with `origin/dev` (else `origin/main`). `bkit tests run` and `bkit tests changed` supply the active run's start commit as `SLOP_BASE_REF` when the inherited value is unset or empty and `parentSha` is a full commit ID and an ancestor of HEAD. When that inferred base equals HEAD, uncommitted working-tree changes are still scanned. Explicit bases and clean trees keep the HEAD shortcut. Explicit and inherited overrides still win. Without that default, the scanner uses the remote merge-base, then `HEAD~1`, then HEAD. CI passes its planner base, and pre-push on a `dev` push exports the same base as `SLOP_BASE_REF` (§ Git hooks), so both compare against the last green CI push run. On failure it logs each net-new / worsened finding (`path:line`, rule, message; line shifts dropped) and emits them as `findings`. Reference: https://github.com/benvinegar/slop-scan.
 
 ```bash
 pnpm add -D slop-scan@^0.3.0
diff --git a/.bkit/core/engine/commands/ci/ci.test.ts b/.bkit/core/engine/commands/ci/ci.test.ts
index 1f2b4d0a8..7ee86fd3a 100644
--- a/.bkit/core/engine/commands/ci/ci.test.ts
+++ b/.bkit/core/engine/commands/ci/ci.test.ts
@@ -30,6 +30,7 @@ const ENV_KEYS = [
   "PATH",
   "TMPDIR",
   "SLOP_BASE_REF",
+  "BKIT_SLOP_RUN_START_BASE",
   "FAKE_SLOP_JSON",
   "FAKE_SLOP_EXIT",
   "FAKE_SLOP_LOG",
@@ -62,6 +63,7 @@ const diedOfSigterm = (res: { status: number | null; signal: NodeJS.Signals | nu
 beforeEach(() => {
   savedEnv = Object.fromEntries(ENV_KEYS.map((k) => [k, process.env[k]]));
   delete process.env.SLOP_BASE_REF;
+  delete process.env.BKIT_SLOP_RUN_START_BASE;
   // The base worktree lands under os.tmpdir(); a private TMPDIR lets each test prove it was removed.
   tmpRoot = mkdir("bkit-ci-tmp-");
   process.env.TMPDIR = tmpRoot;
@@ -617,6 +619,126 @@ describe("bkit ci slop — real slop-scan", () => {
     localLimit(60_000),
   );
 
+  it(
+    "run-start gates reject an uncommitted feature finding while HEAD still equals the start",
+    async () => {
+      const { cwd, base: a } = realRepo({ "x.ts": CLEAN });
+      git(cwd, "update-ref", "refs/remotes/origin/dev", a);
+      git(cwd, "checkout", "-qb", "feat/1-x");
+      const driver = path.join(mkdir("bkit-ci-dirty-gate-"), "slop.mts");
+      fs.writeFileSync(
+        driver,
+        [
+          `import { runCommand } from ${JSON.stringify(path.join(__dirname, "..", "lib.ts"))};`,
+          `import { ciCommand } from ${JSON.stringify(path.join(__dirname, "ci.ts"))};`,
+          'process.exitCode = await runCommand(["ci", "slop", "--json"], [ciCommand], { classicVerbs: new Set(), cwd: process.cwd() });',
+        ].join("\n"),
+      );
+      write(
+        cwd,
+        "package.json",
+        JSON.stringify({
+          scripts: {
+            "bkit:gate:static": `${JSON.stringify(requireTsx())} ${JSON.stringify(driver)}`,
+          },
+        }),
+      );
+      write(cwd, ".gitignore", "/logs/\n/docs/plans/\n");
+      write(cwd, "y.ts", EMPTY_CATCH);
+      const b = commit(cwd, "local dev inherits a finding");
+      git(cwd, "branch", "dev", b);
+      const statusRel = "docs/plans/202612/logs/1-x/status.jsonl";
+      write(
+        cwd,
+        statusRel,
+        `${JSON.stringify({ type: "workflow-started", workflow: "build", parentSha: b, at: "2026-12-01T00:00:00Z" })}\n`,
+      );
+      write(cwd, "z.ts", EMPTY_CATCH.replace("risky", "featureRisk"));
+      expect(process.env.SLOP_BASE_REF).toBeUndefined();
+      expect(git(cwd, "rev-parse", "HEAD")).toBe(b);
+      expect(git(cwd, "rev-parse", "origin/dev")).toBe(a);
+      expect(git(cwd, "ls-files", "--others", "--exclude-standard")).toBe("z.ts");
+
+      const gate = async (argv: string[]) => {
+        const out: string[] = [];
+        const err: string[] = [];
+        const code = await runCommand(["tests", ...argv, "--json"], [testsCommand], {
+          classicVerbs: new Set(),
+          cwd,
+          io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+        });
+        return {
+          code,
+          result: JSON.parse(out.join("")) as Record<string, unknown>,
+          err: err.join(""),
+        };
+      };
+      // Execute both direct-call paths before asserting, so a regression shows both outcomes.
+      const direct = await gate([
+        "run",
+        "--gate=bkit:gate:static",
+        `--file=${statusRel}`,
+        "--workflow=build",
+        "--step=build-group-gate-2",
+        "--log=logs/dirty.log",
+      ]);
+      const changed = await gate(["changed", "--fallback=bkit:gate:static"]);
+      const outcomes = [
+        { ...direct, output: fs.readFileSync(path.join(cwd, "logs/dirty.log"), "utf8") },
+        { ...changed, output: changed.err },
+      ];
+      expect(outcomes.map((result) => result.code)).toEqual([1, 1]);
+      for (const outcome of outcomes) {
+        expect(outcome.result).toMatchObject({ verdict: "FAIL", exitCode: 1 });
+        const scannerLine = outcome.output
+          .split("\n")
+          .map((line) => line.replace(/^[^{]*/, ""))
+          .find((line) => line.startsWith('{"passed":'));
+        expect(scannerLine, outcome.output).toBeDefined();
+        const scanner = JSON.parse(scannerLine!) as Record<string, unknown>;
+        expect(scanner).toMatchObject({ base: b, passed: false, skipped: null });
+        expect(scanner.findings).toContainEqual(
+          expect.objectContaining({ path: "z.ts", ruleId: "defensive.empty-catch" }),
+        );
+        expect(scanner.findings).not.toContainEqual(expect.objectContaining({ path: "y.ts" }));
+      }
+      expect(git(cwd, "rev-parse", "HEAD")).toBe(b);
+      expect(git(cwd, "ls-files", "--others", "--exclude-standard")).toBe("z.ts");
+      expectCleaned(cwd);
+    },
+    localLimit(60_000),
+  );
+
+  it("only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip", async () => {
+    const { cwd, base } = realRepo({ "x.ts": CLEAN });
+    const head = git(cwd, "rev-parse", "HEAD");
+    process.env.SLOP_BASE_REF = head;
+    process.env.BKIT_SLOP_RUN_START_BASE = head;
+    const clean = await run(cwd, []);
+    expect(clean.code).toBe(0);
+    expect(clean.json).toMatchObject({ passed: true, skipped: "base-is-head", base: head });
+
+    write(cwd, "z.ts", EMPTY_CATCH);
+    const inferred = await run(cwd, []);
+    expect(inferred.code).toBe(1);
+    expect(inferred.json).toMatchObject({ passed: false, skipped: null, base: head });
+    expect(inferred.json.findings).toContainEqual(expect.objectContaining({ path: "z.ts" }));
+    for (const argv of [[`--base=${head}`], [head]]) {
+      const explicit = await run(cwd, argv);
+      expect(explicit.code).toBe(0);
+      expect(explicit.json).toMatchObject({ passed: true, skipped: "base-is-head", base: head });
+    }
+    process.env.BKIT_SLOP_RUN_START_BASE = base;
+    const mismatched = await run(cwd, []);
+    expect(mismatched.code).toBe(0);
+    expect(mismatched.json).toMatchObject({ passed: true, skipped: "base-is-head", base: head });
+    delete process.env.BKIT_SLOP_RUN_START_BASE;
+    const inherited = await run(cwd, []);
+    expect(inherited.code).toBe(0);
+    expect(inherited.json).toMatchObject({ passed: true, skipped: "base-is-head", base: head });
+    expectCleaned(cwd);
+  });
+
   it(
     "a genuinely new finding fails the gate",
     async () => {
diff --git a/.bkit/core/engine/commands/ci/ci.ts b/.bkit/core/engine/commands/ci/ci.ts
index abff6a7e6..9ae98a027 100644
--- a/.bkit/core/engine/commands/ci/ci.ts
+++ b/.bkit/core/engine/commands/ci/ci.ts
@@ -299,9 +299,29 @@ function slop(ctx: RunContext): Promise<number> | number {
   }
   const base = sha.stdout;
   if (base === runGit(ctx.cwd, ["rev-parse", "HEAD"]).stdout) {
-    ctx.log("base resolves to HEAD — no committed delta to check; skipping.");
-    ctx.emit({ passed: true, skipped: "base-is-head", baseRef, base, ...empty });
-    return EXIT.OK;
+    const inferredRunStart =
+      given === undefined &&
+      process.env.SLOP_BASE_REF === base &&
+      process.env.BKIT_SLOP_RUN_START_BASE === base;
+    let dirty = false;
+    if (inferredRunStart) {
+      const status = gitRaw(top.stdout, [
+        "status",
+        "--porcelain=v1",
+        "-z",
+        "--untracked-files=all",
+      ]);
+      if (status.status !== 0) {
+        ctx.log(`could not read the working tree for the run-start slop base: ${status.stderr}`);
+        return EXIT_SLOP_FAILED;
+      }
+      dirty = status.stdout !== "";
+    }
+    if (!dirty) {
+      ctx.log("base resolves to HEAD — no committed delta to check; skipping.");
+      ctx.emit({ passed: true, skipped: "base-is-head", baseRef, base, ...empty });
+      return EXIT.OK;
+    }
   }
 
   const wt = fs.mkdtempSync(path.join(os.tmpdir(), "slop-delta."));
diff --git a/.bkit/core/engine/commands/workflow/tests-changed.ts b/.bkit/core/engine/commands/workflow/tests-changed.ts
index 3dd580618..8e308cbf9 100644
--- a/.bkit/core/engine/commands/workflow/tests-changed.ts
+++ b/.bkit/core/engine/commands/workflow/tests-changed.ts
@@ -28,7 +28,7 @@ export function runStartSlopEnv(
   const sha = activeRunStart(run.file, run.workflow)?.parentSha;
   if (typeof sha !== "string" || !/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(sha)) return {};
   if (!runGit(top, ["merge-base", "--is-ancestor", sha, "HEAD"]).ok) return {};
-  return { SLOP_BASE_REF: sha };
+  return { SLOP_BASE_REF: sha, BKIT_SLOP_RUN_START_BASE: sha };
 }
 
 /**
diff --git a/.bkit/templates.md b/.bkit/templates.md
index 0319d7739..ce8748652 100644
--- a/.bkit/templates.md
+++ b/.bkit/templates.md
@@ -395,7 +395,7 @@ vale sync
 
 ## slop-scan — `slop-scan.config.json`
 
-`lint:slop` reports. `bkit:slop:delta` (`bkit ci slop`, in `bkit:gate:static`) fails on net-new findings against the base. The base is `--base` / the bare argument, else `$SLOP_BASE_REF`, else the merge-base with `origin/dev` (else `origin/main`). `bkit tests run` and `bkit tests changed` supply the active run's start commit as `SLOP_BASE_REF` when the inherited value is unset or empty and `parentSha` is a full commit ID and an ancestor of HEAD. Explicit and inherited overrides still win. Without that default, the scanner uses the remote merge-base, then `HEAD~1`, then HEAD. CI passes its planner base, and pre-push on a `dev` push exports the same base as `SLOP_BASE_REF` (§ Git hooks), so both compare against the last green CI push run. On failure it logs each net-new / worsened finding (`path:line`, rule, message; line shifts dropped) and emits them as `findings`. Reference: https://github.com/benvinegar/slop-scan.
+`lint:slop` reports. `bkit:slop:delta` (`bkit ci slop`, in `bkit:gate:static`) fails on net-new findings against the base. The base is `--base` / the bare argument, else `$SLOP_BASE_REF`, else the merge-base with `origin/dev` (else `origin/main`). `bkit tests run` and `bkit tests changed` supply the active run's start commit as `SLOP_BASE_REF` when the inherited value is unset or empty and `parentSha` is a full commit ID and an ancestor of HEAD. When that inferred base equals HEAD, uncommitted working-tree changes are still scanned. Explicit bases and clean trees keep the HEAD shortcut. Explicit and inherited overrides still win. Without that default, the scanner uses the remote merge-base, then `HEAD~1`, then HEAD. CI passes its planner base, and pre-push on a `dev` push exports the same base as `SLOP_BASE_REF` (§ Git hooks), so both compare against the last green CI push run. On failure it logs each net-new / worsened finding (`path:line`, rule, message; line shifts dropped) and emits them as `findings`. Reference: https://github.com/benvinegar/slop-scan.
 
 ```bash
 pnpm add -D slop-scan@^0.3.0
diff --git a/.bkit/version b/.bkit/version
index 3ea7279f5..d360bfe54 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -202,7 +202,7 @@
     ".cursor/agents/bkit-utility-update-roadmap.md": "cf60f656e53acc2a26f69b40f95b277d1f5dccb7edf32fabb391fd8978213ec9",
     "docs/templates/bkit-audit-agents.md": "041a887ecba769063d36c19281b4614203ed48aa0b8a5f34dc62803b6bd70f9b",
     "docs/templates/bkit-audit-prompts.md": "6a4e3ca69508aac3324c09613a833581100ea362ff41d6b110331ca15830d2b6",
-    ".bkit/templates.md": "536911d970f106d28eaba02e83d34fc1eb16be8d6beb833e599b9ef2468012fe",
+    ".bkit/templates.md": "6cb35b33951bcc46bc6f80b5a49f93941b397802304a6dcfcd08d08949515665",
     "docs/templates/bkit-audit-adoption.md": "bf5f6e52c54caadec42097931f4bfa636561ea0dc1ed4882b55deafdfe0f8db5",
     ".bkit/cloud.md": "a30f3cba0fb2a73a4122063aef515b5e6a3fecb550abcb047ed8f8fecc6b162a",
     ".bkit/comparison.md": "149345a19264864aa9b214f72591bfefba730d3d1ef2745a70354032a16e43ac",
diff --git a/DETAILS.md b/DETAILS.md
index 1fb2f8ac0..33c2fcd20 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>325 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2201 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2202 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>489 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
diff --git a/dist/commands/ci/ci.js b/dist/commands/ci/ci.js
index 4f6680448..f0dc9ec91 100644
--- a/dist/commands/ci/ci.js
+++ b/dist/commands/ci/ci.js
@@ -249,9 +249,28 @@ function slop(ctx) {
     }
     const base = sha.stdout;
     if (base === runGit(ctx.cwd, ["rev-parse", "HEAD"]).stdout) {
-        ctx.log("base resolves to HEAD — no committed delta to check; skipping.");
-        ctx.emit({ passed: true, skipped: "base-is-head", baseRef, base, ...empty });
-        return EXIT.OK;
+        const inferredRunStart = given === undefined &&
+            process.env.SLOP_BASE_REF === base &&
+            process.env.BKIT_SLOP_RUN_START_BASE === base;
+        let dirty = false;
+        if (inferredRunStart) {
+            const status = gitRaw(top.stdout, [
+                "status",
+                "--porcelain=v1",
+                "-z",
+                "--untracked-files=all",
+            ]);
+            if (status.status !== 0) {
+                ctx.log(`could not read the working tree for the run-start slop base: ${status.stderr}`);
+                return EXIT_SLOP_FAILED;
+            }
+            dirty = status.stdout !== "";
+        }
+        if (!dirty) {
+            ctx.log("base resolves to HEAD — no committed delta to check; skipping.");
+            ctx.emit({ passed: true, skipped: "base-is-head", baseRef, base, ...empty });
+            return EXIT.OK;
+        }
     }
     const wt = fs.mkdtempSync(path.join(os.tmpdir(), "slop-delta."));
     const outDir = fs.mkdtempSync(path.join(os.tmpdir(), "slop-delta-out."));
diff --git a/dist/commands/workflow/tests-changed.js b/dist/commands/workflow/tests-changed.js
index dae95be8a..23fd4d30d 100644
--- a/dist/commands/workflow/tests-changed.js
+++ b/dist/commands/workflow/tests-changed.js
@@ -25,7 +25,7 @@ export function runStartSlopEnv(top, run) {
         return {};
     if (!runGit(top, ["merge-base", "--is-ancestor", sha, "HEAD"]).ok)
         return {};
-    return { SLOP_BASE_REF: sha };
+    return { SLOP_BASE_REF: sha, BKIT_SLOP_RUN_START_BASE: sha };
 }
 /**
  * bkit's own workflow bookkeeping records: plans, logs, audit reports, ledgers, roadmap,
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 0c0b2c0d6..603d3c0d8 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>325 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2201 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2202 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>489 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
@@ -306,7 +306,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_tasks["tasks<br/>25 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests["tests<br/>153 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>37 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>12 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>13 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>90 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_workflows["workflows<br/>92 symbols · 1 files"]
@@ -432,6 +432,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|14| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_context -->|14| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_summary -->|14| n_bkit_core_engine_commands_workflow_open_decision
+  n_bkit_core_engine_commands_workflow_tests_changed -->|14| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_install_modules_claude -->|14| n_bkit_core_engine_install_write
   nscripts_harvest -->|14| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_checks_after_index -->|13| n_bkit_core_engine_checks_after_tools
@@ -442,7 +443,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_junit -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_run_facts -->|13| n_bkit_core_engine_ledgers_telemetry
-  n_bkit_core_engine_commands_workflow_tests_changed -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tracker -->|13| n_bkit_core_engine_shared_json
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_json
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_package_roots
@@ -454,6 +454,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_run_facts -->|12| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_challenge
   n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_ledgers
+  n_bkit_core_engine_commands_workflow_tests -->|12| n_bkit_core_engine_commands_workflow_tests_changed
   n_bkit_core_engine_commands_workflow_workflows -->|12| n_bkit_core_engine_commands_workflow_branches
   n_bkit_core_engine_commands_workflow_workflows -->|12| n_bkit_core_engine_commands_land
   n_bkit_core_engine_commands_install_upgrade -->|11| n_bkit_core_engine_install_template_copies
@@ -465,7 +466,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_locks -->|11| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_runs -->|11| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_tests -->|11| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_tests -->|11| n_bkit_core_engine_commands_workflow_tests_changed
   n_bkit_core_engine_commands_workflow_tracker -->|11| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_worktrees -->|11| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_install_modules_opencode -->|11| n_bkit_core_engine_render_models
@@ -800,7 +800,7 @@ flowchart LR
   linkStyle 82 stroke:#59636e,stroke-width:6px
   linkStyle 83 stroke:#59636e,stroke-width:6px
   linkStyle 84 stroke:#59636e,stroke-width:6px
-  linkStyle 85 stroke:#59636eb3,stroke-width:3px
+  linkStyle 85 stroke:#59636e,stroke-width:6px
   linkStyle 86 stroke:#59636eb3,stroke-width:3px
   linkStyle 87 stroke:#59636eb3,stroke-width:3px
   linkStyle 88 stroke:#59636eb3,stroke-width:3px
diff --git a/docs/testing.md b/docs/testing.md
index f8ec12cdd..c5ac8d55d 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -996,7 +996,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/ledgers/compact.test.ts` | Unit | Keyed-ledger compaction: superseded rows dropped, winner kept in place (equal `ts` → later line); fold unchanged apart from `firstTs` / `updates`; winners stamped `firstTs` / `updates` right after `ts`, stale values corrected; idempotent; malformed, non-object, blank, keyless and other-kind lines kept byte-for-byte; CRLF and missing final newline kept; union-resurrected rows dropped again with the count kept; parallel same-key updates both counted; same-`ts` copies counted once; old-shape rows folded by identity; `compactLedgers` writes via temp file, dry run counts only, an already-compact or missing ledger untouched. |
 | `.bkit/core/engine/ledgers/clamp-log.test.ts` | Unit | Clamp record log path (checkout `tmp/`, attempt suffix, non-git fallback) and reading (never drained, malformed line reported, missing log empty). |
 | `commands/workflow/plans.test.ts` | Unit | `bkit plans parse / comment`: `WS-N` and `P-N` blocks with `Covers` and `Requires`, one implicit plan per workstream when no `## Suggested Plans`, none → exit 3, comment body lists each plan with its covered workstreams. |
-| `commands/ci/ci.test.ts` | Unit + real `slop-scan` | With stale origin/dev, a real default workflow gate excludes inherited findings at the run start while rejecting a feature finding; an explicit scanner base and override precedence remain covered. `bkit ci slop`: net-finding / net-score gate, net-new / worsened findings named (line-shift pairs dropped), base resolution (`--base`, bare argument, `$SLOP_BASE_REF`, merge-base fallbacks, skip when absent or HEAD), slop-scan could-not-run vs failed, base worktree removed on SIGTERM. `bkit ci prose` (fake vale): glob selection, vale exit mapping, fail when Vale/styles are unavailable; skip a valid empty file selection, write-good restore from the main worktree else `vale sync`. `bkit ci skip-token`: token in subject or body, `--ref`, unreadable commit. `bkit ci min-push`: the floor (`docs/plans/**`, `docs/audits/**`, `minPushPaths`, `ciSkipPaths`), every `--ref` checked, and the audit-template exception: accepted only when the text through `<!-- bkit:end -->` is unchanged; a new, deleted or renamed template, a second marker, `bkit-plan.md` or a nested template is refused; `--update` logs an accepted template once. `--target=main`: measured from the merge-base with `refs/remotes/origin/main`, so a local branch or tag named `origin/main` does not move the base; refuses a `docs/audits/**` file (a non-ASCII name too) or a changed audit-template project section, even when `minPushPaths` matches or the change is already on `origin/dev`; a template whose managed block does not parse (no markers, a second `<!-- bkit:end -->`, CRLF, new to `main` below a duplicated end marker) counts its whole text as project text, and one that parses at both sides is compared by its project section only; the refused files go in `audit`, `outside` keeps the files no min-push path matches, and stderr carries the dev-only sentence on an audit refusal only; a plans-only range is accepted, and a range that looks empty against `origin/dev` gets the same answer as without `--target` and names no audit file; exits 7 when `refs/remotes/origin/main` does not resolve or a changed template cannot be read at the pushed commit; without `--target` an audit-only range stays a min push. |
+| `commands/ci/ci.test.ts` | Unit + real `slop-scan` | With stale origin/dev, a real default workflow gate excludes inherited findings at the run start while rejecting a feature finding; both runners reject uncommitted feature findings when the inferred start equals HEAD, while explicit flag, bare and inherited bases and clean trees retain the HEAD shortcut. An inferred marker must match the selected base. `bkit ci slop`: net-finding / net-score gate, net-new / worsened findings named (line-shift pairs dropped), base resolution (`--base`, bare argument, `$SLOP_BASE_REF`, merge-base fallbacks, skip when absent or HEAD), slop-scan could-not-run vs failed, base worktree removed on SIGTERM. `bkit ci prose` (fake vale): glob selection, vale exit mapping, fail when Vale/styles are unavailable; skip a valid empty file selection, write-good restore from the main worktree else `vale sync`. `bkit ci skip-token`: token in subject or body, `--ref`, unreadable commit. `bkit ci min-push`: the floor (`docs/plans/**`, `docs/audits/**`, `minPushPaths`, `ciSkipPaths`), every `--ref` checked, and the audit-template exception: accepted only when the text through `<!-- bkit:end -->` is unchanged; a new, deleted or renamed template, a second marker, `bkit-plan.md` or a nested template is refused; `--update` logs an accepted template once. `--target=main`: measured from the merge-base with `refs/remotes/origin/main`, so a local branch or tag named `origin/main` does not move the base; refuses a `docs/audits/**` file (a non-ASCII name too) or a changed audit-template project section, even when `minPushPaths` matches or the change is already on `origin/dev`; a template whose managed block does not parse (no markers, a second `<!-- bkit:end -->`, CRLF, new to `main` below a duplicated end marker) counts its whole text as project text, and one that parses at both sides is compared by its project section only; the refused files go in `audit`, `outside` keeps the files no min-push path matches, and stderr carries the dev-only sentence on an audit refusal only; a plans-only range is accepted, and a range that looks empty against `origin/dev` gets the same answer as without `--target` and names no audit file; exits 7 when `refs/remotes/origin/main` does not resolve or a changed template cannot be read at the pushed commit; without `--target` an audit-only range stays a min push. |
 | `commands/setup/setup.test.ts` | Unit (stub `gh`) | `bkit setup protect-main`: policy payload requiring `bkit.testing.ciCapstone`, pre-flight on the CI workflow and job name, `--dry-run`, `--print`, unauthenticated vs missing `gh`. |
 | `.bkit/core/engine/shared/settings.test.ts`, `json.test.ts`, `package-json.test.ts`, `package-manager.test.ts`, `timeouts.test.ts`, `egress.test.ts`, `branches.test.ts` | Unit | `package.json` `bkit` settings with per-key defaults (`testing.ciWorkflow`, `testing.ciCapstone`, `testing.ciGenerated` and `ciGeneratedSteps` = `CI_GENERATED_FLOOR` plus the key, `workflows.worktree.copy` / `install`, ask points (`ask` and limit per point, bad values falling back), tracker, board, required lanes, OpenCode providers, cloud variant, dependency-updater opt-out, which of tracker / cloud variant were explicitly set, an unknown tracker value kept as written); `package.json` edits; `parseJson` / `readJsonFile` (not JSON, a missing file and a directory all give `{ ok: false }`, never a throw); the installing-version reader (`readInstallingVersion`: the package's own version, and a throw naming the file when `package.json` is missing, not a JSON object, or lacks a non-empty string `version`); package-manager commands and could-not-run codes; the `TIMEOUTS` table; egress registry shape (bare lowercase hostnames, no duplicates, provider key placeholders); shared-branch rule (`isSharedBranch` true for `dev` / `main` only, false for look-alikes and the empty string); `workflows.build.publish` (default `true`, an explicit `local: false`, `remote: false` coerced to `true`, every invalid key listed, a non-object block reported). |
 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | Unit (markdown-invariant) | Shapes commands and routes depend on: one bkit lookup per workflow held as `{BKIT}`, Step 1 prompt file + `fids parse --prompt-file` + `fids resolve` + gated FID / lock in every phase workflow, `status resume` Resume and build's `openDecision` (a red gate re-run taken from `gateRerun` and `rerunFrom`, with no `GATE_RERUN` in `bkit-build.md`), build Decision Pause `Fix now` (a challenge task rewritten in place to the owner's direction, a hard blocker with no direction asked again, each `Fix now` item's `--fix-task` recorded before `tests plan-check`, `bkit-build` recording owner answers with one `decisions apply` call and routing a resumed pause with no question to `decisions check`, no workflow naming the engine decision file or the build reason file or passing the owner's words in `--reason`, no second acceptance on a reopened `DECIDED` / `ASSUMED` pause, a verify or holistic pause routed `continue` ahead of the re-runs only through `decisions skip` (holistic through `tasks tick --decision` without `--group` before the decision row, then Step 11; verify through `tasks tick --decision` before the decision row, a non-zero exit to the Failure Path, then Step 7; both `VERIFY_GAPS` lists titling items `Task {N}`), the **Owner decisions** contract naming the task block), ship `fids plans`, plan `fids design` with files, pre-worktree commit `--root`, one `workflows fail` per Failure Path (error via `--error-file` to `{workflow}-error.md` in the log folder, stderr file limited to the last 20 lines, no heredoc in any prompt or workflow, no `{OUTBOX}/*-result.json`, `--result-file`, `decision-items.json` or `decisions compose`), design / plan / build / debug keep the record through one `handover --push --worktree="{WORKTREE_PATH}"` skipped without a worktree, and ship `--flush`, build and debug gate logs written by `tests run --artifact` with failures from the engine's count, the committed test log and Step 13 reading it, challenge attempt via `--attempt-of`, PR URL in `artifacts`, the exit 5 / 6 re-ask Finish line and no `steps verdict`, the four `status route --require=strategy` sites, each holding `repeatTests` and passing `Repeat tests` to its agent, with the gaps-remediate and failure-diagnose prompts applying `PIVOT` and `FINAL` to `Repeat tests` only, auto's single `runs context`, a fresh `context diff` file written right before each agent that reads the diff, debug Step 1 decided by one `status route --prompt-file`, ship `runs gate --squash-of` / `branches sync-dev` / skill prune / `runs revalidate` / `prs merge` / `workflows close --flush` removing the worktree then returning to `{REPO_ROOT}`, design / plan close through `promote` → `land` → `links`, Locks lines without a lock-age wait, issue-less runs (no Step 1 STOP on a missing issue, the true-block `fids parse` Route with its exit 3 STOP for a non-slug branch, the `base.ref` = `dev` assert on every MCP merge fallback, every issue-tied call behind `**Skip if** ISSUE_ID empty`, `fids resolve` / `steps gate` carrying `--issue`, kill-switch checks skipped) and debug on `dev` (`{BASE_FLAG}` on every `context diff` and non-marker `branches scan-diff` line, `--base={startSha}` in place on dev and empty otherwise, the no-leak scan taking `{NOLEAK_BASE}` (`--base={startSha}` in place on dev, else `--base=origin/dev`), the build migration scan and the ship `context diff` lines passing `--base=origin/dev`, no push in Steps 9 / 10, the `EXIT_FOREIGN_PATH` stop-and-ask); plan's single review round (two reviewers + scope check), `tests plan-check --existence=refuse` after every plan-writing step, build Decision Pause `Fix now` and Step 8 sub-step 7 passing `--no-packing` while build Step 4 and `bkit-plan.md` omit it, no workflow naming a removed plan flag; build Branch Sync merging its docs, Plan Convert checking the plan, converting one with no task markers and checking again, Step 7 taking the next group's brief, Step 8 verifying the group's own diff; build Step 10 routing a red holistic gate to the holistic fix round with a `Holistic gate` Context line, a holistic pause with a red gate asking the loop question and never routing `continue`, the Decision Pause reading the holistic gate log for the base check, and no `cleanBase` or `HOLISTIC_BASE`; build Step 11 running `challenge gate` before the reviewers; build publish ending (`publish` resolved through `status route`, re-derived on resume, the non-LOCAL coercion warning, a held close skipping push / PR / CI and appending the held roadmap row, the `publish=true` close path kept, Gate 15 conditional, only the close gate on the held path, no push on a held or pre-publish Failure Path and Decision Pause); the build challenge (Step 11 holding the merge's trend and overflow locations for the Decision Pause, which asks about each task on a `stuck` or `worse` trend and recommends `Fix now` for every CRITICAL or HIGH task; each challenge prompt's output task block parsing with a `Goal` mark; plan conversion creating every goal section the reviewers judge against). |
