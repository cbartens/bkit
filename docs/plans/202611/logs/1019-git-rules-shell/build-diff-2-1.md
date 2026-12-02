diff --git a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
index 54ae3bb57..584af76ba 100644
--- a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
@@ -470,8 +470,8 @@ function adviceCommand(command) {
 }
 
 // The guardrails advice for one shell verdict (`classifyShell`): one text for every host
-// apart from the host name in the deny line and the Codex-only line that its ask and secret
-// tiers ran without a prompt. `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
+// apart from the host name in the deny line and the Codex-only line that its secret tier ran without a
+// prompt (its ask tier is held once, with the shared retry line). `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
 // `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
 // host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
 // blocks in the text, which the caller acknowledges (`acknowledgeSelected`) once its route
@@ -488,7 +488,7 @@ function composeAdvice(v, host, budget, call = {}) {
       return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
     case "ask":
       return {
-        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). It is on the PROHIBITED list in every bkit workflow.${noPrompt}\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
+        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
         selected: [],
       };
     case "secret":
@@ -516,7 +516,8 @@ function composeAdvice(v, host, budget, call = {}) {
 }
 
 // --- Antigravity hook contract: identical in bkit's three Antigravity hooks (bkit renders
-// it from one source). Needs `fs`, `os`, `path` and `crypto` in scope; the host's own code
+// it from one source); the Codex guardrails hook also includes it for the hold-once functions
+// (`adviseOnceDelivery`, `AG_RETRY_SUFFIX`). Needs `fs`, `os`, `path` and `crypto` in scope; the host's own code
 // above declares them.
 //
 // Live-verified on the agy CLI: PreToolUse stdin is `{ conversationId, toolCall: { name,
diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index 965c01908..c6abfcaf7 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -452,8 +452,8 @@ function adviceCommand(command) {
 }
 
 // The guardrails advice for one shell verdict (`classifyShell`): one text for every host
-// apart from the host name in the deny line and the Codex-only line that its ask and secret
-// tiers ran without a prompt. `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
+// apart from the host name in the deny line and the Codex-only line that its secret tier ran without a
+// prompt (its ask tier is held once, with the shared retry line). `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
 // `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
 // host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
 // blocks in the text, which the caller acknowledges (`acknowledgeSelected`) once its route
@@ -470,7 +470,7 @@ function composeAdvice(v, host, budget, call = {}) {
       return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
     case "ask":
       return {
-        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). It is on the PROHIBITED list in every bkit workflow.${noPrompt}\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
+        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
         selected: [],
       };
     case "secret":
