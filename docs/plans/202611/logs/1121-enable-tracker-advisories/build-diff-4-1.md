diff --git a/.bkit/core/engine/commands/install/doctor.test.ts b/.bkit/core/engine/commands/install/doctor.test.ts
index b446a7341..0982cc22d 100644
--- a/.bkit/core/engine/commands/install/doctor.test.ts
+++ b/.bkit/core/engine/commands/install/doctor.test.ts
@@ -461,7 +461,7 @@ describe("runDoctor — antigravity host diagnostics", () => {
     expect(hooksOnlyOut).toContain("--- codex host diagnostics ---");
     expect(hooksOnlyOut).toContain("codex binary: FOUND (/usr/local/bin/codex)");
     expect(hooksOnlyOut).toContain(".codex/hooks.json: PRESENT");
-    expect(hooksOnlyOut).toContain(".codex/config.toml: ABSENT (run: bkit install --codex)");
+    expect(hooksOnlyOut).not.toContain(".codex/config.toml: ABSENT (run: bkit install --codex)");
 
     logSpy.mockClear();
     fs.unlinkSync(path.join(cwd, ".codex", "hooks.json"));
@@ -472,7 +472,6 @@ describe("runDoctor — antigravity host diagnostics", () => {
     expect(configOnlyOut).toContain("--- codex host diagnostics ---");
     expect(configOnlyOut).toContain("codex binary: NOT FOUND");
     expect(configOnlyOut).toContain(".codex/hooks.json: ABSENT (run: bkit install --codex)");
-    expect(configOnlyOut).toContain(".codex/config.toml: PRESENT");
 
     logSpy.mockClear();
     fs.rmSync(path.join(cwd, ".codex"), { recursive: true, force: true });
@@ -480,7 +479,30 @@ describe("runDoctor — antigravity host diagnostics", () => {
     const flagOut = out();
     expect(flagOut).toContain("--- codex host diagnostics ---");
     expect(flagOut).toContain(".codex/hooks.json: ABSENT (run: bkit install --codex)");
-    expect(flagOut).toContain(".codex/config.toml: ABSENT (run: bkit install --codex)");
+    expect(flagOut).not.toContain(".codex/config.toml: ABSENT (run: bkit install --codex)");
+  });
+
+  it("runDoctor never advises bkit install --codex for the consumer-owned .codex/config.toml", async () => {
+    // A correct Codex install: bkit writes .codex/agents/ and .codex/hooks.json, never
+    // .codex/config.toml, so the doctor must not send the user to `bkit install --codex` for it.
+    fs.mkdirSync(path.join(cwd, ".codex", "agents"), { recursive: true });
+    fs.writeFileSync(path.join(cwd, ".codex", "hooks.json"), '{"hooks":{}}', "utf-8");
+    mockWhich({ codex: "/usr/local/bin/codex" });
+    await runDoctor(new Set(), null);
+    const installedOut = out();
+    expect(installedOut).toContain("--- codex host diagnostics ---");
+    expect(installedOut).toContain(".codex/hooks.json: PRESENT");
+    expect(installedOut).not.toContain(".codex/config.toml: ABSENT (run: bkit install --codex)");
+    expect(installedOut).not.toMatch(/\.codex\/config\.toml[^\n]*bkit install --codex/);
+
+    logSpy.mockClear();
+    fs.rmSync(path.join(cwd, ".codex"), { recursive: true, force: true });
+    mockWhich({});
+    await runDoctor(new Set(["codex"]), null);
+    const flagOut = out();
+    expect(flagOut).toContain("--- codex host diagnostics ---");
+    expect(flagOut).toContain(".codex/hooks.json: ABSENT (run: bkit install --codex)");
+    expect(flagOut).not.toMatch(/\.codex\/config\.toml[^\n]*bkit install --codex/);
   });
 
   it("runDoctor prints cursor host diagnostics when cursor is installed", async () => {
diff --git a/.bkit/core/engine/commands/install/doctor.ts b/.bkit/core/engine/commands/install/doctor.ts
index eab9bcd19..041ac0ded 100644
--- a/.bkit/core/engine/commands/install/doctor.ts
+++ b/.bkit/core/engine/commands/install/doctor.ts
@@ -363,7 +363,7 @@ export async function runDoctor(
       host: "codex",
       binaries: ["codex"],
       missingHint: "install Codex CLI or add codex to PATH",
-      files: [".codex/hooks.json", ".codex/config.toml"],
+      files: [".codex/hooks.json"],
     },
     {
       host: "cursor",
diff --git a/dist/commands/install/doctor.js b/dist/commands/install/doctor.js
index ae17c3c82..ea3fab3e8 100644
--- a/dist/commands/install/doctor.js
+++ b/dist/commands/install/doctor.js
@@ -281,7 +281,7 @@ export async function runDoctor(modules, opencodeProvider) {
             host: "codex",
             binaries: ["codex"],
             missingHint: "install Codex CLI or add codex to PATH",
-            files: [".codex/hooks.json", ".codex/config.toml"],
+            files: [".codex/hooks.json"],
         },
         {
             host: "cursor",
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index f702223f0..ca21d2ad1 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -834,3 +834,6 @@
 {"schema":3,"ts":1797467293312,"firstTs":1797467293312,"updates":1,"kind":"deferral","key":"910-1014-gate-box-criterion-tracker-state","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-v2-reviewed.md § Out of Scope","docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-v2-reviewed.md § Open Questions & Assumptions Q5","https://github.com/cbartens/bkit/issues/1014","1014-workflow-gate-blocks-retired-with-the-boxes"],"type":"issue","category":"agentic","severity":"LOW","reason":"needs-decision","summary":"Whether issue 1014 marks its gate-box criterion done once the issue 910 build deletes unread gate boxes and retires their shared clauses waits on an owner decision.","description":"Decision needed: does the owner approval recorded for issue 1014 (`1014-workflow-gate-blocks-retired-with-the-boxes`) reach the issue 910 build, and is that part of issue 1014 then done? Options: A) issue 910 carries out the gate-box scope and the owner marks that criterion of 1014 done; B) the box deletions and clause retirement stay with the 1014 build, and issue 910 only adds the `steps gate` checks. The reviewed plan asks this as Q5 and recommends A.","status":"OPEN"}
 {"schema":3,"ts":1797477050866,"firstTs":1797464117239,"updates":2,"kind":"deferral","key":"995-oos-steps-finish-invocation-flag","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:record-910-owner-answers"},"references":["#995 § Open Questions (gap 5)","#910","docs/plans/202612/logs/995-hand-every-subagent/plan-v1-draft.md § Out of Scope",".bkit/core/engine/commands/workflow/lib.ts","910-steps-finish-records-invocation","docs/plans/202612/910-bookkeeping-engine-keeps-plan.md § Task 9"],"status":"CLOSED","type":"issue","category":"tooling","severity":"LOW","reason":"scope-declared","summary":"bkit steps finish taking --invocation stays out of the #995 plan; the plan hands ids to subagents only","description":"The #995 plan (Open Question Q1, default A) leaves `bkit steps finish` without an `--invocation` flag. Only `ledgers` and `runs` accept INVOCATION_FLAG today (lib.ts). Linking a finished step row to the invocation is engine bookkeeping, the theme of #910. Closed: the owner added the flag to #910 on 17 December 2026; Task 9 of the #910 plan builds it.","remediation":"Add `--invocation` to `bkit steps finish` under #910, or reopen in #995 if the owner answers Q1 with B."}
 {"schema":3,"ts":1797477050868,"firstTs":1797464117240,"updates":2,"kind":"deferral","key":"995-oos-repeated-run-context-flags","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:record-910-owner-answers"},"references":["#995 § Open Questions","audit-deterministic-bookkeeping-repeated-run-context-flags","docs/audits/202611/failures-20261116T065554Z.md failures-11","#910","docs/plans/202612/logs/995-hand-every-subagent/plan-v1-draft.md § Out of Scope","910-repeated-run-context-flags-dropped"],"status":"CLOSED","type":"issue","category":"tooling","severity":"LOW","reason":"scope-declared","summary":"The repeated --workflow/--step/--file flags on workflow commands (audit failures-11) stay out of #995; their nearest home is #910","description":"Audit finding failures-11 (LOW) names repeated run-context flags on workflow commands and gives #910 as the nearest home. The #995 plan (Open Question Q3, default A) changes what subagents receive, not the flags orchestrators pass. Closed: the owner keeps the 17 November decision — the id stays explicit on every call — so the repeated flags stay and no issue takes them (Owner, 17 December 2026).","remediation":"Carry the finding in #910."}
+{"schema":3,"ts":1797594630749,"firstTs":1797594630749,"updates":1,"kind":"deferral","key":"1121-enable-tracker-advisories-challenge-low-bkit-core-engine-commands-install-doctor-ts-46-d316890f","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1121-enable-tracker-advisories"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A hand-written Codex agent that pins `model = \"gpt-6.1-sol\" # audits` or `model = 'gpt-6.1-sol'` shows in `bkit status` as `model: none pinned in .codex/agents/`, so the pin summary under-counts valid TOML","description":"LOW build challenge finding at .bkit/core/engine/commands/install/doctor.ts:46: A hand-written Codex agent that pins `model = \"gpt-6.1-sol\" # audits` or `model = 'gpt-6.1-sol'` shows in `bkit status` as `model: none pinned in .codex/agents/`, so the pin summary under-counts valid TOML. Done when: `readTomlModelPin` counts a top-level `model` key written with an inline `#` comment or as a single-quoted literal string, still ignores a `model = ` line inside the `developer_instructions` text, the existing `runStatus summarizes codex agent model pins from toml` test still passes, and `dist/commands/install/doctor.js` is rebuilt in sync","source":".bkit/core/engine/commands/install/doctor.ts:46","status":"OPEN"}
+{"schema":3,"ts":1797594630752,"firstTs":1797594630752,"updates":1,"kind":"deferral","key":"1121-enable-tracker-advisories-challenge-low-bkit-core-engine-commands-install-doctor-ts-46-4d088edf","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1121-enable-tracker-advisories"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A crafted `model` value in a checked-out `.codex/agents/*.toml`, `.claude/agents/*.md` or `.cursor/agents/*.md` writes terminal escape codes and fake `[bkit-status]` lines into `bkit status` output","description":"LOW build challenge finding at .bkit/core/engine/commands/install/doctor.ts:46: A crafted `model` value in a checked-out `.codex/agents/*.toml`, `.claude/agents/*.md` or `.cursor/agents/*.md` writes terminal escape codes and fake `[bkit-status]` lines into `bkit status` output. Done when: `readAgentModelPins` drops every pin whose value contains a C0 or C1 control character or a line break, the same character set `isUnsafeTipCodePoint` in `.bkit/core/engine/checks/tips/catalogue.ts:149` rejects, for `.md` and `.toml` agents alike. Each host line in `bkit status` then prints as one line with no escape bytes, and `dist/commands/install/doctor.js` is rebuilt in sync.","source":".bkit/core/engine/commands/install/doctor.ts:46","status":"OPEN"}
+{"schema":3,"ts":1797594630753,"firstTs":1797594630753,"updates":1,"kind":"deferral","key":"1121-enable-tracker-advisories-challenge-out-of-goal-bkit-core-engine-commands-install-doctor-ts-216-508b7b93","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1121-enable-tracker-advisories"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"On Windows, `bkit doctor` in a checkout that carries a planted `which.exe` runs that file, because `whichBinary` spawns the bare name `which` from the repository directory","description":"Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/commands/install/doctor.ts:216: On Windows, `bkit doctor` in a checkout that carries a planted `which.exe` runs that file, because `whichBinary` spawns the bare name `which` from the repository directory. Done when: The owner decides whether Windows is a supported platform for the engine and, if it is, which executable-resolution policy the engine uses (for example, turning off current-directory lookup once at CLI start, or resolving binaries from `PATH` in-process). No agent can settle it, because the fix spans 22 engine files outside this issue's file boundary and no recorded decision covers Windows support. Under that decision, `whichBinary` finds a binary without executing any file from the repository directory.. Tests: `.bkit/core/engine/commands/install/doctor.test.ts` `runDoctor host probes never execute a which binary from the repository directory on win32` fails on `spawnSync` receiving the bare command `which` while `process.platform` is stubbed to `win32`","remediation":"The owner decides whether Windows is a supported platform for the engine and, if it is, which executable-resolution policy the engine uses (for example, turning off current-directory lookup once at CLI start, or resolving binaries from `PATH` in-process). No agent can settle it, because the fix spans 22 engine files outside this issue's file boundary and no recorded decision covers Windows support. Under that decision, `whichBinary` finds a binary without executing any file from the repository directory.","source":".bkit/core/engine/commands/install/doctor.ts:216","status":"OPEN"}
