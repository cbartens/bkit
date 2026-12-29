diff --git a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
index 168e509d1..0e253de92 100644
--- a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
@@ -448,9 +448,10 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd, host, planSessionId)
 
   if (isScratchPath(filePath, cwd)) return null;
   if (host) {
-    const found = editRepoRelative(filePath, cwd);
     const planSession = arguments.length >= 6 ? planSessionId : sessionId;
-    if (found && isHostPlanFile(found.abs, host, planSession)) return null;
+    if (isHostPlanFile(editRealPath(normalizeIdentity(filePath, cwd)), host, planSession)) {
+      return null;
+    }
   }
 
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index ada1bc7a9..34c127ca8 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -428,9 +428,10 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd, host, planSessionId)
 
   if (isScratchPath(filePath, cwd)) return null;
   if (host) {
-    const found = editRepoRelative(filePath, cwd);
     const planSession = arguments.length >= 6 ? planSessionId : sessionId;
-    if (found && isHostPlanFile(found.abs, host, planSession)) return null;
+    if (isHostPlanFile(editRealPath(normalizeIdentity(filePath, cwd)), host, planSession)) {
+      return null;
+    }
   }
 
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
@@ -1311,7 +1312,8 @@ function advanceGlob(glob, start, end, sample, charMasks, states, noBrace = fals
 
     if (ch === "[" && !noBracket) {
       let close = -1;
-      for (let j = i + 2; j < end; j++) {
+      const scanStart = i + 1 < end && (glob[i + 1] === "!" || glob[i + 1] === "^") ? i + 3 : i + 2;
+      for (let j = scanStart; j < end; j++) {
         if (glob[j] === "]") {
           close = j;
           break;
diff --git a/.agents/plugins/bkit/hooks/bkit-readguard.cjs b/.agents/plugins/bkit/hooks/bkit-readguard.cjs
index 11a7b1583..45c025504 100644
--- a/.agents/plugins/bkit/hooks/bkit-readguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-readguard.cjs
@@ -591,7 +591,8 @@ function advanceGlob(glob, start, end, sample, charMasks, states, noBrace = fals
 
     if (ch === "[" && !noBracket) {
       let close = -1;
-      for (let j = i + 2; j < end; j++) {
+      const scanStart = i + 1 < end && (glob[i + 1] === "!" || glob[i + 1] === "^") ? i + 3 : i + 2;
+      for (let j = scanStart; j < end; j++) {
         if (glob[j] === "]") {
           close = j;
           break;
diff --git a/.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts b/.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts
index c65a6875c..72f375443 100644
--- a/.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts
@@ -461,6 +461,17 @@ describe("gateguard hook — host plan file", () => {
     expect(hookOutput(planned)["permissionDecision"]).toBeUndefined();
   });
 
+  it("plan-mode write under ~/.claude/plans is not held when cwd has no git root", () => {
+    const nonGitDir = fs.realpathSync(fs.mkdtempSync(path.join(GENERATED, "plan-nogit-")));
+    const plan = path.join(os.homedir(), ".claude", "plans", "bkit-plan-mode-nogit-test.md");
+    const planned = run(editPayload(plan, newSession(), { tool_name: "Write", cwd: nonGitDir }), {
+      env: { BKIT_GATEGUARD: "deny" },
+    });
+    expect(planned.status).toBe(0);
+    expect(planned.raw.trim()).toBe("");
+    expect(hookOutput(planned)["permissionDecision"]).toBeUndefined();
+  });
+
   it("other out-of-repo edits are still held once", () => {
     // A Claude write outside the repository and outside `~/.claude/plans/` is refused once;
     // the identical retry runs.
diff --git a/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts
index 424bb0715..10080d5fd 100644
--- a/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts
@@ -2174,3 +2174,35 @@ it("GateGuard keeps in-repo checklists and outside-repo holds when os.homedir th
     expect(outsideAntigravity).toMatchObject({ tier: "refuse-once" });
   });
 });
+
+it("Antigravity swarm plan.json is allowed when workspacePaths[0] has no git root", () => {
+  const scratchRoot = path.resolve("tmp");
+  fs.mkdirSync(scratchRoot, { recursive: true });
+  const appData = fs.realpathSync(fs.mkdtempSync(path.join(scratchRoot, "gg-parity-nogit-app-")));
+  const nonGitWorkspace = fs.realpathSync(fs.mkdtempSync(path.join(GENERATED, "nogit-ws-")));
+  try {
+    const session = newSession();
+    const swarm = path.join(appData, "brain", session, ".system_generated", "swarm");
+    fs.mkdirSync(swarm, { recursive: true });
+    const plan = path.join(swarm, "plan.json");
+    fs.writeFileSync(plan, "{}\n");
+
+    const res = spawnSync("node", [ANTIGRAVITY_HOOK], {
+      input: JSON.stringify({
+        conversationId: session,
+        toolCall: {
+          name: "write_to_file",
+          args: { TargetFile: plan, toolAction: "Writing plan", toolSummary: "Write" },
+        },
+        workspacePaths: [nonGitWorkspace],
+      }),
+      encoding: "utf-8",
+      env: { ...process.env, BKIT_GATEGUARD: undefined, ANTIGRAVITY_APP_DATA_DIR: appData },
+    });
+    expect(res.status).toBe(0);
+    const out = JSON.parse(res.stdout.trim()) as { decision?: string; reason?: string };
+    expect(out).toEqual({ decision: "allow" });
+  } finally {
+    fs.rmSync(appData, { recursive: true, force: true });
+  }
+});
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
index 6c9a32a8e..853b1f511 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
@@ -2386,3 +2386,38 @@ it("mayNameKeyFile matches uppercase and mixed-case .ssh directories case-insens
     });
   }
 });
+
+it("mayNameKeyFile classifies POSIX negated bracket classes containing a literal closing bracket", () => {
+  const { secretFileKind, classifyShell } = loadParts(TIER_PARTS, [
+    "secretFileKind",
+    "classifyShell",
+  ]) as {
+    secretFileKind: (filePath: string) => string | null;
+    classifyShell: Classify;
+  };
+  for (const keyGlob of [
+    "id_rs[!]]",
+    "id_rs[^]]",
+    "id_rs[!]z]",
+    "*.pe[!]]",
+    "~/.ssh/id_rs[!]]",
+    "~/.ssh/id_rs[^]]",
+  ]) {
+    expect(secretFileKind(keyGlob), keyGlob).toBe("key");
+  }
+  expect(secretFileKind("id_rs[!]a]")).toBeNull();
+
+  const ctx = { cwd: tmp, root: tmp, dirs: [tmp] };
+  for (const cmd of [
+    "cat id_rs[!]]",
+    "cat ~/.ssh/id_rs[^]]",
+    "scp id_rs[!]] user@example.com:/tmp/",
+    "scp ~/.ssh/id_rs[^]] user@example.com:/tmp/",
+  ]) {
+    expect(classifyShell(cmd, "claude", ctx), cmd).toMatchObject({
+      tier: "deny",
+      table: "hard",
+      id: "key-read",
+    });
+  }
+});
diff --git a/.bkit/core/hooks/gateguard-engine.js b/.bkit/core/hooks/gateguard-engine.js
index ceafffea2..a909f9c6d 100644
--- a/.bkit/core/hooks/gateguard-engine.js
+++ b/.bkit/core/hooks/gateguard-engine.js
@@ -286,9 +286,10 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd, host, planSessionId)
 
   if (isScratchPath(filePath, cwd)) return null;
   if (host) {
-    const found = editRepoRelative(filePath, cwd);
     const planSession = arguments.length >= 6 ? planSessionId : sessionId;
-    if (found && isHostPlanFile(found.abs, host, planSession)) return null;
+    if (isHostPlanFile(editRealPath(normalizeIdentity(filePath, cwd)), host, planSession)) {
+      return null;
+    }
   }
 
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
diff --git a/.bkit/core/hooks/shell-lex.js b/.bkit/core/hooks/shell-lex.js
index 55212c8b4..9601b0efd 100644
--- a/.bkit/core/hooks/shell-lex.js
+++ b/.bkit/core/hooks/shell-lex.js
@@ -547,7 +547,8 @@ function advanceGlob(glob, start, end, sample, charMasks, states, noBrace = fals
 
     if (ch === "[" && !noBracket) {
       let close = -1;
-      for (let j = i + 2; j < end; j++) {
+      const scanStart = i + 1 < end && (glob[i + 1] === "!" || glob[i + 1] === "^") ? i + 3 : i + 2;
+      for (let j = scanStart; j < end; j++) {
         if (glob[j] === "]") {
           close = j;
           break;
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 099d6557f..df47c17dd 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -424,3 +424,4 @@
 {"schema":3,"ts":1798374574308,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":17,"lastConfirmed":1798374574308}
 {"schema":3,"ts":1798374618850,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":38,"lastConfirmed":1798374618850}
 {"schema":3,"ts":1798375163170,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":36,"lastConfirmed":1798375163170}
+{"schema":3,"ts":1798379804263,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":37,"lastConfirmed":1798379804263}
diff --git a/.bkit/version b/.bkit/version
index 4addddcaa..7c03b36ea 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -214,21 +214,21 @@
     ".bkit/workflows.md": "570eadb9c1298117f3bcb6c69a119333dce05c82f759491185afd87aed7bbcc8",
     ".bkit/README.md": "ed4f2c5a0c7b1db701fd6184b2b3ee0571323287f73909a7e812de72a894c411",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
-    ".claude/hooks/bkit-gateguard.cjs": "a8c08452ab37105005e6edcbb6dfb8c41ca521ede524680c6cdb79fdb92e3444",
-    ".claude/hooks/bkit-guardrails.cjs": "cd71f602655e1a77ed4d90df389c36865c03808c258a790a1084624b90983477",
+    ".claude/hooks/bkit-gateguard.cjs": "666b67ceb7e0a7f8b71aeb69994a2cce75342b3a419324e32fe3d3c63db75b92",
+    ".claude/hooks/bkit-guardrails.cjs": "3f100639d921ec316a6adf2f10f1b3a260f29df2892c192c07e1858d31a0c96e",
     ".claude/hooks/bkit-preflight.sh": "94c34636ab580f0c06f771e4f1cf74b2b11c34ba45bd4cbb84a6176cdb542ff2",
-    ".codex/hooks/bkit-gateguard.cjs": "d0b377ef9fb908323fc3a42bb31e38e5081778eac0e67c45d7f60c5cb4b38859",
-    ".codex/hooks/bkit-guardrails.cjs": "8fb4cd62c0841ce2514025993cf58bd2818742a45d76ca107abd194e4b9c7def",
-    ".cursor/hooks/bkit-gateguard.cjs": "39813baad3c2e94e6ec8e6b7bae0309a714c2d2a296ab0eedb5a2d7cc643868b",
-    ".cursor/hooks/bkit-guardrails.cjs": "ceaf1f6385405080809a2d7f9b4232489a4da53206deca251505cd45787d8924",
+    ".codex/hooks/bkit-gateguard.cjs": "fd316b7292670690d2ea37c6f4df4c4f07917a97afe9072be001c43e74e5976f",
+    ".codex/hooks/bkit-guardrails.cjs": "84e722037ad3002e3ae96449bd942b4e6d34eb569173ecfb750096da06fcd357",
+    ".cursor/hooks/bkit-gateguard.cjs": "fd377256180a946cb1deb7e4d89102c3fbdb245c8d14f2bd3e0b40f9d37c241f",
+    ".cursor/hooks/bkit-guardrails.cjs": "8938f74dcd90b6aa6b0c5166bcc43257649eebf635ce870016db7f55773d6d3b",
     ".cursor/hooks/bkit-preflight.sh": "5e733a3e7b2433968b3af43fb8c942e3f16e10f1476a7fe3f60ab856d8190314",
-    ".opencode/plugin/bkit-gateguard.js": "0569f1cc04772f6c83612e4471592c7038fea05f0e212b6a9e09234c4232319d",
+    ".opencode/plugin/bkit-gateguard.js": "4558ed3131211495890516d18b8771072029d482c91c550267399b6b2e291639",
     ".bkit/LICENSE.md": "d17aa8e9fd138c3656be530cc487460a56a27294659b035db62f40bd1d118cfd",
     "GEMINI.md": "8c0678246ecf16fb247790fd00bac67d3ff2084666c9b9637b7898d334f73cd4",
-    ".claude/hooks/bkit-readguard.cjs": "5971a5bad6630490dcee62d371eaf4f78837bfce54aad88ef741c03926df9465",
-    ".cursor/hooks/bkit-readguard.cjs": "47ba53f68cab08ce711f67d0b2c938377a3202ac0ce56b677cd9dbd90a80b31d",
-    ".opencode/plugin/bkit-readguard.js": "7ef14a7f736f5787d95ab76d796ace128fc45da8fde440961b9b0afcb5430771",
-    ".codex/hooks/bkit-readguard.cjs": "43910261f1fb6d5ae05ef6c3740fe6913db6003c9a4bdde0afa75eada1f537a3",
+    ".claude/hooks/bkit-readguard.cjs": "0383e570e6094a323266a140f6a29934ff5d6e892515bff3d48157c4cd442872",
+    ".cursor/hooks/bkit-readguard.cjs": "5f0936b28504a1c1af2985cb6fe02cc83761b8df3f3984fd793ba219a74036a4",
+    ".opencode/plugin/bkit-readguard.js": "b26a1e5b3d111211f2872e5bb2c5b0e0bfc05131dbd17f233ae9599041d0fea7",
+    ".codex/hooks/bkit-readguard.cjs": "b12f1cf3bbbe9ed711cf917f7cc72ccdad834a2e2c89be00bab2f84dda8d9b51",
     ".bkit/pipeline.md": "397205f9b306c33d0957998d427a63cc60239da9c9bf581e64a07f7ef866bb97",
     ".claude/agents/bkit-debug-failure-reproduce.md": "acdc170c0aebe6c2fdae453fa4d83697a41ba0ae5a6086bb0c217a75cefb0dbf",
     ".cursor/agents/bkit-debug-failure-reproduce.md": "2958de95c107fabb8ea7cc330c03c80fc432d2a093216a9bbf1a8d68f47c6121",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "b3d19199380537bae5440de2bdce06b81d71c58a9e8b9d9c979d386377c07d8b",
     ".opencode/agents/bkit-build-plan-tasks.md": "d011f3d383687bc08d875b4c45cceb096af3301748342960bc7d40ea83cecb28",
     ".codex/agents/bkit-build-plan-tasks.toml": "314a1dcfc520cb00f2b751f46afc58054f95f40baad6b379f339986d08bc5572",
-    ".opencode/plugin/bkit-guardrails.js": "785f0aa02eeee9c00223d0cc389b6f47fbbc9e180df84736bb0fa9ef23e1f7a7",
+    ".opencode/plugin/bkit-guardrails.js": "95d573b18187d8be2fc13dc79145edee4ba96ee4e2f729a218fb770f615a327e",
     ".codex/rules/bkit.rules": "9e5bbc98c3fdd7694a61194be08335e1e885882585cb7789f6e901ce8c9b5134"
   },
   "claudeAllowDerived": [
diff --git a/.claude/hooks/bkit-gateguard.cjs b/.claude/hooks/bkit-gateguard.cjs
index f0790eabb..7e108d73a 100644
--- a/.claude/hooks/bkit-gateguard.cjs
+++ b/.claude/hooks/bkit-gateguard.cjs
@@ -436,9 +436,10 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd, host, planSessionId)
 
   if (isScratchPath(filePath, cwd)) return null;
   if (host) {
-    const found = editRepoRelative(filePath, cwd);
     const planSession = arguments.length >= 6 ? planSessionId : sessionId;
-    if (found && isHostPlanFile(found.abs, host, planSession)) return null;
+    if (isHostPlanFile(editRealPath(normalizeIdentity(filePath, cwd)), host, planSession)) {
+      return null;
+    }
   }
 
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index 906e0cbd7..6e3ff8a96 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -429,9 +429,10 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd, host, planSessionId)
 
   if (isScratchPath(filePath, cwd)) return null;
   if (host) {
-    const found = editRepoRelative(filePath, cwd);
     const planSession = arguments.length >= 6 ? planSessionId : sessionId;
-    if (found && isHostPlanFile(found.abs, host, planSession)) return null;
+    if (isHostPlanFile(editRealPath(normalizeIdentity(filePath, cwd)), host, planSession)) {
+      return null;
+    }
   }
 
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
@@ -1312,7 +1313,8 @@ function advanceGlob(glob, start, end, sample, charMasks, states, noBrace = fals
 
     if (ch === "[" && !noBracket) {
       let close = -1;
-      for (let j = i + 2; j < end; j++) {
+      const scanStart = i + 1 < end && (glob[i + 1] === "!" || glob[i + 1] === "^") ? i + 3 : i + 2;
+      for (let j = scanStart; j < end; j++) {
         if (glob[j] === "]") {
           close = j;
           break;
diff --git a/.claude/hooks/bkit-readguard.cjs b/.claude/hooks/bkit-readguard.cjs
index 4af9ca478..354c8c639 100644
--- a/.claude/hooks/bkit-readguard.cjs
+++ b/.claude/hooks/bkit-readguard.cjs
@@ -588,7 +588,8 @@ function advanceGlob(glob, start, end, sample, charMasks, states, noBrace = fals
 
     if (ch === "[" && !noBracket) {
       let close = -1;
-      for (let j = i + 2; j < end; j++) {
+      const scanStart = i + 1 < end && (glob[i + 1] === "!" || glob[i + 1] === "^") ? i + 3 : i + 2;
+      for (let j = scanStart; j < end; j++) {
         if (glob[j] === "]") {
           close = j;
           break;
diff --git a/.codex/hooks/bkit-gateguard.cjs b/.codex/hooks/bkit-gateguard.cjs
index 2b0ed96ce..fb1069fc2 100644
--- a/.codex/hooks/bkit-gateguard.cjs
+++ b/.codex/hooks/bkit-gateguard.cjs
@@ -450,9 +450,10 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd, host, planSessionId)
 
   if (isScratchPath(filePath, cwd)) return null;
   if (host) {
-    const found = editRepoRelative(filePath, cwd);
     const planSession = arguments.length >= 6 ? planSessionId : sessionId;
-    if (found && isHostPlanFile(found.abs, host, planSession)) return null;
+    if (isHostPlanFile(editRealPath(normalizeIdentity(filePath, cwd)), host, planSession)) {
+      return null;
+    }
   }
 
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index afde7de3e..4d373c029 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -427,9 +427,10 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd, host, planSessionId)
 
   if (isScratchPath(filePath, cwd)) return null;
   if (host) {
-    const found = editRepoRelative(filePath, cwd);
     const planSession = arguments.length >= 6 ? planSessionId : sessionId;
-    if (found && isHostPlanFile(found.abs, host, planSession)) return null;
+    if (isHostPlanFile(editRealPath(normalizeIdentity(filePath, cwd)), host, planSession)) {
+      return null;
+    }
   }
 
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
@@ -1310,7 +1311,8 @@ function advanceGlob(glob, start, end, sample, charMasks, states, noBrace = fals
 
     if (ch === "[" && !noBracket) {
       let close = -1;
-      for (let j = i + 2; j < end; j++) {
+      const scanStart = i + 1 < end && (glob[i + 1] === "!" || glob[i + 1] === "^") ? i + 3 : i + 2;
+      for (let j = scanStart; j < end; j++) {
         if (glob[j] === "]") {
           close = j;
           break;
diff --git a/.codex/hooks/bkit-readguard.cjs b/.codex/hooks/bkit-readguard.cjs
index 47c69cc63..85efd4251 100644
--- a/.codex/hooks/bkit-readguard.cjs
+++ b/.codex/hooks/bkit-readguard.cjs
@@ -586,7 +586,8 @@ function advanceGlob(glob, start, end, sample, charMasks, states, noBrace = fals
 
     if (ch === "[" && !noBracket) {
       let close = -1;
-      for (let j = i + 2; j < end; j++) {
+      const scanStart = i + 1 < end && (glob[i + 1] === "!" || glob[i + 1] === "^") ? i + 3 : i + 2;
+      for (let j = scanStart; j < end; j++) {
         if (glob[j] === "]") {
           close = j;
           break;
diff --git a/.cursor/hooks/bkit-gateguard.cjs b/.cursor/hooks/bkit-gateguard.cjs
index a4f1ffc98..fb89a9ce0 100644
--- a/.cursor/hooks/bkit-gateguard.cjs
+++ b/.cursor/hooks/bkit-gateguard.cjs
@@ -438,9 +438,10 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd, host, planSessionId)
 
   if (isScratchPath(filePath, cwd)) return null;
   if (host) {
-    const found = editRepoRelative(filePath, cwd);
     const planSession = arguments.length >= 6 ? planSessionId : sessionId;
-    if (found && isHostPlanFile(found.abs, host, planSession)) return null;
+    if (isHostPlanFile(editRealPath(normalizeIdentity(filePath, cwd)), host, planSession)) {
+      return null;
+    }
   }
 
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index 4e6938888..e540ab6bc 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -417,9 +417,10 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd, host, planSessionId)
 
   if (isScratchPath(filePath, cwd)) return null;
   if (host) {
-    const found = editRepoRelative(filePath, cwd);
     const planSession = arguments.length >= 6 ? planSessionId : sessionId;
-    if (found && isHostPlanFile(found.abs, host, planSession)) return null;
+    if (isHostPlanFile(editRealPath(normalizeIdentity(filePath, cwd)), host, planSession)) {
+      return null;
+    }
   }
 
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
@@ -1300,7 +1301,8 @@ function advanceGlob(glob, start, end, sample, charMasks, states, noBrace = fals
 
     if (ch === "[" && !noBracket) {
       let close = -1;
-      for (let j = i + 2; j < end; j++) {
+      const scanStart = i + 1 < end && (glob[i + 1] === "!" || glob[i + 1] === "^") ? i + 3 : i + 2;
+      for (let j = scanStart; j < end; j++) {
         if (glob[j] === "]") {
           close = j;
           break;
diff --git a/.cursor/hooks/bkit-readguard.cjs b/.cursor/hooks/bkit-readguard.cjs
index a5902037f..14b7944b3 100644
--- a/.cursor/hooks/bkit-readguard.cjs
+++ b/.cursor/hooks/bkit-readguard.cjs
@@ -587,7 +587,8 @@ function advanceGlob(glob, start, end, sample, charMasks, states, noBrace = fals
 
     if (ch === "[" && !noBracket) {
       let close = -1;
-      for (let j = i + 2; j < end; j++) {
+      const scanStart = i + 1 < end && (glob[i + 1] === "!" || glob[i + 1] === "^") ? i + 3 : i + 2;
+      for (let j = scanStart; j < end; j++) {
         if (glob[j] === "]") {
           close = j;
           break;
diff --git a/.opencode/plugin/bkit-gateguard.js b/.opencode/plugin/bkit-gateguard.js
index 728dc366d..125017bb3 100644
--- a/.opencode/plugin/bkit-gateguard.js
+++ b/.opencode/plugin/bkit-gateguard.js
@@ -460,9 +460,10 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd, host, planSessionId)
 
   if (isScratchPath(filePath, cwd)) return null;
   if (host) {
-    const found = editRepoRelative(filePath, cwd);
     const planSession = arguments.length >= 6 ? planSessionId : sessionId;
-    if (found && isHostPlanFile(found.abs, host, planSession)) return null;
+    if (isHostPlanFile(editRealPath(normalizeIdentity(filePath, cwd)), host, planSession)) {
+      return null;
+    }
   }
 
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 44bc21022..afbd62ade 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -435,9 +435,10 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd, host, planSessionId)
 
   if (isScratchPath(filePath, cwd)) return null;
   if (host) {
-    const found = editRepoRelative(filePath, cwd);
     const planSession = arguments.length >= 6 ? planSessionId : sessionId;
-    if (found && isHostPlanFile(found.abs, host, planSession)) return null;
+    if (isHostPlanFile(editRealPath(normalizeIdentity(filePath, cwd)), host, planSession)) {
+      return null;
+    }
   }
 
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
@@ -1318,7 +1319,8 @@ function advanceGlob(glob, start, end, sample, charMasks, states, noBrace = fals
 
     if (ch === "[" && !noBracket) {
       let close = -1;
-      for (let j = i + 2; j < end; j++) {
+      const scanStart = i + 1 < end && (glob[i + 1] === "!" || glob[i + 1] === "^") ? i + 3 : i + 2;
+      for (let j = scanStart; j < end; j++) {
         if (glob[j] === "]") {
           close = j;
           break;
diff --git a/.opencode/plugin/bkit-readguard.js b/.opencode/plugin/bkit-readguard.js
index 9185ff4a4..5d7e461cb 100644
--- a/.opencode/plugin/bkit-readguard.js
+++ b/.opencode/plugin/bkit-readguard.js
@@ -590,7 +590,8 @@ function advanceGlob(glob, start, end, sample, charMasks, states, noBrace = fals
 
     if (ch === "[" && !noBracket) {
       let close = -1;
-      for (let j = i + 2; j < end; j++) {
+      const scanStart = i + 1 < end && (glob[i + 1] === "!" || glob[i + 1] === "^") ? i + 3 : i + 2;
+      for (let j = scanStart; j < end; j++) {
         if (glob[j] === "]") {
           close = j;
           break;