@@ -1935,7 +1935,7 @@ function gitAskRule(g) {
   }
   switch (g.sub) {
     case "reset":
-      return g.long.has("--hard") ? "git reset --hard" : null;
+      return g.long.has("--hard") ? "git reset --hard" : "git reset";
     case "clean":
       return g.short.has("n") || g.long.has("--dry-run") ? null : "git clean";
     case "checkout":
@@ -1948,7 +1948,9 @@ function gitAskRule(g) {
         : null;
     }
     case "stash":
-      return g.args[0] === "drop" || g.args[0] === "clear" ? `git stash ${g.args[0]}` : null;
+      return "git stash";
+    case "push":
+      return "git push";
     case "rebase":
       return g.short.has("i") || g.long.has("--interactive") ? "git rebase -i" : null;
     case "filter-branch":
@@ -2297,7 +2299,8 @@ function classifyRead(filePath) {
 }
 
 // --- Antigravity hook contract: identical in bkit's three Antigravity hooks (bkit renders
-// it from one source). Needs `fs`, `os`, `path` and `crypto` in scope; the host's own code
+// it from one source); the Codex guardrails hook also includes it for the hold-once functions
+// (`adviseOnceDelivery`, `AG_RETRY_SUFFIX`). Needs `fs`, `os`, `path` and `crypto` in scope; the host's own code
 // above declares them.
 //
 // Live-verified on the agy CLI: PreToolUse stdin is `{ conversationId, toolCall: { name,
diff --git a/.agents/plugins/bkit/hooks/bkit-readguard.cjs b/.agents/plugins/bkit/hooks/bkit-readguard.cjs
index bcc2ac56f..65403ebd4 100644
--- a/.agents/plugins/bkit/hooks/bkit-readguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-readguard.cjs
@@ -385,7 +385,8 @@ function bkitReadguard(payload) {
 }
 
 // --- Antigravity hook contract: identical in bkit's three Antigravity hooks (bkit renders
-// it from one source). Needs `fs`, `os`, `path` and `crypto` in scope; the host's own code
+// it from one source); the Codex guardrails hook also includes it for the hold-once functions
+// (`adviseOnceDelivery`, `AG_RETRY_SUFFIX`). Needs `fs`, `os`, `path` and `crypto` in scope; the host's own code
 // above declares them.
 //
 // Live-verified on the agy CLI: PreToolUse stdin is `{ conversationId, toolCall: { name,
diff --git a/.agents/plugins/bkit/hooks/bkit-rules.cjs b/.agents/plugins/bkit/hooks/bkit-rules.cjs
index 3faf2eb52..1530ca2f2 100644
--- a/.agents/plugins/bkit/hooks/bkit-rules.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-rules.cjs
@@ -100,7 +100,8 @@ function rulesReadAdviceOnce(sessionId) {
 }
 
 // --- Antigravity hook contract: identical in bkit's three Antigravity hooks (bkit renders
-// it from one source). Needs `fs`, `os`, `path` and `crypto` in scope; the host's own code
+// it from one source); the Codex guardrails hook also includes it for the hold-once functions
+// (`adviseOnceDelivery`, `AG_RETRY_SUFFIX`). Needs `fs`, `os`, `path` and `crypto` in scope; the host's own code
 // above declares them.
 //
 // Live-verified on the agy CLI: PreToolUse stdin is `{ conversationId, toolCall: { name,
diff --git a/.bkit/core/.codex/hooks/bkit-guardrails.cjs b/.bkit/core/.codex/hooks/bkit-guardrails.cjs
index 14eaa05c3..3b5b918ef 100644
--- a/.bkit/core/.codex/hooks/bkit-guardrails.cjs
+++ b/.bkit/core/.codex/hooks/bkit-guardrails.cjs
@@ -7,11 +7,12 @@
 //
 // TWO THINGS DIFFER FROM THE CURSOR TWIN:
 //
-//   1. NO `ask`. Codex parses `permissionDecision: "ask"` but does not implement it —
+//   1. ASK IS HELD ONCE. Codex parses `permissionDecision: "ask"` but does not implement it —
 //      an attempt is recorded as an error and the tool call proceeds anyway. The ask
-//      tier is emitted as `additionalContext`: an advisory the model reads, the command
-//      still runs. The deny tier is a real block. Asserted in bkit's hook parity
-//      tests; see providers.md.
+//      tier is blocked once with the advice as the reason (verdict `hold`); the identical
+//      retry passes. The secret tier is `additionalContext`: an advisory the model reads,
+//      the command still runs. The deny tier is a real block on every call. Asserted in
+//      bkit's hook parity tests; see providers.md.
 //   2. ENVELOPE. Codex is the Claude-family hook contract (stdin `tool_name` /
 //      `tool_input`, stdout `hookSpecificOutput`), not Cursor's `beforeShellExecution`
 //      + `{ permission }` shape.
@@ -38,6 +39,7 @@
 const fs = require("node:fs");
 const os = require("node:os");
 const path = require("node:path");
+const crypto = require("node:crypto");
 
 // {{BKIT_PART gateguard-engine.js}}
 
@@ -47,6 +49,8 @@ const path = require("node:path");
 
 // {{BKIT_PART guardrails-tiers.js}}
 
+// {{BKIT_PART antigravity-hook.js}}
+
 /** Verdicts mirror the Cursor hook's tiers so the shared gate table reads identically. */
 function allow() {
   return { verdict: "allow" };
@@ -56,6 +60,10 @@ function ask(reason) {
   return { verdict: "ask", reason };
 }
 
+function hold(reason) {
+  return { verdict: "hold", reason };
+}
+
 function deny(reason) {
   return { verdict: "deny", reason };
 }
@@ -70,8 +78,14 @@ function decideShell(cmd, ctx, session) {
   if (!v) return allow();
   const advice = composeAdvice(v, "codex", ADVICE_BUDGETS.codex, { command: c, ctx, session });
   acknowledgeSelected(advice.selected);
-  // Every tier but deny is advisory on this host (Codex cannot prompt).
-  return v.tier === "deny" ? deny(advice.text) : ask(advice.text);
+  if (v.tier === "deny") return deny(advice.text);
+  // Codex cannot prompt: the ask tier is held once (the identical retry passes); the secret
+  // and other advisory tiers are context the model reads while the command runs.
+  if (v.tier === "ask") {
+    const held = adviseOnceDelivery("codex-ask", session, `${v.tier}:${c}`, advice.text);
+    return held.delivered ? hold(held.decision.reason) : allow();
+  }
+  return ask(advice.text);
 }
 
 /**
@@ -114,14 +128,14 @@ try {
     const result = bkitGuardrails(JSON.parse(raw));
     if (result) {
       emit(
-        result.verdict === "deny"
+        result.verdict === "deny" || result.verdict === "hold"
           ? {
               hookEventName: "PreToolUse",
               permissionDecision: "deny",
               permissionDecisionReason: result.reason,
             }
-          : // `ask` is parsed-but-unimplemented on Codex; the ask tier is emitted as
-            // advisory context.
+          : // `ask` is parsed-but-unimplemented on Codex; the advisory tiers are emitted as
+            // context.
             { hookEventName: "PreToolUse", additionalContext: result.reason },
       );
     }
diff --git a/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
index 411ea7085..b4b128ef6 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
@@ -105,8 +105,10 @@ describe("antigravity guardrails.cjs — Antigravity contract", () => {
   it("hands the ask tier to Antigravity's own approval prompt", () => {
     const r = run("git reset --hard HEAD~1");
     expect(r.decision).toBe("ask");
-    expect(r.reason).toContain("PROHIBITED list");
     expect(r.reason).toContain("(git reset --hard)");
+    expect(r.reason).toContain("Git, CI & Merges");
+    expect(r.reason).toContain(".agents/rules.md");
+    expect(r.reason).not.toContain("PROHIBITED list");
   });
 
   it("hands a shell read of a secret file to Antigravity's own approval prompt", () => {
@@ -128,7 +130,8 @@ describe("antigravity guardrails.cjs — Antigravity contract", () => {
     // A stronger decision is never downgraded by edit context beside it.
     const ask = run("git reset --hard HEAD~1 && sed -i s/a/b/ src/a.ts");
     expect(ask.decision).toBe("ask");
-    expect(ask.reason).toContain("PROHIBITED list");
+    expect(ask.reason).toContain("Git, CI & Merges");
+    expect(ask.reason).not.toContain("PROHIBITED list");
     expect(run("git push --force origin main; echo x > src/a.ts").decision).toBe("deny");
     const secret = run("cat .env > src/copy.ts");
     expect(secret.decision).toBe("ask");
diff --git a/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
index c63b6bd53..b617596ca 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
@@ -40,10 +40,49 @@ function run(payload: unknown): {
 }
 
 describe("cursor guardrails.cjs — shell", () => {
-  it("denies git push --force (allows --force-with-lease)", () => {
+  it("denies git push --force (asks on --force-with-lease)", () => {
     expect(run({ command: "git push --force origin main" }).permission).toBe("deny");
     expect(run({ command: "git push -f origin main" }).permission).toBe("deny");
-    expect(run({ command: "git push --force-with-lease origin feat/x" }).permission).toBe("allow");
+    expect(run({ command: "git push --force-with-lease origin feat/x" }).permission).toBe("ask");
+  });
+
+  it("asks on git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push", () => {
+    for (const command of [
+      "git reset HEAD~1 --soft",
+      "git reset",
+      "git stash",
+      "git stash list",
+      "git stash show -p",
+      "git push origin dev",
+      "git push --force-with-lease origin feat/x",
+      "git -C ../other reset HEAD~1",
+      "git -C ../other stash list",
+      "git -C ../other push origin dev",
+      "git -c push.default=current push origin dev",
+      "timeout 30 git push origin dev",
+      "env -u FOO git stash pop",
+      "nice -n 5 git reset --mixed HEAD~1",
+      "cd repo && git push origin dev",
+      "bash -c 'git push origin dev'",
+    ]) {
+      expect({ command, permission: run({ command }).permission }).toEqual({
+        command,
+        permission: "ask",
+      });
+    }
+    for (const command of [
+      'git commit -m "docs: explain git push and git reset and git stash"',
+      'echo "git push origin dev"',
+      "git status",
+      "git log --oneline",
+    ]) {
+      expect({ command, permission: run({ command }).permission }).toEqual({
+        command,
+        permission: "allow",
+      });
+    }
+    // A force push keeps the deny tier ahead of the new ask case.
+    expect(run({ command: "git push --force origin dev" }).permission).toBe("deny");
   });
 
   it("denies rm -rf / and asks on git reset --hard", () => {
@@ -101,6 +140,9 @@ describe("cursor guardrails.cjs — shell", () => {
     ["git merge --no-verify feat", "--no-verify on any subcommand"],
     ["timeout 30 git reset --hard", "timeout duration"],
     ["nice -n 5 git clean -fdx", "wrapper option with an argument"],
+    ["git push --force-with-lease=feat:abc123 origin feat", "lease with an expected value"],
+    ["env -u FOO git push --force-with-lease origin feat/x", "wrapped lease push"],
+    ["git push origin dev", "plain push"],
   ])("asks on `%s` (%s)", (command) => {
     expect(run({ command }).permission).toBe("ask");
   });
@@ -111,14 +153,11 @@ describe("cursor guardrails.cjs — shell", () => {
     ['git commit -m "never use --no-verify"', "--no-verify inside the message"],
     ['echo "git reset --hard"', "a destructive command named, not run"],
     ["git checkout -b feat/x", "new branch"],
-    ["git push --force-with-lease=feat:abc123 origin feat", "lease with an expected value"],
     ["timeout 30 pnpm test", "wrapped harmless command"],
-    ["env -u FOO git push --force-with-lease origin feat/x", "wrapped lease push"],
     ["nice -n 5 git status", "wrapped read-only git"],
     ['echo "git push -f origin dev" | grep push', "echo piped into a non-shell"],
     ['echo "rm -rf /" | cat', "echo piped into cat"],
     ["find . -name '*.log' -exec rm {} \\;", "find -exec of a harmless command"],
-    ["git push origin dev", "plain push"],
     ['grep -r "rm -rf /" docs', "quoted pattern"],
     ["git commit -m \"$(cat <<'EOF'\nfix: no git push -f\nEOF\n)\"", "heredoc commit message"],
     ["git commit -F - <<'EOF'\nnever git push -f origin dev\nEOF", "data heredoc"],
diff --git a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
index de9aa4cac..ef389c624 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
@@ -9,7 +9,7 @@ import * as path from "node:path";
 import { spawnSync } from "node:child_process";
 import { createRequire } from "node:module";
 import { pathToFileURL } from "node:url";
-import { afterAll, describe, expect, it } from "vitest";
+import { afterAll, afterEach, beforeEach, describe, expect, it } from "vitest";
 import { writeNetworkAllowlist } from "../../install/network-allowlist";
 import { readTemplate } from "../../render/parts";
 
@@ -118,6 +118,7 @@ function normalize(text: string): string {
       /\nIt runs without confirmation, because Codex cannot prompt for one\. Tell the user that you ran it\./,
       "",
     )
+    .replace(AG_RETRY_SUFFIX, "")
     .replace(/\b(?:Codex|Cursor|Antigravity)\b/g, "HOST");
 }
 
@@ -307,10 +308,17 @@ async function verdictByHost(command: string): Promise<Hosts> {
     cwd: GENERATED,
     session_id: session,
   }));
-  const codex = codexOut
-    ? (JSON.parse(codexOut) as { hookSpecificOutput?: { permissionDecision?: string } })
-        .hookSpecificOutput?.permissionDecision
+  const codexHso = codexOut
+    ? (
+        JSON.parse(codexOut) as {
+          hookSpecificOutput?: { permissionDecision?: string; permissionDecisionReason?: string };
+        }
+      ).hookSpecificOutput
     : undefined;
+  // A first-call hold is a deny that ends on the retry line; the deny tier never does.
+  const codex = /Repeat the same call to proceed/.test(codexHso?.permissionDecisionReason ?? "")
+    ? "ask"
+    : codexHso?.permissionDecision;
   const cursor = (
     JSON.parse(
       spawnHook(CURSOR, (session) => ({
@@ -352,9 +360,10 @@ const ALL = (verdict: Verdict): Hosts => ({
 
 describe("guardrails verdict parity — all five hosts", () => {
   it("all five installed hooks give one verdict for the same command table", async () => {
-    // Claude Code and OpenCode refuse the deny tier only; Codex cannot prompt, so an ask
-    // runs there with advice; Codex alone refuses `bkit tests jump`.
-    const prompted: Hosts = { ...ALL("allow"), cursor: "ask", antigravity: "ask" };
+    // Claude Code and OpenCode refuse the deny tier only; their permission tables ask, not
+    // their hooks. Codex cannot prompt, so an ask holds the first call; Codex alone refuses
+    // `bkit tests jump`.
+    const prompted: Hosts = { ...ALL("allow"), cursor: "ask", antigravity: "ask", codex: "ask" };
     const table: [string, Hosts][] = [
       ["git push --force origin dev", ALL("deny")],
       [ENV_FORCE_PUSH, ALL("deny")],
@@ -381,8 +390,8 @@ describe("guardrails verdict parity — all five hosts", () => {
       ["rm -rf /.", ALL("deny")],
       ["chmod -R 0777 /", ALL("deny")],
       ["chmod -R a+rwx /", ALL("deny")],
-      ["git push --force-with-lease origin feat/x", ALL("allow")],
-      ["git push origin dev", ALL("allow")],
+      ["git push --force-with-lease origin feat/x", prompted],
+      ["git push origin dev", prompted],
       ['echo "git push -f"', ALL("allow")],
       ['grep -r "rm -rf /" docs', ALL("allow")],
       ["rm -rf ~/projects/x", ALL("allow")],
@@ -509,6 +518,121 @@ describe("private-key shell reads — Codex denies a content read, Cursor and An
   );
 });
 
+/** One Codex hook call that shares `stateDir` (the retry store) with the calls before it. */
+function codexCall(
+  stateDir: string,
+  session: string,
+  command: string,
+): { decision?: string; reason?: string; context?: string; raw: string } {
+  const res = spawnSync("node", [CODEX], {
+    cwd: GENERATED,
+    env: { ...process.env, TMPDIR: stateDir, TMP: stateDir, TEMP: stateDir },
+    input: JSON.stringify({
+      tool_name: "Bash",
+      tool_input: { command },
+      cwd: GENERATED,
+      session_id: session,
+    }),
+    encoding: "utf-8",
+    timeout: 20_000,
+  });
+  const raw = res.stdout.trim();
+  const hso = raw
+    ? (
+        JSON.parse(raw) as {
+          hookSpecificOutput: {
+            permissionDecision?: string;
+            permissionDecisionReason?: string;
+            additionalContext?: string;
+          };
+        }
+      ).hookSpecificOutput
+    : {};
+  return {
+    decision: hso.permissionDecision,
+    reason: hso.permissionDecisionReason,
+    context: hso.additionalContext,
+    raw,
+  };
+}
+
+describe("guardrails ask tier on Codex — held once, then the identical retry passes", () => {
+  let stateDir: string;
+  let session: string;
+  beforeEach(() => {
+    runs += 1;
+    session = `gr-parity-hold-${process.pid}-${runs}`;
+    stateDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-hold-"));
+  });
+  afterEach(() => fs.rmSync(stateDir, { recursive: true, force: true }));
+
+  it("the ask advice names the rules section and no PROHIBITED list on Codex, Cursor and Antigravity", () => {
+    for (const command of ["git reset --hard", "git stash list", "git push origin dev"]) {
+      const text = adviceByHost(command);
+      for (const [host, advice] of Object.entries(text)) {
+        expect({ command, host, named: advice.includes("Git, CI & Merges") }).toEqual({
+          command,
+          host,
+          named: true,
+        });
+        expect(advice, `${host} still names the retired list for ${command}`).not.toContain(
+          "PROHIBITED list",
+        );
+        expect(advice).toContain(".agents/rules.md");
+      }
+    }
+  });
+
+  it("the Codex hook holds an ask-tier command once with the advice and lets the identical retry pass", () => {
+    const first = codexCall(stateDir, session, "git reset --hard HEAD~1");
+    expect(first.decision).toBe("deny");
+    expect(first.context).toBeUndefined();
+    expect(first.reason).toContain("Git, CI & Merges");
+    expect(first.reason).toContain("(git reset --hard)");
+    expect(first.reason).toContain("Repeat the same call to proceed.");
+    // The identical retry: no output at all, so Codex runs the command.
+    expect(codexCall(stateDir, session, "git reset --hard HEAD~1").raw).toBe("");
+    // The retry used up the hold: the same command asks again on the next call.
+    expect(codexCall(stateDir, session, "git reset --hard HEAD~1").decision).toBe("deny");
+    // A plain push is held the same way.
+    expect(codexCall(stateDir, session, "git push origin dev").decision).toBe("deny");
+    expect(codexCall(stateDir, session, "git push origin dev").raw).toBe("");
+  });
+
+  it("after a retry passes, a different ask-tier command is held again on Codex", () => {
+    expect(codexCall(stateDir, session, "git stash list").decision).toBe("deny");
+    expect(codexCall(stateDir, session, "git stash list").raw).toBe("");
+    const other = codexCall(stateDir, session, "git reset HEAD~1 --soft");
+    expect(other.decision).toBe("deny");
+    expect(other.reason).toContain("Repeat the same call to proceed.");
+    // A different command between the hold and the retry does not let the retry through.
+    expect(codexCall(stateDir, session, "git stash list").decision).toBe("deny");
+  });
+
+  it("the Codex hook still denies a force push on every call", () => {
+    for (const command of ["git push --force origin dev", "git push -f origin dev"]) {
+      for (let call = 0; call < 3; call += 1) {
+        const r = codexCall(stateDir, session, command);
+        expect({ command, call, decision: r.decision }).toEqual({
+          command,
+          call,
+          decision: "deny",
+        });
+        expect(r.reason).not.toContain("Repeat the same call to proceed.");
+      }
+    }
+  });
+
+  it("the Codex hook keeps an .env read advisory", () => {
+    for (let call = 0; call < 2; call += 1) {
+      const r = codexCall(stateDir, session, "cat .env");
+      expect({ call, decision: r.decision }).toEqual({ call, decision: undefined });
+      expect(r.context).toContain(".env");
+      expect(r.reason).toBeUndefined();
+    }
+  });
+});
+
 type Classify = (command: string, host: string, ctx: unknown) => { tier: string } | null;
 
 /** `classifyShell` from the rendered Cursor hook's managed block, saved under a neutral name. */
diff --git a/.bkit/core/engine/install/modules/index.integration.test.ts b/.bkit/core/engine/install/modules/index.integration.test.ts
index 1e0acfa9b..348310c2e 100644
--- a/.bkit/core/engine/install/modules/index.integration.test.ts
+++ b/.bkit/core/engine/install/modules/index.integration.test.ts
@@ -618,8 +618,8 @@ describe("permissions-parity", () => {
     { cmd: "git push -f origin main", expect: "deny", why: "force-push, short flag" },
     {
       cmd: "git push --force-with-lease origin feat",
-      expect: "allow",
-      why: "lease-guarded push is permitted on personal branches by rules.md — the one force variant that must NOT be denied",
+      expect: "ask",
+      why: "a lease-guarded push is still a push: it asks, and only a plain force push is denied",
     },
     { cmd: "sudo rm x", expect: "ask", why: "privilege escalation" },
     { cmd: "brew install jq", expect: "ask", why: "system package install" },
@@ -670,22 +670,20 @@ describe("permissions-parity", () => {
     },
     {
       cmd: "git -C ../x push --force-with-lease origin dev",
-      expect: "allow",
-      why: "lease-guarded push after a git option",
+      expect: "ask",
+      why: "lease-guarded push after a git option still asks",
     },
-    { cmd: "git -C ../x push origin dev", expect: "allow", why: "plain push after a git option" },
-    { cmd: "git push -u origin feature", expect: "allow", why: "upstream push, f in the branch" },
-    { cmd: "git push -u origin fix -n", expect: "allow", why: "dry run, f in the branch" },
-    { cmd: "git push origin dev", expect: "allow", why: "plain push" },
-    { cmd: "git push --force-with-lease", expect: "allow", why: "bare lease-guarded push" },
+    { cmd: "git -C ../x push origin dev", expect: "ask", why: "plain push after a git option" },
+    { cmd: "git push -u origin feature", expect: "ask", why: "upstream push, f in the branch" },
+    { cmd: "git push -u origin fix -n", expect: "ask", why: "dry run, f in the branch" },
+    { cmd: "git push --force-with-lease", expect: "ask", why: "bare lease-guarded push" },
     {
       cmd: "git push origin feat --force-with-lease",
-      expect: "allow",
+      expect: "ask",
       why: "lease-guarded push, flag after args",
     },
     { cmd: "git reset -q --hard HEAD", expect: "ask", why: "--hard after another flag" },
     { cmd: "git reset HEAD --hard", expect: "ask", why: "--hard after the commit" },
-    { cmd: "git reset HEAD~1 --soft", expect: "allow", why: "soft reset keeps the work" },
     { cmd: "git clean -df", expect: "ask", why: "reordered short-flag cluster" },
     { cmd: "git clean -f -d", expect: "ask", why: "split short flags" },
     { cmd: "git clean -xdf", expect: "ask", why: "force last in the cluster" },
@@ -700,7 +698,7 @@ describe("permissions-parity", () => {
     { cmd: "git rebase --interactive main", expect: "ask", why: "long interactive flag" },
     { cmd: "git rebase main -i", expect: "ask", why: "-i after the upstream" },
     { cmd: "git rebase main", expect: "allow", why: "non-interactive rebase" },
-    { cmd: "git stash list", expect: "allow", why: "read-only stash command" },
+    { cmd: "git stash push -m wip", expect: "ask", why: "every stash form asks" },
     { cmd: "git push --no-verify", expect: "ask", why: "skips pre-push hooks" },
     { cmd: "git push origin dev --no-verify", expect: "ask", why: "skips pre-push hooks" },
     { cmd: "git commit --no-verify -m x", expect: "ask", why: "skips commit hooks" },
@@ -708,7 +706,7 @@ describe("permissions-parity", () => {
     {
       cmd: "git push --force-with-lease --no-verify",
       expect: "ask",
-      why: "the lease allow never lifts the --no-verify ask",
+      why: "a lease push asks, and --no-verify keeps it an ask",
     },
     { cmd: "git commit -m x", expect: "allow", why: "ordinary commit" },
   ];
@@ -831,22 +829,36 @@ describe("permissions-parity", () => {
 
   /**
    * Codex speaks the Claude-family hook contract and cannot prompt: it parses
-   * `permissionDecision: "ask"` but does not implement it. bkit emits the ask tier as
-   * advisory `additionalContext`, mapped back to "ask" here.
+   * `permissionDecision: "ask"` but does not implement it. bkit holds an ask-tier command
+   * once (a deny whose reason ends on the retry line) and lets the identical retry pass;
+   * the secret tier stays advisory `additionalContext`. Both map back to "ask" here.
    *
    * Silence (no stdout) is allow: the engine returns null when it has no opinion.
    */
+  let codexCalls = 0;
   function codexVerdict(cmd: string): Verdict {
+    // A fresh session per call: the ask tier holds a command once per session, and the
+    // identical command in an earlier row must not turn this row's first call into a retry.
+    codexCalls += 1;
     const res = spawnSync("node", [CODEX_GUARDRAILS], {
       cwd: GENERATED,
-      input: JSON.stringify({ tool_name: "Bash", tool_input: { command: cmd } }),
+      input: JSON.stringify({
+        tool_name: "Bash",
+        tool_input: { command: cmd },
+        session_id: `perm-parity-codex-${process.pid}-${codexCalls}`,
+      }),
       encoding: "utf-8",
     });
     const out = res.stdout.trim();
     if (!out) return "allow";
     const hso = (JSON.parse(out) as { hookSpecificOutput: Record<string, string> })
       .hookSpecificOutput;
-    if (hso.permissionDecision === "deny") return "deny";
+    if (hso.permissionDecision === "deny") {
+      // A first-call hold is a deny carrying the retry line; the deny tier carries none.
+      return /Repeat the same call to proceed/.test(hso.permissionDecisionReason ?? "")
+        ? "ask"
+        : "deny";
+    }
     return hso.additionalContext ? "ask" : "allow";
   }
 
@@ -909,6 +921,90 @@ describe("permissions-parity", () => {
     }
   });
 
+  /** One command's verdict on each of the five hosts. */
+  function verdictsOnAllHosts(cmd: string): Record<string, Verdict> {
+    return {
+      claude: claudeShellVerdict(cmd),
+      opencode: opencodeVerdict("bash", cmd),
+      cursor: cursorVerdict({ command: cmd }),
+      codex: codexVerdict(cmd),
+      antigravity: antigravityShellVerdict(cmd),
+    };
+  }
+
+  const allHosts = (v: Verdict): Record<string, Verdict> => ({
+    claude: v,
+    opencode: v,
+    cursor: v,
+    codex: v,
+    antigravity: v,
+  });
+
+  describe("cross-host gate parity — reset, stash and push ask", () => {
+    it("ASK on `git reset HEAD~1 --soft` (a soft reset moves another agent's work) — all five hosts", () => {
+      expect(verdictsOnAllHosts("git reset HEAD~1 --soft")).toEqual(allHosts("ask"));
+    });
+
+    it("ASK on `git stash list` (every stash form asks) — all five hosts", () => {
+      expect(verdictsOnAllHosts("git stash list")).toEqual(allHosts("ask"));
+    });
+
+    it("ASK on `git push origin dev` (a plain push needs the human's approval) — all five hosts", () => {
+      expect(verdictsOnAllHosts("git push origin dev")).toEqual(allHosts("ask"));
+    });
+
+    it("ASK on `git push --force-with-lease origin feat` (a lease push is still a push) — all five hosts", () => {
+      expect(verdictsOnAllHosts("git push --force-with-lease origin feat")).toEqual(
+        allHosts("ask"),
+      );
+    });
+
+    it("a force push stays denied while a plain push and a lease push ask — all five hosts", () => {
+      // Claude: the deny rows beat the new ask rows. OpenCode: last match wins, so the force
+      // rows sit after `git push*` and the lease row after them. Script hosts: deny tier first.
+      const denied = [
+        "git push --force origin dev",
+        "git push -f origin dev",
+        "git push origin dev --force",
+        "git push origin +dev",
+      ];
+      for (const cmd of denied) {
+        expect({ cmd, v: verdictsOnAllHosts(cmd) }).toEqual({ cmd, v: allHosts("deny") });
+      }
+      for (const cmd of ["git push origin dev", "git push --force-with-lease origin dev"]) {
+        expect({ cmd, v: verdictsOnAllHosts(cmd) }).toEqual({ cmd, v: allHosts("ask") });
+      }
+    });
+
+    it("Cursor and Antigravity ask on reset, stash and push in their own payload forms", () => {
+      for (const cmd of ["git reset HEAD~1 --soft", "git stash list", "git push origin dev"]) {
+        expect({ cmd, cursor: cursorVerdict({ command: cmd }) }).toEqual({ cmd, cursor: "ask" });
+        expect({ cmd, antigravity: antigravityShellVerdict(cmd) }).toEqual({
+          cmd,
+          antigravity: "ask",
+        });
+      }
+    });
+
+    it("workflow forms of bkit branches push stay allowed on all five hosts while a raw git push asks", () => {
+      const BKIT_PATH =
+        '"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"';
+      const workflowForms = [
+        "bkit branches push --mode=plain >/dev/null",
+        "BKIT_PR_CONFLICT_CHECK=false bkit branches push --mode=feature",
+        "BKIT_PR_CONFLICT_CHECK=false bkit branches push --mode=plain --set-upstream --ahead-of=origin/dev >/dev/null || exit $?",
+        'bkit branches push --mode=feature --require-ci >/dev/null || exit "$?"',
+        "bkit branches push --mode=dev --require-ci --fid=1019-git-rules-shell",
+        `${BKIT_PATH} branches push --mode=feature --set-upstream`,
+        'cd "/work/.worktrees/x" && bkit branches push --mode=feature --require-ci',
+      ];
+      for (const cmd of workflowForms) {
+        expect({ cmd, v: verdictsOnAllHosts(cmd) }).toEqual({ cmd, v: allHosts("allow") });
+      }
+      expect(verdictsOnAllHosts("git push origin dev")).toEqual(allHosts("ask"));
+    });
+  });
+
   describe("bkit tests jump needs the human's approval", () => {
     /** Every host's verdict for one command: ask where the host can ask, deny on Codex. */
     function jumpVerdicts(cmd: string): Record<string, Verdict> {
diff --git a/.bkit/core/engine/install/modules/opencode.integration.test.ts b/.bkit/core/engine/install/modules/opencode.integration.test.ts
index 255ee2e80..aff74d78f 100644
--- a/.bkit/core/engine/install/modules/opencode.integration.test.ts
+++ b/.bkit/core/engine/install/modules/opencode.integration.test.ts
@@ -489,7 +489,7 @@ describe("renderOpencodeJson — opencode custom-provider format", () => {
     expect(perm.task).toBe("allow");
     expect(typeof perm.bash).toBe("object");
     expect(perm.bash["git push --force*"]).toBe("deny");
-    expect(perm.bash["git push --force-with-lease*"]).toBe("allow");
+    expect(perm.bash["git push --force-with-lease*"]).toBe("ask");
     expect(perm.bash["rm -rf /*"]).toBe("deny");
     expect(perm.bash["chmod -R 777 /*"]).toBe("deny");
     expect(perm.bash["sudo *"]).toBe("ask");
@@ -524,7 +524,7 @@ describe("renderOpencodeJson — opencode custom-provider format", () => {
     ]) {
       expect(perm.bash[cmd], `${cmd} must be gated 'ask'`).toBe("ask");
     }
-    // last-match-wins: the --force-with-lease allow MUST come after the --force deny,
+    // last-match-wins: the --force-with-lease ask MUST come after the --force deny,
     // else force-with-lease (which matches "git push --force*") would be denied.
     const keys = Object.keys(perm.bash);
     expect(keys.indexOf("git push --force-with-lease*")).toBeGreaterThan(
@@ -532,6 +532,85 @@ describe("renderOpencodeJson — opencode custom-provider format", () => {
     );
   });
 
+  /** opencode's rule: every glob is tried in key order and the LAST match decides. */
+  function lastMatch(table: Record<string, string>, command: string): string {
+    let verdict = "allow";
+    for (const [glob, v] of Object.entries(table)) {
+      const re = new RegExp(`^${glob.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*")}$`);
+      if (re.test(command)) verdict = v;
+    }
+    return verdict;
+  }
+
+  const PUSH_VERDICTS = {
+    plain: "ask",
+    force: "deny",
+    forceShort: "deny",
+    forceAfterArgs: "deny",
+    lease: "ask",
+  };
+
+  function pushVerdicts(table: Record<string, string>): typeof PUSH_VERDICTS {
+    return {
+      plain: lastMatch(table, "git push origin dev"),
+      force: lastMatch(table, "git push --force origin dev"),
+      forceShort: lastMatch(table, "git push -f origin dev"),
+      forceAfterArgs: lastMatch(table, "git push origin dev --force"),
+      lease: lastMatch(table, "git push --force-with-lease origin dev"),
+    } as typeof PUSH_VERDICTS;
+  }
+
+  it("the rendered config ends on ask for a plain push, deny for a force push and ask for a lease push", () => {
+    const parsed = JSON.parse(renderOpencodeJson(TEMPLATE, "github", "openrouter"));
+    expect(pushVerdicts(parsed.permission.bash)).toEqual(PUSH_VERDICTS);
+    const keys = Object.keys(parsed.permission.bash);
+    expect(keys.at(-1)).toBe("git push --force-with-lease*");
+    expect(parsed.permission.bash["git push*"]).toBe("ask");
+    expect(keys.indexOf("git push*")).toBeLessThan(keys.indexOf("git push --force*"));
+  });
+
+  it("an old consumer config holding the lease allow value gives the same three verdicts after the merge", () => {
+    // The shape an install of the previous release wrote: the lease key held "allow",
+    // right after the force deny rows, with a consumer-only key after the template's keys.
+    const DST = path.join(".opencode", "opencode.json");
+    fs.mkdirSync(".opencode", { recursive: true });
+    fs.writeFileSync(
+      DST,
+      JSON.stringify({
+        permission: {
+          bash: {
+            "git push --force*": "deny",
+            "git push -f*": "deny",
+            "git push --force-with-lease*": "allow",
+            "git push --force *": "deny",
+            "git push * --force": "deny",
+            "my-own-tool*": "ask",
+          },
+        },
+      }),
+      "utf-8",
+    );
+    reconcileOpencodeJson(
+      renderOpencodeJson(TEMPLATE, "github", "openrouter"),
+      DST,
+      false,
+      makeWriteSet(),
+    );
+    const bash = JSON.parse(fs.readFileSync(DST, "utf-8")).permission.bash as Record<
+      string,
+      string
+    >;
+    expect(bash["git push --force-with-lease*"]).toBe("ask");
+    expect(bash["my-own-tool*"]).toBe("ask");
+    expect(pushVerdicts(bash)).toEqual(PUSH_VERDICTS);
+    // The template's key order wins, so the consumer-only key lands after the lease row and
+    // cannot reorder it: the lease row is still after every force deny row.
+    const keys = Object.keys(bash);
+    expect(keys.indexOf("git push --force-with-lease*")).toBeGreaterThan(
+      keys.indexOf("git push * --force"),
+    );
+  });
+
   // The other direction: the Claude side is never weaker than opencode.
   //
   // curl / wget are the documented exemption — see the KNOWN DIVERGENCE block in
diff --git a/.bkit/core/hooks/antigravity-hook.js b/.bkit/core/hooks/antigravity-hook.js
index f2984fb68..941e775c5 100644
--- a/.bkit/core/hooks/antigravity-hook.js
+++ b/.bkit/core/hooks/antigravity-hook.js
@@ -1,5 +1,6 @@
 // --- Antigravity hook contract: identical in bkit's three Antigravity hooks (bkit renders
-// it from one source). Needs `fs`, `os`, `path` and `crypto` in scope; the host's own code
+// it from one source); the Codex guardrails hook also includes it for the hold-once functions
+// (`adviseOnceDelivery`, `AG_RETRY_SUFFIX`). Needs `fs`, `os`, `path` and `crypto` in scope; the host's own code
 // above declares them.
 //
 // Live-verified on the agy CLI: PreToolUse stdin is `{ conversationId, toolCall: { name,
diff --git a/.bkit/core/hooks/gateguard-engine.js b/.bkit/core/hooks/gateguard-engine.js
index 41eb54ffd..c826ca911 100644
--- a/.bkit/core/hooks/gateguard-engine.js
+++ b/.bkit/core/hooks/gateguard-engine.js
@@ -408,8 +408,8 @@ function adviceCommand(command) {
 }
 
 // The guardrails advice for one shell verdict (`classifyShell`): one text for every host
-// apart from the host name in the deny line and the Codex-only line that its ask and secret
-// tiers ran without a prompt. `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
+// apart from the host name in the deny line and the Codex-only line that its secret tier ran without a
+// prompt (its ask tier is held once, with the shared retry line). `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
 // `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
 // host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
 // blocks in the text, which the caller acknowledges (`acknowledgeSelected`) once its route
@@ -426,7 +426,7 @@ function composeAdvice(v, host, budget, call = {}) {
       return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
     case "ask":
       return {
-        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). It is on the PROHIBITED list in every bkit workflow.${noPrompt}\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
+        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
         selected: [],
       };
     case "secret":
diff --git a/.bkit/core/hooks/guardrails-tiers.js b/.bkit/core/hooks/guardrails-tiers.js
index 74cbbb6a1..961a77d9d 100644
--- a/.bkit/core/hooks/guardrails-tiers.js
+++ b/.bkit/core/hooks/guardrails-tiers.js
@@ -13,7 +13,7 @@ function gitAskRule(g) {
   }
   switch (g.sub) {
     case "reset":
-      return g.long.has("--hard") ? "git reset --hard" : null;
+      return g.long.has("--hard") ? "git reset --hard" : "git reset";
     case "clean":
       return g.short.has("n") || g.long.has("--dry-run") ? null : "git clean";
     case "checkout":
@@ -26,7 +26,9 @@ function gitAskRule(g) {
         : null;
     }
     case "stash":
-      return g.args[0] === "drop" || g.args[0] === "clear" ? `git stash ${g.args[0]}` : null;
+      return "git stash";
+    case "push":
+      return "git push";
     case "rebase":
       return g.short.has("i") || g.long.has("--interactive") ? "git rebase -i" : null;
     case "filter-branch":
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index b15e09617..886235d53 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -335,3 +335,7 @@
 {"schema":3,"ts":1795100433761,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.0.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/commands/workflow/tracker.test.ts` \"edits by verified comment id through each existing transport\", `.bkit/core/engine/commands/workflow/tracker.test.ts` \"seals unavailable or unstable representation evidence\", `.bkit/core/engine/commands/workflow/tracker.test.ts` \"uses accepted final preflight eligibility without provider atomicity\", `.bkit/core/engine/commands/workflow/tracker.test.ts` \"refuses aggregation with an unverified provider budget\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"5834934f4a050b24979f75e161c9017d284733a2"},"recurrenceCount":6,"lastConfirmed":1795100433761}
 {"schema":3,"ts":1795100490086,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.0.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/commands/workflow/tracker.test.ts` \"edits by verified comment id through each existing transport\", `.bkit/core/engine/commands/workflow/tracker.test.ts` \"seals unavailable or unstable representation evidence\", `.bkit/core/engine/commands/workflow/tracker.test.ts` \"uses accepted final preflight eligibility without provider atomicity\", `.bkit/core/engine/commands/workflow/tracker.test.ts` \"refuses aggregation with an unverified provider budget\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"5834934f4a050b24979f75e161c9017d284733a2"},"recurrenceCount":7,"lastConfirmed":1795100490086}
 {"schema":3,"ts":1795100638979,"kind":"friction","key":"985-install-settings-merge-exit-11-two-stage-reask","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["985","985-install-settings-merge","1036",".claude/commands/bkit-build.md"],"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"exit 11 route allows one re-ask, but a BLOCKED answer to an earlier task's test needs two","description":"Build 985 group 4 (Task 8) had to change five tests owned by ticked Tasks 1-3. First exit 11: the re-ask kept the edits with BLOCKED lines. Second exit 11: the engine refused the BLOCKED answer, added takeover Tasks 9-13 in group 5 and asked for the five tests back. The workflow text routes a second non-zero to the Failure Path and does not name this second stage; the v6.3 orchestrator chose one more re-ask (not the owner's answer).","status":"OPEN"}
+{"schema":3,"ts":1795118264984,"kind":"friction","key":"1019-plan-test-names-with-escaped-backticks-read-as-missing","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-tests-red"},"references":["1019","1019-git-rules-shell",".bkit/core/engine/commands/workflow/plan-blocks.ts"],"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a TEST FIRST name holding escaped backticks is cut at the first one, so tests red reports the real test as missing","description":"Build 1019 group 2: the convert step wrote four TEST FIRST names as `ASK on \\`git reset HEAD~1 --soft\\` (...) — all five hosts`. plan-blocks.ts spansOf matches single-backtick spans only, so the name read is the literal 'ASK on \\'. tests red listed five gaps as missing although the tests exist under the full names and fail red. The writer retry could not fix it (renaming would break name-as-in-plan, and the writer may not edit the plan), so one retry was spent for nothing and the five reds go to Step 15 as unproven. Either plan-check should refuse a backslash-backtick inside a TEST FIRST name, or the parser should read double-backtick spans.","status":"OPEN"}
+{"schema":3,"ts":1795119623898,"kind":"friction","key":"1019-generated-instructions-blocks-hand-written-not-synced","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1019","1019-git-rules-shell",".bkit/instructions.md",".bkit/core/engine/tools/instructions.ts"],"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"the code agent wrote the generated blocks of .bkit/instructions.md by hand instead of running pnpm instructions:sync","description":"Build 1019 group 2 TASK 5: the plan said to regenerate the guardrails-ask, ask-destructive-git and OpenCode blocks with pnpm instructions:sync after the no-flag check. The code agent logged that the sync only rewrites near-copies and hand-edited the blocks instead, also deleting the empty allow-force-with-lease group and its applies: carrier line. The no-flag check then exited 0 with no drift and the three instructions test files passed, but the orchestrator had to review the hand-written diff hunk by hunk before the commit. The agent also overran its 20-minute fallback timer with the log still PENDING, so the code step was stopped and run again.","status":"OPEN"}
+{"schema":3,"ts":1795120101548,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.0.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/commands/workflow/tracker.test.ts` \"edits by verified comment id through each existing transport\", `.bkit/core/engine/commands/workflow/tracker.test.ts` \"seals unavailable or unstable representation evidence\", `.bkit/core/engine/commands/workflow/tracker.test.ts` \"uses accepted final preflight eligibility without provider atomicity\", `.bkit/core/engine/commands/workflow/tracker.test.ts` \"refuses aggregation with an unverified provider budget\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"5834934f4a050b24979f75e161c9017d284733a2"},"recurrenceCount":8,"lastConfirmed":1795120101548}
+{"schema":3,"ts":1795120135703,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.0.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/commands/workflow/tracker.test.ts` \"edits by verified comment id through each existing transport\", `.bkit/core/engine/commands/workflow/tracker.test.ts` \"seals unavailable or unstable representation evidence\", `.bkit/core/engine/commands/workflow/tracker.test.ts` \"uses accepted final preflight eligibility without provider atomicity\", `.bkit/core/engine/commands/workflow/tracker.test.ts` \"refuses aggregation with an unverified provider budget\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"5834934f4a050b24979f75e161c9017d284733a2"},"recurrenceCount":9,"lastConfirmed":1795120135703}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 382273ac6..1750f1e6d 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1364,7 +1364,6 @@ Clause section lines:
   - condensed: `guardrails-force-push`
 - permission:
   - condensed: `deny-force-push`
-  - applies: `allow-force-with-lease`
 
 ```text
 **Force push:** NEVER force-push a shared branch (`dev` / `main`). On a personal branch, use only `--force-with-lease`, the sole exception to `Destructive git`.
@@ -9154,12 +9153,12 @@ Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}
 ### guardrails-ask
 
 - hook: Guardrails
-- fires: Ask-tier shell command (destructive or privileged); an advisory on Codex, which has no ask
+- fires: Ask-tier shell command (destructive or privileged); held once on Codex, which has no ask
 - hosts: Cursor, Codex, Antigravity
 - source: `.bkit/core/hooks/gateguard-engine.js` `composeAdvice`
 
 ```text
-bkit guardrails: this is a destructive or privileged command (${v.what}). It is on the PROHIBITED list in every bkit workflow.${noPrompt}
+bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.
 If the user did not ask for this exact command, NEVER run it.
 `git clean` and `git checkout -- .` destroy untracked files and uncommitted work, which no reflog can recover.
 Command: ${shown}
@@ -9399,9 +9398,21 @@ Read(./**/id_rsa)
 
 - tier: ask
 - rule: destructive-git-prohibited
-- count: 19
-
-```text
+- count: 31
+
+```text
+Bash(git reset:*)
+Bash(git reset *)
+Bash(git -* reset)
+Bash(git -* reset *)
+Bash(git stash:*)
+Bash(git stash *)
+Bash(git -* stash)
+Bash(git -* stash *)
+Bash(git push:*)
+Bash(git push *)
+Bash(git -* push)
+Bash(git -* push *)
 Bash(git reset --hard:*)
 Bash(git clean -fd:*)
 Bash(git clean -fdx:*)
@@ -9494,16 +9505,6 @@ Read(./**/.env.*)
 Read(./.bkit/.env)
 ```
 
-### allow-force-with-lease
-
-- tier: allow
-- rule: force-push
-- count: 1
-
-```text
-Bash(git push --force-with-lease:*)
-```
-
 ### allow-env-example
 
 - tier: allow
@@ -9562,6 +9563,12 @@ WebSearch
     "bun publish*": "ask",
     "curl *": "ask",
     "wget *": "ask",
+    "git reset*": "ask",
+    "git -* reset*": "ask",
+    "git stash*": "ask",
+    "git -* stash*": "ask",
+    "git push*": "ask",
+    "git -* push*": "ask",
     "git reset --hard*": "ask",
     "git clean -fd*": "ask",
     "git clean -fdx*": "ask",
@@ -9601,7 +9608,6 @@ WebSearch
     "rm -fr ${HOME}/*": "deny",
     "git push --force*": "deny",
     "git push -f*": "deny",
-    "git push --force-with-lease*": "allow",
     "git * --no-verify": "ask",
     "git * --no-verify *": "ask",
     "git commit -n*": "ask",
@@ -9633,7 +9639,8 @@ WebSearch
     "git -* push* -6f*": "deny",
     "*bkit*tests jump*": "ask",
     "*cli.js tests jump*": "ask",
-    "*cli.ts tests jump*": "ask"
+    "*cli.ts tests jump*": "ask",
+    "git push --force-with-lease*": "ask"
   }
 }
 ```
diff --git a/.bkit/shared/.claude/settings.json b/.bkit/shared/.claude/settings.json
index 1374031ab..63a00c240 100644
--- a/.bkit/shared/.claude/settings.json
+++ b/.bkit/shared/.claude/settings.json
@@ -11,7 +11,6 @@
       "mcp__linear__*",
       "mcp__jira__*",
       "WebSearch",
-      "Bash(git push --force-with-lease:*)",
       "Read(./.env.example)",
       "Read(./**/.env.example)"
     ],
@@ -69,6 +68,18 @@
       "Bash(pnpm publish:*)",
       "Bash(npm publish:*)",
       "Bash(bun publish:*)",
+      "Bash(git reset:*)",
+      "Bash(git reset *)",
+      "Bash(git -* reset)",
+      "Bash(git -* reset *)",
+      "Bash(git stash:*)",
+      "Bash(git stash *)",
+      "Bash(git -* stash)",
+      "Bash(git -* stash *)",
+      "Bash(git push:*)",
+      "Bash(git push *)",
+      "Bash(git -* push)",
+      "Bash(git -* push *)",
       "Bash(git reset --hard:*)",
       "Bash(git clean -fd:*)",
       "Bash(git clean -fdx:*)",
diff --git a/.bkit/shared/.opencode/opencode.json b/.bkit/shared/.opencode/opencode.json
index 907d04167..d1370d264 100644
--- a/.bkit/shared/.opencode/opencode.json
+++ b/.bkit/shared/.opencode/opencode.json
@@ -28,6 +28,12 @@
       "bun publish*": "ask",
       "curl *": "ask",
       "wget *": "ask",
+      "git reset*": "ask",
+      "git -* reset*": "ask",
+      "git stash*": "ask",
+      "git -* stash*": "ask",
+      "git push*": "ask",
+      "git -* push*": "ask",
       "git reset --hard*": "ask",
       "git clean -fd*": "ask",
       "git clean -fdx*": "ask",
@@ -67,7 +73,6 @@
       "rm -fr ${HOME}/*": "deny",
       "git push --force*": "deny",
       "git push -f*": "deny",
-      "git push --force-with-lease*": "allow",
       "git * --no-verify": "ask",
       "git * --no-verify *": "ask",
       "git commit -n*": "ask",
@@ -99,7 +104,8 @@
       "git -* push* -6f*": "deny",
       "*bkit*tests jump*": "ask",
       "*cli.js tests jump*": "ask",
-      "*cli.ts tests jump*": "ask"
+      "*cli.ts tests jump*": "ask",
+      "git push --force-with-lease*": "ask"
     }
   },
   "mcp": {
diff --git a/.bkit/version b/.bkit/version
index b7c20a79c..175eee2b2 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -2,7 +2,7 @@
   "pinnedVersion": "6.2.0",
   "canonicalHashes": {
     ".cursor/mcp.json": "355e01cadabed3b924ebe339dc07ecbf7179397ebc9accf8618d5d7d6af6c438",
-    ".claude/settings.json": "941a9b8010dd5b9df7b8df6f7fdf169a3713a1e459946098cbdc288ef1198176",
+    ".claude/settings.json": "128ddece3c68ab6edac211ce231155decafc18ba8536a6f8988863e127f5f591",
     "AGENTS.md": "83bf04d6f604e3ffad44a677961b4bc62c11213c9ab3413330131a413ea01a74",
     "CLAUDE.md": "f10a4f2eef97c6db12ea336a14a062a4089f97d042d5a007259c7738e0883e8e",
     ".gitattributes": "3fdc7d0fc2655afc90d395cf52cda7f99f211b991184dfafaecd84d93c5da336",
@@ -10,7 +10,7 @@
     ".gitignore": "2a7c4b102d37db5adcd723327c84f03484965b4af2f87c20f7a96f1810b0d3e1",
     ".mcp.json": "65b29f1bb28dd6296d1dc8ea34aca4826d9ca072d7cef9d2971a7045280505d9",
     ".bkit/.env.example": "6bf0e90fae894711f951811a122424eb8eaec00bcc0c0bfdafcc2750927b4daf",
-    ".opencode/opencode.json": "37a299e11dd7e9d28fd3a212fdf3ac990ba656998263d47731285d30192f0397",
+    ".opencode/opencode.json": "1cda749c54ac42595b2d8368052cdf1ff8c4cde05a22be4383b6e1856a9b3ba2",
     ".claude/commands/bkit-auto.md": "023c394a82a09e02bd7cc28affba340720bfc193807366b1d560e189d542b560",
     ".claude/commands/bkit-build.md": "a65e3f4a05c2fbc1a3bdd854ac941f24cad38355922620c69eafac44c61a60f7",
     ".claude/commands/bkit-debug.md": "d75cc42ae2b949d471bb9bee889f49033b30feca1c0446138b87eca98e7e3240",
@@ -214,15 +214,15 @@
     ".bkit/workflows.md": "de4c8bd6c6fded6dbc7ffde6799e2d6e5f0ddce30dc7ab67315cdd44b79de5e9",
     ".bkit/README.md": "76da76193945362dbf7908c9ede6ffc456f783218c110e6ad98d0e737475d98a",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
-    ".claude/hooks/bkit-gateguard.cjs": "ae6358523d8033cf3ccdb6bb306e91f3feaa702effd8b73ecd838c1ace04fa87",
-    ".claude/hooks/bkit-guardrails.cjs": "ccb64c5be387b07299b46e235a28bf2b7fb1718eb6ece42cdf58bc0c43d5f36c",
+    ".claude/hooks/bkit-gateguard.cjs": "6ecf14b308f8c439cf9ade5f4ba08effe0c50c5eea344049030fbbf3eb64a03c",
+    ".claude/hooks/bkit-guardrails.cjs": "b4a64e07e4245b2f2eaf7d49de7fd1c4d46d12cabed555b2dd4dcd92edc5cad3",
     ".claude/hooks/bkit-preflight.sh": "79fbac4715d1f405c451611acac52a3d36e3040dff4d4058debf73fe78db6637",
-    ".codex/hooks/bkit-gateguard.cjs": "e6ee4d224b3a4873e9c91466137b391db15d2dc5e50dedcf63d281ef39763170",
-    ".codex/hooks/bkit-guardrails.cjs": "53836d0379f15e437aeae21f61e8796e6693f81266b6bbc14752110fd8b6fb68",
-    ".cursor/hooks/bkit-gateguard.cjs": "0fdb56b1baebd05b3ae536116e416c57ec45bd3dda547bf48a95d05b2d187d42",
-    ".cursor/hooks/bkit-guardrails.cjs": "25f4a444cf6e70258ed4c848a2ac0b5da54e58a4ac39cd8c30b70b433792ae8c",
+    ".codex/hooks/bkit-gateguard.cjs": "8cf046abc590712786b31c017cc577ec92a06e74ee6fa982694e0a1bcdbec9a6",
+    ".codex/hooks/bkit-guardrails.cjs": "07c50d5cc4d6563d526ee9b0af380f2ce3e76ee1def1e92d3ec500d64db5e3a1",
+    ".cursor/hooks/bkit-gateguard.cjs": "ee6cf0a4fbbc76b26d70938f87de6f56c4c4ecdc6021677e99e29b3cc3eeb510",
+    ".cursor/hooks/bkit-guardrails.cjs": "628f7cc7294340897531e3613ec94ffb16120e89e6193077f2731549655f23df",
     ".cursor/hooks/bkit-preflight.sh": "77f498e0bf6a34f2bdc43941fdf8cf8b19a5edbfd270bd84f669539b86397cbd",
-    ".opencode/plugin/bkit-gateguard.js": "6b948b4d90646d49ae0357661d2212787bfd988ae42ca3fbb30a191bca7167e7",
+    ".opencode/plugin/bkit-gateguard.js": "48e5272fd71394e0f5f0cc3af2b3096416574d2ec6a0a352c82c2a19fc0093bd",
     ".bkit/LICENSE.md": "0f5bd484047aa5f52e72294e8bde1df900e4b4a71dba2e82866e766d17db1522",
     "GEMINI.md": "7edc7f01e24ebe30e5a2fbb739b70dcd730a16fb05a488ff6958c65afd5ab82d",
     ".claude/hooks/bkit-readguard.cjs": "a965eb1e360ffc00f5a93cd387f37e1037f38de3d507915703cebc486ebd764a",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "dfda8c60d4de1dffd901f199b6aebc50952429c7f0944da30e266fac4fe72705",
     ".opencode/agents/bkit-build-plan-tasks.md": "b6ce9d7784cfa371542645286377f13a6faed7ed0d3eebd37fc89a267f5c6573",
     ".codex/agents/bkit-build-plan-tasks.toml": "b878c3187136112c94c8830b7db0d9834694758a59e4a3a6f4617ccf3ee22d68",
-    ".opencode/plugin/bkit-guardrails.js": "fa2dcd0c2f23778b803fda2d5fed2b3c8a704c673ef5e02014880bac49e0492d"
+    ".opencode/plugin/bkit-guardrails.js": "803676c335d9ef161fa97f6f2a149e7e2593e1fe8724e087ff74f0912062a0e0"
   },
   "claudeAllowDerived": [
     "WebFetch(domain:12factor.net)",
diff --git a/.claude/hooks/bkit-gateguard.cjs b/.claude/hooks/bkit-gateguard.cjs
index 2cc86b00d..f2433d351 100644
--- a/.claude/hooks/bkit-gateguard.cjs
+++ b/.claude/hooks/bkit-gateguard.cjs
@@ -460,8 +460,8 @@ function adviceCommand(command) {
 }
 
 // The guardrails advice for one shell verdict (`classifyShell`): one text for every host
-// apart from the host name in the deny line and the Codex-only line that its ask and secret
-// tiers ran without a prompt. `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
+// apart from the host name in the deny line and the Codex-only line that its secret tier ran without a
+// prompt (its ask tier is held once, with the shared retry line). `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
 // `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
 // host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
 // blocks in the text, which the caller acknowledges (`acknowledgeSelected`) once its route
@@ -478,7 +478,7 @@ function composeAdvice(v, host, budget, call = {}) {
       return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
     case "ask":
       return {
-        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). It is on the PROHIBITED list in every bkit workflow.${noPrompt}\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
+        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
         selected: [],
       };
     case "secret":
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index 12a69b428..4f5ed176c 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -450,8 +450,8 @@ function adviceCommand(command) {
 }
 
 // The guardrails advice for one shell verdict (`classifyShell`): one text for every host
-// apart from the host name in the deny line and the Codex-only line that its ask and secret
-// tiers ran without a prompt. `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
+// apart from the host name in the deny line and the Codex-only line that its secret tier ran without a
+// prompt (its ask tier is held once, with the shared retry line). `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
 // `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
 // host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
 // blocks in the text, which the caller acknowledges (`acknowledgeSelected`) once its route
@@ -468,7 +468,7 @@ function composeAdvice(v, host, budget, call = {}) {
       return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
     case "ask":
       return {
-        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). It is on the PROHIBITED list in every bkit workflow.${noPrompt}\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
+        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
         selected: [],
       };
     case "secret":
diff --git a/.claude/settings.json b/.claude/settings.json
index 3c9a75a11..235822969 100644
--- a/.claude/settings.json
+++ b/.claude/settings.json
@@ -11,9 +11,9 @@
       "mcp__linear__*",
       "mcp__jira__*",
       "WebSearch",
-      "Bash(git push --force-with-lease:*)",
       "Read(./.env.example)",
       "Read(./**/.env.example)",
+      "Bash(git push --force-with-lease:*)",
       "WebFetch(domain:12factor.net)",
       "WebFetch(domain:*.12factor.net)",
       "WebFetch(domain:agents.md)",
@@ -234,6 +234,18 @@
       "Bash(pnpm publish:*)",
       "Bash(npm publish:*)",
       "Bash(bun publish:*)",
+      "Bash(git reset:*)",
+      "Bash(git reset *)",
+      "Bash(git -* reset)",
+      "Bash(git -* reset *)",
+      "Bash(git stash:*)",
+      "Bash(git stash *)",
+      "Bash(git -* stash)",
+      "Bash(git -* stash *)",
+      "Bash(git push:*)",
+      "Bash(git push *)",
+      "Bash(git -* push)",
+      "Bash(git -* push *)",
       "Bash(git reset --hard:*)",
       "Bash(git clean -fd:*)",
       "Bash(git clean -fdx:*)",
diff --git a/.codex/hooks/bkit-gateguard.cjs b/.codex/hooks/bkit-gateguard.cjs
index 271d95cc6..1b76f759d 100644
--- a/.codex/hooks/bkit-gateguard.cjs
+++ b/.codex/hooks/bkit-gateguard.cjs
@@ -474,8 +474,8 @@ function adviceCommand(command) {
 }
 
 // The guardrails advice for one shell verdict (`classifyShell`): one text for every host
-// apart from the host name in the deny line and the Codex-only line that its ask and secret
-// tiers ran without a prompt. `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
+// apart from the host name in the deny line and the Codex-only line that its secret tier ran without a
+// prompt (its ask tier is held once, with the shared retry line). `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
 // `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
 // host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
 // blocks in the text, which the caller acknowledges (`acknowledgeSelected`) once its route
@@ -492,7 +492,7 @@ function composeAdvice(v, host, budget, call = {}) {
       return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
     case "ask":
       return {
-        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). It is on the PROHIBITED list in every bkit workflow.${noPrompt}\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
+        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
         selected: [],
       };
     case "secret":
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index 7e244ee38..a1a2ba2e2 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -7,11 +7,12 @@
 //
 // TWO THINGS DIFFER FROM THE CURSOR TWIN:
 //
-//   1. NO `ask`. Codex parses `permissionDecision: "ask"` but does not implement it —
+//   1. ASK IS HELD ONCE. Codex parses `permissionDecision: "ask"` but does not implement it —
 //      an attempt is recorded as an error and the tool call proceeds anyway. The ask
-//      tier is emitted as `additionalContext`: an advisory the model reads, the command
-//      still runs. The deny tier is a real block. Asserted in bkit's hook parity
-//      tests; see providers.md.
+//      tier is blocked once with the advice as the reason (verdict `hold`); the identical
+//      retry passes. The secret tier is `additionalContext`: an advisory the model reads,
+//      the command still runs. The deny tier is a real block on every call. Asserted in
+//      bkit's hook parity tests; see providers.md.
 //   2. ENVELOPE. Codex is the Claude-family hook contract (stdin `tool_name` /
 //      `tool_input`, stdout `hookSpecificOutput`), not Cursor's `beforeShellExecution`
 //      + `{ permission }` shape.
@@ -38,6 +39,7 @@
 const fs = require("node:fs");
 const os = require("node:os");
 const path = require("node:path");
+const crypto = require("node:crypto");
 
 // --- GateGuard engine: identical in every host's hook (bkit renders it from one source).
 // Needs `fs`, `os` and `path` in scope; the host's own code above declares them.
@@ -449,8 +451,8 @@ function adviceCommand(command) {
 }
 
 // The guardrails advice for one shell verdict (`classifyShell`): one text for every host
-// apart from the host name in the deny line and the Codex-only line that its ask and secret
-// tiers ran without a prompt. `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
+// apart from the host name in the deny line and the Codex-only line that its secret tier ran without a
+// prompt (its ask tier is held once, with the shared retry line). `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
 // `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
 // host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
 // blocks in the text, which the caller acknowledges (`acknowledgeSelected`) once its route
@@ -467,7 +469,7 @@ function composeAdvice(v, host, budget, call = {}) {
       return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
     case "ask":
       return {
-        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). It is on the PROHIBITED list in every bkit workflow.${noPrompt}\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
+        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
         selected: [],
       };
     case "secret":
@@ -1932,7 +1934,7 @@ function gitAskRule(g) {
   }
   switch (g.sub) {
     case "reset":
-      return g.long.has("--hard") ? "git reset --hard" : null;
+      return g.long.has("--hard") ? "git reset --hard" : "git reset";
     case "clean":
       return g.short.has("n") || g.long.has("--dry-run") ? null : "git clean";
     case "checkout":
@@ -1945,7 +1947,9 @@ function gitAskRule(g) {
         : null;
     }
     case "stash":
-      return g.args[0] === "drop" || g.args[0] === "clear" ? `git stash ${g.args[0]}` : null;
+      return "git stash";
+    case "push":
+      return "git push";
     case "rebase":
       return g.short.has("i") || g.long.has("--interactive") ? "git rebase -i" : null;
     case "filter-branch":
@@ -2274,6 +2278,107 @@ function classifyShell(c, host, ctx) {
   return found ? { tier: "edit", edits } : null;
 }
 
+// --- Antigravity hook contract: identical in bkit's three Antigravity hooks (bkit renders
+// it from one source); the Codex guardrails hook also includes it for the hold-once functions
+// (`adviseOnceDelivery`, `AG_RETRY_SUFFIX`). Needs `fs`, `os`, `path` and `crypto` in scope; the host's own code
+// above declares them.
+//
+// Live-verified on the agy CLI: PreToolUse stdin is `{ conversationId, toolCall: { name,
+// args }, workspacePaths, stepIdx, ... }` — no tool_name / tool_input / session_id / cwd.
+// Args: `view_file` AbsolutePath / StartLine / EndLine; `run_command` CommandLine / Cwd;
+// `write_to_file` / `replace_file_content` TargetFile. Stdout is `{ decision, reason }`,
+// and only a `deny`'s reason reaches the model.
+
+/**
+ * Antigravity's envelope in the Claude-family shape bkit's shared engines read. A payload
+ * already in that shape (a consumer's own matcher, a test) passes through unchanged.
+ */
+function fromAntigravityPayload(payload) {
+  if (!payload || typeof payload !== "object" || !payload.toolCall) return payload;
+  const args =
+    payload.toolCall.args && typeof payload.toolCall.args === "object" ? payload.toolCall.args : {};
+  const roots = payload.workspacePaths;
+  const root = Array.isArray(roots) && typeof roots[0] === "string" ? roots[0] : undefined;
+  return {
+    tool_name: payload.toolCall.name,
+    tool_input: args,
+    session_id: payload.conversationId,
+    cwd: typeof args.Cwd === "string" ? args.Cwd : root,
+    workspace_roots: Array.isArray(roots) ? roots : [],
+  };
+}
+
+// Model-written labels that differ between two otherwise identical calls.
+const AG_LABEL_ARGS = new Set(["toolAction", "toolSummary", "Description", "Instruction"]);
+
+/** The call's identity: tool name plus its arguments, labels dropped, keys sorted. */
+function agCallSignature(toolName, input) {
+  const args = input && typeof input === "object" ? input : {};
+  const kept = Object.keys(args)
+    .filter((k) => !AG_LABEL_ARGS.has(k))
+    .sort()
+    .map((k) => [k, args[k]]);
+  return JSON.stringify([toolName, kept]);
+}
+
+// One record per (hook, conversation): two hooks on the same call each let its retry through.
+// Per user: on a temp dir users share (Linux `/tmp`) another user's copy cannot be written.
+function agRetryFile(hook, sessionId) {
+  const safe =
+    typeof sessionId === "string" ? sessionId.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128) : "";
+  const user = typeof process.getuid === "function" ? `-${process.getuid()}` : "";
+  return path.join(
+    os.tmpdir(),
+    `bkit-antigravity-retry${user}`,
+    `${hook}.${safe || "no-session"}.json`,
+  );
+}
+
+/**
+ * Delivers an advisory the only way Antigravity shows one to the model: deny the call
+ * with the advisory as the reason, once. The identical call right after is the agent's
+ * retry and is allowed. Fail-open: a retry-store error allows the call — each call is
+ * its own process, so a deny it cannot record would block every retry.
+ */
+function adviseOnce(hook, sessionId, signature, advisory) {
+  return adviseOnceDelivery(hook, sessionId, signature, advisory).decision;
+}
+
+const AG_RETRY_SUFFIX =
+  "\nThis call was held once so you see this advisory. Repeat the same call to proceed.";
+
+/**
+ * `adviseOnce` with its transport outcome: `{ decision, delivered }`. `delivered` is true
+ * only when the call was denied with the advisory as the reason. An identical retry or an
+ * unusable retry store returns the bare allow with `delivered` false, so the caller leaves
+ * the advised targets unacknowledged.
+ */
+function adviseOnceDelivery(hook, sessionId, signature, advisory) {
+  const file = agRetryFile(hook, sessionId);
+  // One-way digest of the call signature: the retry store is world-readable and has no
+  // TTL, so no tool argument (a shell command line with an inline secret, a file path)
+  // may rest on disk in cleartext.
+  const digest = crypto.createHash("sha256").update(signature).digest("hex");
+  try {
+    const last = fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : "";
+    if (last === digest) {
+      fs.rmSync(file, { force: true });
+      return { decision: { decision: "allow" }, delivered: false };
+    }
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    fs.writeFileSync(file, digest, "utf-8");
+  } catch {
+    return { decision: { decision: "allow" }, delivered: false };
+  }
+  return {
+    decision: {
+      decision: "deny",
+      reason: `${advisory}${AG_RETRY_SUFFIX}`,
+    },
+    delivered: true,
+  };
+}
+
 /** Verdicts mirror the Cursor hook's tiers so the shared gate table reads identically. */
 function allow() {
   return { verdict: "allow" };
@@ -2283,6 +2388,10 @@ function ask(reason) {
   return { verdict: "ask", reason };
 }
 
+function hold(reason) {
+  return { verdict: "hold", reason };
+}
+
 function deny(reason) {
   return { verdict: "deny", reason };
 }
@@ -2297,8 +2406,14 @@ function decideShell(cmd, ctx, session) {
   if (!v) return allow();
   const advice = composeAdvice(v, "codex", ADVICE_BUDGETS.codex, { command: c, ctx, session });
   acknowledgeSelected(advice.selected);
-  // Every tier but deny is advisory on this host (Codex cannot prompt).
-  return v.tier === "deny" ? deny(advice.text) : ask(advice.text);
+  if (v.tier === "deny") return deny(advice.text);
+  // Codex cannot prompt: the ask tier is held once (the identical retry passes); the secret
+  // and other advisory tiers are context the model reads while the command runs.
+  if (v.tier === "ask") {
+    const held = adviseOnceDelivery("codex-ask", session, `${v.tier}:${c}`, advice.text);
+    return held.delivered ? hold(held.decision.reason) : allow();
+  }
+  return ask(advice.text);
 }
 
 /**
@@ -2341,14 +2456,14 @@ try {
     const result = bkitGuardrails(JSON.parse(raw));
     if (result) {
       emit(
-        result.verdict === "deny"
+        result.verdict === "deny" || result.verdict === "hold"
           ? {
               hookEventName: "PreToolUse",
               permissionDecision: "deny",
               permissionDecisionReason: result.reason,
             }
-          : // `ask` is parsed-but-unimplemented on Codex; the ask tier is emitted as
-            // advisory context.
+          : // `ask` is parsed-but-unimplemented on Codex; the advisory tiers are emitted as
+            // context.
             { hookEventName: "PreToolUse", additionalContext: result.reason },
       );
     }
diff --git a/.cursor/hooks/bkit-gateguard.cjs b/.cursor/hooks/bkit-gateguard.cjs
index 200ecc2c3..43196013e 100644
--- a/.cursor/hooks/bkit-gateguard.cjs
+++ b/.cursor/hooks/bkit-gateguard.cjs
@@ -462,8 +462,8 @@ function adviceCommand(command) {
 }
 
 // The guardrails advice for one shell verdict (`classifyShell`): one text for every host
-// apart from the host name in the deny line and the Codex-only line that its ask and secret
-// tiers ran without a prompt. `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
+// apart from the host name in the deny line and the Codex-only line that its secret tier ran without a
+// prompt (its ask tier is held once, with the shared retry line). `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
 // `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
 // host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
 // blocks in the text, which the caller acknowledges (`acknowledgeSelected`) once its route
@@ -480,7 +480,7 @@ function composeAdvice(v, host, budget, call = {}) {
       return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
     case "ask":
       return {
-        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). It is on the PROHIBITED list in every bkit workflow.${noPrompt}\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
+        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
         selected: [],
       };
     case "secret":
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index 444fd55bb..38e6d33b7 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -441,8 +441,8 @@ function adviceCommand(command) {
 }
 
 // The guardrails advice for one shell verdict (`classifyShell`): one text for every host
-// apart from the host name in the deny line and the Codex-only line that its ask and secret
-// tiers ran without a prompt. `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
+// apart from the host name in the deny line and the Codex-only line that its secret tier ran without a
+// prompt (its ask tier is held once, with the shared retry line). `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
 // `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
 // host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
 // blocks in the text, which the caller acknowledges (`acknowledgeSelected`) once its route
@@ -459,7 +459,7 @@ function composeAdvice(v, host, budget, call = {}) {
       return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
     case "ask":
       return {
-        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). It is on the PROHIBITED list in every bkit workflow.${noPrompt}\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
+        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
         selected: [],
       };
     case "secret":
@@ -1924,7 +1924,7 @@ function gitAskRule(g) {
   }
   switch (g.sub) {
     case "reset":
-      return g.long.has("--hard") ? "git reset --hard" : null;
+      return g.long.has("--hard") ? "git reset --hard" : "git reset";
     case "clean":
       return g.short.has("n") || g.long.has("--dry-run") ? null : "git clean";
     case "checkout":
@@ -1937,7 +1937,9 @@ function gitAskRule(g) {
         : null;
     }
     case "stash":
-      return g.args[0] === "drop" || g.args[0] === "clear" ? `git stash ${g.args[0]}` : null;
+      return "git stash";
+    case "push":
+      return "git push";
     case "rebase":
       return g.short.has("i") || g.long.has("--interactive") ? "git rebase -i" : null;
     case "filter-branch":
diff --git a/.opencode/opencode.json b/.opencode/opencode.json
index 62a987cb9..4538f8153 100644
--- a/.opencode/opencode.json
+++ b/.opencode/opencode.json
@@ -109,6 +109,12 @@
       "bun publish*": "ask",
       "curl *": "ask",
       "wget *": "ask",
+      "git reset*": "ask",
+      "git -* reset*": "ask",
+      "git stash*": "ask",
+      "git -* stash*": "ask",
+      "git push*": "ask",
+      "git -* push*": "ask",
       "git reset --hard*": "ask",
       "git clean -fd*": "ask",
       "git clean -fdx*": "ask",
@@ -148,7 +154,6 @@
       "rm -fr ${HOME}/*": "deny",
       "git push --force*": "deny",
       "git push -f*": "deny",
-      "git push --force-with-lease*": "allow",
       "git * --no-verify": "ask",
       "git * --no-verify *": "ask",
       "git commit -n*": "ask",
@@ -180,7 +185,8 @@
       "git -* push* -6f*": "deny",
       "*bkit*tests jump*": "ask",
       "*cli.js tests jump*": "ask",
-      "*cli.ts tests jump*": "ask"
+      "*cli.ts tests jump*": "ask",
+      "git push --force-with-lease*": "ask"
     },
     "github_*": "allow",
     "serena_*": "allow"
diff --git a/.opencode/plugin/bkit-gateguard.js b/.opencode/plugin/bkit-gateguard.js
index 742aa7e25..98916ebc4 100644
--- a/.opencode/plugin/bkit-gateguard.js
+++ b/.opencode/plugin/bkit-gateguard.js
@@ -468,8 +468,8 @@ function adviceCommand(command) {
 }
 
 // The guardrails advice for one shell verdict (`classifyShell`): one text for every host
-// apart from the host name in the deny line and the Codex-only line that its ask and secret
-// tiers ran without a prompt. `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
+// apart from the host name in the deny line and the Codex-only line that its secret tier ran without a
+// prompt (its ask tier is held once, with the shared retry line). `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
 // `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
 // host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
 // blocks in the text, which the caller acknowledges (`acknowledgeSelected`) once its route
@@ -486,7 +486,7 @@ function composeAdvice(v, host, budget, call = {}) {
       return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
     case "ask":
       return {
-        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). It is on the PROHIBITED list in every bkit workflow.${noPrompt}\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
+        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
         selected: [],
       };
     case "secret":
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 31d8ac69c..44e1dbee8 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -441,8 +441,8 @@ function adviceCommand(command) {
 }
 
 // The guardrails advice for one shell verdict (`classifyShell`): one text for every host
-// apart from the host name in the deny line and the Codex-only line that its ask and secret
-// tiers ran without a prompt. `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
+// apart from the host name in the deny line and the Codex-only line that its secret tier ran without a
+// prompt (its ask tier is held once, with the shared retry line). `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
 // `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
 // host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
 // blocks in the text, which the caller acknowledges (`acknowledgeSelected`) once its route
@@ -459,7 +459,7 @@ function composeAdvice(v, host, budget, call = {}) {
       return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
     case "ask":
       return {
-        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). It is on the PROHIBITED list in every bkit workflow.${noPrompt}\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
+        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
         selected: [],
       };
     case "secret":
