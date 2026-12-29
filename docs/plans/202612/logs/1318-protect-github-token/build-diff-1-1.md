diff --git a/.bkit/core/engine/checks/after/github.test.ts b/.bkit/core/engine/checks/after/github.test.ts
index 50dd394ad..5da7a9db0 100644
--- a/.bkit/core/engine/checks/after/github.test.ts
+++ b/.bkit/core/engine/checks/after/github.test.ts
@@ -858,6 +858,37 @@ describe("buildTrackerSetupAdvisory", () => {
       expect(action).toContain(needle);
     }
   });
+
+  it("tracker-setup-github action gives the Antigravity token-safety steps inline", () => {
+    fs.writeFileSync(
+      path.join(tmpDir, "package.json"),
+      JSON.stringify({ name: "x", bkit: { tracker: { default: "github" } } }),
+    );
+    fs.mkdirSync(path.join(tmpDir, ".claude", "agents"), { recursive: true });
+    const action = buildTrackerSetupAdvisory(tmpDir)!.action;
+
+    const command = [
+      "agy mcp add",
+      '--header "Authorization: Bearer ${BKIT_GH_TOKEN:?}"',
+      '--header "X-MCP-Toolsets: context,issues,pull_requests,repos,users,projects,actions"',
+      "github https://api.githubcopilot.com/mcp/",
+    ].join(" ");
+    const signIn = action.indexOf("Marketplace plugin");
+    const register = action.indexOf(command);
+    const restrict = action.indexOf("chmod 600 ~/.gemini/config/mcp_config.json");
+
+    expect(register).toBeGreaterThan(-1);
+    expect(signIn).toBeGreaterThan(-1);
+    expect(signIn).toBeLessThan(register);
+    expect(restrict).toBeGreaterThan(register);
+    expect(action).toMatch(/plain[ -]?text/i);
+    // The wording about the other hosts stays as it is.
+    expect(
+      action.startsWith(
+        "GitHub tracker: the GitHub MCP server authenticates with `BKIT_GH_TOKEN` (fine-grained PAT for one owner, classic PAT across owners) — set it in `.bkit/.env`, then `direnv allow`. Unset → every tracker and PR MCP call fails. The `gh` CLI signs in separately: run `gh auth login` once. Ensure the `github` MCP server is configured in your host's MCP config: `.mcp.json` (Claude), `.cursor/mcp.json` (Cursor), `.opencode/opencode.json` (OpenCode), `.codex/config.toml` (Codex)",
+      ),
+    ).toBe(true);
+  });
 });
 
 describe("installed-host gating for Antigravity, Codex, and OpenCode", () => {
diff --git a/.bkit/core/engine/checks/after/github.ts b/.bkit/core/engine/checks/after/github.ts
index 083b4960f..71346ddf3 100644
--- a/.bkit/core/engine/checks/after/github.ts
+++ b/.bkit/core/engine/checks/after/github.ts
@@ -101,7 +101,7 @@ export function buildTrackerSetupAdvisory(cwd: string): PreflightFinding | null
       detect:
         "bkit tracker is configured as `github`. GitHub Issues + Projects v2 is the active tracker.",
       action:
-        "GitHub tracker: the GitHub MCP server authenticates with `BKIT_GH_TOKEN` (fine-grained PAT for one owner, classic PAT across owners) — set it in `.bkit/.env`, then `direnv allow`. Unset → every tracker and PR MCP call fails. The `gh` CLI signs in separately: run `gh auth login` once. Ensure the `github` MCP server is configured in your host's MCP config: `.mcp.json` (Claude), `.cursor/mcp.json` (Cursor), `.opencode/opencode.json` (OpenCode), `.codex/config.toml` (Codex) or, for Antigravity, `agy mcp add` (writes `~/.gemini/config/mcp_config.json`).",
+        'GitHub tracker: the GitHub MCP server authenticates with `BKIT_GH_TOKEN` (fine-grained PAT for one owner, classic PAT across owners) — set it in `.bkit/.env`, then `direnv allow`. Unset → every tracker and PR MCP call fails. The `gh` CLI signs in separately: run `gh auth login` once. Ensure the `github` MCP server is configured in your host\'s MCP config: `.mcp.json` (Claude), `.cursor/mcp.json` (Cursor), `.opencode/opencode.json` (OpenCode), `.codex/config.toml` (Codex) or, for Antigravity, the Marketplace plugin account sign-in where offered; else run `agy mcp add --header "Authorization: Bearer ${BKIT_GH_TOKEN:?}" --header "X-MCP-Toolsets: context,issues,pull_requests,repos,users,projects,actions" github https://api.githubcopilot.com/mcp/`, then `chmod 600 ~/.gemini/config/mcp_config.json` (that file holds the token in plain text).',
     };
   }
 
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index a715bf506..1e09b4be7 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -687,3 +687,5 @@
 {"schema":3,"ts":1798551083599,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":6,"lastConfirmed":1798551083599}
 {"schema":3,"ts":1798551113981,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":44,"lastConfirmed":1798551113981}
 {"schema":3,"ts":1798551267667,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":7,"lastConfirmed":1798551267667}
+{"schema":3,"ts":1798551322089,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":8,"lastConfirmed":1798551322089}
+{"schema":3,"ts":1798552558789,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":9,"lastConfirmed":1798552558789}
diff --git a/dist/checks/after/github.js b/dist/checks/after/github.js
index e44f93e71..567db6121 100644
--- a/dist/checks/after/github.js
+++ b/dist/checks/after/github.js
@@ -91,7 +91,7 @@ export function buildTrackerSetupAdvisory(cwd) {
             id: "tracker-setup-github",
             severity: "advisory",
             detect: "bkit tracker is configured as `github`. GitHub Issues + Projects v2 is the active tracker.",
-            action: "GitHub tracker: the GitHub MCP server authenticates with `BKIT_GH_TOKEN` (fine-grained PAT for one owner, classic PAT across owners) — set it in `.bkit/.env`, then `direnv allow`. Unset → every tracker and PR MCP call fails. The `gh` CLI signs in separately: run `gh auth login` once. Ensure the `github` MCP server is configured in your host's MCP config: `.mcp.json` (Claude), `.cursor/mcp.json` (Cursor), `.opencode/opencode.json` (OpenCode), `.codex/config.toml` (Codex) or, for Antigravity, `agy mcp add` (writes `~/.gemini/config/mcp_config.json`).",
+            action: 'GitHub tracker: the GitHub MCP server authenticates with `BKIT_GH_TOKEN` (fine-grained PAT for one owner, classic PAT across owners) — set it in `.bkit/.env`, then `direnv allow`. Unset → every tracker and PR MCP call fails. The `gh` CLI signs in separately: run `gh auth login` once. Ensure the `github` MCP server is configured in your host\'s MCP config: `.mcp.json` (Claude), `.cursor/mcp.json` (Cursor), `.opencode/opencode.json` (OpenCode), `.codex/config.toml` (Codex) or, for Antigravity, the Marketplace plugin account sign-in where offered; else run `agy mcp add --header "Authorization: Bearer ${BKIT_GH_TOKEN:?}" --header "X-MCP-Toolsets: context,issues,pull_requests,repos,users,projects,actions" github https://api.githubcopilot.com/mcp/`, then `chmod 600 ~/.gemini/config/mcp_config.json` (that file holds the token in plain text).',
         };
     }
     if (tracker === "linear") {
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 8117b630b..eb8d7ad06 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -463,3 +463,4 @@
 {"schema":3,"ts":1798546883766,"firstTs":1798543907792,"updates":2,"kind":"failure","key":"no-color-with-pre-push-force-color-breaks-exact-stderr-tests","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1365","vitest.setup.ts",".husky/pre-push",".bkit/core/engine/audits/repo/vitest-test-lock.integration.test.ts",".bkit/core/engine/commands/workflow/review.integration.test.ts"],"category":"testing","severity":"LOW","status":"CLOSED","summary":"Two integration tests fail in the pre-push hook on a machine that sets NO_COLOR, such as Codex Cloud","description":"'testWorkers finds the lock script when the process starts in a subfolder' and 'pending full review diagnostics scrub secrets and collapse newlines within bounded length' read a child's exact stderr. Reproduced on macOS with NO_COLOR=1 FORCE_COLOR=1.","rootCause":".husky/pre-push sets FORCE_COLOR=1. With NO_COLOR set as well, every Node child prints a warning about the pair to stderr.","remediation":"vitest.setup.ts deletes NO_COLOR in every test worker. On macOS both tests pass with and without the pair set."}
 {"schema":3,"ts":1798547908432,"firstTs":1798547908432,"updates":1,"kind":"failure","key":"advance-glob-linear-test-hits-guard-deadline-on-slow-machine","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1365",".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts"],"category":"testing","severity":"LOW","status":"OPEN","summary":"'advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny' failed once in a pre-push run on Codex Cloud and stopped the push","description":"One of 11,120 unit tests failed. classifyShell answered tier refuse-once with id analysis-deadline, where the test expects tier deny with id live-file-write. The test took 2,097 ms.","rootCause":"The guard stops its analysis at a time limit and then holds the command once. The test runs a 56 KB command against the real clock, so a slow machine reaches that limit first.","remediation":"Give this test the controlled CPU clock that the neighbouring deadline tests use, so that it checks the answer and not the machine's speed."}
 {"schema":3,"ts":1798547908434,"firstTs":1798543907791,"updates":2,"kind":"failure","key":"awake-cancel-shell-misses-worker-orphaned-before-first-ps","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1365",".bkit/templates/scripts/ci/bkit-test-awake.mjs","scripts/ci/bkit-test-awake.mjs"],"category":"correctness","severity":"LOW","status":"OPEN","summary":"After Ctrl-C, bkit-test-awake.mjs --shell can end while a worker still runs, when ps is slow","description":"Reproduced on macOS with a ps that takes 350 ms longer: 'a Ctrl-C from the terminal is not sent again…' fails with 'the wrapper must wait for the worker's cleanup'. With 0 ms and 150 ms it passes. On Codex Cloud under CPU load the same test failed in 2 of 80 repeats; its message was not kept, so the same cause is likely and not proved.","rootCause":"cancelShell takes its first process list after the signal. When the command between the shell and the worker exits before ps answers, the worker already belongs to process 1 and is never tracked.","remediation":"Track the process tree before the signal arrives, as holdLimit does once a second."}
+{"schema":3,"ts":1798552362184,"firstTs":1798552362184,"updates":1,"kind":"failure","key":"permission-based-vitest-cases-fail-under-uid-0","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-code","subagent":"bkit-build-plan","model":"claude-sonnet-5-6"},"references":["1318",".bkit/core/engine/commands/lib.test.ts",".bkit/core/engine/commands/workflow/worktrees.test.ts",".bkit/core/engine/commands/workflow/ledgers.test.ts"],"category":"testing","severity":"LOW","summary":"15 Vitest cases that rely on unreadable or read-only paths fail when run as root","description":"Open. In a container running as uid 0, 15 cases in 8 files under .bkit/core/engine/commands fail: they make a path unreadable or read-only with chmod and expect an error, which root bypasses. Files: lib, decisions, ledgers, run-facts, steps, tests-jump, workflows-close and worktrees test files.","status":"OPEN"}
