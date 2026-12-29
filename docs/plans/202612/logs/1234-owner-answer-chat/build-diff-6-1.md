diff --git a/.bkit/core/engine/install/shell-permissions.test.ts b/.bkit/core/engine/install/shell-permissions.test.ts
index 099889ef1..b61ff659a 100644
--- a/.bkit/core/engine/install/shell-permissions.test.ts
+++ b/.bkit/core/engine/install/shell-permissions.test.ts
@@ -1016,6 +1016,21 @@ it("writes a prompt prefix rule for Codex and an ask glob for OpenCode for decis
     expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
   }
   expect(evaluateOpencodeBash(opencodeBash, "git push --force origin dev")).toBe("deny");
+
+  // a command that only quotes the owner-answer phrase gets no prompt rule and no ask glob
+  for (const cmd of QUOTE_ONLY_COMMANDS) {
+    expect(perms.evaluateCodexShellVerdict(text, cmd), `codex quote-only: ${cmd}`).toBe("allow");
+    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode quote-only: ${cmd}`).toBe("allow");
+  }
+  // the parity check holds the generated OpenCode ask globs to that: they report nothing, and a
+  // leading-`*` ask glob that also asks for a quote-only command is reported for OpenCode
+  expect(perms.verifyShellPermissionParity()).toEqual([]);
+  const findings = perms.verifyShellPermissionParity({
+    extraAsk: { opencode: ["*decisions apply --by=owner *"] },
+  });
+  expect(findings.length).toBeGreaterThan(0);
+  expect(findings.every((line) => line.startsWith("opencode"))).toBe(true);
+  expect(findings.join("\n")).toMatch(/opencode ask: .*(echo|git commit|gh issue comment|printf)/);
 });
 
 it("the owner-answer ask rows ask for the bkit program forms and leave a command that only quotes the owner-answer phrase alone", async () => {
